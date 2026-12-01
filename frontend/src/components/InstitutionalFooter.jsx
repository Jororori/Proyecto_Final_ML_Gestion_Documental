import React from "react";

export default function InstitutionalFooter() {
  return (
    <footer className="bg-yau-primary text-white py-2 mt-auto">
      <div className="container-fluid px-4 d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2 small opacity-90 text-center text-md-start" style={{ fontSize: "0.82rem" }}>
          <i className="bi bi-c-circle" />
          <span>
            Municipalidad Provincial de Yau — Plataforma de Modernización y Transparencia Pública (2026)
          </span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <span className="navbar-yau-divider d-none d-md-inline-block" style={{ height: "18px" }} />
          <div className="text-center text-md-end lh-1">
            <div className="fst-italic fw-medium" style={{ fontSize: "0.84rem" }}>
              Un municipio más cerca de ti
            </div>
            <svg
              width="110"
              height="8"
              viewBox="0 0 120 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mt-1"
            >
              <path
                d="M4 8 C38 1, 82 1, 116 6"
                stroke="#F5B82E"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}