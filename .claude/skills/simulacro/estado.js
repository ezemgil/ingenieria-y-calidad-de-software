// Hook SessionStart: avisa si hay un simulacro sin terminar. Si no lo hay, no imprime nada.
const fs = require('fs');
const path = require('path');

const archivo = path.join(__dirname, '../../../Examenes/Final/Simulacros/EN_CURSO.json');
if (!fs.existsSync(archivo)) process.exit(0);

let detalle;
try {
  const e = JSON.parse(fs.readFileSync(archivo, 'utf8'));
  detalle = `modo ${e.modo}, bolilla ${e.codigo} - ${e.titulo}, fase "${e.fase}", último guardado ${e.actualizado}`;
} catch {
  detalle = 'el archivo de estado no se puede leer';
}
console.log(`Hay un simulacro sin terminar (${detalle}). Antes que nada, invocá la skill simulacro, que le pregunta al usuario si lo retoma o lo descarta. No muestres el contenido de EN_CURSO.json: incluye puntajes privados del tribunal.`);
