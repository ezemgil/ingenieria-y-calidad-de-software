# Bolilla 10004 — Estimaciones de Software
Temas del programa: U2.1, U2.4 · Veces sorteada: 6 (Pl. L185 16/12/2026; Pl. L16 04/12/2024; Pl. L27 18/12/2024; Pl. L53 07/08/2025; Pl. L108 18/02/2026; WA t9) · Repreguntada en: ~9 coloquios por estimaciones ágiles (Pl. L30, L44; WA t2, t6, t11) y ~6 por "métrica vs estimación" (Pl. L30, L71; WA t2, t9, t11) (EXAMENES.md §2-3; aproximado). Código 10004 con confianza media (2 registros, EXAMENES.md §5).
Programa oficial: U2.1 "Gestión de Proyectos basados en procesos definidos. Planificación… Métricas y Estimaciones de Software" · U2.4 "Estimaciones en ambientes ágiles".

## Guion de exposición (5-8 min)
1. **Arranque: qué es estimar.** Predecir cuánto durará o costará un proyecto (McConnell) [RES_Completo p. 51; LIB_McConnell p. 34-63]. Por definición una estimación no es precisa [PPT_06 p. 3].
2. **Lo que no es:** estimar no es planear ni planear es estimar; las estimaciones son la base de los planes, pero el plan no tiene por qué coincidir; a mayor diferencia entre estimado y planeado, mayor riesgo; no son compromisos [PPT_06 p. 3]. Usadas como compromisos son peligrosas; lo más valioso es el proceso de hacerlas, que sirve para saber temprano si lo planificado es factible y protege al equipo [PPT_03 p. 3].
3. **Para qué y por qué fallan:** cono de incertidumbre: al principio el error va de 0,25x a 4x y se achica a medida que avanza el proyecto [PPT_06 p. 4]. Errores: información imprecisa, caos en el proyecto, el propio proceso de estimación, actividades omitidas, optimismo [RES_Completo p. 51-52; PPT_06 p. 17].
4. **Qué se estima en tradicional, en orden:** tamaño → esfuerzo → calendario → costo (y recursos críticos) [PPT_05 p. 35; CLASE_04 §2]. Un error en el tamaño arrastra a todo lo demás [PDF p. 11, 15].
5. **Técnicas y métodos:** primero contar [PPT_06 p. 6]. Métodos: basados en la experiencia, en los recursos, en el mercado, en componentes/proceso, algorítmicos [PPT_06 p. 7]. Los de experiencia: datos históricos, juicio experto (puro y Delphi) y analogía [PPT_06 p. 8].
6. **Juicio experto:** puro (un experto estima; si se va, la empresa deja de estimar); es el más usado (~75 %); se estructura con granularidad aceptable, la fórmula (o + 4h + p)/6 y un checklist, "buen comienzo, pésimo final" [PPT_06 p. 11-13]. **Wideband Delphi:** grupo de expertos, estimaciones individuales al coordinador, devolución anónima, nueva discusión, se repite hasta converger; la estimación grupal suele ser mejor que la individual [PPT_06 p. 14-16].
7. **Actividades omitidas y buffers:** requerimientos faltantes, actividades de desarrollo (documentación, revisiones, datos de prueba) y generales (licencias, reuniones); los desarrolladores tienden al optimismo [PPT_06 p. 17].
8. **Ágil: estimación relativa con story points.** Las stories se estiman con una medida de tamaño relativa, no basada en tiempo; somos mejores comparando, es más rápido y da mejor dinámica grupal [PPT_03 p. 4-5]. Tamaño (complejidad, trabajo, cuán grande) no es esfuerzo [PPT_03 p. 6-9]. Escalas: 1-10, talles, 2ⁿ, Fibonacci; elegida la escala no se cambia [PPT_03 p. 10]. Story point: unidad propia del equipo que combina complejidad, riesgo y esfuerzo [PPT_03 p. 11].
9. **Planning poker (Cohn):** combina juicio experto, analogía y desagregación; estiman los que hacen el trabajo; story canónica; cartas boca abajo, se revelan juntas, discuten los extremos y se vuelve a votar [PPT_03 p. 17-21]. **Velocidad:** suma de SP de las stories completas en la iteración; corrige los errores de estimación [PPT_03 p. 15].
10. **Cierre: tradicional vs ágil y relación con métricas.** Absoluta vs relativa; estima el líder/experto vs el equipo; al inicio vs en cada iteración; precisión vs "la precisión es cara" [RES_Completo p. 59-60]. Ágil es empírico: inspeccionar y adaptar es mandatorio [PPT_03 p. 22]. Las métricas reales alimentan las estimaciones (datos históricos) y se comparan contra ellas [CLASE_04 §3; PPT_05 p. 47].

## Conceptos obligatorios
| Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente |
|---|---|---|
| Estimación | Predicción (de tiempo, costo, esfuerzo, tamaño) bajo incertidumbre; por definición no es precisa | PPT_06 p. 3; RES_Completo p. 51 |
| Estimar ≠ planear ≠ comprometer | La estimación es la entrada del plan; el plan suma restricciones de negocio; ninguna de las dos es un compromiso | PPT_06 p. 3; PPT_03 p. 3; CLASE_04 §1 |
| Cono de incertidumbre | El error de la estimación es enorme al inicio (0,25x-4x) y se reduce con el avance | PPT_06 p. 4; LIB_McConnell p. 64-85 |
| Secuencia tradicional | Tamaño → esfuerzo (horas-persona lineales) → calendario → costo; más recursos críticos | PPT_05 p. 35; CLASE_04 §2 |
| Técnica fundamental: contar | Antes de juzgar, contar lo que se pueda contar | PPT_06 p. 6; LIB_McConnell p. 108-121 |
| Métodos de estimación | Experiencia, recursos, mercado, componentes/proceso, algorítmicos | PPT_06 p. 7 |
| Datos históricos | Métricas reales (no estimaciones) de proyectos anteriores usadas para estimar | PPT_06 p. 8-10; CLASE_04 §3 |
| Juicio experto puro | Un experto estudia la especificación y estima; dependencia del experto | PPT_06 p. 11-12 |
| Optimista-pesimista-habitual | (o + 4h + p)/6; útil para empezar, no como resultado final | PPT_06 p. 13 |
| Wideband Delphi | Estimación grupal iterativa con coordinador y feedback anónimo hasta converger | PPT_06 p. 14-16 |
| Actividades omitidas / buffers | Fuente de error más común; se compensa con buffers | PPT_06 p. 17 |
| Estimación relativa | Comparar stories entre sí en lugar de estimar en absoluto | PPT_03 p. 4-5 |
| Tamaño vs esfuerzo | El tamaño mide complejidad, trabajo y magnitud; el esfuerzo depende de quién lo hace (habilidades, conocimiento, experiencia) | PPT_03 p. 6, 9 |
| Story point | Unidad de medida del equipo que combina complejidad, riesgo/incertidumbre y esfuerzo; da el "peso" de la story | PPT_03 p. 11 |
| Escalas | 1-10, talles, 2ⁿ, Fibonacci; una vez elegida no se cambia | PPT_03 p. 10 |
| Planning poker | Técnica de Cohn: juicio experto + analogía + desagregación, con story canónica y cartas | PPT_03 p. 17-21 |
| Velocidad | SP de las stories completas en la iteración; se calcula, no se estima; corrige errores de estimación | PPT_03 p. 15; PDF p. 12 |
| Estimaciones en Lean | Opcionales; pueden ser desperdicio | RES_Completo p. 59; PDF p. 12 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → 10003 Métricas: casi siempre el paso siguiente: diferencia estimación-métrica, básicas, dominios, ejemplo de métrica de proceso (Pl. L16, L27, L53, L108; WA t9: "lo cortaron al pasar a métricas").
- → 10007 Componentes / plan de proyecto: la estimación es una actividad del plan (Pl. L108 lo relacionó con planificación; WA t9 preguntó "¿qué tiene un plan?" y quería monitoreo y control).
- → 10013 User Stories: story points, INVEST (la "E" de estimable), US canónica, spikes ante la incertidumbre (Pl. L44, L86).
- → 10001 Scrum: velocidad vs capacidad, sprint planning, release planning (WA t8; MC de P1 2025).
- → 10021 Prácticas continuas y 10002 SCM: fueron los terceros temas en Pl. L27, L53, L108.

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Qué son, para qué estimamos, qué se estima | Predicción bajo incertidumbre, base para planificar y para saber si el plan es factible; en tradicional: tamaño, esfuerzo, calendario, costo (recursos críticos); en ágil: el tamaño relativo de las stories en SP | PPT_06 p. 3-4; PPT_05 p. 35; PPT_03 p. 3-4 | 4 · Pl. L27, L30, L53; WA t9 |
| ¿Qué diferencia hay entre lo estimado y lo real? | Lo estimado es una predicción con incertidumbre; lo real se mide (métrica). La diferencia es el desvío: se controla comparando lo planificado contra lo real y alimenta futuras estimaciones (datos históricos, velocidad) | PPT_05 p. 47; PPT_06 p. 4; PPT_03 p. 15; CLASE_04 §3 | 1 · Pl. L27 |
| Diferencia entre métrica y estimación | La estimación predice un valor futuro; la métrica mide un valor real. Las métricas se miden contra las estimaciones/el plan, y las métricas históricas sirven para estimar | PDF p. 1, 13; PPT_05 p. 47; CLASE_04 §3 | 5 · Pl. L30, L71; WA t2, t9, t11 |
| Diferencias entre estimaciones tradicionales y ágiles | Absolutas (horas, días) vs relativas (SP); estima el líder o un experto vs el equipo que hace el trabajo; al inicio y buscando precisión vs en cada iteración con poco esfuerzo; alcance fijo vs tiempo fijo | RES_Completo p. 59-60; PPT_03 p. 4-5, 17 | 3 · Pl. L53; WA t9, t11 |
| ¿Cómo se estima en ágil y qué se usa? | Story points, estimación relativa contra una canónica, planning poker | PPT_03 p. 4-21 | 1 · WA t2 |
| Planning poker y story points | Ver guion pasos 8-9 | PPT_03 p. 11, 17-21 | 2 · Pl. L53, L44 |
| Las métricas, ¿contra qué se miden? | Contra las estimaciones y el plan de proyecto (lo planificado vs lo real) | PPT_05 p. 47; WA t9 (el alumno respondió "contra estimaciones") | 1 · WA t9 |
| ¿Por qué la estimación tradicional sigue una secuencia causal rígida? | Porque del tamaño se deriva el esfuerzo, con el esfuerzo y los recursos la duración, y al final el costo; un error de tamaño se propaga | PDF p. 15; CLASE_04 §2 | PDF p. 15 |
| ¿Diferencia entre medir en horas-hombre y en story points? | Las horas son absolutas y dependen de quién hace el trabajo; los SP son relativos y combinan complejidad, esfuerzo e incertidumbre; la duración se deriva con la velocidad | PDF p. 15; PPT_03 p. 4, 9, 11 | PDF p. 15 |
| ¿Para qué sirve el planning poker y qué sesgo evita? | Lograr consenso del equipo; evita el efecto ancla (que el primero que habla o el más senior condicione a los demás) | PDF p. 11, 15 (el término "anclaje" no está en las PPT) | PDF p. 15 |
| Estimaciones: qué se estima, con qué unidad, quién y cuándo (tradicional / ágil) | Responder las 4 partes. Tradicional: tamaño (CU, PF), esfuerzo (horas-persona), calendario, costo; estima el líder o un experto; al inicio y cuando cambia el alcance. Ágil: tamaño en SP; el equipo; en cada sprint | RES_Completo p. 21, 59-60; correcciones P1 2024 4K1 | P1 ×3 (2024 4K1 A y B, 2025 4K4) |
| ¿Por qué no hay relación lineal entre SP y horas? (probable) | El SP no es una medida de tiempo y mezcla complejidad, esfuerzo e incertidumbre; el esfuerzo varía según quién lo haga | PPT_03 p. 4, 9, 11 | (probable; Recup. 2023 preg. 16) |
| ¿Qué es la velocidad? ¿se estima? (probable) | Se calcula al cerrar la iteración con las stories terminadas; nunca en horas | PPT_03 p. 15; PDF p. 12, 14 | (probable; repregunta frecuente de U2.5) |

## Trampas y errores que penalizan
- **Estimación no es plan ni compromiso** [PPT_06 p. 3; PPT_03 p. 3].
- **En ágil no se estima como en tradicional:** estimar tamaño en cantidad de requerimientos y esfuerzo en horas para un proyecto ágil fue calificado 0/15, "No se estima así en ágil" (P1 2024 4K1 variante).
- **"Se estima a medida que avanza" no es respuesta:** "No dice nada esto" (4/15). Decir qué, en qué unidad, quién y cuándo (P1 2024 4K1 Tema B).
- **SP no es tiempo** y no se convierte linealmente a horas [PPT_03 p. 4].
- **La velocidad se calcula, no se estima**, y solo cuentan las stories completas [PPT_03 p. 15; PDF p. 14].
- **Tamaño ≠ esfuerzo** [PPT_03 p. 9].
- **Orden tradicional:** el tamaño va primero [PPT_05 p. 35].
- **Wideband Delphi tiene feedback anónimo vía coordinador**, no es una discusión abierta [PPT_06 p. 15].
- **Grupal vs individual:** para la cátedra la estimación grupal suele ser mejor [PPT_06 p. 14].
- **La escala no se cambia una vez elegida** [PPT_03 p. 10].
- **PERT no es un resultado final:** "un buen comienzo, pero un pésimo final" [PPT_06 p. 13].
- **Mencionar las actividades omitidas** como fuente principal de error [PPT_06 p. 17].
- Hablar con seguridad y relacionarlo con métricas y con el plan: en Pl. L108 recomiendan leer McConnell y no esperar a que pregunten.

## Erratas del material sobre este tema
- **Wideband Delphi:** CLASE_04 §3 lo describe como discusión abierta en la que los extremos argumentan; la PPT_06 p. 15 tiene feedback **anónimo** vía coordinador (ERRATAS_Y_HUECOS). El PDF p. 9 también omite el coordinador y el anonimato.
- **Serie de Fibonacci:** CLASE_04 §4 usa una Fibonacci modificada (…13, 20); la PPT_03 p. 10 y p. 18 define la serie estándar (ERRATAS_Y_HUECOS). Ojo: la decodificación de cartas de la propia PPT_03 p. 20 usa los valores del mazo (0, ½, 1, 2, 3, 5, 8, 13, 20, 40, 100). El PDF p. 11 llama "modificada" a 1, 2, 3, 5, 8, 13, 21, que es la estándar.
- **RES_Completo p. 59** dice que las estimaciones individuales dan mejores resultados que las grupales; la PPT_06 p. 14 dice lo contrario (ERRATAS_Y_HUECOS).
- **RES_Breve** dice que las cartas de poker van de 0 a 100 con tope 8 (ERRATAS_Y_HUECOS).
- **RES_Completo p. 79** pone la velocidad como "métrica de producto" y la capacidad como "velocidad estimada" (ERRATAS_Y_HUECOS); relevante al encadenar con métricas.
- **RES_Completo p. 58** dice que con 13 o más "necesariamente hay que dividir"; la PPT_03 p. 20 pide justificar por qué no se puede dividir con 13 y 20, y recién con 40 dice que no entra en un sprint.

## Dónde repasar (en orden)
1. `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/PPT_06_Estimaciones_de_Software.pdf` p. 2-18.
2. `U2_Gestion_Lean_Agil/U2.4_Estimaciones_Agiles/PPT_03_Estimaciones_Agiles.pdf` p. 2-23.
3. `U1_IS_en_Contexto/U1.3_Proceso_Proyecto_Producto/PPT_05_Componentes_de_Proyecto_SW.pdf` p. 31, 35, 39-40, 47, 50.
4. `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/CLASE_04_Estimaciones-de-software_Covaro.md` §1-4 (con las erratas de arriba).
5. `Examenes/Final/Temas_que_mas_salen_en_el_final.pdf` p. 1-2, 8-15.
6. `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` p. 21, 51-60.
7. `U2_Gestion_Lean_Agil/U2.1_Gestion_Tradicional_Metricas_Estimaciones/LIB_McConnell_2006_Software_Estimation.pdf` p. 34-85 (estimación vs objetivo vs compromiso, cono), p. 108-143 (contar, datos históricos, juicio experto), p. 180-187 (Wideband Delphi). La recomendación de leer McConnell viene de Pl. L108.
8. `U2_Gestion_Lean_Agil/U2.4_Estimaciones_Agiles/LIB_Cohn_2006_Agile_Estimating_and_Planning.pdf` p. 66-107 (story points, planning poker p. 87).

## Huecos del material
- PPT_06 p. 5 ("¿De dónde vienen los errores?"), p. 9-10 (datos históricos) y p. 16 (método de trabajo del Delphi) son imágenes o solo títulos: el contenido está en McConnell caps. 4, 8 y 13 y en RES_Completo p. 51-53.
- Puntos de función, COCOMO, WBS y PERT/CPM como técnicas tradicionales no tienen filmina; solo están en el PDF de temas (p. 10) y en Pressman (p. 626-638) y Sommerville (p. 651-668).
- El "sesgo de anclaje" del planning poker solo figura en el PDF de temas (p. 11, 15), no en las PPT.
- Capacidad del equipo y planificación del release no son parte de esta bolilla, pero suelen preguntarse al encadenar: ver PPT_07.
