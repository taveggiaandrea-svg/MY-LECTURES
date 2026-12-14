/* Lezione 19: reti convoluzionali (D. Tonini). Colori: input W GRN, filtro F BLUE, padding P PUR, passo S ORG; mappe: positivo YEL, negativo BLUE */
Object.assign(MAC,{'\\Wd':col(GRN,'W'),'\\Fk':col(BLUE,'F'),'\\Pd':col(PUR,'P'),'\\Sd':col(ORG,'S')});
const KER19={'rivelatore di bordi':[[-1,-1,-1],[-1,8,-1],[-1,-1,-1]],'nitidezza':[[0,-1,0],[-1,5,-1],[0,-1,0]],'bordi verticali':[[-1,0,1],[-2,0,2],[-1,0,1]],'bordi orizzontali':[[-1,-2,-1],[0,0,0],[1,2,1]],'sfocatura':[[1,1,1],[1,1,1],[1,1,1]].map(r=>r.map(v=>v/9)),'identità':[[0,0,0],[0,1,0],[0,0,0]]};
INIT[19]=function(){
  /* convoluzione animata e disegnabile */
  (function(){
    const h=$('#b19conv');provaTu(h,'disegna e fai scorrere il filtro');const N=10,M=N-2;
    const img=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>((i>=2&&i<=7&&(j===2||j===3))||(i>=6&&i<=7&&j>=2&&j<=7))?1:0));
    let kn='rivelatore di bordi',pos=-1;
    const S=liveSvg(h,700,300,'44rem','Convoluzione');const o=out();
    const kb=Object.keys(KER19).map(k=>{const b=btn(k);b.onclick=()=>{kn=k;draw()};return b});
    const conv=()=>{const K=KER19[kn],F=[];for(let i=0;i<M;i++){F.push([]);for(let j=0;j<M;j++){let s=0;for(let a=0;a<3;a++)for(let b=0;b<3;b++)s+=K[a][b]*img[i+a][j+b];F[i].push(s)}}return F};
    const cs=24,x0=14,y0=30,x1=300,x2=440,cs2=30;
    function draw(){kb.forEach(b=>press(b,b.textContent===kn));const K=KER19[kn],F=conv(),mx=Math.max(1,...F.flat().map(Math.abs));let s='';
      s+=tx(x0+N*cs/2,18,'immagine 10×10 (tocca per disegnare)',{s:12.5,f:GRAY});
      for(let i=0;i<N;i++)for(let j=0;j<N;j++)s+='<rect class="px" data-i="'+i+'" data-j="'+j+'" x="'+(x0+j*cs)+'" y="'+(y0+i*cs)+'" width="'+(cs-1)+'" height="'+(cs-1)+'" fill="'+(img[i][j]?'#e8e8e8':'#1c1c1c')+'" style="cursor:pointer"/>';
      const shown=pos<0?M*M:pos+1;
      s+=tx(x1+1.5*cs2-6,18,'kernel 3×3',{s:12.5,f:GRAY});
      for(let a=0;a<3;a++)for(let b=0;b<3;b++){const v=K[a][b];s+=rect(x1+b*cs2,y0+a*cs2,cs2-2,cs2-2,'#101820',BLUE)+tx(x1+b*cs2+cs2/2-1,y0+a*cs2+cs2/2+4,Math.abs(v-Math.round(v))>1e-6?'1/9':String(v).replace('-','−'),{s:11.5,f:BLUE})}
      const cs3=28;s+=tx(x2+M*cs3/2,18,'mappa delle feature 8×8',{s:12.5,f:GRAY});
      for(let i=0;i<M;i++)for(let j=0;j<M;j++){const k=i*M+j,v=F[i][j],u=Math.abs(v)/mx;const c=k<shown?(v>0?'rgba(255,255,0,'+(.1+.9*u)+')':v<0?'rgba(88,196,221,'+(.1+.9*u)+')':'#151515'):'#0d0d0d';
        s+=rect(x2+j*cs3,y0+i*cs3,cs3-2,cs3-2,c);if(k<shown&&M*cs3<260)s+=''}
      if(pos>=0){const i=Math.floor(pos/M),j=pos%M;s+=rect(x0+j*cs-1,y0+i*cs-1,3*cs+1,3*cs+1,'none',ORG,' stroke-width="3"')+rect(x2+j*cs3-1,y0+i*cs3-1,cs3,cs3,'none',ORG,' stroke-width="3"');
        const terms=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(K[a][b]&&img[i+a][j+b])terms.push(Math.abs(K[a][b]-Math.round(K[a][b]))>1e-6?'1/9':String(K[a][b]));
        o.innerHTML='Posizione riga '+(i+1)+', colonna '+(j+1)+': somma dei pesi sopra i pixel accesi = '+(terms.length?terms.join(' + ').replace(/\+ -/g,'− '):'0')+' = <b>'+fi(F[i][j],2)+'</b>'}
      else o.innerHTML='Kernel «'+kn+'»: '+({'rivelatore di bordi':'zero dove l\'immagine è uniforme, positivo sul bordo interno del disegno, negativo appena fuori.','bordi verticali':'si accende dove il disegno cambia da sinistra a destra.','bordi orizzontali':'si accende dove il disegno cambia dall\'alto in basso.','sfocatura':'ogni cella è la media dei nove pixel: il disegno si ammorbidisce.','nitidezza':'rinforza il pixel centrale rispetto ai vicini: i bordi diventano più netti.','identità':'copia il pixel centrale: la mappa è l\'immagine senza il bordo.'})[kn];
      S.set(s);S.svg.querySelectorAll('.px').forEach(r=>r.addEventListener('click',()=>{const i=+r.dataset.i,j=+r.dataset.j;img[i][j]=1-img[i][j];draw()}))}
    const pl=player(h,20,t=>{pos=t>=20||t<=0?-1:Math.min(M*M-1,Math.floor(t/20*M*M));draw()});
    h.append(group('kernel',kb),o);draw();
  })();
  /* calcolatore dello strato */
  (function(){
    const h=$('#b19size');provaTu(h,'progetta uno strato');let W=5,F=3,P=1,Sd=2,K=2;const S=liveSvg(h,640,230,'40rem','Dimensioni dello strato');const o=out();
    h.append(slider('larghezza input W',5,64,1,W,v=>{W=v;draw()}),slider('filtro F',1,11,1,F,v=>{F=v;draw()}),slider('bordo P',0,3,1,P,v=>{P=v;draw()}),slider('passo S',1,4,1,Sd,v=>{Sd=v;draw()}),slider('numero di filtri',1,64,1,K,v=>{K=v;draw()}),o);
    function draw(){const r=(W-F+2*P)/Sd+1,ok=Number.isInteger(r)&&r>=1,sc=150/Math.max(W+2*P,1);let s='';
      const Wp=(W+2*P)*sc;s+=rect(20,40,Wp,Wp,'rgba(131,193,103,.12)',PUR,' stroke-dasharray="4 3"')+rect(20+P*sc,40+P*sc,W*sc,W*sc,'rgba(131,193,103,.3)',GRN)+rect(20,40,F*sc,F*sc,'rgba(88,196,221,.45)',BLUE,' stroke-width="2"');
      if(Sd*sc>3)s+=rect(20+Sd*sc,40,F*sc,F*sc,'none',BLUE,' stroke-dasharray="3 3"');
      s+=tx(20+Wp/2,28,'input '+W+'×'+W+'×3'+(P?' + bordo '+P:''),{s:12.5,f:GRN});
      s+='<path d="M'+(40+Wp)+' 115L'+(240)+' 115" stroke="#777" stroke-width="2" marker-end="url(#ar19)"/>'+'<defs>'+arrowDef('ar19','#777')+'</defs>';
      if(ok){const os=Math.min(150,r*sc*1);for(let d=Math.min(K,6)-1;d>=0;d--)s+=rect(270+d*8,40+d*8,os,os,d?'rgba(255,255,0,.12)':'rgba(255,255,0,.3)',YEL);
        s+=tx(270+os/2+20,30,'uscita '+r+'×'+r+'×'+K,{s:13,f:YEL,w:600})}
      else s+=lbl(390,115,'non si incastra: '+fi(r,2)+' non è un intero',RED,{s:14,w:600});
      S.set(s);const par=(F*F*3+1)*K;
      o.innerHTML='(\\('+W+'-'+F+'+2\\cdot'+P+'\\))/'+Sd+' + 1 = <b>'+(ok?r:fi(r,2))+'</b>'+(ok?' → uscita <b>'+r+'×'+r+'×'+K+'</b>; parametri dello strato (F·F·3 + 1)·K = <b>'+fi(par,0)+'</b>':'')+'.';renderMath(o)}
    draw();
  })();
  /* pooling */
  (function(){
    const h=$('#b19pool'),G=[[1,1,2,4],[5,6,7,8],[3,2,1,0],[1,2,3,4]],C=['rgba(252,98,85,.35)','rgba(131,193,103,.35)','rgba(255,255,0,.28)','rgba(88,196,221,.35)'];let mode='max';
    const S=liveSvg(h,520,200,'32rem','Pooling 2×2');const bs=['max','media'].map(m=>{const b=btn(m);b.onclick=()=>{mode=m;draw()};return b});h.append(group('tipo di pooling',bs));
    function draw(){bs.forEach(b=>press(b,b.textContent===mode));let s='';const c=40;
      for(let i=0;i<4;i++)for(let j=0;j<4;j++){const q=Math.floor(i/2)*2+Math.floor(j/2);s+=rect(30+j*c,20+i*c,c-2,c-2,C[q])+tx(30+j*c+c/2-1,20+i*c+c/2+5,String(G[i][j]),{s:15,f:'#fff'})}
      s+='<defs>'+arrowDef('ar19p','#777')+'</defs><path d="M215 100L285 100" stroke="#777" stroke-width="2" marker-end="url(#ar19p)"/>'+tx(250,88,mode==='max'?'max':'media',{s:12.5,f:GRAY});
      for(let a=0;a<2;a++)for(let b=0;b<2;b++){const v=[G[2*a][2*b],G[2*a][2*b+1],G[2*a+1][2*b],G[2*a+1][2*b+1]],r=mode==='max'?Math.max(...v):v.reduce((x,y)=>x+y,0)/4;
        s+=rect(310+b*60,40+a*60,58,58,C[a*2+b])+tx(310+b*60+29,40+a*60+35,fi(r,2),{s:18,f:'#fff',w:600})}
      s+=tx(110,190,'4×4: 16 valori',{s:12.5,f:GRAY})+tx(370,190,'2×2: 4 valori',{s:12.5,f:GRAY});S.set(s)}
    draw();
  })();
  /* softmax */
  (function(){
    const h=$('#b19soft');provaTu(h,'muovi i punteggi');const N=['gatto','cane','cappello','tazza'],Cc=[PINK,BLUE,GRN,YEL];let sc=[3.2,1.1,-1.2,.4];
    const S=liveSvg(h,600,200,'38rem','Softmax');const o=out();
    N.forEach((n,i)=>h.append(slider('punteggio '+n,-4,6,.1,sc[i],v=>{sc[i]=v;draw()})));h.append(o);
    function draw(){const e=sc.map(Math.exp),z=e.reduce((a,b)=>a+b,0),p=e.map(v=>v/z);let s='';
      N.forEach((n,i)=>{const y=20+i*44;s+=tx(100,y+20,n,{s:14,f:'#ddd',a:'end'})+rect(115,y,400,28,'#141414')+rect(115,y,400*p[i],28,Cc[i])+tx(525,y+20,fi(p[i]*100,1)+'%',{s:14,f:Cc[i],a:'start',w:600})});
      S.set(s);const k=p.indexOf(Math.max(...p));o.innerHTML='Somma delle probabilità: <b>100%</b>. Classe prevista: <b>'+N[k]+'</b> con il '+fi(p[k]*100,1)+'%.'}
    draw();
  })();
  /* ImageNet */
  (function(){
    const D=[['2010',28,0,''],['2011',26,0,''],['2012',16,1,'AlexNet'],['2013',12,1,'ZF'],['2014',7.3,1,'VGG'],['2014',6.7,1,'GoogLeNet'],['2015',3.6,1,'ResNet'],['2016',3,1,'ensemble'],['2017',2.25,1,'SENet']];
    let s='';const L=50,B=250,T=16,Y=v=>B-v/30*(B-T),w=62;
    [0,10,20,30].forEach(v=>s+=line(L,Y(v),L+D.length*w+10,Y(v),'#1d1d1d',1)+tx(L-8,Y(v)+4,v+'%',{s:12,f:GRAY,a:'end'}));
    D.forEach(([y,v,dl,n],i)=>{const x=L+10+i*w;s+=rect(x,Y(v),w-14,B-Y(v),dl?PUR:'#8a8a8a')+lbl(x+(w-14)/2,Y(v)-6,fi(v,v%1?2:0).replace(',00','')+'%','#fff',{s:12.5})+tx(x+(w-14)/2,B+16,y,{s:12,f:GRAY})+tx(x+(w-14)/2,B+31,n,{s:11.5,f:dl?PUR:GRAY})});
    s+=line(L,Y(5.1),L+D.length*w+10,Y(5.1),'#fff',1.5,' stroke-dasharray="6 4"')+lbl(L+D.length*w+18,Y(5.1)+4,'errore umano 5,1%','#fff',{s:12.5,a:'start'});
    s+=line(L,B,L+D.length*w+10,B,'#777',1.2);
    svgBox($('#b19inet'),D.length*w+200,290,s,'Errore top-5 ImageNet','44rem');
  })();
  /* caso retail: sensibilità per categoria */
  (function(){
    const D=[['olio',.786],['acqua',.733],['marmellata',.724],['latte',.71],['cioccolato',.7],['spezie',.676],['salsa di pomodoro',.622],['caramelle',.609],['patatine',.583],['pesce',.562]];
    let s='';const L=150,R=560,X=v=>L+v*(R-L);
    [0,.25,.5,.75,1].forEach(v=>s+=line(X(v),8,X(v),D.length*28+10,'#1d1d1d',1)+tx(X(v),D.length*28+28,fi(v*100,0)+'%',{s:12,f:GRAY}));
    D.forEach(([n,v],i)=>{const y=12+i*28;s+=tx(L-10,y+15,n,{s:13,f:'#ddd',a:'end'})+rect(L,y,X(v)-L,18,v>=.671?GRN:ORG)+lbl(X(v)+6,y+14,fi(v*100,1)+'%','#ddd',{s:12.5,a:'start'})});
    s+=line(X(.671),4,X(.671),D.length*28+12,'#fff',1.5,' stroke-dasharray="5 4"')+lbl(X(.671),D.length*28+44,'accuratezza complessiva 67,1%','#fff',{s:12.5});
    svgBox($('#b19retail'),620,D.length*28+56,s,'Sensibilità per categoria','40rem');
  })();
};
EX['19a']=()=>({q:'Un MLP riceve le immagini CIFAR-10 (32×32×3) srotolate in un vettore, ha uno strato nascosto da 100 neuroni e 10 output, con un bias per neurone. Quanti pesi deve imparare?',
  f:[{l:'pesi',a:308310,t:0}],h:'Input: 32 · 32 · 3 = 3.072 numeri. Poi come l\'esempio delle slide: (input · 100 + 100) + (100 · 10 + 10).',s:'(3.072 · 100 + 100) + (100 · 10 + 10) = 307.300 + 1.010 = 308.310 pesi, con un solo strato nascosto piccolo.'});
EX['19b']=()=>({q:'Uno strato convoluzionale riceve un\'immagine 32×32×3 e usa 12 filtri 5×5 con passo 1 e nessun bordo. Quanto è larga la mappa in uscita, e quanti parametri ha lo strato (bias compresi)?',
  f:[{l:'larghezza in uscita',a:28,t:0},{l:'parametri',a:912,t:0}],h:'(W − F + 2P)/S + 1; ogni filtro ha 5 · 5 · 3 pesi più un bias.',s:'(32 − 5 + 0)/1 + 1 = 28, quindi 28×28×12. Parametri: (5 · 5 · 3 + 1) · 12 = 76 · 12 = 912, molto meno dei 308.310 dell\'MLP: è l\'effetto dei pesi condivisi.'});
EX['19c']=()=>({q:'Nella tabella della CNN del supermercato, per la categoria CANDY (caramelle) ci sono 28 veri positivi, 10 falsi positivi e 18 falsi negativi. Calcola sensibilità e precisione.',
  f:[{l:'sensibilità (in %)',a:60.87,t:.15},{l:'precisione (in %)',a:73.68,t:.15}],h:'Sensibilità = TP / (TP + FN); precisione = TP / (TP + FP).',s:'Sensibilità = 28 / 46 = 60,9%: sei caramelle su dieci vengono riconosciute. Precisione = 28 / 38 = 73,7%: quando la rete dice «caramelle» ha ragione tre volte su quattro.'});
QZ['19a']=()=>[{q:'In quali strati di una CNN ci sono parametri da imparare?',o:['In tutti gli strati','Solo negli strati CONV e FC','Solo negli strati POOL','Solo nello strato di input'],a:1,
  e:'I filtri dei CONV e le connessioni degli FC sono pesi; ReLU e pooling applicano una funzione fissa, senza pesi.',h:'Guarda l\'ultima colonna della tabella.'}];
QZ['19b']=()=>[{q:'Hai poche centinaia di immagini mediche etichettate e nessun modello preaddestrato. Secondo la tabella delle slide, che cosa conviene?',o:['Un Vision Transformer, perché è lo stato dell\'arte','Una CNN, perché funziona bene anche con pochi dati','Nessuna rete: servono milioni di immagini','Un MLP completamente connesso'],a:1,
  e:'I ViT danno il meglio solo con un grande preaddestramento; le CNN restano efficaci con dati limitati e strutturati, come le immagini mediche.',h:'Riga «Dati necessari» della tabella.'}];
QZ['19']=()=>[
  {q:'Quanti numeri descrivono una foto a colori 100×100, come quelle del caso del supermercato?',o:['10.000','30.000','100.000','300'],a:1,e:'100 · 100 pixel per 3 canali RGB = 30.000 numeri da 0 a 255.',h:'Larghezza · altezza · canali.'},
  {q:'Che cosa vuol dire «pesi condivisi» in una CNN?',o:['Che tutti i pesi hanno lo stesso valore','Che lo stesso filtro scorre su tutta l\'immagine, quindi un motivo si riconosce ovunque si trovi','Che i pesi si copiano da una rete già addestrata','Che due strati usano gli stessi neuroni'],a:1,
   e:'È questo che riduce drasticamente i parametri (912 invece di centinaia di migliaia) e dà resistenza agli spostamenti.',h:'Pensa al kernel che scorre nel laboratorio.'},
  {q:'Chi sceglie i numeri dentro i kernel di una CNN?',o:['Il progettista, come SIFT e HoG','La rete, con la retropropagazione durante l\'addestramento','Sono fissi: rivelatori di bordi standard','Si estraggono a caso e non cambiano'],a:1,
   e:'I kernel sono pesi: partono casuali e la discesa del gradiente li modifica per ridurre l\'errore di classificazione.',h:'Rileggi la frase in grassetto sulla convoluzione.'},
  {q:'Un input 16×16 passa per un max pooling 2×2 con passo 2. Quanto è grande l\'output, e che quota di attivazioni si perde?',o:['8×8; il 75%','14×14; il 25%','8×8; il 50%','16×16; nessuna'],a:0,e:'Ogni quadratino di 4 valori diventa 1: si dimezzano larghezza e altezza e si tiene un valore su quattro.',h:'(16 − 2)/2 + 1.'},
  {q:'Punteggi 2, 2 e 2 per tre classi. Che probabilità dà la softmax?',o:['2/3 ciascuna','Un terzo ciascuna: contano solo le differenze fra i punteggi, e qui sono nulle','100% alla prima classe','Non si può calcolare con punteggi uguali'],a:1,
   e:'e² / (3e²) = 1/3. Alzare o abbassare tutti i punteggi della stessa quantità non cambia le probabilità.',h:'Calcola e^s / Σ e^s.'},
  {q:'Nel 2015 il vincitore di ImageNet ha superato l\'errore umano. Quale?',o:['AlexNet, 15,3%','ResNet, 3,6% contro il 5,1% umano','VGG, 7,3%','LeNet-5'],a:1,e:'ResNet, con 152 strati, ha portato l\'errore top-5 al 3,6%, sotto il 5,1% stimato per una persona.',h:'Guarda la linea tratteggiata del grafico.'},
  {q:'Perché un Vision Transformer coglie più facilmente relazioni fra zone lontane dell\'immagine?',o:['Perché usa filtri più grandi','Perché la self-attention confronta ogni pezzo dell\'immagine con tutti gli altri','Perché lavora in bianco e nero','Perché non ha parametri'],a:1,
   e:'Le CNN guardano zone locali e allargano il campo solo strato dopo strato; nel ViT ogni pezzo vede subito tutti gli altri.',h:'Che cosa fa la self-attention?'}
];
MAPPA[19]={c:'Come fa una rete a riconoscere un\'immagine?',r:[
  {t:'Immagine',c:GRN,v:['Cubo di numeri 0-255','Variazioni: luce, posa, sfondo','Feature imparate, non scelte']},
  {t:'Limiti MLP',c:RED,v:['Troppi pesi','Niente invarianza','Forma persa']},
  {t:'Idee CNN',c:BLUE,v:['Campi recettivi locali','Pesi condivisi','Sottocampionamento']},
  {t:'Strati',c:YEL,v:['CONV: kernel che scorre','ReLU e POOL: funzioni fisse','FC + softmax: probabilità']},
  {t:'Dimensioni',c:ORG,v:['(W − F + 2P)/S + 1','Profondità = numero di filtri','Parametri (F·F·C + 1)·K']},
  {t:'Storia e oltre',c:PUR,v:['LeNet-5, AlexNet, ResNet','Umani 5,1% superati nel 2015','ViT: pezzi come parole']},
  {t:'Caso retail',c:PINK,v:['10 categorie, 100×100','4,5 milioni di pesi','Accuratezza 67%']}]};
