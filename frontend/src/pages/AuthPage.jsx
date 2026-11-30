import React, { useState } from "react";
import api from "../services/api";

export default function AuthPage({ onLoginSuccess }) {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [form, setForm] = useState({
    dni: "",
    nombres: "",
    apellidos: "",
    email: "",
    telefono: "",
    password: "",
    consentimiento_datos: false,
  });
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: "", texto: "" });

    try {
      if (modoRegistro) {
        await api.post("/auth/registro", form);
        setMensaje({ tipo: "success", texto: "Registro exitoso. Ahora puede iniciar sesión." });
        setModoRegistro(false);
      } else {
        const { data } = await api.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        localStorage.setItem("yau_token", data.token);
        localStorage.setItem("yau_usuario", JSON.stringify(data.usuario));
        onLoginSuccess(data.usuario);
      }
    } catch (err) {
      setMensaje({
        tipo: "danger",
        texto: err.response?.data?.error || "Ocurrió un error al procesar la solicitud.",
      });
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow border-0">
            <div className="card-header bg-yau-primary text-white text-center py-3">
              <h5 className="mb-0">{modoRegistro ? "Registro de Ciudadano" : "Acceso al Sistema Municipal"}</h5>
            </div>
            <div className="card-body p-4">
              {mensaje.texto && <div className={`alert alert-${mensaje.tipo}`}>{mensaje.texto}</div>}

              <form onSubmit={handleSubmit}>
                {modoRegistro && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">DNI (8 dígitos)</label>
                      <input
                        type="text"
                        maxLength="8"
                        className="form-control"
                        required
                        value={form.dni}
                        onChange={(e) => setForm({ ...form, dni: e.target.value })}
                      />
                    </div>
                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <label className="form-label">Nombres</label>
                        <input
                          type="text"
                          className="form-control"
                          required
                          value={form.nombres}
                          onChange={(e) => setForm({ ...form, nombres: e.target.value })}
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label">Apellidos</label>
                        <input
                          type="text"
                          className="form-control"
                          required
                          value={form.apellidos}
                          onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Teléfono</label>
                      <input
                        type="text"
                        className="form-control"
                        value={form.telefono}
                        onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                      />
                    </div>
                  </>
                )}

                <div className="mb-3">
                  <label className="form-label">Correo Electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>

                {modoRegistro && (
                  <div className="form-check mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="chkProteccionDatos"
                      checked={form.consentimiento_datos}
                      onChange={(e) => setForm({ ...form, consentimiento_datos: e.target.checked })}
                      required
                    />
                    <label className="form-check-label small text-muted" htmlFor="chkProteccionDatos">
                      Autorizo el tratamiento de mis datos personales conforme a la Ley N° 29733 de Protección de Datos Personales.
                    </label>
                  </div>
                )}

                <div className="d-grid mb-3">
                  <button type="submit" className="btn btn-yau">
                    {modoRegistro ? "Crear Cuenta" : "Iniciar Sesión"}
                  </button>
                </div>
              </form>

              <div className="text-center">
                <button
                  type="button"
                  className="btn btn-link btn-sm text-decoration-none"
                  onClick={() => setModoRegistro(!modoRegistro)}
                >
                  {modoRegistro ? "¿Ya tienes cuenta? Inicia sesión" : "¿Eres ciudadano nuevo? Regístrate aquí"}
                </button>
              </div>

              {!modoRegistro && (
                <div className="mt-3 p-2 bg-light border rounded small text-muted">
                  <strong>Cuentas de prueba (Clave: <code>Yau2026*</code>):</strong>
                  <div>Mesa de Partes: <code>mesapartes@muniyau.gob.pe</code></div>
                  <div>RRHH: <code>rrhh@muniyau.gob.pe</code></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
