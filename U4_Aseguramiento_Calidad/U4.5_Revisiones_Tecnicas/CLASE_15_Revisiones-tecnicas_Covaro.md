# Transcripción y Apuntes de Clase: Revisiones Técnicas
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 15_Revisiones-técnicas_Covaro.md  

---

## 1. Verificación Estática vs. Pruebas (Testing)

El concepto central de la clase es comparar las **revisiones técnicas (verificación estática)** con las **pruebas de software (testing)**. 

El principal problema de depender exclusivamente del testing es el **costo**. Cuesta mucho más dinero y esfuerzo descubrir una falla en etapas avanzadas (como testing o producción) que en etapas tempranas. 

### Conceptos Clave: Falla, Error y Defecto
* **Falla:** Es cualquier incorrección en un producto de trabajo. Es el término genérico.
* **Error:** Se le llama error a una falla cuando es resuelta (detectada y corregida) **en la misma etapa** en la que fue introducida (ej. un problema de código encontrado mientras se programa).
* **Defecto:** Se le llama defecto a una falla cuando logra pasar a una **etapa posterior** sin haber sido corregida (ej. un problema en la toma de requerimientos que recién se detecta en la etapa de pruebas).

### El Costo del Retrabajo
Si detecto una falla en la etapa de requerimientos, el costo de arreglo es mínimo (ej. costo = 1). 
Si ese mismo problema pasa desapercibido y se detecta en la etapa de pruebas, el costo es 10 veces mayor (costo = 10). 
Si el defecto llega al entorno de producción, el costo se dispara enormemente (costo = 100).
Esto ocurre por el **retrabajo**. Cada defecto encontrado tardíamente obliga a volver atrás en cascada: reescribir el requerimiento, modificar el diseño, alterar el código y volver a probar todo. Todo esto significa pérdida de tiempo y dinero.

### ¿Cómo detectamos fallas antes de programar?
Dado que no se puede ejecutar código (testing) en la etapa de requerimientos o diseño, utilizamos la **Verificación Estática**. Esto implica hacer **revisiones**. Por ejemplo:
* Revisar documentos SRS (Software Requirements Specification).
* Revisar cómo están redactados los requerimientos para asegurar que dicen lo que el cliente realmente espera.
* Revisar diagramas de casos de uso o de secuencia.

---

## 2. Diferencia entre Verificación y Validación

* **Verificación:** Responder a la pregunta *¿Estamos haciendo el producto correctamente?* (Asegurarse de cumplir los estándares, reglas de negocio y especificaciones). Las revisiones técnicas de código y requerimientos son verificación.
* **Validación:** Responder a la pregunta *¿Estamos haciendo el producto correcto?* (Asegurarse de que el software construido realmente satisface la necesidad del usuario). Esto se evalúa, por ejemplo, en las Pruebas de Aceptación de Usuario (UAT) o cuando se entrega un release al Product Owner en entornos ágiles.

---

## 3. Tipos de Revisiones Técnicas

Las revisiones se pueden catalogar en un espectro que va desde la total informalidad hasta la estricta formalidad.

### A. Walkthroughs (Revisiones Informales)
* Son el método **más informal**.
* Consiste en sentarse al lado de un compañero (revisión de pares) y revisar juntos un producto de trabajo (ej. un pedazo de código, un diagrama, un caso de uso).
* Van viendo si el producto cumple con los estándares o si hay formas de optimizarlo.
* **Desventaja:** Al ser informales, rara vez se registran los hallazgos de forma metódica, por lo que es casi imposible tomar métricas (como la densidad de defectos) para analizar la eficiencia del proceso.

### B. Inspecciones (Revisiones Formales)
* Son el proceso **más formal**.
* Involucran a varias personas con **roles definidos**, pasos estrictos y agendas planificadas.
* Permiten registrar todos los hallazgos formalmente, lo cual facilita tomar métricas, sacar estadísticas de eficiencia y medir la densidad de defectos sobre el tamaño del producto evaluado.

### C. Revisiones de Pares (Peer Reviews) / Pull Requests
* Es el término moderno para lo que antes se llamaba "revisiones cruzadas".
* Implica que alguien de mi mismo rol (un desarrollador a otro desarrollador, un tester a otro tester) revisa mi producto de trabajo.
* **Pull Requests (PR):** Es el ejemplo clásico de una revisión de pares semi-formal o formal (apoyada por herramientas). Cuando un programador quiere fusionar su código en la rama principal (`main`/`develop`), solicita un PR. Otro desarrollador entra, hace la revisión técnica, deja comentarios, se discuten, se corrigen y finalmente se aprueban antes de integrar el cambio.

### Aclaración sobre "Herramientas de Análisis de Código"
Herramientas automatizadas como SonarQube ayudan a verificar la calidad del código, detectando ciclos infinitos, malas prácticas o incumplimiento de estándares de nombrado (ej. Camel Case). **OJO:** Aunque aseguran la calidad de forma estática, **NO se consideran "revisiones técnicas"**, ya que el concepto de revisión técnica en esta materia implica un proceso realizado por seres humanos.

---

## 4. El Proceso de Inspección Formal

La inspección **NO busca solucionar errores ni evaluar a las personas**; su único objetivo es descubrir fallas de forma temprana.

### Diferencia entre Inspección y Auditoría
* **Inspección (Revisión de Pares):** La realiza un *par* (alguien del mismo equipo de proyecto). Su objetivo es verificar el producto.
* **Auditoría:** La realiza alguien con **absoluta objetividad**, lo que significa que el auditor debe ser externo al proyecto. Suelen verificar tanto el producto como la adherencia al proceso (cómo se hacen las cosas).

### Roles en una Inspección Formal
1. **Autor:** Es quien creó el producto de trabajo que se va a revisar.
2. **Moderador:** Quien organiza la reunión, coordina los tiempos, envía la agenda y los materiales previamente, y realiza el seguimiento posterior de las correcciones.
3. **Lector:** La persona que lee el documento paso a paso durante la reunión (todos los participantes deben tener su copia del producto a revisar).
4. **Anotador:** Se encarga de registrar formalmente todos los hallazgos detectados.
5. **Inspectores:** Todo el resto de las personas en la reunión, encargadas de examinar el producto y encontrar fallas.

### Pasos de la Inspección
1. **Planificación:** Se define la agenda y se envía el producto de trabajo a todos los involucrados.
2. **Reunión:** Se lee el documento, se revisa y se anotan los hallazgos. **No se discuten las soluciones en la reunión** (ej. si se encuentra un switch mal usado, se marca el hallazgo y se avanza; no se ponen a reescribir el código ahí mismo).
3. **Veredicto Provisional:** Al terminar, se decide si el producto se aprueba, se rechaza, o se aprueba "con observaciones" (hallazgos a corregir). 
4. **Corrección (Remoción del defecto):** El Autor se lleva el registro, trabaja por su cuenta y corrige los errores.
5. **Seguimiento:** El Moderador verifica que el Autor haya resuelto todos los defectos (o se convoca a una nueva inspección si hubo cambios drásticos). 

---

## 5. Cierre: Agilidad y Revisiones

A la pregunta de si en Scrum se hacen inspecciones formales, la respuesta es que procesos de inspección altamente burocráticos raramente aplican. Sin embargo, **sí existen revisiones técnicas**: los "Pull Requests" y las revisiones de código cruzadas ("Code Reviews") son la encarnación principal de la revisión técnica en ambientes ágiles, garantizando la verificación del producto de trabajo antes de que avance hacia las pruebas.
