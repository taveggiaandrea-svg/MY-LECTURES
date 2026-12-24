/* ===== Comodità delle pagine delle lezioni =====
   Posizione lasciata, indice del corso, indice laterale e su telefono, stato della lezione, ripasso degli errori, figure da ingrandire e da rimettere a posto,
   scorciatoie da tastiera, link alle sezioni, copia del codice, domanda all'AI sul testo selezionato. I testi sono in TX (cerca.js).
   Tutto passa da APRI (a ogni apertura di una lezione) e AGG (a ogni quiz, esercizio o stella). */
const altoTop=()=>(document.querySelector('.top')||{offsetHeight:0}).offsetHeight;
/* titolo di una sezione senza il pulsante del link */
const tit=h=>{const c=h.cloneNode(true);c.querySelectorAll('.gancio').forEach(x=>x.remove());return c.innerHTML};
const etic=n=>{const l=byN(n);return (l.dataset.label||n)+' · '+l.dataset.title};
const icon2={freccia:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 7l5 5-5 5"/></svg>',
  grande:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>',
  capo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.3-5.2M5 4.5V8h3.5"/></svg>',
  copia:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6.7a2.2 2.2 0 0 0-2.2-2.2H6.7a2.2 2.2 0 0 0-2.2 2.2v6.6a2.2 2.2 0 0 0 2.2 2.2h1.8"/></svg>',
  ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};

/* ---------- dove si è arrivati: ultima lezione, sezioni viste e percentuale letta di ognuna; la legge anche la pagina iniziale («Riprendi») ---------- */
/* si rilegge ogni volta e si cambia solo la lezione aperta: due schede dello stesso corso non si cancellano il segno a vicenda. Valori rovinati valgono come assenti */
const DOVE=(()=>{const k='dove|'+materiaQui(),num=x=>typeof x==='number'&&isFinite(x)?x:0,ogg=x=>x&&typeof x==='object'&&!Array.isArray(x);
  const leggi=()=>{let d=null;try{d=JSON.parse(localStorage.getItem(k)||'null')}catch(e){}if(!ogg(d))d={};const l={};if(ogg(d.l))Object.keys(d.l).forEach(n=>{const o=d.l[n];if(ogg(o))l[n]={s:num(o.s),p:num(o.p),y:num(o.y),v:Array.isArray(o.v)?o.v.filter(x=>num(x)):[]}});
    return Object.assign(d,{n:num(d.n),t:num(d.t),l})};
  return {leggi,di:n=>leggi().l[n]||{s:0,p:0,y:0,v:[]},cambia(n,f){const d=leggi(),o=d.l[n]||(d.l[n]={s:0,p:0,y:0,v:[]});f(o,d);try{localStorage.setItem(k,JSON.stringify(d))}catch(e){}}}})();
/* sezione che si sta leggendo: l'ultima il cui titolo è passato sopra un terzo dello schermo (0 = prima del primo titolo) */
const sezOra=l=>{const y=window.innerHeight*.34;let s=0;titoli(l).forEach((h,i)=>{if(h.getBoundingClientRect().top<y)s=i+1});return s};
const segnaPosto=()=>{const l=aperta();if(!l||window.scrollY<260)return;const n=+l.dataset.n,s=sezOra(l),hs=titoli(l),H=document.documentElement.scrollHeight-window.innerHeight;
  DOVE.cambia(n,o=>{o.s=s;o.y=H>0?+(window.scrollY/H).toFixed(4):0;o.p=Math.max(o.p,Math.round(LETTO*100));const v=new Set(o.v);if(s)v.add(s);
    if(s&&LETTO>.995)hs.forEach((h,i)=>{if(h.getBoundingClientRect().top<window.innerHeight)v.add(i+1)});o.v=[...v]});
  segnaUltima(l);segnaViste(l)};
/* l'ultima lezione è quella in cui ci si è fermati (qualche secondo, o scorrendo), non una attraversata tornando indietro */
function segnaUltima(l){const n=+l.dataset.n;DOVE.cambia(n,(o,d)=>{const h=titoli(l)[o.s-1];Object.assign(d,{n,t:Date.now(),ti:etic(n),th:THUMB[n]||'',sz:h?h.textContent.trim():''})})}
/* una pagina che il browser prepara in background (l'altra lingua) non segna nulla finché non diventa visibile */
let ultT=0;const attendi=l=>{clearTimeout(ultT);if(document.prerendering){document.addEventListener('prerenderingchange',()=>attendi(aperta()),{once:true});return}
  if(!DOVE.leggi().t)segnaUltima(l);else ultT=setTimeout(()=>{if(aperta()===l)segnaUltima(l)},5000)};
function segnaViste(l){const o=DOVE.di(+l.dataset.n);l.querySelectorAll('.toc [data-sec]').forEach(a=>a.classList.toggle('vista',o.v.includes(+a.dataset.sec)))}
let postoT=0;window.addEventListener('scroll',()=>{clearTimeout(postoT);postoT=setTimeout(segnaPosto,300)},{passive:true});window.addEventListener('pagehide',segnaPosto);
const tornaQui=n=>{const y=DOVE.di(n).y||0;fermaA(()=>window.scrollTo({top:y*(document.documentElement.scrollHeight-window.innerHeight),behavior:'instant'}))};

/* ---------- apertura della lezione: disegno della miniatura sullo sfondo, durata, «riprendi da» ---------- */
APRI.push(n=>{const l=byN(n),hero=l.querySelector('section.hero'),col=hero&&hero.querySelector('.col');if(!col)return;
  const o=DOVE.di(n);attendi(l);
  if(!hero.querySelector('.hart')&&THUMB[n])hero.prepend(el('div','hart',THUMB[n]));
  if(!col.querySelector('.hmeta')){const m=el('p','hmeta'),w=(PRIMA[n].textContent.match(/\S+/g)||[]).length,v=l.querySelector('.lvid[data-video]');
    /* i ripassi fatti di domande non hanno un tempo di lettura che voglia dire qualcosa */
    let t=l.querySelector('.banca21')?'':'<span>'+metti(TX.minuti,{n:Math.max(5,Math.round(w/130/5)*5)})+'</span>';
    if(v)try{t+='<span>'+metti(TX.video,{n:Math.round(JSON.parse(v.dataset.video).ch.reduce((a,c)=>a+c[2],0)/60)})+'</span>'}catch(e){}
    m.innerHTML=t;const d=col.querySelector('.desc');(d||col.querySelector('h1')).after(m)}
  const vecchio=col.querySelector('.ripl');if(vecchio)vecchio.remove();
  if(o.s>1&&o.y&&titoli(l)[o.s-1]&&window.scrollY<200){const b=el('button','btn ripl','<span>'+TX.riprendi+' «<span>'+tit(titoli(l)[o.s-1])+'</span>»</span>'+icon2.freccia);b.type='button';b.onclick=()=>tornaQui(n);
    col.querySelector('.hmeta').after(b)}
  segnaViste(l)});

/* ---------- indice laterale (schermi larghi) ed elenco delle sezioni (telefono e finestre strette) ---------- */
(()=>{const r=el('nav','rail');r.setAttribute('aria-label',TX.sezioni);document.body.append(r);let hs=[],as=[],raf=0,ora=-1;
  const voci=l=>titoli(l).map((h,i)=>'<a href="#lezione-'+l.dataset.n+'/s'+(i+1)+'" data-go="'+l.dataset.n+'" data-sec="'+(i+1)+'"><i>'+(i+1)+'</i><span>'+tit(h)+'</span></a>').join('');
  APRI.push(n=>{const l=byN(n);hs=titoli(l);r.innerHTML=hs.length>1?voci(l):'';as=[...r.querySelectorAll('a')];ora=-1;go()});
  function paint(){raf=0;const l=aperta();if(!l||!as.length)return;const he=l.querySelector('section.hero');r.classList.toggle('su',he?he.getBoundingClientRect().bottom<altoTop()+40:true);
    const s=sezOra(l);if(s!==ora){ora=s;as.forEach((a,i)=>{if(i+1===s)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}}
  const go=()=>{if(!raf)raf=requestAnimationFrame(paint)};window.addEventListener('scroll',go,{passive:true});window.addEventListener('resize',go);
  let d=null;const apri=()=>{const l=aperta();if(!d){d=foglio('fsez',TX.sezioni);d.corpo.addEventListener('click',e=>{if(e.target.closest('a'))d.close()})}
    d.corpo.innerHTML='<div class="sez">'+voci(l)+'</div>';const s=sezOra(l),a=d.corpo.querySelectorAll('a');const o=DOVE.di(+l.dataset.n);a.forEach((x,i)=>{if(i+1===s)x.setAttribute('aria-current','true');x.classList.toggle('vista',o.v.includes(i+1))});d.showModal();if(a[s-1])a[s-1].focus()};
  document.querySelector('.prog').addEventListener('click',apri);apriSezioni=apri})();
var apriSezioni;

/* ---------- stato: che cosa manca nella lezione, in fondo, e pulsante che ci porta ---------- */
/* quiz, esercizi e missioni ancora aperti, nell'ordine della pagina; la sfida conta se fra le stelle della lezione ce n'è una sua non ancora presa */
const daFare=l=>{const sf=(STELLE[+l.dataset.n]||[]).some(k=>k.startsWith('sfida|')&&!haStella(k));
  return [...l.querySelectorAll('[data-quiz] .q,.exbox,.mis,.labtag')].filter(x=>x.offsetParent&&(x.classList.contains('q')?!x.querySelector('.btn.right')||x.querySelector('.btn.wrong'):x.classList.contains('exbox')?!x.classList.contains('done'):x.classList.contains('mis')?!x.classList.contains('got'):sf&&x.querySelector('.sfok:empty')))};
const vaiA=x=>{const h=x.closest('.stage')||x,r=h.getBoundingClientRect(),v=window.innerHeight-altoTop();window.scrollTo({top:window.scrollY+r.top-altoTop()-Math.max(18,(v-r.height)/2),behavior:quieto()?'instant':'smooth'});x.classList.remove('eccolo');void x.offsetWidth;x.classList.add('eccolo')};
const contaCorso=()=>{let a=0,b=0,c=0,d=0;lessons.forEach(l=>{const s=statoLezione(l),t=stelleDi(+l.dataset.n);a+=s.ok;b+=s.tot;c+=t.ok;d+=t.tot});return {a,b,c,d}};
function finale(){const l=aperta(),nav=l&&l.querySelector('.navend');if(!nav)return;const q=statoLezione(l),s=stelleDi(+l.dataset.n);if(!q.tot&&!s.tot)return;
  let f=l.querySelector('.fine');if(!f){f=el('div','fine');nav.before(f);f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.f==='p'){const x=daFare(aperta())[0];if(x)vaiA(x)}else ripasso()})}
  const tutto=q.ok===q.tot&&s.ok===s.tot,sb=errori().length,anello=(p,c)=>'<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-opacity=".16" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" style="stroke:'+c+'" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="'+Math.max(.01,p*100)+' 100" transform="rotate(-90 22 22)"'+(p?'':' stroke-opacity="0"')+'/></svg>';
  f.classList.toggle('piena',tutto);
  f.innerHTML='<b class="fit">'+(tutto?'★ '+TX.completa:TX.fineT)+'</b><div class="fir">'+(q.tot?'<span class="fia">'+anello(q.ok/q.tot,'var(--green)')+'<span>'+metti(TX.fine1,{a:q.ok,b:q.tot})+'</span></span>':'')+(s.tot?'<span class="fia">'+anello(s.ok/s.tot,'var(--yellow)')+'<span>'+metti(TX.fine2,{c:s.ok,d:s.tot})+'</span></span>':'')+'</div>'+
    (tutto&&!sb?'':'<div class="fib">'+(tutto?'':'<button type="button" class="btn solid" data-f="p">'+TX.prossimo+'</button>')+(sb?'<button type="button" class="btn" data-f="r">'+TX.ripassa+' ('+sb+')</button>':'')+'</div>')}
/* sotto il quiz finale: quante giuste, quante restano, e il modo di rifarlo */
function sommaQuiz(){const l=aperta();if(!l)return;l.querySelectorAll('.quiz:not(.inq)').forEach(r=>{const f=QZ[r.dataset.quiz];if(!f||!r.querySelector('.q'))return;const Q=[...r.querySelectorAll('.q')],fatte=Q.filter(q=>q.classList.contains('done')).length;
    let s=r.querySelector('.qsum');if(!fatte){if(s)s.remove();return}if(!s){s=el('div','qsum');r.append(s)}
    const ok=Q.filter(q=>q.querySelector('.btn.right')&&!q.querySelector('.btn.wrong')).length;
    s.innerHTML='<span><b>'+metti(TX.somma,{a:ok,b:Q.length})+'</b>'+(fatte<Q.length?', '+metti(TX.sommaDa,{n:Q.length-fatte}):'')+'</span>';const b=el('button','rev',TX.rifai);b.type='button';s.append(b);
    b.onclick=()=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent=TX.rifaiOk;setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent=TX.rifai}},4000);return}
      chiaviQuiz(r).forEach(([k])=>{try{localStorage.removeItem(k)}catch(e){}});rifaiQuiz(r);vaiA(r.querySelector('.q'));progresso()}})}
const rifaiQuiz=r=>{const f=QZ[r.dataset.quiz];if(!f)return;r.innerHTML='';quiz(r,f());renderMath(r)};
AGG.push(finale,sommaQuiz);APRI.push(finale,sommaQuiz);

/* ---------- ripasso degli errori: tutte le domande del corso con una risposta sbagliata, una alla volta ---------- */
function errori(){const R=[];lessons.forEach(l=>l.querySelectorAll('[data-quiz]').forEach(r=>chiaviQuiz(r).forEach(([chiave,a],i)=>{let v=null;try{v=localStorage.getItem(chiave)}catch(e){}if(v!==null&&+v!==a)R.push({n:+l.dataset.n,r,i,chiave})})));return R}
let fRip=null;
function ripasso(){if(!fRip){fRip=foglio('frip',TX.ripT);fRip.addEventListener('close',()=>{/* i quiz già aperti nelle lezioni si aggiornano alla nuova risposta */
      if(fRip.toccati)fRip.toccati.forEach(r=>{if(r.querySelector('.q'))rifaiQuiz(r)});fRip.toccati=new Set();progresso()})}
  fRip.toccati=new Set();const L=errori(),c=fRip.corpo;let k=0;
  function mostra(){c.innerHTML='';if(k>=L.length){c.append(el('p','cv',L.length?TX.ripFine:TX.ripNo));return}
    const {n,r,i,chiave}=L[k],q=QZ[r.dataset.quiz]()[i],w=el('div','quiz inq ripq');w.dataset.quiz=r.dataset.quiz;c.append(el('p','rih','<span>'+etic(n)+'</span><span>'+metti(TX.ripRim,{n:L.length-k})+'</span>'),w);
    /* la domanda parte senza la risposta sbagliata, che resta salvata finché non si risponde di nuovo */
    let v=null;try{v=localStorage.getItem(chiave);localStorage.removeItem(chiave)}catch(e){}
    quiz(w,[q]);const box=w.querySelector('.q'),salva=x=>{try{localStorage.setItem(chiave,x)}catch(e){}};salva(v);const kk=quizKey(w,0,q),pul=()=>{if(kk!==chiave)try{localStorage.removeItem(kk)}catch(e){}};
    renderMath(w);const piede=el('div','ctl rib'),av=btn(TX.ripSalta),lk=btn(TX.ripVai);lk.classList.add('ghost');piede.append(av,lk);c.append(piede);
    w.querySelector('.chk').addEventListener('click',()=>{let x=null;try{x=localStorage.getItem(kk)}catch(e){}if(x!==null&&kk!==chiave){salva(x);pul()}if(box.classList.contains('done')){fRip.toccati.add(r);av.textContent=TX.ripAvanti;av.classList.add('solid')}});
    av.onclick=()=>{k++;mostra();c.scrollTop=0};lk.onclick=()=>{fRip.close();vai(n);setTimeout(()=>{const x=r.querySelectorAll('.q')[i];if(x)vaiA(x)},80)}}
  mostra();fRip.showModal()}

/* ---------- indice del corso: tutte le lezioni con miniatura e progressi ---------- */
(()=>{const b=document.getElementById('idxb');if(!b)return;let d=null;
  const corto=n=>{const a=links.find(x=>+x.dataset.go===n);return a?a.textContent.trim():etic(n)};
  APRI.push(n=>{b.querySelector('.idxt').textContent=corto(n);b.title=TX.indice+' ( I )'});
  function apri(){if(!d){d=foglio('fidx',TX.indice);d.corpo.addEventListener('click',e=>{if(e.target.closest('a[data-go]'))d.close()})}
    const ora=+aperta().dataset.n,segni=DOVE.leggi().l,T=contaCorso(),sb=errori().length;let parte=null;
    const g=lessons.map(l=>{const n=+l.dataset.n,q=statoLezione(l),s=stelleDi(n),o=segni[n]||{p:0},tot=q.tot+s.tot,p=tot?(q.ok+s.ok)/tot:0,fatto=tot&&p===1;let st='';
      if(l.dataset.docente&&l.dataset.docente!==parte){parte=l.dataset.docente;st='<h3 class="icp">'+fill(UI.partNav,{p:l.dataset.parte||1,d:parte})+'</h3>'}
      const nota=fatto?TX.completa:(q.ok||s.ok)?[q.tot?q.ok+'/'+q.tot+' '+TX.quiz:'',s.tot?s.ok+'/'+s.tot+' '+TX.stelle:''].filter(Boolean).join(' · '):o.p?metti(TX.letta,{p:Math.max(1,o.p)}):TX.nuova;
      return st+'<a class="ic'+(fatto?' fatta':'')+'" href="#lezione-'+n+'" data-go="'+n+'"'+(n===ora?' aria-current="page"':'')+'><span class="th" aria-hidden="true">'+(THUMB[n]||'')+(fatto?'<i class="ick">'+icon2.ok+'</i>':'')+'</span>'+
        '<span class="ict"><b><i>'+(l.dataset.label||n)+'</i> '+l.dataset.title+'</b><small>'+(n===ora?TX.qui+' · ':'')+nota+'</small></span><span class="icb"><i style="width:'+Math.round(p*100)+'%"></i></span></a>'}).join('');
    d.corpo.innerHTML=(T.b?'<p class="ics"><span>'+metti(TX.indice1,T)+'</span>'+(T.d?'<span>'+metti(TX.indice2,T)+'</span>':'')+'</p>':'')+'<div class="icg">'+g+'</div>';
    /* lezioni che esistono solo nell'altra lingua: gli stessi link della barra */
    const X=[...document.querySelectorAll('.top nav a.xlang')];if(X.length){d.corpo.append(el('h3','icp',X[0].title));const w=el('div','icx');X.forEach(a=>{const c=a.cloneNode(true);c.className='btn';w.append(c)});d.corpo.append(w)}
    const f=el('div','icf'),az=(t,fn,cls)=>{const x=btn(t);if(cls)x.classList.add(cls);x.onclick=()=>{d.close();fn()};f.append(x);return x};
    if(T.b)az(TX.ripassa+(sb?' ('+sb+')':''),ripasso,sb?'solid':0);az(TX.scarica,scaricaMd).title=TX.scaricaT;if(matchMedia('(pointer:fine)').matches)az(TX.tasti,apriTasti);
    const a=el('a','btn',TX.corsi);a.href=RADICE||'./';f.append(a);d.corpo.append(f);
    d.showModal();const c=d.corpo.querySelector('[aria-current]');if(c){c.scrollIntoView({block:'center'});c.focus({preventScroll:true})}}
  b.onclick=apri;apriIndice=apri})();
var apriIndice;

/* ---------- figure: ingrandisci e rimetti com'era ----------
   «Ingrandisci» sposta il riquadro in primo piano e lo ingrandisce con una trasformazione: cursori e trascinamenti continuano a funzionare, perché misurano il disegno sullo schermo.
   «Rimetti com'era» rimonta la lezione su una copia pulita, ne prende la stessa figura e la scambia con quella toccata; compare dopo il primo gesto. */
(()=>{let su=null;
  const vel=el('dialog','velo'),cap=el('div','velc'),x=el('button','fgx',icona.x),sc=el('div','vels'),z=el('div','velz');x.type='button';x.setAttribute('aria-label',TX.chiudi);vel.setAttribute('aria-label',TX.ingrandisci);sc.append(z);vel.append(sc,cap,x);document.body.append(vel);
  /* schermo largo: si ingrandisce quanto basta a riempirlo; un riquadro già alto quanto lo schermo cresce di un terzo e si scorre.
     Schermo stretto: si monta largo 640 px, con le scritte leggibili, e si scorre di lato */
  function misura(nuovo){if(!su)return;const {st,w}=su;if(!w)return;if(nuovo){const W=sc.clientWidth-24,h=st.offsetHeight,lib=b=>{sc.style.bottom=b+'px';return Math.min(W/w,(sc.clientHeight-8)/h)};
      /* la didascalia resta solo se accanto a lei il riquadro cresce davvero */
      cap.hidden=false;let f=lib(cap.offsetHeight+22);if(f<1.2){cap.hidden=true;f=lib(14)}su.k=Math.min(W/w,f>=1.2?Math.min(f,2.4):1.3)}
    st.style.transform='scale('+su.k+')';z.style.width=w*su.k+'px';z.style.height=st.offsetHeight*su.k+'px'}
  const ro=window.ResizeObserver?new ResizeObserver(()=>misura(false)):null;
  /* chiudi rimette subito il riquadro nella pagina; Esc chiude la finestra da solo e passa di qui con l'evento close */
  function chiudi(){if(!su)return;const {st,buco,b}=su;su=null;if(ro)ro.disconnect();buco.replaceWith(st);st.classList.remove('insu','largo');st.style.removeProperty('width');st.style.removeProperty('transform');z.removeAttribute('style');delete z.dataset.fig;if(vel.open)vel.close();b.focus({preventScroll:true})}
  function apri(fig,b){const st=fig.querySelector('.stage');if(!st||su)return;const w=st.offsetWidth,h=st.offsetHeight,stretto=window.innerWidth<=760,buco=el('div'),fc=fig.querySelector('figcaption');buco.style.cssText='height:'+h+'px;width:100%';
    st.replaceWith(buco);z.append(st);if(fig.dataset.fig)z.dataset.fig=fig.dataset.fig;cap.hidden=false;sc.removeAttribute('style');cap.innerHTML=stretto?TX.scorri:fc?fc.innerHTML:'';vel.showModal();su={st,buco,b,w:stretto?0:w,k:1};
    if(stretto){st.classList.add('largo');sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2}else{st.classList.add('insu');st.style.width=w+'px';misura(true)}
    sc.scrollTop=0;if(ro)ro.observe(st);x.focus({preventScroll:true})}
  let giu=null;vel.addEventListener('pointerdown',e=>{giu=e.target});x.onclick=chiudi;vel.addEventListener('close',chiudi);vel.addEventListener('click',e=>{if(e.target===giu&&(e.target===vel||e.target===cap||e.target===sc))chiudi()});window.addEventListener('resize',()=>misura(true));
  /* si cambia lezione con la figura in primo piano (Indietro): prima torna al suo posto */
  APRI.push(chiudi);
  function capo(fig){const art=fig.closest('.lesson'),n=+art.dataset.n,k=[...art.querySelectorAll('figure')].indexOf(fig),y=window.scrollY,c=PRIMA[n].cloneNode(true),film=[...art.querySelectorAll('video')].filter(v=>!v.paused);
    /* figure legate (una muove l'altra): data-lega="nome" sullo stesso gruppo, si rimettono a posto insieme */
    const g=fig.dataset.lega,K=[...art.querySelectorAll('figure')].map((f,i)=>i===k||(g&&f.dataset.lega===g)?i:-1).filter(i=>i>=0);
    art.replaceWith(c);try{monta(n,c)}catch(e){console.error(e)}const nuove=[...c.querySelectorAll('figure')];c.replaceWith(art);const vecchie=[...art.querySelectorAll('figure')];
    K.forEach(i=>{if(nuove[i]&&vecchie[i]){vecchie[i].replaceWith(nuove[i]);arnesi(nuove[i]);nuove[i].querySelectorAll('input[type=range]').forEach(vesti)}});allinea(art);window.scrollTo({top:y,behavior:'instant'});film.forEach(v=>v.play().catch(()=>{}));const b=nuove[k]&&nuove[k].querySelector('.arn button');if(b)b.focus({preventScroll:true})}
  /* su schermi stretti «ingrandisci» compare solo dove le scritte del disegno sono piccole: si misura quando la figura entra nello schermo */
  const piccole=f=>[...f.querySelectorAll('.stage svg text')].some(t=>{const m=t.getScreenCTM();return m&&t.textContent.trim()&&parseFloat(getComputedStyle(t).fontSize)*Math.hypot(m.a,m.b)<9.2&&t.getBoundingClientRect().width});
  const occhio=window.IntersectionObserver?new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&window.innerWidth<=760)e.target.classList.toggle('minuta',piccole(e.target))})):null;
  function arnesi(fig){const st=fig.querySelector(':scope > .stage');if(!st||fig.querySelector(':scope > .arn')||st.querySelector('.sqlx,.ptu,.banca21')||st.classList.contains('sqlx'))return;
    const a=el('div','arn'),r=el('button','',icon2.capo),g=el('button','gr',icon2.grande);r.type=g.type='button';r.title=TX.ricomincia;g.title=TX.ingrandisci;r.setAttribute('aria-label',TX.ricomincia);g.setAttribute('aria-label',TX.ingrandisci);r.hidden=true;
    a.append(r,g);fig.prepend(a);g.onclick=()=>apri(fig,g);if(occhio)occhio.observe(fig);r.onclick=()=>capo(fig);
    const tocca=e=>{if(e.target.closest('.arn'))return;if(e.type==='pointerdown'&&!e.target.closest('button,input,svg,canvas,[data-t]'))return;r.hidden=false};
    ['pointerdown','input','keydown'].forEach(t=>st.addEventListener(t,e=>{if(t==='keydown'&&!/^(Arrow|Enter| )/.test(e.key))return;if(st.querySelector('button,input,[style*="cursor"],[style*="touch-action"],.hd,.tocca,[data-t],canvas'))tocca(e)}))}
  APRI.push(n=>byN(n).querySelectorAll('figure').forEach(arnesi))})();

/* ---------- cursori: la parte già percorsa si colora; il valore cambia anche dal codice, quindi si ascolta la proprietà ---------- */
const VAL=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
function vesti(i){if(i.vestito)return;i.vestito=true;const p=()=>{const a=+i.min||0,b=i.max===''?100:+i.max;i.style.setProperty('--p',(b>a?Math.max(0,Math.min(1,(+VAL.get.call(i)-a)/(b-a)))*100:0)+'%')};
  Object.defineProperty(i,'value',{configurable:true,get(){return VAL.get.call(this)},set(v){VAL.set.call(this,v);p()}});i.addEventListener('input',p);p()}
APRI.push(n=>{const l=byN(n);l.querySelectorAll('input[type=range]').forEach(vesti);if(!l.guarda){l.guarda=new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(x=>{if(x.nodeType===1){if(x.matches('input[type=range]'))vesti(x);else x.querySelectorAll('input[type=range]').forEach(vesti)}})));l.guarda.observe(l,{childList:true,subtree:true})}});

/* cursori uno sotto l'altro: le etichette occupano la stessa larghezza, così i binari cominciano allineati */
function allinea(radice){if(window.innerWidth<=640)return;const G=new Map();radice.querySelectorAll('.stage label.sl').forEach(l=>{const s=l.firstElementChild;if(!s||s.tagName!=='SPAN'||!l.offsetWidth)return;const k=l.parentNode;if(!G.has(k))G.set(k,[]);G.get(k).push([l,s])});
  G.forEach(v=>{if(v.length<2)return;v.forEach(([l])=>l.style.removeProperty('--lw'));v.forEach(([l,s])=>{s.style.width='max-content'});const w=Math.max(...v.map(([,s])=>s.offsetWidth)),L=v[0][0].offsetWidth;v.forEach(([,s])=>s.style.removeProperty('width'));
    v.forEach(([l])=>l.style.setProperty('--lw',Math.ceil(Math.min(w+1,L*.46))+'px'))})}
APRI.push(n=>{allinea(byN(n));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>allinea(byN(n)))});

/* ---------- titoli con il link da copiare, codice da copiare ---------- */
const copia=(t,msg)=>{const ok=()=>avviso(msg);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>{});else{const a=el('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()}};
APRI.push(n=>{const l=byN(n);if(l.dataset.ganci)return;l.dataset.ganci=1;
  titoli(l).forEach((h,i)=>{const b=el('button','gancio');b.type='button';b.title=TX.copiaLink;b.setAttribute('aria-label',TX.copiaLink);b.onclick=()=>copia(location.href.split('#')[0]+'#lezione-'+n+'/s'+(i+1),TX.copiato);h.append(b)});
  l.querySelectorAll('pre.code').forEach(p=>{const w=el('div','codw'),b=el('button','codb',icon2.copia);b.type='button';b.title=TX.copiaCod;b.setAttribute('aria-label',TX.copiaCod);b.onclick=()=>copia(p.textContent.replace(/\n+$/,'')+'\n',TX.codCopiato);p.replaceWith(w);w.append(p,b)})});

/* ---------- testo selezionato: un pulsante porta il passaggio nella domanda all'AI ---------- */
(()=>{const b=el('button','btn solid selai',TX.aiSel);b.type='button';b.hidden=true;document.body.append(b);let t=0;
  /* le formule selezionate tornano in LaTeX, altrimenti il testo copiato avrebbe i simboli ripetuti */
  const testoSel=s=>{const d=el('div');d.append(s.getRangeAt(0).cloneContents());d.querySelectorAll('.katex').forEach(k=>{const a=k.querySelector('annotation');k.replaceWith(a?'\\('+a.textContent+'\\)':'')});d.querySelectorAll('button,svg').forEach(x=>x.remove());return d.textContent.replace(/\s+/g,' ').trim()};
  const vedi=()=>{const s=getSelection(),l=aperta();if(!s||s.isCollapsed||!s.rangeCount||!l||!l.contains(s.anchorNode)||!l.contains(s.focusNode)){b.hidden=true;return}
    const c=s.getRangeAt(0).commonAncestorContainer,e=c.nodeType===1?c:c.parentElement;if(e.closest('.stage,input,textarea,button')||s.toString().trim().length<8){b.hidden=true;return}
    const R=s.getRangeAt(0).getClientRects(),r=R[R.length-1];if(!r||r.bottom<altoTop()||r.top>window.innerHeight){b.hidden=true;return}b.hidden=false;b.style.left=Math.min(window.innerWidth-b.offsetWidth-24,Math.max(10,r.right-b.offsetWidth/2))+'px';b.style.top=Math.min(window.innerHeight-56,r.bottom+10)+'px'};
  document.addEventListener('selectionchange',()=>{clearTimeout(t);t=setTimeout(vedi,260)});window.addEventListener('scroll',()=>{if(!b.hidden)vedi();clearTimeout(t);t=setTimeout(vedi,180)},{passive:true});
  b.addEventListener('pointerdown',e=>e.preventDefault());b.onclick=()=>{const q=testoSel(getSelection());b.hidden=true;getSelection().removeAllRanges();chiediAI(metti(TX.aiCita,{t:q.length>600?q.slice(0,600)+'…':q}))}})();

/* ---------- tastiera ---------- */
var apriTasti=(()=>{let d=null;return ()=>{if(!d){d=foglio('ftas',TX.tasti);d.corpo.innerHTML='<dl class="tas">'+TX.tastiL.map(([k,t])=>'<dt>'+k.split(' ').map(x=>'<kbd>'+x+'</kbd>').join(' ')+'</dt><dd>'+t+'</dd>').join('')+'</dl>'}d.showModal()}})();
document.addEventListener('keydown',e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||inScrittura(e)||occupato())return;
  const k=e.key.toLowerCase(),i=NUMS.indexOf(+aperta().dataset.n);
  if(k==='arrowright'||k==='arrowleft'){/* le frecce servono anche alle figure, ai cursori e al video: lì non cambiano lezione */
    if(e.shiftKey||e.target.closest&&e.target.closest('.stage,.lv,input,.askp,.scroll,pre,.quiz,.exbox'))return;const n=NUMS[i+(k==='arrowright'?1:-1)];if(n!==undefined){e.preventDefault();vai(n)}return}
  const f={i:apriIndice,s:apriSezioni,'?':apriTasti,a:()=>chiediAI(),t:()=>document.getElementById('tog').click()}[k];if(f&&!e.repeat){e.preventDefault();f()}});

/* la lezione già aperta da boot.js */
(()=>{const n=+aperta().dataset.n,h=leggiHash();APRI.forEach(f=>{try{f(n)}catch(e){console.error(e)}});if(h&&h.qui){tornaQui(n);try{history.replaceState(history.state,'','#lezione-'+n)}catch(e){}}})();
