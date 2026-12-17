# Transcripción y Apuntes de Clase: Introducción a Ingeniería de Software, Procesos Definidos y Empíricos
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro / Joaquín Robles  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 01_Intro-ingenieria-de-software-procesos-definidos-y-empiricos_Covaro.md  

---

## 1. Naturaleza y Definición de Software

Para comenzar, es crucial establecer una definición clara de qué es el software, alejándonos de la concepción simplista de que "software es igual a código".

### Definición Completa
El software no es solamente un conjunto de programas o líneas de código. El software comprende el **set de programas junto con toda la documentación que lo acompaña y lo hace operativo**. Saber programar es una habilidad necesaria, pero no es suficiente para construir productos de software exitosos y sostenibles a nivel organizacional.

### El Software vs. La Manufactura Industrial
No hay manera válida de comparar la construcción de software con una línea de producción manufacturera (como fabricar botellas o celulares). Las diferencias son abismales:

1. **Unicidad:** Casi ningún producto de software es idéntico a otro. Aunque la idea o el dominio del negocio sean similares, los requerimientos específicos de los usuarios siempre varían.
2. **Imprevisibilidad:** A diferencia de una línea de ensamblaje (donde las mismas entradas bajo el mismo proceso dan exactamente el mismo resultado predecible), el software es un activo intangible y su desarrollo está sujeto a múltiples variables humanas y técnicas que impiden garantizar que "hacer lo mismo dará el mismo resultado".
3. **No se desgasta físicamente:** El software no se deteriora por fricción o desgaste de materiales a lo largo del tiempo. Sin embargo, sí sufre **obsolescencia**, ya que deja de tener vigencia cuando los requerimientos del negocio o del entorno tecnológico cambian.
4. **Leyes de la Física:** El software no está gobernado por las leyes de la física, lo que hace que la gestión de sus fallas y errores sea radicalmente distinta a la de un producto físico.

---

## 2. Hitos Históricos en la Ingeniería de Software

La historia del software es relativamente joven (el término se acuñó alrededor de 1968), pero ha estado plagada de lecciones dolorosas. Algunos hitos mencionados en clase:

* **1975 - "The Mythical Man-Month" (Frederick Brooks):** Un libro fundacional que expone los errores clásicos de la gestión tradicional. Su máxima más famosa dicta: *"Añadir personal a un proyecto de software que ya está retrasado, lo retrasará aún más"*. Brooks lo explica con la metáfora de que, si una mujer necesita 9 meses para tener un bebé, poner a 9 mujeres embarazadas no logrará producir un bebé en 1 mes.
* **Años 80s - Primeros Grandes Errores Críticos:** Comienzan a aparecer fallas de software con impacto en la vida humana, ya que el software comienza a gobernar sistemas críticos.
* **1986 - "No Silver Bullet" (Frederick Brooks):** Un artículo seminal que argumenta que "no hay bala de plata" en la ingeniería de software. No existe un único invento tecnológico (ni siquiera la orientación a objetos) que por sí solo pueda reducir drásticamente los costos o los tiempos de desarrollo debido a la *complejidad esencial* intrínseca del software.
* **Años 90s - La Revolución de Internet:** Cambió el paradigma de cómo se distribuye y consume el software.
* **Nacimiento de Modelos de Madurez y Agilidad:** Surgen modelos como CMM/CMMI enfocados en la calidad de los procesos, y en los años 2000 nace el **Manifiesto Ágil**, sentando las bases para enfoques más empíricos y adaptativos (Scrum, Kanban, Lean).

---

## 3. Problemas Clásicos en el Desarrollo de Software

Históricamente, los proyectos de software arrastran una "mochila pesada" de problemáticas comunes:
* **Costos y Tiempos excedidos:** Gastar el triple del presupuesto y tardar mucho más de lo planificado.
* **Insatisfacción del Cliente:** Entregar un producto que no cumple con las verdaderas necesidades o expectativas del usuario, muchas veces por fallas en la comprensión de los requerimientos.
* **Falta de Escalabilidad y Mantenibilidad:** Construir a partir de prototipos "atados con alambre" que luego son imposibles de escalar.
* **Mala Calidad:** Creencia errónea de que la calidad se logra simplemente haciendo mucho *testing* al final, en lugar de incorporarla en todo el proceso.

### ¿Por qué nos va bien cuando nos va bien?
Cuando los proyectos son exitosos, suelen compartir factores clave, muchos de los cuales son la base de los frameworks ágiles actuales:
1. **Requerimientos Claros.**
2. **Involucramiento activo del usuario.**
3. Planificación y expectativas realistas.
4. Retroalimentación constante e iterativa.
5. Equipos con habilidades y competencias adecuadas.

---

## 4. Conceptos Fundamentales: Ciclo de Vida, Proceso y Proyecto

Es fundamental entender la relación y diferencia entre estos tres elementos:

### A. Ciclo de Vida (La Abstracción)
Es un modelo abstracto que define las **fases** por las que debe pasar el desarrollo de un producto y el **orden** de dichas fases.
* *Ejemplos:* Secuencial (Cascada), Iterativo e Incremental, Espiral, Modelo en V.
* *Nota:* No prescribe *quién* hace qué, ni *qué herramientas* se usan. Solo define la estructura temporal de las fases.

### B. Proceso de Software (La Implementación)
Es la implementación práctica de un ciclo de vida. Un proceso es un conjunto estructurado de actividades, métodos, prácticas y transformaciones que utiliza entradas (requerimientos, personas, herramientas, recursos) para producir un software. El proceso te dice **cómo hacerlo, quién lo hace y con qué herramientas**.

### C. Relación de Conceptos (En un Tweet)
> "Para construir un **producto** se utiliza un **proceso**, y ese proceso está dirigido/estructurado por un **ciclo de vida**."

---

## 5. Procesos Definidos vs. Procesos Empíricos

El corazón de los enfoques modernos de desarrollo radica en entender la diferencia entre estas dos filosofías:

### Procesos Definidos (Enfoque Tradicional/Predictivo)
* Están basados en el modelo industrial/fordista de producción.
* **Premisa:** Si se tienen las mismas entradas y se aplican las mismas transformaciones estructuradas bajo un entorno controlado, se obtendrá siempre la misma salida predecible.
* **Realidad en Software:** Esta visión es considerada ingenua para la complejidad del software. El desarrollo de software está plagado de variables incontrolables, requerimientos cambiantes y factores humanos impredecibles.
* *Ejemplo Clásico:* Proceso Unificado (RUP) u otros métodos altamente estructurados y secuenciales.

### Procesos Empíricos (Enfoque Ágil/Adaptativo)
* Se basan en la corriente filosófica del **empirismo**, que centra su foco en la **experiencia** y el **aprendizaje**.
* **Premisa:** Asumen que se trabaja en un entorno *complejo* donde las variables no pueden ser controladas ni definidas en su totalidad a priori.
* **Mejora del Proceso:** En un proceso definido, se mejora optimizando pasos mecánicos. En un proceso empírico, la mejora se centra en las **personas** y su capacidad de capitalizar la experiencia a través de la retroalimentación.
* **El Ciclo Empírico:**
  1. Se plantea una *hipótesis*.
  2. Se construye un incremento.
  3. Se *inspecciona* el resultado (mediciones y retrospectivas).
  4. Se *adapta* el proceso o el producto basándose en la nueva información ganada.
* **Implementación:** Los procesos empíricos (como Scrum) suelen apoyarse casi exclusivamente en ciclos de vida **Iterativos e Incrementales**.

### Diferencia entre Recursivo e Iterativo/Incremental
* **Iterativo/Incremental:** Sirve cuando no hay una visión detallada a priori. Se construye una porción (incremento), se evalúa con el cliente (feedback) y se suma otro incremento al producto base en la siguiente iteración.
* **Recursivo:** Generalmente asociado a la mitigación de problemas profundos. Se toma un riesgo o característica en particular, se hace una iteración para entenderlo superficialmente, y en las siguientes iteraciones se indaga de forma recursiva cada vez más profundo en ese mismo problema para solucionarlo por completo.

---

## 6. Estructura de la Cátedra y Evaluación (Nota Administrativa)

* **Tres Ramas de la Ingeniería de Software en la materia:**
  1. *Disciplinas Técnicas:* Solo se abordará en profundidad el **Testing** (no se verá diseño ni arquitectura, ya que se asumen sabidos de materias previas).
  2. *Disciplinas de Gestión:* Planificación de proyectos, marcos ágiles (Scrum, Kanban, Nexus), y gestión empírica vs. definida.
  3. *Disciplinas de Soporte (Paraguas):* Aseguramiento de Calidad (QA), Gestión de Configuración y Métricas.
