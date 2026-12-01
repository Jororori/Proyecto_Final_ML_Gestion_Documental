const { pool } = require("../config/db");

async function registrarAuditoria({ usuarioId, accion, tablaAfectada, registroId, datosAnteriores = null, datosNuevos = null, ipOrigen = "0.0.0.0" }) {
  try {
    await pool.query(
      `INSERT INTO auditoria_logs (usuario_id, accion, tabla_afectada, registro_id, datos_anteriores, datos_nuevos, ip_origen)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        usuarioId || null,
        accion,
        tablaAfectada,
        String(registroId),
        datosAnteriores ? JSON.stringify(datosAnteriores) : null,
        datosNuevos ? JSON.stringify(datosNuevos) : null,
        ipOrigen,
      ]
    );
  } catch (err) {
    console.error("[Auditoría Error]", err.message);
  }
}

module.exports = { registrarAuditoria };
