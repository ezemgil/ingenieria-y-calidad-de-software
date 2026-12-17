# Múltiple opción: planificación en procesos definidos vs ágiles

17 preguntas generadas por un subagente a partir del material, con distractores pensados para dudar. Cada pregunta trae la correcta, por qué tienta cada distractor y la fuente. Las fuentes `CLASE_` son apuntes y las `LIB_` son bibliografía; la autoridad ante contradicciones es PPT > Guía > LIB > CLASE > RES.

Letras correctas: A 4 (3, 6, 10, 13) · B 4 (4, 8, 12, 16) · C 5 (2, 5, 9, 14, 17) · D 4 (1, 7, 11, 15).

## Preguntas

**1. Sobre la tabla de niveles de planificación de la cátedra, ¿cuál afirmación es FALSA?**
A) En el nivel Día participa el Equipo Scrum (al menos los que trabajan en IPB) y el foco es cómo completar lo comprometido.
B) La iteración tiene un horizonte de 1 semana a 1 mes y su entregable es el Objetivo del Sprint junto con el Sprint Backlog.
C) El nivel Producto lo trabajan el Product Owner y los stakeholders, con foco en la visión y evolución del producto en el tiempo.
D) El Plan de Release lo arman el Product Owner y los stakeholders; el Equipo Scrum recién interviene en la iteración.
**Correcta:** D. **Por qué:** en la tabla, el "Quién" del Release es "Equipo Scrum, Stakeholders". El par PO + stakeholders es el de Producto.
**Distractores:** A) "al menos los que trabajan en IPB" suena a detalle inventado, pero es literal. B) quien memorizó "2 a 4 semanas" (CLASE_07) desconfía de "1 semana a 1 mes", que es la versión de la PPT. C) tiene la misma pareja de actores que D; quien no distingue Producto de Release no sabe cuál de las dos es la falsa.
**Fuente:** PPT_07 p. 29.

**2. Un Product Owner, junto con el Equipo Scrum y stakeholders, decide postergar dos features para llegar a una fecha comprometida dentro de unos 6 meses, sin resignar calidad. ¿En qué nivel de la cebolla está trabajando y qué entregable actualiza?**
A) Producto; la Visión de Producto y el Roadmap.
B) Portfolio; el Backlog de Portfolio.
C) Release; el Plan de Release.
D) Iteración; el Objetivo del Sprint.
**Correcta:** C. **Por qué:** el foco del Release es balancear continuamente el valor de cliente y la calidad global con las restricciones de alcance, cronograma y presupuesto. Su horizonte es de 3 (o menos) a 9 meses, lo hacen el Equipo Scrum y los stakeholders, y su entregable es el Plan de Release.
**Distractores:** A) el horizonte de Producto ("arriba de varios meses o más") también abarca 6 meses, y "roadmap" suena a fechas. B) la presencia de stakeholders se asocia con portfolio. D) "fecha comprometida" hace pensar en el compromiso del Sprint.
**Fuente:** PPT_07 p. 29.

**3. En la filmina "¿Qué y cuándo estimar?", ¿cómo aparecen estimados los elementos de cada nivel?**
A) Productos del portfolio en talles; features en puntos; tareas en horas.
B) Todo en story points, para que la velocidad sirva en todos los niveles.
C) Productos del portfolio en puntos; features en talles; tareas en puntos.
D) Productos del portfolio en horas ideales; features y tareas en puntos.
**Correcta:** A. **Por qué:** el Portfolio backlog trae talles (M, S, XL, L), el Product backlog features con puntos (5, 5, 2, 5, 8) y las tareas del Sprint backlog horas.
**Distractores:** B) suena "más ágil" y coherente, pero ignora que la granularidad cambia según el nivel. C) invierte las unidades de los niveles. D) mezcla las horas ideales, que se usan para la capacidad, con la estimación de portfolio.
**Fuente:** PPT_07 p. 30 (filmina en imagen, verificada rasterizada).

**4. El líder de un proyecto dirigido por plan detalla las tareas de las próximas semanas y deja como tareas amplias lo que ocurrirá dentro de varios meses. Según Pressman, ¿qué corresponde decir?**
A) Es un error: un plan tradicional debe tener desde el inicio el mismo nivel de detalle en todo el horizonte.
B) Aplica el principio de ajustar la granularidad: el detalle va de poco a mucho a medida que avanza el tiempo.
C) Es una práctica propia de la planificación ágil; aplicada a un plan tradicional, lo vuelve un proceso empírico.
D) Es correcto, pero Pressman advierte que un plan con mucha granularidad implica un seguimiento menos frecuente.
**Correcta:** B. **Por qué:** es el Principio 7 ("la granularidad va de poca a mucha conforme el tiempo avanza"). Pressman aclara que estos principios se aplican sin importar el rigor de la planeación.
**Distractores:** A) es el estereotipo de que el plan tradicional es detallado y fijo. C) asocia toda planificación por niveles con lo ágil; además, nada en el material dice que eso vuelva empírico a un proceso. D) invierte la relación: según Pressman, mucha granularidad significa seguimiento y control frecuentes.
**Fuente:** LIB_Pressman_7ed p. 115 (filosofías de planeación) y p. 116 (Principios 3 y 7).

**5. Sobre el plan de proyecto en la gestión tradicional (dirigida por plan), ¿cuál afirmación es FALSA?**
A) Se confecciona al inicio, cuando la incertidumbre es mayor, y por eso se maneja como un documento vivo.
B) Sommerville propone revisar el avance contra el calendario cada cierto tiempo, por lo general de dos a tres semanas.
C) Una vez aprobado, el calendario no se modifica: los desvíos se absorben con la contingencia ya prevista.
D) Ante problemas serios, puede implicar renegociar con el cliente restricciones, entregables y un nuevo calendario.
**Correcta:** C. **Por qué:** para Sommerville los cambios al plan son inevitables, se revisa regularmente y en los proyectos tradicionales el plan de inicio debe modificarse.
**Distractores:** A) "documento vivo" suena a jerga ágil, pero lo dice el apunte sobre la gestión tradicional. B) una revisión cada 2-3 semanas parece un sprint, pero Sommerville la describe para el desarrollo dirigido por plan. D) suena a ruptura del contrato, pero es lo que indica Sommerville. C tienta porque es medio verdadera: Sommerville pide contingencia para no renegociar hitos en cada ciclo, no para no modificar el plan.
**Fuente:** LIB_Sommerville_9ed p. 637, 639, 643-644; CLASE_02 § 4 (apunte).

**6. Según Sommerville, ¿qué pasa con el calendario inicial en un proyecto ágil frente a uno dirigido por plan?**
A) Ambos lo necesitan; en el ágil es menos detallado y cada fase se calendariza de forma iterativa.
B) Solo el dirigido por plan lo arma; en el ágil lo reemplaza el Product Backlog priorizado.
C) Ambos arman el calendario completo al inicio; el ágil solo lo revisa con mayor frecuencia.
D) El ágil lo arma solo si hay un contrato de por medio; si el producto es propio, no hace falta.
**Correcta:** A. **Por qué:** "Tanto los procesos basados en un plan como los ágiles precisan de un calendario de proyecto inicial", con menos detalle en el ágil. En el tradicional el calendario completo se elabora al inicio y después se modifica.
**Distractores:** B) suena pro-ágil y se descarta "por agilismo" al revés. C) acierta en que los dos tienen calendario, pero le atribuye al ágil el calendario completo del tradicional. D) se apoya en que p. 644 menciona los compromisos contractuales, pero p. 639 dice que el plan de inicio hace falta sin importar el enfoque.
**Fuente:** LIB_Sommerville_9ed p. 639 y 644.

**7. Sommerville presenta argumentos a favor y en contra del desarrollo dirigido por plan. ¿Cuál es un argumento A FAVOR?**
A) Retrasar las decisiones hasta que hagan falta evita tener que volver a trabajar.
B) Las decisiones tempranas rara vez deben revisarse, así que el plan se mantiene estable.
C) Permite eliminar la incertidumbre en la etapa de requerimientos y así fijar el alcance.
D) Permite considerar la disponibilidad de personal y descubrir dependencias antes de empezar.
**Correcta:** D. **Por qué:** la planeación temprana permite tener en cuenta los asuntos de la organización (disponibilidad de personal, otros proyectos) y descubrir problemas y dependencias antes de iniciar.
**Distractores:** A) es un argumento real del mismo párrafo, pero es el argumento en contra (a favor de lo ágil). B) contradice el argumento en contra: muchas decisiones tempranas sí deben revisarse. C) sale del cuadro comparativo de un resumen de alumno, no de los argumentos de Sommerville.
**Fuente:** LIB_Sommerville_9ed p. 641. Origen del distractor C: RES_Completo_2023 p. 158.

**8. Según Sommerville, ¿cómo se compara la iteración en un enfoque basado en un plan con la de un enfoque ágil?**
A) El basado en plan no itera: cada etapa se ejecuta una vez, se aprueba su documento y se pasa a la siguiente.
B) El basado en plan itera dentro de cada actividad, con documentos entre etapas; el ágil, a través de ellas.
C) Ambos iteran a través de las actividades; la diferencia está solo en la duración de cada iteración.
D) El basado en plan itera entre actividades, pero no admite entrega incremental, que es exclusiva del ágil.
**Correcta:** B. **Por qué:** "En un enfoque basado en un plan, la iteración ocurre dentro de las actividades con documentos formales [...] En un enfoque ágil, la iteración ocurre a través de las actividades."
**Distractores:** A) es la idea de que "plan = cascada pura". C) reduce la diferencia a la duración del timebox. D) invierte dentro/a través y además niega algo que Sommerville afirma en la misma página: un proceso dirigido por plan soporta el desarrollo y la entrega incrementales.
**Fuente:** LIB_Sommerville_9ed p. 80.

**9. Un equipo usa RUP con iteraciones. Para la iteración 2 eligen 5 casos de uso y estiman que les llevará 7 semanas; la iteración 1 había durado 3 meses. ¿Qué afirmación es correcta?**
A) Al trabajar con iteraciones, el proceso pasó a ser empírico; solo le falta fijar la duración de cada una.
B) Está mal planteado: en cualquier iteración el tiempo debe quedar fijo, sea el proceso definido o empírico.
C) Es coherente con un proceso definido con ciclo de vida iterativo: fijan el alcance y estiman la duración.
D) Es incoherente: un proceso definido como RUP exige un ciclo de vida secuencial, no iterativo.
**Correcta:** C. **Por qué:** los ciclos iterativos e incrementales no son exclusivos de lo ágil. En un proceso definido (RUP), en cada iteración el alcance es fijo y se estima el tiempo; en Scrum se fija el tiempo y el alcance se adapta.
**Distractores:** A) confunde ciclo de vida (iterativo) con tipo de proceso (empírico). B) generaliza el timebox de Scrum a cualquier iteración. D) confunde "definido" con "secuencial"; CLASE_01 § 5 alimenta esa confusión (ver "Puntos con cuidado").
**Fuente:** CLASE_02 § 6 y CLASE_03 § 2 (apuntes). Respaldo de libro para "iterativo/incremental no es exclusivo de lo ágil": LIB_Sommerville_9ed p. 80.

**10. Un compañero dice en el coloquio: "Scrum es un ciclo de vida iterativo e incremental". ¿Qué corrección es la más precisa según el material?**
A) Scrum es un proceso que se apoya en un ciclo de vida iterativo e incremental; el ciclo de vida solo fija fases y orden.
B) Es correcto: en los procesos empíricos, ciclo de vida y proceso son lo mismo porque no hay fases predefinidas.
C) Scrum es un ciclo de vida recursivo, porque en cada sprint se vuelve a profundizar sobre el mismo producto.
D) Scrum no tiene ciclo de vida: al ser empírico, define quién hace qué y con qué herramientas, pero no fases.
**Correcta:** A. **Por qué:** el ciclo de vida es una representación del proceso que especifica las fases y su orden. El proceso agrega actividades, métodos, personas y herramientas. Los procesos empíricos, como Scrum, se apoyan en ciclos iterativos e incrementales.
**Distractores:** B) es la confusión que la pregunta busca detectar. C) usa "recursivo", que es un tipo de ciclo real del material, pero sirve para profundizar sobre un riesgo o problema, no para describir Scrum. D) es medio verdadera: describe bien qué aporta un proceso, pero concluye mal que no hay ciclo de vida.
**Fuente:** PPT_00 p. 17-18 (proceso), p. 27-28 (ciclo de vida, tipos); CLASE_01 § 4-5 (apunte).

**11. Se tienen 2 tipos de proceso; 1: definido y 2: empírico. Según las filminas de introducción, ¿de dónde provienen la administración y el control en cada uno?**
A) 1: de inspecciones al cierre de cada etapa; 2: de la predictibilidad que da una velocidad estable.
B) 1 y 2: de comparar lo planificado contra lo real; solo cambia la frecuencia con que se controla.
C) 1: del plan detallado que elimina variables; 2: de la autoorganización sin control externo.
D) 1: de la predictibilidad del proceso; 2: de inspecciones frecuentes y adaptaciones.
**Correcta:** D. **Por qué:** en el definido, la administración y el control provienen de la predictibilidad del proceso definido; en el empírico, de inspecciones frecuentes y adaptaciones.
**Distractores:** A) cruza los dos conceptos. B) es medio verdadera: el monitoreo plan vs. real existe en la gestión tradicional (CLASE_02 § 9), pero no es lo que distingue a los dos tipos de proceso. C) suena razonable, pero confunde autoorganización con ausencia de control.
**Fuente:** PPT_00 p. 20 (definido), p. 23 (empírico), p. 24 (patrón asumir-construir-retroalimentar-revisar-adaptar).

**12. ¿Cuál afirmación sobre la estimación tradicional y la ágil es correcta?**
A) En la tradicional, el líder estima primero el esfuerzo en horas-hombre y de ahí deriva el tamaño del producto.
B) En la tradicional el orden es tamaño, esfuerzo, calendario y costo; en la ágil estima el equipo, en relativo.
C) En la ágil, los story points son una medida absoluta y comparable entre equipos de una misma empresa.
D) En ambas, el calendario sale directamente del tamaño; el esfuerzo se calcula al final, para obtener el costo.
**Correcta:** B. **Por qué:** el orden tradicional es tamaño → esfuerzo → calendario → costo. En el ágil los story points son relativos y pertenecen exclusivamente al equipo, y Sommerville dice que en el ágil todo el equipo participa en la planeación.
**Distractores:** A) invierte tamaño y esfuerzo, el error más común. C) mezcla "comparar contra una historia canónica" con "medida absoluta". D) saltea el paso del esfuerzo, que es lo que después se distribuye en el calendario.
**Fuente:** CLASE_04 § 2 y § 4 (apunte); PPT_05 p. 35; LIB_Sommerville_9ed p. 639.

**13. Al inicio de un proyecto, un líder estima "esto lleva 1000 horas" y el gerente lo pasa directo al contrato como fecha comprometida. ¿Qué error señalan los apuntes de cátedra?**
A) Tomó la estimación como compromiso, cuando es una entrada al plan, y al inicio debería expresarse en rangos.
B) Ninguno: en un proceso definido, la estimación inicial es el compromiso y el plan queda fijo desde ahí.
C) Debió estimar en story points, porque las horas no sirven cuando la incertidumbre es alta al inicio.
D) Debió esperar a tener los requerimientos completos, porque al inicio del proyecto no corresponde estimar.
**Correcta:** A. **Por qué:** la estimación no es el plan ni un compromiso inamovible: es una entrada para armar el plan. Por el cono de incertidumbre, al principio las estimaciones deben manejarse en rangos y ajustarse.
**Distractores:** B) es el estereotipo de "definido = plan fijo". C) es una solución "ágil" que no ataca el error real; además, la unidad no elimina la incertidumbre. D) toma la incertidumbre como excusa para no estimar, cuando Sommerville exige estimar incluso en la etapa de propuesta.
**Fuente:** CLASE_04 § 1 y CLASE_02 § 7 (apuntes; el cono y los rangos no aparecen en ninguna PPT con texto). Para D: LIB_Sommerville_9ed p. 637.

**14. Sobre la planificación de release en Scrum, ¿cuál afirmación es FALSA?**
A) Se toman las features priorizadas, estimadas en puntos, y se cortan en lotes según la velocidad del equipo.
B) Con una velocidad promedio de 20 puntos y un release de 80 puntos, se estiman aproximadamente 4 sprints.
C) Un release siempre agrupa varios sprints; liberar al final de cada sprint corresponde a otro nivel.
D) Para la velocidad solo cuentan los puntos de historias completas, no los de las parcialmente completas.
**Correcta:** C. **Por qué:** la filmina "Cadencia de los Sprints" muestra tres variantes: release luego de múltiples sprints, luego de cada sprint y luego de cada feature.
**Distractores:** A) y B) son el procedimiento literal (en la PPT, "Team average velocity = 20"); quien duda del cálculo las marca. D) suena exagerada, pero la PPT lo dice textual. C tienta porque la definición de release del apunte ("cuántos Sprints se necesitarán") sugiere que siempre son varios.
**Fuente:** PPT_07 p. 37, 39 y 48; CLASE_07 § 6 (apunte).

**15. Un equipo recién formado, sin sprints previos, está en su primera Sprint Planning. ¿Cómo estima cuánto trabajo puede tomar?**
A) Toma como velocidad el promedio de otro equipo de la empresa, ya que los puntos son comparables.
B) Usa la velocidad del release: puntos totales del release divididos por la cantidad de sprints planeados.
C) No estima: toma ítems hasta cubrir el timebox y recién al cierre mide la velocidad del sprint.
D) Calcula su capacidad en horas: horas disponibles por día por días disponibles, menos otras actividades.
**Correcta:** D. **Por qué:** capacidad = WH × DA, descontando el tiempo fuera, los compromisos externos y las ceremonias. En los equipos nuevos se calcula en horas ideales; con historial se usa la velocidad.
**Distractores:** A) ignora que los puntos pertenecen a cada equipo. B) es circular: el release se planifica con la velocidad, no al revés. C) es medio verdadera, porque la velocidad es empírica y se mide al final, pero en la Sprint Planning sí se estima la capacidad.
**Fuente:** PPT_07 p. 18, 46 y 48; CLASE_07 § 7 (apunte); CLASE_04 § 4.

**16. Sobre las actividades de planificación de un proyecto de software según la cátedra, ¿cuál afirmación es correcta?**
A) "Programación de proyectos" alude a codificar los componentes críticos antes de cerrar el plan.
B) Definir los controles y las métricas forma parte de planificar el proyecto, no solo de ejecutarlo.
C) El ciclo de vida no se define en el plan: lo impone el proceso estándar de la organización.
D) La asignación de recursos queda fuera del plan; se resuelve al iniciar la ejecución del proyecto.
**Correcta:** B. **Por qué:** la PPT lista 8 actividades: alcance, proceso y ciclo de vida, estimación, riesgos, asignación de recursos, programación de proyectos, definición de controles y definición de métricas.
**Distractores:** A) "programación" en el sentido de scheduling, no de código; el apunte aclara que planificar no incluye programar. C) confunde proceso con ciclo de vida, pero la PPT pone "Definición de Proceso y Ciclo de Vida" dentro de la planificación. D) quien estudió del CLASE_02, que lista solo 5 actividades y omite recursos, programación y controles, la cree.
**Fuente:** PPT_05 p. 31 (prevalece sobre CLASE_02 § 4).

**17. Al cerrar un proyecto, el cliente reclama que falta una funcionalidad pactada; el líder responde que se hicieron todas las reuniones, capacitaciones y configuraciones previstas. ¿Qué corresponde?**
A) El líder tiene razón: el alcance del producto se mide contra el Plan de Proyecto, y ese plan se cumplió.
B) Discuten lo mismo: el alcance del proyecto incluye las funcionalidades y se mide contra la ERS.
C) Hablan de alcances distintos: el del producto se mide contra la ERS; el del proyecto, contra el Plan.
D) El cliente tiene razón solo si la funcionalidad figuraba en el Plan, que es donde se define el alcance del producto.
**Correcta:** C. **Por qué:** el cumplimiento del alcance del proyecto se mide contra el Plan de Proyecto (o Plan de Desarrollo de Software); el del producto, contra la Especificación de Requerimientos.
**Distractores:** A) y D) cruzan qué alcance se mide contra qué documento. B) mezcla los dos alcances en uno.
**Fuente:** PPT_05 p. 32-33; CLASE_02 § 5 (apunte).

## Puntos con cuidado

- **"Tradicional = alcance fijo" como regla general.** Las fuentes no coinciden: CLASE_03 § 2 y CONCEPTOS ("Triángulo de hierro") lo afirman; CLASE_02 § 2 dice que el líder elige qué variable es crítica; Sommerville p. 640 dice que en muchos proyectos el factor fijo es el costo. Solo se usó acotado a la iteración de RUP (pregunta 9). Las filminas PPT_02 p. 19-20 sobre el triángulo son imagen y no se rasterizaron.
- **RUP "secuencial".** CLASE_01 § 5 lo pone como ejemplo de métodos altamente estructurados y secuenciales; choca con CLASE_02 § 6 (RUP iterativo). Por eso "RUP es secuencial" solo aparece como distractor (9-D).
- **Cebolla:** "Estrategia" no tiene fila propia en la tabla de PPT_07 p. 29. CLASE_07 § 6 junta Estrategia y Portfolio (5 niveles) y da sprints de 2 a 4 semanas; se usó la PPT (1 semana a 1 mes). Se dejó afuera la "cebolla" del ranking de Kniberg.
- **Cono de incertidumbre y rangos:** solo están en apuntes (CLASE_02 § 7, CLASE_04 § 1); la pregunta 13 queda con respaldo CLASE.
- **Quién estima:** que en lo tradicional estime el líder sale de CLASE_02 § 7 (apunte), sin PPT.
- **Velocidad como métrica "de producto" o "de proyecto":** hay conflicto (CLASE_07 § 7 vs. la errata de RES p. 79). No se preguntó.
- **No incluidas por falta de respaldo:** el costo de replanificar en tradicional y la distinción "el definido ajusta el plan, el empírico adapta el alcance".
