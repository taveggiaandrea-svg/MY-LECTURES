/* Machine Learning: sfide «Prova tu», esercizi «Calcola tu» e gioco di smistamento (dicembre 2026).
   Un solo file per le due lingue: L(italiano, inglese) sceglie il testo in base a <html lang>.
   Le sfide sono figure del motore (FIG.lab_*), montate come le altre con <figure data-fig="lab_...">;
   gli esercizi usano EX di shared/gioco.js: <div class="ex" data-ex="2a"></div>.
   Tutti i dati delle sfide sono simulati, e ogni didascalia lo dice. */
(function(){
'use strict';
const M=window.__ML,{FIG,K,S,H,C,nf,kn,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,cheb,polyFit,mse}=M;
const EN=document.documentElement.lang==='en',L=(it,en)=>EN?en:it;
const ok=t=>'<span class="ok">'+t+'</span>',ko=t=>'<span class="ko">'+t+'</span>';
/* riga della sfida: obiettivo, stella quando è superata (resta salvata nel browser), coriandoli */
function sfida(st,id,goal){
  const tag=H('div',{class:'labtag'},st,L('Sfida','Challenge')+' · '+goal),star=H('b',{class:'sfok'},tag);
  const key='sfida|ml|'+id;try{if(localStorage.getItem(key)==='1')star.textContent='★'}catch(e){}
  return ()=>{star.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}coriandoli(st)};
}
/* piano con la stessa scala sui due assi: le distanze che si vedono sono quelle vere */
function square(st,W,Hh,xm,label){const m=[8,8,8,8],ym=xm*(Hh-16)/(W-16);
  const p=Plot(st,{W,H:Hh,m,xr:[0,xm],yr:[0,ym],label});S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);p.ym=ym;return p}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* punti sparsi attorno a un centro, mai troppo vicini fra loro */
function blob(r,n,cx,cy,sd,box,keep,gap){const P=[];let tries=0;
  while(P.length<n&&tries++<4000){const q=[cx+sd*r.n(),cy+sd*r.n()];
    if(q[0]<box[0]||q[0]>box[1]||q[1]<box[2]||q[1]>box[3])continue;
    if(keep.concat(P).some(o=>dist(o,q)<gap))continue;P.push(q)}return P}

/* ===== Lezione 1: gioco di smistamento, tre tipi di apprendimento ===== */
FIG.lab_sort=function(st){
  const win=sfida(st,'sort',L('metti ogni problema nel suo tipo di apprendimento','put each problem under its kind of learning'));
  const cats=['Supervised','Unsupervised','Reinforcement'];
  const items=[
    [L('Prevedere il prezzo di una casa da metratura e zona, avendo i prezzi di mille vendite passate','Predicting the price of a house from size and area, given the prices of a thousand past sales'),0,L('ci sono le risposte giuste (i prezzi): regressione','the right answers (the prices) are there: regression')],
    [L('Dividere i clienti in gruppi simili, senza sapere in anticipo quali gruppi esistono','Splitting customers into similar groups, without knowing in advance which groups exist'),1,L('nessuna etichetta: clustering','no labels: clustering')],
    [L('Un programma che impara gli scacchi giocando, sapendo solo se alla fine ha vinto o perso','A program that learns chess by playing, knowing only whether it won or lost at the end'),2,L('nessuno dice la mossa giusta, arriva solo una ricompensa','nobody tells the right move, only a reward arrives')],
    [L('Riconoscere lo spam a partire da email già marcate «spam» o «non spam»','Recognizing spam from emails already marked "spam" or "not spam"'),0,L('etichette note: classificazione','known labels: classification')],
    [L('Riassumere ogni immagine in pochi numeri che ne conservano il più possibile','Summarizing each image in a few numbers that keep as much of it as possible'),1,L('solo input, nessuna risposta: riduzione di dimensione','inputs only, no answers: dimensionality reduction')],
    [L('Un robot che impara a camminare e riceve un punto per ogni metro percorso','A robot that learns to walk and gets one point for every metre covered'),2,L('prove, errori e ricompense','trial, error and rewards')]];
  const box=H('div',{class:'sortg'},st),res=out(st);let done=0;
  items.forEach(([t,k,why])=>{const r=H('div',{class:'sortr'},box),lab=H('span',{class:'sortt'},r,t),bs=H('span',{class:'row'},r);
    cats.forEach((c,j)=>{const b=H('button',{type:'button'},bs,c);b.addEventListener('click',()=>{if(r.classList.contains('fatto'))return;
      if(j===k){r.classList.add('fatto');b.setAttribute('aria-pressed','true');lab.innerHTML=t+' <small>'+why+'</small>';done++;
        if(done===items.length){res.innerHTML=ok(L('Tutto al suo posto.','Everything in its place.'))+' '+L('La domanda da farsi è sempre la stessa: che cosa riceve chi impara? Le risposte giuste, solo i dati, oppure una ricompensa.','The question to ask is always the same: what does the learner receive? The right answers, the data alone, or a reward.');win()}
        else res.innerHTML=done+L(' su ',' out of ')+items.length+'.'}
      else{b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),500);res.innerHTML=L('Non lì. Chiediti: qualcuno fornisce la risposta giusta per ogni esempio?','Not there. Ask yourself: does anyone provide the right answer for each example?')}})})});
  res.innerHTML=L('Sei problemi, tre tipi. Scegli il tipo di ciascuno.','Six problems, three kinds. Pick the kind of each.');
};

/* ===== Lezione 1: fai tu il k-NN ===== */
FIG.lab_knn=function(st){
  const N=4,win=sfida(st,'knn',L('trova i 3 vicini più vicini di 4 punti nuovi','find the 3 nearest neighbours of 4 new points'));
  legend(st,[[C.blue,L('classe A','class A'),'dot'],[C.orange,L('classe B','class B'),'dot'],['#fff',L('punto nuovo','new point'),'dot']]);
  const p=square(st,560,372,10,L('Punti di due classi e un punto nuovo da classificare','Points of two classes and a new point to classify'));
  const g=S('g',null,p.g),res=out(st);let seed=3,round=0,D,q,near,sel,locked;
  const nb=btn(st,L('Prossimo punto','Next point'),()=>{if(round>=N)round=0;make()});
  function make(){
    for(;;){const r=rng(seed++*131+17);q=[4.2+1.6*r(),2.2+2*r()];
      const A=blob(r,13,3.3,3.4,1.55,[.5,9.5,.5,p.ym-.5],[q],.62),B=blob(r,13,6.7,3.2,1.55,[.5,9.5,.5,p.ym-.5],[q].concat(A),.62);
      D=A.map(a=>({x:a,c:0})).concat(B.map(b=>({x:b,c:1})));const o=D.map((d,i)=>[dist(d.x,q),i]).sort((a,b)=>a[0]-b[0]);
      if(D.length===26&&o[3][0]-o[2][0]>.22&&o[0][0]>.5){near=o.slice(0,3).map(a=>a[1]);D.r3=o[2][0];break}}
    sel=new Set();locked=false;nb.disabled=true;draw();
    res.innerHTML=L(`Punto ${round+1} di ${N}. Tocca i <b>tre</b> punti colorati più vicini al punto bianco: sono i suoi vicini con ${K('\\Kk=3')}.`,`Point ${round+1} of ${N}. Tap the <b>three</b> coloured points closest to the white one: they are its neighbours with ${K('\\Kk=3')}.`)}
  function draw(bad){g.textContent='';
    if(locked)S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:(p.sx(D.r3)-p.sx(0))+9,fill:'rgba(255,255,255,.06)',stroke:'#fff','stroke-dasharray':'5 5'},g);
    D.forEach((d,i)=>{const cx=p.sx(d.x[0]),cy=p.sy(d.x[1]);
      if(sel.has(i))S('circle',{cx,cy,r:13,fill:'none',stroke:bad&&!near.includes(i)?C.red:'#fff','stroke-width':2.5},g);
      const c=S('circle',{cx,cy,r:8,fill:d.c?C.orange:C.blue,style:'cursor:pointer'},g);
      c.addEventListener('click',()=>{if(locked)return;if(sel.has(i))sel.delete(i);else if(sel.size<3)sel.add(i);if(sel.size===3)check();else{draw();}})});
    S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:9,fill:locked?(vote()?C.orange:C.blue):'#fff',stroke:'#fff','stroke-width':2.5},g)}
  const vote=()=>near.filter(i=>D[i].c===1).length>=2;
  function check(){const wrong=[...sel].filter(i=>!near.includes(i)).length;
    if(wrong){draw(true);res.innerHTML=ko(L('Non ancora.','Not yet.'))+' '+L(`${wrong===1?'Uno dei punti scelti non è':wrong+' dei punti scelti non sono'} fra i tre più vicini (anello rosso). Toglilo con un tocco e scegline un altro.`,`${wrong===1?'One of the chosen points is not':wrong+' of the chosen points are not'} among the three nearest (red ring). Tap to remove and pick another.`);return}
    locked=true;round++;nb.disabled=false;draw();const b=near.filter(i=>D[i].c===1).length,a=3-b;
    res.innerHTML=ok(L('Giusto.','Right.'))+' '+L(`I tre vicini votano: ${a} per A, ${b} per B. Il punto nuovo diventa <b style="color:${b>=2?C.orange:C.blue}">${b>=2?'B':'A'}</b>.`,`The three neighbours vote: ${a} for A, ${b} for B. The new point becomes <b style="color:${b>=2?C.orange:C.blue}">${b>=2?'B':'A'}</b>.`)+
      (round>=N?' '+L('Hai fatto a mano quello che k-NN fa per ogni punto: misurare tutte le distanze, tenere le più corte, contare i voti.','You did by hand what k-NN does for every point: measure all distances, keep the shortest, count the votes.'):'');
    if(round>=N){nb.textContent=L('Ricomincia','Start again');win()}else nb.textContent=L('Prossimo punto','Next point')}
  make();
};

/* ===== Lezione 2: scendere a occhi bendati ===== */
FIG.lab_blind=function(st){
  const T=6,win=sfida(st,'blind',L(`arriva in fondo alla valle in al massimo ${T} passi`,`reach the bottom of the valley in at most ${T} steps`));
  let eta=0.5,seed=4,G;
  slider(st,L('Lunghezza del passo ','Step size ')+K('\\Et'),0.1,2.4,0.05,eta,v=>nf(v,2),v=>{eta=v});
  const p=Plot(st,{W:600,H:300,m:[14,12,14,40],xr:[-5,5],yr:[0,10],label:L('Una valle nascosta: si vede solo la pendenza nel punto in cui ci si trova','A hidden valley: only the slope at the current point is visible')});
  p.axes([-4,-2,0,2,4],[],'w','');
  const g=S('g',null,p.g),res=out(st),row=H('div',{class:'row'},st);
  const sb=btn(row,L('Fai un passo','Take a step'),step);btn(row,L('Nuova valle','New valley'),()=>{seed++;start()});
  const f=w=>G.c*(w-G.a)*(w-G.a)/2+.5,sl=w=>G.c*(w-G.a);
  function start(){const r=rng(seed*53+9);const a=-2+4*r(),c=[.45,.7,1.1,1.7][Math.floor(r()*4)];G={a,c,w:[a>0?-4:4],end:false};p.yr[1]=(c*(4+Math.abs(a))*(4+Math.abs(a))/2+.5)*1.12;sb.disabled=false;draw();
    const s=sl(G.w[0]);res.innerHTML=L(`Sei in ${K('w='+kn(G.w[0],1))} e la valle non si vede. Sotto i piedi la pendenza è <b>${nf(s,2)}</b>: il terreno sale verso ${s>0?'destra':'sinistra'}, quindi si scende dall'altra parte. Scegli la lunghezza del passo e parti.`,`You are at ${K('w='+kn(G.w[0],1))} and the valley is hidden. Under your feet the slope is <b>${nf(s,2)}</b>: the ground rises to the ${s>0?'right':'left'}, so downhill is the other way. Choose the step size and go.`)}
  function draw(){g.textContent='';const base=p.ay+p.ah-16,W=G.w,cur=W[W.length-1];
    if(G.end){S('path',{d:p.curve(f,-5,5),fill:'none',stroke:C.pink,'stroke-width':2.5},g);
      S('path',{d:p.poly(W.map(w=>[w,f(w)])),fill:'none',stroke:'#fff','stroke-width':1.2,opacity:.7},g);
      S('line',{x1:p.sx(G.a),x2:p.sx(G.a),y1:p.ay,y2:p.ay+p.ah,stroke:'#555','stroke-dasharray':'4 4'},g);
      W.forEach((w,i)=>S('circle',{cx:p.sx(w),cy:clamp(p.sy(f(w)),-50,900),r:i===W.length-1?7:4.5,fill:C.yellow,opacity:i===W.length-1?1:.6},g));return}
    S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah-34,fill:'#161616'},g);
    S('text',{x:p.ax+p.aw/2,y:p.ay+(p.ah-34)/2+8,'text-anchor':'middle',style:'font-size:20px;fill:#666'},g).textContent=L('valle nascosta','hidden valley');
    W.forEach((w,i)=>{S('circle',{cx:p.sx(w),cy:base,r:i===W.length-1?8:4.5,fill:C.yellow,opacity:i===W.length-1?1:.45},g);
      if(i<W.length-1)S('text',{x:p.sx(w),y:base-10,'text-anchor':'middle',style:'font-size:12px'},g).textContent=i});
    const s=sl(cur),len=clamp(Math.abs(s)*26,10,150),x0=p.sx(cur),dir=s>0?-1:1;
    if(Math.abs(s)>.02){S('line',{x1:x0+dir*12,x2:x0+dir*(12+len),y1:base,y2:base,stroke:C.teal,'stroke-width':3},g);
      S('path',{d:`M${x0+dir*(20+len)} ${base}l${-dir*10} -6v12z`,fill:C.teal},g)}
    S('text',{x:clamp(x0,p.ax+70,p.ax+p.aw-70),y:base-24,'text-anchor':'middle',class:'tag'},g).textContent=L('pendenza ','slope ')+nf(s,2)}
  function step(){if(G.end)return;const W=G.w,w0=W[W.length-1],s0=sl(w0),w1=w0-eta*s0;W.push(w1);const s1=sl(w1),k=W.length-1;
    const hit=Math.abs(w1-G.a)<=.15;
    if(hit||k>=T){G.end=true;sb.disabled=true;draw();
      res.innerHTML=hit?ok(L(`Arrivato in ${k} ${k===1?'passo':'passi'}.`,`You got there in ${k} ${k===1?'step':'steps'}.`))+' '+L(`Ora la valle si vede: la pendenza è quasi zero (${nf(s1,2)}). Qui la curvatura era ${nf(G.c,2)}: con ${K('\\Et=1/'+kn(G.c,2)+'='+kn(1/G.c,2))} si arrivava in un passo solo, e oltre ${K('\\Et='+kn(2/G.c,2))} ogni passo allontana.`,`Now the valley is visible: the slope is almost zero (${nf(s1,2)}). The curvature here was ${nf(G.c,2)}: with ${K('\\Et=1/'+kn(G.c,2)+'='+kn(1/G.c,2))} one step was enough, and beyond ${K('\\Et='+kn(2/G.c,2))} every step moves you away.`)
        :ko(L(`${T} passi finiti`,`${T} steps used up`))+L(`, e il fondo è ancora a ${nf(Math.abs(w1-G.a),2)} di distanza. Guarda la valle e riprova: se la pendenza cambia segno hai scavalcato il fondo, se cresce il passo era troppo lungo.`,`, and the bottom is still ${nf(Math.abs(w1-G.a),2)} away. Look at the valley and try again: if the slope changes sign you jumped over the bottom, if it grows the step was too long.`);
      if(hit)win();return}
    draw();const flip=s0*s1<0,grow=Math.abs(s1)>Math.abs(s0);
    res.innerHTML=L(`Passo ${k} di ${T}. La pendenza è passata da ${nf(s0,2)} a <b>${nf(s1,2)}</b>. `,`Step ${k} of ${T}. The slope went from ${nf(s0,2)} to <b>${nf(s1,2)}</b>. `)+
      (flip&&grow?ko(L('Ha cambiato segno ed è cresciuta: hai scavalcato il fondo e sei finito più in alto. Accorcia molto il passo.','It changed sign and grew: you jumped over the bottom and ended up higher. Shorten the step a lot.'))
       :flip?L('Ha cambiato segno: hai scavalcato il fondo, ma sei più vicino. Accorcia un po\' il passo.','It changed sign: you jumped over the bottom, but you are closer. Shorten the step a little.')
       :Math.abs(s1)>.6*Math.abs(s0)?L('È calata poco: puoi allungare il passo.','It dropped only a little: you can lengthen the step.'):L('Sta calando bene: continua così.','It is dropping nicely: keep going.'))}
  start();
};

/* ===== Lezione 3: quanto pesa un solo punto ===== */
FIG.lab_pull=function(st){
  const win=sfida(st,'pull',L('trascina il punto rosa finché la retta passa per la stella','drag the pink point until the line goes through the star'));
  legend(st,[['#fff',L('dati','data'),'dot'],[C.pink,L('punto da trascinare','point to drag'),'dot'],[C.yellow,L('retta dei minimi quadrati','least squares line')],[C.gray,L('retta senza il punto rosa','line without the pink point'),'',"background:repeating-linear-gradient(90deg,#8c8c8c 0 5px,transparent 5px 9px)"]]);
  const X=[1,2,3,4,5,6,7,8],Y=[2.1,2.5,3.2,3.3,4.1,4.3,5.2,5.3],star=[10,7.5];let px=9,py=5.6,done=false;
  const p=Plot(st,{W:600,H:380,m:[40,12,14,40],xr:[0,11],yr:[0,12],label:L('Otto punti quasi allineati, un punto trascinabile e la retta dei minimi quadrati','Eight nearly aligned points, a draggable point and the least squares line')});
  p.axes([0,2,4,6,8,10],[0,2,4,6,8,10,12],'x','y');
  const fit=(xs,ys)=>{const n=xs.length,mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;let sxy=0,sxx=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)*(x-mx)});const m=sxy/sxx;return [m,my-m*mx]};
  const b0=fit(X,Y),g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const b=fit(X.concat(px),Y.concat(py)),at=b[0]*star[0]+b[1];
    S('line',{x1:p.sx(0),y1:p.sy(b0[1]),x2:p.sx(11),y2:p.sy(b0[0]*11+b0[1]),stroke:C.gray,'stroke-width':1.5,'stroke-dasharray':'5 4'},g);
    S('line',{x1:p.sx(px),y1:p.sy(py),x2:p.sx(px),y2:p.sy(b[0]*px+b[1]),stroke:C.pink,'stroke-width':1.5,opacity:.8},g);
    S('line',{x1:p.sx(0),y1:p.sy(b[1]),x2:p.sx(11),y2:p.sy(b[0]*11+b[1]),stroke:C.yellow,'stroke-width':2.5},g);
    X.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(Y[i]),r:5.5,fill:'#fff'},g));
    const sx=p.sx(star[0]),sy=p.sy(star[1]);let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:12;d+=(i?'L':'M')+(sx+r*Math.cos(a)).toFixed(1)+' '+(sy+r*Math.sin(a)).toFixed(1)}
    S('path',{d:d+'z',fill:Math.abs(at-star[1])<.12?C.green:'none',stroke:C.green,'stroke-width':2},g);
    const h=S('circle',{cx:p.sx(px),cy:p.sy(py),r:11,fill:C.pink,stroke:'#fff','stroke-width':2,class:'hd'},g);
    drag(p,h,(x,y)=>{px=clamp(Math.round(x*10)/10,.3,10.7);py=clamp(Math.round(y*10)/10,.3,11.7);draw()});
    const e=py-(b[0]*px+b[1]),hit=Math.abs(at-star[1])<.12;
    res.innerHTML=L(`Pendenza ${nf(b[0],2)} (senza il punto rosa: ${nf(b0[0],2)}). In ${K('x=10')} la retta vale <b>${nf(at,2)}</b>; la stella è a ${nf(star[1],1)}. `,`Slope ${nf(b[0],2)} (without the pink point: ${nf(b0[0],2)}). At ${K('x=10')} the line is at <b>${nf(at,2)}</b>; the star is at ${nf(star[1],1)}. `)+
      (hit?ok(L('Centrata.','Hit.'))+' '+L(`Un solo punto su nove ha spostato tutta la retta: il suo errore, ${nf(Math.abs(e),2)}, entra nel costo al quadrato, e la retta gli va incontro. Ora prova a metterlo al centro, vicino a ${K('x=4{,}5')}: anche molto in alto alza la retta ma quasi non la inclina.`,`A single point out of nine moved the whole line: its error, ${nf(Math.abs(e),2)}, enters the cost squared, and the line moves to meet it. Now try putting it in the middle, near ${K('x=4.5')}: even very high up it lifts the line but barely tilts it.`):L('Sposta il punto rosa: in alto e lontano dal centro fa più leva.','Move the pink point: high up and far from the centre it has more leverage.'));
    if(hit&&!done){done=true;win()}}
  draw();
};

/* ===== Lezione 4: indovina il grado ===== */
FIG.lab_degree=function(st){
  const RN=5,win=sfida(st,'degree',L(`scegli il grado che va meglio sul test in 3 round su ${RN}`,`pick the degree that does best on the test in 3 rounds out of ${RN}`));
  legend(st,[['#fff',L('training','training'),'dot'],[C.gray,L('test (nascosti finché non controlli)','test (hidden until you check)'),'dot'],[C.yellow,L('polinomio del grado scelto','polynomial of the chosen degree')]]);
  let deg=1,seed=2,round=0,score=0,D,shown=false;
  H('div',{class:'ctl-l'},st,L('Grado del polinomio','Degree of the polynomial'));
  const bs=buttons(st,['1','2','3','4','5','6'],0,i=>{if(shown)return bs.set(deg-1);deg=i+1;draw()});
  const duo=H('div',{class:'duo'},st),ca=H('div',null,duo),cb=H('div',null,duo);
  const p=Plot(ca,{W:420,H:320,m:[30,10,10,42],xr:[-1,1],yr:[-2.4,2.4],label:L('Dati di training e polinomio adattato','Training data and fitted polynomial')});p.axes([-1,0,1],[-2,0,2],'x','y');
  const q=Plot(cb,{W:420,H:320,m:[46,10,10,42],xr:[.4,6.6],yr:[0,1],label:L('Errore di test per ogni grado','Test error for each degree')});
  const g=S('g',null,p.g),h=S('g',null,q.g),res=out(st),row=H('div',{class:'row'},st);
  const cb1=btn(row,L('Controlla sul test','Check on the test set'),check),nx=btn(row,L('Nuovi dati','New data'),()=>{if(round>=RN){round=0;score=0}make()});
  function make(){const r=rng(seed++*97+3),dt=1+Math.floor(r()*3),c=[];for(let j=0;j<=dt;j++)c.push(-1+2*r());c[dt]=(c[dt]<0?-1:1)*(.6+.4*Math.abs(c[dt]));
    let f=x=>{const t=cheb(x,dt,-1,1);let s=0;for(let j=0;j<=dt;j++)s+=c[j]*t[j];return s},mx=0;for(let i=0;i<=40;i++)mx=Math.max(mx,Math.abs(f(-1+i/20)));const sc=1.5/mx,ff=x=>sc*f(x);
    const xs=[],ys=[],xt=[],yt=[];for(let i=0;i<12;i++){const x=-1+2*(i+.15+.7*r())/12;xs.push(x);ys.push(ff(x)+.33*r.n())}
    for(let i=0;i<40;i++){const x=-1+2*r();xt.push(x);yt.push(ff(x)+.33*r.n())}
    const fits=[1,2,3,4,5,6].map(d=>polyFit(xs,ys,d,-1,1));
    D={xs,ys,xt,yt,fits,tr:fits.map(fn=>mse(fn,xs,ys)),te:fits.map(fn=>mse(fn,xt,yt))};D.best=D.te.indexOf(Math.min(...D.te));
    shown=false;cb1.disabled=false;nx.disabled=true;nx.textContent=L('Nuovi dati','New data');draw()}
  function draw(){g.textContent='';h.textContent='';q.axg.textContent='';
    if(shown)D.xt.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(D.yt[i]),r:3.5,fill:'none',stroke:C.gray,'stroke-width':1.3},g));
    S('path',{d:p.curve(D.fits[deg-1],-1,1),fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
    D.xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(D.ys[i]),r:5,fill:'#fff'},g));
    const top=shown?Math.min(Math.max(...D.te),5*D.te[D.best])*1.15:Math.max(...D.tr)*1.3;q.yr[1]=top;
    q.axes([1,2,3,4,5,6],[0,+(top/2).toPrecision(1),+(top*.9).toPrecision(1)],L('grado','degree'),shown?L('errore di test (MSE)','test error (MSE)'):L('errore di training (MSE)','training error (MSE)'),null,v=>nf(v,2));
    for(let d=1;d<=6;d++){const v=shown?D.te[d-1]:D.tr[d-1],y=Math.max(q.sy(Math.min(v,top)),q.ay);
      S('rect',{x:q.sx(d)-18,y,width:36,height:q.ay+q.ah-y,fill:shown?(d-1===D.best?C.green:C.red):'#777',opacity:d===deg?1:.45,stroke:d===deg?C.yellow:'none','stroke-width':2.5},h)}
    if(!shown)res.innerHTML=L(`Round ${round+1} di ${RN}, punti ${score}. Con il grado ${deg} l'errore di training è ${nf(D.tr[deg-1],3)}: più sali di grado, più scende. Quale grado andrà meglio su dati mai visti?`,`Round ${round+1} of ${RN}, score ${score}. With degree ${deg} the training error is ${nf(D.tr[deg-1],3)}: the higher the degree, the lower it gets. Which degree will do best on unseen data?`)}
  function check(){if(shown)return;shown=true;cb1.disabled=true;nx.disabled=false;const good=D.te[deg-1]<=1.1*D.te[D.best];round++;if(good)score++;draw();
    res.innerHTML=(good?ok(L('Punto preso.','Point scored.')):ko(L('Niente punto.','No point.')))+' '+L(`Sul test il grado ${deg} sbaglia ${nf(D.te[deg-1],3)}; il migliore è il grado ${D.best+1} con ${nf(D.te[D.best],3)}. `,`On the test set degree ${deg} gets ${nf(D.te[deg-1],3)}; the best is degree ${D.best+1} with ${nf(D.te[D.best],3)}. `)+
      (round>=RN?L(`Fine: ${score} su ${RN}. `,`Done: ${score} out of ${RN}. `)+(score>=3?ok(L('Sfida superata.','Challenge completed.'))+' '+L('L\'errore di training non ti ha ingannato: scende sempre, e non dice quale grado scegliere.','The training error did not fool you: it always goes down, and does not say which degree to choose.'):L('Riprova: l\'errore di training scende sempre con il grado, quello di test no.','Try again: the training error always goes down with the degree, the test error does not.')):L(`Punti ${score}.`,`Score ${score}.`));
    if(round>=RN){nx.textContent=L('Ricomincia','Start again');if(score>=3)win()}}
  make();
};

/* ===== Lezione 5: il finto genio ===== */
FIG.lab_fake=function(st){
  const n=40,goal=12,win=sfida(st,'fake',L('trova un modello che sul test sbaglia al massimo il 30%','find a model with a test error of 30% or less'));
  legend(st,[['#777',L('modelli provati','models tried'),'box'],[C.yellow,L('il migliore sul test','the best on the test set'),'dot'],[C.red,L('errore vero di tutti: 50%','true error of all: 50%')],[C.blue,L('fascia garantita per p modelli','band guaranteed for p models'),'box'],['#fff',L('il migliore, rimesso alla prova','the best, tested again'),'dot','background:none;border:2px solid #fff']]);
  let pN=5,seed=1,E=null,best=0,again=null,done=false;
  slider(st,L('Modelli provati sullo stesso test set, ','Models tried on the same test set, ')+K('p'),1,300,1,pN,v=>String(v),v=>{pN=v});
  const p=Plot(st,{W:600,H:290,m:[40,12,14,44],xr:[-.5,n+.5],yr:[0,1],label:L('Quanti modelli fanno un certo numero di errori sul test','How many models make a given number of errors on the test set')});
  const g=S('g',null,p.g),res=out(st),row=H('div',{class:'row'},st);
  const draws=(r,k)=>{let e=0;for(let i=0;i<n;i++)if(r()<.5)e++;return e};
  btn(row,L('Prova i modelli','Try the models'),()=>{const r=rng(seed++*7919+13);E=[];for(let i=0;i<pN;i++)E.push(draws(r));best=Math.min(...E);again=null;E.p=pN;E.r=r;rb.disabled=false;draw()});
  const rb=btn(row,L('Rimetti il migliore alla prova','Test the best one again'),()=>{if(!E)return;again=draws(E.r);draw()});rb.disabled=true;
  function draw(){g.textContent='';const cnt=new Array(n+1).fill(0);(E||[]).forEach(e=>cnt[e]++);const top=Math.max(4,...cnt)*1.15;p.yr[1]=top;
    p.axes([0,10,20,30,40],[0,Math.round(top/2),Math.floor(top*.95)],L('errore sul test (40 domande)','error on the test set (40 questions)'),L('modelli','models'),v=>Math.round(v/n*100)+'%');
    if(E){const eps=Math.sqrt(Math.log(2*E.p/.05)/(2*n))*n;S('rect',{x:p.sx(20-eps),y:p.ay,width:p.sx(20+eps)-p.sx(20-eps),height:p.ah,fill:C.blue,opacity:.13},g)}
    S('line',{x1:p.sx(20),x2:p.sx(20),y1:p.ay,y2:p.ay+p.ah,stroke:C.red,'stroke-width':2},g);
    S('line',{x1:p.sx(goal),x2:p.sx(goal),y1:p.ay,y2:p.ay+p.ah,stroke:C.orange,'stroke-dasharray':'5 4','stroke-width':1.5},g);
    S('text',{x:p.sx(goal)-6,y:p.ay+16,'text-anchor':'end',style:'fill:'+C.orange},g).textContent='30%';
    cnt.forEach((c,e)=>{if(c)S('rect',{x:p.sx(e-.4),y:p.sy(c),width:p.sx(e+.4)-p.sx(e-.4),height:p.ay+p.ah-p.sy(c),fill:'#777'},g)});
    if(E){S('circle',{cx:p.sx(best),cy:p.sy(cnt[best])-11,r:7,fill:C.yellow},g);
      if(again!==null)S('circle',{cx:p.sx(again),cy:p.ay+p.ah-12,r:7,fill:'none',stroke:'#fff','stroke-width':2.5},g)}
    if(!E){res.innerHTML=L('Ogni modello risponde a caso: il suo errore vero è 50%. Scegli quanti provarne e premi il pulsante: quanto sembra bravo il migliore?','Every model answers at random: its true error is 50%. Choose how many to try and press the button: how good does the best one look?');return}
    const hit=best<=goal,pc=x=>nf(x/n*100,1)+'%';
    res.innerHTML=L(`Il migliore di ${E.p} ${E.p===1?'modello':'modelli'} sbaglia il <b>${pc(best)}</b> sul test. `,`The best of ${E.p} ${E.p===1?'model':'models'} gets <b>${pc(best)}</b> wrong on the test set. `)+
      (again!==null?L(`Rimesso alla prova su 40 domande nuove sbaglia il <b>${pc(again)}</b>: l'errore vero era sempre 50%. `,`Tested again on 40 new questions it gets <b>${pc(again)}</b> wrong: the true error was 50% all along. `):'')+
      (hit?ok(L('Eccolo, il finto genio.','There it is, the fake genius.'))+' '+L('Non è bravo: è il più fortunato fra tanti. Se scegli il modello guardando il test, quell\'errore non è più una stima onesta: per questo la fascia azzurra si allarga con p.','It is not good: it is the luckiest of many. If you choose the model by looking at the test set, that error is no longer an honest estimate: this is why the blue band widens with p.'):L('Non basta: aumenta p, oppure riprova.','Not enough: increase p, or try again.'));
    if(hit&&!done){done=true;win()}}
  draw();
};

/* ===== Lezione 6: sei tentativi per trovare lambda ===== */
FIG.lab_lambda=function(st){
  const T=6,win=sfida(st,'lambda',L(`trova un λ a meno del 5% dal migliore in ${T} misure`,`find a λ within 5% of the best one in ${T} measurements`));
  legend(st,[['#fff',L('training','training'),'dot'],[C.yellow,L('polinomio di grado 9 con ridge','degree 9 polynomial with ridge')],[C.orange,L('errori di validation misurati','measured validation errors'),'dot'],[C.red,L('curva intera (alla fine)','whole curve (at the end)')]]);
  let t=-8,seed=6,D,tries,end;
  slider(st,K('\\log_{10}\\Rl'),-8,2,.25,t,v=>nf(v,2),v=>{t=v;draw()});
  const duo=H('div',{class:'duo'},st),ca=H('div',null,duo),cb=H('div',null,duo);
  const p=Plot(ca,{W:420,H:320,m:[30,10,10,42],xr:[-1,1],yr:[-2,2],label:L('Dati di training e curva adattata','Training data and fitted curve')});p.axes([-1,0,1],[-2,-1,0,1,2],'x','y');
  const q=Plot(cb,{W:420,H:320,m:[46,10,10,42],xr:[-8.4,2.4],yr:[0,1],label:L('Errore di validation al variare di lambda','Validation error as lambda varies')});
  const g=S('g',null,p.g),h=S('g',null,q.g),res=out(st),row=H('div',{class:'row'},st);
  const mb=btn(row,L('Misura sul validation','Measure on the validation set'),measure);btn(row,L('Nuovi dati','New data'),()=>{seed++;make()});
  const TS=[];for(let v=-8;v<=2.001;v+=.25)TS.push(+v.toFixed(2));
  const ex=v=>String(+v.toFixed(2)).replace('.',M.DECT).replace('-','-');
  function ridge(lam){const Phi=D.xs.map(x=>cheb(x,9,-1,1)),y=D.ys.slice(),s=Math.sqrt(lam);
    for(let j=1;j<=9;j++){const r=new Array(10).fill(0);r[j]=s;Phi.push(r);y.push(0)}
    const w=lstsq(Phi,y);return x=>{const c=cheb(x,9,-1,1);let v=0;for(let j=0;j<=9;j++)v+=w[j]*c[j];return v}}
  function make(){const r=rng(seed*211+5),xs=[],ys=[],xv=[],yv=[],f=x=>Math.sin(Math.PI*x);
    for(let i=0;i<11;i++){const x=-1+2*(i+.1+.8*r())/11;xs.push(x);ys.push(f(x)+.3*r.n())}
    for(let i=0;i<80;i++){const x=-.97+1.94*r();xv.push(x);yv.push(f(x)+.3*r.n())}
    D={xs,ys,xv,yv};D.fn=TS.map(v=>ridge(Math.pow(10,v)));D.va=D.fn.map(fn=>mse(fn,xv,yv));D.min=Math.min(...D.va);D.bi=D.va.indexOf(D.min);
    q.yr[1]=Math.min(Math.max(...D.va),5*D.min)*1.1;q.axes([-8,-6,-4,-2,0,2],[0,+(q.yr[1]/2).toPrecision(1),+(q.yr[1]*.9).toPrecision(1)],'log₁₀ λ',L('errore di validation','validation error'),null,v=>nf(v,2));
    tries=[];end=false;mb.disabled=false;draw();
    res.innerHTML=L(`Hai ${T} misure. Muovi il cursore, guarda la curva gialla e misura l'errore di validation dove ti sembra più promettente.`,`You have ${T} measurements. Move the slider, watch the yellow curve and measure the validation error where it looks most promising.`)}
  function draw(){g.textContent='';h.textContent='';const i=TS.indexOf(+t.toFixed(2));
    S('path',{d:p.curve(x=>Math.sin(Math.PI*x),-1,1),fill:'none',stroke:'#777','stroke-dasharray':'4 4','stroke-width':1.3},g);
    S('path',{d:p.curve(D.fn[i],-1,1),fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
    D.xs.forEach((x,k)=>S('circle',{cx:p.sx(x),cy:p.sy(D.ys[k]),r:5,fill:'#fff'},g));
    S('line',{x1:q.sx(t),x2:q.sx(t),y1:q.ay,y2:q.ay+q.ah,stroke:'#666','stroke-dasharray':'4 4'},h);
    if(end){S('path',{d:q.poly(TS.map((v,k)=>[v,Math.min(D.va[k],q.yr[1])])),fill:'none',stroke:C.red,'stroke-width':2},h);
      S('path',{d:`M${q.sx(TS[D.bi])-7} ${q.sy(D.min)-7}l14 14m0 -14l-14 14`,stroke:'#fff','stroke-width':2.5},h)}
    tries.forEach(k=>S('circle',{cx:q.sx(TS[k]),cy:Math.max(q.sy(Math.min(D.va[k],q.yr[1])),q.ay+5),r:6,fill:C.orange},h))}
  function measure(){if(end)return;const i=TS.indexOf(+t.toFixed(2));if(!tries.includes(i))tries.push(i);const v=D.va[i],hit=v<=1.05*D.min;
    if(hit||tries.length>=T){end=true;mb.disabled=true}draw();
    const bt=Math.min(...tries.map(k=>D.va[k]));
    res.innerHTML=L(`Misura ${tries.length} di ${T}: con ${K('\\Rl=10^{'+ex(t)+'}')} l'errore di validation è <b>${nf(v,3)}</b>. `,`Measurement ${tries.length} of ${T}: with ${K('\\Rl=10^{'+ex(t)+'}')} the validation error is <b>${nf(v,3)}</b>. `)+
      (hit?ok(L('Trovato.','Found.'))+' '+L(`Il minimo della curva intera è ${nf(D.min,3)}, in ${K('\\Rl=10^{'+ex(TS[D.bi])+'}')}. Con λ piccolo la curva insegue il rumore, con λ grande si appiattisce: in mezzo c'è il punto giusto, e lo si trova misurando sul validation.`,`The minimum of the whole curve is ${nf(D.min,3)}, at ${K('\\Rl=10^{'+ex(TS[D.bi])+'}')}. With a small λ the curve chases the noise, with a large λ it flattens: the right spot is in between, and you find it by measuring on the validation set.`)
       :end?ko(L('Misure finite.','No measurements left.'))+' '+L(`Il tuo migliore era ${nf(bt,3)}; il minimo è ${nf(D.min,3)}. Riprova con dati nuovi: parti da valori lontani fra loro e poi stringi.`,`Your best was ${nf(bt,3)}; the minimum is ${nf(D.min,3)}. Try again with new data: start from values far apart and then narrow down.`)
       :L('Dove misuri adesso?','Where do you measure next?'));
    if(hit)win()}
  make();
};
window.__MLLAB={L,EN,sfida,square,dist,blob,ok,ko};
})();

/* ===== Esercizi «Calcola tu», lezioni 1-6 ===== */
(function(){
const {L}=window.__MLLAB;
EX['1a']=()=>({q:L('Un modello prevede 3, 5 e 8 per tre case che in realtà valgono 2, 5 e 11 (in centinaia di migliaia di euro). Quanto valgono la somma degli errori al quadrato e l\'MSE?','A model predicts 3, 5 and 8 for three houses that are actually worth 2, 5 and 11 (in hundreds of thousands of euros). What are the sum of squared errors and the MSE?'),
  f:[{l:L('somma dei quadrati','sum of squares'),a:10,t:.001},{l:'MSE',a:10/3,t:.01}],
  h:L('Gli errori sono 1, 0 e −3. L\'MSE è la media dei loro quadrati.','The errors are 1, 0 and −3. The MSE is the mean of their squares.'),
  s:L('Errori: 3 − 2 = 1, 5 − 5 = 0, 8 − 11 = −3. Quadrati: 1, 0, 9. Somma 10, media 10/3 ≈ 3,33. L\'errore da 3 pesa nove volte quello da 1.','Errors: 3 − 2 = 1, 5 − 5 = 0, 8 − 11 = −3. Squares: 1, 0, 9. Sum 10, mean 10/3 ≈ 3.33. The error of 3 weighs nine times as much as the error of 1.')});
EX['1b']=()=>({q:L('Un classificatore viene provato su 200 esempi di test, mai usati per il training, e ne sbaglia 26. Quanto valgono l\'errore di test e l\'accuratezza, in percentuale?','A classifier is tried on 200 test examples, never used for training, and gets 26 wrong. What are the test error and the accuracy, as percentages?'),
  f:[{l:L('errore di test (%)','test error (%)'),a:13,t:.05},{l:L('accuratezza (%)','accuracy (%)'),a:87,t:.05}],
  h:L('Errore = sbagliati diviso totale. Accuratezza = 100% meno l\'errore.','Error = wrong ones divided by the total. Accuracy = 100% minus the error.'),
  s:L('26/200 = 13% di errore, quindi 87% di accuratezza. Vale come stima solo perché quegli esempi non sono serviti né ad allenare né a scegliere il modello.','26/200 = 13% error, so 87% accuracy. It counts as an estimate only because those examples were used neither to train nor to choose the model.')});
EX['2a']=()=>({q:L(R`Sui dati 1, 2, 3, 4 il costo della lezione è metà della media di \((\Yy_i-\Ws)^2\), e il suo gradiente è \(\Ws-2{,}5\). Parti da \(\Ws=0\) con \(\Et=0{,}4\): dove sei dopo un passo? E dopo due?`,R`On the data 1, 2, 3, 4 the cost of the lesson is half the mean of \((\Yy_i-\Ws)^2\), and its gradient is \(\Ws-2.5\). Start from \(\Ws=0\) with \(\Et=0.4\): where are you after one step? And after two?`),
  f:[{l:L('dopo un passo','after one step'),a:1,t:.005},{l:L('dopo due passi','after two steps'),a:1.6,t:.005}],
  h:L(R`Ogni passo: \(\Ws\leftarrow\Ws-\Et\,(\Ws-2{,}5)\).`,R`Each step: \(\Ws\leftarrow\Ws-\Et\,(\Ws-2.5)\).`),
  s:L(R`Primo passo: \(0-0{,}4\cdot(0-2{,}5)=1\). Secondo: \(1-0{,}4\cdot(1-2{,}5)=1{,}6\). A ogni passo la distanza dalla media 2,5 viene moltiplicata per \(1-\Et=0{,}6\): 2,5, poi 1,5, poi 0,9.`,R`First step: \(0-0.4\cdot(0-2.5)=1\). Second: \(1-0.4\cdot(1-2.5)=1.6\). At every step the distance from the mean 2.5 is multiplied by \(1-\Et=0.6\): 2.5, then 1.5, then 0.9.`)});
EX['2b']=()=>({q:L(R`Per \(f(\Ws)=\Ws^2-4\Ws+7\): quanto vale la derivata in \(\Ws=5\)? Dove arrivi con un passo di gradient descent da \(\Ws=5\) con \(\Et=0{,}25\)? E dov'è il minimo?`,R`For \(f(\Ws)=\Ws^2-4\Ws+7\): what is the derivative at \(\Ws=5\)? Where do you land with one gradient descent step from \(\Ws=5\) with \(\Et=0.25\)? And where is the minimum?`),
  f:[{l:L('derivata in 5','derivative at 5'),a:6,t:.005},{l:L('dopo un passo','after one step'),a:3.5,t:.005},{l:L('punto di minimo','minimum point'),a:2,t:.005}],
  h:L(R`La derivata è \(2\Ws-4\). Il minimo è dove si annulla.`,R`The derivative is \(2\Ws-4\). The minimum is where it vanishes.`),
  s:L(R`\(f'(5)=2\cdot5-4=6\). Passo: \(5-0{,}25\cdot6=3{,}5\). Minimo: \(2\Ws-4=0\), cioè \(\Ws=2\). La funzione è convessa, quindi quel punto è il minimo globale.`,R`\(f'(5)=2\cdot5-4=6\). Step: \(5-0.25\cdot6=3.5\). Minimum: \(2\Ws-4=0\), that is \(\Ws=2\). The function is convex, so that point is the global minimum.`)});
EX['3a']=()=>({q:L('Tre punti: (1; 2), (2; 3) e (3; 5). Calcola a mano la pendenza e l\'intercetta della retta dei minimi quadrati.','Three points: (1, 2), (2, 3) and (3, 5). Work out by hand the slope and the intercept of the least squares line.'),
  f:[{l:L('pendenza','slope'),a:1.5,t:.01},{l:L('intercetta','intercept'),a:1/3,t:.01}],
  h:L(R`Pendenza = somma di \((x_i-\bar x)(y_i-\bar y)\) divisa per la somma di \((x_i-\bar x)^2\). La retta passa per il punto delle medie.`,R`Slope = sum of \((x_i-\bar x)(y_i-\bar y)\) divided by the sum of \((x_i-\bar x)^2\). The line passes through the point of the means.`),
  s:L(R`Medie: \(\bar x=2\), \(\bar y=10/3\). Numeratore: \((-1)(-4/3)+0+(1)(5/3)=3\). Denominatore: \(1+0+1=2\). Pendenza \(3/2=1{,}5\). Intercetta: \(10/3-1{,}5\cdot2=1/3\approx0{,}33\).`,R`Means: \(\bar x=2\), \(\bar y=10/3\). Numerator: \((-1)(-4/3)+0+(1)(5/3)=3\). Denominator: \(1+0+1=2\). Slope \(3/2=1.5\). Intercept: \(10/3-1.5\cdot2=1/3\approx0.33\).`)});
EX['3b']=()=>({q:L(R`Sugli stessi tre punti, (1; 2), (2; 3) e (3; 5), quanto vale la somma dei quadrati degli errori per la retta \(y=1+x\)? E per la retta dei minimi quadrati \(y=\tfrac13+1{,}5\,x\)?`,R`On the same three points, (1, 2), (2, 3) and (3, 5), what is the sum of squared errors for the line \(y=1+x\)? And for the least squares line \(y=\tfrac13+1.5\,x\)?`),
  f:[{l:L(R`retta \(y=1+x\)`,R`line \(y=1+x\)`),a:1,t:.005},{l:L('retta dei minimi quadrati','least squares line'),a:1/6,t:.005}],
  h:L(R`Calcola la previsione in \(x=1,2,3\), poi l'errore, il quadrato, la somma.`,R`Compute the prediction at \(x=1,2,3\), then the error, the square, the sum.`),
  s:L(R`Retta \(y=1+x\): previsioni 2, 3, 4; errori 0, 0, 1; somma dei quadrati 1. Retta dei minimi quadrati: previsioni 1,83, 3,33, 4,83; errori 0,17, −0,33, 0,17; somma \(1/36+4/36+1/36=1/6\approx0{,}17\). Nessun'altra retta fa meno di così.`,R`Line \(y=1+x\): predictions 2, 3, 4; errors 0, 0, 1; sum of squares 1. Least squares line: predictions 1.83, 3.33, 4.83; errors 0.17, −0.33, 0.17; sum \(1/36+4/36+1/36=1/6\approx0.17\). No other line does better than this.`)});
EX['4a']=()=>({q:L(R`In un punto \(x_0\) il valore vero è 3,0. Allenando lo stesso modello su molti dataset diversi, la previsione media in \(x_0\) è 2,6 e la varianza delle previsioni è 0,25; il rumore ha varianza 0,10. Quanto valgono il bias al quadrato e l'errore atteso?`,R`At a point \(x_0\) the true value is 3.0. Training the same model on many different datasets, the average prediction at \(x_0\) is 2.6 and the variance of the predictions is 0.25; the noise has variance 0.10. What are the squared bias and the expected error?`),
  f:[{l:L('bias²','bias²'),a:.16,t:.002},{l:L('errore atteso','expected error'),a:.51,t:.002}],
  h:L('Errore atteso = bias² + varianza + errore irriducibile.','Expected error = bias² + variance + irreducible error.'),
  s:L('Bias: 2,6 − 3,0 = −0,4, al quadrato 0,16. Errore atteso: 0,16 + 0,25 + 0,10 = 0,51. Qui la parte più grande è la varianza: aiuterebbero più dati o un modello meno flessibile.','Bias: 2.6 − 3.0 = −0.4, squared 0.16. Expected error: 0.16 + 0.25 + 0.10 = 0.51. Here the largest part is the variance: more data or a less flexible model would help.')});
EX['4b']=()=>({q:L(R`Un polinomio di grado 5 in una variabile quanti pesi ha, contando la costante? E con 12 punti di training, con le \(x\) tutte diverse, qual è il grado più basso che può passare esattamente per tutti?`,R`How many weights does a polynomial of degree 5 in one variable have, counting the constant? And with 12 training points, all with different \(x\), what is the lowest degree that can pass exactly through all of them?`),
  f:[{l:L('pesi del grado 5','weights of degree 5'),a:6,t:.001},{l:L('grado che interpola 12 punti','degree that interpolates 12 points'),a:11,t:.001}],
  h:L(R`Un polinomio di grado \(M\) ha \(M+1\) coefficienti; per passare da \(N\) punti ne servono \(N\).`,R`A polynomial of degree \(M\) has \(M+1\) coefficients; to pass through \(N\) points you need \(N\) of them.`),
  s:L('Grado 5: sei pesi, dalla costante al termine di quinto grado. Con 12 punti servono 12 coefficienti: grado 11. L\'errore di training va a zero, ma è l\'overfitting della lezione: fra un punto e l\'altro la curva oscilla.','Degree 5: six weights, from the constant to the fifth-degree term. With 12 points you need 12 coefficients: degree 11. The training error goes to zero, but this is the overfitting of the lesson: between one point and the next the curve oscillates.')});
EX['5a']=()=>({q:L(R`Hai un test set di 500 esempi e misuri l'errore con la loss 0-1, quindi \(b-a=1\). Con \(\delta=0{,}05\), quanto vale la semiampiezza della fascia di Hoeffding, in punti percentuali? E con 2000 esempi?`,R`You have a test set of 500 examples and measure the error with the 0-1 loss, so \(b-a=1\). With \(\delta=0.05\), what is the half-width of the Hoeffding band, in percentage points? And with 2000 examples?`),
  f:[{l:L('con 500 esempi','with 500 examples'),a:6.074,t:.06},{l:L('con 2000 esempi','with 2000 examples'),a:3.037,t:.04}],
  h:L(R`\(\epsilon=\sqrt{\log(2/\delta)\,/\,(2N_{te})}\), con il logaritmo naturale.`,R`\(\epsilon=\sqrt{\log(2/\delta)\,/\,(2N_{te})}\), with the natural logarithm.`),
  s:L(R`\(\log(2/0{,}05)=\log 40\approx3{,}689\). Con 500 esempi: \(\sqrt{3{,}689/1000}\approx0{,}0607\), cioè 6,07 punti. Con 2000: \(\sqrt{3{,}689/4000}\approx0{,}0304\), cioè 3,04 punti. Quadruplicare i dati dimezza la fascia.`,R`\(\log(2/0.05)=\log 40\approx3.689\). With 500 examples: \(\sqrt{3.689/1000}\approx0.0607\), that is 6.07 points. With 2000: \(\sqrt{3.689/4000}\approx0.0304\), that is 3.04 points. Four times the data halves the band.`)});
EX['5b']=()=>({q:L('Fai una 5-fold cross-validation su 100 dati per confrontare 4 gradi di polinomio. Quanti dati di training ci sono in ogni giro? Quanti modelli alleni in tutto? Per un certo grado gli errori dei cinque giri sono 0,30, 0,24, 0,36, 0,28 e 0,32: quanto vale il suo errore di cross-validation?','You run a 5-fold cross-validation on 100 data points to compare 4 polynomial degrees. How many training points are there in each round? How many models do you train in total? For one degree the errors of the five rounds are 0.30, 0.24, 0.36, 0.28 and 0.32: what is its cross-validation error?'),
  f:[{l:L('dati di training per giro','training points per round'),a:80,t:.001},{l:L('modelli allenati','models trained'),a:20,t:.001},{l:L('errore di cross-validation','cross-validation error'),a:.3,t:.002}],
  h:L('A ogni giro un quinto dei dati resta fuori. Ogni grado si allena una volta per giro. L\'errore di cross-validation è la media dei giri.','In each round one fifth of the data is left out. Each degree is trained once per round. The cross-validation error is the mean over the rounds.'),
  s:L('Ogni giro tiene fuori 20 dati e allena su 80. Modelli: 4 gradi × 5 giri = 20. Media: (0,30 + 0,24 + 0,36 + 0,28 + 0,32)/5 = 1,50/5 = 0,30.','Each round leaves out 20 points and trains on 80. Models: 4 degrees × 5 rounds = 20. Mean: (0.30 + 0.24 + 0.36 + 0.28 + 0.32)/5 = 1.50/5 = 0.30.')});
EX['6a']=()=>({q:L(R`Con un solo peso il costo ridge della lezione è \(\tfrac12(\Ws-a)^2+\Rl\,\Ws^2\). Se senza multa il peso migliore è \(a=6\), quanto vale il peso ottimo con \(\Rl=1\)? E con \(\Rl=4\)?`,R`With a single weight the ridge cost of the lesson is \(\tfrac12(\Ws-a)^2+\Rl\,\Ws^2\). If without the penalty the best weight is \(a=6\), what is the optimal weight with \(\Rl=1\)? And with \(\Rl=4\)?`),
  f:[{l:L(R`con \(\Rl=1\)`,R`with \(\Rl=1\)`),a:2,t:.005},{l:L(R`con \(\Rl=4\)`,R`with \(\Rl=4\)`),a:2/3,t:.006}],
  h:L(R`Derivata uguale a zero: \((\Ws-a)+2\,\Rl\,\Ws=0\).`,R`Derivative equal to zero: \((\Ws-a)+2\,\Rl\,\Ws=0\).`),
  s:L(R`\(\Ws^*=a/(1+2\Rl)\). Con \(\Rl=1\): \(6/3=2\). Con \(\Rl=4\): \(6/9\approx0{,}67\). Ridge divide il peso: lo rimpicciolisce sempre, ma non lo porta mai esattamente a zero.`,R`\(\Ws^*=a/(1+2\Rl)\). With \(\Rl=1\): \(6/3=2\). With \(\Rl=4\): \(6/9\approx0.67\). Ridge divides the weight: it always shrinks it, but never brings it exactly to zero.`)});
EX['6b']=()=>({q:L(R`Stesso peso, ora con il lasso: \(\tfrac12(\Ws-a)^2+\Rl\,|\Ws|\), sempre con \(a=6\). Quanto vale il peso ottimo con \(\Rl=4\)? E con \(\Rl=7\)?`,R`Same weight, now with the lasso: \(\tfrac12(\Ws-a)^2+\Rl\,|\Ws|\), again with \(a=6\). What is the optimal weight with \(\Rl=4\)? And with \(\Rl=7\)?`),
  f:[{l:L(R`con \(\Rl=4\)`,R`with \(\Rl=4\)`),a:2,t:.005},{l:L(R`con \(\Rl=7\)`,R`with \(\Rl=7\)`),a:0,t:.005}],
  h:L(R`Per \(\Ws\gt0\) la derivata è \((\Ws-a)+\Rl\). Controlla il segno del risultato.`,R`For \(\Ws\gt0\) the derivative is \((\Ws-a)+\Rl\). Check the sign of the result.`),
  s:L(R`Con \(\Rl=4\): \(\Ws^*=a-\Rl=2\). Con \(\Rl=7\): \(a-\Rl=-1\) non è positivo, quindi la multa spinge il peso fino a zero e lì si ferma: \(\Ws^*=0\). Il lasso sottrae invece di dividere, ed è così che azzera i pesi.`,R`With \(\Rl=4\): \(\Ws^*=a-\Rl=2\). With \(\Rl=7\): \(a-\Rl=-1\) is not positive, so the penalty pushes the weight down to zero and stops there: \(\Ws^*=0\). The lasso subtracts instead of dividing, and that is how it zeroes weights.`)});
})();

/* ===== Sfide delle lezioni 7-12 ===== */
(function(){
'use strict';
const M=window.__ML,{FIG,K,S,H,C,nf,kn,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend}=M;
const {L,sfida,square,dist,blob,ok,ko}=window.__MLLAB;

/* ===== Lezione 7: la soglia che costa meno ===== */
FIG.lab_cost=function(st){
  const cFN=5,cFP=1,win=sfida(st,'cost',L('trova la soglia che costa meno alla banca','find the threshold that costs the bank the least'));
  legend(st,[[C.blue,L('clienti che pagano','customers who repay'),'dot'],[C.orange,L('clienti insolventi','customers who default'),'dot'],['#fff',L('soglia: da qui in su il prestito è rifiutato','threshold: from here up the loan is refused')],[C.yellow,L('costi già provati','costs tried so far'),'dot'],[C.red,L('curva intera (alla fine)','whole curve (at the end)')]]);
  let t=.5,done=false;const r=rng(10),sg=z=>1/(1+Math.exp(-z)),G=[],B=[];
  /* probabilità calibrate: ogni cliente diventa insolvente con la probabilità prevista */
  for(let i=0;i<100;i++){const pr=sg(-1.1+1.5*r.n()),y=r()<pr,j=r();(y?B:G).push([pr,j])}
  const cost=x=>{const fn=B.filter(b=>b[0]<x).length,fp=G.filter(g=>g[0]>=x).length;return {fn,fp,c:cFN*fn+cFP*fp}};
  const TS=[];for(let i=2;i<=98;i++)TS.push(i/100);const CS=TS.map(x=>cost(x).c),cmin=Math.min(...CS),seen=new Set();
  slider(st,L('Soglia ','Threshold ')+K('t'),.02,.98,.01,t,v=>nf(v,2),v=>{t=v;draw()});
  const duo=H('div',{class:'duo'},st),ca=H('div',null,duo),cb=H('div',null,duo);
  const p=Plot(ca,{W:420,H:300,m:[12,10,12,42],xr:[0,1],yr:[0,2.2],label:L('Probabilità di insolvenza prevista per ogni cliente e soglia','Predicted probability of default for each customer and threshold')});
  p.axes([0,.25,.5,.75,1],[],L('probabilità di insolvenza prevista','predicted probability of default'),'');
  const q=Plot(cb,{W:420,H:300,m:[46,10,12,42],xr:[0,1],yr:[0,Math.max(...CS)*1.08],label:L('Costo totale per ogni soglia provata','Total cost for each threshold tried')});
  q.axes([0,.25,.5,.75,1],[0,50,100,150].filter(v=>v<q.yr[1]),L('soglia','threshold'),L('costo totale','total cost'));
  const g=S('g',null,p.g),h=S('g',null,q.g),res=out(st);
  function draw(){g.textContent='';h.textContent='';const k=cost(t);seen.add(Math.round(t*100));
    S('rect',{x:p.sx(t),y:p.ay,width:p.sx(1)-p.sx(t),height:p.ah,fill:'#fff',opacity:.07},g);
    G.forEach(a=>{const bad=a[0]>=t;S('circle',{cx:p.sx(a[0]),cy:p.sy(.15+.8*a[1]),r:4.5,fill:C.blue,stroke:bad?C.red:'none','stroke-width':2.2},g)});
    B.forEach(a=>{const bad=a[0]<t;S('circle',{cx:p.sx(a[0]),cy:p.sy(1.25+.8*a[1]),r:4.5,fill:C.orange,stroke:bad?C.red:'none','stroke-width':2.2},g)});
    S('line',{x1:p.sx(t),x2:p.sx(t),y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':2},g);
    if(done)S('path',{d:q.poly(TS.map((x,i)=>[x,CS[i]])),fill:'none',stroke:C.red,'stroke-width':2},h);
    seen.forEach(i=>{const x=i/100;S('circle',{cx:q.sx(x),cy:q.sy(cost(x).c),r:3.5,fill:C.yellow,opacity:.85},h)});
    S('circle',{cx:q.sx(t),cy:q.sy(k.c),r:6.5,fill:'none',stroke:'#fff','stroke-width':2},h);
    const hit=k.c===cmin,c5=cost(.5).c;
    res.innerHTML=L(`Con soglia ${nf(t,2)}: ${k.fn} insolventi accettati (costo ${cFN} l'uno) e ${k.fp} buoni clienti rifiutati (costo ${cFP} l'uno). Costo totale <b>${k.c}</b>. `,`With threshold ${nf(t,2)}: ${k.fn} defaulters accepted (cost ${cFN} each) and ${k.fp} good customers refused (cost ${cFP} each). Total cost <b>${k.c}</b>. `)+
      (hit?ok(L('È il minimo.','This is the minimum.'))+' '+L(`Con la soglia a 0,50 il costo sarebbe ${c5}. Quando un errore costa più dell'altro, la soglia migliore non è ½. Il conto: rifiutare conviene quando ${K('5\\,p\\gt 1-p')}, cioè da ${K('p=1/6')} in su, circa ${nf(1/6,2)}.`,`With the threshold at 0.50 the cost would be ${c5}. When one error costs more than the other, the best threshold is not ½. The sum: refusing pays when ${K('5\\,p\\gt 1-p')}, that is from ${K('p=1/6')} up, about ${nf(1/6,2)}.`):L('Gli anelli rossi sono gli errori. Muovi la soglia e cerca il costo più basso.','The red rings are the errors. Move the threshold and look for the lowest cost.'));
    if(hit&&!done){done=true;win();draw()}}
  draw();
};

/* ===== Lezione 8: chi regge la strada? ===== */
function maxMargin(P,N){let best=null;const dot=(n,x)=>n[0]*x[0]+n[1]*x[1];
  const test=(n,c,m)=>{if(m<=0)return;for(const x of P)if(dot(n,x)-c<m-1e-7)return;for(const x of N)if(c-dot(n,x)<m-1e-7)return;if(!best||m>best.m)best={n,c,m}};
  for(const a of P)for(const b of N){const d=dist(a,b),n=[(a[0]-b[0])/d,(a[1]-b[1])/d];test(n,(dot(n,a)+dot(n,b))/2,d/2)}
  const tri=(A,Bq,sg)=>{for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(const q of Bq){const dx=A[j][0]-A[i][0],dy=A[j][1]-A[i][1],l=Math.hypot(dx,dy);if(l<1e-9)continue;
    let n=[-dy/l,dx/l],D=dot(n,A[i])-dot(n,q);if(D<0){n=[-n[0],-n[1]];D=-D}
    const mid=(dot(n,A[i])+dot(n,q))/2;test(sg>0?n:[-n[0],-n[1]],sg*mid,D/2)}};
  tri(P,N,1);tri(N,P,-1);return best}
FIG.lab_sv=function(st){
  const NEED=2,win=sfida(st,'sv',L(`indovina i vettori di supporto in ${NEED} dataset`,`guess the support vectors in ${NEED} datasets`));
  legend(st,[[C.blue,L('classe +1','class +1'),'dot'],[C.orange,L('classe −1','class −1'),'dot'],['#fff',L('la tua scelta','your choice'),'dot','background:none;border:2px solid #fff'],[C.yellow,L('vettori di supporto veri','true support vectors'),'dot','background:none;border:2px solid #FFFF00']]);
  const p=square(st,560,400,10,L('Due classi separabili: quali punti reggono il margine','Two separable classes: which points hold the margin'));
  const g=S('g',null,p.g),res=out(st),row=H('div',{class:'row'},st);let seed=2,D,sel,shown,wins=0;
  const cb=btn(row,L('Controlla','Check'),check);btn(row,L('Nuovi punti','New points'),make);
  function make(){
    for(;;){const r=rng(seed++*613+29),a=Math.PI*2*r(),cx=5,cy=p.ym/2,d=2.15;
      const box=[.6,9.4,.6,p.ym-.6],P=blob(r,6,cx+d*Math.cos(a),cy+d*Math.sin(a),1.15,box,[],.7),N=blob(r,6,cx-d*Math.cos(a),cy-d*Math.sin(a),1.15,box,P,.7);
      if(P.length<6||N.length<6)continue;const b=maxMargin(P,N);if(!b||b.m<.45)continue;
      const all=P.map(x=>({x,y:1})).concat(N.map(x=>({x,y:-1})));let okk=true;
      all.forEach(o=>{o.d=o.y*(b.n[0]*o.x[0]+b.n[1]*o.x[1]-b.c);o.sv=Math.abs(o.d-b.m)<1e-6;if(!o.sv&&o.d-b.m<.28)okk=false});
      if(!okk)continue;D={all,b};break}
    sel=new Set();shown=false;cb.disabled=false;draw();
    res.innerHTML=L(`Tocca i punti che secondo te toccano il bordo della strada più larga: i vettori di supporto. Possono essere due o tre. Dataset riusciti: ${wins} su ${NEED}.`,`Tap the points you think touch the edge of the widest street: the support vectors. There can be two or three. Datasets solved: ${wins} out of ${NEED}.`)}
  function draw(){g.textContent='';const b=D.b;
    if(shown){const t=[-b.n[1],b.n[0]],ln=(c,o)=>{const x0=[b.n[0]*c,b.n[1]*c];return S('line',Object.assign({x1:p.sx(x0[0]-30*t[0]),y1:p.sy(x0[1]-30*t[1]),x2:p.sx(x0[0]+30*t[0]),y2:p.sy(x0[1]+30*t[1])},o),g)};
      const c1=[b.n[0]*(b.c-b.m),b.n[1]*(b.c-b.m)],c2=[b.n[0]*(b.c+b.m),b.n[1]*(b.c+b.m)],pt=(c,k)=>p.sx(c[0]+k*30*t[0]).toFixed(1)+' '+p.sy(c[1]+k*30*t[1]).toFixed(1);
      S('path',{d:`M${pt(c1,-1)}L${pt(c1,1)}L${pt(c2,1)}L${pt(c2,-1)}z`,fill:C.yellow,opacity:.13},g);
      ln(b.c,{stroke:'#fff','stroke-width':2});ln(b.c-b.m,{stroke:C.yellow,'stroke-dasharray':'5 4'});ln(b.c+b.m,{stroke:C.yellow,'stroke-dasharray':'5 4'})}
    D.all.forEach((o,i)=>{const cx=p.sx(o.x[0]),cy=p.sy(o.x[1]);
      if(shown&&o.sv)S('circle',{cx,cy,r:16,fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
      if(sel.has(i))S('circle',{cx,cy,r:12,fill:'none',stroke:'#fff','stroke-width':2.5},g);
      S('circle',{cx,cy,r:8,fill:o.y>0?C.blue:C.orange,style:'cursor:pointer'},g).addEventListener('click',()=>{if(shown)return;if(sel.has(i))sel.delete(i);else sel.add(i);draw()})})}
  function check(){if(shown)return;if(!sel.size){res.innerHTML=L('Scegli almeno un punto.','Pick at least one point.');return}
    shown=true;cb.disabled=true;const sv=D.all.map((o,i)=>o.sv?i:-1).filter(i=>i>=0),good=sv.length===sel.size&&sv.every(i=>sel.has(i));if(good)wins++;draw();
    res.innerHTML=(good?ok(L('Esatto.','Exactly.')):ko(L('Non proprio.','Not quite.')))+' '+L(`I vettori di supporto sono ${sv.length} (anello giallo): i soli punti sul bordo della strada, larga ${nf(2*D.b.m,2)}. Tutti gli altri potresti spostarli o toglierli senza muovere il confine. Dataset riusciti: ${Math.min(wins,NEED)} su ${NEED}.`,`There are ${sv.length} support vectors (yellow ring): the only points on the edge of the street, which is ${nf(2*D.b.m,2)} wide. You could move or remove all the others without shifting the boundary. Datasets solved: ${Math.min(wins,NEED)} out of ${NEED}.`);
    if(good&&wins===NEED)win()}
  make();
};

/* ===== Lezione 9: a ogni dataset il suo kernel ===== */
FIG.lab_kernel=function(st){
  const win=sfida(st,'kernel',L('per ognuno dei tre dataset trova il kernel più semplice che separa tutti i punti','for each of the three datasets find the simplest kernel that separates all the points'));
  const KN=[L('Lineare','Linear'),L('Polinomiale di grado 2','Polynomial, degree 2'),'RBF'];
  const kf=[(a,b)=>1+a[0]*b[0]+a[1]*b[1],(a,b)=>{const d=1+a[0]*b[0]+a[1]*b[1];return d*d},(a,b)=>Math.exp(-2*((a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1])))],lam=[1e-2,1e-3,1e-3];
  const r=rng(41),DS=[[],[],[]];
  for(let i=0;i<20;i++){DS[0].push([[-1+.42*r.n(),-.6+.42*r.n()],1]);DS[0].push([[1+.42*r.n(),.7+.42*r.n()],-1])}
  for(let i=0;i<20;i++){const a=2*Math.PI*r(),d=.7*Math.sqrt(r());DS[1].push([[d*Math.cos(a),d*Math.sin(a)],1])}
  for(let i=0;i<22;i++){const a=2*Math.PI*r(),d=1.4+.5*r();DS[1].push([[d*Math.cos(a),d*Math.sin(a)],-1])}
  for(let i=0;i<20;i++){const a=Math.PI*(i+.5)/20;DS[2].push([[1.25*Math.cos(a)-.6+.07*r.n(),1.25*Math.sin(a)-.35+.07*r.n()],1]);DS[2].push([[.6-1.25*Math.cos(a)+.07*r.n(),.35-1.25*Math.sin(a)+.07*r.n()],-1])}
  function solve(A,b){const n=b.length;A=A.map(x=>x.slice());b=b.slice();
    for(let i=0;i<n;i++){let m=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[m][i]))m=k;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];
      for(let k=i+1;k<n;k++){const f=A[k][i]/A[i][i];if(!f)continue;for(let j=i;j<n;j++)A[k][j]-=f*A[i][j];b[k]-=f*b[i]}}
    const x=new Array(n);for(let i=n-1;i>=0;i--){let s=b[i];for(let j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i]}return x}
  const cache={};
  function model(d,k){const key=d+'-'+k;if(cache[key])return cache[key];const X=DS[d].map(a=>a[0]),y=DS[d].map(a=>a[1]),n=X.length;
    const A=X.map((a,i)=>X.map((b,j)=>kf[k](a,b)+(i===j?lam[k]:0))),al=solve(A,y),f=x=>{let s=0;for(let i=0;i<n;i++)s+=al[i]*kf[k](X[i],x);return s};
    const wrong=X.filter((x,i)=>f(x)*y[i]<=0).length;return cache[key]={f,wrong}}
  const simplest=[0,1,2].map(d=>[0,1,2].find(k=>model(d,k).wrong===0)),got=[false,false,false];let d=0,k=2;
  H('div',{class:'ctl-l'},st,'Dataset');const bd=buttons(st,['1','2','3'],0,i=>{d=i;draw()});
  H('div',{class:'ctl-l'},st,'Kernel');buttons(st,KN,2,i=>{k=i;draw()});
  legend(st,[[C.blue,L('classe +1','class +1'),'dot'],[C.orange,L('classe −1','class −1'),'dot'],['#fff',L('confine','boundary')]]);
  const p=Plot(st,{W:440,H:440,m:[8,8,8,8],xr:[-2.3,2.3],yr:[-2.3,2.3],label:L('Punti di due classi e regioni del classificatore con il kernel scelto','Points of two classes and regions of the classifier with the chosen kernel'),maxw:440});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g),res=out(st),cv=document.createElement('canvas');cv.width=cv.height=88;const ctx=cv.getContext('2d');
  function draw(){g.textContent='';const m=model(d,k),n=88,im=ctx.createImageData(n,n);
    const V=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)V[j*n+i]=m.f([-2.3+4.6*(i+.5)/n,2.3-4.6*(j+.5)/n]);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=V[j*n+i],o=(j*n+i)*4,a=clamp(Math.abs(v),0,1);
      /* confine: un pixel il cui vicino a destra o sotto ha segno diverso */
      const edge=(i<n-1&&v*V[j*n+i+1]<0)||(j<n-1&&v*V[(j+1)*n+i]<0);im.data[o]=edge?255:v>0?88:255;im.data[o+1]=edge?255:v>0?196:134;im.data[o+2]=edge?255:v>0?221:47;im.data[o+3]=edge?235:40+70*a}
    ctx.putImageData(im,0,0);p.image(cv);
    DS[d].forEach(a=>{const f=m.f(a[0])*a[1]<=0;S('circle',{cx:p.sx(a[0][0]),cy:p.sy(a[0][1]),r:6,fill:a[1]>0?C.blue:C.orange,stroke:f?C.red:'#000','stroke-width':f?3:1},g)});
    if(m.wrong===0&&k===simplest[d])got[d]=true;
    const tick=got.map((x,i)=>(x?'✓':'·')+' dataset '+(i+1)).join('   ');
    res.innerHTML=(m.wrong?ko(L(`${m.wrong} ${m.wrong===1?'punto sbagliato':'punti sbagliati'}`,`${m.wrong} ${m.wrong===1?'point wrong':'points wrong'}`))+L(' (anello rosso): questo kernel non basta per questi dati.',' (red ring): this kernel is not enough for these data.')
      :k===simplest[d]?ok(L('Separa tutto, ed è il più semplice che ci riesce.','It separates everything, and it is the simplest one that does.')):L('Separa tutto, ma un kernel più semplice ci riesce lo stesso: più flessibilità del necessario vuol dire più rischio di overfitting.','It separates everything, but a simpler kernel does it too: more flexibility than needed means more risk of overfitting.'))+
      '<br><span class="dim">'+tick+'</span>';
    if(got.every(x=>x)&&!draw.done){draw.done=true;win()}}
  draw();
};

/* ===== Lezione 10: venti domande, ma ne bastano tre ===== */
FIG.lab_20q=function(st){
  const win=sfida(st,'20q',L('scopri l\'oggetto segreto con al massimo 3 domande','find the secret object with at most 3 questions'));
  const col=[C.blue,C.orange,C.green];
  /* forma (0 cerchio, 1 quadrato, 2 triangolo), colore (0 blu, 1 arancione, 2 verde), grande, pieno */
  const O=[[0,0,1,1],[0,0,0,0],[1,0,1,0],[1,1,0,1],[1,1,1,1],[2,1,0,0],[2,2,1,0],[1,0,0,1]];
  const Q=[[L('È blu?','Is it blue?'),o=>o[1]===0],[L('È grande?','Is it big?'),o=>o[2]===1],[L('È pieno?','Is it filled?'),o=>o[3]===1],[L('È un cerchio?','Is it a circle?'),o=>o[0]===0],[L('È un quadrato?','Is it a square?'),o=>o[0]===1],[L('È un triangolo?','Is it a triangle?'),o=>o[0]===2],[L('È verde?','Is it green?'),o=>o[1]===2]];
  const h2=x=>x<=0||x>=1?0:-(x*Math.log2(x)+(1-x)*Math.log2(1-x));
  const W=600,svg=S('svg',{viewBox:`0 0 ${W} 96`,class:'plot',role:'img','aria-label':L('Otto oggetti: uno è quello segreto','Eight objects: one is the secret one')},st);svg.style.maxWidth=W+'px';
  const qb=H('div',{class:'row'},st),res=out(st);res.style.minHeight='5em';let cand,secret,asked,seed=5,log;
  btn(st,L('Nuova partita','New game'),start);
  function start(){const r=rng(seed++*17+3);secret=Math.floor(r()*8);cand=[0,1,2,3,4,5,6,7];asked=0;log='';draw()}
  function draw(){svg.textContent='';qb.textContent='';
    O.forEach((o,i)=>{const cx=38+i*75,cy=48,s=o[2]?24:13,on=cand.includes(i),at={fill:o[3]?col[o[1]]:'none',stroke:col[o[1]],'stroke-width':3,opacity:on?1:.13};
      if(cand.length===1&&on)S('rect',{x:cx-34,y:6,width:68,height:84,rx:10,fill:'none',stroke:C.yellow,'stroke-width':2},svg);
      if(o[0]===0)S('circle',Object.assign({cx,cy,r:s},at),svg);else if(o[0]===1)S('rect',Object.assign({x:cx-s,y:cy-s,width:2*s,height:2*s},at),svg);
      else S('path',Object.assign({d:`M${cx} ${cy-s*1.1}L${cx+s*1.15} ${cy+s*.9}L${cx-s*1.15} ${cy+s*.9}z`},at),svg)});
    const n=cand.length;
    if(n>1)Q.forEach(([t,f])=>{const k=cand.filter(i=>f(O[i])).length,b=H('button',{type:'button'},qb,t+` <small style="opacity:.75">${k} ${L('sì su','yes out of')} ${n} · ${nf(h2(k/n),2)} bit</small>`);
      b.disabled=k===0||k===n;b.addEventListener('click',()=>{const ans=f(O[secret]),before=cand.length;cand=cand.filter(i=>f(O[i])===ans);asked++;
        log=L(`«${t}» ${ans?'Sì':'No'}. Da ${before} a ${cand.length} candidati: ${nf(Math.log2(before/cand.length),2)} bit guadagnati. `,`"${t}" ${ans?'Yes':'No'}. From ${before} to ${cand.length} candidates: ${nf(Math.log2(before/cand.length),2)} bits gained. `);draw()})});
    const bits=Math.log2(8/n);
    if(n===1){const good=asked<=3;res.innerHTML=log+(good?ok(L(`Trovato in ${asked} domande.`,`Found in ${asked} questions.`)):ko(L(`Trovato, ma con ${asked} domande.`,`Found, but with ${asked} questions.`)))+' '+L('Per distinguere 8 oggetti servono log₂ 8 = 3 bit: ci si arriva in tre domande solo se ognuna divide i candidati a metà, cioè vale 1 bit. Una domanda sbilanciata (1 sì su 8) vale in media poco più di mezzo bit.','Telling 8 objects apart takes log₂ 8 = 3 bits: three questions are enough only if each one splits the candidates in half, that is, is worth 1 bit. An unbalanced question (1 yes out of 8) is worth a little more than half a bit on average.');if(good)win()}
    else res.innerHTML=log+L(`Domande fatte: ${asked}. Candidati rimasti: ${n} su 8. Informazione raccolta: ${nf(bits,2)} bit su 3. Accanto a ogni domanda c'è il suo guadagno atteso: scegli quella che ne promette di più.`,`Questions asked: ${asked}. Candidates left: ${n} out of 8. Information collected: ${nf(bits,2)} bits out of 3. Next to each question is its expected gain: pick the one that promises the most.`)}
  start();
};

/* ===== Lezione 11: fai tu il perceptron ===== */
FIG.lab_perc=function(st){
  const eta=.3,win=sfida(st,'perc',L('correggi il perceptron finché separa tutti i punti','correct the perceptron until it separates all the points'));
  legend(st,[[C.blue,L('classe +1','class +1'),'dot'],[C.orange,L('classe −1','class −1'),'dot'],[C.red,L('punti sbagliati: tocca uno di questi','misclassified points: tap one of these'),'dot','background:none;border:2px solid #FC6255'],['#fff',L('confine del perceptron','perceptron boundary')]]);
  const p=Plot(st,{W:600,H:454,m:[8,8,8,8],xr:[-4,4],yr:[-3,3],label:L('Punti di due classi e la retta del perceptron','Points of two classes and the perceptron line')});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g),res=out(st);let seed=3,D,w,b,n,fin;btn(st,L('Nuovi punti','New points'),make);
  const sc=o=>w[0]*o.x[0]+w[1]*o.x[1]+b,bad=o=>o.y*sc(o)<=0;
  function make(){
    for(;;){const r=rng(seed++*271+11),a=2*Math.PI*r(),ws=[Math.cos(a),Math.sin(a)],bs=-.4+.8*r(),P=[];let tries=0;
      while(P.length<18&&tries++<3000){const x=[-3.6+7.2*r(),-2.6+5.2*r()],s=ws[0]*x[0]+ws[1]*x[1]+bs,y=s>0?1:-1;
        if(Math.abs(s)<.45||P.some(o=>dist(o.x,x)<.5)||P.filter(o=>o.y===y).length>=9)continue;P.push({x,y})}
      if(P.length<18)continue;w=[Math.cos(a+2.2),Math.sin(a+2.2)];b=.5;D=P;
      const R2=Math.max(...P.map(o=>o.x[0]*o.x[0]+o.x[1]*o.x[1]+1)),gm=Math.min(...P.map(o=>o.y*(ws[0]*o.x[0]+ws[1]*o.x[1]+bs)))/Math.hypot(ws[0],ws[1],bs);
      D.bound=Math.ceil(R2/(gm*gm));if(P.filter(bad).length>=4)break}
    n=0;fin=false;draw();say('')}
  function say(pre){const k=D.filter(bad).length;
    res.innerHTML=pre+(k?L(`Correzioni fatte: ${n}. Punti sbagliati: <b>${k}</b>. Tocca un punto con l'anello rosso: i pesi si spostano di ${K('\\Et\\,\\Yy\\,\\Xv')} verso di lui, con ${K('\\Et='+kn(eta,1))}.`,`Corrections made: ${n}. Misclassified points: <b>${k}</b>. Tap a point with a red ring: the weights move by ${K('\\Et\\,\\Yy\\,\\Xv')} towards it, with ${K('\\Et='+kn(eta,1))}.`)
      :ok(L(`Separati con ${n} correzioni.`,`Separated with ${n} corrections.`))+' '+L(`Per questi punti il teorema di convergenza garantisce che ne bastano al più ${D.bound}, qualunque sia l'ordine in cui scegli gli errori. Ogni correzione può rovinare altri punti, ma il conto totale è limitato.`,`For these points the convergence theorem guarantees that at most ${D.bound} are enough, whatever order you pick the mistakes in. Each correction may spoil other points, but the total count is bounded.`))}
  function draw(){g.textContent='';const l=Math.hypot(w[0],w[1]);
    if(l>1e-9){const nn=[w[0]/l,w[1]/l],c=-b/l,x0=[nn[0]*c,nn[1]*c],t=[-nn[1],nn[0]];
      S('line',{x1:p.sx(x0[0]-12*t[0]),y1:p.sy(x0[1]-12*t[1]),x2:p.sx(x0[0]+12*t[0]),y2:p.sy(x0[1]+12*t[1]),stroke:'#fff','stroke-width':2.5},g);
      const m=[clamp(x0[0],-3.2,3.2),clamp(x0[1],-2.3,2.3)];S('line',{x1:p.sx(m[0]),y1:p.sy(m[1]),x2:p.sx(m[0]+.6*nn[0]),y2:p.sy(m[1]+.6*nn[1]),stroke:C.blue,'stroke-width':2.5},g);
      S('text',{x:p.sx(m[0]+.85*nn[0]),y:p.sy(m[1]+.85*nn[1])+5,'text-anchor':'middle',style:'fill:'+C.blue+';font-size:17px'},g).textContent='+1'}
    D.forEach(o=>{const cx=p.sx(o.x[0]),cy=p.sy(o.x[1]),e=bad(o);if(e)S('circle',{cx,cy,r:13,fill:'none',stroke:C.red,'stroke-width':2.5},g);
      S('circle',{cx,cy,r:8,fill:o.y>0?C.blue:C.orange,style:'cursor:pointer'},g).addEventListener('click',()=>{if(fin)return;
        if(!bad(o)){say(L('Quel punto è già dalla parte giusta: il perceptron impara solo dagli errori. ','That point is already on the right side: the perceptron learns only from mistakes. '));return}
        w=[w[0]+eta*o.y*o.x[0],w[1]+eta*o.y*o.x[1]];b+=eta*o.y;n++;draw();if(!D.filter(bad).length){fin=true;say('');win()}else say('')})})}
  make();
};

/* ===== Lezione 12: quanti neuroni servono? ===== */
FIG.lab_hidden=function(st){
  const HS=[1,2,3,4,8],FR=50,win=sfida(st,'hidden',L('trova il numero più piccolo di neuroni nascosti che supera il 97% di accuratezza','find the smallest number of hidden neurons that gets above 97% accuracy'));
  const r0=rng(5),X=[],Y=[];
  for(let i=0;i<60;i++){const a=2*Math.PI*r0(),d=.9*Math.sqrt(r0());X.push([d*Math.cos(a),d*Math.sin(a)]);Y.push(1)}
  for(let i=0;i<80;i++){const a=2*Math.PI*r0(),d=1.5+.8*r0();X.push([d*Math.cos(a),d*Math.sin(a)]);Y.push(0)}
  function train(Hn){const r=rng(1000+Hn),W=[],B=[],V=[],n=X.length,snaps=[],lr=.6,mom=.9;let c=0,vc=0;
    for(let j=0;j<Hn;j++){W.push([r.n()*1.2,r.n()*1.2]);B.push(r.n()*.5);V.push(r.n()*.5)}
    const vW=W.map(()=>[0,0]),vB=B.map(()=>0),vV=V.map(()=>0);
    const fw=(x,h)=>{let z=c;for(let j=0;j<Hn;j++){const a=Math.tanh(W[j][0]*x[0]+W[j][1]*x[1]+B[j]);if(h)h[j]=a;z+=V[j]*a}return 1/(1+Math.exp(-z))};
    const h=new Array(Hn);
    for(let s=0;s<=FR*60;s++){
      if(s%60===0){let loss=0,good=0;for(let i=0;i<n;i++){const q=fw(X[i]);loss-=Y[i]?Math.log(q+1e-12):Math.log(1-q+1e-12);if((q>=.5)===(Y[i]===1))good++}
        snaps.push({W:W.map(w=>w.slice()),B:B.slice(),V:V.slice(),c,loss:loss/n,acc:good/n})}
      const gW=W.map(()=>[0,0]),gB=B.map(()=>0),gV=V.map(()=>0);let gc=0;
      for(let i=0;i<n;i++){const x=X[i],d=(fw(x,h)-Y[i])/n;gc+=d;for(let j=0;j<Hn;j++){gV[j]+=d*h[j];const e=d*V[j]*(1-h[j]*h[j]);gW[j][0]+=e*x[0];gW[j][1]+=e*x[1];gB[j]+=e}}
      for(let j=0;j<Hn;j++){vW[j][0]=mom*vW[j][0]-lr*gW[j][0];vW[j][1]=mom*vW[j][1]-lr*gW[j][1];vB[j]=mom*vB[j]-lr*gB[j];vV[j]=mom*vV[j]-lr*gV[j];W[j][0]+=vW[j][0];W[j][1]+=vW[j][1];B[j]+=vB[j];V[j]+=vV[j]}
      vc=mom*vc-lr*gc;c+=vc}
    return snaps}
  const cache={},get=Hn=>cache[Hn]||(cache[Hn]=train(Hn));let hi=0,pos=0,done=false;
  H('div',{class:'ctl-l'},st,L('Neuroni nello strato nascosto','Neurons in the hidden layer'));
  buttons(st,HS.map(String),0,i=>{hi=i;pl.seek(0)});
  legend(st,[[C.blue,L('classe dentro','inner class'),'dot'],[C.orange,L('classe fuori','outer class'),'dot'],['#fff',L('confine della rete','boundary of the network')]]);
  const p=Plot(st,{W:440,H:440,m:[8,8,8,8],xr:[-2.6,2.6],yr:[-2.6,2.6],label:L('Due classi, una dentro l\'altra, e le regioni decise dalla rete','Two classes, one inside the other, and the regions decided by the network'),maxw:440});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g);X.forEach((x,i)=>S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4.5,fill:Y[i]?C.blue:C.orange,stroke:'#000'},g));
  const res=out(st),cv=document.createElement('canvas');cv.width=cv.height=72;const ctx=cv.getContext('2d');
  function frame(x){pos=x;const sn=get(HS[hi]),s=sn[Math.min(FR,Math.round(x))],Hn=HS[hi],n=72,im=ctx.createImageData(n,n);
    const Z=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const px=-2.6+5.2*(i+.5)/n,py=2.6-5.2*(j+.5)/n;let z=s.c;for(let u=0;u<Hn;u++)z+=s.V[u]*Math.tanh(s.W[u][0]*px+s.W[u][1]*py+s.B[u]);Z[j*n+i]=z}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const z=Z[j*n+i],q=1/(1+Math.exp(-z)),o=(j*n+i)*4,edge=(i<n-1&&z*Z[j*n+i+1]<0)||(j<n-1&&z*Z[(j+1)*n+i]<0);
      im.data[o]=edge?255:q>.5?88:255;im.data[o+1]=edge?255:q>.5?196:134;im.data[o+2]=edge?255:q>.5?221:47;im.data[o+3]=edge?235:30+150*Math.abs(q-.5)}
    ctx.putImageData(im,0,0);p.image(cv);
    res.innerHTML=L(`${Hn} ${Hn===1?'neurone nascosto':'neuroni nascosti'}, passo ${Math.round(x)*60} di ${FR*60}: loss ${nf(s.loss,3)}, accuratezza <b>${nf(s.acc*100,1)}%</b>.`,`${Hn} hidden ${Hn===1?'neuron':'neurons'}, step ${Math.round(x)*60} of ${FR*60}: loss ${nf(s.loss,3)}, accuracy <b>${nf(s.acc*100,1)}%</b>.`)+'<br>'+ans}
  let ans=L('Guarda l\'allenamento con numeri diversi, poi rispondi qui sotto.','Watch the training with different numbers, then answer below.');
  const pl=player(st,FR,2.5,frame);
  H('div',{class:'ctl-l'},st,L('La tua risposta: quanti ne bastano?','Your answer: how many are enough?'));
  const ab=buttons(st,HS.map(String),-1,i=>{const truth=HS.find(v=>{const s=get(v);return s[FR].acc>=.97}),good=HS[i]===truth;
    ans=good?ok(L('Esatto.','Exactly.'))+' '+L(`Con ${truth} neuroni la rete chiude la classe interna dentro un triangolo: ogni neurone nascosto traccia una retta, e ne servono tre per recintare una regione. Con 2 resta una striscia aperta.`,`With ${truth} neurons the network encloses the inner class in a triangle: each hidden neuron draws a line, and it takes three to fence off a region. With 2 only an open strip is left.`)
      :ko(L('Non è quello.','Not that one.'))+' '+(HS[i]<truth?L(`Con ${HS[i]} l'accuratezza finale è ${nf(get(HS[i])[FR].acc*100,1)}%: non basta.`,`With ${HS[i]} the final accuracy is ${nf(get(HS[i])[FR].acc*100,1)}%: not enough.`):L('Basta, ma ne servono meno: prova i numeri più piccoli fino in fondo.','It is enough, but fewer will do: try the smaller numbers all the way to the end.'));
    frame(pos);if(good&&!done){done=true;win()}});
};
})();

/* ===== Esercizi «Calcola tu», lezioni 7-12 ===== */
(function(){
const {L}=window.__MLLAB;
EX['7a']=()=>({q:L(R`Un classificatore logistico ha pesi \(\Wv=(0{,}8;\,-0{,}5)\) e bias \(\Bi=-0{,}3\). Per l'input \(\Xv=(2;\,1)\), quanto valgono il punteggio \(z=\Wv^\top\Xv+\Bi\) e la probabilità \(\sigma(z)\)?`,R`A logistic classifier has weights \(\Wv=(0.8,\,-0.5)\) and bias \(\Bi=-0.3\). For the input \(\Xv=(2,\,1)\), what are the score \(z=\Wv^\top\Xv+\Bi\) and the probability \(\sigma(z)\)?`),
  f:[{l:L(R`punteggio \(z\)`,R`score \(z\)`),a:.8,t:.005},{l:L(R`probabilità \(\sigma(z)\)`,R`probability \(\sigma(z)\)`),a:1/(1+Math.exp(-.8)),t:.004}],
  h:L(R`\(\sigma(z)=1/(1+e^{-z})\).`,R`\(\sigma(z)=1/(1+e^{-z})\).`),
  s:L(R`\(z=0{,}8\cdot2-0{,}5\cdot1-0{,}3=0{,}8\). \(\sigma(0{,}8)=1/(1+e^{-0{,}8})=1/1{,}449\approx0{,}69\). Il punteggio è positivo, quindi la probabilità supera ½ e con la soglia ½ la classe prevista è 1.`,R`\(z=0.8\cdot2-0.5\cdot1-0.3=0.8\). \(\sigma(0.8)=1/(1+e^{-0.8})=1/1.449\approx0.69\). The score is positive, so the probability is above ½ and with threshold ½ the predicted class is 1.`)});
EX['7b']=()=>({q:L('Su 200 clienti un classificatore dà 40 veri positivi, 10 falsi positivi, 20 falsi negativi e 130 veri negativi. Calcola accuratezza, precision e recall, in percentuale.','On 200 customers a classifier gives 40 true positives, 10 false positives, 20 false negatives and 130 true negatives. Compute accuracy, precision and recall, as percentages.'),
  f:[{l:L('accuratezza (%)','accuracy (%)'),a:85,t:.06},{l:'precision (%)',a:80,t:.06},{l:'recall (%)',a:200/3,t:.06}],
  h:L('Accuratezza = giusti su tutti. Precision = veri positivi su tutti i previsti positivi. Recall = veri positivi su tutti i positivi veri.','Accuracy = correct ones over all. Precision = true positives over all predicted positives. Recall = true positives over all actual positives.'),
  s:L('Accuratezza: (40 + 130)/200 = 85%. Precision: 40/(40 + 10) = 80%. Recall: 40/(40 + 20) ≈ 66,7%. L\'accuratezza sembra buona, ma un positivo su tre sfugge.','Accuracy: (40 + 130)/200 = 85%. Precision: 40/(40 + 10) = 80%. Recall: 40/(40 + 20) ≈ 66.7%. The accuracy looks good, but one positive in three is missed.')});
EX['8a']=()=>({q:L(R`Il confine è \(\Wv^\top\Xv+\Bi=0\) con \(\Wv=(3;\,4)\) e \(\Bi=-10\). Per il punto \(\Xv=(4;\,2)\), con etichetta \(\Yy=+1\): quanto vale il punteggio \(\Wv^\top\Xv+\Bi\)? E la distanza del punto dal confine?`,R`The boundary is \(\Wv^\top\Xv+\Bi=0\) with \(\Wv=(3,\,4)\) and \(\Bi=-10\). For the point \(\Xv=(4,\,2)\), with label \(\Yy=+1\): what is the score \(\Wv^\top\Xv+\Bi\)? And the distance of the point from the boundary?`),
  f:[{l:L('punteggio','score'),a:10,t:.01},{l:L('distanza dal confine','distance from the boundary'),a:2,t:.005}],
  h:L(R`La distanza è il punteggio diviso per la lunghezza di \(\Wv\).`,R`The distance is the score divided by the length of \(\Wv\).`),
  s:L(R`Punteggio: \(3\cdot4+4\cdot2-10=10\). Lunghezza dei pesi: \(\sqrt{3^2+4^2}=5\). Distanza: \(10/5=2\). Raddoppiando \(\Wv\) e \(\Bi\) il punteggio diventa 20, ma la distanza resta 2: per questo la SVM fissa la scala.`,R`Score: \(3\cdot4+4\cdot2-10=10\). Length of the weights: \(\sqrt{3^2+4^2}=5\). Distance: \(10/5=2\). Doubling \(\Wv\) and \(\Bi\) makes the score 20, but the distance stays 2: this is why the SVM fixes the scale.`)});
EX['8b']=()=>({q:L(R`La hinge loss di un punto è \(\max\{0,\,1-\Yy\,(\Wv^\top\Xv+\Bi)\}\). Quanto vale per tre punti in cui \(\Yy\,(\Wv^\top\Xv+\Bi)\) è 1,8, poi 0,3, poi −0,5?`,R`The hinge loss of a point is \(\max\{0,\,1-\Yy\,(\Wv^\top\Xv+\Bi)\}\). What is it for three points where \(\Yy\,(\Wv^\top\Xv+\Bi)\) is 1.8, then 0.3, then −0.5?`),
  f:[{l:L('per 1,8','for 1.8'),a:0,t:.005},{l:L('per 0,3','for 0.3'),a:.7,t:.005},{l:L('per −0,5','for −0.5'),a:1.5,t:.005}],
  h:L('Oltre il bordo della strada la loss è zero; dentro la strada cresce in linea retta.','Beyond the edge of the street the loss is zero; inside the street it grows in a straight line.'),
  s:L('1,8: fuori dalla strada dalla parte giusta, loss 0. 0,3: dalla parte giusta ma dentro la strada, loss 1 − 0,3 = 0,7. −0,5: dalla parte sbagliata, loss 1 + 0,5 = 1,5.','1.8: outside the street on the right side, loss 0. 0.3: on the right side but inside the street, loss 1 − 0.3 = 0.7. −0.5: on the wrong side, loss 1 + 0.5 = 1.5.')});
EX['9a']=()=>({q:L(R`Per \(\Xv=(1;\,2)\) e \(\Xv'=(3;\,1)\): quanto vale il prodotto scalare \(\Xv^\top\Xv'\)? E il kernel polinomiale di grado 2, \((1+\Xv^\top\Xv')^2\)?`,R`For \(\Xv=(1,\,2)\) and \(\Xv'=(3,\,1)\): what is the dot product \(\Xv^\top\Xv'\)? And the polynomial kernel of degree 2, \((1+\Xv^\top\Xv')^2\)?`),
  f:[{l:L('prodotto scalare','dot product'),a:5,t:.005},{l:L('kernel','kernel'),a:36,t:.01}],
  h:L('Prima il prodotto scalare a due termini, poi aggiungi 1 ed eleva al quadrato.','First the two-term dot product, then add 1 and square.'),
  s:L(R`\(\Xv^\top\Xv'=1\cdot3+2\cdot1=5\). Kernel: \((1+5)^2=36\). È lo stesso numero che si otterrebbe costruendo le sei features di ciascun vettore e facendone il prodotto scalare, ma senza costruirle.`,R`\(\Xv^\top\Xv'=1\cdot3+2\cdot1=5\). Kernel: \((1+5)^2=36\). It is the same number you would get by building the six features of each vector and taking their dot product, but without building them.`)});
EX['9b']=()=>({q:L(R`Kernel RBF con \(\Gk=0{,}5\): quanto vale per due punti a distanza 2 (quindi \(\lVert\Xv-\Xv'\rVert^2=4\))? E per due punti coincidenti?`,R`RBF kernel with \(\Gk=0.5\): what is it for two points at distance 2 (so \(\lVert\Xv-\Xv'\rVert^2=4\))? And for two coinciding points?`),
  f:[{l:L('a distanza 2','at distance 2'),a:Math.exp(-2),t:.006},{l:L('coincidenti','coinciding'),a:1,t:.005}],
  h:L(R`\(\Ka(\Xv,\Xv')=\exp(-\Gk\,\lVert\Xv-\Xv'\rVert^2)\).`,R`\(\Ka(\Xv,\Xv')=\exp(-\Gk\,\lVert\Xv-\Xv'\rVert^2)\).`),
  s:L(R`A distanza 2: \(e^{-0{,}5\cdot4}=e^{-2}\approx0{,}135\). Coincidenti: \(e^{0}=1\). Il kernel RBF è una somiglianza: 1 per punti identici, verso 0 allontanandosi, tanto più in fretta quanto più \(\Gk\) è grande.`,R`At distance 2: \(e^{-0.5\cdot4}=e^{-2}\approx0.135\). Coinciding: \(e^{0}=1\). The RBF kernel is a similarity: 1 for identical points, towards 0 as they move apart, the faster the larger \(\Gk\) is.`)});
EX['10a']=()=>({q:L('Quanto vale l\'entropia, in bit, di una variabile con tre esiti di probabilità ½, ¼ e ¼? E quella di una moneta truccata che dà testa 9 volte su 10?','What is the entropy, in bits, of a variable with three outcomes of probability ½, ¼ and ¼? And that of a biased coin that lands heads 9 times out of 10?'),
  f:[{l:L('tre esiti','three outcomes'),a:1.5,t:.005},{l:L('moneta 0,9 / 0,1','coin 0.9 / 0.1'),a:-(.9*Math.log2(.9)+.1*Math.log2(.1)),t:.005}],
  h:L(R`\(H=\sum_k P_k\log_2(1/P_k)\).`,R`\(H=\sum_k P_k\log_2(1/P_k)\).`),
  s:L(R`Tre esiti: \(\tfrac12\cdot1+\tfrac14\cdot2+\tfrac14\cdot2=1{,}5\) bit. Moneta: \(0{,}9\cdot\log_2(1/0{,}9)+0{,}1\cdot\log_2(1/0{,}1)=0{,}9\cdot0{,}152+0{,}1\cdot3{,}322\approx0{,}469\) bit. Più l'esito è prevedibile, meno informazione porta.`,R`Three outcomes: \(\tfrac12\cdot1+\tfrac14\cdot2+\tfrac14\cdot2=1.5\) bits. Coin: \(0.9\cdot\log_2(1/0.9)+0.1\cdot\log_2(1/0.1)=0.9\cdot0.152+0.1\cdot3.322\approx0.469\) bits. The more predictable the outcome, the less information it carries.`)});
EX['10b']=()=>({q:L('Un nodo contiene 8 esempi: 4 positivi e 4 negativi. Una domanda li divide in due gruppi da 4: nel primo 3 positivi e 1 negativo, nel secondo 1 positivo e 3 negativi. Quanto vale l\'entropia di ciascun gruppo? E l\'information gain della domanda?','A node holds 8 examples: 4 positive and 4 negative. A question splits them into two groups of 4: in the first 3 positive and 1 negative, in the second 1 positive and 3 negative. What is the entropy of each group? And the information gain of the question?'),
  f:[{l:L('entropia di un gruppo (bit)','entropy of one group (bits)'),a:-(.75*Math.log2(.75)+.25*Math.log2(.25)),t:.005},{l:'information gain (bit)',a:1+(.75*Math.log2(.75)+.25*Math.log2(.25)),t:.005}],
  h:L('Il nodo di partenza ha entropia 1 bit. Il guadagno è l\'entropia di prima meno la media pesata di quelle dopo.','The starting node has an entropy of 1 bit. The gain is the entropy before minus the weighted mean of those after.'),
  s:L(R`Ogni gruppo: \(0{,}75\cdot\log_2(1/0{,}75)+0{,}25\cdot\log_2(1/0{,}25)=0{,}311+0{,}5=0{,}811\) bit. Media pesata: \(\tfrac12\cdot0{,}811+\tfrac12\cdot0{,}811=0{,}811\). Guadagno: \(1-0{,}811=0{,}189\) bit.`,R`Each group: \(0.75\cdot\log_2(1/0.75)+0.25\cdot\log_2(1/0.25)=0.311+0.5=0.811\) bits. Weighted mean: \(\tfrac12\cdot0.811+\tfrac12\cdot0.811=0.811\). Gain: \(1-0.811=0.189\) bits.`)});
EX['11a']=()=>({q:L(R`Come nell'esempio delle slide: learning rate \(\Et=0{,}2\) e pesi \((0;\,1;\,0{,}5)\), con il bias al primo posto. Arriva il punto \(\Xv=(1;\,1;\,2)\), dove il primo 1 è l'input fisso del bias, con etichetta \(\Yy=-1\). Il perceptron sbaglia, perché \(\Wv^\top\Xv=2\gt0\). Quali sono i tre pesi dopo la correzione \(\Wv\leftarrow\Wv+\Et\,\Yy\,\Xv\)?`,R`As in the example from the slides: learning rate \(\Et=0.2\) and weights \((0,\,1,\,0.5)\), with the bias first. The point \(\Xv=(1,\,1,\,2)\) arrives, where the first 1 is the fixed bias input, with label \(\Yy=-1\). The perceptron is wrong, because \(\Wv^\top\Xv=2\gt0\). What are the three weights after the correction \(\Wv\leftarrow\Wv+\Et\,\Yy\,\Xv\)?`),
  f:[{l:'bias',a:-.2,t:.005},{l:L('primo peso','first weight'),a:.8,t:.005},{l:L('secondo peso','second weight'),a:.1,t:.005}],
  h:L(R`\(\Et\,\Yy=-0{,}2\): a ogni peso si toglie 0,2 volte il suo input.`,R`\(\Et\,\Yy=-0.2\): from each weight you subtract 0.2 times its input.`),
  s:L(R`\((0;\,1;\,0{,}5)-0{,}2\cdot(1;\,1;\,2)=(-0{,}2;\,0{,}8;\,0{,}1)\). Il nuovo punteggio dello stesso punto è \(-0{,}2+0{,}8+0{,}2=0{,}8\): ancora positivo, ma più vicino a zero. Servirà un'altra correzione.`,R`\((0,\,1,\,0.5)-0.2\cdot(1,\,1,\,2)=(-0.2,\,0.8,\,0.1)\). The new score of the same point is \(-0.2+0.8+0.2=0.8\): still positive, but closer to zero. Another correction will be needed.`)});
EX['11b']=()=>({q:L('Un punto nuovo ha queste distanze dai cinque dati etichettati più vicini: 0,8 (classe A), 1,1 (classe B), 1,3 (classe B), 1,9 (classe A), 2,4 (classe A). Quanti voti prende la classe A con k = 1, con k = 3 e con k = 5?','A new point has these distances from the five nearest labelled data points: 0.8 (class A), 1.1 (class B), 1.3 (class B), 1.9 (class A), 2.4 (class A). How many votes does class A get with k = 1, with k = 3 and with k = 5?'),
  f:[{l:'k = 1',a:1,t:.001},{l:'k = 3',a:1,t:.001},{l:'k = 5',a:3,t:.001}],
  h:L('Conta solo i k più vicini, in ordine di distanza.','Count only the k nearest, in order of distance.'),
  s:L('k = 1: il più vicino è A, 1 voto su 1, vince A. k = 3: A, B, B, quindi 1 voto su 3, vince B. k = 5: A, B, B, A, A, quindi 3 voti su 5, vince di nuovo A. La previsione dipende da k: per questo k si sceglie sul validation set.','k = 1: the nearest is A, 1 vote out of 1, A wins. k = 3: A, B, B, so 1 vote out of 3, B wins. k = 5: A, B, B, A, A, so 3 votes out of 5, A wins again. The prediction depends on k: this is why k is chosen on the validation set.')});
EX['12a']=()=>({q:L(R`Una rete ha due unità nascoste con attivazione ReLU, \(\max(0,z)\). Per l'input \(\Xv=(1;\,0{,}5)\) la prima unità ha pesi \((2;\,-2)\) e bias 0,5, la seconda pesi \((-1;\,1)\) e bias 0. L'uscita è \(1\cdot h_1+2\cdot h_2-0{,}5\). Calcola \(h_1\), \(h_2\) e l'uscita.`,R`A network has two hidden units with ReLU activation, \(\max(0,z)\). For the input \(\Xv=(1,\,0.5)\) the first unit has weights \((2,\,-2)\) and bias 0.5, the second has weights \((-1,\,1)\) and bias 0. The output is \(1\cdot h_1+2\cdot h_2-0.5\). Compute \(h_1\), \(h_2\) and the output.`),
  f:[{l:R`\(h_1\)`,a:1.5,t:.005},{l:R`\(h_2\)`,a:0,t:.005},{l:L('uscita','output'),a:1,t:.005}],
  h:L('Per ogni unità: somma pesata più bias, poi ReLU, che azzera i valori negativi.','For each unit: weighted sum plus bias, then ReLU, which zeroes negative values.'),
  s:L(R`Prima unità: \(2\cdot1-2\cdot0{,}5+0{,}5=1{,}5\), e la ReLU lo lascia com'è. Seconda: \(-1+0{,}5=-0{,}5\), che la ReLU porta a 0. Uscita: \(1{,}5+2\cdot0-0{,}5=1\).`,R`First unit: \(2\cdot1-2\cdot0.5+0.5=1.5\), and the ReLU leaves it as it is. Second: \(-1+0.5=-0.5\), which the ReLU brings to 0. Output: \(1.5+2\cdot0-0.5=1\).`)});
EX['12b']=()=>({q:L(R`Un peso \(\Ws=1\) arriva a un neurone sigmoide che in questo momento ha \(z=0\), dove la derivata della sigmoide vale 0,25. L'input su quel collegamento è 2 e la sensibilità del costo rispetto all'uscita del neurone è 0,4. Quanto vale la derivata del costo rispetto a \(\Ws\)? E il nuovo peso dopo un passo con \(\Et=0{,}5\)?`,R`A weight \(\Ws=1\) feeds a sigmoid neuron that currently has \(z=0\), where the derivative of the sigmoid is 0.25. The input on that connection is 2 and the sensitivity of the cost to the neuron's output is 0.4. What is the derivative of the cost with respect to \(\Ws\)? And the new weight after one step with \(\Et=0.5\)?`),
  f:[{l:L('derivata','derivative'),a:.2,t:.003},{l:L('nuovo peso','new weight'),a:.9,t:.003}],
  h:L('Regola della catena: tre sensibilità moltiplicate, dal costo all\'uscita, dall\'uscita a z, da z al peso.','Chain rule: three sensitivities multiplied, from the cost to the output, from the output to z, from z to the weight.'),
  s:L(R`\(0{,}4\cdot0{,}25\cdot2=0{,}2\). Passo: \(1-0{,}5\cdot0{,}2=0{,}9\).`,R`\(0.4\cdot0.25\cdot2=0.2\). Step: \(1-0.5\cdot0.2=0.9\).`)});
})();

/* ===== Sfide delle lezioni 13-18 ===== */
(function(){
'use strict';
const M=window.__ML,{FIG,K,S,H,C,nf,kn,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend}=M;
const {L,sfida,square,dist,blob,ok,ko}=window.__MLLAB;

/* ===== Lezione 13: centra le probabilità ===== */
FIG.lab_soft=function(st){
  const TG=[[.7,.2,.1],[.5,.25,.25],[.1,.3,.6],[.8,.1,.1],[.4,.4,.2]],NM=['A','B','C'];
  const win=sfida(st,'soft',L('regola i tre punteggi finché le probabilità coincidono con il bersaglio','tune the three scores until the probabilities match the target'));
  legend(st,[[C.yellow,L('probabilità della softmax','softmax probabilities'),'box'],[C.green,L('bersaglio','target')]]);
  let z=[0,0,0],ti=0,hit=false;
  const sl=NM.map((nm,i)=>slider(st,L('Punteggio ','Score ')+K('z_{'+nm+'}'),-3,3,.05,0,v=>nf(v,2),v=>{z[i]=v;draw()}));
  const W=560,Hh=250,svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,class:'plot',role:'img','aria-label':L('Probabilità delle tre classi e bersaglio','Probabilities of the three classes and target')},st);svg.style.maxWidth=W+'px';
  const res=out(st),row=H('div',{class:'row'},st);
  const shift=d=>{if(Math.max(...z)+d>3||Math.min(...z)+d<-3)return;z=z.map(v=>+(v+d).toFixed(2));sl.forEach((s,i)=>s.set(z[i]));draw(true)};
  btn(row,L('+0,5 a tutti','+0.5 to all'),()=>shift(.5));btn(row,L('−0,5 a tutti','−0.5 to all'),()=>shift(-.5));
  btn(row,L('Nuovo bersaglio','New target'),()=>{ti=(ti+1)%TG.length;hit=false;draw()});
  function draw(sh){svg.textContent='';const e=z.map(Math.exp),sm=e[0]+e[1]+e[2],pr=e.map(v=>v/sm),t=TG[ti],base=Hh-34,top=16,sc=(base-top);
    S('line',{x1:40,x2:W-20,y1:base,y2:base,stroke:'#555'},svg);
    NM.forEach((nm,i)=>{const x=110+i*150,h=pr[i]*sc,good=Math.abs(pr[i]-t[i])<=.015;
      S('rect',{x,y:base-h,width:90,height:h,fill:C.yellow,opacity:good?1:.75},svg);
      S('line',{x1:x-14,x2:x+104,y1:base-t[i]*sc,y2:base-t[i]*sc,stroke:C.green,'stroke-width':3},svg);
      S('text',{x:x+112,y:base-t[i]*sc+5,style:'fill:'+C.green},svg).textContent=nf(t[i]*100,0)+'%';
      S('text',{x:x+45,y:base-h-8,'text-anchor':'middle',style:'fill:#fff;font-size:17px'},svg).textContent=nf(pr[i]*100,1)+'%';
      S('text',{x:x+45,y:base+22,'text-anchor':'middle',class:'tag'},svg).textContent=L('classe ','class ')+nm});
    const all=pr.every((v,i)=>Math.abs(v-t[i])<=.015);
    res.innerHTML=(all?ok(L('Centrato.','On target.'))+' '+L(`Le differenze fra i tuoi punteggi sono ${K('z_A-z_C='+kn(z[0]-z[2],2))} e ${K('z_B-z_C='+kn(z[1]-z[2],2))}: sono i logaritmi dei rapporti fra le probabilità, ${K('\\log('+kn(t[0],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[0]/t[2]),2))} e ${K('\\log('+kn(t[1],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[1]/t[2]),2))}. Ora aggiungi 0,5 a tutti: le probabilità non si muovono, perché alla softmax importano solo le differenze.`,`The differences between your scores are ${K('z_A-z_C='+kn(z[0]-z[2],2))} and ${K('z_B-z_C='+kn(z[1]-z[2],2))}: they are the logarithms of the ratios between the probabilities, ${K('\\log('+kn(t[0],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[0]/t[2]),2))} and ${K('\\log('+kn(t[1],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[1]/t[2]),2))}. Now add 0.5 to all: the probabilities do not move, because the softmax only cares about differences.`)
      :sh?L('Tutti i punteggi sono cambiati della stessa quantità, e le probabilità sono rimaste identiche.','All the scores changed by the same amount, and the probabilities stayed identical.')
      :L(`Bersaglio: ${t.map((v,i)=>NM[i]+' '+nf(v*100,0)+'%').join(', ')}. Alzare un punteggio toglie probabilità a tutte le altre classi: la somma resta 1.`,`Target: ${t.map((v,i)=>NM[i]+' '+nf(v*100,0)+'%').join(', ')}. Raising one score takes probability away from all the other classes: the sum stays 1.`));
    if(all&&!hit){hit=true;win()}}
  draw();
};

/* ===== Lezione 14: a occhio, dov'è la direzione principale? ===== */
FIG.lab_pc=function(st){
  const NEED=3,win=sfida(st,'pc',L(`trova a occhio la direzione principale: almeno il 98% della varianza massima, ${NEED} volte`,`find the principal direction by eye: at least 98% of the maximum variance, ${NEED} times`));
  legend(st,[[C.blue,L('dati, a media zero','data, with zero mean'),'dot'],['#fff',L('la tua direzione','your direction')],[C.yellow,L('prima componente principale (dopo il controllo)','first principal component (after checking)')],[C.orange,L('proiezioni','projections'),'dot']]);
  const p=Plot(st,{W:600,H:454,m:[8,8,8,8],xr:[-4,4],yr:[-3,3],label:L('Una nuvola di punti e una direzione da ruotare','A cloud of points and a direction to rotate')});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g),hitr=S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'transparent',style:'cursor:grab'},p.top),res=out(st),row=H('div',{class:'row'},st);
  let seed=4,D,phi=0,shown=false,wins=0;
  const cb=btn(row,L('Controlla','Check'),check);btn(row,L('Nuova nuvola','New cloud'),make);
  drag(p,hitr,(x,y)=>{if(shown||Math.hypot(x,y)<.2)return;phi=Math.atan2(y,x);draw()});
  function make(){const r=rng(seed++*389+41),th=Math.PI*r(),s1=1.45+.35*r(),s2=s1*(.42+.2*r()),X=[];
    for(let i=0;i<70;i++){const a=s1*r.n(),b=s2*r.n();X.push([a*Math.cos(th)-b*Math.sin(th),a*Math.sin(th)+b*Math.cos(th)])}
    const mx=X.reduce((s,x)=>s+x[0],0)/70,my=X.reduce((s,x)=>s+x[1],0)/70;X.forEach(x=>{x[0]-=mx;x[1]-=my});
    let a=0,b=0,c=0;X.forEach(x=>{a+=x[0]*x[0]/70;b+=x[0]*x[1]/70;c+=x[1]*x[1]/70});
    const t=.5*Math.atan2(2*b,a-c),l1=(a+c)/2+Math.hypot((a-c)/2,b);D={X,a,b,c,t,l1};phi=t+1.1+.6*r();shown=false;cb.disabled=false;draw();
    res.innerHTML=L(`Trascina sul disegno per ruotare la retta bianca nella direzione in cui la nuvola è più allungata, poi controlla. Riuscite: ${wins} su ${NEED}.`,`Drag on the picture to rotate the white line to the direction in which the cloud is most stretched, then check. Done: ${wins} out of ${NEED}.`)}
  const ln=(a,o)=>S('line',Object.assign({x1:p.sx(-6*Math.cos(a)),y1:p.sy(-6*Math.sin(a)),x2:p.sx(6*Math.cos(a)),y2:p.sy(6*Math.sin(a))},o),g);
  function draw(){g.textContent='';const u=[Math.cos(phi),Math.sin(phi)];
    if(shown)ln(D.t,{stroke:C.yellow,'stroke-width':2.5,'stroke-dasharray':'7 5'});
    ln(phi,{stroke:'#fff','stroke-width':2.5});
    D.X.forEach(x=>{if(shown){const d=x[0]*u[0]+x[1]*u[1];S('line',{x1:p.sx(x[0]),y1:p.sy(x[1]),x2:p.sx(d*u[0]),y2:p.sy(d*u[1]),stroke:C.pink,opacity:.35},g);S('circle',{cx:p.sx(d*u[0]),cy:p.sy(d*u[1]),r:2.8,fill:C.orange},g)}
      S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4.2,fill:C.blue},g)});
    S('circle',{cx:p.sx(2.6*u[0]),cy:p.sy(2.6*u[1]),r:9,fill:'#fff',stroke:'#000'},g)}
  function check(){if(shown)return;shown=true;cb.disabled=true;const u=[Math.cos(phi),Math.sin(phi)],v=D.a*u[0]*u[0]+2*D.b*u[0]*u[1]+D.c*u[1]*u[1],q=v/D.l1,good=q>=.98;if(good)wins++;draw();
    let da=Math.abs(phi-D.t)%Math.PI;if(da>Math.PI/2)da=Math.PI-da;
    res.innerHTML=(good?ok(L('Presa.','Got it.')):ko(L('Non abbastanza.','Not enough.')))+' '+L(`La varianza delle proiezioni lungo la tua retta è ${nf(v,2)}; il massimo possibile, lungo la prima componente principale (gialla), è ${nf(D.l1,2)}. Ne hai catturato il <b>${nf(q*100,1)}%</b>, sbagliando l'angolo di ${nf(da*180/Math.PI,0)}°. Riuscite: ${Math.min(wins,NEED)} su ${NEED}.`,`The variance of the projections along your line is ${nf(v,2)}; the maximum possible, along the first principal component (yellow), is ${nf(D.l1,2)}. You captured <b>${nf(q*100,1)}%</b> of it, off by an angle of ${nf(da*180/Math.PI,0)}°. Done: ${Math.min(wins,NEED)} out of ${NEED}.`);
    if(good&&wins===NEED)win()}
  make();
};

/* ===== Lezione 15: metti tu i centroidi ===== */
FIG.lab_seed=function(st){
  const N=12,win=sfida(st,'seed',L('trova una partenza che arriva al raggruppamento migliore e una che resta bloccata in uno peggiore','find a start that reaches the best clustering and one that gets stuck in a worse one'));
  const CC=[C.blue,C.orange,C.green];
  legend(st,[['#9a9a9a',L('dati','data'),'dot'],['#fff',L('centroidi: tocca il disegno per metterne tre','centroids: tap the picture to place three')]]);
  const p=square(st,560,400,10,L('Cento punti in tre gruppi e tre centroidi da piazzare','A hundred points in three groups and three centroids to place')),r=rng(8),X=[];
  for(let i=0;i<28;i++)X.push([2.2+.55*r.n(),5+.5*r.n()]);for(let i=0;i<28;i++)X.push([2.4+.55*r.n(),2+.5*r.n()]);for(let i=0;i<44;i++)X.push([7.2+.95*r.n(),3.5+1.3*r.n()]);
  X.forEach(x=>{x[0]=clamp(x[0],.3,9.7);x[1]=clamp(x[1],.3,p.ym-.3)});
  const assign=Cs=>X.map(x=>{let b=0;for(let k=1;k<3;k++)if(dist(x,Cs[k])<dist(x,Cs[b]))b=k;return b});
  const move=(Cs,A)=>Cs.map((c,k)=>{const P=X.filter((x,i)=>A[i]===k);return P.length?[P.reduce((s,x)=>s+x[0],0)/P.length,P.reduce((s,x)=>s+x[1],0)/P.length]:c.slice()});
  const J=(Cs,A)=>X.reduce((s,x,i)=>{const d=dist(x,Cs[A[i]]);return s+d*d},0);
  function run(C0){const T=[{C:C0,A:null}];let Cs=C0;for(let i=0;i<N/2;i++){const A=assign(Cs);T.push({C:Cs,A});Cs=move(Cs,A);T.push({C:Cs,A})}return T}
  const bestT=run([[2.2,5],[2.4,2],[7.2,3.5]]),Jb=J(bestT[N].C,bestT[N].A);
  const g=S('g',null,p.g),hitr=S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'transparent',style:'cursor:crosshair'},p.top),res=out(st);
  let C0=[],T=null,got=[false,false];
  drag(p,hitr,()=>{},(x,y)=>{if(C0.length<3){C0.push([x,y]);if(C0.length===3)T=run(C0);pl.seek(0)}return false});
  function frame(pos){g.textContent='';const k=Math.floor(pos+1e-6),fr=pos-k;
    if(!T){X.forEach(x=>S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4,fill:'#9a9a9a'},g));C0.forEach((c,i)=>cross(c,CC[i]));
      res.innerHTML=L(`Tocca il disegno per mettere i centroidi di partenza: ne mancano ${3-C0.length}. `,`Tap the picture to place the starting centroids: ${3-C0.length} to go. `)+state();return}
    const s=T[Math.min(N,k)],nx=T[Math.min(N,k+1)];
    X.forEach((x,i)=>S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4,fill:s.A?CC[s.A[i]]:'#9a9a9a',opacity:.85},g));
    s.C.forEach((c,i)=>{const e=fr*fr*(3-2*fr);cross([c[0]+(nx.C[i][0]-c[0])*e,c[1]+(nx.C[i][1]-c[1])*e],CC[i])});
    if(k>=N){const j=J(s.C,s.A),good=j<=1.01*Jb,bad=j>=1.15*Jb;if(good)got[0]=true;if(bad)got[1]=true;
      res.innerHTML=L(`Fermo: distorsione finale ${K('J='+kn(j,1))}; la migliore possibile con tre centroidi è ${nf(Jb,1)}. `,`Stopped: final distortion ${K('J='+kn(j,1))}; the best possible with three centroids is ${nf(Jb,1)}. `)+
        (good?ok(L('È il raggruppamento migliore.','This is the best clustering.')):bad?ko(L('Bloccato in un minimo locale:','Stuck in a local minimum:'))+' '+L('i due passi non cambiano più nulla, ma la distorsione è più alta. Per questo k-means si rilancia da più partenze.','the two steps no longer change anything, but the distortion is higher. This is why k-means is restarted from several starts.'):L('Quasi lo stesso del migliore.','Almost the same as the best.'))+' '+state();
      if(got[0]&&got[1]&&!frame.done){frame.done=true;win()}}
    else res.innerHTML=(k===0?L('Partenza. Premi play: ','Start. Press play: '):'')+(k%2===0?L(`passo ${k/2+1}, assegnazione: ogni punto prende il colore del centroide più vicino.`,`step ${k/2+1}, assignment: each point takes the colour of the nearest centroid.`):L(`passo ${(k+1)/2}, aggiornamento: ogni centroide va nella media dei suoi punti. ${K('J='+kn(J(nx.C,nx.A),1))}.`,`step ${(k+1)/2}, update: each centroid moves to the mean of its points. ${K('J='+kn(J(nx.C,nx.A),1))}.`))}
  const state=()=>'<br><span class="dim">'+(got[0]?'✓':'·')+L(' partenza che arriva al migliore   ',' start that reaches the best   ')+(got[1]?'✓':'·')+L(' partenza che resta bloccata',' start that gets stuck')+'</span>';
  function cross(c,col){const x=p.sx(c[0]),y=p.sy(c[1]);S('path',{d:`M${x-9} ${y-9}L${x+9} ${y+9}M${x-9} ${y+9}L${x+9} ${y-9}`,stroke:'#000','stroke-width':7,'stroke-linecap':'round'},g);S('path',{d:`M${x-9} ${y-9}L${x+9} ${y+9}M${x-9} ${y+9}L${x+9} ${y-9}`,stroke:col,'stroke-width':3.5,'stroke-linecap':'round'},g)}
  const pl=player(st,N,1,frame);
  btn(st,L('Togli i centroidi e riprova','Remove the centroids and try again'),()=>{C0=[];T=null;pl.seek(0)});
};

/* ===== Lezione 16: disegna tu, e guarda che cosa ne esce ===== */
FIG.lab_draw=function(st){
  const KC=6,T1=.07,T2=.22,win=sfida(st,'draw',L('disegna qualcosa che l\'autoencoder ricostruisce bene, e qualcosa che non sa ricostruire','draw something the autoencoder reconstructs well, and something it cannot reconstruct'));
  const DG=['.###.|#...#|#..##|#.#.#|##..#|#...#|.###.','..#..|.##..|..#..|..#..|..#..|..#..|.###.','.###.|#...#|....#|...#.|..#..|.#...|#####','.###.|#...#|....#|..##.|....#|#...#|.###.','...#.|..##.|.#.#.|#..#.|#####|...#.|...#.','#####|#....|####.|....#|....#|#...#|.###.','..##.|.#...|#....|####.|#...#|#...#|.###.','#####|....#|...#.|..#..|.#...|.#...|.#...','.###.|#...#|#...#|.###.|#...#|#...#|.###.','.###.|#...#|#...#|.####|....#|...#.|.##..'].map(s=>s.replace(/\|/g,''));
  const P=DG.map(s=>[...s].map(c=>c==='#'?1:0)),r=rng(7),X=[];
  P.forEach(q=>{X.push(q);for(let v=0;v<6;v++){const a=q.slice();for(let f=0;f<2;f++){const i=Math.floor(r()*35);a[i]=1-a[i]}X.push(a)}});
  const n=X.length,mu=new Array(35).fill(0);X.forEach(x=>x.forEach((v,i)=>mu[i]+=v/n));const Z=X.map(x=>x.map((v,i)=>v-mu[i])),Cm=[];
  for(let i=0;i<35;i++){Cm.push(new Array(35).fill(0));for(let j=0;j<35;j++){let s=0;for(const z of Z)s+=z[i]*z[j];Cm[i][j]=s/n}}
  const U=[];for(let c=0;c<KC;c++){let v=mu.map((_,i)=>Math.sin(i*1.7+c)+.3);for(let it=0;it<300;it++){let w=Cm.map(row=>row.reduce((s,x,j)=>s+x*v[j],0));for(const u of U){const d=w.reduce((s,x,j)=>s+x*u[j],0);w=w.map((x,j)=>x-d*u[j])}const nr=Math.hypot(...w);v=w.map(x=>x/nr)}U.push(v)}
  let x=P[3].slice(),di=3;const got=[false,false];
  const wrap=H('div',null,st);wrap.style.cssText='display:flex;flex-wrap:wrap;gap:1.4rem;justify-content:center;align-items:flex-start;width:100%';
  const col=(t)=>{const d=H('div',null,wrap);d.style.cssText='display:flex;flex-direction:column;align-items:center;gap:.5rem';H('div',{class:'ctl-l'},d,t);return d};
  const ca=col(L('Il tuo disegno (tocca i quadretti)','Your drawing (tap the squares)')),cc=col(L('Il codice: 6 numeri','The code: 6 numbers')),cb=col(L('La ricostruzione','The reconstruction'));
  const grid=(host,clickable)=>{const gr=H('div',{class:'cellb'},host);gr.style.gridTemplateColumns='repeat(5,34px)';const cs=[];
    for(let i=0;i<35;i++){const c=H(clickable?'button':'div',clickable?{type:'button','aria-label':L('quadretto','square')+' '+(i+1)}:null,gr);c.style.cssText='width:34px;height:34px;padding:0;border-radius:4px;border:1px solid #333;background:#000';
      if(clickable)c.addEventListener('click',()=>{x[i]=1-x[i];draw()});cs.push(c)}return cs};
  const A=grid(ca,true),B=grid(cb,false);
  const sv=S('svg',{viewBox:'0 0 150 238',role:'img','aria-label':L('I sei numeri del codice','The six numbers of the code')},cc);sv.style.cssText='width:150px;height:238px';
  const res=out(st),row=H('div',{class:'row'},st);
  btn(row,L('Carica una cifra','Load a digit'),()=>{di=(di+1)%10;x=P[di].slice();draw()});btn(row,L('Cancella','Clear'),()=>{x=new Array(35).fill(0);draw()});
  function draw(){const z=x.map((v,i)=>v-mu[i]),o=mu.slice(),code=U.map(u=>z.reduce((s,v,j)=>s+v*u[j],0));U.forEach((u,c)=>{for(let j=0;j<35;j++)o[j]+=code[c]*u[j]});
    const err=x.reduce((s,v,i)=>s+(v-o[i])*(v-o[i]),0)/35;
    A.forEach((c,i)=>c.style.background=x[i]?'#fff':'#000');B.forEach((c,i)=>{const v=Math.round(255*clamp(o[i],0,1));c.style.background=`rgb(${v},${v},${v})`});
    sv.textContent='';code.forEach((v,c)=>{const y=14+c*38,w=clamp(Math.abs(v)*22,0,68);S('line',{x1:75,x2:75,y1:y-8,y2:y+22,stroke:'#555'},sv);
      S('rect',{x:v<0?75-w:75,y,width:w,height:14,fill:C.yellow},sv);S('text',{x:v<0?75+6:75-6,y:y+12,'text-anchor':v<0?'start':'end',style:'font-size:13px;fill:#ddd'},sv).textContent=nf(v,1)});
    const good=err<=T1,bad=err>=T2,ink=x.reduce((a,b)=>a+b,0);if(good&&ink>=5)got[0]=true;if(bad)got[1]=true;
    res.innerHTML=L(`Errore di ricostruzione (media degli scarti al quadrato sui 35 quadretti): <b>${nf(err,3)}</b>. `,`Reconstruction error (mean of the squared differences over the 35 squares): <b>${nf(err,3)}</b>. `)+
      (good?ok(L('Ricostruita bene:','Reconstructed well:'))+' '+L('assomiglia alle cifre viste in allenamento, e sei numeri bastano a descriverla.','it looks like the digits seen in training, and six numbers are enough to describe it.')
       :bad?ko(L('Non la sa ricostruire:','It cannot reconstruct it:'))+' '+L('non ha mai visto niente di simile, e la riporta verso un miscuglio di cifre. Un errore così alto è il segnale che si usa per scovare le anomalie.','it has never seen anything like it, and pulls it back towards a blend of digits. Such a high error is the signal used to spot anomalies.')
       :L(`Via di mezzo: sotto ${nf(T1,2)} è ricostruita bene, sopra ${nf(T2,2)} non ci riesce.`,`In between: below ${nf(T1,2)} it is reconstructed well, above ${nf(T2,2)} it fails.`))+
      '<br><span class="dim">'+(got[0]?'✓':'·')+L(' un disegno ricostruito bene   ',' a drawing reconstructed well   ')+(got[1]?'✓':'·')+L(' un disegno che non sa ricostruire',' a drawing it cannot reconstruct')+'</span>';
    if(got[0]&&got[1]&&!draw.done){draw.done=true;win()}}
  draw();
};

/* ===== Lezione 17: tu contro un algoritmo ===== */
FIG.lab_duel=function(st){
  const T=40,AN=['A','B','C'],AC=[C.blue,C.pink,C.teal],win=sfida(st,'duel',L(`in ${T} tiri vinci almeno quanto l'algoritmo che hai sfidato`,`in ${T} pulls win at least as much as the algorithm you challenged`));
  const ON=[L('Explore-then-commit, 4 prove a macchina','Explore-then-commit, 4 trials per machine'),L('ε-greedy, ε = 0,15','ε-greedy, ε = 0.15'),'UCB'];
  H('div',{class:'ctl-l'},st,L('Avversario','Opponent'));let opp=0,seed=2,G;
  buttons(st,ON,0,i=>{opp=i;start()});
  const cards=H('div',null,st);cards.style.cssText='display:flex;flex-wrap:wrap;gap:.7rem;justify-content:center;width:100%';
  const res=out(st);res.style.minHeight='5em';btn(st,L('Rivincita con macchine nuove','Rematch with new machines'),()=>{seed++;start()});
  function start(){const r=rng(seed*91+7),Pm=[.3,.5,.7];for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));[Pm[i],Pm[j]]=[Pm[j],Pm[i]]}
    const R=Pm.map(q=>{const a=[];for(let j=0;j<T;j++)a.push(r()<q?1:0);return a});
    G={P:Pm,R,r,me:{n:[0,0,0],w:[0,0,0],h:[[],[],[]]},op:{n:[0,0,0],w:[0,0,0]},t:0};draw()}
  function pick(){const o=G.op,t=G.t,mean=a=>o.n[a]?o.w[a]/o.n[a]:0,arg=f=>{let b=0;for(let a=1;a<3;a++)if(f(a)>f(b))b=a;return b};
    if(opp===0)return t<12?t%3:arg(mean);
    if(t<3)return t;
    if(opp===1)return G.r()<.15?Math.floor(G.r()*3):arg(mean);
    return arg(a=>mean(a)+Math.sqrt(2*Math.log(T)/o.n[a]))}
  function pull(a){const m=G.me,o=G.op,w=G.R[a][m.n[a]];m.n[a]++;m.w[a]+=w;m.h[a].push(w);const b=pick(),v=G.R[b][o.n[b]];o.n[b]++;o.w[b]+=v;G.t++;draw()}
  function draw(){cards.textContent='';const end=G.t>=T,m=G.me,o=G.op,best=Math.max(...G.P);
    AN.forEach((nm,a)=>{const c=H('div',null,cards);c.style.cssText='flex:1 1 150px;max-width:200px;border:1px solid #444;border-radius:10px;padding:.6rem;text-align:center;font-family:Figtree,sans-serif;color:#ddd;font-size:.92rem;line-height:1.5';
      H('div',null,c,`<b style="color:${AC[a]};font-size:1.05rem">${L('Macchina','Machine')} ${nm}</b>`);
      const b=H('button',{type:'button'},c,L('Tira la leva','Pull the lever'));b.style.margin='.45rem 0';b.disabled=end;b.addEventListener('click',()=>pull(a));
      const d=H('div',null,c);d.style.cssText='display:flex;flex-wrap:wrap;gap:3px;justify-content:center;min-height:30px;margin:.2rem 0';
      m.h[a].forEach(v=>{const i=H('i',null,d);i.style.cssText=`width:10px;height:10px;border-radius:50%;background:${v?C.green:'#555'}`});
      H('div',null,c,(m.n[a]?L(`tu: ${m.w[a]} su ${m.n[a]}`,`you: ${m.w[a]} out of ${m.n[a]}`):L('tu: mai provata','you: never tried'))+'<br>'+L(`avversario: ${o.n[a]} tiri`,`opponent: ${o.n[a]} pulls`));
      if(end)H('div',null,c,L('probabilità vera ','true probability ')+`<b style="color:${C.yellow}">${nf(G.P[a],1)}</b>`)});
    const sm=m.w[0]+m.w[1]+m.w[2],so=o.w[0]+o.w[1]+o.w[2],reg=q=>q.n.reduce((s,k,a)=>s+k*(best-G.P[a]),0);
    res.innerHTML=end?(sm>=so?ok(L(`Hai vinto ${sm} volte, l'avversario ${so}.`,`You won ${sm} times, the opponent ${so}.`)):ko(L(`Hai vinto ${sm} volte, l'avversario ${so}.`,`You won ${sm} times, the opponent ${so}.`)))+' '+L(`Il regret, cioè quanto si è perso in media rispetto a giocare sempre la macchina migliore, è ${nf(reg(m),1)} per te e ${nf(reg(o),1)} per lui. `,`The regret, that is how much was lost on average compared with always playing the best machine, is ${nf(reg(m),1)} for you and ${nf(reg(o),1)} for it. `)+
        [L('Explore-then-commit dopo 12 tiri non cambia più idea: se le prove lo hanno ingannato, sbaglia fino alla fine.','After 12 pulls explore-then-commit never changes its mind: if the trials fooled it, it stays wrong to the end.'),L('ε-greedy continua a sprecare un tiro ogni sette circa, anche quando ha già capito.','ε-greedy keeps wasting about one pull in seven, even once it has worked things out.'),L('Con soli 40 tiri il margine di incertezza di UCB resta largo e lo fa esplorare quasi sempre: la sua forza si vede su orizzonti lunghi.','With only 40 pulls the uncertainty margin of UCB stays wide and keeps it exploring almost all the time: its strength shows on long horizons.')][opp]
      :L(`Tiri rimasti: ${T-G.t}. Tu <b>${sm}</b>, avversario <b>${so}</b>. A ogni tuo tiro tira anche lui; l'esito dell'ennesimo tiro di una macchina è lo stesso per entrambi.`,`Pulls left: ${T-G.t}. You <b>${sm}</b>, opponent <b>${so}</b>. Each time you pull, it pulls too; the outcome of the n-th pull of a machine is the same for both.`);
    if(end&&sm>=so)win()}
  start();
};

/* ===== Lezione 18: insegna la strada all'agente ===== */
FIG.lab_agent=function(st){
  const eta=.5,gam=.9,NC=3,NR=3,CS=104,win=sfida(st,'agent',L('fai abbastanza episodi perché l\'agente, da solo, arrivi al premio','play enough episodes for the agent to reach the prize on its own'));
  legend(st,[[C.yellow,L('agente','agent'),'dot'],[C.green,L('valori Q positivi','positive Q values'),'box'],[C.red,L('valori Q negativi','negative Q values'),'box']]);
  const start=[0,2],goal=[2,0],pit=[2,1],DX=[0,1,0,-1],DY=[-1,0,1,0],AR=['↑','→','↓','←'];
  const W=NC*CS+16,Hh=NR*CS+16,svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,class:'plot',role:'img','aria-label':L('Griglia tre per tre con i valori Q di ogni mossa','Three by three grid with the Q values of each move')},st);svg.style.maxWidth=W+'px';
  const pad=H('div',null,st);pad.style.cssText='display:grid;grid-template-columns:repeat(3,3.2rem);gap:.35rem;justify-content:center';
  const res=out(st),row=H('div',{class:'row'},st);let Q,s,ep,busy=false,done=false;
  const mb=[];[[1,0],[2,1],[1,2],[0,1]].forEach((g,a)=>{const b=H('button',{type:'button','aria-label':L('muovi ','move ')+AR[a]},pad,AR[a]);b.style.cssText=`grid-column:${g[0]+1};grid-row:${g[1]+1};font-size:1.3rem;padding:.4rem 0`;b.addEventListener('click',()=>step(a));mb.push(b)});
  const gb=btn(row,L('Fai provare a lui','Let it try on its own'),greedy);btn(row,L('Azzera tutto','Reset everything'),init);
  const id=c=>c[1]*NC+c[0],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  function init(){Q=[];for(let i=0;i<NC*NR;i++)Q.push([0,0,0,0]);s=start.slice();ep=0;busy=false;draw();
    res.innerHTML=L(`Muovi l'agente con le frecce. A ogni mossa la regola della lezione aggiorna il valore di quella mossa, con ${K('\\Et='+kn(eta,1))} e ${K('\\Gk='+kn(gam,1))}. Il premio vale +10, la trappola −10.`,`Move the agent with the arrows. At each move the rule of the lesson updates the value of that move, with ${K('\\Et='+kn(eta,1))} and ${K('\\Gk='+kn(gam,1))}. The prize is worth +10, the trap −10.`)}
  function draw(){svg.textContent='';
    for(let y=0;y<NR;y++)for(let x=0;x<NC;x++){const X0=8+x*CS,Y0=8+y*CS,cx=X0+CS/2,cy=Y0+CS/2,c=[x,y];
      if(eq(c,goal)||eq(c,pit)){const g=eq(c,goal);S('rect',{x:X0,y:Y0,width:CS,height:CS,fill:g?C.green:C.red,opacity:.3,stroke:'#555'},svg);S('text',{x:cx,y:cy+7,'text-anchor':'middle',style:'font-size:22px;fill:#fff'},svg).textContent=g?'+10':'−10';
        S('text',{x:cx,y:cy+28,'text-anchor':'middle',style:'font-size:13px'},svg).textContent=g?L('premio','prize'):L('trappola','trap');continue}
      const q=Q[id(c)],tri=[`M${X0} ${Y0}L${X0+CS} ${Y0}L${cx} ${cy}z`,`M${X0+CS} ${Y0}L${X0+CS} ${Y0+CS}L${cx} ${cy}z`,`M${X0} ${Y0+CS}L${X0+CS} ${Y0+CS}L${cx} ${cy}z`,`M${X0} ${Y0}L${X0} ${Y0+CS}L${cx} ${cy}z`],tp=[[cx,Y0+22],[X0+CS-22,cy+5],[cx,Y0+CS-12],[X0+22,cy+5]];
      q.forEach((v,a)=>{S('path',{d:tri[a],fill:v>0?C.green:v<0?C.red:'#161616',opacity:v?clamp(.18+Math.abs(v)/11,0,.95):1,stroke:'#333'},svg);
        if(Math.abs(v)>=.005)S('text',{x:tp[a][0],y:tp[a][1],'text-anchor':'middle',style:'font-size:13.5px;fill:#fff'},svg).textContent=nf(v,1)});
      if(eq(c,start))S('text',{x:X0+8,y:Y0+CS/2+34,style:'font-size:12px'},svg).textContent=L('partenza','start')}
    S('circle',{cx:8+s[0]*CS+CS/2,cy:8+s[1]*CS+CS/2,r:15,fill:C.yellow,stroke:'#000','stroke-width':2},svg);
    mb.forEach(b=>b.disabled=busy);gb.disabled=busy}
  const term=c=>eq(c,goal)||eq(c,pit);
  function step(a){if(busy)return;let n=[s[0]+DX[a],s[1]+DY[a]];if(n[0]<0||n[0]>=NC||n[1]<0||n[1]>=NR)n=s.slice();
    const rw=eq(n,goal)?10:eq(n,pit)?-10:0,mx=term(n)?0:Math.max(...Q[id(n)]),old=Q[id(s)][a],nw=(1-eta)*old+eta*(rw+gam*mx);Q[id(s)][a]=nw;
    let msg=L(`Mossa ${AR[a]}, ricompensa ${rw}. Il suo valore passa da ${nf(old,2)} a <b>${nf(nw,2)}</b> = ${K('(1-'+kn(eta,1)+')\\cdot'+kn(old,2)+'+'+kn(eta,1)+'\\cdot('+rw+'+'+kn(gam,1)+'\\cdot'+kn(mx,2)+')')}. `,`Move ${AR[a]}, reward ${rw}. Its value goes from ${nf(old,2)} to <b>${nf(nw,2)}</b> = ${K('(1-'+kn(eta,1)+')\\cdot'+kn(old,2)+'+'+kn(eta,1)+'\\cdot('+rw+'+'+kn(gam,1)+'\\cdot'+kn(mx,2)+')')}. `);
    s=n;if(term(n)){ep++;s=start.slice();msg+=L(`Episodio ${ep} finito, si riparte. `,`Episode ${ep} over, back to the start. `)+(ep===1&&rw>0?L('Nota: solo l\'ultima mossa ha preso valore. A ogni nuovo episodio il valore arretra di una casella lungo la strada.','Note: only the last move gained value. With each new episode the value moves back one cell along the path.'):'')}
    draw();res.innerHTML=msg}
  function greedy(){if(busy)return;busy=true;s=start.slice();draw();let k=0;
    (function go(){const q=Q[id(s)],m=Math.max(...q);
      if(m<=0){busy=false;draw();res.innerHTML=ko(L('Si ferma qui.','It stops here.'))+' '+L('In questa casella nessuna mossa ha ancora un valore positivo: l\'agente non sa dove andare. Riportalo tu al premio qualche altra volta: il valore deve arretrare fino alla partenza.','In this cell no move has a positive value yet: the agent does not know where to go. Take it to the prize yourself a few more times: the value has to travel back to the start.');s=start.slice();setTimeout(draw,900);return}
      const a=q.indexOf(m);s=[s[0]+DX[a],s[1]+DY[a]];k++;draw();
      if(eq(s,goal)){busy=false;res.innerHTML=ok(L(`Arrivato da solo in ${k} mosse.`,`It got there on its own in ${k} moves.`))+' '+L('Ha seguito in ogni casella la mossa con il Q più alto. Nessuno gli ha detto le regole: i valori sono nati dalle ricompense e sono arretrati di una casella per episodio.','In each cell it followed the move with the highest Q. Nobody told it the rules: the values came from the rewards and moved back one cell per episode.');s=start.slice();setTimeout(draw,1200);if(!done){done=true;win()}return}
      if(eq(s,pit)||k>=12){busy=false;res.innerHTML=ko(L('Non ce l\'ha fatta.','It did not make it.'));s=start.slice();setTimeout(draw,900);return}
      setTimeout(go,520)})()}
  init();
};
})();

/* ===== Esercizi «Calcola tu», lezioni 13-18 ===== */
(function(){
const {L}=window.__MLLAB,e2=Math.exp(2),e1=Math.E,sm=e2+e1+1;
EX['13a']=()=>({q:L(R`Una rete dà alle tre classi i punteggi \(z=(2;\,1;\,0)\). Quali probabilità produce la softmax?`,R`A network gives the three classes the scores \(z=(2,\,1,\,0)\). What probabilities does the softmax produce?`),
  f:[{l:L('classe 1','class 1'),a:e2/sm,t:.006},{l:L('classe 2','class 2'),a:e1/sm,t:.006},{l:L('classe 3','class 3'),a:1/sm,t:.006}],
  h:L(R`Calcola \(e^{2}\), \(e^{1}\), \(e^{0}\) e dividi ciascuno per la loro somma.`,R`Compute \(e^{2}\), \(e^{1}\), \(e^{0}\) and divide each by their sum.`),
  s:L(R`\(e^2\approx7{,}389\), \(e^1\approx2{,}718\), \(e^0=1\); somma 11,107. Probabilità: 0,665, 0,245 e 0,090. Un punto di vantaggio nel punteggio vale un fattore \(e\approx2{,}72\) nella probabilità.`,R`\(e^2\approx7.389\), \(e^1\approx2.718\), \(e^0=1\); sum 11.107. Probabilities: 0.665, 0.245 and 0.090. One point of advantage in the score is worth a factor \(e\approx2.72\) in the probability.`)});
EX['13b']=()=>({q:L(R`Con le probabilità dell'esercizio precedente, \((0{,}665;\,0{,}245;\,0{,}090)\), la classe vera è la seconda. Quanto vale la cross-entropy, con il logaritmo naturale? E la derivata della loss rispetto al secondo punteggio \(z_2\)?`,R`With the probabilities from the previous exercise, \((0.665,\,0.245,\,0.090)\), the true class is the second. What is the cross-entropy, with the natural logarithm? And the derivative of the loss with respect to the second score \(z_2\)?`),
  f:[{l:'cross-entropy',a:-Math.log(e1/sm),t:.01},{l:L(R`derivata rispetto a \(z_2\)`,R`derivative with respect to \(z_2\)`),a:e1/sm-1,t:.006}],
  h:L(R`La loss è \(-\log p_t\), con \(t\) la classe vera. La derivata rispetto ai punteggi è \(p-\Yy\).`,R`The loss is \(-\log p_t\), with \(t\) the true class. The derivative with respect to the scores is \(p-\Yy\).`),
  s:L(R`\(-\log 0{,}245\approx1{,}41\). Derivata rispetto a \(z_2\): \(p_2-1=0{,}245-1=-0{,}755\). È negativa: la discesa del gradiente alzerà \(z_2\). Per le altre due classi la derivata è \(p_k-0\), positiva: i loro punteggi scenderanno.`,R`\(-\log 0.245\approx1.41\). Derivative with respect to \(z_2\): \(p_2-1=0.245-1=-0.755\). It is negative: gradient descent will raise \(z_2\). For the other two classes the derivative is \(p_k-0\), positive: their scores will go down.`)});
EX['14a']=()=>({q:L('La matrice di covarianza di un dataset con quattro variabili ha autovalori 5, 3, 1,5 e 0,5. Che quota della varianza totale conserva la prima componente principale? E le prime due insieme?','The covariance matrix of a dataset with four variables has eigenvalues 5, 3, 1.5 and 0.5. What share of the total variance does the first principal component keep? And the first two together?'),
  f:[{l:L('prima componente (%)','first component (%)'),a:50,t:.06},{l:L('prime due (%)','first two (%)'),a:80,t:.06}],
  h:L('Ogni autovalore è la varianza lungo la sua direzione; la varianza totale è la loro somma.','Each eigenvalue is the variance along its direction; the total variance is their sum.'),
  s:L('Somma degli autovalori: 10. Prima componente: 5/10 = 50%. Prime due: (5 + 3)/10 = 80%. Passando da quattro numeri a due si perde il 20% della varianza.','Sum of the eigenvalues: 10. First component: 5/10 = 50%. First two: (5 + 3)/10 = 80%. Going from four numbers to two loses 20% of the variance.')});
EX['14b']=()=>({q:L(R`Un dato a media zero è \(\Xv=(3;\,1)\) e la direzione scelta è \(\mathbf b=(0{,}8;\,0{,}6)\), di lunghezza 1. Quanto vale il codice \(\mathbf b^\top\Xv\)? E il quadrato della distanza fra il dato e la sua ricostruzione?`,R`A zero-mean data point is \(\Xv=(3,\,1)\) and the chosen direction is \(\mathbf b=(0.8,\,0.6)\), of length 1. What is the code \(\mathbf b^\top\Xv\)? And the squared distance between the data point and its reconstruction?`),
  f:[{l:L('codice','code'),a:3,t:.005},{l:L('scarto al quadrato','squared difference'),a:1,t:.005}],
  h:L(R`La ricostruzione è il codice per \(\mathbf b\).`,R`The reconstruction is the code times \(\mathbf b\).`),
  s:L(R`Codice: \(0{,}8\cdot3+0{,}6\cdot1=3\). Ricostruzione: \(3\cdot(0{,}8;\,0{,}6)=(2{,}4;\,1{,}8)\). Scarto: \((0{,}6;\,-0{,}8)\), di lunghezza al quadrato \(0{,}36+0{,}64=1\). Controllo: \(\lVert\Xv\rVert^2=10=3^2+1\), codice al quadrato più scarto al quadrato.`,R`Code: \(0.8\cdot3+0.6\cdot1=3\). Reconstruction: \(3\cdot(0.8,\,0.6)=(2.4,\,1.8)\). Difference: \((0.6,\,-0.8)\), with squared length \(0.36+0.64=1\). Check: \(\lVert\Xv\rVert^2=10=3^2+1\), squared code plus squared difference.`)});
EX['15a']=()=>({q:L('Fra i punti (1; 2) e (4; 6), quanto valgono la distanza euclidea (p = 2), quella di Manhattan (p = 1) e quella con p = ∞, che guarda solo la differenza più grande?','Between the points (1, 2) and (4, 6), what are the Euclidean distance (p = 2), the Manhattan distance (p = 1) and the one with p = ∞, which looks only at the largest difference?'),
  f:[{l:L('euclidea','Euclidean'),a:5,t:.005},{l:'Manhattan',a:7,t:.005},{l:'p = ∞',a:4,t:.005}],
  h:L('Le differenze sulle due coordinate sono 3 e 4.','The differences on the two coordinates are 3 and 4.'),
  s:L(R`Euclidea: \(\sqrt{3^2+4^2}=5\). Manhattan: \(3+4=7\). Con \(p=\infty\): \(\max(3,4)=4\). Al crescere di \(p\) la distanza scende e pesa sempre di più la differenza maggiore.`,R`Euclidean: \(\sqrt{3^2+4^2}=5\). Manhattan: \(3+4=7\). With \(p=\infty\): \(\max(3,4)=4\). As \(p\) grows the distance goes down and the largest difference weighs more and more.`)});
EX['15b']=()=>({q:L('Cinque punti su una retta: 1, 2, 3, 8, 9. I due centroidi partono da 2 e da 5. Fai un giro di k-means, assegnazione e poi aggiornamento: dove finiscono i due centroidi? E quanto vale la distorsione, cioè la somma delle distanze al quadrato dai nuovi centroidi?','Five points on a line: 1, 2, 3, 8, 9. The two centroids start at 2 and at 5. Do one round of k-means, assignment and then update: where do the two centroids end up? And what is the distortion, that is, the sum of squared distances from the new centroids?'),
  f:[{l:L('primo centroide','first centroid'),a:2,t:.005},{l:L('secondo centroide','second centroid'),a:8.5,t:.005},{l:L('distorsione','distortion'),a:2.5,t:.01}],
  h:L('Ogni punto va al centroide più vicino; poi ogni centroide va nella media dei suoi punti.','Each point goes to the nearest centroid; then each centroid moves to the mean of its points.'),
  s:L('Assegnazione: 1, 2 e 3 sono più vicini a 2; 8 e 9 sono più vicini a 5. Aggiornamento: media di 1, 2, 3 = 2; media di 8, 9 = 8,5. Distorsione: 1 + 0 + 1 + 0,25 + 0,25 = 2,5. Un altro giro non cambierebbe nulla: l\'algoritmo si è fermato.','Assignment: 1, 2 and 3 are closer to 2; 8 and 9 are closer to 5. Update: mean of 1, 2, 3 = 2; mean of 8, 9 = 8.5. Distortion: 1 + 0 + 1 + 0.25 + 0.25 = 2.5. Another round would change nothing: the algorithm has stopped.')});
EX['16a']=()=>({q:L('Un autoencoder riceve il dato (1; 0; 1; 1) e restituisce (0,9; 0,2; 0,7; 1,0). Quanto vale l\'errore di ricostruzione, come media degli scarti al quadrato? E se un\'immagine da 28 × 28 pixel viene riassunta in un codice di 32 numeri, di quante volte si riduce?','An autoencoder receives the data point (1, 0, 1, 1) and returns (0.9, 0.2, 0.7, 1.0). What is the reconstruction error, as the mean of the squared differences? And if a 28 × 28 pixel image is summarized in a code of 32 numbers, by what factor does it shrink?'),
  f:[{l:L('errore di ricostruzione','reconstruction error'),a:.035,t:.0006},{l:L('fattore di riduzione','reduction factor'),a:24.5,t:.06}],
  h:L('Scarti: 0,1, −0,2, 0,3, 0. Un\'immagine 28 × 28 ha 784 numeri.','Differences: 0.1, −0.2, 0.3, 0. A 28 × 28 image has 784 numbers.'),
  s:L('Quadrati: 0,01, 0,04, 0,09, 0; media 0,14/4 = 0,035. Riduzione: 784/32 = 24,5 volte.','Squares: 0.01, 0.04, 0.09, 0; mean 0.14/4 = 0.035. Reduction: 784/32 = 24.5 times.')});
EX['16b']=()=>({q:L(R`In un VAE l'encoder restituisce per una dimensione del codice \(\mu=1{,}5\) e \(\sigma=0{,}5\), e il rumore estratto è \(\Eps=-0{,}8\). Quanto vale il codice \(z\) dato dal reparameterization trick? E il termine KL di quella dimensione, \(\tfrac12(\mu^2+\sigma^2-1-\log\sigma^2)\), con il logaritmo naturale?`,R`In a VAE the encoder returns, for one dimension of the code, \(\mu=1.5\) and \(\sigma=0.5\), and the noise drawn is \(\Eps=-0.8\). What is the code \(z\) given by the reparameterization trick? And the KL term of that dimension, \(\tfrac12(\mu^2+\sigma^2-1-\log\sigma^2)\), with the natural logarithm?`),
  f:[{l:R`\(z\)`,a:1.1,t:.005},{l:L('termine KL','KL term'),a:.5*(2.25+.25-1-Math.log(.25)),t:.006}],
  h:L(R`\(z=\mu+\sigma\cdot\Eps\). Per il KL: \(\log 0{,}25\approx-1{,}386\).`,R`\(z=\mu+\sigma\cdot\Eps\). For the KL: \(\log 0.25\approx-1.386\).`),
  s:L(R`\(z=1{,}5+0{,}5\cdot(-0{,}8)=1{,}1\). KL: \(\tfrac12(2{,}25+0{,}25-1+1{,}386)=\tfrac12\cdot2{,}886\approx1{,}443\). Il termine è zero solo con \(\mu=0\) e \(\sigma=1\): spinge ogni codice verso la normale standard.`,R`\(z=1.5+0.5\cdot(-0.8)=1.1\). KL: \(\tfrac12(2.25+0.25-1+1.386)=\tfrac12\cdot2.886\approx1.443\). The term is zero only with \(\mu=0\) and \(\sigma=1\): it pushes every code towards the standard normal.`)});
EX['17a']=()=>({q:L('Tre macchine hanno probabilità di vincita 0,3, 0,5 e 0,7. In 100 tiri una strategia ha giocato 10 volte la prima, 20 la seconda e 70 la terza. Quanto vale il suo regret?','Three machines have winning probabilities 0.3, 0.5 and 0.7. In 100 pulls a strategy played the first 10 times, the second 20 and the third 70. What is its regret?'),
  f:[{l:'regret',a:8,t:.02}],
  h:L('Per ogni macchina: distanza dalla migliore per il numero di tiri. Poi somma.','For each machine: gap from the best times the number of pulls. Then add up.'),
  s:L('I gap sono 0,4, 0,2 e 0. Regret: 10 · 0,4 + 20 · 0,2 + 70 · 0 = 4 + 4 + 0 = 8. Giocando sempre la terza si sarebbero vinte in media 70 partite; così 62.','The gaps are 0.4, 0.2 and 0. Regret: 10 · 0.4 + 20 · 0.2 + 70 · 0 = 4 + 4 + 0 = 8. Always playing the third would have won 70 games on average; this way 62.')});
EX['17b']=()=>({q:L(R`Orizzonte \(T=100\). La macchina A è stata giocata 20 volte con media osservata 0,6; la macchina B solo 5 volte, con media 0,4. Calcola l'indice UCB di ciascuna, \(\hat\mu+\sqrt{2\log T/N}\), con il logaritmo naturale. Quale gioca UCB?`,R`Horizon \(T=100\). Machine A has been played 20 times with observed mean 0.6; machine B only 5 times, with mean 0.4. Compute the UCB index of each, \(\hat\mu+\sqrt{2\log T/N}\), with the natural logarithm. Which one does UCB play?`),
  f:[{l:L('indice di A','index of A'),a:.6+Math.sqrt(2*Math.log(100)/20),t:.01},{l:L('indice di B','index of B'),a:.4+Math.sqrt(2*Math.log(100)/5),t:.01}],
  h:L(R`\(2\log 100\approx9{,}21\).`,R`\(2\log 100\approx9.21\).`),
  s:L(R`A: \(0{,}6+\sqrt{9{,}21/20}=0{,}6+0{,}68=1{,}28\). B: \(0{,}4+\sqrt{9{,}21/5}=0{,}4+1{,}36=1{,}76\). UCB gioca B: ha la media più bassa, ma è stata provata così poco che potrebbe ancora rivelarsi la migliore.`,R`A: \(0.6+\sqrt{9.21/20}=0.6+0.68=1.28\). B: \(0.4+\sqrt{9.21/5}=0.4+1.36=1.76\). UCB plays B: it has the lower mean, but it has been tried so little that it could still turn out to be the best.`)});
EX['18a']=()=>({q:L(R`Un episodio dà le ricompense 1, 0, 0, 10, una per passo. Con fattore di sconto \(\Gk=0{,}9\), quanto vale il ritorno scontato \(G\)?`,R`An episode gives the rewards 1, 0, 0, 10, one per step. With discount factor \(\Gk=0.9\), what is the discounted return \(G\)?`),
  f:[{l:R`\(G\)`,a:8.29,t:.01}],
  h:L(R`\(G=r_0+\Gk\,r_1+\Gk^2r_2+\Gk^3r_3\).`,R`\(G=r_0+\Gk\,r_1+\Gk^2r_2+\Gk^3r_3\).`),
  s:L(R`\(1+0+0+0{,}9^3\cdot10=1+7{,}29=8{,}29\). Il 10 arriva tre passi dopo e vale il 72,9% di quanto varrebbe subito.`,R`\(1+0+0+0.9^3\cdot10=1+7.29=8.29\). The 10 arrives three steps later and is worth 72.9% of what it would be worth right away.`)});
EX['18b']=()=>({q:L(R`Q-learning con \(\Et=0{,}5\) e \(\Gk=0{,}9\). Ora \(Q(s,a)=2\). L'agente fa la mossa \(a\), riceve \(r=1\) e arriva in uno stato dove il valore Q più alto è 5. Quanto vale il bersaglio \(r+\Gk\max_{a'}Q(s',a')\)? E il nuovo \(Q(s,a)\)?`,R`Q-learning with \(\Et=0.5\) and \(\Gk=0.9\). Now \(Q(s,a)=2\). The agent makes the move \(a\), receives \(r=1\) and lands in a state where the highest Q value is 5. What is the target \(r+\Gk\max_{a'}Q(s',a')\)? And the new \(Q(s,a)\)?`),
  f:[{l:L('bersaglio','target'),a:5.5,t:.01},{l:L(R`nuovo \(Q(s,a)\)`,R`new \(Q(s,a)\)`),a:3.75,t:.01}],
  h:L(R`Il nuovo valore è \((1-\Et)\) per il vecchio più \(\Et\) per il bersaglio.`,R`The new value is \((1-\Et)\) times the old one plus \(\Et\) times the target.`),
  s:L(R`Bersaglio: \(1+0{,}9\cdot5=5{,}5\). Nuovo valore: \(0{,}5\cdot2+0{,}5\cdot5{,}5=3{,}75\). Con \(\Et=0{,}5\) il valore fa metà della strada verso il bersaglio.`,R`Target: \(1+0.9\cdot5=5.5\). New value: \(0.5\cdot2+0.5\cdot5.5=3.75\). With \(\Et=0.5\) the value goes halfway towards the target.`)});
})();
