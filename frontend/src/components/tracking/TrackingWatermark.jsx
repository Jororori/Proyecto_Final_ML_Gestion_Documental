import React from "react";

export default function TrackingWatermark() {
  return (
    <div
      className="position-absolute end-0 top-50 translate-middle-y d-none d-lg-block"
      style={{
        width: "215px",
        marginRight: "3.5%",
        pointerEvents: "none",
        zIndex: 1,
        opacity: 0.22,
      }}
    >
      <svg viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="rotate(6 90 100)">
          <path
            d="M30 22 H112 L144 54 V156 C144 164 138 170 130 170 H30 C22 170 16 164 16 156 V36 C16 28 22 22 30 22 Z"
            stroke="#94B3D8"
            strokeWidth="8"
            strokeLinejoin="round"
            fill="#DCE8F8"
            fillOpacity="0.35"
          />
          <path d="M110 24 V56 H142" stroke="#94B3D8" strokeWidth="8" strokeLinejoin="round" />
          <line x1="40" y1="68" x2="108" y2="68" stroke="#94B3D8" strokeWidth="8" strokeLinecap="round" />
          <line x1="40" y1="90" x2="118" y2="90" stroke="#94B3D8" strokeWidth="8" strokeLinecap="round" />
          <line x1="40" y1="112" x2="96" y2="112" stroke="#94B3D8" strokeWidth="8" strokeLinecap="round" />
          <line x1="40" y1="134" x2="82" y2="134" stroke="#94B3D8" strokeWidth="8" strokeLinecap="round" />

          {/* Lupa sobre esquina inferior derecha del documento */}
          <circle cx="122" cy="134" r="28" fill="#F2F7FD" stroke="#94B3D8" strokeWidth="9" />
          <line x1="143" y1="155" x2="168" y2="180" stroke="#94B3D8" strokeWidth="11" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}