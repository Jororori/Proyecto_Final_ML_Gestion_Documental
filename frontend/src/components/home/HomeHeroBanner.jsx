import React from "react";

export default function HomeHeroBanner() {
  return (
    <div className="home-hero">
      {/* Ilustración de cielo y fachada del Palacio Municipal a la derecha */}
      <div
        className="position-absolute top-0 end-0 h-100"
        style={{ width: "68%", pointerEvents: "none", zIndex: 1 }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 960 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-100 h-100"
          preserveAspectRatio="xMaxYMax slice"
        >
          <defs>
            <linearGradient id="skyYau" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#69B3F5" />
              <stop offset="55%" stopColor="#A8D5FA" />
              <stop offset="100%" stopColor="#E6F2FC" />
            </linearGradient>
            <linearGradient id="glassYau" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#0F2D5E" />
            </linearGradient>
          </defs>

          {/* Cielo y nubes suaves */}
          <rect width="960" height="420" fill="url(#skyYau)" />
          <ellipse cx="220" cy="85" rx="130" ry="34" fill="#FFFFFF" opacity="0.55" />
          <ellipse cx="320" cy="70" rx="90" ry="26" fill="#FFFFFF" opacity="0.6" />
          <ellipse cx="760" cy="78" rx="150" ry="36" fill="#FFFFFF" opacity="0.5" />
          <ellipse cx="520" cy="120" rx="115" ry="24" fill="#FFFFFF" opacity="0.4" />

          {/* Fachada Principal del Palacio Municipal */}
          <polygon points="340,145 785,68 960,82 960,420 340,420" fill="#ECE9E2" />
          <polygon points="340,145 785,68 785,420 340,420" fill="#F5F3EE" />

          {/* Cornisa superior */}
          <polygon points="330,142 785,60 960,76 960,92 785,78 330,158" fill="#DCD8CE" />

          {/* Texto institucional en fachada */}
          <text
            x="458"
            y="147"
            fill="#0F294A"
            fontSize="21"
            fontWeight="800"
            letterSpacing="0.8"
            transform="rotate(-9.5 458 147)"
          >
            MUNICIPALIDAD PROVINCIAL
          </text>
          <text
            x="555"
            y="156"
            fill="#0F294A"
            fontSize="21"
            fontWeight="800"
            letterSpacing="1.2"
            transform="rotate(-9.5 555 156)"
          >
            DE YAU
          </text>

          {/* Ventanal central reflectante azul */}
          <polygon points="468,198 730,155 730,400 468,408" fill="url(#glassYau)" opacity="0.88" />
          {/* Rejilla de vidrio */}
          <g stroke="#CBD5E1" strokeWidth="3.5" opacity="0.85">
            <line x1="520" y1="189" x2="520" y2="406" />
            <line x1="572" y1="180" x2="572" y2="405" />
            <line x1="625" y1="172" x2="625" y2="403" />
            <line x1="678" y1="163" x2="678" y2="401" />
            <line x1="468" y1="252" x2="730" y2="215" />
            <line x1="468" y1="306" x2="730" y2="275" />
            <line x1="468" y1="358" x2="730" y2="335" />
          </g>

          {/* Columnas y ventanas izquierda */}
          <g fill="#1E3A5F" opacity="0.85">
            <polygon points="358,215 390,210 390,256 358,260" />
            <polygon points="406,207 438,202 438,248 406,252" />
            <polygon points="358,278 390,274 390,322 358,325" />
            <polygon points="406,271 438,267 438,315 406,318" />
          </g>

          {/* Ventanas derecha */}
          <g fill="#1E3A5F" opacity="0.85">
            <polygon points="808,118 858,121 858,176 808,173" />
            <polygon points="878,123 928,126 928,181 878,178" />
            <polygon points="808,204 858,206 858,262 808,260" />
            <polygon points="878,208 928,210 928,266 878,264" />
            <polygon points="808,292 858,294 858,348 808,346" />
            <polygon points="878,295 928,297 928,351 878,349" />
          </g>

          {/* Astas y banderas (Perú e Institucional) */}
          <line x1="785" y1="30" x2="785" y2="395" stroke="#E2E8F0" strokeWidth="4.5" />
          <path d="M787 36 L834 52 L834 102 L787 86 Z" fill="#DC2626" />
          <path d="M803 41 L819 47 L819 97 L803 91 Z" fill="#FFFFFF" />

          <line x1="846" y1="54" x2="846" y2="395" stroke="#E2E8F0" strokeWidth="4" />
          <path d="M848 60 L886 74 L886 114 L848 100 Z" fill="#1D4ED8" />
          <circle cx="867" cy="87" r="7" fill="#F5B82E" />

          {/* Vegetación frontal */}
          <circle cx="325" cy="395" r="56" fill="#2E6F36" />
          <circle cx="385" cy="405" r="44" fill="#3B8744" />
          <circle cx="275" cy="410" r="48" fill="#245B2B" />
          <circle cx="780" cy="405" r="42" fill="#2E6F36" />
          <circle cx="855" cy="412" r="46" fill="#3B8744" />
          <circle cx="935" cy="402" r="52" fill="#245B2B" />
        </svg>
      </div>

      {/* Capa diagonal clara para legibilidad del texto */}
      <div className="home-hero-overlay" />

      {/* Contenido textual del Hero */}
      <div className="container-fluid px-4 px-lg-5 py-5 position-relative" style={{ zIndex: 5 }}>
        <div className="row">
          <div className="col-12 col-lg-7 col-xl-6">
            <h1
              className="mb-2"
              style={{
                color: "#092751",
                fontSize: "clamp(2rem, 3.6vw, 3.15rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              <span className="fw-medium d-block">¡Bienvenido a la</span>
              <span className="fw-extrabold d-block" style={{ fontWeight: 800 }}>
                Municipalidad Provincial de Yau!
              </span>
            </h1>

            <p className="fs-4 fw-medium mb-2" style={{ color: "#2c4668" }}>
              Trabajando por un mejor Yau
            </p>

            <div className="home-hero-accent-bar mb-3" />

            <p
              className="mb-0"
              style={{
                color: "#334155",
                fontSize: "1.05rem",
                maxWidth: "490px",
                lineHeight: 1.55,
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