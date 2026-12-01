import React from "react";

export default function HomeBottomWave() {
  return (
    <div className="w-100 mt-auto" style={{ lineHeight: 0, pointerEvents: "none" }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-100"
        style={{ height: "78px", display: "block" }}
        preserveAspectRatio="none"
      >
        {/* Trazo dorado izquierdo */}
        <path
          d="M0 10 C180 35, 310 75, 480 96 L0 110 Z"
          fill="#F5B82E"
        />
        {/* Onda azul marino continua hasta el borde derecho */}
        <path
          d="M0 44 C190 92, 410 56, 670 64 C960 72, 1210 92, 1440 72 L1440 110 L0 110 Z"
          fill="#092751"
        />
        <path
          d="M0 68 C260 98, 520 76, 860 88 C1110 96, 1290 96, 1440 86 L1440 110 L0 110 Z"
          fill="#061C3D"
        />
      </svg>
    </div>
  );
}