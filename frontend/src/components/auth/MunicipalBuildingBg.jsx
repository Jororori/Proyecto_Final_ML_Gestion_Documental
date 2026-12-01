import React from "react";

export default function MunicipalBuildingBg() {
  return (
    <div
      className="position-absolute end-0 bottom-0 d-none d-lg-block"
      style={{
        width: "44%",
        height: "88%",
        pointerEvents: "none",
        zIndex: 1,
        opacity: 0.42,
        maskImage: "linear-gradient(to left, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
      }}
    >
      <svg
        viewBox="0 0 600 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-100 h-100"
        preserveAspectRatio="xMaxYMax slice"
      >
        {/* Asta y Bandera del Perú */}
        <line x1="470" y1="50" x2="470" y2="180" stroke="#94A3B8" strokeWidth="4" />
        <path d="M472 56 L512 64 L512 108 L472 100 Z" fill="#DC2626" opacity="0.65" />
        <path d="M485 59 L499 62 L499 105 L485 102 Z" fill="#FFFFFF" opacity="0.9" />

        {/* Segunda asta (bandera institucional) */}
        <line x1="540" y1="75" x2="540" y2="185" stroke="#94A3B8" strokeWidth="3.5" />
        <path d="M542 80 L578 88 L578 124 L542 116 Z" fill="#1D4ED8" opacity="0.55" />

        {/* Edificio principal Palacio Municipal */}
        <polygon points="80,220 430,150 595,180 595,520 80,520" fill="#E2E8F0" />
        <polygon points="80,220 430,150 430,520 80,520" fill="#F1F5F9" />

        {/* Cornisa superior */}
        <polygon points="70,218 430,145 595,176 595,190 430,160 70,232" fill="#CBD5E1" />

        {/* Texto en fachada */}
        <text
          x="130"
          y="238"
          fill="#64748B"
          fontSize="16"
          fontWeight="800"
          letterSpacing="1.2"
          transform="rotate(-11 130 238)"
        >
          MUNICIPALIDAD PROVINCIAL
        </text>
        <text
          x="215"
          y="246"
          fill="#64748B"
          fontSize="16"
          fontWeight="800"
          letterSpacing="1.5"
          transform="rotate(-11 215 246)"
        >
          DE YAU
        </text>

        {/* Ventanal central de vidrio */}
        <polygon points="155,285 375,245 375,495 155,510" fill="#93C5FD" opacity="0.45" />
        {/* Divisiones de vidrio */}
        <g stroke="#CBD5E1" strokeWidth="3">
          <line x1="210" y1="275" x2="210" y2="505" />
          <line x1="265" y1="265" x2="265" y2="502" />
          <line x1="320" y1="255" x2="320" y2="498" />
          <line x1="155" y1="340" x2="375" y2="305" />
          <line x1="155" y1="400" x2="375" y2="370" />
          <line x1="155" y1="455" x2="375" y2="432" />
        </g>

        {/* Columnas laterales derechas */}
        <rect x="448" y="210" width="44" height="38" rx="2" fill="#64748B" opacity="0.55" />
        <rect x="510" y="218" width="44" height="38" rx="2" fill="#64748B" opacity="0.55" />
        <rect x="448" y="280" width="44" height="44" rx="2" fill="#64748B" opacity="0.55" />
        <rect x="510" y="286" width="44" height="44" rx="2" fill="#64748B" opacity="0.55" />
        <rect x="448" y="360" width="44" height="48" rx="2" fill="#64748B" opacity="0.55" />
        <rect x="510" y="365" width="44" height="48" rx="2" fill="#64748B" opacity="0.55" />

        {/* Escalinata de ingreso */}
        <polygon points="80,490 595,480 595,520 80,520" fill="#CBD5E1" />
      </svg>
    </div>
  );
}