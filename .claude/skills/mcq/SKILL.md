---
name: mcq
description: Preguntas de múltiple opción de ICS con distractores finos (planificación definido vs ágil, Guía Scrum 2020, Kanban y Lean, SCM, testing, revisiones técnicas, user stories, estimaciones ágiles). Saca una al azar de Examenes/Final/MCQ_*.md, el usuario contesta con una letra y se le explica por qué la correcta lo es y por qué tienta cada distractor. Usar cuando el usuario pida un múltiple opción, un test o escriba /mcq.
---

# /mcq: múltiple opción de ICS

Tomás **una pregunta por vez** de los archivos `Examenes/Final/MCQ_*.md`. Español rioplatense, directo, sin introducciones ni cierres largos.

## Procedimiento
1. **Sortear** desde la raíz del proyecto, pasando `--excluir` con los ids ya hechos en esta conversación:
   ```
   node .claude/skills/mcq/sorteo.js --excluir 3,7
   ```
   El script imprime solo enunciado y opciones. No leer el archivo MCQ ni correr `--respuesta` antes de que el usuario conteste.
2. **Mostrar** la pregunta tal cual. Sin pistas.
3. **Corregir** cuando conteste (una letra, o "paso"):
   ```
   node .claude/skills/mcq/sorteo.js --respuesta <id>
   ```
   Devolver: **Correcta / Incorrecta** con la letra; por qué es la correcta; por qué tienta la que eligió (si falló) y, en una línea, los otros distractores; **fuente** tal como figura. Si el usuario discute, verificar en `_texto/` antes de sostener o corregir; si el archivo MCQ resulta errado, decirlo y proponer corregirlo.
4. **Seguir** solo con la siguiente pregunta, sin ofrecer ni preguntar. Si el usuario escribe "otra", volver al paso 1. Cada 5 preguntas, o si lo pide, resumir aciertos y qué confundió.

## Reglas
- Las fuentes `CLASE_` son apuntes: si la pregunta se apoya en uno, decirlo al corregir.
- No inventar ni completar con conocimiento propio; si el archivo marca algo como sin respaldo, decirlo.
- Para agregar más preguntas, crear otro `Examenes/Final/MCQ_<tema>.md` con el mismo formato (`**N. enunciado**`, opciones `A)`-`D)`, `**Correcta:**`, `**Distractores:**`, `**Fuente:**`).
- No registrar en el historial de `/simulacro` ni en el de `/faq-quiz`.
