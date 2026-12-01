import os
import re
import unicodedata
import pdfplumber

UPLOADS_BASE_DIR = "/app/uploads"


def normalizar_texto(texto: str) -> str:
    """Limpia acentos, caracteres especiales y espacios multiples para PLN."""
    if not texto:
        return ""
    texto = texto.lower()
    texto = "".join(
        c for c in unicodedata.normalize("NFD", texto)
        if unicodedata.category(c) != "Mn"
    )
    texto = re.sub(r"[^a-z0-9\s]", " ", texto)
    texto = re.sub(r"\s+", " ", texto).strip()
    return texto


def extraer_texto_pdf(ruta_relativa: str) -> str:
    """
    Lee un PDF desde el volumen compartido /app/uploads.
    Ejemplo de ruta_relativa: 'tramites/archivo.pdf' o 'cvs/cv_juan.pdf'
    """
    if not ruta_relativa:
        return ""

    ruta_completa = os.path.join(UPLOADS_BASE_DIR, ruta_relativa)
    if not os.path.exists(ruta_completa):
        return ""

    texto_paginas: list[str] = []
    try:
        with pdfplumber.open(ruta_completa) as pdf:
            for pagina in pdf.pages:
                contenido = pagina.extract_text()
                if contenido:
                    texto_paginas.append(contenido)
    except Exception as e:
        print(f"[Error PDFPlumber] No se pudo leer {ruta_completa}: {e}")
        return ""

    return "\n".join(texto_paginas)