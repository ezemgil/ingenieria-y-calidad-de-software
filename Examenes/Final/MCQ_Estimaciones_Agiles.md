# Múltiple opción: Estimaciones ágiles (U2.4)

12 preguntas a partir de PPT_03 (autoridad de la cátedra), con apoyo de CLASE_04 § 4 (apunte) y RES_Completo p. 53-58 (resumen de alumno, marcado cuando se usa). Páginas = índice de página del PDF en `_texto/`.

Letras correctas: A 3 (2, 7, 12) · B 3 (4, 5, 10) · C 3 (1, 8, 11) · D 3 (3, 6, 9).

## Preguntas

**1. Un desarrollador senior y uno junior estiman la misma historia: el senior en 4 horas, el junior en 12. Con story points, ¿qué se espera?**
A) Que se asigne la historia al senior y se registren 4 SP, porque su estimación en horas es más precisa y fiable.
B) Que se promedien las horas de ambos y se conviertan a puntos mediante una tabla fija de equivalencias del equipo.
C) Que ambos propongan el mismo tamaño: el tamaño no es esfuerzo, y el esfuerzo varía con la habilidad y la experiencia.
D) Que el junior estime con una escala distinta a la del senior, para compensar su menor experiencia.
**Correcta:** C. **Por qué:** el tamaño mide cuán compleja y grande es la story y la cantidad de trabajo para producirla; el esfuerzo depende de habilidades, conocimiento, asunciones, experiencia y familiaridad con los dominios. Las estimaciones basadas en tiempo son más propensas a error por esas razones. "Tamaño NO ES esfuerzo".
**Distractores:** A) convierte horas en puntos. B) también mezcla horas con puntos, y los SP no son una medida de tiempo. D) la escala es del equipo y una vez elegida no se cambia.
**Fuente:** PPT_03 p. 4, 6 y 9.

**2. Un directivo ve que el equipo A completa 20 SP por sprint y el equipo B, 40 SP por sprint, y concluye que B es el doble de productivo. ¿Qué corresponde responder según el material?**
A) La conclusión no es válida: el story point es una unidad específica de cada equipo y no se compara entre equipos.
B) La conclusión es válida, porque la velocidad se mide con la misma unidad en toda la organización y en todos los equipos.
C) La conclusión es válida si los dos equipos usan la escala Fibonacci, porque entonces la unidad de medida es la misma.
D) La conclusión no es válida, porque la velocidad se calcula en horas trabajadas y no en puntos de historia.
**Correcta:** A. **Por qué:** el story point es una unidad de medida específica del equipo (de complejidad, riesgo y esfuerzo), como "el kilo" del sistema de medición de ese equipo. Un "5" de un equipo no equivale a un "5" de otro.
**Distractores:** B) y C) suponen una unidad común. D) la velocidad se calcula sumando SP de stories completas.
**Fuente:** PPT_03 p. 11 y p. 15; CLASE_04 § 4 (apunte: "un 5 de un equipo no equivale a un 5 de otro").

**3. A mitad del proyecto el equipo decide pasar de una escala Fibonacci a talles de remera. Según PPT_03, ¿qué implica?**
A) Nada: las escalas son equivalentes y los valores previos se convierten por correspondencia.
B) Que se mantenga solo la velocidad, que es independiente de la escala utilizada para estimar.
C) Que se pueda hacer, siempre que se vuelvan a estimar solo las historias de más de 13 puntos.
D) Cambia el metro patrón: lo estimado antes pierde referencia; la escala elegida no se cambia.
**Correcta:** D. **Por qué:** la filmina advierte que una vez elegida la escala no se cambia, porque si se cambia "cambiamos el metro patrón".
**Distractores:** A) supone equivalencia que no existe. B) la velocidad se calcula con los SP de esa escala. C) inventa un umbral.
**Fuente:** PPT_03 p. 10.

**4. ¿Por qué el material propone escalas como Fibonacci o potencias de 2 en lugar de 1 a 10?**
A) Porque los números de esas series se pueden sumar sin error al calcular la velocidad del equipo en cada iteración del proyecto.
B) Porque la complejidad crece exponencialmente y no tiene sentido distinguir valores cercanos si hay incertidumbre.
C) Porque los desarrolladores recuerdan mejor las series conocidas, y eso acelera la votación en la sesión.
D) Porque en las escalas lineales las historias grandes nunca superan los 10 puntos de tamaño.
**Correcta:** B. **Por qué:** PPT_03 dice que la complejidad de una feature tiende a incrementarse exponencialmente. El apunte agrega que no se puede distinguir con precisión entre 20 y 21, pero sí entre 13 y 20.
**Distractores:** A) y C) son motivos prácticos que no aparecen. D) no tiene sentido: una escala lineal puede tener cualquier tope.
**Fuente:** PPT_03 p. 10-11; CLASE_04 § 4 (el ejemplo de 20 vs. 21 está en el apunte).

**5. En un sprint, un equipo planificó cinco historias de 5 SP cada una. Terminó y aceptó tres; una está al 90 % y otra al 50 %. ¿Cuál es la velocidad del sprint?**
A) 22 SP, porque se cuenta el avance proporcional de cada historia.
B) 15 SP, porque solo se cuentan los puntos de las historias completas.
C) 20 SP, porque se cuenta también la historia al 90 %, que está prácticamente terminada.
D) 25 SP, porque la velocidad mide lo planificado y no lo completado.
**Correcta:** B. **Por qué:** la velocidad se calcula sumando los story points de las user stories completas durante la iteración, no los de las parcialmente completas. El resumen agrega que la gestión es binaria (completa o no) y que la US debe estar aceptada por el PO.
**Distractores:** A) y C) dan crédito parcial. D) confunde velocidad con capacidad o plan.
**Fuente:** PPT_03 p. 15; RES_Completo p. 55 (binario, aceptada por el PO).

**6. El backlog de release suma 120 SP y la velocidad estable del equipo es de 20 SP por sprint, con sprints de 2 semanas. ¿Cuántos sprints y semanas tomaría el release?**
A) 6 sprints, o sea 6 semanas, porque cada sprint equivale a una unidad de planificación.
B) 10 sprints, o sea 20 semanas, porque conviene sumar un 70 % de margen por incertidumbre.
C) 12 sprints, o sea 24 semanas, porque se divide el total de puntos por la duración del sprint expresada en semanas.
D) 6 sprints, o sea 12 semanas, porque la duración se deriva de dividir los SP totales por la velocidad.
**Correcta:** D. **Por qué:** una vez estimado el tamaño con story points y conociendo la velocidad, se deriva la duración del release como la cantidad de sprints necesarios: 120 / 20 = 6 sprints de 2 semanas = 12 semanas.
**Distractores:** A) confunde sprints con semanas. B) agrega un margen que el material no propone. C) divide por el número equivocado.
**Fuente:** RES_Completo p. 56 y p. 58 (resumen de alumno: "se deriva la duración … la cantidad de sprints necesarios"); PPT_03 solo presenta la velocidad (p. 15).

**7. En Planning Poker las cartas resultaron 3, 3, 5 y 13. ¿Qué corresponde hacer?**
A) Discutir, con especial atención en el valor más alto y el más bajo, y volver a votar.
B) Tomar el promedio de las cuatro cartas y redondearlo a la carta más cercana del mazo, para no perder tiempo.
C) Tomar el valor más repetido, porque expresa el consenso de la mayoría del equipo y evita discusiones largas.
D) Que el Product Owner elija entre los valores propuestos, ya que es quien conoce el negocio y el alcance.
**Correcta:** A. **Por qué:** las cartas se ponen boca abajo y se exponen todas a la vez. Si todos eligen el mismo valor, ese es el estimado; si no, discuten sus resultados con especial atención en los más altos y más bajos y repiten la votación.
**Distractores:** B) y C) cierran sin discusión. D) el PO responde preguntas pero no decide la estimación del equipo.
**Fuente:** PPT_03 p. 21 (pasos 1.3 a 1.5).

**8. Un gerente de proyecto pide votar en la sesión de Planning Poker "para aportar su visión". ¿Qué dice el material?**
A) Puede votar, porque la técnica combina las opiniones de expertos de todas las áreas del proyecto y del negocio.
B) Puede votar si el Product Owner lo autoriza expresamente, porque el PO es quien define el alcance del release.
C) Votan los desarrolladores: quienes mejor resuelven la tarea deben estimarla; el PO solo responde preguntas.
D) Solo puede votar el Scrum Master, porque es quien facilita la sesión y vela por el cumplimiento de la técnica.
**Correcta:** C. **Por qué:** los participantes del Planning Poker son los desarrolladores, bajo la idea de que las personas más competentes en resolver una tarea deben ser quienes la estiman. Los estimadores hacen preguntas al product owner cuando las necesitan.
**Distractores:** A) la "opinión de experto" es la de quienes hacen el trabajo, no la de todos los roles. B) y D) no figuran en el material.
**Fuente:** PPT_03 p. 17 y p. 21.

**9. En Planning Poker se tienen 3 cartas; 1: la carta 8, 2: la carta 13 y 3: la carta 40. Según la decodificación de valores de la PPT_03, ¿qué significa cada una?**
A) 1: pedir explicación de por qué no se divide; 2: grande pero hacedera, conviene dividir; 3: se puede hacer en un sprint con esfuerzo.
B) 1: funcionalidad pequeña, usualmente cosmética; 2: funcionalidad media, la que queremos; 3: una story muy importante que se debe encarar primero.
C) 1: la story es muy pequeña; 2: funcionalidad media; 3: hay que pedir más recursos.
D) 1: grande pero hacedera, conviene ver si se divide; 2: pedir explicación de por qué no se divide; 3: no hay forma de hacerlo en un sprint.
**Correcta:** D. **Por qué:** 0 puede indicar que no se tiene idea de la funcionalidad; ½ y 1, funcionalidad pequeña (usualmente cosmética); 2-3 y 5, lo que queremos; 8, grande pero hacedera, con la pregunta de si se puede partir; 13, pedir explicación de por qué no se divide; 20, pedir la razón de negocio y por qué no se divide; 40, no hay forma de hacerlo en un sprint; 100, algo está muy mal.
**Distractores:** A) cruza 8 y 13 y suaviza el 40. B) y C) asignan significados de otras cartas (5, 0, 20, 100).
**Fuente:** PPT_03 p. 20.

**10. Un equipo nuevo hace su primera sesión de estimación con story points. ¿Cómo se arranca según el procedimiento de la PPT_03?**
A) Estimando cada historia en horas ideales y convirtiendo luego esas horas a puntos con una tabla de equivalencias del equipo.
B) Eligiendo una story base (canónica) que todos entiendan y comparando contra ella cada una de las otras.
C) Asignando a todas las historias el mismo valor inicial y ajustándolo con la velocidad del primer sprint.
D) Dejando que el Scrum Master asigne el valor base y que el equipo solo lo valide en la primera sesión.
**Correcta:** B. **Por qué:** el paso 1 es determinar la story base (la canónica) que se usa para comparar con las otras; después cada estimador asigna un valor por comparación contra ella. La estimación es relativa: las personas no saben estimar en términos absolutos, pero comparan bien.
**Distractores:** A) mezcla horas con puntos. C) no figura en el procedimiento. D) la base surge de la discusión de los estimadores, no del SM.
**Fuente:** PPT_03 p. 5 y p. 21; CLASE_04 § 4.

**11. Una gerencia toma los story points de un release y los convierte en una fecha de entrega contractual sin margen. ¿Qué advierte PPT_03?**
A) Que está bien, siempre que el equipo haya usado Planning Poker, porque eso garantiza precisión.
B) Que la estimación debe rehacerse en horas para que sea un compromiso válido.
C) Que usar estimaciones como compromisos es muy peligroso; lo más beneficioso es el proceso de hacerlas.
D) Que el problema es la falta de un documento firmado por el PO, no el uso de la estimación como compromiso.
**Correcta:** C. **Por qué:** la filmina de tips dice que, si las estimaciones se usan como compromisos, son muy peligrosas y perjudiciales; que lo más beneficioso es el proceso de hacerlas; que sirven como respuesta temprana sobre la factibilidad y como protección para el equipo.
**Distractores:** A) ninguna técnica garantiza precisión. B) las horas son más propensas a error. D) cambia el foco del problema.
**Fuente:** PPT_03 p. 3.

**12. ¿Cuál NO es un fundamento de la estimación relativa según PPT_03?**
A) Permite comparar la productividad entre equipos distintos con una misma medida.
B) Las personas no saben estimar en términos absolutos, pero son buenas comparando cosas.
C) Comparar es generalmente más rápido que estimar en términos absolutos.
D) Mejora la dinámica grupal, el pensamiento de equipo y el uso del tiempo de análisis de las stories.
**Correcta:** A. **Por qué:** los fundamentos listados son: no sabemos estimar en absolutos, somos buenos comparando, comparar es más rápido, mejor dinámica grupal y mejor uso del tiempo de análisis. El story point es una medida del equipo y no sirve para comparar equipos.
**Distractores:** B), C) y D) son literales de la filmina.
**Fuente:** PPT_03 p. 5 y p. 11.

## Puntos con cuidado

- **Componentes del story point:** PPT_03 p. 11 dice complejidad, riesgo y esfuerzo; CLASE_04 y RES dicen esfuerzo, complejidad e incertidumbre/riesgo. Se evitó preguntar el rótulo exacto del tercer componente.
- **Escala de Planning Poker:** PPT_03 p. 18 presenta Fibonacci pura; p. 20 usa una variante (½, 20, 40, 100). No hay contradicción real, pero conviene no afirmar "Fibonacci pura".
- **Pregunta 6:** la fórmula de la duración la desarrolla un resumen, no la PPT. En el coloquio, respaldarla con la definición de velocidad (PPT_03 p. 15).
- **Capacidad vs. velocidad:** la capacidad es lo que el equipo puede comprometer en el sprint, y la velocidad lo que efectivamente completó y fue aceptado (ANEXO A6). Se trata en U2.5 y no se preguntó acá.
- **Reestimación:** RES_Completo p. 56 dice que no se debe reestimar por una velocidad baja, sino por un cambio de opinión sobre el tamaño relativo; no se preguntó por ser de resumen.
- **Filminas que son solo imagen:** PPT_03 p. 7, 8, 12-14 (ejemplo de "bubbles": complejidad, esfuerzo y duda). No se usaron.
- **Técnicas tradicionales (juicio experto, Wideband Delphi, PERT):** son de U2.1.
