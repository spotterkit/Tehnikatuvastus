// ============================================================================
// TAKTIKA: taktikaskeemid (katseversioon)
// Avalehe nupp „Taktika“ avab skeemide nimekirja; skeemi valik avab kaardi.
// Praegu on ainult jõeületuse aluskaart (ilma tingmärkideta), et kaarti päris äpis proovida.
// Kaart on ise joonistatud allika eeskujul (samades koordinaatides), vt tools/tactics/.
// Tingmärgid, taktikaline graafika ja faasid lisanduvad hiljem (projekti dokument Taktika-otsused.md).
// Kõik tekstid on eesti keeles; inglise keele tõlge tuleb i18n-en.js jaotisest „ui“ (DOM-tõlkija).
// ============================================================================
(function(){
'use strict';

const screen = document.getElementById('tacticsScreen');
if(!screen) return;

const SCHEMES = [
  {
    id: 'joeuletus',
    name: 'Veekogu ületamine vastase vastupanu korral',
    note: 'Katsekaart: tingmärgid ja faasid lisanduvad hiljem.',
    map: 'images/tactics/joeuletus.svg',
    w: 820, h: 557,
  },
];

const CSS = `
#tacticsScreen .tk-panel{padding:18px;}
#tacticsScreen .tk-head{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;}
#tacticsScreen .tk-title{font-family:var(--font-display);font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:var(--bone-dim);}
#tacticsScreen .tk-list{display:grid;gap:12px;max-width:640px;margin:0 auto;}
#tacticsScreen .tk-item{white-space:normal;display:flex;gap:12px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--panel-2);padding:10px;cursor:pointer;color:inherit;font:inherit;letter-spacing:0;text-transform:none;font-weight:400;min-height:0;width:100%;box-sizing:border-box;}
#tacticsScreen .tk-item:hover,#tacticsScreen .tk-item:focus-visible{border-color:var(--olive);}
#tacticsScreen .tk-item img{width:120px;flex:0 0 auto;display:block;border:1px solid var(--line);}
#tacticsScreen .tk-item .nm{font-size:15px;font-weight:600;color:var(--bone);line-height:1.3;}
#tacticsScreen .tk-item .meta{font-size:12px;color:var(--bone-dim);margin-top:4px;line-height:1.4;}
#tacticsScreen .tk-name{font-size:17px;font-weight:600;color:var(--bone);margin:0 0 10px;line-height:1.3;}
#tacticsScreen .tk-tools{display:flex;gap:8px;align-items:center;margin-bottom:8px;}
#tacticsScreen .tk-tools button{min-width:44px;}
#tacticsScreen .tk-map{overflow:auto;border:1px solid var(--line);background:#C5E0B5;-webkit-overflow-scrolling:touch;max-height:78vh;}
#tacticsScreen .tk-map img{display:block;max-width:none;user-select:none;-webkit-user-drag:none;}
#tacticsScreen .tk-note{font-size:12px;color:var(--bone-dim);margin-top:8px;line-height:1.45;}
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

// ---------------------------------------------------------------------------
// Olek ja joonistamine
// ---------------------------------------------------------------------------
const S = {cur: null, zoom: 1};      // cur = null → nimekiri, muidu skeemi id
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
    txt.append(el('div', 'nm', s.name), el('div', 'meta', s.note));
    b.append(img, txt);
    b.addEventListener('click', () => go(s.id));
    list.appendChild(b);
  });
  body.appendChild(list);
}

function renderScheme(s){
  body.textContent = '';
  body.appendChild(el('h2', 'tk-name', s.name));
  const tools = el('div', 'tk-tools');
  const minus = el('button', null, '−'); minus.type = 'button'; minus.setAttribute('aria-label', 'Vähenda');
  const plus = el('button', null, '+'); plus.type = 'button'; plus.setAttribute('aria-label', 'Suurenda');
  const fit = el('button', null, 'Mahuta'); fit.type = 'button';
  tools.append(minus, plus, fit);
  const box = el('div', 'tk-map');
  const img = el('img');
  img.src = s.map; img.alt = s.name; img.draggable = false;
  box.appendChild(img);
  const apply = () => { img.style.width = (S.zoom * 100) + '%'; };
  const zoomTo = z => {
    const cx = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const cy = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    S.zoom = Math.max(1, Math.min(4, z));
    apply();
    box.scrollLeft = cx * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = cy * box.scrollHeight - box.clientHeight / 2;
  };
  minus.addEventListener('click', () => zoomTo(S.zoom / 1.5));
  plus.addEventListener('click', () => zoomTo(S.zoom * 1.5));
  fit.addEventListener('click', () => zoomTo(1));
  apply();
  body.append(tools, box, el('p', 'tk-note', 'Maastik on illustratiivne. ' + s.note));
}

function render(){
  const s = SCHEMES.find(x => x.id === S.cur);
  if(s) renderScheme(s); else renderList();
}

// ---------------------------------------------------------------------------
// Ekraani näitamine, navigeerimine (nagu structures.js)
// ---------------------------------------------------------------------------
function go(id, opts){
  opts = opts || {};
  if(id && !S.cur && !opts.fromPop && typeof pushLayer === 'function'){ pushLayer(); tkDepth++; }
  S.cur = id; S.zoom = 1;
  render();
  window.scrollTo(0, 0);
}
function open(){
  showAppScreen(null, 'home-active', 'TacticsView');   // peidab teised ekraanid ja moodulid (index.html)
  screen.style.display = 'block';
  if(tkDepth === 0 && typeof pushLayer === 'function'){ pushLayer(); tkDepth = 1; }
  S.cur = null;
  render();
  window.scrollTo(0, 0);
}
// Ekraanilt lahkumisel eemaldatakse kõik selle mooduli history kirjed ühe korraga.
function hide(){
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
  if(S.cur){ S.cur = null; render(); return; }
  tkDepth = 0;
  leave();
}
const isOpen = () => screen.style.display !== 'none';
backBtn.addEventListener('click', () => {
  if(S.cur){
    if(tkDepth > 1 && typeof popLayer === 'function'){ popLayer(); tkDepth--; }
    S.cur = null; render();
  } else leave();
});

const btn = document.getElementById('startTacticsBtn');
if(btn) btn.addEventListener('click', open);

window.TacticsView = {open, hide, backFromPop, isOpen, _schemes: SCHEMES};
})();
