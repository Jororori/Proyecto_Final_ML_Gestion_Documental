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

export default function App() {
  const [usuario, setUsuario] = useState(() => {
    const saved = localStorage.getItem("yau_usuario");
    return saved ? JSON.parse(saved) : null;
  });
  const [vistaActiva, setVistaActiva] = useState("inicio");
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
    setVistaActiva("panel");
  };

  const handleLogout = () => {
    localStorage.removeItem("yau_token");
    localStorage.removeItem("yau_usuario");
    setUsuario(null);
    setVistaActiva("inicio");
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
        {vistaActiva === "inicio" && (
          <HomePage usuario={usuario} setVistaActiva={setVistaActiva} />
        )}
        {vistaActiva === "tracking" && <TrackingPublico />}
        {vistaActiva === "convocatorias" && <ConvocatoriasPage usuario={usuario} />}
        {vistaActiva === "auth" && <AuthPage onLoginSuccess={handleLoginSuccess} />}
        {vistaActiva === "panel" && usuario && <PanelGestion usuario={usuario} />}
      </main>

      <InstitutionalFooter />
    </div>
  );
}