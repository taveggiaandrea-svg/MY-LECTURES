(function(){
'use strict';
const R=String.raw;
const BLUE='#58C4DD',YEL='#FFFF00',PINK='#DC75CD',GRN='#83C167',ORG='#FF862F',TEAL='#5CD0B3',PUR='#CAA3E8',RED='#FC6255',GRAY='#8c8c8c';
const NAME={[BLUE]:'blue',[YEL]:'yellow',[PINK]:'pink',[GRN]:'green',[ORG]:'orange',[TEAL]:'teal',[PUR]:'purple',[RED]:'red'};
const col=(c,s)=>R`\htmlClass{k-${NAME[c]}}{${s}}`;
const MAC={
  '\\pf':R`\mathrel{${col(BLUE,R`\succsim`)}}`,'\\spf':R`\mathrel{${col(BLUE,R`\succ`)}}`,'\\ind':R`\mathrel{${col(BLUE,R`\sim`)}}`,
  '\\uu':col(YEL,'u'),'\\vv':col(YEL,'v'),'\\ww':col(YEL,'w'),'\\UU':col(YEL,'U'),
  '\\cf':col(PINK,'c'),
  '\\sA':col(GRN,'A'),'\\sB':col(GRN,'B'),'\\sX':col(GRN,'X'),
  '\\vs':col(ORG,'v^*'),'\\epsi':col(ORG,R`\varepsilon`),
  '\\wpf':R`\mathrel{${col(BLUE,R`\prec`)}}`,
  '\\Lp':col(TEAL,'p'),'\\Lq':col(PUR,'q'),'\\alf':col(TEAL,R`\alpha`),'\\bet':col(TEAL,R`\beta`),'\\lam':col(TEAL,R`\lambda`),
  '\\pu':col(ORG,'p_1'),'\\pd':col(ORG,'p_2'),'\\wl':col(ORG,'w'),'\\dx':col(PINK,'x'),'\\mrs':col(BLUE,R`\mathit{MRS}`),
  /* lezione 4: rischio */
  '\\ceq':col(ORG,'c'),'\\FF':col(TEAL,'F'),'\\GG':col(PUR,'G'),
  /* lezione 5: probabilità soggettive */
  '\\af':col(PINK,'f'),'\\ag':col(PUR,'g'),'\\ppi':col(TEAL,R`\pi`),'\\sO':col(GRN,R`\Omega`),'\\sF':col(GRN,'F'),
  /* lezioni 7 e 8: prezzi come vettore, spesa, domanda compensata */
  '\\pp':col(ORG,'p'),'\\ee':col(ORG,'e'),'\\hh':col(PINK,'h'),'\\ub':col(YEL,R`\bar u`),
  /* lezione 9: giungla */
  '\\pw':R`\mathrel{${col(ORG,R`\triangleright`)}}`,'\\sN':col(GRN,'N'),'\\sH':col(GRN,'H'),'\\aA':col(PINK,'a'),'\\aB':col(PUR,'b'),
  /* lezione 10: economia di scambio */
  '\\dd':col(PINK,'d'),'\\zd':col(PINK,'z'),
  /* lezioni 11 e 12: giochi */
  '\\sig':col(TEAL,R`\sigma`),'\\bel':col(PUR,R`\theta`),'\\sS':col(GRN,'S')
};
/* disegno statico: un SVG con viewBox dentro un contenitore a larghezza massima */
const svgBox=(root,w,h,inner,label,maxw)=>{const d=el('div');d.style.cssText='width:100%;max-width:'+(maxw||'34rem');
  d.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'">'+inner+'</svg>';root.append(d);return d};
const SER='font-family:var(--serif)';
const tx=(x,y,t,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||14)+'" text-anchor="'+(o.a||'middle')+'"'+(o.w?' font-weight="'+o.w+'"':'')+(o.i?' font-style="italic"':'')+
  ' style="'+(o.i||o.serif?SER+';':'')+(o.f?'fill:'+o.f:'')+'"'+(o.x||'')+'>'+t+'</text>'};
const arrowDef=(id,c)=>'<marker id="'+id+'" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+c+'"/></marker>';
const hasK=typeof katex!=='undefined';
const K=s=>hasK?katex.renderToString(s,{throwOnError:false,macros:MAC,trust:true,strict:'ignore'}):s;
function renderMath(root){
  if(typeof renderMathInElement==='undefined')return;
  renderMathInElement(root,{macros:MAC,throwOnError:false,trust:true,strict:'ignore',
    delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}]});
  /* la punteggiatura dopo una formula breve non va a capo da sola (auto-render mette ogni formula in uno <span>: si guarda che cosa segue quello) */
  root.querySelectorAll('.katex').forEach(k=>{
    if(k.closest('.katex-display'))return;const p=k.parentNode,g=!k.nextSibling&&p.tagName==='SPAN'&&!p.className&&p.childNodes.length===1&&p!==root?p:k,n=g.nextSibling,a=k.querySelector('annotation');
    if(n&&n.nodeType===3&&a&&a.textContent.length<46){const m=n.nodeValue.match(/^[.,;:!?»)]+/);
      if(m){const w=document.createElement('span');w.style.whiteSpace='nowrap';g.parentNode.insertBefore(w,g);w.append(g,m[0]);n.nodeValue=n.nodeValue.slice(m[0].length)}}
  });
}
/* testi fissi dell'interfaccia: una materia in un'altra lingua li sovrascrive con Object.assign(UI,{...}) nel suo js/macro.js */
const UI={vTitle:'Video della lezione',vLang:{en:'in inglese',it:'in italiano'},vCC:'Sottotitoli',vSpeed:'Velocità',vFull:'Schermo intero',vChapters:'Capitoli',check:'Verifica',pickFirst:'Scegli prima una risposta.',right:'Esatto.',wrong:'Non proprio.',play:'Riproduci',pause:'Pausa',seek:'Posizione nell\'animazione',
  prev:'Lezione precedente',next:'Lezione successiva',toc:'In questa lezione',dl:'Scarica le lezioni (Markdown, per NotebookLM)',dlFig:'Figura',dlMap:'Mappa mentale',dlQuiz:'Quiz',dlAns:'Risposta giusta',dlExp:'Spiegazione',dlHint:'Suggerimento',dlLesson:'Lezione',dlInq:'Quiz nel testo',qnum:'Domanda',reveal:'Mostra la soluzione',expl:'Perché',noLang:'Questa lezione non è ancora disponibile in questa lingua',partTag:'Parte {p} · {d}',partEnd:'Fine della parte di {d}',partEndTxt:'Le lezioni da {a} a {b} sono di {d}. Dalla lezione {n} il corso passa a {d2}.',partStart:'Inizia la parte di {d}',partStartTxt:'Qui comincia la parte {p} del corso, tenuta da {d}.',partNav:'Parte {p}: {d}',toLight:'Passa al tema chiaro',toDark:'Passa al tema scuro',
  ask:'Chiedi all\'AI',askSend:'Chiedi',askKey:'Cambia chiave',askPrompt:'Chiave API di Gemini (resta solo in questo browser):',
  askSys:'Sei un tutor. Rispondi in italiano, in modo breve e chiaro, basandoti sulle lezioni fornite: prima la lezione aperta, poi la mappa del corso e gli estratti delle altre lezioni. Quando usi un\'altra lezione, indica quale. Se la domanda esce dal corso, dillo.',
  askSlow:'nessuna risposta in tempo, provo il modello successivo.',
  askFmt:'Scrivi le formule in LaTeX fra \\( \\) o \\[ \\], mai con il simbolo del dollaro.'};
const $=s=>document.querySelector(s);
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
const btn=(label,html)=>{const b=el('button','btn');b.type='button';if(html)b.innerHTML=label;else b.textContent=label;return b};
const press=(b,on)=>b.setAttribute('aria-pressed',on?'true':'false');
const fmt=v=>String(Math.round(v*100)/100).replace('-','−').replace('.',',');
const tn=v=>String(Math.round(v*100)/100).replace('.','{,}');
const out=()=>{const o=el('div','out');o.setAttribute('aria-live','polite');return o};
const slider=(label,min,max,step,val,on)=>{
  const l=el('label','sl'),s=el('span','',label),i=el('input'),v=el('span','v');
  i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;
  i.oninput=()=>{v.textContent=fmt(+i.value);on(+i.value)};v.textContent=fmt(val);
  l.append(s,i,v);l.input=i;l.val=v;l.set=x=>{i.value=x;v.textContent=fmt(+i.value)};return l;
};
/* legenda: [colore, testo, forma] con forma '' (linea), 'dot', 'box', 'dash' */
const legend=items=>el('div','legend',items.map(a=>'<span><i class="'+(a[2]||'')+'" style="'+(a[2]==='dash'?'border-color:':'background:')+a[0]+'"></i>'+a[1]+'</span>').join(''));
/* gruppo di pulsanti con la riga che dice che cosa si sta scegliendo */
const group=(label,buttons)=>{const g=el('div','grp');g.append(el('div','pick',label));const c=el('div','ctl');buttons.forEach(b=>c.append(b));g.append(c);return g};
const svgPoint=(svg,e,W,H)=>{const r=svg.getBoundingClientRect();return [(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
const drag=(node,move)=>{let down=false;
  node.addEventListener('pointerdown',e=>{down=true;try{node.setPointerCapture(e.pointerId)}catch(_){}move(e,true);e.preventDefault()});
  node.addEventListener('pointermove',e=>{if(down)move(e,false)});
  ['pointerup','pointercancel'].forEach(t=>node.addEventListener(t,()=>{down=false}));
};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
/* controlli in stile video: play/pausa, tempo, barra trascinabile. onFrame riceve il tempo in secondi */
function player(host,dur,onFrame){
  const IC={play:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
    pause:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" fill="currentColor"/></svg>'};
  const bar=el('div','player'),b=el('button','',IC.play),tm=el('span','tm'),sc=el('input');
  b.type='button';b.setAttribute('aria-label',UI.play);
  sc.type='range';sc.min=0;sc.max=dur;sc.step=0.01;sc.value=0;sc.setAttribute('aria-label',UI.seek);
  bar.append(b,tm,sc);host.append(bar);
  let pos=0,raf=null,last=0;const f=x=>{const s=Math.floor(x+1e-6);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  function show(){sc.value=pos;tm.textContent=f(pos)+' / '+f(dur);onFrame(pos)}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=null}b.innerHTML=IC.play;b.setAttribute('aria-label',UI.play)}
  function tick(ts){if(!last)last=ts;pos=Math.min(dur,pos+Math.min(0.1,(ts-last)/1000));last=ts;show();if(pos>=dur){raf=null;stop()}else raf=requestAnimationFrame(tick)}
  function play(){if(pos>=dur)pos=0;last=0;b.innerHTML=IC.pause;b.setAttribute('aria-label',UI.pause);raf=requestAnimationFrame(tick)}
  b.addEventListener('click',()=>raf?stop():play());
  sc.addEventListener('input',()=>{stop();pos=+sc.value;show()});
  show();return {stop,play,seek(k){stop();pos=k;show()}};
}
/* quiz a scelta multipla: si sceglie, poi «Verifica».
   La risposta verificata resta salvata in questo browser (localStorage) e alla visita successiva ricompare già verificata;
   la chiave contiene materia, quiz e domanda, più un'impronta del testo, così una domanda riscritta non eredita la vecchia risposta. */
const quizKey=(root,i,q)=>{let h=5381;for(const c of q.q+'|'+q.o.join('|'))h=(h*33^c.charCodeAt(0))>>>0;
  return 'quiz|'+(location.pathname.split('/').filter(Boolean)[0]||'')+'|'+(root.dataset.quiz||'')+'|'+i+'|'+h.toString(36)};
function quiz(root,qs){
  qs.forEach((q,qi)=>{
    const box=el('div','q'),fin=!root.classList.contains('inq');box.append(el('p','',(fin?'<b class="qn">'+UI.qnum+' '+(qi+1)+'.</b> ':'')+q.q));
    const opts=el('div','opts'),fb=el('div','fb'),chk=btn(UI.check);chk.classList.add('solid','chk');fb.setAttribute('aria-live','polite');
    let sel=null;const key=quizKey(root,qi,q);
    const bsq=q.o.map((t,i)=>{const b=btn(t,true);b.onclick=()=>{sel=i;bsq.forEach((x,j)=>{press(x,j===i);x.classList.remove('right','wrong')});fb.innerHTML=''};opts.append(b);return b});
    const verify=save=>{if(sel===null){fb.innerHTML=UI.pickFirst;return}
      press(bsq[sel],false);bsq[sel].classList.add(sel===q.a?'right':'wrong');box.classList.add('done');
      const ex='<div class="expl"><b>'+UI.expl+'.</b> '+q.e+'</div>';
      if(sel===q.a){fb.innerHTML='<b>'+UI.right+'</b>'+ex;if(save&&typeof coriandoli==='function')coriandoli(box)}
      else{fb.innerHTML='<b>'+UI.wrong+'</b> '+q.h+' ';const rv=el('button','rev',UI.reveal);rv.type='button';
        rv.onclick=()=>{bsq[q.a].classList.add('right');fb.innerHTML='<b>'+UI.wrong+'</b> '+q.h+ex;renderMath(fb)};fb.append(rv)}
      if(typeof renderMath==='function')renderMath(fb);
      if(save){try{localStorage.setItem(key,String(sel))}catch(e){}if(sel!==q.a){box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake')}if(typeof progresso==='function')progresso()}};
    chk.onclick=()=>verify(true);
    box.append(opts,chk,fb);root.append(box);
    let v=null;try{v=localStorage.getItem(key)}catch(e){}
    if(v!==null&&+v>=0&&+v<bsq.length){sel=+v;verify(false)}
  });
}
const INIT={},QZ={},THUMB={},MAPPA={};
/* mappa mentale per i riepiloghi: MAPPA[k]={c:'centro', r:[{t:'ramo', c:COLORE, v:['voce','voce']}]}, nell'HTML <div class="w" data-mappa="k"></div>.
   Due disegni: largo (centro in mezzo, rami a destra e a sinistra) e stretto per i telefoni (centro in alto, rami in colonna); il CSS mostra quello giusto. */
function mappa(root,m){
  /* a capo stimando la larghezza del testo a 13 px: maiuscole più larghe, punteggiatura e lettere sottili più strette; n è la larghezza in caratteri medi */
  const wid=t=>[...t].reduce((a,c)=>a+(/[A-Z]/.test(c)?1.32:/[mwMW]/.test(c)?1.45:/[ilj.,:;'!|() frt]/.test(c)?.62:1),0);
  const wrap=(t,n)=>{const o=[];let l='';String(t).split(' ').forEach(w=>{if(l&&wid(l+' '+w)>n){o.push(l);l=w}else l=l?l+' '+w:w});if(l)o.push(l);return o};
  const card=(x,y,w,b,n)=>{const ls=b.v.map(v=>wrap(v,n));const h=40+ls.reduce((a,l)=>a+l.length*18+6,0)+4;
    const q=' x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14"';let s='<rect'+q+' fill="#0f1316"/><rect'+q+' fill="'+b.c+'" fill-opacity=".1" stroke="'+b.c+'" stroke-opacity=".42" stroke-width="1.3"/>'+tx(x+14,y+25,b.t,{s:14.5,a:'start',f:b.c,w:600});
    let yy=y+48;ls.forEach(l=>{s+='<circle cx="'+(x+17)+'" cy="'+(yy-4.5)+'" r="2.6" fill="'+b.c+'"/>';l.forEach((t,j)=>s+=tx(x+28,yy+j*18,t,{s:13,a:'start',f:'#e6e6e6'}));yy+=l.length*18+6});
    return {s,h}};
  const hdr=(cx,cy,w,cw)=>{const h=26+cw.length*19;let s='<rect x="'+(cx-w/2)+'" y="'+(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="16" fill="#fff"/>';
    cw.forEach((t,j)=>s+=tx(cx,cy-h/2+30+j*19,t,{s:15,f:'#000',w:600}));return {s,h}};
  /* largo: rami divisi fra destra e sinistra in modo da pareggiare le altezze, in senso orario */
  const W=720,cwid=236,g=14,hs=m.r.map(b=>card(0,0,cwid,b,28).h);let k=Math.ceil(m.r.length/2),best=1e9;
  for(let i=1;i<m.r.length;i++){const a=hs.slice(0,i).reduce((p,q)=>p+q+g,0),b=hs.slice(i).reduce((p,q)=>p+q+g,0);if(Math.abs(a-b)<best){best=Math.abs(a-b);k=i}}
  const R=m.r.slice(0,k),Lf=m.r.slice(k).reverse(),col=bs=>bs.reduce((p,b)=>p+card(0,0,cwid,b,28).h+g,-g);
  const H=Math.max(col(R),col(Lf),120)+20,cy=H/2,ce=hdr(W/2,cy,176,wrap(m.c,17)),sp=(i,n)=>n>1?(i/(n-1)-.5)*Math.min(ce.h-20,n*12):0;let s='',lines='';
  [[R,W-cwid-8,W/2+88,1],[Lf,8,W/2-88,-1]].forEach(([bs,x,ex,d])=>{let y=(H-col(bs))/2;bs.forEach((b,i)=>{const c=card(x,y,cwid,b,28),my=y+c.h/2,tx_=d>0?x:x+cwid,sy=cy+sp(d>0?i:bs.length-1-i,bs.length)*(d>0?1:-1);
    lines+='<path d="M'+ex+' '+sy+' C'+(ex+d*30)+' '+sy+','+(tx_-d*30)+' '+my+','+tx_+' '+my+'" fill="none" stroke="'+b.c+'" stroke-width="2.4"/><circle cx="'+tx_+'" cy="'+my+'" r="4.5" fill="'+b.c+'"/>';s+=c.s;y+=c.h+g})});
  const a=el('div','mm-w');a.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Mappa mentale: '+m.c+'">'+s+lines+ce.s+'</svg>';
  /* stretto: centro in alto, un tronco a sinistra, rami in colonna */
  const N=360,ch=hdr(N/2,0,N-24,wrap(m.c,34));let y=ch.h+22,sn='',ln='',lastY=0;
  m.r.forEach(b=>{const c=card(40,y,N-50,b,38);ln+='<path d="M22 '+(y+21)+' H40" stroke="'+b.c+'" stroke-width="2.4"/><circle cx="40" cy="'+(y+21)+'" r="4" fill="'+b.c+'"/>';sn+=c.s;lastY=y;y+=c.h+12});
  ln='<path d="M22 '+(ch.h+4)+' V'+(lastY+21)+'" stroke="#777" stroke-width="2"/>'+ln;
  const b2=el('div','mm-n');b2.innerHTML='<svg viewBox="0 0 '+N+' '+(y-6)+'" role="img" aria-label="Mappa mentale: '+m.c+'">'+sn+ln+'<g transform="translate(0,'+(ch.h/2+4)+')">'+ch.s+'</g></svg>';
  const box=el('div','mmap');box.append(a,b2);root.append(box);
}

/* strumenti condivisi dalle lezioni sul consumatore (7 e 8): piano dei panieri */
const NS='http://www.w3.org/2000/svg',S=400,x0=46,y0=14,L=340;
let pid=0;
const pt=p=>'('+tn(p[0])+';\\,'+tn(p[1])+')';
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
/* piano dei panieri: assi, ritaglio, tracciati */
function plane(Rg,ticks,label){
  const X=v=>x0+v/Rg*L,Y=v=>y0+L-v/Rg*L,id='p5'+(++pid);
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+S+' '+S);svg.setAttribute('role','img');svg.setAttribute('aria-label',label);
  svg.style.maxWidth='26rem';
  const defs='<defs><clipPath id="'+id+'"><rect x="'+x0+'" y="'+y0+'" width="'+L+'" height="'+L+'"/></clipPath></defs>';
  const axes=()=>{let s='<line x1="'+x0+'" y1="'+(y0+L)+'" x2="'+(x0+L)+'" y2="'+(y0+L)+'" stroke="#fff" stroke-width="1.5"/><line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+(y0+L)+'" stroke="#fff" stroke-width="1.5"/>';
    ticks.forEach(v=>{s+='<text class="g" x="'+X(v)+'" y="'+(y0+L+20)+'" font-size="13" text-anchor="middle">'+fmt(v)+'</text>'+(v?'<text class="g" x="'+(x0-8)+'" y="'+(Y(v)+5)+'" font-size="13" text-anchor="end">'+fmt(v)+'</text>':'')});
    return s+'<text class="g" x="'+(x0+L/2)+'" y="'+(S-5)+'" font-size="14" text-anchor="middle">quantità del bene 1</text>'+
      '<text class="g" x="13" y="'+(y0+L/2)+'" font-size="14" text-anchor="middle" transform="rotate(-90 13 '+(y0+L/2)+')">quantità del bene 2</text>'};
  const path=pts=>pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('');
  const tri=(p1,p2,w,c,op)=>'<path d="'+path([[0,0],[w/p1,0],[0,w/p2]])+'Z" fill="'+c+'" fill-opacity="'+(op===undefined?.22:op)+'"/>';
  const bline=(p1,p2,w,c,extra)=>'<line x1="'+X(w/p1)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(w/p2)+'" stroke="'+c+'" stroke-width="3" '+(extra||'')+'/>';
  const clip=s=>'<g clip-path="url(#'+id+')">'+s+'</g>';
  const dot=(p,c,r)=>'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="'+(r||7)+'" fill="'+c+'" stroke="#000" stroke-width="2"/>';
  const lab=(p,n,dx,dy,c)=>'<text x="'+(X(p[0])+(dx===undefined?12:dx))+'" y="'+(Y(p[1])+(dy===undefined?-10:dy))+'" font-size="19" font-style="italic" style="font-family:var(--serif);paint-order:stroke;stroke:#000;stroke-width:4px'+(c?';fill:'+c:'')+'">'+n+'</text>';
  return {svg,X,Y,defs,axes,path,tri,bline,clip,dot,lab,Rg};
}
const hyp=(k,Rg)=>{const pts=[];if(k<=1e-9)return [[0,Rg],[0,0],[Rg,0]];for(let i=0;i<=80;i++){const x=k/Rg+(Rg-k/Rg)*Math.pow(i/80,2);pts.push([x,k/x])}return pts};
const qcurve=(k,Rg)=>{const pts=[];for(let i=0;i<=140;i++){const y=Rg*i/140;pts.push([k-Math.sqrt(y),y])}return pts};

/* piano piccolo per figure statiche a più riquadri: restituisce pezzi di SVG */
function mini(Rg,S){
  S=S||260;const m=30,Lm=S-m-14,X=v=>m+v/Rg*Lm,Y=v=>12+Lm-v/Rg*Lm,f=v=>v.toFixed(1);
  const P=p=>f(X(p[0]))+' '+f(Y(p[1]));
  return {S,X,Y,H:12+Lm+24,
    axes:(lx,ly)=>'<path d="M'+m+' 8V'+(12+Lm)+'H'+(S-6)+'" fill="none" stroke="#fff" stroke-width="1.5"/>'+
      tx(m+Lm/2,12+Lm+19,lx||'bene 1',{s:13,f:GRAY})+tx(12,12+Lm/2,ly||'bene 2',{s:13,f:GRAY,x:' transform="rotate(-90 12 '+(12+Lm/2)+')"'}),
    seg:(a,b,c,w,extra)=>'<line x1="'+f(X(a[0]))+'" y1="'+f(Y(a[1]))+'" x2="'+f(X(b[0]))+'" y2="'+f(Y(b[1]))+'" stroke="'+c+'" stroke-width="'+(w||2.5)+'" '+(extra||'')+'/>',
    bl:(p1,p2,w,c,sw,extra)=>'<line x1="'+f(X(w/p1))+'" y1="'+f(Y(0))+'" x2="'+f(X(0))+'" y2="'+f(Y(w/p2))+'" stroke="'+c+'" stroke-width="'+(sw||2.5)+'" '+(extra||'')+'/>',
    tri:(p1,p2,w,c,op)=>'<path d="M'+P([0,0])+'L'+P([w/p1,0])+'L'+P([0,w/p2])+'Z" fill="'+c+'" fill-opacity="'+(op===undefined?.22:op)+'"/>',
    dot:(p,c,r)=>'<circle cx="'+f(X(p[0]))+'" cy="'+f(Y(p[1]))+'" r="'+(r||6)+'" fill="'+c+'" stroke="#000" stroke-width="1.5"/>',
    lab:(p,t,dx,dy,c,s,a)=>'<text x="'+f(X(p[0])+(dx||0))+'" y="'+f(Y(p[1])+(dy||0))+'" font-size="'+(s||15)+'" text-anchor="'+(a||'start')+'" style="paint-order:stroke;stroke:#000;stroke-width:3px;fill:'+(c||'#fff')+'">'+t+'</text>',
    path:(pts,c,w,extra)=>'<path d="'+pts.map((p,i)=>(i?'L':'M')+P(p)).join('')+'" fill="none" stroke="'+c+'" stroke-width="'+(w||2.5)+'" '+(extra||'')+'/>',
    spline:(pts,c,w)=>{let d='M'+P(pts[0]);for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
      d+='C'+P([p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6])+' '+P([p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6])+' '+P(p2)}
      return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||3)+'" stroke-linecap="round"/>'}
  };
}
/* riquadro con titolo dentro una griglia .duo/.trio/.multi */
const cell=(host,title,svgInner,S,H,label,foot)=>{const d=el('div');if(title)d.append(el('h4','',title));
  const b=el('div');b.style.cssText='width:100%';b.innerHTML='<svg viewBox="0 0 '+S+' '+H+'" role="img" aria-label="'+label+'">'+svgInner+'</svg>';d.append(b);
  if(foot)d.append(el('div','cellnote',foot));host.append(d);return d};
/* alberi di gioco: nodi decisionali, rami con etichetta, foglie con payoff, insiemi di informazione tratteggiati */
const P1C=PINK,P2C=BLUE;
const payTxt=(x,y,v,s)=>{const f=a=>String(a).replace('.',',').replace('-','−');
  return '<text x="'+x+'" y="'+y+'" font-size="'+(s||14)+'" text-anchor="middle"><tspan style="fill:'+P1C+'">'+f(v[0])+'</tspan><tspan style="fill:#8c8c8c">, </tspan><tspan style="fill:'+P2C+'">'+f(v[1])+'</tspan></text>'};
function gameTree(spec){
  const N={};spec.nodes.forEach(n=>N[n.id]=n);let s='';
  (spec.infos||[]).forEach(g=>{for(let k=0;k<g.length-1;k++){const a=N[g[k]],b=N[g[k+1]];
    s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#fff" stroke-width="1.6" stroke-dasharray="5 5"/>'}});
  spec.edges.forEach(([u,v,l,side])=>{const a=N[u],b=N[v];
    s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#bdbdbd" stroke-width="1.6"/>';
    const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,dx=b.x<a.x?-9:b.x>a.x?9:9;
    s+=tx(mx+(side||dx),my+(b.x===a.x?4:-2),l,{s:14,i:1,serif:1,a:(side||dx)<0?'end':'start'})});
  spec.nodes.forEach(n=>{
    if(n.pay){s+=payTxt(n.x,n.y+18,n.pay,spec.ps)}
    else{s+='<circle cx="'+n.x+'" cy="'+n.y+'" r="6" fill="#fff"/>';
      if(n.p)s+=tx(n.x+(n.lx||0),n.y+(n.ly||-12),n.p,{s:14,f:n.p==='1'?P1C:P2C,w:600})}
  });
  return s;
}
/* matrice di un gioco 2 giocatori: righe, colonne, celle [[u1,u2],...] */
function gameMatrix(rows,cols,cells,o){
  o=o||{};const cw=o.cw||74,rh=o.rh||40,x0=o.x0||56,y0=o.y0||30,W=x0+cols.length*cw+8,H=y0+rows.length*rh+8;
  let s='';
  if(o.title)s+=tx(W/2,14,o.title,{s:14,f:'#fff',w:500});
  cols.forEach((c,j)=>{s+=tx(x0+j*cw+cw/2,y0-8,c,{s:14,i:1,serif:1,f:P2C})});
  rows.forEach((r,i)=>{s+=tx(x0-10,y0+i*rh+rh/2+5,r,{s:14,i:1,serif:1,f:P1C,a:'end'});
    cols.forEach((c,j)=>{const x=x0+j*cw,y=y0+i*rh,hl=o.hl&&o.hl.some(h=>h[0]===i&&h[1]===j);
      s+='<rect x="'+x+'" y="'+y+'" width="'+cw+'" height="'+rh+'" fill="'+(hl?'rgba(255,134,47,.18)':'none')+'" stroke="#555"/>'+payTxt(x+cw/2,y+rh/2+5,cells[i][j],o.ps)})});
  return {s,W,H};
}


/* ===== Parti giocose comuni: coriandoli, esercizi «Calcola tu», palestre SQL, avanzamento =====
   EX['12a']=()=>({q:'testo', f:[{l:'Accuratezza (in %)', a:81.7, t:0.15}], h:'suggerimento', s:'soluzione'})  → <div class="ex" data-ex="12a"></div>
   SQLDB['nome']='CREATE TABLE ...; INSERT ...;'
   SQLX['3s']=()=>({db:'nome', start:'SELECT ...', t:[{q:'compito', sol:'SELECT ...', ord:false, chk:'SELECT ... (dopo un UPDATE)'}]}) → <div class="w sqlx" data-sql="3s"></div> */
const EX={},SQLX={},SQLDB={},LAB={};
/* figure interattive nel corpo della lezione e loro stelle: VIVO[N] gira dopo LAB[N]; STELLE[N] elenca gli id delle missioni della lezione N
   (serve a contarle prima che la lezione sia aperta); un id che contiene «|» è già la chiave intera, per esempio quella di una sfida */
const VIVO={},STELLE={};
/* APRI: funzioni chiamate ogni volta che si apre una lezione; AGG: ogni volta che cambia un progresso (quiz, esercizio, stella) */
const APRI=[],AGG=[];
Object.assign(UI,{exTag:'Calcola tu',exCheck:'Verifica',exEmpty:'Scrivi un numero in ogni casella.',exRight:'Giusto!',exWrong:'Non ancora.',exSol:'Soluzione',
  sqlRun:'Esegui',sqlTask:'Compito',sqlSol:'Mostra la soluzione',sqlLoad:'Carico SQLite nel browser…',sqlFail:'Non riesco a caricare SQLite in questa pagina.',
  sqlOk:'Risultato corretto!',sqlNo:'Il risultato non coincide con quello atteso',sqlRows:'righe',sqlTables:'Tabelle (tocca per vederne il contenuto)',
  sqlEmpty:'La query non restituisce righe.',sqlDone:'La query è stata eseguita.',sqlHint:'Ctrl+Invio per eseguire',sqlReset:'Ricomincia',
  stelle:'stelle',stella:'Stella presa!',misTag:'Missione',progQuiz:'quiz risolti',progEx:'esercizi',progAll:'Lezione completata!'});
/* --- coriandoli: una piccola festa quando la risposta è giusta --- */
function coriandoli(node){
  try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
  const r=node.getBoundingClientRect(),cv=el('canvas','confetti'),W=innerWidth,H=innerHeight;
  cv.width=W;cv.height=H;(document.querySelector('dialog[open]')||document.body).append(cv);const c=cv.getContext('2d');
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
/* chiavi e risposte giuste di un quiz ed esercizio: si ricavano una volta sola, perché scrivere le domande vuol dire anche disegnarne le formule */
const QCH={},ECH={};
const chiaviQuiz=r=>{const d=r.dataset.quiz;if(!(d in QCH)){QCH[d]=[];const f=QZ[d];if(f)try{QCH[d]=f().map((q,i)=>[quizKey(r,i,q),q.a])}catch(e){}}return QCH[d]};
const chiaveEs=r=>{const d=r.dataset.ex;if(!(d in ECH)){ECH[d]='';const f=EX[d];if(f)try{ECH[d]=exKey(d,f())}catch(e){}}return ECH[d]};
function statoLezione(art){
    let tot=0,ok=0;const leggi=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
    art.querySelectorAll('[data-quiz]').forEach(r=>chiaviQuiz(r).forEach(([k,a])=>{tot++;const v=leggi(k);if(v!==null&&+v===a)ok++}));
    art.querySelectorAll('[data-ex]').forEach(r=>{const k=chiaveEs(r);if(!k)return;tot++;if(leggi(k))ok++});
    return {ok,tot};
}
function progresso(){
  document.querySelectorAll('article.lesson').forEach(art=>{
    const {ok,tot}=statoLezione(art);
    const hero=art.querySelector('.hero .col');if(!hero||!tot)return;
    let hs=hero.querySelector('.hstat');if(!hs){hs=el('div','hstat');hero.append(hs)}
    let p=hs.querySelector('.lprog');if(!p){p=el('div','lprog');hs.append(p)}
    const pc=Math.round(ok/tot*100);
    p.innerHTML='<span class="lpbar"><i style="width:'+pc+'%"></i></span><span>'+(ok===tot?'★ '+UI.progAll:ok+' / '+tot+' '+UI.progQuiz)+'</span>';
    p.classList.toggle('full',ok===tot);
    const st=stelleDi(+art.dataset.n);
    if(st.tot){let q=hero.querySelector('.lstar');if(!q){q=el('div','lstar');hs.append(q)}
      q.innerHTML='<span aria-hidden="true">'+'<i class="on">★</i>'.repeat(st.ok)+'<i>★</i>'.repeat(st.tot-st.ok)+'</span><span>'+st.ok+' / '+st.tot+' '+UI.stelle+'</span>';q.classList.toggle('full',st.ok===st.tot)}
    const a=document.querySelector('.top nav a[data-go="'+art.dataset.n+'"]');if(a)a.classList.toggle('star',ok===tot);
  });
  AGG.forEach(f=>{try{f()}catch(e){console.error(e)}});
}
/* etichetta «Prova tu» sopra una figura interattiva */
const provaTu=(host,t)=>{const d=el('div','labtag','Prova tu'+(t?' · '+t:''));host.append(d);return d};

/* --- stelle: le missioni dentro le figure ---
   const m=missione(host,'id','testo della missione'); poi m(condizione) a ogni cambiamento: alla prima volta vera la stella si accende e resta salvata nel browser. */
const materiaQui=()=>location.pathname.split('/').filter(Boolean)[0]||'';
const stKey=id=>id.includes('|')?id:'mis|'+materiaQui()+'|'+id;
const haStella=id=>{try{return localStorage.getItem(stKey(id))==='1'}catch(e){return false}};
const stelleDi=n=>{const l=STELLE[n]||[];return {ok:l.filter(haStella).length,tot:l.length}};
function avviso(t){const d=el('div','avviso',t);d.setAttribute('role','status');(document.querySelector('dialog[open]')||document.body).append(d);requestAnimationFrame(()=>d.classList.add('su'));setTimeout(()=>d.classList.remove('su'),2400);setTimeout(()=>d.remove(),2900)}
/* dopo una stella: conta quelle della lezione aperta e lo dice in un avviso */
function festaStella(host){const a=host.closest('article.lesson')||document.querySelector('article.lesson:not([hidden])'),s=a?stelleDi(+a.dataset.n):{ok:0,tot:0};coriandoli(host);avviso('<b>★ '+UI.stella+'</b>'+(s.tot?' '+s.ok+' / '+s.tot:''));progresso()}
/* mentre si trascina un cursore o un disegno la missione aspetta: conta dove ci si ferma, non dove si passa */
let ditoGiu=false;const attesa=new Set();
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.stage'))ditoGiu=true},true);
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{ditoGiu=false;setTimeout(()=>[...attesa].forEach(f=>f()),0)},true));
function missione(host,id,testo){
  const d=el('div','mis','<b class="mst" aria-hidden="true">★</b><span><b>'+UI.misTag+'.</b> '+testo+'</span>');host.append(d);renderMath(d);
  let got=haStella(id);d.classList.toggle('got',got);
  let ult=false;const premia=()=>{attesa.delete(premia);if(!ult||got)return false;got=true;d.classList.add('got');try{localStorage.setItem(stKey(id),'1')}catch(e){}festaStella(d);return true};
  return ok=>{ult=!!ok;if(got)return false;if(ditoGiu){attesa.add(premia);return false}return premia()};
}
/* missione su una figura già esistente: controlla dopo ogni gesto. prova riceve {sl:[valori dei cursori], on:[testi dei pulsanti premuti], txt:testo della riga di risultato} */
function missioneSu(sel,id,testo,prova){
  const w=$(sel);if(!w)return;const st=w.closest('.stage')||w,m=missione(st,id,testo);let mosso=false;
  const vedi=()=>setTimeout(()=>{let ok=false;try{ok=prova({sl:[...st.querySelectorAll('label.sl input')].map(i=>+i.value),on:[...st.querySelectorAll('.btn[aria-pressed="true"]')].map(b=>b.textContent.trim()),
    txt:[...st.querySelectorAll('.out')].map(o=>o.textContent).join(' ').replace(/\s+/g,' ')})}catch(e){}m(mosso&&ok)},0);
  ['input','click','pointerup','keyup'].forEach(t=>st.addEventListener(t,()=>{mosso=true;vedi()}));
}
/* rende toccabile un disegno che si ridisegna a ogni gesto: f riceve il data-t dell'elemento toccato. Gli elementi si raggiungono anche con Tab e si premono con Invio o Spazio */
function toccabile(svg,f){
  const segna=()=>svg.querySelectorAll('[data-t]:not([tabindex])').forEach(e=>{e.setAttribute('tabindex','0');e.setAttribute('role','button')});
  svg.setAttribute('role','group');svg.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t)f(t.dataset.t)});
  svg.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest('[data-t]');if(!t)return;e.preventDefault();const k=t.dataset.t;f(k);segna();const n=svg.querySelector('[data-t="'+k+'"]');if(n)n.focus()});
  new MutationObserver(segna).observe(svg,{childList:true});
}
/* prima rispondi tu, poi vedi che cosa hanno scelto gli altri. d={id, q, o:[opzioni], p:[percentuali], c:[colori], dopo:testo, chi:'studenti'} */
function primaTu(host,d){
  const box=el('div','ptu'),q=el('p','ptq',d.q),row=el('div','ptr'),dopo=el('div','fb');dopo.setAttribute('aria-live','polite');let scelto=null;const key='ptu|'+materiaQui()+'|'+d.id;
  const bs=d.o.map((t,i)=>{const b=el('button','ptb');b.type='button';b.innerHTML='<i class="ptf"></i><span>'+t+'</span><b class="ptp"></b>';b.onclick=()=>apri(i,true);row.append(b);return b});
  function apri(i,u){if(scelto!==null)return;scelto=i;box.classList.add('aperto');
    bs.forEach((b,k)=>{b.classList.toggle('mio',k===i);b.disabled=true;b.querySelector('.ptf').style.cssText='width:'+d.p[k]+'%;background:'+((d.c&&d.c[k])||'#58C4DD');b.querySelector('.ptp').textContent=fmt(d.p[k])+'%'+(k===i?' · '+(UI.tuQui||'tu'):'')});
    dopo.innerHTML=d.dopo;renderMath(dopo);if(u){try{localStorage.setItem(key,String(i))}catch(e){}}if(d.fatto)d.fatto()}
  box.append(q,row,dopo);host.append(box);renderMath(box);
  let v=null;try{v=localStorage.getItem(key)}catch(e){}if(v!==null&&+v<bs.length)apri(+v,false);
  return box;
}

/* Algoritmi: colori delle variabili e piccoli attrezzi di disegno.
   Un colore per ruolo in tutto il corso: numero di vertici o lunghezza n ARANCIO, archi m VIOLA, probabilità p VERDE ACQUA,
   gradi, pesi, costi e stime GIALLO, insiemi S e ottimo VERDE, algoritmo e insieme T ROSA, taglio k, primi e matrici BLU, errori ROSSO. */
Object.assign(MAC,{'\\nn':col(ORG,'n'),'\\mm':col(PUR,'m'),'\\prb':col(TEAL,'p'),'\\dg':col(YEL,R`\deg`),'\\al':col(YEL,R`\alpha`),'\\Ss':col(GRN,'S'),'\\Tt':col(PINK,'T'),
  '\\opt':col(GRN,R`\mathrm{OPT}`),'\\alg':col(PINK,R`\mathrm{ALG}`),'\\kk':col(BLUE,'k'),'\\ww':col(YEL,'w'),'\\cc':col(YEL,'c'),'\\eps':col(PINK,R`\varepsilon`),'\\del':col(RED,R`\delta`),
  '\\lam':col(BLUE,R`\lambda`),'\\phiS':col(YEL,R`\varphi`),'\\PhiS':col(YEL,R`\Phi`),'\\pq':col(BLUE,'p'),'\\zz':col(TEAL,'z'),'\\xx':col(TEAL,'x'),
  '\\mA':col(BLUE,'A'),'\\mB':col(PUR,'B'),'\\mC':col(YEL,'C'),'\\Mt':col(PINK,'M'),'\\yy':col(TEAL,'y'),'\\Fz':col(GRN,'F_0'),'\\BB':col(ORG,'B'),'\\Dd':col(TEAL,'D'),'\\dd':col(ORG,'d')});
/* numeri in italiano: virgola decimale, meno vero; fk con il punto delle migliaia */
const fe=(v,d)=>{const p=Math.pow(10,d===undefined?2:d);return String(Math.round(v*p)/p).replace('-','−').replace('.',',')};
const fk=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.').replace('-','−');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rect=(x,y,w,h,f,st,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||'none')+'"'+(st?' stroke="'+st+'"':'')+(o||'')+'/>';
const line=(x1,y1,x2,y2,c,w,o)=>'<line x1="'+(+x1).toFixed(1)+'" y1="'+(+y1).toFixed(1)+'" x2="'+(+x2).toFixed(1)+'" y2="'+(+y2).toFixed(1)+'" stroke="'+c+'" stroke-width="'+(w||1.5)+'"'+(o||'')+'/>';
/* etichetta con contorno nero, leggibile sopra le linee */
const lbl=(x,y,t,c,o)=>{o=o||{};return '<text x="'+(+x).toFixed(1)+'" y="'+(+y).toFixed(1)+'" font-size="'+(o.s||13.5)+'" text-anchor="'+(o.a||'middle')+'"'+(o.w?' font-weight="'+o.w+'"':'')+' style="paint-order:stroke;stroke:#000;stroke-width:4px;fill:'+(c||'#fff')+'">'+t+'</text>'};
const MONO='font-family:ui-monospace,Menlo,Consolas,monospace';
const mono=(x,y,t,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||13)+'" text-anchor="'+(o.a||'start')+'"'+(o.w?' font-weight="'+o.w+'"':'')+' style="'+MONO+';fill:'+(o.f||'#ddd')+'">'+t+'</text>'};
/* cursore: etichetta, valore a destra scritto da show(v) */
const sld=(label,min,max,step,val,on,show)=>{const l=el('label','sl'),s=el('span','',label),i=el('input'),v=el('span','v');
  i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;i.oninput=()=>{v.textContent=show(+i.value);on(+i.value)};v.textContent=show(val);l.append(s,i,v);return l};
/* parole chiave di Python e commenti nei blocchi pre.code */
const PYK=/\b(import|from|as|for|in|if|else|def|return|while|True|False|None|and|or|not|print)\b/g;
function codeHL(root){root.querySelectorAll('pre.code:not([data-hl])').forEach(pre=>{pre.dataset.hl=1;
  [...pre.childNodes].forEach(n=>{if(n.nodeType!==3)return;
    const html=n.nodeValue.split('\n').map(ln=>{const k=ln.indexOf('#');const a=k<0?ln:ln.slice(0,k),c=k<0?'':ln.slice(k);
      return esc(a).replace(PYK,m=>'<span class="kw">'+m+'</span>')+(c?'<span style="color:var(--dim)">'+esc(c)+'</span>':'')}).join('\n');
    const sp=document.createElement('span');sp.innerHTML=html;n.replaceWith(...sp.childNodes)})})}

/* miniature delle lezioni: richiamano la figura principale di ciascuna */
(function(){
  const sv=s=>'<svg viewBox="0 0 108 72" aria-hidden="true">'+s+'</svg>',c=(x,y,r,f,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>',l=(a,b,d,e,f,w,o)=>'<line x1="'+a+'" y1="'+b+'" x2="'+d+'" y2="'+e+'" stroke="'+f+'" stroke-width="'+(w||2)+'"'+(o||'')+'/>',ax='<path d="M14 8V62H98" fill="none" stroke="#fff" stroke-width="1.5"/>';
  THUMB[1]=sv(ax+'<path d="M16 60Q60 56 92 12" fill="none" stroke="'+PINK+'" stroke-width="2.6"/>'+l(16,60,94,54,BLUE,2.6)+[40,60,80].map((x,i)=>c(x,[54,45,28][i],3.6,PINK)+c(x,[58,56.8,55.2][i],3.6,BLUE)).join(''));
  THUMB[2]=sv([[34,64,74,64],[74,64,74,36],[74,36,34,36],[34,36,34,64],[34,64,74,36],[74,64,34,36],[34,36,54,10],[54,10,74,36]].map(a=>l(...a,YEL,2.4)).join('')+[[34,64,RED],[74,64,RED],[74,36,'#fff'],[34,36,'#fff'],[54,10,'#fff']].map(a=>c(a[0],a[1],4.6,a[2])).join(''));
  THUMB[3]=sv((()=>{const P=[[20,18],[36,10],[50,24],[34,34],[66,14],[72,32],[56,42],[88,22],[40,54],[70,54],[90,46],[16,42],[22,60],[94,62]],E=[[0,1],[1,2],[2,3],[2,4],[4,5],[5,6],[3,6],[4,7],[6,8],[6,9],[5,9],[9,10]];return E.map(([a,b])=>l(...P[a],...P[b],'#b9b34a',1.8)).join('')+P.map((p,i)=>c(p[0],p[1],4,i<11?YEL:i<13?BLUE:'#777')).join('')+l(16,42,22,60,BLUE,1.8)})());
  THUMB[4]=sv((()=>{const A=[[14,36],[26,14],[46,24],[42,50],[24,58]],B=A.map(([x,y])=>[108-x,y]),k=(P,f)=>P.map((p,i)=>P.slice(i+1).map(q=>l(...p,...q,f,1.6)).join('')).join('');return k(A,'#4f7a3c')+k(B,'#7c4674')+l(46,24,62,24,ORG,3.4)+A.map(p=>c(...p,4.4,GRN)).join('')+B.map(p=>c(...p,4.4,PINK)).join('')})());
  THUMB[5]=sv((()=>{const P=[[30,36],[78,36]];return [-13,0,13].map(k=>'<path d="M30 36Q54 '+(36+k*1.7)+' 78 36" fill="none" stroke="'+ORG+'" stroke-width="2.6"/>').join('')+c(30,36,15,'#2c4a22',' stroke="'+GRN+'" stroke-width="2.4"')+c(78,36,15,'#4a1d43',' stroke="'+PINK+'" stroke-width="2.4"')+[[25,31],[35,33],[29,43]].map(p=>c(...p,2.6,'#fff')).join('')+[[73,31],[84,34],[75,43],[84,43]].map(p=>c(...p,2.6,'#fff')).join('')})());
  THUMB[6]=sv(l(8,58,100,58,'#555',1.4)+l(8,14,100,14,GRN,1.6)+(()=>{const v=[58,47,36,47,36,25,36,25,14];return v.slice(1).map((y,i)=>l(10+i*11,v[i],21+i*11,y,YEL,2.6)).join('')+v.map((y,i)=>c(10+i*11,y,3,i===8?GRN:YEL)).join('')})());
  THUMB[7]=sv(l(6,38,102,38,'#666',1.4)+'<path d="'+(()=>{let d='';for(let i=0;i<=80;i++){const x=-2.13+4.26*i/80,y=x*(x*x-1)*(x*x-4);d+=(i?'L':'M')+(54+x*22).toFixed(1)+' '+(38-y*6.4).toFixed(1)}return d})()+'" fill="none" stroke="'+YEL+'" stroke-width="2.6"/>'+[-2,-1,0,1,2].map(x=>c(54+x*22,38,3.6,RED)).join(''));
  THUMB[8]=sv((()=>{const P=[[22,14],[8,58],[36,58]],Q=[[86,14],[72,58],[100,58]],t=(A,f)=>A.map((p,i)=>l(...p,...A[(i+1)%3],f,2.6)).join('');return t(P,ORG)+t(Q,PUR)+[[0,0],[1,1],[2,2]].map(([a,b])=>l(...P[a],...Q[b],'#4b565c',1.5)).join('')+P.map(p=>c(...p,4.2,'#fff')).join('')+Q.map(p=>c(...p,4.2,'#fff')).join('')})());
  THUMB[9]=sv((()=>{let d='';for(let i=0;i<16;i++)for(let j=0;j<16;j++){if(((~i)&j&15)===0)d+='M'+(22+j*4)+' '+(4+i*4)+'h3.4v3.4h-3.4z'}return '<path d="'+d+'" fill="'+YEL+'"/>'})());
  THUMB[10]=sv((()=>{const P=[[8,34],[14,56],[36,62],[40,28],[42,47],[52,26],[62,47],[72,22],[78,45],[92,18],[93,59]],T=[[5,3],[4,2],[8,6],[4,3],[10,8],[6,4],[7,5],[1,0],[9,7],[2,1]],G=[0,1,2,4,6,8,10,9,7,5,3];return '<path d="M'+G.map(i=>P[i].join(' ')).join('L')+'Z" fill="none" stroke="'+GRN+'" stroke-width="1.6" stroke-dasharray="3 3" opacity=".8"/>'+T.map(([a,b])=>l(...P[a],...P[b],BLUE,2.8)).join('')+P.map(p=>c(...p,3,'#fff')).join('')})());
  THUMB[11]=sv([[0,1,2,3,4,5,6,7,8,9,10,11],[0,2,3,5,8,9,11],[0,3,5,9],[3,9],[3]].map((r,i)=>'<rect x="8" y="'+(5+i*13)+'" width="92" height="10" rx="5" fill="#1b262c"/>'+r.map(k=>c(13.5+k*7.4,10+i*13,2.7,i===4?YEL:BLUE)).join('')).join(''));
  THUMB[13]=sv([[0,2],[1,0],[1,1],[2,1],[3,3],[2,3]].map(([a,b])=>l(30,9+a*17,80,9+b*17,'#4a565c',1.6)).join('')+[[0,1],[1,2],[2,0],[3,3]].map(([a,b])=>l(30,9+a*17,80,9+b*17,BLUE,3.2)).join('')+[0,1,2,3].map(i=>c(30,9+i*17,5,ORG)+c(80,9+i*17,5,PINK)).join(''));
  THUMB[15]=sv([1,1,1,1,1,1,1,8].map((h,i)=>'<rect x="'+(9+i*11.6)+'" y="'+(62-h*6.4)+'" width="8.6" height="'+(h*6.4)+'" rx="1.5" fill="'+(i===7?YEL:BLUE)+'"/>').join('')+l(6,63,104,63,'#5b676d',1.6));
  THUMB[115]=sv([0,1,2,3].map(i=>'<rect x="16" y="'+(9+i*14)+'" width="10" height="10" rx="2" fill="none" stroke="'+(i===2?RED:GRN)+'" stroke-width="1.6"/>'+l(34,14+i*14,i%2?78:94,14+i*14,'#7c878d',2)+(i===2?l(18,11+i*14,24,17+i*14,RED,1.8)+l(24,11+i*14,18,17+i*14,RED,1.8):l(18.5,14.5+i*14,20.5,17+i*14,GRN,1.8)+l(20.5,17+i*14,24.5,11+i*14,GRN,1.8))).join(''));
})();

/* Algoritmi: componenti comuni alle lezioni (dopo macro.js e thumbs.js, prima di lN.js).
   Ogni lezione N tiene tutto in js/lN.js: STELLE[N], INIT[N] (figure con le missioni), LAB[N] (la sfida), MAPPA[N], QZ, EX.
   La prima parte viene da materie/cp/js/shared.js, con i testi in italiano; in fondo i grafi. */
const tela=(w,h,label,maxw)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.style.cssText='width:100%;max-width:'+(maxw||'38rem');return s};
const bene=t=>'<span class="ok">'+t+'</span>',male=t=>'<span class="bad">'+t+'</span>',cod=t=>'<code>'+t+'</code>',num=v=>'<span class="num">'+v+'</span>';
const kol=(c,t)=>'<span class="k-'+NAME[c]+'">'+t+'</span>';
const riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};
const neg=v=>String(v).replace('-','−').replace('.',','),f1=v=>neg(v.toFixed(1)),f2=v=>neg(v.toFixed(2)),f3=v=>neg(v.toFixed(3));
/* cursore: .input è il comando, .set(v) lo sposta senza chiamare on */
const cur=(label,min,max,step,val,on,show)=>{show=show||neg;const l=sld(label,min,max,step,val,on,show);l.input=l.querySelector('input');l.set=v=>{l.input.value=v;l.querySelector('.v').textContent=show(+v)};return l};
/* un pulsante per opzione, uno premuto alla volta */
const scelta=(titolo,opz,val,on)=>{const bs=opz.map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{bs.forEach((x,i)=>press(x,opz[i][0]===v));on(v)};press(b,v===val);return b});const g=group(titolo,bs);g.bs=bs;g.set=v=>bs.forEach((x,i)=>press(x,opz[i][0]===v));return g};
const pieno=t=>{const b=btn(t);b.classList.add('solid');return b};
const punto=(x,y,r,f,o)=>'<circle cx="'+(+x).toFixed(1)+'" cy="'+(+y).toFixed(1)+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';
const BBG='rgba(88,196,221,.16)',PBG='rgba(220,117,205,.24)',TBG='rgba(92,208,179,.22)',OBG='rgba(255,134,47,.2)',LBG='rgba(202,163,232,.2)',RBG='rgba(252,98,85,.22)',GBG='rgba(131,193,103,.24)',YBG='rgba(255,255,0,.16)';
/* numeri casuali con seme (mulberry32), uguali a ogni visita; rN è una normale standard */
const seme=s=>{s=s>>>0||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const rN=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
const mescola=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calmo=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* movimento che dura ms: f(u) con u da 0 a 1, ammorbidito; end() alla fine */
function moto(ms,f,end){let id=0,on=true,t0=null;const fine=()=>{on=false;f(1);if(end)end()};
  if(calmo()||ms<=0){fine();return {stop(){}}}
  const fr=t=>{if(!on)return;if(t0===null)t0=t;const u=(t-t0)/ms;if(u>=1)fine();else{f(ease(Math.max(0,u)));id=requestAnimationFrame(fr)}};id=requestAnimationFrame(fr);
  return {stop(){on=false;cancelAnimationFrame(id)}}}
/* pulsante avvia / pausa attorno a un passo ripetuto ogni ms; step restituisce false quando non c'è più niente da fare */
function corsa(label,step,ms,pausa){const b=pieno(label);let id=null;const stop=()=>{if(id!==null){clearInterval(id);id=null;b.textContent=label}};
  const tic=()=>{if(!b.isConnected||b.offsetParent===null&&!document.getElementById('V'))return stop();if(step()===false)stop()};
  b.start=()=>{if(id===null){b.textContent=pausa||'Pausa';id=setInterval(tic,ms);tic()}};b.stop=stop;b.onclick=()=>id===null?b.start():stop();b.attivo=()=>id!==null;return b}
/* algoritmo passo per passo con i controlli da video: draw(k,user) disegna il passo k di n */
function passi(host,n,draw,o){o=o||{};const P='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',Q='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" fill="currentColor"/></svg>',
    A=d=>'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+(d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const bar=el('div','player passi'),b=el('button','',P),pr=el('button','',A(-1)),nx=el('button','',A(1)),tm=el('span','tm'),sc=el('input');[b,pr,nx].forEach(x=>{x.type='button'});b.setAttribute('aria-label',UI.play);pr.setAttribute('aria-label','Passo precedente');nx.setAttribute('aria-label','Passo successivo');
  sc.type='range';sc.min=0;sc.max=n;sc.step=1;sc.value=0;sc.setAttribute('aria-label',UI.seek);bar.append(b,pr,nx,tm,sc);host.append(bar);let k=0,id=null;
  const show=u=>{sc.value=k;tm.textContent=k+' / '+n;pr.disabled=k<=0;nx.disabled=k>=n;draw(k,u)},stop=()=>{if(id!==null){clearInterval(id);id=null}b.innerHTML=P;b.setAttribute('aria-label',UI.play)};
  const go=(v,u)=>{k=clamp(Math.round(v),0,n);show(u)};b.onclick=()=>{if(id!==null)return stop();if(k>=n)go(0,true);b.innerHTML=Q;b.setAttribute('aria-label',UI.pause);id=setInterval(()=>{if(k>=n||!bar.isConnected)return stop();go(k+1,true);if(k>=n)stop()},o.ms||850)};
  pr.onclick=()=>{stop();go(k-1,true)};nx.onclick=()=>{stop();go(k+1,true)};sc.addEventListener('input',()=>{stop();go(+sc.value,true)});
  const api={bar,go,stop,get k(){return k},get n(){return n},reset(m){stop();n=m===undefined?n:m;sc.max=n;k=0;show(false)}};show(false);return api}
/* ---- frecce e nodi: le punte sono disegnate a mano, così ogni freccia ha il suo colore ---- */
/* freccia da (x1,y1) a (x2,y2). o: c colore, w spessore, k curvatura, r1 r2 distacco alle estremità, dash, op, h punta, t etichetta, tc ts colore e corpo, tp posizione lungo la freccia, td distanza, head false = linea senza punta */
function freccia(x1,y1,x2,y2,o){o=o||{};const c=o.c||'#777',w=o.w||2,k=o.k||0,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=dy/L,ny=-dx/L,mx=(x1+x2)/2+nx*k*L,my=(y1+y2)/2+ny*k*L;
  const a1=Math.atan2(my-y1,mx-x1),a2=Math.atan2(y2-my,x2-mx),h=o.head===false?0:(o.h||8+w),sx=x1+Math.cos(a1)*(o.r1||0),sy=y1+Math.sin(a1)*(o.r1||0),ex=x2-Math.cos(a2)*(o.r2||0),ey=y2-Math.sin(a2)*(o.r2||0),bx=ex-Math.cos(a2)*h*.8,by=ey-Math.sin(a2)*h*.8,F=v=>v.toFixed(1);
  let s='<path d="M'+F(sx)+' '+F(sy)+(k?'Q'+F(mx)+' '+F(my)+' ':'L')+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+(o.cap?' stroke-linecap="round"':'')+'/>';
  if(h){const p=(d,q)=>F(ex-Math.cos(a2)*d+Math.cos(a2+Math.PI/2)*q)+' '+F(ey-Math.sin(a2)*d+Math.sin(a2+Math.PI/2)*q);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+p(h,h*.46)+'L'+p(h*.72,0)+'L'+p(h,-h*.46)+'Z" fill="'+c+'"/>'}
  if(o.t!==undefined&&o.t!==''){const t=o.tp===undefined?.5:o.tp,q=1-t,px=q*q*sx+2*q*t*mx+t*t*ex,py=q*q*sy+2*q*t*my+t*t*ey,d=o.td===undefined?12:o.td;s+=lbl(F(px+nx*d),F(py+ny*d+(o.ts||14)*.35),o.t,o.tc||YEL,{s:o.ts||14,w:600})}
  return o.op!==undefined?'<g opacity="'+o.op+'">'+s+'</g>':s}
/* cappio su un nodo, verso la direzione ang (gradi) */
function anello(x,y,r,ang,o){o=o||{};const a=ang*Math.PI/180,q=o.q||r*1.15,cx=x+Math.cos(a)*(r+q*.62),cy=y+Math.sin(a)*(r+q*.62),b=Math.PI+a,g=.62,F=v=>v.toFixed(1),c=o.c||'#777',w=o.w||2,s0=b+g,s1=b-g+2*Math.PI-.16;
  const p=t=>[cx+q*Math.cos(t),cy+q*Math.sin(t)],[ax,ay]=p(s0),[bx,by]=p(s1),t2=s1+Math.PI/2+.22,h=8+w;let s='<path d="M'+F(ax)+' '+F(ay)+'A'+F(q)+' '+F(q)+' 0 1 1 '+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  const [ex,ey]=p(b-g+2*Math.PI),z=(d,k)=>F(ex-Math.cos(t2)*d+Math.cos(t2+Math.PI/2)*k)+' '+F(ey-Math.sin(t2)*d+Math.sin(t2+Math.PI/2)*k);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+z(h,h*.46)+'L'+z(h*.72,0)+'L'+z(h,-h*.46)+'Z" fill="'+c+'"/>';
  if(o.t!==undefined)s+=lbl(F(x+Math.cos(a)*(r+q*1.62+(o.td||12))),F(y+Math.sin(a)*(r+q*1.62+(o.td||12))+5),o.t,o.tc||YEL,{s:o.ts||14,w:600});return s}
/* nodo: cerchio con il nome. o: r, f riempimento, c bordo, w spessore, tc colore del testo, s corpo, t data-t */
const nodo=(x,y,name,o)=>{o=o||{};const r=o.r||18;return '<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+'"':'')+(o.op!==undefined?' opacity="'+o.op+'"':'')+'>'+(o.t!==undefined?punto(x,y,r+7,'transparent'):'')+(o.f&&o.f[0]!=='#'?punto(x,y,r,'#0b1013'):'')+punto(x,y,r,o.f||'#111',' stroke="'+(o.c||'#bbb')+'" stroke-width="'+(o.w||2)+'"')+(name===''?'':tx((+x).toFixed(1),(+y+(o.s||16)*.36).toFixed(1),name,{s:o.s||16,f:o.tc||'#fff',w:600}))+'</g>'};
/* ---- tabelle di numeri ---- o: cw ch, s corpo, fmt(v,i,j), fill fc st sw wt funzioni di (i,j), rows cols etichette, lc colore, t prefisso di data-t, title */
function tab(x,y,A,o){o=o||{};const cw=o.cw||44,ch=o.ch||32,fs=o.s||15,q=(f,i,j,d)=>{const v=f?f(i,j):undefined;return v===undefined||v===null||v===false?d:v};let s='';
  if(o.title)s+=(o.tm?mono:tx)(x+A[0].length*cw/2,y-(o.cols?28:10),o.title,{s:15,f:o.tcol||'#fff',a:'middle',w:600});
  if(o.cols)o.cols.forEach((c,j)=>{s+=tx(x+j*cw+cw/2,y-8,c,{s:13.5,f:q(o.cc,j,0,o.lc||GRAY)})});if(o.rows)o.rows.forEach((c,i)=>{s+=tx(x-9,y+i*ch+ch/2+5,c,{s:13.5,f:q(o.rc,i,0,o.lc||GRAY),a:'end'})});
  const late=[];A.forEach((R,i)=>R.forEach((v,j)=>{const X=x+j*cw,Y=y+i*ch,w=q(o.sw,i,j,1),t=o.fmt?o.fmt(v,i,j):v;const g='<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+','+i+','+j+'"':'')+(o.cls?' class="'+o.cls(i,j)+'"':'')+'>'+rect(X,Y,cw,ch,q(o.fill,i,j,'#0d0d0d'),q(o.st,i,j,'#4a4a4a'),' stroke-width="'+w+'"'+(o.rx?' rx="'+o.rx+'"':''))+(t===''||t===null||t===undefined?'':tx(X+cw/2,(Y+ch/2+fs*.36).toFixed(1),t,{s:fs,f:q(o.fc,i,j,'#fff'),w:q(o.wt,i,j,0)}))+'</g>';if(w>1)late.push(g);else s+=g}));
  return s+late.join('')}
/* ---- assi per una funzione di una variabile ---- */
let assiId=0;
function assi(o){const W=o.W,H=o.H,l=o.l===undefined?48:o.l,r=o.r===undefined?16:o.r,t=o.t===undefined?14:o.t,b=o.b===undefined?42:o.b,[a,c]=o.x,[d,e]=o.y,id='ax'+(++assiId),F=v=>v.toFixed(1);
  const X=v=>l+(v-a)/(c-a)*(W-l-r),Y=v=>H-b-(v-d)/(e-d)*(H-t-b),IX=p=>a+(p-l)/(W-l-r)*(c-a),IY=p=>d+(H-b-p)/(H-t-b)*(e-d);
  return {W,H,X,Y,IX,IY,x:o.x,y:o.y,id,clip:s=>'<g clip-path="url(#'+id+')">'+s+'</g>',
    base:(tx_,ty,lx,ly,g)=>{let s='<defs><clipPath id="'+id+'"><rect x="'+l+'" y="'+t+'" width="'+(W-l-r)+'" height="'+(H-t-b)+'"/></clipPath></defs>';
      ty.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];if(g!==false)s+=line(l,F(Y(p)),W-r,F(Y(p)),'#1f1f1f',1);s+=tx(l-8,F(Y(p)+4.6),n,{s:13,f:GRAY,a:'end'})});tx_.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];s+=tx(F(X(p)),H-b+19,n,{s:13,f:GRAY})});
      s+='<path d="M'+l+' '+t+'V'+(H-b)+'H'+(W-r)+'" fill="none" stroke="#fff" stroke-width="1.4"/>';if(lx)s+=tx((l+W-r)/2,H-4,lx,{s:13.5,f:GRAY});if(ly)s+=tx(14,(t+H-b)/2,ly,{s:13.5,f:GRAY,x:' transform="rotate(-90 14 '+(t+H-b)/2+')"'});return s},
    curva:(f,col_,w,ex,n,u,v)=>{const A=u===undefined?a:u,B=v===undefined?c:v,N=n||160;let p='';for(let i=0;i<=N;i++){const x=A+(B-A)*i/N,y=f(x);if(!isFinite(y))continue;p+=(p?'L':'M')+F(X(x))+' '+F(clamp(Y(y),-2e3,4e3))}return '<path d="'+p+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'"'+(ex||'')+'/>'},
    poli:(P,col_,w,ex)=>P.length?'<path d="'+P.map((q,i)=>(i?'L':'M')+F(X(q[0]))+' '+F(clamp(Y(q[1]),-2e3,4e3))).join('')+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'" stroke-linejoin="round"'+(ex||'')+'/>':''}}
/* ---- codice Python che si accende riga per riga ---- */
const PYT=/(#.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(import|from|as|for|in|if|elif|else|def|class|return|while|break|continue|True|False|None|and|or|not|is|lambda|print|raise|assert)\b/gm;
const pyHL=s=>{let o='',k=0;s.replace(PYT,(m,c,q,w,i)=>{o+=esc(s.slice(k,i))+(c?'<span class="cdc">'+esc(c)+'</span>':q?'<span class="cdq">'+esc(q)+'</span>':'<span class="kw">'+w+'</span>');k=i+m.length;return m});return o+esc(s.slice(k))};
function codice(host,src,o){o=o||{};const d=el('div','cdx'+(o.cls?' '+o.cls:'')),L=src.replace(/\n$/,'').split('\n').map(t=>{const r=el('div','cl',pyHL(t)||' ');d.append(r);return r});if(host)host.append(d);
  return {el:d,L,hl(k,cls){const K=k===undefined||k===null?[]:[].concat(k);L.forEach((r,i)=>{r.className='cl'+(K.includes(i)?' on'+(cls?' '+cls:''):'')})}}}
/* valori delle variabili accanto al codice */
const spia=host=>{const d=el('div','cdv');if(host)host.append(d);return {el:d,set:P=>{d.innerHTML=P.map(([k,v,c])=>'<span><code>'+k+'</code> = <b'+(c?' style="color:'+c+'"':'')+'>'+v+'</b></span>').join('')}}};
/* due colonne che diventano una sul telefono */
const affianca=(host,...k)=>{const d=el('div','cdduo');k.forEach(x=>{const c=el('div');[].concat(x).forEach(y=>c.append(y));d.append(c)});host.append(d);return d};
/* la sfida che chiude la lezione: obiettivo, stella, coriandoli. Restituisce la funzione da chiamare alla vittoria */
function sfida(host,id,goal){const t=el('div','labtag','Sfida · '+goal),s=el('b','sfok');t.append(s);host.append(t);const key='sfida|alg|'+id;try{if(localStorage.getItem(key)==='1')s.textContent='★'}catch(e){}
  return ()=>{if(s.textContent){coriandoli(host);return}s.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}festaStella(host)}}
/* gioco di domande con due o più risposte: J=[[domanda,indice della risposta,perché]], B=[etichette] */
function smista(h,J,B,o){o=o||{};let i=0,g=0,fb='';const q=el('p','ptq'),u=out(),pal=el('div','ctl'),again=btn('Rigioca'),b=B.map((t,k)=>{const z=btn(t,true);z.onclick=()=>{const ok=J[i][1]===k;if(ok)g++;fb='<b>'+(ok?bene('Giusto'):male('No'))+'.</b> '+J[i][2];i++;draw(true)};return z});again.onclick=()=>{i=g=0;fb='';draw()};pal.setAttribute('aria-hidden','true');
  h.append(el('div','pick',o.pick||''),q,riga(...b),riga(again),pal,u);const draw=user=>{const fin=i>=J.length;q.innerHTML=fin?'Giro finito: '+g+' su '+J.length+'.':(i+1)+' di '+J.length+': '+J[i][0];renderMath(q);b.forEach(x=>{x.hidden=fin});again.parentNode.hidden=!fin;pal.innerHTML=J.map((_,k)=>'<i style="width:.8rem;height:.8rem;border-radius:50%;background:'+(k<i?BLUE:'#333')+'"></i>').join('');u.innerHTML=fb||(o.hint||'');renderMath(u);if(user&&o.on)o.on(fin&&g===J.length,g)};draw();return {draw}}
/* colore fra due colori esadecimali */
const sfuma=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(t,0,1)).toString(16).padStart(2,'0')).join('')};
/* ---- grafi non orientati ---- G={P:[[x,y]..],E:[[a,b,peso]..],N:[nomi] (se manca, 1, 2, 3...)}
   o: r raggio, s corpo, e(i)->{c,w,dash,op,t,tc,k}, n(i)->{f,c,w,tc,r,op,nome}, te tn = archi o nodi toccabili (data-t 'e3', 'n5'), peso = scrive i pesi, base = colore degli archi */
function rete(G,o){o=o||{};const r=o.r||16,n=G.P.length;let a='',b='',t='';const cnt={},seen={};G.E.forEach(e=>{const k=Math.min(e[0],e[1])+'_'+Math.max(e[0],e[1]);cnt[k]=(cnt[k]||0)+1});
  G.E.forEach((e,i)=>{const h=o.e?o.e(i):null;if(h===false)return;const g=h||{},[x1,y1]=G.P[e[0]],[x2,y2]=G.P[e[1]],q=Math.min(e[0],e[1])+'_'+Math.max(e[0],e[1]),m=cnt[q],z=seen[q]=(seen[q]||0)+1;let k=g.k!==undefined?g.k:e[3]||0;if(m>1)k=(z-(m+1)/2)*Math.min(.32,1.1/m)*(e[0]<e[1]?1:-1);
    const lab=g.t!==undefined?g.t:o.peso?fe(e[2],2):undefined;
    const L=freccia(x1,y1,x2,y2,{c:g.c||o.base||'#5b676d',w:g.w||2.2,head:false,k,dash:g.dash,op:g.op,cap:true,t:lab===undefined?undefined:lab,tc:g.tc||(g.c||YEL),ts:o.ts||14.5,td:o.td===undefined?0:o.td});if(g.top)b+=L;else a+=L;
    if(o.te&&g.tap!==false){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,mx=(x1+x2)/2+dy/l*k*l,my=(y1+y2)/2-dx/l*k*l;t+='<path class="tocca" data-t="e'+i+'" d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'" fill="none" stroke="#000" stroke-opacity="0" stroke-width="'+(o.tw||20)+'"/>'}});
  let v='';G.P.forEach((p,i)=>{const g=o.n?o.n(i)||{}:{};if(g===false||g.via)return;v+=nodo(p[0],p[1],g.nome!==undefined?g.nome:o.muto?'':G.N?G.N[i]:i+1,{r:g.r||r,s:o.s||(r>14?15:r*.95),f:g.f||'#10181c',c:g.c||'#cfd8dc',w:g.w||2,tc:g.tc,op:g.op,t:o.tn?'n'+i:undefined})});
  return a+b+t+v}
/* tocco su un grafo: fn(nodo), fa(arco) */
const toccaG=(svg,fn,fa)=>toccabile(svg,k=>k[0]==='n'?fn&&fn(+k.slice(1)):k[0]==='e'?fa&&fa(+k.slice(1)):0);
const gradi=(n,E)=>{const d=Array(n).fill(0);E.forEach(e=>{d[e[0]]++;d[e[1]]++});return d};
/* componenti connesse: c[i] = etichetta del vertice i, k = quante sono, s = grandezze in ordine decrescente */
const comp=(n,E)=>{const p=Array.from({length:n},(_,i)=>i),f=x=>{while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x};E.forEach(e=>{const a=f(e[0]),b=f(e[1]);if(a!==b)p[a]=b});const m=new Map(),c=p.map((_,i)=>{const q=f(i);if(!m.has(q))m.set(q,m.size);return m.get(q)}),z=Array(m.size).fill(0);c.forEach(x=>z[x]++);return {c,k:m.size,s:z.slice().sort((a,b)=>b-a)}};
const viciniDi=(n,E)=>{const V=Array.from({length:n},()=>[]);E.forEach(([a,b])=>{V[a].push(b);V[b].push(a)});return V};
/* distanze in archi da s (visita in ampiezza); -1 se non raggiungibile */
const ampiezza=(V,s)=>{const d=Array(V.length).fill(-1);d[s]=0;const Q=[s];for(let i=0;i<Q.length;i++)V[Q[i]].forEach(w=>{if(d[w]<0){d[w]=d[Q[i]]+1;Q.push(w)}});return d};
const cerchio=(n,cx,cy,R,a0)=>Array.from({length:n},(_,i)=>{const a=(a0===undefined?-Math.PI/2:a0)+2*Math.PI*i/n;return [cx+R*Math.cos(a),cy+R*Math.sin(a)]});
const TINTE=[BLUE,PINK,GRN,ORG,PUR,TEAL,YEL,RED,'#9fb4ff','#ffb3c7','#c9c98a','#7fd6ea'];
/* barre orizzontali con etichetta e valore: B=[[testo,valore,colore,scritta]] */
const barre=(x,y,w,B,mx,o)=>{o=o||{};const h=o.h||26,g=o.g||12,l=o.l||150;return B.map(([t,v,c,z],i)=>{const Y=y+i*(h+g),W=Math.max(1.5,Math.min(1,v/mx)*w);return tx(x+l-10,Y+h/2+5,t,{s:o.s||14,a:'end',f:'#ddd'})+rect(x+l,Y,W.toFixed(1),h,c,null,' rx="4" fill-opacity=".85"')+tx((x+l+W+8).toFixed(1),Y+h/2+5,z===undefined?neg(v):z,{s:o.s||14,a:'start',f:'#fff',w:600})}).join('')};
/* fattoriale, coefficiente binomiale, distribuzione binomiale */
const binom=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const lgam=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s};
const pbin=(n,p,k)=>p<=0?+(k===0):p>=1?+(k===n):Math.exp(lgam(n)-lgam(k)-lgam(n-k)+k*Math.log(p)+(n-k)*Math.log(1-p));
const apice=v=>String(v).split('').map(c=>c==='-'||c==='−'?'⁻':c==='n'?'ⁿ':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join(''),pedice=v=>String(v).split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[+c]).join('');

/* Lezione 1: che cosa vuol dire pensare per algoritmi */
(function(){
STELLE[1]=['sguardi','unora','manca','isole','seiponti','sfida|alg|budget'];
INIT[1]=function(){
  codeHL($('#lezione-1'));
  /* due modi di contare, uno sguardo alla volta */
  (function(){
    const h=$('#a1conta'),A=[3,1,4,1,5,2,3,1,4,3,2,1],n=12;let t=0,bet=24,run=false;const svg=tela(560,330,'Una lista di dodici numeri letta da due metodi di conteggio','36rem'),o=out();
    const sl=cur('la tua scommessa: sguardi del primo metodo',12,240,12,bet,v=>{bet=v;draw()}),b=corsa('Falli partire',()=>{t++;draw(1);return t<n*n},45),z=btn('Ricomincia');z.onclick=()=>{b.stop();t=0;draw()};h.append(sl,svg,riga(b,z),o);const m=missione(h,'sguardi','Scommetti il numero giusto di sguardi, poi fai correre i due metodi fino in fondo.');
    const riga_=(y,on,ref,done,c)=>A.map((v,i)=>rect(24+i*43,y,39,39,i===on?c:done(i)?'#1d2a22':'#0d1114',i===ref?ORG:'#46525a',' rx="7" stroke-width="'+(i===ref?3:1.3)+'"')+tx(24+i*43+19.5,y+26,v,{s:17,f:i===on?'#000':'#fff',w:600})).join('');
    const conti=(y,C,c)=>[1,2,3,4,5].map((v,k)=>rect(140+k*62,y,54,30,'#0b0f12',C[v]?c:'#333',' rx="6"')+tx(140+k*62+27,y+20.5,v+': '+(C[v]||'·'),{s:15,f:C[v]?'#fff':'#666'})).join('');
    function draw(u){const i=Math.floor(Math.max(0,t-1)/n),j=t?(t-1)%n:-1,fin=t>=n*n,C1={},C2={};for(let k=0;k<(fin?n:Math.floor(t/n));k++)C1[A[k]]=A.filter(x=>x===A[k]).length;for(let k=0;k<Math.min(t,n);k++)C2[A[k]]=(C2[A[k]]||0)+1;
      svg.innerHTML=tx(24,22,'rilegge tutta la lista per ogni numero',{s:14.5,a:'start',f:PINK,w:600})+tx(538,22,Math.min(t,n*n)+' sguardi',{s:14.5,a:'end',f:'#fff',w:600})+riga_(34,fin?-1:j,t&&!fin?i:-1,k=>k<(fin?n:Math.floor(t/n)),PINK)+conti(90,C1,PINK)+line(24,146,540,146,'#2b3338',1)+tx(24,182,'una lettura sola, con il foglio',{s:14.5,a:'start',f:BLUE,w:600})+tx(538,182,Math.min(t,n)+' sguardi',{s:14.5,a:'end',f:'#fff',w:600})+riga_(194,t<=n?t-1:-1,-1,k=>k<Math.min(t,n),BLUE)+conti(250,C2,BLUE)+(t>=n?tx(490,271,'finito',{s:15,f:BLUE,w:600}):'')+(fin?tx(490,111,'finito',{s:15,f:PINK,w:600}):'');
      o.innerHTML=!t?'Il bordo arancione segna il numero di cui si sta facendo il conto.':fin?'Il primo ha guardato '+num(144)+' caselle, il secondo '+num(12)+'. '+(bet===144?bene('Scommessa vinta')+': 12 riletture di 12 caselle.':'Avevi scommesso '+bet+': rifletti su quante caselle legge per <em>ogni</em> numero, e riprova.'):t<n?'I due metodi vanno alla stessa velocità: uno sguardo per scatto.':'Il secondo ha finito dopo 12 sguardi. Il primo è al numero '+(i+1)+' di 12.';if(u)m(fin&&bet===144)}
    draw();
  })();
  /* tempi misurati e previsione */
  (function(){
    const h=$('#a1tempi'),X=[100,200,300,400,500,600,700,800,900,1000],T1=[.000051541,.000205166,.000476709,.000840375,.00129775,.0018785,.002526292,.003277709,.004125333,.004830792],T2=[.000003958,.000007584,.000011,.000014417,.000018167,.000024917,.000025167,.000029541,.000033,.000035666];
    const NN=[1e3,2e3,5e3,1e4,2e4,5e4,1e5,2e5,5e5,1e6,2e6,5e6,1e7],g1=n=>T1[9]*(n/1000)**2,g2=n=>T2[9]*n/1000;let k=0;
    const dur=s=>s<1e-3?fe(s*1e6,0)+' milionesimi di secondo':s<1?fe(s*1e3,s<.01?1:0)+' millesimi di secondo':s<90?fe(s,s<10?1:0)+' secondi':s<5400?fe(s/60,0)+' minuti':s<172800?fe(s/3600,1)+' ore':fe(s/86400,1)+' giorni';
    const M=assi({W:560,H:360,l:78,r:14,t:16,b:46,x:[2,7],y:[-6,6]}),L=Math.log10,svg=tela(560,360,'Tempi dei due metodi al crescere della lunghezza della lista','36rem'),o=out();
    h.append(svg,cur('lunghezza della lista',0,12,1,0,v=>{k=v;draw(1)},v=>fk(NN[v])),o);const m=missione(h,'unora','Fermati sulla prima lunghezza per cui il primo metodo supera un\'ora.');
    function draw(u){const n=NN[k],a=g1(n),b=g2(n),lx=M.X(L(n));svg.innerHTML=M.base([[2,'100'],[3,'1.000'],[4,'10.000'],[5,'100.000'],[6,'1 mln'],[6.94,'10 mln']],[[-6,'1 μs'],[-3,'1 ms'],[0,'1 s'],[L(60),'1 min'],[L(3600),'1 ora'],[L(86400),'1 giorno']],'lunghezza della lista','')+M.clip(line(M.X(2),M.Y(L(3600)),M.X(7),M.Y(L(3600)),YEL,1.4,' stroke-dasharray="4 4"')+M.poli([[3,L(g1(1e3))],[7,L(g1(1e7))]],PINK,2,' stroke-dasharray="6 5"')+M.poli([[3,L(g2(1e3))],[7,L(g2(1e7))]],BLUE,2,' stroke-dasharray="6 5"')+line(lx,M.Y(-6),lx,M.Y(6),'#777',1.2))+X.map((x,i)=>punto(M.X(L(x)),M.Y(L(T1[i])),4,PINK)+punto(M.X(L(x)),M.Y(L(T2[i])),4,BLUE)).join('')+punto(lx,M.Y(L(a)),7,PINK,' stroke="#000" stroke-width="2"')+punto(lx,M.Y(L(b)),7,BLUE,' stroke="#000" stroke-width="2"');
      o.innerHTML='Lista di '+num(fk(n))+' numeri: '+kol(PINK,dur(a))+' con il primo metodo, '+kol(BLUE,dur(b))+' con il secondo.'+(a>3600?'<br>Il primo è '+fk(a/b)+' volte più lento.':'');if(u)m(n===1e6)}
    draw();
  })();
  /* quale risorsa manca */
  (function(){
    const h=$('#a1manca'),J=[['Un sito vuole sapere quanti visitatori diversi ha avuto, ma non può conservare l\'elenco di miliardi di indirizzi.',1,'I dati passano una volta sola. È il tema delle lezioni 11 e 12.'],['Devi decidere se noleggiare gli sci o comprarli, senza sapere quante volte andrai in montagna.',2,'Si decide adesso, il futuro arriva dopo. Lezione 15.'],['Un corriere cerca il giro più corto fra 40 città provando tutti gli ordini possibili.',0,'I giri possibili sono un numero di 47 cifre. Lezione 10.'],['Un ospedale pubblica la percentuale di malati, ma nessuno deve poter risalire al singolo paziente.',3,'Il dato c\'è, ma va protetto: è la <em>differential privacy</em>.'],['Assegni un taxi a ogni cliente che chiama, prima di sapere da dove chiamerà il prossimo.',2,'Ogni scelta è definitiva e presa al buio. Lezione 15.'],['Un sensore riceve mille misure al secondo e ha spazio per tenerne cento.',1,'Il tempo c\'è, manca il posto dove scrivere.']];
    const m0=el('div');m0.style.width='100%';h.append(m0);const m=missione(h,'manca','Sei risposte giuste in un giro.');smista(m0,J,['il tempo','la memoria','il futuro','la riservatezza'],{pick:'Che cosa manca?',on:ok=>m(ok)});
  })();
  /* le isole */
  (function(){
    const h=$('#a1isole'),P=[[70,70],[205,48],[330,96],[480,60],[110,205],[255,190],[400,215],[500,170]],n=8,D=(a,b)=>Math.round(Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1])/10);let E=[],sel=null;
    const all=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)all.push([a,b,D(a,b)]);all.sort((x,y)=>x[2]-y[2]);let T=[],best=0;all.forEach(e=>{if(comp(n,T.concat([e])).k<comp(n,T).k){T.push(e);best+=e[2]}});
    const svg=tela(560,270,'Otto isole da collegare con dei ponti','36rem'),o=out(),z=btn('Togli tutti i ponti');z.onclick=()=>{E=[];sel=null;draw()};h.append(svg,riga(z),o);const m=missione(h,'isole','Collega tutte le isole spendendo il meno possibile.');
    toccaG(svg,v=>{if(sel===null)sel=v;else if(sel===v)sel=null;else{const a=Math.min(sel,v),b=Math.max(sel,v),i=E.findIndex(e=>e[0]===a&&e[1]===b);if(i>=0)E.splice(i,1);else E.push([a,b,D(a,b)]);sel=null}draw(1)});
    function draw(u){const c=comp(n,E),cost=E.reduce((s,e)=>s+e[2],0),G={P,E,N:'ABCDEFGH'.split('')};svg.innerHTML=rete(G,{r:19,s:16,tn:1,peso:1,e:()=>({c:YEL,w:3}),n:i=>i===sel?{c:ORG,f:'#4d2a10',w:4}:{f:c.k===1?'#1d3a24':'#12262e',c:c.k===1?GRN:TINTE[c.c[i]%12]}});
      o.innerHTML='Spesa: '+num(cost)+'. '+(c.k===1?(cost===best?bene('Il minimo possibile')+', con '+E.length+' ponti.':'Tutte collegate'+(E.length>n-1?', ma hai '+E.length+' ponti e ne bastano 7: togline uno che sta su un giro chiuso.':', ma si può spendere meno: scambia un ponte lungo con uno corto.')):sel!==null?'Ora tocca l\'isola da unire a '+'ABCDEFGH'[sel]+'.':'Gruppi ancora separati: '+c.k+'. Stesso colore, stesso gruppo.');if(u)m(c.k===1&&cost===best)}
    draw();
  })();
  /* Königsberg: mappa e grafo */
  (function(){
    const h=$('#a1ponti'),E=[[0,1],[0,1],[1,2],[1,2],[0,3],[2,3],[1,3]],T=['riva nord','isola','riva sud','isola est'],B=[[120,58],[205,58],[120,152],[205,152],[415,58],[415,152],[318,108]];let S=null,V=[];
    const svg=tela(560,220,'Mappa di Königsberg con il fiume, le due isole e i sette ponti','36rem'),sv2=tela(560,250,'Il grafo di Königsberg: quattro vertici e sette archi','26rem'),o=out(),z=btn('Ricomincia'),bk=btn('Torna indietro');z.onclick=()=>{S=null;V=[];draw()};bk.onclick=()=>{V.pop();if(!V.length)S=null;draw()};h.append(svg,sv2,riga(bk,z),o);const m=missione(h,'seiponti','Attraversa sei ponti diversi con una sola passeggiata.');
    const qui=()=>V.reduce((p,e)=>E[e][0]===p?E[e][1]:E[e][0],S);
    const passa=i=>{const [a,b]=E[i];if(V.includes(i))return;if(S===null)return;const q=qui();if(q!==a&&q!==b)return;V.push(i);draw(1)},va=v=>{if(!V.length)S=v;else{const q=qui(),i=E.findIndex((e,k)=>!V.includes(k)&&(e[0]===q&&e[1]===v||e[1]===q&&e[0]===v));if(i>=0)V.push(i)}draw(1)};
    toccaG(svg,va,passa);toccaG(sv2,va,passa);
    const G={P:[[280,38],[130,125],[280,212],[430,125]],E};
    function draw(u){const q=S===null?null:qui(),terra=(d,i,x,y)=>'<g class="tocca" data-t="n'+i+'"><path d="'+d+'" fill="'+(i===q?'#4d2a10':'#2c3a24')+'" stroke="'+(i===q?ORG:'#7d9468')+'" stroke-width="'+(i===q?3.5:1.6)+'"/>'+tx(x,y,T[i],{s:14.5,f:i===q?'#ffd9b8':'#dfe8d4',w:600})+'</g>';
      let s=rect(0,0,560,220,'#0f2a3a')+terra('M6 6H554V42Q420 52 280 40T6 44Z',0,280,28)+terra('M6 214H554V170Q420 160 280 172T6 168Z',2,280,200)+terra('M70 105Q70 74 160 74T252 105T160 134T70 105Z',1,160,111)+terra('M378 105Q378 74 460 74T544 105T460 134T378 105Z',3,460,111);
      E.forEach((e,i)=>{const [x,y]=B[i],hz=i===6,on=V.includes(i),ok=q!==null&&!on&&(e[0]===q||e[1]===q),c=on?'#59636a':ok?ORG:'#d9c39a';s+='<g class="tocca" data-t="e'+i+'">'+rect(hz?250:x-7,hz?98:y-20,hz?132:14,hz?14:40,c,'#000',' rx="3"'+(on?' opacity=".55"':''))+rect(hz?250:x-16,hz?90:y-22,hz?132:32,hz?30:44,'#000',null,' fill-opacity="0"')+'</g>';if(on)s+=tx(hz?316:x,hz?88:y+5,V.indexOf(i)+1,{s:15,f:'#fff',w:700})});svg.innerHTML=s;
      sv2.innerHTML=rete(G,{r:21,tn:1,te:1,n:i=>({nome:['N','I','S','E'][i],c:i===q?ORG:'#a9bf93',f:i===q?'#4d2a10':'#22301b',w:i===q?4:2.2}),e:i=>V.includes(i)?{c:'#4a5359',w:3,dash:'3 6',t:V.indexOf(i)+1,tc:'#fff'}:q!==null&&(E[i][0]===q||E[i][1]===q)?{c:ORG,w:3.6}:{c:'#d9c39a',w:3}});
      const bl=q!==null&&!E.some((e,i)=>!V.includes(i)&&(e[0]===q||e[1]===q));bk.disabled=!V.length&&S===null;o.innerHTML=S===null?'Tocca la terra da cui parti.':'Ponti attraversati: '+num(V.length)+' su 7. '+(V.length===6?bene('Sei ponti.')+' Il settimo resta sempre fuori: nella lezione 2 scopri perché.':bl?male('Bloccato')+': da '+T[q]+' non partono altri ponti nuovi.':'Sei su: '+T[q]+'.');if(u)m(V.length===6)}
    draw();
  })();
};
/* sfida: il metodo più pesante che finisce in un secondo */
LAB[1]=function(){
  const h=$('#lab1'),win=sfida(h,'budget','sei risposte giuste di fila'),F=[['n',n=>n],['n log n',n=>n*Math.log2(n)],['n²',n=>n*n],['n³',n=>n**3],['2ⁿ',n=>Math.pow(2,n)]],QN=[20,22,24,100,150,200,300,1000,2000,3000,5000,50000,100000,300000,1000000,2000000,20000000,50000000];
  let n,sel=null,k=0,last=null;const hd=el('div','pick'),svg=tela(560,250,'Operazioni richieste dai cinque metodi','36rem'),o=out(),nx=pieno('Prossima'),bs=F.map(([t],i)=>{const b=btn(t);b.onclick=()=>{if(sel!==null)return;sel=i;const g=giusta();if(i===g){k++;if(k===6)win()}else k=0;draw()};return b});
  const giusta=()=>{let g=0;F.forEach(([,f],i)=>{if(f(n)<=1e8)g=i});return g},nuova=()=>{do{n=QN[Math.floor(Math.random()*QN.length)]}while(n===last);last=n;sel=null;draw()};nx.onclick=nuova;h.append(hd,riga(...bs),svg,riga(nx),o);
  function draw(){const g=giusta(),L=v=>Math.min(16,Math.log10(v));hd.innerHTML='Il problema ha grandezza n = <strong>'+fk(n)+'</strong>. Il metodo più pesante che finisce entro un secondo?';bs.forEach((b,i)=>{press(b,sel===i);b.disabled=sel!==null&&sel!==i});let s='';for(let e=0;e<=16;e+=2)s+=line(100+e*26,20,100+e*26,214,'#1f272c',1)+tx(100+e*26,232,'10'+apice(e),{s:13,f:GRAY});s+=F.map(([t,f],i)=>{const y=26+i*38,v=f(n);return tx(88,y+19,t,{s:16,a:'end',f:'#fff',w:600})+(sel===null?rect(100,y+2,416,24,'#0c1013','#222b30',' rx="4"'):rect(100,y+2,(L(v)*26).toFixed(1),24,v<=1e8?GRN:RED,null,' rx="4" fill-opacity=".8"')+(v>1e16?tx(528,y+20,'oltre',{s:13.5,a:'start',f:RED}):''))}).join('')+line(308,14,308,214,YEL,2.4)+lbl(308,12,'1 secondo',YEL,{s:13.5,w:600});svg.innerHTML=s;nx.hidden=sel===null;
    o.innerHTML=sel===null?'Di fila: '+num(k)+' su 6.':(sel===g?bene('Giusto')+'.':male('No')+': il più pesante che ce la fa è '+F[g][0]+'.')+' '+F[g][0]+' vuole '+fk(F[g][1](n))+' operazioni'+(g<4?', '+F[g+1][0]+' ne vuole '+(F[g+1][1](n)>1e15?'più di un milione di miliardi':fk(F[g+1][1](n))):'')+'. Di fila: '+num(k)+' su 6.'}
  nuova();
};
MAPPA[1]={c:'Pensare per algoritmi',r:[{t:'Quanto cresce',c:YEL,v:['conta la crescita, non il cronometro','O(n) contro O(n²): se n raddoppia, 2 contro 4']},{t:'Che cosa manca',c:TEAL,v:['tempo, memoria, futuro','riservatezza, affidabilità, dati che cambiano']},{t:'Astrarre',c:GRN,v:['togliere i dettagli che non contano','una soluzione per molti problemi']},{t:'Grafi',c:ORG,v:['vertici e archi','i sette ponti di Königsberg']},{t:'E l\'AI?',c:PINK,v:['è un algoritmo anche lei','si chiede solo ciò che si sa possibile']}]};
EX['1a']=()=>({q:'Un programma \\(O(\\nn^2)\\) impiega 4 secondi con \\(\\nn = 10.000\\); un altro, \\(O(\\nn)\\), impiega 1 secondo sulla stessa lista. Quanti secondi impiegano, più o meno, con \\(\\nn = 40.000\\)?',f:[{l:'il primo',a:64,t:.5},{l:'il secondo',a:4,t:.05}],h:'La lista è diventata 4 volte più lunga. Per quanto si moltiplica \\(\\nn^2\\)?',s:'Il primo si moltiplica per \\(4^2 = 16\\): \\(4 \\cdot 16 = 64\\) secondi. Il secondo per 4: 4 secondi.'});
EX['1b']=()=>({q:'Le tue misure con \\(\\nn = 1.000\\): 4,83 millesimi di secondo con <code>count</code> e 0,0357 con il dizionario. Quante volte è più veloce il dizionario? E, se le tendenze restano quelle, quante volte lo sarebbe con \\(\\nn = 10.000\\)?',f:[{l:'con 1.000',a:135.3,t:1.5},{l:'con 10.000',a:1353,t:15}],h:'Dividi i due tempi. Poi pensa a che cosa succede al rapporto \\(\\nn^2 / \\nn\\) quando \\(\\nn\\) si moltiplica per 10.',s:'\\(4{,}83 / 0{,}0357 \\approx 135\\). Il primo tempo si moltiplica per 100, il secondo per 10, quindi il rapporto si moltiplica per 10: circa 1.353.'});
QZ['1a']=()=>[{q:'Compri un computer 100 volte più veloce. Nello stesso tempo di prima, il metodo \\(O(\\nn^2)\\) riesce a trattare liste più lunghe di quanto?',o:['100 volte','10 volte','50 volte','10.000 volte'],a:1,e:'Hai 100 volte più operazioni, e \\((10\\nn)^2 = 100\\nn^2\\). Con il metodo \\(O(\\nn)\\) le liste potrebbero essere 100 volte più lunghe: un buon algoritmo sfrutta meglio anche il computer.',h:'Di quanto puoi allungare \\(\\nn\\) prima che \\(\\nn^2\\) diventi 100 volte più grande?'}];
QZ['1b']=()=>[{q:'Quale di queste informazioni sulla città si perde passando dalla mappa al grafo, senza danno per il problema della passeggiata?',o:['Quali terre unisce ogni ponte','Il numero di ponti che parte da ogni terra','La distanza fra un ponte e l\'altro','Il fatto che due terre siano unite da due ponti'],a:2,e:'La passeggiata chiede solo se si può passare su ogni ponte una volta: le distanze non contano. Il resto è scritto negli archi del grafo, che possono anche essere doppi.',h:'Che cosa ti serve sapere per decidere la mossa successiva?'}];
QZ['1']=()=>[
{q:'Il primo metodo della lezione usa <code>arr.count(v)</code> dentro un ciclo solo. Perché è comunque \\(O(\\nn^2)\\)?',o:['Perché <code>count</code> scorre a sua volta tutta la lista','Perché Python è un linguaggio lento','Perché il dizionario <code>d</code> cresce','Perché alcuni valori si ripetono'],a:0,e:'Il secondo ciclo è nascosto dentro <code>count</code>: \\(\\nn\\) chiamate, ognuna da \\(\\nn\\) letture.',h:'Conta le letture delle caselle, non le righe di codice.'},
{q:'Una lista ha 1.000 numeri, tutti fra 1 e 5. Quanti sguardi fa il metodo con il dizionario?',o:['5','5.000','1.000.000','1.000'],a:3,e:'Una lettura per ogni numero della lista. Quanti siano i valori diversi incide solo sulla grandezza del foglio.',h:'Il numero di valori diversi cambia quante volte si legge la lista?'},
{q:'Due algoritmi fanno rispettivamente \\(100\\,\\nn\\) e \\(\\nn^2\\) operazioni. Quale conviene?',o:['Sempre il primo','Il secondo per \\(\\nn\\) sotto 100, il primo sopra','Sempre il secondo','Il primo per \\(\\nn\\) sotto 100, il secondo sopra'],a:1,e:'Sono pari quando \\(100\\nn = \\nn^2\\), cioè a \\(\\nn = 100\\). La notazione \\(O\\) racconta che cosa succede quando il problema diventa grande.',h:'Prova con \\(\\nn = 10\\) e con \\(\\nn = 1.000\\).'},
{q:'Che cosa significa «astrarre» un problema, nel senso della lezione?',o:['Descriverlo con formule più complicate','Risolverlo prima su dati molto piccoli','Tenere solo ciò che conta per la soluzione','Affidarlo a un programma già pronto'],a:2,e:'Isole, computer o città da collegare diventano lo stesso problema su un grafo, e lo stesso metodo li risolve tutti.',h:'Pensa a che cosa ha fatto Eulero con la mappa.'},
{q:'Hai provato venti passeggiate a Königsberg e nessuna attraversa tutti i ponti. Che cosa puoi concludere?',o:['Che è impossibile: venti prove bastano','Niente di certo: serve un argomento','Che è possibile, ma molto raro','Che il grafo è disegnato male'],a:1,e:'I tentativi falliti non escludono quello che non hai fatto. L\'impossibilità si dimostra, e lo faremo nella prossima lezione.',h:'Le passeggiate possibili sono molte più di venti.'}];
})();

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

/* Lezione 3: grafi casuali di Erdős-Rényi */
(function(){
STELLE[3]=['meta','cinquantasette','radio','quasitutti','novantanove','isoliunpercento','sfida|alg|sensori'];
/* disposizione a molle, con seme fisso */
function molle(n,E,W,H,seed,it){const r=seme(seed),P=Array.from({length:n},()=>[W*(.15+.7*r()),H*(.15+.7*r())]),k=Math.sqrt(W*H/n)*.62;for(let t=0;t<(it||220);t++){const T=.12*W*(1-t/(it||220))+1,F=P.map(()=>[0,0]);for(let i=0;i<n;i++)for(let j=0;j<i;j++){let x=P[i][0]-P[j][0],y=P[i][1]-P[j][1],d=Math.hypot(x,y)||.1;const f=k*k/d/d;x*=f;y*=f;F[i][0]+=x;F[i][1]+=y;F[j][0]-=x;F[j][1]-=y}
  E.forEach(([a,b])=>{let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1],d=Math.hypot(x,y)||.1;const f=d/k;F[a][0]-=x*f*.5;F[a][1]-=y*f*.5;F[b][0]+=x*f*.5;F[b][1]+=y*f*.5});P.forEach((p,i)=>{F[i][0]+=(W/2-p[0])*.55;F[i][1]+=(H/2-p[1])*1.5;const d=Math.hypot(...F[i])||1,s=Math.min(d,T)/d;p[0]=clamp(p[0]+F[i][0]*s,14,W-14);p[1]=clamp(p[1]+F[i][1]*s,14,H-14)})}return P}
const gnp=(n,p,r)=>{const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(r()<p)E.push([a,b]);return E};
INIT[3]=function(){
  /* la classe */
  (function(){
    const h=$('#a3festa'),n=60,r=seme(11),A=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)A.push([a,b,r()]);const at=c=>A.filter(e=>e[2]<c/(n-1)),P=molle(n,at(2.6),560,330,4),big=c=>comp(n,at(c)).s[0];let c0=0;for(let k=0;k<=50;k++)if(big(k/10)>30){c0=k;break}let k=4;
    const svg=tela(560,330,'Sessanta studenti e le loro amicizie casuali','36rem'),o=out();h.append(svg,cur('amici in media',0,50,1,k,v=>{k=v;draw(1)},v=>fe(v/10,1)),o);const m=missione(h,'meta','Fermati appena il gruppo più grande supera metà della classe, non oltre.');
    function draw(u){const E=at(k/10),C=comp(n,E),z={};C.c.forEach(x=>z[x]=(z[x]||0)+1);const g=+Object.keys(z).reduce((a,b)=>z[a]>=z[b]?a:b),iso=C.c.filter(x=>z[x]===1).length,G=C.s[0]>1?g:-1;svg.innerHTML=E.map(([a,b])=>line(...P[a],...P[b],C.c[a]===G?'#b9b34a':'#3f6673',C.c[a]===G?1.8:1.4)).join('')+P.map((p,i)=>punto(p[0],p[1],6.5,C.c[i]===G?YEL:z[C.c[i]]===1?'#6d777d':BLUE,' stroke="#000" stroke-width="1.5"')).join('');
      o.innerHTML='Archi: '+num(E.length)+'. Gruppo più grande: '+num(C.s[0])+(C.s[0]===1?' studente':' studenti')+' su 60. Senza amici: '+num(iso)+'.'+(C.k===1?' '+bene('Tutti collegati.'):'');if(u)m(k===c0)}
    draw();
  })();
  /* archi attesi */
  (function(){
    const h=$('#a3moneta'),n=20,C=190;let p=.1,H=null,r=seme(5);const M=assi({W:560,H:260,l:46,r:14,t:14,b:44,x:[0,190],y:[0,80]}),svg=tela(560,260,'Istogramma del numero di archi in 500 grafi','36rem'),o=out(),b=pieno('Costruisci 500 grafi');
    b.onclick=()=>{H=Array(C+1).fill(0);for(let i=0;i<500;i++){let k=0;for(let j=0;j<C;j++)if(r()<p)k++;H[k]++}draw(1)};h.append(cur('probabilità p',5,95,5,10,v=>{p=v/100;H=null;draw()},v=>fe(v/100)),svg,riga(b),o);const m=missione(h,'cinquantasette','Vuoi 57 archi in media. Scegli p, poi costruisci i grafi per controllare.');
    function draw(u){const mu=p*C,X=M.X(mu);let s='';if(H)H.forEach((v,k)=>{if(v)s+=rect((M.X(k)-1.2).toFixed(1),M.Y(Math.min(80,v)).toFixed(1),2.4,(M.Y(0)-M.Y(Math.min(80,v))).toFixed(1),PUR)});svg.innerHTML=M.base([0,50,100,150,190],[0,20,40,60,80],'numero di archi','')+s+line(X,14,X,216,YEL,2.2)+lbl(clamp(X,60,520),12,fe(mu,1),YEL,{s:14,w:600});const a=H?H.reduce((s,v,k)=>s+v*k,0)/500:0,lo=H?H.findIndex(v=>v):0,hi=H?C-H.slice().reverse().findIndex(v=>v):0;
      o.innerHTML='In media '+fe(p)+' · 190 = '+num(fe(mu,1))+' archi.'+(H?'<br>Nei 500 grafi: media '+num(fe(a,1))+', dal minimo '+lo+' al massimo '+hi+'.':' Premi il pulsante per vedere quanti ne escono davvero.');if(u)m(Math.abs(mu-57)<.01&&!!H)}
    draw();
  })();
  /* il passaparola */
  (function(){
    const h=$('#a3voce'),n=40;let E,V,D,sd=1;for(;;sd++){E=gnp(n,4/(n-1),seme(sd));if(comp(n,E).k!==1)continue;V=viciniDi(n,E);D=V.map((_,i)=>ampiezza(V,i));const ec=D.map(d=>Math.max(...d)),rr=Math.min(...ec);if(ec.filter(x=>x===rr).length<=9&&Math.max(...ec)-rr>=2)break}
    const ecc=D.map(d=>Math.max(...d)),dia=Math.max(...ecc),rad=Math.min(...ecc),P=molle(n,E,560,320,3),CL=[YEL,'#ffb347',ORG,PINK,PUR,'#8e7bff','#5a6bd8','#4a5a9a','#39456f'];let s=ecc.indexOf(dia),pl=null;const svg=tela(560,320,'Quaranta studenti e la diffusione di una notizia','36rem'),o=out();h.append(svg);const L=el('div','legend');h.append(L);
    let k=0;const T=passi(h,dia,(q,u)=>{k=q;draw()},{ms:900});h.append(o);const m=missione(h,'radio','Trova uno studente da cui la notizia arriva a tutti in '+rad+' passaparola.');toccabile(svg,t=>{s=+t.slice(1);T.reset(dia);T.go(ecc[s],true);m(ecc[s]===rad)});T.go(dia,true);
    function draw(){const d=D[s],kk=Math.min(k,ecc[s]);svg.innerHTML=E.map(([a,b])=>line(...P[a],...P[b],d[a]<=kk&&d[b]<=kk?'#7b7446':'#2c363b',1.6)).join('')+P.map((p,i)=>'<g class="tocca" data-t="n'+i+'">'+punto(p[0],p[1],15,'transparent')+punto(p[0],p[1],i===s?10:8,d[i]<=kk?CL[Math.min(8,d[i])]:'#1a2227',' stroke="'+(i===s?'#fff':'#000')+'" stroke-width="'+(i===s?3:1.5)+'"')+'</g>').join('');L.innerHTML=Array.from({length:ecc[s]+1},(_,i)=>'<span><i class="dot" style="background:'+CL[Math.min(8,i)]+'"></i>'+(i?'dopo '+i:'subito')+'</span>').join('');
      const inf=d.filter(x=>x<=kk).length;o.innerHTML='Dopo '+num(kk)+' passaparola lo sanno in '+num(inf)+' su 40.'+(inf===40?' Da qui ne servono '+num(ecc[s])+'. Il diametro della classe è '+num(dia)+': è il caso peggiore fra tutti i punti di partenza.':'')}
    draw();
  })();
  /* le soglie con 2000 vertici */
  (function(){
    const h=$('#a3soglia'),n=2000,r=seme(7),p=Array.from({length:n},(_,i)=>i),z=Array(n).fill(1),f=x=>{while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x},dg=Array(n).fill(0),R=[],S=new Set();let iso=n,K=n;const snap=()=>{let a=0,b=0;for(let i=0;i<n;i++)if(p[i]===i){if(z[i]>a){b=a;a=z[i]}else if(z[i]>b)b=z[i]}R.push([a,b,iso,K])};snap();
    for(let e=1;e<=10000;e++){let a,b,q;do{a=Math.floor(r()*n);b=Math.floor(r()*n);q=Math.min(a,b)*n+Math.max(a,b)}while(a===b||S.has(q));S.add(q);if(!dg[a]++)iso--;if(!dg[b]++)iso--;const x=f(a),y=f(b);if(x!==y){p[x]=y;z[y]+=z[x];K--}if(e%100===0)snap()}
    let k=5;const M=assi({W:560,H:300,l:52,r:14,t:26,b:44,x:[0,10],y:[0,1]}),svg=tela(560,300,'Grandezza dei gruppi al crescere del numero medio di amici','36rem'),o=out();h.append(legend([[YEL,'gruppo più grande'],[BLUE,'secondo gruppo'],[RED,'isolati']]),svg,cur('amici in media, c',0,100,1,k,v=>{k=v;draw(1)},v=>fe(v/10,1)),o);const m=missione(h,'quasitutti','Fermati dove il gruppo più grande ha più di 9 vertici su 10, ma la rete non è ancora tutta connessa.');
    function draw(u){const q=R[k],c=k/10,X=M.X(c),cv=(j,w)=>M.poli(R.map((v,i)=>[i/10,v[j]/n]),w,2.6);svg.innerHTML=M.base([0,2,4,6,8,10],[[0,'0'],[.25,'25%'],[.5,'50%'],[.75,'75%'],[1,'100%']],'numero medio di amici, c','')+M.clip(line(M.X(1),26,M.X(1),256,'#888',1.5,' stroke-dasharray="5 5"')+line(M.X(Math.log(n)),26,M.X(Math.log(n)),256,'#888',1.5,' stroke-dasharray="5 5"')+cv(2,RED)+cv(1,BLUE)+cv(0,YEL)+line(X,26,X,256,'#fff',1.3))+tx(M.X(1),18,'c = 1',{s:13.5,f:'#bbb'})+tx(M.X(Math.log(n)),18,'c = ln 2000 ≈ 7,6',{s:13.5,f:'#bbb'})+[[2,RED],[1,BLUE],[0,YEL]].map(([j,w])=>punto(X,M.Y(q[j]/n),5.5,w,' stroke="#000" stroke-width="1.5"')).join('');
      o.innerHTML='Gruppo più grande: '+num(fk(q[0]))+' vertici. Secondo: '+num(fk(q[1]))+'. Isolati: '+num(fk(q[2]))+'.<br>'+(q[3]===1?bene('Connesso')+': i gruppi sono diventati uno.':'Gruppi in tutto: '+num(fk(q[3]))+(q[0]>1800&&q[3]-1===q[2]?', cioè il gigante e degli isolati, nient\'altro.':'.'));if(u)m(q[0]>1800&&q[3]>1)}
    draw();
  })();
  /* 1-x e e^-x */
  (function(){
    const h=$('#a3retta');let x=.2;const A=assi({W:280,H:230,l:38,r:10,t:12,b:32,x:[0,1],y:[0,1]}),svg=tela(560,232,'La retta 1 meno x sotto la curva esponenziale, e le due potenze','36rem'),o=out();h.append(svg,cur('x',0,100,1,20,v=>{x=v/100;draw()},v=>fe(v/100)),o);const B=assi({W:280,H:230,l:38,r:18,t:12,b:32,x:[0,.12],y:[0,1]});
    function draw(){const X=A.X(x),y1=1-x,y2=Math.exp(-x),xb=Math.min(.12,x*.12),X2=B.X(xb),z1=(1-xb)**50,z2=Math.exp(-50*xb);svg.innerHTML='<g>'+A.base([0,.5,1],[0,.5,1],'','')+A.clip(line(X,A.Y(y1),X,A.Y(y2),YEL,4)+A.curva(t=>Math.exp(-t),PINK)+A.curva(t=>1-t,BLUE))+punto(X,A.Y(y1),5,BLUE)+punto(X,A.Y(y2),5,PINK)+tx(200,40,'x = '+fe(x),{s:14,f:'#ddd'})+'</g><g transform="translate(280,0)">'+B.base([0,.06,.12],[0,.5,1],'','')+B.clip(B.curva(t=>Math.exp(-50*t),PINK)+B.curva(t=>(1-t)**50,BLUE))+punto(X2,B.Y(z1),5,BLUE)+punto(X2,B.Y(z2),5,PINK)+tx(200,40,'x = '+fe(xb,4),{s:14,f:'#ddd'})+'</g>';
      o.innerHTML='Primo riquadro: '+kol(BLUE,'1 − x = '+fe(y1,3))+', '+kol(PINK,'e⁻ˣ = '+fe(y2,3))+'.<br>Secondo, con la potenza 50: '+kol(BLUE,fe(z1,4))+' contro '+kol(PINK,fe(z2,4))+'. Per x piccolo l\'errore è minimo, e sempre dalla parte sicura.'}
    draw();
  })();
  /* isolati: garanzia e simulazione */
  (function(){
    const h=$('#a3isolati'),n=100;let k=0;const memo={},sim=k=>{if(memo[k]!==undefined)return memo[k];const p=(Math.log(n)+k/10)/(n-1),r=seme(100+k);let b=0;for(let t=0;t<300;t++){const d=new Uint8Array(n);for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)if(r()<p){d[a]=1;d[c]=1}if(d.includes(0))b++}return memo[k]=b/300};
    const svg=tela(560,130,'Probabilità di avere almeno un vertice isolato: garanzia e simulazione','36rem'),o=out();h.append(svg,cur('c',0,60,1,0,v=>{k=v;draw(1)},v=>fe(v/10,1)),o);const m=missione(h,'novantanove','Trova il c più piccolo che garantisce, con il calcolo, almeno il 99% di successo.');
    function draw(u){const c=k/10,g=Math.exp(-c),s=sim(k),p=(Math.log(n)+c)/(n-1);svg.innerHTML=barre(10,18,330,[['limite dal calcolo',g,YEL,fe(g*100,2)+'%'],['grafi con isolati',s,RED,fe(s*100,1)+'%']],1,{l:150,h:32,g:22});
      o.innerHTML='p = (ln 100 + '+fe(c,1)+') / 99 = '+num(fe(p,4))+', circa '+fe(p*99,1)+' amici a testa.<br>Garanzia di non avere isolati: almeno '+num(fe((1-g)*100,2)+'%')+'.'+(k===0?' Con c = 0 il calcolo non promette nulla.':'');if(u)m(k===47)}
    draw();
  })();
  /* i gruppi tagliati fuori */
  (function(){
    const h=$('#a3tagli'),n=100;let a=10;const lb=(k,p)=>(lgam(n)-lgam(k)-lgam(n-k)+k*(n-k)*Math.log(1-p))/Math.LN10,svg=tela(560,280,'Contributo dei gruppi di ogni grandezza alla probabilità di sconnessione','36rem'),o=out();h.append(svg,cur('p in multipli di ln n / n',5,30,1,a,v=>{a=v;draw(1)},v=>fe(v/10,1)),o);const m=missione(h,'isoliunpercento','Trova il multiplo più piccolo che porta il totale sotto l\'1%.');
    function draw(u){const p=a/10*Math.log(n)/n,T=[];let tot=0;for(let k=1;k<=50;k++){const v=lb(k,p);T.push(v);tot+=Math.pow(10,v)}const Y=v=>clamp(20+(6-v)*9.5,20,230);let s='';for(let e=6;e>=-15;e-=3)s+=line(56,Y(e),548,Y(e),'#1f272c',1)+tx(48,Y(e)+5,'10'+apice(e),{s:13,f:GRAY,a:'end'});s+=line(56,Y(0),548,Y(0),YEL,1.6)+T.map((v,i)=>v<-16?'':rect((60+i*9.7).toFixed(1),Y(v).toFixed(1),7.4,(230-Y(v)).toFixed(1),i?BLUE:RED)).join('')+line(56,230,548,230,'#fff',1.4)+[1,10,20,30,40,50].map(k=>tx(63.5+(k-1)*9.7,248,k,{s:13,f:GRAY})).join('')+tx(300,270,'grandezza k del gruppo tagliato fuori',{s:13.5,f:GRAY})+lbl(540,Y(0)-7,'1, cioè il 100%',YEL,{s:13.5,a:'end'});svg.innerHTML=s;
      const pc=tot*100;o.innerHTML='p = '+num(fe(p,3))+'. Totale: '+num(pc>=100?'più del 100%':fe(pc,pc<1?3:1)+'%')+(pc>=100?', quindi il calcolo non dice niente.':pc<1?'. '+bene('Sotto l\'1%.'):'.')+' I vertici soli pesano per '+num(fe(Math.pow(10,T[0])/tot*100,1)+'%')+' del totale.';if(u)m(a===20)}
    draw();
  })();
};
/* sfida: potenza dei sensori */
LAB[3]=function(){
  const h=$('#lab3'),win=sfida(h,'sensori','18 reti connesse su 20, entro il consumo');let n,p,R,tet,last=0;const hd=el('div','pick'),svg=tela(560,150,'Esito delle venti reti e consumo','36rem'),o=out(),b=pieno('Accendi venti reti'),z=btn('Altro bosco'),s=cur('p, in percentuale',2,400,1,20,v=>{p=v/1000;R=null;draw()},v=>fe(v/10,1)+'%');
  const nuovo=()=>{do{n=[60,100,200,400][Math.floor(Math.random()*4)]}while(n===last);last=n;tet=Math.round(n*(Math.log(n)+4.2)/2);s.input.min=2;p=.02;s.set(20);R=null;svg.dataset.n=n;draw()};
  b.onclick=()=>{R=[];for(let i=0;i<20;i++)R.push(comp(n,gnp(n,p,Math.random)).k===1);if(R.filter(Boolean).length>=18&&p*n*(n-1)/2<=tet)win();draw()};z.onclick=nuovo;h.append(hd,s,svg,riga(b,z),o);
  function draw(){const e=p*n*(n-1)/2,ok=R?R.filter(Boolean).length:0;hd.innerHTML='<strong>'+n+' sensori</strong>. Consumo massimo: '+fk(tet)+' archi in media.';svg.innerHTML=rect(30,20,500,24,'#0f1417','#39444a',' rx="6"')+rect(30,20,Math.min(500,e/tet*400).toFixed(1),24,e<=tet?TEAL:RED,null,' rx="6" fill-opacity=".85"')+line(430,12,430,52,YEL,2.6)+lbl(430,68,'tetto',YEL,{s:14})+Array.from({length:20},(_,i)=>punto(52+(i%10)*50.6,96+(i>9?32:0),10,R?(R[i]?GRN:RED):'#20292e')).join('');
    o.innerHTML='Archi in media: '+num(fk(e))+(e>tet?', '+male('oltre il tetto')+'.':'.')+' ln n / n vale '+fe(Math.log(n)/n*100,1)+'%.'+(R?'<br>Reti connesse: '+num(ok)+' su 20. '+(ok>=18?(e<=tet?bene('Missione compiuta')+': eri poco sopra la soglia.':'Bene, ma consumi troppo.'):'Restano sensori muti: alza un po\' la potenza.'):'')}
  nuovo();
};
MAPPA[3]={c:'Grafi casuali G(n, p)',r:[{t:'Modello',c:TEAL,v:['ogni coppia è un arco con probabilità p','archi attesi: p per n(n − 1)/2']},{t:'Domande',c:ORG,v:['connesso: arriva a tutti?','diametro: in quanti passi?']},{t:'Soglie',c:YEL,v:['p vicino a 1/n: nasce il gigante','p vicino a ln n / n: connesso']},{t:'Attrezzi',c:PINK,v:['1 − x al massimo e alla −x','union bound: sommare le probabilità']},{t:'Chi resta fuori',c:RED,v:['gli ultimi sono gli isolati','ln n protegge n vertici']}]};
EX['3a']=()=>({q:'In \\(G(\\nn, \\prb)\\) con \\(\\nn = 50\\) e \\(\\prb = 0{,}1\\), quanti archi ti aspetti in media? E quanti amici ha in media ciascuno?',f:[{l:'archi',a:122.5,t:.1},{l:'amici a testa',a:4.9,t:.05}],h:'Le coppie sono \\(50 \\cdot 49/2\\). E ogni persona ha 49 possibili amici.',s:'\\(0{,}1 \\cdot 1.225 = 122{,}5\\) archi e \\(0{,}1 \\cdot 49 = 4{,}9\\) amici. Il conto torna con l\'handshaking lemma: \\(2 \\cdot 122{,}5 / 50 = 4{,}9\\).'});
EX['3b']=()=>({q:'Con \\(\\nn = 1.000\\) vertici vuoi garantire che non ci siano isolati con probabilità almeno del 95%. Quale \\(\\prb\\) suggerisce la formula, in percentuale? (\\(\\ln 1.000 = 6{,}91\\), \\(\\ln 20 = 3{,}00\\))',f:[{l:'p in %',a:.991,t:.012}],h:'Ti serve \\(e^{-c} \\le 0{,}05\\). Quanto vale \\(c\\)?',s:'\\(e^{-c} = 1/20\\) dà \\(c = \\ln 20 = 3{,}00\\). Allora \\(\\prb = (6{,}91 + 3{,}00)/999 = 0{,}00992\\), circa lo 0,99%: dieci amici a testa bastano a proteggerne mille.'});
QZ['3a']=()=>[{q:'In una città di un milione di abitanti ognuno ha in media 3 amici, scelti a caso. Che cosa ti aspetti?',o:['Una città connessa: 3 è maggiore di 1','Solo gruppetti di poche persone','Un gruppo enorme, e molte persone fuori','Due gruppi di mezzo milione'],a:2,e:'Con \\(c = 3 \\gt 1\\) c\'è una giant component, ma per la connessione servirebbero circa \\(\\ln 10^6 \\approx 14\\) amici a testa. E due giganti non convivono: un arco qualsiasi fra loro li fonde.',h:'Confronta 3 con le due soglie: 1 e \\(\\ln \\nn\\).'}];
QZ['3b']=()=>[{q:'Lanci mille programmi, e ciascuno si blocca con probabilità 1 su 100.000. I blocchi non sono indipendenti. Che cosa puoi dire della probabilità che se ne blocchi almeno uno?',o:['È al massimo l\'1%','È esattamente l\'1%','Niente, senza indipendenza','È almeno l\'1%'],a:0,e:'Union bound: \\(1.000 \\cdot 1/100.000 = 1/100\\). Funziona anche con eventi legati fra loro, ma dà solo un tetto, non il valore esatto.',h:'Quale delle due parole usa lo union bound: «al massimo» o «esattamente»?'}];
QZ['3']=()=>[
{q:'In \\(G(\\nn,\\prb)\\) fissi tre vertici \\(u, v, w\\). Con quale probabilità \\(uv\\) e \\(vw\\) sono entrambi archi?',o:['\\(2\\prb\\)','\\(\\prb^2\\)','\\(\\prb\\)','\\(1-(1-\\prb)^2\\)'],a:1,e:'Le due monete sono indipendenti, quindi le probabilità si moltiplicano. L\'ultima opzione è la probabilità che ce ne sia almeno uno.',h:'Gli archi sono indipendenti: che cosa si fa con le probabilità?'},
{q:'Perché nel teorema compare \\(\\ln \\nn\\), e non basta un \\(\\prb = 10/\\nn\\) per ogni \\(\\nn\\)?',o:['Perché con 10 amici in media non nasce il gigante','Perché gli archi non sono indipendenti','Perché il diametro sarebbe infinito','Perché con tanti vertici qualcuno resta isolato lo stesso'],a:3,e:'Ogni vertice è isolato con probabilità circa \\(e^{-10}\\), piccola ma fissa: con \\(\\nn\\) molto grande qualcuno a cui capita c\'è. Per tenerli a bada tutti, il grado medio deve crescere come \\(\\ln \\nn\\).',h:'Quanti isolati ti aspetti, in media, se \\(\\nn\\) è un miliardo?'},
{q:'Con \\(\\nn = 100\\) e \\(c = 0\\) il limite \\(e^{-c}\\) vale 1. Che cosa significa?',o:['Che un isolato c\'è di sicuro','Che il grafo è connesso','Che questo calcolo non dà nessuna garanzia','Che la formula è sbagliata'],a:2,e:'Un limite superiore del 100% è vero ma inutile. Nella simulazione gli isolati compaiono in circa sei grafi su dieci, non sempre.',h:'È un tetto alla probabilità, non il suo valore.'},
{q:'Il diametro di un grafo non connesso, per convenzione, vale:',o:['infinito','zero','il massimo fra i diametri dei pezzi','il numero dei pezzi'],a:0,e:'Fra due vertici in pezzi diversi non c\'è nessun cammino, di nessuna lunghezza.',h:'Quanti passi servono per raggiungere qualcuno che non puoi raggiungere?'},
{q:'Nella somma sui gruppi tagliati fuori, i gruppi di 50 vertici su 100 sono circa \\(10^{29}\\). Perché non contano?',o:['Perché il teorema li esclude','Perché devono mancare 2.500 archi tutti insieme','Perché sono tutti uguali','Perché 50 è più di \\(\\nn/2\\)'],a:1,e:'Con \\(\\prb = 0{,}09\\) la probabilità che manchino tutti e 2.500 è circa \\(10^{-102}\\): moltiplicata per \\(10^{29}\\) resta trascurabile.',h:'Quanti archi possibili ci sono fra due metà di 50 vertici?'}];
})();

/* Lezione 4: espansione, conductance, comunità */
(function(){
STELLE[4]=['filo','quattroreti','quaranta','comunita','zero','fila','sfida|alg|puntodebole'];
const vic=(V,S)=>{const D=new Set();S.forEach(v=>V[v].forEach(w=>{if(!S.has(w))D.add(w)}));return D};
/* il gruppo con espansione minima, provandoli tutti (n al massimo 10) */
const peggiore=(n,E)=>{const M=Array(n).fill(0);E.forEach(([a,b])=>{M[a]|=1<<b;M[b]|=1<<a});let b=9,S=0;for(let s=1;s<1<<n;s++){let k=0,N=0;for(let i=0;i<n;i++)if(s>>i&1){k++;N|=M[i]}if(k>n/2)continue;N&=~s;let d=0;while(N){N&=N-1;d++}if(d/k<b-1e-9){b=d/k;S=s}}return [b,S]};
/* conductance del gruppo S, contando la parte con meno volume */
const cond=(n,E,S)=>{const d=gradi(n,E);let c=0,v=0;E.forEach(([a,b])=>{if(S.has(a)!==S.has(b))c++});S.forEach(i=>v+=d[i]);const V=Math.min(v,2*E.length-v);return {c,v:V,f:V?c/V:null}};
/* secondo autovettore del Laplaciano normalizzato, con il metodo delle potenze su (I + D^-1/2 A D^-1/2)/2 */
function fiedler(n,E){const d=gradi(n,E),q=d.map(x=>Math.sqrt(Math.max(x,1e-9))),t=Math.hypot(...q),u=q.map(x=>x/t),r=seme(3);let y=Array.from({length:n},()=>r()-.5),l=0;for(let k=0;k<1500;k++){const p=y.reduce((s,v,i)=>s+v*u[i],0);y=y.map((v,i)=>v-p*u[i]);const z=y.map(v=>v/2);E.forEach(([a,b])=>{const w=.5/q[a]/q[b];z[a]+=w*y[b];z[b]+=w*y[a]});l=Math.hypot(...z)/Math.hypot(...y);const m=Math.hypot(...z);y=z.map(v=>v/m)}return {l2:2-2*l,x:y.map((v,i)=>v/q[i])}}
INIT[4]=function(){
  /* due cricche e un filo */
  (function(){
    const h=$('#a4spezza'),n=10,P=cerchio(5,120,130,84,Math.PI/5).concat(cerchio(5,400,130,84,Math.PI)),E=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)E.push([a,b],[a+5,b+5]);let i0=0,j0=5,bd=1e9;for(let a=0;a<5;a++)for(let b=5;b<10;b++){const d=Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1]);if(d<bd){bd=d;i0=a;j0=b}}E.push([i0,j0]);const V=viciniDi(n,E);let S=new Set([(i0+2)%5]);
    const svg=tela(520,262,'Due gruppi di cinque vertici uniti da un arco','34rem'),o=out(),z=btn('Svuota il gruppo');z.onclick=()=>{S=new Set();draw()};h.append(svg,riga(z),o);const m=missione(h,'filo','Trova il gruppo più isolato: il rapporto più basso possibile.');
    toccaG(svg,v=>{S.has(v)?S.delete(v):S.add(v);draw(1)});
    function draw(u){const D=vic(V,S),R=S.size&&S.size<=5?D.size/S.size:null;svg.innerHTML=rete({P,E},{r:17,tn:1,muto:1,e:i=>{const a=S.has(E[i][0]),b=S.has(E[i][1]);return a!==b?{c:ORG,w:3}:a&&b?{c:'#4f7a3c',w:2.4}:null},n:i=>S.has(i)?{c:GRN,f:'#2c4a22',w:3}:D.has(i)?{c:ORG,f:'#4d2a10',w:3}:null});
      o.innerHTML=!S.size?'Tocca qualche vertice.':S.size>5?male('Troppi')+': il gruppo può avere al massimo 5 vertici, la metà.':'Nel gruppo '+num(S.size)+', vicini esterni '+num(D.size)+': rapporto '+num(fe(R))+'.'+(R<.21?' '+bene('Non si può fare peggio di così')+': cinque persone con una sola via d\'uscita.':'');if(u)m(R!==null&&R<.21)}
    draw();
  })();
  /* quattro reti */
  (function(){
    const h=$('#a4quattro'),n=8,C=cerchio(8,210,130,102),K=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)K.push([a,b]);const q=[[110,48],[270,48],[270,208],[110,208]],Q=q.concat(q.map(([x,y])=>[x+62,y+26]));
    const GR=[['cammino',Array.from({length:8},(_,i)=>[36+i*50,130+(i%2?26:-26)]),Array.from({length:7},(_,i)=>[i,i+1])],['ciclo',C,Array.from({length:8},(_,i)=>[i,(i+1)%8])],['cubo',Q,[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]],['tutti uniti',C,K]].map(g=>({t:g[0],P:g[1],E:g[2],V:viciniDi(8,g[2]),b:peggiore(8,g[2])[0],ok:false}));let k=0,S=new Set();
    const svg=tela(420,262,'Una rete di otto vertici e il gruppo scelto','28rem'),o=out(),sc=scelta('Rete',GR.map((g,i)=>[i,g.t]),0,v=>{k=v;S=new Set();draw()}),L=el('div','cdv');h.append(sc,svg,L,o);const m=missione(h,'quattroreti','Dai il voto a tutte e quattro le reti, trovando il gruppo più isolato di ciascuna.');
    toccaG(svg,v=>{S.has(v)?S.delete(v):S.add(v);draw(1)});
    function draw(u){const g=GR[k],D=vic(g.V,S),R=S.size&&S.size<=4?D.size/S.size:null;if(u&&R!==null&&Math.abs(R-g.b)<1e-9)g.ok=true;svg.innerHTML=rete(g,{r:17,tn:1,muto:1,e:i=>{const a=S.has(g.E[i][0]),b=S.has(g.E[i][1]);return a!==b?{c:ORG,w:3}:a&&b?{c:'#4f7a3c',w:2.6}:null},n:i=>S.has(i)?{c:GRN,f:'#2c4a22',w:3}:D.has(i)?{c:ORG,f:'#4d2a10',w:3}:null});
      L.innerHTML=GR.map(x=>'<span>'+x.t+': <b'+(x.ok?' style="color:#FFFF00"':'')+'>'+(x.ok?fe(x.b):'?')+'</b></span>').join('');o.innerHTML=!S.size?'Tocca i vertici per comporre il gruppo.':S.size>4?male('Troppi')+': al massimo quattro.':'Vicini esterni '+num(D.size)+' su '+num(S.size)+' membri: '+num(fe(R))+'.'+(Math.abs(R-g.b)<1e-9?' '+bene('È il minimo per questa rete.'):' Esiste un gruppo più isolato.');if(u)m(GR.every(x=>x.ok))}
    draw();
  })();
  /* crescita della palla */
  (function(){
    const h=$('#a4palla'),NS_=[1e2,1e3,1e4,1e5,1e6,1e7,1e8,1e9];let a=.3,j=4;const svg=tela(560,270,'Crescita minima dei vertici raggiunti a ogni passo','36rem'),o=out();h.append(svg,cur('espansione α',1,20,1,6,v=>{a=v/20;draw(1)},v=>fe(v/20)),cur('vertici della rete',0,7,1,j,v=>{j=v;draw(1)},v=>fk(NS_[v])),o);const m=missione(h,'quaranta','Con un milione di vertici, garantisci un diametro di al massimo 40.');
    function draw(u){const n=NS_[j],r=Math.ceil(Math.log(n)/Math.log(1+a)-1e-9),H=Math.log10(n)*1.04,Y=v=>226-v/H*196,N=Math.min(r,400),w=480/(N+1);let s='';for(let e=0;e<=H;e+=n>1e5?3:1)s+=line(60,Y(e),548,Y(e),'#1f272c',1)+tx(52,Y(e)+5,e<6?fk(10**e):e<9?fk(10**(e-6))+' mln':'1 mld',{s:13,f:GRAY,a:'end'});for(let i=0;i<=N;i++){const v=Math.min(Math.log10(n),i*Math.log10(1+a)),o_=i*Math.log10(1+a)>=Math.log10(n/2);s+=rect((62+i*w).toFixed(1),Y(v).toFixed(1),Math.max(1,w*.82).toFixed(1),Math.max(1.5,226-Y(v)).toFixed(1),o_?YEL:TEAL)}s+=line(60,Y(Math.log10(n/2)),548,Y(Math.log10(n/2)),YEL,1.8,' stroke-dasharray="6 5"')+lbl(66,Y(Math.log10(n/2))-6,'metà della rete',YEL,{s:13.5,a:'start'})+line(60,226,548,226,'#fff',1.4)+tx(304,258,'passi: da 0 a '+r,{s:13.5,f:GRAY});svg.innerHTML=s;
      o.innerHTML='ln '+fk(n)+' / ln '+fe(1+a)+' = '+fe(Math.log(n)/Math.log(1+a),1)+', cioè '+num(r)+' passi bastano di sicuro per superare la metà.<br>Diametro al massimo 2 · '+r+' = '+num(2*r)+'.';if(u)m(n===1e6&&2*r<=40)}
    draw();
  })();
  /* due comunità nascoste */
  (function(){
    const h=$('#a4sbm'),n=60,r=seme(21),nome=mescola(Array.from({length:n},(_,i)=>i),r),A=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)A.push([a,b,r()]);let p=50,q=8;const svg=tela(560,290,'Matrice di adiacenza prima e dopo il riordino','36rem'),o=out();h.append(svg,cur('p, dentro la comunità',10,90,2,p,v=>{p=v;draw(1)},v=>fe(v/100)),cur('q, fra comunità',0,60,2,q,v=>{q=v;draw(1)},v=>fe(v/100)),o);const m=missione(h,'comunita','Tieni p a 0,5 e alza q finché l\'algoritmo sbaglia almeno 15 persone su 60.');
    function draw(u){const E=A.filter(([a,b,z])=>z<((a<30)===(b<30)?p:q)/100),d=gradi(n,E),F=fiedler(n,E),ord=Array.from({length:n},(_,i)=>i).sort((a,b)=>F.x[a]-F.x[b]),pos=Array(n);ord.forEach((v,i)=>pos[v]=i);let ok=0;for(let i=0;i<n;i++)if((F.x[i]>0)===(i<30))ok++;ok=Math.max(ok,n-ok);
      const M=(f,x0,c)=>{let g='';E.forEach(([a,b])=>{const i=f[a],j=f[b],s=(a<30)===(b<30);const w=q_=>'M'+(x0+q_[0]*4.2).toFixed(1)+' '+(34+q_[1]*4.2).toFixed(1)+'h3.6v3.6h-3.6z';g+=w([i,j])+w([j,i])});return rect(x0-2,32,256,256,'#0a0e10','#3d484e')+'<path d="'+g+'" fill="'+c+'"/>'};
      svg.innerHTML=tx(148,20,'ordine alfabetico',{s:14.5,f:'#ccc'})+tx(412,20,'ordine dell\'algoritmo',{s:14.5,f:'#ccc'})+M(nome,22,'#8fa0aa')+M(pos,286,YEL)+(p!==q?line(286+126,34,286+126,286,'#58C4DD',1,' stroke-dasharray="4 5"')+line(286,34+126,540,34+126,'#58C4DD',1,' stroke-dasharray="4 5"'):'');
      const er=n-ok;o.innerHTML='Secondo autovalore (spiegato qui sotto): '+num(fe(F.l2,3))+'. Persone messe nella comunità sbagliata: '+num(er)+' su 60.'+(er>=15?' '+male('Le comunità sono sparite')+': gli archi esterni sono troppi.':er===0?' '+bene('Nessun errore.'):'')+(d.includes(0)?' Attenzione: qualcuno non ha nessun arco.':'');if(u)m(p===50&&er>=15&&q>=20)}
    draw();
  })();
  /* due autovettori */
  (function(){
    const h=$('#a4auto');let e=20;const mm=10,svg=tela(560,330,'Due autovettori della matrice a due blocchi e i loro autovalori','36rem'),o=out();h.append(svg,cur('ε, fra i blocchi',0,100,5,e,v=>{e=v;draw(1)},v=>fe(v/100)),o);const m=missione(h,'zero','Trova il valore di ε per cui il secondo autovalore è zero.');
    function draw(u){const x=e/100,l1=mm-1+x*mm,l2=mm-1-x*mm,blo=(x0,sg)=>{const p=[[34,40],[92,40],[34,98],[92,98]],q=p.map(a=>[a[0]+126,a[1]]);let s='';for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(i<j)s+=line(x0+p[i][0],p[i][1]+18,x0+p[j][0],p[j][1]+18,'#5b676d',2)+line(x0+q[i][0],q[i][1]+18,x0+q[j][0],q[j][1]+18,'#5b676d',2);if(x>0)s+=line(x0+p[i][0],p[i][1]+18,x0+q[j][0],q[j][1]+18,ORG,2.4,' opacity="'+(x*.55).toFixed(2)+'"')}return s+p.map(a=>nodo(x0+a[0],a[1]+18,'+1',{r:16,s:14,f:'#2c4a22',c:GRN})).join('')+q.map(a=>nodo(x0+a[0],a[1]+18,sg>0?'+1':'−1',{r:16,s:14,f:sg>0?'#2c4a22':'#4a1d43',c:sg>0?GRN:PINK})).join('')};
      const X=v=>210+v*15.5,bar=(y,v,c,t)=>tx(16,y+17,t,{s:14.5,a:'start',f:'#ddd'})+rect(Math.min(X(0),X(v)).toFixed(1),y,Math.max(1.5,Math.abs(v)*15.5).toFixed(1),24,c,null,' rx="4" fill-opacity=".85"')+tx(X(Math.max(v,0))+8,y+17,fe(v,1),{s:15,a:'start',f:'#fff',w:700});
      svg.innerHTML=tx(136,18,'tutti +1',{s:14.5,f:'#ccc'})+tx(424,18,'un blocco +1, l\'altro −1',{s:14.5,f:'#ccc'})+blo(8,1)+blo(296,-1)+line(X(0),176,X(0),304,'#fff',1.4)+bar(184,l1,GRN,'primo autovalore')+bar(224,l2,YEL,'secondo autovalore')+bar(264,-1,'#76828a','gli altri 18');
      o.innerHTML='Un vertice verde del secondo riquadro riceve '+num('+9')+' dai compagni e '+num('−'+fe(x*mm,1))+' dall\'altro blocco: in tutto '+num(fe(l2,1))+' volte il suo valore.'+(e===90?' '+bene('Zero')+': i due blocchi pesano quasi uguale, e il segno si perde.':e===100?' Con ε = 1 i blocchi non esistono più: il secondo autovalore è −1 come gli altri.':'');if(u)m(e===90)}
    draw();
  })();
  /* tagli della fila */
  (function(){
    const h=$('#a4fila'),n=13,P=[[60,60],[70,160],[145,110],[150,36],[160,180],[290,60],[300,175],[370,115],[380,35],[430,190],[470,95],[505,30],[520,170]],E=[[0,1],[0,2],[0,3],[1,2],[1,4],[2,3],[2,4],[3,4],[3,5],[4,6],[5,6],[5,7],[5,8],[6,7],[6,9],[7,8],[7,9],[7,10],[8,10],[8,11],[9,10],[9,12],[10,11],[10,12],[11,12]],F=fiedler(n,E),ord=Array.from({length:n},(_,i)=>i).sort((a,b)=>F.x[a]-F.x[b]);if(P[ord[0]][0]>300)ord.reverse();
    const C=[];for(let i=1;i<n;i++)C.push(cond(n,E,new Set(ord.slice(0,i))));const best=Math.min(...C.map(c=>c.f)),lo=F.l2/2,hi=Math.sqrt(2*F.l2);let k=2;const pos=Array(n);ord.forEach((v,i)=>pos[v]=i);const svg=tela(560,400,'Rete di tredici vertici e conductance dei dodici tagli della fila','36rem'),o=out();h.append(svg,cur('vertici presi',1,12,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'fila','Fermati sul taglio migliore della fila.');
    function draw(u){const S=new Set(ord.slice(0,k)),c=C[k-1],X=i=>70+(i-1)*34,Y=v=>372-Math.min(1,v)*142;svg.innerHTML=rete({P,E},{r:16,e:i=>S.has(E[i][0])!==S.has(E[i][1])?{c:ORG,w:3.6,dash:'7 5'}:null,n:i=>({nome:pos[i]+1,f:S.has(i)?'#2c4a22':'#4a1d43',c:S.has(i)?GRN:PINK,w:2.6})})+line(50,372,462,372,'#fff',1.4)+[0,.5,1].map(v=>tx(42,Y(v)+5,fe(v),{s:13,f:GRAY,a:'end'})).join('')+[[lo,'λ₂/2'],[hi,'√(2λ₂)']].map(([v,t])=>line(50,Y(v),462,Y(v),BLUE,1.6,' stroke-dasharray="5 5"')+tx(470,Y(v)+4,t+' = '+fe(v),{s:13.5,a:'start',f:BLUE})).join('')+C.map((q,i)=>line(X(i+1),372,X(i+1),Y(q.f),i+1===k?YEL:'#59654a',i+1===k?12:8)+tx(X(i+1),390,i+1,{s:13,f:i+1===k?'#fff':GRAY})).join('');
      o.innerHTML='Archi tagliati '+num(c.c)+', volume della parte più piccola '+num(c.v)+': conductance '+num(fe(c.f,3))+'.'+(c.f===best?' '+bene('È il taglio migliore')+', e sta fra i due limiti.':'');if(u)m(c.f===best)}
    draw();
  })();
};
/* sfida: il gruppo con conductance minima */
LAB[4]=function(){
  const h=$('#lab4'),win=sfida(h,'puntodebole','la conductance più bassa di tutta la rete'),n=11;let E,P,S,best,sp;const svg=tela(560,320,'Rete casuale con un punto debole nascosto','36rem'),o=out(),z=btn('Svuota il gruppo'),nx=btn('Nuova rete');
  const nuova=()=>{for(;;){const s=4+Math.floor(Math.random()*2);E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(Math.random()<((a<s)===(b<s)?.62:.1))E.push([a,b]);if(comp(n,E).k!==1)continue;best=9;let q=0,B=0;for(let t=1;t<1<<(n-1);t++){const T=new Set();for(let i=0;i<n;i++)if(t>>i&1)T.add(i);const f=cond(n,E,T).f;if(f!==null){if(f<best-1e-9){best=f;q=1;B=T}else if(Math.abs(f-best)<1e-9)q++}}if(q===1&&best<.35&&Math.min(B.size,n-B.size)>=3){svg.dataset.s=JSON.stringify([...B]);break}}
    const f=fiedler(n,E);sp=9;const ord=Array.from({length:n},(_,i)=>i).sort((a,b)=>f.x[a]-f.x[b]);for(let i=1;i<n;i++)sp=Math.min(sp,cond(n,E,new Set(ord.slice(0,i))).f);const Q=mescola(cerchio(8,280,160,1).map(([x,y])=>[280+(x-280)*232,160+(y-160)*132]).concat([[215,140],[345,175],[275,205]]),Math.random);P=Q;S=new Set();draw()};z.onclick=()=>{S=new Set();draw()};nx.onclick=nuova;h.append(svg,riga(z,nx),o);
  toccaG(svg,v=>{S.has(v)?S.delete(v):S.add(v);const c=cond(n,E,S);if(c.f!==null&&Math.abs(c.f-best)<1e-9)win();draw()});
  function draw(){const c=cond(n,E,S),ok=c.f!==null&&Math.abs(c.f-best)<1e-9;svg.innerHTML=rete({P,E},{r:17,tn:1,muto:1,e:i=>{const a=S.has(E[i][0]),b=S.has(E[i][1]);return a!==b?{c:ORG,w:3.4}:a&&b?{c:'#4f7a3c',w:2.6}:null},n:i=>S.has(i)?{c:GRN,f:'#2c4a22',w:3.2}:null});
    o.innerHTML=c.f===null?'Cerca un gruppo molto unito dentro e poco legato fuori.':'Archi tagliati '+num(c.c)+', volume '+num(c.v)+': conductance '+num(fe(c.f,3))+'. '+(ok?bene('È la più bassa possibile.')+' Lo spectral partitioning su questa rete trova '+fe(sp,3)+'.':'Si può scendere ancora.')}
  nuova();
};
MAPPA[4]={c:'Quanto è unita una rete',r:[{t:'Espansione',c:YEL,v:['vicini esterni diviso membri','conta il gruppo peggiore, fino a metà']},{t:'A che serve',c:TEAL,v:['i raggiunti crescono di 1 + α a passo','diametro logaritmico']},{t:'Conductance',c:ORG,v:['archi che escono diviso volume','comunità: archi fitti dentro, radi fuori']},{t:'Autovettori',c:BLUE,v:['il secondo separa le comunità con il segno','Cheeger lega λ₂ e conductance']},{t:'Algoritmo',c:GRN,v:['mettere in fila, provare n − 1 tagli','G(n, p) sopra 7 ln n / n: buon expander']}]};
EX['4a']=()=>({q:'Una rete da 1.000 vertici è un \\(\\tfrac12\\)-expander. Qual è il limite sul diametro? (\\(\\ln 1.000 = 6{,}91\\), \\(\\ln 1{,}5 = 0{,}405\\))',f:[{l:'diametro al massimo',a:36,t:0}],h:'Prima il rapporto fra i logaritmi, poi arrotonda per eccesso, poi raddoppia.',s:'\\(6{,}91/0{,}405 = 17{,}04\\), che per eccesso è 18. Il doppio è 36.'});
EX['4b']=()=>({q:'Due gruppi da sei persone, in cui tutti si conoscono, sono uniti da due archi che partono da persone diverse e arrivano a persone diverse. Per uno dei due gruppi, quanto valgono la vertex expansion e la conductance?',f:[{l:'expansion',a:1/3,t:.005},{l:'conductance',a:.0625,t:.0008}],h:'Per la prima: quanti vicini esterni ha il gruppo? Per la seconda: ognuno ha grado 5 dentro il gruppo, più gli archi che escono.',s:'I vicini esterni sono 2 e i membri 6: \\(2/6 = 0{,}333\\). Il volume è \\(6 \\cdot 5 + 2 = 32\\), gli archi che escono 2: \\(2/32 = 0{,}0625\\).'});
QZ['4a']=()=>[{q:'Mock d\'esame: un cammino con 20 vertici è un 0,5-expander?',o:['Sì, perché è connesso','Sì, perché ogni vertice ha almeno un vicino','No, perché non ha cicli','No: metà cammino ha un solo vicino esterno'],a:3,e:'Dieci vertici consecutivi a partire da un estremo hanno un solo vicino fuori: \\(1/10\\), molto meno di 0,5. Basta un gruppo che non ce la fa.',h:'Cerca un gruppo di dieci vertici con pochissimi vicini.'}];
QZ['4b']=()=>[{q:'Calcoli \\(\\lam_2 = 0{,}02\\) per una rete. Che cosa puoi concludere?',o:['La conductance è esattamente 0,02','C\'è un gruppo con conductance al massimo 0,2','La rete non è connessa','Ogni gruppo ha conductance almeno 0,2'],a:1,e:'Cheeger: \\(\\phiS(G)\\) sta fra \\(0{,}02/2 = 0{,}01\\) e \\(\\sqrt{0{,}04} = 0{,}2\\). Se fosse sconnessa, \\(\\lam_2\\) sarebbe zero.',h:'Metti 0,02 nei due lati della disuguaglianza.'}];
QZ['4']=()=>[
{q:'Perché nella definizione di espansione si considerano solo gruppi con al massimo \\(\\nn/2\\) vertici?',o:['Per risparmiare calcoli','Perché i gruppi grandi hanno sempre pochi vicini esterni','Perché i gruppi grandi non sono connessi','Perché il volume sarebbe dispari'],a:1,e:'Un gruppo con tutti i vertici tranne uno ha al massimo un vicino esterno: ogni rete avrebbe un voto pessimo, e il numero non distinguerebbe nulla.',h:'Quanti vicini fuori può avere un gruppo che contiene quasi tutti?'},
{q:'Un vertice scelto a caso ha moltissimi amici. Questo basta a dire che la rete è un buon expander?',o:['No: conta il gruppo peggiore','Sì: il grado alto è l\'espansione','Sì, se la rete è connessa','No: servono al massimo due amici a testa'],a:0,e:'Le due cricche dell\'inizio hanno gradi altissimi, eppure basta un filo per separarle.',h:'Ripensa alla prima figura.'},
{q:'In due blocchi da 10 vertici con \\(\\varepsilon = 0{,}2\\), quanto valgono i primi due autovalori?',o:['11 e 9','10 e 8','9 e 7','11 e 7'],a:3,e:'\\(m - 1 + \\varepsilon m = 9 + 2 = 11\\) e \\(m - 1 - \\varepsilon m = 9 - 2 = 7\\).',h:'I compagni danno \\(m-1\\), gli altri \\(\\varepsilon m\\): una volta con il più, una volta con il meno.'},
{q:'Quanti tagli guarda lo spectral partitioning su una rete con 1.000 vertici?',o:['\\(2^{1.000}\\)','1.000.000','999','500'],a:2,e:'Solo quelli della fila: i primi \\(i\\) vertici, con \\(i\\) da 1 a 999. È per questo che è veloce, e per questo può perdersi il taglio migliore.',h:'Un taglio per ogni punto in cui puoi dividere la fila.'},
{q:'In un \\(1\\)-expander i vertici raggiunti almeno raddoppiano a ogni passo, fino a metà rete. Se la rete passa da mille a un milione di vertici, i passi necessari:',o:['si moltiplicano per mille','raddoppiano','restano uguali','si moltiplicano per dieci'],a:1,e:'\\(\\log_2 1.000 \\approx 10\\) e \\(\\log_2 1.000.000 \\approx 20\\). Il logaritmo trasforma una moltiplicazione per mille in un\'aggiunta di dieci passi.',h:'Quante volte devi raddoppiare per arrivare a mille? E a un milione?'}];
})();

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

/* Lezione 6: 2-SAT e la passeggiata a caso */
(function(){
STELLE[6]=['tavola','traduci','dueversi','quattromosse','sessanta','diecigiri','ungiorno','sfida|alg|cenanuova'];
const NM=['Ana','Bruno','Clara','Dev','Elif','Finn'],BL='#58C4DD';
/* regole: due letterali [invitato, 1 = giardino]; almeno uno dei due deve essere vero */
const RG=[[[3,0],[4,1],'Dev in giardino solo se c\'è anche Elif'],[[1,1],[2,1],'Bruno e Clara non insieme in cucina'],[[0,0],[4,0],'Ana ed Elif non insieme in giardino'],[[1,0],[3,1],'Se Bruno è in giardino, c\'è anche Dev'],[[0,1],[3,1],'Almeno uno fra Ana e Dev in giardino'],[[3,0],[5,0],'Dev e Finn non insieme in giardino'],[[1,0],[4,0],'Bruno ed Elif non insieme in giardino'],[[2,0],[5,1],'Clara in giardino solo se c\'è anche Finn']],VERA=[1,0,1,0,0,1];
const ok=(r,S)=>S[r[0][0]]===r[0][1]||S[r[1][0]]===r[1][1];
/* due stanze con gli invitati al loro posto */
function stanze(S,N,o){o=o||{};const H=Math.ceil(N.length/3)*48+44;let s='';[['cucina',10,BL],['giardino',290,GRN]].forEach(([t,x,c],k)=>{s+=rect(x,6,260,H-10,k?'#0c1509':'#08131a',c,' rx="12" stroke-opacity=".55"')+tx(x+130,28,t,{s:14.5,f:c,w:600})});
  N.forEach((n,i)=>{const x=(S[i]?290:10)+46+(i%3)*84,y=60+Math.floor(i/3)*48,g=o.g?o.g(i):false;s+='<g'+(o.tap?' class="tocca" data-t="n'+i+'"':'')+'>'+rect(x-38,y-18,76,36,g?'#3a3a10':S[i]?'#22391a':'#123040',g?YEL:S[i]?GRN:BL,' rx="18" stroke-width="'+(g?3:2)+'"')+tx(x,y+5,n,{s:15.5,f:'#fff',w:600})+'</g>'});return s}
/* elenco delle regole con lo stato */
function lista(R,S,sel){return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.3rem .8rem;width:100%;max-width:36rem;font-size:.92rem;line-height:1.35;font-family:Figtree,system-ui,sans-serif">'+R.map((r,i)=>{const v=ok(r,S);return '<span style="padding:.18rem .5rem;border-radius:7px;border:1px solid '+(sel===i?YEL:'transparent')+';color:'+(v?'#9fb79a':'#FC6255')+'">'+(v?'✓':'✗')+' '+(r[3]||'R'+(i+1))+' · '+r[2]+'</span>'}).join('')+'</div>'}
INIT[6]=function(){
  /* la cena */
  (function(){
    const h=$('#a6cena'),svg=tela(560,142,'Sei invitati fra cucina e giardino','36rem'),L=el('div'),o=out();L.style.cssText='width:100%;display:flex;justify-content:center';let S=[1,1,0,0,1,0],n=0;h.append(svg,L,o);const m=missione(h,'tavola','Accontenta tutti: otto regole su otto.');
    toccabile(svg,k=>{const i=+k.slice(1);S[i]^=1;n++;draw(1)});
    function draw(u){const g=RG.filter(r=>ok(r,S)).length;svg.innerHTML=stanze(S,NM,{tap:1});L.innerHTML=lista(RG,S);o.innerHTML='Regole rispettate: '+num(g+' su 8')+'.'+(g===8?' '+bene('Si mangia.')+' Spostamenti: '+n+'.':'');if(u)m(g===8)}
    draw();
  })();
  /* dalle parole alle formule */
  (function(){
    const h=$('#a6traduci');let m=null;smista(h,[['Bruno e Clara non stanno insieme in cucina',1,'Vuol dire: almeno uno dei due è in giardino, cioè \\(b \\lor c\\).'],['Ana ed Elif non stanno insieme in giardino',0,'Vuol dire: almeno uno dei due è in cucina, \\(\\lnot a \\lor \\lnot e\\).'],['Se Bruno è in giardino, c\'è anche Dev',3,'Vuol dire: o Bruno è in cucina, o Dev è in giardino.'],['Dev e Finn non stanno insieme in giardino',2,'Vuol dire: \\(\\lnot d \\lor \\lnot f\\).'],['Clara in giardino solo se c\'è anche Finn',4,'Vuol dire: o Clara è in cucina, o Finn è in giardino.']],['¬a ∨ ¬e','b ∨ c','¬d ∨ ¬f','¬b ∨ d','¬c ∨ f'],{pick:'Quale formula dice la stessa cosa?',on:t=>{if(m)m(t)}});m=missione(h,'traduci','Traduci tutte e cinque le regole senza errori.');
  })();
  /* grafo delle implicazioni */
  (function(){
    const h=$('#a6frecce'),svg=tela(560,330,'Grafo delle implicazioni con dodici caselle','36rem'),o=out();let r9=false,x0=null;const visti=new Set(),b=btn('Aggiungi la regola R9',true);b.onclick=()=>{r9=!r9;press(b,r9);visti.clear();draw(1)};press(b,false);h.append(svg,riga(b),o);const m=missione(h,'dueversi','Con la nona regola, mostra le due strade: da una stanza all\'altra e ritorno, per lo stesso invitato.');
    const id=(i,s)=>i+(s?0:6),P=i=>[50+(i%6)*92,i<6?92:248],nome=i=>NM[i%6]+' in '+(i<6?'giardino':'cucina');toccabile(svg,k=>{x0=+k.slice(1);draw(1)});
    function draw(u){const R=RG.concat(r9?[[[0,0],[2,0]]]:[]),A=[];R.forEach((r,q)=>{const [a,b]=r;A.push([id(a[0],1-a[1]),id(b[0],b[1]),q],[id(b[0],1-b[1]),id(a[0],a[1]),q])});const pre={};let ord=[];if(x0!==null){ord=[x0];pre[x0]=-1;for(let i=0;i<ord.length;i++)A.forEach(([a,b],k)=>{if(a===ord[i]&&pre[b]===undefined){pre[b]=k;ord.push(b)}})}
      const op=x0===null?null:(x0+6)%12,con=x0!==null&&pre[op]!==undefined,cam=new Set();if(con){let q=op;while(pre[q]!==-1){cam.add(pre[q]);q=A[pre[q]][0]}}
      const gr=ord.filter(q=>ord.includes((q+6)%12)).length>0;let s=tx(280,24,'giardino',{s:14.5,f:GRN,w:600})+tx(280,322,'cucina',{s:14.5,f:BL,w:600});A.map((e,k)=>[e,k]).sort((p,q)=>(cam.has(p[1])?2:pre[p[0][0]]!==undefined?1:0)-(cam.has(q[1])?2:pre[q[0][0]]!==undefined?1:0)).forEach(([[a,b],k])=>{const [x1,y1]=P(a),[x2,y2]=P(b),same=y1===y2,d=Math.abs(x2-x1)/92,up=y1<150?1:-1,sg=x2>x1?1:-1,on=pre[a]!==undefined;s+=freccia(x1,y1,x2,y2,{c:cam.has(k)?YEL:on?'#3f8ea1':'#3c464b',w:cam.has(k)?4:on?2.4:1.8,k:same?up*sg*(d>1?.2:.3):(a%6===b%6?.12:0),r1:21,r2:22})});
      for(let i=0;i<12;i++){const [x,y]=P(i),on=pre[i]!==undefined;s+=nodo(x,y,NM[i%6],{r:24,s:13,t:'n'+i,f:i===x0?'#4a4a10':on?'#17384a':'#10181c',c:i===x0?YEL:con&&i===op?RED:on?BLUE:i<6?GRN:'#76828a',w:i===x0||con&&i===op?4:2.2})}svg.innerHTML=s;if(con&&r9)visti.add(x0);const due=[...visti].some(q=>visti.has((q+6)%12));
      o.innerHTML=x0===null?'Tocca una casella.':'Supponi '+nome(x0)+'. '+(con?male('Si arriva ad '.slice(0,/^[AE]/.test(nome(op))?13:11)+' '.slice(/^[AE]/.test(nome(op))?1:0)+nome(op))+': la supposizione si smentisce.'+(due?' E vale anche nell\'altro verso: '+bene('cena impossibile.'):''):gr?'Le conseguenze si contraddicono fra loro, quindi non si può.':ord.length===1?'Non costringe nessuno.':bene('Nessuna contraddizione')+': '+(ord.length-1)+' conseguenze, tutte compatibili.');if(u)m(r9&&due)}
    draw();
  })();
  /* la moneta */
  (function(){
    const h=$('#a6moneta'),svg=tela(560,142,'Sei invitati e la regola violata del momento','36rem'),gr=tela(560,176,'Invitati nella stanza giusta, mossa per mossa','36rem'),o=out(),b1=btn(''),b2=btn(''),bc=pieno('Lancia la moneta'),z=btn('Ricomincia');let S,H,mano;h.append(svg,riga(b1,b2,bc,z),gr,o);const m=missione(h,'quattromosse','Prendi il posto della moneta: finisci in sole quattro mosse.');
    const pr=()=>S.reduce((s,v,i)=>s+(v===VERA[i]),0),rotta=()=>RG.findIndex(r=>!ok(r,S)),mv=(i,c)=>{if(c)mano=false;S[i]^=1;H.push(pr());draw(1)},R=()=>{S=[1,1,0,0,1,0];H=[pr()];mano=true;draw()};b1.onclick=()=>mv(RG[rotta()][0][0]);b2.onclick=()=>mv(RG[rotta()][1][0]);bc.onclick=()=>mv(RG[rotta()][Math.random()<.5?0:1][0],1);z.onclick=R;
    function draw(u){const q=rotta(),r=RG[q],n=H.length-1;svg.innerHTML=stanze(S,NM,{g:i=>q>=0&&(r[0][0]===i||r[1][0]===i)});[b1,b2,bc].forEach(b=>{b.hidden=q<0});if(q>=0){b1.textContent='Sposta '+NM[r[0][0]];b2.textContent='Sposta '+NM[r[1][0]]}
      const N=Math.max(12,n),X=i=>46+i*(496/N),Y=v=>146-v*21;let s='';for(let v=0;v<=6;v++)s+=line(46,Y(v),546,Y(v),v===6?'#3f6330':'#1f272c',v===6?2:1)+(v%2?'':tx(36,Y(v)+5,v,{s:13,f:v===6?GRN:GRAY,a:'end'}));s+=H.slice(1).map((v,i)=>line(X(i),Y(H[i]),X(i+1),Y(v),v>H[i]?GRN:RED,3)).join('')+H.map((v,i)=>N<60||i===n?punto(X(i),Y(v),i===n?6:3.5,YEL):'').join('')+tx(296,170,'mosse',{s:13.5,f:GRAY});gr.innerHTML=s;
      o.innerHTML=q<0?bene('Nessuna regola violata')+' dopo '+num(n)+' mosse.'+(n>4||!mano?' Le slide, su 20.000 prove da partenze a caso, ne contano in media 23,9.':' Hai sempre scelto chi era davvero fuori posto.'):'Violata R'+(q+1)+': '+r[2]+'. Mosse: '+num(n)+', al posto giusto '+num(H[n]+' su 6')+'.';if(u)m(q<0&&n===4&&mano)}
    R();
  })();
  /* la legge della radice */
  (function(){
    const h=$('#a6radice'),r=seme(5),T=6400,W=Array.from({length:40},()=>{let x=0;const a=[0];for(let i=1;i<=T;i++){x+=r()<.5?1:-1;if(i%20===0)a.push(x)}return a});let t=900;const svg=tela(560,300,'Quaranta passeggiate casuali e la curva della radice','36rem'),o=out();h.append(svg,cur('passi t',100,6400,100,t,v=>{t=v;draw(1)},v=>fk(v)),o);const m=missione(h,'sessanta','Quanti passi servono perché la distanza tipica sia 60?');
    const X=v=>50+v/T*494,Y=v=>140-v/170*128;function draw(u){const k=t/20|0;let s='';[-160,-80,0,80,160].forEach(v=>s+=line(50,Y(v),548,Y(v),v?'#1f272c':'#777',v?1:1.4)+tx(42,Y(v)+5,neg(v),{s:13,f:GRAY,a:'end'}));W.forEach((a,i)=>{s+='<path d="M'+a.slice(0,k+1).map((v,j)=>X(j*20).toFixed(1)+' '+Y(v).toFixed(1)).join('L')+'" fill="none" stroke="'+(i%2?'#3f8ea1':'#6a7f88')+'" stroke-width="1.3" opacity=".6"/>'});const c=g=>{let d='';for(let v=0;v<=T;v+=100)d+=(d?'L':'M')+X(v).toFixed(1)+' '+Y(g*Math.sqrt(v)).toFixed(1);return '<path d="'+d+'" fill="none" stroke="'+YEL+'" stroke-width="2.6"/>'};s+=c(1)+c(-1)+line(X(t),Y(Math.sqrt(t)),X(t),Y(-Math.sqrt(t)),'#fff',2.4)+punto(X(t),Y(Math.sqrt(t)),6,YEL)+punto(X(t),Y(-Math.sqrt(t)),6,YEL);[0,1600,3200,4800,6400].forEach(v=>s+=tx(X(v),276,fk(v),{s:13,f:GRAY,a:v===6400?'end':'middle'}));svg.innerHTML=s+tx(297,297,'passi',{s:13.5,f:GRAY});
      const q=Math.sqrt(W.reduce((a,w)=>a+w[k]*w[k],0)/40);o.innerHTML='Distanza tipica: √'+fk(t)+' = '+num(fe(Math.sqrt(t),1))+'. Le quaranta passeggiate: '+num(fe(q,1))+'.'+(t===3600?' '+bene('60 al quadrato fa 3.600.'):'');if(u)m(t===3600)}
    draw();
  })();
  /* giri da 2n² mosse */
  (function(){
    const h=$('#a6giri'),n=20,r=seme(8),D=Array.from({length:2000},()=>{let x=0,t=0;while(x<n&&t<12000){x=x===0?1:x+(r()<.5?1:-1);t++}return t}).sort((a,b)=>a-b);let k=2;const svg=tela(560,260,'Parte di passeggiate non ancora arrivate, giro per giro','36rem'),o=out();h.append(svg,cur('giri da 2n² = 800 mosse',1,14,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'diecigiri','Trova il numero minimo di giri che garantisce un errore sotto 1 su 1.000.');
    const fuori=t=>{let a=0,b=2000;while(a<b){const c=a+b>>1;if(D[c]<=t)a=c+1;else b=c}return (2000-a)/2000};
    function draw(u){const X=v=>60+v/14*484,Y=v=>208-v*184;let s='';[0,.25,.5,.75,1].forEach(v=>s+=line(60,Y(v),548,Y(v),'#1f272c',1)+tx(52,Y(v)+5,v*100+'%',{s:13,f:GRAY,a:'end'}));let d='M'+X(0)+' '+Y(1);for(let t=0;t<=11200;t+=40)d+='L'+X(t/800).toFixed(1)+' '+Y(fuori(t)).toFixed(1);let g='M'+X(0)+' '+Y(1);for(let i=1;i<=14;i++)g+='L'+X(i)+' '+Y(2**(1-i))+'L'+X(i)+' '+Y(2**-i);s+='<path d="'+g+'L'+X(14)+' '+Y(2**-14)+'" fill="none" stroke="'+YEL+'" stroke-width="2.6"/><path d="'+d+'" fill="none" stroke="'+BLUE+'" stroke-width="3"/>'+line(60,208,548,208,'#fff',1.4);for(let i=0;i<=14;i++)s+=tx(X(i),229,i,{s:13,f:i===k?'#fff':GRAY,w:i===k?700:400});s+=punto(X(k),Y(2**-k),7,YEL);svg.innerHTML=s+tx(302,254,'giri',{s:13.5,f:GRAY});
      const f=fuori(k*800);o.innerHTML='Dopo '+num(k)+(k===1?' giro':' giri')+' ('+fk(k*800)+' mosse) fallisce al massimo '+num(k<7?fe(100/2**k,1)+'%':'1 volta su '+fk(2**k))+'. Nella simulazione: '+num(fe(f*100,2)+'%')+'.';if(u)m(k===10)}
    draw();
  })();
  /* 3-SAT: Schöning contro provare tutto */
  (function(){
    const h=$('#a6schoning');let n=30;const svg=tela(560,264,'Numero di tentativi al crescere delle variabili','36rem'),o=out(),dur=l=>{const s=l-6;return s<0?'meno di un secondo':s<Math.log10(60)?(fe(10**s,0)==='1'?'1 secondo':fe(10**s,0)+' secondi'):s<Math.log10(3600)?fe(10**s/60,0)+' minuti':s<Math.log10(86400)?fe(10**s/3600,1)+' ore':s<Math.log10(86400*365)?fe(10**s/86400,1)+' giorni':s<13.5?fk(10**s/86400/365)+' anni':'circa 10'+apice(Math.round(s-7.5))+' anni'};h.append(svg,cur('variabili n',10,200,1,n,v=>{n=v;draw(1)}),o);const m=missione(h,'ungiorno','Trova il problema più grande che Schöning chiude in meno di un giorno.');
    const a=Math.log10(2),b=Math.log10(4/3),lim=Math.log10(8.64e10),X=v=>60+v/200*484,Y=v=>214-v/62*192;function draw(u){let s='';for(let e=0;e<=60;e+=10)s+=line(60,Y(e),548,Y(e),'#1f272c',1)+tx(52,Y(e)+5,e?'10'+apice(e):'1',{s:13,f:GRAY,a:'end'});for(let v=0;v<=200;v+=50)s+=tx(X(v),234,v,{s:13,f:GRAY});s+=line(X(0),Y(0),X(200),Y(200*a),RED,3)+line(X(0),Y(0),X(200),Y(200*b),GRN,3)+line(60,Y(lim),548,Y(lim),'#fff',1.4,' stroke-dasharray="6 5"')+lbl(546,Y(lim)-6,'un giorno','#fff',{s:13.5,a:'end'})+punto(X(n),Y(n*a),6.5,RED)+punto(X(n),Y(n*b),6.5,GRN)+lbl(X(120)-12,Y(120*a)-6,'provare tutto',RED,{s:14,a:'end'})+lbl(X(165),Y(165*b)-12,'Schöning',GRN,{s:14,a:'end'})+line(60,214,548,214,'#fff',1.4);svg.innerHTML=s+tx(302,258,'numero di variabili',{s:13.5,f:GRAY});
      o.innerHTML='Provare tutto: '+num(dur(n*a))+'. Schöning: '+num(dur(n*b))+'.'+(n===87?' '+bene('Con una variabile in più si passa il giorno.'):'');if(u)m(n===87)}
    draw();
  })();
};
/* sfida: una cena nuova, forse impossibile */
LAB[6]=function(){
  const h=$('#lab6'),win=sfida(h,'cenanuova','una sistemazione valida, o la certezza che non c\'è'),N=['Gaia','Hugo','Irene','Luca','Marta'],svg=tela(560,142,'Cinque invitati fra cucina e giardino','36rem'),L=el('div'),o=out(),bi=btn('Non si può fare'),nx=btn('Nuova cena');L.style.cssText='width:100%;display:flex;justify-content:center';let R,S,sol,det='';h.append(svg,L,riga(bi,nx),o);
  const testo=([a,s],[b,t])=>s&&t?'Almeno uno fra '+N[a]+' e '+N[b]+' in giardino':!s&&!t?N[a]+' e '+N[b]+' non insieme in giardino':s?N[b]+' in giardino solo se c\'è '+N[a]:N[a]+' in giardino solo se c\'è '+N[b];
  const nuova=()=>{const vuoi=Math.random()<.5;for(let t=0;t<4000;t++){R=[];const k=new Set();while(R.length<7){let a=Math.floor(Math.random()*5),b=Math.floor(Math.random()*5);if(a===b)continue;if(a>b)[a,b]=[b,a];const s=+(Math.random()<.5),q=+(Math.random()<.5),id=a+''+b+s+q;if(k.has(id))continue;k.add(id);R.push([[a,s],[b,q],testo([a,s],[b,q])])}sol=[];for(let x=0;x<32;x++){const A=N.map((_,i)=>x>>i&1);if(R.every(r=>ok(r,A)))sol.push(A)}if(vuoi?sol.length===1:sol.length===0)break}
    do{S=N.map(()=>+(Math.random()<.5))}while(R.every(r=>ok(r,S)));det='';svg.dataset.s=JSON.stringify(sol[0]||null);draw()};
  bi.onclick=()=>{if(!sol.length){det=bene('Esatto')+': nessuna delle 32 sistemazioni va bene.';win()}else det=male('Una sistemazione c\'è.')+' Prova ancora.';draw()};nx.onclick=nuova;toccabile(svg,k=>{S[+k.slice(1)]^=1;det='';if(R.every(r=>ok(r,S)))win();draw()});
  function draw(){const g=R.filter(r=>ok(r,S)).length;svg.innerHTML=stanze(S,N,{tap:1});L.innerHTML=lista(R,S);o.innerHTML=det||('Regole rispettate: '+num(g+' su '+R.length)+'.'+(g===R.length?' '+bene('Cena riuscita.'):''))}
  nuova();
};
MAPPA[6]={c:'2-SAT a tentoni',r:[{t:'Il problema',c:YEL,v:['ogni regola ha due letterali','renderle vere tutte insieme']},{t:'Implicazioni',c:BLUE,v:['ogni regola dà due frecce','x e ¬x che si raggiungono: impossibile']},{t:'La passeggiata',c:GRN,v:['regola violata, moneta, sposta','almeno ½ di andare avanti']},{t:'Il tempo',c:TEAL,v:['distanza √t dopo t passi','n² mosse in media, 2n² per giro']},{t:'3-SAT',c:RED,v:['avanti solo con ⅓: affonda','ripartenze di Schöning, (4/3)ⁿ']}]};
EX['6a']=()=>({q:'Una cena con 30 invitati. Quante mosse fa un giro da \\(2\\nn^2\\)? E quanti giri servono per garantire un errore sotto l\'1%?',f:[{l:'mosse per giro',a:1800,t:0},{l:'giri',a:7,t:0}],h:'\\(2 \\cdot 30^2\\). Poi cerca la prima potenza di 2 oltre 100.',s:'\\(2 \\cdot 900 = 1.800\\). Dopo \\(r\\) giri l\'errore è al massimo \\(2^{-r}\\): \\(2^{-6} = 1{,}6\\%\\), \\(2^{-7} = 0{,}8\\%\\).'});
EX['6b']=()=>({q:'Con la formula \\(h(j) = \\nn^2 - j^2\\) e \\(\\nn = 10\\): quante mosse servono in media, al massimo, partendo con 6 invitati già a posto? E partendo da 0?',f:[{l:'da 6',a:64,t:0},{l:'da 0',a:100,t:0}],h:'Sostituisci \\(j = 6\\), poi \\(j = 0\\).',s:'\\(100 - 36 = 64\\) e \\(100 - 0 = 100\\). Partire già oltre metà strada fa risparmiare meno di quanto sembri.'});
QZ['6a']=()=>[{q:'Quali due frecce nascono dalla regola \\(\\lnot b \\lor d\\), «se Bruno è in giardino, c\'è anche Dev»?',o:['Bruno in giardino porta Dev in giardino; Dev in cucina porta Bruno in cucina','Bruno in giardino porta Dev in giardino; Dev in giardino porta Bruno in giardino','Bruno in cucina porta Dev in cucina; Dev in cucina porta Bruno in cucina','Una sola freccia: da Bruno a Dev'],a:0,e:'Se uno dei due pezzi è falso, l\'altro deve essere vero. Se \\(b\\) è vero serve \\(d\\); se \\(d\\) è falso serve \\(\\lnot b\\). Dev in giardino, invece, non dice nulla di Bruno.',h:'Rendi falso un pezzo della regola alla volta: che cosa deve succedere all\'altro?'}];
QZ['6b']=()=>[{q:'Dopo 20 giri da \\(2\\nn^2\\) mosse la passeggiata non ha trovato niente. Che cosa puoi dire?',o:['La formula non ha soluzioni, di sicuro','La formula ha soluzioni, ma l\'algoritmo è rotto','Se una soluzione ci fosse, sarebbe successo meno di una volta su un milione','Niente: la probabilità è sempre metà'],a:2,e:'\\(2^{-20}\\) è circa 1 su un milione. È un forte indizio, non una dimostrazione: quella la dà il grafo delle implicazioni.',h:'Quanto vale \\(2^{-20}\\)?'}];
QZ['6']=()=>[
{q:'Perché, quando una regola è violata, almeno uno dei due invitati è nella stanza sbagliata?',o:['Perché la moneta è equa','Perché gli invitati sono pari','Perché la soluzione vera rispetta quella regola, quindi non può averli tutti e due come adesso','Perché ogni invitato compare in una sola regola'],a:2,e:'Adesso tutti e due i pezzi della regola sono falsi. Nella soluzione almeno uno è vero: lì siamo diversi.',h:'Come sono sistemati quei due nella soluzione vera?'},
{q:'Una passeggiata equa si è allontanata di circa 10 in 100 passi. Per allontanarsi di circa 40 ne servono:',o:['400','1.600','160','10.000'],a:1,e:'Quattro volte più lontano, sedici volte più tempo: \\(40^2 = 1.600\\).',h:'La distanza va come la radice del tempo.'},
{q:'Con la nona regola la cena è impossibile. Che cosa fa la passeggiata a caso?',o:['Si ferma e lo segnala','Trova la soluzione migliore','Va avanti a spostare invitati finché non la fermi tu','Torna alla partenza'],a:2,e:'C\'è sempre una regola violata, quindi c\'è sempre una mossa da fare. Per questo si mette un limite di mosse.',h:'L\'algoritmo si ferma solo in un caso: quale?'},
{q:'Un avversario sceglie sempre la regola violata che ti dà più fastidio. La garanzia del teorema:',o:['resta uguale','si dimezza','cade','vale solo per \\(\\nn\\) piccolo'],a:0,e:'Il ragionamento usa solo che la regola scelta è violata, non come è stata scelta.',h:'Nel ragionamento sulla moneta si è mai usato quale regola fosse?'},
{q:'Perché su 3-SAT la stessa passeggiata non basta?',o:['Perché le regole non si possono controllare','Perché ci sono più variabili','Perché una regola violata non si aggiusta più','Perché verso la soluzione si va solo con probabilità almeno 1/3'],a:3,e:'Con due passi indietro ogni passo avanti, in media, la pedina scivola via. Le ripartenze sfruttano le poche volte in cui si parte vicino.',h:'Quante delle tre persone sono di sicuro fuori posto?'}];
})();

/* Lezione 7: controllare con un punto a caso */
(function(){
STELLE[7]=['spia','trecento','manopole','cinqueradici','finestra','sessantabit','mucchi','sfida|alg|ispettore'];
const per=(M,v)=>M.map(r=>r.reduce((s,x,j)=>s+x*v[j],0));
INIT[7]=function(){
  /* il controllo di Freivalds a mano */
  (function(){
    const h=$('#a7spia'),A=[[4,1,5],[1,8,5],[5,5,5]],B=[[1,2,0],[0,1,3],[2,1,1]],C=[[2,1,1],[1,0,2],[0,3,1]];let z=[1,0,1],passa=false,presa=false;const svg=tela(560,330,'Tre matrici, una colonna di prova e i due risultati','36rem'),o=out();h.append(svg,o);const m=missione(h,'spia','Trova una colonna, non tutta zero, che si lascia ingannare. Poi una che smaschera l\'errore.');
    toccabile(svg,k=>{z[+k.slice(1)]^=1;draw(1)});
    const M=(X,x,y,c,cw)=>tab(x,y,X,{cw:cw||34,ch:32,s:17,fc:()=>c,st:()=>'#3d484e',fill:()=>'#0b1013'}),col=(v,x,y,c,o_)=>tab(x,y,v.map(q=>[q]),Object.assign({cw:42,ch:32,s:17,fc:()=>c,st:()=>c,fill:()=>'#0b1013'},o_||{}));
    function draw(u){const a=per(A,z),c=per(C,z),b=per(B,c),d=a.map((x,i)=>x!==b[i]),dif=d.some(Boolean),nul=!z.some(Boolean);
      const Z=(x,y,t)=>z.map((q,i)=>'<g'+(t?' class="tocca" data-t="z'+i+'"':'')+'>'+rect(x,y+i*32,42,32,q?'#0f3a31':'#0b1013',TEAL)+tx(x+21,y+i*32+22,q,{s:17,f:TEAL,w:700})+'</g>').join('');
      svg.innerHTML=tx(75,24,'A',{s:18,f:BLUE,w:700})+M(A,24,36,BLUE)+tx(163,24,'z',{s:18,f:TEAL,w:700})+Z(142,36,1)+tx(207,90,'=',{s:20})+tx(248,24,'A z',{s:16,f:'#ddd'})+col(a,227,36,'#fff',{st:i=>d[i]?RED:'#5b676d',sw:i=>d[i]?3:1.4,fc:i=>d[i]?RED:'#fff'})
        +tx(75,194,'B',{s:18,f:PUR,w:700})+M(B,24,206,PUR)+tx(142,260,'·',{s:24})+tx(207,194,'C',{s:18,f:YEL,w:700})+M(C,156,206,YEL)+tx(294,194,'z',{s:18,f:TEAL,w:700})+Z(273,206)+tx(337,260,'=',{s:20})+tx(379,194,'C z',{s:16,f:'#ddd'})+col(c,358,206,'#c3ccd1')+tx(424,260,'→',{s:20})+tx(481,194,'B (C z)',{s:16,f:'#ddd'})+col(b,460,206,'#fff',{st:i=>d[i]?RED:'#5b676d',sw:i=>d[i]?3:1.4,fc:i=>d[i]?RED:'#fff'})+(d[1]?rect(58,68,34,32,'none',RED,' stroke-width="3"'):'');
      if(u&&!nul){if(dif)presa=true;else passa=true}
      o.innerHTML=nul?'Tutta zero non controlla niente: 0 = 0 per qualsiasi matrice.':dif?male('Diversi')+' nella riga 2: '+a[1]+' contro '+b[1]+'. '+bene('La matrice A è sbagliata.'):'Uguali. Da qui '+male('sembra tutto giusto')+', e invece non lo è.';if(u)m(passa&&presa)}
    draw();
  })();
  /* quanto si risparmia */
  (function(){
    const h=$('#a7conti');let n=60;const svg=tela(560,120,'Moltiplicazioni per rifare il conto e per controllarlo','36rem'),o=out();h.append(svg,cur('righe n',10,1000,10,n,v=>{n=v;draw(1)},v=>fk(v)),o);const m=missione(h,'trecento','Da quale n in poi il controllo costa almeno cento volte meno?');
    function draw(u){const a=n**3,b=3*n*n;svg.innerHTML=barre(0,16,290,[['rifare: n³',a,RED,fk(a)],['controllare: 3n²',b,GRN,fk(b)]],a,{h:32,g:16,l:140,s:14.5});o.innerHTML='Il controllo costa '+num(fe(n/3,1))+' volte meno.'+(n===300?' '+bene('Il rapporto è n/3.'):'');if(u)m(n===300)}
    draw();
  })();
  /* ripetere o allargare */
  (function(){
    const h=$('#a7manopole'),NS_=[2,4,16,64,256,1024,4096];let i=0,k=1;const svg=tela(560,256,'Probabilità di farsi ingannare','36rem'),o=out();h.append(svg,cur('valori possibili N',0,6,1,i,v=>{i=v;draw(1)},v=>fk(NS_[v])),cur('controlli ripetuti t',1,20,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'manopole','Scendi sotto 1 su un milione con due soli controlli e l\'N più piccolo che basta.');
    function draw(u){const N=NS_[i],g=-k*Math.log10(N);let c=0;const r=seme(1000+i*40+k);for(let t=0;t<40000;t++){let q=true;for(let j=0;j<k&&q;j++)q=Math.floor(r()*N)===0;if(q)c++}const X=v=>70+v*(400/20),Y=v=>30+Math.min(12,-v)/12*180;let s='';for(let e=0;e<=12;e+=2)s+=line(70,Y(-e),548,Y(-e),e===6?'#5b5b1a':'#1f272c',1)+tx(62,Y(-e)+5,e?'10'+apice(-e):'1',{s:13,f:e===6?YEL:GRAY,a:'end'});for(let j=1;j<=20;j++){const v=-j*Math.log10(N);if(v<-12.2)break;s+=punto(X(j),Y(v),j===k?8:4,j===k?YEL:'#7d7d22')}if(c>0)s+='<circle cx="'+X(k)+'" cy="'+Y(Math.log10(c/40000)).toFixed(1)+'" r="12" fill="none" stroke="'+BLUE+'" stroke-width="3"/>';svg.innerHTML=s+line(70,210,548,210,'#fff',1.4)+[1,5,10,15,20].map(j=>tx(X(j),229,j,{s:13,f:GRAY})).join('')+tx(280,248,'controlli',{s:13.5,f:GRAY});
      o.innerHTML='Garanzia: 1 su '+num(k*Math.log10(N)<15?fk(N**k):'10'+apice(Math.round(-g)))+'. Nelle prove: '+num(c?fe(c/400,c<40?3:2)+'%':'mai')+'.'+(g<=-6?' '+bene('Sotto 1 su un milione.'):'');if(u)m(k===2&&N===1024)}
    draw();
  })();
  /* cinque radici, mai una sesta */
  (function(){
    const h=$('#a7radici'),svg=tela(560,300,'Grafico del polinomio e venticinque punti candidati','36rem'),o=out(),f=x=>x*(x*x-1)*(x*x-4),V=Array.from({length:25},(_,i)=>(i-12)/5),T=new Map();let ul=null;const z=btn('Ricomincia');z.onclick=()=>{T.clear();ul=null;draw()};h.append(svg,riga(z),o);const m=missione(h,'cinqueradici','Trova tutti i punti che ingannano, senza toccarne nessun altro.');
    toccabile(svg,k=>{ul=+k.slice(1);T.set(ul,1);draw(1)});const X=x=>280+x*104,Y=y=>126-y*13.4;
    function draw(u){const bad=i=>Math.abs(f(V[i]))<1e-9;let d='';for(let x=-2.3;x<=2.3001;x+=.02)d+=(d?'L':'M')+X(x).toFixed(1)+' '+clamp(Y(f(x)),8,250).toFixed(1);let s=line(20,Y(0),540,Y(0),'#777',1.4)+'<path d="'+d+'" fill="none" stroke="'+YEL+'" stroke-width="3"/>';V.forEach((v,i)=>{const on=T.has(i);if(on)s+=line(X(v),270,X(v),clamp(Y(f(v)),8,250),bad(i)?RED:'#4b6b74',1.6,' stroke-dasharray="4 4"')+punto(X(v),clamp(Y(f(v)),8,250),5,bad(i)?RED:BLUE);s+='<g class="tocca" data-t="r'+i+'">'+rect(X(v)-10,256,20,30,'transparent')+punto(X(v),270,i===ul?8.5:7,on?(bad(i)?RED:BLUE):'#48555c')+'</g>'});svg.innerHTML=s;const b=[...T.keys()].filter(bad).length,g=T.size-b;
      o.innerHTML=ul===null?'Tocca i pallini in fondo.':'In x = '+num(fe(V[ul],1))+' il polinomio vale '+num(fe(f(V[ul]),2))+': '+(bad(ul)?male('da qui sembra nullo')+'.':bene('si vede che non è nullo')+'.')+' Ingannano '+num(b)+' su '+T.size+' provati.'+(b===5?' Sono 5 su 25, uno su cinque.':'');if(u)m(b===5&&g===0)}
    draw();
  })();
  /* Karp e Rabin */
  (function(){
    const h=$('#a7finestra'),T='abracadabra_abracadabra',P='abra',k=4,v=c=>c==='_'?27:c.charCodeAt(0)-96,NP=T.length-k;let p=31,x=13,st=null,pos=0;const svg=tela(560,300,'Testo, finestra di quattro lettere e impronte','36rem'),o=out();
    const F=s=>[...s].reduce((a,c)=>(a*x+v(c))%p,0),sx=cur('punto x',2,p-1,1,x,q=>{x=q;draw(pos,1)});h.append(scelta('Primo p',[[31,'31'],[101,'101'],[1009,'1.009']],p,q=>{p=q;sx.input.max=p-1;x=Math.min(x,p-1);sx.set(x);draw(pos,1)}),sx,svg);let m=null;st=passi(h,NP,(q,u)=>{pos=q;draw(q,u)},{ms:900});h.append(o);m=missione(h,'finestra','Tieni p = 31 e trova un punto x che non dia nessun falso allarme.');draw(0);
    function draw(q,u){const L=Array.from({length:NP+1},(_,i)=>F(T.slice(i,i+k))),t=F(P),X=i=>18+i*22.8,Y=w=>232-w/p*150,fal=L.filter((w,i)=>w===t&&T.slice(i,i+k)!==P).length;let s='';[...T].forEach((c,i)=>{const on=i>=q&&i<q+k;s+=rect(X(i),14,20.8,30,on?'#3a3a10':'#10181c',on?YEL:'#333',' rx="4"')+tx(X(i)+10.4,35,c,{s:16,f:on?'#fff':'#c3ccd1',w:600})});s+=line(18,Y(t),542,Y(t),YEL,1.8,' stroke-dasharray="6 5"')+line(18,232,542,232,'#fff',1.4);L.forEach((w,i)=>{const e=w===t,g=T.slice(i,i+k)===P;s+=line(X(i)+10,232,X(i)+10,Y(w),e?(g?GRN:RED):'#3c474d',2)+punto(X(i)+10,Y(w),i===q?8:5.5,e?(g?GRN:RED):i===q?'#fff':'#8fa0aa')});
      const w=L[q],y=L[q-1];s+=tx(280,262,q?'('+y+' − '+v(T[q-1])+' · '+x+'³) · '+x+' + '+v(T[q+3])+'  →  '+w+'  (resto per '+fk(p)+')':'a b r a: 1 · '+x+'³ + 2 · '+x+'² + 18 · '+x+' + 1  →  '+w+'  (resto per '+fk(p)+')',{s:15,f:'#fff'})+tx(280,288,q?'esce «'+T[q-1]+'», entra «'+T[q+3]+'»':'primo blocco: si calcola per intero',{s:13.5,f:GRAY});svg.innerHTML=s;const g=T.slice(q,q+k);
      o.innerHTML='Blocco «'+g+'», impronta '+num(w)+'; «abra» ha '+num(t)+'. '+(w!==t?'Diverse: qui di sicuro non c\'è.':g===P?bene('Trovata.'):male('Falso allarme')+': l\'impronta coincide, le lettere no.')+' Falsi allarmi in tutto: '+num(fal)+'.';if(u&&m)m(p===31&&fal===0)}
  })();
  /* quanti bit */
  (function(){
    const h=$('#a7bit'),S=[['un libro',6,2],['una biblioteca',9,3],['un archivio di genomi',12,4]];let i=1,b=40;const svg=tela(560,130,'Probabilità di un falso allarme al crescere dei bit','36rem'),o=out();h.append(scelta('Testo',S.map((q,j)=>[j,q[0]]),i,v=>{i=v;draw(1)}),svg,cur('bit del primo',16,61,1,b,v=>{b=v;draw(1)}),o);const m=missione(h,'sessantabit','Per la biblioteca, scendi sotto 1 su un milione con meno bit possibili.');
    function draw(u){const [t,n,k]=S[i],e=n+k-b*Math.log10(2),X=v=>40+(8-v)/20*480;let s=line(X(8),66,X(-12),66,'#777',2);for(let v=8;v>=-12;v-=2)s+=line(X(v),60,X(v),72,'#777',1.4)+tx(X(v),94,v===0?'1':'10'+apice(v),{s:13,f:v===-6?YEL:GRAY});s+=rect(X(8),58,(X(0)-X(8)).toFixed(1),16,RED,null,' fill-opacity=".3"')+tx((X(8)+X(0))/2,46,'nessuna garanzia',{s:13.5,f:RED})+line(X(-6),50,X(-6),82,YEL,2.4)+punto(X(clamp(e,-12,8)),66,10,e<=-6?GRN:'#fff')+tx(280,122,'limite sulla probabilità di almeno un falso allarme',{s:13.5,f:GRAY});svg.innerHTML=s;
      o.innerHTML='n = 10'+apice(n)+' lettere, parola da 10'+apice(k)+': n · k = 10'+apice(n+k)+'. Con '+num(b)+' bit il limite è '+num(e>0?'più di 1, inutile':fe(10**(e-Math.floor(e)),1)+' · 10'+apice(Math.floor(e)))+'.'+(e<=-6?' '+bene('Sotto 1 su un milione.'):'');if(u)m(i===1&&b===60)}
    draw();
  })();
  /* due mucchi */
  (function(){
    const h=$('#a7mucchi'),Y=[14,3,91,14,7],P=101,r=60;let Z=[7,14,14,3,90];const svg=tela(560,262,'Due file di numeri e i loro registri','36rem'),o=out(),z=btn('Rimetti la fila delle slide');z.onclick=()=>{Z=[7,14,14,3,91];draw()};h.append(svg,riga(z),o);const m=missione(h,'mucchi','Fai due mucchi diversi con la stessa somma: la somma ci casca, il prodotto no.');
    toccabile(svg,k=>{const i=+k.slice(1);Z[i]=clamp(Z[i]+(k[0]==='p'?1:-1),1,100);draw(1)});const R=A=>A.reduce((f,y)=>f*(((r-y)%P+P)%P)%P,1),so=A=>A.reduce((a,b)=>a+b,0);
    function draw(u){const eq=Y.slice().sort((a,b)=>a-b).join()===Z.slice().sort((a,b)=>a-b).join(),s1=so(Y),s2=so(Z),p1=R(Y),p2=R(Z);let s=tx(20,48,'y',{s:18,f:TEAL,w:700})+tx(20,124,'w',{s:18,f:PINK,w:700});Y.forEach((v,i)=>s+=rect(44+i*62,20,54,44,'#0f2a26',TEAL,' rx="8"')+tx(71+i*62,48,v,{s:18,w:600}));Z.forEach((v,i)=>{const x=44+i*62;s+=rect(x,84,54,66,'#33142e',PINK,' rx="8"')+tx(x+27,123,v,{s:18,w:600})+tx(x+27,98,'▲',{s:11,f:'#e9b8e1'})+tx(x+27,145,'▼',{s:11,f:'#e9b8e1'})+'<rect class="tocca" data-t="p'+i+'" x="'+x+'" y="84" width="54" height="33" fill="transparent"/><rect class="tocca" data-t="m'+i+'" x="'+x+'" y="117" width="54" height="33" fill="transparent"/>'});
      const reg=(y,t,a,b)=>tx(44,y+20,t,{s:14.5,a:'start',f:'#ddd'})+tx(250,y+20,a,{s:18,f:TEAL,w:700})+tx(300,y+20,a===b?'=':'≠',{s:20,f:a===b?'#fff':RED})+tx(350,y+20,b,{s:18,f:PINK,w:700});s+=reg(170,'somma',s1,s2)+reg(210,'prodotto degli (r − y)',p1,p2);svg.innerHTML=s;
      o.innerHTML=(eq?bene('Stesso mucchio')+', in ordine diverso: coincidono tutti e due i registri.':'Mucchi diversi. '+(s1===s2?male('La somma non se ne accorge')+'. ':'La somma se ne accorge. ')+(p1===p2?male('Il prodotto stavolta è caduto su un punto sfortunato.'):bene('Il prodotto se ne accorge.')));if(u)m(!eq&&s1===s2&&p1!==p2)}
    draw();
  })();
};
/* sfida: cinque verdetti con 40 controlli */
LAB[7]=function(){
  const h=$('#lab7'),win=sfida(h,'ispettore','cinque verdetti giusti con 40 controlli'),svg=tela(560,190,'Pratiche esaminate e controlli fatti','36rem'),o=out(),b1=pieno('Un controllo'),ba=btn('Approva'),br=btn('Respingi'),z=btn('Nuova giornata');let R,i,tot,fin,msg;h.append(svg,riga(b1,ba,br),riga(z),o);
  const nuova=()=>{R=Array.from({length:5},()=>({g:Math.random()<.5,c:[],v:null}));if(R.every(q=>q.g))R[2].g=false;i=0;tot=40;fin=false;msg='Prima pratica.';svg.dataset.s=R.map(q=>+q.g).join('');draw()};
  b1.onclick=()=>{R[i].c.push(R[i].g||Math.random()<.5);tot--;msg=R[i].c[R[i].c.length-1]?'I due risultati coincidono.':male('I due risultati sono diversi.');draw()};
  const ver=v=>{const q=R[i];q.v=v;const k=q.c.length;if(v!==q.g){fin=true;msg=male('Verdetto sbagliato')+': la pratica '+(i+1)+' era '+(q.g?'giusta':'sbagliata')+(v?(q.c.includes(false)?'. Un controllo l\'aveva già smentita.':k?'. Dopo '+k+(k===1?' controllo concorde':' controlli concordi')+' il rischio era 1 su '+fk(2**k)+'.':'. L\'hai approvata senza nessun controllo.'):'. Nessun controllo l\'aveva smentita.')}else{msg=bene('Verdetto giusto.');i++;if(i===5){fin=true;msg=bene('Cinque su cinque')+', con '+(40-tot)+' controlli.';win()}}draw()};ba.onclick=()=>ver(true);br.onclick=()=>ver(false);z.onclick=nuova;
  function draw(){let s='';R.forEach((q,j)=>{const y=22+j*34;s+=tx(20,y+5,'pratica '+(j+1),{s:14.5,a:'start',f:j===i&&!fin?'#fff':GRAY,w:j===i&&!fin?700:400});const w=Math.min(17,330/Math.max(1,q.c.length));q.c.forEach((c,k)=>s+=punto(116+k*w,y,6,c?'#76828a':RED));if(q.v!==null)s+=tx(548,y+5,(q.v?'approvata':'respinta')+(q.v===q.g?' ✓':' ✗'),{s:14,a:'end',f:q.v===q.g?GRN:RED})});svg.innerHTML=s;b1.disabled=fin||tot<=0;ba.disabled=br.disabled=fin;o.innerHTML=msg+' Controlli rimasti: '+num(tot)+'.'}
  nuova();
};
MAPPA[7]={c:'Un punto a caso',r:[{t:'Freivalds',c:BLUE,v:['A z contro B (C z), 3n² conti','sbaglia al massimo ½, o 1/N']},{t:'Polinomi',c:YEL,v:['grado d, al massimo d radici','due diversi coincidono in d punti']},{t:'Impronte',c:GRN,v:['errore d/N: più candidati, stessi conti','sempre da una parte sola']},{t:'Karp e Rabin',c:TEAL,v:['la finestra scorre con 3 operazioni','falso allarme al massimo nk/p']},{t:'Mucchi uguali',c:PINK,v:['ogni numero diventa una radice','un registro solo per fila']}]};
EX['7a']=()=>({q:'Due matrici da 1.000 righe. Fai 20 controlli di Freivalds con zeri e uni. Quante moltiplicazioni, in milioni? E quante volte meno che rifare tutto il conto?',f:[{l:'milioni',a:60,t:0},{l:'volte meno',a:16.7,t:.1}],h:'Un controllo costa \\(3\\nn^2\\). Rifare tutto costa \\(\\nn^3\\), un miliardo.',s:'\\(20 \\cdot 3 \\cdot 10^6 = 60\\) milioni, contro 1.000 milioni: \\(1000/60 = 16{,}7\\) volte meno. Rischio di farsi ingannare: \\(2^{-20}\\), circa 1 su un milione.'});
EX['7b']=()=>({q:'Confronti due polinomi di grado 50 in un punto scelto fra 10.000 candidati. Qual è, al massimo, la probabilità in percentuale di crederli uguali se non lo sono? E quanti candidati servono per scendere allo 0,01%?',f:[{l:'percento',a:.5,t:.001},{l:'candidati',a:500000,t:0}],h:'\\(\\dd/N\\). Poi risolvi \\(50/N = 0{,}0001\\).',s:'\\(50/10.000 = 0{,}5\\%\\). Per lo 0,01% serve \\(N = 50/0{,}0001 = 500.000\\).'});
QZ['7a']=()=>[{q:'Due polinomi di grado 5 danno lo stesso valore in 6 punti diversi. Che cosa concludi?',o:['Sono diversi','Sono lo stesso polinomio','Hanno le stesse radici ma possono essere diversi','Nulla, serve un punto a caso'],a:1,e:'La differenza avrebbe grado al massimo 5 e 6 radici: impossibile, a meno che sia sempre zero.',h:'Quante radici può avere la loro differenza?'}];
QZ['7b']=()=>[{q:'Perché il prodotto degli \\((r - y_i)\\) non dipende dall\'ordine in cui arrivano i numeri?',o:['Perché \\(r\\) è scelto a caso','Perché il primo è grande','Perché un prodotto non cambia scambiando i fattori','Perché i numeri sono tutti positivi'],a:2,e:'È proprio quello che serve: stesso mucchio in ordine diverso, stesso registro. L\'impronta di Karp e Rabin, invece, l\'ordine lo vede, perché per le parole conta.',h:'Che cosa succede a 3 · 5 · 7 se lo scrivi 7 · 3 · 5?'}];
QZ['7']=()=>[
{q:'Mock d\'esame, in sostanza: un controllo di Freivalds dice «diversi». Che cosa sai?',o:['La matrice è sbagliata con probabilità 1/2','Bisogna ripetere il controllo','La matrice è sbagliata, con certezza','La matrice è giusta con probabilità 1/2'],a:2,e:'Se fosse \\(\\mA = \\mB\\mC\\), i due risultati sarebbero uguali per qualsiasi \\(\\zz\\). L\'unico dubbio riguarda la risposta «uguali».',h:'Può succedere che A sia giusta e i risultati siano diversi?'},
{q:'Perché si calcola \\(\\mB(\\mC\\zz)\\) e non \\((\\mB\\mC)\\zz\\)?',o:['Perché il risultato è diverso','Perché la prima fa solo prodotti matrice per colonna','Perché la seconda sbaglia più spesso','Perché \\(\\mC\\) è più piccola'],a:1,e:'Il risultato è lo stesso, ma \\(\\mB\\mC\\) costa \\(\\nn^3\\): è il conto che volevamo evitare.',h:'Quanto costa il primo prodotto nei due casi?'},
{q:'Nella matrice c\'è un solo numero sbagliato, nella colonna 7. Con \\(\\zz\\) di zeri e uni, quando te ne accorgi?',o:['Quando la casella 7 di \\(\\zz\\) è 1','Quando \\(\\zz\\) ha più uni che zeri','Sempre','Quando la casella 7 di \\(\\zz\\) è 0'],a:0,e:'La colonna 7 di \\(\\mA\\) entra nel risultato solo se la casella 7 di \\(\\zz\\) non è zero. Per questo il caso peggiore è esattamente metà.',h:'Quale casella di \\(\\zz\\) moltiplica la colonna 7?'},
{q:'Un testo da un milione di lettere, una parola da 100, un primo vicino a \\(2^{61} \\approx 2{,}3 \\cdot 10^{18}\\). Il limite sui falsi allarmi è circa:',o:['\\(4 \\cdot 10^{-3}\\)','\\(4 \\cdot 10^{-7}\\)','\\(4 \\cdot 10^{-20}\\)','\\(4 \\cdot 10^{-11}\\)'],a:3,e:'\\(\\nn k = 10^8\\), e \\(10^8 / 2{,}3 \\cdot 10^{18} = 4 \\cdot 10^{-11}\\).',h:'Calcola prima \\(\\nn k\\).'},
{q:'Cerchi 100 parole tutte lunghe 8 nello stesso libro. Quante volte devi scorrere il testo?',o:['100','8','1','800'],a:2,e:'Una finestra da 8 lettere, una passata. A ogni passo si guarda se l\'impronta è nella tabella delle cento.',h:'L\'impronta della finestra dipende da quale parola cerchi?'}];
})();

/* Lezione 8: determinanti e matching */
(function(){
STELLE[8]=['senzazeri','bigbang','senzalavoro','sfronda','segnomeno','gemella','sfida|alg|coppie'];
const PR=10007,inv=(a,p)=>{let r=1,e=p-2;a%=p;while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1}return r};
/* determinante modulo un primo */
function detp(A,p){const n=A.length;A=A.map(r=>r.map(v=>((v%p)+p)%p));let d=1;for(let c=0;c<n;c++){let q=c;while(q<n&&!A[q][c])q++;if(q===n)return 0;if(q!==c){[A[q],A[c]]=[A[c],A[q]];d=p-d}d=d*A[c][c]%p;const v=inv(A[c][c],p);for(let i=c+1;i<n;i++)if(A[i][c]){const f=A[i][c]*v%p;for(let j=c;j<n;j++)A[i][j]=(A[i][j]+(p-f)*A[c][j])%p}}return d%p}
const bip=(n,E,r)=>{const A=Array.from({length:n},()=>Array(n).fill(0));E.forEach(([a,b])=>{A[a][b]=1+Math.floor(r()*(PR-1))});return detp(A,PR)};
const gen=(n,E,seg,r)=>{const A=Array.from({length:n},()=>Array(n).fill(0));E.forEach(([a,b])=>{const v=1+Math.floor(r()*(PR-1)),[i,j]=a<b?[a,b]:[b,a];A[i][j]=v;A[j][i]=seg?PR-v:v});return detp(A,PR)};
/* c'è un perfect matching? ricerca completa, n piccolo */
const pm=(n,E)=>{const f=u=>{if(u.every(Boolean))return [];const i=u.indexOf(false);for(let k=0;k<E.length;k++){const [a,b]=E[k];if((a===i&&!u[b])||(b===i&&!u[a])){const w=u.slice();w[a]=w[b]=true;const q=f(w);if(q)return [k].concat(q)}}return null};return f(Array(n).fill(false))};
const TRI={P:[[70,60],[40,190],[140,190],[250,60],[200,190],[300,190]]};
INIT[8]=function(){
  /* griglia dei punti */
  (function(){
    const h=$('#a8griglia'),T=new Map();let sel=null,z1=false,z2=false;const svg=tela(400,330,'Griglia di 49 punti in cui provare la formula','26rem'),o=out();h.append(svg,o);const m=missione(h,'senzazeri','Trova un punto che smaschera la formula, e uno che inganna senza usare lo zero.');
    toccabile(svg,k=>{const [a,b]=k.slice(1).split('_').map(Number);sel=[a,b];const e=(a+b)**3===a**3+b**3;T.set(a+'_'+b,e);if(!e)z1=true;if(e&&a&&b)z2=true;draw(1)});
    function draw(u){let s='';const X=a=>200+a*42,Y=b=>150-b*42;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const q=T.get(a+'_'+b),on=sel&&sel[0]===a&&sel[1]===b;s+='<g class="tocca" data-t="c'+a+'_'+b+'">'+rect(X(a)-19,Y(b)-19,38,38,q===undefined?'#10181c':q?'#5a1f1a':'#24401b',on?'#fff':q===undefined?'#333d42':q?RED:GRN,' rx="6" stroke-width="'+(on?3:1.5)+'"')+'</g>'}for(let v=-3;v<=3;v++)s+=tx(X(v),312,neg(v),{s:14,f:GRAY})+tx(40,Y(v)+5,neg(v),{s:14,f:GRAY});s+=tx(372,312,'a',{s:17,f:TEAL,w:700})+tx(40,14,'b',{s:17,f:TEAL,w:700});svg.innerHTML=s;const G=v=>neg(v);
      if(!sel){o.innerHTML='Tocca una casella.';return}const [a,b]=sel,l=(a+b)**3,r=a**3+b**3,c=[...T.values()].filter(Boolean).length;o.innerHTML='a = '+num(G(a))+', b = '+num(G(b))+': da una parte '+num(G(l))+', dall\'altra '+num(G(r))+'. '+(l===r?male('Coincidono')+': da qui la formula sembra vera.':bene('Diversi')+': la formula è falsa.')+' Ingannano '+num(c)+' su '+T.size+' provate.';if(u)m(z1&&z2)}
    draw();
  })();
  /* formula contro espansione */
  (function(){
    const h=$('#a8espandi');let n=12;const svg=tela(560,264,'Simboli della formula e termini dell\'espansione','36rem'),o=out(),BB=Math.log10(4.35e17);h.append(svg,cur('variabili n',1,40,1,n,v=>{n=v;draw(1)}),o);const m=missione(h,'bigbang','Trova il primo n per cui i termini superano i secondi dal Big Bang.');
    const sc=v=>v<1e6?fk(v):v<1e9?fe(v/1e6,1)+' milioni di':v<1e12?fe(v/1e9,1)+' miliardi di':fe(v/10**Math.floor(Math.log10(v)),1)+' · 10'+apice(Math.floor(Math.log10(v)));
    function draw(u){const X=v=>60+v/40*484,Y=v=>214-v/20*190;let s='';for(let e=0;e<=20;e+=5)s+=line(60,Y(e),548,Y(e),'#1f272c',1)+tx(52,Y(e)+5,e?'10'+apice(e):'1',{s:13,f:GRAY,a:'end'});for(let v=0;v<=40;v+=10)s+=tx(X(v),234,v,{s:13,f:GRAY});let d='';for(let v=1;v<=40;v++)d+=(d?'L':'M')+X(v).toFixed(1)+' '+Y(Math.log10(4*v)).toFixed(1);const e=n*Math.log10(3);s+='<path d="'+d+'" fill="none" stroke="'+GRN+'" stroke-width="3"/>'+line(X(0),Y(0),X(40),Y(40*Math.log10(3)),RED,3)+line(60,Y(BB),548,Y(BB),'#fff',1.4,' stroke-dasharray="6 5"')+lbl(70,Y(BB)-7,'secondi dal Big Bang','#fff',{s:13.5,a:'start'})+line(X(n),Y(e),X(n),214,'#555',1.4,' stroke-dasharray="4 4"')+punto(X(n),Y(e),7,RED)+punto(X(n),Y(Math.log10(4*n)),7,GRN)+line(60,214,548,214,'#fff',1.4)+tx(302,258,'variabili',{s:13.5,f:GRAY});svg.innerHTML=s;
      o.innerHTML='Formula: circa '+num(4*n)+' simboli. Espansione: 3'+apice(n)+' = '+num(sc(3**n))+' termini.'+(e>BB?' '+male('Più dei secondi dal Big Bang.'):'');if(u)m(n===37)}
    draw();
  })();
  /* tabella di Edmonds */
  (function(){
    const h=$('#a8tabella'),J='abc',PM=[['012',1],['021',-1],['102',-1],['120',1],['201',1],['210',-1]];const A0=[[1,1,0],[0,1,1],[1,0,1]];let A=A0.map(r=>r.slice()),sel=0;const svg=tela(560,330,'Persone, lavori, tabella e pezzi del determinante','36rem'),o=out(),z=btn('Rimetti gli archi delle slide');z.onclick=()=>{A=A0.map(r=>r.slice());draw()};h.append(svg,riga(z),o);const m=missione(h,'senzalavoro','Parti dagli archi delle slide e togline due, in modo che il determinante diventi zero.');
    toccabile(svg,k=>{if(k[0]==='c'){const i=+k[1],j=+k[2];A[i][j]^=1}else sel=+k.slice(1);draw(1)});
    function draw(u){const L=i=>[46,46+i*64],R=j=>[196,46+j*64],vivo=q=>[...q[0]].every((j,i)=>A[i][+j]),scelta_=PM[sel],on=(i,j)=>+scelta_[0][i]===j;let s='';for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(A[i][j])s+=line(...L(i),...R(j),on(i,j)?YEL:'#5b676d',on(i,j)?4.4:2.2);for(let i=0;i<3;i++)s+=nodo(...L(i),i+1,{r:19,c:BLUE,f:'#0f2a35'})+nodo(...R(i),J[i],{r:19,c:PINK,f:'#33142e'});
      s+=[0,1,2].map(j=>tx(330+j*72,22,J[j],{s:16,f:PINK,w:700})).join('');for(let i=0;i<3;i++){s+=tx(278,46+i*56+22,i+1,{s:16,f:BLUE,w:700});for(let j=0;j<3;j++)s+='<g class="tocca" data-t="c'+i+j+'">'+rect(296+j*72,34+i*56,68,50,A[i][j]?'#123029':'#0b1013',on(i,j)?YEL:'#3d484e',' rx="7" stroke-width="'+(on(i,j)?3:1.4)+'"')+tx(330+j*72,34+i*56+31,A[i][j]?'x<tspan font-size="12" dy="4">'+(i+1)+J[j]+'</tspan>':'0',{s:A[i][j]?20:17,f:A[i][j]?TEAL:'#66737a',w:600})+'</g>'}
      PM.forEach((q,k)=>{const v=vivo(q),x=12+(k%3)*182,y=232+Math.floor(k/3)*46;s+='<g class="tocca" data-t="p'+k+'">'+rect(x,y,172,38,v?'#24401b':'#0b1013',k===sel?YEL:v?GRN:'#2c363b',' rx="8" stroke-width="'+(k===sel?2.6:1.4)+'"')+tx(x+86,y+25,(q[1]>0?'+ ':'− ')+[...q[0]].map((j,i)=>'x<tspan font-size="11" dy="3">'+(i+1)+J[+j]+'</tspan><tspan dy="-3"> </tspan>').join(''),{s:17,f:v?'#fff':'#55626a',w:600})+'</g>'});svg.innerHTML=s;const n=PM.filter(vivo).length,tol=A0.flat().filter((v,i)=>v&&!A[i/3|0][i%3]).length,agg=A.flat().filter((v,i)=>v&&!A0[i/3|0][i%3]).length;
      o.innerHTML='Pezzi vivi: '+num(n)+'. '+(n?bene('Determinante non nullo')+': '+(n===1?'un solo modo':n+' modi')+' di dare lavoro a tutti.':male('Determinante nullo')+': qualcuno resta senza lavoro.')+(vivo(scelta_)?'':' Il pezzo scelto passa da uno zero.');if(u)m(n===0&&tol===2&&agg===0)}
    draw();
  })();
  /* togliere archi finché resta il matching */
  (function(){
    const h=$('#a8sfronda'),n=5,E0=[[0,0],[0,1],[1,0],[1,2],[1,3],[2,1],[2,2],[2,4],[3,1],[3,3],[4,2],[4,3],[4,4]],r=seme(6);let E,serve,cnt,msg;const P=[...Array(5)].map((_,i)=>[90,36+i*58]).concat([...Array(5)].map((_,i)=>[430,36+i*58])),svg=tela(520,304,'Cinque persone, cinque lavori e gli archi fra loro','33rem'),o=out(),z=btn('Ricomincia');h.append(svg,riga(z),o);const m=missione(h,'sfronda','Togli archi finché restano solo i cinque del matching.');
    const R=()=>{E=E0.map(e=>e.slice());serve=new Set();cnt=1;msg='Primo determinante: '+num(fk(bip(n,E,r)))+', quindi un matching c\'è.';draw()};z.onclick=R;toccaG(svg,null,k=>{const e=E[k],F=E.filter((_,i)=>i!==k);let d=bip(n,F,r);cnt++;const c=(e[0]+1)+' e '+'abcde'[e[1]];if(d){E=F;msg='Senza l\'arco fra '+c+' il determinante è '+num(fk(d))+': '+bene('non serviva, via.')}else{serve.add(e.join());msg='Senza l\'arco fra '+c+' il determinante è '+num(0)+': '+male('serve, resta.')}draw(1)});
    function draw(u){svg.innerHTML=rete({P,E:E.map(([a,b])=>[a,b+5]),N:['1','2','3','4','5','a','b','c','d','e']},{r:19,te:1,tw:16,e:k=>serve.has(E[k].join())?{c:GRN,w:4.4}:{c:'#74838b',w:2.4},n:i=>i<5?{c:BLUE,f:'#0f2a35'}:{c:PINK,f:'#33142e'}});const f=E.length===5;o.innerHTML=msg+' Archi rimasti: '+num(E.length)+'. Determinanti calcolati: '+num(cnt)+'.'+(f?' '+bene('Ecco il matching.'):'');if(u)m(f)}
    R();
  })();
  /* matrice con e senza segni */
  (function(){
    const h=$('#a8segni'),GR=[['due triangoli',TRI.P,[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5]]],['prisma',TRI.P,[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]]],['stella',[[170,128],[60,50],[280,50],[170,220]],[[0,1],[0,2],[0,3]]],['quadrato',[[80,50],[260,50],[260,210],[80,210]],[[0,1],[1,2],[2,3],[0,3],[0,2]]]];let g=1,sg=false,D;const visto={};const svg=tela(560,262,'Un grafo e la sua matrice','36rem'),o=out(),r=seme(12);h.append(scelta('Grafo',GR.map((q,i)=>[i,q[0]]),g,v=>{g=v;go(1)}),svg,scelta('Matrice',[[0,'senza segni'],[1,'con il meno sotto la diagonale']],0,v=>{sg=!!v;go(1)}),o);const m=missione(h,'segnomeno','Trova il grafo su cui la matrice senza segni dice il falso. Poi correggila.');
    const go=u=>{const [,P,E]=GR[g];D=[0,1,2].map(()=>gen(P.length,E,sg,r));draw(u)};
    function draw(u){const [t,P,E]=GR[g],n=P.length,w=Math.min(35,204/n),x0=348,y0=30;let s=rete({P,E},{r:17});for(let i=0;i<n;i++)for(let j=0;j<n;j++){const e=E.some(([a,b])=>a===i&&b===j||a===j&&b===i),mn=sg&&i>j;s+=rect((x0+j*w).toFixed(1),(y0+i*w).toFixed(1),w-2,w-2,e?(mn?'#4a1d43':'#4a4a10'):'#1a2226',e?(mn?PINK:YEL):null,' rx="4"')+(e?tx((x0+j*w+w/2-1).toFixed(1),(y0+i*w+w/2+5).toFixed(1),mn?'−':'+',{s:18,f:mn?PINK:YEL,w:700}):'')}for(let i=0;i<n;i++)s+=tx((x0+i*w+w/2-1).toFixed(1),20,i+1,{s:13,f:GRAY})+tx(x0-12,(y0+i*w+w/2+5).toFixed(1),i+1,{s:13,f:GRAY});svg.innerHTML=s;const v=!!pm(n,E),d=D.some(Boolean);
      if(g===0)visto[sg?1:0]=true;o.innerHTML='Determinanti: '+D.map(q=>num(fk(q))).join(', ')+'. Risposta: '+(d?'il matching c\'è':'il matching non c\'è')+'. '+(d===v?bene('Vero.'):male('Falso')+': '+(v?'c\'è.':'non esiste nessun matching.'));if(u)m(g===0&&sg&&visto[0])}
    go();
  })();
  /* coperture a cicli del prisma */
  (function(){
    const h=$('#a8cicli'),P=[[70,40],[40,190],[180,190],[330,40],[300,190],[440,190]].map(([x,y])=>[x+30,y+10]),E=[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]];
    const ad=(a,b)=>E.some(([x,y])=>x===a&&y===b||x===b&&y===a),TT={};(function f(p){if(p.length===6){const vis=Array(6).fill(false),C=[];for(let i=0;i<6;i++)if(!vis[i]){const c=[];let q=i;while(!vis[q]){vis[q]=true;c.push(q);q=p[q]}C.push(c)}const t=C.map(c=>c.length).sort().join(' + ');(TT[t]=TT[t]||[]).push(p.slice());return}const i=p.length;for(let j=0;j<6;j++)if(j!==i&&!p.includes(j)&&ad(i,j))f(p.concat(j))})([]);
    const KT=['2 + 2 + 2','2 + 4','6','3 + 3'];let ty='2 + 4',k=0,S,s0;const svg=tela(520,240,'Il prisma con una copertura a cicli','33rem'),o=out(),nx=btn('Un\'altra di questo tipo');h.append(scelta('Lunghezza dei cicli',KT.map(q=>[q,q]),ty,v=>{ty=v;k=0;pr()}),svg,riga(nx),o);nx.onclick=()=>{k=(k+1)%TT[ty].length;pr()};const m=missione(h,'gemella','Inverti un ciclo e fai cambiare segno al pezzo: hai trovato la gemella che lo cancella.');
    const cic=()=>{const v=Array(6).fill(false),C=[];for(let i=0;i<6;i++)if(!v[i]){const c=[];let q=i;while(!v[q]){v[q]=true;c.push(q);q=S[q]}C.push(c)}return C},segno=()=>{const C=cic();let g=(6-C.length)%2?-1:1;S.forEach((b,a)=>{if(a>b)g=-g});return g};
    const pr=()=>{S=TT[ty][k].slice();s0=segno();draw()};toccaG(svg,v=>{const c=cic().find(q=>q.includes(v)),n=S.slice();c.forEach(a=>{n[S[a]]=a});const g=segno();S=n;draw(1,g,c.length)},k=>{const a=E[k][0];const c=cic().find(q=>q.includes(E[k][0])&&q.includes(E[k][1]));if(!c)return;const n=S.slice();c.forEach(x=>{n[S[x]]=x});const g=segno();S=n;draw(1,g,c.length)});
    function draw(u,g0,len){if(u)k=Math.max(0,TT[ty].findIndex(q=>q.join()===S.join()));const C=cic(),col={};C.forEach((c,i)=>c.forEach(a=>col[a]=[ORG,BLUE,PINK][i]));let s=rete({P,E},{r:18,te:1,tn:1,e:()=>({c:'#333d42',w:2}),n:i=>({c:col[i],f:'#10181c',w:3})}),f='';S.forEach((b,a)=>{const due=S[b]===a;f+=freccia(...P[a],...P[b],{c:col[a],w:3.4,r1:19,r2:20,k:due?.13:0})});svg.innerHTML=s.replace('<g class="tocca" data-t="n0"',f+'<g class="tocca" data-t="n0"');const g=segno(),mn=S.filter((b,a)=>a>b).length;
      o.innerHTML='Copertura '+(k+1)+' di '+TT[ty].length+' di questo tipo. Segno del pezzo: '+num(g>0?'+':'−')+'. '+(u?(g!==g0?bene('Il segno è cambiato')+': stessi archi, segno opposto. Si cancellano.':'Ciclo da '+len+', '+(len===2?'invertirlo non cambia niente.':'il segno resta uguale: i due pezzi si sommano.')):ty==='2 + 2 + 2'?'Questa è un matching: tre archi, avanti e indietro.':'Tocca un ciclo per invertirlo.');if(u)m(g!==g0)}
    pr();
  })();
};
/* sfida: otto persone in quattro coppie */
LAB[8]=function(){
  const h=$('#lab8'),win=sfida(h,'coppie','quattro coppie, o la certezza che non si può'),n=8,svg=tela(560,320,'Otto persone e gli archi fra chi può lavorare insieme','36rem'),o=out(),bd=btn('Chiedi al determinante'),bi=btn('Non si può'),nx=btn('Nuova rete');let P,E,X,sol,msg;h.append(svg,riga(bd,bi,nx),o);
  const nuova=()=>{const vuoi=Math.random()<.5;for(;;){E=[];const st=!vuoi;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const q=st?(a<3?.75:.06):.32;if(Math.random()<q)E.push([a,b])}if(comp(n,E).k!==1||E.length<9||E.length>15)continue;sol=pm(n,E);if(!!sol===vuoi)break}P=mescola(cerchio(8,280,160,1).map(([x,y])=>[280+(x-280)*226,160+(y-160)*128]),Math.random);X=new Set();msg='';svg.dataset.s=JSON.stringify(sol);draw()};
  toccaG(svg,null,k=>{msg='';if(X.has(k))X.delete(k);else{[...X].forEach(q=>{if(E[q].some(v=>E[k].includes(v)))X.delete(q)});X.add(k)}if(X.size===4)win();draw()});
  bd.onclick=()=>{const d=gen(n,E,true,Math.random);msg='Determinante di Tutte in un punto a caso: '+num(fk(d))+'. '+(d?'Un matching esiste: cercalo.':'Quasi certamente non esiste.');draw()};bi.onclick=()=>{if(sol)msg=male('Quattro coppie ci sono.')+' Continua a cercare.';else{msg=bene('Esatto')+': qualcuno resterebbe sempre fuori.';win()}draw()};nx.onclick=nuova;
  function draw(){const V=new Set([...X].flatMap(k=>E[k]));svg.innerHTML=rete({P,E},{r:18,te:1,tw:16,e:k=>X.has(k)?{c:GRN,w:5.5,top:1}:{c:'#66747b',w:2.3},n:i=>V.has(i)?{c:GRN,f:'#2c4a22',w:3}:null});o.innerHTML=msg||(X.size===4?bene('Tutti in coppia.'):'Coppie: '+num(X.size)+' su 4. Restano fuori in '+num(8-V.size)+'.')}
  nuova();
};
MAPPA[8]={c:'Un determinante a caso',r:[{t:'Schwartz e Zippel',c:YEL,v:['zero per sbaglio: al massimo d su |S|','conta il grado, non i termini']},{t:'Due squadre',c:BLUE,v:['una variabile per arco','un pezzo vivo per ogni matching']},{t:'Lovász',c:TEAL,v:['valori a caso modulo p, O(n³)','diverso da zero: il matching c\'è']},{t:'Tutte',c:PINK,v:['meno sotto la diagonale','i cicli dispari si cancellano']},{t:'Dal sì alla soluzione',c:GRN,v:['togli un arco, rifai il test','restano solo gli archi che servono']}]};
EX['8a']=()=>({q:'Nel grafo delle slide dai i valori \\(x_{1a}=2,\\ x_{1b}=3,\\ x_{2b}=1,\\ x_{2c}=4,\\ x_{3a}=5,\\ x_{3c}=2\\). Quanto vale il determinante? E il suo resto modulo 7?',f:[{l:'determinante',a:64,t:0},{l:'modulo 7',a:1,t:0}],h:'Sopravvivono due pezzi, tutti e due con il più: \\(x_{1a}x_{2b}x_{3c}\\) e \\(x_{1b}x_{2c}x_{3a}\\).',s:'\\(2 \\cdot 1 \\cdot 2 + 3 \\cdot 4 \\cdot 5 = 4 + 60 = 64\\), e \\(64 = 9 \\cdot 7 + 1\\). Diverso da zero: il matching esiste.'});
EX['8b']=()=>({q:'Un grafo ha 200 vertici e lavori modulo un primo vicino a 20.000. Quanto vale, al massimo, la probabilità in percentuale di mancare un matching con un solo test? E, in percentuale, con due test indipendenti?',f:[{l:'un test, %',a:1,t:.001},{l:'due test, %',a:.01,t:.0001}],h:'\\(\\nn/\\pq\\). Con due test bisogna sbagliare tutte e due le volte.',s:'\\(200/20.000 = 1\\%\\). Due volte di fila: \\(0{,}01^2 = 0{,}0001\\), cioè lo 0,01%.'});
QZ['8a']=()=>[{q:'Il polinomio \\(x_1 x_2 + x_3^2 x_4\\) ha 4 variabili. Lo provi in un punto con coordinate prese a caso fra 300 valori. La probabilità che dia zero è al massimo:',o:['4/300','2/300','3/300','1/300'],a:2,e:'Il grado totale è 3, dal termine \\(x_3^2 x_4\\). Il numero di variabili non conta.',h:'Somma gli esponenti dentro ciascun termine e prendi il massimo.'}];
QZ['8b']=()=>[{q:'Il test di Lovász dà determinante 0. Che cosa concludi?',o:['Il matching non esiste, con certezza','Il matching esiste','Il matching probabilmente non esiste: ripeti con altri valori per esserne più sicuro','Hai sbagliato primo'],a:2,e:'Zero può venire anche per sfortuna, al massimo \\(\\nn/\\pq\\) delle volte. Diverso da zero, invece, è una prova.',h:'Un polinomio non nullo può valere zero in qualche punto?'}];
QZ['8']=()=>[
{q:'In tre persone e tre lavori, nessuno sa fare il lavoro \\(c\\). Che cosa succede alla tabella?',o:['La colonna \\(c\\) è tutta zero e il determinante è il polinomio nullo','Il determinante vale zero solo in alcuni punti','La tabella non è più quadrata','Il determinante diventa negativo'],a:0,e:'Ogni pezzo deve prendere una casella dalla colonna \\(c\\), e lì c\'è solo zero: è zero ovunque, non solo in qualche punto.',h:'Ogni pezzo sceglie una casella per colonna.'},
{q:'Perché nel caso a due squadre i pezzi non si cancellano mai fra loro?',o:['Perché hanno tutti il segno più','Perché sono tutti positivi','Perché il primo è grande','Perché matching diversi usano archi diversi, quindi variabili diverse'],a:3,e:'I segni ci sono, più e meno. Ma \\(x_{1a}x_{2b}x_{3c}\\) e \\(x_{1b}x_{2c}x_{3a}\\) sono prodotti diversi: non si possono sommare a zero.',h:'Due pezzi si cancellano solo se sono lo stesso prodotto.'},
{q:'Inverti il verso di un ciclo da 5 nella matrice di Tutte. Il pezzo:',o:['resta uguale','cambia segno','diventa zero','raddoppia'],a:1,e:'Cinque frecce, cinque cambi di segno: \\((-1)^5 = -1\\). Con un ciclo da 4 sarebbe rimasto uguale.',h:'Quante frecce si invertono?'},
{q:'Il grafo ha 20 archi e un perfect matching da 5. Quanti determinanti servono, togliendo un arco alla volta, per trovarlo?',o:['Circa 20, uno per arco','5, uno per coppia','\\(20 \\cdot 5\\)','\\(2^{20}\\)'],a:0,e:'Ogni arco si prova una volta: o se ne va, o resta per sempre. Più il primo test per sapere se vale la pena.',h:'Quante volte si esamina ciascun arco?'},
{q:'Perché i conti si fanno modulo un primo e non modulo 12?',o:['Perché 12 è troppo piccolo','Perché modulo 12 un prodotto può fare zero senza che nessun fattore lo sia','Perché i primi sono più casuali','Perché 12 è pari'],a:1,e:'\\(3 \\cdot 4\\) ha resto 0 modulo 12. Così \\(3x\\), di grado 1, ha tre radici, e la garanzia salta. Anche un numero composto enorme avrebbe lo stesso difetto.',h:'Quanto fa 3 per 4, modulo 12?'}];
})();

/* Lezione 9: Karatsuba, Strassen, potenze di matrici, Seidel */
(function(){
STELLE[9]=['tre','cinquevolte','sette','seicammini','zerotriangoli','stessaesse','sfida|alg|misterioso'];
const per=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0))),mat=(n,E)=>{const A=Array.from({length:n},()=>Array(n).fill(0));E.forEach(([a,b])=>{A[a][b]=A[b][a]=1});return A};
INIT[9]=function(){
  /* tre moltiplicazioni */
  (function(){
    const h=$('#a9tre'),V=[['12 · 56',672,[0]],['12 · 78',936,[1]],['34 · 56',1904,[2]],['34 · 78',2652,[3]],['(12 + 34) · (56 + 78)',6164,[0,1,2,3]]];let X=new Set([0,1,2]);const svg=tela(540,262,'I quattro prodotti fra metà','35rem'),o=out(),B=V.map((v,i)=>{const b=btn(v[0],true);b.onclick=()=>{X.has(i)?X.delete(i):X.add(i);draw(1)};return b});h.append(svg,group('Moltiplicazioni da fare',B),o);const m=missione(h,'tre','Ottieni le tre parti del risultato con sole tre moltiplicazioni.');
    function draw(u){B.forEach((b,i)=>press(b,X.has(i)));const P=X.has(0),S=X.has(3),D=X.has(4),inc=X.has(1)&&X.has(2)||D&&P&&S,ok=[P,X.has(1),X.has(2),S];let s=tx(150,24,'56',{s:18,f:PUR,w:700})+tx(290,24,'78',{s:18,f:PUR,w:700})+tx(40,86,'12',{s:18,f:BLUE,w:700})+tx(40,186,'34',{s:18,f:BLUE,w:700});if(D)s+=rect(68,30,304,212,'#1c1c06',YEL,' rx="12" stroke-width="3"');
      [[80,40],[220,40],[80,140],[220,140]].forEach(([x,y],i)=>{const mez=i===1||i===2,c=ok[i]?GRN:mez&&inc?YEL:'#55626a';s+=rect(x,y,140,92,ok[i]?'#24401b':mez&&inc?'#3a3a10':'#10181c',c,' rx="8" stroke-width="2"')+tx(x+70,y+38,V[i][0],{s:15,f:'#c3ccd1'})+tx(x+70,y+68,ok[i]?fk(V[i][1]):mez&&inc?'nella somma':'?',{s:ok[i]?20:14.5,f:ok[i]?'#fff':mez&&inc?YEL:'#66737a',w:700})});
      const r=(y,t,v,c)=>tx(456,y,t,{s:13.5,f:GRAY})+tx(456,y+24,v,{s:20,f:c,w:700});s+=r(56,'a sinistra',P?'672':'?',P?GRN:GRAY)+r(122,'in mezzo',inc?'2.840':'?',inc?YEL:GRAY)+r(188,'a destra',S?'2.652':'?',S?GRN:GRAY);svg.innerHTML=s;const tut=P&&S&&inc,n=X.size;
      o.innerHTML='Moltiplicazioni: '+num(n)+'. '+(!tut?'Mancano: '+[P?'':'12 · 56',inc?'':'la parte in mezzo',S?'':'34 · 78'].filter(Boolean).join(', ')+'.':(D&&!(X.has(1)&&X.has(2))?'In mezzo: 6.164 − 672 − 2.652 = 2.840. ':'In mezzo: 936 + 1.904 = 2.840. ')+(n===3?bene('Risultato 7.006.652')+', con una moltiplicazione in meno.':'Risultato 7.006.652. Si può fare con meno.'));if(u)m(tut&&n===3)}
    draw();
  })();
  /* il frattale di Karatsuba */
  (function(){
    const h=$('#a9frattale');let k=3;const svg=tela(560,300,'Prodotti fra cifre con il metodo della scuola e con Karatsuba','36rem'),o=out();h.append(svg,cur('cifre n',0,8,1,k,v=>{k=v;draw(1)},v=>String(2**v)),o);const m=missione(h,'cinquevolte','Trova il numero più piccolo di cifre per cui Karatsuba fa almeno 5 volte meno prodotti.');
    function draw(u){const N=2**k,w=256/N,g=N>64?0:w*.1;let d='';for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(((~i)&j&(N-1))===0)d+='M'+(290+j*w).toFixed(2)+' '+(30+i*w).toFixed(2)+'h'+(w-g).toFixed(2)+'v'+(w-g).toFixed(2)+'h-'+(w-g).toFixed(2)+'z';let q='';if(N<=64)for(let i=0;i<N;i++)for(let j=0;j<N;j++)q+='M'+(14+j*w).toFixed(2)+' '+(30+i*w).toFixed(2)+'h'+(w-g).toFixed(2)+'v'+(w-g).toFixed(2)+'h-'+(w-g).toFixed(2)+'z';else q='M14 30h256v256h-256z';
      svg.innerHTML=tx(142,18,'scuola',{s:14.5,f:'#ccc'})+tx(418,18,'Karatsuba',{s:14.5,f:'#ccc'})+'<path d="'+q+'" fill="#76828a"/><path d="'+d+'" fill="'+YEL+'"/>'+rect(290,30,256,256,'none','#3d484e');const r=(4/3)**k;o.innerHTML='Scuola: '+num(fk(4**k))+'. Karatsuba: '+num(fk(3**k))+'. Rapporto: '+num(fe(r,1))+'.'+(k===6?' '+bene('Da qui in poi almeno cinque volte meno.'):'');if(u)m(k===6)}
    draw();
  })();
  /* i sette prodotti di Strassen */
  (function(){
    const h=$('#a9sette'),L=['11','12','21','22'],M=[[[1,0,0,1],[1,0,0,1],'(A₁₁+A₂₂)(B₁₁+B₂₂)'],[[0,0,1,1],[1,0,0,0],'(A₂₁+A₂₂) B₁₁'],[[1,0,0,0],[0,1,0,-1],'A₁₁ (B₁₂−B₂₂)'],[[0,0,0,1],[-1,0,1,0],'A₂₂ (B₂₁−B₁₁)'],[[1,1,0,0],[0,0,0,1],'(A₁₁+A₁₂) B₂₂'],[[-1,0,1,0],[1,1,0,0],'(A₂₁−A₁₁)(B₁₁+B₁₂)'],[[0,1,0,-1],[0,0,1,1],'(A₁₂−A₂₂)(B₂₁+B₂₂)']],TG=[['C₁₁',[[0,0],[1,2]]],['C₁₂',[[0,1],[1,3]]],['C₂₁',[[2,0],[3,2]]],['C₂₂',[[2,1],[3,3]]]];let t=0,c=[1,0,0,0,0,0,0];const svg=tela(560,320,'Griglia dei sedici prodotti e i sette di Strassen','36rem'),o=out(),z=btn('Azzera');z.onclick=()=>{c=Array(7).fill(0);draw()};h.append(scelta('Blocco da ottenere',TG.map((q,i)=>[i,q[0]]),0,v=>{t=v;draw(1)}),svg,riga(z),o);const m=missione(h,'sette','Ricostruisci il blocco C₁₁ sommando e sottraendo i prodotti di Strassen.');
    toccabile(svg,k=>{const i=+k.slice(1);c[i]=c[i]===0?1:c[i]===1?-1:0;draw(1)});
    function draw(u){const N=L.map((_,i)=>L.map((_,j)=>M.reduce((s,q,k)=>s+c[k]*q[0][i]*q[1][j],0))),T=TG[t][1],isT=(i,j)=>T.some(q=>q[0]===i&&q[1]===j);let s='',ok=true;for(let i=0;i<4;i++){s+=tx(28,76+i*62,'A'+['₁₁','₁₂','₂₁','₂₂'][i],{s:16,f:BLUE,w:700})+tx(80+i*62,26,'B'+['₁₁','₁₂','₂₁','₂₂'][i],{s:16,f:PUR,w:700});for(let j=0;j<4;j++){const v=N[i][j],g=isT(i,j);if(v!==(g?1:0))ok=false;s+=rect(52+j*62,40+i*62,56,56,v===0?'#10181c':v>0?'#24401b':'#5a1f1a',g?YEL:'#333d42',' rx="7" stroke-width="'+(g?3.4:1.4)+'"')+(v?tx(80+j*62,76+i*62,(v>0?'+':'−')+Math.abs(v),{s:19,w:700}):'')}}
      M.forEach((q,k)=>{const y=34+k*37,v=c[k];s+='<g class="tocca" data-t="m'+k+'">'+rect(322,y,230,32,v===0?'#10181c':v>0?'#24401b':'#5a1f1a',v===0?'#3d484e':v>0?GRN:RED,' rx="8" stroke-width="2"')+tx(342,y+22,v===0?'':v>0?'+':'−',{s:20,w:700})+tx(356,y+21,'M'+pedice(k+1)+' = '+q[2],{s:14,a:'start',f:'#e6ebee'})+'</g>'});svg.innerHTML=s;const n=c.filter(Boolean).length,scr=c.map((v,k)=>v?(v>0?'+ ':'− ')+'M'+pedice(k+1):'').filter(Boolean).join(' ').replace(/^\+ /,'');
      o.innerHTML=(scr?TG[t][0]+' = '+scr+'? ':'Nessun prodotto scelto. ')+(ok?bene('Sì, è proprio lui.'):n?'Non ancora: guarda che cosa avanza fuori dal giallo e che cosa manca dentro.':'');if(u)m(t===0&&ok)}
    draw();
  })();
  /* la corsa di omega */
  (function(){
    const h=$('#a9omega'),D=[[1969,2.8074,'Strassen'],[1981,2.522,'Schönhage'],[1986,2.479,'Strassen'],[1990,2.3755,'Coppersmith e Winograd'],[2010,2.3737,'Stothers'],[2012,2.3729,'Vassilevska Williams'],[2014,2.3728639,'Le Gall'],[2020,2.3728596,'Alman e Vassilevska Williams'],[2022,2.371866,'Duan, Wu e Zhou'],[2024,2.371552,'Vassilevska Williams e altri'],[2024,2.371339,'Alman, Duan e altri'],[2026,2.371177,'Dupont e altri, con AlphaEvolve']];let k=0;const svg=tela(560,262,'Limiti su omega negli anni','36rem'),o=out();h.append(svg,cur('risultato',0,D.length-1,1,0,v=>{k=v;draw()},v=>D[v][0]),o);toccabile(svg,q=>{k=+q.slice(1);h.querySelector('input').value=k;h.querySelector('.sl .v').textContent=D[k][0];draw()});
    function draw(){const X=a=>56+(a-1965)/63*484,Y=v=>222-(v-2)*190;let s='';[2,2.25,2.5,2.75,3].forEach(v=>s+=line(56,Y(v),548,Y(v),v===2?'#3f6330':'#1f272c',v===2?2.4:1)+tx(48,Y(v)+5,fe(v),{s:13,f:v===2?GRN:GRAY,a:'end'}));let d='M'+X(1965)+' '+Y(3);D.forEach(([a,v],i)=>d+='L'+X(a).toFixed(1)+' '+Y(i?D[i-1][1]:3).toFixed(1)+'L'+X(a).toFixed(1)+' '+Y(v).toFixed(1));s+='<path d="'+d+'L'+X(2028)+' '+Y(2.371177)+'" fill="none" stroke="'+BLUE+'" stroke-width="2.4"/>'+D.map(([a,v],i)=>'<g class="tocca" data-t="w'+i+'">'+punto(X(a),Y(v),14,'transparent')+punto(X(a),Y(v),i===k?8:5,i===k?YEL:BLUE)+'</g>').join('')+[1970,1980,1990,2000,2010,2020].map(a=>tx(X(a),246,a,{s:13,f:GRAY})).join('')+lbl(540,Y(2)-8,'sotto 2 non si può','#83C167',{s:13.5,a:'end'});svg.innerHTML=s;const [a,v,n]=D[k];
      o.innerHTML=num(a)+', '+n+': ω al massimo '+num(String(v).replace('.',','))+'. '+(k?'Guadagno sul precedente: '+fe(D[k-1][1]-v,7)+'.':'Prima si pensava che 3 fosse il minimo.')}
    draw();
  })();
  /* passeggiate */
  (function(){
    const h=$('#a9passeggiate'),n=5,E=[[0,1],[0,2],[1,2],[1,3],[2,3],[3,4]],P=[[46,130],[126,52],[126,208],[206,130],[286,130]].map(([x,y])=>[x-10,y]),A=mat(n,E),PW=[null,A,per(A,A),per(per(A,A),A)];let k=2,c=[0,3],w=0;const svg=tela(560,262,'Grafo con cinque vertici e una potenza della matrice','36rem'),o=out(),nx=btn('Un\'altra passeggiata');h.append(scelta('Lunghezza della passeggiata',[[1,'1 passo'],[2,'2 passi'],[3,'3 passi']],2,v=>{k=v;w=0;draw(1)}),svg,riga(nx),o);const m=missione(h,'seicammini','Trova due vertici uniti da sei passeggiate lunghe 3.');
    const W=()=>{let L=[[c[0]]];for(let q=0;q<k;q++)L=L.flatMap(p=>A[p[p.length-1]].map((v,j)=>v?p.concat(j):null).filter(Boolean));return L.filter(p=>p[k]===c[1])};nx.onclick=()=>{w++;draw()};toccabile(svg,q=>{c=[+q[1],+q[2]];w=0;draw(1)});
    function draw(u){const L=W(),p=L.length?L[w%L.length]:null;let s=rete({P,E},{r:19,n:i=>i===c[0]||i===c[1]?{c:YEL,f:'#3a3a10',w:3.4}:null}),f='';if(p){const cnt={};for(let q=0;q<k;q++){const a=p[q],b=p[q+1],key=Math.min(a,b)+'_'+Math.max(a,b);cnt[key]=(cnt[key]||0)+1;f+=freccia(...P[a],...P[b],{c:[ORG,PINK,TEAL][q],w:4,r1:20,r2:21,k:.12+.13*(cnt[key]-1),t:q+1,tc:[ORG,PINK,TEAL][q],ts:14,td:9})}}s+=f;
      s+=tx(438,20,'A'+(k>1?apice(k):''),{s:17,f:BLUE,w:700});for(let i=0;i<n;i++){s+=tx(330,62+i*41,i+1,{s:13.5,f:GRAY})+tx(362+i*41,40,i+1,{s:13.5,f:GRAY});for(let j=0;j<n;j++){const on=i===c[0]&&j===c[1];s+='<g class="tocca" data-t="c'+i+j+'">'+rect(343+j*41,44+i*41,38,38,on?'#3a3a10':'#10181c',on?YEL:'#3d484e',' rx="5" stroke-width="'+(on?3:1.3)+'"')+tx(362+j*41,69+i*41,PW[k][i][j],{s:17,f:PW[k][i][j]?'#fff':'#55626a',w:600})+'</g>'}}svg.innerHTML=s;nx.disabled=L.length<2;
      o.innerHTML='Da '+(c[0]+1)+' a '+(c[1]+1)+' in '+k+(k===1?' passo: ':' passi: ')+num(L.length)+(L.length===1?' passeggiata':' passeggiate')+'.'+(p?' Questa è '+p.map(v=>v+1).join(' → ')+(L.length>1?' ('+(w%L.length+1)+' di '+L.length+')':'')+'.':'');if(u)m(k===3&&L.length===6)}
    draw();
  })();
  /* triangoli con la traccia */
  (function(){
    const h=$('#a9triangoli'),n=6,P=cerchio(6,170,150,112),T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)T.push([a,b]);let X=new Set([0,1,5,6,9,14].map(i=>i));const svg=tela(560,300,'Sei vertici con archi da mettere e togliere','36rem'),o=out();h.append(svg,o);const m=missione(h,'zerotriangoli','Metti almeno 8 archi senza formare nessun triangolo.');toccaG(svg,null,k=>{X.has(k)?X.delete(k):X.add(k);draw(1)});
    function draw(u){const E=T.filter((_,i)=>X.has(i)),A=mat(n,E),D=per(per(A,A),A),tr=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(A[a][b]&&A[b][c]&&A[a][c])tr.push([a,b,c]);let s=tr.map((t,i)=>'<path d="M'+t.map(v=>P[v].map(q=>q.toFixed(1)).join(' ')).join('L')+'Z" fill="'+TINTE[i%TINTE.length]+'" opacity=".22"/>').join('');s+=rete({P,E:T},{r:18,te:1,tw:18,e:i=>X.has(i)?{c:'#cfd8dc',w:3.2}:{c:'#2b3439',w:1.6,dash:'3 6'}});const q=D.map((r,i)=>r[i]),S=q.reduce((a,b)=>a+b,0);s+=tx(440,28,'diagonale di A³',{s:14.5,f:'#ccc'});q.forEach((v,i)=>{s+=tx(396,62+i*34,'vertice '+(i+1),{s:14,f:GRAY})+rect(446,42+i*34,54,29,v?'#3a3a10':'#10181c',v?YEL:'#3d484e',' rx="6"')+tx(473,63+i*34,v,{s:17,f:v?YEL:'#66737a',w:700})});s+=tx(440,276,'somma '+S+',  '+S+' / 6 = '+S/6,{s:16,f:'#fff',w:600});svg.innerHTML=s;
      o.innerHTML='Archi: '+num(E.length)+'. Triangoli: '+num(tr.length)+'.'+(tr.length===0&&E.length>=8?' '+bene('Nessun triangolo')+': i vertici si dividono in due squadre.':'');if(u)m(tr.length===0&&E.length>=8)}
    draw();
  })();
  /* Seidel */
  (function(){
    const h=$('#a9seidel'),n=6,E=[[0,1],[0,2],[1,2],[2,3],[3,4],[4,5]],V=viciniDi(n,E),D=ampiezza(V,0),D1=D.map(d=>Math.ceil(d/2)),P=[[50,46],[50,164],[140,105],[250,105],[360,105],[470,105]],E2=[];for(let a=0;a<n;a++){const d=ampiezza(V,a);for(let b=a+1;b<n;b++)if(d[b]===2)E2.push([a,b])}let j=3,g2=true;const vis=new Map(),svg=tela(540,230,'Grafo con sei vertici e i nuovi archi a passi doppi','35rem'),o=out();h.append(scelta('Mostra',[[0,'il grafo'],[1,'con i passi doppi']],1,v=>{g2=!!v;draw()}),svg,o);const m=missione(h,'stessaesse','Trova due vertici con la stessa somma S ma con il verdetto opposto, uno pari e uno dispari.');toccaG(svg,v=>{if(v){j=v;draw(1)}});
    function draw(u){const N=V[j];let s=rete({P,E:g2?E.concat(E2.map(e=>[e[0],e[1],0,Math.abs(P[e[0]][1]-105)>5?0:.3])):E},{r:20,tn:1,e:i=>i>=E.length?{c:TEAL,w:2.2,dash:'6 5'}:N.includes(E[i][0])&&E[i][1]===j||N.includes(E[i][1])&&E[i][0]===j?{c:YEL,w:4}:null,n:i=>i===j?{c:YEL,f:'#3a3a10',w:3.4}:N.includes(i)?{c:ORG,w:3}:i===0?{c:GRN,f:'#24401b',w:3}:null});P.forEach(([x,y],i)=>s+=lbl(x,i===0?y-26:i===2?y+60:y+38,"D' "+D1[i],TEAL,{s:14.5,w:700}));svg.innerHTML=s;
      const S=N.reduce((a,w)=>a+D1[w],0),q=N.length*D1[j],pari=S>=q,d=2*D1[j]-(pari?0:1);vis.set(j,[S,pari]);o.innerHTML='Vertice '+(j+1)+": D' = "+D1[j]+', quindi la distanza vera è '+(2*D1[j]-1)+' o '+2*D1[j]+'. '+(N.length>1?'Vicini ':'Vicino ')+N.map(w=>w+1).join(', ')+': S = '+(N.length>1?N.map(w=>D1[w]).join(' + ')+' = ':'')+num(S)+'. Soglia '+N.length+' · '+D1[j]+' = '+num(q)+'.<br>'+(pari?S+' ≥ '+q+': '+bene('pari')+', distanza ':S+' &lt; '+q+': '+male('dispari')+', distanza ')+num(d)+'.';if(u)m([...vis.values()].some(a=>[...vis.values()].some(b=>a[0]===b[0]&&a[1]!==b[1])))}
    draw();
  })();
};
/* sfida: ricostruire il grafo dal quadrato della matrice */
LAB[9]=function(){
  const h=$('#lab9'),win=sfida(h,'misterioso','un grafo con la stessa A²'),n=5,P=cerchio(5,140,146,104),T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)T.push([a,b]);const svg=tela(560,290,'Cinque vertici e la matrice da riprodurre','36rem'),o=out(),z=btn('Togli tutto'),nx=btn('Nuovo grafo');let Q,X;h.append(svg,riga(z,nx),o);
  const quad=S=>{const A=mat(n,S);return per(A,A)},nuova=()=>{for(;;){const S=T.filter(()=>Math.random()<.55);if(S.length<5||S.length>7||comp(n,S).k!==1)continue;Q=quad(S);svg.dataset.s=JSON.stringify(S.map(e=>T.indexOf(e)));break}X=new Set();draw()};z.onclick=()=>{X=new Set();draw()};nx.onclick=nuova;toccaG(svg,null,k=>{X.has(k)?X.delete(k):X.add(k);if(ok())win();draw()});
  const ok=()=>{const M=quad(T.filter((_,i)=>X.has(i)));return M.every((r,i)=>r.every((v,j)=>v===Q[i][j]))};
  function draw(){const M=quad(T.filter((_,i)=>X.has(i)));let s=rete({P,E:T},{r:19,te:1,tw:20,e:i=>X.has(i)?{c:'#fff',w:3.6}:{c:'#2b3439',w:1.6,dash:'3 6'}}),g=0;s+=tx(424,20,'A² da ottenere',{s:14.5,f:'#ccc'});for(let i=0;i<n;i++){s+=tx(306,72+i*45,i+1,{s:14,f:GRAY})+tx(338+i*45,42,i+1,{s:14,f:GRAY});for(let j=0;j<n;j++){const e=M[i][j]===Q[i][j];g+=e;s+=rect(317+j*45,48+i*45,42,42,e?'#24401b':'#10181c',e?GRN:i===j?'#8a7a2a':'#3d484e',' rx="6"')+tx(338+j*45,75+i*45,Q[i][j],{s:18,f:'#fff',w:700})}}svg.innerHTML=s;o.innerHTML='Caselle giuste: '+num(g+' su 25')+'.'+(g===25?' '+bene('Grafo ricostruito.'):'')}
  nuova();
};
MAPPA[9]={c:'Un pezzo in meno',r:[{t:'Karatsuba',c:YEL,v:['D − P − S dà la parte in mezzo','n elevato a 1,585']},{t:'La regola',c:ORG,v:['a pezzi grandi la metà: n^log₂ a','conta il numero di rami']},{t:'Strassen',c:PUR,v:['sette prodotti di blocchi, non otto','n elevato a 2,807; il minimo è ω']},{t:'Potenze',c:BLUE,v:['Aᵏ conta le passeggiate lunghe k','triangoli: traccia di A³ diviso 6']},{t:'Seidel',c:TEAL,v:['passi doppi, distanze dimezzate','la parità la dicono i vicini']}]};
EX['9a']=()=>({q:'Calcola \\(23 \\cdot 41\\) con Karatsuba, cifra per cifra. Quanto valgono \\(P = 2 \\cdot 4\\), \\(S = 3 \\cdot 1\\), \\(D = (2+3)(4+1)\\) e la parte in mezzo?',f:[{l:'P',a:8,t:0},{l:'S',a:3,t:0},{l:'D',a:25,t:0},{l:'in mezzo',a:14,t:0}],h:'La parte in mezzo è \\(D - P - S\\).',s:'\\(25 - 8 - 3 = 14\\). Risultato: \\(8 \\cdot 100 + 14 \\cdot 10 + 3 = 943\\).'});
EX['9b']=()=>({q:'Un algoritmo divide un problema in 5 pezzi grandi la metà, più un lavoro \\(O(\\nn)\\). Qual è l\'esponente del suo tempo? E quanti pezzetti da una cifra nascono da \\(\\nn = 16\\)?',f:[{l:'esponente',a:2.32,t:.006},{l:'pezzetti',a:625,t:0}],h:'\\(\\log_2 5\\). Da 16 a 1 si dimezza quattro volte.',s:'\\(\\log_2 5 = 2{,}32\\). Quattro livelli: \\(5^4 = 625\\), contro i 256 della scuola. Cinque pezzi sono troppi: peggio del metodo semplice.'});
QZ['9a']=()=>[{q:'Dividi due numeri in metà e fai le quattro moltiplicazioni, richiamando lo stesso metodo su ciascuna. Quanto costa?',o:['\\(\\nn^{1{,}585}\\)','\\(\\nn \\log \\nn\\)','\\(\\nn^2\\), come a scuola','\\(\\nn^4\\)'],a:2,e:'\\(\\log_2 4 = 2\\). Dividere riorganizza il lavoro, non lo riduce: serve togliere un ramo.',h:'Quanti rami, a ogni livello? E quanto fa \\(\\log_2\\) di quel numero?'}];
QZ['9b']=()=>[{q:'In un grafo la diagonale di \\(\\mA^3\\) è 2, 2, 2, 0, 0. Quanti triangoli ci sono?',o:['6','1','3','2'],a:1,e:'\\((2+2+2)/6 = 1\\). Il triangolo sta sui primi tre vertici, e ciascuno lo conta nei due versi.',h:'Somma e dividi per sei.'}];
QZ['9']=()=>[
{q:'Mock d\'esame, in sostanza: per moltiplicare due numeri da \\(\\nn\\) cifre, quale affermazione è vera?',o:['Il metodo della scuola è il migliore possibile','Karatsuba usa meno di \\(\\nn^2\\) operazioni, per \\(\\nn\\) grande','Karatsuba dà un risultato approssimato','Karatsuba usa tre volte meno memoria'],a:1,e:'\\(\\nn^{1{,}585}\\) cresce più lentamente di \\(\\nn^2\\), e il risultato è esatto: la moltiplicazione mancante si ricava per sottrazione.',h:'C\'è qualcosa di approssimato in \\(D - P - S\\)?'},
{q:'Le 18 addizioni di Strassen sono molte più delle 4 del metodo a blocchi. Perché non contano?',o:['Perché i computer sommano gratis','Perché si possono saltare','Perché si fanno una volta sola','Perché sommare blocchi costa \\(\\nn^2\\), meno delle moltiplicazioni'],a:3,e:'Il costo delle somme sta nel termine \\(O(\\nn^2)\\): l\'esponente viene dai rami, che sono 7.',h:'Quanto costa sommare due matrici, e quanto moltiplicarle?'},
{q:'\\((\\mA^2)_{33} = 4\\). Che cosa significa?',o:['Il vertice 3 ha 4 vicini','Ci sono 4 triangoli che passano da 3','Il vertice 3 è a distanza 4 da sé stesso','Ci sono 4 archi in tutto'],a:0,e:'Le passeggiate da due passi da 3 a 3 vanno da un vicino e tornano: ce n\'è una per vicino.',h:'Parti da 3, fai due passi e torna a 3. In quanti modi?'},
{q:'Nella corsa di Seidel la distanza dimezzata di \\(j\\) è 3 e \\(j\\) ha due vicini, con distanze dimezzate 2 e 3. La distanza vera è:',o:['6','4','5','3'],a:2,e:'\\(S = 5\\) e la soglia è \\(2 \\cdot 3 = 6\\): minore, quindi dispari, \\(2 \\cdot 3 - 1 = 5\\).',h:'Confronta la somma dei vicini con il grado per \\(D\'\\).'},
{q:'Un grafo ha diametro 20. Dopo quanti raddoppi dei passi tutte le distanze sono al massimo 2?',o:['20','4','10','2'],a:1,e:'20, 10, 5, 3, 2: quattro volte. È per questo che i livelli sono solo \\(\\log \\nn\\).',h:'Dimezza e arrotonda per eccesso, contando le volte.'}];
})();

/* Lezione 10: spanning tree, greedy, commesso viaggiatore */
(function(){
STELLE[10]=['cavi','unione','cassiere','scambio','rappresentante','taglio','accoppia','sfida|alg|kruskal'];
/* le undici città delle slide: coordinate del pdf, lunghezze nella loro scala */
const CP=[[87.7,83.2],[95.6,150.2],[178.5,169],[187.7,69.3],[197.6,126.4],[226.5,66.1],[262,125.8],[292.8,55.6],[316,122.3],[361.7,46.4],[365.9,159.1]],C=CP.map(([x,y])=>[(x-87.7)*1.76+34,(y-46.4)*1.76+30]),dd=(a,b)=>Math.hypot(CP[a][0]-CP[b][0],CP[a][1]-CP[b][1])/31.755,TR=[[5,3],[4,2],[8,6],[4,3],[10,8],[6,4],[7,5],[1,0],[9,7],[2,1]],OT=[0,1,2,4,6,8,10,9,7,5,3],giro=t=>t.reduce((s,v,i)=>s+dd(v,t[(i+1)%t.length]),0),tot=E=>E.reduce((s,e)=>s+dd(e[0],e[1]),0),OPT=giro(OT),MST=tot(TR);
/* il grafo con sette vertici: archi in ordine di peso, da 1 a 11 */
const GN=['A','B','C','D','E','F','G'],GP=[[37.8,71.9],[73,54.4],[111.7,59.6],[148.6,54.4],[53.7,101.8],[92.3,93],[136.3,98.3]].map(([x,y])=>[(x-37.8)*2.75+30,(y-54.4)*4+36]),GE=[[2,5],[0,4],[1,5],[0,1],[1,4],[1,2],[2,3],[2,6],[3,6],[4,5],[5,6]].map((e,i)=>[e[0],e[1],i+1]),nome=e=>GN[e[0]]+GN[e[1]];
/* strada fra a e b dentro un insieme di archi: indici degli archi, o null */
const strada=(E,S,a,b)=>{const p={[a]:null},Q=[a];for(let i=0;i<Q.length;i++)S.forEach(k=>{const [x,y]=E[k],w=x===Q[i]?y:y===Q[i]?x:-1;if(w>=0&&!(w in p)){p[w]=[Q[i],k];Q.push(w)}});if(!(b in p))return null;const r=[];for(let v=b;p[v];v=p[v][0])r.push(p[v][1]);return r};
INIT[10]=function(){
  /* undici città, cavi a mano */
  (function(){
    const h=$('#a10citta');let E=[],s=null;const svg=tela(560,280,'Undici città da collegare con cavi','37rem'),o=out(),u=btn('Togli l\'ultimo'),z=btn('Togli tutto');u.onclick=()=>{E.pop();s=null;draw()};z.onclick=()=>{E=[];s=null;draw()};h.append(svg,riga(u,z),o);const m=missione(h,'cavi','Collega tutte le città con meno di 20 di cavo.');
    toccaG(svg,v=>{if(s===null)s=v;else if(s===v)s=null;else{const i=E.findIndex(e=>e.includes(s)&&e.includes(v));if(i>=0)E.splice(i,1);else E.push([s,v]);s=null}draw(1)});
    function draw(us){const q=comp(11,E),L=tot(E),sz=q.c.map(c=>q.c.filter(x=>x===c).length),cic=E.length-(11-q.k);svg.innerHTML=rete({P:C,E},{r:15,s:14,tn:1,e:()=>({c:'#dfe7ea',w:3.4}),n:i=>i===s?{c:YEL,f:'#3a3a10',w:3.4}:sz[i]>1?{f:sfondo(q.c[i]),c:TINTE[q.c[i]%12],w:2.6}:null});
      o.innerHTML='Cavo: '+num(fe(L,2))+'. '+(q.k===1?(cic?'Tutte collegate, ma '+(cic===1?'c\'è un ciclo':'ci sono cicli')+': qualche cavo è di troppo.':L<19.32?bene('Tutte collegate, e meglio di così non si può.'):L<20?bene('Tutte collegate.')+' Il minimo è 19,31.':'Tutte collegate, senza cicli. Si può ancora risparmiare.'):'Pezzi separati: '+q.k+'.'+(cic?' E un ciclo che non serve.':'')+(s!==null?' Tocca la seconda città.':''));u.disabled=z.disabled=!E.length;if(us)m(q.k===1&&L<20)}
    draw();
  })();
  /* Kruskal, una scelta alla volta */
  (function(){
    const h=$('#a10kruskal');let i,X,S,err,msg;const svg=tela(560,250,'Grafo pesato con sette vertici e la lista ordinata degli archi','37rem'),o=out(),p=btn('Prendi'),q=btn('Salta'),r=btn('Ricomincia');const zero=()=>{i=0;X=[];S={};err=0;msg='Il primo arco è CF, peso 1.'};p.onclick=()=>gioca(true);q.onclick=()=>gioca(false);r.onclick=()=>{zero();draw()};h.append(svg,riga(p,q,r),o);const m=missione(h,'unione','Porta a termine Kruskal senza nemmeno un errore.');
    function gioca(prendi){const c=comp(7,X.map(k=>GE[k])).c,e=GE[i],st=c[e[0]]===c[e[1]];if(prendi===st){err++;msg=male('No.')+' '+(st?nome(e)+' unisce due vertici dello stesso colore: chiuderebbe un ciclo.':nome(e)+' unisce due pezzi diversi, ed è il più leggero rimasto: conviene.');return draw()}S[i]=prendi;if(prendi)X.push(i);msg=bene('Giusto.')+' '+(prendi?nome(e)+' unisce due pezzi.':nome(e)+' avrebbe chiuso un ciclo.');i++;if(X.length===6){msg='Sei archi, sette vertici collegati: peso '+num(25)+'. Gli altri archi non si guardano nemmeno. '+(err?'Errori: '+err+'.':bene('Nessun errore.'));draw();if(!err)m(true);return}draw()}
    function draw(){const fin=X.length===6,q2=comp(7,X.map(k=>GE[k])),sz=q2.c.map(c=>q2.c.filter(x=>x===c).length);let s=rete({P:GP,E:GE,N:GN},{r:19,s:16,ts:15.5,e:k=>({t:k+1,...(S[k]?{c:'#fff',w:5,tc:YEL,top:1}:k===i&&!fin?{c:YEL,w:4,dash:'8 6',tc:YEL,top:1}:S[k]===false?{c:'#5a2b26',w:2,tc:'#a56a63'}:{c:'#465056',w:2,tc:'#a8a860'})}),n:v=>sz[v]>1?{f:sfondo(q2.c[v]),c:TINTE[q2.c[v]%12],w:3}:null});
      GE.forEach((e,k)=>{const x=k<6?410:490,y=34+(k%6)*36,on=k===i&&!fin;s+=(on?rect(x-32,y-21,72,30,'#3a3a10',YEL,' rx="7"'):'')+tx(x-12,y,nome(e),{s:15,f:S[k]===false?'#8a6661':'#fff',w:S[k]?700:400})+tx(x+12,y,k+1,{s:15,f:YEL})+(S[k]===undefined?'':tx(x+30,y,S[k]?'✓':'×',{s:17,f:S[k]?GRN:RED,w:700}))});svg.innerHTML=s;p.disabled=q.disabled=fin;o.innerHTML=msg+(fin?'':' Peso finora '+num(X.reduce((a,k)=>a+k+1,0))+'.')}
    zero();draw();
  })();
  /* il cassiere */
  (function(){
    const h=$('#a10cassiere'),M=[3,4,5,10,20,25,50];let X=new Set([5,10,25]),a=40;const svg=tela(560,300,'Resti da 1 a 100 e i due modi di pagare','37rem'),o=out(),B=M.map(c=>{const b=btn(String(c),true);b.onclick=()=>{X.has(c)?X.delete(c):X.add(c);draw(1)};return b});h.append(group('Monete in circolazione, oltre a quella da 1',B),svg,o);const m=missione(h,'cassiere','Trova monete e un resto con cui il cassiere sbaglia.');toccabile(svg,k=>{a=+k.slice(1);draw(1)});
    const ing=(C,v)=>{const r=[];C.forEach(c=>{while(v>=c){r.push(c);v-=c}});return r};
    function draw(u){B.forEach((b,i)=>press(b,X.has(M[i])));const K=[1,...X].sort((p,q)=>q-p),D=[0],F=[0];for(let i=1;i<=100;i++){D[i]=1e9;K.forEach(c=>{if(c<=i&&D[i-c]+1<D[i]){D[i]=D[i-c]+1;F[i]=c}})}const best=v=>{const r=[];while(v>0){r.push(F[v]);v-=F[v]}return r.sort((p,q)=>q-p)};let s='',bad=0;for(let i=1;i<=100;i++){const x=12+((i-1)%10)*28,y=12+Math.floor((i-1)/10)*28,no=ing(K,i).length>D[i];bad+=no;s+='<g class="tocca" data-t="r'+i+'">'+rect(x,y,26,26,no?'#7a2018':'#16301a',i===a?YEL:no?RED:'#2f5a35',' rx="4" stroke-width="'+(i===a?3:1)+'"')+tx(x+13,y+18,i,{s:13,f:no?'#ffd0ca':'#9fbfa4'})+'</g>'}
      const g=ing(K,a),b=best(a),fila=(R,y,t,c)=>{const n=R.length,q=Math.min(38,232/Math.max(n,1)),f=n>12;return tx(312,y-32,t+': '+n,{s:15,a:'start',f:c,w:700})+R.slice(0,12).map((v,i)=>{const rr=q<30?q*.46:15;return punto((328+i*(f?20:q)).toFixed(1),y,rr.toFixed(1),'#3a3414','stroke="#d9b64a" stroke-width="1.6"')+(rr>=9?tx((328+i*(f?20:q)).toFixed(1),y+5,v,{s:rr<13?13:14,f:'#ffe9a8',w:600}):'')}).join('')+(f?tx(328+12*20,y+5,'…',{s:15,f:'#aaa',a:'start'}):'')};const ko=g.length>b.length;s+=tx(312,34,'resto di '+a,{s:18,a:'start',w:700})+fila(g,112,'il cassiere ingordo',ko?RED:GRN)+fila(b,206,'il minimo possibile',GRN);svg.innerHTML=s;
      o.innerHTML='Resti sbagliati: '+num(bad+' su 100')+'. '+(ko?'Per '+a+' il cassiere usa '+g.length+' monete, ma ne bastano '+b.length+'.':bad?'Tocca una casella rossa.':'Con queste monete il cassiere non sbaglia mai fino a 100.');if(u)m(ko)}
    draw();
  })();
  /* lo scambio */
  (function(){
    const h=$('#a10scambio');let T,add=null,cy=[],msg,n;const svg=tela(560,250,'Spanning tree da migliorare con uno scambio alla volta','37rem'),o=out(),z=btn('Ricomincia'),zero=()=>{T=new Set([10,9,8,7,5,3]);add=null;cy=[];n=0;msg='Tocca un arco tratteggiato.'};z.onclick=()=>{zero();draw()};h.append(svg,riga(z),o);const m=missione(h,'scambio','A forza di scambi, arriva al peso minimo: 25.');
    const peso=()=>[...T].reduce((a,k)=>a+k+1,0);toccaG(svg,null,k=>{if(add===null){if(T.has(k)){msg='Se togli '+nome(GE[k])+' adesso, l\'albero si spezza. Prima aggiungi un arco.';return draw()}cy=strada(GE,[...T],GE[k][0],GE[k][1]);add=k;T.add(k);msg='Aggiunto '+nome(GE[k])+': si chiude un ciclo di '+(cy.length+1)+' archi. Ora togline uno.'}else{if(k!==add&&!cy.includes(k)){msg=T.has(k)?nome(GE[k])+' non sta nel ciclo: toglierlo spezzerebbe l\'albero.':'C\'è già un ciclo aperto: prima togli uno dei suoi archi.';return draw()}T.delete(k);if(k===add)msg='Come prima.';else{n++;const d=add-k;msg='Tolto '+nome(GE[k])+': '+(d<0?bene('risparmi '+(-d)):male('perdi '+d))+'.'}add=null;cy=[];if(peso()===25)msg=bene('Peso minimo')+', in '+n+' scambi.'}draw(1)});
    function draw(u){let s=rete({P:GP,E:GE,N:GN},{r:19,s:16,ts:15.5,te:1,tw:24,e:k=>({t:k+1,...(add!==null&&(k===add||cy.includes(k))?{c:k===add?GRN:YEL,w:5.4,tc:YEL,top:1}:T.has(k)?{c:'#fff',w:4.4,tc:YEL,top:1}:{c:'#465056',w:2,dash:'4 6',tc:'#a8a860'})})});const p=peso(),y=v=>216-v*3.6;s+=tx(462,28,add===null?'peso':'peso, col ciclo',{s:14.5,f:'#ccc'})+rect(440,y(p),44,216-y(p),add===null?YEL:'#7d7d30',null,' rx="4"')+tx(462,y(p)-7>40?y(p)-7:y(p)+20,p,{s:18,w:700,f:y(p)-7>40?'#fff':'#000'})+line(424,y(25),500,y(25),GRN,2.4,' stroke-dasharray="6 4"')+tx(506,y(25)+5,'25',{s:14.5,f:GRN,a:'start',w:700});svg.innerHTML=s;o.innerHTML=msg;if(u)m(add===null&&p===25)}
    zero();draw();
  })();
  /* il giro a mano */
  (function(){
    const h=$('#a10giro');let t=[];const svg=tela(560,280,'Undici città da visitare','37rem'),o=out(),u=btn('Torna indietro'),z=btn('Ricomincia');u.onclick=()=>{t.pop();draw()};z.onclick=()=>{t=[];draw()};h.append(svg,riga(u,z),o);const m=missione(h,'rappresentante','Trova un giro non più lungo di 25,5.');toccaG(svg,v=>{if(t.length<11&&!t.includes(v))t.push(v);draw(1)});
    function draw(us){const fin=t.length===11,E=t.slice(1).map((v,i)=>[t[i],v]);if(fin)E.push([t[10],t[0]]);const L=tot(E);svg.innerHTML=rete({P:C,E},{r:15,s:14,tn:1,e:()=>({c:fin?PINK:'#dfe7ea',w:3.6}),n:i=>i===t[t.length-1]&&!fin?{c:YEL,f:'#3a3a10',w:3.4}:t.includes(i)?{c:PINK,f:'#3a1c35',w:2.6}:null});u.disabled=z.disabled=!t.length;o.innerHTML=!t.length?'Parti da una città qualsiasi.':fin?'Il tuo giro: '+num(fe(L,2))+'. '+(L<24.23?bene('È il migliore che esista.'):'Il migliore è 24,22: sei a '+num(fe(L/OPT,2))+' volte.'):'Strada fatta: '+num(fe(L,2))+'. Città visitate: '+t.length+' su 11.';if(us)m(fin&&L<=25.5)}
    draw();
  })();
  /* l'albero dentro il giro */
  (function(){
    const h=$('#a10dentro'),E=OT.map((v,i)=>[v,OT[(i+1)%11]]);let k=10;const svg=tela(560,398,'Il giro migliore con un arco tagliato','37rem'),o=out();h.append(svg,o);const m=missione(h,'taglio','Trova il taglio che lascia lo spanning tree più corto.');toccaG(svg,null,q=>{k=q;draw(1)});const mx=Math.max(...E.map(e=>dd(...e)));
    function draw(u){const L=OPT-dd(...E[k]);let s=rete({P:C,E},{r:15,s:14,te:1,tw:24,e:i=>i===k?{c:RED,w:2.6,dash:'3 7'}:{c:GRN,w:4}});[['MST',MST,BLUE],['giro tagliato',L,'#9fcf8a'],['OPT',OPT,GRN]].forEach(([t,v,c],i)=>{const y=290+i*35;s+=tx(116,y+18,t,{s:14.5,a:'end',f:'#ddd'})+rect(126,y,(v*14.6).toFixed(1),25,c,null,' rx="4" fill-opacity=".85"')+tx((134+v*14.6).toFixed(1),y+18,fe(v,2),{s:15,a:'start',w:700})});s+=line(126+MST*14.6,284,126+MST*14.6,388,'#fff',1.6,' stroke-dasharray="4 4"');svg.innerHTML=s;o.innerHTML='Tagliato l\'arco fra '+(E[k][0]+1)+' e '+(E[k][1]+1)+', lungo '+fe(dd(...E[k]),2)+': restano '+num(fe(L,2))+'. Sempre almeno 19,31.';if(u)m(Math.abs(dd(...E[k])-mx)<1e-9)}
    draw();
  })();
  /* la passeggiata intorno all'albero */
  (function(){
    const h=$('#a10cammino'),W=[5,7,9,11,9,7,5,4,6,8,10,8,6,4,5,3,2,1,2,3,5].map(v=>v-1),svg=tela(560,280,'Passeggiata intorno all\'albero e giro con le scorciatoie','37rem'),o=out();h.append(svg);
    passi(h,21,k=>{const fin=k===21,q=Math.min(k,20),vis=[W[0]],E=[];let da=W[0],Lw=0,sal='';for(let i=1;i<=q;i++){Lw+=dd(W[i-1],W[i]);const nu=!vis.includes(W[i])||i===20;if(nu){E.push([da,W[i],i]);if(i<20)vis.push(W[i]);da=W[i]}}const LT=tot(E),last=E[E.length-1];let s='';if(!fin){const cnt={};TR.forEach(([a,b])=>s+=freccia(...C[a],...C[b],{c:'#33525c',w:2,head:false,k:.09})+freccia(...C[b],...C[a],{c:'#33525c',w:2,head:false,k:.09}));for(let i=1;i<=q;i++)s+=freccia(...C[W[i-1]],...C[W[i]],{c:ORG,w:i===q?4:2.4,r1:15,r2:16,k:.09,op:i===q?1:.75})}else TR.forEach(([a,b])=>s+=freccia(...C[a],...C[b],{c:'#33525c',w:2.4,head:false}));
      E.forEach(e=>{const st=TR.some(t=>t.includes(e[0])&&t.includes(e[1]));if(fin||!st)s+=freccia(...C[e[0]],...C[e[1]],{c:PINK,w:fin?4:3.4,r1:15,r2:17,k:fin||st?0:0,dash:fin?undefined:'9 5'})});s+=rete({P:C,E:[]},{r:15,s:14,n:i=>i===W[q]&&!fin?{c:YEL,f:'#3a3a10',w:3.4}:vis.includes(i)?{c:PINK,f:'#3a1c35',w:2.6}:null});svg.innerHTML=s;
      const ripasso=q>0&&q<20&&!(last&&last[2]===q),salto=last&&last[2]===q&&!TR.some(t=>t.includes(last[0])&&t.includes(last[1]));o.innerHTML=fin?'Il giro finale: '+num(fe(LT,2))+'. '+fe(LT/OPT,2)+' volte il migliore, e la garanzia era 2.':k===0?'Si parte da 5. Ogni arco dell\'albero c\'è due volte.':'Passeggiata: '+fe(Lw,2)+'. Giro: '+num(fe(LT,2))+'. '+(q===20?'Si torna a casa, dritti da '+(last[0]+1)+' a 5.':ripasso?'La città '+(W[q]+1)+' è già vista: si salta.':salto?'Scorciatoia dritta da '+(last[0]+1)+' a '+(W[q]+1)+'.':'Città nuova: '+(W[q]+1)+'.')},{ms:1000});h.append(o);
  })();
  /* Christofides: accoppiare i dispari */
  (function(){
    const h=$('#a10dispari'),D=[0,4,9,10],GI={'0_4':[2,3,5,7,9,11,10,8,6,4,1],'0_9':[2,1,10,8,6,4,5,7,9,11,3],'0_10':[2,1,11,9,7,5,4,6,8,10,3]};let M=[],s=null,ved=0;const svg=tela(560,280,'Albero con quattro vertici di grado dispari','37rem'),o=out(),box=el('div');h.append(scelta('Mostra',[[0,'albero e coppie'],[1,'il giro che ne esce']],0,v=>{ved=v;draw()}),svg,o);const m=missione(h,'accoppia','Trova l\'accoppiamento più corto delle città dispari.');
    toccaG(svg,v=>{if(!D.includes(v))return;if(s===null){s=v;M=[]}else if(s===v)s=null;else{const r=D.filter(x=>x!==s&&x!==v);M=[[Math.min(s,v),Math.max(s,v)],r];s=null}draw(1)});
    function draw(u){const g=gradi(11,TR.concat(M)),LM=tot(M),k=M.length?GI['0_'+M.find(e=>e[0]===0)[1]].map(v=>v-1):null;let q;if(ved&&k){const E=k.map((v,i)=>[v,k[(i+1)%11]]);q=rete({P:C,E:TR.concat(E)},{r:15,s:14,e:i=>i<TR.length?false:{c:PINK,w:4,k:0},n:()=>({c:PINK,f:'#3a1c35'})})}else q=rete({P:C,E:TR.concat(M)},{r:15,s:14,tn:1,e:i=>i<TR.length?{c:BLUE,w:4,k:0}:{c:ORG,w:4,dash:'9 6',k:0},n:i=>i===s?{c:YEL,f:'#3a3a10',w:3.6}:g[i]%2?{c:ORG,f:'#4a2a10',w:3.4}:null});svg.innerHTML=q;
      const LG=k?giro(k):0;o.innerHTML=!M.length?(s===null?'Gradi dispari: 1, 5, 10 e 11. '+(ved?'Prima accoppiali.':'Tocca due città arancioni.'):'Con chi accoppi la città '+(s+1)+'?'):'Coppie: '+M.map(e=>(e[0]+1)+' con '+(e[1]+1)).join(', ')+', lunghezza '+num(fe(LM,2))+'. '+(ved?'Giro: '+num(fe(LG,2))+(LM<8?'. '+bene('Un caso fortunato: qui è proprio il migliore.'):', cioè '+fe(LG/OPT,2)+' volte il migliore.'):'Con l\'albero: '+fe(MST+LM,2)+'. '+(LM<8?bene('È la scelta più corta')+', e adesso tutti i gradi sono pari.':'Tutti i gradi sono pari, ma si può spendere meno.'));if(u)m(M.length>0&&LM<8)}
    draw();
  })();
};
const sfondo=k=>[BBG,PBG,GBG,OBG,LBG,TBG,YBG,RBG][k%8];
/* sfida: MST a mano */
LAB[10]=function(){
  const h=$('#lab10'),win=sfida(h,'kruskal','il minimum spanning tree'),N=['A','B','C','D','E','F','G','H'],svg=tela(560,290,'Grafo pesato con otto vertici','37rem'),o=out(),z=btn('Togli tutto'),nx=btn('Nuovi pesi');let P,E,X,best;h.append(svg,riga(z,nx),o);const J=()=>(Math.random()-.5)*2;
  const nuova=()=>{P=[];for(let r=0;r<2;r++)for(let c=0;c<4;c++)P.push([64+c*144+J()*16,64+r*160+J()*22]);const B=[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,5],[2,6],[3,7]];for(let c=0;c<3;c++)B.push(Math.random()<.5?[c,c+5]:[c+1,c+4]);const W=mescola([...Array(22).keys()].map(i=>i+1),Math.random).slice(0,B.length);E=B.map((e,i)=>[e[0],e[1],W[i]]);const O=[...E.keys()].sort((a,b)=>E[a][2]-E[b][2]),S=[];O.forEach(i=>{if(!strada(E,S,E[i][0],E[i][1]))S.push(i)});best=S.reduce((s,i)=>s+E[i][2],0);svg.dataset.s=JSON.stringify(S);X=new Set();draw()};
  z.onclick=()=>{X=new Set();draw()};nx.onclick=nuova;toccaG(svg,null,k=>{X.has(k)?X.delete(k):X.add(k);const S=[...X];if(S.length===7&&comp(8,S.map(i=>E[i])).k===1&&S.reduce((s,i)=>s+E[i][2],0)===best)win();draw()});
  function draw(){const S=[...X],q=comp(8,S.map(i=>E[i])),p=S.reduce((s,i)=>s+E[i][2],0),cic=S.length-(8-q.k),ok=q.k===1&&!cic;svg.innerHTML=rete({P,E,N},{r:18,s:15,te:1,tw:26,ts:16,e:i=>({t:E[i][2],...(X.has(i)?{c:'#fff',w:5,tc:YEL,top:1}:{c:'#465056',w:2.2,tc:'#c9c98a'})})});o.innerHTML='Peso: '+num(p)+'. '+(ok?(p===best?bene('È il minimum spanning tree.'):'È uno spanning tree, ma ne esiste uno più leggero.'):'Pezzi: '+q.k+'. Cicli di troppo: '+cic+'.')}
  nuova();
};
MAPPA[10]={c:'La scelta ovvia',r:[{t:'Kruskal',c:YEL,v:['il più leggero, se non chiude un ciclo','giusto sempre: lo dice uno scambio']},{t:'Le monete',c:RED,v:['1, 3, 4: per 6 l\'ingordo sbaglia','greedy va dimostrato, caso per caso']},{t:'Sotto OPT',c:GRN,v:['giro meno un arco = spanning tree','quindi MST < OPT']},{t:'Double tree',c:PINK,v:['raddoppia, cammina, salta','al massimo 2 · OPT']},{t:'Christofides',c:ORG,v:['accoppia solo i gradi dispari','al massimo 3/2 · OPT']}]};
EX['10a']=()=>({q:'Un grafo con vertici A, B, C, D, E ha archi AC 1, BC 2, DE 3, AB 4, BD 5, CD 8, CE 10. Quanto pesa il minimum spanning tree? E quanti archi salta Kruskal prima di finire?',f:[{l:'peso',a:11,t:0},{l:'archi saltati',a:1,t:0}],h:'Servono quattro archi. Quando arrivi ad AB, i due estremi sono già collegati?',s:'Prende AC, BC, DE; salta AB, che chiuderebbe A, B, C; prende BD. In tutto \\(1 + 2 + 3 + 5 = 11\\).'});
EX['10b']=()=>({q:'Dal mock d\'esame: undici città in fila su una retta, ciascuna a distanza 1 dalla successiva. Quanto misura l\'MST? E il giro più corto che le visita tutte e torna a casa?',f:[{l:'MST',a:10,t:0},{l:'giro',a:20,t:0}],h:'L\'albero è la fila stessa. Il giro deve arrivare in fondo e tornare.',s:'Dieci cavi lunghi 1. Il giro va e torna: 20. Qui il giro migliore è proprio due volte l\'albero, quindi \\(\\mathrm{MST} \\le \\mathrm{OPT}\\) può essere lontano dal vero di un fattore 2.'});
QZ['10a']=()=>[{q:'In un ciclo del grafo un arco pesa più di tutti gli altri archi del ciclo. Può stare in un minimum spanning tree?',o:['Sì, se collega due vertici lontani','Sì, sempre','Dipende da quanti archi ha il grafo','No, mai'],a:3,e:'Se ci fosse, lo toglieresti e i due pezzi si potrebbero ricucire con un altro arco del ciclo, più leggero. È lo stesso scambio, usato al contrario.',h:'Supponi che ci sia, e toglilo. Con che cosa puoi ricucire?'}];
QZ['10b']=()=>[{q:'Su un input enorme l\'MST misura 200 e il tuo algoritmo trova un giro lungo 260. Che cosa sai di sicuro?',o:['Il giro migliore misura 200','Il tuo giro è al massimo 1,3 volte il migliore','Il tuo giro è il doppio del migliore','Niente, perché OPT non si conosce'],a:1,e:'OPT sta fra 200 e 260, quindi \\(260/\\mathrm{OPT} \\le 260/200 = 1{,}3\\). Il limite sotto fa da metro.',h:'OPT non può scendere sotto l\'MST. Quanto può valere, al massimo, il rapporto?'}];
QZ['10']=()=>[
{q:'Quale passo del double tree non funziona più se la disuguaglianza triangolare non vale?',o:['Trovare l\'MST','Raddoppiare gli archi','Saltare le città già viste senza allungare la strada','Trovare il giro euleriano'],a:2,e:'L\'arco dritto potrebbe essere più lungo di tutta la deviazione. Gli altri tre passi non usano le distanze in quel modo.',h:'In quale passo si confronta «andare dritti» con «passare da un\'altra parte»?'},
{q:'Con monete da 1, 10 e 25 devi dare 30. Quante monete in più del necessario usa il cassiere ingordo?',o:['Tre','Nessuna','Una','Sei'],a:0,e:'L\'ingordo: 25 e cinque da 1, sei monete. Il minimo: tre da 10.',h:'Prima fai il conto dell\'ingordo, poi cerca un modo senza il 25.'},
{q:'A uno spanning tree su 20 vertici aggiungi un arco, e poi togli un arco dal ciclo che si è chiuso. Quanti archi hai?',o:['20','19','18','Dipende dall\'arco tolto'],a:1,e:'Resta uno spanning tree, quindi \\(20 - 1 = 19\\) archi, qualunque arco del ciclo tu abbia tolto.',h:'Quanti archi ha qualunque spanning tree su 20 vertici?'},
{q:'Perché le città di grado dispari, nell\'albero, si possono sempre accoppiare senza che ne avanzi una?',o:['Perché l\'albero ha un numero pari di città','Perché l\'albero è minimo','Perché sono sempre quattro','Perché la somma dei gradi è il doppio degli archi, quindi i dispari sono in numero pari'],a:3,e:'È il conto delle strette di mano della lezione 2. Vale per ogni grafo.',h:'Torna alla prima formula della lezione 2.'},
{q:'Che cosa paga Christofides al posto della seconda copia dell\'albero?',o:['Un matching lungo al massimo metà di OPT','Un secondo albero più corto','Il giro migliore','Niente: è gratis'],a:0,e:'La seconda copia può costare quasi OPT, il matching sulle città dispari al massimo OPT/2. Da qui 1 + 1/2.',h:'Quali vertici aveva davvero bisogno di aggiustare?'}];
})();

/* Lezione 11-12: streaming, elementi distinti, concentrazione */
(function(){
STELLE[11]=['memoria','spremi','sfortuna','banda','ricchi','sorpasso','trascinata','capienza','retta','sfida|alg|magazzino'];
const zeriDi=b=>{const m=/0*$/.exec(b)[0];return m.length},fila=(b,x,y,s)=>{const z=zeriDi(b),k=b.length-z;return '<text x="'+x+'" y="'+y+'" font-size="'+s+'" '+MONO+' letter-spacing="1.5" fill="#cfd8dc">'+b.slice(0,k)+'<tspan fill="'+YEL+'" font-weight="700">'+b.slice(k)+'</tspan></text>'},bitCaso=(n,r)=>Array.from({length:n},()=>r()<.5?'0':'1').join('');
/* superstiti di n elementi dopo una moneta ciascuno */
const meta=(n,r)=>{let s=0;for(let i=0;i<n;i++)if(r()<.5)s++;return s};
INIT[11]=function(){
  /* venti visitatori */
  (function(){
    const h=$('#a11flusso');let S,k=-1,id=null,g=10,ver='';const svg=tela(560,150,'Un dato alla volta','36rem'),o=out(),go=pieno('Fai scorrere'),v=btn('Verifica'),nx=btn('Altri visitatori');const nuovo=()=>{const d=8+Math.floor(Math.random()*6),V=mescola([...Array(90).keys()].map(i=>i+10),Math.random).slice(0,d);S=mescola(V.concat(Array.from({length:20-d},()=>V[Math.floor(Math.random()*d)])),Math.random);svg.dataset.d=d;k=-1;ver=''};
    const ferma=()=>{if(id!==null)clearInterval(id);id=null};go.onclick=()=>{ferma();k=0;ver='';draw();id=setInterval(()=>{k++;if(k>=20||!svg.isConnected)ferma();draw()},750)};nx.onclick=()=>{ferma();nuovo();draw()};
    h.append(svg,riga(go,nx),cur('diversi, secondo te',1,20,1,g,x=>{g=x}),riga(v),o);const m=missione(h,'memoria','Indovina il numero esatto dopo un solo passaggio.');v.onclick=()=>{const d=+svg.dataset.d;if(k<20){ver='Prima falli passare tutti.';return draw()}ver=g===d?bene('Esatto: '+d+'.')+' Ma quanti foglietti ti sei tenuto in testa?':male('Erano '+d+'.')+' Tu hai detto '+g+'. Prova con altri visitatori.';draw();if(g===d)m(true)};
    function draw(){let s='';for(let i=0;i<20;i++)s+=rect(22+i*26,118,20,8,i<k?BLUE:i===k?YEL:'#263036',null,' rx="4"');s+=k<0?tx(280,72,'premi per cominciare',{s:18,f:'#8b979e'}):k>=20?tx(280,72,'finito',{s:22,f:'#ccc'}):rect(222,20,116,74,'#15262e',BLUE,' rx="12" stroke-width="2.4"')+tx(280,71,S[k],{s:40,w:700});svg.innerHTML=s;o.innerHTML=ver||(k<0?'':k<20?'Dato '+(k+1)+' di 20.':'Quanti erano quelli diversi?')}
    nuovo();draw();
  })();
  /* la memoria contiene tutto */
  (function(){
    const h=$('#a11spremi'),A=[2,4,5,8];let R={},u=0;const svg=tela(560,216,'Una copia della memoria riceve un dato in più','36rem'),o=out(),z=btn('Ricomincia');z.onclick=()=>{R={};u=0;draw()};h.append(svg,riga(z),o);const m=missione(h,'spremi','Scopri per intero l\'insieme segreto.');toccabile(svg,k=>{u=+k.slice(1);R[u]=A.includes(u);draw(1)});
    function draw(us){let s=rect(20,24,150,76,'#15262e',BLUE,' rx="12" stroke-width="2.4"')+tx(95,54,'memoria',{s:15,f:'#ccc'})+tx(95,83,'conto = 4',{s:19,w:700});if(u){const c=R[u];s+=freccia(172,62,258,62,{c:'#8b979e',w:2.4,t:'copia',tc:'#ccc',ts:14})+rect(262,24,120,76,'#1c1c10',YEL,' rx="12" stroke-width="2.4"')+tx(322,54,'arriva '+u,{s:16,f:YEL,w:700})+tx(322,83,c?'conto = 4':'conto = 5',{s:18,w:700})+tx(394,54,c?'non cambia:':'sale di 1:',{s:15,a:'start',f:'#ccc'})+tx(394,80,c?u+' c\'era già':u+' non c\'era',{s:16,a:'start',f:c?GRN:RED,w:700})}else s+=tx(370,68,'tocca un numero qui sotto',{s:15.5,f:'#8b979e'});
      for(let i=1;i<=8;i++){const c=R[i],x=20+(i-1)*66;s+='<g class="tocca" data-t="y'+i+'">'+rect(x,136,56,56,c===undefined?'#10181c':c?'#24401b':'#3a1512',i===u?YEL:c===undefined?'#4a565c':c?GRN:RED,' rx="9" stroke-width="'+(i===u?3:2)+'"')+tx(x+28,171,i,{s:21,w:700})+'</g>'}svg.innerHTML=s;const n=Object.keys(R).length,tr=A.filter(a=>R[a]!==undefined);o.innerHTML=n===8||tr.length===4?bene('L\'insieme era {2, 4, 5, 8}.')+' Tutto stava nella memoria.':'Trovati finora: '+(tr.length?tr.join(', '):'nessuno')+'. Numeri ancora da provare: '+(8-n)+'.';if(us)m(n===8||tr.length===4)}
    draw();
  })();
  /* gli zeri finali */
  (function(){
    const h=$('#a11zeri'),X=[17,4,17,92,4,55,17,92,8,55],U=[17,4,92,55,8],H0={17:'10110100',4:'01100011',92:'11001010',55:'01101000',8:'11010111'};let H=H0,k=10;const svg=tela(560,304,'Dieci dati con la loro fila di bit','36rem'),o=out(),nx=btn('Un\'altra hash'),r0=btn('Hash delle slide');nx.onclick=()=>{H={};U.forEach(u=>H[u]=bitCaso(8,Math.random));draw(1)};r0.onclick=()=>{H=H0;draw()};h.append(svg,cur('dati letti',1,10,1,k,v=>{k=v;draw(1)},v=>v),riga(nx,r0),o);const m=missione(h,'sfortuna','Trova una hash sfortunata: la risposta finale è 32 o più.');
    function draw(u){let t=0,s=tx(48,22,'dato',{s:14,f:GRAY})+tx(170,22,'hash',{s:14,f:GRAY})+tx(300,22,'zeri',{s:14,f:GRAY})+tx(372,22,'t',{s:14,f:GRAY});const vis=new Set();X.forEach((x,i)=>{const y=48+i*27,on=i<k,nu=!vis.has(x),z=zeriDi(H[x]);if(on){vis.add(x);t=Math.max(t,z)}s+='<g opacity="'+(on?1:.16)+'">'+tx(48,y,x,{s:17,w:700,f:nu?BLUE:'#7d8a90'})+fila(H[x],116,y,17)+tx(300,y,z,{s:16,f:z?YEL:'#7d8a90',w:600})+(on?tx(372,y,t,{s:16,w:700,f:i===k-1?'#fff':'#7d8a90'}):'')+'</g>'});s+=tx(476,118,'risposta',{s:15,f:'#ccc'})+tx(476,162,Math.pow(2,t),{s:38,w:700,f:YEL})+tx(476,206,'verità finora',{s:15,f:'#ccc'})+tx(476,244,vis.size,{s:28,w:700,f:GRN});svg.innerHTML=s;const f=2**t/vis.size;o.innerHTML='Il massimo di zeri finali è '+num(t)+': risposta 2'+(apice(t))+' = '+num(2**t)+'. '+(f>=5?male('Una fila rara è capitata troppo presto.'):f<.5?'Troppo bassa.':'I valori diversi sono '+vis.size+'.');if(u)m(k===10&&2**t>=32)}
    draw();
  })();
  /* media e banda: redditi e statura */
  (function(){
    const h=$('#a11banda'),Y=[79.6,114.3,76.9,77.8,66.1,70.1,65.2,68.3,71.9,67.6,68.5,78.5,71.3,85.7,76,83.6,84.5,91.5,92.7,96.9,89.1,101,104.6,106.2,103,108.4,108.2,113.4,111.6,117,108,117.2,118.3,120.2,121.5,122.9,123.1,126.5,124.9,126.9].map(y=>143.8-y).concat(Array(10).fill(13.2)),tt=Y.reduce((a,b)=>a+b,0),Q=Y.map(y=>y/tt*89.9),MU=121,fi=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};let w=30;const svg=tela(560,330,'Redditi e statura in rapporto alla media','36rem'),o=out();h.append(svg,cur('banda: media più o meno',1,100,1,w,v=>{w=v;draw(1)},v=>v+'%'),o);const m=missione(h,'banda','Trova una banda con più di 9 donne su 10 e meno di 1 famiglia su 10.');
    const X=r=>30+r*245;const dentro=()=>{const a=MU*(1-w/100),b=MU*(1+w/100);return Q.reduce((s,q,i)=>s+q*Math.max(0,Math.min(b,i*5+5)-Math.max(a,i*5))/5,0)};
    function draw(u){const R=dentro(),z=161.3*w/100/7,S=(2*fi(z)-1)*100,x1=X(1-w/100),x2=X(1+w/100);let s='';[[138,'redditi delle famiglie'],[292,'statura delle donne']].forEach(([y,t],k)=>{s+=rect(x1.toFixed(1),y-112,(x2-x1).toFixed(1),112,'#2c2c0c',null)+line(24,y,540,y,'#55626a',1.6)+tx(k?548:548,y-92,t,{s:15,a:'end',f:'#ddd',w:600})+tx(548,y-68,fe(k?S:R,k?0:0)+'% nella banda',{s:15,a:'end',f:k?GRN:ORG,w:700})});Q.forEach((q,i)=>{const a=X(i*5/MU),b=X((i*5+5)/MU);s+=rect((a+.6).toFixed(1),(138-q*24).toFixed(1),(b-a-1.2).toFixed(1),(q*24).toFixed(1),ORG,null,' fill-opacity=".8"')});let d='M'+X(.82)+' 292';for(let r=.82;r<=1.18;r+=.004)d+='L'+X(r).toFixed(1)+' '+(292-104*Math.exp(-Math.pow((r-1)*161.3/7,2)/2)).toFixed(1);s+='<path d="'+d+'L'+X(1.18)+' 292Z" fill="'+GRN+'" fill-opacity=".8"/>'+[0,.5,1,1.5,2].map(r=>tx(X(r),318,r===1?'media':fe(r)+' ×',{s:14,f:r===1?'#fff':GRAY})+line(X(r),292,X(r),298,'#55626a',1.6)).join('')+line(X(1),26,X(1),138,'#fff',1.6,' stroke-dasharray="4 4"')+line(X(1),180,X(1),292,'#fff',1.6,' stroke-dasharray="4 4"');svg.innerHTML=s;
      o.innerHTML='Nella banda ± '+w+'%: '+num(fe(S,1)+'%')+' delle donne, '+num(fe(R,1)+'%')+' delle famiglie.';if(u)m(S>90&&R<10)}
    draw();
  })();
  /* Markov con dieci persone */
  (function(){
    const h=$('#a11markov');let l=25,X=new Set([0]),no='';const svg=tela(560,250,'Dieci persone con cento euro in tutto','36rem'),o=out();h.append(cur('soglia, in euro',15,60,5,l,v=>{l=v;while(X.size*l>100)X.delete([...X].pop());no='';draw(1)},v=>v+' €'),svg,o);const m=missione(h,'ricchi','Con la soglia a 20 euro, metti sopra la soglia più persone possibile.');toccabile(svg,k=>{const i=+k.slice(1);if(X.has(i)){X.delete(i);no=''}else if((X.size+1)*l>100)no=male('I soldi non bastano:')+' '+(X.size+1)+' · '+l+' fa '+(X.size+1)*l+', più di 100. ';else{X.add(i);no=''}draw(1)});
    function draw(u){const r=X.size,alt=r<10?(100-r*l)/(10-r):0,H=v=>v*3;let s=line(20,216-H(l),548,216-H(l),YEL,2,' stroke-dasharray="7 5"')+lbl(536,216-H(l)-8,'soglia '+l,YEL,{s:14.5,a:'end',w:700})+line(20,216-30,548,216-30,'#ffffff',1.4,' stroke-dasharray="2 5"')+lbl(536,216-36,'media 10','#ccc',{s:14,a:'end'})+line(20,216,548,216,'#55626a',1.6);for(let i=0;i<10;i++){const v=X.has(i)?l:alt,x=24+i*45;s+='<g class="tocca" data-t="p'+i+'">'+rect(x,20,40,222,'transparent')+rect(x+4,(216-Math.max(H(v),1)).toFixed(1),32,Math.max(H(v),1).toFixed(1),X.has(i)?YEL:'#5f7079',null,' rx="4"')+tx(x+20,236,fe(v,1),{s:14,f:X.has(i)?YEL:'#aab4b9',w:600})+'</g>'}svg.innerHTML=s;const mx=Math.floor(100/l);o.innerHTML=no+'Sopra la soglia: '+num(r+' su 10')+'. Markov: al massimo 10/'+l+' = '+num(fe(1000/l,1)+'%')+', cioè '+mx+' su 10.'+(r===mx?' '+bene('Di più non si può.'):'');if(u)m(l===20&&r===5)}
    draw();
  })();
  /* roulette */
  (function(){
    const h=$('#a11casino'),N=[10,30,100,300,600,1000,2000,5000,10000,20000,50000],p=18/37,mu=10*(2*p-1),sd=20*Math.sqrt(p*(1-p));let k=4;const cache={},av=n=>{if(cache[n])return cache[n];let j=Math.floor(n/2)+1,q=pbin(n,p,j),s=0;for(;j<=n&&q>1e-30;j++){s+=q;q*=(n-j)/(j+1)*p/(1-p)}return cache[n]=s};const svg=tela(560,342,'Guadagno medio per giro e probabilità di essere in vantaggio','36rem'),o=out();h.append(svg,cur('giri',0,N.length-1,1,k,v=>{k=v;draw(1)},v=>fk(N[v])),o);const m=missione(h,'sorpasso','Trova il primo numero di giri in cui Chernoff promette più di Chebyshev.');
    const pc=v=>v>=1?'niente':v>=1e-5?fe(v*100,v<.001?4:v<.1?2:0)+'%':(()=>{const e=Math.floor(Math.log10(v));return fe(v/10**e,1)+' · 10'+apice(e)})();
    function draw(u){const n=N[k],s1=sd/Math.sqrt(n),X=v=>280+v*150,T=av(n),L=-mu,cb=Math.min(1,sd*sd/n/L/L),ch=Math.min(1,2*Math.exp(-n/2*L*L/100));let a='M',b='';const f=v=>150-118*Math.exp(-(((v-mu)/s1)**2)/2);const P=[];for(let x=20;x<=540;x+=2)P.push([x,f((x-280)/150)]);[mu-s1,mu,mu+s1,mu-s1/2,mu+s1/2].forEach(v=>P.push([X(v),f(v)]));P.sort((q,r)=>q[0]-r[0]);const dd=Q=>Q.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');let s='<path d="M20 150L'+dd(P.filter(q=>q[0]<=280))+'L280 150Z" fill="'+RED+'" fill-opacity=".45"/><path d="M280 150L'+dd(P.filter(q=>q[0]>=280))+'L540 150Z" fill="'+GRN+'" fill-opacity=".8"/>'+line(20,150,540,150,'#55626a',1.6)+line(280,18,280,150,'#fff',1.6)+[-1.5,-1,-.5,0,.5,1,1.5].map(v=>tx(X(v),170,v===0?'0':(v<0?'−':'+')+fe(Math.abs(v),1)+' $',{s:13.5,f:GRAY})).join('')+tx(534,34,'in vantaggio',{s:14.5,a:'end',f:GRN})+tx(26,34,'in perdita',{s:14.5,a:'start',f:RED})+line(X(mu),150,X(mu),158,YEL,2.4);
      const W=v=>306*(1+Math.max(-10,Math.log10(Math.max(v,1e-12)))/10);[0,-2,-4,-6,-8,-10].forEach(e=>{const x=116+306*(1+e/10);s+=line(x,196,x,306,'#1f272c',1.4)+tx(x,326,e===0?'1':'10'+apice(e),{s:13,f:GRAY})});[['la verità',T,'#fff'],['Chebyshev',cb,ORG],['Chernoff',ch,TEAL]].forEach(([t,v,c],i)=>{const y=200+i*36;s+=tx(108,y+18,t,{s:14.5,a:'end',f:'#ddd'})+rect(116,y,Math.max(2,W(v)).toFixed(1),26,c,null,' rx="4" fill-opacity=".85"')+tx((124+Math.max(2,W(v))).toFixed(1),y+18,v>=1?'niente':pc(v),{s:14.5,a:'start',w:700})});svg.innerHTML=s;
      o.innerHTML='Dopo '+num(fk(n))+' giri sei in vantaggio con probabilità '+num(pc(T))+'. '+(cb>=1&&ch>=1?'Le due disuguaglianze non promettono ancora niente.':ch>=1?'Solo Chebyshev promette qualcosa.':ch<cb?'Chernoff promette più di Chebyshev.':'Chebyshev promette ancora più di Chernoff.');if(u)m(n===10000)}
    draw();
  })();
  /* media e mediana */
  (function(){
    const h=$('#a11mediana'),K=[1,3,5,9,15,31],F=7000;let k=3,T;const svg=tela(560,250,'Risposte di più copie, su scala che raddoppia','36rem'),o=out(),nx=pieno('Altre copie');const prova=r=>{const q=r();let t=0;while(t<40&&Math.pow(1-Math.pow(2,-(t+1)),F)<q)t++;return t},tira=r=>{T=Array.from({length:K[k]},()=>prova(r)).sort((a,b)=>a-b)};nx.onclick=()=>{tira(Math.random);draw(1)};h.append(svg,cur('copie',0,K.length-1,1,k,v=>{k=v;tira(Math.random);draw(1)},v=>K[v]),riga(nx),o);const m=missione(h,'trascinata','Con almeno 5 copie, trova un altro caso in cui la media è oltre il triplo della verità e la mediana è entro il doppio.');
    function draw(u){const X=v=>24+(Math.log2(v)-8)*30,x=v=>Math.min(540,X(v)),me=2**T[(T.length-1)/2],av=T.reduce((s,t)=>s+2**t,0)/T.length,C={};let s=rect(X(F/16),40,X(F*16)-X(F/16),158,'#17240f',null)+tx(X(F),32,'entro un fattore 16',{s:14,f:'#8fb67a'})+line(20,198,548,198,'#55626a',1.6);for(let e=8;e<=25;e+=3)s+=tx(X(2**e),218,e<10?String(2**e):fk(2**e>=1e6?Math.round(2**e/1e6):2**e)+(2**e>=1e6?' mln':''),{s:13,f:GRAY})+line(X(2**e),198,X(2**e),203,'#55626a',1.6);const r=K[k]>15?5:7,mm=Math.max(...T.map(t=>T.filter(z=>z===t).length)),dy=Math.min(r*2+2,150/mm);T.forEach(t=>{C[t]=(C[t]||0)+1;s+=punto(x(2**t).toFixed(1),(198-r-2-(C[t]-1)*dy).toFixed(1),r,BLUE)});const V=(v,c,t,y)=>line(x(v),y,x(v),198,c,3)+lbl(clamp(x(v),50,500),y-4,t,c,{s:14,w:700});s+=line(X(F),44,X(F),198,GRN,2,' stroke-dasharray="5 4"')+V(me,YEL,'mediana',70)+V(av,RED,'media',100)+tx(X(F),240,'verità: 7.000',{s:14,f:GRN,w:700});svg.innerHTML=s;const ra=v=>fe(v/F,v/F<10?1:0)+' volte la verità';
      o.innerHTML='Mediana '+num(fk(me))+', '+ra(me)+'. Media '+num(fk(Math.round(av)))+', '+ra(av)+'.'+(K[k]===1?' Con una copia sola coincidono.':'');if(u)m(K[k]>=5&&av>3*F&&me<=2*F&&me>=F/2)}
    const g=seme(4);do tira(g);while(!(T[8]>=16&&T[4]>=12&&T[4]<=13));draw();
  })();
  /* i livelli */
  (function(){
    const h=$('#a11livelli'),L0=[[...Array(32).keys()],[0,3,4,8,12,15,18,23,24,25,26,27,28,29,30],[0,4,8,15,24,25,27,28,29],[0,4,15,24,28],[0,4],[0],[0]];let L=L0,i=6;const svg=tela(560,272,'Trentadue valori e i livelli in cui sopravvivono','37rem'),o=out(),nx=btn('Un\'altra hash'),r0=btn('Hash delle slide');nx.onclick=()=>{L=[[...Array(32).keys()]];while(L.length<9)L.push(L[L.length-1].filter(()=>Math.random()<.5));draw()};r0.onclick=()=>{L=L0;draw()};h.append(svg,cur('mi fermo al livello',0,8,1,i,v=>{i=v;draw()},v=>v),riga(nx,r0),o);
    function draw(){let s='';for(let k=0;k<9;k++){const y=8+k*29,q=L[k]||[],on=k===i;s+=rect(40,y,432,24,on?'#3a3a10':'#11191d',on?YEL:null,' rx="12"'+(on?' stroke-width="2"':''))+tx(32,y+17,k,{s:15,a:'end',f:on?YEL:GRAY,w:on?700:400})+q.map(v=>punto(53+v*13.1,y+12,4.7,on?YEL:BLUE)).join('')+tx(482,y+17,q.length+(k?' · '+2**k:'')+' = '+q.length*2**k,{s:14,a:'start',f:on?'#fff':'#7d8a90',w:on?700:400})}svg.innerHTML=s;const n=(L[i]||[]).length,ul=L.reduce((a,q,k)=>q.length?k:a,0);o.innerHTML='Al livello '+i+(n===1?' resta ':' restano ')+num(n)+(n===1?' valore':' valori')+': stima '+num(n*2**i)+', verità 32. '+(i===ul&&i<8?'È l\'ultimo non vuoto: è qui che legge l\'algoritmo degli zeri.':n===0?'Qui non resta nessuno.':n>8?'Tanti superstiti, stima solida.':'Pochi superstiti: conta la fortuna.')}
    draw();
  })();
  /* il magazzino: quanta memoria serve */
  (function(){
    const h=$('#a11magazzino'),Cp=[5,10,20,50,100,200,500,1000,2000],F=7000,mem={};let k=2;const svg=tela(560,250,'Trecento stime divise per la verità','36rem'),o=out();h.append(svg,cur('posti in magazzino',0,Cp.length-1,1,k,v=>{k=v;draw(1)},v=>fk(Cp[v])),o);const m=missione(h,'capienza','Trova il magazzino più piccolo in cui almeno 95 prove su 100 stanno nella fascia.');
    /* catene di dimezzamenti con seme fisso: 300 prove, le stesse per ogni capienza */
    let CAT=null;const catene=()=>{if(CAT)return CAT;const r=seme(11),b=n=>{if(n<200)return meta(n,r);const g=Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());return Math.round(n/2+g*Math.sqrt(n)/2)};CAT=Array.from({length:300},()=>{const c=[F];while(c[c.length-1]>5)c.push(b(c[c.length-1]));return c});return CAT};
    const stime=c=>mem[c]||(mem[c]=catene().map(q=>{const i=q.findIndex(v=>v<=c);return [q[i]*2**i/F,q[i]]}));
    function draw(u){const c=Cp[k],E=stime(c),X=v=>40+v*230,H={};let s=rect(X(.9),16,X(1.1)-X(.9),184,'#17240f',null)+line(X(1),16,X(1),200,GRN,2,' stroke-dasharray="5 4"')+line(30,200,548,200,'#55626a',1.6);const B=.02;let mx=0;E.forEach(([v])=>{const b=Math.min(110,Math.round(v/B));H[b]=(H[b]||0)+1;mx=Math.max(mx,H[b])});Object.keys(H).forEach(b=>{const y=H[b]/mx*160;s+=rect((X(b*B)-2.1).toFixed(1),(200-y).toFixed(1),4.2,y.toFixed(1),Math.abs(b*B-1)<=.101?YEL:RED,null)});[0,.5,1,1.5,2].forEach(v=>s+=tx(X(v),222,v===1?'giusta':fe(v)+' ×',{s:14,f:v===1?GRN:GRAY})+line(X(v),200,X(v),205,'#55626a',1.6));svg.innerHTML=s;const d=E.filter(([v])=>Math.abs(v-1)<=.1).length,q=Math.round(E.reduce((a,e)=>a+e[1],0)/300),bit=c*64;o.innerHTML='Superstiti, in media: '+num(fk(q))+'. Dentro la fascia del 10%: '+num(fe(d/3,0)+' prove su 100')+'. Memoria: '+(bit<8000?fk(bit)+' bit':fe(bit/8000,0)+' kilobyte')+'.';if(u)m(d/300>=.95&&stime(Cp[k-1]||5).filter(([v])=>Math.abs(v-1)<=.1).length/300<.95)}
    draw();
  })();
  /* la retta modulo 7 */
  (function(){
    const h=$('#a11retta');let a=1,b=0,B=[[1,5],[4,4]];const svg=tela(420,314,'Griglia sette per sette con la retta modulo 7','28rem'),o=out(),nx=btn('Altri bersagli');nx.onclick=()=>{const p=mescola([...Array(7).keys()],Math.random).slice(0,2).sort();do B=p.map(x=>[x,Math.floor(Math.random()*7)]);while(B.every(([x,y])=>(a*x+b)%7===y));draw(1)};h.append(svg,cur('a₁',0,6,1,a,v=>{a=v;draw(1)},v=>v),cur('a₀',0,6,1,b,v=>{b=v;draw(1)},v=>v),riga(nx),o);const m=missione(h,'retta','Colpisci tutti e due i bersagli con una sola retta.');
    function draw(u){const X=x=>78+x*44,Y=y=>268-y*40;let s=tx(396,298,'x',{s:16,f:'#ccc'})+tx(20,153,'h(x)',{s:15,f:'#ccc'});for(let i=0;i<7;i++){s+=tx(X(i),298,i,{s:14,f:GRAY})+tx(48,Y(i)+5,i,{s:14,f:GRAY});for(let j=0;j<7;j++)s+=punto(X(i),Y(j),3.2,'#3a464c')}B.forEach(([x,y])=>s+=punto(X(x),Y(y),16,'none',' stroke="'+YEL+'" stroke-width="3"'));let c=0;for(let x=0;x<7;x++){const y=(a*x+b)%7,k=B.some(q=>q[0]===x&&q[1]===y);c+=k;s+=punto(X(x),Y(y),8.5,k?GRN:BLUE)}svg.innerHTML=s;svg.dataset.b=JSON.stringify(B);o.innerHTML='h(x) = '+num(a)+' · x + '+num(b)+' mod 7. Bersagli: '+B.map(q=>'h('+q[0]+') = '+q[1]).join(', ')+'. Colpiti: '+num(c+' su 2')+'.'+(c===2?' '+bene('Nessun\'altra coppia di manopole ci riesce.'):'');if(u)m(c===2)}
    draw();
  })();
};
/* sfida: il magazzino passo per passo */
LAB[11]=function(){
  const h=$('#lab11'),win=sfida(h,'magazzino','sedici decisioni giuste'),Z=4;let S,H,i,t,M,err,msg,fine;const svg=tela(560,262,'Il dato in arrivo, la sua hash e il magazzino','36rem'),o=out(),A=[['Ignora',0],['Salva',1],['Alza il livello',2]].map(([n,k])=>{const b=btn(n);b.onclick=()=>gioca(k);return b}),nx=btn('Nuovo stream');h.append(svg,riga(...A),riga(nx),o);nx.onclick=()=>{nuovo();draw()};
  const giusta=()=>{const x=S[i];return zeriDi(H[x])<t||M.includes(x)?0:M.length<Z?1:2};
  const nuovo=()=>{for(;;){const V=mescola([...Array(90).keys()].map(q=>q+10),Math.random).slice(0,12);H={};V.forEach(v=>H[v]=bitCaso(6,Math.random));S=mescola(V.concat(V.slice(0,4)),Math.random);let T=0,Q=[];S.forEach(x=>{while(zeriDi(H[x])>=T&&!Q.includes(x)&&Q.length>=Z){T++;Q=Q.filter(y=>zeriDi(H[y])>=T)}if(zeriDi(H[x])>=T&&!Q.includes(x))Q.push(x)});if(T>=1&&T<=3&&Q.length)break}inizio()},inizio=()=>{i=0;t=0;M=[];err=0;fine=false;msg='Il livello parte da 0: per ora vanno bene tutti.'};
  function gioca(k){if(fine)return;const x=S[i],g=giusta(),z=zeriDi(H[x]);if(k!==g){err++;const p=g===0?(M.includes(x)?x+' è già in magazzino.':x+' ha '+z+(z===1?' zero finale':' zeri finali')+', meno del livello '+t+'.'):g===1?x+' è nuovo, ha abbastanza zeri e c\'è posto.':x+' andrebbe salvato, ma i quattro posti sono pieni.';if(err>=3){inizio();msg=male('Terzo errore: si ricomincia.')+' '+p}else msg=male('No.')+' '+p;return draw()}
    if(g===2){t++;const v=M.length;M=M.filter(y=>zeriDi(H[y])>=t);msg=bene('Giusto.')+' Livello '+t+': escono in '+(v-M.length)+'. Ora riguarda '+x+'.'}else{if(g===1)M.push(x);msg=bene('Giusto.');i++;if(i>=16){fine=true;const e=M.length*2**t;msg=bene('Finito.')+' Stima: '+M.length+' · 2'+apice(t)+' = '+num(e)+'. I valori diversi erano 12.';draw();win();return}}draw()}
  function draw(){let s='';for(let k=0;k<16;k++)s+=rect(20+k*33,14,27,24,k<i?'#1a2a31':k===i&&!fine?'#3a3a10':'#10181c',k===i&&!fine?YEL:'#33404a',' rx="5"')+(k<=i?tx(33.5+k*33,31,S[k],{s:13.5,f:k===i?YEL:'#8b979e',w:600}):'');if(!fine)s+=tx(120,92,S[i],{s:34,w:700,f:YEL})+tx(196,90,'hash',{s:14.5,f:GRAY})+fila(H[S[i]],228,92,24)+tx(376,90,'zeri finali: '+zeriDi(H[S[i]]),{s:15.5,a:'start',f:YEL});s+=tx(20,140,'livello',{s:15,a:'start',f:'#ccc'})+tx(84,141,t,{s:24,w:700,f:TEAL})+tx(140,140,'magazzino',{s:15,a:'start',f:'#ccc'});for(let k=0;k<Z;k++){const v=M[k],x=20+k*132;s+=rect(x,156,122,84,v===undefined?'#0d1316':'#15262e',v===undefined?'#33404a':BLUE,' rx="10" stroke-width="2"')+(v===undefined?tx(x+61,204,'libero',{s:14.5,f:'#5f6c73'}):tx(x+61,190,v,{s:22,w:700})+fila(H[v],x+27,220,16))}svg.innerHTML=s;A.forEach(b=>b.disabled=fine);svg.dataset.g=fine?-1:giusta();o.innerHTML=msg+(fine?'':' Errori: '+err+' su 3.')}
  nuovo();draw();
};
MAPPA[11]={c:'Uno sguardo e via',r:[{t:'Lo stream',c:GRN,v:['i dati passano una volta sola','esatto oppure senza monete: impossibile']},{t:'Gli zeri',c:YEL,v:['massimo di zeri finali t, risposta 2ᵗ','entro un fattore 16, 13 volte su 16']},{t:'Le code',c:ORG,v:['Markov, Chebyshev, Chernoff','raddoppi le prove, il limite al quadrato']},{t:'La mediana',c:RED,v:['l\'errore va da due parti','la media si fa trascinare']},{t:'Il livello giusto',c:BLUE,v:['tieni 1/ε² superstiti e contali','la hash è una retta: due numeri']}]};
EX['11a']=()=>({q:'Le hash dei dati di uno stream finiscono con questi zeri, in ordine: 0, 1, 3, 0, 2, 3, 1. Che cosa risponde l\'algoritmo degli zeri? Un\'altra copia usa il magazzino: finisce al livello 6 con 45 valori salvati. Qual è la sua stima?',f:[{l:'zeri',a:8,t:0},{l:'magazzino',a:2880,t:0}],h:'La prima è 2 elevato al massimo. La seconda è i superstiti per 2 elevato al livello.',s:'\\(2^3 = 8\\) e \\(45 \\cdot 2^6 = 2.880\\).'});
EX['11b']=()=>({q:'Un sito ha in media 3 guasti al mese. Qual è la probabilità massima, in percento, di averne almeno 12 in un mese, usando solo Markov? E se sai che \\(\\sigma = 3\\), quanto promette Chebyshev per la stessa soglia?',f:[{l:'Markov, %',a:25,t:0},{l:'Chebyshev, %',a:11.1,t:.12}],h:'12 dista 9 dalla media: quante volte \\(\\sigma\\)?',s:'Markov: \\(3/12 = 25\\%\\). Chebyshev: 9 è tre volte \\(\\sigma\\), quindi al massimo \\(1/9 = 11{,}1\\%\\).'});
QZ['11a']=()=>[{q:'Dopo 10.000 giri la Chernoff bound dà al giocatore al massimo il 5,2% di probabilità di essere in vantaggio. Che cosa dà, all\'incirca, dopo 20.000?',o:['2,6%','5,2%','1,3%','0,13%'],a:3,e:'Raddoppiare \\(\\nn\\) eleva al quadrato l\'esponenziale: \\(2 \\cdot (0{,}026)^2 \\approx 0{,}0013\\).',h:'L\'esponente raddoppia. Che cosa succede a \\(e^{-x}\\) quando \\(x\\) raddoppia?'}];
QZ['11b']=()=>[{q:'Nove copie danno: 512, 4.096, 4.096, 8.192, 8.192, 8.192, 16.384, 32.768, 4.194.304. Qual è la risposta migliore da dare?',o:['La più piccola, 512','8.192, quella di mezzo','La media, circa 475.000','La più grande'],a:1,e:'La mediana ignora il valore folle in fondo. La media è quasi tutta quel valore.',h:'L\'errore può andare in tutte e due le direzioni.'}];
QZ['11']=()=>[
{q:'Mock d\'esame: con memoria molto più piccola dello stream e dell\'insieme dei valori, quale algoritmo per contare gli elementi diversi esiste?',o:['Deterministico ed esatto','Casuale ed esatto','Deterministico e approssimato','Casuale e approssimato'],a:3,e:'Le altre tre combinazioni chiedono memoria proporzionale a \\(\\nn\\). Servono tutte e due le rinunce.',h:'Guarda l\'ultima tabella del riepilogo.'},
{q:'Lo stesso valore passa un milione di volte. Che effetto ha sulla risposta dell\'algoritmo degli zeri?',o:['Nessuno: la hash dà sempre la stessa fila','La moltiplica per un milione','La rende più precisa','La fa salire di 20 livelli'],a:0,e:'Il massimo di zeri non cambia se rivedi la stessa fila. È il motivo per cui si usa una hash e non una moneta nuova ogni volta.',h:'Che cosa restituisce una hash, sullo stesso valore?'},
{q:'Perché per la risposta troppo piccola serve Chebyshev e non basta Markov?',o:['Perché Chebyshev è sempre più precisa','Perché Markov vuole l\'indipendenza','Perché Markov limita solo quanto spesso un valore è grande, non quanto spesso è piccolo','Perché Markov non vale per i numeri interi'],a:2,e:'«Il livello è vuoto» vuol dire «il conteggio è piccolo». Markov, da solo, non dice nulla da quella parte.',h:'Nel gioco dei 100 euro, che cosa sapevi di chi sta sotto?'},
{q:'Vuoi passare da un errore del 10% a uno del 5%. Di quanto cresce il magazzino?',o:['Il doppio','Quattro volte','Dieci volte','Resta uguale'],a:1,e:'Servono circa \\(1/\\varepsilon^2\\) superstiti: da 100 a 400, a meno di costanti.',h:'La memoria va come \\(1/\\varepsilon^2\\).'},
{q:'Con \\(h(x) = a_1 x + a_0 \\bmod 7\\), \\(a_1\\) e \\(a_0\\) a caso, qual è la probabilità che \\(h(2) = 5\\) e insieme \\(h(6) = 0\\)?',o:['1/7','2/7','1/49','1/14'],a:2,e:'Fra le 49 rette, una sola passa per i due punti.',h:'Quante coppie \\((a_1, a_0)\\) ci sono? Quante vanno bene?'}];
})();

/* Lezione 13: matching bipartiti, cammini aumentanti, algoritmo ungherese */
(function(){
STELLE[13]=['assunzioni','caro','pareggio','rovescia','sblocca','certificato','sfida|alg|prova'];
const perm=n=>n===1?[[0]]:perm(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)])),costo=(C,p)=>p.reduce((s,v,u)=>s+(v<0?0:C[u][v]),0),P1=i=>'e'+pedice(i+1),P2=i=>'p'+pedice(i+1),seg=v=>v<0?'−'+-v:String(v),CU=[[3,4,9],[1,8,9],[2,5,7]];
/* tabella di costi con i numeri y su righe e colonne: o.B o.A insiemi nell'albero, o.M assegnamento, o.te caselle toccabili, o.pm pulsanti più e meno */
function tavola(C,yu,yv,o){const n=C.length,W=114,H=62,x0=166,y0=84;let s='';for(let v=0;v<n;v++){const x=x0+v*(W+6),a=o.A&&o.A.includes(v);s+=(a?rect(x-2,y0-6,W+4,n*(H+6)+4,PBG,null,' rx="10"'):'')+tx(x+W/2,24,P2(v),{s:17,f:PINK,w:700})+tx(x+W/2,58,seg(yv[v]),{s:20,f:TEAL,w:700})+(o.pm?pm('v'+v,x+W/2,52):'')}
  for(let u=0;u<n;u++){const y=y0+u*(H+6),b=o.B&&o.B.includes(u);s+=(b?rect(8,y-2,x0+n*(W+6)-10,H+4,BBG,null,' rx="10"'):'')+tx(24,y+H/2+6,P1(u),{s:17,f:BLUE,w:700})+tx(96,y+H/2+7,seg(yu[u]),{s:20,f:TEAL,w:700})+(o.pm?pm('u'+u,96,y+H/2):'');for(let v=0;v<n;v++){const x=x0+v*(W+6),sl=C[u][v]-yu[u]-yv[v],m=o.M&&o.M[u]===v,q=o.cam&&o.cam.some(z=>z[0]===u&&z[1]===v);s+='<g'+(o.te?' class="tocca" data-t="c'+u+v+'"':'')+'>'+rect(x,y,W,H,sl<0?'#5a1f1a':sl===0?'#3d3d10':'#10181c',m?'#fff':q?ORG:sl<0?RED:sl===0?YEL:'#3d484e',' rx="8" stroke-width="'+(m||q?4:1.6)+'"')+tx(x+W/2-20,y+H/2+8,C[u][v],{s:23,w:700})+tx(x+W/2+24,y+H/2+6,sl===0?'tight':seg(sl),{s:14.5,f:sl<0?'#ffb3aa':sl===0?YEL:'#95a2a8'})+'</g>'}}return s}
const pm=(k,x,y)=>[[-1,'−'],[1,'+']].map(([d,t])=>'<g class="tocca" data-t="'+k+(d<0?'m':'p')+'">'+punto(x+d*35,y,20,'transparent')+punto(x+d*35,y,16,'#1b3340')+tx(x+d*35,y+6,t,{s:19,w:700,f:'#9fd8ea'})+'</g>').join('');
/* tavolo da gioco con prezzi e assegnamento */
function tavolo(h,C,M0,win){let n=C.length,yu,yv,M;const svg=tela(530,290,'Tabella dei costi con un numero per riga e per colonna','37rem'),o=out(),z=btn('Azzera i numeri'),best=()=>Math.min(...perm(n).map(p=>costo(C,p)));z.onclick=()=>{yu=Array(n).fill(0);yv=Array(n).fill(0);draw()};h.append(svg,riga(z),o);
  toccabile(svg,k=>{if(k[0]==='c'){const u=+k[1],v=+k[2];if(M[u]===v)M[u]=-1;else{const w=M.indexOf(v);if(w>=0)M[w]=-1;M[u]=v}}else{const i=+k[1],d=k[2]==='p'?1:-1;if(k[0]==='u')yu[i]=clamp(yu[i]+d,-20,20);else yv[i]=clamp(yv[i]+d,-20,20)}draw(1)});
  function draw(us){svg.innerHTML=tavola(C,yu,yv,{M,te:1,pm:1});const S=yu.concat(yv).reduce((a,b)=>a+b,0),neg=C.some((r,u)=>r.some((c,v)=>c<yu[u]+yv[v])),full=M.every(v=>v>=0),K=costo(C,M),ok=!neg&&full&&S===K;svg.dataset.c=JSON.stringify(C);
    o.innerHTML='Somma dei numeri: '+num(seg(S))+'. '+(full?'Costo dell\'assegnamento: '+num(K)+'. ':'Assegnamento incompleto. ')+(neg?male('Una casella è negativa: la somma non dimostra niente.'):ok?bene('Si toccano: è il migliore, ed è dimostrato.'):'Ogni assegnamento costa almeno '+seg(S)+'.');if(us&&ok)win()}
  const nuovo=(c,m)=>{C=c;n=C.length;yu=Array(n).fill(0);yv=Array(n).fill(0);M=m||Array(n).fill(-1);draw()};nuovo(C,M0);return {nuovo,best}}
/* algoritmo ungherese, con il registro dei passi */
function ungherese(C){const n=C.length,yu=Array(n).fill(0),yv=Array(n).fill(0),M=Array(n).fill(-1),R=Array(n).fill(-1),L=[],S=(t,x)=>L.push({yu:yu.slice(),yv:yv.slice(),M:M.slice(),t,...x});S('Tutti i numeri a zero, nessuna coppia. La somma è 0.',{B:[],A:[]});for(let r=0;r<n;r++){const B=[r],A=[],par={};S(P1(r)+' è libera: comincia un albero da qui.',{B:B.slice(),A:[]});for(;;){let f=null;for(const u of B)for(let v=0;v<n&&!f;v++)if(!A.includes(v)&&C[u][v]===yu[u]+yv[v])f=[u,v];if(!f){let d=1e9;B.forEach(u=>{for(let v=0;v<n;v++)if(!A.includes(v))d=Math.min(d,C[u][v]-yu[u]-yv[v])});B.forEach(u=>yu[u]+=d);A.forEach(v=>yv[v]-=d);S('Bloccato. Lo slack più piccolo fra le righe azzurre e le colonne non rosa è '+num(d)+': righe azzurre + '+d+(A.length?', colonne rosa − '+d:'')+'.',{B:B.slice(),A:A.slice()});continue}
      const [u,v]=f;par[v]=u;if(R[v]<0){const cam=[];let x=v;for(;;){const w=par[x],q=M[w];cam.push([w,x]);if(w===r)break;x=q}S('La casella '+P1(u)+' '+P2(v)+' è tight, e '+P2(v)+' è libero: '+(cam.length>1?'ecco l\'augmenting path.':'coppia trovata.'),{B:B.slice(),A:A.slice(),cam});cam.forEach(([w,q])=>{M[w]=q;R[q]=w});S((cam.length>1?'Rovesciato. ':'')+'Coppie fatte: '+num(M.filter(q=>q>=0).length)+'.',{B:[],A:[]});break}A.push(v);B.push(R[v]);S('La casella '+P1(u)+' '+P2(v)+' è tight, ma '+P2(v)+' è di '+P1(R[v])+': entrano nell\'albero tutti e due.',{B:B.slice(),A:A.slice()})}}return L}
INIT[13]=function(){
  /* quattro persone, quattro posti */
  (function(){
    const h=$('#a13assegna'),C=[[7,3,12,4],[9,2,7,10],[12,4,4,9],[8,4,7,1]];let M=[-1,-1,-1,-1];const svg=tela(560,262,'Tabella dei costi di quattro persone e quattro posti','36rem'),o=out(),z=btn('Ricomincia'),g=btn('Fai scegliere l\'ingordo');z.onclick=()=>{M=[-1,-1,-1,-1];draw()};g.onclick=()=>{M=[-1,-1,-1,-1];C.forEach((r,u)=>{let b=-1;r.forEach((c,v)=>{if(!M.includes(v)&&(b<0||c<r[b]))b=v});M[u]=b});draw(1)};h.append(svg,riga(z,g),o);const m=missione(h,'assunzioni','Trova l\'assegnamento che costa meno di tutti.');toccabile(svg,k=>{const u=+k[1],v=+k[2];if(M[u]===v)M[u]=-1;else{const w=M.indexOf(v);if(w>=0)M[w]=-1;M[u]=v}draw(1)});
    function draw(us){let s='';for(let i=0;i<4;i++)s+=tx(206+i*92,24,P2(i),{s:17,f:PINK,w:700})+tx(130,66+i*56,P1(i),{s:17,f:BLUE,w:700});C.forEach((r,u)=>r.forEach((c,v)=>{const on=M[u]===v;s+='<g class="tocca" data-t="c'+u+v+'">'+rect(164+v*92,36+u*56,84,48,on?'#1d3a45':'#10181c',on?BLUE:'#3d484e',' rx="8" stroke-width="'+(on?3.6:1.4)+'"')+tx(206+v*92,67+u*56,c,{s:20,w:on?700:500,f:on?'#fff':'#b9c4c9'})+'</g>'}));svg.innerHTML=s;const f=M.every(v=>v>=0),K=costo(C,M);o.innerHTML=(f?'Costo totale: ':'Costo finora: ')+num(K)+'. '+(f?(K===14?bene('È il minimo.'):M.join()==='1,2,3,0'?'Ognuno, nell\'ordine, ha preso il posto libero più economico. Si può spendere molto meno.':'Si può spendere meno.'):'Persone ancora senza posto: '+M.filter(v=>v<0).length+'.');if(us)m(f&&K===14)}
    draw();
  })();
  /* l'ingordo a due */
  (function(){
    const h=$('#a13ingordo');let c=8,pr=0;const svg=tela(560,224,'Due persone, due posti: scelta ingorda e scelta migliore','36rem'),o=out();h.append(scelta('Sceglie per prima',[[0,'e₁'],[1,'e₂']],0,v=>{pr=v;draw(1)}),svg,cur('costo C',4,60,1,c,v=>{c=v;draw(1)},v=>v),o);const m=missione(h,'caro','Fai pagare all\'ingordo più di dieci volte il minimo.');
    function draw(u){const C=[[1,2],[2,c]],g=pr===0?[0,1]:[1,0],kg=pr===0?c+1:4;let s='';[[g,PINK,'ingordo: '+kg,30],[[1,0],GRN,'minimo: 4',310]].forEach(([M,col,t,x])=>{const P=[[x+30,62],[x+30,152],[x+190,62],[x+190,152]];s+=tx(x+110,24,t,{s:17,f:col,w:700});[[0,0],[0,1],[1,0],[1,1]].forEach(([a,b])=>{const on=M[a]===b;s+=freccia(...P[a],...P[2+b],{c:on?col:'#465056',w:on?4.4:1.8,head:false,dash:on?undefined:'5 6',t:C[a][b],tp:a===b?.5:.27,td:0,ts:16,tc:on?YEL:'#a8a860'})});s+=nodo(...P[0],P1(0),{f:'#15262e',c:BLUE,r:19})+nodo(...P[1],P1(1),{f:'#15262e',c:BLUE,r:19})+nodo(...P[2],P2(0),{f:'#2e1a2b',c:PINK,r:19})+nodo(...P[3],P2(1),{f:'#2e1a2b',c:PINK,r:19})});svg.innerHTML=s;o.innerHTML=(pr===0?'e₁ risparmia 1 e lascia a e₂ solo p₂, che costa '+c+'. ':'e₂ prende p₁, a e₁ resta p₂. ')+'Ingordo '+num(kg)+', minimo '+num(4)+': '+(kg===4?'pari. Stavolta è andata bene.':num(fe(kg/4,2))+' volte tanto.');if(u)m(kg>40)}
    draw();
  })();
  /* frazioni */
  (function(){
    const h=$('#a13frazione');let x=50,c=8;const svg=tela(560,232,'Assegnamento frazionario e costo totale','36rem'),o=out();h.append(svg,cur('x',0,100,5,x,v=>{x=v;draw(1)},v=>fe(v/100,2)),cur('costo C',0,12,1,c,v=>{c=v;draw(1)},v=>v),o);const m=missione(h,'pareggio','Trova il C per cui dividere le persone non costa né più né meno.');
    function draw(u){const q=x/100,P=[[46,52],[46,162],[216,52],[216,162]],K=v=>v*(1+c)+(1-v)*4,X=v=>314+v*210,Y=v=>196-v*12;let s='';[[0,2,q,1,PINK],[1,3,q,c,PINK],[0,3,1-q,2,GRN],[1,2,1-q,2,GRN]].forEach(([a,b,f,k,col])=>{s+=freccia(...P[a],...P[b],{c:f?col:'#465056',w:f?1.5+f*7:1.6,op:f?1:.7,head:false,dash:f?undefined:'5 6',t:fe(f,2),tp:a+2===b?.5:.26,td:a+2===b?(a?-15:15):0,ts:14.5,tc:f?'#fff':'#7d8a90'})});s+=nodo(...P[0],P1(0),{f:'#15262e',c:BLUE,r:19})+nodo(...P[1],P1(1),{f:'#15262e',c:BLUE,r:19})+nodo(...P[2],P2(0),{f:'#2e1a2b',c:PINK,r:19})+nodo(...P[3],P2(1),{f:'#2e1a2b',c:PINK,r:19});
      s+=line(X(0),Y(0),X(1)+8,Y(0),'#55626a',1.6)+line(X(0),Y(0),X(0),28,'#55626a',1.6)+line(X(0),Y(K(0)),X(1),Y(K(1)),YEL,3)+tx(X(0),216,'x = 0',{s:14,f:GRN})+tx(X(1),216,'x = 1',{s:14,f:PINK})+tx(X(0)+6,20,'costo',{s:14,f:GRAY})+tx(X(0)-9,Y(4)+5,'4',{s:14,f:GRN,a:'end',w:700})+tx(X(1)+10,Y(1+c)+5,1+c,{s:14,f:PINK,a:'start',w:700})+punto(X(q),Y(K(q)),7.5,'#fff')+line(X(q),Y(K(q)),X(q),Y(0),'#ffffff',1.2,' stroke-dasharray="3 4"');svg.innerHTML=s;o.innerHTML='Costo: '+num(fe(K(q),2))+'. '+(c===3?bene('Tutti gli assegnamenti costano 4')+', divisi o interi.':'Il minimo è a x = '+(c>3?'0, cioè 4':'1, cioè '+(1+c))+': nessuno diviso.');if(u)m(c===3)}
    draw();
  })();
  /* cammino aumentante a mano */
  (function(){
    const h=$('#a13aumenta'),P=[...[0,1,2,3].map(i=>[90,34+i*64]),...[0,1,2,3].map(i=>[330,34+i*64])],E=[[0,4],[0,5],[1,4],[1,6],[2,5],[3,6],[3,7]],N=['e₁','e₂','e₃','e₄','p₁','p₂','p₃','p₄'];let M,c,msg,fatto;const svg=tela(560,262,'Matching con tre coppie e un cammino da trovare','36rem'),o=out(),bi=pieno('Rovescia il cammino'),z=btn('Ricomincia'),zero=()=>{M=new Set([2,4,5]);c=[];fatto=false;msg='Liberi: e₁ e p₄. Parti da uno dei due.'};
    const lib=v=>!E.some((e,i)=>M.has(i)&&e.includes(v)),arco=(a,b)=>E.findIndex(e=>e.includes(a)&&e.includes(b)),pronto=()=>c.length>1&&c.length%2===0&&lib(c[0])&&lib(c[c.length-1]);z.onclick=()=>{zero();draw()};bi.onclick=()=>{for(let i=1;i<c.length;i++){const k=arco(c[i-1],c[i]);M.has(k)?M.delete(k):M.add(k)}c=[];fatto=true;msg=bene('Quattro coppie: perfect matching.');draw();m(true)};h.append(svg,riga(bi,z),o);const m=missione(h,'rovescia','Trova l\'augmenting path e rovescialo.');
    toccaG(svg,v=>{if(fatto)return;if(!c.length){if(!lib(v))msg=N[v]+' ha già un compagno: si parte da un vertice libero.';else{c=[v];msg='Da '+N[v]+' serve un arco tratteggiato.'}return draw()}const u=c[c.length-1];if(v===u){c.pop();msg=c.length?'Un passo indietro.':'Riparti da un vertice libero.';return draw()}const k=arco(u,v);if(c.includes(v))msg=N[v]+' è già nel cammino.';else if(k<0)msg='Fra '+N[u]+' e '+N[v]+' non c\'è un arco.';else if(M.has(k)!==(c.length%2===0))msg=c.length%2?'Ora serve un arco tratteggiato, questo è già una coppia.':'Ora serve l\'arco azzurro, quello della coppia di '+N[u]+'.';else{c.push(v);const mor=c.length%2===1&&!E.some((e,i)=>e.includes(v)&&!M.has(i)&&!c.includes(e[0]===v?e[1]:e[0]));msg=pronto()?bene('È un augmenting path')+' di '+(c.length-1)+' archi: '+c.length/2+' tratteggiati e '+(c.length/2-1)+' azzurri.':mor?'Vicolo cieco: '+N[v]+' non ha altri archi. Toccalo ancora per tornare indietro.':'Bene. Ora un arco '+(c.length%2?'tratteggiato':'azzurro')+'.'}draw()});
    function draw(){const inC=i=>c.some((v,j)=>j&&arco(c[j-1],v)===i);svg.innerHTML=rete({P,E,N},{r:20,s:15,tn:1,e:i=>({c:inC(i)?(M.has(i)?BLUE:YEL):M.has(i)?BLUE:'#66737a',w:inC(i)?6:M.has(i)?4.4:2.2,dash:M.has(i)?undefined:'7 6',k:0,top:inC(i)}),n:i=>({c:c.includes(i)?YEL:lib(i)?ORG:i<4?BLUE:PINK,f:lib(i)?'#4a2a10':i<4?'#15262e':'#2e1a2b',w:c.includes(i)||lib(i)?3.6:2})})+tx(462,70,'coppie',{s:15,f:'#ccc'})+tx(462,112,M.size,{s:36,w:700,f:BLUE})+tx(462,160,'cammino',{s:15,f:'#ccc'})+tx(462,188,c.length?c.slice(0,4).map(v=>N[v]).join(' '):'·',{s:15.5,w:600,f:YEL})+(c.length>4?tx(462,210,c.slice(4).map(v=>N[v]).join(' '),{s:15.5,w:600,f:YEL}):'');bi.disabled=!pronto();o.innerHTML=msg}
    zero();draw();
  })();
  /* albero alternante */
  (function(){
    const h=$('#a13albero'),P=[...[0,1,2,3].map(i=>[44,34+i*66]),...[0,1,2,3].map(i=>[216,34+i*66])],N=['e₁','e₂','e₃','e₄','p₁','p₂','p₃','p₄'],E0=[[0,0],[0,1],[1,1],[1,0],[2,1],[3,2],[3,3]],MT=[-1,0,1,2];let E,s0,msg;const svg=tela(560,268,'Grafo a sinistra e albero alternante','37rem'),o=out(),z=btn('Ricomincia'),zero=()=>{E=E0.map(e=>e.slice());s0=null;msg=''};z.onclick=()=>{zero();draw()};h.append(svg,riga(z),o);const m=missione(h,'sblocca','Con un solo arco nuovo, fai arrivare l\'albero a un posto libero.');
    toccaG(svg,v=>{if(v<4){s0=s0===v?null:v;return draw()}if(s0===null){msg='Tocca prima una persona.';return draw()}const b=v-4,i=E.findIndex(e=>e[0]===s0&&e[1]===b);if(MT[s0]===b)msg='Quella coppia è già fatta: lasciala.';else if(i>=0){E.splice(i,1);msg='Tolto l\'arco '+N[s0]+' '+N[v]+'. '}else{E.push([s0,b]);msg='Aggiunto l\'arco '+N[s0]+' '+N[v]+'. '}s0=null;draw(1)});
    function draw(u){const own=v=>MT.indexOf(v),B=[0],A=[],par={},fig={0:[]};let fine=-1;for(let i=0;i<B.length&&fine<0;i++)for(const [a,b] of E)if(a===B[i]&&!A.includes(b)&&MT[a]!==b){par[b]=a;fig[a].push(b);if(own(b)<0){fine=b;break}A.push(b);B.push(own(b));fig[own(b)]=[]}
      const cam=[];if(fine>=0){let b=fine;for(;;){const a=par[b];cam.push([a,b]);if(a===0)break;b=MT[a];cam.push([a,b])}}const inC=(a,b)=>cam.some(q=>q[0]===a&&q[1]===b);let s=rete({P,E:E.map(e=>[e[0],e[1]+4]),N},{r:18,s:14.5,tn:1,e:i=>{const [a,b]=E[i],mm=MT[a]===b,q=inC(a,b);return {c:q?YEL:mm?BLUE:'#66737a',w:q?5:mm?4:2,dash:mm?undefined:'7 6',k:0,top:q}},n:i=>({c:i===s0?YEL:i<4?(B.includes(i)?BLUE:'#55626a'):A.includes(i-4)?PINK:i-4===fine?ORG:'#55626a',f:i===s0?'#3a3a10':i<4?(B.includes(i)?'#1d3a45':'#10181c'):A.includes(i-4)?'#4a2043':i-4===fine?'#4a2a10':'#10181c',w:i===s0?3.6:2.4})})+line(270,14,270,254,'#2b353a',1.6);
      /* disegno dell'albero: larghezza dei sottoalberi, poi posizioni */
      const lar=a=>Math.max(1,fig[a].reduce((q,b)=>q+(own(b)<0?1:lar(own(b))),0)),tot=lar(0),ux=Math.min(84,250/tot);const dis=(a,x,y)=>{let l=x-lar(a)*ux/2,r='';fig[a].forEach(b=>{const w=own(b)<0?1:lar(own(b)),cx=l+w*ux/2,q=inC(a,b);l+=w*ux;r+=freccia(x,y,cx,y+42,{c:q?YEL:'#66737a',w:q?4.4:2.2,dash:'6 5',head:false});if(own(b)>=0)r+=freccia(cx,y+42,cx,y+84,{c:BLUE,w:4,head:false})+dis(own(b),cx,y+84);r+=nodo(cx,y+42,N[b+4],{r:14,s:13,c:own(b)<0?ORG:PINK,f:own(b)<0?'#4a2a10':'#4a2043'})});return r+nodo(x,y,N[a],{r:14,s:13,c:BLUE,f:'#1d3a45'})};s+=dis(0,414,22);svg.innerHTML=s;const nuovi=E.filter(e=>!E0.some(f=>f[0]===e[0]&&f[1]===e[1])).length;
      o.innerHTML=msg+(fine>=0?bene('L\'albero arriva a '+N[fine+4]+', libero.')+' Rovesciando il cammino giallo si ha una coppia in più.':'B ha '+num(B.length)+(B.length>1?' persone':' persona')+', A ha '+num(A.length)+(A.length===1?' posto':' posti')+'. '+male('Bloccato')+': '+(B.length===1?'la persona 1 non ha dove andare.':'per '+B.length+' persone ci sono solo '+A.length+(A.length===1?' posto.':' posti.')));if(u)m(fine>=0&&nuovi===1);msg=''}
    zero();draw();
  })();
  /* prezzi */
  (function(){const h=$('#a13prezzi');let m=null;tavolo(h,CU,[0,1,2],()=>m&&m(true));m=missione(h,'certificato','Trova l\'assegnamento migliore e i numeri che lo dimostrano.')})();
  /* ungherese passo per passo */
  (function(){const h=$('#a13ungherese'),L=ungherese(CU),svg=tela(530,290,'Algoritmo ungherese passo per passo','37rem'),o=out();h.append(svg);passi(h,L.length-1,k=>{const q=L[k];svg.innerHTML=tavola(CU,q.yu,q.yv,q);const S=q.yu.concat(q.yv).reduce((a,b)=>a+b,0),fin=k===L.length-1;o.innerHTML=q.t+(k?' Somma: '+num(S)+'.':'')+(fin?' '+bene('Costo 12, somma 12: finito.'):'')},{ms:2600});h.append(o)})();
};
/* sfida: assegnamento con certificato */
LAB[13]=function(){
  const h=$('#lab13'),win=sfida(h,'prova','l\'ottimo con la sua prova'),caso=()=>{for(;;){const C=Array.from({length:3},()=>Array.from({length:3},()=>1+Math.floor(Math.random()*9))),K=perm(3).map(p=>costo(C,p)).sort((a,b)=>a-b),us=[];let g=0;C.forEach(r=>{let b=-1;r.forEach((c,v)=>{if(!us.includes(v)&&(b<0||c<r[b]))b=v});us.push(b);g+=r[b]});if(K[0]<K[1]&&g>K[0])return C}};
  const t=tavolo(h,caso(),null,win),nx=btn('Nuovi costi');nx.onclick=()=>t.nuovo(caso());h.append(riga(nx));
};
MAPPA[13]={c:'A ciascuno il suo',r:[{t:'Greedy',c:RED,v:['risparmia 1 oggi, paga C domani','nessuna garanzia']},{t:'Linear program',c:ORG,v:['frazioni permesse, ma mai usate','lo stesso problema come min-cost flow']},{t:'Augmenting path',c:BLUE,v:['alterna fuori e dentro, estremi liberi','se manca, il matching è massimo']},{t:'Prezzi',c:TEAL,v:['somma ≤ costo su ogni coppia','limite sotto per ogni assegnamento']},{t:'Hungarian',c:YEL,v:['cerca solo fra gli archi tight','bloccato: B + δ, A − δ']}]};
EX['13a']=()=>({q:'Due persone, due posti, costi \\(\\cc_{11} = 1\\), \\(\\cc_{12} = 2\\), \\(\\cc_{21} = 2\\), \\(\\cc_{22} = 30\\). Quanto paga l\'ingordo se sceglie prima la persona 1? E quanto costa l\'assegnamento migliore?',f:[{l:'ingordo',a:31,t:0},{l:'minimo',a:4,t:0}],h:'La persona 1 prende il posto 1. Che cosa resta alla 2?',s:'Ingordo \\(1 + 30 = 31\\). Migliore \\(2 + 2 = 4\\): quasi otto volte meno.'});
EX['13b']=()=>({q:'L\'albero ha \\(B = \\{e_1, e_2\\}\\) e \\(A = \\{p_1\\}\\). Gli slack verso i posti fuori dall\'albero sono: \\(e_1\\) con \\(p_2\\) 3, \\(e_1\\) con \\(p_3\\) 5, \\(e_2\\) con \\(p_2\\) 7, \\(e_2\\) con \\(p_3\\) 2. Quanto vale \\(\\del\\)? E di quanto sale la somma di tutti i numeri?',f:[{l:'δ',a:2,t:0},{l:'aumento',a:2,t:0}],h:'Due righe salgono, una colonna scende.',s:'\\(\\del = \\min(3, 5, 7, 2) = 2\\). La somma sale di \\(2 + 2 - 2 = 2\\), cioè \\(\\del (|B| - |A|)\\).'});
QZ['13a']=()=>[{q:'Un augmenting path ha 7 archi. Quanti di questi stanno nel matching prima di rovesciarlo, e quanti dopo?',o:['3 prima, 4 dopo','4 prima, 3 dopo','3 prima, 3 dopo','7 prima, 0 dopo'],a:0,e:'Comincia e finisce fuori dal matching: fuori, dentro, fuori, dentro, fuori, dentro, fuori. Rovesciando si guadagna una coppia.',h:'Il primo e l\'ultimo arco stanno dentro o fuori dal matching?'}];
QZ['13b']=()=>[{q:'I tuoi numeri rispettano tutti i vincoli e sommano a 20. Un collega ha un assegnamento che costa 23. Che cosa puoi dire?',o:['Il suo è il migliore','Hai sbagliato i numeri','Il migliore costa fra 20 e 23','Il migliore costa 20'],a:2,e:'Nessuno scende sotto 20, e a 23 ci si arriva. Per chiudere servono numeri con somma più alta, o un assegnamento più economico.',h:'La somma è un limite sotto. E un assegnamento qualsiasi che cosa limita?'}];
QZ['13']=()=>[
{q:'Mock d\'esame, in sostanza: quale insieme di archi è un matching?',o:['Un insieme in cui ogni vertice tocca almeno un arco','Un insieme in cui nessun vertice tocca più di un arco','Un insieme senza cicli','Un insieme che collega tutti i vertici'],a:1,e:'È perfetto se in più ogni vertice ne tocca esattamente uno. «Almeno uno» sarebbe un\'altra cosa, una copertura.',h:'Una persona può avere due posti?'},
{q:'L\'albero alternante parte da una persona libera e si blocca con \\(|A| = 4\\). Quante persone contiene?',o:['4','3','5','Dipende dal grafo'],a:2,e:'La radice, più una persona per ogni posto: \\(|B| = |A| + 1\\). Cinque persone che conoscono solo quattro posti.',h:'Ogni posto entra insieme a chi?'},
{q:'Perché, quando l\'algoritmo ungherese cambia i numeri, le coppie già fatte restano tight?',o:['Perché δ è sempre 1','Perché le coppie vengono ricalcolate','Perché i costi delle coppie sono nulli','Perché una coppia ha la persona e il posto o tutti e due nell\'albero o tutti e due fuori'],a:3,e:'Dentro: \\(+\\delta - \\delta = 0\\). Fuori: non cambia niente. In tutti e due i casi la somma resta uguale al costo.',h:'Guarda che cosa succede ai due estremi di una coppia.'},
{q:'Nel linear program del matching bipartito, che cosa fai se il risolutore restituisce una soluzione d\'angolo?',o:['Prendi gli archi con x = 1: è già un matching','Arrotondi le frazioni al numero più vicino','Ripeti con un seme diverso','Aggiungi il vincolo che x sia intero'],a:0,e:'Le soluzioni d\'angolo hanno solo 0 e 1. Non c\'è niente da arrotondare.',h:'Nella figura con la retta, dove stava il minimo?'},
{q:'Che cosa certifica che un perfect matching è di costo minimo?',o:['Che nessun augmenting path esiste','Che l\'ingordo costa di più','Che i suoi archi sono i più leggeri del grafo','Numeri ammissibili per cui tutti i suoi archi sono tight'],a:3,e:'Allora il suo costo è uguale alla somma dei numeri, sotto cui nessun assegnamento può andare. L\'assenza di augmenting path dice solo che le coppie sono il massimo numero.',h:'Serve un limite sotto che venga raggiunto.'}];
})();

/* Lezione 15: algoritmi online, ski rental, matching online */
(function(){
STELLE[15]=['stagioni','puntogiusto','dadi','schermo','meta','trappola','sfida|alg|avversario'];
const B=8,paga=(d,T,b)=>T<d?T:b+d-1;
/* matching massimo bipartito: A[u] = elenco delle risorse; restituisce la risorsa di ogni cliente */
const massimo=(A,n)=>{const R=Array(n).fill(-1),pr=(u,V)=>{for(const v of A[u])if(!V.has(v)){V.add(v);if(R[v]<0||pr(R[v],V)){R[v]=u;return true}}return false};A.forEach((_,u)=>pr(u,new Set()));const M=A.map(()=>-1);R.forEach((u,v)=>{if(u>=0)M[u]=v});return M};
INIT[15]=function(){
  /* una stagione di sci */
  (function(){
    const h=$('#a15sci');let T,g,fine,fila=0,mie;const svg=tela(560,196,'Giorni di sci e soldi spesi','36rem'),o=out(),n=btn('Noleggio, 1'),c=btn('Compro, 8'),s0=pieno('Nuova stagione');const nuova=()=>{T=1+Math.floor(Math.random()*20);g=[];mie=false;fine=false;svg.dataset.t=T};
    const passa=k=>{if(k==='c')mie=true;g.push(k);if(k==='c')while(g.length<T)g.push('-');if(g.length>=T){fine=true;const a=spesa(),r=a/Math.min(T,B);fila=r<2?fila+1:0;draw();if(fila>=3)m(true)}else draw()},spesa=()=>g.reduce((s,k)=>s+(k==='n'?1:k==='c'?B:0),0);n.onclick=()=>passa('n');c.onclick=()=>passa('c');s0.onclick=()=>{nuova();draw()};h.append(svg,riga(n,c,s0),o);const m=missione(h,'stagioni','Tre stagioni di fila senza arrivare al doppio del minimo.');
    function draw(){let s=tx(20,24,'giorno '+(fine?T:g.length+1),{s:18,a:'start',w:700,f:YEL})+tx(540,24,'speso: '+spesa(),{s:18,a:'end',w:700});for(let i=0;i<20;i++){const x=20+i*26,k=g[i];s+=rect(x,58,22,40,k==='n'?'#1d3a45':k==='c'?'#4a4a10':k==='-'?'#24401b':'#10181c',k==='n'?BLUE:k==='c'?YEL:k==='-'?GRN:!fine&&i===g.length?YEL:'#33404a',' rx="5"')+tx(x+11,83,k==='n'?1:k==='c'?8:k==='-'?0:'',{s:14,w:700})}if(fine)s+=line(20+T*26-2,46,20+T*26-2,110,RED,3)+lbl(clamp(20+T*26-2,60,500),126,'fine stagione',RED,{s:14});s+=tx(280,164,fine?'minimo possibile: '+Math.min(T,B)+(T<B?', sempre a noleggio':', comprando subito'):mie?'':'nevica ancora?',{s:16,f:fine?GRN:'#8b979e',w:fine?700:400});svg.innerHTML=s;n.disabled=c.disabled=fine;s0.disabled=!fine;const r=spesa()/Math.min(T,B);o.innerHTML=fine?T+(T===1?' giorno':' giorni')+': hai speso '+num(spesa())+', '+num(fe(r,2))+(r===1?' volte il minimo, cioè il minimo.':' volte il minimo.')+' '+(r<2?bene('Sotto il doppio.'):male('Il doppio o peggio.'))+' Di fila: '+fila+'.':'Oggi si scia. Noleggi o compri?'}
    nuova();draw();
  })();
  /* il giorno in cui comprare */
  (function(){
    const h=$('#a15giorno');let d=3;const svg=tela(560,268,'Rapporto fra spesa e minimo per ogni durata','36rem'),o=out();h.append(svg,cur('compro il giorno',1,16,1,d,v=>{d=v;draw(1)},v=>v),o);const m=missione(h,'puntogiusto','Trova il giorno che rende meno grave la stagione peggiore.');
    function draw(u){let s='',W=0,wt=1;for(let T=1;T<=20;T++){const r=paga(d,T,B)/Math.min(T,B);if(r>W+1e-9){W=r;wt=T}}const Y=v=>222-v*24;[1,2,4,6,8].forEach(v=>s+=line(48,Y(v),548,Y(v),v===2?'#55626a':'#1f272c',v===2?2:1.2,v===2?' stroke-dasharray="6 5"':'')+tx(40,Y(v)+5,v+' ×',{s:13.5,a:'end',f:v===2?'#fff':GRAY}));for(let T=1;T<=20;T++){const r=paga(d,T,B)/Math.min(T,B),x=52+(T-1)*24.8;s+=rect(x,Y(r).toFixed(1),19,(222-Y(r)).toFixed(1),T===wt?RED:T<d?BLUE:YEL,null,' rx="3" fill-opacity=".9"')+tx(x+9.5,240,T,{s:13,f:T===d?YEL:GRAY,w:T===d?700:400})}s+=tx(300,262,'giorni di sci',{s:14,f:GRAY})+lbl(clamp(52+(wt-1)*24.8+9.5,80,500),Y(W)-9,fe(W,2)+' ×',RED,{s:16,w:700});svg.innerHTML=s;
      o.innerHTML='La stagione peggiore dura '+num(wt)+(wt===1?' giorno':' giorni')+': paghi '+paga(d,wt,B)+' invece di '+Math.min(wt,B)+', '+num(fe(W,3))+' volte.'+(d===B?' '+bene('Meglio non si può: 2 − 1/8.'):d<B?' Hai comprato troppo presto.':' Hai comprato troppo tardi.');if(u)m(d===B)}
    draw();
  })();
  /* giorno di acquisto a caso */
  (function(){
    const h=$('#a15dadi');let w=[0,0,0,0,0,0,0,5];const s1=tela(280,236,'Pesi dei giorni di acquisto','18rem'),s2=tela(280,236,'Rapporto medio per ogni durata','18rem'),o=out(),b1=btn('Sempre il giorno 8'),b2=btn('Una moneta: 6 o 8'),b3=btn('Tutti uguali');b1.onclick=()=>{w=[0,0,0,0,0,0,0,5];draw(1)};b2.onclick=()=>{w=[0,0,0,0,0,5,0,5];draw(1)};b3.onclick=()=>{w=Array(8).fill(3);draw(1)};affianca(h,s1,s2);h.append(riga(b1,b2,b3),o);const m=missione(h,'dadi','Porta la durata peggiore sotto 1,6 volte il minimo.');toccabile(s1,k=>{const i=+k[1],l=+k[2];const q=w.slice();q[i]=q[i]===l?l-1:l;if(q.some(v=>v))w=q;draw(1)});
    function draw(u){const t=w.reduce((x,y)=>x+y,0),R=[];for(let T=1;T<=12;T++)R.push(w.reduce((e,q,i)=>e+q/t*paga(i+1,T,B),0)/Math.min(T,B));const W=Math.max(...R),wt=R.findIndex(r=>r>W-1e-9);let s=tx(144,20,'giorno di acquisto',{s:14.5,f:'#ccc'});for(let i=0;i<8;i++){for(let l=1;l<=5;l++)s+='<g class="tocca" data-t="d'+i+l+'">'+rect(10+i*33,204-l*32,29,28,l<=w[i]?YEL:'#10181c',l<=w[i]?null:'#33404a',' rx="4"')+'</g>';s+=tx(24.5+i*33,222,i+1,{s:14,f:GRAY})}s1.innerHTML=s;const Y=v=>204-(v-0)*78;s=tx(150,20,'volte il minimo, in media',{s:14.5,f:'#ccc'});[1,1.6,2].forEach(v=>s+=line(34,Y(v),274,Y(v),v===1.6?GRN:'#263036',v===1.6?2:1.2,v===1.6?' stroke-dasharray="6 4"':'')+tx(29,Y(v)+5,fe(v),{s:13,a:'end',f:v===1.6?GRN:GRAY}));R.forEach((r,i)=>{const y=Math.max(30,Y(r));s+=rect(37+i*19.8,y.toFixed(1),15.5,(204-y).toFixed(1),i===wt?RED:BLUE,null,' rx="2" fill-opacity=".85"')+tx(44.8+i*19.8,222,i+1,{s:12.5,f:GRAY})});s2.innerHTML=s;const pr=w.map((q,i)=>q?[i+1,q/t]:null).filter(Boolean);o.innerHTML='Durata peggiore: '+num(wt+1)+(wt?' giorni':' giorno')+', in media '+num(fe(W,3))+' volte il minimo.'+(W<1.6?' '+bene('Molto meglio di 1,875.')+' Il minimo teorico è 1,523.':W>1.875?' Peggio che comprare sempre il giorno 8.':'')+(pr.length===1?' Nessuna moneta: compri sempre il giorno '+pr[0][0]+'.':'');if(u)m(W<1.6)}
    draw();
  })();
  /* schermo */
  (function(){
    const h=$('#a15schermo'),C=6;let G,t=1;const svg=tela(560,214,'Pause fra i tocchi: schermo acceso, spento, riaccensioni','36rem'),o=out(),nx=btn('Altre pause');const pause=r=>{G=Array.from({length:10},()=>r()<.7?1+Math.floor(r()*3):5+Math.floor(r()*13))};nx.onclick=()=>{pause(Math.random);draw()};h.append(svg,cur('spegni dopo',0,18,1,t,v=>{t=v;draw(1)},v=>v+' s'),riga(nx),o);const m=missione(h,'schermo','Trova l\'attesa con la garanzia migliore.');
    function draw(u){const ac=G.map(g=>Math.min(g,t)),re=G.map(g=>g>t?C:0),al=G.reduce((s,_,i)=>s+ac[i]+re[i],0),op=G.reduce((s,g)=>s+Math.min(g,C),0),gar=t===0?null:(t+C)/Math.min(t,C);let s='';G.forEach((g,i)=>{const y=12+(i%5)*38,x=i<5?16:292,k=12.6;s+=rect(x,y+4,(g*k).toFixed(1),20,'#30383c',null,' rx="4"')+(ac[i]?rect(x,y+4,(ac[i]*k).toFixed(1),20,YEL,null,' rx="4"'):'')+(re[i]?punto(x+g*k+8,y+14,7,RED):punto(x+g*k+7,y+14,3.5,'#8b979e'))+tx(x+g*k+20,y+19,g,{s:13.5,f:GRAY,a:'start'})});svg.innerHTML=s;o.innerHTML='Qui: '+num(al)+' contro un minimo di '+num(op)+', '+fe(al/op,2)+' volte. Garanzia su qualunque sequenza: '+(gar===null?male('nessuna')+', con pause cortissime paghi 6 ogni volta.':num(fe(gar,2))+' volte.'+(t===C?' '+bene('La migliore.'):''));if(u)m(t===C)}
    pause(seme(5));draw();
  })();
  /* clienti e risorse */
  (function(){
    const h=$('#a15clienti'),n=4;let X=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));const svg=tela(560,266,'Tabella dei clienti e delle risorse accettate','36rem'),o=out(),z=btn('Svuota');z.onclick=()=>{X=X.map(r=>r.map(()=>false));draw(1)};h.append(svg,riga(z),o);const m=missione(h,'meta','Fai in modo che si possano servire tutti e quattro, ma l\'ingordo ne serva solo due.');toccabile(svg,k=>{const i=+k[1],j=+k[2];X[i][j]=!X[i][j];draw(1)});
    function draw(u){const A=X.map(r=>r.map((v,j)=>v?j:-1).filter(j=>j>=0)),us=[],G=A.map(a=>{const v=a.find(j=>!us.includes(j));if(v===undefined)return -1;us.push(v);return v}),O=massimo(A,n),g=G.filter(v=>v>=0).length,p=O.filter(v=>v>=0).length;let s='';for(let j=0;j<n;j++)s+=tx(196+j*78,24,'v'+pedice(j+1),{s:17,f:PUR,w:700});for(let i=0;i<n;i++){const y=38+i*56;s+=tx(84,y+31,'cliente '+(i+1),{s:15.5,f:BLUE,w:600});for(let j=0;j<n;j++){const x=160+j*78,on=X[i][j],gr=G[i]===j,op=O[i]===j;s+='<g class="tocca" data-t="k'+i+j+'">'+rect(x,y,72,48,gr?'#5a2650':on?'#22303a':'#0d1316',gr?PINK:on?'#5f7681':'#2b353a',' rx="8" stroke-width="'+(gr?3:1.6)+'"')+(op?punto(x+36,y+24,14,'none',' stroke="'+GRN+'" stroke-width="3"'):'')+(on?punto(x+36,y+24,5,gr?'#fff':'#b9c4c9'):'')+'</g>'}s+=tx(490,y+31,G[i]>=0?'v'+pedice(G[i]+1):A[i].length?'via':'·',{s:16,w:700,f:G[i]>=0?PINK:A[i].length?RED:GRAY})}svg.innerHTML=s;o.innerHTML='L\'ingordo ne serve '+num(g)+', chi sa tutto '+num(p)+'. '+(p?'Rapporto '+num(fe(g/p,2))+'.':'')+(p&&g/p===.5?' '+bene('Peggio di così non può andare.'):'');if(u)m(p===4&&g===2)}
    draw();
  })();
  /* tre algoritmi sulla trappola */
  (function(){
    const h=$('#a15classifica'),NN=[4,8,16,32,64,128],mem={};let k=1;const svg=tela(560,214,'Clienti serviti dai tre algoritmi','36rem'),o=out();h.append(svg,cur('clienti',0,NN.length-1,1,k,v=>{k=v;draw(1)},v=>NN[v]),o);const m=missione(h,'trappola','Trova quanti clienti bastano perché la scelta a caso scenda sotto il 55%.');
    /* risorse 0..h-1 comuni, h..n-1 una per ciascuno dei primi clienti */
    const prova=(n,md,r)=>{const H=n/2,us=new Uint8Array(n),rk=md===2?mescola([...Array(n).keys()],r):null;let s=0;for(let i=0;i<n;i++){let b=-1,c=0;for(let q=i<H?0:i-H;q<(i<H?H+1:i-H+1);q++){const v=q===H?H+i:q;if(us[v])continue;if(md===0){if(b<0)b=v}else if(md===1){if(r()*++c<1)b=v}else if(b<0||rk[v]<rk[b])b=v}if(b>=0){us[b]=1;s++}}return s/n},med=n=>mem[n]||(mem[n]=[0,1,2].map(md=>{const r=seme(77+n+md),R=Math.max(150,Math.round(6000/n));let s=0;for(let i=0;i<R;i++)s+=prova(n,md,r);return s/R}));
    function draw(u){const n=NN[k],R=med(n),e=1-1/Math.E,X=v=>172+v*340;let s=barre(12,30,340,[['greedy',R[0],PINK,''],['una libera a caso',R[1],ORG,''],['classifica, KVV',R[2],GRN,'']],1,{h:32,g:16,l:160,s:15});R.forEach((r,i)=>s+=tx(520,52+i*48,fe(r*100,1)+'%',{s:16,a:'end',w:700}));[[.5,'1/2','#fff'],[e,'1 − 1/e',TEAL]].forEach(([v,t,c])=>s+=line(X(v),18,X(v),176,c,2,' stroke-dasharray="6 5"')+tx(X(v),198,t,{s:15,f:c,w:700}));svg.innerHTML=s;o.innerHTML='Con '+n+' clienti la scelta a caso serve il '+num(fe(R[1]*100,1)+'%')+' dell\'ottimo, la classifica il '+num(fe(R[2]*100,1)+'%')+'.';if(u)m(R[1]<.55&&(k===0||med(NN[k-1])[1]>=.55))}
    draw();
  })();
};
/* sfida: l'avversario contro una regola segreta */
LAB[15]=function(){
  const h=$('#lab15'),win=sfida(h,'avversario','tre stagioni chiuse al momento giusto'),svg=tela(560,190,'Lo sciatore giorno per giorno','36rem'),o=out(),av=btn('Un altro giorno di neve'),fi=btn('La stagione finisce qui'),nx=pieno('Prossimo sciatore');let b,d,t,fine,fila=0,msg;const nuovo=()=>{b=4+Math.floor(Math.random()*7);d=2+Math.floor(Math.random()*(b+2));t=1;fine=false;msg='Primo giorno: ha noleggiato.';svg.dataset.d=d};
  av.onclick=()=>{t++;msg=t===d?'Giorno '+t+': '+male('ha comprato!'):t<d?'Giorno '+t+': noleggia ancora.':'Giorno '+t+': usa i suoi sci, gratis.';if(t>=18)return chiudi();draw()};const chiudi=()=>{fine=true;const a=paga(d,t,b),op=Math.min(t,b),r=a/op,s=2-1/b;if(r>=s-1e-9){fila++;msg=bene('Preso.')+' Paga '+a+' invece di '+op+': '+num(fe(r,2))+' volte, almeno '+fe(s,2)+'.'}else{fila=0;msg=male('Gli è andata bene.')+' Paga '+a+' invece di '+op+': '+num(fe(r,2))+' volte, meno di '+fe(s,2)+'. '+(t<d?'Non aveva ancora comprato.':'Hai aspettato troppo dopo l\'acquisto.')}draw();if(fila>=3)win()};fi.onclick=chiudi;nx.onclick=()=>{nuovo();draw()};h.append(svg,riga(av,fi,nx),o);
  function draw(){let s=tx(20,26,'comprare costa '+b,{s:17,a:'start',w:700,f:YEL})+tx(540,26,'turni vinti di fila: '+Math.min(fila,3)+' su 3',{s:15.5,a:'end',f:'#ccc'});for(let i=1;i<=18;i++){const x=20+(i-1)*29,v=i<=t;s+=rect(x,58,25,46,!v?'#10181c':i<d?'#1d3a45':i===d?'#4a4a10':'#24401b',!v?'#2b353a':i<d?BLUE:i===d?YEL:GRN,' rx="5" stroke-width="'+(i===t?3:1.6)+'"')+(v?tx(x+12.5,87,i<d?1:i===d?b:0,{s:15,w:700}):'')+tx(x+12.5,122,i,{s:13,f:GRAY})}s+=tx(280,164,'finora lui ha speso '+paga(d,t,b)+', il minimo sarebbe '+Math.min(t,b),{s:16,f:'#ddd'});svg.innerHTML=s;av.disabled=fi.disabled=fine;nx.disabled=!fine;o.innerHTML=msg}
  nuovo();draw();
};
MAPPA[15]={c:'Decidere al buio',r:[{t:'Competitive ratio',c:YEL,v:['ALG ≤ ρ · OPT su ogni input','OPT conosce il futuro']},{t:'Ski rental',c:BLUE,v:['noleggia B − 1 giorni, poi compra','2 − 1/B, il meglio senza monete']},{t:'Giorno a caso',c:ORG,v:['più probabile più avanti','in media meno di e/(e − 1)']},{t:'Lo schermo',c:TEAL,v:['ogni pausa è una stagione di sci','spegni quando hai speso B']},{t:'Matching online',c:PINK,v:['greedy: metà dell\'ottimo','una classifica a caso: 1 − 1/e']}]};
EX['15a']=()=>({q:'Comprare costa \\(B = 10\\). Usi il miglior algoritmo deterministico e scii 14 giorni. Quanto spendi? E qual è il rapporto con il minimo possibile?',f:[{l:'spesa',a:19,t:0},{l:'rapporto',a:1.9,t:.001}],h:'Nove giorni a noleggio, poi compri.',s:'\\(9 + 10 = 19\\). Il minimo era comprare subito, 10. Rapporto \\(1{,}9 = 2 - 1/10\\).'});
EX['15b']=()=>({q:'Con \\(B = 8\\) lanci una moneta: metà delle volte compri il giorno 6, metà il giorno 8. Se scii 6 giorni, quanto spendi in media? E se ne scii 20?',f:[{l:'6 giorni',a:9.5,t:0},{l:'20 giorni',a:14,t:0}],h:'Comprare il giorno 6 costa \\(5 + 8\\). Se compri l\'8 ma scii solo 6 giorni, quanto noleggi?',s:'Sei giorni: \\(\\tfrac12 \\cdot 13 + \\tfrac12 \\cdot 6 = 9{,}5\\). Venti: \\(\\tfrac12 \\cdot 13 + \\tfrac12 \\cdot 15 = 14\\), cioè \\(14/8 = 1{,}75\\).'});
QZ['15a']=()=>[{q:'Comprare costa 10. Uno sciatore compra sempre il giorno 5. Quale durata sceglie l\'avversario, e quanto vale il rapporto?',o:['20 giorni, 1,4','5 giorni, 2,8','4 giorni, 1','10 giorni, 1,4'],a:1,e:'Paga \\(4 + 10 = 14\\) per cinque giorni che costavano 5.',h:'L\'avversario chiude appena lo sciatore ha comprato.'}];
QZ['15b']=()=>[{q:'Se l\'avversario potesse vedere il risultato della tua moneta prima di chiudere la stagione, che garanzia resterebbe?',o:['Ancora 1,58','Nessuna','Esattamente 1','Quella deterministica, \\(2 - 1/B\\) al meglio'],a:3,e:'Per lui saresti una regola fissa, e contro una regola fissa ottiene sempre almeno \\(2 - 1/B\\). La moneta serve solo se resta nascosta.',h:'Se conosce l\'esito, che differenza c\'è fra te e chi compra un giorno fissato?'}];
QZ['15']=()=>[
{q:'Mock d\'esame, in sostanza: qual è il miglior algoritmo deterministico per ski rental visto a lezione?',o:['Comprare il primo giorno','Noleggiare per B − 1 giorni e comprare il giorno B, se si scia ancora','Noleggiare per B/2 giorni, poi comprare','Lanciare una moneta ogni mattina'],a:1,e:'È \\((2 - 1/B)\\)-competitive, e nessun algoritmo senza monete fa meglio.',h:'Quando i soldi spesi a noleggio pareggiano quasi il prezzo.'},
{q:'Che cosa significa che un algoritmo online è 2-competitive?',o:['Che paga in media il doppio dell\'ottimo','Che batte due altri algoritmi','Che su ogni input paga al massimo il doppio di chi conosce il futuro, più una costante','Che sbaglia una volta su due'],a:2,e:'È una garanzia nel caso peggiore, senza nessuna ipotesi su quanto siano probabili gli input.',h:'«Per ogni σ».'},
{q:'Perché l\'ingordo, nel matching online, serve sempre almeno metà dell\'ottimo?',o:['Perché ogni sua coppia può rovinare al massimo due coppie dell\'ottimo','Perché sceglie a caso','Perché i clienti sono pari','Perché l\'ottimo non può superare n/2'],a:0,e:'Una coppia occupa un cliente e una risorsa, e ciascuno dei due stava al massimo in una coppia dell\'ottimo.',h:'Quanti vertici occupa una coppia?'},
{q:'In che cosa KVV è diverso dal dare a ogni cliente una risorsa libera a caso?',o:['Guarda i clienti futuri','Tira una moneta in più per ogni cliente','Scarta i clienti con poche scelte','Tira a sorte una classifica una volta sola, e la usa per tutti'],a:3,e:'La scelta a caso ogni volta scende verso 1/2; la classifica comune resta sopra \\(1 - 1/e\\).',h:'Quante volte si usa il caso?'},
{q:'Riaccendere uno schermo costa come tenerlo acceso 30 secondi. Dopo quanto conviene spegnerlo, senza sapere niente delle pause?',o:['Subito','Dopo un\'ora','Dopo circa 30 secondi','Mai'],a:2,e:'Quando il consumo da acceso ha pareggiato il costo di riaccensione: così non superi mai il doppio dell\'ottimo.',h:'È uno ski rental con \\(B = 30\\).'}];
})();

/* Ripasso finale: il mock d'esame, i tempi in fila, le definizioni, la banca di affermazioni vero o falso */
(function(){
STELLE[115]=['soglia','mock','riconosci','fila','carte','sfida|alg|esame'];
/* banca di affermazioni: argomento, testo, vera?, perché */
const T115={gr:['Tempi, grafi e giri','1, 2'],rc:['Reti a caso ed expander','3, 4'],mc:['Tagli e passeggiate','5, 6'],im:['Controlli e impronte','7, 8'],mv:['Moltiplicare in fretta','9'],gd:['Greedy e viaggi','10'],st:['Streaming','11-12'],mt:['Matching e costi','13'],on:['Algoritmi online','15']};
const B115=[
['gr','Se un algoritmo è \\(O(\\nn^3)\\) e \\(\\nn\\) raddoppia, il lavoro si moltiplica per circa 8.',1,'\\(2^3 = 8\\).'],
['gr','Un algoritmo \\(O(\\nn \\log \\nn)\\) è più veloce di uno \\(O(\\nn^2)\\) per qualunque \\(\\nn\\), anche piccolo.',0,'La notazione O dice che cosa succede quando \\(\\nn\\) cresce. Su input piccoli possono contare di più le costanti.'],
['gr','In un grafo il numero di vertici di grado dispari è sempre pari.',1,'La somma dei gradi è il doppio degli archi, quindi è pari: i gradi dispari devono essere in numero pari.'],
['gr','Un grafo connesso con esattamente due vertici di grado dispari è Eulerian.',0,'Si può tracciare senza staccare la penna, ma non si torna alla partenza. Per un Eulerian tour tutti i gradi devono essere pari.'],
['gr','Un grafo in cui tutti i vertici hanno grado pari è sempre Eulerian.',0,'Deve anche essere connesso: due triangoli separati hanno tutti i gradi uguali a 2.'],
['gr','La somma dei gradi di tutti i vertici è uguale al numero degli archi.',0,'È il doppio: ogni arco viene contato da entrambi i suoi estremi.'],
['gr','Un grafo Eulerian può avere un vertice di grado 6.',1,'Sei è pari: ci si passa tre volte.'],
['gr','Un path può passare due volte dallo stesso vertice, se usa archi diversi.',0,'In un path i vertici sono tutti diversi. Se si ripetono è un walk.'],
['gr','Provare tutti i sottoinsiemi di 40 oggetti costa circa mille volte più che con 30.',1,'\\(2^{10} = 1024\\).'],
['rc','In \\(G(\\nn, \\prb)\\) tre vertici fissati formano un triangolo con probabilità \\(\\prb^3\\).',1,'Tre archi indipendenti, ciascuno presente con probabilità \\(\\prb\\).'],
['rc','In \\(G(\\nn, \\prb)\\) il numero atteso di archi è \\(\\prb\\,\\nn^2\\).',0,'Le coppie sono \\(\\nn(\\nn-1)/2\\), quindi è \\(\\prb\\,\\nn(\\nn-1)/2\\).'],
['rc','Con \\(\\prb = 2/\\nn\\) e \\(\\nn\\) grande, \\(G(\\nn, \\prb)\\) è quasi sempre connesso.',0,'C\'è una giant component, ma restano molti vertici isolati. Per la connessione serve \\(\\prb\\) vicino a \\(\\ln \\nn/\\nn\\).'],
['rc','Con \\(\\prb = 1/(2\\nn)\\) la componente più grande ha dimensione dell\'ordine di \\(\\log \\nn\\).',1,'Sotto la soglia \\(1/\\nn\\) ci sono solo gruppetti.'],
['rc','Con \\(\\prb \\ge 3 \\ln \\nn/\\nn\\) e \\(\\nn\\) grande, \\(G(\\nn, \\prb)\\) è connesso con alta probabilità.',1,'È il teorema della lezione 3.'],
['rc','Un path molto lungo è un 0,5-vertex expander.',0,'La prima metà ha un solo vicino esterno: la sua espansione è \\(2/\\nn\\).'],
['rc','In un \\(\\al\\)-expander, con \\(\\al\\) fisso, il diametro è al massimo dell\'ordine di \\(\\log \\nn\\).',1,'A ogni passo il gruppo dei raggiunti cresce almeno di un fattore \\(1 + \\al\\).'],
['rc','La conductance di un gruppo divide gli archi che escono per il numero dei suoi vertici.',0,'Divide per la somma dei gradi, il volume. Il numero di vertici è al denominatore della vertex expansion.'],
['rc','Il grafo completo ha vertex expansion almeno 1.',1,'Un gruppo con al massimo metà dei vertici ha come vicini tutti gli altri, che sono almeno altrettanti.'],
['mc','Se un algoritmo trova un minimum cut con probabilità \\(1/\\nn^2\\), ripeterlo \\(100\\,\\nn^2\\) volte e tenere il taglio più piccolo lo trova quasi certamente.',1,'La probabilità di fallire sempre è circa \\(e^{-100}\\).'],
['mc','Ripetendo Karger molte volte, conviene riportare il taglio uscito più spesso.',0,'Quello giusto può uscire raramente. Ma riconoscerlo è facile: è il più piccolo.'],
['mc','Su un grafo con 10 vertici, una corsa di Karger trova un minimum cut con probabilità almeno 1/45.',1,'\\(\\frac{2}{10 \\cdot 9} = \\frac{1}{45}\\).'],
['mc','Il minimum cut non è mai più grande del grado più piccolo.',1,'Isolare il vertice con meno archi è già un taglio.'],
['mc','Quando sbaglia, l\'algoritmo di Karger può restituire un taglio più piccolo del minimo.',0,'Restituisce sempre un taglio vero del grafo, quindi mai più piccolo del minimo.'],
['mc','Se la passeggiata a caso per 2-SAT non trova una soluzione, allora la soluzione non esiste.',0,'Può essere stata solo sfortuna. L\'errore è da una parte sola: quando trova, è sicuro; quando non trova, no.'],
['mc','Dopo \\(\\nn\\) passi a caso su una retta, la distanza tipica dalla partenza è dell\'ordine di \\(\\sqrt{\\nn}\\).',1,'La varianza cresce di 1 a ogni passo, quindi la deviazione standard è \\(\\sqrt{\\nn}\\).'],
['mc','Per 2-SAT non si conosce nessun algoritmo che finisca in tempo polinomiale.',0,'Il grafo delle implicazioni lo risolve in tempo \\(O(\\nn + \\mm)\\). È 3-SAT il problema difficile.'],
['mc','Per 3-SAT la passeggiata a caso dà un algoritmo polinomiale.',0,'Dà circa \\((4/3)^{\\nn}\\): molto meglio di \\(2^{\\nn}\\), ma sempre esponenziale.'],
['im','Se \\(\\mA = \\mB\\mC\\), l\'algoritmo di Freivalds può dire «diversi» per sfortuna.',0,'Se sono uguali, \\(\\mA\\zz = \\mB(\\mC\\zz)\\) per ogni \\(\\zz\\). Sbaglia solo nell\'altro verso.'],
['im','Dieci controlli di Freivalds indipendenti, con vettori di zeri e uno, si lasciano sfuggire un errore con probabilità al massimo 1/1024.',1,'\\((1/2)^{10} = 1/1024\\).'],
['im','Un controllo di Freivalds su matrici \\(\\nn \\times \\nn\\) costa \\(O(\\nn^2)\\).',1,'Sono tre prodotti matrice per vettore.'],
['im','Due polinomi diversi in una sola variabile, di grado al massimo \\(\\dd\\), hanno lo stesso valore in al massimo \\(\\dd\\) punti.',1,'La loro differenza ha grado al massimo \\(\\dd\\) e non è sempre zero.'],
['im','Due testi diversi possono avere la stessa impronta.',1,'Capita di rado, ma capita: per questo l\'errore non è zero.'],
['im','In un grafo bipartito con più perfect matching, i segni del determinante possono cancellarli e renderlo il polinomio nullo.',0,'Matching diversi usano variabili diverse: sono monomi diversi e non si cancellano.'],
['im','Il teorema di Tutte vale solo per i grafi bipartiti.',0,'Vale per qualsiasi grafo: è proprio il motivo per cui servono i segni nella matrice.'],
['im','Se il determinante, calcolato con numeri a caso, viene diverso da zero, un perfect matching esiste di sicuro.',1,'Un polinomio nullo dà sempre zero. L\'errore è possibile solo quando esce zero.'],
['im','Un polinomio non nullo di grado totale 5, calcolato in un punto con coordinate a caso fra 100 numeri, dà zero con probabilità al massimo 5%.',1,'Schwartz e Zippel: \\(\\dd/|\\Ss| = 5/100\\).'],
['mv','Per numeri molto lunghi, la moltiplicazione in colonna è il metodo più veloce che si conosca.',0,'Karatsuba la batte dal 1960, e oggi ce ne sono di più veloci ancora.'],
['mv','Karatsuba riduce un prodotto a tre prodotti di numeri lunghi la metà.',1,'Quattro diventano tre: il pezzo di mezzo si ricava per differenza.'],
['mv','Con tre prodotti lunghi la metà a ogni livello, il tempo è circa \\(\\nn^{1{,}585}\\).',1,'\\(\\log_2 3 \\approx 1{,}585\\).'],
['mv','Strassen moltiplica due matrici a blocchi con 8 prodotti, ma con meno addizioni.',0,'Il contrario: 7 prodotti e più addizioni, 18.'],
['mv','Si conosce un algoritmo che moltiplica due matrici \\(\\nn \\times \\nn\\) in tempo \\(O(\\nn^2)\\).',0,'Nessuno sa se esiste. Il record è poco sotto \\(\\nn^{2{,}372}\\).'],
['mv','Se \\(\\mA\\) è la matrice di adiacenza, la somma della diagonale di \\(\\mA^3\\) divisa per 6 è il numero dei triangoli.',1,'Ogni triangolo è un giro di tre passi, contato da tre partenze e in due versi.'],
['mv','La casella \\((i, i)\\) di \\(\\mA^2\\) è il grado di \\(i\\).',1,'Andata e ritorno su ciascuno dei suoi archi.'],
['mv','Con la moltiplicazione veloce si trovano le distanze fra tutte le coppie di un grafo senza pesi in meno di \\(\\nn^3\\).',1,'È l\'algoritmo di Seidel: \\(O(\\nn^{\\omega} \\log \\nn)\\).'],
['gd','Kruskal esamina gli archi dal più leggero, e prende quelli che non chiudono un ciclo.',1,'Alla fine è uno spanning tree di peso minimo.'],
['gd','Con qualsiasi insieme di monete, dare sempre la più grande possibile usa il minor numero di monete.',0,'Con monete da 1, 3 e 4, per fare 6 l\'ingordo ne usa tre (4, 1, 1) invece di due (3, 3).'],
['gd','Se i pesi degli archi sono tutti diversi, il minimum spanning tree è uno solo.',1,'Con due alberi minimi diversi si potrebbe scambiare un arco e fare meglio.'],
['gd','Il minimum spanning tree non pesa mai più del tour più corto.',1,'Togliendo un arco al tour resta uno spanning tree.'],
['gd','Il double tree garantisce al massimo \\(2 \\cdot \\opt\\) anche se le distanze non rispettano la triangle inequality.',0,'È la triangle inequality a garantire che le scorciatoie non allunghino.'],
['gd','Christofides aggiunge all\'albero un matching di costo minimo fra i vertici di grado dispari.',1,'Così tutti i gradi diventano pari ed esiste un Eulerian tour.'],
['gd','Christofides trova sempre il tour più corto.',0,'Garantisce al massimo \\(3/2\\) dell\'ottimo.'],
['gd','I vertici di grado dispari di uno spanning tree possono essere in numero dispari.',0,'Vale per ogni grafo: sono sempre in numero pari. Per questo si possono accoppiare tutti.'],
['gd','Quattro città su una strada dritta, ai chilometri 0, 3, 7 e 12: il tour più corto è lungo 24.',1,'Andata e ritorno: \\(2 \\cdot 12\\).'],
['st','Con le monete si può contare esattamente quanti elementi diversi ci sono, usando pochissima memoria.',0,'Per il valore esatto serve comunque memoria grande. Bisogna accettare le monete e anche l\'approssimazione.'],
['st','Per usare la disuguaglianza di Markov bisogna conoscere la varianza.',0,'Bastano la media e il fatto che la variabile non sia negativa. La varianza serve a Chebyshev.'],
['st','Per Chebyshev, allontanarsi dalla media di almeno 3 deviazioni standard ha probabilità al massimo 1/9.',1,'\\(1/\\lam^2\\) con \\(\\lam = 3\\).'],
['st','Prendere la mediana di molte stime indipendenti, ciascuna giusta due volte su tre, rende l\'errore esponenzialmente raro.',1,'Perché la mediana sbagli devono sbagliare almeno metà delle stime. Lo dice Chernoff.'],
['st','La media di \\(k\\) stime indipendenti ha la stessa varianza di una sola.',0,'È \\(k\\) volte più piccola.'],
['st','Esiste un algoritmo deterministico che stima il numero di elementi diversi con pochissima memoria.',0,'Senza monete non si può nemmeno approssimare bene.'],
['st','Se lo stesso elemento arriva mille volte, la stima degli elementi diversi non cambia.',1,'La hash dà sempre lo stesso valore: le ripetizioni sono invisibili.'],
['st','Per dimezzare l\'errore \\(\\eps\\) serve circa il quadruplo della memoria.',1,'La memoria cresce come \\(1/\\eps^2\\).'],
['mt','Un matching è un insieme di archi in cui nessun vertice compare due volte.',1,'È la definizione.'],
['mt','Un matching a cui non si può aggiungere nessun arco ha il massimo numero di coppie.',0,'È solo maximal. Un augmenting path può ancora allungarlo, rovesciando qualche coppia.'],
['mt','Un augmenting path ha sempre un numero dispari di archi.',1,'Comincia e finisce con un arco fuori dal matching, e i due tipi si alternano.'],
['mt','Se non esiste nessun augmenting path, il matching ha il massimo numero di coppie.',1,'È il lemma della lezione 13.'],
['mt','Dare a ognuno, a turno, il posto libero più economico porta sempre al costo totale minimo.',0,'L\'ultimo può restare con un posto carissimo.'],
['mt','Nell\'algoritmo ungherese, la somma dei prezzi non supera mai il costo di un perfect matching.',1,'Ogni arco costa almeno la somma dei due prezzi ai suoi estremi.'],
['mt','Quando l\'algoritmo ungherese cambia i prezzi, le coppie già fatte possono smettere di essere tight.',0,'Un estremo sale e l\'altro scende della stessa quantità, oppure nessuno dei due cambia.'],
['mt','Il linear program dell\'assegnazione ha sempre una soluzione ottima senza frazioni.',1,'Per questo si può risolvere con numeri qualsiasi e trovare comunque un matching.'],
['mt','Un grafo con 7 vertici può avere un perfect matching.',0,'I vertici vanno a coppie: devono essere in numero pari.'],
['on','Senza costante additiva, nessun algoritmo deterministico per ski rental ha una competitive ratio migliore di \\(2 - 1/B\\).',1,'L\'avversario chiude la stagione il giorno in cui compri.'],
['on','Comprare gli sci il primo giorno è 2-competitive, senza costante additiva.',0,'Se la stagione finisce subito paghi \\(B\\) invece di 1: il rapporto è \\(B\\).'],
['on','Scegliendo a caso il giorno di acquisto si può scendere, in media, sotto 1,6 volte l\'ottimo.',1,'La ricetta migliore sta sotto \\(\\frac{e}{e-1} \\approx 1{,}58\\).'],
['on','La garanzia di un algoritmo online con le monete vale anche se l\'avversario vede l\'esito dei lanci.',0,'Per lui diventeresti una regola fissa.'],
['on','Nel matching online, l\'ingordo serve sempre almeno metà dell\'ottimo.',1,'Ogni sua coppia rovina al massimo due coppie dell\'ottimo.'],
['on','L\'algoritmo di Karp, Vazirani e Vazirani estrae una nuova classifica per ogni cliente.',0,'Una sola, all\'inizio, uguale per tutti.'],
['on','Per definire la competitive ratio bisogna sapere quanto sono probabili i diversi input.',0,'Vale per ogni input, senza nessuna ipotesi di probabilità.'],
['on','Comprare costa 10 e scii 9 giorni: il miglior algoritmo deterministico spende quanto l\'ottimo.',1,'Noleggia nove giorni, spende 9, e il minimo era 9.']
];
const memo=k=>{try{return localStorage.getItem(k)}catch(e){return null}},salva=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const punti=v=>fe(v,1).replace('-','−');
/* una riga con un'affermazione e i pulsanti Vero e Falso; fine() la chiude e restituisce i punti */
function riga2(host,[testo,vera,perche],on){
  const r=el('div','vfr'),p=el('p','',testo),b=el('div','vfb'),w=el('p','vfw'),V=btn('Vero',true),F=btn('Falso',true);let v=null,chiusa=false;w.hidden=true;b.append(V,F);r.append(p,b,w);r.dataset.v=vera?1:0;host.append(r);
  const metti=x=>{v=x;press(V,v===true);press(F,v===false)};V.onclick=()=>{if(chiusa)return;metti(v===true?null:true);if(on)on()};F.onclick=()=>{if(chiusa)return;metti(v===false?null:false);if(on)on()};metti(null);
  return {metti,get v(){return v},apri(){chiusa=false;metti(null);r.classList.remove('ok','ko');[V,F].forEach(x=>{x.disabled=false;x.classList.remove('giu','sba')});w.hidden=true},
    fine(){const g=v===null?0:v===!!vera?.5:-.5;chiusa=true;V.disabled=F.disabled=true;(vera?V:F).classList.add('giu');if(g<0)(vera?F:V).classList.add('sba');r.classList.add(g>0?'ok':g<0?'ko':'bi');w.innerHTML='<b>'+(g>0?'Giusto.':g<0?'No.':'In bianco.')+'</b> '+perche;w.hidden=false;renderMath(w);return g}}}
/* disegni del mock */
const pal=(x,y)=>punto(x,y,5.5,'#fff'),casaSvg=()=>{const P=[[75,14],[20,62],[130,62],[20,168],[130,168]],E=[[0,1],[0,2],[1,2],[1,3],[2,4],[1,4],[2,3],[3,4]];return '<svg viewBox="0 0 150 182" role="img" aria-label="La casetta: un quadrato con le due diagonali e il tetto" style="width:9.5rem;max-width:60%">'+E.map(([a,b])=>line(P[a][0],P[a][1],P[b][0],P[b][1],BLUE,2.4)).join('')+P.map(p=>pal(p[0],p[1])).join('')+'</svg>'},
  taglioSvg=()=>{const P=[[14,70],[88,70],[126,16],[126,124],[224,16],[224,124],[262,70],[336,70]],E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3],[2,4],[3,5],[4,5],[4,6],[5,6],[4,7],[5,7],[6,7]];return '<svg viewBox="0 0 350 140" role="img" aria-label="Due gruppi di quattro vertici tutti uniti fra loro, collegati da due archi" style="width:22rem;max-width:100%">'+E.map(([a,b])=>line(P[a][0],P[a][1],P[b][0],P[b][1],BLUE,2.4)).join('')+P.map(p=>pal(p[0],p[1])).join('')+'</svg>'};
const NOS='<b>Lezione senza slide qui.</b> Risposta ricavata dai manuali.';
const MOCK=[
{t:'vf',l:'2',q:'Guarda il grafo e segna ogni affermazione.',d:casaSvg,v:[['Non è Eulerian, perché ha un numero pari di vertici di grado dispari.',0,'Non è Eulerian, ma il motivo non regge: quel numero è pari in ogni grafo.'],['Non è Eulerian, perché ha un numero dispari di vertici di grado dispari.',0,'I vertici di grado dispari sono due, quelli in basso. In numero dispari non possono mai essere.'],['È Eulerian, perché ha un numero pari di vertici di grado dispari.',0,'Dovrebbe averne zero.'],['È Eulerian, perché ha qualche vertice di grado dispari.',0,'Ne basta uno di grado dispari per escluderlo.']]},
{t:'ap',l:'3',q:'In \\(G(\\nn, \\prb)\\) prendi tre vertici distinti u, v, w. Con quale probabilità ci sono sia l\'arco uv sia l\'arco vw?',m:'\\(\\prb^2\\). The two edges are present independently, each with probability \\(\\prb\\).'},
{t:'sn',l:'4',a:false,q:'Un path su \\(\\nn\\) vertici è un 0,5-vertex expander? YES o NO, e una frase di spiegazione.',m:'NO. Let \\(\\Ss\\) be the first half of the path: it has about \\(\\nn/2\\) vertices but only one neighbour outside, so its expansion is about \\(2/\\nn\\), which is below 0.5 for large \\(\\nn\\).',n:'Per la precisione, da 6 vertici in su.'},
{t:'ap',l:'8, 13',q:'Scrivi la definizione di <em>matching</em>.',m:'A matching in a graph \\(G = (V, E)\\) is a set of edges \\(\\Mt \\subseteq E\\) such that no two edges of \\(\\Mt\\) share a vertex.'},
{t:'ar',l:'13',q:'Il matching ha due archi, in rosa. Tocca gli archi di un augmenting path che porti a tre.'},
{t:'ap',l:'15',q:'Descrivi il miglior algoritmo deterministico per ski rental.',m:'Rent for the first \\(B - 1\\) days. If we are still skiing on day \\(B\\), buy the skis. Its cost is at most \\((2 - 1/B)\\) times the optimum.'},
{t:'ap',l:'',no:1,q:'Ski rental con una previsione sul numero di giorni: scrivi il compromesso fra <em>consistency</em>, cioè la garanzia quando la previsione è giusta, e <em>robustness</em>, cioè la garanzia quando è sbagliata.',m:'For a trust parameter \\(\\lam \\in (0, 1)\\): if the prediction is at least \\(B\\), buy on day \\(\\lceil \\lam B \\rceil\\), otherwise on day \\(\\lceil B/\\lam \\rceil\\). The algorithm is \\((1 + \\lam)\\)-consistent and \\((1 + 1/\\lam)\\)-robust.'},
{t:'vf',l:'10',q:'Che rapporto c\'è fra metric TSP e graphical TSP?',n:'Qui <em>graphical</em> vuol dire: è dato un grafo, e si cerca il giro più corto che visita tutti, anche ripassando. La lezione che lo definisce, la 14, manca dalle slide: se la definizione vista in aula è un\'altra, la prima risposta può cambiare.',v:[['Metric TSP è un caso particolare di graphical TSP.',1,'È il caso di un grafo completo con distanze che rispettano la triangle inequality: lì ripassare non serve mai.'],['Graphical TSP si riduce a metric TSP con la metric closure del grafo.',1,'Si mette fra ogni coppia la distanza più corta nel grafo, e quella rispetta la triangle inequality.'],['Christofides risolve metric TSP ma non graphical TSP.',0,'Con la metric closure vale per entrambi.'],['Christofides risolve graphical TSP ma non metric TSP.',0,'Nasce proprio per metric TSP. In entrambi i casi approssima, entro 3/2.']]},
{t:'ap',l:'',no:1,q:'Descrivi il <em>Laplace mechanism</em>, per pubblicare un dato con <em>differential privacy</em>: chi legge non deve capire se una singola persona era nei dati.',m:'To release \\(f(D)\\), publish \\(f(D) + Z\\), where \\(Z\\) is Laplace noise with mean 0 and scale \\(\\Delta/\\eps\\). Here \\(\\Delta\\) is the sensitivity of \\(f\\): the largest change of \\(f\\) when one person\'s data changes. The output is \\(\\eps\\)-differentially private.'},
{t:'nu',l:'5',q:'Quanti archi ha un minimum cut di questo grafo?',d:taglioSvg,f:[['archi',2]],s:'I due archi orizzontali separano i due gruppi. Con uno solo non si può: ogni gruppo è unito da tre archi per vertice, e fra i gruppi ci sono due strade separate.'},
{t:'vf',l:'5',q:'Un algoritmo restituisce sempre un taglio, e con probabilità \\(1/\\nn^2\\) è minimo. Si può usare per trovare un minimum cut con probabilità 0,99?',v:[['No, per grafi grandi \\(1/\\nn^2\\) è troppo piccolo.',0,'Si ripete: \\(100\\,\\nn^2\\) è ancora polinomiale.'],['Sì, si ripete \\(100\\,\\nn^2\\) volte e si tiene il taglio uscito più spesso.',0,'Il minimo può uscire raramente, e un taglio sbagliato più spesso.'],['Sì, si ripete \\(100\\,\\nn^2\\) volte e si tiene il taglio più piccolo.',1,'Si fallisce con probabilità circa \\(e^{-100}\\).'],['No, per un altro motivo.',0,'Si può: vedi sopra.']]},
{t:'vf',l:'6',q:'Passeggiata a caso su una retta: una moneta decide se fare un passo avanti o indietro. Per \\(\\nn\\) grande, la distanza tipica dalla partenza dopo \\(\\nn\\) passi è circa…',v:[['\\(C\\sqrt{\\nn}\\)',1,'La varianza è \\(\\nn\\), quindi la deviazione standard è \\(\\sqrt{\\nn}\\).'],['\\(C\\,\\nn\\)',0,'Servirebbero quasi tutti i passi dalla stessa parte.'],['\\(C \\log \\nn\\)',0,'Troppo poco: i passi non si compensano così bene.'],['una costante, che non dipende da \\(\\nn\\)',0,'La distanza tipica cresce senza limite.']]},
{t:'ap',l:'7',q:'Tre matrici \\(\\nn \\times \\nn\\): A, B, C. In una frase, come controlli in fretta con un algoritmo randomizzato che AB = C?',m:'Pick a random vector \\(\\zz\\) with entries 0 or 1, compute \\(A(B\\zz)\\) and \\(C\\zz\\) in \\(O(\\nn^2)\\) time, and accept if they are equal; repeat a few times to make the error small.'},
{t:'vf',l:'9',q:'Quali affermazioni sulla moltiplicazione sono corrette?',v:[['Per numeri lunghi il miglior algoritmo conosciuto è quello in colonna, \\(O(\\nn^2)\\).',0,'Karatsuba: \\(O(\\nn^{1{,}585})\\), e non è nemmeno il migliore.'],['Per due matrici il miglior algoritmo conosciuto è la definizione, \\(O(\\nn^3)\\).',0,'Strassen: \\(O(\\nn^{2{,}81})\\), e altri più veloci.'],['Con la moltiplicazione veloce si contano i triangoli più in fretta che provando tutte le terne.',1,'Basta la diagonale di \\(\\mA^3\\).'],['Si conosce un algoritmo per due matrici in \\(O(\\nn^2)\\).',0,'Non si sa se esista.']]},
{t:'vf',l:'11-12',q:'Contare gli elementi diversi di uno stream con molta meno memoria della lunghezza dello stream e del numero di valori possibili. Esiste un algoritmo…',v:[['deterministico ed esatto?',0,'Dovrebbe distinguere tutti gli insiemi possibili.'],['randomizzato ed esatto?',0,'Le monete da sole non bastano.'],['deterministico e approssimato?',0,'L\'approssimazione da sola non basta.'],['randomizzato e approssimato?',1,'Servono tutte e due le rinunce insieme.']]},
{t:'vf',l:'',no:1,q:'Alice manda a Bob un file di \\(\\nn\\) bit, enorme, su un canale che rovescia ogni bit con probabilità 10%. Bob deve ricostruirlo tutto con probabilità 99%.',v:[['Se Alice ripete ogni bit, le ripetizioni devono essere parecchie, perché il file è grande.',1,'Ogni bit deve sbagliare con probabilità sotto \\(0{,}01/\\nn\\): servono circa \\(\\log \\nn\\) ripetizioni.'],['Con un metodo più furbo bastano \\(C\\,\\nn\\) bit, con \\(C\\) che dipende solo dal rumore.',1,'Sono i codici a correzione d\'errore.'],['Si può fare con poco spreco, ma decodificare richiede per forza tempo esponenziale.',0,'Esistono codici che si decodificano in fretta.'],['Il canale è rumoroso, quindi non si può superare la probabilità 1/2.',0,'La ridondanza porta la probabilità vicina a 1.']]},
{t:'vf',l:'',no:1,q:'Vuoi capire se un vettore di \\(\\nn\\) numeri è ordinato leggendone solo una piccola parte.',v:[['Esattamente non si può: se un solo elemento è fuori posto, per trovarlo bisogna leggere quasi tutto.',1,'Le letture mancanti possono nascondere proprio quello.'],['Se il vettore o è ordinato, o ha almeno \\(\\nn/3\\) valori da cambiare, basta leggerne una piccola parte.',1,'Si prende un elemento a caso e lo si cerca con la ricerca binaria: se il vettore è lontano dall\'ordine, spesso la ricerca fallisce.'],['Se vanno cambiati almeno \\(\\nn/3\\) valori, un indice a caso ha \\(a[i] \\gt a[i+1]\\) con probabilità almeno 1/3.',0,'Metti la seconda metà prima della prima: c\'è una sola discesa in tutto il vettore.'],['Se vanno cambiati almeno \\(\\nn/3\\) valori, una coppia a caso \\(i \\lt j\\) ha \\(a[i] \\gt a[j]\\) con probabilità almeno 1/3.',0,'2, 1, 4, 3, 6, 5…: metà dei valori è da cambiare, ma le coppie invertite sono pochissime.']]},
{t:'vf',l:'',no:1,q:'Un grafo arriva come stream di archi aggiunti e tolti. Un algoritmo randomizzato lo legge una volta e dice se alla fine è connesso.',v:[['Deve tenere in memoria tutti gli archi presenti.',0,'Tiene solo un riassunto, uno <em>sketch</em>, per ogni vertice.'],['Usa molta meno memoria di quella che serve per gli archi di un grafo denso.',1,'Circa \\(\\nn\\) per qualche logaritmo, invece di \\(\\nn^2/2\\).'],['Può trovare anche le componenti connesse.',1,'Le costruisce unendo i gruppi, un arco alla volta.'],['Non sbaglia mai.',0,'È randomizzato: sbaglia con probabilità piccola.']]},
{t:'nu',l:'10',q:'Undici città su una strada dritta, alle posizioni 0, 1, 2, …, 10. Quanto pesa il minimum spanning tree? E quanto è lungo il tour più corto?',f:[['albero',10],['tour',20]],s:'L\'albero unisce ogni città alla successiva: dieci tratti da 1. Il tour deve andare fino in fondo e tornare: \\(2 \\cdot 10\\). È anche il caso in cui il tour costa esattamente il doppio dell\'albero.'},
{t:'vf',l:'',no:1,q:'Alice e Bob usano lo scambio di chiavi di Diffie e Hellman su un canale pubblico. Eve legge tutto.',v:[['Alla fine Alice e Bob hanno lo stesso numero segreto e, per quanto se ne sa, Eve non riesce a calcolarlo.',1,'Dovrebbe risolvere un problema per cui non si conosce un algoritmo veloce.'],['Prima di cominciare devono essersi accordati su una password segreta.',0,'È proprio quello che lo scambio evita.'],['Il numero lo sceglie Alice, e lo manda a Bob cifrato.',0,'Lo costruiscono insieme: ciascuno ci mette un segreto che non spedisce mai.'],['Chi può anche modificare i messaggi in viaggio può rompere il protocollo.',1,'Si finge Bob con Alice e Alice con Bob: è il <em>man in the middle</em>.']]}
];
INIT[115]=function(){
  /* quando conviene rispondere */
  (function(){
    const h=$('#a115soglia');let c=80,g=26;const svg=tela(560,238,'Quaranta risposte, giuste e sbagliate','36rem'),o=out(),b=btn('Altre quaranta');b.onclick=()=>{g++;draw()};h.append(svg,cur('quanto ti fidi',0,100,5,c,v=>{c=v;draw(1)},v=>v+'%'),riga(b),o);const m=missione(h,'soglia','Trova la fiducia sotto la quale è meglio lasciare in bianco.');
    function draw(u){const r=seme(100+g);let ok=0,s='';for(let i=0;i<40;i++){const y=r()*100<c;if(y)ok++;s+=punto(48+(i%10)*51.5,28+Math.floor(i/10)*38,13,y?'#2c4a24':'#4d2622',' stroke="'+(y?GRN:RED)+'" stroke-width="2"')+tx(48+(i%10)*51.5,33+Math.floor(i/10)*38,y?'+½':'−½',{s:13,w:700,f:y?GRN:RED})}const e=c/100-.5,X=v=>280+v*460;s+=line(50,206,510,206,'#46535a',2)+line(280,190,280,222,'#fff',2)+rect(Math.min(280,X(e)).toFixed(1),197,Math.max(.1,Math.abs(X(e)-280)).toFixed(1),18,e>=0?GRN:RED,null,' rx="3"')+tx(50,190,'−0,5',{s:13.5,f:GRAY})+tx(510,190,'+0,5',{s:13.5,f:GRAY})+tx(280,184,'0',{s:13.5,f:GRAY});svg.innerHTML=s;const t=ok*.5-(40-ok)*.5;o.innerHTML='Stavolta: '+ok+' giuste e '+(40-ok)+' sbagliate, '+num(punti(t))+' punti. In media, ogni risposta vale '+num((e>0?'+':'')+fe(e,2).replace('-','−'))+'.'+(e>0?' Conviene rispondere.':e<0?' Conviene il bianco, o la risposta opposta.':' '+bene('È il punto di pareggio.'));if(u)m(c===50)}
    draw();
  })();
  /* il mock */
  (function(){
    const h=$('#a115mock'),KEY='alg|mock',nav=el('div','mkn'),card=el('div','mk'),o=out(),pv=btn('‹'),nx=btn('›'),ok=pieno('Controlla'),re=btn('Ricomincia'),cr=btn('Avvia 90 minuti');pv.setAttribute('aria-label','Esercizio precedente');nx.setAttribute('aria-label','Esercizio successivo');let S={},i=0,tm=null,fine=0;try{S=JSON.parse(memo(KEY))||{}}catch(e){S={}}
    const nb=MOCK.map((_,k)=>{const b=btn(String(k+1),true);b.onclick=()=>{i=k;mostra()};b.setAttribute('aria-label','Esercizio '+(k+1));nav.append(b);return b});h.append(nav,card,riga(pv,ok,nx),riga(cr,re),o);const m=missione(h,'mock','Svolgi tutte le quaranta affermazioni e porta a casa almeno 15 dei loro 20 punti.');
    const scrivi=()=>salva(KEY,JSON.stringify(S)),voto=(p,a,k)=>{S[i]={p,a,k};scrivi();stato(1)};let chiudi=null;
    const orologio=()=>{const s=Math.max(0,Math.round((fine-Date.now())/1000));cr.textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' · ferma':'Tempo scaduto';if(!s){clearInterval(tm);tm=null}};cr.onclick=()=>{if(tm){clearInterval(tm);tm=null;cr.textContent='Avvia 90 minuti';return}fine=Date.now()+54e5;tm=setInterval(orologio,1000);orologio()};
    pv.onclick=()=>{i=(i+19)%20;mostra()};nx.onclick=()=>{i=(i+1)%20;mostra()};ok.onclick=()=>chiudi&&chiudi();re.onclick=()=>{S={};scrivi();i=0;mostra()};
    function stato(u){let p=0,v=0,nv=0,n=0;MOCK.forEach((x,k)=>{const s=S[k];nb[k].classList.remove('pi','me','ze');press(nb[k],k===i);if(!s)return;n++;p+=s.p;nb[k].classList.add(s.p>=2?'pi':s.p>0?'me':'ze');if(x.t==='vf'){v+=s.p;nv++}});o.innerHTML='Punti: '+num(punti(p))+' su 40. Vero o falso: '+num(punti(v))+' su 20. Esercizi fatti: '+n+' su 20.';ok.hidden=!!S[i];if(u)m(nv===10&&v>=15)}
    /* voto che ci si dà da soli nelle domande aperte */
    function daSe(x,base,mx){const r=el('div','ctl'),pz=mx===2?[[2,'Completa'],[1,'Piccolo errore'],[0,'No']]:[[1,'Sì, 1 punto'],[0,'No']];card.append(el('p','no',mx===2?'Che voto ti dai?':'La spiegazione c\'era?'),r);const bs=pz.map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{bs.forEach(y=>press(y,y===b));voto(base+v,(S[i]||{}).a,v)};press(b,!!S[i]&&S[i].k===v);r.append(b);return b})}
    function soluzione(x){card.append(el('p','so',x.m));if(x.n)card.append(el('p','no',x.n));if(x.no)card.append(el('p','no',NOS))}
    function mostra(){const x=MOCK[i],s=S[i];card.innerHTML='';card.append(el('p','et','Esercizio '+(i+1)+' · '+(x.t==='vf'?'True / False':x.t==='sn'?'YES / NO':'2 punti')+(x.l?' · lezion'+(/,/.test(x.l)||x.l==='11-12'?'i ':'e ')+x.l:'')),el('p','',x.q));chiudi=null;if(x.d){const d=el('div','',x.d());d.style.cssText='display:flex;justify-content:center;width:100%';card.append(d)}
      if(x.t==='vf'){if(x.n)card.append(el('p','no',x.n));const R=x.v.map(v=>riga2(card,v));const fin=()=>{const p=R.reduce((t,r)=>t+r.fine(),0);if(x.no)card.append(el('p','no',NOS));return p};if(s){R.forEach((r,k)=>r.metti(s.a[k]));fin()}else chiudi=()=>{const a=R.map(r=>r.v);if(a.every(v=>v===null)){o.innerHTML='Segna almeno un\'affermazione, vera o falsa.';return}voto(fin(),a)}}
      else if(x.t==='ap'){if(s){soluzione(x);daSe(x,0,2)}else{card.append(el('p','no','Scrivi la tua risposta in inglese su un foglio, poi premi «Controlla».'));chiudi=()=>{S[i]={p:0,a:'aperta'};scrivi();mostra()}}}
      else if(x.t==='sn'){const r=el('div','ctl');let a=s?s.a:null;const bs=[[true,'YES'],[false,'NO']].map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{if(S[i])return;a=v;bs.forEach(y=>press(y,y===b))};press(b,a===v);b.disabled=!!s;r.append(b);return b});card.append(r);if(s){const g=s.a===x.a;card.append(el('p','',g?bene('Giusto, un punto.'):male('No.')));soluzione(x);daSe(x,g?1:0,1)}else chiudi=()=>{if(a===null){o.innerHTML='Scegli YES o NO.';return}S[i]={p:a===x.a?1:0,a};scrivi();mostra()}}
      else if(x.t==='nu'){const r=el('div','ctl'),I=x.f.map(([l,v],k)=>{const la=el('label','',l+' '),n=el('input');n.type='text';n.inputMode='decimal';n.setAttribute('aria-label',l);if(s){n.value=s.a[k];n.disabled=true}la.append(n);r.append(la);return n});r.style.gap='1rem';card.append(r);if(s){card.append(el('p','',x.f.map(([l,v],k)=>+s.a[k]===v?bene(l+': giusto.'):male(l+': era '+v+'.')).join(' ')),el('p','so',x.s))}else chiudi=()=>{const a=I.map(n=>n.value.trim().replace(',','.'));if(a.some(v=>v===''||isNaN(+v))){o.innerHTML='Scrivi un numero in ogni casella.';return}voto(a.reduce((t,v,k)=>t+(+v===x.f[k][1]?2/x.f.length:0),0),a);mostra()}}
      else{const E=[[0,0],[1,0],[1,1],[2,0],[2,1],[2,2]],M=[1,4],GI='0,1,2,4,5';let on=new Set(s?s.a:[]);const w=tela(400,196,'Matching di due archi fra u1 u2 u3 e v1 v2 v3','25rem'),d=()=>{const U=k=>[60,30+k*66],V=k=>[340,30+k*66];w.innerHTML=E.map(([a,b],k)=>{const [x1,y1]=U(a),[x2,y2]=V(b);return (on.has(k)?line(x1,y1,x2,y2,YEL,11,' stroke-opacity=".45" stroke-linecap="round"'):'')+line(x1,y1,x2,y2,M.includes(k)?PINK:'#7c8a91',M.includes(k)?5:2.4)+'<g class="tocca" data-t="'+k+'">'+line(x1,y1,x2,y2,'#000',20,' stroke-opacity="0"')+'</g>'}).join('')+[0,1,2].map(k=>nodo(U(k)[0],U(k)[1],'u'+pedice(k+1),{r:16,s:15,c:BLUE})+nodo(V(k)[0],V(k)[1],'v'+pedice(k+1),{r:16,s:15,c:PUR})).join('')};toccabile(w,k=>{if(S[i])return;k=+k;on.has(k)?on.delete(k):on.add(k);d()});w.style.alignSelf='center';card.append(w);d();if(s){card.append(el('p','',s.p?bene('Giusto: lungo il cammino gli archi rosa e grigi si alternano.'):male('No.')),el('p','so','u₁, v₁, u₂, v₂, u₃, v₃. Rovesciandolo restano gli archi u₁v₁, u₂v₂ e u₃v₃: tre coppie.'))}else chiudi=()=>{if(!on.size){o.innerHTML='Tocca almeno un arco.';return}const a=[...on].sort();voto(a.join()===GI?2:0,a);mostra()}}
      renderMath(card);stato()}
    mostra();
  })();
  /* quale attrezzo */
  (function(){
    const h=$('#a115attrezzo'),T=['Eulerian tour','minimum cut','2-SAT','controllo a caso','spanning tree','sketch','matching','online'];
    smista(h,[['Lo spazzaneve deve passare una volta sola da ogni strada del paese, e tornare al deposito.',0,'Ogni arco una volta: contano i gradi.'],['Quante connessioni devono rompersi, come minimo, perché la rete si divida in due?',1,'Il taglio più piccolo.'],['Un fornitore ti consegna il prodotto di due matrici enormi. Vuoi fidarti senza rifarlo.',3,'Un vettore a caso: è Freivalds.'],['Quanti indirizzi diversi hanno visitato il sito oggi? Hai un kilobyte di memoria.',5,'Elementi diversi in uno stream.'],['Ogni invitato pone una condizione del tipo «o viene Anna, o non viene Bruno».',2,'Due letterali per clausola.'],['Collegare venti case all\'acquedotto con meno tubi possibile.',4,'Tutto collegato, peso minimo: Kruskal.'],['Dieci medici, dieci turni, ognuno accetta solo alcuni turni.',6,'Uno a uno, con le compatibilità.'],['Il taxi libero più vicino va assegnato appena arriva la chiamata.',7,'Si decide subito, senza conoscere le prossime chiamate.'],['Due formule lunghissime sono la stessa funzione?',3,'Un punto a caso: due polinomi diversi coincidono in pochi punti.'],['Dieci persone e dieci lavori, ogni coppia ha un costo: spendere il meno possibile.',6,'È l\'assegnazione: algoritmo ungherese.'],['Dopo quanti secondi senza traffico conviene spegnere l\'antenna?',7,'Ski rental: spegni quando il consumo pareggia il costo di riaccensione.'],['Dividere una classe in due gruppi rompendo meno amicizie possibile.',1,'Archi fra i due gruppi: un taglio. Se i gruppi devono anche essere grandi, si guarda la conductance.']],T,{pick:'Con che cosa lo affronti?',on:(ok)=>m(ok)});
    const m=missione(h,'riconosci','Un giro intero senza errori.');
  })();
  /* la fila dei tempi */
  (function(){
    const h=$('#a115fila'),J=[['Trovare un Eulerian tour in un grafo con n archi','n',3,'un milionesimo di secondo'],['Scegliere l\'albero più leggero fra n collegamenti, con Kruskal','n log n',4,'10 milionesimi di secondo'],['Moltiplicare due numeri di n cifre, con Karatsuba','n^1,585',4.755,'57 milionesimi di secondo'],['Controllare un prodotto di matrici n × n, con Freivalds','n²',6,'un millesimo di secondo'],['Moltiplicare due matrici n × n, con Strassen','n^2,81',8.42,'un quarto di secondo'],['Moltiplicare due matrici n × n, con la definizione','n³',9,'un secondo'],['Trovare un minimum cut, ripetendo Karger n² volte','n⁴',12,'un quarto d\'ora'],['Risolvere 3-SAT con n variabili, provando tutto','2ⁿ',14,'più della vita dell\'universo']],box=el('div','fil'),o=out(),b=btn('Rimescola');let k=0,er=0,g=1;h.append(box,riga(b),o);const m=missione(h,'fila','Metti in fila tutti e otto senza un errore.');
    b.onclick=()=>{g++;nuova()};function nuova(){k=er=0;const O=mescola([0,1,2,3,4,5,6,7],seme(300+g));box.innerHTML='';O.forEach(q=>{const z=btn('');z.innerHTML='<b></b><span>'+J[q][0]+'</span>';z.dataset.q=q;z.onclick=()=>{if(q===k){k++;z.disabled=true;z.querySelector('b').textContent=k;z.append(el('span','',J[q][1].replace(/\^([\d,]+)/,'<sup>$1</sup>')));const i=el('i');i.style.width=(J[q][2]/14*100).toFixed(0)+'%';z.append(i);o.innerHTML=bene('Sì')+', '+J[q][3]+'.'+(k===8?' '+(er?'Fila completa con '+er+(er===1?' errore':' errori')+': rimescola e riprova.':'Fila completa, senza errori.'):'');if(k===8)m(er===0)}else{er++;o.innerHTML=male('Non ancora')+': ce n\'è uno più veloce. Errori: '+er+'.'}};box.append(z)});o.innerHTML='Qual è il più veloce?'}
    nuova();
  })();
  /* le definizioni, da voltare */
  (function(){
    const h=$('#a115carte'),K=[
      ['Eulerian graph, e quando esiste','A graph is Eulerian if it has a closed walk that uses every edge exactly once and visits every vertex. This happens if and only if the graph is connected and every vertex has even degree.','2'],
      ['Il grafo casuale \\(G(\\nn, \\prb)\\)','A graph on \\(\\nn\\) vertices where each pair of vertices is joined by an edge with probability \\(\\prb\\), independently of all other pairs.','3'],
      ['Vertex expansion e \\(\\al\\)-expander','For a non-empty set \\(\\Ss\\) with at most \\(\\nn/2\\) vertices, its expansion is the number of vertices outside \\(\\Ss\\) with a neighbour in \\(\\Ss\\), divided by \\(|\\Ss|\\). A graph is an \\(\\al\\)-expander if every such set has expansion at least \\(\\al\\).','4'],
      ['L\'algoritmo di Karger','While there are more than two vertices, pick a uniformly random edge and contract it, keeping parallel edges and removing loops. Return the edges between the last two vertices. One run finds a minimum cut with probability at least \\(\\frac{2}{\\nn(\\nn-1)}\\); repeat about \\(\\nn^2\\) times and keep the smallest cut.','5'],
      ['La passeggiata a caso per 2-SAT','Start from any assignment. While some clause is not satisfied, pick one such clause and flip one of its two variables, chosen at random. If a solution exists, it is found within \\(2\\nn^2\\) steps with probability at least 1/2.','6'],
      ['L\'algoritmo di Freivalds','To check \\(\\mA = \\mB\\mC\\), pick a random vector \\(\\zz\\) with entries 0 or 1 and compare \\(\\mA\\zz\\) with \\(\\mB(\\mC\\zz)\\). It takes \\(O(\\nn^2)\\) time. If the matrices differ, the test misses it with probability at most 1/2, so repeat it.','7'],
      ['Schwartz-Zippel lemma','A non-zero polynomial of total degree \\(\\dd\\), evaluated at a point whose coordinates are chosen uniformly and independently from a finite set \\(\\Ss\\), is zero with probability at most \\(\\dd/|\\Ss|\\).','8'],
      ['Perfect matching con un determinante','For a bipartite graph, put a different variable in each entry that corresponds to an edge, and 0 elsewhere. The determinant is a non-zero polynomial if and only if a perfect matching exists. Test it by plugging in random numbers modulo a large prime.','8'],
      ['Karatsuba','Split each number into two halves. Compute the product of the high parts, the product of the low parts, and the product of the two sums; the middle term is obtained by subtraction. Three recursive products instead of four give time \\(O(\\nn^{\\log_2 3})\\).','9'],
      ['Contare i triangoli con le matrici','Let \\(\\mA\\) be the adjacency matrix. The number of triangles is the sum of the diagonal of \\(\\mA^3\\) divided by 6. With fast matrix multiplication this takes less than \\(\\nn^3\\) time.','9'],
      ['L\'algoritmo di Kruskal','Sort the edges by weight. Go through them from the lightest, and add an edge whenever it does not close a cycle. The result is a minimum spanning tree.','10'],
      ['Double tree per metric TSP','Compute a minimum spanning tree, double its edges, find an Eulerian tour, and skip the vertices already visited. By the triangle inequality the tour costs at most \\(2 \\cdot \\opt\\).','10'],
      ['L\'algoritmo di Christofides','Compute a minimum spanning tree. Add a minimum-weight perfect matching on its odd-degree vertices. Find an Eulerian tour and skip the vertices already visited. The tour costs at most \\(\\frac{3}{2} \\cdot \\opt\\).','10'],
      ['Contare gli elementi diversi','Hash every element. Keep only the values whose hash ends with at least \\(\\ell\\) zeros, starting from \\(\\ell = 0\\), and at most about \\(1/\\eps^2\\) of them. When the memory is full, increase \\(\\ell\\) and discard the others. At the end return (number of stored values) times \\(2^{\\ell}\\): a \\((1 \\pm \\eps)\\)-approximation with \\(O(\\log \\nn/\\eps^2)\\) bits. The median of several independent copies makes errors very unlikely.','11-12'],
      ['Augmenting path','A path that starts and ends at unmatched vertices and alternates between edges outside and inside the matching. Swapping its edges gives one more pair. A matching is maximum if and only if there is no augmenting path.','13'],
      ['L\'idea dell\'algoritmo ungherese','Keep a price on every vertex so that each edge costs at least the sum of its two prices. Match only along tight edges, where equality holds. If there is no augmenting path of tight edges, raise the prices of the people reached by the search and lower those of the positions reached, by the smallest slack, so that a new edge becomes tight. At the end the cost equals the sum of the prices, so it is minimum.','13'],
      ['Competitive ratio','An online algorithm is \\(\\rho\\)-competitive if there is a constant \\(\\al\\) such that, for every input \\(\\sigma\\), its cost is at most \\(\\rho \\cdot \\opt(\\sigma) + \\al\\), where \\(\\opt\\) knows the whole input in advance.','15'],
      ['L\'algoritmo di Karp, Vazirani e Vazirani','At the beginning choose one random ranking of the resources. Match each arriving client to the available neighbour with the best rank. In expectation it serves at least \\(1 - 1/e\\) of the optimum.','15']
    ],key=j=>'carte|alg|'+j;let i=0,su=false;const st=K.map((_,j)=>memo(key(j))),dots=el('div','mkn'),card=el('div','mk'),o=out(),bv=pieno('Gira la carta'),b1=btn('Ce l\'avevo'),b0=btn('Non ancora'),pv=btn('‹'),nx=btn('›'),rs=btn('Ricomincia');pv.setAttribute('aria-label','Carta precedente');nx.setAttribute('aria-label','Carta successiva');card.style.minHeight='17rem';
    const nb=K.map((_,j)=>{const b=btn(String(j+1),true);b.setAttribute('aria-label','Carta '+(j+1));b.onclick=()=>vai(j);dots.append(b);return b}),vai=k=>{i=(k+K.length)%K.length;su=false;draw()},segna=v=>{st[i]=v;salva(key(i),v);m(st.filter(x=>x==='1').length>=15);for(let q=1;q<=K.length;q++){const j=(i+q)%K.length;if(st[j]!=='1')return vai(j)}vai(i+1)};h.append(dots,card,riga(pv,bv,b0,b1,nx),riga(rs),o);bv.onclick=()=>{su=true;draw()};b1.onclick=()=>segna('1');b0.onclick=()=>segna('0');pv.onclick=()=>vai(i-1);nx.onclick=()=>vai(i+1);rs.onclick=()=>{st.forEach((_,j)=>{st[j]=null;salva(key(j),null)});vai(0)};const m=missione(h,'carte','Arriva a quindici carte su diciotto.');
    function draw(){const [q,a,l]=K[i];card.innerHTML='';card.append(el('p','et','Carta '+(i+1)+' · lezion'+(l==='11-12'?'i ':'e ')+l),el('p','',q));if(su)card.append(el('p','so',a));renderMath(card);nb.forEach((b,j)=>{b.classList.toggle('pi',st[j]==='1');b.classList.toggle('ze',st[j]==='0');press(b,j===i)});bv.hidden=su;b1.hidden=b0.hidden=!su;o.innerHTML='Sapute: '+num(st.filter(v=>v==='1').length)+' su '+K.length+'. Da rivedere: '+num(st.filter(v=>v==='0').length)+'.'}
    draw();
  })();
  banca();
};
/* sfida: venti affermazioni a caso, con le regole dell'esame */
LAB[115]=function(){
  const h=$('#lab115'),win=sfida(h,'esame','almeno 7 punti su 10'),nav=el('div','mkn'),card=el('div','mk'),o=out(),V=btn('Vero'),F=btn('Falso'),N=btn('Salto'),A=pieno('Altre venti');let Q,R,i;card.style.minHeight='11rem';h.append(nav,card,riga(V,F,N,A),o);
  const nuova=()=>{Q=mescola(B115.map((_,k)=>k),Math.random).slice(0,20);R=[];i=0;draw()},dai=v=>{R.push(v===null?0:v===!!B115[Q[i]][2]?.5:-.5);i++;draw()};V.onclick=()=>dai(true);F.onclick=()=>dai(false);N.onclick=()=>dai(null);A.onclick=nuova;
  function draw(){const fin=i>=20,p=R.reduce((a,b)=>a+b,0);nav.innerHTML='';for(let k=0;k<20;k++){const s=el('span','btn'+(k<i&&fin?(R[k]>0?' pi':R[k]<0?' ze':''):''),k<i&&!fin?'·':String(k+1));s.style.cssText='min-width:1.6rem;min-height:1.6rem;font-size:.8rem;display:inline-flex;align-items:center;justify-content:center;cursor:default';if(k===i)s.style.boxShadow='inset 0 0 0 2.4px #fff';nav.append(s)}card.innerHTML='';[V,F,N].forEach(b=>b.hidden=fin);A.hidden=!fin;
    if(!fin){const b=B115[Q[i]];card.dataset.v=b[2];card.append(el('p','et','Affermazione '+(i+1)+' di 20'),el('p','',b[1]));o.innerHTML='Il risultato arriva alla fine, come all\'esame.'}
    else{const e=Q.map((q,k)=>[q,k]).filter(([,k])=>R[k]<=0);card.append(el('p','et',e.length?'Da riguardare':'Nessun errore'));e.forEach(([q,k])=>{const b=B115[q];card.append(el('p','no','<b style="color:'+(R[k]<0?RED:YEL)+'">'+(k+1)+(R[k]<0?', sbagliata':', saltata')+'.</b> '+b[1]+' <b style="color:#fff">'+(b[2]?'Vero.':'Falso.')+'</b> '+b[3]))});o.innerHTML='Punteggio: '+num(punti(p))+' su 10. '+(p>=7?bene('Superata.'):male('Ne servono 7.'));if(p>=7)win()}
    renderMath(card)}
  nuova();
};
MAPPA[115]={c:'Pensare per algoritmi',r:[{t:'1-4 · Reti',c:BLUE,v:['Eulero: contano i gradi','Reti a caso: due soglie','Expander: gruppi mai isolati']},{t:'5-6 · Tentare a caso',c:TEAL,v:['Karger: ripeti, tieni il minimo','2-SAT: correggi e barcolla','√n passi di distanza']},{t:'7-8 · Controllare',c:ORG,v:['Un vettore a caso','Pochi zeri per un polinomio','Un determinante per i matching']},{t:'9 · Moltiplicare',c:PUR,v:['Karatsuba: 3 invece di 4','Strassen: 7 invece di 8','Triangoli e distanze']},{t:'10, 13 · Spendere poco',c:YEL,v:['Kruskal: il greedy giusto','Tour: 2, poi 3/2','Prezzi che fanno da prova']},{t:'11-12, 15 · Al buio',c:PINK,v:['Stream: hash e mediana','Ski rental: 2 − 1/B','Un avversario, nessuna ipotesi']}]};
EX['115a']=()=>({q:'Un algoritmo trova un minimum cut con probabilità 1/100. Quante volte devi ripeterlo perché la probabilità di non trovarlo mai scenda sotto 1 su mille?',f:[{l:'ripetizioni',a:689.5,t:1.5}],h:'Fallire \\(k\\) volte di fila ha probabilità \\(0{,}99^k\\).',s:'\\(0{,}99^k \\le 0{,}001\\) quando \\(k \\ge \\frac{\\ln 1000}{-\\ln 0{,}99} \\approx 687{,}3\\), cioè 688. La stima veloce \\(100 \\cdot \\ln 1000 \\approx 691\\) va bene lo stesso.'});
EX['115b']=()=>({q:'Su sei affermazioni True / False sei sicuro al 70%. Quanti punti ti aspetti, in media, se rispondi a tutte?',f:[{l:'punti',a:1.2,t:.001}],h:'Una sola vale \\(0{,}7 \\cdot 0{,}5 - 0{,}3 \\cdot 0{,}5\\).',s:'\\(6 \\cdot 0{,}2 = 1{,}2\\). In bianco sarebbero zero.'});
/* la banca: stessi comandi di quella di Computer Programming, con due sole risposte */
function banca(){
  const root=document.getElementById('banca115');if(!root||root.dataset.ok)return;root.dataset.ok='1';
  const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},SS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},RS=k=>{try{localStorage.removeItem(k)}catch(e){}};
  const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h},plain=s=>{const d=document.createElement('div');d.innerHTML=s;return d.textContent.replace(/\s+/g,' ').trim()};
  const QS=B115.map(([t,q,v,e],i)=>({i,t,q,o:v?['Vero','Falso']:['Falso','Vero'],e,ord:v?[0,1]:[1,0],key:'banca|alg|'+hash(q).toString(36)}));
  const st=q=>{let v=null;try{v=JSON.parse(LS(q.key))}catch(e){}return Object.assign({s:null,w:0,f:false},v||{})},put=(q,v)=>{if(v.s===null&&!v.w&&!v.f)RS(q.key);else SS(q.key,JSON.stringify(v))},stato=q=>{const v=st(q);return v.s===null?'todo':(v.s===0?'ok':'ko')};
  const head=el('div','b21head'),cnt=el('div','b21cnt'),rowF=el('div','b21row'),rowT=el('div','b21row'),rowA=el('div','b21row');rowF.append(el('span','b21lab','Mostra'));rowT.append(el('span','b21lab','Argomento'));rowA.append(el('span','b21lab','Azioni'));let filt='all',topic='all';
  const fb=[['all','Tutte'],['todo','Da fare'],['ko','Sbagliate'],['flag','Da rivedere']].map(([k,n])=>{const b=btn(n);b.classList.add('b21chip');b.onclick=()=>{filt=k;draw()};rowF.append(b);return [k,b]}),tb=[['all','Tutti']].concat(Object.keys(T115).map(k=>[k,T115[k][0]])).map(([k,n])=>{const b=btn(n);b.classList.add('b21chip');b.onclick=()=>{topic=k;draw()};rowT.append(b);return [k,b]});
  const bExp=btn('Esporta per Claude'),bRetry=btn('Ritenta le sbagliate'),bReset=btn('Azzera tutto');bExp.classList.add('solid','b21act');bRetry.classList.add('b21act');bReset.classList.add('b21act');rowA.append(bExp,bRetry,bReset);head.append(cnt,rowF,rowT,rowA);
  const exp=el('div','b21exp');exp.hidden=true;const optPast=el('label','b21opt','<input type="checkbox" checked> includi anche quelle sbagliate in passato e poi corrette'),ta=el('textarea','b21ta');ta.readOnly=true;ta.rows=12;ta.setAttribute('aria-label','Testo da esportare');const eRow=el('div','b21row'),bCopy=btn('Copia il testo'),bDl=btn('Scarica .md'),eMsg=el('span','b21msg');bCopy.classList.add('solid','b21act');bDl.classList.add('b21act');eRow.append(bCopy,bDl,eMsg);
  exp.append(el('p','b21note','Incolla questo testo in una chat con Claude: contiene le affermazioni che hai sbagliato e quelle da rivedere, con la tua risposta, quella giusta e la spiegazione.'),optPast,ta,eRow);const list=el('div','b21list'),empty=el('p','b21empty','Nessuna affermazione in questa vista.');root.append(head,exp,list,empty);
  const cards=QS.map((q,n)=>{const box=el('div','q b21q');box.dataset.t=q.t;const top=el('div','b21top','<span class="b21tag">'+T115[q.t][0]+(/,|-/.test(T115[q.t][1])?' · lezioni ':' · lezione ')+T115[q.t][1]+'</span>'),fl=btn('☆ Da rivedere');fl.classList.add('b21flag');top.append(fl);box.append(top,el('p','','<b class="qn">Affermazione '+(n+1)+'.</b> '+q.q));
    const opts=el('div','opts'),fbk=el('div','fb'),chk=btn('Verifica'),again=btn('Riprova'),bar=el('div','b21bar');chk.classList.add('solid','chk');fbk.setAttribute('aria-live','polite');again.classList.add('b21again');bar.append(chk,again);let sel=null;
    const bs=q.ord.map(j=>{const b=btn('',true);b.innerHTML=q.o[j];b.dataset.j=j;b.onclick=()=>{if(box.classList.contains('done'))return;sel=j;bs.forEach(x=>press(x,+x.dataset.j===j));fbk.innerHTML=''};opts.append(b);return b});
    const show=v=>{box.classList.toggle('done',v.s!==null);box.classList.toggle('ok',v.s===0);box.classList.toggle('ko',v.s!==null&&v.s!==0);bs.forEach(x=>{press(x,false);x.classList.remove('right','wrong');x.disabled=v.s!==null});fl.setAttribute('aria-pressed',v.f?'true':'false');fl.textContent=(v.f?'★':'☆')+' Da rivedere';chk.hidden=v.s!==null;again.hidden=v.s===null;if(v.s===null){fbk.innerHTML=v.w?'<span class="b21past">Sbagliata '+v.w+(v.w>1?' volte':' volta')+' in passato.</span>':'';return}bs.find(x=>+x.dataset.j===0).classList.add('right');if(v.s!==0)bs.find(x=>+x.dataset.j===v.s).classList.add('wrong');fbk.innerHTML=(v.s===0?'<b>Giusto.</b>':'<b>No.</b> La risposta giusta è in verde.')+'<div class="expl"><b>Perché.</b> '+q.e+'</div>';renderMath(fbk)};
    chk.onclick=()=>{if(sel===null){fbk.innerHTML='Scegli prima una risposta.';return}const v=st(q);v.s=sel;if(sel!==0)v.w++;put(q,v);show(v);if(sel===0)coriandoli(box);else{box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake')}sel=null;counts()};again.onclick=()=>{const v=st(q);v.s=null;put(q,v);sel=null;show(v);counts()};fl.onclick=()=>{const v=st(q);v.f=!v.f;put(q,v);show(v);counts();if(filt==='flag'&&!v.f)draw()};
    box.append(opts,bar,fbk);list.append(box);show(st(q));return {q,box,re:()=>{sel=null;show(st(q))}}});
  renderMath(list);
  function counts(){let ok=0,ko=0,f=0;QS.forEach(q=>{const v=st(q);if(v.s===0)ok++;else if(v.s!==null)ko++;if(v.f)f++});const done=ok+ko,pc=done?Math.round(ok/done*100):0;cnt.innerHTML='<span class="lpbar"><i style="width:'+Math.round(done/QS.length*100)+'%"></i></span><span><b>'+done+'</b> / '+QS.length+' fatte · <b class="g">'+ok+'</b> giust'+(ok===1?'a':'e')+' · <b class="r">'+ko+'</b> sbagliat'+(ko===1?'a':'e')+(done?' ('+pc+'% giuste)':'')+' · <b>'+f+'</b> da rivedere</span>';bRetry.disabled=!ko;if(!exp.hidden)fill()}
  function draw(){fb.forEach(([k,b])=>press(b,k===filt));tb.forEach(([k,b])=>press(b,k===topic));let vis=0;cards.forEach(({q,box})=>{const v=st(q),s=stato(q);box.hidden=!((filt==='all'||(filt==='flag'?v.f:s===filt))&&(topic==='all'||q.t===topic));if(!box.hidden)vis++});empty.hidden=vis>0}
  function fill(){const past=optPast.querySelector('input').checked,sel=QS.filter(q=>{const v=st(q);return (v.s!==null&&v.s!==0)||v.f||(past&&v.w>0)});let txt='# Da rivedere · 30768 Algorithmic Thinking\n\nCiao Claude, sto preparando l\'esame di Algorithmic Thinking (Bocconi, 30768). Qui sotto ci sono le affermazioni vero o falso che ho sbagliato o segnato da rivedere. Per ogni argomento: spiegami l\'idea partendo dal mio errore, con un piccolo esempio numerico; poi fammi 2 o 3 nuove affermazioni vero o falso sullo stesso argomento, una alla volta, e correggimi.\n\n'+sel.length+' affermazion'+(sel.length===1?'e':'i')+' su '+QS.length+'.\n';const by={};sel.forEach(q=>{(by[q.t]=by[q.t]||[]).push(q)});Object.keys(T115).forEach(t=>{if(!by[t])return;txt+='\n## '+T115[t][0]+' (lezioni '+T115[t][1]+')\n';by[t].forEach(q=>{const v=st(q),lab=j=>q.o[j];txt+='\n### Affermazione '+(q.i+1)+'\n'+plain(q.q)+'\n'+(v.s!==null?'La mia risposta: '+lab(v.s)+'\n':'')+'Risposta giusta: '+lab(0)+'\nPerché: '+plain(q.e)+'\n'})});if(!sel.length)txt='Per ora nessuna affermazione sbagliata o da rivedere.';ta.value=txt}
  bExp.onclick=()=>{exp.hidden=!exp.hidden;press(bExp,!exp.hidden);if(!exp.hidden){fill();exp.scrollIntoView({block:'nearest'})}};optPast.querySelector('input').onchange=fill;
  bCopy.onclick=()=>{fill();const done=()=>{eMsg.textContent='Copiato.';setTimeout(()=>{eMsg.textContent=''},2500)},alt=()=>{ta.select();document.execCommand('copy');done()};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(ta.value).then(done,alt);else alt()};
  bDl.onclick=()=>{fill();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ta.value],{type:'text/markdown'}));a.download='algoritmi-da-rivedere.md';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  bRetry.onclick=()=>{QS.forEach(q=>{const v=st(q);if(v.s!==null&&v.s!==0){v.s=null;put(q,v)}});cards.forEach(c=>c.re());counts();filt='todo';draw();list.scrollIntoView({block:'start'})};
  let arm=false;bReset.onclick=()=>{if(!arm){arm=true;bReset.textContent='Premi ancora per azzerare';setTimeout(()=>{arm=false;bReset.textContent='Azzera tutto'},4000);return}arm=false;bReset.textContent='Azzera tutto';QS.forEach(q=>RS(q.key));cards.forEach(c=>c.re());counts();filt='all';draw()};
  counts();draw();
}
})();

/* Video della lezione, in cima alla pagina: <div class="lvid" data-video='{"id":"ml-1","dir":"video/l1/","title":"...","lang":"en","ch":[["Titolo del capitolo","c00.mp4",62.3],...]}'></div>.
   Il video è diviso in più file, uno per capitolo (Cloudflare accetta file fino a 25 MiB): qui si suonano come un video solo,
   con una barra unica, i capitoli cliccabili, i sottotitoli (cNN.vtt accanto a ogni file), la velocità, lo schermo intero
   e la ripresa dal punto in cui si era arrivati (salvato nel browser). Nulla viene scaricato finché non si preme play.
   I file statici di Cloudflare non rispondono alle richieste parziali (Range), che Safari pretende per i video: alla prima riproduzione
   si prova una richiesta parziale; se il server la onora il video si apre direttamente, altrimenti ogni capitolo viene scaricato
   per intero (pochi MB) e suonato dalla memoria, e intanto si prepara il capitolo successivo. */
function lessonVideo(host){
  let cfg;try{cfg=JSON.parse(host.dataset.video)}catch(e){return}
  const ch=cfg.ch,st=[];let T=0;ch.forEach(c=>{st.push(T);T+=c[2]});
  const fmt=s=>{s=Math.max(0,Math.floor(s+.05));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},key='lv:'+cfg.id;
  const I={play:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    pause:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 4.5h4.5v15H6zM13.5 4.5H18v15h-4.5z" fill="currentColor"/></svg>',
    full:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
  host.classList.add('lv');host.textContent='';
  const mins=Math.round(T/60),hd=el('div','lv-hd','<b>'+UI.vTitle+'</b> · '+mins+' min'+(cfg.lang&&cfg.lang!==document.documentElement.lang&&UI.vLang[cfg.lang]?' · '+UI.vLang[cfg.lang]:''));
  const fr=el('div','lv-fr'),v=document.createElement('video');v.playsInline=true;v.preload='none';v.poster=cfg.dir+'poster.jpg';v.setAttribute('aria-label',cfg.title||UI.vTitle);
  const big=el('button','lv-big',I.play),spin=el('div','lv-sp');big.type='button';big.setAttribute('aria-label',UI.play);
  const bar=el('div','lv-bar'),bp=el('button','',I.play),tm=el('span','tm','0:00 / '+fmt(T)),rg=el('input');
  bp.type='button';bp.setAttribute('aria-label',UI.play);rg.type='range';rg.min=0;rg.max=T.toFixed(1);rg.step='0.1';rg.value=0;rg.setAttribute('aria-label',UI.seek);
  const cc=el('button','lv-t','CC'),sp=el('button','lv-t','1×'),fs=el('button','',I.full);
  [cc,sp,fs].forEach(b=>b.type='button');cc.setAttribute('aria-label',UI.vCC);cc.setAttribute('aria-pressed','false');sp.setAttribute('aria-label',UI.vSpeed);fs.setAttribute('aria-label',UI.vFull);
  bar.append(bp,tm,rg,cc,sp,fs);fr.append(v,big,spin,bar);
  const list=el('div','lv-ch');list.setAttribute('aria-label',UI.vChapters);
  const cb=ch.map((c,i)=>{const b=el('button','','<i>'+fmt(st[i])+'</i><span></span>');b.type='button';b.lastChild.textContent=c[0];b.addEventListener('click',()=>go(st[i]+.01,true));list.append(b);return b});
  host.append(hd,fr,list);
  let k=-1,rate=1,capOn=false,pend=null,saved=0,drag=false,mode=null,seq=0;const cache={};
  const url=i=>cfg.dir+ch[i][1];
  const blobOf=i=>cache[i]||(cache[i]=fetch(url(i)).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()}).then(b=>URL.createObjectURL(b)));
  const probe=()=>{const ac=new AbortController();return fetch(url(0),{headers:{Range:'bytes=0-1'},signal:ac.signal}).then(r=>{const ok=r.status===206;ac.abort();return ok}).catch(()=>false)};
  const wait=on=>host.classList.toggle('wait',on);
  const glob=()=>k<0?+rg.value:st[k]+(pend!=null?pend:v.currentTime);
  const paint=g=>{if(!drag)rg.value=g;tm.textContent=fmt(g)+' / '+fmt(T);cb.forEach((b,i)=>b.classList.toggle('cur',i===k))};
  /* sottotitoli: una sola traccia creata qui; a ogni capitolo si svuota e si riempie con le battute del suo file .vtt */
  let tt=null;
  const track=()=>{if(!tt){if(!capOn)return;tt=v.addTextTrack('captions',UI.vCC,cfg.lang||'en')}
    tt.mode='hidden';[...(tt.cues||[])].forEach(c=>tt.removeCue(c));tt.mode=capOn?'showing':'disabled';if(!capOn||k<0)return;const i=k,sec=(h,m,x)=>+h*3600+ +m*60+ +x;
    fetch(cfg.dir+ch[k][1].replace(/\.mp4$/,'.vtt')).then(r=>r.ok?r.text():'').then(t=>{if(i!==k||!capOn)return;
      t.split(/\n\s*\n/).forEach(b=>{const m=b.match(/(\d+):(\d+):([\d.]+) --> (\d+):(\d+):([\d.]+)\n([\s\S]+)/);if(m)tt.addCue(new VTTCue(sec(m[1],m[2],m[3]),sec(m[4],m[5],m[6]),m[7].trim()))})}).catch(()=>{})};
  function load(i,off,play){k=i;pend=off;paint(st[i]+off);wait(true);const id=++seq;
    const set=u=>{if(id!==seq)return;v.src=u;track();
      v.addEventListener('loadedmetadata',()=>{if(pend)v.currentTime=Math.min(pend,Math.max(0,v.duration-.1));pend=null;v.playbackRate=rate},{once:true});
      if(play)v.play().catch(()=>{});else v.load();
      if(mode==='blob'){if(i<ch.length-1)blobOf(i+1).catch(()=>{});
        Object.keys(cache).forEach(j=>{if(Math.abs(j-i)>1){cache[j].then(x=>URL.revokeObjectURL(x)).catch(()=>{});delete cache[j]}})}};
    (mode?Promise.resolve():probe().then(ok=>{mode=ok?'direct':'blob'})).then(()=>mode==='direct'?set(url(i)):blobOf(i).then(set)).catch(()=>{delete cache[i];wait(false)})}
  function go(g,play){g=clamp(g,0,T-.2);let i=0;st.forEach((s,j)=>{if(s<=g)i=j});const off=g-st[i];
    if(i!==k)load(i,off,play);else{v.currentTime=off;if(play)v.play().catch(()=>{});paint(g)}}
  const toggle=()=>{if(k<0){host.classList.add('on');v.play().catch(()=>{});/* dentro il clic: così il browser permette di far partire il video quando il file è pronto */let g=0;try{g=+localStorage.getItem(key)||0}catch(e){}go(g>5&&g<T-15?g:0,true)}else if(v.paused)v.play().catch(()=>{});else v.pause()};
  v.addEventListener('click',toggle);big.addEventListener('click',toggle);bp.addEventListener('click',toggle);
  ['playing','canplay','error'].forEach(e=>v.addEventListener(e,()=>wait(false)));v.addEventListener('waiting',()=>wait(true));
  v.addEventListener('play',()=>{host.classList.add('on');bp.innerHTML=I.pause;bp.setAttribute('aria-label',UI.pause)});
  v.addEventListener('pause',()=>{bp.innerHTML=I.play;bp.setAttribute('aria-label',UI.play)});
  v.addEventListener('timeupdate',()=>{if(k<0||pend!=null)return;const g=glob();paint(g);if(Math.abs(g-saved)>4){saved=g;try{localStorage.setItem(key,g.toFixed(1))}catch(e){}}});
  v.addEventListener('ended',()=>{if(k<ch.length-1)load(k+1,0,true);else{try{localStorage.removeItem(key)}catch(e){}}});
  rg.addEventListener('input',()=>{drag=true;tm.textContent=fmt(+rg.value)+' / '+fmt(T)});
  rg.addEventListener('change',()=>{drag=false;go(+rg.value,k>=0&&!v.paused)});
  cc.addEventListener('click',()=>{capOn=!capOn;cc.setAttribute('aria-pressed',capOn?'true':'false');track()});
  sp.addEventListener('click',()=>{const R=[1,1.25,1.5,1.75,2,.75];rate=R[(R.indexOf(rate)+1)%R.length];v.playbackRate=rate;sp.textContent=String(rate).replace('.',document.documentElement.lang==='en'?'.':',')+'×'});
  fs.addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen();else if(fr.requestFullscreen)fr.requestFullscreen().catch(()=>{});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()});
  fr.addEventListener('keydown',e=>{if(e.target===rg)return;if(e.key===' '){e.preventDefault();toggle()}else if(e.key==='ArrowRight'&&k>=0)go(glob()+5,!v.paused);else if(e.key==='ArrowLeft'&&k>=0)go(glob()-5,!v.paused)});
}
document.querySelectorAll('.lvid[data-video]').forEach(lessonVideo);

const CERCA=[["micro", "micro", "it"], ["cp", "cp", "en"], ["ml", "ml", "it"], ["ml-en", "ml", "en"], ["alg", "alg", "it"], ["bigdata", "bigdata", "it"], ["bigdata-en", "bigdata", "en"]];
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

/* ---------- Riquadri: ogni figura in un fotogramma nero ---------- */
document.querySelectorAll('figure').forEach(f=>{
  const kids=[...f.children].filter(c=>c.tagName!=='FIGCAPTION'&&!c.classList.contains('scroll'));
  if(!kids.length)return;const st=el('div','stage');f.insertBefore(st,kids[0]);kids.forEach(k=>st.append(k));
});
/* ---------- Tema chiaro / scuro ---------- */
(function(){
  const b=$('#tog'),root=document.documentElement;
  const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>';
  const sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function paint(){const light=root.getAttribute('data-theme')==='light';
    b.innerHTML=light?moon:sun;b.setAttribute('aria-label',light?UI.toDark:UI.toLight)}
  b.onclick=()=>{const light=root.getAttribute('data-theme')==='light';
    root.setAttribute('data-theme',light?'dark':'light');
    try{localStorage.setItem('tema',light?'dark':'light')}catch(e){}paint()};
  try{new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['data-theme']})}catch(e){}
  paint();
})();
/* ---------- Lingua: nelle materie con più lingue il selettore ricorda la scelta e riapre la stessa lezione nello stesso punto ----------
   Il punto si passa all'altra pagina in localStorage (lezione, sezione, frazione della sezione), senza cancelletto nell'indirizzo:
   così Chrome può usare la pagina già preparata in background (regole di speculazione scritte da build.py) e il cambio è immediato. */
document.querySelectorAll('.lang a[data-lang]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();if(a.classList.contains('off'))return;let j=null;const art=document.querySelector('.lesson:not([hidden])');
  if(art){const secs=[...art.querySelectorAll(':scope > section')],hd=(document.querySelector('.top')||{offsetHeight:0}).offsetHeight,y=window.scrollY+hd;
    let i=0;secs.forEach((x,k)=>{if(x.getBoundingClientRect().top+window.scrollY<=y+1)i=k});
    const x=secs[i],t=x?x.getBoundingClientRect().top+window.scrollY:0;
    j={mid:a.dataset.mid,n:+art.dataset.n,i,f:x&&x.offsetHeight?Math.max(0,Math.min(1,(y-t)/x.offsetHeight)):0,at:Date.now()}}
  try{localStorage.setItem('lingua-'+a.dataset.mid,a.dataset.lang);if(j)localStorage.setItem('salto-lingua',JSON.stringify(j))}catch(_){j=null}
  location.href=a.getAttribute('href')+(j?'':location.hash)}));
/* ---------- Navigazione fra le lezioni: una alla volta, figure montate alla prima apertura ---------- */
const lessons=[...document.querySelectorAll('.lesson')],links=[...document.querySelectorAll('.top nav a')];
/* le lezioni si cercano per numero (data-n), così una materia può cominciare da una lezione 0 */
const NUMS=lessons.map(l=>+l.dataset.n),byN=n=>lessons[NUMS.indexOf(n)],done={};
/* PRIMA[n]: la lezione com'era prima di montare le figure (serve a rimetterne una da capo) */
const PRIMA={},aperta=()=>lessons.find(l=>!l.hidden);
/* stacco fra docenti: se data-docente cambia fra una lezione e la successiva, etichetta nell'apertura, riquadro di chiusura e segno nel menu */
const fill=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>String(o[k]).replace(/\. /g,'.\u00a0'));
(function(){let p=1,from=0;const parts=[];
  lessons.forEach((l,i)=>{const d=l.dataset.docente;if(!d)return;
    if(i>0&&lessons[i-1].dataset.docente&&lessons[i-1].dataset.docente!==d){p++;parts.push({i,p})}
    l.dataset.parte=p});
  if(!parts.length)return;
  const first={};lessons.forEach((l,i)=>{const q=l.dataset.parte;if(q&&!(q in first))first[q]=i});
  lessons.forEach((l,i)=>{const q=+l.dataset.parte;if(!q)return;const d=l.dataset.docente,col=l.querySelector('section.hero .col');
    if(col&&!col.querySelector('.parttag')){const t=el('p','parttag'+(q>1?' p'+Math.min(q,3):''),fill(UI.partTag,{p:q,d}));col.prepend(t)}
    const lk=links.find(a=>+a.dataset.go===+l.dataset.n);
    if(lk&&first[q]===i&&i>0){lk.classList.add('after','p'+Math.min(q,3));lk.title=fill(UI.partNav,{p:q,d})}
    const nx=lessons[i+1];
    if(nx&&nx.dataset.parte&&nx.dataset.parte!=l.dataset.parte){const ne=l.querySelector('.navend');
      if(ne&&!l.querySelector('.partend')){const a=+lessons[first[q]].dataset.n,b=+l.dataset.n;
        const box=el('div','partend','<b>'+fill(UI.partEnd,{d})+'</b>'+fill(UI.partEndTxt,{a,b,d,n:+nx.dataset.n,d2:nx.dataset.docente}));ne.before(box)}}
    if(first[q]===i&&i>0){const sec=l.querySelector('section.hero')?.nextElementSibling?.querySelector('.col');
      if(sec&&!sec.querySelector('.partstart')){const box=el('div','partstart p'+Math.min(q,3),'<b>'+fill(UI.partStart,{d})+'</b>'+fill(UI.partStartTxt,{p:q,d}));sec.prepend(box)}}
  })})();
lessons.forEach((l,i)=>{
  const nav=l.querySelector('.navend');if(!nav)return;
  const card=(m,cls,lab)=>{const t=byN(m).dataset.title,num=byN(m).dataset.label||m;
    return '<a class="'+cls+'" href="#lezione-'+m+'" data-go="'+m+'"><span class="th" aria-hidden="true">'+(THUMB[m]||'')+'</span><span class="tx"><small>'+lab+'</small>'+num+' · '+t+'</span></a>'};
  const nx=lessons[i+1],cross=nx&&l.dataset.parte&&nx.dataset.parte&&nx.dataset.parte!==l.dataset.parte;
  nav.innerHTML=(i>0?card(NUMS[i-1],'prev',UI.prev):'')+(i<NUMS.length-1?card(NUMS[i+1],'next'+(cross?' cross':''),cross?fill(UI.partStart,{d:nx.dataset.docente}):UI.next):'');
});
/* la lezione aperta sta al centro del menu */
const centraVoce=a=>{const m=a.parentNode;m.scrollTo({left:a.offsetLeft-(m.clientWidth-a.offsetWidth)/2,behavior:'instant'})};
function show(n,scroll){
  lessons.forEach(l=>{l.hidden=+l.dataset.n!==n});
  /* lingua senza questa lezione (per esempio Big Data 10-16 solo in italiano): link spento */
  document.querySelectorAll('.lang a[data-nums]').forEach(a=>{if(a.hasAttribute('aria-current')||!a.dataset.nums)return;const off=!a.dataset.nums.split(',').includes(String(n));
    a.classList.toggle('off',off);if(off){a.title=UI.noLang;a.setAttribute('aria-disabled','true')}else{a.removeAttribute('title');a.removeAttribute('aria-disabled')}});
  links.forEach(a=>{if(+a.dataset.go===n){a.setAttribute('aria-current','page');try{centraVoce(a);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(a.hasAttribute('aria-current'))centraVoce(a)})}catch(_){}}else a.removeAttribute('aria-current')});
  if(!done[n]){done[n]=true;const art=byN(n);PRIMA[n]=art.cloneNode(true);monta(n,art)}
  if(scroll)window.scrollTo({top:0,behavior:'instant'});
  if(typeof paintBar==='function')paintBar();
  if(typeof paintThumb==='function')paintThumb();
  if(typeof paintProgress==='function')paintProgress();
  APRI.forEach(f=>{try{f(n)}catch(e){console.error(e)}});
}
/* formule, figure, quiz ed esercizi di una lezione */
function monta(n,art){
    renderMath(art);
    try{if(INIT[n])INIT[n](art)}catch(e){console.error(e)}
    try{if(LAB[n])LAB[n](art)}catch(e){console.error(e)}
    try{if(VIVO[n])VIVO[n](art)}catch(e){console.error(e)}
    art.querySelectorAll('[data-quiz]').forEach(q=>{const f=QZ[q.dataset.quiz];if(f)quiz(q,f())});
    art.querySelectorAll('[data-mappa]').forEach(q=>{const m=MAPPA[q.dataset.mappa];if(m)try{mappa(q,m)}catch(e){console.error(e)}});
    art.querySelectorAll('[data-ex]').forEach(q=>{const f=EX[q.dataset.ex];if(f)try{esercizio(q,f())}catch(e){console.error(e)}});
    art.querySelectorAll('[data-sql]').forEach(q=>{const f=SQLX[q.dataset.sql];if(f)try{sqlbox(q,f())}catch(e){console.error(e)}});
    art.querySelectorAll('.quiz,.exbox').forEach(q=>renderMath(q));
}
/* titoli delle sezioni di una lezione, nell'ordine dell'indice: la sezione s dell'indirizzo #lezione-N/sK è la K-esima (1, 2, …) */
const titoli=l=>[...l.querySelectorAll('h2')].filter(h=>!h.closest('.hero'));
/* l'indirizzo dice la lezione ed eventualmente la sezione (#lezione-4/s3) o «qui», cioè il punto lasciato l'ultima volta (#lezione-4/qui) */
const leggiHash=()=>{const m=location.hash.match(/lezione-(\d+)(?:\/(?:s(\d+)|(qui)))?/);return m&&NUMS.includes(+m[1])?{n:+m[1],s:+m[2]||0,qui:!!m[3]}:null};
/* ogni cambio di lezione è una pagina della cronologia: Indietro riporta alla lezione di prima, nello stesso punto (l'altezza sta in history.state) */
try{history.scrollRestoration='manual'}catch(_){}
const segnaY=()=>{try{history.replaceState({y:Math.round(window.scrollY)},'')}catch(_){}};
let yT=0;window.addEventListener('scroll',()=>{clearTimeout(yT);yT=setTimeout(segnaY,350)},{passive:true});
window.addEventListener('pagehide',segnaY);
/* porta la pagina in un punto e ce la tiene per poco più di un secondo: mentre finisce di caricarsi il browser può riportarla all'inizio della lezione
   (l'ancora dell'indirizzo, o una pagina preparata in background che diventa visibile). Al primo gesto del lettore smette. */
let fermaN=0;
function fermaA(go){const io=++fermaN;let n=0;const via=()=>{if(fermaN===io)fermaN++};['wheel','touchstart','keydown','pointerdown'].forEach(t=>addEventListener(t,via,{once:true,passive:true}));
  go();requestAnimationFrame(()=>{if(fermaN===io)go()});(function ancora(){if(fermaN!==io||n++>12)return;go();setTimeout(ancora,100)})()}
const alTitolo=(n,s,dolce)=>{const h=titoli(byN(n))[s-1];if(!h)return;const go=b=>window.scrollTo({top:Math.max(0,h.getBoundingClientRect().top+window.scrollY-(document.querySelector('.top')||{offsetHeight:0}).offsetHeight-28),behavior:b});
  if(dolce)go('smooth');else fermaA(()=>go('instant'));
  h.classList.remove('eccolo');void h.offsetWidth;h.classList.add('eccolo')};
/* apre la lezione n: o.s = sezione, o.y = altezza della pagina */
function vai(n,o){o=o||{};const l=aperta();if(!byN(n))return;
  fermaN++;if(!l||+l.dataset.n!==n){clearTimeout(yT);segnaY();try{history.pushState({y:0},'','#lezione-'+n)}catch(_){}show(n,true)}
  if(o.s){alTitolo(n,o.s,l&&+l.dataset.n===n&&!quieto());try{history.replaceState(history.state,'','#lezione-'+n+'/s'+o.s)}catch(_){}}
  else if(o.s===0&&l&&+l.dataset.n===n)window.scrollTo({top:0,behavior:quieto()?'instant':'smooth'})}
window.addEventListener('popstate',e=>{if(location.hash&&!/lezione-/.test(location.hash))return;document.querySelectorAll('dialog[open]').forEach(d=>d.close());const h=leggiHash()||{n:NUMS[0],s:0},y=e.state&&e.state.y;clearTimeout(yT);fermaN++;
  if(+aperta().dataset.n!==h.n)show(h.n,false);
  if(y===undefined||y===null){if(h.s)alTitolo(h.n,h.s);else window.scrollTo({top:0,behavior:'instant'})}
  else{const go=()=>window.scrollTo({top:y,behavior:'instant'});go();requestAnimationFrame(go)}});
document.addEventListener('click',e=>{
  /* note e altri rimandi dentro la pagina (#n3-1): si scorre fino a lì senza cambiare l'indirizzo, che dice la lezione */
  const r=e.target.closest('a[href^="#"]:not([data-go])'),d=r&&r.getAttribute('href').length>1&&document.getElementById(r.getAttribute('href').slice(1));
  if(d&&!e.metaKey&&!e.ctrlKey){e.preventDefault();d.scrollIntoView({block:'center',behavior:quieto()?'instant':'smooth'});d.classList.remove('eccolo');void d.offsetWidth;d.classList.add('eccolo');return}
  const a=e.target.closest('[data-go]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();vai(+a.dataset.go,a.dataset.sec?{s:+a.dataset.sec}:{s:0});
});
/* ---------- Indice iniziale di ogni lezione: i titoli delle sezioni (h2), cliccabili, sotto il titolo della lezione ---------- */
lessons.forEach(l=>{
  const hs=titoli(l),col=l.querySelector('section.hero .col');if(hs.length<2||!col)return;
  const t=el('nav','toc');t.setAttribute('aria-label',UI.toc);
  t.innerHTML='<div class="toch">'+UI.toc+'</div><div class="tocl">'+hs.map((h,k)=>'<a href="#lezione-'+l.dataset.n+'/s'+(k+1)+'" data-go="'+l.dataset.n+'" data-sec="'+(k+1)+'"><b>'+(k+1)+'</b><span>'+h.innerHTML+'</span></a>').join('')+'</div>';
  col.append(t);
});
(function(){const h=leggiHash(),st=history.state;show(h?h.n:NUMS[0],false);
  if(st&&st.y!==undefined&&st.y!==null)fermaA(()=>window.scrollTo({top:st.y,behavior:'instant'}));
  else if(h&&h.s)alTitolo(h.n,h.s)})();
renderMath(document.querySelector('footer'));
/* arrivo dal selettore di lingua: stessa lezione, stesso punto (subito, o quando la pagina preparata in background diventa visibile) */
function applyJump(){let j=null;try{j=JSON.parse(localStorage.getItem('salto-lingua')||'null')}catch(_){}
  const me=(document.querySelector('.lang a[data-mid]')||{dataset:{}}).dataset.mid;
  if(!j||j.mid!==me||Date.now()-j.at>20000||!NUMS.includes(j.n))return;
  try{localStorage.removeItem('salto-lingua')}catch(_){}
  show(j.n,false);try{history.replaceState(null,'','#lezione-'+j.n)}catch(_){}
  const sec=byN(j.n).querySelectorAll(':scope > section')[j.i];if(!sec)return;
  const go=()=>{const hd=(document.querySelector('.top')||{offsetHeight:0}).offsetHeight;
    window.scrollTo({top:Math.max(0,sec.getBoundingClientRect().top+window.scrollY+j.f*sec.offsetHeight-hd),behavior:'instant'})};
  fermaA(go)}
if(document.prerendering)document.addEventListener('prerenderingchange',applyJump,{once:true});else applyJump();

/* blocchi di esercizi di una lezione: i quiz nel testo e la sezione del quiz finale («Mettiti alla prova»), che conta tutta */
function exerciseBlocks(art){return [...art.querySelectorAll('.quiz')].map(q=>{const s=q.closest('section');
  return !q.classList.contains('inq')&&s&&s.querySelectorAll('.quiz').length===1&&!s.querySelector('figure')?s:q})}
/* ---------- Barra di scorrimento come mappa: domande in azzurro molto velato, riepiloghi in ambra velato, teoria nel colore della barra ----------
   La barra rappresenta tutta la pagina: un punto a quota y sta a y/altezza della pagina lungo la barra, la stessa regola del cursore.
   È una barra disegnata dal sito (.sbar, al posto di quella del browser): un clic o un tocco porta esattamente al punto toccato, il cursore si trascina. */
var paintBar=(function(){
  let raf=0;const root=document.documentElement;
  function paint(){raf=0;
    const art=lessons.find(l=>!l.hidden);if(!art)return;
    const cs=getComputedStyle(root),T=cs.getPropertyValue('--sb-text').trim(),Q=cs.getPropertyValue('--sb-quiz').trim()||cs.getPropertyValue('--theme').trim(),R=cs.getPropertyValue('--sb-recap').trim();
    const H=root.scrollHeight,sy=window.scrollY,parts=[];
    const add=(e,c)=>{const r=e.getBoundingClientRect();if(r.height>0)parts.push([(r.top+sy)/H*100,(r.bottom+sy)/H*100,c])};
    art.querySelectorAll(':scope > section.recap').forEach(s=>add(s,R));
    exerciseBlocks(art).forEach(e=>add(e,Q));
    parts.sort((a,b)=>a[0]-b[0]);
    let g=[],at=0;const f=v=>v.toFixed(3)+'%';
    parts.forEach(([a,b,c])=>{if(a>at)g.push(T+' '+f(at),T+' '+f(a));g.push(c+' '+f(Math.max(a,at)),c+' '+f(b));at=Math.max(at,b)});
    g.push(T+' '+f(at),T+' 100%');
    root.style.setProperty('--sbar','linear-gradient(to bottom,'+g.join(',')+')');
}
  const go=()=>{if(!raf)raf=requestAnimationFrame(paint)};
  try{new ResizeObserver(go).observe(document.body)}catch(e){}
  window.addEventListener('resize',go);
  try{new MutationObserver(go).observe(root,{attributes:true,attributeFilter:['data-theme']})}catch(e){}
  return go})();

var paintThumb=(function(){
  const root=document.documentElement;root.classList.add('lp');
  const bar=el('div','sbar'),th=el('div','sbth');bar.append(th);bar.setAttribute('aria-hidden','true');document.body.append(bar);
  let raf=0,drag=null;
  const geo=()=>{const H=root.scrollHeight,vh=window.innerHeight;return {H,vh,h:Math.min(vh,Math.max(40,vh*vh/H))}};
  function pos(){raf=0;const {H,vh,h}=geo();bar.hidden=H<=vh+1;if(bar.hidden)return;
    th.style.height=h+'px';th.style.transform='translateY('+Math.min(vh-h,window.scrollY/H*vh)+'px)'}
  const go=()=>{if(!raf)raf=requestAnimationFrame(pos)};
  window.addEventListener('scroll',go,{passive:true});window.addEventListener('resize',go);
  try{new ResizeObserver(go).observe(document.body)}catch(e){}
  /* il cursore con il bordo alto a quota top (in pixel dello schermo) corrisponde allo scorrimento top/altezza schermo × altezza pagina */
  const to=(top,smooth)=>{const {H,vh,h}=geo();top=Math.min(vh-h,Math.max(0,top));window.scrollTo({top:top/vh*H,behavior:smooth?'smooth':'instant'})};
  bar.addEventListener('pointerdown',e=>{e.preventDefault();try{bar.setPointerCapture(e.pointerId)}catch(_){}
    const r=th.getBoundingClientRect();
    if(e.clientY>=r.top&&e.clientY<=r.bottom)drag={off:e.clientY-r.top};
    else{drag={off:r.height/2,x:e.clientY};to(e.clientY-r.height/2,true)}
    bar.classList.add('on')});
  bar.addEventListener('pointermove',e=>{if(!drag)return;if(drag.x!==undefined){if(Math.abs(e.clientY-drag.x)<4)return;drag.x=undefined}to(e.clientY-drag.off,false)});
  const end=()=>{drag=null;bar.classList.remove('on')};bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
  return go})();

/* ---------- Avanzamento della lezione: percentuale a decine (0%, 10%, … 100%) ----------
   Su schermi larghi l'etichetta segue il cursore della barra di scorrimento; sugli altri sta in basso a sinistra ed è un pulsante che apre l'elenco delle sezioni (comodi.js).
   La percentuale conta solo il testo da studiare: della lezione aperta si tolgono i quiz, la sezione del quiz finale
   e i riquadri «lezione precedente / successiva», poi si misura quanta parte del resto è passata sopra il bordo inferiore dello schermo. */
var LETTO=0;
var paintProgress=(function(){
  const tag=el('button','prog');tag.type='button';tag.tabIndex=-1;tag.setAttribute('aria-hidden','true');document.body.append(tag);
  let raf=0;const root=document.documentElement;
  function paint(){raf=0;
    const art=lessons.find(l=>!l.hidden);if(!art){tag.hidden=true;return}tag.hidden=false;
    const sy=window.scrollY,vh=window.innerHeight,H=root.scrollHeight,r=art.getBoundingClientRect(),top=r.top+sy,bot=r.bottom+sy;
    /* tratti da escludere, uniti se si sovrappongono */
    const cut=[...exerciseBlocks(art),...art.querySelectorAll('.navend')].map(e=>{const b=e.getBoundingClientRect();return [b.top+sy,b.bottom+sy]})
      .filter(x=>x[1]>x[0]).sort((a,b)=>a[0]-b[0]).reduce((m,x)=>{const l=m[m.length-1];if(l&&x[0]<=l[1])l[1]=Math.max(l[1],x[1]);else m.push(x.slice());return m},[]);
    const study=y=>{const Y=Math.min(Math.max(y,top),bot);let v=Y-top;cut.forEach(([a,b])=>{v-=Math.max(0,Math.min(b,Y)-Math.max(a,top))});return v};
    const tot=study(bot),line=sy+vh;
    let p=tot>0?Math.min(1,Math.max(0,study(line)/tot)):0;if(line>=H-2)p=1;
    LETTO=p;tag.textContent=Math.floor(p*10+1e-9)*10+'%';
    if(window.innerWidth>=1280){
      /* centro del cursore: (scroll + metà schermo) / altezza pagina, riportato all'altezza dello schermo */
      const c=(sy+vh/2)/H*vh,hd=(document.querySelector('.top')||{offsetHeight:0}).offsetHeight;
      tag.style.top=Math.round(Math.min(vh-104,Math.max(hd+8,c-14)))+'px';tag.classList.remove('low')}
    else{tag.style.top='';tag.classList.add('low')}
    const b=tag.classList.contains('low');tag.tabIndex=b?0:-1;if(b){tag.removeAttribute('aria-hidden');tag.setAttribute('aria-label',UI.toc+', '+tag.textContent)}else{tag.setAttribute('aria-hidden','true');tag.removeAttribute('aria-label')}}
  const go=()=>{if(!raf)raf=requestAnimationFrame(paint)};
  window.addEventListener('scroll',go,{passive:true});window.addEventListener('resize',go);
  try{new ResizeObserver(go).observe(document.body)}catch(e){}
  return go})();

/* ---------- Ask AI: domande a Gemini sulle lezioni della materia; la chiave resta solo in questo browser ----------
   Veloce: risposta in streaming (il testo compare mentre arriva), ragionamento al livello «low»,
   modelli non disponibili ricordati e saltati. Contesto: la lezione aperta per intero, la mappa del corso
   e i passaggi delle altre lezioni più vicini alla domanda (o le lezioni citate per numero), così la richiesta resta piccola. */
var chiediAI;
(function(){
  const b=el('button','askbtn',UI.ask),p=el('div','askp');b.type='button';p.hidden=true;
  p.innerHTML='<div class="askh"><b>'+UI.ask+'</b><button type="button" class="askx" aria-label="'+TX.chiudi+'">'+icona.x+'</button></div><div class="asko" aria-live="polite"></div>'+
    '<div class="askq"></div><textarea rows="3" aria-label="'+UI.ask+'"></textarea><div class="ctl"><button type="button" class="btn solid">'+UI.askSend+'</button><button type="button" class="btn askk">'+UI.askKey+'</button></div>';
  document.body.append(b,p);
  const o=p.querySelector('.asko'),ta=p.querySelector('textarea'),go=p.querySelector('.solid');
  const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
  const key=ask=>{let k=ls('gemini-key');if(!k||ask){k=(prompt(UI.askPrompt)||'').trim();if(k)ls('gemini-key',k)}return k};
  b.onclick=()=>{p.hidden=!p.hidden;if(!p.hidden)ta.focus()};
  p.querySelector('.askx').onclick=()=>{p.hidden=true;b.focus()};
  p.addEventListener('keydown',e=>{if(e.key==='Escape'){p.hidden=true;b.focus()}});
  /* domande pronte: un tocco e partono. chiediAI(testo) apre il riquadro con il testo già scritto (comodi.js: passaggio selezionato, tasto A) */
  p.querySelector('.askq').append(...TX.aiRapide.map(t=>{const c=el('button','',t);c.type='button';c.onclick=()=>{ta.value=(ta.value.trim()?ta.value.trim()+'\n':'')+t;go.click()};return c}));
  /* il passaggio si mette davanti a quello che c'era già scritto; un passaggio citato prima viene sostituito */
  chiediAI=t=>{p.hidden=false;if(t)ta.value=t+ta.value.replace(new RegExp('^'+TX.aiCita.split('{t}')[0]+'[^»]*»\\n?'),'');ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)};
  p.querySelector('.askk').onclick=()=>{ls('gemini-skip','');key(true)};

  /* testo pulito di un nodo: niente figure, pulsanti o quiz; le formule già disegnate tornano in TeX */
  const BLK='p,h1,h2,h3,h4,li,div,figcaption,summary,tr,td,th,br,section,details';
  function clean(node){const c=node.cloneNode(true);
    c.querySelectorAll('.stage,svg,canvas,script,style,button,input,select,.navend,.toc,.parttag,.partend,.partstart,.q,.ctl,.hart,.hstat,.fine,.qsum').forEach(x=>x.remove());
    c.querySelectorAll('.katex-display,.katex').forEach(k=>{if(!k.isConnected&&!c.contains(k))return;
      const a=k.querySelector('annotation'),d=k.classList.contains('katex-display');
      k.replaceWith(a?(d?'\\['+a.textContent+'\\]':'\\('+a.textContent+'\\)'):k.textContent)});
    c.querySelectorAll(BLK).forEach(x=>x.append('\n'));
    return c.textContent.replace(/[ \t ]+/g,' ').replace(/\s*\n\s*/g,'\n').trim()}
  /* le lezioni a pezzi (una <section> ciascuno), calcolate una volta sola */
  let CH=null,MAP='';
  function index(){if(CH)return;CH=[];
    MAP=lessons.map(l=>{const hs=[...l.querySelectorAll('h2')].map(h=>h.textContent.trim()).join('; ');
      return l.dataset.n+' · '+l.dataset.title+(hs?' ('+hs+')':'')}).join('\n');
    lessons.forEach(l=>l.querySelectorAll(':scope > section').forEach(s=>{const t=clean(s);if(t.length>80)CH.push({n:+l.dataset.n,t})}))}
  /* ricerca per parole: radici di 5 lettere, pesate per rarità */
  const words=t=>(t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').match(/[a-z0-9]{4,}/g)||[]).map(w=>w.slice(0,5));
  function related(q,cur,budget){
    const qs=[...new Set(words(q))];if(!qs.length)return [];
    const df={};CH.forEach(c=>{c.w=c.w||new Set(words(c.t));qs.forEach(w=>{if(c.w.has(w))df[w]=(df[w]||0)+1})});
    return CH.filter(c=>c.n!==cur).map(c=>({c,s:qs.reduce((a,w)=>a+(c.w.has(w)?Math.log(1+CH.length/df[w]):0),0)/Math.sqrt(1+c.t.length/1500)}))
      .filter(x=>x.s>0).sort((a,b)=>b.s-a.s).filter(x=>(budget-=x.c.t.length)>0).map(x=>x.c)}
  /* i quiz della lezione aperta, con risposta giusta, spiegazione e risposta già data dallo studente (localStorage) */
  const plain=h=>{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('.katex').forEach(k=>{const a=k.querySelector('annotation');k.replaceWith(a?'\\('+a.textContent+'\\)':k.textContent)});return d.textContent.replace(/\s+/g,' ').trim()};
  function quizText(art){const out=[];let inq=0;
    art.querySelectorAll('[data-quiz]').forEach(r=>{const f=QZ[r.dataset.quiz];if(!f)return;let qs;try{qs=f()}catch(_){return}
      const fin=!r.classList.contains('inq'),sec=r.closest('section'),h=sec&&sec.querySelector('h2,h3');
      qs.forEach((x,i)=>{let v=null;try{v=localStorage.getItem(quizKey(r,i,x))}catch(_){}
        const L='ABCDEFGH',st=v===null?'not answered yet':('answered '+L[+v]+(+v===x.a?' (correct)':' (wrong)'));
        out.push((fin?'FINAL QUIZ, '+UI.qnum+' '+(i+1):'IN-TEXT QUIZ '+(++inq)+(h?' (section «'+plain(h.innerHTML)+'»)':''))+': '+plain(x.q)+'\n'+
          x.o.map((o,j)=>L[j]+') '+plain(o)).join('\n')+'\nCorrect: '+L[x.a]+'. Explanation: '+plain(x.e)+' Hint: '+plain(x.h||'')+'\nStudent: '+st)})});
    art.querySelectorAll('[data-ex]').forEach(r=>{const f=EX[r.dataset.ex];if(!f)return;let x;try{x=f()}catch(_){return}
      out.push('EXERCISE ('+UI.exTag+'): '+plain(x.q)+'\nFields and correct values: '+x.f.map(z=>plain(z.l)+' = '+z.a).join('; ')+'\nHint: '+plain(x.h)+'\nSolution: '+plain(x.s))});
    art.querySelectorAll('[data-sql]').forEach(r=>{const f=SQLX[r.dataset.sql];if(!f)return;let x;try{x=f()}catch(_){return}
      out.push('SQL GYM (tables: '+(SQLDB[x.db]||'').replace(/\s+/g,' ').slice(0,1500)+')\n'+x.t.map((t,i)=>UI.sqlTask+' '+(i+1)+': '+plain(t.q)+'\nSolution: '+t.sol).join('\n'))});
    return out.length?'QUIZZES OF THE OPEN LESSON (the student sees final-quiz questions numbered as below). If the student asks about a quiz they have not answered yet, guide them with hints and reasoning first and give the answer only if they explicitly ask for it; if they already answered, explain why the correct option is right and why theirs is wrong.\n'+out.join('\n\n'):''}
  function context(q,cur){index();
    const art=byN(cur),parts=['COURSE: '+document.title+'\nLESSONS:\n'+MAP,'OPEN LESSON '+cur+':\n'+clean(art).slice(0,40000)],qt=quizText(art);if(qt)parts.push(qt.slice(0,20000));
    /* lezioni citate per numero nella domanda: intere */
    const named=[...new Set([...q.matchAll(/\b(?:lezione|lezioni|lesson|lessons|lez\.?|l)\s*(\d{1,2})\b/gi)].map(m=>+m[1]))].filter(n=>n!==cur&&NUMS.includes(n)).slice(0,3);
    named.forEach(n=>parts.push('LESSON '+n+':\n'+clean(byN(n)).slice(0,30000)));
    if(!named.length){const r=related(q,cur,14000);
      if(r.length)parts.push('EXCERPTS FROM OTHER LESSONS:\n'+r.map(c=>'[lesson '+c.n+'] '+c.t).join('\n\n'))}
    return parts.join('\n\n')}

  /* risposta leggibile: grassetto, codice, elenchi, formule con KaTeX */
  const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  function show(t,final){if(!final){o.textContent=t;return}
    o.innerHTML=esc(t).replace(/```[a-z]*\n?([\s\S]*?)```/g,'<code class="askc">$1</code>').replace(/`([^`\n]+)`/g,'<code>$1</code>')
      .replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/^[ \t]*[*-] /gm,'• ').replace(/^#{1,4} +(.*)$/gm,'<b>$1</b>');
    renderMath(o)}

  /* modelli in ordine di preferenza, scelti misurando i tempi con la chiave vera (23 novembre 2026, contesto di una lezione, circa 8.000 token):
     gemini-3.5-flash-lite prima parola in 0,7-1 s; gemini-3.1-flash-lite circa 1 s; gemini-3.5-flash 6-13 s;
     gemini-4-hydrogen nessuna risposta dopo oltre 40 s anche per una domanda di una riga; gemini-3.8-flash e 3.6-flash spesso 503 (troppa richiesta).
     Se un modello non manda la prima parola entro WAIT ms si passa al successivo; quelli che rispondono «non esiste» vengono ricordati e saltati. */
  const MODELS=[['gemini-3.5-flash-lite',{thinkingLevel:'low'}],['gemini-3.1-flash-lite',{thinkingLevel:'low'}],['gemini-3.5-flash',{thinkingLevel:'low'}]],WAIT=8000;
  let hist=[],histN=null,ctrl=null;
  /* archivio: ogni domanda, con la lezione da cui nasce e la risposta, resta in questo browser
     (chiave «domande-ai», al massimo le ultime 300); serve a capire che domande sorgono e a migliorare le lezioni future */
  function save(q,n,ans,model,err){try{const l=byN(n);
    const L=JSON.parse(localStorage.getItem('domande-ai')||'[]');
    L.push({id:Date.now(),quando:new Date().toISOString(),materia:location.pathname.split('/').filter(Boolean)[0]||'',corso:document.title,lezione:n,titolo:l?l.dataset.title:'',domanda:q,risposta:ans,modello:model,errore:err});
    localStorage.setItem('domande-ai',JSON.stringify(L.slice(-300)))}catch(e){}}
  go.onclick=async()=>{const q=ta.value.trim(),k=q&&key();if(!k)return;
    const cur=(lessons.find(l=>!l.hidden)||lessons[0]).dataset.n|0;
    if(histN!==cur){hist=[];histN=cur}
    if(ctrl)ctrl.abort();ctrl=new AbortController();const sig=ctrl.signal;
    o.textContent='…';go.disabled=true;ta.value='';
    const contents=[{role:'user',parts:[{text:context(q,cur)}]},{role:'model',parts:[{text:'OK.'}]},...hist,{role:'user',parts:[{text:q}]}];
    const skip=ls('gemini-skip').split(',');let txt='',err='',used='';
    try{for(const [m,th] of MODELS){if(skip.includes(m))continue;if(sig.aborted)break;used=m;
        /* ogni modello ha il suo interruttore: si spegne se la prima parola non arriva entro WAIT ms */
        const one=new AbortController(),stop=()=>one.abort();sig.addEventListener('abort',stop);
        let slow=false,timer=setTimeout(()=>{slow=true;one.abort()},WAIT);
        try{
        const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':streamGenerateContent?alt=sse',{method:'POST',signal:one.signal,
          headers:{'Content-Type':'application/json','x-goog-api-key':k},
          body:JSON.stringify({systemInstruction:{parts:[{text:UI.askSys+' '+UI.askFmt}]},contents,generationConfig:{thinkingConfig:th,maxOutputTokens:2048}})});
        if(!r.ok){let j={};try{j=await r.json()}catch(e){}err=(j.error&&j.error.message)||('HTTP '+r.status);
          if(/api key/i.test(err))break;
          if(r.status===404){skip.push(m);ls('gemini-skip',skip.filter(Boolean).join(','))}
          if([400,404,429,500,503].includes(r.status))continue;break}
        err='';const rd=r.body.getReader(),dec=new TextDecoder();let buf='';
        for(;;){const {done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});
          let i;while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);
            if(!line.startsWith('data:'))continue;
            try{const j=JSON.parse(line.slice(5)),c=j.candidates&&j.candidates[0];
              if(c&&c.content&&c.content.parts)txt+=c.content.parts.filter(x=>!x.thought).map(x=>x.text||'').join('');
              if(j.error)err=j.error.message}catch(e){}}
          if(txt&&timer){clearTimeout(timer);timer=0}
          show(txt,false)}
        break}
        catch(e){if(sig.aborted)throw e;if(txt)break;err=slow?m+': '+UI.askSlow:String(e)}
        finally{clearTimeout(timer);sig.removeEventListener('abort',stop)}}
      if(txt){show(txt,true);hist.push({role:'user',parts:[{text:q}]},{role:'model',parts:[{text:txt}]});hist=hist.slice(-6)}
      else o.textContent=err||'Error'}
    catch(e){if(e.name!=='AbortError'){o.textContent=txt||String(e);err=err||String(e)}}
    save(q,cur,txt,used,txt?'':err)
    if(!sig.aborted)go.disabled=false};
  ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();go.click()}});
})();

/* ---------- Scarica le lezioni in Markdown (fonte per NotebookLM e simili, che non possono entrare nel sito protetto) ----------
   Testo, tabelle, codice, formule in LaTeX, didascalie delle figure, mappe mentali e quiz con risposta e spiegazione. Si chiede dall'indice del corso. */
var scaricaMd;
(function(){
  if(!lessons.length)return;
  const sp=t=>t.replace(/[ \t ]+/g,' ');
  function inl(n){let o='';n.childNodes.forEach(c=>{
    if(c.nodeType===3){o+=c.nodeValue;return}if(c.nodeType!==1)return;
    if(c.classList.contains('katex')||c.classList.contains('katex-display')){const a=c.querySelector('annotation');o+=a?(c.classList.contains('katex-display')?'\\['+a.textContent+'\\]':'\\('+a.textContent+'\\)'):c.textContent;return}
    const t=c.tagName;if(t==='BR'){o+='\n';return}
    const x=inl(c),w=(m)=>x.trim()?x.match(/^\s*/)[0]+m+x.trim()+m+x.match(/\s*$/)[0]:x;if(t==='STRONG'||t==='B')o+=w('**');else if(t==='EM'||t==='I')o+=w('*');else if(t==='CODE')o+='`'+c.textContent+'`';
    else if(t==='SUB')o+='_'+x;else if(t==='SUP')o+='^'+x;else o+=x});return sp(o)}
  const plain=h=>{const d=document.createElement('div');d.innerHTML=h;return inl(d).replace(/\s+/g,' ').trim()};
  function quizMd(r){const f=QZ[r.dataset.quiz];if(!f)return '';let qs;try{qs=f()}catch(_){return ''}const fin=!r.classList.contains('inq'),L='ABCDEFGH';
    return qs.map((q,i)=>'**'+(fin?UI.qnum+' '+(i+1):UI.dlInq)+'.** '+plain(q.q)+'\n\n'+q.o.map((o,j)=>L[j]+') '+plain(o)).join('\n')+'\n\n'+UI.dlAns+': '+L[q.a]+') '+plain(q.o[q.a])+'\n\n'+UI.dlExp+': '+plain(q.e)+'\n').join('\n')}
  function mapMd(k){const m=MAPPA[k];if(!m)return '';return '**'+UI.dlMap+': '+plain(m.c)+'**\n\n'+m.r.map(r=>'- '+plain(r.t)+'\n'+r.v.map(v=>'  - '+plain(v)).join('\n')).join('\n')+'\n'}
  function tableMd(t){const rows=[...t.querySelectorAll('tr')].map(r=>[...r.children].map(c=>inl(c).replace(/\|/g,'/').replace(/\s+/g,' ').trim()));if(!rows.length)return '';
    const w=Math.max(...rows.map(r=>r.length));rows.forEach(r=>{while(r.length<w)r.push('')});
    return ['| '+rows[0].join(' | ')+' |','|'+rows[0].map(()=>' --- |').join('')].concat(rows.slice(1).map(r=>'| '+r.join(' | ')+' |')).join('\n')+'\n'}
  function block(n){let o='';[...n.children].forEach(c=>{const t=c.tagName,cl=c.classList;
    if(cl.contains('toc')||cl.contains('parttag')||cl.contains('navend')||cl.contains('partstart')||cl.contains('partend')||cl.contains('lvid')||cl.contains('fine')||cl.contains('qsum')||t==='SCRIPT')return;
    if(/^H[1-4]$/.test(t)){o+='#'.repeat(+t[1]+1)+' '+inl(c).trim()+'\n\n';return}
    if(t==='P'){const x=inl(c).trim();if(x)o+=x+'\n\n';return}
    if(t==='PRE'){o+='```\n'+c.textContent.replace(/\n+$/,'')+'\n```\n\n';return}
    if(t==='TABLE'){o+=tableMd(c)+'\n';return}
    if(t==='FIGURE'){const m=c.querySelector('[data-mappa]'),cap=c.querySelector('figcaption');if(m)o+=mapMd(m.dataset.mappa)+'\n';
      if(cap)o+='> '+(m?'':UI.dlFig+': ')+inl(cap).trim()+'\n\n';return}
    if(cl.contains('quiz')){o+=quizMd(c)+'\n';return}
    if(c.dataset&&c.dataset.ex){const f=EX[c.dataset.ex];if(f){const x=f();o+='**'+UI.exTag+'.** '+plain(x.q)+'\n\n'+x.f.map(z=>'- '+plain(z.l)+': '+String(z.a).replace('.',',')).join('\n')+'\n\n'+UI.exSol+': '+plain(x.s)+'\n\n'}return}
    if(c.dataset&&c.dataset.sql){const f=SQLX[c.dataset.sql];if(f){const x=f();o+='**Palestra SQL.**\n\n```sql\n'+(SQLDB[x.db]||'').trim()+'\n```\n\n'+x.t.map((t,i)=>UI.sqlTask+' '+(i+1)+'. '+plain(t.q)+'\n\n```sql\n'+t.sol+'\n```\n').join('\n')+'\n'}return}
    if(cl.contains('eq')){o+=inl(c).trim()+'\n\n';return}
    if(t==='DETAILS'){const s=c.querySelector('summary');o+=(s?'**'+inl(s).trim()+'**\n\n':'')+block(c);return}
    if(t==='SUMMARY')return;
    if(c.querySelector('table')&&cl.contains('scroll')){c.querySelectorAll('table').forEach(x=>o+=tableMd(x)+'\n');return}
    if(cl.contains('examend')){o+='> '+inl(c).trim()+'\n\n';return}
    o+=block(c)});return o}
  scaricaMd=()=>{
    let md='# '+document.title+'\n\n';const fo=document.querySelector('footer');
    lessons.forEach(l=>{const lab=l.dataset.label||(UI.dlLesson+' '+l.dataset.n),d=l.dataset.docente;
      md+='\n---\n\n## '+lab+' · '+l.dataset.title+(d?' ('+d+')':'')+'\n\n';
      l.querySelectorAll(':scope > section').forEach(s=>{const c=s.querySelector('.col')||s;
        const h=s.classList.contains('hero');if(h){const ch=c.querySelector('.chap'),de=c.querySelector('.desc');md+=(ch?'*'+inl(ch).trim()+'*\n\n':'')+(de?inl(de).trim()+'\n\n':'');return}
        md+=block(c)})});
    if(fo)md+='\n---\n\n'+block(fo.querySelector('.col')||fo);
    md=md.replace(/\n{3,}/g,'\n\n');
    const mid=(document.querySelector('.lang a[data-mid]')||{dataset:{}}).dataset.mid||location.pathname.split('/').filter(Boolean)[0]||'lezioni';
    const lang=document.documentElement.lang||'it',a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));a.download=mid+'-'+lang+'.md';document.body.append(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)};
})();
try{progresso()}catch(e){console.error(e)}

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

/* griglia che subisce lentamente trasformazioni lineari: nella barra in alto di ogni pagina e, più grande, nell'apertura della pagina iniziale.
   Lì si vedono anche i due vettori di base (verde e rosso) e il quadratino unitario, la cui area è il determinante: con il mouse le due frecce si trascinano. */
(function(){
  const MS=[[1,0,0,1],[1,.9,0,1],[.82,.5,-.5,.82],[1.25,.25,.35,.8],[.7,-.45,.6,1.05],[1,0,0,1]],SEG=7,HOLD=1.6,TOT=(MS.length-1)*(SEG+HOLD);
  const ez=t=>t*t*t*(t*(6*t-15)+10),still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const auto=sec=>{const u=sec%TOT,k=Math.floor(u/(SEG+HOLD)),f=ez(Math.min(1,(u-k*(SEG+HOLD))/SEG)),A=MS[k],B=MS[k+1];return A.map((v,i)=>v+(B[i]-v)*f)};
  function griglia(host,o){
    const cv=document.createElement('canvas');if(!cv.getContext)return;cv.className=o.cls;cv.setAttribute('aria-hidden','true');host.insertBefore(cv,host.firstChild);const c=cv.getContext('2d');
    let W=0,H=0,raf=null,t0=null,visto=true,m=[1,0,0,1],s,ox,oy,mio=null,presa=-1,lascia=0,da=null;
    function size(){const d=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);[s,ox,oy]=o.misure(W,H)}
    /* m = [a,b,c,d]: la prima colonna è l'immagine del vettore verde, la seconda del rosso */
    const P=(x,y)=>{const X=m[0]*x+m[1]*y,Y=m[2]*x+m[3]*y;return [ox+s*(X+o.sk*Y),oy-s*Y*o.sq]};
    function freccia(x,y,col){const p=P(0,0),q=P(x,y),a=Math.atan2(q[1]-p[1],q[0]-p[0]),L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<14)return;c.strokeStyle=c.fillStyle=col;c.lineWidth=4;c.lineCap='round';
      c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0]-Math.cos(a)*10,q[1]-Math.sin(a)*10);c.stroke();c.beginPath();c.moveTo(q[0],q[1]);[2.72,-2.72].forEach(g=>c.lineTo(q[0]+Math.cos(a+g)*16,q[1]+Math.sin(a+g)*16));c.closePath();c.fill()}
    function draw(){c.clearRect(0,0,W,H);const N=o.n;
      for(let pass=0;pass<2;pass++)for(let i=-N;i<=N;i++){const main=i%4===0;if((pass===1)!==main)continue;c.strokeStyle=main?o.forte:o.lieve;c.lineWidth=main?1.2:1;
        let a=P(i,-90),b=P(i,90);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();a=P(-90,i);b=P(90,i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
      if(!o.vettori)return;const q=[P(0,0),P(1,0),P(1,1),P(0,1)];c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='rgba(255,255,0,.16)';c.fill();c.strokeStyle='rgba(255,255,0,.55)';c.lineWidth=1.5;c.stroke();
      freccia(1,0,'#83C167');freccia(0,1,'#FC6255');c.fillStyle='#fff';c.beginPath();c.arc(ox,oy,4.5,0,7);c.fill();
      if(o.dice)o.dice(m[0]*m[3]-m[1]*m[2])}
    function passo(ts){if(t0==null)t0=ts;const A=auto((ts-t0)/1000);
      if(mio){if(presa<0){const k=(ts-lascia-1800)/1600;if(k>=1){mio=null;m=A}else if(k>0){if(!da)da=mio.slice();const e=ez(k);m=da.map((v,i)=>v+(A[i]-v)*e)}else m=mio.slice()}else m=mio.slice()}else m=A;
      draw();raf=requestAnimationFrame(passo)}
    const start=()=>{if(!raf&&!still&&!document.hidden&&visto)raf=requestAnimationFrame(passo)},stop=()=>{if(raf){cancelAnimationFrame(raf);raf=null}};
    size();draw();start();window.addEventListener('resize',()=>{size();draw()});document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
    if(window.IntersectionObserver)new IntersectionObserver(e=>{visto=e[0].isIntersecting;visto?start():stop()}).observe(cv);
    if(!o.vettori)return;
    const loc=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]},punta=p=>[[1,0],[0,1]].findIndex(v=>{const q=P(v[0],v[1]);return Math.hypot(q[0]-p[0],q[1]-p[1])<26});
    cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const p=loc(e);if(presa<0){cv.style.cursor=punta(p)>=0?'grab':'';return}
      const Y=(oy-p[1])/(s*o.sq),X=(p[0]-ox)/s-o.sk*Y,r=v=>Math.max(-2.4,Math.min(2.4,Math.round(v*20)/20));mio[presa]=r(X);mio[presa+2]=r(Y);m=mio.slice();if(!raf)draw()});
    cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;const k=punta(loc(e));if(k<0)return;e.preventDefault();presa=k;mio=m.slice();da=null;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
    ['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{if(presa<0)return;presa=-1;lascia=performance.now();da=null;cv.style.cursor=''}))}
  const top=document.querySelector('.top');if(top)griglia(top,{cls:'tg',n:64,sk:-.32,sq:.62,forte:'rgba(88,160,230,.42)',lieve:'rgba(255,255,255,.13)',misure:(W,H)=>[34,W*.2,H/2+6]});
  const casa=document.querySelector('.hero.casa');if(casa){const det=document.createElement('p');det.className='det';det.setAttribute('aria-hidden','true');casa.append(det);
    griglia(casa,{cls:'tgc',n:26,sk:0,sq:1,vettori:true,forte:'rgba(88,160,230,.5)',lieve:'rgba(140,190,235,.17)',misure:(W,H)=>W>900?[92,W*.74,H*.62]:[46,W*.8,H*.25],
      dice:d=>{const t='det = '+(Math.round(d*100)/100).toFixed(2).replace('.',',').replace('-','−');if(det.textContent!==t)det.textContent=t}})}
})();

})();
