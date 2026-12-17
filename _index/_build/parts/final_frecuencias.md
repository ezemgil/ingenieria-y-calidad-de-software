# Final de ICS: frecuencias de temas y repreguntas (BORRADOR)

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
