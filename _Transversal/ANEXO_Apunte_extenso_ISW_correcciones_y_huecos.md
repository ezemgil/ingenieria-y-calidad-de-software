# Anexo al Apunte extenso ISW: correcciones y huecos

Acompaña a `Apunte_extenso_ISW.pdf` (135 páginas, en el Escritorio). "Ap. p. N" es la página del apunte. Las PPT se citan por índice de página del PDF, que coincide con las marcas `=== [p. N] ===` de `_texto/`.

Fuentes: PPT (manda), CLASE (apuntes de clase), PDF-final (`Examenes/Final/Temas_que_mas_salen_en_el_final`, respuestas de alumnos sin verificar). Lo que no está en la carpeta o no pude verificar ahí lo marqué como "conocimiento general" o "inferencia mía". Contrastalo antes de usarlo en el oral.

## A. Correcciones: donde el apunte contradice a las PPT

| # | Ap. p. | El apunte dice | Según la fuente | Fuente |
|---|---|---|---|---|
| A1 | 36 | La Daily solo inspecciona | La Guía 2020 (p. 10) dice que el Daily Scrum sirve para "inspeccionar el progreso hacia el Objetivo Sprint y adaptar el Sprint Backlog según sea necesario". La Sprint Review (p. 11) sirve para "inspeccionar el resultado del Sprint y determinar futuras adaptaciones", y el Product Backlog "también se puede ajustar". Un tribunal esperaba Sprint Review para "adaptación". Respuesta segura: la Daily adapta el Sprint Backlog y la Review adapta el Product Backlog. | Erratas (Pl. L86) |
| A2 | 46 | La spike se hace en una iteración y la US en la siguiente | PPT_02 p. 58 dice que la spike entra al sprint (estimable, demostrable, aceptable). Un alumno respondió "no, tiene 0 SP" y no hay confirmación de que esa fuera la respuesta esperada. | Erratas (Pl. L94) |
| A3 | 53 | Las estimaciones individuales dan mejores resultados que estimar en grupo | En Planning Poker se vota en secreto y se muestran las cartas a la vez para evitar el anclaje. Después justifican el valor más alto y el más bajo. | Erratas (RES 2023 p. 59) |
| A4 | 57 | El refinamiento es el 5.º evento de Scrum | En la Guía 2020 es una actividad continua. En Nexus sí es un evento formal. | Guía Scrum 2020 |
| A5 | 69, 132 | Eficiencia = touch time ÷ lead time | Eficiencia del ciclo de proceso = touch time / elapsed time. Touch time son los días hábiles en columnas de trabajo en curso, sin colas, buffers ni bloqueos. | PPT_10 p. 46 |
| A6 | 73 | Capacidad es la "velocidad estimada" | Son métricas distintas. Velocidad: SP de las US terminadas y aceptadas. Capacidad: lo que el equipo puede comprometer en el sprint. | PPT_11 p. 11-14 |
| A7 | 74 | Las métricas tradicionales incluyen costos y riesgos | Las básicas de la cátedra son tamaño, esfuerzo, calendario y defectos. En un coloquio no dejaron seguir hasta que se dijo "calendario". | PPT_11; EXAMENES §4 (Pl. L119) |
| A8 | 89, 133 | PCA revisa existencia, nombrado e inventario del repositorio. "Va primero; si falla, no se hace la FCA". | PCA: asegura que lo indicado para cada ítem en la línea base (o su actualización) se alcanzó realmente. FCA: evaluación independiente de que funcionalidad y performance reales sean consistentes con la especificación de requerimientos. Las PPT no fijan un orden entre las dos. | PPT_01 p. 45-46 |
| A9 | 89 y 107 | Define la PCA de dos maneras distintas | Unificar con A8. El esquema de PPT_01 p. 45 es: FCA compara requerimientos con producto construido (matriz de trazabilidad); PCA compara producto construido con documentación. | PPT_01 p. 45 |
| A10 | 89 | Presenta verificación y validación como etiquetas de la PCA y la FCA | Las dos auditorías sirven a ambos procesos. Validación: el usuario obtiene el producto correcto. Verificación: el producto cumple lo definido en la línea base, con casos de prueba "ok" o listados como problemas reportados en la nota de release. | PPT_01 p. 47 |
| A11 | 109 | La retrospectiva reemplaza a la auditoría de proceso en ágil | PPT_14 lo deja "para debatir" y CLASE_14 dice que hay que aceptar a SQA. Presentá las dos posturas. | Erratas |
| A12 | 122 | Cinco valores del testing ágil, uno de ellos "automatizar lo verificable" | Ese valor sale de CLASE_11 y no figura en PPT_08b. La lista de la PPT está en imágenes: rasterizala antes de citarla. | Erratas; PPT_08b |

## B. SCM, CI/CD y despliegue

SCM es el tema más repreguntado del final (24 veces como repregunta y 6 como bolilla), y "línea base" es la pregunta que más se repite. El apunte le dedica unas 13 páginas.

### B1. Línea base en la práctica

Una línea base es una configuración revisada formalmente y estable, un piso firme al que se puede volver. Se marca con etiquetas (PPT_01: "se utilizan etiquetas para marcar las baseline") y permite hacer rollback a la última situación estable (CLASE_06). En el TP, el repositorio Git fue el sistema de SCM y el Plan de SCM fijó la estructura de carpetas, el nombrado (por ejemplo `01_Guia_UTN.pdf`) y cuándo se marcaba cada línea base.

Para no mezclar los tres términos:
- La versión es el estado de un solo ítem y cambia con cada commit.
- La configuración es el conjunto de todos los ítems con su versión en un momento dado (PPT_01 p. 21). CLASE_06 la llama "foto del repositorio".
- La línea base es una configuración aprobada formalmente. Solo cambia por control de cambios.

La trampa del PDF-final (p. 5) es que SCM no se reduce a una herramienta de versionado: también incluye identificación, control de cambios, auditorías, informes de estado y el plan.

En ágil, la línea base típica es el fin del sprint, tras pruebas y revisiones. El CCB se reemplaza por el Product Backlog priorizado por el PO, y las auditorías externas por la DoD y la automatización.

### B2. Un cambio de principio a fin

1. Llega una propuesta de cambio sobre una línea base, no sobre un ítem suelto.
2. Se hace el análisis de impacto (esfuerzo técnico, recursos, efectos secundarios, funcionalidad, arquitectura), apoyado en la trazabilidad.
3. El CCB acepta o rechaza. Lo integran análisis, diseño, implementación, testing, el líder, el arquitecto y a veces el cliente. Si acepta, emite una orden de cambio.
4. Se implementa el cambio.
5. Se revisa y se aprueba la nueva línea base.
6. Se notifica a los interesados.

### B3. Qué lleva el Plan de SCM

Reglas de nombrado y versionado, herramientas, roles y miembros del CCB, procedimiento y plantillas de cambio, procesos de auditoría, estructura del repositorio, momento de las líneas base, y registros y documentos a mantener. Ejemplo armado por mí, no de la cátedra: carpetas `docs/`, `src/` y `tests/`, nombres `AAAA_Tipo_Nombre_vN.M`, y una línea base al cerrar cada sprint con el tag `LB-S3`.

### B4. Ramas

PPT_01 solo define rama y merge. Lo siguiente es conocimiento general: en trunk-based las ramas viven poco y se integra a la principal al menos una vez por día, lo que encaja con CI. En GitFlow hay `main`, `develop` y ramas de feature, release y hotfix: da más control pero integra menos seguido. Una rama de larga vida acerca el problema de las variantes y demora la integración.

### B5. CI, entrega continua y despliegue continuo

No hay PPT de este tema. Las fuentes son CLASE_06 y el PDF-final (p. 23-24).

- **CI:** el equipo integra al menos una vez por día. Cada integración dispara un build automático y pruebas unitarias y de integración. Evita el "infierno de la integración" del final del proyecto.
- **Entrega continua:** la rama principal siempre está en estado desplegable. Pasar a producción es una decisión manual del negocio.
- **Despliegue continuo:** todo cambio que pasa el pipeline llega a producción sin intervención humana.
- **Build y deploy:** el build toma el código fuente y produce un artefacto inmutable (compila, resuelve dependencias, empaqueta, corre pruebas unitarias básicas). El deploy instala ese artefacto en un entorno: configura el servidor, las variables de entorno, migra la base y arranca los servicios.
- **Blue-Green:** dos entornos de producción idénticos. Se despliega en el inactivo, se prueba y se conmuta el balanceador al 100% del tráfico. No hay downtime y el rollback es volver a conmutar. Cuesta el doble de infraestructura.
- **Canary:** la versión nueva llega a un porcentaje chico de usuarios (por ejemplo 5%) y sube de a poco (10, 25, 50, 100) mientras se monitorea. Limita cuántos usuarios sufren un bug.

Feature toggles y DevOps no figuran en el material. Si los mencionás, aclará que son complemento. Además, RES 2023 describe Blue-Green como gradual, que se parece más a Canary: usá la versión de CLASE_06.

## C. Testing

### C1. Proceso y plan de pruebas (PPT_08 p. 41-46)

| Actividad | Contenido |
|---|---|
| Planificación y control | Entender metas del cliente y riesgos. El plan incluye riesgos y objetivos, estrategia, recursos y criterio de aceptación. Controlar es revisar resultados, cobertura y criterio de aceptación, y decidir. |
| Identificación y especificación | Revisar la base de pruebas, evaluar la testeabilidad de los requerimientos, identificar datos, diseñar y priorizar casos, diseñar el entorno. |
| Ejecución | Crear datos, automatizar lo necesario, armar suites, verificar el ambiente, ejecutar, registrar el resultado con la versión del software y comparar lo real con lo esperado. |
| Evaluación y reporte | Evaluar los criterios de aceptación, reportar a los stakeholders, verificar entregables y correcciones, y registrar lecciones aprendidas. |

Los entregables típicos (PPT_08 p. 42) son el plan de testing, la estrategia, el documento de casos, el reporte de incidentes y el informe final. La plantilla IEEE 829 no está en la carpeta, así que no conviene enumerar sus secciones de memoria.

### C2. Conceptos que el apunte no tiene

- Regresión: al cerrar un ciclo y reemplazar la versión, se verifica toda la versión nueva para detectar defectos introducidos al corregir los anteriores (PPT_08 p. 37-39).
- Smoke test: primera corrida de los tests de sistema para asegurar que no hay una falla catastrófica (PPT_08 p. 65-66).
- Regla del 50%: hasta la mitad del trabajo de testing se adelanta mientras desarrollo programa (plan, diseño de casos, datos, entorno). Cuando llega el código queda ejecutar y reportar. Por eso es falso que no se pueda testear antes de tener el código (PDF-final p. 22).
- Casos derivados del código: solo permiten verificar, nunca validar. Lo ideal es derivarlos de requerimientos, casos de uso o criterios de aceptación (PDF-final p. 21).
- TDD y ATDD son prácticas de diseño y desarrollo guiadas por pruebas, no técnicas de testing (PDF-final p. 18).

### C3. Ejemplo resuelto de partición y valores límite

El enunciado es el de PPT_09 p. 18. La solución de la PPT es una imagen, así que esta resolución es mía.

Hasta $4000 no paga impuesto. Los $1500 siguientes ($4000,01 a $5500) pagan 10%. Los $2000 siguientes ($5500,01 a $7500) pagan 22%. Lo que supere $7500 paga 40%.

- Clases válidas: [0, 4000], (4000, 5500], (5500, 7500] y más de 7500.
- Clases no válidas: negativo, no numérico y vacío.
- Un caso por clase: 2000, 4800, 6500, 9000, -10, "abc".
- Valores límite: 0, 4000, 4000,01, 5500, 5500,01, 7500, 7500,01, y -0,01 como no válido.

El criterio detrás es la frase de Beizer que cita PPT_08: los bugs se congregan en los límites.

### C4. Complejidad ciclomática

Ejemplo mío: una función con un `if` dentro de un `while` tiene N = 6 nodos, E = 7 aristas y P = 1, así que M = E − N + 2P = 3. Son tres caminos independientes y, por lo tanto, tres casos como mínimo. El desarrollo de caja blanca está en Myers y Jorgensen, no en las PPT.

## D. Huecos del programa oficial

### D1. Proyectos fallidos y exitosos (U1.1)

El programa los pide y el apunte no tiene ninguno. Conviene contar cada ejemplo con su causa y el factor del informe CHAOS (Ap. p. 8-9).

- Ariane 5, vuelo 501: errores de especificación y diseño del sistema de referencia inercial (RES_Moreno). Es el caso de requerimientos y diseño incompletos.
- Steam Machine falló por costo alto, retrasos y poca adopción. Ubuntu Unity se abandonó por un cambio estratégico de Canonical. Diaspora no logró adopción masiva ni desarrollo sostenido (RES_Resumen). Los tres sirven de puente al MVP: se construyó algo que el mercado no adoptó.
- GNU/Linux, Firefox y Apache salieron bien por estabilidad, cumplimiento de estándares y comunidad (RES_Resumen).

La carpeta no documenta más casos. Elegí dos y preparalos bien.

### D2. Auditorías al grupo de calidad (U4.3)

El programa dice "Auditorías de Proyecto y Auditorías al Grupo de Calidad", pero no hay material sobre la segunda. Lo que sí hay: el auditor es independiente y suele pertenecer al grupo de SQA, el Gerente de SQA arma el plan de auditorías y arbitra conflictos (CLASE_14, PPT_14), y el grupo de calidad no debería reportar al gerente de proyecto (PPT_12).

Inferencia mía, que no figura en las fuentes: auditar al grupo de calidad sería verificar que cumple su propio proceso (plan de auditorías ejecutado, desviaciones con seguimiento, independencia mantenida).

### D3. Ventajas y desventajas de trabajar con calidad (U4.1)

Las fuentes solo dan la tesis "trabajar con calidad es más barato que hacerlo sin calidad" (PPT_12) y el dato de que el retrabajo evitable es 40-50% del esfuerzo (PPT_13). Lo demás lo armé yo con ese material. Ventajas: menos retrabajo, corrección más barata (1, 10, 100), cliente más satisfecho, menos riesgo. Desventajas: inversión inicial en capacitación y procesos, percepción de burocracia, sensación de que el proyecto arranca más lento (PPT_13 lo dice de las revisiones) y necesidad de un sponsor.

### D4. CMMI y SPICE

PPT_12 p. 45 numera la capacidad de 0 a 5. Sommerville la numera de 1 a 6, así que no hay que mezclarlas. Los nombres de los niveles de capacidad (0 incompleto, 1 realizado, 2 administrado, 3 definido, 4 cuantitativamente administrado, 5 en optimización) son conocimiento general. Las metas genéricas y específicas casi no están en la carpeta: confirmalas en la bibliografía.

SPICE (ISO/IEC 15504) solo se nombra en las fuentes. ISO 9001 es un sistema de gestión de calidad genérico y certificable. CMMI no se certifica: se evalúa con SCAMPI. ISO 12207 y 90003 no aparecen.

### D5. Lean UX, Design Thinking y herramientas de producto (U2.7)

Hay poco material. Design Thinking solo se menciona en Gothelf (p. 25-26) y Lean UX se desarrolla en el mismo libro (`LIB_Gothelf` en la carpeta de U2.7). El esquema que suele citarse (conocimiento general, verificalo en el libro) es declarar supuestos, formular hipótesis, diseñar un MVP, experimentar e investigar. Lean Canvas, story mapping y roadmap no tienen material de cátedra.

### D6. Estimación y planificación tradicional (U2.1)

COCOMO, puntos de función y WBS no aparecen en PPT_06 ni en PPT_05, según una búsqueda por texto. Para el oral alcanza con lo que sí está: contar primero, computar después y usar el juicio al final; el orden tamaño, esfuerzo, calendario y costo; y PERT, E = (O + 4M + P) / 6. Ejemplo mío: O = 4, M = 6 y P = 14 dan E = 7. Los tipos de mantenimiento (correctivo, adaptativo, perfectivo, preventivo) tampoco figuran en las fuentes.

## E. Trampas del final

| Pregunta | Respuesta |
|---|---|
| Diferencia entre el PO de Scrum y el de Nexus | Ninguna: hay un PO y un backlog por producto (Pl. L126). Un PDF de alumnos trae una tabla de diferencias; no la uses. |
| ¿En qué evento se adapta? | En la Daily se adapta el Sprint Backlog y en la Review el Product Backlog (ver A1). |
| ¿El WIP aplica a todas las columnas? | Sí, incluida la primera (cola o product backlog). |
| ¿Roles en Lean y Kanban? | No prescriben roles. |
| ¿Puede entrar una spike al sprint? | Sí, según PPT_02 p. 58 (ver A2). |
| Herramienta de la FCA | La matriz de trazabilidad. |
| Roles de la inspección que no puede cubrir la misma persona | Autor e inspector. |
| ¿Qué actividad de SCM no encaja con ágil? | Las auditorías externas, y se discute el CCB formal. Se reemplazan con DoD y CI. |
| PUD y Scrum son iterativos, ¿en qué se diferencian? | En definido contra empírico y en qué se fija: PUD fija el alcance de la iteración y estima el tiempo; Scrum fija el tiempo (timebox) y deja variar el alcance. |
| ¿Qué extrapola el proceso definido? | La experiencia. |
| MVP en planificación de producto | Depende de la bolilla. En "niveles de planificación y release planning" (10009) no es el centro; en otras sí. |
| ¿TDD es técnica de testing o de desarrollo? | De desarrollo (ver C2). |

## F. Lo que este anexo no resuelve

- Diapositivas que son solo imagen: PPT_01 p. 23, 31, 32, 51 y 54; PPT_02 p. 3-4 y 49-50; PPT_07 p. 5-6, 10-12 y 30-38; cuadrantes y pirámide de PPT_08b. Para verlas están las herramientas de `_index/_build/tools/`.
- U3.3 y U3.4 no tienen material propio (ver los `_LEEME.md` de esas carpetas).
- Nexus no tiene la Guía oficial en la carpeta. LeSS solo aparece en RES 2023 p. 74, que tiene un error (copia el rol del Scrum Master en el PO).
