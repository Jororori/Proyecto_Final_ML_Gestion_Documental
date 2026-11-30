import React from "react";
import StatusBadge from "../ui/StatusBadge";

export default function TramiteTimeline({ historial = [] }) {
  if (historial.length === 0) {
    return <p className="text-muted">No hay movimientos registrados aún.</p>;
  }

  return (
    <div className="mt-3">
      {historial.map((item, idx) => (
        <div key={idx} className="timeline-item">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <StatusBadge value={item.estado_nuevo} />
            <small className="text-muted">
              <i className="bi bi-calendar-event me-1"></i>
              {new Date(item.fecha_movimiento).toLocaleString("es-PE")}
            </small>
          </div>
          <div className="mt-1 fw-semibold text-dark">
            {item.area_origen ? `${item.area_origen} → ` : ""}
            <span className="text-primary">{item.area_destino}</span>
          </div>
          {item.observacion && (
            <p className="mb-0 mt-1 small text-secondary bg-light p-2 rounded border">
              {item.observacion}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
