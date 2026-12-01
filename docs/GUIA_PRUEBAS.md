# Guía de Pruebas Funcionales

## 1. Clasificación de Trámites
- Registrar un expediente con términos críticos (emergencia, colapso, plazo, pelacion) verifica la asignación automática de prioridad ALTA y plazo de 2 días.
- Registrar solicitudes administrativas generales asigna prioridad BAJA y plazo de 10 días.

## 2. Evaluación de Currículos CAS
- Los PDFs de prueba deben contener texto seleccionable.
- El umbral de aprobación automática está configurado en puntaje_compatibilidad >= 60.0.