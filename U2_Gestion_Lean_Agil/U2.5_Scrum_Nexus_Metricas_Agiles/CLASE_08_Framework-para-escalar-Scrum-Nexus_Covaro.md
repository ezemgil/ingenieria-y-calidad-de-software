# Transcripción y Apuntes de Clase: Framework para Escalar Scrum (Nexus)
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 08_Framework-para-escalar-Scrum_Covaro.md  

---

## 1. Repaso Breve de Scrum (Guía 2020)

Antes de escalar Scrum, es fundamental tener claros los cimientos del framework original para un solo equipo:
* **Valores:** Foco, Apertura, Coraje (Valor), Respeto y Compromiso. Estos guían todas las ceremonias y artefactos.
* **Roles (Responsabilidades):** * *Product Owner (PO):* Dueño del producto, tiene la visión, maneja las prioridades y mantiene sano el Product Backlog.
  * *Scrum Master:* Líder servicial, asegura que se entienda el framework y remueve impedimentos.
  * *Desarrolladores (Developers):* Equipo autónomo y auto-organizado (máximo 10 personas) que construye el producto. Incluye todos los perfiles necesarios (testers, analistas, programadores).
* **Eventos:** Sprint (Timebox fijo de 1 a 4 semanas donde no baja la calidad), Sprint Planning, Daily Scrum, Sprint Review y Sprint Retrospective. El *Refinamiento* es una actividad continua.
* **Artefactos y Compromisos:** Product Backlog (Objetivo del Producto), Sprint Backlog (Objetivo del Sprint) e Incremento (Definición de Terminado - DoD).

---

## 2. Introducción a Nexus (Escalado de Scrum)

Normalmente estudiamos Scrum aplicándolo a un solo equipo. Sin embargo, cuando el tamaño del producto y el tiempo de entrega exigen más desarrolladores, se necesitan múltiples equipos trabajando sobre el *mismo dominio o producto*. Esto genera problemas de **dependencias** e integración.

Para solucionar esto surge **Nexus**, un marco de trabajo que permite integrar y escalar Scrum para **múltiples equipos (generalmente entre 3 y 9 equipos)**.

> **Regla de Oro de Nexus:** Todos los equipos Scrum dentro de un Nexus deben trabajar **obligatoriamente sobre un único producto**. No sirve para gestionar un portfolio de múltiples productos distintos.

---

## 3. Roles en Nexus

La estructura de roles hereda la de Scrum, pero agrega un componente vital para gestionar la complejidad de múltiples equipos:

### El Equipo de Integración Nexus (Nexus Integration Team - NIT)
Es un rol/equipo nuevo y fundamental en el framework.
* **Objetivo:** Es el responsable de asegurar que en cada Sprint se produzca un **Incremento Integrado**. Resuelve las restricciones técnicas y no técnicas, problemas de arquitectura, infraestructura y dependencias cruzadas entre los distintos equipos.
* **Composición:** Está formado por el **Product Owner**, un **Scrum Master**, y **Miembros del Equipo de Integración (NIT Members)**.
* **Dinámica:** Los miembros del NIT a menudo también son desarrolladores dentro de los equipos Scrum individuales. Sin embargo, **su trabajo en el NIT tiene prioridad absoluta**. Si hay un problema de integración a nivel Nexus, el miembro debe dejar su trabajo individual para resolver el problema global.
* **Evolución:** La composición del NIT puede cambiar con el tiempo según las necesidades técnicas (ej. en ciertos Sprints puede requerirse más a un arquitecto, y en otros no).

---

## 4. Eventos en Nexus

Nexus añade una capa de eventos por encima de las ceremonias tradicionales de Scrum para asegurar la alineación de todos los equipos:

### A. Refinamiento de la Pila del Producto (Refinement)
* A diferencia de Scrum (donde es una actividad continua y no un evento formal), en Nexus el refinamiento **se formaliza como un evento**.
* **Objetivo:** Descomponer los elementos del Product Backlog en porciones muy finas ("rodajas finas") para **minimizar y transparentar las dependencias** entre los equipos. Continúa hasta que las historias son lo suficientemente independientes como para ser tomadas por un equipo individual sin causar conflictos.

### B. Planificación del Sprint Nexus (Nexus Sprint Planning)
* **Objetivo:** Coordinar las actividades de todos los equipos Scrum para el Sprint entrante.
* **Dinámica:** Representantes de cada equipo se reúnen. El Product Owner guía la selección de elementos basándose en el refinamiento previo. Se validan y ajustan las dependencias. Una vez que se entiende el panorama global, cada equipo Scrum realiza su propia planificación individual de forma paralela.

### C. Scrum Diario Nexus (Nexus Daily Scrum)
* No reemplaza a la Daily individual de cada equipo; es una reunión previa.
* **Objetivo:** Hacer foco en la **integración** y en las dependencias cruzadas ("¿Hubo algún problema de integración ayer?", "¿Qué dependencias nos están bloqueando hoy?").
* **Participantes:** Solo asisten los miembros del NIT o representantes de cada equipo, ya que sumar a todos los desarrolladores de todos los equipos al mismo tiempo (ej. 90 personas) sería inmanejable.

### D. Revisión del Sprint Nexus (Nexus Sprint Review)
* **Reemplaza a las Sprint Reviews individuales.** * Dado que todos los equipos trabajan en un mismo producto, se realiza **una única Review** donde se muestra a los *stakeholders* (interesados) el **único Incremento Integrado** construido por el esfuerzo combinado de todo el Nexus.
* A partir del feedback recibido, se ajusta el único Product Backlog.

### E. Retrospectiva del Sprint Nexus (Nexus Sprint Retrospective)
Tiene el objetivo de aplicar la mejora continua a nivel global. Se ejecuta en **3 pasos**:
1. **Retrospectiva Nexus (Parte 1):** Se reúnen los representantes del Nexus para identificar problemas globales que afectaron a múltiples equipos (ej. "¿Logramos integrar el software frecuentemente?", "¿Se generó deuda técnica?").
2. **Retrospectivas Individuales:** Cada equipo Scrum realiza su retrospectiva clásica abordando sus problemas internos, pero tomando como *input* adicional los problemas globales detectados en el Paso 1.
3. **Retrospectiva Nexus (Parte 2):** Los representantes vuelven a reunirse para consolidar las acciones de mejora y asegurar que el plan de acción se aplique en todo el Nexus para el siguiente Sprint. *(Nota: El plan de mejora no debe ser una queja infinita, sino enfocarse en 2 o 3 acciones críticas manejables).*

---

## 5. Artefactos en Nexus

### A. Pila del Producto (Product Backlog)
* Es **ÚNICO** para todo el Nexus. Hay un solo Product Owner que gestiona esta única lista, asegurando que el contenido sea claro, transparente y priorizado. Los elementos deben estar cortados lo más finamente posible para evitar interdependencias.

### B. Pila del Sprint Nexus (Nexus Sprint Backlog)
* Es el conjunto consolidado que muestra todo el trabajo que realizarán todos los equipos en el Sprint.
* Su propósito principal es **resaltar las dependencias** y el flujo de trabajo global a lo largo del Sprint. Se actualiza constantemente (al menos una vez al día).

### C. Incremento Integrado (Integrated Increment)
* Es la suma de todo el trabajo terminado por todos los equipos durante el Sprint. 
* Solo existe **un** incremento del producto. Para que se considere terminado y válido para ser presentado en la Nexus Sprint Review, **todo el código integrado de todos los equipos debe cumplir con una única Definición de Terminado (Definition of Done)** a nivel Nexus.
