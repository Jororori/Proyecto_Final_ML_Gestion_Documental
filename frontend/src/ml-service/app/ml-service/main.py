from fastapi import FastAPI
from pydantic import BaseModel
from typing import Dict, Any, Optional
from app.processors.pdf_extractor import extraer_texto_pdf
from app.models.ml_engine import MunicipalMLEngine

app = FastAPI(
    title="Motor ML - Municipalidad Provincial de Yau",
    description="Microservicio de priorización documental y selección de currículos",
    version="1.0.0"
)

ml_engine = MunicipalMLEngine()


class TramiteRequest(BaseModel):
    tipo_tramite: str
    asunto: str
    ruta_archivo_pdf: Optional[str] = ""


class EvaluacionCVRequest(BaseModel):
    ruta_cv_pdf: str
    descripcion_perfil: str
    requisitos_json: Dict[str, Any]


@app.get("/health")
def health_check():
    return {"status": "ok", "servicio": "ml-service-yau"}


@app.post("/api/ml/clasificar-tramite")
def clasificar_tramite(data: TramiteRequest):
    texto_pdf = extraer_texto_pdf(data.ruta_archivo_pdf) if data.ruta_archivo_pdf else ""
    resultado = ml_engine.clasificar_tramite(
        tipo_tramite=data.tipo_tramite,
        asunto=data.asunto,
        texto_pdf=texto_pdf
    )
    return {
        "texto_extraido": texto_pdf[:4000],  # Guardamos hasta 4000 caracteres para búsquedas
        **resultado
    }


@app.post("/api/ml/evaluar-cv")
def evaluar_cv(data: EvaluacionCVRequest):
    texto_cv = extraer_texto_pdf(data.ruta_cv_pdf)
    resultado = ml_engine.evaluar_cv(
        texto_cv=texto_cv,
        descripcion_perfil=data.descripcion_perfil,
        requisitos=data.requisitos_json
    )
    return resultado