# Múltiple opción: Requerimientos ágiles y User Stories (U2.3)

14 preguntas a partir de PPT_02 (autoridad de la cátedra), con apoyo de CLASE_03 (apunte), PPT_07 (DoR/DoD) y, donde se aclara, RES_Completo. Páginas = índice de página del PDF en `_texto/`.

Letras correctas: A 4 (4, 6, 9, 13) · B 3 (1, 8, 12) · C 4 (3, 5, 10, 14) · D 3 (2, 7, 11).

## Preguntas

**1. Un equipo recibe tarjetas muy bien redactadas, con rol, actividad y valor, y las implementa sin hablar nunca con el Product Owner. ¿Qué parte de la user story descuidó y por qué importa según el material?**
A) La confirmación, porque sin pruebas de aceptación la tarjeta no puede priorizarse en el Product Backlog.
B) La conversación, la parte no visible: lo que se habla importa más que lo que se escribe en la tarjeta.
C) La tarjeta, porque debería contener todos los detalles para evitar conversaciones posteriores.
D) El criterio de listo, porque ninguna tarjeta puede entrar a un sprint sin que el PO la firme.
**Correcta:** B. **Por qué:** las partes son tarjeta, conversación y confirmación. La cita de Patton dice que lo que se escribe en la tarjeta no es importante y lo que se habla, sí. El tip "no olvides la parte invisible: la conversación" lo refuerza.
**Distractores:** A) la confirmación es real, pero no es lo que se omitió en el escenario. C) invierte la idea: la historia es un token para una conversación o un mecanismo para diferirla. D) no existe esa regla de firma.
**Fuente:** PPT_02 p. 23, 25, 29 y 60; CLASE_03 § 3.

**2. ¿Qué representa cada componente de la plantilla "Como <rol>, yo puedo <actividad>, de forma tal que <valor>"?**
A) El rol es quien paga el proyecto; la actividad es una tarea técnica del equipo; el valor es el costo estimado.
B) El rol es quien implementa la historia; la actividad es el criterio de aceptación; el valor es la prioridad.
C) El rol es el responsable del sprint; la actividad es el entregable; el valor es la fecha comprometida.
D) El rol realiza la acción o recibe el valor; la actividad es lo que hará el sistema; el valor explica por qué.
**Correcta:** D. **Por qué:** según la filmina, el rol representa quién realiza la acción o recibe el valor, la actividad es la acción que realizará el sistema, y el valor de negocio comunica por qué es necesaria.
**Distractores:** A), B) y C) asignan a cada parte un significado de gestión que no figura en el material.
**Fuente:** PPT_02 p. 26-27. Nota: el ejemplo de la p. 27 y CLASE_03 usan "quiero … para poder"; es la misma estructura con otra redacción.

**3. Un equipo quiere cargar sus criterios de aceptación. ¿Cuál criterio y qué destino para los detalles son coherentes con la PPT_02?**
A) "El saldo se muestra en una columna llamada Saldo, con formato 999.999.999,99"; los detalles van en el criterio mismo y no se conversan.
B) "Usar una lista desplegable en lugar de un check box"; los detalles van en la tarjeta.
C) "El usuario debe elegir al menos una cuenta para operar"; detalles a documentación interna o pruebas de aceptación automatizadas.
D) "Implementar la selección con una consulta SQL sobre la tabla de cuentas"; los detalles quedan fijados en el propio criterio.
**Correcta:** C. **Por qué:** los buenos criterios definen una intención y no una solución, son independientes de la implementación y de nivel relativamente alto. Los detalles (nombre de columna, formato, tipo de control) son resultado de las conversaciones y se capturan en documentación interna o en pruebas de aceptación automatizadas.
**Distractores:** A), B) y D) son literalmente ejemplos de la filmina de detalles, o fijan la implementación.
**Fuente:** PPT_02 p. 41-42; CLASE_03 § 3.

**4. ¿Cómo es el proceso de las pruebas de aceptación de una user story según el material?**
A) Dos pasos: identificarlas al dorso de la user story y después diseñar las pruebas completas.
B) Dos pasos: diseñar las pruebas completas durante el sprint y recién después anotarlas al dorso de la tarjeta.
C) Un solo paso, a cargo de los testers una vez terminada la implementación, a partir del código.
D) Dos pasos: el PO redacta los criterios y el equipo los reemplaza por pruebas cuando termina el sprint.
**Correcta:** A. **Por qué:** las pruebas expresan los detalles resultantes de la conversación y complementan la historia. El proceso es de dos pasos: identificarlas al dorso de la US y diseñar las pruebas completas (ejemplo del GPS: calle existente pasa, inexistente falla, demora mayor a 30 segundos falla).
**Distractores:** B) invierte el orden. C) las pruebas nacen de la conversación, no del código terminado. D) los criterios no se reemplazan: las pruebas los complementan.
**Fuente:** PPT_02 p. 44-45 y 48.

**5. Una historia dice: "Como cliente quiero integrarme con la API de un proveedor que nadie del equipo conoce". El equipo no puede estimarla. ¿Qué letra de INVEST falla y qué se hace según el material?**
A) La "S" (small); se la parte en historias más chicas sin investigar nada.
B) La "I" (independent); se la mueve al final de la pila hasta que otra historia la destrabe y permita estimarla.
C) La "E" (estimable); se crea un spike técnico para reducir la incertidumbre y poder estimarla.
D) La "N" (negotiable); se renegocia con el cliente para que acepte otra tecnología.
**Correcta:** C. **Por qué:** un spike es una historia especial para quitar riesgo e incertidumbre; se usa cuando el equipo no puede estimar por falta de conocimiento técnico o funcional. Investigar cómo integrar una tecnología nueva es el ejemplo de spike técnico.
**Distractores:** A) partir una historia que no se entiende no resuelve la incertidumbre. B) y D) no son las letras que fallan en el escenario.
**Fuente:** PPT_02 p. 51 y p. 55-56; CLASE_03 § 4 y § 6 (el vínculo con la "E" está en el apunte).

**6. "Como gerente quiero un reporte con una grilla armada con una consulta SQL y un botón rojo de exportar." ¿Qué letra de INVEST viola principalmente?**
A) La "N" (negotiable): define el cómo y no el qué.
B) La "V" (valuable): el valor para el cliente no está expresado.
C) La "T" (testable): no se puede demostrar que se implementó.
D) La "S" (small): no entra en una iteración por tener varias tecnologías.
**Correcta:** A. **Por qué:** negociable significa que la historia dice el "qué", no el "cómo". Fijar la consulta SQL y el color del botón cierra la solución antes de la conversación.
**Distractores:** B) el escenario sí tiene un valor implícito (el reporte). C) un reporte con botón es perfectamente testeable. D) nada indica que sea grande.
**Fuente:** PPT_02 p. 51; CLASE_03 § 4.

**7. ¿Cómo distingue el material una épica de un tema?**
A) La épica tiene prioridad alta y el tema prioridad baja; ambas son historias pequeñas que caben en un solo sprint.
B) El tema es una historia ya estimada y lista para entrar al sprint, y la épica una historia todavía sin estimar.
C) La épica la escribe el equipo de desarrollo y el tema lo redacta el Scrum Master al inicio de cada sprint.
D) La épica es una historia demasiado grande, que falla la "S" y se parte; el tema agrupa historias o ideas de alto nivel.
**Correcta:** D. **Por qué:** en la jerarquía, la user story es el nivel óptimo que cumple INVEST y entra en un sprint; la épica es una US demasiado grande que debe descomponerse; el tema agrupa historias o ideas a muy alto nivel, al fondo de la pila y sin detalle.
**Distractores:** A), B) y C) inventan criterios de prioridad, estimación o autoría.
**Fuente:** CLASE_03 § 5 (apunte); PPT_02 p. 53-54 (solo diagrama de niveles); RES_Completo p. 46-47. Es un punto que la cátedra desarrolla en clase, no en las filminas.

**8. Un equipo parte "Buscar destino por dirección" en tres historias: "armar las pantallas", "programar la lógica de búsqueda" y "crear las tablas de direcciones". ¿Qué características de las user stories incumple?**
A) Son multipropósito, porque cada una de ellas cumple una única función dentro del desarrollo del producto.
B) Deben ser porciones verticales: cada historia atraviesa interfaz, lógica y base de datos y entrega algo terminado.
C) Deben ser horizontales, porque cada capa de la arquitectura se estima y entrega por separado.
D) Deben descomponerse por rol de usuario y no por componente técnico, porque el rol define la prioridad.
**Correcta:** B. **Por qué:** las US son porciones verticales: un poco de interfaz, un poco de lógica de negocio y un poco de base de datos, para que la característica funcione y agregue valor. Partir por capa deja piezas que no se pueden mostrar ni aceptar.
**Distractores:** A) multipropósito no se refiere a las capas. C) afirma lo contrario del material. D) la descomposición por rol no figura como criterio.
**Fuente:** PPT_02 p. 31 (diagrama); RES_Completo p. 43-45 (la explicación en palabras está en el resumen).

**9. Una historia genera dudas normales sobre cómo implementarla, como en casi toda historia. ¿Qué dice el material sobre los spikes?**
A) No corresponde: toda historia tiene incertidumbre; los spikes son la excepción, para incógnitas críticas y grandes.
B) Corresponde crear un spike siempre, porque toda incertidumbre debe eliminarse por completo antes del sprint.
C) Corresponde crear un spike funcional, porque las dudas de implementación siempre se resuelven con prototipos.
D) No corresponde crear spikes nunca, porque no son estimables, ni demostrables, ni aceptables por el PO.
**Correcta:** A. **Por qué:** los lineamientos dicen que toda historia tiene incertidumbre y riesgos, que el objetivo del equipo es aprender a aceptar y resolver cierta incertidumbre en cada iteración, y que los spikes quedan para las incógnitas más grandes y críticas, como última opción. Además deben ser estimables, demostrables y aceptables.
**Distractores:** B) contradice "la excepción, no la regla". C) los prototipos son para la incertidumbre funcional. D) la PPT dice que sí son estimables, demostrables y aceptables.
**Fuente:** PPT_02 p. 58; CLASE_03 § 6. Sobre si el spike entra al mismo sprint que la historia: PPT_02 p. 58 permite el mismo sprint si es chico y sencillo; si no, va en una iteración separada. El apunte dice "iteración siguiente" (ver errata A2 en el ANEXO).

**10. Se tienen 2 spikes; A: "Decidir si hacemos o compramos el componente de pagos" y B: "Prototipar la pantalla para ver cómo la usaría el cliente". ¿Cuál es la clasificación correcta?**
A) A: funcional, B: técnico.
B) A: técnico, B: técnico.
C) A: técnico, B: funcional.
D) A: funcional, B: funcional.
**Correcta:** C. **Por qué:** los spikes técnicos investigan enfoques técnicos en el dominio de la solución (performance potencial, decisión hacer o comprar, evaluar una tecnología). Los funcionales se usan cuando hay incertidumbre sobre cómo interactuará el usuario con el sistema y suelen evaluarse con prototipos que dan realimentación.
**Distractores:** A) intercambia las categorías. B) y D) ponen a ambos en la misma categoría, pero se clasifican justamente para distinguirlos.
**Fuente:** PPT_02 p. 55-57.

**11. Se tienen 2 situaciones de modelado de roles; 1: se diseña un asistente personal para el Papa, para una mujer de 20 años con muchos novios y para un traficante de drogas, a fin de descubrir necesidades que los usuarios típicos no revelan; 2: Mario es un reclutador con seis años en la empresa y un horario flexible los viernes. ¿Qué técnica ilustra cada una?**
A) 1: usuarios proxy; 2: tarjeta de rol.
B) 1: personas; 2: usuarios proxy.
C) 1: personajes extremos; 2: usuarios proxy.
D) 1: personajes extremos; 2: personas.
**Correcta:** D. **Por qué:** los personajes extremos llevan el diseño a casos límite para destapar requerimientos; las personas son usuarios ficticios con nombre y detalles concretos (el ejemplo de Mario). La tarjeta de rol describe un rol genérico sin nombre, y los proxies son representantes de los usuarios reales (gerentes, vendedores, expertos del dominio, capacitadores).
**Distractores:** A), B) y C) cambian alguna de las dos técnicas por otra del mismo tema.
**Fuente:** PPT_02 p. 33-36.

**12. Según la PPT_02, ¿cuál afirmación sobre las user stories es FALSA?**
A) Son un token para una conversación y un mecanismo para diferirla.
B) Son especificaciones detalladas, como los casos de uso, que se completan al comienzo del proyecto.
C) Necesitan poco o nulo mantenimiento y pueden descartarse después de la implementación.
D) Junto con el código, sirven de entrada a la documentación que se desarrolla incrementalmente después.
**Correcta:** B. **Por qué:** "no son especificaciones detalladas de requerimientos (como los casos de uso)"; son expresiones de intención y no se detallan al principio del proyecto, para evitar especificaciones anticipadas, demoras e inventario de requerimientos.
**Distractores:** A), C) y D) son literales de las filminas de multipropósito y de "algo más sobre las user stories".
**Fuente:** PPT_02 p. 29 y p. 52.

**13. Una historia tiene valor claro, criterios de aceptación testeables, dependencias identificadas y tamaño para un sprint, pero todavía no se programó. ¿Qué es correcto?**
A) Cumple la DoR para entrar al sprint; la DoD se verifica recién con el trabajo hecho, probado y aceptado.
B) Cumple la Definition of Done, porque los criterios de aceptación ya están escritos y son testeables.
C) Cumple ambas, porque la DoR y la DoD son la misma lista vista en dos momentos distintos del sprint.
D) No cumple ninguna: la DoR exige estimación del SM y la DoD, pasar a producción.
**Correcta:** A. **Por qué:** los checklists de listo piden valor de negocio expresado, detalles comprendidos, dependencias identificadas, estimación y tamaño para un sprint, y criterios de aceptación claros y testeables; los de hecho listan diseño revisado, código completo, pruebas de unidad, integración, sistema y aceptación, cero defectos conocidos, etc. La DoR se apoya en INVEST.
**Distractores:** B) los criterios definen cuándo la historia está lista para entrar, no hecha. C) son listas distintas, con propósitos distintos. D) la estimación es del equipo, no del Scrum Master.
**Fuente:** PPT_07 p. 16-17; CLASE_03 § 4 (apunte); PPT_02 p. 49-50 (solo títulos).

**14. Una historia dice: "Como usuario quiero registrarme y recuperar mi clave y ver mi historial". ¿Qué tip de la PPT_02 incumple?**
A) Escribir desde la perspectiva del usuario, porque menciona al usuario tres veces.
B) Usar palabras claras en los criterios de aceptación, porque no tiene criterios.
C) Ir un paso a la vez, evitando la palabra "y": son tres funciones en una sola historia.
D) No olvidar la conversación, porque tres funciones requieren tres conversaciones.
**Correcta:** C. **Por qué:** los tips para historias útiles incluyen "un paso a la vez (evitar la palabra 'Y')". Una historia con tres funciones probablemente no sea pequeña ni estimable.
**Distractores:** A) está bien escrita desde la perspectiva del usuario. B) el enunciado no habla de criterios. D) la conversación no es el tip incumplido.
**Fuente:** PPT_02 p. 60.

## Puntos con cuidado

- **Plantilla:** PPT_02 p. 26 usa "yo puedo … de forma tal que", el ejemplo de p. 27 y CLASE_03 usan "quiero … para poder". No se preguntó la redacción exacta.
- **Spike e iteración:** hay contradicción entre CLASE_03 (iteración siguiente) y PPT_02 p. 58 (mismo sprint si es chico). Se cita PPT_02, que es la autoridad.
- **Filminas que solo tienen título o imagen:** PPT_02 p. 38, 49 y 50 (DoR, DoD) y p. 53-54 (niveles de abstracción). Lo de DoR/DoD sale de PPT_07, y los niveles, de CLASE_03.
- **Épica / tema:** solo se desarrollan en el apunte y en los resúmenes (pregunta 7).
- **No incluido:** tipos de requerimientos (negocio, usuario, funcional, no funcional) y BRUF (PPT_02 p. 11-18).
