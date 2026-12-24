/* ===== Fogli e ricerca, in tutte le pagine =====
   foglio(classe, titolo) prepara una finestra che si apre sopra la pagina (<dialog>: Esc, sfondo e fuoco li gestisce il browser).
   La ricerca legge i file cerca/<materia>.json scritti da build.py (titoli e testo di ogni sezione), solo quando si apre: prima la materia aperta, poi le altre.
   TX sono i testi di queste parti e di comodi.js nelle due lingue; quelli delle lezioni stanno in UI (core.js). */
const TX=document.documentElement.lang==='en'?{
  chiudi:'Close',cerca:'Search',cercaPh:'Search a topic, a word, a lesson',cercaNo:'Nothing found. Try with fewer words.',cercaEs:'For example',cercaAsp:'Loading the lessons…',cercaErr:'The search index did not load. Check the connection and try again.',cercaTasti:'↑ ↓ to move, Enter to open',
  indice:'Course index',indice1:'Right answers: {a} of {b}',indice2:'Stars: {c} of {d}',qui:'You are here',completa:'Completed',quiz:'quizzes',stelle:'stars',nuova:'Not opened yet',letta:'{p}% read',
  scarica:'Download the lessons',scaricaT:'Text and quizzes in Markdown, for example for NotebookLM',tasti:'Keyboard shortcuts',corsi:'All the courses',ripassa:'Review mistakes',
  sezioni:'In this lesson',riprendi:'Resume from',minuti:'about {n} min of reading',video:'video {n} min',
  ingrandisci:'Enlarge the figure',ricomincia:'Reset the figure',
  scorri:'Scroll sideways to see all of it',
  copiato:'Link copied',copiaLink:'Copy the link to this section',copiaCod:'Copy the code',codCopiato:'Code copied',
  fineT:'Where you are',fine1:'Quizzes and exercises: {a} of {b}',fine2:'Stars: {c} of {d}',prossimo:'Go to the next thing to do',
  rifai:'Redo the quiz',rifaiOk:'Tap again to clear your answers',somma:'Right: {a} of {b}',sommaDa:'{n} still to do',
  ripT:'Review your mistakes',ripNo:'No mistakes to review in this course. Answer some quizzes: the ones you get wrong will show up here.',ripFine:'All done. The mistakes you corrected now count as solved.',ripRim:'{n} to go',ripVai:'Open the lesson',ripAvanti:'Next question',ripSalta:'Skip',
  aiSel:'Ask AI',aiRapide:['Explain it more simply','Give me an example with numbers','Quiz me on this lesson'],aiCita:'About this passage: «{t}»\n',
  tastiL:[['← →','previous and next lesson'],['I','course index'],['/','search'],['S','sections of this lesson'],['A','ask AI'],['T','light or dark theme'],['Esc','close'],['?','this list']],
}:{
  chiudi:'Chiudi',cerca:'Cerca',cercaPh:'Cerca un argomento, una parola, una lezione',cercaNo:'Nessun risultato. Prova con meno parole.',cercaEs:'Per esempio',cercaAsp:'Carico le lezioni…',cercaErr:'L\'indice della ricerca non si è caricato. Controlla la connessione e riprova.',cercaTasti:'↑ ↓ per spostarti, Invio per aprire',
  indice:'Indice del corso',indice1:'Risposte giuste: {a} su {b}',indice2:'Stelle: {c} su {d}',qui:'Sei qui',completa:'Completata',quiz:'quiz',stelle:'stelle',nuova:'Ancora da aprire',letta:'letta al {p}%',
  scarica:'Scarica le lezioni',scaricaT:'Testo e quiz in Markdown, per esempio per NotebookLM',tasti:'Scorciatoie da tastiera',corsi:'Tutti i corsi',ripassa:'Ripassa gli errori',
  sezioni:'In questa lezione',riprendi:'Riprendi da',minuti:'circa {n} min di lettura',video:'video di {n} min',
  ingrandisci:'Ingrandisci la figura',ricomincia:'Rimetti la figura com\'era',
  scorri:'Scorri di lato per vederla tutta',
  copiato:'Link copiato',copiaLink:'Copia il link a questa sezione',copiaCod:'Copia il codice',codCopiato:'Codice copiato',
  fineT:'A che punto sei',fine1:'Quiz ed esercizi: {a} su {b}',fine2:'Stelle: {c} su {d}',prossimo:'Vai alla prossima cosa da fare',
  rifai:'Rifai il quiz da capo',rifaiOk:'Tocca ancora per azzerare le risposte',somma:'Giuste: {a} su {b}',sommaDa:'{n} ancora da fare',
  ripT:'Ripassa gli errori',ripNo:'Nessun errore da ripassare in questo corso. Rispondi ai quiz delle lezioni: quelli sbagliati compariranno qui.',ripFine:'Finito. Gli errori che hai corretto ora contano come risolti.',ripRim:'ancora {n}',ripVai:'Apri la lezione',ripAvanti:'Prossima domanda',ripSalta:'Salta',
  aiSel:'Chiedi all\'AI',aiRapide:['Spiegamelo più semplice','Fammi un esempio con i numeri','Interrogami su questa lezione'],aiCita:'Su questo passaggio: «{t}»\n',
  tastiL:[['← →','lezione precedente e successiva'],['I','indice del corso'],['/','cerca'],['S','sezioni di questa lezione'],['A','chiedi all\'AI'],['T','tema chiaro o scuro'],['Esc','chiudi'],['?','questo elenco']],
};
const metti=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
const quieto=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return true}};
const nodoC=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
const sicuro=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const icona={x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  lente:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.2 4.2"/></svg>'};
function foglio(cls,titolo){
  const d=nodoC('dialog','foglio '+cls),h=nodoC('div','fgh'),x=nodoC('button','fgx',icona.x),c=nodoC('div','fgc');
  x.type='button';x.setAttribute('aria-label',TX.chiudi);h.append(nodoC('b','',titolo),x);d.append(h,c);d.setAttribute('aria-label',titolo);
  /* un tocco sullo sfondo chiude, ma solo se è anche cominciato lì (chi seleziona un testo può finire fuori) */
  let giu=null;d.addEventListener('pointerdown',e=>{giu=e.target});x.onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d&&giu===d)d.close()});document.body.append(d);
  d.corpo=c;d.testa=h;return d}
/* percorso della radice del sito, preso dal foglio di stile comune */
const RADICE=(()=>{const l=[...document.querySelectorAll('link[rel=stylesheet]')].find(l=>/assets\/style\.css/.test(l.getAttribute('href')||''));return l?l.getAttribute('href').replace(/assets\/style\.css.*$/,''):''})();

const cercaApri=(()=>{
  let d=null,inp,lista,dati=[],stato='no';
  const norma=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’`]/g,"'");
  const qui=location.pathname.split('/').filter(Boolean)[0]||'',lingua=document.documentElement.lang;
  /* di ogni materia la lingua scelta l'ultima volta (della materia aperta quella della pagina), più le lezioni che esistono solo nella lingua principale */
  const file=()=>{const per={};CERCA.forEach(([f,m,l])=>(per[m]=per[m]||[]).push([f,l]));
    return Object.keys(per).map(m=>{let v=null;try{v=m===qui?lingua:localStorage.getItem('lingua-'+m)}catch(e){}return [m,(per[m].find(x=>x[1]===v)||per[m][0])[0],per[m][0][0]]}).sort((a,b)=>(b[0]===qui)-(a[0]===qui))};
  const prendi=async f=>{const r=await fetch(RADICE+'cerca/'+f+'.json');if(!r.ok)throw 0;const j=await r.json();return {j,L:j.l.map(([n,e,t,s])=>({n,e,t,nt:norma(t),s:s.map(([h,x])=>({h,x,nh:norma(h),nx:norma(x)}))}))}};
  async function carica(){if(stato!=='no')return;stato='carico';let ok=0;
    await Promise.all(file().map(async([m,f,base],i)=>{try{const D=await prendi(f);dati[2*i]=D;ok++;disegna();
      if(base!==f){const B=await prendi(base);B.L=B.L.filter(l=>!D.L.some(x=>x.n===l.n));dati[2*i+1]=B;disegna()}}catch(e){}}));
    stato=ok?'si':'no';disegna()}
  /* parole cercate: senza articoli e preposizioni con l'apostrofo («dell'equivalente» vale «equivalente») */
  const parole=q=>[...new Set(norma(q).split(/\s+/).map(w=>w.replace(/^[a-z]{1,5}'(?=..)/,'').replace(/^'+|'+$/g,'')).filter(Boolean))];
  const inizio=(t,w)=>{let i=t.indexOf(w);while(i>0&&/[a-z0-9]/.test(t[i-1]))i=t.indexOf(w,i+1);return i};
  function trova(q){const W=parole(q),F=W.join(' '),R=[];if(!W.length)return R;
    /* «lezione 4»: la lezione con quel numero, prima quella del corso aperto */
    const N=norma(q).trim().match(/^(?:lezione|lesson|lez\.?)\s*(\d+)$/);if(N){dati.forEach((D,k)=>D&&D.L.forEach(l=>{if(l.n===+N[1])R.push({D,l,s:0,p:(D.j.m===qui?9e3:0)-k})}));return R.sort((a,b)=>b.p-a.p)}
    
    dati.forEach((D,k)=>{if(!D)return;const mio=D.j.m===qui?4:0;D.L.forEach(l=>{
      if(W.every(w=>inizio(l.nt,w)>=0))R.push({D,l,s:0,p:30+mio+(l.nt.startsWith(F)?6:0)});
      l.s.forEach((s,i)=>{let p=mio;for(const w of W){const a=inizio(s.nh,w)>=0,b=inizio(s.nx,w)>=0;if(!a&&!b)return;p+=(a?12:0)+(b?1+Math.min(4,s.nx.split(w).length-1)*.6:0)}
        if(s.nh.includes(F))p+=10;if(W.length>1&&s.nx.includes(F))p+=9;R.push({D,l,s:i,p,w:s.nx.includes(F)?F:W[0]})})})});
    return R.sort((a,b)=>b.p-a.p).slice(0,40)}
  const evid=(t,W)=>{const n=norma(t),m=[];W.forEach(w=>{let i=-1;while((i=n.indexOf(w,i+1))>=0)if(!i||!/[a-z0-9]/.test(n[i-1]))m.push([i,i+w.length])});
    m.sort((a,b)=>a[0]-b[0]);let o='',at=0;m.forEach(([a,b])=>{if(a<at)return;o+=sicuro(t.slice(at,a))+'<mark>'+sicuro(t.slice(a,b))+'</mark>';at=b});return o+sicuro(t.slice(at))};
  function pezzo(s,w){const i=Math.max(0,inizio(s.nx,w));let a=Math.max(0,i-60);if(a){const k=s.x.indexOf(' ',a);a=k<0||k>i?a:k+1}return (a?'… ':'')+s.x.slice(a,a+170).trim()+(a+170<s.x.length?' …':'')}
  function disegna(){const q=inp.value.trim();
    if(!q){lista.innerHTML='<div class="cv"><span>'+TX.cercaEs+'</span>'+ESEMPI.map(x=>'<button type="button" class="btn">'+x+'</button>').join('')+'</div>';return}
    const W=parole(q),R=trova(q);
    if(!R.length){lista.innerHTML='<p class="cv">'+(stato==='si'?TX.cercaNo:stato==='no'?TX.cercaErr:TX.cercaAsp)+'</p>';return}
    lista.innerHTML=R.map(({D,l,s,w})=>{const S=l.s[s],h=S.h;
      return '<a class="rr" style="--acc:var(--'+D.j.col+')" href="'+RADICE+D.j.u+'#lezione-'+l.n+(s?'/s'+s:'')+'" data-u="'+D.j.u+'" data-l="'+l.n+'" data-s="'+s+'"><span class="rc">'+sicuro(D.j.c)+'</span>'+
        '<span class="rx"><b>'+sicuro(l.e)+' · '+evid(l.t,W)+'</b>'+(h?'<span class="rs">'+evid(h,W)+'</span>':'')+(S.x?'<span class="rt">'+evid(w?pezzo(S,w):S.x.slice(0,120)+' …',W)+'</span>':'')+'</span></a>'}).join('')}
  const ESEMPI=lingua==='en'?['gradient descent','binary search tree','Markov chain','PCA']:['equivalente certo','gradient descent','minimum spanning tree','PCA'];
  function crea(){d=foglio('fcerca',TX.cerca);inp=nodoC('input','cin');inp.type='search';inp.placeholder=TX.cercaPh;inp.setAttribute('aria-label',TX.cerca);inp.autocomplete='off';inp.spellcheck=false;
    const w=nodoC('label','cinw',icona.lente);w.append(inp);d.testa.firstChild.replaceWith(w);lista=nodoC('div','crl');d.corpo.append(lista);
    if(matchMedia('(pointer:fine)').matches)d.append(nodoC('p','cpie',TX.cercaTasti));
    let t=0;inp.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(disegna,60)});
    lista.addEventListener('click',e=>{const b=e.target.closest('.btn');if(b){inp.value=b.textContent;disegna();inp.focus();return}
      const a=e.target.closest('.rr');if(!a||e.metaKey||e.ctrlKey)return;const io=location.pathname.replace(/index\.html$/,'').replace(/^\//,'');
      if(typeof vai==='function'&&io.endsWith(a.dataset.u)){e.preventDefault();d.close();vai(+a.dataset.l,{s:+a.dataset.s})}});
    d.addEventListener('keydown',e=>{const A=[...lista.querySelectorAll('.rr')],i=A.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){e.preventDefault();(A[i+1]||A[0]||inp).focus()}
      else if(e.key==='ArrowUp'){e.preventDefault();(i>0?A[i-1]:inp).focus()}
      else if(e.key==='Enter'&&e.target===inp){e.preventDefault();disegna();const a=lista.querySelector('.rr');if(a)a.click()}})}
  return ()=>{if(!d)crea();if(!d.open)d.showModal();inp.focus();inp.select();carica();disegna()}})();
/* scorciatoie valide ovunque: / oppure Ctrl+K (Cmd+K) apre la ricerca. inScrittura dice se il tasto serve a scrivere in una casella */
const occupato=()=>!!document.querySelector('dialog[open]');
const inScrittura=e=>!!(e.target.closest&&e.target.closest('input:not([type=range]),textarea,select,[contenteditable]'));
document.addEventListener('keydown',e=>{if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)&&!e.shiftKey&&!e.altKey){e.preventDefault();if(!occupato())cercaApri();return}
  if(e.key==='/'&&!inScrittura(e)&&!e.metaKey&&!e.ctrlKey&&!occupato()){e.preventDefault();cercaApri()}});
document.querySelectorAll('#cercab,#cercone').forEach(b=>{b.title=TX.cerca+' ( / )';b.addEventListener('click',cercaApri)});
