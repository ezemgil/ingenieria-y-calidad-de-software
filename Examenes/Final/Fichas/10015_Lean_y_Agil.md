# Bolilla 10015 — Filosofía Lean y Filosofía Ágil
Temas del programa: U2.2 · Veces sorteada: 6 · Repreguntada en: ~13 coloquios (EXAMENES.md §2; el número está inflado porque las repreguntas de Kanban suelen arrastrar a Lean; las específicas de Lean/Ágil son unas 7: Pl. L18, L45, L60, L81, L94, L107, L124). Conteos aproximados.
Programa oficial: U2 — "Manifiesto Ágil/Filosofía Lean" (Planificación 2026).

## Guion de exposición (5-8 min)
1. **Arranque.** Ágil se apoya en un proceso de control empírico, cuyos tres pilares son transparencia, inspección y adaptación. Sirve para trabajar en contextos complejos e inciertos [PPT_07 p. 2-3; RES_Completo p. 33].
2. **Qué es ágil.** No es una metodología ni un proceso: es una ideología con un conjunto definido de principios que guían el desarrollo [PPT_02 p. 5]. Fowler lo define como un compromiso útil entre nada de proceso y demasiado proceso. Los métodos ágiles son adaptables (no predictivos) y orientados a la gente (no al proceso) [PPT_02 p. 6-7].
3. **Manifiesto Ágil (2001): los 4 valores.** Individuos e interacciones sobre procesos y herramientas; software funcionando sobre documentación extensiva; colaboración con el cliente sobre negociación contractual; responder al cambio sobre seguir un plan. Se valora más lo de la izquierda, sin quitarle valor a lo de la derecha [PPT_07 p. 5; RES_Completo p. 29-30].
4. **Los 12 principios**, agrupados: valor y entregas frecuentes (1, 3, 7), aceptar el cambio (2), personas y colaboración (4, 5, 6), excelencia y simplicidad (8, 9, 10), autoorganización y mejora (11, 12) [PPT_07 p. 6; PDF p. 43-44].
5. **Valores → principios → prácticas.** Las prácticas (TDD, standup, pairing) son la punta del iceberg; la agilidad está en los valores. "Ser ágil" no es "hacer prácticas", y ser ágil no es ser indisciplinado [PPT_07 p. 49; PPT_02 p. 9-10; RES_Completo p. 157]. Ejemplos de frameworks ágiles: Scrum, XP, FDD, Crystal y ATDD [PPT_02 p. 8].
6. **Lean.** Nace en Toyota (manufactura). Busca maximizar el valor para el cliente con el mínimo de recursos: todo lo que no agrega valor es desperdicio. Su motor es la mejora continua del proceso [CLASE_12 §1; RES_Completo p. 35].
7. **Los 7 principios Lean** (versión de la cátedra): eliminar desperdicios, amplificar el aprendizaje, embeber la integridad conceptual, diferir compromisos, dar poder al equipo, ver el todo y entregar lo antes posible [PPT_10 p. 3].
8. **Desperdicio.** Tipo 1 = necesario (minimizarlo); tipo 2 = puro (evitarlo). Los 7+1 desperdicios de manufactura tienen su equivalente en el trabajo del conocimiento: trabajo parcialmente terminado, características extra, proceso extra, cambio de tareas, esperas, defectos y talento no utilizado [PPT_10 p. 5-7].
9. **Relación Lean-Ágil.** Lean es anterior y varios principios ágiles heredan de él: eliminar desperdicio ↔ simplicidad (p10); entregar rápido ↔ entregas frecuentes (p1, p3); dar poder al equipo ↔ equipos autoorganizados (p11); diferir compromisos ↔ aceptar cambios (p2) [RES_Completo p. 35-37; PDF p. 29].
10. **Cierre.** Diferencias de enfoque: Lean optimiza el flujo y es aplicable a toda la organización; Ágil es específico del software y se centra en la adaptación al cambio [PDF p. 28-29]. Ambas filosofías se bajan a frameworks: Scrum se basa en empirismo + pensamiento Lean [LIB_Scrum_Guide p. 4], y Kanban se basa en Lean [CLASE_12 §2]. En los requerimientos se ven como "justo a tiempo" [RES_Completo p. 40].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Proceso de control empírico | Ágil se basa en decidir a partir de la experiencia y de lo observado, no en predecir | PPT_07 p. 2 |
| Pilares del empirismo | Transparencia (el trabajo y el proceso visibles), inspección (revisar con frecuencia el avance y los artefactos) y adaptación (ajustar en cuanto hay un desvío) | PPT_07 p. 3; LIB_Scrum_Guide p. 5 |
| Ágil | Ideología con principios definidos; no es metodología ni proceso | PPT_02 p. 5 |
| Definición de Fowler | Compromiso útil entre ningún proceso y demasiado proceso; adaptable y orientado a las personas | PPT_02 p. 6-7 |
| Valores del Manifiesto | Los 4 "X sobre Y"; priorizan sin anular lo de la derecha | PPT_07 p. 5; RES_Completo p. 29 |
| 12 principios | Satisfacer al cliente con entregas tempranas; aceptar cambios; entregar seguido; negocio y técnicos juntos; individuos motivados; cara a cara; software funcionando como medida; ritmo sostenible; excelencia técnica; simplicidad; equipos autoorganizados; reflexionar y ajustar | PPT_07 p. 6 |
| Valores / principios / prácticas | Los valores son creencias, los principios son modelos mentales y las prácticas son comportamientos | PPT_07 p. 49; CLASE_03 §1 |
| Ser ágil vs hacer ágil | Aplicar ceremonias no te hace ágil; hace falta adoptar los valores | RES_Completo p. 157; CLASE_07 (Conclusión) |
| Filosofía Lean | Origen Toyota; maximizar el valor con el mínimo de recursos; lo que no agrega valor es desperdicio | CLASE_12 §1; RES_Completo p. 35 |
| 7 principios Lean | Eliminar desperdicios, amplificar aprendizaje, embeber integridad conceptual, diferir compromisos, dar poder al equipo, ver el todo, entregar lo antes posible | PPT_10 p. 3 |
| Desperdicio tipo 1 / tipo 2 | Necesario (minimizar) / puro (evitar) | PPT_10 p. 5 |
| Desperdicios en el trabajo del conocimiento | Trabajo parcialmente terminado, características extra, proceso extra, cambio de tareas / transferencia de conocimiento, esperas, cambio de contexto (seteo), defectos, talento no utilizado | PPT_10 p. 7 |
| Diferir compromisos | Postergar las decisiones irreversibles hasta el último momento responsable, cuando hay más información, sin caer en parálisis por análisis | CLASE_12 §1; RES_Completo p. 37 |
| Amplificar el aprendizaje | Volver explícito el conocimiento implícito y compartirlo con todo el equipo | CLASE_12 §1; RES_Completo p. 36 |
| Embeber la integridad | La calidad se construye desde el inicio, no se agrega al final | CLASE_12 §1; RES_Completo p. 36 |
| Ver el todo | Entender que el objetivo es generar valor para el negocio y no optimizar partes aisladas | CLASE_12 §1; RES_Completo p. 37 |
| Just in Time | Producir o analizar justo antes de que se necesite ("analice cuando lo necesite, no antes") | RES_Completo p. 35; PPT_02 p. 15 |
| Relación Lean-Ágil | Lean es previo; ambos orientados al cliente, a las personas motivadas, al cambio y a la mejora continua | RES_Completo p. 37 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10018 Lean/Kanban:** Kanban es la aplicación directa de Lean (pull, límite de WIP, JIT, ver el flujo). Es el salto más frecuente desde esta bolilla (Pl. L9, L15, L42, L44, L94).
- → **10006 Definidos vs empíricos:** el control empírico y sus pilares son la base de ágil. Piden ejemplos de transparencia, inspección y adaptación (Pl. L9).
- → **10001 Scrum:** Scrum se basa en empirismo y pensamiento Lean [LIB_Scrum_Guide p. 4]. Pilares por evento y valores de Scrum.
- → **10013 User Stories:** los principios 1, 2, 4, 6 y 11 están ligados a los requerimientos ágiles [PPT_02 p. 22]. Requerimientos JIT = eliminar desperdicio + diferir compromisos [RES_Completo p. 40].
- → **10009 Planificación de productos:** valor vs desperdicio y Lean Startup [PPT_04 p. 22-25].
- → **10003 Métricas:** la regla de oro ágil sale de los principios 1 y 7 [PPT_07 p. 43-44]; las métricas Lean son las de flujo.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Diferencias y similitudes entre filosofía Ágil y Lean | Similitudes: foco en el valor para el cliente, personas motivadas, adaptación al cambio, calidad y mejora continua. Diferencias: Lean es anterior y general (toda la organización), optimiza el flujo y elimina desperdicio; Ágil es específico del software y se centra en la adaptación y la colaboración | RES_Completo p. 37; PDF p. 28-29 (no hay filmina de cátedra que lo compare) | 3 — Pl. L60, L75, L81 |
| Principios agile y lean | Los 12 principios [PPT_07 p. 6] y los 7 Lean [PPT_10 p. 3], idealmente relacionándolos | PPT_07 p. 6; PPT_10 p. 3; RES_Completo p. 35-37 | Pl. L34 (bolilla), L47 (lo cortaron tras dos principios Lean) |
| Relacionar principios ágiles con principios Lean; puntualmente "diferir compromisos" | Diferir = decidir lo irreversible en el último momento responsable. En ágil se ve en el PB, que nunca está al 100 %, y se liga a los principios 2 (aceptar cambios) y 10 (simplicidad) | RES_Completo p. 37; CLASE_12 §1 | Pl. L56 |
| ¿Cuáles son los roles en Lean? | No hay roles definidos: Lean es una filosofía, no un framework | Pl. L124 (respuesta registrada) | Pl. L124 |
| Valores del manifiesto | Los 4 valores, aclarando que lo de la derecha también tiene valor | PPT_07 p. 5; RES_Completo p. 29-30 | Pl. L107 |
| Qué es el Manifiesto Ágil y mencionar los principios | Documento de 2001 que expresa la filosofía ágil: 4 valores y 12 principios | PPT_07 p. 4-6; RES_Completo p. 29 | Pl. L45 |
| Principios de Lean (dijo los 7+1 desperdicios y lo cortaron) | Principios: los 7 de PPT_10 p. 3. Los 7+1 desperdicios son el detalle de "eliminar desperdicios" | PPT_10 p. 3, 6-7 | WA t2 |
| Lean: objetivo y principios | Maximizar el valor para el cliente eliminando desperdicio; mejora continua; 7 principios | CLASE_12 §1; PPT_10 p. 3 | Pl. L94 |
| Ejemplos donde se apliquen adaptación, inspección y transparencia | Transparencia: PB, Sprint Backlog, tablero e incremento visibles. Inspección: daily, review y retro. Adaptación: ajuste del Sprint Backlog, del PB y del plan de mejora | PDF p. 38; LIB_Scrum_Guide p. 5, 10-11 | Pl. L9 |
| Kanban: por qué Lean lo usa | Kanban es un método de mejora continua basado en Lean: visualiza el flujo, limita el WIP (menos trabajo a medias y menos multitarea), es pull y JIT | CLASE_12 §2; RES_Completo p. 36 | Pl. L9, L15, L42, L44 |
| Para qué sirve el product backlog en el manifiesto ágil | Es la lista priorizada por valor que permite aceptar cambios (se agregan, repriorizan o quitan ítems en cualquier momento) y entregar primero lo más valioso (principios 1 y 2). Respuesta exacta no registrada | PPT_02 p. 14, 30 | Pl. L63 |
| Relación Lean-ágil; Kanban y relación Kanban-Scrum | Lean da el sustento (desperdicio, flujo); Kanban lo aplica; Scrum vs Kanban: timebox vs flujo, roles prescriptos vs no | RES_Completo p. 37, 156 | Pl. L18 |

## Trampas y errores que penalizan
- **"Ágil es una metodología".** No: es una ideología con principios; las metodologías o frameworks la implementan [PPT_02 p. 5].
- **"Ágil = no documentar" o "hacer todo por pedacitos".** Falso: se documenta lo que agrega valor, y ágil no es indisciplina [RES_Completo p. 29; PPT_02 p. 9-10].
- **Roles en Lean:** no hay roles definidos (Pl. L124).
- **Lista de principios incompleta.** El tribunal corta o insiste; llevar los 7 Lean y los 12 ágiles de memoria (Pl. L47; EXAMENES §6).
- **Mezclar las listas de desperdicios.** Decir los de software (trabajo a medias, características extra, cambio de tareas, etc.) y no solo los de manufactura. El "+1" es el talento no utilizado [PPT_10 p. 6-7].
- **"Lean considera que las estimaciones son desperdicio" (PDF p. 29).** Es más matizado: en Lean las estimaciones son opcionales y a veces pueden volverse desperdicio [RES_Completo p. 59].
- **Adaptación ≠ solo Daily.** En Pl. L86 marcaron mal "daily" como respuesta a en qué evento se aplica la adaptación y aceptaron "sprint review". Ojo: la Guía dice que todos los eventos son para inspeccionar y adaptar, y que la Daily adapta el Sprint Backlog [LIB_Scrum_Guide p. 8, 10]. Lo más seguro es decir que los cuatro eventos adaptan, y nombrar la review (adaptación del producto/PB) y la retro (del proceso).
- **Diferir compromisos ≠ no decidir.** Advierten sobre la parálisis por análisis [CLASE_12 §1].

## Erratas del material sobre este tema
- **Poppendieck:** los dos libros nombran distinto los 7 principios (2003: "Decide as late as possible", "Build integrity in"…; 2006: "Defer commitment", "Build quality in", "Respect people", "Optimize the whole"). Las PPT siguen la versión 2003 (ERRATAS, Bibliografía). Usar los nombres de PPT_10 p. 3.
- **Dos listas de desperdicios en la misma PPT:** PPT_10 p. 4 ("gastos en producción Lean": producción en exceso, stock, pasos extra, búsqueda de información, defectos, esperas, transportes) y p. 7 (equivalencias para el conocimiento). RES_Completo p. 35-36 sigue la de p. 4 (incluye "búsqueda de información"). PDF p. 27 da otra variante ("movimiento innecesario", "pasos extras"). Para el examen, usar PPT_10 p. 7. *(Discrepancia detectada al armar la ficha; no está en ERRATAS.)*
- **PDF p. 29:** "Lean considera desperdicio a las estimaciones" es más absoluto que la fuente [RES_Completo p. 59]. *(Detectado al armar la ficha.)*
- **RES_Breve:** no trae Scrum, Kanban ni métricas ágiles, así que no sirve para encadenar desde esta bolilla (ERRATAS).

## Dónde repasar (en orden)
1. PPT_07_Scrum_2020… p. 1-6 (empirismo, pilares, valores y 12 principios en imagen) y p. 49 (iceberg valores/principios/prácticas).
2. PPT_02_Requerimientos_Agiles_User_Stories p. 1-10 (qué es ágil, Fowler, frameworks, disciplina) y p. 21-22.
3. PPT_10_Lean_Kanban p. 2-7 (principios y desperdicios).
4. CLASE_12_Filosofia-Lean-y-Kanban_Meles § 1; CLASE_03 § 1.
5. Temas_que_mas_salen_en_el_final.pdf p. 27-29 (principios Lean, Lean vs Manifiesto) y p. 43-44 (valores y principios).
6. RES_Completo_2023 p. 29-37 (valores y principios explicados, filosofía ágil, Lean, relación) y p. 157-159 (ser vs hacer ágil; tradicional vs ágil).
7. LIB_Poppendieck_2003 p. 9-14 (principios) y p. 19-20 (siete desperdicios); LIB_Pressman p. 82-87 (manifiesto, agilidad) y p. 99-104 (desarrollo esbelto); LIB_Sommerville p. 74-79; LIB_Scrum_Guide_2020 p. 4 (empirismo + Lean).

## Huecos del material
- Las filminas del Manifiesto (PPT_02 p. 3-4 y PPT_07 p. 5-6) son imágenes: no hay texto en `_texto/`.
- Ninguna PPT de cátedra compara explícitamente Lean y Ágil; las diferencias salen del PDF p. 28-29, RES_Completo p. 37 y RES_Resumen ("Diferencias entre Lean y Agile").
- "Cuándo es aplicable ágil" (contexto complejo/Cynefin) solo aparece en RES_Completo p. 33; LIB_Cynefin_Mini_book está escaneado y sin transcribir.
