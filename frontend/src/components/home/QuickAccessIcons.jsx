import React from "react";

export function ConvocatoriasIcon() {
  return (
    <svg width="64" height="58" viewBox="0 0 68 62" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Monitor institucional */}
      <rect x="6" y="6" width="56" height="38" rx="6" fill="#092751" />
      <rect x="10" y="10" width="48" height="27" rx="3" fill="#EEF4FC" />
      {/* Base dorada del monitor */}
      <rect x="6" y="39" width="56" height="5" rx="2" fill="#F5B82E" />
      <path d="M26 44 L23 53 H45 L42 44 Z" fill="#F5B82E" />
      <rect x="20" y="52" width="28" height="3.5" rx="1.75" fill="#E5A519" />
      {/* Tres postulantes */}
      <circle cx="34" cy="20" r="4.5" fill="#092751" />
      <path d="M26 33 C26 28.8 29.4 26 34 26 C38.6 26 42 28.8 42 33" fill="#092751" />
      <circle cx="20.5" cy="22" r="3.4" fill="#1E4B8A" />
      <path d="M15 33 C15 29.8 17.4 27.6 20.5 27.6 C22.5 27.6 24.2 28.5 25.2 29.8" fill="#1E4B8A" />
      <circle cx="47.5" cy="22" r="3.4" fill="#1E4B8A" />
      <path d="M42.8 29.8 C43.8 28.5 45.5 27.6 47.5 27.6 C50.6 27.6 53 29.8 53 33" fill="#1E4B8A" />
    </svg>
  );
}

export function TramitesIcon() {
  return (
    <svg width="64" height="58" viewBox="0 0 68 62" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Hoja de expediente */}
      <path
        d="M15 7 H37 L48 18 V50 C48 52.2 46.2 54 44 54 H15 C12.8 54 11 52.2 11 50 V11 C11 8.8 12.8 7 15 7 Z"
        fill="#FFFFFF"
        stroke="#092751"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M36 7 V18 H47" stroke="#092751" strokeWidth="3.2" strokeLinejoin="round" />
      <line x1="18" y1="22" x2="34" y2="22" stroke="#092751" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="30" x2="36" y2="30" stroke="#092751" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="38" x2="30" y2="38" stroke="#092751" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="45" x2="27" y2="45" stroke="#092751" strokeWidth="3" strokeLinecap="round" />
      {/* Lupa dorada */}
      <circle cx="44" cy="39" r="10" fill="#FFFDF5" stroke="#F5B82E" strokeWidth="4.2" />
      <line x1="51.5" y1="46.5" x2="59" y2="54" stroke="#F5B82E" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function PerfilIcon() {
  return (
    <svg width="64" height="58" viewBox="0 0 68 62" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Silueta de usuario */}
      <circle cx="30" cy="20" r="10" fill="#092751" />
      <path
        d="M12 50 C12 40.5 19.8 34 30 34 C40.2 34 48 40.5 48 50 V53 H12 V50 Z"
        fill="#092751"
      />
      {/* Engranaje dorado de configuración */}
      <g transform="translate(46, 40)">
        <circle cx="0" cy="0" r="11" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="7.5" stroke="#F5B82E" strokeWidth="4.2" />
        <g stroke="#F5B82E" strokeWidth="3.2" strokeLinecap="round">
          <line x1="0" y1="-11" x2="0" y2="-8" />
          <line x1="0" y1="8" x2="0" y2="11" />
          <line x1="-11" y1="0" x2="-8" y2="0" />
          <line x1="8" y1="0" x2="11" y2="0" />
          <line x1="-7.8" y1="-7.8" x2="-5.6" y2="-5.6" />
          <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
          <line x1="7.8" y1="-7.8" x2="5.6" y2="-5.6" />
          <line x1="-5.6" y1="5.6" x2="-7.8" y2="7.8" />
        </g>
        <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
      </g>
    </svg>
  );
}