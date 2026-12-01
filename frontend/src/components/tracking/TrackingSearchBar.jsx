import React from "react";

export default function TrackingSearchBar({
  codigo,
  onChangeCodigo,
  onSubmit,
  cargando = false,
}) {
  return (
    <form onSubmit={onSubmit} className="row g-3 align-items-center">
      <div className="col-12 col-md-8">
        <div className="tracking-input-wrapper">
          <span className="tracking-input-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M5 4 H16 L21 9 V22 C21 22.8 20.3 23.5 19.5 23.5 H6.5 C5.7 23.5 5 22.8 5 22 V4 Z"
                stroke="#092751"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M15.5 4.2 V9.5 H20.8" stroke="#092751" strokeWidth="2" strokeLinejoin="round" />
              <line x1="8.5" y1="12" x2="14.5" y2="12" stroke="#092751" strokeWidth="1.9" strokeLinecap="round" />
              <line x1="8.5" y1="16" x2="13" y2="16" stroke="#092751" strokeWidth="1.9" strokeLinecap="round" />
              <circle cx="19.5" cy="18.5" r="3.8" fill="#FFFFFF" stroke="#092751" strokeWidth="2" />
              <line x1="22.3" y1="21.3" x2="25.5" y2="24.5" stroke="#092751" strokeWidth="2.3" strokeLinecap="round" />
            </svg>
          </span>

          <input
            type="text"
            className="tracking-input-field"
            placeholder="Ej: EXP-2026-000001"
            value={codigo}
            onChange={(e) => onChangeCodigo(e.target.value)}
            aria-label="Código de expediente"
            required
          />
        </div>
      </div>

      <div className="col-12 col-md-4">
        <button
          type="submit"
          disabled={cargando}
          className="btn btn-tracking-search w-100 d-flex align-items-center justify-content-center gap-2"
        >
          {cargando ? (
            <>
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
              <span>Consultando...</span>
            </>
          ) : (
            <>
              <i className="bi bi-search" />
              <span>Consultar</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}