import React, { useState } from "react";

export default function AuthInputField({
  id,
  label,
  iconClass,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = true,
  autoComplete,
  maxLength,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="mb-3 auth-input-group">
      <label
        htmlFor={id}
        className="form-label d-flex align-items-center gap-2 fw-semibold mb-1"
        style={{ color: "#092751", fontSize: "0.9rem", letterSpacing: "0.01em" }}
      >
        {iconClass && (
          <i
            className={`bi ${iconClass}`}
            style={{ fontSize: "1rem", color: "#c98a09" }}
          />
        )}
        <span>{label}</span>
      </label>

      <div className="position-relative">
        <input
          id={id}
          name={name}
          type={resolvedType}
          className="form-control shadow-sm"
          style={{
            backgroundColor: "#ffffff",
            borderColor: "#cbd5e1",
            borderRadius: "0.5rem",
            paddingTop: "0.58rem",
            paddingBottom: "0.58rem",
            paddingLeft: "0.85rem",
            paddingRight: isPassword ? "2.85rem" : "0.85rem",
            color: "#0f172a",
            fontSize: "0.94rem",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          }}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          maxLength={maxLength}
        />

        {isPassword && (
          <button
            type="button"
            className="auth-password-toggle btn btn-link p-0 position-absolute top-50 end-0 translate-middle-y me-3 text-decoration-none"
            style={{ color: showPassword ? "#092751" : "#64748b" }}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            tabIndex={-1}
          >
            <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} fs-5`} />
          </button>
        )}
      </div>
    </div>
  );
}