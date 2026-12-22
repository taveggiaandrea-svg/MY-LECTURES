/* Palco dei video di Computer Programming: usa gli aiuti di video/micro/vmicro.js (V.pg, V.sideM, V.tapC, V.ringC, V.sldC...).
   Qui solo ciò che è proprio di CP: missioni e sfide non si vedono, il codice ha caratteri più grandi, il palco conosce la barra dei passi. */
(()=>{
const V=window.V,{H}=V.M;
/* codice scritto nel palco: V.FIG.code({head, src, size, note}) con api.line(a, i) per accendere una riga o un gruppo di righe e api.show(a, i) per farle comparire */
V.FIG.code=function(sg,o){const w=H('div',{class:'vk'},sg);if(o.head)H('div',{class:'hd0'},w,o.head);const b=H('div',{class:'cdx'},w),py=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').split(/(#.*$)/).map(p=>p[0]==='#'?'<span class="cdc">'+p+'</span>':p.replace(/("[^"]*"|'[^']*')|\b(def|return|for|in|if|elif|else|while|break|import|from|as|class|is|not|None|True|False|and|or|lambda|raise|assert)\b/g,(m,q,k)=>q?'<span class="cdq">'+q+'</span>':'<span class="kw">'+k+'</span>')).join('');
  if(o.size)b.style.fontSize=o.size+'px';const L=o.src.replace(/\n$/,'').split('\n').map(t=>H('div',{class:'cl'},b,py(t)||' ')),nt=(o.notes||[]).map(t=>{const e=H('div',{class:'nt'},w,t);e.style.opacity=0;return e});if(nt.length>1&&!o.list){const g=H('div',null,w);g.style.cssText='display:grid;width:100%;justify-items:center';nt.forEach(e=>{e.style.gridArea='1/1';g.appendChild(e)})}
  const G=o.groups||L.map((_,i)=>[i]);(o.hide||[]).forEach(i=>[].concat(G[i]).forEach(k=>{L[k].style.opacity=0}));
  return {L,line:(a,i)=>{L.forEach((l,k)=>{if([].concat(G[i]).includes(k))l.style.background='rgba(255,255,0,'+(.2*a).toFixed(3)+')';else if(a>0&&l.style.background)l.style.background=''})},off:a=>L.forEach(l=>{l.style.background=''}),show:(a,i)=>[].concat(G[i]).forEach(k=>{L[k].style.opacity=a}),
    note:(a,i)=>nt.forEach((e,j)=>{if(j===i)e.style.opacity=a;else if(a>0&&!o.list)e.style.opacity=Math.min(+e.style.opacity,1-a)})}};
/* passo del lettore di una figura, da un cue in poi: V.stepC(posizione, quando) porta la barra a quella posizione in un colpo */
V.stepC=(k,w)=>V.onceC(w,()=>V.seek(k));
/* V.tc chiama la funzione anche al primo fotogramma della battuta, con s = 0: con più azioni in fila sullo stesso cursore (o sulla barra dei passi)
   si vedrebbe subito il valore di partenza dell'ultima. Qui solo la prima di ogni battuta mette il valore di partenza, le altre aspettano il loro turno */
const primo=k=>{const b=V._b||{};b._ini=b._ini||new Set();if(b._ini.has(k))return false;b._ini.add(k);return true};
V.playC=(a,b,w,d)=>V.tc((v,s)=>{if(s>0||(a===0&&primo('passi')))V.seek(Math.round(v))},a,b,w,d);
V.sldC=(m,a,b,w,d)=>V.tc((v,s)=>{if(s>0||primo('cursore '+m))V.setSl(m,v)},a,b,w,d);
/* disposizione: V.cp(id, opzioni) è V.pg con la larghezza giusta. Una figura che a 720 px sta nel palco resta com'è, ingrandita;
   una troppo alta mette il disegno (svg o canvas) a sinistra, largo quanto serve per riempire l'altezza, e i comandi in colonna a destra.
   o.prima: gira prima di misurare; o.lato: false per impedire le due colonne, un numero per forzare i pixel del disegno;
   o.aria: per esempio .95, rimpicciolisce un poco una figura il cui testo si allunga durante la scena e finirebbe attaccato al bordo */
V.lato=px=>{let c=V.stage;while(c.children.length===1&&c.firstElementChild.tagName==='DIV')c=c.firstElementChild;const kids=[...c.children].filter(k=>!k.hidden),dis=k=>(/^(svg|canvas)$/i.test(k.tagName)?[k]:[...k.querySelectorAll('svg,canvas')]).filter(s=>!s.closest('.katex')&&!s.closest('button'));let big=null,ba=0,ds=null;
  kids.forEach(k=>dis(k).forEach(s=>{const r=s.getBoundingClientRect(),a=r.width*r.height;if(a>ba){ba=a;big=k;ds=s}}));if(!big)return;const r=ds.getBoundingClientRect(),w=px||Math.max(330,Math.min(636,466*r.width/r.height)),d=document.createElement('div');d.className='vside';kids.forEach(k=>{if(k!==big)d.appendChild(k)});c.appendChild(d);c.classList.add('vsplit');V.box.style.width='960px';c.style.setProperty('grid-template-columns',w+'px 1fr','important');big.style.width='100%';ds.style.maxWidth='100%';ds.style.width='100%'};
V.cp=(id,o)=>{const u=Object.assign({w:720},o||{}),ini=u.init;u.init=v=>{if(u.prima)u.prima(v);if(V.stage.querySelector('.cdduo'))V.box.style.width=(u.larga||900)+'px';else if(u.lato!==false&&(typeof u.lato==='number'||V.box.offsetHeight>540))V.lato(typeof u.lato==='number'?u.lato:0);if(ini)ini(v);if(u.aria){delete V.o.scale;V.o.scale=V.fit()*u.aria}};return V.pg(id,u)};
/* figure che chiedono prima una stima: via la domanda, si vede subito la misura */
V.misura=()=>V.stage.querySelectorAll('.ptu').forEach(e=>{[...e.parentNode.children].forEach(x=>{x.hidden=false});e.remove()});
/* nasconde pezzi di una figura (selettori CSS) prima di sistemarla */
V.via=(...sel)=>sel.forEach(q=>V.stage.querySelectorAll(q).forEach(e=>e.remove()));
/* pezzi nascosti che compaiono più tardi (un cursore, un tasto): prima di sistemare le colonne si mostrano (prima: V.svela), poi si nascondono di nuovo (init: V.rivela) */
V.svela=()=>{V._nas=[...V.stage.querySelectorAll('[hidden]')].filter(e=>!e.closest('.mis,.labtag'));V._nas.forEach(e=>{e.hidden=false})};
V.rivela=()=>{(V._nas||[]).forEach(e=>{e.hidden=true})};
/* toglie dalla vista un tasto che nel video non serve (per esempio «Next chain», che comparendo spingerebbe il testo fuori dal quadro) */
V.senza=t=>{const b=[...V.stage.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith(t));if(!b)throw new Error('tasto non trovato: '+t);(b.parentNode.children.length>1?b:b.parentNode).style.display='none'};
/* trascinamento su un disegno: V.trC(k, punti, quando, durata). k = numero dell'svg nel palco, punti in coordinate del suo viewBox */
V.trC=(k,P,w,d)=>{let giu=false,fine=false,s;const ev=(t,x,y,b)=>{const r=s.getBoundingClientRect(),v=s.viewBox.baseVal;s.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,clientX:r.left+(x-v.x)/v.width*r.width,clientY:r.top+(y-v.y)/v.height*r.height,pointerId:5,isPrimary:true,button:0,buttons:b}))};
  return V.tc(u=>{if(fine||u<=0)return;  /* V.tc chiama anche al primo fotogramma, con 0: non è ancora il momento */
    s=[...V.stage.querySelectorAll('svg')].filter(x=>!x.closest('button')&&!x.closest('.katex'))[k];const n=P.length-1,q=Math.min(n-1e-9,u*n),i=Math.floor(q),f=q-i,x=P[i][0]+(P[i+1][0]-P[i][0])*f,y=P[i][1]+(P[i+1][1]-P[i][1])*f;
    if(!giu){ev('pointerdown',P[0][0],P[0][1],1);giu=true}if(u>=1){ev('pointermove',P[n][0],P[n][1],1);ev('pointerup',P[n][0],P[n][1],0);fine=true}else ev('pointermove',x,y,1)},0,1,w,d)};
/* tocca un elemento con data-t */
V.tp=(t,w)=>V.tapC(()=>[...V.stage.querySelectorAll('[data-t]')].find(e=>e.dataset.t===String(t)),w);
const st=document.createElement('style');st.textContent=`
#V .mis,#V .labtag{display:none!important}
#V .stage.vpage .out{text-align:center}
#V .vk{display:flex;flex-direction:column;align-items:center;gap:18px;width:100%;font-family:Figtree,sans-serif}
#V .vk .hd0{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#58c4dd;font-weight:500}
#V .vk .cdx{max-width:none;width:auto;min-width:420px;font-size:19px;line-height:1.55;padding:14px 0;overflow:visible}
#V .vk .cdx .cl{padding:0 22px;transition:none}
#V .vk .nt{font-size:19px;line-height:1.45;color:#c9c9c9;text-align:center;max-width:800px;min-height:1.45em}
#V .vk .nt b,#V .vt b{color:#fff;font-weight:500}
#V .vt code,#V .nt code,#V .vc code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.9em;color:#ffe9a8}
#V .cdduo{gap:22px}
`;document.head.appendChild(st);
})();
