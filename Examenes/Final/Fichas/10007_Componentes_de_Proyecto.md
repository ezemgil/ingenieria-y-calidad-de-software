# Bolilla 10007 — Componentes de un Proyecto de Software
Temas del programa: U1.3, U2.1 · Veces sorteada: 6 (Pl. L180 02/12/2026; Pl. L13 16/10/2024; Pl. L21 18/12/2024 sin relato; Pl. L86 04/02/2026; WA t1 y t7, ambos 05/08/2026) · Repreguntada en: ~3 coloquios por U1.3 (Pl. L36, L110; WA t8) y ~4 por plan de proyecto (Pl. L32b; WA t1, t8, t9), más 1 por riesgos (Pl. L93) (EXAMENES.md §2-3; aproximado)
Programa oficial: U1.3 "Vínculo proceso-proyecto-producto en la gestión de un proyecto de desarrollo de software" · U2.1 "Gestión de Proyectos basados en procesos definidos. Planificación para el desarrollo y el mantenimiento de productos de software. Métricas y Estimaciones de Software".

## Guion de exposición (5-8 min)
1. **Arranque: el vínculo proceso-proyecto-producto.** El proceso se adapta al proyecto; al proyecto se incorporan personas; las herramientas automatizan el proceso; el resultado es el producto [PPT_05 p. 15]. Proceso: actividades, métodos, prácticas y transformaciones (Sw-CMM) [PPT_05 p. 2-3].
2. **Qué es un proyecto y sus características:** orientado a objetivos (que guían, no ambiguos, alcanzables), de duración limitada (una línea de producción no es proyecto), tareas interrelacionadas basadas en esfuerzos y recursos (complejidad sistémica), único [PPT_05 p. 16-20].
3. **Administración de proyectos:** "tener el trabajo hecho" en tiempo, presupuesto y cumpliendo los requerimientos; aplicar conocimientos, habilidades, herramientas y técnicas. Incluye identificar requerimientos, fijar objetivos claros y alcanzables, y adaptar especificaciones y planes a los stakeholders [PPT_05 p. 22]. Metas y complejidades propias del software (intangible, proyectos excepcionales, procesos variables) [RES_Completo p. 16-17].
4. **Triple restricción:** objetivos/alcance, tiempo y costo; su balance afecta directamente la calidad; balancearlos es responsabilidad del líder [PPT_05 p. 23-25]. Tradicional: alcance fijo; ágil: tiempo fijo y alcance variable [CLASE_02 §6; CLASE_03 §2].
5. **Actores:** líder de proyecto y su relación con cliente, gerencia, equipo, subcontratistas y otros; equipo de proyecto: grupo pequeño comprometido con objetivos de los que se siente mutuamente responsable [PPT_05 p. 27-28].
6. **Plan de proyecto:** es al proyecto lo que la hoja de ruta a un viaje; documenta qué, cuándo, cómo y quién [PPT_05 p. 29-30]. "Planning is everything. Plans are nothing" [PPT_05 p. 21].
7. **Las 8 actividades de planificación** [PPT_05 p. 31]: alcance (de producto vs de proyecto y contra qué se mide cada uno, p. 32-33) · proceso y ciclo de vida (p. 34) · estimación: tamaño, esfuerzo, calendario, costo, recursos críticos (p. 35) · gestión de riesgos (p. 36-38) · asignación de recursos · programación · definición de controles · definición de métricas: dominios proceso/proyecto/producto y básicas tamaño, esfuerzo, tiempo, defectos (p. 39-43).
8. **Monitoreo y control** (no omitirlo): comparar lo planificado con lo real; un proyecto se atrasa "de a un día por vez" (Brooks) [PPT_05 p. 44-47].
9. **Factores de éxito y fracaso:** éxito: monitoreo y feedback, misión/objetivo claro, comunicación; fracaso: mala definición del problema, planificar con datos insuficientes, no seguir el plan, estimar sin datos históricos, nadie a cargo, etc. [PPT_05 p. 48-49].
10. **Cierre:** ¿para qué sirven estimaciones, métricas y riesgos, en qué momento y cómo se corrigen desvíos? [PPT_05 p. 50]. Enlace: en ágil también se planifica, en múltiples niveles (estrategia, portfolio, producto, release, iteración, día) [PPT_07 p. 28].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Vínculo proceso-proyecto-producto | El proceso se adapta al proyecto, que incorpora personas y usa herramientas, y se obtiene el producto | PPT_05 p. 15 |
| Proyecto | Esfuerzo temporal, orientado a objetivos, con tareas interrelacionadas, único | PPT_05 p. 16-20 |
| Orientación a objetivos | Los objetivos guían el proyecto; no deben ser ambiguos; además de claros, alcanzables | PPT_05 p. 17 |
| Duración limitada | Termina al alcanzar los objetivos; una línea de producción no es un proyecto | PPT_05 p. 18 |
| Administración de proyectos | Aplicar conocimientos, habilidades, herramientas y técnicas para cumplir los requerimientos del proyecto | PPT_05 p. 22 |
| Triple restricción | Alcance/objetivos, tiempo y costo; su balance determina la calidad; lo balancea el líder | PPT_05 p. 23-24 |
| Alcance fijo vs tiempo fijo | Tradicional: se fija el alcance y se derivan tiempo y costo. Ágil: tiempo (y recursos) fijo, alcance variable | CLASE_02 §6; RES_Completo p. 59 |
| Líder de proyecto | Rol de gestión que planifica, controla, balancea la triple restricción e interactúa con todos los stakeholders | PPT_05 p. 23, 27; CLASE_02 §3 |
| Equipo de proyecto | Grupo, usualmente pequeño, con conocimientos diversos y sinergia, que se siente responsable como unidad | PPT_05 p. 28 |
| Plan de proyecto | Hoja de ruta: qué, cuándo, cómo y quién; documento vivo | PPT_05 p. 29-30; CLASE_02 §4 |
| Actividades de planificación | Alcance, proceso y ciclo de vida, estimación, riesgos, asignación de recursos, programación, controles, métricas | PPT_05 p. 31 |
| Alcance de producto vs de proyecto | Producto: características del producto, se mide contra la ERS. Proyecto: todo el trabajo y solo el trabajo para entregarlo, se mide contra el plan | PPT_05 p. 32-33 |
| Estimaciones | Tamaño, esfuerzo, calendario, costo y recursos críticos | PPT_05 p. 35 |
| Riesgo | Problema esperando para suceder; evento que podría comprometer el éxito del proyecto | PPT_05 p. 36 |
| Exposición al riesgo | Probabilidad de ocurrencia × impacto; sirve para priorizar | CLASE_02 §8; RES_Completo p. 22 |
| Gestión de riesgos | Identificar, analizar, planificar, seguimiento y control, a lo largo de todas las fases | PPT_05 p. 37 |
| Métricas: dominios y básicas | Proceso, proyecto, producto (las de proyecto se consolidan en métricas de proceso públicas). Básicas: tamaño, esfuerzo, tiempo (calendario), defectos | PPT_05 p. 39-40 |
| Monitoreo y control | Comparar lo planificado con lo real para corregir desvíos a tiempo | PPT_05 p. 44-47 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → 10003 Métricas: "pidió que profundizara en métricas" (WA t1); métricas, dominios, velocidad vs capacidad (WA t8).
- → 10004 Estimaciones: en WA t7 lo cortaron justo al llegar a estimación dentro del plan.
- → 10005/10006 Procesos y ciclos de vida: definir proceso y ciclo de vida es parte del plan; las 3 P (Pl. L110; WA t8).
- → Ágil (10001 Scrum, 10013 requerimientos ágiles): "¿en Agile existe el plan?" (WA t1); triple restricción tradicional vs ágil y "¿conocés una manera de aplicar ágil?" → Scrum (Pl. L86).
- → 10021 Prácticas continuas: tras cortar el tema (Pl. L13, WA t7).
- → 10019 Nexus: WA t7.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Proyecto y características; administración de proyectos (qué es, metas, complejidades) | Características: objetivos, duración limitada, tareas interrelacionadas, único. Metas: entregar a tiempo, dentro del presupuesto, cumpliendo expectativas, con un equipo que funcione bien. Complejidades: producto intangible, proyectos excepcionales, procesos variables | PPT_05 p. 16-22; RES_Completo p. 16-17 | 1 · Pl. L86 |
| Triple restricción en tradicional vs ágil; diferencia entre proyectos con tiempo fijo y con alcance fijo | Tradicional: alcance fijo, se negocian tiempo y costo. Ágil: tiempo fijo (timebox) y recursos estables, se negocia el alcance (priorizado por valor) | PPT_05 p. 23-24; CLASE_02 §6; CLASE_03 §2; RES_Completo p. 59 | 1 · Pl. L86 |
| "¿Qué tiene un plan de proyecto?" (insistieron en monitoreo y control) | Las 8 actividades, y destacar que la definición de controles y métricas sostiene el monitoreo y control (planificado vs real) | PPT_05 p. 31, 44-47 | 1 · WA t9 |
| Plan de proyecto: qué es, para qué sirve, sus actividades / componentes del plan / cada uno de sus puntos | Hoja de ruta (qué, cuándo, cómo, quién) + las 8 actividades | PPT_05 p. 29-31 | 4 · Pl. L32b; WA t1, t7, t8 |
| ¿En Agile existe el plan? Diferencia con tradicional | Sí: se planifica en múltiples niveles (release, iteración, día…); lo importante es planificar, no el documento. En tradicional, plan único al inicio, alcance fijo, controlado por el líder | PPT_07 p. 28; PPT_05 p. 21; RES_Completo p. 56 | 1 · WA t1 |
| Relación de "las cuatro P" / diferencias entre las 3 P | Proceso (teórico) que se adapta al proyecto; proyecto (instancia, con personas y fechas); producto (resultado). Pressman agrega personal: personal, producto, proceso, proyecto | PPT_05 p. 15; PDF p. 41; LIB_Pressman p. 581-583 | 3 · WA t1, t8; Pl. L110 |
| Gestión de riesgos en la planificación: concepto, exposición, actitudes | Riesgo = problema esperando suceder; exposición = probabilidad × impacto; actitudes: negación, reactiva, proactiva (mitigación y contingencia) | PPT_05 p. 36-37; CLASE_02 §8; RES_Completo p. 22-23 (las actitudes no están en la PPT) | 1 · Pl. L93 |
| Qué es proyecto y su ciclo de vida | Su ciclo de vida (inicial, intermedia, final) está dentro del ciclo de vida del producto, que es más largo | PPT_05 p. 9-10 | 1 · Pl. L36 |
| Componentes del proyecto: plan, WBS, triple restricción | WBS/EDT: descomposición jerárquica del trabajo para estimar de abajo hacia arriba | PDF p. 4, 10; LIB_McConnell p. 144-165. **(sin fuente en las PPT)** | PDF p. 4 |
| En gestión tradicional, ¿cómo ajustás la triple restricción si el cliente fija el presupuesto? | Identificar la variable fija (costo) y negociar alcance y/o tiempo (por ejemplo, entregas parciales); 10/10 en el parcial | P1 2024 4K4 3b; PPT_05 p. 23-25 | P1 |
| ¿Qué debe cumplirse para hablar de proyecto? (probable) | Temporal, resultado único, orientado a objetivos, tareas interrelacionadas | PPT_05 p. 16-20 | (probable; Recup. 2023 MC 5) |
| Alcance de producto vs alcance de proyecto y contra qué se mide cada uno (probable) | Producto contra la ERS; proyecto contra el plan de proyecto | PPT_05 p. 32-33 | (probable) |

## Trampas y errores que penalizan
- **Monitoreo y control:** no omitirlo al hablar del plan; insistieron hasta que apareció (WA t9) [PPT_05 p. 44-47].
- **Métricas básicas completas:** tamaño, esfuerzo, **calendario** (tiempo) y defectos. En Pl. L119 no dejaron avanzar hasta que se dijo "calendario" [PPT_05 p. 40].
- **Las 8 actividades de planificación**: las listas incompletas se repreguntan (EXAMENES.md §4, ítem 13).
- **Alcance de producto ≠ alcance de proyecto**, y cada uno se mide contra algo distinto (ERS vs plan) [PPT_05 p. 32-33].
- **La calidad no es una cuarta variable negociable:** es el resultado del balance de las tres [PPT_05 p. 23-24].
- **Una línea de producción no es un proyecto** [PPT_05 p. 18].
- **3 P vs 4 P:** el diagrama de la cátedra tiene proceso, proyecto, producto, personas y herramientas [PPT_05 p. 15]; Pressman habla de 4 P (personal, producto, proceso, proyecto). Decir las dos si preguntan "las cuatro P".
- **"Planning is everything, plans are nothing":** lo que vale es planificar; el plan cambia [PPT_05 p. 21; CLASE_02 §4].

## Erratas del material sobre este tema
- **RES_Completo p. 24** agrega "Costos" a las métricas básicas; la PPT_05 p. 40 y PPT_11 p. 4 dan 4: tamaño, esfuerzo, tiempo (calendario) y defectos.
- **RES_Completo p. 22:** el riesgo "organizacional" repite el texto del riesgo de producto (ERRATAS_Y_HUECOS); la definición buena de organizacional/negocio está en el ítem siguiente de la misma página.
- **CLASE_02 §4** lista solo 5 actividades de planificación (le faltan asignación de recursos, programación y definición de controles); la PPT_05 p. 31 tiene 8.
- **CLASE_02 §3** pide objetivos "alcanzables y medibles"; la PPT_05 p. 17 dice "no ambiguos" y "alcanzables" (RES_Completo p. 16 agrega "medibles"). Decir los tres, aclarando que la PPT nombra no ambiguos y alcanzables.
- **RES_Completo p. 20** afirma que "el alcance del proyecto es menor que el alcance del producto": no está en la PPT, que solo los define y dice contra qué se miden.
- RES_Resumen: bajo el título "Criterios para elección de ciclos de vida" hay contenido de proyecto (útil para este tema, mal ubicado).

## Dónde repasar (en orden)
1. `U1_IS_en_Contexto/U1.3_Proceso_Proyecto_Producto/PPT_05_Componentes_de_Proyecto_SW.pdf` p. 15-50 (completo).
2. `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/PPT_11_Metricas_en_los_Diferentes_Enfoques.pdf` p. 2-7.
3. `U2_Gestion_Lean_Agil/U2.5_Scrum_Nexus_Metricas_Agiles/PPT_07_Scrum_2020_Planificacion_release_sprint_Metricas.pdf` p. 28-29 (niveles de planificación ágil).
4. `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/CLASE_02_Componentes-de-un-proyecto-de-software_Covaro.md` §1-9.
5. `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` p. 16-25.
6. `Examenes/Final/Temas_que_mas_salen_en_el_final.pdf` p. 4, 41.
7. `_Transversal/LIB_Pressman_7ed_Ingenieria_del_Software.pdf` p. 581-595 (4 P, W5HH), p. 667-679 (riesgos); `_Transversal/LIB_Sommerville_9ed_Ingenieria_de_Software.pdf` p. 611-620 (riesgos), p. 636-648 (plan y calendarización); `U1_IS_en_Contexto/U1.1_Disciplina_IS/LIB_Brooks_1995_The_Mythical_Man-Month.pdf` p. 153-162 (atraso día a día).

## Huecos del material
- WBS/EDT y Gantt no tienen filmina; salen en el PDF de temas (p. 4, 10), en RES_Completo p. 23 (Gantt) y en la bibliografía.
- "Riesgos típicos" (PPT_05 p. 38) y el diagrama de gestión de riesgos (p. 37) son imágenes con texto parcial. Las actitudes ante el riesgo (negación, reactiva, proactiva) solo están en RES_Completo p. 22 y Pressman cap. 28.
- Las filminas de monitoreo y control (p. 44-47) son casi solo imágenes: el contenido se reconstruye con CLASE_02 §9 y Brooks.
- Pl. L21 no tiene relato y Pl. L13 cortó a la mitad: hay poca evidencia de qué repreguntan dentro del tema.
