# Transcripción y Apuntes de Clase: Scrum y Métricas Ágiles
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 07_Scrum-y-metricas-agiles_Covaro.md  

*(Nota Administrativa: El parcial del sábado 18 se ha reprogramado para iniciar a las 10:00 AM en lugar de las 09:00 AM por cuestiones de concurrencia en el Aula Virtual).*

---

## 1. Actualizaciones de la Guía Scrum 2020

La clase profundiza en el framework Scrum, basándose en la **Guía Scrum 2020**, la cual es menos prescriptiva y más directa que sus versiones anteriores (como la de 2017). Algunas diferencias y conceptos clave reforzados en esta versión son:

* **Responsabilidades en lugar de Roles:** La guía ya no habla estrictamente de "roles" rígidos, sino de *Accountabilities* (Categorías de Responsabilidades). Una persona puede asumir diferentes responsabilidades según el contexto.
* **Refinamiento del Backlog (Refinement / Grooming):** Ya no se considera una ceremonia opcional ni se le asigna un momento fijo. Se establece como una **actividad continua** que el equipo realiza cuando lo considera necesario (invirtiendo aproximadamente hasta un 10% del tiempo del Sprint).
* **Compromisos de los Artefactos:** Este es uno de los cambios más importantes. Cada artefacto en Scrum ahora tiene un compromiso asociado que le da contexto, foco y flexibilidad:
  1. **Product Backlog** -> Su compromiso es el **Objetivo del Producto (Product Goal)**.
  2. **Sprint Backlog** -> Su compromiso es el **Objetivo del Sprint (Sprint Goal)**.
  3. **Incremento** -> Su compromiso es la **Definición de Terminado (Definition of Done - DoD)**.

---

## 2. El Concepto de "Timebox" (Bloque de Tiempo)

El *Timebox* es un tiempo máximo definido para cada evento/ceremonia en Scrum. 
* **Propósito:** Generar un contexto de restricción que obligue al equipo a hacer **foco** en el objetivo de la reunión y evitar que se extienda indefinidamente.
* **Cambio en la Negociación:** En la gestión tradicional se fijaba el alcance y se negociaba/estimaba el tiempo. El Timebox invierte esta lógica: **Se fija el tiempo (la cadencia, ej. Sprints de 2 semanas) y se negocia el alcance** (qué se puede entregar en ese lapso de tiempo).

---

## 3. "Definition of Ready" (DoR) vs "Definition of Done" (DoD)

Son dos "checklists" o acuerdos de equipo fundamentales, pero actúan en momentos opuestos del ciclo de vida de una Historia de Usuario:

### A. Definition of Ready (Definición de Preparado / Listo)
* Son los criterios que debe cumplir una Historia de Usuario (User Story) en el Product Backlog para que el equipo considere que **está lista para entrar a un Sprint y ser implementada**.
* Su base principal suele ser el **Modelo INVEST** (Independiente, Negociable, Evaluable/Valiosa, Estimable, Pequeña y Testeable), además de que no debe tener dependencias bloqueantes y sus criterios de aceptación deben ser claros.

### B. Definition of Done (Definición de Terminado / Hecho)
* Son los estándares de calidad que la Historia de Usuario debe cumplir una vez implementada para **considerarse finalizada y pasar a formar parte del Incremento del Producto**.
* Ejemplos de criterios DoD: El código respeta los estándares, está comentado, pasó la revisión de pares (Code Review), pasó las pruebas unitarias y automatizadas.
* *Nota:* Hasta que el Product Owner no acepta la historia basándose en el DoD, la misma no cuenta como terminada. En Scrum, el progreso es **binario**: o está 100% terminada, o no cuenta. No existe el "terminado al 80%".

---

## 4. El Tablero Scrum y el Sistema "Pull"

El tablero visible (To Do, Doing, Done) gestiona el flujo del Sprint Backlog.
* **Sistema Pull (Tirar):** A diferencia de la gestión tradicional donde el Líder de Proyecto "empuja" (Push) y asigna tareas a los desarrolladores, en Scrum el equipo es **auto-organizado**. Los desarrolladores "tiran" (Pull) de las tareas desde la columna "To Do" y se las auto-asignan pasándolas a "Doing". Esto fomenta fuertemente el compromiso y la responsabilidad individual.
* *Descomposición en tareas:* Las Historias de Usuario (estimadas en Story Points, idealmente no mayores a 5 u 8 puntos) pueden o no descomponerse en tareas técnicas más chicas estimadas en horas, dependiendo de la madurez y preferencia del equipo.

---

## 5. Gráfico de Trabajo Pendiente (Sprint Burndown Chart)

Es una herramienta visual (no una métrica oficial) utilizada diariamente en la *Daily Scrum* para monitorear el progreso del Sprint.
* **Eje Y:** Story Points restantes (pendientes por quemar).
* **Eje X:** Días del Sprint.
* **Línea Ideal (Roja):** Traza la pendiente perfecta desde el total de puntos el Día 0 hasta 0 puntos el último día.
* **Línea Real (Azul):** Muestra el trabajo restante real. 
  * Si va por *encima* de la ideal: El equipo está retrasado.
  * Si va por *debajo* de la ideal: El equipo va adelantado.
* **Utilidad:** Permite detectar desvíos de inmediato y tomar acciones correctivas. Si el Burndown Chart muestra tempranamente que es matemáticamente imposible cumplir el Sprint Goal, el Product Owner puede decidir cancelar el Sprint.

---

## 6. Niveles de Planificación (La Cebolla de Planificación)

Scrum desmiente el mito de que "en Agile no se planifica". Sí se planifica, pero en diferentes niveles de abstracción:

1. **Estrategia / Portfolio:** Gestión a altísimo nivel y largo plazo (Ej. La suite completa de Microsoft Office).
2. **Producto (Product Roadmap):** Planificación de la visión del producto a lo largo del tiempo (ej. cuántos Releases estimo que tendrá mi producto).
3. **Release (Lanzamiento):** Planificación de cuántos Sprints se necesitarán para lanzar una versión comercializable (Ej. Release 0.5). Agrupa un conjunto de características que aportan valor.
4. **Iteración (Sprint Planning):** Planificación detallada de 2 a 4 semanas.
5. **Día (Daily Scrum):** Planificación micro cada 24 horas.

### Planificación de Release
Para armar un Plan de Release, se toman las Features priorizadas del Product Backlog estimadas en Story Points, y se "cortan" en lotes utilizando la **Velocidad del Equipo**. Si un equipo tiene una velocidad promedio de 20 Story Points, y un Release requiere 80 Story Points, se planificará que el Release tomará aproximadamente 4 Sprints.

---

## 7. Métricas en Ambientes Ágiles

La filosofía ágil es minimalista: se debe medir solo lo indispensable. Las dos métricas principales en Scrum son:

### A. Velocidad (Velocity)
* Es la cantidad de **Story Points que el equipo logra completar y que el Product Owner aprueba en un Sprint**.
* Es una métrica empírica (datos históricos reales).
* Un equipo nuevo tendrá una velocidad fluctuante, pero con el tiempo se estabiliza. Esta velocidad estable es el input principal para planificar futuros Releases.

### B. Capacidad (Capacity)
* No es una métrica de resultado, sino una **estimación** que se calcula durante la *Sprint Planning*.
* **En equipos maduros:** Se calcula directamente usando la *Velocidad* promedio de Sprints anteriores.
* **En equipos inmaduros o nuevos:** Se calcula en **Horas Ideales**. Cada miembro del equipo deduce de sus horas nominales de trabajo el tiempo de distracciones, lectura de mails, reuniones y otras interrupciones, obteniendo sus "horas ideales productivas". La suma de las horas ideales de todos los miembros es la capacidad inicial del equipo para ese Sprint.
* *Diferencia clave:* La Capacidad en "horas ideales" es una medida de *esfuerzo/trabajo*, mientras que la Capacidad en "Story Points" (basada en la Velocidad) es una medida de *producto*.

*(Métrica adicional: RTF - Running Tested Features. Mide el número acumulado de funcionalidades probadas y funcionando. Se usa poco en la práctica ya que no refleja el tamaño o complejidad de dichas funcionalidades, a diferencia de la Velocidad).*

---

## Conclusión Central
Hacer ceremonias y usar tableros es simplemente "hacer prácticas". La verdadera agilidad radica en **ser ágil**, lo cual significa interiorizar y respetar los *valores* ágiles (Foco, Coraje, Apertura, Compromiso y Respeto).
