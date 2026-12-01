import React from "react";

export default function LoginWaves() {
  return (
    <>
      {/* Curva sutil superior izquierda */}
      <svg
        className="position-absolute top-0 start-0 d-none d-lg-block"
        style={{ width: "420px", height: "220px", pointerEvents: "none", zIndex: 1 }}
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 0 H420 C310 95, 170 150, 0 175 Z" fill="#DDE7F4" opacity="0.45" />
      </svg>

      {/* Ondas azul marino y dorado en la esquina inferior izquierda */}
      <svg
        className="position-absolute bottom-0 start-0"
        style={{ width: "460px", maxWidth: "65vw", height: "210px", pointerEvents: "none", zIndex: 2 }}
        viewBox="0 0 460 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Cinta dorada superior */}
        <path
          d="M0 32 C105 78, 225 135, 420 210 L0 210 Z"
          fill="#F5B82E"
          opacity="0.92"
        />
        {/* Capa intermedia blanca suave */}
        <path
          d="M0 64 C110 105, 220 155, 390 210 L0 210 Z"
          fill="#FFFFFF"
          opacity="0.7"
        />
        {/* Onda azul marino institucional */}
        <path
          d="M0 80 C115 118, 215 162, 375 210 L0 210 Z"
          fill="#092751"
        />
        {/* Detalle azul más oscuro en la base */}
        <path
          d="M0 135 C95 162, 185 186, 295 210 L0 210 Z"
          fill="#061C3D"
        />
      </svg>
    </>
  );
}