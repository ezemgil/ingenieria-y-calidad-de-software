# Bolilla 10008 — Aseguramiento de Calidad de Procesos y Productos
Temas del programa: U4.1 · U4.2 · Veces sorteada: 4 · Repreguntada en: U4.1 en 2 coloquios (más 2 pedidos de "relacionarlo con SQA", Pl. L36 y L124); U4.2 (CMMI) en 6 coloquios (según EXAMENES.md §2; conteo aproximado)
Programa oficial: Conceptos generales sobre calidad. Importancia de trabajar para y con Calidad. Ventajas y Desventajas. Actividades relacionadas con el Aseguramiento de la Calidad del Software (U4.1) · Principales Modelos de Calidad existentes (CMMI – SPICE – ISO) (U4.2).

> Ojo con el código: en la planilla figura "1008", y la agrupación de "Calidad de procesos" con "Aseguramiento de calidad de procesos y productos" no está confirmada (EXAMENES.md §5 y §7). En el único relato detallado (WA t4), el alumno expuso calidad y principios, y además auditorías (física, funcional, de proceso, V&V, roles, proceso, hallazgos, seguimiento) y revisiones técnicas. **Conviene traer preparadas las fichas 10011 y 10012**, porque PPT_12 p.2 incluye auditorías, revisiones y testing dentro de PPQA.

## Guion de exposición (5-8 min)
1. **Qué es calidad.** Es el conjunto de aspectos y características de un producto o servicio que hacen a su capacidad de satisfacer necesidades explícitas o implícitas. Es relativa: depende de las personas, las circunstancias y el tiempo [PPT_12 p.3-4].
2. **Por qué importa.** Síntomas de "no calidad": atrasos, costos excedidos, requerimientos poco claros, trabajo fuera de hora, fenómeno 90-90 [PPT_12 p.5-6]. Un software de calidad satisface al cliente, al usuario, a la gerencia y al equipo [PPT_12 p.7]. Visiones de la calidad: del usuario, de manufactura, de producto, basada en el valor y trascendental [PPT_12 p.9].
3. **Principios.** La calidad no se inyecta ni se compra: tiene que estar embebida. Es un esfuerzo de todos, requiere un sponsor gerencial y se lidera con el ejemplo. No se puede controlar lo que no se mide. Hay que planificarla. Más pruebas no dan más calidad. Tiene que ser razonable para el negocio [PPT_12 p.8].
4. **Mapa "Calidad en el software".** Del lado del **proceso** están los modelos para crearlo, mejorarlo, evaluarlo y medirlo. Del lado del **producto y el proyecto** están las técnicas: de aseguramiento (revisiones técnicas, auditorías, incluidas las de configuración) y de control (testing) [PPT_12 p.11].
5. **Calidad de producto.** La familia ISO/IEC 25000 incluye la 25010 (calidad en uso y calidad de producto, con 8 características) y la 25012 (calidad de datos). Hay además dos modelos clásicos: Barbacci/SEI (performance, seguridad y confiabilidad; óptimo local frente a global) y McCall (operación, revisión y transición del producto) [PPT_12 p.12-16].
6. **Calidad de proceso.** El proceso es el único factor **controlable** para mejorar la calidad [PPT_12 p.19]. Definiciones: proceso (IEEE) y proceso de software (SW-CMM) [PPT_12 p.21]. Ciclo de un proceso basado en calidad: definir el proceso, desarrollar el producto y evaluar su calidad; si está bien se estandariza el proceso, si no se lo mejora [PPT_12 p.30].
7. **Administración/aseguramiento de calidad (SQA).** Su objetivo es alcanzar los niveles de calidad requeridos y construir una "cultura de calidad" [PPT_12 p.25]. El GAC no reporta al gerente del proyecto [PPT_12 p.26]. Tiene tres actividades (aseguramiento, planificación y control) [PPT_12 p.27], además de funciones propias [PPT_12 p.28], estándares de producto y de proceso [PPT_12 p.32], plan de calidad [PPT_12 p.33] y revisiones de calidad [PPT_12 p.34-35].
8. **Modelos de mejora.** SPICE (ISO/IEC 15504, solo se lo nombra) e **IDEAL**: Initiating (sponsoreo), Diagnosing (análisis de brecha), Establishing (planes de acción), Acting (definición del proceso y pilotos) y Learning (institucionalizar) [PPT_12 p.38-39; CLASE_14 §2-3].
9. **Modelos de calidad: CMMI.** Lo emite el SEI. La versión 1.3 es de 2010 y, desde 2020, rige la 2.0 de ISACA. **No es una norma y no se certifica: se evalúa**, a cargo de Lead Appraisers [PPT_12 p.42-43]. Tiene tres constelaciones (DEV, SVC y ACQ) [PPT_12 p.44] y dos representaciones: por etapas (madurez 1-5) y continua (capacidad 0-5 por área de proceso) [PPT_12 p.45]. Niveles: [PPT_12 p.48]. Áreas de proceso de nivel 2, entre ellas PPQA y CM: [PPT_12 p.49-50].
10. **Cierre.** CMMI y ágil pueden convivir si los dos ceden: CMMI dice el "qué" y ágil aporta el "cómo" [PPT_12 p.55-64; CLASE_14 §7]. Puntos clave: trabajar con calidad es más barato, y la mejora de procesos exige compromiso organizacional y da retorno de la inversión [PPT_12 p.52-53].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Calidad | Todo lo que hace a la capacidad del producto o servicio de satisfacer necesidades explícitas e implícitas. Es relativa a las personas y al tiempo | PPT_12 p.3-4 |
| Visiones de la calidad | Del usuario, de manufactura, de producto, basada en el valor y trascendental | PPT_12 p.9 |
| Calidad programada / realizada / necesaria | Lo planificado, lo efectivamente construido y lo mínimo que satisface. Lo que queda fuera de la coincidencia es desperdicio o insatisfacción | PPT_12 p.10 (imagen); RES_Completo p.109 |
| Principios de calidad | No se inyecta; es de todos; las personas son la clave; hace falta sponsor; se mide; se planifica; más pruebas ≠ más calidad; debe ser razonable para el negocio | PPT_12 p.8 |
| Calidad de producto vs de proceso | La de producto evalúa el artefacto (modelos ISO 25010, McCall, Barbacci). La de proceso evalúa y mejora cómo se construye, porque el proceso es lo único controlable | PPT_12 p.11-19 |
| ISO/IEC 25010 | 8 características: adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad | PPT_12 p.13-14 |
| Modelo de McCall | Tres perspectivas: operación (corrección, fiabilidad, integridad, eficiencia, usabilidad), revisión (mantenimiento, flexibilidad, prueba) y transición (portabilidad, reusabilidad, interoperabilidad) | PPT_12 p.16 |
| Modelo de Barbacci (SEI) | Atributos de performance, seguridad y confiabilidad; óptimo local (un atributo) frente a óptimo global (varios) | PPT_12 p.15 |
| Proceso de software | Conjunto de actividades, métodos, prácticas y transformaciones que se usan para desarrollar y mantener software (SW-CMM). Proceso según IEEE: secuencia de pasos con un propósito | PPT_12 p.21 |
| Administración de calidad / SQA | Asegura que se alcancen los niveles de calidad requeridos: define estándares y procesos, controla que se respeten y promueve una cultura de calidad | PPT_12 p.25 |
| Aseguramiento / Planificación / Control | Aseguramiento: fijar estándares y procedimientos organizacionales. Planificación: elegirlos y adaptarlos para un proyecto. Control: verificar que el equipo los respete | PPT_12 p.27 |
| GAC (grupo de aseguramiento de calidad) | No debe reportar al gerente del proyecto ni estar a más de un nivel de la gerencia de primer nivel. Reporta a alguien realmente interesado en la calidad | PPT_12 p.26 |
| Estándares de producto y de proceso | Los de producto fijan características de los componentes (por ejemplo, el estilo de programación). Los de proceso fijan cómo implementar los procesos | PPT_12 p.32 |
| Plan de calidad | Define los productos de calidad deseados, cómo se evalúan, los atributos más importantes y los estándares que se aplican | PPT_12 p.33 |
| Revisiones de calidad | Principal método para validar la calidad de un proceso o producto. Tipos: inspecciones (remoción de defectos), de progreso y de calidad | PPT_12 p.34-35 |
| Modelo de mejora vs modelo de calidad | El de mejora (IDEAL, SPICE) guía un **proyecto** de mejora de procesos. El de calidad (CMMI) es la referencia contra la que se evalúa el proceso | CLASE_14 §2, §4; PPT_12 p.36-42 |
| IDEAL | 5 fases: Initiating, Diagnosing (análisis de brecha), Establishing, Acting (pilotos), Learning | PPT_12 p.39; CLASE_14 §3 |
| CMMI | Modelo del SEI, evolución del SW-CMM. No se certifica: se evalúa por Lead Appraisers. Constelaciones DEV/SVC/ACQ | PPT_12 p.42-44 |
| Por etapas vs continua | Por etapas: 5 niveles (1-5) de **madurez organizacional**, cada uno definido por un conjunto de áreas de proceso; permite comparar organizaciones. Continua: 6 niveles (0-5) de **capacidad** por área de proceso; permite elegir el orden de las mejoras | PPT_12 p.45 |
| Niveles de madurez | 1 Inicial (impredecible, reactivo) · 2 Administrado (por proyecto) · 3 Definido (por la organización, proactivo) · 4 Cuantitativamente administrado · 5 Optimizado (mejora continua). Son acumulativos | PPT_12 p.48; CLASE_14 §5 |
| Áreas de proceso de nivel 2 | REQM, PP, PMC, SAM (opcional), MA, **PPQA** y **CM** | PPT_12 p.49-50; CLASE_14 §6 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10011 Auditorías / 10012 Revisiones técnicas**: son las técnicas de aseguramiento del mapa de PPT_12 p.11 y p.2. En WA t4 entraron dentro de esta misma bolilla.
- → **10010 / 10017 Testing**: el testing es control de calidad de producto, no aseguramiento (PPT_12 p.11). "El testing NO puede asegurar ni calidad en el software ni software de calidad" (PPT_08 p.6).
- → **10002 SCM**: CM y PPQA son áreas de proceso de soporte de nivel 2 (PPT_12 p.50). La relación entre línea base y SQA se preguntó en Pl. L124, y las auditorías de configuración verifican la línea base (PPT_01 p.46).
- → **10006 Definidos vs empíricos / 10015 Ágil**: CMMI frente a ágil: diferencias de valores, características, enfoque y foco, y similitudes (PPT_12 p.56-64; CLASE_14 §1, §7).
- → **10003 Métricas**: "no se puede controlar lo que no se mide" (PPT_12 p.8). En el nivel 4 aparece la fricción con las métricas ágiles, que no son comparables entre equipos (CLASE_14 §7).

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| "Diferencia entre aseguramiento de calidad y control de calidad" (fue la primera pregunta) | El aseguramiento establece los estándares y procedimientos organizacionales: es preventivo y abarca todo el proceso. El control asegura que esos estándares se respeten y evalúa el producto con revisiones y mediciones. El testing es control, no aseguramiento | PPT_12 p.11, p.27, p.34; PPT_08 p.6 | Pl. L124 |
| "Qué es una línea base y cómo se relaciona con aseguramiento de calidad" | La línea base es una configuración revisada formalmente y acordada, que solo cambia por control formal de cambios. Las auditorías de configuración (técnica de aseguramiento de producto) verifican que se haya alcanzado lo indicado en ella. CM y PPQA son áreas de nivel 2 de CMMI | PPT_01 p.28, p.46; PPT_12 p.11, p.50 | Pl. L124 |
| Definición de calidad, principios; auditorías (física, funcional, de proceso; V&V; roles, proceso, hallazgos, seguimiento) y revisiones técnicas | Pasos 1-3 de este guion. Para el resto, ver las fichas 10011 y 10012 | PPT_12 p.3-11; PPT_14; PPT_13 | WA t4 |
| "CMMI: qué es, para qué se usa, cómo está clasificado, diferencia entre por etapas y continuo" | Es un modelo de calidad del SEI para evaluar procesos, que no se certifica. Tiene constelaciones DEV/SVC/ACQ. Por etapas: madurez organizacional de 1 a 5, con áreas de proceso por nivel y comparable entre organizaciones. Continua: capacidad de 0 a 5 por área de proceso; la organización elige el orden | PPT_12 p.42-45, p.48 | Pl. L15, L71; WA t4, t6 (5 coloquios) |
| "CMMI: modelo de evaluación de procesos" | Es un modelo de calidad, es decir, una referencia para evaluar el proceso, distinta de un modelo de mejora como IDEAL. La evaluación la hacen Lead Appraisers | PPT_12 p.43; CLASE_14 §4 | WA t4 |
| "Según CMMI, características de las organizaciones inmaduras" | Nivel 1: procesos impredecibles, pobremente controlados y reactivos. No hay visibilidad de plazos, costos ni calidad; se trabaja "apagando incendios" y se depende de héroes | PPT_12 p.48; CLASE_14 §5 | Sin_identificar 2024-10-25 inc. e |
| CMMI ("sabía muy poco" y lo dejaron ir) | — | — | Pl. L110 |
| ¿Qué es IDEAL y cuáles son sus fases? (probable) | Es un modelo de mejora del SEI con 5 fases: sponsoreo, diagnóstico con análisis de brecha, planes de acción, definición del proceso y pilotos, e institucionalización y lecciones aprendidas | PPT_12 p.38-39; CLASE_14 §3 | (probable) |
| ¿Son compatibles CMMI y ágil? (probable) | Sí, si ceden las dos partes: CMMI fija el qué y Scrum aporta el cómo. Hay fricción con la auditoría de PPQA (control externo) y con los niveles 4-5 (métricas organizacionales). Similitudes: ambos planean, tienen reglas y no son completos | PPT_12 p.58, p.64; CLASE_14 §7 | (probable) |
| Visiones de la calidad / modelos de calidad de producto (probable) | Las 5 visiones; ISO 25010 con sus 8 características; McCall con sus 3 perspectivas; Barbacci | PPT_12 p.9, p.13-16 | (probable) |

## Trampas y errores que penalizan
- **"Certificar CMMI"**: es incorrecto. CMMI **no se certifica, se evalúa** (PPT_12 p.43). La ISO 9001, en cambio, sí se certifica por registro ante auditores (Pressman p.406).
- **Madurez vs capacidad**: por etapas se habla de *madurez organizacional* (1-5); en la representación continua, de *capacidad* de un área de proceso (0-5) (PPT_12 p.45). No digas "niveles de madurez" de SPICE ni de un área de proceso.
- **Modelo de mejora ≠ modelo de calidad**: IDEAL y SPICE son de mejora; CMMI es de calidad o evaluación (PPT_12 p.36-42; CLASE_14 §4).
- **Testing ≠ SQA**: el testing es control de producto y llega tarde. "TESTING = CALIDAD de PRODUCTO/PROCESO" es uno de los mitos (PPT_08 p.55). "El aumento de las pruebas no aumenta la calidad" (PPT_12 p.8).
- **Las actividades de la administración de calidad son tres**: aseguramiento, planificación y control (PPT_12 p.27). EXAMENES.md §6 registra que penalizan las listas incompletas.
- **GAC**: no debe reportar al gerente del proyecto (PPT_12 p.26).
- **Niveles acumulativos**: para el nivel 3 hay que cumplir todo el nivel 2 (CLASE_14 §5).
- **Lo controlable es el proceso**, no las personas, la tecnología ni el cliente (PPT_12 p.19).

## Erratas del material sobre este tema
- **CLASE_14** habla de "certificar Nivel 5". Según **PPT_12 p.43**, CMMI no se certifica, se evalúa. (ERRATAS)
- **PPT_12 p.14** rotula "(En uso)" un modelo que es de **calidad de producto**: lo dice el título de p.12 y la separación de p.13. (ERRATAS)
- **PPT_12 p.38** expande SPICE como "Software Process Improvment Capability Evaluation", lo que es dudoso. La expansión habitual no está en el material: (sin fuente en el material). (ERRATAS)
- **PPT_12 p.38** expande la L de IDEAL como "Leveraging", pero el diagrama de p.39 y CLASE_14 §3 dicen "Learning". *(No figura en ERRATAS; lo detecté al armar la ficha.)* Usá "Learning".
- **PPT_12 p.49** usa el nombre v1.3 del área de nivel 5 y **p.50** usa OID (lo mismo CLASE_14 §6). (ERRATAS)
- **RES_Completo** dice que SPICE tiene "6 niveles de madurez"; son niveles de **capacidad**. Sus cuadros CMMI vs Ágil (p.120-121) e ISO 25010/McCall/Barbacci (p.109-110) son imágenes sin texto. (ERRATAS)
- **Escala de capacidad**: PPT_12 p.45 y Pressman la dan de 0 a 5; Sommerville, de 1 a 6 (ERRATAS). El PDF "Temas que más salen" p.37 dice 0-3. **Para el examen, 0-5** (PPT_12 p.45).
- **RES_Completo p.161** habla de "nivel de madurez de un área de proceso" en la representación continua. Es *capacidad*.

## Dónde repasar (en orden)
1. PPT_12_PPQA_Intro: p.2-11 (calidad, principios, visiones, mapa), p.12-16 (producto), p.17-35 (proceso y SQA), p.36-50 (IDEAL, CMMI), p.52-64 (puntos clave, CMMI vs ágil).
2. PPT_14_Auditorias p.2-6 (objetivos de SQA) y PPT_01_SCM p.28, p.44-47 (línea base y auditorías de configuración).
3. CLASE_14_CMMI-IDEAL-y-auditorias_Meles §1-7.
4. Temas_que_mas_salen_en_el_final.pdf p.35-37; EXAMENES.md §3 (CMMI).
5. RES_Completo_2023 p.104-122 y p.161.
6. LIB: Pressman p.365-378 (calidad, costo de la calidad), p.395-407 (SQA, ISO 9001), p.703-716 (MPS, CMMI); Sommerville p.669-680 (gestión de calidad, ISO 9001), p.739-750 (CMMI).

## Huecos del material
- **SPICE** solo se nombra (PPT_12 p.38; CLASE_14 §2). De **ISO** solo están la 25010 y la 25012 en PPT. La 9001 aparece solo en LIB (Pressman p.405-407; Sommerville p.675-680) y la 12207/90003 no aparece.
- **"Ventajas y desventajas" de trabajar con calidad**: en PPT solo está "trabajar con calidad es más barato" (p.52) y el retrabajo del 50 % (CLASE_14 §10). No hay una lista de desventajas. Lo más cercano es el costo de la calidad de Pressman p.372-376.
- **Métodos de evaluación (SCAMPI)**: no figuran en las PPT, que solo hablan de "Lead Appraisers" (p.43). Están en RES_Completo p.116-119 y Pressman p.53-59.
- **Bolilla poco relatada**: 2 de los 4 sorteos no traen relato (Pl. L20, L60), así que no está claro cuánto esperan de U4.2 cuando sale esta bolilla.
