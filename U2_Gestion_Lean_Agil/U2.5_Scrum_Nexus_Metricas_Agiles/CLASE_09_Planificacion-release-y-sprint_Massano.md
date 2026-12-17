# Transcripción y Apuntes de Clase: Planificación de Release y Sprint (Sesión Práctica/Consulta)
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 09_Planificacion-release-y-sprint_Massano.md  

---

## 1. Notas Administrativas Previas
* **Reprogramación:** El primer parcial ha sido movido de las 09:00 a las **10:00 AM** para evitar problemas de concurrencia en el Aula Virtual.
* **Protocolo de examen:** * Es obligatorio usar la plantilla provista.
    * **No se permiten fotos ni escritura a mano.** Todo debe ser realizado digitalmente.
    * Se debe generar y subir el archivo en formato **PDF**.
    * **No se aceptarán parciales enviados por mail.** Si el archivo no está subido en la plataforma al finalizar el tiempo, el examen no se considera entregado.
    * Se recomienda encarecidamente realizar una práctica previa de generación de PDF y subida a la plataforma para evitar contratiempos técnicos.
    * Usar una sola sesión de navegador abierta en la plataforma para evitar cierres de sesión inesperados.

---

## 2. Planificación de Releases y Sprints

El objetivo de la clase fue ejercitar la transición desde la visión de producto hacia la ejecución táctica en Sprints.

### A. Planificación de Release (Release Planning)
* **Entradas:** Visión del producto, Backlog priorizado por valor de negocio y **Velocidad del equipo** (puntos de historia por Sprint).
* **Propósito:** Definir cuántos Sprints se necesitarán para completar un conjunto de funcionalidades (Release) que pueda ser comercializable o entregable al mercado.
* **Dinámica:** Se particiona el Product Backlog en bloques. Si el equipo aún no tiene una velocidad estable (histórica), se utiliza una capacidad estimada (ej. 5 a 8 puntos por persona, por Sprint).
* **Nota:** Es una estimación. A medida que avanza el proyecto, esta planificación debe ajustarse con la información real de los Sprints completados.

### B. Planificación del Sprint (Sprint Planning)
* **Entradas:** Objetivos del Sprint, Backlog priorizado (filtrado para el Sprint).
* **Dinámica:**
    1. **Definición del "Sprint Goal":** ¿Para qué hacemos este Sprint?
    2. **Selección del alcance:** Se toman las historias del tope de la pila que el equipo se compromete a terminar en la iteración.
    3. **Descomposición en Tareas:** Los desarrolladores rompen las Historias de Usuario en tareas técnicas (ej. "Diseñar interfaz", "Configurar DB", "Implementar validaciones").
    4. **Estimación de tareas:** A diferencia de las historias (estimadas en Story Points), las tareas se estiman en **horas lineales de trabajo**.
    5. **Asignación (Sistema Pull):** Los miembros del equipo se auto-asignan las tareas ("Tiran" de la tarea al tablero) basándose en su capacidad y disponibilidad.

---

## 3. El MVP y sus Justificaciones
Al presentar un MVP (Producto Mínimo Viable), no basta con listar las Historias de Usuario. Es fundamental **justificar el alcance**:

* **¿Por qué este alcance?** Se debe explicar por qué se eligieron esas historias y no otras. La justificación debe ser de negocio, no meramente técnica.
* **¿Qué queda fuera?** Es una buena práctica declarar qué funcionalidades se han excluido explícitamente y por qué (ej. "Excluimos el pago con tarjeta porque la integración es compleja; priorizamos el pago en efectivo para validar la hipótesis de mercado rápidamente").
* **Nivel de detalle:** La justificación debe ser clara pero no excesiva. Un "es la funcionalidad principal" es insuficiente; se espera un análisis de qué problema de negocio se está atacando.

---

## 4. Conceptos Clave para el Parcial

* **Binariedad en Scrum:** Una Historia de Usuario está *Terminada (Done)* o *No Terminada*. No existen estados intermedios. Para que una historia cuente en la velocidad del equipo (Velocity), debe haber sido aceptada por el Product Owner tras cumplir con la **Definition of Done (DoD)**.
* **Capacidad (Capacity):** Estimación que se realiza en cada *Sprint Planning*. Se calcula restando de las horas nominales aquellas horas no productivas (reuniones, feriados, vacaciones).
* **Gestión de la Deuda Técnica:** En el tablero Kanban, las tareas de "deuda técnica" (migraciones, refactorización) son fundamentales. Aunque no aporten valor funcional inmediato, su omisión sistemática terminará bloqueando el desarrollo futuro.
