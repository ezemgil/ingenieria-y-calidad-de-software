# Bolilla 10021 — Prácticas continuas en el desarrollo de software
Temas del programa: U3.3 · U3.4 · Veces sorteada: 5 (+ Pl. L159 05/08/2026) · Repreguntada en: 22 coloquios como 2º/3er tema; las estrategias de despliegue (U3.4) aparecen en 5. Es el cuarto "comodín" del final. Conteos aproximados, según EXAMENES.md §2.
Programa oficial: (U3.3) Prácticas continuas (Continuous Integration / Continuous Delivery / Continuous Deployment) · (U3.4) Despliegue de producto. Estrategias para el despliegue de productos.

> **Advertencia de fuentes.** No hay PPT de cátedra para este tema: PPT_01 solo trae una referencia a harness.io sobre blue-green y canary (p. 58), y las carpetas U3.3 y U3.4 están vacías. Las fuentes, por autoridad, son:
> 1. Bibliografía: Sommerville cap. 25 y Berczuk-Appleton, *Agile SCM*.
> 2. Apunte de clase: CLASE_06 § 3 (Meles).
> 3. Resúmenes: RES_Completo p. 102-103 y Temas_que_mas_salen p. 23-25.
>
> Lo que no figura en la bibliografía queda marcado como de apunte o resumen. Una alumna de Meles destacó que nombrar la bibliografía y a sus autores "le gustó" al tribunal (WA t6).

## Guion de exposición (5-8 min)
1. **Arranque: qué son y de dónde vienen.** Son la evolución automatizada de la gestión de configuración y del testing: tres niveles crecientes de automatización (CI, entrega continua y despliegue continuo) para llevar cada cambio de forma frecuente y segura desde el repositorio hasta producción. La disciplina a la que pertenecen es **SCM**, que en ágil adopta las prácticas continuas, con el testing como soporte. [CLASE_06 § 3; Temas_que_mas_salen p. 7, 23; RES_Completo p. 102]
2. **Base técnica: build y construcción del sistema.** El build integra toda la aplicación o parte de ella: extrae componentes del repositorio, compila, corre scripts y empaqueta. Puede ser completo o incremental. Sommerville distingue tres plataformas (desarrollo, servidor de construcción y entorno objetivo) y las funciones de una herramienta de build, entre ellas la automatización de pruebas. [Agile_SCM p. 1; Sommerville p. 711-714]
3. **Integración continua (CI).** Cada desarrollador integra su código a la línea principal varias veces al día. Cada integración dispara automáticamente el build y las pruebas unitarias y de integración. Objetivo: detectar temprano los problemas de integración y evitar la integración big bang. Supone madurez del equipo (idealmente TDD). [Sommerville p. 715-716; CLASE_06 § 3; RES_Completo p. 102]
4. **Pasos de la CI y sus límites.** Según Sommerville: sacar la mainline, construir y probar en el espacio privado, cambiar, volver a probar, ingresar al servidor de construcción, construir y probar allí y, si todo pasa, confirmar en la mainline. No es práctica si el sistema es muy grande o si la plataforma objetivo es distinta: en esos casos se usan construcciones diarias. [Sommerville p. 715-716]
5. **Entrega continua (Continuous Delivery).** Extiende la CI: además se automatizan las pruebas de aceptación y el software queda **siempre listo** para producción. El pase a producción es **manual**: lo decide el negocio o el PO, apretando un botón. La CI es prerrequisito. [CLASE_06 § 3; RES_Completo p. 102-103; Temas_que_mas_salen p. 23-24]
6. **Despliegue continuo (Continuous Deployment).** Todo cambio que pasa el pipeline completo se despliega en producción **automáticamente**, sin intervención humana. Exige una infraestructura robusta. Lo que diferencia a las tres prácticas es el nivel de automatización. [CLASE_06 § 3; RES_Completo p. 103; Temas_que_mas_salen p. 24]
7. **Despliegue de producto y estrategias (U3.4).** El objetivo es que el usuario no note el cambio de versión: sin downtime, con poco riesgo y con rollback fácil.
   - **Blue/Green**: dos entornos de producción idénticos; se despliega y prueba en el inactivo y el balanceador pasa todo el tráfico de golpe. El rollback es inmediato y el costo, el doble de infraestructura.
   - **Canary**: la versión nueva va primero a un porcentaje chico de usuarios y se amplía gradualmente si no hay fallas, con impacto limitado.

   [CLASE_06 § 3; RES_Completo p. 103; Temas_que_mas_salen p. 24; PPT_01 p. 58 (referencia)]
8. **Relación con el testing.** Sin tests automatizados en varios niveles las prácticas continuas no se sostienen. Las unitarias van en el build de CI, las de integración después del build, las de sistema y regresión en el entorno de pruebas (entrega continua) y las de aceptación y no funcionales en staging. [Temas_que_mas_salen p. 24-25; CLASE_11 § 5]
9. **Cierre: relación con SCM, release y ágil.** Los tipos de build de *Agile SCM* (Private System Build, Integration Build, Release Build) muestran quién construye, cuándo y para qué. La gestión de entregas (release) documenta qué versiones componen cada entrega. Todo esto realiza el principio ágil de entregas tempranas y continuas y el principio Lean de entregar lo antes posible. [Agile_SCM p. 2-4; Sommerville p. 717-718; PPT_11 p. 10; PPT_10 p. 3]

## Conceptos obligatorios
| Concepto | Definición (en palabras propias, fiel a la fuente) | Fuente |
|---|---|---|
| Prácticas continuas | Evolución automatizada de SCM y testing: tres niveles de automatización (CI, entrega continua, despliegue continuo) que llevan cada cambio del repositorio a producción. | CLASE_06 § 3; Temas_que_mas_salen p. 7, 23 |
| Build (construcción) | Paso en el que se integra toda o parte de la aplicación: tomar los componentes correctos del repositorio, compilar, generar y empaquetar. Puede ser completo (*clean*) o incremental, y se orquesta con scripts. | Agile_SCM p. 1; Sommerville p. 711-713 |
| Construcción del sistema | Crear un sistema ejecutable completo compilando y vinculando componentes, librerías y configuración. Involucra la plataforma de desarrollo, el servidor de construcción y el entorno objetivo. | Sommerville p. 711-712 |
| Build vs deploy | Build: de código fuente a un artefacto ejecutable empaquetado (compilación, dependencias, pruebas unitarias básicas). Deploy: instalar ese artefacto ya construido en un entorno (dev, test, staging, producción) con su configuración. | Temas_que_mas_salen p. 23 |
| Integración continua (CI) | Práctica de integrar el código a la línea principal con mucha frecuencia; cada integración se verifica con build y pruebas automatizadas para detectar temprano los problemas de integración. | Sommerville p. 715-716; CLASE_06 § 3; RES_Completo p. 102 |
| Pasos de la CI | Sacar la mainline, construir y probar en local, cambiar, volver a probar en local, ingresar al servidor de construcción, construir y probar ahí y confirmar en la mainline solo si pasa. | Sommerville p. 715-716 |
| Límites de la CI / construcción diaria | Con sistemas muy grandes o plataformas objetivo distintas se usa un build diario: a una hora fija se entregan los componentes, se construye el sistema y se lo pasa a pruebas. | Sommerville p. 716-717 |
| Entrega continua (Continuous Delivery) | CI más pruebas de aceptación automatizadas: el software queda siempre en estado desplegable, pero el pase a producción es una decisión humana (negocio o PO). La CI es su prerrequisito. | CLASE_06 § 3; RES_Completo p. 102-103 |
| Despliegue continuo (Continuous Deployment) | Todo cambio que pasa el pipeline completo llega solo a producción, sin intervención humana. | CLASE_06 § 3; RES_Completo p. 103 |
| Pipeline | Serie de pasos automatizados que deben ejecutarse en orden (build, pruebas, empaquetado, despliegue) para que la instalación sea satisfactoria. | RES_Completo p. 103 |
| Blue/Green deployment | Dos entornos de producción idénticos: el azul atiende y la versión nueva se despliega y prueba en el verde. El balanceador redirige todo el tráfico (cero downtime) y el rollback es volver al azul. Duplica el costo de infraestructura. | CLASE_06 § 3; Temas_que_mas_salen p. 24 |
| Canary deployment | Lanzamiento por etapas: la versión nueva va primero a una porción chica de usuarios; si no hay fallas, se amplía gradualmente. Limita el impacto de un bug y es más fluido que blue/green. | RES_Completo p. 103; Temas_que_mas_salen p. 24 |
| Tipos de build (*Agile SCM*) | Private System Build: el desarrollador, antes de cada commit. Integration Build: el equipo, por tarea o diario, con tests automatizados. Release Build: para QA o el cliente, al final de iteración o release; lleva etiqueta y se empaqueta. | Agile_SCM p. 2-4 |
| Release (entrega) | Versión del sistema que se distribuye a los clientes (mayor o menor). Hay que documentarla para poder recrearla exactamente: qué versiones de cada componente la forman. | Sommerville p. 717-718; RES_Completo p. 95 |
| Niveles de testing en el pipeline | Unitarias en el build de CI; de integración después del build; de sistema y regresión en el entorno de pruebas (entrega continua); de aceptación y no funcionales en staging, antes de liberar. | Temas_que_mas_salen p. 24-25 |
| Automatización (pirámide) | Una base amplia de pruebas unitarias y de integración automatizadas; sin automatización, la CI no se sostiene. | CLASE_11 § 5 |

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
- → **SCM (10002)**: es la disciplina a la que pertenecen. Integrar en la rama principal, construir, etiquetar el release y tener repositorio y ramas es SCM. En ágil, SCM "adopta las prácticas continuas". Cuando preguntaron cómo se aplica SCM en ágil, un alumno respondió con prácticas continuas (Pl. L81). [RES_Completo p. 102; PPT_01 p. 33-34, 55; Temas_que_mas_salen p. 7]
- → **Testing tradicional (10010) / niveles de testing**: piden ubicar cada nivel en el pipeline (WA t6; Pl. L72). [Temas_que_mas_salen p. 24-25]
- → **Testing ágil (10017)**: automatización, pirámide, TDD (que es técnica de desarrollo), cuadrantes. "¿Están relacionadas con el testing?" Sí (Pl. L109, L94). [CLASE_11 § 5; Temas_que_mas_salen p. 18]
- → **Línea base**: en la CI de Sommerville, cada mainline que pasa las pruebas se confirma como nueva "línea base", y el release build se etiqueta como se marcan las líneas base. [Sommerville p. 715-716; Agile_SCM p. 3; PPT_01 p. 27]
- → **Métricas (10003)**: los defectos que detectan las pruebas automatizadas de cada build (Pl. L29). [PPT_11 p. 21]
- → **Lean / Manifiesto (10015)**: entregar lo antes posible y entregas tempranas y continuas de software valioso. [PPT_10 p. 3; PPT_11 p. 10]

## Repreguntas reales
| Pregunta (tal como la reportaron) | Respuesta esperada breve | Fuente de la respuesta | Veces / origen |
|---|---|---|---|
| Las 3 prácticas continuas: definir cada una | **CI**: integración frecuente a la línea principal, verificada con build y pruebas unitarias/de integración automáticas. **Entrega continua**: suma pruebas de aceptación automáticas y deja el software siempre desplegable, con pase manual a producción. **Despliegue continuo**: pase automático a producción si se pasa todo el pipeline. | CLASE_06 § 3; RES_Completo p. 102-103; Sommerville p. 715 | Pl. L13, L22, L26, L29, L37, L43, L45, L46, L47, L54, L56, L82, L94, L108, L128; WA t7; PDF p. 2 |
| ¿Para qué sirven las prácticas continuas? | Para detectar errores de integración temprano (feedback inmediato), tener el software siempre en estado entregable y poder entregar seguido y con menos riesgo: cada despliegue lleva pocos cambios. | Sommerville p. 716; RES_Completo p. 102-103; Temas_que_mas_salen p. 23 | Pl. L128 |
| Estrategias de despliegue; "definí una" | **Blue/Green**: dos entornos idénticos, se conmuta el tráfico entero, rollback inmediato, el doble de infraestructura. **Canary**: se libera a un porcentaje chico de usuarios y se amplía gradualmente, con impacto limitado. Ambas buscan cero downtime y que el cambio sea transparente para el usuario. | CLASE_06 § 3; RES_Completo p. 103; Temas_que_mas_salen p. 24 | Pl. L13, L22, L26, L30, L94; PDF p. 2 |
| ¿A qué disciplina pertenecen? ¿Con cuál se relacionan? | **SCM**, de la que son la evolución automatizada; también se apoyan en el testing (automatización). | Temas_que_mas_salen p. 7, 23; RES_Completo p. 102 | Pl. L53, L54 (dijo SCM); WA t7 |
| ¿Cómo se relacionan con el despliegue? | Llevan el producto construido a un **ambiente** (dev, testing, staging, producción). La entrega continua lo deja listo para producción y el despliegue continuo lo instala solo. Build ≠ deploy. | Temas_que_mas_salen p. 23-24 | Pl. L54 (respuesta aceptada: "poner el producto en un ambiente dev/testing/prod") |
| Relación con los niveles de testing / con el testing ágil | Cada nivel ocupa un eslabón del pipeline: unitarias en el build de CI, integración después del build, sistema y regresión en el entorno de pruebas, aceptación y no funcionales en staging. Sin automatización (pirámide) no se sostienen. | Temas_que_mas_salen p. 24-25; CLASE_11 § 5 | Pl. L72, L94, L109; WA t6; PDF p. 2 |
| Diferencia entre build y deploy | Build: compilar, resolver dependencias y empaquetar un artefacto ejecutable, inmutable, con pruebas unitarias básicas. Deploy: instalar ese artefacto en un entorno (configuración, variables, migraciones, arranque de servicios). | Temas_que_mas_salen p. 23 | PDF p. 2 |
| Diferencia entre entrega continua y despliegue continuo | En los dos casos el software está listo para producción. En la entrega, el pase requiere una autorización o un gatillo manual (decisión de negocio). En el despliegue, no hay intervención humana. | CLASE_06 § 3; RES_Completo p. 102-103; Temas_que_mas_salen p. 24 | PDF p. 2; Pl. L37 (la cortaron en entrega continua) |
| Métricas en un ambiente de CI (defectos) y quién las detecta | Defectos detectados por las pruebas automatizadas en cada integración o build (cantidad, severidad, densidad). Respuesta registrada: los detecta la herramienta de integración o control de versiones, si las pruebas están automatizadas. | PPT_11 p. 21 (métricas de defectos). La respuesta de Pl. L29 no tiene respaldo de cátedra | Pl. L29 |
| SCM en ágil, ¿cómo se aplica? (encadenado) | Automatizando al máximo: el control de versiones y la integración entran en el pipeline mediante las prácticas continuas. | PPT_01 p. 55-56; Temas_que_mas_salen p. 7 | Pl. L81 |
| ¿Cuáles son los pasos de la CI? ¿Cuándo no conviene? (probable) | Los 7 pasos de Sommerville. No es práctica con sistemas muy grandes o con plataforma objetivo distinta: entonces se usa un build diario. | Sommerville p. 715-717 | (probable) |
| Tipos de build: private, integration, release (probable) | Private: el desarrollador, antes de cada commit. Integration: el equipo, con tests automatizados, para evitar el big bang. Release: etiquetado y empaquetado para QA o el cliente. | Agile_SCM p. 2-4 | (probable) |

## Trampas y errores que penalizan
- **Entrega continua = despliegue continuo**: no. La diferencia es si el pase a producción es manual (delivery) o automático (deployment). [CLASE_06 § 3; Temas_que_mas_salen p. 24]
- **Build = deploy**: el build produce el artefacto y el deploy lo instala en un entorno. [Temas_que_mas_salen p. 23]
- **CI = una herramienta (Jenkins, GitHub Actions)**: es una práctica; sin pruebas automatizadas y sin integración frecuente no hay CI. [Sommerville p. 715; CLASE_11 § 5]
- **Blue/Green como despliegue gradual**: en blue/green se conmuta todo el tráfico; el gradual es el **canary**. Ver erratas. [CLASE_06 § 3; Temas_que_mas_salen p. 24]
- **Exponer sin relacionar**: el tribunal pide encadenar con SCM, con el despliegue (ambientes) y con los niveles de testing (Pl. L54; WA t6). Hay que decir explícitamente a qué disciplina pertenecen.
- **Decir que TDD es técnica de testing**: es técnica de desarrollo. Aparece cuando se menciona como requisito de madurez para la CI. [Temas_que_mas_salen p. 18; CLASE_06 § 3]

## Erratas del material sobre este tema
- **No hay PPT de cátedra.** CLASE_06 § 3 desarrolla CI/CD, pero PPT_01 no tiene filminas sobre el tema (solo la referencia de p. 58) [ERRATAS_Y_HUECOS]. Ante dudas, manda la bibliografía (Sommerville, Agile_SCM) sobre el apunte y los resúmenes.
- **Blue-Green "gradual".** RES_Completo p. 103 dice que transfiere gradualmente el tráfico de la versión anterior a la nueva. CLASE_06 § 3 y Temas_que_mas_salen p. 24 dicen que el balanceador redirige el 100 % de una vez y que lo gradual es el canary. Usar la de CLASE_06 y Temas_que_mas_salen: es coherente con que RES_Completo p. 103 llame "más fluidas" a las implementaciones canary.
- **CI vs entrega continua en RES_Completo p. 102**: dice que la CI "es asegurar que el software pueda ser desplegado en cualquier momento". Eso es el objetivo de la **entrega continua** (RES_Completo p. 102-103; CLASE_06 § 3); el objetivo de la CI es detectar temprano los errores de integración.
- **Frecuencia de integración.** Temas_que_mas_salen p. 23 dice "mínimo una vez al día"; RES_Completo p. 102 dice "varias veces al día"; Sommerville habla de reconstruir frecuentemente la mainline después de cambios pequeños. No es contradictorio, pero conviene decir "muy frecuente, al menos diaria".
- **"Línea base" en Sommerville.** En sus pasos de CI, cada mainline que pasa las pruebas se confirma como nueva línea base (Sommerville p. 715-716). En la cátedra, la línea base requiere revisión formal y acuerdo, y solo se cambia con control de cambios (PPT_01 p. 28). Si se usa el término al hablar de CI, aclarar la diferencia.

## Dónde repasar (en orden)
1. `U3_Software_como_Producto/U3.1_SCM/PPT_01_SCM.pdf` p. 53-58 (SCM en ágil, que es la puerta de entrada, y la referencia a blue-green/canary en p. 58). No hay más PPT.
2. `_Transversal/LIB_Sommerville_9ed_Ingenieria_de_Software.pdf` p. 711-718 (cap. 25 §25.3 construcción del sistema e integración continua; §25.4 releases).
3. `U3_Software_como_Producto/U3.2_SCM_Agil/LIB_Berczuk_Appleton_2003_Agile_SCM.pdf` p. 1-6 (build, tres tipos de build, continuous building).
4. `U3_Software_como_Producto/U3.1_SCM/CLASE_06_SCM-y-practicas-continuas_Meles.md` § 3.
5. `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` p. 102-103.
6. `Examenes/Final/Temas_que_mas_salen_en_el_final.pdf` p. 2 (preguntas), p. 7 (evolución de SCM) y p. 23-25 (respuestas: CI/CD, build vs deploy, estrategias, niveles de testing).
7. `U4_Aseguramiento_Calidad/U4.6_Testing_Agil/CLASE_11_Testing-en-ambientes-agiles_Covaro.md` § 5 (automatización y pirámide).
8. `_Transversal/RES_Lascano_2023_Parcial1.pdf` p. 43-44 y `_Transversal/RES_Breve_U1-U3.pdf` p. 23 (solo enumeran).

## Huecos del material
- **Sin material de cátedra propio.** U3.3 y U3.4 no tienen PPT ni carpeta con contenido (ver los `_LEEME.md`). La definición "oficial" de cada práctica no está en ninguna filmina.
- **Estrategias de despliegue (U3.4).** Solo hay blue/green y canary, en RES_Completo p. 103, CLASE_06 § 3 y Temas_que_mas_salen p. 24. El programa dice "estrategias" en plural; otras (rolling, feature toggles, A/B) no aparecen en el material: si se mencionan, es sin fuente.
- **El artículo de harness.io** citado en PPT_01 p. 58 no está en la carpeta.
- **Métricas propias de CI/CD** (frecuencia de despliegue, tiempo de recuperación, tasa de fallas): no figuran en el material.
- **Relación con DevOps.** Solo una mención al pasar en RES_Completo p. 157 ("usando DevOps"); no hay desarrollo.
