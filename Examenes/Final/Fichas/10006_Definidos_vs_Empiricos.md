# Bolilla 10006 — Procesos Definidos vs Procesos Empíricos
Temas del programa: U1.2, U2.2 · Veces sorteada: 8 (Pl. L184 y L186 16/12/2026; Pl. L133 22/06/2026; Pl. L7 24/07/2024 sin relato; Pl. L30 05/02/2025; Pl. L42 05/03/2025; Pl. L110 ¿2026?; WA t8) · Repreguntada en: ~6 coloquios como subtema U1.2, compartido con 10005 (Pl. L9, L17, L36, L75; WA t9) (EXAMENES.md §2; aproximado). El código 10006 tiene confianza media (2 registros, EXAMENES.md §5).
Programa oficial: U1.2 "Procesos de Desarrollo Empíricos vs. Definidos" (y "Ciclos de vida (Modelos de Proceso) y Procesos de Desarrollo de Software") · U2.2 "Manifiesto Ágil / Filosofía Lean" (base empírica de lo ágil).

## Guion de exposición (5-8 min)
1. **Arranque: qué es un proceso de software** (IEEE: secuencia de pasos con un propósito; Sw-CMM: actividades, métodos, prácticas y transformaciones para desarrollar o mantener software) y sus tres componentes: procedimientos y métodos, personas, herramientas [PPT_00 p. 17-18].
2. **El disparador de la cátedra (Irvine):** sembraron pasto, esperaron un año, miraron por dónde la gente había hecho caminitos y ahí construyeron las sendas: primero la experiencia, después la definición [PPT_00 p. 19].
3. **Proceso definido:** inspirado en las líneas de producción; asume que se puede repetir el mismo proceso indefinidamente y obtener los mismos resultados; la administración y el control vienen de la predictibilidad; mismas entradas, mismas salidas [PPT_00 p. 20-21].
4. **Proceso empírico:** asume procesos complicados con variables cambiantes; al repetirlo se pueden obtener resultados distintos; administración y control por inspecciones frecuentes y adaptaciones; funciona bien con procesos creativos y complejos [PPT_00 p. 23].
5. **Patrón de conocimiento empírico:** asumir → construir → retroalimentar → revisar → adaptar (ciclo) [PPT_00 p. 24]. La mejora se apoya en las personas y en capitalizar la experiencia [CLASE_01 §5].
6. **Pilares del empirismo:** transparencia, inspección, adaptación; lo ágil está basado en un proceso de control empírico [PPT_07 p. 2-3]. El empirismo afirma que el conocimiento viene de la experiencia y de decidir según lo observado [LIB_Scrum_Guide p. 4-5].
7. **Relación con los ciclos de vida:** el definido admite cualquier ciclo (PUD iterativo o en cascada); el empírico solo iterativo-incremental [PDF p. 42]. Con el mismo ciclo iterativo cambia la iteración: en definido alcance fijo y se estima el tiempo; en empírico tiempo fijo (timebox) y alcance variable [CLASE_02 §6].
8. **Consecuencias en la gestión:** definido = planificación y seguimiento/control, alcance fijado al inicio, estimación tamaño → esfuerzo → calendario → costo, líder de proyecto que asigna; empírico = acepta la incertidumbre inicial, se adapta a medida que aprende [PDF p. 41]. Ágil: adaptable en lugar de predictivo, orientado a la gente en lugar de al proceso [PPT_02 p. 7].
9. **Cuándo conviene cada uno:** definido para sistemas críticos o requerimientos estables; empírico para requerimientos cambiantes y dominios complejos/creativos [RES_Completo p. 12-13].
10. **Cierre / enlace:** el ejemplo de proceso empírico es Scrum (pilares en cada evento) y la filosofía ágil/Lean; ofrecer seguir por ahí.

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Proceso de software | Actividades, métodos, prácticas y transformaciones para desarrollar o mantener software; debe modelarse para poder administrarse | PPT_00 p. 17-18 |
| Componentes del proceso | Procedimientos y métodos; personas (habilidades, entrenamiento, motivación); herramientas y equipos | PPT_00 p. 18 |
| Ejemplo de Irvine | Primero se observa el uso real y después se construye: metáfora del enfoque empírico | PPT_00 p. 19 |
| Proceso definido | Modelo de línea de producción: repetible, mismas entradas → mismas salidas; control por predictibilidad | PPT_00 p. 20-21 |
| Proceso empírico | Variables cambiantes, resultados no repetibles; control por inspección frecuente y adaptación; para lo creativo y complejo | PPT_00 p. 23 |
| Patrón de conocimiento empírico | Asumir, construir, retroalimentar, revisar, adaptar | PPT_00 p. 24 |
| Empirismo | El conocimiento proviene de la experiencia y de decidir según lo observado | LIB_Scrum_Guide p. 4 |
| Transparencia | El proceso y el trabajo deben ser visibles para quienes lo hacen y quienes lo reciben; habilita la inspección | PPT_07 p. 3; LIB_Scrum_Guide p. 5 |
| Inspección | Revisar con frecuencia artefactos y progreso para detectar desvíos; habilita la adaptación | PPT_07 p. 3; LIB_Scrum_Guide p. 5 |
| Adaptación | Ajustar el proceso o el producto lo antes posible cuando se desvía de lo aceptable | PPT_07 p. 3; LIB_Scrum_Guide p. 5 |
| Control empírico en ágil | Lo ágil se apoya en un proceso de control empírico | PPT_07 p. 2; PPT_02 p. 2 |
| Ágil: adaptable y orientado a la gente | Balance entre ningún proceso y demasiado proceso; adaptable en vez de predictivo | PPT_02 p. 6-7 |
| Iteración en definido vs empírico | Definido (PUD): alcance fijo, se estima el tiempo. Empírico (Scrum): tiempo fijo, alcance variable | CLASE_02 §6 |
| Compatibilidad con ciclos de vida | Definido: cualquiera. Empírico: solo iterativo-incremental | PDF p. 42 |
| Extrapolación de la experiencia | El definido extrapola la experiencia (datos históricos); para el empírico la experiencia no es extrapolable a otro contexto | RES_Completo p. 13, 52; Pl. L107 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → 10005 Ciclos de vida: "diferencia con ciclo de vida" (WA t8), "tipos de ciclos de vida" y "cómo se aplica el iterativo incremental en los empíricos" (Pl. L42); en Pl. L110 el alumno lo estiró con ciclo de vida porque el tema "era bastante simple".
- → U1.3 Las 3 P (proceso, producto, proyecto): Pl. L110 y WA t8, justo después de este tema.
- → 10007 Componentes de proyecto: componentes del plan, métricas y velocidad vs capacidad (WA t8).
- → 10001 Scrum: pilares y en qué evento se aplica cada uno (Pl. L9, L86); roles, eventos y timebox (Pl. L42).
- → 10004 Estimaciones: ventajas y desventajas, y de ahí a estimaciones y métrica vs estimación (Pl. L30).
- → 10018 Kanban / Lean: Pl. L42 terminó en Kanban, su relación con Lean y sus prácticas.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Ventaja y desventaja de cada uno | Definido: + previsibilidad y control, sirve con requerimientos estables y sistemas críticos; − no se adapta al cambio y en software la repetibilidad no se cumple. Empírico: + maneja complejidad y cambio, feedback temprano; − menos previsibilidad a largo plazo, depende de equipos maduros y empoderados, la experiencia no se extrapola | RES_Completo p. 12-13; CLASE_01 §5; LIB_Scrum_Guide p. 5. **La PPT no lista ventajas y desventajas: es una síntesis** | 1 · Pl. L30 |
| ¿Qué extrapola el proceso definido? | "La experiencia" (según el alumno, era la respuesta) | Pl. L107; RES_Completo p. 13, 52 | 1 · Pl. L107 |
| Diferencia entre procesos y ciclos de vida; tipos de ciclos de vida | El ciclo de vida es una representación del proceso (fases y orden); tipos: secuencial, iterativo/incremental, recursivo | PPT_00 p. 27-28 | 3 · Pl. L42; WA t8, t9 |
| ¿Cómo se aplica el iterativo e incremental en los procesos empíricos? / distinto en tradicional y empírico | Timebox de duración fija, alcance negociable, incremento inspeccionado y adaptación al final; en definido, alcance fijo por iteración | CLASE_02 §6; PDF p. 42 | 2 · Pl. L42, L17 |
| Diferencias entre las 3 P (proceso, producto y proyecto) | El proceso (teórico) se adapta/instancia en el proyecto; al proyecto se incorporan personas; las herramientas automatizan; el resultado es el producto | PPT_05 p. 15; PDF p. 41 | 2 · Pl. L110; WA t8 |
| Ejemplos donde se apliquen adaptación, inspección y transparencia | Transparencia: artefactos visibles (backlog, tablero). Inspección y adaptación: en los eventos de Scrum (review: producto/backlog; retrospectiva: proceso; daily: plan del sprint) | LIB_Scrum_Guide p. 4-5, 10 | 1 · Pl. L9 |
| Cuando terminé con adaptación: ¿en qué evento se aplica? | El tribunal dio por buena la **sprint review**; "daily" fue marcado como incorrecto | Pl. L86. ⚠ La Guía de Scrum dice que todos los eventos son para inspección y adaptación, y que el propósito de la Daily incluye adaptar el Sprint Backlog (LIB_Scrum_Guide p. 4, 10) | 1 · Pl. L86 |
| PUD y Scrum son iterativos e incrementales: ¿en qué difieren? | No alcanza "definido vs empírico". Agregar alcance fijo vs tiempo fijo y la diferencia en las actividades (en PUD, prescriptas por el proceso; Scrum no prescribe las técnicas). Lo de "actividades" es inferencia, la respuesta exacta no está registrada | CLASE_02 §6; PPT_05 p. 34; LIB_Scrum_Guide p. 4 | 1 · WA t9 |
| ¿En qué tipo de control de proceso se basa Scrum? | Empírico | PPT_07 p. 2; LIB_Scrum_Guide p. 4 | P1 2023 4K4 MC 13 |
| ¿Elegirías proceso empírico o definido para el caso? Diferencia de una iteración en uno y otro | Elegir según incertidumbre y justificar; y diferenciar la iteración (tiempo fijo vs alcance fijo). Responder solo "en definido la iteración es una etapa completa" fue calificado "Incompleto" (5/10) | CLASE_02 §6; P1 2024 4K4 3a, corrección | P1 2024 4K4 |
| ¿Se puede tener un ciclo en cascada dentro de un sprint? | No | PDF p. 42 | PDF p. 3, 42 |
| ¿Qué es el empirismo / qué tiene que ver Lean? (probable) | El conocimiento viene de la experiencia; Scrum se basa en empirismo y pensamiento Lean | LIB_Scrum_Guide p. 4 | (probable) |

## Trampas y errores que penalizan
- **Lo empírico no es "no planificar":** se planifica en múltiples niveles [PPT_07 p. 28] y ser ágil no es ser indisciplinado [PPT_02 p. 9-10].
- **Iterativo no es igual a empírico:** PUD es definido e iterativo [CLASE_02 §6].
- **Empírico ↔ solo iterativo-incremental; cascada dentro de un sprint no existe** [PDF p. 42].
- **Adaptación en la daily:** en Pl. L86 se consideró incorrecto; el tribunal esperaba sprint review. Conviene decir que todos los eventos inspeccionan y adaptan, y destacar review (producto/backlog) y retrospectiva (proceso). Ver el conflicto con la Guía más arriba.
- **Respuesta incompleta en la comparación de iteraciones:** decir siempre "tiempo fijo vs alcance fijo" (P1 2024 4K4 y 4K1).
- **No reducir la diferencia a una lista:** la cátedra arranca por el supuesto de cada uno (repetibilidad vs variabilidad) y por dónde viene el control (predictibilidad vs inspección y adaptación) [PPT_00 p. 20, 23].

## Erratas del material sobre este tema
- **CLASE_01 §5** pone al RUP como ejemplo de método "altamente estructurado y secuencial"; RUP/PUD es definido pero iterativo-incremental [CLASE_02 §6; PDF p. 42].
- **RES_Completo p. 13:** "se suele recomendar" el iterativo para el empírico (el PDF p. 42 dice que es el único posible) y la frase "no es viable después de 2 años (lo dice una teoría)", que no tiene fuente.
- **PDF p. 41** llama al proceso "el Qué" y al ciclo de vida "el Cómo"; CLASE_01 §4 lo plantea al revés. Usar la formulación de la PPT: el ciclo de vida es una representación del proceso [PPT_00 p. 27].
- La PPT_00 p. 23 dice "procesos complicados" para el empírico, pero en la misma filmina dice que trabaja bien con lo "creativo y complejo". No hay contradicción de fondo: usar "variables cambiantes, complejo".
- RES_Completo p. 61/66 pone el refinamiento como 5º evento de Scrum; en la Guía 2020 es una actividad (relevante si se encadena con Scrum).

## Dónde repasar (en orden)
1. `U1_IS_en_Contexto/U1.1_Disciplina_IS/PPT_00_Introduccion_a_la_Ingenieria_de_Software.pdf` p. 17-29 (= `PPT_05_Componentes_de_Proyecto_SW.pdf` p. 2-15).
2. `U2_Gestion_Lean_Agil/U2.5_Scrum_Nexus_Metricas_Agiles/PPT_07_Scrum_2020_Planificacion_release_sprint_Metricas.pdf` p. 1-6, 28.
3. `U2_Gestion_Lean_Agil/U2.3_User_Stories/PPT_02_Requerimientos_Agiles_User_Stories.pdf` p. 1-10.
4. `U1_IS_en_Contexto/U1.1_Disciplina_IS/CLASE_01_Intro-IS-procesos-definidos-y-empiricos_Covaro.md` §4-5; `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/CLASE_02_Componentes-de-un-proyecto-de-software_Covaro.md` §6.
5. `U2_Gestion_Lean_Agil/U2.5_Scrum_Nexus_Metricas_Agiles/LIB_Scrum_Guide_2020_ES.pdf` p. 4-6, 10.
6. `Examenes/Final/Temas_que_mas_salen_en_el_final.pdf` p. 41-43.
7. `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` p. 11-14, 32-34.
8. `_Transversal/LIB_Sommerville_9ed_Ingenieria_de_Software.pdf` p. 80-81 (dirigido por plan vs ágil); `_Transversal/LIB_Pressman_7ed_Ingenieria_del_Software.pdf` p. 37-41 (prescriptivo vs ágil).

## Huecos del material
- Las PPT no tienen una filmina de ventajas y desventajas de cada enfoque, aunque fue la repregunta de Pl. L30; la síntesis sale de RES_Completo p. 12-13 y CLASE_01 §5.
- La respuesta esperada a "PUD vs Scrum… algo respecto a las actividades" (WA t9) no está en el material.
- La fuente original del ejemplo de Irvine no está; solo la filmina.
