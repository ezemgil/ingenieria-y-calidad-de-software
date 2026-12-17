# Bolilla 10005 — Procesos de Desarrollo y Ciclos de Vida
Temas del programa: U1.2 · Veces sorteada: 2 (Pl. L4, 21/02/2024, sin relato; Pl. L107, 18/02/2026) · Repreguntada en: ~6 coloquios como subtema U1.2, compartido con 10006 (Pl. L9, L17, L36, L75; WA t9) (EXAMENES.md §2; aproximado)
Programa oficial (U1.2, planificación 2026): Ciclos de vida y su influencia en la Administración de Proyectos de Software · Procesos de Desarrollo Empíricos vs. Definidos · Ciclos de vida (Modelos de Proceso) y Procesos de Desarrollo de Software · Criterios para elección de ciclos de vida para proyectos de desarrollo de software.
Hoja oficial (`Examenes/Final/Bolilla_10005_*.pdf`): solo trae el código y el título, sin consignas ni expectativas. Lo que se espera se deduce del programa, de las PPT y de los relatos.

## Guion de exposición (5-8 min)
1. **Arranque: proceso.** Proceso (IEEE): secuencia de pasos ejecutados con un propósito. Proceso de software (Sw-CMM): actividades, métodos, prácticas y transformaciones que la gente usa para desarrollar o mantener software y sus productos asociados. Debe modelarse explícitamente si se lo va a administrar [PPT_00 p. 17-18].
2. **Qué integra un proceso:** procedimientos y métodos, personas (habilidades, entrenamiento, motivación) y herramientas y equipos [PPT_00 p. 18]. Las actividades varían según la organización y el tipo de sistema [PPT_00 p. 17].
3. **Dos filosofías de proceso:** definido (líneas de producción; repetir da los mismos resultados; control por predictibilidad) y empírico (variables cambiantes; control por inspección frecuente y adaptación; patrón asumir-construir-retroalimentar-revisar-adaptar) [PPT_00 p. 19-24]. Breve, porque es la bolilla 10006, pero en Pl. L107 empezó por acá.
4. **Ciclo de vida:** serie de pasos a través de los cuales el producto o el proyecto progresa; los productos tienen el suyo y los proyectos también [PPT_00 p. 25]. El del producto (idea, plan de negocio, … operaciones, actualización, retiro) contiene uno o varios ciclos de vida de proyecto (fases inicial, intermedia, final) [PPT_00 p. 26; RES_Completo p. 9].
5. **Relación proceso – ciclo de vida:** el ciclo de vida de un proyecto es una **representación de un proceso**, una descripción desde una perspectiva particular; especifica las fases y el orden en que se llevan a cabo [PPT_00 p. 27]. El proceso además dice cómo, quién y con qué [CLASE_01 §4].
6. **Tres tipos básicos:** secuencial, iterativo/incremental y recursivo [PPT_00 p. 28]. Secuencial: fases en orden, una no empieza sin terminar la anterior. Iterativo/incremental: cada iteración produce un incremento funcional que se evalúa con el cliente. Recursivo (espiral): para riesgos de sistemas grandes, se vuelve sobre el mismo problema cada vez más a fondo [CLASE_01 §5; RES_Completo p. 9-11].
7. **Qué procesos admiten qué ciclos:** el definido admite cualquiera (incluso PUD iterativo o en cascada); el empírico, solo iterativo-incremental [PDF p. 42; RES_Completo p. 14]. Iterativo no es exclusivo de ágil: en PUD la iteración tiene alcance fijo y se estima el tiempo; en Scrum el tiempo es fijo y el alcance se adapta [CLASE_02 §6].
8. **Influencia en la administración del proyecto:** definir el proceso y el ciclo de vida es una de las actividades de la planificación [PPT_05 p. 31, 34]; según el ciclo elegido cambian el plan de entregas, el control y el manejo de cambios [RES_Completo p. 11].
9. **Criterios de elección:** claridad y estabilidad de requerimientos (incertidumbre), necesidad de entregas tempranas, nivel de riesgo, tamaño/complejidad, posibilidad de validar con el cliente [RES_Completo p. 13-14]. La PPT remite a McConnell, *Rapid Development* cap. 7 [PPT_00 p. 30].
10. **Cierre:** mencionar modelos concretos (cascada pura, entrega por etapas, espiral, evolutivo, prototipado) [RES_Completo p. 14-16; LIB_Pressman p. 60-74] y rematar con la pregunta trampa: no existe un ciclo en cascada dentro de un sprint [PDF p. 42].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Proceso (IEEE) | Secuencia de pasos ejecutados para un propósito dado | PPT_00 p. 18 |
| Proceso de software (Sw-CMM) | Actividades, métodos, prácticas y transformaciones para desarrollar o mantener software y productos asociados | PPT_00 p. 18 |
| Componentes del proceso | Procedimientos y métodos; personas con habilidades, entrenamiento y motivación; herramientas y equipos | PPT_00 p. 18 |
| Proceso definido | Asume que repetir el mismo proceso da los mismos resultados; administración y control por predictibilidad; misma entrada, misma salida | PPT_00 p. 20-21 |
| Proceso empírico | Asume variables cambiantes; repetirlo puede dar resultados distintos; control por inspección frecuente y adaptación; apto para trabajo creativo y complejo | PPT_00 p. 23 |
| Patrón de conocimiento empírico | Asumir → construir → retroalimentar → revisar → adaptar | PPT_00 p. 24 |
| Ciclo de vida | Serie de pasos por los que progresa un producto o un proyecto | PPT_00 p. 25 |
| Ciclo de vida del producto vs del proyecto | El del producto es más largo (hasta el retiro) y puede contener varios proyectos | PPT_00 p. 26; RES_Completo p. 9 |
| Ciclo de vida como representación del proceso | Describe el proceso desde una perspectiva; especifica fases y orden | PPT_00 p. 27 |
| Secuencial | Fases lineales; requiere requerimientos claros y estables; resultados tangibles recién al final | PPT_00 p. 28; RES_Completo p. 9-10 |
| Iterativo/incremental | Iteraciones que producen incrementos funcionales con retroalimentación del cliente | PPT_00 p. 28; RES_Completo p. 10 |
| Recursivo (espiral) | Orientado a reducir riesgos: se profundiza en cada vuelta sobre el mismo problema | PPT_00 p. 28; CLASE_01 §5; RES_Completo p. 10-11 |
| Iteración en definido vs empírico | PUD: alcance fijo por iteración, se estima el tiempo. Scrum: tiempo fijo (timebox), alcance variable | CLASE_02 §6 |
| Compatibilidad proceso/ciclo | Definido: cualquier ciclo. Empírico: solo iterativo-incremental | PDF p. 42; RES_Completo p. 14 |
| Definir el ciclo de vida en el plan | Actividad de planificación del proyecto (junto con el proceso) | PPT_05 p. 31, 34 |
| Criterios de elección | Incertidumbre/estabilidad de requerimientos, urgencia de entregas, riesgos, tamaño, validación con el cliente | RES_Completo p. 13-14 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → 10006 Procesos definidos vs empíricos: es la mitad de este tema; en Pl. L107 lo expuso primero y le preguntaron qué extrapola el definido.
- → 10007 Componentes de un proyecto / U1.3: "qué es proyecto y su ciclo de vida" (Pl. L36), las 3 P (WA t8, Pl. L110). Definir el ciclo de vida es parte del plan de proyecto [PPT_05 p. 31, 34].
- → 10015 Filosofía ágil: en Pl. L107 pasaron a los valores del manifiesto y a los principios ligados a requerimientos ágiles.
- → 10001 Scrum: ¿cascada dentro de un sprint? (PDF p. 42); PUD vs Scrum (WA t9); pilares del empirismo en los eventos.
- → U2.1 Estimaciones: el definido usa la secuencia tamaño → esfuerzo → calendario → costo (PDF p. 41).

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| ¿Qué extrapola el proceso definido? | "La experiencia" (respuesta aceptada según el alumno). El definido supone que repetir el proceso da los mismos resultados, por eso traslada lo aprendido (datos históricos) de un proyecto a otro; el empírico sostiene que la experiencia no es extrapolable | Pl. L107; PPT_00 p. 20; RES_Completo p. 13, 52 (no hay filmina que lo diga literal) | 1 · Pl. L107 |
| Qué es ciclo de vida y cuál es la diferencia con proceso | Ciclo de vida: fases y orden por los que progresa el proyecto/producto; es una representación del proceso. El proceso agrega cómo, quién y con qué (actividades, métodos, personas, herramientas) | PPT_00 p. 18, 25, 27; CLASE_01 §4 | 4 · Pl. L36, L42; WA t8, t9 |
| Tipos de ciclos de vida / cuáles conocés | Secuencial, iterativo/incremental, recursivo; ejemplos: cascada, entrega por etapas, espiral, evolutivo | PPT_00 p. 28; RES_Completo p. 14-16 | 2 · Pl. L42, L75 |
| Cómo se relaciona el ciclo de vida con procesos empíricos y definidos | Definido admite cualquiera; empírico solo iterativo-incremental | PDF p. 42; RES_Completo p. 14 | 1 · Pl. L75 |
| Cómo se aplica el iterativo e incremental en los procesos empíricos (o distinto en tradicional y empírico) | En empírico la iteración es un timebox (tiempo fijo) con alcance negociable y se inspecciona y adapta al final; en definido (PUD) el alcance de la iteración es fijo y se estima su duración | CLASE_02 §6; PDF p. 42 | 2 · Pl. L17, L42 |
| PUD y Scrum son iterativos e incrementales: ¿en qué se diferencian? | No alcanza con "definido vs empírico" ("faltaba algo respecto a las actividades"). Agregar: alcance fijo vs tiempo fijo; y que en PUD las iteraciones recorren flujos de trabajo/actividades prescriptos por el proceso, mientras que Scrum no prescribe actividades técnicas (marco deliberadamente incompleto) | CLASE_02 §6; PPT_05 p. 34; LIB_Scrum_Guide p. 4. **La respuesta exacta que buscaban no está registrada: lo de las actividades es inferencia** | 1 · WA t9 |
| Qué es proyecto y su ciclo de vida | Esfuerzo temporal, orientado a objetivos, único; su ciclo de vida (inicial, intermedia, final) está dentro del ciclo de vida del producto | PPT_05 p. 16-20; PPT_00 p. 26 | 1 · Pl. L36 |
| ¿Se puede tener un ciclo en cascada dentro de un sprint? | No: la gestión ágil se alimenta de la retroalimentación continua y en cascada llega tarde; en el sprint análisis, desarrollo e integración ocurren juntos | PDF p. 42 | PDF p. 3, 42 |
| La relación entre proceso de desarrollo y ciclo de vida es… | "Un ciclo de vida es una representación de un proceso" (opción marcada correcta) | PPT_00 p. 27 | P1 2023 4K4 MC 4; P1 2025 4K4 preg. 1 |
| Describir el ciclo de vida que usará el proyecto (definido / empírico) | Nombrarlo y justificarlo, **aclarando si las iteraciones son de duración fija o de alcance fijo** (el docente lo marcó "Incompleta" en las dos versiones) | P1 2024 4K1 (Tema B y variante), correcciones | P1 ×2 |
| Ciclo de vida del proyecto vs del producto en el dominio (probable) | El producto vive más que el proyecto; un producto atraviesa varios proyectos (versiones, mantenimiento) | PPT_00 p. 26; RES_Completo p. 9 | (probable; P1 2024 4K4 3c, 10/10) |
| ¿Qué criterios usarías para elegir el ciclo de vida? (probable) | Requerimientos claros y estables con baja incertidumbre → secuencial; necesidad de entregas tempranas o requerimientos volátiles → iterativo; sistemas grandes y riesgosos → recursivo | RES_Completo p. 13-14 (material de alumno) | (probable; está en el programa) |

## Trampas y errores que penalizan
- **Proceso y ciclo de vida no son sinónimos** (opción incorrecta en el MC de P1 2023); el ciclo de vida es una representación del proceso [PPT_00 p. 27].
- **Iterativo no es sinónimo de ágil:** PUD/RUP es definido e iterativo-incremental [CLASE_02 §6; PDF p. 42].
- **No existe cascada dentro de un sprint** [PDF p. 42].
- **Siempre decir si la iteración es de duración fija o de alcance fijo** (correcciones de P1 2024 4K1).
- **PUD vs Scrum:** "definido vs empírico" se consideró incompleto (WA t9). Ver la repregunta.
- **Recursivo no es lo mismo que iterativo/incremental** [CLASE_01 §5].
- **El ciclo de vida del producto no es el del proyecto:** el del producto llega hasta el retiro [PPT_00 p. 26].
- Dar respuestas puntuales: en WA t9 la docente "quería respuestas súper puntuales" (EXAMENES.md §6).

## Erratas del material sobre este tema
- **PDF p. 41** etiqueta al proceso como "el Qué" y al ciclo de vida como "el Cómo"; CLASE_01 §4 dice lo contrario (el ciclo de vida es la abstracción de fases y orden; el proceso dice cómo, quién y con qué). La PPT no usa esas etiquetas: decir "el ciclo de vida es una representación del proceso" [PPT_00 p. 27] y evitar el "qué/cómo".
- **RES_Breve** (y RES_Lascano p. 5) mencionan un "ciclo de vida en B", que no está en las PPT (ERRATAS_Y_HUECOS).
- **CLASE_01 §5** pone al RUP como ejemplo de método "altamente estructurado y secuencial"; RUP/PUD es definido pero iterativo-incremental [CLASE_02 §6; LIB_Pressman p. 72-74].
- **RES_Completo p. 13** dice que en el empírico "se suele prohibir el secuencial… no es viable después de 2 años (lo dice una teoría)": sin fuente en el material.
- PPT_05 p. 12 escribe "Iterativo" y PPT_00 p. 28 "Iterativo/Incremental": es el mismo tipo.
- Para el empírico, RES_Completo p. 13 dice que "se suele recomendar" el iterativo, mientras que el PDF p. 42 dice que es el único posible. Tomar la versión del PDF/CLASE (único posible) y, si repreguntan, justificar con el mecanismo de retroalimentación.

## Dónde repasar (en orden)
1. `U1_IS_en_Contexto/U1.1_Disciplina_IS/PPT_00_Introduccion_a_la_Ingenieria_de_Software.pdf` p. 17-30.
2. `U1_IS_en_Contexto/U1.3_Proceso_Proyecto_Producto/PPT_05_Componentes_de_Proyecto_SW.pdf` p. 1-15, 31, 34.
3. `U1_IS_en_Contexto/U1.1_Disciplina_IS/CLASE_01_Intro-IS-procesos-definidos-y-empiricos_Covaro.md` §4-5.
4. `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/CLASE_02_Componentes-de-un-proyecto-de-software_Covaro.md` §6.
5. `Examenes/Final/Temas_que_mas_salen_en_el_final.pdf` p. 41-42.
6. `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` p. 8-16.
7. `_Transversal/LIB_Pressman_7ed_Ingenieria_del_Software.pdf` p. 53-74 (flujos de proceso, modelos prescriptivos, PUD); `_Transversal/LIB_Sommerville_9ed_Ingenieria_de_Software.pdf` p. 45-73, 80-81.

## Huecos del material
- La PPT remite a McConnell, *Rapid Development* cap. 7, para los demás ciclos de vida, y ese libro no está en la carpeta (ERRATAS_Y_HUECOS). Los modelos concretos y sus ventajas/desventajas solo están en RES_Completo p. 14-16, RES_Moreno p. 12-16 y en Pressman/Sommerville.
- "Criterios para elección de ciclos de vida" no tiene filmina propia: solo RES_Completo p. 13-14 y Sommerville p. 80-81 (plan vs ágil). RES_Resumen tiene ese título, pero con contenido de proyecto.
- "Influencia en la administración de proyectos" tampoco tiene filmina propia; se arma con PPT_05 p. 31-34 y RES_Completo p. 11.
- La hoja oficial no dice qué se espera.
