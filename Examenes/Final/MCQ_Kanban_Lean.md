# Múltiple opción: Kanban y Lean

15 preguntas sobre el Método Kanban (Guía Oficial 2021 y PPT_10 de la cátedra). Autoridad ante contradicciones: PPT > Guía oficial > LIB > CLASE > RES. Donde la Guía y la PPT difieren, la pregunta aclara "según la PPT" o "según la Guía". Páginas = índice de página del PDF en `_texto/`.

Letras correctas: A 4 (1, 7, 9, 15) · B 4 (4, 6, 11, 14) · C 4 (2, 8, 10, 13) · D 3 (3, 5, 12).

## Preguntas

**1. Una organización debate si "adoptar Kanban o seguir con su proceso actual". ¿Qué plantea la Guía Oficial del Método Kanban?**
A) No es una elección: Kanban se aplica sobre el proceso, marco o forma de trabajar actual; siempre es añadir Kanban, no reemplazar.
B) Kanban es un marco de trabajo liviano que reemplaza a Scrum cuando el trabajo es más continuo que iterativo.
C) Kanban es una metodología con roles y flujos de trabajo prescriptivos, por lo que adoptarlo exige reasignar roles y responsabilidades.
D) Kanban es un método de transformación que lleva al equipo del estado actual a un estado futuro definido en un único cambio planificado.
**Correcta:** A. **Por qué:** "Kanban no es una metodología ni un marco de trabajo. Más bien es un método de gestión que debe aplicarse a un proceso o forma de trabajo existente. [...] siempre será añadir Kanban al uso de la metodología, del marco de trabajo o de la manera de trabajar actual."
**Distractores:** B) un marco es "una metodología incompleta" y Kanban no lo es. C) son las metodologías las que traen roles y procesos prescriptivos; Kanban respeta roles y responsabilidades existentes. D) "Kanban no es una transformación estilo Big Bang": usa cambio evolutivo.
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 4-5; PPT_10 p. 13.

**2. ¿Cuál de las siguientes es un principio de GESTIÓN DEL CAMBIO del Método Kanban?**
A) Comprender y enfocarse en cumplir las necesidades y expectativas del cliente.
B) Gestionar el trabajo y dejar que los trabajadores se autoorganicen en torno a él.
C) Fomentar actos de liderazgo a todos los niveles.
D) Hacer las políticas explícitas.
**Correcta:** C. **Por qué:** los principios de gestión del cambio son: comenzar con lo que haces ahora, acordar la búsqueda de la mejora a través del cambio evolutivo y fomentar actos de liderazgo a todos los niveles.
**Distractores:** A) y B) son principios de entrega del servicio (junto con "revisar periódicamente la red de servicios y sus políticas"). D) es una de las seis prácticas generales, no un principio.
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 3 y p. 5; PPT_10 p. 13.

**3. Sobre el sistema de tracción (pull) de Kanban, ¿qué afirma la Guía Oficial?**
A) La señal de tracción se genera cuando un elemento llega a la última columna, y se mueve de izquierda a derecha junto con el trabajo.
B) La señal de tracción la emite el Product Owner al priorizar el trabajo; el límite de WiP solo sirve para detectar cuellos de botella en el tablero.
C) En un sistema pull el trabajo se planifica de forma determinística y se empuja hacia la derecha; el WiP solo se limita en la última columna del flujo.
D) La señal se genera cuando un límite de WiP no está cubierto del todo, y se desplaza hacia la izquierda (aguas arriba) mientras el trabajo avanza a la derecha.
**Correcta:** D. **Por qué:** "Una señal de tracción virtual se genera cuando un límite de WiP no está completamente cubierto. Mientras el trabajo se mueve hacia la derecha, las señales de tracción se mueven hacia la izquierda, 'aguas arriba'." Introducir trabajo solo ocurre si existe capacidad.
**Distractores:** A) invierte el sentido de las señales. B) confunde con Scrum; los límites de WiP son lo que habilita el pull. C) describe el push, que es lo que la Guía contrapone al pull ("planificados con base determinística (que empuja, push)").
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 12-13; PPT_10 p. 22 ("Pull, no push").

**4. Una columna de un tablero Kanban tiene un límite de WiP de 3 y está dividida en las subcolumnas "Activo" y "Hecho". Hay 1 elemento en "Activo" y 1 en "Hecho". Según la Guía Oficial, ¿cuántos elementos más puede aceptar la columna?**
A) Ninguno: el límite se aplica por separado a cada subcolumna y la de "Hecho" ya está ocupada.
B) Uno: los elementos de ambas subcolumnas cuentan contra el mismo límite de la columna.
C) Dos: el límite cuenta solo los elementos en trabajo activo, y los de "Hecho" ya no ocupan capacidad.
D) Tres: cada subcolumna tiene su propio límite de 3.
**Correcta:** B. **Por qué:** en el ejemplo de la Guía, el límite de 3 cursos aplica a la columna de ejecución; "los elementos de trabajo ubicados en ambas columnas de Activo y Hecho están limitadas por el límite WiP especificado", y con un elemento en cada una "existe capacidad para otro curso".
**Distractores:** A) y D) suponen límites por subcolumna. C) es la intuición de que lo "Hecho" ya no ocupa capacidad, pero sigue dentro del sistema hasta que lo tracciona la columna siguiente.
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 12 (Figura 3).

**5. Un gerente pide que todo el equipo esté ocupado al 100 % para "maximizar lo que se entrega". ¿Qué sostienen la Guía y la PPT de la cátedra?**
A) Es correcto, siempre que cada persona trabaje en un solo ítem a la vez, porque así se eliminan los cambios de contexto entre tareas.
B) Es correcto en las etapas de entrega pero no en las de análisis, donde la variabilidad del trabajo es mayor y conviene dejar margen.
C) Es correcto si además se limita el WiP, porque el límite compensa la falta de holgura y mantiene predecible el flujo.
D) Es incorrecto: sin holgura el flujo es deficiente; trabajar por debajo de la capacidad máxima es lo deseable.
**Correcta:** D. **Por qué:** la Guía usa la metáfora de la autopista: con ocupación total, "muy pocos vehículos por unidad de tiempo circulan" y el tiempo de entrega crece; "trabajar por debajo de la capacidad máxima (holgura) es lo deseable y adecuado para el flujo". La PPT: "Al 100 % de capacidad se tiene un rendimiento mínimo".
**Distractores:** A), B) y C) aceptan la utilización total con una condición plausible. C) es la más tentadora: el WiP limit existe justamente para equilibrar la ocupación y asegurar flujo, no para compensar el 100 % de utilización.
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 6 y p. 9; PPT_10 p. 17-18.

**6. Según la PPT_10, ¿cuál describe correctamente la política de la clase de servicio "Expreso"?**
A) WIP = 1, debe respetar el límite de WiP del sistema y la capacidad se reserva de antemano para estos ítems.
B) WIP = 1; puede exceder el límite de WiP, no reserva capacidad y los demás trabajos quedan en espera.
C) Se prioriza por valor de negocio, se usa FIFO si no hay otros ítems y se entrega en entregas programadas con el resto.
D) Permanece en la cola hasta que convenga que ingrese y se promueve a "Fecha Fija" si se retrasa.
**Correcta:** B. **Por qué:** PPT_10 p. 29: tarjeta blanca, WIP = 1, "se puede exceder el límite de WIP", "la capacidad no se reserva", "los demás trabajos se ponen en espera", y si es necesario se hace una entrega especial.
**Distractores:** A) mezcla el WIP = 1 con "debe respetar" y "reserva". C) es la política de la clase Estándar (y de Intangible). D) es la política de Fecha Fija, y la promoción va en el sentido opuesto: Fecha Fija se promueve a Expreso.
**Fuente:** PPT_10 p. 29-32; Guía p. 9 (clase de servicio "urgente" puede pasar aunque se supere el límite de WiP).

**7. Según la PPT_10, ¿cuál afirmación sobre la clase de servicio "Fecha Fija" es correcta?**
A) Debe adherirse al WIP definido y, si se retrasa con la fecha en riesgo, puede promoverse a la clase "Expreso".
B) Puede exceder el límite de WiP desde el comienzo, porque su fecha de entrega es innegociable para el cliente.
C) Se prioriza por valor de negocio y se atiende en orden FIFO, igual que los ítems de la clase Estándar.
D) Se entrega apenas se termina, fuera de las entregas programadas, para cuidar la fecha comprometida.
**Correcta:** A. **Por qué:** PPT_10 p. 30: tarjeta rosa; "deben adherirse al WIP definido"; "fecha de entrega en la parte superior"; permanecen en la cola hasta que convenga que ingresen; "si se retrasa y la fecha de entrega está en riesgo puede promoverse a la clase de servicio expreso"; se entregan en entregas programadas cuidando la fecha.
**Distractores:** B) es lo que distingue al Expreso. C) describe a Estándar/Intangible (FIFO si no hay Expresos o Fecha Fija). D) la PPT dice "entregas programadas cuidando la fecha".
**Fuente:** PPT_10 p. 29-32.

**8. Según la PPT_10, un cliente pide una funcionalidad el día 1, el equipo comienza a trabajarla el día 10 y se entrega terminada el día 15 (contando días hábiles consecutivos). ¿Cuánto valen el lead time y el cycle time?**
A) Lead time 5 días y cycle time 14 días.
B) Lead time 14 días y cycle time 14 días.
C) Lead time 14 días y cycle time 5 días.
D) Lead time 5 días y cycle time 5 días.
**Correcta:** C. **Por qué:** en la PPT el lead time es "la vista del cliente": va desde que se pide el ítem hasta su entrega (ritmo de entrega). El cycle time es "la vista interna": el tiempo entre el inicio y el final del proceso para ese ítem (ritmo de terminación).
**Distractores:** A) define las métricas al revés (el error está documentado en RES_Lascano_2023_Parcial2). B) mide ambas desde el pedido. D) mide ambas desde el inicio del trabajo. Ojo: la Guía Oficial mide el lead time desde el punto de compromiso hasta finalizar, lo cual dependería de dónde se ponga ese punto; en el coloquio dar la definición de la PPT.
**Fuente:** PPT_10 p. 44-45; Guía p. 13 (definición de la Guía).

**9. ¿Cuál es la fórmula del porcentaje de eficiencia del ciclo del proceso según la PPT_10?**
A) Touch time / Elapsed time.
B) Touch time / Lead time.
C) Cycle time / Lead time.
D) Elapsed time / Touch time.
**Correcta:** A. **Por qué:** PPT_10 p. 46: "% Eficiencia ciclo proceso = Touch Time / Elapsed Time". El touch time es el tiempo en que el ítem fue realmente trabajado, en columnas de trabajo en curso, no en colas ni bloqueado.
**Distractores:** B) es lo que dicen CLASE_12, CLASE_13 y el RES_Completo (ver errata): para el examen, la PPT manda. C) usa dos métricas distintas de las del cociente. D) invierte el cociente y daría más de 100 %.
**Fuente:** PPT_10 p. 46; PPT_11; errata en `_index/ERRATAS_Y_HUECOS.md`.

**10. Sobre STATIK, ¿cuál afirmación es FALSA según la Guía Oficial?**
A) Son seis pasos que habitualmente se aplican de forma iterativa, volviendo a pasos previos cuando surge información nueva.
B) Debe aplicarse en cada servicio y da como resultado un sistema Kanban completo (tablero, tickets, métricas, cadencias y políticas).
C) Lo conduce el líder del equipo junto con un coach, que son quienes mejor conocen el flujo de trabajo real.
D) En la práctica suele llevar entre 4 horas y 4 días.
**Correcta:** C. **Por qué:** "Debe llevarse a cabo con al menos un grupo representativo de las personas involucradas. Aunque todos tengan en mente una imagen de cómo se realiza el trabajo, esto pocas veces coincide [...] no debe hacerse únicamente con, por ejemplo, el gerente de proyecto, el líder del equipo, un coach o consultor".
**Distractores:** A), B) y D) son afirmaciones de la Guía; los seis pasos son: fuentes de insatisfacción, analizar demanda, analizar capacidad, modelar el flujo, identificar clases de servicio y diseñar el sistema. "No está ideado como un proceso secuencial paso a paso."
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 11.

**11. Se tienen 3 cadencias; 1: Team Kanban Meeting, 2: Team Replenishment Meeting y 3: Team Retrospective. ¿Qué frecuencia de ejemplo y qué propósito describe la Guía Oficial para cada una?**
A) 1: semanal, seleccionar los elementos que se harán a continuación; 2: diaria, observar y seguir el flujo del trabajo; 3: quincenal o mensual, reflexionar sobre cómo gestionan el trabajo.
B) 1: diaria, seguir el flujo del trabajo (no de los trabajadores); 2: semanal o a demanda, elegir qué se hace a continuación; 3: quincenal o mensual, reflexionar sobre cómo gestionan el trabajo.
C) 1: diaria, seguir el rendimiento de cada trabajador; 2: semanal o a demanda, elegir qué se hace a continuación; 3: semanal, seleccionar elementos de la lista de trabajo.
D) 1, 2 y 3: son obligatorias con esos nombres y frecuencias; la organización debe adoptarlas tal cual, sin adaptarlas a su contexto.
**Correcta:** B. **Por qué:** tabla de la Guía: Kanban Meeting diaria (estado y flujo del trabajo), Retrospective quincenal o mensual (reflexionar sobre cómo gestionan el trabajo), Replenishment semanal o a demanda (seleccionar ítems). Son frecuencias "de ejemplo".
**Distractores:** A) cruza frecuencias y propósitos. C) la Guía enfatiza "gestionar el trabajo no a los trabajadores". D) la Guía dice que se pueden mantener los nombres existentes o cambiarlos: "lo importante es el propósito de las cadencias".
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 14; PPT_10 p. 42.

**12. ¿Cuál NO es una característica que la cátedra y la Guía esperan de las políticas explícitas de un sistema Kanban?**
A) Pocas, sencillas y bien definidas.
B) Visibles, expuestas en un lugar destacado cerca del tablero y aplicables en todo momento.
C) Acordadas entre todas las partes involucradas: clientes, interesados y trabajadores.
D) Un manual de instrucciones que libera a las personas de tomar decisiones significativas.
**Correcta:** D. **Por qué:** la Guía aclara que "las políticas no son un manual de instrucciones que liberan a las personas de tomar decisiones significativas. Al contrario, deben permitir la auto organización". Además deben ser fácilmente modificables por quienes prestan el servicio.
**Distractores:** A), B) y C) son literales (PPT_10 p. 27-28; Guía p. 6).
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 6; PPT_10 p. 27-28.

**13. Respecto de la distribución de tiempos de entrega, ¿qué busca optimizar la gestión del flujo según la Guía Oficial?**
A) Ampliar el rango de tiempos para absorber la variabilidad y desplazar la distribución hacia la derecha.
B) Reducir solamente el promedio, porque el rango de tiempos es consecuencia de la variabilidad de la demanda y no se gestiona.
C) Reducir el rango tanto como sea posible (predictibilidad) y correr la distribución a la izquierda (puntualidad).
D) Lograr que todos los ítems tengan el mismo tiempo de entrega, eliminando por completo la variabilidad.
**Correcta:** C. **Por qué:** "El propósito de gestionar el flujo sería optimizar esta distribución: reduciendo el rango tanto como sea posible (predictibilidad) y desplazándose hacia la izquierda (puntualidad)."
**Distractores:** A) hace lo contrario. B) ignora la predictibilidad: el rango importa tanto como el promedio. D) exagera: la Guía dice "tanto como sea posible", no eliminarlo; además el sistema "está diseñado para lidiar con la variabilidad".
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 9 y p. 13 (Figura 6).

**14. Según la PPT_10, se tienen 2 desperdicios de manufactura; A: Inventario y B: Sobreproducción. ¿Cuál es la correspondencia correcta con su desperdicio equivalente en servicios basados en conocimiento?**
A) A: características extra, B: trabajo parcialmente terminado.
B) A: trabajo parcialmente terminado, B: características extra.
C) A: trabajo parcialmente terminado, B: cambio de tareas.
D) A: defectos, B: esperas/demoras.
**Correcta:** B. **Por qué:** la filmina contrapone Inventario ↔ trabajo parcialmente terminado y Sobreproducción ↔ características extra; Proceso extra, Esperas, Defectos y Talento no utilizado se mantienen.
**Distractores:** A) intercambia los dos. C) y D) mezclan con desperdicios que corresponden a otras filas (cambio de tareas, esperas, defectos).
**Fuente:** PPT_10 p. 4-7 y, para confirmar la correspondencia fila a fila, LIB_Poppendieck_2003 p. 19 (tabla "The Seven Wastes of Manufacturing / of Software Development": Inventory ↔ Partially Done Work; Overproduction ↔ Extra Features). La filmina de la PPT está maquetada en dos columnas y las filas de Transporte/Movimiento no se leen con claridad, por eso solo se preguntan Inventario y Sobreproducción.

**15. Un equipo diseña su tablero Kanban con las columnas del proceso ideal que quiere tener dentro de seis meses, aunque hoy trabaja distinto. ¿Qué dice la Guía Oficial?**
A) Es incorrecto: el tablero modela el flujo real y sus riesgos, no un futuro ideal, y suele tener más columnas que Pendiente, Haciendo y Hecho.
B) Es correcto: el tablero debe mostrar el estado futuro deseado para guiar al equipo en el cambio que quiere lograr.
C) Es correcto, siempre que mantengan solo tres columnas (Pendiente, Haciendo y Hecho) para no complicar el tablero.
D) Es correcto si el límite de WiP de cada columna se calcula sobre el proceso futuro y no sobre la capacidad actual.
**Correcta:** A. **Por qué:** "el tablero Kanban modela el flujo real (no una visión futura deseada)", y "tu tablero Kanban debe reflejar tu flujo de trabajo específico, que habitualmente será más que las columnas etiquetadas como Pendiente, Haciendo y Hecho". Se apoya en "comienza con lo que haces ahora".
**Distractores:** B) es la idea contraria a "comenzar con lo que haces ahora". C) toma el ejemplo mínimo como regla. D) los WiP se definen en función de la capacidad real y de datos.
**Fuente:** LIB_Guia_Oficial_Metodo_Kanban_2021_ES p. 12; PPT_10 p. 13 y p. 23.

## Puntos con cuidado

- **Lead time:** la Guía lo mide desde el punto de compromiso hasta finalizar; la PPT_10 desde el pedido hasta la entrega ("vista del cliente"). La pregunta 8 usa la PPT; la 9, la fórmula de la PPT (errata documentada).
- **Principios vs. prácticas:** los principios son 3 de gestión del cambio y 3 de entrega del servicio; las prácticas generales son 6 (visualizar, limitar WiP, gestionar flujo, políticas explícitas, ciclos de retroalimentación, mejorar colaborativamente). La Guía y la PPT las ordenan igual.
- **Cadencias:** la Guía da "ejemplos" de frecuencia y nombres, no obligaciones (pregunta 11).
- **Clases de servicio:** la PPT las ejemplifica con 4 clases y colores de tarjeta; la Guía solo describe el concepto con la metáfora de la autopista. El orden de Estándar/Intangible en la PPT es idéntico.
- **No incluidas por falta de respaldo claro en el texto extraído:** el Kanban Maturity Model, la Ley de Little y el CFD en detalle (la figura es imagen).
