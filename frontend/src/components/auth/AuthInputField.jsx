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
        className="form-label d-flex align-items-center gap-2 fw-bold mb-1"
        style={{ color: "#092751", fontSize: "0.92rem" }}
      >
        {iconClass && <i className={`bi ${iconClass}`} style={{ fontSize: "1rem" }} />}
        <span>{label}</span>
      </label>

      <div className="position-relative">
        <input
          id={id}
          name={name}
          type={resolvedType}
          className="form-control"
          style={isPassword ? { paddingRight: "2.75rem" } : undefined}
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
            className="auth-password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            tabIndex={-1}
          >
            <i className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"} fs-5`} />
          </button>
        )}
      </div>
    </div>
  );
}