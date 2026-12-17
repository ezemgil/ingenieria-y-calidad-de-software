# Bolilla 10012 — Revisiones Técnicas del Software
Temas del programa: U4.5 · Veces sorteada: 3 · Repreguntada en: 7 coloquios (según EXAMENES.md §2; conteo aproximado, incluye V&V)
Programa oficial: Técnicas y Herramientas para la realización de revisiones técnicas del software.

## Guion de exposición (5-8 min)
1. **Marco: V&V.** Validación responde a "¿estamos construyendo el producto correcto?" y verificación, a "¿lo estamos construyendo correctamente?". La V&V abarca todo el ciclo de vida: empieza con la revisión de requerimientos, sigue con la de diseño y la inspección de código, y termina en la prueba [PPT_13 p.3-4].
2. **Falla, error y defecto.** Falla es una incorrección en un producto de trabajo, es decir, en la salida de cualquier actividad del ciclo [PPT_13 p.5]. Se llama **error** si se originó en el producto que se está inspeccionando y **defecto** si viene del producto predecesor. Por gravedad, las fallas son mayores, menores o cosméticas [PPT_13 p.8-11]. Las fallas existen por el ruido de comunicación y por los límites de la memoria (7±2) [PPT_13 p.6].
3. **Por qué revisar: costo.** Reparar una falla cuesta cada vez más según la etapa en que se encuentra (1-10-100) [PPT_13 p.7; CLASE_15 §1]. El retrabajo evitable es el 40-50 % del desarrollo [PPT_13 p.12]. La V&V se planifica y empieza temprano [PPT_13 p.7]. Principios: prevenir es mejor que curar, la retroalimentación enseña y no hay que perseguir la perfección [PPT_13 p.13].
4. **Dos enfoques complementarios: revisiones técnicas y pruebas** [PPT_13 p.14]. La revisión técnica es **V&V estática**: busca detectar y corregir defectos en etapas tempranas. Nació con Fagan en 1976. Se puede revisar cualquier representación legible y no hace falta ejecutar nada [PPT_13 p.15-16].
5. **Ventajas, desventajas y costos.** Encuentran muchos errores, admiten versiones incompletas y permiten evaluar otros atributos. En contra: cuesta introducirlas, cargan costo al inicio y parecen frenar. Costos: de infraestructura, operacionales y adicionales [PPT_13 p.17-18].
6. **Tipos.** El *walkthrough* (recorrida) es informal, con mínima sobrecarga, sirve para capacitar, no requiere preparación ni toma mediciones, y **no es FTR**. La *inspección* es formal, con checklists y mediciones, y busca remover todos los defectos con eficiencia [PPT_13 p.19-20, p.38]. Hay revisores sugeridos para cada tipo de documento [PPT_13 p.21]. En la práctica actual, la revisión de pares y los pull requests [CLASE_15 §3].
7. **Inspección: qué es y qué no es.** Es una actividad de garantía de calidad con objetivos claros: descubrir errores, verificar requisitos y estándares, lograr uniformidad y hacer los proyectos más manejables [PPT_13 p.23]. **No** sirve para buscar soluciones, aprobar productos ni evaluar personas [PPT_13 p.24].
8. **Roles**: autor, moderador, lector, anotador e inspector [PPT_13 p.26-27]. **Proceso**: planificación, visión general, preparación, reunión de inspección, corrección y seguimiento [PPT_13 p.28]. Decisión: aceptar sin cambios, rechazar o aceptar provisoriamente, más un informe [PPT_13 p.34].
9. **Datos de control.** La reunión dura **2 h como máximo** y hay tasas por operación (por ejemplo, 125 LOC/h en la inspección y un máximo de 250 LOC por inspección) [PPT_13 p.37]. Métricas: densidad de defectos, esfuerzo, esfuerzo por defecto y porcentaje de reinspecciones [PPT_13 p.22].
10. **Cierre.** Comparación: las pruebas son caras y no remueven errores temprano; los walkthroughs dan buenos resultados pero pocas métricas; las inspecciones dan los mejores resultados y un proceso controlado [PPT_13 p.39]. Puntos clave: revisar el producto y no al productor, cumplir la agenda y no resolver problemas en la reunión [PPT_13 p.40]. En ágil, los pull requests y code reviews [CLASE_15 §5].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Verificación | ¿Construimos el producto correctamente? Cumplimiento de especificaciones y estándares | PPT_13 p.4; CLASE_15 §2 |
| Validación | ¿Construimos el producto correcto? Que satisfaga la necesidad real del usuario | PPT_13 p.4; CLASE_15 §2 |
| V&V como proceso de ciclo de vida | Va de las revisiones de requerimientos y diseño a la inspección de código y la prueba. Se planifica, es cara y conviene arrancar temprano | PPT_13 p.4, p.7 |
| Producto de trabajo | Salida de cualquier actividad del ciclo de vida de desarrollo | PPT_13 p.5 |
| Falla | Término genérico: incorrección en un producto de trabajo | PPT_13 p.5; CLASE_15 §1 |
| Error vs defecto (cátedra) | Error: falla originada en el producto que se inspecciona, que se detecta en la misma etapa. Defecto: falla originada en un producto predecesor, que pasó a una etapa posterior | PPT_13 p.8; CLASE_15 §1 |
| Falla mayor / menor / cosmética | Mayor: puede causar una falla operacional o un resultado inesperado. Menor: es indeseable pero no causa una falla operacional. Cosmética: tipeo u ortografía, no cuenta como falla | PPT_13 p.8-11 |
| Retrabajo | El evitable representa el 40-50 % del desarrollo. Corregir tarde multiplica el costo (1-10-100) | PPT_13 p.7, p.12; CLASE_15 §1 |
| Revisión técnica | Proceso de V&V estático, sin ejecución, aplicable a cualquier representación legible, para detectar defectos temprano | PPT_13 p.15-16 |
| Walkthrough (recorrida) | Técnica estática en la que el diseñador o programador guía al equipo por el producto mientras los participantes preguntan y comentan. Es informal, sin mediciones y no es FTR | PPT_13 p.20, p.38 |
| Inspección | Revisión formal con roles, checklists y mediciones. Su objetivo es detectar y remover defectos | PPT_13 p.20, p.23 |
| Qué NO es una inspección | No busca soluciones, no aprueba productos y no evalúa a las personas | PPT_13 p.24 |
| Autor | Crea o mantiene el producto. Inicia el proceso eligiendo un moderador, le entrega el producto e informa el retrabajo y los defectos | PPT_13 p.27 |
| Moderador | Planifica y lidera, define los roles junto al autor, entrega el material 48 h antes, coordina la reunión y sigue los defectos | PPT_13 p.27 |
| Lector / Anotador / Inspector | El lector lee el producto en la reunión. El anotador registra los hallazgos. El inspector examina el producto antes de la reunión y registra su tiempo de preparación | PPT_13 p.27 |
| Proceso de inspección | Planificación → visión general → preparación → reunión → corrección → seguimiento | PPT_13 p.28 |
| Decisión e informe | Aceptar sin modificaciones, rechazar o aceptar provisoriamente. El informe dice qué se revisó, quién, qué se encontró y las conclusiones | PPT_13 p.34 |
| Métricas de inspección | Densidad de defectos (defectos / tamaño), total de defectos (mayores + menores), esfuerzo de inspección, esfuerzo por defecto, porcentaje de reinspecciones | PPT_13 p.22 |
| Duración y tasas | 2 h como máximo. Preparación de 100 LOC/h, inspección de 125 LOC/h y un máximo de 250 LOC por inspección | PPT_13 p.37 |
| Peer review / Pull Request | Revisión hecha por alguien del mismo rol. El pull request es la forma ágil habitual (CLASE). Las herramientas automáticas como SonarQube **no** son revisión técnica | CLASE_15 §3, §5 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10011 Auditorías**: es la comparación más pedida (Pl. L26, L52, L55, L59, L62, L82), con sus objetivos, roles, proceso y hallazgos.
- → **10010 Testing**: son el otro enfoque de la V&V (PPT_13 p.14). La revisión es estática y sirve para cualquier artefacto; el testing es dinámico y solo se aplica al código (PPT_13 p.16, p.39). Verificación y validación en el modelo en V (PPT_08 p.52-54).
- → **10008 Calidad/SQA**: las revisiones técnicas son técnicas de aseguramiento de producto y de proyecto (PPT_12 p.11). Las revisiones de calidad son el control de calidad (PPT_12 p.35).
- → **10017 / 10021 Ágil y CI**: los pull requests y code reviews como revisión técnica ágil (CLASE_15 §5). Las pruebas de proyecto incluyen las inspecciones (PPT_14 p.7).
- → **10003 Métricas**: densidad de defectos y métricas de inspección (PPT_13 p.22).

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Diferencia entre auditoría y revisiones | La revisión la hacen **pares** para encontrar fallas en un producto de trabajo, temprano y de forma estática. La auditoría la hace alguien **independiente** del proyecto, contrasta el proceso y el producto con lo comprometido y produce buenas prácticas, desviaciones y observaciones | CLASE_15 §4; PPT_13 p.15; PPT_14 p.4, p.34 | Pl. L26, L55, L59, L62, L82; WA t3 |
| Tipos de revisiones | Walkthrough (informal, no FTR) e inspección (formal, con checklists y métricas). Hoy, además, peer review y pull requests | PPT_13 p.20, p.38; CLASE_15 §3 | Pl. L26; WA t3 |
| "¿Hace énfasis en verificación o en validación?" y "ejemplo de validación" | Es V&V **estática** (PPT). Sobre todo verifica: revisa contra estándares y especificaciones. La validación se ve, por ejemplo, en las pruebas de aceptación del usuario o al entregar un release al PO (CLASE). Una revisión de requerimientos con stakeholders también apunta a la necesidad del cliente (PPT_13 p.9) | PPT_13 p.15, p.9; CLASE_15 §2 | Pl. L26 |
| Proceso de inspección: roles y etapas; ¿qué roles no puede ocupar la misma persona? | Roles: autor, moderador, lector, anotador e inspector. Etapas: planificación, visión general, preparación, reunión, corrección y seguimiento. Respuesta reportada: **autor e inspector**. El material no lo dice textualmente, pero lo respalda que hay errores que "se le pasan por alto" a quien los origina (PPT_13 p.16) | PPT_13 p.26-28, p.16 | Pl. L29 |
| Ejemplos de cuándo, dónde y cómo se aplican | Sobre cualquier producto legible (requerimientos, diseño, código, planes y casos de prueba), en varios momentos del desarrollo, con los revisores sugeridos para cada documento. Ejemplo ágil: un pull request antes del merge | PPT_13 p.16, p.21; CLASE_15 §3 | Pl. L36 |
| Diferencia entre validación y verificación | Verificación: producto correctamente, contra la especificación. Validación: producto correcto, contra la necesidad del usuario | PPT_13 p.4; PPT_08 p.52 | Pl. L43, L26 |
| Objetivo de las revisiones técnicas y diferencias con testing | El objetivo es detectar y corregir defectos en etapas tempranas. A diferencia del testing, es estática (no ejecuta), sirve para cualquier artefacto y es más barata porque encuentra temprano. El testing es dinámico, solo sobre código, caro y tardío | PPT_13 p.15-16, p.39 | WA t5 |
| "¿Los hallazgos que encuentra cada una son lo mismo?" (frente a la auditoría) | No. La revisión encuentra fallas (error/defecto; mayor, menor, cosmética) y emite un veredicto. La auditoría da buenas prácticas, desviaciones y observaciones | PPT_13 p.8, p.34; PPT_14 p.34 | Pl. L52 |
| "Tiempo máximo aconsejable para una reunión de inspección al revisar casos de prueba; justificar" | **2 horas**, porque exige un esfuerzo intelectual alto (la justificación es de RES). Para documentos, 140 líneas/h y un máximo de 280 líneas por inspección | PPT_13 p.37; RES_Completo p.131 | Sin_identificar 2024-10-25 inc. d |
| ¿SonarQube u otro análisis estático es una revisión técnica? (probable) | No: según la cátedra, la revisión técnica la hacen personas | CLASE_15 §3 | (probable) |
| ¿Se hacen inspecciones en Scrum? (probable) | Casi nunca las burocráticas. Sí se hacen revisiones técnicas: pull requests y code reviews | CLASE_15 §5 | (probable) |
| Métricas de una inspección (probable) | Densidad de defectos, esfuerzo, esfuerzo por defecto y porcentaje de reinspecciones | PPT_13 p.22 | (probable) |

## Trampas y errores que penalizan
- **El walkthrough es informal y no es FTR** (PPT_13 p.20). El PDF de alumnos lo llama "semiformal" (p.35-36): usá la PPT.
- **La inspección no resuelve problemas en la reunión**: solo se registran los hallazgos (PPT_13 p.24, p.40; CLASE_15 §4). Tampoco sirve para aprobar productos ni para evaluar personas.
- **No omitas la visión general ni la preparación** en los pasos (PPT_13 p.28). CLASE_15 las saltea.
- **Autor ≠ inspector** (Pl. L29).
- **Error vs defecto**: usá la definición de la cátedra, según dónde se originó o se detectó (PPT_13 p.8), y no la del IEEE.
- **La revisión técnica no ejecuta el programa** (PPT_13 p.16). No la confundas con el testing ni con las herramientas de análisis automático (CLASE_15 §3).
- **Inspección (par) vs auditoría (independiente)**: CLASE_15 §4.
- **Duración**: 2 h como máximo (PPT_13 p.37).

## Erratas del material sobre este tema
- **CLASE_15 §4** omite la visión general y la preparación individual entre los pasos. PPT_13 p.28 sí los incluye. (ERRATAS)
- **Error / defecto / falla**: la definición de la cátedra (PPT_13 p.8; CLASE_15 §1) es distinta de la de IEEE, ISTQB y Jorgensen, donde el error es la equivocación humana (Jorgensen p.34). **Para el examen, la de la cátedra.** (ERRATAS) Pressman p.382 se parece a la cátedra (error antes y defecto después de pasar a otra actividad), pero trata "defecto" y "falla" como sinónimos.
- **PDF "Temas que más salen" p.20** define la falla como "manifestación visible del defecto" en ejecución. Para la cátedra, la falla es el término genérico. *(No figura en ERRATAS.)*
- **CLASE_15 §3** describe el walkthrough como sentarse al lado de un compañero. La PPT lo define como una sesión en la que el autor guía al equipo y a otras partes interesadas por el producto (PPT_13 p.38). *(No figura en ERRATAS.)*
- **PPT_13 p.27**: la tabla de roles sale desordenada en el texto extraído. La asignación de esta ficha (autor/moderador/lector/anotador/inspector) coincide con RES_Completo p.130-131.

## Dónde repasar (en orden)
1. PPT_13_Revisiones_Tecnicas p.3-14 (V&V, falla, costos, principios), p.15-22 (revisiones técnicas, tipos, métricas), p.23-37 (inspección), p.38-40 (walkthrough, resumen, puntos clave).
2. PPT_08_Testing p.51-55 (V&V y modelo en V).
3. CLASE_15_Revisiones-tecnicas_Covaro §1-5 (teniendo en cuenta las erratas).
4. RES_Completo_2023 p.128-132 y p.160-161 (cuadro auditorías vs revisiones).
5. Temas_que_mas_salen p.35-36.
6. LIB: Pressman p.381-393 (cap. 15); Sommerville p.681-685; Myers p.33-54 (checklist de errores en p.39-47); Jorgensen p.448-463.

## Huecos del material
- **"Herramientas" para revisiones**: la PPT solo menciona checklists, métricas y plantillas (PPT_13 p.18, p.20, p.22). No hay un checklist modelo de cátedra; el de Myers está en p.39-47.
- **Peer review / pull request**: solo en CLASE_15 (oral) y en el PDF de alumnos. No está en las PPT.
- **PPT_13 p.29-33 y p.35-36** repiten la animación del proceso, sin contenido nuevo.
