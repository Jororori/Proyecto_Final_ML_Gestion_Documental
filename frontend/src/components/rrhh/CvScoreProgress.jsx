import React from "react";

export default function CvScoreProgress({ puntaje = 0, detalles = {} }) {
  const score = Number(puntaje);
  let barColor = "bg-danger";
  if (score >= 75) barColor = "bg-success";
  else if (score >= 60) barColor = "bg-warning";

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-1">
        <span className="fw-bold">{score.toFixed(1)}%</span>
        <small className="text-muted">Afinidad NLP</small>
      </div>
      <div className="progress rounded-pill" style={{ height: "12px" }}>
        <div
          className={`progress-bar ${barColor}`}
          role="progressbar"
          style={{ width: `${Math.min(score, 100)}%` }}
        ></div>
      </div>

      {detalles?.palabras_encontradas && (
        <div className="mt-2">
          {detalles.palabras_encontradas.map((kw, i) => (
            <span
              key={i}
              className="badge bg-success-subtle text-success border border-success-subtle me-1 mb-1"
            >
              <i className="bi bi-check2 me-1"></i>{kw}
            </span>
          ))}
          {detalles.palabras_faltantes?.map((kw, i) => (
            <span
              key={i}
              className="badge bg-light text-muted border me-1 mb-1"
            >
              {kw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
