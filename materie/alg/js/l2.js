/* Lezione 2: grafi, gradi, giri euleriani */
(function(){
STELLE[2]=['casetta','incroci','ottovolante','strette','cena','dueponti','sfida|alg|giro'];
INIT[2]=function(){
  /* la casetta */
  (function(){
    const h=$('#a2casa'),G={P:[[90,260],[290,260],[290,125],[90,125],[190,42]],E:[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3],[3,4],[2,4]],N:['A','B','C','D','E']};let L=[],V=[];
    const svg=tela(380,300,'La casetta: un quadrato con le diagonali e un tetto','25rem'),o=out(),bk=btn('Un passo indietro'),z=btn('Ricomincia');bk.onclick=()=>{L.pop();V.pop();draw()};z.onclick=()=>{L=[];V=[];draw()};h.append(svg,riga(bk,z),o);const m=missione(h,'casetta','Traccia tutte e otto le linee senza staccare la penna.');
    toccaG(svg,v=>{if(!L.length)L=[v];else{const q=L[L.length-1],i=G.E.findIndex((e,k)=>!V.includes(k)&&(e[0]===q&&e[1]===v||e[1]===q&&e[0]===v));if(i<0)return;V.push(i);L.push(v)}draw(1)});
    function draw(u){const q=L[L.length-1],lib=G.E.filter((e,i)=>!V.includes(i)&&(e[0]===q||e[1]===q)).length;svg.innerHTML=rete(G,{r:18,s:16,tn:1,e:i=>V.includes(i)?{c:YEL,w:5,top:1}:{c:'#5b676d',w:2.4},n:i=>i===q?{c:ORG,f:'#4d2a10',w:4}:null});bk.disabled=!L.length;
      o.innerHTML=!L.length?'Da quale angolo parti?':V.length===8?bene('Casetta finita')+', partendo da '+G.N[L[0]]+' e arrivando in '+G.N[q]+'. E se la voltassi, da '+G.N[q]+' a '+G.N[L[0]]+'?':'Linee tracciate: '+num(V.length)+' su 8. '+(lib?'Sei in '+G.N[q]+'.':male('Bloccato in '+G.N[q])+': da qui le linee sono finite.');if(u)m(V.length===8)}
    draw();
  })();
  /* lo stesso grafo, disegni diversi */
  (function(){
    const h=$('#a2disegni'),E=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]],N='ABCDEF'.split('');const C=cerchio(6,190,150,118),ord=[0,2,4,1,3,5],P=[];ord.forEach((v,i)=>{P[v]=C[(i*5+ (i>2?1:0))%6]});[0,4,1,3,2,5].forEach((v,i)=>{P[v]=C[i].slice()});
    const svg=tela(380,300,'Un grafo con sei vertici da districare trascinandoli','26rem'),o=out();svg.style.touchAction='none';svg.style.cursor='grab';h.append(svg,o);const m=missione(h,'incroci','Sposta i vertici finché nessun arco ne incrocia un altro.');
    const cr=(a,b,c,d)=>{const s=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0};
    const inc=()=>{const S=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){const [a,b]=E[i],[c,d]=E[j];if(new Set([a,b,c,d]).size===4&&cr(P[a],P[b],P[c],P[d]))S.push(i,j)}return S};let k=null;
    svg.addEventListener('pointerdown',e=>{const p=svgPoint(svg,e,380,300);let b=1e9;P.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<b){b=d;k=i}});if(b>45){k=null;return}try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
    svg.addEventListener('pointermove',e=>{if(k===null)return;const p=svgPoint(svg,e,380,300);P[k]=[clamp(p[0],22,358),clamp(p[1],22,278)];draw(1)});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{k=null}));
    const ds=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)},lib=()=>P.every((p,i)=>P.every((q,j)=>j===i||Math.hypot(p[0]-q[0],p[1]-q[1])>34)&&E.every(([a,b])=>a===i||b===i||ds(p,P[a],P[b])>17));
    function draw(u){const S=inc(),L=lib();svg.innerHTML=rete({P,E,N},{r:17,s:16,e:i=>S.includes(i)?{c:RED,w:2.6}:{c:BLUE,w:3},n:i=>i===k?{c:ORG,f:'#4d2a10'}:null});o.innerHTML='Incroci: '+num(S.length/2)+(S.length?'.':L?'. '+bene('Districato')+': il grafo è lo stesso di prima.':'. Ma un vertice copre un altro vertice o un arco: spostalo.')+'<br>E = {'+E.map(([a,b])=>N[a]+N[b]).join(', ')+'}';if(u)m(!S.length&&L)}
    draw();
  })();
  /* walk, path, tour, cycle */
  (function(){
    const h=$('#a2passi'),G={P:[[60,70],[60,210],[200,140],[330,60],[340,215],[470,140]],E:[[0,1],[1,2],[0,2],[2,3],[2,4],[3,4],[3,5],[4,5]],N:'ABCDEF'.split('')};let L=[];
    const svg=tela(530,330,'Un grafo su cui camminare e i quattro nomi di un percorso','34rem'),o=out(),bk=btn('Un passo indietro'),z=btn('Ricomincia');bk.onclick=()=>{L.pop();draw()};z.onclick=()=>{L=[];draw()};h.append(svg,riga(bk,z),o);const m=missione(h,'ottovolante','Torna al punto di partenza senza ripetere nessun arco, ma in modo che il giro non sia un ciclo.');
    const arco=(a,b)=>G.E.findIndex(e=>e[0]===a&&e[1]===b||e[1]===a&&e[0]===b);
    toccaG(svg,v=>{if(!L.length)L=[v];else{if(arco(L[L.length-1],v)<0||L.length>14)return;L.push(v)}draw(1)});
    function draw(u){const k=L.length-1,ar=[];for(let i=1;i<=k;i++)ar.push(arco(L[i-1],L[i]));const rip=new Set(ar).size<ar.length,ch=k>0&&L[0]===L[k],dv=new Set(L).size,path=k>=0&&dv===L.length,cyc=ch&&k>=3&&dv===k,cnt=G.E.map((_,i)=>ar.filter(x=>x===i).length);
      const B=[['walk',k>0],['path',k>0&&path],['tour',ch],['cycle',cyc]];svg.innerHTML=rete(G,{r:19,s:16,tn:1,e:i=>cnt[i]?{c:cnt[i]>1?RED:YEL,w:3+cnt[i]*1.5}:null,n:i=>i===L[k]?{c:ORG,f:'#4d2a10',w:4}:L.includes(i)?{c:YEL,f:'#3a3a10'}:null})+B.map(([t,on],i)=>rect(70+i*100,276,88,34,on?'#23381b':'#0d1114',on?GRN:'#39444a',' rx="9" stroke-width="'+(on?2.4:1.2)+'"')+tx(114+i*100,299,t,{s:16,f:on?'#fff':'#5c676d',w:600})).join('');bk.disabled=!L.length;
      o.innerHTML=k<0?'Tocca un vertice per partire.':L.map(v=>G.N[v]).join(' → ')+'. '+(k?'Lunghezza '+k+(rip?', con almeno un arco ripetuto (in rosso)':'')+'.':'');if(u)m(ch&&!rip&&!cyc)}
    draw();
  })();
  /* strette di mano */
  (function(){
    const h=$('#a2strette'),n=6,P=cerchio(n,190,150,112),T=[3,3,2,2,1,1];let E=[[0,1],[1,2],[2,3]],s=null;const svg=tela(380,300,'Sei invitati e le loro strette di mano','25rem'),o=out(),z=btn('Tutti fermi');z.onclick=()=>{E=[];s=null;draw()};h.append(svg,riga(z),o);const m=missione(h,'strette','Fai in modo che i gradi siano 3, 3, 2, 2, 1, 1, in qualsiasi ordine.');
    toccaG(svg,v=>{if(s===null)s=v;else if(s===v)s=null;else{const a=Math.min(s,v),b=Math.max(s,v),i=E.findIndex(e=>e[0]===a&&e[1]===b);i>=0?E.splice(i,1):E.push([a,b]);s=null}draw(1)});
    function draw(u){const d=gradi(n,E),S=d.reduce((a,b)=>a+b,0),odd=d.filter(x=>x%2).length;svg.innerHTML=rete({P,E},{r:22,s:18,tn:1,e:()=>({c:PUR,w:3.4}),n:i=>({nome:d[i],c:i===s?ORG:d[i]%2?RED:'#cfd8dc',w:i===s?4.5:2.6,f:i===s?'#4d2a10':'#2e2c0a'})});
      o.innerHTML='Gradi: '+d.slice().sort((a,b)=>b-a).join(' + ')+' = '+num(S)+' = 2 · '+E.length+'.<br>'+(odd?'Vertici di grado dispari: '+num(odd)+'. '+(odd%2?'':'Prova pure ad averne uno solo, o tre.'):'Nessun grado dispari.');if(u)m(d.slice().sort((a,b)=>b-a).join()===T.join())}
    draw();
  })();
  /* la cena di Ramsey */
  (function(){
    const h=$('#a2ramsey');let n=5,E,A;const nomi=['Ada','Bo','Cleo','Dan','Eva','Fred'],svg=tela(420,330,'Conoscenze fra gli invitati a una cena','27rem'),o=out(),bs=scelta('Quante persone a tavola',[[5,'cinque'],[6,'sei']],5,v=>{n=v;nuovo();draw()});
    const nuovo=()=>{E=[];A=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){E.push([a,b]);A.push(+((a+b)%3===0||b===a+1))}};nuovo();h.append(bs,svg,o);const m=missione(h,'cena','Con cinque persone, evita ogni terzetto tutto azzurro e ogni terzetto tutto grigio.');
    const tern=()=>{const I=(a,b)=>A[E.findIndex(e=>e[0]===a&&e[1]===b)],R=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){const x=I(a,b);if(x===I(b,c)&&x===I(a,c))R.push([a,b,c,x])}return R};
    toccaG(svg,null,i=>{A[i]=1-A[i];draw(1)});
    function draw(u){const R=tern(),t=R[0],P=cerchio(n,210,165,124),in_=e=>t&&t.includes(e[0])&&t.slice(0,3).includes(e[0])&&t.slice(0,3).includes(e[1]);svg.innerHTML=(t?'<polygon points="'+t.slice(0,3).map(i=>P[i].map(v=>v.toFixed(1)).join()).join(' ')+'" fill="#ffff00" fill-opacity=".13"/>':'')+rete({P,E,N:nomi},{r:24,s:14.5,te:1,tw:24,e:i=>{const y=in_(E[i]);return A[i]?{c:y?YEL:BLUE,w:y?5:3.4,top:y}:{c:y?YEL:'#76828a',w:y?4:2,dash:'4 7',top:y}}});
      o.innerHTML=t?'Terzetti da eliminare: '+num(R.length)+'. Per esempio '+t.slice(0,3).map(i=>nomi[i]).join(', ')+', che '+(t[3]?'si conoscono tutti (clique).':'non si conoscono affatto (independent set).')+(n===6?' Con sei persone ne resta sempre qualcuno.':''):bene('Nessun terzetto.')+' Le conoscenze formano un ciclo di cinque persone, e così anche le non conoscenze.';if(u)m(n===5&&!R.length)}
    draw();
  })();
  /* ponti nuovi */
  (function(){
    const h=$('#a2ponti'),B=[[0,1],[0,1],[1,2],[1,2],[0,3],[2,3],[1,3]],P=[[210,42],[60,160],[210,278],[360,160]],N=['riva nord','isola','riva sud','isola est'];let X=[],s=null;const svg=tela(420,320,'Il grafo di Königsberg con i gradi e i ponti aggiunti','27rem'),o=out(),z=btn('Demolisci i ponti nuovi');z.onclick=()=>{X=[];s=null;draw()};h.append(svg,riga(z),o);const m=missione(h,'dueponti','Con due soli ponti nuovi, rendi possibile un giro che torni a casa.');
    toccaG(svg,v=>{if(s===null)s=v;else if(s===v)s=null;else{if(X.length<5)X.push([Math.min(s,v),Math.max(s,v)]);s=null}draw(1)});
    function draw(u){const E=B.concat(X),d=gradi(4,E),odd=d.filter(x=>x%2).length;svg.innerHTML=rete({P,E},{r:23,s:18,tn:1,e:i=>i<7?{c:'#d9c39a',w:3}:{c:ORG,w:4,dash:'9 6'},n:i=>({nome:d[i],c:i===s?ORG:d[i]%2?RED:GRN,w:3.4,f:i===s?'#4d2a10':'#2e2c0a'})})+[[210,12],[60,200],[210,316],[360,200]].map((p,i)=>tx(p[0]+(i===0||i===2?74:0),p[1]+(i===0?34:i===2?-34:0),N[i],{s:14,f:'#a9b4ba'})).join('');
      o.innerHTML=(s!==null?'Ora tocca l\'altra estremità. ':'')+'Gradi dispari: '+num(odd)+'. Ponti nuovi: '+num(X.length)+'. '+(odd===0?bene('Tutti pari')+': il giro esiste'+(X.length===2?', e con meno di due ponti non si poteva.':', ma bastavano due ponti.'):odd===2?'Con due dispari si può fare la passeggiata, ma si parte da uno e si arriva nell\'altro.':'Ogni ponte cambia la parità di due terre.');if(u)m(odd===0&&X.length===2)}
    draw();
  })();
  /* cicli da cucire */
  (function(){
    const h=$('#a2euler'),G={P:[[60,75],[205,75],[225,205],[70,215],[370,120],[385,255],[320,28]],E:[[0,1],[1,2],[2,3],[3,0],[2,4],[4,5],[5,2],[1,6],[6,4],[4,1]],N:'ABCDEFG'.split('')},C=[PINK,BLUE,GRN],Q=i=>i<4?0:i<7?1:2,O=[[0,1,2,3],[0,1,4,5,6,2,3],[0,7,8,9,1,4,5,6,2,3]],W=['A B C D A','A B C E F C D A','A B G E B C E F C D A'];
    const svg=tela(450,290,'Un grafo con gradi pari scomposto in tre cicli e poi percorso in un giro solo','30rem'),o=out(),TX=['Tutti i gradi sono pari: 2 o 4. Dieci archi in tutto.','Partendo da A e camminando si chiude un primo ciclo: A B C D.','Tolti quegli archi i gradi sono ancora pari. Da C si chiude un secondo ciclo: C E F.','Restano tre archi, e formano il terzo: B G E.','Ora si cuce. Si comincia dal primo ciclo: '+W[0].replace(/ /g,' → ')+'.','Arrivati in C, prima di proseguire si fa tutto il ciclo azzurro: '+W[1].replace(/ /g,' → ')+'.','In B si inserisce il ciclo verde: '+W[2].replace(/ /g,' → ')+'. '+bene('Dieci archi, un giro solo.')];
    h.append(svg);passi(h,6,k=>{const ord=k>=4?O[k-4]:null;svg.innerHTML=rete(G,{r:18,s:16,e:i=>{const q=Q(i),vis=k>=1&&q<k;if(ord){const p=ord.indexOf(i);return p>=0?{c:C[q],w:4.4,t:p+1,tc:'#fff'}:{c:C[q],w:2,op:.35}}return vis?{c:C[q],w:4.4}:{c:'#5b676d',w:2.2}},n:i=>k===5&&i===2||k===6&&i===1?{c:ORG,f:'#4d2a10',w:4}:null});o.innerHTML=TX[k]},{ms:2600});h.append(o);
  })();
};
/* sfida: un giro euleriano su un grafo nuovo */
LAB[2]=function(){
  const h=$('#lab2'),win=sfida(h,'giro','tutti gli archi, una volta sola, e ritorno'),n=7,P=[[210,36],[354,96],[372,226],[268,300],[128,296],[46,212],[70,92]];let E,L,V;const svg=tela(420,330,'Grafo con gradi pari da percorrere tutto','28rem'),o=out(),z=btn('Ricomincia questo'),nx=btn('Nuovo grafo');
  const nuovo=()=>{for(;;){E=[];const has=(a,b)=>E.some(e=>e[0]===Math.min(a,b)&&e[1]===Math.max(a,b));let ok=true;for(let c=0;c<4&&ok;c++){const k=3+Math.floor(Math.random()*3),S=mescola([0,1,2,3,4,5,6],Math.random).slice(0,k);for(let i=0;i<k;i++){const a=S[i],b=S[(i+1)%k];if(has(a,b)){ok=false;break}E.push([Math.min(a,b),Math.max(a,b)])}}if(ok&&E.length>=12&&E.length<=15&&comp(n,E).k===1)break}svg.dataset.archi=JSON.stringify(E);L=[];V=[]};z.onclick=()=>{L=[];V=[];draw()};nx.onclick=()=>{nuovo();draw()};h.append(svg,riga(z,nx),o);
  toccaG(svg,v=>{if(!L.length)L=[v];else{const q=L[L.length-1],i=E.findIndex((e,k)=>!V.includes(k)&&(e[0]===q&&e[1]===v||e[1]===q&&e[0]===v));if(i<0)return;V.push(i);L.push(v);if(V.length===E.length)win()}draw()});
  function draw(){const q=L[L.length-1],fine=V.length===E.length,lib=q===undefined?1:E.filter((e,i)=>!V.includes(i)&&(e[0]===q||e[1]===q)).length;svg.innerHTML=rete({P,E,N:'ABCDEFG'.split('')},{r:19,s:16,tn:1,e:i=>V.includes(i)?{c:fine?GRN:'#4a555b',w:fine?4:2,dash:fine?undefined:'3 7'}:q!==undefined&&(E[i][0]===q||E[i][1]===q)?{c:ORG,w:4.2}:{c:BLUE,w:3.2},n:i=>i===q?{c:ORG,f:'#4d2a10',w:4}:i===L[0]?{c:GRN,w:3.4}:null});
    o.innerHTML=q===undefined?E.length+' archi da percorrere. Tocca il vertice di partenza.':fine?bene('Giro perfetto')+': '+E.length+' archi, e sei di nuovo in '+'ABCDEFG'[L[0]]+'.':lib?'Percorsi '+num(V.length)+' di '+E.length+'. Parti sempre pensando a che cosa ti lasci dietro.':male('Bloccato')+': sei tornato alla partenza troppo presto, e restano '+(E.length-V.length)+' archi. Sono altri cicli: andavano cuciti lungo la strada.'}
  nuovo();draw();
};
MAPPA[2]={c:'Grafi e giri',r:[{t:'Grafo',c:BLUE,v:['vertici e archi, niente posizioni','semplice, multigrafo, orientato, pesato']},{t:'Percorsi',c:YEL,v:['walk, path, tour, cycle','connesso: un path fra ogni coppia']},{t:'Gradi',c:PUR,v:['somma dei gradi = 2 |E|','i vertici dispari sono in numero pari']},{t:'Ramsey',c:TEAL,v:['clique o independent set','con 6 vertici, uno da 3 c\'è sempre']},{t:'Eulero',c:GRN,v:['connesso e gradi pari','due soli dispari: percorso aperto','si trova cucendo cicli']}]};
EX['2a']=()=>({q:'Un grafo ha sette vertici, con gradi 4, 3, 3, 2, 2, 1, 1. Quanti archi ha? E quanti archi avrebbe un grafo con sette vertici tutti uniti fra loro?',f:[{l:'archi',a:8,t:0},{l:'con tutti uniti',a:21,t:0}],h:'Per il primo, handshaking lemma. Per il secondo, chiediti quale grado ha ogni vertice.',s:'La somma dei gradi è 16, quindi gli archi sono 8. Se tutti sono uniti, ogni vertice ha grado 6: la somma è 42 e gli archi sono 21, cioè \\(\\binom{7}{2}\\).'});
EX['2b']=()=>({q:'Uno spazzaneve deve percorrere ogni strada di un quartiere e tornare al deposito. Il grafo delle strade è connesso e ha 10 incroci di grado dispari. Quante strade, come minimo, dovrà fare due volte? (Supponi che gli incroci dispari siano uniti a due a due da una strada.)',f:[{l:'strade ripetute',a:5,t:0}],h:'Ripassare su una strada equivale ad aggiungere un arco doppio. Quanti gradi cambia un arco?',s:'Ogni arco aggiunto cambia la parità di due vertici, quindi per sistemarne 10 ne servono almeno 5. Con gli incroci dispari accoppiati da una strada, 5 bastano. Esempio di questa pagina.'});
QZ['2a']=()=>[{q:'Nove amici vogliono organizzarsi in modo che ciascuno giochi esattamente tre partite contro avversari diversi. Ci riescono?',o:['Sì, basta fare tre turni','No: la somma dei gradi sarebbe dispari','Sì, ma solo se tutti si conoscono','No: servirebbero più partite di quante sono le coppie'],a:1,e:'I gradi sarebbero nove volte 3, cioè 27, che dovrebbe essere il doppio delle partite. Con otto o dieci amici si potrebbe.',h:'Disegna le partite come archi e somma i gradi.'}];
QZ['2b']=()=>[{q:'Nel grafo completo \\(K_{\\nn}\\) tutti i vertici sono uniti fra loro. Per quali \\(\\nn \\ge 3\\) è euleriano?',o:['Per nessuno','Per tutti','Quando \\(\\nn\\) è dispari','Quando \\(\\nn\\) è pari'],a:2,e:'Ogni vertice ha grado \\(\\nn - 1\\), che è pari quando \\(\\nn\\) è dispari. Connesso lo è sempre.',h:'Quanti archi escono da ogni vertice?'}];
QZ['2']=()=>[
{q:'Mock d\'esame: la casetta con le due diagonali e il tetto ha un Eulerian tour?',o:['Sì, perché è connessa','Sì, partendo da un angolo in basso','No, perché ha otto archi','No, perché due vertici hanno grado dispari'],a:3,e:'I due angoli in basso hanno grado 3. Si può tracciare tutta senza staccare la penna, ma il percorso non torna al punto di partenza, quindi non è un tour.',h:'Attento alla parola tour: che cosa deve succedere alla fine?'},
{q:'Un grafo ha 6 vertici e la somma dei gradi è 18. Quanti archi ha?',o:['9','18','6','36'],a:0,e:'Ogni arco contribuisce con 2 alla somma: 18 diviso 2.',h:'Quante volte viene contato ogni arco nella somma?'},
{q:'Tutti i vertici di un grafo hanno grado pari, ma non c\'è un Eulerian tour. Come è possibile?',o:['Il teorema vale solo per i grafi piccoli','Il grafo ha un numero dispari di archi','Il grafo non è connesso','Il grafo contiene un ciclo'],a:2,e:'Per esempio due triangoli separati: gradi tutti pari, ma non si può saltare dall\'uno all\'altro. Il teorema chiede tutte e due le condizioni.',h:'Rileggi le ipotesi del teorema: sono due.'},
{q:'La sequenza A, B, C, A, D, E, A è percorsa su archi tutti diversi. Che cos\'è?',o:['Un ciclo','Un tour, ma non un ciclo','Un path','Una walk aperta'],a:1,e:'Torna ad A, quindi è un tour. Ma A compare anche a metà strada, e in un ciclo solo la partenza si ripete, una volta.',h:'Quante volte passa da A?'},
{q:'Perché, tolto un ciclo da un grafo con tutti i gradi pari, i gradi restano pari?',o:['Ogni vertice del ciclo perde due archi','Il ciclo ha sempre un numero pari di archi','I vertici del ciclo spariscono','Il grafo resta connesso'],a:0,e:'Un ciclo entra ed esce una volta da ognuno dei suoi vertici. Il numero di archi del ciclo può essere anche dispari, e il resto del grafo può anche dividersi in pezzi.',h:'Guarda un solo vertice del ciclo.'}];
})();
