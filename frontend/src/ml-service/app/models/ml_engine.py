import re
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.metrics.pairwise import cosine_similarity
from app.processors.pdf_extractor import normalizar_texto


class MunicipalMLEngine:
    def __init__(self):
        self.modelo_prioridad = None
        self.modelo_area = None
        self._entrenar_modelos_base()

    def _entrenar_modelos_base(self):
        """
        Entrena los clasificadores iniciales con casuística documental municipal
        para priorización de urgencia y derivación automática por gerencia.
        """
        dataset_entrenamiento = [
            # (Texto del trámite, Prioridad, ID_Area)
            # IDs de áreas según init.sql:
            # 1: Mesa de Partes, 2: Obras, 3: RRHH, 4: Tributaria, 5: Desarrollo Social, 6: Secretaría/Transparencia
            ("emergencia colapso desague riesgo derrumbe muro defensa civil peligro", "ALTA", 2),
            ("solicitud urgente agua potable cisterna emergencia sanitaria poblacion", "ALTA", 5),
            ("apelacion multa clausura temporal plazo perentorio recurso impugnacion", "ALTA", 4),
            ("solicitud acceso informacion publica ley transparencia plazo legal", "ALTA", 6),
            ("denuncia ambiental contaminacion residuos solidos foco infeccioso", "ALTA", 5),
            ("licencia de funcionamiento comercial bodega restaurante inspeccion", "MEDIA", 4),
            ("autorizacion licencia edificacion construccion cerco perimetrico plano", "MEDIA", 2),
            ("fraccionamiento deuda impuesto predial arbitrios municipales", "MEDIA", 4),
            ("apoyo social programa vaso de leche empadronamiento sisfoh", "MEDIA", 5),
            ("presentacion expediente postulacion convocatoria cas curriculum", "MEDIA", 3),
            ("constancia de no adeudo tributario certificado domiciliario", "BAJA", 4),
            ("copia simple resolucion alcaldia archivo antiguo", "BAJA", 6),
            ("solicitud uso losa deportiva evento cultural vecinal", "BAJA", 5),
            ("consulta estado expediente tramite administrativo general", "BAJA", 1),
            ("solicitud certificado parametros urbanisticos edificatorios", "MEDIA", 2),
        ]

        textos = [normalizar_texto(item[0]) for item in dataset_entrenamiento]
        prioridades = [item[1] for item in dataset_entrenamiento]
        areas = [item[2] for item in dataset_entrenamiento]

        self.modelo_prioridad = Pipeline([
            ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
            ("clf", RandomForestClassifier(n_estimators=100, random_state=42))
        ])
        self.modelo_prioridad.fit(textos, prioridades)

        self.modelo_area = Pipeline([
            ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
            ("clf", RandomForestClassifier(n_estimators=100, random_state=42))
        ])
        self.modelo_area.fit(textos, areas)

    def clasificar_tramite(self, tipo_tramite: str, asunto: str, texto_pdf: str) -> dict:
        texto_combinado = normalizar_texto(f"{tipo_tramite} {asunto} {texto_pdf[:1500]}")

        if not texto_combinado:
            return {
                "prioridad_ml": "MEDIA",
                "score_urgencia": 50.0,
                "area_sugerida_ml": 1,
                "tiempo_estimado_dias": 5
            }

        prioridad_pred = self.modelo_prioridad.predict([texto_combinado])[0]
        probs = self.modelo_prioridad.predict_proba([texto_combinado])[0]
        clases = list(self.modelo_prioridad.classes_)

        # Calcular score de urgencia ponderado (0 a 100)
        peso_clases = {"ALTA": 95.0, "MEDIA": 55.0, "BAJA": 25.0}
        score_urgencia = sum(
            probs[i] * peso_clases.get(clases[i], 50.0) for i in range(len(clases))
        )

        # Reglas de refuerzo por palabras críticas legales/emergencia
        palabras_criticas = ["urgente", "emergencia", "peligro", "plazo", "apelacion", "transparencia", "colapso"]
        if any(p in texto_combinado for p in palabras_criticas):
            prioridad_pred = "ALTA"
            score_urgencia = max(score_urgencia, 88.5)

        area_pred = int(self.modelo_area.predict([texto_combinado])[0])

        dias_map = {"ALTA": 2, "MEDIA": 5, "BAJA": 10}

        return {
            "prioridad_ml": prioridad_pred,
            "score_urgencia": round(float(score_urgencia), 2),
            "area_sugerida_ml": area_pred,
            "tiempo_estimado_dias": dias_map.get(prioridad_pred, 5)
        }

    def evaluar_cv(self, texto_cv: str, descripcion_perfil: str, requisitos: dict) -> dict:
        """
        Evalúa la afinidad de un CV contra una convocatoria pública combinando:
        - Similitud del coseno TF-IDF (40% del puntaje)
        - Coincidencia de palabras clave técnicas (45% del puntaje)
        - Verificación de grado académico / experiencia (15% del puntaje)
        """
        cv_norm = normalizar_texto(texto_cv)
        perfil_norm = normalizar_texto(descripcion_perfil)

        if not cv_norm:
            return {
                "puntaje_compatibilidad": 0.0,
                "es_apto": False,
                "detalles": {
                    "error": "No se pudo extraer texto legible del PDF (posible imagen escaneada sin OCR).",
                    "palabras_encontradas": [],
                    "palabras_faltantes": requisitos.get("palabras_clave", []),
                    "similitud_semantica": 0.0
                }
            }

        # 1. Similitud del Coseno (TF-IDF)
        vectorizador = TfidfVectorizer()
        matriz_tfidf = vectorizador.fit_transform([perfil_norm, cv_norm])
        similitud = float(cosine_similarity(matriz_tfidf[0:1], matriz_tfidf[1:2])[0][0])
        puntaje_similitud = min(similitud * 100 * 1.8, 100.0)  # Escala ajustada a textos largos

        # 2. Evaluación de palabras clave obligatorias/deseables
        palabras_clave = [normalizar_texto(k) for k in requisitos.get("palabras_clave", [])]
        encontradas = [k for k in palabras_clave if k in cv_norm]
        faltantes = [k for k in palabras_clave if k not in cv_norm]

        ratio_keywords = (len(encontradas) / len(palabras_clave) * 100) if palabras_clave else 100.0

        # 3. Verificación de Grado Académico y Experiencia
        grado_req = normalizar_texto(requisitos.get("grado_minimo", ""))
        cumple_grado = False
        jerarquia_grados = ["tecnico", "egresado", "bachiller", "titulado", "ingeniero", "licenciado", "maestria"]
        if grado_req in jerarquia_grados:
            idx_req = jerarquia_grados.index(grado_req)
            grados_validos = jerarquia_grados[idx_req:]
            cumple_grado = any(g in cv_norm for g in grados_validos)
        else:
            cumple_grado = True

        # Detección simple de menciones de años de experiencia
        anios_req = int(requisitos.get("experiencia_anios", 0))
        coincidencias_exp = re.findall(r"(\d+)\s*(?:ano|anos|year)", cv_norm)
        max_anios_detectados = max([int(x) for x in coincidencias_exp], default=0)
        cumple_experiencia = (max_anios_detectados >= anios_req) or ("experiencia" in cv_norm and anios_req <= 1)

        puntaje_requisitos = (50.0 if cumple_grado else 0.0) + (50.0 if cumple_experiencia else 20.0)

        # Puntaje Total Ponderado
        puntaje_final = (
            (puntaje_similitud * 0.35) +
            (ratio_keywords * 0.45) +
            (puntaje_requisitos * 0.20)
        )
        puntaje_final = round(min(max(puntaje_final, 0.0), 100.0), 2)

        # Umbral de aptitud >= 60%
        es_apto = puntaje_final >= 60.0

        return {
            "puntaje_compatibilidad": puntaje_final,
            "es_apto": es_apto,
            "detalles": {
                "similitud_coseno_pct": round(puntaje_similitud, 2),
                "coincidencia_keywords_pct": round(ratio_keywords, 2),
                "palabras_encontradas": encontradas,
                "palabras_faltantes": faltantes,
                "cumple_grado_academico": cumple_grado,
                "grado_requerido": requisitos.get("grado_minimo", "No especificado"),
                "anios_experiencia_detectados": max_anios_detectados
            }
        }