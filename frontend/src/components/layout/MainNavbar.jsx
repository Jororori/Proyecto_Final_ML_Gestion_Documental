import React from "react";

export default function MainNavbar({ usuario, notificaciones, onLimpiarNotificaciones, onLogout, vistaActiva, setVistaActiva }) {
  return (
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

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarYau"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarYau">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-1">
            <li className="nav-item">
              <button
                className={`btn btn-sm ${vistaActiva === "tracking" ? "btn-warning fw-semibold" : "btn-outline-light border-0"}`}
                onClick={() => setVistaActiva("tracking")}
              >
                <i className="bi bi-search me-1"></i>Consulta Expediente
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`btn btn-sm ${vistaActiva === "convocatorias" ? "btn-warning fw-semibold" : "btn-outline-light border-0"}`}
                onClick={() => setVistaActiva("convocatorias")}
              >
                <i className="bi bi-briefcase me-1"></i>Convocatorias CAS
              </button>
            </li>

            {usuario && (
              <li className="nav-item">
                <button
                  className={`btn btn-sm ${vistaActiva === "panel" ? "btn-warning fw-semibold" : "btn-outline-light border-0"}`}
                  onClick={() => setVistaActiva("panel")}
                >
                  <i className="bi bi-speedometer2 me-1"></i>
                  {usuario.rol === "CIUDADANO" ? "Mis Trámites" : "Panel Administrativo"}
                </button>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            {/* Campana de Notificaciones en Tiempo Real */}
            <div className="dropdown">
              <button
                className="btn btn-outline-light btn-sm position-relative"
                type="button"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-bell-fill"></i>
                {notificaciones.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {notificaciones.length}
                  </span>
                )}
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow" style={{ minWidth: "320px", maxHeight: "350px", overflowY: "auto" }}>
                <li className="dropdown-header d-flex justify-content-between align-items-center">
                  <span className="fw-bold">Alertas en Tiempo Real</span>
                  {notificaciones.length > 0 && (
                    <button className="btn btn-link btn-sm p-0 text-decoration-none" onClick={onLimpiarNotificaciones}>
                      Limpiar
                    </button>
                  )}
                </li>
                <li><hr className="dropdown-divider" /></li>
                {notificaciones.length === 0 ? (
                  <li className="px-3 py-2 text-muted small">Sin notificaciones recientes</li>
                ) : (
                  notificaciones.map((n, idx) => (
                    <li key={idx} className="px-3 py-2 border-bottom small">
                      <div className="fw-semibold text-primary">{n.titulo}</div>
                      <div>{n.mensaje}</div>
                      <small className="text-muted">{n.hora}</small>
                    </li>
                  ))
                )}
              </ul>
            </div>

            {usuario ? (
              <div className="d-flex align-items-center gap-2 text-white">
                <div className="text-end d-none d-md-block">
                  <div className="small fw-semibold">{usuario.nombres} {usuario.apellidos}</div>
                  <span className="badge bg-light text-dark" style={{ fontSize: "0.65rem" }}>{usuario.rol}</span>
                </div>
                <button className="btn btn-outline-warning btn-sm" onClick={onLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i>Salir
                </button>
              </div>
            ) : (
              <button className="btn btn-warning btn-sm fw-semibold" onClick={() => setVistaActiva("auth")}>
                <i className="bi bi-person-circle me-1"></i>Ingresar / Registrarse
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
