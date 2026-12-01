import React, { useState, useEffect } from "react";
import api from "../services/api";
import FileDropzone from "../components/ui/FileDropzone";
import CvScoreProgress from "../components/rrhh/CvScoreProgress";
import StatusBadge from "../components/ui/StatusBadge";
import DataTableFilter from "../components/ui/DataTableFilter";

export default function ConvocatoriasPage({ usuario }) {
  const [convocatorias, setConvocatorias] = useState([]);
  const [seleccionada, setSeleccionada] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [ranking, setRanking] = useState([]);
  const [procesando, setProcesando] = useState(false);
  const [resultadoPostulacion, setResultadoPostulacion] = useState(null);

  const cargarConvocatorias = async () => {
    const { data } = await api.get("/convocatorias");
    setConvocatorias(data);
  };

  useEffect(() => {
    cargarConvocatorias();
  }, []);

  const verRanking = async (conv) => {
    setSeleccionada(conv);
    setResultadoPostulacion(null);
    if (usuario && (usuario.rol === "EVALUADOR_RRHH" || usuario.rol === "ADMIN")) {
      const { data } = await api.get(`/convocatorias/${conv.id}/ranking`);
      setRanking(data);
    }
  };

  const handlePostular = async (e) => {
    e.preventDefault();
    if (!cvFile || !seleccionada) return;
    setProcesando(true);
    setResultadoPostulacion(null);

    const formData = new FormData();
    formData.append("cv", cvFile);

    try {
      const { data } = await api.post(`/convocatorias/${seleccionada.id}/postular`, formData);
      setResultadoPostulacion(data.postulacion);
      setCvFile(null);
      cargarConvocatorias();
    } catch (err) {
      alert(err.response?.data?.error || "Error al procesar el CV.");
    } finally {
      setProcesando(false);
    }
  };

  const columnasRanking = [
    {
      header: "Postulante",
      accessor: "nombres",
      render: (p) => (
        <div>
          <strong>{p.nombres} {p.apellidos}</strong>
          <div className="small text-muted">DNI: {p.dni} | {p.email}</div>
        </div>
      ),
    },
    {
      header: "Evaluación NLP (Similitud + Keywords)",
      accessor: "puntaje_compatibilidad",
      render: (p) => <CvScoreProgress puntaje={p.puntaje_compatibilidad} detalles={p.detalles_evaluacion_json} />,
    },
    {
      header: "Dictamen IA",
      accessor: "estado_postulacion",
      render: (p) => <StatusBadge value={p.estado_postulacion} />,
    },
    {
      header: "Currículum",
      render: (p) => (
        <a
          href={`http://localhost:4000/uploads/${p.ruta_cv_pdf}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-primary btn-sm"
        >
          <i className="bi bi-file-earmark-person me-1"></i>Ver CV
        </a>
      ),
    },
  ];

  return (
    <div className="container py-4">
      <h4 className="fw-bold text-primary mb-3">
        <i className="bi bi-people-fill me-2"></i>Convocatorias Públicas y Selección Automatizada de CVs
      </h4>

      <div className="row g-3 mb-4">
        {convocatorias.map((c) => (
          <div key={c.id} className="col-md-6">
            <div className={`card h-100 shadow-sm ${seleccionada?.id === c.id ? "border-primary border-2" : "border-0"}`}>
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <span className="badge bg-primary">{c.codigo_proceso}</span>
                  <span className="badge bg-success">{c.estado}</span>
                </div>
                <h5 className="card-title mt-2 fw-bold">{c.titulo_puesto}</h5>
                <p className="card-text small text-muted">{c.descripcion_perfil}</p>
                <div className="small mb-3">
                  <strong>Área:</strong> {c.area_nombre} | <strong>Postulantes:</strong> {c.total_postulantes}
                </div>
                <button className="btn btn-yau btn-sm" onClick={() => verRanking(c)}>
                  {usuario?.rol === "EVALUADOR_RRHH" || usuario?.rol === "ADMIN"
                    ? "Ver Ranking Evaluado por IA"
                    : "Postular con mi CV (PDF)"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {seleccionada && (
        <div className="card shadow-sm border-0">
          <div className="card-header bg-yau-primary text-white py-3">
            <h6 className="mb-0">
              Proceso Seleccionado: <strong>{seleccionada.codigo_proceso} — {seleccionada.titulo_puesto}</strong>
            </h6>
          </div>
          <div className="card-body p-4">
            {!usuario ? (
              <div className="alert alert-info mb-0">
                Inicie sesión como ciudadano para subir su CV en PDF o como evaluador de RRHH para ver el ranking de transparencia.
              </div>
            ) : usuario.rol === "EVALUADOR_RRHH" || usuario.rol === "ADMIN" ? (
              <DataTableFilter
                columns={columnasRanking}
                data={ranking}
                searchPlaceholder="Filtrar postulantes por nombre, DNI o palabra clave..."
                emptyMessage="Aún no hay postulaciones registradas en esta convocatoria."
              />
            ) : (
              <form onSubmit={handlePostular}>
                <p className="text-muted small">
                  Suba su Currículum Vitae en PDF. Nuestro motor de Procesamiento de Lenguaje Natural analizará sus competencias frente a los requisitos del perfil de manera objetiva.
                </p>
                <FileDropzone file={cvFile} onFileSelect={setCvFile} label="Subir Currículum Vitae (PDF)" />
                <div className="mt-3 text-end">
                  <button type="submit" className="btn btn-yau" disabled={!cvFile || procesando}>
                    {procesando ? "Evaluando CV con IA..." : "Enviar Postulación"}
                  </button>
                </div>

                {resultadoPostulacion && (
                  <div className="mt-4 p-3 bg-light border rounded">
                    <h6 className="fw-bold">Resultado de Evaluación Automática (Transparencia):</h6>
                    <CvScoreProgress
                      puntaje={resultadoPostulacion.puntaje_compatibilidad}
                      detalles={resultadoPostulacion.detalles_evaluacion_json}
                    />
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
