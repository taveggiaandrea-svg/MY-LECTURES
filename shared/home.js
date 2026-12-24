/* tema chiaro / scuro (pagine senza boot.js) */
(function(){
  const b=document.getElementById('tog'),root=document.documentElement;
  const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>';
  const sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function paint(){const light=root.getAttribute('data-theme')==='light';b.innerHTML=light?moon:sun;const t=light?'Passa al tema scuro':'Passa al tema chiaro';b.setAttribute('aria-label',t);b.title=t}
  b.onclick=()=>{const light=root.getAttribute('data-theme')==='light';root.setAttribute('data-theme',light?'dark':'light');try{localStorage.setItem('tema',light?'dark':'light')}catch(e){}paint()};
  paint();
})();
/* pagina iniziale: «Riprendi» e progressi di ogni corso, letti dalle risposte salvate nel browser.
   CORSI (scritto da build.py) ha per ogni corso nome, titoli delle lezioni e chiavi con cui quiz, esercizi e stelle sono salvati, una serie per lingua. */
if(CORSI)(function(){
  const ls=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const freccia='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 7l5 5-5 5"/></svg>';
  /* di una lezione, la lingua in cui si è risposto di più */
  const conta=(K,n)=>K.map(k=>k[n]).filter(Boolean).map(k=>{let ok=0,st=0;k.q.forEach(([c,a])=>{const v=ls(c);if(v!==null&&(a===undefined||+v===a))ok++});k.s.forEach(c=>{if(ls(c)==='1')st++});return {ok,tot:k.q.length,st,stt:k.s.length}})
    .sort((a,b)=>b.ok+b.st-a.ok-a.st)[0]||{ok:0,tot:0,st:0,stt:0};
  let ultimo=null;
  document.querySelectorAll('.subj').forEach(s=>{const m=s.dataset.mid,C=CORSI[m];let dove=null;try{dove=JSON.parse(ls('dove|'+m)||'null')}catch(e){}
    if(!dove||typeof dove!=='object'||!dove.t||!(dove.n in C.t))dove=null;else if(!dove.l||typeof dove.l!=='object')dove.l={};
    /* corsi in più lingue: si entra in quella scelta l'ultima volta */
    let u=m+'/',lin=0;try{const p=ls('lingua-'+m),alt=JSON.parse(s.dataset.alt||'{}');if(p&&alt[p]){u+=alt[p];lin=1+Object.keys(alt).indexOf(p)}}catch(e){}
    /* una lezione che in quella lingua non c'è si apre nella lingua principale */
    const per=n=>(lin&&!(C.k[lin]&&C.k[lin][n])?m+'/':u);
    s.querySelector('.sj').href=u;let ok=0,tot=0,st=0,stt=0,fatte=0,q=0;
    s.querySelectorAll('.sjl a').forEach(a=>{const n=a.dataset.n,x=conta(C.k,n),v=dove&&dove.l&&dove.l[n],t=x.tot+x.stt,p=t?(x.ok+x.st)/t:0;q++;a.href=per(n)+'#lezione-'+n;ok+=x.ok;tot+=x.tot;st+=x.st;stt+=x.stt;
      a.style.setProperty('--p',Math.round(p*100)+'%');if(t&&p===1){a.classList.add('fatta');fatte++}else if(p>0||(v&&v.p))a.classList.add('via');
      if(p>0)a.title+=' ('+Math.round(p*100)+'%)'});
    const f=s.querySelector('.sjf'),iniziato=ok||st||dove;
    if(iniziato&&tot+stt){const p=(ok+st)/(tot+stt);f.innerHTML='<span class="sjb"><i style="width:'+(p*100).toFixed(1)+'%"></i></span><span class="sji"><span>Risposte giuste: '+ok+' su '+tot+'</span>'+(stt?'<span>Stelle: '+st+' su '+stt+'</span>':'')+'</span>'}
    if(dove&&(!ultimo||dove.t>ultimo.d.t))ultimo={d:dove,m,C,u:per(dove.n),acc:s.style.getPropertyValue('--acc')}});
  const h=document.getElementById('riprendi');if(!h||!ultimo)return;
  const {d,C,u,acc}=ultimo,l=d.l[d.n]||{p:0},a=document.createElement('a');a.className='rip';a.style.setProperty('--acc',acc);a.href=u+'#lezione-'+d.n+(l.y?'/qui':'');
  a.innerHTML='<span class="th" aria-hidden="true">'+(d.th||'')+'</span><span class="ript"><small>Riprendi · '+sicuro(C.c)+'</small><b>'+sicuro(d.ti||C.e[d.n]+' · '+C.t[d.n])+'</b><span>'+(l.p?(d.sz?sicuro(d.sz)+' · ':'')+'letta al '+l.p+'%':'Appena aperta')+'</span></span><span class="ripf">'+freccia+'</span><span class="ripb"><i style="width:'+(l.p||0)+'%"></i></span>';
  h.append(a);
})();
