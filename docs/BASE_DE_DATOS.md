# Esquema Relacional PostgreSQL

El archivo database/init.sql define las siguientes tablas principales:
1. reas: Gerencias y subgerencias municipales.
2. usuarios: Ciudadanos, operadores de Mesa de Partes, evaluadores de RRHH y administradores.
3. 	ramites: Expedientes registrados con prioridad, score de urgencia y área sugerida por IA.
4. historial_tramites: Trazabilidad cronológica de derivaciones y cambios de estado.
5. convocatorias: Plazas CAS abiertas con perfil y requisitos en formato JSONB.
6. postulaciones: Resultados de compatibilidad de CVs evaluados por el microservicio ML.
7. uditoria_logs: Registro de acciones del sistema para transparencia.