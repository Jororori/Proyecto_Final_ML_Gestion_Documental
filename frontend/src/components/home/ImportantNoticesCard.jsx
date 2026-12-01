import React, { useState } from "react";

const AVISOS_BASE = [
  {
    fecha: "24/11/2025",
    titulo: "Nueva convocatoria CAS 2025",
    detalle: "Postula hasta el 30 de noviembre.",
  },
  {
    fecha: "20/11/2025",
    titulo: "Comunicado Oficial",
    detalle: "Horario de atención en fechas festivas.",
  },
  {
    fecha: "15/11/2025",
    titulo: "Mesa de Partes Virtual",
    detalle: "Disponible las 24 horas.",
  },
];

const AVISOS_ADICIONALES = [
  {
    fecha: "10/11/2025",
    titulo: "Actualización del Portal Digital",
    detalle: "Seguimiento en tiempo real con priorización IA.",
  },
];

export default function ImportantNoticesCard() {
  const [verTodos, setVerTodos] = useState(false);
  const lista = verTodos ? [...AVISOS_BASE, ...AVISOS_ADICIONALES] : AVISOS_BASE;

  return (
    <aside className="notices-card h-100 d-flex flex-column">
      <div className="notices-card-header d-flex align-items-center gap-2 text-white">
        <i className="bi bi-megaphone-fill fs-4" style={{ color: "#F5B82E" }} />
        <h5 className="fw-bold mb-0" style={{ letterSpacing: "-0.01em" }}>
          Avisos Importantes
        </h5>
      </div>

      <div className="p-3 px-4 flex-grow-1 d-flex flex-column justify-content-between">
        <div>
          {lista.map((aviso, index) => (
            <div key={index} className="notice-item py-3 d-flex align-items-start gap-3">
              <span className="notice-dot" />
              <div style={{ lineHeight: 1.4 }}>
                <div className="small text-secondary mb-1">{aviso.fecha}</div>
                <div className="fw-bold" style={{ color: "#092751", fontSize: "0.95rem" }}>
                  {aviso.titulo}
                </div>
                <div className="small text-secondary">{aviso.detalle}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-end pt-2">
          <button
            type="button"
            className="btn btn-link p-0 text-decoration-none fw-bold small d-inline-flex align-items-center gap-1"
            style={{ color: "#124285" }}
            onClick={() => setVerTodos((prev) => !prev)}
          >
            <span>{verTodos ? "Ver menos" : "Ver más"}</span>
            <i className={`bi ${verTodos ? "bi-arrow-up" : "bi-arrow-right"}`} />
          </button>
        </div>
      </div>
    </aside>
  );
}