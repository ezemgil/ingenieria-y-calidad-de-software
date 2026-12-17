# Bolilla 10011 — Auditorías de Software
Temas del programa: U4.3 · Veces sorteada: 4 · Repreguntada en: 6 coloquios (según EXAMENES.md §2; conteo aproximado). La diferencia con revisiones técnicas aparece además en 6 coloquios.
Programa oficial: Auditorías al Software: Auditorías de Proyecto y Auditorías al Grupo de Calidad. Proceso de Auditorías.

## Guion de exposición (5-8 min)
1. **Contexto.** La auditoría es un instrumento de aseguramiento de calidad (SQA). Los objetivos de SQA son controlar el software y el proceso, asegurar el cumplimiento de estándares y procedimientos, e informar los defectos a la gerencia [PPT_14 p.2, p.40].
2. **Definición (IEEE 1028-1988).** Es una evaluación **independiente** de productos o procesos de software para asegurar que cumplan estándares, lineamientos, especificaciones y procedimientos, con un **criterio objetivo** documentado: forma y contenido de los productos, proceso, y cómo medir el cumplimiento [PPT_14 p.4].
3. **Por qué auditar y beneficios.** Da una opinión objetiva e independiente, detecta áreas de insatisfacción potencial del cliente, asegura al cliente que se cumple y muestra oportunidades de mejora. Evalúa el cumplimiento del proceso organizacional, del proceso del proyecto y de las actividades de soporte, y da visibilidad a la gerencia [PPT_14 p.3, p.5].
4. **Tipos (son tres).** *De proyecto*: verifica el cumplimiento del proceso según el PACS y la consistencia ERS→DDS→código. *De configuración funcional (FCA)*: compara el producto con sus requerimientos (ERS) y usa la matriz de rastreabilidad. *De configuración física (PCA)*: compara el código con su documentación técnica [PPT_14 p.6-10, p.40; PPT_01 p.45-46].
5. **Roles.** El *gerente de SQA* arma el plan de auditorías, calcula costos, asigna recursos y resuelve las no conformidades. El *auditor* acuerda fecha y alcance, junta evidencia objetiva, audita, reporta y hace el seguimiento. El *auditado* acuerda, participa, aporta evidencia, responde el reporte y propone y cumple el plan de acción [PPT_14 p.11-14].
6. **Proceso en 4 etapas.** (1) Preparación y planificación: se acuerdan lugar, fecha, alcance y participantes. (2) Ejecución: reunión de apertura y ejecución propiamente dicha, con preguntas, evidencia y checklist. (3) Análisis y reporte: evaluación de resultados, reunión de cierre y reporte final. (4) Seguimiento: plan de acción del auditado, verificación y cierre de desviaciones [PPT_14 p.15-23].
7. **Técnicas y herramientas.** Checklist (contenido y preguntas de ejemplo de planificación y requerimientos), muestreo, revisión de registros y herramientas automatizadas [PPT_14 p.24-27, p.31]. Conducta del auditor y técnica de cuestionario: preguntas abiertas primero, cerradas al final [PPT_14 p.28-30]. La evidencia objetiva tiene que coincidir con lo que dicen en las entrevistas [CLASE_14 §9].
8. **Reporte y resultados.** El reporte lleva identificación, fecha, auditor, auditados, proyecto, fase, lista de resultados y solicitud de planes de acción [PPT_14 p.33]. Hay tres tipos de resultado: **buenas prácticas**, **desviaciones** (requieren plan de acción) y **observaciones** (no lo requieren) [PPT_14 p.34-37].
9. **Métricas de auditoría.** Esfuerzo por auditoría, cantidad de desviaciones, duración y desviaciones por área de proceso de CMMI [PPT_14 p.38].
10. **Cierre.** Las auditorías cuestan esfuerzo, pero sus beneficios son mayores [PPT_14 p.40]. Para diferenciarlas de las revisiones técnicas: el auditor es ajeno al proyecto, mientras que la revisión la hace un par (CLASE_15 §4). En CMMI, PPQA exige auditorías objetivas también en equipos ágiles [CLASE_14 §7].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Auditoría de calidad de software | Evaluación independiente de productos o procesos contra estándares, lineamientos, especificaciones y procedimientos, con criterio objetivo | PPT_14 p.4 |
| Objetivos de SQA | Controlar el software y el proceso, asegurar el cumplimiento de estándares y procedimientos, e informar los defectos a la gerencia | PPT_14 p.2 |
| Beneficios | Evaluar el cumplimiento del proceso, verificar la implementación efectiva del proceso organizacional, del proyecto y de soporte, y dar visibilidad a la gerencia | PPT_14 p.5 |
| Auditoría de proyecto | Verifica el cumplimiento del proceso de desarrollo según el PACS y la consistencia del producto a medida que evoluciona (ERS, Plan de V&V, DDS, código). Incluye inspecciones y revisiones de diseño y prueba | PPT_14 p.6-8 |
| PACS | Plan de Aseguramiento de Calidad de Software: establece las auditorías de proyecto y quién las realiza | PPT_14 p.7, p.10 |
| Auditoría de configuración funcional (FCA) | Compara el software construido (ejecutables y documentación) con la ERS: el código implementa **solo y completamente** lo especificado. Se controla que la matriz de rastreabilidad esté actualizada | PPT_14 p.9; PPT_01 p.46 |
| Auditoría de configuración física (PCA) | Compara el código con la documentación de soporte y asegura que lo indicado para cada ítem en la línea base se haya alcanzado. El software se entrega recién cuando se corrigen las desviaciones | PPT_14 p.10; PPT_01 p.46 |
| Gerente de SQA | Prepara el plan de auditorías, calcula su costo, asigna recursos y resuelve las no conformidades | PPT_14 p.12 |
| Auditor | Acuerda fecha y alcance, recolecta y analiza evidencia objetiva, audita, prepara el reporte y sigue los planes de acción. Es ajeno al proyecto | PPT_14 p.13; CLASE_14 §9 |
| Auditado | Acuerda la fecha, participa, aporta evidencia, contesta el reporte, propone el plan de acción e informa su cumplimiento | PPT_14 p.14 |
| Proceso de auditoría | Preparación y planificación → ejecución → análisis y reporte → seguimiento | PPT_14 p.15 |
| Checklist | Guía con fecha, auditados y sus roles, auditor, proyecto, fase, objetivo y alcance, y lista de preguntas | PPT_14 p.24-27 |
| Evidencia objetiva | Lo que se puede demostrar con registros, frente a lo que se declara en la entrevista. Ambas cosas tienen que coincidir | PPT_14 p.13; CLASE_14 §9 |
| Buena práctica | Práctica o procedimiento desarrollado mucho mejor de lo esperado, superior a lo visto antes | PPT_14 p.34-35 |
| Desviación | Incumplimiento del proceso o de los requerimientos que genera disconformidad o incertidumbre sobre la calidad. **Requiere plan de acción** | PPT_14 p.34, p.36 |
| Observación | Condición que debería mejorarse o que puede llevar a una desviación futura. **No requiere plan de acción** | PPT_14 p.34, p.37 |
| Métricas de auditoría | Esfuerzo por auditoría, cantidad de desviaciones, duración, desviaciones por área de proceso de CMMI | PPT_14 p.38 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10012 Revisiones técnicas**: es la comparación más repreguntada (Pl. L26, L52, L55, L59, L62, L82). La auditoría es independiente y evalúa el cumplimiento de proceso y producto. La revisión la hacen pares, busca fallas en un producto de trabajo y ocurre temprano (CLASE_15 §4; PPT_13 p.15).
- → **10002 SCM**: la FCA y la PCA son las auditorías de configuración; verifican la línea base y la FCA usa la matriz de rastreabilidad (PPT_01 p.45-47; Pl. L25).
- → **10008 Calidad/CMMI**: la auditoría es una técnica de SQA (PPT_12 p.11). PPQA es un área de nivel 2 y las desviaciones se clasifican por área de proceso (PPT_14 p.38; PPT_12 p.50).
- → **10003 Métricas**: métricas de auditoría (Pl. L15, L62).
- → **Ágil (10001/10017)**: cómo se audita en ágil. PPQA frente a la autoorganización (CLASE_14 §7); PPT_01 p.57 lo deja planteado "para debatir".

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Qué son, para qué sirven, beneficios, tipos | Ver la definición IEEE, el "por qué auditar", los beneficios y los tres tipos: de proyecto, FCA y PCA | PPT_14 p.3-10, p.40 | Pl. L52, L59, L62, L82; WA t3 |
| Diferencia entre auditoría y revisión técnica | La auditoría la hace alguien **externo al proyecto** (grupo SQA) con criterio objetivo, contrasta lo que se hace con lo comprometido (proceso y producto) y produce buenas prácticas, desviaciones y observaciones. La revisión técnica la hacen **pares**: es V&V estática de un producto de trabajo para encontrar fallas temprano, y produce defectos y una decisión de aceptar o rechazar | PPT_14 p.4, p.34; PPT_13 p.15, p.34; CLASE_15 §4; RES_Completo p.160-161 | Pl. L26, L52, L55, L59, L62, L82 |
| "¿Los hallazgos que encuentra cada una son lo mismo?" | No. La auditoría da buenas prácticas, desviaciones y observaciones. La revisión técnica da fallas (error/defecto) clasificadas en mayores, menores y cosméticas, más el veredicto aceptar, rechazar o aceptar provisoriamente | PPT_14 p.34; PPT_13 p.8, p.34 | Pl. L52 |
| "¿En qué nivel (proceso, proyecto, producto) está cada auditoría?" (el alumno no estaba seguro) | La de proyecto evalúa el **proceso**: su cumplimiento dentro de un proyecto. La FCA y la PCA evalúan el **producto**: el software frente a la ERS y frente a su documentación | PPT_14 p.6; PPT_12 p.11 (esquema) | Pl. L82 |
| Métricas y ejemplos en auditorías | Esfuerzo, cantidad de desviaciones, duración, desviaciones por área de proceso de CMMI. Cada organización elige las suyas | PPT_14 p.38 | Pl. L15, L62 |
| "Cómo se hacen las auditorías en ambientes ágiles" | Para CMMI, el equipo ágil tiene que aceptar la intervención objetiva de SQA. CMMI, a su vez, puede no auditar rituales como la daily y enfocarse en los artefactos de valor. Crispin propone cargar el soporte a la auditoría como historias del equipo. La PPT no lo resuelve (p.57 "para debatir") | CLASE_14 §7; Crispin p.129-130; PPT_01 p.57 | Pl. L62; PDF p.4 |
| Actividades, roles y diferencias (auditorías y revisiones técnicas) | Proceso en 4 etapas y los roles de gerente de SQA, auditor y auditado | PPT_14 p.11-23 | Pl. L55; WA t4 |
| Qué herramienta usa la auditoría funcional | La matriz de rastreabilidad | PPT_14 p.9; PPT_01 p.45 | Pl. L25 (en SCM) |
| Auditorías de SCM: cuáles son; física vs funcional | La FCA compara con los requerimientos; la PCA compara con la documentación y con lo indicado en la línea base | PPT_01 p.46; PPT_14 p.9-10 | Pl. L12, L43, L68, L125 (en SCM) |
| ¿Quién resuelve un desacuerdo entre auditor y auditado? (probable) | El gerente de SQA, que es el responsable de resolver las no conformidades | PPT_14 p.12; CLASE_14 §9 | (probable) |
| ¿Qué es una auditoría al grupo de calidad? (probable, está en el programa) | No está en el material de cátedra. RES_Completo p.124 describe auditorías externas de QA hechas por personal externo para evaluar a los miembros de QA, y la autora duda de que sean un tipo aparte | RES_Completo p.124 (sin fuente PPT) | (probable) |

## Trampas y errores que penalizan
- **La PCA no "revisa la estructura del repositorio y los nombres"**: verifica que lo especificado en la línea base se haya logrado y que la documentación sea consistente con el código (PPT_01 p.46; PPT_14 p.10).
- **Desviación ≠ observación**: solo la desviación requiere plan de acción (PPT_14 p.34).
- **Los tipos son 3: proyecto, funcional y física** (PPT_14 p.6, p.40). No uses la clasificación "de proceso / de proyecto / de producto" del PDF de alumnos (p.36).
- **No son sorpresa**: fecha, alcance y participantes se acuerdan con el auditado (PPT_14 p.13-16; CLASE_14 §9).
- **El auditor es ajeno al proyecto y objetivo**. Una revisión hecha por un par no es auditoría (CLASE_15 §4).
- **Las no conformidades las resuelve el gerente de SQA**, no el auditor (PPT_14 p.12).
- **Listas completas**: el proceso tiene 4 etapas y el análisis y reporte se divide en evaluación, reunión de cierre y reporte final (PPT_14 p.15, p.19). EXAMENES.md §6 registra que insisten hasta que aparece lo que falta.

## Erratas del material sobre este tema
- **PCA**: CLASE_06 y CLASE_14 §8 dicen que revisa los ítems guardados y la estructura del repositorio. Según la cátedra, verifica que lo indicado en la línea base se alcanzó (PPT_01 p.45-46; PPT_14 p.10). (ERRATAS)
- **Desviaciones**: CLASE_14 §10 las subdivide en "No adecuado" y "Necesita mejora". PPT_14 no trae esa subdivisión. (ERRATAS)
- **RES_Lascano_2023_Parcial2**: sobre la PCA dice "valida" en p.42 y "verifica" en p.39. Ojo: PPT_14 p.6 usa "valida" para los tres tipos, y PPT_01 p.47 dice que la auditoría de SCM sirve a la validación y a la verificación, sin asignar cada una a un tipo. (ERRATAS)
- **PDF "Temas que más salen" p.36**: clasifica las auditorías en proceso, proyecto y producto, y dice que la física verifica "existencia e integridad del repositorio". Ninguna de las dos cosas coincide con PPT_14. *(No figura en ERRATAS.)*
- **PDF p.4 y p.36**: dice que en ágil "se elimina la auditoría externa" y que la reemplaza la retrospectiva. CLASE_14 §7 dice lo contrario para CMMI (hay que aceptar a SQA). Ante la duda, citá ambas posturas y la fuente. *(No figura en ERRATAS.)*

## Dónde repasar (en orden)
1. PPT_14_Auditorias_de_Software p.2-10 (definición, beneficios, tipos), p.11-23 (roles y proceso), p.24-38 (checklist, técnicas, reporte, resultados, métricas), p.40 (puntos clave).
2. PPT_01_SCM p.44-47 (auditorías de configuración y V&V).
3. PPT_12 p.11 (las auditorías en el mapa de calidad).
4. CLASE_14 §7-10; CLASE_15 §4 (inspección vs auditoría).
5. RES_Completo_2023 p.99-101, p.122-128, p.160-161 (cuadro auditoría vs revisión).
6. Temas_que_mas_salen p.35-36 (con cuidado: ver erratas); Crispin p.129-130.

## Huecos del material
- **Auditorías al grupo de calidad** (lo pide el programa): no hay material de cátedra. Solo está RES_Completo p.124, con la duda de la propia autora. (ERRATAS: "no hay nada sobre la auditoría al grupo de calidad")
- **Auditorías en ágil**: PPT_01 p.57 lo deja abierto. Solo hay CLASE_14 §7 (oral), Crispin p.129-130 y apuntes de alumnos que no coinciden entre sí.
- **Diagramas de proceso**: PPT_14 p.16-23 son diagramas de colaboración y su texto extraído está desordenado. Si hay que dibujar el proceso, conviene mirar el PDF.
