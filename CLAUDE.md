# ICS — base de conocimiento para preparar el final

Materia: **Ingeniería y Calidad de Software** (UTN FRC, plan 2023). El programa vigente es `00_Programa/Planificacion_ICS_2026.pdf`.
**El final es un coloquio:** al inscribirse se sortea un tema (bolilla). Si esa exposición no es satisfactoria, el examen termina ahí. Si lo es, los docentes piden 2 temas más. Se aprueba con 6 (60 %) y se evalúa todo el programa vigente.
El usuario prepara el final. **No asumir: ante la duda, preguntar.** Responder en español rioplatense.

## Responder solo desde el material (también en llamadas de voz)
- **Nada de memoria:** toda respuesta sobre la materia se busca primero en esta carpeta (ver "Cómo buscar": índice, `_texto/`, PDF) y se justifica con archivo y página. En una llamada, citar la fuente de forma breve y hablada.
- Buscar **antes** de contestar, aunque la pregunta parezca fácil o haya que esperar. Si el asistente de voz no puede leer los archivos, que pase la pregunta a la sesión en lugar de contestar por su cuenta.
- Si el material no lo cubre, decirlo. Solo agregar conocimiento propio o de la web si el usuario lo pide, marcado como "fuera del material".
- No decir que algo está verificado si no se leyó la fuente en esta conversación.

## Estructura
```
00_Programa/            planificación 2026, cronograma 4K2 2025-2C, links de clases grabadas 2021; _historico/ (planif. 2025, SWEBOK 2001)
U1_IS_en_Contexto/      U1.1_Disciplina_IS · U1.2_Ciclos_de_Vida_Procesos · U1.3_Proceso_Proyecto_Producto
U2_Gestion_Lean_Agil/   U2.1_Gestion_Tradicional_Metricas_Estimaciones · U2.2_Manifiesto_Agil_Lean · U2.3_User_Stories
                        U2.4_Estimaciones_Agiles · U2.5_Scrum_Nexus_Metricas_Agiles · U2.6_Kanban_Metricas_Lean · U2.7_Gestion_de_Producto
U3_Software_como_Producto/  U3.1_SCM · U3.2_SCM_Agil · U3.3_CI_CD (vacía) · U3.4_Despliegue (vacía)
U4_Aseguramiento_Calidad/   U4.1_Calidad_SQA · U4.2_CMMI_SPICE_ISO · U4.3_Auditorias · U4.4_Testing · U4.5_Revisiones_Tecnicas · U4.6_Testing_Agil
_Transversal/           resúmenes de varias unidades + Pressman 7ed + Sommerville 9ed
Examenes/Final/         bolillas oficiales, "temas que más salen", planilla de temas sorteados (CSV) y testimonios
Examenes/Parcial_1|Parcial_2|Sin_identificar/<año_curso_tema_dominio>/   cada uno con TRANSCRIPCION.md
_texto/                 espejo de texto plano de cada PDF/DOCX/XLSX (misma ruta, extensión .txt)
_index/                 TEMAS.md · CONCEPTOS.md · EXAMENES.md · DOCUMENTOS.md · ERRATAS_Y_HUECOS.md · grafo.json · _build/
```
- El código del tema (U2.5, …) es el de la planificación 2026. La carpeta física indica el tema **principal**; un documento puede cubrir otros, y eso está en el índice.
- Prefijos de archivo: `PPT_` filminas de cátedra · `CLASE_` apunte estructurado de clase (.md) · `RES_` resumen de alumno · `LIB_` bibliografía · `Bolilla_` hoja oficial del final.
- **Autoridad ante contradicciones:** PPT > Guía oficial (Scrum/Kanban) > LIB > CLASE > RES. Antes de afirmar algo que figura en un CLASE o RES, revisar `_index/ERRATAS_Y_HUECOS.md`.

## Convención de páginas
En `_texto/*.txt` cada página empieza con `=== [p. N] ===`, donde N es el **índice de página del PDF**, no el número impreso. Todas las referencias del índice (`p. 12-18`) usan ese índice y coinciden con el parámetro `pages` de Read. Los .md se referencian por `§ sección`.

## Cómo buscar (de lo más barato a lo más caro)
1. **Por tema del programa:** abrir `_index/TEMAS.md` en la sección `### U2.5`. Trae el programa oficial, cada documento con sus tramos `p. N-M` ordenados por autoridad, los conceptos y la cantidad de preguntas de examen.
2. **Por concepto o término:** `Grep` en `_index/CONCEPTOS.md` (incluye alias en inglés y siglas de la traducción de Pressman). Da la definición, el tema y dónde aparece.
3. **Texto exacto:** `Grep` en `_texto/` (por ejemplo `pattern: "línea base", path: "_texto", -i`). Para saber la página, buscar hacia atrás la marca `=== [p. N]` más cercana, o usar `Grep` con `-B`.
4. **Exámenes:** `_index/EXAMENES.md` tiene el mapeo bolilla → tema con las fechas en que salió, las frecuencias del final (qué se repregunta, preguntas trampa, qué penalizan) y todas las preguntas de parciales y finales con sus temas. Las transcripciones completas, con las correcciones del docente, están en cada `Examenes/**/TRANSCRIPCION.md`.
5. **Consultas de grafo:** `_index/grafo.json` (`nodes`/`edges`). Se consulta con `node -e` (no hay Python ni jq). Tipos de nodo: unidad, tema, documento (`doc:<ruta>`), concepto (`concepto:<clave>`), pregunta, bolilla. Tipos de arista: PERTENECE_A, UBICADO_EN, CUBRE{loc,label}, DE_TEMA, APARECE_EN{loc}, RELACIONADO, FUENTE, EVALUA, CORRESPONDE_A. Ejemplo:
   ```
   node -e "const g=require('./_index/grafo.json');console.log(g.edges.filter(e=>e.type==='EVALUA'&&e.to==='U3.1').length)"
   ```
6. Recién entonces leer el PDF con Read y `pages`. Para los escaneados que Read no puede renderizar (más de 20 MB, o sin pdftoppm) están `_index/_build/tools/pdfimg.js` (extrae las imágenes embebidas, con node) y `render_pdf.ps1` (Windows.Data.Pdf).

## Herramientas disponibles en esta máquina
`pdftotext` (xpdf 4.06; no hay pdfinfo, pdftoppm ni pdfimages), `node`, PowerShell. **No hay Python, jq ni OCR.**

## Mantener el índice
- Si se agrega material, hay que extraerle el texto a `_texto/`:
  ```
  pdftotext -enc UTF-8 -layout f.pdf - | awk 'BEGIN{RS="\f"} {printf "\n=== [p. %d] ===\n%s", NR, $0}'
  ```
- Después, mapearlo con subagentes siguiendo `_index/_build/SPEC_subagentes.md` y dejar su JSON en `_index/_build/parts/`.
- Regenerar con `node _index/_build/build_index.js`. TEMAS, CONCEPTOS, EXAMENES, DOCUMENTOS y grafo.json se regeneran y no se editan a mano. ERRATAS_Y_HUECOS.md se edita a mano.
- La taxonomía de temas está en `_index/_build/temas.json`.

## Práctica del coloquio
- `/simulacro` (skill en `.claude/skills/simulacro/`) arma un simulacro completo: sortea una bolilla con distribución uniforme, hace de tribunal real (repreguntas, corte si el primer tema no alcanza, 2 temas más) y da la devolución con una rúbrica de corrección, completitud, comprensión, lenguaje técnico y claridad.
  - `/simulacro <código>` usa esa bolilla como primer tema.
  - `/simulacro repaso <tema>` es el modo estudio, sin nota.
  - El intento en curso se guarda turno a turno en `Examenes/Final/Simulacros/EN_CURSO.json`. Un hook `SessionStart` (`.claude/settings.json` → `skills/simulacro/estado.js`) avisa al abrir la sesión si quedó uno sin terminar, para retomarlo.
- `/faq-quiz` (skill en `.claude/skills/faq-quiz/`) toma una pregunta suelta al azar del FAQ (`Examenes/Final/FAQ_Programa_ICS_2026.md`), el usuario la responde y se la califica de 0 a 10. Sortea con `sorteo.js` (no muestra la respuesta hasta corregir).
  - Argumentos combinables: un tema (`U3.1`), `frecuentes` (🔥), `flojas` (las que sacó menos de 6) e `incluir-huecos` (🕳️, sin material de cátedra).
  - Durante la pregunta: `skip` la descarta sin nota ni fila en el historial, y `respuesta modelo` muestra la respuesta del FAQ **completa** (no resumida). Los dos dan por terminada la pregunta.
  - Historial: `Examenes/Final/Simulacros/FAQ_QUIZ_HISTORIAL.md`.
- `/explicar <tema o concepto>` (skill en `.claude/skills/explicar/`) da solo lo que hay que decir en el coloquio, sin adornos, con fuente.
- `/ayuda` (skill en `.claude/skills/ayuda/`) lista las capacidades, el propósito y las reglas del agente.
- Bolilla sorteada: `Examenes/Final/MI_BOLILLA.md` (local, ignorado por git). Las skills la leen de ahí y, si no existe, la preguntan una vez.
- Fichas por bolilla: `Examenes/Final/Fichas/` (`bolillas.json` + una .md por bolilla). Historial: `Examenes/Final/Simulacros/HISTORIAL.md`.
- Bolillas conocidas: 19. Los códigos 10014, 10016 y 10020 nunca aparecieron, así que su tema es desconocido.

## Datos útiles
- Temas más repreguntados en el final, sobre 89 relatos (hasta la mesa del 16/12/2026): SCM (30+6), Scrum/Nexus/métricas (28), Kanban (25) y prácticas continuas (25). "Línea base" es la pregunta más repetida. El detalle está en EXAMENES.md.
- Los exámenes transcriptos omiten nombres y legajos, pero algunas fotos originales los muestran.
