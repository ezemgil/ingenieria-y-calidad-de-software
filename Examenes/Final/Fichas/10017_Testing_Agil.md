# Bolilla 10017 — Testing de Software en ambientes ágiles
Temas del programa: U4.6 · Veces sorteada: 13 (incluye Pl. L181 16/12/2026, Pl. L138 22/07/2026, L164 05/08/2026 y L165 02/12/2026; es la **bolilla más sorteada**; uno de los sorteos, Pl. L15, es dudoso) · Repreguntada en: 13 coloquios (según EXAMENES.md §2; conteo aproximado)
Programa oficial: Testing en ambientes Ágiles.

> **Sobre las fuentes.** PPT_08b_Agile_Testing es casi todo imágenes: el manifiesto, los cuadrantes, la pirámide y el rol del tester no tienen texto extraíble. Para esta ficha:
> (a) seguí la indicación de usar **CLASE_11** y **Crispin & Gregory** (cuadrantes en p.138-140, pirámide en p.316-317);
> (b) además extraje las imágenes de PPT_08b con `_index/_build/tools/pdfimg.js` (a un directorio temporal, sin tocar ROOT) y las miré. Las citas "PPT_08b p.N (imagen)" vienen de esa lectura. **Conviene que alguien las confirme abriendo el PDF.**

## Guion de exposición (5-8 min)
1. **Arranque: qué cambia.** Todo lo tradicional (niveles, proceso, caja negra y blanca) sigue valiendo, pero el testing deja de ser una **fase** al final y pasa a ser una **actividad continua** dentro de cada iteración [CLASE_11 §1]. En el tradicional, el testing es una etapa de la cascada; en ágil corre en paralelo con la codificación y la corrección de bugs durante la iteración [PPT_08b p.11-12 (imagen)].
2. **Manifiesto de testing (valores).** Testing a lo largo del proyecto, por sobre testing al final. Prevenir bugs, por sobre encontrarlos. Entender (ser tester), por sobre chequear funcionalidad. Ayudar a construir el mejor sistema, por sobre romperlo. Responsabilidad de todo el equipo por la calidad, por sobre la del tester [PPT_08b p.4-9 (imágenes); PDF p.18].
3. **Los 9 principios.** El testing se mueve hacia adelante en el proyecto. El testing no es una fase. Todos hacen testing. Reducir la latencia del feedback. Las pruebas representan expectativas. Mantener el código limpio y corregir los defectos rápido. Reducir la sobrecarga de documentación de las pruebas. Las pruebas son parte del "done". Pasar de probar al final a desarrollar conducido por pruebas [PPT_08b p.13].
4. **Las 6 prácticas concretas.** Pruebas de unidad e integración automatizadas. Regresión de sistema automatizada. Pruebas exploratorias. TDD. ATDD. Control de versión de las pruebas junto con el código [PPT_08b p.14].
5. **El rol del tester ágil.** Prepara y mantiene el ambiente de pruebas, arma los casos y datos de las historias del sprint, valida el "Done", registra bugs, acepta la historia con el PO y lleva métricas de calidad. Al PO lo ayuda con los criterios de aceptación y con las dependencias [PPT_08b p.15 (imagen)]. Desafíos culturales: cultura organizacional, barreras, cómo introducir el cambio y las expectativas de la gerencia [PPT_08b p.16 (imagen); CLASE_11 §3; Crispin p.77-112].
6. **Cuadrantes del testing ágil.** Hay dos ejes: de cara al negocio o a la tecnología, y si apoyan al equipo o critican el producto. Q1 (unitarias y de componentes) es automatizado. Q2 (funcionales, ejemplos, story tests, prototipos, simulaciones) es automatizado y manual. Q3 (exploratorio, escenarios, usabilidad, UAT, alfa y beta) es manual. Q4 (performance, carga, seguridad, "-ilidades") usa herramientas. **La numeración no indica el orden** en que se hacen [PPT_08b p.17 (imagen); Crispin p.138-140; CLASE_11 §4].
7. **Pirámide.** En la ágil, la base son muchas pruebas unitarias automatizadas; arriba van las de integración y sistema, las funcionales y de aceptación, las de UI, y en la punta lo manual [PPT_08b p.18 (imagen); Crispin p.316-317, de Mike Cohn]. La tradicional está **invertida** y sirve para "buscar bugs" (80-90 % GUI end-to-end y 1-5 % unitarias); la ágil sirve para "prevenir bugs" (80-90 % unitarias, 5-15 % aceptación, 1-5 % GUI) [PPT_08b p.20 (imagen)].
8. **Automatización.** Da ejecución rápida, reusabilidad, mayor cobertura, precisión y alcance, y reduce costos [PPT_08b p.22]. Sin pruebas unitarias y de integración automatizadas, la integración continua no se sostiene [CLASE_11 §5].
9. **TDD y ATDD.** TDD es una técnica (de **desarrollo**) que combina test first y refactoring, por lo general con pruebas unitarias [PPT_08b p.24, p.27 (imagen)]. Ciclo Red → Green → Refactor y las 3 leyes de R. C. Martin [PPT_16 p.7-9; PPT_08b p.26]. Con TDD el QA pasa de reactivo a proactivo [PPT_16 p.3]. ATDD aplica la misma idea a las pruebas de aceptación, que salen de los criterios de aceptación de la user story [PPT_08b p.14; PPT_02 p.39, p.44].
10. **Cierre.** Relacionalo con el resto: las pruebas son parte de la DoD; el tester forma parte del tablero, no tiene una columna propia [PPT_08b p.13, p.5 (imagen)]; y la regresión automatizada habilita las prácticas continuas [CLASE_11 §2, §5].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Testing ágil | El testing como actividad continua de todo el equipo dentro de la iteración. Los conceptos tradicionales siguen valiendo | CLASE_11 §1; PPT_08b p.13 |
| Testing tradicional vs ágil | Tradicional: fase al final de la cascada, para buscar bugs, con pirámide invertida. Ágil: actividad continua para prevenir bugs, con pirámide de base unitaria | PPT_08b p.5, p.11-12, p.20 (imágenes) |
| Manifiesto de testing (5 valores) | A lo largo del proyecto > al final; prevenir > encontrar; entender > chequear; construir el mejor sistema > romperlo; responsabilidad del equipo > del tester | PPT_08b p.4-9 (imágenes); PDF p.18 |
| 9 principios | No es una fase; todos hacen testing; menos latencia de feedback; las pruebas representan expectativas; código limpio; menos documentación; las pruebas son parte del done; conducido por pruebas | PPT_08b p.13 |
| 6 prácticas | Unidad e integración automatizadas; regresión de sistema automatizada; exploratorias; TDD; ATDD; pruebas versionadas junto con el código | PPT_08b p.14 |
| Enfoque de equipo completo (whole-team) | La calidad es responsabilidad de todo el equipo; el tester es un rol dentro del equipo | PPT_08b p.9 (imagen), p.15; Crispin p.43-58 |
| Rol del tester ágil | Ambiente de pruebas, casos y datos de las historias, validación del Done, bugs, aceptación con el PO, métricas de calidad. Apoya al PO con los criterios de aceptación | PPT_08b p.15 (imagen) |
| Desafíos culturales | Cultura organizacional, barreras para el éxito, introducción del cambio, expectativas de la gerencia, "el cambio no es fácil" | PPT_08b p.16 (imagen); CLASE_11 §3 |
| Cuadrantes del testing ágil | Ejes negocio/tecnología y apoyo al equipo/crítica al producto. Q1 unitarias y de componentes (automatizadas); Q2 funcionales y story tests (automatizadas y manuales); Q3 exploratorio, usabilidad, UAT (manual); Q4 performance, seguridad, "-ilidades" (herramientas) | PPT_08b p.17 (imagen); Crispin p.138-140 |
| Q1-Q2 vs Q3-Q4 | Los de la izquierda **apoyan al equipo** a construir (son casi especificación y diseño). Los de la derecha **critican el producto** ya construido | Crispin p.138-140 |
| Pirámide de automatización | Base de unitarias y de componentes, que son las de mayor retorno. En el medio, aceptación y funcionales a nivel API. Arriba, GUI. En la punta, manual | PPT_08b p.18 (imagen); Crispin p.316-317 |
| Pirámide invertida (tradicional) | La mayoría de las pruebas son end-to-end por GUI y pocas son unitarias: orientada a buscar bugs | PPT_08b p.20 (imagen) |
| Beneficios de automatizar | Rapidez, reusabilidad, cobertura, precisión, alcance, reducción de costos | PPT_08b p.22 |
| TDD | Técnica de desarrollo que combina Test First Development y Refactoring, por lo general con pruebas unitarias | PPT_08b p.24; PPT_16 p.5 |
| Ciclo Red-Green-Refactor | Escribir un test que falla, escribir el código mínimo para que pase y refactorizar manteniendo el verde | PPT_16 p.7-9; CLASE_10 §7 |
| 3 leyes de TDD | No escribir código de producción sin un test que falle. No escribir más test que el necesario para que falle. No escribir más código que el necesario para que pase | PPT_08b p.26; PPT_16 p.8 |
| Refactoring | Transformación que preserva el comportamiento externo y mejora la estructura interna | PPT_16 p.12 |
| ATDD | Desarrollo guiado por pruebas de aceptación definidas con el PO o el usuario | PPT_08b p.14; CLASE_11 §2 |
| Pruebas exploratorias | Testing manual basado en la experiencia, para encontrar lo que lo automatizado no ve | PPT_08b p.14; CLASE_11 §2; PPT_08 p.33 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10010 Testing**: niveles, severidad y casos de prueba siguen valiendo (CLASE_11 §1). Suelen pedir los niveles después de la comparación (Pl. L101, L106).
- → **10021 Prácticas continuas**: sin automatización no hay CI, y la regresión automatizada es clave para el despliegue continuo (CLASE_11 §2, §5). Pl. L109 preguntó si están relacionadas con el testing.
- → **10013 User Stories**: los criterios de aceptación ayudan a derivar pruebas y las pruebas de aceptación van al dorso de la tarjeta (PPT_02 p.39, p.44-45). Eso conecta con ATDD y con los story tests de Q2.
- → **10001 Scrum**: "las pruebas son parte del done" (PPT_08b p.13). En la Sprint Review se inspecciona el incremento con los interesados (Scrum Guide p.11; WA t5).
- → **10018 Kanban**: el testing va en el tablero como actividad, sin columna propia de "testing" (PPT_08b p.5, imagen; Pl. L61).
- → **10008 Calidad**: TDD vuelve proactivo el aseguramiento (PPT_16 p.3). "Más pruebas no aumentan la calidad" (PPT_12 p.8).

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Diferencias entre testing ágil y tradicional (a veces antes de empezar) | Tradicional: fase al final, destructiva ("romper"), a cargo del tester, con feedback tardío y pirámide invertida (buscar bugs). Ágil: actividad continua, de todo el equipo, para construir el mejor sistema y prevenir bugs, con feedback rápido, mucha automatización y pirámide con base unitaria | PPT_08b p.5-9, p.11-13, p.20 (imágenes); PDF p.19 | Pl. L14, L45, L54, L68, L74, L94, L101, L106; WA t4, t5, t11 (11 coloquios) |
| "¿En el testing tradicional hay retroalimentación?" | Sí, pero tardía: llega con la evaluación y el reporte al final de la fase. Por eso uno de los principios ágiles es reducir la latencia del feedback | PPT_08 p.46; PPT_08b p.13 | Pl. L12 |
| Cuadrantes del testing ágil ("pregunta trampa muy frecuente") | Ver paso 6. Sumá: los ejes, quién automatiza qué y que **la numeración no es el orden de ejecución** | PPT_08b p.17 (imagen); Crispin p.138, p.316 | Pl. L22, L54, L74, L110; WA t4, t5; PDF p.2 |
| Manifiesto (valores), principios y prácticas | 5 valores, 9 principios y 6 prácticas (pasos 2-4). En Pl. L54, el alumno respondió "diferencias" con el manifiesto y los principios | PPT_08b p.4-9, p.13-14 | Pl. L45, L68, L74, L109 |
| "Cómo se visualiza y aplica [el testing] en el tablero Kanban y quiénes lo hacen; pilares del testing ágil" | Es una actividad de cada ítem, no una columna aparte ("Testing is an activity / I'm part of the board" frente a "Testing is a phase / I have my own column"). Lo hace todo el equipo. Los "pilares" probablemente sean los valores y principios | PPT_08b p.5, p.9 (imágenes), p.13 | Pl. L61 |
| "Si el testing se hiciera en Scrum, ¿en qué evento sería?" | Respuesta reportada: **Sprint Review**. Matiz: según la PPT, el testing es continuo durante el sprint y forma parte del Done. La review es donde se inspecciona el incremento con los interesados | WA t5; PPT_08b p.13; Scrum Guide p.11 | WA t5 |
| TDD; "¿TDD es una técnica de testing o de desarrollo?" | De **desarrollo**: test first + refactoring, guiado por pruebas | PPT_08b p.24, p.27 (imagen "metodología de desarrollo"); PDF p.18 | Pl. L57; PDF p.2 |
| Pirámide de automatización | Base unitaria (80-90 %), aceptación (5-15 %) y GUI (1-5 %) en la ágil, frente a la invertida tradicional | PPT_08b p.18, p.20 (imágenes); Crispin p.316-317 | PDF p.2 |
| "Prácticas continuas y si están relacionadas con el testing" | Sí: la CI exige pruebas unitarias y de integración automatizadas, y la entrega o el despliegue continuo exigen regresión automatizada | CLASE_11 §2, §5 | Pl. L109; WA t6 |
| Definición de testing (como arranque) | Proceso destructivo para encontrar defectos (PPT_08), y además el cambio de enfoque ágil hacia prevenir y construir | PPT_08 p.5; PPT_08b p.6, p.8 (imágenes) | Pl. L68, L74, L94, L109 |
| Rol del tester en equipos ágiles (probable) | Ver paso 5 | PPT_08b p.15 (imagen) | (probable) |
| ATDD y BDD (probable, figura en el PDF) | ATDD: pruebas de aceptación primero, a partir de los criterios. BDD: solo lo menciona Crispin | PPT_08b p.14; Crispin p.167, p.205-206 | PDF p.2 |

## Trampas y errores que penalizan
- **TDD es una técnica de desarrollo, no de testing** (PPT_08b p.27; PDF p.18).
- **Cuadrantes**: la numeración **no** indica la secuencia (Crispin p.138, p.316). Q3 es manual, Q4 usa herramientas y Q1 es automatizado (PPT_08b p.17). Crispin aclara que las "pruebas de aceptación" no son solo Q2: abarcan también Q3 y Q4 (p.140).
- **"El testing ágil no tiene testers"**: falso. El tester es un rol del equipo, con tareas propias (PPT_08b p.15).
- **No pongas una columna "Testing"** como fase en el tablero ágil (PPT_08b p.5).
- **Pirámide**: no la dibujes invertida. La base son las **unitarias** (PPT_08b p.18, p.20).
- **No es "no se documenta"**: es *reducir la sobrecarga* de documentación de las pruebas (PPT_08b p.13).
- **Lo tradicional no queda invalidado**: los niveles y técnicas siguen valiendo (CLASE_11 §1).
- **Te cortan rápido**: varios relatos dicen que los cortaron en los principios o en los cuadrantes (Pl. L45, L68, L74). Según EXAMENES.md §6, cortar suele indicar que el alumno sabe. Tené los cuadrantes listos para dibujar.

## Erratas del material sobre este tema
- **CLASE_11 §2** trae una lista parcial de principios. PPT_08b p.13 tiene los 9 completos y p.14 las 6 prácticas (en ERRATAS se dice "en imágenes", pero p.13-14 sí tienen texto). (ERRATAS)
- **CLASE_11 §1** da 4 "valores" del manifiesto e incluye "automatizar lo verificable", que **no** figura entre los 5 valores de PPT_08b p.5-9. Además le falta "testing a lo largo por sobre al final" y "entender por sobre chequear". *(No figura en ERRATAS; lo detecté al ver las imágenes.)*
- **PDF "Temas que más salen" p.22**: dice que la caja blanca "no ejecuta el código". Es incorrecto según PPT_08 p.34-35. Importa porque en ágil la cobertura unitaria es de caja blanca. *(No figura en ERRATAS.)*
- **PDF p.19**: la tabla de diferencias tradicional/ágil sale desordenada en el texto, pero el contenido coincide con PPT_08b.

## Dónde repasar (en orden)
1. PPT_08b_Agile_Testing p.3 (agenda), p.4-12 (manifiesto y tradicional vs ágil, imágenes), p.13-14 (principios y prácticas), p.15-21 (rol, cultura, cuadrantes, pirámides, niveles, imágenes), p.22-27 (automatización, TDD).
2. PPT_16_TDD p.3-13 (TDD, patrones, refactoring); PPT_17 p.1-7 (práctico de TDD); PPT_08 p.73-75.
3. PPT_02_User_Stories p.39-45 (criterios y pruebas de aceptación → ATDD).
4. CLASE_11_Testing-en-ambientes-agiles_Covaro §1-5; CLASE_10 §7.
5. Crispin & Gregory p.43-74 (whole-team, principios), p.137-148 (cuadrantes), p.297-317 (automatización y pirámide), p.129-130 (auditorías y CMMI).
6. Temas_que_mas_salen p.16-19; RES_Lascano_2023_Parcial2 p.9-11.

## Huecos del material
- **PPT_08b está en imágenes** en p.4-12 y p.15-21: el manifiesto, la comparación con el tradicional, el rol del tester, la cultura, los cuadrantes, las pirámides y los niveles. Las vi extrayendo las imágenes, pero `_texto/` no tiene ese contenido. Las referencias de respaldo en texto son CLASE_11 y Crispin p.138 y p.316. (ERRATAS)
- **BDD**: solo aparece en Crispin (p.167, p.205-206). (ERRATAS)
- **ATDD**: en las PPT solo se lo nombra. El desarrollo está en Crispin, caps. 8-9 (p.169-228).
- **"Pilares" del testing ágil** (Pl. L61): el material no usa ese término. No se sabe si apuntaba a los valores o a los principios.
