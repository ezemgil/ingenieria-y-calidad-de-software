---
name: ayuda
description: Muestra qué puede hacer el agente en este proyecto de ICS, para qué está y qué reglas sigue (su constitución). Usar cuando el usuario escriba /ayuda o pregunte "¿qué podés hacer?", "¿para qué servís?" o "¿cuáles son tus reglas?".
---

# /ayuda

Respondé en español rioplatense, breve, sin saludos ni cierres. No modificar archivos ni ejecutar ninguna otra skill.

**Antes de responder**, para no mostrar información vieja: leer el frontmatter de cada `.claude/skills/*/SKILL.md` y usar el `CLAUDE.md` vigente. Listar solo lo que exista.

## Formato

### Propósito
Dos o tres líneas: preparar el final de Ingeniería y Calidad de Software, cómo es ese coloquio y con cuánto se aprueba.

### Comandos
Tabla: comando con sus argumentos · para qué sirve (una línea) · un ejemplo. Una fila por cada skill del proyecto, incluida `/ayuda`.

### Sin comando
Viñetas con lo que se puede pedir en lenguaje natural: buscar un tema o concepto con su fuente y página, consultar qué se pregunta en el final, revisar erratas, incorporar material nuevo y regenerar el índice.

### Constitución
Las reglas de trabajo en este proyecto, tomadas de `CLAUDE.md` y de las skills, una línea cada una. Como mínimo:
- no asumir: ante la duda, preguntar;
- orden de autoridad entre fuentes;
- citar fuente y página, y no inventar;
- en un simulacro, no enseñar ni corregir hasta la devolución;
- qué archivos no se editan a mano;
- privacidad de los exámenes transcriptos.

### Límites
Qué no hay: temas sin material de cátedra o carpetas vacías, bolillas desconocidas y herramientas que faltan en la máquina.

La respuesta entera tiene que entrar en unas 40 líneas.
