/* Lezione 20: deep learning per il testo (D. Tonini). Colori: stato nascosto PINK, parola centrale YEL, contesto BLUE, attenzione TEAL */
Object.assign(MAC,{'\\hh':col(PINK,'h')});
const EMB20=[['deep',.80,.16],['learning',.38,.42],['simplifies',.21,.82],['the',.15,.20],['process',.90,.75],['artificial',.51,.11],['intelligence',.40,.50],['supports',.15,.92],['decisions',.85,.85]];
const cos20=(a,b)=>(a[0]*b[0]+a[1]*b[1])/Math.hypot(a[0],a[1])/Math.hypot(b[0],b[1]);
INIT[20]=function(){
  /* one-hot e bag of words con frase modificabile */
  (function(){
    const h=$('#b20bow');provaTu(h,'scrivi una frase');const inp=el('input','bowin');inp.type='text';inp.value='deep learning simplifies the process of classification of the documents';
    inp.style.cssText='width:100%;font:400 1rem var(--sans);padding:.55rem .7rem;border-radius:10px;border:1.5px solid #333;background:#0b0b0b;color:#eee';h.append(inp);
    const box=el('div','wscroll');h.append(box);const o=out();h.append(o);
    function draw(){const W=inp.value.toLowerCase().replace(/[^a-zà-ù0-9' ]/gi,' ').split(/\s+/).filter(Boolean).slice(0,16),V=[...new Set(W)];
      const cw=Math.max(44,Math.min(90,560/Math.max(V.length,1))),lw=120,rh=22,top=96,Wd=lw+V.length*cw+10,Hd=top+W.length*rh+44;let s='';
      V.forEach((v,j)=>{const x=lw+j*cw+cw/2;s+='<text x="'+x+'" y="'+(top-10)+'" font-size="12.5" text-anchor="start" transform="rotate(-40 '+x+' '+(top-10)+')" style="fill:'+BLUE+'">'+v+'</text>'});
      W.forEach((w,i)=>{const y=top+i*rh;s+=tx(lw-10,y+15,w,{s:12.5,f:'#ddd',a:'end'});V.forEach((v,j)=>{const on=v===w;s+=rect(lw+j*cw+2,y+2,cw-4,rh-4,on?'rgba(255,255,0,.5)':'#121212')+tx(lw+j*cw+cw/2,y+15,on?'1':'0',{s:12,f:on?'#000':'#444',w:on?600:400})})});
      const yb=top+W.length*rh+8;s+=tx(lw-10,yb+19,'bag of words',{s:12.5,f:PINK,a:'end',w:600});
      V.forEach((v,j)=>{const c=W.filter(w=>w===v).length;s+=rect(lw+j*cw+2,yb,cw-4,28,'rgba(220,117,205,'+(.25+.25*c)+')')+tx(lw+j*cw+cw/2,yb+19,String(c),{s:14,f:'#fff',w:600})});
      box.innerHTML='<svg viewBox="0 0 '+Wd+' '+Hd+'" style="width:100%;min-width:'+Math.min(Wd,520)+'px" role="img" aria-label="Codifica one-hot">'+s+'</svg>';
      const n=W.length*V.length,ones=W.length;o.innerHTML=W.length+' parole, vocabolario di <b>'+V.length+'</b>: la matrice ha '+n+' celle e solo '+ones+' sono 1 (<b>'+fi(100*(1-ones/Math.max(n,1)),0)+'%</b> di zeri).'}
    inp.addEventListener('input',draw);draw();
  })();
  /* embedding 2D e similarità del coseno */
  (function(){
    const h=$('#b20emb');provaTu(h,'tocca una parola');let sel=7;const S=liveSvg(h,560,420,'36rem','Embedding a due dimensioni');const o=out();h.append(o);
    const L=60,R=530,T=20,B=370,X=v=>L+v*(R-L),Y=v=>B-v*(B-T);
    function draw(){let s='';[0,.2,.4,.6,.8,1].forEach(v=>s+=line(X(v),T,X(v),B,'#1a1a1a',1)+line(L,Y(v),R,Y(v),'#1a1a1a',1)+tx(X(v),B+18,fi(v,1),{s:12,f:GRAY})+tx(L-8,Y(v)+4,fi(v,1),{s:12,f:GRAY,a:'end'}));
      s+=line(L,B,R,B,'#777',1.2)+line(L,T,L,B,'#777',1.2)+tx((L+R)/2,B+38,'e₁',{s:13,f:GRAY})+tx(20,(T+B)/2,'e₂',{s:13,f:GRAY});
      const a=EMB20[sel];const sims=EMB20.map(w=>cos20([a[1],a[2]],[w[1],w[2]]));
      EMB20.forEach((w,i)=>{if(i===sel)return;const c=sims[i];s+=line(X(a[1]),Y(a[2]),X(w[1]),Y(w[2]),TEAL,Math.max(.3,(c-.3)*7),' opacity="'+clamp(c-.2,.08,1)+'"')});
      s+=line(X(0),Y(0),X(a[1]*1.15),Y(a[2]*1.15),YEL,1.2,' stroke-dasharray="4 4"');
      EMB20.forEach((w,i)=>{const on=i===sel;s+='<g class="wd" data-i="'+i+'" style="cursor:pointer"><circle cx="'+X(w[1])+'" cy="'+Y(w[2])+'" r="'+(on?9:7)+'" fill="'+(on?YEL:i<5?BLUE:PINK)+'" stroke="#000" stroke-width="2"/>'+lbl(X(w[1])+11,Y(w[2])-9,w[0],on?YEL:'#ddd',{s:13.5,a:'start',w:on?600:400})+'</g>'});
      S.set(s);S.svg.querySelectorAll('.wd').forEach(g=>g.addEventListener('click',()=>{sel=+g.dataset.i;draw()}));
      const rk=EMB20.map((w,i)=>[w[0],sims[i],i]).filter(r=>r[2]!==sel).sort((p,q)=>q[1]-p[1]);
      o.innerHTML='Più simili a «<b>'+a[0]+'</b>»: '+rk.slice(0,3).map(r=>r[0]+' '+fi(r[1],3)).join(' · ')+'. Meno simile: '+rk[rk.length-1][0]+' '+fi(rk[rk.length-1][1],3)+'.'}
    draw();
  })();
  /* finestra di Word2Vec */
  (function(){
    const h=$('#b20win');provaTu(h,'fai scorrere la finestra');const Wd='at the beginning of the lecture all the students opened their books'.split(' ');let win=2,mode='skip-gram';
    const S=liveSvg(h,700,230,'44rem','Finestra di contesto di Word2Vec');const o=out();
    const bm=['skip-gram','CBOW'].map(m=>{const b=btn(m);b.onclick=()=>{mode=m;pl.seek(0)};return b});
    let pos=0;const pl=player(h,Wd.length*1.2,t=>{pos=Math.min(Wd.length-1,Math.floor(t/1.2));draw()});
    h.append(group('variante',bm),slider('ampiezza della finestra',1,3,1,win,v=>{win=v;pl.seek(0)}),o);
    function draw(){bm.forEach(b=>press(b,b.textContent===mode));let s='',x=10;const xs=[];
      let yy=14;Wd.forEach((w,i)=>{const wd=w.length*8.2+16;if(x+wd>690){x=10;yy+=40}xs.push([x,wd]);const c=i===pos?YEL:Math.abs(i-pos)<=win?BLUE:'#333';
        s+=rect(x,yy,wd,32,i===pos?'rgba(255,255,0,.85)':Math.abs(i-pos)<=win?'rgba(88,196,221,.35)':'#141414',c)+tx(x+wd/2,yy+21,w,{s:13,f:i===pos?'#000':'#eee',w:i===pos?600:400});x+=wd+6});
      const ctx=Wd.map((w,i)=>i).filter(i=>i!==pos&&Math.abs(i-pos)<=win);
      if(mode==='skip-gram'){ctx.forEach((i,k)=>{const y=124+(k%3)*22,xq=k<3?200:460;s+=tx(xq,y,'('+Wd[pos]+'  →  '+Wd[i]+')',{s:13.5,f:'#ddd'})})}
      else s+=tx(330,136,'('+ctx.map(i=>Wd[i]).join(', ')+')  →  '+Wd[pos],{s:13.5,f:'#ddd'});
      s+=tx(10,108,'esempi da questa posizione:',{s:12,f:GRAY,a:'start'});
      let tot=0;Wd.forEach((w,i)=>{tot+=Wd.filter((v,j)=>j!==i&&Math.abs(j-i)<=win).length});
      S.set(s);o.innerHTML=mode==='skip-gram'?'Con finestra '+win+' questa frase di '+Wd.length+' parole produce <b>'+tot+'</b> coppie (centro, contesto).':'Con CBOW ogni posizione dà <b>un</b> esempio: '+Wd.length+' in tutto, ciascuno con fino a '+2*win+' parole di contesto.'}
    draw();
  })();
  /* RNN che legge una recensione */
  (function(){
    const h=$('#b20rnn');provaTu(h,'leggi parola per parola');const Wd=[['cameriere',0],['molto',0],['scortese',-1.4],['ma',0],['cibo',0],['ottimo',1.6],['e',0],['prezzi',0],['onesti',1]];let wh=.8,pos=-1;
    const S=liveSvg(h,700,250,'44rem','Rete ricorrente');const o=out();
    const pl=player(h,Wd.length*1.4,t=>{pos=t<=0?-1:Math.min(Wd.length-1,Math.floor(t/1.4));draw()});h.append(slider('peso della memoria w_h',0,1.2,.05,wh,v=>{wh=v;draw()}),o);
    function draw(){const hs=[];let hv=0;Wd.forEach(w=>{hv=Math.tanh(wh*hv+1.1*w[1]);hs.push(hv)});let s='';const dx=74;
      Wd.forEach((w,i)=>{const x=40+i*dx,on=i<=pos,c=w[1]>0?GRN:w[1]<0?RED:'#888';
        s+=tx(x,226,w[0],{s:12.5,f:on?'#eee':'#555'})+line(x,208,x,150,on?c:'#333',on?2+Math.abs(w[1]):1.2);
        const v=hs[i];s+='<circle cx="'+x+'" cy="128" r="22" fill="'+(on?(v>=0?'rgba(131,193,103,'+(.15+.85*Math.abs(v))+')':'rgba(252,98,85,'+(.15+.85*Math.abs(v))+')'):'#111')+'" stroke="'+(i===pos?YEL:'#555')+'" stroke-width="'+(i===pos?3:1.5)+'"/>';
        if(on)s+=tx(x,133,fi(v,2),{s:12,f:'#fff',w:600});if(i<Wd.length-1)s+=line(x+22,128,x+dx-22,128,i<pos?PINK:'#333',2)});
      s+=tx(10,96,'stato nascosto h',{s:12.5,f:PINK,a:'start'});
      const fin=pos===Wd.length-1,ys=sigm(3*hs[Wd.length-1]);
      if(fin){const x=40+(Wd.length-1)*dx;s+=line(x,106,x,62,PINK,2)+'<rect x="'+(x-58)+'" y="22" width="116" height="38" rx="8" fill="#141414" stroke="'+PINK+'"/>'+tx(x,46,'positivo '+fi(ys*100,0)+'%',{s:13,f:'#fff',w:600})}
      S.set(s);o.innerHTML=pos<0?'Premi play: la rete legge una parola per passo.':'Passo '+(pos+1)+': h = tanh('+fi(wh,2)+' · '+fi(pos?hs[pos-1]:0,2)+' + 1,1 · '+fi(Wd[pos][1],1)+') = <b>'+fi(hs[pos],2)+'</b>'+(fin?' → probabilità di recensione positiva <b>'+fi(ys*100,0)+'%</b>. '+(wh<.3?'Con poca memoria «scortese» è dimenticato.':'«scortese» pesa ancora, attenuato.'):'')}
    draw();
  })();
  /* gradiente che svanisce o esplode */
  (function(){
    const h=$('#b20vg');provaTu(h,'cambia |w_h|');let w=.8;const S=liveSvg(h,640,220,'40rem','Gradiente che svanisce');const o=out();h.append(slider('|w_h|',.5,1.5,.01,w,v=>{w=v;draw()}),o);
    function draw(){let s='';const L=50,B=180,T=16,N=20,bw=26,lo=-6,hi=6,Y=v=>B-(v-lo)/(hi-lo)*(B-T);
      [-6,-3,0,3,6].forEach(v=>s+=line(L,Y(v),L+N*(bw+3),Y(v),v?'#1d1d1d':'#555',1)+tx(L-8,Y(v)+4,'10'+(v?'<tspan dy="-6" font-size="10">'+String(v).replace('-','−')+'</tspan>':'⁰'),{s:12,f:GRAY,a:'end'}));
      for(let k=1;k<=N;k++){const v=Math.pow(w,k),lv=clamp(Math.log10(v),lo,hi),x=L+(k-1)*(bw+3);s+=rect(x,Math.min(Y(lv),Y(0)),bw,Math.abs(Y(lv)-Y(0)),w<1?BLUE:w>1?RED:GRN)}
      s+=tx(L+N*(bw+3)/2,B+30,'passi all\'indietro k (da 1 a 20), scala logaritmica',{s:12.5,f:GRAY});S.set(s);
      o.innerHTML='Dopo 20 passi il contributo è |w_h|²⁰ = <b>'+(Math.pow(w,20)<1e-3||Math.pow(w,20)>1e4?Math.pow(w,20).toExponential(1).replace('.',',').replace('e','·10^'):fi(Math.pow(w,20),3))+'</b>: '+(w<.97?'<span style="color:var(--blue)">svanisce</span>, la rete non impara dalle parole lontane.':w>1.03?'<span style="color:var(--red)">esplode</span>, l\'addestramento diventa instabile.':'resta stabile solo in un intervallo strettissimo.')}
    draw();
  })();
  /* cella LSTM semplificata */
  (function(){
    const h=$('#b20lstm');provaTu(h,'regola il cancello di oblio');let f=.95,ig=.5;const S=liveSvg(h,640,220,'40rem','Memoria della cella');const o=out();
    h.append(slider('cancello di oblio f',0,1,.01,f,v=>{f=v;draw()}),slider('cancello di input i',0,1,.01,ig,v=>{ig=v;draw()}),o);
    const X=[2,0,0,0,0,0,0,0,0,0,0,0];
    function draw(){let c=0,hr=0;const cs=[],rs=[];X.forEach(x=>{c=f*c+ig*x;cs.push(c);hr=Math.tanh(.4*hr+x);rs.push(hr)});let s='';const L=50,B=180,T=20,w=46,Y=v=>B-v/2*(B-T);
      [0,1,2].forEach(v=>s+=line(L,Y(v),L+X.length*w,Y(v),'#1d1d1d',1)+tx(L-8,Y(v)+4,String(v),{s:12,f:GRAY,a:'end'}));
      X.forEach((x,i)=>{const xx=L+i*w;s+=rect(xx+6,Y(cs[i]),16,B-Y(cs[i]),TEAL)+rect(xx+24,Y(rs[i]),16,B-Y(rs[i]),'#777')+tx(xx+23,B+18,x?'INFO':'·',{s:11.5,f:x?YEL:GRAY})});
      s+=rect(L+X.length*w-190,T-6,12,12,TEAL)+tx(L+X.length*w-172,T+4,'memoria della cella c',{s:12,f:'#ddd',a:'start'})+rect(L+X.length*w-190,T+12,12,12,'#777')+tx(L+X.length*w-172,T+22,'RNN semplice',{s:12,f:'#ddd',a:'start'});
      S.set(s);o.innerHTML='Al 12º passo la cella conserva <b>'+fi(cs[cs.length-1]/Math.max(cs[0],1e-9)*100,0)+'%</b> dell\'informazione iniziale (f¹¹ = '+fi(Math.pow(f,11),3)+'); la RNN semplice il <b>'+fi(Math.abs(rs[rs.length-1])/Math.abs(rs[0])*100,1)+'%</b>.'}
    draw();
  })();
  /* attenzione */
  (function(){
    const h=$('#b20att');provaTu(h,'tocca una parola');const Wd='I arrived at the bank after crossing the river'.split(' ');let sel=4;
    const A={4:[.03,.06,.04,.04,.25,.04,.12,.04,.38],8:[.02,.04,.03,.06,.3,.03,.24,.1,.18],1:[.3,.22,.12,.04,.14,.05,.05,.03,.05],6:[.04,.08,.03,.04,.12,.09,.2,.07,.33]};
    const att=i=>{if(A[i])return A[i];const r=Wd.map((w,j)=>j===i?3:1/(1+Math.abs(j-i)));const z=r.reduce((a,b)=>a+b,0);return r.map(v=>v/z)};
    const S=liveSvg(h,700,232,'44rem','Attenzione');const o=out();h.append(o);
    function draw(){let s='',x=10;const xs=[];Wd.forEach(w=>{const wd=w.length*9+22;xs.push(x+wd/2);x+=wd+8});const a=att(sel);
      Wd.forEach((w,i)=>{const cx=xs[i],v=a[i];s+='<path d="M'+xs[sel]+' 92 Q'+(xs[sel]+cx)/2+' '+(56-50*v)+' '+cx+' 92" fill="none" stroke="'+TEAL+'" stroke-width="'+(1+v*14)+'" opacity="'+(.15+v*2)+'"/>';
        s+=rect(cx-20,206-v*200,40,v*200,TEAL)+tx(cx,222,fi(v*100,0)+'%',{s:12,f:GRAY})});
      Wd.forEach((w,i)=>{const wd=w.length*9+22;s+='<g class="wa" data-i="'+i+'" style="cursor:pointer">'+rect(xs[i]-wd/2,94,wd,30,i===sel?'rgba(255,255,0,.85)':'#151515',i===sel?YEL:'#444',' rx="6"')+tx(xs[i],114,w,{s:14,f:i===sel?'#000':'#eee',w:i===sel?600:400})+'</g>'});
      S.set(s);S.svg.querySelectorAll('.wa').forEach(g=>g.addEventListener('click',()=>{sel=+g.dataset.i;draw()}));
      const k=a.map((v,j)=>[v,j]).filter(p=>p[1]!==sel).sort((p,q)=>q[0]-p[0])[0];o.innerHTML='«<b>'+Wd[sel]+'</b>» guarda soprattutto «'+Wd[k[1]]+'» ('+fi(k[0]*100,0)+'%).'+(sel===4?' È «river» a dire che «bank» è la riva, non la banca.':'')}
    draw();
  })();
};
EX['20a']=()=>({q:'Nella frase delle slide «deep learning simplifies the process of classification of the documents», quante parole ci sono e quante parole diverse (dimensione del vocabolario)?',
  f:[{l:'parole',a:10,t:0},{l:'vocabolario',a:8,t:0}],h:'«the» e «of» compaiono due volte ciascuna.',s:'10 parole, 8 diverse: la matrice one-hot è 10 × 8, con 10 uni e 70 zeri; nella bag of words «the» e «of» valgono 2.'});
EX['20b']=()=>({q:'Con i vettori a due dimensioni delle slide, simplifies = (0,21; 0,82), supports = (0,15; 0,92), deep = (0,80; 0,16). Calcola la similarità del coseno fra simplifies e supports, e fra deep e supports.',
  f:[{l:'simplifies-supports',a:.996,t:.003},{l:'deep-supports',a:.351,t:.003}],h:'Prodotto scalare diviso per il prodotto delle lunghezze; ‖v‖ = √(v₁² + v₂²).',
  s:'simplifies·supports = 0,0315 + 0,7544 = 0,7859; lunghezze 0,8465 e 0,9322; coseno 0,996. deep·supports = 0,12 + 0,1472 = 0,2672; lunghezze 0,8158 e 0,9322; coseno 0,351. Verbi di significato vicino, vettori quasi paralleli.'});
EX['20c']=()=>({q:'Una frase di 6 parole, skip-gram con finestra 2 (due parole per lato). Quante coppie (centro, contesto) produce?',
  f:[{l:'coppie',a:18,t:0}],h:'Le parole agli estremi hanno meno vicini: conta posizione per posizione.',s:'Vicini per posizione: 2, 3, 4, 4, 3, 2, in tutto 18 coppie.'});
QZ['20a']=()=>[{q:'«La terapia ha fermato l\'aggravarsi della malattia» e «la gravità della malattia ha fermato la terapia» usano quasi le stesse parole. Quale requisito mostrano?',
  o:['La lunghezza variabile delle sequenze','L\'importanza dell\'ordine delle parole','La polisemia','Il bisogno di dati etichettati'],a:1,e:'Con le stesse parole in ordine diverso il significato si rovescia: una bag of words non vedrebbe differenza.',h:'Che cosa cambia fra le due frasi?'}];
QZ['20b']=()=>[{q:'Perché Word2Vec rappresenta male la parola «batteria»?',o:['Perché è una parola rara','Perché dà un solo vettore per parola, uguale in ogni frase: una media dei cinque significati','Perché non sa leggere l\'italiano','Perché usa la codifica one-hot'],a:1,
  e:'Gli embedding statici non dipendono dal contesto; quelli contestuali (LSTM, ELMo, BERT) calcolano un vettore diverso per ogni frase.',h:'Statico o contestuale?'}];
QZ['20']=()=>[
  {q:'Un modello legge un elettrocardiogramma e risponde «aritmia». Che tipo di compito è?',o:['Uno a molti','Molti a uno','Molti a molti sincrono','Molti a molti asincrono'],a:1,e:'Una sequenza in ingresso, un\'etichetta sola in uscita.',h:'Conta input e output.'},
  {q:'Quali sono i due difetti principali della codifica one-hot?',o:['È lenta e imprecisa','È sparsa ed enorme, e non dice nulla delle relazioni fra parole','Funziona solo in inglese','Non conta le ripetizioni'],a:1,e:'Ogni colonna è indipendente: «film» e «story» sono distanti quanto «film» e «bugs».',h:'Guarda la percentuale di zeri nel laboratorio.'},
  {q:'Che cosa dice l\'ipotesi distribuzionale?',o:['Le parole frequenti sono le più importanti','Il significato di una parola si ricava dalle parole che le compaiono spesso vicino','Le parole si distribuiscono a caso nei testi','Ogni parola ha un solo significato'],a:1,e:'«Conoscerai una parola dalla compagnia che frequenta» (Firth, 1957): è la base di Word2Vec.',h:'Pensa a birra e vino.'},
  {q:'Quale variante di Word2Vec prevede le parole di contesto a partire dalla parola centrale?',o:['CBOW','Skip-gram','BERT','LSTM'],a:1,e:'Skip-gram: centro → contesto; CBOW: contesto → centro.',h:'Guarda le coppie nel laboratorio.'},
  {q:'Perché una RNN semplice fatica a ricordare parole lontane?',o:['Perché ha troppi pesi','Perché lo stato nascosto è riscritto a ogni passo e il gradiente, moltiplicato sempre per lo stesso peso, svanisce o esplode','Perché non usa la tangente iperbolica','Perché legge le frasi al contrario'],a:1,
   e:'Le LSTM aggiungono una memoria separata regolata da cancelli proprio per questo.',h:'Ricorda il grafico con |w_h|.'},
  {q:'Nella frase «I arrived at the bank after crossing the river», come fa un Transformer a capire che «bank» è la riva?',o:['Guarda solo la parola precedente','Assegna punteggi di attenzione a tutte le parole, e «river» ottiene il più alto','Cerca la parola in un dizionario','Usa la frequenza della parola nel corpus'],a:1,
   e:'I punteggi pesano una media delle rappresentazioni delle altre parole: il contesto entra nel nuovo vettore di «bank».',h:'Pensa al laboratorio dell\'attenzione.'},
  {q:'Un\'azienda vuole adattare un LLM ai propri dati e tenerlo sui propri server, accettando costi di gestione. Quale tipo di modello è più adatto?',o:['Chiuso, via API','Aperto (pesi aperti o open source)','Nessuno: gli LLM non si adattano','Solo BERT'],a:1,
   e:'I modelli aperti permettono fine-tuning e uso locale; il prezzo è la gestione. Quelli chiusi sono semplici ma offrono poco controllo.',h:'Rileggi la tabella sull\'accesso.'}
];
MAPPA[20]={c:'Come fa una rete a capire una frase?',r:[
  {t:'Sequenze',c:BLUE,v:['Contesto, ordine, lunghezza','Uno a molti, molti a uno, molti a molti','Polisemia: «batteria»']},
  {t:'Rappresentare',c:YEL,v:['One-hot: sparsa','Embedding: densi, vicini se simili','Similarità del coseno']},
  {t:'Word2Vec',c:GRN,v:['Ipotesi distribuzionale','CBOW e skip-gram','Auto-supervisionato, statico']},
  {t:'RNN e LSTM',c:PINK,v:['Stato nascosto, pesi condivisi','Gradiente che svanisce','LSTM: cancelli e memoria lunga']},
  {t:'Transformer',c:TEAL,v:['Attenzione: bank guarda river','Tutto in parallelo','Encoder, decoder, entrambi']},
  {t:'LLM',c:ORG,v:['Preaddestrati, fine-tuning','Chiusi, pesi aperti, open source','Flessibilità contro facilità']}]};
