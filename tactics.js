// ============================================================================
// TAKTIKA: taktikaskeemid
// Avalehe nupp „Taktika“ avab skeemide nimekirja; skeemi valik avab kaardi koos tingmärkide ja
// taktikalise graafikaga. Faasid (A, B, C, D) näitavad tegevuse käiku; „Esita“ mängib need järjest.
// Kaart on ise joonistatud allika eeskujul (tools/draw_map.py), andmed: data/tactics.js
// (genereeritud: tools/build_tactics.py). Tingmärgid: images/symbols (MIL-STD-2525D osad).
// Graafika (nooled, positsioonid, sild, koolmekoht, tule mõju, siduma, rünnak tulepositsioonilt) joonistatakse siin
// 2525D kujude järgi.
// Kõik tekstid on eesti keeles; inglise keele tõlge tuleb i18n-en.js jaotisest „ui“ (DOM-tõlkija).
// Otsused: projekti dokument Taktika-otsused.md.
// ============================================================================
(function(){
'use strict';

const D = window.TACTICS_DATA;
const screen = document.getElementById('tacticsScreen');
if(!screen || !D || !D.schemes) return;
const SCHEMES = D.schemes;
const NS = 'http://www.w3.org/2000/svg';
const RED = '#D6201A', BLUE = '#1B8FD2', INK = '#1E1E1E';
const S = 0.088;                       // tingmärgi mõõtkava (SVG osad on 612×792, keskpunkt 306,395); skeemil võib olla oma (sym)
let K = 1;                             // graafika ja tähtede mõõtkava (skeemi k; suurem kaart → suurem graafika)
const PH = ['A', 'B', 'C', 'D'];

const CSS = `
#tacticsScreen .tk-panel{padding:18px;}
#tacticsScreen .tk-head{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;}
#tacticsScreen .tk-title{font-family:var(--font-display);font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:var(--bone-dim);}
#tacticsScreen .tk-list{display:grid;gap:12px;max-width:640px;margin:0 auto;}
#tacticsScreen .tk-item{white-space:normal;display:flex;gap:12px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--panel-2);padding:10px;cursor:pointer;color:inherit;font:inherit;letter-spacing:0;text-transform:none;font-weight:400;min-height:0;width:100%;box-sizing:border-box;}
#tacticsScreen .tk-item:hover,#tacticsScreen .tk-item:focus-visible{border-color:var(--olive);}
#tacticsScreen .tk-item img{width:120px;height:82px;object-fit:cover;object-position:left center;flex:0 0 auto;display:block;border:1px solid var(--line);}
#tacticsScreen .tk-item .nm{font-size:15px;font-weight:600;color:var(--bone);line-height:1.3;}
#tacticsScreen .tk-item .meta{font-size:12px;color:var(--bone-dim);margin-top:4px;line-height:1.4;}
#tacticsScreen .tk-name{font-size:17px;font-weight:600;color:var(--bone);margin:0 0 10px;line-height:1.3;}
#tacticsScreen .tk-tools{display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap;}
#tacticsScreen .tk-tools button{min-width:40px;padding-left:10px;padding-right:10px;}
#tacticsScreen .tk-tools .sep{flex:1 1 8px;}
#tacticsScreen .tk-tools button.on{border-color:var(--olive);color:var(--bone);background:var(--panel-2);box-shadow:inset 0 -2px 0 var(--olive);}
#tacticsScreen .tk-map{overflow:auto;border:1px solid var(--line);background:#C5E0B5;-webkit-overflow-scrolling:touch;max-height:72vh;touch-action:pan-x pan-y;overscroll-behavior:contain;}
#tacticsScreen .tk-map svg{display:block;margin:0 auto;user-select:none;-webkit-user-select:none;}
#tacticsScreen .tk-cap{font-size:15px;line-height:1.5;color:var(--bone);margin:10px 0 0;min-height:1.5em;}
#tacticsScreen .tk-cap b{color:var(--olive);margin-right:6px;}
#tacticsScreen .tk-info{display:flex;gap:8px 10px;align-items:center;flex-wrap:wrap;font-size:14px;color:var(--bone);margin-top:6px;min-height:36px;}
#tacticsScreen .tk-info .nm{font-weight:600;}
#tacticsScreen .tk-info .tx{color:var(--bone-dim);}
#tacticsScreen .tk-eq{display:flex;gap:6px;align-items:center;flex-wrap:wrap;flex-basis:100%;}
#tacticsScreen .tk-eq .lab{font-size:12px;color:var(--bone-dim);}
#tacticsScreen .tk-eq button,#tacticsScreen .tk-info > button{min-height:32px;padding:4px 10px;font-size:12px;letter-spacing:.04em;}
#tacticsScreen .tk-note{font-size:12px;color:var(--bone-dim);margin-top:8px;line-height:1.45;}
#tacticsScreen .tk-u{cursor:pointer;}
#tacticsScreen .tk-u.sel .hit{stroke:#FFD23F;stroke-width:2.5;}
#tacticsScreen .dim{opacity:.35;transition:opacity .4s;}
#tacticsScreen .tk-g,#tacticsScreen .tk-u{transition:opacity .4s;}
#tacticsScreen .hid{display:none;}
#tacticsScreen .draw{stroke-dasharray:1;stroke-dashoffset:1;}
#tacticsScreen .draw.go{transition:stroke-dashoffset 1.4s ease;stroke-dashoffset:0;}
#tacticsScreen.tk-fs{position:fixed;inset:0;z-index:950;overflow:auto;background:var(--bg,#151a14);display:block !important;}
#tacticsScreen.tk-fs .tk-panel{max-width:none;margin:0;height:100%;box-sizing:border-box;padding:8px;display:flex;flex-direction:column;}
#tacticsScreen.tk-fs .tk-panel > div:last-child{flex:1;display:flex;flex-direction:column;min-height:0;}
#tacticsScreen.tk-fs .tk-head,#tacticsScreen.tk-fs .tk-name,#tacticsScreen.tk-fs .tk-note{display:none;}
#tacticsScreen.tk-fs .tk-tools{gap:4px;margin-bottom:6px;}
#tacticsScreen.tk-fs .tk-tools button{min-height:34px;padding:4px 9px;font-size:12px;}
#tacticsScreen.tk-fs .tk-map{flex:1;max-height:none;min-height:0;min-width:0;display:flex;}
#tacticsScreen.tk-fs .tk-map svg{margin:auto;flex:none;}
#tacticsScreen.tk-fs .tk-cap{font-size:14px;margin-top:6px;}
#tacticsScreen.tk-fs .tk-info{min-height:0;margin-top:2px;}
/* Telefon rõhtsalt: nupud ja tekst kaardi kõrval, et kaart saaks kogu kõrguse */
@media (orientation:landscape) and (max-height:520px){
#tacticsScreen.tk-fs .tk-panel > div:last-child{display:grid;grid-template-columns:minmax(0,1fr) 200px;grid-template-rows:auto minmax(0,1fr);gap:0 8px;}
#tacticsScreen.tk-fs .tk-map{grid-column:1;grid-row:1 / span 2;}
#tacticsScreen.tk-fs .tk-tools{grid-column:2;grid-row:1;max-height:62vh;overflow:auto;}
#tacticsScreen.tk-fs .tk-tools button{min-height:30px;padding:3px 7px;font-size:11px;min-width:34px;}
#tacticsScreen.tk-fs .tk-tools .tk-z,#tacticsScreen.tk-fs .tk-tools .tk-fsbtn{order:-2;min-width:54px;}
#tacticsScreen.tk-fs .tk-tools .sep{order:-1;flex:0 0 100%;height:0;}
#tacticsScreen.tk-fs .tk-txt{grid-column:2;grid-row:2;overflow:auto;min-height:0;}
#tacticsScreen.tk-fs .tk-cap{font-size:13px;line-height:1.4;margin-top:0;}
}
body.tk-fs-on{overflow:hidden;}
`;
const style = document.createElement('style');
style.id = 'tacticsStyles';
style.textContent = CSS;
document.head.appendChild(style);

function el(tag, cls, text){
  const e = document.createElement(tag);
  if(cls) e.className = cls;
  if(text != null) e.textContent = text;
  return e;
}
function sv(tag, attrs, parent){
  const e = document.createElementNS(NS, tag);
  for(const k in attrs) e.setAttribute(k, attrs[k]);
  if(parent) parent.appendChild(e);
  return e;
}
const rad = a => a * Math.PI / 180;

// ---------------------------------------------------------------------------
// Graafika (2525D kujude järgi)
// ---------------------------------------------------------------------------
// Sujuv kõver punktide kaudu (Catmull-Rom) → tihe punktide jada.
function smooth(pts, step){
  const out = [];
  for(let i = 0; i < pts.length - 1; i++){
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const n = Math.max(2, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / (step || 3)));
    for(let k = 0; k < n; k++){
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const dstr = (pts, close) => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (close ? 'Z' : '');
function arcPts(cx, cy, r, a0, a1, step){
  const n = Math.max(4, Math.round(Math.abs(rad(a1 - a0)) * r / (step || 2)));
  const out = [];
  for(let k = 0; k <= n; k++){ const a = rad(a0 + (a1 - a0) * k / n); out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return out;
}
function arrowHead(g, p, q, color, size){
  const a = Math.atan2(q[1] - p[1], q[0] - p[0]), s = (size || 6) * K;
  sv('path', {d: dstr([[q[0] - s * Math.cos(a - 0.45), q[1] - s * Math.sin(a - 0.45)], q, [q[0] - s * Math.cos(a + 0.45), q[1] - s * Math.sin(a + 0.45)]]),
    fill: 'none', stroke: color, 'stroke-width': 1.6 * K, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'}, g);
}
// Telg (põhirünnak / toetusrünnak): kahe joonega keha, nooleots; põhirünnakul teine nooleots sees.
function axis(g, d){
  const c = smooth(d.pts, 2), w = d.w / 2, hl = d.w * 1.1, hw = d.w * 0.95;
  // kaugus lõpust → noolepea algus
  let acc = 0, cut = c.length - 1;
  for(let i = c.length - 1; i > 0; i--){ acc += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]); if(acc >= hl){ cut = i - 1; break; } }
  const body = c.slice(0, cut + 1), tip = c[c.length - 1], hb = c[cut];
  const nrm = i => { const a = body[Math.max(0, i - 1)], b = body[Math.min(body.length - 1, i + 1)]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; };
  const left = body.map((p, i) => { const n = nrm(i); return [p[0] + n[0] * w, p[1] + n[1] * w]; });
  const right = body.map((p, i) => { const n = nrm(i); return [p[0] - n[0] * w, p[1] - n[1] * w]; });
  const n = nrm(body.length - 1);
  const hL = [hb[0] + n[0] * hw, hb[1] + n[1] * hw], hR = [hb[0] - n[0] * hw, hb[1] - n[1] * hw];
  const outline = [...left, hL, tip, hR, ...right.reverse()];
  sv('path', {d: dstr(outline, false), fill: 'rgba(214,32,26,.13)', stroke: 'none'}, g);
  sv('path', {d: dstr(outline, false), fill: 'none', stroke: RED, 'stroke-width': 1.8, 'stroke-linejoin': 'round', class: 'draw', pathLength: 1}, g);
  if(d.kind === 'main'){
    const dir = [tip[0] - hb[0], tip[1] - hb[1]], L = Math.hypot(dir[0], dir[1]) || 1, k = 0.42;
    const i0 = [hb[0] + dir[0] * k, hb[1] + dir[1] * k];
    const iL = [i0[0] + n[0] * hw * 0.55 - dir[0] / L * 2, i0[1] + n[1] * hw * 0.55 - dir[1] / L * 2];
    const iR = [i0[0] - n[0] * hw * 0.55 - dir[0] / L * 2, i0[1] - n[1] * hw * 0.55 - dir[1] / L * 2];
    const iT = [tip[0] - dir[0] / L * 6, tip[1] - dir[1] / L * 6];
    sv('path', {d: dstr([iL, iT, iR]), fill: 'none', stroke: RED, 'stroke-width': 1.6, 'stroke-linejoin': 'round', class: 'draw', pathLength: 1}, g);
  }
}
// Kindlustatud positsioon: kaar, mille välisküljel on nelinurksed hambad (2525D Fortified Position).
function fort(g, d){
  const color = d.side === 'f' ? BLUE : RED, pts = arcPts(d.cx, d.cy, d.r, d.a0, d.a1, 0.5), out = [];
  const tk = d.tk || 1, th = 3.6 * tk;   // hamba suurus (suurem kaart → suuremad hambad)
  let acc = 0, k = 0, seg = 3.2 * tk, up = false;
  out.push(pts[0]);
  for(let i = 1; i < pts.length; i++){
    acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if(acc >= seg){
      acc = 0; up = !up; k++;
      const a = Math.atan2(pts[i][1] - d.cy, pts[i][0] - d.cx);
      const r0 = up ? d.r : d.r + th, r1 = up ? d.r + th : d.r;
      out.push([d.cx + r0 * Math.cos(a), d.cy + r0 * Math.sin(a)], [d.cx + r1 * Math.cos(a), d.cy + r1 * Math.sin(a)]);
    } else {
      const a = Math.atan2(pts[i][1] - d.cy, pts[i][0] - d.cx), r = up ? d.r + th : d.r;
      out.push([d.cx + r * Math.cos(a), d.cy + r * Math.sin(a)]);
    }
  }
  const attrs = {d: dstr(out), fill: 'none', stroke: color, 'stroke-width': 1.3 * Math.sqrt(tk), 'stroke-linejoin': 'miter'};
  if(d.planned) attrs['stroke-dasharray'] = '3 2.5';
  sv('path', attrs, g);
}
// Miiniväli (2525D Minefield, completed): ristkülik, sees tankitõrjemiinid (täidetud ringid).
function minefield(g, d){
  const w = d.w, h = d.h, x = d.x - w / 2, y = d.y - h / 2, n = Math.max(2, Math.round(h / w));
  sv('rect', {x, y, width: w, height: h, fill: 'rgba(255,255,255,.55)', stroke: RED, 'stroke-width': 1.5 * K}, g);
  for(let i = 0; i < n; i++) sv('circle', {cx: d.x, cy: y + h * (i + 0.5) / n, r: w * 0.26, fill: RED}, g);
}
function route(g, d){
  let pts;
  if(d.arc){ const [cx, cy, r, a0, a1] = d.arc; pts = arcPts(cx, cy, r, a0, a1, 2); }
  else pts = smooth(d.pts, 2);
  const col = d.side === 'f' ? INK : RED;   // vastase (sinise) UAS-i trajektoor on allikas must
  sv('path', {d: dstr(pts), fill: 'none', stroke: col, 'stroke-width': 1.4 * K, 'stroke-linecap': 'round', class: 'draw', pathLength: 1}, g);
  arrowHead(g, pts[pts.length - 3] || pts[0], pts[pts.length - 1], col, 6);
}
// Hävitama (D), maha suruma (S) ja neutraliseerima (N): X ja täht keskel. S: mõlemad jooned katkendlikud
// (kasutaja otsus 17.12); N: üks joon katkendlik (2525D Neutralize).
function xTask(g, d, letter, dashed){
  const r = 12 * K, gap = 6 * K;
  [[45, 225], [135, 315]].forEach(([a, b], i) => {
    [a, b].forEach(ang => {
      const ca = Math.cos(rad(ang)), sa = Math.sin(rad(ang));
      const attrs = {x1: d.x + ca * gap, y1: d.y + sa * gap, x2: d.x + ca * r, y2: d.y + sa * r, stroke: RED, 'stroke-width': 1.8 * K, 'stroke-linecap': 'round'};
      if(dashed === true || (dashed === 'half' && i === 1)) attrs['stroke-dasharray'] = (2.6 * K) + ' ' + (2 * K);
      sv('line', attrs, g);
    });
  });
  const t = sv('text', {x: d.x, y: d.y + 4 * K, 'text-anchor': 'middle', 'font-size': 11 * K, 'font-weight': 700, fill: RED, 'font-family': 'Arial, sans-serif'}, g);
  t.textContent = letter;
}
// Siduma (2525D Fix): sirge joon, keskel siksak, nooleots; täht F alguse juures.
function fix(g, d){
  const dx = d.x1 - d.x0, dy = d.y1 - d.y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const at = (t, o) => [d.x0 + dx * t + nx * o, d.y0 + dy * t + ny * o];
  const amp = 7 * K, pts = [at(0, 0), at(0.25, 0)];
  [[0.35, 1], [0.45, -1], [0.55, 1], [0.65, -1]].forEach(([t, s]) => pts.push(at(t, s * amp)));
  pts.push(at(0.72, 0), at(1, 0));
  sv('path', {d: dstr(pts), fill: 'none', stroke: RED, 'stroke-width': 1.6 * K, 'stroke-linejoin': 'round', class: 'draw', pathLength: 1}, g);
  arrowHead(g, at(0.9, 0), at(1, 0), RED, 6);
  const t = sv('text', {x: d.x0 - ux * 9 * K, y: d.y0 - uy * 9 * K + 4 * K, 'text-anchor': 'middle', 'font-size': 11 * K, 'font-weight': 700, fill: RED, 'font-family': 'Arial, sans-serif'}, g);
  t.textContent = 'F';
}
// Rünnak tulepositsioonilt (2525D Attack by Fire Position): alusjoon tahapoole painutatud otstega, keskelt nool sihtmärgini.
function abf(g, d){
  const dx = d.tx - d.x, dy = d.ty - d.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const h = 16 * K, e = 9 * K;
  const pL = [d.x + nx * h, d.y + ny * h], pR = [d.x - nx * h, d.y - ny * h];
  const base = [[pL[0] - (ux - nx) * e * 0.7, pL[1] - (uy - ny) * e * 0.7], pL, pR, [pR[0] - (ux + nx) * e * 0.7, pR[1] - (uy + ny) * e * 0.7]];
  const st = {fill: 'none', stroke: RED, 'stroke-width': 1.6 * K, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'draw', pathLength: 1};
  sv('path', Object.assign({d: dstr(base)}, st), g);
  sv('path', Object.assign({d: dstr([[d.x, d.y], [d.tx, d.ty]])}, st), g);
  arrowHead(g, [d.x, d.y], [d.tx, d.ty], RED, 6);
}
function bridge(g, d){
  const gg = sv('g', {transform: `translate(${d.x} ${d.y}) rotate(${d.ang || 0}) scale(${K})`}, g);
  [-1, 1].forEach(s => sv('path', {d: `M${s * 9} -14 L${s * 6} -10 L${s * 6} 10 L${s * 9} 14`, fill: 'none', stroke: INK, 'stroke-width': 1.8}, gg));
}
function ford(g, d){
  const gg = sv('g', {transform: `translate(${d.x} ${d.y}) rotate(${d.ang || 0})`}, g);
  [-3.5, 3.5].forEach(o => sv('line', {x1: -14, y1: o, x2: 14, y2: o, stroke: INK, 'stroke-width': 2.4, 'stroke-dasharray': '6 3'}, gg));
}
// Suurtükiväeluure vaatluspost (2525D Forward Observer Outpost): kolmnurk, täpp keskel, joon nurgast.
function fo(g, d){
  const s = 20, h = s * Math.sqrt(3) / 2, top = [d.x, d.y - h * 2 / 3], bl = [d.x - s / 2, d.y + h / 3], br = [d.x + s / 2, d.y + h / 3];
  sv('path', {d: dstr([top, br, bl], true), fill: '#FF8080', stroke: INK, 'stroke-width': 1.3}, g);
  sv('circle', {cx: d.x, cy: d.y, r: 2.6, fill: INK}, g);
  sv('line', {x1: bl[0], y1: bl[1], x2: (top[0] + br[0]) / 2, y2: (top[1] + br[1]) / 2, stroke: INK, 'stroke-width': 1.1}, g);
}
// Kaevik: peenike punane joon, vastase (lääne) poolel väikesed hambad; silt (1., 2. …) ülemise otsa kohal.
// planned = katkendjoon (kaevik ei pruugi olla).
function trench(g, d){
  const pts = smooth(d.pts, 2), th = 4 * K, seg = 5 * K, out = [];
  let acc = 0, up = false;
  for(let i = 0; i < pts.length; i++){
    if(i){ acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if(acc >= seg){ acc = 0; up = !up; } }
    const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], r = pts[Math.max(i - 1, 0)];
    const dx = q[0] - r[0], dy = q[1] - r[1], L = Math.hypot(dx, dy) || 1, o = up ? th : 0;
    out.push([p[0] - dy / L * o, p[1] + dx / L * o]);
  }
  const attrs = {d: dstr(out), fill: 'none', stroke: RED, 'stroke-width': 1.1 * K, 'stroke-linejoin': 'miter'};
  if(d.planned) attrs['stroke-dasharray'] = `${6 * K} ${4 * K}`;
  sv('path', attrs, g);
  if(d.lbl){ const t = sv('text', {x: d.pts[0][0], y: d.pts[0][1] - 8 * K, 'text-anchor': 'middle', 'font-size': 10 * K, 'font-weight': 700, fill: RED, 'font-family': 'Arial, sans-serif'}, g); t.textContent = d.lbl; }
}
// Õhutõrje tegevusala (2525D Short-Range Air Defence Engagement Zone, SHORADEZ): katkendjoonega ala ja silt.
// Klõps sildil näitab nime, selgitust ja kataloogi masinaid (kasutaja 21.12).
function adzone(g, d){
  sv('path', {d: dstr(d.pts, true), fill: 'none', stroke: RED, 'stroke-width': 1.6 * K, 'stroke-dasharray': `${7 * K} ${5 * K}`}, g);
  const fs = 11 * K, t = sv('text', {x: d.lx, y: d.ly, 'text-anchor': 'middle', 'font-size': fs, 'font-weight': 700, fill: RED, 'font-family': 'Arial, sans-serif'}, g);
  t.textContent = d.lbl || 'SHORADEZ';
}
function aa(g, d){
  sv('ellipse', {cx: d.cx, cy: d.cy, rx: d.rx, ry: d.ry, fill: 'none', stroke: INK, 'stroke-width': 2, class: 'draw', pathLength: 1}, g);
}

// ---------------------------------------------------------------------------
// Olek ja joonistamine
// ---------------------------------------------------------------------------
const St = {cur: null, zoom: 1, phase: 'all', sel: null, timer: null};
let tkDepth = 0;                     // selle mooduli history kirjete arv (tagasi-nupp)

const panel = el('div', 'panel tk-panel');
const head = el('div', 'tk-head');
const backBtn = el('button', null, '‹ Tagasi');
backBtn.type = 'button';
const title = el('span', 'tk-title', 'Taktika');
head.append(backBtn, title);
const body = el('div');
panel.append(head, body);
screen.appendChild(panel);

function renderList(){
  body.textContent = '';
  const list = el('div', 'tk-list');
  SCHEMES.forEach(s => {
    const b = el('button', 'tk-item');
    b.type = 'button';
    const img = el('img');
    img.src = s.map; img.alt = ''; img.loading = 'lazy';
    const txt = el('div');
    txt.append(el('div', 'nm', s.name));
    b.append(img, txt);
    b.addEventListener('click', () => go(s.id));
    list.appendChild(b);
  });
  body.appendChild(list);
}

let scene = null;   // {svg, items:[{el, ph, unit}], cap, info, box, btns}
function buildSvg(s){
  K = s.k || 1;
  const sc = s.sym || S;
  const svg = sv('svg', {viewBox: `0 0 ${s.w} ${s.h}`, role: 'img'});
  sv('image', {href: s.map, x: 0, y: 0, width: s.w, height: s.h}, svg);
  const items = [];
  const gl = sv('g', {}, svg);
  const order = ['adzone', 'trench', 'aa', 'minefield', 'fort', 'axis', 'route', 'abf', 'fix', 'bridge', 'ford', 'destroy', 'suppress', 'neutralize', 'fo'];
  s.graphics.slice().sort((a, b) => order.indexOf(a.t) - order.indexOf(b.t)).forEach(d => {
    const g = sv('g', {class: 'tk-g'}, gl);
    ({axis, fort, route, minefield, bridge, ford, fo, aa, fix, abf, adzone, trench,
      destroy: (gg, dd) => xTask(gg, dd, 'D', false), suppress: (gg, dd) => xTask(gg, dd, 'S', true),
      neutralize: (gg, dd) => xTask(gg, dd, 'N', 'half')})[d.t](g, d);
    if(d.t === 'fo') makeHit(g, d.x, d.y, 12, {name: d.name}, items);
    if(d.t === 'adzone') makeHit(g, d.lx, d.ly - 4 * K, 30 * K, {name: d.name, txt: d.txt, cats: d.cats, grp: d.grp}, items);
    items.push({el: g, ph: d.ph || null, hl: d.hl || null, grp: d.grp || null});
  });
  const ul = sv('g', {}, svg);
  s.units.forEach(u => {
    const g = sv('g', {class: 'tk-u'}, ul);
    const w = 612 * sc, h = 792 * sc, x = u.x - 306 * sc, y = u.y - 395 * sc, f = sc / S;
    u.layers.forEach(src => sv('image', {href: src, x, y, width: w, height: h}, g));
    if(u.lbl){ const t = sv('text', {x: u.x + 15 * f, y: u.y + 16 * f, 'font-size': 9.5 * f, 'font-weight': 700, fill: INK, 'font-family': 'Arial, sans-serif'}, g); t.textContent = u.lbl; }
    if(u.mod){ const t = sv('text', {x: u.x + 11 * f, y: u.y - 15 * f, 'font-size': 8.5 * f, 'font-weight': 700, fill: INK, 'font-family': 'Arial, sans-serif'}, g); t.textContent = u.mod; }
    if(u.name) makeHit(g, u.x, u.y, 15 * f, u, items);   // nimeta märk (allika tähendus jäeti välja) ei ole klikitav
    items.push({el: g, ph: u.ph || null, unit: u, grp: u.grp || null});
  });
  const ll = sv('g', {}, svg);
  (s.letters || []).forEach(L => {
    const g = sv('g', {class: 'tk-g'}, ll);
    sv('rect', {x: L.x - 8 * K, y: L.y - 9 * K, width: 16 * K, height: 18 * K, fill: '#fff', stroke: INK, 'stroke-width': 1.2 * K}, g);
    const t = sv('text', {x: L.x, y: L.y + 5 * K, 'text-anchor': 'middle', 'font-size': 13 * K, 'font-weight': 700, fill: INK, 'font-family': 'Arial, sans-serif'}, g);
    t.textContent = L.l;
    items.push({el: g, ph: L.l, letter: true});
  });
  return {svg, items};
}
function makeHit(g, x, y, r, info, items){
  const hit = sv('rect', {class: 'hit', x: x - r, y: y - r - 4, width: 2 * r, height: 2 * r + 4, fill: 'transparent', stroke: 'none'}, g);
  g.classList.add('tk-u');
  g.addEventListener('click', ev => { ev.stopPropagation(); select(g, info); });
  return hit;
}
function select(g, info){
  if(!scene) return;
  scene.svg.querySelectorAll('.tk-u.sel').forEach(e => e.classList.remove('sel'));
  scene.info.textContent = '';
  const sc = SCHEMES.find(x => x.id === St.cur);
  if(!g){ St.sel = null; if(sc && sc.layers) layerCap(sc, St.phase); return; }
  g.classList.add('sel'); St.sel = info;
  // Kihtidega skeemis näitab klõps ka märgi kihi selgitust (kasutaja 21.12): valitud kiht, kui märk kuulub sinna, muidu märgi esimene kiht.
  if(sc && sc.layers){
    const gr = info.grp || [];
    layerCap(sc, gr.includes(St.phase) ? St.phase : (gr.find(id => sc.layers.some(L => L.id === id)) || St.phase));
  }
  scene.info.appendChild(el('span', 'nm', info.name));
  if(info.txt) scene.info.appendChild(el('span', 'tx', info.txt));   // lühiselgitus (nt kõrgema tasandi toetus)
  const SV = window.StructureView, byId = SV && SV._byId;
  // Struktuur: sama nimega üksus motolaskurpolgu struktuuris (data/structures.js).
  if(info.st && byId && byId.get(info.st)){
    const b = el('button', null, 'Ava struktuuris'); b.type = 'button';
    b.addEventListener('click', () => openStructure(info.st));
    scene.info.appendChild(b);
  }
  // Varustus: masinad struktuuri üksusest (st ja eq) või otse kataloogi kirje (cat).
  const cats = [];
  if(info.cat) cats.push(info.cat);
  [info.st, ...(info.eq || [])].filter(Boolean).forEach(id => {
    const u = byId && byId.get(id);
    (u && u.eq || []).forEach(e => { if(e.cat && !cats.includes(e.cat)) cats.push(e.cat); });
  });
  (info.cats || []).forEach(c => { if(!cats.includes(c)) cats.push(c); });   // skeemi enda lisaseosed kataloogi
  const entries = cats.map(catalogEntry).filter(Boolean);
  if(entries.length){
    const row = el('div', 'tk-eq');
    row.appendChild(el('span', 'lab', entries.length === 1 && info.cat ? 'Kataloogis:' : 'Varustus:'));
    entries.forEach(entry => {
      const b = el('button', null, entry.label); b.type = 'button';
      b.addEventListener('click', () => { exitFs(); openModelGallery(entry, 'photos'); });
      row.appendChild(b);
    });
    scene.info.appendChild(row);
  }
}
// Struktuuri avamine: Taktika ekraan peidetakse, aga tema history kirjed ja skeem jäävad alles; struktuur lisab
// ühe kirje. Tagasi struktuurist (äpi nupp või telefoni tagasi) näitab sama skeemi samas faasis ja suurenduses
// (kasutaja 17.12/18.12). Kui struktuurist minnakse mujale (nt avalehele), eemaldab struktuur ka Taktika kirjed (discard).
let keepOnHide = false, parkedY = 0;
function openStructure(id){
  if(!window.StructureView) return;
  stopPlay(); exitFs();
  parkedY = window.scrollY || 0;
  keepOnHide = true;
  try{ window.StructureView.openAt(id, {onReturn: resume, onDiscard: discard}); }
  finally{ keepOnHide = false; }
}
function resume(){
  showAppScreen(null, 'home-active', 'TacticsView');
  screen.style.display = 'block';
  window.scrollTo(0, parkedY);
}
function discard(){
  const n = tkDepth;
  tkDepth = 0;
  St.cur = null;
  screen.style.display = 'none';
  return n;
}
let catMap = null;
function catalogEntry(cat){
  if(!catMap){ catMap = new Map(); if(typeof CATEGORIES !== 'undefined') CATEGORIES.forEach(e => { if(e.files && e.files.length) catMap.set(e.cat, e); }); }
  return catMap.get(cat) || null;
}

// Kihid (faasideta skeem): valitud kihi üksused ja graafika esile, ülejäänud tuhmid; „Kõik“ näitab kõike.
function setLayer(p){
  St.phase = p;
  const s = SCHEMES.find(x => x.id === St.cur);
  scene.items.forEach(it => {
    it.el.classList.remove('hid');
    it.el.classList.toggle('dim', p !== 'all' && !(it.grp && it.grp.includes(p)));
    it.el.querySelectorAll('.draw').forEach(d => d.classList.add('go'));
  });
  scene.btns.forEach(b => b.classList.toggle('on', b.dataset.p === p));
  layerCap(s, p);
}
// Kihi selgitus kaardi all (p = kihi id või 'all').
function layerCap(s, p){
  scene.cap.textContent = '';
  const L = s.layers.find(x => x.id === p);
  if(L) scene.cap.append(el('b', null, L.label), el('span', null, L.text));
  else if(s.desc) scene.cap.appendChild(el('span', null, s.desc));
}
function setPhase(p, animate){
  const s = SCHEMES.find(x => x.id === St.cur);
  if(s.layers) return setLayer(p);
  St.phase = p;
  const idx = PH.indexOf(p);
  scene.items.forEach(it => {
    const k = it.ph ? PH.indexOf(it.ph) : -1;
    const hidden = p !== 'all' && it.ph && k > idx;
    it.el.classList.toggle('hid', !!hidden);
    const cur = it.hl ? it.hl.includes(p) : it.ph === p;
    const dim = p !== 'all' && !hidden && !cur && (it.unit || (it.ph && k < idx));
    it.el.classList.toggle('dim', !!dim);
    it.el.querySelectorAll('.draw').forEach(d => {
      d.classList.remove('go');
      if(animate && it.ph === p) requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('go')));
      else d.classList.add('go');
    });
  });
  scene.btns.forEach(b => b.classList.toggle('on', b.dataset.p === p));
  scene.cap.textContent = '';
  if(!s.phases.length){ if(s.desc) scene.cap.appendChild(el('span', null, s.desc)); }
  else if(p === 'all') scene.cap.appendChild(el('span', null, 'Kõik faasid. Vali faas või vajuta „Esita“.'));
  else {
    const ph = s.phases.find(x => x.id === p);
    scene.cap.append(el('b', null, p), el('span', null, ph ? ph.text : ''));
  }
}
function stopPlay(){ if(St.timer){ clearInterval(St.timer); St.timer = null; } }
function play(){
  stopPlay();
  let i = 0;
  setPhase(PH[0], true);
  St.timer = setInterval(() => { i++; if(i >= PH.length){ stopPlay(); return; } setPhase(PH[i], true); }, 3200);
}

// Täisekraan: Fullscreen API; kui seda pole (iPhone), kaetakse ekraan paigutusega.
function isFs(){ return screen.classList.contains('tk-fs'); }
function enterFs(){
  screen.classList.add('tk-fs'); document.body.classList.add('tk-fs-on');
  // Android: püstiasendis telefon keeratakse rõhtsaks (kaardid on laiad). iPhone seda ei luba: seal on kaart püsti väiksem.
  try{ if(screen.requestFullscreen) screen.requestFullscreen().then(lockLandscape).catch(() => {}); }catch(e){}
  updFsBtn(); refit();
}
function lockLandscape(){
  const o = window.screen && window.screen.orientation;      // `screen` on selles failis mooduli ekraan
  if(!isFs() || !o || !o.lock || !window.matchMedia('(pointer: coarse)').matches) return;
  try{ const p = o.lock('landscape'); if(p && p.catch) p.catch(() => {}); }catch(e){}
}
function refit(){ if(scene && scene.fit) setTimeout(() => scene.fit(), 120); }
window.addEventListener('resize', () => { if(isFs()) refit(); });
function exitFs(){
  if(!isFs()) return;
  screen.classList.remove('tk-fs'); document.body.classList.remove('tk-fs-on');
  try{ window.screen.orientation.unlock(); }catch(e){}
  try{ if(document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); }catch(e){}
  updFsBtn(); refit();
}
document.addEventListener('fullscreenchange', () => { if(!document.fullscreenElement && isFs()){ screen.classList.remove('tk-fs'); document.body.classList.remove('tk-fs-on'); updFsBtn(); refit(); } });
function updFsBtn(){ const b = screen.querySelector('.tk-fsbtn'); if(b){ b.textContent = isFs() ? '✕' : '⛶'; b.setAttribute('aria-label', isFs() ? 'Välju täisekraanist' : 'Täisekraan'); } }

function renderScheme(s){
  body.textContent = '';
  body.appendChild(el('h2', 'tk-name', s.name));
  const tools = el('div', 'tk-tools');
  const btns = [];
  const mk = (txt, fn, cls) => { const b = el('button', cls || null, txt); b.type = 'button'; b.addEventListener('click', fn); tools.appendChild(b); return b; };
  if(s.layers){         // faasideta skeem (kaitse lahingkord): kihinupud
    const all = mk('Kõik', () => setLayer('all')); all.dataset.p = 'all'; btns.push(all);
    s.layers.forEach(L => { const b = mk(L.label, () => setLayer(L.id)); b.dataset.p = L.id; btns.push(b); });
    tools.appendChild(el('span', 'sep'));
  } else if(s.phases.length){
    const all = mk('Kõik', () => { stopPlay(); setPhase('all'); }); all.dataset.p = 'all'; btns.push(all);
    s.phases.forEach(p => { const b = mk(p.id, () => { stopPlay(); setPhase(p.id, true); }); b.dataset.p = p.id; btns.push(b); });
    mk('▶ Esita', play);
    tools.appendChild(el('span', 'sep'));
  }
  const minus = mk('−', () => zoomTo(St.zoom / 1.5), 'tk-z'); minus.setAttribute('aria-label', 'Vähenda');
  const plus = mk('+', () => zoomTo(St.zoom * 1.5), 'tk-z'); plus.setAttribute('aria-label', 'Suurenda');
  const fsb = mk('⛶', () => { isFs() ? exitFs() : enterFs(); }, 'tk-fsbtn'); fsb.setAttribute('aria-label', 'Täisekraan');
  const box = el('div', 'tk-map');
  const {svg, items} = buildSvg(s);
  svg.addEventListener('click', () => select(null));
  box.appendChild(svg);
  const cap = el('p', 'tk-cap'), info = el('div', 'tk-info');
  scene = {svg, items, cap, info, box, btns};
  const apply = () => { svg.style.width = (St.zoom * 100) + '%'; };
  // Täisekraan näitab alati kogu kaarti, ilma nihutamiseta (kasutaja 22.12.2026). Suurendada saab nuppude või näpistusega.
  let fitted = true;            // kasutaja pole ise suurendanud: kaart mahutatakse uuesti, kui ruum muutub (tekst, pööramine)
  scene.fit = () => {
    if(isFs()){ St.zoom = zMin(); apply(); }                  // mõõdetakse ilma kerimisribadeta
    const zh = (box.clientHeight - 1) / (box.clientWidth * s.h / s.w);
    zoomTo(isFs() ? Math.min(1, zh) : 1);
    fitted = true;
  };
  if(window.ResizeObserver) new ResizeObserver(() => { if(isFs() && fitted && box.isConnected) scene.fit(); }).observe(box);
  const zMin = () => isFs() ? 0.2 : 1, zMax = 6;
  // Suurendus nii, et kaardi punkt ekraanipunktis (fx, fy) jääb paigale (vaikimisi kaardiakna keskel).
  function zoomTo(z, fx, fy){
    const r = box.getBoundingClientRect();
    if(fx == null){ fx = r.left + box.clientWidth / 2; fy = r.top + box.clientHeight / 2; }
    const s0 = svg.getBoundingClientRect();
    const px = (fx - s0.left) / (s0.width || 1), py = (fy - s0.top) / (s0.height || 1);
    fitted = false;
    St.zoom = Math.max(zMin(), Math.min(zMax, z));
    apply();
    const s1 = svg.getBoundingClientRect();
    box.scrollLeft += s1.left + px * s1.width - fx;
    box.scrollTop += s1.top + py * s1.height - fy;
  }
  // Kahe sõrmega suurendus (telefon): liigutuse ajal CSS-i transform (sujuv), lõpus päris suurendus.
  // Lehe enda suurendus kaardi kohal on keelatud (touch-action), ühe sõrmega kerimine töötab nagu enne.
  let pin = null;
  const mid = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1;
  box.addEventListener('touchstart', e => {
    if(e.touches.length !== 2) return;
    e.preventDefault();
    const m = mid(e.touches), r = svg.getBoundingClientRect();
    pin = {d0: dist(e.touches), z0: St.zoom, m0: m, m, ratio: 1, left: r.left, top: r.top, px: m[0] - r.left, py: m[1] - r.top};
    svg.style.transformOrigin = '0 0';
  }, {passive: false});
  box.addEventListener('touchmove', e => {
    if(!pin || e.touches.length !== 2) return;
    e.preventDefault();
    const z = Math.max(zMin(), Math.min(zMax, pin.z0 * dist(e.touches) / pin.d0));
    pin.ratio = z / pin.z0; pin.m = mid(e.touches);
    const tx = pin.m[0] - pin.left - pin.px * pin.ratio, ty = pin.m[1] - pin.top - pin.py * pin.ratio;
    svg.style.transform = `translate(${tx}px, ${ty}px) scale(${pin.ratio})`;
  }, {passive: false});
  const pinEnd = e => {
    if(!pin || (e.touches && e.touches.length >= 2)) return;
    const p = pin; pin = null;
    svg.style.transform = ''; svg.style.transformOrigin = '';
    fitted = false;
    St.zoom = p.z0 * p.ratio;
    apply();
    const s1 = svg.getBoundingClientRect();
    box.scrollLeft += s1.left + p.px * p.ratio - p.m[0];
    box.scrollTop += s1.top + p.py * p.ratio - p.m[1];
  };
  box.addEventListener('touchend', pinEnd);
  box.addEventListener('touchcancel', pinEnd);
  ['gesturestart', 'gesturechange'].forEach(t => box.addEventListener(t, e => e.preventDefault()));   // iPhone Safari
  // Arvutis: Ctrl + hiireratas või puuteplaadi näpistus suurendab kursori kohal.
  box.addEventListener('wheel', e => {
    if(!e.ctrlKey) return;
    e.preventDefault();
    zoomTo(St.zoom * Math.exp(-e.deltaY / 200), e.clientX, e.clientY);
  }, {passive: false});
  apply();
  const txt = el('div', 'tk-txt');
  txt.append(cap, info);
  body.append(tools, box, txt, el('p', 'tk-note', 'Maastik on illustratiivne. Allikas: ' + s.source + '.'));
  setPhase('all');
  updFsBtn();
}

function render(){
  stopPlay();
  const s = SCHEMES.find(x => x.id === St.cur);
  if(s) renderScheme(s); else { scene = null; renderList(); }
}

// ---------------------------------------------------------------------------
// Ekraani näitamine, navigeerimine (nagu structures.js)
// ---------------------------------------------------------------------------
function go(id, opts){
  opts = opts || {};
  if(id && !St.cur && !opts.fromPop && typeof pushLayer === 'function'){ pushLayer(); tkDepth++; }
  St.cur = id; St.zoom = 1;
  render();
  window.scrollTo(0, 0);
}
function open(){
  showAppScreen(null, 'home-active', 'TacticsView');   // peidab teised ekraanid ja moodulid (index.html)
  screen.style.display = 'block';
  if(tkDepth === 0 && typeof pushLayer === 'function'){ pushLayer(); tkDepth = 1; }
  St.cur = null;
  render();
  window.scrollTo(0, 0);
}
// Ekraanilt lahkumisel eemaldatakse kõik selle mooduli history kirjed ühe korraga.
function hide(){
  stopPlay(); exitFs();
  if(keepOnHide){ screen.style.display = 'none'; return; }   // struktuur avati Taktikast: kirjed jäävad
  const n = tkDepth;
  tkDepth = 0;
  if(n > 0 && typeof popLayers === 'function') popLayers(n);
  screen.style.display = 'none';
}
function leave(){
  hide();
  if(typeof goHome === 'function') goHome();
}
// Tagasi-nupp (index.html popstate): kirje on juba eemaldatud, seega ainult liigutakse.
function backFromPop(){
  tkDepth = Math.max(0, tkDepth - 1);
  exitFs();
  if(St.cur){ St.cur = null; render(); return; }
  tkDepth = 0;
  leave();
}
const isOpen = () => screen.style.display !== 'none';
backBtn.addEventListener('click', () => {
  exitFs();
  if(St.cur){
    if(tkDepth > 1 && typeof popLayer === 'function'){ popLayer(); tkDepth--; }
    St.cur = null; render();
  } else leave();
});
document.addEventListener('keydown', e => { if(e.key === 'Escape' && isFs()) exitFs(); });

const btn = document.getElementById('startTacticsBtn');
if(btn) btn.addEventListener('click', open);

window.TacticsView = {open, hide, backFromPop, isOpen, _data: D};
})();
