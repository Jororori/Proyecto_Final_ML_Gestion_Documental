import React from "react";
import TramiteTimeline from "../tramites/TramiteTimeline";
import StatusBadge from "../ui/StatusBadge";

export default function TrackingResultPanel({ tramite }) {
  if (!tramite) return null;

  return (
    <div className="tracking-card mt-4 p-4 p-md-5">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-4">
        <div>
          <span className="text-secondary small d-block">Expediente encontrado</span>
          <h5 className="fw-bold mb-0" style={{ color: "#092751" }}>
            {tramite.codigo_expediente}
          </h5>
        </div>
        <StatusBadge estado={tramite.estado} />
      </div>

      <div className="row g-4">
        <div className="col-12 col-md-5">
          <div className="p-3 rounded-3 border bg-light h-100">
            <div className="mb-3">
              <div className="small text-secondary">Tipo de Trámite</div>
              <div className="fw-semibold text-dark">{tramite.tipo_tramite}</div>
            </div>

            <div className="mb-3">
              <div className="small text-secondary">Asunto</div>
              <div className="text-dark">{tramite.asunto}</div>
            </div>

            {tramite.prioridad_ml && (
              <div className="mb-3">
                <div className="small text-secondary">Prioridad asignada por IA</div>
                <span className="badge bg-warning text-dark fw-semibold">
                  {tramite.prioridad_ml}
                </span>
              </div>
            )}

            {tramite.area_actual && (
              <div>
                <div className="small text-secondary">Área encargada</div>
                <div className="fw-semibold text-dark">{tramite.area_actual}</div>
              </div>
            )}
          </div>
        </div>

        <div className="col-12 col-md-7">
          <h6 className="fw-bold mb-3" style={{ color: "#092751" }}>
            <i className="bi bi-clock-history me-2" />
            Historial del Expediente
          </h6>
          <TramiteTimeline movimientos={tramite.movimientos || []} />
        </div>
      </div>
    </div>
  );
}