// Struktuuride harjutuse kontroll: `node tools/check_structure_practice.js` (käivita pärast uusi seoseid masinate ja üksuste vahel).
// Näitab iga varustuse õige üksuse ja võimalikud valed vastused; lõpus peab olema „VIGU 0“. Midagi ei muudeta.
const vm=require('vm'),fs=require('fs');process.chdir(require('path').join(__dirname,'..'));const x={window:{},document:{}};vm.createContext(x);
for(const f of ['data/categories.js','data/structures.js','structure-practice.js'])vm.runInContext(fs.readFileSync(f,'utf8')+(f.includes('categ')?';window.C=CATEGORIES':''),x);
const C=new Map(x.window.C.filter(c=>c.files&&c.files.length).map(c=>[c.cat,c]));
const E=x.window.StructurePractice._makeEngine(x.window.STRUCTURE_DATA,c=>C.get(c)||null);
for(const r of [null,'polk','d76'])console.log(r,'odd',E.allOdd(r).length,'missing',E.allMissing(r).length,'where',E.allWhere(r).length,'which',E.allWhich(r).length);
console.log('\nODD');for(const c of E.allOdd())console.log(c.t.name,'<-',E.strangers(c.t).map(E.plain).sort().join(' | '));
console.log('\nMISSING');for(const c of E.allMissing()){const s=new Set();for(let i=0;i<40;i++)E.build(c).options.forEach(u=>u!==c.a&&s.add(E.plain(u)));console.log(c.t.name+': '+E.plain(c.a),'<-',[...s].sort().join(' | '))}
console.log('\nWHERE');for(const c of E.allWhere()){const s=new Set();for(let i=0;i<60;i++)E.eqDistractors(c.e,c.a).slice(0,3).forEach(u=>s.add(E.plain(u)));console.log(c.e.cat,'=',E.plain(c.a),'<-',[...s].sort().join(' | '))}
console.log('\nWHICH');for(const c of E.allWhich()){for(const e of c.own){const s=new Set();for(let i=0;i<60;i++)E.gearDistractors(e,c.t).slice(0,3).forEach(g=>s.add(g.name));console.log(E.path(c.t).map(u=>u.name).join(' › ')+': '+e.name,'<-',[...s].sort().join(' | '))}}
let bad=0,mx={};for(let i=0;i<6000;i++){const r=[null,'polk','d76'][i%3];const R=E.round(r);if(R.length!==10)bad++;const keys=new Set(R.map(q=>q.key));if(keys.size!==10)bad++;
for(const q of R){if(q.options.length!==4||new Set(q.options.map(o=>q.type==='which'?o.cat:E.plain(o))).size!==4||!q.options.includes(q.answer))bad++;
 const n=q.t&&new Set(E.below(q.t).map(E.plain));
 if(q.type==='odd'&&(n.has(E.plain(q.answer))||q.options.some(o=>o!==q.answer&&!n.has(E.plain(o)))))bad++;
 if(q.type==='missing'&&(q.options.some(o=>o!==q.answer&&n.has(E.plain(o)))||q.shown.filter(k=>k===q.answer).length!==1))bad++;
 if(q.type==='where')for(const o of q.options)if(o!==q.answer&&[o,...E.below(o)].some(u=>(u.eq||[]).some(z=>z.cat===q.e.cat)))bad++;
 if(q.type==='which')for(const o of q.options)if((o===q.answer)!==E.badNames(o).has(E.plain(q.t)))bad++;
 mx[q.type]=(mx[q.type]||0)+1}}
console.log('VIGU',bad,mx);process.exit(bad?1:0);
