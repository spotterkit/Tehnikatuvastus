// ============================================================================
// STRUKTUURIDE HARJUTUS (Struktuurid → „Harjuta struktuure“)
// Neli küsimusetüüpi (kasutaja 22.12.2026; „Mis üksus see on?“ jäi välja, see on Tingmärkide harjutuses):
//   odd     – „Milline neist ei kuulu sellesse üksusesse?“
//   missing – „Milline allüksus on puudu?“
//   where   – „Millises neist üksustest seda kasutatakse?“ (varustuse pilt)
//   which   – „Milline neist kuulub sellesse üksusesse?“ (üksus ja neli varustuse pilti; where vastupidi)
// Voorus on 10 küsimust. Küsimused koostatakse andmetest (data/structures.js); siin failis on ainult reeglid, mis
// hoiavad ära kahemõttelised küsimused (vt ALLOW, EQ_SKIP, EQ_BLOCK).
// Uus seos masina ja üksuse vahel (gen_structures.py `eq`) jõuab where- ja which-küsimustesse ise. Pärast uusi seoseid käivita
// `node tools/check_structure_practice.js` ja vaata uued read üle; vajadusel täienda EQ_SKIP / EQ_BLOCK.
// Vaate avab ja sulgeb structures.js (ekraan, tagasi-nupp, skeemi leht); see fail laetakse enne seda.
// ============================================================================
(function(){
'use strict';

const SESSION = 10;

// Üksuse liigi „pere“: valeks vastuseks ei pakuta üksust, mille pere on küsitavas üksuses juba olemas.
const FAMILY = {
  ml: 'ml', inf: 'ml', assault: 'ml', reserve: 'ml', ags: 'ags', aa: 'aa', para: 'aa', armor: 'armor',
  spg: 'art', art: 'art', mrl: 'art', mortar: 'art', fahq: 'art', fafc: 'art', tahq: 'art',
  at: 'at', atv: 'at', atarm: 'at', ad: 'ad', adaa: 'ad', adgen: 'ad', adgun: 'ad', adfc: 'ad',
  recon: 'recon', sniper: 'sniper', hq: 'hq', eng: 'eng', cbrn: 'cbrn', ew: 'ew', uav: 'uav', sig: 'sig',
  maint: 'log', sup: 'log', trans: 'log', land: 'log', med: 'med', medair: 'med', mp: 'mp', fp: 'mp', band: 'mp',
};
const fam = u => FAMILY[u.sym] || u.sym;

// Võõras üksus (odd, missing) tuleb ainult nendest peredest. Side, luure, UAV, pioneerid, õhutõrje, tagala ja meditsiin
// jäävad välja, sest need võivad päriselt olla peaaegu igas üksuses, ka siis, kui meie skeem neid ei näita.
const ALLOW = new Set(['ml', 'aa', 'armor', 'art', 'at', 'ags', 'cbrn', 'ew', 'mp']);
// Polgu tasemel: diviisi pataljonid (polgus on samal alal rood) – need sobivad võõraks üksuseks.
const REGIMENT_EXTRA = ['d76-175lp', 'd76-656pp', 'd76-728sp'];
const SYM_SKIP = new Set(['fahq', 'fafc', 'tahq', 'fp']);   // suurtükiväe juhtimis- ja komandandiüksused: kahemõttelised

// ---- Raskus (kasutaja 22.12.2026: küsimused ei tohi olla iseenesestmõistetavad) ----
// Valed vastused valitakse õigele lähedastest peredest (NEAR); kaugemaid võetakse ainult siis, kui lähedasi ei jätku.
const NEAR = {
  armor: ['ml', 'aa', 'at', 'art', 'recon'],
  ml: ['armor', 'aa', 'at', 'ags', 'art', 'recon', 'eng', 'ad'],
  aa: ['ml', 'armor', 'art', 'at', 'recon', 'eng'],
  art: ['at', 'armor', 'ad', 'ml', 'aa', 'ags'],
  at: ['armor', 'art', 'ad', 'ml', 'ags', 'recon'],
  ad: ['art', 'at', 'armor', 'ags', 'recon'],
  ags: ['ml', 'at', 'art', 'ad', 'armor'],
  recon: ['ml', 'armor', 'at', 'aa', 'art', 'ad', 'eng', 'ew'],
  eng: ['cbrn', 'armor', 'log', 'art', 'at'],
  log: ['eng', 'med', 'mp', 'cbrn', 'hq', 'sig'],
  med: ['log', 'cbrn', 'mp', 'eng'],
  sig: ['hq', 'ew', 'uav', 'log', 'cbrn', 'mp'],
  hq: ['sig', 'mp', 'ew', 'cbrn', 'log'],
  uav: ['ew', 'sig', 'recon', 'cbrn', 'hq', 'mp'],
  mp: ['cbrn', 'hq', 'log', 'med', 'ew'],
  cbrn: ['eng', 'med', 'mp', 'ew', 'log'],
  ew: ['sig', 'uav', 'cbrn', 'recon', 'mp'],
};
const near = (a, b) => (NEAR[a] || []).includes(b);
// Sama ala suurem üksus on hea vale vastus (pataljonis on siderühm, mitte siderood).
const SIZE_FAM = new Set(['sig', 'med', 'eng', 'recon', 'log']);
// Üksused, mille allüksuste nimed on kõik ühest valdkonnast: võõras võetakse ainult sellest loetelust.
// Tühi loetelu = „mis ei kuulu siia“ jäetakse selle üksuse kohta küsimata (nimed annavad vastuse ette).
const HARD = {
  'tagalarood': ['remondirood-auto', 'remondirood-soomus', 'remondirood-relv', 'remondirood-eri'],
  'pioneerirood': ['tbk', 'remondirood-soomus', 'remondirood-eri'],
  'juhtimisrood': ['mp', 'suurtukipat-juht', 'suurtukipat-patarei-juht'],
  'remondirood': [],
  'meditsiinirood': [],
};
// Varustuse pilt annab vastuse ise ette (tank → tankirühm, snaipripüss → snaiprirood, droon → UAV rühm).
const EQ_OBVIOUS = new Set(['armor', 'sniper', 'uav', 'med']);
// which: tankiüksus sobib (tank tuleb eristada teistest roomikmasinatest), need kolm mitte.
const UNIT_OBVIOUS = new Set(['sniper', 'uav', 'med']);
// Varustuse laad: relva kõrval pakutakse eelistatult relvi, masina kõrval masinaid.
const kindOf = entry => !entry ? '' : /^(weapons|towed_artillery)$/.test(entry.group) ? 'weapon' : entry.group === 'drones' ? 'drone' : 'vehicle';
// Kere: roomik- või ratassoomuk („arm“) või veoauto („truck“). Soomuki kõrval pakutakse enne soomukeid (BMP kõrval mitte autokraanat).
const TRUCK = /^(BM-21|2B17M|UMZ|TMM|EOV|KS-|Lejer)/;
const bodyOf = e => TRUCK.test(e.cat) ? 'truck' : 'arm';
// Sama pere eri liigid, mis sobivad varustuse küsimuses üksteise valeks vastuseks (nt haubits: suurtüki- või miinipildujapatarei).
const SUBTYPE = [new Set(['spg', 'art', 'mrl', 'mortar']), new Set(['ad', 'adgen', 'adaa'])];
const SUBTYPE_ID = new Set(['pioneerirood-tokestus', 'pioneerirood-tee']);
// Kindla üksuse juures välja jäetud (võib päriselt olemas olla).
const BLOCK = {
  'polk': u => ['ew', 'log'].includes(fam(u)),
  'mlpat-runderood': u => ['armor', 'art', 'at', 'ags'].includes(fam(u)),
  'rundepat': u => ['at', 'ags'].includes(fam(u)),
  'd76-104': u => fam(u) === 'armor' && u.ech !== '16',
  'd76-234': u => fam(u) === 'armor' && u.ech !== '16',
  'd76-237': u => fam(u) === 'armor' && u.ech !== '16',
};

// Varustus, mida on paljudes üksustes (käsirelvad, raadiojaamad, veokid, universaalsed soomukid) → ei küsita.
const EQ_SKIP = /^(AK-|GP-25|PKM|PKP|RPG-|RPO-|R-\d|URAL|KAMAZ|ATs-|BTR-80$|T-62|MT-LB|BTR-D$|BTR-MDM|BMD-1K|GAZ-|BRDM|BREM|REM-|MTO-|MTP-|UAZ|ATZ-|ATsG|ATsPT|LPR-|SVD „)/i;
// Varustus → pered, mida valeks vastuseks ei pakuta (seal võib seda samuti olla).
const EQ_BLOCK = [
  [/^(BMP|BTR|BMD|BRM)/, ['recon', 'hq', 'ml', 'aa', 'sniper', 'mp']],
  [/^(Orlan|Eleron)/, ['recon', 'art', 'ml', 'hq', 'aa']],
  [/^(SVD|SV-98|ASVK)/, ['ml', 'recon', 'aa', 'mp']],
  [/^1V119/, ['ad']],
  [/^(1V|PRP-)/, ['hq', 'recon', 'art', 'spg', 'mrl', 'mortar', 'fahq']],           // tulejuhtimismasinad: iga suurtükiväe üksuse juhtimisosas
  [/^(Igla|Verba|BTR-D-ZU23|9S932|PU-12)/, ['ad', 'adgen', 'adaa', 'aa', 'ml']],     // õhutõrje eri liikides ühised
  [/^(AT-14|AT-5)/, ['ml', 'aa', 'recon']],
  [/^KS-/, ['log']],                                       // autokraana võib olla ka remondi- ja veoüksustes
  [/^(RB-|Lejer|RP-)/, ['recon']],                         // EV masinad teevad ka raadioluuret
  [/^STRELA/, ['adaa']],                                  // dessantpolgu õhutõrjepatarei
  [/^(2S9|2S25)/, ['aa', 'mortar']],                       // ka tingmärgi liik (mortar)
  [/^(Igla|Verba|AGS|AT-13|2B1|2B2)/, ['ml', 'aa', 'recon', 'ags', 'mp']],
];

const shuffle = a => {
  const b = a.slice();
  for(let i = b.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};
// Üldnimi ilma üksuse numbrita („104. ründedessantpolk“ → „Ründedessantpolk“): number annaks vastuse ette.
function plain(u){
  const s = u.name.replace(/^\d+\.\s+/, '');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ---------------------------------------------------------------------------
// Küsimuste koostamine
// ---------------------------------------------------------------------------
function makeEngine(D, entryOf){
  const hasPhoto = cat => !!entryOf(cat);
  const ALL = [], PARENT = new Map(), ROOT = new Map(), BY = new Map();
  const walk = (u, fn) => { fn(u); (u.kids || []).forEach(k => walk(k, fn)); };
  D.root.kids.forEach(r => walk(r, u => {
    ALL.push(u); BY.set(u.id, u); ROOT.set(u.id, r);
    (u.kids || []).forEach(k => PARENT.set(k.id, u));
  }));
  const below = u => { const o = []; (u.kids || []).forEach(k => walk(k, x => o.push(x))); return o; };
  const uniq = (list, key) => { const s = new Set(); return list.filter(x => { const k = key(x); if(s.has(k)) return false; s.add(k); return true; }); };

  // Sama ala, aga suurem üksus, kui siin päriselt on (siderood pataljonis, kus on siderühm).
  const bigger = (t, u) => SIZE_FAM.has(fam(u)) && +u.ech < +t.ech && fam(u) !== fam(t) &&
    (t.kids || []).some(k => k.sym === u.sym && k.ech) && t.kids.every(k => fam(k) !== fam(u) || !k.ech || +k.ech < +u.ech);
  // Suurtükiväe allüksuse juhtimisrühm on varustuse küsimustes suurtükiväe, mitte üldise juhtimise lähedal (1V15, PRP-4).
  const gearFam = u => fam(u) === 'hq' && PARENT.get(u.id) && fam(PARENT.get(u.id)) === 'art' ? 'art' : fam(u);
  const gearTier = (a, u) => fam(a) === fam(u) ? 0 : near(gearFam(a), fam(u)) ? 1 : 2;
  // Vale vastuse lähedus õigele üksusele: 0 = sama ala, 1 = lähedane, 2 = kauge.
  const tier = (a, u) => fam(a) === fam(u) ? 0 : near(fam(a), fam(u)) ? 1 : 2;
  // Üksused, mis sellesse üksusesse kindlasti ei kuulu.
  function outsiders(t){
    const inside = below(t), names = new Set(inside.concat(t).map(plain)), fams = new Set(inside.map(fam));
    const echs = new Set((t.kids || []).map(k => k.ech));
    const hard = HARD[t.id];
    if(hard) return shuffle(hard.map(id => BY.get(id)).filter(Boolean));
    const ok = u => {
      if(!u.ech || !echs.has(u.ech) || SYM_SKIP.has(u.sym) || names.has(plain(u)) || (BLOCK[t.id] && BLOCK[t.id](u))) return false;
      if(t.ech === '17' && REGIMENT_EXTRA.includes(u.id)) return true;
      if(bigger(t, u)) return true;
      if(fams.has(fam(u)) || fam(u) === fam(t)) return false;
      return ALLOW.has(fam(u));
    };
    // Sama nimega üksustest eelistatakse sama struktuuri oma („Õige koht“ on siis õpilasele tuttavam).
    const same = u => ROOT.get(u.id) === ROOT.get(t.id) ? 0 : 1;
    return shuffle(uniq(shuffle(ALL.filter(ok)).sort((a, b) => same(a) - same(b)), plain));
  }
  const inRoot = (u, root) => !root || ROOT.get(u.id).id === root;

  // „Mis ei kuulu siia“: ainult need, mis on mõnele päris allüksusele lähedased.
  function strangers(t){
    const o = outsiders(t);
    return HARD[t.id] ? o : o.filter(u => REGIMENT_EXTRA.includes(u.id) || t.kids.some(k => tier(k, u) < 2));
  }
  function allOdd(root){
    return ALL.filter(t => inRoot(t, root) && uniq(t.kids || [], plain).length >= 3 && strangers(t).length)
      .map(t => ({type: 'odd', key: 'odd:' + plain(t), t}));
  }
  function allMissing(root){
    const o = [];
    ALL.forEach(t => {
      if(!inRoot(t, root) || HARD[t.id] || (t.kids || []).length < 3 || outsiders(t).length < 3) return;
      const cnt = {};
      t.kids.forEach(k => { cnt[plain(k)] = (cnt[plain(k)] || 0) + 1; });
      const out = outsiders(t);
      // Allüksus samast perest kui üksus ise (Tankipataljon → Tankirood) on iseenesestmõistetav, seda ei küsita.
      // Vähemalt kaks valet vastust peavad olema sama suurusega (muidu annab suurusmärk vastuse ette) ja vähemalt kaks õigele lähedased.
      t.kids.forEach(k => { if(k.ech && cnt[plain(k)] === 1 && fam(k) !== fam(t) && out.filter(u => u.ech === k.ech).length >= 2 &&
        out.filter(u => u.ech === k.ech && tier(k, u) < 2).length + (out.some(u => u.ech !== k.ech && tier(k, u) === 0) ? 1 : 0) >= 2) o.push({type: 'missing', key: 'missing:' + plain(t) + ':' + plain(k), t, a: k}); });
    });
    return o;
  }
  // Üksuste nimed, kus see varustus on (või mille alluval või ülemal see on): need ei tohi olla vale vastus.
  const badCache = new Map();
  function badNames(e){
    if(badCache.has(e.cat)) return badCache.get(e.cat);
    const has = u => (u.eq || []).some(x => x.cat === e.cat);
    // Polgu tasemel loetelu ei arvestata (76. diviisi polkude varustus on alluvate juures).
    const bad = new Set();
    ALL.forEach(u => {
      if(!has(u) || +u.ech >= 17) return;
      walk(u, x => bad.add(plain(x)));
      for(let p = PARENT.get(u.id); p; p = PARENT.get(p.id)) bad.add(plain(p));
    });
    badCache.set(e.cat, bad);
    return bad;
  }
  function blocked(e){
    const block = new Set(['uav']);
    EQ_BLOCK.forEach(([re, f]) => { if(re.test(e.cat)) f.forEach(x => block.add(x)); });
    return block;
  }
  // Kas varustuse e (õige üksus a) puhul sobib üksus u valeks vastuseks.
  function wrongUnit(e, a, u, bad, block){
    const sub = (u.sym !== a.sym && !block.has(u.sym) && SUBTYPE.some(x => x.has(a.sym) && x.has(u.sym))) ||
      (SUBTYPE_ID.has(a.id) && SUBTYPE_ID.has(u.id));
    return !bad.has(plain(u)) && (fam(u) === fam(a) ? sub : !block.has(fam(u)));
  }
  function eqDistractors(e, a){
    const root = ROOT.get(a.id), bad = badNames(e), block = blocked(e);
    const list = ALL.filter(u => ROOT.get(u.id) === root && u.ech === a.ech && wrongUnit(e, a, u, bad, block));
    return uniq(uniq(shuffle(list), plain), fam).sort((x, y) => gearTier(a, x) - gearTier(a, y));
  }
  function allWhere(root){
    const o = [];
    ALL.forEach(u => {
      if(!inRoot(u, root) || !u.ech || +u.ech >= 17 || EQ_OBVIOUS.has(fam(u))) return;
      (u.eq || []).forEach(e => {
        if(!e.cat || EQ_SKIP.test(e.cat) || !hasPhoto(e.cat) || u.id === 'tankipat-side') return;
        const d = eqDistractors(e, u);                    // vähemalt kaks valet vastust peavad olema lähedased
        if(d.length >= 3 && d.filter(x => gearTier(u, x) < 2).length >= 2) o.push({type: 'where', key: 'where:' + e.cat, e, a: u});
      });
    });
    return o;
  }

  // Kogu varustus, mida küsida saab: {e, owners: üksused (rühm … pataljon), kus see on}.
  const GEAR = [];
  {
    const by = new Map();
    ALL.forEach(u => {
      if(!u.ech || +u.ech >= 17 || u.id === 'tankipat-side') return;
      (u.eq || []).forEach(e => {
        if(!e.cat || EQ_SKIP.test(e.cat) || !hasPhoto(e.cat)) return;
        if(!by.has(e.cat)){ const g = {e, owners: []}; by.set(e.cat, g); GEAR.push(g); }
        by.get(e.cat).owners.push(u);
      });
    });
  }
  // Varustus, mis sellesse üksusesse ei kuulu: iga omaniku suhtes peab üksus olema kindel vale vastus (sama reegel mis where).
  // Ainult sama laad (relv relvade, masin masinate seas) ja lähedane ala; sama üksuse varustusest (BMP-2, BMP-3) eelistatult üks.
  function gearDistractors(e, u){
    const kind = kindOf(entryOf(e.cat));
    const score = g => {
      const t = Math.min(...g.owners.map(o => gearTier(u, o)));
      return (kindOf(entryOf(g.e.cat)) === kind ? 0 : 10) + t + (t && bodyOf(g.e) !== bodyOf(e) ? .5 : 0);
    };
    const list = shuffle(GEAR).filter(g => {
      const bad = badNames(g.e), block = blocked(g.e);
      return g.e.cat !== e.cat && g.owners.every(o => wrongUnit(g.e, o, u, bad, block));
    });
    const first = uniq(list, g => plain(g.owners[0]));
    return first.concat(list.filter(g => !first.includes(g))).sort((a, b) => score(a) - score(b)).filter(g => score(g) < 2).map(g => g.e);
  }
  function allWhich(root){
    const o = [];
    ALL.forEach(u => {
      if(!inRoot(u, root) || UNIT_OBVIOUS.has(fam(u))) return;
      const own = GEAR.filter(g => g.owners.includes(u) && gearDistractors(g.e, u).length >= 3).map(g => g.e);
      if(own.length) o.push({type: 'which', key: 'which:' + plain(u), t: u, own});
    });
    return o;
  }

  // Vastusevariandid koostatakse iga kord uuesti (ka „Korda vigu“ korral).
  function build(c){
    const q = {type: c.type, key: c.key, src: c, root: ROOT.get((c.t || c.a).id)};
    if(c.type === 'odd'){
      const out = strangers(c.t)[0];
      q.t = c.t; q.answer = out;
      const kids = uniq(shuffle(c.t.kids), plain);
      q.options = shuffle(kids.filter(k => k.ech === out.ech).concat(kids.filter(k => k.ech !== out.ech)).slice(0, 3).concat(out));
    }else if(c.type === 'missing'){
      q.t = c.t; q.answer = c.a;
      const o = outsiders(c.t).sort((a, b) => tier(c.a, a) - tier(c.a, b));
      const same = o.filter(u => u.ech === c.a.ech), big = o.filter(u => tier(c.a, u) === 0 && u.ech !== c.a.ech).slice(0, 1);
      const pick = big.concat(uniq(same, fam)); same.concat(o).forEach(u => { if(!pick.includes(u)) pick.push(u); });
      q.options = shuffle(pick.slice(0, 3).concat(c.a));
      // Suure üksuse puhul näidatakse osa allüksusi, et pilt mahuks telefoni.
      const others = shuffle(c.t.kids.filter(k => k !== c.a)).slice(0, 7);
      q.part = c.t.kids.length > 8;
      q.shown = c.t.kids.filter(k => k === c.a || others.includes(k));
    }else if(c.type === 'which'){
      q.t = c.t; q.place = c.t; q.answer = shuffle(c.own)[0];
      q.options = shuffle(gearDistractors(q.answer, c.t).slice(0, 3).concat(q.answer));
    }else{
      q.e = c.e; q.answer = c.a;
      q.options = shuffle(eqDistractors(c.e, c.a).slice(0, 3).concat(c.a));
    }
    if(!q.place) q.place = q.answer;                 // üksus, mille asukoht näidatakse pärast vastust
    return q;
  }
  // Võimalike küsimuste loetelu sõltub ainult andmetest, seega arvutatakse see iga struktuuri kohta üks kord.
  const POOLS = new Map();
  function round(root){
    if(!POOLS.has(root)) POOLS.set(root, {odd: allOdd(root), missing: allMissing(root), where: allWhere(root), which: allWhich(root)});
    const all = POOLS.get(root);
    const pools = {odd: shuffle(all.odd), missing: shuffle(all.missing), where: shuffle(all.where), which: shuffle(all.which)};
    const used = new Set(), perUnit = {}, out = [];
    const take = type => {
      const free = pools[type].filter(c => !used.has(c.key));
      // Sama üksuse kohta küsitakse võimalikult vähe kordi.
      const n = c => perUnit[plain(c.t || c.a)] || 0;
      const min = Math.min(...free.map(n));
      const c = free.find(x => n(x) === min);
      if(!c) return false;
      used.add(c.key); perUnit[plain(c.t || c.a)] = n(c) + 1;
      out.push(build(c));
      return true;
    };
    ['odd', 'missing', 'where', 'which', 'odd', 'missing', 'where', 'which', 'where', 'which'].forEach(take);
    for(const t of ['which', 'where', 'missing', 'odd']) while(out.length < SESSION && take(t));
    return shuffle(out);
  }
  const path = u => { const p = []; for(let x = u; x; x = PARENT.get(x.id)) p.unshift(x); return p; };
  return {strangers, tier, round, build, allOdd, allMissing, allWhere, allWhich, gearDistractors, badNames, outsiders, eqDistractors, path, plain, fam, below, parent: u => PARENT.get(u.id)};
}

// ---------------------------------------------------------------------------
// Vaade
// ---------------------------------------------------------------------------
const CSS = `
.sq-go{display:block;width:100%;max-width:640px;margin:0 auto 14px;padding:14px;}
.sq-head{display:flex;justify-content:space-between;gap:12px;align-items:baseline;font-size:13px;color:var(--bone-dim);margin-bottom:10px;}
.sq-head b{color:var(--bone);font-size:17px;}
.sq-ask{font-size:18px;font-weight:600;color:var(--bone);line-height:1.35;margin:0 0 10px;}
.sq-sub{font-size:12px;color:var(--bone-dim);margin:6px 0 0;}
.sq-unit{display:flex;align-items:center;gap:12px;border:1px solid var(--line);background:var(--panel-2);padding:8px 10px;margin-bottom:12px;}
.sq-unit .st-stage{background:#f4f4ee;padding:4px;}
.sq-unit .st-sym{width:60px;}
.sq-unit .nm{font-size:16px;font-weight:600;color:var(--bone);line-height:1.3;}
.sq-unit .rt{font-size:12px;color:var(--bone-dim);margin-top:2px;}
.sq-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px;margin-bottom:14px;}
.sq-tile{border:1px solid var(--line);background:var(--panel-2);padding:5px;text-align:center;min-width:0;}
.sq-tile .st-stage{background:#f4f4ee;padding:3px;display:flex;justify-content:center;}
.sq-tile .st-sym{width:58px;}
.sq-tile .nm{font-size:11px;line-height:1.25;color:var(--bone);margin-top:4px;overflow-wrap:anywhere;hyphens:auto;}
.sq-tile.gap{border:2px dashed var(--olive);display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:700;color:var(--olive);min-height:90px;}
.sq-tile.hit{border:2px solid var(--olive);}
.sq-photo{background:var(--bg-0);border:1px solid var(--line);height:min(300px,38vh);display:flex;align-items:center;justify-content:center;overflow:hidden;}
.sq-photo img{max-width:100%;max-height:100%;object-fit:contain;}
.sq-eq{font-size:15px;font-weight:600;color:var(--bone);margin:8px 0 12px;text-align:center;min-height:20px;}
.sq-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.sq-opt{white-space:normal;display:flex;align-items:center;gap:10px;text-align:left;width:100%;min-width:0;box-sizing:border-box;border:1px solid var(--line);background:var(--panel-2);padding:8px;cursor:pointer;color:var(--bone);font:inherit;font-size:14px;font-weight:600;line-height:1.3;letter-spacing:0;text-transform:none;}
.sq-opt .st-stage{background:#f4f4ee;padding:3px;}
.sq-opt .st-sym{width:52px;}
.sq-opt .nm{min-width:0;overflow-wrap:anywhere;hyphens:auto;}
.sq-opt:hover:not(:disabled),.sq-opt:focus-visible{border-color:var(--olive);}
.sq-opt.pic{flex-direction:column;text-align:center;gap:6px;position:relative;padding:6px;}
.sq-opt.pic .sq-photo{width:100%;height:auto;aspect-ratio:3/2;border:none;}
.sq-opt.pic .nm{min-height:18px;}
.sq-opt.pic .mk{position:absolute;top:4px;right:8px;margin:0;text-shadow:0 0 4px #000,0 0 4px #000;}
.sq-opt:hover{color:var(--bone);}
.sq-opt:disabled{cursor:default;opacity:.55;}
.sq-opt.ok{opacity:1;border:2px solid #4caf50;background:rgba(76,175,80,.16);}
.sq-opt.no{opacity:1;border:2px solid #d9534f;background:rgba(217,83,79,.16);}
.sq-opt .mk{margin-left:auto;font-size:20px;font-weight:700;}
.sq-opt.ok .mk{color:#4caf50;}.sq-opt.no .mk{color:#d9534f;}
.sq-fb{margin-top:12px;padding:10px 12px;border-left:3px solid var(--olive);background:var(--panel-2);font-size:14px;line-height:1.5;color:var(--bone);}
.sq-fb .ph{color:var(--bone-dim);}
.sq-acts{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;}
.sq-acts button{flex:1 1 150px;}
.sq-wrong{display:grid;gap:8px;margin-top:10px;}
.sq-wrong>div{border:1px solid var(--line);background:var(--panel-2);padding:8px 10px;font-size:13px;line-height:1.45;}
.sq-wrong .q{color:var(--bone-dim);}
@media(max-width:480px){.sq-opt{flex-direction:column;text-align:center;font-size:13px;gap:6px;position:relative;}.sq-opt .mk{position:absolute;top:4px;right:8px;margin:0;}}
`;

const ASK = {
  odd: 'Milline neist ei kuulu sellesse üksusesse?',
  missing: 'Milline allüksus on puudu?',
  where: 'Millises neist üksustest seda kasutatakse?',
  which: 'Milline neist kuulub sellesse üksusesse?',
};

// ctx: {D, el, symbolEl, catalogEntry, openScheme, isBlocked}
function create(ctx){
  const {D, el, symbolEl, catalogEntry} = ctx;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const E = makeEngine(D, catalogEntry);
  let box = null, S = null;                          // S = null: vooru valik

  function render(body){
    box = body;
    draw();
  }
  function draw(){
    if(!box) return;
    box.innerHTML = '';
    if(!S) drawMenu();
    else if(S.i >= S.list.length) drawEnd();
    else drawQuestion();
  }
  function start(root, list){
    S = {root, list: list || E.round(root), i: 0, picked: null, res: []};
    draw();
    window.scrollTo(0, 0);
  }
  function drawMenu(){
    const list = el('div', 'st-list');
    const item = (unit, name, root) => {
      const b = el('button', 'st-item');
      b.type = 'button';
      if(unit) b.appendChild(symbolEl(unit));
      const t = el('div');
      t.append(el('div', 'nm', name), el('div', 'meta', '10 küsimust'));
      b.appendChild(t);
      b.addEventListener('click', () => start(root));
      list.appendChild(b);
    };
    D.root.kids.forEach(k => item(k, k.name, k.id));
    if(D.root.kids.length > 1) item(null, 'Kõik struktuurid koos', null);
    box.appendChild(list);
  }

  const nameEl = (cls, u, withK) => {
    const n = el('div', cls);
    if(withK && u.k > 1) n.append(el('span', null, '×' + u.k), ' ');
    n.appendChild(el('span', null, E.plain(u)));
    return n;
  };
  function tile(u){
    const t = el('div', 'sq-tile');
    t.append(symbolEl(u), nameEl('nm', u, true));
    return t;
  }
  function photo(e, noPhoto){
    const entry = catalogEntry(e.cat);
    const p = el('div', 'sq-photo');
    const file = entry.files[0];
    if(typeof fetchSpecificFile === 'function') fetchSpecificFile(file).then(info => {
      if(!p.isConnected) return;
      if(!info || !info.url){ noPhoto(); return; }
      const img = document.createElement('img');
      img.alt = ''; img.onerror = noPhoto; img.src = info.url;
      p.appendChild(img);
    }).catch(noPhoto);
    else noPhoto();
    return p;
  }

  function drawQuestion(){
    const q = S.list[S.i], done = S.picked !== null;
    const head = el('div', 'sq-head');
    const a = el('div'), b = el('div');
    a.append(el('span', null, 'Küsimus'), ' ', el('b', null, String(S.i + 1)), ' / ' + S.list.length);
    b.append(el('span', null, 'Õigeid'), ' ', el('b', null, String(S.res.filter(r => r.ok).length)), ' / ' + S.res.length);
    head.append(a, b);
    box.append(head, el('div', 'sq-ask', ASK[q.type]));
    if(q.type === 'where'){
      // Nimi näidatakse alles pärast vastust (masin tuleb ise ära tunda); kui pilt ei lae, siis kohe.
      const nm = el('div', 'sq-eq', done ? q.e.name : '');
      box.append(photo(q.e, () => { nm.textContent = q.e.name; }), nm);
    }else{
      const u = el('div', 'sq-unit');
      const t = el('div');
      t.appendChild(el('div', 'nm', q.t.name));
      if(q.type === 'which' && q.t !== q.root){                     // sama nimega üksusi on mitu: kogu tee
        const p = pathEl(E.parent(q.t)); p.className = 'rt'; t.appendChild(p);
      }else if(q.t !== q.root) t.appendChild(el('div', 'rt', q.root.name));
      u.append(symbolEl(q.t), t);
      box.appendChild(u);
    }
    if(q.type === 'missing'){
      const g = el('div', 'sq-tiles');
      q.shown.forEach(k => {
        if(k !== q.answer){ g.appendChild(tile(k)); return; }
        if(done){ const t = tile(k); t.classList.add('hit'); g.appendChild(t); }
        else g.appendChild(el('div', 'sq-tile gap', '?'));
      });
      box.appendChild(g);
      if(q.part){ g.style.marginBottom = '4px'; const s = el('div', 'sq-sub', 'Näidatud on osa allüksustest.'); s.style.marginBottom = '12px'; box.appendChild(s); }
    }
    const opts = el('div', 'sq-opts');
    q.options.forEach((u, i) => {
      const o = el('button', 'sq-opt');
      o.type = 'button';
      if(q.type === 'which'){                                       // nimi alles pärast vastust (kui pilt ei lae, siis kohe)
        o.classList.add('pic');
        const nm = el('div', 'nm', done ? u.name : '');
        if(!done) o.setAttribute('aria-label', 'Pilt ' + (i + 1));
        o.append(photo(u, () => { nm.textContent = u.name; o.removeAttribute('aria-label'); }), nm);
      }else o.append(symbolEl(u), nameEl('nm', u, false));
      if(done){
        o.disabled = true;
        if(u === q.answer){ o.classList.add('ok'); o.appendChild(el('span', 'mk', '✓')); }
        else if(u === S.picked){ o.classList.add('no'); o.appendChild(el('span', 'mk', '✗')); }
      }else o.addEventListener('click', () => pick(u));
      opts.appendChild(o);
    });
    box.appendChild(opts);
    if(!done) return;
    const ok = S.picked === q.answer;
    const fb = el('div', 'sq-fb');
    fb.setAttribute('role', 'status');
    fb.appendChild(el('b', null, ok ? 'Õige' : 'Vale'));
    fb.append(' · ', el('span', null, 'Õige koht:'), ' ', pathEl(q.place));
    const acts = el('div', 'sq-acts');
    const sc = el('button', null, 'Vaata skeemi');
    sc.type = 'button';
    sc.addEventListener('click', () => ctx.openScheme(E.parent(q.place) || q.place, q.place));
    const nx = el('button', 'primary', S.i + 1 < S.list.length ? 'Järgmine' : 'Vaata tulemust');
    nx.type = 'button'; nx.id = 'sqNext';
    nx.addEventListener('click', next);
    acts.append(sc, nx);
    box.append(fb, acts);
    nx.focus({preventScroll: true});
    acts.scrollIntoView({block: 'nearest'});
  }
  function pathEl(u){
    const s = el('span', 'ph');
    E.path(u).forEach((p, i) => { if(i) s.append(' › '); s.appendChild(el('span', null, p.name)); });
    return s;
  }
  function pick(u){
    if(!S || S.picked !== null) return;
    const q = S.list[S.i];
    S.picked = u;
    S.res.push({q, picked: u, ok: u === q.answer});
    draw();
  }
  function next(){
    if(!S || S.picked === null) return;
    S.i++; S.picked = null;
    draw();
    window.scrollTo(0, 0);
  }
  function drawEnd(){
    const total = S.res.length, wrong = S.res.filter(r => !r.ok), good = total - wrong.length;
    const sum = el('div', 'end-summary');
    sum.style.display = 'block';
    sum.appendChild(el('h3', null, 'Struktuuride harjutuse kokkuvõte'));
    const sp = el('div', 'end-score-panel');
    const mn = el('div', 'end-score-main');
    mn.append(el('span', null, 'Tulemus'), ' ', el('b', null, good + '/' + total));
    const stats = el('div', 'end-score-stats');
    [['Õige', good], ['Vale', wrong.length], ['Täpsus', Math.round(good / total * 100) + '%']].forEach(([l, v]) => {
      const x = el('div', 'end-score-stat');
      x.append(el('span', null, l), ' ', el('b', null, String(v)));
      stats.appendChild(x);
    });
    sp.append(mn, stats);
    sum.appendChild(sp);
    if(wrong.length){
      sum.appendChild(el('div', 'end-groups-title', 'Vead'));
      const w = el('div', 'sq-wrong');
      wrong.forEach(r => {
        const d = el('div');
        const l = el('div', 'q');
        l.append(el('span', null, ASK[r.q.type]), ' ', el('span', null, r.q.type === 'where' ? r.q.e.name : r.q.t.name));
        const m = el('div');
        m.append(el('b', null, r.q.type === 'which' ? r.q.answer.name : E.plain(r.q.answer)), ' ', pathEl(r.q.place));
        d.append(l, m);
        w.appendChild(d);
      });
      sum.appendChild(w);
    }
    const acts = el('div', 'sq-acts');
    const btn = (t, cls, fn) => { const x = el('button', cls, t); x.type = 'button'; x.addEventListener('click', fn); acts.appendChild(x); };
    const root = S.root;
    btn('Alusta uuesti', 'primary', () => start(root));
    if(wrong.length) btn('Korda vigu', null, () => start(root, shuffle(wrong.map(r => E.build(r.q.src)))));
    btn('Vali struktuur', null, () => { S = null; draw(); window.scrollTo(0, 0); });
    box.append(sum, acts);
  }

  document.addEventListener('keydown', e => {
    if(!box || !box.isConnected || !S || S.i >= S.list.length || ctx.isBlocked() || e.ctrlKey || e.altKey || e.metaKey) return;
    if(S.picked === null && /^[1-4]$/.test(e.key)){ e.preventDefault(); const u = S.list[S.i].options[+e.key - 1]; if(u) pick(u); }
  });
  return {render, reset(){ S = null; box = null; }, _engine: E, _state: () => S};
}

window.StructurePractice = {create, _makeEngine: makeEngine};
})();
