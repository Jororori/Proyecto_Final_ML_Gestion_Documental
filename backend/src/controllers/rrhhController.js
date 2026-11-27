const axios = require("axios");
const { pool } = require("../config/db");
const { registrarAuditoria } = require("../services/auditService");

const ML_URL = process.env.ML_SERVICE_URL || "http://ml-service:8000";

async function listarConvocatorias(req, res) {
  try {
    const result = await pool.query(
      `SELECT c.*, a.nombre AS area_nombre,
              (SELECT COUNT(*) FROM postulaciones p WHERE p.convocatoria_id = c.id) AS total_postulantes
       FROM convocatorias c
       JOIN areas a ON c.area_solicitante_id = a.id
       ORDER BY c.creado_en DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Error al listar convocatorias.", detalle: err.message });
  }
}

async function crearConvocatoria(req, res) {
  const { codigo_proceso, titulo_puesto, area_solicitante_id, descripcion_perfil, requisitos_json, fecha_inicio, fecha_fin } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO convocatorias (codigo_proceso, titulo_puesto, area_solicitante_id, descripcion_perfil, requisitos_json, fecha_inicio, fecha_fin)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [codigo_proceso, titulo_puesto, area_solicitante_id, descripcion_perfil, JSON.stringify(requisitos_json), fecha_inicio, fecha_fin]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al crear convocatoria.", detalle: err.message });
  }
}

async function postularConvocatoria(req, res) {
  const { convocatoriaId } = req.params;
  const postulanteId = req.usuario.id;

  if (!req.file) {
    return res.status(400).json({ error: "Debe subir su Currículum Vitae en formato PDF." });
  }

  const rutaCvRelativa = `cvs/${req.file.filename}`;

  try {
    const convRes = await pool.query("SELECT * FROM convocatorias WHERE id = $1", [convocatoriaId]);
    if (convRes.rows.length === 0) {
      return res.status(404).json({ error: "Convocatoria no encontrada." });
    }
    const convocatoria = convRes.rows[0];

    // Llamar al motor NLP de Python para evaluar el CV
    const mlResp = await axios.post(`${ML_URL}/api/ml/evaluar-cv`, {
      ruta_cv_pdf: rutaCvRelativa,
      descripcion_perfil: convocatoria.descripcion_perfil,
      requisitos_json: convocatoria.requisitos_json,
    });

    const evalML = mlResp.data;
    const estadoPost = evalML.es_apto ? "EVALUADO_ML" : "NO_APTO";

    const insertRes = await pool.query(
      `INSERT INTO postulaciones (convocatoria_id, postulante_id, ruta_cv_pdf, puntaje_compatibilidad, detalles_evaluacion_json, es_apto, estado_postulacion)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [
        convocatoriaId,
        postulanteId,
        rutaCvRelativa,
        evalML.puntaje_compatibilidad,
        JSON.stringify(evalML.detalles),
        evalML.es_apto,
        estadoPost,
      ]
    );

    await registrarAuditoria({
      usuarioId: postulanteId,
      accion: "POSTULACION_EVALUADA_ML",
      tablaAfectada: "postulaciones",
      registroId: insertRes.rows[0].id,
      datosNuevos: { convocatoriaId, puntaje: evalML.puntaje_compatibilidad, es_apto: evalML.es_apto },
      ipOrigen: req.ip,
    });

    res.status(201).json({
      mensaje: "Postulación registrada y evaluada automáticamente.",
      postulacion: insertRes.rows[0],
    });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ error: "Usted ya ha postulado a esta convocatoria." });
    }
    res.status(500).json({ error: "Error al procesar la postulación.", detalle: err.message });
  }
}

async function obtenerRankingPostulantes(req, res) {
  const { convocatoriaId } = req.params;
  try {
    const result = await pool.query(
      `SELECT p.*, u.dni, u.nombres, u.apellidos, u.email, u.telefono
       FROM postulaciones p
       JOIN usuarios u ON p.postulante_id = u.id
       WHERE p.convocatoria_id = $1
       ORDER BY p.puntaje_compatibilidad DESC, p.fecha_postulacion ASC`,
      [convocatoriaId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener ranking de postulantes.", detalle: err.message });
  }
}

module.exports = { listarConvocatorias, crearConvocatoria, postularConvocatoria, obtenerRankingPostulantes };
