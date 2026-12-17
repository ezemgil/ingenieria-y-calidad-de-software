# Bolilla 10009 — Planificación de Productos en ambientes Lean-Ágiles
Temas del programa: U2.7 (más los niveles de planificación y el release planning de PPT_07, que el índice ubica en U2.5/U2.7) · Veces sorteada: 7 (Pl. L182 16/12/2026; Pl. L24, L28, L59, L63, L106, L168; Pl. L80 es duplicado) · Repreguntada en: 2 coloquios como subtema U2.7 (Pl. L34; WA t1), según EXAMENES.md §2. Conteos aproximados.
Programa oficial: U2 — "Gestión de Productos de Software – Planificación de Productos – Herramientas para Definición de Productos de Software: ▪ Lean UX ▪ Design Thinking".

> **Atención al enfoque.** En Pl. L106 (Meles) arrancar por el MVP fue considerado "no del tema": buscaba **niveles de planificación, sobre todo release planning, y entradas/salidas de un sprint**. En cambio, en Pl. L28, L59 y L63 (Covaro, Massano) el MVP fue el centro. La exposición tiene que cubrir **las dos patas**, y conviene arrancar por la planificación.

## Guion de exposición (5-8 min)
1. **Arranque: producto vs proyecto.** El proyecto es temporal; el producto evoluciona a lo largo de muchos releases [CLASE_05 §1; PDF p. 45]. ¿Por qué creamos productos? Para satisfacer al cliente, tener usuarios, ganar dinero o cambiar el mundo [PPT_04 p. 2]. Solo el 7 % de las funcionalidades se usa siempre y el 45 % nunca [PPT_04 p. 3].
2. **Evolución del producto (pirámide):** funcional → confiable → usable → conveniente → placentero → significativo. Entre usable y conveniente hay una "grieta" muy difícil de cruzar [PPT_04 p. 4].
3. **Ágil sí planifica, en varios niveles:** estrategia, portfolio, producto, release, iteración y día. Cada nivel tiene su horizonte, sus participantes, su foco y su entregable [PPT_07 p. 28-29; CLASE_07 §6].
4. **Portfolio y producto.** Idea → filtro estratégico/económico (go / no-go) → *envisioning*. Las salidas son la visión del producto, el PB y el roadmap. Entradas: idea inicial o pivotada, horizonte, fecha, presupuesto y umbral de confianza [PPT_07 p. 31-34].
5. **Release planning.** Entradas: visión, PB priorizado, roadmap y **velocidad**. Salidas: plan de release (rango de features con costo fijo, o rango de sprints/costos), MRFs y mapa de sprints. Se "corta" el PB por la velocidad (p. ej., velocidad 20 → qué entra en cada sprint) [PPT_07 p. 35, 37-38; CLASE_07 §6; CLASE_09 §2A]. Cadencia: release tras varios sprints, tras cada sprint o tras cada feature [PPT_07 p. 39].
6. **Iteración y día.** La Sprint Planning toma el PB refinado (qué) y produce el Sprint Backlog con tareas (cómo); la Daily replanifica cada 24 h [PPT_07 p. 40-41; LIB_Scrum_Guide p. 9-10]. Granularidad del PB: más grande que un release → más grande que un sprint → listo para un sprint → tareas [PPT_07 p. 30, 36].
7. **Valor vs desperdicio y Lean Startup.** La productividad se mide por averiguar qué es lo correcto a construir; ciclo Construir-Experimentar-Aprender [PPT_04 p. 22-25; CLASE_05 §2].
8. **MVP (Ries).** Versión de un producto nuevo que permite el máximo aprendizaje validado con el menor esfuerzo. Puede ir desde un smoke test hasta un prototipo (Dropbox: un video de 3 min). Errores comunes: confundirlo con MMF/MMP, olvidar lo "viable", no iterar [PPT_04 p. 18-21, 26-30].
9. **La familia de productos mínimos con el dinosaurio Lean/Agile.**
   - UVP → MVP → pivot (MVP2) → MMF (crecer con valor seguro) / MVF (feature "pionera", mini-MVP) → MMP = MMR1 → MMR2…n.
   - El dinosaurio carpaccio corta cada pieza en rebanadas: las US.
   
   [PPT_04 p. 5-17]
10. **Hipótesis y herramientas.** Supuestos de salto de fe: hipótesis de valor (tasa de retención) e hipótesis de crecimiento (tasa de referencia/NPS); audacia de cero [PPT_04 p. 32-37]. Preparar el MVP y matriz de priorización [p. 38-40]. Lean UX se apoya en Design Thinking, en los valores ágiles y en Lean Startup [LIB_Gothelf p. 25-27; RES_Completo p. 84-85]. **Cierre:** el plan es vivo y se adapta sprint a sprint según lo aprendido [PDF p. 46].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Gestión de producto vs de proyecto | El producto trasciende los proyectos y se gestiona por visión y valor; el proyecto, por la triple restricción | CLASE_05 §1; PDF p. 45 |
| Uso real de las funcionalidades | 7 % siempre, 13 % seguido, 16 % a veces, 19 % rara vez, 45 % nunca | PPT_04 p. 3 |
| Evolución de los productos | Pirámide funcional → confiable → usable → conveniente → placentero → significativo; la grieta usable/conveniente | PPT_04 p. 4 |
| Niveles de planificación | Portfolio (≥1 año, backlog de portfolio); Producto (varios meses+, visión/roadmap); Release (3-9 meses, plan de release); Iteración (1 semana a 1 mes, Sprint Goal + Sprint Backlog); Día (diaria) | PPT_07 p. 28-29 |
| Planificación de producto (envisioning) | Con la idea como entrada, crea la visión, el PB y el roadmap | PPT_07 p. 32-34 |
| Roadmap de producto | Planificación de alto nivel de los releases y las características en el tiempo | PPT_07 p. 33; CLASE_07 §6 |
| Release planning | Balancear alcance, fecha y presupuesto; entradas: visión, PB, roadmap, velocidad; salida: plan de release | PPT_07 p. 35, 37 |
| Cadencia | Release tras varios sprints, tras cada sprint o tras cada feature | PPT_07 p. 39 |
| Sprint Planning | Primera actividad del sprint: del PB (qué) al Sprint Backlog con tareas (cómo) | PPT_07 p. 40; LIB_Scrum_Guide p. 9-10 |
| Lean Startup | Maximizar el aprendizaje validado; ciclo Construir-Experimentar-Aprender; pivotar | PPT_04 p. 23-25; CLASE_05 §2 |
| MVP | Versión con el menor esfuerzo para aprender de clientes reales; cercana a un prototipo; no busca ganar dinero | PPT_04 p. 17-19 |
| MVF | Versión mini del MVP: una característica que se prueba con early adopters | PPT_04 p. 13, 20 |
| MMF | Pieza de funcionalidad más pequeña que se puede liberar y tiene valor; parte de un MMR/MMP | PPT_04 p. 11, 17 |
| MMP / MMR | MMP = primer release dirigido a early adopters (= MMR1). MMR = release con el menor conjunto de características que agrega valor nuevo | PPT_04 p. 16-17 |
| MRF | Característica mínima del release (en Rubin, una salida del release planning) | PPT_04 p. 15; PPT_07 p. 35 |
| Dinosaurio carpaccio | Cortar MVP/MMF/MVF en rebanadas finas (US) para bajar el riesgo de ejecución | PPT_04 p. 14 |
| Pivot | Cambiar de hipótesis o de rumbo usando lo aprendido (MVP2) | PPT_04 p. 9; CLASE_05 §2 |
| Supuestos de salto de fe | Los elementos más riesgosos del plan, de los que todo depende | PPT_04 p. 34 |
| Hipótesis de valor / crecimiento | Valor: ¿entrega valor una vez que lo usan? (retención). Crecimiento: ¿cómo lo descubren clientes nuevos? (referencia/NPS) | PPT_04 p. 35-37 |
| Audacia de cero | Con cero ingresos o clientes es más fácil recaudar, lo que incentiva a postergar el lanzamiento; la cátedra propone experimentar igual con el MVP | PPT_04 p. 32-33 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10013 User Stories:** el carpaccio produce US; el PB con su granularidad; INVEST, épicas, temas y spikes (Pl. L59 siguió por acá).
- → **10001 Scrum:** Sprint Planning, PO como dueño del PB, velocidad para el release plan. "¿Quién prioriza el PB?": el PO (PDF p. 47).
- → **10004 Estimaciones:** tamaño en SP y velocidad para el release planning [CLASE_07 §6; CLASE_09 §2].
- → **10015 Lean y Ágil:** valor vs desperdicio; "para qué sirve el PB en el manifiesto ágil" (Pl. L63).
- → **10007 Componentes de proyecto:** "¿en Agile existe el plan?", diferencias con el plan tradicional (WA t1).
- → **10018 Kanban:** en Pl. L28 y L63 siguieron con las métricas de Kanban.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| ¿Qué es el MVP y cuál es la diferencia con el producto mínimo comercializable? | El MVP busca aprendizaje validado con el menor esfuerzo (se parece más a un prototipo; no busca ganar). El MMP es el primer release comercial para early adopters (MMP = MMR1); busca "ganar" | PPT_04 p. 17, 21; PDF p. 46 | Pl. L28; PDF p. 46 |
| MVP: qué es, características, hipótesis que abarca, cómo se prepara; dinosaurio carpaccio para explicar MMF, MVF, etc. | Características: valor suficiente para usarlo/comprarlo, beneficio futuro para retener, ciclo de feedback. Hipótesis de valor y de crecimiento. Preparación: nicho, roadmap realista, competencia, pre-venta, testear suposiciones, resolver el problema correcto, foco en lo principal. Dinosaurio: guion paso 9 | PPT_04 p. 5-14, 19, 35, 38-39 | 2 — Pl. L59, L63 |
| Niveles de planificación, sobre todo planificación del release; entradas y salidas de un sprint | Niveles: tabla de PPT_07 p. 29. Release: entradas visión/PB/roadmap/velocidad → plan de release. Sprint: entra el PB refinado (ítems "listos", DoR) y la capacidad/velocidad; la planning produce el Sprint Backlog (Sprint Goal + PBIs + plan) y el sprint produce el incremento que cumple la DoD. Lo que esperaba exactamente la docente no quedó registrado | PPT_07 p. 15, 28-29, 35, 37, 40; LIB_Scrum_Guide p. 10, 13-14; CLASE_09 §2 | Pl. L106 |
| ¿Para qué sirve el product backlog en el manifiesto ágil? | Es la lista priorizada por valor que materializa el aceptar cambios y entregar primero lo más valioso (principios 1 y 2); nunca está al 100 %. Respuesta exacta no registrada | PPT_02 p. 14, 30; RES_Completo p. 40 | Pl. L63 |
| MVP (como repregunta, desde Lean/Ágil) | Ver primera fila | PPT_04 p. 17-21 | Pl. L34 |
| ¿En Agile existe el plan? Diferencias con el tradicional | Sí: se planifica en varios niveles y de forma continua; el plan no es un documento fijo inicial, se adapta con la velocidad real | PPT_07 p. 28-29; CLASE_07 §6 | WA t1 |
| ¿Qué pasa si en el MVP la hipótesis resulta falsa? | Se pivota: se ajusta la hipótesis o el rumbo con lo aprendido (MVP2) | PPT_04 p. 7-9; PDF p. 46-47 | PDF p. 46-47 |
| ¿Quién es el máximo responsable de priorizar el PB? | El Product Owner | PPT_02 p. 30; LIB_Scrum_Guide p. 7; PDF p. 47 | PDF p. 47 |
| Priorización del PB y release planning | PO ordena por valor; release planning por velocidad | PPT_07 p. 35, 37 | PDF p. 3 (ítem 14) |
| (probable) ¿Qué es Lean UX? ¿Y Design Thinking? | Lean UX: proceso iterativo basado en construir-medir-aprender; se apoya en Design Thinking, en los valores ágiles y en Lean Startup. Design Thinking: centrado en el usuario; pensamiento divergente/convergente; empatizar, definir, idear, prototipar, probar | LIB_Gothelf p. 25-27; RES_Completo p. 84-85 | (probable: está en el programa y nadie lo reportó) |
| (probable) ¿Qué es un MVF? ¿En qué se diferencia del MMF? | MVF = mini-MVP para probar una feature con alta incertidumbre; MMF = pieza mínima liberable con valor ya probado | PPT_04 p. 11-13, 20 | (probable) |

## Trampas y errores que penalizan
- **Irse solo al MVP.** Con Meles fue "fuera de tema" (Pl. L106). Cubrir niveles de planificación + release planning + entradas/salidas del sprint, además de la familia MVP.
- **MVP ≠ MMP.** El MVP aprende y el MMP/MMF "ganan"; confundirlos es el primer error común de la PPT [PPT_04 p. 21]. MMP = MMR1 [PPT_04 p. 17].
- **MVF vs MMF.** El "mini-MVP" es el **MVF**, no el MMF [PPT_04 p. 13, 20].
- **"El MVP tiene que ser software funcionando".** No: puede ser un smoke test o un video (Dropbox) [PPT_04 p. 26-29]. Pero "mínimo" no exime de lo "viable" [PPT_04 p. 21].
- **Métricas de las hipótesis.** Valor → tasa de retención; crecimiento → tasa de referencia/NPS [PPT_04 p. 35]. El PDF p. 46 habla de "tasa de adquisición u orgánica": usar la versión de la PPT.
- **Audacia de cero.** Usar la versión de la PPT (incentivo a postergar el lanzamiento), no la de CLASE_05 [PPT_04 p. 32-33].
- **Velocidad en el release planning.** Si no hay velocidad histórica, se usa una capacidad estimada y se ajusta con los sprints reales [CLASE_09 §2A].

## Erratas del material sobre este tema
- **CLASE_05 §3:** "el Release 1 es esencialmente el lanzamiento de un MVP". Según la PPT, el primer release comercial es el MMP = MMR1, y el MVP es previo y no comercial [PPT_04 p. 16-17] (ERRATAS). PPT_04 p. 15 escribe "Minimal Release Feature" y p. 17 "MMR".
- **RES_Completo p. 89:** llama "mini MVP" al MMF; en la PPT el mini-MVP es el MVF (ERRATAS).
- **RES_Breve:** confunde MMF con MMP (ERRATAS).
- **Audacia de cero:** CLASE_05 §4 la explica como el miedo de empresas con un nicho a arriesgar lo que tienen. PPT_04 p. 32-33 la explica como la facilidad de recaudar con "cero" que incentiva a postergar el lanzamiento (discrepancia anotada en TEMAS.md). Manda la PPT.
- **PDF p. 45** habla de "80-90 % del valor en el 10-20 % de las funciones"; la PPT da la torta 7/13/16/19/45 % [PPT_04 p. 3]. **PDF p. 46** mide la hipótesis de crecimiento con "tasa de adquisición u orgánica" en lugar de referencia/NPS. *(Detectado al armar la ficha.)*

## Dónde repasar (en orden)
1. PPT_04_Gestion_de_Productos_de_Software p. 2-41 (todo). Imágenes: p. 3 (torta de uso) y p. 16 (MVP → MMP → MMR2…n).
2. PPT_07_Scrum_2020… p. 28-41 (niveles, portfolio, producto, release, granularidad, cadencia, sprint planning, daily). Casi todo es imagen de Rubin: p. 29 tabla, p. 34-35 entradas/salidas, p. 37 corte por velocidad.
3. CLASE_05_Gestion-de-producto_Covaro §1-5 (con las erratas de arriba); CLASE_07 §6; CLASE_09 §2-3.
4. Temas_que_mas_salen_en_el_final.pdf p. 30-31 y 45-47 (respuesta modelo y repreguntas; ojo con las diferencias señaladas).
5. RES_Completo_2023 p. 81-90 (producto, MVP, hipótesis, Design Thinking, Lean UX, dinosaurio).
6. LIB_Gothelf_Lean_UX p. 23-36 (por qué Lean UX; tres fundamentos) y p. 75-92 (MVPs y experimentos); LIB_Cohn_2006 p. 34-63 (planning onion) y p. 168-221 (release planning).

## Huecos del material
- **Design Thinking:** solo hay una mención en Gothelf p. 25-26 y el desarrollo de RES_Completo p. 84-85. **Lean UX:** solo el libro de Gothelf. **Lean Startup:** solo PPT_04 y CLASE_05 (ERRATAS). Schneider (2017), bibliografía del programa, no está en la carpeta.
- Las filminas de planificación de PPT_07 (p. 30-39) son imágenes sin texto en `_texto/`; para verlas hay que rasterizarlas.
- No hay una definición de cátedra de "entradas y salidas de un sprint". Se arma con PPT_07 p. 15 y 40 y con la Guía Scrum.
