/* Palco per i video delle lezioni: si inietta nella pagina vera del sito (stessi stili, stesso motore delle figure),
   nasconde la pagina e monta una figura alla volta in un riquadro 960×540 (filmato a 2x = 1920×1080).
   Il tempo è virtuale: ogni fotogramma avanza l'orologio di 1/30 s, così la ripresa non dipende dalla velocità della macchina. */
(()=>{
const M=window.__ML,{FIG,K,S,H,C}=M;
const V=window.V={W:960,Hh:540,M,FIG:{},scenes:[],meta:{}};
/* i disegni su cui si trascina: per ML gli svg.plot del motore; un'altra materia può indicarne altri (M.svgSel) */
V.svgs=()=>[...V.stage.querySelectorAll(M.svgSel||'svg.plot')].filter(s=>!s.closest('.katex'));

/* ---------- orologio virtuale ---------- */
let vt=0,rafQ=[],rafId=0,tid=1e6,busy=0;const timers=new Map();
V.clock={
  install(){
    performance.now=()=>vt;const D0=1.78e12;Date.now=()=>D0+vt;
    window.requestAnimationFrame=cb=>{rafQ.push([++rafId,cb]);return rafId};
    window.cancelAnimationFrame=id=>{rafQ=rafQ.filter(q=>q[0]!==id)};
    window.setTimeout=(cb,ms,...a)=>{timers.set(++tid,{at:vt+(+ms||0),cb,a});return tid};
    window.clearTimeout=id=>{timers.delete(id)};
    window.setInterval=(cb,ms,...a)=>{timers.set(++tid,{at:vt+(+ms||1),cb,a,every:Math.max(1,+ms||1)});return tid};
    window.clearInterval=id=>{timers.delete(id)};
  },
  reset(){rafQ=[];timers.clear()},
  advance(ms){const target=vt+ms;let n=0;
    for(let guard=0;guard<2000;guard++){let nx=null,nid=null;timers.forEach((t,id)=>{if(t.at<=target&&(!nx||t.at<nx.at)){nx=t;nid=id}});
      if(!nx)break;vt=Math.max(vt,nx.at);if(nx.every)nx.at+=nx.every;else timers.delete(nid);n++;
      try{typeof nx.cb==='function'&&nx.cb(...nx.a)}catch(e){console.error('timer',e)}}
    vt=target;const q=rafQ;rafQ=[];q.forEach(([id,cb])=>{n++;try{cb(vt)}catch(e){console.error('raf',e)}});return n},
  now:()=>vt
};
/* transizioni e animazioni CSS: fermate e portate avanti a mano con lo stesso orologio */
const seen=new WeakMap();
V.syncAnim=()=>{let n=0;document.getAnimations().forEach(a=>{try{
    if(!seen.has(a)){seen.set(a,vt);a.pause()}
    const t=vt-seen.get(a),end=a.effect?a.effect.getComputedTiming().endTime:0;
    if(isFinite(end)&&t>=end){a.finish()}else{a.currentTime=t;n++}}catch(e){}});return n};

/* ---------- palco ---------- */
const css=`
html,body{background:#000!important;overflow:hidden!important;margin:0!important;padding:0!important}
body>*:not(#V){display:none!important}
#V{position:fixed;left:0;top:0;width:960px;height:540px;background:#000;color:#fff;overflow:hidden;z-index:2147483647;font-family:Figtree,sans-serif;font-size:16px;line-height:1.45;color-scheme:dark;--fg:#fff;--frame:#333;--tint:#1f2a33;--tint2:#2a3944;--theme:#58c4dd;--on-theme:#000}
#V .vtop{position:absolute;left:30px;top:15px;right:30px;height:22px;font-size:13px;letter-spacing:.03em;color:#7d838c;white-space:nowrap;overflow:hidden}
#V .vtop b{color:#58c4dd;font-weight:500;margin-right:.7em}
#V .vmain{position:absolute;left:0;top:42px;width:960px;display:flex;align-items:center;justify-content:center}
#V .vbox{flex:none;transform-origin:50% 50%}
#V figure{margin:0}
#V .stage{border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important;background:transparent!important}
#V .player{display:none!important}
#V .vcap{position:absolute;left:60px;right:60px;bottom:18px;min-height:56px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:19px;line-height:1.38;color:#fff;font-weight:400}
#V .vcap em{font-style:normal;color:#ffff00}
#V .vcap b{font-weight:600}
#V .vspot{position:absolute;border:2.5px solid #ffff00;border-radius:10px;box-shadow:0 0 0 2000px rgba(0,0,0,.0);pointer-events:none}
#V .vcur{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;border:2px solid #fff;background:rgba(255,255,255,.18);pointer-events:none}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
document.documentElement.setAttribute('data-theme','dark');
const root=V.root=H('div',{id:'V'},document.body);
const top=H('div',{class:'vtop'},root),main=H('div',{class:'vmain'},root),capEl=H('div',{class:'vcap'},root);
V.top=top;V.main=main;V.capEl=capEl;

const ease=V.ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
const lerp=V.lerp=(a,b,u)=>a+(b-a)*u;

/* monta una figura: del motore (FIG) o del palco (V.FIG). o: {fig,opts,w,scale,capH,top,valign} */
V.mount=function(o){
  main.innerHTML='';capEl.innerHTML='';capEl.style.opacity=0;V.clock.reset();
  const capH=o.capH==null?0:o.capH,areaH=540-42-(capH?capH+22:14);main.style.height=areaH+'px';
  const box=H('div',{class:'vbox'},main);box.style.width=(o.w||620)+'px';
  const f=H('figure',null,box),sg=H('div',{class:'stage'},f);
  const fn=V.FIG[o.fig]||FIG[o.fig];if(!fn)throw new Error('figura sconosciuta '+o.fig);
  V.api=fn(sg,o.opts||{})||{};try{renderMath(sg)}catch(e){}
  V.stage=sg;V.box=box;V.o=o;V.fit();return V.info()};
V.fit=function(){const o=V.o,box=V.box,areaH=parseFloat(main.style.height),w=box.offsetWidth,h=box.offsetHeight;
  const s=o.scale||Math.min(900/w,(areaH-6)/h,o.maxScale||1.6);box.style.transform='scale('+s+')';
  /* il riquadro scalato occupa comunque w×h nel layout: lo si compensa con i margini */
  box.style.margin=(-(h-h*s)/2)+'px '+(-(w-w*s)/2)+'px';V.s=s;return s};
V.info=function(){const sg=V.stage;return {w:V.box.offsetWidth,h:V.box.offsetHeight,s:+V.s.toFixed(3),
  sliders:[...sg.querySelectorAll('label.sl')].map(l=>{const i=l.querySelector('input');return [l.querySelector('span').textContent.trim(),+i.min,+i.max,+i.step,+i.value]}),
  buttons:[...sg.querySelectorAll('button')].filter(b=>!b.closest('.player')).map(b=>b.textContent.trim().slice(0,40)),
  player:(()=>{const p=sg.querySelector('.player input');return p?+p.max:null})(),
  svgs:V.svgs().map(s=>s.getAttribute('viewBox')),
  drags:[...sg.querySelectorAll('.hd,[style*="touch-action: none"]')].map(e=>e.tagName+(e.getAttribute('class')?'.'+e.getAttribute('class'):'')+'@'+['cx','cy','x','y','width','height'].map(k=>e.getAttribute(k)).filter(x=>x!=null).join(',')).slice(0,12),
  text:(sg.querySelector('.res')||{}).textContent||''}};

/* ---------- comandi sulle figure ---------- */
const fire=(el,type)=>el.dispatchEvent(new Event(type,{bubbles:true}));
V.sl=function(match){const ls=[...V.stage.querySelectorAll('label.sl')];const l=typeof match==='number'?ls[match]:ls.find(x=>x.querySelector('span').textContent.includes(match));
  if(!l)throw new Error('cursore non trovato: '+match);return l.querySelector('input')};
V.setSlider=function(match,v){const i=V.sl(match),st=+i.step||1;const q=Math.round((v-+i.min)/st)*st+ +i.min;if(+i.value!==+q.toFixed(6)){i.value=q;fire(i,'input')}};
V.btn=function(match){const bs=[...V.stage.querySelectorAll('button')].filter(b=>!b.closest('.player'));
  const b=typeof match==='number'?bs[match]:bs.find(x=>x.textContent.trim()===match)||bs.find(x=>x.textContent.includes(match));if(!b)throw new Error('pulsante non trovato: '+match);return b};
V.click=function(match){V.btn(match).click()};
V.seek=function(pos){const i=V.stage.querySelector('.player input');if(!i)throw new Error('nessun player');if(Math.abs(+i.value-pos)>1e-9){i.value=pos;fire(i,'input')}};
/* trascinamento: coordinate nel viewBox dell'svg numero k */
let pid=7,down=null;
V.ptr=function(type,el,k,x,y){const svg=V.svgs()[k||0],r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;
  const cx=r.left+(x-vb.x)/vb.width*r.width,cy=r.top+(y-vb.y)/vb.height*r.height;
  el.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:pid,pointerType:'mouse',isPrimary:true,button:0,buttons:type==='pointerup'?0:1}));return [cx,cy]};
V.dragStart=function(sel,k,x,y){const el=typeof sel==='string'?V.stage.querySelector(sel):sel;down={el,k};V.ptr('pointerdown',el,k,x,y)};
V.dragMove=function(x,y){if(down)V.ptr('pointermove',down.el,down.k,x,y)};
V.dragEnd=function(x,y){if(down){V.ptr('pointerup',down.el,down.k,x,y);down=null}};
V.cap=function(html,op){if(html!=null&&capEl.dataset.h!==html){capEl.dataset.h=html;capEl.innerHTML=html;try{renderMath(capEl)}catch(e){}}capEl.style.opacity=op==null?1:op};
V.setTop=function(les,sec){top.innerHTML='<b>'+les+'</b>'+(sec||'')};
V.ready=true;
})();
