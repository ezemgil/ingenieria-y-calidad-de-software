// Regenera _index/ a partir de _index/_build/temas.json + _index/_build/parts/*.json
// Uso: node "_index/_build/build_index.js"   (desde la raíz de la materia)
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const BUILD = __dirname;
const OUT = path.join(ROOT, '_index');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, ''));
const w = (name, s) => fs.writeFileSync(path.join(OUT, name), s, 'utf8');

const T = rd(path.join(BUILD, 'temas.json'));
const TEMA_IDS = new Set(T.temas.map(t => t.id));
const temaById = Object.fromEntries(T.temas.map(t => [t.id, t]));

// ---------- helpers ----------
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const fixPath = p => String(p || '').replace(/\\/g, '/').replace(/^\.\//, '').replace(/^.*Ingenier[ií]a y Calidad de Software\//, '');
const cleanTopics = arr => [...new Set((Array.isArray(arr) ? arr : String(arr || '').split(/[;,\s]+/))
  .map(x => String(x).trim().toUpperCase().replace(/^U(\d)\.(\d)$/, 'U$1.$2')).filter(x => TEMA_IDS.has(x)))];
const AUTH = { PPT: 1, CLASE: 2, RES: 3, LIB: 4, EXAMEN: 5, BOLILLA: 5, ADMIN: 6, OTRO: 7 };
const typeFromPath = p => {
  const b = path.basename(p);
  if (/^PPT_/.test(b)) return 'PPT'; if (/^LIB_/.test(b)) return 'LIB'; if (/^CLASE_/.test(b)) return 'CLASE';
  if (/^RES_/.test(b)) return 'RES'; if (/^Bolilla_/.test(b)) return 'BOLILLA'; if (/^Examenes\//.test(p)) return 'EXAMEN';
  if (/^00_Programa\//.test(p)) return 'ADMIN'; return 'OTRO';
};
const textoPath = p => /\.(pdf|docx|xlsx)$/i.test(p) ? '_texto/' + p.replace(/\.[^.]+$/, '.txt') : null;
const mdLink = (p, loc) => `[${path.basename(p)}](../${encodeURI(p)})${loc ? ' ' + loc : ''}`;

// ---------- load parts ----------
const partsDir = path.join(BUILD, 'parts');
const parts = fs.existsSync(partsDir) ? fs.readdirSync(partsDir).filter(f => f.endsWith('.json')).sort() : [];
const docs = new Map(), sections = [], conceptsRaw = [], questions = [], bolillas = [];
const problems = [];
for (const f of parts) {
  let j; try { j = rd(path.join(partsDir, f)); } catch (e) { problems.push(`${f}: JSON inválido (${e.message})`); continue; }
  for (const d of j.documents || []) {
    const p = fixPath(d.path); if (!p) continue;
    const prev = docs.get(p) || {};
    docs.set(p, { ...prev, ...Object.fromEntries(Object.entries(d).filter(([, v]) => v !== '' && v != null)), path: p, _part: [...(prev._part || []), f] });
  }
  for (const s of j.sections || []) sections.push({ ...s, path: fixPath(s.path), topics: cleanTopics(s.topics), _part: f });
  for (const c of j.concepts || []) conceptsRaw.push({ ...c, _part: f });
  for (const q of j.questions || []) questions.push({ ...q, source: fixPath(q.source), topics: cleanTopics(q.topics), _part: f });
  for (const b of j.bolillas || []) bolillas.push({ ...b, topics: cleanTopics(b.topics), _part: f });
}

// ---------- full file inventory (every real file must appear) ----------
const SKIP = new Set(['_texto', '_index', '.claude', '.git']);
const allFiles = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name), rel = path.relative(ROOT, abs).replace(/\\/g, '/');
    if (e.isDirectory()) { if (!SKIP.has(rel.split('/')[0])) walk(abs); }
    else if (!/^(CLAUDE\.md|\.gitignore|\.gitattributes)$/.test(rel) && !/\/_LEEME\.md$/.test(rel)) allFiles.push(rel);
  }
})(ROOT);
// photo folders are registered as ".../fotos/"
for (const f of allFiles) {
  const key = /\/fotos\//.test(f) ? f.replace(/\/fotos\/.*/, '/fotos/') : f;
  if (!docs.has(key)) docs.set(key, { path: key, _part: ['(inventario)'] });
}
for (const [p, d] of docs) {
  if (!allFiles.some(f => f === p || (p.endsWith('/fotos/') && f.startsWith(p)))) problems.push(`documento en parts que no existe en disco: ${p}`);
  d.type = (d.type && AUTH[d.type]) ? d.type : typeFromPath(p);
  const folderTopic = (p.match(/\/(U\d\.\d)_/) || [])[1];
  d.primary_topic = cleanTopics([d.primary_topic])[0] || folderTopic || '';
  d.texto = textoPath(p);
}

// ---------- concepts merge ----------
// clave canónica: sin acentos/paréntesis, sin stopwords, singular simple, tokens ordenados
const STOP = new Set(['de', 'del', 'la', 'el', 'las', 'los', 'en', 'un', 'una', 'y', 'e', 'o', 'a', 'al', 'para', 'por', 'con', 'the', 'of', 'and']);
const ckey = s => norm(s).replace(/(\d) (?=[a-z]\b)/g, '$1').split(' ')
  .filter(t => t && !STOP.has(t)).map(t => t.length > 3 ? t.replace(/(es|s)$/, '') : t).sort().join(' ');
// union-find por nombre y alias
const parent = new Map(); const find = k => { while (parent.get(k) !== k) k = parent.get(k); return k; };
const add = k => { if (!parent.has(k)) parent.set(k, k); };
for (const c of conceptsRaw) { const k = ckey(c.name); if (!k) continue; add(k); }
const nameKeys = new Set(parent.keys());
for (const c of conceptsRaw) {
  const k = ckey(c.name); if (!k) continue;
  for (const a of c.aliases || []) { const ak = ckey(a); if (ak && ak !== k && nameKeys.has(ak) && ak.split(' ').length > 1) parent.set(find(ak), find(k)); }
}
const concepts = new Map();
for (const c of conceptsRaw) {
  const key = find(ckey(c.name)); if (!key) continue;
  const cur = concepts.get(key) || { name: c.name, aliases: new Set(), topics: {}, defs: [], related: new Set() };
  (c.aliases || []).forEach(a => a && ckey(a) !== key && cur.aliases.add(a));
  if (c.name !== cur.name && ckey(c.name) !== ckey(cur.name)) cur.aliases.add(c.name);
  const t = cleanTopics([c.topic])[0]; if (t) cur.topics[t] = (cur.topics[t] || 0) + 1;
  if (c.def && !cur.defs.some(d => norm(d.def) === norm(c.def))) cur.defs.push({ def: c.def, part: c._part });
  (c.related || []).forEach(r => r && cur.related.add(r));
  concepts.set(key, cur);
}
// alias → key resolution
const aliasIdx = new Map();
for (const [k, c] of concepts) aliasIdx.set(k, k);
for (const [k, c] of concepts) for (const a of c.aliases) if (!aliasIdx.has(ckey(a))) aliasIdx.set(ckey(a), k);
for (const k0 of parent.keys()) if (!aliasIdx.has(k0)) aliasIdx.set(k0, find(k0));
const resolveConcept = n => aliasIdx.get(ckey(n));
for (const c of concepts.values()) c.topic = Object.entries(c.topics).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
// occurrences
const occ = new Map(); // conceptKey -> [{path, loc, type}]
const addOcc = (n, o) => { const k = resolveConcept(n); if (!k) return; (occ.get(k) || occ.set(k, []).get(k)).push(o); };
for (const s of sections) for (const n of s.concepts || []) addOcc(n, { path: s.path, loc: s.loc, type: docs.get(s.path)?.type || typeFromPath(s.path) });
const qOcc = new Map();
for (const q of questions) for (const n of q.concepts || []) { const k = resolveConcept(n); if (k) (qOcc.get(k) || qOcc.set(k, []).get(k)).push(q); }

// ---------- graph ----------
const nodes = [], edges = [];
const E = (from, to, type, extra) => edges.push({ from, to, type, ...(extra || {}) });
for (const u of T.unidades) nodes.push({ id: u.id, type: 'unidad', label: u.titulo, carpeta: u.carpeta, horas: u.horas });
for (const t of T.temas) { nodes.push({ id: t.id, type: 'tema', label: t.titulo, carpeta: t.carpeta, programa: t.programa }); E(t.id, t.unidad, 'PERTENECE_A'); }
for (const [p, d] of docs) {
  const id = 'doc:' + p;
  nodes.push({ id, type: 'documento', label: d.title || path.basename(p), path: p, texto: d.texto, doc_type: d.type, author: d.author || '', year: d.year || '', pages: d.pages || '', summary: d.summary || '', quality_notes: d.quality_notes || '' });
  if (d.primary_topic) E(id, d.primary_topic, 'UBICADO_EN');
}
sections.forEach((s, i) => { for (const t of s.topics) E('doc:' + s.path, t, 'CUBRE', { loc: s.loc, label: s.label || '' }); });
for (const [k, c] of concepts) {
  const id = 'concepto:' + k;
  nodes.push({ id, type: 'concepto', label: c.name, aliases: [...c.aliases], defs: c.defs.map(d => d.def) });
  if (c.topic) E(id, c.topic, 'DE_TEMA');
  for (const o of occ.get(k) || []) E(id, 'doc:' + o.path, 'APARECE_EN', { loc: o.loc });
  for (const r of c.related) { const rk = resolveConcept(r); if (rk && rk !== k) E(id, 'concepto:' + rk, 'RELACIONADO'); }
}
questions.forEach((q, i) => {
  const id = `pregunta:${i + 1}`;
  nodes.push({ id, type: 'pregunta', label: q.text, exam: q.exam, year: q.year || '', course: q.course || '', kind: q.kind || '', loc: q.loc || '' });
  if (q.source) E(id, 'doc:' + q.source, 'FUENTE', { loc: q.loc });
  q.topics.forEach(t => E(id, t, 'EVALUA'));
  (q.concepts || []).forEach(n => { const k = resolveConcept(n); if (k) E(id, 'concepto:' + k, 'EVALUA'); });
});
for (const b of bolillas) { const id = 'bolilla:' + b.code; nodes.push({ id, type: 'bolilla', label: b.title, seen_dates: b.seen_dates || [] }); b.topics.forEach(t => E(id, t, 'CORRESPONDE_A')); }
// dedupe edges
const seen = new Set(); const edgesU = edges.filter(e => { const k = JSON.stringify(e); return seen.has(k) ? false : seen.add(k); });
w('grafo.json', JSON.stringify({ meta: { generado: new Date().toISOString(), fuente_temas: T.fuente, partes: parts,
  tipos_nodo: ['unidad', 'tema', 'documento', 'concepto', 'pregunta', 'bolilla'],
  tipos_arista: { PERTENECE_A: 'tema→unidad', UBICADO_EN: 'documento→tema (carpeta física)', CUBRE: 'documento→tema con loc (p. N del PDF o § sección)', DE_TEMA: 'concepto→tema principal', APARECE_EN: 'concepto→documento con loc', RELACIONADO: 'concepto→concepto', FUENTE: 'pregunta→documento', EVALUA: 'pregunta→tema/concepto', CORRESPONDE_A: 'bolilla→tema' } },
  nodes, edges: edgesU }, null, 1));

// ---------- TEMAS.md ----------
const qByTopic = t => questions.filter(q => q.topics.includes(t));
let md = `# TEMAS — mapa del programa → material (generado; no editar a mano)\n\nFuente del programa: ${T.fuente}. "loc" usa el índice de página del PDF (= marcas \`=== [p. N] ===\` en \`_texto/\`). Orden de autoridad: PPT (cátedra) > CLASE > RES > LIB.\n\n`;
for (const u of T.unidades) {
  md += `\n## ${u.id} — ${u.titulo}  (\`${u.carpeta}/\`, ${u.horas} h)\n`;
  for (const t of T.temas.filter(x => x.unidad === u.id)) {
    md += `\n### ${t.id} ${t.titulo}\nCarpeta: \`${t.carpeta}/\`\n\nPrograma oficial:\n${t.programa.map(x => '- ' + x).join('\n')}\n\n`;
    const secs = sections.filter(s => s.topics.includes(t.id))
      .sort((a, b) => (AUTH[docs.get(a.path)?.type] || 9) - (AUTH[docs.get(b.path)?.type] || 9) || a.path.localeCompare(b.path));
    if (!secs.length) md += `**Sin material mapeado.**\n`;
    else {
      md += `Material (${secs.length} tramos):\n`;
      let last = '';
      for (const s of secs) {
        if (s.path !== last) { md += `- **${docs.get(s.path)?.type || ''}** \`${s.path}\`${docs.get(s.path)?.texto ? ` → texto: \`${docs.get(s.path).texto}\`` : ''}\n`; last = s.path; }
        md += `  - ${s.loc || ''} — ${s.label || ''}\n`;
      }
    }
    const cs = [...concepts.values()].filter(c => c.topic === t.id).map(c => c.name).sort((a, b) => a.localeCompare(b, 'es'));
    if (cs.length) md += `\nConceptos (${cs.length}): ${cs.join(' · ')}\n`;
    const qs = qByTopic(t.id);
    if (qs.length) {
      const by = {}; qs.forEach(q => by[q.exam] = (by[q.exam] || 0) + 1);
      md += `\nPreguntas de examen: ${qs.length} (${Object.entries(by).map(([k, v]) => k + ': ' + v).join(', ')}) — ver EXAMENES.md\n`;
    }
  }
}
w('TEMAS.md', md);

// ---------- CONCEPTOS.md ----------
let cm = `# CONCEPTOS — glosario (generado; no editar a mano)\n\nFormato: **Concepto** (alias) — tema — definición(es) — dónde aparece (hasta 6, por autoridad) — preguntas de examen.\n\n`;
const sortedC = [...concepts.entries()].sort((a, b) => a[1].name.localeCompare(b[1].name, 'es'));
let letter = '';
for (const [k, c] of sortedC) {
  const L = norm(c.name)[0]?.toUpperCase() || '#'; if (L !== letter) { cm += `\n## ${L}\n`; letter = L; }
  const os = (occ.get(k) || []).sort((a, b) => (AUTH[a.type] || 9) - (AUTH[b.type] || 9)).slice(0, 6).map(o => `\`${o.path}\` ${o.loc || ''}`);
  const qs = (qOcc.get(k) || []).length;
  cm += `- **${c.name}**${c.aliases.size ? ` (${[...c.aliases].join('; ')})` : ''} — ${c.topic || '?'} — ${c.defs.slice(0, 2).map(d => d.def).join(' ‖ ')}${os.length ? `\n  - dónde: ${os.join(' · ')}` : ''}${qs ? `\n  - preguntado en exámenes: ${qs}` : ''}\n`;
}
w('CONCEPTOS.md', cm);

// ---------- EXAMENES.md ----------
let em = `# EXÁMENES — catálogo (generado; no editar a mano)\n\n`;
const freqPath = path.join(BUILD, 'parts', 'final_frecuencias.md');
if (bolillas.length) {
  em += `## Bolillas del final (código → tema)\n| Código | Título | Temas | Fechas vistas |\n|---|---|---|---|\n`;
  for (const b of bolillas) em += `| ${b.code} | ${b.title} | ${b.topics.join(', ')} | ${(b.seen_dates || []).join(', ')} |\n`;
}
if (fs.existsSync(freqPath)) em += `\n## Final: frecuencias y patrones\n(ver también \`Examenes/Final/\`)\n\n` + fs.readFileSync(freqPath, 'utf8').replace(/^# .*\n/, '') + '\n';
const exams = {};
for (const q of questions) { const k = q.source || '?'; (exams[k] = exams[k] || []).push(q); }
const KINDS = [...new Set(['FINAL', 'P1', 'P2', 'SIMULACRO', 'RECUP', ...questions.map(q => q.exam || 'SIN_IDENTIFICAR')])];
for (const kind of KINDS) {
  const qs = questions.filter(q => q.exam === kind); if (!qs.length) continue;
  em += `\n## Preguntas ${kind} (${qs.length})\n`;
  const bySrc = {}; qs.forEach(q => (bySrc[q.source] = bySrc[q.source] || []).push(q));
  for (const [src, list] of Object.entries(bySrc)) {
    em += `\n### \`${src}\`\n`;
    for (const q of list) em += `- [${q.year || ''} ${q.course || ''} ${q.kind || ''}${q.loc ? ' · ' + q.loc : ''}] ${q.text} — **${q.topics.join(', ')}**${(q.concepts || []).length ? ' — ' + q.concepts.join(', ') : ''}\n`;
  }
}
em += `\n## Pregunta → tema (conteo por tema)\n| Tema | P1 | P2 | FINAL | otros |\n|---|---|---|---|---|\n`;
for (const t of T.temas) { const qs = qByTopic(t.id); const c = k => qs.filter(q => q.exam === k).length; em += `| ${t.id} ${t.titulo} | ${c('P1')} | ${c('P2')} | ${c('FINAL')} | ${qs.length - c('P1') - c('P2') - c('FINAL')} |\n`; }
w('EXAMENES.md', em);

// ---------- DOCUMENTOS.md ----------
let dm = `# DOCUMENTOS — inventario completo (generado; no editar a mano)\n\n| Archivo | Tipo | Tema principal | Autor/Año | Págs | Resumen | Notas de calidad | Texto |\n|---|---|---|---|---|---|---|---|\n`;
const esc = s => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
for (const [p, d] of [...docs].sort((a, b) => a[0].localeCompare(b[0]))) dm += `| \`${p}\` | ${d.type} | ${d.primary_topic} | ${esc([d.author, d.year].filter(Boolean).join(' '))} | ${d.pages || ''} | ${esc(d.summary)} | ${esc(d.quality_notes)} | ${d.texto ? '`' + d.texto + '`' : ''} |\n`;
w('DOCUMENTOS.md', dm);

// ---------- report ----------
const unmapped = [...docs].filter(([p, d]) => !sections.some(s => s.path === p) && !['ADMIN', 'EXAMEN', 'BOLILLA'].includes(d.type)).map(([p]) => p);
const rep = { partes: parts.length, documentos: docs.size, secciones: sections.length, conceptos: concepts.size, preguntas: questions.length, bolillas: bolillas.length, nodos: nodes.length, aristas: edgesU.length, documentos_sin_secciones: unmapped, problemas: problems };
console.log(JSON.stringify(rep, null, 1));
