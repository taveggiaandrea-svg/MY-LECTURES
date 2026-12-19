/* ===== Parti giocose comuni: coriandoli, esercizi «Calcola tu», palestre SQL, avanzamento =====
   EX['12a']=()=>({q:'testo', f:[{l:'Accuratezza (in %)', a:81.7, t:0.15}], h:'suggerimento', s:'soluzione'})  → <div class="ex" data-ex="12a"></div>
   SQLDB['nome']='CREATE TABLE ...; INSERT ...;'
   SQLX['3s']=()=>({db:'nome', start:'SELECT ...', t:[{q:'compito', sol:'SELECT ...', ord:false, chk:'SELECT ... (dopo un UPDATE)'}]}) → <div class="w sqlx" data-sql="3s"></div> */
const EX={},SQLX={},SQLDB={},LAB={};
Object.assign(UI,{exTag:'Calcola tu',exCheck:'Verifica',exEmpty:'Scrivi un numero in ogni casella.',exRight:'Giusto!',exWrong:'Non ancora.',exSol:'Soluzione',
  sqlRun:'Esegui',sqlTask:'Compito',sqlSol:'Mostra la soluzione',sqlLoad:'Carico SQLite nel browser…',sqlFail:'Non riesco a caricare SQLite in questa pagina.',
  sqlOk:'Risultato corretto!',sqlNo:'Il risultato non coincide con quello atteso',sqlRows:'righe',sqlTables:'Tabelle (tocca per vederne il contenuto)',
  sqlEmpty:'La query non restituisce righe.',sqlDone:'La query è stata eseguita.',sqlHint:'Ctrl+Invio per eseguire',sqlReset:'Ricomincia',
  progQuiz:'quiz risolti',progEx:'esercizi',progAll:'Lezione completata!'});
/* --- coriandoli: una piccola festa quando la risposta è giusta --- */
function coriandoli(node){
  try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
  const r=node.getBoundingClientRect(),cv=el('canvas','confetti'),W=innerWidth,H=innerHeight;
  cv.width=W;cv.height=H;document.body.append(cv);const c=cv.getContext('2d');
  const C=['#58C4DD','#FFFF00','#DC75CD','#83C167','#FF862F','#5CD0B3','#CAA3E8','#FC6255'];
  const x0=r.left+Math.min(r.width,260)/2,y0=r.top+18;
  const P=Array.from({length:46},()=>({x:x0,y:y0,vx:(Math.random()-.5)*9,vy:-Math.random()*8-3,s:4+Math.random()*5,a:Math.random()*6,va:(Math.random()-.5)*.4,c:C[Math.floor(Math.random()*C.length)],sh:Math.random()<.4}));
  let t0=null;
  (function fr(ts){if(t0===null)t0=ts;const k=(ts-t0)/1000;c.clearRect(0,0,W,H);
    P.forEach(p=>{p.vy+=.32;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;c.save();c.globalAlpha=Math.max(0,1-k/1.3);c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.c;
      if(p.sh){c.beginPath();c.arc(0,0,p.s/2,0,7);c.fill()}else c.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);c.restore()});
    if(k<1.3)requestAnimationFrame(fr);else cv.remove()})(performance.now());
}
// in italiano il punto separa le migliaia (1.250) e la virgola i decimali; nelle pagine inglesi il contrario (1,250 e 0.035).
// readNum legge secondo una delle due convenzioni, parseNum secondo quella della pagina; l'esercizio accetta la risposta giusta anche se scritta nell'altra (24,5 in una pagina inglese)
const readNum=(v,en)=>{v=String(v).trim().replace(/\s|%|€|\$/g,'').replace('−','-');if(en){if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replace(/,/g,'')}else if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,'');v=v.replace(',','.');return v===''||isNaN(+v)?null:+v};
const pageEn=()=>document.documentElement.lang==='en';
const parseNum=v=>readNum(v,pageEn());
const exKey=(id,s)=>{let h=5381;for(const c of s.q+'|'+s.f.map(f=>f.l+f.a).join('|'))h=(h*33^c.charCodeAt(0))>>>0;
  return 'ex|'+(location.pathname.split('/').filter(Boolean)[0]||'')+'|'+id+'|'+h.toString(36)};
/* esercizio numerico: una o più caselle, tolleranza, suggerimento, soluzione */
function esercizio(root,s){
  root.classList.add('exbox');const id=root.dataset.ex,key=exKey(id,s);
  root.append(el('div','extag','<span>✎</span> '+UI.exTag));
  root.append(el('p','exq',s.q));
  const grid=el('div','exf'),ins=s.f.map(f=>{const l=el('label','exin'),sp=el('span','',f.l),i=el('input'),m=el('b','exm');i.type='text';i.inputMode='decimal';i.autocomplete='off';
    i.addEventListener('keydown',e=>{if(e.key==='Enter')go(true)});l.append(sp,i,m);grid.append(l);return {i,m,f}});
  const row=el('div','ctl'),chk=btn(UI.exCheck);chk.classList.add('solid');row.append(chk);
  const fb=el('div','fb');fb.setAttribute('aria-live','polite');root.append(grid,row,fb);
  const sol=()=>'<div class="expl"><b>'+UI.exSol+'.</b> '+s.s+'</div>';
  function go(user){
    const v=ins.map(o=>parseNum(o.i.value)),w=ins.map(o=>readNum(o.i.value,!pageEn()));if(v.some(x=>x===null)){if(user)fb.innerHTML=UI.exEmpty;return}
    let ok=true;ins.forEach((o,k)=>{const tol=o.f.t===undefined?Math.max(1e-9,Math.abs(o.f.a)*.005):o.f.t,good=[v[k],w[k]].some(x=>x!==null&&Math.abs(x-o.f.a)<=tol);ok=ok&&good;
      o.m.textContent=good?'✓':'✗';o.m.className='exm '+(good?'ok':'no');o.i.classList.toggle('no',!good)});
    if(ok){root.classList.add('done');fb.innerHTML='<b>'+UI.exRight+'</b>'+sol();if(user){coriandoli(root);try{localStorage.setItem(key,JSON.stringify(ins.map(o=>o.i.value)))}catch(e){}progresso()}}
    else{fb.innerHTML='<b>'+UI.exWrong+'</b> '+s.h+' ';const rv=el('button','rev',UI.reveal);rv.type='button';rv.onclick=()=>{fb.innerHTML='<b>'+UI.exWrong+'</b> '+s.h+sol();renderMath(fb)};fb.append(rv)}
    renderMath(fb)}
  chk.onclick=()=>go(true);
  let saved=null;try{saved=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
  if(saved&&saved.length===ins.length){ins.forEach((o,k)=>o.i.value=saved[k]);go(false)}
  renderMath(root);
}
/* --- palestra SQL con sql.js (SQLite compilato in WebAssembly), caricato solo alla prima apertura --- */
let SQLP=null;
function sqlEngine(){
  if(SQLP)return SQLP;
  const link=[...document.querySelectorAll('link[rel=stylesheet]')].find(l=>/assets\/style\.css/.test(l.getAttribute('href')||''));
  const base=(link?link.getAttribute('href').replace(/style\.css.*$/,''):'../assets/')+'sqljs/';
  SQLP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=base+'sql-wasm.js';
    sc.onload=()=>{try{window.initSqlJs({locateFile:f=>base+f}).then(res,rej)}catch(e){rej(e)}};sc.onerror=rej;document.head.append(sc)});
  SQLP.catch(()=>{SQLP=null});return SQLP;
}
const sqlNorm=(r,ord)=>{if(!r)return '[]';const rows=r.values.map(v=>JSON.stringify(v.map(x=>typeof x==='number'?Math.round(x*1e4)/1e4:x)));if(!ord)rows.sort();return rows.join('\n')};
function sqlTable(r,max){
  if(!r)return el('p','sqlmsg',UI.sqlDone);
  if(!r.values.length)return el('p','sqlmsg',UI.sqlEmpty);
  const w=el('div','scroll'),t=el('table','tight sqlt');
  t.innerHTML='<thead><tr>'+r.columns.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+
    r.values.slice(0,max||60).map(v=>'<tr>'+v.map(x=>'<td'+(typeof x==='number'?' class="n"':'')+'>'+(x===null?'<i>NULL</i>':String(x).replace(/</g,'&lt;'))+'</td>').join('')+'</tr>').join('')+'</tbody>';
  w.append(t);return w;
}
function sqlbox(root,spec){
  const S=spec,setup=SQLDB[S.db]||'';let cur=0;
  const head=el('div','sqlhead'),tabs=el('div','sqltabs'),ed=el('textarea','sqled'),run=btn(UI.sqlRun),res=el('div','sqlres'),msg=el('div','fb');
  run.classList.add('solid');ed.spellcheck=false;ed.rows=4;ed.value=S.start||'';ed.setAttribute('aria-label','Query SQL');
  const tsk=el('div','sqltask'),pick=el('div','ctl sqlpick'),solb=btn(UI.sqlSol);solb.classList.add('ghost');
  const done=new Set();const dkey='sql|'+(location.pathname.split('/').filter(Boolean)[0]||'')+'|'+root.dataset.sql;
  try{(JSON.parse(localStorage.getItem(dkey)||'[]')).forEach(k=>done.add(k))}catch(e){}
  const tb=S.t.map((t,k)=>{const b=btn(UI.sqlTask+' '+(k+1));b.onclick=()=>show(k);pick.append(b);return b});
  function mark(){tb.forEach((b,k)=>{press(b,k===cur);b.classList.toggle('okb',done.has(k))})}
  function show(k){cur=k;tsk.innerHTML='<b>'+UI.sqlTask+' '+(k+1)+'.</b> '+S.t[k].q;msg.innerHTML='';mark()}
  const bar=el('div','ctl');bar.append(run,solb,el('span','sqlkbd',UI.sqlHint));
  root.append(el('div','pick',UI.sqlTables),tabs,pick,tsk,ed,bar,msg,res);
  res.append(el('p','sqlmsg',UI.sqlLoad));
  let SQL=null;
  const exec=(q,chk)=>{const db=new SQL.Database();try{db.run(setup);const r=db.exec(q);let last=r.length?r[r.length-1]:null;if(chk)last=(db.exec(chk)[0])||null;return {r:last}}catch(e){return {err:e.message}}finally{db.close()}};
  function go(){if(!SQL)return;const t=S.t[cur],u=exec(ed.value,t.chk),want=exec(t.sol,t.chk);res.innerHTML='';
    if(u.err){msg.innerHTML='<b class="bad">Errore:</b> '+u.err.replace(/</g,'&lt;');return}
    res.append(sqlTable(t.chk?u.r:u.r));
    const ok=!want.err&&sqlNorm(u.r,t.ord)===sqlNorm(want.r,t.ord)&&(!u.r||!want.r||u.r.columns.length===want.r.columns.length);
    if(ok){msg.innerHTML='<b class="good">'+UI.sqlOk+'</b> '+(t.e||'');if(!done.has(cur)){done.add(cur);try{localStorage.setItem(dkey,JSON.stringify([...done]))}catch(e){}coriandoli(root);progresso()}mark()}
    else msg.innerHTML='<b>'+UI.sqlNo+'</b> ('+(want.r?want.r.values.length:0)+' '+UI.sqlRows+' attese, '+(u.r?u.r.values.length:0)+' ottenute'+(u.r&&want.r&&u.r.columns.length!==want.r.columns.length?'; colonne attese '+want.r.columns.length:'')+'). '+(t.h||'')}
  run.onclick=go;ed.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();go()}});
  solb.onclick=()=>{ed.value=S.t[cur].sol;go()};
  show(0);
  sqlEngine().then(s=>{SQL=s;res.innerHTML='';
    const db=new SQL.Database();db.run(setup);
    const names=db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY rowid")[0];
    (names?names.values:[]).forEach(([n])=>{const r=db.exec('SELECT * FROM '+n)[0];const b=btn(n+' <small>('+(r?r.columns.join(', '):'')+')</small>',true);b.classList.add('tabb');
      b.onclick=()=>{const was=b.getAttribute('aria-pressed')==='true';tabs.querySelectorAll('.btn').forEach(x=>press(x,false));res.innerHTML='';if(!was){press(b,true);res.append(sqlTable(r))}};tabs.append(b)});
    db.close()}).catch(()=>{res.innerHTML='';res.append(el('p','sqlmsg',UI.sqlFail))});
}
/* --- avanzamento: quanti quiz ed esercizi risolti, nell'apertura di ogni lezione e nel menu --- */
function progresso(){
  document.querySelectorAll('article.lesson').forEach(art=>{
    let tot=0,ok=0;
    art.querySelectorAll('[data-quiz]').forEach(r=>{const f=QZ[r.dataset.quiz];if(!f)return;let qs;try{qs=f()}catch(e){return}
      qs.forEach((q,i)=>{tot++;let v=null;try{v=localStorage.getItem(quizKey(r,i,q))}catch(e){}if(v!==null&&+v===q.a)ok++})});
    art.querySelectorAll('[data-ex]').forEach(r=>{const f=EX[r.dataset.ex];if(!f)return;let s;try{s=f()}catch(e){return}tot++;try{if(localStorage.getItem(exKey(r.dataset.ex,s)))ok++}catch(e){}});
    const hero=art.querySelector('.hero .col');if(!hero||!tot)return;
    let p=hero.querySelector('.lprog');if(!p){p=el('div','lprog');hero.append(p)}
    const pc=Math.round(ok/tot*100);
    p.innerHTML='<span class="lpbar"><i style="width:'+pc+'%"></i></span><span>'+(ok===tot?'★ '+UI.progAll:ok+' / '+tot+' '+UI.progQuiz)+'</span>';
    p.classList.toggle('full',ok===tot);
    const a=document.querySelector('.top nav a[data-go="'+art.dataset.n+'"]');if(a)a.classList.toggle('star',ok===tot);
  });
}
/* etichetta «Prova tu» sopra una figura interattiva */
const provaTu=(host,t)=>{const d=el('div','labtag','Prova tu'+(t?' · '+t:''));host.append(d);return d};
