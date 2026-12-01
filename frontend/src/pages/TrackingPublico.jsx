import React, { useState } from "react";
import api from "../services/api";
import StatusBadge from "../components/ui/StatusBadge";
import TramiteTimeline from "../components/tramites/TramiteTimeline";

export default function TrackingPublico() {
  const [codigo, setCodigo] = useState("");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const buscarExpediente = async (e) => {
    e.preventDefault();
    if (!codigo.trim()) return;
    setCargando(true);
    setError("");
    setResultado(null);

    try {
      const { data } = await api.get(`/tramites/tracking/${codigo.trim()}`);
      setResultado(data);
    } catch (err) {
      setError(err.response?.data?.error || "No se encontró el expediente ingresado.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-yau-primary text-white py-3">
              <h5 className="mb-0">
                <i className="bi bi-file-earmark-check me-2 text-warning"></i>
                Seguimiento de Trámites en Tiempo Real
              </h5>
            </div>
            <div className="card-body p-4">
              <p className="text-muted">
                Ingrese su código de expediente (ejemplo: <code>EXP-2026-000001</code>) para verificar el estado, prioridad asignada por IA y área encargada.
              </p>

              <form onSubmit={buscarExpediente} className="row g-2">
                <div className="col-sm-9">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Ej: EXP-2026-000001"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    required
                  />
                </div>
                <div className="col-sm-3 d-grid">
                  <button className="btn btn-yau btn-lg" type="submit" disabled={cargando}>
                    {cargando ? "Buscando..." : "Consultar"}
                  </button>
                </div>
              </form>

              {error && (
                <div className="alert alert-danger mt-3 mb-0">
                  <i className="bi bi-exclamation-circle me-2"></i>{error}
                </div>
              )}

              {resultado && (
                <div className="mt-4 pt-3 border-top">
                  <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                    <div>
                      <h5 className="fw-bold text-primary mb-1">{resultado.tramite.codigo_expediente}</h5>
                      <div className="text-muted">{resultado.tramite.tipo_tramite}</div>
                    </div>
                    <div className="d-flex gap-2">
                      <StatusBadge value={resultado.tramite.prioridad_ml} />
                      <StatusBadge value={resultado.tramite.estado} />
                    </div>
                  </div>

                  <div className="row g-3 bg-light p-3 rounded border mb-3">
                    <div className="col-md-6">
                      <small className="text-muted d-block">Asunto</small>
                      <strong>{resultado.tramite.asunto}</strong>
                    </div>
                    <div className="col-md-3">
                      <small className="text-muted d-block">Oficina Actual</small>
                      <strong>{resultado.tramite.area_actual}</strong>
                    </div>
                    <div className="col-md-3">
                      <small className="text-muted d-block">Tiempo Estimado (IA)</small>
                      <strong>{resultado.tramite.tiempo_estimado_dias} días hábiles</strong>
                    </div>
                  </div>

                  <h6 className="fw-bold">Historial de Movimientos</h6>
                  <TramiteTimeline historial={resultado.historial} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
