// 2/1/2027: scheda Idee, quello che i giocatori scrivono in /ideas (supabase/2027-01-02_idee*.sql, dj_ideas). Solo lettura. Un invio = piu' righe con lo stesso post.
(()=>{
const LN={en:'inglese',pt:'portoghese',it:'italiano',es:'spagnolo',fr:'francese',de:'tedesco'},
SC={new:'Novità da aggiungere',fix:'Cose da migliorare',long:'Giocare più a lungo',cool:'Cose fighe',other:'Altro'};let L=[],F='';
const vis=()=>L.filter(x=>!F||x.sec===F);
function draw(){const P=new Map();vis().forEach(x=>{const k=x.post||'i'+x.id;P.has(k)?P.get(k).push(x):P.set(k,[x])});
 $('ideeflt').innerHTML=[['','Tutte'],...Object.entries(SC)].map(([k,n])=>`<button class="b2${F===k?' on':''}" data-sc="${k}">${n} ${fmt(k?L.filter(x=>x.sec===k).length:L.length)}</button>`).join('');
 $('ideelist').innerHTML=[...P.values()].map(g=>{const x=g[0];return `<div class="li"><div class="s">${when(x.at)} · <b>${esc(x.nick||'senza nome')}</b>${LN[x.lang]?' · '+LN[x.lang]:''}${x.lang&&x.lang!=='it'?` · <a style="color:var(--acc)" target="_blank" rel="noopener" href="https://translate.google.com/?sl=auto&tl=it&op=translate&text=${encodeURIComponent(g.map(y=>y.txt).join('\n\n').slice(0,4500))}">Traduci</a>`:''}</div>${g.map(y=>`${SC[y.sec]?`<div class="q">${SC[y.sec]}</div>`:''}<div style="white-space:pre-wrap;overflow-wrap:anywhere;margin-top:3px">${esc(y.txt)}</div>`).join('')}</div>`}).join('')}
window.ideeLoad=async()=>{try{const r=await post(RPC+'dj_ideas',{p_key:AK});if(!r.ok)throw 0;const j=await r.json();L=j.list;
 $('ideetot').textContent=j.tot?`${new Set(L.map(x=>x.post||x.id)).size} invii, i più nuovi prima`:'Ancora nessuna idea';$('ideecp').hidden=!j.tot;draw()}catch(e){$('ideetot').textContent='Collegamento non riuscito: riprova'}};
$('ideeflt').onclick=e=>{const b=e.target.closest('[data-sc]');if(b){F=b.dataset.sc;draw()}};
$('ideecp').onclick=async()=>{try{await navigator.clipboard.writeText(vis().map(x=>`[${SC[x.sec]||'Idea'}, ${x.nick||'senza nome'}, ${x.lang||'?'}]\n${x.txt}`).join('\n\n'));say('Copiate')}catch(e){say('Copia non riuscita')}};
})();
