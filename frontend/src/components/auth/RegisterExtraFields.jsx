import React from "react";
import AuthInputField from "./AuthInputField";

export default function RegisterExtraFields({ form, onChange }) {
  return (
    <>
      <AuthInputField
        id="auth-nombre"
        name="nombre_completo"
        label="Nombre Completo"
        iconClass="bi-person-fill"
        type="text"
        value={form.nombre_completo}
        onChange={onChange}
        placeholder="Ej. María Pérez Quispe"
        autoComplete="name"
      />

      <AuthInputField
        id="auth-dni"
        name="dni"
        label="Documento de Identidad (DNI)"
        iconClass="bi-person-vcard-fill"
        type="text"
        value={form.dni}
        onChange={onChange}
        placeholder="Ingresa tus 8 dígitos de DNI"
        maxLength={8}
      />
    </>
  );
}