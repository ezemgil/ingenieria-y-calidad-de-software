# Transcripción y Apuntes de Clase: Componentes de un Proyecto de Software
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 02_Components-de-un-proyecto-de-software_Covaro.md  

---

## 1. Introducción a la Gestión Tradicional de Proyectos

La clase se centra en los componentes de un proyecto de software bajo el enfoque de la **Gestión Tradicional (procesos definidos)**. 
Comprender la gestión tradicional es fundamental por dos razones:
1. Sigue siendo un enfoque ampliamente utilizado en la industria en ciertos contextos (licitaciones, sistemas críticos, contratos cerrados).
2. Sirve como base y punto de comparación ineludible para entender cómo y por qué surgen luego los enfoques empíricos (como las metodologías ágiles).

---

## 2. La Triple Restricción de los Proyectos

El núcleo de la gestión de un proyecto tradicional es lograr el equilibrio en lo que se conoce como la **Triple Restricción**. Todo proyecto está limitado por tres variables interdependientes:

1. **Tiempo (Cronograma):** El plazo en el cual el proyecto debe ser entregado.
2. **Costo (Presupuesto/Recursos):** El dinero, los recursos humanos y técnicos asignados para completar el trabajo.
3. **Alcance:** La cantidad de trabajo requerido y las características/funcionalidades que debe tener el producto final.

### Dinámica de la Triple Restricción
* Estas variables operan en un sistema cerrado. **Si una variable cambia, invariablemente afecta a las demás.**
* *Ejemplo:* Si el cliente exige que el proyecto se entregue antes de tiempo (se reduce el Cronograma), el líder del proyecto deberá negociar aumentar el Presupuesto (para contratar más personas) o recortar el Alcance (entregar menos funcionalidades).
* El rol del Líder de Proyecto es entender **cuál de las tres variables es la más crítica para el negocio**. 
  * *Si la prioridad es el "Time to Market"*, el tiempo es inamovible y se negociará alcance o costo.
  * *Si es una licitación estatal con presupuesto fijo*, el costo es inamovible y se negociará alcance o tiempo.

---

## 3. Actores del Proyecto: El Líder y el Equipo

En la gestión tradicional, los roles están muy marcados:

* **El Líder de Proyecto (Project Manager):** Es la figura central. Se encarga de *todas* las actividades de gestión (planificación, control, seguimiento de la triple restricción, gestión de riesgos) y sirve de interfaz entre el equipo, la gerencia, el cliente y otros interesados (stakeholders). *Nota: En enfoques ágiles como Scrum, este rol desaparece o se diluye.*
* **El Equipo de Proyecto:** Es el grupo de personas que aporta los conocimientos técnicos y habilidades necesarias (arquitectos, programadores, analistas). Deben complementarse generando una sinergia (donde el trabajo conjunto supera la suma de las individualidades) para alcanzar un objetivo común. 

### Características del Objetivo del Proyecto
Todo proyecto debe tener un objetivo claro que sea:
* **Alcanzable.**
* **Medible.**

---

## 4. El Plan de Proyecto

La herramienta fundamental del Líder de Proyecto es el **Plan de Proyecto**. 
* **Metáfora del Viaje:** El plan de proyecto es como la hoja de ruta de un viaje. Se establecen los destinos (alcance), los recursos disponibles (presupuesto) y las fechas (cronograma) antes de salir.
* **Documento Vivo:** A pesar de que se confecciona al inicio (donde la incertidumbre es mayor), **el plan no es estático ni se guarda en un cajón**. A medida que el proyecto avanza (el viaje arranca), surgen imprevistos o se gana conocimiento, por lo que el plan debe actualizarse y corregirse constantemente.

### ¿Qué implica Planificar un Proyecto?
Las actividades de planificación son exclusivas de **gestión y soporte** (no incluyen programar o testear). Incluyen:
1. Definición del Alcance.
2. Definición del Ciclo de Vida.
3. Estimaciones.
4. Gestión de Riesgos.
5. Definición de Métricas.

---

## 5. Diferencia entre Alcance del Producto vs. Alcance del Proyecto

Es vital no confundir estos dos conceptos:

* **Alcance del Producto:** Son las características, funcionalidades y especificaciones técnicas que debe tener el software (ej. "el sistema debe permitir loguearse"). 
  * *Herramienta:* Se define en la Especificación de Requerimientos (ej. Casos de Uso, Historias de Usuario).
  * *Ciclo de Vida:* El producto sobrevive al proyecto; su ciclo de vida es largo e incluye años de mantenimiento (correctivo, adaptativo, evolutivo).
* **Alcance del Proyecto:** Es **todo el trabajo** (reuniones, capacitaciones, configuraciones de entorno, gestión, documentación) necesario para lograr entregar ese producto.
  * *Herramienta:* Se define en el Plan de Proyecto.
  * *Ciclo de Vida:* El proyecto es efímero; tiene un principio y un fin claramente delimitado. Cuando se entrega el software, el proyecto muere.

---

## 6. Selección del Ciclo de Vida

El plan de proyecto debe definir qué ciclo de vida se utilizará para construir el software.
* **Ciclo de Vida:** Define las *fases* y el *orden* de ejecución (ej. Secuencial/Cascada, Iterativo e Incremental, Espiral).
* **Aclaración clave sobre lo "Iterativo":** La profesora Covaro hace una distinción importantísima. Los ciclos iterativos e incrementales **no son exclusivos de metodologías ágiles**. Procesos definidos tradicionales como el *Proceso Unificado (RUP)* utilizan ciclos iterativos e incrementales.
  * *Diferencia:* En un proceso definido (RUP), en cada iteración **el alcance es fijo** y se estima el tiempo. En Agile (Scrum), **el tiempo (Sprint) es fijo** y el alcance se adapta a lo que se logra construir en ese tiempo.

---

## 7. Estimaciones de Software

Antes de empezar, el Líder de Proyecto debe predecir:
* **Tamaño:** Qué tan grande será el software.
* **Esfuerzo:** Cuántas horas-hombre/horas lineales de trabajo insumirá.
* **Calendario/Tiempo:** Cómo se traducen esas horas en meses reales (descontando feriados, analizando paralelismo y recursos disponibles).
* **Costo/Recursos:** Qué presupuesto monetario y humano se necesita.

La incertidumbre (el "Cono de la Incertidumbre") es altísima al principio, por lo que las estimaciones deben manejarse en rangos o probabilidades, y ajustarse continuamente.

---

## 8. Gestión de Riesgos

Un riesgo es un problema esperando a suceder. Si ocurre, compromete el éxito del proyecto (ej. que renuncie el arquitecto de software).
Dado que es imposible (y anti-económico) gestionar una lista infinita de riesgos, el Líder de Proyecto debe priorizarlos utilizando la fórmula de **Exposición al Riesgo**:

> **Exposición al Riesgo = Probabilidad de Ocurrencia × Impacto**

* **Probabilidad:** Qué tan factible es que ocurra.
* **Impacto:** Cuánto daño le hará al proyecto si ocurre.

Se seleccionan los *N* riesgos con mayor exposición y se diseñan estrategias para:
* Bajar la probabilidad (ej. subirle el sueldo al recurso crítico).
* Bajar el impacto (ej. obligar al recurso a documentar todo para que el conocimiento no se pierda).

---

## 9. Métricas de Software y Monitoreo

Las métricas son el termómetro del proyecto. Permiten comparar lo planificado contra lo real (Monitoreo y Control) para detectar desvíos temprano.

### Dominios de las Métricas
1. **Métricas de Producto:** Miden características del software entregable. *Ejemplo básico:* Tamaño (Líneas de código, Puntos de Función), cantidad de defectos por módulo.
2. **Métricas de Proyecto:** Miden el estado y progreso del proyecto en curso. *Ejemplo básico:* Tiempo Calendario (Planificado vs. Real), Esfuerzo consumido.
3. **Métricas de Proceso:** Miden el desempeño general de la organización a lo largo de varios proyectos, despersonalizando la métrica. *Ejemplo:* Porcentaje de proyectos de la empresa que se excedieron en presupuesto en los últimos 3 años. *(Nota: Toda métrica de proyecto puede ser convertida a métrica de proceso si se la analiza en agregado estadístico organizacional).*

### Premisas para usar Métricas
* Deben responder a una necesidad real: **"¿Para qué voy a usar esta métrica y qué decisión voy a tomar con ella?"**
* Deben ser baratas y fáciles de tomar (idealmente automatizadas). No tiene sentido gastar más horas midiendo que programando.

### La máxima de Frederick Brooks sobre el Control
> *"¿Cómo es que un proyecto se atrasa un año? Se atrasa un día a la vez."*

Esta máxima justifica el monitoreo constante. Si se detecta un desvío mínimo de un día y se toman acciones correctivas a tiempo, el proyecto se salva. Si el líder asume actitudes extremadamente optimistas y no monitorea, el desvío se acumula y el fracaso es inminente.
