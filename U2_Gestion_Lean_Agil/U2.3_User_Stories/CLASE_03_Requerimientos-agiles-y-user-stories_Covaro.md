# Transcripción y Apuntes de Clase: Requerimientos Ágiles y User Stories
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 03_Requerimientos-agiles-y-user-stories_Covaro.md  

---

## 1. El Contexto de los Requerimientos Ágiles

La gestión ágil de requerimientos nace como una respuesta directa a los **Principios del Manifiesto Ágil**. Mientras que los *valores* ágiles marcan la visión o el objetivo hacia donde se quiere ir, los *principios* son las reglas que materializan esa visión, y las *prácticas* (como las User Stories) son las herramientas concretas para ejecutarlos.

### Principios Ágiles que impactan en los Requerimientos:
1. **Aceptar que los requerimientos cambian:** El cambio no es un enemigo, es una realidad del desarrollo. La gestión ágil no reniega del cambio, sino que se estructura para aprovecharlo.
2. **Simplicidad (Maximizar el trabajo no realizado):** Se busca minimizar el desperdicio. Las estadísticas muestran que una enorme cantidad de funcionalidades desarrolladas en el software tradicional nunca se utilizan. La meta es desarrollar *solo* lo que entrega valor.
3. **Entrega de Valor al Cliente:** Es el eje rector para priorizar qué requerimientos se van a construir primero.
4. **Comunicación Cara a Cara:** Se considera el mecanismo más eficiente y efectivo para transmitir información, reemplazando las exhaustivas y burocráticas especificaciones de requerimientos en papel.

---

## 2. Diferencia en el "Triángulo de Hierro" (Tradicional vs. Ágil)

Es crucial entender cómo se diferencian las iteraciones en un proceso definido (ej. RUP) versus un framework ágil (ej. Scrum):

* **En Procesos Definidos (Ciclos Iterativos Tradicionales):** * Lo que queda **FIJO es el Alcance**.
  * Se eligen, por ejemplo, 5 Casos de Uso para la Iteración 1. Luego se estima *cuánto tiempo* llevará construirlos. La Iteración 1 puede durar 3 meses y la Iteración 2 puede durar 4 semanas.
* **En Frameworks Ágiles (Scrum):**
  * Lo que queda **FIJO es el Tiempo (Cadencia/Timebox)**.
  * El equipo define que entregará software funcionando cada 3 semanas (por ejemplo). El *Alcance es variable*; se toma la porción de requerimientos de mayor prioridad que el equipo sea capaz de terminar en esas 3 semanas exactas.

### El Product Backlog y la Priorización "Just in Time"
El *Product Backlog* (Pila del Producto) es la lista de requerimientos.
* Se prioriza por **Valor de Negocio**. Lo que aporta más valor va arriba.
* **Just in Time:** Solo se analizan y detallan los requerimientos que están en la cima de la pila (próximos a desarrollarse). Los que están en el fondo se mantienen como conceptos vagos (Épicas o Temas), ahorrando el desperdicio de especificarlos en detalle, ya que podrían cambiar o ser descartados antes de implementarse.

---

## 3. Historias de Usuario (User Stories)

La *User Story* es una técnica para gestionar requerimientos ágiles. Se llama así porque su objetivo principal es **fomentar una conversación** (contar una historia) entre el equipo y el cliente, en lugar de ser un contrato escrito inamovible.

### Las 3 "C" de una User Story
1. **Card (Tarjeta):** La parte visible y física/digital. Sirve como un "token" (recordatorio) para una futura conversación y como un ítem de planificación.
2. **Conversation (Conversación):** Es la parte **no visible pero la más importante**. Es el diálogo cara a cara donde se definen los verdaderos detalles de la implementación.
3. **Confirmation (Confirmación):** Son los criterios y pruebas de aceptación que determinan si la historia fue implementada correctamente.

### Estructura de la Tarjeta (Card)
Toda User Story debe escribirse siguiendo esta plantilla, orientada siempre al valor:
> **Como** [Nombre de Rol]  
> **Quiero** [Actividad / Funcionalidad del sistema]  
> **Para poder** [Valor de Negocio obtenido]  

*Ejemplo de Sistema GPS:*
> **Como** Conductor  
> **Quiero** buscar un destino a partir de una calle y altura  
> **Para poder** llegar al lugar deseado sin perderme.

### Criterios y Pruebas de Aceptación (Confirmation)
* **Criterios de Aceptación:** Son restricciones lógicas (ej. "La altura debe ser un número", "La búsqueda no debe demorar más de 30 segundos"). **NO** deben incluir detalles técnicos de implementación (ej. "usar base de datos SQL").
* **Pruebas de Aceptación (Dorso de la Tarjeta):** Pruebas concretas de datos de entrada desde la perspectiva del usuario (ej. "Probar calle existente con altura existente -> Pasa", "Probar calle inexistente -> Falla").

---

## 4. El Modelo INVEST y el "Definition of Ready"

Para que una User Story que estaba en la pila pueda entrar a una iteración (Sprint) para ser programada, debe cumplir con el **Definition of Ready** (Criterio de Listo), que generalmente se apoya en el acrónimo **INVEST**:

* **I (Independent - Independiente):** La historia debe poder moverse arriba o abajo en la pila sin afectar críticamente a otras historias.
* **N (Negotiable - Negociable):** Define el *qué*, no el *cómo*. Deja espacio para discutir la mejor solución técnica.
* **V (Valuable - Evaluable/Valiosa):** Tiene que aportar valor real y demostrable al negocio/cliente.
* **E (Estimable - Estimable):** El equipo debe tener la información suficiente para calcular cuánto esfuerzo requerirá construirla.
* **S (Small - Pequeña):** Debe ser lo suficientemente pequeña para poder terminarse por completo dentro de una sola iteración (Sprint).
* **T (Testable - Testeable):** Deben existir criterios claros para poder probarla y validarla.

*(Nota: También existe el "Definition of Done" (DoD), que es el checklist de calidad que debe cumplir la historia UNA VEZ PROGRAMADA para considerarse terminada y lista para mostrar al cliente).*

---

## 5. Jerarquía de Requerimientos Ágiles

A medida que bajamos en el nivel de detalle, los requerimientos cambian de nombre:
1. **User Story:** Nivel de detalle óptimo, cumple con INVEST, entra en un Sprint.
2. **Épica (Epic):** Es una User Story demasiado grande ("Large" o "Extra Large"). Falla en la letra "S" de INVEST porque no entra en un Sprint. Antes de desarrollarse, debe ser descompuesta (particionada) en varias User Stories más pequeñas.
3. **Tema (Theme):** Es un conjunto de historias o una idea a muy alto nivel (ej. "Módulo de Pagos"). Está al fondo de la pila sin detalle alguno.

---

## 6. Los "Spikes" (Historias de Investigación)

Un *Spike* es un tipo especial de historia de usuario creada específicamente para **eliminar la incertidumbre o mitigar un riesgo**.

Se utiliza cuando el equipo se enfrenta a una historia y **no puede estimarla** (falla la "E" de INVEST) porque no tiene los conocimientos técnicos o funcionales necesarios.
* **Spike Técnico:** Investigar cómo integrar una nueva tecnología (ej. "Investigar cómo usar la API de Google Maps").
* **Spike Funcional:** Construir un prototipo rápido para mostrarle al cliente y definir cómo debe verse una pantalla confusa.

*Regla de Oro:* El Spike es la **excepción**, no la regla. No se crea un Spike ante la menor duda; siempre hay incertidumbre intrínseca al estimar. Se usa solo cuando la ignorancia sobre el tema impide por completo planificar el trabajo. Generalmente, el Spike se ejecuta en una iteración, y la User Story real se programa en la iteración siguiente.
