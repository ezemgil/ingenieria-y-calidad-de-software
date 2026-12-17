# Parcial 1 2025 4K4 Tema A — "Fórmula 1 (F1 Multiviewer Pro)"
- Fuente: `practico_enunciado_y_resolucion_nota7.pdf` (7 p.) + `teorico_enunciado.pdf` (1 p.) + `resolucion_practica_incompleta.docx` (práctica de un alumno)  | Fecha: 09/05/2025 | Tipo: práctico (resuelto y corregido) + teórico (solo enunciado, con puntaje anotado) | Nota: práctico 7 (siete) — 40/50; teórico anotado "T: 22/50" | Puntaje: práctico 50 pts (18 + 32); teórico 50 pts (10 + 10 + 15 + 15)
- Temas del programa: U2.7 (MVP / MMP), U2.3 (User Stories, criterios de aceptación, pruebas de usuario, spike), U2.4 (story points, US canónica), U1.2 (proceso de desarrollo vs. ciclo de vida), U2.1 (estimaciones)

> Notas de transcripción: escaneos sin capa de texto, leídos visualmente. Las referencias [p. N] son el índice de página del PDF. Se omiten nombres, legajos y número de orden ([alumno]). Las marcas del docente están en tinta rosa/fucsia. El PDF práctico solo contiene la **página 1** del enunciado impreso; el resto del texto del caso no fue escaneado en este archivo (el Tema B del mismo día, en `../2025_4K4_TemaB_Formula1/`, contiene el caso completo; la página 1 es idéntica en ambos temas, pero no puede verificarse que el resto también lo sea).

## Enunciado

### Teórico — `teorico_enunciado.pdf` [p. 1]
Encabezado: UTN FRC – Ing. en Sistemas de Información. "Ingeniería y Calidad de Software – PRIMER PARCIAL". Fecha: 09/05/2025. Curso: 4K4.

Resultados de Aprendizaje evaluados en este parcial:
1. Categorizar las disciplinas que conforman la Ingeniería de Software y su aporte para obtener un producto de software de calidad.
2. Formular un plan de desarrollo y/o mantenimiento de software considerando todos sus elementos constitutivos para aplicarlo en el contexto de la creación de un producto de software.
3. Utilizar frameworks Lean-Ágiles para gestionar productos de software acordes a las expectativas de los involucrados, desarrollando mecanismos para la comunicación efectiva en los equipos de trabajo.
5. Reconocer el aporte de la disciplina de Gestión de Configuración de Software para construir productos de software de calidad fortaleciendo el trabajo colaborativo entre los involucrados.

(Sic: la lista salta del 3 al 5.) "La interpretación de la consigna es parte de lo que se evalúa."

**TEMA A — Responda a las siguientes preguntas en hoja separada: (50 puntos)**
El proyecto de desarrollo de software que tiene como objetivo desarrollar una primera versión del producto *F1 Multiviewer Pro*, Ud. tiene la responsabilidad de decidir cómo se llevará adelante la gestión del proyecto. Los siguientes son algunos de los aspectos que tiene que definir ***justificando en cada caso lo decidido***.
1. ¿Cuál es la relación existente entre PROCESO DE DESARROLLO y CICLO DE VIDA? Explique con un ejemplo que aplique al dominio descripto. (10 puntos)
2. Elabore un ejemplo de Spike que aplique en el dominio descripto. Justifique su respuesta. (10 puntos)
3. Respecto de las estimaciones: ¿Qué aspectos del proyecto y del producto se estimarán, con qué unidad de medida, quién o quiénes serán los responsables de realizar esas estimaciones y en qué momento del proyecto se harán? (15 puntos)
4. El MVP definido, ¿podría ser también el MMP? Justifique su respuesta. (15 puntos)

Pie: "Ciclo lectivo: 2025 – Turno: Todos".

### Práctico — `practico_enunciado_y_resolucion_nota7.pdf` [p. 1]
Encabezado: "Primer parcial – Cátedra Ingeniería y Calidad de Software". Fecha: 09/05/2025. Curso: 4K4.

**Se pide al Estudiante que analice la situación planteada y luego:**
1. Como *Product Owner* defina el Mínimo Producto Viable (MVP): **(18 puntos)**
   a. Identifique el conjunto de *User Stories* que considere deben formar parte del Mínimo Producto Viable utilizando sólo su frase verbal.
   b. Explique el alcance propuesto para el MVP y justifique la inclusión de las User Stories seleccionadas.
2. Como *Product Owner*: **(32 puntos)**
   a. Identifique **2 User Story** con su **tarjeta completa** indicando: frase verbal, descripción, criterios de aceptación y pruebas de usuario vinculadas a los requerimientos de *Ver información básica de la carrera* y de *Simular cambios de configuración*. Además debe incluir la **estimación en puntos de historia** justificando los criterios utilizados para cada uno de los componentes de un punto de historia y su relación con otras *User Stories*.
   b. Indique la *User Story* que haya elegido *canónica* sólo mediante su frase verbal y justifique su elección.

**Glosario**
| Término | Definición |
|---|---|
| Monoplaza | Un monoplaza es el auto que utilizan los pilotos de la Fórmula 1. Llamado así porque solo hay lugar para una sola persona |
| Neumáticos | Hay 3 tipos de neumáticos, duros, blandos y medios. Los neumaticos duros se simbolizan con el color blanco, los medios con amarillo y los blandos con rojos. |

**Fórmula 1 - Tema A** (texto del caso, solo la parte incluida en p. 1)
La Fórmula 1 (F1) es la competición de automovilismo más prestigiosa a nivel mundial, organizada por la Federación Internacional del Automóvil (FIA). A lo largo de una temporada, se celebran múltiples Grandes Premios en distintos circuitos, donde los equipos y pilotos compiten por sumar puntos en el campeonato. La emoción del evento radica en la estrategia, el rendimiento de los monoplazas y las decisiones en tiempo real que pueden cambiar el curso de la carrera.

Un fin de semana de carrera tiene el siguiente formato: 3 sesiones de prácticas libres entre el viernes y sábado, el sábado por la tarde la sesión de clasificación y el domingo la carrera en sí. Las sesiones de prácticas libres están diseñadas para que cada equipo pueda cambiar diversas configuraciones del auto y ver que configuración se adapta mejor a esa pista en particular. La clasificación es una sesión usada para ver en qué orden los autos comenzaran la carrera del domingo y finalmente, la carrera es el evento principal del fin de semana. Las configuraciones que el auto puede cambiar de fin de semana a fin de semana son los ajustes aerodinámicos (Los grados de inclinación de los alerones), la configuración de la suspensión (La altura del auto con respecto al piso, la … [el texto continúa en la página 2 del enunciado, no incluida en este PDF]

## Resolución del alumno
(Práctico; no hay resolución escrita del teórico en las fuentes. Hojas manuscritas "ISW Parcial 1 – Parte Práctica", fecha 9/5, Hojas Nº 1 a 3.)

### 1) MVP [p. 2]
- **Hipótesis:** Existen aficionados interesados en seguir las carreras de F1 con información detallada en vivo.
- **Lista de U.S.:**
  - Ver información básica de la carrera
  - Ver información avanzada de la carrera
  - Recibir alertas sobre cambios climáticos
  - Recibir notificaciones sobre incidentes en pista.
- **Justificación:** Elegimos las U.S. planteadas ya que creemos que conforman el core del producto de software y que validan/comprueban la hipótesis planteada.
  La aplicación le permitirá ver al aficionado la info básica de la carrera en tiempo real, como el nº de vuelta actual, las posiciones de los pilotos, la diferencia de un piloto con el piloto de enfrente y los neumáticos que tienen puestos. No contemplaríamos ver la edad (o cuán viejos son) de los neumáticos de c/piloto porque consideramos que el trackear desde qué vuelta llevan tal o cual compuesto neumático es un esfuerzo innecesario para el valor que puede llegar a agregar. También el aficionado podrá ver info más avanzada como la diferencia de c/piloto con el líder, la cantidad de paradas en boxes de c/piloto,

[p. 3] y el tiempo de c/parada. No contemplaríamos el tiempo de la última vuelta completada de cada piloto porque conlleva un manejo de un flujo de datos grande y constante ([tachado] trackear los tiempos de los 20 pilotos c/vuelta que dura 1m 20s aprox) y no consideramos que [tachado] sea lo suficientemente valioso [tachado] para lo que conlleva. Tampoco consideraríamos el tipo de neumático puesto en c/parada porque ya lo pueden visualizar en la tabla de info básica, y porque conllevaría llevar un historial de neumáticos para cada piloto. Tampoco contemplaríamos filtrar por escudería o piloto ya que es una funcionalidad bastante compleja y no muy importante a corto plazo. Creemos que le sería de mucho valor al aficionado recibir notificaciones ya sea sobre los cambios climáticos como sobre incidentes de pista, nos parece que estos eventos le agregan emoción a una carrera y que el aficionado podría verle mucho valor. (Por ej: ver cómo confrontan los equipos estas variables climatológicas, o un cambio de estrategia con unas banderas rojas, etc). No contemplaríamos alertas sobre banderas azules porque no consideramos que sean las más importantes (no tienen el mismo impacto en la carrera que las rojas o amarillas). Tampoco contemplaríamos alertas de adelantamientos porque eso se puede ver en la tabla de info básica y consideramos que es un esfuerzo extra que no vale la pena el valor que agregaría.

[p. 4] No contemplaríamos nada relacionado a módulos exclusivos para las escuderías porque consideramos que eso no valida nuestra hipótesis, de hecho, con todo lo que respecta a funcionalidades exclusivas para el uso de las escuderías, podría conformar su propio MVP aparte. Tampoco contemplaríamos la integración con redes sociales, ya que no es el foco de nuestro MVP. Por último, todas las entidades y datos (equipos, pilotos, [tachado] tipo de neumáticos, circuitos, etc) ya se encuentran cargados en la base de datos de antemano.

### 2) b) U.S. canónica [p. 4]
- **U.S. Canónica:** Registrar tipo de Neumático.
- **Story Points:** 1
- **Justificación:**
  - Complejidad: Baja, porque solo es dar de alta una entidad en el sistema, completando sus atributos y relaciones.
  - Esfuerzo: Bajo, no requerirá muchas horas el diseño, desarrollo y testeo de la funcionalidad.
  - Incertidumbre: Nula, porque no hay duda técnica y el requerimiento es claro.

### 2) a) U.S. 1 — Ver información básica de la carrera [p. 5–6]
- **Descripción:** COMO aficionado QUIERO ver información básica de la carrera PARA saber el estado ~~básico~~ actual de la carrera.
- **Criterios de Aceptación:**
  - Debe poder visualizar el nro de vuelta actual
  - Debe poder visualizar las posiciones de los pilotos
  - Debe poder visualizar la diferencia de un piloto con el piloto de enfrente, a excepción del primero.
  - Debe poder visualizar los neumáticos que tiene puestos c/piloto (S en rojo p/neumáticos blandos, M en amarillo para neumáticos medios y H en blanco para los duros).
  - Puede aprender la cantidad de vueltas que c/piloto ha realizado con los neumáticos actuales.
- **Pruebas de Usuario:**
  - Probar visualizar la información básica de la carrera (pasa)
  - Probar visualizar la información básica de la carrera [escrito con comillas de repetición] no hay ninguna carrera en curso (falla).
- **Estimación:**
  - Complejidad: Medio, porque hay que resolver cómo obtener toda la info, debemos tener muchos sensores lo que implica trabajo y desarrollo a bajo nivel.
  - Esfuerzo: Medio, porque habrá que dedicar una cantidad considerable de tiempo para aprender a trabajar con sensores, además del tiempo dedicado al diseño, desarrollo y testeo de la funcionalidad.
  - [p. 6] Incertidumbre: Alta, porque hay mucha duda técnica, y el requerimiento ([tachado]) apenas es claro sobre los distintos tipos de datos.
  - **Story Points: 8** → considerando que 1 SP es equivalente a la U.S. Registrar tipo de Neumático (canónica).

### 2) a) U.S. 2 — Simular Cambios de Configuración [p. 6–7]
- **Descripción:** COMO encargado de la escudería QUIERO simular cambios de configuración PARA ver cómo afectarán los cambios a la aerodinámica de los autos.
- **Criterios de aceptación:**
  - Debe cargar los planos técnicos de los monoplazas en formato PDF estandarizado.
  - Debe cambiar las configuraciones específicas de fin de semana.
  - En caso de cambio, debe mostrar los cambios de forma instantánea.
  - El renderizado no debe tardar más de 5 segundos.
- **Pruebas de usuarios:**
  - Probar simular cambios de configuración ingresando los campos requeridos (y el renderizado tarda menos de 5 seg) (pasa)
  - [p. 7] Probar simular la config. sin aplicar los cambios (falla).
  - Probar simular la config. [comillas de repetición] subir los planos en formato PDF (falla)
- **Estimación:**
  - Complejidad: Alta, porque implica manejo de modelos 3D
  - Esfuerzo: Medio, porque implica una cant. de horas de trabajo de investigación y aprendizaje sobre modelos 3D.
  - Incertidumbre: Media, porque la duda técnica no es tanta y los requerimientos son claros.
  - **Story Points: 5** → Considerando que la U.S. Registrar tipo de Neumático equivale a 1 SP (canónica).

## Correcciones del docente
**Puntaje del práctico [p. 1]:** arriba a la derecha "7. 40/50"; campo Nota: "7 (siete)" + firma. En el margen: ítem 1 → **18** (de 18); ítem 2 → **22** (de 32); total **40**.

**Teórico [`teorico_enunciado.pdf` p. 1]:** campo Nota con anotación manuscrita "2(dos)" [lectura dudosa]; al pie, en rosa: "T: 22/50" y "Práctico 20". No hay hoja de respuestas del teórico en las fuentes, por lo que no se conocen las correcciones por pregunta. (Discrepancia: el práctico figura 40/50 en su PDF y "Práctico 20" en la hoja del teórico; no se explica la ponderación.)

| Ítem | Puntos | Marcas y comentarios |
|---|---|---|
| 1. MVP (a+b) [p. 2–4] | 18/18 | Tildes en el margen junto a la hipótesis, a cada U.S. de la lista y a lo largo de toda la justificación (incluidas las exclusiones). Un tachón rosa a la derecha de la lista de U.S. [ilegible]. Sin comentarios negativos. |
| 2.b U.S. canónica [p. 4] | (incluido en 22/32) | Tilde junto a "Registrar tipo de Neumático". Corchete sobre la justificación (complejidad/esfuerzo/incertidumbre) con la palabra **"Genérico"**. Sobre "atributos y relaciones" (subrayado): **"¿cuáles?"**. |
| 2.a US "Ver información básica" [p. 5–6] | (incluido en 22/32) | Tilde en la descripción; "básico" tachado en "estado básico actual". Junto a los criterios: **"tiempos con 3 decimales"** (criterio faltante). Junto a las pruebas: tilde, **"¿sin pilotos?"** y **"INC."** (incompleto). Tilde junto a complejidad; "Medio" subrayado; al pie **"Genérico"** y **"Tiempo real"**. En p. 6: "Alta" subrayado, tilde; el "8" de Story Points encerrado en círculo. |
| 2.a US "Simular cambios de configuración" [p. 6–7] | (incluido en 22/32) | Tilde en la descripción. "configuraciones" (en "Debe cambiar las configuraciones específicas") encerrado con **"¿cuáles?"**. Junto a los criterios: **"– Renderizado 3D."** (falta). Tilde junto a pruebas. En p. 7: "Alta", "Medio" y "Media" subrayados; el "5" encerrado en círculo; **"INC."**, **"¿PDF?"** y **"¿5 seg. de respuesta?"**. |

## Lecciones para el examen
- Los criterios de aceptación tienen que recoger **todas las restricciones explícitas del caso** (p. ej., "tiempos con 3 decimales", "renderizado 3D", "5 seg. de respuesta"): el docente las marcó como faltantes y puso "INC.".
- Las **pruebas de usuario** deben cubrir los casos límite/negativos de cada criterio (p. ej., "¿sin pilotos?", "¿PDF?", "¿5 seg.?"); dos pruebas genéricas se marcaron incompletas.
- Evitar criterios vagos: "configuraciones específicas" o "atributos y relaciones" recibieron "¿cuáles?" → enumerar concretamente qué configuraciones/atributos (el caso los lista).
- La justificación de **complejidad, esfuerzo e incertidumbre** no puede ser "genérica" (horas de diseño, desarrollo y testeo): debe apoyarse en lo particular de la US (p. ej., el "tiempo real").
- El MVP con hipótesis explícita, lista de US por frase verbal y justificación de inclusiones **y exclusiones** obtuvo el puntaje completo (18/18).

## Resolución de práctica de un alumno
Fuente: `resolucion_practica_incompleta.docx` (texto en `_texto/.../resolucion_practica_incompleta.txt`). Es un intento **incompleto** que solo aborda el MVP y la US canónica.

- **Hipótesis:** los fanáticos y escuderías de la F1 quieren ver y tener a disposición información detallada de las carreras; software para seguir las carreras en directo con información detallada y avanzada en tiempo real.
- **US incluidas en el MVP:** Visualizar información básica de la carrera; Visualizar información avanzada de la carrera; Recibir notificación de incidente de carrera; Recibir notificación de entrada a boxes. Justificación: forman parte de la funcionalidad principal de la hipótesis; se detallan los datos básicos (vuelta actual, posiciones, distancia en tiempo entre pilotos, neumáticos) y avanzados (diferencia con el líder, última vuelta, paradas en boxes por piloto, neumático por parada).
- **No incluye:** notificación de condiciones climáticas, integración con redes sociales, cámaras on board, análisis e informes post-carrera, funciones dedicadas a la escudería.
- **US canónica:** "Registrar escudería", 1 SP; los campos Justificación / Complejidad / Incertidumbre / Esfuerzo quedaron **vacíos**.
- **No resuelve** el punto 2.a (tarjetas completas de "Ver información básica" y "Simular cambios de configuración", con criterios, pruebas y estimación).

**Comparación breve con el examen corregido:**
- MVP: ambos incluyen información básica + avanzada + notificaciones de incidentes; el examen incluyó alertas climáticas (y obtuvo 18/18), la práctica las excluye y agrega notificación de entrada a boxes. Ambos excluyen redes sociales y funciones de escudería. La hipótesis de la práctica menciona a las escuderías, pero luego excluye sus funciones; el examen la limita a aficionados, lo que es coherente con esa exclusión.
- La práctica incluye la información avanzada completa (última vuelta, neumático por parada), mientras que el examen justificó excluir parte de ella; ambas variantes son defendibles si se justifican.
- US canónica: la práctica deja la justificación vacía; en el examen la justificación se marcó "Genérico" y "¿cuáles?". Al completarla, conviene nombrar los atributos concretos de la entidad y no usar frases genéricas.
- Falta practicar el punto 2.a, que es donde el examen perdió puntos (10 de 32): criterios con las restricciones del caso, pruebas de casos negativos y justificación específica de los SP.
