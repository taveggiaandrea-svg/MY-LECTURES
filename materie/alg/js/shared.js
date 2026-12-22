/* Algoritmi: componenti comuni alle lezioni (dopo macro.js e thumbs.js, prima di lN.js).
   Ogni lezione N tiene tutto in js/lN.js: STELLE[N], INIT[N] (figure con le missioni), LAB[N] (la sfida), MAPPA[N], QZ, EX.
   La prima parte viene da materie/cp/js/shared.js, con i testi in italiano; in fondo i grafi. */
const tela=(w,h,label,maxw)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.style.cssText='width:100%;max-width:'+(maxw||'38rem');return s};
const bene=t=>'<span class="ok">'+t+'</span>',male=t=>'<span class="bad">'+t+'</span>',cod=t=>'<code>'+t+'</code>',num=v=>'<span class="num">'+v+'</span>';
const kol=(c,t)=>'<span class="k-'+NAME[c]+'">'+t+'</span>';
const riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};
const neg=v=>String(v).replace('-','−').replace('.',','),f1=v=>neg(v.toFixed(1)),f2=v=>neg(v.toFixed(2)),f3=v=>neg(v.toFixed(3));
/* cursore: .input è il comando, .set(v) lo sposta senza chiamare on */
const cur=(label,min,max,step,val,on,show)=>{show=show||neg;const l=sld(label,min,max,step,val,on,show);l.input=l.querySelector('input');l.set=v=>{l.input.value=v;l.querySelector('.v').textContent=show(+v)};return l};
/* un pulsante per opzione, uno premuto alla volta */
const scelta=(titolo,opz,val,on)=>{const bs=opz.map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{bs.forEach((x,i)=>press(x,opz[i][0]===v));on(v)};press(b,v===val);return b});const g=group(titolo,bs);g.bs=bs;g.set=v=>bs.forEach((x,i)=>press(x,opz[i][0]===v));return g};
const pieno=t=>{const b=btn(t);b.classList.add('solid');return b};
const punto=(x,y,r,f,o)=>'<circle cx="'+(+x).toFixed(1)+'" cy="'+(+y).toFixed(1)+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';
const BBG='rgba(88,196,221,.16)',PBG='rgba(220,117,205,.24)',TBG='rgba(92,208,179,.22)',OBG='rgba(255,134,47,.2)',LBG='rgba(202,163,232,.2)',RBG='rgba(252,98,85,.22)',GBG='rgba(131,193,103,.24)',YBG='rgba(255,255,0,.16)';
/* numeri casuali con seme (mulberry32), uguali a ogni visita; rN è una normale standard */
const seme=s=>{s=s>>>0||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const rN=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
const mescola=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calmo=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* movimento che dura ms: f(u) con u da 0 a 1, ammorbidito; end() alla fine */
function moto(ms,f,end){let id=0,on=true,t0=null;const fine=()=>{on=false;f(1);if(end)end()};
  if(calmo()||ms<=0){fine();return {stop(){}}}
  const fr=t=>{if(!on)return;if(t0===null)t0=t;const u=(t-t0)/ms;if(u>=1)fine();else{f(ease(Math.max(0,u)));id=requestAnimationFrame(fr)}};id=requestAnimationFrame(fr);
  return {stop(){on=false;cancelAnimationFrame(id)}}}
/* pulsante avvia / pausa attorno a un passo ripetuto ogni ms; step restituisce false quando non c'è più niente da fare */
function corsa(label,step,ms,pausa){const b=pieno(label);let id=null;const stop=()=>{if(id!==null){clearInterval(id);id=null;b.textContent=label}};
  const tic=()=>{if(!b.isConnected||b.offsetParent===null&&!document.getElementById('V'))return stop();if(step()===false)stop()};
  b.start=()=>{if(id===null){b.textContent=pausa||'Pausa';id=setInterval(tic,ms);tic()}};b.stop=stop;b.onclick=()=>id===null?b.start():stop();b.attivo=()=>id!==null;return b}
/* algoritmo passo per passo con i controlli da video: draw(k,user) disegna il passo k di n */
function passi(host,n,draw,o){o=o||{};const P='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',Q='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" fill="currentColor"/></svg>',
    A=d=>'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+(d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const bar=el('div','player passi'),b=el('button','',P),pr=el('button','',A(-1)),nx=el('button','',A(1)),tm=el('span','tm'),sc=el('input');[b,pr,nx].forEach(x=>{x.type='button'});b.setAttribute('aria-label',UI.play);pr.setAttribute('aria-label','Passo precedente');nx.setAttribute('aria-label','Passo successivo');
  sc.type='range';sc.min=0;sc.max=n;sc.step=1;sc.value=0;sc.setAttribute('aria-label',UI.seek);bar.append(b,pr,nx,tm,sc);host.append(bar);let k=0,id=null;
  const show=u=>{sc.value=k;tm.textContent=k+' / '+n;pr.disabled=k<=0;nx.disabled=k>=n;draw(k,u)},stop=()=>{if(id!==null){clearInterval(id);id=null}b.innerHTML=P;b.setAttribute('aria-label',UI.play)};
  const go=(v,u)=>{k=clamp(Math.round(v),0,n);show(u)};b.onclick=()=>{if(id!==null)return stop();if(k>=n)go(0,true);b.innerHTML=Q;b.setAttribute('aria-label',UI.pause);id=setInterval(()=>{if(k>=n||!bar.isConnected)return stop();go(k+1,true);if(k>=n)stop()},o.ms||850)};
  pr.onclick=()=>{stop();go(k-1,true)};nx.onclick=()=>{stop();go(k+1,true)};sc.addEventListener('input',()=>{stop();go(+sc.value,true)});
  const api={bar,go,stop,get k(){return k},get n(){return n},reset(m){stop();n=m===undefined?n:m;sc.max=n;k=0;show(false)}};show(false);return api}
/* ---- frecce e nodi: le punte sono disegnate a mano, così ogni freccia ha il suo colore ---- */
/* freccia da (x1,y1) a (x2,y2). o: c colore, w spessore, k curvatura, r1 r2 distacco alle estremità, dash, op, h punta, t etichetta, tc ts colore e corpo, tp posizione lungo la freccia, td distanza, head false = linea senza punta */
function freccia(x1,y1,x2,y2,o){o=o||{};const c=o.c||'#777',w=o.w||2,k=o.k||0,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=dy/L,ny=-dx/L,mx=(x1+x2)/2+nx*k*L,my=(y1+y2)/2+ny*k*L;
  const a1=Math.atan2(my-y1,mx-x1),a2=Math.atan2(y2-my,x2-mx),h=o.head===false?0:(o.h||8+w),sx=x1+Math.cos(a1)*(o.r1||0),sy=y1+Math.sin(a1)*(o.r1||0),ex=x2-Math.cos(a2)*(o.r2||0),ey=y2-Math.sin(a2)*(o.r2||0),bx=ex-Math.cos(a2)*h*.8,by=ey-Math.sin(a2)*h*.8,F=v=>v.toFixed(1);
  let s='<path d="M'+F(sx)+' '+F(sy)+(k?'Q'+F(mx)+' '+F(my)+' ':'L')+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+(o.cap?' stroke-linecap="round"':'')+'/>';
  if(h){const p=(d,q)=>F(ex-Math.cos(a2)*d+Math.cos(a2+Math.PI/2)*q)+' '+F(ey-Math.sin(a2)*d+Math.sin(a2+Math.PI/2)*q);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+p(h,h*.46)+'L'+p(h*.72,0)+'L'+p(h,-h*.46)+'Z" fill="'+c+'"/>'}
  if(o.t!==undefined&&o.t!==''){const t=o.tp===undefined?.5:o.tp,q=1-t,px=q*q*sx+2*q*t*mx+t*t*ex,py=q*q*sy+2*q*t*my+t*t*ey,d=o.td===undefined?12:o.td;s+=lbl(F(px+nx*d),F(py+ny*d+(o.ts||14)*.35),o.t,o.tc||YEL,{s:o.ts||14,w:600})}
  return o.op!==undefined?'<g opacity="'+o.op+'">'+s+'</g>':s}
/* cappio su un nodo, verso la direzione ang (gradi) */
function anello(x,y,r,ang,o){o=o||{};const a=ang*Math.PI/180,q=o.q||r*1.15,cx=x+Math.cos(a)*(r+q*.62),cy=y+Math.sin(a)*(r+q*.62),b=Math.PI+a,g=.62,F=v=>v.toFixed(1),c=o.c||'#777',w=o.w||2,s0=b+g,s1=b-g+2*Math.PI-.16;
  const p=t=>[cx+q*Math.cos(t),cy+q*Math.sin(t)],[ax,ay]=p(s0),[bx,by]=p(s1),t2=s1+Math.PI/2+.22,h=8+w;let s='<path d="M'+F(ax)+' '+F(ay)+'A'+F(q)+' '+F(q)+' 0 1 1 '+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  const [ex,ey]=p(b-g+2*Math.PI),z=(d,k)=>F(ex-Math.cos(t2)*d+Math.cos(t2+Math.PI/2)*k)+' '+F(ey-Math.sin(t2)*d+Math.sin(t2+Math.PI/2)*k);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+z(h,h*.46)+'L'+z(h*.72,0)+'L'+z(h,-h*.46)+'Z" fill="'+c+'"/>';
  if(o.t!==undefined)s+=lbl(F(x+Math.cos(a)*(r+q*1.62+(o.td||12))),F(y+Math.sin(a)*(r+q*1.62+(o.td||12))+5),o.t,o.tc||YEL,{s:o.ts||14,w:600});return s}
/* nodo: cerchio con il nome. o: r, f riempimento, c bordo, w spessore, tc colore del testo, s corpo, t data-t */
const nodo=(x,y,name,o)=>{o=o||{};const r=o.r||18;return '<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+'"':'')+(o.op!==undefined?' opacity="'+o.op+'"':'')+'>'+(o.t!==undefined?punto(x,y,r+7,'transparent'):'')+(o.f&&o.f[0]!=='#'?punto(x,y,r,'#0b1013'):'')+punto(x,y,r,o.f||'#111',' stroke="'+(o.c||'#bbb')+'" stroke-width="'+(o.w||2)+'"')+(name===''?'':tx((+x).toFixed(1),(+y+(o.s||16)*.36).toFixed(1),name,{s:o.s||16,f:o.tc||'#fff',w:600}))+'</g>'};
/* ---- tabelle di numeri ---- o: cw ch, s corpo, fmt(v,i,j), fill fc st sw wt funzioni di (i,j), rows cols etichette, lc colore, t prefisso di data-t, title */
function tab(x,y,A,o){o=o||{};const cw=o.cw||44,ch=o.ch||32,fs=o.s||15,q=(f,i,j,d)=>{const v=f?f(i,j):undefined;return v===undefined||v===null||v===false?d:v};let s='';
  if(o.title)s+=(o.tm?mono:tx)(x+A[0].length*cw/2,y-(o.cols?28:10),o.title,{s:15,f:o.tcol||'#fff',a:'middle',w:600});
  if(o.cols)o.cols.forEach((c,j)=>{s+=tx(x+j*cw+cw/2,y-8,c,{s:13.5,f:q(o.cc,j,0,o.lc||GRAY)})});if(o.rows)o.rows.forEach((c,i)=>{s+=tx(x-9,y+i*ch+ch/2+5,c,{s:13.5,f:q(o.rc,i,0,o.lc||GRAY),a:'end'})});
  const late=[];A.forEach((R,i)=>R.forEach((v,j)=>{const X=x+j*cw,Y=y+i*ch,w=q(o.sw,i,j,1),t=o.fmt?o.fmt(v,i,j):v;const g='<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+','+i+','+j+'"':'')+(o.cls?' class="'+o.cls(i,j)+'"':'')+'>'+rect(X,Y,cw,ch,q(o.fill,i,j,'#0d0d0d'),q(o.st,i,j,'#4a4a4a'),' stroke-width="'+w+'"'+(o.rx?' rx="'+o.rx+'"':''))+(t===''||t===null||t===undefined?'':tx(X+cw/2,(Y+ch/2+fs*.36).toFixed(1),t,{s:fs,f:q(o.fc,i,j,'#fff'),w:q(o.wt,i,j,0)}))+'</g>';if(w>1)late.push(g);else s+=g}));
  return s+late.join('')}
/* ---- assi per una funzione di una variabile ---- */
let assiId=0;
function assi(o){const W=o.W,H=o.H,l=o.l===undefined?48:o.l,r=o.r===undefined?16:o.r,t=o.t===undefined?14:o.t,b=o.b===undefined?42:o.b,[a,c]=o.x,[d,e]=o.y,id='ax'+(++assiId),F=v=>v.toFixed(1);
  const X=v=>l+(v-a)/(c-a)*(W-l-r),Y=v=>H-b-(v-d)/(e-d)*(H-t-b),IX=p=>a+(p-l)/(W-l-r)*(c-a),IY=p=>d+(H-b-p)/(H-t-b)*(e-d);
  return {W,H,X,Y,IX,IY,x:o.x,y:o.y,id,clip:s=>'<g clip-path="url(#'+id+')">'+s+'</g>',
    base:(tx_,ty,lx,ly,g)=>{let s='<defs><clipPath id="'+id+'"><rect x="'+l+'" y="'+t+'" width="'+(W-l-r)+'" height="'+(H-t-b)+'"/></clipPath></defs>';
      ty.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];if(g!==false)s+=line(l,F(Y(p)),W-r,F(Y(p)),'#1f1f1f',1);s+=tx(l-8,F(Y(p)+4.6),n,{s:13,f:GRAY,a:'end'})});tx_.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];s+=tx(F(X(p)),H-b+19,n,{s:13,f:GRAY})});
      s+='<path d="M'+l+' '+t+'V'+(H-b)+'H'+(W-r)+'" fill="none" stroke="#fff" stroke-width="1.4"/>';if(lx)s+=tx((l+W-r)/2,H-4,lx,{s:13.5,f:GRAY});if(ly)s+=tx(14,(t+H-b)/2,ly,{s:13.5,f:GRAY,x:' transform="rotate(-90 14 '+(t+H-b)/2+')"'});return s},
    curva:(f,col_,w,ex,n,u,v)=>{const A=u===undefined?a:u,B=v===undefined?c:v,N=n||160;let p='';for(let i=0;i<=N;i++){const x=A+(B-A)*i/N,y=f(x);if(!isFinite(y))continue;p+=(p?'L':'M')+F(X(x))+' '+F(clamp(Y(y),-2e3,4e3))}return '<path d="'+p+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'"'+(ex||'')+'/>'},
    poli:(P,col_,w,ex)=>P.length?'<path d="'+P.map((q,i)=>(i?'L':'M')+F(X(q[0]))+' '+F(clamp(Y(q[1]),-2e3,4e3))).join('')+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'" stroke-linejoin="round"'+(ex||'')+'/>':''}}
/* ---- codice Python che si accende riga per riga ---- */
const PYT=/(#.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(import|from|as|for|in|if|elif|else|def|class|return|while|break|continue|True|False|None|and|or|not|is|lambda|print|raise|assert)\b/gm;
const pyHL=s=>{let o='',k=0;s.replace(PYT,(m,c,q,w,i)=>{o+=esc(s.slice(k,i))+(c?'<span class="cdc">'+esc(c)+'</span>':q?'<span class="cdq">'+esc(q)+'</span>':'<span class="kw">'+w+'</span>');k=i+m.length;return m});return o+esc(s.slice(k))};
function codice(host,src,o){o=o||{};const d=el('div','cdx'+(o.cls?' '+o.cls:'')),L=src.replace(/\n$/,'').split('\n').map(t=>{const r=el('div','cl',pyHL(t)||' ');d.append(r);return r});if(host)host.append(d);
  return {el:d,L,hl(k,cls){const K=k===undefined||k===null?[]:[].concat(k);L.forEach((r,i)=>{r.className='cl'+(K.includes(i)?' on'+(cls?' '+cls:''):'')})}}}
/* valori delle variabili accanto al codice */
const spia=host=>{const d=el('div','cdv');if(host)host.append(d);return {el:d,set:P=>{d.innerHTML=P.map(([k,v,c])=>'<span><code>'+k+'</code> = <b'+(c?' style="color:'+c+'"':'')+'>'+v+'</b></span>').join('')}}};
/* due colonne che diventano una sul telefono */
const affianca=(host,...k)=>{const d=el('div','cdduo');k.forEach(x=>{const c=el('div');[].concat(x).forEach(y=>c.append(y));d.append(c)});host.append(d);return d};
/* la sfida che chiude la lezione: obiettivo, stella, coriandoli. Restituisce la funzione da chiamare alla vittoria */
function sfida(host,id,goal){const t=el('div','labtag','Sfida · '+goal),s=el('b','sfok');t.append(s);host.append(t);const key='sfida|alg|'+id;try{if(localStorage.getItem(key)==='1')s.textContent='★'}catch(e){}
  return ()=>{if(s.textContent){coriandoli(host);return}s.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}festaStella(host)}}
/* gioco di domande con due o più risposte: J=[[domanda,indice della risposta,perché]], B=[etichette] */
function smista(h,J,B,o){o=o||{};let i=0,g=0,fb='';const q=el('p','ptq'),u=out(),pal=el('div','ctl'),again=btn('Rigioca'),b=B.map((t,k)=>{const z=btn(t,true);z.onclick=()=>{const ok=J[i][1]===k;if(ok)g++;fb='<b>'+(ok?bene('Giusto'):male('No'))+'.</b> '+J[i][2];i++;draw(true)};return z});again.onclick=()=>{i=g=0;fb='';draw()};pal.setAttribute('aria-hidden','true');
  h.append(el('div','pick',o.pick||''),q,riga(...b),riga(again),pal,u);const draw=user=>{const fin=i>=J.length;q.innerHTML=fin?'Giro finito: '+g+' su '+J.length+'.':(i+1)+' di '+J.length+': '+J[i][0];renderMath(q);b.forEach(x=>{x.hidden=fin});again.parentNode.hidden=!fin;pal.innerHTML=J.map((_,k)=>'<i style="width:.8rem;height:.8rem;border-radius:50%;background:'+(k<i?BLUE:'#333')+'"></i>').join('');u.innerHTML=fb||(o.hint||'');renderMath(u);if(user&&o.on)o.on(fin&&g===J.length,g)};draw();return {draw}}
/* colore fra due colori esadecimali */
const sfuma=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(t,0,1)).toString(16).padStart(2,'0')).join('')};
/* ---- grafi non orientati ---- G={P:[[x,y]..],E:[[a,b,peso]..],N:[nomi] (se manca, 1, 2, 3...)}
   o: r raggio, s corpo, e(i)->{c,w,dash,op,t,tc,k}, n(i)->{f,c,w,tc,r,op,nome}, te tn = archi o nodi toccabili (data-t 'e3', 'n5'), peso = scrive i pesi, base = colore degli archi */
function rete(G,o){o=o||{};const r=o.r||16,n=G.P.length;let a='',b='',t='';const cnt={},seen={};G.E.forEach(e=>{const k=Math.min(e[0],e[1])+'_'+Math.max(e[0],e[1]);cnt[k]=(cnt[k]||0)+1});
  G.E.forEach((e,i)=>{const h=o.e?o.e(i):null;if(h===false)return;const g=h||{},[x1,y1]=G.P[e[0]],[x2,y2]=G.P[e[1]],q=Math.min(e[0],e[1])+'_'+Math.max(e[0],e[1]),m=cnt[q],z=seen[q]=(seen[q]||0)+1;let k=g.k!==undefined?g.k:e[3]||0;if(m>1)k=(z-(m+1)/2)*Math.min(.32,1.1/m)*(e[0]<e[1]?1:-1);
    const lab=g.t!==undefined?g.t:o.peso?fe(e[2],2):undefined;
    const L=freccia(x1,y1,x2,y2,{c:g.c||o.base||'#5b676d',w:g.w||2.2,head:false,k,dash:g.dash,op:g.op,cap:true,t:lab===undefined?undefined:lab,tc:g.tc||(g.c||YEL),ts:o.ts||14.5,td:o.td===undefined?0:o.td});if(g.top)b+=L;else a+=L;
    if(o.te&&g.tap!==false){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,mx=(x1+x2)/2+dy/l*k*l,my=(y1+y2)/2-dx/l*k*l;t+='<path class="tocca" data-t="e'+i+'" d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'" fill="none" stroke="#000" stroke-opacity="0" stroke-width="'+(o.tw||20)+'"/>'}});
  let v='';G.P.forEach((p,i)=>{const g=o.n?o.n(i)||{}:{};if(g===false||g.via)return;v+=nodo(p[0],p[1],g.nome!==undefined?g.nome:o.muto?'':G.N?G.N[i]:i+1,{r:g.r||r,s:o.s||(r>14?15:r*.95),f:g.f||'#10181c',c:g.c||'#cfd8dc',w:g.w||2,tc:g.tc,op:g.op,t:o.tn?'n'+i:undefined})});
  return a+b+t+v}
/* tocco su un grafo: fn(nodo), fa(arco) */
const toccaG=(svg,fn,fa)=>toccabile(svg,k=>k[0]==='n'?fn&&fn(+k.slice(1)):k[0]==='e'?fa&&fa(+k.slice(1)):0);
const gradi=(n,E)=>{const d=Array(n).fill(0);E.forEach(e=>{d[e[0]]++;d[e[1]]++});return d};
/* componenti connesse: c[i] = etichetta del vertice i, k = quante sono, s = grandezze in ordine decrescente */
const comp=(n,E)=>{const p=Array.from({length:n},(_,i)=>i),f=x=>{while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x};E.forEach(e=>{const a=f(e[0]),b=f(e[1]);if(a!==b)p[a]=b});const m=new Map(),c=p.map((_,i)=>{const q=f(i);if(!m.has(q))m.set(q,m.size);return m.get(q)}),z=Array(m.size).fill(0);c.forEach(x=>z[x]++);return {c,k:m.size,s:z.slice().sort((a,b)=>b-a)}};
const viciniDi=(n,E)=>{const V=Array.from({length:n},()=>[]);E.forEach(([a,b])=>{V[a].push(b);V[b].push(a)});return V};
/* distanze in archi da s (visita in ampiezza); -1 se non raggiungibile */
const ampiezza=(V,s)=>{const d=Array(V.length).fill(-1);d[s]=0;const Q=[s];for(let i=0;i<Q.length;i++)V[Q[i]].forEach(w=>{if(d[w]<0){d[w]=d[Q[i]]+1;Q.push(w)}});return d};
const cerchio=(n,cx,cy,R,a0)=>Array.from({length:n},(_,i)=>{const a=(a0===undefined?-Math.PI/2:a0)+2*Math.PI*i/n;return [cx+R*Math.cos(a),cy+R*Math.sin(a)]});
const TINTE=[BLUE,PINK,GRN,ORG,PUR,TEAL,YEL,RED,'#9fb4ff','#ffb3c7','#c9c98a','#7fd6ea'];
/* barre orizzontali con etichetta e valore: B=[[testo,valore,colore,scritta]] */
const barre=(x,y,w,B,mx,o)=>{o=o||{};const h=o.h||26,g=o.g||12,l=o.l||150;return B.map(([t,v,c,z],i)=>{const Y=y+i*(h+g),W=Math.max(1.5,Math.min(1,v/mx)*w);return tx(x+l-10,Y+h/2+5,t,{s:o.s||14,a:'end',f:'#ddd'})+rect(x+l,Y,W.toFixed(1),h,c,null,' rx="4" fill-opacity=".85"')+tx((x+l+W+8).toFixed(1),Y+h/2+5,z===undefined?neg(v):z,{s:o.s||14,a:'start',f:'#fff',w:600})}).join('')};
/* fattoriale, coefficiente binomiale, distribuzione binomiale */
const binom=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const lgam=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s};
const pbin=(n,p,k)=>p<=0?+(k===0):p>=1?+(k===n):Math.exp(lgam(n)-lgam(k)-lgam(n-k)+k*Math.log(p)+(n-k)*Math.log(1-p));
const apice=v=>String(v).split('').map(c=>c==='-'||c==='−'?'⁻':c==='n'?'ⁿ':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join(''),pedice=v=>String(v).split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[+c]).join('');
