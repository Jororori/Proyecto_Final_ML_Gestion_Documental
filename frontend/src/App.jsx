import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import MainNavbar from "./components/layout/MainNavbar";
import InstitutionalFooter from "./components/InstitutionalFooter";
import HomePage from "./pages/HomePage";
import TrackingPublico from "./pages/TrackingPublico";
import AuthPage from "./pages/AuthPage";
import PanelGestion from "./pages/PanelGestion";
import ConvocatoriasPage from "./pages/ConvocatoriasPage";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:4000";

const VISTAS = Object.freeze({
  INICIO: "inicio",
  TRACKING: "tracking",
  CONVOCATORIAS: "convocatorias",
  AUTH: "auth",
  PANEL: "panel",
});

function obtenerUsuarioGuardado() {
  try {
    const saved = localStorage.getItem("yau_usuario");
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem("yau_usuario");
    return null;
  }
}

export default function App() {
  const [usuario, setUsuario] = useState(obtenerUsuarioGuardado);
  const [vistaActiva, setVistaActiva] = useState(VISTAS.INICIO);
  const [notificaciones, setNotificaciones] = useState([]);

  useEffect(() => {
    const socket = io(SOCKET_URL);

    socket.on("nuevo_tramite", (tramite) => {
      setNotificaciones((prev) => [
        {
          titulo: `Nuevo Expediente ${tramite.codigo_expediente}`,
          mensaje: `Prioridad IA: ${tramite.prioridad_ml} - ${tramite.tipo_tramite}`,
          hora: new Date().toLocaleTimeString("es-PE"),
        },
        ...prev,
      ]);
    });

    socket.on("tramite_actualizado", (info) => {
      setNotificaciones((prev) => [
        {
          titulo: `Actualización ${info.codigo_expediente}`,
          mensaje: `Nuevo estado: ${info.estado_nuevo}. ${info.observacion || ""}`,
          hora: new Date().toLocaleTimeString("es-PE"),
        },
        ...prev,
      ]);
    });

    return () => socket.disconnect();
  }, []);

  const handleLoginSuccess = (user) => {
    setUsuario(user);
    setVistaActiva(VISTAS.PANEL);
  };

  const handleLogout = () => {
    localStorage.removeItem("yau_token");
    localStorage.removeItem("yau_usuario");
    setUsuario(null);
    setVistaActiva(VISTAS.INICIO);
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <MainNavbar
        usuario={usuario}
        notificaciones={notificaciones}
        onLimpiarNotificaciones={() => setNotificaciones([])}
        onLogout={handleLogout}
        vistaActiva={vistaActiva}
        setVistaActiva={setVistaActiva}
      />

      <main className="flex-grow-1 d-flex flex-column">
        {vistaActiva === VISTAS.INICIO && (
          <HomePage usuario={usuario} setVistaActiva={setVistaActiva} />
        )}
        {vistaActiva === VISTAS.TRACKING && <TrackingPublico />}
        {vistaActiva === VISTAS.CONVOCATORIAS && <ConvocatoriasPage usuario={usuario} />}
        {vistaActiva === VISTAS.AUTH && <AuthPage onLoginSuccess={handleLoginSuccess} />}
        {vistaActiva === VISTAS.PANEL && usuario && <PanelGestion usuario={usuario} />}
      </main>

      <InstitutionalFooter />
    </div>
  );
}