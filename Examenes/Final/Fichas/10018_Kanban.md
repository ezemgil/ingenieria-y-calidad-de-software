# Bolilla 10018 — Filosofía Lean / Kanban
Temas del programa: U2.6 · U2.2 · Veces sorteada: 5 (incluye Pl. L134 22/07/2026 y L179 02/12/2026) · Repreguntada en: 24 coloquios como 2º/3er tema. El número es de U2.6 e incluye las métricas de Kanban. Es el tercer "comodín" del final, detrás de SCM y de Scrum/Nexus. Las repreguntas de Lean se cuentan aparte en U2.2 y están infladas, porque muchas vienen junto con Kanban. Todo es aproximado, según EXAMENES.md §2-3.
Programa oficial: (U2.6) Framework Kanban en el contexto del desarrollo de software – Métricas Lean · (U2.2) Manifiesto Ágil / Filosofía Lean. La parte de Manifiesto Ágil se desarrolla en la bolilla 10015.

## Guion de exposición (5-8 min)
1. **Filosofía Lean como base.** Nace en Toyota: entregar el máximo valor al cliente eliminando todo lo que no lo agrega (desperdicio). Sus 7 principios son eliminar desperdicios, amplificar el aprendizaje, embeber la integridad conceptual, diferir compromisos, dar poder al equipo, ver el todo y entregar lo antes posible. [PPT_10 p. 2-3; RES_Completo p. 35-37]
2. **Desperdicios.** Los 7+1 de manufactura (el +1 es el talento no utilizado) se traducen a servicios basados en conocimiento: trabajo parcialmente terminado, características extra, proceso extra, cambio de tareas / transferencia de conocimiento, esperas, cambio de contexto, defectos y talento no utilizado. Hay desperdicio de tipo 1 (necesario: minimizarlo) y de tipo 2 (puro: evitarlo). [PPT_10 p. 4-7]
3. **Qué es Kanban.** Un **método** para definir, gestionar y mejorar servicios que entregan trabajo del conocimiento. La palabra "kan-ban" significa tarjeta señal. Su origen es el Just in Time de Toyota, inspirado en cómo los supermercados reponen el stock. No es una metodología ni un proceso de desarrollo: se empieza con lo que hacés ahora. Ojo con la trampa: Kanban (el método) no es lo mismo que kanban (la tarjeta). [PPT_10 p. 9-11; Temas_que_mas_salen p. 26]
4. **Valores y principios.** Nueve valores: transparencia, equilibrio, colaboración, foco en el cliente, flujo, liderazgo, entendimiento, acuerdo y respeto. Los principios son de dos grupos:
   - **Gestión del cambio**: comenzar con lo que hacés ahora, acordar la mejora por cambio evolutivo y fomentar el liderazgo en todos los niveles.
   - **Entrega de servicios**: enfocarse en las necesidades del cliente, gestionar el trabajo dejando que la gente se autoorganice y revisar la red de servicios y sus políticas.

   [PPT_10 p. 12-13]
5. **Las 6 prácticas generales.** Visualizar, limitar el WIP, gestionar el flujo, hacer explícitas las políticas, establecer ciclos de retroalimentación (cadencias) y mejorar colaborativamente / evolucionar experimentalmente. Desarrollar cada una en una línea. [PPT_10 p. 14-33, 42]
6. **El tablero y el WIP.** Se modela el proceso en columnas, de la Cola de Producto hasta En Producción, con subcolumnas "en progreso / hecho". Cada estado lleva un límite de WIP (en el ejemplo: 5, 4, 4, 4 y 2, total 19). Limitar el WIP convierte el sistema en **pull** en lugar de push: "dejá de empezar, empezá a terminar". Con el 100 % de la capacidad ocupada, el rendimiento es mínimo. [PPT_10 p. 16-23, 36, 40]
7. **Cómo aplicarlo.** Modelar el proceso, decidir la unidad de trabajo, definir tipos de trabajo con capacidad asignada según la demanda (ej. 60/30/10), fijar el WIP, definir políticas de calidad, atacar cuellos de botella, definir clases de servicio y fijar cadencias. [PPT_10 p. 24-26, 34-42]
8. **Clases de servicio.** Expreso (WIP 1, puede exceder el límite), fecha fija, estándar (FIFO si no hay expresos ni de fecha fija) e intangible. Cada clase tiene sus propias políticas y su color de tarjeta. [PPT_10 p. 29-32]
9. **Métricas Lean.** Lead time (vista del cliente), cycle time (vista interna), touch time, eficiencia del ciclo de proceso (Touch / Elapsed) y métricas orientadas a servicio. [PPT_10 p. 43-47]
10. **Cierre.** Qué principio Lean aplica cada práctica: el WIP elimina el trabajo a medias y el multitasking, visualizar expone las esperas, el pull da poder al equipo y gestionar el flujo permite entregar rápido. Comparar con Scrum: Kanban no prescribe roles, eventos ni iteraciones, limita el WIP por estado y no por sprint, y su tablero es persistente. [RES_Completo p. 156, 162; Kniberg-Skarin p. 41-42]

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Filosofía Lean | Enfoque originado en Toyota que busca maximizar el valor para el cliente con el mínimo consumo de recursos: todo lo que no agrega valor es desperdicio. | RES_Completo p. 35; CLASE_12 § 1 |
| 7 principios Lean | Eliminar desperdicios, amplificar el aprendizaje, embeber la integridad conceptual, diferir compromisos, dar poder al equipo, ver el todo, entregar lo antes posible. | PPT_10 p. 3 |
| Desperdicios (7+1) | En manufactura: talento no utilizado (el +1), inventario, movimientos, espera, transporte, defectos, sobreproducción y sobre-procesamiento. En software: trabajo parcialmente terminado, características extra, proceso extra, cambio de tareas / transferencia de conocimiento, esperas, cambio de contexto (seteo), defectos y talento no utilizado. | PPT_10 p. 6-7 |
| Tipos de desperdicio | Tipo 1, necesario: hay que minimizarlo. Tipo 2, puro desperdicio: hay que evitarlo. | PPT_10 p. 5 |
| Diferir compromisos | Postergar las decisiones irreversibles hasta el último momento responsable, para decidir con más información, sin caer en la parálisis por análisis. | CLASE_12 § 1; RES_Completo p. 37 |
| Kanban (método) | Método para definir, gestionar y mejorar servicios que entregan trabajo del conocimiento. Se empieza con lo que se hace ahora y se mejora en forma evolutiva. | PPT_10 p. 9, 13 |
| kanban (tarjeta) | Tarjeta señal (kan-ban). Viene del JIT de Toyota, que a fines de los 40 estudió la reposición de stock en supermercados. | PPT_10 p. 10-11 |
| Valores de Kanban | Transparencia, equilibrio, colaboración, foco en el cliente, flujo, liderazgo, entendimiento, acuerdo y respeto. | PPT_10 p. 12 |
| Principios de gestión del cambio | Comenzar con lo que hacés ahora (respetando roles y puestos), acordar la mejora mediante cambio evolutivo y fomentar el liderazgo en todos los niveles. | PPT_10 p. 13 |
| Principios de entrega de servicios | Enfocarse en las necesidades y expectativas del cliente, gestionar el trabajo dejando que la gente se autoorganice y revisar periódicamente la red de servicios y sus políticas. | PPT_10 p. 13 |
| 6 prácticas generales | Visualizar; limitar el trabajo en curso; gestionar el flujo; hacer explícitas las políticas; establecer ciclos de retroalimentación; mejorar colaborativamente y evolucionar experimentalmente. | PPT_10 p. 14 (imagen); Guía Kanban p. 6-7 |
| Visualizar | Mostrar el trabajo, su flujo y sus riesgos para que todos tengan la misma imagen. Habilita la cooperación y las decisiones rápidas. | PPT_10 p. 14-15 |
| Límite de WIP | Máximo explícito de ítems en progreso **en cada estado** del flujo. Equilibra la ocupación y asegura el flujo: con el 100 % de la capacidad ocupada, el rendimiento es mínimo. | PPT_10 p. 17-19 |
| Sistema pull (vs push) | El trabajo se "tira" cuando hay capacidad libre (porque se respeta el WIP), en vez de empujarse a la gente. "Dejá de empezar, empezá a terminar." | PPT_10 p. 14, 22; Temas_que_mas_salen p. 26 |
| Gestionar el flujo | Terminar el trabajo de la forma más fluida y predecible posible, a ritmo sostenido. Medir el flujo sirve para manejar las expectativas y para predecir. | PPT_10 p. 20-21 |
| Políticas explícitas | Acordadas por todos (incluidos los clientes) y expuestas a la vista. Tienen que ser pocas, sencillas, bien definidas, visibles, aplicables siempre y fáciles de modificar. Cubren reposición, criterio de "hecho" por actividad (pull), límites de WIP, clases de servicio y cadencias. | PPT_10 p. 27-28, 41 |
| Clases de servicio | Expreso (WIP 1, puede exceder el WIP y deja lo demás en espera), fecha fija (puede pasar a expreso si la fecha peligra), estándar (FIFO, priorizado por valor de negocio) e intangible. Cada una tiene su color y sus políticas. | PPT_10 p. 29-32 |
| Tipos de trabajo / asignación de capacidad | Requerimientos, defectos, mantenimiento, solicitudes… La capacidad se reparte según la demanda (ej. casos de uso 60 %, mantenimiento 30 %, defectos 10 %). | PPT_10 p. 25-26 |
| Cadencias (ciclos de retroalimentación) | Team Kanban Meeting (diaria: el estado del trabajo, no de los trabajadores), Team Retrospective (quincenal o mensual) y Team Replenishment Meeting (semanal o a demanda: elegir qué sigue). | PPT_10 p. 42 (imagen) |
| Mejorar colaborativamente | Mejorar con experimentos basados en el método científico, en entornos donde fallar es seguro. Si el experimento sale mal, se vuelve al estado anterior. | PPT_10 p. 33 |
| Métricas Lean de Kanban | Lead time (desde que se pide el ítem hasta que se entrega), cycle time (de inicio a fin del proceso), touch time (tiempo realmente trabajado), eficiencia = Touch / Elapsed, y métricas orientadas a servicio. | PPT_10 p. 44-47 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **Scrum (10001)**: es la comparación más pedida. Scrum tiene iteraciones de tiempo fijo, roles y eventos prescritos, WIP limitado por sprint, tablero que se limpia y velocidad. Kanban tiene flujo continuo, no prescribe roles, limita el WIP por estado, su tablero es persistente y usa lead time. [RES_Completo p. 156-157; Kniberg-Skarin p. 41-42, 52, 58]
- → **Filosofía Lean y Ágil (10015)**: Lean es anterior al Manifiesto y le aporta la base de flujo y desperdicio. Varios principios se corresponden: eliminar desperdicio con la simplicidad, entregar rápido con las entregas frecuentes, dar poder al equipo con los equipos autoorganizados. [RES_Completo p. 35-37; Temas_que_mas_salen p. 28-29]
- → **Métricas (10003)**: las métricas Lean (lead, cycle, touch, eficiencia). "¿Cuál se parece a la velocidad?": el throughput. [PPT_10 p. 43-47; PPT_11 p. 15-20]
- → **Testing ágil (10017)**: cómo se ve el testing en el tablero (columna "En Testing" con sus políticas de hecho) y quién lo hace (Pl. L61). [PPT_10 p. 23, 41]
- → **Procesos empíricos (10006)**: Kanban es empírico: inspecciona el flujo real y adapta las políticas. [CLASE_12 § 5]
- → **SCM / prácticas continuas**: el tablero de la cátedra modela "Listo para Build" y "Listo para Despliegue"; enlaza con CI/CD. [PPT_10 p. 23]

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| ¿Qué es Kanban y para qué sirve? ¿En qué hace foco? | Método para definir, gestionar y mejorar servicios de trabajo del conocimiento, basado en Lean. Visualiza el trabajo, limita el WIP y gestiona el flujo de punta a punta, centrado en el cliente. Hace foco en el **flujo**, no en tener ocupada a la gente. | PPT_10 p. 9, 18, 21 | Pl. L15, L28, L32b, L43, L44, L61, L74, L94; PDF p. 2 |
| Kanban: cómo funciona, por qué Lean lo usa, relación con Lean | Kanban aplica los principios Lean: limitar el WIP elimina el trabajo a medias y el multitasking, visualizar expone esperas y cuellos de botella, el pull es JIT, la mejora es continua (kaizen) y el valor se define desde el cliente. | RES_Completo p. 150-151, 162; CLASE_12 § 2 | Pl. L9, L15, L17, L42, L44, L94 |
| Prácticas de Kanban ("las 6"), todas | Visualizar, limitar el WIP, gestionar el flujo, hacer explícitas las políticas, establecer ciclos de retroalimentación y mejorar colaborativamente / evolucionar experimentalmente. | PPT_10 p. 14; Guía Kanban p. 6-7 | Pl. L15, L42, L43, L94, L106 |
| Políticas explícitas, con ejemplos (WIP, DoD); "todas las políticas"; políticas de calidad | Se acuerdan entre todos y quedan visibles: pocas, sencillas, bien definidas, aplicables siempre y modificables. Ejemplos: criterio de "hecho" de cada columna (pull), límites de WIP, reposición del tablero, clases de servicio y cadencias. | PPT_10 p. 27-28, 41 | Pl. L5, L9, L47; WA t1 |
| Dibujar o explicar el tablero; funcionamiento de las actividades en el tablero | Columnas del modelo de la cátedra: Cola de Producto, Análisis (en progreso / hecho), Desarrollo (en progreso / hecho), Listo para Build, En Testing (en progreso / listo para despliegue) y En Producción. Cada etapa tiene su WIP. Las tarjetas avanzan de izquierda a derecha por pull. | PPT_10 p. 23, 36, 40 | Pl. L8, L15, L32b; WA t2; PDF p. 2 |
| ¿Cómo se llama la primera columna del tablero? | En el modelo de la cátedra, **"Cola de Producto"**. El alumno contestó "product backlog" y no se registró si estaba bien; en la filmina de métricas aparece como "Backlog". | PPT_10 p. 23, 40; PPT_11 p. 16 | Pl. L28 |
| ¿Qué significa el límite de WIP? ¿El backlog también se limita? | Es el máximo de ítems por estado del flujo. En el ejemplo de la cátedra, la Cola de Producto **sí** tiene límite (WIP 5 de un total de 19); RES_Completo propone limitar el WIP de la columna backlog para diferir compromisos. | PPT_10 p. 19, 40; RES_Completo p. 162 | Pl. L56 (respuesta no registrada) |
| ¿El WIP aplica a todas las columnas? | Sí: se asignan límites explícitos **en cada estado** del flujo. En el ejemplo, la última columna (En Producción) no tiene límite. | PPT_10 p. 19, 40 | Pl. L106 (respuesta registrada: sí) |
| Push vs pull; explicar el WIP | Push: se empuja trabajo a la gente sin importar su capacidad, y aparecen atascos. Pull: cada uno toma la siguiente tarjeta cuando tiene capacidad (cuando su columna está por debajo del WIP). Limitar el WIP es lo que crea el pull. | PPT_10 p. 18-22; Temas_que_mas_salen p. 26 | Pl. L15; WA t2 |
| Métricas de Kanban (a veces "solo nombrarlas") | Lead time, cycle time, touch time, eficiencia del ciclo de proceso y métricas orientadas a servicio. Lead time: desde que se pide hasta que se entrega. Cycle time: de inicio a fin del proceso. | PPT_10 p. 43-47 | Pl. L25, L28, L32b, L56, L61, L63, L74, L125; PDF p. 2, p. 15 |
| ¿Qué métrica de Kanban se parece más a la velocidad de Scrum? | El **throughput o tasa de entrega**: ítems terminados por unidad de tiempo. Kniberg la llama "velocity (= throughput)". No está en las PPT. | Guía Kanban p. 13; Kniberg LftT p. 55; Kniberg-Skarin p. 58 | Pl. L61 (sin respuesta registrada) |
| Diferencias y similitudes Scrum vs Kanban (eventos, métricas, roles) | **Diferencias**: Scrum tiene sprints de tiempo fijo, compromiso por iteración, 3 responsabilidades, eventos prescritos, WIP limitado por sprint, tablero que se limpia, velocidad y burndown. Kanban no prescribe roles ni eventos, limita el WIP por estado, tiene tablero persistente, permite agregar trabajo si hay capacidad y usa el lead time como métrica. **Similitudes**: los dos son empíricos, usan pull, limitan el WIP y son transparentes. | RES_Completo p. 156-157; Kniberg-Skarin p. 41-42, 44-69 | Pl. L16, L18, L25, L44, L74, L81, L101; PDF p. 2 |
| Principios Lean; relacionar principios ágiles con Lean; "diferir compromisos" | Los 7 principios (PPT_10 p. 3). Diferir compromisos es decidir en el último momento responsable, con más información; se corresponde con el principio ágil de aceptar cambios aun tarde y con el Product Backlog que se completa progresivamente. | PPT_10 p. 3; RES_Completo p. 37; CLASE_12 § 1 | Pl. L18, L56; WA t2 (7+1 desperdicios); PDF p. 2-3 |
| ¿Cuáles son los roles en Lean? | No hay roles definidos. Kanban tampoco prescribe roles: respeta los roles y puestos actuales. | PPT_10 p. 13; CLASE_12 § 5 | Pl. L124 (respuesta registrada: no hay) |
| ¿Cómo se visualiza y aplica el testing en el tablero Kanban? ¿Quiénes lo hacen? | Como una etapa más ("En Testing": en progreso / listo para despliegue) con su WIP y su política de "hecho". Lo hace el equipo, que toma las tarjetas por pull. | PPT_10 p. 23, 40-41. La parte de "quién" es una deducción, sin fuente explícita | Pl. L61 |
| Clases de servicio (probable) | Expreso, fecha fija, estándar e intangible, cada una con sus políticas (WIP, color, prioridad, forma de entrega). | PPT_10 p. 29-32 | (probable) |
| Scrumban (probable) | El PDF de temas lo nombra junto con la comparación Scrum vs Kanban, pero no hay desarrollo en las PPT ni en las CLASE. | Temas_que_mas_salen p. 2. Sin desarrollo en el material de cátedra; ver Anderson-Carmichael | (probable) |

## Trampas y errores que penalizan
- **Kanban vs kanban**: el método se escribe con mayúscula y la tarjeta señal, con minúscula. [Temas_que_mas_salen p. 26; PPT_10 p. 10]
- **"Kanban es una metodología / un proceso de desarrollo"**: no. Es un método de mejora que arranca con lo que hacés ahora. [PPT_10 p. 9, 13; RES_Completo p. 150]
- **"El WIP solo va en 'en progreso'"**: se limita **cada estado** del flujo; en el ejemplo de la cátedra, también la Cola de Producto. [PPT_10 p. 19, 40; Pl. L106]
- **Listas incompletas**: piden "las 6 prácticas" y "todas las políticas". Las prácticas son 6 en la cátedra y en la Guía (no 5): se suele olvidar "ciclos de retroalimentación". [PPT_10 p. 14]
- **"Kanban tiene roles / eventos como Scrum"**: no los prescribe. Hay cadencias sugeridas, pero no son obligatorias. [CLASE_12 § 5; PPT_10 p. 42]
- **Confundir lead y cycle time**: el lead arranca cuando el cliente pide y el cycle, cuando el proceso empieza el ítem. [PPT_10 p. 45]
- **Ocupar al 100 % es eficiente**: no. Con el 100 % de capacidad el rendimiento es mínimo (la autopista en hora pico). [PPT_10 p. 17-18]

## Erratas del material sobre este tema
- **Eficiencia del ciclo de proceso.** La cátedra dice **Touch Time / Elapsed Time** (PPT_10 p. 46; PPT_11 p. 18). CLASE_12 § 3, CLASE_13 § 3, RES_Completo p. 81 y Temas_que_mas_salen p. 15 dicen Touch / Lead [ERRATAS_Y_HUECOS]. RES_Completo p. 80 trata "elapsed" como sinónimo de lead time; Kniberg (Lean from the Trenches p. 64) lo define como el tiempo que tarda la feature en cruzar el tablero (cycle time). Usar la fórmula de la PPT.
- **Lead time según la Guía oficial de Kanban**: lo cuenta desde el **punto de compromiso** (Guía p. 13); la PPT, desde que se pide el ítem (PPT_10 p. 45). Usar la PPT.
- **Principios de Kanban.** Temas_que_mas_salen p. 26 lista 4 "principios rectores" que mezclan los de gestión del cambio con "gestionar el trabajo, no a las personas". La cátedra los presenta como **3 de gestión del cambio + 3 de entrega de servicios** (PPT_10 p. 13). Los "principios directores" de RES_Completo p. 154 (sostenibilidad, orientación al servicio, supervivencia) vienen de Anderson-Carmichael, no de la PPT. RES_Completo p. 155 está vacía (principios fundacionales) [ERRATAS_Y_HUECOS].
- **Los 7 principios Lean.** Los dos libros de Poppendieck los nombran distinto; las PPT siguen la versión de 2003 [ERRATAS_Y_HUECOS]. Usar los nombres de PPT_10 p. 3.
- **Desperdicios.** CLASE_12 § 1 y Temas_que_mas_salen p. 27 dan listas propias (por ejemplo "movimiento innecesario", "re-trabajo"). La lista de cátedra está en PPT_10 p. 7, que en la fila de "Transporte" pone dos desperdicios: cambio de tareas y transferencia de conocimiento.

## Dónde repasar (en orden)
1. `U2_Gestion_Lean_Agil/U2.6_Kanban_Metricas_Lean/PPT_10_Lean_Kanban.pdf` p. 1-47 completa (Lean p. 2-7; Kanban p. 8-13; prácticas p. 14-33; cómo aplicar p. 34-42; métricas p. 43-47). Las p. 6, 14 y 42 son imagen: ver el PDF.
2. `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/PPT_11_Metricas_en_los_Diferentes_Enfoques.pdf` p. 15-20.
3. `U2_Gestion_Lean_Agil/U2.6_Kanban_Metricas_Lean/CLASE_12_Filosofia-Lean-y-Kanban_Meles.md` (todo; ojo con la eficiencia).
4. `U2_Gestion_Lean_Agil/U2.6_Kanban_Metricas_Lean/LIB_Guia_Oficial_Metodo_Kanban_2021_ES.pdf` p. 3-14 (Guía oficial: principios, prácticas, tableros, métricas).
5. `Examenes/Final/Temas_que_mas_salen_en_el_final.pdf` p. 2-3 (preguntas) y p. 26-29 (Kanban, Lean, Lean vs Ágil).
6. `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` p. 35-37 (Lean), p. 80-81 (métricas), p. 150-154 (Kanban), p. 156-157 (Scrum vs Kanban), p. 162 (principios Lean ↔ prácticas Kanban).
7. `U2_Gestion_Lean_Agil/U2.5_Scrum_Nexus_Metricas_Agiles/LIB_Kniberg_Skarin_Kanban_y_Scrum.pdf` p. 29-69 · `LIB_Anderson_Carmichael_2016_Kanban_Esencial_Condensado.pdf` p. 12-36 · `LIB_Poppendieck_2003_Lean_Software_Development.pdf` p. 9-26.

## Huecos del material
- **Filminas en imagen.** PPT_10 p. 6 (7+1 desperdicios), p. 14 (las 6 prácticas generales) y p. 42 (cadencias) no tienen texto en `_texto/`; para esta ficha se rasterizaron y se transcribieron arriba.
- **Scrum vs Kanban** no tiene filmina de cátedra: las fuentes son RES_Completo p. 156-157 y Kniberg-Skarin.
- **Throughput, CFD y Ley de Little** no están en las PPT: ver Guía oficial p. 13 y Anderson-Carmichael p. 22-25, 43-48.
- **Scrumban** solo aparece nombrado en Temas_que_mas_salen p. 2.
- **Principios fundacionales de Kanban**: RES_Completo p. 155 está vacía.
