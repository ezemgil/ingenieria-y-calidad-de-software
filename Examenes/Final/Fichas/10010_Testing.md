# Bolilla 10010 — Testing de Software
Temas del programa: U4.4 · Veces sorteada: 7 · Repreguntada en: 12 coloquios (según EXAMENES.md §2; conteo aproximado). Además, "testing ágil vs tradicional" se pregunta casi siempre junto con esta bolilla (ver 10017).
Programa oficial: Calidad de Producto: Planificación de pruebas para el software. Niveles y tipos de pruebas para el software. Técnicas y herramientas para probar software.

## Guion de exposición (5-8 min)
1. **Contexto.** El testing es una de las tareas de SQA, junto con la administración de configuración y el control de calidad de proceso y de producto [PPT_08 p.3]. En el mapa de calidad es **control** de calidad de producto [PPT_12 p.11]. La calidad no se inyecta al final, y **el testing no puede asegurar calidad** [PPT_08 p.6].
2. **Definición.** Es un proceso **destructivo** que busca encontrar defectos, cuya presencia se asume. Se encara con actitud negativa, y un test exitoso es el que encuentra defectos. Representa el 30-50 % del costo de un software confiable [PPT_08 p.5].
3. **Error, defecto, severidad y prioridad (cátedra).** El error se detecta en la misma etapa en que se originó; el defecto pasó a una etapa posterior. Por eso **el testing encuentra defectos** [PPT_13 p.8; CLASE_10 §1]. Severidad: bloqueante, crítico, mayor, menor, cosmético. Prioridad: urgencia, alta, media, baja [PPT_08 p.8].
4. **Niveles.** Unitario: cada componente por separado, con acceso al código, por ejemplo con JUnit. Integración: incremental, top-down y bottom-up. Sistema: el sistema completo, en un entorno lo más parecido posible a producción, con requerimientos funcionales y no funcionales. Aceptación: la hace el usuario, alfa o beta, para **establecer confianza**, no para buscar defectos [PPT_08 p.9-19]. Ambientes: desarrollo, prueba, preproducción y producción [PPT_08 p.20].
5. **Caso de prueba.** Conjunto de condiciones o variables con las que se determina si el software funciona; sirve para **reproducir** defectos [PPT_08 p.25]. Partes: objetivo, datos de entrada y de ambiente, y comportamiento esperado [PPT_08 p.30]. Cada condición de prueba se cubre con al menos un caso [PPT_08 p.29]. Los casos se derivan de requerimientos, especificaciones, código, etc. [PPT_08 p.27-28].
6. **Estrategias y métodos.** Como el tiempo y el presupuesto son limitados, se busca cubrir lo máximo con el mínimo de casos [PPT_08 p.32]. *Caja negra*: basada en especificaciones (partición de equivalencias, valores límite) o en la experiencia (adivinanza de defectos, exploratorio). *Caja blanca*: basada en la estructura interna, con coberturas de caminos básicos, sentencias, decisión, condición, decisión/condición y múltiple [PPT_08 p.33-35; PPT_09 p.15-24].
7. **Ciclo de prueba y regresión.** Un ciclo ejecuta todos los casos sobre una misma versión. Al cambiar de versión se hace regresión, para no introducir defectos nuevos al corregir [PPT_08 p.36-40].
8. **Proceso de pruebas.** (1) Planificación y control: el plan define riesgos y objetivos, estrategia, recursos y criterio de aceptación. (2) Identificación y especificación. (3) Ejecución. (4) Evaluación y reporte [PPT_08 p.41-46]. Entregables: plan de testing, casos de prueba, reporte de incidentes e informe final [PPT_08 p.42].
9. **El testing en el ciclo de vida y cuánto alcanza.** Verificación vs validación, testing temprano y modelo en V [PPT_08 p.51-54]. Mitos [PPT_08 p.55]. El testing exhaustivo es imposible: se decide según el riesgo y los costos, con un criterio de aceptación [PPT_08 p.56-60]. Los 7 principios y las pautas de Myers [PPT_08 p.61-62]. Psicología del testing [PPT_08 p.63-64].
10. **Tipos y cierre.** Funcional (por requerimientos o por procesos de negocio) y no funcional (performance, carga, estrés, usabilidad, mantenimiento, fiabilidad, portabilidad, configuración). Smoke test [PPT_08 p.65-72]. Puente a ágil: TDD = test first + refactoring [PPT_08 p.73-74] → ficha 10017.

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Testing | Proceso destructivo para encontrar defectos (se asume que existen). Exitoso si los encuentra. 30-50 % del costo | PPT_08 p.5 |
| Testing en el contexto de SQA | Es control de calidad de producto. No asegura la calidad, que depende de todo el proceso | PPT_08 p.3, p.6; PPT_12 p.11 |
| Error vs defecto (cátedra) | Error: se detecta en la misma etapa donde se originó. Defecto: pasó a una etapa posterior. Falla: término genérico | PPT_13 p.5, p.8; CLASE_10 §1 |
| Severidad | Grado de daño técnico: 1 Bloqueante, 2 Crítico, 3 Mayor, 4 Menor, 5 Cosmético | PPT_08 p.8 |
| Prioridad | Urgencia de corrección: 1 Urgencia, 2 Alta, 3 Media, 4 Baja. Es independiente de la severidad | PPT_08 p.8; CLASE_10 §2 |
| Testing unitario | Componentes individuales e independientes, con acceso al código y frameworks. Los errores se corrigen en el momento, sin registro formal | PPT_08 p.11-13 |
| Testing de integración | Verifica que partes que andan por separado anden juntas. Incremental: top-down, bottom-up o una combinación. Los módulos críticos van primero | PPT_08 p.15 |
| Testing de sistema | El sistema como un todo (construcción final), funcional y no funcional, en un entorno lo más parecido posible a producción | PPT_08 p.17 |
| Testing de aceptación | Lo hace el usuario para ver si el sistema se ajusta a sus necesidades y establecer confianza. Alfa en laboratorio, beta en ambiente real | PPT_08 p.19 |
| Ambientes | Desarrollo, prueba, preproducción y producción | PPT_08 p.20 |
| Caso de prueba | Unidad de la actividad de prueba: objetivo, datos de entrada y de ambiente, y comportamiento esperado. Permite reproducir defectos | PPT_08 p.25, p.30 |
| Condición de prueba | Reacción esperada del sistema ante un estímulo (las entradas). Se prueba con al menos un caso | PPT_08 p.29 |
| Caja negra | Basada en especificaciones (partición de equivalencias, valores límite) o en la experiencia (adivinanza de defectos, exploratorio) | PPT_08 p.33; PPT_09 p.15 |
| Partición de equivalencias | Dos pasos: identificar las clases válidas y no válidas (rangos, valores discretos, selección simple o múltiple) e identificar los casos | PPT_09 p.17 |
| Valores límite | Variante de equivalencias: se toman los bordes de cada clase en vez de cualquier representante ("los bugs se esconden en las esquinas") | PPT_09 p.20; PPT_08 p.26 |
| Caja blanca | Se basa en la estructura interna y permite garantizar cobertura (de caminos básicos, sentencias, decisión, condición, decisión/condición, múltiple) | PPT_08 p.34-35 |
| Ciclo de prueba | Ejecución de todos los casos establecidos sobre una misma versión | PPT_08 p.36 |
| Regresión | Al cambiar de versión, se verifica toda la versión nueva para que las correcciones no introduzcan defectos | PPT_08 p.37-40 |
| Plan de pruebas | Riesgos y objetivos, estrategia, recursos y criterio de aceptación. El control revisa resultados, cobertura y criterio | PPT_08 p.43 |
| Criterio de aceptación (de testing) | Decide cuándo termina una fase de testing: costos, porcentaje de tests sin fallas, fallas predichas, ausencia de defectos de cierta severidad | PPT_08 p.60 |
| Principios del testing | Muestra la presencia de defectos; el exhaustivo es imposible; testing temprano; agrupamiento de defectos; paradoja del pesticida; depende del contexto; falacia de la ausencia de errores | PPT_08 p.61 |
| Smoke test | Primera corrida de los tests de sistema para asegurarse de que no haya una falla catastrófica | PPT_08 p.65 |
| Testing funcional / no funcional | Funcional: basado en requerimientos o en procesos de negocio. No funcional: el "cómo" funciona (performance, carga, estrés, usabilidad, etc.) | PPT_08 p.68-69 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10017 Testing ágil**: "testing tradicional vs ágil" se preguntó dentro de esta bolilla (Pl. L71; WA t4). TDD cierra la PPT_08 (p.73-75).
- → **10012 Revisiones técnicas**: son el otro enfoque de la V&V. La revisión es estática y se aplica a cualquier artefacto; el testing, solo al código (PPT_13 p.14-16, p.39).
- → **10008 SQA**: piden "relacionarlo con aseguramiento de calidad" (Pl. L36). El testing es control, no aseguramiento (PPT_08 p.3, p.6; PPT_12 p.11, p.8: "el aumento de las pruebas no aumenta la calidad").
- → **10021 Prácticas continuas**: niveles de testing y automatización en CI/CD (Pl. L72, L109; WA t6). Ambientes de desarrollo, prueba, preproducción y producción (PPT_08 p.20).
- → **10013 User Stories**: los casos de prueba se derivan de los criterios y pruebas de aceptación (PPT_02 p.39, p.44-45). En el P2 hubo un práctico de clases de equivalencia sobre una user story.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Testing: concepto, niveles de testing y ambientes | Proceso destructivo para encontrar defectos. Niveles: unitario, integración, sistema y aceptación. Ambientes: desarrollo, prueba, preproducción y producción | PPT_08 p.5, p.9-20 | Pl. L8 |
| Qué es, para qué sirve, artefactos del testing, tipos de testing | Artefactos: plan de testing, documento de casos de prueba, reporte de incidentes e informe final. Tipos: funcional y no funcional, más el smoke test | PPT_08 p.42, p.65-72 | Pl. L32b |
| Qué es, cómo y cuándo se aplica; relacionarlo con aseguramiento de calidad | Se aplica durante todo el ciclo: la planificación y el diseño de casos empiezan con los requerimientos (modelo en V). Es control de calidad de producto dentro de SQA y no asegura la calidad | PPT_08 p.3, p.6, p.53-54 | Pl. L36 |
| Definición, niveles, diferencia ágil vs tradicional, diferencia **testing ad hoc vs sistemático** | El ad hoc prueba sin proceso definido ni registro, por lo que pierde trazabilidad y reproducibilidad. El sistemático sigue el proceso de planificación, especificación, ejecución y reporte, con casos documentados | RES_Completo p.141; PPT_08 p.25, p.41-46 | Pl. L71; PDF p.2 |
| Qué es un caso de prueba, ciclos de prueba, diferencia entre error y defecto | Caso de prueba: objetivo, datos y resultado esperado. Ciclo: todos los casos sobre una misma versión. Error: detectado en la misma etapa; defecto: pasó a otra etapa | PPT_08 p.30, p.36; PPT_13 p.8; CLASE_10 §1 | Pl. L81 |
| Niveles de testing | Unitario, integración, sistema y aceptación, con quién ejecuta cada uno y qué buscan | PPT_08 p.9-19; CLASE_10 §3 | Pl. L82, L101, L106; WA t3 |
| Tipos de severidad | Bloqueante, crítico, mayor, menor y cosmético. No confundir con la prioridad | PPT_08 p.8 | Pl. L106 |
| Definición, error vs defecto, severidad y prioridad, niveles, casos de prueba, caja negra | Ver pasos 2-6. Un defecto cosmético puede tener prioridad urgente | PPT_08 p.5-35; CLASE_10 §2 | WA t3, t4 |
| "El error es bloqueante: ¿qué significa? ¿qué se puede hacer?" | Severidad 1: impide seguir probando (CLASE_10). Lo que corresponde hacer no está en las PPT; razonable: reportarlo con un caso reproducible y priorizar su corrección, porque corta el ciclo (sin fuente en el material) | PPT_08 p.8; CLASE_10 §2 | Sin_identificar 2024-10-25 inc. c |
| Testing: tipos, TDD y el tema en general | Tipos funcional y no funcional. TDD = test first + refactoring, con pruebas unitarias | PPT_08 p.68-74 | Pl. L57 |
| Caja negra vs caja blanca (probable, figura en el PDF) | Caja negra: entradas y salidas según la especificación, sin mirar el código. Caja blanca: estructura interna y coberturas | PPT_08 p.33-35 | PDF p.2 |
| ¿Qué pasa si derivo los casos del código? (probable) | Solo podés verificar, no validar, porque no sabés si responde a la necesidad del cliente | PDF p.21 (apunte de alumno; coherente con PPT_08 p.52) | PDF p.21 |
| "No se puede testear hasta tener el código" (mito, probable) | Falso: el testing empieza con los requerimientos (modelo en V) y la planificación y el diseño se adelantan. La "regla del 50 %" solo figura en el PDF de alumnos | PPT_08 p.47, p.53-55; PDF p.22 | PDF p.22 |
| ¿Cuánto testing es suficiente? (probable) | El exhaustivo es imposible (ejemplo de 240.000 combinaciones). Depende del riesgo y del costo, y se usa un criterio de aceptación | PPT_08 p.56-60 | (probable) |

## Trampas y errores que penalizan
- **Un test exitoso es el que encuentra defectos**, no el que pasa (PPT_08 p.5).
- **Testing ≠ calidad**. "Testing = calidad de producto/proceso" y "el testing empieza al terminar de codificar" son mitos (PPT_08 p.55). El testing no asegura calidad (PPT_08 p.6).
- **El testing encuentra defectos, no errores** (CLASE_10 §1, con la definición de la cátedra).
- **Severidad ≠ prioridad**: un error ortográfico en la home de un banco es cosmético y urgente a la vez (CLASE_10 §2).
- **El objetivo del testing de aceptación no es encontrar defectos** sino establecer confianza (PPT_08 p.19).
- **El programador no debería probar su propio código** (PPT_08 p.62). La excepción es el testing unitario (CLASE_10 §3).
- **La caja blanca no es "estática"**: se basa en la estructura interna y busca cobertura de ejecución (PPT_08 p.34-35; CLASE_10 §5). El PDF de alumnos (p.22) dice que no ejecuta código: está mal.
- **Regresión = volver a correr todos los casos**, no solo los que fallaron (PPT_08 p.37-40).
- **Listas completas**: los 4 niveles, los 4 ambientes, las 3 partes del caso de prueba y los 7 principios. EXAMENES.md §6 registra que insisten hasta que aparece lo que falta.

## Erratas del material sobre este tema
- **Error / defecto / falla**: la cátedra define el error como lo detectado en la misma etapa, el defecto como lo que pasó a otra etapa y la falla como el término genérico (PPT_13 p.8; CLASE_10, CLASE_15). IEEE, ISTQB y Jorgensen (p.34) usan otra definición: error = equivocación humana, fault = su representación, failure = la ejecución del fault. **En el examen, la de la cátedra.** (ERRATAS) Pressman p.382 se parece a la cátedra, pero usa "defecto" y "falla" como sinónimos.
- **PDF "Temas que más salen" p.20**: define la falla como "manifestación visible del defecto en ejecución". No es la definición de la cátedra. *(No figura en ERRATAS.)*
- **PDF p.22**: "Caja Blanca (Estático): NO ejecuta el código". Es incorrecto según PPT_08 p.34-35. *(No figura en ERRATAS.)*
- **RES_Lascano_2023_Parcial2**: da un costo del testing de 30-50 % en un lugar y de 20-50 % en otro (la PPT dice 30-50 %, PPT_08 p.5), y ubica el testing bajo SCM (la PPT lo ubica en SQA, PPT_08 p.3). (ERRATAS)
- **PPT_08 p.7 y PPT_09 p.5** ("Error vs Defecto") son solo imagen. La definición textual de la cátedra está en PPT_13 p.8.

## Dónde repasar (en orden)
1. PPT_08_Testing_de_Software p.3-8 (contexto, definición, severidad), p.9-20 (niveles, ambientes), p.21-35 (casos, estrategias), p.36-46 (ciclos, regresión, proceso), p.51-64 (ciclo de vida, cuánto testing, principios), p.65-74 (tipos, TDD).
2. PPT_09_Testing_Estrategias_Caja_Negra p.14-24 (equivalencias, valores límite, experiencia).
3. PPT_13 p.4-8 (V&V, error vs defecto).
4. CLASE_10_Testing_Covaro §1-7.
5. RES_Completo_2023 p.128-150 (incluye caja blanca en p.145-149 y ad hoc en p.141); Temas_que_mas_salen p.20-22 (con cuidado: ver erratas).
6. LIB: Myers p.19-32 (principios), p.55-74 (caja blanca y negra); Pressman p.410-461; Sommerville p.223-249; Jorgensen p.34-44.

## Huecos del material
- **Planificación de pruebas**: es escasa (PPT_08 p.41-46) y no está la plantilla IEEE 829. Lo más completo es Myers p.146-156. (ERRATAS)
- **Caja blanca**: las PPT solo listan los tipos de cobertura. El desarrollo está en Myers p.55-62, Jorgensen p.164-189 y RES_Completo p.145-149. (ERRATAS)
- **"Herramientas" para probar**: en PPT solo aparece el ejemplo de JUnit (PPT_08 p.12-13). Sobre automatización hay que ir a Toledo p.94-131.
- **Soluciones de los ejercicios de PPT_09** (p.19, p.22): son imagen. (ERRATAS)
