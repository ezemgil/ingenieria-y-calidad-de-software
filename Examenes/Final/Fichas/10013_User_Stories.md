# Bolilla 10013 — Requerimientos en ambientes ágiles - User Stories
Temas del programa: U2.3 (+ U2.4 en lo que toca a story points) · Veces sorteada: 3 · Repreguntada en: ~18 coloquios como subtema U2.3 (EXAMENES.md §2; aproximado). Es uno de los subtemas que más aparece como 2º o 3er tema: INVEST, DoR/DoD y spikes.
Programa oficial: U2 — "Requerimientos en ambientes lean ágil" y "Requerimientos en ambientes ágiles - User Stories" (y, en parte, "Estimaciones en ambientes ágiles"). Hoja oficial: `Examenes/Final/Bolilla_10013_Requerimientos_Agiles_User_Stories.pdf`. **Solo trae el código y el título; no dice qué se espera.**

## Guion de exposición (5-8 min)
1. **Arranque: por qué hay requerimientos ágiles.** Lo más difícil es decidir qué construir [PPT_02 p. 24, Brooks]. El BRUF (Big Requirements Up Front) genera desperdicio: gran parte de las funcionalidades casi no se usa [PPT_02 p. 13; PPT_04 p. 3]. Los requisitos cambiantes son una ventaja competitiva [PPT_02 p. 14].
2. **Los tres pilares:** usar el valor para construir el producto correcto, usar historias y modelos para mostrar qué construir, y determinar qué es "sólo lo suficiente" [PPT_02 p. 12; RES_Completo p. 38].
3. **Gestión ágil.** Hay una pila priorizada (PB): cada iteración implementa lo más prioritario y los ítems se agregan, repriorizan o quitan en cualquier momento [PPT_02 p. 14, 30]. Se analiza cuando se necesita (JIT) [p. 15] y se privilegia la comunicación cara a cara [p. 16]. A diferencia del enfoque tradicional, el tiempo queda fijo y el alcance es variable [CLASE_03 §2].
4. **Principios ágiles ligados a los requerimientos: 1, 2, 4, 6 y 11** [PPT_02 p. 22]. Supuestos: los cambios son la única constante, y el usuario dice lo que quiere cuando recibe lo que pidió [PPT_02 p. 21].
5. **Tipos de requerimientos:** de negocio, de usuario, funcional, no funcional y de implementación; dominio del problema vs dominio de la solución [PPT_02 p. 17-18]. La US es un requerimiento de usuario alineado a uno de negocio, no un requerimiento de software [RES_Completo p. 42].
6. **User Story.** Se llama "story" porque importa lo que se habla, no lo que se escribe [PPT_02 p. 23]. Partes: las 3C (tarjeta, conversación, confirmación) [p. 25]. Plantilla: "Como <rol>, yo puedo <actividad>, de forma tal que <valor de negocio>" [p. 26-27]. Es multipropósito [p. 29] y es una porción vertical [p. 31].
7. **Modelado de roles:** tarjeta de rol de usuario, personas, personajes extremos y usuarios proxy [PPT_02 p. 32-36].
8. **Confirmación.** Los criterios de aceptación definen límites e intención, sin entrar en la implementación [PPT_02 p. 39-42]. Las pruebas de aceptación expresan los detalles de la conversación, en dos pasos: identificarlas al dorso y después diseñarlas completas [p. 44-48].
9. **Calidad de la US.** El DoR (listo para entrar al sprint) se apoya en INVEST; el DoD define cuándo está terminada [PPT_02 p. 49-51; PPT_07 p. 16-17]. Niveles: épica (US grande) y tema (colección de US relacionadas) [PPT_02 p. 53]. Spikes técnicos y funcionales, "la excepción, no la regla" [p. 55-58].
10. **Cierre.** Las US se estiman en story points, que son tamaño relativo y no tiempo, y la velocidad sale de las US terminadas [PPT_03 p. 4, 11, 15]. No son especificaciones detalladas; se difiere el análisis hasta justo antes del trabajo [PPT_02 p. 52, 59].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| BRUF | Especificar todo al inicio; costoso, porque buena parte de lo especificado nunca se usa | PPT_02 p. 13; RES_Completo p. 40 |
| Gestión ágil de requerimientos | Pila priorizada por el PO; ítems que se agregan, repriorizan o quitan en cualquier momento; detalle solo arriba de la pila | PPT_02 p. 14, 30 |
| Requerimientos Just in Time | Analizar y detallar cuando se necesita, no antes (Lean: eliminar desperdicio, diferir compromisos) | PPT_02 p. 15; RES_Completo p. 40 |
| Triángulo tradicional vs ágil | Tradicional: alcance fijo, tiempo y costo derivados. Ágil: tiempo y recursos fijos, alcance variable | CLASE_03 §2; RES_Completo p. 39 |
| Tipos de requerimientos | Negocio y usuario (dominio del problema); funcional, no funcional e implementación (dominio de la solución) | PPT_02 p. 17-18 |
| User Story | Descripción corta de una funcionalidad valorada por un usuario; recordatorio de una conversación futura | PPT_02 p. 23, 29; RES_Completo p. 43 |
| 3C | Tarjeta (token y plantilla), conversación (la parte más importante, no visible) y confirmación (criterios y pruebas de aceptación) | PPT_02 p. 25; CLASE_03 §3 |
| Plantilla | "Como <rol>, yo puedo <actividad>, de forma tal que <valor>". El valor justifica y permite priorizar; la frase verbal es opcional | PPT_02 p. 26-27; RES_Completo p. 44 |
| Multipropósito | Es una necesidad del usuario, una descripción del producto, un ítem de planificación, un token para conversar y un mecanismo para diferir la conversación | PPT_02 p. 29 |
| Porción vertical | Atraviesa la interfaz, la lógica y la base de datos, para entregar valor | PPT_02 p. 31; RES_Completo p. 45 |
| Modelado de roles | Tarjeta de rol; técnicas adicionales: personas, personajes extremos y proxies (gerentes, marketing, expertos del dominio…) | PPT_02 p. 32-36 |
| Criterios de aceptación | Definen los límites de la US; expresan intención y no solución; son independientes de la implementación; sirven para derivar pruebas y saber cuándo parar | PPT_02 p. 39-41 |
| Pruebas de aceptación | Expresan detalles de la conversación y complementan la US; casos que pasan y que fallan; dos pasos: identificar al dorso y diseñar | PPT_02 p. 44-48 |
| DoR | Condiciones para que un PBI pueda entrar a un sprint: valor claro, detalle comprendido, dependencias identificadas, estimado y chico, criterios claros y testeables | PPT_07 p. 16; RES_Completo p. 48 |
| INVEST (Bill Wake) | Independent, Negotiable (el qué, no el cómo), Valuable, Estimable, Small (entra en una iteración), Testable | PPT_02 p. 51 |
| DoD | Checklist para considerar terminado un ítem (código revisado, probado, integrado, aceptado…); progreso binario | PPT_07 p. 17; CLASE_07 §3 |
| Épica / Tema | Épica = US grande que no entra en una iteración y hay que dividir. Tema = colección de US relacionadas | PPT_02 p. 53; CLASE_03 §5 |
| Spike | Tipo especial de historia para quitar riesgo e incertidumbre. Técnico (dominio de la solución) o funcional (interacción con el usuario, conviene prototipar) | PPT_02 p. 55-57 |
| Lineamientos de spikes | Estimables, demostrables y aceptables; la excepción y no la regla; en una iteración separada de las US resultantes, salvo que sean chicos | PPT_02 p. 58 |
| Story point | Unidad relativa del equipo (complejidad, riesgo, esfuerzo); no es tiempo | PPT_03 p. 4, 11 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **10004 Estimaciones (U2.4):** story points, estimación relativa, planning poker y velocidad (Pl. L44; WA t2).
- → **10001 Scrum:** PB y PO; DoR/DoD; refinamiento; Sprint Planning. El DoD es el compromiso del Incremento [LIB_Scrum_Guide p. 14]. "¿Qué se usa en el PB?" (Pl. L86).
- → **10015 Lean y Ágil:** principios 1, 2, 4, 6 y 11; JIT = eliminar desperdicio + diferir compromisos [RES_Completo p. 40].
- → **10017 Testing ágil:** las pruebas de aceptación y la confirmación conectan con ATDD/BDD y con los cuadrantes.
- → **10009 Planificación de productos:** el dinosaurio carpaccio corta MVP/MMF en US [PPT_04 p. 14]; granularidad del backlog [PPT_07 p. 36].
- → **10002 SCM:** las US son ítems de configuración que no son código [PDF p. 1].

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| INVEST; "qué significa cada letra" | I: independiente (se puede ordenar y hacer en cualquier orden). N: negociable (el qué, no el cómo). V: valiosa para el cliente. E: estimable (permite rankear por costo). S: pequeña (se completa en una iteración). T: testeable (se puede demostrar que se implementó) | PPT_02 p. 51 | 8 — Pl. L44, L74, L86, L93, L94, L105, L126; WA t1 |
| Qué es DoR y qué es DoD | DoR = acuerdo de condiciones para que un PBI entre al sprint, con INVEST como base mínima. DoD = criterios de calidad para considerarlo terminado e integrarlo al incremento | PPT_07 p. 16-17; CLASE_07 §3; RES_Completo p. 48-49 | 8 — Pl. L25, L65, L74, L93, L94, L105, L126; WA t1 |
| ¿Qué es una spike? (al decir "estimable" en INVEST) | Historia especial para eliminar la incertidumbre que impide estimar; puede ser técnica o funcional; es la excepción | PPT_02 p. 55-58 | 4 — Pl. L45, L65, L86, L94 |
| ¿Una spike puede entrar en un sprint? | Según la PPT, sí: las spikes son estimables, demostrables y aceptables, y se implementan en una iteración, normalmente separada de las US que resultan. El alumno respondió "no, tiene 0 SP": **no coincide con la PPT** | PPT_02 p. 58 | Pl. L94 |
| Las 3C (lo cortaron en conversación) | Tarjeta (token, plantilla), conversación (la parte más importante, cara a cara) y confirmación (criterios y pruebas de aceptación) | PPT_02 p. 25; CLASE_03 §3 | WA t2; Pl. L22 (bolilla) |
| Qué principios ágiles se relacionan con los requerimientos ágiles | 1 (satisfacer al cliente con entregas tempranas y frecuentes), 2 (recibir cambios aun en etapas finales), 4 (técnicos y no técnicos juntos), 6 (cara a cara), 11 (los requerimientos emergen de equipos autoorganizados) | PPT_02 p. 22 | 3 — Pl. L86, L105, L107 |
| Qué es una US, niveles de abstracción, definición de PB | US: necesidad de usuario con valor (3C). Niveles: tema (colección de US), épica (US grande), US. PB: lista priorizada por el PO | PPT_02 p. 30, 53; LIB_Scrum_Guide p. 11 | Pl. L105 |
| Composición de la US, a qué tipo de requerimiento corresponde, tipos de requerimientos, INVEST, diferencia con épica, spike y tema | Es un requerimiento de usuario (dominio del problema) alineado a uno de negocio; tipos según PPT_02 p. 17; épica = US grande; tema = colección; spike = investigación | PPT_02 p. 17-18, 53, 55; RES_Completo p. 42 | Pl. L59 |
| Por qué existen los requerimientos ágiles; US: definición, priorización, partes | Por el costo del BRUF y el cambio constante; el PO prioriza por valor; 3C | PPT_02 p. 13-15, 25, 30 | Pl. L22 (bolilla) |
| User stories: qué son, para qué sirven, story points | Multipropósito; se estiman en SP (tamaño relativo, no tiempo) | PPT_02 p. 29; PPT_03 p. 4, 11 | Pl. L44 |
| Product backlog y "qué se usa en él" (dijo US y esperaban algo más) | No hay respuesta registrada. En el relato, la docente lo retomó al hablar de spikes, así que probablemente esperaba "US, épicas, temas y spikes" como PBI de distinta granularidad (inferido) | PPT_07 p. 36; RES_Completo p. 45 | Pl. L86 |
| Criterios de aceptación vs pruebas de aceptación | Criterios: alto nivel, intención, límites de la US. Pruebas: casos concretos que pasan y que fallan, derivados de los criterios y de la conversación | PPT_02 p. 39-48 | PDF p. 3 (ítem 12) |
| Definición de US, DoD, DoR e INVEST definiendo cada letra | Ver filas anteriores | PPT_02 p. 51; PPT_07 p. 16-17 | WA t1 |

## Trampas y errores que penalizan
- **"La US es una especificación".** No: no son especificaciones detalladas ni requerimientos de software; son expresiones de intención y requerimientos de usuario [PPT_02 p. 52, 59; RES_Completo p. 42].
- **Criterios ≠ pruebas de aceptación.** Los criterios no llevan detalles de implementación; los detalles van a las pruebas o a la documentación del equipo [PPT_02 p. 41-42].
- **Tema vs épica.** Para la cátedra (Cohn), el tema es una colección de US relacionadas y la épica es una US grande [PPT_02 p. 53]. No confundir el tema con los *Investment Themes* (temas de inversión de portfolio, RES_Completo p. 50-51).
- **Spike con "0 SP / no entra al sprint".** La PPT dice que son estimables y que se implementan en una iteración [PPT_02 p. 58]. No asegurar lo contrario.
- **Spike como regla.** Es la excepción: toda historia tiene incertidumbre [PPT_02 p. 58].
- **Velocidad.** Solo cuentan las US completas, no las parcialmente completas [PPT_03 p. 15]. No se estima en horas (PDF p. 14).
- **INVEST incompleto o letras mal dichas.** Es una de las preguntas más repetidas; la "V" es *Valuable* (valiosa) [PPT_02 p. 51].
- **DoR en la Guía Scrum.** La Guía 2020 no define formalmente un DoR: habla de ítems "listos para su selección" tras el refinamiento [LIB_Scrum_Guide p. 11]. El DoR es un acuerdo del equipo (la cátedra lo usa: PPT_07 p. 15-16).

## Erratas del material sobre este tema
- **RES_Breve_U1-U3:** pone los temas como más abstractos que las épicas, y dice que las cartas de poker van de 0 a 100 con tope 8 (ERRATAS). Correcto: PPT_02 p. 53 (tema = colección de US) y PPT_03 p. 18-20.
- **Serie de estimación:** CLASE_04 usa Fibonacci modificada (…13, 20). PPT_03 presenta la serie de Fibonacci (p. 18), pero el mazo de Planning Poker de p. 20 también usa valores modificados (½, 20, 40, 100), así que según ERRATAS **no hay contradicción real**.
- **RES_Completo p. 59:** dice que la estimación individual es mejor que la grupal; PPT_03 p. 5 dice lo contrario (mejor dinámica grupal) (ERRATAS).
- **RES_Resumen:** la sección titulada "Estimaciones en ambientes ágiles" tiene contenido de requerimientos y de US (TEMAS.md); solo trae contenido real de U2.2 y U2.3 (ERRATAS).
- **CLASE_03 §4 y CLASE_07 §3** glosan la V de INVEST como "Evaluable/Valiosa"; la PPT dice *Valuable* = con valor para el cliente [PPT_02 p. 51]. *(Discrepancia detectada al armar la ficha; no está en ERRATAS.)*
- **PDF p. 40** describe el tema como "meta de negocio macro que nuclea épicas", más cerca de *Investment Theme* que de la definición de la PPT. *(Detectado al armar la ficha.)*

## Dónde repasar (en orden)
1. PPT_02_Requerimientos_Agiles_User_Stories p. 11-61 (todo el bloque de requerimientos y US). Imágenes clave: p. 20 (resumen), p. 28 (tarjeta, frente y dorso) y p. 53 (stories, themes, epics).
2. PPT_07_Scrum_2020… p. 15-17 (DoR/DoD) y p. 36 (granularidad del backlog); PPT_03_Estimaciones_Agiles p. 4-15.
3. CLASE_03_Requerimientos-agiles-y-user-stories_Covaro §1-6; CLASE_07 §3.
4. Temas_que_mas_salen_en_el_final.pdf p. 39-40.
5. RES_Completo_2023 p. 38-51 (el desarrollo más completo: pilares, BRUF, JIT, tipos, US, INVEST, DoR, DoD, spikes, temas de inversión).
6. LIB_Cohn_2004_User_Stories_Applied p. 18-49 (caps. 1-2: 3C e INVEST), p. 50-97 (roles y proxies) y p. 98-109 (pruebas de aceptación).

## Huecos del material
- La hoja oficial de la bolilla no tiene contenido esperado, solo el título.
- PPT_02 p. 49-50 (DoR/DoD) son solo títulos: el contenido está en PPT_07 p. 16-17. Varias filminas son imágenes sin texto (p. 3-4, 12, 20, 28, 38 y 53).
- El paper de Leffingwell y Behrens (*A user story primer*), citado en PPT_02 p. 61 y en el programa, no está en la carpeta.
