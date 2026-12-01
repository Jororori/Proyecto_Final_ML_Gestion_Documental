# Documentación Técnica del Motor de Machine Learning

## 1. Extracción y Normalización (pdf_extractor.py)
- Extrae texto seleccionable de archivos PDF ubicados en /app/uploads mediante pdfplumber.
- Normaliza acentos (unicodedata NFD), minúsculas y caracteres especiales antes de vectorizar.

## 2. Clasificación de Trámites (ml_engine.py)
- Utiliza un Pipeline de TfidfVectorizer(ngram_range=(1, 2)) y RandomForestClassifier(n_estimators=100).
- Predice nivel de prioridad (ALTA, MEDIA, BAJA), score de urgencia, área municipal y plazo estimado en días.

## 3. Evaluación de Currículos CAS
- Combina similitud del coseno (35%), coincidencia de palabras clave (45%) y validación de grado académico y años de experiencia (20%).