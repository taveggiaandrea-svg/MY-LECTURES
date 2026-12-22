/* Palco dei video di Algoritmi: si aggiunge a micro/vmicro.js (stesse scorciatoie: V.pg, V.tapC, V.sldC, V.inC, V.markC...).
   In più: disegni a sinistra e comandi a destra, passi dei lettori «passo per passo», tocchi che si vedono, un cartello per i numeri. */
(()=>{
const V=window.V,{H}=V.M;
const w2=w=>typeof w==='object'?V._b.cues[w.cue]*V._b.audio+(w.dt||0):w;
/* i disegni della figura a sinistra, uno sotto l'altro; pulsanti, cursori e riga di risultato a destra. o.su: tutto in colonna, disegni sopra */
V.lato=(o)=>()=>{o=o||{};let c=V.stage;const alto=[...c.children].filter(k=>!k.classList.contains('mis')&&!k.classList.contains('player'));if(alto.length===1&&!alto[0].matches('svg'))c=alto[0];
  const L=document.createElement('div'),R=document.createElement('div');L.className='vsin';R.className='vdes';
  [...c.children].forEach(k=>{if(k.matches('svg')||k.matches('.vsx')||(o.sin&&o.sin.some(s=>k.matches(s))))L.appendChild(k);else R.appendChild(k)});
  c.append(L,R);c.classList.add('vlat');if(o.cols)c.style.gridTemplateColumns=o.cols};
V.LATO=V.lato();
/* passo k di un lettore «passi» a partire da un momento; scorri: dal passo a al passo b in d secondi, a velocità costante */
V.passo=(k,w)=>V.onceC(w||0,()=>V.seek(k));
V.scorri=(a,b,w,d)=>{let last=null;return (u,t)=>{const t0=w2(w||0);if(t<t0&&u<1)return false;const s=u>=1?1:Math.min(1,(t-t0)/d),k=Math.round(a+(b-a)*s);if(k===last)return false;last=k;V.seek(k)}};
/* tocco visibile: un cerchio bianco che si allarga nel punto toccato, e l'elemento riceve il clic */
V.onda=(x,y)=>{const e=H('div',{class:'vonda'},V.root);e.style.left=x+'px';e.style.top=y+'px'};
V.toc=(sel,w)=>V.onceC(w||0,()=>{const e=typeof sel==='function'?sel(V):V.stage.querySelector(sel);if(!e)throw new Error('toc: non trovo '+sel);
  const r=e.getBoundingClientRect();V.onda(r.left+r.width/2,r.top+r.height/2);V.tap(()=>e)});
/* nodo o arco di un disegno: V.dt('n3') oppure V.dt('e5', 1) per il secondo svg */
V.dt=(t,k)=>()=>V.svgs()[k||0].querySelector('[data-t="'+t+'"]');
/* una fila di tocchi a intervalli regolari: L=['n1','n4',...] */
V.tocchi=(L,w,d,k)=>V.all(...L.map((t,i)=>{const f=V.toc(V.dt(t,k),0);let done=false;return (u,s)=>{if(done||s<w2(w||0)+i*d&&u<1)return false;done=true;return f(1,s)}}));
/* clic ripetuto su un pulsante: n volte, ogni d secondi */
V.batti=(match,n,w,d)=>{let i=0;return (u,t)=>{const t0=w2(w||0);let r=false;while(i<n&&(t>=t0+i*d||u>=1)){i++;V.click(match);r=true}return r}};
const st=document.createElement('style');st.textContent=`
#V .mis,#V .labtag{display:none!important}
#V .vlat{display:grid!important;grid-template-columns:2.35fr 1fr;gap:0 30px;align-items:center;justify-items:center;width:100%}
#V .vlat>.vsin{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;min-width:0}
#V .vlat>.vdes{display:flex;flex-direction:column;gap:18px;align-items:center;width:100%;min-width:0}
#V .vlat>.vsin svg{max-width:none!important;width:100%}
#V .vlat>.vdes .ctl{flex-wrap:wrap;justify-content:center}
#V .vlat>.vdes .out{font-size:1.12rem;line-height:1.55;text-align:center;min-height:7.8em;max-width:none}
#V .vlat>.vdes label.sl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 10px;width:100%}
#V .vlat>.vdes label.sl>span:first-child{flex:1 0 100%;text-align:center;max-width:none}
#V .vlat>.vdes label.sl>input{flex:0 1 150px;min-width:0}
#V .vlat>.vdes label.sl>.v{flex:0 0 auto;min-width:3.2em;text-align:left}
#V .stage.vpage>.out{font-size:1.1rem;text-wrap:balance}
#V .vttl .t,#V .vttl .s,#V .vt .big,#V .vt .mid,#V .vf .nt,#V .vcn{text-wrap:balance}
#V .vonda{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid #fff;opacity:0;pointer-events:none;animation:vonda .7s ease-out}
@keyframes vonda{0%{opacity:.95;transform:scale(.25)}70%{opacity:.6}100%{opacity:0;transform:scale(1.15)}}
`;document.head.appendChild(st);
})();
/* codice Python del palco: o.src righe separate da a capo, o.head titolo, o.size corpo; api.riga(a,i) fa comparire la riga i, api.luce(k) accende le righe k */
(()=>{
const V=window.V,{H}=V.M,esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const KW=/(#.*$)|\b(import|from|as|for|in|if|elif|else|def|return|while|True|False|None|and|or|not|is|range|print)\b/g;
V.FIG.code=function(sg,o){const w=H('div',{class:'vcode'},sg);if(o.head)H('div',{class:'hd0'},w,o.head);const b=H('div',{class:'vcb'},w);b.style.fontSize=(o.size||21)+'px';
  const L=o.src.split('\n').map(t=>H('div',{class:'vcl'},b,esc(t).replace(KW,(m,c,k)=>c?'<span class="c">'+c+'</span>':'<span class="k">'+k+'</span>')||'&nbsp;'));
  const nt=(o.notes||[]).map(h=>{const e=H('div',{class:'vcn'},w,h);e.style.opacity=0;return e});if(nt.length>1){const g=H('div',{class:'vcg'},w);nt.forEach(e=>g.appendChild(e))}
  if(o.off)L.forEach(e=>{e.style.opacity=0});
  return {riga:(a,i)=>{L[i].style.opacity=a},luce:k=>L.forEach((e,i)=>e.classList.toggle('on',[].concat(k).includes(i))),note:(a,i)=>nt.forEach((e,j)=>{if(j===i)e.style.opacity=a;else if(a>0)e.style.opacity=Math.min(+e.style.opacity,1-a)})}};
V.luce=(k,w)=>V.onceC(w||0,()=>V.api.luce(k));
const st=document.createElement('style');st.textContent=`
#V .vcode{display:flex;flex-direction:column;align-items:center;gap:22px;width:100%}
#V .vcode .hd0{font:500 14px Figtree,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#58c4dd}
#V .vcb{font-family:ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace;line-height:1.6;white-space:pre;text-align:left;background:#0b0d10;border:1px solid #2a2f35;border-radius:12px;padding:18px 26px;color:#e8e8e8}
#V .vcl{padding:0 10px;border-radius:6px;transition:background .3s}
#V .vcl.on{background:rgba(255,255,0,.17)}
#V .vcl .k{color:#58c4dd}#V .vcl .c{color:#8c8c8c}
#V .vcg{display:grid;width:100%;justify-items:center}#V .vcg>*{grid-area:1/1}
#V .vcn{font:400 19px/1.45 Figtree,sans-serif;color:#c9c9c9;text-align:center;max-width:780px}#V .vcn b{color:#fff;font-weight:500}
`;document.head.appendChild(st);
})();
/* le due scene di chiusura: l'idea da portarsi via (o.big, poi o.mid se c'è) e il gancio alla lezione dopo (n, o.next) */
window.V.chiusura=(o)=>{const V=window.V,{B,A,all}=V,l=[['kick','If one thing stays with you'],['big',o.big]].concat(o.mid?[['mid',o.mid]]:[]);
  V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:24,lines:l},beats:[B(o.say,all(...l.map((_,i)=>A('line',i,i?V.c(i-1):0,.6))))]});
  V.scene({id:'next',fig:'text',w:880,scale:1,opts:{gap:22,lines:[['kick','Next · '+o.n],['big',o.next]]},beats:[B(o.nextSay,all(A('line',0,0,.5),A('line',1,.6,.6)))]})};
/* una formula più larga del palco si rimpicciolisce da sola quanto basta */
(()=>{const V=window.V,F=V.FIG.formula;V.FIG.formula=function(sg,o){const api=F(sg,o),b=sg.querySelector('.fx'),r=document.createRange();r.selectNodeContents(b.querySelector('.katex-html')||b);
  const w=Math.max(...[...r.getClientRects()].map(q=>q.right))-Math.min(...[...r.getClientRects()].filter(q=>q.width).map(q=>q.left)),W=sg.getBoundingClientRect().width*.985;
  if(w>W){const s=parseFloat(getComputedStyle(b).fontSize)*W/w;b.style.fontSize=s.toFixed(1)+'px';console.log('formula ristretta a '+s.toFixed(1)+'px')}return api}})();
