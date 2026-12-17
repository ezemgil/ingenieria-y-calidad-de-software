# Múltiple opción: Testing de software (U4.4)

16 preguntas sobre testing a partir de PPT_08 y PPT_09 (autoridad de la cátedra), con apoyo de CLASE_10 (apunte) y, donde se aclara, RES_Completo. Distractores armados con las confusiones documentadas en `_index/ERRATAS_Y_HUECOS.md` y con las diferencias finas entre conceptos parecidos. Páginas = índice de página del PDF en `_texto/`.

Letras correctas: A 4 (4, 8, 12, 15) · B 4 (1, 6, 10, 14) · C 4 (3, 5, 9, 13) · D 4 (2, 7, 11, 16).

## Preguntas

**1. Un requerimiento ambiguo se detecta recién durante las pruebas de sistema. Según la definición de la cátedra, ¿cómo se lo llama y por qué?**
A) Error, porque lo encontró el tester y toda equivocación humana en un producto de trabajo es un error.
B) Defecto, porque la falla pasó a una etapa posterior a la que la introdujo sin haber sido corregida.
C) Falla, porque solo se llama defecto a lo que se manifiesta al ejecutar el sistema ya en producción.
D) Error, porque se corrige en la etapa de pruebas, que es la etapa en la que se lo encontró.
**Correcta:** B. **Por qué:** para la cátedra, "error" es la falla detectada y corregida en la misma etapa en que se introdujo; "defecto" es la que logra pasar a una etapa posterior. Por eso "el testing encuentra defectos, no errores".
**Distractores:** A) es la definición de IEEE/ISTQB (error = equivocación humana), que no es la de la cátedra. C) confunde defecto con falla en operación. D) el criterio es la etapa donde se introdujo, no donde se corrige.
**Fuente:** CLASE_10 § 1; CLASE_15 § 1 (apuntes); errata "Error / defecto / falla" en `_index/ERRATAS_Y_HUECOS.md`. Ojo: PPT_13 p. 8 usa otro criterio (origen en el producto inspeccionado vs. en el predecesor); ver `MCQ_Revisiones_Tecnicas.md`.

**2. En la página principal del sitio de un banco se detecta una falta de ortografía muy grosera. ¿Qué clasificación es coherente con el material?**
A) Severidad crítica y prioridad urgente, porque daña la imagen de la empresa.
B) Severidad cosmética y prioridad baja, porque no afecta la funcionalidad del sistema.
C) Severidad menor y prioridad media, porque severidad y prioridad siempre se mueven juntas.
D) Severidad cosmética y prioridad urgente, porque son dimensiones independientes.
**Correcta:** D. **Por qué:** la severidad mide el daño técnico (de 1 bloqueante a 5 cosmético) y la prioridad la urgencia de negocio (de 1 urgencia a 4 baja). Un defecto cosmético puede ser de prioridad urgente: el ejemplo del apunte es justamente la ortografía en la home de un banco.
**Distractores:** A) sube la severidad por el impacto de negocio, que es prioridad. B) asume que ambas coinciden. C) idem y además cambia los valores.
**Fuente:** PPT_08 p. 8; CLASE_10 § 2.

**3. Sobre las pruebas de aceptación, ¿cuál afirmación es FALSA según la PPT_08?**
A) Incluyen pruebas alfa, en ambiente de laboratorio, y pruebas beta, en ambientes de trabajo reales.
B) Su meta es establecer confianza en el sistema, en sus partes o en características específicas.
C) Su foco principal es encontrar defectos, a diferencia de los niveles de prueba anteriores.
D) Las realiza el usuario para determinar si la aplicación se ajusta a sus necesidades.
**Correcta:** C. **Por qué:** "encontrar defectos no es el foco principal en las pruebas de aceptación".
**Distractores:** A), B) y D) son literales de la filmina. C) tienta porque el testing, en general, se define como un proceso destructivo para encontrar defectos.
**Fuente:** PPT_08 p. 19; CLASE_10 § 3.

**4. Un equipo detecta en producción un problema de recuperación ante fallas que no apareció en las pruebas de sistema. ¿Qué recomienda la PPT_08 para reducir ese riesgo?**
A) Que el entorno de las pruebas de sistema se parezca lo más posible al de producción, para evitar incidentes por el ambiente.
B) Ejecutar las pruebas de sistema directamente en el ambiente de producción, para que sea exactamente idéntico.
C) Reforzar las pruebas unitarias, porque son las que cubren los requerimientos no funcionales como la recuperación ante fallas.
D) Sustituir las pruebas de sistema por pruebas de aceptación hechas por el usuario en su propio ambiente de trabajo.
**Correcta:** A. **Por qué:** "el entorno de prueba debe corresponder al entorno de producción tanto como sea posible para reducir al mínimo el riesgo de incidentes debidos al ambiente"; las pruebas de sistema cubren requerimientos funcionales y no funcionales (recuperación, seguridad, stress, performance).
**Distractores:** B) se pide "corresponder", no probar en producción (hay ambientes de desarrollo, prueba, pre-producción y producción). C) los no funcionales son del nivel de sistema. D) la aceptación no reemplaza al sistema y su foco no es encontrar defectos.
**Fuente:** PPT_08 p. 17 y p. 20.

**5. Sobre la prueba de integración, ¿qué afirma la PPT_08?**
A) Debe hacerse en bloque (big bang), conectando todos los componentes a la vez para detectar interfaces rotas.
B) Cualquier estrategia debe ser incremental, y la bottom-up elimina por completo la necesidad de programas auxiliares.
C) Debe ser incremental (top-down o bottom-up, idealmente combinadas) y los módulos críticos se prueban cuanto antes.
D) Conviene probar primero las partes más simples y dejar las más complejas para el final, para ahorrar esfuerzo.
**Correcta:** C. **Por qué:** "cualquier estrategia de prueba de versión o de integración debe ser incremental"; hay dos esquemas (arriba-abajo y abajo-arriba), "lo ideal es una combinación de ambos", y "los módulos críticos deben ser probados lo más tempranamente posible".
**Distractores:** A) contradice "incremental". B) la PPT dice "minimizar la necesidad de programas auxiliares", no eliminarla. D) invierte el criterio: "conectar de a poco las partes más complejas" y los críticos primero.
**Fuente:** PPT_08 p. 15.

**6. Según la PPT_08, ¿de qué tres partes consta un caso de prueba, "la unidad de la actividad de la prueba"?**
A) Objetivo, prioridad, severidad y defectos encontrados.
B) Objetivo, datos de entrada y de ambiente, y comportamiento esperado.
C) Datos de entrada, resultado real obtenido y firma del tester.
D) Objetivo, criterio de cobertura y restricciones de esfuerzo y tiempo.
**Correcta:** B. **Por qué:** objetivo (la característica del sistema a comprobar), datos de entrada y de ambiente (con el sistema en condiciones preestablecidas) y comportamiento esperado (según los requerimientos).
**Distractores:** A) mezcla atributos de los defectos. C) el resultado real se registra al ejecutar; no es parte del diseño del caso. D) es la tríada objetivo/criterio/restricción de la filmina anterior, que describe qué se busca al derivar casos ("descubrir errores en forma completa con el mínimo de esfuerzo y tiempo"), no sus partes.
**Fuente:** PPT_08 p. 26 y p. 30.

**7. Un analista derivó 6 condiciones de prueba de los requerimientos y el equipo diseñó 10 casos de prueba. ¿Qué debe cumplirse según la PPT_08?**
A) Cada caso debe verificar exactamente una condición, por lo que sobran cuatro casos.
B) Cada condición necesita un caso por cada dato de entrada posible, para asegurar una cobertura completa.
C) Basta con que las condiciones críticas tengan casos; las demás se cubren con testing exploratorio.
D) Cada una de las seis condiciones debe ser probada por al menos un caso de prueba.
**Correcta:** D. **Por qué:** una condición de prueba es la reacción esperada del sistema frente a un estímulo (las entradas), y "debe ser probada por al menos un caso de prueba".
**Distractores:** A) la relación no es uno a uno. B) eso sería testing exhaustivo, que es imposible. C) la PPT no habilita dejar condiciones sin casos.
**Fuente:** PPT_08 p. 29.

**8. Un campo "edad" acepta enteros de 18 a 65 inclusive. Se tienen 2 técnicas de diseño de casos; 1: partición de equivalencias (un representante por clase) y 2: análisis de valores límite. ¿Qué conjunto de valores corresponde a cada una?**
A) 1: 10, 40, 80; 2: 17, 18, 65, 66.
B) 1: 17, 18, 65, 66; 2: 10, 40, 80.
C) 1: 18, 65; 2: 40.
D) 1: 10, 40; 2: 18, 65, 100.
**Correcta:** A. **Por qué:** la partición identifica clases válidas y no válidas (menor que 18, de 18 a 65, mayor que 65) y toma un valor representativo de cada una. El análisis de valores límite es una variante: en lugar de cualquier elemento de la clase, se eligen los bordes (y, como en el ejemplo del apunte con 0, -1, 100.000 y 100.001, los valores justo fuera de ellos).
**Distractores:** B) intercambia las técnicas. C) y D) mezclan valores de borde con representantes, o dejan clases sin cubrir.
**Fuente:** PPT_09 p. 17 y p. 20; CLASE_10 § 5 (el ejemplo de los bordes).

**9. ¿Qué afirmación sobre las estrategias de prueba es correcta?**
A) La adivinanza de defectos y el testing exploratorio son de caja blanca, porque el tester usa su conocimiento del código fuente del sistema.
B) La caja blanca es testing estático: analiza la estructura interna del código sin ejecutar ninguna prueba sobre él.
C) La caja negra incluye técnicas basadas en la especificación y en la experiencia; la caja blanca se basa en la estructura interna y permite garantizar cobertura.
D) La partición de equivalencias es de caja blanca, porque deriva los casos de la lógica interna de cada componente del sistema probado.
**Correcta:** C. **Por qué:** caja negra basada en especificaciones (partición de equivalencias, valores límite) y basada en la experiencia (adivinanza de defectos, testing exploratorio); caja blanca "se basa en el análisis de la estructura interna" y "se puede garantizar el testing coverage".
**Distractores:** A) y D) clasifican técnicas de caja negra como de caja blanca. B) es el error documentado de un resumen de alumnos (dice que la caja blanca "no ejecuta código"): es testing dinámico con conocimiento del código.
**Fuente:** PPT_08 p. 33-35; errata en `_index/ERRATAS_Y_HUECOS.md` (Temas_que_mas_salen p. 22).

**10. En el ciclo de pruebas 1 falla el caso 2; los desarrolladores lo corrigen y entregan una nueva versión. Según la PPT_08, ¿qué corresponde en el ciclo siguiente?**
A) Re-ejecutar solo el caso 2, porque los casos 1 y 3 ya pasaron en la versión anterior.
B) Verificar totalmente la nueva versión (regresión), porque corregir un defecto puede introducir otros nuevos.
C) Re-ejecutar el caso 2 y los casos del módulo corregido, y dejar la regresión completa para el último ciclo.
D) No repetir pruebas si el desarrollador confirma que el arreglo fue acotado y no toca otras funciones.
**Correcta:** B. **Por qué:** al concluir un ciclo y reemplazarse la versión, "debe realizarse una verificación total de la nueva versión, a fin de prevenir la introducción de nuevos defectos al intentar solucionar los detectados". La filmina "sin regresión" muestra un caso que pasaba y falla después del arreglo.
**Distractores:** A), C) y D) son atajos que la filmina muestra como riesgosos.
**Fuente:** PPT_08 p. 36-40; CLASE_10 § 4.

**11. ¿Cuál de los siguientes NO forma parte de la construcción del plan de testing según la PPT_08 (planificación y control)?**
A) Los riesgos y los objetivos del testing.
B) La estrategia de testing que se va a seguir.
C) Los recursos necesarios para ejecutar las pruebas.
D) Los casos de prueba con sus datos de entrada.
**Correcta:** D. **Por qué:** el plan incluye riesgos y objetivos, estrategia, recursos y criterio de aceptación. Los casos se diseñan en la etapa de identificación y especificación y son un entregable aparte (documento de casos de prueba).
**Distractores:** A), B) y C) están en la lista de la filmina. D) tienta porque casos de prueba y plan suelen presentarse juntos.
**Fuente:** PPT_08 p. 42-44.

**12. ¿Cómo se decide cuánto testing es suficiente, según la PPT_08?**
A) Depende del riesgo y los costos: el riesgo define qué testear primero, a qué dedicarle más esfuerzo y qué no testear por ahora.
B) Hasta terminar de ejecutar todo lo planificado, porque eso demuestra que el sistema funciona correctamente en todos sus casos.
C) Nunca es suficiente: el testing debe continuar mientras el equipo disponga de presupuesto, personal y tiempo.
D) Hasta que el equipo tenga la confianza subjetiva de que el sistema funciona correctamente, sin otro criterio adicional.
**Correcta:** A. **Por qué:** "el testing exhaustivo es imposible"; la decisión depende de la evaluación del nivel de riesgo y de los costos asociados al proyecto.
**Distractores:** B) el testing muestra presencia de defectos, no ausencia. C) y D) son opciones del quiz de la filmina que la PPT no adopta.
**Fuente:** PPT_08 p. 56-59.

**13. ¿Cuál es un ejemplo de criterio de aceptación para dar por completada una fase de testing, según la PPT_08?**
A) Que el tester haya agotado todas sus ideas de casos de prueba.
B) Que las pruebas ejecutadas hayan demostrado que el software no tiene defectos.
C) Que no queden en el software defectos de una determinada severidad.
D) Que el equipo de desarrollo declare que corrigió todos los defectos reportados.
**Correcta:** C. **Por qué:** el criterio puede definirse en términos de costos, porcentaje de tests corridos sin fallas, fallas predichas que aún permanecen en el software, o ausencia de defectos de una determinada severidad.
**Distractores:** B) el testing no prueba la ausencia de defectos. A) y D) dependen de personas y no de una medida del producto.
**Fuente:** PPT_08 p. 60.

**14. Una suite automatizada de regresión se ejecuta sin cambios desde hace un año y siempre pasa en verde, pero los usuarios siguen reportando defectos. ¿Qué principio ilustra y qué corresponde hacer?**
A) Agrupamiento de defectos: hay que concentrar las pruebas en los módulos que ya fallaron.
B) Paradoja del pesticida: repetir los mismos casos deja de encontrar defectos nuevos, y hay que renovarlos.
C) Testing exhaustivo imposible: hay que ampliar la suite hasta cubrir todas las combinaciones.
D) Testing temprano: hay que trasladar la suite a la etapa de requerimientos.
**Correcta:** B. **Por qué:** si se ejecutan siempre los mismos casos, el sistema "se inmuniza" y los nuevos defectos quedan ocultos; los casos deben renovarse.
**Distractores:** A) es un principio real de la lista, pero habla de dónde se concentran los defectos (Pareto), no de la caducidad de los casos. C) y D) también son principios de la lista, que no describen la escena.
**Fuente:** CLASE_10 § 6 (apunte); PPT_08 p. 61 (lista de principios, sin definiciones); RES_Completo p. 134.

**15. ¿Qué caracteriza a la prueba unitaria según la PPT_08?**
A) Prueba cada componente por separado, con acceso al código; los errores se reparan al encontrarlos, sin registro oficial.
B) Prueba el sistema como un todo en un entorno equivalente al de producción, y cada defecto se registra como incidente formal.
C) La realiza el usuario en ambiente de laboratorio y su meta es establecer confianza en el sistema construido.
D) Verifica que partes que funcionan bien aisladas también lo hagan en conjunto, conectándolas de forma incremental.
**Correcta:** A. **Por qué:** "se prueba cada componente tras su construcción", "solo se prueban componentes individuales", de forma independiente, con acceso al código y apoyo del entorno de desarrollo (framework, depuración); los errores se suelen reparar tan pronto como se encuentran, "sin constancia oficial de los incidentes".
**Distractores:** B) es el nivel de sistema. C) es la aceptación (alfa). D) es la integración.
**Fuente:** PPT_08 p. 11 y p. 13 (ejemplo JUnit).

**16. Una función tiene una única decisión `if (A > 0 && C == 1)`. Se tienen 2 criterios de cobertura; 1: cobertura de decisión y 2: cobertura múltiple de condiciones. ¿Cuántos casos de prueba mínimos exige cada uno?**
A) 1: 4 casos; 2: 2 casos.
B) 1: 2 casos; 2: 2 casos.
C) 1: 1 caso; 2: 4 casos.
D) 1: 2 casos; 2: 4 casos.
**Correcta:** D. **Por qué:** la cobertura de decisión exige evaluar la rama verdadera y la falsa: dos casos. La cobertura múltiple evalúa el combinatorio de todas las condiciones en todos sus valores de verdad: con dos condiciones, cuatro combinaciones.
**Distractores:** A) invierte los valores. B) iguala la múltiple a la de condición, que cubre cada condición en verdadero y falso (dos casos). C) una decisión siempre necesita dos casos, uno por rama.
**Fuente:** RES_Completo_2023 p. 147-149 (resumen de alumno, sin PPT que lo desarrolle: PPT_08 p. 35 solo lista las coberturas). Respaldo de libro: Myers cap. 4 (p. 55-62).

## Puntos con cuidado

- **Error / defecto / falla:** hay tres definiciones en el material. La de la cátedra (por etapa: CLASE_10, CLASE_15), la de PPT_13 p. 8 (por origen respecto del producto inspeccionado) y la de IEEE/ISTQB (error = equivocación humana). Solo la pregunta 1 usa la de la cátedra por etapa.
- **Programador y su propio código:** PPT_08 p. 62 dice que un programador debería evitar probar su propio código; CLASE_10 § 3 aclara que las pruebas unitarias las hacen los propios desarrolladores. No se preguntó para no forzar una contradicción.
- **Caja blanca:** la PPT solo lista las coberturas. La pregunta 16 se apoya en un resumen de alumno; verificar antes de darla por segura en el coloquio.
- **Filminas que son solo imagen:** PPT_08 p. 7 (error vs defecto), p. 22, p. 31 y p. 75; PPT_09 p. 19 y p. 22 (soluciones de ejercicios). No se usaron.
- **Planificación de pruebas:** el material es escaso (PPT_08 p. 41-46) y no incluye la plantilla IEEE 829; por eso la pregunta 11 es lo máximo que se pregunta del plan.
- **No incluidas por falta de material de cátedra:** tipos de prueba no funcional en detalle (la PPT solo los lista), TDD (ver U4.6) y técnicas avanzadas (tablas de decisión, pairwise).
