# Endpoints Principales del Sistema

## Microservicio Python FastAPI (:8000)
- GET /health: Verificación de disponibilidad del servicio ML.
- POST /api/ml/clasificar-tramite: Analiza tipo de trámite, asunto y PDF para asignar prioridad y área.
- POST /api/ml/evaluar-cv: Calcula compatibilidad de un CV en PDF frente a los requisitos de una convocatoria CAS.

## Backend Node.js (:4000)
- POST /api/auth/login y POST /api/auth/register: Autenticación JWT y registro ciudadano.
- GET /api/tramites/tracking/:codigo: Consulta pública de trazabilidad de expedientes.
- GET /api/convocatorias: Listado de plazas CAS y ranking de postulantes evaluados.