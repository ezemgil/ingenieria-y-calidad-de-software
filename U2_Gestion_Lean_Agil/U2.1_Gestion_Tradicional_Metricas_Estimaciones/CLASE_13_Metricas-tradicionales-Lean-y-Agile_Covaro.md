# Transcripción y Apuntes de Clase: Métricas Tradicionales, Lean y Ágiles
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 12_Metricas-tradicionales-Lean-y-Agile_Covaro.md  

---

## 1. El Rol de las Métricas en la Gestión Tradicional (Procesos Definidos)

En la gestión tradicional, las métricas son herramientas clave para gestionar la **Triple Restricción** (Alcance, Tiempo, Costo). Su objetivo es monitorear si el proyecto avanza según lo planificado y permitir la toma de acciones correctivas tempranas.

* **El desafío del líder:** A diferencia de los modelos ágiles, en la gestión tradicional existe un catálogo mucho más amplio de métricas. El líder de proyecto debe ser capaz de seleccionar solo aquellas que realmente aporten información relevante para el monitoreo y control, evitando la "parálisis por análisis".
* **Dominio de las Métricas:**
    * **Métricas de Proyecto:** Miden el estado actual del proyecto específico (ej. desvío entre trabajo planificado vs. real). Sirven para tomar acciones correctivas inmediatas en ese proyecto.
    * **Métricas de Proceso:** Se obtienen al despersonalizar las métricas de proyecto y analizarlas a nivel organizacional a lo largo del tiempo (ej. porcentaje promedio de desvío en todos los proyectos de los últimos 2 años). Sirven para evaluar la salud de los procesos de la organización.
    * **Métricas de Producto:** Miden aspectos técnicos del software construido (ej. densidad de defectos).

### Métricas Básicas (Gestión Tradicional)
1. **Tamaño:** Magnitud del producto (features, casos de uso, puntos de función). *Dominio: Producto*.
2. **Esfuerzo:** Horas lineales de trabajo necesarias para una tarea. *Dominio: Proyecto/Proceso*.
3. **Tiempo Calendario:** Tiempo cronológico real desde el inicio hasta el fin de una tarea/hito. *Dominio: Proyecto/Proceso*.
4. **Defectos:** Errores encontrados durante el testing. *Dominio: Producto*.

---

## 2. Métricas en Ambientes Ágiles (Scrum)

La filosofía ágil busca una medición **minimalista**. Se deben medir solo las variables necesarias, bajo el principio de que el "software funcionando" es la medida principal de progreso.

### Métricas Principales:
1. **Velocidad (Velocity):** Cantidad de *Story Points* que el equipo completa y son aprobados por el Product Owner en un Sprint. Es una métrica de resultado (empírica). Se espera que tienda a estabilizarse con el tiempo.
2. **Capacidad (Capacity):** Estimación de la disponibilidad del equipo para el próximo Sprint.
    * *En equipos nuevos:* Se estima en **horas ideales**.
    * *En equipos maduros:* Se estima utilizando la **Velocidad** histórica.
3. **RTF (Running Tested Features):** Cantidad acumulada de funcionalidades probadas y funcionando. *Nota:* Suele usarse poco porque no refleja complejidad, solo cuenta "cantidad" de funcionalidades.

---

## 3. Métricas en Kanban (Filosofía Lean)

Kanban se enfoca en métricas de **flujo**. El objetivo es observar cómo las piezas de trabajo atraviesan las colas (columnas) del tablero, detectando cuellos de botella.

### Métricas de Flujo:
1. **Lead Time:** Tiempo desde que el cliente realiza el pedido hasta que se entrega. Mide el ritmo de respuesta global (Vista del cliente).
2. **Cycle Time:** Tiempo desde que el equipo comienza a trabajar en una tarea hasta que la termina. Mide la eficiencia interna del proceso (Ritmo de terminación).
3. **Touch Time:** Tiempo real en que una persona trabajó sobre el ítem (sin contar los tiempos de espera o acumulación en colas).
4. **Eficiencia:** `(Touch Time / Lead Time)`. Si la diferencia es muy grande, significa que las tareas pasan demasiado tiempo esperando en colas, evidenciando un proceso ineficiente.

---

## 4. Reflexiones Finales sobre el Uso de Métricas

* **La métrica no es la culpable:** Las métricas son solo el "termómetro". Si el valor es malo, la métrica no es el problema; el problema es el proceso que hay que corregir.
* **Nunca medir recursos individuales:** Las métricas nunca deben usarse para evaluar el desempeño o juzgar a las personas. Son herramientas de gestión para entender y mejorar el **proceso**, no para castigar recursos.
* **Proceso binario:** En Scrum y Kanban, el estado es "Hecho" (Done) o "No Hecho". No existe el "terminado al 80%". Si no cumple con la *Definición de Terminado*, no suma puntos ni métrica.
* **Cuidado con los sesgos:** La optimización excesiva o la mala interpretación de los datos (ej. métricas que dan siempre el mismo valor) indican que estamos midiendo cosas irrelevantes o que el proceso se ha estancado.
