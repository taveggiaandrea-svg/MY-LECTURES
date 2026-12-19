/* Lezione 1, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C,Plot,rng,clamp,KNN}=V.M,{B,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,capOn,capOff,fade,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,cl=u=>u<0?0:u>1?1:u;
const A=(name,i,w,d,a,b)=>tc(v=>V.api[name](v,i),a==null?0:a,b==null?1:b,w||0,d||.7);   /* comando di una figura del palco, in secondi */
const pan=(sel,i)=>()=>V.stage.querySelectorAll(sel)[i];
const hideP=(sel,from)=>v=>V.stage.querySelectorAll(sel).forEach((e,i)=>{if(i>=(from||0))e.style.opacity=0});

/* ================= figure nuove di questa lezione ================= */
/* Mitchell: compito, esperienza, misura; a destra la misura che cresce davvero con l'esperienza (k-NN sui punti della figura di apertura) */
V.FIG.l1_mitchell=function(sg){
  const w=H('div',null,sg);w.style.cssText='display:grid;grid-template-columns:1fr 1.04fr;gap:30px;align-items:center;width:100%;font-family:Figtree,sans-serif';
  const L=H('div',null,w);L.style.cssText='display:flex;flex-direction:column;gap:12px';
  const rows=[['Task','what has to be done','colour the white point',C.blue],['Experience','what there is to draw on','the 200 coloured points',C.green],['Performance measure','a number that says how well','the fraction of colours guessed right',C.yellow]]
    .map(r=>{const c=H('div',null,L);c.style.cssText='border:1px solid #333;border-left:3px solid '+r[3]+';border-radius:12px;padding:12px 16px 13px;background:#0b0d10;text-align:left;opacity:0';
      H('div',null,c,r[0]).style.cssText='font-size:13px;letter-spacing:.13em;text-transform:uppercase;font-weight:600;color:'+r[3];
      H('div',null,c,r[1]).style.cssText='font-size:19px;color:#fff;margin-top:3px';
      const e=H('div',null,c,r[2]);e.style.cssText='font-size:17px;color:'+r[3]+';margin-top:5px;opacity:0';return {c,e}});
  const Rr=H('div',null,w);Rr.style.opacity=0;
  const p=Plot(Rr,{W:430,H:340,m:[52,26,18,46],xr:[0,200],yr:[.5,1],label:'Performance grows with experience'});
  p.axes([0,50,100,150,200],[.5,.6,.7,.8,.9,1],'experience: coloured points used',null,null,v=>Math.round(v*100)+'%');
  S('text',{x:p.ax+8,y:p.ay-9,class:'tag'},p.axg).textContent='performance: colours guessed right';
  const ns=[4,6,8,10,14,18,24,30,40,50,60,80,100,120,140,160,180,200],te=KNN.test.filter((q,i)=>i%2===0),acc=ns.map(()=>0),NS=6;
  for(let s=0;s<NS;s++){const r=rng(31+s),idx=KNN.train.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
    te.forEach(q=>{const d=idx.map(i=>[(KNN.train[i][0]-q[0])**2+(KNN.train[i][1]-q[1])**2,KNN.train[i][2]]);
      ns.forEach((n,a)=>{let k=Math.min(15,Math.max(1,Math.round(Math.sqrt(n)/2)*2-1));const nb=d.slice(0,n).sort((x,y)=>x[0]-y[0]).slice(0,k);let one=0;nb.forEach(x=>one+=x[1]);if((one*2>k?1:0)===q[2])acc[a]+=1/(te.length*NS)})})}
  const P=ns.map((n,i)=>[n,acc[i]]),path=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.6,'stroke-linejoin':'round'},p.g),dot=S('circle',{r:6,fill:C.yellow,opacity:0},p.top),lab=S('text',{style:'fill:#ff0;font-size:16px;font-weight:500','text-anchor':'end',opacity:0},p.top);
  const curve=u=>{const f=u*(P.length-1),i=Math.min(P.length-2,Math.floor(f)),g=f-i,q=[lerp(P[i][0],P[i+1][0],g),lerp(P[i][1],P[i+1][1],g)];
    path.setAttribute('d',p.poly(P.slice(0,i+1).concat([q])));dot.setAttribute('cx',p.sx(q[0]));dot.setAttribute('cy',p.sy(q[1]));dot.setAttribute('opacity',u>0?1:0);
    lab.setAttribute('x',p.sx(q[0])-4);lab.setAttribute('y',p.sy(q[1])-13);lab.textContent=Math.round(q[1]*100)+'%';lab.setAttribute('opacity',u>.04?1:0)};
  return {head:(a,i)=>{rows[i].c.style.opacity=a;rows[i].c.style.transform='translateY('+(1-a)*10+'px)'},ex:(a,i)=>{rows[i].e.style.opacity=a},plot:a=>{Rr.style.opacity=a},curve}};

/* tre ingredienti: dati, modello (una famiglia di rette), algoritmo che scende lungo la funzione obiettivo */
V.FIG.l1_ingredients=function(sg){
  const w=H('div',{class:'duo'},sg);w.style.alignItems='start';const dL=H('div',null,w),dR=H('div',null,w);dR.style.opacity=0;
  const r=rng(4),D=[];for(let i=0;i<14;i++){const x=.6+i*.66+.3*r();D.push([x,1+.62*x+.8*r.n()])}
  const pL=Plot(dL,{W:420,H:320,m:[40,14,14,40],xr:[0,10],yr:[0,9.5],label:'Data and a model line'});pL.axes([0,2,4,6,8,10],[0,2,4,6,8],'input','output');
  const gF=S('g',{opacity:0},pL.g),gR=S('g',{opacity:0},pL.g),ln=S('path',{stroke:C.yellow,fill:'none','stroke-width':2.6,opacity:0},pL.g),gP=S('g',{opacity:0},pL.g);
  [-.25,-.05,.15,.35,.55,.75,.95,1.15].forEach(q=>S('path',{d:pL.poly([[0,1],[10,1+q*10]]),stroke:'#5a5a5a',fill:'none','stroke-width':1},gF));
  S('circle',{cx:pL.sx(0),cy:pL.sy(1),r:4,fill:'#fff'},gF);
  const segs=D.map(q=>S('line',{x1:pL.sx(q[0]),x2:pL.sx(q[0]),y1:pL.sy(q[1]),stroke:C.pink,'stroke-width':2},gR));
  D.forEach(q=>S('circle',{cx:pL.sx(q[0]),cy:pL.sy(q[1]),r:4.6,fill:C.green,stroke:'#000'},gP));
  const J=q=>D.reduce((s,d)=>s+(d[1]-1-q*d[0])**2,0)/D.length,wOpt=D.reduce((s,d)=>s+d[0]*(d[1]-1),0)/D.reduce((s,d)=>s+d[0]*d[0],0),w0=.02;
  const pR=Plot(dR,{W:420,H:320,m:[46,14,14,40],xr:[-.15,1.3],yr:[0,J(-.15)*1.03],label:'Objective function'});pR.axes([0,.4,.8,1.2],[],'parameter: the slope of the line');
  S('text',{x:pR.ax+8,y:pR.ay+14,class:'tag'},pR.axg).textContent='average squared distance';
  S('path',{d:pR.curve(J,-.15,1.3),fill:'none',stroke:C.pink,'stroke-width':2.4},pR.g);
  const dot=S('circle',{r:7,fill:C.yellow,stroke:'#000','stroke-width':1.5},pR.top),drop=S('line',{stroke:C.yellow,'stroke-dasharray':'3 4',opacity:.6},pR.g);
  const cL=H('div',{class:'sub'},dL,'<b>Data</b>'),cR=H('div',{class:'sub'},dR,'<b>Objective function</b>: it encodes what we care about');cL.style.opacity=0;
  const setw=u=>{const q=wOpt+(w0-wOpt)*Math.pow(1-u,2.4);ln.setAttribute('d',pL.poly([[0,1],[10,1+q*10]]));segs.forEach((s,i)=>s.setAttribute('y2',pL.sy(1+q*D[i][0])));
    dot.setAttribute('cx',pR.sx(q));dot.setAttribute('cy',pR.sy(J(q)));drop.setAttribute('x1',pR.sx(q));drop.setAttribute('x2',pR.sx(q));drop.setAttribute('y1',pR.sy(J(q)));drop.setAttribute('y2',pR.ay+pR.ah)};
  setw(0);
  return {pts:a=>{gP.setAttribute('opacity',a);cL.style.opacity=a},fam:a=>{gF.setAttribute('opacity',a);if(a>0)cL.innerHTML='<b>Data</b> and <b>model</b>: a family of lines, one for each slope'},line:a=>ln.setAttribute('opacity',a),
    obj:a=>{dR.style.opacity=a;gR.setAttribute('opacity',a)},setw}};

/* la tabella delle slide che diventa numeri, colonna per colonna */
V.FIG.l1_vectors=function(sg){
  const hd=[['Name',''],['Gender','Gender ID'],['Degree','Degree'],['Postcode','Latitude, Longitude'],['Age','Age'],['Annual salary','Salary (thousands)']];
  const rw=[[['Aditya',''],['M','−1'],['MSc','2'],['W2 1BG','51.5073, 0.1290'],['36','36'],['89563','89.563']],[['Bob',''],['M','−1'],['PhD','3'],['EC1A 1BA','51.5074, 0.1275'],['47','47'],['123543','123.543']],[['Chloé',''],['F','+1'],['BEcon','1'],['SW1A 1BH','51.5071, 0.1278'],['26','26'],['23989','23.989']]];
  const w=H('div',null,sg);w.style.cssText='display:flex;flex-direction:column;gap:8px;width:100%;font-family:Figtree,sans-serif;font-size:20px';
  const cols='108px 104px 200px 84px 176px',cells=[[],[],[],[],[],[]],boxes=[];
  const mk=(row,head)=>{const line=H('div',null,w);line.style.cssText='display:grid;grid-template-columns:118px 1fr;align-items:center;gap:10px';
    const cell=(par,pair,j)=>{const c=H('div',null,par);c.style.cssText='display:grid;align-items:center;justify-items:center;padding:'+(head?'4px 4px 8px':'14px 4px')+';text-align:center;line-height:1.25';
      const a=H('span',null,c,pair[0]),b=H('span',null,c,pair[1]);a.style.gridArea=b.style.gridArea='1/1';b.style.opacity=0;
      if(head){a.style.color=b.style.color='#9a9fa7';a.style.fontSize=b.style.fontSize='15px';a.style.letterSpacing=b.style.letterSpacing='.03em'}else{a.style.color='#fff';b.style.color=C.blue;b.style.fontVariantNumeric='tabular-nums'}
      cells[j].push({a,b,head});return c};
    cell(line,row[0],0);const box=H('div',null,line);box.style.cssText='display:grid;grid-template-columns:'+cols+';border:1.5px solid transparent;border-radius:12px;'+(head?'':'background:#0b0d10');
    for(let j=1;j<6;j++)cell(box,row[j],j);if(!head)boxes.push(box)};
  mk(hd,true);rw.forEach(r=>mk(r,false));
  const vec=H('div',null,w,K(R`\Xv_1=(-1,\ 2,\ 51.5073,\ 0.1290,\ 36,\ 89.563)`));vec.style.cssText='text-align:center;font-size:23px;margin-top:16px;opacity:0';
  return {col:(a,j)=>cells[j].forEach(c=>{if(j===0){c.a.style.opacity=lerp(1,.16,a);if(!c.head&&a>.5)c.a.style.textDecoration='line-through'}else{c.a.style.opacity=1-a;c.b.style.opacity=a}}),
    vec:a=>{boxes.forEach(b=>b.style.borderColor='rgba(88,196,221,'+a+')');vec.style.opacity=a}}};

/* training, validation, test: chi sceglie che cosa */
V.FIG.l1_split=function(sg){
  const W=800,Hh=352,svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,class:'plot',role:'img','aria-label':'Training, validation and test sets'},sg);svg.style.maxWidth=W+'px';
  const T=(x,y,t,st,an,par)=>{const e=S('text',{x,y,'text-anchor':an||'start',style:st||''},par||svg);e.textContent=t;return e};
  const x0=8,wTr=452,wVa=150,g1=14,g2=26,wTe=142,yB=20,hB=40,xVa=x0+wTr+g1,xTe=xVa+wVa+g2,mix=(a,b,u)=>'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],u))).join(',')+')';
  S('rect',{x:x0,y:yB,width:wTr,height:hB,rx:7,fill:'#c9c9c9'},svg);const rVa=S('rect',{x:x0+wTr-8,y:yB,width:wVa+8,height:hB,rx:7,fill:'#c9c9c9'},svg);
  const bt='fill:#000;font-size:16.5px;font-weight:500',tAll=T(x0+(wTr+wVa)/2,yB+26,'Labelled data',bt,'middle'),tTr=T(x0+wTr/2,yB+26,'Training set · 80%',bt,'middle'),tVa=T(xVa+wVa/2,yB+26,'Validation · 20%',bt,'middle');
  const gTe=S('g',{opacity:0},svg);S('rect',{x:xTe,y:yB,width:wTe,height:hB,rx:7,fill:C.red},gTe);T(xTe+wTe/2,yB+26,'Test · new data',bt,'middle',gTe);
  const hs='fill:#9a9fa7;font-size:14.5px',yH=yB+hB+34,xB=x0+150,gC=S('g',{opacity:0},svg),gV=S('g',{opacity:0},svg),gT=S('g',{opacity:0},svg),gN=S('g',{opacity:0},svg);
  T(xB,yH,'training error',hs,null,gC);T(xVa,yH,'validation error',hs,null,gV);T(xTe,yH,'test error',hs,null,gT);
  const E=[[0,19],[11,12],[24,23]],nm=['Model A','Model B','Model C'],sc=3.6,rows=[],bars=[];
  E.forEach((e,i)=>{const y=yH+26+i*56,g=S('g',null,gC);rows.push(g);
    T(x0+6,y+19,nm[i],'fill:#fff;font-size:18px',null,g);
    const b1=S('rect',{x:xB,y:y+3,height:22,rx:4,fill:'#c9c9c9',width:0},g),t1=T(xB,y+19,e[0]+'%','fill:#c9c9c9;font-size:16px',null,g);
    const g2b=S('g',null,gV),b2=S('rect',{x:xVa,y:y+3,height:22,rx:4,fill:C.orange,width:0},g2b),t2=T(xVa,y+19,e[1]+'%','fill:'+C.orange+';font-size:16px',null,g2b);
    bars.push({b1,t1,b2,t2,g2b,e,y})});
  const yM=bars[1].y,box=S('rect',{x:x0-4,y:yM-7,width:xTe+wTe-x0+8,height:42,rx:9,fill:'none',stroke:C.yellow,'stroke-width':1.8,opacity:0},svg);
  const b3=S('rect',{x:xTe,y:yM+3,height:22,rx:4,fill:C.red,width:0},gT),t3=T(xTe,yM+19,'13%','fill:'+C.red+';font-size:16px',null,gT);
  const yN=yH+26+3*56+14,ns='fill:#c9c9c9;font-size:15px';T(xB,yN,'used to learn the weights',ns,null,gN);T(xVa,yN,'used to choose',ns,null,gN);T(xTe,yN,'what you are',ns,null,gN);T(xTe,yN+19,'judged by',ns,null,gN);
  const grow=(b,t,x,v,a)=>{b.setAttribute('width',Math.max(0,v*sc*a));t.setAttribute('x',x+v*sc*a+7)};
  tTr.setAttribute('opacity',0);tVa.setAttribute('opacity',0);
  return {split:a=>{rVa.setAttribute('x',lerp(x0+wTr-8,xVa,a));rVa.setAttribute('width',lerp(wVa+8,wVa,a));rVa.setAttribute('fill',mix([201,201,201],[255,134,47],a));tAll.setAttribute('opacity',1-cl(a*2));tTr.setAttribute('opacity',cl(a*2-1));tVa.setAttribute('opacity',cl(a*2-1))},
    cand:a=>{gC.setAttribute('opacity',cl(a*2));bars.forEach(b=>grow(b.b1,b.t1,xB,b.e[0],cl(a*2-.6)))},
    val:a=>{gV.setAttribute('opacity',cl(a*2));bars.forEach(b=>grow(b.b2,b.t2,xVa,b.e[1],cl(a*2-.6)))},
    choose:a=>{box.setAttribute('opacity',a);[0,2].forEach(i=>{rows[i].setAttribute('opacity',lerp(1,.3,a));bars[i].g2b.setAttribute('opacity',lerp(1,.3,a))})},
    test:a=>{gTe.setAttribute('opacity',cl(a*2));gT.setAttribute('opacity',cl(a*2-.4));grow(b3,t3,xTe,13,cl(a*2-1))},
    names:a=>gN.setAttribute('opacity',a)}};

/* ================= aiuti per le figure della pagina ================= */
/* formule costruttive: la scena a sinistra, la formula a destra, la domanda sopra */
const BUILDCSS=`#V .stage{display:grid!important;grid-template-columns:1.08fr 1fr;grid-template-areas:"bq bq" "bs fx";gap:8px 30px;align-items:center;justify-items:center}
#V .stage>.bq{grid-area:bq;max-width:46rem;min-height:3.2em}#V .stage>.bs{grid-area:bs;width:100%}#V .stage>.fx{grid-area:fx;font-size:1.24rem;padding:0;overflow:visible;max-width:none}`;
/* un grafico a sinistra e i comandi (cursore, legenda, testo) in colonna a destra */
const SIDECSS=`#V .stage{display:grid!important;grid-template-columns:1.55fr 1fr;gap:0 30px;align-items:center}#V .vside{display:flex;flex-direction:column;gap:18px;align-items:center;min-width:0}#V .vside .res{font-size:1rem;line-height:1.55}`;
const side=()=>{const sg=V.stage,w=H('div',{class:'vside'},null),svg=sg.querySelector(':scope>svg.plot');[...sg.children].forEach(c=>{if(c!==svg)w.appendChild(c)});sg.appendChild(w)};
const kx=x=>(x+3)*100,ky=y=>(2.15-y)*100;                      /* figura k-NN: dai dati al viewBox 600×430 */
const nn=(x,y,k)=>KNN.train.map(t=>[(t[0]-x)**2+(t[1]-y)**2,t[2],t]).sort((a,b)=>a[0]-b[0]).slice(0,k);
/* un punto arancione isolato fra i blu, lontano dai bordi */
const island=()=>{let best=null;KNN.train.forEach(t=>{if(t[2]!==0||Math.abs(t[0])>2.3||Math.abs(t[1])>1.6)return;const n=nn(t[0],t[1],8).slice(1),blue=n.reduce((s,q)=>s+q[1],0);if(blue>=6&&(!best||blue>best[1]))best=[t,blue]});return best?best[0]:[0.3,-0.35]};
/* una zona dove i colori sono mescolati */
const mixed=()=>{let best=null;for(let x=-2;x<=2;x+=.1)for(let y=-1.3;y<=1.3;y+=.1){const n=nn(x,y,10),b=n.reduce((s,q)=>s+q[1],0),sp=n[9][0];const sc=-Math.abs(b-5)*1-sp*6;if(!best||sc>best[2])best=[x,y,sc]}return best};
const ring=(c,r,n,ph)=>{const p=[];for(let i=0;i<=n;i++){const a=(ph||0)+i/n*2*Math.PI;p.push([kx(c[0]+r*Math.cos(a)),ky(c[1]+r*Math.sin(a)*.9)])}return p};
let hook=[265,190];   /* dove si trova il punto bianco fra una battuta e l'altra */
const to=(...pts)=>()=>{const p=[hook.slice()].concat(pts.map(q=>typeof q==='function'?q():q).reduce((a,q)=>a.concat(Array.isArray(q[0])?q:[q]),[]));hook=p[p.length-1].slice();return p};

/* ================= la lezione ================= */
V.lesson({n:1,title:'What does it mean for a machine to learn?'});

V.section('Introduction');
V.scene({id:'title',fig:'title',noTop:true,w:880,scale:1,opts:{kick:'Machine Learning · Lesson 1',title:'What does it mean for a machine to learn?',sub:'Data, models and algorithms. Three kinds of learning. How a model is judged. And a first algorithm: k nearest neighbours.'},
  beats:[B('Lesson one. What does it actually mean for a machine to learn?',{run:tt(v=>V.api.set(v),0,1,0,3.2),min:5.4})]});

V.scene({id:'hook',fig:'knn',opts:{k:1},init:()=>{hook=[265,190]},
  beats:[
    B('Here are two hundred points. Each one has a label: orange, or blue.'),
    B('The white point is new, and has no label. Wherever I put it, what colour would you give it?',{run:dragPath(0,to([150,120],[262,72]),.12,1),min:7}),
    B('You probably looked at who was nearby. That is exactly what this figure does: the white point takes the colour of the nearest labelled point.',{run:dragPath(0,to([345,270],[455,212]),.05,.9)}),
    B('Nobody wrote down the rule that separates the two regions. It came out of the examples.'),
    B('Keep two details in mind for later. Where the colours mix, the answer flips with every small shift.',{run:dragPath(0,to(()=>{const m=mixed();return ring(m,.17,18,1)}),.25,1),min:8.5}),
    B('And here and there, a single orange point sits among the blue ones, carrying a little island of its own.',{run:dragPath(0,to(()=>{const t=island();return [[kx(t[0])+46,ky(t[1])+30],[kx(t[0])+9,ky(t[1])+6],[kx(t[0])-4,ky(t[1])-3],[kx(t[0])-24,ky(t[1])+16],[kx(t[0])+3,ky(t[1])+4]]}),.05,1),min:8,pad:.9})
  ]});

V.section('Learning means improving with experience');
V.scene({id:'samuel',fig:'text',w:840,scale:1,opts:{gap:22,lines:[['kick','Arthur Samuel · 1959'],['q','Machine learning is the field of study that gives a computer the ability to learn without being explicitly programmed.'],['p','But how would we check that learning has happened?']]},
  beats:[
    B("The most quoted definition is Arthur Samuel's, from [1959|nineteen fifty-nine]: ^machine learning is the field of study that gives a computer the ability to learn without being explicitly programmed.",all(A('line',0,0,.7),A('line',1,c0,.8))),
    B('But learning is a vague word. How would we check that it has happened?',A('line',2,0,.7))
  ]});
V.scene({id:'mitchell',fig:'l1_mitchell',w:900,scale:1,
  beats:[
    B('In [1997|nineteen ninety-seven], Tom Mitchell made it checkable. You need three things. ^A task to perform.',A('head',0,c0,.7)),
    B('An experience to draw on.',A('head',1,0,.7)),
    B('And a performance measure: a number that says how well the task is done.',A('head',2,0,.7)),
    B('A program learns if, as experience accumulates, that number improves.',{run:all(tt(v=>V.api.plot(v),0,1,0,.7),tw(v=>V.api.curve(v),0,1,.12,1,true)),min:7.5}),
    B('In our opening figure, ^the task is to colour the white point, ^the experience is the two hundred coloured points, ^and the measure is the fraction of colours guessed right.',all(A('ex',0,c0,.6),A('ex',1,c1,.6),A('ex',2,c2,.6)))
  ]});
V.scene({id:'tradml',fig:'tradml',init:()=>V.click('Traditional programming'),
  beats:[
    B('What changes, compared with ordinary programming? Take the simplest possible program: a rule with a threshold. Above it, blue. Below it, orange.'),
    B('In traditional programming, you write the threshold yourself.',{run:dragPath(0,[[157,178],[420,178],[250,178],[317,178]],.1,1),min:8}),
    B('In machine learning, the direction is reversed: ^the examples go in, with their labels, and the threshold comes out.',pressC('Machine learning',c0)),
    B('Move the examples, and the rule rewrites itself.',{run:all(dragPath(0,[[334.5,67],[117,67]],.06,.26),dragPath(0,[[331.2,67],[60,67]],.3,.5),dragPath(0,[[300.1,67],[208,67]],.54,.72),dragPath(0,[[282.3,67],[168,67]],.76,.96)),min:10}),
    B('The product of machine learning is a function, called a model, obtained from data instead of written by hand.')
  ]});
V.scene({id:'pipes',fig:'pipes',w:610,hide:['.res'],capH:58,init:()=>V.seek(0),
  beats:[
    B('How much to leave to the data is itself a choice, and it has changed over time. Picture a system that recognizes what is in an image.'),
    B('In the older approach, a person decides which characteristics of the image matter. Only the last block, in yellow, is learned from data.',capOn('<span><b>“Good Old Fashioned AI”</b> · the features are chosen by hand, only the classifier is learned</span>')),
    B('In deep learning, every block has its own parameters, and all of them are learned from the data, end to end.',{run:all(play(0,40,.08,.8),once(.45,()=>{V.cap('<span><b>Deep learning</b> · every layer is learned, end to end</span>')})),min:8}),
    B('The first kind of problem is usually convex: it has a single bottom to find. The second is not. Why that matters is the subject of lesson two.')
  ]});

V.section('Three ingredients: data, model, algorithm');
V.scene({id:'ingredients',fig:'l1_ingredients',w:870,
  beats:[
    B('The process always has the same three ingredients. ^First, the data.',tc(v=>V.api.pts(v),0,1,c0,.8)),
    B('Second, a model: ^a family of functions, with parameters still to be chosen. Here, the family is every straight line through this point, ^and the parameter is the slope.',all(tc(v=>V.api.fam(v),0,1,c0,.9),tc(v=>V.api.line(v),0,1,c1,.8))),
    B('Third, a learning algorithm, which adjusts the parameters using the data. This phase is called training.',tw(v=>V.api.setw(v),0,.16,.15,.9)),
    B('Adjust them towards what? ^We define an objective function that encodes what we care about. Here: how far the line is from the points, on average.',tc(v=>V.api.obj(v),0,1,c0,1)),
    B('Learning becomes an optimization problem: the answer sits at the bottom of this curve.',{run:tw(v=>V.api.setw(v),.16,1,.1,.95),min:8,pad:.9})
  ]});
V.scene({id:'vectors',fig:'l1_vectors',w:850,
  beats:[
    B('One assumption sits under all of this: the data can be written as numbers. Think of a table: each row is an example, each column a characteristic.'),
    B('Often that takes some translation. In this table from the slides, ^the name carries no information for the model, so it goes.',A('col',0,c0,.9)),
    B('Gender becomes plus or minus one. ^The degree becomes a number.',all(A('col',1,.2,.8),A('col',2,c0,.8))),
    B('The postcode becomes two coordinates, latitude and longitude. ^And the salary is rescaled to thousands.',all(A('col',3,.3,.9),A('col',4,1.6,.6),A('col',5,c0,.8))),
    B('Each person is now a vector: a list of six numbers.',tt(v=>V.api.vec(v),0,1,.5,1.5)),
    B('Which columns to keep, and how to translate them, is a choice made by whoever builds the model, not by the algorithm.')
  ]});

V.section('With the answers, without answers, with rewards');
V.scene({id:'ecg',fig:'ecg',hide:['.res'],capH:50,init:()=>V.seek(0),
  beats:[
    B('Take an electrocardiogram. We want a program that recognizes anomalies.',{run:play(0,24,.05,.95,true),min:5.5}),
    B('The machine learning approach: ask cardiologists to label many traces, then let the algorithm adjust the model until its predictions agree with those labels.',play(24,54,.08,.6,true)),
    B('Each training example is a pair: an input, the trace, and an output, the condition read from it. ^This is supervised learning: the algorithm is supervised by the expert, and tries to imitate them.',onceC(c0,()=>{V.cap('<span><b>Supervised learning</b> · every example comes with the right answer</span>',0);V._capT=V._t;V._capA=-1})),
    B('But the real aim is something else. A new trace arrives, which nobody has labelled.',{run:play(54,78,.25,.95,true),min:6}),
    B('The model has to predict its label. Making good predictions beyond the training data is called generalizing.',play(78,96,.05,.45,true))
  ]});
V.scene({id:'symbols',fig:'formula',w:860,scale:1,opts:{list:true,size:38,
    tex:R`\begin{gathered}⟦1|\underset{\text{input}}{\Xs}⟧\qquad\qquad⟦2|\underset{\text{output}}{\Yy}⟧\\[.7em]⟦3|(\Xs_1,\Yy_1),\ \ (\Xs_2,\Yy_2),\ \ \dots,\ \ (\Xs_n,\Yy_n)⟧\\[.7em]⟦4|\Yy=\Ff(\Xs)⟧⟦5|\qquad\qquad\Fh\approx\Ff⟧\end{gathered}`,
    notes:['inputs are also called <b style="color:#58c4dd">features</b>, <b style="color:#58c4dd">predictors</b> or <b style="color:#58c4dd">attributes</b>','outputs are also called <b style="color:#83c167">targets</b>, <b style="color:#83c167">responses</b> or <b style="color:#83c167">labels</b>']},
  beats:[
    B("Let's fix the symbols for the whole course. ^The input is x. ^The desired output is y.",all(A('piece',1,c0,.6),A('piece',2,c1,.6))),
    B('The training set is a list of n such pairs.',A('piece',3,.3,.8)),
    B('Behind them, we imagine an unknown function, f, that produces the output from the input.',A('piece',4,.8,.8)),
    B('Our job is to find a good approximation, [f̂|f hat], that also works on test data: data not used for training.',A('piece',5,1.2,.8)),
    B('A warning about names. ^Inputs are also called features, predictors, or attributes. ^Outputs are also called targets, responses, or labels.',all(A('note',0,c0,.7),A('note',1,c1,.7)))
  ]});
V.scene({id:'outtypes',fig:'outtypes',w:760,init:hideP('.trio>div',0),
  beats:[
    B('The name of the problem depends on the type of output. ^A category: classification. The model, in yellow, is a step between two categories.',fade(pan('.trio>div',0),0,1,.3,.42)),
    B('A number: regression. Here the model is a curve.',fade(pan('.trio>div',1),0,1,0,.3)),
    B('The probability of an event: probability estimation. A curve that rises from zero to one.',fade(pan('.trio>div',2),0,1,0,.2))
  ]});
V.scene({id:'iris',fig:'iris',init:()=>V.seek(0),
  beats:[
    B('The classic example of classification is the Iris dataset: [150|one hundred and fifty] flowers, fifty for each of three species.'),
    B('The features are four measurements, in centimetres: length and width of the sepal, and of the petal. The target is the species.'),
    B('Watch the flower change as we move through the rows of the table. Four numbers in, one category out.',{run:play(0,72,.04,.97,true),min:11}),
    B('The assumption is that some combination of the features can explain the target.')
  ]});
V.scene({id:'plane3d',fig:'plane3d',hide:['.res'],capH:50,init:()=>V.seek(0),
  beats:[
    B('In the second family, unsupervised learning, there are no outputs at all. The goal is a more efficient representation of the inputs: compressing them, or grouping them.',capOn('<span><b>Unsupervised learning</b> · inputs only, no answers</span>')),
    B('Here is compression in miniature. Ten rows of a table with three columns: ten points in space.'),
    B('Now rotate the point of view.',{run:play(0,74,0,1),min:7.5}),
    B('Seen edge-on, they all fall on a line. In space they lie on a plane: two numbers are enough to describe each of them, not three.',play(74,80,0,.25)),
    B('Later in the course we will meet k-means, for grouping, and principal component analysis, for compressing.')
  ]});
V.scene({id:'rlgrid',fig:'rlgrid',capH:50,init:()=>V.seek(0),
  beats:[
    B("In the third family, reinforcement learning, nobody tells you which move was right. You try, and you get a reward, or you don't.",capOn('<span><b>Reinforcement learning</b> · no right answers, only rewards</span>')),
    B('Here an agent moves on a grid, without knowing where the goal is.'),
    B('At every step it records four things: where it was, what it did, where it ended up, and the reward it received.',{run:play(0,2,.05,1,true),min:8}),
    B('Most of the time the reward is zero. The data say what happened, not what would have been right.',{run:play(2,5,0,1,true),min:10}),
    B('Only at the goal does a reward arrive.',{run:play(5,6,0,.8,true),min:4.5}),
    B('From data like this, we want an optimal policy: a rule that, in each situation, picks the action that pays most in the long run.')
  ]});
V.scene({id:'families',fig:'cards',w:740,opts:{head:'What comes with each data point?',headOn:true,items:[{k:'Supervised',h:'the right answer',d:'classification, regression',c:C.green},{k:'Unsupervised',h:'nothing',d:'compressing, grouping',c:C.blue},{k:'Reinforcement',h:'a reward',d:'choosing actions',c:C.yellow}]},
  beats:[
    B('So the three families differ in what comes with each data point. ^The right answer.',A('card',0,c0,.6)),
    B('Nothing at all.',A('card',1,0,.6)),
    B('Or a reward.',A('card',2,0,.6)),
    B('The next lessons all stay in the first family.',A('focus',0,.3,.8))
  ]});

V.section('What if a data point is not a number?');
V.scene({id:'types',fig:'cards',w:860,opts:{head:'Four types of features and targets',headOn:true,items:[{k:'Numerical',h:'any real number',d:'a height: 1.82 m',c:C.blue},{k:'Integer',h:'a count',d:'rooms in a flat: 3',c:C.teal},{k:'Categorical',h:'one item from a finite list',d:'species: setosa',c:C.orange},{k:'Binary',h:'zero or one',d:'defaulted: 0 or 1',c:C.pink}]},
  beats:[
    B('Features and targets come in four types. ^Numerical: any real number, like a height.',A('card',0,c0,.6)),
    B('Integer: a count.',A('card',1,0,.6)),
    B('Categorical: one item from a finite list, like the species of a flower.',A('card',2,0,.6)),
    B('And binary: zero or one.',A('card',3,0,.6)),
    B('Most algorithms only handle numbers. ^So for categories we need an encoding: a way of turning them into numbers.',A('focus',2,c0,.8))
  ]});
V.scene({id:'enc2',fig:'enc2',w:760,capH:58,init:hideP('.duo>div',1),
  beats:[
    B('The first idea is the simplest. If the categories are a, b and c, write one, two and three.'),
    B('Try it on a made-up case, where the average response is five for a, one for b, and four for c.'),
    B('A linear model multiplies the input by a weight and adds a constant: it can only draw a straight line. And a line misses all three.'),
    B('With the integers, we told the model two things that are not true: that the categories have an order, and that they are equally spaced.',capOn('<span>A category is not a quantity: numbering it invents <em>an order that is not in the data</em></span>')),
    B('The remedy: give each category its own position. Now each one gets its own level.',fade(pan('.duo>div',1),0,1,.1,.4))
  ]});
V.scene({id:'encode',fig:'encode',w:700,
  beats:[
    B('This is one-hot encoding. With three categories, the feature becomes a vector of three numbers: all zeros, ^except for a one in the position of the right category.',pressC('"b"',c0)),
    B('Each position answers a question. ^Is it a? ^Is it b? ^Is it c? And each gets its own weight.',all(pressC('"a"',c0),pressC('"b"',c1),pressC('"c"',c2))),
    B('Next to it there is a second encoding, with one position fewer. Why would anyone want that?')
  ]});
V.scene({id:'redund',fig:'redund',resH:5.4,
  beats:[
    B('Because one-hot encoding has a hidden flaw. Its positions always add up to one. And almost every linear model already has a constant term, the intercept. The same information is there twice.'),
    B('In our example, the prediction is the intercept plus the weight of the category. With intercept zero, and weights five, one and four, the predictions are right.'),
    B('Now slide the intercept up to four. The weights simply adapt, and the predictions do not move.',{run:slide('Intercept',0,4,.1,.7,true),min:8.5}),
    B('Any intercept works. There are infinitely many equally good solutions, and the data cannot choose one.',{run:all(slide('Intercept',4,-2,.05,.55,true),slide('Intercept',-2,2,.6,.95,true)),min:8}),
    B('Methods that solve a system of equations, like linear regression, get stuck here. It is the singular matrix of lesson three.')
  ]});
V.scene({id:'dummy',fig:'encode',w:700,
  beats:[
    B('Dummy encoding removes one position. ^The excluded category becomes the reference: the vector of all zeros.',pressC('"c"',c0)),
    B('Now there is exactly one solution, and it reads well: the intercept is the value of the reference category, and each weight is the difference from it.',all(press('"a"',.3),press('"b"',.6),press('"c"',.85))),
    B('From here on, unless we say otherwise, the features are numerical.')
  ]});

V.section('There is an error that no model can remove');
V.scene({id:'irr',fig:'build',opts:{id:'l01_irr'},hide:['.res'],capH:44,w:1000,css:BUILDCSS,init:()=>V.seek(0),
  beats:[
    B('Before asking how to build a good model, it helps to know how good a model can possibly get. Not perfect. And for a reason that has nothing to do with the model.'),
    B('Suppose the features told the whole story. Then a function f, the true rule, would turn each input x into the response y, and the data would all lie on this white curve.',play(0,43.9,.02,.5)),
    B("Real data don't. Each response is the true rule, plus something the features cannot see: noise, [ε|epsilon]. We assume it has zero mean, and does not depend on the features.",play(44,87.9,.02,.4)),
    B("Now our side. We don't know f. We have an estimate, [f̂|f hat], and our prediction is [ŷ|y hat].",play(88,131.9,.02,.6)),
    B('How wrong is that prediction? One piece is the gap between the estimate and the true rule, squared.',play(132,175.9,.02,.6)),
    B('But even with the estimate exactly on the true rule, the responses would still scatter around it. That adds a second piece: the variance of the noise.',play(176,219.9,.02,.6)),
    B('Together they make the expected squared error: the average over all the data that could occur, not only the data we have.',play(220,263.9,.02,.6)),
    B('Two pieces. The first is reducible: a better model brings it down. The second is irreducible: it stays, even with the perfect model.',all(play(264,274,0,.15),capOn('<span><span style="color:#DC75CD">reducible</span>: a better model brings it down &nbsp;·&nbsp; <span style="color:#CAA3E8">irreducible</span>: it stays</span>')))
  ]});
V.scene({id:'errsplit',fig:'errsplit',w:980,css:SIDECSS,resH:9,init:side,
  beats:[
    B('Here are the two pieces, one input at a time. The pink segment is the reducible part. The purple ones are the noise.'),
    B('Move along the inputs: the pink part changes from point to point. The purple part does not.',{run:dragPath(0,[[40+2.2/3*548,150],[40+.45/3*548,150],[40+2.75/3*548,150],[40+1.25/3*548,150]],.06,1),min:10}),
    B('Turn the noise up, and the floor rises for every model.',{run:slide('Noise',.35,.8,.1,.9),min:5.5}),
    B('Turn it down to zero, and only the reducible part is left.',{run:slide('Noise',.8,0,.1,.9),min:6})
  ]});
V.scene({id:'linmodel',fig:'formula',w:860,scale:1,opts:{head:'A simple family: the linear model',size:40,
    tex:R`⟦0|\Yy\;\approx\;⟧⟦1|\Be_0⟧⟦2|\;+\;\Be_1\,\Xs_1⟧⟦3|\;+\;\Be_2\,\Xs_2⟧⟦4|\;+\;\dots\;+\;\Be_p\,\Xs_p⟧`,
    notes:['a constant','each feature multiplied by its own weight, then everything added up','with two features, only three numbers are left to choose: '+K(R`\Be_0,\ \Be_1,\ \Be_2`)]},
  beats:[
    B('So how is an estimate built? Searching among all possible functions is hopeless: there are far too many. ^We restrict the search to a simple family.',A('piece',0,c0,.7)),
    B('The simplest is the linear model. ^Start from a constant.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('Then multiply each feature by its own weight, and add everything up.',all(A('piece',2,.4,.6),A('piece',3,1.3,.6),A('piece',4,2.2,.6),A('note',1,.4,.6))),
    B('With two features, only three numbers are left to choose. That is the gain.',A('note',2,.2,.7))
  ]});
V.scene({id:'surf2',fig:'surf2',w:780,capH:54,init:hideP('.duo>div',1),
  beats:[
    B('Here is simulated data, where income depends on years of education and on seniority. The linear model is a plane.'),
    B('A more flexible model gives a wavy surface that passes closer to the points. Its errors on the training data, the pink segments, are shorter.',fade(pan('.duo>div',1),0,1,.02,.25)),
    B('Is it better? On new data, that is a different matter.'),
    B('Choosing a model always involves trade-offs. Accuracy against interpretability. A good fit against fitting too much, or too little. A simple model against a black box.',capOn('<span>accuracy <em>vs</em> interpretability &nbsp;·&nbsp; good fit <em>vs</em> over- or under-fit &nbsp;·&nbsp; simple model <em>vs</em> black box</span>'))
  ]});

V.section('How do we measure whether a model is good?');
V.scene({id:'mse',fig:'formula',w:880,scale:1,opts:{head:'Loss function for regression: mean squared error',size:40,
    tex:R`⟦4|\mathrm{MSE}\;=\;⟧⟦3|\frac{1}{n}\sum_{i=1}^{n}⟧⟦2|\big(⟧⟦1|\Yy_i-\Fh(\Xs_i)⟧⟦2|\big)^2⟧`,
    notes:['on one data point: the right answer minus the prediction','squared, so that being off above or below weighs the same','averaged over all <i>n</i> data points','off by 1 on three points and by 3 on the fourth: &nbsp;(1 + 1 + 1 + 9) / 4 = <b style="color:#ff0">3</b>','<b>training MSE</b>: on the data used to fit &nbsp;·&nbsp; <b style="color:#fc6255">test MSE</b>: on data never seen']},
  beats:[
    B('We need to measure how well predictions agree with observations, with a single number. The rule that turns errors into that number is the loss function.'),
    B('For regression, the standard choice is the mean squared error. ^On each data point, take the difference between the right answer and the prediction.',all(A('piece',1,c0,.7),A('note',0,c0,.7))),
    B('Square it, so that being off above or below weighs the same.',all(A('piece',2,.2,.7),A('note',1,.2,.7))),
    B('Then average over all n data points.',all(A('piece',3,.2,.7),A('piece',4,.9,.7),A('note',2,.2,.7))),
    B('A quick check. Off by one on three points, and by three on the fourth: one plus one plus one plus nine, divided by four. Three.',A('note',3,.6,.7)),
    B('But averaged over which data? We want a model that works on examples it has never seen. ^So the same average is also computed on test observations, not used for training.',A('note',4,c0,.7))
  ]});
V.scene({id:'flex',fig:'flex',w:780,
  beats:[
    B('The white curve is the true rule, the points are noisy training data, and the yellow curve is the model. On the right, two errors as flexibility grows: training in grey, test in red.'),
    B('Increase the flexibility. At first both errors fall: the model was too rigid.',{run:slide('Flexibility',1,4,.1,.9,true),min:8}),
    B('Keep going. The training error keeps falling. But the test error turns around and climbs: the model has started to learn the noise.',{run:slide('Flexibility',4,14,.05,.95,true),min:13}),
    B('So the training error cannot tell you how good a model is: it always goes down. The test error has a minimum.',{run:slide('Flexibility',14,4,.1,.7,true),min:8}),
    B('And it never drops below the dashed line: the variance of the noise, our irreducible error.')
  ]});
V.scene({id:'errrate',fig:'formula',w:880,scale:1,opts:{head:'Loss function for classification: error rate',size:40,
    tex:R`⟦3|\text{error rate}\;=\;\frac{1}{n}\sum_{i=1}^{n}⟧⟦2|\,\mathbb{1}\big[\,⟧⟦1|\Yy_i\neq\Yh_i⟧⟦2|\,\big]⟧`,
    notes:['is the predicted category different from the right one?','the indicator is 1 when the prediction is wrong, 0 otherwise','the fraction of wrong classifications','3 mistakes on 20 data points: &nbsp;3 / 20 = <b style="color:#ff0">0.15</b>']},
  beats:[
    B('For classification, a difference makes no sense: setosa minus virginica is not a number. ^So we check whether the prediction is wrong.',all(A('piece',1,c0,.7),A('note',0,c0,.7))),
    B('The indicator is one when it is wrong, and zero otherwise.',all(A('piece',2,.2,.7),A('note',1,.2,.7))),
    B('Average it, and you get the error rate: the fraction of wrong classifications.',all(A('piece',3,.2,.7),A('note',2,.2,.7))),
    B('Three mistakes on twenty data points: an error rate of [0.15|zero point one five].',A('note',3,.2,.7))
  ]});

V.section('Three sets, three errors');
V.scene({id:'split',fig:'l1_split',w:820,
  beats:[
    B('In practice it goes like this. We start from labelled data, ^and set aside roughly twenty percent of it: the validation set. The remaining eighty percent is the training set.',tc(v=>V.api.split(v),0,1,c0,2.2)),
    B('With the training set, we learn the weights. ^And usually not of one model only: we try several algorithms, or the same algorithm with different hyperparameters, the settings the algorithm does not adjust by itself.',tc(v=>V.api.cand(v),0,1,c0,2.6)),
    B('Every trained model is then evaluated on the validation set, ^and we pick the one with the lowest validation error.',all(tt(v=>V.api.val(v),0,1,.8,3.2),tc(v=>V.api.choose(v),0,1,c0,1))),
    B('Only at the end, the chosen model is tried on a test set of new data: the final assessment.',tt(v=>V.api.test(v),0,1,1,3.4)),
    B('So there are three errors. Training error. Validation error, used to choose. And test error: the one you are judged by.',tt(v=>V.api.names(v),0,1,1.4,2.4))
  ]});
V.scene({id:'tript',fig:'tript',w:760,init:hideP('.trio>div',1),
  beats:[
    B('When validation or test error gets worse, the causes have names. First, one word: outliers are points with atypical labels, like a rich borrower who defaulted anyway.'),
    B('Overfitting: the model is too sensitive to outliers, and to other patterns that are only there by chance. It is never wrong on the training data, yet on test data it does worse than the next one.'),
    B('This one captures the shape, and ignores the noise.',fade(pan('.trio>div',1),0,1,0,.3)),
    B('Underfitting is the opposite: the model is not flexible enough to capture the patterns that really are there. It is wrong a lot, on both.',fade(pan('.trio>div',2),0,1,0,.15)),
    B('Both are enemies of generalization. Where they come from is the subject of lesson four.')
  ]});

V.section('Back to the neighbours');
V.scene({id:'knnbuild',fig:'build',opts:{id:'l01_knn'},hide:['.res'],w:1000,css:BUILDCSS,init:()=>V.seek(0),
  beats:[
    B("The algorithm of the opening figure has a name: nearest neighbour. If a new point is close to a training point, its answer should resemble that point's answer."),
    B('First we need to know how far away each point is. The distance between the new point, x star, and training point number i, is the length of the segment joining them.',play(0,43.9,.2,.8)),
    B('Among all those distances, we take the smallest. The index of the nearest point is called i star.',play(44,87.9,.02,.7)),
    B('And we copy its label. That is the nearest neighbour rule.',play(88,131.9,.02,.7)),
    B('You already saw its flaw: a single atypical point brings an island with it. The remedy is to let several neighbours vote. Their number is called k.',play(132,175.9,.3,.85)),
    B('That is the general recipe, k nearest neighbours. In classification, the neighbours vote. In regression, we take the mean of their answers.',play(176,186,0,.1))
  ]});
V.scene({id:'knn2',fig:'knn',opts:{k:1,regions:true,errors:true},w:1040,
  css:`#V .stage{display:grid!important;grid-template-columns:1.08fr 1fr;grid-template-areas:"sl sl" "plot err" "res leg";gap:10px 26px;align-items:center;justify-items:center}
#V .stage>label.sl{grid-area:sl;width:100%}#V .stage>svg.plot:nth-of-type(1){grid-area:plot}#V .stage>svg.plot:nth-of-type(2){grid-area:err}#V .stage>.res{grid-area:res;min-height:5em!important}#V .stage>.mini{grid-area:leg;align-self:start}`,
  beats:[
    B('Here is the opening figure again, with the decision regions coloured in. On the right, the error on training points and on test points, for each value of k.'),
    B('With [k = 1|k equal to one], every training point is its own nearest neighbour, so the training error is zero. But the boundary is jagged and full of islands, and the test error is high. This is overfitting.'),
    B('Let more neighbours vote, and the islands disappear. The boundary gets smoother, and the test error drops.',{run:slide(0,0,7,.08,.92,true),min:10}),
    B('Go too far, and even very distant points get a vote. The boundary ignores the shape of the data, and both errors rise. This is underfitting.',{run:slide(0,7,13,.08,.8,true),min:10}),
    B('The best k lies in between. And it has to be found with the validation set, not the training set.',{run:slide(0,13,6,.05,.6,true),min:7})
  ]});
V.scene({id:'valbars',fig:'valbars',w:980,css:SIDECSS,resH:8,init:side,
  beats:[
    B('How is k chosen in practice? Not on the training set: there, [k = 1|k equal to one] always wins, because it is never wrong.'),
    B('Of the two hundred labelled points, forty are set aside for validation. With the other [160|one hundred and sixty], we build the classifier once for each value of k.'),
    B('Each orange bar says how many of the forty validation points that k gets wrong. We choose the lowest bar.'),
    B('The red bar is that same classifier on the test points. It is often a little higher. Why? Because we picked the k for which those forty points went best: partly through skill, partly through luck. And on the test points, the luck does not repeat.'),
    B('Shuffle the split, and with only forty validation points, the winning k changes from one split to the next.',{run:all(press('Shuffle',.12),press('Shuffle',.42),press('Shuffle',.72)),min:9}),
    B('That is why the final verdict is given on data that took part in no choice at all.',press('Shuffle',.05))
  ]});
V.scene({id:'knn3',fig:'knn',opts:{k:15,regions:true},init:()=>{hook=[265,190]},
  beats:[
    B('Three last remarks from the slides. First: k nearest neighbours is a non-parametric method. It does not summarize the data in a fixed number of parameters. It keeps all of it, and consults it at every prediction.',{run:dragPath(0,to([180,150],[300,110],[420,200]),.3,1)}),
    B('Second: looking at the decision boundary, as we just did, is a good way to understand how a classifier behaves.',{run:dragPath(0,to([330,250],[250,300],[200,230]),.05,.95)})
  ]});
V.scene({id:'scale',fig:'scale',hide:['.res'],
  beats:[
    B('And third, the most practical: normalize your features. Here are sixteen people, described by age and salary. The distance adds up the differences in the two features.'),
    B('With salary in euros and age in years, one year weighs as much as one euro. So salary decides everything: the nearest neighbour, in red, is simply the person with the most similar salary.',{run:dragPath(0,[[170.7,250.4],[240,205],[300,150]],.35,.95)}),
    B('After normalizing, so that the two features are on comparable scales, the nearest becomes the green one.',{run:dragPath(0,[[300,150],[420,190],[330,235]],.25,.95),min:8})
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','A model is judged on the data it has <em>not</em> seen.'],['p','Training error always goes down as flexibility grows.<br>Test error goes down, and then comes back up.']]},
  beats:[
    B('If one thing from this lesson stays with you, let it be this: ^a model is judged on the data it has not seen.',all(A('line',0,0,.6),A('line',1,c0,.8))),
    B('The training error always goes down as flexibility grows. The test error goes down, and then comes back up.',A('line',2,0,.8))
  ]});
V.scene({id:'yourturn',fig:'lab_knn',hide:['.res'],capH:50,
  beats:[
    B("Below this video, on the page, it's your turn. Sort six problems by kind of learning, find the nearest neighbours by hand, and test yourself with the questions.",capOn('<span><b>Your turn</b> · the challenges, the exercises and the quiz are on the page, below the video</span>'))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 2'],['big','How do you find the minimum of a function with thousands of parameters?']]},
  beats:[
    B('One practical question is still open. We said that learning means minimizing an objective function. ^But how, concretely, do you find the minimum of a function with thousands of parameters? That is the next lesson.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
