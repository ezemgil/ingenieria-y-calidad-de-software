#!/usr/bin/env node
// Sorteo de preguntas del FAQ de ICS. Se corre desde la raíz del proyecto.
//   node .claude/skills/faq-quiz/sorteo.js [--tema U2.5|U3] [--frecuentes] [--incluir-huecos]
//                                          [--flojas] [--excluir 3,17]
//   node .claude/skills/faq-quiz/sorteo.js --respuesta <id>
// Sin --respuesta imprime SOLO la pregunta (la respuesta no se muestra hasta corregir).
const fs = require('fs');
const FAQ = 'Examenes/Final/FAQ_Programa_ICS_2026.md';
const HIST = 'Examenes/Final/Simulacros/FAQ_QUIZ_HISTORIAL.md';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const val = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };

function parse() {
  const lines = fs.readFileSync(FAQ, 'utf8').split(/\r?\n/);
  const qs = [];
  let tema = '', cur = null;
  const close = () => { if (cur) { cur.respuesta = cur.lines.join('\n').trim(); delete cur.lines; qs.push(cur); cur = null; } };
  for (const ln of lines) {
    const h = ln.match(/^##\s+(U\d\.\d)\s+(.*)$/);
    if (h) { close(); tema = h[1] + ' ' + h[2]; continue; }
    if (/^#{1,3}\s/.test(ln) || /^---\s*$/.test(ln)) { close(); continue; }
    const q = ln.match(/^\*\*P:\s*(.+?)\*\*\s*(.*)$/);
    if (q) {
      close();
      cur = { id: qs.length, tema, pregunta: q[1].trim(), extra: q[2].trim(), lines: [] };
      continue;
    }
    if (cur) cur.lines.push(ln);
  }
  close();
  qs.forEach((x, i) => { x.id = i; });
  return qs;
}

const qs = parse();

if (val('--respuesta') !== null) {
  const q = qs[Number(val('--respuesta'))];
  if (!q) { console.error('id inexistente'); process.exit(1); }
  console.log(JSON.stringify({ id: q.id, tema: q.tema, pregunta: q.pregunta, respuesta: q.respuesta }, null, 2));
  process.exit(0);
}

let pool = qs.filter((q) => q.respuesta.length > 40);
if (!flag('--incluir-huecos'))
  pool = pool.filter((q) => !q.extra.includes('🕳️') && !q.pregunta.includes('🕳️') && !q.respuesta.trimStart().startsWith('🕳️'));
const t = val('--tema');
if (t) pool = pool.filter((q) => q.tema.startsWith(t));
if (flag('--frecuentes')) pool = pool.filter((q) => q.extra.includes('🔥'));
const ex = (val('--excluir') || '').split(',').filter(Boolean).map(Number);
pool = pool.filter((q) => !ex.includes(q.id));

if (flag('--flojas')) {
  let flojas = [];
  try {
    flojas = fs.readFileSync(HIST, 'utf8').split(/\r?\n/)
      .filter((l) => l.startsWith('|'))
      .map((l) => l.split('|').map((c) => c.trim()))
      .filter((c) => c.length >= 5 && !isNaN(parseFloat(c[4])) && parseFloat(c[4]) < 6)
      .map((c) => c[3]);
  } catch (e) { /* sin historial */ }
  const f = pool.filter((q) => flojas.some((p) => p && q.pregunta.startsWith(p.slice(0, 60))));
  if (f.length) pool = f;
  else console.error('(sin preguntas flojas en el historial: sorteo en todo el pool)');
}

if (!pool.length) { console.error('No hay preguntas con esos filtros.'); process.exit(1); }
const q = pool[Math.floor(Math.random() * pool.length)];
const marcas = [];
if (q.extra.includes('🔥')) marcas.push('frecuente');
if (q.respuesta.includes('⚠️') || q.extra.includes('⚠️')) marcas.push('trampa');
console.log(JSON.stringify({ id: q.id, tema: q.tema, pregunta: q.pregunta, marcas, preguntas_en_pool: pool.length }, null, 2));
