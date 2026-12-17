# Parcial 1 2025 4K3 Tema B — "Venta Cambalache Solidario"
- Fuente: `Examenes/Parcial_1/2025_4K3_TemaB_CambalacheSolidario/enunciado_y_resolucion.pdf` (8 páginas, fotos sin capa de texto)  | Fecha: 27/09/2025 | Tipo: práctico (US/MVP/estimación, 50 p) + multiple choice (10 preguntas, 50 p) | Nota: práctico "(diez)", 48/50; multiple choice 20/50 | Puntaje: práctico 17/18 + 31/32; multiple choice 20/50
- Temas del programa: U2.7, U2.3, U2.4, U1.1, U2.1, U2.2, U2.5, U3.1
- Curso: 4K3 según el nombre de la carpeta (en la hoja el campo "Curso" está tapado). Alumno: [alumno] (nombre, legajo y orden tapados en el escaneo).
- Estructura del PDF: p. 1-2 consignas del práctico + descripción del dominio (Página 1 y 2 del enunciado); p. 3-5 resolución manuscrita ("Hoja 1/2", reverso, "Hoja 2/2"); p. 6-8 multiple choice (hojas rosadas, Página 1-3).
- Observación: las páginas 2 y 3 del multiple choice [p. 7-8] tienen el encabezado "Diseño de Sistemas de Información — Examen Final — Fecha: 23/09/2025" (plantilla reutilizada); la p. 1 del multiple choice [p. 6] dice "Ingeniería y Calidad de Software — Primer Parcial — 27/09/2025" y el contenido es de ICS.

## Enunciado

### Parte práctica — consignas [p. 1]
**Se pide al Estudiante que analice la situación planteada y luego:**
1. Como *Product Owner* defina el Mínimo Producto Viable (MVP): **(18 puntos)**
   a. Identifique el conjunto de *User Stories* que considere deben formar parte del Mínimo Producto Viable utilizando sólo su frase verbal.
   b. Explique el alcance propuesto para el MVP y justifique la inclusión de las User Stories seleccionadas.
2. Como *Product Owner*: **(32 puntos)**
   a. Identifique **1 User Story** con su **tarjeta completa** indicando: frase verbal, descripción, criterios de aceptación y pruebas de usuario vinculadas al requerimiento de *generación de la rendición detallada de los beneficiarios que reciben la donación en un momento dado*. Además debe incluir la **estimación en puntos de historia** justificando los criterios utilizados para cada uno de los componentes de un punto de historia y su relación con otras *User Stories*.
   b. Indique la *User Story* que haya elegido *canónica* sólo mediante su frase verbal y justifique su elección.

### Descripción del dominio "Venta Cambalache Solidario - Tema B" [p. 1-2] (síntesis fiel)
- Iniciativa de una comunidad educativa para recaudar fondos solidarios para estudiantes que necesitan apoyo (materiales, salidas educativas, cursos). Se venden productos nuevos o usados ofrecidos por miembros de la comunidad o terceros; un porcentaje del valor va automáticamente al fondo común.
- Tras gestionar compraventas en forma manual o con plataformas externas (WhatsApp, redes), se quiere un sistema centrado en **la gestión administrativa interna del circuito solidario**, destinado **exclusivamente a los miembros de la Comisión Cambalache (CC)**, para el control, la validación y la asignación de los fondos. Es una **primera versión funcional** para poner a prueba el modelo de gestión antes de escalarlo a otras comisiones.
- Funciones descritas:
  - **Gestionar las políticas de donación vigentes**: porcentaje mínimo al fondo según el valor del producto; definidas por tramos de precio (precio desde/hasta, porcentaje) con vigencia.
  - **Procesar la información de ventas mensuales por grado**, proveniente de canales externos (ferias, formularios, redes), ingresada por la Comisión mediante planillas o archivos estructurados; permite calcular el monto recaudado por curso.
  - **Manejo de candidaturas a beneficios solidarios**: estudiantes o familias se postulan en nombre de su grado; cada persona puede ser beneficiada una sola vez por año calendario aunque se postule varias veces; registrar postulaciones, vincularlas a un grado y controlar automáticamente si ya fue beneficiado en el año. Al finalizar el mes, si hay candidatos elegibles, asignar automáticamente el monto recaudado del grado al candidato correspondiente.
  - Si en un grado no hay candidatos en el mes y la Comisión cargó un presupuesto institucional de gastos escolares, el sistema podrá proponer usar los montos no asignados para cubrir gastos, según prioridad (alta, media, baja), sin exceder el monto disponible.
  - **Dos reportes**: rendición detallada por beneficiarios (nombre completo, grado, monto asignado, fecha de otorgamiento) y rendición detallada por gastos (gastos cubiertos, prioridad, monto aplicado, saldo restante del presupuesto mensual). Rendiciones mensuales filtrables por grado, monto total recaudado y estado de aprobación del gasto; "estos filtros serán esenciales para auditorías posteriores". Si no hay beneficiarios para un grado en un mes, el sistema lo debe informar.
  - Posibles extensiones ("podría contemplar", "se prevé", "se contempla la posibilidad"): panel informativo para familias/estudiantes (estado de postulaciones, historial, evolución de recaudación); estadísticas comparativas gráficas entre cursos o períodos; integración de pagos online.
  - Cierre: "En esta etapa inicial, el desarrollo se concibe como un primer producto capaz de cubrir el flujo crítico de gestión y servir como base para futuras iteraciones".
- Anotaciones en lápiz/birome del alumno sobre el enunciado [p. 2]: "Registrar grado ?? curso" [parcialmente ilegible]; "las auditorías son futuras, los filtros no"; "No va al MVP" (junto al panel informativo, marcado con X) y "No va al MVP" (junto a pagos online).

### Parte multiple choice [p. 6-8]
Consigna [p. 6]: Lea atentamente cada una de las preguntas. Las preguntas pueden tener una o más respuestas correctas. Las respuestas correcta de cada pregunta vale 5 puntos. Duración de esta parte del parcial 45 minutos. LA INTERPRETACIÓN DE LA CONSIGNA Y DE LAS PREGUNTAS ES PARTE DE LO QUE SE EVALÚA.

1. [p. 6] Una startup ha invertido en una plataforma de desarrollo low-code esperando que sus desarrolladores junior puedan crear aplicaciones complejas sin experiencia técnica profunda. Como Líder de Proyecto, ¿qué afirmaciones serían coherentes con los planteamientos de Fred Brooks? Selecciona todas las opciones correctas: A) Las herramientas low-code pueden reducir dificultades accidentales como la codificación manual. B) Las dificultades esenciales, como la complejidad del dominio y la comunicación con el cliente, seguirán presentes. C) La experiencia técnica se vuelve irrelevante con herramientas modernas. D) Las herramientas pueden mejorar la productividad, pero no eliminar las dificultades esenciales.
2. [p. 6] Un proyecto de desarrollo de software para una entidad bancaria debe entregarse antes de lo previsto por una exigencia regulatoria. El cliente no está dispuesto a reducir el alcance ni aumentar el presupuesto. ¿Qué afirmaciones son consistentes con el planteo de la triple restricción? Selecciona todas las opciones correctas: A) Reducir el tiempo sin ajustar el alcance ni el costo, puede generar sobrecarga en el equipo. B) Para cumplir con el nuevo plazo, se debería reducir el alcance o aumentar el presupuesto. C) La calidad del producto podría verse afectada si se mantiene el alcance y el costo. D) El tiempo es una variable independiente que no afecta las otras restricciones.
3. [p. 6] Una empresa trabaja con sprints de dos semanas. El cliente solicita que se reduzca la duración de los sprints para acelerar la entrega. ¿Qué afirmaciones son coherentes con la gestión del tiempo en proyectos ágiles? Selecciona todas las opciones correctas: A) Reducir la duración del sprint puede limitar la cantidad de trabajo entregable. B) El tiempo en ágil es flexible y no afecta la calidad del producto. C) El tiempo en proyectos ágiles es fijo por iteración, pero puede ajustarse entre sprints si el equipo así lo decide. D) Acelerar los sprints sin ajustar el alcance puede generar deuda técnica.
4. [p. 7] En un proyecto ágil, el equipo decide reducir la documentación formal de requerimientos. ¿Qué prácticas justifican esta decisión según los principios ágiles? Selecciona todas las opciones correctas: A) La documentación detallada es obligatoria para cada iteración. B) Se prioriza la comunicación directa y continua con el cliente. C) Los requerimientos se documentan exhaustivamente antes de iniciar el desarrollo. D) Se utiliza el product backlog como herramienta viva para gestionar requerimientos. E) La documentación mínima viable permite mayor flexibilidad ante cambios.
5. [p. 7] Utilizando el framework Scrum, ¿qué elementos pueden influir directamente en la planificación de un release? A) La velocidad del equipo en sprints anteriores. B) La definición de "Done" del equipo. C) La cantidad de bugs reportados en versiones anteriores (sin contexto). D) La capacidad estimada del equipo durante el release. E) La duración fija de cada sprint sin considerar el contenido.
6. [p. 7] En el contexto de estimaciones ágiles, ¿cuáles de las siguientes afirmaciones son verdaderas? A) Las estimaciones en puntos de historia permiten comparar esfuerzos relativos entre historias de usuario, sin necesidad de conocer su duración exacta. B) El uso de estimaciones temporales (horas/días) es preferido en metodologías ágiles por su precisión. C) Planning Poker fomenta la colaboración del equipo y reduce el sesgo individual en las estimaciones. D) Las estimaciones ágiles deben ser precisas para garantizar el cumplimiento del sprint. E) El valor de una historia de usuario puede influir en su estimación si se utiliza el método WSJF (Weighted Shortest Job First), "el trabajo más corto ponderado primero", cuyo objetivo es producir el máximo beneficio económico para una organización al aportar el máximo valor.
7. [p. 7] Durante una revisión de sprint, el equipo presenta los avances al Product Owner y stakeholders. Uno de los desarrolladores comenta que el Scrum Master debería haber intervenido más en la toma de decisiones técnicas. Por otro lado, el Product Owner propone reorganizar el equipo para acelerar la entrega de funcionalidades. ¿Cuáles de las siguientes afirmaciones reflejan correctamente los roles y responsabilidades en Scrum? A) El Scrum Master facilita el proceso Scrum, pero no toma decisiones técnicas ni de negocio. B) El Product Owner puede reorganizar el equipo si considera que eso mejora la entrega de valor. C) Los desarrolladores son los responsables de las decisiones técnicas y de cómo llevar a cabo el trabajo. D) El Scrum Master debe intervenir en las decisiones técnicas para asegurar la calidad del producto. E) El Product Owner define qué se construye, pero no cómo se construye.
8. [p. 8] Durante la planificación de un proyecto bajo gestión tradicional, el gerente de proyecto solicita un cronograma detallado con fechas de inicio y fin para cada tarea. El equipo técnico propone incluir márgenes de contingencia y documentar los supuestos. Sin embargo, algunos stakeholders presionan para acortar los plazos y eliminar tareas que consideran innecesarias. ¿Qué acciones están alineadas con buenas prácticas de gestión tradicional de proyectos en este contexto? A) Incluir márgenes de contingencia para mitigar riesgos y posibles desviaciones. B) Documentar los supuestos que afectan el cronograma para facilitar el análisis posterior. C) Eliminar tareas del cronograma si los stakeholders consideran que no aportan valor directo. D) Definir fechas de inicio y fin basadas en estimaciones realistas y recursos disponibles. E) Ajustar el cronograma únicamente en función de las expectativas del cliente.
9. [p. 8] Durante la ejecución de un proyecto tradicional, el equipo técnico solicita modificar el alcance para incluir una funcionalidad adicional que no estaba prevista originalmente. El Líder de proyecto evalúa el impacto en tiempo y costos, mientras que el cliente insiste en que se implemente sin alterar el cronograma. ¿Qué acciones están alineadas con buenas prácticas de gestión tradicional en este contexto? A) Evaluar el impacto del cambio en el alcance sobre el cronograma, costos y calidad. B) Registrar el cambio en el plan de proyecto solo si el cliente lo aprueba formalmente. C) Aplicar el proceso de gestión de cambios antes de incorporar la nueva funcionalidad. D) Implementar el cambio directamente si el equipo técnico lo considera beneficioso. E) Negociar con el cliente para ajustar el cronograma si el cambio es aceptado.
10. [p. 8] Durante una auditoría de configuración funcional para un proyecto de desarrollo de software, el auditor detecta que varios ítems de configuración no tienen trazabilidad con los requisitos originales. El líder del proyecto argumenta que los cambios fueron menores y no requerían documentación formal. El equipo de calidad propone revisar el proceso de control de cambios. ¿Qué acciones están alineadas con buenas prácticas en auditorías de SCM? A) Aceptar cambios menores sin documentación si no afectan funcionalidades críticas. B) Revisar el proceso de control de cambios para asegurar que todos los ítems modificados estén registrados. C) Validar únicamente los ítems que fueron entregados al cliente final. D) Documentar las decisiones tomadas durante el desarrollo, incluso si los cambios parecen triviales. E) Verificar que todos los ítems de configuración tengan trazabilidad con los requisitos aprobados.

## Resolución del alumno

### Práctico — Ítem 1 [p. 3] ("Hoja 1/2")
**a)** *Hipótesis:* Existen miembros de la comisión cambalache (CC) que desean gestionar de forma unificada las tareas administrativas de la venta cambalache solidario.
*US que componen el MVP:*
- Gestionar políticas de donación vigentes ("Gestionar" encerrado en círculo)
- Procesar la información de ventas mensuales por grado
- Registrar postulación a beneficios solidarios
- Generar rendición detallada por beneficiarios
- Generar rendición detallada por gastos
- ~~Visualizar estadísticas comparativas~~ (tachado; no se distingue si por el alumno o el docente)
- Asignar montos no asignados a beneficios para gastos

**b) Justificación:** El conjunto de US planteadas comprende el funcionamiento general de la aplicación en base a la hipótesis planteada, debido a que:
- Le permite a los miembros de la CC gestionar las políticas de donación vigentes, donde estas determinan el porcentaje mínimo que debe ser destinado al fondo solidario según el producto vendido; están sujetas a cambios por lo que pueden ser definidas en términos de precio, con un desde y un hasta, y porcentaje de donación, y vigencia.
- También se permite procesar la información de ventas mensuales por grado para permitir calcular el monto recaudado por curso, el cual se usará para asignar beneficios o cubrir gastos.
- Se incluye el registro de la postulación a beneficios solidarios, donde se la vincula a un grado y permite controlar si un postulante ya ha sido beneficiado en el mismo año, ya que no puede obtener más de un beneficio por año, pero sí postularse varias veces; esto provee control.
- Se permite generar dos tipos de reportes para brindar información sobre beneficiarios o gastos; estas rendiciones serán mensuales, donde el MVP no comprende el filtrado ya que se utilizarán para auditorías posteriores.
- Para información, el MVP permite visualizar gráficamente estadísticas comparativas entre cursos o distintos períodos; contribuye a la transparencia y al análisis del impacto.
- Por último el sistema también permite asignar montos no asignados a beneficios para gastos, teniendo en cuenta la prioridad del gasto → (flecha) para tener más transparencia y flexibilidad al momento de asignar montos, respetando que no se exceda el monto disponible.

Este MVP no incluye:
- Filtros para rendiciones debido a que se implementarán para auditorías posteriores.
- Incorporar panel informativo para participantes, ya que el MVP está hecho para los miembros de la CC.
- Integración de servicios de pago online, ya que implican mucha complejidad para el MVP y no sería utilizado por los miembros de la CC.

### Práctico — Ítem 2 [p. 4-5]
**a)** [p. 4] *Como* miembro de la comisión Cambalache *quiero* generar una rendición detallada por beneficiarios *para* mantener documentación detallada sobre los beneficios otorgados a beneficiarios en un momento dado.
*Criterios de aceptación:*
- Las rendiciones deben incluir nombre completo, grado, monto asignado y fecha de otorgamiento del beneficio
- Las rendiciones deben ser mensuales
- El sistema debe informar si no hay beneficiarios para un grado para un mes en particular.
- Las rendiciones podrán ser filtradas por grado, monto total recaudado y estado de aprobación del gasto según rendición
- El monto asignado debe ser un valor numérico
- El grado debe existir
- (debajo: marca "✓" y un trazo [ilegible])

*Pruebas de aceptación:*
- Probar generar una rendición para beneficiarios en un grado y un mes específico y no hay [Pasa]
- Probar generar una rendición y filtrarla por un grado existente [Pasa]
- Probar generar una rendición y filtrarla por el monto total recaudado [Pasa]
- Probar generar una rendición y no hay beneficiarios [Pasa]
- Probar generar una rendición y no filtrarla [Pasa]
- Probar generar una rendición e interrumpir la ejecución del programa [Falla] (lectura probable)
- *Anotación manuscrita grande, probablemente del docente:* "otras fallas" (con una llave/flecha)

*Estimación:* 5 SP
- Esfuerzo: Medio, requiere la generación de un reporte en el que se deben implementar múltiples filtros y realizar validaciones; esto a nivel horas lineales requiere tiempo ya que se debe programar la lógica del filtrado, validaciones y visualización del reporte.
- Complejidad: Media, implica la programación de tres aspectos de filtrado y además validaciones para el manejo de excepciones, como en el caso de que no haya un beneficiario para un mes; en ese caso debemos programar que si el GET no obtiene respuesta, debemos mostrar una excepción. Incluido también la lógica de la generación, que implica obtener muchos campos de una BD.
- "Incertidumbre en otra hoja" → [p. 5] *Continuación 2.a:* Incertidumbre: Baja, se conocen los aspectos técnicos de la implementación. No hay dudas técnicas, se sabe qué excepciones manejar, qué datos mostrar, por qué campos filtrar. Los requerimientos son claros. ✓

**b)** [p. 5] ("Hoja 2/2") Canónica: **Registrar grado — 1 SP**
Justificación:
- Esfuerzo: Bajo, en términos de horas requiere pocas horas para su implementación ya que se debe ingresar un campo que incluya el grado, el cual será usado posteriormente para vincularlo a postulaciones, por lo que debe existir.
- Complejidad: Baja, a nivel algorítmico requiere un insert en la base de datos, el cual será referenciado para futuros usos, pero a nivel complejidad de implementación no es complejo.
- Incertidumbre: Nula, se conoce qué representa el grado a nivel negocio y se conoce la forma de implementarlo a nivel técnico, no hay dudas al respecto. ✓

### Multiple choice [p. 6-8]
Respuestas escritas por el alumno (en azul) y letras agregadas en rojo por el docente (interpretadas como las opciones correctas que faltaban):

| Nº | Alumno (azul) | Agregado/tachado en rojo | Puntaje |
|---|---|---|---|
| 1 | B, D | + A | 2 p |
| 2 | C, A | + B | 2 p |
| 3 | D | + A, + C | 1 p |
| 4 | B, D, E | — | 5 p |
| 5 | A | + B, + D | 1 p |
| 6 | C, A | + E | 2 p |
| 7 | E, D | D tachada; + A, + C | 0 p |
| 8 | A, D | + B | 2 p |
| 9 | A, B | B tachada; + C, + E | 0 p |
| 10 | B, D, E | — | 5 p |

Total escrito en la carátula del multiple choice [p. 6]: **20/50**.

## Correcciones del docente
- Carátula del práctico [p. 1]: "(diez)", "Nota: 48/50" (el primer dígito parece sobrescrito; 48 = 17 + 31), y una anotación "val[ilegible] 10". Puntajes al margen: ítem 1 = **17**, ítem 2 = **31** (el trazo es ambiguo entre 31 y 34; 31 es el valor consistente con el total 48).
- Ítem 1 (17/18): tildes al margen de la lista de US y de la justificación y de la sección "Este MVP no incluye"; no hay comentario escrito que explique el punto descontado. La US "Visualizar estadísticas comparativas" aparece tachada en la lista, pero la justificación la sigue mencionando como parte del MVP.
- Ítem 2 (31/32): tildes en la tarjeta, en las pruebas y en la incertidumbre/canónica. Anotación "otras fallas" junto a las pruebas de aceptación (casi todas las pruebas son "[Pasa]").
- Multiple choice (20/50): patrón observado de puntaje parcial: faltar 1 de 3 opciones correctas → 2 p; faltar 2 de 3 → 1 p; todas correctas → 5 p; marcar alguna opción incorrecta (Q7 D, Q9 B) → 0 p aun acertando otras.
- Clave inferida de las marcas rojas (no hay clave oficial en el PDF): 1 A,B,D; 2 A,B,C; 3 A,C,D; 4 B,D,E; 5 A,B,D; 6 A,C,E; 7 A,C,E; 8 A,B,D; 9 A,C,E; 10 B,D,E.

## Lecciones para el examen
- En el multiple choice, marcar una opción incorrecta anula la pregunta (0 p) aunque se acierten otras; omitir correctas da puntaje parcial. Conviene marcar sólo lo que se está seguro.
- Roles Scrum (Q7): marcar que el Scrum Master debe intervenir en decisiones técnicas fue penalizado; la clave inferida es SM facilita sin decidir, los desarrolladores deciden el cómo, el PO define el qué.
- Gestión tradicional de cambios (Q9): marcar "registrar el cambio sólo si el cliente lo aprueba formalmente" fue penalizado; se esperaba evaluar impacto, aplicar el proceso de gestión de cambios y negociar el cronograma.
- Triple restricción (Q2) y Brooks (Q1): se esperaba también la opción "reducir alcance o aumentar presupuesto" y "low-code reduce dificultades accidentales"; no omitirlas.
- En las pruebas de aceptación de la US, la cátedra pidió "otras fallas": incluir casos que fallan vinculados a los criterios, no sólo casos que pasan.
- Un MVP justificado desde una hipótesis explícita, con lo que se excluye y por qué, obtuvo casi el puntaje completo (17/18).
