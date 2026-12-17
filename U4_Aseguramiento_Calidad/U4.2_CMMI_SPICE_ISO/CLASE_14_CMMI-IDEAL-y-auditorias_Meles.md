# Transcripción y Apuntes de Clase: CMMI, Modelo IDEAL y Auditorías
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Meles  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 14_CMMI-ideal-y-auditorías_Meles.md  

---

## 1. El Contexto de la Ingeniería de Software y sus Dimensiones

En el contexto de cualquier organización, empresa o área dedicada al desarrollo de software, existen tres dimensiones fundamentales sobre las cuales se mueve la disciplina:

1. **El Proyecto:** Es la unidad de gestión. Reúne a un conjunto de personas con un conjunto de recursos asociados para alcanzar un objetivo específico.
2. **El Producto:** Es el resultado directo de la gestión del proyecto. En nuestro campo de interés, se trata de un producto de software que se va generando de manera iterativa e incremental a través de sucesivos proyectos a lo largo de su ciclo de vida.
3. **El Proceso:** Son los mecanismos, pasos y metodologías que utilizan los proyectos para construir el producto. 

### Tipos de Control de Procesos
Dependiendo de las características, la filosofía y el enfoque de trabajo de la organización, los procesos pueden basarse en dos tipos de controles:
* **Procesos Definidos (Controles de proceso definidos):** Estructuras donde las actividades están totalmente parametrizadas y planificadas de antemano.
* **Procesos Empíricos (Controles empíricos):** Enfoques basados en la experiencia, la adaptación constante y la retroalimentación continua (característicos de marcos ágiles).

La motivación central en estos tres ámbitos (Producto, Proyecto y Proceso) es la necesidad de implementar una **mejora continua**. Se busca hacer las cosas de la mejor manera posible para asegurar que, si se mejora el proceso, la calidad del producto resultante aumente de manera directa. Todos los modelos de mejora comparten la filosofía de que *la calidad del producto depende críticamente de la calidad del proceso utilizado para construirlo*.

---

## 2. Modelos de Mejora de Procesos

Los modelos de mejora son esquemas, plantillas o recomendaciones de trabajo diseñados específicamente para guiar y estructurar un **proyecto de mejora de procesos** dentro de una organización. Su propósito es analizar el proceso actual de la empresa y armar un proyecto cuyo resultado final sea un proceso mejorado y optimizado.

Entre los modelos de mejora más destacados se encuentran:
* **SPICE:** Proveniente de la línea de las normas ISO, formalmente conocido como **ISO/IEC 15504**.
* **Modelo IDEAL:** Desarrollado originalmente por el **SEI (Software Engineering Institute)** de la Universidad Carnegie Mellon. Es el modelo en el que se profundiza en esta cátedra.

---

## 3. El Modelo IDEAL (SEI)

El modelo IDEAL proporciona el contexto metodológico para ejecutar ciclos de mejora continua. Su nombre es un acrónimo de sus cinco etapas fundamentales:

```
 I (Initiating)  -> Inicio del proyecto de mejora y esponsoreo.
 D (Diagnosing)  -> Diagnóstico de la situación actual y Gap Analysis.
 E (Establishing)-> Establecimiento de planes de acción y objetivos.
 A (Acting)      -> Actuación: definición de procesos y proyectos piloto.
 L (Learning)    -> Aprendizaje e institucionalización de las mejoras.
```

### Detalle de las Fases del Modelo IDEAL

1. **Inicio (Initiating):** Consiste en sentar las bases del esfuerzo de mejora. Aquí es crítico obtener el **esponsoreo (apoyo político y financiero)** en los niveles más altos de la organización. Los proyectos de mejora nunca se perciben como urgentes frente a los proyectos comerciales con clientes. Si no existe un aval fuerte que garantice que el equipo le dedique tiempo real, el proyecto estará condenado al fracaso.
2. **Diagnóstico (Diagnosing):** Se analiza dónde está parada la organización. Se identifican tanto las fortalezas (qué se hace bien) como las debilidades (qué duele). Se realiza un **Análisis de Brecha (Gap Analysis)** para contrastar el estado actual con el objetivo deseado (por ejemplo, alcanzar los requisitos de CMMI Nivel 2).
3. **Establecimiento (Establishing):** Se diseñan y aprueban los planes de acción específicos para subsanar las brechas detectadas.
4. **Actuación (Acting):** Se procede a la definición formal del proceso. Se escriben los roles, las actividades y las reglas que regularán el trabajo. El modelo IDEAL es **descriptivo, no prescriptivo**: le dice a la organización *qué* debe lograr, pero la empresa es libre de elegir *cómo* (herramientas, uso de Historias de Usuario, integración continua, Scrum, etc.). 
   * **Proyectos Piloto:** El proceso definido no se despliega inmediatamente en toda la organización. Primero se pone a prueba en uno o dos proyectos piloto para realizar una supervisión fina y corregir desajustes.
5. **Aprendizaje (Learning):** Una vez que los pilotos son exitosos, el nuevo proceso se **institucionaliza** para toda la organización. Se recopila información, métricas y lecciones aprendidas para evaluar si se requiere iniciar una nueva vuelta del ciclo (mejora continua).

---

## 4. Modelos de Calidad y la Evolución de CMMI

Mientras que los modelos de mejora (como IDEAL) dictan los pasos para llevar a cabo el proyecto de cambio, los **modelos de calidad** sirven como el marco de referencia o la norma contra la cual se miden los procesos para verificar si cumplen con ciertos estándares de la industria (ej. CMMI, ISO 9001).

### Historia y Evolución de CMMI
* **Orígenes (1992-1993):** Nace como **CMM Software**, desarrollado por el SEI de la Universidad Carnegie Mellon a petición del Departamento de Defensa de los EE. UU. El gobierno estaba frustrado por los constantes fracasos en los proyectos de defensa debido a deficiencias en el desarrollo de software. El SEI investigó empíricamente a empresas exitosas y fallidas para compilar un modelo de mejores prácticas de ingeniería.
* **Diversificación y Confluencia:** Con el éxito de CMM Software, surgieron variantes como *People CMM* (gestión de talento), *CMM para Ingeniería de Sistemas*, y *CMM para Adquisición (CMM-ACQ)*. Debido a la complejidad de aplicar múltiples modelos, se integraron en el **CMMI (Capability Maturity Model Integration)**.
* **Transición Actual (CMMI 2.0):** Recientemente entró en vigencia la versión CMMI 2.0. El instituto fue adquirido por **ISACA** (los mismos dueños del estándar de auditoría COBIT). Con este cambio de dueños, el modelo acentuó su perfil comercial: la documentación técnica, que antes era gratuita bajo el ala universitaria, ahora tiene un costo comercial significativo (por ejemplo, el PDF de la versión 2.0 cuesta aproximadamente $160 USD, y las licencias de navegación web son aún más costosas). Las evaluaciones formales siguen siendo el principal negocio del organismo.

---

## 5. Representaciones de CMMI: Por Etapas vs. Continua

CMMI ofrece dos estructuras o enfoques organizativos para abordar la calidad, denominados "representaciones":

### A. Representación Continua (Enfoque por Capacidad)
* Se enfoca en mejorar **Áreas de Proceso (AP)** individuales de manera independiente. El modelo cuenta con 22 Áreas de Proceso.
* La organización elige qué procesos específicos desea optimizar según sus necesidades de negocio (por ejemplo, mejorar la Gestión de Requerimientos pero dejar Configuración en un nivel básico).
* Mide el **Nivel de Capacidad** de cada proceso de manera particular, en una escala de 6 niveles (del Nivel 0 al Nivel 5). El Nivel 0 indica que el proceso ni siquiera se ejecuta.

### B. Representación por Etapas (Enfoque por Madurez)
Es la representación históricamente más elegida y en la cual hace foco esta cátedra. Divide a las organizaciones en escalones fijos de madurez:

* **Nivel 1 - Inicial (Inmaduro):** Organizaciones caracterizadas por la falta de visibilidad sobre sus procesos. No se sabe con certeza cuándo terminarán los proyectos, cuánto costarán ni qué calidad tendrán. Se trabaja bajo un esquema de "apagar incendios", gestionando crisis de forma reactiva. Dependen fuertemente de **Héroes individuales** (personas que se cargan el proyecto al hombro sacrificando fines de semana) para alcanzar el éxito, en lugar de apoyarse en una capacidad instalada de la organización.
* **Nivel 2 - Administrado (Managed):** Los proyectos de la organización aseguran que los procesos se planifican, ejecutan, miden y controlan.
* **Nivel 3 - Definido (Defined):** Los procesos están estandarizados a nivel organizacional y cubren las disciplinas de ingeniería.
* **Nivel 4 - Administrado Cuantitativamente:** Se introduce el control estadístico de los procesos y la medición avanzada.
* **Nivel 5 - En Optimización:** Foco absoluto en la mejora tecnológica e innovación continua de procesos a partir de causas comunes de variación.

*Nota importante:* Los niveles de madurez son **acumulativos**. Una empresa no puede certificar Nivel 5 sin cumplir rigurosamente con todas las áreas de proceso de los niveles 2, 3 y 4. Si durante una auditoría formal un solo objetivo de un área de proceso de nivel 2 no se cumple, el área se cae, el nivel se cae, y la organización vuelve automáticamente a Nivel 1.

*Concepto de Organización:* Al evaluar la madurez, la "organización" se refiere estrictamente al alcance (*scope*) definido para el proceso evaluado (por ejemplo, una gerencia o un área de desarrollo específica), y no necesariamente a la empresa entera.

---

## 6. Estructura de Áreas de Proceso en CMMI (Versión 1.3)

Las 22 Áreas de Proceso se distribuyen en los niveles de madurez de la representación por etapas de la siguiente forma:

| Nivel de Madurez | Áreas de Proceso (AP) | Enfoque Principal |
| :--- | :--- | :--- |
| **Nivel 5: Optimización** | • Innovación y Despliegue Organizacional (OID)<br>• Análisis de Causa y Resolución (CAR) | Mejora Continua Avanzada |
| **Nivel 4: Gestión Cuantitativa** | • Rendimiento de Procesos Organizacionales (OPP)<br>• Gestión de Proyectos Cuantitativa (QPM) | Control Estadístico |
| **Nivel 3: Definido** | • Desarrollo de Requerimientos (RD)<br>• Solución Técnica (TS - Diseño/Arquitectura)<br>• Integración del Producto (PI)<br>• Verificación (VER)<br>• Validación (VAL)<br>• Enfoque en Procesos Organizacionales (OPF)<br>• Definición de Procesos Organizacionales (OPD)<br>• Entrenamiento Organizacional (OT)<br>• Gestión Integrada de Proyectos (IPM)<br>• Gestión de Riesgos (RSKM)<br>• Análisis de Decisiones y Resolución (DAR) | **Ingeniería de Producto** y Procesos Estandarizados |
| **Nivel 2: Administrado** | • Gestión de Requerimientos (REQM)<br>• Planificación de Proyectos (PP)<br>• Monitoreo y Control de Proyectos (PMC)<br>• Aseguramiento de la Calidad de Procesos y Productos (PPQA)<br>• Gestión de la Configuración (CM)<br>• Medición y Análisis (MA)<br>• Gestión de Acuerdos con Proveedores (SAM - *Opcional*) | **Gestión de Proyectos** y Soporte |

### El Foco de Ingeniería y Calidad de Software: CMMI Nivel 2
El programa de nuestra materia se alinea directamente con las disciplinas de gestión y soporte del Nivel 2 de CMMI. 
* **Gestión de Requerimientos en Nivel 2 vs. Nivel 3:** En el Nivel 2 no se evalúa cómo se hace el desarrollo o la elicitación de requerimientos (eso pertenece al Nivel 3). El Nivel 2 exige que los requerimientos estén identificados, controlados, que mantengan trazabilidad y que sean consistentes a lo largo del ciclo de vida del proyecto.
* **Gestión de Acuerdos con Proveedores (SAM):** Es la única área opcional del Nivel 2. Si la empresa no subcontrata software ni delega componentes a terceros, esta área queda fuera del alcance de la evaluación. Si subcontrata, debe regular contractualmente cómo el proveedor gestionará sus propios requisitos, planes, calidad y configuración.

---

## 7. Compatibilidad entre CMMI y Metodologías Ágiles (Scrum)

Existe una discusión recurrente sobre si CMMI y la Agilidad se contraponen. La realidad demuestra que **son perfectamente compatibles**, siempre y cuando ambas filosofías cedan terreno y el auditor posea flexibilidad y entendimiento del negocio. Un ejemplo de esto fue la acreditación de la empresa *McAfee* en Córdoba (en la cual participó la cátedra como parte del equipo evaluador), donde alcanzaron el Nivel 2 utilizando un framework de Scrum combinado con prácticas rigurosas de ingeniería.

### Puntos de Acuerdo y Fricción

* **El "Qué" vs. el "Cómo":** CMMI define objetivos descriptivos (el *qué*), por lo que una empresa puede adoptar Historias de Usuario, Sprints y Daily Meetings para alcanzar esos objetivos.
* **Trazabilidad de Requerimientos:** Scrum propone un *Product Backlog* dinámico que muta constantemente, pero CMMI exige control y fotos del estado de los requerimientos en el tiempo. La solución ágil compatible es implementar mecanismos formales de trazabilidad que registren dónde se diseñó, programó y probó cada Historia de Usuario, guardando históricos del Backlog.
* **Auditoría de Procesos (PPQA):** El área de SQA en CMMI exige revisiones objetivas e independientes (auditorías externas al equipo de proyecto) para verificar la adherencia al proceso. Esto choca con la cultura ágil extrema, que establece que el equipo es autosuficiente, se auto-regula internamente (retrospectivas) y rechaza controles externos. Para certificar, la agilidad debe aceptar la intervención de SQA, y CMMI puede ceder en no auditar minuciosamente rituales diarios como las *Dailies*, concentrándose en artefactos de valor.
* **Fricción en Niveles Altos (Nivel 4 y 5):** El maridaje en los niveles cuantitativos es más complejo. La filosofía ágil sostiene que las métricas (como los *story points* o la velocidad) pertenecen exclusivamente a la dinámica interna de cada equipo y no son extrapolables ni comparables. En cambio, el Nivel 4 de CMMI exige recolectar datos de múltiples proyectos para establecer modelos estadísticos de rendimiento organizacional.

---

## 8. Auditorías de Software

Una auditoría es una **revisión objetiva e independiente** cuyo fin es contrastar las prácticas reales contra los estándares o procesos comprometidos. En el marco del desarrollo de software, distinguimos tres tipos de auditorías:

1. **Auditoría de Configuración Funcional (FCA):** Verifica que el producto de software cumpla operativamente con los requisitos funcionales especificados (Verificación y Validación de producto).
2. **Auditoría de Configuración Física (PCA):** Verifica que los elementos de configuración estén completos y correctamente guardados en sus repositorios según los planes de gestión de configuración.
3. **Auditoría de Proyecto:** Es la encargada de verificar la **adherencia al proceso**. Revisa minuciosamente si el equipo ejecutó las tareas utilizando el proceso al que se comprometió formalmente al inicio del proyecto (ej. si el equipo declaró en su Wiki que haría retrospectivas o planes de calidad, el auditor exigirá evidencias de que efectivamente ocurrieron).

---

## 9. Roles e Instrumentos en el Proceso de Auditoría

### Roles Involucrados
* **Auditado:** Miembros del equipo de desarrollo. Generalmente el Líder de Proyecto es el auditado base, aunque también pueden ser entrevistados los arquitectos o analistas.
* **Auditor:** Persona (o equipo) con un rol objetivo e independiente. Debe ser ajeno al proyecto bajo revisión. Usualmente pertenecen al grupo interno de **SQA (Software Quality Assurance)** de la empresa.
* **Gerente de SQA:** Responsable de administrar el cuerpo de auditores, confeccionar el plan general de auditorías de la empresa, gestionar los costos y mediar como árbitro si surge un conflicto o discrepancia de criterios entre el auditor y el auditado.

### El Proceso de Auditoría (Flujo de Trabajo)
Las auditorías **nunca son una sorpresa**; se planifican de común acuerdo. El flujo es el siguiente:

```
[Planificación y Preparación] 
         │
         ▼
[Ejecución (Entrevistas y Pedido de Documentación)] 
         │
         ▼
[Análisis de Datos y Confección del Reporte] 
         │
         ▼
[Revisión y Discusión del Reporte con el Auditado] 
         │
         ▼
[Reporte Final] ──► (Si hay desviaciones) ──► [Seguimiento y Cierre]
```

* **Evidencia Objetiva vs. Evidencia Subjetiva:** Durante la ejecución, el auditor balancea lo que la gente dice que hace en las entrevistas (evidencia subjetiva) con lo que realmente puede demostrar en los repositorios en modo lectura, como los planes de calidad o registros del sistema (evidencia objetiva). ambas deben coincidir.
* **Checklists (Listas de Verificación):** Son los instrumentos estándar que guían al auditor. Contienen preguntas tipo de lo mínimo que se debe validar en áreas como Planificación o Requerimientos. Funcionan como una guía base, pero no limitan al auditor a realizar repreguntas adicionales si el escenario lo amerita.

---

## 10. Resultados y Métricas de una Auditoría

Al finalizar el análisis, los hallazgos documentados en el reporte final se clasifican bajo tres categorías de resultados:

1. **Buenas Prácticas:** Se identifican cuando el equipo de proyecto realiza una actividad superadora que excede el mínimo requerido por el proceso estándar (por ejemplo, diseñar una herramienta innovadora y sumamente accesible para que todo el equipo actualice los planes). *Nota de consultoría:* Siempre se recomienda abrir las reuniones de cierre exponiendo las buenas prácticas para mejorar la predisposición del equipo ante los hallazgos críticos.
2. **Desviaciones:** Cualquier actividad obligatoria del proceso que no se realizó, o que se ejecutó de forma diferente a la prescrita. Se subdividen en:
   * *No adecuado:* La práctica está directamente mal ejecutada o ausente.
   * *Necesita mejora:* La práctica se realiza pero de forma parcial o deficiente.
3. **Observaciones:** Son situaciones advertidas por el auditor que no constituyen un incumplimiento directo del proceso actual, pero conllevan un riesgo implícito que podría desatar problemas a futuro. 
   * *Ejemplo anecdótico:* Si un proyecto tiene un método de estimación documentado que consiste en "tirar tres dados sobre la mesa, sumarlos y sacar un promedio de horas", formalmente cumplen con tener un método estructurado y documentado (no hay desviación), pero el auditor asentará una *Observación* advirtiendo sobre el altísimo riesgo técnico de efectividad y sugiriendo adoptar un método profesional.

### Cierre Económico de la Mejora
Hacer las cosas bien desde el inicio siempre resulta más económico que hacerlas mal. En la industria del software, cerca del **50% del costo total de un proyecto se diluye en retrabajo** (volver a programar y corregir fallas). Los esfuerzos organizacionales y culturales dirigidos a mejorar el proceso se financian directamente con la reducción sistemática de este porcentaje de retrabajo. Dado que los resultados de estos modelos se perciben a mediano y largo plazo, el verdadero desafío radica en la constancia y el compromiso cultural de la organización para no abandonar el proceso antes de ver los beneficios madurar.
