import React from "react";

export default function HomeHeroBanner() {
  return (
    <div className="home-hero">
      {/* Ilustración del Palacio Municipal y banderas sin recorte */}
      <div
        className="position-absolute top-0 end-0 h-100 d-none d-md-flex justify-content-end align-items-end"
        style={{ width: "62%", pointerEvents: "none", zIndex: 1 }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 760 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-100 w-100"
          preserveAspectRatio="xMaxYMax meet"
        >
          <defs>
            <linearGradient id="glassYau" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#0F2D5E" />
            </linearGradient>
          </defs>

          {/* Nubes suaves */}
          <ellipse cx="140" cy="68" rx="95" ry="22" fill="#FFFFFF" opacity="0.55" />
          <ellipse cx="220" cy="56" rx="68" ry="18" fill="#FFFFFF" opacity="0.6" />
          <ellipse cx="520" cy="52" rx="110" ry="24" fill="#FFFFFF" opacity="0.45" />

          {/* Astas y Banderas con margen superior completo */}
          <line x1="566" y1="14" x2="566" y2="340" stroke="#E2E8F0" strokeWidth="4" />
          <path d="M568 18 L612 31 L612 73 L568 60 Z" fill="#DC2626" />
          <path d="M582 22 L598 27 L598 69 L582 64 Z" fill="#FFFFFF" />

          <line x1="622" y1="30" x2="622" y2="340" stroke="#E2E8F0" strokeWidth="3.5" />
          <path d="M624 34 L658 45 L658 80 L624 69 Z" fill="#1D4ED8" />
          <circle cx="641" cy="57" r="6" fill="#F5B82E" />

          {/* Estructura del Palacio Municipal */}
          <polygon points="150,152 548,86 760,104 760,360 150,360" fill="#ECE9E2" />
          <polygon points="150,152 548,86 548,360 150,360" fill="#F5F3EE" />

          {/* Cornisa superior */}
          <polygon points="142,148 548,79 760,98 760,111 548,94 142,162" fill="#DCD8CE" />

          {/* Texto institucional en la fachada */}
          <text
            x="255"
            y="153"
            fill="#0F294A"
            fontSize="18.5"
            fontWeight="800"
            letterSpacing="0.7"
            transform="rotate(-9.2 255 153)"
          >
            MUNICIPALIDAD PROVINCIAL
          </text>
          <text
            x="342"
            y="162"
            fill="#0F294A"
            fontSize="18.5"
            fontWeight="800"
            letterSpacing="1.1"
            transform="rotate(-9.2 342 162)"
          >
            DE YAU
          </text>

          {/* Ventanal central de vidrio */}
          <polygon points="262,194 504,157 504,348 262,354" fill="url(#glassYau)" opacity="0.88" />
          <g stroke="#CBD5E1" strokeWidth="3" opacity="0.85">
            <line x1="310" y1="186" x2="310" y2="353" />
            <line x1="358" y1="179" x2="358" y2="352" />
            <line x1="406" y1="172" x2="406" y2="350" />
            <line x1="455" y1="164" x2="455" y2="349" />
            <line x1="262" y1="240" x2="504" y2="208" />
            <line x1="262" y1="286" x2="504" y2="258" />
            <line x1="262" y1="328" x2="504" y2="306" />
          </g>

          {/* Ventanas laterales izquierda */}
          <g fill="#1E3A5F" opacity="0.82">
            <polygon points="168,208 196,204 196,244 168,247" />
            <polygon points="210,202 238,198 238,238 210,241" />
            <polygon points="168,262 196,258 196,298 168,301" />
            <polygon points="210,256 238,252 238,292 210,295" />
          </g>

          {/* Ventanas laterales derecha */}
          <g fill="#1E3A5F" opacity="0.82">
            <polygon points="574,132 622,135 622,182 574,179" />
            <polygon points="642,137 690,140 690,187 642,184" />
            <polygon points="710,142 750,145 750,192 710,189" />
            <polygon points="574,204 622,206 622,254 574,252" />
            <polygon points="642,208 690,210 690,258 642,256" />
            <polygon points="710,212 750,214 750,262 710,260" />
            <polygon points="574,276 622,278 622,324 574,322" />
            <polygon points="642,279 690,281 690,327 642,325" />
          </g>

          {/* Árboles frontales */}
          <circle cx="135" cy="342" r="42" fill="#2E6F36" />
          <circle cx="185" cy="348" r="34" fill="#3B8744" />
          <circle cx="95" cy="352" r="36" fill="#245B2B" />
          <circle cx="568" cy="348" r="34" fill="#2E6F36" />
          <circle cx="635" cy="352" r="38" fill="#3B8744" />
          <circle cx="715" cy="346" r="44" fill="#245B2B" />
        </svg>
      </div>

      {/* Capa diagonal clara para legibilidad del texto */}
      <div className="home-hero-overlay" />

      {/* Contenido textual del Hero */}
      <div className="container-fluid px-4 px-lg-5 py-3 py-lg-4 position-relative" style={{ zIndex: 5 }}>
        <div className="row">
          <div className="col-12 col-lg-8 col-xl-7">
            <h1
              className="mb-1"
              style={{
                color: "#092751",
                fontSize: "clamp(1.6rem, 2.75vw, 2.55rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              <span className="fw-medium d-block">¡Bienvenido a la</span>
              <span className="d-block" style={{ fontWeight: 800 }}>
                Municipalidad Provincial de Yau!
              </span>
            </h1>

            <p className="fs-5 fw-medium mb-2" style={{ color: "#2c4668" }}>
              Trabajando por un mejor Yau
            </p>

            <div className="home-hero-accent-bar mb-2" />

            <p
              className="mb-0"
              style={{
                color: "#334155",
                fontSize: "0.95rem",
                maxWidth: "460px",
                lineHeight: 1.45,
              }}
            >
              Accede a nuestros servicios en línea y mantente informado sobre nuestras
              convocatorias y trámites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}