# Spec común para subagentes — base de conocimiento ICS

ROOT = raíz del proyecto
PARTS = carpeta temporal de la sesión, subcarpeta parts   (crear si no existe)

Materia: "Ingeniería y Calidad de Software" (UTN FRC, plan 2023, planificación 2026). El final es un coloquio:
tema sorteado + 2 temas más. Todo el contenido está en español salvo bibliografía en inglés.

## Estructura de ROOT
- 00_Programa/ (planificación 2026, cronograma, links; _historico/)
- U1_IS_en_Contexto/U1.x_*/ , U2_Gestion_Lean_Agil/U2.x_*/ , U3_Software_como_Producto/U3.x_*/ , U4_Aseguramiento_Calidad/U4.x_*/
  Prefijos de archivo: PPT_ (filminas de cátedra), LIB_ (bibliografía), CLASE_ (apunte estructurado de clase .md), RES_ (resumen)
- _Transversal/ (resúmenes y libros que abarcan varias unidades)
- Examenes/Final, Examenes/Parcial_1/<examen>/, Examenes/Parcial_2/<examen>/, Examenes/Sin_identificar/
- _texto/ = espejo con el texto extraído de cada PDF/DOCX/XLSX: `_texto/<misma ruta>.txt`.
  Cada página del PDF está marcada con una línea `=== [p. N] ===`, donde N es el ÍNDICE DE PÁGINA DEL PDF (1 = primera hoja del archivo), NO el número impreso.
  Usar SIEMPRE el índice de página del PDF en todas las referencias. Los .md y .txt/.csv originales no tienen espejo (ya son texto).

## Taxonomía oficial (códigos de tema)
U1 IS en Contexto: U1.1 disciplina IS, estado actual/antecedentes, crisis del software, disciplinas que la conforman, proyectos fallidos/exitosos
                   U1.2 ciclos de vida (modelos de proceso) y procesos de desarrollo; empíricos vs definidos; criterios de elección
                   U1.3 vínculo proceso-proyecto-producto
U2 Gestión Lean-Ágil: U2.1 gestión de proyectos basada en procesos definidos (tradicional), planificación, métricas y estimaciones tradicionales
                   U2.2 Manifiesto Ágil / filosofía Lean   U2.3 requerimientos ágiles / User Stories   U2.4 estimaciones ágiles
                   U2.5 Scrum (equipo y escala: Nexus, LeSS, etc.) + métricas ágiles   U2.6 Kanban + métricas Lean
                   U2.7 gestión de productos (planificación de producto, MVP/MMF/MMP, Lean Startup, Lean UX, Design Thinking)
U3 Software como producto: U3.1 SCM conceptos, planificación, actividades, líneas base, ítems de configuración
                   U3.2 SCM en ambientes ágiles   U3.3 prácticas continuas (CI / Continuous Delivery / Continuous Deployment)   U3.4 despliegue y estrategias
U4 Calidad: U4.1 conceptos de calidad, importancia, actividades de SQA/PPQA   U4.2 modelos CMMI / SPICE / ISO (+ IDEAL)
                   U4.3 auditorías (de proyecto, al grupo de calidad, proceso)   U4.4 testing (planificación, niveles, tipos, técnicas, herramientas)
                   U4.5 revisiones técnicas (inspecciones, walkthroughs, V&V estática)   U4.6 testing ágil (cuadrantes, TDD, BDD, automatización)

## Formato de salida: un JSON por agente en PARTS/<nombre>.json (UTF-8, JSON válido)
{
  "documents": [ {"path": "ruta relativa a ROOT con / ", "type": "PPT|LIB|CLASE|RES|EXAMEN|BOLILLA|ADMIN|OTRO",
                  "title": "", "author": "", "year": "", "pages": 0, "lang": "es|en",
                  "primary_topic": "U2.5", "summary": "1-2 oraciones", "quality_notes": "errores, discrepancias, incompleto, etc." } ],
  "sections": [ {"path": "...", "loc": "p. 12-18" | "§ Título de sección (para .md)", "topics": ["U2.5"],
                 "label": "qué cubre ese tramo, concreto", "concepts": ["Nexus", "Nexus Integration Team"]} ],
  "concepts": [ {"name": "Nombre canónico en español", "aliases": ["sinónimos", "nombre en inglés"], "topic": "U2.5",
                 "def": "definición de 1 línea fiel a la fuente", "related": ["otros conceptos"]} ],
  "questions": [ {"source": "path", "loc": "p. 3 / pregunta 2", "exam": "P1|P2|FINAL|SIMULACRO|RECUP", "year": "", "course": "4K4",
                  "kind": "teorico|practico|multiple_choice|coloquio", "text": "texto de la pregunta (resumido si es largo)",
                  "topics": ["U1.2"], "concepts": ["Ciclo de vida iterativo"]} ]
}
Reglas:
- Granularidad de "sections": tramos coherentes de 1 a ~15 páginas (para libros: capítulos/secciones relevantes al programa, con su rango de páginas del PDF). Cubrir TODO lo que sea relevante al programa; omitir lo irrelevante (prefacios, índices).
- Nombres de conceptos: canónicos en español (ej. "Línea base", "Ítem de configuración", "Velocidad (Velocity)", "Definition of Done"). Un concepto = un "topic" principal.
- NO inventar: si algo no está en la fuente, no lo pongas. Si dudás, anotalo en quality_notes.
- No modifiques archivos de ROOT salvo que tu tarea lo pida explícitamente. No borres nada.
- Python NO está instalado. Usá Bash (grep/sed/awk) y la herramienta Read (que lee PDFs por páginas con el parámetro `pages`, y también imágenes).
- Validá el JSON al final (por ej. con `node -e "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'))" archivo` si node existe; si no, revisalo con cuidado).
- Respuesta final al orquestador: breve (<300 palabras): qué cubriste, conteos, problemas y dudas.
