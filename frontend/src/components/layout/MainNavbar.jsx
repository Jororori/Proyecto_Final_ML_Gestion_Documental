import React, { useState } from "react";

export default function MainNavbar({
  usuario,
  notificaciones = [],
  onLimpiarNotificaciones,
  onLogout,
  vistaActiva,
  setVistaActiva,
}) {
  const [mostrarNotif, setMostrarNotif] = useState(false);

  return (
<<<<<<< HEAD
    <nav className="navbar navbar-expand-lg navbar-dark bg-yau-primary shadow-sm py-2 px-3 px-lg-4">
      <div className="container-fluid">
        {/* Marca institucional */}
        <button
          type="button"
          className="navbar-brand btn btn-link text-decoration-none d-flex align-items-center gap-2 p-0 border-0 text-white text-start"
          onClick={() => setVistaActiva("inicio")}
        >
          <i className="bi bi-bank2 fs-3" style={{ color: "#F5B82E" }} />
          <span className="fw-bold lh-sm" style={{ fontSize: "1rem", letterSpacing: "-0.01em" }}>
            Municipalidad Provincial
            <br />
            de Yau
          </span>
        </button>

        <span className="navbar-yau-divider mx-3 d-none d-lg-inline-block" />
=======
    <nav className="navbar navbar-expand-lg navbar-dark bg-yau-primary shadow-sm sticky-top">
      <div className="container-fluid px-4">
        <a
          className="navbar-brand d-flex align-items-center gap-3 fw-bold"
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            setVistaActiva("tracking");
          }}
        >
          <i className="bi bi-bank2 fs-4 text-warning"></i>
          <div>
          <span className="lh-1">Municipalidad Provincial de Yau</span>
            <small className="d-block fw-normal text-white-75" style={{ fontSize: "0.72rem" }}>
              Sistema Inteligente de Gestión Documental y RRHH
            </small>
          </div>
        </a>
>>>>>>> origin/Josue

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarYau"
          aria-controls="navbarYau"
          aria-expanded="false"
          aria-label="Abrir navegación"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarYau">
          {/* Enlaces principales */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link btn btn-link border-0 d-flex align-items-center gap-2 px-2 ${
                  vistaActiva === "inicio" ? "active fw-semibold text-white" : "text-white-50"
                }`}
                onClick={() => setVistaActiva("inicio")}
              >
                <i className="bi bi-house-door" />
                <span>Inicio</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                type="button"
                className={`nav-link btn btn-link border-0 d-flex align-items-center gap-2 px-2 ${
                  vistaActiva === "convocatorias" ? "active fw-semibold text-white" : "text-white-50"
                }`}
                onClick={() => setVistaActiva("convocatorias")}
              >
                <i className="bi bi-briefcase" />
                <span>Convocatorias CAS</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                type="button"
                className={`nav-link btn btn-link border-0 d-flex align-items-center gap-2 px-2 ${
                  vistaActiva === "tracking" ? "active fw-semibold text-white" : "text-white-50"
                }`}
                onClick={() => setVistaActiva("tracking")}
              >
                <i className="bi bi-file-earmark-text" />
                <span>Seguimiento de Trámites</span>
              </button>
            </li>

            {usuario && (
              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link btn btn-link border-0 d-flex align-items-center gap-2 px-2 ${
                    vistaActiva === "panel" ? "active fw-semibold text-warning" : "text-white-50"
                  }`}
                  onClick={() => setVistaActiva("panel")}
                >
                  <i className="bi bi-speedometer2" />
                  <span>Panel de Gestión</span>
                </button>
              </li>
            )}
          </ul>

          {/* Acciones derecha */}
          <div className="d-flex align-items-center gap-3 position-relative">
            {usuario && (
              <div className="position-relative">
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm position-relative d-flex align-items-center justify-content-center"
                  style={{
                    width: "38px",
                    height: "36px",
                    borderRadius: "8px",
                    borderColor: "rgba(255,255,255,0.35)",
                  }}
                  onClick={() => setMostrarNotif((prev) => !prev)}
                  aria-label="Notificaciones en tiempo real"
                >
                  <i className="bi bi-bell-fill" />
                  {notificaciones.length > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {notificaciones.length}
                    </span>
                  )}
                </button>

                {mostrarNotif && (
                  <div
                    className="card shadow-lg position-absolute end-0 mt-2 border-0"
                    style={{ width: "310px", zIndex: 1050 }}
                  >
                    <div className="card-header bg-yau-primary text-white d-flex justify-content-between align-items-center py-2">
                      <span className="small fw-semibold">Notificaciones en Vivo</span>
                      {notificaciones.length > 0 && (
                        <button
                          type="button"
                          className="btn btn-sm btn-link text-warning p-0 text-decoration-none small"
                          onClick={onLimpiarNotificaciones}
                        >
                          Limpiar
                        </button>
                      )}
                    </div>
                    <div className="list-group list-group-flush" style={{ maxHeight: "260px", overflowY: "auto" }}>
                      {notificaciones.length === 0 ? (
                        <div className="p-3 text-center text-muted small">
                          Sin notificaciones recientes.
                        </div>
                      ) : (
                        notificaciones.map((n, idx) => (
                          <div key={idx} className="list-group-item py-2">
                            <div className="d-flex justify-content-between align-items-center">
                              <strong className="small text-dark">{n.titulo}</strong>
                              <span className="text-muted" style={{ fontSize: "0.72rem" }}>
                                {n.hora}
                              </span>
                            </div>
                            <div className="small text-secondary">{n.mensaje}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            <span className="navbar-yau-divider d-none d-lg-inline-block" />

            {usuario ? (
              <div className="d-flex align-items-center gap-2">
                <span className="text-white small d-none d-xl-inline">
                  <i className="bi bi-person-circle me-1 text-warning" />
                  {usuario.nombre_completo || usuario.email}
                </span>
                <button
                  type="button"
                  className="btn btn-outline-warning btn-sm rounded-3 px-3 fw-semibold"
                  onClick={onLogout}
                >
                  <i className="bi bi-box-arrow-right me-1" />
                  Salir
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-yau-gold btn-sm rounded-3 px-3 py-2 d-flex align-items-center gap-2"
                onClick={() => setVistaActiva("auth")}
              >
                <i className="bi bi-person-fill" />
                <span>Iniciar Sesión</span>
                <i className="bi bi-arrow-right" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}