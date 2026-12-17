# Ingeniería y Calidad de Software

Base de conocimiento para preparar el final de **Ingeniería y Calidad de Software** (UTN FRC, plan 2023). El programa de referencia es [la planificación 2026](00_Programa/Planificacion_ICS_2026.pdf).

El final es un coloquio: al inscribirse se sortea un tema (bolilla). Si esa exposición es satisfactoria, los docentes piden dos temas más. Se aprueba con 6 y se evalúa todo el programa vigente.

## Por dónde empezar

| Quiero… | Ir a |
|---|---|
| Ver qué material hay sobre un tema del programa | [_index/TEMAS.md](_index/TEMAS.md) |
| Buscar un concepto o una sigla | [_index/CONCEPTOS.md](_index/CONCEPTOS.md) |
| Saber qué se pregunta en parciales y finales | [_index/EXAMENES.md](_index/EXAMENES.md) |
| Revisar errores conocidos de los resúmenes | [_index/ERRATAS_Y_HUECOS.md](_index/ERRATAS_Y_HUECOS.md) |
| Estudiar por bolilla | [Examenes/Final/Fichas/](Examenes/Final/Fichas/) |
| Repasar preguntas frecuentes | [FAQ](Examenes/Final/FAQ_Programa_ICS_2026.md) |

## Estructura

| Carpeta | Contenido |
|---|---|
| `00_Programa/` | Planificación, cronograma y clases grabadas |
| `U1_IS_en_Contexto/` | Unidad 1: ingeniería de software en contexto |
| `U2_Gestion_Lean_Agil/` | Unidad 2: gestión lean-ágil |
| `U3_Software_como_Producto/` | Unidad 3: software como producto |
| `U4_Aseguramiento_Calidad/` | Unidad 4: aseguramiento de calidad |
| `_Transversal/` | Resúmenes de varias unidades y bibliografía |
| `Examenes/` | Parciales transcriptos y material del final |
| `_texto/` | Texto plano de cada PDF, DOCX y XLSX, para buscar |
| `_index/` | Índices generados y grafo de conocimiento |

Prefijos de archivo: `PPT_` filminas de cátedra, `CLASE_` apunte de clase, `RES_` resumen de alumno, `LIB_` bibliografía, `Bolilla_` hoja oficial del final.

Si dos fuentes se contradicen, el orden de autoridad es: PPT > guía oficial (Scrum/Kanban) > LIB > CLASE > RES.

## Práctica con Claude Code

Abriendo esta carpeta con Claude Code quedan disponibles:

| Comando | Qué hace |
|---|---|
| `/simulacro` | Simulacro completo del coloquio, con devolución y nota |
| `/faq-quiz` | Una pregunta al azar del FAQ, calificada de 0 a 10 |
| `/explicar <tema>` | Lo justo para decir un tema en el coloquio, con fuente |
| `/ayuda` | Capacidades y reglas del agente |

Las instrucciones del agente están en [CLAUDE.md](CLAUDE.md).

## Qué está versionado

Se versiona el texto y los binarios de hasta 10 MB. Quedan fuera los archivos más grandes y las fotos, PDF y documentos de Office de los parciales, que pueden mostrar datos personales. Por eso un clon no trae todo el material original.

## Regenerar el índice

Después de agregar material, extraer su texto a `_texto/` y mapearlo (pasos en [CLAUDE.md](CLAUDE.md)). Luego:

```bash
node _index/_build/build_index.js
```

`TEMAS.md`, `CONCEPTOS.md`, `EXAMENES.md`, `DOCUMENTOS.md` y `grafo.json` se generan solos y no se editan a mano.

## Uso del material

Repositorio de estudio personal. Las filminas y los libros pertenecen a sus autores; no redistribuir.
