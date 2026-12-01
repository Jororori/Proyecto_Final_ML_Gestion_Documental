const axios = require("axios");
const { pool } = require("../config/db");
const { registrarAuditoria } = require("../services/auditService");

const ML_URL = process.env.ML_SERVICE_URL || "http://ml-service:8000";

async function crearTramite(req, res) {
  const { tipo_tramite, asunto } = req.body;
  const ciudadanoId = req.usuario.id;

  if (!req.file) {
    return res.status(400).json({ error: "Debe adjuntar el documento sustentatorio en PDF." });
  }

  const rutaRelativa = `tramites/${req.file.filename}`;

  try {
    // 1. Consultar al Microservicio ML para priorización y derivación inteligente
    let mlData = {
      texto_extraido: "",
      prioridad_ml: "MEDIA",
      score_urgencia: 50.0,
      area_sugerida_ml: 1,
      tiempo_estimado_dias: 5,
    };

    try {
      const mlResp = await axios.post(`${ML_URL}/api/ml/clasificar-tramite`, {
        tipo_tramite,
        asunto,
        ruta_archivo_pdf: rutaRelativa,
      });
      mlData = mlResp.data;
    } catch (mlErr) {
      console.warn("[ML Fallback] No se pudo conectar con ml-service:", mlErr.message);
    }

    // 2. Generar código correlativo único EXP-2026-XXXXXX
    const countRes = await pool.query("SELECT COUNT(*) FROM tramites");
    const correlativo = String(parseInt(countRes.rows[0].count, 10) + 1).padStart(6, "0");
    const codigoExpediente = `EXP-${new Date().getFullYear()}-${correlativo}`;

    const areaDestinoInicial = mlData.area_sugerida_ml || 1;

    // 3. Guardar trámite en PostgreSQL
    const insertRes = await pool.query(
      `INSERT INTO tramites (
        codigo_expediente, ciudadano_id, tipo_tramite, asunto, ruta_archivo_pdf,
        texto_extraido, prioridad_ml, score_urgencia, area_sugerida_ml, tiempo_estimado_dias, area_actual_id
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING *`,
      [
        codigoExpediente,
        ciudadanoId,
        tipo_tramite,
        asunto,
        rutaRelativa,
        mlData.texto_extraido,
        mlData.prioridad_ml,
        mlData.score_urgencia,
        areaDestinoInicial,
        mlData.tiempo_estimado_dias,
        areaDestinoInicial,
      ]
    );

    const tramite = insertRes.rows[0];

    // 4. Registrar primer movimiento en historial
    await pool.query(
      `INSERT INTO historial_tramites (tramite_id, area_origen_id, area_destino_id, usuario_responsable_id, estado_anterior, estado_nuevo, observacion)
       VALUES ($1, 1, $2, $3, NULL, 'RECIBIDO', $4)`,
      [
        tramite.id,
        areaDestinoInicial,
        ciudadanoId,
        `Ingreso digital. Prioridad ML: ${tramite.prioridad_ml} (Score: ${tramite.score_urgencia}%).`,
      ]
    );

    await registrarAuditoria({
      usuarioId: ciudadanoId,
      accion: "CREAR_TRAMITE",
      tablaAfectada: "tramites",
      registroId: tramite.id,
      datosNuevos: { codigoExpediente, prioridad_ml: tramite.prioridad_ml, areaDestinoInicial },
      ipOrigen: req.ip,
    });

    // Notificar por WebSocket a operadores
    const io = req.app.get("io");
    if (io) io.emit("nuevo_tramite", tramite);

    res.status(201).json({ mensaje: "Trámite registrado y clasificado por IA.", tramite });
  } catch (err) {
    res.status(500).json({ error: "Error al registrar el trámite.", detalle: err.message });
  }
}

async function listarTramites(req, res) {
  try {
    const { rol, id } = req.usuario;
    let query = `
      SELECT t.*, 
             u.nombres || ' ' || u.apellidos AS ciudadano_nombre, 
             u.dni AS ciudadano_dni,
             a.nombre AS area_actual_nombre,
             asug.nombre AS area_sugerida_nombre
      FROM tramites t
      JOIN usuarios u ON t.ciudadano_id = u.id
      JOIN areas a ON t.area_actual_id = a.id
      LEFT JOIN areas asug ON t.area_sugerida_ml = asug.id
    `;
    const params = [];

    if (rol === "CIUDADANO") {
      query += " WHERE t.ciudadano_id = $1";
      params.push(id);
    }

    query += " ORDER BY CASE t.prioridad_ml WHEN 'ALTA' THEN 1 WHEN 'MEDIA' THEN 2 ELSE 3 END, t.fecha_registro DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Error al listar trámites.", detalle: err.message });
  }
}

async function consultarTrackingPublico(req, res) {
  const { codigo } = req.params;
  try {
    const tramiteRes = await pool.query(
      `SELECT t.id, t.codigo_expediente, t.tipo_tramite, t.asunto, t.prioridad_ml, t.estado,
              t.tiempo_estimado_dias, t.fecha_registro, t.fecha_actualizacion,
              a.nombre AS area_actual
       FROM tramites t
       JOIN areas a ON t.area_actual_id = a.id
       WHERE UPPER(t.codigo_expediente) = UPPER($1)`,
      [codigo]
    );

    if (tramiteRes.rows.length === 0) {
      return res.status(404).json({ error: "Expediente no encontrado." });
    }

    const tramite = tramiteRes.rows[0];
    const historialRes = await pool.query(
      `SELECT h.estado_nuevo, h.observacion, h.fecha_movimiento,
              ao.nombre AS area_origen, ad.nombre AS area_destino
       FROM historial_tramites h
       LEFT JOIN areas ao ON h.area_origen_id = ao.id
       JOIN areas ad ON h.area_destino_id = ad.id
       WHERE h.tramite_id = $1
       ORDER BY h.fecha_movimiento ASC`,
      [tramite.id]
    );

    res.json({ tramite, historial: historialRes.rows });
  } catch (err) {
    res.status(500).json({ error: "Error al consultar expediente.", detalle: err.message });
  }
}

async function actualizarEstadoTramite(req, res) {
  const { id } = req.params;
  const { estado_nuevo, area_destino_id, observacion } = req.body;

  try {
    const actualRes = await pool.query("SELECT * FROM tramites WHERE id = $1", [id]);
    if (actualRes.rows.length === 0) {
      return res.status(404).json({ error: "Trámite no encontrado." });
    }

    const actual = actualRes.rows[0];
    const nuevaArea = area_destino_id || actual.area_actual_id;

    const updateRes = await pool.query(
      `UPDATE tramites 
       SET estado = $1, area_actual_id = $2, fecha_actualizacion = CURRENT_TIMESTAMP
       WHERE id = $3 RETURNING *`,
      [estado_nuevo, nuevaArea, id]
    );

    await pool.query(
      `INSERT INTO historial_tramites (tramite_id, area_origen_id, area_destino_id, usuario_responsable_id, estado_anterior, estado_nuevo, observacion)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [id, actual.area_actual_id, nuevaArea, req.usuario.id, actual.estado, estado_nuevo, observacion || "Actualización de estado."]
    );

    await registrarAuditoria({
      usuarioId: req.usuario.id,
      accion: "ACTUALIZAR_TRAMITE",
      tablaAfectada: "tramites",
      registroId: id,
      datosAnteriores: { estado: actual.estado, area_actual_id: actual.area_actual_id },
      datosNuevos: { estado: estado_nuevo, area_actual_id: nuevaArea },
      ipOrigen: req.ip,
    });

    const io = req.app.get("io");
    if (io) {
      io.emit("tramite_actualizado", {
        codigo_expediente: actual.codigo_expediente,
        estado_nuevo,
        observacion,
      });
    }

    res.json({ mensaje: "Estado actualizado y notificado en tiempo real.", tramite: updateRes.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar trámite.", detalle: err.message });
  }
}

async function listarAreas(req, res) {
  const result = await pool.query("SELECT * FROM areas WHERE activo = TRUE ORDER BY id ASC");
  res.json(result.rows);
}

module.exports = { crearTramite, listarTramites, consultarTrackingPublico, actualizarEstadoTramite, listarAreas };
