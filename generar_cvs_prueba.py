import os
import csv
import random
import textwrap

random.seed(2026)

OUTPUT_DIR = "cvs_prueba_100"
os.makedirs(OUTPUT_DIR, exist_ok=True)

NOMBRES = [
    "Carlos", "María", "José", "Ana", "Luis", "Lucía", "Jorge", "Carmen",
    "Pedro", "Rosa", "Miguel", "Elena", "Juan", "Patricia", "Diego", "Sofía",
    "Andrés", "Valeria", "Fernando", "Gabriela", "Ricardo", "Daniela", "Hugo",
    "Natalia", "Óscar", "Camila", "Raúl", "Paola", "Alberto", "Verónica"
]

APELLIDOS = [
    "Quispe", "Rojas", "Mendoza", "Flores", "Castillo", "Vargas", "Torres",
    "Ramos", "Chávez", "Salazar", "Paredes", "Guzmán", "Huamán", "Morales",
    "Díaz", "Herrera", "Cárdenas", "Ruiz", "Aguilar", "Silva", "Romero",
    "Campos", "Vega", "Espinoza", "Navarro", "Cruz", "Reyes", "Ortiz"
]

PERFILES_APTOS = [
    {
        "area": "Sistemas y TI",
        "grados": ["Ingeniero de Sistemas Titulado", "Ingeniero Informático", "Bachiller en Ingeniería de Sistemas", "Titulado con Maestría en Gestión Pública"],
        "puestos": ["Especialista en Sistemas y Base de Datos", "Analista Programador Municipal", "Coordinador de Gobierno Digital"],
        "skills": ["gestión pública", "trámite documentario", "SQL", "PostgreSQL", "Python", "desarrollo web", "React", "Node.js", "análisis de datos", "soporte técnico", "redes", "ofimática avanzada"],
        "logros": "Implementación de sistemas de mesa de partes virtual, optimización de consultas SQL y automatización de reportes administrativos en municipalidades."
    },
    {
        "area": "Administración y Finanzas",
        "grados": ["Licenciado en Administración Titulado", "Contador Público Colegiado Titulado", "Bachiller en Administración", "Licenciado con Maestría en Administración Pública"],
        "puestos": ["Especialista Administrativo SIAF", "Analista de Logística y Abastecimiento", "Especialista en Recursos Humanos CAS"],
        "skills": ["gestión pública", "SIAF", "SIGA", "SEACE", "contrataciones del estado", "Ley 30225", "presupuesto público", "trámite documentario", "contabilidad gubernamental", "Excel avanzado"],
        "logros": "Gestión de órdenes de compra y servicio, control presupuestal en SIAF y conducción de procesos de selección CAS conforme a normativa vigente."
    },
    {
        "area": "Asesoría Jurídica",
        "grados": ["Abogado Titulado y Colegiado", "Licenciado en Derecho", "Bachiller en Derecho y Ciencias Políticas", "Abogado con Maestría en Derecho Administrativo"],
        "puestos": ["Especialista Legal en Procedimiento Administrativo", "Asesor Jurídico Municipal", "Analista de Resoluciones y Fiscalización"],
        "skills": ["gestión pública", "derecho administrativo", "Ley 27444", "trámite documentario", "redacción de resoluciones", "fiscalización municipal", "contrataciones del estado", "transparencia"],
        "logros": "Proyección de resoluciones de alcaldía y gerencia, evaluación de recursos de apelación y saneamiento administrativo de expedientes."
    },
    {
        "area": "Infraestructura y Obras",
        "grados": ["Ingeniero Civil Titulado y Colegiado", "Arquitecto Titulado", "Bachiller en Ingeniería Civil", "Ingeniero con Maestría en Gerencia de Proyectos"],
        "puestos": ["Supervisor de Obras Públicas", "Evaluador de Expedientes Técnicos", "Especialista en Defensa Civil y Catastro"],
        "skills": ["gestión pública", "expedientes técnicos", "supervisión de obras", "AutoCAD", "S10 costos y presupuestos", "valorizaciones", "defensa civil", "licencias de edificación", "catastro urbano"],
        "logros": "Evaluación técnica de licencias de construcción, inspección de seguridad en edificaciones y liquidación físico-financiera de obras municipales."
    },
    {
        "area": "Atención Ciudadana y Desarrollo Social",
        "grados": ["Licenciado en Trabajo Social Titulado", "Licenciado en Comunicación Social", "Bachiller en Ciencias Sociales", "Titulado en Gestión Pública"],
        "puestos": ["Coordinador de Mesa de Partes y Archivo", "Especialista en Programas Sociales SISFOH", "Promotor de Participación Vecinal"],
        "skills": ["gestión pública", "trámite documentario", "atención al ciudadano", "archivo central", "SISFOH", "Vaso de Leche", "empadronamiento", "transparencia", "ofimática avanzada"],
        "logros": "Atención integral al ciudadano, clasificación documental, empadronamiento focalizado de hogares y coordinación con juntas vecinales."
    }
]

PERFILES_INTERMEDIOS = [
    {
        "area": "Administración General",
        "grados": ["Bachiller en Administración", "Egresado de Contabilidad", "Técnico en Administración de Empresas"],
        "puestos": ["Asistente Administrativo", "Auxiliar de Oficina y Archivo"],
        "skills": ["Excel intermedio", "Word", "atención al cliente", "archivo de documentos", "facturación", "redacción de informes"],
        "logros": "Apoyo en digitación de documentos, control de inventarios en empresa privada y atención telefónica."
    },
    {
        "area": "Soporte Técnico",
        "grados": ["Técnico en Computación e Informática", "Egresado de Ingeniería de Sistemas", "Bachiller en Informática"],
        "puestos": ["Técnico de Soporte Informático", "Asistente de Sistemas"],
        "skills": ["mantenimiento de PC", "Windows", "redes LAN", "Excel", "soporte a usuarios", "base de datos básica"],
        "logros": "Mantenimiento preventivo de equipos de cómputo y asistencia técnica en oficina comercial."
    }
]

PERFILES_NO_APTOS = [
    {
        "grado": "Secundaria Completa",
        "puesto": "Ayudante General / Almacenero",
        "skills": ["puntualidad", "trabajo en equipo", "carga y descarga", "limpieza", "inventarios físicos"],
        "exp_texto": "6 meses de experiencia en almacén y reparto de mercadería en tienda local."
    },
    {
        "grado": "Estudiante Universitario (II Ciclo)",
        "puesto": "Cajero y Atención en Mostrador",
        "skills": ["cobro en caja", "POS", "atención en salón", "ventas", "orden"],
        "exp_texto": "4 meses de experiencia como cajero y atención al público en restaurante."
    },
    {
        "grado": "Secundaria Completa",
        "puesto": "Conductor / Repartidor",
        "skills": ["licencia de conducir A1", "reparto urbano", "mecánica básica", "responsabilidad"],
        "exp_texto": "8 meses de experiencia realizando entregas a domicilio y mensajería motorizada."
    },
    {
        "grado": "Sin estudios superiores",
        "puesto": "Operario de Producción y Empaque",
        "skills": ["empaque", "etiquetado", "control visual", "disponibilidad inmediata"],
        "exp_texto": "3 meses de experiencia en planta industrial como operario de línea."
    }
]


def crear_pdf_texto(ruta_salida: str, lineas: list[str]):
    """Genera un PDF 1.4 válido con texto seleccionable sin librerías externas."""
    ops = ["BT", "/F1 11 Tf", "50 745 Td", "15 TL"]
    for i, linea in enumerate(lineas):
        safe = (
            linea.encode("latin-1", errors="replace")
            .decode("latin-1")
            .replace("\\", "\\\\")
            .replace("(", "\\(")
            .replace(")", "\\)")
        )
        if i == 0:
            ops.append(f"/F1 14 Tf ({safe}) Tj /F1 11 Tf")
        else:
            ops.append(f"T* ({safe}) Tj")
    ops.append("ET")
    stream_bytes = "\n".join(ops).encode("latin-1")

    objetos = [
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        b"3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >>\nendobj\n",
        b"4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n",
        f"5 0 obj\n<< /Length {len(stream_bytes)} >>\nstream\n".encode("latin-1")
        + stream_bytes
        + b"\nendstream\nendobj\n",
    ]

    buffer = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for obj in objetos:
        offsets.append(len(buffer))
        buffer.extend(obj)

    xref_pos = len(buffer)
    buffer.extend(f"xref\n0 {len(offsets)}\n".encode("latin-1"))
    buffer.extend(b"0000000000 65535 f \n")
    for off in offsets[1:]:
        buffer.extend(f"{off:010d} 00000 n \n".encode("latin-1"))

    buffer.extend(
        f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("latin-1")
    )
    with open(ruta_salida, "wb") as f:
        f.write(buffer)


def envolver_parrafo(texto: str, ancho: int = 82) -> list[str]:
    return textwrap.wrap(texto, width=ancho) if texto else [""]


registros_csv = []

# Distribución: 40 APTOS, 25 INTERMEDIOS, 35 NO APTOS = 100 CVs
categorias = (["APTO"] * 40) + (["INTERMEDIO"] * 25) + (["NO_APTO"] * 35)
random.shuffle(categorias)

for idx, categoria in enumerate(categorias, start=1):
    nombre = f"{random.choice(NOMBRES)} {random.choice(APELLIDOS)} {random.choice(APELLIDOS)}"
    dni = f"{random.randint(40000000, 78999999)}"
    correo = f"{nombre.split()[0].lower()}.{nombre.split()[1].lower()}{idx}@correo.pe"
    telefono = f"9{random.randint(10000000, 99999999)}"

    if categoria == "APTO":
        perfil = random.choice(PERFILES_APTOS)
        grado = random.choice(perfil["grados"])
        puesto = random.choice(perfil["puestos"])
        anios = random.randint(3, 7)
        skills_sel = random.sample(perfil["skills"], k=min(8, len(perfil["skills"])))
        area = perfil["area"]
        resumen = (
            f"Profesional con grado de {grado} y {anios} años de experiencia comprobada "
            f"en el sector público y municipal, especializado en {puesto.lower()}."
        )
        exp_1 = f"- {puesto} | Municipalidad Provincial / Distrital (2022 - 2026): {anios - 1} años de experiencia. {perfil['logros']}"
        exp_2 = f"- Asistente Especializado | Entidad Pública (2020 - 2022): 1 año de experiencia en gestión operativa y control documental."

    elif categoria == "INTERMEDIO":
        perfil = random.choice(PERFILES_INTERMEDIOS)
        grado = random.choice(perfil["grados"])
        puesto = random.choice(perfil["puestos"])
        anios = random.randint(1, 2)
        skills_sel = random.sample(perfil["skills"], k=min(5, len(perfil["skills"])))
        area = perfil["area"]
        resumen = (
            f"Postulante con formación de {grado} y {anios} año(s) de experiencia general "
            f"en labores administrativas y operativas en el sector privado."
        )
        exp_1 = f"- {puesto} | Empresa Privada S.A.C. (2024 - 2026): {anios} años realizando apoyo de oficina. {perfil['logros']}"
        exp_2 = "- Practicante Preprofesional (2023): 6 meses de apoyo documental y archivo."

    else:
        perfil = random.choice(PERFILES_NO_APTOS)
        grado = perfil["grado"]
        puesto = perfil["puesto"]
        anios = 0
        skills_sel = perfil["skills"]
        area = "General / No Afín"
        resumen = (
            f"Postulante con nivel académico de {grado}, buscando oportunidad laboral "
            f"como {puesto.lower()} con disponibilidad inmediata."
        )
        exp_1 = f"- {puesto} | Negocio Local: {perfil['exp_texto']}"
        exp_2 = "- Sin experiencia previa en entidades públicas ni trámites administrativos."

    lineas_pdf = [
        f"CURRICULUM VITAE - {nombre.upper()}",
        f"DNI: {dni} | Teléfono: {telefono} | Correo: {correo}",
        f"Grado Académico: {grado}",
        "",
        "1. PERFIL PROFESIONAL",
        *envolver_parrafo(resumen),
        "",
        "2. EXPERIENCIA LABORAL",
        *envolver_parrafo(exp_1),
        *envolver_parrafo(exp_2),
        "",
        "3. CONOCIMIENTOS Y HABILIDADES CLAVE",
        *envolver_parrafo(", ".join(skills_sel) + "."),
        "",
        "4. FORMACIÓN Y CAPACITACIÓN",
        *envolver_parrafo(f"Nivel alcanzado: {grado}. Cursos de actualización en herramientas digitales y normas vigentes."),
    ]

    nombre_archivo = f"CV_{idx:03d}_{categoria}_{nombre.split()[0]}_{nombre.split()[1]}.pdf"
    ruta_pdf = os.path.join(OUTPUT_DIR, nombre_archivo)
    crear_pdf_texto(ruta_pdf, lineas_pdf)

    registros_csv.append({
        "archivo": nombre_archivo,
        "categoria_esperada": categoria,
        "area_perfil": area,
        "nombre": nombre,
        "grado_academico": grado,
        "anios_experiencia": anios,
        "palabras_clave": "; ".join(skills_sel)
    })

ruta_csv = os.path.join(OUTPUT_DIR, "resumen_100_cvs.csv")
with open(ruta_csv, "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.DictWriter(f, fieldnames=registros_csv[0].keys())
    writer.writeheader()
    writer.writerows(registros_csv)

print(f"Listo: Se generaron {len(registros_csv)} PDFs en '{OUTPUT_DIR}/' y el índice '{ruta_csv}'.")