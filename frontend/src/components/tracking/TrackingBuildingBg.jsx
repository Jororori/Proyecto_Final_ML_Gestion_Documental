import React from "react";

export default function TrackingBuildingBg() {
  return (
    <div
      className="position-absolute start-0 bottom-0 d-none d-lg-block"
      style={{
        width: "42%",
        height: "88%",
        pointerEvents: "none",
        zIndex: 1,
        opacity: 0.42,
        maskImage: "linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
      }}
    >
      <svg
        viewBox="0 0 600 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-100 h-100"
        preserveAspectRatio="xMinYMax slice"
      >
        {/* Asta y Bandera del Perú */}
        <line x1="95" y1="45" x2="95" y2="180" stroke="#94A3B8" strokeWidth="4" />
        <path d="M97 52 L145 70 L145 112 L97 94 Z" fill="#DC2626" opacity="0.6" />
        <path d="M113 58 L129 64 L129 106 L113 100 Z" fill="#FFFFFF" opacity="0.92" />

        {/* Segunda asta institucional */}
        <line x1="168" y1="80" x2="168" y2="195" stroke="#94A3B8" strokeWidth="3.5" />
        <path d="M170 86 L204 98 L204 134 L170 122 Z" fill="#1D4ED8" opacity="0.5" />

        {/* Estructura del Palacio Municipal en perspectiva izquierda */}
        <polygon points="0,125 260,210 260,520 0,520" fill="#E2E8F0" />
        <polygon points="260,210 470,275 470,520 260,520" fill="#F1F5F9" />

        {/* Cornisa superior */}
        <polygon points="0,115 260,200 475,268 475,282 260,216 0,132" fill="#CBD5E1" />

        {/* Ventanas piso superior */}
        <g fill="#94A3B8" opacity="0.55">
          <polygon points="28,175 78,191 78,242 28,226" />
          <polygon points="98,198 148,214 148,265 98,249" />
          <polygon points="168,221 218,237 218,288 168,272" />
        </g>

        {/* Ventanas piso intermedio */}
        <g fill="#94A3B8" opacity="0.48">
          <polygon points="28,262 78,277 78,328 28,313" />
          <polygon points="98,284 148,299 148,350 98,335" />
          <polygon points="168,306 218,321 218,372 168,357" />
        </g>

        {/* Pórtico central con columnas */}
        <polygon points="120,355 280,382 280,398 120,373" fill="#CBD5E1" />
        <rect x="135" y="378" width="16" height="115" fill="#DCE5F0" />
        <rect x="180" y="386" width="16" height="108" fill="#DCE5F0" />
        <rect x="225" y="394" width="16" height="100" fill="#DCE5F0" />
        <rect x="255" y="399" width="14" height="96" fill="#CBD5E1" />

        {/* Ventanas ala derecha */}
        <g fill="#94A3B8" opacity="0.4">
          <polygon points="295,260 335,273 335,318 295,305" />
          <polygon points="350,278 390,291 390,336 350,323" />
          <polygon points="405,296 445,309 445,354 405,341" />
          <polygon points="295,345 335,357 335,402 295,390" />
          <polygon points="350,362 390,374 390,419 350,407" />
        </g>

        {/* Escalinata base */}
        <polygon points="0,488 475,496 475,520 0,520" fill="#CBD5E1" />
      </svg>
    </div>
  );
}