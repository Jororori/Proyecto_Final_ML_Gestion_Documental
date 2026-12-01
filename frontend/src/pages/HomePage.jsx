import React from "react";
import HomeHeroBanner from "../components/home/HomeHeroBanner";
import QuickAccessCard from "../components/home/QuickAccessCard";
import {
  ConvocatoriasIcon,
  TramitesIcon,
  PerfilIcon,
} from "../components/home/QuickAccessIcons";
import ImportantNoticesCard from "../components/home/ImportantNoticesCard";
import HomeBottomWave from "../components/home/HomeBottomWave";

export default function HomePage({ usuario, setVistaActiva }) {
  return (
    <section className="home-page">
      <HomeHeroBanner />

      <div className="container-fluid px-4 px-lg-5 py-5 position-relative" style={{ zIndex: 5 }}>
        <div className="row g-4 align-items-stretch">
          {/* Columna izquierda: Accesos Rápidos */}
          <div className="col-12 col-xl-8">
            <div className="d-flex align-items-center gap-3 mb-4">
              <h2 className="home-section-title mb-0">Accesos Rápidos</h2>
              <span className="home-section-line" />
            </div>

            <div className="row g-4">
              <div className="col-12 col-md-4">
                <QuickAccessCard
                  icon={<ConvocatoriasIcon />}
                  title="Convocatorias CAS"
                  description="Consulta las convocatorias vigentes y postula."
                  onClick={() => setVistaActiva("convocatorias")}
                />
              </div>

              <div className="col-12 col-md-4">
                <QuickAccessCard
                  icon={<TramitesIcon />}
                  title="Seguimiento de Trámites"
                  description="Consulta el estado de tus trámites en línea."
                  onClick={() => setVistaActiva("tracking")}
                />
              </div>

              <div className="col-12 col-md-4">
                <QuickAccessCard
                  icon={<PerfilIcon />}
                  title="Mi Perfil"
                  description="Gestiona tu información personal."
                  onClick={() => setVistaActiva(usuario ? "panel" : "auth")}
                />
              </div>
            </div>
          </div>

          {/* Columna derecha: Avisos Importantes */}
          <div className="col-12 col-xl-4">
            <ImportantNoticesCard />
          </div>
        </div>
      </div>

      <HomeBottomWave />
    </section>
  );
}