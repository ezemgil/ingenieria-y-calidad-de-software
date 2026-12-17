# Erratas, discrepancias y huecos del material

Este archivo se escribe a mano: registra lo que detectaron los subagentes al mapear. **Regla:** ante una contradicción, manda la PPT de cátedra, después la Guía oficial (Scrum, Kanban) y después la bibliografía. Los resúmenes de alumnos (RES_) y los apuntes de clase (CLASE_) tienen errores conocidos.

## Discrepancias CLASE_ vs PPT_ (cátedra)
| Tema | CLASE (apunte) | PPT (cátedra) |
|---|---|---|
| U2.6 Eficiencia de flujo Kanban | Touch / Lead time (CLASE_12, CLASE_13, RES_Completo, PDF de temas) | Touch / **Elapsed** time (PPT_10, PPT_11). RES_Completo p.80 iguala elapsed a lead time; Kniberg (Lean from the Trenches p.64, de donde sale la filmina) lo iguala a cycle time. **En el examen, dar la fórmula de la PPT.** |
| U2.1 Wideband Delphi | discusión abierta (CLASE_04) | feedback **anónimo** vía coordinador (PPT_06) |
| U2.4 Serie para estimar | Fibonacci modificada …13, 20 (CLASE_04) | PPT_03 presenta Fibonacci, pero en p.20 el mazo de Planning Poker también usa valores modificados (½, 20, 40, 100), así que **no hay contradicción real** |
| U2.7 MVP / MMR | CLASE_05: "Release 1 es el MVP" | PPT_04: MMP = MMR1 (p.15 dice "Minimal Release Feature", p.17 "MMR") |
| U1.1 No Silver Bullet | 1986 (CLASE_01) | 1987 (PPT_00) |
| U3.1 Auditoría física (PCA) | revisa estructura del repositorio y nombres (CLASE_06, CLASE_14) | verifica que **lo especificado en la línea base se logró** (PPT_01 p.45-46, PPT_14 p.10) |
| U3.1 "Configuración" | "foto del repositorio" (CLASE_06) | conjunto de ítems con sus versiones en un momento dado (PPT_01 p.21) |
| U3.3 CI/CD | CLASE_06 §3 lo desarrolla | PPT_01 no tiene filminas de CI/CD (solo referencia en p.58) |
| U3.4 Blue-Green | conmutación total (CLASE_06, PDF de temas) | sin PPT. RES_Completo p.103 lo describe como gradual, lo que se parece más a Canary |
| U3.1 Orden y rol de las auditorías | RES y PDF de temas: "primero la física, después la funcional"; "física = verificación, funcional = validación" | no figura en las PPT |
| U4.2 CMMI | "certificar Nivel 5" (CLASE_14) | CMMI **no se certifica, se evalúa** (PPT_12 p.43) |
| U4.3 Desviaciones | subdivididas en "No adecuado" / "Necesita mejora" (CLASE_14) | sin esa subdivisión (PPT_14) |
| U4.5 Pasos de la inspección | omite "visión general" y la preparación individual (CLASE_15) | incluidos (PPT_13 p.28) |
| U4.6 Principios del testing ágil | lista parcial (CLASE_11) | lista completa, aunque en imágenes (PPT_08b) |
| U4.4 Error / defecto / falla | definición de la cátedra: error = se detecta en la misma etapa; defecto = pasó a otra etapa; falla = término genérico | IEEE/ISTQB/Jorgensen usan otras definiciones (error = equivocación humana). **Para el examen, usar la definición de la cátedra.** |
- El nombre de CLASE_09 dice Massano, pero el encabezado del archivo dice Covaro.
- PPT_15 p.17: los minutos de la retrospectiva suman 100, no las 2 h que se indican.
- PPT_12 p.14 rotula la calidad de producto como "(En uso)"; PPT_12 p.38 expande la sigla SPICE de forma dudosa; PPT_12 p.49 usa el nombre v1.3 del área de nivel 5 y p.50 usa OID.

## Errores en resúmenes de alumnos
- **RES_Completo_2023** (es el más completo y el de referencia):
  - p.22: el riesgo "organizacional" repite el texto del de producto.
  - p.74: el PO de LeSS es una copia del Scrum Master.
  - p.61/66: el refinamiento figura como 5º evento; en la Guía 2020 es una actividad.
  - p.79: velocity aparece como "métrica de producto" y capacidad como "velocidad estimada".
  - p.89: el MMF figura como "mini MVP".
  - p.59: dice que la estimación individual es mejor que la grupal.
  - p.24: suma "Costos" a las métricas básicas (las de cátedra son tamaño, esfuerzo, tiempo y defectos).
  - SPICE aparece con "6 niveles de madurez"; son niveles de **capacidad**.
  - Las ~107 anotaciones manuscritas no están en `_texto/` (hay que mirar el PDF).
  - Partes en imagen, sin texto: CMMI vs Ágil (p.120-121) e ISO 25010/McCall/Barbacci (p.109-110).
  - p.155 está vacía (principios fundacionales de Kanban).
  - En el título "Proyectos fallidos" (p.8) no hay contenido.
- **Examenes/Final/Temas_que_mas_salen_en_el_final.pdf** (respuestas de alumnos):
  - p.22: dice que la caja blanca "no ejecuta código". Es incorrecto: es testing dinámico con conocimiento del código.
  - p.20: define la falla como la manifestación del defecto. La cátedra usa otro esquema; ver la fila error/defecto/falla.
  - p.36: clasifica las auditorías en proceso/proyecto/producto. No coincide con PPT_14.
  - p.37: da la capacidad de CMMI de 0 a 3. PPT_12 p.45 dice 0-5.
  - Nexus "3-10 equipos" (CLASE_08 y los RES dicen 3-9). Trae una tabla de diferencias del PO en Nexus, mientras que un relato de final (Pl. L126) dice "ninguna". La métrica de la hipótesis de crecimiento no coincide con PPT_04.
  - Auditoría en ágil: este PDF dice que la reemplaza la retrospectiva; CLASE_14 dice que hay que aceptar a SQA; PPT_14 lo deja "para debatir".
- **PPT_12**: el modelo IDEAL figura como "Leveraging" en p.38 y "Learning" en p.39.
- **CLASE_11**: da 4 valores del testing ágil, uno de ellos ("automatizar lo verificable") que no está en PPT_08b, que tiene 5.
- **RES_Breve_U1-U3**:
  - Confunde MMF con MMP.
  - Dice que las cartas de Poker van de 0 a 100 con tope de 8.
  - Pone los Temas como más abstractos que las Épicas.
  - Menciona un "ciclo de vida en B".
  - No trae Scrum, Kanban ni métricas ágiles.
- **RES_Lascano_2023_Parcial2**:
  - Define Cycle Time al revés.
  - Expande "DDS" como "Sistema de diagnóstico digital".
  - Sobre la PCA dice "valida" en p.42 y "verifica" en p.39.
  - Pone el testing bajo SCM.
  - Da un costo de testing de 30-50% en un lugar y de 20-50% en otro.
- **RES_Lascano_2023_Parcial1**: el texto que está dentro de figuras no se extrajo (p.2, 4, 7, 16, 22, 30-35 y 44). La autora anota en la portada que faltan la Guía de Scrum y las métricas ágiles.
- **RES_Moreno (plan viejo)**:
  - El Scrum está desactualizado: SM = líder, PO = sponsor, sprints de 30 días.
  - Los números de página impresos son continuos entre partes: en Moreno 2, PDF = impresa − 46; en Moreno 3, PDF = impresa − 58.
- **RES_Resumen**: solo tiene contenido real de U1.1-U1.3, U2.2 y U2.3. De U2.5 a U4 solo hay títulos.

## Bibliografía: offsets de página (PDF = impresa + N)
Pressman 7ed +27 · Sommerville 9ed +18 · Myers +14 · Jorgensen +31 · Crispin & Gregory +40. Los índices extraídos de Pressman y Sommerville están dañados: hay que buscar por los encabezados del cuerpo.
- Siglas de la traducción de Pressman:
  - ACS = SQA (cap.16), pero ACS = SCM (cap.22).
  - "línea de referencia" = baseline.
  - "retraso" = product backlog.
  - OCI = ECO · ACC = CCB · REC = status reporting · ERD = DRE · MPS = SPI · DIP = TDD.
- CMMI: Sommerville numera la capacidad de 1 a 6 y Pressman de 0 a 5.
- Los dos libros de Poppendieck nombran distinto los 7 principios Lean; las PPT siguen la versión de 2003.
- Otros libros:
  - LIB_Berczuk_Appleton_SCM_Patterns: solo trae los preliminares.
  - Lean from the Trenches: es el borrador 0.9.
  - Agile_SCM: es una columna de 7 páginas, no un libro.

## Huecos: temas del programa con poco o ningún material
- **U2.5 escalado:** Nexus solo aparece en CLASE_08, sin la Guía Nexus. De LeSS solo hay RES_Completo p.74 (con error). SAFe no aparece.
- **U2.7:** de Design Thinking solo hay una mención en Gothelf (p.25-26). De Lean UX solo está el libro de Gothelf. De Lean Startup solo PPT_04 y CLASE_05.
- **U1.2:** las PPT remiten a McConnell, *Rapid Development* cap.7, que no está en la carpeta.
- **U3.3 y U3.4:** no tienen material propio (ver los `_LEEME.md` de cada carpeta).
- **U4.2:** SPICE solo se nombra. De ISO solo están 25010/25012; 9001 apenas se nombra y 12207/90003 no aparecen.
- **U4.3:** no hay nada sobre la auditoría al grupo de calidad.
- **U4.4:** la planificación de pruebas es escasa (PPT_08 p.41-46) y no está la plantilla IEEE 829. Las técnicas de caja blanca solo se listan en las PPT; el desarrollo está en Myers y Jorgensen.
- **U4.6:** BDD solo aparece en Crispin. En PPT_08b los cuadrantes y la pirámide son imágenes: ver CLASE_11 y Crispin p.138 y 316.
- **Escaneados sin texto:** LIB_Cynefin_Mini_book (sin transcribir). LIB_Bersoff tiene notas de lectura parafraseadas en `_texto/`, no una transcripción.
- **PPT con filminas que son solo imagen:** PPT_01 p.23, 31, 32, 51 y 54; PPT_02 p.3-4 y 49-50; PPT_07 p.5-6, 10-12 y 30-38; PPT_09 (soluciones de los ejercicios). Para verlas hay que rasterizarlas con `_index/_build/tools/`.

## Respuestas que el tribunal aceptó o pidió y que chocan con las fuentes (según relatos de alumnos)
- Pl. L86: el tribunal marcó la Daily como incorrecta para "adaptación" y quería Sprint Review. La Guía Scrum 2020 (p.4, p.10) dice que la Daily también adapta. En el examen conviene mencionar las dos y aclarar el foco de cada una.
- Pl. L94: "la spike no entra al sprint". PPT_02 p.58 dice que sí entra.
- Pl. L106: Meles consideró el MVP "fuera de tema" para la bolilla 10009, que se centra en los niveles de planificación y el release planning.
- Pl. L29 ("el autor no puede ser inspector") y WA t5 ("testing en la Sprint Review"): respuestas reportadas por alumnos, sin respaldo textual en el material.

## Exámenes: datos inciertos
- `Examenes/Sin_identificar/`: no se puede determinar si es del P1 o del P2 (los indicios apuntan al P2).
- 2025_4K4_TemaA_Formula1:
  - El PDF del práctico solo trae la p.1 del caso; el caso completo está en el Tema B.
  - La hoja del teórico ("T 22/50, Nota 2?") no cuadra con el práctico y quizá sea de otro alumno.
- 2023_4K4_ReconocimientosYRecompensas: falta la hoja 4/4 y la resolución del práctico. La foto del Tema B es de otro alumno.
- ReCircula (P2): la fecha es 7/06/2021, pero el pie dice "Ciclo 2022 4K4".
- Las claves de multiple choice de 4K2 y 4K3 2025 son **inferidas** de las marcas del docente: no hay clave oficial.
- Planilla de finales: la columna "Ejercicio" estaba desplazada una fila y se corrigió. El código 10001 es incierto. Los conteos por tema son aproximados.
