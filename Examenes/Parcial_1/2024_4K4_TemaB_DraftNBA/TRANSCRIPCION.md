# Parcial 1 2024 4K4 Tema B — "Draft NBA"
- Fuente: `Examenes/Parcial_1/2024_4K4_TemaB_DraftNBA/enunciado_y_resolucion_nota8.pdf` (9 páginas escaneadas con CamScanner, sin capa de texto)  | Fecha: 10/05/2024 | Tipo: práctico (US/MVP/estimación) + preguntas teóricas a desarrollar | Nota: 8 (ocho) | Puntaje: 84/100 (ítem 1: 18/18, ítem 2: 31/32, ítem 3: 35/50)
- Temas del programa: U2.7, U2.3, U2.4, U1.2, U2.1, U1.3
- Docente (impreso en el encabezado): Laura Covara. Alumno: [alumno].
- Estructura del PDF: p. 1 consignas; p. 2-4 descripción del dominio (Página 2, 3 y 4 del enunciado impreso); p. 5-9 resolución manuscrita en hojas cuadriculadas. Cada imagen del PDF va acompañada de un sello "Escaneado con CamScanner".

## Enunciado

### Consignas [p. 1]
Encabezado: "Cátedra Ingeniería y Calidad de Software — Primer Parcial — Fecha: 10/05/2024 — Curso: 4K4 — Docente: Laura Covara".

**Se pide al Estudiante que analice la situación planteada y luego:**

1. Como *Product Owner* defina el Mínimo Producto Viable (MVP): **(18 puntos)**
   a. Identifique el conjunto de *User Stories* que considere deben formar parte del Mínimo Producto Viable utilizando sólo su frase verbal.
   b. Explique el alcance propuesto para el MVP y justifique la inclusión de las User Stories seleccionadas.
2. Como *Product Owner*: **(32 puntos)**
   a. Identifique **1 User Story** con su **tarjeta completa** indicando: frase verbal, descripción, criterios de aceptación y pruebas de usuario vinculadas a los requerimientos de *Enviar oferta a jugador*. Además, debe incluir la **estimación en puntos de historia** justificando los criterios utilizados para cada uno de los componentes de un punto de historia y su relación con otras *User Stories*.
   b. Indique la *User Story* que haya elegido *canónica* sólo mediante su frase verbal y justifique su elección.
3. Responda a las siguientes preguntas justificando su respuesta: **(50 puntos)** — **Por favor responder en otra hoja**
   a. En base a lo descrito en el enunciado, ¿elegiría para gestionar el proyecto un proceso empírico o uno definido? Si elegimos un ciclo de vida iterativo e incremental, cuál sería la diferencia entre plantear una iteración en un proceso empírico y en un proceso definido. Justifique cada respuesta. (10 puntos)
   b. Suponiendo qué elige la gestión tradicional de proyectos, ¿cómo ajustaría las variables de la triple restricción, en función de lo planteado por el presidente de la NBA? Justifique su respuesta. (10 puntos)
   c. Sabemos que el ciclo de vida de un proyecto de sw es diferente del ciclo de vida del producto de sw que se construye. ¿Cómo explicaría esto en el ejemplo concreto de este dominio? Justifique (10 puntos)
   d. El MVP definido, ¿podría ser también el MMP? Justifique su respuesta. (10 puntos)
   e. ¿El modelo INVEST forma parte del criterio de READY? Haz tu propia definición del criterio de Ready para este ejercicio. (10 puntos)

### Descripción del dominio "Draft NBA - Tema B" [p. 2-4] (síntesis fiel de los datos del caso)
- **Glosario [p. 2]:** *Pick* = selección de un jugador por un equipo durante el draft ("primer pick" = primera selección). *Play off* = serie de eliminación directa al final de la temporada regular entre los equipos con mejor rendimiento; culmina en las Finales.
- **Contexto [p. 2]:** el Draft es el evento anual en el que los 30 equipos seleccionan nuevos jugadores. Minuta de entrevista entre el analista y el presidente de la NBA, que necesita el software "con urgencia":
  - Presidente: quiere un software para que el proceso sea transparente y ágil; el Draft tiene dos etapas; **presupuesto: dos millones de dólares**; lo necesita para el Draft de este año, **27 de junio**.
  - Analista: habría que analizar requerimientos primero; no cree factible terminar para esa fecha con ese presupuesto; el equipo aún no está armado; propone dividir las etapas del Draft en 2 fechas.
  - Presidente: acepta dividir en dos etapas; la primera sigue siendo el 27 de junio, la segunda se puede negociar; **única condición: el presupuesto es el mismo**. Entrega documento del experto.
- **Definición de rondas [p. 2]:** dos rondas de 30 picks cada una (60 selecciones, 2 picks por equipo).
- **Orden de selección en la primera ronda [p. 2-3]:** sistema con lotería según el rendimiento general. Los 14 equipos que no participaron de los playoffs (los 14 peores) tienen mayores probabilidades de picks tempranos, sin garantía. El rendimiento general considera: (1) porcentaje de victorias y derrotas; (2) resultados en los playoffs; (3) estadísticas individuales de jugadores (puntos, asistencias, rebotes, pelotas recuperadas); (4) puntuación promedio del equipo (puntos anotados y permitidos). Estos datos se calculan a medida que terminan los partidos; al generar el draft ya se tiene la tabla de posiciones. El peor equipo tiene 25% de probabilidad de pick 1; el puesto 14 sólo 0,5%. Se incluye una "Tabla de rendimiento general" (posición, equipo, victorias, derrotas, pick de ronda 1) con 30 equipos: posiciones 1-16 en "orden inverso" (p. ej. Los Angeles Lakers 45-5 → pick 30) y 17-30 "equipos que están en la lotería". Los 16 equipos de playoffs siguen el orden inverso de su rendimiento (posición 16 → pick 15, etc.).
- **Orden de selección en la segunda ronda [p. 3-4]:** orden inverso de posiciones, sin lotería: el último tiene el pick 31 y el primero el pick 60. Luego de generar las 2 rondas, los clubes deben ser **informados vía mail** de su número de pick en cada ronda y recibir la lista de jugadores del Draft.
- **Selección de jugadores [p. 4]:** los cazatalentos oficiales deciden qué jugadores participan y deben poder **registrarlos** (nombre, apellido, correo, fecha de nacimiento, universidad o equipo, país, partidos jugados en una liga, posición —base, escolta, alero, pivot—, altura, puntos, asistencias, rebotes, pelotas recuperadas, minutos jugados). Existen estadísticas generales de todos los jugadores. Al registrar al jugador se le **envía un mail** con el cazatalentos que lo registró y sus estadísticas para que las controle y rectifique.
  - Elegibilidad — jugadores de EE.UU.: 19 años cumplidos en el año del draft; al menos un año de universidad o graduado de secundaria; sin contrato profesional con un equipo fuera de EE.UU. Jugadores extranjeros: 19 años antes del 31/12 del año del draft; si no se declaró elegible antes, cumplir uno de: 22 años antes del 31/12 o cuatro temporadas en una liga profesional fuera de EE.UU.
- **Oferta al jugador [p. 4]:** durante el draft el entrenador de cada equipo prepara una oferta y la envía por e-mail. Considera edad, si jugó en universidad o equipo de liga, monto a percibir, **fecha límite de validez (entre 24 y 48 horas)** y duración del contrato (**máximo 2 años**, porque luego deja de ser novato); el monto no debe superar el límite por tipo de contrato de novato. Tipos: *Oferta de novato universitario* (19 años, viene de universidad; monto anual entre 20 y 25 millones USD) y *Oferta de novato de liga* (entre 19 y 22 años, viene de una liga profesional; entre 21 y 26 millones USD anuales). El jugador recibe un mail con fecha de validez, duración y monto anual, y se le solicita contestar lo antes posible.
- Anotaciones manuscritas del alumno sobre el enunciado [p. 3-4]: "1. Se calcula rendimiento / 2. Se genera el draft", "play off", "0,5%", "25%", "Cazatalentos NBA", "cond p/ registro jug.", "entrenador equipo", "oferta" (subrayados varios).

## Resolución del alumno

### Ítem 1 [p. 5]
**a)**
- Generar orden de selección de primera ronda ✓
- Generar orden de selección de segunda ronda ✓
- Visualizar jugadores ✓
- Enviar oferta a jugador ✓

**b)** El mínimo producto viable permite generar el orden de selección de los equipos, visualizar a los jugadores disponibles y enviar una oferta al jugador que el entrenador seleccione. ✓
Para la primer ronda, la lotería se implementará con igual probabilidad para todos los equipos que no participaron del play off, ya que los cálculos de probabilidades incluyen muchas variables y datos ✓. Se considera que este cálculo interno no es necesario para demostrar el valor del software. ✓
No se contempla el envío de emails con números de picks, notificación de selección al jugador. ✓
Tampoco se incluyen el registro de jugadores, equipos, datos de rendimiento general ✓. Estos serán obtenidos de una base de datos ya lista. **"Muy Bien!"** ✓
Con las historias de usuario seleccionadas, el presidente de la NBA podrá visualizar que el software a construir soluciona la gestión del draft, obviando cuestiones menores, pero que implican esfuerzo. ✓

### Ítem 2 [p. 6-7]
**a) Enviar oferta a jugador** [p. 6]
- Como entrenador quiero enviar una oferta a un jugador de forma tal que reciba mi propuesta para ser parte de mi equipo. ✓
- Criterios de aceptación:
  - Se debe ingresar monto a percibir, en dólares por año, la fecha límite de validez en formato dd/mm/aaaa y la duración del contrato en meses. ✓
  - El monto debe ser entre 20 y 25 millones de dólares anuales si es novato universitario y entre 21 y 26 millones si es novato de liga * ✓
  - La fecha límite de validez debe ser entre 24 y 48 horas desde la fecha actual ✓
  - La duración del contrato debe ser como máximo de 2 años. ✓
  - Se debe enviar un email al jugador con la validez de la oferta, duración del contrato, y monto ✓
- Pruebas de usuario:
  - Probar enviar oferta a jugador con monto, fecha de validez y duración válidos (pasa) ✓
  - Probar enviar oferta a jugador novato universitario con monto de 15 millones de dólares (falla) ✓
  - Probar enviar oferta a jugador con fecha límite de validez dentro de una semana (falla) ✓
  - Probar enviar oferta a jugador con duración de 60 meses (falla) ✓
  - Probar enviar oferta a jugador y recibir email (pasa) — *comentario del docente (flecha):* "faltaría describir más una oferta válida, tipo de jugador, duración de contrato, monto y fecha de validez"
- Nota: la clasificación del jugador en universitario o de liga se tiene de antemano ya que no depende de la oferta, por lo que no son necesarias las validaciones para ver el tipo de oferta según edad y trayectoria ✓

[p. 7]
- Estimación: 5 story points ✓
- Incertidumbre: casi nula ya que el equipo tiene integrantes experimentados, se trata de un formulario con validaciones y el envío de un email. ✓
- Esfuerzo: mediano, no hay tecnologías complejas involucradas pero sí diversas validaciones ✓
- Complejidad: mediana, hay que acceder a datos relacionados con la US registrar jugador, se deben tener en cuenta el orden de selección. ✓

**b)** US canónica: registrar jugador ✓
Se elige esta US ya que sólo implica llenar y registrar un formulario de campos simples. ✓
(Resto de la hoja anulado con una cruz.)

### Ítem 3 [p. 8-9] (respondido en orden b, c, d, e, a)
Encabezado manuscrito del docente en p. 8: "8 (ocho)" — "84 ptos" — "35/50"; "Tema B".

**b)** [p. 8] La triple restricción plantea que se deben balancear tres aspectos: alcance del producto, tiempo en el que se hará y costos que involucrará.
El presidente de la NBA se muestra firme en cuanto a los costos, por lo que nos vemos obligados a trabajar con el tiempo y el alcance del producto.
Hay diversas formas de negociar con estas variables, se podría por ejemplo plantear que una primer entrega sólo incluirá la generación del orden de selección, sin contemplar la propia selección del jugador por parte del entrenador. Esto dado a que se quiere que el software esté en funcionamiento para el draft del año corriente.

**c)** [p. 8] El ciclo de vida de un producto comienza cuando se lanza la primer versión del producto y termina cuando el mismo deja de ser utilizado, por darse de baja, porque perdió valor para el cliente, etc.
Por otro lado, un proyecto termina cuando se alcanza el objetivo planteado, que puede ser por ejemplo agregar una funcionalidad a un producto existente.
En el caso de la NBA, el ciclo de vida del producto comenzará cuando se implemente la primera versión del software y finalizará cuando este deje de ser utilizado.
En el desarrollo de este producto deberán plantearse diversos proyectos, como la implementación del MVP, el agregado de nuevas funcionalidades, como la lotería, etc.

**d)** [p. 8-9] Sí, el MVP planteado podría ser utilizado como mínimo producto comercializable. De esta forma veríamos cuál es la mínima versión del producto que se debe ejecutar y sacar a la venta para obtener rentabilidad. Si este no es validado, se deberán agregar funcionalidades que hagan que nuestros potenciales clientes estén dispuestos a pagar por él. (Subrayado por el docente y marcado con **X**.)

**e)** [p. 9] Sí, el modelo INVEST propone una serie de consideraciones para determinar si una historia de usuario está lista para ser implementada, es decir si cumple con el criterio de Ready.
- Independiente: que las US puedan ser implementadas en cualquier orden
- Negociable: se define qué se hará pero no cómo. En este caso se define qué harán las US, pero no se incluyen, por ejemplo, qué herramienta de aleatoriedad se utilizará para implementar la US de generar orden de selección.
- Valiosa: cada funcionalidad entrega un valor de negocio al cliente, por ejemplo hacer el sorteo ajustado a las características planteadas
- Estimable: por ejemplo, se estima que el producto que el presidente de la NBA plantea no se puede construir en el tiempo y con los recursos que propone porque la suma de las historias incluidas supera la capacidad del equipo.
- Pequeña: la generación del orden de primera y segunda ronda deben separarse ya que la primera es demasiado grande para completar ambas en una iteración
- Testeable: debemos poder probar que, por ejemplo, se envía la oferta al jugador.

**a)** [p. 9] Elegiría un proceso empírico, ya que el cliente requiere una rápida entrega, lo que involucra hacer entregas cuyas especificaciones pueden cambiar con el tiempo. En este aspecto es mejor un proceso empírico basado en la inspección y adaptación al cambio. En un proceso definido una iteración involucraría una etapa completa del desarrollo, por ejemplo el análisis o diseño. En uno empírico involucraría una versión cada vez más refinada del producto. — *Docente:* "Incompleto", 5.

## Correcciones del docente
- Carátula [p. 1]: "8 (ocho)" con firma/rúbrica; puntajes al margen: ítem 1 = **18**, ítem 2 = **31**, ítem 3 = **35**. En p. 8: "84 ptos", "35/50".
- Ítem 1 (18/18): todas las US y cada oración de la justificación con ✓; comentario "**Muy Bien!**" sobre la exclusión del registro de jugadores/equipos/rendimiento (datos tomados de una BD existente).
- Ítem 2 (31/32): todos los criterios, pruebas y la estimación con ✓. Único comentario: en la prueba "enviar oferta y recibir email (pasa)" → "faltaría describir más una oferta válida, tipo de jugador, duración de contrato, monto y fecha de validez" (presumiblemente el punto descontado).
- Ítem 3 (35/50): b) 10 p; c) 10 p; d) **X** (0 p) — afirmar que el MVP podría ser el MMP; e) 10 p; a) 5 p con la anotación "Incompleto".
- Hay marcas tenues adicionales en el margen derecho de p. 9 que parecen transparencia de la hoja siguiente; no se consideran correcciones.

## Lecciones para el examen
- Afirmar que el MVP "podría ser" el MMP fue calificado con X (0/10): la cátedra no acepta equiparar MVP con MMP en este caso.
- En "empírico vs definido + iteración" no alcanza con elegir empírico y una diferencia breve: se calificó "Incompleto" (5/10); justificar cada parte de la pregunta por separado.
- Las pruebas de usuario deben describir concretamente los datos del caso válido (tipo de jugador, duración, monto, fecha de validez); una prueba genérica "(pasa)" fue observada.
- Un alcance de MVP que explicita qué se excluye y por qué (lotería simplificada, mails, registro de datos maestros desde una BD existente) recibió "Muy Bien!".
- La estimación justificada por los tres componentes (incertidumbre, esfuerzo, complejidad) y su relación con otra US (registrar jugador) obtuvo todos los ✓.
- Triple restricción: identificar la variable fija (costo, fijado por el presidente) y negociar alcance/tiempo con una entrega parcial concreta tuvo puntaje completo.
