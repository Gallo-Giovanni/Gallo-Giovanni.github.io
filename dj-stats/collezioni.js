// 2/1/2027: scheda Collezioni (chiesta da Giovanni): quante creature, iridescenti, pet, oggetti, achievement ci sono nel gioco e chi li ha.
// I dati arrivano da dj-save-view ({all:{off}}), a blocchi. Nomi dei personaggi da SPC in index.html
(()=>{
const IMG='https://gallo-giovanni.github.io/idle-tamers/',
PET={micio:['Pipistrello Stellare','pet_pipistrello'],volpe:['Volpe Lunare','pet_volpe'],draghetto:['Draghetto di Brace','pet_draghetto'],seraphel:['Seraphel, Angelo caduto',''],ippogrifo:["Ippogrifo d'Argento",'pet_ippogrifo'],pesce:['Pesce Errante','']},
FISSI={hero:'Protagonista',grillo:'Grillo',hero_arc:'Succube',hero_mag:'Negromante'},
BZ={revuoto:5,reginaquarzo:10,imperatore:15,divoratore:20,diana:25},
RAR={segreto:['Segreti','#ffffff'],eterno:['Eterni','#1FE0D0'],arcano:['Arcani','#E8334F']},
SLOT={arma:'Arma',secondaria:'Secondaria',elmo:'Elmo',corazza:'Corazza',gambe:'Gambe',stivali:'Stivali',guanti:'Guanti',collana:'Collana',orecchini:'Orecchini',anello:'Anello'},
ACH=[["k1","Primo sangue"],["k100","Cento anime"],["k1000","Mille caduti"],["k10k","Flagello dei dannati"],["b10","In marcia"],["boss1","Regicida"],["boss2","Taglialegna"],["boss3","Domatore di fiamme"],["boss4","Oltre l'Abisso"],["luna1","Polvere di Luna"],["boss5","Eclissi"],["c1","Primo amico"],["c4","Piccolo zoo"],["c7","Bestiario dell'Inferno"],["c14","Bestiario del Purgatorio"],["c21","Bestiario della Terra"],["c28","Bestiario del Paradiso"],["c35","Bestiario della Luna"],["leg","Bagliore leggendario"],["arc","Bagliore arcano"],["full","Squadra al completo"],["portal1","Oltre il velo"],["guard","Custode vincolato"],["giant","Gigante abbattuto"],["tower10","Gradini di cenere"],["tower50","Vetta dei Dannati"],["tower100","Oltre la vetta"],["tower150","Senza fine"],["sky15","Volta celeste"],["skyl","Firmamento d'argento"],["hell1","Brucia ancora"],["hell5","Due volte re"],["hell15","Corona di lava"],["hell25","L'ultima fiamma"],["mark10","Marchiati a fuoco"],["markall","Nessuno escluso"]],
ZON=[null, "Cancelli dell'Inferno", "Fiume di Brace", "Fosse di Zolfo", "Ponte delle Catene", "Trono di Lucifero", "Spiaggia delle Anime", "Rovine Grigie", "Scalinata del Pentimento", "Bosco dei Sussurri", "Cima di Quarzo", "Villaggio di Confine", "Campi in Fiamme", "Foresta Fumante", "Mura del Regno", "Vulcano dell'Imperatore", "Soglia delle Nuvole", "Giardini Celesti", "Coro Spezzato", "Stelle Spente", "Trono Celeste", "Mare della Tranquillità", "Crateri d'Argento", "Valle delle Cose Perdute", "Faccia Nascosta", "Tempio di Diana"],
TIT={t5:'Prima Scintilla',t20:'Fiamma Primordiale'};
let D=null,AT=0,BUSY=0,BAD=0,VIS='',LIST={};const OPEN={};
const nm=k=>SPN[k]||FISSI[k]||k,sl=s=>/^anello/.test(s)?'anello':s,
dove=w=>w==='zaino'?'nello Zaino':w==='forziere'?'nel forziere':'indosso a '+nm(w),
img=(u,alt)=>u?`<img src="${IMG+u}" alt="" loading="lazy" width="34" height="34" style="border-radius:7px;object-fit:contain;flex:none;background:#15131f" onerror="this.style.visibility='hidden'">`:alt||'<span style="width:34px;flex:none"></span>',
por=k=>k==='revuoto'?'discord/boss_revuoto.png':k==='diana'?'discord/iri_diana.png':'av/'+k+'.webp';
// una riga = un bottone che apre l'elenco; own = [[giocatore, dettaglio, ordine]]
function row(id,t,sub,pic,own,extra){LIST[id]=[t,own];const n=own.length,g=new Set(own.map(o=>o[0].id)).size;
 return `<button class="pl" data-col="${esc(id)}" style="align-items:center;${n?'':'opacity:.45'}"><span style="display:flex;align-items:center;gap:10px;min-width:0">${pic||''}<span style="min-width:0"><b>${esc(t)}</b>${sub?`<br><span class="s">${sub}</span>`:''}</span></span><span style="text-align:right;white-space:nowrap"><b style="font-size:17px">${fmt(n)}</b>${n!==g?`<br><span class="s">${g} giocator${g===1?'e':'i'}</span>`:''}${extra||''}</span></button>`}
const sec=(id,t,n,h)=>`<details data-g="col-${id}" ${OPEN[id]?'open':''} data-cs="${id}"><summary style="cursor:pointer;padding:10px 0;font-weight:700">${t} <span class="s">${n}</span></summary><div class="box" style="margin-bottom:10px">${h}</div></details>`;
function draw(){const box=$('colbox');if(!D)return;const P=D.filter(p=>!VIS||Date.now()-new Date(p.at)<VIS*864e5),N=P.length;LIST={};
 const own=(f,d,o)=>P.filter(f).map(p=>[p,d?d(p):'',o?o(p):0]),pct=n=>N?Math.round(100*n/N)+'% dei giocatori':'';
 const cre=CGRP.map(([t,f],gi)=>{const A=SPC.filter(f);let tot=0;const h=A.map(x=>{const k=x[0],O=own(p=>k in p.r,p=>'Lv '+p.r[k]+(p.i[k]?' · ✦ iridescente':''),p=>(p.i[k]?1000:0)+p.r[k]);tot+=O.length;
  const T=RTAG[x[2]]||['',''];return row('c:'+k,x[1],`<span style="color:${T[1]}">${T[0]}</span> · ${pct(O.length)}`,img(por(k)),O)}).join('');return sec('c'+gi,t,`${fmt(tot)} catturate`,h)}).join('');
 const zon=(p,k,t)=>{const z=(p.iz||{})[k]||({boss:1,segreto:1}[(SPC.find(x=>x[0]===k)||[])[2]]&&BZ[k.replace(/_s$/,'')]);return z?`${ZON[z]} (zona ${z})`:t},
 // iridescenti in una sezione loro, divise per regno: solo quelle trovate
 IG=CGRP.map(([t,f])=>{const A=SPC.filter(f),h=A.map(x=>{const k=x[0],O=own(p=>p.i[k],p=>zon(p,k,t)+' · dopo '+fmt(p.i[k])+' sconfitti · Lv '+p.r[k],p=>-p.i[k]),T=RTAG[x[2]]||['',''];
  return O.length?[row('i:'+k,x[1],`<span style="color:${T[1]}">${T[0]}</span> · ${[...new Set(O.map(o=>zon(o[0],k,t)))].join(', ')}<br>${O.slice(0,4).map(o=>'<b style="color:var(--tx)">'+esc(o[0].n)+'</b>').join(', ')}${O.length>4?' e altri '+(O.length-4):''}`,img(/_[sp]$/.test(k)?por(k):'discord/iri_'+k+'.png'),O),O.length]:null}).filter(Boolean);
  return h.length?`<div class="sec" style="color:#D9C8FF">✦ ${t} iridescenti <span class="s">${h.length} su ${A.length} creature</span></div>${h.map(r=>r[0]).join('')}`:''}).join(''),
 IR=P.flatMap(p=>Object.keys(p.i).map(k=>[p,nm(k)+' · '+zon(p,k,(SPC.find(x=>x[0]===k)||[])[3]||'Portale')+' · dopo '+fmt(p.i[k])+' sconfitti',-p.i[k]])),
 pets=Object.entries(PET).map(([k,v])=>{const O=own(p=>p.pets.includes(k));return row('p:'+k,v[0],pct(O.length),img(v[1]&&'av/'+v[1]+'.webp'),O)}).join(''),
 IT=r=>P.flatMap(p=>p.it.filter(x=>x[0]===r).map(x=>[p,x])),
 ogg=Object.entries(RAR).map(([r,[t,c]])=>{const A=IT(r),by=Object.keys(SLOT).map(s=>{const O=A.filter(([,x])=>sl(x[1])===s).map(([p,x])=>[p,`Lv ${x[3]}${x[2]?' · '+esc(x[2]):''} · ${esc(dove(x[4]))}`,x[3]]);return row('o:'+r+s,SLOT[s],'',img('discord/item_'+s+'.png'),O)}).join('');
  return sec('o'+r,`<span style="color:${c}">Oggetti ${t}</span>`,`${fmt(A.length)} in tutto`,row('o:'+r,'Tutti',pct(new Set(A.map(a=>a[0].id)).size),'',A.map(([p,x])=>[p,`${SLOT[sl(x[1])]||x[1]} · Lv ${x[3]}${x[2]?' · '+esc(x[2]):''} · ${esc(dove(x[4]))}`,x[3]]))+by)}).join(''),
 ru=Object.entries(RAR).map(([r,[t]])=>{const O=own(p=>p.ru[r],p=>fmt(p.ru[r])+(p.ru[r]===1?' runa':' rune'),p=>p.ru[r]);return row('r:'+r,'Rune '+t.replace(/i$/,'e'),`${fmt(O.reduce((a,o)=>a+o[2],0))} rune non ancora usate · qui a destra chi le ha`,'',O)}).join(''),
 ach=ACH.map(([k,t])=>{const O=own(p=>p.ach.includes(k));return row('a:'+k,t,pct(O.length),'',O)}).join('')+Object.entries(TIT).map(([k,t])=>{const O=own(p=>p.tit.includes(k));return row('t:'+k,t+' (titolo della beta)',pct(O.length),'',O)}).join(''),
 mod=[['m:h','In Modalità Inferno','Ordinati per zona infernale',own(p=>p.h>0,p=>'zona infernale '+p.h+' · '+p.mk.length+' Marchi',p=>p.h*100+p.mk.length)],['m:mk','Con almeno un Marchio','Ordinati per numero di Marchi',own(p=>p.mk.length,p=>p.mk.length+' Marchi',p=>p.mk.length)],['m:z20','Hanno finito il Paradiso','Zona 20 conquistata',own(p=>p.z>=20,p=>'zona '+p.z,p=>p.z)],['m:z25','Hanno finito la Luna','Zona 25 conquistata',own(p=>p.z>=25)],['m:tw','Torre dei Dannati','Ordinati per piano migliore',own(p=>p.tw>0,p=>'piano '+p.tw,p=>p.tw)]].map(a=>row(a[0],a[1],a[2],'',a[3])).join('');
 row('k:iri','Tutte le iridescenti','','',IR);
 const K=[['Giocatori',N,''],['Creature catturate',P.reduce((a,p)=>a+Object.keys(p.r).filter(k=>SPN[k]).length,0),''],['✦ Iridescenti',IR.length,'k:iri'],['Oggetti Segreti',IT('segreto').length,'o:segreto'],['Oggetti Eterni',IT('eterno').length,'o:eterno'],['Oggetti Arcani',IT('arcano').length,'o:arcano']];
 box.innerHTML=`<div class="grid">${K.map(([t,n,c])=>c?`<button class="k" data-col="${c}" style="text-align:left;color:inherit;font:inherit;cursor:pointer"><b>${fmt(n)}</b><span>${t} · chi le ha</span></button>`.replace(/chi le ha/,/Oggetti/.test(t)?'chi li ha':'chi le ha'):`<div class="k"><b>${fmt(n)}</b><span>${t}</span></div>`).join('')}</div>
 <h2 style="color:#D9C8FF">✦ Iridescenti (${fmt(IR.length)})</h2><div class="box" id="coliri" style="border-color:#6a5f9a">${IG||'<span class="s">Nessuna, con questo filtro</span>'}</div>
 <h2>Creature</h2>${cre}<h2>Pet</h2><div class="box">${pets}</div><h2>Oggetti rari</h2>${ogg}<div class="box">${ru}</div><h2>Progressi</h2><div class="box">${mod}</div>${sec('ach','Achievement e titoli','chi li ha ottenuti',ach)}`;
 $('colst').textContent=`Letto alle ${new Date(AT).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}`+(BAD?` · ${BAD} partite non leggibili`:'')}
async function load(){if(BUSY||!AK)return;BUSY=1;$('colr').disabled=true;const L=[];let off=0,bad=0;
 try{while(off!==null){$('colst').textContent=`Leggo le partite… ${L.length}`;const r=await post('https://nvfpiwrienohvavvceqi.supabase.co/functions/v1/dj-save-view',{p_key:AK,all:{off}});if(!r.ok)throw 0;const d=await r.json();if(!Array.isArray(d.l))throw 0;L.push(...d.l);bad+=d.bad||0;off=d.next}
  D=L;BAD=bad;AT=Date.now();draw()}catch(e){$('colst').textContent='Lettura non riuscita: premi Aggiorna per riprovare'}finally{BUSY=0;$('colr').disabled=false}}
window.colLoad=()=>{if(!D||Date.now()-AT>6e5)load()};
function open(id){const[t,O]=LIST[id]||[];if(!O)return;const d=$('dlg'),A=O.slice().sort((a,b)=>b[2]-a[2]||a[0].n.localeCompare(b[0].n)),
 L=q=>A.filter(o=>o[0].n.toLowerCase().includes(q)).map(o=>`<button class="pl" data-colp="${o[0].id}"><span><b>${esc(o[0].n)}</b>${o[1]?`<br><span class="s">${o[1]}</span>`:''}</span><span class="s">${ago(o[0].at)}</span></button>`).join('')||'<span class="s">Nessuno</span>';
 d.innerHTML=`<div class="box" role="dialog" aria-modal="true" aria-label="${esc(t)}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:17px">${esc(t)} <span class="s">(${fmt(A.length)})</span></b><button class="b2" data-colx>Chiudi</button></div>${A.length>8?'<input class="in" id="colq" placeholder="Cerca un giocatore" autocomplete="off" style="margin-top:10px">':''}<div id="coll" style="margin-top:8px">${L('')}</div>${A.length?'<div class="note">Tocca un nome per aprire la sua scheda. A destra, quando ha salvato l\'ultima volta.</div>':''}</div>`;
 d.hidden=false;const q=$('colq');if(q)q.oninput=()=>$('coll').innerHTML=L(q.value.trim().toLowerCase())}
document.addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(b)return open(b.dataset.col);const d=$('dlg');
 if(e.target.closest('[data-colx]')||(e.target===d&&d.querySelector('[data-colx]')))return void(d.hidden=true);
 const p=e.target.closest('[data-colp]');if(p){d.hidden=true;document.querySelector('#tabs [data-tab=gioc]').click();openPlayer(p.dataset.colp)}});
document.addEventListener('keydown',e=>{const d=$('dlg');e.key==='Escape'&&!d.hidden&&d.querySelector('[data-colx]')&&(d.hidden=true)});
document.addEventListener('toggle',e=>{const s=e.target.dataset&&e.target.dataset.cs;if(s)OPEN[s]=e.target.open},true);
$('colr').onclick=load;$('colv').onchange=e=>{VIS=+e.target.value||'';draw()};
})();
