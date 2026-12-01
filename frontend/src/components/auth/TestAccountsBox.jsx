import React from "react";

export default function TestAccountsBox({ onSelectAccount }) {
  const cuentas = [
    { rol: "Mesa de Partes", email: "mesapartes@muniyau.gob.pe" },
    { rol: "RRHH", email: "rrhh@muniyau.gob.pe" },
  ];

  return (
    <div className="auth-test-box p-3 mt-3">
      <div className="d-flex align-items-start gap-3">
        <div
          className="d-flex align-items-center justify-content-center flex-shrink-0 mt-1"
          style={{ color: "#1652a8" }}
        >
          <i className="bi bi-info-circle-fill fs-5" />
        </div>

        <div style={{ fontSize: "0.84rem", lineHeight: 1.55 }}>
          <div className="fw-bold mb-1" style={{ color: "#092751" }}>
            Cuentas de prueba (Clave: Yau2026*)
          </div>

          {cuentas.map((cuenta) => (
            <div key={cuenta.email} className="text-dark">
              <span>{cuenta.rol}: </span>
              <button
                type="button"
                className="btn btn-link p-0 border-0 align-baseline auth-test-link"
                style={{ fontSize: "0.84rem" }}
                onClick={() => onSelectAccount?.(cuenta.email, "Yau2026*")}
                title="Clic para autocompletar credenciales"
              >
                {cuenta.email}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}