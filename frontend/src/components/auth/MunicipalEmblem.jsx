import React from "react";

export default function MunicipalEmblem() {
  return (
    <div className="text-center position-relative" style={{ zIndex: 5 }}>
      {/* Escudo SVG Institucional: Sol, Palacio Municipal y Olas */}
      <svg
        width="170"
        height="145"
        viewBox="0 0 200 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-3"
        aria-label="Escudo Municipalidad Provincial de Yau"
      >
        {/* Rayos del sol */}
        <g stroke="#F5B82E" strokeWidth="3.5" strokeLinecap="round">
          <line x1="100" y1="8" x2="100" y2="26" />
          <line x1="82" y1="11" x2="87" y2="28" />
          <line x1="118" y1="11" x2="113" y2="28" />
          <line x1="65" y1="19" x2="75" y2="33" />
          <line x1="135" y1="19" x2="125" y2="33" />
          <line x1="50" y1="32" x2="64" y2="43" />
          <line x1="150" y1="32" x2="136" y2="43" />
          <line x1="40" y1="49" x2="56" y2="55" />
          <line x1="160" y1="49" x2="144" y2="55" />
          <line x1="34" y1="67" x2="50" y2="69" />
          <line x1="166" y1="67" x2="150" y2="69" />
        </g>

        {/* Semicírculo solar */}
        <path d="M52 72 A48 48 0 0 1 148 72 Z" fill="#FDE68A" opacity="0.65" />

        {/* Techo triangular / Frontón */}
        <polygon points="100,32 42,67 158,67" fill="#092751" stroke="#F5B82E" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="100" cy="54" r="6" fill="#F5B82E" />
        <rect x="46" y="67" width="108" height="7" rx="2" fill="#F5B82E" />

        {/* Cuerpo y Columnas del Palacio Municipal */}
        <rect x="52" y="74" width="96" height="50" fill="#092751" />
        <rect x="59" y="77" width="11" height="44" rx="2" fill="#F5B82E" />
        <rect x="81" y="77" width="11" height="44" rx="2" fill="#F5B82E" />
        <rect x="108" y="77" width="11" height="44" rx="2" fill="#F5B82E" />
        <rect x="130" y="77" width="11" height="44" rx="2" fill="#F5B82E" />

        {/* Base dorada */}
        <rect x="44" y="122" width="112" height="8" rx="3" fill="#F5B82E" />

        {/* Olas institucionales inferiores */}
        <path
          d="M25 140 C55 126, 85 152, 118 138 C142 128, 162 132, 178 140 C158 148, 138 146, 116 151 C82 159, 55 140, 25 140 Z"
          fill="#092751"
        />
        <path
          d="M42 154 C70 144, 96 164, 128 152 C145 146, 158 148, 168 153 C148 161, 132 162, 110 165 C82 168, 62 158, 42 154 Z"
          fill="#123E7A"
        />
      </svg>

      <h2
        className="fw-bold mb-1"
        style={{ color: "#092751", fontSize: "2.05rem", lineHeight: 1.15, letterSpacing: "-0.02em" }}
      >
        Municipalidad
        <br />
        Provincial de Yau
      </h2>

      <p className="fst-italic mb-2" style={{ color: "#1e3a5f", fontSize: "1.05rem" }}>
        Trabajando por un mejor Yau
      </p>

      {/* Trazo curvo dorado bajo el lema */}
      <svg width="165" height="16" viewBox="0 0 165 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 13 C55 2, 115 2, 160 9" stroke="#F5B82E" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}