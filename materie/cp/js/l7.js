/* Lesson 7: random walks, Markov chains, transition matrix, stationary distribution */
(function(){
STELLE[7]=['raggio','griglia','ago','memoria','acqua','toro','cella','accordo','lungo','sfida|cp|riposo'];
/* the three-tank chain: Q[j][i] = probability of going from i to j; stationary distribution 1/7, 2/7, 4/7 */
const Q3=[[.5,.25,0],[.5,.25,.25],[0,.5,.75]],PI3=[1/7,2/7,4/7];
const passo=(Q,p)=>Q.map(r=>r.reduce((a,q,i)=>a+q*p[i],0));
/* three tanks with their roads: level p, drops in flight (u from 0 to 1) */
function vasche(Q,p,u,opt){opt=opt||{};const X=[70,280,490],w=100,yb=250,hh=150;let s='';const C=i=>X[i]+w/2;
  const vie=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j&&Q[j][i]>0)vie.push([i,j,Q[j][i]]);
  const geo=(i,j)=>{const su=i<j,lung=Math.abs(i-j)>1,y=su?82:264,k=.26,x1=C(i)+(su?18:-18),x2=C(j)+(su?-18:18);return {x1,x2,y,cy:su?y-Math.abs(x2-x1)*k:y+Math.abs(x2-x1)*k}};
  vie.forEach(([i,j,q])=>{const g=geo(i,j);s+=freccia(g.x1,g.y,g.x2,g.y,{c:'#6f7a82',w:2,k:.26,t:fe(q,2),tc:'#fff',ts:15,td:13})});
  for(let i=0;i<3;i++){const h=clamp(p[i],0,1)*hh;s+=rect(X[i],yb-hh,w,hh,'#0b1114','#56636b',' rx="8"')+rect(X[i]+2,(yb-h).toFixed(1),w-4,Math.max(0,h-2).toFixed(1),TEAL,null,' rx="6" fill-opacity=".78"')+lbl(C(i),yb-hh/2+7,p[i].toFixed(3),'#fff',{s:19,w:600});
    s+=tx(X[i]+w-14,yb-hh+22,i+1,{s:15,f:'#9fb0b8',w:600});if(Q[i][i]>0)s+=tx(X[i]+w+8,yb-14,'stays',{s:12.5,f:GRAY,a:'start'})+tx(X[i]+w+8,yb+4,fe(Q[i][i],2),{s:15,f:'#fff',a:'start'})}
  if(u>0&&u<1)vie.forEach(([i,j,q])=>{const g=geo(i,j),m=q*opt.da[i];if(m<.003)return;const n=Math.max(1,Math.round(m*22));for(let k=0;k<n;k++){const t=clamp(u*1.5-k/n*.5,0,1);if(t<=0||t>=1)continue;const a=(1-t)*(1-t),b=2*t*(1-t),c=t*t,mx=(g.x1+g.x2)/2;s+=punto(a*g.x1+b*mx+c*g.x2,a*g.y+b*g.cy+c*g.y,4.4,TEAL)}});
  return s}
/* five-state random chain, as in the lecture's transition_matrix */
const Q5=(()=>{const r=seme(51),A=Array.from({length:5},()=>Array.from({length:5},()=>r()));for(let i=0;i<5;i++){const t=A.reduce((a,R)=>a+R[i],0);A.forEach(R=>{R[i]/=t})}return A})();
const P5=[[1,0,0,0,0],[0,0,0,0,1],[.2,.2,.2,.2,.2],[0,.7,0,.3,0]];
INIT[7]=function(){
  codeHL($('#lezione-7'));
  /* the crowd */
  (function(){
    const h=$('#c7walk'),D=[[0,1],[0,-1],[1,0],[-1,0]],M=30,W=520,c=8,X=v=>W/2+v*c;let n=1,t=0,P,tr,r=8;const svg=tela(W,W-20,'Random walkers on a square grid seen from above','32rem'),o=out();
    const nuovo=()=>{P=Array.from({length:n},()=>[0,0]);tr=Array.from({length:Math.min(n,10)},()=>[[0,0]]);t=0};
    const uno=()=>{P.forEach((p,k)=>{const m=D[Math.floor(Math.random()*4)];p[0]+=m[0];p[1]+=m[1];if(k<tr.length)tr[k].push([p[0],p[1]])});t++};
    const go=corsa('Walk',()=>{if(t>=100)return false;uno();draw(1);return t<100},70),st=btn('One step'),nw=btn('Start again'),rs=cur('radius of the circle',0,30,.5,r,v=>{r=v;draw(1)});
    st.onclick=()=>{go.stop();if(t<100)uno();draw(1)};nw.onclick=()=>{go.stop();nuovo();draw()};
    h.append(scelta('How many walkers?',[[1,'1'],[10,'10'],[1000,'1,000']],n,v=>{go.stop();n=v;nuovo();draw()}),svg,riga(go,st,nw),rs,o);
    const m=missione(h,'raggio','With 1,000 walkers at step 100, find the circle that holds about half of the crowd.');
    const COL=[TEAL,ORG,BLUE,PINK,YEL,GRN,PUR,RED,'#8fd3ff','#ffd27f'];
    function draw(u){let s='';for(let v=-M;v<=M;v+=2)s+=line(X(v),10,X(v),W-30,'#171717',1)+line(10,X(v)-10,W-10,X(v)-10,'#171717',1);const Y=v=>X(-v)-10;let dn=0,dd=0;
      if(n===1000){const C={};P.forEach(p=>{const k=p[0]+','+p[1];C[k]=(C[k]||0)+1});Object.keys(C).forEach(k=>{const [a,b]=k.split(',').map(Number);if(Math.abs(a)<=M&&Math.abs(b)<=M)s+=rect(X(a)-c/2,Y(b)-c/2,c,c,TEAL,null,' fill-opacity="'+Math.min(1,.22+C[k]*.13).toFixed(2)+'"')});
        s+=punto(X(0),Y(0),Math.max(.1,r*c),'none',' stroke="'+PINK+'" stroke-width="2.4" stroke-dasharray="7 5"');P.forEach(p=>{const q=Math.hypot(p[0],p[1]);dd+=q;if(q<=r)dn++})}
      else{tr.forEach((T,k)=>{s+='<path d="'+T.map((p,i)=>(i?'L':'M')+X(p[0])+' '+Y(p[1])).join('')+'" fill="none" stroke="'+COL[k]+'" stroke-width="2" stroke-opacity=".75"/>'});P.forEach((p,k)=>{s+=punto(X(p[0]),Y(p[1]),6,COL[k%10],' stroke="#000" stroke-width="1.5"');dd+=Math.hypot(p[0],p[1])})}
      s+=punto(X(0),Y(0),3,'#fff');svg.innerHTML=s;rs.hidden=n!==1000;nw.disabled=t===0;st.disabled=go.disabled=t>=100;const q=dn/n;
      o.innerHTML='Step '+num(t)+' of 100. '+(n===1?(t?'He is at ('+neg(P[0][0])+', '+neg(P[0][1])+'), '+f1(dd)+' from the start.':'He stands in the centre.')+'<br>'+(t>=100?'Start again: he will end somewhere else.':'Every step is one of four, with probability 1/4 each.'):'Average distance from the start: '+f1(dd/n)+'.<br>'+(n===10?(t>=100?'Ten paths, ten different stories.':'Ten walkers, ten colours.'):'The circle of radius '+r+' holds '+num(Math.round(q*100)+'%')+' of the crowd'+(t>=100&&Math.abs(q-.5)<=.04?': '+bene('half of it')+'. Start again and check: it hardly changes.':'.')));
      if(u)m(n===1000&&t>=100&&Math.abs(q-.5)<=.04)}
    nuovo();{const g=seme(4);for(let i=0;i<60;i++){const q=D[Math.floor(g()*4)];P[0][0]+=q[0];P[0][1]+=q[1];tr[0].push([P[0][0],P[0][1]]);t++}}draw();
  })();
  /* error of random points and of a grid */
  (function(){
    const h=$('#c7vol');let mm=1,e=2;const A=assi({W:600,H:320,x:[1,8],y:[-4.2,0],l:66,b:46}),svg=tela(600,320,'Error against number of points for random points and for a grid','38rem'),o=out(),P10=k=>'10'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.floor(k/10)].replace('⁰','')+'⁰¹²³⁴⁵⁶⁷⁸⁹'[k%10],MN='⁰¹²³⁴⁵⁶⁷⁸⁹';
    h.append(legend([[TEAL,'random points: 1/√n'],[PUR,'regular grid: 1/ᵐ√n'],[ORG,'error you want','dash']]),svg,cur('dimensions m',1,10,1,mm,v=>{mm=v;draw(1)}),o);
    const m=missione(h,'griglia','Find the smallest number of dimensions in which random points need fewer points than a grid for the same error.');
    function draw(u){let s=A.base([1,2,3,4,5,6,7,8].map(k=>[k,P10(k)]),[0,1,2,3,4].map(k=>[-k,k?'10⁻'+MN[k]:'1']),'number of points n','error');s+=A.clip(A.curva(x=>-x/2,TEAL,3.4)+A.curva(x=>-x/mm,PUR,3.4))+line(A.X(1),A.Y(-e),A.X(8),A.Y(-e),ORG,1.6,' stroke-dasharray="6 5"');
      const a=2*e,b=mm*e;[[a,TEAL],[b,PUR]].forEach(([v,c])=>{if(v<=8)s+=line(A.X(v),A.Y(-e),A.X(v),A.H-46,c,1.4,' stroke-dasharray="3 4"')+punto(A.X(v),A.Y(-e),6,c,' stroke="#000" stroke-width="2"')});svg.innerHTML=s;
      o.innerHTML='For an error of 0.01, random points need about '+kol(TEAL,P10(a))+' of them, in any dimension. A grid in '+mm+(mm===1?' dimension':' dimensions')+' needs about '+kol(PUR,P10(b))+'.<br>'+(b<a?'Here the grid is far better.':b===a?'A tie.':bene('Random points win')+' by a factor '+P10(b-a)+'.');if(u)m(mm===3)}
    draw();
  })();
  /* a function concentrated in a small disc */
  (function(){
    const h=$('#c7needle');let q=.3,pts=null,E=[];const W=600,H=430,L=280,x0_=160,y0_=12,svg=tela(W,H,'A square with a disc where the function is large, random points, and a line with the last estimates','38rem'),o=out(),b=pieno('Throw 100 points');
    b.onclick=()=>{pts=Array.from({length:100},()=>[Math.random(),Math.random()]);const k=pts.filter(p=>Math.hypot(p[0]-.62,p[1]-.4)<=q).length;E.push(k/100/(Math.PI*q*q));if(E.length>12)E.shift();draw(1,k)};
    h.append(legend([[YEL,'where the function is large','box'],['#fff','points outside','dot'],[RED,'points inside','dot'],[PINK,'exact value: 1','dash']]),svg,cur('radius of the disc',.02,.36,.01,q,v=>{q=v;pts=null;E=[];draw()},v=>v.toFixed(2)),riga(b),o);
    const m=missione(h,'ago','Make the disc so small that 100 points miss it completely.');
    function draw(u,k){let s=rect(x0_,y0_,L,L,'#0d0d0d','#777')+'<circle cx="'+(x0_+.62*L)+'" cy="'+(y0_+.4*L)+'" r="'+(q*L).toFixed(1)+'" fill="'+YEL+'" fill-opacity=".75"/>';if(pts)pts.forEach(p=>{const i=Math.hypot(p[0]-.62,p[1]-.4)<=q;s+=punto(x0_+p[0]*L,y0_+p[1]*L,i?4.6:2.6,i?RED:'#ddd',i?' stroke="#000" stroke-width="1"':'')});
      const mx=Math.max(3,...E)*1.05,X=v=>70+v/mx*470,y=352;s+=line(70,y,548,y,'#777',1.5)+line(X(1),y-22,X(1),y+22,PINK,2.4,' stroke-dasharray="5 4"');[0,1,mx>12?Math.floor(mx/5)*5:mx>4?Math.floor(mx):2].forEach(v=>{s+=tx(X(v),y+40,v,{s:13,f:GRAY})});E.forEach((v,i)=>{const z=i===E.length-1;s+=punto(X(v),y-(i%3-1)*7,z?7:5,z?ORG:'#cfcfcf',' fill-opacity="'+(z?1:.6)+'"')});s+=tx(309,y+64,'estimates of the integral',{s:13.5,f:GRAY});svg.innerHTML=s;
      const a=Math.PI*q*q*100;o.innerHTML=k===undefined?'The disc covers '+fe(a,1)+'% of the box: of 100 points, expect about '+fe(a,1)+' inside.':'Points inside: '+num(k)+'. Estimate: '+num(k)+'/100 × '+fe(1/(Math.PI*q*q),1)+' = '+(Math.abs(E[E.length-1]-1)<.25?bene(E[E.length-1].toFixed(2)):male(E[E.length-1].toFixed(2)))+'.<br>'+(k===0?'Not one point found the disc: the estimate is 0, and nothing warns you.':'The exact value is 1. Throw again and watch the spread.');if(u)m(k===0)}
    {const g=seme(7);let k=0;for(let j=0;j<4;j++){pts=Array.from({length:100},()=>[g(),g()]);k=pts.filter(p=>Math.hypot(p[0]-.62,p[1]-.4)<=q).length;E.push(k/100/(Math.PI*q*q))}draw(0,k)}
  })();
  /* is the present enough? */
  (function(){
    const h=$('#c7memo');let m;smista(h,[['The drunk walker: the state is his position on the grid.',0,'His next position depends only on the current one: four neighbours, 1/4 each.'],
      ['Cards drawn from a deck and not put back: the state is the last card drawn.',1,'You also need the cards drawn earlier, because they cannot come out again.'],
      ['A board game with one die: the state is the square you stand on.',0,'The next square is the current one plus the roll. How you got there is irrelevant.'],
      ['A walker who never steps on a corner he has already visited: the state is his position.',1,'To know which neighbours are allowed you need the whole path so far.'],
      ['The sum of all the dice rolled so far: the state is the current sum.',0,'The new sum is the old sum plus one roll. The single rolls no longer matter.']],['the present is enough','the past matters too'],{pick:'Is it a Markov chain with this state?',hint:'Ask yourself: if I erase everything but the current state, can I still say how likely each next state is?',on:(f)=>m(f)});
    m=missione(h,'memoria','Classify all five without a mistake.');
  })();
  /* the tanks */
  (function(){
    const h=$('#c7flow');let p=[1,0,0],da=p,t=0,mv=null,ini=0,fermo=false;const ST=[[1,0,0],[0,0,1],[1/3,1/3,1/3]],svg=tela(660,345,'Three tanks connected by roads; the water is probability','42rem'),o=out(),b=pieno('One step'),z=btn('Back to the start');
    const reset=()=>{if(mv)mv.stop();mv=null;p=ST[ini].slice();da=p;t=0;fermo=false;b.disabled=false;draw(0)};
    b.onclick=()=>{if(mv)return;da=p.slice();const q=passo(Q3,p);b.disabled=true;mv=moto(1000,u=>{p=da.map((v,i)=>v+(q[i]-v)*u);draw(u)},()=>{p=q;t++;mv=null;b.disabled=false;fermo=da.every((v,i)=>Math.abs(v-q[i])<.001);draw(0,1)})};z.onclick=reset;
    h.append(scelta('Where does the water start?',[[0,'all in 1'],[1,'all in 3'],[2,'one third each']],0,v=>{ini=v;reset()}),svg,riga(b,z),o);const m=missione(h,'acqua','Keep stepping until a whole step moves less than 0.001 of water in every tank.');
    function draw(u,us){svg.innerHTML=vasche(Q3,p,u,{da});if(u>0&&u<1)return;const c=[0,1,2].map(i=>fe(Q3[1][i],2)+' × '+da[i].toFixed(3)).join(' + ');
      o.innerHTML='Step '+num(t)+'. '+(t?'Tank 2 received '+c+' = '+kol(TEAL,p[1].toFixed(3))+'.':'Press the button to let one tick go by.')+'<br>'+(fermo?bene('Still water')+': the flows go on, but every tank gets back exactly what it gives.':'The three levels add up to '+(p[0]+p[1]+p[2]).toFixed(3)+'.');if(us)m(fermo)}
    draw(0);
  })();
  /* periodic boundary conditions */
  (function(){
    const h=$('#c7torus');let p=[0,0],n=0,last=null;const W=420,H=390,c=50,X=j=>60+j*c,Y=i=>30+i*c,svg=tela(W,H,'A 7 by 7 grid whose opposite sides are joined','26rem'),o=out(),B=[['Up',[-1,0]],['Down',[1,0]],['Left',[0,-1]],['Right',[0,1]]].map(([t,d])=>{const b=btn(t);b.onclick=()=>{const g=[p[0]+d[0],p[1]+d[1]],q=g.map(v=>(v+7)%7);last=[p,d,g,q];p=q;n++;draw(1)};return b}),z=btn('Back to (0, 0)');z.onclick=()=>{p=[0,0];n=0;last=null;draw()};
    h.append(svg,riga(...B),riga(z),o);const m=missione(h,'toro','From (0, 0) reach the opposite corner, (6, 6), in only two moves.');
    function draw(u){let s='';for(let i=0;i<7;i++)s+=line(X(0),Y(i),X(6),Y(i),'#3a3a3a',1.6)+line(X(i),Y(0),X(i),Y(6),'#3a3a3a',1.6)+tx(X(i),Y(0)-14,i,{s:13,f:GRAY})+tx(X(0)-22,Y(i)+5,i,{s:13,f:GRAY});for(let i=0;i<7;i++)for(let j=0;j<7;j++)s+=punto(X(j),Y(i),3,'#666');
      if(last){const [a,d,g,q]=last,w=g[0]!==q[0]||g[1]!==q[1];if(w){s+=freccia(X(a[1]),Y(a[0]),X(a[1])+d[1]*34,Y(a[0])+d[0]*34,{c:PINK,w:3,r1:12})+freccia(X(q[1])-d[1]*36,Y(q[0])-d[0]*36,X(q[1]),Y(q[0]),{c:PINK,w:3,r2:13,dash:'5 4'})}else s+=freccia(X(a[1]),Y(a[0]),X(q[1]),Y(q[0]),{c:ORG,w:3,r2:13})}
      s+=punto(X(6),Y(6),13,'none',' stroke="'+GRN+'" stroke-width="2.4" stroke-dasharray="4 4"')+punto(X(p[1]),Y(p[0]),12,ORG,' stroke="#000" stroke-width="2"');svg.innerHTML=s;
      o.innerHTML=last?cod('pos + m')+' = ('+neg(last[2][0])+', '+neg(last[2][1])+'), and '+cod('% 7')+' gives ('+p[0]+', '+p[1]+').<br>'+(last[2][0]!==p[0]||last[2][1]!==p[1]?bene('Out from one side, back from the other.'):'No edge crossed.')+' Moves: '+n+'.':'You are at (0, 0). Move with the buttons.';if(u)m(p[0]===6&&p[1]===6&&n===2)}
    draw();
  })();
  /* the 9 by 9 matrix */
  (function(){
    const h=$('#c7Q');let src=5,dst=null;const W=660,H=330,lab=k=>[Math.floor((k-1)/3),(k-1)%3],id=(r,c)=>((r+3)%3)*3+((c+3)%3)+1,nb=k=>{const [r,c]=lab(k);return [id(r+1,c),id(r-1,c),id(r,c+1),id(r,c-1)]},GX=k=>48+lab(k)[1]*84,GY=k=>250-lab(k)[0]*84,svg=tela(W,H,'The nine states of a 3 by 3 grid and their transition matrix','42rem'),o=out(),mx=346,my=32,cw=32;
    h.append(legend([[ORG,'source i: the column','box'],[PINK,'destination j: the row','box']]),svg,o);toccabile(svg,t=>{const a=t.split(',');if(a[0]==='n'){src=+a[1];dst=null}else{dst=+a[1]+1;src=+a[2]+1}draw(1)});const m=missione(h,'cella','Tap the cell of the matrix that holds the probability of going from 4 to 5.');
    function draw(u){let s='';for(let k=1;k<=9;k++){const [r,c]=lab(k);if(c<2)s+=line(GX(k),GY(k),GX(k+1),GY(k),'#7a6a2a',3);if(r<2)s+=line(GX(k),GY(k),GX(k+3),GY(k+3),'#7a6a2a',3)}
      const D=nb(src),[r0,c0]=lab(src);D.forEach(d=>{const [r,c]=lab(d),wrap=Math.abs(r-r0)>1||Math.abs(c-c0)>1,on=dst===null||dst===d,q=on?PINK:'#6b4a66';if(!wrap)s+=freccia(GX(src),GY(src),GX(d),GY(d),{c:q,w:3,r1:17,r2:18});else{const dx=Math.sign(c0-c),dy=-Math.sign(r0-r);s+=freccia(GX(src),GY(src),GX(src)+dx*40,GY(src)+dy*40,{c:q,w:3,r1:17,dash:'4 4'})+freccia(GX(d)-dx*42,GY(d)-dy*42,GX(d),GY(d),{c:q,w:3,r2:18,dash:'4 4'})}});
      for(let k=1;k<=9;k++)s+=nodo(GX(k),GY(k),k,{r:16,t:'n,'+k,f:k===src?ORG:'#111',c:k===src?ORG:k===dst?PINK:'#bbb',w:k===dst?3.4:2,tc:k===src?'#000':'#fff'});
      const A=Array.from({length:9},(_,j)=>Array.from({length:9},(_,i)=>nb(i+1).includes(j+1)?'¼':'')),R=Array.from({length:9},(_,k)=>k+1);s+=tab(mx,my,A,{cw,ch:cw,s:15,rows:R,cols:R,t:'c',cc:i=>i+1===src?ORG:null,rc:i=>i+1===dst?PINK:null,fill:(j,i)=>i+1===src&&j+1===dst?PBG:i+1===src?OBG:j+1===dst?'rgba(220,117,205,.1)':null,st:(j,i)=>i+1===src&&j+1===dst?PINK:null,sw:(j,i)=>i+1===src&&j+1===dst?2.6:1,fc:(j,i)=>i+1===src?'#fff':'#9a9a9a'});svg.innerHTML=s;
      o.innerHTML=dst===null?'Column '+src+' of \\(\\Qm\\): from '+src+' you go to '+D.slice().sort().join(', ')+', with probability 1/4 each. The column adds up to 1.':'\\(\\Qm_{'+dst+','+src+'}\\) is the probability of going from '+src+' to '+dst+': '+(D.includes(dst)?bene('1/4'):dst===src?'0, the walker never stands still':'0, they are not neighbours')+'.';renderMath(o);if(u)m(dst===5&&src===4)}
    draw();
  })();
  /* four starts, one destination */
  (function(){
    const h=$('#c7conv');let t=0;const inf=(()=>{let p=P5[0];for(let k=0;k<400;k++)p=passo(Q5,p);return p})(),R=k=>P5.map(p=>{let q=p;for(let i=0;i<k;i++)q=passo(Q5,q);return q}),W=660,H=330,svg=tela(W,H,'Four probability vectors after t steps','42rem'),o=out(),NM=['all in state 1','all in state 5','one fifth each','0.7 in 2, 0.3 in 4'];
    h.append(legend([[TEAL,'probability after t steps','box'],[PINK,'the common limit','dash']]),svg,cur('steps t',0,12,1,0,v=>{t=v;draw(1)}),o);const m=missione(h,'accordo','Find the first step at which the four vectors agree to two decimals.');const ok=k=>{const V=R(k).map(p=>p.map(v=>v.toFixed(2)).join());return V.every(v=>v===V[0])};let first=0;while(!ok(first))first++;
    function draw(u){const V=R(t);let s='';V.forEach((p,k)=>{const x=20+(k%2)*325,y=22+Math.floor(k/2)*160;s+=tx(x+150,y,'start: '+NM[k],{s:13.5,f:'#ddd'});p.forEach((v,i)=>{const X=x+14+i*57,h_=v*92,yb=y+112;s+=rect(X,(yb-h_).toFixed(1),44,h_.toFixed(1),TEAL,null,' rx="3"')+line(X-4,(yb-inf[i]*92).toFixed(1),X+48,(yb-inf[i]*92).toFixed(1),PINK,2,' stroke-dasharray="5 3"')+tx(X+22,yb+19,v.toFixed(2),{s:13.5,f:'#fff'})});s+=line(x+6,y+112,x+298,y+112,'#888',1.4)});svg.innerHTML=s;
      const d=Math.max(...[0,1,2,3,4].map(i=>Math.max(...V.map(p=>p[i]))-Math.min(...V.map(p=>p[i]))));o.innerHTML='After '+num(t)+(t===1?' step':' steps')+' the largest disagreement between two starts is '+num(d<.0005?'less than 0.001':d.toFixed(3))+'.<br>'+(t===0?'Four very different beginnings.':ok(t)?bene('The start no longer shows')+' at two decimals.':'The starts are being forgotten.');if(u)m(t===first)}
    draw();
  })();
  /* time spent by one walker */
  (function(){
    const h=$('#c7time');let x=0,N=0,c=[0,0,0],S=[];const W=600,H=300,svg=tela(W,H,'Fraction of time spent by one walker in each of the three states','38rem'),o=out();
    const uno=()=>{const u=Math.random();let a=0,j=0;for(;j<3;j++){a+=Q3[j][x];if(u<a)break}x=Math.min(j,2);c[x]++;N++;S.push(x);if(S.length>40)S.shift()},b1=btn('1 step'),go=corsa('Run',()=>{for(let k=0;k<(N<400?6:40);k++)uno();draw(1)},60),z=btn('Clear');b1.onclick=()=>{go.stop();uno();draw(1)};z.onclick=()=>{go.stop();x=0;N=0;c=[0,0,0];S=[];draw()};
    h.append(legend([[BLUE,'fraction of time so far','box'],[PINK,'stationary probability','dash']]),svg,riga(go,b1,z),o);const m=missione(h,'lungo','After at least 500 steps, stop the walker while all three fractions are within 0.01 of the dashed marks.');
    function draw(u){let s='';const K3=[TEAL,ORG,PUR];[0,1,2].forEach(i=>{const f=N?c[i]/N:0,X=90+i*160,hh=f*270,y=190;s+=rect(X,(y-hh).toFixed(1),100,hh.toFixed(1),BLUE,null,' rx="4" fill-opacity=".85"')+line(X-12,(y-PI3[i]*270).toFixed(1),X+112,(y-PI3[i]*270).toFixed(1),PINK,2.6,' stroke-dasharray="7 5"')+tx(X+50,y+22,'state '+(i+1),{s:14,f:'#ddd'})+tx(X+50,y+42,N?f.toFixed(3):'',{s:15,f:'#fff',w:600})});s+=line(60,190,540,190,'#999',1.4);
      S.forEach((v,i)=>{s+=rect(20+i*14,254,12,26,K3[v],null,' rx="2" fill-opacity=".85"')+tx(26+i*14,272,v+1,{s:12.5,f:'#000',w:600})});svg.innerHTML=s;const d=N?Math.max(...c.map((v,i)=>Math.abs(v/N-PI3[i]))):1,ok=N>=500&&d<=.01;
      o.innerHTML=!N?'One walker, starting in state 1.':'After '+num(fk(N))+(N===1?' step':' steps')+' the largest gap from the stationary distribution is '+num(d.toFixed(3))+'.<br>'+(ok?bene('Close')+'. He is still jumping: it is the fractions that settle.':'The walker never stops, but his fractions slow down.');if(u)m(ok&&!go.attivo())}
    go.addEventListener('click',()=>draw(1));{const g=seme(3);for(let k=0;k<40;k++){let a=0,j=0;const v=g();for(;j<3;j++){a+=Q3[j][x];if(v<a)break}x=Math.min(j,2);c[x]++;N++;S.push(x)}}draw();
  })();
};
/* challenge: pour the stationary distribution by hand, for two chains */
LAB[7]=function(){
  const h=$('#lab7'),win=sfida(h,'riposo','pour the water so that one step moves nothing');
  const CH=[{Q:[[.5,.2,0],[.5,.5,.5],[0,.3,.5]],pi:[.2,.5,.3]},{Q:[[.7,0,.75],[.3,.5,0],[0,.5,.25]],pi:[.5,.3,.2]}];let k=0,a=6,b=6,mv=null,p=[.3,.3,.4],da=p,res='';
  const hd=el('div','pick'),svg=tela(660,345,'Three tanks to fill by hand','42rem'),o=out(),go=pieno('Let one step go by'),nx=btn('Second chain'),lv=()=>{p=[a/20,b/20,(20-a-b)/20];da=p};
  const s1=cur('tank 1',0,20,1,a,v=>{a=v;if(a+b>20){b=20-a;s2.set(b)}mossa()},v=>(v/20).toFixed(2)),s2=cur('tank 2',0,20,1,b,v=>{b=v;if(a+b>20){a=20-b;s1.set(a)}mossa()},v=>(v/20).toFixed(2));
  h.append(hd,svg,s1,s2,riga(go,nx),o);
  function mossa(){if(mv){mv.stop();mv=null}go.disabled=false;lv();res='';draw(0)}
  go.onclick=()=>{lv();const q=passo(CH[k].Q,p),d=Math.max(...q.map((v,i)=>Math.abs(v-da[i]))),i=q.map((v,j)=>Math.abs(v-da[j])).indexOf(d);go.disabled=true;mv=moto(1100,u=>{p=da.map((v,j)=>v+(q[j]-v)*u);draw(u)},()=>{mv=null;go.disabled=false;
    if(d<1e-9){res=bene('Nothing moved.')+' '+(k?'Here no pair of tanks is balanced: the water goes round, and still every level stays.':'In this chain every pair of neighbours exchanges equal amounts.');if(k===0)nx.hidden=false;else win()}
    else res='Tank '+(i+1)+' went from '+da[i].toFixed(2)+' to '+q[i].toFixed(3)+': it '+(q[i]>da[i]?'receives more than it gives, so give it more water at the start.':'gives more than it receives, so it should start with less.');draw(0)})};
  nx.onclick=()=>{k=1;a=b=6;s1.set(6);s2.set(6);nx.hidden=true;mossa()};nx.hidden=true;
  function draw(u){hd.textContent='Chain '+(k+1)+' of 2';svg.innerHTML=vasche(CH[k].Q,p,u,{da});if(!(u>0&&u<1))o.innerHTML=res||'Set the levels, then let one step go by.'}
  mossa();
};
EX['7a']=()=>({q:'In the chain of the tanks, half of tank 1 stays and half goes to tank 2; tank 2 sends 0.25 to tank 1 and 0.5 to tank 3; tank 3 sends 0.25 to tank 2. At some moment the levels are \\(\\prho = (0.4,\\ 0.4,\\ 0.2)\\). What are the levels of tanks 1 and 3 one step later?',f:[{l:'tank 1',a:.3,t:.0015},{l:'tank 3',a:.35,t:.0015}],
  h:'For each tank, add what stays and what arrives. What stays in tank 3 is what does not leave it.',s:'Tank 1: 0.5 · 0.4 + 0.25 · 0.4 = 0.3. Tank 3 keeps 0.75 of its water: 0.5 · 0.4 + 0.75 · 0.2 = 0.35. Tank 2 gets the rest, 0.35.'});
EX['7b']=()=>({q:'A chain has two states. From state 1 it goes to state 2 with probability 0.1, and stays otherwise. From state 2 it goes to state 1 with probability 0.5. What is the stationary probability of state 1?',f:[{l:'\\(\\prho^\\star_1\\)',a:5/6,t:.004}],
  h:'At rest, the water that goes from 1 to 2 must equal the water that comes back.',s:'Balance: \\(0.1\\,\\prho_1 = 0.5\\,\\prho_2\\), so \\(\\prho_1 = 5\\,\\prho_2\\). Together they make 1, so \\(\\prho_1 = 5/6 \\approx 0.833\\).'});
QZ['7a']=()=>[{q:'You need the volume of a region in 6 dimensions. With 10,000 random points the typical error is 0.01. How many random points for an error of 0.001?',o:['100,000','1,000,000','10,000,000,000','20,000'],a:1,e:'The error goes like \\(1/\\sqrt{n}\\): ten times smaller needs \\(10^2 = 100\\) times more points. The number of dimensions does not enter.',h:'By how much must \\(\\sqrt{n}\\) grow?'}];
QZ['7b']=()=>[{q:'In the flow formula \\(\\PP(x^t) = \\sum \\PP(x^t \\mid x^{t-1})\\, \\PP(x^{t-1})\\), what is the sum over?',o:['All the times before \\(t\\), from the start of the walk','All the states where you could have been one step earlier','All the walkers of the crowd, each with its own position','Only the states different from \\(x^t\\)'],a:1,e:'It adds the contributions of every possible origin, including \\(x^t\\) itself when the chain can stay where it is.',h:'Look at what changes under the sum sign: a time, or a state?'}];
QZ['7c']=()=>[{q:'The first column of a 3 by 3 transition matrix is \\((?,\\ 0.2,\\ 0.3)\\). What is the missing number, and what does it mean?',o:['0.5: the probability of staying in state 1','0.5: the probability of arriving in state 1 from anywhere','0: a chain never stays still','It cannot be known without the first row'],a:0,e:'Columns add up to 1, so the entry is \\(1 - 0.2 - 0.3 = 0.5\\). It sits on the diagonal: from 1 to 1.',h:'The column says where you go when you are in state 1.'}];
QZ['7']=()=>[
  {q:'A crowd of walkers starts at the centre of a grid. Which statement is true after 100 steps?',o:['Each walker is about 100 steps away','The position of one walker can be computed from the transition matrix','The shape of the crowd is nearly the same at every run','All walkers have returned to the start'],a:2,e:'The distribution is stable even though each path is random. The average distance is about 9, close to the square root of 100.',h:'What did you see change, and what stay the same, when you pressed Start again?'},
  {q:'\\(\\Qm_{2,3} = 0.4\\). What does it say?',o:['From state 2 you go to state 3 with probability 0.4','You are in state 2 at time 3 with probability 0.4','40% of the time is spent in states 2 and 3','From state 3 you go to state 2 with probability 0.4'],a:3,e:'The column, second index, is the source; the row, first index, is the destination.',h:'Which index is multiplied by \\(\\prho^{(t)}\\) in the matrix product?'},
  {q:'In the lecture\'s <code>transition_matrix</code>, why is it <code>Q.sum(axis=0)</code> and not <code>axis=1</code>?',o:['Because <code>axis=0</code> gives one total per row, and rows must add up to 1','Because with <code>axis=1</code> the division that follows would raise an error','Because <code>axis=0</code> gives one total per column, and columns must add up to 1','No reason: for a square matrix the two give the same totals'],a:2,e:'Summing over axis 0 runs down each column and returns M totals. Dividing broadcasts them over the rows, so each column is divided by its own total.',h:'What must add up to 1: rows or columns?'},
  {q:'With \\(\\Qm = \\begin{pmatrix} 0.5 & 0.2 \\\\ 0.5 & 0.8 \\end{pmatrix}\\) and \\(\\prho = (0.5,\\ 0.5)\\), what is \\(\\prho\\) after one step?',o:['(0.35, 0.65)','(0.7, 1.3)','(0.5, 0.5)','(0.25, 0.4)'],a:0,e:'First entry: 0.5 · 0.5 + 0.2 · 0.5 = 0.35. The second is 0.5 · 0.5 + 0.8 · 0.5 = 0.65.',h:'Row times column, then check that the total is still 1.'},
  {q:'What does it mean that \\(\\prho^\\star\\) is stationary?',o:['The walker stops when he reaches it','No probability flows between the states any more','All its entries are equal','Applying \\(\\Qm\\) to it gives it back unchanged'],a:3,e:'\\(\\prho^\\star = \\Qm \\prho^\\star\\). Flows go on, and walkers keep moving; each state just receives as much as it gives.',h:'Think of the still water in the tanks: was nothing moving?'}
];
})();
