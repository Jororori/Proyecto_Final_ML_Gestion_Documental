const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");
const { registrarAuditoria } = require("../services/auditService");

async function registrarCiudadano(req, res) {
  const { dni, nombres, apellidos, email, telefono, password, consentimiento_datos } = req.body;

  if (!consentimiento_datos) {
    return res.status(400).json({ error: "Debe aceptar la política de protección de datos personales." });
  }

  try {
    const existe = await pool.query("SELECT id FROM usuarios WHERE dni = $1 OR email = $2", [dni, email]);
    if (existe.rows.length > 0) {
      return res.status(409).json({ error: "El DNI o correo electrónico ya se encuentra registrado." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO usuarios (dni, nombres, apellidos, email, telefono, password_hash, rol, consentimiento_datos)
       VALUES ($1, $2, $3, $4, $5, $6, 'CIUDADANO', $7)
       RETURNING id, dni, nombres, apellidos, email, rol`,
      [dni, nombres, apellidos, email, telefono, passwordHash, consentimiento_datos]
    );

    const nuevoUsuario = result.rows[0];
    await registrarAuditoria({
      usuarioId: nuevoUsuario.id,
      accion: "REGISTRO_CIUDADANO",
      tablaAfectada: "usuarios",
      registroId: nuevoUsuario.id,
      datosNuevos: { dni, email, consentimiento_datos },
      ipOrigen: req.ip,
    });

    res.status(201).json({ mensaje: "Ciudadano registrado exitosamente.", usuario: nuevoUsuario });
  } catch (err) {
    res.status(500).json({ error: "Error interno al registrar ciudadano.", detalle: err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      `SELECT u.*, a.nombre AS area_nombre 
       FROM usuarios u 
       LEFT JOIN areas a ON u.area_id = a.id 
       WHERE u.email = $1 AND u.activo = TRUE`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Credenciales inválidas." });
    }

    const usuario = result.rows[0];
    const valido = await bcrypt.compare(password, usuario.password_hash);
    if (!valido) {
      return res.status(401).json({ error: "Credenciales inválidas." });
    }

    const payload = {
      id: usuario.id,
      dni: usuario.dni,
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      email: usuario.email,
      rol: usuario.rol,
      area_id: usuario.area_id,
      area_nombre: usuario.area_nombre,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "8h" });
    res.json({ token, usuario: payload });
  } catch (err) {
    res.status(500).json({ error: "Error en inicio de sesión.", detalle: err.message });
  }
}

module.exports = { registrarCiudadano, login };
