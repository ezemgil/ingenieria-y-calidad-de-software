# EXÁMENES — catálogo (generado; no editar a mano)

## Bolillas del final (código → tema)
| Código | Título | Temas | Fechas vistas |
|---|---|---|---|
| 10001 | INCIERTO — candidatos: "Gestion agil de proyectos: SCRUM" (lectura literal de la línea 14) o "Testing en ambientes agiles" (lectura con desfase, línea 15) | U2.5 | 2024-11-27 |
| 10002 | Gestión de Configuración de Software | U3.1, U3.2 | 2024-07-24, 2024-12-18, 2025-03-05, 2025-04-23, 2025-10-01, 2026-03-04 |
| 10003 | Métricas de Software | U2.1, U2.5, U2.6 | 2024-07-24, 2025-02-05, 2025-07-23, 2025-12-17, 2026-02-04, 2026-03-04, 2026-06-10, 2026-08-05 |
| 10004 | Estimaciones de Software | U2.1, U2.4 | 2024-12-04, 2024-12-18, 2025-08-07, 2026-02-18, 2026-07-22 |
| 10005 | Procesos de Desarrollo y Ciclos de Vida | U1.2 | 2024-02-21, 2026-02-18 |
| 10006 | Procesos Definidos vs Procesos Empíricos | U1.2 | (sin fecha; 2026 inferido), 2024-07-24, 2025-02-05, 2025-03-05, 2026-06-22 |
| 10007 | Componentes de un Proyecto de Software | U2.1 | 2024-10-16, 2024-12-18, 2026-02-04, 2026-08-05 |
| 10008 | Calidad de procesos / Aseguramiento de calidad de procesos y productos | U4.1 | 2024-12-18, 2025-12-17, 2026-03-04, 2026-08-05 |
| 10009 | Planificación de Productos en ambientes Lean-Ágiles | U2.7 | 2024-12-18, 2025-12-03, 2025-12-17, 2026-02-18 |
| 10010 | Testing de Software | U4.4 | 2024-12-18, 2025-02-05, 2025-02-19, 2025-03-05, 2025-12-17, 2026-02-04, 2026-08-05 |
| 10011 | Auditorías de Software | U4.3 | 2024-08-07, 2025-12-17, 2026-02-04, 2026-02-18 |
| 10012 | Revisiones Técnicas del Software | U4.5 | 2024-07-24, 2024-12-18, 2026-08-05 |
| 10013 | Requerimientos en ambientes ágiles- User Stories | U2.3 | 2024-12-18, 2025-02-19, 2025-12-03 |
| 10015 | Filosofía Lean y Filosofía Ágil | U2.2 | 2024-08-07, 2025-02-05, 2025-02-19, 2025-07-23, 2025-12-17, 2026-08-05 |
| 10017 | Testing de Software en ambientes ágiles | U4.6 | 2024-10-16, 2024-11-27, 2024-12-18, 2025-07-23, 2025-12-17, 2026-02-18, 2026-07-22, 2026-08-05 |
| 10018 | Filosofía Lean / Kanban | U2.2, U2.6 | 2024-07-24, 2025-12-03, 2025-12-17, 2026-07-22 |
| 10019 | Frameworks para escalar Scrum / Nexus | U2.5 | 2025-07-23, 2025-08-06, 2025-12-17, 2026-03-04 |
| 10021 | Prácticas continuas en el desarrollo de software | U3.3, U3.4 | 2024-08-07, 2025-08-06, 2026-02-18, 2026-08-05 |
| null | Gestión ágil de proyectos: Scrum | U2.5 | 2024-11-27, 2026-02-18 |
| null | Disciplinas de la Ingeniería de Software | U1.1 | 2024-12-04 |

## Final: frecuencias y patrones
(ver también `Examenes/Final/`)


Fuentes (todas en `Examenes/Final/`):

- **Planilla**: `Temas_sorteados_al_inscribirse_planilla.csv`. Se cita como "Pl. L*n*", donde *n* es la línea física en la que empieza el registro.
- **WA**: `Testimonios_finales_whatsapp.txt`. Se cita como "WA t*n*" (número de testimonio, de 1 a 11).
- **PDF**: `Temas_que_mas_salen_en_el_final.pdf`. Se cita como "PDF p. *n*" (índice de página del PDF).
- **Hojas oficiales**: `Bolilla_10005_*.pdf` y `Bolilla_10013_*.pdf`.

Los datos completos, con una entrada por pregunta, están en `final_exam.json`, en las claves `questions` y `bolillas`.

## 0. Método y advertencias

- **Ocurrencias únicas: 104 coloquios** (88 de la base original: 78 de la planilla y 10 de WA; más 16 agregados después, ver §8 y §9). Se excluyeron 2 duplicados:
  - Pl. L80 repite a Pl. L63.
  - WA t10 repite a Pl. L128.
- **Celda partida**: Pl. L32 tiene dos relatos en la misma celda, separados por "|". Se tratan como dos coloquios: L32a (tema desconocido) y L32b (Testing).
- **Tema sorteado**: se conoce en 101 coloquios. Falta en Pl. L18, L31 y L32a.
- **Relatos**: 89 coloquios traen al menos una repregunta. Los demás solo registran el tema sorteado.
- **Cómo se cuenta**:
  - "Sorteado" = la bolilla que le tocó al alumno.
  - "Repregunta" = número de coloquios en los que el tribunal (o el alumno, al encadenar) pasó a ese subtema sin que fuera el tema sorteado.
  - Cada coloquio cuenta una sola vez por subtema.
- **Los conteos son aproximados**:
  - La planilla es colaborativa, con relatos incompletos o cortados (por ejemplo, Pl. L72 empieza con "Después…").
  - La asignación a U*x.y* la hice yo a partir del texto del relato.
  - Kanban y Lean suelen aparecer juntos y entonces se cuentan en U2.6 y en U2.2.
  - Hay sesgo de autoselección: nadie reporta haber desaprobado.
- **Desfase del código "Ejercicio"**: el encabezado de la planilla está partido. "Ejercicio" está en B1, mientras que "Tema para el examen / Pregunta relacionada / Quien te tomo" están en C2–E2. Como consecuencia, las columnas fecha y código quedan una fila por encima del tema:
  - El código escrito en la línea N corresponde al tema del registro siguiente.
  - Con esa corrección, 36 de 37 códigos dan un mapeo estable y coinciden con las dos hojas oficiales (ver §5).
  - Leída literalmente, la columna es incoherente. Por ejemplo, 10009 aparece como Testing, Estimaciones, Auditorías y Planificación.
  - El tema y el relato sí están alineados entre sí.
- **Años**: muchas filas no tienen año. Se infirieron por el orden de la planilla: jul-dic 2024 → 2024; feb-dic 2025 → 2025; 2026 explícito.

## 1. Bolillas sorteadas (por título)

| Bolilla (título normalizado) | Código reconstruido | Veces sorteada | Fechas (planilla) / otras fuentes |
|---|---|---|---|
| Testing de software en ambientes ágiles | 10017 | 13 | 16/10/24, 27/11/24 (dudoso, Pl. L15), 18/12/24, 23/07/25, 17/12/25 ×3, 18/02/26; WA t11, 22/07/26, 05/08/26, 02/12/26, 16/12/26 |
| Métricas de software | 10003 | 8 | 24/07/24, 05/02/25, 23/07/25, 17/12/25, 04/02/26, 04/03/26, 10/06/26, 05/08/26 |
| Testing de software | 10010 | 7 | 18/12/24, 05/02/25, 19/02/25, 05/03/25, 17/12/25, 04/02/26; WA t3 |
| Gestión de configuración de software (SCM) | 10002 | 6 | 24/07/24, 18/12/24, 05/03/25, 23/04/25, 01/10/25, 04/03/26 |
| Filosofía Lean y Filosofía Ágil | 10015 | 6 | 07/08/24, 05/02/25, 19/02/25, 23/07/25, 17/12/25; WA t2 ("pensamiento ágil y lean") |
| Procesos definidos vs empíricos | 10006 | 8 | 24/07/24, 05/02/25, 05/03/25, ¿2026? (Pl. L110 sin fecha); WA t8, 22/06/26, 16/12/26 ×2 |
| Componentes de un proyecto de software | 10007 | 6 | 16/10/24, 18/12/24, 04/02/26; WA t1, t7; 02/12/26 |
| Estimaciones de software | 10004 | 6 | 04/12/24, 18/12/24, 07/08/25, 18/02/26; WA t9; 16/12/26 |
| Planificación de productos lean-ágil | 10009 | 7 | 18/12/24, 03/12/25, 17/12/25, 18/02/26 (+ duplicado Pl. L80), 02/12/26, 16/12/26 |
| Prácticas continuas | 10021 | 5 | 07/08/24, 06/08/25, 18/02/26; WA t6, 05/08/26 |
| Auditorías de software | 10011 | 4 | 07/08/24, 17/12/25, 04/02/26, 18/02/26 |
| Calidad de procesos / Aseguramiento de calidad de procesos y productos | 10008 (escrito "1008") | 4 | 18/12/24, 17/12/25, 04/03/26; WA t4 |
| Frameworks para escalar Scrum / Nexus | 10019 | 5 | 23/07/25, 06/08/25, 17/12/25, 04/03/26, 02/12/26 |
| Filosofía Lean / Kanban | 10018 | 5 | 24/07/24, 03/12/25, 17/12/25, 22/07/26, 02/12/26 |
| Revisiones técnicas | 10012 | 3 | 24/07/24, 18/12/24; WA t5 |
| Requerimientos ágiles – User Stories | 10013 (hoja oficial) | 3 | 18/12/24, 19/02/25, 03/12/25 |
| Procesos de desarrollo y ciclos de vida | 10005 (hoja oficial) | 2 | 21/02/24, 18/02/26 |
| Gestión ágil de proyectos: Scrum | ¿10001? | 2 | 27/11/24, 18/02/26 |
| Disciplinas de la IS | — | 1 | 04/12/24 |

Total: 101 sorteos conocidos (85 hasta ago-2026 sin las filas nuevas + 16 coloquios agregados después; ver §8 y §9).

## 2. Subtemas del programa: sorteado vs repregunta

- **"Sorteado"** cuenta la bolilla en su código principal. Las bolillas que abarcan dos códigos suman en ambos:
  - Estimaciones → U2.1 y U2.4.
  - Lean/Kanban → U2.2 y U2.6.
- **"Sorteado (secundario)"** marca lo que la bolilla cubre de forma parcial: SCM → U3.2; Prácticas continuas → U3.4; Métricas → U2.5/U2.6 (métricas ágiles y de Kanban).
- **"Repregunta"** = número de coloquios (de los 89 con relato) en los que se preguntó ese subtema sin que fuera la bolilla.

| Subtema | Sorteado | Sorteado (secundario) | Repregunta | Ejemplos de repregunta |
|---|---|---|---|---|
| U1.1 Disciplina IS | 1 | – | 0 | – |
| U1.2 Ciclos de vida / empíricos vs definidos | 10 | – | 6 | Pl. L9, L17, L36, L75; WA t9 |
| U1.3 Proceso-proyecto-producto | 0 | – | 3 | Pl. L36, L110; WA t8 |
| U2.1 Gestión tradicional, métricas, estimaciones tradicionales, plan de proyecto | 20 (Métricas 8, Estimaciones 6, Componentes 6) | – | 20 | Pl. L30, L37, L47, L68, L71, L119; WA t2, t8, t11 |
| U2.2 Manifiesto Ágil / Lean | 11 | – | 13 (*) | Pl. L18, L45, L60, L81, L94, L107, L124 |
| U2.3 Requerimientos ágiles / US | 3 | – | 19 | Pl. L25, L44, L65, L74, L86, L93, L94, L105, L126; WA t1, t2 |
| U2.4 Estimaciones ágiles | 6 | – | 10 | Pl. L30, L44; WA t2, t6, t11 |
| U2.5 Scrum, escalado y métricas ágiles | 7 (Nexus 4, Scrum 2) | 8 (Métricas) | **28** | Pl. L12, L13, L25, L31, L42, L55, L75, L86, L105, L110; WA t5, t6, t7, t9 |
| U2.6 Kanban y métricas Lean | 5 | 8 (Métricas) | **25** | Pl. L5, L8, L15, L16, L25, L28, L42, L43, L44, L74, L101, L106; WA t1, t2 |
| U2.7 Gestión de producto (MVP, etc.) | 7 | – | 2 | Pl. L34; WA t1 |
| U3.1 SCM: conceptos y actividades | 6 | – | **30** | Pl. L12, L14, L16, L18, L26, L27, L31, L53, L54, L55, L60, L63, L64, L68, L72, L81, L101, L124, L125, L126, L128; WA t3, t4, t11 |
| U3.2 SCM en ágil | 0 | 6 | 8 | Pl. L18, L63, L72, L81; WA t11 |
| U3.3 Prácticas continuas | 5 | – | **25** | Pl. L13, L22, L26, L29, L30, L37, L43, L45, L46, L47, L53, L56, L72, L82, L108, L109, L128; WA t7 |
| U3.4 Estrategias de despliegue | 0 | 5 | 5 | Pl. L13, L22, L26, L30 |
| U4.1 Calidad / SQA | 4 | – | 2 | Pl. L43 (V&V); además, relacionar con SQA en Pl. L36 y L124 |
| U4.2 CMMI / modelos | 0 | – | 6 | Pl. L15, L71, L110; WA t4, t6 |
| U4.3 Auditorías | 4 | – | 7 | Pl. L15, L34, L52, L55, L59; WA t3 |
| U4.4 Testing (tradicional) | 7 | – | 13 | Pl. L8, L14, L57, L72, L82, L101, L106, L110; WA t4 |
| U4.5 Revisiones técnicas / V&V | 3 | – | 7 | Pl. L29, L36, L43, L52, L55, L59; WA t3 |
| U4.6 Testing ágil | 13 | – | 13 | Pl. L14, L22, L54, L57, L61, L94, L101, L106, L110; WA t4, t5 |

(*) El conteo de U2.2 está inflado: varias repreguntas de Kanban mencionan su relación con Lean y se contaron en los dos códigos.

**Lectura rápida.** Los cuatro "comodines" que el tribunal pregunta como 2º o 3er tema son:

| Comodín | Coloquios (de 89 con relato) |
|---|---|
| SCM | 30 como repregunta, más 6 en que fue la bolilla → 36 |
| Scrum / Nexus / métricas ágiles | 28 |
| Kanban | 25 |
| Prácticas continuas | 25 |

Esto coincide con el ranking del PDF (p. 1-2), que pone SCM primero ("aparece en casi todos los exámenes").

## 3. Repreguntas más frecuentes por tema

**SCM (U3.1/U3.2)**
- **Qué es una línea base.** Es la repregunta más repetida de todo el corpus: Pl. L5, L12, L16, L26, L27, L31, L37, L43, L55, L60, L63, L68, L81, L101, L124, L126; WA t3, t4. Variantes:
  - Quién la marca y qué elementos puede tener (Pl. L25).
  - Ejemplo de línea base (Pl. L16).
  - Preguntas "prácticas" sobre línea base (Pl. L101).
  - Qué actividad permite cambiarla y qué motiva el cambio (respuesta: cambio de requerimientos; Pl. L126).
  - Relación de la línea base con el aseguramiento de calidad (Pl. L124).
- Qué es SCM, su objetivo y para qué sirve. Esperan oír "integridad del producto": Pl. L14 ("estudiar y entender bien la definición"), Pl. L54, Pl. L37; WA t4.
- Qué es una configuración: Pl. L18, L25, L26, L31, L43, L60, L101, L126; WA t3.
- Qué es un ítem de configuración: Pl. L5, L12, L18, L60, L63; WA t3, t4.
- Las (4) actividades de SCM: Pl. L14, L18, L26, L31, L55, L68, L72, L125, L128; WA t4.
- SCM en ágil:
  - ¿Se pueden hacer todas las actividades? (Pl. L18).
  - Diferencias entre ágil y definidos (Pl. L72).
  - ¿Qué etapa no es compatible con ágil? (WA t11).
  - Cómo se aplica (Pl. L63, L81).
- Auditorías de SCM:
  - Cuáles son (Pl. L12, L68, L125).
  - Física vs funcional (Pl. L43).
  - Herramienta de la auditoría funcional: la matriz (Pl. L25).
- Informes de estado: Pl. L125; WA t11.
- Comité de Control de Cambios (quién lo integra): Pl. L55.
- Rama: WA t4.

**Kanban (U2.6)**
- Qué es y para qué sirve: Pl. L15, L28, L32b, L44, L61, L74, L94.
- Métricas de Kanban (a veces "solo nombrarlas"): Pl. L25, L28, L32b, L56, L61, L63, L74; WA (vía Pl. L125).
- Scrum vs Kanban (eventos, métricas, roles, similitudes): Pl. L16, L18, L25, L44, L74, L81, L101.
- Dibujar o explicar el tablero: Pl. L8, L15, L32b; WA t2. Nombre de la primera columna: Pl. L28.
- Políticas explícitas (con ejemplos, WIP y DoD): Pl. L5, L9, L47; WA t1.
- WIP:
  - ¿Se limita también el backlog? (Pl. L56).
  - ¿Aplica a todas las columnas? Sí (Pl. L106).
  - Push vs pull (Pl. L15; WA t2).
- Las prácticas, "las 6": Pl. L42, L43, L94, L106.
- Relación con Lean: Pl. L9, L15, L42, L44.
- Qué métrica de Kanban se parece más a la velocidad de Scrum: Pl. L61.

**Scrum / Nexus / métricas ágiles (U2.5)**
- Nexus:
  - Qué agrega, roles y ceremonias nuevas o compartidas (Pl. L55, L75; WA t7, t9).
  - Métricas en Nexus; el RTF ¿por equipo o por producto? (Pl. L64, L32a).
  - Diferencias con LeSS (Pl. L31; WA t6).
- Eventos, duraciones y timebox. ¿Los eventos son timebox? Pl. L42, L110; WA t5; también Pl. L101 y L105 (timeboxing = "tiempo fijo").
- Pilares del empirismo y en qué ceremonia se aplican: Pl. L9, L13, L86 (adaptación → sprint review).
- Velocidad: qué es, en qué se mide y contra qué (capacidad): Pl. L12, L25, L93; WA t8. Burndown: Pl. L12.
- Métricas en Scrum: Pl. L62.

**Prácticas continuas (U3.3/U3.4)**
- "Las 3", definir cada una: casi siempre (ver tabla).
- Estrategias de despliegue, "definí una": Pl. L13, L22, L26, L30.
- A qué disciplina pertenecen o con cuál se relacionan: Pl. L53, L54; WA t7.
- Relación con testing / niveles de testing: Pl. L72, L109; WA t6.
- Métricas en un ambiente de CI (defectos) y quién las detecta: Pl. L29.

**Métricas y gestión tradicional (U2.1)**
- Dominios (proceso, producto, proyecto) con un ejemplo de cada uno: Pl. L27, L37, L46, L47, L53, L68, L119, L128; WA t8. En Pl. L37 pidieron además formular la métrica para cada dominio.
- Métricas básicas tradicionales: Pl. L27, L37, L53. **No la dejaron seguir hasta decir "calendario"** (Pl. L119).
- Diferencia entre métrica y estimación, y contra qué se miden las métricas: Pl. L30, L71; WA t2, t9, t11.
- Plan de proyecto: Pl. L32b; WA t1, t8. **Énfasis en "monitoreo y control"** (WA t9). ¿Existe el plan en ágil? (WA t1).
- Gestión de riesgos (exposición, actitudes): Pl. L93.

**Requerimientos ágiles (U2.3)**
- INVEST, a veces "qué significa cada letra": Pl. L44, L74, L86, L93, L94, L105, L126; WA t1.
- DoR y DoD: Pl. L25, L65, L74, L93, L94, L105, L126; WA t1.
- Spikes: Pl. L45, L65, L86, L94.
- 3C: WA t2.
- Principios del manifiesto ligados a requerimientos: Pl. L86, L105 ("1, 2, 4, 6, 11"), L107.

**Testing (U4.4/U4.6)**
- Testing ágil vs tradicional: Pl. L54, L101, L106; WA t4, t5, t11. Variante: "¿en el testing tradicional hay retroalimentación?" (Pl. L12).
- Cuadrantes del testing ágil: Pl. L22, L54, L110; WA t4, t5.
- Niveles de testing: Pl. L8, L82, L101, L106.
- Severidad (tipos de severidad): Pl. L106.
- TDD: Pl. L57.
- ¿En qué evento de Scrum se haría el testing? Sprint review (WA t5).
- Cómo se ve el testing en el tablero Kanban; "pilares" del testing ágil: Pl. L61.

**Lean / Ágil (U2.2)**
- Diferencias y similitudes entre Lean y Ágil: Pl. L60, L75, L81.
- Principios Lean, en particular "diferir compromisos": Pl. L56.
- ¿Roles en Lean? No hay (Pl. L124).
- Valores del manifiesto: Pl. L107.

**CMMI (U4.2)**
- Qué es y representación por etapas vs continua: Pl. L15, L71; WA t4, t6. Pl. L110 dice "sabía muy poco" y la dejaron ir.

**Auditorías y revisiones (U4.3/U4.5)**
- Diferencia entre revisión técnica y auditoría: Pl. L26, L52, L55, L59, L62, L82.
- ¿Los hallazgos de cada una son lo mismo? Pl. L52.
- Nivel (proceso, proyecto o producto) de cada auditoría: Pl. L82.
- Métricas de auditorías y auditorías en ágil: Pl. L62.
- Proceso de inspección: roles, y que **autor e inspector no pueden ser la misma persona** (Pl. L29).
- Verificación vs validación: Pl. L26, L43.

**Procesos (U1.2/U1.3)**
- Proceso vs ciclo de vida: Pl. L36, L42; WA t8, t9.
- Iterativo incremental en empírico vs definido; PUD vs Scrum: Pl. L17, L42; WA t9.
- Las 3 P: Pl. L110; WA t8.

## 4. Preguntas "trampa" recurrentes

Respuestas tal como las reportan los alumnos o el PDF; no las verifiqué contra la bibliografía.

1. **¿Diferencia entre el PO de Scrum y el de Nexus?**
   - Respuesta esperada: "ninguna" (Pl. L126, Covaro).
   - ⚠ Conflicto: el PDF (p. 33) presenta una tabla de diferencias, aunque aclara que siempre hay un solo PO por producto.
2. **¿En qué evento se aplica la adaptación?** Daily estuvo mal; la correcta fue sprint review (Pl. L86).
3. **¿El WIP aplica a todas las columnas?** Sí (Pl. L106). **¿Se limita el backlog?** Se preguntó en Pl. L56, pero la respuesta no está registrada.
4. **¿Cómo se llama la primera columna del tablero Kanban?** El alumno contestó "product backlog" (Pl. L28); no se sabe si era lo esperado.
5. **¿Cuáles son los roles en Lean?** No hay roles definidos (Pl. L124).
6. **¿Una spike puede entrar en un sprint?** El alumno respondió "no, tiene 0 story points" (Pl. L94).
   - ⚠ Sin confirmar. El PDF (p. 40) define la spike como una actividad con timebox.
7. **¿Qué herramienta usa la auditoría funcional?** La matriz de trazabilidad (Pl. L25; PDF p. 6).
8. **¿Qué roles de la inspección no puede ocupar la misma persona?** Autor e inspector (Pl. L29).
9. **¿Qué etapa o actividad de SCM no es compatible con ágil?** Se preguntó en WA t11, sin respuesta registrada. El PDF (p. 7) dice que las auditorías externas se omiten o se reemplazan.
10. **PUD y Scrum son iterativos e incrementales: ¿en qué se diferencian?** No alcanza con "definido vs empírico": "faltaba algo respecto a las actividades" (WA t9).
11. **¿Qué extrapola el proceso definido?** "La experiencia", según el alumno (Pl. L107).
12. **Planificación de productos.** Arrancar por el MVP fue considerado "no del tema": buscaban niveles de planificación, release planning y entradas/salidas del sprint (Pl. L106). En cambio, en Pl. L28, L59 y L63 el MVP fue el centro del tema.
13. **Listas que deben estar completas.** Métricas básicas tradicionales con "calendario" (Pl. L119); plan de proyecto con "monitoreo y control" (WA t9); definición de SCM con "integridad" (Pl. L54).
14. **Trampas del PDF:**
    - SCM no es solo una herramienta de versionado (p. 5).
    - Línea base ≠ versión (p. 7).
    - Cuadrantes del testing ágil, "pregunta trampa muy frecuente de Covaro" (p. 2).
    - TDD es una técnica de desarrollo, no de testing (p. 18).
    - Casos de prueba derivados del código: solo permiten verificar, no validar (p. 21).
    - Mito de que no se puede testear antes de tener el código: regla del 50% (p. 22).
    - La velocidad no se estima, se calcula, y nunca en horas (p. 14).
    - Kanban (framework) vs kanban (tarjeta) (p. 26).
    - No existe un ciclo en cascada dentro de un sprint (p. 42).
    - MVP vs MMP (p. 46).
15. **¿Diferencia entre aseguramiento y control de calidad?** Fue la primera pregunta en Pl. L124.

## 5. Mapeo bolilla → código

Detalle completo en `final_exam.json` → `bolillas`.

**Hojas oficiales**
- 10005 = "Procesos de Desarrollo y Ciclos de Vida".
- 10013 = "Requerimientos en ambientes ágiles - User Stories".
- Metadatos de los PDF: plantilla "2018 ING SW Temas para examenes final", fechada en 2018.

**Mapeo por confianza**

| Confianza | Códigos |
|---|---|
| Alta (≥ 3 registros coherentes, o hoja oficial) | 10002 SCM; 10003 Métricas; 10009 Planificación de productos; 10011 Auditorías; 10017 Testing ágil; 10018 Lean/Kanban; 10005 y 10013 (oficiales) |
| Media (2 registros) | 10004 Estimaciones; 10006 Procesos definidos vs empíricos; 10007 Componentes; 10010 Testing; 10015 Filosofía Lean y Ágil; 10019 Nexus |
| Baja (1 registro) | 10008 Calidad de procesos (escrito "1008"); 10012 Revisiones técnicas; 10021 Prácticas continuas |

**Conflicto: 10001.** Leído literalmente es Scrum (Pl. L14); leído con el desfase sería Testing ágil (Pl. L15), lo que choca con 10017 y con el relato de la L15, que habla de auditoría y CMMI. Queda como incierto, con Scrum como opción más plausible.

**Sin observar:** 10014, 10016 y 10020. Tampoco hay código para "Disciplinas de la IS".

## 6. Qué valoran y qué penalizan los examinadores (según los testimonios)

**Lo que penalizan**
- **Dudar o bajar el ritmo.** Ahí arrancan las preguntas o cambian de tema: "a la primera que te vean dudando, empiezan con las preguntas… te pueden complicar" (Pl. L93). Ver también Pl. L94.
- **Incoherencias**: "se agarran de las incoherencias para hacerte pisar el palito". El alumno aconseja no "decir mucho biri biri" si no estás seguro (Pl. L119).
- **Listas o definiciones incompletas.** Insisten hasta que aparece el elemento que falta (Pl. L54, L119; WA t9).
- **Irse del tema**: el MVP fue considerado "no era del tema" (Pl. L106).
- **Errores conceptuales concretos**, como ubicar la adaptación en la daily (Pl. L86).
- **Respuestas vagas** con docentes que piden precisión: "quería respuestas súper puntuales" (WA t9). Massano va directo a preguntas sin dejar exponer (Pl. L29, L54).
- **Falta de relación entre conceptos.** Meles "busca que relaciones todos los conceptos" (Pl. L101). Piden relacionar el tema con SQA (Pl. L36, L124), con los niveles de testing (WA t6) y con el despliegue (Pl. L54).

**Lo que valoran**
- Hablar mucho, con seguridad, y llevar la charla hacia temas propios. Encadenar con un tema relacionado preparado y "preguntar si podés seguir" (Pl. L86, L94, L108, L110).
- Citar bibliografía y autores (WA t6, Meles).
- Está bien pedir unos segundos para ordenar ideas (Pl. L14).
- Cortar al alumno suele indicar que sabe el tema, no que se equivocó: "si nota que te sabes un tema te corta" (Pl. L74). Ver también WA t2.

**Logística y notas**
- Duración: unos 40 min por alumno, con larga espera (Pl. L110); un caso de unos 20 min (Pl. L119).
- Notas reportadas: 10 (Pl. L14, L52), 9 (Pl. L119), 8 (Pl. L74, L94), 7 (Pl. L22) y "aprobé" (Pl. L47). No hay reportes de desaprobados: sesgo.

**Examinadores**
- Menciones tal como están escritas: Covaro 14, Massano 10, Meles 9, Micka/Mika/Mica 10 (¿misma docente? sin confirmar), Valeria/Vale 5, Salva 4, Coti 3, Marcos 2, Ceci 2, y otros con 1.
- Opiniones subjetivas y contradictorias: "EVITAR A COVARO" (Pl. L12) contra experiencias muy buenas con ella (Pl. L14, L94). Varios recomiendan a Meles (Pl. L110; WA t6).

## 7. Dudas abiertas

- **Pl. L15**: el tema dice Testing ágil, pero el relato es de auditoría y CMMI.
- **Pl. L32a**: no se sabe a qué bolilla pertenece; podría ser el relato de Pl. L33.
- **Fechas**: si la columna de fecha también está desfasada (como el código), las fechas de borde de cada bloque cambiarían. Por ejemplo, Pl. L4 diría 24/07/2024 en vez de 21/02/2024.
- **Bolillas que podrían ser la misma**: "Calidad de procesos" y "Aseguramiento de calidad de procesos y productos" se agruparon sin un código que lo confirme.

## 8. Actualización dic-2026 (L133-L164 y mesa del 02/12/2026)

- **Qué cambió**: de las 14 filas, 8 repiten testimonios de WhatsApp ya contados (WA t1-t7 y t9; ahora con fecha y docentes: 05/08/2026 y 22/07/2026) y **6 son coloquios nuevos**: Pl. L133, L134, L138, L159, L160, L164. **Ocurrencias únicas: ~94** (88 + 6). Pl. L159 se parece mucho a WA t6 (Meles + ayudante, CMMI, Nexus/LeSS) y podría ser el mismo coloquio contado dos veces. Las tablas de las secciones 0-2 ya incluyen estos coloquios y los 4 del 02/12/2026 (recalculado sumando sobre la base anterior; L159 se cuenta como coloquio aparte). Las listas de ejemplos de la tabla de §2 y las secciones 3, 4 y 6 no los incorporan.
- **Fechas nuevas**: 22/06/2026, 22/07/2026 y 05/08/2026 (esta última con 10 relatos, la mayor concentración de la planilla).
- **Nuevos coloquios (tema sorteado → repreguntas)**:
  - Pl. L133 (22/06/26, Ceci): Procesos definidos y empíricos → "cómo se aplica el plan de despliegue en ambos" (no supo), prácticas continuas, actividades de SCM. Nota: 7.
  - Pl. L134 (22/07/26): Lean/Kanban → marcos ligeros de Lean y Ágil (Kanban y Scrum), similitudes Scrum-Kanban, story points y Planning Poker, testing ágil y cuadrantes.
  - Pl. L138 (22/07/26, Valeria + ayudante): Testing ágil → User Stories y sus partes, story points, estimación vs métrica, **spike vs user story**, métricas tradicionales y cómo se estima en tradicional.
  - Pl. L159 (05/08/26, Meles + ayudante): Prácticas continuas → relación con niveles de testing (CI-integración, entrega-sistema, despliegue-aceptación), CMMI, capacidad (horas vs SP) y para qué sirve la velocidad, Nexus y LeSS.
  - Pl. L160 (05/08/26, Massano): Métricas ("¿qué se mide?") → SCM: actividades (auditorías, control de cambios) y ramas; relación prácticas continuas-SCM.
  - Pl. L164 (05/08/26, Massano): Testing ágil → valores y principios del manifiesto de testing ágil, cuadrantes, relación con prácticas continuas, criterios de aceptación dentro de la user story y su relación con las reglas de negocio.
- **Patrones que se refuerzan**: (1) prácticas continuas vuelve a aparecer como tema encadenado en 4 de los 6 (L133, L159, L160, L164) y SCM en 3 (L133, L160, y la relación con SCM); (2) **spikes**: aparecen en L138 (diferencia con user story), refuerzan lo ya visto en Pl. L86/L108; (3) **Nexus/LeSS**: por qué se escala y diferencias (L159); (4) **CMMI** como tema de arrastre desde prácticas continuas (L159, también en WA t6); (5) **story points / Planning Poker** y la diferencia estimación vs métrica (L134, L138); (6) en L164 se repregunta **criterios de aceptación ↔ reglas de negocio**, algo que no figuraba en los relatos anteriores.
- **Tribunal**: Massano (L160, L164) hace preguntas directas y puntuales; Meles (L159) valora que se citen autores de la bibliografía y suele arrastrar a CMMI; Covaro y Valeria siguen cortando cuando notan que el tema se sabe.
- **Bolillas con fecha nueva**: 10003 (05/08), 10004 (22/07), 10006 (22/06), 10007 (05/08), 10008 (05/08), 10010 (05/08), 10012 (05/08), 10015 (05/08), 10017 (22/07 y 05/08), 10018 (22/07), 10021 (05/08). Las fechas de WA se toman de la planilla.
- **Mesa del 02/12/2026** (4 coloquios; tema sorteado → repreguntas):
  - Pl. L165 (Mica Crespo y Ezequiel): Testing ágil → estrategias de caja negra y caja blanca, prácticas continuas. Nota: 9.
  - Pl. L168 (Mica y ayudante): Planificación de productos → release planning y niveles, backlog, INVEST/DoR/DoD, estimación tradicional vs ágil, elevator pitch.
  - Pl. L175 (Mica y ayudante): Nexus → backlog y granularidad, INVEST, SCM, configuración y actividades. Nota: 10.
  - Pl. L179 (Mica y ayudante): Lean/Kanban → el alumno encadenó SCM, SQA y testing; proceso definido, empírico y ciclo de vida.

## 9. Actualización 17/12/2026 (mesa del 16/12/2026 y un relato del 02/12/2026)

- **Qué se sumó**: 6 coloquios, agregados al final de la planilla (Pl. L180, L181, L182, L184, L185, L186). Los conteos de §0-2 ya los incluyen; los ejemplos de §2 y las secciones 3, 4 y 6 no.
- **Coloquios (tema sorteado → repreguntas)**:
  - Pl. L180 (02/12/26, Valeria): Componentes → triple restricción, riesgos con ejemplos reales, métricas y sus dominios, testing ágil. Nota: 6.
  - Pl. L181 (16/12/26, Covaro y ayudante): Testing ágil → cuadrantes, prácticas continuas, niveles de testing, dominios de métricas.
  - Pl. L182 (16/12/26, Coty y Valeria): Planificación de productos → US del MVP, estimación vs métrica, métricas tradicionales y lean/ágil.
  - Pl. L184 (16/12/26, Garnero y Crespo): Definidos vs empíricos → prácticas continuas, estimaciones.
  - Pl. L185 (16/12/26, Coty): Estimaciones → prácticas continuas y testing, SCM, SCM en tradicional vs ágil. Nota: 10.
  - Pl. L186 (16/12/26): Definidos vs empíricos → pilares del empirismo, PUD vs Scrum, ceremonias, auditorías, SCM, auditorías en ágil.
- **Patrones**: prácticas continuas fue repregunta en 3 de los 6 (L181, L184, L185); volvió a aparecer "estimación vs métrica" (L182) y el dominio de las métricas (L180, L181).
- **Preguntas nuevas o poco vistas** (según los alumnos, sin verificar): cómo priorizar riesgos con la misma exposición ("principio de Pareto", L180); ¿se mantienen en ágil los niveles de testing? (L181).
- **Códigos**: en L185 (10004) y L186 (10006) el código está en la misma línea que el tema.


## Preguntas FINAL (333)

### `Examenes/Final/Temas_sorteados_al_inscribirse_planilla.csv`
- [2024  coloquio · línea 3 (fila 24/07/2024) / 1] Tema sorteado: Filosofía Lean / Kanban (sin relato). — **U2.2, U2.6** — Filosofía Lean, Kanban
- [2024  coloquio · línea 4 (fila 21/02/2024) / 1] Tema sorteado: Procesos de Desarrollo y Ciclos de Vida (sin relato). — **U1.2** — Proceso definido, Proceso empírico, Ciclo de vida
- [2024  coloquio · línea 5 (fila 24/07/2024) / 1] Tema sorteado: Revisiones Técnicas del Software (el relato no detalla preguntas del tema). — **U4.5** — Revisiones técnicas
- [2024  coloquio · línea 5 (fila 24/07/2024) / 2] 2º tema Kanban: explicar el concepto, luego las políticas y un ejemplo. — **U2.6** — Kanban, Políticas explícitas (Kanban)
- [2024  coloquio · línea 5 (fila 24/07/2024) / 3] 3er tema a elección del alumno: SCM — ¿qué es un ítem de configuración?, ¿qué es una línea base? — **U3.1** — Ítem de configuración, Línea base
- [2024  coloquio · línea 6 (fila 24/07/2024) / 1] Tema sorteado: Métricas de software (sin relato). — **U2.1, U2.5, U2.6** — Métricas de software
- [2024  coloquio · línea 7 (fila 24/07/2024) / 1] Tema sorteado: Procesos definidos vs procesos empíricos (sin relato). — **U1.2** — Proceso definido, Proceso empírico
- [2024  coloquio · línea 8 (fila 24/07/2024) / 1] Tema sorteado: SCM — compatibilidad de la gestión de configuración con Agile. — **U3.1, U3.2** — Gestión de la configuración de software (SCM), SCM en ambientes ágiles
- [2024  coloquio · línea 8 (fila 24/07/2024) / 2] Testing: concepto, niveles de testing y ambientes. — **U4.4** — Testing de software, Niveles de testing, Ambientes de prueba
- [2024  coloquio · línea 8 (fila 24/07/2024) / 3] Kanban: concepto y funcionamiento de las actividades en el tablero. — **U2.6** — Kanban, Tablero Kanban
- [2024  coloquio · línea 9 (fila 07/08/2024) / 1] Tema sorteado: Filosofía Lean y Filosofía Ágil (lo cortaron a la mitad). — **U2.2** — Filosofía Lean, Manifiesto Ágil
- [2024  coloquio · línea 9 (fila 07/08/2024) / 2] Kanban: cómo funciona, por qué Lean lo usa, todas las políticas. — **U2.6, U2.2** — Kanban, Políticas explícitas (Kanban), Filosofía Lean
- [2024  coloquio · línea 9 (fila 07/08/2024) / 3] Ejemplos donde se apliquen adaptación, inspección y transparencia. — **U2.5, U1.2** — Pilares del empirismo (transparencia, inspección, adaptación)
- [2024  coloquio · línea 10 (fila 07/08/2024) / 1] Tema sorteado: Prácticas continuas (sin relato). — **U3.3, U3.4** — Prácticas continuas
- [2024  coloquio · línea 11 (fila 07/08/2024) / 1] Tema sorteado: Auditorías de Software (sin relato). — **U4.3** — Auditoría de software
- [2024  coloquio · línea 12 (fila 16/10) / 1] Tema sorteado: Testing en ambientes ágiles — ¿en el testing tradicional hay retroalimentación? — **U4.6** — Testing ágil vs tradicional
- [2024  coloquio · línea 12 (fila 16/10) / 2] SCM: objetivo, qué es un ítem de configuración y para qué sirve, qué es línea base, cuáles son las auditorías de SCM. — **U3.1** — Gestión de la configuración de software (SCM), Ítem de configuración, Línea base, Auditorías de configuración (física y funcional)
- [2024  coloquio · línea 12 (fila 16/10) / 3] ¿Qué es velocidad? ¿Qué es un burndown chart? — **U2.5** — Velocidad (Velocity), Burndown chart
- [2024  coloquio · línea 13 (fila 16/10) / 1] Tema sorteado: Componentes de un proyecto de software (lo cortaron a la mitad). — **U2.1** — Proyecto de software, Plan de proyecto
- [2024  coloquio · línea 13 (fila 16/10) / 2] Prácticas continuas: definir cada una y estrategias de despliegue. — **U3.3, U3.4** — Integración continua, Entrega continua, Despliegue continuo, Estrategias de despliegue
- [2024  coloquio · línea 13 (fila 16/10) / 3] Cómo se relacionan los pilares de Scrum (inspección, transparencia, adaptación) con las ceremonias. — **U2.5** — Pilares del empirismo (transparencia, inspección, adaptación), Eventos de Scrum
- [2024  coloquio · línea 14 (fila 27/11) / 1] Tema sorteado: Scrum — la profesora fue interrumpiendo con preguntas sobre Scrum ("nada complicado"). — **U2.5** — Scrum
- [2024  coloquio · línea 14 (fila 27/11) / 2] SCM ("SALE MUCHISIMO"): qué es (estudiar bien la definición), cuáles son las actividades. — **U3.1** — Gestión de la configuración de software (SCM), Actividades de SCM
- [2024  coloquio · línea 14 (fila 27/11) / 3] Testing: el cambio de enfoque al hacer testing en ambientes ágiles. — **U4.6, U4.4** — Testing de software, Testing ágil vs tradicional
- [2024  coloquio · línea 15 (fila 27/11) / 1] Tema sorteado (según planilla): Testing en ambientes ágiles. El relato dice que arrancó por auditoría. — **U4.6** — Testing ágil vs tradicional
- [2024  coloquio · línea 15 (fila 27/11) / 2] CMMI: qué es, para qué se usa, cómo está clasificado, diferencia entre por etapas y continuo. — **U4.2** — CMMI, Representación por etapas vs continua (CMMI)
- [2024  coloquio · línea 15 (fila 27/11) / 3] Métricas y ejemplos en auditorías. — **U4.3, U2.1** — Métricas de software, Auditoría de software
- [2024  coloquio · línea 15 (fila 27/11) / 4] Kanban y Lean: qué es, para qué sirve, prácticas, dibujar el tablero y relacionarlo con principios Lean, push vs pull, explicar WIP. — **U2.6, U2.2** — Kanban, Prácticas de Kanban, Tablero Kanban, Principios Lean, Sistema Pull vs Push, Límite de WIP
- [2024  coloquio · línea 16 (fila 4/12) / 1] Tema sorteado: Estimaciones — estimaciones tradicionales. — **U2.1, U2.4** — Estimaciones tradicionales
- [2024  coloquio · línea 16 (fila 4/12) / 2] Métricas: qué son y por qué las usamos, con ejemplos. — **U2.1** — Métricas de software
- [2024  coloquio · línea 16 (fila 4/12) / 3] SCM: línea base con ejemplo. — **U3.1** — Línea base
- [2024  coloquio · línea 16 (fila 4/12) / 4] Diferencias entre Kanban y Scrum (eventos, métricas, roles). — **U2.5, U2.6** — Scrum vs Kanban, Métricas de Kanban, Métricas ágiles
- [2024  coloquio · línea 17 (fila 4/12) / 1] Tema sorteado: Disciplinas de la IS — lo frenaron en las disciplinas de gestión. — **U1.1** — Disciplinas de la Ingeniería de Software
- [2024  coloquio · línea 17 (fila 4/12) / 2] Procesos empíricos y definidos ("todo"); cómo se aplica distinto el ciclo de vida iterativo incremental en tradicional y en empírico. — **U1.2** — Proceso definido, Proceso empírico, Ciclo de vida iterativo e incremental
- [2024  coloquio · línea 17 (fila 4/12) / 3] Lean y Kanban. — **U2.2, U2.6** — Filosofía Lean, Kanban
- [2024  coloquio · línea 18 (fila 4/12) / 1] 2º tema Lean (flojo, "me re preguntaron"): principios, relación con ágil, Kanban y relación Kanban-Scrum (roles y ceremonias). — **U2.2, U2.6, U2.5** — Principios Lean, Lean vs Ágil, Kanban, Scrum vs Kanban
- [2024  coloquio · línea 18 (fila 4/12) / 2] SCM: qué es, qué es una configuración, qué es un ítem de configuración, actividades, y si en ágil se pueden hacer todas las actividades. — **U3.1, U3.2** — Gestión de la configuración de software (SCM), Configuración de software, Ítem de configuración, Actividades de SCM, SCM en ambientes ágiles
- [2024  coloquio · línea 19 (fila 18/12) / 1] Tema sorteado: Testing de software en ambientes ágiles (sin relato). — **U4.6** — Testing ágil vs tradicional
- [2024  coloquio · línea 20 (fila 18/12) / 1] Tema sorteado: Calidad de procesos (sin relato). — **U4.1** — Aseguramiento de calidad de software (SQA)
- [2024  coloquio · línea 21 (fila 18/12) / 1] Tema sorteado: Componentes de un proyecto de software (sin relato). — **U2.1** — Proyecto de software
- [2024  coloquio · línea 22 (fila 18/12) / 1] Tema sorteado: Requerimientos ágiles — por qué existen; User Stories: definición, priorización, partes (tarjeta… lo cortaron en pruebas de aceptación). — **U2.3** — Requerimientos ágiles, User Story, 3C (Tarjeta, Conversación, Confirmación), Pruebas de aceptación
- [2024  coloquio · línea 22 (fila 18/12) / 2] Testing ágil: los cuadrantes; al dudar, "hablá todo lo que sepas de testing ágil". — **U4.6** — Cuadrantes del testing ágil
- [2024  coloquio · línea 22 (fila 18/12) / 3] Prácticas continuas: las 3 y técnicas de despliegue continuo. — **U3.3, U3.4** — Integración continua, Entrega continua, Despliegue continuo, Estrategias de despliegue
- [2024  coloquio · línea 23 (fila 18/12) / 1] Tema sorteado: Testing de software (sin relato). — **U4.4** — Testing de software
- [2024  coloquio · línea 24 (fila 18/12) / 1] Tema sorteado: Planificación de productos en ambientes lean-ágiles (sin relato). — **U2.7** — MVP (Producto Mínimo Viable)
- [2024  coloquio · línea 25 (fila 18/12) / 1] Tema sorteado: SCM (todo con preguntas) — auditorías en SCM, qué herramienta usa la auditoría funcional (rta: matriz), qué es una configuración, qué es una línea base, qué elementos puede tener, quién marca la línea base. — **U3.1, U3.2** — Auditorías de configuración (física y funcional), Matriz de trazabilidad, Configuración de software, Línea base
- [2024  coloquio · línea 25 (fila 18/12) / 2] Diferencias Scrum vs Kanban; métricas de Kanban (solo nombrarlas); qué es la velocidad y en qué se mide. — **U2.5, U2.6** — Scrum vs Kanban, Métricas de Kanban, Velocidad (Velocity)
- [2024  coloquio · línea 25 (fila 18/12) / 3] Qué es Definition of Ready y qué es Definition of Done. — **U2.3, U2.5** — Definition of Ready, Definition of Done
- [2024  coloquio · línea 26 (fila 18/12) / 1] Tema sorteado: Revisiones técnicas (solo preguntas, no la dejó desarrollar) — diferencia auditoría vs revisiones, tipos de revisiones, ¿hace énfasis en verificación o validación?, ejemplo de validación. — **U4.5** — Revisión técnica vs auditoría, Revisiones técnicas, Verificación vs validación
- [2024  coloquio · línea 26 (fila 18/12) / 2] SCM: qué es línea base, actividades de SCM, configuración. — **U3.1** — Línea base, Actividades de SCM, Configuración de software
- [2024  coloquio · línea 26 (fila 18/12) / 3] Prácticas continuas: las 3 y una estrategia de deploy. — **U3.3, U3.4** — Prácticas continuas, Estrategias de despliegue
- [2024  coloquio · línea 27 (fila 18/12) / 1] Tema sorteado: Estimaciones — qué estimamos, diferencia entre lo estimado y lo real. — **U2.1, U2.4** — Estimación de software
- [2024  coloquio · línea 27 (fila 18/12) / 2] Métricas: cuáles son las básicas, relación con las estimaciones, dominios de las métricas, ejemplo de métrica de proceso. — **U2.1** — Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Métrica vs estimación, Dominios de métricas (proceso, producto, proyecto)
- [2024  coloquio · línea 27 (fila 18/12) / 3] SCM: qué es, objetivo, qué es línea base. — **U3.1** — Gestión de la configuración de software (SCM), Línea base
- [2024  coloquio · línea 28 (fila 18/12) / 1] Tema sorteado: Planificación de productos — la cortó en la introducción: qué es MVP y diferencia con el producto mínimo comercializable. — **U2.7** — MVP (Producto Mínimo Viable), MMP (Producto Mínimo Comercializable)
- [2024  coloquio · línea 28 (fila 18/12) / 2] Kanban: qué es, para qué se usa, métricas; cómo se llama la primera columna del tablero (el alumno respondió "product backlog"). — **U2.6** — Kanban, Métricas de Kanban, Tablero Kanban
- [2025  coloquio · línea 29 (fila 5/2) / 1] Tema sorteado: Métricas (preguntas directas) — definición, métricas en tradicional y en ágil y en qué se mide cada una; story points. — **U2.1, U2.5, U2.6** — Métricas de software, Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Métricas ágiles, Story Points
- [2025  coloquio · línea 29 (fila 5/2) / 2] Prácticas continuas: las 3; métricas en un ambiente de integración continua (defectos) y quién las detecta. — **U3.3** — Prácticas continuas, Integración continua
- [2025  coloquio · línea 29 (fila 5/2) / 3] Revisiones técnicas: proceso de inspección con roles y etapas; qué roles no puede ocupar la misma persona (autor e inspector). — **U4.5** — Inspección
- [2025  coloquio · línea 30 (fila 5/2) / 1] Tema sorteado: Procesos definidos vs empíricos — ventaja y desventaja de cada uno. — **U1.2** — Proceso definido, Proceso empírico
- [2025  coloquio · línea 30 (fila 5/2) / 2] Estimaciones: qué son, qué se estima, diferencia entre métrica y estimación. — **U2.1, U2.4** — Estimación de software, Métrica vs estimación
- [2025  coloquio · línea 30 (fila 5/2) / 3] Prácticas continuas; estrategias de deployment y definir una. — **U3.3, U3.4** — Prácticas continuas, Estrategias de despliegue
- [2025  coloquio · línea 31 (fila 5/2) / 1] Todo Scrum, Nexus y LeSS. — **U2.5** — Scrum, Nexus, LeSS
- [2025  coloquio · línea 31 (fila 5/2) / 2] SCM: qué es una configuración, qué es una línea base, las 4 actividades, objetivo de SCM. — **U3.1** — Configuración de software, Línea base, Actividades de SCM, Gestión de la configuración de software (SCM)
- [2025  coloquio · línea 32 (fila 5/2) / 1] "caract principios y cortó". Nexus: ceremonias y métricas de Nexus → métricas ágiles: velocidad, capacidad, RTF. — **U2.5** — Nexus, Métricas ágiles, Velocidad (Velocity), Capacidad, Running Tested Features (RTF)
- [2025  coloquio · línea 32 (fila 5/2) / 1] Tema sorteado: Testing — qué es, para qué sirve, artefactos del testing, tipos de testing. — **U4.4** — Testing de software, Artefactos de testing, Tipos de testing
- [2025  coloquio · línea 32 (fila 5/2) / 2] Kanban: métricas, qué es, graficar un tablero. — **U2.6** — Métricas de Kanban, Kanban, Tablero Kanban
- [2025  coloquio · línea 32 (fila 5/2) / 3] Plan de proyecto: qué es, para qué sirve, sus actividades. — **U2.1** — Plan de proyecto
- [2025  coloquio · línea 33 (fila 5/2) / 1] Tema sorteado: Filosofía Lean y Filosofía Ágil (sin relato; ver CSV-L32a). — **U2.2** — Filosofía Lean, Manifiesto Ágil
- [2025  coloquio · línea 34 (fila 19/02) / 1] Tema sorteado: Filosofía Lean y Ágil — principios agile y lean. — **U2.2** — Principios del Manifiesto Ágil, Principios Lean
- [2025  coloquio · línea 34 (fila 19/02) / 2] MVP. — **U2.7** — MVP (Producto Mínimo Viable)
- [2025  coloquio · línea 34 (fila 19/02) / 3] Auditorías. — **U4.3** — Auditoría de software
- [2025  coloquio · línea 35 (fila 19/02) / 1] Tema sorteado: Requerimientos en ambientes ágiles (sin relato). — **U2.3** — Requerimientos ágiles
- [2025  coloquio · línea 36 (fila 19/02/2025) / 1] Tema sorteado: Testing (no la dejó hablar) — qué es, cómo y cuándo se aplica; relacionarlo con aseguramiento de calidad. — **U4.4** — Testing de software, Aseguramiento de calidad de software (SQA)
- [2025  coloquio · línea 36 (fila 19/02/2025) / 2] Revisiones técnicas: ejemplos de cuándo, dónde y cómo se aplican. — **U4.5** — Revisiones técnicas
- [2025  coloquio · línea 36 (fila 19/02/2025) / 3] Qué es ciclo de vida y diferencia con proceso; qué es proyecto y su ciclo de vida. — **U1.2, U1.3** — Ciclo de vida, Proceso vs ciclo de vida, Proyecto de software
- [2025  coloquio · línea 37 (fila 5/3) / 1] Tema sorteado: SCM — qué es, qué problemas soluciona, integridad del producto; la cortaron: qué es una configuración, qué es una línea base. — **U3.1, U3.2** — Gestión de la configuración de software (SCM), Integridad del producto, Configuración de software, Línea base
- [2025  coloquio · línea 37 (fila 5/3) / 2] Métricas: qué métrica podría haber en SCM (dijo esfuerzo por auditoría de configuración); los tres dominios; formular esa métrica para proceso y proyecto; métricas básicas tradicionales y cuáles son de producto. — **U2.1** — Dominios de métricas (proceso, producto, proyecto), Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos)
- [2025  coloquio · línea 37 (fila 5/3) / 3] Prácticas continuas (la cortaron en entrega continua). — **U3.3** — Prácticas continuas, Entrega continua
- [2025  coloquio · línea 41 (fila 05/03/2025) / 1] Tema sorteado: Testing de software (sin relato). — **U4.4** — Testing de software
- [2025  coloquio · línea 42 (fila 05/03) / 1] Tema sorteado: Procesos definidos y empíricos (lo desarrolló). — **U1.2** — Proceso definido, Proceso empírico
- [2025  coloquio · línea 42 (fila 05/03) / 2] Diferencia entre procesos y ciclos de vida; tipos de ciclos de vida; cómo se aplica el iterativo e incremental en los procesos empíricos. — **U1.2** — Proceso vs ciclo de vida, Ciclo de vida, Ciclo de vida iterativo e incremental
- [2025  coloquio · línea 42 (fila 05/03) / 3] Scrum: roles, eventos, concepto de timebox con la duración de cada ceremonia. — **U2.5** — Roles / responsabilidades de Scrum, Eventos de Scrum, Timebox
- [2025  coloquio · línea 42 (fila 05/03) / 4] Kanban: relación con Lean y prácticas. — **U2.6, U2.2** — Kanban, Prácticas de Kanban, Filosofía Lean
- [2025  coloquio · línea 43 (fila 23/04/25) / 1] Tema sorteado: SCM — qué es la configuración de software, línea base, diferencia entre auditorías funcionales y físicas. — **U3.1, U3.2** — Configuración de software, Línea base, Auditorías de configuración (física y funcional)
- [2025  coloquio · línea 43 (fila 23/04/25) / 2] Diferencia entre validación y verificación. — **U4.5, U4.1** — Verificación vs validación
- [2025  coloquio · línea 43 (fila 23/04/25) / 3] Desarrollar Kanban: definición y todas las prácticas. — **U2.6** — Kanban, Prácticas de Kanban
- [2025  coloquio · línea 43 (fila 23/04/25) / 4] Desarrollar prácticas continuas. — **U3.3** — Prácticas continuas
- [2025  coloquio · línea 44 (fila 23/07/25) / 1] Tema sorteado: Nexus — qué es, para qué sirve, por qué escalamos, artefactos, ceremonias, similitudes y diferencias con Scrum, NIT e incremento integrado; ¿conocés otro framework? LeSS: ceremonias y artefactos. — **U2.5** — Nexus, Escalamiento de Scrum, Nexus Integration Team, Incremento integrado, LeSS
- [2025  coloquio · línea 44 (fila 23/07/25) / 2] User stories: qué son, para qué sirven, story points, modelo INVEST. — **U2.3, U2.4** — User Story, Story Points, Modelo INVEST
- [2025  coloquio · línea 44 (fila 23/07/25) / 3] Kanban: qué es, para qué sirve, en qué hace foco, WIP, relación con Lean, diferencias y similitudes con Scrum. — **U2.6, U2.2** — Kanban, Límite de WIP, Filosofía Lean, Scrum vs Kanban
- [2025  coloquio · línea 45 (fila 23/07/25) / 1] Tema sorteado: Testing ágil — comparación con tradicional, manifiesto y prácticas (la cortaron a la mitad). — **U4.6** — Testing ágil vs tradicional, Valores y principios del testing ágil
- [2025  coloquio · línea 45 (fila 23/07/25) / 2] Qué es el Manifiesto Ágil y mencionar los principios del agilismo. — **U2.2** — Manifiesto Ágil, Principios del Manifiesto Ágil
- [2025  coloquio · línea 45 (fila 23/07/25) / 3] ¿Qué es una spike? — **U2.3** — Spike
- [2025  coloquio · línea 45 (fila 23/07/25) / 4] Prácticas continuas. — **U3.3** — Prácticas continuas
- [2025  coloquio · línea 46 (fila 23/07/25) / 1] Tema sorteado: Métricas — qué es, para qué sirve, dominios, métricas básicas de proyecto, métricas ágiles y en Lean. — **U2.1, U2.5, U2.6** — Métricas de software, Dominios de métricas (proceso, producto, proyecto), Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Métricas ágiles, Métricas de Kanban
- [2025  coloquio · línea 46 (fila 23/07/25) / 2] Qué es Scrum, los eventos y qué es Nexus. — **U2.5** — Scrum, Eventos de Scrum, Nexus
- [2025  coloquio · línea 46 (fila 23/07/25) / 3] Prácticas continuas. — **U3.3** — Prácticas continuas
- [2025  coloquio · línea 47 (fila 23/07/25) / 1] Tema sorteado: Filosofía Lean y Ágil — qué es agile, principios de Lean (dijo dos y la cortaron). — **U2.2** — Manifiesto Ágil, Principios Lean
- [2025  coloquio · línea 47 (fila 23/07/25) / 2] Kanban: qué son las políticas (hacerlas explícitas; ejemplos WIP y DoD), visualización del trabajo. — **U2.6** — Kanban, Políticas explícitas (Kanban), Límite de WIP, Definition of Done
- [2025  coloquio · línea 47 (fila 23/07/25) / 3] Métricas: qué son, sus dimensiones (dominios), ejemplo de cada una. — **U2.1** — Métricas de software, Dominios de métricas (proceso, producto, proyecto)
- [2025  coloquio · línea 47 (fila 23/07/25) / 4] Prácticas continuas (la cortaron en Continuous Integration). — **U3.3** — Prácticas continuas, Integración continua
- [2025  coloquio · línea 52 (fila 06/08/25) / 1] Tema sorteado: Nexus — responsabilidades, artefactos y ceremonias de Scrum; por qué escalamos; qué es Nexus y cambios respecto de Scrum. — **U2.5** — Scrum, Escalamiento de Scrum, Nexus
- [2025  coloquio · línea 52 (fila 06/08/25) / 2] Auditorías: qué son, beneficios, tipos. — **U4.3** — Auditoría de software, Tipos de auditoría
- [2025  coloquio · línea 52 (fila 06/08/25) / 3] Comparar con revisiones técnicas; ¿los hallazgos que encuentra cada una son lo mismo? — **U4.5, U4.3** — Revisión técnica vs auditoría, Hallazgos de auditoría
- [2025  coloquio · línea 53 (fila 07/08/25) / 1] Tema sorteado: Estimaciones — qué son, para qué estimamos, diferencias tradicionales vs ágiles, planning poker y story points. — **U2.1, U2.4** — Estimación de software, Estimaciones tradicionales, Estimaciones ágiles, Planning Poker, Story Points
- [2025  coloquio · línea 53 (fila 07/08/25) / 2] Relacionar estimaciones con métricas: qué son, dominios y ejemplos, métricas básicas. — **U2.1** — Métrica vs estimación, Dominios de métricas (proceso, producto, proyecto), Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos)
- [2025  coloquio · línea 53 (fila 07/08/25) / 3] Prácticas continuas y a qué disciplina corresponden. — **U3.3** — Prácticas continuas
- [2025  coloquio · línea 53 (fila 07/08/25) / 4] SCM: definición y para qué sirve. — **U3.1** — Gestión de la configuración de software (SCM)
- [2025  coloquio · línea 54 (fila 06/08/2025) / 1] Tema sorteado: Prácticas continuas — explicar las 3; con qué disciplina de la IS se relacionan (dijo SCM) y cómo se relacionan con el despliegue (poner el producto en un ambiente dev/testing/prod). — **U3.3, U3.4** — Integración continua, Entrega continua, Despliegue continuo
- [2025  coloquio · línea 54 (fila 06/08/2025) / 2] Cuadrantes de testing ágil; diferencia testing ágil vs tradicional (respondió con el manifiesto/principios). — **U4.6** — Cuadrantes del testing ágil, Testing ágil vs tradicional
- [2025  coloquio · línea 54 (fila 06/08/2025) / 3] SCM: qué es, para qué sirve; la profesora esperaba "mantener la integridad de los ítems". — **U3.1** — Gestión de la configuración de software (SCM), Integridad del producto
- [2025  coloquio · línea 55 (fila 1/10) / 1] Tema sorteado: SCM — actividades, línea base, quién puede formar parte del comité de control de cambios. — **U3.1, U3.2** — Actividades de SCM, Línea base, Comité de Control de Cambios
- [2025  coloquio · línea 55 (fila 1/10) / 2] Scrum; equipos para escalar Scrum (Nexus): qué ceremonias y qué parte del equipo comparten y cuáles son diferentes. — **U2.5** — Scrum, Nexus, Escalamiento de Scrum
- [2025  coloquio · línea 55 (fila 1/10) / 3] Auditorías y revisiones técnicas: qué es cada una, actividades, roles, diferencias. — **U4.3, U4.5** — Auditoría de software, Revisiones técnicas, Revisión técnica vs auditoría
- [2025  coloquio · línea 56 (fila 3/12) / 1] Tema sorteado (parte Lean): relacionar principios ágiles con principios Lean; puntualmente "diferir compromisos". — **U2.2, U2.6** — Principios del Manifiesto Ágil, Principios Lean, Diferir compromisos
- [2025  coloquio · línea 56 (fila 3/12) / 2] Tema sorteado (parte Kanban): qué significa el límite de WIP y si el backlog también debe limitarse; métricas de Kanban. — **U2.2, U2.6** — Límite de WIP, Métricas de Kanban
- [2025  coloquio · línea 56 (fila 3/12) / 3] Prácticas continuas. — **U3.3** — Prácticas continuas
- [2025  coloquio · línea 57 (fila 3/12) / 1] Tema sorteado: Requerimientos ágiles y US (lo dejaron hablar y lo ayudaron con preguntas). — **U2.3** — Requerimientos ágiles, User Story
- [2025  coloquio · línea 57 (fila 3/12) / 2] Testing: tipos, TDD y el tema en general. — **U4.4, U4.6** — Tipos de testing, TDD (Test-Driven Development)
- [2025  coloquio · línea 57 (fila 3/12) / 3] Kanban. — **U2.6** — Kanban
- [2025  coloquio · línea 59 (fila 3/12) / 1] Tema sorteado: Planificación de productos — MVP, hipótesis que abarca, cómo se prepara un MVP, dinosaurio carpaccio. — **U2.7** — MVP (Producto Mínimo Viable), Hipótesis de valor (MVP), Dinosaurio Carpaccio
- [2025  coloquio · línea 59 (fila 3/12) / 2] Continuó por iniciativa propia con historias de usuario: composición, tipo de requerimiento, tipos de requerimientos, INVEST, diferencia con épica, spike y tema. — **U2.3** — User Story, Modelo INVEST, Épica, Spike, Tema (Theme)
- [2025  coloquio · línea 59 (fila 3/12) / 3] Auditorías: qué son, tipos y diferencia con revisiones técnicas. — **U4.3, U4.5** — Auditoría de software, Tipos de auditoría, Revisión técnica vs auditoría
- [2025  coloquio · línea 60 (fila 17/12) / 1] Tema sorteado: Calidad de procesos (el relato no detalla preguntas del tema). — **U4.1** — Aseguramiento de calidad de software (SQA)
- [2025  coloquio · línea 60 (fila 17/12) / 2] Diferencias entre Filosofía Ágil y Lean. — **U2.2** — Lean vs Ágil
- [2025  coloquio · línea 60 (fila 17/12) / 3] Línea base, configuración, ítems de configuración. — **U3.1** — Línea base, Configuración de software, Ítem de configuración
- [2025  coloquio · línea 61 (fila 17/12) / 1] Tema sorteado: Lean/Kanban — para qué se usa Kanban; métricas de Kanban y cuál se parece más a la velocidad de Scrum. — **U2.2, U2.6** — Kanban, Métricas de Kanban, Velocidad (Velocity)
- [2025  coloquio · línea 61 (fila 17/12) / 2] Testing: cómo se visualiza y aplica en el tablero Kanban y quiénes lo hacen; pilares del testing ágil. — **U4.6, U2.6** — Tablero Kanban, Valores y principios del testing ágil
- [2025  coloquio · línea 62 (fila 17/12) / 1] Tema sorteado: Auditorías — qué son, para qué sirven, diferencia con revisiones técnicas, tipos. — **U4.3** — Auditoría de software, Revisión técnica vs auditoría, Tipos de auditoría
- [2025  coloquio · línea 62 (fila 17/12) / 2] Métricas de auditorías; cómo se hacen las auditorías en ambientes ágiles. — **U4.3, U2.1** — Métricas de software, Auditorías en ambientes ágiles
- [2025  coloquio · línea 62 (fila 17/12) / 3] Qué métricas se usan en Scrum. — **U2.5** — Métricas ágiles
- [2025  coloquio · línea 63 (fila 17/12) / 1] Tema sorteado: Planificación de productos ágiles — MVP (qué es, características, hipótesis), dinosaurio carpaccio para explicar MMF, MVF, etc. — **U2.7** — MVP (Producto Mínimo Viable), Hipótesis de valor (MVP), Dinosaurio Carpaccio, MMF (Característica Mínima Comercializable)
- [2025  coloquio · línea 63 (fila 17/12) / 2] Para qué sirve el product backlog en el manifiesto ágil. — **U2.7, U2.2** — Product Backlog
- [2025  coloquio · línea 63 (fila 17/12) / 3] Métricas de Kanban. — **U2.6** — Métricas de Kanban
- [2025  coloquio · línea 63 (fila 17/12) / 4] SCM: qué es ítem de configuración, qué es línea base, cómo se aplica SCM en ágil. — **U3.1, U3.2** — Ítem de configuración, Línea base, SCM en ambientes ágiles
- [2025  coloquio · línea 64 (fila 17/12) / 1] Tema sorteado: Nexus — ceremonias y roles; qué métricas aplicaría en Nexus; el RTF ¿por equipo o por producto? — **U2.5** — Nexus, Métricas ágiles, Running Tested Features (RTF)
- [2025  coloquio · línea 64 (fila 17/12) / 2] Hablar de todo SCM directamente (lo cortaron). — **U3.1** — Gestión de la configuración de software (SCM)
- [2025  coloquio · línea 65 (fila 17.12) / 1] Tema sorteado: Testing en ambientes ágiles ("no profundizaron muchísimo"). — **U4.6** — Testing ágil vs tradicional
- [2025  coloquio · línea 65 (fila 17.12) / 2] Requerimientos ágiles: US, spikes, DoD, DoR. — **U2.3** — User Story, Spike, Definition of Done, Definition of Ready
- [2025  coloquio · línea 65 (fila 17.12) / 3] Métricas tradicionales y ágiles. — **U2.1, U2.5** — Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Métricas ágiles
- [2025  coloquio · línea 68 (fila 17/12) / 1] Tema sorteado: Testing ágil — definición de testing, testing ágil vs tradicional, principios ágiles (ahí lo cortó). — **U4.6** — Testing de software, Testing ágil vs tradicional, Valores y principios del testing ágil
- [2025  coloquio · línea 68 (fila 17/12) / 2] SCM: definición, actividades, línea base, auditorías de SCM. — **U3.1** — Gestión de la configuración de software (SCM), Actividades de SCM, Línea base, Auditorías de configuración (física y funcional)
- [2025  coloquio · línea 68 (fila 17/12) / 3] Métricas: definición, dominios, ejemplos de métricas tradicionales. — **U2.1** — Métricas de software, Dominios de métricas (proceso, producto, proyecto), Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos)
- [2025  coloquio · línea 71 (fila 17/12) / 1] Tema sorteado: Testing — definición, niveles de testing, diferencia ágil vs tradicional, diferencia testing ad hoc vs sistemático. — **U4.4** — Testing de software, Niveles de testing, Testing ágil vs tradicional, Testing ad hoc vs sistemático
- [2025  coloquio · línea 71 (fila 17/12) / 2] CMMI: qué es y cómo se representa (etapas y continuo). — **U4.2** — CMMI, Representación por etapas vs continua (CMMI)
- [2025  coloquio · línea 71 (fila 17/12) / 3] Diferencia entre estimación y métrica. — **U2.1** — Métrica vs estimación
- [2025  coloquio · línea 72 (fila 17/12) / 1] Tema sorteado: Métricas (sin detalle). — **U2.1, U2.5, U2.6** — Métricas de software
- [2025  coloquio · línea 72 (fila 17/12) / 2] Entregas continuas; el alumno lo relacionó con los niveles de testing. — **U3.3, U4.4** — Entrega continua, Niveles de testing
- [2025  coloquio · línea 72 (fila 17/12) / 3] Todo SCM: qué es, actividades, diferencia de las actividades en ágil y en definidos. — **U3.1, U3.2** — Gestión de la configuración de software (SCM), Actividades de SCM, SCM en ambientes ágiles
- [2025  coloquio · línea 74 (fila 17/12) / 1] Tema sorteado: Testing ágil — definición, ágil vs tradicional, principios (lo cortó), cuadrantes (lo volvió a cortar). — **U4.6** — Testing de software, Testing ágil vs tradicional, Valores y principios del testing ágil, Cuadrantes del testing ágil
- [2025  coloquio · línea 74 (fila 17/12) / 2] Definition of Done y Definition of Ready, criterio INVEST y qué significa cada letra. — **U2.3** — Definition of Done, Definition of Ready, Modelo INVEST
- [2025  coloquio · línea 74 (fila 17/12) / 3] Kanban: qué es, diferencia con Scrum, métricas de Kanban. — **U2.6** — Kanban, Scrum vs Kanban, Métricas de Kanban
- [2025  coloquio · línea 75 (fila 17/12) / 1] Tema sorteado: Filosofía Lean y Ágil — diferencias y similitudes entre ambas. — **U2.2** — Lean vs Ágil
- [2025  coloquio · línea 75 (fila 17/12) / 2] Qué es ciclo de vida, cuáles conocía y cómo se relaciona con procesos empíricos y definidos. — **U1.2** — Ciclo de vida, Proceso definido, Proceso empírico
- [2025  coloquio · línea 75 (fila 17/12) / 3] Nexus: qué es, roles, eventos, artefactos; qué ciclo de vida usa (iterativo incremental). — **U2.5** — Nexus, Ciclo de vida iterativo e incremental
- [2026  coloquio · línea 81 (fila 04/02/2026) / 1] Tema sorteado: Testing — qué es un caso de prueba, ciclos de prueba, diferencia entre error y defecto. — **U4.4** — Caso de prueba, Ciclo de prueba, Error vs defecto
- [2026  coloquio · línea 81 (fila 04/02/2026) / 2] SCM: qué es, qué tipo de disciplina es dentro de la IS, cómo se aplica en ágil (explicó prácticas continuas), qué es una línea base. — **U3.1, U3.2** — Gestión de la configuración de software (SCM), SCM en ambientes ágiles, Línea base
- [2026  coloquio · línea 81 (fila 04/02/2026) / 3] Diferencia entre Lean y Ágil. — **U2.2** — Lean vs Ágil
- [2026  coloquio · línea 81 (fila 04/02/2026) / 4] Diferencia entre Scrum y Kanban. — **U2.5, U2.6** — Scrum vs Kanban
- [2026  coloquio · línea 82 (fila 04/02/26) / 1] Tema sorteado: Auditorías — qué es, tipos, diferencia con revisión técnica; en qué nivel (proceso, proyecto, producto) está cada auditoría (el alumno no está seguro de su respuesta). — **U4.3** — Auditoría de software, Tipos de auditoría, Revisión técnica vs auditoría
- [2026  coloquio · línea 82 (fila 04/02/26) / 2] Métricas. — **U2.1** — Métricas de software
- [2026  coloquio · línea 82 (fila 04/02/26) / 3] Testing (niveles). — **U4.4** — Niveles de testing
- [2026  coloquio · línea 82 (fila 04/02/26) / 4] Prácticas continuas. — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 86 (fila 04/02/2026) / 1] Tema sorteado: Componentes de un proyecto — proyecto y características, administración de proyectos (metas, complejidades), triple restricción en tradicional vs ágil; diferencia entre proyectos con tiempo fijo y con alcance fijo. — **U2.1** — Proyecto de software, Administración de proyectos, Triple restricción
- [2026  coloquio · línea 86 (fila 04/02/2026) / 2] Scrum: qué es, pilares; ¿en qué evento se aplica la adaptación? (dijo daily = mal, corrigió a sprint review); product backlog y qué se usa en él. — **U2.5** — Scrum, Pilares del empirismo (transparencia, inspección, adaptación), Eventos de Scrum, Product Backlog
- [2026  coloquio · línea 86 (fila 04/02/2026) / 3] Requerimientos ágiles: qué principios ágiles se relacionan; INVEST (al decir "estimable" preguntaron por spikes); time box. — **U2.3** — Principios del Manifiesto Ágil, Modelo INVEST, Spike, Timebox
- [2026  coloquio · línea 93 (fila 04/02/2026) / 1] Tema sorteado: Métricas — concepto; cómo se aplican las métricas de Scrum (velocidad). — **U2.1, U2.5, U2.6** — Métricas de software, Métricas ágiles, Velocidad (Velocity)
- [2026  coloquio · línea 93 (fila 04/02/2026) / 2] Todo lo que sepa de gestión de riesgos en la planificación de proyectos: concepto, exposición al riesgo, actitudes ante los riesgos. — **U2.1** — Gestión de riesgos, Exposición al riesgo
- [2026  coloquio · línea 93 (fila 04/02/2026) / 3] DoR y DoD; modelo INVEST. — **U2.3** — Definition of Ready, Definition of Done, Modelo INVEST
- [2026  coloquio · línea 94 (fila 18/02/2026) / 1] Tema sorteado: Prácticas continuas (lo dejaron desarrollar) — definición, CI, entrega y despliegue continuos, estrategias Canary y Blue-Green, relación con testing ágil. — **U3.3, U3.4** — Integración continua, Entrega continua, Despliegue continuo, Canary deployment, Blue-Green deployment
- [2026  coloquio · línea 94 (fila 18/02/2026) / 2] Ofreció profundizar testing: definición, testing tradicional vs ágil (le cambiaron de tema antes de los cuadrantes). — **U4.6** — Testing de software, Testing ágil vs tradicional
- [2026  coloquio · línea 94 (fila 18/02/2026) / 3] Requerimientos ágiles: US, spikes, temas; ¿una spike puede entrar en un sprint? (respondió que no, "tiene 0 story points" — respuesta del alumno, no verificada); DoR, INVEST (nombrar), DoD. — **U2.3** — User Story, Spike, Tema (Theme), Definition of Ready, Modelo INVEST, Definition of Done
- [2026  coloquio · línea 94 (fila 18/02/2026) / 4] Lean: objetivo y principios; enganchó con Kanban: definición y prácticas. — **U2.2, U2.6** — Filosofía Lean, Principios Lean, Kanban, Prácticas de Kanban
- [2026  coloquio · línea 101 (fila 18/02/26) / 1] Tema sorteado: Scrum — definición, relación con Lean y el empirismo, pilares, equipo Scrum; preguntas sobre el TimeBox. — **U2.5** — Scrum, Pilares del empirismo (transparencia, inspección, adaptación), Roles / responsabilidades de Scrum, Timebox
- [2026  coloquio · línea 101 (fila 18/02/26) / 2] Diferencias entre Scrum y Kanban (definir Kanban y comparar). — **U2.5, U2.6** — Scrum vs Kanban, Kanban
- [2026  coloquio · línea 101 (fila 18/02/26) / 3] SCM: definición, línea base y configuración de software; preguntas prácticas sobre línea base. — **U3.1** — Gestión de la configuración de software (SCM), Línea base, Configuración de software
- [2026  coloquio · línea 101 (fila 18/02/26) / 4] Diferencias del testing en ambientes tradicionales y ágiles; niveles del testing. — **U4.6, U4.4** — Testing ágil vs tradicional, Niveles de testing
- [2026  coloquio · línea 105 (fila 18/02/2026) / 1] Tema sorteado: Auditorías (lo dejaron desarrollar completo). — **U4.3** — Auditoría de software
- [2026  coloquio · línea 105 (fila 18/02/2026) / 2] Requerimientos ágiles: empezar por los principios del manifiesto (1, 2, 4, 6, 11); qué es una US, niveles de abstracción, INVEST, DoR, DoD, definición de PB. — **U2.3, U2.2** — Principios del Manifiesto Ágil, User Story, Modelo INVEST, Definition of Ready, Definition of Done, Product Backlog
- [2026  coloquio · línea 105 (fila 18/02/2026) / 3] Desarrollar Scrum; qué es el timeboxing (esperaba "práctica que deja el tiempo fijo"). — **U2.5** — Scrum, Timebox
- [2026  coloquio · línea 106 (fila 18/02/2026) / 1] Tema sorteado: Planificación de productos — empezó por MVP y la docente dijo que "no era del tema": buscaba niveles de planificación, sobre todo planificación del release; entradas y salidas de un sprint. — **U2.7** — Niveles de planificación, Planificación del release, Entradas y salidas del sprint
- [2026  coloquio · línea 106 (fila 18/02/2026) / 2] Testing: tradicional vs ágil, niveles de testing, tipos de severidad. — **U4.4, U4.6** — Testing ágil vs tradicional, Niveles de testing, Severidad y prioridad de defectos
- [2026  coloquio · línea 106 (fila 18/02/2026) / 3] Las 6 prácticas de Kanban; ¿el WIP aplica a todas las columnas del tablero? (sí). — **U2.6** — Prácticas de Kanban, Límite de WIP
- [2026  coloquio · línea 107 (fila 18/02/2026) / 1] Tema sorteado: Proceso de desarrollo y ciclos de vida — procesos definidos y empíricos; ¿qué extrapola el proceso definido? (según el alumno, "la experiencia"); ciclos de vida. — **U1.2** — Proceso definido, Proceso empírico, Ciclo de vida
- [2026  coloquio · línea 107 (fila 18/02/2026) / 2] Filosofía ágil: valores del manifiesto. — **U2.2** — Valores del Manifiesto Ágil
- [2026  coloquio · línea 107 (fila 18/02/2026) / 3] Principios (ágiles) de los requerimientos ágiles. — **U2.3** — Requerimientos ágiles, Principios del Manifiesto Ágil
- [2026  coloquio · línea 108 (fila 18/02/2026) / 1] Tema sorteado: Estimaciones — "todo sobre estimaciones"; el alumno lo relacionó con planificación de proyectos. — **U2.1, U2.4** — Estimación de software, Plan de proyecto
- [2026  coloquio · línea 108 (fila 18/02/2026) / 2] Métricas (todo). — **U2.1** — Métricas de software
- [2026  coloquio · línea 108 (fila 18/02/2026) / 3] Prácticas continuas. — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 109 (fila 18/02/2026) / 1] Tema sorteado: Testing ágil — contexto y concepto de testing, testing ágil: valores, principios, prácticas (cortó), cuadrantes. — **U4.6** — Testing de software, Valores y principios del testing ágil
- [2026  coloquio · línea 109 (fila 18/02/2026) / 2] Prácticas continuas y si están relacionadas con el testing. — **U3.3, U4.6** — Prácticas continuas
- [2026  coloquio · línea 110 / 1] Tema sorteado: Procesos empíricos y definidos; el alumno lo estiró con ciclo de vida. — **U1.2** — Proceso definido, Proceso empírico, Ciclo de vida
- [2026  coloquio · línea 110 / 2] Diferencias entre las 3 P (proceso, producto y proyecto). — **U1.3** — Las 3 P (proceso, proyecto, producto)
- [2026  coloquio · línea 110 / 3] Testing: concepto, casos de prueba, cuadrantes ágiles. — **U4.4, U4.6** — Testing de software, Caso de prueba, Cuadrantes del testing ágil
- [2026  coloquio · línea 110 / 4] Qué es timebox, si los eventos de Scrum son timebox, duración de cada evento. — **U2.5** — Timebox, Eventos de Scrum
- [2026  coloquio · línea 110 / 5] CMMI (el alumno sabía poco). — **U4.2** — CMMI
- [2026  coloquio · línea 119 (fila 04/03/2026) / 1] Tema sorteado: SCM (exposición libre) — definición y propósito (integridad), conceptos (ítem, línea base), actividades (incl. auditorías), SCM en ágil y relación con testing ágil. — **U3.1, U3.2** — Gestión de la configuración de software (SCM), Integridad del producto, Ítem de configuración, Línea base, Actividades de SCM, Auditorías de configuración (física y funcional), SCM en ambientes ágiles
- [2026  coloquio · línea 119 (fila 04/03/2026) / 2] Todo lo que sepa de métricas: definición, dominios, por enfoque (tradicional, ágil, Kanban). No la dejaron avanzar hasta nombrar "calendario" entre las métricas básicas tradicionales. — **U2.1, U2.5, U2.6** — Métricas de software, Dominios de métricas (proceso, producto, proyecto), Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Métricas ágiles, Métricas de Kanban
- [2026  coloquio · línea 124 (fila 04/03/2026) / 1] Tema sorteado: Aseguramiento de calidad de procesos y productos — de entrada: diferencia entre aseguramiento de calidad y control de calidad. — **U4.1** — Aseguramiento de calidad de software (SQA), Control de calidad
- [2026  coloquio · línea 124 (fila 04/03/2026) / 2] Lean: ¿cuáles son los roles en Lean? (no hay roles definidos). — **U2.2** — Filosofía Lean
- [2026  coloquio · línea 124 (fila 04/03/2026) / 3] Qué es una línea base y cómo se relaciona con aseguramiento de calidad. — **U3.1, U4.1** — Línea base, Aseguramiento de calidad de software (SQA)
- [2026  coloquio · línea 125 (fila 04/03/2026) / 1] Tema sorteado: Métricas — sobre todo métricas tradicionales y de Kanban. — **U2.1, U2.5, U2.6** — Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Métricas de Kanban
- [2026  coloquio · línea 125 (fila 04/03/2026) / 2] SCM: para qué sirve, actividades (en especial informes de estado), auditorías (en especial las de SCM). — **U3.1** — Gestión de la configuración de software (SCM), Actividades de SCM, Informe de estado de la configuración, Auditorías de configuración (física y funcional)
- [2026  coloquio · línea 126 (fila 04/03/2026) / 1] Tema sorteado: Nexus — qué agrega respecto de Scrum; diferencia entre el PO de Scrum y el de Nexus (respuesta: ninguna). — **U2.5** — Nexus, Product Owner
- [2026  coloquio · línea 126 (fila 04/03/2026) / 2] DoR y DoD; el alumno lo relacionó con INVEST. — **U2.3** — Definition of Ready, Definition of Done, Modelo INVEST
- [2026  coloquio · línea 126 (fila 04/03/2026) / 3] SCM (ayudante): qué es una configuración, qué es una línea base, qué actividad permite cambiar una línea base, qué motivaría un cambio en una línea base (cambio en los requerimientos). — **U3.1** — Configuración de software, Línea base, Control de cambios, Comité de Control de Cambios
- [2026  coloquio · línea 128 (fila 10/06/2026) / 1] Tema sorteado: Métricas — conceptos, para qué sirven, qué se tiene en cuenta al medir (costo de la medición, precisión, no medir a las personas), dominios (pidieron un ejemplo de cada uno); métricas ágiles (velocidad). — **U2.1, U2.5, U2.6** — Métricas de software, Dominios de métricas (proceso, producto, proyecto), Métricas ágiles, Velocidad (Velocity)
- [2026  coloquio · línea 128 (fila 10/06/2026) / 2] Actividades principales de SCM (lo cortaron en identificación de ítems). — **U3.1** — Actividades de SCM
- [2026  coloquio · línea 128 (fila 10/06/2026) / 3] Para qué sirven las prácticas continuas; las 3. — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 133 (fila 22/06/2026) / 1] Tema sorteado: Procesos definidos y empíricos — solo pudo dar la definición y lo cortaron. Nota: 7. — **U1.2** — Proceso definido, Proceso empírico
- [2026  coloquio · línea 133 (fila 22/06/2026) / 2] Cómo se aplica el plan de despliegue en procesos definidos y en empíricos (no supo responder). — **U3.4, U1.2** — Estrategias de despliegue, Proceso definido, Proceso empírico
- [2026  coloquio · línea 133 (fila 22/06/2026) / 3] Prácticas continuas (derivado de la pregunta anterior). — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 133 (fila 22/06/2026) / 4] Actividades de SCM. — **U3.1** — Actividades de SCM
- [2026  coloquio · línea 134 (fila 22/07/2026) / 1] Tema sorteado: Filosofía Lean y Kanban — primero preguntaron cuáles son los marcos ligeros de las filosofías Lean y Ágil; el alumno describió Kanban y Scrum (prácticas, principios, pilares del empirismo, valores). — **U2.6, U2.2, U2.5** — Lean, Kanban, Scrum, Pilares del empirismo
- [2026  coloquio · línea 134 (fila 22/07/2026) / 2] Similitudes entre Scrum y Kanban. — **U2.5, U2.6** — Scrum, Kanban
- [2026  coloquio · línea 134 (fila 22/07/2026) / 3] Qué son los story points; estimación ágil con Planning Poker (qué se considera: complejidad, incertidumbre, esfuerzo). — **U2.4** — Story Points, Planning Poker
- [2026  coloquio · línea 134 (fila 22/07/2026) / 4] De qué se trata el testing ágil y el cuadrante ágil (el que contiene todos los tipos de pruebas). — **U4.6** — Testing ágil, Cuadrantes del testing ágil
- [2026  coloquio · línea 138 (fila 22/07/2026) / 1] Tema sorteado: Testing ágil — lo dejaron desarrollar hasta los cuadrantes de testing ágil, donde lo frenaron. — **U4.6** — Testing ágil, Cuadrantes del testing ágil
- [2026  coloquio · línea 138 (fila 22/07/2026) / 2] User Stories y sus partes (cada componente en detalle); ampliar sobre story points: qué son y cómo se estiman. — **U2.3, U2.4** — User Story, Story Points
- [2026  coloquio · línea 138 (fila 22/07/2026) / 3] Diferencia entre estimación y métrica. — **U2.1** — Métrica vs estimación
- [2026  coloquio · línea 138 (fila 22/07/2026) / 4] Diferencia entre un spike y una user story. — **U2.3** — Spikes, User Story
- [2026  coloquio · línea 138 (fila 22/07/2026) / 5] Métricas en ambientes tradicionales (solo mencionarlas) y cómo se estima en ese tipo de entornos. — **U2.1** — Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Estimación de software
- [2026  coloquio · línea 159 (fila 05/08/2026) / 1] Tema sorteado: Prácticas continuas — las 3 principales, relación con SCM y mejora continua, citando autores de la bibliografía; lo pararon antes de las estrategias de despliegue. — **U3.3, U3.4** — Integración continua, Entrega continua, Despliegue continuo
- [2026  coloquio · línea 159 (fila 05/08/2026) / 2] Relación de las prácticas continuas con el testing: CI con nivel de integración, entrega continua con sistema, despliegue continuo con aceptación. — **U3.3, U4.4** — Prácticas continuas, Niveles de testing
- [2026  coloquio · línea 159 (fila 05/08/2026) / 3] CMMI: definirlo, qué es, para qué sirve. — **U4.2** — CMMI
- [2026  coloquio · línea 159 (fila 05/08/2026) / 4] Cómo se estima la capacidad (horas en equipos poco maduros, story points en más experimentados) y para qué sirve la velocidad (aproximar la capacidad de los próximos sprints). — **U2.5, U2.4** — Capacidad, Velocidad (Velocity)
- [2026  coloquio · línea 159 (fila 05/08/2026) / 5] Nexus y LeSS: por qué se escala, diferencias entre ambos y con Scrum. — **U2.5** — Nexus, LeSS
- [2026  coloquio · línea 160 (fila 05/08/2026) / 1] Tema sorteado: Métricas — "¿Qué se mide?"; el alumno expandió con énfasis en dominios y métricas en ágil. — **U2.1, U2.5** — Métricas de software, Dominios de métricas (proceso, producto, proyecto), Métricas ágiles
- [2026  coloquio · línea 160 (fila 05/08/2026) / 2] SCM: explicar las actividades (foco en auditorías y control de cambios) y ramas. — **U3.1** — Actividades de SCM, Auditorías de SCM, Rama
- [2026  coloquio · línea 160 (fila 05/08/2026) / 3] Qué relación hay entre las prácticas continuas y SCM (SCM en ágil tiene como base las prácticas continuas). — **U3.3, U3.2** — Prácticas continuas, SCM en ambientes ágiles
- [2026  coloquio · línea 164 (fila 05/08/2026) / 1] Tema sorteado: Testing ágil — valores y principios del manifiesto de testing ágil, y cuadrantes. — **U4.6** — Testing ágil, Cuadrantes del testing ágil
- [2026  coloquio · línea 164 (fila 05/08/2026) / 2] Relación del testing ágil con las prácticas continuas y otra pregunta sobre prácticas continuas. — **U3.3, U4.6** — Prácticas continuas, Testing ágil
- [2026  coloquio · línea 164 (fila 05/08/2026) / 3] En qué parte de la user story están los criterios de aceptación y cómo se relacionan con las reglas de negocio. — **U2.3** — Criterios de aceptación, User Story
- [2026  coloquio · línea 165 (fila 02/12/2026) / 1] Tema sorteado: Testing en ambientes ágiles (lo expuso como tema sorteado). Nota: 9. — **U4.6** — Testing ágil
- [2026  coloquio · línea 165 (fila 02/12/2026) / 2] Estrategias de testing: caja negra y caja blanca; cada método de caja negra (valor límite, partición de equivalencias, adivinanza de efectos, exploratorias). — **U4.4** — Caja negra, Caja blanca, Análisis de valores límite, Partición de equivalencias, Pruebas exploratorias
- [2026  coloquio · línea 165 (fila 02/12/2026) / 3] Cuáles son las prácticas continuas y para qué sirven. — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 168 (fila 02/12/2026) / 1] Tema sorteado: Planificación de productos: MVP, características, hipótesis, cómo se construye, diferencias con MMP y MMF, dinosaurio ágil. — **U2.7** — MVP (Producto Mínimo Viable), MMP (Producto Mínimo Comercializable), MMF
- [2026  coloquio · línea 168 (fila 02/12/2026) / 2] Planificación de release y niveles de planificación; product backlog. — **U2.7, U2.4** — Planificación de release, Product Backlog
- [2026  coloquio · línea 168 (fila 02/12/2026) / 3] User stories: modelo INVEST, DoR y DoD. — **U2.3** — INVEST, DoR, DoD, User Story
- [2026  coloquio · línea 168 (fila 02/12/2026) / 4] Estimaciones: tradicional y en qué se diferencia de la ágil. — **U2.1, U2.4** — Estimaciones tradicionales, Estimaciones ágiles
- [2026  coloquio · línea 168 (fila 02/12/2026) / 5] Qué es un elevator pitch. — **U2.7** — Elevator pitch
- [2026  coloquio · línea 175 (fila 02/12/2026) / 1] Tema sorteado: Frameworks para escalar Scrum: por qué se escala (citó a Brooks), Nexus, qué agrega, cambios en eventos y artefactos. Nota: 10. — **U2.5** — Nexus
- [2026  coloquio · línea 175 (fila 02/12/2026) / 2] Requerimientos ágiles: product backlog y por qué tiene granularidad. — **U2.3** — Product Backlog
- [2026  coloquio · línea 175 (fila 02/12/2026) / 3] INVEST: qué significa cada letra, con un ejemplo. — **U2.3** — INVEST
- [2026  coloquio · línea 175 (fila 02/12/2026) / 4] Qué es SCM, qué es una configuración y cuáles son las actividades de SCM. — **U3.1** — Gestión de la configuración de software (SCM), Configuración, Actividades de SCM
- [2026  coloquio · línea 179 (fila 02/12/2026) / 1] Tema sorteado: Filosofía Lean / Kanban: qué es, desperdicios, principios Lean vinculados con ágil, qué es Kanban. — **U2.2, U2.6** — Lean, Kanban
- [2026  coloquio · línea 179 (fila 02/12/2026) / 2] El alumno relacionó Lean con SCM (todas las actividades), aseguramiento de calidad y testing. — **U3.1, U4.1, U4.4** — Actividades de SCM
- [2026  coloquio · línea 179 (fila 02/12/2026) / 3] Qué es un proceso definido, un proceso empírico y un ciclo de vida. — **U1.2** — Proceso definido, Proceso empírico, Ciclo de vida
- [2026  coloquio · línea 180 (fila 02/12/2026) / 1] Tema sorteado: Componentes de un proyecto de software; lo frenaron en la triple restricción. Nota: 6. — **U1.3, U2.1** — Triple restricción
- [2026  coloquio · línea 180 (fila 02/12/2026) / 2] Si se reduce el tiempo, cómo afecta a las otras restricciones (recortar alcance). — **U2.1** — Triple restricción
- [2026  coloquio · línea 180 (fila 02/12/2026) / 3] Gestión de riesgos del plan: todo, con ejemplos reales, y cómo priorizar con la misma exposición (principio de Pareto). — **U2.1** — Gestión de riesgos
- [2026  coloquio · línea 180 (fila 02/12/2026) / 4] Métricas y control del plan; métricas ágiles; dominios de métricas con un ejemplo de cada uno. — **U2.1, U2.5** — Métricas
- [2026  coloquio · línea 180 (fila 02/12/2026) / 5] Testing ágil: diferencia con el tradicional, valores, principios y cuadrantes. — **U4.6** — Testing ágil
- [2026  coloquio · línea 181 (fila 16/12/2026) / 1] Tema sorteado: Testing en ambientes ágiles, directo con preguntas: cuadrantes y diferencias con el testing tradicional. — **U4.6** — Testing ágil
- [2026  coloquio · línea 181 (fila 16/12/2026) / 2] Prácticas continuas. — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 181 (fila 16/12/2026) / 3] Niveles de testing: ¿se mantienen en ágil? — **U4.4, U4.6** — Niveles de testing
- [2026  coloquio · línea 181 (fila 16/12/2026) / 4] Dominios de las métricas (producto, proyecto, proceso): objetivo y un ejemplo de cada uno. — **U2.1** — Métricas
- [2026  coloquio · línea 182 (fila 16/12/2026) / 1] Tema sorteado: Planificación en ambientes ágiles; qué user story del MVP priorizamos. — **U2.7** — MVP
- [2026  coloquio · línea 182 (fila 16/12/2026) / 2] Qué es una user story. — **U2.3** — User Story
- [2026  coloquio · línea 182 (fila 16/12/2026) / 3] Qué es una estimación; diferencia entre estimación y métrica. — **U2.1** — Estimación, Métricas
- [2026  coloquio · línea 182 (fila 16/12/2026) / 4] Métricas tradicionales y métricas de Lean y Ágil. — **U2.1, U2.5, U2.6** — Métricas
- [2026  coloquio · línea 184 (fila 16/12/2026) / 1] Tema sorteado: Procesos definidos y empíricos; lo dejaron desarrollar. — **U1.2** — Proceso definido, Proceso empírico
- [2026  coloquio · línea 184 (fila 16/12/2026) / 2] Las tres prácticas continuas. — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 184 (fila 16/12/2026) / 3] Estimaciones: enfoque tradicional y ágil. — **U2.1, U2.4** — Estimaciones tradicionales, Estimaciones ágiles
- [2026  coloquio · línea 185 (fila 16/12/2026) / 1] Tema sorteado: Estimaciones de software (qué es, para qué se estima, riesgos, errores comunes, métodos). Nota: 10. — **U2.1, U2.4** — Estimación
- [2026  coloquio · línea 185 (fila 16/12/2026) / 2] Qué son las prácticas continuas, cuáles son los tres niveles y su relación con el testing. — **U3.3** — Prácticas continuas
- [2026  coloquio · línea 185 (fila 16/12/2026) / 3] Con qué disciplina se relacionan las prácticas continuas, por qué SCM y qué es SCM. — **U3.1, U3.3** — Gestión de la configuración de software (SCM)
- [2026  coloquio · línea 185 (fila 16/12/2026) / 4] ¿SCM se aplica igual en tradicional y en ágil? — **U3.2** — Gestión de la configuración de software (SCM)
- [2026  coloquio · línea 186 (fila 16/12/2026) / 1] Tema sorteado: Procesos definidos vs empíricos: proceso, proceso de software y pilares del empirismo. — **U1.2** — Proceso definido, Proceso empírico
- [2026  coloquio · línea 186 (fila 16/12/2026) / 2] PUD y Scrum: cómo funciona la iteración en cada uno. — **U1.2** — Ciclo de vida
- [2026  coloquio · línea 186 (fila 16/12/2026) / 3] Explicar cada ceremonia de Scrum. — **U2.5** — Scrum
- [2026  coloquio · línea 186 (fila 16/12/2026) / 4] Auditorías: qué tipos conoce. — **U4.3** — Auditoría
- [2026  coloquio · línea 186 (fila 16/12/2026) / 5] Qué otra actividad se relaciona con las auditorías (SCM) y si son compatibles con ágil. — **U3.1, U3.2** — Gestión de la configuración de software (SCM)

### `Examenes/Final/Testimonios_finales_whatsapp.txt`
- [2026  coloquio · testimonio 1 (líneas 1-8) / 1] Tema sorteado: Componentes de un proyecto — procesos, relación de "las cuatro P", proyecto, características y cada punto del plan de proyecto; pidió profundizar en métricas. — **U2.1** — Las 3 P (proceso, proyecto, producto), Proyecto de software, Plan de proyecto, Métricas de software
- [2026  coloquio · testimonio 1 (líneas 1-8) / 2] ¿En Agile existe el plan? Diferencias con tradicional. — **U2.1, U2.7** — Plan de proyecto
- [2026  coloquio · testimonio 1 (líneas 1-8) / 3] Kanban: cómo funciona, políticas de calidad. — **U2.6** — Kanban, Políticas explícitas (Kanban)
- [2026  coloquio · testimonio 1 (líneas 1-8) / 4] Definición de US, DoD, DoR y modelo INVEST definiendo cada letra. — **U2.3** — User Story, Definition of Done, Definition of Ready, Modelo INVEST
- [2026  coloquio · testimonio 2 (líneas 11-16) / 1] Tema sorteado: Pensamiento ágil y lean — directamente principios de Lean (dijo los 7+1 desperdicios y lo cortaron). — **U2.2** — Principios Lean, Desperdicios (Lean)
- [2026  coloquio · testimonio 2 (líneas 11-16) / 2] Kanban: qué es, tablero, tareas, concepto pull vs push. — **U2.6** — Kanban, Tablero Kanban, Sistema Pull vs Push
- [2026  coloquio · testimonio 2 (líneas 11-16) / 3] US: las 3C (lo cortaron en conversación). — **U2.3** — User Story, 3C (Tarjeta, Conversación, Confirmación)
- [2026  coloquio · testimonio 2 (líneas 11-16) / 4] Diferencia entre métrica y estimación; cómo se estima en ágil; qué se usa para estimar en ágil (story points). — **U2.1, U2.4** — Métrica vs estimación, Estimaciones ágiles, Story Points
- [2026  coloquio · testimonio 3 (línea 19) / 1] Tema sorteado: Testing — definición, error vs defecto, severidad y prioridad, niveles de prueba, casos de prueba, caja negra (lo cortaron). — **U4.4** — Testing de software, Error vs defecto, Severidad y prioridad de defectos, Niveles de testing, Caso de prueba, Testing de caja negra
- [2026  coloquio · testimonio 3 (línea 19) / 2] Qué son las revisiones técnicas (definición, tipos, proceso) y qué son las auditorías (definición, tipos). — **U4.5, U4.3** — Revisiones técnicas, Auditoría de software, Tipos de auditoría
- [2026  coloquio · testimonio 3 (línea 19) / 3] SCM: definición, ítem de configuración; qué es una configuración y qué es una línea base. — **U3.1** — Gestión de la configuración de software (SCM), Ítem de configuración, Configuración de software, Línea base
- [2026  coloquio · testimonio 4 (líneas 22-24) / 1] Tema sorteado: Aseguramiento de calidad de proceso y producto — definición de calidad, principios, auditorías (física, funcional, de proceso; V&V; roles, proceso, hallazgos, seguimiento) y revisiones técnicas (definición, tipos, proceso). — **U4.1** — Aseguramiento de calidad de software (SQA), Tipos de auditoría, Verificación vs validación, Hallazgos de auditoría, Revisiones técnicas
- [2026  coloquio · testimonio 4 (líneas 22-24) / 2] CMMI: continuo y por niveles; modelo de evaluación de procesos. — **U4.2** — CMMI, Representación por etapas vs continua (CMMI)
- [2026  coloquio · testimonio 4 (líneas 22-24) / 3] Testing: definición, error vs defecto, severidad y prioridad, diferencias ágil vs tradicional, cuadrantes. — **U4.4, U4.6** — Testing de software, Error vs defecto, Severidad y prioridad de defectos, Testing ágil vs tradicional, Cuadrantes del testing ágil
- [2026  coloquio · testimonio 4 (líneas 22-24) / 4] SCM: definición, integridad, ítem de configuración; nombró rama, variante, versión, línea base — le preguntaron por rama y línea base; actividades. — **U3.1** — Gestión de la configuración de software (SCM), Integridad del producto, Ítem de configuración, Rama (Branch), Línea base, Actividades de SCM
- [2026  coloquio · testimonio 5 (línea 27) / 1] Tema sorteado: Revisiones técnicas — objetivo y diferencias con testing. — **U4.5** — Revisiones técnicas
- [2026  coloquio · testimonio 5 (línea 27) / 2] Testing tradicional vs ágil; cuadrantes del testing ágil; si el testing se hiciera en Scrum, ¿en qué evento sería? (sprint review). — **U4.6** — Testing ágil vs tradicional, Cuadrantes del testing ágil, Sprint Review
- [2026  coloquio · testimonio 5 (línea 27) / 3] Eventos de Scrum con duraciones; por qué hacía énfasis en las duraciones → concepto de timebox. — **U2.5** — Eventos de Scrum, Timebox
- [2026  coloquio · testimonio 6 (líneas 30-32) / 1] Tema sorteado: Prácticas continuas — no hubo preguntas del tema; pidió relacionarlo con los niveles de testing. — **U3.3, U3.4** — Prácticas continuas, Niveles de testing
- [2026  coloquio · testimonio 6 (líneas 30-32) / 2] CMMI: definición, qué es, para qué sirve, diferencia etapas vs continua. — **U4.2** — CMMI, Representación por etapas vs continua (CMMI)
- [2026  coloquio · testimonio 6 (líneas 30-32) / 3] Nexus y LeSS (ayudante): diferencias entre ambos y con Scrum, por qué se escala Scrum, qué cambia. — **U2.5** — Nexus, LeSS, Escalamiento de Scrum
- [2026  coloquio · testimonio 6 (líneas 30-32) / 4] Un poco de estimaciones y métricas. — **U2.1, U2.4** — Estimación de software, Métricas de software
- [2026  coloquio · testimonio 7 (líneas 35-38) / 1] Tema sorteado: Componentes de un proyecto — todos los componentes; en el plan de proyecto lo cortaron al llegar a estimación. — **U2.1** — Proyecto de software, Plan de proyecto
- [2026  coloquio · testimonio 7 (líneas 35-38) / 2] Scrum: qué es, ceremonias; Nexus: qué agrega a Scrum, si hay roles nuevos y ceremonias nuevas. — **U2.5** — Scrum, Eventos de Scrum, Nexus
- [2026  coloquio · testimonio 7 (líneas 35-38) / 3] Prácticas continuas (CI, continuous delivery, continuous deployment) y a qué disciplina pertenecen. — **U3.3** — Integración continua, Entrega continua, Despliegue continuo
- [  coloquio · testimonio 8 (líneas 42-48) / 1] Tema sorteado: Procesos empíricos vs definidos; diferencia con ciclo de vida. — **U1.2** — Proceso definido, Proceso empírico, Proceso vs ciclo de vida
- [  coloquio · testimonio 8 (líneas 42-48) / 2] Relación proceso-producto-proyecto. — **U1.3** — Las 3 P (proceso, proyecto, producto)
- [  coloquio · testimonio 8 (líneas 42-48) / 3] Componentes del plan de proyecto. — **U2.1** — Plan de proyecto
- [  coloquio · testimonio 8 (líneas 42-48) / 4] Qué son métricas, dominios de métricas; qué es velocidad y contra qué se mide (capacidad). — **U2.1, U2.5** — Métricas de software, Dominios de métricas (proceso, producto, proyecto), Velocidad (Velocity), Capacidad
- [2026  coloquio · testimonio 9 (línea 51) / 1] Tema sorteado: Estimaciones — qué son, tradicional y ágil (lo cortaron al pasar a métricas). — **U2.1, U2.4** — Estimación de software, Estimaciones tradicionales, Estimaciones ágiles
- [2026  coloquio · testimonio 9 (línea 51) / 2] ¿Qué tiene un plan de proyecto? (hicieron mucho énfasis en monitoreo y control, que le faltó). — **U2.1** — Plan de proyecto, Monitoreo y control
- [2026  coloquio · testimonio 9 (línea 51) / 3] Qué es un ciclo de vida, diferencia con proceso; diferencia entre PUD y Scrum si ambos son iterativos e incrementales (dijo definido vs empírico; "faltaba algo respecto a las actividades"). — **U1.2** — Ciclo de vida, Proceso vs ciclo de vida, Proceso Unificado (PUD), Ciclo de vida iterativo e incremental
- [2026  coloquio · testimonio 9 (línea 51) / 4] Las métricas, ¿contra qué se miden? (contra estimaciones; quizá también contra el plan de proyecto). — **U2.1** — Métrica vs estimación
- [2026  coloquio · testimonio 9 (línea 51) / 5] Nexus. — **U2.5** — Nexus
- [  coloquio · testimonio 11 (línea 59) / 1] Tema sorteado: Testing ágil — antes de empezar: diferencias entre testing ágil y tradicional. — **U4.6** — Testing ágil vs tradicional
- [  coloquio · testimonio 11 (línea 59) / 2] Qué es gestión de configuración; qué etapa de SCM no es compatible con el enfoque ágil; qué tiene el informe de estado. — **U3.1, U3.2** — Gestión de la configuración de software (SCM), SCM en ambientes ágiles, Informe de estado de la configuración
- [  coloquio · testimonio 11 (línea 59) / 3] Diferencia métrica vs estimación; diferencia estimaciones ágiles vs tradicionales. — **U2.1, U2.4** — Métrica vs estimación, Estimaciones ágiles, Estimaciones tradicionales

### `Examenes/Final/Temas_que_mas_salen_en_el_final.pdf`
- [  coloquio · p. 1 / ítem 1] ¿Qué es SCM? ¿Qué es un ítem de configuración? Ejemplos de CIs que no sean código; ¿un mail donde el cliente aprueba una línea base puede ser un ítem de configuración? — **U3.1** — Gestión de la configuración de software (SCM), Ítem de configuración
- [  coloquio · p. 1 / ítem 2] ¿Qué es una línea base? ¿Cómo y quién la aprueba? ¿Se puede modificar? ¿Es lo mismo que una versión? ¿Qué motiva un cambio en una línea base? — **U3.1** — Línea base, Comité de Control de Cambios, Versión
- [  coloquio · p. 1 / ítem 3] ¿Cuáles son las 4 actividades de SCM? Repositorio (estructura, trazabilidad), rama, configuración de software. — **U3.1** — Actividades de SCM, Repositorio, Rama (Branch), Configuración de software
- [  coloquio · p. 1 / ítem 4] ¿Cómo se adaptan las actividades de SCM en un entorno ágil? Auditorías en SCM: funcional y física. — **U3.2, U3.1** — SCM en ambientes ágiles, Auditorías de configuración (física y funcional)
- [  coloquio · p. 1 / ítem 5] Métricas: qué es una métrica, costo/beneficio, "no medir a las personas"; 3 dominios con ejemplos y fórmulas; tradicionales (tamaño, esfuerzo, calendario, defectos); ágiles (velocidad, burndown/burnup) y de Kanban (lead time, cycle time, WIP, throughput, CFD). — **U2.1, U2.5, U2.6** — Métricas de software, Dominios de métricas (proceso, producto, proyecto), Métricas básicas tradicionales (tamaño, esfuerzo, calendario, defectos), Métricas ágiles, Métricas de Kanban
- [  coloquio · p. 1-2 / ítem 6] Estimaciones: diferencia entre estimar, medir y planificar; secuencia tradicional tamaño→esfuerzo→calendario→costo; story points (Fibonacci), planning poker y sesgo de anclaje. — **U2.1, U2.4** — Métrica vs estimación, Estimaciones tradicionales, Story Points, Planning Poker
- [  coloquio · p. 2 / ítem 7] Testing tradicional: definición, objetivos, artefactos; niveles; caja negra vs caja blanca; sistemático vs ad hoc. — **U4.4** — Testing de software, Niveles de testing, Testing de caja negra, Testing ad hoc vs sistemático
- [  coloquio · p. 2 / ítem 8] Testing ágil: cuadrantes (marcado como pregunta "trampa" frecuente de Covaro), pirámide de automatización, valores y principios, TDD/BDD/ATDD (¿TDD es técnica de testing o de desarrollo?), diferencias con el tradicional. — **U4.6** — Cuadrantes del testing ágil, Pirámide de automatización, Valores y principios del testing ágil, TDD (Test-Driven Development), Testing ágil vs tradicional
- [  coloquio · p. 2 / ítem 9] Prácticas continuas: CI, entrega continua, despliegue continuo; build vs deploy; entrega vs despliegue continuo; Blue/Green y Canary; relación con niveles de testing. — **U3.3, U3.4** — Integración continua, Entrega continua, Despliegue continuo, Build vs deploy, Blue-Green deployment, Canary deployment
- [  coloquio · p. 2-3 / ítem 10] Kanban: definición, principios, dibujo del tablero, WIP y push→pull, métricas, Scrum vs Kanban, Scrumban; 7 principios de Lean; relación Lean vs Manifiesto Ágil. — **U2.6, U2.2** — Kanban, Tablero Kanban, Límite de WIP, Sistema Pull vs Push, Métricas de Kanban, Scrum vs Kanban, Principios Lean, Lean vs Ágil
- [  coloquio · p. 3 / ítem 11] Scrum: pilares y su reflejo en cada ceremonia; roles, eventos, artefactos; timebox y duraciones; DoR vs DoD. — **U2.5** — Pilares del empirismo (transparencia, inspección, adaptación), Roles / responsabilidades de Scrum, Eventos de Scrum, Artefactos de Scrum, Timebox, Definition of Ready, Definition of Done
- [  coloquio · p. 3 / ítem 12] User Stories: definición y 3C; criterios vs pruebas de aceptación; INVEST; épicas, temas, historias y spikes. — **U2.3** — User Story, 3C (Tarjeta, Conversación, Confirmación), Criterios de aceptación, Modelo INVEST, Épica, Tema (Theme), Spike
- [  coloquio · p. 3 / ítem 13] Proceso vs ciclo de vida; las 3 P; empíricos vs definidos; iteraciones en PUD vs Scrum; ¿se puede tener un ciclo en cascada dentro de un Sprint? — **U1.2, U1.3** — Proceso vs ciclo de vida, Las 3 P (proceso, proyecto, producto), Proceso definido, Proceso empírico, Proceso Unificado (PUD)
- [  coloquio · p. 3 / ítem 14] MVP, MMP, MMF; hipótesis del MVP; dinosaurio carpaccio; priorización del Product Backlog y release planning. — **U2.7** — MVP (Producto Mínimo Viable), MMP (Producto Mínimo Comercializable), MMF (Característica Mínima Comercializable), Hipótesis de valor (MVP), Dinosaurio Carpaccio, Product Backlog, Planificación del release
- [  coloquio · p. 3-4 / ítem 15] Calidad de producto vs proceso; verificación vs validación; revisiones técnicas vs auditorías; tipos de revisiones y checklists; tipos de auditoría; auditorías en ágil. — **U4.1, U4.3, U4.5** — Calidad de proceso vs calidad de producto, Verificación vs validación, Revisión técnica vs auditoría, Revisiones técnicas, Tipos de auditoría
- [  coloquio · p. 4 / ítem 16] Nexus: qué es, para qué y por qué se escala; ceremonias, NIT, incremento integrado; PO en Scrum vs en Nexus; LeSS y comparación con Nexus. — **U2.5** — Nexus, Nexus Integration Team, Incremento integrado, LeSS
- [  coloquio · p. 4 / ítem 17] Menor frecuencia: CMMI (etapas vs continua, áreas de proceso); componentes de un proyecto (plan, WBS, triple restricción); exposición y actitudes ante el riesgo; matriz de trazabilidad. — **U4.2, U2.1** — CMMI, Representación por etapas vs continua (CMMI), Plan de proyecto, Triple restricción, Gestión de riesgos, Matriz de trazabilidad
- [  coloquio · p. 15 / ítem 18] "¿Por qué en el modelo tradicional la estimación sigue una secuencia causal rígida?" — **U2.1** — Estimaciones tradicionales
- [  coloquio · p. 15 / ítem 19] "¿Cuál es la diferencia entre medir en horas/hombre vs story points?" — **U2.4** — Story Points
- [  coloquio · p. 15 / ítem 20] "¿Para qué sirve el Planning Poker y qué sesgo evita?" — **U2.4** — Planning Poker
- [  coloquio · p. 15 / ítem 21] "Diferencie Lead Time de Cycle Time en Kanban." — **U2.6** — Métricas de Kanban
- [  coloquio · p. 46-47 / ítem 22] Repreguntas típicas: "¿Diferencia exacta entre MVP y MMP?", "¿Qué pasa si en el MVP la hipótesis resulta falsa?", "¿Quién prioriza el Product Backlog?" — **U2.7** — MVP (Producto Mínimo Viable), MMP (Producto Mínimo Comercializable), Hipótesis de valor (MVP), Product Backlog

## Preguntas P1 (82)

### `Examenes/Parcial_1/2024_4K4_TemaB_DraftNBA/enunciado_y_resolucion_nota8.pdf`
- [2024 4K4 practico · p. 1 / ítem 1 (a,b)] Como PO definir el MVP del Draft NBA: listar las US (frase verbal) y explicar/justificar el alcance (18 p). Alumno 18/18. — **U2.7, U2.3** — MVP (Mínimo Producto Viable), User Story, Frase verbal
- [2024 4K4 practico · p. 1 / ítem 2a] Tarjeta completa de 1 US de "Enviar oferta a jugador" (frase verbal, descripción, criterios de aceptación, pruebas de usuario) con estimación en story points justificada por componente y relación con otras US (parte de 32 p). Alumno 31/32. — **U2.3, U2.4** — Tarjeta de User Story, Criterios de aceptación, Pruebas de usuario, Story points, Incertidumbre, Esfuerzo, Complejidad
- [2024 4K4 practico · p. 1 / ítem 2b] Indicar la US canónica por su frase verbal y justificar la elección. — **U2.4** — US canónica, Estimación relativa
- [2024 4K4 teorico · p. 1 / ítem 3a] ¿Proceso empírico o definido para este proyecto? Diferencia entre una iteración en un proceso empírico y en uno definido dentro de un ciclo de vida iterativo e incremental (10 p). Alumno 5/10 "Incompleto". — **U1.2** — Proceso empírico, Proceso definido, Ciclo de vida iterativo e incremental, Inspección y adaptación
- [2024 4K4 teorico · p. 1 / ítem 3b] En gestión tradicional, cómo ajustar las variables de la triple restricción según lo planteado por el presidente de la NBA (10 p). Alumno 10/10. — **U2.1** — Triple restricción, Alcance, Tiempo, Costo
- [2024 4K4 teorico · p. 1 / ítem 3c] Diferencia entre ciclo de vida del proyecto y ciclo de vida del producto aplicada al dominio (10 p). Alumno 10/10. — **U1.3** — Ciclo de vida del proyecto, Ciclo de vida del producto, Proyecto, Producto
- [2024 4K4 teorico · p. 1 / ítem 3d] ¿El MVP definido podría ser también el MMP? Justificar (10 p). Alumno respondió que sí: 0/10 (X). — **U2.7** — MVP (Mínimo Producto Viable), MMP (Mínimo Producto Comercializable)
- [2024 4K4 teorico · p. 1 / ítem 3e] ¿INVEST forma parte del criterio de Ready? Definir un criterio de Ready propio para el ejercicio (10 p). Alumno 10/10. — **U2.3** — INVEST, Definition of Ready

### `Examenes/Parcial_1/2025_4K3_TemaB_CambalacheSolidario/enunciado_y_resolucion.pdf`
- [2025 4K3 practico · p. 1 / ítem 1 (a,b)] Como PO definir el MVP de Venta Cambalache Solidario: US por frase verbal + alcance y justificación (18 p). Alumno 17/18. — **U2.7, U2.3** — MVP (Mínimo Producto Viable), Hipótesis de MVP, User Story
- [2025 4K3 practico · p. 1 / ítem 2a] Tarjeta completa de la US de generación de la rendición detallada de beneficiarios (frase, descripción, criterios, pruebas) con estimación en story points justificada (parte de 32 p). Alumno 31/32; observación "otras fallas" en las pruebas. — **U2.3, U2.4** — Tarjeta de User Story, Criterios de aceptación, Pruebas de usuario, Story points
- [2025 4K3 practico · p. 1 / ítem 2b] Indicar la US canónica por frase verbal y justificar (alumno: "Registrar grado", 1 SP). — **U2.4** — US canónica
- [2025 4K3 multiple_choice · p. 6 / MC 1] Low-code y desarrolladores junior: afirmaciones coherentes con Fred Brooks (dificultades esenciales vs accidentales). Clave inferida A,B,D; alumno 2/5. — **U1.1** — No Silver Bullet (Brooks), Dificultades esenciales, Dificultades accidentales
- [2025 4K3 multiple_choice · p. 6 / MC 2] Proyecto bancario con plazo adelantado, sin reducir alcance ni aumentar presupuesto: afirmaciones consistentes con la triple restricción. Clave inferida A,B,C; alumno 2/5. — **U2.1** — Triple restricción, Calidad
- [2025 4K3 multiple_choice · p. 6 / MC 3] Cliente pide sprints más cortos: afirmaciones coherentes con la gestión del tiempo en ágil. Clave inferida A,C,D; alumno 1/5. — **U2.5, U2.2** — Sprint, Timebox, Deuda técnica
- [2025 4K3 multiple_choice · p. 7 / MC 4] Reducir la documentación formal de requerimientos: prácticas que lo justifican según los principios ágiles. Clave inferida B,D,E; alumno 5/5. — **U2.2, U2.3** — Manifiesto Ágil, Product Backlog, Comunicación cara a cara
- [2025 4K3 multiple_choice · p. 7 / MC 5] Elementos que influyen directamente en la planificación de un release en Scrum. Clave inferida A,B,D; alumno 1/5. — **U2.5, U2.4** — Planificación de release, Velocidad (Velocity), Definition of Done, Capacidad del equipo
- [2025 4K3 multiple_choice · p. 7 / MC 6] Afirmaciones verdaderas sobre estimaciones ágiles (story points relativos, Planning Poker, WSJF). Clave inferida A,C,E; alumno 2/5. — **U2.4** — Story points, Planning Poker, WSJF (Weighted Shortest Job First)
- [2025 4K3 multiple_choice · p. 7 / MC 7] Roles y responsabilidades en Scrum (SM no toma decisiones técnicas, desarrolladores deciden el cómo, PO define el qué). Clave inferida A,C,E; alumno 0/5 (marcó D, incorrecta). — **U2.5** — Scrum Master, Product Owner, Developers, Sprint Review
- [2025 4K3 multiple_choice · p. 8 / MC 8] Planificación tradicional con presión para acortar plazos: buenas prácticas (contingencia, documentar supuestos, estimaciones realistas). Clave inferida A,B,D; alumno 2/5. — **U2.1** — Cronograma, Márgenes de contingencia, Supuestos, Estimación tradicional
- [2025 4K3 multiple_choice · p. 8 / MC 9] Cambio de alcance en un proyecto tradicional: buenas prácticas (evaluar impacto, gestión de cambios, renegociar cronograma). Clave inferida A,C,E; alumno 0/5 (marcó B, incorrecta). — **U2.1** — Gestión de cambios, Alcance, Triple restricción
- [2025 4K3 multiple_choice · p. 8 / MC 10] Auditoría de configuración funcional que detecta ICs sin trazabilidad: buenas prácticas de auditoría SCM. Clave inferida B,D,E; alumno 5/5. — **U3.1, U4.3** — Auditoría funcional de configuración, Ítem de configuración, Control de cambios, Trazabilidad

### `Examenes/Parcial_1/2025_4K4_TemaA_Formula1/teorico_enunciado.pdf`
- [2025 4K4 teorico · p. 1 / pregunta 1] ¿Cuál es la relación existente entre PROCESO DE DESARROLLO y CICLO DE VIDA? Explique con un ejemplo que aplique al dominio descripto (F1 Multiviewer Pro). (10 puntos) — **U1.2** — Proceso de desarrollo, Ciclo de vida
- [2025 4K4 teorico · p. 1 / pregunta 2] Elabore un ejemplo de Spike que aplique en el dominio descripto. Justifique su respuesta. (10 puntos) — **U2.3** — Spike
- [2025 4K4 teorico · p. 1 / pregunta 3] Respecto de las estimaciones: ¿qué aspectos del proyecto y del producto se estimarán, con qué unidad de medida, quién o quiénes serán los responsables de realizar esas estimaciones y en qué momento del proyecto se harán? (15 puntos) — **U2.4, U2.1** — Estimación, Story Points, Tamaño, Esfuerzo, Equipo de desarrollo
- [2025 4K4 teorico · p. 1 / pregunta 4] El MVP definido, ¿podría ser también el MMP? Justifique su respuesta. (15 puntos) — **U2.7** — MVP (Mínimo Producto Viable), MMP (Mínimo Producto Comercializable)

### `Examenes/Parcial_1/2025_4K4_TemaA_Formula1/practico_enunciado_y_resolucion_nota7.pdf`
- [2025 4K4 practico · p. 1 / ejercicio 1 (a y b)] Caso F1 Multiviewer Pro (Tema A). Como Product Owner, defina el MVP: a) identifique las User Stories del MVP solo por su frase verbal; b) explique el alcance y justifique la inclusión de cada una. (18 puntos; el alumno obtuvo 18) — **U2.7, U2.3** — MVP (Mínimo Producto Viable), Hipótesis de valor, User Story, Frase verbal, Product Owner
- [2025 4K4 practico · p. 1 / ejercicio 2a] Como Product Owner, escriba la tarjeta completa de 2 User Stories (frase verbal, descripción, criterios de aceptación y pruebas de usuario) para 'Ver información básica de la carrera' y 'Simular cambios de configuración', con su estimación en story points, justificando complejidad, esfuerzo e incertidumbre y la relación con otras US. (Forma parte del ítem 2, 32 pts; el alumno obtuvo 22 en el ítem 2) — **U2.3, U2.4** — User Story, Criterios de aceptación, Pruebas de usuario, Story Points, Complejidad, Esfuerzo, Incertidumbre
- [2025 4K4 practico · p. 1 / ejercicio 2b] Indique la User Story elegida como canónica (solo la frase verbal) y justifique su elección. (Forma parte del ítem 2, 32 pts) — **U2.4** — User Story canónica, Story Points, Estimación relativa

### `Examenes/Parcial_1/2025_4K4_TemaB_Formula1/practico_enunciado_y_resolucion_nota6.pdf`
- [2025 4K4 practico · p. 1 / ejercicio 1 (a y b)] Caso F1 Multiviewer Pro (Tema B). Como Product Owner, defina el MVP: a) identifique las User Stories del MVP solo por su frase verbal; b) explique el alcance y justifique la inclusión de cada una. (18 puntos; el alumno obtuvo 13) — **U2.7, U2.3** — MVP (Mínimo Producto Viable), Hipótesis de valor, User Story, Frase verbal, Product Owner
- [2025 4K4 practico · p. 1 / ejercicio 2a] Como Product Owner, escriba la tarjeta completa de 2 User Stories (frase verbal, descripción, criterios de aceptación y pruebas de usuario) para 'Ver información avanzada de la carrera' y 'Consultar informe de carrera finalizada', con su estimación en story points, justificando complejidad, esfuerzo e incertidumbre y la relación con otras US. (Forma parte del ítem 2, 32 pts; el alumno obtuvo 24 en el ítem 2) — **U2.3, U2.4** — User Story, Criterios de aceptación, Pruebas de usuario, Story Points, Complejidad, Esfuerzo, Incertidumbre
- [2025 4K4 practico · p. 1 / ejercicio 2b] Indique la User Story elegida como canónica (solo la frase verbal) y justifique su elección. (Forma parte del ítem 2, 32 pts) — **U2.4** — User Story canónica, Story Points, Estimación relativa

### `Examenes/Parcial_1/2023_4K4_ReconocimientosYRecompensas/TRANSCRIPCION.md`
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 1] Las cosas que distinguen a la ingeniería de software de otras disciplinas de la ingeniería son: (A no se puede planificar, B fácil de construir, C no hace falta seguimiento, D el producto es intangible). Respuesta D, correcta. — **U1.1** — Software como producto intangible
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 2] Las estimaciones de software según el enfoque tradicional: (A no deberían hacerse con incertidumbre, B no se benefician de experiencias pasadas, C pueden usar diversas técnicas y herramientas, D B y C). Respuesta C, correcta. — **U2.1** — Estimación de software, Gestión tradicional de proyectos
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 3] Brooks en 'No existen balas de plata' define como características esenciales del software: Respuesta A (Complejidad, Adaptabilidad, Modificabilidad, Invisibilidad), correcta. — **U1.1** — No Silver Bullet (Brooks), Propiedades esenciales del software
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 4] La relación entre PROCESO DE DESARROLLO y CICLO DE VIDA es: Respuesta B (un ciclo de vida es una representación de un proceso), correcta. — **U1.2** — Ciclo de vida, Proceso de desarrollo de software
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 5] Según el Manifiesto Ágil la satisfacción del cliente se logra con: Respuesta A (releases tempranos y manejo de las expectativas del cliente), correcta. — **U2.2** — Manifiesto Ágil, Principios ágiles
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 6] El plan de administración de configuración de software: (A no se audita, B no evoluciona, C es un ítem de configuración, D todas). Respuesta C, correcta. — **U3.1** — Plan de Gestión de Configuración, Ítem de configuración
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 7] Los reportes de estado: (A detallan cambios a las líneas base, B son componente de la SCM, C pueden automatizarse, D todas). Respuesta D, correcta. — **U3.1** — Informe de estado de configuración, Línea base
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 8] Una solicitud de cambio: (A debe analizarse para determinar el cambio, B debe aprobarla el líder técnico, C requiere tratamiento por la CCB, D A y C). Respuesta D, correcta. — **U3.1** — Control de cambios, Comité de Control de Cambios (CCB)
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 9] ¿Cuál de las siguientes preguntas no es relevante para una daily meeting? Respuesta B ('¿Serás capaz de terminar tu trabajo en tiempo?'), correcta. — **U2.5** — Daily Scrum
- [2023 4K4 multiple_choice · foto 23.23.15 / pregunta 10] Un sprint se puede cancelar bajo determinadas condiciones; ¿de quién es la decisión? Respuesta B (el Product Owner), correcta. — **U2.5** — Cancelación del Sprint, Product Owner
- [2023 4K4 multiple_choice · foto 23.23.15 (1) / pregunta 11] En la Sprint Review el equipo no tiene el incremento por un problema de build y muestra una demo en sus equipos: ¿qué debería hacer el PO? (A mirar las características pero no aceptarlas, B detener la reunión y marcar todo como no completo, C pedir otra reunión al SM, D A y C). El alumno puso A y la cambió por D; sin tilde. — **U2.5** — Sprint Review, Incremento, Definition of Done
- [2023 4K4 multiple_choice · foto 23.23.15 (1) / pregunta 12] Las user stories son: (A especificaciones de requerimientos ágiles, B unidad de estimación del poker planning, C divisibles en US más pequeñas, D A y C). Respuesta C, correcta. — **U2.3** — User Story
- [2023 4K4 multiple_choice · foto 23.23.15 (1) / pregunta 13] ¿En qué tipo de control de proceso se basa Scrum? (A empírico, B definido, C iterativo, D A y C). El alumno puso C y la cambió por A; sin tilde. — **U2.5, U1.2** — Proceso empírico, Scrum
- [2023 4K4 multiple_choice · foto 23.23.15 (1) / pregunta 14] ¿En qué casos se puede extender la duración de un sprint ya iniciado? Respuesta D (nunca), correcta. — **U2.5** — Sprint, Timebox
- [2023 4K4 multiple_choice · foto 23.23.15 (1) / pregunta 15] El Product Backlog contiene temas de alto nivel; ¿qué debe hacer el PO para descomponerlos en user stories? Respuesta A (comenzar por los temas de la parte superior del Product Backlog), correcta. — **U2.3, U2.5** — Product Backlog, Épica, Refinamiento del Product Backlog
- [2023 4K4 teorico · Hoja 4 de 4 (no fotografiada) / pregunta 16] Pregunta abierta a desarrollar (22 pts). El enunciado no está fotografiado; el alumno obtuvo 20. — ****
- [2023 4K4 practico · foto 23.23.15 (2) / práctico Tema A punto 1a-1b] Dominio Reconocimientos y Recompensas para Empleados. Como PO defina el MVP (25 pts): a) conjunto de US del MVP solo con frase verbal (15); b) explique el alcance, justifique la inclusión y lo no contemplado (10). Tema B igual. — **U2.7, U2.3** — Producto Mínimo Viable (MVP), User Story, Frase verbal
- [2023 4K4 practico · foto 23.23.15 (2) / práctico Tema A punto 2a] Como PO indique la US canónica (frase verbal), asígnele story points y justifique la elección (5 pts). Tema B igual. — **U2.4** — User Story canónica, Story Points
- [2023 4K4 practico · foto 23.23.15 (2) / práctico Tema A punto 2b] Tarjeta completa de 1 US vinculada al requerimiento 'registrar premio' (frase verbal, descripción, criterios de aceptación, pruebas de usuario) con estimación en puntos de historia, justificando cada componente (30 pts). — **U2.3, U2.4** — Tarjeta de User Story, Criterios de aceptación, Pruebas de usuario, Story Points, Complejidad, esfuerzo e incertidumbre
- [2023 4K4 practico · foto 23.23.16 (2) / práctico Tema B punto 2b] Tema B: tarjeta completa de 1 US vinculada al requerimiento 'dar reconocimiento a un compañero', con criterios, pruebas y estimación en story points justificada (30 pts). — **U2.3, U2.4** — Tarjeta de User Story, Criterios de aceptación, Pruebas de usuario, Story Points

### `Examenes/Parcial_1/2024_4K1_TemaB_MusicaOnline_nota7/TRANSCRIPCION.md`
- [2024 4K1 teorico · foto 1.59.04 PM / teórico pregunta 1] Proyecto Música OnLine gestionado con proceso definido (gestión tradicional): describir el ciclo de vida que utilizará, justificando (10 pts). — **U1.2, U2.1** — Ciclo de vida iterativo e incremental, Proceso definido, Criterios de elección de ciclo de vida
- [2024 4K1 teorico · foto 1.59.04 PM / teórico pregunta 2] Según el ciclo de vida elegido: plan de entregas, negociación de desviaciones y tratamiento de los pedidos de cambio de requerimientos (puede referenciar la triple restricción) (15 pts). — **U2.1, U1.3** — Plan de entregas, Triple restricción, Gestión de cambios de requerimientos
- [2024 4K1 teorico · foto 1.59.04 PM / teórico pregunta 3] Estimaciones en gestión tradicional: qué aspectos del proyecto y del producto se estiman, con qué unidad, quién estima y en qué momento (15 pts). — **U2.1** — Estimación de software, Tamaño, Esfuerzo, Calendario, Costo, Cono de la incertidumbre
- [2024 4K1 teorico · foto 1.59.04 PM / teórico pregunta 4] Identifique al menos 3 ítems de configuración del proyecto con su esquema de nombrado (10 pts). — **U3.1** — Ítem de configuración, Esquema de nombrado de IC, Versión
- [2024 4K1 practico · foto 1.59.05 PM (2) / práctico punto 1] Música Online Tema B: como PO defina el MVP (18 pts): a) US del MVP solo con frase verbal; b) alcance y justificación, incluyendo objetivo, alcance no contemplado, criterio e hipótesis a probar y listado de US. — **U2.7, U2.3** — Producto Mínimo Viable (MVP), Hipótesis del MVP, Lean Startup
- [2024 4K1 practico · foto 1.59.05 PM (2) / práctico punto 2a] Tarjeta completa de 1 US vinculada a 'Creación de una lista de reproducción' (frase verbal, descripción, criterios de aceptación, pruebas de usuario), con estimación en story points justificando cada componente y su relación con otras US. — **U2.3, U2.4** — Tarjeta de User Story, Criterios de aceptación, Pruebas de usuario, Story Points
- [2024 4K1 practico · foto 1.59.05 PM (2) / práctico punto 2b] Indique la US elegida como canónica solo con su frase verbal y justifique la elección. — **U2.4** — User Story canónica, Estimación relativa

### `Examenes/Parcial_1/2024_4K1_MusicaOnline_variante_nota5/TRANSCRIPCION.md`
- [2024 4K1 teorico · foto 2.00.46 PM / teórico pregunta 1] Proyecto Música OnLine gestionado con proceso empírico (gestión ágil): describir el ciclo de vida que utilizará, justificando (10 pts). — **U1.2, U2.5** — Proceso empírico, Ciclo de vida iterativo e incremental, Timebox
- [2024 4K1 teorico · foto 2.00.46 PM / teórico pregunta 2] En gestión ágil: plan de entregas, cómo se abordan las desviaciones y cómo se tratan los pedidos de cambio de requerimientos (puede referenciar la triple restricción) (15 pts). — **U2.5, U2.2** — Plan de entregas (release plan), Triple restricción ágil, Product Backlog
- [2024 4K1 teorico · foto 2.00.46 PM / teórico pregunta 3] Estimaciones en gestión ágil: qué se estima, con qué unidad, quién estima y en qué momento (15 pts). — **U2.4** — Story Points, Planning Poker, Estimación relativa, Velocidad (Velocity)
- [2024 4K1 teorico · foto 2.00.46 PM / teórico pregunta 4] Defina la estructura del repositorio que se utilizará e identifique al menos 3 ítems de configuración del proyecto (10 pts). — **U3.1, U3.2** — Repositorio, Ítem de configuración, Plan de iteración
- [2024 4K1 practico · foto 2.00.57 PM / práctico punto 1] Música Online Tema A: como PO defina el MVP (18 pts): a) US del MVP solo con frase verbal; b) alcance y justificación, incluyendo objetivo, alcance no contemplado, criterio e hipótesis a probar y listado de US. — **U2.7, U2.3** — Producto Mínimo Viable (MVP), Hipótesis del MVP
- [2024 4K1 practico · foto 2.00.57 PM / práctico punto 2a] Tarjeta completa de 1 US vinculada a 'Reproducción de publicidad' (frase verbal, descripción, criterios de aceptación, pruebas de usuario), con estimación en story points justificando cada componente y su relación con otras US. — **U2.3, U2.4** — Tarjeta de User Story, Criterios de aceptación, Pruebas de usuario, Story Points
- [2024 4K1 practico · foto 2.00.57 PM / práctico punto 2b] Indique la US elegida como canónica solo con su frase verbal y justifique la elección. (El alumno eligió 'Guardar lista de reproducción'; el docente marcó 'No es una US que podría ser canónica'.) — **U2.4, U2.3** — User Story canónica, User Story

### `Examenes/Parcial_1/2025_4K2_TemaA_CambalacheSolidario/fotos/IMG_1492.jpg`
- [2025 4K2 multiple_choice · teórico / pregunta 1] Startup con plataforma low-code para juniors: ¿qué afirmaciones son coherentes con Fred Brooks? (dificultades accidentales vs esenciales; herramientas mejoran productividad pero no eliminan las esenciales) — **U1.1** — No Silver Bullet (Brooks), Dificultades esenciales, Dificultades accidentales
- [2025 4K2 multiple_choice · teórico / pregunta 2] Proyecto bancario que debe entregarse antes sin reducir alcance ni aumentar presupuesto: ¿qué afirmaciones son consistentes con la triple restricción? — **U2.1** — Triple restricción, Alcance, Calidad
- [2025 4K2 multiple_choice · teórico / pregunta 3] Cliente pide reducir sprints de dos semanas para acelerar la entrega: ¿qué afirmaciones son coherentes con la gestión del tiempo en proyectos ágiles? — **U2.5** — Sprint, Timebox, Deuda técnica

### `Examenes/Parcial_1/2025_4K2_TemaA_CambalacheSolidario/fotos/IMG_1493.jpg`
- [2025 4K2 multiple_choice · teórico / pregunta 4] El equipo ágil reduce la documentación formal de requerimientos: ¿qué prácticas lo justifican según los principios ágiles? (comunicación directa, product backlog vivo, documentación mínima viable) — **U2.2, U2.3** — Manifiesto Ágil, Product Backlog, Comunicación cara a cara
- [2025 4K2 multiple_choice · teórico / pregunta 5] En Scrum, ¿qué elementos influyen directamente en la planificación de un release? (velocidad, Definition of Done, capacidad, bugs, duración del sprint) — **U2.5, U2.4** — Release planning, Velocidad (Velocity), Definition of Done, Capacidad del equipo
- [2025 4K2 multiple_choice · teórico / pregunta 6] Estimaciones ágiles: ¿cuáles afirmaciones son verdaderas? (puntos de historia relativos, horas/días, Planning Poker, precisión, WSJF) — **U2.4** — Puntos de historia, Planning Poker, WSJF (Weighted Shortest Job First), Estimación relativa
- [2025 4K2 multiple_choice · teórico / pregunta 7] En una Sprint Review se cuestiona que el Scrum Master no intervino en decisiones técnicas y el PO propone reorganizar el equipo: ¿qué afirmaciones reflejan correctamente los roles de Scrum? — **U2.5** — Scrum Master, Product Owner, Developers, Sprint Review, Autoorganización

### `Examenes/Parcial_1/2025_4K2_TemaA_CambalacheSolidario/fotos/IMG_1494.jpg`
- [2025 4K2 multiple_choice · teórico / pregunta 8] Cronograma detallado en gestión tradicional con presión de stakeholders para acortar plazos: ¿qué acciones son buenas prácticas? (contingencia, supuestos documentados, estimaciones realistas) — **U2.1** — Cronograma, Márgenes de contingencia, Supuestos, Estimación tradicional
- [2025 4K2 multiple_choice · teórico / pregunta 9] Pedido de cambio de alcance en un proyecto tradicional con un cliente que no acepta mover el cronograma: ¿qué acciones son buenas prácticas? (evaluar impacto, proceso de gestión de cambios, negociar cronograma) — **U2.1** — Gestión de cambios, Alcance, Plan de proyecto
- [2025 4K2 multiple_choice · teórico / pregunta 10] Auditoría de configuración funcional que detecta ítems de configuración sin trazabilidad con los requisitos: ¿qué acciones son buenas prácticas de auditoría de SCM? — **U3.1** — Auditoría funcional de configuración, Ítem de configuración, Trazabilidad, Control de cambios

### `Examenes/Parcial_1/2025_4K2_TemaA_CambalacheSolidario/fotos/IMG_1495.jpg`
- [2025 4K2 practico · práctico / consigna 1 (a-b)] Venta Cambalache Solidario: como PO, defina el MVP: (a) US del MVP solo con su frase verbal; (b) explique el alcance y justifique la inclusión. (18 pts) — **U2.7, U2.3** — MVP (Mínimo Producto Viable), Hipótesis de MVP, User Story, Frase verbal
- [2025 4K2 practico · práctico / consigna 2a] Como PO, identifique 1 US con tarjeta completa (frase verbal, descripción, criterios de aceptación, pruebas de usuario) para 'publicación de producto en venta', con estimación en puntos de historia justificando cada componente y su relación con otras US. (parte de 32 pts) — **U2.3, U2.4** — User Story, Criterios de aceptación, Pruebas de usuario, Puntos de historia, Complejidad, incertidumbre y esfuerzo
- [2025 4K2 practico · práctico / consigna 2b] Indique la US elegida como canónica solo mediante su frase verbal y justifique la elección. (parte de 32 pts) — **U2.4** — User Story canónica, Estimación relativa, Puntos de historia

### `Examenes/Parcial_1/2020_GrupoB_MonopatinElectrico/enunciado.pdf`
- [2020  practico · p. 1 / punto 1a] Como PO, identificar las User Stories del MVP usando sólo su frase verbal (20 pts). — **U2.7, U2.3** — MVP, Frase verbal
- [2020  practico · p. 1 / punto 1b] Explicar el alcance propuesto para el MVP y justificar la inclusión de las US seleccionadas (10 pts). — **U2.7** — MVP
- [2020  practico · p. 1 / punto 2a] Escribir 2 US con tarjeta completa (frase verbal, descripción, criterios de aceptación, pruebas de usuario) sobre gestión/carga de cuentas y asociación a Mercado Pago, con estimación en story points justificando cada componente del punto de historia. — **U2.3, U2.4** — User Story, Criterios de aceptación, Pruebas de usuario, Story Points
- [2020  practico · p. 1 / punto 2b] Elegir la US canónica (solo frase verbal) del conjunto completo y justificar la elección. — **U2.4** — User Story canónica

## Preguntas P2 (3)

### `Examenes/Parcial_2/ReCircula_tus_prendas_TemaB/practico_enunciado_y_resolucion.pdf`
- [2021/2022 4K4 practico · p. 3 / consigna 1] Re-circulá tus prendas: identifique TODAS las clases de equivalencia necesarias para probar la US 'Seleccionar prenda para publicar' (tarjeta provista con criterios de aceptación y pruebas de usuario), usando el cuadro de la cátedra. (40 pts) — **U4.4** — Partición de equivalencia, Clases de equivalencia válidas e inválidas, Clases de equivalencia de salida, Condición externa, Criterios de aceptación
- [2021/2022 4K4 practico · p. 4 / consigna 2] Defina 1 caso de prueba para el escenario 'Selección de prendas exitoso con algunas prendas seleccionadas para vender y otras no'. (30 pts) — **U4.4** — Caso de prueba, Precondiciones, Pasos, Resultado esperado, Prioridad
- [2021/2022 4K4 practico · p. 4 / consigna 3] Dado el código validarSeleccionPrenda(Prenda p), aplique cobertura de decisión y cobertura de sentencia: identifique la cantidad mínima de casos de prueba con los datos a ingresar y las precondiciones. (30 pts) — **U4.4** — Caja blanca, Cobertura de decisión, Cobertura de sentencia, Caso de prueba

## Preguntas SIMULACRO (3)

### `Examenes/Parcial_1/2023_4K4_Simulacro_TrangoApp/enunciado.pdf`
- [2023 4K4 practico · p. 1 / punto 1] Como PO definir el MVP: US con frase verbal + explicar alcance y justificar la inclusión. — **U2.7, U2.3** — MVP, Frase verbal
- [2023 4K4 practico · p. 1 / punto 2a (+ opcional Dador de Carga)] 2 US completas del rol Transportista (parte del MVP) con criterios, pruebas de usuario y estimación en SP justificando componentes; opcional: 2 US del rol Dador de Carga. — **U2.3, U2.4** — User Story, Criterios de aceptación, Pruebas de usuario, Story Points
- [2023 4K4 practico · p. 1 / punto 2b] Elegir la US canónica, asignarle story points y justificar. — **U2.4** — User Story canónica, Story Points

## Preguntas RECUP (16)

### `Examenes/Parcial_1/2023_Recuperatorio_Teorico_Noche/recuperatorio_teorico.pdf`
- [2023  multiple_choice · p. 1 / pregunta 1] Características esenciales del software según Brooks ("No existen balas de plata"). — **U1.1** — No Silver Bullet (Brooks), Complejidad, Conformidad/Adaptabilidad, Modificabilidad, Invisibilidad
- [2023  multiple_choice · p. 1 / pregunta 2] Las tres partes de una user story (Card, Conversation, Confirmation). El alumno encerró la C. — **U2.3** — 3C de la User Story
- [2023  multiple_choice · p. 1 / pregunta 3] Aspecto que distingue a la ingeniería de software de otras ingenierías (intangibilidad del producto). — **U1.1** — Intangibilidad del software
- [2023  multiple_choice · p. 1 / pregunta 4] Qué variables del proyecto se asumen fijas/variables en el enfoque ágil. — **U2.2, U2.1** — Triángulo de hierro invertido, Alcance variable
- [2023  multiple_choice · p. 1 / pregunta 5] Qué debe cumplirse para hablar de un "proyecto" (temporal, resultados únicos, orientado a objetivos, elaboración gradual). — **U2.1** — Proyecto, Elaboración gradual
- [2023  multiple_choice · p. 1 / pregunta 6] Qué son las user stories (necesidad, especificación, ítem de planificación, token para una conversación, mecanismo para diferir una conversación). — **U2.3** — User Story
- [2023  multiple_choice · p. 1 / pregunta 7] Concepto definido como especificación/producto revisado formalmente que sirve de base y sólo cambia por procedimiento formal. — **U3.1** — Línea base
- [2023  multiple_choice · p. 1 / pregunta 8] Pregunta no relevante para una daily meeting. — **U2.5** — Daily Scrum
- [2023  multiple_choice · p. 1 / pregunta 9] V/F: el criterio de Done es un checklist exhaustivo que asegura que sólo lo completamente hecho se entrega, en funcionalidad y calidad. — **U2.5** — Definition of Done
- [2023  multiple_choice · p. 2 / pregunta 10] Por qué Brooks separa las dificultades en dos categorías (esenciales/accidentales). — **U1.1** — No Silver Bullet (Brooks), Dificultades esenciales, Dificultades accidentales
- [2023  multiple_choice · p. 2 / pregunta 11] Síntoma de problema de la US "Como responsable de Carrera quiero definir un plan de carrera rápidamente" (no negociable / no testeable). — **U2.3** — INVEST, Testeable
- [2023  multiple_choice · p. 2 / pregunta 12] Afirmaciones correctas sobre métodos ágiles (no implementar más de lo acordado, cambios durante la iteración, excelencia técnica, proceso definido por el equipo). — **U2.2** — Manifiesto Ágil, Principios ágiles
- [2023  multiple_choice · p. 2 / pregunta 13] Cómo se reconoce un ítem de configuración. — **U3.1** — Ítem de configuración, Plan de gestión de configuración
- [2023  multiple_choice · p. 2 / pregunta 14] Concepto asociado a mantener la integridad, compartir información con control de accesos e historia de cada IC (repositorio). — **U3.1** — Repositorio, Ítem de configuración
- [2023  multiple_choice · p. 2 / pregunta 15] Cómo debe el PO descomponer temas de alto nivel del Product Backlog en user stories. — **U2.3, U2.5** — Product Backlog, Épica, Refinamiento del Product Backlog
- [2023  teorico · p. 2 (dorso, por transparencia) / pregunta 16] Pregunta abierta: justificar por qué es cierta la frase "No existe una relación lineal de Story Points a Horas". — **U2.4** — Story points, Estimación relativa

## Preguntas SIN_IDENTIFICAR (5)

### `Examenes/Sin_identificar/2024-10-25_hoja4_teorico_Scrum_Inspecciones_CMMI.jpeg`
- [2024  teorico · foto / inciso a] Juan, Scrum Master, en una Daily donde el equipo discute a fondo y se culpa entre sí: ¿qué debería hacer? — **U2.5** — Scrum Master, Daily Scrum
- [2024  teorico · foto / inciso b] Sprint Review en la que el build oficial no está disponible y el equipo ofrece una demo en el ambiente de desarrollo: ¿qué debería hacer el PO? — **U2.5** — Sprint Review, Product Owner, Incremento, Definition of Done
- [2024  teorico · foto / inciso c] "El error es bloqueante": ¿qué significa? ¿qué se puede hacer para solucionarlo? — **U4.4** — Severidad de defectos, Defecto bloqueante
- [2024  teorico · foto / inciso d] Tiempo máximo aconsejable para una reunión de Inspección al revisar casos de prueba; justificar. — **U4.5** — Inspección, Revisión técnica
- [2024  teorico · foto / inciso e] Según CMMI, características de las organizaciones inmaduras. — **U4.2** — CMMI, Organización inmadura

## Pregunta → tema (conteo por tema)
| Tema | P1 | P2 | FINAL | otros |
|---|---|---|---|---|
| U1.1 La disciplina de Ingeniería de Software | 4 | 0 | 1 | 3 |
| U1.2 Ciclos de vida y procesos de desarrollo | 6 | 0 | 20 | 0 |
| U1.3 Vínculo proceso-proyecto-producto | 2 | 0 | 5 | 0 |
| U2.1 Gestión tradicional: planificación, métricas y estimaciones | 12 | 0 | 58 | 2 |
| U2.2 Manifiesto Ágil y filosofía Lean | 5 | 0 | 27 | 2 |
| U2.3 Requerimientos ágiles: User Stories | 26 | 0 | 25 | 6 |
| U2.4 Estimaciones ágiles | 25 | 0 | 20 | 3 |
| U2.5 Scrum (equipo y escala) y métricas ágiles | 14 | 0 | 51 | 5 |
| U2.6 Kanban y métricas Lean | 0 | 0 | 43 | 0 |
| U2.7 Gestión de productos de software | 12 | 0 | 14 | 1 |
| U3.1 Gestión de Configuración de Software (SCM) | 7 | 0 | 40 | 3 |
| U3.2 SCM en ambientes ágiles | 1 | 0 | 15 | 0 |
| U3.3 Prácticas continuas (CI / CD / Continuous Deployment) | 0 | 0 | 33 | 0 |
| U3.4 Despliegue de producto | 0 | 0 | 11 | 0 |
| U4.1 Conceptos de calidad y aseguramiento (SQA/PPQA) | 0 | 0 | 8 | 0 |
| U4.2 Modelos de calidad (CMMI, SPICE, ISO) | 0 | 0 | 7 | 1 |
| U4.3 Auditorías de software | 1 | 0 | 14 | 0 |
| U4.4 Testing: planificación, niveles, tipos y técnicas | 0 | 3 | 21 | 1 |
| U4.5 Revisiones técnicas | 0 | 0 | 11 | 1 |
| U4.6 Testing en ambientes ágiles | 0 | 0 | 30 | 0 |
