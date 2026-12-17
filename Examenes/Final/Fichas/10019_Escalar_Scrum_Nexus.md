# Bolilla 10019 — Frameworks para escalar Scrum / Nexus
Temas del programa: U2.5 (escala) · Veces sorteada: 5 (02/12/26 Pl. L175; 23/07/25 Pl. L44; 06/08/25 Pl. L52; 17/12/25 Pl. L64; 04/03/26 Pl. L126) · Repreguntada en: ~9 coloquios (Pl. L159; Pl. L31, L32a, L46, L55, L75; WA t6, t7, t9), según EXAMENES.md §2-3. Conteos aproximados; varios alumnos comentan que "a muchos les tomaron Nexus" (WA t9).
Programa oficial: U2 — "Frameworks SCRUM a nivel equipo y **escala** - Métricas Ágiles".

> **Material escaso: leer antes de estudiar.**
> - Para Nexus solo están **CLASE_08** (Covaro), **RES_Completo p. 71-76** y el resumen del PDF de temas (p. 32-34).
> - **La Guía Nexus 2020 no está en la carpeta**, aunque figura en la bibliografía del programa (Planificación 2026 p. 10).
> - **No hay PPT de cátedra sobre escalado**: hay clases grabadas 2021 "Framework para escalar Scrum" y "Nexus" (`00_Programa/Links_clases_grabadas_2021`).
> - De LeSS solo hay RES_Completo p. 73-76 (con un error en p. 74) y PDF p. 33-34. SAFe solo se nombra.

## Guion de exposición (5-8 min)
1. **Arranque: repaso mínimo de Scrum** (piden "responsabilidades, artefactos y ceremonias" antes de Nexus, Pl. L52): PO, SM y Developers; 5 eventos; 3 artefactos con su compromiso [CLASE_08 §1; PPT_07 p. 12-13].
2. **Por qué escalamos.** El Scrum Team tiene 10 personas o menos; si el producto necesita más gente, la Guía propone varios equipos cohesionados sobre el mismo producto, con el mismo Product Goal, PB y PO [LIB_Scrum_Guide p. 6]. Al trabajar varios equipos sobre el mismo producto aparecen dependencias e integración [CLASE_08 §2; RES_Completo p. 71; LIB_Sommerville p. 92-94].
3. **Qué es Nexus.** Framework de roles, eventos, artefactos y técnicas que vincula el trabajo de unos 3 a 9 equipos Scrum sobre **un único PB y un único producto**, para construir un **incremento integrado** "terminado". Hay un solo PO [CLASE_08 §2; RES_Completo p. 71]. No sirve para un portfolio de productos distintos [CLASE_08 §2].
4. **Dependencias que ataca:** de requerimientos (alcance superpuesto) y de conocimiento del dominio [RES_Completo p. 71].
5. **Nexus Integration Team (NIT).** Es el responsable de que haya un incremento integrado al menos una vez por sprint. Lo forman el PO, un SM y miembros del NIT, que suelen ser developers de los equipos; su trabajo en el NIT tiene prioridad [CLASE_08 §3; RES_Completo p. 71].
6. **Eventos.**
   - Refinamiento entre equipos: en Nexus se formaliza como evento, para transparentar y minimizar dependencias.
   - Nexus Sprint Planning: representantes y PO; Nexus Sprint Goal; después, la planning de cada equipo.
   - Nexus Daily Scrum: representantes, antes de las dailies de cada equipo, sin reemplazarlas.
   - Nexus Sprint Review: una sola, **reemplaza** a las reviews de los equipos.
   - Nexus Sprint Retrospective, en 3 pasos.
   
   [CLASE_08 §4; RES_Completo p. 72]
7. **Artefactos y compromisos.**
   - Product Backlog único → Product Goal.
   - Nexus Sprint Backlog, que resalta dependencias → Nexus Sprint Goal.
   - Incremento Integrado → **una sola DoD** (cada equipo puede ser más estricto, nunca menos).
   
   [CLASE_08 §5; RES_Completo p. 73]
8. **Qué cambia y qué no respecto de Scrum.**
   - Igual: PO (uno), PB (uno), DoD (una), duración del sprint y los timebox guiados por Scrum.
   - Nuevo: el NIT, el Nexus Sprint Backlog y los eventos "Nexus".
   
   [CLASE_08 §3-5; RES_Completo p. 71; Pl. L126]
9. **Otro framework: LeSS.** "Scrum a gran escala es Scrum". De 2 a 8 equipos, un PO, un PB, un sprint común y una DoD común. Eventos: Sprint Planning One/Two, daily por equipo, review común, retro por equipo + Overall Retrospective. LeSS Huge para más de 8 equipos, con Area Product Owners [RES_Completo p. 73-76; PDF p. 33-34]. SAFe solo se nombra [RES_Completo p. 71].
10. **Cierre.** Nexus mantiene el ciclo iterativo-incremental y el empirismo de Scrum (Pl. L75; LIB_Scrum_Guide p. 4). Las métricas ágiles (velocidad, capacidad, RTF) siguen aplicando, con el foco en el incremento integrado [PPT_07 p. 45-48].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Escalar Scrum | Usar varios equipos Scrum sobre un mismo producto cuando un equipo (≤10) no alcanza; genera dependencias | CLASE_08 §2; LIB_Scrum_Guide p. 6; RES_Completo p. 71 |
| Nexus | Framework que vincula a unos 3-9 equipos Scrum sobre un único PB para producir un incremento integrado | CLASE_08 §2; RES_Completo p. 71 |
| Regla de un solo producto | Todos los equipos del Nexus trabajan sobre un único producto (no un portfolio) | CLASE_08 §2 |
| Dependencias entre equipos | De requerimientos y de conocimiento del dominio | RES_Completo p. 71 |
| Nexus Integration Team (NIT) | Responsable de que haya un incremento integrado cada sprint; resuelve restricciones técnicas y no técnicas | CLASE_08 §3; RES_Completo p. 71 |
| Composición del NIT | PO + Scrum Master + miembros del NIT (a menudo developers de los equipos); el trabajo del NIT tiene prioridad | CLASE_08 §3 |
| PO en Nexus | Uno solo para el producto; maximiza el valor del trabajo integrado y gestiona el PB único; integra el NIT | RES_Completo p. 71; CLASE_08 §5 |
| Refinamiento entre equipos | Descomponer los PBI en rebanadas finas para transparentar y minimizar dependencias; en Nexus es un evento | CLASE_08 §4A; RES_Completo p. 72 |
| Nexus Sprint Planning | Representantes + PO coordinan el sprint; salen el Nexus Sprint Goal, los Sprint Goals y el Nexus Sprint Backlog; luego planifica cada equipo | CLASE_08 §4B; RES_Completo p. 72 |
| Nexus Daily Scrum | Representantes; se ocupa de la integración y las dependencias; complementa, sin reemplazar, la daily de cada equipo | CLASE_08 §4C; RES_Completo p. 72 |
| Nexus Sprint Review | Una única review del incremento integrado; reemplaza a las de cada equipo | CLASE_08 §4D; RES_Completo p. 72 |
| Nexus Sprint Retrospective | En 3 pasos: representantes (problemas globales) → retro de cada equipo → representantes (acciones globales) | CLASE_08 §4E; PDF p. 32-33 |
| Nexus Sprint Backlog | Consolida el trabajo de todos los equipos para resaltar dependencias; su compromiso es el Nexus Sprint Goal | CLASE_08 §5B; RES_Completo p. 73 |
| Incremento Integrado | La suma de todo el trabajo integrado; un único incremento con una DoD común | CLASE_08 §5C; RES_Completo p. 73 |
| LeSS | Scrum a gran escala (2-8 equipos): un PO, un PB, un sprint común, Sprint Planning One/Two, Overall Retrospective | RES_Completo p. 73-75; PDF p. 33-34 |
| LeSS Huge | Más de 8 equipos: áreas de requerimientos con Area Product Owners y Area Product Backlogs | RES_Completo p. 75-76; PDF p. 33 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10001 Scrum:** casi siempre piden repasarlo antes o después (Pl. L46, L52, L55; WA t7).
- → **10003 Métricas:** "¿qué métricas aplicarías en Nexus?", "¿RTF por equipo o por producto?" (Pl. L64, L32a).
- → **10013 User Stories:** DoR/DoD relacionados con INVEST (Pl. L126); el refinamiento entre equipos corta los PBI en rebanadas finas.
- → **10005/10006 Ciclos de vida:** Nexus usa un ciclo de vida iterativo e incremental (Pl. L75).
- → **10021 Prácticas continuas / 10002 SCM:** el incremento integrado exige integrar seguido. El NIT se ocupa de la infraestructura y las herramientas de integración (PDF p. 32). *El vínculo con CI no figura explícitamente en el material de cátedra.*
- → **10018 Kanban:** el siguiente tema que tomaron en Pl. L44.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Qué agrega Nexus a Scrum; ¿hay roles nuevos? ¿ceremonias nuevas? | Agrega el NIT (responsabilidad nueva), los eventos Nexus (refinamiento entre equipos, Nexus Planning, Nexus Daily, Nexus Review, Nexus Retro) y los artefactos Nexus Sprint Backlog e Incremento Integrado | CLASE_08 §3-5; RES_Completo p. 71-73 | 2 — Pl. L126; WA t7 |
| ¿Cuál es la diferencia entre el PO de Scrum y el de Nexus? | **Ninguna** (respuesta registrada con Covaro): hay un solo PO por producto, con la misma responsabilidad. En Nexus además integra el NIT | Pl. L126; CLASE_08 §3, §5 | Pl. L126 |
| Qué ceremonias y qué parte del equipo comparten los equipos de Nexus y cuáles son diferentes | Comparten: PO, PB, Product Goal, DoD, sprint, la Nexus Review (única) y los representantes en la Nexus Planning, Daily y Retro. Cada equipo mantiene su planning, su daily, su retro y su Sprint Backlog | CLASE_08 §4-5; RES_Completo p. 72-73 | Pl. L55 |
| Qué es Nexus, para qué sirve, por qué escalamos, artefactos, ceremonias, similitudes y diferencias con Scrum, NIT e incremento integrado | Ver guion, pasos 2-8 | CLASE_08; RES_Completo p. 71-73 | Pl. L44 (bolilla); PDF p. 4 (ítem 16) |
| ¿Conocés otro framework? LeSS: ceremonias y artefactos | LeSS: Sprint Planning One/Two, daily por equipo, review común, retro por equipo + Overall Retrospective, refinamiento; un PB, un incremento potencialmente entregable, una DoD común y un Sprint Backlog por equipo | RES_Completo p. 74-75 | Pl. L44 |
| Diferencias entre Nexus y LeSS y con Scrum; por qué se escala; qué cambia | Nexus agrega una capa de integración (el NIT) y eventos Nexus; LeSS busca "desescalar" la organización y mantener Scrum puro, con la coordinación a cargo de los equipos y sin un rol de integración. Escalas: Nexus 3-9 equipos; LeSS 2-8; LeSS Huge >8 | PDF p. 34; RES_Completo p. 71-75; CLASE_08 §2 | 2 — Pl. L31; WA t6 |
| Ceremonias y roles de Nexus; qué métricas aplicaría; el RTF ¿por equipo o por producto? | Métricas ágiles: velocidad, capacidad y RTF [PPT_07 p. 45-48]. **Sin fuente en el material** para la segunda parte; inferido: como hay un único incremento integrado, el RTF se mide sobre el producto integrado, mientras que velocidad y capacidad se manejan por equipo | PPT_07 p. 45-48; CLASE_08 §5C | 2 — Pl. L64; L32a |
| Nexus: qué es, roles, eventos, artefactos; qué ciclo de vida usa | Iterativo e incremental (hereda de Scrum) | Pl. L75; LIB_Scrum_Guide p. 4 | Pl. L75 |
| Responsabilidades, artefactos y ceremonias de Scrum; por qué escalamos; cambios respecto de Scrum | Ver guion, pasos 1-2 y 8 | CLASE_08 §1-2 | Pl. L52 (bolilla) |
| DoR y DoD (lo relacionó con INVEST) | DoR: entrada al sprint con INVEST como base. En Nexus, la DoD es única para el incremento integrado | PPT_07 p. 16-17; CLASE_08 §5C | Pl. L126 |
| Qué es Scrum, los eventos y qué es Nexus | Ver la ficha 10001 + guion, paso 3 | CLASE_08 | Pl. L46 |

## Trampas y errores que penalizan
- **PO de Nexus vs PO de Scrum.** La respuesta esperada fue "ninguna" (Pl. L126, Covaro). El PDF p. 33 trae una tabla de "diferencias" (cobertura, responsabilidad, NIT), pero aclara que siempre hay un solo PO por producto. No presentar al PO como un rol distinto.
- **Un solo de cada cosa:** un PB, un PO, una DoD y **un** incremento integrado por sprint, sin importar cuántos equipos haya [CLASE_08 §5; PDF p. 32].
- **Nexus Daily ≠ reemplazo de las dailies.** La Nexus Review **sí** reemplaza a las reviews individuales; la retro es en 3 pasos [CLASE_08 §4].
- **Refinamiento.** En Scrum es una actividad; en Nexus se formaliza como evento [CLASE_08 §4A].
- **El NIT no "hace el trabajo de los equipos":** asegura la integración, y su trabajo tiene prioridad sobre el del equipo de origen [CLASE_08 §3; PDF p. 32].
- **Nexus es para un solo producto**, no para un portfolio [CLASE_08 §2].
- **Cantidad de equipos:** 3 a 9 según CLASE_08 y RES_Completo; el PDF p. 32 dice 3 a 10. Decir "aproximadamente 3 a 9".

## Erratas del material sobre este tema
- **RES_Completo p. 74:** el texto del Product Owner de LeSS es una copia del de Scrum Master (ERRATAS). Lo correcto, según el mismo RES p. 73 y el PDF p. 33: un solo PO para todo el producto, que gestiona un único PB y prioriza con los equipos; en LeSS Huge aparecen los Area Product Owners.
- **Hueco registrado en ERRATAS:** Nexus solo aparece en CLASE_08, sin la Guía Nexus; de LeSS solo hay RES_Completo p. 74 (con error); SAFe no aparece.
- **PDF p. 32** dice "3 a 10 equipos" (CLASE_08 §2 y RES_Completo p. 71: 3-9) y que un equipo Scrum tiene "3 a 9 desarrolladores" (criterio de la Guía 2017; la Guía 2020 dice Scrum Team de 10 o menos, LIB_Scrum_Guide p. 6). *(Detectado al armar la ficha.)*
- **PDF p. 33** (tabla de diferencias del PO) contradice la respuesta aceptada en Pl. L126. *(Detectado al armar la ficha.)*
- **RES_Completo p. 74** atribuye a la daily de LeSS las "3 preguntas", que la Guía Scrum 2020 ya no prescribe. **RES_Completo p. 75-76** lista para LeSS Huge "un Product Manager" y "Area Product Manager" junto a "Area Product Owners", lo que es dudoso y no se puede contrastar sin fuente oficial de LeSS. *(Detectado al armar la ficha.)*

## Dónde repasar (en orden)
1. **No hay PPT de escalado.** Repasar primero la base Scrum: PPT_07_Scrum_2020… p. 9-17 y 45-48.
2. CLASE_08_Framework-para-escalar-Scrum-Nexus_Covaro §1-5 (fuente principal de cátedra).
3. LIB_Scrum_Guide_2020_ES p. 6 (cuándo reorganizar en varios equipos sobre el mismo producto) y p. 14 (varios equipos comparten una DoD).
4. Temas_que_mas_salen_en_el_final.pdf p. 32-34 (Nexus, PO, LeSS, comparación). Ojo con las diferencias señaladas arriba.
5. RES_Completo_2023 p. 71-76 (Nexus: responsabilidades, eventos, artefactos; LeSS y LeSS Huge).
6. Complementarios: LIB_Sommerville p. 92-96 (escalamiento de métodos ágiles: scaling up / scaling out); LIB_Kniberg_Scrum_y_XP p. 87-118 (múltiples equipos; "Scrum de Scrums" p. 107-108); LIB_Cohn_2006 p. 222-258 (cap. 18, planificación multi-equipo).

## Huecos del material
- **Falta la Guía Nexus (2020)**, que es bibliografía del programa (Planificación 2026 p. 10). Conviene conseguirla: es la fuente oficial para la cantidad de equipos, los eventos, el refinamiento entre equipos y la retro.
- No hay PPT de cátedra sobre escalado; solo las clases grabadas 2021 (links en `00_Programa/Links_clases_grabadas_2021`).
- LeSS: solo RES_Completo y PDF, sin fuente oficial. SAFe: solo el nombre.
- Métricas específicas de Nexus (¿RTF por equipo o por producto?): el material no lo trata.
