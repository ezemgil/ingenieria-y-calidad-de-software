// usage: node pdfimg.js <pdf> <outdir> <prefix>
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const [,, pdf, outdir, prefix] = process.argv;
fs.mkdirSync(outdir, { recursive: true });
const buf = fs.readFileSync(pdf);
const s = buf.toString('latin1');
// index objects
const objs = {};
const re = /(\d+) 0 obj/g; let m;
while ((m = re.exec(s))) { if (!(m[1] in objs)) objs[m[1]] = m.index + m[0].length; }
function dictOf(n) {
  const st = objs[n]; const endobj = s.indexOf('endobj', st); const sp = s.indexOf('stream', st);
  const end = (sp >= 0 && sp < endobj) ? sp : endobj;
  return s.slice(st, end);
}
function streamOf(n) {
  const st = objs[n]; let sp = s.indexOf('stream', st); sp += 6;
  if (s[sp] === '\r') sp++; if (s[sp] === '\n') sp++;
  const d = dictOf(n); const lm = /\/Length (\d+)( 0 R)?/.exec(d);
  let len = +lm[1]; if (lm[2]) len = +/^\s*(\d+)/.exec(dictOf(lm[1]))[1];
  return buf.subarray(sp, sp + len);
}
// pages in order
const root = /\/Root (\d+) 0 R/.exec(s)[1];
let pagesRef; try { pagesRef = /\/Pages (\d+) 0 R/.exec(dictOf(root))[1]; } catch (e) {}
function kids(n) {
  const d = dictOf(n);
  if (/\/Type\s*\/Pages/.test(d)) { const k = /\/Kids\s*\[([^\]]*)\]/.exec(d)[1]; return [...k.matchAll(/(\d+) 0 R/g)].flatMap(x => kids(x[1])); }
  return [n];
}
let pages; try { if (!objs[pagesRef]) throw 1; pages = kids(pagesRef); } catch (e) { pages = []; let i0 = 0; while ((i0 = s.indexOf('/Type/Page>>', i0 + 1)) >= 0) { const j = s.lastIndexOf(' 0 obj', i0); const mm = /(\d+)$/.exec(s.slice(j - 12, j)); pages.push(mm[1]); } console.log("fallback pages", pages); }
function images(n, seen = new Set()) {
  if (seen.has(n)) return []; seen.add(n);
  let d = dictOf(n);
  if (/\/Subtype\s*\/Image/.test(d)) return [n];
  let res = /\/Resources\s*(\d+) 0 R/.exec(d); if (res) d += dictOf(res[1]);
  const xo = /\/XObject\s*<<([^>]*)>>/.exec(d); let out = [];
  let xd = xo ? xo[1] : null;
  const xr = /\/XObject\s*(\d+) 0 R/.exec(d); if (!xd && xr) xd = dictOf(xr[1]);
  if (xd) for (const r of xd.matchAll(/(\d+) 0 R/g)) out = out.concat(images(r[1], seen));
  return out;
}
const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
function crc(b) { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function chunk(t, d) { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); }
function png(w, h, rgb) {
  const sc = Math.max(1, +(process.env.SCALE || 1));
  const cr = (process.env.CROP || '0,0,1,1').split(',').map(Number);
  const X0 = Math.floor(cr[0] * w), Y0 = Math.floor(cr[1] * h);
  const W = Math.floor((cr[2] - cr[0]) * w / sc), H = Math.floor((cr[3] - cr[1]) * h / sc);
  const raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) { raw[y * (W * 3 + 1)] = 0; for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) raw[y * (W * 3 + 1) + 1 + x * 3 + c] = rgb[((Y0 + y * sc) * w + X0 + x * sc) * 3 + c]; }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw, { level: 6 })), chunk('IEND', Buffer.alloc(0))]);
}
console.log("pages", pages); pages.forEach((p, i) => {
  if (process.env.PAGE && +process.env.PAGE !== i + 1) return;
  const ims = images(p);
  ims.forEach((im, j) => {
    const d = dictOf(im); const w = +/\/Width (\d+)/.exec(d)[1], h = +/\/Height (\d+)/.exec(d)[1];
    const filt = /\/Filter\s*\[?\s*\/(\w+)/.exec(d); const data = streamOf(im);
    const f = path.join(outdir, `${prefix}_p${i + 1}${ims.length > 1 ? '_' + j : ''}`);
    if (filt && filt[1] === 'DCTDecode') { fs.writeFileSync(f + '.jpg', data); console.log(f + '.jpg', w, h); return; }
    const rgb = zlib.inflateSync(data);
    fs.writeFileSync(f + '.png', png(w, h, rgb)); console.log(f + '.png', w, h, d.replace(/\s+/g, ' ').slice(0, 120));
  });
});
