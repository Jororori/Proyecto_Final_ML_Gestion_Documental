import React from "react";

export default function TrackingWaves() {
  return (
    <>
      {/* Curva sutil clara superior */}
      <svg
        className="position-absolute top-0 start-0 w-100"
        style={{ height: "230px", pointerEvents: "none", zIndex: 1 }}
        viewBox="0 0 1440 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M0 165 C340 45, 760 15, 1180 0 H0 V165 Z"
          fill="#DCE8F8"
          opacity="0.45"
        />
      </svg>

      {/* Ondas dorado y azul marino en esquina inferior derecha */}
      <svg
        className="position-absolute bottom-0 end-0"
        style={{ width: "560px", maxWidth: "80vw", height: "210px", pointerEvents: "none", zIndex: 2 }}
        viewBox="0 0 560 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Onda azul clara suave de fondo */}
        <path
          d="M0 210 C150 155, 320 95, 560 72 L560 210 Z"
          fill="#D4E3F6"
          opacity="0.55"
        />
        {/* Cinta dorada */}
        <path
          d="M110 210 C250 168, 395 102, 560 88 L560 210 Z"
          fill="#F5B82E"
        />
        {/* Onda azul marino principal */}
        <path
          d="M150 210 C295 178, 420 124, 560 112 L560 210 Z"
          fill="#0B3063"
        />
        {/* Base azul marino oscura */}
        <path
          d="M275 210 C390 190, 480 162, 560 150 L560 210 Z"
          fill="#061C3D"
        />
      </svg>
    </>
  );
}