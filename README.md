# Sistema Inteligente de Gestión Documental y Selección CAS — Municipalidad Provincial de Yau

Plataforma web desplegada en contenedores Docker para la recepción automatizada de expedientes administrativos y evaluación de currículos mediante Inteligencia Artificial.

## Arquitectura de Servicios
- **Frontend (yau_frontend_react):** React, Vite y Bootstrap 5 en el puerto 5173.
- **Backend (yau_backend_node):** Node.js, Express, JWT y Socket.IO en el puerto 4000.
- **Microservicio ML (yau_ml_service):** Python FastAPI, Scikit-Learn y pdfplumber en el puerto 8000.
- **Base de Datos (yau_postgres_db):** PostgreSQL 16 en el puerto 5432.