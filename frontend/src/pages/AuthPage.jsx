import React, { useState } from "react";
import api from "../services/api";
import MunicipalEmblem from "../components/auth/MunicipalEmblem";
import LoginWaves from "../components/auth/LoginWaves";
import MunicipalBuildingBg from "../components/auth/MunicipalBuildingBg";
import AuthCardHeader from "../components/auth/AuthCardHeader";
import AuthInputField from "../components/auth/AuthInputField";
import AuthSubmitButton from "../components/auth/AuthSubmitButton";
import TestAccountsBox from "../components/auth/TestAccountsBox";
import RegisterExtraFields from "../components/auth/RegisterExtraFields";

export default function AuthPage({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [form, setForm] = useState({
    nombre_completo: "",
    dni: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSelectTestAccount = (email, password) => {
    setError("");
    setExito("");
    setForm((prev) => ({ ...prev, email, password }));
  };

  const toggleMode = () => {
    setIsRegister((prev) => !prev);
    setError("");
    setExito("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? {
            nombre_completo: form.nombre_completo,
            dni: form.dni,
            email: form.email,
            password: form.password,
          }
        : {
            email: form.email,
            password: form.password,
          };

      const { data } = await api.post(endpoint, payload);

      if (data.token && data.usuario) {
        localStorage.setItem("yau_token", data.token);
        localStorage.setItem("yau_usuario", JSON.stringify(data.usuario));
        onLoginSuccess(data.usuario);
      } else if (isRegister) {
        setExito(data.mensaje || "Cuenta creada correctamente. Ahora inicia sesión.");
        setIsRegister(false);
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.mensaje ||
          "No se pudo completar la autenticación. Verifica tus credenciales."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-scene">
      <LoginWaves />
      <MunicipalBuildingBg />

      <div className="container-fluid px-3 px-md-5 py-5 position-relative" style={{ zIndex: 10 }}>
        <div className="row align-items-center justify-content-center g-4">
          <div className="col-12 col-lg-4 d-flex justify-content-center">
            <MunicipalEmblem />
          </div>

          <div className="col-12 col-md-9 col-lg-4 d-flex justify-content-center">
            <div className="auth-card w-100" style={{ maxWidth: "445px" }}>
              <AuthCardHeader isRegister={isRegister} />

              <div className="px-4 pb-4 pt-2">
                {error && (
                  <div className="alert alert-danger py-2 px-3 small d-flex align-items-center gap-2 mb-3">
                    <i className="bi bi-exclamation-triangle-fill flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {exito && (
                  <div className="alert alert-success py-2 px-3 small d-flex align-items-center gap-2 mb-3">
                    <i className="bi bi-check-circle-fill flex-shrink-0" />
                    <span>{exito}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {isRegister && (
                    <RegisterExtraFields form={form} onChange={handleChange} />
                  )}

                  <AuthInputField
                    id="auth-email"
                    name="email"
                    label="Correo Electrónico"
                    iconClass="bi-envelope-fill"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Ingresa tu correo electrónico"
                    autoComplete="email"
                  />

                  <AuthInputField
                    id="auth-password"
                    name="password"
                    label="Contraseña"
                    iconClass="bi-lock-fill"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Ingresa tu contraseña"
                    autoComplete={isRegister ? "new-password" : "current-password"}
                  />

                  <AuthSubmitButton loading={loading} isRegister={isRegister} />
                </form>

                <div className="auth-divider my-3">
                  <span className="small text-secondary">
                    {isRegister ? "¿Ya tienes cuenta? " : "¿Eres ciudadano nuevo? "}
                    <button
                      type="button"
                      onClick={toggleMode}
                      className="btn btn-link p-0 border-0 align-baseline fw-bold text-decoration-none"
                      style={{ color: "#1652a8", fontSize: "0.875rem" }}
                    >
                      {isRegister ? "Inicia sesión" : "Regístrate aquí"}
                    </button>
                  </span>
                </div>

                {!isRegister && (
                  <TestAccountsBox onSelectAccount={handleSelectTestAccount} />
                )}
              </div>
            </div>
          </div>

          <div className="d-none d-lg-block col-lg-4" />
        </div>
      </div>
    </section>
  );
}