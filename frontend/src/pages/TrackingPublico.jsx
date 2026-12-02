import React, { useState } from "react";
import api from "../services/api";
import TrackingBuildingBg from "../components/tracking/TrackingBuildingBg";
import TrackingWatermark from "../components/tracking/TrackingWatermark";
import TrackingWaves from "../components/tracking/TrackingWaves";
import TrackingCardHeader from "../components/tracking/TrackingCardHeader";
import TrackingSearchBar from "../components/tracking/TrackingSearchBar";
import TrackingResultPanel from "../components/tracking/TrackingResultPanel";

export default function TrackingPublico() {
  const [codigo, setCodigo] = useState("");
  const [tramite, setTramite] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const handleBuscar = async (e) => {
    e.preventDefault();
    const codigoLimpio = codigo.trim().toUpperCase();
    if (!codigoLimpio) return;

    setCargando(true);
    setError("");
    setTramite(null);
    setHistorial([]);

    try {
      const { data } = await api.get(`/tramites/tracking/${codigoLimpio}`);
      const movimientos = Array.isArray(data?.historial) ? data.historial : [];
      const detalleTramite = data?.tramite
        ? { ...data.tramite, historial: movimientos }
        : data;

      setTramite(detalleTramite);
      setHistorial(movimientos);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "Expediente no encontrado."
          : "No se pudo consultar el expediente en este momento."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="tracking-scene">
      <TrackingBuildingBg />
      <TrackingWatermark />
      <TrackingWaves />

      <div className="container py-5 px-3 px-md-4 position-relative" style={{ zIndex: 10 }}>
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9 col-xl-8">
            <div className="tracking-card">
              <TrackingCardHeader />

              <div className="p-4 p-md-5">
                <p className="mb-4" style={{ color: "#1e293b", fontSize: "1.02rem", lineHeight: 1.6 }}>
                  Ingrese su código de expediente (ejemplo:{" "}
                  <span className="tracking-example-badge">EXP-2026-000001</span>) para verificar el
                  estado, prioridad asignada por IA y área encargada.
                </p>

                <TrackingSearchBar
                  codigo={codigo}
                  onChangeCodigo={setCodigo}
                  onSubmit={handleBuscar}
                  cargando={cargando}
                />

                {error && (
                  <div className="alert alert-danger d-flex align-items-center gap-2 mt-4 mb-0 rounded-3 py-2 px-3 small">
                    <i className="bi bi-exclamation-circle-fill flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </div>

            <TrackingResultPanel tramite={tramite} historial={historial} />
          </div>
        </div>
      </div>
    </section>
  );
}