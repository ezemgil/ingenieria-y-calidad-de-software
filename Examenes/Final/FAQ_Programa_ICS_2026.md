# FAQ del programa de Ingeniería y Calidad de Software (plan 2026)

Preguntas y respuestas cortas para preparar el coloquio, ordenadas por unidad y tema del programa vigente (`00_Programa/Planificacion_ICS_2026.pdf`, sección 10). En su mayoría, las preguntas salen de lo que el tribunal preguntó de verdad (relatos del final, planilla de bolillas, parciales); las que las fichas marcan como probables o que cubren puntos del programa sin relatos (por ejemplo gran parte de U1.1) se incluyen igual. Las respuestas salen de las fichas por bolilla, que ya citan las PPT de cátedra.

## Cómo leerlo

- Cada respuesta termina con la fuente entre corchetes: `PPT_08 p. 5` es el **índice de página del PDF** (el mismo de `_texto/`, y el que usa `Read` con `pages`). `§` indica una sección de un apunte `.md`.
- **Autoridad ante contradicciones:** PPT de cátedra > Guía oficial (Scrum, Kanban) > bibliografía > apunte de clase (CLASE_) > resumen de alumno (RES_) > PDF de "temas que más salen".
- Marcas:
  - 🔥 se repregunta seguido en el final (🔥🔥 es de lo más repetido del corpus).
  - ⚠️ trampa o errata: la respuesta dada es la de la cátedra y se aclara dónde chocan los apuntes.
  - 🕳️ **sin material de cátedra**: la respuesta es lo único que hay (resumen, bibliografía) o directamente no hay nada. No lo completé con conocimiento propio.
- Los conteos ("24 coloquios") son aproximados: la planilla es colaborativa y tiene sesgo de autoselección.
- Siglas de los relatos: `Pl. L12` = línea 12 de la planilla de temas sorteados; `WA t5` = testimonio 5 del WhatsApp; `PDF p. N` = `Temas_que_mas_salen_en_el_final.pdf`; `P1` = parcial 1.

## Qué priorizar

El tribunal sortea una bolilla y, si va bien, pide 2 temas más. Los "comodines" que más aparecen como 2º o 3er tema (sobre 89 relatos):

| Tema | Veces | Dónde está en este FAQ |
|---|---|---|
| SCM (con **línea base**, la pregunta más repetida de todo el corpus) | 30 + 6 como bolilla | U3.1 y U3.2 |
| Scrum, Nexus y métricas ágiles | 28 | U2.5 |
| Kanban | 25 | U2.6 |
| Prácticas continuas | 25 | U3.3 y U3.4 |
| Testing ágil (la bolilla más sorteada, con los cuadrantes) | 13 + 13 | U4.6 |

## Respuestas donde los apuntes se contradicen (usá la de la cátedra)

| Tema | Dar esta respuesta | No la de |
|---|---|---|
| Eficiencia del ciclo de proceso (Kanban) | **Touch time / Elapsed time** (PPT_10 p. 46, PPT_11 p. 18) | Touch / Lead (apuntes y PDF) |
| Wideband Delphi | Feedback **anónimo** vía coordinador (PPT_06 p. 15) | Discusión abierta (CLASE_04) |
| CMMI | Se **evalúa**, no se certifica; capacidad **0-5** (PPT_12 p. 43, 45) | "Certificar Nivel 5" (CLASE_14); 0-3 (PDF) |
| Auditoría física (PCA) | Verifica que lo especificado en la **línea base** se logró (PPT_01 p. 45-46; PPT_14 p. 10) | "Revisa la estructura del repositorio y los nombres" |
| Configuración | Conjunto de ICs con sus versiones en un momento dado (PPT_01 p. 21) | "Foto del repositorio" |
| Error / defecto / falla | **Definición de la cátedra** (PPT_13 p. 8): error = misma etapa, defecto = pasó a otra etapa, falla = genérico | IEEE / ISTQB (error = equivocación humana) |
| Nexus | Aproximadamente 3-9 equipos; el PO es **uno solo**, sin diferencia con Scrum (Pl. L126) | "3 a 10"; tabla de diferencias del PO |
| Adaptación en Scrum | Todos los eventos; destacar Review (producto) y Retro (proceso); la Daily también adapta el Sprint Backlog | Solo "Daily" (el tribunal la marcó mal en Pl. L86) |
| Spike | **Sí entra al sprint**: es estimable, demostrable y aceptable (PPT_02 p. 58) | "No, tiene 0 SP" |
| Refinamiento | **Actividad** de Scrum (en Nexus se formaliza como evento) | "5º evento" (RES_Completo) |
| Blue/Green | Conmutación **total** del tráfico; lo gradual es Canary | RES_Completo p. 103 |
| Métricas básicas | Tamaño, esfuerzo, **calendario**, defectos (PPT_11 p. 4) | Con "costos" (RES_Completo p. 24) |
| MMF vs MVF | El "mini-MVP" es el **MVF** (PPT_04 p. 13, 20) | RES_Completo p. 89, RES_Breve |
| No Silver Bullet | **1987** (PPT_00 p. 4) | 1986 (CLASE_01) |
| Cascada dentro de un sprint | No existe | |
| Velocidad | Se calcula, solo US completas, nunca en horas | "Se estima" |

## Cobertura del programa

Cada ítem del programa analítico tiene al menos una pregunta. Los ítems con material de cátedra escaso o nulo están marcados con 🕳️ dentro de cada tema:

- **Sin material de cátedra:** U3.3 y U3.4 (no hay PPT; solo CLASE_06 §3, Sommerville y resúmenes), SAFe, SPICE (solo se nombra), ISO 9001/12207/90003, Lean UX y Design Thinking (solo una mención en Gothelf y un resumen), auditorías al grupo de calidad.
- **Material parcial:** Nexus (sin la Guía Nexus), LeSS (solo un resumen con errores), criterios de elección de ciclos de vida, ejemplos de proyectos fallidos y exitosos, técnicas de caja blanca, planificación de pruebas, BDD/ATDD, Scrumban, throughput y CFD de Kanban.
- **Filminas que son solo imagen** (hay que rasterizarlas para verlas): PPT_01 p. 23, 31, 32, 51, 54; PPT_02 p. 3-4, 49-50; PPT_07 p. 5-6, 10-12, 30-38; PPT_08b p. 4-12 y 15-21; PPT_10 p. 6, 14, 42.

Fuentes complementarias: `Examenes/Final/Fichas/` (guion de exposición por bolilla), `_index/EXAMENES.md` (todas las preguntas con frecuencias) y `_index/ERRATAS_Y_HUECOS.md`.

---
# U1: Ingeniería de Software en Contexto

> Marcas: 🔥 = se repregunta seguido en el final · ⚠️ = trampa o errata (se usa la versión de la cátedra) · 🕳️ = sin material de cátedra.
> Citas `PPT_00 p. N` = índice de página del PDF (coincide con `_texto/`).

---

## U1.1 La disciplina de Ingeniería de Software
*(Sorteada 1 vez, repreguntada 0 veces: tema de baja frecuencia, pero es la base de todo lo demás.)*

**P: ¿Qué es el software?**
Programas **más** la documentación que los acompaña; no es solo código. Tipos: de sistema, utilitarios y de aplicación. [PPT_00 p. 2; CLASE_01 §1] ⚠️ Decir siempre "y documentación".

**P: ¿Por qué no se puede comparar el software con la manufactura?**
Cinco razones de la filmina: (1) es menos predecible, (2) no hay producción en masa (casi ningún producto es igual a otro), (3) no todas las fallas son errores, (4) no se gasta, (5) no lo gobiernan las leyes de la física. [PPT_00 p. 3]
⚠️ CLASE_01 §1 da solo 4 (omite "no todas las fallas son errores"). Usar las 5 de la PPT.

**P: ¿Qué es la Ingeniería de Software?**
Definición de Parnas (PPT): construcción multipersona de software multiversión. En términos generales, la disciplina que abarca todos los aspectos de la producción de software, de la especificación al mantenimiento. [PPT_00 p. 13; RES_Completo p. 7]

**P: ¿Qué distingue a la IS de otras ingenierías?**
El producto es intangible (opción marcada correcta en un parcial). [RES_Completo p. 17]

**P: ¿Qué fue la crisis del software?**
Se plantea en la conferencia de la OTAN de 1968: software con defectos, caro y fuera de plazo; ahí nace el término "ingeniería de software". Síntomas: no satisface al cliente, difícil de extender, mala documentación, mala calidad, excede tiempo y costo. [PPT_00 p. 4, 7; RES_Completo p. 7]

**P: ¿Cuáles son los hitos históricos?**
1968 OTAN · 1975 *Mythical Man-Month* · 1987 *No Silver Bullet* · 1989 Humphrey · 1991 CMM · 2000 CMMI · 2001 Manifiesto Ágil · 2003 Lean Software Development. [PPT_00 p. 4]
⚠️ *No Silver Bullet*: la PPT dice 1987; CLASE_01 y el nombre del archivo de Brooks dicen 1986. **Para el examen, 1987.**

**P: ¿Qué dice la Ley de Brooks?**
Agregar gente a un proyecto atrasado lo atrasa más (falacia del mes-hombre: personas y meses no son intercambiables). [CLASE_01 §2; LIB_Brooks_1995 p. 24-39]

**P: ¿Qué dice *No Silver Bullet*? ¿Qué son las dificultades esenciales y las accidentales?**
No hay una única innovación que, por sí sola, mejore en un orden de magnitud la productividad. Esenciales (inherentes al software): **complejidad, conformidad, mutabilidad e invisibilidad**. Accidentales (de la producción): se atacaron con lenguajes de alto nivel, time-sharing y entornos integrados. Las esenciales no se resuelven con herramientas. [PPT_00 p. 4; LIB_Brooks_1986 p. 2-6]
Salieron 5 veces en parciales/recuperatorios.

**P: ¿Qué ataques a la esencia propone Brooks?**
Comprar antes que construir, refinamiento de requisitos y prototipado rápido, desarrollo incremental ("hacer crecer, no construir") y grandes diseñadores. [LIB_Brooks_1986 p. 12-16]

**P: ¿Por qué fracasan o tienen éxito los proyectos? (porcentajes)**
Éxito: involucramiento del usuario (15,9 %), apoyo gerencial, requerimientos claros, planeamiento. Fracaso: requerimientos incompletos (13,1 %), falta de involucramiento, falta de recursos. Conclusión de la cátedra: **saber programar no alcanza**. [PPT_00 p. 10-12]

**P: ¿Qué es el SWEBOK?**
Cuerpo de conocimiento de IS de IEEE, v3 (2014), con 15 áreas de conocimiento. [PPT_00 p. 14-15]
🕳️ La lista de las 15 áreas está en imagen: no hay fuente de texto en la carpeta. ⚠️ No confundir las 15 áreas con los 3 grupos de disciplinas.

**P: ¿Qué disciplinas conforman la IS?** 🔥 (se enlaza con SCM, métricas y calidad)
Tres grupos [PPT_00 p. 16]:
- **Técnicas:** requerimientos, análisis y diseño, construcción, prueba, despliegue.
- **De gestión:** planificación de proyecto y monitoreo y control de proyectos.
- **De soporte:** gestión de configuración, aseguramiento de calidad y métricas.

De las técnicas la materia profundiza solo testing; de gestión, planificación tradicional y marcos ágiles; de soporte, QA, SCM y métricas. [CLASE_01 §6]

**P: ¿Por qué las de soporte son "paraguas"?**
Porque son transversales a todo el proyecto y acompañan al producto durante todo su ciclo de vida (ejemplo: SCM). [PPT_01 p. 9-10]

**P: ¿Monitoreo y control es de gestión o de soporte? ¿Y métricas?**
Monitoreo y control: **gestión**. Métricas: **soporte**. No mezclar. [PPT_00 p. 16]

**P: ¿Testing es disciplina técnica o de soporte?** ⚠️
PPT_00 p. 16 lo ubica en las técnicas ("Prueba"); PPT_01 p. 10 dibuja "Prueba de software" dentro de soporte, junto al control de calidad. Responder "técnica" y aclarar que, como actividad de control de calidad, también aparece en el diagrama de soporte.

**P: ¿Cómo se relacionan estas disciplinas con CMMI?**
Las categorías de áreas de proceso de CMMI (Administración de proyectos, Soporte, Administración de procesos, Ingeniería) reflejan la misma división. [PPT_12 p. 50]

**P: Ejemplos de proyectos fallidos y exitosos.**
🕳️ En la PPT son imágenes (p. 8-9: errores costosos, Toyota Prius). Solo hay material de alumnos: Ariane 5 como falla costosa (RES_Moreno p. 4); éxitos GNU/Linux, Firefox, Apache y fracasos Steam Machine, Ubuntu Unity, Diaspora (RES_Resumen). Si los usás, aclará que son ejemplos propios.

**P: ¿Qué son los mitos del software? ¿Cuáles son los atributos del buen software?** *(bibliografía, no PPT)*
Pressman cap. 1 (mitos de administración, cliente y profesional: p. 42-48) y Sommerville cap. 1 (atributos esenciales del buen software y ética: p. 21-34). Material de apoyo, no figura en las filminas de cátedra.

---

## U1.2 Ciclos de vida y procesos de desarrollo
*(Bolilla 10005 y 10006. Sorteada 2 + 6 veces; repreguntada ~5 veces.)*

**P: ¿Qué es un proceso de software?**
Proceso (IEEE): secuencia de pasos ejecutados con un propósito. Proceso de software (Sw-CMM): actividades, métodos, prácticas y transformaciones que se usan para desarrollar o mantener software y sus productos asociados. Debe modelarse explícitamente para poder administrarse. [PPT_00 p. 17-18]

**P: ¿Qué integra un proceso?**
Procedimientos y métodos; personas (habilidades, entrenamiento, motivación); herramientas y equipos. [PPT_00 p. 18]

**P: ¿Qué es un proceso definido?** 🔥
Inspirado en las líneas de producción: asume que repetir el mismo proceso da los mismos resultados (mismas entradas, mismas salidas); administración y control por **predictibilidad**. [PPT_00 p. 20-21]

**P: ¿Qué es un proceso empírico?** 🔥
Asume variables cambiantes: repetirlo puede dar resultados distintos; control por **inspecciones frecuentes y adaptación**; funciona bien con trabajo creativo y complejo. Patrón: asumir → construir → retroalimentar → revisar → adaptar. [PPT_00 p. 23-24]

**P: ¿Cuál es el ejemplo de Irvine?**
Sembraron pasto, esperaron un año, miraron por dónde la gente había hecho caminitos y ahí construyeron las sendas: primero la experiencia, después la definición. Es la metáfora del enfoque empírico. [PPT_00 p. 19]

**P: ¿Cuáles son los pilares del empirismo y en qué evento de Scrum se aplican?** 🔥
Transparencia, inspección, adaptación. Todos los eventos de Scrum son oportunidad de inspeccionar y adaptar: la Review (producto y backlog), la Retrospectiva (proceso) y la Daily (plan del sprint). [PPT_07 p. 2-3; LIB_Scrum_Guide p. 4-5, 10]
⚠️ En un relato (Pl. L86) el tribunal consideró incorrecto "adaptación = Daily" y esperaba Sprint Review. La Guía 2020 dice que la Daily también adapta el Sprint Backlog. **Mencionar las dos y aclarar el foco de cada una.**

**P: Ventajas y desventajas de cada uno.**
Definido: + previsibilidad y control, sirve con requerimientos estables y sistemas críticos; − no se adapta al cambio y en software la repetibilidad no se cumple. Empírico: + maneja complejidad y cambio, feedback temprano; − menos previsibilidad a largo plazo, depende de equipos maduros. [RES_Completo p. 12-13; CLASE_01 §5]
⚠️ La PPT no lista ventajas/desventajas: es una síntesis. Pregunta real en Pl. L30.

**P: ¿Qué extrapola el proceso definido?**
"La experiencia" (aceptado por el tribunal, Pl. L107): traslada lo aprendido (datos históricos) de un proyecto a otro. Para el empírico, la experiencia no se extrapola. [RES_Completo p. 13, 52]

**P: ¿Qué es un ciclo de vida? ¿Qué diferencia hay con un proceso?** 🔥 (5 relatos)
Ciclo de vida: serie de pasos por los que progresa un producto o un proyecto. El ciclo de vida del proyecto es **una representación del proceso**: especifica las fases y su orden. El proceso agrega cómo, quién y con qué. [PPT_00 p. 18, 25, 27; CLASE_01 §4]
⚠️ No son sinónimos (opción incorrecta en parcial). El PDF de "temas que más salen" (p. 41) rotula al proceso como "el Qué" y al ciclo de vida como "el Cómo", y CLASE_01 dice lo contrario: **usar la frase de la PPT**.

**P: ¿Ciclo de vida del producto vs del proyecto?**
El del producto es más largo (idea, plan de negocio, … operación, actualización, retiro) y contiene uno o varios ciclos de proyecto (fases inicial, intermedia, final). [PPT_00 p. 26; RES_Completo p. 9]

**P: ¿Tipos de ciclos de vida?** 🔥
Secuencial (fases en orden; requiere requerimientos claros y estables), iterativo/incremental (cada iteración da un incremento funcional que se evalúa con el cliente) y recursivo (espiral, orientado a reducir riesgos). Modelos concretos: cascada, entrega por etapas, espiral, evolutivo, prototipado. [PPT_00 p. 28; RES_Completo p. 9-16]
⚠️ Recursivo no es lo mismo que iterativo/incremental.
🕳️ Los modelos concretos solo están en material de alumno y en Pressman p. 53-74 / Sommerville p. 45-73 (la PPT remite a McConnell, *Rapid Development* cap. 7, que no está en la carpeta).

**P: ¿Qué ciclos admite cada tipo de proceso?** 🔥
El definido admite cualquiera (cascada o PUD iterativo). El empírico, **solo iterativo-incremental**. [Temas que más salen p. 42; RES_Completo p. 14]
⚠️ RES_Completo p. 13 dice "se suele recomendar" (más flojo): tomar la versión de la cátedra.

**P: ¿Cómo se aplica el iterativo-incremental en uno y otro?** 🔥
Definido (ej. PUD): **alcance fijo** por iteración, se estima el tiempo. Empírico (Scrum): **tiempo fijo** (timebox), alcance variable; se inspecciona y adapta al final. [CLASE_02 §6]
⚠️ Siempre decir "tiempo fijo vs alcance fijo": en dos parciales el docente marcó "Incompleta" una respuesta que no lo aclaraba.

**P: PUD y Scrum son iterativos e incrementales, ¿en qué se diferencian?**
No alcanza con "definido vs empírico" (WA t9: "faltaba algo respecto a las actividades"). Agregar alcance fijo vs tiempo fijo, y que en PUD el proceso prescribe actividades/flujos de trabajo mientras Scrum no prescribe técnicas (marco deliberadamente incompleto).
⚠️ Lo de "actividades" es inferencia: la respuesta exacta del tribunal no está registrada.

**P: ¿Se puede tener un ciclo en cascada dentro de un sprint?**
No: la gestión ágil se alimenta de retroalimentación continua y la cascada la entrega tarde; en el sprint, análisis, desarrollo e integración ocurren juntos. [Temas que más salen p. 42]

**P: ¿Cómo influye el ciclo de vida en la administración del proyecto?**
Definir el proceso y el ciclo de vida es una actividad de la planificación; según el ciclo cambian el plan de entregas, el control y el manejo de cambios. [PPT_05 p. 31, 34; RES_Completo p. 11]

**P: ¿Criterios para elegir un ciclo de vida?**
Claridad y estabilidad de requerimientos (incertidumbre), necesidad de entregas tempranas, nivel de riesgo, tamaño/complejidad, posibilidad de validar con el cliente. Requerimientos claros y estables → secuencial; volátiles o entregas tempranas → iterativo; sistemas grandes y riesgosos → recursivo. [RES_Completo p. 13-14; Sommerville p. 80-81]
🕳️ No hay filmina propia para este punto del programa: es síntesis de RES y bibliografía.

**P: ¿Cuándo conviene proceso definido y cuándo empírico?**
Definido: sistemas críticos o requerimientos estables. Empírico: requerimientos cambiantes, dominios complejos y creativos. [RES_Completo p. 12-13]

**P: ¿"Lo empírico" significa no planificar?**
No: se planifica en múltiples niveles y ser ágil no es ser indisciplinado. [PPT_07 p. 28; PPT_02 p. 9-10]

---

## U1.3 Vínculo proceso–proyecto–producto
*(Bolilla 10007 "Componentes de un proyecto" cubre U1.3 + planificación de U2.1. Repreguntada 3 veces como "las 3 P".)*

**P: ¿Cuál es el vínculo proceso-proyecto-producto ("las 3 P")?** 🔥
El proceso (teórico) se **adapta** al proyecto; al proyecto se **incorporan personas**; las **herramientas** automatizan el proceso; el resultado es el **producto**. [PPT_05 p. 15]
⚠️ Si preguntan "las cuatro P": Pressman habla de personal, producto, proceso y proyecto (LIB_Pressman p. 581-583); el diagrama de la cátedra tiene proceso, proyecto, producto, personas y herramientas. Decir las dos.

**P: ¿Qué es un proyecto y qué características tiene?**
Esfuerzo temporal, orientado a objetivos (que guían, no ambiguos, alcanzables), de duración limitada (una línea de producción no es un proyecto), con tareas interrelacionadas basadas en esfuerzos y recursos, y único. [PPT_05 p. 16-20]
⚠️ CLASE_02 y RES dicen "alcanzables y medibles"; la PPT dice "no ambiguos" y "alcanzables". Decí los tres aclarando qué nombra la PPT.

**P: ¿Qué es la administración de proyectos?**
"Tener el trabajo hecho" en tiempo, presupuesto y cumpliendo requerimientos: aplicar conocimientos, habilidades, herramientas y técnicas. [PPT_05 p. 22]

**P: ¿Qué complejidades tiene el proyecto de software?**
Producto intangible, proyectos excepcionales, procesos variables. [RES_Completo p. 16-17]

**P: ¿Qué es la triple restricción? ¿Cómo cambia en ágil?** 🔥
Alcance/objetivos, tiempo y costo; su balance determina la calidad y lo balancea el líder de proyecto. Tradicional: alcance fijo, se negocian tiempo y costo. Ágil: tiempo (y recursos) fijo, alcance variable priorizado por valor. [PPT_05 p. 23-25; CLASE_02 §6; CLASE_03 §2]
⚠️ La calidad no es una cuarta variable negociable: es el resultado del balance.
Ejemplo de parcial (10/10): si el cliente fija el presupuesto, identificar la variable fija (costo) y negociar alcance y/o tiempo (entregas parciales).

**P: ¿Qué es el líder y el equipo de proyecto?**
Líder: rol de gestión que planifica, controla, balancea la triple restricción e interactúa con cliente, gerencia, equipo y subcontratistas. Equipo: grupo pequeño con conocimientos diversos y sinergia, mutuamente responsable. [PPT_05 p. 23, 27-28]

**P: ¿Cuál es el ciclo de vida de un proyecto y cómo se relaciona con el del producto?**
Fases inicial, intermedia y final, dentro del ciclo de vida del producto, que es más largo. [PPT_05 p. 9-10; PPT_00 p. 26]

---

# U2: Gestión Lean-Ágil de Productos de Software

> Marcas: 🔥 = se repregunta seguido · ⚠️ = trampa o errata (se usa la versión de la cátedra) · 🕳️ = sin material de cátedra.

---

## U2.1 Gestión tradicional: planificación, métricas y estimaciones
*(Bolillas 10003 Métricas (8 sorteos), 10004 Estimaciones (5), 10007 Componentes de proyecto (5). U2.1 se repregunta 15 veces.)*

### Plan de proyecto y planificación

**P: ¿Qué es el plan de proyecto y para qué sirve?** 🔥
La hoja de ruta del proyecto: documenta qué, cuándo, cómo y quién. Es un documento vivo. "Planning is everything, plans are nothing": lo que vale es planificar, el plan cambia. [PPT_05 p. 21, 29-30; CLASE_02 §4]

**P: ¿Cuáles son las actividades de planificación (qué tiene el plan)?** 🔥
Ocho [PPT_05 p. 31]: (1) alcance, (2) proceso y ciclo de vida, (3) estimación, (4) gestión de riesgos, (5) asignación de recursos, (6) programación, (7) definición de controles, (8) definición de métricas.
⚠️ CLASE_02 §4 lista solo 5. Usar las 8 de la PPT. Y **no omitir monitoreo y control** (en WA t9 insistieron hasta que apareció).

**P: ¿Alcance de producto vs alcance de proyecto? ¿Contra qué se mide cada uno?**
Producto: características y funciones del producto, se mide contra la ERS. Proyecto: todo el trabajo (y solo el trabajo) necesario para entregarlo, se mide contra el plan de proyecto. [PPT_05 p. 32-33]

**P: ¿Qué se estima en la planificación?**
Tamaño, esfuerzo, calendario, costo y recursos críticos, en ese orden. [PPT_05 p. 35]

**P: ¿Qué es un riesgo? ¿Qué es la exposición al riesgo? ¿Cómo se gestionan?**
Riesgo: problema esperando para suceder (evento que podría comprometer el éxito). Exposición = probabilidad × impacto; sirve para priorizar. Gestión: identificar, analizar, planificar, seguimiento y control, durante todas las fases. [PPT_05 p. 36-37; CLASE_02 §8]
Actitudes frente al riesgo (negación, reactiva, proactiva con mitigación y contingencia): están en RES_Completo p. 22-23, no en la PPT. 🕳️

**P: ¿Qué es monitoreo y control?** 🔥
Comparar lo planificado contra lo real para corregir desvíos a tiempo. Un proyecto se atrasa "de a un día por vez" (Brooks). [PPT_05 p. 44-47]

**P: ¿Causas de éxito y de fracaso de un proyecto?**
Éxito: monitoreo y feedback, misión/objetivo claro, comunicación. Fracaso: mala definición del problema, planificar con datos insuficientes, no seguir el plan, estimar sin datos históricos, nadie a cargo. [PPT_05 p. 48-49]

**P: ¿Existe el plan en ágil? ¿En qué se diferencia?** 🔥
Sí: se planifica en múltiples niveles (estrategia, portfolio, producto, release, iteración, día). Lo importante es planificar, no el documento. En tradicional: plan único al inicio, alcance fijo, controlado por el líder. [PPT_07 p. 28; PPT_05 p. 21]

**P: ¿Qué costo tiene volver a replanificar en un proceso tradicional (definido)?** 🕳️
El material de cátedra no cuantifica ni desarrolla el costo de replanificar. Lo único que hay: el plan se confecciona al inicio, cuando la incertidumbre es mayor, pero es un documento vivo que se actualiza al ganar conocimiento [CLASE_02 §4]; en lo tradicional el calendario completo se arma al inicio y se modifica después [Sommerville p. 644]; el argumento contra el desarrollo dirigido por un plan es que muchas decisiones tempranas deben revisarse, y retrasar decisiones evita retrabajo [Sommerville p. 641]. Pressman: la planeación es iterativa y se repite tras cada incremento [Pressman p. 116]. Nada de esto afirma que replanificar sea caro ni por qué: eso sería razonamiento propio.

**P: ¿Qué es la WBS/EDT?** 🕳️
Descomposición jerárquica del trabajo para estimar de abajo hacia arriba. Solo figura en el PDF de temas (p. 4, 10) y en McConnell p. 144-165; sin filmina de cátedra.

### Métricas

**P: ¿Qué es una métrica y para qué sirve?** 🔥 (se pregunta en casi todos los coloquios que tocan el tema)
Número objetivo que indica la presencia o el grado de un atributo de lo medido (proceso, proyecto o producto). Se mide para controlar el proyecto, predecir (estimar), evaluar y mejorar. [RES_Completo p. 76; PPT_11 p. 6] ⚠️ La PPT no define "métrica": la definición viene del resumen.

**P: ¿Qué hay que tener en cuenta al medir?**
Medir cuesta: solo se mide lo que aporta ("mantenelo simple"); la precisión debe ser la necesaria (no medir en milímetros si estás a millas); y **no se mide a las personas** (si no, maquillan los valores). [PPT_11 p. 6; CLASE_13 §4]

**P: ¿Cuáles son los dominios de métricas? Dame un ejemplo de cada uno.** 🔥
Proceso (estratégicas, públicas y despersonalizadas, ej.: desvío promedio de estimaciones en la organización), proyecto (tácticas, privadas, ej.: horas reales vs estimadas del proyecto X) y producto (técnicas, ej.: densidad de defectos de la versión 1.0). Las de proyecto, consolidadas y despersonalizadas, forman las de proceso. [PPT_11 p. 3; PPT_05 p. 39; RES_Completo p. 76-78]

**P: ¿Cuáles son las métricas básicas tradicionales?** 🔥
**Tamaño, esfuerzo, tiempo (calendario) y defectos.** Tamaño y defectos son de producto; esfuerzo y calendario, de proyecto. [PPT_11 p. 4; PPT_05 p. 40]
⚠️ **No te dejan seguir sin "calendario"** (Pl. L119). RES_Completo p. 24 le suma "Costos": no es de la PPT.

**P: ¿Qué son las métricas "por rol" (el sueño del pibe)?**
Al desarrollador, al equipo y a la organización les interesan métricas distintas: esfuerzo, cobertura y defectos de unit test; tamaño, staffing y volatilidad de requerimientos; tiempo calendario, presupuesto y precisión de las estimaciones. [PPT_11 p. 5]

**P: Diferencia entre métrica y estimación. ¿Contra qué se miden las métricas?** 🔥
La estimación predice un valor futuro (con incertidumbre; no es plan ni compromiso). La métrica mide lo real. Las métricas se comparan contra lo estimado y lo planificado (monitoreo y control) y las históricas alimentan futuras estimaciones. [PPT_06 p. 3; PPT_05 p. 44-47]

**P: ¿Qué métricas hay en ágil y en Lean?** → Ver U2.5 (velocidad, capacidad, RTF, burndown) y U2.6 (lead, cycle y touch time, eficiencia).

**P: ¿Qué métricas de producto hay (en cualquier enfoque)?**
Tamaño (LOC, casos de uso, features, requerimientos, clases, puntos de historia) y defectos (cobertura, defectos por severidad, densidad de defectos). [PPT_11 p. 21]

**P: Resumen comparativo por enfoque.**
Tradicional: tamaño/esfuerzo/tiempo/defectos. Ágil: velocidad, capacidad, RTF. Lean: lead, cycle, touch time y eficiencia. Se comparan "para entender, no para juzgar". [PPT_11 p. 20-22]
⚠️ PPT_11 p. 20 pone "esfuerzo, tiempo, costos, defectos" como tradicionales; las **básicas** son las de p. 4. No mezclar las dos listas.

### Estimaciones tradicionales

**P: ¿Qué es una estimación? ¿Es lo mismo que un plan o un compromiso?** 🔥
Predicción de tiempo, costo, esfuerzo o tamaño bajo incertidumbre; por definición no es precisa. La estimación es la entrada del plan; el plan suma restricciones de negocio; ninguna de las dos es un compromiso. [PPT_06 p. 3; CLASE_04 §1]

**P: ¿Qué es el cono de incertidumbre?**
El error de estimación es enorme al inicio (0,25x a 4x) y se reduce con el avance del proyecto. [PPT_06 p. 4; McConnell p. 64-85]

**P: ¿Cuál es la secuencia de estimación tradicional?**
Tamaño → esfuerzo (horas-persona lineales) → calendario → costo (más recursos críticos). Un error de tamaño se propaga a todo lo demás, por eso el tamaño va primero. [PPT_05 p. 35; CLASE_04 §2]

**P: ¿Qué métodos y técnicas de estimación hay?**
Por experiencia, recursos, mercado, componentes/proceso y algorítmicos. Técnicas: contar (antes de juzgar, contar lo que se pueda), datos históricos (métricas reales, no estimaciones), juicio experto, optimista-pesimista-habitual y Wideband Delphi. [PPT_06 p. 6-17]

**P: ¿Cómo funciona la estimación optimista-pesimista-habitual (PERT)?**
(o + 4h + p) / 6. "Un buen comienzo, pero un pésimo final": sirve para arrancar, no como resultado final. [PPT_06 p. 13]

**P: ¿Qué es Wideband Delphi?** ⚠️
Estimación grupal iterativa con un coordinador y **feedback anónimo** hasta converger. [PPT_06 p. 14-16]
⚠️ CLASE_04 §3 lo describe como discusión abierta: es errata. Y para la cátedra la estimación grupal suele ser mejor que la individual (RES_Completo p. 59 dice lo contrario: errata).

**P: ¿Cuál es la fuente de error más común?**
Las actividades omitidas; se compensan con buffers. [PPT_06 p. 17]

**P: Estimaciones: ¿qué se estima, en qué unidad, quién y cuándo? (tradicional vs ágil)** 🔥
Tradicional: tamaño (casos de uso, puntos de función), esfuerzo (horas-persona), calendario y costo; lo hace el líder o un experto; al inicio y cuando cambia el alcance. Ágil: tamaño relativo en story points; lo hace el equipo; en cada iteración. [RES_Completo p. 21, 59-60; PPT_03 p. 4-5]
⚠️ Responder solo "se estima a medida que avanza" recibió 4/15; estimar en horas y cantidad de requerimientos para un proyecto ágil recibió 0/15. Siempre responder las cuatro partes.

**P: Puntos de función, COCOMO, PERT/CPM.** 🕳️
Sin filmina de cátedra; solo en el PDF de temas (p. 10), Pressman p. 626-638 y Sommerville p. 651-668. Si no los dominás, no los menciones.

---

## U2.2 Manifiesto Ágil y filosofía Lean
*(Bolilla 10015 Lean y Ágil: 6 sorteos.)*

**P: ¿Qué es "ágil"?** 🔥
Una **ideología** con principios definidos; no es metodología ni proceso. Los frameworks (Scrum, Kanban) la implementan. Definición de Fowler: compromiso útil entre ningún proceso y demasiado proceso; adaptable (en vez de predictivo) y orientado a las personas. [PPT_02 p. 5-7]
⚠️ "Ágil es una metodología" es respuesta incorrecta.

**P: ¿En qué se basa lo ágil?**
En un proceso de control empírico: decidir a partir de la experiencia y lo observado, no en predecir. Pilares: transparencia, inspección y adaptación. [PPT_07 p. 2-3]

**P: ¿Cuáles son los valores del Manifiesto Ágil?** 🔥
Individuos e interacciones sobre procesos y herramientas · software funcionando sobre documentación extensiva · colaboración con el cliente sobre negociación contractual · responder al cambio sobre seguir un plan. Se priorizan lo de la izquierda **sin anular** lo de la derecha. [PPT_07 p. 5; RES_Completo p. 29-30]
🕳️ La filmina del Manifiesto es una imagen: el texto sale del resumen.

**P: ¿Cuáles son los 12 principios?**
Satisfacer al cliente con entregas tempranas · aceptar cambios aun tarde · entregar seguido · negocio y técnicos juntos · individuos motivados · comunicación cara a cara · software funcionando como medida de progreso · ritmo sostenible · excelencia técnica · simplicidad · equipos autoorganizados · reflexionar y ajustar. [PPT_07 p. 6]

**P: ¿Qué diferencia hay entre valores, principios y prácticas?**
Valores = creencias; principios = modelos mentales; prácticas = comportamientos. [PPT_07 p. 49; CLASE_03 §1]

**P: ¿Ser ágil o hacer ágil?**
Aplicar ceremonias no te hace ágil: hay que adoptar los valores. Ágil no es indisciplina ni "no documentar". [CLASE_07 (conclusión); PPT_02 p. 9-10; RES_Completo p. 29, 157]

**P: ¿Qué es Lean? ¿Cuál es su origen y objetivo?** 🔥
Filosofía de origen Toyota: maximizar el valor para el cliente con el mínimo de recursos; lo que no agrega valor es desperdicio. [CLASE_12 §1; RES_Completo p. 35]

**P: ¿Cuáles son los 7 principios Lean?** 🔥
(1) Eliminar desperdicios, (2) amplificar el aprendizaje, (3) embeber integridad conceptual, (4) diferir compromisos, (5) dar poder al equipo, (6) ver el todo, (7) entregar lo antes posible. [PPT_10 p. 3]
⚠️ Los dos libros de Poppendieck nombran distinto los 7 principios (2003 vs 2006). Las PPT siguen la versión 2003: usar los nombres de PPT_10 p. 3. En un relato lo cortaron tras dos principios: llevarlos de memoria.

**P: ¿Qué es un desperdicio? ¿Tipos y ejemplos en software?** 🔥
Tipo 1: necesario (minimizar); tipo 2: puro (evitar). En el trabajo del conocimiento: trabajo parcialmente terminado, características extra, proceso extra, cambio de tareas / transferencia de conocimiento, esperas, cambio de contexto, defectos, talento no utilizado. [PPT_10 p. 5-7]
⚠️ Hay dos listas de desperdicios en la misma PPT (p. 4 producción y p. 7 conocimiento). Para software, usar la de p. 7.

**P: ¿Qué es "diferir compromisos"? ¿Cómo se relaciona con ágil?**
Postergar las decisiones irreversibles hasta el último momento responsable, cuando hay más información, sin caer en parálisis por análisis. En ágil se ve en el product backlog (nunca está al 100 %) y se liga a los principios 2 (aceptar cambios) y 10 (simplicidad). [CLASE_12 §1; RES_Completo p. 37]

**P: ¿Qué es "Just in Time"?**
Producir o analizar justo antes de que se necesite ("analizá cuando lo necesites, no antes"). [PPT_02 p. 15; RES_Completo p. 35]

**P: ¿Cuáles son los roles en Lean?**
No hay roles definidos: Lean es una filosofía, no un framework. (Respuesta registrada en Pl. L124.)

**P: Diferencias y similitudes entre Lean y Ágil.** 🔥
Similitudes: foco en el valor para el cliente, personas motivadas, adaptación al cambio, calidad y mejora continua. Diferencias: Lean es anterior y general (toda la organización), optimiza el flujo y elimina desperdicio; ágil es específico del software y se centra en adaptación y colaboración. [RES_Completo p. 37; PDF p. 28-29]
🕳️ Ninguna PPT los compara explícitamente.
⚠️ "Lean considera desperdicio a las estimaciones" (PDF p. 29) es demasiado absoluto: en Lean las estimaciones son opcionales y a veces pueden volverse desperdicio (RES_Completo p. 59).

**P: ¿Cómo se relacionan Lean, Kanban y Scrum?**
Lean da el sustento (desperdicio, flujo); Kanban lo aplica (visualiza el flujo, limita WIP, pull, JIT); Scrum vs Kanban: timebox vs flujo, roles prescriptos vs no. [CLASE_12 §2; RES_Completo p. 37, 156]

**P: ¿Cuándo es aplicable ágil (Cynefin)?** 🕳️
Solo aparece en RES_Completo p. 33 (contexto complejo); el *Cynefin mini book* está escaneado y sin transcribir.

---

## U2.3 Requerimientos ágiles: User Stories
*(Bolilla 10013: 3 sorteos; 14 repreguntas. INVEST y DoR/DoD son de lo más preguntado.)*

**P: ¿Por qué existen los requerimientos ágiles? ¿Qué es BRUF?**
BRUF (Big Requirements Up Front): especificar todo al inicio; es costoso porque buena parte de lo especificado nunca se usa y el cambio es constante. [PPT_02 p. 13; RES_Completo p. 40]

**P: ¿Cómo se gestionan los requerimientos en ágil?**
Con una pila priorizada por el PO (product backlog): los ítems se agregan, repriorizan o quitan en cualquier momento, y el detalle está solo arriba de la pila (Just in Time). [PPT_02 p. 14-15, 30]

**P: ¿Cómo cambia el triángulo de hierro?**
Tradicional: alcance fijo, tiempo y costo derivados. Ágil: tiempo y recursos fijos, alcance variable. [CLASE_03 §2; RES_Completo p. 39]

**P: ¿Tipos de requerimientos?**
Negocio y usuario (dominio del problema); funcional, no funcional e implementación (dominio de la solución). Una US es un requerimiento de usuario alineado a uno de negocio. [PPT_02 p. 17-18; RES_Completo p. 42]

**P: ¿Qué es una User Story?** 🔥
Descripción corta de una funcionalidad valorada por un usuario; recordatorio de una conversación futura. Es multipropósito: necesidad del usuario, descripción del producto, ítem de planificación, token para conversar y mecanismo para diferir la conversación. [PPT_02 p. 23, 29]
⚠️ No es una especificación detallada ni un requerimiento de software: es expresión de intención. [PPT_02 p. 52, 59]

**P: ¿Cuáles son las 3C?** 🔥
**Tarjeta** (token y plantilla), **Conversación** (la parte más importante, cara a cara, no visible) y **Confirmación** (criterios y pruebas de aceptación). [PPT_02 p. 25; CLASE_03 §3]

**P: ¿Cuál es la plantilla de una US?**
"Como <rol>, yo puedo <actividad>, de forma tal que <valor>". El valor justifica y permite priorizar; la frase verbal es opcional. [PPT_02 p. 26-27]

**P: ¿Qué es INVEST? ¿Qué significa cada letra?** 🔥 (10 relatos)
**I**ndependent (se puede ordenar y hacer en cualquier orden) · **N**egotiable (el qué, no el cómo) · **V**aluable (valiosa para el cliente) · **E**stimable (permite rankear por costo) · **S**mall (entra en una iteración) · **T**estable (se puede demostrar que se implementó). [PPT_02 p. 51]
⚠️ Es la pregunta más repetida de requerimientos. La V es *Valuable*; CLASE_03 y CLASE_07 la glosan "Evaluable/Valiosa".

**P: ¿Qué son DoR y DoD?** 🔥 (9 relatos)
DoR (Definition of Ready): condiciones para que un PBI entre a un sprint: valor claro, detalle comprendido, dependencias identificadas, estimado y chico, criterios claros y testeables; INVEST es la base mínima. DoD (Definition of Done): checklist para considerar terminado un ítem (código revisado, probado, integrado, aceptado); el progreso es binario. [PPT_07 p. 16-17; CLASE_07 §3]
⚠️ La Guía Scrum 2020 no define formalmente el DoR (habla de ítems "listos para su selección" tras el refinamiento): es un acuerdo del equipo. PPT_02 p. 49-50 son solo títulos; el contenido está en PPT_07.

**P: ¿Qué es una porción vertical?**
La US atraviesa interfaz, lógica y base de datos para entregar valor, en lugar de cortarse por capas. [PPT_02 p. 31]

**P: ¿Qué es una épica y qué es un tema?** ⚠️
Épica: US grande que no entra en una iteración y hay que dividir. Tema: colección de US relacionadas. [PPT_02 p. 53]
⚠️ No confundir el tema con los *Investment Themes* de portfolio (RES_Completo p. 50-51). RES_Breve los pone al revés: errata.

**P: ¿Qué es una spike? ¿Puede entrar en un sprint?** 🔥
Historia especial para quitar riesgo e incertidumbre que impide estimar; técnica (dominio de la solución) o funcional (interacción con el usuario, conviene prototipar). Lineamientos: estimable, demostrable y aceptable; es la excepción y no la regla; se implementa en una iteración, normalmente separada de las US que resultan, salvo que sea chica. [PPT_02 p. 55-58]
⚠️ **Sí entra al sprint** según la PPT. Un alumno respondió "no, tiene 0 SP" (Pl. L94) y no coincide con la PPT.

**P: ¿Criterios de aceptación vs pruebas de aceptación?**
Criterios: alto nivel, expresan intención (no solución), definen los límites de la US y saben cuándo parar; independientes de la implementación. Pruebas: casos concretos que pasan y que fallan, derivados de los criterios y la conversación (se identifican al dorso y luego se diseñan). [PPT_02 p. 39-48]
⚠️ Los criterios no llevan detalles de implementación.

**P: ¿Cómo se modelan los roles/usuarios?**
Tarjeta de rol; técnicas adicionales: personas, personajes extremos y proxies (gerentes, marketing, expertos del dominio). [PPT_02 p. 32-36]

**P: ¿Qué principios del Manifiesto se relacionan con requerimientos ágiles?**
1 (entregas tempranas), 2 (aceptar cambios), 4 (técnicos y de negocio juntos), 6 (cara a cara) y 11 (requerimientos emergen de equipos autoorganizados). [PPT_02 p. 22]

**P: ¿Qué se usa en el product backlog además de US?** *(Pl. L86; respuesta no registrada)*
Probablemente: US, épicas, temas y spikes como PBI de distinta granularidad (inferido). [PPT_07 p. 36]

**P: ¿La US lleva story points?**
Sí, se estima en SP (tamaño relativo, no tiempo). → U2.4.

---

## U2.4 Estimaciones ágiles
*(Bolilla 10004 comparte con U2.1. Repreguntada 5 veces.)*

**P: ¿Qué es la estimación relativa y por qué se usa?** 🔥
Comparar stories entre sí (contra una canónica) en lugar de estimar en términos absolutos. Es más rápida y la hace el equipo que trabaja. [PPT_03 p. 4-5; CLASE_04]

**P: Tamaño vs esfuerzo.**
El tamaño mide complejidad, trabajo y magnitud; el esfuerzo depende de quién lo hace (habilidades, conocimiento, experiencia). [PPT_03 p. 6, 9] ⚠️ No son lo mismo.

**P: ¿Qué es un story point?** 🔥
Unidad de medida **propia del equipo** que combina complejidad, riesgo/incertidumbre y esfuerzo: el "peso" de la story. Es relativa y no es tiempo: no hay conversión lineal a horas. [PPT_03 p. 4, 10-11]

**P: ¿Qué escalas se usan?**
1-10, talles, potencias de 2, Fibonacci. **Una vez elegida, no se cambia.** [PPT_03 p. 10]
⚠️ Fibonacci "modificada" (…13, 20, 40, 100): el mazo de planning poker usa 0, ½, 1, 2, 3, 5, 8, 13, 20, 40, 100. Según ERRATAS no hay contradicción real. RES_Breve ("0 a 100 con tope 8") es errata.

**P: ¿Cómo funciona el Planning Poker?** 🔥
Técnica de Cohn que combina juicio experto, analogía y desagregación: se elige una story canónica de referencia y cada integrante vota con una carta; si hay discrepancia, los extremos explican y se revota hasta el consenso. [PPT_03 p. 17-21]
Con 13 o 20 hay que justificar por qué no se puede dividir; con 40 ya no entra en un sprint (PPT_03 p. 20). RES_Completo p. 58 ("con 13 hay que dividir necesariamente") es más rígido que la PPT.

**P: ¿Para qué sirve el planning poker y qué sesgo evita?**
Consenso del equipo; evita el efecto ancla (que el primero que habla o el más senior condicione a los demás). [PDF p. 11, 15]
🕳️ "Anclaje" no está en las PPT.

**P: ¿Qué es la velocidad? ¿Se estima?** 🔥
Suma de SP de las stories **completas** (no parciales) en la iteración; se **calcula**, no se estima, y nunca en horas. Corrige los errores de estimación. [PPT_03 p. 15; PPT_07 p. 48]

**P: ¿Diferencia entre horas-hombre y story points?**
Las horas son absolutas y dependen de quién hace el trabajo; los SP son relativos y combinan complejidad, esfuerzo e incertidumbre; la duración se deriva con la velocidad. [PPT_03 p. 4, 9, 11]

**P: ¿Diferencias entre estimaciones tradicionales y ágiles?** 🔥
Absolutas (horas, días) vs relativas (SP) · estima el líder o experto vs el equipo que hace el trabajo · al inicio y buscando precisión vs en cada iteración con poco esfuerzo · alcance fijo vs tiempo fijo. [RES_Completo p. 59-60; PPT_03 p. 4-5, 17]

**P: ¿Hay estimaciones en Lean?**
Son opcionales y a veces un desperdicio (matizado). [RES_Completo p. 59]

---

## U2.5 Scrum (equipo y escala) y métricas ágiles
*(Bolillas 10001? Scrum, 10019 Nexus (4 sorteos), 10003 Métricas. U2.5 se repregunta 23 veces: es uno de los cuatro "comodines" del tribunal.)*

### Scrum a nivel equipo

**P: ¿Qué es Scrum?** 🔥
Marco liviano para generar valor mediante soluciones adaptativas a problemas complejos. Se apoya en el empirismo (el conocimiento viene de la experiencia) y en el pensamiento Lean (reducir desperdicio, foco en lo esencial). [PPT_07 p. 9; LIB_Scrum_Guide p. 4]

**P: ¿Cuáles son los pilares de Scrum y cómo se relacionan con los eventos?** 🔥
Transparencia (permite inspeccionar), inspección (permite adaptar), adaptación (ajustar cuanto antes). Los eventos son oportunidades de inspeccionar y adaptar; la transparencia la dan los artefactos visibles. Daily: progreso hacia el Sprint Goal y adapta el Sprint Backlog. Review: inspecciona el incremento y adapta el PB. Retro: inspecciona el proceso y planifica mejoras. Planning: adapta el plan. [PPT_07 p. 3, 15; LIB_Scrum_Guide p. 5, 8, 10-11]
⚠️ **¿En qué evento se aplica la adaptación?** En Pl. L86 el tribunal marcó mal "Daily" y esperaba Sprint Review. La Guía 2020 dice que la Daily también adapta. **Respuesta segura: en todos los eventos; la Review adapta producto/PB con los stakeholders y la Retro adapta el proceso.**

**P: ¿Cuáles son los valores de Scrum?**
Compromiso, foco, apertura, respeto y coraje. [PPT_07 p. 10-11; LIB_Scrum_Guide p. 5]

**P: ¿Cuáles son los roles / responsabilidades?** 🔥
En la Guía 2020 se habla de **responsabilidades** (accountabilities), no de roles rígidos:
- **Product Owner:** maximiza el valor del producto; gestiona el PB (Product Goal, ítems, orden, transparencia). Es **una persona, no un comité**. Solo el PO puede cancelar un sprint.
- **Scrum Master:** responsable de establecer Scrum y de la efectividad del equipo; líder que sirve al equipo, al PO y a la organización; remueve impedimentos.
- **Developers:** crean el incremento cada sprint, arman el Sprint Backlog, cumplen el DoD y adaptan el plan cada día.

[LIB_Scrum_Guide p. 6-8; PPT_07 p. 12]
⚠️ El Scrum Team es de **10 o menos** (Guía 2020). El PDF dice "3 a 9 desarrolladores" (Guía 2017). RES_Moreno (SM = líder, PO = sponsor, sprints de 30 días) está desactualizado: no usarlo.

**P: ¿Cuáles son los eventos, sus duraciones y el concepto de timebox?** 🔥
Todos tienen timebox (para un sprint de un mes): **Sprint** ≤ 1 mes · **Sprint Planning** ≤ 8 h · **Daily Scrum** 15 min · **Sprint Review** ≤ 4 h · **Sprint Retrospective** ≤ 3 h. Timebox = tiempo máximo fijo: se fija el tiempo y se negocia el alcance; obliga a hacer foco. [PPT_07 p. 14; LIB_Scrum_Guide p. 8-11; CLASE_07 §2]

**P: ¿Qué se hace en cada evento?**
- *Sprint:* contenedor; no se pone en riesgo el Sprint Goal y la calidad no baja.
- *Planning:* tres temas: por qué (Sprint Goal), qué (PBIs) y cómo (plan).
- *Daily:* los developers inspeccionan el progreso y adaptan el Sprint Backlog.
- *Review:* se inspecciona el resultado con los stakeholders y se adapta el PB.
- *Retro:* planificar mejoras de calidad y efectividad (personas, interacciones, procesos, herramientas, DoD).

[LIB_Scrum_Guide p. 8-11; PPT_07 p. 40]

**P: ¿Cómo es una retrospectiva?**
Reunión al final de una iteración o release donde el equipo reflexiona sobre qué salió bien, qué no y qué mejorar. Cinco fases: preparar el escenario → reunir datos → generar ideas → decidir qué hacer (priorizar, no más de 2 o 3 acciones para iteraciones cortas) → cerrar. Es fundamental ejecutar las acciones o la retro "queda trunca". "Huele mal" si hablan solo los líderes, nadie habla del elefante, dura 20 min o menos o no se implementaron las mejoras anteriores. [PPT_15 p. 3-20]
⚠️ La agenda ejemplo de 2 h (p. 17) suma 100 min, no 120: errata de la PPT.

**P: ¿Cuáles son los artefactos y sus compromisos?**
Product Backlog → Product Goal · Sprint Backlog → Sprint Goal · Incremento → Definition of Done. [PPT_07 p. 13; LIB_Scrum_Guide p. 12-14]

**P: ¿Qué es el refinamiento? ¿Es un evento?** ⚠️
**Actividad** continua (≈ 10 % del sprint) para descomponer y detallar ítems. [PPT_07 p. 12, 14; LIB_Scrum_Guide p. 12]
⚠️ RES_Completo p. 61/66 lo pone como 5º evento: errata. (En Nexus sí se formaliza como evento: ver más abajo.)

**P: DoR y DoD** → ver U2.3.

**P: ¿Qué es el timeboxing?** (esperaban "práctica que deja el tiempo fijo")
Práctica que fija el tiempo y negocia el alcance. [CLASE_07 §2; Pl. L105]

**P: ¿Cómo se planifica un release y un sprint?**
Release planning: balancear alcance, fecha y presupuesto; entradas: visión, PB, roadmap y velocidad; salida: plan de release. Si no hay velocidad histórica se usa una capacidad estimada y se ajusta con los sprints reales. Sprint planning: del PB (qué) al Sprint Backlog con tareas (cómo). [PPT_07 p. 35-40; CLASE_09 §2A]
→ Niveles de planificación en U2.7.

**P: ¿En qué evento de Scrum se haría el testing?**
Respuesta registrada: Sprint Review (WA t5). Ojo: en Scrum el testing es continuo dentro del sprint y la definición de "terminado" lo incluye (DoD); ver U4.6.
⚠️ Pregunta ambigua: admite dos lecturas. "¿En qué evento?" (respuesta registrada: Sprint Review) y "¿cuándo se prueba?" (continuo dentro del Sprint, incluido en la Definición de Hecho). En el coloquio conviene nombrar un evento y matizar enseguida: el incremento llega a la Sprint Review ya probado, porque lo que no cumple la Definición de Hecho no se puede presentar en ella (Guía Scrum 2020, p. 14). Al calificar, aceptar como válida la lectura de fondo (continuo + DoD) aunque no nombre un evento puntual.

**P: ¿Qué diferencias hay entre Scrum y Kanban?** 🔥 (8 relatos)
Scrum: sprints de tiempo fijo, compromiso por iteración, 3 responsabilidades, eventos prescriptos, WIP limitado indirectamente por el sprint, tablero que se limpia, velocidad y burndown, no se agrega alcance durante el sprint. Kanban: no prescribe roles ni eventos, WIP explícito por estado, tablero persistente, se agrega trabajo si hay capacidad, métrica lead time. Similitudes: ambos empíricos, pull, limitan WIP, transparentes. [RES_Completo p. 156-157; Kniberg-Skarin p. 41-69]
🕳️ Ninguna PPT trata Scrum vs Kanban.

### Escalado: Nexus y LeSS

**P: ¿Por qué se escala Scrum?**
Cuando un equipo (≤ 10) no alcanza para el producto, se usan varios equipos sobre el mismo producto, lo que genera dependencias (de requerimientos y de conocimiento del dominio). [CLASE_08 §2; RES_Completo p. 71]

**P: ¿Qué es Nexus?** 🔥 (4 sorteos)
Framework que vincula a unos **3-9 equipos Scrum** sobre **un único PB** para producir un **incremento integrado** cada sprint. Regla: un solo producto (no un portfolio). [CLASE_08 §2; RES_Completo p. 71]
⚠️ El PDF dice "3 a 10": decir "aproximadamente 3 a 9".
🕳️ No está la Guía Nexus (es bibliografía del programa) ni hay PPT de escalado: solo CLASE_08 y las clases grabadas 2021.

**P: ¿Qué agrega Nexus a Scrum? ¿Roles nuevos? ¿Ceremonias nuevas?** 🔥
Una responsabilidad nueva: el **Nexus Integration Team (NIT)**, que asegura un incremento integrado cada sprint y resuelve restricciones técnicas y no técnicas (PO + SM + miembros del NIT, a menudo developers de los equipos; su trabajo tiene prioridad). Eventos: refinamiento entre equipos, Nexus Planning, Nexus Daily, Nexus Review, Nexus Retro. Artefactos: Nexus Sprint Backlog e Incremento Integrado. [CLASE_08 §3-5; RES_Completo p. 71-73]

**P: ¿Cuál es la diferencia entre el PO de Scrum y el de Nexus?** ⚠️ 🔥
**Ninguna** (respuesta registrada con Covaro, Pl. L126): hay un solo PO por producto, con la misma responsabilidad; en Nexus además integra el NIT. [CLASE_08 §3, §5]
⚠️ El PDF p. 33 trae una tabla de "diferencias" pero aclara que siempre es un solo PO. No lo presentes como un rol distinto.

**P: ¿Qué eventos Nexus hay y en qué difieren de los de Scrum?** 🔥
- *Refinamiento entre equipos:* descomponer PBIs en rebanadas finas para minimizar dependencias (en Nexus es evento).
- *Nexus Sprint Planning:* representantes + PO coordinan; salen el Nexus Sprint Goal, los Sprint Goals y el Nexus Sprint Backlog; luego planifica cada equipo.
- *Nexus Daily Scrum:* representantes; se ocupa de integración y dependencias; **complementa, no reemplaza**, la daily de cada equipo.
- *Nexus Sprint Review:* **una única** review del incremento integrado; **reemplaza** las de cada equipo.
- *Nexus Retro en 3 pasos:* representantes (problemas globales) → retro de cada equipo → representantes (acciones globales).

[CLASE_08 §4; RES_Completo p. 72; PDF p. 32-33]

**P: ¿Qué comparten y qué mantienen los equipos de un Nexus?**
Comparten PO, PB, Product Goal, DoD, sprint, la Review única y los representantes en planning/daily/retro. Cada equipo mantiene su planning, daily, retro y Sprint Backlog. [CLASE_08 §4-5]

**P: ¿Qué es el Nexus Sprint Backlog y el Incremento Integrado?**
El NSB consolida el trabajo de todos los equipos para resaltar dependencias (su compromiso es el Nexus Sprint Goal). El incremento integrado es la suma de todo el trabajo integrado, con una **DoD común**. [CLASE_08 §5; RES_Completo p. 73]

**P: ¿Qué métricas aplicarías en Nexus? ¿El RTF es por equipo o por producto?**
Las ágiles (velocidad, capacidad, RTF). Inferido: como hay un único incremento integrado, el RTF se mide sobre el producto integrado y velocidad/capacidad por equipo. 🕳️ El material no lo trata (Pl. L32a, L64).

**P: ¿Qué es LeSS? ¿Diferencias con Nexus?**
Scrum a gran escala (2-8 equipos): un PO, un PB, un sprint común, Sprint Planning One/Two, review común, retro por equipo + Overall Retrospective. LeSS Huge (> 8 equipos): áreas de requerimientos con Area Product Owners. Nexus agrega una capa de integración (NIT); LeSS busca "desescalar" la organización y mantener Scrum puro. [RES_Completo p. 73-76; PDF p. 33-34]
⚠️ RES_Completo p. 74: el PO de LeSS es copia del texto del SM (errata) y las "3 preguntas" de la daily ya no las prescribe la Guía 2020.
🕳️ Solo RES_Completo y PDF; sin fuente oficial.

**P: ¿SAFe?**
🕳️ Solo aparece el nombre: sin material.

### Métricas ágiles

**P: ¿Qué métricas hay en Scrum / ágil?** 🔥
Velocidad, capacidad y RTF (más los gráficos de seguimiento, como el burndown). Regla de oro: **la medición es una salida, no una actividad**; se mide lo necesario y nada más. Dos principios del Manifiesto guían la elección: entregas tempranas de software valioso y software funcionando como principal medida de progreso. [PPT_11 p. 8-14; PPT_07 p. 42-48]

**P: ¿Qué es la velocidad? ¿En qué se mide y contra qué se compara?** 🔥
Medida del progreso del equipo: suma de los story points de las US **completas** (no parciales) en el sprint. En SP, nunca en horas. Se **calcula**, no se estima. Se contrasta con la capacidad, que se estima al planificar, y corrige los errores de estimación. [PPT_07 p. 48; PPT_03 p. 15]
⚠️ RES_Completo p. 79 la llama "métrica de producto" y a la capacidad "velocidad estimada": errata. El avance es binario: no existe "terminado al 80 %".

**P: ¿Qué es la capacidad?**
Disponibilidad del equipo para un sprint: horas de trabajo por día × días disponibles (WH × DA), descontando tiempo fuera, otros compromisos y eventos; en equipos maduros se toma de la velocidad. Se estima al planificar. [PPT_07 p. 18-19, 46-47]

**P: ¿Qué es el RTF?**
Running Tested Features: cantidad de features funcionando y probadas, acumuladas por iteración; el gráfico tiene que crecer. Es una medida absoluta: no refleja la complejidad. [PPT_11 p. 13; PPT_07 p. 45]

**P: ¿Qué es el burndown?**
Gráfico del trabajo restante en los días del sprint; línea ideal vs real muestra si va a tiempo, adelantado o atrasado. [PPT_07 p. 25; CLASE_07 §5]

---

## U2.6 Kanban y métricas Lean
*(Bolilla 10018: 4 sorteos; Kanban es el segundo "comodín", repreguntado en 24 coloquios.)*

**P: ¿Qué es Kanban y para qué sirve?** 🔥
Método para definir, gestionar y mejorar servicios que entregan trabajo del conocimiento, basado en Lean. Se empieza con lo que se hace ahora y se mejora en forma evolutiva. Hace foco en el **flujo** (no en mantener ocupada a la gente) y está centrado en el cliente. [PPT_10 p. 9, 13, 18, 21]
⚠️ No es una metodología ni un proceso de desarrollo. **Kanban** (método) ≠ **kanban** (tarjeta señal). [PPT_10 p. 10]

**P: ¿De dónde viene el kanban?**
Tarjeta señal ("kan-ban"). Viene del JIT de Toyota, que a fines de los 40 estudió la reposición de stock en supermercados. [PPT_10 p. 10-11]

**P: ¿Cuáles son las 6 prácticas generales?** 🔥
(1) Visualizar, (2) limitar el trabajo en curso (WIP), (3) gestionar el flujo, (4) hacer explícitas las políticas, (5) establecer ciclos de retroalimentación, (6) mejorar colaborativamente y evolucionar experimentalmente. [PPT_10 p. 14; Guía Kanban p. 6-7]
⚠️ Son 6, no 5: se suele olvidar "ciclos de retroalimentación". En la PPT esa filmina es imagen.

**P: ¿Cuáles son los principios y valores de Kanban?**
Gestión del cambio: comenzar con lo que hacés ahora (respetando roles y puestos), acordar la mejora mediante cambio evolutivo y fomentar el liderazgo en todos los niveles. Entrega de servicios: foco en necesidades y expectativas del cliente, gestionar el trabajo dejando que la gente se autoorganice y revisar periódicamente la red de servicios y sus políticas. Valores: transparencia, equilibrio, colaboración, foco en el cliente, flujo, liderazgo, entendimiento, acuerdo y respeto. [PPT_10 p. 12-13]
⚠️ El PDF de "temas que más salen" (p. 26) lista 4 principios mezclados: la cátedra usa 3 + 3. Los "principios directores" de RES_Completo p. 154 vienen de Anderson-Carmichael, no de la PPT; RES_Completo p. 155 está vacía. 🕳️

**P: ¿Qué es el WIP y por qué se limita?** 🔥
Máximo explícito de ítems en progreso **en cada estado** del flujo. Equilibra la ocupación y asegura el flujo: con el 100 % de capacidad ocupada, el rendimiento es mínimo (la autopista en hora pico). Elimina el trabajo a medias y la multitarea. [PPT_10 p. 17-19]

**P: ¿El WIP aplica a todas las columnas? ¿Se limita también el backlog?**
Sí, a **cada estado** (respuesta registrada: sí, Pl. L106). En el ejemplo de la cátedra la Cola de Producto sí tiene límite (WIP 5) y la última columna (En Producción) no. [PPT_10 p. 19, 40]

**P: ¿Push vs pull?** 🔥
Push: se empuja trabajo a la gente sin importar su capacidad y aparecen atascos. Pull: cada uno toma la siguiente tarjeta cuando tiene capacidad (su columna está por debajo del WIP). Limitar el WIP es lo que crea el pull. "Dejá de empezar, empezá a terminar." [PPT_10 p. 14, 18-22]

**P: ¿Cómo es el tablero? ¿Cómo se llama la primera columna?** 🔥
Modelo de la cátedra: **Cola de Producto**, Análisis (en progreso / hecho), Desarrollo (en progreso / hecho), Listo para Build, En Testing (en progreso / listo para despliegue) y En Producción. Cada etapa tiene su WIP; las tarjetas avanzan de izquierda a derecha por pull. [PPT_10 p. 23, 36, 40]
⚠️ En Pl. L28 el alumno contestó "product backlog" y no se registró si estaba bien; la filmina de métricas la llama "Backlog" (PPT_11 p. 16). Decí "Cola de Producto (backlog)".

**P: ¿Qué son las políticas explícitas? Ejemplos.** 🔥
Acordadas por todos (incluidos los clientes) y expuestas a la vista; pocas, sencillas, bien definidas, visibles, aplicables siempre y fáciles de modificar. Ejemplos: criterio de "hecho" de cada columna, límites de WIP, reposición del tablero, clases de servicio y cadencias. [PPT_10 p. 27-28, 41]

**P: ¿Qué clases de servicio hay?**
Expreso (WIP 1; puede exceder el WIP y deja lo demás en espera), fecha fija (puede pasar a expreso si peligra), estándar (FIFO, priorizado por valor de negocio) e intangible; cada una con su color y políticas. [PPT_10 p. 29-32]

**P: ¿Qué son los tipos de trabajo / asignación de capacidad?**
Requerimientos, defectos, mantenimiento, etc.; la capacidad se reparte según la demanda (ej. casos de uso 60 %, mantenimiento 30 %, defectos 10 %). [PPT_10 p. 25-26]

**P: ¿Cuáles son las cadencias?**
Team Kanban Meeting (diaria: estado del trabajo, no de los trabajadores), Team Retrospective (quincenal o mensual) y Team Replenishment Meeting (semanal o a demanda: elegir qué sigue). Sugeridas, no obligatorias. [PPT_10 p. 42 (imagen); CLASE_12 §5]

**P: ¿Qué es gestionar el flujo y mejorar colaborativamente?**
Terminar el trabajo de la forma más fluida y predecible, a ritmo sostenido; medir el flujo sirve para manejar expectativas y predecir. Mejorar con experimentos basados en el método científico, en entornos donde fallar es seguro; si sale mal, se vuelve al estado anterior. [PPT_10 p. 20-21, 33]

**P: ¿Qué relación tiene Kanban con Lean?** 🔥
Kanban aplica Lean: limitar el WIP elimina el trabajo a medias y el multitasking, visualizar expone esperas y cuellos de botella, el pull es JIT, la mejora es continua (kaizen) y el valor se define desde el cliente. [CLASE_12 §2; RES_Completo p. 150-151, 162]

**P: ¿Hay roles en Kanban?**
No los prescribe: respeta los roles y puestos actuales (y en Lean no hay roles definidos). [PPT_10 p. 13; CLASE_12 §5]

**P: ¿Cómo se visualiza el testing en el tablero Kanban?**
Como una etapa más ("En Testing": en progreso / listo para despliegue), con su WIP y su política de "hecho"; la toma el equipo por pull. [PPT_10 p. 23, 40-41] (la parte de "quién" es deducción).

**P: Scrum vs Kanban** → ver U2.5.

**P: ¿Qué es Scrumban?** 🕳️
Solo nombrado en el PDF de temas (p. 2); sin desarrollo en PPT ni CLASE.

### Principios y desperdicios Lean
→ Ver U2.2 (7 principios, desperdicios tipo 1 y 2, desperdicios del trabajo del conocimiento).

### Métricas Lean / de Kanban

**P: ¿Cuáles son las métricas de Kanban?** 🔥
Lead time, cycle time, touch time, eficiencia del ciclo de proceso y métricas orientadas a servicio. [PPT_10 p. 43-47; PPT_11 p. 15-19]

**P: ¿Qué es el lead time y qué es el cycle time?** 🔥
**Lead time:** vista del cliente; desde que se **pide** el ítem hasta que se entrega (ritmo de entrega). **Cycle time:** vista interna; desde que el proceso **empieza** a trabajar el ítem hasta que termina (ritmo de terminación, la medición más mecánica de la capacidad del proceso). En general touch ≤ cycle ≤ lead. [PPT_11 p. 16-17; PPT_10 p. 44-45]
⚠️ RES_Lascano Parcial 2 p. 19 los define al revés: errata. La Guía oficial de Kanban cuenta el lead time desde el **punto de compromiso**; usar la de la PPT.

**P: ¿Qué es el touch time y cómo se calcula la eficiencia del ciclo de proceso?** ⚠️ 🔥
Touch time: tiempo en que el ítem fue realmente trabajado ("tocado"), sin colas, buffers ni bloqueos. **Eficiencia = Touch Time / Elapsed Time.** Cuanto más cerca de 1, menos espera hay en colas. [PPT_11 p. 18; PPT_10 p. 46]
⚠️ **Versión de la cátedra: Touch / Elapsed.** CLASE_12, CLASE_13, RES_Completo p. 81 y el PDF de temas dicen Touch / **Lead**. RES_Completo p. 80 iguala elapsed con lead time y Kniberg (de donde sale la filmina) con cycle time. En el examen: dar la fórmula de la PPT y explicar que elapsed es el tiempo total transcurrido del ítem; si repreguntan, aclarar que los apuntes usan lead time.

**P: ¿Qué son las métricas orientadas a servicio?**
Expectativa del nivel de servicio (lo que espera el cliente), capacidad del nivel de servicio (lo que el sistema puede entregar), acuerdo de nivel de servicio (lo pactado) y umbral de adecuación (por debajo es inaceptable). [PPT_11 p. 19; PPT_10 p. 47]

**P: ¿Qué métrica de Kanban se parece más a la velocidad de Scrum?**
El **throughput / tasa de entrega** (ítems terminados por unidad de tiempo). Kniberg la llama "velocity (= throughput)". 🕳️ No está en las PPT (Guía Kanban p. 13; Kniberg p. 55). Respuesta no registrada en Pl. L61.

**P: ¿CFD (flujo acumulado) y Ley de Little?** 🕳️
No están en las PPT: ver Guía oficial de Kanban p. 13 y Anderson-Carmichael p. 22-25, 43-48.

---

## U2.7 Gestión de productos de software
*(Bolilla 10009 "Planificación de Productos": 5 sorteos. Ojo: el tribunal esperó niveles de planificación y release planning, no solo MVP.)*

**P: ¿Gestión de producto vs de proyecto?**
El producto trasciende los proyectos y se gestiona por visión y valor; el proyecto, por la triple restricción. [CLASE_05 §1]

**P: ¿Por qué importa priorizar? (uso real de las funcionalidades)**
Se usan siempre el 7 %, seguido el 13 %, a veces el 16 %, rara vez el 19 % y nunca el 45 %. [PPT_04 p. 3]
⚠️ El PDF p. 45 habla de "80-90 % del valor en el 10-20 % de las funciones": usar la torta de la PPT.

**P: ¿Cuáles son los niveles de planificación?** 🔥
Portfolio (≥ 1 año; backlog de portfolio) · Producto (varios meses o más; visión/roadmap) · Release (3-9 meses; plan de release) · Iteración (1 semana a 1 mes; Sprint Goal + Sprint Backlog) · Día (daily). [PPT_07 p. 28-29]

**P: ¿Qué es la planificación de producto (envisioning) y el roadmap?**
Con la idea como entrada, se crea la visión, el PB y el roadmap. Roadmap: planificación de alto nivel de releases y características en el tiempo. [PPT_07 p. 32-34]

**P: ¿Qué es el release planning? ¿Entradas y salidas?**
Balancear alcance, fecha y presupuesto. Entradas: visión, PB, roadmap, velocidad. Salida: plan de release. Cadencia: release tras varios sprints, tras cada sprint o tras cada feature. [PPT_07 p. 35-39]

**P: ¿Entradas y salidas de un sprint?** (Pl. L106; qué esperaba la docente no quedó registrado)
Entran: PB refinado (ítems "listos", DoR) y capacidad/velocidad. La planning produce el Sprint Backlog (Sprint Goal + PBIs + plan); el sprint produce el incremento que cumple la DoD. [PPT_07 p. 15, 40; LIB_Scrum_Guide p. 10, 13-14]
🕳️ No hay definición de cátedra explícita de "entradas y salidas de un sprint".

**P: ¿Qué es Lean Startup?**
Maximizar el aprendizaje validado con el ciclo Construir-Experimentar-Aprender; pivotar cuando el aprendizaje lo exige. [PPT_04 p. 23-25; CLASE_05 §2]

**P: ¿Qué es el MVP? ¿Qué características tiene? ¿Cómo se prepara?** 🔥
Versión del producto con el menor esfuerzo para aprender de clientes reales; cercana a un prototipo; **no busca ganar dinero**. Características: valor suficiente para usarlo/comprarlo, beneficio futuro para retener y un ciclo de feedback. Preparación: nicho, roadmap realista, competencia, pre-venta, testear suposiciones, resolver el problema correcto, foco en lo principal. No tiene que ser software funcionando (puede ser un smoke test o un video, como Dropbox), pero "mínimo" no exime de "viable". [PPT_04 p. 5-14, 17-21, 26-29]

**P: ¿MVP vs MMP? ¿Qué es MMF, MVF, MMR?** 🔥
- **MVP:** aprende (no comercial).
- **MMP = MMR1:** primer release comercial para early adopters; busca "ganar".
- **MMR:** release con el menor conjunto de características que agrega valor nuevo.
- **MMF:** pieza de funcionalidad más pequeña que se puede liberar y tiene valor; parte de un MMR/MMP.
- **MVF:** versión "mini-MVP" de una sola característica, para probar con early adopters.

[PPT_04 p. 11-21]
⚠️ El mini-MVP es el **MVF**, no el MMF (RES_Completo p. 89 y RES_Breve confunden). CLASE_05 dice "el Release 1 es el MVP": según la PPT el primer release comercial es el MMP y el MVP es previo.

**P: ¿Qué es el dinosaurio carpaccio?**
Cortar MVP/MMF/MVF en rebanadas finas (US) para bajar el riesgo de ejecución. [PPT_04 p. 14]

**P: ¿Qué es un pivot?**
Cambiar de hipótesis o de rumbo con lo aprendido (MVP2). Si la hipótesis resulta falsa, se pivota. [PPT_04 p. 7-9]

**P: ¿Qué son los supuestos de salto de fe y las hipótesis de valor y de crecimiento?**
Salto de fe: los elementos más riesgosos del plan, de los que todo depende. Hipótesis de valor: ¿entrega valor una vez que lo usan? → tasa de **retención**. Hipótesis de crecimiento: ¿cómo lo descubren clientes nuevos? → tasa de **referencia / NPS**. [PPT_04 p. 34-37]
⚠️ El PDF p. 46 usa "tasa de adquisición u orgánica": usar la PPT.

**P: ¿Qué es la "audacia de cero"?** ⚠️
Con cero ingresos o clientes es más fácil recaudar, lo que incentiva a postergar el lanzamiento; la cátedra propone experimentar igual con el MVP. [PPT_04 p. 32-33]
⚠️ CLASE_05 §4 la explica como el miedo a arriesgar lo que ya se tiene: manda la PPT.

**P: ¿Evolución de los productos?**
Pirámide: funcional → confiable → usable → conveniente → placentero → significativo; grieta entre usable y conveniente. [PPT_04 p. 4]

**P: ¿Quién prioriza el product backlog? ¿Para qué sirve en el Manifiesto?**
El Product Owner. Lista priorizada por valor que materializa aceptar cambios y entregar primero lo más valioso (principios 1 y 2); nunca está al 100 %. [PPT_02 p. 14, 30; LIB_Scrum_Guide p. 7]

**P: ¿Qué es Lean UX?** 🕳️
Proceso iterativo de construir-medir-aprender apoyado en Design Thinking, valores ágiles y Lean Startup. Solo el libro de Gothelf (p. 25-27) y RES_Completo p. 84-85; sin PPT. Nadie reportó que se lo hayan preguntado.

**P: ¿Qué es Design Thinking?** 🕳️
Enfoque centrado en el usuario con pensamiento divergente y convergente: empatizar, definir, idear, prototipar y probar. Solo una mención en Gothelf p. 25-26 y RES_Completo p. 84-85; Schneider (2017), bibliografía del programa, no está en la carpeta.

---

# U3: Gestión del Software como Producto

> Marcas: 🔥 = se repregunta seguido · ⚠️ = trampa o errata (se usa la versión de la cátedra) · 🕳️ = sin material de cátedra.
> **SCM es el tema más repreguntado de todo el final** (36 coloquios de 89). "Línea base" es la pregunta más repetida de todo el corpus (~18).

---

## U3.1 Gestión de Configuración de Software (SCM)
*(Bolilla 10002: 6 sorteos + 24 repreguntas.)*

### Conceptos que conforman la disciplina

**P: ¿Qué es el software desde el punto de vista de SCM?**
Conjunto de programas, procedimientos, reglas, documentación y datos: información estructurada con varias representaciones. No es solo código y cambia todo el tiempo (negocio, presupuesto, defectos, mejoras), por eso hay que saber en cada momento cuál es la versión vigente de cada cosa. [PPT_01 p. 3-8]

**P: ¿Qué es SCM? ¿Cuál es su objetivo?** 🔥 (en ≥ 10 coloquios; "estudiar y entender bien la definición")
Disciplina que aplica dirección y monitoreo administrativo y técnico para **identificar y documentar** las características de los ítems de configuración, **controlar sus cambios**, **registrar y reportar** su estado y **verificar** que se corresponden con los requerimientos (IEEE 828-1990). Su propósito es **establecer y mantener la integridad del producto** durante todo su ciclo de vida. [PPT_01 p. 12-14]
⚠️ **El tribunal espera oír "integridad"**: insisten hasta que aparece (Pl. L54).
⚠️ SCM no es Git ni "versionado": el versionado es una parte (la portada de la PPT dice "más allá del Commit, Update").

**P: ¿Qué es la integridad del producto?**
El producto satisface las necesidades del usuario, se puede rastrear fácil y completamente, cumple la performance y cumple las expectativas de costo. Implica identificar la configuración en un momento dado, controlar sus cambios y mantener su integridad y origen. [PPT_01 p. 13-14]
⚠️ El PDF de temas (p. 5) pone "es estable durante su ciclo de vida" donde la PPT dice "puede ser fácil y completamente rastreado"; Bersoff da cinco atributos. Usar los 4 de la PPT.

**P: ¿Qué problemas evita SCM?**
Pérdida de un componente o de cambios, falta de sincronía fuente-objeto-ejecutable, regresión de fallas, doble mantenimiento, superposición de cambios y cambios no validados. [PPT_01 p. 15]

**P: ¿Qué tipo de disciplina es SCM dentro de la IS?** 🔥
**De soporte** ("paraguas"): transversal a todo el proyecto y relevante durante todo el ciclo de vida del producto. Comparte el grupo de soporte con el control de calidad de producto y proceso, la prueba y SQA. [PPT_01 p. 9-10]

**P: ¿Qué es un ítem de configuración (IC)? ¿Para qué sirve? Ejemplos que no sean código.** 🔥
Todo artefacto del producto o del proyecto que puede cambiar o que hay que compartir en el equipo, y del que necesitamos conocer el estado y la evolución. Ejemplos: plan de CM, visión, riesgos, ERS, plan de calidad, casos de prueba, manual de usuario, plantillas de aceptación, íconos. [PPT_01 p. 17-18]
¿Un mail donde el cliente aprueba una línea base puede ser IC? Sí, si decidimos que necesitamos conocer su estado o trazabilidad (criterio de la definición); el Plan de SCM define qué entra bajo control. Un chat informal, no. [CLASE_06 §1]

**P: ¿Qué es una versión? ¿Y el control de versiones?**
Versión: forma particular de un artefacto en un instante o contexto dado. El control de versiones sigue la evolución de un único IC (o de cada uno por separado) y se representa como un grafo. [PPT_01 p. 19]

**P: ¿Qué es una variante?**
Versión de un IC (o de la configuración) que evoluciona **por separado**; representa configuraciones alternativas (por ejemplo, por plataforma). [PPT_01 p. 20] ⚠️ No es lo mismo que versión.

**P: ¿Qué es una configuración?** 🔥
Conjunto de ICs, **cada uno con su versión**, en un momento determinado. Toda línea base es una configuración, pero no toda configuración es una línea base: le falta la revisión formal y el acuerdo. [PPT_01 p. 21, 28]
⚠️ CLASE_06 dice "foto del repositorio": vale como imagen, pero la definición es la de la PPT.

**P: ¿Qué es el repositorio? ¿Centralizado o descentralizado?**
Contiene los ICs, guarda la historia de cada uno con sus atributos y relaciones, y se usa para evaluar el impacto de los cambios (trazabilidad). Centralizado: más control, pero si cae el servidor no hay nada. Descentralizado: cada cliente tiene una copia completa. Su estructura se define en la identificación de ítems. [PPT_01 p. 22-26, 38]

**P: ¿Qué es una rama (branch) y un merge?**
Bifurcación a partir de la rama principal (trunk/master), con una semántica (feature, experimento, corrección). Termina descartada o integrada con un merge; los conflictos se resuelven con diff. [PPT_01 p. 33-34]

### El rol de las líneas base y su administración

**P: ¿Qué es una línea base?** 🔥🔥 (la pregunta más repetida del final)
**Configuración revisada formalmente y acordada**, que sirve de base para los desarrollos siguientes. **Solo se cambia mediante control de cambios formal** y permite volver atrás y reproducir el entorno en un momento dado. Se marca con etiquetas (tags). [PPT_01 p. 27-29]
⚠️ Si no decís "formalmente revisada y acordada" y "solo cambia por control de cambios", la definición queda incompleta.

**P: ¿Una línea base es lo mismo que una versión?** ⚠️
No. La versión es el estado de **un** ítem en un instante; la línea base es un conjunto de ICs, cada uno en su versión, revisado y aprobado. La etiqueta de la línea base no es la versión del producto. [PPT_01 p. 19, 27-28]

**P: ¿Tipos de líneas base? Dame un ejemplo.**
De especificación (requerimientos, diseño; ej.: la ERS y el diseño aprobados) y de productos que pasaron un control de calidad definido previamente (ej.: el release marcado con tag, con el componente A en v2 y el B en v3; los RES la llaman "operacional"). En ágil, una línea base se planta al cerrar un Sprint. [PPT_01 p. 29-30; CLASE_06 §2B]

**P: ¿Quién marca la línea base? ¿Qué elementos puede tener?**
Se establece tras una revisión formal y un acuerdo; el CCB autoriza su creación y sus cambios y el gestor de configuración la marca con un tag. Puede contener cualquier IC. [PPT_01 p. 27-30, 41; RES_Completo p. 92, 98]
🕳️ "Quién la marca" no lo dice la PPT: sale del resumen.

**P: ¿Se puede modificar una línea base? ¿Qué actividad lo permite y qué lo motiva?** 🔥
Sí, pero solo con el **control de cambios** formal (propuesta, análisis de impacto, decisión del CCB, orden de cambio, revisión, nueva línea base). Lo motiva un requerimiento de cambio (de requerimientos o de negocio, defectos, mejoras). Respuesta registrada en Pl. L126: "cambio en los requerimientos". [PPT_01 p. 8, 28, 41-42]

**P: Preguntas prácticas sobre la línea base.**
Un IC que todavía no está en línea base se modifica libremente (con control de versiones). Si ya está, cambiarlo exige control de cambios. Ante una rotura se hace rollback a la última línea base estable. [PPT_01 p. 28, 42; CLASE_06 §2B]

**P: ¿Cómo se relaciona la línea base con el aseguramiento de calidad?**
SCM y SQA son disciplinas de soporte. Hay líneas base de "productos que pasaron un control de calidad", la verificación compara el producto contra lo definido en la línea base y las auditorías se hacen sobre una línea base. [PPT_01 p. 10, 30, 47]

### Planificación de la SCM

**P: ¿Qué incluye el Plan de Gestión de Configuración?**
Reglas de nombrado, herramientas, roles e integrantes del comité, procedimiento formal de cambios, plantillas y procesos de auditoría. El plan es él mismo un IC; sus secciones coinciden con las 4 actividades. [PPT_01 p. 18, 36, 52]
🕳️ La PPT lo cubre en una sola filmina; más detalle en RES_Completo p. 96-97 y Little Book p. 8-14.

**P: ¿De quién es la responsabilidad de SCM?**
De todo el equipo; puede existir el rol de gestor de configuración (no necesariamente full-time) que mantiene la herramienta y marca las líneas base. [PPT_01 p. 56; RES_Completo p. 92]

### Actividades de SCM

**P: ¿Cuáles son las 4 actividades de SCM?** 🔥 (≥ 10 coloquios)
(1) **Identificación de ítems**, (2) **control de cambios**, (3) **auditorías de configuración**, (4) **informes (registro) de estado**. [PPT_01 p. 36]

**P: ¿En qué consiste la identificación de ítems?**
Identificación unívoca, reglas de nombrado, estructura del repositorio y ubicación de cada IC. Hay ICs de producto (ERS, arquitectura, código, manual), de proyecto (plan, cronograma) y de iteración (plan de iteración, reporte de defectos). [PPT_01 p. 38-39]

**P: ¿Cómo es el control de cambios?**
Procedimiento formal que nace de un requerimiento de cambio sobre ICs que están en una línea base: propuesta → análisis de impacto → decisión del CCB → orden de cambio → revisión → notificación → nueva línea base. [PPT_01 p. 41-42]
⚠️ El procedimiento formal aplica a ICs **en línea base**; fuera de ella se trabaja libre.

**P: ¿Qué es el Comité de Control de Cambios (CCB) y quién lo integra?**
Representantes de todas las áreas del desarrollo: análisis y diseño, implementación, testing y otros interesados. Según los resúmenes, puede incluir al líder, al arquitecto y hasta al cliente, según el cambio. [PPT_01 p. 43; RES_Completo p. 98]

**P: ¿Cuáles son las auditorías de configuración? ¿Física vs funcional?** 🔥
- **Funcional (FCA):** evaluación independiente que verifica que la funcionalidad y la performance reales de cada IC sean consistentes con los requerimientos (ERS). Se apoya en la **matriz de rastreabilidad**.
- **Física (PCA):** verifica que lo indicado para cada IC en la línea base (o su actualización) se haya alcanzado: el producto construido es consistente con la documentación.

Ambas sirven a la verificación y validación. [PPT_01 p. 45-47; PPT_14 p. 9-10]
⚠️ **PCA:** CLASE_06, CLASE_14 y el PDF de temas dicen que revisa "estructura del repositorio y nombres". **La cátedra** dice que verifica que lo especificado en la línea base se logró. Responder con la PPT.
⚠️ "Primero la física, después la funcional" y "física = verificación, funcional = validación" salen de los resúmenes, no de la PPT. RES_Lascano usa "valida" y "verifica" indistintamente para la PCA.

**P: ¿Qué herramienta usa la auditoría funcional?**
La **matriz de rastreabilidad de requerimientos** (QA valida que esté actualizada). [PPT_01 p. 45; PPT_14 p. 9]

**P: ¿Qué son los informes de estado?**
Mantienen los registros de la evolución del sistema (suele automatizarse) con la rastreabilidad de todos los cambios hechos a las líneas base. Responden: estado de un ítem, si el CCB aprobó o rechazó un cambio, qué versión implementa un cambio aprobado y qué diferencia hay entre dos versiones. [PPT_01 p. 49-50]

**P: ¿Qué métrica podría haber en SCM?** (Pl. L37)
El alumno dijo "esfuerzo por auditoría de configuración". Proyecto: horas insumidas en auditorías de configuración del proyecto X / cantidad de auditorías. Proceso: el promedio organizacional, despersonalizado. [PPT_14 p. 38; PPT_11 p. 3] 🕳️ La formulación es deducción.

**P: ¿Relación de SCM con testing?**
La CI corre los tests automatizados en cada integración; las auditorías se apoyan en los casos de prueba con estado "ok" o como problema reportado en la nota de release. [PPT_01 p. 47, 55; CLASE_06 §3]

**P: Siglas de la traducción de Pressman.** ⚠️
ACS = SCM (cap. 22) pero ACS = SQA (cap. 16); "línea de referencia" = baseline; OCI = ECO (orden de cambio); ACC = CCB; REC = reporte de estado.

---

## U3.2 Gestión de configuración en ambientes ágiles
*(Sorteada 6 veces como parte de 10002; repreguntada 5 veces.)*

**P: ¿Se aplica SCM en ágil? ¿Se pueden hacer todas las actividades?** 🔥
Sí, SCM aplica; cambia el *cómo*, no el qué. Sirve al equipo, **coordina en lugar de controlar**, responde al cambio, automatiza al máximo, elimina desperdicio, documenta de forma lean y da feedback continuo. Es responsabilidad de todos y va embebida en las tareas del Sprint. [PPT_01 p. 55-56; CLASE_06 §3]
⚠️ "En ágil no hay SCM" es falso.

**P: ¿Qué actividad de SCM no es compatible con ágil?** (WA t11; sin respuesta registrada)
La PPT lo deja como pregunta para debatir (p. 57). Según los resúmenes: las **auditorías de configuración** (que alguien externo audite no encaja con equipos autoorganizados) y se relativiza el CCB formal; se omiten o se reemplazan por inspección del propio equipo. [RES_Completo p. 97-101; PDF p. 7]
🕳️ La respuesta no es de cátedra: es del material de alumnos. En el PDF de temas, la retrospectiva reemplaza la auditoría; CLASE_14 dice que hay que aceptar a SQA; PPT_14 lo deja "para debatir". Ante la duda, presentar las opciones y decir cuál es opinión.

**P: Diferencias de SCM entre ágil y definidos.**
Definidos: roles y comités formales, CCB, auditorías externas, plan de SCM explícito, documentación extensa. Ágil: automatización, integración continua, responsabilidad compartida, tareas dentro del sprint, documentación lean. [PPT_01 p. 55-57; RES_Completo p. 100-101]

**P: ¿Cómo se relaciona SCM ágil con las prácticas continuas?**
Automatizando al máximo: control de versiones e integración entran al pipeline mediante CI/CD (ver U3.3). [PPT_01 p. 55-56]

---

## U3.3 Prácticas continuas (CI / Continuous Delivery / Continuous Deployment)
*(Bolilla 10021: 5 sorteos; repreguntada en 18 coloquios: cuarto "comodín".)*
🕳️ **No hay PPT de cátedra sobre esto** (PPT_01 solo lo referencia en p. 58). Las respuestas salen de CLASE_06 §3, Sommerville (p. 711-718), *Agile SCM* y los resúmenes. Si hay duda, manda la bibliografía.

**P: ¿Qué son las prácticas continuas?** 🔥
Evolución automatizada de SCM y testing: tres niveles de automatización (CI, entrega continua y despliegue continuo) que llevan cada cambio del repositorio a producción. [CLASE_06 §3; PDF p. 7, 23]

**P: Las tres prácticas: definí cada una.** 🔥🔥 (casi siempre; ≥ 15 relatos)
- **Integración continua (CI):** integrar el código a la línea principal con mucha frecuencia; cada integración se verifica con **build y pruebas automatizadas**, para detectar temprano los problemas de integración.
- **Entrega continua (Continuous Delivery):** CI **más** pruebas de aceptación automatizadas; el software queda **siempre en estado desplegable**, pero el pase a producción es una **decisión humana** (negocio o PO).
- **Despliegue continuo (Continuous Deployment):** todo cambio que pasa el pipeline completo llega solo a producción, **sin intervención humana**.

[Sommerville p. 715-716; CLASE_06 §3; RES_Completo p. 102-103]
⚠️ Entrega continua ≠ despliegue continuo: la diferencia es si el pase a producción es manual o automático. En Pl. L37 la cortaron en entrega continua.

**P: ¿Para qué sirven?**
Detectar errores de integración temprano (feedback inmediato), tener el software siempre entregable y entregar seguido con menos riesgo (cada despliegue lleva pocos cambios). [Sommerville p. 716; RES_Completo p. 102-103]

**P: ¿A qué disciplina pertenecen? ¿Con cuál se relacionan?** 🔥
A **SCM** (son su evolución automatizada); también se apoyan en el testing (automatización). Decirlo explícitamente: el tribunal pide encadenar. [PDF p. 7, 23; Pl. L53, L54]

**P: ¿Cuáles son los pasos de la CI?**
Sacar la mainline → construir y probar en local → cambiar → volver a probar en local → ingresar al servidor de construcción → construir y probar ahí → confirmar en la mainline solo si pasa. [Sommerville p. 715-716]

**P: ¿Cuándo no conviene la CI?**
Con sistemas muy grandes o plataformas objetivo distintas se usa un **build diario**: a una hora fija se entregan los componentes, se construye y se pasa a pruebas. [Sommerville p. 716-717]

**P: Diferencia entre build y deploy.** 🔥
**Build:** de código fuente a un artefacto ejecutable empaquetado (compilación, dependencias, pruebas unitarias básicas). **Deploy:** instalar ese artefacto ya construido en un entorno (dev, test, staging, producción) con su configuración. [PDF p. 23; Agile_SCM p. 1; Sommerville p. 711-713]

**P: ¿Qué es un pipeline?**
Serie de pasos automatizados que se ejecutan en orden (build, pruebas, empaquetado, despliegue) para que la instalación sea satisfactoria. [RES_Completo p. 103]

**P: ¿Qué es un release?**
Versión del sistema que se distribuye a los clientes; hay que documentarla para poder recrearla exactamente (qué versiones de cada componente la forman). [Sommerville p. 717-718; RES_Completo p. 95]

**P: ¿Qué relación tienen con los niveles de testing?** 🔥
Cada nivel ocupa un eslabón del pipeline: unitarias en el build de CI; integración después del build; sistema y regresión en el entorno de pruebas (entrega continua); aceptación y no funcionales en staging, antes de liberar. Sin automatización (pirámide) la CI no se sostiene. [PDF p. 24-25; CLASE_11 §5]

**P: ¿Qué métricas hay en un ambiente de CI (defectos) y quién las detecta?**
Defectos detectados por las pruebas automatizadas en cada build (métricas de producto: cantidad, severidad, densidad). Respuesta registrada: los detecta la herramienta de integración/control de versiones si las pruebas están automatizadas. [PPT_11 p. 21] ⚠️ La respuesta de Pl. L29 no tiene respaldo de cátedra.

**P: Trampas.**
- CI no es una herramienta (Jenkins, GitHub Actions): es una práctica; sin pruebas automatizadas e integración frecuente no hay CI.
- ⚠️ RES_Completo p. 102 dice que la CI "es asegurar que el software pueda ser desplegado en cualquier momento": eso es el objetivo de la **entrega continua**; el de la CI es detectar temprano errores de integración.
- Frecuencia: "muy frecuente, al menos diaria" (el PDF dice mínimo una vez al día; RES, varias veces al día).
- TDD es técnica de desarrollo, no de testing.
- En los pasos de CI Sommerville llama "línea base" a cada mainline que pasa las pruebas; en la cátedra la línea base requiere revisión formal. Si usás el término, aclaralo.

---

## U3.4 Despliegue de producto
*(Estrategias de despliegue: "definí una" en 4 relatos.)*
🕳️ Sin PPT ni carpeta con contenido; solo CLASE_06 §3, RES_Completo p. 103 y el PDF de temas (p. 24). El programa dice "estrategias" en plural, pero solo hay dos con fuente.

**P: ¿Qué es el despliegue?**
Llevar el producto construido a un **ambiente** (dev, testing, staging, producción). Respuesta aceptada en Pl. L54: "poner el producto en un ambiente dev/testing/prod". La entrega continua lo deja listo para producción y el despliegue continuo lo instala solo. [PDF p. 23-24]

**P: ¿Qué es el despliegue Blue/Green?** 🔥
Dos entornos de producción idénticos: el azul atiende; la versión nueva se despliega y prueba en el verde; el balanceador **redirige todo el tráfico** (cero downtime) y el rollback es volver al azul. Duplica el costo de infraestructura. [CLASE_06 §3; PDF p. 24]
⚠️ RES_Completo p. 103 lo describe como gradual, lo que se parece más a Canary. Usar la de CLASE_06 y el PDF (conmutación total).

**P: ¿Qué es el despliegue Canary?** 🔥
Lanzamiento por etapas: la versión nueva va primero a una porción chica de usuarios; si no hay fallas, se amplía gradualmente. Limita el impacto de un bug y es más fluido que blue/green. [RES_Completo p. 103; PDF p. 24]

**P: ¿Qué buscan en común las estrategias?**
Cero downtime y que el cambio sea transparente para el usuario. [CLASE_06 §3]

**P: Otras estrategias (rolling, feature toggles, A/B).** 🕳️
No figuran en el material: si las mencionás, aclará que es conocimiento general, sin fuente de cátedra.

**P: Métricas de CI/CD (frecuencia de despliegue, tiempo de recuperación), DevOps, harness.io.** 🕳️
No figuran en el material (DevOps solo con una mención al pasar en RES_Completo p. 157; el artículo de harness.io de PPT_01 p. 58 no está en la carpeta).

---

# U4: Aseguramiento de Calidad de Proceso y de Producto

> Marcas: 🔥 = se repregunta seguido · ⚠️ = trampa o errata (se usa la versión de la cátedra) · 🕳️ = sin material de cátedra.

---

## U4.1 Conceptos de calidad y aseguramiento (SQA / PPQA)
*(Bolilla 10008 "Calidad de procesos y productos": 4 sorteos. Piden seguido "relacionarlo con SQA" cuando el tema es otro.)*

**P: ¿Qué es la calidad?** 🔥
Todo lo que hace a la capacidad del producto o servicio de satisfacer necesidades **explícitas e implícitas**. Es relativa a las personas y al tiempo. [PPT_12 p. 3-4]

**P: ¿Cuáles son las visiones de la calidad?**
Del usuario, de manufactura, de producto, basada en el valor y trascendental. [PPT_12 p. 9]

**P: ¿Qué es calidad programada, realizada y necesaria?**
Lo planificado, lo efectivamente construido y lo mínimo que satisface; lo que queda fuera de la coincidencia es desperdicio o insatisfacción. [PPT_12 p. 10 (imagen); RES_Completo p. 109]

**P: ¿Cuáles son los principios de la calidad?**
No se inyecta; es de todos; las personas son la clave; hace falta un sponsor; se mide; se planifica; **más pruebas ≠ más calidad**; debe ser razonable para el negocio. [PPT_12 p. 8]

**P: ¿Calidad de producto vs calidad de proceso?** 🔥
La de producto evalúa el artefacto (modelos ISO 25010, McCall, Barbacci). La de proceso evalúa y mejora cómo se construye, porque **el proceso es lo único controlable** (no las personas, la tecnología ni el cliente). [PPT_12 p. 11-19]

**P: ¿Cuáles son las características de ISO/IEC 25010?**
Ocho: adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad. [PPT_12 p. 13-14]
⚠️ PPT_12 p. 14 rotula "(En uso)" un modelo que es de calidad de producto: errata. 🕳️ Los cuadros de ISO 25010/McCall/Barbacci en RES_Completo (p. 109-110) son imágenes sin texto.

**P: ¿Modelo de McCall y de Barbacci?**
McCall: tres perspectivas: operación (corrección, fiabilidad, integridad, eficiencia, usabilidad), revisión (mantenimiento, flexibilidad, prueba) y transición (portabilidad, reusabilidad, interoperabilidad). Barbacci (SEI): atributos de performance, seguridad y confiabilidad; óptimo local (un atributo) vs global (varios). [PPT_12 p. 15-16]

**P: ¿Qué es la administración de calidad / SQA?**
Asegura que se alcancen los niveles de calidad requeridos: define estándares y procesos, controla que se respeten y promueve una cultura de calidad. [PPT_12 p. 25]

**P: ¿Cuáles son las actividades de la administración de calidad? Diferencia entre aseguramiento, planificación y control.** 🔥
Son tres: **aseguramiento** (fijar estándares y procedimientos organizacionales), **planificación** (elegirlos y adaptarlos para un proyecto) y **control** (verificar que el equipo los respete). [PPT_12 p. 27]
⚠️ Listas incompletas se repreguntan.

**P: ¿Diferencia entre aseguramiento y control de calidad?** (fue la primera pregunta en Pl. L124)
El aseguramiento establece estándares y procedimientos: es **preventivo** y abarca todo el proceso. El control asegura que se respeten y evalúa el producto con revisiones y mediciones. **El testing es control**, no aseguramiento. [PPT_12 p. 11, 27, 34; PPT_08 p. 6]

**P: ¿Cómo se relaciona la línea base con el aseguramiento de calidad?** (Pl. L124)
La línea base es una configuración revisada formalmente y acordada, que solo cambia por control formal. Las auditorías de configuración verifican que se haya alcanzado lo indicado en ella. CM y PPQA son áreas de proceso de nivel 2 de CMMI. [PPT_01 p. 28, 46; PPT_12 p. 11, 50]

**P: ¿Qué es el GAC (grupo de aseguramiento de calidad)?**
No debe reportar al gerente del proyecto ni estar a más de un nivel de la gerencia de primer nivel: reporta a alguien realmente interesado en la calidad. [PPT_12 p. 26]

**P: ¿Estándares de producto y de proceso? ¿Qué es el plan de calidad?**
Producto: fijan características de los componentes (ej.: estilo de programación). Proceso: fijan cómo implementar los procesos. Plan de calidad: define los productos de calidad deseados, cómo se evalúan, los atributos más importantes y los estándares aplicables. [PPT_12 p. 32-33]

**P: ¿Qué son las revisiones de calidad?**
Principal método para validar la calidad de un proceso o producto. Tipos: inspecciones (remoción de defectos), de progreso y de calidad. [PPT_12 p. 34-35]

**P: Importancia de trabajar con calidad: ventajas y desventajas.** 🕳️
En PPT solo: trabajar con calidad es más barato (p. 52) y el retrabajo evitable es 40-50 % del desarrollo (CLASE_14 §10; PPT_13 p. 7). **No hay lista de desventajas** en el material; lo más cercano es el costo de la calidad en Pressman p. 372-376.

**P: ¿Testing = calidad?** ⚠️
No: "TESTING = CALIDAD de PRODUCTO/PROCESO" es uno de los mitos (PPT_08 p. 55); el testing es control de producto y llega tarde.

---

## U4.2 Modelos de calidad (CMMI, SPICE, ISO)
*(CMMI repreguntado 5 veces. Si decís poco, el tribunal te deja ir: Pl. L110.)*

**P: ¿Qué diferencia hay entre un modelo de mejora y uno de calidad?** ⚠️
Modelo de **mejora** (IDEAL, SPICE): guía un *proyecto* de mejora de procesos. Modelo de **calidad** (CMMI): es la referencia contra la que se evalúa el proceso. [CLASE_14 §2, §4; PPT_12 p. 36-42]

**P: ¿Qué es IDEAL y cuáles son sus fases?**
Modelo de mejora del SEI con 5 fases: **I**nitiating (sponsoreo), **D**iagnosing (diagnóstico, análisis de brecha), **E**stablishing (planes de acción), **A**cting (definición del proceso y pilotos) y **L**earning (institucionalización y lecciones aprendidas). [PPT_12 p. 38-39; CLASE_14 §3]
⚠️ PPT_12 p. 38 rotula la L como "Leveraging" y p. 39 como "Learning": usar **Learning**.

**P: ¿Qué es CMMI? ¿Para qué se usa?** 🔥
Modelo de calidad del SEI, evolución del SW-CMM, para **evaluar** procesos. Constelaciones: DEV (desarrollo), SVC (servicios) y ACQ (adquisición). [PPT_12 p. 42-44]
⚠️ **CMMI no se certifica, se evalúa** (por Lead Appraisers). CLASE_14 habla de "certificar Nivel 5": errata. (La ISO 9001 sí se certifica.)

**P: ¿Representación por etapas vs continua?** 🔥
**Por etapas:** 5 niveles (1-5) de **madurez organizacional**; cada nivel está definido por un conjunto de áreas de proceso; permite comparar organizaciones. **Continua:** niveles de **capacidad** (0-5) **por área de proceso**; permite elegir el orden de mejora. [PPT_12 p. 45]
⚠️ No digas "madurez de un área de proceso" (RES_Completo p. 161 lo dice mal): es *capacidad*. La escala de capacidad es **0-5** (PDF dice 0-3 y Sommerville 1-6: no usarlas).

**P: ¿Cuáles son los niveles de madurez?** 🔥
1 Inicial (impredecible, reactivo, "apagando incendios", dependiente de héroes) · 2 Administrado (por proyecto) · 3 Definido (por la organización, proactivo) · 4 Cuantitativamente administrado · 5 Optimizado (mejora continua). **Son acumulativos**: para el 3 hay que cumplir todo el 2. [PPT_12 p. 48; CLASE_14 §5]

**P: ¿Características de una organización inmadura (nivel 1)?**
Procesos impredecibles, pobremente controlados y reactivos; sin visibilidad de plazos, costos ni calidad. [PPT_12 p. 48; CLASE_14 §5]

**P: ¿Cuáles son las áreas de proceso del nivel 2?**
REQM, PP, PMC, SAM (opcional), MA, **PPQA** y **CM**. [PPT_12 p. 49-50; CLASE_14 §6]
Categorías de áreas: Administración de proyectos (PP, PMC, REQM…), Soporte (CM, PPQA, MA…), Administración de procesos e Ingeniería (RD, TD, PI, VER, VAL). [PPT_12 p. 50]
⚠️ PPT_12 p. 49 usa el nombre v1.3 del área de nivel 5 y p. 50 usa OID.

**P: ¿Son compatibles CMMI y ágil?**
Sí, si ceden las dos partes: CMMI fija el *qué* y Scrum aporta el *cómo*. Fricción con la auditoría de PPQA (control externo) y con los niveles 4-5 (métricas organizacionales). Similitudes: ambos planean, tienen reglas y no son completos. [PPT_12 p. 58, 64; CLASE_14 §7]
🕳️ Los cuadros CMMI vs Ágil de RES_Completo (p. 120-121) son imágenes.

**P: ¿Qué es SPICE?** 🕳️
Solo se nombra (PPT_12 p. 38; CLASE_14 §2): modelo de mejora/evaluación con niveles de **capacidad** (RES_Completo dice "6 niveles de madurez": errata). La expansión de la sigla en PPT_12 p. 38 es dudosa y no hay otra fuente.

**P: ¿Qué es ISO? ¿9001, 12207, 90003?** 🕳️
De ISO solo hay desarrollo de la 25010/25012 (calidad de producto, ver U4.1). La **9001** aparece en bibliografía (Pressman p. 405-407; Sommerville p. 675-680) y se **certifica** por registro ante auditores; la 12207 y la 90003 no figuran en el material.

**P: ¿Métodos de evaluación (SCAMPI)?** 🕳️
No en las PPT (solo "Lead Appraisers", p. 43); están en RES_Completo p. 116-119 y Pressman p. 53-59.

---

## U4.3 Auditorías de software
*(Bolilla 10011: 4 sorteos; repreguntada 6 veces. La diferencia con revisiones técnicas salió en otras 6.)*

**P: ¿Qué es una auditoría de calidad de software? ¿Para qué sirve?** 🔥
Evaluación **independiente** de productos o procesos contra estándares, lineamientos, especificaciones y procedimientos, con criterio objetivo. Objetivos de SQA: controlar software y proceso, asegurar el cumplimiento de estándares y procedimientos e informar los defectos a la gerencia. Beneficios: evaluar el cumplimiento del proceso, verificar la implementación efectiva del proceso (organizacional, de proyecto y de soporte) y dar visibilidad a la gerencia. [PPT_14 p. 2-5]

**P: ¿Qué tipos de auditoría hay?** 🔥
Tres [PPT_14 p. 6, 40]:
- **De proyecto:** verifica el cumplimiento del proceso de desarrollo según el **PACS** (Plan de Aseguramiento de Calidad de Software) y la consistencia del producto a medida que evoluciona (ERS, Plan de V&V, DDS, código).
- **Auditoría de configuración funcional (FCA):** compara el software construido con la ERS: el código implementa **solo y completamente** lo especificado; se controla la matriz de rastreabilidad.
- **Auditoría de configuración física (PCA):** compara el código con la documentación de soporte y asegura que lo indicado en la línea base se haya alcanzado; el software se entrega recién cuando se corrigen las desviaciones.

⚠️ El PDF de alumnos (p. 36) clasifica "proceso/proyecto/producto": no coincide con PPT_14. La PCA **no** es "revisar la estructura del repositorio y los nombres" (así lo dicen CLASE_06/14, pero la PPT dice otra cosa).

**P: ¿En qué nivel (proceso, proyecto o producto) está cada auditoría?** (Pl. L82)
La de proyecto evalúa el **proceso** (su cumplimiento dentro de un proyecto). FCA y PCA evalúan el **producto** (el software frente a la ERS y frente a su documentación). [PPT_14 p. 6; PPT_12 p. 11]

**P: ¿Qué herramienta usa la auditoría funcional?**
La matriz de rastreabilidad de requerimientos. [PPT_14 p. 9; PPT_01 p. 45]

**P: ¿Cómo es el proceso de auditoría?** 🔥
Cuatro etapas: **preparación y planificación → ejecución → análisis y reporte → seguimiento**. El análisis y reporte se divide en evaluación, reunión de cierre y reporte final. [PPT_14 p. 15, 19]
⚠️ No son una sorpresa: fecha, alcance y participantes se acuerdan con el auditado. Insisten hasta que aparece lo que falta. PPT_14 p. 16-23 son diagramas con texto desordenado: si hay que dibujar el proceso, mirar el PDF.

**P: ¿Qué hace cada rol?**
- **Gerente de SQA:** prepara el plan de auditorías, calcula su costo, asigna recursos y **resuelve las no conformidades**.
- **Auditor:** acuerda fecha y alcance, recolecta y analiza evidencia objetiva, audita, prepara el reporte y sigue los planes de acción. Es **ajeno al proyecto**.
- **Auditado:** acuerda la fecha, participa, aporta evidencia, contesta el reporte, propone el plan de acción e informa su cumplimiento.

[PPT_14 p. 12-14; CLASE_14 §9]
⚠️ Un desacuerdo auditor/auditado lo resuelve el gerente de SQA, no el auditor.

**P: ¿Qué es el checklist de auditoría y la evidencia objetiva?**
Checklist: guía con fecha, auditados y roles, auditor, proyecto, fase, objetivo y alcance y lista de preguntas. Evidencia objetiva: lo demostrable con registros, frente a lo declarado en la entrevista; ambas deben coincidir. [PPT_14 p. 13, 24-27]

**P: ¿Qué hallazgos produce una auditoría?** 🔥
**Buena práctica** (superior a lo visto antes), **desviación** (incumplimiento que genera disconformidad o incertidumbre sobre la calidad; **requiere plan de acción**) y **observación** (condición que debería mejorarse o puede llevar a una desviación futura; **no requiere plan de acción**). [PPT_14 p. 34-37]
⚠️ CLASE_14 subdivide las desviaciones en "No adecuado" / "Necesita mejora": no está en la PPT.

**P: ¿Qué métricas hay en auditorías?**
Esfuerzo por auditoría, cantidad de desviaciones, duración y desviaciones por área de proceso de CMMI. Cada organización define las suyas. [PPT_14 p. 38]

**P: Diferencia entre auditoría y revisión técnica.** 🔥 (6 relatos)
La auditoría la hace alguien **externo al proyecto** (grupo SQA), con criterio objetivo, contrastando proceso y producto con lo comprometido; produce buenas prácticas, desviaciones y observaciones. La revisión técnica la hacen **pares**: es V&V estática de un producto de trabajo para encontrar fallas temprano; produce fallas (error/defecto, mayor/menor/cosmética) y un veredicto (aceptar, rechazar o aceptar provisoriamente). **Los hallazgos no son lo mismo** (Pl. L52). [PPT_14 p. 4, 34; PPT_13 p. 8, 15, 34; CLASE_15 §4]

**P: ¿Cómo se hacen las auditorías en ambientes ágiles?** 🕳️
La PPT lo deja "para debatir" (PPT_01 p. 57). Posturas: CLASE_14 §7 (oral): para CMMI el equipo ágil debe aceptar la intervención objetiva de SQA, y CMMI puede no auditar rituales como la daily y enfocarse en artefactos de valor; Crispin p. 129-130 propone cargar el soporte a la auditoría como historias del equipo; el PDF dice que la retrospectiva la reemplaza. **Presentá las posturas y aclará cuál es fuente.**

**P: Auditorías al grupo de calidad (lo pide el programa).** 🕳️
**No hay material de cátedra.** Solo RES_Completo p. 124: auditorías externas de QA, hechas por personal externo para evaluar a los miembros de QA; la propia autora duda de que sea un tipo aparte. No inventes.

---

## U4.4 Testing: planificación, niveles, tipos y técnicas
*(Bolilla 10010: 7 sorteos; repreguntada 9 veces. "Testing ágil vs tradicional" se pregunta casi siempre junto con esta bolilla.)*

**P: ¿Qué es el testing? ¿Para qué sirve?** 🔥
Proceso **destructivo** para encontrar defectos (se asume que existen). Un test exitoso es el que **encuentra** defectos, no el que pasa. Representa entre el 30 y el 50 % del costo. [PPT_08 p. 5]

**P: ¿Dónde está el testing dentro de la calidad?** 🔥
Es **control de calidad de producto** dentro de SQA. No asegura la calidad: esa depende de todo el proceso. [PPT_08 p. 3, 6; PPT_12 p. 11]
⚠️ "Testing = calidad de producto/proceso" y "el testing empieza al terminar de codificar" son mitos (PPT_08 p. 55). Más pruebas no dan más calidad (PPT_12 p. 8).

**P: ¿Error, defecto y falla?** ⚠️ 🔥
Definición **de la cátedra**: error = falla detectada en la misma etapa donde se originó; defecto = falla que pasó a una etapa posterior; falla = término genérico. [PPT_13 p. 5, 8; CLASE_10 §1]
⚠️ IEEE, ISTQB y Jorgensen (p. 34) definen el error como equivocación humana. El PDF de alumnos (p. 20) define la falla como "manifestación visible del defecto". **En el examen, la de la cátedra.** Pressman p. 382 se parece a la cátedra pero trata defecto y falla como sinónimos.

**P: ¿Severidad vs prioridad?** 🔥
Severidad (daño técnico): 1 Bloqueante, 2 Crítico, 3 Mayor, 4 Menor, 5 Cosmético. Prioridad (urgencia de corrección): 1 Urgencia, 2 Alta, 3 Media, 4 Baja. Son independientes: un error ortográfico en la home de un banco es cosmético y urgente a la vez. [PPT_08 p. 8; CLASE_10 §2]

**P: "El error es bloqueante": ¿qué significa y qué se puede hacer?**
Severidad 1: impide seguir probando. Qué hacer no está en las PPT; lo razonable es reportarlo con un caso reproducible y priorizar su corrección porque corta el ciclo (sin fuente en el material). [PPT_08 p. 8; CLASE_10 §2]

**P: ¿Cuáles son los niveles de testing?** 🔥
- **Unitario:** componentes individuales e independientes, con acceso al código y frameworks (JUnit); los errores se corrigen en el momento, sin registro formal. Es el único nivel que puede probar el propio programador.
- **Integración:** verifica que partes que andan por separado anden juntas; incremental (top-down, bottom-up o combinado); los módulos críticos van primero.
- **Sistema:** el sistema como un todo, funcional y no funcional, en un entorno lo más parecido posible a producción.
- **Aceptación:** lo hace el usuario para ver si el sistema se ajusta a sus necesidades y establecer **confianza** (no es buscar defectos). Alfa en laboratorio, beta en ambiente real.

[PPT_08 p. 9-19; CLASE_10 §3]

**P: ¿Cuáles son los ambientes?**
Desarrollo, prueba, preproducción y producción. [PPT_08 p. 20]

**P: ¿Qué es un caso de prueba y una condición de prueba?** 🔥
Caso de prueba: unidad de la actividad de prueba, con objetivo, datos de entrada y de ambiente y comportamiento esperado; permite reproducir defectos. Condición de prueba: reacción esperada del sistema ante un estímulo (las entradas); se prueba con al menos un caso. [PPT_08 p. 25, 29-30]

**P: ¿Qué es un ciclo de prueba y la regresión?**
Ciclo: ejecución de todos los casos establecidos sobre una misma versión. Regresión: al cambiar de versión se verifica **toda** la versión nueva para que las correcciones no introduzcan defectos (no solo los casos que fallaron). [PPT_08 p. 36-40]

**P: ¿Caja negra vs caja blanca?** 🔥
- **Caja negra:** se basa en la especificación (partición de equivalencias, valores límite) o en la experiencia (adivinanza de defectos, exploratorio); no mira el código.
- **Caja blanca:** se basa en la estructura interna y garantiza cobertura (caminos básicos, sentencias, decisión, condición, decisión/condición, múltiple).

[PPT_08 p. 33-35; PPT_09 p. 15]
⚠️ La caja blanca **sí ejecuta** el código (testing dinámico con conocimiento de la estructura). El PDF de alumnos (p. 22) dice lo contrario: errata.
Si derivás los casos del código, solo podés verificar, no validar (apunte de alumno, coherente con PPT_08 p. 52).

**P: ¿Cómo se hace la partición de equivalencias y los valores límite?**
Dos pasos: identificar las clases válidas y no válidas (rangos, valores discretos, selección simple o múltiple) e identificar los casos. Valores límite: variante donde se toman los bordes de cada clase en vez de cualquier representante ("los bugs se esconden en las esquinas"). [PPT_09 p. 17-20; PPT_08 p. 26]
🕳️ Las soluciones de los ejercicios (PPT_09 p. 19 y 22) son imagen. Las técnicas de caja blanca solo se listan en las PPT; el desarrollo está en Myers p. 55-62 y Jorgensen p. 164-189.

**P: ¿Qué incluye la planificación de pruebas?**
Riesgos y objetivos, estrategia, recursos y criterio de aceptación; el control revisa resultados, cobertura y criterio. Artefactos: plan de testing, documento de casos de prueba, reporte de incidentes e informe final. [PPT_08 p. 41-46]
🕳️ La planificación es escasa en las PPT y no está la plantilla IEEE 829 (lo más completo: Myers p. 146-156).

**P: ¿Criterio de aceptación del testing? ¿Cuánto testing es suficiente?**
Decide cuándo termina una fase: costos, porcentaje de tests sin fallas, fallas predichas, ausencia de defectos de cierta severidad. El testing exhaustivo es imposible (ejemplo de 240.000 combinaciones); depende del riesgo y del costo. [PPT_08 p. 56-60]

**P: ¿Principios del testing?**
Muestra la presencia de defectos; el exhaustivo es imposible; testing temprano; agrupamiento de defectos; paradoja del pesticida; depende del contexto; falacia de la ausencia de errores. [PPT_08 p. 61]

**P: ¿Testing funcional y no funcional? ¿Qué es un smoke test?**
Funcional: basado en requerimientos o procesos de negocio. No funcional: el "cómo" funciona (performance, carga, estrés, usabilidad). Smoke test: primera corrida de los tests de sistema para descartar una falla catastrófica. [PPT_08 p. 65-69]

**P: ¿Testing ad hoc vs sistemático?** 🔥
Ad hoc: sin proceso definido ni registro; pierde trazabilidad y reproducibilidad. Sistemático: sigue planificación, especificación, ejecución y reporte, con casos documentados. [RES_Completo p. 141; PPT_08 p. 25, 41-46]

**P: ¿Cuándo se empieza a testear? "No se puede testear hasta tener el código".**
Falso: el testing empieza con los requerimientos (modelo en V) y la planificación y el diseño de casos se adelantan. [PPT_08 p. 47, 53-55] La "regla del 50 %" solo figura en el PDF de alumnos (p. 22).

**P: ¿Puede el programador probar su propio código?**
No debería (PPT_08 p. 62); la excepción es el testing unitario (CLASE_10 §3).

**P: ¿Herramientas para probar?** 🕳️
En las PPT solo aparece JUnit (PPT_08 p. 12-13). Sobre automatización: Toledo p. 94-131.

**P: ¿En el testing tradicional hay retroalimentación?** (Pl. L12)
Sí, pero tardía: llega con la evaluación y el reporte al final de la fase. Por eso un principio ágil es reducir la latencia del feedback. [PPT_08 p. 46; PPT_08b p. 13]

**P: Dato de costos.** ⚠️
RES_Lascano da 30-50 % en un lugar y 20-50 % en otro: la PPT dice 30-50 %. Lo ubica bajo SCM: la PPT lo ubica bajo SQA.

---


## U4.5 Revisiones técnicas
*(Bolilla 10012: 3 sorteos; repreguntada 7 veces, incluyendo V&V.)*

**P: ¿Verificación vs validación?** 🔥
**Verificación:** ¿construimos el producto *correctamente*? (cumplimiento de especificaciones y estándares). **Validación:** ¿construimos el *producto correcto*? (satisface la necesidad real del usuario). V&V es un proceso de ciclo de vida: de las revisiones de requerimientos y diseño a la inspección de código y la prueba; se planifica, es caro y conviene arrancar temprano. [PPT_13 p. 4, 7; PPT_08 p. 52]

**P: ¿Qué es una revisión técnica?** 🔥
Proceso de V&V **estático** (sin ejecutar), aplicable a cualquier representación legible (requerimientos, diseño, código, planes, casos de prueba), para detectar defectos temprano. [PPT_13 p. 15-16]

**P: ¿Hace énfasis en verificación o en validación? Ejemplo de validación.** (Pl. L26)
Sobre todo verifica (revisa contra estándares y especificaciones). Validación: una revisión de requerimientos con stakeholders (apunta a la necesidad del cliente) o las pruebas de aceptación del usuario. [PPT_13 p. 9, 15; CLASE_15 §2]

**P: ¿Qué es una falla? ¿Error vs defecto?** ⚠️ 🔥
Definición **de la cátedra**: **falla** = término genérico (incorrección en un producto de trabajo). **Error** = falla originada en el producto que se inspecciona y que se detecta en la misma etapa. **Defecto** = falla originada en un producto predecesor que pasó a una etapa posterior. [PPT_13 p. 5, 8; CLASE_15 §1]
⚠️ IEEE, ISTQB y Jorgensen usan otra (error = equivocación humana). El PDF de alumnos (p. 20) define falla como "manifestación del defecto". **Para el examen, la de la cátedra.**

**P: Falla mayor, menor y cosmética.**
Mayor: puede causar una falla operacional o un resultado inesperado. Menor: indeseable pero no causa falla operacional. Cosmética: tipeo u ortografía, no cuenta como falla. [PPT_13 p. 8-11]

**P: ¿Por qué revisar? (costo del retrabajo)**
El retrabajo evitable es 40-50 % del desarrollo; corregir tarde multiplica el costo (1-10-100). [PPT_13 p. 7, 12; CLASE_15 §1]

**P: ¿Tipos de revisión técnica?** 🔥
**Walkthrough (recorrida):** el diseñador/programador guía al equipo por el producto mientras los participantes preguntan y comentan; **informal**, sin mediciones y **no es FTR**. **Inspección:** revisión **formal** con roles, checklists y mediciones; su objetivo es detectar y remover defectos. Hoy además: peer review y pull request (herramientas automáticas como SonarQube **no** son revisión técnica). [PPT_13 p. 20, 23, 38; CLASE_15 §3, §5]
⚠️ El PDF lo llama "semiformal" y CLASE_15 dice "sentarse con un compañero": usar la PPT.

**P: ¿Qué NO es una inspección?**
No busca soluciones, no aprueba productos y no evalúa a las personas; en la reunión solo se registran hallazgos. [PPT_13 p. 24, 40]

**P: ¿Cuáles son los roles de la inspección? ¿Cuáles no puede ocupar la misma persona?** 🔥
**Autor** (crea el producto, elige moderador, le entrega el producto, informa el retrabajo), **moderador** (planifica y lidera, entrega el material 48 h antes, coordina y sigue defectos), **lector** (lee en la reunión), **anotador** (registra hallazgos) e **inspector** (examina antes de la reunión y registra su tiempo). Respuesta reportada (Pl. L29): **autor e inspector no pueden ser la misma persona**. [PPT_13 p. 26-28, 16]
🕳️ El material no lo dice textualmente; lo respalda que hay errores que "se le pasan por alto" a quien los origina.

**P: ¿Cuál es el proceso de inspección?** 🔥
**Planificación → visión general → preparación → reunión → corrección → seguimiento.** [PPT_13 p. 28]
⚠️ CLASE_15 §4 omite la visión general y la preparación individual: errata.

**P: ¿Cómo se decide y qué lleva el informe?**
Aceptar sin modificaciones, rechazar o aceptar provisoriamente. El informe dice qué se revisó, quién, qué se encontró y las conclusiones. [PPT_13 p. 34]

**P: ¿Métricas de inspección? ¿Duración y tasas?**
Métricas: densidad de defectos (defectos/tamaño), total de defectos (mayores + menores), esfuerzo de inspección, esfuerzo por defecto, % de reinspecciones. Duración: **2 h máximo**; preparación de 100 LOC/h, inspección de 125 LOC/h y máximo 250 LOC por inspección (documentos: 140 líneas/h y 280 por inspección). [PPT_13 p. 22, 37; RES_Completo p. 131]

**P: Objetivo de las revisiones y diferencias con el testing.**
Detectar y corregir defectos en etapas tempranas. A diferencia del testing: es estática, sirve para cualquier artefacto y es más barata porque encuentra temprano; el testing es dinámico, solo sobre código, caro y tardío. [PPT_13 p. 15-16, 39]

**P: ¿Se hacen inspecciones en Scrum?**
Casi nunca las burocráticas; sí revisiones técnicas como pull requests y code reviews. [CLASE_15 §5]

**P: Herramientas para revisiones.** 🕳️
La PPT solo menciona checklists, métricas y plantillas (PPT_13 p. 18, 20, 22). No hay checklist modelo de cátedra; el de Myers está en p. 39-47.

## U4.6 Testing en ambientes ágiles
*(Bolilla 10017: **la más sorteada** (11 veces, y 2 más en 2026); repreguntada 11 veces.)*
🕳️ PPT_08b (p. 4-12 y 15-21) está en imágenes: el manifiesto, la comparación con el tradicional, el rol del tester, los cuadrantes y las pirámides no tienen texto en `_texto/`. Respaldo en texto: CLASE_11 y Crispin p. 138 y 316.

**P: Diferencias entre testing ágil y tradicional.** 🔥🔥 (11 coloquios; a veces antes de empezar)
Tradicional: fase al final de la cascada, destructiva ("romper"), a cargo del tester, feedback tardío, pirámide **invertida** (mayoría de pruebas end-to-end por GUI), orientada a buscar bugs. Ágil: actividad continua de todo el equipo dentro de la iteración, para construir el mejor sistema y prevenir bugs, feedback rápido, mucha automatización y pirámide con base unitaria. Los conceptos tradicionales (niveles, técnicas) siguen valiendo. [PPT_08b p. 5-13, 20; CLASE_11 §1; PDF p. 19]

**P: ¿Cuál es el manifiesto del testing ágil (5 valores)?**
A lo largo del proyecto > al final; prevenir > encontrar; entender > chequear; construir el mejor sistema > romperlo; responsabilidad del equipo > del tester. [PPT_08b p. 4-9 (imágenes); PDF p. 18]
⚠️ CLASE_11 da solo 4 e incluye "automatizar lo verificable", que no está entre los 5 de la PPT.

**P: ¿Cuáles son los 9 principios?**
El testing se mueve hacia adelante en el proyecto; no es una fase; todos hacen testing; menos latencia de feedback; las pruebas representan expectativas; código limpio; menos documentación; las pruebas son parte del done; conducido por pruebas. [PPT_08b p. 13] (El PDF y CLASE_11 traen listas parciales; la PPT tiene la completa.)
⚠️ "Menos documentación" es reducir la sobrecarga, no dejar de documentar.

**P: ¿Cuáles son las 6 prácticas?**
Unidad e integración automatizadas; regresión de sistema automatizada; exploratorias; TDD; ATDD; pruebas versionadas junto con el código. [PPT_08b p. 14]

**P: ¿Cuáles son los cuadrantes del testing ágil?** 🔥🔥 ("pregunta trampa muy frecuente de Covaro"; salió en ≥ 6 coloquios)
Ejes: negocio vs tecnología, y apoyo al equipo vs crítica al producto.
- **Q1:** pruebas unitarias y de componentes (automatizadas).
- **Q2:** funcionales y story tests (automatizadas y manuales).
- **Q3:** exploratorio, usabilidad, UAT (manual).
- **Q4:** performance, seguridad, "-ilidades" (con herramientas).

Q1-Q2 **apoyan al equipo** a construir; Q3-Q4 **critican el producto** ya construido. [PPT_08b p. 17 (imagen); Crispin p. 138-140]
⚠️ **La numeración no es el orden de ejecución.** Las pruebas de aceptación no son solo Q2: abarcan también Q3 y Q4 (Crispin p. 140). Tené los cuadrantes listos para dibujar: te cortan rápido, y cortar suele indicar que sabés.

**P: ¿Qué es la pirámide de automatización?**
Base de unitarias y de componentes (las de mayor retorno), en el medio aceptación y funcionales a nivel API, arriba GUI y en la punta lo manual. Referencia: unitarias 80-90 %, aceptación 5-15 %, GUI 1-5 %. La tradicional es la **invertida**. [PPT_08b p. 18, 20; Crispin p. 316-317]

**P: ¿Beneficios de automatizar?**
Rapidez, reusabilidad, cobertura, precisión, alcance, reducción de costos. [PPT_08b p. 22]

**P: ¿Cuál es el rol del tester ágil? ¿Hay testers en ágil?** ⚠️
Sí: el tester es un **rol dentro del equipo** (enfoque de equipo completo, la calidad es de todos). Tareas: ambiente de pruebas, casos y datos de las historias, validación del Done, bugs, aceptación con el PO, métricas de calidad; apoya al PO con los criterios de aceptación. [PPT_08b p. 9, 15; Crispin p. 43-58]
⚠️ "El testing ágil no tiene testers" es falso.

**P: ¿Desafíos culturales?**
Cultura organizacional, barreras para el éxito, introducción del cambio, expectativas de la gerencia, "el cambio no es fácil". [PPT_08b p. 16; CLASE_11 §3]

**P: ¿TDD es una técnica de testing o de desarrollo?** 🔥
De **desarrollo**: combina Test First Development y Refactoring, por lo general con pruebas unitarias. [PPT_08b p. 24, 27; PPT_16 p. 5]

**P: ¿Ciclo Red-Green-Refactor y las 3 leyes de TDD?**
Escribir un test que falla (rojo), escribir el código mínimo para que pase (verde) y refactorizar manteniendo el verde. Leyes: no escribir código de producción sin un test que falle; no escribir más test que el necesario para que falle; no escribir más código que el necesario para que pase. Refactoring: transformación que preserva el comportamiento externo y mejora la estructura interna. [PPT_16 p. 7-12; PPT_08b p. 26]
(PPT_17 trae lineamientos de TDD con el caso Taxi Mobile.)

**P: ¿ATDD y BDD?**
ATDD: desarrollo guiado por pruebas de aceptación definidas con el PO o usuario, a partir de los criterios. BDD: solo lo menciona Crispin (p. 167, 205-206). [PPT_08b p. 14; CLASE_11 §2] 🕳️ En las PPT ATDD solo se nombra; desarrollo en Crispin caps. 8-9.

**P: ¿Qué son las pruebas exploratorias?**
Testing manual basado en la experiencia, para encontrar lo que lo automatizado no ve. [PPT_08b p. 14; CLASE_11 §2]

**P: ¿Cómo se visualiza el testing en un tablero Kanban? ¿Quiénes lo hacen? ¿Cuáles son los "pilares"?** (Pl. L61)
Es una actividad de cada ítem, no una columna de fase propia ("Testing is an activity" frente a "Testing is a phase"); lo hace todo el equipo. En el modelo de la cátedra de PPT_10 sí aparece una etapa "En Testing" con su WIP: ver U2.6; decí las dos lecturas y por qué. 🕳️ El material no usa el término "pilares"; probablemente sean los valores y principios.

**P: ¿En qué evento de Scrum se haría el testing?** (WA t5)
Respuesta reportada: Sprint Review. Matiz: según la PPT el testing es continuo durante el sprint y forma parte del Done; la Review es donde se inspecciona el incremento con los interesados.
⚠️ Pregunta ambigua: ver la misma pregunta en U2.5 (dos lecturas: "¿en qué evento?" y "¿cuándo se prueba?"). Aceptar la lectura de fondo (continuo + Definición de Hecho) al calificar.

**P: ¿Qué relación tienen las prácticas continuas con el testing?** 🔥
La CI exige pruebas unitarias y de integración automatizadas; la entrega o el despliegue continuo exigen regresión automatizada. Cada nivel de testing ocupa un eslabón del pipeline (ver U3.3). [CLASE_11 §2, §5; PDF p. 24-25]
