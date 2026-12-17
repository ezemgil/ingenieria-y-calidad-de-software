# Transcripción y Apuntes de Clase: Requerimientos Ágiles y Gestión de Producto (MVP)
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 05_Requerimientos-agiles-gestion-de-producto_Covaro.md  

---

## 1. Gestión de Producto vs. Gestión de Proyectos

A diferencia de la *Gestión de Proyectos* (cuyo foco está en la triple restricción de tiempo, costo y alcance para entregar un resultado temporal), la **Gestión de Producto** se enfoca en el propósito y la visión a largo plazo: **¿Para qué construimos software?**

* **Objetivos Clásicos:** Satisfacer clientes y generar rentabilidad económica.
* **Objetivos Trascendentales:** En productos como WhatsApp o Facebook, la visión es "cambiar el mundo", modificar hábitos de comunicación o alcanzar adopción masiva.

### La Pirámide de Maslow del Producto de Software
Al igual que las personas tienen necesidades básicas y de autorrealización, los productos de software también:
1. **Base (Lo Esperado):** Que sirva para su propósito, sea confiable y ofrezca una experiencia de usuario (UX) aceptable.
2. **Cúspide (La Diferencia):** Que sea conveniente, placentero y, en última instancia, **significativo** para la vida del usuario. La mayoría de los productos mueren en la base y nunca llegan a la cúspide.

---

## 2. El Problema del Desperdicio y la Metodología Lean Startup

Construir un producto que no le interesa a nadie, o con funcionalidades que los usuarios jamás utilizan, representa el mayor **desperdicio** de esfuerzo, recursos y dinero. 

Para evitar esto, surge la filosofía **Lean Startup** (propuesta por Eric Ries), cuyo objetivo central es maximizar el **aprendizaje validado** antes de invertir en desarrollo a gran escala.

### El Ciclo de Feedback (Construir -> Medir -> Aprender)
La metodología propone un bucle infinito y rápido:
1. **Idea / Hipótesis:** "Creo que el mercado necesita una solución para transferir archivos grandes de forma segura".
2. **Construir:** Se crea algo mínimo para poner a prueba esa idea.
3. **Experimentar (Medir):** Se lanza al mercado objetivo para observar el comportamiento real de los clientes.
4. **Aprender:** A partir del feedback (datos), se valida o se rechaza la hipótesis, y el ciclo vuelve a empezar.

### El Concepto de "Pivotar"
Si en la etapa de aprendizaje descubrimos que la hipótesis estaba equivocada (ej. hicimos un hotel para mascotas genérico, pero el mercado solo nos trae gatos), **pivotamos**. Pivotar es cambiar la dirección o el enfoque del producto basándonos en el aprendizaje validado, sin desechar todo lo aprendido.

---

## 3. Conceptos Clave de Productos "Mínimos"

En el intento de transitar el ciclo de feedback lo más rápido posible, surgen diferentes "artefactos mínimos". Es vital no confundirlos:

### A. MVP (Minimum Viable Product - Producto Mínimo Viable)
* **Objetivo:** **Validar una hipótesis y fomentar el aprendizaje.** No busca ganar dinero de inmediato.
* **Características:** Es lo mínimo que podemos crear para comprobar si el mercado quiere lo que estamos haciendo. No tiene por qué ser software funcional; puede ser más cercano a un **prototipo**.
* **El ejemplo de Dropbox:** El MVP original de Dropbox no fue el desarrollo complejo de sincronización y almacenamiento en la nube, sino un simple **video de 3 minutos** que demostraba cómo *funcionaría* el producto. Ese video fue suficiente para validar que el mercado estaba desesperado por esa solución, atrayendo a miles de beta-testers y justificando así la inversión en desarrollo.
* **Advertencia:** Lo "mínimo" no exime lo "viable". Si el MVP es un desastre inutilizable, el usuario lo rechazará y la hipótesis se validará incorrectamente como negativa.

### B. MVF (Minimum Viable Feature - Característica Mínima Viable)
* Es un "Mini-MVP". En lugar de validar todo un producto, se busca validar el atractivo y la viabilidad de **una funcionalidad específica** y aislada (una sola *feature*).

### C. MMF (Minimum Marketable Feature - Característica Mínima Comercializable)
* **Objetivo:** **Generar retorno (Marketing/Ventas).** A diferencia del MVP y MVF (que buscan validar hipótesis y aprender), la MMF busca ofrecer la porción de funcionalidad más pequeña posible que un cliente esté dispuesto a **comprar o adoptar**.

### D. MMR (Minimum Marketable Release - Release Mínimo Comercializable)
* Es la conjunción técnica para liberar el producto. 
* El **Release 1 (Primer Lanzamiento)** es esencialmente el lanzamiento de un MVP e incluirá, como mínimo, la MMF principal. Los sucesivos releases (Release 2, Release n...) irán sumando nuevas características comercializables a medida que el producto evoluciona.

---

## 4. El "Salto de Fe" y la Audacia Cero

Cuando se diseña un producto, siempre hay supuestos de altísimo riesgo que determinan si el negocio vivirá o morirá. Estos supuestos se denominan **Saltos de Fe**.

* **Dilema de la Audacia Cero:** Las empresas que ya tienen un pequeño nicho de clientes o ingresos a menudo tienen pánico de empezar un producto desde cero o testear algo disruptivo, por miedo a perder lo que ya tienen. Lean Startup empuja a enfrentar ese miedo: hay que atreverse a plantear la visión en grande y experimentar los saltos de fe rápidamente.

---

## 5. Roadmap: Cómo preparar un MVP

La secuencia lógica de actividades para la creación de un MVP:
1. **Identificar la Hipótesis / Nicho:** Detectar el problema a resolver.
2. **Investigar la Competencia:** Ver qué más existe en el mercado para ese nicho.
3. **Crear el MVP:** Diseñar el artefacto más barato y rápido que permita testear suposiciones y validar saltos de fe.
4. **Retroalimentación:** Validar si el MVP resuelve el problema correcto. Si no, pivotar.
5. **Definir Features Clave:** Si la validación es exitosa, focalizarse en las características principales para construir el Minimum Marketable Release (MMR).
