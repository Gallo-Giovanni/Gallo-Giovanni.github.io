// 2/1/2027: scheda Idee, quello che i giocatori scrivono in /ideas (supabase/2027-01-02_idee.sql, dj_ideas). Solo lettura.
(()=>{
const LN={en:'inglese',pt:'portoghese',it:'italiano',es:'spagnolo',fr:'francese',de:'tedesco'};let L=[];
window.ideeLoad=async()=>{try{const r=await post(RPC+'dj_ideas',{p_key:AK});if(!r.ok)throw 0;const j=await r.json();L=j.list;
 $('ideetot').textContent=j.tot?`${fmt(j.tot)} ${j.tot===1?'idea':'idee'}, le più nuove prima`:'Ancora nessuna idea';$('ideecp').hidden=!j.tot;
 $('ideelist').innerHTML=L.map(x=>`<div class="li"><div class="s">${when(x.at)} · <b>${esc(x.nick||'senza nome')}</b>${LN[x.lang]?' · '+LN[x.lang]:''}${x.lang&&x.lang!=='it'?` · <a style="color:var(--acc)" target="_blank" rel="noopener" href="https://translate.google.com/?sl=auto&tl=it&op=translate&text=${encodeURIComponent(x.txt)}">Traduci</a>`:''}</div><div style="white-space:pre-wrap;overflow-wrap:anywhere;margin-top:4px">${esc(x.txt)}</div></div>`).join('')}catch(e){$('ideetot').textContent='Collegamento non riuscito: riprova'}};
$('ideecp').onclick=async()=>{try{await navigator.clipboard.writeText(L.map(x=>`[${x.nick||'senza nome'}, ${x.lang||'?'}]\n${x.txt}`).join('\n\n'));say('Copiate')}catch(e){say('Copia non riuscita')}};
})();
