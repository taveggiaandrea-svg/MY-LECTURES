/* Palco dei video degli esami risolti (SUBJ=esami): qui non si filma una figura della pagina, ma un foglio che si compone mentre la voce parla:
   la consegna su carta chiara, codice in cui i segnaposto diventano la soluzione, formule, tabelle che si riempiono, disegni.
   Una scena è V.doc('id', righe, battute, {opzioni}). Una riga (o blocco) è un oggetto:
     {q:'Task 3', t:'testo della consegna'}        consegna, su carta
     {code:`...`, size, w}                          codice; ogni riga può cominciare con una marca (vedi sotto)
     {tex:'...', size} {p:'testo', cls:'mid|p|kick|big|ans'}
     {svg:'...', vb:[w,h], w:pixel}                 disegno; gli elementi con data-k="nome" si comandano per nome, con data-h partono nascosti
     {tab:{k:'t', data:[[..]], head:[..], side:[..], cell:48, hid:1}}   tabella; la casella è 't:riga,colonna'
     {cols:[[blocchi],[blocchi]], tpl:'1fr 1fr'}    colonne
     {vf:[['affermazione',1,'perché'],..], fs}         vero o falso: verdetto 'v0', motivo 'w0' (V.vf li mostra insieme)
     {stack:[{k:'a',rows:[..]},{k:'b',rows:[..]}]}  gruppi sovrapposti nello stesso posto
   Con k:'nome' il blocco parte nascosto e compare con V.sh('nome', quando); con g:'nome' si vede subito ma si può comandare.
   Marche del codice: «@nome+ » riga nascosta che compare; «@nome= » riga visibile con un nome; «@nome~ vecchio ¦ nuovo» segnaposto che diventa la soluzione. */
(()=>{
const V=window.V,{K,H,C}=V.M,{ease}=V;
const when=w=>w==null?0:typeof w==='object'?V._b.cues[w.cue]*V._b.audio+(w.dt||0):w;
const L=k=>[].concat(k);
V.els=k=>{const e=V.api.el[k];if(!e)throw new Error('nome sconosciuto nella scena: '+k);return e};
const reg=(api,k,e)=>{(api.el[k]=api.el[k]||[]).push(e);return e};
const KW=/(#.*$)|("[^"]*"|'[^']*')|\b(def|return|for|in|if|elif|else|while|break|continue|import|from|as|class|is|not|None|True|False|and|or|lambda|raise|assert|pass)\b|\b(\d+(?:\.\d+)?(?:e-?\d+)?)\b/g;
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
V.py=t=>esc(t).replace(KW,(m,c,q,k,n)=>c?'<i class="pc">'+c+'</i>':q?'<i class="pq">'+q+'</i>':k?'<i class="pk">'+k+'</i>':'<i class="pn">'+n+'</i>')||' ';
function code(b,api,par){const w=H('div',{class:'xk'+(b.plain?' pl':'')},par);if(b.size)w.style.fontSize=b.size+'px';if(b.head)H('div',{class:'xkh'},w,b.head);
  b.code.replace(/^\n/,'').replace(/\n\s*$/,'').split('\n').forEach(s=>{const m=s.match(/^@([\w.]+)([+=~]) ?(.*)$/),l=H('div',{class:'xl'},w);
    if(!m){l.innerHTML=V.py(s.replace(/^ /,''));return}  /* lo spazio dopo la marca non conta: qui se ne toglie uno per restare allineati */const [,k,t,x]=m;
    if(t==='~'){const [a,n]=x.split(' ¦ ');l.classList.add('sw');const o=H('span',{class:'old'},l,V.py(a)),z=H('span',{class:'new'},l,V.py(n));z.style.opacity=0;l._sw=[o,z]}
    else{l.innerHTML=V.py(x);if(t==='+'){l.style.opacity=0;l.classList.add('add')}}
    reg(api,k,l)});return w}
function tab(o,api,par){const w=H('table',{class:'xt'},par);w.style.setProperty('--cs',(o.cell||48)+'px');if(o.cw)w.style.setProperty('--cw',o.cw+'px');if(o.fs)w.style.fontSize=o.fs+'px';
  if(o.head){const r=H('tr',null,w);if(o.side)H('th',{class:'cor'},r,o.cor||'');o.head.forEach((h,c)=>reg(api,o.k+':h'+c,H('th',null,r,h)))}
  o.data.forEach((d,i)=>{const r=H('tr',null,w);reg(api,o.k+':r'+i,r);if(o.side)reg(api,o.k+':s'+i,H('th',{class:'sd'},r,o.side[i]));
    d.forEach((v,j)=>{const c=H('td',null,r),s=H('span',null,c,v==null?'':String(v));reg(api,o.k+':'+i+','+j,c);c._s=s;if(o.hid&&!(o.on||[]).includes(i+','+j))s.style.opacity=0})});return w}
function block(b,api,par){let e;
  if(b.q!=null){e=H('div',{class:'xq'},par,'<b>'+b.q+'</b><span>'+b.t+'</span>')}
  else if(b.code!=null)e=code(b,api,par);
  else if(b.tex!=null){e=H('div',{class:'xf'},par,K('\\displaystyle '+b.tex.replace(/⟦([\w.]+)\|([^⟧]*)⟧/g,(m,k,t)=>`\\htmlClass{fk fk-${k}}{${t}}`)));if(b.size)e.style.fontSize=b.size+'px';
    e.querySelectorAll('.fk').forEach(x=>{const k=[...x.classList].find(c=>c.startsWith('fk-')).slice(3);reg(api,k,x);x.style.opacity=0})}
  else if(b.svg!=null){e=H('div',{class:'xs'},par,'<svg viewBox="0 0 '+b.vb[0]+' '+b.vb[1]+'">'+b.svg+'</svg>');if(b.w)e.style.width=b.w+'px';e.querySelectorAll('[data-k]').forEach(x=>{x.dataset.k.split(' ').forEach(k=>reg(api,k,x));if(x.dataset.h!=null)x.style.opacity=0})}
  else if(b.tab)e=tab(b.tab,api,par);
  else if(b.cols){e=H('div',{class:'xc'},par);e.style.gridTemplateColumns=b.tpl||b.cols.map(()=>'1fr').join(' ');if(b.gap)e.style.columnGap=b.gap+'px';if(b.al)e.style.alignItems=b.al;b.cols.forEach(c=>{const d=H('div',{class:'xr'},e);if(b.vgap)d.style.gap=b.vgap+'px';c.forEach(x=>block(x,api,d))})}
  else if(b.vf){e=H('div',{class:'xv'},par);if(b.fs)e.style.fontSize=b.fs+'px';b.vf.forEach(([t,ok,w],i)=>{const r=H('div',{class:'xvr'},e),g=H('b',{class:ok?'si':'no'},r,ok?'TRUE':'FALSE'),d=H('div',null,r,'<span>'+t+'</span>'),y=H('i',null,d,w||'');g.style.opacity=0;y.style.opacity=0;reg(api,'v'+i,g);reg(api,'w'+i,y)})}
  else if(b.stack){e=H('div',{class:'xx'},par);b.stack.forEach(g=>{const d=H('div',{class:'xr'},e);(g.rows||[]).forEach(x=>block(x,api,d));if(g.k){reg(api,g.k,d);d.style.opacity=0}if(g.g)reg(api,g.g,d)})}
  else if(b.rows){e=H('div',{class:'xr'},par);if(b.gap!=null)e.style.gap=b.gap+'px';b.rows.forEach(x=>block(x,api,e))}
  else e=H('div',{class:'xp '+(b.cls||'p')},par,b.p);
  if(b.css)e.style.cssText+=';'+b.css;
  if(b.k){reg(api,b.k,e);e.style.opacity=0}if(b.g)reg(api,b.g,e);return e}
V.FIG.doc=function(sg,o){const api={el:{}},w=H('div',{class:'xd'},sg);if(o.gap!=null)w.style.gap=o.gap+'px';o.rows.forEach(b=>block(b,api,w));return api};
/* il foglio è largo 900 px; se resta spazio sopra e sotto lo si stringe, così il palco lo ingrandisce (finché codice, formule e tabelle ci stanno) */
V.stringi=min=>{const b=V.box,A=parseFloat(V.main.style.height)-6,sg=V.stage,R=e=>e.getBoundingClientRect(),rg=document.createRange(),
  fuori=l=>{rg.selectNodeContents(l);const s=l._sw?Math.max(...l._sw.map(x=>(rg.selectNodeContents(x),rg.getBoundingClientRect().right))):rg.getBoundingClientRect().right;return s-(R(l).right-7)},  /* quanto la riga di codice esce dalla sua evidenziazione */
  form=e=>{const q=[...e.querySelectorAll('.katex-html .base')].map(R);if(!q.length)return 0;const p=R(e.closest('.xr,.xd'));return Math.max(p.left-Math.min(...q.map(r=>r.left)),Math.max(...q.map(r=>r.right))-p.right)},
  largo=()=>[...sg.querySelectorAll('.xt,.xc>.xr')].some(e=>e.scrollWidth>e.clientWidth+1||R(e).width>R(e.parentElement).width+1)||[...sg.querySelectorAll('.xl')].some(e=>fuori(e)>0)||[...sg.querySelectorAll('.xf')].some(e=>form(e)>0);
  b.style.transform='none';b.style.margin='0';let ok=900;for(let w=880;w>=(min||700);w-=20){b.style.width=w+'px';if(largo()||b.offsetHeight*900/w>A*.93)break;ok=w}b.style.width=ok+'px';
  sg.querySelectorAll('.xk').forEach(e=>{for(let i=0;i<12&&[...e.querySelectorAll('.xl')].some(l=>fuori(l)>0);i++)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)-.4+'px'})};
V.doc=(id,rows,beats,o)=>{o=o||{};const i0=o.init;return V.scene(Object.assign({id,fig:'doc',w:900,opts:{rows,gap:o.gap},beats},o,{init:v=>{if(!o.w)V.stringi(o.min);if(i0)i0(v)}}))};

/* ---- azioni ---- */
const setv=(e,v)=>{if(e._sw){e._sw[0].style.opacity=1-v;e._sw[1].style.opacity=v;e.classList.toggle('done',v>.5)}else if(e._s)e._s.style.opacity=v;else e.style.opacity=v};
V.sh=(k,w,d)=>V.tc(v=>L(k).forEach(x=>V.els(x).forEach(e=>setv(e,v))),0,1,w||0,d||.6);
V.hi0=(k,w,d)=>V.tc((v,s)=>{if(s>0)L(k).forEach(x=>V.els(x).forEach(e=>setv(e,v)))},1,0,w||0,d||.5);
V.dim=(k,a,w,d)=>V.tc((v,s)=>{if(s>0)L(k).forEach(x=>V.els(x).forEach(e=>{e.style.opacity=v}))},1,a,w||0,d||.5);
V.und=(k,a,w,d)=>V.tc((v,s)=>{if(s>0)L(k).forEach(x=>V.els(x).forEach(e=>{e.style.opacity=v}))},a,1,w||0,d||.5);
/* una fila di comparse a intervalli regolari */
V.fila=(ks,w,every,d)=>V.all(...ks.map((k,i)=>V.tc(v=>L(k).forEach(x=>V.els(x).forEach(e=>setv(e,v))),0,1,typeof w==='object'?{cue:w.cue,dt:(w.dt||0)+i*every}:(w||0)+i*every,d||.4)));
/* evidenzia in giallo le righe o i pezzi indicati, e spegne quelli di prima */
V.luce=(k,w)=>V.onceC(w||0,()=>{(V._lu||[]).forEach(e=>e.classList.remove('lu'));V._lu=[];L(k).forEach(x=>V.els(x).forEach(e=>{e.classList.add('lu');V._lu.push(e)}))});
/* colore di una casella o di un elemento: mk('t:2,3','g') con g verde, r rosso, o arancione, b blu, y giallo, p viola; '' per toglierlo */
V.mk=(k,c,w)=>V.onceC(w||0,()=>L(k).forEach(x=>V.els(x).forEach(e=>{e.classList.remove('mg','mr','mo','mb','my','mp','mw');if(c)e.classList.add('m'+c)})));
V.testo=(k,h,w)=>V.onceC(w||0,()=>L(k).forEach(x=>V.els(x).forEach(e=>{const t=e._s||e;t.innerHTML=h;if(e._s)e._s.style.opacity=1})));
V.att=(k,a,v,w)=>V.onceC(w||0,()=>L(k).forEach(x=>V.els(x).forEach(e=>e.setAttribute(a,v))));
/* una linea o una curva che si disegna */
V.traccia=(k,w,d)=>V.tc(v=>L(k).forEach(x=>V.els(x).forEach(e=>{if(!e._l)e._l=e.getTotalLength();e.style.opacity=v>0?1:0;e.style.strokeDasharray=v>=1?'':e._l;e.style.strokeDashoffset=v>=1?'':e._l*(1-v)})),0,1,w||0,d||1.2);
/* sposta un elemento SVG (cx,cy) lungo dei punti; oppure una funzione qualsiasi del tempo: V.moto(f, quando, durata) */
V.moto=(f,w,d,lin)=>V.tc((v,s)=>{if(s>0||w===0)f(lin?s:v,s)},0,1,w||0,d||2);

/* ---- disegni ---- */
const n1=v=>(+v).toFixed(1);
V.t=(x,y,s,o)=>{o=o||{};return '<text x="'+n1(x)+'" y="'+n1(y)+'" font-size="'+(o.s||15)+'" text-anchor="'+(o.a||'middle')+'" style="fill:'+(o.f||'#fff')+'"'+(o.w?' font-weight="'+o.w+'"':'')+(o.m?' font-family="ui-monospace,Menlo,Consolas,DejaVu Sans Mono,monospace"':'')+(o.x||'')+'>'+s+'</text>'};
V.l=(a,b,c,d,s,w,x)=>'<line x1="'+n1(a)+'" y1="'+n1(b)+'" x2="'+n1(c)+'" y2="'+n1(d)+'" stroke="'+(s||'#fff')+'" stroke-width="'+(w||1.5)+'" stroke-linecap="round"'+(x||'')+'/>';
V.cir=(x,y,r,f,x2)=>'<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+r+'" fill="'+(f||'#fff')+'"'+(x2||'')+'/>';
V.g=(k,s,h)=>'<g data-k="'+k+'"'+(h===0?'':' data-h')+'>'+s+'</g>';
/* freccia curva da un punto a un altro */
V.fr=(x1,y1,x2,y2,c,o)=>{o=o||{};const dx=x2-x1,dy=y2-y1,q=Math.hypot(dx,dy)||1,b=o.b==null?.2:o.b,mx=(x1+x2)/2-dy*b,my=(y1+y2)/2+dx*b,tx=x2-mx,ty=y2-my,tq=Math.hypot(tx,ty)||1,ux=tx/tq,uy=ty/tq,h=o.h||8;
  return '<path d="M'+n1(x1)+' '+n1(y1)+'Q'+n1(mx)+' '+n1(my)+' '+n1(x2-ux*h*.8)+' '+n1(y2-uy*h*.8)+'" fill="none" stroke="'+c+'" stroke-width="'+(o.w||2.2)+'"'+(o.x||'')+'/><path d="M'+n1(x2)+' '+n1(y2)+'L'+n1(x2-ux*h-uy*h*.55)+' '+n1(y2-uy*h+ux*h*.55)+'L'+n1(x2-ux*h+uy*h*.55)+' '+n1(y2-uy*h-ux*h*.55)+'Z" fill="'+c+'"/>'};
/* grafico cartesiano: restituisce {svg,vb,X,Y}; curves:[{k,d:[[x,y]],c,w,dash,h}], pts:[{k,x,y,c,r,h}] */
V.plot=o=>{const W=o.W||470,Hh=o.H||300,m=Object.assign({l:52,r:18,t:16,b:40},o.m||{}),X=v=>m.l+(v-o.x[0])/(o.x[1]-o.x[0])*(W-m.l-m.r),Y=v=>Hh-m.b-(v-o.y[0])/(o.y[1]-o.y[0])*(Hh-m.t-m.b),id='pc'+(V._pc=(V._pc||0)+1),f=o.fx||(v=>v);let s='<defs><clipPath id="'+id+'"><rect x="'+m.l+'" y="'+m.t+'" width="'+(W-m.l-m.r)+'" height="'+(Hh-m.t-m.b)+'"/></clipPath></defs>';
  (o.xt||[]).forEach(v=>{s+=V.l(X(v),m.t,X(v),Hh-m.b,'#23282d',1)+V.t(X(v),Hh-m.b+18,f(v),{s:14,f:'#9aa1a8'})});(o.yt||[]).forEach(v=>{s+=V.l(m.l,Y(v),W-m.r,Y(v),'#23282d',1)+V.t(m.l-8,Y(v)+4.5,(o.fy||f)(v),{s:14,f:'#9aa1a8',a:'end'})});
  s+=V.l(m.l,Hh-m.b,W-m.r,Hh-m.b,'#7d838c',1.5)+V.l(m.l,m.t,m.l,Hh-m.b,'#7d838c',1.5);if(o.xl)s+=V.t((m.l+W-m.r)/2,Hh-5,o.xl,{s:13.5,f:'#c9c9c9'});if(o.yl)s+='<text transform="translate(13 '+((m.t+Hh-m.b)/2)+') rotate(-90)" font-size="13.5" text-anchor="middle" style="fill:#c9c9c9">'+o.yl+'</text>';
  s+='<g clip-path="url(#'+id+')">';(o.curves||[]).forEach(c=>{s+='<path '+(c.k?'data-k="'+c.k+'"'+(c.h===0?'':' data-h'):'')+' d="M'+c.d.map(p=>n1(X(p[0]))+' '+n1(Y(p[1]))).join('L')+'" fill="none" stroke="'+c.c+'" stroke-width="'+(c.w||2.6)+'" stroke-linejoin="round"'+(c.dash?' stroke-dasharray="'+c.dash+'"':'')+'/>'});s+='</g>';
  (o.pts||[]).forEach(p=>{s+='<g'+(p.k?' data-k="'+p.k+'"'+(p.h===0?'':' data-h'):'')+'>'+V.cir(X(p.x),Y(p.y),p.r||5,p.c)+(p.l?V.t(X(p.x)+(p.dx||0),Y(p.y)+(p.dy==null?-12:p.dy),p.l,{s:p.s||14,f:p.c,a:p.a}):'')+'</g>'});
  return {svg:s+(o.extra?o.extra(X,Y):''),vb:[W,Hh],X,Y}};

/* ---- scene ricorrenti ---- */
V.esame=o=>V.scene({id:'title',fig:'title',noTop:true,w:880,scale:1,opts:{kick:o.kick,title:o.title,sub:o.sub},beats:[V.B(o.say,{run:V.tt(v=>V.api.set(v),0,1,0,3.2),min:5})]});
/* verdetto e motivo dell'affermazione i: prima il motivo o insieme */
V.vfs=(i,w,d)=>V.all(V.sh('v'+i,w),V.sh('w'+i,typeof w==='object'?{cue:w.cue,dt:(w.dt||0)+(d==null?.5:d)}:(w||0)+(d==null?.5:d)));
/* domanda di teoria: la consegna, poi i punti della risposta uno alla volta; o.fig: un blocco di figura a destra */
V.teoria=(id,n,t,items,beats,o)=>{o=o||{};const ans={rows:items.map((x,i)=>({p:x,cls:'ans',k:'a'+i})),gap:o.agap==null?11:o.agap};return V.doc(id,[{q:n,t},o.fig?{cols:[[ans],[o.fig]],tpl:o.tpl||'1.15fr 1fr',gap:26}:ans],beats,Object.assign({gap:20},o,{fig:'doc'}))};
const st=document.createElement('style');st.textContent=`
#V .xd,#V .xr{display:flex;flex-direction:column;align-items:center;gap:16px;width:100%;min-width:0;font-family:Figtree,sans-serif}
#V .xr{gap:13px}
#V .xc{display:grid;width:100%;column-gap:28px;align-items:center}
#V .xx{display:grid;width:100%;justify-items:center;align-items:center}#V .xx>*{grid-area:1/1}
#V .xq{display:flex;gap:14px;align-items:baseline;width:100%;box-sizing:border-box;background:#f1ece0;color:#1c1a17;border-radius:9px;padding:11px 18px 12px;font-family:'Source Serif 4',Georgia,serif;font-size:17.5px;line-height:1.42;text-align:left}
#V .xq>b{flex:none;font:600 13px/1.3 Figtree,sans-serif;letter-spacing:.04em;color:#1f6f99}
#V .xq code{white-space:nowrap;font-family:ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace;font-size:.84em;background:rgba(0,0,0,.07);border-radius:4px;padding:.05em .3em;color:#1c1a17}
#V .xk{font-family:ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace;font-size:16.5px;line-height:1.56;white-space:pre;text-align:left;background:#0b0d10;border:1px solid #2a2f35;border-radius:11px;padding:12px 10px;color:#e8e8e8;min-width:0;max-width:100%;box-sizing:border-box}
#V .xkh{font:500 12.5px/1 Figtree,sans-serif;color:#7d838c;letter-spacing:.03em;padding:1px 12px 9px}
#V .xl{padding:0 12px;border-radius:5px}
#V .xl i{font-style:normal}#V .xl .pk{color:#58c4dd}#V .xl .pc{color:#7f858c}#V .xl .pq{color:#caa3e8}#V .xl .pn{color:#ffb27a}
#V .xl.sw{display:grid}#V .xl.sw>span{grid-area:1/1;padding:0 12px;margin:0 -12px;border-radius:5px}
#V .xl .old{color:#ff9d92;background:rgba(252,98,85,.13)}#V .xl .new{background:rgba(131,193,103,.2)}#V .xl.add{background:rgba(131,193,103,.2)}
#V .xl.lu,#V .xl.sw.lu .new{background:rgba(255,255,0,.24)}
#V .fk.lu{background:rgba(255,255,0,.2);box-shadow:0 0 0 5px rgba(255,255,0,.2);border-radius:4px}
#V .xv{display:flex;flex-direction:column;gap:11px;width:100%;font-size:18px}
#V .xvr{display:grid;grid-template-columns:62px 1fr;column-gap:14px;align-items:start;text-align:left;line-height:1.36}
#V .xvr>b{font:600 12.5px/1 Figtree,sans-serif;letter-spacing:.06em;text-align:center;padding:7px 0 6px;border-radius:6px;margin-top:1px}#V .xvr>b.si{background:#23401d;color:#a9e08e}#V .xvr>b.no{background:#46201c;color:#ff9d92}
#V .xvr span{color:#fff}#V .xvr i{display:block;font-style:normal;font-size:.9em;color:#9fc7d6;margin-top:2px;text-wrap:pretty}#V .xvr sup{font-size:.68em;line-height:0;vertical-align:.5em}
#V .xf{font-size:25px;line-height:1.3;padding:3px 0;color:#fff}
#V .xs{width:100%;max-width:100%}#V .xs svg{display:block;width:100%;height:auto;font-family:Figtree,sans-serif;overflow:visible}
#V .xp{text-align:center;line-height:1.45;max-width:800px;text-wrap:balance}
#V .xp.p{font-size:18.5px;color:#c9c9c9}#V .xp.mid{font-size:22px;color:#fff;font-weight:350}#V .xp.big{font-size:30px;line-height:1.25;color:#fff;font-weight:300}
#V .xp.kick{font-size:13.5px;letter-spacing:.1em;text-transform:uppercase;color:#58c4dd;font-weight:500}
#V .xp.l{font-size:17.5px;color:#d6dade;text-align:left;width:100%;max-width:none;text-wrap:pretty}
#V .xp.ans{font-size:18.5px;line-height:1.44;color:#e6e9ec;text-align:left;width:100%;max-width:none;box-sizing:border-box;padding-left:20px;position:relative;text-wrap:pretty}
#V .xp.ans::before{content:'';position:absolute;left:2px;top:.62em;width:7px;height:7px;border-radius:50%;background:#58c4dd}
#V .xp sup,#V .xt sup{font-size:.68em;line-height:0;vertical-align:.5em}
#V .xp b{color:#fff;font-weight:600}#V .xp em{font-style:normal;color:#ffff00}
#V .xp .gr{color:#83c167}#V .xp .rd{color:#fc6255}#V .xp .bl{color:#58c4dd}#V .xp .or{color:#ff862f}#V .xp .pk{color:#dc75cd}#V .xp .pu{color:#caa3e8}#V .xp .te{color:#5cd0b3}
#V .xp code,#V .xt code{font-family:ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace;font-size:.86em;color:#ffe9a8}
#V .xt{width:auto!important;margin:0 auto;border-collapse:separate;border-spacing:4px;font-size:18px;--cs:48px;--cw:var(--cs)}
#V .xt tr,#V .xt th{border:0!important;background:none}#V .xt th,#V .xt td{vertical-align:middle;line-height:1.2}
#V .xt td{width:var(--cw);min-width:var(--cw);height:var(--cs);box-sizing:border-box;text-align:center;background:#12161a;border:1.5px solid #2c343b;border-radius:7px;color:#fff;padding:0 4px}
#V .xt th{font-weight:500;font-size:.84em;color:#8f969d;padding:0 4px;text-align:center}#V .xt th.sd{text-align:right;padding-right:10px;white-space:nowrap}
#V .xt .mg{background:#23401d;border-color:#83c167}#V .xt .mr{background:#46201c;border-color:#fc6255}#V .xt .mo{background:#4a2a10;border-color:#ff862f}#V .xt .mb{background:#153643;border-color:#58c4dd}#V .xt .my{background:#3f3f08;border-color:#ffff00}#V .xt .mp{background:#33274a;border-color:#caa3e8}
#V .xt th.my,#V .xt th.mb,#V .xt th.mo,#V .xt th.mg,#V .xt th.mr,#V .xt th.mp{background:none;border:0;color:#fff}
#V .katex .textcolor{}
`;document.head.appendChild(st);
})();
