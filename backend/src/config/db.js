const { Pool } = require("pg");
const bcrypt = require("bcryptjs");

const pool = new Pool({
  host: process.env.DB_HOST || "db",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function inicializarUsuariosBase() {
  try {
    const check = await pool.query("SELECT COUNT(*) FROM usuarios");
    if (parseInt(check.rows[0].count, 10) > 0) return;

    const hashAdmin = await bcrypt.hash("Yau2026*", 10);

    await pool.query(
      `INSERT INTO usuarios (dni, nombres, apellidos, email, telefono, password_hash, rol, area_id, consentimiento_datos)
       VALUES 
       ('10000001', 'Carlos', 'Mendoza Ríos', 'mesapartes@muniyau.gob.pe', '944111222', $1, 'OPERADOR_MP', 1, TRUE),
       ('10000002', 'Elena', 'Vargas Torres', 'rrhh@muniyau.gob.pe', '944333444', $1, 'EVALUADOR_RRHH', 3, TRUE),
       ('10000003', 'Administrador', 'General Yau', 'admin@muniyau.gob.pe', '944555666', $1, 'ADMIN', 6, TRUE)`,
      [hashAdmin]
    );
    console.log("[DB Seed] Usuarios municipales base creados (Clave: Yau2026*)");
  } catch (err) {
    console.error("[DB Seed Error]", err.message);
  }
}

module.exports = { pool, inicializarUsuariosBase };
