#!/usr/bin/env node
// Sorteo de preguntas de múltiple opción de ICS. Se corre desde la raíz del proyecto.
//   node .claude/skills/mcq/sorteo.js [--excluir 3,17]
//   node .claude/skills/mcq/sorteo.js --respuesta <n>
// Sin --respuesta imprime SOLO enunciado y opciones (la correcta no se muestra hasta corregir).
const fs = require('fs');
const DIR = 'Examenes/Final';
const args = process.argv.slice(2);
const val = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };

function parse() {
  const files = fs.readdirSync(DIR).filter((f) => /^MCQ_.*\.md$/.test(f));
  const qs = [];
  for (const f of files) {
    const lines = fs.readFileSync(`${DIR}/${f}`, 'utf8').split(/\r?\n/);
    let cur = null;
    const close = () => { if (cur) { qs.push(cur); cur = null; } };
    for (const ln of lines) {
      if (/^##\s/.test(ln) && !/^##\s+Preguntas/.test(ln)) { close(); continue; }
      const q = ln.match(/^\*\*(\d+)\.\s+(.+)\*\*\s*$/);
      if (q) { close(); cur = { archivo: f, n: Number(q[1]), enunciado: q[2], opciones: [], resto: [] }; continue; }
      if (!cur) continue;
      if (/^[A-D]\)\s/.test(ln)) cur.opciones.push(ln);
      else if (ln.trim()) cur.resto.push(ln);
    }
    close();
  }
  qs.forEach((x, i) => { x.id = i + 1; });
  return qs;
}

const qs = parse();
if (!qs.length) { console.error('No hay preguntas MCQ_*.md en ' + DIR); process.exit(1); }

if (val('--respuesta') !== null) {
  const q = qs.find((x) => x.id === Number(val('--respuesta')));
  if (!q) { console.error('id inexistente'); process.exit(1); }
  console.log(JSON.stringify({ id: q.id, archivo: q.archivo, enunciado: q.enunciado, opciones: q.opciones, devolucion: q.resto.join('\n') }, null, 2));
  process.exit(0);
}

const ex = (val('--excluir') || '').split(',').filter(Boolean).map(Number);
const pool = qs.filter((q) => !ex.includes(q.id));
if (!pool.length) { console.log('No quedan preguntas sin hacer en esta sesión.'); process.exit(0); }
const q = pool[Math.floor(Math.random() * pool.length)];
console.log(`[id ${q.id} de ${qs.length}]\n${q.enunciado}\n${q.opciones.join('\n')}`);
