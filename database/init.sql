CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ÁREAS O GERENCIAS
CREATE TABLE areas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    sigla VARCHAR(15) NOT NULL UNIQUE,
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. USUARIOS
CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dni VARCHAR(8) NOT NULL UNIQUE,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    password_hash TEXT NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('CIUDADANO', 'OPERADOR_MP', 'EVALUADOR_RRHH', 'ADMIN')),
    area_id INT REFERENCES areas(id) ON DELETE SET NULL,
    consentimiento_datos BOOLEAN NOT NULL DEFAULT FALSE,
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. TRÁMITES ADMINISTRATIVOS
CREATE TABLE tramites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_expediente VARCHAR(25) NOT NULL UNIQUE,
    ciudadano_id UUID NOT NULL REFERENCES usuarios(id),
    tipo_tramite VARCHAR(100) NOT NULL,
    asunto TEXT NOT NULL,
    ruta_archivo_pdf TEXT NOT NULL,
    texto_extraido TEXT,
    prioridad_ml VARCHAR(15) DEFAULT 'MEDIA' CHECK (prioridad_ml IN ('ALTA', 'MEDIA', 'BAJA')),
    score_urgencia NUMERIC(5,2) DEFAULT 50.00,
    area_sugerida_ml INT REFERENCES areas(id),
    tiempo_estimado_dias INT DEFAULT 5,
    area_actual_id INT NOT NULL REFERENCES areas(id),
    estado VARCHAR(25) DEFAULT 'RECIBIDO' CHECK (estado IN ('RECIBIDO', 'EN_PROCESO', 'OBSERVADO', 'DERIVADO', 'FINALIZADO')),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. HISTORIAL DE MOVIMIENTOS (Trazabilidad en tiempo real)
CREATE TABLE historial_tramites (
    id SERIAL PRIMARY KEY,
    tramite_id UUID NOT NULL REFERENCES tramites(id) ON DELETE CASCADE,
    area_origen_id INT REFERENCES areas(id),
    area_destino_id INT NOT NULL REFERENCES areas(id),
    usuario_responsable_id UUID REFERENCES usuarios(id),
    estado_anterior VARCHAR(25),
    estado_nuevo VARCHAR(25) NOT NULL,
    observacion TEXT,
    fecha_movimiento TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. CONVOCATORIAS DE PERSONAL
CREATE TABLE convocatorias (
    id SERIAL PRIMARY KEY,
    codigo_proceso VARCHAR(30) NOT NULL UNIQUE,
    titulo_puesto VARCHAR(150) NOT NULL,
    area_solicitante_id INT NOT NULL REFERENCES areas(id),
    descripcion_perfil TEXT NOT NULL,
    requisitos_json JSONB NOT NULL,
    estado VARCHAR(20) DEFAULT 'ABIERTA' CHECK (estado IN ('ABIERTA', 'EN_EVALUACION', 'FINALIZADA')),
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. POSTULACIONES Y EVALUACIÓN DE CURRÍCULOS
CREATE TABLE postulaciones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    convocatoria_id INT NOT NULL REFERENCES convocatorias(id) ON DELETE CASCADE,
    postulante_id UUID NOT NULL REFERENCES usuarios(id),
    ruta_cv_pdf TEXT NOT NULL,
    puntaje_compatibilidad NUMERIC(5,2) NOT NULL DEFAULT 0.00,
    detalles_evaluacion_json JSONB,
    es_apto BOOLEAN DEFAULT FALSE,
    estado_postulacion VARCHAR(20) DEFAULT 'EVALUADO_ML' CHECK (estado_postulacion IN ('EVALUADO_ML', 'ENTREVISTA', 'GANADOR', 'NO_APTO')),
    fecha_postulacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(convocatoria_id, postulante_id)
);

-- 7. AUDITORÍA Y TRANSPARENCIA
CREATE TABLE auditoria_logs (
    id BIGSERIAL PRIMARY KEY,
    usuario_id UUID REFERENCES usuarios(id),
    accion VARCHAR(100) NOT NULL,
    tabla_afectada VARCHAR(50) NOT NULL,
    registro_id VARCHAR(50) NOT NULL,
    datos_anteriores JSONB,
    datos_nuevos JSONB,
    ip_origen VARCHAR(45),
    fecha_evento TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ÍNDICES
CREATE INDEX idx_tramites_codigo ON tramites(codigo_expediente);
CREATE INDEX idx_tramites_estado_prioridad ON tramites(estado, prioridad_ml);
CREATE INDEX idx_postulaciones_ranking ON postulaciones(convocatoria_id, puntaje_compatibilidad DESC);

-- DATOS SEMILLA (Áreas de la Municipalidad Provincial de Yau)
INSERT INTO areas (nombre, sigla) VALUES
('Mesa de Partes y Atención al Ciudadano', 'MPAC'),
('Gerencia de Desarrollo Urbano y Obras', 'GDUO'),
('Subgerencia de Recursos Humanos', 'SGRRHH'),
('Gerencia de Administración Tributaria', 'GAT'),
('Gerencia de Desarrollo Social y Servicios Públicos', 'GDSSP'),
('Secretaría General y Transparencia', 'SGT');

-- CONVOCATORIA DE PRUEBA PARA TESTEAR EL MOTOR ML DE CVs
INSERT INTO convocatorias (codigo_proceso, titulo_puesto, area_solicitante_id, descripcion_perfil, requisitos_json, fecha_inicio, fecha_fin)
VALUES (
    'CAS-001-2026-MPY',
    'Analista de Sistemas y Soporte TI',
    3,
    'Profesional en Ingeniería de Sistemas o Computación para administración de bases de datos, soporte de redes y desarrollo de sistemas municipales.',
    '{"grado_minimo": "Bachiller", "experiencia_anios": 2, "palabras_clave": ["ingenieria de sistemas", "sql", "postgresql", "redes", "soporte tecnico", "gestion publica", "desarrollo web", "linux"]}',
    CURRENT_DATE,
    CURRENT_DATE + INTERVAL '30 days'
);