# Múltiple opción: Revisiones técnicas (U4.5)

15 preguntas sobre revisiones técnicas a partir de PPT_13 (autoridad de la cátedra) y, donde se aclara, CLASE_15 (apunte). Las filminas p. 8, 20, 22, 27 y 37 de PPT_13 se verificaron rasterizadas, porque el texto extraído mezclaba columnas. Páginas = índice de página del PDF en `_texto/`.

Letras correctas: A 4 (4, 8, 11, 15) · B 4 (2, 6, 10, 14) · C 4 (1, 5, 9, 13) · D 3 (3, 7, 12).

## Preguntas

**1. Se tienen 2 actividades; 1: una revisión de código contra los estándares de codificación y 2: una prueba de aceptación del usuario. ¿Qué es cada una, según el material?**
A) 1: validación; 2: verificación.
B) 1: verificación; 2: verificación.
C) 1: verificación (¿construimos bien?); 2: validación (¿construimos lo correcto?).
D) 1: validación; 2: validación.
**Correcta:** C. **Por qué:** verificación responde "¿estamos construyendo el producto correctamente?" y comprende revisiones de requerimientos, diseño y código; validación responde "¿estamos construyendo el producto correcto?" y se evalúa con el usuario (aceptación). Es un proceso de ciclo de vida completo.
**Distractores:** A) invierte las preguntas. B) y D) ignoran que son preguntas distintas.
**Fuente:** PPT_13 p. 3-4; PPT_08 p. 52; CLASE_15 § 2 (apunte).

**2. Durante la inspección de un módulo de código se descubre una falla cuyo origen está en el documento de diseño del que se derivó. ¿Cómo la clasifica la PPT_13?**
A) Error, porque la encontró el inspector dentro de la propia actividad de inspección del código.
B) Defecto, porque se originó en el producto de trabajo predecesor del inspeccionado.
C) Error, porque se originó en el producto de trabajo que se está inspeccionando, es decir, el código.
D) Ninguna de las dos: "falla" es el término genérico y no admite subclasificación alguna.
**Correcta:** B. **Por qué:** en el diagrama, la falla se divide en error ("originado en el producto de trabajo que se está inspeccionando") y defecto ("originado en el producto de trabajo predecesor").
**Distractores:** A) el criterio es el origen, no quién la encuentra. C) sería correcto si la falla fuera del código mismo. D) la PPT sí subclasifica la falla. Ojo: con el criterio por etapa de CLASE_10 y CLASE_15 el veredicto también sería "defecto" (pasó a una etapa posterior), pero el criterio es otro.
**Fuente:** PPT_13 p. 5 y p. 8 (verificada rasterizada).

**3. Se tienen 2 tipos de falla; 1: error y 2: defecto. En el diagrama de la PPT_13, ¿qué clasificación de gravedad se muestra para cada uno?**
A) 1 y 2: mayores, menores o cosméticos.
B) 1: mayor o menor; 2: menor o cosmético.
C) 1: solo cosmético; 2: mayor, menor o cosmético.
D) 1: mayor, menor o cosmético; 2: solo mayor.
**Correcta:** D. **Por qué:** del error cuelgan las tres categorías (mayor, menor, cosmético); del defecto solo aparece "mayor".
**Distractores:** A), B) y C) asumen simetría o una relación inversa. Es un detalle del diagrama que el texto extraído no deja ver.
**Fuente:** PPT_13 p. 8 (verificada rasterizada).

**4. Se tienen 3 fallas; 1: un requerimiento ambiguo, 2: la violación de un estándar de codificación sin falla operacional y 3: un error de ortografía en un documento. Según los ejemplos de la PPT_13, ¿qué gravedad tiene cada una?**
A) 1: mayor; 2: menor; 3: cosmética.
B) 1: menor; 2: cosmética; 3: menor.
C) 1: mayor; 2: menor; 3: menor.
D) 1: mayor; 2: mayor; 3: cosmética.
**Correcta:** A. **Por qué:** mayor = puede causar una falla operacional (en requerimientos, una expresión ambigua o información faltante); menor = no puede ocasionar una falla operacional pero reduce claridad (violación de estándares, requerimiento no probable); cosmética = tipeo, ortografía, copyright, plantilla.
**Distractores:** B) baja la gravedad de la ambigüedad y de la violación de estándares. C) sube la ortografía a menor, cuando es cosmética. D) sube la violación de estándares a mayor.
**Fuente:** PPT_13 p. 9-11.

**5. ¿Qué porcentaje del desarrollo representa el retrabajo evitable según la PPT_13, y qué parte del costo de un software confiable representa el testing según la PPT_08?**
A) 20 a 30 % y 40 a 50 %, respectivamente.
B) 30 a 50 % y 40 a 50 %, respectivamente.
C) 40 a 50 % y 30 a 50 %, respectivamente.
D) 20 a 50 % y 30 a 50 %, respectivamente.
**Correcta:** C. **Por qué:** "el retrabajo evitable corresponde al 40-50 % del desarrollo" (PPT_13) y el testing es "30 a 50 % del costo de un software confiable" (PPT_08).
**Distractores:** B) intercambia los rangos. A) y D) usan cifras que aparecen en resúmenes de alumnos (RES_Lascano da 20-50 % en un lugar y 30-50 % en otro; ver errata).
**Fuente:** PPT_13 p. 12; PPT_08 p. 5; errata en `_index/ERRATAS_Y_HUECOS.md`.

**6. Se tienen 2 revisiones técnicas; 1: el walkthrough y 2: la inspección. ¿Qué afirmación sobre ellas es correcta según la PPT_13?**
A) 1: proceso formal con checklists y mediciones; 2: poca preparación y sin mediciones.
B) 1: mínima sobrecarga, poca preparación, informal y sin mediciones; 2: formal, con checklists, mediciones y fase de verificación.
C) 1 y 2: procesos formales; 1 lo lidera el autor y 2 un moderador ajeno al proyecto.
D) 1 y 2: buscan detectar y remover todos los defectos eficientemente; solo se diferencian en la cantidad de participantes.
**Correcta:** B. **Por qué:** tabla de la PPT_13 (verificada rasterizada): Walkthroughs: mínima sobrecarga, capacitación, rápido retorno; poca o ninguna preparación, proceso informal, no hay mediciones, "No FTR". Inspecciones: detectar y remover todos los defectos eficiente y efectivamente; proceso formal, checklists, mediciones, fase de verificación.
**Distractores:** A) invierte los atributos. C) el moderador no es externo al proyecto y el walkthrough no es formal. D) el objetivo de remover todos los defectos es de la inspección.
**Fuente:** PPT_13 p. 20 y p. 38-39 (el walkthrough lo dirige un diseñador o programador).

**7. En la reunión de inspección de un diseño, el gerente propone usar la cantidad de defectos hallados para evaluar al autor, y un inspector propone rediseñar en el momento el módulo con problemas. ¿Qué dice la PPT_13?**
A) Ambas son válidas: la inspección debe aportar métricas de desempeño de las personas y soluciones inmediatas.
B) Solo es incorrecto evaluar al autor; buscar soluciones durante la reunión es parte del objetivo de la inspección.
C) Solo es incorrecto rediseñar en la reunión; evaluar al autor es válido porque la inspección provee métricas.
D) Ninguna es válida: la inspección no busca soluciones ni evalúa personas; se revisa el producto, no al productor.
**Correcta:** D. **Por qué:** la filmina "NO SON" dice que las inspecciones no se usan para encontrar soluciones a las fallas, ni para obtener la aprobación de un producto de trabajo, ni para evaluar el desempeño de las personas. Los puntos clave indican "enunciar las áreas de problemas, pero no tratar de resolver cualquier problema que se manifieste" y "revisar el producto, no al productor".
**Distractores:** A), B) y C) aceptan una de las dos prácticas. C) tienta porque la inspección sí provee métricas, pero del proceso y del producto, no de las personas.
**Fuente:** PPT_13 p. 24 y p. 40.

**8. Un equipo inspecciona un documento. ¿Quién entrega el producto a los inspectores con 48 horas de anticipación y quién reporta al moderador el tiempo de retrabajo y el total de defectos?**
A) El moderador entrega el producto; el autor reporta el retrabajo y los defectos.
B) El autor entrega el producto; el moderador reporta el retrabajo y los defectos.
C) El lector entrega el producto; el anotador reporta el retrabajo y los defectos.
D) El moderador entrega el producto; el anotador reporta el retrabajo y los defectos.
**Correcta:** A. **Por qué:** el moderador planifica y lidera, entrega el producto a los inspectores con 48 hs de anticipación, coordina la reunión y hace el seguimiento. El autor entrega el producto al moderador y reporta el tiempo de retrabajo y el total de defectos. El anotador solo registra los hallazgos y el lector lee el producto.
**Distractores:** B) y D) cruzan tareas del autor y del moderador. C) el lector y el anotador no tienen esas responsabilidades.
**Fuente:** PPT_13 p. 27 (verificada rasterizada; el texto extraído mezclaba las columnas).

**9. ¿Qué secuencia de etapas del proceso convencional de inspección figura en la PPT_13?**
A) Planificación, reunión, veredicto provisional, corrección y seguimiento posterior.
B) Planificación, visión general, reunión de inspección, corrección y seguimiento.
C) Planificación, visión general, preparación, reunión, corrección y seguimiento.
D) Visión general, planificación, preparación, reunión, seguimiento y corrección.
**Correcta:** C. **Por qué:** son seis etapas: planificación (elegir equipo, material y calendario), visión general (presentar proceso y producto), preparación (análisis individual para encontrar defectos potenciales), reunión (análisis del equipo, se filtran falsos positivos), corrección y seguimiento (verificar correcciones y recolectar datos). En la reunión se decide aceptar, rechazar o aceptar provisoriamente.
**Distractores:** A) es la versión resumida de CLASE_15 § 4, que omite la visión general y la preparación individual (ver errata). B) omite la preparación. D) cambia el orden.
**Fuente:** PPT_13 p. 28 y p. 34; errata en `_index/ERRATAS_Y_HUECOS.md`.

**10. Al cierre de la reunión de inspección, ¿qué decisiones sobre el producto contempla la PPT_13 y qué debe decir el informe?**
A) Aprobado o rechazado, sin instancias intermedias; el informe se limita a listar los defectos encontrados y quién los halló.
B) Aceptar sin cambios, rechazar o aceptar provisoriamente; el informe dice qué se revisó, quién, qué se halló y las conclusiones.
C) Adecuado, necesita mejora o no adecuado; el informe indica además quién cometió cada defecto y cuánto tardó en corregirlo.
D) Aceptar o rechazar según el porcentaje de defectos ya corregidos; el informe lo firma solamente el autor del producto.
**Correcta:** B. **Por qué:** registro e informe de revisión: decisión (aceptar sin modificaciones, rechazo del producto, aceptar provisoriamente) e informe con qué se revisó, quién, qué se descubrió y conclusiones.
**Distractores:** A) omite la aceptación provisoria. C) mezcla la escala de las auditorías y contradice que no se evalúa a las personas. D) no figura en el material.
**Fuente:** PPT_13 p. 34.

**11. Hay que inspeccionar 750 líneas de código fuente. Según la tabla de la PPT_13, ¿cómo se organiza?**
A) Tres inspecciones de hasta 250 LOC, con reuniones de hasta 2 horas (a 125 LOC/h).
B) Una sola inspección de 750 LOC, con una reunión de 6 horas (a 125 LOC/h).
C) Dos inspecciones de 375 LOC, con reuniones de hasta 3 horas cada una.
D) Una inspección de 750 LOC dividida en tres reuniones de 2 horas, una por cada 250 LOC.
**Correcta:** A. **Por qué:** la reunión dura 2 horas como máximo y el tamaño máximo por inspección es 250 LOC de código (280 líneas de texto en documentos); la inspección de código avanza a 125 LOC/h, así que 250 LOC llenan las 2 horas.
**Distractores:** B) y C) superan la duración máxima y el tamaño máximo. D) tienta porque cada reunión respeta las 2 horas, pero es una sola inspección que supera el tamaño máximo.
**Fuente:** PPT_13 p. 37 (verificada rasterizada).

**12. Una inspección de 500 LOC encontró 9 fallas mayores, 6 menores y 4 cosméticas. El esfuerzo fue: planificación 2 h, preparación 8 h, reunión 4 h y retrabajo 6 h. Según las métricas de la PPT_13, ¿cuánto valen la densidad de defectos y el esfuerzo por defecto?**
A) Densidad de 0,038 defectos/LOC; esfuerzo por defecto de 1,05 h.
B) Densidad de 0,018 defectos/LOC; esfuerzo por defecto de 2,22 h.
C) Densidad de 0,030 defectos/LOC; esfuerzo por defecto de 0,93 h.
D) Densidad de 0,030 defectos/LOC; esfuerzo por defecto de 1,33 h.
**Correcta:** D. **Por qué:** total de defectos = mayores + menores = 15 (las cosméticas no se cuentan); densidad = 15 / 500 = 0,03. Esfuerzo de la inspección = planificación + preparación + reunión + retrabajo = 20 h; esfuerzo por defecto = 20 / 15 ≈ 1,33 h.
**Distractores:** A) cuenta las cosméticas. B) cuenta solo las mayores. C) deja afuera el retrabajo del esfuerzo.
**Fuente:** PPT_13 p. 22 (verificada rasterizada) y p. 8. La última fila de la tabla de la filmina tiene un rótulo que no coincide con su fórmula; no se usó.

**13. SonarQube analiza el repositorio y marca incumplimientos de nombrado y ciclos infinitos. En la cátedra, ¿cuenta como revisión técnica?**
A) Sí: es una inspección automatizada, la forma más formal y más barata de revisión técnica.
B) Sí: equivale a un walkthrough, porque tampoco requiere ejecutar el programa ni tiene roles.
C) No: verifica calidad de forma estática, pero la revisión técnica de la materia implica un proceso realizado por personas.
D) No: solo se consideran revisiones técnicas las inspecciones formales que tienen los cinco roles definidos.
**Correcta:** C. **Por qué:** el apunte aclara que las herramientas de análisis de código aseguran calidad de forma estática pero "no se consideran revisiones técnicas". Sí lo son los walkthroughs, las inspecciones y la revisión de pares (por ejemplo, los pull requests y code reviews en ágil).
**Distractores:** A) y B) aceptan la herramienta como revisión. D) deja afuera walkthroughs y revisiones de pares, que también son revisiones técnicas.
**Fuente:** CLASE_15 § 3 y § 5 (apunte; la PPT_13 no trata este punto). Sommerville cap. 15 (p. 413-418) habla de análisis estático automatizado como técnica aparte.

**14. Un compañero del equipo revisa el código de otro integrante; en otro caso, una persona ajena al proyecto verifica el producto y también cómo se siguió el proceso. ¿Cómo se llama a cada caso según CLASE_15?**
A) Ambas son auditorías: la diferencia es solo el nivel de formalidad con que se hacen.
B) Inspección (revisión de pares) la primera, y auditoría la segunda, que exige objetividad externa.
C) Walkthrough la primera e inspección la segunda, porque en esta participa alguien externo.
D) Inspección la primera, y validación la segunda, porque en esta se evalúa el proceso seguido.
**Correcta:** B. **Por qué:** la inspección es una revisión de pares, realizada por alguien del mismo equipo, y verifica el producto; la auditoría la hace alguien con absoluta objetividad, externo al proyecto, y verifica el producto y la adherencia al proceso.
**Distractores:** A) borra la diferencia de independencia. C) el walkthrough no se define por quién participa y la inspección no necesita un externo. D) la validación es otra pregunta (¿el producto correcto?), no un tipo de revisión.
**Fuente:** CLASE_15 § 4 (apunte). Para auditorías, la PPT_14 (U4.3) es la fuente de cátedra.

**15. ¿Cuál es una desventaja de las revisiones técnicas según la PPT_13?**
A) Sobrecargan los costos al inicio y ahorran recién cuando los equipos ya tienen experiencia en su uso.
B) Exigen ejecutar el programa en un ambiente de prueba, por lo que solo pueden hacerse con el código terminado.
C) No pueden aplicarse a versiones incompletas, porque necesitan el documento en su forma final para revisarse.
D) Solo detectan defectos de código y dejan sin cubrir los de requerimientos y de diseño del sistema.
**Correcta:** A. **Por qué:** desventajas de la PPT: es difícil introducir las inspecciones formales, sobrecargan los costos al inicio y requieren tiempo para organizarse (parecen ralentizar el desarrollo).
**Distractores:** B), C) y D) contradicen ventajas y características de la PPT: no requieren que el programa se ejecute, pueden inspeccionarse versiones incompletas, y puede inspeccionarse cualquier representación legible del software.
**Fuente:** PPT_13 p. 16-17.

## Puntos con cuidado

- **Error / defecto:** PPT_13 define por origen respecto del producto inspeccionado; CLASE_10 y CLASE_15 por etapa de detección. La pregunta 2 usa la de PPT_13 y avisa del apunte.
- **Pasos de la inspección:** CLASE_15 trae cinco pasos y omite visión general y preparación; PPT_13 trae seis (pregunta 9).
- **Revisores sugeridos por tipo de documento (PPT_13 p. 21):** la tabla es difícil de leer en el texto extraído y no se preguntó.
- **Auditorías:** la comparación inspección/auditoría se apoya en CLASE_15; se podría contrastar con PPT_14 (U4.3).
- **Ágil:** los pull requests y code reviews como forma moderna de revisión de pares salen de CLASE_15; la PPT_13 no los menciona.
- **Fuera del material de cátedra:** el espectro de formalidad de Pressman (cap. 15) y las checklists de Myers (cap. 3) no se usaron.
