/* Lesson 9: Boltzmann distribution, acceptance rule, cooling */
(function(){
STELLE[9]=['cristallo','spartiacque','meta','raro','secolo','decimo','fuga','cento','sfida|cp|termostato'];
/* landscapes: cosine arcs between the given extremes */
const paesaggio=(A,N,ripidi)=>{const C=[];for(let i=0;i<N;i++){let k=0;while(k<A.length-2&&i>A[k+1][0])k++;const [a,p]=A[k],[b,r]=A[k+1],u=(i-a)/(b-a);C.push(ripidi&&k===0?r+(p-r)*(1-Math.sin(Math.PI/2*u)):ripidi&&k===A.length-2?p+(r-p)*(1-Math.cos(Math.PI/2*u)):p+(r-p)*(1-Math.cos(Math.PI*u))/2)}return C};
const N2=41,L2=paesaggio([[0,8],[10,3],[19,5.4],[29,1],[40,7.5]],N2,true),VETTA=19;
const N5=61,L5=paesaggio([[0,8],[6,3.6],[12,5.6],[19,2.8],[27,6.2],[34,3.4],[40,5.8],[48,1],[54,4.6],[60,8]],N5);
const mossa=(C,x,T,r)=>{const y=x+((r||Math.random)()<.5?-1:1);if(y<0||y>=C.length)return x;const d=C[y]-C[x];return d<=0||(T>0&&(r||Math.random)()<Math.exp(-d/T))?y:x};
const boltz=(C,T)=>{const m=Math.min(...C),w=C.map(c=>Math.exp(-(c-m)/T)),z=w.reduce((a,b)=>a+b);return w.map(v=>v/z)};
const ft=T=>T===0?'0':T<1?T.toFixed(2):T<10?T.toFixed(1):T.toFixed(0);
/* axes of a landscape with the costs drawn as a stepped line of dots */
const terra=(C,W,H,o)=>{o=o||{};const A=assi({W,H,x:[-1,C.length],y:[o.y0||0,8.6],l:46,b:o.b||34,t:o.t||12});return {A,disegna:()=>A.base([],[0,2,4,6,8],'','cost',o.g)+A.clip(A.poli(C.map((c,i)=>[i,c]),YEL,3))}};
INIT[9]=function(){
  codeHL($('#lezione-9'));
  /* the metal */
  (function(){
    const h=$('#c9metal'),N=60,D=8;let s,S=100,t=0,fatto=false;const cv=el('canvas','pix');cv.width=cv.height=N*D;cv.style.cssText='width:100%;max-width:23rem';cv.setAttribute('role','img');cv.setAttribute('aria-label','A square of metal made of small grains with three orientations');const c=cv.getContext('2d'),o=out(),reg=el('div','ctl');
    const caldo=()=>{const r=Math.random;s=new Int8Array(N*N);for(let k=0;k<N*N;k++)s[k]=Math.floor(r()*3)},nb=(k,q)=>{const r=(k/N)|0,x=k%N;return (s[((r+1)%N)*N+x]===q)+(s[((r+N-1)%N)*N+x]===q)+(s[r*N+(x+1)%N]===q)+(s[r*N+(x+N-1)%N]===q)};
    const rotti=()=>{let b=0;for(let k=0;k<N*N;k++){const r=(k/N)|0,x=k%N;b+=(s[((r+1)%N)*N+x]!==s[k])+(s[r*N+(x+1)%N]!==s[k])}return b/(2*N*N)};
    const spazza=T=>{for(let u=0;u<N*N;u++){const k=(Math.random()*N*N)|0,q=(s[k]+1+((Math.random()*2)|0))%3,d=nb(k,s[k])-nb(k,q);if(d<=0||(T>0&&Math.random()<Math.exp(-d/T)))s[k]=q}};
    const T=()=>t===0?1.6:1.6*(1-t/S);const go=corsa('Heat, then cool',()=>{const n=Math.max(1,Math.round(S/130));for(let q=0;q<n&&t<S;q++){t++;spazza(T())}draw(1);return t<S},45,'Stop');const avvia=go.start;go.start=()=>{if(t===0||t>=S){caldo();t=0;fatto=false}avvia()};go.onclick=()=>go.attivo()?go.stop():go.start();
    h.append(scelta('Cooling time',[[15,'plunge in water'],[100,'fast'],[1000,'slow']],S,v=>{go.stop();S=v;t=0;caldo();draw()}),cv,riga(go),o);const m=missione(h,'cristallo','Cool the metal until fewer than 3.5% of the neighbours disagree.');
    function draw(u){const T0=T()/1.6,K=[['#3b5563','#ffb45a'],['#7f9dab','#ffe08a'],['#c9dbe3','#fff4cf']].map(([a,b])=>sfuma(a,b,T0*.9));for(let k=0;k<N*N;k++){c.fillStyle=K[s[k]];c.fillRect((k%N)*D,((k/N)|0)*D,D,D)}const b=rotti(),fine=t>=S;o.innerHTML='Temperature '+num(T().toFixed(2))+'. Neighbours that disagree: '+num((100*b).toFixed(1)+'%')+'.<br>'+(t===0?'Molten: every grain points where it likes.':!fine?'Cooling...':b<.035?bene('Almost a perfect crystal.'):b<.1?'Large regions, but with borders between them.':male('Full of defects')+': it froze before it could settle.');if(u&&fine)m(b<.035)}
    caldo();for(let q=0;q<8;q++)spazza(1.6);draw();
  })();
  /* greedy descent on two valleys */
  (function(){
    const h=$('#c9trap');let x=null,x0=null,id=null,best=99;const W=640,H=310,{A,disegna}=terra(L2,W,H),svg=tela(W,H,'A landscape with two valleys and a ball','40rem'),o=out();h.append(legend([[YEL,'cost'],[PINK,'the ball','dot']]),svg,o);const m=missione(h,'spartiacque','Find the leftmost state from which the ball reaches the deep valley.');
    toccabile(svg,k=>{if(id)clearInterval(id);x=x0=+k;draw();const tic=()=>{const n=[x-1,x+1].filter(y=>y>=0&&y<N2&&L2[y]<L2[x]).sort((a,b)=>L2[a]-L2[b]);if(!n.length){clearInterval(id);id=null;draw(1);return}x=n[0];draw()};id=setInterval(tic,calmo()?0:70)});
    function draw(fine){let s=disegna();for(let i=0;i<N2;i++)s+='<g class="tocca" data-t="'+i+'">'+rect((A.X(i)-7.2).toFixed(1),12,14.4,H-46,'transparent')+punto(A.X(i),A.Y(L2[i]),3.6,x0===i?PINK:'#b9b300')+'</g>';s+=tx(A.X(10),H-14,'left valley, cost 3',{s:13.5,f:'#ccc'})+tx(A.X(29),H-14,'deep valley, cost 1',{s:13.5,f:'#ccc'});if(x!==null){if(x0!==x)s+=punto(A.X(x0),A.Y(L2[x0]),8,'none',' stroke="'+PINK+'" stroke-width="1.6" stroke-dasharray="3 3"');s+=punto(A.X(x),A.Y(L2[x])-11,10,PINK,' stroke="#000" stroke-width="2"')}svg.innerHTML=s;
      if(x===null){o.innerHTML='Tap anywhere on the landscape.';return}if(!fine){o.innerHTML='Rolling from state '+x0+'...';return}if(x===29&&x0<best)best=x0;o.innerHTML='From state '+num(x0)+' it stops in state '+num(x)+', at cost '+num(fe(L2[x],1))+'. '+(x===29?bene('The best state.'):male('Stuck')+': both neighbours cost more.')+(best<99?'<br>Leftmost success so far: state '+best+'.':'');m(x===29&&x0===VETTA)}
    draw();
  })();
  /* the five costs of the lecture */
  (function(){
    const h=$('#c9boltz'),C=[12,2,5,8,21];let T=20;const svg=tela(640,330,'Five costs and their Boltzmann probabilities','40rem'),o=out(),v2=v=>.5*Math.pow(400,v/100),inv=t=>100*Math.log(t/.5)/Math.log(400);T=v2(Math.round(inv(20)));h.append(legend([[YEL,'cost','box'],[TEAL,'probability','box']]),svg,cur('temperature T',0,100,1,Math.round(inv(20)),v=>{T=v2(v);draw(1)},v=>ft(v2(v))),o);
    const m=missione(h,'meta','Find the temperature at which the cheapest state has about half of the probability.');
    function draw(u){const p=boltz(C,T);let s=line(40,130,610,130,'#888',1.4)+line(40,290,610,290,'#888',1.4)+tx(26,90,'cost',{s:13.5,f:GRAY,x:' transform="rotate(-90 26 90)"'})+tx(26,230,'probability',{s:13.5,f:GRAY,x:' transform="rotate(-90 26 230)"'});C.forEach((c,i)=>{const x=62+i*112,H=c*5,P=p[i]*125;s+=rect(x,130-H,72,H,YEL,null,' rx="3" fill-opacity=".85"')+lbl(x+36,122-H,c,'#fff',{s:15,w:600})+rect(x,(290-P).toFixed(1),72,P.toFixed(1),TEAL,null,' rx="3" fill-opacity=".85"')+lbl(x+36,(281-P).toFixed(1),p[i]<.001?'<0.001'.replace('<','&lt;'):p[i].toFixed(3),'#fff',{s:15,w:600})+tx(x+36,312,'state '+i,{s:13.5,f:'#bbb'})});svg.innerHTML=s;
      o.innerHTML='At T = '+num(ft(T))+' the state of cost 2 has probability '+num(p[1].toFixed(3))+', the one of cost 21 '+num(p[4]<.001?'less than 0.001':p[4].toFixed(3))+'.<br>'+(T>90?'So hot that costs hardly matter.':T<1?'So cold that only the cheapest counts.':'Cheaper means more likely.');if(u)m(Math.abs(p[1]-.5)<=.02)}
    draw();
  })();
  /* the same on the landscape */
  (function(){
    const h=$('#c9land');let T=8;const W=640,H=330,{A,disegna}=terra(L2,W,H,{b:24}),svg=tela(W,H,'Cost and probability along the landscape','40rem'),o=out(),v2=v=>.1*Math.pow(1000,v/100);T=v2(63);h.append(legend([[YEL,'cost'],[TEAL,'probability at temperature T','box']]),svg,cur('temperature T',0,100,1,63,v=>{T=v2(v);draw()},v=>ft(v2(v))),o);
    function draw(){const p=boltz(L2,T),mx=Math.max(...p);let s='';p.forEach((v,i)=>{const H1=v/mx*240;s+=rect((A.X(i)-6.4).toFixed(1),(H-24-H1).toFixed(1),12.8,H1.toFixed(1),TEAL,null,' fill-opacity=".5"')});s=disegna()+s+A.clip(A.poli(L2.map((c,i)=>[i,c]),YEL,3))+lbl(A.X(29),A.Y(1)-16,'x*',PINK,{s:17,w:600});svg.innerHTML=s;const l=p.slice(0,VETTA).reduce((a,b)=>a+b,0),r=1-l-p[VETTA];
      o.innerHTML='At T = '+num(ft(T))+': '+num((100*l).toFixed(0)+'%')+' of the probability is in the left valley, '+num((100*r).toFixed(0)+'%')+' in the deep one. The best state alone holds '+num((100*p[29]).toFixed(1)+'%')+'.'}
    draw();
  })();
  /* rare good states */
  (function(){
    const h=$('#c9many'),B=[];for(let k=0;k<=20;k++){let b=1;for(let i=0;i<k;i++)b=b*(20-i)/(i+1);B.push(Math.round(b))}let T=2;const svg=tela(640,390,'How many configurations, how likely each one, and how likely each cost','40rem'),o=out();
    h.append(svg,cur('temperature T',.2,5,.05,T,v=>{T=v;draw(1)},v=>v.toFixed(2)),o);const m=missione(h,'raro','Find a temperature at which the cost you see most often is exactly 3.');
    function draw(u){const w=B.map((_,k)=>Math.exp(-k/T)),q=B.map((b,k)=>b*w[k]),z=q.reduce((a,b)=>a+b),P=q.map(v=>v/z),mx=Math.max(...P),top=P.indexOf(mx);let s='';const R=(y,V,c,t)=>{s+=tx(20,y-86,t,{s:14.5,f:c,a:'start',w:600})+line(20,y,630,y,'#777',1.3);V.forEach((v,k)=>{const H=v*76;s+=rect(24+k*29,(y-H).toFixed(1),23,Math.max(H,v>0?.8:0).toFixed(1),c,null,' rx="2" fill-opacity="'+(c===TEAL&&k===top?1:.72)+'"')})};
      R(100,B.map(b=>b/184756),GRAY,'how many configurations have this cost');R(222,w,YEL,'how likely is each one, compared with cost 0');R(344,P.map(v=>v/mx),TEAL,'product: how often you see this cost');for(let k=0;k<=20;k++)s+=tx(35.5+k*29,363,k,{s:12.5,f:k===top?'#fff':GRAY,w:k===top?700:0});s+=tx(325,383,'cost: number of switches that are on',{s:13.5,f:GRAY});svg.innerHTML=s;
      o.innerHTML='The single most likely configuration always costs 0. The cost you see most often is '+num(top)+', '+num((100*mx).toFixed(0)+'%')+' of the time.'+(top===0?'<br>Cold enough: now the best one also wins in practice.':'');if(u)m(top===3)}
    draw();
  })();
  /* Z has too many terms */
  (function(){
    const h=$('#c9z');let n=8;const o=out(),big=el('div','eq'),bar=tela(640,120,'Time to compute the constant on a logarithmic scale','40rem'),fac=k=>{let f=1;for(let i=2;i<=k;i++)f*=i;return f},sup=v=>String(v).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');h.append(big,bar,cur('cities n',4,30,1,n,v=>{n=v;draw(1)}),o);const m=missione(h,'secolo','Find the smallest number of cities for which the sum takes more than a century.');
    function draw(u){const R=fac(n-1)/2,s=R/1e9,e=Math.floor(Math.log10(R)),anni=s/3.156e7;big.innerHTML='\\[ \\frac{('+n+'-1)!}{2} = '+(R<1e7?fk(R).replace(/,/g,'{,}'):(R/Math.pow(10,e)).toFixed(2)+' \\times 10^{'+e+'}')+'\\ \\text{routes} \\]';renderMath(big);
      const X=v=>20+(v+9)/33*600,v=Math.log10(s),M=[[-9,'1 ns'],[-3,'1 ms'],[0,'1 s'],[4.94,'1 day'],[9.5,'1 century'],[17.64,'age of the universe']];let t=line(20,60,620,60,'#777',2)+rect(20,52,Math.max(3,X(clamp(v,-9,24))-20).toFixed(1),16,s>3.156e9?RED:TEAL,null,' rx="6"');M.forEach(([p,l],i)=>{t+=line(X(p),44,X(p),76,'#aaa',1.4)+tx(X(p),i%2?34:98,l,{s:13.5,f:'#ccc'})});bar.innerHTML=t;
      const q=s<1e-3?(s*1e6).toFixed(s<1e-5?3:0)+' microseconds':s<1?(s*1e3).toFixed(1)+' milliseconds':s<120?s.toFixed(1)+' seconds':s<7200?(s/60).toFixed(0)+' minutes':s<172800?(s/3600).toFixed(0)+' hours':anni<1?(s/86400).toFixed(0)+' days':anni<1e6?fk(Math.round(anni*(anni<100?10:1))/(anni<100?10:1))+' years':(anni/Math.pow(10,Math.floor(Math.log10(anni)))).toFixed(1)+' × 10'+sup(Math.floor(Math.log10(anni)))+' years';
      o.innerHTML='To compute \\(Z\\): '+num(q)+'. '+(s>3.156e9?male('Hopeless.'):s>60?'Getting long.':'Easy.')+'<br>To compute one acceptance: one difference of costs, whatever n is.';renderMath(o);if(u)m(n===22)}
    draw();
  })();
  /* the acceptance curve */
  (function(){
    const h=$('#c9acc');let b=.5,d=1;const A=assi({W:600,H:300,x:[-3,6],y:[0,1.12],l:64,b:44}),svg=tela(600,300,'Acceptance probability against cost difference','38rem'),o=out();h.append(legend([[GRN,'acceptance'],[YEL,'the move you are considering','dot']]),svg,cur('inverse temperature β',0,6,.05,b,v=>{b=v;draw(1)},v=>v.toFixed(2)),cur('change of cost Δc',-3,6,.25,d,v=>{d=v;draw(1)},v=>(v>0?'+':'')+f2(v)),o);const m=missione(h,'decimo','Choose β so that a move that costs 2 more is accepted about once in ten.');
    function draw(u){const f=x=>x<=0?1:Math.exp(-b*x),a=f(d);svg.innerHTML=A.base([-3,-2,-1,0,1,2,3,4,5,6],[0,.25,.5,.75,1],'change of cost','probability of accepting')+line(A.X(0),14,A.X(0),A.Y(0),'#555',1.4,' stroke-dasharray="4 4"')+tx(A.X(-1.5),A.Y(.5),'better',{s:15,f:GRN})+tx(A.X(3),A.Y(1.05),'worse',{s:15,f:RED})+A.clip(A.curva(f,GRN,3.4,'',260))+line(A.X(d),A.Y(0),A.X(d),A.Y(a),YEL,1.6,' stroke-dasharray="4 4"')+punto(A.X(d),A.Y(a),8,YEL,' stroke="#000" stroke-width="2"');
      o.innerHTML=(d<=0?'The move does not worsen the cost: '+bene('accepted for sure')+'.':'\\(e^{-'+fe(b,2)+' \\times '+fe(d,2)+'} = '+a.toFixed(3)+'\\): accepted '+num(a<.005?'almost never':'about '+(100*a<1.5?'once':(100*a).toFixed(0)+' times')+' in 100')+'.')+'<br>'+(b===0?'β = 0: everything goes.':b>=5?'Very picky: almost greedy.':'T = 1/β = '+(1/b).toFixed(2)+'.');renderMath(o);if(u)m(d===2&&Math.abs(a-.1)<=.012)}
    draw();
  })();
  /* a chain at fixed temperature */
  (function(){
    const h=$('#c9walk');let T=.3,x=10,t=0,cn=new Float64Array(N2),fu=0;const W=640,H=310,{A,disegna}=terra(L2,W,H,{b:24}),svg=tela(W,H,'A chain moving on the landscape at a fixed temperature','40rem'),o=out();
    const zero=()=>{x=10;t=0;fu=0;cn=new Float64Array(N2)},go=corsa('Run',()=>{for(let k=0;k<12;k++){x=mossa(L2,x,T);t++;cn[x]++;if(!fu&&x>=24){fu=t;draw(1)}}draw(1);return t<20000},33),z=btn('Back to the left valley');z.onclick=()=>{go.stop();zero();draw()};
    h.append(legend([[YEL,'cost'],[TEAL,'time spent so far','box'],[PINK,'current state','dot']]),svg,cur('temperature T',.1,6,.1,T,v=>{T=v;go.stop();zero();draw()},v=>v.toFixed(1)),riga(go,z),o);const m=missione(h,'fuga','Reach the deep valley within 600 steps.');
    function draw(u){const mx=Math.max(1,...cn);let s=disegna();cn.forEach((v,i)=>{if(v)s+=rect((A.X(i)-6.4).toFixed(1),(H-24-v/mx*150).toFixed(1),12.8,(v/mx*150).toFixed(1),TEAL,null,' fill-opacity=".55"')});s+=punto(A.X(x),A.Y(L2[x])-11,10,PINK,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const r=Array.from(cn).slice(VETTA+1).reduce((a,b)=>a+b,0);
      o.innerHTML='Step '+num(fk(t))+'. '+(fu?'It crossed the hill at step '+num(fk(fu))+' and has spent '+num((100*r/t).toFixed(0)+'%')+' of its time on the right.':t?'Still on the left side.':'At the bottom of the left valley.')+'<br>'+(fu&&fu<=600?bene('Quick escape.')+' If you were slow before, that was the temperature, or luck.':T<.5?'At this temperature single uphill steps happen, but climbing the whole hill is very rare.':T>4?'So hot that it hardly notices the valleys.':'Uphill steps happen, but it takes a run of them.');if(u)m(fu>0&&fu<=600)}
    draw();
  })();
  /* one hundred chains cooling together */
  (function(){
    const h=$('#c9cool');let S=300,T0=.2,t=0,P;const n=100,W=640,H=330,{A,disegna}=terra(L2,W,H,{b:24}),svg=tela(W,H,'One hundred chains cooling on the landscape','40rem'),o=out(),semina=()=>{P=Array.from({length:n},()=>Math.floor(Math.random()*N2));t=0},T=()=>t>=S?0:T0*(1-t/S);
    const go=corsa('Cool down',()=>{const k=Math.ceil(S/90);for(let q=0;q<k&&t<S;q++){const Tq=T();for(let i=0;i<n;i++)P[i]=mossa(L2,P[i],Tq);t++}if(t>=S)for(let i=0;i<n;i++)for(let g=0;g<40;g++){const y=[P[i]-1,P[i]+1].filter(v=>v>=0&&v<N2&&L2[v]<L2[P[i]])[0];if(y===undefined)break;P[i]=y}draw(1);return t<S},40,'Stop'),av=go.start;go.start=()=>{if(t>=S||t===0)semina();av()};go.onclick=()=>go.attivo()?go.stop():go.start();
    const riparti=()=>{go.stop();semina();draw()};h.append(svg,scelta('Steps for the whole cooling',[[300,'300'],[3000,'3,000'],[30000,'30,000']],S,v=>{S=v;riparti()}),cur('starting temperature',.2,4,.1,T0,v=>{T0=v;riparti()},v=>v.toFixed(1)),riga(go),o);const m=missione(h,'cento','Bring at least 90 chains out of 100 into the deep valley.');
    function draw(u){const cn={};let s=disegna();P.forEach(x=>{const k=cn[x]=(cn[x]||0)+1;if(k<=26)s+=punto(A.X(x)+(((k-1)%2)*7-3.5)*(k>13?1:0),A.Y(L2[x])-7-((k-1)%13)*9.4,4,PINK,' fill-opacity=".9"')});Object.keys(cn).map(Number).forEach(x=>{if(cn[x]>13&&![-2,-1,1,2].some(d=>(cn[x+d]||0)>cn[x]||cn[x+d]===cn[x]&&d<0))s+=lbl(A.X(+x),A.Y(L2[x])-7-13*9.4-2,cn[x],'#fff',{s:15,w:600})});svg.innerHTML=s;const r=P.filter(x=>x>VETTA).length,fine=t>=S;
      o.innerHTML=(t===0?'A hundred chains in random states.':'Temperature '+num(T().toFixed(2))+', step '+num(fk(t))+' of '+fk(S)+'.')+' In the deep valley: '+num(r)+'.<br>'+(!fine?'':r>=90?bene('Slow enough, and hot enough at the start.'):r>=70?'Better than chance. More time would help.':T0<.6?'Too cold from the beginning: this is just greedy.':'Cooled too fast: they froze on the wrong side.');if(u&&fine)m(r>=90)}
    semina();draw();
  })();
};
/* challenge: the reader is the thermostat */
LAB[9]=function(){
  const h=$('#lab9'),win=sfida(h,'termostato','end in the deepest of four valleys'),W=660,H=330,{A,disegna}=terra(L5,W,H,{b:24}),svg=tela(W,H,'Four valleys and a ball','42rem'),o=out(),S=12000;let T=0,x=6,t=0,tr=[],stato='',prove=0,vinte=0;
  const go=corsa('Start',()=>{for(let k=0;k<30&&t<S;k++){x=mossa(L5,x,T);t++}tr.push([t,T]);if(t>=S){for(let g=0;g<70;g++){const y=[x-1,x+1].filter(v=>v>=0&&v<N5&&L5[v]<L5[x]).sort((a,b)=>L5[a]-L5[b])[0];if(y===undefined)break;x=y}prove++;if(x===48){vinte++;stato='si';win()}else stato='no'}draw();return t<S},33,'Give up'),sl=cur('temperature T',0,5,.05,0,v=>{T=v;if(!go.attivo())draw()},v=>v.toFixed(2));
  go.onclick=()=>{if(go.attivo()){go.stop();stato='';t=0;tr=[];x=6;draw()}else{t=0;tr=[];x=6;stato='';go.start()}};h.append(svg,sl,riga(go),o);
  function draw(){let s=disegna();if(tr.length)s+='<path d="'+tr.map(([a,b],i)=>(i?'L':'M')+(A.X(-1)+a/S*(A.X(N5)-A.X(-1))).toFixed(1)+' '+(12+44-b/5*40).toFixed(1)).join('')+'" fill="none" stroke="'+ORG+'" stroke-width="2.4"/>'+tx(A.X(N5)-4,26,'your temperature',{s:13,f:ORG,a:'end'});s+=punto(A.X(x),A.Y(L5[x])-11,10,PINK,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const at=go.attivo&&go.attivo()&&t<S;
    o.innerHTML=stato==='si'?bene('The deepest valley, cost 1.')+' '+vinte+' of '+prove+(prove===1?' try.':' tries.'):stato==='no'?male('Stopped at cost '+fe(L5[x],1)+'.')+' '+(tr.length&&tr[tr.length-1][1]>1.5?'You were still hot at the end: the last drop was a gamble.':Math.max(...tr.map(v=>v[1]))<.5?'Too cold: crossing a hill took too long.':'Close. Try cooling more slowly around T = 1.')+' '+vinte+' of '+prove+'.':at?'Step '+num(fk(t))+' of '+fk(S)+', cost now '+num(fe(L5[x],1))+'.':'The ball starts in the first valley, cost 3.6. Heat it, let it travel, then cool it.'}
  draw();
};
EX['9a']=()=>({q:'You are in a configuration of cost 12 and the inverse temperature is \\(\\bbt = 0.5\\). With what probability do you accept a proposal of cost 15? And one of cost 8?',f:[{l:'cost 15',a:Math.exp(-1.5),t:.004},{l:'cost 8',a:1,t:.001}],
  h:'Compute the change of cost first, with its sign.',s:'To 15: \\(\\Dc = 3\\), so \\(e^{-0.5 \\cdot 3} = e^{-1.5} \\approx 0.223\\). To 8: \\(\\Dc = -4\\), an improvement, accepted with probability 1.'});
EX['9b']=()=>({q:'A problem has only two configurations, of cost 2 and 5. At temperature \\(\\Tt = 3\\), what is the Boltzmann probability of the cheaper one? And what becomes of it when \\(\\Tt\\) is enormous?',f:[{l:'at \\(\\Tt = 3\\)',a:1/(1+Math.exp(-1)),t:.003},{l:'enormous \\(\\Tt\\)',a:.5,t:.003}],
  h:'You may subtract the same number from both costs: the probabilities do not change.',s:'Weights \\(e^{-2/3}\\) and \\(e^{-5/3}\\): dividing by the first, 1 and \\(e^{-1} \\approx 0.368\\). So \\(1/1.368 \\approx 0.731\\). When \\(\\Tt\\) grows both weights tend to 1, and the probability to 1/2.'});
QZ['9a']=()=>[{q:'You add 100 to the cost of every state and keep the same temperature. What happens to the Boltzmann probabilities?',o:['They all become smaller','They become more uniform','They do not change','They concentrate on the minimum'],a:2,e:'Every weight is multiplied by the same factor \\(e^{-100/T}\\), and so is \\(Z\\). Only differences of cost matter.',h:'What factor appears in every exponential, and also in their sum?'}];
QZ['9b']=()=>[{q:'\\(\\bbt = 2\\) and a move worsens the cost by 0.5. How often is it accepted?',o:['About 37% of the time','About 78% of the time','Never','About 14% of the time'],a:0,e:'\\(e^{-2 \\cdot 0.5} = e^{-1} \\approx 0.37\\).',h:'Multiply the two numbers and put a minus in front.'}];
QZ['9c']=()=>[{q:'When the temperature is lowered, where does the next round of MCMC steps start from?',o:['From a new random configuration, to explore another region','From the best configuration seen so far, to lose nothing','From the global minimum, which is now easier to keep','From the configuration where the previous round stopped'],a:3,e:'Every time you continue from where you left: that state is already typical of a temperature only slightly higher.',h:'Look at the pseudocode: how many times is <code>x</code> initialized?'}];
QZ['9']=()=>[
  {q:'Why is there no universal scale of temperatures that works for every problem?',o:['Because every computer rounds the exponentials in its own way, and the scale moves','Because what counts is \\(\\bbt\\Dc\\), and the typical size of \\(\\Dc\\) changes from problem to problem','Because the temperature must be an integer, and for some problems no integer is suitable','Because \\(Z\\) is different for each problem, and you need it before you can choose \\(\\Tt\\)'],a:1,e:'A temperature is hot or cold only compared with the differences of cost between neighbours. Costs in metres and in kilometres need values of \\(\\bbt\\) a thousand times apart. A theory question of the past exams.',h:'Which product enters the acceptance?'},
  {q:'With \\(\\bbt = \\infty\\), what does the algorithm do?',o:['A random walk: every move is accepted, whatever it costs','It samples all the configurations with equal probability','The greedy algorithm: only moves that do not worsen the cost','Nothing, because the exponential is not defined'],a:2,e:'\\(e^{-\\infty}=0\\) for any worsening. That is why the last annealing step is a greedy finish.',h:'What is left of the acceptance when \\(\\Dc\\) is positive?'},
  {q:'Why is it so important that \\(Z\\) cancels?',o:['It has one term per configuration, and there are far too many to add up','It could be negative, and then the probabilities would make no sense','It depends on the starting state, which is chosen at random','It changes at every MCMC step, so you would have to update it'],a:0,e:'With 22 cities it would already take centuries. The ratio of two probabilities needs only the two costs.',h:'How many terms does the sum have for the traveling salesman?'},
  {q:'Two states have costs 4 and 6. At temperature 1, how many times more likely is the first?',o:['2 times','1.5 times','About 20 times','About 7.4 times'],a:3,e:'The ratio is \\(e^{-4}/e^{-6} = e^{2} \\approx 7.39\\).',h:'Write the ratio of the two exponentials: which difference appears?'},
  {q:'At a middling temperature a chain is usually found in a state of medium cost, not in the best one. Why?',o:['Because the medium states are individually more likely','Because there are many more medium states than good ones','Because the chain has not run long enough','Because the best state is never proposed'],a:1,e:'Each good state is individually more likely, but they are few. Number times probability is what you see.',h:'Think of the twenty switches: how many configurations cost 0, how many cost 10?'}
];
})();
