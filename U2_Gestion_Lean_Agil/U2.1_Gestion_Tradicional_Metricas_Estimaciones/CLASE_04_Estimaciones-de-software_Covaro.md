# Transcripción y Apuntes de Clase: Estimaciones de Software
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 04_Estimaciones-de-software_Covaro.md  

---

## 1. El Concepto de Estimación y la Incertidumbre

El concepto clave detrás de la estimación es la **predicción**. Estimar no es asignar un valor al azar ni un compromiso absoluto; es un proceso analítico que busca predecir el comportamiento del proyecto frente a un panorama de alta incertidumbre.

* **Incertidumbre Inicial (El Cono de la Incertidumbre):** Al inicio del proyecto, cuando la información sobre los requerimientos y el entorno es vaga, el nivel de incertidumbre es altísimo. A medida que el proyecto avanza y se gana conocimiento, la incertidumbre disminuye y las estimaciones se vuelven más certeras.
* **Estimación vs. Planificación:** * La *Estimación* es el cálculo analítico y objetivo de cuánto tiempo o esfuerzo tomará una tarea.
  * La *Planificación* toma como **entrada** a la estimación, pero le suma restricciones del negocio (ej. "el mercado exige salir en octubre sí o sí"). 
  * **Regla de Oro:** La estimación no es el plan y no es un compromiso inamovible. Es una entrada para armar el plan.

### ¿Por qué fallan las estimaciones?
Las estimaciones suelen ser una gran fuente de frustración en los proyectos porque fallan constantemente debido a:
* Entornos caóticos o falta de claridad en los requerimientos.
* Desconocimiento de las capacidades reales de la empresa y del equipo de trabajo.
* Fallas en la técnica de estimación.
* El "Exceso de Optimismo": Los desarrolladores tienden a asumir escenarios ideales sin contemplar tiempos de investigación técnica (spikes), fallas de entorno o reuniones institucionales.

---

## 2. Lo que se debe estimar (Métricas Básicas)

El orden lógico de la estimación tradicional de un proyecto de software es el siguiente:

1. **Tamaño:** Es lo primero que se estima. Se mide la magnitud del software a construir "contando" entidades (ej. cantidad de Casos de Uso, Features, Historias de Usuario, Puntos de Función).
2. **Esfuerzo:** A partir del tamaño se calcula el esfuerzo. Se mide en **horas lineales** de trabajo de personas. (Ej. "Nos va a llevar 1000 horas hombre").
3. **Calendario (Tiempo):** Es la distribución de esas horas lineales en un almanaque real, contemplando paralelismo, feriados y vacaciones. (Ej. "Las 1000 horas lineales, con 2 recursos en paralelo, nos tomarán 3 meses calendario").
4. **Costo:** El cálculo final del presupuesto financiero basado en los recursos asignados.

---

## 3. Métodos y Técnicas de Estimación Tradicionales

Se recomienda siempre usar **más de una técnica**. Si dos métodos distintos arrojan valores radicalmente diferentes, es un indicador (warning) de que hay un problema de comprensión en el requerimiento.

### A. Métodos basados en Datos Históricos
* Consiste en recolectar métricas (no estimaciones pasadas, sino métricas de tiempo y esfuerzo **real** consumido) de proyectos anteriores similares y extrapolar los resultados al nuevo proyecto.
* **Dificultad:** Requiere que la empresa tenga procesos maduros, registre métricas consistentes a lo largo del tiempo, y que el proyecto anterior sea de un dominio tecnológico análogo.

### B. Juicio de Expertos Puro
* Se basa en la intuición y experiencia de uno o más expertos de la organización.
* **Riesgo:** Alta dependencia (factor "bus") de esa persona. Si el experto se va o si estima sobre un área técnica que no domina operativamente, la estimación fallará.

### C. Método de 3 Puntos (Optimista, Pesimista, Habitual)
* Busca mitigar la subjetividad del juicio puro aplicando una fórmula. Se estiman tres escenarios para una tarea:
  * **Habitual (M):** El tiempo más probable.
  * **Optimista (O):** El mejor caso.
  * **Pesimista (P):** El peor escenario.
* **Fórmula (PERT):** `(O + 4M + P) / 6`
* *Nota:* Es útil como aproximación inicial, pero la profesora advierte que "clavar la fórmula mágicamente en todas las tareas" no arrojará resultados confiables sin la revisión crítica de la experiencia.

### D. Wideband Delphi
* Método grupal que busca el consenso. 
* Se reúnen varios expertos. Estiman la tarea **"solos pero juntos"** (de forma individual y secreta). Luego se muestran los resultados; quienes estimaron los extremos (el valor más alto y el más bajo) argumentan su razonamiento. Se discute y se repite la ronda hasta que todos convergen en una **estimación única consensuada**.

---

## 4. Estimaciones en Ambientes Ágiles

En los frameworks ágiles (como Scrum), la forma de estimar cambia radicalmente, apoyándose en la técnica de **Story Points**.

### Story Points (Puntos de Historia)
Es la unidad de medida ágil por excelencia. A diferencia de las horas lineales, un Story Point mete en una misma "bolsa" tres dimensiones de un requerimiento (User Story):
1. **Esfuerzo** requerido.
2. **Complejidad** técnica.
3. **Incertidumbre / Riesgo.**

* **Son Medidas Relativas:** No se miden en términos absolutos (como las horas). Los Story Points **pertenecen exclusivamente al equipo que los define**. Un "5" de un equipo no equivale a un "5" de otro equipo. 
* **Técnica de Comparación:** Para arrancar, el equipo elige una historia "canónica" (de referencia) que todos comprenden a la perfección, le asignan un valor base (ej. "3"), y luego estiman el resto de la pila comparándolas contra la canónica ("¿Esta historia es el doble de compleja que la canónica? Entonces es un 5 u 8").

### Planning Poker
Es la materialización lúdica del método *Wideband Delphi* adaptada a metodologías ágiles.
* **Cartas con Serie de Fibonacci:** Los valores que se utilizan no son correlativos (1,2,3,4...), sino que siguen una variante de la serie de Fibonacci (1, 2, 3, 5, 8, 13, 20...). 
* **Crecimiento Exponencial:** Esto se hace a propósito para reflejar la incertidumbre de las tareas grandes. Es imposible distinguir con precisión entre una tarea de esfuerzo 20 o 21; pero sí entre una de 13 y una de 20. 
* **Dinámica:** El equipo discute la historia. A la cuenta de 3, todos tiran su carta. Si hay divergencias fuertes, los extremos justifican y se repite hasta lograr consenso.

### Límites de Estimación Ágil
* Historias con puntajes excesivamente altos (ej. 13 o 20) levantan una alerta. Un número tan alto indica que la historia es una **Épica**, tiene demasiada incertidumbre y fallará la regla "Small" (no entrará en un Sprint). Debe ser particionada en historias más pequeñas.
* **Valores especiales:** El "0" indica que no requiere esfuerzo, o bien el equipo no entendió nada y requiere un *Spike*. El "1/2" se usa para tareas extremadamente menores a la canónica más baja.

**Resumen Ágil:** La estimación ágil no persigue la precisión milimétrica burocrática, sino un dimensionamiento relativo lo suficientemente robusto para asegurar la cadencia iterativa, basándose fundamentalmente en el empirismo (hacer, aprender y ajustar).
