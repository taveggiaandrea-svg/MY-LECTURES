/* Microeconomia: figure interattive nel corpo delle lezioni e missioni con la stella (dicembre 2026).
   VIVO[N] gira dopo INIT[N] e LAB[N]. Una figura «sostituita» (prendi(id)) svuota il disegno fermo di lN.js e ne monta uno da toccare;
   una figura «nuova» si monta in un contenitore che esiste solo nell'HTML della lezione. I video si filmano senza questo file
   (video/render.py lo toglie dalla copia da filmare), quindi continuano a usare le figure ferme di lN.js. */
(function(){
const NSV='http://www.w3.org/2000/svg';
const prendi=id=>{const h=$('#'+id);if(!h)return null;h.innerHTML='';return h};
const tela=(w,h,label,maxw)=>{const s=document.createElementNS(NSV,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.style.cssText='width:100%;max-width:'+(maxw||'34rem');return s};
const seme=n=>{let s=n>>>0||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const bene=t=>'<span class="ok">'+t+'</span>',male=t=>'<span class="bad">'+t+'</span>';
const riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};
const tocca=toccabile;
const pct=v=>fmt(Math.round(v*1000)/10)+'%';
/* barra orizzontale con etichetta e valore, centrata su zero se lo zero è dentro l'intervallo */
const barra=(y,t,v,min,max,c,W,nota)=>{const x0=150,x1=W-70,X=u=>x0+(u-min)/(max-min)*(x1-x0),z=X(clamp(0,min,max)),x=X(clamp(v,min,max));
  return tx(x0-12,y+15,t,{s:14,a:'end'})+'<rect x="'+x0+'" y="'+y+'" width="'+(x1-x0)+'" height="20" rx="4" fill="#171717"/><rect x="'+Math.min(z,x).toFixed(1)+'" y="'+y+'" width="'+Math.abs(x-z).toFixed(1)+'" height="20" rx="4" fill="'+c+'"/>'+
    (min<0?'<line x1="'+z+'" y1="'+(y-4)+'" x2="'+z+'" y2="'+(y+24)+'" stroke="#fff" stroke-width="1.5"/>':'')+tx(x1+10,y+15,nota===undefined?fmt(v):nota,{s:14,a:'start'})};

/* scommetti su una percentuale, poi la vedi: d={id,q,vero,dopo,fatto} */
function scommetti(host,d){const box=el('div','ptu'),ro=el('div','bars'),fb=el('div','fb'),b=btn('Scopri la risposta');b.classList.add('solid');fb.setAttribute('aria-live','polite');let v=50,fatto=false;const s=slider('la tua stima, in %',0,100,1,50,x=>{v=x});
  box.append(el('p','ptq',d.q),s,riga(b),ro,fb);host.prepend(box);renderMath(box);const key='ptu|'+materiaQui()+'|'+d.id;
  const apri=()=>{fatto=true;s.input.disabled=true;b.parentNode.remove();const e=Math.abs(v-d.vero);ro.innerHTML='<div class="bar"><span>La tua stima</span><i style="--w:'+v+'%"></i><b>'+v+'%</b></div><div class="bar"><span>La risposta</span><i style="--w:'+d.vero+'%"></i><b>'+fmt(d.vero)+'%</b></div>';fb.innerHTML='<b>'+(e<=3?'Centrato!':e<=12?'Ci sei andato vicino.':'Sorpreso?')+'</b> '+d.dopo;renderMath(fb);if(d.fatto)d.fatto()};
  b.onclick=()=>{try{localStorage.setItem(key,String(v))}catch(e){}if(Math.abs(v-d.vero)<=12)coriandoli(box);apri()};let z=null;try{z=localStorage.getItem(key)}catch(e){}if(z!==null){v=+z;s.set(v);apri()}}
/* nasconde il resto della figura finché chi legge non ha risposto */
const velo=(st,tranne)=>{const fg=st.closest('figure'),L=[...[...st.children].filter(c=>c!==tranne),...(fg?fg.querySelectorAll(':scope > figcaption, :scope > .scroll'):[])];L.forEach(c=>{c.hidden=true});return ()=>L.forEach(c=>{c.hidden=false})};

/* ================= Lezione 1 ================= */
STELLE[1]=['giro','ordine','sfida|micro|utilita'];
VIVO[1]=function(){
  missioneSu('#hero','giro','Cambia le risposte finché non si contraddicono più.',c=>/È una relazione di preferenza/.test(c.txt));
  missioneSu('#fbtns','ordine','Trova una funzione \\(f\\) che rovina l\'ordine.',c=>/Non crescente/.test(c.txt));
  const h=$('#trans1');if(h){const st=h.closest('.stage'),ap=velo(st,h);scommetti(h,{id:'trans1',q:'36 confronti fra nove pacchetti vacanza. Secondo te, che percentuale di persone risponde senza violare mai la transitività?',vero:15,dopo:'Solo 15 su 100. Con tanti confronti faticosi, quasi tutti cadono in almeno un giro in tondo.',fatto:ap})}
};

/* ================= Lezione 2 ================= */
STELLE[2]=['cima','mediana','alfa','soglia','giri','sfida|micro|pompa'];
VIVO[2]=function(){
  missioneSu('#choice','cima','Costruisci una funzione di scelta razionalizzabile in cui la preferita sia \\(b\\).',c=>/Razionalizzabile\. Si comporta come se massimizzasse\s*b/.test(c.txt));
  missioneSu('#median','mediana','Dall\'insieme completo togli una sola alternativa, non quella scelta, e fai cambiare idea a chi sceglie.',c=>/mediana di 4 alternative/.test(c.txt)&&/Violazione della proprietà α/.test(c.txt));
  missioneSu('#satAvail','soglia','Fai assumere il candidato \\(d\\): puoi muovere la soglia o togliere dei candidati.',c=>/Sceglie\s*d/.test(c.txt));
  /* caccia alla violazione di α: si sceglie una regola e si tolgono alternative */
  (function(){
    const h=prendi('alfa2');if(!h)return;const VAL=[3,5,2,4,1],N='abcde'.split('');let on=[1,1,1,1,1].map(Boolean),reg=2,prima=null;const svg=tela(520,190,'Cinque alternative con il loro valore: tocca per toglierne una','34rem'),o=out();
    const R=[['la migliore',L=>L.slice().sort((a,b)=>VAL[b]-VAL[a])[0]],['quella in mezzo',L=>L[Math.floor((L.length-1)/2)]],['la seconda migliore',L=>L.slice().sort((a,b)=>VAL[b]-VAL[a])[Math.min(1,L.length-1)]]];
    const bs=R.map((r,i)=>{const b=btn(r[0]);b.onclick=()=>{reg=i;az()};return b}),re=btn('Rimetti tutto');re.onclick=()=>az();h.append(group('Con quale regola sceglie la persona?',bs),legend([[YEL,'valore dell\'alternativa','box'],[PINK,'scelta'],['#8c8c8c','tolta','dash']]),svg,riga(re),o);
    const m=missione(h,'alfa','Con la regola «la seconda migliore» trova una violazione di α togliendo una sola alternativa.');const av=()=>N.map((_,i)=>i).filter(i=>on[i]);
    tocca(svg,t=>{const i=+t,p=R[reg][1](av());if(on[i]&&av().length<2)return;const era=on[i];on[i]=!on[i];draw(era?{i,p}:null)});
    function az(){on=on.map(()=>true);draw(null)}
    function draw(u){bs.forEach((b,i)=>press(b,i===reg));const L=av(),p=R[reg][1](L);let s='<line x1="20" y1="150" x2="500" y2="150" stroke="#fff" stroke-width="1.5"/>';N.forEach((n,i)=>{const x=68+i*96,hh=VAL[i]*22;s+='<g class="tocca" data-t="'+i+'"><rect x="'+(x-42)+'" y="8" width="84" height="176" fill="#000" fill-opacity="0"/><rect x="'+(x-26)+'" y="'+(150-hh)+'" width="52" height="'+hh+'" rx="4" fill="'+(on[i]?YEL:'none')+'" fill-opacity=".85" stroke="'+(on[i]?'none':'#666')+'" stroke-dasharray="5 5"/>'+(i===p?'<rect x="'+(x-34)+'" y="'+(142-hh)+'" width="68" height="'+(hh+44)+'" rx="10" fill="none" stroke="'+PINK+'" stroke-width="4"/>':'')+tx(x,176,n,{s:20,i:1,serif:1,f:on[i]?'#fff':'#777'})+'</g>'});svg.innerHTML=s;
      const vio=u&&u.i!==u.p&&on[u.p]&&u.p!==p;o.innerHTML='Da '+K('\\{'+L.map(i=>N[i]).join(',\\,')+'\\}')+' sceglie '+K(N[p])+'.'+(u?(vio?'<br>'+male('Violazione di α')+': hai tolto '+K(N[u.i])+', che non era la scelta, e '+K(N[u.p])+' è ancora lì, ma ora sceglie altro.':u.i===u.p?'<br>Hai tolto proprio la scelta: α qui non dice niente.':'<br>'+bene('Tutto in ordine')+': hai tolto un\'alternativa non scelta e la scelta è rimasta.'):'<br>Tocca un\'alternativa per toglierla.');m(vio&&reg===2)}
    az();
  })();
  /* la pompa gira a mano */
  (function(){
    const h=$('#pump');if(!h)return;let q=0,sp=0;const O='acb',S={a:[320,74],c:[492,300],b:[148,300]},sv=h.querySelector('svg');if(!sv)return;const T=[...sv.querySelectorAll('text')].find(t=>/−3/.test(t.textContent)),U=[...sv.querySelectorAll('text')].find(t=>/un giro completo/.test(t.textContent));
    const g=document.createElementNS(NSV,'g');g.setAttribute('class','va');g.innerHTML='<circle r="44" fill="none" stroke="#FFFF00" stroke-width="5"/>';sv.append(g);const o=out(),b=btn('Proponigli lo scambio successivo'),r=btn('Ricomincia');b.classList.add('solid');b.onclick=()=>{q++;sp++;draw();m(sp>=12)};r.onclick=()=>{q=sp=0;draw()};h.append(riga(b,r),o);const m=missione(h,'giri','Continua finché gli hai preso 12 dollari.');
    function draw(){const c=O[q%3];g.style.transform='translate('+S[c][0]+'px,'+S[c][1]+'px)';if(T)T.textContent=(sp?'−':'')+sp+' $';if(U)U.textContent=Math.floor(q/3)+(Math.floor(q/3)===1?' giro completo':' giri completi');o.innerHTML=q?'Ha pagato un dollaro e adesso ha in mano '+K(c)+'.'+(q%3===0?' È lo stesso oggetto con cui era partito.':''):'Ha in mano '+K('a')+'. Ogni volta c\'è un oggetto che preferisce, e paga per averlo.'}
    draw();
  })();
  (function(){
    const h=$('#att2');if(!h)return;const ap=velo(h.closest('.stage'),h);primaTu(h,{id:'fotocamere',q:'Quale compri?',o:['Fotocamera A: valutazione 9,1, 6 megapixel','Fotocamera B: valutazione 8,3, 9 megapixel','Fotocamera C: valutazione 8,1, 7 megapixel'],p:[30,68,2],dopo:'Tu avevi davanti anche C. A un altro gruppo C non è stata mostrata: guarda qui sotto che cosa cambia.',fatto:ap})})();
  (function(){
    const h=$('#rou2');if(!h)return;const fg=h.closest('figure'),st=h.closest('.stage'),altri=[...[...st.children].filter(c=>c!==h),...fg.querySelectorAll(':scope > .scroll, :scope > figcaption')];altri.forEach(c=>{c.hidden=true});const pal=[['#e6e6e6',90],[RED,6],['#5b5b5b',1],[GRN,1],[YEL,2]];
    const ruota=(L,x)=>{let a=-Math.PI/2,s='';L.forEach(([c,p])=>{const b=a+p/100*2*Math.PI,l=p>50?1:0;s+='<path d="M'+x+' 90L'+(x+76*Math.cos(a)).toFixed(1)+' '+(90+76*Math.sin(a)).toFixed(1)+'A76 76 0 '+l+' 1 '+(x+76*Math.cos(b)).toFixed(1)+' '+(90+76*Math.sin(b)).toFixed(1)+'Z" fill="'+c+'" stroke="#000"/>';a=b});return s};
    const D=[['Quale roulette fai girare?',['A','B'],[[['#e6e6e6',90],[RED,6],[GRN,1],[YEL,3]],[['#e6e6e6',90],[RED,7],[GRN,1],[YEL,2]]],['A: rosso 6% vinci 45, verde 1% vinci 30, giallo 3% perdi 15','B: rosso 7% vinci 45, verde 1% perdi 10, giallo 2% perdi 15'],[51,49]],['E fra queste due?',['C','D'],[pal,pal],['C: rosso 6% vinci 45, nero 1% vinci 30, verde 1% perdi 15, giallo 2% perdi 15','D: rosso 6% vinci 45, nero 1% vinci 45, verde 1% perdi 10, giallo 2% perdi 15'],[7,93]]];
    const sc=[];function chiedi(k){const [q,n,w,op,p]=D[k],box=el('div','ptu'),sv=tela(420,196,'Roulette '+n.join(' e '),'24rem');sv.style.margin='0 auto';sv.style.display='block';sv.innerHTML=ruota(w[0],110)+ruota(w[1],310)+tx(110,190,n[0],{s:17,w:600})+tx(310,190,n[1],{s:17,w:600});box.append(sv);h.append(box);
      primaTu(box,{id:'roulette'+k,q,o:op,p,dopo:k?'':'In tutte e due il bianco esce 9 volte su 10 e non dà niente.',fatto:()=>{sc[k]=[...box.querySelectorAll('.ptb')].findIndex(b=>b.classList.contains('mio'));if(k===0)chiedi(1);else{altri.forEach(c=>{c.hidden=false});const s=box.querySelector('.fb');s.innerHTML=sc[0]===0&&sc[1]===1?'<b>Ci sei cascato anche tu.</b> Hai scelto A e D: ma C è la stessa roulette di A, e D la stessa di B.':sc[0]===sc[1]?'<b>Coerente.</b> C è la stessa roulette di A, e D la stessa di B: hai risposto due volte allo stesso modo.':'C è la stessa roulette di A, e D la stessa di B: hai risposto in due modi alla stessa domanda.'}}})}
    chiedi(0)})();
  (function(){
    const h=$('#bigl2');if(!h)return;const ap=velo(h.closest('.stage'),h),caso=Math.random()<.5?0:1;let c=caso;try{const v=localStorage.getItem('ptu|caso|bigl2');if(v!==null)c=+v;else localStorage.setItem('ptu|caso|bigl2',String(caso))}catch(e){}
    primaTu(h,{id:'biglietto'+c,q:c?'Stai per comprare un biglietto da 40 dollari per uno spettacolo e scopri di aver perso 40 dollari in contanti. Lo compri lo stesso?':'Hai comprato un biglietto da 40 dollari per uno spettacolo e, arrivato a teatro, scopri di averlo perso. Ne compri un altro?',o:['Sì','No'],p:c?[79,21]:[65,35],dopo:'A te è capitata '+(c?'la seconda':'la prima')+' situazione. Nell\'altra le conseguenze sono identiche, ma si risponde diversamente.',fatto:ap})})();
};

/* ================= Lezione 3 ================= */
STELLE[3]=['peso','allais','scala','sfida|micro|marta'];
VIVO[3]=function(){
  /* si parte lontano dal punto di indifferenza, che altrimenti sarebbe già trovato */
  const c3=$('#cont3 label.sl input');if(c3){c3.value=.25;c3.dispatchEvent(new Event('input'))}
  missioneSu('#cont3','peso','Trova il peso per cui la miscela è indifferente a \\([b]\\).',c=>/\\ind/.test(c.txt));
  missioneSu('#allaisEU','allais','Trova il valore che rende la persona indifferente in entrambe le domande.',c=>/Indifferente in entrambe/.test(c.txt));
  /* la scala di v si può cambiare, la forma no */
  (function(){
    const h=prendi('scala3');if(!h)return;let k=1,c=0,q=0;const svg=tela(560,236,'Valori dei tre premi e utilità attesa delle due lotterie al variare della scala','34rem'),o=out(),bs=['v','radice di v','v al quadrato'].map((t,i)=>{const b=btn(t);b.onclick=()=>{q=i;draw();m(i===2)};return b});
    h.append(group('Da quale funzione si parte?',bs),svg,slider('moltiplico per '+K('k'),.5,3,.1,1,v=>{k=v;draw()}),slider('aggiungo '+K('h'),-1,1,.1,0,v=>{c=v;draw()}),o);const m=missione(h,'scala','Moltiplicare e aggiungere non cambia mai la scelta. Trova la trasformazione che la cambia.');
    function draw(){bs.forEach((b,i)=>press(b,i===q));const f=v=>k*(q===2?v*v:q?Math.sqrt(v):v)+c,V=[1,.6,0].map(f),a=V[1],b=.5*V[0]+.5*V[2],lo=Math.min(-1,...V),hi=Math.max(1,...V);let s='';['premio migliore','premio in mezzo','premio peggiore'].forEach((t,i)=>{s+=barra(6+i*30,t,V[i],lo,hi,YEL,560)});s+='<line x1="20" y1="106" x2="540" y2="106" stroke="#333"/>'+tx(150,130,'utilità attesa delle due lotterie',{s:13,f:GRAY,a:'start'})+barra(142,'in mezzo, certo',a,lo,hi,a>b?GRN:'#777',560)+barra(180,'migliore o peggiore',b,lo,hi,b>a?GRN:'#777',560);svg.innerHTML=s;
      o.innerHTML='Con '+K(['\\vv','\\sqrt{\\vv}','\\vv^2'][q]+'\\cdot '+tn(k)+(c<0?'-':'+')+tn(Math.abs(c)))+' sceglie '+(a>b?'il premio in mezzo sicuro':'la lotteria alla pari fra il migliore e il peggiore')+'.<br>'+(q===2?male('Qui la forma è cambiata')+', e con lei la scelta: elevare al quadrato non è moltiplicare e aggiungere.':q?'Qui la scelta è la stessa, ma non è garantito: se il migliore avesse probabilità 0,65 invece di 0,5, '+K('\\vv')+' sceglierebbe la lotteria e la sua radice no.':'Muovi i cursori: i numeri cambiano tutti, la scelta mai.')}
    draw();
  })();
};

/* ================= Lezione 4 ================= */
STELLE[4]=['cento','neutrale','tre','offerta','domina','sfida|micro|polizza'];
VIVO[4]=function(){
  missioneSu('#risk','neutrale','Trova la funzione di Bernoulli per cui la lotteria vale esattamente il suo valore atteso.',c=>/neutrale al rischio/.test(c.txt));
  /* si lancia davvero l'azione */
  (function(){
    const h=prendi('tira4');if(!h)return;let R=[];const svg=tela(560,210,'Media dei pagamenti dell\'azione al crescere dei lanci, confrontata con i 5 euro dell\'obbligazione'),o=out(),g=n=>()=>{for(let i=0;i<n;i++)R.push(Math.random()<.5?1:9);draw();m(R.length>=300)};const b=[['Lancia l\'azione',1],['Lancia 10 volte',10],['Lancia 100 volte',100]].map(([t,n])=>{const x=btn(t);x.onclick=g(n);return x}),z=btn('Azzera');b[0].classList.add('solid');z.onclick=()=>{R=[];draw()};
    h.append(legend([[TEAL,'media di ciò che ti ha pagato l\'azione'],[PUR,'obbligazione: 5 euro ogni volta','dash'],['#fff','ultimi pagamenti','dot']]),svg,riga(...b,z),o);const m=missione(h,'cento','Arriva ad almeno 300 lanci: dove finisce la media, e quando oscilla di più?');
    function draw(){const n=R.length,X=i=>44+(n<2?0:i/(n-1))*500,Y=v=>170-(v/10)*150;let t=0,d='';const st=Math.max(1,Math.floor(n/400));R.forEach((v,i)=>{t+=v;if(i%st===0||i===n-1)d+=(d?'L':'M')+X(i).toFixed(1)+' '+Y(t/(i+1)).toFixed(1)});let s='<path d="M44 14V170H548" fill="none" stroke="#fff" stroke-width="1.5"/>';[1,5,9].forEach(v=>{s+=tx(36,Y(v)+5,v,{s:13,f:GRAY,a:'end'})});
      s+='<line x1="44" y1="'+Y(5)+'" x2="548" y2="'+Y(5)+'" stroke="'+PUR+'" stroke-width="2.5" stroke-dasharray="7 6"/><path d="'+d+'" fill="none" stroke="'+TEAL+'" stroke-width="3"/>';R.slice(-22).forEach((v,i)=>{s+='<circle cx="'+(56+i*22.5)+'" cy="193" r="9" fill="'+(v>5?GRN:'#3a3a3a')+'"/>'+tx(56+i*22.5,198,v,{s:13,f:v>5?'#000':'#fff'})});svg.innerHTML=s;
      o.innerHTML=n?'Ultimo lancio: '+(R[n-1]>5?bene('9 euro'):male('1 euro'))+'. Dopo '+n+(n===1?' lancio':' lanci')+' la media è '+fmt(t/n)+' euro.'+(n>=50?'<br>'+(n>=300?'I salti grandi sono tutti all\'inizio. ':'')+'La media si avvicina a 5, ma nessun singolo lancio paga mai 5: è questo il rischio.':''):'L\'obbligazione paga sempre 5. L\'azione paga 1 o 9, metà e metà.'}
    draw();
  })();
  /* quanto è curva v */
  (function(){
    const h=prendi('curva4');if(!h)return;let r=.5;const svg=tela(560,290,'Funzione di Bernoulli con curvatura regolabile e certo equivalente della lotteria 1 o 9'),o=out();h.append(legend([[YEL,'funzione v'],[TEAL,'corda fra 1 e 9'],[ORG,'equivalente certo']]),svg,slider('curvatura '+K('\\rho'),-1,4,.1,r,v=>{r=v;draw();m(Math.abs(r-1)<1e-9)}),o);const m=missione(h,'tre','Trova la curvatura per cui l\'azione «1 o 9» vale esattamente 3 euro sicuri, come per Alice.');
    function draw(){const u=z=>Math.abs(r-1)<1e-9?Math.log(z):(Math.pow(z,1-r)-1)/(1-r),a=u(1),b=u(9),n=z=>(u(z)-a)/(b-a),c=Math.abs(r-1)<1e-9?3:Math.pow((1+Math.pow(9,1-r))/2,1/(1-r)),X=z=>50+(z-1)/8.6*480,Y=v=>240-v*205;let d='';for(let z=1;z<=9.5;z+=.05)d+=(d?'L':'M')+X(z).toFixed(1)+' '+Y(Math.min(1.09,n(z))).toFixed(1);
      let s='<defs>'+arrowDef('vcA',ORG)+'</defs><path d="M50 18V240H545" fill="none" stroke="#fff" stroke-width="1.5"/><path d="'+d+'" fill="none" stroke="'+YEL+'" stroke-width="3.5"/><line x1="'+X(1)+'" y1="'+Y(0)+'" x2="'+X(9)+'" y2="'+Y(1)+'" stroke="'+TEAL+'" stroke-width="2.4"/><circle cx="'+X(5)+'" cy="'+Y(.5)+'" r="7" fill="'+TEAL+'"/><line x1="'+X(5)+'" y1="'+Y(.5)+'" x2="'+X(5)+'" y2="240" stroke="#fff" stroke-dasharray="3 5"/>';
      if(Math.abs(c-5)>.12)s+='<line x1="'+X(5)+'" y1="'+Y(.5)+'" x2="'+(X(c)+(c<5?8:-8))+'" y2="'+Y(.5)+'" stroke="'+ORG+'" stroke-width="3" marker-end="url(#vcA)"/>';s+='<line x1="'+X(c)+'" y1="'+Y(.5)+'" x2="'+X(c)+'" y2="240" stroke="'+ORG+'" stroke-width="3"/><circle cx="'+X(c)+'" cy="240" r="6" fill="'+ORG+'"/>';
      [1,3,5,7,9].forEach(z=>{s+=tx(X(z),260,z,{s:13,f:GRAY})});svg.innerHTML=s+tx(545,280,'euro',{s:13,f:GRAY,a:'end'})+tx(X(c),280,'c = '+fmt(c),{s:15,f:ORG,w:600});
      const nm=Math.abs(r)<1e-9?', cioè '+K('\\vv(z)=z'):Math.abs(r-.5)<1e-9?', cioè '+K('\\vv(z)=\\sqrt z'):Math.abs(r-1)<1e-9?', cioè '+K('\\vv(z)=\\ln z'):Math.abs(r+1)<1e-9?', cioè '+K('\\vv(z)=z^2'):'';o.innerHTML=K('r_A(z)=\\dfrac{'+tn(r)+'}{z}')+nm+'. Equivalente certo '+K('\\ceq='+tn(c))+' euro.<br>'+(r>.01?'Più la curva si piega, meno vale il rischio: '+'gli bastano '+fmt(c)+' euro sicuri, e rinuncia a '+fmt(5-c)+' euro di media per stare tranquillo.':r<-.01?'La curva si piega al contrario: il rischio gli piace, e vuole più di 5 euro per rinunciarci.':'Nessuna curvatura: conta solo la media.')}
    draw();
  })();
  /* chi accetta l'offerta */
  (function(){
    const h=prendi('ap4');if(!h)return;let p=.5,s0=5.5;const PS=[['Alice','ln z',q=>Math.exp((1-q)*0+q*Math.log(9)),3],['Dino','√z',q=>Math.pow(1-q+3*q,2),4],['Carlo','z',q=>1-q+9*q,5],['Bianca','z²',q=>Math.sqrt(1-q+81*q),6.4]],svg=tela(560,206,'Equivalenti certi di quattro persone sulla linea del denaro e somma offerta'),o=out();
    h.append(legend([[ORG,'equivalente certo di ciascuno','dot'],[GRN,'accetta l\'offerta','box'],[RED,'si tiene l\'azione','box'],['#fff','somma sicura che offri']]),svg,slider('offri, in euro sicuri',1,9,.1,s0,v=>{s0=v;draw();ch()}),slider('probabilità dei 9 euro',0,1,.05,p,v=>{p=v;draw();ch()}),o);const m=missione(h,'offerta','Con l\'azione alla pari, fai un\'offerta che accettano solo le due persone avverse al rischio.');const ch=()=>m(Math.abs(p-.5)<1e-9&&PS.filter(a=>s0>=a[2](p)).length===2);
    function draw(){const X=z=>118+z*42,E=1-p+9*p,yb=176;let s='<line x1="'+X(0)+'" y1="'+yb+'" x2="'+X(10)+'" y2="'+yb+'" stroke="#fff" stroke-width="1.5"/>';for(let z=0;z<=10;z++)s+='<line x1="'+X(z)+'" y1="'+(yb-4)+'" x2="'+X(z)+'" y2="'+(yb+4)+'" stroke="#fff"/>'+tx(X(z),yb+22,z,{s:13,f:GRAY});s+='<line x1="'+X(E)+'" y1="18" x2="'+X(E)+'" y2="'+yb+'" stroke="'+TEAL+'" stroke-width="2" stroke-dasharray="4 5"/>'+tx(X(E),12,'valore atteso '+fmt(E),{s:13,f:TEAL});
      let N=[];PS.forEach((a,i)=>{const c=a[2](p),si=s0>=c-1e-9,y=42+i*34;if(si)N.push(a[0]);s+='<line x1="'+X(0)+'" y1="'+y+'" x2="'+X(10)+'" y2="'+y+'" stroke="#2c2c2c"/><line x1="'+X(Math.min(c,s0))+'" y1="'+y+'" x2="'+X(Math.max(c,s0))+'" y2="'+y+'" stroke="'+(si?GRN:RED)+'" stroke-width="7" stroke-opacity=".55"/>'+tx(100,y+5,a[0]+', '+a[1],{s:14,a:'end',f:si?GRN:RED})});s+='<line x1="'+X(s0)+'" y1="22" x2="'+X(s0)+'" y2="'+yb+'" stroke="#fff" stroke-width="3"/>';PS.forEach((a,i)=>{s+='<circle cx="'+X(a[2](p))+'" cy="'+(42+i*34)+'" r="8" fill="'+ORG+'" stroke="#000" stroke-width="2"/>'});svg.innerHTML=s;
      o.innerHTML='Offri '+fmt(s0)+(s0===1?' euro sicuro':' euro sicuri')+' al posto dell\'azione. '+(N.length===4?'Accettano tutti.':N.length?'Accetta'+(N.length>1?'no ':' ')+N.join(N.length===2?' e ':', ')+'.':'Non accetta nessuno.')+'<br>Ognuno accetta quando l\'offerta è almeno pari al suo equivalente certo.'}
    draw();
  })();
  /* costruisci una lotteria che domina */
  (function(){
    const h=prendi('dom4');if(!h)return;let p=[.3,.2,.5];const q=[.1,.6,.3],Z=['1','10','100'],svg=tela(560,250,'Funzioni di ripartizione delle due lotterie sui premi 1, 10 e 100'),o=out(),sp=(da,a)=>()=>{const d=Math.min(.1,p[da]);p[da]=Math.round((p[da]-d)*10)/10;p[a]=Math.round((p[a]+d)*10)/10;draw(1)};
    const b=[['da 1 a 10',0,1],['da 10 a 100',1,2],['da 100 a 10',2,1],['da 10 a 1',1,0]].map(([t,x,y])=>{const k=btn(t);k.onclick=sp(x,y);return k});h.append(legend([[TEAL,'F, la tua lotteria p'],[PUR,'G, la lotteria q'],[RED,'qui F supera G','box']]),svg,group('Sposta 0,1 di probabilità in '+'<i>p</i>',b),o);const m=missione(h,'domina','Sposta la probabilità finché la tua lotteria domina \\(\\Lq\\), con meno di 0,5 sul premio da 100.');
    function draw(u){const X=[70,230,390,540],Y=v=>200-v*170,cum=a=>[a[0],a[0]+a[1],1],F=cum(p),G=cum(q);let s='<path d="M70 20V200H545" fill="none" stroke="#fff" stroke-width="1.5"/>'+[0,.5,1].map(v=>tx(60,Y(v)+5,fmt(v),{s:13,f:GRAY,a:'end'})).join('');[0,1].forEach(i=>{if(F[i]>G[i]+1e-9)s+='<rect x="'+X[i]+'" y="'+Y(F[i])+'" width="'+(X[i+1]-X[i])+'" height="'+(Y(G[i])-Y(F[i]))+'" fill="'+RED+'" fill-opacity=".4"/>'});
      const sc=(C,c,d)=>{let t='M70 '+(Y(0)+d);C.forEach((v,i)=>{t+='L'+X[i]+' '+(Y(v)+d)+'L'+X[i+1]+' '+(Y(v)+d)});return '<path d="'+t+'" fill="none" stroke="'+c+'" stroke-width="4"/>'};s+=sc(G,PUR,2)+sc(F,TEAL,-2);Z.forEach((z,i)=>{s+=tx(X[i]+(i?0:4),220,z+' $',{s:13,f:GRAY})});svg.innerHTML=s+tx(305,243,'premio',{s:13,f:GRAY})+tx(18,115,'probabilità di quel premio o meno',{s:13,f:GRAY,x:' transform="rotate(-90 18 115)"'});
      const d=F.every((v,i)=>v<=G[i]+1e-9),ug=d&&F.every((v,i)=>Math.abs(v-G[i])<1e-9),r=G.every((v,i)=>v<=F[i]+1e-9);o.innerHTML=K('\\Lp=('+p.map(tn).join(';\\,')+')')+' contro '+K('\\Lq=(0{,}1;\\,0{,}6;\\,0{,}3)')+'.<br>'+(ug?'Sono la stessa lotteria.':d?bene('p domina q')+': chiunque preferisca più denaro a meno sceglie \\(\\Lp\\).':r?male('È q a dominare p')+'.':'Le curve si incrociano: nessuna domina, e la scelta dipende da chi sceglie.');renderMath(o);if(u)m(d&&!ug&&p[2]<.5)}
    draw();
  })();
};

/* ================= Lezione 9 ================= */
STELLE[9]=['giungla','ordini','scambi','proposta','ventiquattro','sfida|micro|caverne'];
VIVO[9]=function(){
  const P={1:'BCDA',2:'BDAC',3:'ABCD',4:'BCAD'},I=[1,2,3,4],rk=(i,h)=>P[i].indexOf(h),nome=a=>'('+a.split('').join(',\\,')+')';
  const dom=(b,a)=>b!==a&&I.every(i=>rk(i,b[i-1])<=rk(i,a[i-1]));
  const perm=s=>s.length<2?[s]:s.split('').flatMap((c,k)=>perm(s.slice(0,k)+s.slice(k+1)).map(r=>c+r));
  /* il gioco della giungla: chi legge fa il moderatore */
  (function(){
    const h=prendi('junPlay');if(!h)return;const W=540,H=262,CX=k=>75+k*130,CASE='ABCD';let al,mosse,part,fine;const viste=new Set();
    const svg=tela(W,H,'Quattro caverne con i giocatori che le occupano e, sotto, chi è rimasto fuori'),o=out();
    const st=[['D, A, C, B','DACB'],['A, B, D, C','ABDC'],['a caso','']].map(([t,a])=>{const b=btn(t);b.onclick=()=>via(a);return b});
    const mv=I.map(i=>{const b=btn('');b.onclick=()=>muovi(i);return b});
    h.append(group('Da dove si parte? (caverne di 1, 2, 3, 4)',st),svg,group('Chi muove adesso? Sotto ogni numero c\'è la sua classifica',mv),o);
    const m=missione(h,'giungla','Fai arrivare il gioco all\'equilibrio partendo da due allocazioni diverse. Finisce sempre nello stesso punto?');
    /* un solo gettone per giocatore: si sposta, non si ridisegna */
    let s='';CASE.split('').forEach((c,k)=>{s+='<path d="M'+(CX(k)-50)+' 138V78a50 50 0 0 1 100 0V138Z" fill="#141414" stroke="#6b6b6b" stroke-width="2"/>'+tx(CX(k),20,c,{s:20,i:1,serif:1,f:'#fff'})});
    s+='<line x1="14" y1="138" x2="'+(W-14)+'" y2="138" stroke="#6b6b6b" stroke-width="2"/>'+tx(14,166,'fuori',{s:13,f:GRAY,a:'start'})+tx(W-14,252,'più piccolo il cerchio, più debole il giocatore',{s:13,f:GRAY,a:'end'});
    I.forEach(i=>{const r=31-i*3.4;s+='<g class="va" data-g="'+i+'"><circle r="'+r+'" fill="#DC75CD" stroke="#000" stroke-width="2"/>'+tx(0,7,i,{s:20,w:600,f:'#000'})+'</g>'});
    svg.innerHTML=s;const G=I.map(i=>svg.querySelector('[data-g="'+i+'"]'));
    const chi=c=>I.find(i=>al[i]===c),libera=(i,c)=>{const k=chi(c);return !k||k>i};
    const meglio=i=>P[i].split('').find(c=>libera(i,c)&&(!al[i]||rk(i,c)<rk(i,al[i])));
    function draw(){let f=0;I.forEach((i,k)=>{const c=al[i];G[k].style.transform=c?'translate('+CX(CASE.indexOf(c))+'px,96px)':'translate('+(110+80*f++)+'px,196px)';G[k].querySelector('circle').setAttribute('fill',c?'#DC75CD':'#FC6255');
      mv[k].innerHTML='<b>'+i+'</b><br><span style="letter-spacing:.18em;font-size:.88em">'+P[i].split('').map(x=>x===c?'<u style="text-underline-offset:.2em"><b>'+x+'</b></u>':'<span style="opacity:.62">'+x+'</span>').join('')+'</span>'})}
    function via(a){if(!a){const L=perm('ABCD').filter(x=>x!=='BDAC');a=L[Math.floor(Math.random()*L.length)]}part=a;al={};I.forEach(i=>al[i]=a[i-1]);mosse=0;fine=false;st.forEach((b,k)=>press(b,k===(a==='DACB'?0:a==='ABDC'?1:2)));draw();o.innerHTML='Partenza '+K(nome(a))+'. Scegli chi muove: prende la caverna migliore fra quelle vuote o di uno più debole.'}
    function muovi(i){const c=meglio(i);
      if(!c){o.innerHTML='Il giocatore '+i+' passa: '+(al[i]===P[i][0]?'ha già la sua preferita.':'le caverne che preferisce sono di qualcuno più forte.');return}
      const k=chi(c);if(k)al[k]=null;al[i]=c;mosse++;draw();
      let t='Il giocatore '+i+' prende '+K(c)+(k?', e il '+k+' resta fuori.':', che era vuota.');
      if(I.every(j=>!meglio(j))){viste.add(part);t+='<br>'+bene('Equilibrio')+' in '+mosse+(mosse===1?' mossa':' mosse')+': '+K(nome(I.map(j=>al[j]).join('')))+'. Nessuno può più migliorare.'+(viste.size<2?' Ora riparti da un\'altra allocazione.':' Partenza diversa, stesso finale.')}
      o.innerHTML=t;m(viste.size>1)}
    via('DACB');
  })();
  /* dittatura seriale: l'ordine lo sceglie chi legge */
  (function(){
    const h=prendi('junSerial');if(!h)return;let ord=[],viste=new Map();const W=542,H=296,svg=tela(W,H,'Dittatura seriale nell\'ordine scelto: ogni colonna è la classifica di un individuo, con le case già prese barrate','36rem'),o=out();
    const bs=I.map(i=>{const b=btn('individuo '+i);b.onclick=()=>{if(ord.length<4&&!ord.includes(i)){ord.push(i);draw()}};return b}),re=btn('Ricomincia');re.onclick=()=>{ord=[];draw()};
    const fo=btn('In ordine di forza');fo.onclick=()=>{ord=[1,2,3,4];draw()};
    h.append(group('Chi sceglie per primo? Poi il secondo, il terzo, il quarto',bs),riga(fo,re),legend([[PINK,'la casa che prende','box'],[RED,'già presa da chi ha scelto prima']]),svg,o);
    const m=missione(h,'ordini','Cambiando l\'ordine escono risultati diversi, ma non tutti e 24. Trovane 4 diversi.');
    function draw(){const cw=128,ch=44,x0=30,y0=70,presi=[];let s='<defs>'+arrowDef('vsA','#fff')+'</defs>';const ris={};
      for(let c=0;c<4;c++){const cx=x0+c*cw+44,i=ord[c];s+=tx(cx,20,(c+1)+'° a scegliere',{s:13,f:GRAY})+'<circle cx="'+cx+'" cy="46" r="14" fill="none" stroke="'+(i?'#fff':'#444')+'" stroke-width="1.5"/>'+tx(cx,51,i||'?',{s:16,f:i?'#fff':'#777'});
        if(c<3)s+='<line x1="'+(cx+38)+'" y1="46" x2="'+(cx+cw-42)+'" y2="46" stroke="'+(ord[c+1]?'#fff':'#444')+'" stroke-width="1.8"/>';if(!i)continue;
        const pk=P[i].split('').find(x=>!presi.includes(x));P[i].split('').forEach((x,r)=>{const y=y0+r*ch,g=presi.includes(x),me=x===pk;
          s+='<rect x="'+(cx-26)+'" y="'+(y+3)+'" width="52" height="'+(ch-8)+'" rx="4" fill="'+(me?PINK:'none')+'"/>'+tx(cx,y+ch/2+5,x,{s:18,serif:1,i:1,f:me?'#000':g?'#777':'#cfcfcf'})+(g?'<line x1="'+(cx-17)+'" y1="'+(y+ch/2-1)+'" x2="'+(cx+17)+'" y2="'+(y+ch/2-1)+'" stroke="'+RED+'" stroke-width="2.5"/>':'')});
        s+=tx(cx,y0+4*ch+26,i+' prende '+pk,{s:14,f:PINK});presi.push(pk);ris[i]=pk}
      svg.innerHTML=s;bs.forEach((b,k)=>{b.disabled=ord.includes(k+1)||ord.length>3;press(b,ord.includes(k+1))});
      if(ord.length<4){o.innerHTML=ord.length?'Tocca chi sceglie dopo.':'Tocca chi sceglie per primo.';return}
      const a=I.map(i=>ris[i]).join('');if(!viste.has(a))viste.set(a,ord.join(', '));
      o.innerHTML='Risultato: '+K(nome(a))+(a==='BDAC'?', '+bene('l\'equilibrio della giungla')+' se la forza è questa: 1, 2, 3, 4':'')+'.<br>Risultati trovati: '+viste.size+' su 5. '+[...viste.keys()].map(x=>K(nome(x))).join(' ')+'.';m(viste.size>3)}
    ord=[1,2,3,4];draw();
  })();
  /* clan, primo round: si provano gli scambi uno alla volta */
  (function(){
    const h=prendi('clanSwap');if(!h)return;const A='DACB',pr=[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]],fatti=[],rh=40,W=560,H=34+6*rh+6,svg=tela(W,H,'Esito degli scambi provati a partire da D, A, C, B'),o=out();
    const bs=pr.map((p,k)=>{const b=btn(p[0]+' ↔ '+p[1]);b.onclick=()=>{if(!fatti.includes(k))fatti.push(k);draw(k)};return b});
    h.append(group('Quale scambio proponi al clan?',bs),legend([[GRN,'riceve una caverna che preferisce','box'],[RED,'riceve una caverna peggiore','box']]),svg,o);const m=missione(h,'scambi','Prova tutti e sei gli scambi a due. Ce n\'è uno che il clan accetta?');
    function draw(k){let s=tx(60,20,'scambio',{s:13,f:GRAY})+tx(200,20,'il primo',{s:13,f:GRAY})+tx(405,20,'il secondo',{s:13,f:GRAY});let es=[];
      pr.forEach(([i,j],q)=>{const y=34+q*rh,on=fatti.includes(q);s+='<line x1="10" y1="'+y+'" x2="'+(W-10)+'" y2="'+y+'" stroke="#333"/>'+(q===k?'<rect x="10" y="'+(y+3)+'" width="'+(W-20)+'" height="'+(rh-6)+'" rx="6" fill="#16202a"/>':'')+tx(60,y+rh/2+5,i+' ↔ '+j,{s:16,f:on?'#fff':'#555'});
        if(!on){s+=tx(320,y+rh/2+5,'?',{s:16,f:'#444'});return}[[i,j,200],[j,i,405]].forEach(([me,ot,x])=>{const f=A[me-1],t=A[ot-1],g=rk(me,t)<rk(me,f),c=g?GRN:RED;if(q===k)es.push([me,g]);s+=tx(x-12,y+rh/2+5,me+':  '+f+' → '+t,{s:16,f:c})+tx(x+62,y+rh/2+5,g?'ci guadagna':'ci perde',{s:13,f:c,a:'start'})})});
      svg.innerHTML=s;press&&bs.forEach((b,q)=>press(b,q===k));
      if(k===undefined)o.innerHTML='Si parte da '+K(nome(A))+'. Scegli uno scambio: il clan lo accetta solo se nessuno dei due ci perde.';
      else{const no=es.filter(e=>!e[1]).map(e=>e[0]);o.innerHTML=male('Rifiutato')+': '+(no.length>1?'ci perdono entrambi.':'il giocatore '+no[0]+' ci perde.')+(fatti.length===6?' Li hai provati tutti: con i soli scambi a due si resta fermi in '+K(nome(A))+'.':' Scambi provati: '+fatti.length+' su 6.')}m(fatti.length===6)}
    draw();
  })();
  /* clan, secondo round: una proposta qualsiasi, e il voto */
  (function(){
    const h=$('#clanCycle');if(!h)return;const sol=el('div','w');[...h.childNodes].forEach(x=>sol.append(x));sol.hidden=true;const A='DACB',cw=88,ch=46,x0=66,y0=54,W=x0+4*cw+10,H=y0+4*ch+66;let b=A.split('');
    const svg=tela(W,H,'Classifiche dei quattro giocatori: tocca una caverna per assegnarla nella proposta','26rem'),o=out(),re=btn('Torna alla partenza');re.onclick=()=>{b=A.split('');draw()};
    h.append(legend([['#fff','dove sta adesso','ring'],[GRN,'la tua proposta: ci guadagna','box'],[RED,'la tua proposta: ci perde','box'],['#8c8c8c','resta dov\'è','box']]),svg,riga(re),o);
    const m=missione(h,'proposta','Componi una proposta che il clan accetta: nessuno ci perde e almeno uno ci guadagna.');h.append(sol);
    tocca(svg,t=>{const [i,c]=t.split('');const k=b.indexOf(c),v=b[i-1];b[i-1]=c;if(k>=0&&k!==i-1)b[k]=v;draw()});
    function draw(){let s=tx(16,y0+2*ch,'scelta',{s:13,f:GRAY,x:' transform="rotate(-90 16 '+(y0+2*ch)+')"'}),vot=[];['1ª','2ª','3ª','4ª'].forEach((t,r)=>{s+=tx(x0-12,y0+r*ch+27,t,{a:'end',s:13,f:GRAY})});
      I.forEach((i,c)=>{const cx=x0+c*cw+cw/2-4,d=rk(i,A[i-1])-rk(i,b[i-1]);vot.push(d);s+='<circle cx="'+cx+'" cy="28" r="15" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx(cx,33,i,{s:16});
        P[i].split('').forEach((x,r)=>{const y=y0+r*ch,me=b[i-1]===x,ora=A[i-1]===x,f=me?(d>0?GRN:d<0?RED:'#8c8c8c'):'#101010';s+='<g class="tocca" data-t="'+i+x+'"><rect x="'+(x0+c*cw)+'" y="'+(y+2)+'" width="'+(cw-10)+'" height="'+(ch-7)+'" rx="6" fill="'+f+'" stroke="'+(ora?'#fff':'#2c2c2c')+'" stroke-width="'+(ora?2.2:1.2)+'"/>'+tx(cx,y+27,x,{s:18,i:1,serif:1,f:me?'#000':'#cfcfcf'})+'</g>'});
        s+=tx(cx,y0+4*ch+24,d>0?'sì':d<0?'no':'resta',{s:14,w:600,f:d>0?GRN:d<0?RED:'#8c8c8c'})});
      s+=tx(x0-12,y0+4*ch+24,'voto',{s:13,f:GRAY,a:'end'});svg.innerHTML=s;const n=vot.filter(d=>d<0).length,g=vot.filter(d=>d>0).length,a=b.join('');
      if(a===A)o.innerHTML='Tocca una caverna nella colonna di un giocatore per dargliela: chi la occupava prende la sua.';
      else if(n)o.innerHTML='Proposta '+K(nome(a))+': '+male('bocciata')+', '+(n===1?'uno ci perde.':n+' ci perdono.');
      else{o.innerHTML='Proposta '+K(nome(a))+': '+bene('accettata')+'! Tre ci guadagnano e nessuno ci perde. È una rotazione: ecco chi va da chi.';sol.hidden=false}m(!n&&g>0)}
    draw();
  })();
  /* le 24 allocazioni: chi domina chi */
  (function(){
    const h=prendi('tutte24');if(!h)return;const A=perm('ABCD'),cw=88,rh=62,W=6*cw+12,H=4*rh+8,svg=tela(W,H,'Le 24 allocazioni possibili: tocca una per vedere quali la dominano','36rem'),o=out();let q='DACB',oro=false;const tr=new Set(),st=A.filter(a=>!A.some(b=>dom(b,a)));
    const bo=btn('Accendi le Pareto stabili');bo.onclick=()=>{oro=!oro;press(bo,oro);draw()};press(bo,false);
    h.append(legend([['#fff','allocazione toccata','ring'],[GRN,'la dominano','box'],[PUR,'sono dominate da lei','box'],[YEL,'Pareto stabile','ring']]),svg,riga(bo),o);const m=missione(h,'ventiquattro','Trova le 5 allocazioni che nessun\'altra domina, senza accenderle col pulsante.');
    tocca(svg,t=>{q=t;if(!oro&&st.includes(t))tr.add(t);draw()});
    function draw(){let s='';const su=A.filter(b=>dom(b,q)),giu=A.filter(b=>dom(q,b));A.forEach((a,k)=>{const x=6+(k%6)*cw,y=4+Math.floor(k/6)*rh,v=su.includes(a),g=giu.includes(a),p=(oro||tr.has(a))&&st.includes(a);
        s+='<g class="tocca" data-t="'+a+'"><rect x="'+(x+4)+'" y="'+(y+4)+'" width="'+(cw-8)+'" height="'+(rh-10)+'" rx="9" fill="'+(v?GRN:g?PUR:'#141414')+'" stroke="'+(a===q?'#fff':p?YEL:'#333')+'" stroke-width="'+(a===q?3.5:p?3:1.2)+'"/>'+tx(x+cw/2,y+rh/2+(p&&a===q?1:5),a.split('').join(' '),{s:16,i:1,serif:1,f:v||g?'#000':'#e6e6e6'})+(p&&a===q?'<circle cx="'+(x+cw/2)+'" cy="'+(y+rh-15)+'" r="4" fill="'+YEL+'"/>':'')+'</g>'});svg.innerHTML=s;
      o.innerHTML=K(nome(q))+': '+(su.length?'la '+(su.length===1?'domina 1 allocazione':'dominano '+su.length+' allocazioni')+'.':bene('nessuna la domina')+', è Pareto stabile'+(q==='BDAC'?', ed è l\'equilibrio della giungla':q==='CDAB'?', ed è l\'esito del clan':'')+'.')+' Ne domina '+giu.length+'.<br>'+(tr.size<5?'Stabili trovate: '+tr.size+' su 5.':'Trovate tutte e 5: sono le stesse che dà la dittatura seriale cambiando l\'ordine.');m(tr.size===5)}
    draw();
  })();
};

/* ================= Lezione 10 ================= */
STELLE[10]=['scatola','rara','lente','esterna','sfida|micro|banditore'];
VIVO[10]=function(){
  const X0=46,Y0=30,LL=300,X=v=>X0+v/6*LL,Y=v=>Y0+LL-v/6*LL,f=v=>v.toFixed(1);
  const curva=(g,lo,hi)=>{let d='';for(let i=0;i<=90;i++){const x=lo+(hi-lo)*i/90,y=g(x);if(!(y>=0&&y<=6))continue;d+=(d?'L':'M')+f(X(x))+' '+f(Y(y))}return d};
  const cornice='<rect x="'+X0+'" y="'+Y0+'" width="'+LL+'" height="'+LL+'" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx(X0-4,Y0+LL+18,'Ann',{s:14,f:YEL,a:'end'})+tx(X0+LL+4,Y0-8,'Bob',{s:14,f:PUR,a:'start'})+tx(X0+LL/2,Y0+LL+20,'mele di Ann →',{s:13,f:GRAY})+tx(X0+LL/2,Y0-10,'← mele di Bob',{s:13,f:GRAY})+tx(X0-12,Y0+LL/2,'banane di Ann →',{s:13,f:GRAY,x:' transform="rotate(-90 '+(X0-12)+' '+(Y0+LL/2)+')"'});
  const cA=(x,y)=>{const k=x*x*y;return curva(t=>k/(t*t),.2,6)},cB=(x,y)=>{const a=6-x,b=6-y,k=a*b*b;return curva(t=>6-Math.sqrt(k/(6-t)),0,5.95)};
  /* scatola di Edgeworth con il prezzo che si muove */
  (function(){
    const h=prendi('edge10');if(!h)return;let r=2;const svg=tela(400,360,'Scatola di Edgeworth: la retta di bilancio ruota attorno alla dotazione e le due scelte si spostano','26rem'),o=out();
    const s=slider('banane per una mela, '+K('r'),.4,4,.05,r,v=>{r=v;draw();m(Math.abs(r-1)<1e-9)});
    h.append(legend([[GRN,'retta di bilancio'],['#fff','dotazione','dot'],[YEL,'curva di Ann'],[PUR,'curva di Bob'],[PINK,'scelta di Ann','dot'],[TEAL,'scelta di Bob','dot']]),svg,s,o);const m=missione(h,'scatola','Muovi il prezzo finché Ann e Bob scelgono lo stesso punto della scatola.');
    function draw(){const A=[4,2*r],B=[6-2/r,2],fuori=A[1]>6||B[0]<0;const x0=Math.max(0,6-6/r);
      svg.innerHTML=cornice+'<line x1="'+f(X(x0))+'" y1="'+f(Y(6*r-r*x0))+'" x2="'+X(6)+'" y2="'+Y(0)+'" stroke="'+GRN+'" stroke-width="3"/>'+(A[1]<=6?'<path d="'+cA(A[0],A[1])+'" fill="none" stroke="'+YEL+'" stroke-width="2.2"/>':'')+(B[0]>=0?'<path d="'+cB(B[0],B[1])+'" fill="none" stroke="'+PUR+'" stroke-width="2.2"/>':'')+
        '<circle cx="'+X(6)+'" cy="'+Y(0)+'" r="7" fill="#fff" stroke="#000" stroke-width="2"/>'+(B[0]>=0?'<circle cx="'+f(X(B[0]))+'" cy="'+f(Y(2))+'" r="10" fill="'+TEAL+'" stroke="#000" stroke-width="2"/>':'')+(A[1]<=6?'<circle cx="'+X(4)+'" cy="'+f(Y(A[1]))+'" r="7" fill="'+PINK+'" stroke="#000" stroke-width="2"/>':'');
      const me=4+2/r,ba=2*r+4,uno=Math.abs(r-1)<1e-9;o.innerHTML='Ann chiede '+K('(4;\\,'+tn(2*r)+')')+', Bob '+K('('+tn(2/r)+';\\,4)')+'. In tutto '+fmt(me)+' mele e '+fmt(ba)+' banane, e ce ne sono 6 e 6.<br>'+(uno?bene('Le richieste combaciano')+': è l\'equilibrio, una mela per una banana.':me<6?male('Avanzano mele, mancano banane')+': la mela è troppo cara.':male('Mancano mele, avanzano banane')+': la mela costa troppo poco.')+(fuori?' Una delle due richieste esce dalla scatola.':'')}
    draw();
  })();
  /* rarità e prezzo: la formula dell'esercizio, p1 = banane/mele */
  (function(){
    const h=prendi('scarse10');if(!h)return;let a=6,b=6;const svg=tela(560,190,'Mele e banane disponibili e prezzo di equilibrio di una mela'),o=out();
    h.append(svg,slider('mele di Ann',1,10,1,a,v=>{a=v;draw()}),slider('banane di Bob',1,100,1,b,v=>{b=v;draw()}),o);const m=missione(h,'rara','Fai valere una mela esattamente 20 banane.');
    function draw(){const p=b/a;let s='';for(let k=0;k<a;k++)s+='<circle cx="'+(24+k*26)+'" cy="34" r="10" fill="'+RED+'"/><path d="M'+(24+k*26)+' 24q2 -8 8 -8" stroke="'+GRN+'" stroke-width="2.4" fill="none"/>';
      for(let k=0;k<b;k++)s+='<rect x="'+(14+(k%25)*21.5)+'" y="'+(62+Math.floor(k/25)*18)+'" width="17" height="9" rx="4.5" fill="'+YEL+'"/>';svg.innerHTML=s+barra(150,'prezzo della mela',p,0,100,ORG,560,fmt(p));
      o.innerHTML='Con '+K('\\pd=1')+': '+K('\\tfrac23\\cdot '+a+'+\\dfrac{'+b+'}{3\\pu}='+a)+', quindi '+K('\\pu='+b+'/'+a+'='+tn(p))+'. '+(a===1&&b===100?'È l\'esercizio delle slide.':a===6&&b===6?'È il gioco di Ann e Bob.':p>1?'Le mele sono più rare, e valgono di più.':p<1?'Le banane sono più rare: una mela vale meno di una banana.':''); m(Math.abs(p-20)<1e-9)}
    draw();
  })();
  /* domanda in eccesso: un punto che corre sulla curva */
  (function(){
    const h=$('#z10');if(!h)return;const sv=h.querySelector('svg');if(!sv)return;let r=3;const X=v=>60+(v-.25)/3.75*470,Y=v=>20+(6-v)/9*230,g=document.createElementNS(NSV,'g');sv.append(g);const o=out();
    h.append(slider('prezzo della mela, '+K('r'),.25,4,.05,r,v=>{r=v;draw()}),o);
    function draw(){const z=2/r-2,c=Math.abs(z)<1e-9?ORG:z>0?RED:BLUE;g.innerHTML='<line x1="'+X(r)+'" y1="'+Y(0)+'" x2="'+X(r)+'" y2="'+Y(z)+'" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/><circle cx="'+X(r)+'" cy="'+Y(z)+'" r="8" fill="'+c+'" stroke="#000" stroke-width="2"/>';
      o.innerHTML=K('\\zd('+tn(r)+')=2/'+tn(r)+'-2='+tn(z))+'. '+(Math.abs(z)<1e-9?bene('Il mercato delle mele torna')+'.':z>0?'Si chiedono '+fmt(z)+' mele di troppo: il prezzo deve salire.':'Avanzano '+fmt(-z)+' mele: il prezzo deve scendere.')}
    draw();
  })();
  /* la lente degli scambi che migliorano entrambi */
  (function(){
    const h=prendi('lente10');if(!h)return;let q=[5,1.2];const svg=tela(400,360,'Scatola di Edgeworth: trascina il punto e guarda se resta una zona che entrambi preferiscono','26rem'),o=out();svg.style.touchAction='none';svg.style.cursor='grab';
    h.append(legend([['#fff','come si dividono i beni','dot'],[YEL,'curva di Ann'],[PUR,'curva di Bob'],[GRN,'meglio per entrambi','box'],[ORG,'equilibrio del mercato','dot']]),svg,o);const m=missione(h,'lente','Trascina il punto bianco dove la zona verde sparisce, ma non sull\'equilibrio: di divisioni Pareto stabili ce ne sono molte.');
    const uA=(x,y)=>x*x*y,uB=(x,y)=>(6-x)*(6-y)*(6-y);
    function draw(){const [x,y]=q,a=uA(x,y),b=uB(x,y);let d='';const su=[],giu=[];for(let i=0;i<=160;i++){const t=.03+5.94*i/160,l=a/(t*t),hh=6-Math.sqrt(b/(6-t));if(hh>l+1e-6&&l<=6&&hh>=0){su.push([t,Math.min(6,hh)]);giu.push([t,Math.max(0,l)])}}
      if(su.length>1)d='M'+su.map(p=>f(X(p[0]))+' '+f(Y(p[1]))).join('L')+'L'+giu.reverse().map(p=>f(X(p[0]))+' '+f(Y(p[1]))).join('L')+'Z';
      const mA=2*y/x,mB=(6-y)/(2*(6-x)),st=Math.abs(Math.log(mA/mB))<.07,eq=Math.hypot(x-4,y-2)<.35,pr=Math.hypot(x-4,y-2)<.01;
      svg.innerHTML='<rect x="0" y="0" width="400" height="360" fill="#000"/>'+cornice+(d&&!st?'<path d="'+d+'" fill="'+GRN+'" fill-opacity=".45"/>':'')+'<path d="'+cA(x,y)+'" fill="none" stroke="'+YEL+'" stroke-width="2.4"/><path d="'+cB(x,y)+'" fill="none" stroke="'+PUR+'" stroke-width="2.4"/><circle cx="'+X(4)+'" cy="'+Y(2)+'" r="5" fill="'+ORG+'"/><circle cx="'+f(X(x))+'" cy="'+f(Y(y))+'" r="10" fill="#fff" stroke="#000" stroke-width="2"/>';
      o.innerHTML='Ann ha '+K('('+tn(x)+';\\,'+tn(y)+')')+', Bob '+K('('+tn(6-x)+';\\,'+tn(6-y)+')')+'.<br>'+(st?bene('Nessuno scambio migliora entrambi')+': le due curve si toccano senza incrociarsi. '+(pr?'È proprio l\'equilibrio.':eq?'Sei vicinissimo all\'equilibrio.':'È Pareto stabile, anche se non è l\'equilibrio'+(x<2.4?', e Ann ha molto poco.':x>4.8?', e Bob ha molto poco.':'.')):'Nella zona verde stanno meglio tutti e due: qui '+(mA>mB?'Ann dovrebbe prendere mele e dare banane.':'Ann dovrebbe dare mele e prendere banane.'));return st&&!eq}
    drag(svg,e=>{const p=svgPoint(svg,e,400,360);q=[clamp(Math.round((p[0]-X0)/LL*6*20)/20,.3,5.7),clamp(Math.round((Y0+LL-p[1])/LL*6*20)/20,.3,5.7)];m(draw())});draw();
  })();
  /* esternalità: due cursori e due utilità */
  (function(){
    const h=prendi('ester10');if(!h)return;let s1=0,t=0;const svg=tela(560,150,'Utilità dei due individui confrontate con l\'equilibrio senza scambi'),o=out();
    h.append(svg,slider('bene 1 che il primo cede',0,1,.05,0,v=>{s1=v;draw()}),slider('bene 2 che il secondo cede',0,1,.05,0,v=>{t=v;draw()}),o);const m=missione(h,'esterna','I prezzi (1, 1) senza scambi sono un equilibrio. Trova una divisione che fa stare meglio entrambi.');
    function draw(){const a=(1-s1)+t-2*(1-t),b=2*s1+3*(1-t),da=a+1,db=b-3,G=d=>d>1e-9?GRN:d<-1e-9?RED:'#8c8c8c';svg.innerHTML=tx(150,20,'quanto cambia rispetto all\'equilibrio',{s:13,f:GRAY,a:'start'})+barra(38,'primo individuo',da,-3,3,G(da),560,(da>0?'+':'')+fmt(da))+barra(82,'secondo individuo',db,-3,3,G(db),560,(db>0?'+':'')+fmt(db));
      const ok=da>1e-9&&db>1e-9;o.innerHTML='Utilità '+K(tn(a))+' e '+K(tn(b))+'; in equilibrio erano '+K('-1')+' e '+K('3')+'.<br>'+(ok?bene('Stanno meglio tutti e due')+': l\'equilibrio non era Pareto stabile.':!s1&&!t?'Muovi i cursori: ogni unità di bene 2 che il secondo non consuma toglie un danno al primo.':da<=1e-9&&db<=1e-9?'Così nessuno dei due ci guadagna.':'Così ci guadagna solo '+(da>1e-9?'il primo.':'il secondo.'));m(ok)}
    draw();
  })();
};

/* ================= Lezione 11 ================= */
STELLE[11]=['piani','busta','stessonodo','contributi','chegioco','sfida|micro|matrice'];
VIVO[11]=function(){
  /* rami da toccare sopra un albero disegnato da gameTree: T[id del nodo d'arrivo]={da,lab} */
  const ramo=(N,u,v,on,vivo,c)=>'<line x1="'+N[u].x+'" y1="'+N[u].y+'" x2="'+N[v].x+'" y2="'+N[v].y+'" stroke="'+(vivo?c:on?c:'transparent')+'" stroke-width="'+(vivo?7:3)+'" stroke-linecap="round"'+(on&&!vivo?' stroke-dasharray="3 7"':'')+'/>';
  const presa=(N,u,v)=>'<line class="tocca" data-t="'+v+'" x1="'+N[u].x+'" y1="'+N[u].y+'" x2="'+N[v].x+'" y2="'+N[v].y+'" stroke="#000" stroke-opacity="0" stroke-width="30" pointer-events="stroke"/>';
  /* il piano completo dell'impresa 2, e la matrice che si riempie */
  (function(){
    const h=prendi('piani11');if(!h)return;const nodes=[{id:'r',x:150,y:34,p:'1'},{id:'a',x:75,y:112,p:'2',lx:-14,ly:-4},{id:'b',x:225,y:112,p:'2',lx:14,ly:-4},{id:'aa',x:38,y:188,pay:[1,1]},{id:'ab',x:112,y:188,pay:[0,2]},{id:'ba',x:188,y:188,pay:[2,0]},{id:'bb',x:262,y:188,pay:[.5,.5]}],
      edges=[['r','a','H',-9],['r','b','L',9],['a','aa','H',-9],['a','ab','L',9],['b','ba','H′',-9],['b','bb','L′',9]],N={};nodes.forEach(n=>N[n.id]=n);const base=gameTree({nodes,edges});
    let s1='a',sH='aa',sL='bb';const visti=new Set(),R1=['a','b'],C2=[['aa','ba'],['aa','bb'],['ab','ba'],['ab','bb']],CN=['HH′','HL′','LH′','LL′'],PAY={aa:[1,1],ab:[0,2],ba:[2,0],bb:[.5,.5]};
    const al=tela(300,222,'Albero del gioco dei prezzi: tocca un ramo per cambiare il piano di chi sceglie lì','24rem'),mt=tela(312,122,'Forma normale che si riempie con i profili provati','26rem'),o=out();
    h.append(legend([[P1C,'scelta dell\'impresa 1'],[P2C,'piano dell\'impresa 2'],['#8c8c8c','parte del piano che non viene giocata','dash']]),al,mt,o);const m=missione(h,'piani','Tocca i rami e prova tutti i profili: riempi le 8 caselle della tabella.');
    tocca(al,t=>{if(t==='a'||t==='b')s1=t;else if(t[0]==='a')sH=t;else sL=t;draw()});
    function draw(){const fin=s1==='a'?sH:sL;al.innerHTML=ramo(N,'r',s1,1,1,P1C)+ramo(N,'a',sH,1,s1==='a',P2C)+ramo(N,'b',sL,1,s1==='b',P2C)+base+'<rect x="'+(N[fin].x-30)+'" y="'+(N[fin].y+3)+'" width="60" height="24" rx="6" fill="none" stroke="'+YEL+'" stroke-width="2"/>'+edges.map(e=>presa(N,e[0],e[1])).join('');
      const i=R1.indexOf(s1),j=C2.findIndex(c=>c[0]===sH&&c[1]===sL);visti.add(i+'-'+j);let s='';CN.forEach((c,k)=>{s+=tx(76+k*66,20,c,{s:15,i:1,serif:1,f:P2C})});['H','L'].forEach((c,k)=>{s+=tx(28,54+k*42,c,{s:15,i:1,serif:1,f:P1C});
        CN.forEach((_,q)=>{const on=visti.has(k+'-'+q),qui=k===i&&q===j,p=PAY[C2[q][k]];s+='<rect x="'+(43+q*66)+'" y="'+(28+k*42)+'" width="66" height="42" fill="'+(qui?'#33330a':'none')+'" stroke="'+(qui?YEL:'#555')+'" stroke-width="'+(qui?2:1)+'"/>'+(on?payTxt(76+q*66,54+k*42,p,14):tx(76+q*66,54+k*42,'?',{s:15,f:'#555'}))})});mt.innerHTML=s;
      const no=s1==='a'?['L',sL==='ba'?'H′':'L′']:['H',sH==='aa'?'H':'L'];o.innerHTML='Profilo '+K('('+['H','L'][i]+',\\,'+CN[j].replace('′','\'')+')')+': l\'impresa 1 guadagna '+fmt(PAY[fin][0])+', la 2 '+fmt(PAY[fin][1])+'.<br>Il piano della 2 dice anche che farebbe dopo '+K(no[0])+': '+K(no[1].replace('′','\''))+', anche se qui non succede. '+(visti.size<8?'Caselle scoperte: '+visti.size+' su 8.':bene('Tabella completa')+'. Nella riga '+K('H')+' le colonne '+K('HH\'')+' e '+K('HL\'')+' sono uguali: la parte del piano che non si gioca non cambia il risultato.');m(visti.size===8)}
    draw();
  })();
  /* sasso, carta, forbici: busta aperta o chiusa */
  (function(){
    const h=prendi('morra11');if(!h)return;const NM=['sasso','carta','forbici'],r=Math.random;let ap=true,pc=null,mia=null;const pt=[[0,0,0],[0,0,0]];
    const ic=(k,x,y,c)=>k===0?'<path d="M'+(x-22)+' '+(y+12)+'q-6 -18 8 -26q14 -10 28 0q14 10 8 24q-4 10 -20 10q-18 0 -24 -8z" fill="'+c+'"/>':k===1?'<rect x="'+(x-18)+'" y="'+(y-24)+'" width="36" height="46" rx="3" fill="'+c+'"/><path d="M'+(x-11)+' '+(y-12)+'h22M'+(x-11)+' '+(y-3)+'h22M'+(x-11)+' '+(y+6)+'h14" stroke="#000" stroke-width="2"/>':'<path d="M'+(x-14)+' '+(y-24)+'L'+(x+10)+' '+(y+12)+'M'+(x+14)+' '+(y-24)+'L'+(x-10)+' '+(y+12)+'" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/><circle cx="'+(x-13)+'" cy="'+(y+17)+'" r="7" fill="none" stroke="'+c+'" stroke-width="4"/><circle cx="'+(x+13)+'" cy="'+(y+17)+'" r="7" fill="none" stroke="'+c+'" stroke-width="4"/>';
    const svg=tela(460,170,'La busta con la scelta del computer e la tua mossa','30rem'),o=out(),mb=[['Busta aperta: vedi la sua scelta',true],['Busta chiusa: non la vedi',false]].map(([t,v])=>{const b=btn(t);b.onclick=()=>{ap=v;nuova()};b._v=v;return b}),bs=NM.map((t,k)=>{const b=btn(t);b.onclick=()=>gioca(k);return b}),nx=btn('Prossima partita');nx.classList.add('solid');nx.onclick=()=>nuova();
    h.append(group('Che cosa sai quando scegli?',mb),svg,group('La tua mossa',bs),riga(nx),o);const m=missione(h,'busta','Gioca 5 partite con la busta aperta e 5 con la busta chiusa, poi confronta le vittorie.');
    function nuova(){pc=Math.floor(r()*3);mia=null;draw()}
    function gioca(k){if(mia!==null)return;mia=k;const d=(k-pc+3)%3,q=ap?0:1;pt[q][d===1?0:d===0?1:2]++;draw();m(pt.every(p=>p[0]+p[1]+p[2]>=5))}
    function draw(){mb.forEach(b=>press(b,b._v===ap));bs.forEach(b=>{b.disabled=mia!==null});nx.disabled=mia===null;const v=ap||mia!==null,d=mia===null?null:(mia-pc+3)%3;
      svg.innerHTML=tx(115,20,'il computer ha già scelto',{s:13,f:P1C})+'<rect x="45" y="36" width="140" height="96" rx="8" fill="'+(v?'#161616':'#2a2a2a')+'" stroke="'+P1C+'" stroke-width="2"/>'+(v?ic(pc,115,84,'#fff'):'<path d="M45 42L115 94L185 42" fill="none" stroke="'+P1C+'" stroke-width="2"/>')+tx(115,154,v?NM[pc]:'?',{s:15})+
        tx(345,20,'tu',{s:13,f:P2C})+'<rect x="275" y="36" width="140" height="96" rx="8" fill="#161616" stroke="'+P2C+'" stroke-width="2"/>'+(mia===null?tx(345,92,'?',{s:34,f:'#555'}):ic(mia,345,84,'#fff'))+tx(345,154,mia===null?'tocca a te':NM[mia],{s:15});
      const R=p=>{const n=p[0]+p[1]+p[2];return n?p[0]+' vinte su '+n:'ancora nessuna'};o.innerHTML=(d===null?(ap?'La busta è aperta: hai tre insiemi di informazione, uno per ogni mossa che puoi vedere.':'La busta è chiusa: i tre nodi sono un solo insieme di informazione, e la tua mossa è una sola per tutti e tre.'):d===1?bene('Vinci tu.'):d===0?'Pareggio.':male('Vince il computer.'))+'<br>Busta aperta: '+R(pt[0])+'. Busta chiusa: '+R(pt[1])+'.'+(pt.every(p=>p[0]+p[1]+p[2]>=5)?'<br>Con la busta aperta puoi vincere sempre; con la busta chiusa, in media, una volta su tre.':'')}
    nuova();
  })();
  /* dalla casella al cammino */
  (function(){
    const h=prendi('nf11');if(!h)return;const nodes=[{id:'r',x:50,y:64,p:'1'},{id:'o1',x:50,y:150,pay:[2,2]},{id:'n2',x:180,y:64,p:'2'},{id:'o2',x:180,y:150,pay:[1,3]},{id:'n3',x:310,y:64,p:'1'},{id:'a',x:270,y:150,pay:[4,2]},{id:'b',x:350,y:150,pay:[3,4]}],
      edges=[['r','o1','O',9],['r','n2','I',0],['n2','o2','O',9],['n2','n3','I',0],['n3','a','A',-9],['n3','b','B',9]],N={};nodes.forEach(n=>N[n.id]=n);const base=gameTree({nodes,edges}).replace(/<text x="(124|254)" y="62"/g,'<text x="$1" y="55"');
    const RW=['OA','OB','IA','IB'],CL=['O','I'];let q=[2,1];const vis=new Set();const al=tela(400,184,'Albero con il cammino della casella scelta','28rem'),mt=tela(236,206,'Matrice del gioco con tre decisioni: tocca una casella','17rem'),o=out();h.append(mt,al,o);const m=missione(h,'stessonodo','Quattro caselle diverse portano allo stesso nodo terminale. Toccale tutte e quattro.');
    const fine=(i,j)=>i<2?'o1':j===0?'o2':i===2?'a':'b';
    tocca(mt,t=>{q=t.split('-').map(Number);if(fine(q[0],q[1])==='o1')vis.add(t);draw()});
    function draw(){const [i,j]=q,F=fine(i,j),uno=i<2?'o1':'n2',due=j?'n3':'o2',tre=i%2?'b':'a',v2=i>1,v3=v2&&j===1;al.innerHTML=ramo(N,'r',uno,1,1,P1C)+ramo(N,'n2',due,1,v2,P2C)+ramo(N,'n3',tre,1,v3,P1C)+base+'<rect x="'+(N[F].x-26)+'" y="'+(N[F].y+3)+'" width="52" height="24" rx="6" fill="none" stroke="'+YEL+'" stroke-width="2"/>';
      let s='';CL.forEach((c,k)=>{s+=tx(102+k*84,20,c,{s:15,i:1,serif:1,f:P2C})});RW.forEach((c,k)=>{s+=tx(48,54+k*42,c,{s:15,i:1,serif:1,f:P1C,a:'end'});CL.forEach((_,z)=>{const G=fine(k,z),qui=k===i&&z===j;s+='<g class="tocca" data-t="'+k+'-'+z+'"><rect x="'+(60+z*84)+'" y="'+(28+k*42)+'" width="84" height="42" fill="'+(qui?'#4a4a0c':G===F?'#1f1f08':'#000')+'" stroke="'+(qui?YEL:'#555')+'" stroke-width="'+(qui?2.5:1)+'"/>'+payTxt(102+z*84,54+k*42,N[G].pay,14)+'</g>'})});mt.innerHTML=s;
      const nn=i<2?2:j?1:1;o.innerHTML=K('('+RW[i]+',\\,'+CL[j]+')')+': '+(i<2?'il giocatore 1 esce subito. La scelta '+K(RW[i][1])+' e quella del giocatore 2 fanno parte dei piani, ma non si giocano mai.':j===0?'il giocatore 1 entra, il 2 esce. La scelta '+K(RW[i][1])+' resta scritta nel piano, senza essere giocata.':'entra, entra, poi '+K(RW[i][1])+': qui si gioca tutto il piano.')+(vis.size===4?'<br>'+bene('Quattro profili, un solo nodo terminale')+': per questo le righe '+K('OA')+' e '+K('OB')+' sono uguali.':vis.size?' Caselle dello stesso nodo trovate: '+vis.size+' su 4.':'');m(vis.size===4)}
    draw();
  })();
  /* una strategia è una tabella intera: sette barre, una per ogni contributo osservato */
  (function(){
    const h=prendi('charity11');if(!h)return;const XS=[0,100,200,300,400,500,600],Y=[300,300,300,300,300,300,300],W=520,H=330,bx=k=>76+k*62,Yy=v=>270-v/600*230,svg=tela(W,H,'Strategia del giocatore 2: per ogni contributo osservato, quanto versa. Trascina le barre','34rem'),o=out();svg.style.touchAction='none';svg.style.cursor='ns-resize';
    const p1=btn('«Verso sempre 300»'),p2=btn('Azzera');p1.onclick=()=>{Y.fill(300);draw()};p2.onclick=()=>{Y.fill(0);draw()};
    h.append(legend([[GRN,'il progetto riesce','box'],[RED,'versati, ma il progetto fallisce','box'],['#8c8c8c','quanto servirebbe per arrivare a 900','dash']]),svg,riga(p1,p2),o);const m=missione(h,'contributi','Scrivi la strategia che fa riuscire il progetto ogni volta che è possibile e non spreca mai un euro.');
    drag(svg,e=>{const p=svgPoint(svg,e,W,H),k=clamp(Math.round((p[0]-76-22)/62),0,6);Y[k]=clamp(Math.round((270-p[1])/230*600/50)*50,0,600);draw(true)});
    function draw(u){let s='<rect width="'+W+'" height="'+H+'" fill="#000"/><path d="M62 30V270H'+(W-14)+'" fill="none" stroke="#fff" stroke-width="1.5"/>';[0,300,600].forEach(v=>{s+=tx(54,Yy(v)+5,v,{s:13,f:GRAY,a:'end'})});let riu=0,spr=0;
      XS.forEach((x,k)=>{const y=Y[k],ok=x+y>=900,need=900-x;if(ok)riu++;spr+=ok?y-need:y;s+='<rect x="'+bx(k)+'" y="'+Yy(600)+'" width="44" height="230" fill="#101010"/><rect x="'+bx(k)+'" y="'+Yy(y)+'" width="44" height="'+(270-Yy(y))+'" rx="3" fill="'+(ok?GRN:RED)+'"/><rect x="'+bx(k)+'" y="'+(Yy(y)-3)+'" width="44" height="6" rx="3" fill="#fff"/>'+(need<=600?'<line x1="'+(bx(k)-4)+'" y1="'+Yy(need)+'" x2="'+(bx(k)+48)+'" y2="'+Yy(need)+'" stroke="#8c8c8c" stroke-width="2" stroke-dasharray="5 4"/>':'')+tx(bx(k)+22,288,x,{s:13,f:GRAY})+tx(bx(k)+22,Yy(y)-9,y,{s:13})});
      svg.innerHTML=s+tx(285,312,'contributo osservato x',{s:13,f:GRAY})+tx(16,150,'risposta y = s₂(x)',{s:13,f:GRAY,x:' transform="rotate(-90 16 150)"'});
      const ot=riu===4&&spr===0;o.innerHTML='Casi in cui il progetto riesce: '+riu+' su 7. Euro versati inutilmente, sommando i sette casi: '+spr+'.<br>'+(ot?bene('È la strategia «completo quello che manca, se posso»')+': sette numeri, uno per ogni cosa che potresti vedere.':'Trascina le barre: la strategia è tutta la tabella, non un solo numero.');if(u)m(ot)}
    draw();
  })();
  /* riconosci il gioco classico */
  (function(){
    const h=prendi('che11');if(!h)return;const G=[['Matching pennies',[[[1,-1],[-1,1]],[[-1,1],[1,-1]]],'in ogni casella uno vince ciò che l\'altro perde, e nessuna casella va bene a tutti e due'],['Dilemma del prigioniero',[[[2,2],[0,3]],[[3,0],[1,1]]],'a ognuno conviene la stessa mossa qualunque cosa faccia l\'altro, ma se la fanno entrambi finiscono a (1, 1) invece che a (2, 2)'],['Battaglia dei sessi',[[[2,1],[0,0]],[[0,0],[1,2]]],'tutti e due vogliono mettersi d\'accordo, ma ognuno preferisce un accordo diverso'],['Falco e colomba',[[[0,0],[3,1]],[[1,3],[2,2]]],'chi insiste da solo prende 3, ma se insistono entrambi prendono 0'],['Coordinamento',[[[1,1],[0,0]],[[0,0],[1,1]]],'conta solo mettersi d\'accordo, non importa su quale casella'],['Coordinamento di Pareto',[[[2,2],[0,0]],[[0,0],[1,1]]],'conta mettersi d\'accordo, e uno dei due accordi è migliore per entrambi']];
    let k=-1,fila=0,fatto=false,M;const svg=tela(232,130,'Matrice di un gioco classico senza nome','17rem'),o=out(),bs=G.map((g,i)=>{const b=btn(g[0]);b.onclick=()=>risp(i);return b}),nx=btn('Prossimo gioco');nx.classList.add('solid');nx.onclick=()=>nuovo();
    h.append(svg,group('Che gioco è?',bs),riga(nx),o);const m=missione(h,'chegioco','Riconosci quattro giochi di fila.');
    function nuovo(){let q;do q=Math.floor(Math.random()*6);while(q===k);k=q;fatto=false;const ir=Math.random()<.5,ic=Math.random()<.5,tr=Math.random()<.5,g=G[k][1];M=[0,1].map(i=>[0,1].map(j=>{const a=ir?1-(tr?j:i):(tr?j:i),b=ic?1-(tr?i:j):(tr?i:j);return tr?[g[a][b][1],g[a][b][0]]:g[a][b]}));
      const x=gameMatrix(['riga 1','riga 2'],['colonna 1','colonna 2'],M,{cw:80,x0:62,rh:44});svg.setAttribute('viewBox','0 0 '+x.W+' '+x.H);svg.innerHTML=x.s;bs.forEach(b=>{b.disabled=false;b.classList.remove('nope');press(b,false)});nx.hidden=true;o.innerHTML='Righe e colonne possono essere scambiate, e anche i due giocatori. Di fila: '+fila+'.'}
    function risp(i){if(fatto)return;fatto=true;const ok=i===k;fila=ok?fila+1:0;bs.forEach((b,j)=>{b.disabled=j!==k;press(b,j===k)});if(!ok){bs[i].classList.add('nope')}nx.hidden=false;o.innerHTML=(ok?bene('Giusto')+': ':male('No')+', è «'+G[k][0]+'»: ')+G[k][2]+'. Di fila: '+fila+'.';m(fila>=4)}
    nuovo();
  })();
};

/* ================= Lezione 12 ================= */
STELLE[12]=['indiff','numero','pesi','isola','sfida|micro|rps'];
VIVO[12]=function(){
  const B=[[2,0],[0,1]];
  /* la convinzione che si muove */
  (function(){
    const h=prendi('bos12');if(!h)return;let q=.8;const duo=el('div','duo'),g=gameMatrix(['A','B'],['A','B'],[[[2,1],[0,0]],[[0,0],[1,2]]],{cw:80,x0:40});cell(duo,'Battaglia dei sessi',g.s,g.W,g.H,'Matrice della battaglia dei sessi');
    const W=300,H=230,ax=40,ay=14,aw=240,ah=170,X=v=>ax+v*aw,Y=v=>ay+ah-v/2*ah,d=el('div');d.append(el('h4','','Payoff atteso del giocatore 1'));const svg=tela(W,H,'Payoff atteso da A e da B al variare della convinzione q');d.append(svg);duo.append(d);const o=out();
    h.append(duo,slider('quanto credi che 2 scelga '+K('A')+', '+K('q'),0,1,1/30,24/30,v=>{q=v;draw();m(Math.abs(q-1/3)<1e-6)}),o);const m=missione(h,'indiff','Trova la convinzione per cui A e B ti danno lo stesso payoff atteso.');
    function draw(){const a=2*q,b=1-q,eq=Math.abs(a-b)<1e-6;let s='<rect x="'+X(0)+'" y="'+ay+'" width="'+aw/3+'" height="'+ah+'" fill="'+ORG+'" fill-opacity=".1"/><rect x="'+X(1/3)+'" y="'+ay+'" width="'+aw*2/3+'" height="'+ah+'" fill="'+PINK+'" fill-opacity=".1"/><path d="M'+ax+' '+ay+'V'+(ay+ah)+'H'+(ax+aw)+'" fill="none" stroke="#fff" stroke-width="1.5"/>';
      [0,1,2].forEach(v=>{s+=tx(ax-8,Y(v)+5,v,{s:13,f:GRAY,a:'end'})});[[0,'0'],[1,'1']].forEach(([v,t])=>{s+=tx(X(v),ay+ah+18,t,{s:13,f:GRAY})});s+=tx(ax+aw/2,ay+ah+36,'q = probabilità che 2 scelga A',{s:13,f:GRAY});
      s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(1)+'" y2="'+Y(2)+'" stroke="'+PINK+'" stroke-width="3"/><line x1="'+X(0)+'" y1="'+Y(1)+'" x2="'+X(1)+'" y2="'+Y(0)+'" stroke="'+ORG+'" stroke-width="3"/>'+tx(X(.8)-8,Y(1.6)-8,'A: 2q',{s:13,f:PINK,a:'end'})+tx(X(.08),Y(.92)-10,'B: 1 − q',{s:13,f:ORG,a:'start'})+'<line x1="'+X(q)+'" y1="'+ay+'" x2="'+X(q)+'" y2="'+(ay+ah)+'" stroke="#fff" stroke-dasharray="4 5"/><circle cx="'+X(q)+'" cy="'+Y(b)+'" r="7" fill="'+ORG+'" stroke="#000" stroke-width="2"/><circle cx="'+X(q)+'" cy="'+Y(a)+'" r="7" fill="'+PINK+'" stroke="#000" stroke-width="2"/>';svg.innerHTML=s;
      o.innerHTML='Se credi che il giocatore 2 scelga '+K('A')+' con probabilità '+K('q='+(eq?'1/3':tn(q)))+', '+K('A')+' ti dà in media '+fmt(a)+' e '+K('B')+' ti dà '+fmt(b)+'.<br>'+(eq?bene('Sei indifferente')+': è il punto in cui le rette si incrociano.':a>b?'Ti conviene '+K('A')+'.':'Ti conviene '+K('B')+'.')}
    draw();
  })();
  /* chi dice il numero più grande */
  (function(){
    const h=prendi('numero12');if(!h)return;let x=.4,med=null,n=0;const svg=tela(520,120,'Il tuo numero sulla linea da 0 a 1 e i numeri possibili dell\'altro'),o=out(),b=btn('Gioca 100 partite');b.classList.add('solid');let pts=[];
    b.onclick=()=>{let t=0;pts=[];for(let i=0;i<100;i++){const y=Math.random();pts.push(y);t+=x>y?1:-1}n+=100;med=t/100;draw();m(x>.999)};
    h.append(legend([[GRN,'i suoi numeri con cui vinci tu','box'],[RED,'i suoi numeri con cui perdi','box'],['#fff','il tuo numero','dot']]),svg,slider('il tuo numero',0,1,.05,x,v=>{x=v;pts=[];med=null;draw()}),riga(b),o);const m=missione(h,'numero','Scegli il numero che conviene davvero, e gioca 100 partite.');
    function draw(){const X=v=>30+v*460;svg.innerHTML='<rect x="'+X(0)+'" y="52" width="'+(X(x)-X(0))+'" height="22" fill="'+GRN+'"/><rect x="'+X(x)+'" y="52" width="'+(X(1)-X(x))+'" height="22" fill="'+RED+'"/>'+pts.map((p,i)=>'<circle cx="'+X(p).toFixed(1)+'" cy="'+(20+(i%5)*6)+'" r="2.4" fill="'+(x>p?GRN:RED)+'"/>').join('')+'<circle cx="'+X(x)+'" cy="63" r="12" fill="#fff" stroke="#000" stroke-width="2"/>'+[0,.5,1].map(v=>tx(X(v),98,fmt(v),{s:13,f:GRAY})).join('')+tx(260,115,'numero dell\'altro, uniforme fra 0 e 1',{s:13,f:GRAY});
      o.innerHTML='Vinci con probabilità '+pct(x)+', quindi il payoff atteso è '+K(tn(x)+'-'+tn(1-x)+'='+tn(2*x-1))+'.'+(med===null?'':'<br>Nelle 100 partite appena giocate la media è '+fmt(med)+'.')+(x>.999?' '+bene('Meglio di così non si può')+'.':'')}
    draw();
  })();
  /* pesi delle celle */
  (function(){
    const h=prendi('eu12');if(!h)return;let s1=.5,t=.5;const svg=tela(360,250,'Matrice della battaglia dei sessi con l\'area di ogni cella proporzionale al suo peso','24rem'),o=out();
    const a=slider('gioco '+K('A')+' con probabilità '+K('\\sig_1(A)'),0,1,.05,s1,v=>{s1=v;draw();p()}),b=slider('credo che 2 giochi '+K('A')+' con '+K('\\bel_{-1}(A)'),0,1,.05,t,v=>{t=v;draw();p()});
    h.append(legend([[TEAL,'che cosa faccio io','box'],[PUR,'che cosa credo dell\'altro','box'],[PINK,'peso della cella, cioè la sua area','box']]),svg,a,b,o);const m=missione(h,'pesi','Lascia la convinzione a metà e metà e trova la strategia che rende di più.');const p=()=>m(Math.abs(t-.5)<1e-9&&s1>.999);
    function draw(){const x0=60,y0=40,L=280,Hh=200,R=[s1,1-s1],C=[t,1-t];let s='<rect x="'+x0+'" y="18" width="'+L*t+'" height="10" fill="'+PUR+'"/><rect x="'+(x0+L*t)+'" y="18" width="'+L*(1-t)+'" height="10" fill="'+PUR+'" fill-opacity=".45"/><rect x="42" y="'+y0+'" width="10" height="'+Hh*s1+'" fill="'+TEAL+'"/><rect x="42" y="'+(y0+Hh*s1)+'" width="10" height="'+Hh*(1-s1)+'" fill="'+TEAL+'" fill-opacity=".45"/>',y=y0,tot=0;
      R.forEach((r,i)=>{let x=x0;if(r>.09)s+=tx(30,y+r*Hh/2+5,'AB'[i],{s:16,i:1,serif:1,f:P1C});C.forEach((c,j)=>{const u=B[i][j],w=r*c;tot+=w*u;if(!i&&c>.06)s+=tx(x+c*L/2,13,'AB'[j],{s:15,i:1,serif:1,f:P2C});if(w>1e-9){s+='<rect x="'+x+'" y="'+y+'" width="'+c*L+'" height="'+r*Hh+'" fill="'+PINK+'" fill-opacity="'+(u?.25+.3*u:.07)+'" stroke="#777"/>';if(c*L>58&&r*Hh>38)s+=tx(x+c*L/2,y+r*Hh/2+1,'payoff '+u,{s:15,w:600})+tx(x+c*L/2,y+r*Hh/2+18,'peso '+fmt(w),{s:13,f:'#e0e0e0'})}x+=c*L});y+=r*Hh});svg.innerHTML=s;
      o.innerHTML=K('\\uu_1='+tn(s1)+'\\cdot '+tn(t)+'\\cdot 2+'+tn(1-s1)+'\\cdot '+tn(1-t)+'\\cdot 1='+tn(tot))+'<br>'+(Math.abs(2*t-(1-t))<.03?'Con questa convinzione '+K('A')+' e '+K('B')+' rendono quasi uguale.':(2*t>1-t?s1>.999:s1<.001)?bene('Tutto su '+(2*t>1-t?'A':'B'))+': con questa convinzione non si può fare meglio.':'Con questa convinzione rende di più mettere peso su '+K(2*t>1-t?'A':'B')+': ogni punto tolto all\'altra strategia guadagna.')}
    draw();
  })();
  /* l'isola: i giorni passano */
  (function(){
    const h=prendi('eyes12');if(!h)return;let k=3,g=0,ann=true,fin=false;const svg=tela(560,196,'Dieci abitanti dell\'isola visti da uno di loro','36rem'),o=out(),av=btn('Passa un giorno');av.classList.add('solid');const re=btn('Ricomincia');
    const an=[['Lo straniero ha parlato',true],['Nessuno ha detto niente',false]].map(([t,v])=>{const b=btn(t);b._v=v;b.onclick=()=>{ann=v;az()};return b});const sl=slider('persone con gli occhi azzurri',1,8,1,k,v=>{k=v;az()});av.onclick=()=>{if(fin)return;g++;fin=ann&&g===k;draw();m(fin&&k>=4)};re.onclick=()=>az();
    h.append(group('C\'è stato l\'annuncio?',an),sl,svg,riga(av,re),o);const m=missione(h,'isola','Con almeno 4 persone dagli occhi azzurri, fai passare i giorni fino al rito.');
    function az(){g=0;fin=false;draw()}
    const viso=(x,y,c,tu,su)=>'<g transform="translate('+x+' '+(y-(su?8:0))+')"><circle r="24" fill="'+(su?'#12343c':'#1b1b1b')+'" stroke="'+(tu?YEL:su?BLUE:'#555')+'" stroke-width="'+(tu||su?3:1.5)+'"/>'+(tu&&!fin?'<text y="7" text-anchor="middle" font-size="19" style="fill:'+YEL+'">?</text>':'<circle cx="-8" cy="-3" r="5.5" fill="'+c+'"/><circle cx="8" cy="-3" r="5.5" fill="'+c+'"/><path d="M-7 '+(su?10:11)+'h14" stroke="#bbb" stroke-width="2"/>')+'</g>';
    function draw(){an.forEach(b=>press(b,b._v===ann));av.disabled=fin;let s='';for(let i=0;i<10;i++){const az=i<k;s+=viso(48+(i%10)*51.5,96,az?BLUE:'#9a6a3a',i===0,fin&&az)}s+=tx(48,142,'tu',{s:14,f:YEL})+tx(280,24,g===0?(ann?'sera dell\'annuncio':'il giorno zero'):'giorno '+g+', dopo mezzogiorno',{s:16,w:600})+tx(280,178,fin?(k===1?'il rito lo compie una persona':'il rito lo compiono in '+k):g===0?'il primo mezzogiorno deve ancora arrivare':'nessuno ha compiuto il rito',{s:14,f:fin?BLUE:GRAY});svg.innerHTML=s;
      const v=k-1,ved=v===0?'Non vedi nessuno con gli occhi azzurri.':v===1?'Vedi 1 persona con gli occhi azzurri.':'Vedi '+v+' persone con gli occhi azzurri.';let t;
      if(!ann)t=g<1?(v?'Tutti vedono già qualcuno con gli occhi azzurri':'Gli altri vedono i tuoi, tu no')+', ma nessuno ha dato il via al conto dei giorni.':(g===1?'È passato 1 giorno':'Sono passati '+g+' giorni')+' e non succede niente: senza annuncio il ragionamento non parte.';
      else if(fin)t=bene('L\'hai capito')+(v?': se i tuoi fossero castani, '+(v===1?'l\'altra persona avrebbe':'gli altri '+v+' avrebbero')+' compiuto il rito il giorno '+v+'. Non è successo, quindi li hai azzurri anche tu. Lo stesso '+(k===2?'pensa l\'altra persona.':'pensano tutti e '+k+'.'):': lo straniero ha visto qualcuno, e tu non vedi nessuno. Sei tu.');
      else if(v===0)t='Lo straniero dice che qualcuno c\'è. Chi può essere?';
      else t='Se i tuoi fossero castani, '+(v===1?'quella persona compirebbe':'quelle '+v+' compirebbero')+' il rito il giorno '+v+'. '+(g<v?'Aspetta fino ad allora.':'Il giorno '+v+' è passato e nessuno si è mosso…');
      o.innerHTML=ved+' '+t}
    draw();
  })();
};

/* ================= Lezione 5 ================= */
STELLE[5]=['corse','quote','sfida|micro|elena','sfida|micro|smista5'];
VIVO[5]=function(){
  (function(){
    const h=prendi('states5');if(!h)return;const ST=['ABC','ACB','BAC','BCA','CAB','CBA'],PR=[.22,.18,.15,.12,.18,.15],rh=40,W=600,y0=44;let n=[0,0,0,0,0,0],ul=-1,tf=0,tg=0;const svg=tela(W,y0+6*rh+30,'I sei stati del mondo, quante volte sono usciti e quanto pagano i due atti'),o=out();
    const una=()=>{let u=Math.random(),k=0;while(k<5&&u>PR[k]){u-=PR[k];k++}n[k]++;ul=k;tf+=ST[k][0]==='A'?10:-10;tg+=ST[k][0]==='C'?20:-10};
    const b1=btn('Corri una gara'),b2=btn('Corri 20 gare'),b3=btn('Azzera');b1.classList.add('solid');b1.onclick=()=>{una();draw()};b2.onclick=()=>{for(let i=0;i<20;i++)una();draw()};b3.onclick=()=>{n=[0,0,0,0,0,0];ul=-1;tf=tg=0;draw()};
    h.append(legend([['#fff','il cavallo che vince','dot'],[GRN,'la scommessa paga (euro)','box'],[RED,'la scommessa perde (euro)','dash'],[BLUE,'quante volte è uscito','box']]),svg,riga(b1,b2,b3),o);const m=missione(h,'corse','Fai correre almeno 40 gare e guarda quale dei due atti ti ha reso di più.');
    function draw(){const T=n.reduce((a,b)=>a+b,0),mx=Math.max(1,...n);let s=tx(30,26,'stato',{s:13,f:GRAY})+tx(130,26,'ordine d\'arrivo',{s:13,f:GRAY})+tx(275,26,'atto f',{s:15,f:PINK,i:1})+tx(370,26,'atto g',{s:15,f:PUR,i:1})+tx(430,26,'gare',{s:13,f:GRAY,a:'start'});
      ST.forEach((a,k)=>{const y=y0+k*rh,fw=a[0]==='A',gw=a[0]==='C';s+=(k===ul?'<rect x="6" y="'+(y+2)+'" width="'+(W-12)+'" height="'+(rh-4)+'" rx="7" fill="#17232c"/>':'')+'<line x1="10" y1="'+y+'" x2="'+(W-10)+'" y2="'+y+'" stroke="#2a2a2a"/>'+tx(30,y+rh/2+5,k+1,{s:15});
        a.split('').forEach((c,i)=>{const cx=88+i*42;s+='<circle cx="'+cx+'" cy="'+(y+rh/2)+'" r="'+(i?12:15)+'" fill="'+(i?'none':'#fff')+'" stroke="'+(i?'#777':'#fff')+'" stroke-width="1.5"/>'+tx(cx,y+rh/2+5,c,{s:i?14:16,f:i?'#c9c9c9':'#000',w:i?400:600})});
        [[275,fw,'+10'],[370,gw,'+20']].forEach(z=>{s+='<rect x="'+(z[0]-34)+'" y="'+(y+6)+'" width="68" height="'+(rh-12)+'" rx="4" fill="'+(z[1]?GRN:'none')+'" stroke="'+(z[1]?GRN:RED)+'" stroke-width="1.4"/>'+tx(z[0],y+rh/2+5,z[1]?z[2]:'−10',{s:15,f:z[1]?'#000':RED})});
        s+='<rect x="430" y="'+(y+12)+'" width="'+(n[k]/mx*118).toFixed(1)+'" height="16" rx="3" fill="'+BLUE+'"/>'+tx(436+n[k]/mx*118,y+rh/2+5,n[k],{s:13,a:'start'})});svg.innerHTML=s;
      const c=x=>ST.reduce((a,z,k)=>a+(z[0]===x?n[k]:0),0);o.innerHTML=T?'Dopo '+T+(T===1?' gara':' gare')+' l\'atto '+K('\\af')+' ti ha reso '+(tf>0?'+':'')+fmt(tf)+' euro, '+K('\\ag')+' '+(tg>0?'+':'')+fmt(tg)+'.'+(T>=20?'<br>'+(tf===tg?'Finora sono pari.':'Finora ha reso di più '+K(tf>tg?'\\af':'\\ag')+'.')+' Vittorie: Ace '+pct(c('A')/T)+', Bolt '+pct(c('B')/T)+', Challenger '+pct(c('C')/T)+'. Prima della corsa, però, questi numeri non li ha nessuno.':''):'Nessuna gara ancora. Un atto è tutta la sua colonna: dice quanto paga in ogni stato, non quanto è probabile.';m(T>=40)}
    draw();
  })();
  (function(){
    const h=prendi('seu5');if(!h)return;let qa=10,qc=20;const A=[60,330],C=[500,330],B=[280,36],P=(a,b,c)=>[a*A[0]+b*B[0]+c*C[0],a*A[1]+b*B[1]+c*C[1]],pp=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),svg=tela(560,360,'Triangolo delle convinzioni: il confine fra chi sceglie f e chi sceglie g si sposta con le quote'),o=out();
    const G=[['Dario',.5,.3,.2,'A 50%, B 30%, C 20%',-1],['Elena',.3,.3,.4,'A 30%, B 30%, C 40%',1]];
    h.append(legend([[PINK,'convinzioni per cui conviene f','box'],[PUR,'convinzioni per cui conviene g','box']]),svg,slider(K('\\af')+', euro se vince Ace',5,40,1,qa,v=>{qa=v;draw(1)}),slider(K('\\ag')+', euro se vince Challenger',5,40,1,qc,v=>{qc=v;draw(1)}),o);const m=missione(h,'quote','Cambia quanto pagano le due scommesse finché Dario ed Elena scelgono la stessa.');
    function draw(u){const k=(qc+10)/(qa+10),M=P(k/(1+k),0,1/(1+k));let s='<path d="M'+pp(A)+'L'+pp(B)+'L'+pp(M)+'Z" fill="'+PINK+'" fill-opacity=".28"/><path d="M'+pp(B)+'L'+pp(C)+'L'+pp(M)+'Z" fill="'+PUR+'" fill-opacity=".28"/><path d="M'+pp(A)+'L'+pp(B)+'L'+pp(C)+'Z" fill="none" stroke="#fff" stroke-width="1.5"/><line x1="'+B[0]+'" y1="'+B[1]+'" x2="'+M[0]+'" y2="'+M[1]+'" stroke="#fff" stroke-width="3"/>'+tx(A[0]-8,A[1]+22,'vince Ace di sicuro',{s:13,f:GRAY,a:'start'})+tx(C[0]+8,C[1]+22,'vince Challenger di sicuro',{s:13,f:GRAY,a:'end'})+tx(B[0],B[1]-12,'vince Bolt di sicuro',{s:13,f:GRAY});
      const R=G.map(g=>{const p=P(g[1],g[2],g[3]),f=g[1]*(qa+10)-10,z=g[3]*(qc+10)-10,d=Math.abs(f-z)<1e-9?0:f>z?1:-1;s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="8" fill="'+(d>0?PINK:d<0?PUR:'#fff')+'" stroke="#000" stroke-width="2"/>'+tx(p[0]+g[5]*4,p[1]-15,g[0],{s:15,w:600,a:g[5]<0?'end':'start',x:' paint-order="stroke" stroke="#000" stroke-width="5"'})+tx(g[5]<0?8:552,64,g[0]+' crede',{s:14,w:600,a:g[5]<0?'start':'end'})+g[4].split(', ').map((t,i)=>tx(g[5]<0?8:552,84+i*18,t,{s:13,f:'#c9c9c9',a:g[5]<0?'start':'end'})).join('');return d});svg.innerHTML=s;
      const N=d=>d>0?K('\\af'):d<0?K('\\ag'):'indifferente';o.innerHTML='Il confine è '+K('\\dfrac{\\ppi(\\text{vince A})}{\\ppi(\\text{vince C})}=\\dfrac{'+qc+'+10}{'+qa+'+10}='+tn(k))+'.<br>Dario: '+N(R[0])+'. Elena: '+N(R[1])+'. '+(R[0]===R[1]&&R[0]?bene('D\'accordo')+', pur credendo cose diverse.':R.includes(0)?'Uno dei due è proprio sul confine: spostati ancora di un euro.':'Stessa '+K('\\vv')+', convinzioni diverse, scelte diverse.');if(u)m(R[0]===R[1]&&R[0]!==0)}
    draw();
  })();
};

/* ================= Lezione 6 ================= */
STELLE[6]=['monotona','convessa','cede','freccia','sfida|micro|consumatore'];
VIVO[6]=function(){
  missioneSu('#map2','monotona','Trova un consumatore monotono ma non fortemente monotono.',c=>/Monotona: sì\s*·\s*fortemente monotona: no/.test(c.txt));
  missioneSu('#map3','convessa','Trova una preferenza che viola la convessità.',c=>/Non convessa/.test(c.txt));
  missioneSu('#map4','freccia','Gira la freccia verso una direzione che non migliora.',c=>/Non positivo/.test(c.txt));
  (function(){
    const h=prendi('cede6');if(!h)return;const P=[['x₁ · x₂',x=>100/x],['scambio costante: 1 contro 1',x=>20-x],['complementi: min{x₁, x₂}',x=>x>=10?10:NaN]];let k=0,n=0;const svg=tela(560,250,'Quante unità del bene 2 il consumatore cede per ogni unità in più del bene 1'),o=out(),bs=P.map((p,i)=>{const b=btn(p[0]);b.onclick=()=>{k=i;n=0;draw()};return b}),b=btn('Dagli un\'altra unità del bene 1'),r=btn('Ricomincia');b.classList.add('solid');b.onclick=()=>{if(n<9)n++;draw();m(k===0&&P[0][1](10+n-1)-P[0][1](10+n)<.5)};r.onclick=()=>{n=0;draw()};
    h.append(group('Che consumatore è?',bs),legend([[RED,'bene 2 che cede per quell\'unità','box'],['#c9c9c9','bene 2 che gli resta','box']]),svg,riga(b,r),o);const m=missione(h,'cede','Con \\(\\uu=x_1x_2\\), continua finché per un\'unità in più cede meno di mezza unità.');
    function draw(){bs.forEach((x,i)=>press(x,i===k));b.disabled=n>=9;const f=P[k][1];let s='<line x1="20" y1="206" x2="545" y2="206" stroke="#fff" stroke-width="1.5"/>';for(let i=0;i<=n;i++){const x=28+i*52,a=f(10+i),c=i?f(9+i)-a:0,U=17;s+='<rect x="'+x+'" y="'+(206-a*U).toFixed(1)+'" width="38" height="'+(a*U).toFixed(1)+'" fill="#c9c9c9"/>'+(c>1e-9?'<rect x="'+x+'" y="'+(206-(a+c)*U).toFixed(1)+'" width="38" height="'+(c*U).toFixed(1)+'" fill="'+RED+'"/>':'')+tx(x+19,224,10+i,{s:14,f:YEL})+(i?tx(x+19,200-(a+c)*U,c>1e-9?'−'+fmt(c):'0',{s:13,f:c>1e-9?RED:GRAY}):tx(x+19,200-a*U,fmt(a),{s:13}))}
      svg.innerHTML=s+tx(280,244,'quantità del bene 1',{s:13,f:YEL});const c=n?f(9+n)-f(10+n):0;o.innerHTML=n?'Ora ha '+K('('+(10+n)+';\\,'+tn(f(10+n))+')')+', e per lui vale quanto '+K('(10;\\,10)')+'. Per l\'ultima unità ha ceduto '+fmt(c)+'.<br>'+(k===0?'Ogni volta cede meno: '+K('\\beta \\ge \\gamma')+'.':k===1?'Cede sempre lo stesso: la preferenza è convessa, ma non strettamente.':'Non cede niente: una scarpa sinistra in più non gli serve.'):'Parte da '+K('(10;\\,10)')+'. A ogni passo gli dai un\'unità del bene 1 e gli togli il bene 2 che è disposto a cedere.'}
    draw();
  })();
};

/* ================= Lezione 7 ================= */
STELLE[7]=['doppio','inferiore','debole','cinque','compensata','caso','sfida|micro|detective'];
VIVO[7]=function(){
  missioneSu('#budget5','doppio','Raddoppia insieme prezzi e ricchezza. La retta si muove?',c=>Math.abs(c.sl[2]-2)<.01);
  missioneSu('#warp5','debole','Trascina i due panieri finché le scelte non si contraddicono più.',c=>/rispettato/.test(c.txt)&&!/violato/.test(c.txt));
  /* un punto che percorre le due curve qualitative, con la sua retta di bilancio */
  (function(){
    const h=$('#paths7');if(!h)return;const SV=[...h.querySelectorAll('.duo svg')];if(SV.length<2)return;const o=out(),stato=[.45,.35];
    const corre=(k,Rg,col)=>{const sv=SV[k],a=[...sv.querySelectorAll('path')].find(p=>p.getAttribute('stroke')===BLUE),b=sv.querySelector('.vr'+(k+1)+' path'),g=document.createElementNS(NSV,'g');sv.append(g);const S=280,mm=30,Lm=S-mm-14,X=v=>mm+v/Rg*Lm,Y=v=>12+Lm-v/Rg*Lm,La=a.getTotalLength(),Lb=b.getTotalLength();
      return t=>{const d=t*(La+Lb),p=d<=La?a.getPointAtLength(d):b.getPointAtLength(d-La),x=(p.x-mm)/Lm*Rg,y=(12+Lm-p.y)/Lm*Rg,w=k?10:x+y,p2=k?Math.max(.05,(10-x)/Math.max(.05,y)):1;const y0=Math.min(Rg,w/p2),xt=w-p2*y0;g.innerHTML='<line x1="'+X(w)+'" y1="'+Y(0)+'" x2="'+X(xt)+'" y2="'+Y(y0)+'" stroke="#fff" stroke-width="2.5"/><circle cx="'+p.x+'" cy="'+p.y+'" r="8" fill="'+YEL+'" stroke="#000" stroke-width="2"/>';return {x,y,w,p2,tr:d>La,gi:Math.abs(d-La)/(La+Lb)<.035}}};
    const A=corre(0,15),B=corre(1,14);const s1=slider('ricchezza',0,1,.01,stato[0],v=>{stato[0]=v;draw(1)}),s2=slider('prezzo del bene 2, in discesa',0,1,.01,stato[1],v=>{stato[1]=v;draw()});h.append(s1,s2,o);const m=missione(h,'inferiore','Fermati nel punto in cui, diventando più ricco, il consumatore comincia a comprare meno bene 1.');
    function draw(u){const a=A(stato[0]),b=B(stato[1]);const f1=v=>fmt(Math.round(v*10)/10);s1.val.textContent=f1(a.w);s2.val.textContent=f1(b.p2);o.innerHTML='Con ricchezza '+f1(a.w)+' compra '+f1(a.x)+' unità del bene 1: '+(a.tr?male('più è ricco, meno ne compra')+', il bene 1 è inferiore.':'più è ricco, più ne compra.')+'<br>Con il bene 2 a prezzo '+f1(b.p2)+' ne compra '+f1(b.y)+': '+(b.tr?male('costa meno e ne compra meno')+', come le patate.':'costa meno e ne compra di più.');if(u)m(a.gi)}
    draw();
  })();
  /* cinque casi: prima il verdetto lo dai tu */
  (function(){
    const h=$('#warpEx7');if(!h)return;const C=[...h.querySelectorAll('.multi > div')],V=[1,1,1,0,0];let fatti=0,giusti=0;const m=missione(h,'cinque','Decidi per ognuno dei cinque casi. Prendi la stella se ne indovini almeno quattro.'),o=out(),rf=btn('Riprova');rf.hidden=true;h.insertBefore(o,h.lastChild);h.insertBefore(rf,h.lastChild);rf.onclick=()=>via();const RG=[];
    C.forEach((c,i)=>{const n=c.querySelector('.cellnote');if(!n)return;const r=el('div','ctl');r.style.fontFamily='var(--sans)';c.insertBefore(r,n);RG.push(()=>{n.hidden=true;r.innerHTML='';['Rispettato','Violato'].forEach((t,k)=>{const b=btn(t);b.style.padding='.4rem .6rem';b.onclick=()=>{fatti++;const ok=(k===0)===!!V[i];if(ok)giusti++;r.innerHTML='';r.append(el('span',ok?'ok':'bad',ok?'Giusto':'No'));n.hidden=false;o.innerHTML='Risposte date: '+fatti+' su 5, giuste: '+giusti+'.'+(fatti===5?' '+(giusti>=4?'Il test è sempre lo stesso: ognuno dei due panieri era acquistabile quando è stato scelto l\'altro?':'Rileggi i verdetti e riprova.'):'');rf.hidden=fatti<5;m(fatti===5&&giusti>=4)};r.append(b)})})});
    function via(){fatti=giusti=0;rf.hidden=true;o.innerHTML='Per ogni caso: l\'assioma è rispettato o violato?';RG.forEach(f=>f())}via()})();
  /* compensazione di Slutsky con prezzo e scelta che si muovono */
  (function(){
    const h=prendi('slut7');if(!h)return;let p=2,t=4.5;const pl=plane(24,[0,12,24],'Retta di bilancio compensata che ruota attorno al vecchio paniere a e nuova scelta b'),o=out(),mt=btn('Compra come chi spende metà per bene');const sp=slider('nuovo prezzo del bene 1',.5,3,.1,p,v=>{p=v;t=Math.min(t,(6*p+6)/p);st.set(Math.round(t*10)/10);draw(1)}),st=slider('quanto bene 1 compra ora',0,18,.1,t,v=>{t=Math.min(v,(6*p+6)/p);if(t<v)st.set(Math.round(t*10)/10);draw(1)});mt.onclick=()=>{t=Math.round((3+3/p)*10)/10;st.set(t);draw(1)};
    h.append(legend([[GRAY,'retta di bilancio di partenza','dash'],[GRN,'bilancio compensato','box'],['#fff','vecchia scelta a','dot'],[PINK,'nuova scelta b','dot'],[RED,'tratto vietato dall\'assioma debole']]),pl.svg,sp,st,riga(mt),o);const m=missione(h,'compensata','Fai scendere il prezzo sotto 1 e trova una nuova scelta che l\'assioma permette, diversa da \\(a\\).');
    function draw(u){const w=6*p+6,b=[t,w-p*t],mx=w/p,L=(x1,x2,c,sw)=>'<line x1="'+pl.X(x1)+'" y1="'+pl.Y(w-p*x1)+'" x2="'+pl.X(x2)+'" y2="'+pl.Y(w-p*x2)+'" stroke="'+c+'" stroke-width="'+sw+'" stroke-linecap="round"/>';const viet=p>1.0001?[6,mx]:p<.9999?[0,6]:null;let s=pl.tri(p,1,w,GRN,.18)+pl.bline(1,1,12,GRAY,'stroke-dasharray="6 6"').replace('stroke-width="3"','stroke-width="2"')+pl.bline(p,1,w,GRN)+(viet?L(viet[0],viet[1],RED,5):'');
      pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+pl.dot([6,6],'#fff',9)+pl.lab([6,6],'a',14,4)+pl.dot(b,PINK,9)+pl.lab(b,'b',14,-8,PINK);const ug=Math.abs(t-6)<.05,v=!ug&&viet&&(p>1?t>6:t<6),pr=(p-1)*(t-6);
      o.innerHTML='Prezzo '+fmt(p)+', ricchezza compensata '+K('\\wl\'='+tn(w))+', '+K('\\Delta\\pp\\cdot\\Delta\\dx='+tn(p-1)+'\\cdot('+tn(t-6)+')='+tn(pr))+'.<br>'+(ug?'Ricompra '+K('a')+': sempre permesso.':v?male('Vietato')+': '+K('b')+' era acquistabile anche prima, ma allora aveva scelto '+K('a')+'.':viet?bene('Permesso')+': '+(p>1?'il bene 1 è rincarato e ne compra meno.':'il bene 1 costa meno e ne compra di più.'):'Il prezzo non è cambiato: la retta è la stessa.');if(u)m(p<.9999&&!ug&&!v)}
    draw();
  })();
  (function(){const h=$('#bc7');if(!h)return;const L=[...h.children],w=el('div');h.prepend(w);L.forEach(c=>{c.hidden=true});scommetti(w,{id:'bc7',q:'Le famiglie vere superano il test nel 95,7% dei casi. E le famiglie finte, che comprano a caso?',vero:91.2,dopo:'Quasi quanto quelle vere: il test, con questi dati, è molto facile da superare.',fatto:()=>L.forEach(c=>{c.hidden=false})})})();
  /* scegliere a caso e superare il test */
  (function(){
    const h=prendi('caso7');if(!h)return;let d=.3,k=1.4,sm=1;const pl=plane(20,[0,10,20],'Due rette di bilancio e coppie di scelte a caso; in rosso quelle che violano l\'assioma'),o=out(),b=btn('Altre 400 famiglie a caso');b.onclick=()=>{sm++;draw(1)};h.append(legend([[GRN,'primo anno'],[PUR,'secondo anno'],[RED,'coppie di scelte che violano l\'assioma'],['#5a5a5a','coppie che passano']]),pl.svg,slider('quanto cambiano i prezzi',.05,1,.05,d,v=>{d=v;draw(1)}),slider('ricchezza del 2° anno sul 1°',1,2,.05,k,v=>{k=v;draw(1)}),riga(b),o);const m=missione(h,'caso','Trova una situazione in cui almeno 18 famiglie su 100 che scelgono a caso vengono scoperte.');
    function draw(u){const r=seme(77+sm),w1=10,w2=10*k,A=[1+d,1],B=[1,1+d];let bad=0,s1='',s2='';const N=400;for(let i=0;i<N;i++){const a=r()*w1/A[0],b=r()*w2/B[0],x=[a,w1-A[0]*a],y=[b,(w2-b)/B[1]],c1=A[0]*y[0]+y[1]<=w1+1e-9,c2=x[0]+B[1]*x[1]<=w2+1e-9,v=c1&&c2&&Math.hypot(x[0]-y[0],x[1]-y[1])>1e-6;if(v)bad++;if(i<120)(v?s2+=ln(x,y,RED,.75):s1+=ln(x,y,'#777',.22))}
      function ln(x,y,c,op){return '<line x1="'+pl.X(x[0]).toFixed(1)+'" y1="'+pl.Y(x[1]).toFixed(1)+'" x2="'+pl.X(y[0]).toFixed(1)+'" y2="'+pl.Y(y[1]).toFixed(1)+'" stroke="'+c+'" stroke-opacity="'+op+'"/>'}
      pl.svg.innerHTML=pl.defs+pl.clip(s1+s2+pl.bline(A[0],A[1],w1,GRN)+pl.bline(B[0],B[1],w2,PUR))+pl.axes();const q=bad/N;o.innerHTML='400 famiglie che scelgono a caso. Superano il test: '+pct(1-q)+'.<br>'+(bad===0?bene('Un bilancio contiene l\'altro')+': nessuno può fallire, nemmeno chi tira a sorte.':q<.1?'Le rette si incrociano di poco: quasi nessuno viene scoperto.':'Le rette si incrociano: ora il test scopre '+Math.round(q*100)+' famiglie su 100.');if(u)m(q>=.18)}
    draw();
  })();
};

/* ================= Lezione 8 ================= */
STELLE[8]=['migliore','dieci','angolo','dualita','hicks','sfida|micro|compensa'];
VIVO[8]=function(){
  missioneSu('#open5','migliore','Trascina \\(z\\) finché non esiste più niente di meglio che puoi permetterti.',c=>/Nessun paniere acquistabile è migliore/.test(c.txt));
  missioneSu('#corner5','angolo','Alza il prezzo del bene 1 finché il consumatore smette di comprarlo.',c=>/d\'angolo|all\'angolo|nell\'angolo/i.test(c.txt));
  (function(){
    const h=prendi('cobb8');if(!h)return;let a=.3,p=1,w=20;const svg=tela(560,220,'Quota della ricchezza spesa per ciascun bene e quantità comprate'),o=out();const mk=(t,l,hh,s,v,f)=>slider(t,l,hh,s,v,x=>{f(x);draw(1)});
    h.append(legend([[PINK,'spesa e quantità del bene 1','box'],[BLUE,'spesa e quantità del bene 2','box']]),svg,mk('quota '+K('\\alf'),.1,.9,.05,a,v=>{a=v}),mk('prezzo del bene 1',.5,4,.1,p,v=>{p=v}),mk('ricchezza',5,40,1,w,v=>{w=v}),o);const m=missione(h,'dieci','Con il bene 1 a prezzo 2, fagliene comprare esattamente 10 unità.');
    function draw(u){const x1=a*w/p,x2=(1-a)*w,L=500,W1=L*w/40;let s=tx(30,22,'ricchezza '+fmt(w)+', divisa in due parti',{s:14,f:GRAY,a:'start'})+'<rect x="30" y="32" width="'+W1*a+'" height="38" rx="4" fill="'+PINK+'"/><rect x="'+(30+W1*a)+'" y="32" width="'+W1*(1-a)+'" height="38" rx="4" fill="'+BLUE+'"/>'+(W1*a>54?tx(30+W1*a/2,57,fmt(a*w),{s:16,f:'#000',w:600}):'')+(W1*(1-a)>54?tx(30+W1*(1+a)/2,57,fmt((1-a)*w),{s:16,f:'#000',w:600}):'');
      const q=(y,x,c,t)=>{let r=tx(30,y-8,t,{s:14,f:GRAY,a:'start'});const n=Math.floor(x+1e-9);for(let i=0;i<Math.min(n,36);i++)r+='<rect x="'+(30+i*14)+'" y="'+y+'" width="11" height="26" rx="2.5" fill="'+c+'"/>';if(n<36&&x-n>.02)r+='<rect x="'+(30+n*14)+'" y="'+y+'" width="'+11*(x-n)+'" height="26" rx="2.5" fill="'+c+'"/>';return r};svg.innerHTML=s+q(106,x1,PINK,'bene 1: '+fmt(x1)+' unità'+(x1>36?', non ci stanno tutte':''))+q(170,x2,BLUE,'bene 2, a prezzo 1: '+fmt(x2)+' unità');
      const d=Math.abs(p-2)<1e-9&&Math.abs(x1-10)<1e-6;o.innerHTML=K('\\dx_1=\\dfrac{\\alf\\wl}{\\pu}=\\dfrac{'+tn(a)+'\\cdot '+tn(w)+'}{'+tn(p)+'}='+tn(x1))+'. Se cambi il prezzo del bene 1, la barra della spesa non si muove: cambia solo quante unità di quel bene ci stanno.';if(u)m(d)}
    draw();
  })();
  /* i due problemi, uno accanto all'altro */
  (function(){
    const h=prendi('dual8');if(!h)return;const Rg=6.4;let w=4,u=3;const duo=el('div','duo'),A=el('div'),B=el('div'),sa=tela(280,272,'Massimo dell\'utilità con ricchezza data'),sb=tela(280,272,'Minimo della spesa con utilità data'),na=el('div','cellnote'),nb=el('div','cellnote'),o=out();A.append(el('h4','','Massimo dell\'utilità'),sa,na);B.append(el('h4','','Minimo della spesa'),sb,nb);duo.append(A,B);
    h.append(legend([[GRN,'ciò che è fissato'],[BLUE,'il livello ottimo'],[PINK,'soluzione','dot']]),duo,slider('ricchezza '+K('\\wl')+' (primo problema)',2,10,1,w,v=>{w=v;draw(1)}),slider('utilità '+K('\\ub')+' (secondo problema)',.5,12.5,.125,u,v=>{u=v;draw(1)}),o);const m=missione(h,'dualita','Con ricchezza 6, scegli l\'utilità richiesta che porta il secondo problema sullo stesso paniere del primo.');
    const hp=k=>{const a=[];for(let i=0;i<=60;i++){const x=k/Rg+(Rg-k/Rg)*Math.pow(i/60,2);a.push([x,k/x])}return a};
    function draw(z){const M=mini(Rg,280),U=w*w/8,a=[w/4,w/2],e=Math.sqrt(8*u),b=[e/4,e/2],cl=(id,s)=>'<defs><clipPath id="'+id+'"><rect x="30" y="8" width="244" height="240"/></clipPath></defs><g clip-path="url(#'+id+')">'+s+'</g>';
      sa.innerHTML=cl('du1',M.tri(2,1,w,GRN,.25)+M.path(hp(U),BLUE,3)+M.bl(2,1,w,GRN,3)+M.dot(a,PINK,7))+M.axes()+M.lab(a,'('+fmt(a[0])+'; '+fmt(a[1])+')',10,-6,PINK,14);
      const up=hp(u),d='M'+up.map(p=>M.X(p[0]).toFixed(1)+' '+M.Y(p[1]).toFixed(1)).join('L')+'L'+M.X(Rg)+' '+M.Y(Rg)+'Z';sb.innerHTML=cl('du2','<path d="'+d+'" fill="'+GRN+'" fill-opacity=".22"/>'+M.bl(2,1,e,BLUE,3)+M.path(up,GRN,3)+M.dot(b,PINK,7))+M.axes()+M.lab(b,'('+fmt(b[0])+'; '+fmt(b[1])+')',10,-6,PINK,14);
      na.innerHTML='Ricchezza fissa a '+fmt(w)+': utilità massima '+K('\\uu='+tn(U))+'.';nb.innerHTML='Utilità fissa a '+fmt(u)+': spesa minima '+K('\\ee='+tn(e))+'.';const st=Math.abs(e-w)<.02;o.innerHTML=st?bene('Stesso paniere')+': '+K('\\vv(\\pp,'+tn(w)+')='+tn(U))+' e '+K('\\ee(\\pp,'+tn(U)+')='+tn(w))+'. I due problemi sono uno il rovescio dell\'altro.':e<w?'Il secondo problema chiede poco: gli basta spendere '+fmt(e)+'. Alza l\'utilità richiesta.':'Il secondo problema chiede troppo: servono '+fmt(e)+'. Abbassa l\'utilità richiesta.';if(z)m(st&&Math.abs(w-6)<1e-9)}
    draw();
  })();
  /* Hicks e Slutsky a confronto, con il prezzo che si muove */
  (function(){
    const h=prendi('hicks8');if(!h)return;let q=4,c=1;const pl=plane(26,[0,12,24],'Effetto di un aumento del prezzo del bene 2, con e senza compensazione'),o=out(),N=['nessuna','Hicks: torna alla vecchia utilità','Slutsky: può ricomprare il vecchio paniere'],bs=N.map((t,i)=>{const b=btn(t);b.onclick=()=>{c=i;vi.add(i);draw(1)};return b}),vi=new Set();
    h.append(group('Quale compensazione gli dai?',bs),legend([[GRAY,'retta di partenza, prezzi (1, 1)','dash'],[GRN,'retta ai nuovi prezzi'],[BLUE,'curva di indifferenza di partenza'],['#fff','scelta di partenza','dot'],[PINK,'nuova scelta','dot']]),pl.svg,slider('nuovo prezzo del bene 2',1,6,.1,q,v=>{q=v;draw(1)}),o);const m=missione(h,'hicks','Con il bene 2 a prezzo 4, prova tutte e due le compensazioni e fermati su quella che costa meno.');
    function draw(z){bs.forEach((b,i)=>press(b,i===c));const w=c===0?12:c===1?12*Math.sqrt(q):6+6*q,b=[w/2,w/(2*q)],u=b[0]*b[1];pl.svg.innerHTML=pl.defs+pl.clip(pl.tri(1,q,w,GRN,.2)+pl.bline(1,1,12,GRAY,'stroke-dasharray="6 6"').replace('stroke-width="3"','stroke-width="2"')+pl.bline(1,q,w,GRN)+'<path d="'+pl.path(hyp(36,26))+'" fill="none" stroke="'+BLUE+'" stroke-width="3"/>')+pl.axes()+pl.dot([6,6],'#fff',9)+pl.dot(b,PINK,9);
      o.innerHTML='Ricchezza '+fmt(w)+', compra '+K('('+tn(b[0])+';\\,'+tn(b[1])+')')+' con utilità '+fmt(u)+'; prima era 36.<br>'+(q<1.05?'Il prezzo non è ancora cambiato.':c===0?male('È sceso di utilità')+': il prezzo più alto lo ha impoverito.':c===1?bene('Stessa curva di prima')+': gli bastano '+fmt(w-12)+' in più.'+(vi.has(2)?' Con Slutsky ne servivano '+fmt(6*q-6)+'.':''):'Gli servono '+fmt(w-12)+' in più. Potrebbe ricomprare (6; 6), ma sceglie altro e finisce '+bene('più in alto')+' di prima.');if(z)m(Math.abs(q-4)<1e-9&&vi.has(2)&&vi.has(1)&&c===1)}
    draw();
  })();
};
})();
