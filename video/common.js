/* Aiuti comuni ai copioni delle lezioni (dalla 2 in poi): disposizioni per le figure alte, pannelli, maniglie. */
(()=>{
const V=window.V,{H}=V.M;
/* comando di una figura del palco, a partire da un cue (V.c(i)) o da un numero di secondi */
V.A=(name,i,w,d,a,b)=>V.tc(v=>V.api[name](v,i),a==null?0:a,b==null?1:b,w||0,d||.7);
/* formule costruttive: la scena a sinistra, la formula a destra, la domanda sopra */
V.BUILDCSS=`#V .stage{display:grid!important;grid-template-columns:1.08fr 1fr;grid-template-areas:"bq bq" "bs fx";gap:8px 30px;align-items:center;justify-items:center}
#V .stage>.bq{grid-area:bq;max-width:46rem;min-height:3.2em}#V .stage>.bs{grid-area:bs;width:100%}#V .stage>.fx{grid-area:fx;font-size:1.24rem;padding:0;overflow:visible;max-width:none}`;
/* un grafico a sinistra e i comandi (pulsanti, cursori, legenda, testo) in colonna a destra */
V.SIDECSS=`#V .stage{display:grid!important;grid-template-columns:1.5fr 1fr;gap:0 30px;align-items:center}#V .vside{display:flex;flex-direction:column;gap:16px;align-items:center;min-width:0}#V .vside .res{font-size:1rem;line-height:1.55}#V .vside .ctl{flex-wrap:wrap;justify-content:center}#V .vside button{font-size:.92rem}`;
V.side=()=>{const sg=V.stage,w=H('div',{class:'vside'},null),svg=sg.querySelector(':scope>svg.plot');[...sg.children].forEach(c=>{if(c!==svg)w.appendChild(c)});sg.appendChild(w)};
/* i pannelli affiancati di una figura (.duo, .trio, .quad) */
V.panels=()=>[...V.stage.querySelector('.duo,.trio,.quad').children];
V.hidePanels=from=>()=>V.panels().forEach((e,i)=>{if(i>=(from||0))e.style.opacity=0});
V.panel=i=>()=>V.panels()[i];
/* posizione nel viewBox della maniglia i dell'svg k, e trascinamento a partire da lì */
V.hd=(k,i)=>{const e=V.stage.querySelectorAll('svg.plot')[k].querySelectorAll('.hd')[i||0];return [+e.getAttribute('cx'),+e.getAttribute('cy')]};
V.dragHd=(k,i,pts,u0,u1)=>V.dragPath(k,()=>[V.hd(k,i)].concat(pts),u0,u1);
/* scene ricorrenti */
V.build=(id,bid,beats,o)=>V.scene(Object.assign({id,fig:'build',opts:{id:bid},hide:['.res'],w:1000,css:V.BUILDCSS,init:()=>V.seek(0),beats},o||{}));
V.titleScene=(n,title,sub,say)=>V.scene({id:'title',fig:'title',noTop:true,w:880,scale:1,opts:{kick:(V.meta.subject||'Machine Learning')+' · Lesson '+n,title,sub},beats:[V.B(say,{run:V.tt(v=>V.api.set(v),0,1,0,3.2),min:5.4})]});
})();
