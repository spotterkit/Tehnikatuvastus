// ============================================================================
// STRUKTUURID: motolaskurpolgu võimalik struktuur (2024) ja 76. ründedessantdiviis
// Avalehe nupp „Struktuurid“ avab struktuuride nimekirja (juur `list: true`), sealt polgu või diviisi skeemi. Liikumine samm-sammult: klõps alluval üksusel avab
// selle skeemi (kui tal on alluvaid) või üksuse info. Üleval on rada (Motolaskurpolk › Tankipataljon).
// Üksuse infos: isikkoosseis, juhtimine, jaod ja ametikohad, vene nimi, varustus (masinad, relvad, seadmed).
// Masinakaart viib kataloogi kirjeni (openModelGallery); kataloogis puuduv masin on hall.
//
// Nimekirja kohal nupp „Harjuta struktuure“: küsimused ja vaade on failis structure-practice.js (laetakse enne seda faili).
//
// Andmed: data/structures.js (genereeritud). Tingmärgid: images/symbols (MIL-STD-2525D osad, nagu
// symbol-practice.js). Kõik tekstid on eesti keeles; inglise keele tõlge tuleb i18n-en.js jaotisest
// „structures“ (DOM-tõlkija). Allikaid äpp ei näita (kasutaja otsus 02.12.2026).
// ============================================================================
(function(){
'use strict';

const D = window.STRUCTURE_DATA;
const screen = document.getElementById('structureScreen');
if(!D || !D.root || !screen) return;

const BASE = 'images/symbols/';
// Tingmärgi kihid üksuse liigi järgi (raam ja suurusmärk lisatakse eraldi).
const SYM = {
  ml:      ['icon_10121102_3.svg'],
  inf:     ['icon_10121100_3.svg'],
  ags:     ['icon_ags.svg'],               // automaatgranaadiheitja – äpi oma märk (kasutaja 21.12)
  assault: ['icon_10121102_3.svg', 'mod1_10031.svg'],
  reserve: ['icon_10121100_3.svg'],
  armor:   ['icon_10120500.svg'],
  spg:     ['icon_10130301.svg'],
  mrl:     ['icon_10130300.svg', 'mod1_10411.svg'],
  mortar:  ['icon_10130800.svg'],
  recon:   ['icon_10121300_3.svg'],
  sniper:  ['icon_10121500.svg'],
  hq:      ['ovr_juhtimine_joon.svg'],
  fahq:    ['icon_10130300.svg', 'ovr_juhtimine_joon.svg'],
  at:      ['ovr_10120400_3.svg'],
  ad:      ['icon_10130102_3.svg'],
  eng:     ['icon_10140700.svg'],
  cbrn:    ['icon_10140100.svg'],
  maint:   ['icon_10161100.svg'],
  sup:     ['icon_10163400_3.svg'],
  trans:   ['icon_10163600.svg'],
  med:     ['icon_10161300_3.svg'],
  mp:      ['icon_10141200.svg'],
  uav:     ['ovr_UxS.svg'],
  sig:     ['icon_10111000_3.svg'],
  fp:      [],
  band:    [],
  // 76. ründedessantdiviis (rc159): ründedessant = soomusjalavägi + Air Mobile/Air Assault (mod1 01); õhudessant = + Airborne (mod2 01)
  aa:      ['icon_10121102_3.svg', 'mod1_10011.svg'],                       // ründedessant (kasutaja 18.12)
  para:    ['icon_10121102_3.svg', 'mod1_10011.svg', 'ovr_mod2_10012.svg'], // õhudessant (kasutaja 18.12)
  art:     ['icon_10130300.svg'],
  adgen:   ['icon_10130100_3.svg'],
  adgun:   ['icon_10130101_3.svg'],
  adfc:    ['icon_10130100_3.svg'],                                         // õhutõrje kaar + FC keskel (kasutaja 18.12)
  fafc:    ['icon_10130300.svg'],                                            // suurtükiväe tulejuhtimine: täpp + FC (kasutaja 18.12)
  atv:     ['icon_10120401_3.svg', 'mod1_10011.svg'],                         // tankitõrje (soomustatud, ovaal) + V (kasutaja 18.12)
  atarm:   ['icon_10120401_3.svg'],
  tahq:    ['icon_10130302_3.svg', 'ovr_juhtimine_joon_v.svg', 'mod1_10011.svg'],   // kasutaja 18.12
  adaa:    ['icon_10130102_3.svg', 'mod1_10011.svg'],                            // kasutaja 18.12
  land:    ['icon_10163400_3.svg', 'mod1_10011.svg'],
  ew:      ['icon_10150500.svg'],
  medair:  ['icon_10161300_3.svg', 'mod1_10011.svg'],
};
// Standardiväline tekst raamis (nagu Kaitseväe skeemil): R = reserv, FP = komandandiüksus.
const SYM_TEXT = {reserve: {t: 'R', y: 300, s: 80}, fp: {t: 'FP', y: 437, s: 110}, adfc: {t: 'FC', y: 420, s: 90}, fafc: {t: 'FC', y: 500, s: 62}};

// SVG osade lõuend on 612×792; tingmärk koos suurusmärgiga mahub sellesse aknasse (nagu symbol-practice.js).
const CROP = {x: 100, y: 135, w: 412, h: 460};
const IMG_CSS = `position:absolute;width:${(612 / CROP.w * 100).toFixed(4)}%;height:${(792 / CROP.h * 100).toFixed(4)}%;` +
  `left:${(-CROP.x / CROP.w * 100).toFixed(4)}%;top:${(-CROP.y / CROP.h * 100).toFixed(4)}%;`;

const CSS = `
#structureScreen .st-panel{padding:18px;}
#structureScreen .st-head{display:flex;align-items:center;gap:10px;margin-bottom:6px;flex-wrap:wrap;}
#structureScreen .st-title{font-family:var(--font-display);font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:var(--bone-dim);}
.st-crumbs{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center;font-size:13px;color:var(--bone-dim);margin:6px 0 14px;}
.st-crumbs button{background:none;border:none;padding:2px 0;color:var(--bone-soft,var(--bone));text-decoration:underline;cursor:pointer;font-size:13px;letter-spacing:0;text-transform:none;font-weight:400;min-height:0;}
.st-crumbs .sep{opacity:.6;}
.st-crumbs .cur{color:var(--bone);font-weight:600;}
.st-sym{position:relative;aspect-ratio:${CROP.w}/${CROP.h};overflow:hidden;flex:0 0 auto;}
.st-sym img,.st-sym svg{${IMG_CSS}pointer-events:none;user-select:none;}
.st-top{display:flex;gap:14px;align-items:center;border:1px solid var(--line);background:var(--panel-2);padding:12px;margin:0 auto;max-width:560px;}
.st-top .st-stage{background:#f4f4ee;padding:6px;}
.st-top .st-sym{width:92px;}
.st-top .nm{font-size:18px;font-weight:600;color:var(--bone);line-height:1.25;}
.st-top .meta{font-size:13px;color:var(--bone-dim);margin-top:3px;}
.st-top .acts{margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;}
.st-note{max-width:560px;margin:8px auto 0;font-size:12px;color:var(--bone-dim);line-height:1.45;text-align:center;}
.st-tree{position:relative;margin-top:18px;padding-top:18px;}
.st-tree:before{content:"";position:absolute;left:50%;top:0;height:18px;border-left:2px solid var(--line);}
.st-kids{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:18px 20px;border-top:2px solid var(--line);padding-top:14px;}
.st-card{white-space:normal;position:relative;min-width:0;width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--panel-2);padding:8px 8px 10px;cursor:pointer;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;color:inherit;font:inherit;letter-spacing:0;text-transform:none;font-weight:400;min-height:0;}
.st-card:hover,.st-card:focus-visible{border-color:var(--olive);}
.st-card .st-stage{background:#f4f4ee;padding:4px;width:100%;box-sizing:border-box;display:flex;justify-content:center;}
.st-card .st-sym{width:70%;max-width:110px;}
.st-card .nm{font-size:13px;line-height:1.3;color:var(--bone);overflow-wrap:anywhere;hyphens:auto;font-weight:600;max-width:100%;}
.st-card .meta{font-size:12px;color:var(--bone-dim);}
.st-card .chips{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;}
.st-chip{font-size:11px;padding:1px 6px;border:1px solid var(--line);color:var(--bone-dim);white-space:nowrap;}
.st-chip.more{border-color:var(--olive);color:var(--olive);}
/* Mitu ühesugust üksust: kaardi taga 1–2 nihutatud kaardi serva (kaardipakk) ja nime ees suur ×N. */
.st-card.multi2{box-shadow:5px 5px 0 -1px var(--panel-2),5px 5px 0 0 var(--line);}
.st-card.multi3{box-shadow:5px 5px 0 -1px var(--panel-2),5px 5px 0 0 var(--line),10px 10px 0 -1px var(--panel-2),10px 10px 0 0 var(--line);}
.st-card.multi2:hover,.st-card.multi3:hover{box-shadow:5px 5px 0 -1px var(--panel-2),5px 5px 0 0 var(--olive),10px 10px 0 -1px var(--panel-2),10px 10px 0 0 var(--olive);}
.st-card.multi2:hover{box-shadow:5px 5px 0 -1px var(--panel-2),5px 5px 0 0 var(--olive);}
/* Struktuuride nimekiri (juur): nagu Taktika nimekiri (tactics.js .tk-list/.tk-item) */
.st-list{display:grid;gap:12px;max-width:640px;margin:0 auto;}
.st-item{white-space:normal;display:flex;gap:12px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--panel-2);padding:10px;cursor:pointer;color:inherit;font:inherit;letter-spacing:0;text-transform:none;font-weight:400;min-height:0;width:100%;box-sizing:border-box;}
.st-item:hover,.st-item:focus-visible{border-color:var(--olive);}
.st-item .st-stage{background:#f4f4ee;padding:4px;flex:0 0 auto;border:1px solid var(--line);}
.st-item .st-sym{width:80px;}
.st-item .nm{font-size:15px;font-weight:600;color:var(--bone);line-height:1.3;}
.st-item .meta{font-size:12px;color:var(--bone-dim);margin-top:4px;line-height:1.4;}
.st-k{color:var(--olive);font-size:17px;font-weight:700;margin-right:4px;white-space:nowrap;}
.st-n:before{content:"(";}.st-n:after{content:")";}
/* Info (külgpaneel / alt avanev leht) */
.st-back{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:900;}
.st-sheet{position:fixed;top:0;right:0;bottom:0;width:min(560px,100vw);background:var(--bg-1,var(--panel-2));border-left:1px solid var(--line);z-index:901;overflow:auto;padding:16px 18px 40px;box-sizing:border-box;}
.st-sheet .hd{display:flex;gap:12px;align-items:center;margin-bottom:10px;}
.st-sheet .hd .st-stage{background:#f4f4ee;padding:5px;}
.st-sheet .hd .st-sym{width:76px;}
.st-sheet .hd .nm{font-size:18px;font-weight:600;color:var(--bone);line-height:1.25;}
.st-sheet .hd .ru{font-size:13px;color:var(--bone-dim);margin-top:3px;}
.st-sheet .hd .meta{font-size:13px;color:var(--bone-dim);margin-top:3px;}
.st-sheet .close{margin-left:auto;align-self:flex-start;}
.st-sec{margin-top:16px;}
.st-sec h3{font-family:var(--font-display);font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--bone-dim);margin:0 0 8px;font-weight:500;}
.st-grp{border:1px solid var(--line);margin-bottom:8px;background:var(--panel-2);}
.st-grp>summary{cursor:pointer;padding:7px 10px;font-size:14px;color:var(--bone);list-style:none;}
.st-grp>summary::-webkit-details-marker{display:none;}
.st-grp>summary:before{content:"▸ ";color:var(--bone-dim);}
.st-grp[open]>summary:before{content:"▾ ";}
.st-grp .mult{color:var(--bone-dim);font-size:13px;margin-left:4px;}
.st-staff{list-style:none;margin:0;padding:2px 10px 9px 26px;font-size:13px;line-height:1.55;color:var(--bone-soft,var(--bone));}
.st-staff .c{color:var(--bone-dim);}
.st-staff .rk{color:var(--bone-dim);}
.st-staff .rk:before{content:"(";}.st-staff .rk:after{content:")";}
.st-jnote{font-size:12px;color:var(--bone-dim);padding:0 10px 9px 26px;line-height:1.45;}
.st-eq{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;}
.st-sub>.st-eq{padding:4px 10px 10px;}
.st-eqc{white-space:normal;min-width:0;border:1px solid var(--line);background:var(--panel-2);padding:6px;display:flex;flex-direction:column;gap:5px;text-align:left;cursor:pointer;color:inherit;font:inherit;letter-spacing:0;text-transform:none;font-weight:400;min-height:0;}
.st-eqc:hover,.st-eqc:focus-visible{border-color:var(--olive);}
.st-eqc .th{aspect-ratio:4/3;background:var(--bg-0);display:flex;align-items:center;justify-content:center;overflow:hidden;}
.st-eqc .th img{width:100%;height:100%;object-fit:cover;}
.st-eqc .nm{font-size:13px;font-weight:600;color:var(--bone);line-height:1.25;}
.st-eqc .kd{font-size:12px;color:var(--bone-dim);line-height:1.3;}
.st-eqc .q{font-size:12px;color:var(--olive);}
.st-eqc.off{cursor:default;opacity:.55;}
.st-eqc.off:hover{border-color:var(--line);}
.st-eqc.off .th{display:none;}
.st-eqnote{font-size:12px;color:var(--bone-dim);margin-top:6px;line-height:1.45;}
.st-disc{font-size:12px;color:var(--bone-dim);line-height:1.45;margin:0 0 10px;padding:6px 9px;border-left:3px solid var(--olive);background:var(--panel-2);}
/* Alternatiivid (nt BMP-2 / BMP-3 / BTR-82A / MT-LB): üks raam, kogus kehtib kogu grupi kohta */
.st-alt{grid-column:1/-1;border:1px dashed var(--line);padding:8px;}
.st-alt .hd2{font-size:12px;color:var(--bone-dim);margin-bottom:7px;line-height:1.4;}
.st-alt .hd2 .q{color:var(--olive);margin-left:6px;white-space:nowrap;}
`;
const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

// ---------------------------------------------------------------------------
// Abifunktsioonid
// ---------------------------------------------------------------------------
function el(tag, cls, text){
  const e = document.createElement(tag);
  if(cls) e.className = cls;
  if(text != null) e.textContent = text;
  return e;
}
function symbolEl(u){
  const box = el('div', 'st-sym');
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', 'Tingmärk');
  const layers = ['frame_hostile.svg'].concat(SYM[u.sym] || []);
  if(u.ech) layers.push('ech_' + u.ech + '.svg');
  for(const src of layers){
    const i = document.createElement('img');
    i.src = BASE + src; i.alt = ''; i.draggable = false;
    box.appendChild(i);
  }
  const tx = SYM_TEXT[u.sym];
  if(tx){
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 612 792');
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', '306'); t.setAttribute('y', String(tx.y));
    t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-family', 'sans-serif');
    t.setAttribute('font-size', String(tx.s));
    t.textContent = tx.t;
    svg.appendChild(t);
    box.appendChild(svg);
  }
  const stage = el('div', 'st-stage');
  stage.appendChild(box);
  return stage;
}
// Isikkoosseis tekstina: „(604)“ või „17 + 14 tsiviilisikut“.
function peopleEl(u){
  if(u.nText) return el('span', 'st-nt', u.nText);
  if(u.n == null) return null;
  return el('span', 'st-n', String(u.n));
}
// Väeosa number (в/ч) allika järgi: „Väeosa 32515“.
function voAppend(meta, u){
  if(!u.vo) return;
  if(meta.childNodes.length) meta.append(' · ');
  const s = el('span', 'st-vo');
  s.append(el('span', null, 'Väeosa'), ' ');
  const n = el('span', null, u.vo); n.setAttribute('data-i18n-skip', '');
  s.appendChild(n);
  meta.appendChild(s);
}
function walk(u, fn){ fn(u); (u.kids || []).forEach(k => walk(k, fn)); }
const BY_ID = new Map();
const PARENT = new Map();
walk(D.root, u => { BY_ID.set(u.id, u); (u.kids || []).forEach(k => PARENT.set(k.id, u)); });

// Kataloogi kirje `cat` järgi (ainult piltidega kirjed, sest äpp näitab ainult neid).
let catMap = null;
function catalogEntry(cat){
  if(!cat) return null;
  if(!catMap){
    catMap = new Map();
    if(typeof CATEGORIES !== 'undefined') CATEGORIES.forEach(e => { if(e.files && e.files.length) catMap.set(e.cat, e); });
  }
  return catMap.get(cat) || null;
}

// ---------------------------------------------------------------------------
// Olek ja joonistamine
// ---------------------------------------------------------------------------
const S = {cur: D.root.id, practice: false};          // practice: struktuuride harjutus (structure-practice.js) nimekirja asemel
const panel = el('div', 'panel st-panel');
const head = el('div', 'st-head');
const backBtn = el('button', null, '‹ Tagasi');
backBtn.type = 'button';
const title = el('span', 'st-title', 'Struktuurid');
head.append(backBtn, title);
const crumbs = el('nav', 'st-crumbs');
crumbs.setAttribute('aria-label', 'Rada');
const body = el('div');
panel.append(head, crumbs, body);
screen.appendChild(panel);

function pathTo(id){
  const p = [];
  for(let u = BY_ID.get(id); u; u = PARENT.get(u.id)) p.unshift(u);
  return p;
}

function render(){
  title.textContent = S.practice ? 'Struktuuride harjutus' : 'Struktuurid';
  if(S.practice){ crumbs.innerHTML = ''; body.innerHTML = ''; practice.render(body); return; }
  const u = BY_ID.get(S.cur);
  // Rada
  crumbs.innerHTML = '';
  pathTo(u.id).forEach((p, i, arr) => {
    if(i) crumbs.appendChild(el('span', 'sep', '›'));
    if(i === arr.length - 1){ crumbs.appendChild(el('span', 'cur', p.name)); return; }
    const b = el('button', null, p.name);
    b.type = 'button';
    b.addEventListener('click', () => go(p.id));
    crumbs.appendChild(b);
  });
  // Praegune üksus
  body.innerHTML = '';
  if(u.list){                                       // juur: struktuuride nimekiri, sama stiil nagu Taktika nimekirjas
    crumbs.innerHTML = '';
    if(practice){
      const pb = el('button', 'primary sq-go', 'Harjuta struktuure');
      pb.type = 'button';
      pb.id = 'stPractice';
      pb.addEventListener('click', openPractice);
      body.appendChild(pb);
    }
    const list = el('div', 'st-list');
    u.kids.forEach(k => {
      const b = el('button', 'st-item');
      b.type = 'button';
      b.appendChild(symbolEl(k));
      const txt = el('div');
      txt.appendChild(el('div', 'nm', k.name));
      const meta = el('div', 'meta');
      const pe = peopleEl(k);
      if(pe) meta.append(el('span', null, 'Isikkoosseis'), ' ', pe);
      voAppend(meta, k);
      if(meta.childNodes.length) txt.appendChild(meta);
      b.appendChild(txt);
      b.addEventListener('click', () => go(k.id));
      list.appendChild(b);
    });
    body.appendChild(list);
    return;
  }
  const top = el('div', 'st-top');
  top.appendChild(symbolEl(u));
  const info = el('div');
  info.appendChild(el('div', 'nm', u.name));
  const meta = el('div', 'meta');
  const pe = peopleEl(u);
  if(pe){ meta.append(el('span', null, 'Isikkoosseis'), ' ', pe); }
  if(u.k > 1){ meta.append(pe ? ' · ' : '', el('span', null, '×' + u.k)); }
  voAppend(meta, u);
  if(meta.childNodes.length) info.appendChild(meta);
  const acts = el('div', 'acts');
  const ib = el('button', 'primary', 'Üksuse info');
  ib.type = 'button';
  ib.addEventListener('click', () => openSheet(u));
  acts.appendChild(ib);
  info.appendChild(acts);
  top.appendChild(info);
  body.appendChild(top);
  if(u.note) body.appendChild(el('div', 'st-note', u.note));
  // Alluvad
  if(u.kids && u.kids.length){
    const tree = el('div', 'st-tree');
    const grid = el('div', 'st-kids');
    u.kids.forEach(k => grid.appendChild(cardEl(k)));
    tree.appendChild(grid);
    body.appendChild(tree);
  }
}

// Varustuse (masinad, relvad, seadmed) mudelite arv üksuses koos alluvatega (iga mudel üks kord).
function countEq(u){
  const seen = new Set();
  walk(u, x => (x.eq || []).forEach(e => seen.add(e.cat || e.name)));
  return seen.size;
}

function cardEl(k){
  const c = el('button', 'st-card');
  c.type = 'button';
  c.appendChild(symbolEl(k));
  const nm = el('div', 'nm');
  if(k.k > 1){
    c.classList.add(k.k >= 3 ? 'multi3' : 'multi2');
    nm.appendChild(el('span', 'st-k', '×' + k.k));
    c.setAttribute('aria-label', k.k + ' × ' + k.name);
  }
  nm.appendChild(el('span', null, k.name));
  c.appendChild(nm);
  const pe = peopleEl(k);
  if(pe){ const m = el('div', 'meta'); m.appendChild(pe); c.appendChild(m); }
  const chips = el('div', 'chips');
  const ne = countEq(k);
  if(ne) chips.appendChild(el('span', 'st-chip', 'Varustus'));
  if(k.kids && k.kids.length) chips.appendChild(el('span', 'st-chip more', 'alluvad ›'));
  if(chips.childNodes.length) c.appendChild(chips);
  c.addEventListener('click', () => { if(k.kids && k.kids.length) go(k.id); else openSheet(k); });
  return c;
}

// Brauseri/telefoni tagasi-nupp (kasutaja 03.12.2026): struktuuride ekraan ja iga sügavam tase lisavad ühe
// history kirje (index.html pushLayer). Tagasi-nupp viib taseme võrra üles, polgu vaatest avalehele – nagu „‹ Tagasi“.
// Äpi nuppudega liikudes hoitakse history kirjete arv sama: üles/rada → popLayers, alla → pushLayer.
// stDepth = selle mooduli lisatud kirjed (ekraan + tasemed, infopaneel eraldi muutujas sheetLayer).
let stDepth = 0;
const depthOf = id => pathTo(id).length;            // struktuuride nimekiri = 1, polk/diviis = 2
function go(id, opts){
  opts = opts || {};
  const from = depthOf(S.cur), to = depthOf(id);
  if(!opts.fromPop && stDepth > 0){
    let need = to - from - (opts.reuse || 0);        // reuse: infopaneeli kirje jääb uue taseme kirjeks
    if(need > 0){ for(let i = 0; i < need; i++) pushLayer(); stDepth += need; }
    else if(need < 0){
      const k = ret ? Math.min(-need, stDepth - 1) : -need;   // Taktikast avatud: alumine kirje jääb (see viib Taktikasse)
      if(k > 0){ popLayers(k); stDepth -= k; }
    }
  }else if(opts.fromPop){
    stDepth = Math.max(1, stDepth - 1);
  }
  S.cur = id;
  render();
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------------------
// Üksuse info
// ---------------------------------------------------------------------------
let sheet = null, sheetBack = null, sheetLayer = false;
function staffList(staff){
  const ul = el('ul', 'st-staff');
  (staff || []).forEach(s => {
    const li = el('li');
    let cnt = 1, role, rank = '';
    if(typeof s[0] === 'number'){ cnt = s[0]; role = s[1]; rank = s[2] || ''; } else { role = s[0]; }
    if(cnt > 1) li.append(el('span', 'c', cnt + '× '));
    const star = role.match(/^(.*?)(\*+)$/);            // tärn viitab jao märkusele; tõlkevõti on ilma tärnita
    li.appendChild(el('span', 'r', star ? star[1] : role));
    if(star) li.appendChild(el('span', 'c', star[2]));
    if(rank){ li.append(' '); li.appendChild(el('span', 'rk', rank)); }
    ul.appendChild(li);
  });
  return ul;
}
function group(name, n, k, staff, note, open){
  const d = el('details', 'st-grp');
  if(open) d.open = true;
  const sm = el('summary');
  sm.appendChild(el('span', null, name));
  if(n != null){ sm.append(' '); sm.appendChild(el('span', 'st-n', String(n))); }
  if(k > 1) sm.appendChild(el('span', 'mult', '×' + k));
  d.appendChild(sm);
  d.appendChild(staffList(staff));
  if(note) d.appendChild(el('div', 'st-jnote', note));
  return d;
}
function section(titleText){
  const s = el('section', 'st-sec');
  s.appendChild(el('h3', null, titleText));
  return s;
}
function eqCard(e, hideQ){
  const entry = catalogEntry(e.cat);
  const c = el(entry ? 'button' : 'div', 'st-eqc' + (entry ? '' : ' off'));
  if(entry) c.type = 'button';
  const th = el('div', 'th');
  c.appendChild(th);
  c.appendChild(el('div', 'nm', e.name));
  if(e.kind) c.appendChild(el('div', 'kd', e.kind));
  else if(entry && entry.type) c.appendChild(el('div', 'kd', entry.type));
  if(e.q && !hideQ) c.appendChild(el('div', 'q', e.q));
  if(entry){
    c.title = 'Ava kataloogis';
    c.addEventListener('click', () => { if(typeof openModelGallery === 'function') openModelGallery(entry, 'photos'); });
    // Pisipilt: kataloogi esimene pilt (sama, mis galeriis esimesena; kasutaja 03.12.2026 – esimesed pildid on selged).
    const file = entry.files[0];
    if(typeof fetchSpecificFile === 'function' && file){
      fetchSpecificFile(file).then(info => {
        if(!info || !info.url || !c.isConnected) return;
        const img = document.createElement('img');
        img.alt = ''; img.loading = 'lazy'; img.src = info.url;
        th.appendChild(img);
      }).catch(() => {});
    }
  }
  return c;
}
// Brauseri/telefoni tagasi-nupp sulgeb info (nagu „Sulge“): avamisel lisatakse history kirje (index.html pushLayer),
// UI kaudu sulgemisel eemaldatakse see popLayer-iga; tagasi-nupu korral kutsub index.html popstate closeSheet(true).
function removeSheetDom(){
  if(sheet){ sheet.remove(); sheet = null; }
  if(sheetBack){ sheetBack.remove(); sheetBack = null; }
}
function eqSection(u){
  const s = section('Varustus');
  s.appendChild(el('div', 'st-disc', 'Varustus on koondatud avalikest allikatest. Loetelu ei pruugi olla täielik ja üksuses ei pruugi olla kogu nimetatud varustust korraga.'));
  const g = el('div', 'st-eq');
  const list = u.eq;
  for(let i = 0; i < list.length; ){
    const e = list[i];
    if(!e.alt){ g.appendChild(eqCard(e)); i++; continue; }
    let j = i;
    while(j < list.length && list[j].alt === e.alt) j++;
    const grp = list.slice(i, j);
    if(grp.length === 1){ g.appendChild(eqCard(e)); i = j; continue; }
    const box = el('div', 'st-alt');
    const hd = el('div', 'hd2');
    hd.appendChild(el('span', null, 'Variandid: üksuses võib olla üks neist või mitu segamini.'));
    if(e.q){ hd.append(' '); hd.appendChild(el('span', 'q', 'Kokku ' + e.q)); }
    box.appendChild(hd);
    const g2 = el('div', 'st-eq');
    grp.forEach(x => g2.appendChild(eqCard(x, true)));
    box.appendChild(g2);
    g.appendChild(box);
    i = j;
  }
  s.appendChild(g);
  if(list.some(e => e.q && e.q.startsWith('~'))) s.appendChild(el('div', 'st-eqnote', '~ = hinnanguline kogus avalike allikate järgi.'));
  return s;
}
// Alluvate varustus (kasutaja 22.12.2026): üksuse infos ka see, mis on ainult allüksuste juures. Iga otsene alluv on
// kokkupandud grupp; kaardid (ja pildid) tehakse alles avamisel. Üksuse enda varustust siin ei korrata.
function subEqSection(u){
  const own = new Set((u.eq || []).map(e => e.cat));
  let s = null;
  (u.kids || []).forEach(k => {
    const seen = new Set(own), list = [];
    walk(k, x => (x.eq || []).forEach(e => { if(!seen.has(e.cat)){ seen.add(e.cat); list.push(e); } }));
    if(!list.length) return;
    if(!s) s = section('Allüksuste varustus');
    const d = el('details', 'st-grp st-sub');
    const sm = el('summary');
    if(k.k > 1) sm.appendChild(el('span', 'st-k', '×' + k.k));
    sm.appendChild(el('span', null, k.name));
    d.appendChild(sm);
    const g = el('div', 'st-eq');
    d.appendChild(g);
    d.addEventListener('toggle', () => { if(d.open && !g.childNodes.length) list.forEach(e => g.appendChild(eqCard(e, true))); });
    s.appendChild(d);
  });
  return s;
}
function openSheet(u){
  if(sheet) removeSheetDom();                       // info vahetub: history kirje jääb samaks
  else if(typeof pushLayer === 'function'){ pushLayer(); sheetLayer = true; }
  sheetBack = el('div', 'st-back');
  sheetBack.addEventListener('click', () => closeSheet());
  sheet = el('div', 'st-sheet');
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-label', u.name);
  const hd = el('div', 'hd');
  hd.appendChild(symbolEl(u));
  const t = el('div');
  t.appendChild(el('div', 'nm', u.name));
  if(u.ru){ const r = el('div', 'ru', u.ru); r.setAttribute('lang', 'ru'); r.setAttribute('data-i18n-skip', ''); t.appendChild(r); }
  const pe = peopleEl(u);
  const meta = el('div', 'meta');
  if(pe) meta.append(el('span', null, 'Isikkoosseis'), ' ', pe);
  if(u.k > 1) meta.append(pe ? ' · ' : '', el('span', null, '×' + u.k));
  voAppend(meta, u);
  if(meta.childNodes.length) t.appendChild(meta);
  hd.appendChild(t);
  const cl = el('button', 'close', 'Sulge');
  cl.type = 'button';
  cl.addEventListener('click', () => closeSheet());
  hd.appendChild(cl);
  sheet.appendChild(hd);
  if(u.note) sheet.appendChild(el('div', 'st-eqnote', u.note));

  // Varustus
  if(u.eq && u.eq.length) sheet.appendChild(eqSection(u));
  const sub = subEqSection(u);
  if(sub) sheet.appendChild(sub);
  // Juhtimine
  if((u.lead && u.lead.length) || (u.staff && u.staff.length)){
    const s = section('Juhtimine');
    (u.lead || []).forEach((l, i) => s.appendChild(group(l.title, l.n, 1, l.staff, null, (u.lead.length <= 2))));
    if(u.staff && u.staff.length) s.appendChild(staffList(u.staff));
    sheet.appendChild(s);
  }
  // Jaod
  if(u.jaod && u.jaod.length){
    const s = section('Jaod');
    u.jaod.forEach(j => s.appendChild(group(j.name, j.n, j.k || 1, j.staff, j.note, u.jaod.length <= 3)));
    sheet.appendChild(s);
  }
  // Alluvad (lingid)
  if(u.kids && u.kids.length && u.id !== S.cur){
    const s = section('Alluvad');
    const b = el('button', 'primary', 'Ava skeem');
    b.type = 'button';
    // Infopaneeli history kirje jääb alluva taseme kirjeks (kaks järjestikust history muudatust võivad muidu põrkuda).
    b.addEventListener('click', () => { const r = sheetLayer ? 1 : 0; removeSheetDom(); sheetLayer = false; go(u.id, {reuse: r}); });
    s.appendChild(b);
    sheet.appendChild(s);
  }
  document.body.append(sheetBack, sheet);
  cl.focus();
}
// Harjutuse „Vaata skeemi“: üksus ja tema alluvad ühel lehel, `hit` esile tõstetud. Kasutab sama lehte ja tagasi-nuppu mis üksuse info.
function openScheme(u, hit){
  if(sheet) removeSheetDom();
  else if(typeof pushLayer === 'function'){ pushLayer(); sheetLayer = true; }
  sheetBack = el('div', 'st-back');
  sheetBack.addEventListener('click', () => closeSheet());
  sheet = el('div', 'st-sheet');
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-label', u.name);
  const hd = el('div', 'hd');
  const t = el('div');
  t.appendChild(el('div', 'nm', u.name));
  const cl = el('button', 'close', 'Sulge');
  cl.type = 'button';
  cl.addEventListener('click', () => closeSheet());
  hd.append(symbolEl(u), t, cl);
  sheet.appendChild(hd);
  const g = el('div', 'sq-tiles');
  let hitEl = null;
  (u.kids || []).forEach(k => {
    const x = el('div', 'sq-tile' + (k === hit ? ' hit' : ''));
    const nm = el('div', 'nm');
    if(k.k > 1) nm.append(el('span', null, '×' + k.k), ' ');
    nm.appendChild(el('span', null, k.name));
    x.append(symbolEl(k), nm);
    if(k === hit) hitEl = x;
    g.appendChild(x);
  });
  sheet.appendChild(g);
  document.body.append(sheetBack, sheet);
  cl.focus();
  if(hitEl) hitEl.scrollIntoView({block: 'nearest'});
}
function closeSheet(fromPop){
  if(!sheet) return;
  removeSheetDom();
  if(sheetLayer && fromPop !== true && typeof popLayer === 'function') popLayer();
  sheetLayer = false;
}

// ---------------------------------------------------------------------------
// Ekraani näitamine, navigeerimine
// ---------------------------------------------------------------------------
// Taktikast avatud struktuur (openAt koos onReturn-iga): tagasi viib Taktikasse, mitte avalehele.
// Avamisel lisatakse ainult üks history kirje (Taktika kirjed jäävad alles). Kui see kirje ära kasutatakse
// (tagasi avamise tasemelt või kõrgemalt), naaseb vaade Taktikasse ilma uute history muudatusteta.
// Tavaline avamine (avalehe nupp) kustutab selle, seega mujalt avatud struktuur töötab nagu varem.
// Harjutus (nimekirja nupp „Harjuta struktuure“): üks history kirje; tagasi viib struktuuride nimekirja.
const galleryOpen = () => { const g = document.getElementById('modelGallery'); return !!(g && g.classList.contains('open')); };
const practice = window.StructurePractice ? window.StructurePractice.create({
  D, el, symbolEl, catalogEntry, openScheme, isBlocked: () => !isOpen() || !!sheet || galleryOpen(),
}) : null;
function openPractice(){
  if(S.practice) return;
  S.practice = true;
  if(typeof pushLayer === 'function'){ pushLayer(); stDepth++; }
  render();
  window.scrollTo(0, 0);
}
function closePractice(fromPop){
  S.practice = false;
  practice.reset();
  stDepth = Math.max(1, stDepth - 1);
  if(!fromPop && typeof popLayer === 'function') popLayer();
  render();
  window.scrollTo(0, 0);
}
let ret = null;                                     // {fn, discard}: tagasipöördumine Taktikasse / Taktika kirjete loovutamine
let returning = false;
function open(){
  ret = null;
  if(S.practice){ S.practice = false; practice.reset(); }
  showAppScreen(null, 'home-active', 'StructureView');   // peidab teised ekraanid ja moodulid (index.html)
  screen.style.display = 'block';
  if(stDepth === 0 && typeof pushLayer === 'function'){ pushLayer(); stDepth = 1; }
  S.cur = D.root.id;
  render();
  window.scrollTo(0, 0);
}
// Ekraanilt lahkumisel (‹ Tagasi, avalehe nupp, muu moodul) eemaldatakse kõik selle mooduli history kirjed ühe korraga.
function hide(){
  const r = ret;
  ret = null;
  let n = stDepth + (sheet && sheetLayer ? 1 : 0);
  if(r && !returning && r.discard) n += r.discard();   // mujale (nt avalehele): Taktika kirjed eemaldatakse samas sammus
  removeSheetDom(); sheetLayer = false; stDepth = 0;
  if(S.practice){ S.practice = false; practice.reset(); }
  if(n > 0 && typeof popLayers === 'function') popLayers(n);
  screen.style.display = 'none';
}
function leave(){
  const r = ret;
  if(r){ returning = true; hide(); returning = false; r.fn(); return; }   // Taktika ekraan näidatakse kohe (history ei muutu)
  hide();
  if(typeof goHome === 'function') goHome();
}
// Tagasi-nupp (index.html popstate): kirje on juba eemaldatud, seega ainult liigutakse.
function backFromPop(){
  if(S.practice){ closePractice(true); return; }
  if(ret && stDepth <= 1){ stDepth = 0; leave(); return; }   // Taktikast avatud: viimane kirje on juba eemaldatud
  const p = PARENT.get(S.cur);
  if(p){ go(p.id, {fromPop: true}); return; }
  stDepth = 0;
  leave();
}
const isOpen = () => screen.style.display !== 'none';
backBtn.addEventListener('click', () => {
  if(S.practice){ closePractice(); return; }
  if(ret && stDepth <= 1){ leave(); return; }
  const p = PARENT.get(S.cur);
  if(p) go(p.id); else leave();
});
document.addEventListener('keydown', e => {
  if(e.key !== 'Escape' || !sheet) return;
  if(document.getElementById('modelGallery') && document.getElementById('modelGallery').classList.contains('open')) return;
  e.preventDefault();
  closeSheet();
});

const btn = document.getElementById('startStructuresBtn');
if(btn) btn.addEventListener('click', open);

// Ava kindla üksuse skeem. Ilma opts-ita: avaleht → polk → … → üksus, iga tase oma history kirjega.
// opts.onReturn (Taktika): üks history kirje; tagasi (nupp või telefoni tagasi) sellelt üksuselt kutsub onReturn-i
// avalehe asemel. opts.onDiscard: kui struktuurist minnakse mujale, tagastab Taktika history kirjete arvu.
function openAt(id, opts){
  open();
  const ok = id && BY_ID.has(id) && id !== D.root.id;
  if(opts && typeof opts.onReturn === 'function'){
    if(ok){ S.cur = id; render(); window.scrollTo(0, 0); }
    ret = {fn: opts.onReturn, discard: opts.onDiscard};
    return;
  }
  if(ok) go(id);
}
window.StructureView = {open, openAt, hide, closeSheet, backFromPop, isOpen, sheetOpen: () => !!sheet, _data: D, _byId: BY_ID};
})();
