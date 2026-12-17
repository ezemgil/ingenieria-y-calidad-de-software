# Transcripción y Apuntes de Clase: Filosofía Lean y Kanban
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Meles  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 11_Filosofia-Lean-y-Kanban_Meles.md  

---

## 1. Filosofía Lean: Orígenes y Principios

La filosofía Lean tiene su origen en la industria automotriz japonesa (Toyota). Su premisa fundamental es la **mejora continua de procesos** bajo la lógica de que *una mejor calidad de proceso resulta inevitablemente en una mejor calidad del producto final*.

### Los 7 Principios Lean (Adaptados al Software)
Aunque hay varios principios, el motor que los mueve a todos es: **Eliminar Desperdicios**.

1. **Eliminar Desperdicios (Waste):** Identificar qué agrega valor y qué no. Todo lo que no genera valor es desperdicio.
2. **Amplificar el aprendizaje:** Fomentar una cultura donde el conocimiento se socialice y sea explícito para todo el equipo.
3. **Decidir lo más tarde posible (Diferir compromisos):** Postergar decisiones técnicas o de requerimientos hasta el último momento posible para tener la mayor cantidad de información y reducir el riesgo de error. *Advertencia:* No caer en la "parálisis por análisis"; hay un punto donde el no decidir es decidir.
4. **Entregar lo más rápido posible:** Entregar valor en periodos cortos para obtener retroalimentación temprana.
5. **Embeber la integridad:** La calidad no es la "frutilla del postre" que se añade al final; debe estar presente desde el momento cero.
6. **Dar poder al equipo:** Confiar en la capacidad de auto-organización de equipos motivados y capacitados.
7. **Ver el todo:** Comprender que nuestro trabajo no es "hacer software", sino generar valor para el negocio mediante la herramienta software.

### Fuentes de Desperdicio en Software
El enfoque Lean ayuda a identificar qué nos hace perder dinero y tiempo:
* **Trabajo a medias:** Tareas sin terminar que quedan dando vueltas.
* **Defectos:** Errores que obligan a retrabajo.
* **Esperas:** Dependencias entre equipos o tercerizaciones que frenan el avance.
* **Procesos extra:** Burocracia que no genera valor real.
* **Cambios de tarea (Multitasking):** El tiempo que pierde el cerebro humano al saltar de una tarea a otra.

---

## 2. El Framework Kanban

Kanban (escrito con mayúscula cuando hablamos del framework) es un método de mejora continua que se basa en la filosofía Lean. La palabra kanban (en minúscula) significa "tarjeta de señal" (en japonés), lo cual hace referencia a su mecanismo visual.

### Conceptos Clave
* **Visualización:** El trabajo debe ser visible para todos. Se mapea el proceso en columnas (colas de trabajo) donde el trabajo fluye de izquierda a derecha.
* **Just in Time:** No acumular stock. Desarrollar las funcionalidades necesarias justo cuando el cliente las necesita.
* **Teoría de Colas:** El tablero es una serie de colas. El objetivo es mantener el flujo constante y evitar que se formen cuellos de botella (atascos) en ninguna parte del proceso.
* **Sistema PULL (Arrastre):** En lugar de que un líder asigne tareas (Push), las personas, cuando están disponibles, "tiran" de la tarea siguiente del tablero. Esto fomenta la autogestión.

### El Tablero y el WIP (Work in Progress)
* **Límite de WIP:** Es el número máximo de piezas de trabajo permitidas en una columna. 
* **Por qué limitar el WIP:** Si no limitamos cuántas tareas están "En Proceso", el sistema colapsa (atascamiento). Al limitar el WIP, obligamos al equipo a terminar lo que empezó antes de iniciar algo nuevo, reduciendo el multitasking y mejorando la eficiencia.

---

## 3. Métricas en Kanban: Midiendo la Eficiencia

Kanban se centra en métricas de proceso que miden qué tan eficiente es el flujo de trabajo:

1. **Lead Time:** Es el tiempo transcurrido desde que el cliente hace el pedido hasta que se entrega. Es el tiempo que le importa al cliente.
2. **Cycle Time:** El tiempo que el equipo tarda en procesar el ítem, contando desde que se toma el trabajo (se mueve la tarjeta a "En proceso") hasta que se termina.
3. **Touch Time:** Suma solo los tiempos en que realmente se está trabajando sobre la pieza (excluye tiempos de espera/colas).
4. **Eficiencia:** `(Touch Time / Lead Time)`. Nos indica qué tan productivos somos realmente versus cuánto tiempo el ítem estuvo esperando en una cola.

---

## 4. Clases de Servicio

Para priorizar, se categorizan los ítems que entran al tablero:
* **Expresso / "Cosas que arden":** Emergencias que no pueden esperar. Generalmente se permite una sola en el tablero y todo el equipo debe colaborar para sacarla lo antes posible.
* **Fechas Fijas:** Tareas con una fecha de entrega límite. Riesgo: relajarse porque "falta tiempo" y terminar llegando tarde ("hábito del reloj adelantado").
* **Estándar:** Trabajo normal que sigue el flujo natural del proceso.
* **Intangible / Deuda Técnica:** Tareas internas (refactorización, migraciones) que no aportan valor visible inmediato al cliente, pero cuya omisión conlleva un riesgo alto a futuro.

### Nota sobre el "Hábito del reloj adelantado"
La profesora advierte: *no caer en la trampa de estimar con colchones de margen*. El exceso de optimismo y el "total tengo tiempo" terminan consumiendo todos los márgenes, transformando cualquier incidencia menor en una urgencia (espresso) y provocando el fracaso en la fecha de entrega.

---

## 5. Resumen: Kanban como Framework de Mejora

* **Kanban no es una metodología rígida:** No prescribe roles obligatorios, no obliga a reuniones específicas como Scrum, y no prohíbe nada.
* **El Mantra:** *"Empieza con lo que tienes ahora"*. Mapea tu proceso actual, visualízalo, limita tu WIP, y mejora evolutivamente a partir de los datos que obtengas.
* **Es un proceso empírico:** Se basa en inspeccionar el flujo real y adaptar las políticas de trabajo para ser más productivos como equipo.
