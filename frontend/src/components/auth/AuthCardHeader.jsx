import React from "react";

export default function AuthCardHeader({ isRegister = false }) {
  return (
    <>
      <div className="auth-card-header text-center text-white">
        <div className="d-flex align-items-center justify-content-center gap-3 mb-2">
          <span className="auth-header-line" />
          {/* Ícono SVG de documento + perfil + lupa (Gestión Documental y ML) */}
          <svg
            width="44"
            height="44"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="8"
              y="5"
              width="25"
              height="34"
              rx="3"
              stroke="#FFFFFF"
              strokeWidth="2.4"
            />
            <circle cx="16.5" cy="14" r="3" stroke="#FFFFFF" strokeWidth="2" />
            <path
              d="M12.5 21C12.5 18.8 14.3 17.5 16.5 17.5C18.7 17.5 20.5 18.8 20.5 21"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line x1="23" y1="13" x2="29" y2="13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="23" y1="18" x2="29" y2="18" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="12.5" y1="26" x2="25" y2="26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="12.5" y1="31" x2="22" y2="31" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <circle cx="32.5" cy="31.5" r="6.5" fill="#092751" stroke="#FFFFFF" strokeWidth="2.4" />
            <circle cx="32.5" cy="30" r="2" fill="#FFFFFF" />
            <path
              d="M29.5 34.5C30.2 33.2 31.3 32.6 32.5 32.6C33.7 32.6 34.8 33.2 35.5 34.5"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <line x1="37.2" y1="36.2" x2="42" y2="41" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
          <span className="auth-header-line" />
        </div>

        <h4 className="fw-bold mb-0" style={{ letterSpacing: "-0.01em" }}>
          {isRegister ? "Registro de Ciudadano" : "Acceso al Sistema Municipal"}
        </h4>
      </div>

      <div className="text-center px-4 pt-3 pb-1">
        <p className="mb-0 text-secondary" style={{ fontSize: "0.86rem", fontWeight: 500 }}>
          Gestión Documental y Selección de Currículos con Machine Learning
        </p>
      </div>
    </>
  );
}