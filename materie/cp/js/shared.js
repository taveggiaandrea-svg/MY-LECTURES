/* Computer Programming: components shared by lessons 7 to 24 (loaded after macro.js and thumbs.js, before labs.js, vivo.js and lN.js).
   Each lesson N keeps everything it needs in js/lN.js: STELLE[N], INIT[N] (figures with their missions), LAB[N] (the challenge), QZ, EX. */
const tela=(w,h,label,maxw)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.style.cssText='width:100%;max-width:'+(maxw||'38rem');return s};
const bene=t=>'<span class="ok">'+t+'</span>',male=t=>'<span class="bad">'+t+'</span>',cod=t=>'<code>'+t+'</code>',num=v=>'<span class="num">'+v+'</span>';
const kol=(c,t)=>'<span class="k-'+NAME[c]+'">'+t+'</span>';
const riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};
const neg=v=>String(v).replace('-','−'),f1=v=>neg(v.toFixed(1)),f2=v=>neg(v.toFixed(2)),f3=v=>neg(v.toFixed(3));
/* slider: .input is the control, .set(v) moves it without calling on */
const cur=(label,min,max,step,val,on,show)=>{show=show||neg;const l=sld(label,min,max,step,val,on,show);l.input=l.querySelector('input');l.set=v=>{l.input.value=v;l.querySelector('.v').textContent=show(+v)};return l};
/* one button per option, one pressed at a time */
const scelta=(titolo,opz,val,on)=>{const bs=opz.map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{bs.forEach((x,i)=>press(x,opz[i][0]===v));on(v)};press(b,v===val);return b});const g=group(titolo,bs);g.bs=bs;g.set=v=>bs.forEach((x,i)=>press(x,opz[i][0]===v));return g};
const pieno=t=>{const b=btn(t);b.classList.add('solid');return b};
const punto=(x,y,r,f,o)=>'<circle cx="'+(+x).toFixed(1)+'" cy="'+(+y).toFixed(1)+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';
const BBG='rgba(88,196,221,.16)',PBG='rgba(220,117,205,.24)',TBG='rgba(92,208,179,.22)',OBG='rgba(255,134,47,.2)',LBG='rgba(202,163,232,.2)',RBG='rgba(252,98,85,.22)',GBG='rgba(131,193,103,.24)',YBG='rgba(255,255,0,.16)';
/* seeded random numbers (mulberry32), the same on every visit; rN is a standard normal drawn from it */
const seme=s=>{s=s>>>0||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const rN=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
const mescola=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calmo=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* a movement that lasts ms: f(u) with u from 0 to 1, smoothed; end() at the end */
function moto(ms,f,end){let id=0,on=true,t0=null;const fine=()=>{on=false;f(1);if(end)end()};
  if(calmo()||ms<=0){fine();return {stop(){}}}
  const fr=t=>{if(!on)return;if(t0===null)t0=t;const u=(t-t0)/ms;if(u>=1)fine();else{f(ease(Math.max(0,u)));id=requestAnimationFrame(fr)}};id=requestAnimationFrame(fr);
  return {stop(){on=false;cancelAnimationFrame(id)}}}
/* run / pause button around a step repeated every ms; step returns false when there is nothing left to do */
function corsa(label,step,ms,pausa){const b=pieno(label);let id=null;const stop=()=>{if(id!==null){clearInterval(id);id=null;b.textContent=label}};
  const tic=()=>{if(!b.isConnected||b.offsetParent===null&&!document.getElementById('V'))return stop();if(step()===false)stop()};
  b.start=()=>{if(id===null){b.textContent=pausa||'Pause';id=setInterval(tic,ms);tic()}};b.stop=stop;b.onclick=()=>id===null?b.start():stop();b.attivo=()=>id!==null;return b}
/* algorithm shown step by step, with video controls: play, bar, previous and next. draw(k,user) draws step k of n */
function passi(host,n,draw,o){o=o||{};const P='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',Q='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" fill="currentColor"/></svg>',
    A=d=>'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+(d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const bar=el('div','player passi'),b=el('button','',P),pr=el('button','',A(-1)),nx=el('button','',A(1)),tm=el('span','tm'),sc=el('input');[b,pr,nx].forEach(x=>{x.type='button'});b.setAttribute('aria-label',UI.play);pr.setAttribute('aria-label','Previous step');nx.setAttribute('aria-label','Next step');
  sc.type='range';sc.min=0;sc.max=n;sc.step=1;sc.value=0;sc.setAttribute('aria-label',UI.seek);bar.append(b,pr,nx,tm,sc);host.append(bar);let k=0,id=null;
  const show=u=>{sc.value=k;tm.textContent=k+' / '+n;pr.disabled=k<=0;nx.disabled=k>=n;draw(k,u)},stop=()=>{if(id!==null){clearInterval(id);id=null}b.innerHTML=P;b.setAttribute('aria-label',UI.play)};
  const go=(v,u)=>{k=clamp(Math.round(v),0,n);show(u)};b.onclick=()=>{if(id!==null)return stop();if(k>=n)go(0,true);b.innerHTML=Q;b.setAttribute('aria-label',UI.pause);id=setInterval(()=>{if(k>=n||!bar.isConnected)return stop();go(k+1,true);if(k>=n)stop()},o.ms||850)};
  pr.onclick=()=>{stop();go(k-1,true)};nx.onclick=()=>{stop();go(k+1,true)};sc.addEventListener('input',()=>{stop();go(+sc.value,true)});
  const api={bar,go,stop,get k(){return k},get n(){return n},reset(m){stop();n=m===undefined?n:m;sc.max=n;k=0;show(false)}};show(false);return api}
/* ---- arrows and graphs: the heads are drawn by hand, so each arrow has its own colour ---- */
/* arrow from (x1,y1) to (x2,y2). o: c colour, w width, k curvature, r1 r2 gap at the ends, dash, op, h head size, t label, tc tf ts label colour/font size, tp label position along the arrow, td label distance, head false = plain line */
function freccia(x1,y1,x2,y2,o){o=o||{};const c=o.c||'#777',w=o.w||2,k=o.k||0,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=dy/L,ny=-dx/L,mx=(x1+x2)/2+nx*k*L,my=(y1+y2)/2+ny*k*L;
  const a1=Math.atan2(my-y1,mx-x1),a2=Math.atan2(y2-my,x2-mx),h=o.head===false?0:(o.h||8+w),sx=x1+Math.cos(a1)*(o.r1||0),sy=y1+Math.sin(a1)*(o.r1||0),ex=x2-Math.cos(a2)*(o.r2||0),ey=y2-Math.sin(a2)*(o.r2||0),bx=ex-Math.cos(a2)*h*.8,by=ey-Math.sin(a2)*h*.8,F=v=>v.toFixed(1);
  let s='<path d="M'+F(sx)+' '+F(sy)+(k?'Q'+F(mx)+' '+F(my)+' ':'L')+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+(o.cap?' stroke-linecap="round"':'')+'/>';
  if(h){const p=(d,q)=>F(ex-Math.cos(a2)*d+Math.cos(a2+Math.PI/2)*q)+' '+F(ey-Math.sin(a2)*d+Math.sin(a2+Math.PI/2)*q);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+p(h,h*.46)+'L'+p(h*.72,0)+'L'+p(h,-h*.46)+'Z" fill="'+c+'"/>'}
  if(o.t!==undefined&&o.t!==''){const t=o.tp===undefined?.5:o.tp,q=1-t,px=q*q*sx+2*q*t*mx+t*t*ex,py=q*q*sy+2*q*t*my+t*t*ey,d=o.td===undefined?12:o.td;s+=lbl(F(px+nx*d),F(py+ny*d+(o.ts||14)*.35),o.t,o.tc||YEL,{s:o.ts||14,w:600})}
  return o.op!==undefined?'<g opacity="'+o.op+'">'+s+'</g>':s}
/* loop on a node, leaving in direction ang (degrees) */
function anello(x,y,r,ang,o){o=o||{};const a=ang*Math.PI/180,q=o.q||r*1.15,cx=x+Math.cos(a)*(r+q*.62),cy=y+Math.sin(a)*(r+q*.62),b=Math.PI+a,g=.62,F=v=>v.toFixed(1),c=o.c||'#777',w=o.w||2,s0=b+g,s1=b-g+2*Math.PI-.16;
  const p=t=>[cx+q*Math.cos(t),cy+q*Math.sin(t)],[ax,ay]=p(s0),[bx,by]=p(s1),t2=s1+Math.PI/2+.22,h=8+w;let s='<path d="M'+F(ax)+' '+F(ay)+'A'+F(q)+' '+F(q)+' 0 1 1 '+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  const [ex,ey]=p(b-g+2*Math.PI),z=(d,k)=>F(ex-Math.cos(t2)*d+Math.cos(t2+Math.PI/2)*k)+' '+F(ey-Math.sin(t2)*d+Math.sin(t2+Math.PI/2)*k);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+z(h,h*.46)+'L'+z(h*.72,0)+'L'+z(h,-h*.46)+'Z" fill="'+c+'"/>';
  if(o.t!==undefined)s+=lbl(F(x+Math.cos(a)*(r+q*1.62+(o.td||12))),F(y+Math.sin(a)*(r+q*1.62+(o.td||12))+5),o.t,o.tc||YEL,{s:o.ts||14,w:600});return s}
/* a node: circle with its name, an optional second line below. o: r, f fill, c stroke, w stroke width, tc text colour, s font size, t data-t */
const nodo=(x,y,name,o)=>{o=o||{};const r=o.r||18;return '<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+'"':'')+(o.op!==undefined?' opacity="'+o.op+'"':'')+'>'+(o.t!==undefined?punto(x,y,r+7,'transparent'):'')+(o.f&&o.f[0]!=='#'?punto(x,y,r,'#0b1013'):'')+punto(x,y,r,o.f||'#111',' stroke="'+(o.c||'#bbb')+'" stroke-width="'+(o.w||2)+'"')+(name===''?'':tx((+x).toFixed(1),(+y+(o.s||16)*.36).toFixed(1),name,{s:o.s||16,f:o.tc||'#fff',w:600}))+'</g>'};
/* ---- tables of numbers ---- o: cw ch, s font size, fmt(v,i,j), fill fc st sw wt as functions of (i,j), rows cols labels, lc label colour, t prefix for data-t, title */
function tab(x,y,A,o){o=o||{};const cw=o.cw||44,ch=o.ch||32,fs=o.s||15,q=(f,i,j,d)=>{const v=f?f(i,j):undefined;return v===undefined||v===null||v===false?d:v};let s='';
  if(o.title)s+=(o.tm?mono:tx)(x+A[0].length*cw/2,y-(o.cols?28:10),o.title,{s:15,f:o.tcol||'#fff',a:'middle',w:600});
  if(o.cols)o.cols.forEach((c,j)=>{s+=tx(x+j*cw+cw/2,y-8,c,{s:13.5,f:q(o.cc,j,0,o.lc||GRAY)})});if(o.rows)o.rows.forEach((c,i)=>{s+=tx(x-9,y+i*ch+ch/2+5,c,{s:13.5,f:q(o.rc,i,0,o.lc||GRAY),a:'end'})});
  const late=[];A.forEach((R,i)=>R.forEach((v,j)=>{const X=x+j*cw,Y=y+i*ch,w=q(o.sw,i,j,1),t=o.fmt?o.fmt(v,i,j):v;const g='<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+','+i+','+j+'"':'')+(o.cls?' class="'+o.cls(i,j)+'"':'')+'>'+rect(X,Y,cw,ch,q(o.fill,i,j,'#0d0d0d'),q(o.st,i,j,'#4a4a4a'),' stroke-width="'+w+'"'+(o.rx?' rx="'+o.rx+'"':''))+(t===''||t===null||t===undefined?'':tx(X+cw/2,(Y+ch/2+fs*.36).toFixed(1),t,{s:fs,f:q(o.fc,i,j,'#fff'),w:q(o.wt,i,j,0)}))+'</g>';if(w>1)late.push(g);else s+=g}));
  return s+late.join('')}
/* ---- axes for a function of one variable ---- */
let assiId=0;
function assi(o){const W=o.W,H=o.H,l=o.l===undefined?48:o.l,r=o.r===undefined?16:o.r,t=o.t===undefined?14:o.t,b=o.b===undefined?42:o.b,[a,c]=o.x,[d,e]=o.y,id='ax'+(++assiId),F=v=>v.toFixed(1);
  const X=v=>l+(v-a)/(c-a)*(W-l-r),Y=v=>H-b-(v-d)/(e-d)*(H-t-b),IX=p=>a+(p-l)/(W-l-r)*(c-a),IY=p=>d+(H-b-p)/(H-t-b)*(e-d);
  return {W,H,X,Y,IX,IY,x:o.x,y:o.y,id,clip:s=>'<g clip-path="url(#'+id+')">'+s+'</g>',
    base:(tx_,ty,lx,ly,g)=>{let s='<defs><clipPath id="'+id+'"><rect x="'+l+'" y="'+t+'" width="'+(W-l-r)+'" height="'+(H-t-b)+'"/></clipPath></defs>';
      ty.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];if(g!==false)s+=line(l,F(Y(p)),W-r,F(Y(p)),'#1f1f1f',1);s+=tx(l-8,F(Y(p)+4.6),n,{s:13,f:GRAY,a:'end'})});tx_.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];s+=tx(F(X(p)),H-b+19,n,{s:13,f:GRAY})});
      s+='<path d="M'+l+' '+t+'V'+(H-b)+'H'+(W-r)+'" fill="none" stroke="#fff" stroke-width="1.4"/>';if(lx)s+=tx((l+W-r)/2,H-4,lx,{s:13.5,f:GRAY});if(ly)s+=tx(14,(t+H-b)/2,ly,{s:13.5,f:GRAY,x:' transform="rotate(-90 14 '+(t+H-b)/2+')"'});return s},
    curva:(f,col_,w,ex,n,u,v)=>{const A=u===undefined?a:u,B=v===undefined?c:v,N=n||160;let p='';for(let i=0;i<=N;i++){const x=A+(B-A)*i/N,y=f(x);if(!isFinite(y))continue;p+=(p?'L':'M')+F(X(x))+' '+F(clamp(Y(y),-2e3,4e3))}return '<path d="'+p+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'"'+(ex||'')+'/>'},
    poli:(P,col_,w,ex)=>P.length?'<path d="'+P.map((q,i)=>(i?'L':'M')+F(X(q[0]))+' '+F(clamp(Y(q[1]),-2e3,4e3))).join('')+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'" stroke-linejoin="round"'+(ex||'')+'/>':''}}
/* ---- contour lines of f(x,y) by marching squares: curve(level) returns the path ---- */
function livelli(f,xr,yr,X,Y,n){n=n||60;const V=[],px=i=>xr[0]+(xr[1]-xr[0])*i/n,py=j=>yr[0]+(yr[1]-yr[0])*j/n;for(let j=0;j<=n;j++){V.push([]);for(let i=0;i<=n;i++)V[j].push(f(px(i),py(j)))}
  return {V,curve:z=>{let d='';for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=V[j][i],b=V[j][i+1],c=V[j+1][i+1],e=V[j+1][i],P=[],I=(u,v,x1,y1,x2,y2)=>{if((u<z)!==(v<z)){const t=(z-u)/(v-u);P.push([X(x1+(x2-x1)*t),Y(y1+(y2-y1)*t)])}};
    I(a,b,px(i),py(j),px(i+1),py(j));I(b,c,px(i+1),py(j),px(i+1),py(j+1));I(e,c,px(i),py(j+1),px(i+1),py(j+1));I(a,e,px(i),py(j),px(i),py(j+1));for(let k=0;k+1<P.length;k+=2)d+='M'+P[k][0].toFixed(1)+' '+P[k][1].toFixed(1)+'L'+P[k+1][0].toFixed(1)+' '+P[k+1][1].toFixed(1)}return d}}}
/* ---- python code that lights up line by line ---- */
const PYT=/(#.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(import|from|as|for|in|if|elif|else|def|class|return|while|break|continue|True|False|None|and|or|not|is|lambda|print|raise|assert)\b/gm;
const pyHL=s=>{let o='',k=0;s.replace(PYT,(m,c,q,w,i)=>{o+=esc(s.slice(k,i))+(c?'<span class="cdc">'+esc(c)+'</span>':q?'<span class="cdq">'+esc(q)+'</span>':'<span class="kw">'+w+'</span>');k=i+m.length;return m});return o+esc(s.slice(k))};
function codice(host,src,o){o=o||{};const d=el('div','cdx'+(o.cls?' '+o.cls:'')),L=src.replace(/\n$/,'').split('\n').map(t=>{const r=el('div','cl',pyHL(t)||' ');d.append(r);return r});if(host)host.append(d);
  return {el:d,L,hl(k,cls){const K=k===undefined||k===null?[]:[].concat(k);L.forEach((r,i)=>{r.className='cl'+(K.includes(i)?' on'+(cls?' '+cls:''):'')})}}}
/* watch panel: name = value pairs next to the code */
const spia=host=>{const d=el('div','cdv');if(host)host.append(d);return {el:d,set:P=>{d.innerHTML=P.map(([k,v,c])=>'<span><code>'+k+'</code> = <b'+(c?' style="color:'+c+'"':'')+'>'+v+'</b></span>').join('')}}};
/* two columns that become one on a phone: drawing and code side by side */
const affianca=(host,...k)=>{const d=el('div','cdduo');k.forEach(x=>{const c=el('div');[].concat(x).forEach(y=>c.append(y));d.append(c)});host.append(d);return d};
/* the challenge that closes a lesson: goal, star, confetti. Returns the function to call when it is won */
function sfida(host,id,goal){const t=el('div','labtag','Challenge · '+goal),s=el('b','sfok');t.append(s);host.append(t);const key='sfida|cp|'+id;try{if(localStorage.getItem(key)==='1')s.textContent='★'}catch(e){}
  return ()=>{if(s.textContent){coriandoli(host);return}s.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}festaStella(host)}}
/* a game of questions with two or more answers: J=[[question,index of the answer,why]], B=[labels] */
function smista(h,J,B,o){o=o||{};let i=0,g=0,fb='';const q=el('p','ptq'),u=out(),pal=el('div','ctl'),again=btn('Play again'),b=B.map((t,k)=>{const z=btn(t,true);z.onclick=()=>{const ok=J[i][1]===k;if(ok)g++;fb='<b>'+(ok?bene('Right'):male('No'))+'.</b> '+J[i][2];i++;draw(true)};return z});again.onclick=()=>{i=g=0;fb='';draw()};pal.setAttribute('aria-hidden','true');
  h.append(el('div','pick',o.pick||''),q,riga(...b),riga(again),pal,u);const draw=user=>{const fin=i>=J.length;q.innerHTML=fin?'Round over: '+g+' of '+J.length+'.':(i+1)+' of '+J.length+': '+J[i][0];renderMath(q);b.forEach(x=>{x.hidden=fin});again.parentNode.hidden=!fin;pal.innerHTML=J.map((_,k)=>'<i style="width:.8rem;height:.8rem;border-radius:50%;background:'+(k<i?BLUE:'#333')+'"></i>').join('');u.innerHTML=fb||(o.hint||'');renderMath(u);if(user&&o.on)o.on(fin&&g===J.length,g)};draw();return {draw}}
/* colour between two hex colours */
const sfuma=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(t,0,1)).toString(16).padStart(2,'0')).join('')};
/* ---- a surface z=f(x,y) in perspective, to be turned with a finger: canvas, painter's algorithm ----
   o: f, xr, yr, zr, n, cw ch size, col(t) colour of the height in 0..1, over(ctx,P) draws on top with P(x,y,z)->[px,py] */
function superficie(host,o){const cv=el('canvas','sup3'),D=2,W=o.cw||560,H=o.ch||380,c=cv.getContext('2d');cv.width=W*D;cv.height=H*D;cv.style.cssText='width:100%;max-width:'+(o.maxw||'36rem')+';touch-action:none;cursor:grab;display:block';cv.setAttribute('role','img');cv.setAttribute('aria-label',o.label||'Surface');host.append(cv);
  const n=o.n||34,[xa,xb]=o.xr,[ya,yb]=o.yr,[za,zb]=o.zr,Z=[];for(let j=0;j<=n;j++){Z.push([]);for(let i=0;i<=n;i++)Z[j].push(o.f(xa+(xb-xa)*i/n,ya+(yb-ya)*j/n))}
  const s={az:o.az===undefined?.7:o.az,el:o.el===undefined?.62:o.el},hz=o.hz||.62;
  const P=(x,y,z)=>{const u=(x-xa)/(xb-xa)*2-1,v=(y-ya)/(yb-ya)*2-1,w=(clamp(z,za,zb)-za)/(zb-za)*2*hz-hz,ca=Math.cos(s.az),sa=Math.sin(s.az),X=u*ca-v*sa,Y=u*sa+v*ca,ce=Math.cos(s.el),se=Math.sin(s.el),d=Y*ce-w*se+4.4,k=W*1.02/d;return [W/2+X*k,H*.52-(Y*se+w*ce)*k,d]};
  const draw=()=>{c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);const Q=[],G=[];for(let j=0;j<=n;j++){G.push([]);for(let i=0;i<=n;i++)G[j].push(P(xa+(xb-xa)*i/n,ya+(yb-ya)*j/n,Z[j][i]))}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=G[j][i],b=G[j][i+1],e=G[j+1][i+1],f=G[j+1][i],z=(Z[j][i]+Z[j][i+1]+Z[j+1][i+1]+Z[j+1][i])/4;if(z>zb+(zb-za)*.02&&o.cut!==false)continue;Q.push([a[2]+b[2]+e[2]+f[2],a,b,e,f,(z-za)/(zb-za)])}
    Q.sort((a,b)=>b[0]-a[0]);Q.forEach(([,a,b,e,f,t])=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(e[0],e[1]);c.lineTo(f[0],f[1]);c.closePath();c.fillStyle=o.col?o.col(clamp(t,0,1)):sfuma('#123a4a','#ffe45e',t);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.6;c.stroke()});if(o.over)o.over(c,P)};
  let q=null;cv.addEventListener('pointerdown',e=>{q=[e.clientX,e.clientY];cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId)}catch(_){}});cv.addEventListener('pointermove',e=>{if(!q)return;s.az+=(e.clientX-q[0])*.009;s.el=clamp(s.el+(e.clientY-q[1])*.007,.12,1.45);q=[e.clientX,e.clientY];draw();if(o.on)o.on(s)});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{q=null;cv.style.cursor='grab'}));
  draw();return {cv,s,P,draw}}
/* ---- contour maps, lessons 19 to 21: o = {x,y,w,h,xr,yr,f,liv,n}; returns X, Y, their inverses, the drawing (fondo), a clip and the axes ---- */
function mappaQ(o){o=Object.assign({x:20,y:14,w:330,h:330,xr:[-3.5,3],yr:[-3,3.5],n:64},o);const X=v=>o.x+(v-o.xr[0])/(o.xr[1]-o.xr[0])*o.w,Y=v=>o.y+o.h-(v-o.yr[0])/(o.yr[1]-o.yr[0])*o.h,L=livelli(o.f,o.xr,o.yr,X,Y,o.n),mx=o.liv.length;let s=rect(o.x,o.y,o.w,o.h,'#0a1014','#5b676d',' stroke-width="1.4"');o.liv.forEach((z,i)=>{s+='<path d="'+L.curve(z)+'" fill="none" stroke="'+sfuma('#2f8fa6','#ffe45e',i/(mx-1))+'" stroke-width="1.7"/>'});
  const id='mp'+Math.random().toString(36).slice(2,8);return {o,X,Y,IX:p=>o.xr[0]+(p-o.x)/o.w*(o.xr[1]-o.xr[0]),IY:p=>o.yr[0]+(o.y+o.h-p)/o.h*(o.yr[1]-o.yr[0]),fondo:s,clip:q=>'<defs><clipPath id="'+id+'"><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+q+'</g>',assi:(tx_,ty)=>{let q='';tx_.forEach(v=>{q+=tx(X(v),o.y+o.h+18,neg(v),{s:13,f:GRAY})});ty.forEach(v=>{q+=tx(o.x-6,Y(v)+4.5,neg(v),{s:13,f:GRAY,a:'end'})});return q}}}
/* drag or tap on a map: f(x,y) in the units of the map */
function trascina(svg,M,f){let g_=false;svg.style.touchAction='none';svg.style.cursor='crosshair';const go=e=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,p=(e.clientX-r.left)/r.width*vb.width,q=(e.clientY-r.top)/r.height*vb.height;if(!g_&&(p<M.o.x-6||p>M.o.x+M.o.w+6||q<M.o.y-6||q>M.o.y+M.o.h+6))return;g_=true;f(clamp(M.IX(p),...M.o.xr),clamp(M.IY(q),...M.o.yr))};svg.addEventListener('pointerdown',e=>{go(e);try{svg.setPointerCapture(e.pointerId)}catch(_){}});svg.addEventListener('pointermove',e=>{if(g_)go(e)});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{g_=false}))}
/* ---- Floyd-Warshall, lessons 15 and 16: the two graphs of the notes, the algorithm and the drawing of a directed graph ---- */
const FWL=(()=>{const I=Infinity,W0=[[0,9,3,1],[-.5,0,-.8,.1],[.1,3.3,0,2.2],[I,I,I,0]],W1=[[0,20,10,63,72,I],[I,0,0,40,I,70],[I,5,0,40,34,100],[I,I,-20,0,-5,36],[I,-31,I,5,0,80],[I,I,I,I,I,0]];
const P0=[[48,172],[292,158],[170,290],[170,44]],P1=[[46,268],[322,272],[190,346],[190,40],[330,122],[44,122]];
const fv=v=>v===I?'∞':fe(v,1);
const fw=w=>{const n=w.length,r=w.map(x=>x.slice()),p=w.map((x,i)=>x.map(v=>v<I?i:-1)),H=[r.map(x=>x.slice())],ch=[];for(let k=0;k<n;k++){const c=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=r[i][k]+r[k][j];if(v<r[i][j]-1e-9){r[i][j]=v;p[i][j]=p[k][j];c.push([i,j])}}H.push(r.map(x=>x.slice()));ch.push(c)}return {r,p,H,ch}};
const strada=(p,i,j)=>{if(p[i][j]<0)return [];const L=[j];while(L[0]!==i)L.unshift(p[i][L[0]]);return L};
/* directed graph: hi(i,j) = style of an arrow in evidence, nd(i) = style of a node */
function grafo(W,P,o){o=o||{};let s='',l='';const n=W.length,r=o.r||17;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&W[i][j]<I){const h=o.hi&&o.hi(i,j),due=W[j][i]<I,k=due?.09:0;const D=freccia(...P[i],...P[j],{c:h?h.c:'#56626a',w:h?h.w||4:1.7,k,r1:r+1,r2:r+3,t:o.lab===false&&!h?undefined:fv(W[i][j]),tp:o.tp||.3,td:due?9:9,tc:h?'#fff':'#b9b34a',ts:n>4?12.5:14.5});if(h)l+=D;else s+=D}s+=l;P.forEach((p,i)=>{const q=o.nd?o.nd(i)||{}:{};s+=nodo(p[0],p[1],i,{r,s:15.5,f:q.f||'#10181c',c:q.c||'#cfd8dc',w:q.w||2.2,t:o.t?i:undefined,tc:q.tc})});return s}
return {W0,W1,P0,P1,fv,fw,strada,grafo}})();
/* ---- binary search trees, lessons 22 and 23: the class of the lecture and its drawing ---- */
const AL=(()=>{
const nuovo=()=>({root:null,size:0}),N=k=>({key:k,parent:null,left:null,right:null});
const ins=(t,k)=>{const n=N(k),via=[];if(!t.root){t.root=n;t.size=1;return {n,via}}let p=null,o=t.root;while(o){p=o;via.push(o);if(k<o.key)o=o.left;else if(k>o.key)o=o.right;else return {n:null,via}}n.parent=p;if(k<p.key)p.left=n;else p.right=n;t.size++;return {n,via}};
const fai=K=>{const t=nuovo();K.forEach(k=>ins(t,k));return t};
const cerca=(t,k)=>{const via=[];let p=t.root;while(p){via.push(p);if(k<p.key)p=p.left;else if(k>p.key)p=p.right;else return {n:p,via}}return {n:null,via}};
const ord=(r,L)=>{L=L||[];if(r){ord(r.left,L);L.push(r);ord(r.right,L)}return L};
const min=r=>{while(r.left)r=r.left;return r},max=r=>{while(r.right)r=r.right;return r},prof=r=>r?1+Math.max(prof(r.left),prof(r.right)):0;
/* transplant(root, old) as in the lecture; fix = also clear the parent of the new root of the tree */
const trap=(t,r,o,fix)=>{const p=o.parent;if(!p){t.root=r;if(fix&&r)r.parent=null;return}if(p.left===o)p.left=r;else p.right=r;if(r){r.parent=p;o.parent=null}};
const del=(t,n,fix)=>{const l=n.left,r=n.right;t.size--;if(!l&&!r){trap(t,null,n,fix);return 1}if(!l){trap(t,r,n,fix);return 2}if(!r){trap(t,l,n,fix);return 3}const s=min(r);if(s===r){trap(t,r,n,fix);l.parent=r;r.left=l;return 4}trap(t,s.right,s,fix);s.left=l;s.right=r;r.parent=s;l.parent=s;trap(t,s,n,fix);return 5};
const caso=n=>!n.left&&!n.right?1:!n.left?2:!n.right?3:min(n.right)===n.right?4:5;
/* positions: x by rank in sorted order, or by key if o.k = [kmin, kmax]; y by depth */
const posa=(t,o)=>{const P=new Map(),L=ord(t.root),n=L.length,D=prof(t.root),dy=Math.min(o.dy||60,(o.y1-o.y0)/Math.max(1,D-1));const X=o.k?k=>o.x0+(k-o.k[0])/(o.k[1]-o.k[0])*(o.x1-o.x0):null;const go=(q,d)=>{if(!q)return;P.set(q,[X?X(q.key):o.x0+(L.indexOf(q)+.5)/n*(o.x1-o.x0),o.y0+d*dy]);go(q.left,d+1);go(q.right,d+1)};go(t.root,0);return P};
/* drawing; o.n(node) and o.e(child) give the style of nodes and edges */
const disegna=(t,P,o)=>{o=o||{};const r=o.r||17;let a='',b='';ord(t.root).forEach(q=>{const p=P.get(q),h=o.n&&o.n(q)||{};if(q.parent&&P.get(q.parent)){const z=P.get(q.parent),e=o.e&&o.e(q)||{};a+=line(z[0],z[1],p[0],p[1],e.c||'#66737a',e.w||2,(e.dash?' stroke-dasharray="'+e.dash+'"':'')+(e.op!==undefined?' opacity="'+e.op+'"':''))}b+=nodo(p[0],p[1],o.muto?'':q.key,{r:h.r||r,s:o.s||(r>15?15:r*.86),f:h.f||'#10181c',c:h.c||'#cfd8dc',w:h.w||2,tc:h.tc||'#fff',t:o.t?q.key:undefined,op:h.op})});return a+b};
const testo=q=>'Node(key='+q.key+(q.parent?', parent='+q.parent.key:'')+(q.left?', left='+q.left.key:'')+(q.right?', right='+q.right.key:'')+')';
/* order of insertion that gives a balanced tree: the middle first */
const bil=a=>{if(!a.length)return [];const m=a.length>>1;return [a[m],...bil(a.slice(0,m)),...bil(a.slice(m+1))]};
const K20=[35,176,157,139,12,130,92,77,193,7,107,68,97,55,167,191,194,161,21,67],K50=K20.concat([160,13,197,56,36,66,8,88,51,110,62,85,27,123,33,93,178,132,9,152,162,106,109,155,1,156,163,50,153,119]);
return {nuovo,ins,fai,cerca,ord,min,max,prof,trap,del,caso,posa,disegna,testo,bil,K20,K50}})();
