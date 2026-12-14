/* Laboratori interattivi, esercizi «Calcola tu» e palestre SQL aggiunti alle lezioni 1-16 (dicembre 2026).
   LAB[N] parte dopo INIT[N], quando la lezione N si apre la prima volta. */
/* gioco di smistamento: ogni voce va nella categoria giusta */
function smista(host,items,cats,done){
  const box=el('div','smista');host.append(box);let ok=0;const o=out();
  items.forEach(([t,k,why])=>{const r=el('div','smr'),lab=el('span','smt',t),bs=el('span','smb');r.append(lab,bs);
    cats.forEach((c,j)=>{const b=btn(c);b.onclick=()=>{if(r.classList.contains('fatto'))return;
      if(j===k){r.classList.add('fatto','giusto');b.classList.add('solid');ok++;lab.innerHTML=t+' <small>'+why+'</small>';if(ok===items.length){coriandoli(box);o.innerHTML='<b style="color:var(--green)">Tutto smistato!</b> '+(done||'')}else o.innerHTML=ok+' su '+items.length+'.'}
      else{b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),500);o.innerHTML='Non lì: ripensa a «'+t+'».'}};bs.append(b)});box.append(r)});
  host.append(o);o.innerHTML='0 su '+items.length+': scegli la categoria di ogni voce.';
}
const SALE_ROWS=()=>SAL.map(r=>({id:r[0],data:r[1],citta:(CUST.find(c=>c[0]===r[2])||[])[3],prodotto:r[3],q:r[4],imp:r[4]*r[5]}));
/* ===== Lezione 1: pivot OLAP ===== */
LAB[1]=function(){
  const h=$('#lab1pivot');if(!h)return;provaTu(h,'trascina le dimensioni');const D=SALE_ROWS(),dims={città:'citta',prodotto:'prodotto',data:'data'};let R='città',C='prodotto',M='q';
  const box=el('div','wscroll');const o=out();
  const mk=(lab,keys,get,set)=>{const bs=keys.map(k=>{const b=btn(k);b.onclick=()=>{set(k);draw()};return b});h.append(group(lab,bs));return ()=>bs.forEach(b=>press(b,b.textContent===get()))};
  const u1=mk('righe',Object.keys(dims),()=>R,k=>{R=k;if(C===k)C=Object.keys(dims).find(x=>x!==k)}),u2=mk('colonne',Object.keys(dims).concat(['nessuna']),()=>C,k=>{C=k;if(R===k)R=Object.keys(dims).find(x=>x!==k)}),u3=mk('misura',['quantità','importo'],()=>M==='q'?'quantità':'importo',k=>{M=k==='quantità'?'q':'imp'});
  h.append(box,o);
  function draw(){u1();u2();u3();const rk=[...new Set(D.map(d=>d[dims[R]]))].sort(),ck=C==='nessuna'?['totale']:[...new Set(D.map(d=>d[dims[C]]))].sort();
    const v=(r,c)=>D.filter(d=>d[dims[R]]===r&&(C==='nessuna'||d[dims[C]]===c)).reduce((a,d)=>a+d[M],0);const f=x=>x?fi(x,M==='q'?0:1):'·';
    let t='<table class="tight pivot"><thead><tr><th>'+R+' \\ '+(C==='nessuna'?'':C)+'</th>'+ck.map(c=>'<th class="n">'+c+'</th>').join('')+(C==='nessuna'?'':'<th class="n">totale</th>')+'</tr></thead><tbody>';
    rk.forEach(r=>{t+='<tr><td>'+r+'</td>'+ck.map(c=>'<td class="n">'+f(v(r,c))+'</td>').join('')+(C==='nessuna'?'':'<td class="n"><b>'+f(ck.reduce((a,c)=>a+v(r,c),0))+'</b></td>')+'</tr>'});
    const tot=c=>rk.reduce((a,r)=>a+v(r,c),0);t+='<tr class="tot"><td>totale</td>'+ck.map(c=>'<td class="n"><b>'+f(tot(c))+'</b></td>').join('')+(C==='nessuna'?'':'<td class="n"><b>'+f(ck.reduce((a,c)=>a+tot(c),0))+'</b></td>')+'</tr></tbody></table>';
    box.innerHTML=t;o.innerHTML='Stesso cubo, vista diversa: '+(M==='q'?'quantità':'importo (quantità × prezzo)')+' per '+R+(C==='nessuna'?' (roll-up: le colonne sono sommate).':' e '+C+'.')}
  draw();
};
EX['1a']=()=>({q:'Nella pivot, quante unità di prodotto <b>xyz</b> sono state vendute in tutto, sommando città e date? E quanto vale l\'importo totale di tutte le vendite (quantità × prezzo)?',
  f:[{l:'unità di xyz',a:18,t:0},{l:'importo totale',a:43.4,t:.05}],h:'Le vendite di xyz sono 5, 10 e 3 unità a 1,5. L\'importo somma quantità × prezzo riga per riga.',
  s:'xyz: 5 + 10 + 3 = 18 unità. Importo: 5·1,5 + 2·2 + 10·1,5 + 4·2 + 2·2,2 + 3·1,5 = 7,5 + 4 + 15 + 8 + 4,4 + 4,5 = 43,4.'});
/* ===== Lezione 2: palestra SQL ===== */
SQLDB.l2=`CREATE TABLE customers (id INT PRIMARY KEY, first_name VARCHAR(30), last_name VARCHAR(30), city VARCHAR(30));
INSERT INTO customers VALUES (1,'marco','rossi','milan'),(2,'john','doe','london'),(3,'mark','smith','liverpool'),(4,'mary','jane','london'),(5,'mario','bianchi','rome');
CREATE TABLE Sales (sales_id INT PRIMARY KEY, sales_date DATE, customer_id INT, product_name VARCHAR(50), quantity INT, price DECIMAL(5,2));
INSERT INTO Sales VALUES (1,'2018-09-01',1,'xyz',5,1.5),(2,'2018-09-01',2,'abc',2,2),(3,'2018-09-02',3,'xyz',10,1.5),(4,'2018-09-02',4,'abc',4,2),(5,'2018-09-03',1,'abc',2,2.2),(6,'2018-09-03',2,'xyz',3,1.5);`;
SQLX['2s']=()=>({db:'l2',start:'SELECT *\nFROM customers;',t:[
  {q:'Elenca nome, cognome e città dei clienti che vivono a <b>london</b>.',sol:"SELECT first_name, last_name, city FROM customers WHERE city = 'london';",h:'Filtra con WHERE sulla colonna city; il testo va fra apici.'},
  {q:'Per ogni vendita mostra data, prodotto, quantità e l\'importo <code>price * quantity</code> con l\'alias <code>amount</code>.',sol:'SELECT sales_date, product_name, quantity, price * quantity AS amount FROM Sales;',h:'Un\'espressione nella select list si rinomina con AS.'},
  {q:'Quali clienti (solo <code>customer_id</code>, senza ripetizioni) hanno comprato il prodotto <b>xyz</b>?',sol:"SELECT DISTINCT customer_id FROM Sales WHERE product_name = 'xyz';",h:'DISTINCT elimina le righe uguali.'},
  {q:'Elenca le vendite dalla quantità più alta alla più bassa (tutte le colonne); a parità di quantità, in ordine di <code>sales_id</code>.',sol:'SELECT * FROM Sales ORDER BY quantity DESC, sales_id;',ord:true,h:'ORDER BY ... DESC, poi una seconda colonna per gli spareggi; qui l\'ordine conta.'},
  {q:'Mary si è trasferita: cambia la sua città in <b>paris</b>, senza toccare gli altri clienti. (Il controllo guarda l\'intera tabella customers dopo la tua istruzione.)',sol:"UPDATE customers SET city = 'paris' WHERE first_name = 'mary';",chk:'SELECT * FROM customers',h:'UPDATE ... SET ... WHERE: senza WHERE cambieresti tutti.'},
  {q:'Cancella le vendite con quantità minore di 3. (Il controllo guarda la tabella Sales dopo la tua istruzione.)',sol:'DELETE FROM Sales WHERE quantity < 3;',chk:'SELECT * FROM Sales',h:'DELETE FROM ... WHERE ...'}]});
/* ===== Lezione 3: palestra SQL ===== */
SQLDB.l3=`CREATE TABLE buyers (buyer_name VARCHAR(30), buyer_id INT PRIMARY KEY);
INSERT INTO buyers VALUES ('Adam Brun',1),('Lucy Thin',2),('Eva Unirt',3),('Pil Trun',4);
CREATE TABLE sales (buyer_id INT, prod_id INT, qty INT);
INSERT INTO sales VALUES (1,2,25),(1,3,5),(4,1,65),(3,5,11),(4,2,1003);
CREATE TABLE Customer (id INT PRIMARY KEY, name VARCHAR(30));
INSERT INTO Customer VALUES (1,'Anders'),(2,'Trujillo'),(3,'Moreno');
CREATE TABLE Orders (id INT PRIMARY KEY, orderdate DATE, customerid INT, TotalAmount DECIMAL(10,2));
INSERT INTO Orders VALUES (1,'2018-07-04',1,440),(2,'2018-07-05',1,1813),(3,'2018-07-05',1,670.8),(4,'2018-07-08',1,625.2),(5,'2018-07-15',1,517.8),(6,'2018-07-04',2,1863.4),(7,'2018-07-06',2,3730),(8,'2018-07-07',2,1444.8),(9,'2018-07-09',2,2490.5);
CREATE TABLE Product (id INT PRIMARY KEY, productname VARCHAR(50));
INSERT INTO Product VALUES (1,'Chai'),(2,'Chang'),(3,'Aniseed Syrup'),(4,'Chef Anton''s Cajun Seasoning'),(5,'Chef Anton''s Gumbo Mix');
CREATE TABLE OrderItem (orderid INT, productid INT, quantity INT);
INSERT INTO OrderItem VALUES (1,1,12),(1,2,10),(1,3,5),(2,1,9),(2,2,40),(3,3,10),(3,4,35),(4,1,15),(4,2,6),(5,3,35),(5,4,15),(6,1,6),(6,2,15),(7,3,6),(8,4,15),(9,1,6);`;
SQLX['3s']=()=>({db:'l3',start:'SELECT b.buyer_name, s.qty\nFROM buyers b JOIN sales s ON b.buyer_id = s.buyer_id;',t:[
  {q:'Abbina acquirenti e vendite: nome dell\'acquirente e quantità, solo per le righe che hanno un abbinamento.',sol:'SELECT b.buyer_name, s.qty FROM buyers b INNER JOIN sales s ON b.buyer_id = s.buyer_id;',h:'INNER JOIN ... ON chiave = chiave.'},
  {q:'Quale acquirente non ha nessuna vendita? Mostra solo il suo nome.',sol:'SELECT b.buyer_name FROM buyers b LEFT JOIN sales s ON b.buyer_id = s.buyer_id WHERE s.buyer_id IS NULL;',h:'LEFT JOIN tiene tutti gli acquirenti; quelli senza vendite hanno NULL nelle colonne di sales.'},
  {q:'Per ogni cliente (<code>customerid</code>) calcola il totale degli ordini e tieni solo chi supera 5.000.',sol:'SELECT customerid, SUM(TotalAmount) AS CustomerTotal FROM Orders GROUP BY customerid HAVING SUM(TotalAmount) > 5000;',h:'GROUP BY, poi HAVING per filtrare i gruppi (WHERE filtra le righe).'},
  {q:'Quale cliente della tabella Customer non ha mai fatto un ordine? Mostra il nome.',sol:'SELECT c.name FROM Customer c LEFT JOIN Orders o ON o.customerid = c.id WHERE o.id IS NULL;',h:'Come il compito 2, con Customer e Orders.'},
  {q:'Elenca gli ordini (id e TotalAmount) con un importo sopra la media di tutti gli ordini.',sol:'SELECT id, TotalAmount FROM Orders WHERE TotalAmount > (SELECT AVG(TotalAmount) FROM Orders);',h:'Una sottoquery indipendente calcola la media.'},
  {q:'Senza perdere le righe: per ogni ordine mostra id, customerid, TotalAmount e il totale del suo cliente come <code>CustomerTotal</code>.',sol:'SELECT id, customerid, TotalAmount, SUM(TotalAmount) OVER (PARTITION BY customerid) AS CustomerTotal FROM Orders;',h:'Funzione analitica: SUM(...) OVER (PARTITION BY ...).'},
  {q:'Quantità totale per nome di prodotto, solo per i prodotti con più di 60 unità.',sol:'SELECT p.productname, SUM(i.quantity) AS total FROM OrderItem i JOIN Product p ON p.id = i.productid GROUP BY p.productname HAVING SUM(i.quantity) > 60;',h:'JOIN, GROUP BY sul nome, HAVING sulla somma.'}]});
/* ===== Lezione 4: righe o colonne ===== */
LAB[4]=function(){
  const h=$('#lab4store');if(!h)return;provaTu(h,'quante colonne legge la query?');let k=3,comp=true;const NC=20,ROWS=1e6,B=8;
  const S=liveSvg(h,640,250,'40rem','Byte letti: archiviazione per righe e per colonne');const o=out();
  const bc=[btn('con compressione'),btn('senza compressione')];bc.forEach((b,i)=>b.onclick=()=>{comp=i===0;draw()});
  h.append(slider('colonne usate dalla query',1,NC,1,k,v=>{k=v;draw()}),group('archivio a colonne',bc),o);
  function draw(){bc.forEach((b,i)=>press(b,(i===0)===comp));const row=ROWS*NC*B,col=ROWS*k*B/(comp?4:1),mx=row;let s='';
    const bar=(y,lab,v,c)=>rect(170,y,360*v/mx,34,c)+tx(160,y+22,lab,{s:13.5,f:'#ddd',a:'end'})+lbl(170+360*v/mx+8,y+22,fi(v/1e6,0)+' MB',c,{s:13.5,a:'start',w:600});
    s+=bar(30,'per righe',row,ORG)+bar(90,'per colonne',col,TEAL);
    for(let j=0;j<NC;j++)s+=rect(170+j*21,160,19,40,j<k?'rgba(92,208,179,.85)':'#1d1d1d')+(j===0?tx(160,186,'colonne',{s:12.5,f:GRAY,a:'end'}):'');
    s+=tx(380,222,k+' colonne lette su '+NC+' (un milione di righe, 8 byte per valore)',{s:12.5,f:GRAY});S.set(s);
    o.innerHTML='Per righe si legge sempre tutto: <b>'+fi(row/1e6,0)+' MB</b>. Per colonne solo quelle usate'+(comp?', compresse circa 4 volte (valori simili vicini)':'')+': <b>'+fi(col/1e6,0)+' MB</b>, cioè '+fi(row/col,1)+' volte meno.'}
  draw();
};
/* ===== Lezione 5: HDFS ===== */
LAB[5]=function(){
  const h=$('#lab5hdfs');if(!h)return;provaTu(h,'spegni dei nodi');let size=640,bs=128,rep=3;const dead=new Set();
  const S=liveSvg(h,700,280,'44rem','Blocchi e repliche in HDFS');const o=out();
  h.append(slider('dimensione del file (MB)',100,1500,10,size,v=>{size=v;dead.clear();draw()}),slider('dimensione del blocco (MB)',64,256,64,bs,v=>{bs=v;dead.clear();draw()}),slider('fattore di replica',1,3,1,rep,v=>{rep=v;dead.clear();draw()}),o);
  function place(nb){const P=[];for(let b=0;b<nb;b++){const r0=b%3,n0=(b*5)%4,cp=[[r0,n0]];if(rep>1){const r1=(r0+1)%3;cp.push([r1,(n0+1)%4]);if(rep>2)cp.push([r1,(n0+2)%4])}P.push(cp)}return P}
  function draw(){const nb=Math.ceil(size/bs),P=place(nb),C=[BLUE,PINK,GRN,YEL,ORG,TEAL,PUR,RED];let s='';
    for(let r=0;r<3;r++){s+=tx(20+r*230+105,22,'rack '+(r+1),{s:13,f:GRAY});for(let n=0;n<4;n++){const x=20+r*230,y=34+n*58,id=r*4+n,off=dead.has(id);
      s+='<g class="nd" data-id="'+id+'" style="cursor:pointer">'+rect(x,y,210,50,off?'rgba(252,98,85,.15)':'#121212',off?RED:'#444',' rx="8"')+tx(x+10,y+30,off?'✕':'●',{s:14,f:off?RED:GRN,a:'start'})+tx(x+28,y+30,'nodo '+(n+1),{s:12.5,f:off?RED:'#bbb',a:'start'});
      let k=0;P.forEach((cp,b)=>cp.forEach(([rr,nn])=>{if(rr===r&&nn===n){if(k<9)s+=rect(x+80+k*14,y+14,12,22,off?'#333':C[b%C.length],'#000');k++}}));if(k>9)s+=tx(x+204,y+30,'+'+(k-9),{s:11,f:GRAY,a:'end'});s+='</g>'}}
    S.set(s);S.svg.querySelectorAll('.nd').forEach(g=>g.addEventListener('click',()=>{const id=+g.dataset.id;dead.has(id)?dead.delete(id):dead.add(id);draw()}));
    const lost=P.filter(cp=>cp.every(([r,n])=>dead.has(r*4+n))).length;
    o.innerHTML=nb+' blocchi da '+bs+' MB'+(size%bs?' (l\'ultimo pieno solo in parte: '+fi(size-(nb-1)*bs,0)+' MB)':' (tutti pieni)')+' · spazio usato '+fi(size*rep,0)+' MB con replica '+rep+'. '+(dead.size?(lost?'<b style="color:var(--red)">'+lost+' blocchi persi</b>: tutte le copie erano su nodi spenti.':'<b style="color:var(--green)">Nessun blocco perso</b>: per ogni blocco resta almeno una copia.'):'Tocca un nodo per spegnerlo.')}
  draw();
};
EX['5a']=()=>({q:'Un file di 1 GB (1.024 MB) va in HDFS con blocchi da 128 MB e fattore di replica 3. Quanti blocchi diversi ha il file, e quanti MB occupa in tutto nel cluster?',
  f:[{l:'blocchi',a:8,t:0},{l:'MB occupati',a:3072,t:0}],h:'1.024 / 128, poi ogni blocco è copiato 3 volte.',s:'1.024 / 128 = 8 blocchi; con 3 copie ciascuno sono 24 blocchi fisici e 3.072 MB.'});
/* ===== Lezione 6: partizioni e core ===== */
LAB[6]=function(){
  const h=$('#lab6waves');if(!h)return;provaTu(h,'partizioni contro core');let p=10,c=4;const S=liveSvg(h,700,250,'44rem','Ondate di task');const o=out();
  h.append(slider('partizioni (task)',1,32,1,p,v=>{p=v;draw()}),slider('core disponibili',1,12,1,c,v=>{c=v;draw()}),o);
  function draw(){const waves=Math.ceil(p/c),u=600/Math.max(waves,4);let s='';
    for(let k=0;k<c;k++){const y=20+k*(200/Math.max(c,1));s+=tx(60,y+Math.min(16,200/c/2+4),'core '+(k+1),{s:Math.min(12.5,200/c),f:GRAY,a:'end'})}
    for(let t=0;t<p;t++){const w=Math.floor(t/c),k=t%c,y=20+k*(200/c),hh=200/c-4;s+=rect(70+w*u+2,y,u-4,hh,[BLUE,PINK,GRN,YEL,ORG,TEAL][w%6],'#000',' rx="4"')+(hh>14&&u>26?tx(70+w*u+u/2,y+hh/2+4,String(t+1),{s:11.5,f:'#000',w:600}):'')}
    s+=line(70,224,670,224,'#777',1.2)+tx(370,244,'tempo (in ondate)',{s:12.5,f:GRAY});S.set(s);
    const idle=waves*c-p;o.innerHTML=p+' task su '+c+' core: <b>'+waves+'</b> '+(waves===1?'ondata':'ondate')+(idle?', e nell\'ultima '+idle+' core restano fermi.':', nessun core fermo.')+(p<c?' Con meno partizioni che core, il parallelismo è sprecato.':'')}
  draw();
};
EX['6a']=()=>({q:'Un job Spark ha 50 partizioni e il cluster ha 16 core; ogni task dura circa 2 minuti. Quante ondate servono, e quanti minuti dura circa lo stadio?',
  f:[{l:'ondate',a:4,t:0},{l:'minuti',a:8,t:0}],h:'Ondate = 50 / 16 arrotondato per eccesso.',s:'50 / 16 = 3,125, quindi 4 ondate (l\'ultima con solo 2 task e 14 core fermi): circa 8 minuti. Con 48 partizioni sarebbero 3 ondate.'});
/* ===== Lezione 7: finestre sugli stream ===== */
LAB[7]=function(){
  const h=$('#lab7win');if(!h)return;provaTu(h,'regola la finestra');const R=lcg(77),E=[];for(let i=0;i<40;i++)E.push(Math.round(R()*600)/10);E.sort((a,b)=>a-b);
  let size=10,slide=10;const S=liveSvg(h,700,240,'44rem','Finestre su uno stream');const o=out();
  h.append(slider('ampiezza della finestra (s)',5,30,5,size,v=>{size=v;if(slide>size)slide=size;draw()}),slider('scorrimento (s)',5,30,5,slide,v=>{slide=Math.min(v,size);draw()}),o);
  function draw(){const X=t=>30+t/60*640;let s=line(30,40,670,40,'#555',1.5);[0,10,20,30,40,50,60].forEach(t=>s+=tx(X(t),26,t+' s',{s:11.5,f:GRAY}));
    E.forEach(t=>s+='<circle cx="'+X(t)+'" cy="40" r="4" fill="'+YEL+'"/>');const W=[];for(let a=0;a+size<=60;a+=slide)W.push(a);
    W.forEach((a,i)=>{const y=58+(i%Math.max(1,Math.ceil(size/slide)))*24,n=E.filter(t=>t>=a&&t<a+size).length;s+=rect(X(a)+1,y,X(a+size)-X(a)-2,18,'rgba(92,208,179,.25)',TEAL,' rx="4"')+tx((X(a)+X(a+size))/2,y+13,String(n),{s:11.5,f:'#fff',w:600})});
    const rows=Math.max(1,Math.ceil(size/slide));S.svg.setAttribute('viewBox','0 0 700 '+(70+rows*24));S.set(s);o.innerHTML=(slide===size?'<b>Finestra a cascata</b> (tumbling): ogni evento cade in una sola finestra.':'<b>Finestra scorrevole</b> (sliding): ogni evento cade in '+Math.ceil(size/slide)+' finestre.')+' '+W.length+' finestre da '+size+' s; il numero in ogni finestra è il conteggio degli eventi.'}
  draw();
};
/* ===== Lezione 8: smistare fra lago e warehouse ===== */
LAB[8]=function(){
  const h=$('#lab8sort');if(!h)return;provaTu(h,'smista i dati');
  smista(h,[['Log grezzi dei server web, conservati per analisi future',0,'formato nativo, schema alla lettura'],['Cruscotto mensile del fatturato per area',1,'dati puliti e strutturati, domande note'],['Foto e video dei prodotti',0,'dati non strutturati'],['Report regolamentare con numeri certificati',1,'qualità e coerenza garantite'],['Dati dei sensori in streaming, da esplorare con il machine learning',0,'volumi enormi, uso non ancora definito'],['KPI di vendita per prodotto e mese consultati dai manager',1,'schema deciso prima della scrittura']],['data lake','data warehouse'],'Lago per tutto ciò che è grezzo e dall\'uso incerto, warehouse per le domande note sui dati certificati.');
};
/* ===== Lezione 9: quanto sono grandi i dati ===== */
LAB[9]=function(){
  const h=$('#lab9scale');if(!h)return;provaTu(h,'sali di scala');const U=['byte','kilobyte','megabyte','gigabyte','terabyte','petabyte','exabyte','zettabyte'];
  const EXM=['una lettera dell\'alfabeto','una pagina di testo semplice','una foto da smartphone','un film in alta definizione','tutti i file di un portatile','i dati di una grande banca o di un grande sito','il traffico di internet di qualche giorno','tutti i dati prodotti nel mondo in circa un anno, secondo le stime'];
  let k=3;const S=liveSvg(h,700,150,'44rem','Scala dei dati');const o=out();h.append(slider('ordine di grandezza',0,7,1,k,v=>{k=v;draw()}),o);
  function draw(){let s='';U.forEach((u,i)=>{const x=20+i*85;s+=rect(x,30,78,60,i===k?'rgba(255,255,0,.85)':i<k?'rgba(88,196,221,.25)':'#141414',i===k?YEL:'#333',' rx="8"')+tx(x+39,58,u,{s:12.5,f:i===k?'#000':'#ddd',w:i===k?600:400})+tx(x+39,78,'10'+['⁰','³','⁶','⁹','¹²','¹⁵','¹⁸','²¹'][i],{s:12,f:i===k?'#000':GRAY})});
    s+=tx(350,124,'ogni passo moltiplica per mille',{s:12.5,f:GRAY});S.set(s);o.innerHTML='1 '+U[k]+' ≈ '+EXM[k]+' (esempi indicativi).'}
  draw();
};
/* ===== Lezione 10: correlazione ===== */
LAB[10]=function(){
  const h=$('#lab10corr');if(!h)return;provaTu(h,'scegli la correlazione');const g=gaussR(1010),Z=Array.from({length:70},()=>[g(),g()]);let r=.6;
  const S=liveSvg(h,420,330,'28rem','Correlazione');const o=out();h.append(slider('correlazione voluta',-1,1,.05,r,v=>{r=v;draw()}),o);
  function draw(){const P=Z.map(([a,b])=>[a,r*a+Math.sqrt(Math.max(0,1-r*r))*b]),n=P.length,mx=P.reduce((s,p)=>s+p[0],0)/n,my=P.reduce((s,p)=>s+p[1],0)/n;
    const sxy=P.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0),sx=Math.sqrt(P.reduce((s,p)=>s+(p[0]-mx)**2,0)),sy=Math.sqrt(P.reduce((s,p)=>s+(p[1]-my)**2,0)),rr=sxy/(sx*sy);
    const L=30,Rr=400,T=10,B=300,X=v=>L+(v+3)/6*(Rr-L),Y=v=>B-(v+3)/6*(B-T);let s=rect(L,T,Rr-L,B-T,'#070707','#333');
    const b=sxy/(sx*sx),a=my-b*mx;s+='<clipPath id="c10"><rect x="'+L+'" y="'+T+'" width="'+(Rr-L)+'" height="'+(B-T)+'"/></clipPath><g clip-path="url(#c10)">'+line(X(-3),Y(a-3*b),X(3),Y(a+3*b),ORG,2)+'</g>';
    P.forEach(p=>s+='<circle cx="'+X(clamp(p[0],-3,3))+'" cy="'+Y(clamp(p[1],-3,3))+'" r="4" fill="'+BLUE+'" opacity=".85"/>');S.set(s);
    o.innerHTML='r calcolato sui 70 punti = <b>'+fi(rr,2)+'</b> · r² = '+fi(rr*rr,2)+' · '+(Math.abs(rr)<.1?'nessun legame lineare':Math.abs(rr)<.4?'legame debole':Math.abs(rr)<.7?'legame moderato':'legame forte')+(rr<0?', inverso.':rr>0?', diretto.':'.')}
  draw();
};
/* ===== Lezione 11: valori anomali ===== */
LAB[11]=function(){
  const h=$('#lab11fence');if(!h)return;provaTu(h,'sposta le barriere');const g=gaussR(1111),D=Array.from({length:120},()=>Math.exp(4.4+.45*g())).sort((a,b)=>a-b);
  const q=p=>{const i=(D.length-1)*p,lo=Math.floor(i);return D[lo]+(D[Math.ceil(i)]-D[lo])*(i-lo)},Q1=q(.25),Q3=q(.75),IQR=Q3-Q1;let k=1.5;
  const S=liveSvg(h,680,190,'42rem','Barriere di Tukey');const o=out();h.append(slider('k (moltiplicatore dell\'IQR)',.5,3,.1,k,v=>{k=v;draw()}),o);
  function draw(){const lo=Q1-k*IQR,hi=Q3+k*IQR,mx=Math.max(...D)*1.05,X=v=>30+clamp(v,0,mx)/mx*630;let s='';
    s+=rect(X(Q1),40,X(Q3)-X(Q1),46,'rgba(88,196,221,.25)',BLUE)+line(X(q(.5)),40,X(q(.5)),86,'#fff',2);
    s+=line(X(Math.max(lo,0)),63,X(Q1),63,'#888',1.5)+line(X(Q3),63,X(hi),63,'#888',1.5)+line(X(hi),34,X(hi),92,ORG,3)+(lo>0?line(X(lo),34,X(lo),92,ORG,3):'');
    const R=lcg(5);let out_=0;D.forEach(v=>{const isO=v>hi||v<lo;if(isO)out_++;s+='<circle cx="'+X(v)+'" cy="'+(120+R()*30)+'" r="3.6" fill="'+(isO?RED:'#9a9a9a')+'"/>'});
    [0,50,100,150,200,250,300].filter(v=>v<mx).forEach(v=>s+=tx(X(v),178,String(v),{s:11.5,f:GRAY}));S.set(s);
    o.innerHTML='Q1 = '+fi(Q1,1)+', Q3 = '+fi(Q3,1)+', IQR = '+fi(IQR,1)+' · barriera alta Q3 + '+fi(k,1)+'·IQR = <b>'+fi(hi,1)+'</b> · valori segnalati: <b>'+out_+'</b> su '+D.length+'. Dati simulati (asimmetrici, come i prezzi).'}
  draw();
};
EX['11a']=()=>({q:'Una variabile ha Q1 = 70 e Q3 = 130. Con la regola di Tukey (k = 1,5), dove stanno le barriere bassa e alta?',f:[{l:'barriera bassa',a:-20,t:0},{l:'barriera alta',a:220,t:0}],
  h:'IQR = Q3 − Q1; barriere Q1 − 1,5·IQR e Q3 + 1,5·IQR.',s:'IQR = 60; bassa 70 − 90 = −20, alta 130 + 90 = 220. Con un prezzo, la barriera bassa negativa non segnala nulla: vanno guardati solo i valori sopra 220 (e gli eventuali negativi, che sono errori).'});
/* ===== Lezione 12: soglia e ROC ===== */
LAB[12]=function(){const h=$('#lab12lab');if(h)rocLab(h,{mp:1.3,mn:-2.2,sd:1.2,np:90,nn:350,seed:1212,t:.5,lp:'High',ln:'Standard'})};
EX['12a']=()=>({q:'La random forest della lezione ha TP = 3.792, FN = 702, FP = 396, TN = 17.127. Calcola precisione, sensibilità e F1 (in %).',
  f:[{l:'precisione',a:90.54,t:.15},{l:'sensibilità',a:84.38,t:.15},{l:'F1',a:87.35,t:.2}],h:'Precisione = TP/(TP+FP); sensibilità = TP/(TP+FN); F1 = media armonica = 2PS/(P+S).',
  s:'Precisione 3.792 / 4.188 = 90,5%; sensibilità 3.792 / 4.494 = 84,4%; F1 = 2 · 0,905 · 0,844 / (0,905 + 0,844) = 87,4%.'});
/* ===== Lezione 13: il taglio migliore con il Gini ===== */
LAB[13]=function(){
  const h=$('#lab13gini');if(!h)return;provaTu(h,'trascina il taglio');
  const D=[[2,0],[5,0],[8,0],[12,0],[15,1],[18,0],[22,0],[30,1],[35,0],[41,1],[48,1],[55,0],[63,1],[70,1],[82,1],[95,1]];let t=40;
  const gini=a=>{if(!a.length)return 0;const p=a.filter(d=>d[1]).length/a.length;return 1-p*p-(1-p)*(1-p)};
  const W=th=>{const L=D.filter(d=>d[0]<th),R=D.filter(d=>d[0]>=th);return [L,R,(L.length*gini(L)+R.length*gini(R))/D.length]};
  const S=liveSvg(h,680,340,'42rem','Scelta del taglio con il Gini');const o=out();const sl=slider('soglia del taglio (giorni di anticipo)',1,100,1,t,v=>{t=v;draw()});h.append(sl,o);
  let best=1,bv=1;for(let th=1;th<=100;th++){const w=W(th)[2];if(w<bv-1e-12){bv=w;best=th}}
  function draw(){const [L,R,w]=W(t),X=v=>40+v/100*620;let s='';
    s+=line(40,70,660,70,'#555',1.5);D.forEach(d=>s+='<circle cx="'+X(d[0])+'" cy="70" r="8" fill="'+(d[1]?PINK:'#9a9a9a')+'" stroke="#000" stroke-width="2"/>');
    s+=line(X(t),30,X(t),110,ORG,3)+lbl(X(t),24,'taglio '+t,ORG,{s:12.5});
    s+=tx(X(Math.max(t/2,8)),132,'sinistra: '+L.filter(d=>d[1]).length+' sì, '+L.filter(d=>!d[1]).length+' no · Gini '+fi(gini(L),3),{s:12.5,f:'#ddd'})+tx(X(Math.min((t+100)/2,85)),152,'destra: '+R.filter(d=>d[1]).length+' sì, '+R.filter(d=>!d[1]).length+' no · Gini '+fi(gini(R),3),{s:12.5,f:'#ddd'});
    const Y=v=>325-v/.5*130;let d='';for(let th=1;th<=100;th++)d+=(d?'L':'M')+X(th).toFixed(1)+' '+Y(W(th)[2]).toFixed(1);
    s+=line(40,325,660,325,'#777',1.2)+tx(36,Y(.5)+4,'0,5',{s:11.5,f:GRAY,a:'end'})+tx(36,Y(.25)+4,'0,25',{s:11.5,f:GRAY,a:'end'})+'<path d="'+d+'" fill="none" stroke="'+YEL+'" stroke-width="2.4"/>';
    s+='<circle cx="'+X(t)+'" cy="'+Y(w)+'" r="6" fill="'+ORG+'" stroke="#000" stroke-width="2"/>'+line(X(best),Y(bv),X(best),325,GRN,1.5,' stroke-dasharray="4 3"')+lbl(X(best),Y(bv)-10,'migliore',GRN,{s:12});
    s+=tx(660,Y(.5)-10,'Gini pesato dei due figli',{s:12,f:YEL,a:'end'});S.set(s);
    o.innerHTML='Gini del padre '+fi(gini(D),3)+' → Gini pesato dei figli <b>'+fi(w,3)+'</b>: riduzione <b>'+fi(gini(D)-w,3)+'</b>.'+(t===best?' <b style="color:var(--green)">È il taglio migliore.</b>':' Il migliore è a '+best+'.')}
  draw();
};
EX['13a']=()=>({q:'Un nodo contiene 40 prenotazioni cancellate e 60 no. Quanto vale il suo indice di Gini? E quello di un nodo con 90 cancellate e 10 no?',f:[{l:'Gini 40/60',a:.48,t:.001},{l:'Gini 90/10',a:.18,t:.001}],
  h:'Gini = 1 − p² − (1 − p)², con p la quota di una classe.',s:'1 − 0,16 − 0,36 = 0,48 (molto misto); 1 − 0,81 − 0,01 = 0,18 (quasi puro). L\'albero sceglie i tagli che abbassano di più il Gini pesato.'});
/* ===== Lezione 14: quanto conviene la lista ===== */
LAB[14]=function(){
  const h=$('#lab14profit');if(!h)return;provaTu(h,'metti i costi');const T=[[.3,835,.91,.69],[.5,638,.78,.78],[.7,452,.61,.86]];let call=10,val=300,succ=.3;
  const S=liveSvg(h,660,220,'40rem','Profitto per soglia');const o=out();
  h.append(slider('costo di una chiamata (€)',2,60,1,call,v=>{call=v;draw()}),slider('margine di un cliente trattenuto (€)',50,1000,10,val,v=>{val=v;draw()}),slider('quota di clienti convinti a restare',.05,.8,.05,succ,v=>{succ=v;draw()}),o);
  function draw(){const P=T.map(([t,n,se,pr])=>{const tp=Math.round(n*pr);return {t,n,tp,g:tp*succ*val-n*call}}),mx=Math.max(...P.map(p=>Math.abs(p.g)),1);let s='';
    s+=line(60,110,640,110,'#777',1.2);P.forEach((p,i)=>{const x=110+i*190,hh=p.g/mx*90;s+=rect(x,hh>0?110-hh:110,120,Math.abs(hh),p.g>=0?GRN:RED)+tx(x+60,204,'soglia '+fi(p.t,1)+' · '+p.n+' chiamate',{s:12.5,f:'#ddd'})+lbl(x+60,hh>0?102-hh:126-hh,(p.g>=0?'+':'−')+fi(Math.abs(p.g),0)+' €',p.g>=0?GRN:RED,{s:13.5,w:600})});
    S.set(s);const b=P.reduce((a,p)=>p.g>a.g?p:a);o.innerHTML='Abbandoni intercettati: '+P.map(p=>p.tp).join(', ')+' (chiamate × precisione). Con questi costi conviene la soglia <b>'+fi(b.t,1)+'</b>: guadagno atteso <b>'+fi(b.g,0)+' €</b>. Costi e quote sono ipotesi da regolare; i numeri della tabella sono quelli delle slide.'}
  draw();
};
/* ===== Lezione 15: dizionario del sentiment ===== */
LAB[15]=function(){
  const h=$('#lab15dict');if(!h)return;provaTu(h,'scrivi un tweet');const POS='good great love thanks thank awesome amazing best nice happy excellent friendly helpful fast perfect'.split(' '),NEG='bad delayed delay late cancelled lost worst rude terrible awful never hate slow problem broken wait'.split(' '),NOT='not no never isn\'t wasn\'t don\'t'.split(' ');
  const inp=el('input');inp.type='text';inp.value='Thanks for the great service, but my bag is lost and the flight was not good';inp.style.cssText='width:100%;font:400 1rem var(--sans);padding:.55rem .7rem;border-radius:10px;border:1.5px solid #333;background:#0b0b0b;color:#eee';
  const box=el('div','toks');const o=out();h.append(inp,box,o);
  function draw(){const W=inp.value.toLowerCase().match(/[a-z']+/g)||[];let sc=0,neg=false,html='';
    W.forEach(w=>{let v=POS.includes(w)?1:NEG.includes(w)?-1:0;const flip=neg&&v;if(flip)v=-v;sc+=v;html+='<span class="tok '+(v>0?'p':v<0?'n':'')+'">'+w+(v?'<sup>'+(v>0?'+1':'−1')+(flip?' (negato)':'')+'</sup>':'')+'</span> ';neg=NOT.includes(w)?true:v?false:neg&&!/[.,]/.test(w)});
    box.innerHTML=html;o.innerHTML='Punteggio <b>'+(sc>0?'+':'')+sc+'</b> → '+(sc>0?'<span style="color:var(--green)">positivo</span>':sc<0?'<span style="color:var(--red)">negativo</span>':'neutro')+'. Il dizionario conta parole: non capisce l\'ironia né il contesto, come nella lezione.'}
  inp.addEventListener('input',draw);draw();
};
/* ===== Lezione 16: soglia di Otsu ===== */
LAB[16]=function(){
  const h=$('#lab16otsu');if(!h)return;provaTu(h,'scegli la soglia');const N=48,g=gaussR(1616),img=[];
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const d=Math.hypot(i-24,j-24),hole=Math.hypot(i-30,j-17)<4||Math.hypot(i-16,j-30)<2.5;img.push(clamp(Math.round((d<18&&d>6&&!hole?175:70)+g()*22),0,255))}
  const H=Array(256).fill(0);img.forEach(v=>H[v]++);const tot=img.length;
  const sb=t=>{let w0=0,m0=0,m1=0;for(let v=0;v<256;v++){if(v<t){w0+=H[v];m0+=v*H[v]}else m1+=v*H[v]}const w1=tot-w0;if(!w0||!w1)return 0;return w0*w1*(m0/w0-m1/w1)**2/tot/tot};
  let ot=0,bv=-1;for(let t=1;t<256;t++){const v=sb(t);if(v>bv){bv=v;ot=t}}let t=100;
  const S=liveSvg(h,700,230,'44rem','Soglia di Otsu');const o=out();h.append(slider('soglia',1,254,1,t,v=>{t=v;draw()}),o);
  const cv=document.createElement('canvas');cv.width=N;cv.height=N;const cx=cv.getContext('2d');
  function draw(){let s='';const im=cx.createImageData(N,N);img.forEach((v,k)=>{const on=v>=t;im.data[k*4]=on?255:20;im.data[k*4+1]=on?255:20;im.data[k*4+2]=on?0:20;im.data[k*4+3]=255});cx.putImageData(im,0,0);
    const g0=document.createElement('canvas');g0.width=N;g0.height=N;const gc=g0.getContext('2d'),gi=gc.createImageData(N,N);img.forEach((v,k)=>{gi.data[k*4]=gi.data[k*4+1]=gi.data[k*4+2]=v;gi.data[k*4+3]=255});gc.putImageData(gi,0,0);
    s+='<image href="'+g0.toDataURL()+'" x="10" y="20" width="150" height="150" style="image-rendering:pixelated"/><image href="'+cv.toDataURL()+'" x="540" y="20" width="150" height="150" style="image-rendering:pixelated"/>';
    s+=tx(85,190,'immagine (grigi)',{s:12,f:GRAY})+tx(615,190,'maschera ≥ soglia',{s:12,f:GRAY});
    const mx=Math.max(...H),L=190,R=510,B=170,X=v=>L+v/255*(R-L);for(let v=0;v<256;v+=2){const c=H[v]+H[v+1];s+=rect(X(v),B-c/mx/2*140,(R-L)/128-.5,c/mx/2*140,v>=t?'rgba(255,255,0,.75)':'rgba(154,154,154,.6)')}
    s+=line(X(t),20,X(t),B,ORG,2.5)+line(X(ot),20,X(ot),B,GRN,1.5,' stroke-dasharray="4 3"')+lbl(X(ot),16,'Otsu '+ot,GRN,{s:12})+line(L,B,R,B,'#777',1.2)+tx((L+R)/2,B+18,'livello di grigio (0-255)',{s:12,f:GRAY});
    S.set(s);o.innerHTML='Soglia <b>'+t+'</b>: varianza fra le due classi '+fi(sb(t),1)+' (massimo '+fi(bv,1)+' alla soglia di Otsu, <b>'+ot+'</b>). '+(Math.abs(t-ot)<6?'Il pezzo e i suoi due fori si vedono puliti.':t<ot?'Soglia bassa: entra anche lo sfondo.':'Soglia alta: il pezzo si sbriciola.')+' Immagine simulata.'}
  draw();
};
