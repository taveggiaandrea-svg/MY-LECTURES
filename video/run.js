/* Regia: una lezione è una lista di scene; ogni scena monta una figura e ha delle battute (beat).
   Una battuta dura quanto la sua frase narrata più una pausa; le azioni sono funzioni di u (0..1 dentro la battuta). */
(()=>{
const V=window.V,{ease,lerp}=V,cl=u=>u<0?0:u>1?1:u;
V.lesson=function(m){V.meta=m;V.scenes=[];V._sec='';V._new=true};
V.section=function(t){V._sec=t;V._new=true};
V.scene=function(o){o.sec=o.sec==null?V._sec:o.sec;if(V._new){o.chapter=true;V._new=false}V.scenes.push(o);return o};
/* nel testo di una battuta il segno ^ marca un momento (cue): la sua posizione fra i caratteri dà l'istante dentro la frase narrata */
V.B=(text,o)=>{const sp=text.replace(/\[([^|\]]*)\|([^\]]*)\]/g,'$2'),cues=[];let n=0;for(const ch of sp){if(ch==='^')cues.push(n);else n++}
  return Object.assign({text:text.replace(/\^/g,''),cues:cues.map(c=>c/Math.max(1,n))},typeof o==='function'?{run:o}:o||{})};
V.c=(i,dt)=>({cue:i,dt:dt||0});  /* dt: secondi dopo il cue */
V.script=()=>({meta:V.meta,scenes:V.scenes.map(s=>({id:s.id,sec:s.sec,chapter:!!s.chapter,beats:s.beats.map(b=>b.text)}))});

V.start=function(i,durs){const sc=V.cur=V.scenes[i];V.setTop(V.meta.label||'Lesson '+V.meta.n,sc.sec||V.meta.title);V.top.style.opacity=sc.noTop?0:1;
  if(V._css)V._css.remove();V._css=null;
  if(sc.css){V._css=document.createElement('style');V._css.textContent=sc.css;document.head.appendChild(V._css)}
  const info=V.mount(sc);if(sc.resH)V.stage.querySelectorAll('.res').forEach(e=>e.style.setProperty('min-height',sc.resH+'em','important'));(sc.hide||[]).forEach(s=>V.stage.querySelectorAll(s).forEach(e=>e.style.display='none'));
  if(sc.init)sc.init(V);V.fit();
  let t=sc.pre==null?.6:sc.pre;sc.beats.forEach((b,k)=>{b.t0=t;b.audio=durs[k]||0;b.dur=Math.max(b.audio+(b.pad==null?.5:b.pad),b.min||0);t+=b.dur;b._on=b._done=false});
  sc.total=t+(sc.post==null?.5:sc.post);V._op=-1;V.main.style.opacity=0;V.capEl.style.opacity=0;V._capT=null;
  return {frames:Math.round(sc.total*30),total:sc.total,beats:sc.beats.map(b=>[+b.t0.toFixed(3),+b.audio.toFixed(3),+b.dur.toFixed(3)]),info:V.info()}};

V.frame=function(f){const sc=V.cur,t=f/30;let dirty=f===0;
  for(const b of sc.beats){if(t<b.t0)break;const u=(t-b.t0)/b.dur;
    if(!b._on){b._on=true;if(b.enter){b.enter(V);dirty=true}}
    if(b.run&&!b._done){V._b=b;if(b.run(Math.min(1,u),t-b.t0,V)!==false)dirty=true;if(u>=1)b._done=true}}
  const op=sc.noFade?1:ease(Math.max(0,Math.min(1,t/.45,(sc.total-t)/.3)));
  if(V._op!==op){V._op=op;V.main.style.opacity=op;dirty=true}
  /* didascalia: dissolvenza in entrata, e in uscita insieme alla scena */
  if(V._capT!=null){const a=Math.min(cl((t-V._capT)/.35),op);if(V._capA!==a){V._capA=a;V.capEl.style.opacity=a;dirty=true}}
  V._t=t;if(V.clock.advance(1000/30))dirty=true;if(V.syncAnim())dirty=true;return dirty};

/* ---------- azioni ---------- */
/* ogni azione restituisce false quando in quel fotogramma non ha cambiato nulla: così i fotogrammi fermi non vengono ripresi di nuovo */
V.all=(...fs)=>(u,t)=>{let r=false;fs.forEach(f=>{if(f&&f(u,t)!==false)r=true});return r};
V.tw=(fn,a,b,u0,u1,lin)=>{let last=-1;return (u)=>{const s=cl((u-(u0||0))/((u1==null?1:u1)-(u0||0)));if(s===last)return false;last=s;fn(lerp(a,b,lin?s:ease(s)),s)}};
/* come tw ma in secondi dall'inizio della battuta (alla fine della battuta va comunque a compimento) */
V.tt=(fn,a,b,t0,t1)=>{let last=-1;return (u,t)=>{const s=u>=1?1:cl((t-t0)/(t1-t0));if(s===last)return false;last=s;fn(lerp(a,b,ease(s)),s)}};
/* dal cue in poi, per dur secondi; when può essere un cue (V.c(i)) o dei secondi */
const when=w=>typeof w==='object'?V._b.cues[w.cue]*V._b.audio+(w.dt||0):w;
V.tc=(fn,a,b,w,dur)=>{let last=-1;return (u,t)=>{const t0=when(w),s=u>=1?1:cl((t-t0)/(dur||.7));if(s===last)return false;last=s;fn(lerp(a,b,ease(s)),s)}};
V.onceC=(w,fn)=>{let done=false;return (u,t)=>{if(!done&&(t>=when(w)||u>=1)){done=true;fn(V);return true}return false}};
V.pressC=(match,w)=>V.onceC(w,()=>V.click(match));
V.once=(u0,fn)=>{let done=false;return (u,t)=>{if(!done&&u>=u0){done=true;fn(V);return true}return false}};
V.slide=(match,a,b,u0,u1,lin)=>V.tw(v=>V.setSlider(match,v),a,b,u0,u1,lin);
V.play=(a,b,u0,u1,lin)=>V.tw(v=>V.seek(v),a,b,u0,u1,lin);
V.press=(match,u0)=>V.once(u0||0,()=>V.click(match));
/* trascinamento lungo una spezzata, in coordinate del viewBox dell'svg k; pts può essere una funzione (calcolata al primo uso) */
V.dragPath=(k,pts,u0,u1)=>{let st=0,L=null,P=null;u0=u0||0;u1=u1==null?1:u1;
  const prep=()=>{P=typeof pts==='function'?pts(V):pts;L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))};
  const at=s=>{const d=s*L[L.length-1];let i=1;while(i<L.length-1&&L[i]<d)i++;const f=(d-L[i-1])/((L[i]-L[i-1])||1);return [lerp(P[i-1][0],P[i][0],f),lerp(P[i-1][1],P[i][1],f)]};
  return u=>{if(u<u0||st===2)return false;if(!P)prep();const q=at(ease(cl((u-u0)/(u1-u0)))),svg=V.svgs()[k];
    if(st===0){st=1;V.dragStart(svg,k,q[0],q[1])}else V.dragMove(q[0],q[1]);if(u>=u1){V.dragEnd(q[0],q[1]);st=2}}};
V.capOn=(html)=>V.once(0,()=>{V.cap(html,0);V._capT=V._t;V._capA=-1});
V.capOff=()=>V.once(0,()=>{V._capT=null;V.capEl.style.opacity=0});
/* dissolvenza di elementi della figura */
V.fade=(els,a,b,u0,u1)=>{let E=null;return V.tw(v=>{if(!E)E=typeof els==='function'?els(V):els;[].concat(E).forEach(e=>{e.style.opacity=v})},a,b,u0,u1)};
V.setOp=(els,v)=>{[].concat(els).forEach(e=>{e.style.opacity=v})};
V.api1=(name,...a)=>(u,t)=>V.api[name](u,...a);
})();
