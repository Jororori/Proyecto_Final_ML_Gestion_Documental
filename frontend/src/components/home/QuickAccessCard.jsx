import React from "react";

export default function QuickAccessCard({ icon, title, description, onClick }) {
  return (
    <div className="quick-access-card">
      {/* Detalle decorativo sutil en la esquina superior derecha */}
      <svg
        className="position-absolute top-0 end-0"
        width="96"
        height="72"
        viewBox="0 0 96 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ pointerEvents: "none" }}
        aria-hidden="true"
      >
        <path d="M18 0 H96 V66 C76 48, 52 24, 18 0 Z" fill="#E9F2FD" opacity="0.75" />
      </svg>

      <div className="mb-3 position-relative" style={{ zIndex: 2 }}>
        {icon}
      </div>

      <h5 className="fw-bold mb-2 position-relative" style={{ color: "#092751", zIndex: 2 }}>
        {title}
      </h5>

      <p
        className="text-secondary small mb-4 position-relative flex-grow-1"
        style={{ maxWidth: "230px", lineHeight: 1.5, zIndex: 2 }}
      >
        {description}
      </p>

      <button
        type="button"
        className="btn-quick-access position-relative"
        style={{ zIndex: 2 }}
        onClick={onClick}
      >
        <span>Acceder</span>
        <i className="bi bi-arrow-right" />
      </button>
    </div>
  );
}