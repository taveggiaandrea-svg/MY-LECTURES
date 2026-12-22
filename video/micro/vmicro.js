/* Palco dei video di Microeconomia: le figure della lezione sono già nella pagina (le ha montate INIT[N] all'apertura),
   quindi una scena non ne crea una nuova ma sposta nel palco il contenuto del riquadro che contiene l'elemento o.id.
   render.py ricarica la pagina prima di ogni scena: ogni scena parte dalla figura nel suo stato iniziale. */
(()=>{
const V=window.V,{H}=V.M;
V.FIG.page=function(sg,o){
  /* o.id: id di un elemento dentro il riquadro; oppure o.k: posizione del riquadro nella lezione (0 = il primo) */
  let src;if(o.id!=null){const w=document.getElementById(o.id);if(!w)throw new Error('figura non trovata: '+o.id);src=w.closest('.stage')}
  else src=document.querySelectorAll('article.lesson:not([hidden]) .stage')[o.k];
  if(!src)throw new Error('riquadro non trovato: '+(o.id||o.k));
  /* o.whole: anche ciò che nella figura sta fuori dal riquadro nero (per esempio le tabelle), tranne la didascalia */
  const kids=o.whole?[...src.closest('figure').children].flatMap(c=>c===src?[...src.children]:c.tagName==='FIGCAPTION'?[]:[c]):[...src.children];
  kids.forEach(c=>{if(!(o.drop||[]).some(s=>c.matches(s)))sg.appendChild(c)});
  sg.classList.add('vpage');if(o.cls)sg.classList.add(o.cls);
  return {}};
/* scorciatoia: una scena con una figura della pagina */
V.pg=(id,o)=>Object.assign({fig:'page',opts:typeof id==='number'?{k:id}:{id}},o||{});
/* clic su un elemento qualsiasi della figura (selettore CSS, o funzione che restituisce l'elemento) */
V.tap=(sel,type)=>{const e=typeof sel==='function'?sel(V):V.stage.querySelector(sel);if(!e)throw new Error('elemento non trovato: '+sel);
  if(type==='pointer'){const r=e.getBoundingClientRect(),o={bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerId:9,pointerType:'mouse',isPrimary:true,button:0,buttons:1};
    e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new PointerEvent('pointerup',Object.assign(o,{buttons:0})));e.dispatchEvent(new MouseEvent('click',o))}
  else e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))};
V.tapAt=(u0,sel,type)=>V.once(u0||0,()=>V.tap(sel,type));
V.tapC=(sel,w,type)=>V.onceC(w,()=>V.tap(sel,type));
/* cursore di una figura della pagina con l'etichetta che contiene match: come V.slide ma accetta anche un selettore (#id) */
V.slEl=match=>{if(typeof match==='string'&&match[0]==='#')return V.stage.querySelector(match);return V.sl(match)};
V.setSl=(match,v)=>{const i=V.slEl(match),st=+i.step||1,q=Math.round((v-+i.min)/st)*st+ +i.min;if(+i.value!==+q.toFixed(6)){i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}))}};
V.sld=(match,a,b,u0,u1)=>V.tw(v=>V.setSl(match,v),a,b,u0,u1);
V.sldC=(match,a,b,w,d)=>V.tc(v=>V.setSl(match,v),a,b,w,d);
/* figura alta: il disegno più grande a sinistra, tutto il resto (comandi, legenda, testo) in colonna a destra */
V.sideM=()=>{let c=V.stage;while(c.children.length===1&&c.firstElementChild.tagName==='DIV')c=c.firstElementChild;
  const kids=[...c.children],area=s=>{const r=s.getBoundingClientRect();return r.width*r.height};let big=null,ba=0;
  kids.forEach(k=>{const ss=k.tagName.toLowerCase()==='svg'?[k]:[...k.querySelectorAll('svg')].filter(s=>!s.closest('.katex'));ss.forEach(s=>{const a=area(s);if(a>ba){ba=a;big=k}})});
  if(!big)throw new Error('sideM: nessun disegno');const right=document.createElement('div');right.className='vside';kids.forEach(k=>{if(k!==big)right.appendChild(k)});c.appendChild(right);c.classList.add('vsplit')};
const st=document.createElement('style');st.textContent=`
#V .vsplit{display:grid!important;grid-template-columns:1fr 1.15fr;gap:0 28px;align-items:center;justify-items:center}
#V .vsplit>.vside{display:flex;flex-direction:column;gap:14px;align-items:center;min-width:0;width:100%}
#V .vsplit>.vside .ctl{flex-wrap:wrap;justify-content:center}
#V .stage.vpage{gap:14px}
#V .stage.vpage .out{font-size:1.02rem;line-height:1.55;min-height:0}
#V .vpage .legend{font-size:.95rem}
`;document.head.appendChild(st);
})();
