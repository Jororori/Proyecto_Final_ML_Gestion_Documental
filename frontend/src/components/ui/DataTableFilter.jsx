import React, { useState, useMemo } from "react";

export default function DataTableFilter({
  columns,
  data,
  searchPlaceholder = "Buscar en tiempo real...",
  emptyMessage = "No se encontraron registros.",
}) {
  const [busqueda, setBusqueda] = useState("");

  const datosFiltrados = useMemo(() => {
    if (!busqueda.trim()) return data;
    const termino = busqueda.toLowerCase();
    return data.filter((fila) =>
      columns.some((col) => {
        if (!col.accessor) return false;
        const val = typeof col.accessor === "function" ? col.accessor(fila) : fila[col.accessor];
        return String(val ?? "").toLowerCase().includes(termino);
      })
    );
  }, [data, busqueda, columns]);

  return (
    <div>
      <div className="row mb-3 align-items-center">
        <div className="col-md-5">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="bi bi-search text-muted"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder={searchPlaceholder}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            {busqueda && (
              <button className="btn btn-outline-secondary" type="button" onClick={() => setBusqueda("")}>
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>
        <div className="col-md-7 text-md-end mt-2 mt-md-0">
          <small className="text-muted">
            Mostrando <strong>{datosFiltrados.length}</strong> de <strong>{data.length}</strong> registros
          </small>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle border">
          <thead className="table-light">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className={col.headerClass || ""}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {datosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-4 text-muted">
                  <i className="bi bi-inbox fs-4 d-block mb-1"></i>
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              datosFiltrados.map((fila, rIdx) => (
                <tr key={fila.id || rIdx}>
                  {columns.map((col, cIdx) => (
                    <td key={cIdx} className={col.cellClass || ""}>
                      {col.render ? col.render(fila) : fila[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
