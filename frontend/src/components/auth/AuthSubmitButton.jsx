import React from "react";

export default function AuthSubmitButton({
  loading = false,
  isRegister = false,
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="btn btn-yau w-100 py-2 rounded-3 d-flex align-items-center justify-content-center gap-2 mt-3"
      style={{ height: "46px", fontSize: "1rem" }}
    >
      {loading ? (
        <>
          <span
            className="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          />
          <span>{isRegister ? "Registrando..." : "Verificando acceso..."}</span>
        </>
      ) : (
        <>
          <i
            className={`bi ${
              isRegister ? "bi-person-check-fill" : "bi-box-arrow-in-right"
            } fs-5`}
          />
          <span>{isRegister ? "Crear Cuenta Ciudadana" : "Iniciar Sesión"}</span>
        </>
      )}
    </button>
  );
}