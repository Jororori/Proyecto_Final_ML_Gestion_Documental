import React, { useState, useEffect } from "react";
import api from "../services/api";
import DataTableFilter from "../components/ui/DataTableFilter";
import StatusBadge from "../components/ui/StatusBadge";
import FileDropzone from "../components/ui/FileDropzone";

export default function PanelGestion({ usuario }) {
  const [tramites, setTramites] = useState([]);
  const [areas, setAreas] = useState([]);
  const [tipoTramite, setTipoTramite] = useState("Solicitud General");
  const [asunto, setAsunto] = useState("");
  const [archivoPdf, setArchivoPdf] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [alerta, setAlerta] = useState(null);

  // Estado para derivación/actualización por operador
  const [tramiteEditando, setTramiteEditando] = useState(null);
  const [estadoNuevo, setEstadoNuevo] = useState("EN_PROCESO");
  const [areaDestinoId, setAreaDestinoId] = useState("");
  const [observacion, setObservacion] = useState("");

  const cargarDatos = async () => {
    try {
      const [resTramites, resAreas] = await Promise.all([api.get("/tramites"), api.get("/areas")]);
      setTramites(resTramites.data);
      setAreas(resAreas.data);
    } catch (err) {
      console.error("Error cargando datos:", err);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleCrearTramite = async (e) => {
    e.preventDefault();
    if (!archivoPdf) {
      setAlerta({ tipo: "warning", texto: "Adjunte el documento sustentatorio en PDF." });
      return;
    }

    setEnviando(true);
    setAlerta(null);
    const formData = new FormData();
    formData.append("tipo_tramite", tipoTramite);
    formData.append("asunto", asunto);
    formData.append("archivo", archivoPdf);

    try {
      const { data } = await api.post("/tramites", formData);
      setAlerta({
        tipo: "success",
        texto: `Trámite ${data.tramite.codigo_expediente} registrado. Prioridad asignada por IA: ${data.tramite.prioridad_ml} (Score: ${data.tramite.score_urgencia}%).`,
      });
      setAsunto("");
      setArchivoPdf(null);
      cargarDatos();
    } catch (err) {
      setAlerta({ tipo: "danger", texto: err.response?.data?.error || "Error al registrar trámite." });
    } finally {
      setEnviando(false);
    }
  };

  const handleActualizarEstado = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/tramites/${tramiteEditando.id}/estado`, {
        estado_nuevo: estadoNuevo,
        area_destino_id: areaDestinoId || tramiteEditando.area_actual_id,
        observacion,
      });
      setTramiteEditando(null);
      setObservacion("");
      cargarDatos();
    } catch (err) {
      alert(err.response?.data?.error || "Error al actualizar trámite.");
    }
  };

  const columnas = [
    {
      header: "Expediente",
      accessor: "codigo_expediente",
      render: (t) => (
        <div>
          <strong className="text-primary">{t.codigo_expediente}</strong>
          <div className="small text-muted">{new Date(t.fecha_registro).toLocaleDateString("es-PE")}</div>
        </div>
      ),
    },
    {
      header: "Solicitante / Asunto",
      accessor: "asunto",
      render: (t) => (
        <div>
          <div className="fw-semibold">{t.tipo_tramite}</div>
          <div className="small text-secondary">{t.asunto}</div>
          <small className="text-muted">Por: {t.ciudadano_nombre} (DNI: {t.ciudadano_dni})</small>
        </div>
      ),
    },
    {
      header: "Clasificación IA",
      accessor: "prioridad_ml",
      render: (t) => (
        <div>
          <StatusBadge value={t.prioridad_ml} />
          <div className="small text-muted mt-1">Urgencia: {t.score_urgencia}% ({t.tiempo_estimado_dias}d)</div>
        </div>
      ),
    },
    {
      header: "Área / Estado",
      accessor: "estado",
      render: (t) => (
        <div>
          <StatusBadge value={t.estado} />
          <div className="small fw-semibold mt-1">{t.area_actual_nombre}</div>
        </div>
      ),
    },
    {
      header: "Acciones",
      render: (t) => (
        <div className="d-flex gap-1">
          <a
            href={`http://localhost:4000/uploads/${t.ruta_archivo_pdf}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-secondary btn-sm"
            title="Ver PDF"
          >
            <i className="bi bi-file-pdf"></i>
          </a>
          {(usuario.rol === "OPERADOR_MP" || usuario.rol === "ADMIN") && (
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => {
                setTramiteEditando(t);
                setEstadoNuevo(t.estado);
                setAreaDestinoId(t.area_actual_id);
              }}
            >
              <i className="bi bi-pencil-square"></i> Gestionar
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="container-fluid px-4 py-4">
      {alerta && (
        <div className={`alert alert-${alerta.tipo} alert-dismissible`}>
          {alerta.texto}
          <button type="button" className="btn-close" onClick={() => setAlerta(null)}></button>
        </div>
      )}

      {/* Formulario de nuevo trámite (disponible para ciudadanos y operadores) */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white py-3">
          <h6 className="mb-0 fw-bold text-primary">
            <i className="bi bi-plus-circle-fill me-2"></i>Mesa de Partes Virtual — Nuevo Trámite
          </h6>
        </div>
        <div className="card-body">
          <form onSubmit={handleCrearTramite} className="row g-3">
            <div className="col-md-4">
              <label className="form-label fw-semibold">Tipo de Trámite</label>
              <select className="form-select" value={tipoTramite} onChange={(e) => setTipoTramite(e.target.value)}>
                <option value="Solicitud General">Solicitud General</option>
                <option value="Licencia de Funcionamiento">Licencia de Funcionamiento</option>
                <option value="Acceso a la Información Pública">Acceso a la Información Pública</option>
                <option value="Emergencia / Defensa Civil">Emergencia / Defensa Civil</option>
                <option value="Fraccionamiento Tributario">Fraccionamiento Tributario</option>
                <option value="Apoyo Social / SISFOH">Apoyo Social / SISFOH</option>
              </select>
            </div>
            <div className="col-md-8">
              <label className="form-label fw-semibold">Asunto o Sumilla del Documento</label>
              <input
                type="text"
                className="form-control"
                placeholder="Describa brevemente su solicitud (el modelo ML analizará la urgencia y derivación)"
                value={asunto}
                onChange={(e) => setAsunto(e.target.value)}
                required
              />
            </div>
            <div className="col-12">
              <FileDropzone file={archivoPdf} onFileSelect={setArchivoPdf} />
            </div>
            <div className="col-12 text-end">
              <button type="submit" className="btn btn-yau px-4" disabled={enviando}>
                {enviando ? "Analizando con IA y Registrando..." : "Registrar Expediente"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Modal rápido de gestión para Operador */}
      {tramiteEditando && (
        <div className="card border-primary shadow mb-4">
          <div className="card-header bg-primary text-white d-flex justify-content-between">
            <span>Gestionar Expediente: <strong>{tramiteEditando.codigo_expediente}</strong></span>
            <button className="btn-close btn-close-white" onClick={() => setTramiteEditando(null)}></button>
          </div>
          <div className="card-body">
            <form onSubmit={handleActualizarEstado} className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Nuevo Estado</label>
                <select className="form-select" value={estadoNuevo} onChange={(e) => setEstadoNuevo(e.target.value)}>
                  <option value="RECIBIDO">RECIBIDO</option>
                  <option value="EN_PROCESO">EN PROCESO</option>
                  <option value="DERIVADO">DERIVADO</option>
                  <option value="OBSERVADO">OBSERVADO</option>
                  <option value="FINALIZADO">FINALIZADO</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Derivar a Oficina / Gerencia</label>
                <select className="form-select" value={areaDestinoId} onChange={(e) => setAreaDestinoId(e.target.value)}>
                  {areas.map((a) => (
                    <option key={a.id} value={a.id}>{a.nombre}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Observación para el ciudadano</label>
                <input
                  type="text"
                  className="form-control"
                  value={observacion}
                  onChange={(e) => setObservacion(e.target.value)}
                  placeholder="Ej: Derivado a Gerencia de Obras para inspección"
                />
              </div>
              <div className="col-12 text-end">
                <button type="submit" className="btn btn-success">Guardar y Notificar en Tiempo Real</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bandeja de Trámites Priorizados por Machine Learning */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <h6 className="mb-0 fw-bold">
            <i className="bi bi-cpu-fill me-2 text-primary"></i>
            Bandeja de Expedientes (Ordenados por Prioridad Predictiva ML)
          </h6>
          <button className="btn btn-outline-secondary btn-sm" onClick={cargarDatos}>
            <i className="bi bi-arrow-clockwise me-1"></i>Actualizar
          </button>
        </div>
        <div className="card-body">
          <DataTableFilter
            columns={columnas}
            data={tramites}
            searchPlaceholder="Filtrar por código, ciudadano, asunto o prioridad..."
          />
        </div>
      </div>
    </div>
  );
}
