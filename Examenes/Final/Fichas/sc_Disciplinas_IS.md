# Bolilla s/c — Disciplinas de la Ingeniería de Software
Temas del programa: U1.1 · Veces sorteada: 1 (Pl. L17, 04/12/2024) · Repreguntada en: 0 coloquios como subtema U1.1 (EXAMENES.md §2; aproximado: la planilla es colaborativa, con relatos incompletos y sesgo de autoselección)
Programa oficial (U1.1, planificación 2026): La disciplina de Ingeniería del Software, ¿qué comprende? · Estado actual y antecedentes; la crisis del software · Disciplinas que conforman la Ingeniería de Software · Ejemplos de grandes proyectos de software fallidos y exitosos.
Nota: el código de la bolilla es desconocido (no hay hoja oficial; el título sale de Pl. L17).

## Guion de exposición (5-8 min)
1. **Arranque: qué es el software.** Conjunto de programas más la documentación que lo acompaña; tres tipos: de sistema, utilitarios y de aplicación [PPT_00 p. 2].
2. **Por qué el software no es manufactura** (5 razones): es menos predecible, no hay producción en masa (casi ningún producto es igual a otro), no todas las fallas son errores, no se gasta, no lo gobiernan las leyes de la física [PPT_00 p. 3].
3. **Antecedentes y crisis.** 1968 nace el término (conferencia OTAN); 1975 Mythical Man-Month; años 80 primeros grandes errores; 1987 No Silver Bullet (características esenciales); 1991-1993 CMM; 2000 CMMI; 2001 Manifiesto Ágil; 2003 Lean Software Development [PPT_00 p. 4]. Crisis del software: dificultad para producir software sin defectos, comprensible y verificable [RES_Completo p. 7].
4. **Los síntomas:** producto que no satisface al cliente, difícil de extender, mala documentación, mala calidad, más tiempo y costo que lo presupuestado [PPT_00 p. 7]; factores de éxito (involucramiento del usuario 15,9 %, apoyo gerencial…) y de fracaso (requerimientos incompletos 13,1 %…) [PPT_00 p. 10-11]. Conclusión: saber programar no alcanza [PPT_00 p. 12].
5. **Qué es la IS.** Parnas: construcción multipersona de software multiversión [PPT_00 p. 13]. Cuerpo de conocimiento SWEBOK v3 (IEEE, 2014), 15 áreas de conocimiento [PPT_00 p. 14-15].
6. **Núcleo: los tres grupos de disciplinas** [PPT_00 p. 16]:
   - Técnicas: requerimientos, análisis y diseño, construcción, prueba, despliegue.
   - De gestión: planificación de proyecto, monitoreo y control de proyectos.
   - De soporte: gestión de configuración, aseguramiento de calidad, métricas.
7. **Por qué las de soporte son "paraguas":** son transversales a todo el proyecto y acompañan al producto durante todo su ciclo de vida (ejemplo: SCM) [PPT_01 p. 9-10].
8. **Cómo se reparten en la materia:** de las técnicas solo se profundiza testing; de gestión, la planificación tradicional y los marcos ágiles (Scrum, Kanban, Nexus); de soporte, QA, SCM y métricas [CLASE_01 §6]. Las disciplinas de gestión adaptan el proceso al proyecto y las de soporte recubren todas las actividades del proceso [RES_Completo p. 25].
9. **Cierre / enlace:** la misma división aparece en las categorías de áreas de proceso de CMMI (Administración de proyectos: PP, PMC, REQM…; Soporte: CM, PPQA, MA…; Ingeniería: RD, TD, PI, VER, VAL) [PPT_12 p. 50]. Ofrecer seguir por procesos definidos vs empíricos (que es justo donde llevó el tribunal en Pl. L17).

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Software | Programas más toda la documentación que los acompaña; no es solo código | PPT_00 p. 2; CLASE_01 §1 |
| Tipos de software | De sistema, utilitarios y de aplicación | PPT_00 p. 2 |
| Software vs manufactura | Cinco razones: menos predecible, sin producción en masa, no toda falla es error, no se gasta, no lo rigen leyes físicas | PPT_00 p. 3 |
| Crisis del software | Conjunto de dificultades (calidad, costos, plazos) planteado en la conferencia OTAN de 1968; origen de la disciplina | PPT_00 p. 4; RES_Completo p. 7 |
| Hitos históricos | 1968 OTAN, 1975 MMM, 1987 No Silver Bullet, 1989 Humphrey, 1991 CMM, 2000 CMMI, 2001 Manifiesto Ágil, 2003 Lean SD | PPT_00 p. 4 |
| Ley de Brooks / mes-hombre | Agregar gente a un proyecto atrasado lo atrasa más | CLASE_01 §2; LIB_Brooks_1995 p. 24-39 |
| No Silver Bullet | No hay una única innovación que mejore por sí sola en un orden de magnitud la productividad, por las dificultades esenciales | PPT_00 p. 4; LIB_Brooks_1986 p. 1-2 |
| Dificultades esenciales | Complejidad, conformidad, mutabilidad e invisibilidad (inherentes al software); las accidentales son las de la producción y se atacaron con lenguajes de alto nivel, time-sharing, entornos | LIB_Brooks_1986 p. 2-6 |
| Problemas del desarrollo | No satisface al cliente, difícil de extender, mala documentación, mala calidad, excede tiempo y costo | PPT_00 p. 7 |
| Factores de éxito / fracaso | Éxito: involucramiento del usuario, apoyo gerencial, requerimientos claros, planeamiento… Fracaso: requerimientos incompletos, falta de involucramiento, falta de recursos… | PPT_00 p. 10-11 |
| Ingeniería de Software | Parnas: construcción multipersona de software multiversión | PPT_00 p. 13 |
| SWEBOK | Cuerpo de conocimiento de IS de IEEE, v3 (2014), 15 áreas | PPT_00 p. 14-15 |
| Disciplinas técnicas | Construyen el producto: requerimientos, análisis y diseño, construcción, prueba, despliegue | PPT_00 p. 16 |
| Disciplinas de gestión | Planificación de proyecto y monitoreo y control de proyectos | PPT_00 p. 16 |
| Disciplinas de soporte | Gestión de configuración, aseguramiento de calidad y métricas; transversales ("paraguas") | PPT_00 p. 16; PPT_01 p. 9-10 |
| Proceso de software | Conjunto de actividades, métodos, prácticas y transformaciones para desarrollar o mantener software (Sw-CMM) | PPT_00 p. 17-18 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → 10006 Procesos definidos vs empíricos: en el único coloquio (Pl. L17) lo frenaron en las disciplinas de gestión y le pidieron "todo" de empíricos y definidos, y cómo se aplica distinto el ciclo iterativo-incremental en uno y otro.
- → 10007 Componentes de un proyecto: las disciplinas de gestión son, justamente, planificación (plan de proyecto) y monitoreo y control [PPT_05 p. 29-47].
- → 10002 SCM, 10003 Métricas, 10008 Calidad: son las tres disciplinas de soporte; SCM se presenta como actividad paraguas [PPT_01 p. 9].
- → 10010 Testing: es la única disciplina técnica que la materia desarrolla [CLASE_01 §6].
- → U4.2 CMMI: las categorías de áreas de proceso (Administración de proyectos, Soporte, Administración de procesos, Ingeniería) reflejan la misma división [PPT_12 p. 50].
- → 10018/10015 Lean y Kanban: fue el tercer tema en Pl. L17.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| (Expuso el tema) "en las disciplinas de gestión me frenaron" | Gestión = planificación de proyecto + monitoreo y control. Conviene enlazar ya: cómo se planifica depende de si el proceso es definido o empírico | PPT_00 p. 16; PPT_05 p. 31, 44-47 | 1 · Pl. L17 |
| Procesos empíricos y definidos, "todo" | Definido: inspirado en líneas de producción, asume que repetir el proceso da los mismos resultados, control por predictibilidad. Empírico: variables cambiantes, resultados distintos, control por inspección frecuente y adaptación; patrón asumir-construir-retroalimentar-revisar-adaptar | PPT_00 p. 19-24 | 1 · Pl. L17 (ver ficha 10006) |
| Cómo se aplica distinto el ciclo de vida iterativo incremental en tradicional y en empírico | En definido (ej. PUD) cada iteración tiene alcance fijo y se estima el tiempo; en empírico (Scrum) el tiempo es fijo (timebox) y el alcance se adapta. El definido admite cualquier ciclo de vida; el empírico, solo iterativo-incremental | CLASE_02 §6; PDF p. 42 | 1 · Pl. L17 |
| Lean y Kanban | Fuera de esta bolilla: ver fichas 10015 / 10018 | PPT_10 | 1 · Pl. L17 |
| ¿Qué es la ingeniería de software? (probable) | Definición de Parnas; disciplina que abarca todos los aspectos de la producción de software, de la especificación al mantenimiento | PPT_00 p. 13; RES_Completo p. 7 | (probable) |
| ¿Por qué no se puede comparar el software con la manufactura? (probable) | Las 5 razones de la filmina | PPT_00 p. 3 | (probable) |
| ¿Qué distingue a la IS de otras ingenierías? (probable) | El producto es intangible (respuesta marcada correcta en un parcial) | P1 2023 4K4 MC 1; RES_Completo p. 17 | (probable; salió 2 veces en P1/Recup.) |
| Características esenciales según Brooks / por qué separa esenciales y accidentales (probable) | Complejidad, conformidad, mutabilidad, invisibilidad; las accidentales se pueden atacar con herramientas, las esenciales no | LIB_Brooks_1986 p. 2-6 | (probable; salió 5 veces en P1/Recup.) |
| ¿Por qué SCM / QA / métricas son "de soporte" o "paraguas"? (probable) | Porque son transversales a todo el proyecto y acompañan al producto durante todo su ciclo de vida | PPT_01 p. 9-10 | (probable) |
| ¿Qué fue la crisis del software? (probable) | Planteada en la conferencia OTAN 1968: software con defectos, costoso, fuera de plazo; dio origen a la disciplina | PPT_00 p. 4; RES_Completo p. 7 | (probable) |

## Trampas y errores que penalizan
- **Software no es igual a código:** siempre incluir la documentación [PPT_00 p. 2; CLASE_01 §1].
- **Monitoreo y control es disciplina de gestión, no de soporte; métricas es de soporte** [PPT_00 p. 16]. No mezclar.
- **Testing:** la PPT_00 p. 16 lo ubica entre las técnicas ("Prueba"), pero la PPT_01 p. 10 dibuja "Prueba de software" dentro de las disciplinas de soporte, junto al control de calidad. Si preguntan, decir "técnica" según la PPT de introducción y aclarar que, como actividad de control de calidad, también aparece en el diagrama de soporte.
- **Fecha de No Silver Bullet:** para la cátedra, 1987 [PPT_00 p. 4] (ver erratas).
- **No confundir los 3 grupos de disciplinas con las 15 áreas del SWEBOK** [PPT_00 p. 15-16].
- **No bajar el ritmo:** en Pl. L17 cortaron en gestión y cambiaron de tema. Tener preparado el enganche hacia procesos definidos/empíricos (EXAMENES.md §6).

## Erratas del material sobre este tema
- CLASE_01 §2 fecha No Silver Bullet en 1986; PPT_00 p. 4 dice 1987. Para el examen, usar 1987 (ERRATAS_Y_HUECOS). El archivo LIB de la carpeta se llama "1986".
- CLASE_01 §1 da 4 diferencias con la manufactura (unicidad, imprevisibilidad, no se desgasta, leyes físicas) y omite "no todas las fallas son errores"; la PPT_00 p. 3 da 5.
- RES_Completo p. 8 agrega a las técnicas "documentación" y "capacitaciones a usuarios", que no están en la PPT_00 p. 16.
- RES_Completo p. 8: el título "Proyectos fallidos / exitosos" no tiene contenido (ERRATAS_Y_HUECOS).
- PPT_00 p. 13 escribe "Parmas" (es Parnas) y p. 14 "SEBOK" (es SWEBOK). El texto extraído de p. 16 está desordenado: la lectura correcta de las columnas es la del guion (coincide con CONCEPTOS.md).

## Dónde repasar (en orden)
1. `U1_IS_en_Contexto/U1.1_Disciplina_IS/PPT_00_Introduccion_a_la_Ingenieria_de_Software.pdf` p. 2-16 (y p. 17-18 para el enlace con proceso).
2. `U3_Software_como_Producto/U3.1_SCM/PPT_01_SCM.pdf` p. 9-10 (soporte como paraguas).
3. `U4_Aseguramiento_Calidad/U4.1_Calidad_SQA/PPT_12_PPQA_Intro.pdf` p. 49-50 (categorías CMMI).
4. `U1_IS_en_Contexto/U1.1_Disciplina_IS/CLASE_01_Intro-IS-procesos-definidos-y-empiricos_Covaro.md` §1-3, §6.
5. `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` p. 7-8, 25.
6. `_Transversal/RES_Moreno_plan-viejo_1_IS-y-Gestion.pdf` p. 2-4 (crisis, éxito/fracaso, Ariane 5).
7. `U1_IS_en_Contexto/U1.1_Disciplina_IS/LIB_Brooks_1986_No_Silver_Bullet.pdf` p. 1-16; `LIB_Brooks_1995_The_Mythical_Man-Month.pdf` p. 24-39.
8. `_Transversal/LIB_Pressman_7ed_Ingenieria_del_Software.pdf` p. 37-41 (actividades estructurales y sombrilla); `LIB_Sommerville_9ed` p. 21-31.

## Huecos del material
- La lista de las 15 áreas del SWEBOK está en imagen (PPT_00 p. 14) y no figura en el texto: si la piden, no hay fuente de texto en la carpeta.
- Ejemplos de proyectos fallidos y exitosos: en la PPT son imágenes (p. 8-9: errores costosos, Toyota Prius); el RES_Completo deja el título vacío. Solo RES_Moreno p. 4 (Ariane 5) y RES_Resumen dan ejemplos, que son material de alumno.
- Sin hoja oficial ni relato completo: no se sabe qué espera el tribunal más allá de la PPT_00. Solo hay 1 sorteo registrado.
