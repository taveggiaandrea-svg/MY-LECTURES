/* Lezione 17: regressione logistica (D. Tonini). Colori: probabilità TEAL, odds YEL, coefficienti ORG, risposta 1 PINK, risposta 0 grigio */
Object.assign(MAC,{'\\pp':col(TEAL,'\\pi'),'\\OO':col(YEL,'O'),'\\bz':col(ORG,'\\beta_0'),'\\bo':col(ORG,'\\beta_1')});
const Y1C=PINK,Y0C='#9a9a9a',LOG17=[-0.8005,0.9865,0.935,-0.0011];
const p17=(g,a,age)=>sigm(LOG17[0]+LOG17[1]*g+LOG17[2]*a+LOG17[3]*age);
/* assi semplici per i grafici della lezione */
function ax17(L,R,T,B,xt,yt,X,Y,xl,yl){let s='';
  yt.forEach(v=>s+=line(L,Y(v),R,Y(v),'#1d1d1d',1)+tx(L-8,Y(v)+4,fi(v,2),{s:12,f:GRAY,a:'end'}));
  xt.forEach(v=>s+=tx(X(v),B+18,fi(v,1),{s:12,f:GRAY}));
  s+=line(L,B,R,B,'#777',1.2)+line(L,T,L,B,'#777',1.2);
  if(xl)s+=tx((L+R)/2,B+38,xl,{s:12.5,f:GRAY});if(yl)s+=tx(L-44,(T+B)/2,yl,{s:12.5,f:GRAY,x:' transform="rotate(-90 '+(L-44)+' '+(T+B)/2+')"'});return s}
INIT[17]=function(){
  /* retta contro sigmoide */
  (function(){
    const R=lcg(1717),D=[];for(let i=0;i<40;i++){const x=R()*10;D.push([x,R()<sigm(1.3*(x-5))?1:0])}
    const n=D.length,mx=D.reduce((a,d)=>a+d[0],0)/n,my=D.reduce((a,d)=>a+d[1],0)/n;
    const b1=D.reduce((a,d)=>a+(d[0]-mx)*(d[1]-my),0)/D.reduce((a,d)=>a+(d[0]-mx)**2,0),b0=my-b1*mx;
    let c0=0,c1=0;for(let it=0;it<60;it++){let g0=0,g1=0,h00=0,h01=0,h11=0;D.forEach(([x,y])=>{const p=sigm(c0+c1*x),w=p*(1-p);g0+=y-p;g1+=(y-p)*x;h00+=w;h01+=w*x;h11+=w*x*x});
      const det=h00*h11-h01*h01;c0+=(h11*g0-h01*g1)/det;c1+=(-h01*g0+h00*g1)/det}
    const duo=el('div','duo');$('#b17lin').append(duo);
    const pan=(f,col,name)=>{const L=58,Rr=320,T=14,B=190,Xs=x=>L+(x+1)/12*(Rr-L),Y=v=>B-(v+.4)/1.8*(B-T);let s='';
      [-.4,0,.5,1,1.4].forEach(v=>s+=line(L,Y(v),Rr,Y(v),v===0||v===1?'#3a3a3a':'#1d1d1d',v===0||v===1?1.4:1)+tx(L-8,Y(v)+4,fi(v,1),{s:12,f:GRAY,a:'end'}));
      s+=rect(L,Y(1),Rr-L,Y(0)-Y(1),'rgba(92,208,179,.06)');
      [0,5,10].forEach(v=>s+=tx(Xs(v),B+18,String(v),{s:12,f:GRAY}));
      D.forEach(([x,y])=>s+='<circle cx="'+Xs(x).toFixed(1)+'" cy="'+Y(y).toFixed(1)+'" r="4" fill="'+(y?Y1C:Y0C)+'" opacity=".85"/>');
      let d='',bad='';for(let i=0;i<=120;i++){const x=-1+12*i/120,v=f(x),pt=Xs(x).toFixed(1)+' '+Y(clamp(v,-.4,1.4)).toFixed(1);d+=(d?'L':'M')+pt}
      s+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="3"/>';
      if(name==='lin'){[[-1,0,f(-1)],[11,1,f(11)]].forEach(([x,lim,v])=>{s+=line(Xs(x),Y(lim),Xs(x),Y(clamp(v,-.4,1.4)),RED,4)});
        s+=lbl(Xs(-0.6),Y(-.27),'sotto 0',RED,{s:12.5,a:'start'})+lbl(Xs(9.4),Y(1.3),'sopra 1',RED,{s:12.5,a:'end'})}
      s+=line(L,B,Rr,B,'#777',1.2)+tx((L+Rr)/2,B+36,'punteggio del cliente',{s:12.5,f:GRAY});return s};
    cell(duo,'Regressione lineare',pan(x=>b0+b1*x,BLUE,'lin'),340,236,'Retta dei minimi quadrati su dati 0 e 1','Previsioni <b>fuori</b> da [0, 1].');
    cell(duo,'Regressione logistica',pan(x=>sigm(c0+c1*x),TEAL,'log'),340,236,'Curva logistica sugli stessi dati','Previsioni sempre <b>dentro</b> [0, 1].');
  })();
  /* sigmoide con due slider */
  (function(){
    const h=$('#b17sig');provaTu(h,'muovi i coefficienti');const S=liveSvg(h,620,250,'38rem','Curva logistica');const o=out();
    let b0=-5,b1=1;const s0=slider('β₀',-8,8,.1,b0,v=>{b0=v;draw()}),s1=slider('β₁',-3,3,.05,b1,v=>{b1=v;draw()});h.append(s0,s1,o);
    function draw(){const L=60,R=590,T=14,B=206,X=x=>L+x/10*(R-L),Y=v=>B-v*(B-T);
      let s=ax17(L,R,T,B,[0,2,4,6,8,10],[0,.5,1],X,Y,'x (predittore)','probabilità');
      s+='<path d="'+fpath(x=>sigm(b0+b1*x),0,10,X,Y)+'" fill="none" stroke="'+TEAL+'" stroke-width="3.2"/>';
      const xm=Math.abs(b1)>1e-6?-b0/b1:null;if(xm!==null&&xm>=0&&xm<=10)s+='<circle cx="'+X(xm)+'" cy="'+Y(.5)+'" r="6" fill="'+ORG+'" stroke="#000" stroke-width="2"/>'+lbl(X(xm),Y(.5)-12,'x = '+fi(xm,2),ORG,{s:12.5});
      S.set(s);
      o.innerHTML=Math.abs(b1)<1e-6?'Con β₁ = 0 la curva è piatta: \\(\\pp\\) vale '+fi(sigm(b0),3)+' per ogni x.':
        (b1>0?'β₁ positivo: la probabilità <b>cresce</b> con x.':'β₁ negativo: la probabilità <b>scende</b> con x.')+' Più |β₁| è grande, più la salita è ripida. '+(xm!==null&&xm>=0&&xm<=10?'Metà strada a x = '+fi(xm,2)+'.':'Il punto a metà strada è fuori dal grafico.');renderMath(o)}
    draw();
  })();
  /* tre scale: probabilità, odds, log-odds */
  (function(){
    const h=$('#b17odds');provaTu(h,'scegli una probabilità');const S=liveSvg(h,640,240,'40rem','Probabilità, odds e log-odds');const o=out();
    h.append(slider('probabilità π',.01,.99,.01,.75,v=>draw(v)),o);
    function draw(p){const L=150,R=600,od=p/(1-p),lo=Math.log(od);let s='';
      const row=(y,name,col,a,b,ticks,v,shown,lab)=>{const X=x=>L+(clamp(x,a,b)-a)/(b-a)*(R-L);
        s+=tx(L-16,y+5,name,{s:14,f:col,a:'end',w:600})+line(L,y,R,y,'#555',2);ticks.forEach(t=>s+=line(X(t),y-5,X(t),y+5,'#777',1.2)+tx(X(t),y+22,fi(t,2),{s:12,f:GRAY}));
        if(v>b)s+='<path d="M'+(R+4)+' '+(y-7)+'L'+(R+16)+' '+y+'L'+(R+4)+' '+(y+7)+'z" fill="'+col+'"/>';
        s+='<circle cx="'+X(v)+'" cy="'+y+'" r="8" fill="'+col+'" stroke="#000" stroke-width="2"/>'+lbl(X(v),y-16,lab,col,{s:13.5,w:600})};
      row(42,'probabilità',TEAL,0,1,[0,.25,.5,.75,1],p,p,fi(p,2));
      row(118,'odds',YEL,0,10,[0,1,2,4,6,8,10],od,od,fi(od,2)+(od>10?' (fuori scala)':''));
      row(194,'log-odds',ORG,-5,5,[-4,-2,0,2,4],lo,lo,fi(lo,2));
      S.set(s);
      o.innerHTML='\\(\\pp='+tn(p)+'\\) → \\(\\OO='+tn(p)+'/'+tn(1-p)+'='+tn(od)+'\\) → \\(\\ln\\OO='+tn(lo)+'\\). '+(p>.5?'Più di 1 a 1: l\'evento è più probabile del contrario.':p<.5?'Meno di 1 a 1: l\'evento è meno probabile del contrario.':'Esattamente 1 a 1.');renderMath(o)}
    draw(.75);
  })();
  /* coefficienti della campagna: quattro curve e calcolo passo per passo */
  (function(){
    const h=$('#b17coef');provaTu(h,'scegli un cliente');let g=1,a=1,age=40;
    const C=[[0,0,'#9a9a9a','donna, inattiva'],[0,1,BLUE,'donna, attiva'],[1,0,PUR,'uomo, inattivo'],[1,1,PINK,'uomo, attivo']];
    h.append(legend(C.map(c=>[c[2],c[3]])));
    const S=liveSvg(h,640,280,'40rem','Probabilità prevista per età');
    const bg=[btn('Donna'),btn('Uomo')],ba=[btn('Inattivo'),btn('Attivo')];
    bg.forEach((b,i)=>b.onclick=()=>{g=i;draw()});ba.forEach((b,i)=>b.onclick=()=>{a=i;draw()});
    const o=out();h.append(group('GENDER',bg),group('ACTIVITY',ba),slider('età (AGE)',18,90,1,age,v=>{age=v;draw()}),o);
    function draw(){bg.forEach((b,i)=>press(b,i===g));ba.forEach((b,i)=>press(b,i===a));
      const L=70,R=600,T=14,B=226,X=x=>L+(x-10)/85*(R-L),Y=v=>B-v*(B-T);
      let s=ax17(L,R,T,B,[20,40,60,80],[0,.2,.4,.6,.8,1],X,Y,'età (AGE)','Pr(Y = 1)');
      C.forEach(([cg,ca,c])=>{const on=cg===g&&ca===a;s+='<path d="'+fpath(x=>p17(cg,ca,x),10,95,X,Y,40)+'" fill="none" stroke="'+c+'" stroke-width="'+(on?4:1.8)+'" opacity="'+(on?1:.55)+'"/>'});
      const p=p17(g,a,age),c=C[g*2+a][2];s+=line(X(age),B,X(age),Y(p),c,1.2,' stroke-dasharray="4 4"')+'<circle cx="'+X(age)+'" cy="'+Y(p)+'" r="7" fill="'+c+'" stroke="#000" stroke-width="2"/>'+lbl(X(age),Y(p)-14,fi(p*100,1)+'%',c,{s:13.5,w:600});
      S.set(s);const lo=LOG17[0]+LOG17[1]*g+LOG17[2]*a+LOG17[3]*age;
      o.innerHTML='logit = −0,8005 + 0,9865·'+g+' + 0,9350·'+a+' − 0,0011·'+age+' = <b>'+fi(lo,4)+'</b> → odds = e<sup>'+fi(lo,3)+'</sup> = <b>'+fi(Math.exp(lo),3)+'</b> → π = '+fi(Math.exp(lo),3)+' / (1 + '+fi(Math.exp(lo),3)+') = <b>'+fi(p*100,1)+'%</b>'}
    draw();
  })();
  /* massima verosimiglianza */
  (function(){
    const h=$('#b17mle');provaTu(h,'cerca la cima');const xs=[-5.5,-4.5,-3.5,-2.5,-1.5,-.5,.5,1.5,2.5,3.5,4.5,5.5],ys=[0,0,0,1,0,0,1,0,1,1,1,1];
    const LL=b=>xs.reduce((s,x,i)=>{const p=sigm(b*x);return s+(ys[i]?Math.log(p):Math.log(1-p))},0);
    let best=0,bv=-1e9;for(let b=0;b<=3;b+=.001){const v=LL(b);if(v>bv){bv=v;best=b}}
    h.append(legend([[Y1C,'risposta 1','dot'],[Y0C,'risposta 0','dot'],[TEAL,'curva del modello'],[GRN,'probabilità assegnata a ciò che è successo','box']]));
    const S=liveSvg(h,700,250,'44rem','Verosimiglianza');const o=out();let b1=.15;
    const sl=slider('β₁',0,3,.01,b1,v=>{b1=v;draw()});
    const path=[0];{let b=0;for(let k=0;k<40;k++){const g=xs.reduce((s,x,i)=>s+(ys[i]-sigm(b*x))*x,0);b+=.025*g;path.push(b)}}
    const pl=player(h,12,t=>{if(t<=0)return;const k=t/12*(path.length-1),i=Math.floor(k),u=k-i;b1=path[Math.min(i,path.length-1)]+(path[Math.min(i+1,path.length-1)]-path[Math.min(i,path.length-1)])*u;sl.set(b1);draw()});
    h.append(sl,o);
    function draw(){let s='';const L=40,R=330,T=14,B=196,X=x=>L+(x+6)/12*(R-L),Y=v=>B-v*(B-T);
      s+=line(L,B,R,B,'#777',1.2)+line(L,Y(1),R,Y(1),'#2a2a2a',1)+tx(L-6,Y(1)+4,'1',{s:12,f:GRAY,a:'end'})+tx(L-6,B+4,'0',{s:12,f:GRAY,a:'end'});
      xs.forEach((x,i)=>{const p=sigm(b1*x),q=ys[i]?p:1-p;s+=rect(X(x)-5,B-q*(B-T),10,q*(B-T),'rgba(131,193,103,.35)')});
      s+='<path d="'+fpath(x=>sigm(b1*x),-6,6,X,Y)+'" fill="none" stroke="'+TEAL+'" stroke-width="2.6"/>';
      xs.forEach((x,i)=>s+='<circle cx="'+X(x)+'" cy="'+Y(ys[i])+'" r="5.5" fill="'+(ys[i]?Y1C:Y0C)+'" stroke="#000" stroke-width="1.5"/>');
      s+=tx((L+R)/2,B+34,'x del cliente',{s:12.5,f:GRAY});
      const l2=410,r2=680,X2=b=>l2+b/3*(r2-l2),lo=Math.floor(LL(3))-.5,hi=Math.ceil(bv)+.3,Y2=v=>B-(clamp(v,lo,hi)-lo)/(hi-lo)*(B-T);
      [-6,-9,-12,-15,-18].filter(v=>v>lo&&v<hi).forEach(v=>s+=line(l2,Y2(v),r2,Y2(v),'#1d1d1d',1)+tx(l2-6,Y2(v)+4,String(v).replace('-','−'),{s:11.5,f:GRAY,a:'end'}));
      [0,1,2,3].forEach(v=>s+=tx(X2(v),B+18,String(v),{s:12,f:GRAY}));
      s+='<path d="'+fpath(LL,0,3,X2,Y2,150)+'" fill="none" stroke="'+YEL+'" stroke-width="2.6"/>'+line(l2,B,r2,B,'#777',1.2);
      s+=line(X2(best),T,X2(best),B,'#555',1,' stroke-dasharray="4 4"')+'<circle cx="'+X2(b1)+'" cy="'+Y2(LL(b1))+'" r="7" fill="'+ORG+'" stroke="#000" stroke-width="2"/>';
      s+=tx((l2+r2)/2,B+34,'β₁',{s:13,f:GRAY})+lbl(X2(best),T+12,'massimo',GRAY,{s:12});
      S.set(s);o.innerHTML='β₁ = <b>'+fi(b1,2)+'</b>: ln L = <b>'+fi(LL(b1),3)+'</b>'+(Math.abs(b1-best)<.02?' · sei sulla cima (stima di massima verosimiglianza β₁ ≈ '+fi(best,2)+').':' · la cima è a β₁ ≈ '+fi(best,2)+'.')}
    draw();
  })();
  /* regolarizzazione L1 e L2 */
  (function(){
    const h=$('#b17reg');provaTu(h,'aumenta λ');const B0=[2.2,-1.6,1.1,.6,-.35,.15],C=[BLUE,PINK,GRN,YEL,PUR,ORG];
    h.append(legend(B0.map((b,i)=>[C[i],'β'+(i+1)])));
    const duo=el('div','duo');h.append(duo);const mk=t=>{const d=el('div');d.append(el('h4','',t));duo.append(d);return liveSvg(d,340,230,'100%',t)};
    const A=mk('L1 (Lasso, «Laplace»)'),Bq=mk('L2 (Ridge, «Gauss»)');const o=out();h.append(slider('λ',0,2.5,.01,.5,v=>draw(v)),o);
    const f1=(b,l)=>Math.sign(b)*Math.max(Math.abs(b)-l,0),f2=(b,l)=>b/(1+l);
    function pan(f,l){const L=46,R=325,T=12,Bt=196,X=x=>L+x/2.5*(R-L),Y=v=>Bt-(v+1.8)/4.2*(Bt-T);let s='';
      [-1.5,0,1.5].forEach(v=>s+=line(L,Y(v),R,Y(v),v?'#1d1d1d':'#444',1)+tx(L-6,Y(v)+4,fi(v,1),{s:11.5,f:GRAY,a:'end'}));
      [0,1,2].forEach(v=>s+=tx(X(v),Bt+17,String(v),{s:11.5,f:GRAY}));
      B0.forEach((b,i)=>{s+='<path d="'+fpath(x=>f(b,x),0,2.5,X,Y,80)+'" fill="none" stroke="'+C[i]+'" stroke-width="2.2"/>'+'<circle cx="'+X(l)+'" cy="'+Y(f(b,l))+'" r="5" fill="'+C[i]+'" stroke="#000" stroke-width="1.5"/>'});
      s+=line(X(l),T,X(l),Bt,ORG,1.5,' stroke-dasharray="4 4"')+tx((L+R)/2,Bt+33,'λ',{s:13,f:GRAY});return s}
    function draw(l){A.set(pan(f1,l));Bq.set(pan(f2,l));const z=B0.filter(b=>f1(b,l)===0).length;
      o.innerHTML='λ = <b>'+fi(l,2)+'</b>: con L1 <b>'+z+'</b> coefficienti su 6 sono esattamente zero (variabili escluse); con L2 nessuno, ma il più grande è sceso da 2,2 a <b>'+fi(f2(2.2,l),2)+'</b>.'}
    draw(.5);
  })();
  rocLab($('#b17roc'),{mp:.7,mn:-1.5,sd:1.15,np:120,nn:280,seed:1717,t:.5,lp:'Sì',ln:'No'});
};
EX['17a']=()=>({q:'Un cliente ha probabilità \\(\\pp=0{,}8\\) di rispondere. Quanto valgono i suoi odds e i suoi log-odds (logaritmo naturale)?',
  f:[{l:'odds',a:4,t:.01},{l:'log-odds',a:Math.log(4),t:.01}],h:'Odds = π / (1 − π); poi il logaritmo naturale.',s:'\\(\\OO=0{,}8/0{,}2=4\\); \\(\\ln 4\\approx 1{,}386\\).'});
EX['17b']=()=>({q:'Con i coefficienti della tabella, qual è la probabilità prevista per un <b>uomo attivo di 40 anni</b>? Calcola prima il logit, poi la probabilità.',
  f:[{l:'logit',a:1.077,t:.002},{l:'probabilità (in %)',a:74.59,t:.15}],h:'Logit = −0,8005 + 0,9865 + 0,9350 − 0,0011 · 40. Poi π = 1 / (1 + e<sup>−logit</sup>).',
  s:'Logit = −0,8005 + 0,9865 + 0,9350 − 0,044 = 1,077; odds = e<sup>1,077</sup> = 2,936; π = 2,936 / 3,936 = 0,746, cioè circa il 74,6%.'});
EX['17c']=()=>({q:'Il modello della campagna ha 3 variabili indipendenti e log-verosimiglianza \\(\\ln L(M)=-603{,}9625\\). Quanto vale il suo AIC?',
  f:[{l:'AIC',a:1215.925,t:.01}],h:'AIC = −2 ln L(M) + 2(k + 1), con k = 3.',s:'AIC = −2 · (−603,9625) + 2 · 4 = 1207,925 + 8 = 1215,925.'});
EX['17d']=()=>({q:'Dal mock d\'esame: una random forest prevede DEFAULT (1 = insolvente) su 300 clienti di test. Veri positivi 75, falsi negativi 25, veri negativi 170. Calcola accuratezza e sensibilità (recall) per DEFAULT = 1.',
  f:[{l:'accuratezza (in %)',a:81.667,t:.1},{l:'sensibilità (in %)',a:75,t:.1}],h:'I falsi positivi sono quelli che mancano per arrivare a 300. Accuratezza = (TP + TN) / n; sensibilità = TP / (TP + FN).',
  s:'FP = 300 − 75 − 25 − 170 = 30. Accuratezza = (75 + 170) / 300 = 81,7%; sensibilità = 75 / 100 = 75%: il modello trova tre insolventi su quattro.'});
QZ['17a']=()=>[{q:'Una regressione lineare sulla variabile RESPONSE prevede 1,3 per un cliente con punteggio molto alto. Qual è il problema principale?',
  o:['Nessuno: 1,3 vuol dire «molto probabile»','La previsione è fuori dall\'intervallo [0, 1], quindi non è una probabilità','Il cliente è un valore anomalo da eliminare','Bisogna arrotondare a 1 e il modello è corretto'],a:1,
  e:'Una retta non ha limiti; la sigmoide invece resta sempre fra 0 e 1. Gli altri due problemi della retta sono la varianza non costante e gli errori non normali.',h:'Che valori può avere una probabilità?'}];
QZ['17b']=()=>[{q:'L\'odds ratio di GENDER è \\(e^{0{,}9865}\\approx 2{,}68\\). Che cosa significa?',
  o:['La probabilità che un uomo risponda è 2,68 volte quella di una donna','A parità delle altre variabili, gli odds di risposta di un uomo sono 2,68 volte quelli di una donna','Il 68% degli uomini risponde','Gli uomini sono 2,68 volte più numerosi delle donne nel campione'],a:1,
  e:'L\'odds ratio moltiplica gli odds, non la probabilità. Con probabilità basse le due cose quasi coincidono, con probabilità alte no: per un cliente attivo di 40 anni, π passa da 0,52 (donna) a 0,75 (uomo), molto meno di 2,68 volte.',h:'Odds e probabilità non sono la stessa grandezza.'}];
QZ['17']=()=>[
  {q:'Il coefficiente di AGE è −0,0011 con p-value 0,83. Che cosa se ne conclude?',o:['Ogni anno in più dimezza la probabilità di risposta','L\'età non ha un effetto distinguibile da zero: le curve per età sono quasi piatte','L\'età è la variabile più importante perché è continua','Il modello è sbagliato e va rifatto senza costante'],a:1,
   e:'Un p-value grande vuol dire che il coefficiente non è significativamente diverso da zero; infatti le probabilità previste cambiano di circa un punto fra 20 e 60 anni.',h:'Guarda il p-value e il grafico delle quattro curve.'},
  {q:'Se \\(\\pp=0{,}2\\), quanto valgono gli odds?',o:['0,2','0,25','4','0,8'],a:1,e:'\\(\\OO=0{,}2/0{,}8=0{,}25\\): una possibilità a favore contro quattro.',h:'Odds = π / (1 − π).'},
  {q:'Quale regolarizzazione porta alcuni coefficienti esattamente a zero, facendo selezione delle variabili?',o:['L2 (Ridge), «Gauss» in KNIME','L1 (Lasso), «Laplace» in KNIME','Entrambe allo stesso modo','Nessuna delle due: la selezione si fa solo a mano'],a:1,
   e:'La penalità sui valori assoluti (L1) spinge a zero i coefficienti poco utili; quella sui quadrati (L2) li accorcia tutti senza spegnerli.',h:'Pensa al laboratorio con λ.'},
  {q:'Il modello A (3 variabili) ha AIC 1215,9; il modello B (5 variabili) ha AIC 1214,2. Quale preferisci secondo l\'AIC?',o:['A, perché ha meno variabili','B, perché ha l\'AIC più basso','A, perché ha l\'AIC più alto','Nessuno: l\'AIC non confronta modelli con variabili diverse'],a:1,
   e:'L\'AIC penalizza già la complessità con il termine 2(k + 1): a parità di questo, vince il valore più basso.',h:'Si preferisce l\'AIC più basso.'},
  {q:'Perché i coefficienti della regressione logistica si stimano con metodi iterativi come Newton-Raphson?',o:['Perché i dati sono troppi per una formula','Perché le condizioni di massimo della log-verosimiglianza non sono lineari e non hanno una soluzione in forma chiusa','Perché KNIME non sa usare i minimi quadrati','Perché la sigmoide non è derivabile'],a:1,
   e:'Non esiste una formula esplicita come quella dei minimi quadrati: si parte da una stima e la si migliora finché la log-verosimiglianza smette di crescere (9 iterazioni nel caso della campagna).',h:'Che cosa manca rispetto alla regressione lineare?'},
  {q:'Un modello ha AUC 0,5. Che cosa vuol dire?',o:['Classifica bene metà dei clienti, quindi è discreto','Non distingue le due classi meglio di una scelta a caso','Ha la soglia sbagliata: basta spostarla a 0,5','È perfetto sulla classe 1 e sbaglia sempre sulla classe 0'],a:1,
   e:'La curva ROC coincide con la diagonale: l\'AUC non dipende dalla soglia, quindi spostarla non aiuta.',h:'Che cosa riassume l\'AUC?'},
  {q:'Le classi sono molto sbilanciate (il 4% risponde). Quale soglia suggeriscono le slide per passare dalla probabilità alla classe?',o:['Sempre 0,5','La probabilità a priori, cioè circa 0,04','0,96, il complemento della quota di risposte','La soglia che massimizza l\'AIC'],a:1,
   e:'Con il 4% di risposte quasi nessun cliente supera 0,5; usare la quota di 1 come soglia rende la classificazione più sensata.',h:'Le slide parlano della probabilità «a priori» della classe 1.'}
];
MAPPA[17]={c:'Come si prevede un sì o un no con una formula?',r:[
  {t:'Il problema',c:BLUE,v:['Risposta binaria 0/1','Si modella Pr(Y = 1 | X)','La retta esce da [0, 1]']},
  {t:'Il modello',c:TEAL,v:['Sigmoide: sempre fra 0 e 1','Lineare sui log-odds','Odds = π / (1 − π)']},
  {t:'Leggere',c:YEL,v:['β: variazione dei log-odds','e^β: odds ratio','ACTIVITY: odds × 2,55']},
  {t:'Stimare',c:ORG,v:['Massima verosimiglianza','Newton-Raphson (IRLS), SGD','Nessuna formula chiusa']},
  {t:'Non esagerare',c:PINK,v:['L1 Lasso: azzera, seleziona','L2 Ridge: restringe tutto','AIC, rapporto di verosimiglianza, pseudo-R²']},
  {t:'Valutare',c:GRN,v:['Soglia: 0,5 o quota a priori','Matrice di confusione','ROC e AUC']}]};
