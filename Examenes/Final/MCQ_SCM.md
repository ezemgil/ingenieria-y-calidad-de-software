# Múltiple opción: Gestión de Configuración de Software (SCM)

15 preguntas sobre SCM a partir de PPT_01_SCM (la autoridad de la cátedra para U3.1). Los apuntes (CLASE_06, CLASE_14) y los resúmenes de alumnos difieren en algunos puntos; esos casos figuran como distractores y en "Puntos con cuidado". Páginas = índice de página del PDF en `_texto/`.

Letras correctas: A 4 (4, 8, 12, 15) · B 4 (1, 5, 10, 13) · C 3 (3, 7, 11) · D 4 (2, 6, 9, 14).

## Preguntas

**1. Sobre las líneas base según la PPT de SCM, ¿cuál afirmación es FALSA?**
A) Se identifican con etiquetas, que no deben confundirse con la versión del producto.
B) Una vez establecida no se modifica: ante un cambio se descarta y se crea una nueva línea base.
C) Pueden ser de especificación (requerimientos, diseño) o de productos que pasaron un control de calidad definido de antemano.
D) Permiten volver atrás en el tiempo y reproducir el entorno de desarrollo de un momento dado del proyecto.
**Correcta:** B. **Por qué:** la línea base "sirve como base para desarrollos posteriores y puede cambiarse sólo a través de un procedimiento formal de control de cambios". No es inmutable ni se reemplaza por otra: se cambia, pero con control formal.
**Distractores:** A) literal de la filmina de identificación. C) literal de "Representación de líneas base". D) literal de la definición. B tienta porque "solo a través de un procedimiento formal" suena a "no se toca".
**Fuente:** PPT_01_SCM p. 27-30.

**2. Un módulo de un producto se mantiene en dos formas, una para Windows y otra para Linux; cada una evoluciona por separado y de manera permanente. En términos de la PPT de SCM, ¿qué son?**
A) Dos líneas base, porque cada forma fue revisada formalmente y acordada con el cliente.
B) Dos ramas, que se integrarán luego a la rama principal mediante un merge.
C) Dos configuraciones del software, porque cada forma agrupa sus propios ítems con sus versiones.
D) Dos variantes del ítem de configuración, que evolucionan por separado y representan configuraciones alternativas.
**Correcta:** D. **Por qué:** "una variante es una versión de un ítem de configuración (o de la configuración) que evoluciona por separado. Las variantes representan configuraciones alternativas", por ejemplo según la plataforma (máquina + S.O.). El enunciado habla de un módulo, es decir, de un ítem de configuración.
**Distractores:** A) una línea base es una configuración revisada y acordada, sin relación con evolucionar en paralelo. B) la rama es una bifurcación del desarrollo que "debería eventualmente integrarse a la principal o ser descartada"; la variante se mantiene separada. C) tienta porque la PPT dice que un producto puede adoptar distintas configuraciones según dónde se instale; pero la configuración es el conjunto de ítems con su versión en un momento dado, y lo que evoluciona por separado dentro de un módulo se llama variante.
**Fuente:** PPT_01_SCM p. 19-21 y p. 33-34.

**3. Sobre los repositorios, ¿cuál afirmación es correcta según la PPT de SCM?**
A) En el repositorio centralizado cada cliente tiene una copia exacta del repositorio completo, así que si falla el servidor alcanza con copiar y pegar.
B) El repositorio guarda solo la última versión de cada ítem de configuración; la historia se reconstruye a partir de las etiquetas de las líneas base.
C) En el descentralizado, si falla un servidor alcanza con copiar y pegar una copia completa, y se habilitan workflows que el centralizado no tiene.
D) El repositorio centralizado da a los administradores menos control, pero es más tolerante a fallas que el descentralizado.
**Correcta:** C. **Por qué:** descentralizados: "cada cliente tiene una copia exactamente igual del repositorio completo", "si un servidor falla sólo es cuestión de copiar y pegar" y "posibilita otros workflows". Centralizados: un servidor con todos los archivos, "mayor control" para los administradores y, si falla el servidor, "estamos al horno".
**Distractores:** A) intercambia centralizado y descentralizado. B) la PPT dice que el repositorio "mantiene la historia de cada IC con sus atributos y relaciones". D) invierte control y tolerancia a fallas.
**Fuente:** PPT_01_SCM p. 22 y p. 25-26.

**4. Según la PPT de SCM, ¿qué da origen al procedimiento formal de control de cambios?**
A) Un requerimiento de cambio a uno o varios ítems de configuración que se encuentran en una línea base.
B) Cualquier modificación a cualquier archivo del proyecto, incluso mientras se escribe por primera vez.
C) Un defecto detectado en testing, que genera automáticamente una orden de cambio de ingeniería.
D) La decisión del líder de proyecto, quien luego convoca al Comité de Control de Cambios.
**Correcta:** A. **Por qué:** el control de cambios "tiene su origen en un Requerimiento de Cambio a uno o varios ítems de configuración que se encuentran en una línea base" y es un procedimiento formal que involucra a distintos actores y una evaluación del impacto.
**Distractores:** B) sobregeneraliza: el control formal se aplica a lo que ya está en línea base. C) el defecto puede originar un pedido de cambio, pero no genera automáticamente la orden: antes hay evaluación y decisión del CCC. D) la decisión la toma el comité tras evaluar el impacto, no el líder por sí solo.
**Fuente:** PPT_01_SCM p. 41-43.

**5. ¿Qué orden sigue el proceso de control de cambios que muestra la PPT de SCM para un ítem que ya está en una línea base?**
A) Propuesta de cambio, aceptación o rechazo por el CCB, análisis de impacto, revisión de partes, notificación a partes.
B) Propuesta de cambio, análisis de impacto, revisión de partes, aceptación o rechazo por el CCB, notificación a partes.
C) Análisis de impacto, propuesta de cambio, revisión de partes, aceptación o rechazo por el CCB, notificación a partes.
D) Propuesta de cambio, análisis de impacto, aceptación o rechazo por el CCB, revisión de partes, notificación a partes.
**Correcta:** B. **Por qué:** el diagrama de la p. 41 va de Propuesta de Cambio a Análisis de Impacto, Revisión de Partes, Aceptación o Rechazo (decide el Comité de Control de Cambios) y Notificación a Partes. El diagrama de la p. 42 es coherente: petición de cambios, evaluación (efectos colaterales, impacto general), decisión del CCC y recién después la orden de cambios de ingeniería. El CCC lo integran representantes de análisis, diseño, implementación, testing y otros interesados (p. 43).
**Distractores:** A) decide antes de analizar el impacto. C) analiza un cambio que todavía no fue propuesto. D) tienta porque la notificación va al final, pero la revisión de partes precede a la decisión del comité.
**Fuente:** PPT_01_SCM p. 41-43 (p. 41-42 verificadas rasterizadas: son diagramas).

**6. Un auditor independiente recorre la matriz de rastreabilidad y prueba, requisito por requisito, que cada ítem hace lo que pide la ERS y con el desempeño especificado. ¿Qué auditoría de configuración realiza?**
A) Una auditoría física (PCA), porque examina el producto construido.
B) Una revisión técnica formal, porque evalúa el producto contra su especificación.
C) Una auditoría física (PCA), porque compara lo construido con la documentación de la línea base.
D) Una auditoría funcional (FCA), porque contrasta el comportamiento real con los requerimientos.
**Correcta:** D. **Por qué:** la FCA es la "evaluación independiente de los productos de software, controlando que la funcionalidad y performance reales de cada ítem de configuración sean consistentes con la especificación de requerimientos"; en la filmina, requerimientos y producto construido se conectan por la matriz de rastreabilidad.
**Distractores:** A) y C) tientan porque mencionan el producto construido, pero la PCA compara contra lo indicado en la línea base o la documentación, no contra la ERS. B) la revisión técnica es otro tema (U4.5).
**Fuente:** PPT_01_SCM p. 45-46.

**7. Antes del cierre, un auditor toma una línea base ya aprobada y va ítem por ítem comprobando que lo que allí se declaró como logrado existe de verdad en el producto construido y coincide con su documentación. ¿Qué auditoría es y por qué?**
A) Funcional (FCA), porque comprueba que el producto hace lo que pide la ERS.
B) Funcional (FCA), porque debe ser independiente de quienes construyeron el producto.
C) Física (PCA), porque asegura que lo indicado para cada ICS en la línea base se alcanzó realmente.
D) Física (PCA), porque revisa la estructura del repositorio y los nombres de los ítems de configuración.
**Correcta:** C. **Por qué:** definición de la PPT: "Asegura que lo que está indicado para cada ICS en la línea base o en la actualización se ha alcanzado realmente". En la filmina comparativa: producto construido ↔ documentación.
**Distractores:** A) y B) describen la FCA. D) llega a "PCA" pero con la justificación de CLASE_06 y CLASE_14, que difiere de la PPT (ver errata): la autoridad es la PPT.
**Fuente:** PPT_01_SCM p. 45-46; errata en `_index/ERRATAS_Y_HUECOS.md`.

**8. ¿Cuál de estas preguntas NO es de las que puede responder el registro e informe de estado según la PPT de SCM?**
A) ¿El comportamiento real de cada ítem coincide con lo que pide la ERS?
B) ¿Un requerimiento de cambio fue aprobado o rechazado por el CCB?
C) ¿Qué versión de un ítem implementa un requerimiento de cambio aprobado?
D) ¿Cuál es la diferencia entre una versión y otra dada?
**Correcta:** A. **Por qué:** esa pregunta es de la auditoría funcional de configuración. El informe de estado mantiene los registros de la evolución del sistema y la rastreabilidad de los cambios a las líneas base: estado del ítem, aprobación o rechazo de RC, qué versión implementa un RC aprobado y diferencias entre versiones.
**Distractores:** B), C) y D) son tres de las cuatro preguntas listadas en la filmina "Algunas preguntas que podría responder" (la cuarta es "¿cuál es el estado del ítem?").
**Fuente:** PPT_01_SCM p. 49-50 y p. 46.

**9. Se tienen 3 ítems de configuración; 1: Arquitectura, 2: Cronograma y 3: Reporte de Defectos. Según la PPT de SCM, ¿a qué nivel pertenece cada uno?**
A) 1: proyecto; 2: producto; 3: iteración.
B) 1: iteración; 2: proyecto; 3: producto.
C) 1: producto; 2: iteración; 3: proyecto.
D) 1: producto; 2: proyecto; 3: iteración.
**Correcta:** D. **Por qué:** la filmina agrupa en Producto (ERS, Arquitectura, Código, Manual de Usuario), Proyecto (Plan de Proyecto, Cronograma) e Iteración (Plan de Iteración, Reporte de Defectos).
**Distractores:** A), B) y C) cruzan niveles; la más tentadora es C porque el reporte de defectos "parece" del proyecto, pero la PPT lo ubica en la iteración.
**Fuente:** PPT_01_SCM p. 39 (ejemplos de ICs en p. 17-18).

**10. ¿Cuál de estas afirmaciones contradice lo que plantea la PPT sobre SCM en ambientes ágiles?**
A) La gestión de configuración es responsabilidad de todo el equipo, no de un rol específico.
B) Un rol externo al equipo debe controlar a los desarrolladores para evitar cambios no autorizados.
C) Las tareas de SCM se embeben en las demás tareas necesarias para alcanzar el objetivo del Sprint.
D) El SCM busca ser transparente y "sin fricción", automatizando todo lo que sea posible.
**Correcta:** B. **Por qué:** la PPT dice que SCM en ágil "sirve a los practicantes y no viceversa" y "hace seguimiento y coordina el desarrollo en lugar de controlar a los desarrolladores"; tips: es responsabilidad de todo el equipo, automatizar, educar y embeber las tareas de SCM.
**Distractores:** A), C) y D) son afirmaciones de la PPT.
**Fuente:** PPT_01_SCM p. 55-56.

**11. ¿Qué dice la PPT de la cátedra sobre el Comité de Control de Cambios, las auditorías y los reportes de estado en ambientes ágiles?**
A) Que desaparecen, porque el Manifiesto Ágil prioriza el software funcionando por sobre la documentación.
B) Que se mantienen idénticos, pero con ciclos más cortos, alineados con la duración del Sprint.
C) Los deja planteados como preguntas "para debatir", sin dar una respuesta cerrada.
D) Que los reemplazan la Daily, la Sprint Review y la Retrospectiva, respectivamente.
**Correcta:** C. **Por qué:** la filmina "SCM en Agile, para debatir…" lista: ¿qué pasa con el Comité de Control de Cambios?, ¿qué ítems de configuración podemos tener?, ¿qué pasa con las auditorías?, ¿qué pasa con los reportes de estado?
**Distractores:** A), B) y D) son respuestas cerradas que el material no da. D) recoge un PDF de respuestas de alumnos (ver errata): ahí aparece que la retrospectiva reemplaza a la auditoría; CLASE_14 dice que hay que aceptar a SQA.
**Fuente:** PPT_01_SCM p. 57; errata en `_index/ERRATAS_Y_HUECOS.md`.

**12. ¿Cuál NO figura entre las características que la PPT de SCM asocia a la integridad del producto?**
A) Cumple con el cronograma de entrega acordado con el cliente.
B) Satisface las necesidades del usuario.
C) Puede ser fácil y completamente rastreado durante su ciclo de vida.
D) Satisface criterios de performance.
**Correcta:** A. **Por qué:** la lista de la PPT es: satisface las necesidades del usuario; puede ser fácil y completamente rastreado durante su ciclo de vida; satisface criterios de performance; cumple con sus expectativas de costo.
**Distractores:** B), C) y D) están en la lista. A) tienta porque la lista incluye "expectativas de costo" y el cronograma parece el par obvio.
**Fuente:** PPT_01_SCM p. 13-14.

**13. El ejecutable que está en producción falla, y el equipo descubre que el código fuente disponible no es el que se usó para construir ese ejecutable. ¿Cuál de los problemas en el manejo de componentes de la PPT describe la situación?**
A) Pérdida de un componente.
B) Falta de sincronía fuente-objeto-ejecutable.
C) Doble mantenimiento.
D) Cambios no validados.
**Correcta:** B. **Por qué:** la PPT lista siete problemas en el manejo de componentes: pérdida de un componente, pérdida de cambios (el componente que tengo no es el último), sincronía fuente-objeto-ejecutable, regresión de fallas, doble mantenimiento, superposición de cambios y cambios no validados. El caso describe un desfasaje entre fuente y ejecutable.
**Distractores:** A) el código existe, solo que no corresponde al ejecutable. C) y D) también figuran en la lista, pero la PPT solo las nombra, sin definirlas; se descartan porque la escena trata de la correspondencia entre fuente y ejecutable, que es lo que nombra B.
**Fuente:** PPT_01_SCM p. 15.

**14. Sobre las ramas (branches), ¿cuál afirmación es FALSA según la PPT de SCM?**
A) Existe una rama principal (trunk, master) y las demás sirven para bifurcar el desarrollo.
B) Permiten la experimentación y pueden ser descartadas o integradas.
C) Al integrarlas con merge pueden surgir conflictos, que se resuelven con diff.
D) Una rama creada debe terminar integrada a la principal; no puede descartarse.
**Correcta:** D. **Por qué:** la PPT dice que "todas las ramas deberían eventualmente integrarse a la principal **o ser descartadas**"; las razones de creación pueden tener semántica y las ramas de experimentación pueden terminar descartadas.
**Distractores:** A), B) y C) son literales de las filminas de creación e integración de ramas.
**Fuente:** PPT_01_SCM p. 32-34.

**15. ¿Cuál de las siguientes NO está entre lo que debería incluir el Plan de Gestión de Configuración según la PPT de SCM?**
A) Estimaciones de esfuerzo y cronograma de releases.
B) Reglas de nombrado de los ítems de configuración.
C) Roles e integrantes del Comité de Control de Cambios.
D) Plantillas de formularios.
**Correcta:** A. **Por qué:** el plan incluye reglas de nombrado de los CI, herramientas a utilizar para SCM, roles e integrantes del Comité, procedimiento formal de cambios, plantillas de formularios y procesos de auditoría. Las estimaciones y el cronograma son del plan de proyecto.
**Distractores:** B), C) y D) están en la lista de la filmina.
**Fuente:** PPT_01_SCM p. 52.

## Puntos con cuidado

- **PCA/FCA:** las preguntas 6 y 7 usan la definición de la PPT (la PCA verifica que lo especificado en la línea base se alcanzó). CLASE_06 y CLASE_14 hablan de estructura del repositorio y nombres; RES y el PDF de temas dicen "física = verificación, funcional = validación" y "primero la física, después la funcional", pero eso no figura en la PPT, y por eso no se preguntó.
- **Configuración:** la PPT la define como un conjunto de ítems con su versión en un momento dado (p. 21); CLASE_06 la llama "foto del repositorio".
- **CI/CD, despliegue y Blue-Green/Canary:** PPT_01 no tiene filminas de CI/CD (solo una referencia en p. 58); no se incluyen preguntas por falta de material (ver huecos U3.3/U3.4).
- **SCM ágil:** la PPT_01 y el artículo de Berczuk y Appleton (LIB, 7 páginas) son lo que hay; la pregunta 11 recoge a propósito que la PPT deja puntos abiertos.
- **Filminas que son solo imagen (p. 23, 31, 32, 51 y 54):** no se usaron.
- **Línea base más preguntada en el final:** si el tribunal pide "línea base", conviene cubrir definición, identificación por etiquetas y cambio formal (pregunta 1).
