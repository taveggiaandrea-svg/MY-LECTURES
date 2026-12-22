/* Lezione 5: Karger e l'amplificazione */
(function(){
STELLE[5]=['duefili','acqua','pizzica','scommessa','settegiri','cancella','fermati','sfida|alg|pizzichi'];
const G8={P:[[70,60],[70,200],[210,60],[210,200],[350,60],[350,200],[490,60],[490,200]],E:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3],[2,4],[3,5],[4,5],[4,6],[4,7],[5,6],[5,7],[6,7]]};
/* una corsa di Karger: grandezza del taglio trovato */
function karger(n,E,r){const c=Array.from({length:n},(_,i)=>i);let k=n,A=E;while(k>2){A=A.filter(([a,b])=>c[a]!==c[b]);const [a,b]=A[Math.floor(r()*A.length)],x=c[a],y=c[b];for(let i=0;i<n;i++)if(c[i]===y)c[i]=x;k--}return A.filter(([a,b])=>c[a]!==c[b]).length}
/* rete da contrarre con il dito. fine(taglio) quando restano due gruppi */
function pizzico(h,label,o){let G,g,E,busy=false;const svg=tela(560,o.H||262,label,'36rem');h.append(svg);
  const nome=q=>q.v.map(i=>i+1).sort((a,b)=>a-b).join(q.v.some(i=>i>8)?' ':''),of=v=>g.findIndex(q=>q.v.includes(v));
  function draw(){const L=E.map(([a,b])=>[of(a),of(b)]);const V=L.map((e,i)=>[...e,i]).filter(e=>e[0]!==e[1]).map(e=>e[0]<e[1]?e:[e[1],e[0],e[2]]);const two=g.length===2;
    svg.innerHTML=rete({P:g.map(q=>[q.x,q.y]),E:V.map(e=>[e[0],e[1]])},{te:!two,tw:15,e:()=>two?{c:ORG,w:3.4}:{w:2.6,c:'#74838b'},n:i=>({nome:nome(g[i]),r:Math.min(34,15+3.2*(g[i].v.length-1)+(g[i].v.length>1?3:0)),f:two?(i?'#4a1d43':'#2c4a22'):g[i].v.length>1?'#17384a':'#10181c',c:two?(i?PINK:GRN):g[i].v.length>1?BLUE:'#cfd8dc',w:2.6}),s:14});
    svg._v=V}
  /* allontana i gruppi troppo vicini; con due soli gruppi li mette affiancati */
  const spazio=P=>{const H=o.H||262;if(P.length===2){const l=P[0][0]<=P[1][0];return [[l?150:410,H/2],[l?410:150,H/2]]}for(let t=0;t<60;t++)for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let dx=P[i][0]-P[j][0],dy=P[i][1]-P[j][1],d=Math.hypot(dx,dy);if(d>=96)continue;if(d<1){dx=1;dy=.3;d=1}const q=(96-d)/d*.3;P[i]=[clamp(P[i][0]+dx*q,40,520),clamp(P[i][1]+dy*q,36,H-36)];P[j]=[clamp(P[j][0]-dx*q,40,520),clamp(P[j][1]-dy*q,36,H-36)]}return P};
  toccaG(svg,null,i=>{if(busy||g.length<=2)return;const [a,b]=svg._v[i],A=g[a],B=g[b],k=B.v.length/(A.v.length+B.v.length),arco=E[svg._v[i][2]],da=g.map(q=>[q.x,q.y]);let T=da.map(p=>p.slice());T[a]=[A.x+(B.x-A.x)*k,A.y+(B.y-A.y)*k];T.splice(b,1);T=spazio(T);T.splice(b,0,T[b>a?a:a-1]);busy=true;
    moto(420,u=>{g.forEach((q,j)=>{const w=j===a||j===b?u*.95:u;q.x=da[j][0]+(T[j][0]-da[j][0])*w;q.y=da[j][1]+(T[j][1]-da[j][1])*w});draw()},()=>{A.x=T[a][0];A.y=T[a][1];A.v=A.v.concat(B.v);g.splice(b,1);E=E.filter(([p,q])=>of(p)!==of(q));busy=false;draw();o.on(g.length,E.length,arco,g)})});
  return {svg,start(N){G=N;g=G.P.map((p,i)=>({v:[i],x:p[0],y:p[1]}));E=G.E.slice();draw()},get E(){return E}}}
INIT[5]=function(){
  /* taglio con il dito */
  (function(){
    const h=$('#a5taglio');let S=new Set([0,2,4]);const svg=tela(560,262,'Rete di otto vertici e il taglio scelto','36rem'),o=out();h.append(svg,o);const m=missione(h,'duefili','Trova il taglio più piccolo di tutti.');
    toccaG(svg,v=>{S.has(v)?S.delete(v):S.add(v);draw(1)});
    function draw(u){const k=G8.E.filter(([a,b])=>S.has(a)!==S.has(b)).length;svg.innerHTML=rete(G8,{r:19,tn:1,e:i=>S.has(G8.E[i][0])!==S.has(G8.E[i][1])?{c:ORG,w:3.8}:null,n:i=>S.has(i)?{f:'#2c4a22',c:GRN,w:3}:null});
      o.innerHTML=S.size===0||S.size===8?'Un taglio vuole vertici da tutte e due le parti.':'Archi da recidere: '+num(k)+'.'+(k===2?' '+bene('È il minimo')+': con uno solo la rete resta unita.':S.size===1||S.size===7?' Anche isolare un vertice solo è un taglio.':'');if(u)m(k===2)}
    draw();
  })();
  /* acqua nei tubi */
  (function(){
    const h=$('#a5acqua'),N=['s','a','b','c','d','e','t'],P=[[50,140],[190,42],[190,140],[190,238],[340,72],[340,208],[490,140]],E=[[0,1],[0,2],[0,3],[1,4],[2,4],[2,5],[3,5],[4,6],[5,6]],W=[[0,3,7],[2,6,8]];let f=0,S=new Set([0]);const svg=tela(540,280,'Rete di tubi da s a t','35rem'),o=out(),b=pieno('Apri una strada'),z=btn('Chiudi l\'acqua');b.onclick=()=>{f=Math.min(3,f+1);draw(1)};z.onclick=()=>{f=0;draw()};h.append(svg,riga(b,z),o);const m=missione(h,'acqua','Apri tutta l\'acqua che passa, poi trova il confine che spiega perché non ne passa di più.');
    toccaG(svg,v=>{if(v===0||v===6)return;S.has(v)?S.delete(v):S.add(v);draw(1)});
    function draw(u){const v=Math.min(2,f),on=new Set(W.slice(0,v).flat()),k=E.filter(([a,c])=>S.has(a)!==S.has(c)).length;let s='';E.forEach(([a,c],i)=>{const x=S.has(a)!==S.has(c),q=on.has(i);s+=freccia(...P[a],...P[c],{c:q?BLUE:'#5b676d',w:q?5:2.2,r1:19,r2:20,head:q});if(x){const mx=(P[a][0]+P[c][0])/2,my=(P[a][1]+P[c][1])/2,L=Math.hypot(P[c][0]-P[a][0],P[c][1]-P[a][1]),nx=(P[c][1]-P[a][1])/L*13,ny=-(P[c][0]-P[a][0])/L*13;s+=line(mx-nx,my-ny,mx+nx,my+ny,ORG,4.5,' stroke-linecap="round"')}});
      svg.innerHTML=s+P.map((p,i)=>nodo(p[0],p[1],N[i],{r:19,t:i===0||i===6?undefined:'n'+i,f:S.has(i)?'#2c4a22':'#10181c',c:S.has(i)?GRN:'#cfd8dc',w:i===0||i===6?3.4:2})).join('');
      o.innerHTML='Acqua da s a t: '+num(v)+'. Tubi attraversati dal confine: '+num(k)+'. '+(f>=3||f===2&&k===2?(k===2?bene('2 = 2')+': i due tubi sono pieni, di qui non passa altro.':'Non c\'è un\'altra strada libera. Quale confine lo dimostra?'):f===0?'Nessuna strada aperta.':v+' ≤ '+k+', come deve essere.');if(u)m(f>=2&&k===2)}
    draw();
  })();
  /* contrazione */
  (function(){
    const h=$('#a5pizzica'),o=out(),z=btn('Ricomincia');const pz=pizzico(h,'Rete da contrarre toccando gli archi',{on:(n,e,a)=>{const ponte=a[0]===2&&a[1]===4||a[0]===3&&a[1]===5;if(ponte)persa=true;say(n,e,ponte);m(n===2&&e===2)}});let persa=false;h.append(riga(z),o);const m=missione(h,'pizzica','Arriva a due gruppi con due soli archi fra loro.');
    const say=(n,e,p)=>{o.innerHTML=n===2?'Due gruppi, '+num(e)+' archi fra loro. '+(e===2?bene('È il taglio minimo')+'.':male('Taglio valido, ma troppo grande')+'. Quale arco non andava pizzicato?'):'Vertici: '+num(n)+', archi: '+num(e)+'. '+(p?male('Hai fuso le due sponde')+': il taglio da 2 non si può più ottenere.':persa?'Il taglio da 2 è già perso.':n===8?'Tocca un arco qualsiasi.':'')};
    const R=()=>{persa=false;pz.start(G8);say(8,14)};z.onclick=R;R();
  })();
  /* tante corse */
  (function(){
    const h=$('#a5corse'),r=seme(11),H=[Array(12).fill(0),Array(12).fill(0)];let n=0,sc=null;const svg=tela(560,262,'Istogramma dei tagli trovati dai due algoritmi','36rem'),o=out(),b1=btn('1 corsa'),b2=pieno('500 corse');
    const go=(k,z)=>{for(let i=0;i<k;i++){H[0][karger(8,G8.E,r)]++;const x=Array.from({length:8},()=>r()<.5);H[1][G8.E.filter(([a,b])=>x[a]!==x[b]).length]++}n+=k;draw(!z)};b1.onclick=()=>go(1);b2.onclick=()=>go(500);h.append(scelta('Karger trova il taglio da 2',[[4,'4 volte su 100'],[20,'20 su 100'],[60,'60 su 100']],null,v=>{sc=v;draw(1)}),svg,riga(b1,b2),o);const m=missione(h,'scommessa','Scommetti, poi controlla con almeno 1.000 corse. Se hai perso, correggi la scommessa.');
    go(20,1);
    function draw(u){let s='';const X=k=>58+k*44,Y=v=>214-Math.min(.42,v)/.42*180;for(let v=0;v<=.4;v+=.1)s+=line(50,Y(v),548,Y(v),'#1f272c',1)+tx(44,Y(v)+5,Math.round(v*100)+'%',{s:13,f:GRAY,a:'end'});for(let k=0;k<=10;k++){const a=n?H[0][k]/n:0,b=n?H[1][k]/n:0;s+=rect(X(k),Y(a).toFixed(1),17,(214-Y(a)).toFixed(1),BLUE)+rect(X(k)+18,Y(b).toFixed(1),17,(214-Y(b)).toFixed(1),'#76828a')+tx(X(k)+17,233,k,{s:13.5,f:k===2?GRN:GRAY,w:k===2?700:400})}
      svg.innerHTML=s+line(50,214,548,214,'#fff',1.4)+tx(300,256,'archi del taglio trovato',{s:13.5,f:GRAY});
      o.innerHTML=!n?'Nessuna corsa ancora.':'Corse: '+num(fk(n))+'. Taglio da 2: Karger '+num(fe(H[0][2]/n*100,1)+'%')+', monete '+num(fe(H[1][2]/n*100,1)+'%')+'.'+(n>=1000&&sc!==null?(sc===20?' '+bene('Scommessa vinta')+': molto sopra il 3,6% garantito.':' '+male('Scommessa persa.')):'');if(u)m(n>=1000&&sc===20)}
    draw();
  })();
  /* giri di corse */
  (function(){
    const h=$('#a5giri'),NN=[10,30,50,100,1000];let j=1,k=3;const svg=tela(560,264,'Probabilità di fallire dopo un certo numero di giri','36rem'),o=out();h.append(svg,cur('vertici n',0,4,1,j,v=>{j=v;draw(1)},v=>fk(NN[v])),cur('giri da n²/2 corse',1,14,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'settegiri','Con 30 vertici, porta l\'errore sotto 1 su 1.000 con meno corse possibili.');
    const sil=n=>{const l=Math.log10(7)+(n-1)*Math.log10(2);return l<6?fk(7*2**(n-1)):l<12?fe(7*2**(n-1)/1e9,1)+' miliardi di':fe(10**(l-Math.floor(l)),1)+' · 10'+apice(Math.floor(l))};
    function draw(u){const n=NN[j],M=n*n/2,q=1-2/(n*(n-1)),er=q**(k*M),X=v=>66+v/14*478,Y=v=>24-v/7*190;let s='';for(let e=0;e>=-7;e--)s+=line(66,Y(e),548,Y(e),e===-3?'#5b5b1a':'#1f272c',1)+tx(58,Y(e)+5,e===0?'1':'10'+apice(e),{s:13,f:e===-3?YEL:GRAY,a:'end'});for(let i=0;i<=14;i+=2)s+=tx(X(i),234,i,{s:13,f:GRAY});const y=i=>Y(Math.log10(q)*i*M);s+=line(X(0),y(0),X(14),y(14),TEAL,3)+line(X(k),y(k),X(k),214,'#555',1.4,' stroke-dasharray="4 4"')+punto(X(k),y(k),7,YEL)+line(66,214,548,214,'#fff',1.4)+tx(306,258,'giri, ciascuno di '+fk(M)+' corse',{s:13.5,f:GRAY});svg.innerHTML=s;
      o.innerHTML='Corse: '+k+' · '+fk(M)+' = '+num(fk(k*M))+'. Errore al massimo '+num(er<1e-4?'1 su '+fk(1/er):fe(er*100,er<.01?3:1)+'%')+'.'+(er<.001?' '+bene('Sotto 1 su 1.000.'):'')+'<br>Alle monete, per il 99,9%, servono '+sil(n)+' corse.';if(u)m(n===30&&k===7)}
    draw();
  })();
  /* semplificazione */
  (function(){
    const h=$('#a5cancella'),J=[8,7,6,5,4,3];let A=new Set(),B=new Set(),sel=null,msg='';const svg=tela(560,190,'Prodotto di sei frazioni da semplificare','36rem'),o=out(),z=btn('Rimetti tutto');z.onclick=()=>{A=new Set();B=new Set();sel=null;msg='';draw()};h.append(svg,riga(z),o);const m=missione(h,'cancella','Semplifica tutto quello che si può.');
    toccabile(svg,k=>{const s=k[0],i=+k.slice(1);if((s==='a'?A:B).has(i))return;msg='';if(!sel||sel[0]===s)sel=[s,i];else{const a=s==='a'?i:sel[1],b=s==='a'?sel[1]:i;if(J[a]-2===J[b]){A.add(a);B.add(b);msg=bene('Il '+J[b]+' sparisce.')}else msg=male((J[a]-2)+' e '+J[b]+' non sono uguali.');sel=null}draw(1)});
    function draw(u){let s='';J.forEach((j,i)=>{const x=50+i*92,c=(k,y,v,D,col)=>{const off=D.has(i),on=sel&&sel[0]===k&&sel[1]===i;return '<g class="tocca" data-t="'+k+i+'">'+rect(x-27,y-28,54,44,on?'#3a3a12':'#0b1013',on?YEL:off?'#222':'#3d484e',' rx="9"')+tx(x,y+3,v,{s:25,f:off?'#4b555b':col,w:600})+(off?line(x-17,y+8,x+17,y-20,RED,3):'')+'</g>'};s+=c('a',62,j-2,A,TEAL)+line(x-26,87,x+26,87,'#ddd',2)+c('b',124,j,B,ORG)+(i<5?tx(x+46,94,'·',{s:26,f:'#aaa'}):'')+tx(x,164,j+' vertici',{s:13,f:GRAY})});svg.innerHTML=s;const fin=A.size===4;
      o.innerHTML=(msg?msg+' ':'')+(fin?'Resta (2 · 1) / (8 · 7) = '+num('1/28')+'.':sel?'Ora l\'altro numero uguale.':'Coppie semplificate: '+num(A.size)+'.');if(u)m(fin)}
    draw();
  })();
  /* fermarsi prima */
  (function(){
    const h=$('#a5fermati'),n=100;let t=20;const svg=tela(560,268,'Sicurezza di ogni passo e sopravvivenza del taglio','36rem'),o=out(),X=j=>56+(n-j)/98*488,Y=v=>214-v*186;h.append(svg,cur('vertici a cui mi fermo',2,100,1,t,v=>{t=v;draw(1)}),o);const m=missione(h,'fermati','Vai avanti il più possibile, ma tieni almeno il 25% di probabilità di avere ancora il taglio.');
    const sv=t=>t*(t-1)/(n*(n-1));function draw(u){let s='';for(let v=0;v<=1;v+=.25)s+=line(56,Y(v),548,Y(v),'#1f272c',1)+tx(48,Y(v)+5,v*100+'%',{s:13,f:GRAY,a:'end'});const L=(f,a,b)=>{let d='';for(let j=a;j>=b;j--)d+=(d?'L':'M')+X(j).toFixed(1)+' '+Y(f(j)).toFixed(1);return d};s+='<path d="'+L(sv,100,2)+'L'+X(2)+' 214L'+X(t).toFixed(1)+' 214" fill="none" stroke="none"/><path d="'+L(sv,100,2)+'" fill="none" stroke="#6b6b14" stroke-width="2.4"/><path d="'+L(sv,100,t)+'" fill="none" stroke="'+YEL+'" stroke-width="4"/><path d="'+L(j=>1-2/j,100,2)+'" fill="none" stroke="#9aa6ad" stroke-width="2.4"/>'+line(X(t),24,X(t),214,'#888',1.4,' stroke-dasharray="4 4"')+punto(X(t),Y(sv(t)),7,YEL)+line(56,214,548,214,'#fff',1.4)+[100,80,60,40,20,2].map(j=>tx(X(j),234,j,{s:13,f:GRAY})).join('')+tx(302,260,'vertici rimasti',{s:13.5,f:GRAY})+lbl(300,Y(.95)+30,'sicurezza del passo','#c3ccd1',{s:14})+lbl(X(62)+10,Y(.5),'taglio intatto',YEL,{s:14,a:'start'});svg.innerHTML=s;
      const p=sv(t);o.innerHTML='Taglio ancora intatto con probabilità almeno '+num(p<.01?fe(p*100,3)+'%':fe(p*100,1)+'%')+(p<.2?', cioè 1 su '+fk(1/p):'')+'. '+(t>2?'Il prossimo passo è sicuro al '+num(fe((1-2/t)*100,0)+'%')+'.':'Corsa finita.');if(u)m(t===51)}
    draw();
  })();
};
/* sfida: contrarre senza perdere il taglio minimo */
LAB[5]=function(){
  const h=$('#lab5'),win=sfida(h,'pizzichi','due gruppi separati dal taglio minimo'),o=out(),z=btn('Ricomincia'),nx=btn('Nuova rete'),n=9;let G,best,prob;const pz=pizzico(h,'Rete casuale da contrarre',{H:320,on:(k,e)=>{if(k===2&&e===best)win();say(k,e)}});h.append(riga(z,nx),o);
  const say=(k,e)=>{o.innerHTML=k===2?'Due gruppi, '+num(e)+' archi. '+(e===best?bene('È il taglio minimo')+'. Karger qui ci riesce in '+prob+' corse su 100, circa.':male('Il minimo è '+best)+'. Ricomincia e cerca i due gruppi più uniti.'):'Vertici: '+num(k)+', archi: '+num(e)+'.'};
  const nuova=()=>{for(;;){const s=4,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(Math.random()<((a<s)===(b<s)?.75:.12))E.push([a,b]);if(comp(n,E).k!==1)continue;let b=99,q=0,B=0;for(let t=1;t<1<<(n-1);t++){const k=E.filter(([x,y])=>(t>>x&1)!==(t>>y&1)).length;if(k<b){b=k;q=1;B=t}else if(k===b)q++}let z=0;for(let i=0;i<n;i++)z+=B>>i&1;if(q!==1||Math.min(z,n-z)<3||b<2)continue;best=b;pz.svg.dataset.s=B;const P=mescola(cerchio(9,280,160,1).map(([x,y])=>[280+(x-280)*228,160+(y-160)*130]),Math.random);G={P,E};break}
    let c=0;for(let i=0;i<400;i++)if(karger(n,G.E,Math.random)===best)c++;prob=Math.round(c/4);pz.start(G);say(n,G.E.length)};z.onclick=()=>{pz.start(G);say(n,G.E.length)};nx.onclick=nuova;nuova();
};
MAPPA[5]={c:'Karger e il minimum cut',r:[{t:'Taglio',c:ORG,v:['archi fra un gruppo e il resto','il minimo misura la robustezza']},{t:'Contrazione',c:BLUE,v:['fondere due vertici, tenere i paralleli','non crea mai tagli nuovi']},{t:'Una corsa',c:TEAL,v:['riesce almeno 2 volte su n(n − 1)','contro 1 su 2ⁿ⁻¹ delle monete']},{t:'Amplification',c:GRN,v:['errore da una parte sola','r giri: errore al massimo e⁻ʳ']},{t:'Il rischio',c:RED,v:['al passo con j vertici è 2/j','tutto negli ultimi passi: fermarsi prima']}]};
EX['5a']=()=>({q:'Una rete ha 20 vertici. Con quale probabilità, almeno, una corsa di Karger trova il taglio minimo? Scrivi il numero \\(x\\) di «una su \\(x\\)». Poi conta le corse in 5 giri da \\(\\nn^2/2\\).',f:[{l:'una su',a:190,t:0},{l:'corse in tutto',a:1000,t:0}],h:'La formula del teorema è \\(2/(\\nn(\\nn-1))\\). Un giro sono \\(\\nn^2/2\\) corse.',s:'\\(\\frac{20 \\cdot 19}{2} = 190\\). Un giro sono \\(400/2 = 200\\) corse, cinque giri 1.000, con errore al massimo \\(e^{-5}\\), circa lo 0,7%.'});
EX['5b']=()=>({q:'Il taglio minimo di una rete è 4 e i vertici sono 30. Quanti archi ha, almeno, la rete? E qual è il rischio massimo, in percentuale, che il primo pizzico rovini tutto?',f:[{l:'archi, almeno',a:60,t:0},{l:'rischio in %',a:6.67,t:.05}],h:'Ogni vertice ha grado almeno 4, e la somma dei gradi è il doppio degli archi.',s:'\\(30 \\cdot 4 / 2 = 60\\) archi. Quelli del taglio sono 4: \\(4/60 = 6{,}67\\%\\), cioè \\(2/30\\).'});
QZ['5a']=()=>[{q:'Una corsa di Karger restituisce un taglio da 5 archi. Che cosa sai del taglio minimo?',o:['È esattamente 5','È almeno 5','È al massimo 5','Nulla: la corsa può aver sbagliato'],a:2,e:'Quel taglio da 5 esiste davvero nella rete, quindi il minimo non può essere più grande. Potrebbe essere più piccolo.',h:'Il taglio restituito esiste nella rete di partenza?'}];
QZ['5b']=()=>[{q:'Mock d\'esame, in sostanza: un algoritmo riesce con probabilità \\(1/50\\) e sbaglia solo restituendo un valore troppo grande. Come lo rendi affidabile?',o:['Lo ripeti e prendi la media','Lo ripeti e prendi il minimo','Lo ripeti e prendi il risultato più frequente','Non si può: sbaglia troppo spesso'],a:1,e:'Basta una corsa giusta, ed è riconoscibile perché dà il valore più piccolo. La media e il voto di maggioranza sarebbero dominati dalle 49 corse sbagliate.',h:'Fra una risposta giusta e 49 troppo grandi, qual è la più piccola?'}];
QZ['5']=()=>[
{q:'Durante la contrazione, due archi diventano paralleli. Perché non se ne tiene uno solo?',o:['Per risparmiare tempo','Perché il grafo deve restare semplice','Perché diventerebbero cappi','Perché il numero di archi fra due gruppi è la risposta che cerchiamo'],a:3,e:'E anche perché un fascio di quattro archi deve avere quattro volte la probabilità di un arco solo di essere scelto.',h:'Che cosa restituisce l\'algoritmo alla fine?'},
{q:'Nella rete da 8 vertici, quanto vale il limite garantito dal teorema?',o:['1/28','1/64','1/128','1/8'],a:0,e:'\\(2/(8 \\cdot 7) = 1/28\\). L\'algoritmo delle monete ha 1/128.',h:'\\(2/(\\nn(\\nn-1))\\) con \\(\\nn = 8\\).'},
{q:'Con 5 vertici rimasti, il passo è sicuro con probabilità almeno:',o:['80%','40%','60%','98%'],a:2,e:'\\(1 - 2/5 = 0{,}6\\). Con 100 vertici era il 98%.',h:'Metti \\(j = 5\\) in \\(1 - 2/j\\).'},
{q:'Raddoppi il numero di giri, da 5 a 10. La probabilità di fallire:',o:['si dimezza','diventa il suo quadrato','diminuisce di 5 punti percentuali','resta uguale'],a:1,e:'Da \\(e^{-5}\\) a \\(e^{-10} = (e^{-5})^2\\): da 0,7% a meno di 1 su 20.000.',h:'I dieci giri falliscono solo se falliscono i primi cinque e anche gli altri cinque.'},
{q:'Che differenza c\'è fra il caso delle lezioni 3 e 4 e quello di questa lezione?',o:['Nessuna','Prima si usavano monete truccate','Prima era casuale la rete, ora sono casuali le scelte dell\'algoritmo','Ora la rete deve essere un grafo di Erdős e Rényi'],a:2,e:'Il teorema di Karger vale per qualsiasi rete, anche la peggiore: la probabilità è solo sulle scelte dell\'algoritmo.',h:'Chi lancia i dadi?'}];
})();
