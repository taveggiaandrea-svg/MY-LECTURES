/* Computer Programming: interactive figures in the body of the lessons, with missions and stars (December 2026).
   VIVO[N] runs after INIT[N]. prendi(id) empties the still drawing made in lN.js and mounts one to play with;
   containers that exist only in the lesson's HTML are new figures. Same rules as materie/micro/js/vivo.js (see README). */
(function(){
const NSV='http://www.w3.org/2000/svg';
const prendi=id=>{const h=$('#'+id);if(!h)return null;h.innerHTML='';return h};
const tela=(w,h,label,maxw)=>{const s=document.createElementNS(NSV,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.style.cssText='width:100%;max-width:'+(maxw||'34rem');return s};
const bene=t=>'<span class="ok">'+t+'</span>',male=t=>'<span class="bad">'+t+'</span>',cod=t=>'<code>'+t+'</code>',num=v=>'<span class="num">'+v+'</span>';
const riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};
const tocca=toccabile;
const S=(label,min,max,step,val,on,show)=>{const l=sld(label,min,max,step,val,on,show||(v=>String(v).replace('-','−')));l.input=l.querySelector('input');l.set=v=>{l.input.value=v;l.querySelector('.v').textContent=(show||(x=>String(x).replace('-','−')))(+v)};return l};
/* one button per option, only one pressed */
const scelta=(titolo,opz,val,on)=>{const bs=opz.map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{bs.forEach((x,i)=>press(x,opz[i][0]===v));on(v)};press(b,v===val);return b});const g=group(titolo,bs);g.set=v=>bs.forEach((x,i)=>press(x,opz[i][0]===v));return g};
const pieno=t=>{const b=btn(t);b.classList.add('solid');return b};
const neg=v=>String(v).replace('-','−');
const punto=(x,y,r,f,o)=>'<circle cx="'+(+x).toFixed(1)+'" cy="'+(+y).toFixed(1)+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';
const BBG='rgba(88,196,221,.14)',PBG='rgba(220,117,205,.24)',TBG='rgba(92,208,179,.2)',OBG='rgba(255,134,47,.18)',LBG='rgba(202,163,232,.16)',RBG='rgba(252,98,85,.22)',GBG='rgba(131,193,103,.22)';

/* a guess with a slider before the measurement: d={id,q,max,ini,vero,bene,vicino,su,giu}; the rest of the figure stays hidden until the reader answers */
function stima(h,d){if(!h)return;const fg=h.closest('figure'),L=[...h.children,...(fg?fg.querySelectorAll(':scope > figcaption'):[])],box=el('div','ptu'),b=pieno('Show the measurement'),fb=el('div','fb');let v=d.ini;const s=S('how many times',1,d.max,1,v,x=>{v=x},x=>x+'×'),key='ptu|'+materiaQui()+'|'+d.id;fb.setAttribute('aria-live','polite');L.forEach(c=>{c.hidden=true});
  box.append(el('p','ptq',d.q),s,riga(b),fb);h.prepend(box);
  const apri=()=>{b.parentNode.remove();s.input.disabled=true;L.forEach(c=>{c.hidden=false});const e=Math.abs(v-d.vero);fb.innerHTML='You said '+v+'×, the measurement says about '+d.vero+'×. '+(e<=d.bene?bene('Spot on.'):e<=d.vicino?'Close.':v<d.vero?d.su:d.giu)};
  b.onclick=()=>{try{localStorage.setItem(key,String(v))}catch(e){}if(Math.abs(v-d.vero)<=d.vicino)coriandoli(box);apri()};let z=null;try{z=localStorage.getItem(key)}catch(e){}if(z!==null){v=+z;s.set(v);apri()}}

/* ================= Lesson 1 ================= */
STELLE[1]=['limite','retta','ruota','somma8','testo','forma','sfida|cp|valigia'];
VIVO[1]=function(){
  /* powers in int64: base and exponent */
  (function(){
    const h=prendi('c1pow');if(!h)return;let b=3,k=100;const W=620,H=300,L0=58,R0=W-14,T0=16,B0=H-46,X=j=>L0+(j-1)/99*(R0-L0),Y=f=>B0-(f+1)/2*(B0-T0),M=2n**64n,H63=2n**63n,MAX=Number(H63-1n);
    const wrap=p=>{let v=p%M;return v>=H63?v-M:v},prima=g=>{let p=1n;for(let j=1;;j++){p*=BigInt(g);if(p>=H63)return j}};const svg=tela(W,H,'Value of np.int64(base)**k as a fraction of the largest int64, for k from 1 to 100','40rem'),o=out();
    h.append(scelta('Base',[[2,'2'],[3,'3'],[10,'10']],b,v=>{b=v;draw(1)}),legend([[BLUE,'equals the true power','dot'],[PUR,'wrapped around','dot'],[PINK,'the exponent you chose','ring']]),svg,S('exponent <i>k</i>',1,100,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'limite','With base 10, find the first exponent for which numpy prints a wrong number.');
    function draw(u){let s='';[-1,-.5,0,.5,1].forEach(f=>{s+=line(L0,Y(f),R0,Y(f),f===0?'#3a3a3a':'#1c1c1c',1)+tx(L0-8,Y(f)+5,f===1?'max':f===-1?'min':neg(f),{s:13,f:GRAY,a:'end'})});[1,20,40,60,80,100].forEach(j=>{s+=tx(X(j),B0+20,j,{s:13,f:GRAY})});
      s+='<path d="M'+L0+' '+T0+'V'+B0+'H'+R0+'" fill="none" stroke="#fff" stroke-width="1.3"/>'+tx((L0+R0)/2,H-6,'exponent k',{s:13,f:GRAY})+tx(14,(T0+B0)/2,'value / largest int64',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'});
      let p=1n,vk=0n,pk=1n;for(let j=1;j<=100;j++){p*=BigInt(b);const v=wrap(p);if(j===k){vk=v;pk=p;s+=line(X(j),Y(0),X(j),Y(Number(v)/MAX),PINK,1.6)}s+=punto(X(j),Y(Number(v)/MAX),j===k?5.5:3.4,v===p?BLUE:PUR,j===k?' stroke="'+PINK+'" stroke-width="3"':'')}svg.innerHTML=s;
      const t=pk.toString(),lung=t.length>24?t.slice(0,12)+'… ('+t.length+' digits)':t,ok=vk===pk;o.innerHTML='True '+b+'<sup>'+k+'</sup> = '+num(lung)+'.<br>'+cod('np.int64('+b+')**'+k)+' prints '+(ok?bene(vk.toString()):male(neg(vk.toString())))+(ok?': correct.':vk===0n?': every surviving bit is 0.':vk<0n?': wrong, and even negative.':': wrong, and nothing in the number warns you.');if(u)m(b===10&&k===prima(10))}
    draw();
  })();
  /* the first n squares in Python, C and numpy: medians measured for this page */
  (function(){
    const h=prendi('c1tempo');if(!h)return;const N=[1e3,1e4,1e5,1e6,1e7],R=[['Python list',LST,[.0233,.2584,3.239,37.36,405.2]],['C loop',GRN,[.00032,.00385,.0383,.592,24.26]],['numpy array',ARR,[.00105,.00567,.0463,.774,17.80]]];let k=3;const svg=tela(600,150,'Time to compute the first n squares in Python, C and numpy','38rem'),o=out(),T=t=>t<.001?fe(t*1e6,0)+' ns':t<1?fe(t*1e3,t<.01?2:1)+' µs':fe(t,1)+' ms';
    h.append(scelta('How many squares?',N.map((n,i)=>[i,fk(n)]),k,v=>{k=v;draw()}),svg,o);
    function draw(){const mx=R[0][2][k];let s='';R.forEach(([t,c,v],i)=>{const y=10+i*46,w=Math.max(2,v[k]/mx*330);s+=tx(130,y+23,t,{s:15,a:'end',f:'#fff'})+rect(142,y,330,34,'#141414',null,' rx="5"')+rect(142,y,w,34,c,null,' rx="'+(w>10?5:1)+'"')+tx(484,y+23,T(v[k]),{s:15,a:'start',f:'#fff'})});svg.innerHTML=s;
      const a=mx/R[1][2][k],b=mx/R[2][2][k];o.innerHTML='For '+fk(N[k])+' squares the list takes about '+num(Math.round(a))+' times as long as C, and '+num(Math.round(b))+' times as long as numpy.<br>'+(k<2?'Either way you would not notice.':k===4?'Now the difference is almost 0.4 seconds, for one line of code.':'Repeat it a thousand times and you will notice.')}
    draw();stima(h,{id:'c1tempo',q:'The first million squares. How many times longer does the Python line take than the C loop?',max:200,ini:5,vero:63,bene:5,vicino:20,su:'The gap is wider than you thought.',giu:'The gap is smaller than you thought.'});
  })();
  /* two plt.plot calls whose points can be dragged */
  (function(){
    const h=prendi('c1plot');if(!h)return;const PL=[{x:[1,2,3],y:[6,2,8],c:BLUE},{x:[0,2,4],y:[0,10,10],c:ORG}],W=460,H=290,L0=46,R0=W-16,T0=14,B0=H-44,X=v=>L0+v/4*(R0-L0),Y=v=>B0-v/10*(B0-T0),svg=tela(W,H,'Two line plots on the same axes; drag the points up and down','30rem'),o=out(),cd=el('div');svg.style.touchAction='none';svg.style.cursor='ns-resize';cd.style.cssText='display:grid;gap:.3rem;justify-items:start';let q=null;
    h.append(cd,svg,o);const m=missione(h,'retta','Drag the orange points until the second call draws one straight line.');
    const vic=(x,y)=>{let b=null,d=1e9;PL.forEach((p,a)=>p.x.forEach((v,i)=>{const e=Math.hypot(X(v)-x,Y(p.y[i])-y);if(e<d){d=e;b=[a,i]}}));return d<60?b:null};
    svg.addEventListener('pointerdown',e=>{const [x,y]=svgPoint(svg,e,W,H);q=vic(x,y);if(q){try{svg.setPointerCapture(e.pointerId)}catch(z){}}});svg.addEventListener('pointermove',e=>{if(!q)return;const y=svgPoint(svg,e,W,H)[1];PL[q[0]].y[q[1]]=clamp(Math.round((B0-y)/(B0-T0)*10),0,10);draw(1)});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{q=null}));
    function draw(u){let s='';[0,2,4,6,8,10].forEach(v=>{s+=line(L0,Y(v),R0,Y(v),'#1e1e1e',1)+tx(L0-8,Y(v)+5,v,{s:13,f:GRAY,a:'end'})});[0,1,2,3,4].forEach(v=>{s+=tx(X(v),B0+20,v,{s:13,f:GRAY})});
      s+='<path d="M'+L0+' '+T0+'V'+B0+'H'+R0+'" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx((L0+R0)/2,H-6,'x values',{s:13,f:GRAY})+tx(14,(T0+B0)/2,'y values',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'});
      PL.forEach(p=>{s+='<path d="'+p.x.map((v,i)=>(i?'L':'M')+X(v)+' '+Y(p.y[i])).join('')+'" fill="none" stroke="'+p.c+'" stroke-width="3"/>'+p.x.map((v,i)=>punto(X(v),Y(p.y[i]),8,p.c,' stroke="#000" stroke-width="2"')).join('')});svg.innerHTML=s;
      cd.innerHTML=PL.map(p=>'<span><i style="display:inline-block;width:1.1rem;height:3px;vertical-align:middle;margin-right:.6rem;background:'+p.c+'"></i><code>plt.plot(['+p.x.join(',')+'], ['+p.y.join(',')+'])</code></span>').join('');
      const a=PL[1].y,ok=a[1]-a[0]===a[2]-a[1];o.innerHTML=ok?bene('One straight line')+': the three points are aligned, but '+cod('plot')+' still draws two segments.':'Each point is one position in the two lists: x from the first, y from the second.';if(u)m(ok)}
    draw();
  })();
  /* one wheel, two readings, a counter that adds */
  (function(){
    const h=prendi('c1wheel');if(!h)return;let sg=true,T=5;const W=360,cx=180,cy=176,ang=k=>(-90+k*22.5)*Math.PI/180,P=(k,r)=>[cx+r*Math.cos(ang(k)),cy+r*Math.sin(ang(k))],svg=tela(W,356,'Wheel of the 16 patterns of 4 bits with the current value','24rem'),o=out();
    const add=d=>()=>{T+=d;draw(1)},b=[[1,'+1'],[5,'+5'],[-1,'−1']].map(([d,t])=>{const z=btn(t);z.onclick=add(d);return z}),r=btn('Back to 0');r.onclick=()=>{T=0;draw()};
    h.append(scelta('How are the 4 bits read?',[[true,'signed: int4'],[false,'unsigned: uint4']],sg,v=>{sg=v;draw()}),legend([[BLUE,'zero or positive','dot'],[PUR,'negative','dot'],[RED,'the seam: +1 jumps to the other end'],[PINK,'where you are','ring']]),svg,riga(...b,r),o);const m=missione(h,'ruota','With int4, keep adding until a positive sum turns into a negative number.');
    const val=(k)=>sg&&k>7?k-16:k;
    function draw(u){const k0=((T%16)+16)%16;let s='<circle cx="'+cx+'" cy="'+cy+'" r="116" fill="none" stroke="#444" stroke-width="2"/>';for(let k=0;k<16;k++){const v=val(k),c=v<0?PUR:BLUE,qui=k===k0,[bx,by]=P(k,88),[vx,vy]=P(k,143),[dx,dy]=P(k,116);s+=punto(dx,dy,qui?10:5,c,qui?' stroke="'+PINK+'" stroke-width="4"':'')+mono(bx.toFixed(1),(by+4.5).toFixed(1),k.toString(2).padStart(4,'0'),{s:12,a:'middle',f:qui?'#fff':'#999',w:qui?700:0})+tx(vx.toFixed(1),(vy+5.5).toFixed(1),neg(v),{s:qui?20:16,f:c,w:600})}
      const seam=sg?7.5:15.5,[a1,b1]=P(seam,102),[a2,b2]=P(seam,160);s+=line(a1.toFixed(1),b1.toFixed(1),a2.toFixed(1),b2.toFixed(1),RED,3)+tx(cx,cy-6,'true sum '+neg(T),{s:15,f:'#bbb'})+tx(cx,cy+20,(sg?'int4: ':'uint4: ')+neg(val(k0)),{s:18,f:val(k0)===T?GRN:RED,w:600});svg.innerHTML=s;
      const v=val(k0),mn=sg?-8:0,mx=sg?7:15,gi=Math.floor((T-mn)/16);o.innerHTML=v===T?neg(T)+' fits between '+neg(mn)+' and '+mx+': the type prints it as it is.':'The true sum is '+neg(T)+', outside '+neg(mn)+' to '+mx+'. '+(Math.abs(gi)===1?'One turn':Math.abs(gi)+' turns')+' of the wheel '+(gi>0?'removed':'added')+': '+neg(T)+(gi>0?' − ':' + ')+(Math.abs(gi)*16)+' = '+male(neg(v))+'.';if(u)m(sg&&T>0&&v<0)}
    draw();
  })();
  /* a real 8-bit type: two numbers, one sum, one shift by 256 */
  (function(){
    const h=prendi('c1byte');if(!h)return;let sg=false,a=[200,30];const W=620,H=150,svg=tela(W,H,'Number line with the range of the 8-bit type, the true sum and the printed value','40rem'),o=out();const lim=()=>sg?[-128,127]:[0,255];
    const s1=S('first number',0,255,1,a[0],v=>{a[0]=v;draw(1)}),s2=S('second number',0,255,1,a[1],v=>{a[1]=v;draw(1)});
    h.append(scelta('Type',[[false,'np.uint8'],[true,'np.int8']],sg,v=>{sg=v;const [l,g]=lim();[s1,s2].forEach((z,i)=>{z.input.min=l;z.input.max=g;a[i]=clamp(a[i],l,g);z.set(a[i])});draw(1)}),legend([[BLUE,'range of the type','box'],[ORG,'true sum','dot'],[PINK,'printed result','dot']]),svg,s1,s2,o);const m=missione(h,'somma8','With np.uint8, add two numbers both above 100 and make numpy print exactly 4.');
    function draw(u){const [l,g]=lim(),t=a[0]+a[1],v=((t-l)%256+256)%256+l,lo=-260,hi=515,X=x=>14+(x-lo)/(hi-lo)*(W-28),y=84;let s=line(14,y,W-14,y,'#666',1.5)+rect(X(l),y-13,X(g)-X(l),26,'rgba(88,196,221,.3)',BLUE,' rx="4"');[-256,-128,0,127,255,510].filter((x,i,A)=>x===l||x===g||x===-256||x===510||x===0).forEach(x=>{s+=line(X(x),y+13,X(x),y+19,'#888',1.3)+tx(X(x),y+36,neg(x),{s:13,f:GRAY})});
      if(v!==t){const p=X(t),q=X(v),c=(p+q)/2;s+='<defs>'+arrowDef('c1by',PINK)+'</defs><path d="M'+p.toFixed(1)+' '+(y-14)+'Q'+c.toFixed(1)+' '+(y-86)+' '+q.toFixed(1)+' '+(y-14)+'" fill="none" stroke="'+PINK+'" stroke-width="2.2" marker-end="url(#c1by)"/>'+tx(c,y-58,t>v?'− 256':'+ 256',{s:15,f:PINK,w:600})}
      s+=punto(X(t),y,8,ORG,' stroke="#000" stroke-width="2"')+(v!==t?punto(X(v),y,8,PINK,' stroke="#000" stroke-width="2"'):'');svg.innerHTML=s;const ty=sg?'np.int8':'np.uint8';
      o.innerHTML=cod(ty+'('+neg(a[0])+') + '+ty+'('+neg(a[1])+')')+' → '+(v===t?bene(neg(v))+', the true sum.':male(neg(v))+', while the true sum is '+neg(t)+'.')+'<br>'+(v===t?'It fits between '+neg(l)+' and '+g+'.':'The type can only move the sum by 256 until it lands inside the range.');if(u)m(!sg&&v===4&&a[0]>100&&a[1]>100)}
    draw();
  })();
  /* one dtype for all */
  (function(){
    const h=prendi('c1dtype');if(!h)return;const B=[1,3,5,7],TY=['int','float','bool','str'];let e=[0,0,0,0];const W=560,H=252,cw=96,x0=(W-4*cw)/2,svg=tela(W,H,'A Python list of four elements and the array numpy builds from it; tap an element to change its type','36rem'),o=out();
    const li=(v,t)=>t===0?String(v):t===1?v+'.0':t===2?'True':"'hello'";h.append(legend([[LST,'list element: tap to change its type','box'],[ARR,'array element','box'],[HDR,'converted','box']]),svg,o);const m=missione(h,'testo','Change one single element so that the whole array becomes text.');
    tocca(svg,t=>{e[+t]=(e[+t]+1)%4;draw(1)});
    function draw(u){const has=k=>e.includes(k),str=has(3),fl=has(1),dt=str?(fl?'&lt;U32':has(0)?'&lt;U21':'&lt;U5'):fl?'float64':has(0)?'int64':'bool';let s=arrowM('c1dv','#888')+mono(x0,20,'np.array([ … ])',{s:14,f:'#fff'});
      e.forEach((t,i)=>{const x=x0+i*cw,orig=li(B[i],t),v=str?(t===3?orig:"'"+orig+"'"):fl?(t===2?'1.':B[i]+'.'):has(0)?(t===2?'1':String(B[i])):'True',cv=str?t!==3:fl?t!==1:has(0)?t!==0:false;
        s+='<g class="tocca" data-t="'+i+'">'+rect(x+3,34,cw-6,40,LBG,LST,' rx="6"')+mono(x+cw/2,59,orig,{s:15,a:'middle',f:'#fff'})+tx(x+cw/2,92,TY[t],{s:13,f:GRAY})+'</g>'+line(x+cw/2,102,x+cw/2,136,'#888',1.5,' marker-end="url(#c1dv)"')+rect(x+3,146,cw-6,40,BBG,cv?HDR:'#666',(cv?' stroke-width="2.4"':'')+' rx="6"')+mono(x+cw/2,171,v,{s:15,a:'middle',f:'#fff'})});
      svg.innerHTML=s+mono(W/2,222,'dtype: <tspan style="fill:'+HDR+'">'+dt+'</tspan>',{s:17,a:'middle',f:'#fff'});const uno=e.filter(t=>t===3).length===1&&e.filter(t=>t===0).length===3;
      o.innerHTML=e.every(t=>t===3)?'All elements already share one type: nothing to convert.':str?'Text cannot become a number, so everything becomes '+male('text')+'. '+(uno?'One element was enough.':''):fl&&(has(0)||has(2))?'A float can hold an integer, not the other way round: everything becomes '+cod('float64')+'.':has(0)&&has(2)?'True becomes 1: '+cod('int64')+' can hold both.':'All elements already share one type: nothing to convert.';if(u)m(uno)}
    draw();
  })();
  /* shape, size and two indices */
  (function(){
    const h=prendi('c1nd');if(!h)return;let r=2,c=3,q=[0,1];const A=[[4,5,6,1,8],[2,3,1,7,0],[9,0,2,5,3],[6,8,4,2,7]],W=560,H=290,gx=170,gy=62,cw=60,ch=50,svg=tela(W,H,'A 2-dimensional array: tap a cell to index it','36rem'),o=out();
    h.append(svg,S('rows (axis 0)',1,4,1,r,v=>{r=v;q[0]=Math.min(q[0],r-1);draw(1)}),S('columns (axis 1)',1,5,1,c,v=>{c=v;q[1]=Math.min(q[1],c-1);draw(1)}),o);const m=missione(h,'forma','Build an array of size 12 with 3 rows, then tap <code>a[2,1]</code>.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){let s=arrowM('c1nv','#bbb');for(let i=0;i<4;i++)for(let j=0;j<5;j++){const x=gx+j*cw,y=gy+i*ch;if(i<r&&j<c){const k=i===q[0]&&j===q[1],ln=i===q[0]||j===q[1];s+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(x,y,cw,ch,k?'rgba(220,117,205,.45)':ln?'rgba(220,117,205,.12)':BBG,k?PINK:'#555',k?' stroke-width="3"':'')+tx(x+cw/2,y+ch/2+6,A[i][j],{s:19,f:'#fff'})+'</g>'}else s+=rect(x,y,cw,ch,'none','#1f1f1f')}
      for(let j=0;j<c;j++)s+=tx(gx+j*cw+cw/2,gy-10,j,{s:14,f:j===q[1]?PINK:GRAY,w:j===q[1]?700:0});for(let i=0;i<r;i++)s+=tx(gx-14,gy+i*ch+ch/2+5,i,{s:14,f:i===q[0]?PINK:GRAY,a:'end',w:i===q[0]?700:0});
      s+=line(gx,gy-32,gx+c*cw-6,gy-32,'#bbb',1.5,' marker-end="url(#c1nv)"')+tx(gx+c*cw/2,gy-42,'axis 1',{s:13.5,f:GRAY})+line(gx-42,gy,gx-42,gy+r*ch-6,'#bbb',1.5,' marker-end="url(#c1nv)"')+tx(gx-54,gy+r*ch/2+5,'axis 0',{s:13.5,f:GRAY,a:'end'});svg.innerHTML=s;
      o.innerHTML=cod('a['+q[0]+','+q[1]+']')+' → '+num(A[q[0]][q[1]])+': row '+q[0]+', column '+q[1]+'.<br>'+cod('a.ndim')+' = 2, '+cod('a.shape')+' = ('+r+', '+c+'), '+cod('a.size')+' = '+r+' × '+c+' = '+r*c+'.';if(u)m(r===3&&c===4&&q[0]===2&&q[1]===1)}
    draw();
  })();
};

/* ================= Lesson 2 ================= */
STELLE[2]=['byte','lettura','sposta','ordine','asse','arco','sfida|cp|postino'];
VIVO[2]=function(){
  (function(){
    const h=prendi('c2bin');if(!h)return;let v=14;const W=600,H=150,cw=64,x0=(W-8*cw)/2,svg=tela(W,H,'The 8 bits of a byte with their place values; tap a bit to flip it','38rem'),o=out();const bs=[2,14,3,8].map(k=>{const b=btn(String(k));b.onclick=()=>{v=k;draw(1)};return b});
    h.append(group('Load a number of the list, or tap the bits',bs),svg,o);const m=missione(h,'byte','Switch on the right bits to write 77.');tocca(svg,t=>{v^=1<<(7-t);draw(1)});
    function draw(u){bs.forEach((b,i)=>press(b,[2,14,3,8][i]===v));let s='',P=[];for(let p=0;p<8;p++){const e=7-p,w=1<<e,on=v>>e&1,x=x0+p*cw;if(on)P.push(w);s+=tx(x+cw/2,24,'2<tspan dy="-7" font-size="11">'+e+'</tspan>',{s:15,f:GRAY})+tx(x+cw/2,50,w,{s:16,f:on?YEL:'#999',w:on?600:0})+'<g class="tocca" data-t="'+p+'">'+rect(x+3,62,cw-6,62,on?'rgba(255,255,0,.3)':'#0d0d0d',on?YEL:'#555',' rx="7"')+mono(x+cw/2,101,on,{s:24,a:'middle',f:on?'#fff':'#777'})+'</g>'}svg.innerHTML=s;
      o.innerHTML=cod(v.toString(2).padStart(8,'0'))+' = '+(P.length?P.join(' + ')+(P.length>1?' = '+v:''):'0')+'<br>'+(v===255?'All eight bits on: the largest value of a byte.':v===0?'All bits off.':'Flipping a bit adds or removes its place value.');if(u)m(v===77)}
    draw();
  })();
  /* same bytes, different header */
  (function(){
    const h=prendi('c2hdr');if(!h)return;let t=1;const D=[2,14,3,8],W=600,H=214,dx=230,cw=84,y=84,hh=46,svg=tela(W,H,'Four bytes of data read according to the type written in the header; tap a byte to add 1','38rem'),o=out();
    h.append(scelta('Type written in the header',[[1,'uint8'],[2,'uint16'],[4,'uint32']],t,v=>{t=v;draw(1)}),legend([[PTR,'pointer','box'],[HDR,'header','box'],[ARR,'values read','box']]),svg,o);const m=missione(h,'lettura','Choose the type with which the CPU finds exactly two numbers in these four bytes.');tocca(svg,k=>{D[k]=(D[k]+1)%256;draw(0,+k)});
    function draw(u,k){const L=4/t;let s=arrowM('c2hv',PTR)+rect(20,14,36,32,'rgba(220,117,205,.2)',PTR)+tx(38,36,'a',{s:17,f:PTR,i:1})+'<path d="M56 30C100 30 150 40 150 '+(y-8)+'" fill="none" stroke="'+PTR+'" stroke-width="2" marker-end="url(#c2hv)"/>'+rect(80,y,140,hh,OBG,HDR)+tx(150,y+19,'uint'+8*t,{s:14.5,f:HDR,w:600})+tx(150,y+37,'length '+L,{s:14,f:HDR})+tx(dx+2*cw,y-12,'data, one byte per cell',{s:13,f:GRAY});
      D.forEach((v,i)=>{s+='<g class="tocca" data-t="'+i+'">'+rect(dx+i*cw,y,cw,hh,'#0d0d0d','#666')+tx(dx+i*cw+cw/2,y+29,v,{s:18,f:'#fff'})+'</g>'});const R=[];for(let i=0;i<L;i++){let v=0;for(let j=t-1;j>=0;j--)v=v*256+D[i*t+j];R.push(v);const a=dx+i*t*cw+4,b=dx+(i+1)*t*cw-4;s+='<path d="M'+a+' '+(y+hh+10)+'v8H'+b+'v-8" fill="none" stroke="'+ARR+'" stroke-width="2"/>'+tx((a+b)/2,y+hh+44,fk(v),{s:19,f:ARR,w:600})}
      svg.innerHTML=s;o.innerHTML=(L===1?'One number of 4 bytes: ':L+' numbers of '+t+(t===1?' byte':' bytes')+' each: ')+R.map(fk).join('; ')+'.<br>'+(k===undefined?'Same bits, '+(t===1?'read one by one.':'read in groups of '+t+'.'):'You added 1 to byte '+k+(D[k]===0?', which wrapped to 0':'')+'. In its number, each unit of that byte is worth '+fk(Math.pow(256,k%t))+'.');if(u)m(t===2)}
    draw();
  })();
  /* replace an element: compact layout versus list */
  (function(){
    const h=prendi('c2list');if(!h)return;const V=[2,14,3,8,5,9,1,7],W=640,H=356,cw=46,nw=136,hw=34,x0=16;let q=2;const svg=tela(W,H,'The same assignment in a compact layout and in a Python list; tap an element to replace it with 3**100','42rem'),o=out();
    h.append(legend([[HDR,'header','box'],[PTR,'pointer, or the new value','box'],[RED,'entries that must move','box']]),svg,o);const m=missione(h,'sposta','Tap the element whose replacement is the most expensive in the compact layout.');tocca(svg,t=>{q=+t;draw(1)});
    function draw(u){const n=V.length-1-q;let s=arrowM('c2lv',RED)+arrowM('c2lp',PTR)+arrowM('c2lg','#777');s+=tx(x0,18,'compact layout, before (tap an element)',{s:13.5,f:GRAY,a:'start'})+rect(x0,26,hw,36,OBG,HDR)+tx(x0+hw/2,49,'h',{s:15,f:HDR});
      V.forEach((v,i)=>{const x=x0+hw+i*cw;s+='<g class="tocca" data-t="'+i+'">'+rect(x,26,cw,36,i===q?PBG:'#0d0d0d',i===q?PTR:'#666',i===q?' stroke-width="2.5"':'')+tx(x+cw/2,49,v,{s:16,f:'#fff'})+'</g>'});
      s+=tx(x0,92,'compact layout, after: the new value needs 20 bytes',{s:13.5,f:GRAY,a:'start'})+rect(x0,100,hw,36,OBG,HDR)+tx(x0+hw/2,123,'h',{s:15,f:HDR});let x=x0+hw;V.forEach((v,i)=>{const w=i===q?nw:cw,mv=i>q;s+=rect(x,100,w,36,i===q?PBG:mv?RBG:'#0d0d0d',i===q?PTR:mv?RED:'#666')+tx(x+w/2,123,i===q?'3**100':v,{s:16,f:i===q?PTR:'#fff'});x+=w});
      s+=line(10,160,W-10,160,'#262626',1)+tx(x0,184,'Python list: an array of pointers',{s:13.5,f:GRAY,a:'start'})+rect(x0,192,hw,32,OBG,HDR)+tx(x0+hw/2,213,'h',{s:15,f:HDR});const ox=i=>x0+8+i*62;
      V.forEach((v,i)=>{const px=x0+hw+i*cw;s+='<g class="tocca" data-t="'+i+'">'+rect(px,192,cw,32,i===q?PBG:'rgba(220,117,205,.1)',PTR,i===q?' stroke-width="2.5"':'')+punto(px+cw/2,208,4,PTR)+'</g>';const a=px+cw/2,b=ox(i)+27,old=i===q;s+='<path d="M'+a+' 226C'+a+' 256 '+b+' 266 '+b+' 292" fill="none" stroke="#777" stroke-width="1.6"'+(old?' stroke-dasharray="4 4" opacity=".5"':'')+' marker-end="url(#c2lg)"/><g opacity="'+(old?.35:1)+'">'+rect(ox(i),300,54,32,'#111','#666')+tx(ox(i)+27,321,v,{s:15,f:'#fff'})+'</g>'});
      const a=x0+hw+q*cw+cw/2;s+='<path d="M'+a+' 226C'+a+' 250 568 250 568 292" fill="none" stroke="'+PTR+'" stroke-width="2.6" marker-end="url(#c2lp)"/>'+rect(520,300,104,32,PBG,PTR,' stroke-width="2"')+tx(572,321,'3**100',{s:15,f:PTR});svg.innerHTML=s;
      o.innerHTML='Compact: '+(n===0?bene('no entry moves')+', it was the last one.':male(n+(n===1?' entry moves':' entries move'))+'.')+' List: '+bene('1 pointer rewritten')+'.<br>'+(q===0?'The worst case: with a million elements, almost a million moves for one assignment. That is O(N).':'Move towards the start of the list and watch the first count.');if(u)m(q===0)}
    draw();
  })();
  /* row-major and column-major together */
  (function(){
    const h=prendi('c2order');if(!h)return;const A=[[1,2,5],[3,14,7]],W=600,H=300,svg=tela(W,H,'A 2 by 3 matrix and its data block in the two orders; tap an entry to follow it','38rem'),o=out(),vis=new Set();let q=[1,0];
    h.append(legend([[PTR,'the entry you tapped','box'],[ARR,'data block','box']]),svg,o);const m=missione(h,'ordine','Two entries sit at the same position in both orders. Tap them both.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const [i,j]=q,pr=3*i+j,pc=2*j+i,gx=(W-3*70)/2;let s='';A.forEach((r,a)=>r.forEach((v,b)=>{const k=a===i&&b===j;s+='<g class="tocca" data-t="'+a+'-'+b+'">'+rect(gx+b*70,14+a*46,70,46,k?PBG:'#0d0d0d',k?PTR:'#666',k?' stroke-width="3"':'')+tx(gx+b*70+35,43+a*46,v,{s:19,f:'#fff'})+'</g>'}));
      [['row-major: C, Python',pr,k=>[Math.floor(k/3),k%3],138],['column-major: Fortran, MATLAB, Julia',pc,k=>[k%2,Math.floor(k/2)],230]].forEach(([t,p,f,y])=>{const x0=(W-6*62)/2;s+=tx(x0,y-6,t,{s:13.5,f:GRAY,a:'start'});for(let k=0;k<6;k++){const [a,b]=f(k),on=k===p;s+='<g class="tocca" data-t="'+a+'-'+b+'">'+rect(x0+k*62,y,62,38,on?PBG:BBG,on?PTR:'#555',on?' stroke-width="3"':'')+tx(x0+k*62+31,y+25,A[a][b],{s:17,f:'#fff'})+'</g>'+tx(x0+k*62+31,y+55,k,{s:13,f:on?PTR:GRAY,w:on?700:0})}});svg.innerHTML=s;
      if(u&&pr===pc)vis.add(t2(q));o.innerHTML=cod('a['+i+','+j+']')+' = '+A[i][j]+'. Row-major position: 3 · '+i+' + '+j+' = '+pr+'. Column-major position: 2 · '+j+' + '+i+' = '+pc+'.<br>'+(pr===pc?bene('Same place')+' in both orders. Found '+Math.max(1,vis.size)+' of 2.':'The entry is the same, its address is not.');if(u)m(vis.size===2)}
    function t2(z){return z.join('-')}draw();
  })();
  /* bet on the speed-up first */
  stima($('#c2time'),{id:'c2time',q:'A million random numbers. How many times faster is <code>a.sum()</code> on the array than <code>sum(l)</code> on the list?',max:30,ini:3,vero:9,bene:1,vicino:4,su:'More than you expected.',giu:'Less than you expected: '+cod('sum')+' is a built-in written in C too, so it is not that slow.'});
  /* the axis that disappears */
  (function(){
    const h=prendi('c2axis');if(!h)return;let ax=0,c=2;const W=560,H=270,cw=62,ch=54,svg=tela(W,H,'A table with 2 rows and its sum along the chosen axis','36rem'),o=out();
    h.append(scelta('Which sum?',[[-1,'<code>a.sum()</code>'],[0,'<code>a.sum(axis=0)</code>'],[1,'<code>a.sum(axis=1)</code>']],ax,v=>{ax=v;draw(1)}),svg,S('columns of <i>a</i>',2,4,1,c,v=>{c=v;draw(1)}),o);const m=missione(h,'asse','With 3 columns, choose the axis that returns only 2 numbers.');
    function draw(u){const x0=(W-c*cw-(ax===1?110:0))/2,y0=16;let s=arrowM('c2av',PTR),tot=0;const col=Array(c).fill(0),rw=[0,0];for(let i=0;i<2;i++)for(let j=0;j<c;j++){const v=i*c+j+1;tot+=v;col[j]+=v;rw[i]+=v;s+=rect(x0+j*cw,y0+i*ch,cw,ch,BBG,'#555')+tx(x0+j*cw+cw/2-(ax===0?10:0),y0+i*ch+ch/2+6-(ax===1?8:0),v,{s:20,f:'#fff'})}
      const R=(x,y,v)=>rect(x,y,cw,46,PBG,PTR)+tx(x+cw/2,y+30,v,{s:20,f:PTR,w:600});let res;
      if(ax===0){for(let j=0;j<c;j++){const x=x0+j*cw+cw/2+14;s+=line(x,y0+10,x,y0+2*ch+22,PTR,2.4,' marker-end="url(#c2av)"')+R(x0+j*cw,y0+2*ch+34,col[j])}res='['+col.join(', ')+']'}
      else if(ax===1){for(let i=0;i<2;i++){const y=y0+i*ch+ch/2+14;s+=line(x0+10,y,x0+c*cw+32,y,PTR,2.4,' marker-end="url(#c2av)"')+R(x0+c*cw+44,y0+i*ch+4,rw[i])}res='['+rw.join(', ')+']'}
      else{s+=line(W/2,y0+2*ch+4,W/2,y0+2*ch+24,PTR,2.4,' marker-end="url(#c2av)"')+R(W/2-cw/2,y0+2*ch+34,tot);res=String(tot)}
      s+=tx(W/2,H-14,'shape (2, '+c+')  →  '+(ax===0?'('+c+',)':ax===1?'(2,)':'a single number'),{s:14.5,f:GRAY});svg.innerHTML=s;o.innerHTML=(ax===0?'Along axis 0, down the rows: '+res+'. The 2 disappears from the shape.':ax===1?'Along axis 1, across the columns: '+res+'. The '+c+' disappears from the shape.':'Every element: '+res+'. Both axes disappear.');if(u)m(c===3&&ax===1)}
    draw();
  })();
  /* how many angles look like a circle */
  (function(){
    const h=prendi('c2arc');if(!h)return;let n=4;const W=330,H=316,L0=44,B0=282,Sz=250,X=v=>L0+v*Sz,Y=v=>B0-v*Sz,svg=tela(W,H,'Quarter of a circle drawn with straight segments between equally spaced angles','23rem'),o=out();
    h.append(legend([[YEL,'plt.plot(xs, ys)'],['#777','true arc','dash']]),svg,S('num_points',2,30,1,n,v=>{n=v;draw(1)}),o);const m=missione(h,'arco','Find the smallest number of points whose line is less than 0.01 shorter than the true arc, π/2.');
    function draw(u){let s=rect(X(0),Y(1),Sz,Sz,'none','#444');[0,.5,1].forEach(v=>{s+=tx(X(v),B0+20,v,{s:13,f:GRAY})+(v?tx(L0-9,Y(v)+5,v,{s:13,f:GRAY,a:'end'}):'')});s+='<path d="M'+X(1)+' '+Y(0)+'A'+Sz+' '+Sz+' 0 0 0 '+X(0)+' '+Y(1)+'" fill="none" stroke="#777" stroke-width="2" stroke-dasharray="5 5"/>';const P=[];for(let k=0;k<n;k++){const t=Math.PI/2*k/(n-1);P.push([Math.cos(t),Math.sin(t)])}
      s+='<path d="'+P.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')+'" fill="none" stroke="'+YEL+'" stroke-width="3"/>'+P.map(p=>punto(X(p[0]),Y(p[1]),n>16?3.5:5.5,YEL)).join('');svg.innerHTML=s;const l=2*(n-1)*Math.sin(Math.PI/4/(n-1)),d=Math.PI/2-l;
      o.innerHTML=n-1+(n===2?' segment':' segments')+', total length '+num(l.toFixed(4))+'. The arc is π/2 = 1.5708.<br>Missing: '+(d<.01?bene(d.toFixed(4)):male(d.toFixed(4)))+'.';if(u)m(n===6)}
    draw();
  })();
};

/* ================= Lesson 3 ================= */
STELLE[3]=['pigreco','maschera','booleani','copie','regole','fetta','vista','sfida|cp|cambia'];
VIVO[3]=function(){
  /* throw the points yourself */
  (function(){
    const h=prendi('c3mc');if(!h)return;let r=lcg(31415),n=0,k=0,giro=0;const V=[],box=el('div'),cv=el('canvas'),o=out();box.style.cssText='width:100%;max-width:23rem';cv.width=cv.height=720;cv.style.cssText='width:100%;height:auto;display:block';cv.setAttribute('role','img');cv.setAttribute('aria-label','Random points in the unit square, coloured by whether they fall inside the quarter circle');box.append(cv);
    const sv=tela(560,170,'The estimate of pi as points are added','36rem'),bs=[10,100,1000].map(d=>{const b=btn('+'+fk(d)+' points');b.onclick=()=>{lancia(d);draw(1)};return b}),z=btn('New sample');z.onclick=()=>{giro++;r=lcg(31415+977*giro);n=k=0;V.length=0;sfondo();lancia(100);draw()};
    h.append(legend([[BLUE,'inside: x² + y² ≤ 1','dot'],['#777','outside','dot'],[YEL,'quarter circle, and the estimate']]),box,riga(...bs,z),sv,o);const m=missione(h,'pigreco','With at least 1,000 points, get an estimate less than 0.01 away from π.');const cx=cv.getContext('2d'),mm=50,Q=720-2*mm;
    function sfondo(){if(!cx)return;cx.fillStyle='#000';cx.fillRect(0,0,720,720)}
    function lancia(d){d=Math.min(d,20000-n);for(let i=0;i<d;i++){const x=r(),y=r(),s=x*x+y*y<=1;n++;if(s)k++;if(cx){cx.fillStyle=s?BLUE:'#666';cx.beginPath();cx.arc(mm+x*Q,mm+Q-y*Q,n<=200?7:n<=2000?4:2.4,0,7);cx.fill()}if(n<200||n%20===0)V.push([n,4*k/n])}}
    function draw(u){if(cx){cx.strokeStyle='#bbb';cx.lineWidth=2;cx.strokeRect(mm,mm,Q,Q);cx.strokeStyle=YEL;cx.lineWidth=5;cx.beginPath();cx.arc(mm,mm+Q,Q,-Math.PI/2,0);cx.stroke()}
      const X=v=>52+(Math.log10(v)-1)/(Math.log10(20000)-1)*490,Y=v=>12+(3.6-clamp(v,2.7,3.6))/.9*118;let s='';[2.8,3,3.2,3.4].forEach(v=>{s+=line(52,Y(v),542,Y(v),'#1d1d1d',1)+tx(44,Y(v)+5,v.toFixed(1),{s:13,f:GRAY,a:'end'})});[10,100,1000,10000].forEach(v=>{s+=tx(X(v),150,fk(v),{s:13,f:GRAY})});s+=line(52,Y(Math.PI),542,Y(Math.PI),'#fff',1.4,' stroke-dasharray="5 4"')+tx(538,Y(Math.PI)-7,'π',{s:15,f:'#fff',a:'end'})+'<path d="'+V.filter(p=>p[0]>=10).map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')+'" fill="none" stroke="'+YEL+'" stroke-width="2"/>'+punto(X(Math.max(10,n)),Y(4*k/n),5,YEL);sv.innerHTML=s+tx(297,168,'number of points (log scale)',{s:13,f:GRAY});
      bs.forEach(b=>{b.disabled=n>=20000});const e=4*k/n,d=Math.abs(e-Math.PI);o.innerHTML=K('\\piest = 4\\cdot '+k+'/'+n+' = '+e.toFixed(4))+', off by '+(d<.01?bene(d.toFixed(4)):num(d.toFixed(4)))+' from π.<br>'+(n>=20000?'That is the limit of this figure: start a new sample.':n<1000?'With few points the estimate jumps around.':'The jumps get smaller, slowly.');if(u)m(n>=1000&&d<.01)}
    sfondo();lancia(100);draw();
  })();
  /* eight points you can drag, with the arrays under them */
  (function(){
    const h=prendi('c3mask');if(!h)return;const px=[.12,.85,.40,.93,.55,.20,.71,.66],py=[.30,.62,.77,.45,.18,.95,.60,.40],W=640,H=470,Sz=230,X=v=>205+v*Sz,Y=v=>12+Sz-v*Sz,svg=tela(W,H,'Eight points to drag and the arrays numpy computes from them','42rem'),o=out();let q=null;svg.style.touchAction='none';
    h.append(legend([[BLUE,'True','box'],['#777','False','box'],[PTR,'count','box'],[YEL,'estimate','box']]),svg,o);const m=missione(h,'maschera','Drag the points until the estimate is exactly 3.5.');
    svg.addEventListener('pointerdown',e=>{const [x,y]=svgPoint(svg,e,W,H);let b=null,d=26;px.forEach((_,i)=>{const z=Math.hypot(X(px[i])-x,Y(py[i])-y);if(z<d){d=z;b=i}});q=b;if(q!==null){try{svg.setPointerCapture(e.pointerId)}catch(z){}}});svg.addEventListener('pointermove',e=>{if(q===null)return;const [x,y]=svgPoint(svg,e,W,H);px[q]=Math.round(clamp((x-205)/Sz,0,1)*100)/100;py[q]=Math.round(clamp((12+Sz-y)/Sz,0,1)*100)/100;draw(1)});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{q=null}));
    function draw(u){const R=px.map((x,i)=>x*x+py[i]*py[i]),I=R.map(v=>v<=1+1e-12),k=I.filter(Boolean).length;let s=rect(X(0),Y(1),Sz,Sz,'none','#888')+'<path d="M'+X(1)+' '+Y(0)+'A'+Sz+' '+Sz+' 0 0 0 '+X(0)+' '+Y(1)+'" fill="none" stroke="'+YEL+'" stroke-width="2.6"/>';
      px.forEach((x,i)=>{s+=punto(X(x),Y(py[i]),12,I[i]?BLUE:'#777',' stroke="'+(q===i?'#fff':'#000')+'" stroke-width="2" style="cursor:grab"')+tx(X(x),Y(py[i])+5,i,{s:13,f:'#000',w:700})});const lx=150,cw=60,ch=32,y0=278;for(let j=0;j<8;j++)s+=tx(lx+j*cw+cw/2,y0-9,j,{s:13,f:q===j?'#fff':GRAY,w:q===j?700:0});
      [['pxs',px.map(v=>v.toFixed(2))],['pys',py.map(v=>v.toFixed(2))],['pxs**2 + pys**2',R.map(v=>v.toFixed(4))],['… &lt;= 1',I.map(b=>b?'True':'False')]].forEach((r,i)=>{const y=y0+i*ch;s+=mono(lx-10,y+21,r[0],{s:13.5,a:'end',f:'#fff'});r[1].forEach((v,j)=>{s+=rect(lx+j*cw,y,cw,ch,i===3?(I[j]?'rgba(88,196,221,.28)':'#111'):q===j?'#1c1c1c':'#0d0d0d','#3a3a3a')+mono(lx+j*cw+cw/2,y+21,v,{s:13.5,a:'middle',f:i===3?(I[j]?BLUE:'#8a8a8a'):'#eee'})})});
      const y=y0+4*ch+28;s+=mono(lx-10,y,'np.sum(…)',{s:13.5,a:'end',f:'#fff'})+tx(lx,y,k+'   (each True counts as 1)',{s:15,a:'start',f:PTR})+mono(lx-10,y+27,'4 * ninside / 8',{s:13.5,a:'end',f:'#fff'})+tx(lx,y+27,(4*k/8).toFixed(1),{s:17,a:'start',f:YEL,w:600});svg.innerHTML=s;
      o.innerHTML=k+' of 8 points are inside, so the estimate is '+num((k/2).toFixed(1))+'. With 8 points it can only move in steps of 0.5.';if(u)m(k===7)}
    draw();
  })();
  /* operators, cell by cell */
  (function(){
    const h=prendi('c3same');if(!h)return;const A=[[3,4,0],[1,2,2]],B=[[1,3,2],[2,5,1]],OP={'*':(a,b)=>a*b,'+':(a,b)=>a+b,'**':(a,b)=>Math.pow(a,b),'>':(a,b)=>a>b,'==':(a,b)=>a===b};let op='*',q=[0,1];const W=620,H=150,svg=tela(W,H,'Two arrays of shape (2, 3) combined element by element; tap a result','40rem'),o=out();
    h.append(scelta('Operator',Object.keys(OP).map(k=>[k,'<code>'+k.replace('>','&gt;')+'</code>']),op,v=>{op=v;draw(1)}),legend([[ARR,'a','box'],[LST,'b','box'],[PTR,'result','box']]),svg,o);const m=missione(h,'booleani','Choose an operator that turns two arrays of numbers into an array of booleans.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const C=A.map((r,i)=>r.map((v,j)=>OP[op](v,B[i][j]))),bo=typeof C[0][0]==='boolean',cw=48,ch=44,y=26,fl=(c,bg)=>(i,j)=>i===q[0]&&j===q[1]?bg:'#0d0d0d';let s=grid(12,y,A,{f:ARR,cw,ch,s:17,fill:fl(ARR,'rgba(88,196,221,.35)')})+tx(182,y+ch+7,op.replace('>','&gt;'),{s:22,f:'#fff'})+grid(208,y,B,{f:LST,cw,ch,s:17,fill:fl(LST,'rgba(202,163,232,.35)')})+tx(378,y+ch+7,'→',{s:22,f:'#fff'}),w=66;
      C.forEach((r,i)=>r.forEach((v,j)=>{const on=i===q[0]&&j===q[1];s+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(404+j*w,y+i*ch,w,ch,on?'rgba(220,117,205,.45)':PBG,on?PTR:'#555',on?' stroke-width="2.6"':'')+tx(404+j*w+w/2,y+i*ch+28,bo?(v?'True':'False'):v,{s:bo?15:18,f:'#fff'})+'</g>'}));svg.innerHTML=s+tx(84,y+2*ch+22,'(2, 3)',{s:13,f:GRAY})+tx(280,y+2*ch+22,'(2, 3)',{s:13,f:GRAY})+tx(503,y+2*ch+22,'(2, 3)',{s:13,f:GRAY});
      const [i,j]=q,v=C[i][j];o.innerHTML='Row '+i+', column '+j+': '+A[i][j]+' '+op.replace('>','&gt;')+' '+B[i][j]+' → '+(bo?(v?'True':'False'):v)+'.<br>'+(bo?'Comparisons work cell by cell too: the answer is six booleans, not one.':'Each result only looks at the two numbers in its own position.');if(u)m(bo)}
    draw();
  })();
  /* virtual copies */
  (function(){
    const h=prendi('c3bc');if(!h)return;const a=[[3,4,0],[1,2,2]],CS=[{l:'a * 3',A:a,dA:()=>false,B:[[3,3,3],[3,3,3]],dB:(i,j)=>i>0||j>0,sA:'(2, 3)',sB:'scalar → (2, 3)'},{l:'a * b',A:a,dA:()=>false,B:[[2,4,0],[2,4,0]],dB:i=>i>0,sA:'(2, 3)',sB:'(3,) → (2, 3)'},{l:'c * b',A:[[3,3,3],[1,1,1]],dA:(i,j)=>j>0,B:[[2,4,0],[2,4,0]],dB:i=>i>0,sA:'(2, 1) → (2, 3)',sB:'(3,) → (2, 3)'}];let k=1,q=[1,1];const W=620,H=156,svg=tela(W,H,'Broadcasting: stored cells are solid, virtual copies are dashed; tap a result','40rem'),o=out();
    h.append(scelta('Expression, with <code>a</code> of shape (2, 3), <code>b = [2, 4, 0]</code>, <code>c = [[3], [1]]</code>',CS.map((c,i)=>[i,'<code>'+c.l+'</code>']),k,v=>{k=v;draw(1)}),legend([[ARR,'first operand','box'],[LST,'second operand','box'],['#777','virtual copy, never stored','dash'],[PTR,'result','box']]),svg,o);const m=missione(h,'copie','Tap a result that is computed from two virtual copies, one on each side.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const c=CS[k],[i,j]=q,cw=50,ch=44,y=18,gr=(x,V,col,d)=>V.map((r,a)=>r.map((v,b)=>{const on=a===i&&b===j,vi=d(a,b);return rect(x+b*cw+1,y+a*ch+1,cw-2,ch-2,on?(col===ARR?'rgba(88,196,221,.35)':'rgba(202,163,232,.35)'):'#0d0d0d',vi?'#777':col,vi?' stroke-dasharray="4 4"':' stroke-width="1.6"')+tx(x+b*cw+cw/2,y+a*ch+28,v,{s:17,f:vi?'#8a8a8a':'#fff'})}).join('')).join('');
      let s=gr(12,c.A,ARR,c.dA)+tx(186,y+ch+8,'*',{s:24,f:'#fff'})+gr(210,c.B,LST,c.dB)+tx(384,y+ch+7,'=',{s:22,f:'#fff'});c.A.forEach((r,a)=>r.forEach((v,b)=>{const on=a===i&&b===j;s+='<g class="tocca" data-t="'+a+'-'+b+'">'+rect(410+b*64,y+a*ch,64,ch,on?'rgba(220,117,205,.45)':PBG,on?PTR:'#555',on?' stroke-width="2.6"':'')+tx(442+b*64,y+a*ch+28,v*c.B[a][b],{s:18,f:'#fff'})+'</g>'}));
      svg.innerHTML=s+tx(87,y+2*ch+24,c.sA,{s:13.5,f:GRAY})+tx(285,y+2*ch+24,c.sB,{s:13.5,f:GRAY})+tx(506,y+2*ch+24,'(2, 3)',{s:13.5,f:GRAY});const va=c.dA(i,j),vb=c.dB(i,j);
      o.innerHTML=c.A[i][j]+' · '+c.B[i][j]+' = '+c.A[i][j]*c.B[i][j]+'.<br>'+(va&&vb?bene('Two virtual copies')+': neither number is stored at that position.':va||vb?'The '+(va?'first':'second')+' number is a virtual copy, the other one is really stored there.':'Both numbers are really stored there.');if(u)m(va&&vb)}
    draw();
  })();
  /* build two shapes and see if they broadcast */
  (function(){
    const h=prendi('c3rules');if(!h)return;let A=[0,2,3],B=[0,0,2];const W=560,H=280,svg=tela(W,H,'Two shapes aligned on the right and the shape of the result; tap a size to change it','36rem'),o=out(),b1=btn('Load the slides\' example');b1.onclick=()=>{A=[3,2,1];B=[0,2,4];draw(1)};const b2=btn('Back to the error');b2.onclick=()=>{A=[0,2,3];B=[0,0,2];draw(1)};
    h.append(legend([[HDR,'missing axis: a 1 is added in front','box'],[VW,'size 1: stretched','box'],[RED,'incompatible','box'],[PTR,'result','box']]),svg,riga(b1,b2),o);const m=missione(h,'regole','(2, 3) and (2,) give an error. Change only <code>b</code> until the result is (2, 3).');
    tocca(svg,t=>{const [r,c]=t.split('-').map(Number),V=r?B:A,nx=(V[c]+1)%5;V[c]=nx;if(nx===0){if(c===2)V[2]=1;else for(let i=0;i<c;i++)V[i]=0}else for(let i=c+1;i<3;i++)if(!V[i])V[i]=1;draw(1)});
    const sh=V=>{const z=V.filter(x=>x);return '('+z.join(', ')+(z.length===1?',':'')+')'};
    function draw(u){const cx=230,cw=92,x=c=>cx+c*cw,mx=[0,1,2].map(c=>Math.max(A[c]||1,B[c]||1)),used=[0,1,2].map(c=>A[c]||B[c]),bad=[0,1,2].map(c=>{const a=A[c]||1,b=B[c]||1;return a!==b&&a!==1&&b!==1}),err=bad.some(Boolean);let s=tx(cx+1.5*cw-10,18,'axes, aligned on the right',{s:13,f:GRAY});
      [['a',A],['b',B]].forEach(([n,V],r)=>{const y=32+r*76;s+=mono(cx-20,y+31,n+'  '+sh(V),{s:15,a:'end',f:'#fff'});[0,1,2].forEach(c=>{const v=V[c],av=used[c],st=bad[c]?RED:!v&&av?HDR:v===1&&mx[c]>1?VW:v?'#999':'#333';s+='<g class="tocca" data-t="'+r+'-'+c+'">'+rect(x(c),y,cw-14,46,bad[c]?RBG:!v&&av?OBG:v===1&&mx[c]>1?TBG:'#0d0d0d',st,(v?'':' stroke-dasharray="4 4"')+' stroke-width="2" rx="6"')+tx(x(c)+(cw-14)/2,y+30,v||(av?'1':'·'),{s:19,f:st===RED?RED:v?'#fff':av?HDR:'#666'})+'</g>'+(!bad[c]&&av&&(v||1)===1&&mx[c]>1?tx(x(c)+(cw-14)/2,y+63,'→ '+mx[c],{s:13,f:VW}):'')})});
      s+=line(40,190,W-40,190,'#333',1)+mono(cx-20,231,'a + b',{s:15,a:'end',f:'#fff'});[0,1,2].forEach(c=>{if(used[c])s+=rect(x(c),200,cw-14,46,bad[c]?RBG:PBG,bad[c]?RED:PTR,' stroke-width="2" rx="6"')+tx(x(c)+(cw-14)/2,230,bad[c]?'✕':mx[c],{s:19,f:bad[c]?RED:PTR,w:600})});svg.innerHTML=s;const R=mx.filter((_,c)=>used[c]);
      o.innerHTML=err?male('Error')+': on '+(bad.filter(Boolean).length>1?'some axes':'one axis')+' the sizes differ and neither is 1.':bene('Works')+': the result has shape ('+R.join(', ')+(R.length===1?',':'')+').<br>Tap a size to change it. An empty slot means that the array does not have that axis.';if(u)m(!err&&sh(A)==='(2, 3)'&&R.join()==='2,3')}
    draw();
  })();
  /* slices by hand */
  (function(){
    const h=prendi('c3idx');if(!h)return;const A=[6,2,8,1,7,3];let a=0,b=5,c=2;const W=580,H=170,cw=78,x0=(W-6*cw)/2,svg=tela(W,H,'An array of six elements and the ones picked by the slice','38rem'),o=out(),f=v=>v===6?'end':String(v);
    h.append(legend([[TEAL,'picked by the slice','box']]),svg,S('start',0,5,1,a,v=>{a=v;draw(1)}),S('stop (excluded)',0,6,1,b,v=>{b=v;draw(1)}),S('step',-3,3,1,c,v=>{c=v;draw(1)}),o);const m=missione(h,'fetta','Set the slice that returns [8, 7].');
    function draw(u){const P=[];if(c>0)for(let i=a;i<b;i+=c)P.push(i);else if(c<0)for(let i=a;i>b;i+=c)P.push(i);let s='';A.forEach((v,i)=>{const k=P.indexOf(i),on=k>=0;s+=tx(x0+i*cw+cw/2,18,i,{s:14,f:GRAY})+rect(x0+i*cw+2,28,cw-4,56,on?'rgba(92,208,179,.35)':'#0d0d0d',on?TEAL:'#555',on?' stroke-width="2.6" rx="5"':' rx="5"')+tx(x0+i*cw+cw/2,63,v,{s:22,f:'#fff'})+(on?tx(x0+i*cw+cw/2,106,(k+1)+(k===0?'st':k===1?'nd':k===2?'rd':'th'),{s:13.5,f:TEAL}):'')});
      s+=mono(W/2,150,c===0?'ValueError: slice step cannot be zero':'→ ['+P.map(i=>A[i]).join(', ')+']',{s:18,a:'middle',f:c===0?RED:'#fff'});svg.innerHTML=s;const r=P.map(i=>A[i]).join();
      o.innerHTML=cod('a['+a+':'+b+':'+c+']')+(c===0?': the step says how far to jump, so it cannot be 0.':P.length?': start at position '+a+', jump by '+neg(c)+', stop before '+b+'.':c>0?': empty, because the start is not before the stop.':': empty, because with a negative step the start must come after the stop.');if(u)m(r==='8,7')}
    draw();
  })();
  /* write into b and look at a */
  (function(){
    const h=prendi('c3view');if(!h)return;let t=0,A,Bv;const vis=new Set(),src=[0,2,4],W=460,H=250,cw=62,ax=(W-5*cw)/2+14,bx=ax+cw,svg=tela(W,H,'The array a and the array b taken from it; tap a cell of b to write 999','30rem'),o=out(),r=btn('Start again'),TT=['a[0:5:2]','a[[0, 2, 4]]','a[a % 2 == 0]'];const az=()=>{A=[0,1,2,3,4];Bv=[0,2,4]};az();r.onclick=()=>{az();draw()};
    h.append(scelta('How do you take elements 0, 2 and 4?',[[0,'slice'],[1,'list of positions'],[2,'boolean mask']],t,v=>{t=v;az();draw()}),legend([[VW,'view: a window on the data of a','box'],[ARR,'independent copy','box'],[PTR,'written by you','box']]),svg,riga(r),o);const m=missione(h,'vista','Write into <code>b</code> with all three kinds of index. Which one also changes <code>a</code>?');
    tocca(svg,k=>{k=+k;if(t===0)A[src[k]]=999;Bv[k]=999;vis.add(t);draw(1)});
    function draw(u){const vw=t===0,val=k=>vw?A[src[k]]:Bv[k];let s=mono(W/2,20,'b = '+TT[t],{s:16,a:'middle',f:'#fff'});src.forEach((j,k)=>{const x1=bx+k*cw+cw/2,x2=ax+j*cw+cw/2;s+=vw?line(x1,166,x2,92,VW,3):line(x1,162,x2,t===2?114:96,'#555',1.4,' stroke-dasharray="4 4"')});
      s+=mono(ax-12,76,'a',{s:18,a:'end',f:'#fff'});A.forEach((v,j)=>{const w=v===999;s+=rect(ax+j*cw,50,cw,42,w?PBG:'#0d0d0d',w?PTR:'#666',w?' stroke-width="2.6"':'')+tx(ax+j*cw+cw/2,77,v,{s:18,f:w?PTR:'#fff'})+(t===2?mono(ax+j*cw+cw/2,109,j%2?'False':'True',{s:13,a:'middle',f:j%2?'#777':BLUE}):'')});
      s+=mono(bx-12,192,'b',{s:18,a:'end',f:'#fff'});[0,1,2].forEach(k=>{const w=val(k)===999;s+='<g class="tocca" data-t="'+k+'">'+rect(bx+k*cw,166,cw,42,w?PBG:vw?TBG:BBG,w?PTR:vw?VW:ARR,w?' stroke-width="2.6"':'')+tx(bx+k*cw+cw/2,193,val(k),{s:18,f:w?PTR:'#fff'})+'</g>'});svg.innerHTML=s+tx(W/2,236,'tap a cell of b to write 999 into it',{s:13.5,f:GRAY});
      const wr=Bv.includes(999);o.innerHTML=(wr?(vw?male('a changed too')+': b has no data of its own.':bene('a is untouched')+': b has its own data.'):cod('b.base is a')+' → '+(vw?'True: b is a view.':'False: b is a copy.'))+'<br>Kinds of index tried: '+vis.size+' of 3.';if(u)m(vis.size===3)}
    draw();
  })();
};

/* ================= Lesson 4 ================= */
STELLE[4]=['nove','anno','cubo','riparti','delta','strada','sfida|cp|monetine'];
VIVO[4]=function(){
  const sc=.78,GX=v=>(G4.P[v][0]-190)*sc+18,GY=v=>(G4.P[v][1]-215)*sc+30,V=Object.keys(G4.cost).map(Number),C=G4.cost,loc=v=>G4.nb[v].every(w=>C[w]>C[v]);
  const grafo=(o)=>{let s='';G4.E.forEach(([a,b])=>{s+=line(GX(a).toFixed(1),GY(a).toFixed(1),GX(b).toFixed(1),GY(b).toFixed(1),'#555',2)});if(o.sotto)s+=o.sotto;
    V.forEach(v=>{const gl=v===9,l=loc(v),[dx,dy]=G4.L[v];s+='<g'+(o.tap?' class="tocca" data-t="'+v+'"':'')+'>'+punto(GX(v),GY(v),o.qui===v?20:16,o.qui===v?ORG:o.fill?o.fill(v):'#111',' stroke="'+(gl?PINK:l?PUR:'#bbb')+'" stroke-width="'+(gl||l?3.6:1.5)+'"')+tx(GX(v).toFixed(1),(GY(v)+5).toFixed(1),v,{s:15,f:o.qui===v?'#000':'#fff',w:600})+'</g>'+lbl((GX(v)+dx*sc*1.45).toFixed(1),(GY(v)+dy*sc*1.45+5).toFixed(1),o.lab?o.lab(v):C[v].toFixed(1),YEL,{s:15,w:600})});return s+(o.sopra||'')};
  /* you are greedy */
  (function(){
    const h=prendi('c4walk');if(!h)return;let x=12,last=null,passi=0,prove=0,via=[12];const svg=tela(680,510,'Graph of 13 configurations with their costs; the orange one is where the search is now','42rem'),o=out(),b=pieno('Propose a random neighbour'),r=btn('Start again from 12');
    b.onclick=()=>{const n=G4.nb[x],y=n[Math.floor(Math.random()*n.length)],ok=C[y]<=C[x];last=[x,y,ok];prove++;if(ok){x=y;passi++;via.push(y)}draw(1)};const da=v=>{x=v;last=null;passi=prove=0;via=[v];draw()};r.onclick=()=>da(12);
    h.append(legend([[YEL,'cost','box'],[ORG,'where you are','dot'],[GRN,'accepted'],[RED,'rejected'],[PUR,'local minimum','ring'],[PINK,'global minimum','ring']]),svg,riga(b,r),o);const m=missione(h,'nove','Get greedy to the global minimum, 9. If it gets stuck, start again from any circle you tap.');tocca(svg,t=>da(+t));
    function draw(u){let s='';for(let i=1;i<via.length;i++)s+=line(GX(via[i-1]).toFixed(1),GY(via[i-1]).toFixed(1),GX(via[i]).toFixed(1),GY(via[i]).toFixed(1),GRN,5);let e='';if(last){const [a,c,ok]=last,x1=GX(a),y1=GY(a),x2=GX(c),y2=GY(c),L=Math.hypot(x2-x1,y2-y1),q=ok?GRN:RED;e='<defs>'+arrowDef('c4w1',q)+'</defs>'+line((x1+(x2-x1)/L*21).toFixed(1),(y1+(y2-y1)/L*21).toFixed(1),(x2-(x2-x1)/L*26).toFixed(1),(y2-(y2-y1)/L*26).toFixed(1),q,3.4,(ok?'':' stroke-dasharray="6 5"')+' marker-end="url(#c4w1)"')}
      svg.innerHTML=grafo({qui:x,sotto:s,sopra:e,tap:1});const fermo=loc(x);o.innerHTML=(last?'Proposal: from '+last[0]+' to '+last[1]+', cost '+C[last[0]].toFixed(1)+' → '+C[last[1]].toFixed(1)+': '+(last[2]?bene('accepted'):male('rejected'))+'.':'You are at '+x+', cost '+C[x].toFixed(1)+'.')+'<br>'+(x===9&&!passi?'You started on the global minimum: try from another circle.':x===9?bene('The global minimum')+', after '+passi+(passi===1?' accepted move.':' accepted moves.'):fermo?male('Stuck')+' at a local minimum: every neighbour costs more, so every proposal will be rejected.':'At least one neighbour is cheaper: go on.');if(u)m(x===9&&passi>0)}
    draw();
  })();
  /* 2^n on a time line */
  (function(){
    const h=prendi('c4grow');if(!h)return;let n=30,g=9;const W=640,H=150,Y0=365.25*86400,L=[[-6,'1 µs'],[-3,'1 ms'],[0,'1 s'],[Math.log10(86400),'1 day'],[Math.log10(Y0),'1 year'],[Math.log10(Y0*1e3),'1,000 years'],[Math.log10(Y0*13.8e9),'age of the universe']],X=v=>40+(clamp(v,-9,19)+9)/28*560,svg=tela(W,H,'Time needed to check all binary strings of length n, on a logarithmic line','42rem'),o=out();
    const nu=(v,u)=>v+' '+u+(v==='1'?'':'s'),T=t=>t<1e-9?fe(t*1e9,3)+' ns':t<1e-6?fe(t*1e9,1)+' ns':t<1e-3?fe(t*1e6,1)+' µs':t<1?fe(t*1e3,1)+' ms':t<60?fe(t,1)+' s':t<3600?nu(fe(t/60,1),'minute'):t<86400?nu(fe(t/3600,1),'hour'):t<Y0?nu(fe(t/86400,1),'day'):t<Y0*1e6?nu(t<Y0*100?fe(t/Y0,1):fk(t/Y0),'year'):t<Y0*1e9?fe(t/Y0/1e6,1)+' million years':fe(t/Y0/1e9,1)+' billion years';
    h.append(svg,S('length n',10,80,1,n,v=>{n=v;draw(1)}),S('strings per second',6,15,1,g,v=>{g=v;draw(1)},v=>'10'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.floor(v/10)].replace('⁰','')+'⁰¹²³⁴⁵⁶⁷⁸⁹'[v%10]),o);const m=missione(h,'anno','At a billion strings per second (10⁹), find the first n that takes more than a year.');
    function draw(u){const t=Math.pow(2,n)/Math.pow(10,g),l=Math.log10(t),y=66;let s=line(40,y,600,y,'#666',2);L.forEach(([v,a],i)=>{s+=line(X(v),y-8,X(v),y+8,'#aaa',1.5)+tx(X(v),i%2?y+30:y-16,a,{s:13.5,f:GRAY})});s+=rect(40,y-4,X(l)-40,8,t>Y0?RED:BLUE,null,' rx="4"')+punto(X(l),y,10,t>Y0?RED:BLUE,' stroke="#000" stroke-width="2"');svg.innerHTML=s+tx(W/2,132,'each step to the right multiplies the time (logarithmic scale)',{s:13.5,f:GRAY});
      o.innerHTML='2<sup>'+n+'</sup> = '+(n<54?fk(Math.pow(2,n)):'about '+fe(Math.pow(2,n)/Math.pow(10,Math.floor(n*Math.log10(2))),1)+' · 10<sup>'+Math.floor(n*Math.log10(2))+'</sup>')+' strings: '+(t>Y0?male(T(t)):num(T(t)))+'.<br>A computer 1,000 times faster only buys you 10 more bits.';if(u)m(g===9&&n===55)}
    draw();
  })();
  /* walk on the cube */
  (function(){
    const h=prendi('c4cube');if(!h)return;let x='000',via=['000'],msg='';const W=440,H=310,P={'000':[90,240],'100':[260,240],'010':[90,96],'110':[260,96],'001':[180,284],'101':[350,284],'011':[180,140],'111':[350,140]},ks=Object.keys(P),df=(a,b)=>[0,1,2].filter(i=>a[i]!==b[i]),svg=tela(W,H,'The eight binary strings of length 3; tap a neighbour to move there','28rem'),o=out(),r=btn('Back to 000');r.onclick=()=>{x='000';via=['000'];msg='';draw()};
    h.append(legend([[ORG,'where you are','box'],[PINK,'its three neighbours, with the flipped bit','box']]),svg,riga(r),o);const m=missione(h,'cubo','From 000 reach 111 in the smallest number of moves.');tocca(svg,t=>{const d=df(x,t).length;if(d===1){x=t;via.push(t);msg=''}else if(d)msg=t+' differs from '+x+' in '+d+' bits: it is not a neighbour.';draw(1)});
    function draw(u){let s='';ks.forEach(a=>ks.forEach(b=>{if(a<b&&df(a,b).length===1){const hi=a===x||b===x;s+=line(P[a][0],P[a][1],P[b][0],P[b][1],hi?PINK:'#444',hi?3.4:1.8)}}));for(let i=1;i<via.length;i++)s+=line(P[via[i-1]][0],P[via[i-1]][1],P[via[i]][0],P[via[i]][1],ORG,5);
      ks.forEach(a=>{const q=a===x,nb=df(a,x).length===1,[X,Y]=P[a];s+='<g class="tocca" data-t="'+a+'">'+rect(X-34,Y-19,68,38,q?ORG:'#111',q?ORG:nb?PINK:'#777',' rx="7"'+(nb?' stroke-width="2.4"':''))+mono(X,Y+7,a.split('').map((b,i)=>'<tspan'+(nb&&b!==x[i]?' style="fill:'+PINK+';font-weight:700"':'')+'>'+b+'</tspan>').join(''),{s:19,a:'middle',f:q?'#000':'#fff'})+'</g>'});svg.innerHTML=s;const k=via.length-1;
      o.innerHTML=(msg?male(msg):'Moves so far: '+k+'.')+'<br>'+(x==='111'?(k===3?bene('Three moves')+': the strings differ in three bits, and each move changes one.':'You made it, but not by the shortest way: the two strings differ in only 3 bits.'):'Every string has exactly 3 neighbours, out of 8 strings. With 1,000 bits it would have 1,000.');if(u)m(x==='111'&&k===3)}
    draw();
  })();
  /* restarts for real, over the exact probabilities */
  (function(){
    const h=$('#c4restart');if(!h)return;const n={4:0,6:0,9:0};let T=0,pr=0,ult=null;const box=el('div','w'),svg=tela(560,170,'Where the restarts ended','36rem'),o=out();
    const uno=()=>{const v0=1+Math.floor(Math.random()*13);let v=v0;while(!loc(v)){const w=G4.nb[v][Math.floor(Math.random()*G4.nb[v].length)];if(C[w]<=C[v])v=w}T++;if(v===9&&!pr)pr=T;n[v]++;ult=[v0,v]};const bs=[[1,'Run one restart'],[10,'Run 10']].map(([k,t],i)=>{const b=i?btn(t):pieno(t);b.onclick=()=>{for(let j=0;j<k;j++)uno();draw(1)};return b}),z=btn('Clear');z.onclick=()=>{n[4]=n[6]=n[9]=T=pr=0;ult=null;draw()};
    box.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:1rem';box.append(el('p','ptq','Now try it: each restart begins from a random configuration'),svg,riga(...bs,z),o);h.append(box);const m=missione(box,'riparti','Run at least 40 restarts and compare your share of 9s with the exact 38%.');
    function draw(u){let s='';[[9,'9, global',PINK],[6,'6, local',PUR],[4,'4, local',PUR]].forEach(([k,t,c],i)=>{const y=12+i*44,w=T?n[k]/T*330:0;s+=tx(118,y+22,t,{s:15,a:'end',f:'#fff'})+rect(130,y,330,32,'#151515',null,' rx="5"')+rect(130,y,w,32,c,null,' rx="5"')+tx(474,y+22,n[k],{s:15,a:'start',f:'#fff'})});svg.innerHTML=s+line(130+330*5/13,4,130+330*5/13,50,'#fff',2,' stroke-dasharray="4 4"')+tx(130+330*5/13,162,'the dashed line is the exact probability of ending at 9: 5/13',{s:13.5,f:GRAY});
      o.innerHTML=!T?'No restarts yet.':(ult?'Last one: from '+ult[0]+' to '+ult[1]+'. ':'')+'After '+T+(T===1?' restart':' restarts')+', '+Math.round(n[9]/T*100)+'% ended at 9.<br>'+(pr?'The first success came at restart '+pr+': '+bene('from then on you hold the best configuration')+'.':'None has found 9 yet.');if(u)m(T>=40)}
    draw();
  })();
  /* a long route, one node changed */
  (function(){
    const h=prendi('c4delta');if(!h)return;let N=20,nw=false;const W=640,H=290,P={A:[34,110],X:[200,110],Y:[300,42],W:[300,178],Z:[400,110],B:[606,110]},svg=tela(W,H,'Replacing one node of a route: four pieces change whatever the length','42rem'),o=out(),b=pieno('Apply the move');b.onclick=()=>{nw=!nw;b.textContent=nw?'Undo the move':'Apply the move';draw(1)};
    h.append(legend([[RED,'removed'],[TEAL,'added'],['#777','untouched','dash']]),svg,riga(b),S('intermediate nodes',10,2000,10,N,v=>{N=v;draw(1)},fk),o);const m=missione(h,'delta','Make the route so long that computing the cost from scratch takes more than 400 times the work of the delta-cost.');
    function draw(u){let s=line(34,110,200,110,'#777',2.4,' stroke-dasharray="2 7"')+line(400,110,606,110,'#777',2.4,' stroke-dasharray="2 7"');const L=(a,c,q,on)=>line(P[a][0],P[a][1],P[c][0],P[c][1],q,on?4.5:2.2,on?'':' stroke-dasharray="6 6" opacity=".55"');s+=L('X','Y',RED,!nw)+L('Y','Z',RED,!nw)+L('X','W',TEAL,nw)+L('W','Z',TEAL,nw);
      Object.keys(P).forEach(k=>{const on=k==='Y'?!nw:k==='W'?nw:true;s+='<g opacity="'+(on?1:.45)+'">'+punto(P[k][0],P[k][1],18,'#111',' stroke="'+(k==='Y'?RED:k==='W'?TEAL:'#bbb')+'" stroke-width="2.4"')+tx(P[k][0],P[k][1]+6,k,{s:16,f:'#fff',w:600})+'</g>'});
      const f=N+1,w=v=>Math.max(3,v/2001*430);s+=tx(150,238,'from scratch',{s:14,a:'end',f:'#fff'})+rect(162,222,w(f),24,BLUE,null,' rx="4"')+tx(170+w(f),240,fk(f),{s:14.5,a:'start',f:'#fff'})+tx(150,274,'delta-cost',{s:14,a:'end',f:'#fff'})+rect(162,258,w(4),24,GRN,null,' rx="4"')+tx(170+w(4),276,'4',{s:14.5,a:'start',f:'#fff'});svg.innerHTML=s;
      o.innerHTML='A route with '+fk(N)+' intermediate nodes has '+fk(f)+' pieces to add up; the delta-cost looks at 4.<br>'+(f/4>=10?'From scratch is about '+bene(fk(Math.round(f/4))+' times')+' more work, for every single proposal.':'With a short route the difference is small.');if(u)m(f/4>400)}
    draw();
  })();
  /* build the path yourself */
  (function(){
    const h=prendi('c4layer');if(!h)return;const N={S1:[107,407],S2:[107,541],A:[355,314],B:[355,473],C:[355,632],D:[603,314],E:[603,420],F:[603,526],G:[603,632],H:[851,314],I:[851,473],J:[851,632],F1:[1098,407],F2:[1098,541]};
    const Ed=[['S1','A',1.0],['S1','C',.5],['S2','B',.3],['S2','C',1.2],['A','E',.9],['B','D',.8],['B','G',1.1],['C','E',1.0],['C','F',.3],['D','H',1.2],['D','I',.3],['E','J',.6],['F','H',.5],['G','I',.8],['H','F1',.3],['H','F2',1.0],['I','F1',1.2],['J','F1',.5]];
    let p=[],gr=false;const W=660,H=360,X=v=>(N[v][0]-107)/991*590+35,Y=v=>(N[v][1]-314)/318*270+50,svg=tela(W,H,'Paths from left to right with the cost of each edge; tap the next node','42rem'),o=out(),u1=btn('Step back'),u2=btn('Clear'),u3=btn('Let partial buildup play'),tot=()=>p.slice(1).reduce((a,v,i)=>a+Ed.find(e=>e[0]===p[i]&&e[1]===v)[2],0),nx=()=>p.length?Ed.filter(e=>e[0]===p[p.length-1]):Ed.filter(e=>e[0].length===2&&e[0][0]==='S');
    u1.onclick=()=>{p.pop();gr=false;draw()};u2.onclick=()=>{p=[];gr=false;draw()};u3.onclick=()=>{let e=Ed.filter(z=>z[0][0]==='S').reduce((a,z)=>z[2]<a[2]?z:a);p=[e[0],e[1]];let L;while((L=Ed.filter(z=>z[0]===p[p.length-1])).length)p.push(L.reduce((a,z)=>z[2]<a[2]?z:a)[1]);gr=true;draw()};
    h.append(legend([[YEL,'edge cost','box'],[ORG,'your path'],[TEAL,'where you can go next','ring']]),svg,riga(u1,u2,u3),o);const m=missione(h,'strada','Build the cheapest path from the start to the finish.');
    tocca(svg,t=>{const ok=p.length?Ed.some(e=>e[0]===p[p.length-1]&&e[1]===t):t[0]==='S';if(!ok&&t[0]==='S'){p=[t];gr=false}else if(ok){p.push(t);gr=false}draw(1)});
    function draw(u){const on=e=>p.some((v,i)=>i&&p[i-1]===e[0]&&v===e[1]),su=new Set(p.length?nx().map(e=>e[1]):['S1','S2']);let s=tx(35,22,'start',{s:14,f:GRAY})+tx(W-35,22,'finish',{s:14,f:GRAY});Ed.forEach(e=>{const k=on(e);s+=line(X(e[0]),Y(e[0]).toFixed(1),X(e[1]),Y(e[1]).toFixed(1),k?ORG:'#555',k?5:2)});
      Ed.forEach(e=>{const x1=X(e[0]),y1=Y(e[0]),x2=X(e[1]),y2=Y(e[1]),L=Math.hypot(x2-x1,y2-y1),a=(y2-y1)/L,b=-(x2-x1)/L;s+=lbl((x1+(x2-x1)*.32+a*11).toFixed(1),(y1+(y2-y1)*.32+b*11+5).toFixed(1),e[2].toFixed(1),on(e)?ORG:YEL,{s:15,w:600})});
      Object.keys(N).forEach(v=>{const k=p.includes(v);s+='<g class="tocca" data-t="'+v+'">'+punto(X(v),Y(v),22,'transparent')+punto(X(v),Y(v),12,k?ORG:'#000',' stroke="'+(k?ORG:su.has(v)?TEAL:'#aaa')+'" stroke-width="'+(su.has(v)&&!k?4:2.2)+'"')+'</g>'});svg.innerHTML=s;u1.disabled=!p.length;const t=tot(),fin=p.length&&p[p.length-1][0]==='F'&&p[p.length-1].length===2,op=Math.abs(t-1.6)<1e-9;
      o.innerHTML=!p.length?'Tap one of the two starts.':(gr?'Partial buildup took the cheapest edge every time. ':'')+'Cost so far: '+num(t.toFixed(1))+'.'+(fin?'<br>'+(op?bene('The cheapest of all 11 paths')+'.':'There is a cheaper path.'):'<br>Choose the next node.');if(u)m(fin&&op)}
    draw();
  })();
};

/* ================= Lesson 5 ================= */
STELLE[5]=['giro','vicino','ritorno','incroci','distanza','dieci','sfida|cp|quattro'];
VIVO[5]=function(){
  /* draw your own tour */
  (function(){
    const h=prendi('c5tour');if(!h)return;const P=tspMake(9,5371),B=(()=>{let b=1e9,br=null;const rec=(r,c,L)=>{if(c>=b)return;if(!L.length){const t=c+P.d[r[r.length-1]][0];if(t<b){b=t;br=r.slice()}return}L.forEach(v=>{r.push(v);rec(r,c+P.d[r[r.length-2]][v],L.filter(z=>z!==v));r.pop()})};rec([0],0,[1,2,3,4,5,6,7,8]);return {c:b,r:br}})();
    const lato=(a,b,c)=>(P.x[b]-P.x[a])*(P.y[c]-P.y[a])-(P.y[b]-P.y[a])*(P.x[c]-P.x[a]),incr=R=>{for(let i=0;i<9;i++)for(let j=i+2;j<9;j++){if(i===0&&j===8)continue;const a=R[i],b=R[(i+1)%9],c=R[j],d=R[(j+1)%9];if(lato(a,b,c)*lato(a,b,d)<0&&lato(c,d,a)*lato(c,d,b)<0)return true}return false};
    let r=[],sh=false;const W=420,H=380,Q=340,X=v=>40+P.x[v]*Q,Y=v=>20+Q-P.y[v]*Q,svg=tela(W,H,'Nine cities: tap them in the order you want to visit them','28rem'),o=out(),b1=btn('Undo'),b2=btn('Clear'),b3=btn('Show the shortest');b1.onclick=()=>{r.pop();sh=false;draw()};b2.onclick=()=>{r=[];sh=false;draw()};b3.onclick=()=>{sh=!sh;draw()};
    h.append(legend([[PINK,'your route'],[BLUE,'the shortest route','dash']]),svg,riga(b1,b2,b3),o);const m=missione(h,'giro','Draw a route at most 5% longer than the shortest one.');tocca(svg,t=>{t=+t;if(!r.includes(t)){r.push(t);sh=false;draw(1)}});
    function draw(u){const fin=r.length===9,Lr=fin?tspCost(P,r):r.slice(1).reduce((a,v,i)=>a+P.d[r[i]][v],0);let s=rect(24,4,W-48,H-8,'none','#2c2c2c',' rx="8"');if(sh)s+='<path d="'+B.r.concat([B.r[0]]).map((v,i)=>(i?'L':'M')+X(v).toFixed(1)+' '+Y(v).toFixed(1)).join('')+'" fill="none" stroke="'+BLUE+'" stroke-width="7" stroke-dasharray="3 9" stroke-linecap="round"/>';
      if(r.length)s+='<path d="'+(fin?r.concat([r[0]]):r).map((v,i)=>(i?'L':'M')+X(v).toFixed(1)+' '+Y(v).toFixed(1)).join('')+'" fill="none" stroke="'+PINK+'" stroke-width="3.2" stroke-linejoin="round"/>';for(let i=0;i<9;i++){const k=r.indexOf(i);s+='<g class="tocca" data-t="'+i+'">'+punto(X(i),Y(i),24,'transparent')+punto(X(i),Y(i),14,k>=0?PINK:'#111',' stroke="#fff" stroke-width="2"')+(k>=0?tx(X(i),Y(i)+5,k+1,{s:14,f:'#000',w:700}):'')+'</g>'}svg.innerHTML=s;b1.disabled=!r.length;b3.disabled=!fin;b3.textContent=sh?'Hide the shortest':'Show the shortest';
      const g=(Lr/B.c-1)*100;o.innerHTML=!r.length?'Tap the cities one after another. The last one connects back to the first by itself.':!fin?'Length so far '+num(Lr.toFixed(2))+', '+(9-r.length)+(9-r.length===1?' city':' cities')+' to go.':'Your route: '+num(Lr.toFixed(3))+'. The shortest of all 20,160: '+num(B.c.toFixed(3))+'.<br>'+(g<1e-6?bene('That is the shortest one')+'.':g<=5?bene('Only '+g.toFixed(1)+'% longer')+'.':male(g.toFixed(1)+'% longer')+'. '+(incr(r)?'There is a crossing: removing it always makes the route shorter.':'No crossings here, but another order is shorter.'));if(u)m(fin&&g<=5)}
    draw();
  })();
  /* nearest neighbour from any city */
  (function(){
    const h=prendi('c5nn');if(!h)return;const P=tspMake(40,4242),run=tspGreedy(P,8000,lcg(777)),LL=Array.from({length:40},(_,i)=>tspCost(P,tspNN(P,i)));let q=0;const vis=new Set([0]),duo=el('div','duo'),d1=el('div'),d2=el('div'),s1=tela(328,328,'Nearest neighbour route from the ringed city; tap another city to start from there','21rem'),s2=tela(328,328,'Route of random-search greedy','21rem'),o=out();
    d1.append(el('h4','','Nearest neighbour: tap a start'),s1);d2.append(el('h4','','Random-search greedy'),s2,el('div','cellnote','Length <b>'+run.c.toFixed(2)+'</b>.'));const n1=el('div','cellnote');d1.append(n1);duo.append(d1,d2);h.append(legend([[ORG,'nearest neighbour'],[PINK,'random-search greedy']]),duo,o);const m=missione(h,'vicino','Find a starting city from which nearest neighbour stays below 6.');s2.innerHTML=tspMap(P,run.route,{r:3.6});tocca(s1,t=>{q=+t;vis.add(q);draw(1)});
    function draw(u){let s=tspMap(P,tspNN(P,q),{c:ORG,ring:q,r:4});for(let i=0;i<40;i++)s+='<g class="tocca" data-t="'+i+'">'+punto(14+P.x[i]*300,314-P.y[i]*300,13,'transparent')+'</g>';s1.innerHTML=s;const c=LL[q];n1.innerHTML='From city '+q+': length <b>'+c.toFixed(2)+'</b>.';
      const b=Math.min(...[...vis].map(i=>LL[i]));o.innerHTML='Starts tried: '+vis.size+' of 40, best '+num(b.toFixed(2))+'.<br>'+(vis.size<4?'The rule is the same, the route depends on where you start.':'From the best start of all 40 it reaches '+Math.min(...LL).toFixed(2)+', from the worst '+Math.max(...LL).toFixed(2)+'.');if(u)m(c<6)}
    draw();
  })();
  /* the permutation: swap two entries and watch the edges */
  (function(){
    const h=prendi('c5perm');if(!h)return;let r=[3,0,4,1,5,2],sel=null,e=5;const base=[3,0,4,1,5,2],W=560,H=410,ax=140,cw=56,pt=[];base.forEach((v,k)=>{const a=(210-60*k)*Math.PI/180;pt[v]=[W/2+Math.cos(a)*138,266-Math.sin(a)*122]});const svg=tela(W,H,'A route as an array of six cities and as a loop on the map; tap two entries to swap them','36rem'),o=out(),z=btn('Start again');z.onclick=()=>{r=base.slice();sel=null;e=5;draw()};
    h.append(legend([[PINK,'edges of the route'],[ORG,'the comeback edge','dash'],[TEAL,'entry selected for the swap','box']]),svg,riga(z),o);const m=missione(h,'ritorno','Swap two entries of <code>route</code> so that the comeback edge joins cities 2 and 4.');tocca(svg,t=>{t=+t;if(sel===null)sel=t;else{if(sel!==t){[r[sel],r[t]]=[r[t],r[sel]]}sel=null}draw(1)});
    function draw(u){let s=arrowM('c5v1',PINK)+arrowM('c5v2',ORG)+tx(ax-14,24,'position',{s:13.5,f:GRAY,a:'end'})+mono(ax-14,62,'route',{s:15,a:'end',f:'#fff'});r.forEach((v,i)=>{s+=tx(ax+i*cw+cw/2,24,i,{s:13.5,f:i===5||i===0?ORG:GRAY})+'<g class="tocca" data-t="'+i+'">'+rect(ax+i*cw+2,34,cw-4,42,sel===i?'rgba(92,208,179,.4)':'rgba(220,117,205,.16)',sel===i?TEAL:'#777',(sel===i?' stroke-width="3"':'')+' rx="5"')+tx(ax+i*cw+cw/2,62,v,{s:19,f:'#fff',w:600})+'</g>'});
      for(let k=0;k<6;k++){const [x1,y1]=pt[r[k]],[x2,y2]=pt[r[(k+1)%6]],L=Math.hypot(x2-x1,y2-y1),c=k===5?ORG:PINK,mx=x1+(x2-x1)*.3,my=y1+(y2-y1)*.3;s+=line(x1.toFixed(1),y1.toFixed(1),(x2-(x2-x1)/L*20).toFixed(1),(y2-(y2-y1)/L*20).toFixed(1),c,k===5?3.6:2.4,(k===5?' stroke-dasharray="8 5"':'')+' marker-end="url(#c5v'+(k===5?2:1)+')"')+lbl(mx.toFixed(1),(my+5).toFixed(1),k,k===5?ORG:'#ddd',{s:14,w:600})}
      pt.forEach((p,v)=>{s+=punto(p[0],p[1],15,'#111',' stroke="#fff" stroke-width="2"')+tx(p[0].toFixed(1),(p[1]+5).toFixed(1),v,{s:15,f:'#fff',w:600})});svg.innerHTML=s;const a=r[5],b=r[0];
      o.innerHTML='Edge 5 joins '+cod('route[5]')+' = '+a+' and '+cod('route[(5+1) % 6]')+' = '+cod('route[0]')+' = '+b+'.<br>'+(sel===null?'Tap two entries to swap them.':'City '+r[sel]+' selected: tap the entry to swap it with.');if(u)m(Math.min(a,b)===2&&Math.max(a,b)===4)}
    draw();
  })();
  /* swap-paths by hand */
  (function(){
    const h=prendi('c5swap');if(!h)return;const n=10,P={n,x:[],y:[],d:[]};for(let k=0;k<n;k++){const a=Math.PI/2-2*Math.PI*k/n,q=k%2?.42:.38;P.x.push(.5+q*Math.cos(a));P.y.push(.5+q*Math.sin(a))}for(let i=0;i<n;i++)P.d.push(P.x.map((x,j)=>Math.hypot(x-P.x[i],P.y[j]-P.y[i])));
    const E1=[0,1,5,4,3,2,6,7,8,9],E2=[0,5,2,7,4,9,1,6,3,8],opt=tspCost(P,[0,1,2,3,4,5,6,7,8,9]);let r=E1.slice(),sel=[1,5],mosse=0,duro=false,msg='';const W=440,H=478,Q=360,X=v=>40+P.x[v]*Q,Y=v=>30+(1-P.y[v])*Q,svg=tela(W,H,'A route through ten cities; tap two edges to swap them','29rem'),o=out(),go=pieno('Make the move'),a1=btn('One crossing'),a2=btn('Tangled route');
    const val=()=>{if(sel.length<2)return false;const [a,b]=sel;return a!==b&&a+1!==b&&(b+1)%n!==a},del=()=>{const [a,b]=sel,A=r[a],B=r[(a+1)%n],C=r[b],D=r[(b+1)%n];return P.d[A][C]+P.d[B][D]-P.d[A][B]-P.d[C][D]};
    go.onclick=()=>{const d=del(),[a,b]=sel;if(d<=1e-12){let i=a+1,j=b;while(i<j){[r[i],r[j]]=[r[j],r[i]];i++;j--}mosse++;msg=bene('Accepted')+': the block from position '+(a+1)+' to '+b+' was reversed.'}else msg=male('Rejected')+': Δc = +'+d.toFixed(2)+', the route would get longer.';sel=[];draw(1)};const car=(L,d)=>()=>{r=L.slice();sel=d?[]:[1,5];mosse=0;duro=d;msg='';draw()};a1.onclick=car(E1,false);a2.onclick=car(E2,true);
    h.append(group('Load a route',[a1,a2]),legend([[RED,'the two old edges'],[TEAL,'the two new edges','dash'],[ORG,'block to reverse','box']]),svg,riga(go),o);const m=missione(h,'incroci','Load the tangled route and make moves until no crossing is left.');tocca(svg,t=>{t=+t;msg='';if(sel.length===2)sel=[];if(sel.includes(t))sel=[];else sel=[...sel,t].sort((a,b)=>a-b);draw()});
    function draw(u){press(a1,!duro);press(a2,duro);const v=val(),d=v?del():0;let s='',bl=v?[sel[0]+1,sel[1]]:null;for(let e=0;e<n;e++){const a=r[e],b=r[(e+1)%n],on=sel.includes(e);s+='<g class="tocca" data-t="'+e+'">'+line(X(a).toFixed(1),Y(a).toFixed(1),X(b).toFixed(1),Y(b).toFixed(1),'transparent',20)+line(X(a).toFixed(1),Y(a).toFixed(1),X(b).toFixed(1),Y(b).toFixed(1),on?RED:'#aaa',on?5:2.6)+'</g>'}
      if(v){const A=r[sel[0]],B=r[(sel[0]+1)%n],C=r[sel[1]],D=r[(sel[1]+1)%n];s+=line(X(A),Y(A),X(C),Y(C),TEAL,3.4,' stroke-dasharray="7 6" pointer-events="none"')+line(X(B),Y(B),X(D),Y(D),TEAL,3.4,' stroke-dasharray="7 6" pointer-events="none"')}
      for(let i=0;i<n;i++)s+=punto(X(i),Y(i),13,'#111',' stroke="#fff" stroke-width="1.8" pointer-events="none"')+tx(X(i).toFixed(1),(Y(i)+5).toFixed(1),i,{s:14,f:'#fff',x:' pointer-events="none"'});const cw=38,x0=(W-n*cw)/2;r.forEach((c,i)=>{const k=bl&&i>=bl[0]&&i<=bl[1];s+=tx(x0+i*cw+cw/2,430,i,{s:13,f:GRAY})+rect(x0+i*cw,436,cw,34,k?'rgba(255,134,47,.3)':'#0d0d0d',k?ORG:'#555')+tx(x0+i*cw+cw/2,459,c,{s:16,f:k?ORG:'#fff'})});svg.innerHTML=s;go.disabled=!v;const c=tspCost(P,r),ok=Math.abs(c-opt)<1e-9;
      o.innerHTML=(msg?msg:v?'(e1, e2) = ('+sel.join(', ')+'): Δc = '+(Math.abs(d)<.005?bene('0.00'):d<0?bene(neg(d.toFixed(2))):male('+'+d.toFixed(2)))+'.':sel.length===2?male('Not a real move')+': the two edges touch, so the loop would stay the same.':sel.length?'Edge '+sel[0]+' chosen: tap a second one.':'Tap two edges of the route.')+'<br>Length '+num(c.toFixed(2))+', moves made: '+mosse+'.'+(ok?' '+bene('No crossing left')+'.':'');if(u)m(duro&&ok&&mosse>0)}
    draw();
  })();
  /* the matrix and the map */
  (function(){
    const h=prendi('c5dist');if(!h)return;const P=tspMake(8,909);let q=[2,5];const duo=el('div','duo'),d1=el('div'),d2=el('div'),s1=tela(330,330,'Eight cities with the selected pair joined','21rem'),s2=tela(346,346,'Distance matrix; tap a cell to see its two cities','22rem'),o=out();d1.append(el('h4','','The map'),s1);d2.append(el('h4','','<code>dist[i, j]</code>: tap a cell'),s2);duo.append(d1,d2);h.append(duo,o);const m=missione(h,'distanza','Read the matrix and find the two closest cities.');
    const mx=Math.max(...P.d.map(r=>Math.max(...r)));let mn=9;P.d.forEach((r,i)=>r.forEach((v,j)=>{if(i!==j)mn=Math.min(mn,v)}));tocca(s2,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const [a,b]=q,X=v=>28+P.x[v]*270,Y=v=>298-P.y[v]*270;let s=rect(14,14,300,300,'none','#333');if(a!==b)s+=line(X(a),Y(a),X(b),Y(b),PINK,4);for(let i=0;i<8;i++){const k=i===a||i===b;s+=punto(X(i),Y(i),13,k?PINK:'#111',' stroke="#fff" stroke-width="1.8"')+tx(X(i).toFixed(1),(Y(i)+5).toFixed(1),i,{s:14,f:k?'#000':'#fff',w:600})}if(a!==b){const mx=(X(a)+X(b))/2,my=(Y(a)+Y(b))/2,L=Math.hypot(X(b)-X(a),Y(b)-Y(a)),nx=-(Y(b)-Y(a))/L,ny=(X(b)-X(a))/L,lib=[24,-24,38,-38].map(q=>{const x=clamp(mx+nx*q,34,296),y=clamp(my+ny*q,26,304);let z=99;for(let i=0;i<8;i++)z=Math.min(z,Math.hypot(X(i)-x,Y(i)-y));return [z-Math.abs(q)*.2,x,y]}).sort((p,q)=>q[0]-p[0])[0];s+=lbl(lib[1].toFixed(1),(lib[2]+5).toFixed(1),P.d[a][b].toFixed(2),PINK,{s:16,w:600})}s1.innerHTML=s;
      const cw=38,gx=32,gy=28;let t='';for(let i=0;i<8;i++){t+=tx(gx-8,gy+i*cw+cw/2+5,i,{s:13,f:i===a?PINK:GRAY,a:'end'})+tx(gx+i*cw+cw/2,gy-8,i,{s:13,f:i===b?PINK:GRAY});for(let j=0;j<8;j++){const v=P.d[i][j],k=v/mx;t+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(gx+j*cw,gy+i*cw,cw,cw,'rgba(88,196,221,'+(.08+.8*k).toFixed(2)+')','#222')+tx(gx+j*cw+cw/2,gy+i*cw+cw/2+5,v.toFixed(2).replace(/^0/,''),{s:13,f:k>.72?'#000':'#fff'})+'</g>'}}
      t+=rect(gx+b*cw,gy+a*cw,cw,cw,'none',PINK,' stroke-width="3.4" pointer-events="none"')+(a!==b?rect(gx+a*cw,gy+b*cw,cw,cw,'none',PINK,' stroke-width="2" stroke-dasharray="4 3" pointer-events="none"'):'');s2.innerHTML=t;o.innerHTML=a===b?'A city is at distance 0 from itself: that is the diagonal.':cod('dist['+a+', '+b+']')+' = '+num(P.d[a][b].toFixed(3))+', and '+cod('dist['+b+', '+a+']')+' (dashed) holds the same number.<br>'+(Math.abs(P.d[a][b]-mn)<1e-12?bene('The closest pair')+'.':'Darker cells are closer pairs.');if(u)m(a!==b&&Math.abs(P.d[a][b]-mn)<1e-12)}
    draw();
  })();
  /* restarts, one at a time */
  (function(){
    const h=prendi('c5restart');if(!h)return;const P=tspMake(100,456329);let r=lcg(1282323),R=[],best=null,ult=null;const duo=el('div','duo'),d1=el('div'),d2=el('div'),s1=tela(328,328,'Best route found so far','21rem'),s2=tela(330,328,'Final cost of each restart, in the order they were run','21rem'),n1=el('div','cellnote'),o=out();d1.append(el('h4','','Best route so far'),s1,n1);d2.append(el('h4','','Final cost of each restart'),s2);duo.append(d1,d2);
    const fa=k=>{for(let i=0;i<k&&R.length<40;i++){const z=tspGreedy(P,50000,r);R.push(z.c);ult=z.c;if(!best||z.c<best.c)best={c:z.c,route:z.route.slice(),i:R.length}}},b1=pieno('Run one restart'),b2=btn('Run 5'),b3=btn('Clear');b1.onclick=()=>{fa(1);draw(1)};b2.onclick=()=>{fa(5);draw(1)};b3.onclick=()=>{r=lcg(1282323+R.length*7919);R=[];best=ult=null;fa(1);draw()};
    h.append(legend([[PINK,'best so far','dot'],[BLUE,'other restarts','dot'],[ORG,'best cost so far']]),duo,riga(b1,b2,b3),o);const m=missione(h,'dieci','Run at least 10 restarts. How much shorter does the best route get?');
    function draw(u){s1.innerHTML=tspMap(P,best.route,{r:3});n1.innerHTML='Length <b>'+best.c.toFixed(2)+'</b>, found at restart '+best.i+'.';const lo=7.6,hi=10.2,X=k=>50+k*6.7,Y=v=>280-(clamp(v,lo,hi)-lo)/(hi-lo)*262;let s='';for(let v=8;v<=10;v+=.5)s+=line(42,Y(v),322,Y(v),'#1e1e1e',1)+tx(36,Y(v)+5,v.toFixed(1),{s:13,f:GRAY,a:'end'});let b=1e9,p='';R.forEach((c,k)=>{b=Math.min(b,c);p+=(k?'H'+X(k)+'V':'M'+X(k)+' ')+Y(b).toFixed(1)});s+='<path d="'+p+'" fill="none" stroke="'+ORG+'" stroke-width="2"/>';R.forEach((c,k)=>{s+=punto(X(k),Y(c),k===best.i-1?6:4,k===best.i-1?PINK:BLUE)});s2.innerHTML=s+line(42,280,322,280,'#888',1.3)+tx(182,304,'restarts, in order',{s:13.5,f:GRAY});
      b1.disabled=b2.disabled=R.length>=40;o.innerHTML='Restart '+R.length+' ended at '+num(ult.toFixed(2))+'; the first one ended at '+num(R[0].toFixed(2))+'.<br>'+(R.length<2?'One run stops at one local minimum. Try more.':best.i===1?'The first one is still the best.':'The best is '+bene(((1-best.c/R[0])*100).toFixed(1)+'% shorter')+' than the first.')+(R.length>=40?' That is enough for this figure.':'');if(u)m(R.length>=10)}
    fa(1);draw();
  })();
};

/* ================= Lesson 6 ================= */
STELLE[6]=['interfaccia','alias','copia','anello','storto','latino','sfida|cp|bachi'];
VIVO[6]=function(){
  /* who does what */
  (function(){
    const h=prendi('c6chi');if(!h)return;const J=[['draw a random permutation of the cities',0,'This is init_config, in the table below: only the problem knows what a configuration looks like.'],['compare <code>delta_c</code> with 0',1,'The acceptance rule is the same for every problem.'],['compare the lengths of the edges removed and added',0,'This is compute_delta_cost: it needs to know what an edge is.'],['repeat everything 5 times with new starts',1,'The restarts loop never looks inside the problem.'],['reverse the block between two edges',0,'This is the method accept_move, in the table below: it changes the configuration.'],['remember the lowest cost seen so far',1,'It compares numbers, whatever they measure.'],['choose two edges that are not adjacent',0,'This is propose_move: a move only makes sense for its problem.'],['stop after <code>num_iters</code> iterations',1,'A counter in the main loop.']];
    let i=0,g=0,fin=false,fb='';const q=el('p','ptq'),o=out(),pal=el('div','ctl'),b=['the problem (class TSP)','the optimizer (greedy)'].map((t,k)=>{const z=btn(t);z.onclick=()=>{const ok=J[i][1]===k;if(ok)g++;fb='Job '+(i+1)+', '+J[i][0]+': '+(ok?bene('right'):male('no'))+'.<br>'+J[i][2];i++;if(i===J.length)fin=true;draw(1)};return z}),z=btn('Play again');z.onclick=()=>{i=g=0;fin=false;fb='';draw()};pal.setAttribute('aria-hidden','true');h.append(el('div','pick','Who has to know how to do this?'),q,riga(...b),riga(z),pal,o);const m=missione(h,'interfaccia','Assign all eight jobs without a mistake.');
    function draw(u){q.innerHTML=fin?'Round over: '+g+' of 8.':(i+1)+' of 8: '+J[i][0];b.forEach(x=>{x.hidden=fin});z.parentNode.hidden=!fin;pal.innerHTML=J.map((_,k)=>'<i style="width:.8rem;height:.8rem;border-radius:50%;background:'+(k<i?BLUE:'#333')+'"></i>').join('');o.innerHTML=fb||'Ask yourself: would this line change if you were searching strings of bits instead of routes?';if(u)m(fin&&g===8)}
    draw();
  })();
  /* names and arrays */
  (function(){
    const h=prendi('c6alias');if(!h)return;let AR,sr,rt,ult;const az=()=>{AR=[[3,0,2,1]];sr=0;rt=null;ult='self.route = np.array([3, 0, 2, 1])'};az();const W=560,H=230,svg=tela(W,H,'Two names and the arrays they refer to','36rem'),o=out();
    const CM=[['route = self.route',()=>{rt=sr}],['route[:] = 7',()=>{AR[rt]=[7,7,7,7]}],['route[0] = 5',()=>{AR[rt][0]=5}],['route = np.full(4, 9)',()=>{AR.push([9,9,9,9]);rt=AR.length-1}]].map(([t,f],k)=>{const b=btn('<code>'+t+'</code>',true);b.onclick=()=>{f();ult=t;AR=AR.map((a,i)=>i===sr||i===rt?a:null);draw(1)};b._k=k;return b}),z=btn('Start again');z.onclick=()=>{az();draw()};
    h.append(group('Run a statement',CM),legend([[PINK,'a name refers to an array'],[BLUE,'array data','box']]),svg,riga(z),o);const m=missione(h,'alias','First make <code>route</code> a second name for <code>self.route</code>. Then make the two show different numbers.');let lega=false;
    function draw(u){CM.forEach(b=>{b.disabled=b._k>0&&b._k<3&&rt===null});let s=arrowM('c6v1',PINK);const nome=(y,t,on)=>rect(16,y,132,40,'#141414',on?PINK:'#444',' rx="6"')+mono(82,y+26,t,{s:15.5,a:'middle',f:on?'#fff':'#666'}),yA=i=>i===sr?28:138,arr=(y,A)=>A.map((v,i)=>rect(310+i*52,y,52,46,BBG,'#777')+tx(336+i*52,y+30,v,{s:19,f:'#fff'})).join(''),fr=(y1,y2)=>'<path d="M150 '+y1+'C220 '+y1+' 240 '+y2+' 302 '+y2+'" fill="none" stroke="'+PINK+'" stroke-width="2.6" marker-end="url(#c6v1)"/>';
      s+=nome(31,'self.route',true)+nome(141,'route',rt!==null)+arr(28,AR[sr])+fr(51,51);if(rt!==null){if(rt===sr)s+=fr(161,64);else s+=arr(138,AR[rt])+fr(161,161)}else s+=tx(170,167,'does not exist yet',{s:14,f:GRAY,a:'start'});svg.innerHTML=s+mono(W/2,218,'last: '+ult,{s:14,a:'middle',f:'#aaa'});
      const st=rt===sr,dv=rt!==null&&AR[rt].join()!==AR[sr].join();if(u&&st)lega=true;o.innerHTML=rt===null?'Only one name so far.':st?'Two names, '+bene('one array')+': what you write through one is seen by the other.':'Two names, '+bene('two arrays')+': '+cod('route = …')+' makes the name '+cod('route')+' refer to another array and leaves '+cod('self.route')+' alone.';if(u)m(lega&&dv)}
    draw();
  })();
  /* save the best, then restart */
  (function(){
    const h=prendi('c6copy');if(!h)return;let k=0,sal=false,cur,sv,rot;const N0=[1,3,5,0,2,4],W=600,H=270,svg=tela(W,H,'The object probl, the saved object and their routes','38rem'),o=out(),b1=pieno('Save the best'),b2=btn('Next restart'),az=()=>{sal=rot=false;cur=N0.slice();sv=null};az();b1.onclick=()=>{sal=true;rot=false;sv=cur.slice();draw()};b2.onclick=()=>{let z;do{z=tspPerm(6,Math.random)}while(z.join()===cur.join());cur=z;rot=true;draw(1)};
    h.append(scelta('How do you save?',[[0,'<code>best = probl</code>'],[1,'<code>copy.copy(probl)</code>'],[2,'<code>copy.deepcopy(probl)</code>']],k,v=>{k=v;az();draw()}),legend([[PINK,'refers to'],[GRN,'saved route intact','box'],[RED,'saved route lost','box']]),svg,riga(b1,b2),o);const m=missione(h,'copia','Save the best route so that it survives the next restart.');
    function draw(u){b1.disabled=sal;b2.disabled=!sal;let s=arrowM('c6w1',PINK);const nome=(y,t)=>rect(8,y,112,38,'#141414','#999',' rx="6"')+mono(64,y+25,t,{s:15,a:'middle',f:'#fff'}),ob=(y,t)=>rect(184,y,118,52,'#141414','#999',' rx="6"')+tx(243,y+21,t,{s:14,f:'#fff'})+mono(196,y+42,'.route',{s:14,f:'#bbb'})+punto(286,y+37,5,PINK),ar=(y,A,c,bg)=>A.map((v,i)=>rect(366+i*37,y,37,40,bg,c)+tx(384.5+i*37,y+26,v,{s:17,f:'#fff'})).join(''),fr=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'C'+(x1+36)+' '+y1+' '+(x2-40)+' '+y2+' '+(x2-6)+' '+y2+'" fill="none" stroke="'+PINK+'" stroke-width="2.4" marker-end="url(#c6w1)"/>';
      const con=sal&&k<2,perso=con&&rot;s+=nome(34,'probl')+ob(26,'TSP object')+fr(122,53,184,50)+ar(42,cur,perso?RED:con?GRN:'#777',perso?RBG:con?GBG:BBG)+fr(292,63,366,62)+tx(477,28,'current route',{s:13.5,f:GRAY});
      if(sal){s+=nome(182,'best');if(k===0)s+=fr(122,201,184,70);else{s+=ob(174,k===1?'shallow copy':'deep copy')+fr(122,201,184,198);if(k===1)s+=fr(292,211,366,74);else s+=ar(190,sv,GRN,GBG)+fr(292,211,366,210)+tx(477,176,'its own route',{s:13.5,f:GRAY})}}
      svg.innerHTML=s;o.innerHTML=!sal?'The current route is the best so far. Save it before the next restart writes over it.':!rot?'Saved. Now the next restart calls '+cod('init_config()')+', which writes a new random route in place.':k===2?bene('Safe')+': the restart wrote into its own array, the deep copy kept ['+sv.join(', ')+'].':male('Lost')+': '+(k===0?'there is only one object, and best is another name for it.':'there are two objects, but both point to the same route array.');if(u)m(k===2&&rot)}
    draw();
  })();
  /* e2 without rejections */
  (function(){
    const h=prendi('c6ring');if(!h)return;let e=8,r=0;const n=10,W=440,H=440,cx=220,cy=200,R=150,A=k=>(-90+k*36)*Math.PI/180,PX=(k,q)=>[cx+q*Math.cos(A(k)),cy+q*Math.sin(A(k))],svg=tela(W,H,'Ring of ten edges with e1, its invalid partners and the chosen e2','28rem'),o=out();
    h.append(legend([[ORG,'e1','dot'],[RED,'invalid partner','ring'],[TEAL,'e2','dot']]),svg,S('e1',0,9,1,e,v=>{e=v;draw(1)}),S('r = randint(n-3)',0,6,1,r,v=>{r=v;draw(1)}),o);const m=missione(h,'anello','With e1 = 3, find the value of r that gives e2 = 1.');
    function draw(u){const e2=(e+2+r)%n;let s=arrowM('c6u',TEAL);s+=punto(cx,cy,R,'none',' stroke="#333" stroke-width="2"');const a0=A(e)+.14,a1=A(e+2+r)-.16,q=R-40,la=a1-a0>Math.PI?1:0;s+='<path d="M'+(cx+q*Math.cos(a0)).toFixed(1)+' '+(cy+q*Math.sin(a0)).toFixed(1)+'A'+q+' '+q+' 0 '+la+' 1 '+(cx+q*Math.cos(a1)).toFixed(1)+' '+(cy+q*Math.sin(a1)).toFixed(1)+'" fill="none" stroke="'+TEAL+'" stroke-width="3" marker-end="url(#c6u)"/>';
      for(let k=0;k<n;k++){const [x,y]=PX(k,R),bad=k===(e+1)%n||k===(e+n-1)%n,c=k===e?ORG:k===e2?TEAL:bad?RED:'#888';s+=punto(x,y,20,k===e?ORG:k===e2?TEAL:'#111',' stroke="'+c+'" stroke-width="'+(bad?3.4:2)+'"')+tx(x.toFixed(1),(y+6).toFixed(1),k,{s:17,f:k===e||k===e2?'#000':'#fff',w:600})}
      svg.innerHTML=s+tx(cx,cy-4,'2 + r = '+(2+r),{s:17,f:TEAL,w:600})+tx(cx,cy+20,'steps from e1',{s:14,f:GRAY})+mono(cx,cy+R+62,'('+e+' + 2 + '+r+') % 10 = '+e2,{s:17,a:'middle',f:'#fff'});
      o.innerHTML='The seven values of r reach the seven valid edges, one each. '+(e+2+r>=n?'Here '+(e+2+r)+' goes past 9, so the modulus wraps it to '+e2+'.':'No wrap this time.');if(u)m(e===3&&e2===1)}
    draw();
  })();
  /* draw pairs and count them */
  (function(){
    const h=prendi('c6wrong');if(!h)return;let k=1,T=0,N;const n=10,cw=42,gx=40,gy=34,W=gx+n*cw+14,H=gy+n*cw+40,svg=tela(W,H,'How often each pair of indices has been drawn','29rem'),o=out(),az=()=>{T=0;N=Array.from({length:n},()=>Array(n).fill(0))},ri=(a,b)=>a+Math.floor(Math.random()*(b-a));az();
    const una=()=>{let a,b;if(k===0){do{a=ri(0,n);b=ri(0,n)}while(a===b);if(a>b)[a,b]=[b,a]}else{a=ri(0,n-1);b=ri(a+1,n)}N[a][b]++;T++},bs=[[100,'Draw 100 pairs'],[1000,'Draw 1,000']].map(([d,t],i)=>{const b=i?btn(t):pieno(t);b.onclick=()=>{for(let j=0;j<d;j++)una();draw(1)};return b}),z=btn('Clear');z.onclick=()=>{az();draw()};
    h.append(scelta('Method',[[0,'draw, reject, sort'],[1,'the shortcut: <code>randint(n-1)</code>, then <code>randint(e1+1, n)</code>']],k,v=>{k=v;az();draw()}),svg,riga(...bs,z),o);const m=missione(h,'storto','Draw at least 2,000 pairs with the shortcut. Which pair comes out most often?');
    function draw(u){let s='',mx=0,q=null;N.forEach((r,i)=>r.forEach((c,j)=>{if(c>mx){mx=c;q=[i,j]}}));const sc=Math.max(mx/Math.max(1,T),.03);for(let i=0;i<n;i++){s+=tx(gx-9,gy+i*cw+cw/2+5,i,{s:13.5,f:GRAY,a:'end'})+tx(gx+i*cw+cw/2,gy-10,i,{s:13.5,f:GRAY});for(let j=0;j<n;j++){const p=T?N[i][j]/T:0;s+=rect(gx+j*cw,gy+i*cw,cw,cw,i<j?'rgba(220,117,205,'+(.05+.9*Math.min(1,p/sc)).toFixed(3)+')':'#080808','#222')+(i<j&&T?tx(gx+j*cw+cw/2,gy+i*cw+cw/2+5,(p*100).toFixed(1),{s:13,f:p/sc>.8?'#000':'#fff'}):'')}}
      svg.innerHTML=s+tx(gx+n*cw/2,gy+n*cw+26,'row e1, column e2: % of the pairs drawn',{s:13.5,f:GRAY});const at=(i)=>k===0?1/45:1/9/(9-i);o.innerHTML=!T?'With a fair method each of the 45 pairs should come out 2.2% of the time.':fk(T)+' pairs. Most frequent: ('+q.join(', ')+'), '+(mx/T*100).toFixed(1)+'% of the time; its exact probability is '+(at(q[0])*100).toFixed(1)+'%.<br>'+(k===0?'With enough pairs all the cells tend to 2.2%: what is left is chance.':T<1000?'Draw more pairs to see the pattern.':'The bottom rows are '+male('far too frequent')+': few values are left for e2 when e1 is large.');if(u)m(k===1&&T>=2000)}
    draw();
  })();
  /* a Latin square to fix */
  (function(){
    const h=$('#c6latin');if(!h)return;const duo=h.querySelector('.duo');if(!duo)return;duo.firstElementChild.remove();const lg=h.querySelector('.legend');if(lg)lg.replaceWith(legend([[GRN,'row and column both valid','box'],[RED,'in a row or column that violates the rule','box']]));duo.style.cssText='display:flex;justify-content:center';const T=[[0,1,2],[1,2,2],[1,0,2]],W=430,H=290,cw=62,gx=120,gy=16,svg=tela(W,H,'A 3 by 3 table; tap a cell to change its number','28rem'),o=out(),d=el('div'),z=btn('Start again'),T0=JSON.stringify(T);let mv=0;z.onclick=()=>{JSON.parse(T0).forEach((r,i)=>{T[i]=r});mv=0;draw()};
    d.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:1rem';d.append(svg,riga(z),o);h.insertBefore(d,duo);const m=missione(d,'latino','Tap the cells until the cost is 0.');tocca(svg,t=>{const [i,j]=t.split('-').map(Number);T[i][j]=(T[i][j]+1)%3;mv++;draw(1)});
    function draw(u){const di=a=>new Set(a).size,co=j=>T.map(r=>r[j]),R=T.map(di),C=[0,1,2].map(j=>di(co(j)));let s='';T.forEach((r,i)=>r.forEach((v,j)=>{const ok=R[i]===3&&C[j]===3;s+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(gx+j*cw,gy+i*cw,cw,cw,ok?'rgba(131,193,103,.2)':'rgba(252,98,85,.24)','#777')+tx(gx+j*cw+cw/2,gy+i*cw+cw/2+8,v,{s:24,f:'#fff'})+'</g>'}));
      R.forEach((v,i)=>{s+=tx(gx-14,gy+i*cw+cw/2+5,'row '+i,{s:14,f:GRAY,a:'end'})+tx(gx+3*cw+24,gy+i*cw+cw/2+7,v===3?'✓':'✕',{s:20,f:v===3?GRN:RED,w:600})});C.forEach((v,j)=>{s+=tx(gx+j*cw+cw/2,gy+3*cw+28,v===3?'✓':'✕',{s:20,f:v===3?GRN:RED,w:600})});const c1=R.concat(C).filter(v=>v<3).length,c2=R.concat(C).reduce((a,v)=>a+3-v,0);svg.innerHTML=s+tx(gx+1.5*cw,gy+3*cw+66,'cost = '+c1,{s:20,f:YEL,w:600});
      o.innerHTML=c1===0?bene('A Latin square')+', after '+mv+(mv===1?' change.':' changes.')+' There are 12 of them among the 19,683 tables of this size.':'Wrong rows and columns: '+c1+'. Counting the missing values instead: '+c2+'.<br>'+(c2>c1?'The second count is finer: it also says how wrong they are.':'Every wrong line misses just one value.');if(u)m(c1===0)}
    draw();
  })();
};
})();
