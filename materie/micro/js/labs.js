/* Microeconomia: sfide «Ora tocca a te» ed esercizi «Calcola tu» delle lezioni 1-12 (dicembre 2026).
   LAB[N] parte dopo INIT[N], quando la lezione N si apre la prima volta; ogni sfida si monta in <div class="w" id="labN">.
   Persone, clienti e numeri delle sfide sono inventati o estratti a caso, e ogni didascalia lo dice.
   Tutto sta dentro una funzione: i nomi di questo file non si scontrano con quelli delle lezioni. */
(function(){
/* riga della sfida: obiettivo e stella quando è superata (resta salvata nel browser), coriandoli */
function sfida(host,id,goal){
  const tag=el('div','labtag','Sfida · '+goal),star=el('b','sfok');tag.append(star);host.append(tag);
  const key='sfida|micro|'+id;try{if(localStorage.getItem(key)==='1')star.textContent='★'}catch(e){}
  return ()=>{star.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}festaStella(host)};
}
/* generatore pseudo-casuale con seme: a ogni visita le stesse partite, nello stesso ordine */
const rnd=seed=>{let s=seed>>>0||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const shuffle=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SVGNS='http://www.w3.org/2000/svg';
const svgEl=(w,h,cls,label)=>{const s=document.createElementNS(SVGNS,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('class',cls);s.setAttribute('role','img');s.setAttribute('aria-label',label);return s};
const t3=v=>v.toFixed(3).replace('.','{,}');/* tre decimali, per le formule */
const eur=v=>(v<-.004?'−':'')+Math.abs(v).toFixed(2).replace('.',',');/* euro con due decimali */
const ok=t=>'<span class="ok">'+t+'</span>',ko=t=>'<span class="bad">'+t+'</span>';

/* ===== Lezione 1: dai un'utilità a tre persone di cui conosci pochi confronti ===== */
LAB[1]=function(){
  const h=$('#lab1');if(!h)return;
  const win=sfida(h,'utilita','dai un\'utilità che rappresenti le preferenze di tre persone');
  const head=el('div','pick'),stm=el('div','labst'),o=out(),row=el('div','ctl');
  const chk=btn('Controlla');chk.classList.add('solid');const nx=btn('Prossima persona');row.append(chk,nx);
  const W=440,H=262,X0=104,DX=70,Y0=214,DY=40;
  const svg=svgEl(W,H,'labgrid','Scala dei valori di u: tocca una casella per dare a un\'alternativa quel valore');
  h.append(head,stm,svg,row,o);
  const SIZES=[[1,1,1,1],[1,2,1,1],[2,1,2]];let round=0,P,u,done=false;
  function make(){
    const r=rnd(101+round*7919),sizes=SIZES[round%3],n=sizes.reduce((a,b)=>a+b,0),items='abcde'.slice(0,n).split('');
    const al=shuffle(items,r);let k=0;const lev=sizes.map(s=>al.slice(k,k+=s));/* lev[0] è il gruppo migliore */
    const st=[];
    lev.forEach(g=>{for(let i=1;i<g.length;i++)st.push(r()<.5?[g[i-1],'\\ind',g[i]]:[g[i],'\\ind',g[i-1]])});
    for(let i=0;i+1<lev.length;i++)st.push([lev[i][Math.floor(r()*lev[i].length)],'\\spf',lev[i+1][Math.floor(r()*lev[i+1].length)]]);
    P={n,lev,items,st:shuffle(st,r)};u={};items.forEach(x=>u[x]=3);done=false;
    head.innerHTML='Persona '+(round%3+1)+' di 3. Le sole risposte che conosci:';
    stm.innerHTML=P.st.map(s=>'<span>'+K(s.join(' '))+'</span>').join('');
    o.innerHTML='Per transitività bastano a ordinare tutte le alternative. Tocca la scala per dare a ciascuna un valore di '+K('\\uu')+', poi premi «Controlla».';
    chk.disabled=false;nx.hidden=true;draw();
  }
  const rank=x=>P.lev.findIndex(g=>g.includes(x));/* 0 = gruppo migliore */
  const X=i=>X0+DX*i+(5-P.n)*DX/2,Y=k=>Y0-(k-1)*DY;
  function draw(){
    let s='';
    for(let k=1;k<=5;k++)s+='<line x1="'+(X(0)-30)+'" x2="'+(X(P.n-1)+30)+'" y1="'+Y(k)+'" y2="'+Y(k)+'" stroke="#2b2b2b"/>'+tx(X(0)-50,Y(k)+5,String(k),{s:14,f:'#8c8c8c'});
    s+=tx(X(0)-50,Y(5)-26,'u',{s:19,i:true,f:YEL});
    P.items.forEach((x,i)=>{s+='<line x1="'+X(i)+'" x2="'+X(i)+'" y1="'+(Y(5)-14)+'" y2="'+(Y(1)+14)+'" stroke="#1f1f1f" stroke-width="22" stroke-linecap="round"/>';
      s+=tx(X(i),H-8,x,{s:16,i:true,f:'#8c8c8c'})+'<circle cx="'+X(i)+'" cy="'+Y(u[x])+'" r="15" fill="'+YEL+'"/>'+tx(X(i),Y(u[x])+6,x,{s:17,i:true,w:600,f:'#000'})});
    svg.innerHTML=s;
  }
  svg.addEventListener('pointerdown',e=>{if(done)return;const [x,y]=svgPoint(svg,e,W,H);
    const i=Math.round((x-X(0))/DX),k=Math.round((Y0-y)/DY)+1;if(i<0||i>=P.n||k<1||k>5)return;
    u[P.items[i]]=k;draw();o.innerHTML='Ora '+K('\\uu('+P.items[i]+') = '+k)+'. Quando hai sistemato tutte le alternative, premi «Controlla».'});
  chk.onclick=()=>{
    const stated=new Set(P.st.map(s=>[s[0],s[2]].sort().join('')));
    const pairs=[];for(let i=0;i<P.n;i++)for(let j=i+1;j<P.n;j++)pairs.push([P.items[i],P.items[j]]);
    pairs.sort((p,q)=>(stated.has(q.join(''))?1:0)-(stated.has(p.join(''))?1:0));/* prima i confronti scritti */
    for(const [x,y] of pairs){const rx=rank(x),ry=rank(y),need=rx===ry?0:rx<ry?1:-1,have=Math.sign(u[x]-u[y]);if(need===have)continue;
      const [hi,lo]=need>=0?[x,y]:[y,x],rel=need===0?hi+' \\ind '+lo:hi+' \\spf '+lo;
      const why=stated.has([x,y].sort().join(''))?'Fra le risposte c\'è '+K(rel):'Non è scritto, ma per transitività vale '+K(rel);
      o.innerHTML=ko('Non ancora.')+' '+why+', quindi serve '+K(need===0?'\\uu('+hi+') = \\uu('+lo+')':'\\uu('+hi+') \\gt \\uu('+lo+')')+'. Ora hai '+K('\\uu('+x+') = '+u[x])+' e '+K('\\uu('+y+') = '+u[y])+'.';return}
    done=true;chk.disabled=true;
    const order=P.lev.map(g=>g.join(' \\ind ')).join(' \\spf ');
    o.innerHTML=ok('Giusto!')+' La tua '+K('\\uu')+' rappresenta '+K(order)+'. Qualunque altra scelta di numeri nello stesso ordine andrebbe bene lo stesso.';
    if(round%3===2){win();o.innerHTML+=' Tre persone su tre.';nx.textContent='Altre tre persone'}else nx.textContent='Prossima persona';
    nx.hidden=false};
  nx.onclick=()=>{round++;make()};
  make();
};
EX['1a']=()=>({q:'Con 20 alternative, quante coppie di alternative diverse bisogna confrontare per scrivere tutta una preferenza? E con 4 alternative, quante sono le relazioni di preferenza senza pareggi fra alternative diverse, cioè i modi di metterle in fila?',
  f:[{l:'coppie con 20 alternative',a:190,t:0},{l:'ordini di 4 alternative',a:24,t:0}],
  h:'Le coppie di \\(n\\) oggetti diversi, senza contare l\'ordine, sono \\(n(n-1)/2\\). Per mettere in fila 4 alternative scegli la prima, poi la seconda fra quelle rimaste, e così via.',
  s:'\\(20 \\cdot 19/2 = 190\\). In fila: \\(4 \\cdot 3 \\cdot 2 \\cdot 1 = 24\\) ordini, per esempio \\(c \\spf a \\spf d \\spf b\\).'});
EX['1b']=()=>({q:'Nella sala del libro, 40 file per 50 colonne, l\'utilità della spettatrice è \\(\\uu(x) = 50\\,r(x) - c(x) + 1\\). Quanto vale per il posto in fila 12, colonna 7? E per il posto in ultima fila, colonna 50?',
  f:[{l:'fila 12, colonna 7',a:594,t:0},{l:'fila 40, colonna 50',a:1951,t:0}],
  h:'Sostituisci \\(r\\) e \\(c\\) nella formula: ogni fila vale 50, ogni colonna toglie 1.',
  s:'\\(50 \\cdot 12 - 7 + 1 = 594\\) e \\(50 \\cdot 40 - 50 + 1 = 1951\\). Il secondo è il posto peggiore dell\'ultima fila, eppure batte ogni posto della fila 39, che arriva al più a \\(50 \\cdot 39 - 1 + 1 = 1950\\): la fila comanda.'});

/* ===== Lezione 2: la pompa di denaro, dal lato del commerciante ===== */
LAB[2]=function(){
  const h=$('#lab2');if(!h)return;
  const win=sfida(h,'pompa','spilla 6 dollari al cliente in non più di 7 offerte');
  const kind=el('div','pick'),T=el('div','labst'),state=el('div','labhold'),row=el('div','ctl'),o=out(),row2=el('div','ctl');
  const nb=btn('Nuovo cliente'),rb=btn('Prova con un cliente razionale');row2.append(nb,rb);
  h.append(kind,T,state,row,o,row2);
  const IT=['a','b','c','d'],MAX=7,GOAL=6;let seed=11,ch,ord,hold,cash,used,rational,over;
  const key=(x,y)=>[x,y].sort().join('');
  function make(rat){rational=rat;const r=rnd(seed++*977+3);ord=shuffle(IT,r);/* ord[0] è la migliore */
    ch={};for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ch[key(ord[i],ord[j])]=ord[i];
    /* il cliente non razionalizzabile sceglie al contrario fra la prima e la terza: le prime tre girano in tondo */
    if(!rat)ch[key(ord[0],ord[2])]=ord[2];
    hold=IT[Math.floor(r()*4)];if(rat&&hold===ord[0])hold=ord[3];cash=0;used=0;over=false;
    kind.innerHTML=rat?'Cliente razionale. Le sue scelte dalle coppie:':'Le scelte del cliente dalle coppie:';
    T.innerHTML=Object.keys(ch).sort().map(k=>'<span>'+K('\\cf(\\{'+k[0]+','+k[1]+'\\}) = '+ch[k])+'</span>').join('');
    o.innerHTML=rat?'Questo cliente ha una preferenza vera: '+K(ord.join(' \\spf '))+'. Prova a spillargli più dollari che puoi.'
      :'Offrigli un oggetto al posto di quello che ha in mano: se dalla coppia sceglie il tuo, fa cambio e ti paga un dollaro.';
    draw()}
  function draw(){
    state.innerHTML='<span>In mano <b class="labchip">'+hold+'</b></span><span>Dollari spillati <b>'+cash+'</b></span>'+(rational?'':'<span>Offerte <b>'+used+' / '+MAX+'</b></span>');
    row.innerHTML='';IT.filter(x=>x!==hold).forEach(x=>{const b=btn('Offri <i>'+x+'</i>',true);b.disabled=over;b.onclick=()=>offer(x);row.append(b)});
    renderMath(state)}
  function offer(x){if(over)return;used++;const c=ch[key(hold,x)],was=hold,pair=K('\\{'+[was,x].sort().join(',')+'\\}');let m;
    if(c===x){hold=x;cash++;m=ok('Accetta.')+' Da '+pair+' sceglie '+K(x)+': ti dà '+K(was)+' e un dollaro.'}
    else m=ko('Rifiuta.')+' Da '+pair+' sceglie '+K(was)+(rational&&was===ord[0]?': ha in mano la sua alternativa migliore, e non la cede per nulla.':': offerta sprecata.');
    if(!rational&&cash>=GOAL){over=true;win();m+=' '+GOAL+' dollari in '+used+' offerte. E il giro potrebbe continuare all\'infinito: le scelte dalle coppie girano in tondo, quindi qualunque cosa il cliente scelga dall\'insieme dei tre oggetti del giro, la proprietà α salta.'}
    else if(!rational&&used>=MAX){over=true;m+=' Offerte finite: hai spillato '+cash+(cash===1?' dollaro.':' dollari.')+' Cerca nella tabella il giro in tondo e riprova con «Nuovo cliente».'}
    else if(rational&&hold===ord[0])m+=' Con una preferenza vera gli scambi finiscono presto: al più tre, poi il cliente si ferma sulla sua alternativa migliore.';
    o.innerHTML=m;draw()}
  nb.onclick=()=>make(false);rb.onclick=()=>make(true);
  make(false);
};
EX['2a']=()=>({q:'Con 4 alternative, quanti sono i problemi di scelta con almeno due elementi? E quante funzioni di scelta diverse esistono?',
  f:[{l:'problemi di scelta',a:11,t:0},{l:'funzioni di scelta',a:20736,t:0}],
  h:'I problemi sono i sottoinsiemi con almeno due elementi: le coppie, le terne e l\'insieme intero. La funzione di scelta sceglie un elemento da ciascuno, indipendentemente dagli altri.',
  s:'Problemi: \\(6 + 4 + 1 = 11\\). Funzioni di scelta: \\(2^6 \\cdot 3^4 \\cdot 4 = 64 \\cdot 81 \\cdot 4 = 20\\,736\\). Di queste solo 24 sono razionalizzabili, una per ogni modo di mettere in fila le quattro alternative.'});
EX['2b']=()=>({q:'Riprendi i quattro candidati, con \\(\\vv(a) = -1\\), \\(\\vv(b) = -2\\), \\(\\vv(c) = 1\\), \\(\\vv(d) = 3\\), esaminati in ordine alfabetico. Qual è la valutazione \\(\\vv\\) del candidato assunto da \\(\\{a,b,c,d\\}\\) con aspirazione \\(\\vs = 2\\)? E di quello assunto da \\(\\{a,b\\}\\) con \\(\\vs = 0\\)?',
  f:[{l:'da {a,b,c,d}, aspirazione 2',a:3,t:0},{l:'da {a,b}, aspirazione 0',a:-2,t:0}],
  h:'Scorri i candidati in ordine alfabetico e fermati al primo con \\(\\vv \\ge \\vs\\). Se nessuno ci arriva, si prende l\'ultimo dell\'insieme.',
  s:'Con \\(\\vs = 2\\) il primo che ci arriva è \\(d\\), con \\(\\vv(d) = 3\\). Da \\(\\{a,b\\}\\) con \\(\\vs = 0\\) nessuno è soddisfacente: si prende l\'ultimo esaminato, \\(b\\), con \\(\\vv(b) = -2\\).'});

/* ===== Lezione 3: trova v(b) facendo domande, poi prevedi una scelta ===== */
LAB[3]=function(){
  const h=$('#lab3');if(!h)return;
  const win=sfida(h,'marta','trova in 7 domande il peso che rende Marta indifferente, poi prevedi una sua scelta');
  const lg=legend([[ORG,'preferisce '+K('[b]')+' certo','dot'],[BLUE,'preferisce la miscela','dot'],[YEL,'indifferente','dot']]);
  const W=520,H=120,XL=50,XR=470,Y=50,svg=svgEl(W,H,'labseg','Segmento delle miscele fra c e a, con le domande già fatte');
  let al=.5;const sl=slider('peso '+K('\\alf')+' su '+K('a'),0,1,0.01,.5,v=>{al=v;draw()});
  const step=d=>{al=Math.round(Math.min(1,Math.max(0,al+d))*100)/100;sl.set(al);draw()};
  const mi=btn('−0,01'),pl=btn('+0,01'),ask=btn('Chiedi a Marta');ask.classList.add('solid');mi.onclick=()=>step(-.01);pl.onclick=()=>step(.01);
  const row=el('div','ctl');row.append(mi,pl,ask);
  const o=out(),q2=el('div','ctl'),again=btn('Nuova Marta');
  h.append(lg,svg,sl,row,o,q2);
  let seed=5,vb,hist,phase;
  const X=a=>XL+(XR-XL)*a,br=t=>'[<tspan font-style="italic">'+t+'</tspan>]';
  function make(){const r=rnd(seed++*313+29);vb=Math.round((.12+.76*r())*100)/100;hist=[];phase=1;q2.innerHTML='';ask.disabled=false;sl.hidden=false;mi.hidden=pl.hidden=false;al=.5;sl.set(.5);
    o.innerHTML='Marta rispetta continuità e indipendenza, quindi ha un\'utilità attesa. Preferisce '+K('[a]')+' a '+K('[b]')+' e '+K('[b]')+' a '+K('[c]')+', con '+K('\\vv(a) = 1')+' e '+K('\\vv(c) = 0')+'. Scegli un peso e chiedile se preferisce '+K('[b]')+' certo oppure '+K('\\alf \\cdot a \\oplus (1-\\alf) \\cdot c')+'.';draw()}
  function draw(){let s='<line x1="'+XL+'" x2="'+XR+'" y1="'+Y+'" y2="'+Y+'" stroke="#fff" stroke-width="2"/>';
    s+=tx(XL,Y+30,br('c'),{s:16,serif:true})+tx(XR,Y+30,br('a'),{s:16,serif:true})+tx(XL,Y+50,'α = 0',{s:12,f:'#8c8c8c'})+tx(XR,Y+50,'α = 1',{s:12,f:'#8c8c8c'});
    hist.forEach(([a,ans])=>{s+='<line x1="'+X(a)+'" x2="'+X(a)+'" y1="'+(Y-13)+'" y2="'+(Y+13)+'" stroke="'+(ans<0?ORG:ans>0?BLUE:YEL)+'" stroke-width="3"/>'});
    if(phase===1)s+='<circle cx="'+X(al)+'" cy="'+Y+'" r="8" fill="'+TEAL+'"/>'+tx(X(al),Y-20,fmt(al),{s:14,f:TEAL});
    else s+='<circle cx="'+X(vb)+'" cy="'+Y+'" r="8" fill="'+YEL+'"/>'+tx(X(vb),Y-20,'v(b) = '+fmt(vb),{s:14,f:YEL});
    svg.innerHTML=s}
  ask.onclick=()=>{if(phase!==1)return;const d=Math.round((al-vb)*100),ans=Math.sign(d);hist.push([al,ans]);const n=hist.length,a=K('\\alf = '+tn(al));
    if(ans<0)o.innerHTML='Domanda '+n+'. Con '+a+' Marta preferisce '+K('[b]')+' certo: la miscela dà '+K('a')+' troppo di rado. Il peso giusto è più alto.';
    else if(ans>0)o.innerHTML='Domanda '+n+'. Con '+a+' Marta preferisce la miscela. Il peso giusto è più basso.';
    else{phase=2;ask.disabled=true;sl.hidden=true;mi.hidden=pl.hidden=true;
      const msg=ok('Indifferente!')+' Con '+a+' la miscela vale '+K('\\alf \\cdot 1 + (1-\\alf) \\cdot 0 = \\alf')+', quindi '+K('\\vv(b) = '+tn(vb))+'.';
      if(n>7){o.innerHTML=msg+' Ma ti sono servite '+n+' domande: dimezzando ogni volta l\'intervallo che resta ne bastano 7.';q2.innerHTML='';q2.append(again)}
      else predict(msg+' Trovato in '+n+(n===1?' domanda':' domande')+'. Ora usa ciò che sai.')}
    draw()};
  function predict(msg){const r=rnd(seed*71+5);let p,q;
    const lot=()=>{for(;;){const x=Math.floor(r()*11),y=Math.floor(r()*(11-x)),w=[x/10,y/10,(10-x-y)/10];if(w.filter(v=>v>0).length>=2)return w}};
    const U=w=>w[0]+w[1]*vb;
    /* una delle due lotterie ha più a e anche più c dell'altra: senza v(b) non si sa quale vince */
    for(let t=0;t<500;t++){p=lot();q=lot();if((p[0]-q[0])*(p[2]-q[2])>0&&Math.abs(U(p)-U(q))>=.05)break}
    const v=w=>'('+w.map(tn).join(';\\ ')+')';
    o.innerHTML=msg+' Fra '+K('\\Lp = '+v(p))+' e '+K('\\Lq = '+v(q))+', vettori di probabilità su '+K('a, b, c')+', quale sceglie Marta?';
    q2.innerHTML='';[['Sceglie p',1],['Sceglie q',-1]].forEach(([t,s])=>{const b=btn(t);b.onclick=()=>{
      const up=U(p),uq=U(q),good=Math.sign(up-uq)===s,res=K('\\UU(\\Lp) = '+t3(up))+' e '+K('\\UU(\\Lq) = '+t3(uq));
      q2.innerHTML='';
      if(good){win();o.innerHTML=ok('Esatto.')+' '+res+'. Una delle due dava più spesso '+K('a')+', l\'altra più spesso '+K('c')+': per decidere serviva proprio '+K('\\vv(b)')+'. È la costruzione di '+K('\\vv')+' della lezione.'}
      else o.innerHTML=ko('No.')+' '+res+'. Moltiplica ogni probabilità per il '+K('\\vv')+' del suo premio e somma.';
      q2.append(again);renderMath(o)};q2.append(b)})}
  again.onclick=make;
  make();
};
EX['3a']=()=>({q:'Con \\(\\Lp = 0{,}5 \\cdot W \\oplus 0{,}5 \\cdot L\\) e \\(\\Lq = 0{,}1 \\cdot W \\oplus 0{,}6 \\cdot D \\oplus 0{,}3 \\cdot L\\), calcola la lotteria composta \\(0{,}4 \\cdot \\Lp \\oplus 0{,}6 \\cdot \\Lq\\): con quale probabilità dà vittoria, pareggio e sconfitta?',
  f:[{l:'vittoria W',a:.26,t:.005},{l:'pareggio D',a:.36,t:.005},{l:'sconfitta L',a:.38,t:.005}],
  h:'Ogni premio ha probabilità \\(0{,}4\\) per la sua probabilità in \\(\\Lp\\), più \\(0{,}6\\) per la sua probabilità in \\(\\Lq\\).',
  s:'\\(W\\): \\(0{,}4 \\cdot 0{,}5 + 0{,}6 \\cdot 0{,}1 = 0{,}26\\). \\(D\\): \\(0{,}6 \\cdot 0{,}6 = 0{,}36\\). \\(L\\): \\(0{,}4 \\cdot 0{,}5 + 0{,}6 \\cdot 0{,}3 = 0{,}38\\). La somma fa 1, come deve.'});
EX['3b']=()=>({q:'Nelle domande di Allais fissa \\(\\vv(0) = 0\\), \\(\\vv(4000) = 1\\) e \\(\\vv(3000) = 0{,}9\\). Calcola l\'utilità attesa di \\(R_1 = 0{,}25 \\cdot [3000] \\oplus 0{,}75 \\cdot [0]\\) e di \\(L_2 = 0{,}8 \\cdot [4000] \\oplus 0{,}2 \\cdot [0]\\).',
  f:[{l:'U(R₁)',a:.225,t:.005},{l:'U(L₂)',a:.8,t:.005}],
  h:'L\'utilità attesa è la somma, premio per premio, della probabilità per il valore di \\(\\vv\\).',
  s:'\\(\\UU(R_1) = 0{,}25 \\cdot 0{,}9 = 0{,}225\\), più di \\(\\UU(L_1) = 0{,}2\\). \\(\\UU(L_2) = 0{,}8\\), meno di \\(\\UU(R_2) = 0{,}9\\). Con \\(\\vv(3000) = 0{,}9\\), sopra la soglia 0,8, l\'utilità attesa sceglie \\(R_1\\) e \\(R_2\\): una delle due coppie coerenti.'});

/* ===== Lezione 4: vendi una polizza a tre clienti con atteggiamenti diversi verso il rischio ===== */
LAB[4]=function(){
  const h=$('#lab4');if(!h)return;
  const GOAL=6.5,MAXO=4,LOSS=7.5;
  const win=sfida(h,'polizza','guadagna almeno 6,50 euro di profitto atteso con le tre polizze');
  const CL=[{n:'Alice',a:'ad Alice',v:Math.log,tex:'\\ln z',f:true},{n:'Sara',a:'a Sara',v:Math.sqrt,tex:'\\sqrt z',f:true},{n:'Carlo',a:'a Carlo',v:z=>z,tex:'z',f:false}];
  const EU=c=>.9*c.v(100)+.1*c.v(25);
  /* equivalente certo: la somma sicura con la stessa utilità della lotteria (v crescente: bisezione) */
  const CE=c=>{let a=25,b=100;for(let i=0;i<60;i++){const m=(a+b)/2;if(c.v(m)<EU(c))a=m;else b=m}return (a+b)/2};
  const tabs=CL.map((c,i)=>{const b=btn(c.n);b.onclick=()=>{cur=i;draw()};return b});
  let prem=10;const sl=slider('prezzo, in euro',5,15,0.1,10,v=>{prem=v;draw()});
  const step=d=>{prem=Math.round(Math.min(15,Math.max(5,prem+d))*10)/10;sl.set(prem);draw()};
  const mi=btn('−0,10'),pl=btn('+0,10'),offer=btn('Proponi');offer.classList.add('solid');mi.onclick=()=>step(-.1);pl.onclick=()=>step(.1);
  const row=el('div','ctl');row.append(mi,pl,offer);
  const info=el('div','pick'),tab=el('div','labtab'),o=out(),reset=btn('Ricomincia');const row2=el('div','ctl');row2.append(reset);
  h.append(group('Scegli il cliente',tabs),info,sl,row,o,tab,row2);
  let cur=0,st,won=false;
  function make(){st=CL.map(()=>({tries:0,deal:null}));cur=0;won=false;
    o.innerHTML='Proponi un prezzo: il cliente compra la polizza se, con la polizza, la sua utilità è almeno quella che ha senza.';draw()}
  const total=()=>st.reduce((a,s)=>a+(s.deal==null?0:s.deal-LOSS),0);
  /* il massimo che si può ancora guadagnare: per i clienti ancora aperti, il prezzo più alto che accetterebbero */
  const reach=()=>total()+CL.reduce((a,c,i)=>a+(st[i].deal==null&&st[i].tries<MAXO?Math.max(0,Math.floor((100-CE(c))*10+1e-9)/10-LOSS):0),0);
  function draw(){
    tabs.forEach((b,i)=>press(b,i===cur));const c=CL[cur],s=st[cur];
    info.innerHTML=c.n+' ha '+K('\\vv(z) = '+c.tex)+'. Senza polizza: 100 euro con probabilità 0,9, 25 con probabilità 0,1.';
    offer.textContent='Proponi '+eur(prem)+' euro '+c.a;offer.disabled=mi.disabled=pl.disabled=s.deal!=null||s.tries>=MAXO||won;
    let t='<table class="tight"><thead><tr><th>Cliente</th><th>Offerte</th><th>Polizza</th><th class="n">Profitto atteso</th></tr></thead><tbody>';
    CL.forEach((c,i)=>{const s=st[i];t+='<tr><td>'+c.n+'</td><td>'+s.tries+' su '+MAXO+'</td><td>'+(s.deal!=null?'venduta a '+eur(s.deal):s.tries>=MAXO?(c.f?'se ne è andata':'se ne è andato'):'·')+'</td><td class="n">'+(s.deal!=null?eur(s.deal-LOSS):'·')+'</td></tr>'});
    t+='<tr class="tot"><td colspan="3">Totale (obiettivo 6,50)</td><td class="n"><b>'+eur(total())+'</b></td></tr></tbody></table>';tab.innerHTML=t;
    renderMath(info)}
  offer.onclick=()=>{const c=CL[cur],s=st[cur];if(s.deal!=null||s.tries>=MAXO||won)return;s.tries++;
    const with_=c.v(100-prem),eu=EU(c),cmp='con la polizza '+K('\\vv('+tn(100-prem)+') = '+t3(with_))+', senza '+K('\\UU = '+t3(eu));
    if(with_>=eu-1e-12){s.deal=prem;const mx=100-CE(c);
      o.innerHTML=ok(c.n+' accetta:')+' '+cmp+'. Il prezzo più alto che avrebbe accettato è '+K('100 - \\ceq = '+tn(Math.round(mx*100)/100))+(c.n==='Carlo'?': Carlo è neutrale al rischio e non paga più del danno atteso.':'.');
      if(total()>=GOAL-1e-9){won=true;win();o.innerHTML+=' Profitto atteso totale '+eur(total())+' euro: obiettivo raggiunto. Si guadagna solo con chi è avverso al rischio, e di più con chi lo è di più.'}}
    else o.innerHTML=ko(c.n+' rifiuta:')+' '+cmp+'.'+(s.tries>=MAXO?' Era l\'ultima offerta: '+c.n+(c.f?' se ne è andata.':' se ne è andato.'):'');
    if(!won&&reach()<GOAL-1e-9)o.innerHTML+=' Ormai 6,50 euro non si raggiungono più: premi «Ricomincia».';
    draw()};
  reset.onclick=make;
  make();
};
EX['4a']=()=>({q:'Una lotteria dà 4 o 16 euro con probabilità un mezzo: il valore atteso è 10. Calcola l\'equivalente certo per \\(\\vv(z) = \\ln z\\) e per \\(\\vv(z) = \\sqrt z\\).',
  f:[{l:'equivalente certo con ln z',a:8,t:.01},{l:'equivalente certo con √z',a:9,t:.01}],
  h:'Calcola l\'utilità attesa e poi inverti \\(\\vv\\): per il logaritmo si prende l\'esponenziale, per la radice si eleva al quadrato.',
  s:'\\(\\ln \\ceq = \\tfrac12 \\ln 4 + \\tfrac12 \\ln 16 = \\ln 8\\), quindi \\(\\ceq = 8\\). \\(\\sqrt{\\ceq} = \\tfrac12 \\cdot 2 + \\tfrac12 \\cdot 4 = 3\\), quindi \\(\\ceq = 9\\). Tutti e due sotto 10, e il logaritmo, più concavo, va più lontano.'});
EX['4b']=()=>({q:'Calcola il coefficiente di Arrow-Pratt \\(r_A(z) = -\\vv\'\'(z)/\\vv\'(z)\\) per \\(\\vv(z) = \\sqrt z\\) in \\(z = 4\\), e per \\(\\vv(z) = 1 - e^{-3z}\\) in un punto qualsiasi.',
  f:[{l:'√z, in z = 4',a:.125,t:.001},{l:'1 − e^(−3z)',a:3,t:.001}],
  h:'Per la radice \\(\\vv\' = \\tfrac12 z^{-1/2}\\) e \\(\\vv\'\' = -\\tfrac14 z^{-3/2}\\). Per l\'esponenziale \\(\\vv\' = 3e^{-3z}\\) e \\(\\vv\'\' = -9e^{-3z}\\).',
  s:'Per \\(\\sqrt z\\): \\(r_A = \\tfrac14 z^{-3/2} \\big/ \\tfrac12 z^{-1/2} = 1/(2z)\\), che in 4 vale \\(0{,}125\\). Per \\(1 - e^{-3z}\\): \\(r_A = 9e^{-3z}/(3e^{-3z}) = 3\\), lo stesso a ogni livello di ricchezza.'});

/* ===== Lezione 5: le convinzioni di Elena nel triangolo, e un gioco di smistamento ===== */
LAB[5]=function(){
  const h=$('#lab5');if(h){
  const win=sfida(h,'elena','compi le tre missioni spostando soltanto ciò che Elena crede');
  /* stessa disposizione della figura della lezione: Ace in basso a sinistra, Bolt in alto, Challenger in basso a destra */
  const W=420,H=372,A=[44,322],B=[210,34],C=[376,322],svg=svgEl(W,H,'labtri','Triangolo delle convinzioni sulle probabilità di vittoria di Ace, Bolt e Challenger, con il punto trascinabile');
  const mis=el('div','pick'),o=out(),row=el('div','ctl'),nx=btn('Prossima missione');row.append(nx);
  h.append(mis,svg,o,row);
  const M=[{t:'Elena sceglie la scommessa su Bolt.',ok:(a,b,c,U)=>U[2]>U[0]&&U[2]>U[1]},
    {t:'Elena sceglie la scommessa su Challenger, anche se ritiene Ace più probabile di Challenger.',ok:(a,b,c,U)=>U[1]>U[0]&&U[1]>U[2]&&a>c},
    {t:'Le utilità attese delle scommesse su Ace e su Challenger differiscono al più di 20 centesimi, e Bolt è per Elena il meno probabile dei tre.',ok:(a,b,c,U)=>Math.abs(U[0]-U[1])<=.2+1e-9&&b<a&&b<c}];
  let m=0,w=[.3,.3,.4],done=false,moved=false;
  const xy=w=>[w[0]*A[0]+w[1]*B[0]+w[2]*C[0],w[0]*A[1]+w[1]*B[1]+w[2]*C[1]];
  const det=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);
  function bary(x,y){let l0=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(y-C[1]))/det,l1=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(y-C[1]))/det,l2=1-l0-l1;
    let v=[l0,l1,l2].map(z=>Math.max(0,z));const s=v[0]+v[1]+v[2];v=v.map(z=>z/s);
    const r=[Math.round(v[0]*100)/100,Math.round(v[1]*100)/100,0];r[2]=Math.round((1-r[0]-r[1])*100)/100;if(r[2]<0){r[1]=Math.round((r[1]+r[2])*100)/100;r[2]=0}return r}
  /* utilità attese con v(z) = z: f su Ace alla pari, g su Challenger 2 a 1, h su Bolt 3 a 1 */
  const Us=w=>[20*w[0]-10,30*w[2]-10,40*w[1]-10];
  function draw(){const [px,py]=xy(w),U=Us(w);
    let s='<path d="M'+A+'L'+B+'L'+C+'Z" fill="#0d1418" stroke="#555"/>';
    s+=tx(B[0],B[1]-12,'Bolt vince',{s:14})+tx(A[0]-20,A[1]+28,'Ace vince',{s:14,a:'start'})+tx(C[0]+20,C[1]+28,'Challenger vince',{s:14,a:'end'});
    s+='<circle cx="'+px+'" cy="'+py+'" r="10" fill="'+TEAL+'" stroke="#000" stroke-width="2" style="cursor:grab"/>';
    svg.innerHTML=s;
    const top=Math.max(...U),nm=['\\af','\\ag','h'],pr=v=>v.toFixed(2).replace('.',',');
    let t='Elena crede: Ace '+pr(w[0])+', Bolt '+pr(w[1])+', Challenger '+pr(w[2])+'.<br>';
    t+=U.map((v,i)=>{const b=Math.abs(v-top)<1e-9;return '<span class="labu'+(b?' best':'')+'">'+K('\\UU('+nm[i]+')')+' = '+eur(v)+(b?' ✓':'')+'</span>'}).join('');
    /* la missione si compie solo con un gesto: non basta il punto da cui si parte */
    const now=moved&&M[m].ok(w[0],w[1],w[2],U);
    if(now&&!done){done=true;if(m===M.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossima missione';nx.hidden=false}
    o.innerHTML=t+(now?'<br>'+ok('Missione compiuta.')+(m===M.length-1?' Tre su tre: stessa '+K('\\vv')+', scelte diverse, solo perché cambia ciò che Elena crede.':''):done?'<br>Missione già compiuta: passa alla prossima.':'');}
  function setMission(){mis.innerHTML='Missione '+(m+1)+' di 3. '+M[m].t;done=false;moved=false;nx.hidden=true;draw()}
  drag(svg,e=>{const [x,y]=svgPoint(svg,e,W,H);w=bary(x,y);moved=true;draw()});
  nx.onclick=()=>{m=(m+1)%M.length;setMission()};
  setMission();
  }
  const g=$('#lab5s');if(!g)return;
  const won=sfida(g,'smista5','metti ogni situazione nella casella giusta');
  const cats=['Lotteria','Atto'];
  const items=[['Una giocata al SuperEnalotto',0,'le probabilità si calcolano contando le combinazioni'],
    ['Dieci euro su un cavallo, che pagano se vince la corsa',1,'nessuna tabella dice chi vincerà: ciascuno lo valuta con le proprie probabilità'],
    ['Un giro di roulette, puntando sul rosso',0,'18 caselle rosse su 37, per tutti'],
    ['Una scommessa con un amico su quale film vincerà l\'Oscar',1,'ognuno ha le sue convinzioni su chi vincerà'],
    ['Un dado lanciato: vinci 10 euro se esce 6',0,'una probabilità su sei, oggettiva'],
    ['Una scommessa su chi vincerà il campionato di calcio',1,'ogni tifoso ha le sue probabilità']];
  const box=el('div','smista'),o=out();g.append(box,o);let n=0;
  shuffle(items,rnd(55)).forEach(([t,k,why])=>{const r=el('div','smr'),lab=el('span','smt',t),bs=el('span','smb');r.append(lab,bs);
    cats.forEach((c,j)=>{const b=btn(c);b.onclick=()=>{if(r.classList.contains('fatto'))return;
      if(j===k){r.classList.add('fatto','giusto');b.classList.add('solid');n++;lab.innerHTML=t+' <small>'+why+'</small>';
        o.innerHTML=n===items.length?ok('Tutto al suo posto.')+' La domanda è sempre la stessa: le probabilità sono scritte da qualche parte, uguali per tutti, oppure ciascuno le mette di suo?':n+' su '+items.length+'.';if(n===items.length)won()}
      else{b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),500);o.innerHTML='Non lì. Chiediti: c\'è un modo di calcolare le probabilità su cui tutti sarebbero d\'accordo?'}};bs.append(b)});box.append(r)});
  o.innerHTML='Sei situazioni. Per ciascuna scegli se è una lotteria, con probabilità note a tutti, o un atto, che ciascuno valuta con le proprie probabilità.';
};
EX['5a']=()=>({q:'Dario crede che Ace vinca con probabilità 0,5, Bolt con 0,3 e Challenger con 0,2, ed è neutrale al rischio: \\(\\vv(z) = z\\). Calcola l\'utilità attesa delle due scommesse della lezione, \\(\\af\\) su Ace alla pari e \\(\\ag\\) su Challenger data 2 a 1.',
  f:[{l:'U(f)',a:0,t:.01},{l:'U(g)',a:-4,t:.01}],
  h:'\\(\\af\\) dà 10 se vince Ace e \\(-10\\) altrimenti; \\(\\ag\\) dà 20 se vince Challenger e \\(-10\\) altrimenti.',
  s:'\\(\\UU(\\af) = 0{,}5 \\cdot 10 + 0{,}5 \\cdot (-10) = 0\\). \\(\\UU(\\ag) = 0{,}2 \\cdot 20 + 0{,}8 \\cdot (-10) = -4\\). Dario sceglie \\(\\af\\): il rapporto fra le probabilità di Ace e di Challenger è 2,5, sopra la soglia di 3/2.'});
EX['5b']=()=>({q:'Ora la scommessa su Challenger è data 3 a 1: se vince Challenger incassi 30 euro, altrimenti ne perdi 10. Per una persona neutrale al rischio che crede che Challenger vinca con probabilità 0,3, qual è la probabilità minima di vittoria di Ace perché preferisca \\(\\af\\)? E quanto vale per Dario, con le convinzioni dell\'esercizio precedente, l\'utilità attesa di una scommessa da 10 euro su Bolt data 3 a 1?',
  f:[{l:'probabilità minima di Ace',a:.6,t:.001},{l:'U della scommessa su Bolt',a:2,t:.01}],
  h:'Con la nuova quota l\'utilità attesa della scommessa su Challenger è \\(30c - 10(1-c) = 40c - 10\\), quella di \\(\\af\\) è \\(20a - 10\\). La scommessa su Bolt dà 30 con la probabilità di Bolt e \\(-10\\) altrimenti.',
  s:'\\(20a - 10 \\ge 40 \\cdot 0{,}3 - 10\\) vuol dire \\(a \\ge 0{,}6\\): con una quota più alta su Challenger, Ace deve essere due volte più probabile, non più una volta e mezza. Per Dario: \\(0{,}3 \\cdot 30 + 0{,}7 \\cdot (-10) = 2\\).'});
/* ===== Lezioni 6-12 (dicembre 2026) ===== */
/* piano dei panieri per le sfide 6, 7 e 8: griglia leggera, assi, numeri, nomi dei beni */
function bplane(W,H,M,MX,MY,step,grid){
  const X=v=>M.l+v/MX*(W-M.l-M.r),Y=v=>H-M.b-v/MY*(H-M.t-M.b);
  let s='';
  if(grid)for(let v=0;v<=Math.max(MX,MY);v++){const g=v%5===0?'#2a2a2a':'#161616';
    if(v<=MX)s+='<line x1="'+X(v)+'" y1="'+Y(0)+'" x2="'+X(v)+'" y2="'+Y(MY)+'" stroke="'+g+'"/>';
    if(v<=MY)s+='<line x1="'+X(0)+'" y1="'+Y(v)+'" x2="'+X(MX)+'" y2="'+Y(v)+'" stroke="'+g+'"/>'}
  s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(MX)+'" y2="'+Y(0)+'" stroke="#888"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(MY)+'" stroke="#888"/>';
  for(let v=0;v<=MX+1e-9;v+=step)s+=tx(X(v),Y(0)+18,v,{s:13,f:GRAY});
  for(let v=step;v<=MY+1e-9;v+=step)s+=tx(X(0)-8,Y(v)+4,v,{s:13,f:GRAY,a:'end'});
  s+=tx(X(MX),Y(0)+35,'bene 1',{s:13,f:GRAY,a:'end'})+tx(X(0)+8,Y(MY)-8,'bene 2',{s:13,f:GRAY,a:'start'});
  return {X,Y,s,clip:id=>'<clipPath id="'+id+'"><rect x="'+X(0)+'" y="'+Y(MY)+'" width="'+(X(MX)-X(0))+'" height="'+(Y(0)-Y(MY))+'"/></clipPath>'};
}
const bt=p=>'('+tn(p[0])+';\\,'+tn(p[1])+')';
const n2=v=>(v<-.004?'−':'')+Math.abs(Math.round(v*100)/100).toFixed(2).replace('.',',');/* due decimali, nel testo, con il segno meno vero */

/* ===== Lezione 6: indovina quale dei sei consumatori della lezione si nasconde ===== */
LAB[6]=function(){
  const h=$('#lab6');if(!h)return;
  const win=sfida(h,'consumatore','riconosci tre consumatori di fila, con al più quattro confronti ciascuno');
  const ID=[12,9],RT=4/3,MAXQ=4;
  /* gli stessi sei consumatori della figura «Sei modi di volere due beni» (js/l6.js), con gli stessi numeri */
  const C=[
    {n:'Scambio costante',u:p=>RT*p[0]+p[1],why:'scambia i beni a un tasso fisso: un\'unità di bene 1 vale per lui 4/3 di bene 2'},
    {n:'Conta solo il bene 2',u:p=>p[1],why:'guarda soltanto la quantità di bene 2'},
    {n:'Prima 10 del bene 1',u:p=>p[0]<=10?p[0]:11+p[1],why:'finché il bene 1 non supera 10 guarda solo quello, e oltre 10 guarda solo il bene 2'},
    {n:'Complementari',u:p=>Math.min(p[0],p[1]),why:'guarda soltanto la minore delle due quantità'},
    {n:'Paniere ideale',u:p=>-(Math.abs(p[0]-ID[0])+Math.abs(p[1]-ID[1])),why:'preferisce i panieri più vicini al suo ideale, (12; 9)'},
    {n:'Lessicografiche',lex:true,why:'guarda prima il bene 1, e il bene 2 solo a parità di bene 1'}];
  const cmp=(c,a,b)=>{if(c.lex)return a[0]!==b[0]?(a[0]>b[0]?1:-1):a[1]===b[1]?0:a[1]>b[1]?1:-1;
    const d=c.u(a)-c.u(b);return Math.abs(d)<1e-9?0:d>0?1:-1};
  const rel=v=>v>0?'a \\spf b':v<0?'b \\spf a':'a \\ind b';
  const W=400,H=380,M={l:46,r:16,t:26,b:42},MX=20,pl=bplane(W,H,M,MX,MX,5,true),X=pl.X,Y=pl.Y;
  const svg=svgEl(W,H,'labgrid drag','Piano dei panieri con i due panieri a e b da trascinare');
  const info=el('div','pick'),hist=el('div','labst'),o=out(),row=el('div','ctl'),ask=btn('Confronta a e b');ask.classList.add('solid');row.append(ask);
  const guess=C.map((c,i)=>{const b=btn(c.n);b.onclick=()=>pick(i);return b});
  const nx=btn('Prossimo consumatore'),row2=el('div','ctl');row2.append(nx);
  h.append(info,svg,row,hist,group('Chi è? Scegli quando sei pronto',guess),o,row2);
  const r=rnd(606);let order=shuffle([0,1,2,3,4,5],r),k=0,cur,qs,done,streak=0,idx=1,A,B,which=null;
  /* una coppia di panieri che separa due consumatori: serve a spiegare un errore */
  const G=[0,4,8,12,16,20],PTS=[];G.forEach(x=>G.forEach(y=>PTS.push([x,y])));
  function sep(i,j){for(let a=0;a<PTS.length;a++)for(let b=a+1;b<PTS.length;b++){const v1=cmp(C[i],PTS[a],PTS[b]),v2=cmp(C[j],PTS[a],PTS[b]);
    if(v1!==v2)return 'con '+K('a='+bt(PTS[a]))+' e '+K('b='+bt(PTS[b]))+' «'+C[i].n+'» risponde '+K(rel(v1))+', «'+C[j].n+'» invece '+K(rel(v2))}return ''}
  function draw(){
    let s=pl.s;
    [[A,'a',TEAL],[B,'b',PUR]].forEach(([p,l,c])=>{const right=p[0]>16,low=p[1]>17;
      s+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="9" fill="'+c+'" stroke="#000" stroke-width="2"/>'+
        tx(X(p[0])+(right?-14:14),Y(p[1])+(low?22:-11),l,{s:19,i:1,serif:1,f:c,a:right?'end':'start',x:' paint-order="stroke" stroke="#000" stroke-width="3"'})});
    svg.innerHTML=s;
    info.innerHTML='Consumatore '+idx+' di 3 della serie · domande usate: '+qs.length+' su '+MAXQ+' · '+K('a='+bt(A))+', '+K('b='+bt(B));renderMath(info);
    ask.disabled=done||qs.length>=MAXQ;guess.forEach(b=>b.disabled=done)}
  function round(){
    if(streak>=3)streak=0;idx=streak+1;
    if(k>0&&k%6===0)order=shuffle([0,1,2,3,4,5],r);
    cur=order[k%6];k++;qs=[];done=false;A=[5,5];B=[15,15];hist.innerHTML='';nx.hidden=true;guess.forEach(b=>b.classList.remove('solid','nope'));
    o.innerHTML='Si nasconde uno dei sei consumatori della lezione. Trascina i panieri '+K('a')+' e '+K('b')+' e premi «Confronta»: ti dice quale preferisce. Con al più quattro domande, scopri chi è.';
    draw()}
  drag(svg,(e,start)=>{if(done)return;const [x,y]=svgPoint(svg,e,W,H);
    const v=[clamp(Math.round((x-M.l)/(W-M.l-M.r)*MX),0,MX),clamp(Math.round((H-M.b-y)/(H-M.t-M.b)*MX),0,MX)];
    if(start){const da=Math.hypot(X(A[0])-x,Y(A[1])-y),db=Math.hypot(X(B[0])-x,Y(B[1])-y);which=da<=db?A:B}
    if(which){which[0]=v[0];which[1]=v[1];draw()}});
  ask.onclick=()=>{if(done||qs.length>=MAXQ)return;const v=cmp(C[cur],A,B);qs.push([A.slice(),B.slice(),v]);
    hist.innerHTML=qs.map((q,i)=>'<span>'+(i+1)+'. '+K(bt(q[0])+(q[2]>0?'\\ \\spf\\ ':q[2]<0?'\\ \\wpf\\ ':'\\ \\ind\\ ')+bt(q[1]))+'</span>').join('');
    o.innerHTML='Risposta: '+K(rel(v))+'.'+(qs.length>=MAXQ?' Le domande sono finite: ora scegli chi è.':' Puoi fare un\'altra domanda, o scegliere.');renderMath(o);draw()};
  function pick(i){if(done)return;done=true;const c=C[cur];
    if(i===cur){streak++;guess[i].classList.add('solid');
      o.innerHTML=ok('Giusto:')+' è il consumatore «'+c.n+'», che '+c.why+'.'+(streak>=3?' Tre di fila: sai leggere una preferenza dalle sue risposte.':' Serie: '+streak+' su 3.');
      if(streak>=3){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo consumatore'}
    else{guess[cur].classList.add('solid');guess[i].classList.add('nope');
      o.innerHTML=ko('No:')+' era il consumatore «'+c.n+'», che '+c.why+'. Per distinguerlo da «'+C[i].n+'» bastava una domanda: '+sep(cur,i)+'. La serie riparte da zero.';
      streak=0;nx.textContent='Prossimo consumatore'}
    nx.hidden=false;renderMath(o);draw()}
  nx.onclick=round;
  round();
};
EX['6a']=()=>({q:'Con \\(\\uu = x_1x_2\\) prendi i tre panieri indifferenti della lezione: \\(a = (10,\\,10)\\), \\(b = (11,\\ 10-\\beta)\\) e \\(c = (12,\\ 10-\\beta-\\gamma)\\). Quanto valgono \\(\\beta\\) e \\(\\gamma\\)?',
  f:[{l:'β, il bene 2 ceduto per la prima unità di bene 1',a:10/11,t:.005},{l:'γ, il bene 2 ceduto per la seconda',a:100/11-100/12,t:.005}],
  h:'Indifferenti vuol dire stessa utilità: \\(\\uu(a) = 100\\), quindi \\(11\\,(10-\\beta) = 100\\) e \\(12\\,(10-\\beta-\\gamma) = 100\\).',
  s:'Da \\(11\\,(10-\\beta) = 100\\) viene \\(10 - \\beta \\approx 9{,}09\\), cioè \\(\\beta \\approx 0{,}909\\). Da \\(12\\,(10-\\beta-\\gamma) = 100\\) viene \\(10-\\beta-\\gamma \\approx 8{,}33\\), cioè \\(\\gamma \\approx 0{,}758\\). Come vuole la convessità, \\(\\beta \\ge \\gamma\\): la seconda unità di bene 1 il consumatore la paga meno della prima.'});
EX['6b']=()=>({q:'Per \\(\\uu = x_1x_2\\) le valutazioni locali in \\(z\\) sono \\((\\vv_1(z), \\vv_2(z)) = (z_2, z_1)\\). In \\(z = (2,\\,6)\\), quanto vale il rapporto \\(\\vv_1(z)/\\vv_2(z)\\)? E quanto vale lo spostamento \\((\\delta_1, \\delta_2) = (1, -2)\\), misurato con quelle valutazioni?',
  f:[{l:'v₁(z)/v₂(z)',a:3,t:.001},{l:'valore di (1, −2)',a:2,t:.001}],
  h:'Le valutazioni locali di \\(x_1x_2\\) in \\(z\\) sono le due coordinate di \\(z\\), scambiate di posto. Il valore di uno spostamento è \\(\\vv_1\\delta_1 + \\vv_2\\delta_2\\).',
  s:'Le valutazioni sono \\((6, 2)\\): un pezzetto di bene 1 vale per il consumatore tre volte un pezzetto di bene 2. Lo spostamento vale \\(6 \\cdot 1 + 2 \\cdot (-2) = 2 \\gt 0\\): un piccolo passo in quella direzione è un miglioramento. Con \\((1, -4)\\) varrebbe \\(-2\\), e sarebbe un peggioramento.'});

/* ===== Lezione 7: il detective dell'assioma debole ===== */
LAB[7]=function(){
  const h=$('#lab7');if(!h)return;
  const win=sfida(h,'detective','risolvi tre casi di fila: trova la coppia che viola l\'assioma debole, o dichiara che non c\'è');
  const W=400,H=380,M={l:46,r:16,t:26,b:42},MX=20,pl=bplane(W,H,M,MX,MX,5,false),X=pl.X,Y=pl.Y;
  const COL=[GRN,PUR,ORG,TEAL],NM=i=>K('x^{'+(i+1)+'}');
  const svg=svgEl(W,H,'labgrid tap','Quattro rette di bilancio, ciascuna con il paniere scelto da quel bilancio');
  const info=el('div','pick'),chips=el('div','ctl'),o=out(),row=el('div','ctl');
  const acc=btn('Queste due violano l\'assioma');acc.classList.add('solid');const none=btn('Nessuna coppia lo viola');row.append(acc,none);
  const nx=btn('Prossimo caso'),row2=el('div','ctl');row2.append(nx);
  const chg=el('div','grp');chg.append(el('div','pick','Scegli i panieri da accusare (al più due)'),chips);
  h.append(info,svg,chg,row,o,row2);
  /* un bilancio è la retta fra (ix, 0) e (0, iy): il paniere x è acquistabile se x1/ix + x2/iy < 1 */
  const aff=(b,x)=>x[0]/b.ix+x[1]/b.iy;
  function make(seed,target){const r=rnd(seed);
    for(let t=0;t<6000;t++){const obs=[];
      for(let i=0;i<4;i++){const ix=7+Math.floor(r()*13),iy=7+Math.floor(r()*13),x1=Math.round((.18+r()*.64)*ix*2)/2;obs.push({ix,iy,x:[x1,(1-x1/ix)*iy]})}
      let good=true;
      for(let i=0;i<4&&good;i++)for(let j=0;j<4&&good;j++){if(i===j)continue;
        if(Math.abs(aff(obs[i],obs[j].x)-1)<.08)good=false;
        if(Math.hypot(obs[i].x[0]-obs[j].x[0],obs[i].x[1]-obs[j].x[1])<2.4)good=false;
        if(Math.abs(obs[i].ix-obs[j].ix)+Math.abs(obs[i].iy-obs[j].iy)<3)good=false}
      if(!good)continue;
      const viol=[];let cross=0,nest=0;
      for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
        if(aff(obs[i],obs[j].x)<1&&aff(obs[j],obs[i].x)<1)viol.push([i,j]);
        const d=(obs[i].ix-obs[j].ix)*(obs[i].iy-obs[j].iy);if(d<0)cross++;else nest++}
      if(viol.length===target&&cross>=2&&(target===1||nest>=1))return {obs,viol,nest};
    }
    return null}
  let n=0,series=0,pat,cs,sel=[],done,streak=0;
  const p0=()=>{pat=shuffle([1,1,0],rnd(770+series));series++};
  function draw(){
    let s='<defs>'+pl.clip('c7')+'</defs>'+pl.s;
    sel.forEach(i=>{const b=cs.obs[i];s+='<path d="M'+X(0)+' '+Y(0)+'L'+X(b.ix)+' '+Y(0)+'L'+X(0)+' '+Y(b.iy)+'Z" fill="'+COL[i]+'" fill-opacity=".17" clip-path="url(#c7)"/>'});
    cs.obs.forEach((b,i)=>{s+='<line x1="'+X(b.ix)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(b.iy)+'" stroke="'+COL[i]+'" stroke-width="'+(sel.includes(i)?3:1.8)+'" clip-path="url(#c7)"/>'});
    cs.obs.forEach((b,i)=>{const on=sel.includes(i);
      s+='<g data-i="'+i+'" style="cursor:pointer"><circle cx="'+X(b.x[0])+'" cy="'+Y(b.x[1])+'" r="12" fill="'+(on?COL[i]:'#000')+'" stroke="'+COL[i]+'" stroke-width="2.5"/>'+
        tx(X(b.x[0]),Y(b.x[1])+5,i+1,{s:14,f:on?'#000':'#fff',w:600})+'</g>'});
    svg.innerHTML=s;
    chips.innerHTML='';cs.obs.forEach((b,i)=>{const c=btn(NM(i)+' sulla retta '+['verde','viola','arancione','verde acqua'][i],true);c.style.boxShadow='inset 0 -3px 0 '+COL[i];press(c,sel.includes(i));c.onclick=()=>tog(i);c.disabled=done;chips.append(c)});
    info.innerHTML='Caso '+(n)+' · serie: '+streak+' su 3. Ogni retta è un bilancio, e il cerchio con il suo numero è il paniere scelto da quel bilancio.';
    acc.disabled=done||sel.length!==2;none.disabled=done;renderMath(chips)}
  function tog(i){if(done)return;const k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else{sel.push(i);if(sel.length>2)sel.shift()}
    o.innerHTML=sel.length===1?'Ora è colorato il bilancio di '+NM(sel[0])+': ciò che sta dentro il triangolo era acquistabile, e costava meno della ricchezza, quando è stato scelto '+NM(sel[0])+'.':sel.length===2?'Ora sono colorati i bilanci di '+NM(sel[0])+' e di '+NM(sel[1])+': ciò che sta dentro ciascun triangolo era acquistabile, e costava meno della ricchezza, quando è stato scelto il paniere di quel bilancio.':'Tocca un paniere, o il suo pulsante, per colorare il suo bilancio.';renderMath(o);
    draw()}
  svg.addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(g)tog(+g.dataset.i)});
  function round(){if(streak>=3)streak=0;if(n%3===0)p0();const target=pat[n%3];n++;cs=null;
    for(let t=0;!cs&&t<20;t++)cs=make(7000+131*n+977*t,target);
    sel=[];done=false;nx.hidden=true;
    o.innerHTML='Tocca un paniere, o il suo pulsante, per colorare il suo bilancio. Poi scegli due panieri e accusali, oppure dichiara che nessuna coppia viola l\'assioma.';draw()}
  function finish(){
    if(streak>=3){win();o.innerHTML+=' Tre casi di fila: caso chiuso.';nx.textContent='Ricomincia'}else nx.textContent='Prossimo caso';renderMath(o);
    nx.hidden=false;draw()}
  const said=(i,j)=>aff(cs.obs[j],cs.obs[i].x)<1?NM(i)+' era acquistabile quando è stato scelto '+NM(j):NM(i)+' non era acquistabile quando è stato scelto '+NM(j);
  acc.onclick=()=>{if(done||sel.length!==2)return;done=true;const [i,j]=sel.slice().sort((a,b)=>a-b);
    if(cs.viol.some(v=>v[0]===i&&v[1]===j)){streak++;
      o.innerHTML=ok('Giusto.')+' '+said(i,j)+', e '+said(j,i)+': '+NM(i)+' è rivelato migliore di '+NM(j)+', e '+NM(j)+' di '+NM(i)+'. Nessuna preferenza monotona fa entrambe le cose.'}
    else{streak=0;
      o.innerHTML=ko('Non regge:')+' '+said(i,j)+', e '+said(j,i)+'. '+(cs.viol.length?'La coppia giusta era '+NM(cs.viol[0][0])+' e '+NM(cs.viol[0][1])+': ora è colorata.':'In questo caso nessuna coppia viola l\'assioma.')+' La serie riparte.';
      if(cs.viol.length)sel=cs.viol[0].slice()}
    finish()};
  none.onclick=()=>{if(done)return;done=true;
    if(!cs.viol.length){streak++;o.innerHTML=ok('Giusto: nessuna coppia viola l\'assioma.')+' In ogni coppia almeno una delle due scelte non era acquistabile quando è stata fatta l\'altra. Dove un bilancio sta tutto dentro un altro, l\'assioma non può fallire, qualunque cosa si scelga.'}
    else{streak=0;const [i,j]=cs.viol[0];sel=[i,j];o.innerHTML=ko('C\'era:')+' '+said(i,j)+', e '+said(j,i)+'. Ora i due bilanci sono colorati. La serie riparte.'}
    finish()};
  nx.onclick=round;
  round();
};
EX['7a']=()=>({q:'Riprendi la domanda della lezione con \\(\\bet = 0{,}5\\): \\(\\dx_1 = \\frac{\\pd}{\\pu+\\pd}\\cdot\\frac{\\wl}{\\pu}\\) e \\(\\dx_2 = \\frac{\\bet\\,\\pu}{\\pu+\\pd}\\cdot\\frac{\\wl}{\\pd}\\). Con prezzi \\((1, 1)\\) e ricchezza 10, quanto bene 1 compra il consumatore? E quanto spende in tutto?',
  f:[{l:'quantità di bene 1',a:5,t:.001},{l:'spesa totale',a:7.5,t:.001}],
  h:'Con prezzi uguali le due frazioni \\(\\frac{\\pd}{\\pu+\\pd}\\) e \\(\\frac{\\pu}{\\pu+\\pd}\\) valgono un mezzo. La spesa è \\(\\pu\\dx_1 + \\pd\\dx_2\\).',
  s:'\\(\\dx_1 = \\tfrac12 \\cdot 10 = 5\\) e \\(\\dx_2 = 0{,}5 \\cdot \\tfrac12 \\cdot 10 = 2{,}5\\). La spesa è \\(5 + 2{,}5 = 7{,}5\\), meno della ricchezza: con \\(\\bet \\lt 1\\) la legge di Walras non vale. L\'omogeneità invece sì: con prezzi \\((2, 2)\\) e ricchezza 20 il paniere sarebbe lo stesso.'});
EX['7b']=()=>({q:'Il consumatore che spende metà della ricchezza per bene, con prezzi \\((1, 1)\\) e ricchezza 12, sceglie \\(a = (6, 6)\\). Il prezzo del bene 1 sale a 3, con la compensazione di Slutsky. Quanto diventa la ricchezza? E quanto vale \\(\\Delta\\pp \\cdot \\Delta\\dx\\)?',
  f:[{l:'ricchezza compensata',a:24,t:.001},{l:'Δp · Δx',a:-4,t:.001}],
  h:'La ricchezza compensata è il costo di \\(a\\) ai nuovi prezzi. Con quella ricchezza il consumatore spende metà per bene ai prezzi \\((3, 1)\\).',
  s:'\\(\\wl\' = 3 \\cdot 6 + 1 \\cdot 6 = 24\\). La nuova scelta è \\((12/3,\\ 12/1) = (4, 12)\\), quindi \\(\\Delta\\dx = (-2, 6)\\) e \\(\\Delta\\pp = (2, 0)\\): il prodotto è \\(2 \\cdot (-2) + 0 \\cdot 6 = -4 \\le 0\\), come vuole la legge della domanda compensata.'});

/* ===== Lezione 8: compensa un consumatore dopo un rincaro, prima alla Slutsky e poi alla Hicks ===== */
LAB[8]=function(){
  const h=$('#lab8');if(!h)return;
  const win=sfida(h,'compensa','compensa tre consumatori, prima alla Slutsky e poi alla Hicks, sbagliando al più due volte ciascuno');
  const CS=[{al:.5,tex:'\\uu = x_1^{1/2}x_2^{1/2}',p:[2,1],ch:'il prezzo del bene 1 sale a 2'},
    {al:1/3,tex:'\\uu = x_1^{1/3}x_2^{2/3}',p:[1,2],ch:'il prezzo del bene 2 sale a 2'},
    {comp:true,tex:'\\uu = \\min\\{x_1,x_2\\}',p:[3,1],ch:'il prezzo del bene 1 sale a 3'}];
  const P0=[1,1],W0=12,MAXM=2;
  const dem=(c,p,w)=>c.comp?[w/(p[0]+p[1]),w/(p[0]+p[1])]:[c.al*w/p[0],(1-c.al)*w/p[1]];
  const U=(c,x)=>c.comp?Math.min(x[0],x[1]):Math.pow(x[0],c.al)*Math.pow(x[1],1-c.al);
  const spesa=(c,p,u)=>c.comp?(p[0]+p[1])*u:Math.pow(c.al,-c.al)*Math.pow(1-c.al,c.al-1)*Math.pow(p[0],c.al)*Math.pow(p[1],1-c.al)*u;
  const W=400,H=410,M={l:46,r:16,t:26,b:42},MX=24,pl=bplane(W,H,M,MX,MX,6,false),X=pl.X,Y=pl.Y;
  const svg=svgEl(W,H,'labseg','Retta di bilancio dopo il rincaro, con il paniere di partenza e la sua curva di indifferenza');
  const info=el('div','pick'),o=out();let w=W0;
  const sl=slider('nuova ricchezza',6,30,0.1,W0,v=>{w=v;draw()});
  const step=d=>{w=Math.round(clamp(w+d,6,30)*10)/10;sl.set(w);draw()};
  const mi=btn('−0,10'),pp=btn('+0,10'),chk=btn('Verifica');chk.classList.add('solid');mi.onclick=()=>step(-.1);pp.onclick=()=>step(.1);
  const row=el('div','ctl');row.append(mi,pp,chk);const nx=btn('Prossimo consumatore'),row2=el('div','ctl');row2.append(nx);
  h.append(info,legend([['#8c8c8c','bilancio di partenza','dash'],[GRN,'bilancio dopo il rincaro'],[BLUE,'curva di indifferenza di a'],[PINK,'ciò che compra ora','dot']]),svg,sl,row,o,row2);
  let k=0,ph,miss,done,a,ub;
  function draw(){const c=CS[k];let s='<defs>'+pl.clip('c8')+'</defs>'+pl.s;
    s+='<line x1="'+X(W0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(W0)+'" stroke="#8c8c8c" stroke-width="1.6" stroke-dasharray="6 5"/>';
    {let d='';
      if(c.comp)d='M'+X(ub)+' '+Y(MX)+'L'+X(ub)+' '+Y(ub)+'L'+X(MX)+' '+Y(ub);
      else for(let i=0;i<=160;i++){const x1=.4+i*(MX-.4)/160,x2=Math.pow(ub/Math.pow(x1,c.al),1/(1-c.al));d+=(i?'L':'M')+X(x1)+' '+Y(Math.min(x2,MX*1.5))}
      s+='<path d="'+d+'" fill="none" stroke="'+BLUE+'" stroke-width="2.2" clip-path="url(#c8)"/>'}
    const p=c.p;s+='<line x1="'+X(w/p[0])+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(w/p[1])+'" stroke="'+GRN+'" stroke-width="2.6" clip-path="url(#c8)"/>';
    const x=dem(c,p,w);
    s+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="6" fill="#fff"/>'+tx(X(a[0])-11,Y(a[1])+22,'a',{s:18,i:1,serif:1,a:'end',f:'#fff',x:' paint-order="stroke" stroke="#000" stroke-width="3"'});
    if(x[0]<=MX&&x[1]<=MX)s+='<circle cx="'+X(x[0])+'" cy="'+Y(x[1])+'" r="7" fill="'+PINK+'" stroke="#000" stroke-width="2"/>';
    svg.innerHTML=s;
    info.innerHTML='Consumatore '+(k+1)+' di 3: '+K(c.tex)+'. Con prezzi '+K('(1, 1)')+' e ricchezza 12 compra '+K('a='+bt(a))+'. Ora '+c.ch+'.<br><b>'+(ph==='S'?'Compensazione di Slutsky:</b> dagli la ricchezza che basta per ricomprare '+K('a')+'.':'Compensazione di Hicks:</b> dagli la ricchezza minima che lo riporta all\'utilità di prima, sulla curva azzurra.')+' Errori: '+miss+' su '+MAXM+'.';renderMath(info);
    chk.disabled=mi.disabled=pp.disabled=done;sl.input.disabled=done}
  function start(){const c=CS[k];a=dem(c,P0,W0);ub=U(c,a);ph='S';miss=0;done=false;w=W0;sl.set(w);nx.hidden=true;
    o.innerHTML='Muovi il cursore della ricchezza: la retta verde è il nuovo bilancio, il punto rosa ciò che il consumatore comprerebbe. Poi premi «Verifica».';draw()}
  function wrong(t){miss++;
    if(miss>MAXM){o.innerHTML=t+' '+ko('Troppi errori:')+' si ricomincia con questo consumatore.';ph='S';miss=0;w=W0;sl.set(w)}else o.innerHTML=t}
  chk.onclick=()=>{if(done)return;const c=CS[k],p=c.p;
    if(ph==='S'){const t=p[0]*a[0]+p[1]*a[1];
      if(Math.abs(w-t)<=.15){ph='H';w=Math.round(t*10)/10;sl.set(w);
        o.innerHTML=ok('Giusto:')+' '+K('\\wl\' = '+tn(t))+', il costo di '+K('a')+' ai nuovi prezzi: la retta passa per '+K('a')+'. '+(c.comp?'Qui il punto rosa coincide con '+K('a')+': con i beni complementari il consumatore ricompra proprio '+K('a')+', e sta come prima. Ora la compensazione di Hicks: la ricchezza minima che lo lascia contento come prima.':'Ma il punto rosa non è '+K('a')+': ai nuovi prezzi il consumatore compra altro, e sta meglio di prima. Ora trova la ricchezza minima che lo lascia contento come prima.')}
      else wrong(ko(w<t?'Non basta.':'È troppo.')+' '+(w<t?'Con questa ricchezza '+K('a')+' non è più acquistabile.':'Con questa ricchezza '+K('a')+' costa meno di quanto il consumatore ha.'))}
    else{const t=spesa(c,p,ub);
      if(Math.abs(w-t)<=Math.max(.2,.01*t)){done=true;const ts=p[0]*a[0]+p[1]*a[1];
        o.innerHTML=ok('Giusto:')+' bastano '+K('\\ee(\\pp\',\\ub) \\approx '+tn(t))+(c.comp?', proprio quanto con Slutsky. Con i beni complementari non c\'è niente da sostituire: per tornare all\'utilità di prima deve ricomprare '+K('a')+'.':', contro i '+tn(ts).replace('{,}',',')+' di Slutsky: il consumatore torna sulla vecchia curva comprando un paniere diverso da '+K('a')+', con più del bene che non è rincarato.');
        if(k===CS.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo consumatore';nx.hidden=false}
      else wrong(ko(w<t?'Non basta.':'Si può dare meno.')+' '+(w<t?'Con questa ricchezza il punto rosa resta sotto la curva azzurra.':'Il punto rosa è sopra la curva azzurra: con meno ricchezza il consumatore ci arriverebbe lo stesso.'))}
    renderMath(o);draw()};
  nx.onclick=()=>{k=(k+1)%CS.length;start()};
  start();
};
EX['8a']=()=>({q:'Il consumatore della lezione con \\(\\uu = x_1 + \\sqrt{x_2}\\), ricchezza 6 e \\(\\pd = 1\\). Se \\(\\pu = 3\\), qual è il paniere ottimo?',
  f:[{l:'x₁*',a:1.25,t:.005},{l:'x₂*',a:2.25,t:.005}],
  h:'Prima controlla se la soluzione è interna: lo è se \\(2\\sqrt{\\wl/\\pd} \\ge \\pu/\\pd\\). Poi uguaglia \\(\\mrs = 2\\sqrt{x_2}\\) al rapporto fra i prezzi.',
  s:'\\(2\\sqrt 6 \\approx 4{,}9 \\ge 3\\): la soluzione è interna. Da \\(2\\sqrt{x_2^*} = 3\\) viene \\(x_2^* = 9/4 = 2{,}25\\), che costa 2,25. Il resto, 3,75, va nel bene 1: \\(x_1^* = 3{,}75/3 = 1{,}25\\). La formula della lezione dà lo stesso: \\(\\wl/\\pu - \\pu/(4\\pd) = 2 - 0{,}75\\).'});
EX['8b']=()=>({q:'Con \\(\\uu = x_1^{1/2}x_2^{1/2}\\), prezzi \\((1, 4)\\) e ricchezza 40, quanto vale l\'utilità indiretta \\(\\vv(\\pp,\\wl)\\)? E quanto spende, al minimo, chi vuole raggiungere l\'utilità 15 a quei prezzi?',
  f:[{l:'v(p, w)',a:10,t:.01},{l:'e(p, 15)',a:60,t:.01}],
  h:'La domanda Cobb-Douglas con \\(\\alf = 1/2\\) spende metà della ricchezza per bene. Per la spesa minima usa la formula di \\(\\ee\\) con \\(\\alf = 1/2\\): \\(\\ee = 2\\sqrt{\\pu\\pd}\\,\\ub\\).',
  s:'Il consumatore compra \\((20, 5)\\), con utilità \\(\\sqrt{100} = 10\\). La spesa minima è \\(2\\sqrt{1 \\cdot 4} \\cdot 15 = 60\\). Controllo con la dualità: \\(\\ee(\\pp, 10) = 40\\), proprio la ricchezza da cui si era partiti.'});

/* ===== Lezione 9: assegna le caverne, con la forza e con l'accordo ===== */
LAB[9]=function(){
  const h=$('#lab9');if(!h)return;
  const win=sfida(h,'caverne','compi le tre missioni sulle caverne');
  const N=5,HS=['A','B','C','D','E'],r=rnd(909);
  const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x].concat(p)));
  const ALL=perms(HS);let P,J,S;
  const rk=(i,c)=>P[i].indexOf(c);
  const serial=ord=>{const al=[],taken=new Set();ord.forEach(i=>{const c=P[i].find(c=>!taken.has(c));al[i]=c;taken.add(c)});return al};
  const dom=(b,a)=>{let st=false;for(let i=0;i<N;i++){const d=rk(i,a[i])-rk(i,b[i]);if(d<0)return false;if(d>0)st=true}return st};
  const dominator=a=>ALL.find(b=>dom(b,a));
  const same=(a,b)=>a.every((c,i)=>c===b[i]);
  /* preferenze estratte con un seme fisso; la partenza della missione 2 è dominata, ma nessuno scambio a due la migliora */
  for(let t=0;t<400;t++){P=[];for(let i=0;i<N;i++)P.push(shuffle(HS,r));J=serial([0,1,2,3,4]);
    const other=ALL.some(a=>!same(a,J)&&!dominator(a));if(!other)continue;
    const cand=shuffle(ALL,r).filter(a=>{if(same(a,J)||!ALL.some(b=>dom(b,a)&&!same(b,J)))return false;
      for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const b=a.slice();[b[i],b[j]]=[b[j],b[i]];if(dom(b,a))return false}return true});
    if(cand.length){S=cand[0];break}}
  const MS=[{t:'Trova l\'equilibrio della giungla, con la forza '+K('1 \\pw 2 \\pw 3 \\pw 4 \\pw 5')+'.',start:()=>Array(N).fill(null)},
    {t:'Si parte dall\'allocazione '+K('('+S.join(',\\,')+')')+', con il bordo bianco tratteggiato. Nessuno scambio a due la migliora: proponi un\'allocazione che tutti accettano, in cui nessuno ci perde e almeno uno ci guadagna.',start:()=>S.slice()},
    {t:'Trova un\'allocazione Pareto stabile diversa dall\'equilibrio della giungla, che è quella di partenza.',start:()=>J.slice()}];
  const cw=70,ch=46,x0=64,y0=70,W=x0+N*cw+8,H=y0+N*ch+8;
  const svg=svgEl(W,H,'labgrid','Classifiche delle caverne dei cinque giocatori, con la caverna assegnata a ciascuno');svg.style.maxWidth='26rem';
  const mis=el('div','pick'),o=out(),row=el('div','ctl'),chk=btn('Controlla');chk.classList.add('solid');const nx=btn('Prossima missione');row.append(chk,nx);
  h.append(mis,legend([[PINK,'caverna assegnata','box'],[RED,'la preferisce ed è di uno più debole','box'],['#fff','caverna di partenza, nella missione 2','dash']]),svg,row,o);
  let m=0,al,envy=[],done;
  function draw(){
    let s='<defs>'+arrowDef('pw9',ORG)+'</defs>';
    s+=tx(x0+2,16,'più forte',{a:'start',f:ORG,s:13})+tx(x0+N*cw-6,16,'più debole',{a:'end',f:ORG,s:13});
    s+='<line x1="'+(x0+68)+'" y1="12" x2="'+(x0+N*cw-82)+'" y2="12" stroke="'+ORG+'" stroke-width="2" marker-end="url(#pw9)"/>';
    for(let i=0;i<N;i++){const cx=x0+i*cw+cw/2-3;s+='<circle cx="'+cx+'" cy="44" r="15" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx(cx,49,i+1,{s:16})}
    for(let q=0;q<N;q++)s+=tx(x0-12,y0+q*ch+ch/2+4,(q+1)+'ª',{a:'end',f:GRAY,s:13});
    for(let i=0;i<N;i++)P[i].forEach((c,q)=>{const x=x0+i*cw,y=y0+q*ch,cx=x+cw/2-3,mine=al[i]===c,red=envy.some(e=>e[0]===i&&e[1]===c),st=m===1&&S[i]===c;
      s+='<g data-i="'+i+'" data-c="'+c+'" style="cursor:pointer"><rect x="'+(x+1)+'" y="'+(y+2)+'" width="'+(cw-8)+'" height="'+(ch-6)+'" rx="5" fill="'+(mine?PINK:red?RED:'#0c0c0c')+'" stroke="'+(st?'#fff':'#2a2a2a')+'" stroke-width="'+(st?2:1)+'"'+(st?' stroke-dasharray="5 4"':'')+'/>'+
        tx(cx,y+ch/2+3,c,{s:19,f:mine||red?'#000':'#e6e6e6',serif:1,i:1})+'</g>'});
    svg.innerHTML=s;
    mis.innerHTML='Missione '+(m+1)+' di 3. '+MS[m].t;renderMath(mis);chk.disabled=done}
  svg.addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(!g||done)return;const i=+g.dataset.i,c=g.dataset.c;
    if(al[i]===c)al[i]=null;else{const j=al.indexOf(c);if(j>=0)al[j]=null;al[i]=c}envy=[];o.innerHTML='Allocazione: '+K('('+al.map(c=>c||'\\cdot').join(',\\,')+')')+'.';draw()});
  const pos=(i,c)=>(rk(i,c)+1)+'ª';
  chk.onclick=()=>{if(done)return;if(al.some(c=>!c)){o.innerHTML='Ognuno deve avere una caverna: tocca una casella in ogni colonna.';return}
    if(m===0){envy=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(rk(i,al[j])<rk(i,al[i]))envy.push([i,al[j],j]);
      if(!envy.length){done=true;o.innerHTML=ok('È l\'equilibrio:')+' nessuno preferisce la caverna di uno più debole. Lo dà la dittatura seriale: ognuno, dal più forte, prende la migliore fra quelle rimaste.'}
      else{const e=envy[0];o.innerHTML=ko('Non è un equilibrio:')+' le caselle rosse sono caverne di giocatori più deboli che il proprietario della colonna preferisce. Per esempio '+(e[0]+1)+' preferisce '+e[1]+', che è di '+(e[2]+1)+'.'}}
    else if(m===1){if(dom(al,S)){done=true;const up=[];for(let i=0;i<N;i++)if(rk(i,al[i])<rk(i,S[i]))up.push(i+1);
        o.innerHTML=ok('Accettata da tutti:')+' nessuno ci perde, e '+(up.length>1?up.slice(0,-1).join(', ')+' e '+up[up.length-1]+' ci guadagnano':up[0]+' ci guadagna')+'. Serviva un giro a tre o più: è il secondo round del clan.'}
      else{const lo=[];for(let i=0;i<N;i++)if(rk(i,al[i])>rk(i,S[i]))lo.push(i);
        o.innerHTML=ko(lo.length?'Non tutti accettano:':'Nessuno ci guadagna.')+(lo.length?' '+(lo[0]+1)+' ci perde, dalla '+pos(lo[0],S[lo[0]])+' alla '+pos(lo[0],al[lo[0]])+' scelta.':' Cambia qualcosa per qualcuno, senza peggiorare nessuno.')}}
    else{const d=dominator(al);
      if(same(al,J))o.innerHTML='Questo è l\'equilibrio della giungla: serve un\'allocazione diversa.';
      else if(d)o.innerHTML=ko('Non è Pareto stabile:')+' '+K('('+d.join(',\\,')+')')+' la domina, perché nessuno ci perde e qualcuno ci guadagna.';
      else{done=true;o.innerHTML=ok('Pareto stabile, e non è un equilibrio della giungla.')+' La stabilità di Pareto non sceglie un\'allocazione sola: ogni ordine della dittatura seriale ne dà una.'}}
    if(done){if(m===2){win();nx.textContent='Ricomincia'}else nx.textContent='Prossima missione';nx.hidden=false}
    draw()};
  function start(){al=MS[m].start();envy=[];done=false;nx.hidden=true;o.innerHTML='Tocca una caverna nella colonna di un giocatore per dargliela; se era di un altro, l\'altro resta senza. Poi premi «Controlla».';draw()}
  nx.onclick=()=>{m=(m+1)%3;start()};
  start();
};
EX['9a']=()=>({q:'Con 4 individui e 4 case, quante assegnazioni ci sono? E quante allocazioni?',
  f:[{l:'assegnazioni',a:256,t:0},{l:'allocazioni',a:24,t:0}],
  h:'Un\'assegnazione dà a ciascuno una casa qualsiasi, anche la stessa di un altro. Un\'allocazione dà case tutte diverse.',
  s:'Assegnazioni: 4 scelte per ciascuno dei 4 individui, \\(4^4 = 256\\). Allocazioni: 4 case per il primo, 3 per il secondo, 2 per il terzo, 1 per l\'ultimo, \\(4 \\cdot 3 \\cdot 2 \\cdot 1 = 24\\).'});
EX['9b']=()=>({q:'Nel gioco della lezione le preferenze sono \\(B \\spf_1 C \\spf_1 D \\spf_1 A\\), \\(B \\spf_2 D \\spf_2 A \\spf_2 C\\), \\(A \\spf_3 B \\spf_3 C \\spf_3 D\\), \\(B \\spf_4 C \\spf_4 A \\spf_4 D\\). Fai la dittatura seriale nell\'ordine 2, 4, 1, 3. Quale posizione della propria classifica ottiene il giocatore 1? E il giocatore 4?',
  f:[{l:'giocatore 1 (1 = la preferita)',a:3,t:0},{l:'giocatore 4',a:2,t:0}],
  h:'Il primo dell\'ordine prende la sua preferita; ognuno dopo prende la migliore fra quelle rimaste.',
  s:'2 prende \\(B\\); 4, senza \\(B\\), prende \\(C\\), la sua seconda scelta; 1, senza \\(B\\) e \\(C\\), prende \\(D\\), la sua terza; 3 prende \\(A\\). Il risultato è \\((D, B, A, C)\\): è Pareto stabile, come ogni dittatura seriale, anche se non è l\'equilibrio della giungla.'});

/* ===== Lezione 10: il banditore annuncia prezzi finché i mercati tornano ===== */
LAB[10]=function(){
  const h=$('#lab10');if(!h)return;
  const MAXA=6,TOL=.02;
  const win=sfida(h,'banditore','trova il prezzo di equilibrio di tre isole, con al più sei annunci ciascuna');
  /* isole inventate: Ann e Bob con utilità Cobb-Douglas e dotazioni diverse */
  const IS=[{aA:1/2,eA:[6,1],aB:1/3,eB:[2,5],tA:'x_1^{1/2}x_2^{1/2}',tB:'x_1^{1/3}x_2^{2/3}'},
    {aA:2/3,eA:[5,2],aB:1/4,eB:[1,6],tA:'x_1^{2/3}x_2^{1/3}',tB:'x_1^{1/4}x_2^{3/4}'},
    {aA:1/4,eA:[2,6],aB:3/4,eB:[5,1],tA:'x_1^{1/4}x_2^{3/4}',tB:'x_1^{3/4}x_2^{1/4}'}];
  IS.forEach(s=>{s.T=[s.eA[0]+s.eB[0],s.eA[1]+s.eB[1]];s.rs=(s.aA*s.eA[1]+s.aB*s.eB[1])/((1-s.aA)*s.eA[0]+(1-s.aB)*s.eB[0])});
  const dem=(al,e,r)=>{const w=r*e[0]+e[1];return [al*w/r,(1-al)*w]};
  const svg=svgEl(400,330,'labseg','Scatola di Edgeworth con la dotazione, la retta di bilancio al prezzo annunciato e i panieri chiesti da Ann e Bob');
  const info=el('div','pick'),o=out(),tab=el('div','labtab');let r=1;
  const sl=slider('banane per mela',.1,4,.01,1,v=>{r=v;draw()});
  const step=d=>{r=Math.round(clamp(r+d,.1,4)*100)/100;sl.set(r);draw()};
  const mi=btn('−0,01'),pp=btn('+0,01'),ann=btn('Annuncia');ann.classList.add('solid');mi.onclick=()=>step(-.01);pp.onclick=()=>step(.01);
  const row=el('div','ctl');row.append(mi,pp,ann);const nx=btn('Prossima isola'),row2=el('div','ctl');row2.append(nx);
  h.append(info,legend([['#fff','dotazione','dot'],[GRN,'retta di bilancio'],[PINK,'chiesto da Ann','dot'],[TEAL,'chiesto da Bob','ring']]),svg,sl,row,o,tab,row2);
  let k=0,log,done,retry=false;
  function draw(){const s=IS[k],T=s.T,sc=Math.min(300/T[0],240/T[1]),bw=T[0]*sc,bh=T[1]*sc,x0=(400-bw)/2+10,y0=40;
    const X=v=>x0+v*sc,Y=v=>y0+bh-v*sc;let g='<defs><clipPath id="c10"><rect x="'+x0+'" y="'+y0+'" width="'+bw+'" height="'+bh+'"/></clipPath></defs>';
    g+='<rect x="'+x0+'" y="'+y0+'" width="'+bw+'" height="'+bh+'" fill="none" stroke="#888"/>';
    g+=tx(x0,y0+bh+20,'Ann',{s:14,f:PINK,a:'start'})+tx(x0+bw,y0-10,'Bob',{s:14,f:TEAL,a:'end'});
    g+=tx(x0+bw/2,y0+bh+20,T[0]+' mele',{s:13,f:GRAY})+tx(x0-12,y0+bh/2,T[1]+' banane',{s:13,f:GRAY,x:' transform="rotate(-90 '+(x0-12)+' '+(y0+bh/2)+')"'});
    const e=s.eA,L=40;g+='<line x1="'+X(e[0]-L)+'" y1="'+Y(e[1]+L*r)+'" x2="'+X(e[0]+L)+'" y2="'+Y(e[1]-L*r)+'" stroke="'+GRN+'" stroke-width="2.4" clip-path="url(#c10)"/>';
    const last=log[log.length-1];
    /* i panieri chiesti si vedono solo per l'ultimo prezzo annunciato; se escono dalla scatola, un segno tratteggiato sul bordo */
    if(last&&Math.abs(last.r-r)<1e-9){const pin=(x,y)=>[clamp(x,0,T[0]),clamp(y,0,T[1])],a=pin(last.dA[0],last.dA[1]),b=pin(T[0]-last.dB[0],T[1]-last.dB[1]),
        outA=a[0]!==last.dA[0]||a[1]!==last.dA[1],outB=b[0]!==T[0]-last.dB[0]||b[1]!==T[1]-last.dB[1];
      g+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="7" fill="'+(outA?'none':PINK)+'" stroke="'+(outA?PINK:'#000')+'" stroke-width="2"'+(outA?' stroke-dasharray="3 3"':'')+'/>';
      g+='<circle cx="'+X(b[0])+'" cy="'+Y(b[1])+'" r="8" fill="none" stroke="'+TEAL+'" stroke-width="3"'+(outB?' stroke-dasharray="3 3"':'')+'/>'}
    g+='<circle cx="'+X(e[0])+'" cy="'+Y(e[1])+'" r="5.5" fill="#fff"/>';
    svg.innerHTML=g;
    const nm=(v,a,b)=>v+' '+(v===1?a:b);info.innerHTML='Isola '+(k+1)+' di 3. Ann ha '+nm(s.eA[0],'mela','mele')+' e '+nm(s.eA[1],'banana','banane')+', con '+K('\\uu_A = '+s.tA)+'; Bob ha '+nm(s.eB[0],'mela','mele')+' e '+nm(s.eB[1],'banana','banane')+', con '+K('\\uu_B = '+s.tB)+'. Annunci: '+log.length+' su '+MAXA+'.';
    let t='<table class="tight"><thead><tr><th>Prezzo annunciato</th><th class="n">Mele chieste</th><th class="n">Banane chieste</th></tr></thead><tbody>';
    log.forEach(l=>{t+='<tr><td>'+n2(l.r)+'</td><td class="n">'+n2(l.d[0])+' su '+T[0]+'</td><td class="n">'+n2(l.d[1])+' su '+T[1]+'</td></tr>'});
    tab.innerHTML=log.length?t+'</tbody></table>':'';
    ann.disabled=mi.disabled=pp.disabled=done||log.length>=MAXA;sl.input.disabled=done}
  function start(){log=[];done=false;r=1;sl.set(1);nx.hidden=true;
    o.innerHTML='Muovi il prezzo e premi «Annuncia»: Ann e Bob dicono che cosa comprerebbero a quel prezzo, e i loro panieri compaiono nella scatola. Il mercato torna quando i due punti coincidono.';draw()}
  ann.onclick=()=>{if(done||log.length>=MAXA)return;const s=IS[k],dA=dem(s.aA,s.eA,r),dB=dem(s.aB,s.eB,r),d=[dA[0]+dB[0],dA[1]+dB[1]],T=s.T;log.push({r,dA,dB,d});
    const ex=d[0]-T[0];
    if(Math.abs(r-s.rs)/s.rs<=TOL+1e-9){done=true;const xA=dem(s.aA,s.eA,s.rs),xB=dem(s.aB,s.eB,s.rs),r2=v=>Math.round(v*100)/100,exact=Math.abs(r-s.rs)<.004;
      o.innerHTML=ok(exact?'Equilibrio:':'Ci sei:')+(exact?' a '+n2(r)+' banane per mela i due panieri coincidono, e tornano entrambi i mercati.':' a '+n2(r)+' banane per mela i due panieri quasi coincidono: sei entro il 2%. Il prezzo esatto è '+n2(s.rs)+'.')+' Al prezzo di equilibrio Ann chiede '+K(bt(xA.map(r2)))+', Bob '+K(bt(xB.map(r2)))+'.';
      if(k===IS.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossima isola';nx.hidden=false}
    else{o.innerHTML='A '+n2(r)+' le mele '+(ex>0?'non bastano: ne mancano '+n2(ex):'avanzano: ne restano '+n2(-ex))+', e le banane '+(ex>0?'avanzano':'non bastano')+'. '+(ex>0?'Le mele sono troppo a buon mercato.':'Le mele sono troppo care.');
      if(log.length>=MAXA){o.innerHTML+=' '+ko('Annunci finiti:')+' il prezzo di equilibrio stava fra '+n2(Math.floor(s.rs*.9*10)/10)+' e '+n2(Math.ceil(s.rs*1.1*10)/10)+'. Si ricomincia con questa isola.';nx.textContent='Riprova';nx.hidden=false;done=true;retry=true}}
    draw()};
  nx.onclick=()=>{if(!retry)k=(k+1)%IS.length;retry=false;start()};
  start();
};
EX['10a']=()=>({q:'Dalla simulazione del primo parziale: \\(\\sN = \\{A, B\\}\\), \\(\\uu_A = x_1x_2\\), \\(\\uu_B = x_1^2x_2\\), \\(e_A = (2, 3)\\), \\(e_B = (5, 4)\\). Ai prezzi \\((2, 1)\\), quanto bene 1 chiede \\(A\\)? E quanto ne chiedono in tutto \\(A\\) e \\(B\\)?',
  f:[{l:'bene 1 chiesto da A',a:1.75,t:.005},{l:'bene 1 chiesto in tutto',a:1.75+28/6,t:.01}],
  h:'Ai prezzi \\((2, 1)\\) le ricchezze sono i valori delle dotazioni. \\(\\uu_A\\) spende metà della ricchezza per bene; \\(\\uu_B = x_1^2x_2\\) è una trasformazione crescente di \\(x_1^{2/3}x_2^{1/3}\\), quindi spende due terzi nel bene 1.',
  s:'Ricchezze: \\(2 \\cdot 2 + 3 = 7\\) e \\(2 \\cdot 5 + 4 = 14\\). \\(A\\) spende 3,5 nel bene 1 e ne chiede 1,75; \\(B\\) spende \\(28/3\\) e ne chiede \\(14/3 \\approx 4{,}67\\). In tutto circa 6,42, ma ce ne sono 7: a quel prezzo il bene 1 avanza, quindi in equilibrio il suo prezzo deve essere più basso di 2.'});
EX['10b']=()=>({q:'Sull\'isola della lezione Ann ha ora 6 mele e 3 banane, Bob sempre 6 banane; le utilità sono le stesse, \\(\\uu_1 = x_1^{2/3}x_2^{1/3}\\) e \\(\\uu_2 = x_1^{1/3}x_2^{2/3}\\). Quante banane vale una mela in equilibrio? E quante mele tiene Ann?',
  f:[{l:'r di equilibrio',a:2,t:.002},{l:'mele di Ann',a:5,t:.005}],
  h:'Ai prezzi \\((r, 1)\\) Ann vale \\(6r + 3\\) e spende due terzi nelle mele; Bob vale 6 e spende un terzo nelle mele. Le mele sono 6.',
  s:'Ann chiede \\(\\tfrac23(6r+3)/r = 4 + 2/r\\) mele, Bob \\(\\tfrac13 \\cdot 6/r = 2/r\\). Il mercato torna se \\(4 + 4/r = 6\\), cioè \\(r = 2\\). Ann tiene 5 mele e Bob ne compra una. Controllo sulle banane: Ann ne chiede \\(\\tfrac13 \\cdot 15 = 5\\), Bob \\(\\tfrac23 \\cdot 6 = 4\\), in tutto 9, quante ce ne sono.'});

/* ===== Lezione 11: dall'albero alla matrice ===== */
LAB[11]=function(){
  const h=$('#lab11');if(!h)return;
  const MAXE=2;
  const win=sfida(h,'matrice','riempi la forma normale di tre giochi, con al più due errori per albero');
  const it=(t,c)=>'<i class="'+(c||'')+'" style="font-family:var(--serif)">'+t+'</i>';
  const pr=(i,j,R,C)=>'('+it(R[i],'k-pink')+', '+it(C[j],'k-blue')+')';
  const TR=[{t:'il gioco dei prezzi sequenziale',W:300,H:226,ps:13,
      nodes:[{id:'r',x:150,y:34,p:'1'},{id:'a',x:75,y:112,p:'2',lx:-14,ly:-4},{id:'b',x:225,y:112,p:'2',lx:14,ly:-4},
        {id:'aa',x:38,y:188,pay:[1,1]},{id:'ab',x:112,y:188,pay:[0,2]},{id:'ba',x:188,y:188,pay:[2,0]},{id:'bb',x:262,y:188,pay:[0.5,0.5]}],
      edges:[['r','a','H',-9],['r','b','L',9],['a','aa','H',-9],['a','ab','L',9],['b','ba','H′',-9],['b','bb','L′',9]],infos:[],
      R:['H','L'],C:['HH′','HL′','LH′','LL′'],path:(i,j)=>{const s2=[['H','H'],['H','L'],['L','H'],['L','L']][j];return i===0?['r','a',s2[0]==='H'?'aa':'ab']:['r','b',s2[1]==='H'?'ba':'bb']}},
    {t:'il gioco con tre decisioni',W:400,H:200,lift:true,
      nodes:[{id:'r',x:50,y:70,p:'1'},{id:'o1',x:50,y:150,pay:[2,2]},{id:'n2',x:180,y:70,p:'2'},{id:'o2',x:180,y:150,pay:[1,3]},
        {id:'n3',x:310,y:70,p:'1'},{id:'a',x:270,y:150,pay:[4,2]},{id:'b',x:350,y:150,pay:[3,4]}],
      edges:[['r','o1','O'],['r','n2','I'],['n2','o2','O'],['n2','n3','I'],['n3','a','A',-9],['n3','b','B',9]],infos:[],
      R:['OA','OB','IA','IB'],C:['O','I'],path:(i,j)=>i<2?['r','o1']:j===0?['r','n2','o2']:['r','n2','n3',i===2?'a':'b']},
    {t:'un gioco nuovo, con un insieme di informazione con due nodi',W:380,H:276,
      nodes:[{id:'r',x:200,y:34,p:'1'},{id:'u',x:110,y:104,p:'2',lx:-14,ly:-4},{id:'d',x:290,y:104,p:'2',lx:14,ly:-4},
        {id:'n3',x:60,y:174,p:'1',lx:-14,ly:-4},{id:'ur',x:160,y:174,pay:[1,2]},{id:'dl',x:250,y:174,pay:[2,2]},{id:'dr',x:330,y:174,pay:[0,3]},
        {id:'ula',x:28,y:240,pay:[3,1]},{id:'ulb',x:92,y:240,pay:[0,0]}],
      edges:[['r','u','U',-9],['r','d','D',9],['u','n3','l',-9],['u','ur','r',9],['d','dl','l',-9],['d','dr','r',9],['n3','ula','a',-9],['n3','ulb','b',9]],infos:[['u','d']],
      R:['Ua','Ub','Da','Db'],C:['l','r'],path:(i,j)=>i<2?(j===0?['r','u','n3',i===0?'ula':'ulb']:['r','u','ur']):['r','d',j===0?'dl':'dr']}];
  const host=el('div'),mat=el('div','labmat'),o=out(),row=el('div','ctl'),nx=btn('Prossimo albero'),redo=btn('Rifai questo albero');row.append(redo,nx);
  const info=el('div','pick');host.style.cssText='width:100%;max-width:30rem';
  h.append(info,legend([[P1C,'giocatore 1','box'],[P2C,'giocatore 2','box'],['#fff','insieme di informazione con più nodi','dash'],[YEL,'la partita del profilo scelto']]),host,mat,o,row);
  let k=0,T,fill,selc,err,tries,flash=null,done;
  const leafOf=(i,j)=>{const p=T.path(i,j);return p[p.length-1]};
  const story=(i,j)=>{const p=T.path(i,j),N={};T.nodes.forEach(n=>N[n.id]=n);
    return p.slice(0,-1).map((u,q)=>{const e=T.edges.find(e=>e[0]===u&&e[1]===p[q+1]);return 'il giocatore '+N[u].p+' sceglie '+it(e[2])}).join(', ')};
  function drawTree(){const N={};T.nodes.forEach(n=>N[n.id]=n);let s='';
    if(flash){const p=flash.path;for(let q=0;q+1<p.length;q++){const a=N[p[q]],b=N[p[q+1]];s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+YEL+'" stroke-width="5" stroke-linecap="round" opacity=".55"/>'}}
    let gt=gameTree({nodes:T.nodes,edges:T.edges,infos:T.infos,ps:T.ps});if(T.lift)gt=gt.replace(/(<text x="[\d.]+" y=")68(")/g,'$160$2');s+=gt;
    T.nodes.filter(n=>n.pay).forEach(n=>{const bad=flash&&flash.bad===n.id,good=flash&&flash.good===n.id;
      s+='<g data-leaf="'+n.id+'" style="cursor:pointer"><rect x="'+(n.x-28)+'" y="'+(n.y-12)+'" width="56" height="38" rx="7" fill="'+(bad?'rgba(252,98,85,.35)':good?'rgba(131,193,103,.3)':'rgba(255,255,255,.04)')+'" stroke="'+(bad?RED:good?GRN:'#444')+'"/>'+
        '<rect x="'+(n.x-4)+'" y="'+(n.y-4)+'" width="8" height="8" fill="#fff"/></g>'});
    host.innerHTML='<svg viewBox="0 0 '+T.W+' '+T.H+'" class="labseg" role="img" aria-label="Albero del gioco: tocca il nodo terminale a cui porta il profilo scelto">'+s+'</svg>'}
  function drawMat(){let t='<table><thead><tr><th></th>'+T.C.map(c=>'<th>'+it(c,'k-blue')+'</th>').join('')+'</tr></thead><tbody>';
    T.R.forEach((rw,i)=>{t+='<tr><th>'+it(rw,'k-pink')+'</th>';T.C.forEach((c,j)=>{const f=fill[i][j],on=selc&&selc[0]===i&&selc[1]===j;
      t+='<td><button type="button" class="btn" data-i="'+i+'" data-j="'+j+'" aria-pressed="'+on+'"'+(f||done?' disabled':'')+'>'+(f?'<span style="color:'+P1C+'">'+fmt(f[0])+'</span>, <span style="color:'+P2C+'">'+fmt(f[1])+'</span>':'?')+'</button></td>'});t+='</tr>'});
    mat.innerHTML=t+'</tbody></table>';renderMath(mat)}
  function draw(){info.innerHTML='Albero '+(k+1)+' di 3: '+T.t+'. Errori: '+err+' su '+MAXE+'.';drawTree();drawMat()}
  function start(){T=TR[k];fill=T.R.map(()=>T.C.map(()=>null));selc=null;err=0;tries=0;flash=null;done=false;nx.hidden=true;redo.hidden=true;
    o.innerHTML='Tocca una casella della matrice: è un profilo di strategie. Poi tocca nell\'albero il nodo terminale a cui porta quel profilo.';draw()}
  mat.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b||done)return;selc=[+b.dataset.i,+b.dataset.j];tries=0;flash=null;
    o.innerHTML='Profilo '+pr(selc[0],selc[1],T.R,T.C)+': parti dalla radice e, a ogni nodo, segui l\'azione che la strategia di chi muove prescrive lì. A quale nodo terminale arrivi?';draw()});
  host.addEventListener('click',e=>{const g=e.target.closest('g[data-leaf]');if(!g||done)return;
    if(!selc){o.innerHTML='Prima tocca una casella della matrice.';return}
    const [i,j]=selc,want=leafOf(i,j),N={};T.nodes.forEach(n=>N[n.id]=n);
    if(g.dataset.leaf===want){fill[i][j]=N[want].pay;flash={path:T.path(i,j),good:want};
      o.innerHTML=ok('Sì:')+' con '+pr(i,j,T.R,T.C)+' '+story(i,j)+'.';selc=null}
    else{err++;tries++;flash={bad:g.dataset.leaf,path:[]};
      if(tries>=2){fill[i][j]=N[want].pay;flash={path:T.path(i,j),good:want,bad:g.dataset.leaf};o.innerHTML=ko('No.')+' La partita era: '+story(i,j)+'.';selc=null}
      else o.innerHTML=ko('No:')+' quella partita non è '+pr(i,j,T.R,T.C)+'. Ricorda che la strategia di un giocatore dice che cosa fa in ogni suo insieme di informazione: segui solo le azioni del profilo.'}
    if(fill.every(rw=>rw.every(f=>f))){done=true;
      if(err<=MAXE){o.innerHTML+=' '+ok('Matrice completa.')+(k===1?' Le righe '+it('OA','k-pink')+' e '+it('OB','k-pink')+' sono uguali: uscendo subito, la seconda scelta non conta, ma il piano deve dirla lo stesso.':k===2?' Anche qui due righe uguali, '+it('Da','k-pink')+' e '+it('Db','k-pink')+'.':'');
        if(k===TR.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo albero';nx.hidden=false}
      else{o.innerHTML+=' Matrice completa, ma con '+err+' errori: rifai questo albero.';redo.hidden=false}}
    draw()});
  nx.onclick=()=>{k=(k+1)%TR.length;start()};redo.onclick=start;
  start();
};
EX['11a']=()=>({q:'Nel gioco dei prezzi sequenziale le imprese hanno tre prezzi invece di due: alto, medio e basso. L\'impresa 2 vede la scelta dell\'impresa 1. Quante strategie ha l\'impresa 2? E quante celle ha la forma normale?',
  f:[{l:'strategie dell\'impresa 2',a:27,t:0},{l:'celle della matrice',a:81,t:0}],
  h:'L\'impresa 2 ha un insieme di informazione per ogni prezzo che può osservare, e in ciascuno sceglie fra tre prezzi.',
  s:'Tre insiemi di informazione, tre azioni in ciascuno: \\(3^3 = 27\\) strategie, una per ogni modo di rispondere ai tre prezzi possibili. L\'impresa 1 ne ha 3, quindi le celle sono \\(3 \\cdot 27 = 81\\).'});
EX['11b']=()=>({q:'Nel gioco dei prezzi sequenziale della lezione (payoff in milioni), quanto guadagna l\'impresa 1 con il profilo \\((L,\\ HL\')\\)? E quanto guadagna l\'impresa 2 con \\((H,\\ LH\')\\)?',
  f:[{l:'impresa 1, profilo (L, HL′)',a:.5,t:.001},{l:'impresa 2, profilo (H, LH′)',a:2,t:.001}],
  h:'La strategia dell\'impresa 2 si legge così: la prima lettera è la risposta a \\(H\\), la seconda la risposta a \\(L\\).',
  s:'Con \\((L, HL\')\\) l\'impresa 1 sceglie \\(L\\) e l\'impresa 2 risponde \\(L\'\\): prezzi bassi per entrambe, 0,5 ciascuna. Con \\((H, LH\')\\) l\'impresa 1 sceglie \\(H\\) e l\'impresa 2 risponde \\(L\\): prende tutto il mercato, 2 milioni.'});

/* ===== Lezione 12: il punto debole di tre avversari a sasso, carta, forbici ===== */
LAB[12]=function(){
  const h=$('#lab12');if(!h)return;
  const MAXT=2;
  const win=sfida(h,'rps','batti tre avversari: la miglior risposta alle loro abitudini, l\'ultima con una strategia mista');
  const A=['R','P','S'],NAME={R:'sasso',P:'carta',S:'forbici'},beat={R:'S',S:'P',P:'R'};
  const u=(i,j)=>i===j?0:beat[A[i]]===A[j]?1:-1;
  const OPP=[{c:[20,12,8],t:'Trova una miglior risposta alle sue abitudini.'},
    {c:[16,10,14],t:'Trova una miglior risposta. Attenzione: battere la mossa più frequente non basta sempre.'},
    {c:[18,6,12],t:'Qui due mosse rendono lo stesso. Trova una strategia mista, con almeno il 20% su ciascuna delle due, che sia comunque una miglior risposta.'}];
  OPP.forEach((p,q)=>{const r=rnd(1212+q),seq=[];p.c.forEach((n,i)=>{for(let k=0;k<n;k++)seq.push(A[i])});p.seq=shuffle(seq,r);p.n=seq.length;p.th=p.c.map(n=>n/p.n)});
  const Wd=360,Hd=300,TA=[40,262],TP=[180,30],TS=[320,262];
  const svg=svgEl(Wd,Hd,'labtri','Triangolo delle strategie miste: il punto dice con che probabilità giochi sasso, carta e forbici');
  const mis=el('div','pick'),hist=el('div','labhist'),o=out(),row=el('div','ctl'),go=btn('Gioca');go.classList.add('solid');const nx=btn('Prossimo avversario');row.append(go,nx);
  h.append(mis,hist,svg,row,o);
  const det=(TP[1]-TS[1])*(TA[0]-TS[0])+(TS[0]-TP[0])*(TA[1]-TS[1]);
  function bary(x,y){let l0=((TP[1]-TS[1])*(x-TS[0])+(TS[0]-TP[0])*(y-TS[1]))/det,l1=((TS[1]-TA[1])*(x-TS[0])+(TA[0]-TS[0])*(y-TS[1]))/det,l2=1-l0-l1;
    let v=[l0,l1,l2].map(z=>Math.max(0,z));const s=v[0]+v[1]+v[2];v=v.map(z=>z/s);
    const q=[Math.round(v[0]*20)/20,Math.round(v[1]*20)/20,0];q[2]=Math.round((1-q[0]-q[1])*20)/20;if(q[2]<0){q[1]=Math.round((q[1]+q[2])*20)/20;q[2]=0}return q}
  const xy=w=>[w[0]*TA[0]+w[1]*TP[0]+w[2]*TS[0],w[0]*TA[1]+w[1]*TP[1]+w[2]*TS[1]];
  let k=0,sig,tries,done,restart=false;
  const pure=p=>A.map((_,i)=>p.th.reduce((s,t,j)=>s+t*u(i,j),0));
  const pc=v=>Math.round(v*100)+'%';
  function draw(){const p=OPP[k],[px,py]=xy(sig);
    let s='<path d="M'+TA+'L'+TP+'L'+TS+'Z" fill="#0d1418" stroke="#555"/>';
    s+=tx(TP[0],TP[1]-12,'carta (P)',{s:14})+tx(TA[0]-14,TA[1]+26,'sasso (R)',{s:14,a:'start'})+tx(TS[0]+14,TS[1]+26,'forbici (S)',{s:14,a:'end'});
    s+='<circle cx="'+px+'" cy="'+py+'" r="10" fill="'+TEAL+'" stroke="#000" stroke-width="2" style="cursor:grab"/>';
    svg.innerHTML=s;
    mis.innerHTML='Avversario '+(k+1)+' di 3. '+p.t+' Tentativi: '+tries+' su '+MAXT+'.';
    hist.innerHTML='<div class="seq">'+p.seq.map(a=>'<i class="m'+a+'">'+a+'</i>').join('')+'</div><div>Le sue ultime '+p.n+' mani: sasso '+p.c[0]+' volte, carta '+p.c[1]+', forbici '+p.c[2]+'. La tua convinzione: le stesse proporzioni.</div>';
    go.disabled=done}
  function line(){return 'La tua strategia mista: sasso '+pc(sig[0])+', carta '+pc(sig[1])+', forbici '+pc(sig[2])+'.'}
  function start(){sig=[1/3,1/3,1/3].map(v=>Math.round(v*20)/20);sig[2]=Math.round((1-sig[0]-sig[1])*20)/20;tries=0;done=false;nx.hidden=true;draw();
    o.innerHTML=line()+' Trascina il punto e premi «Gioca»: vinci se il tuo payoff atteso, calcolato con le sue frequenze, è il più alto possibile.'}
  drag(svg,e=>{if(done)return;const [x,y]=svgPoint(svg,e,Wd,Hd);sig=bary(x,y);draw();o.innerHTML=line()});
  go.onclick=()=>{if(done)return;const p=OPP[k],pu=pure(p),best=Math.max(...pu),U=sig.reduce((s,v,i)=>s+v*pu[i],0);tries++;
    const why='Contro queste abitudini il sasso rende '+n2(pu[0])+', la carta '+n2(pu[1])+', le forbici '+n2(pu[2])+'.';
    let good=U>=best-1e-9;if(k===2)good=good&&sig[0]>=.2-1e-9&&sig[1]>=.2-1e-9;
    if(good){done=true;
      o.innerHTML=ok('Colpito:')+' payoff atteso '+n2(U)+', il massimo possibile. '+why+(k===1?' La mossa più frequente è il sasso, e la carta lo batte; ma la carta perde contro le forbici, che sono quasi altrettanto frequenti.':k===2?' Una strategia mista rende la media pesata delle sue mosse: è una miglior risposta solo se mette peso soltanto sulle mosse migliori.':'');
      if(k===OPP.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo avversario';nx.hidden=false}
    else if(tries>=MAXT){done=true;o.innerHTML=ko('Non è una miglior risposta.')+' Payoff atteso '+n2(U)+', ma si poteva arrivare a '+n2(best)+'. '+why+' Si ricomincia dal primo avversario.';restart=true;nx.textContent='Ricomincia';nx.hidden=false}
    else o.innerHTML=ko('Non ancora:')+' payoff atteso '+n2(U)+(k===2&&U>=best-1e-9?': rende il massimo, ma non è abbastanza mista.':'. Esiste una strategia che rende di più.')+' '+line();
    draw()};
  nx.onclick=()=>{k=restart?0:(k+1)%OPP.length;restart=false;start()};
  start();
};
EX['12a']=()=>({q:'Nella battaglia dei sessi (payoff \\((2, 1)\\) se entrambi scelgono \\(A\\), \\((1, 2)\\) se entrambi scelgono \\(B\\), \\((0, 0)\\) altrimenti) il giocatore 1 gioca \\(\\sig_1 = (0{,}4;\\ 0{,}6)\\) e crede \\(\\bel_{-1} = (0{,}25;\\ 0{,}75)\\), con le azioni nell\'ordine \\((A, B)\\). Quanto vale il suo payoff atteso? E quello del giocatore 2, se gioca proprio \\((0{,}25;\\ 0{,}75)\\) e crede che il giocatore 1 giochi \\((0{,}4;\\ 0{,}6)\\)?',
  f:[{l:'payoff atteso del giocatore 1',a:.65,t:.001},{l:'payoff atteso del giocatore 2',a:1,t:.001}],
  h:'Solo le celle \\((A, A)\\) e \\((B, B)\\) danno qualcosa. Il loro peso è il prodotto delle due probabilità.',
  s:'Giocatore 1: \\(0{,}4 \\cdot 0{,}25 \\cdot 2 + 0{,}6 \\cdot 0{,}75 \\cdot 1 = 0{,}2 + 0{,}45 = 0{,}65\\). Giocatore 2: \\(0{,}4 \\cdot 0{,}25 \\cdot 1 + 0{,}6 \\cdot 0{,}75 \\cdot 2 = 0{,}1 + 0{,}9 = 1\\).'});
EX['12b']=()=>({q:'Nel gioco «chi dice il numero più grande» (vince 1, perde \\(-1\\), parità 0) credi che l\'altro dica un numero a caso, uniforme fra 0 e 1. Quanto vale in media dire 0,8? E quale numero ti dà payoff atteso zero?',
  f:[{l:'payoff atteso dicendo 0,8',a:.6,t:.001},{l:'numero con payoff atteso zero',a:.5,t:.001}],
  h:'Chiediti con che probabilità l\'altro dice un numero più piccolo del tuo, e con quale uno più grande.',
  s:'Il payoff atteso di \\(x\\) è \\(x \\cdot 1 + (1-x)\\cdot(-1) = 2x - 1\\): con 0,8 vale 0,6, e vale zero con \\(x = 0{,}5\\). Con questa convinzione la miglior risposta è dire 1.'});
})();
