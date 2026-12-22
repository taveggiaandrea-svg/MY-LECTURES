/* Microeconomia: sfide «Ora tocca a te» ed esercizi «Calcola tu» delle lezioni 1-5 (dicembre 2026).
   LAB[N] parte dopo INIT[N], quando la lezione N si apre la prima volta; ogni sfida si monta in <div class="w" id="labN">.
   Persone, clienti e numeri delle sfide sono inventati o estratti a caso, e ogni didascalia lo dice.
   Tutto sta dentro una funzione: i nomi di questo file non si scontrano con quelli delle lezioni. */
(function(){
/* riga della sfida: obiettivo e stella quando è superata (resta salvata nel browser), coriandoli */
function sfida(host,id,goal){
  const tag=el('div','labtag','Sfida · '+goal),star=el('b','sfok');tag.append(star);host.append(tag);
  const key='sfida|micro|'+id;try{if(localStorage.getItem(key)==='1')star.textContent='★'}catch(e){}
  return ()=>{star.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}coriandoli(host)};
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
})();
