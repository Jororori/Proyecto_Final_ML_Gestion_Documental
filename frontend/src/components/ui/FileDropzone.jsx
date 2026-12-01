import React, { useRef } from "react";

export default function FileDropzone({ file, onFileSelect, label = "Seleccionar archivo PDF (Máx. 10MB)" }) {
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected && selected.type === "application/pdf") {
      onFileSelect(selected);
    } else if (selected) {
      alert("Por favor seleccione únicamente un archivo en formato PDF.");
    }
  };

  return (
    <div
      className="dropzone-box p-4 text-center bg-white"
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="d-none"
        onChange={handleChange}
      />
      {file ? (
        <div className="text-success">
          <i className="bi bi-file-earmark-pdf-fill fs-2 d-block mb-1"></i>
          <strong>{file.name}</strong>
          <div className="small text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB — Clic para cambiar</div>
        </div>
      ) : (
        <div className="text-muted">
          <i className="bi bi-cloud-arrow-up fs-2 d-block mb-1 text-primary"></i>
          <span className="fw-semibold">{label}</span>
          <div className="small">Haga clic aquí para examinar su equipo</div>
        </div>
      )}
    </div>
  );
}
