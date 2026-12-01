import React from "react";

const BADGE_MAP = {
  // Prioridades ML
  ALTA: { cls: "bg-danger", icon: "bi-exclamation-triangle-fill", text: "Prioridad Alta (IA)" },
  MEDIA: { cls: "bg-warning text-dark", icon: "bi-clock-fill", text: "Prioridad Media (IA)" },
  BAJA: { cls: "bg-info text-dark", icon: "bi-info-circle-fill", text: "Prioridad Baja (IA)" },

  // Estados de trámite
  RECIBIDO: { cls: "bg-secondary", icon: "bi-inbox-fill", text: "Recibido" },
  EN_PROCESO: { cls: "bg-primary", icon: "bi-gear-fill", text: "En Proceso" },
  DERIVADO: { cls: "bg-info text-dark", icon: "bi-arrow-right-circle-fill", text: "Derivado" },
  OBSERVADO: { cls: "bg-warning text-dark", icon: "bi-exclamation-circle-fill", text: "Observado" },
  FINALIZADO: { cls: "bg-success", icon: "bi-check-circle-fill", text: "Finalizado" },

  // Estados de postulación
  EVALUADO_ML: { cls: "bg-success", icon: "bi-robot", text: "Apto (ML)" },
  NO_APTO: { cls: "bg-danger", icon: "bi-x-circle", text: "No Apto" },
  ENTREVISTA: { cls: "bg-primary", icon: "bi-person-check", text: "Entrevista" },
  GANADOR: { cls: "bg-warning text-dark", icon: "bi-trophy-fill", text: "Ganador" },
};

export default function StatusBadge({ value, customLabel }) {
  const info = BADGE_MAP[value] || { cls: "bg-secondary", icon: "bi-tag", text: value };
  return (
    <span className={`badge ${info.cls} d-inline-flex align-items-center gap-1 px-2 py-1`}>
      <i className={`bi ${info.icon}`}></i>
      {customLabel || info.text}
    </span>
  );
}
