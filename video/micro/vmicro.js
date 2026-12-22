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
/* figure ferme: si costruiscono a pezzi seguendo la voce. sel è un selettore CSS dentro il palco o una funzione che
   restituisce l'elemento o gli elementi; when sono secondi dall'inizio della battuta oppure un cue V.c(i) */
const whenM=w=>typeof w==='object'?V._b.cues[w.cue]*V._b.audio+(w.dt||0):w;
V.q=sel=>()=>typeof sel==='function'?[].concat(sel(V)).filter(Boolean):[...V.stage.querySelectorAll(sel)];
V.hideQ=(...sels)=>sels.forEach(s=>V.setOp(V.q(s)(),0));
V.opC=(sel,a,b,w,d)=>{let E=null;return V.tc(v=>{if(!E)E=V.q(sel)();V.setOp(E,v)},a,b,w,d||.8)};
V.inC=(sel,w,d)=>V.opC(sel,0,1,w,d);
/* barre che crescono: la larghezza finale è quella disegnata dalla figura (la init la porta a zero con V.zeroW) */
V.zeroW=sel=>V.q(sel)().forEach(e=>{e._w=+e.getAttribute('width');e.setAttribute('width',0)});
V.growC=(sel,i,w,d)=>{let E=null;return V.tc(v=>{if(!E)E=V.q(sel)()[i];E.setAttribute('width',(E._w*v).toFixed(1))},0,1,w,d||1.2)};
/* un segno giallo (anello, o riquadro con o.box) che si stringe attorno a ciascun elemento indicato per guidare lo sguardo,
   resta qualche secondo e svanisce prima della fine della battuta */
V.markC=(sel,w,o)=>{o=o||{};let M=null,last='';return (u,t)=>{
  if(u>=1){if(M&&M.length&&M[0].style.opacity!=='0'){M.forEach(c=>{c.style.opacity=0});return true}return false}
  const t0=whenM(w);if(t<t0)return false;
  if(!M){const E=V.q(sel)();if(!E.length)throw new Error('markC: elemento non trovato');
    M=E.map(e=>{const svg=e.ownerSVGElement||e,b=e.getBBox(),c=document.createElementNS('http://www.w3.org/2000/svg',o.box?'rect':'circle');
      c.setAttribute('fill','none');c.setAttribute('stroke',o.col||'#FFFF00');c.setAttribute('stroke-width',o.sw||3);c.style.pointerEvents='none';
      c._b=b;c._r=o.r||Math.max(b.width,b.height)/2+9;if(o.box)c.setAttribute('rx',6);svg.appendChild(c);return c})}
  const d=t-t0,h=Math.max(.5,Math.min(o.hold||3,V._b.dur-t0-1.1)),a=d<.45?V.ease(d/.45):d<.45+h?1:Math.max(0,1-(d-.45-h)/.45),g=1-V.ease(Math.min(1,d/.45));
  const k=a.toFixed(3)+'|'+g.toFixed(3);if(k===last)return false;last=k;
  M.forEach(c=>{const b=c._b;
    if(o.box){const p=(o.pad||4)+14*g;c.setAttribute('x',(b.x-p).toFixed(1));c.setAttribute('y',(b.y-p).toFixed(1));c.setAttribute('width',(b.width+2*p).toFixed(1));c.setAttribute('height',(b.height+2*p).toFixed(1))}
    else{c.setAttribute('cx',b.x+b.width/2);c.setAttribute('cy',b.y+b.height/2);c.setAttribute('r',(c._r*(1+.9*g)).toFixed(2))}
    c.style.opacity=a});
  return true}};
V.ringC=V.markC;
V.boxC=(sel,w,o)=>V.markC(sel,w,Object.assign({box:true},o||{}));
const st=document.createElement('style');st.textContent=`
#V .vsplit{display:grid!important;grid-template-columns:1fr 1.15fr;gap:0 28px;align-items:center;justify-items:center}
#V .vsplit>.vside{display:flex;flex-direction:column;gap:14px;align-items:center;min-width:0;width:100%}
#V .vsplit>.vside .ctl{flex-wrap:wrap;justify-content:center}
#V .stage.vpage{gap:14px}
#V .stage.vpage .out{font-size:1.02rem;line-height:1.55;min-height:0}
#V .vpage .legend{font-size:.95rem}
`;document.head.appendChild(st);
})();
