# Parcial 1 2025 4K4 Tema B — "Fórmula 1 (F1 Multiviewer Pro)"
- Fuente: `practico_enunciado_y_resolucion_nota6.pdf` (10 p.: p. 1–3 enunciado, p. 4–10 resolución manuscrita)  | Fecha: 09/05/2025 | Tipo: práctico (resuelto y corregido) | Nota: 6 (seis) — 37/50 | Puntaje: 50 pts (ítem 1: 18; ítem 2: 32)
- Temas del programa: U2.7 (MVP), U2.3 (User Stories, criterios de aceptación, pruebas de usuario), U2.4 (story points, US canónica)

> Notas de transcripción: escaneos sin capa de texto, leídos visualmente. Las referencias [p. N] son el índice de página del PDF. Se omiten nombres, legajos y número de orden ([alumno]). Las marcas del docente están en tinta rosa/fucsia; en el enunciado hay resaltados verdes y subrayados en birome hechos por el alumno. El encabezado de la p. 2 dice "Fecha: 09/05/2024" (errata de la plantilla; p. 1 y p. 3 dicen 09/05/2025). No hay enunciado teórico del Tema B en la carpeta.

## Enunciado
Encabezado [p. 1]: "Primer parcial – Cátedra Ingeniería y Calidad de Software". Fecha: 09/05/2025. Curso: 4K4.

**Se pide al Estudiante que analice la situación planteada y luego:**
1. Como *Product Owner* defina el Mínimo Producto Viable (MVP): **(18 puntos)**
   a. Identifique el conjunto de *User Stories* que considere deben formar parte del Mínimo Producto Viable utilizando sólo su frase verbal.
   b. Explique el alcance propuesto para el MVP y justifique la inclusión de las User Stories seleccionadas.
2. Como *Product Owner*: **(32 puntos)**
   a. Identifique **2 User Story** con su **tarjeta completa** indicando: frase verbal, descripción, criterios de aceptación y pruebas de usuario vinculadas a los requerimientos de *Ver información avanzada de la carrera* y de *Consultar informe de carrera finalizada.* Además debe incluir la **estimación en puntos de historia** justificando los criterios utilizados para cada uno de los componentes de un punto de historia y su relación con otras *User Stories*.
   b. Indique la *User Story* que haya elegido *canónica* sólo mediante su frase verbal y justifique su elección.

**Glosario**
| Término | Definición |
|---|---|
| Monoplaza | Un monoplaza es el auto que utilizan los pilotos de la Fórmula 1. Llamado así porque solo hay lugar para una sola persona |
| Neumáticos | Hay 3 tipos de neumáticos, duros, blandos y medios. Los neumaticos duros se simbolizan con el color blanco, los medios con amarillo y los blandos con rojos. |

**Fórmula 1 - Tema B**

[p. 1] La Fórmula 1 (F1) es la competición de automovilismo más prestigiosa a nivel mundial, organizada por la Federación Internacional del Automóvil (FIA). A lo largo de una temporada, se celebran múltiples Grandes Premios en distintos circuitos, donde los equipos y pilotos compiten por sumar puntos en el campeonato. La emoción del evento radica en la estrategia, el rendimiento de los monoplazas y las decisiones en tiempo real que pueden cambiar el curso de la carrera.

Un fin de semana de carrera tiene el siguiente formato: 3 sesiones de prácticas libres entre el viernes y sábado, el sábado por la tarde la sesión de clasificación y el domingo la carrera en sí. Las sesiones de prácticas libres están diseñadas para que cada equipo pueda cambiar diversas configuraciones del auto y ver que configuración se adapta mejor a esa pista en particular. La clasificación es una sesión usada para ver en qué orden los autos comenzaran la carrera del domingo y finalmente, la carrera es el evento principal del fin de semana. Las configuraciones que el auto puede cambiar de fin de semana a fin de semana son los ajustes aerodinámicos (Los [p. 2] grados de inclinación de los alerones), la configuración de la suspensión (La altura del auto con respecto al piso, la rigidez de las suspensiones y el ángulo de las ruedas), la distribución del peso del monoplaza y los frenos (La presión de frenado y la distribución del frenado entre el eje delantero y trasero).

Cada Gran Premio representa un evento de alto impacto para los aficionados y las escuderías, donde la información en tiempo real es clave para la experiencia de seguimiento de la carrera. Actualmente, los fanáticos de la F1 dependen de transmisiones de TV o aplicaciones oficiales que ofrecen datos en vivo, pero muchas de estas soluciones no son suficientemente personalizables o presentan retrasos en la actualización de la información.

Es por ello que se ha decidido construir un software que permita seguir las carreras en directo con información detallada. El sistema, llamado F1 Multiviewer Pro, debe proporcionar la información básica de la carrera en tiempo real: el número de la vuelta actual, las posiciones de los pilotos, la diferencia de un piloto con el piloto enfrente (a excepción del primero que no tiene otro piloto en frente) y los neumáticos que tienen puestos. Para mostrar la información de los neumáticos debe mostrarse los blandos con una S (Soft) en rojo, los Medios con una M amarilla y los duros con una H (Hard) en blanco. Como parte de la información básica el aficionado puede decidir aprender la cantidad de vueltas que ha hecho con los neumáticos actuales, de esta manera es posible saber que tan viejos son los neumáticos que tiene puesto cada piloto.

Hace varios años que los aficionados que más aman el deporte piden ver información avanzada de la carrera para tener una seguimiento exhaustivo de la misma y poder tener una experiencia más inmersiva de carrera. Esta información avanzada es: la diferencia de cada piloto con el líder (como se muestra en la imagen), el tiempo de la última vuelta completada, la cantidad de paradas en boxes que ha tenido cada piloto, el tiempo de cada parada y el tipo de neumático que han puesto en cada parada. Para esta información avanzada el aficionado podrá filtrar por escudería o por piloto. Al utilizar los filtros solo puede filtrarse por un piloto o una escudería, no por ambos y no por selección múltiple. Estos filtros no son importantes a corto plazo, pero sí lo son a largo plazo para proveer una experiencia más personalizada.
Todos los tiempos deben mostrarse en segundos con una precisión de milésimas de segundo (con 3 decimales tal como se ve en la imagen).

*(Imagen a la derecha: tablero "F1 RACE – LAP 3/57" con 20 pilotos: 1 LEC Leader, 2 VER +1.230, 3 SAI +2.557, … 20 VET +22.988, y una letra de neumático M/H en cada fila.)*

También incluirá un módulo de telemetría en vivo, que mostrará datos sobre el estado de los neumáticos, la velocidad promedio en cada sector, la temperatura del motor y el consumo de combustible. La telemetría se actualizará cada 2 segundos o menos, y cualquier anomalía detectada, como sobrecalentamiento del motor, generará una alerta en pantalla.

Otro aspecto clave será la gestión de paradas en boxes, permitiendo registrar en vivo las estrategias de cada equipo. El sistema notificará cada ingreso a boxes en menos de 3 segundos, registrará los tiempos de parada con una precisión de milésimas de segundo y mostrará un histórico detallado de cada parada realizada.

Para mejorar la toma de decisiones de las escuderías, el software incorporará información sobre condiciones climáticas, proporcionando datos en tiempo real sobre temperatura ambiental y de pista, humedad, [p. 3] probabilidad de lluvia y velocidad del viento. Las condiciones meteorológicas se actualizarán cada 30 segundos, y si la probabilidad de lluvia supera el 50%, el sistema generará una alerta para los usuarios. La sección de condiciones climáticas deberá estar disponible para los aficionados así como también para las escuderías. Además de esto, la FIA quiere proveer un simulador de carrera para las escuderías, donde podrán cargar los planos técnicos de sus monoplazas como archivos pdf estandarizados y cambiar las configuraciones específicas de fin de semana para obtener una imagen en 3D donde se podría ver cómo afectarán los cambios a la aerodinámica del auto. La FIA quiere que ante un cambio de configuración del simulador muestre los efectos en el monoplaza de forma instantánea sin necesidad de confirmación, el renderizado no puede demorar más de 5 segundos. La FIA quiere que las escuderías puedan poseer esta información y la posibilidad de realizar simulaciones independientemente de las posibilidades económicas de cada una. A pesar de esto, la FIA prefiere priorizar la información que verán los aficionados por sobre la información que será exclusiva para las escuderías.

Al finalizar cada Gran Premio, F1 Multiviewer Pro genera un análisis post carrera detallado que permite a los usuarios revivir y comprender a fondo lo ocurrido en pista. Esta sección incluye la clasificación final, los tiempos por vuelta de cada piloto, el historial completo de paradas en boxes con sus respectivas duraciones y compuestos utilizados. También se presentan gráficos sobre la evolución de posiciones, estadísticas de telemetría como velocidad promedio por sector, temperatura del motor y consumo de combustible, así como alertas detectadas durante la carrera, incluyendo incidentes en pista o condiciones meteorológicas que pudieron influir en el desarrollo del evento. Este informe debe estar disponible una vez finalizada la carrera. El usuario puede solicitar descargarlo desde la aplicación en formato pdf o puede pedir que se lo envíen vía mail a un correo que él decida. A su vez, el usuario puede solicitar el informe personalizado por escudería, en donde se comparan los resultados de ambos pilotos que forman parte de ella. El objetivo es proporcionar una visión completa de la estrategia, desempeño y factores clave que definieron el resultado, ofreciendo así un cierre integral a cada fin de semana de Fórmula 1.

Para garantizar que los espectadores no se pierdan ningún momento crucial, el software incluirá notificaciones y alertas sobre incidentes en pista, sanciones, banderas amarillas, rojas y azules, así como adelantamientos y cambios estratégicos. Cualquier incidente será notificado en pantalla en menos de 3 segundos, y los usuarios podrán personalizar qué tipos de alertas desean recibir.

Finalmente, el sistema contará con una integración con redes sociales, permitiendo a los aficionados compartir momentos clave de la carrera en plataformas como Twitter e Instagram. Además, se ofrecerá un chat en vivo con capacidad para 10.000 usuarios simultáneos, asegurando que los mensajes se actualicen en tiempo real sin necesidad de recargar la página. Pensando en futuras mejoras para enriquecer aún más la experiencia, se contempla la incorporación de la visualización de cámaras *on board* de cada piloto, brindando una perspectiva en primera persona de la carrera. Esto permitirá a los usuarios seleccionar a un piloto en particular para seguirlo de cerca y recibir notificaciones automáticas ante cambios relevantes en su estado (adelantamientos, paradas en boxes o sanciones), complementando así la información clave disponible durante el evento.

Este sistema será clave para mejorar la experiencia de los fanáticos de la Fórmula 1, permitiéndoles vivir la carrera con un nivel de detalle y emoción sin precedentes.

## Resolución del alumno

### ① MVP [p. 4–5]
**Hipótesis:** Existen personas interesadas [escrito sobre "dispuestas", tachado] en obtener información de la carrera en tiempo real.

**HUs MVP:**
- Visualizar información básica de la carrera.
- Visualizar información avanzada de la carrera.
- Recibir notificación de incidentes post-carrera.
- Recibir alerta de probabilidad de lluvia.
- Descargar Análisis de post-carrera
- Visualizar análisis post-carrera.

Consideramos que estas HUs forman parte del core principal del sistema ya que cumplen con las funcionalidades primordiales del sistema. Se permitirá al aficionado visualizar tanto la información básica como avanzada del sistema, permitiendo un seguimiento exhaustivo de la carrera en tiempo real. Además contemplamos la posibilidad de descargar el análisis post carrera [tachado] ya que de esta manera contemplamos [sobre "se permitirá", tachado] la posibilidad de que el usuario pueda visualizar la misma en otro momento y no de forma instantánea. A su vez se permitirá a los aficionados visualizar el análisis post-carrera de manera rápida y sin necesidad de descargarlo, añadiendo de esta manera un valor considerable para su previsualización antes de su descarga. Además el aficionado [sobre "sistema", tachado] recibirá alertas de probabilidad de lluvia permitiendo [sobre "evitando", tachado] de esta manera que el mismo conozca cómo estará el clima durante la carrera y conocer si habrá buenas condiciones para ir con la familia o si será un día complicado.

[p. 5] **No incluye**
- Notificaciones vía email, ya que consideramos que esto requiere un mail del usuario y por ende una validación de este para ver si existe.
- Integración de redes sociales, ya que se integrará un sistema externo al sistema actual.
- Filtros por escudería o pilotos, ya que se consideró que no son relevantes en el corto plazo.
- Funciones dedicadas a la escudería, ya que nuestra hipótesis va orientada a los aficionados.

### ② US 1 — Visualizar información avanzada [p. 6–7]
- **Descripción:** Como aficionado quiero visualizar información avanzada para tener una experiencia más inmersiva de la carrera.
- **CA:**
  - Debe existir una carrera.
  - Debe existir [sobre "mostrar", tachado] al menos un piloto
  - Debe permitir filtrar por escudería o piloto. [parte final cubierta con corrector]
  - No debe permitir filtrar por escudería y piloto al mismo momento.
  - Deben mostrarse en ~~milisegundos~~ segundos con precisión de milésimas de segundo todos los tiempos.
  - Debe → actualizarse la telemetría cada 2 segundos o menos [texto original cubierto con corrector, ilegible]
  - Debe → generarse una alerta por pantalla en caso de anomalía detectada [texto original cubierto con corrector, ilegible]
  - ~~Debe mostrarse la vuelta completada sobre las restantes (número entero)~~ [tachado por el alumno]
- **PU:**
  - Probar visualizar información avanzada de la carrera (pasa).
  - Probar visualizar información avanzada de una carrera no comenzada (falla)
  - Probar visualizar información avanzada de un piloto o escudería (pasa)
  - Probar visualizar información avanzada de un piloto y escudería al mismo tiempo (falla).
  - Probar filtrar por selección múltiple (falla)
  - Probar visualizar una alerta por anomalía detectada (pasa)
  - ~~Probar visualizar la actualización de la telemetría en …~~ [tachado]
- [p. 7] **Estimación: ⑤ Story Points**
  Consideramos que esta HU posee varias cuestiones, por un lado se deben implementar filtros que permitan al aficionado filtrar por piloto o escudería individualmente y no al mismo tiempo. Partiendo de esto no conocemos cómo aplicar filtros y a su vez habría que realizar una validación.
  Por consiguiente también existen validaciones adicionales para mostrar los datos en pantalla, ya que se debe mostrar los nombres de los pilotos [sobre "equipos", tachado] abreviados, los tiempos en segundos y con milésimas, a su vez, el logo actualizado de las escuderías y la correspondiente posición actualizada de cada piloto durante la carrera en tiempo real. Lo cual también trae incertidumbre ya que no se conoce cómo actualizar datos en tiempo real. Por ende la complejidad es incierta y a su vez el esfuerzo requerido [tachado] consideramos que puede ser alto por las validaciones necesarias y la información actualizada. [tachado: "lo que se requiere"]

### ② US 2 — Consultar informe de carrera finalizada [p. 8–9]
- **Descripción:** Como Aficionado quiero consultar informe de carrera finalizada para poder informarme sobre todo lo ocurrido en [sobre "durante", tachado] la carrera.
- **C.A:**
  - Debe estar disponible una vez finalizada la carrera el informe
  - Puede descargarse en formato PDF
  - Puede enviarse vía mail a un correo
  - Puede mostrarse el informe personalizado por escudería
- **Pruebas de usuario:**
  - Probar ver el informe cuando la carrera finalizó (pasa)
  - Probar ver el informe cuando la carrera no finalizó (falla)
  - Probar descargar el informe en formato PDF (pasa)
  - Probar descargar el informe en un formato diferente a PDF (falla)
  - Probar enviar vía mail el informe a un correo existente (pasa)
  - Probar enviar vía mail el informe a un correo no existente (falla)
  - Probar solicitar [sobre "ver", tachado] el informe personalizado de escudería existente (pasa)
  - [p. 9] Probar solicitar el informe personalizado de escudería inexistente (falla)
- **Estimación:**
  - Complejidad = U.S. de complejidad media, debido que incluye una validación de mail para un correo que exista, la validación de descarga en PDF (solo en ese formato) junto con la validación de si la carrera finalizó realmente.
  - Esfuerzo: medio. Se requiere desarrollar un módulo que se conecte a un servicio de mail o crear uno propio, no tenemos en claro cuánto tiempo nos llevará desarrollar la descarga en PDF, pero se tiene unos conocimientos sobre cómo validar en el frontend como validar si la carrera terminó y un mail. Esfuerzo medio.
  - Incertidumbre = medio, no se tiene en claro cómo se resolverá al completo la descarga en PDF.
  - **Story Point = 3**

### ② b) US canónica [p. 10]
- **Canónica:** Registrar Piloto — **Story Point = 1**
- [palabra tachada, ilegible]
- Complejidad = bajo, es un registro simple con datos simples, se requiere solo campos como nombre, apellido, escudería que pertenece.
- Esfuerzo = bajo, son validaciones simples en las que no se requiere demasiado conocimiento sobre el desarrollo.
- Incertidumbre = nula, está claro lo que se tiene que hacer, no hay dudas técnicas sobre el registro.

## Correcciones del docente
**Puntaje [p. 1]:** arriba a la derecha "P: 37/50"; Nota: "6 (Seis)" + firma. Margen: ítem 1 → **13** (de 18); ítem 2 → **24** (de 32); total **37**.

| Ítem | Puntos | Marcas y comentarios |
|---|---|---|
| 1. MVP [p. 4–5] | 13/18 | Tildes junto a la hipótesis y a las US "Visualizar información básica" y "Visualizar información avanzada". En "Recibir notificación de incidentes **post-carrera**", la palabra "post-carrera" está encerrada en un óvalo con una **X**. **X** sobre "Recibir alerta de probabilidad de lluvia" y una **X** grande sobre "Descargar análisis de post-carrera" / "Visualizar análisis post-carrera". **"?"** y óvalo sobre "core principal del sistema" en la justificación. Tildes en el margen de la justificación y de cada ítem del "No incluye". Marca al margen derecho [ilegible]. Línea diagonal anulando el espacio en blanco de p. 5. |
| 2.a US "Visualizar información avanzada" [p. 6–7] | (incluido en 24/32) | Tilde en la descripción. **"?"** junto al criterio de alerta por anomalía detectada. **"INC."** junto a los criterios de aceptación. Corchete con **"Formato"** junto a las últimas pruebas de usuario (filtrar por selección múltiple / alerta por anomalía). Tilde en la justificación de la estimación (p. 7); línea diagonal en el espacio en blanco. |
| 2.a US "Consultar informe de carrera finalizada" [p. 8–9] | (incluido en 24/32) | Tilde en la descripción. **"INC."** junto a los criterios de aceptación. Corchete a lo largo de las pruebas de usuario con **"Formato"**; tilde junto a "correo no existente". Junto a la estimación (p. 9): **"¿gráficos? ¿filtros?"**. |
| 2.b US canónica [p. 10] | (incluido en 24/32) | Tilde junto a "Registrar Piloto" y tilde junto a la justificación. Línea diagonal en el espacio en blanco. |

## Lecciones para el examen
- En el MVP, el docente tachó las US de alerta de lluvia y las de análisis post-carrera (descargar/visualizar), y marcó con X "post-carrera" en la US de notificación de incidentes: las US deben nombrarse con precisión según el caso (las notificaciones de incidentes ocurren durante la carrera) y el MVP debe acotarse a lo mínimo para validar la hipótesis. Las dos US que recibieron tilde fueron información básica e información avanzada. Ítem 1: 13/18.
- Una justificación del MVP del tipo "forman parte del core principal del sistema" recibió "?": hay que justificar cada US con relación a la hipótesis, no con una fórmula general.
- En las dos US, los criterios de aceptación se marcaron "INC.": deben cubrir todas las condiciones del caso para ese requerimiento.
- En la estimación del informe, el docente preguntó "¿gráficos? ¿filtros?": la justificación de los SP debe considerar todo el contenido que pide el caso (p. ej., gráficos de evolución de posiciones), no solo PDF y mail.
- Las pruebas de usuario recibieron la marca "Formato" (el docente no aclara el motivo): revisar la redacción y estructura de las pruebas según el modelo de la cátedra.
- La US canónica simple (Registrar Piloto, 1 SP), con complejidad, esfuerzo e incertidumbre justificados con datos concretos (campos nombre, apellido, escudería), recibió solo tildes.
