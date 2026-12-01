import React from "react";

export default function TrackingCardHeader() {
  return (
    <div className="tracking-card-header d-flex align-items-center gap-3">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <path
          d="M6 5.5 C6 4.4 6.9 3.5 8 3.5 H20 L26.5 10 V27.5 C26.5 28.6 25.6 29.5 24.5 29.5 H8 C6.9 29.5 6 28.6 6 27.5 V5.5 Z"
          stroke="#F5B82E"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M19.5 4 V10.5 H26" stroke="#F5B82E" strokeWidth="2.3" strokeLinejoin="round" />
        <line x1="10.5" y1="13" x2="18" y2="13" stroke="#F5B82E" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="10.5" y1="18" x2="16.5" y2="18" stroke="#F5B82E" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="10.5" y1="23" x2="15" y2="23" stroke="#F5B82E" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="24" cy="23.5" r="5.2" fill="#092751" stroke="#F5B82E" strokeWidth="2.3" />
        <line x1="28" y1="27.5" x2="32.5" y2="32" stroke="#F5B82E" strokeWidth="2.7" strokeLinecap="round" />
      </svg>

      <h4 className="fw-bold text-white mb-0" style={{ letterSpacing: "-0.015em" }}>
        Seguimiento de Trámites en Tiempo Real
      </h4>
    </div>
  );
}