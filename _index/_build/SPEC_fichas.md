# Especificación: ficha de bolilla para el final de ICS

ROOT = raíz del proyecto
Antes de empezar, leé `ROOT/CLAUDE.md`, que explica la estructura y la convención de páginas.
Las bolillas están en `ROOT/Examenes/Final/Fichas/bolillas.json` (code, titulo, temas, ficha).

## Para qué sirve
La ficha la usan dos lectores:
- **El examinador** (`/simulacro`), para saber qué se espera, qué repreguntar y cómo corregir.
- **El alumno**, para estudiar.

Tiene que ser **fiel a la cátedra**: las PPT_ mandan. Los RES_ y CLASE_ tienen errores documentados en `ROOT/_index/ERRATAS_Y_HUECOS.md`, que hay que leer antes de escribir.

## Fuentes, en este orden
1. `ROOT/_index/TEMAS.md`, en las secciones de los temas de la bolilla: qué documentos y qué páginas.
2. Las PPT_ de esos temas. Leé su texto en `ROOT/_texto/<ruta>.txt` (las páginas están marcadas con `=== [p. N] ===`).
3. Los CLASE_*.md de esos temas.
4. `ROOT/Examenes/Final/Temas_que_mas_salen_en_el_final.pdf` (texto en `_texto/Examenes/Final/...txt`) y `ROOT/_index/EXAMENES.md`:
   - sección "Final: frecuencias y patrones": §3 repreguntas por tema, §4 trampas, §6 qué valoran y qué penalizan;
   - las preguntas FINAL de esta bolilla.
5. Para completar o resolver dudas: `_Transversal/RES_Completo_2023_U1-U4_anotado.pdf` y la bibliografía LIB_ (con la página).
6. Para las bolillas 10005 y 10013, leé también la hoja oficial `ROOT/Examenes/Final/Bolilla_*.pdf` (texto en `_texto/`), que dice qué se espera.

## Formato: `ROOT/Examenes/Final/Fichas/<ficha>` (el nombre está en bolillas.json)
```
# Bolilla <code> — <título>
Temas del programa: U… · Veces sorteada: N · Repreguntada en: N coloquios (según EXAMENES.md; aclarar que es aproximado)
Programa oficial: <ítems del programa 2026 que cubre>

## Guion de exposición (5-8 min)
Pasos numerados (6-10), en el orden en que conviene exponer: arranque (definición y para qué sirve), desarrollo, relaciones y cierre.
Cada paso en 1-2 líneas, con la fuente entre corchetes [PPT_xx p. N].

## Conceptos obligatorios
Tabla: Concepto | Definición de cátedra (en palabras propias, fiel) | Fuente (archivo p. N)
(10-20 filas: lo que no puede faltar en la exposición)

## Relaciones con otros temas (por dónde suele encadenar el tribunal)
Bullets: "→ <otra bolilla/tema>: <cómo se conecta>" (3-6)

## Repreguntas reales
Tabla: Pregunta (tal como la reportaron) | Respuesta esperada breve (2-3 líneas, fiel a la cátedra) | Fuente de la respuesta | Veces / origen (Pl. L.., WA t.., PDF p..)
(Todas las que haya en EXAMENES.md / final_frecuencias para este tema. Si hay menos de 5, agregar preguntas "probables" derivadas del programa y marcarlas como (probable).)

## Trampas y errores que penalizan
Bullets con la trampa y la respuesta correcta, más la fuente.

## Erratas del material sobre este tema
Bullets tomados de ERRATAS_Y_HUECOS.md: qué fuente dice qué y qué es lo correcto según la cátedra.

## Dónde repasar (en orden)
Lista: archivo + páginas/§, empezando por las PPT.

## Huecos del material
Lo que el programa pide y el material no cubre bien (si aplica).
```

## Reglas
- Usá siempre el **índice de página del PDF** (la marca `=== [p. N]`).
- No inventes. Si una respuesta esperada no está respaldada por el material, marcala `(sin fuente en el material)`.
- Definiciones en palabras propias. Las citas textuales, cortas (menos de 15 palabras).
- Si la cátedra y la bibliografía difieren, poné la de la cátedra y anotá la diferencia.
- No modifiques ningún otro archivo de ROOT. No borres nada.
- No hay Python. Usá Bash (grep/sed/awk), node y la herramienta Read.
- Respuesta final al orquestador (menos de 200 palabras): qué fichas escribiste y qué dudas o huecos importantes encontraste.
