---
name: explicar
description: Explica un tema o concepto de Ingeniería y Calidad de Software con solo lo necesario para decirlo en el coloquio final, sin introducciones ni adornos. Usar cuando el usuario escriba /explicar <tema o concepto> (por ejemplo "línea base", "U3.1" o "10002") o pida que le expliquen algo para el final.
---

# /explicar <tema o concepto>

Devolvé **solo lo que el alumno tendría que decir en el coloquio**, en español rioplatense.

Sin argumento: preguntar qué quiere que le expliques. Si el término es ambiguo o puede ser dos cosas distintas, preguntar cuál.

**Si hay un simulacro en curso en esta conversación**, no explicar: avisar que corta el examen y preguntar si quiere interrumpirlo.

## Buscar (en silencio, de lo más barato a lo más caro)
1. Bolilla o su código o título: `Examenes/Final/Fichas/bolillas.json` y su ficha.
2. Concepto: `Grep` en `_index/CONCEPTOS.md`. Tema (`U3.1`): su sección en `_index/TEMAS.md`.
3. Confirmar el contenido en `_texto/` si el índice no alcanza.
4. Repreguntas y trampas: la ficha y `_index/EXAMENES.md`, "Final: frecuencias y patrones" (§3 y §4).

Autoridad: PPT > Guía oficial > LIB > CLASE > RES. Antes de usar un CLASE o un RES, revisar `_index/ERRATAS_Y_HUECOS.md`.

## Formato
Omitir la sección que no tenga contenido real. No rellenar.

**<Término>** (<término en inglés, si corresponde>)

- **Definición:** la de cátedra, en una o dos frases.
- **Desarrollo:** viñetas cortas en el orden en que conviene decirlas: partes, clasificación, pasos. Completas cuando la cátedra enumera (si son 4 actividades, las 4).
- **Ejemplo:** uno, de una línea.
- **Se relaciona con:** los temas por donde suele encadenar el tribunal, una línea cada uno.
- **Te pueden preguntar:** repreguntas y trampas reales, cada una con la respuesta en una línea.
- **Fuente:** archivo corto y página, en una sola línea al final (`PPT_01_SCM p. 10-12`).

Extensión: un concepto, hasta unas 15 líneas; una bolilla o tema entero, hasta unas 40.

## Reglas
- Nada de saludos, introducciones, resúmenes finales, elogios, consejos de estudio ni ofrecimientos de seguir.
- No contar cómo se buscó.
- No repetir la misma idea en dos secciones.
- No inventar. Si no está en el material, decirlo en una línea; si se completa con conocimiento general, marcarlo como "(fuera del material)".
- Las advertencias van solo si cambian lo que hay que decir (contradicción entre fuentes, errata conocida), en una línea.
- No escribir ni modificar archivos.
