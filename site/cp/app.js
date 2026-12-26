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

/* Computer Programming: interface in English and small drawing helpers shared by the lessons */
Object.assign(UI,{check:'Check',pickFirst:'Pick an answer first.',right:'Correct.',wrong:'Not quite.',play:'Play',pause:'Pause',seek:'Position in the animation',
  prev:'Previous lesson',next:'Next lesson',toLight:'Switch to light theme',toDark:'Switch to dark theme',ask:'Ask AI',askSend:'Ask',askKey:'Change key',askPrompt:'Gemini API key (kept only in this browser):',
  qnum:'Question',dl:'Download the lessons (Markdown, for NotebookLM)',dlFig:'Figure',dlMap:'Mind map',dlQuiz:'Quiz',dlAns:'Correct answer',dlExp:'Explanation',dlHint:'Hint',dlLesson:'Lesson',dlInq:'In-text quiz',reveal:'Show the solution',toc:'In this lesson',noLang:'This lesson is not available in this language yet',exTag:'Work it out',exCheck:'Check',exEmpty:'Type a number in each box.',exRight:'Correct!',exWrong:'Not yet.',exSol:'Solution',
  vTitle:'Lesson video',vLang:{en:'in English',it:'in Italian'},vCC:'Captions',vSpeed:'Speed',vFull:'Full screen',vChapters:'Chapters',stelle:'stars',stella:'Star earned!',misTag:'Mission',tuQui:'you',progQuiz:'quizzes solved',progEx:'exercises',progAll:'Lesson completed!',expl:'Why',askSys:'You are a tutor. Answer in English, briefly and clearly, based on the lessons provided: first the open lesson, then the course map and the excerpts from other lessons. When you use another lesson, say which one. If the question goes beyond the course, say so.',
  askSlow:'no reply in time, trying the next model.',
  askFmt:'Write formulas in LaTeX between \\( \\) or \\[ \\], never with dollar signs.'});
/* colour roles of this subject: ndarray and its data BLUE, Python list PUR, header and metadata ORG, pointers and results PINK,
   bits set to 1 and the estimate of pi YEL, views TEAL, correct GRN, overflow and errors RED, virtual copies dashed grey */
const ARR=BLUE,LST=PUR,HDR=ORG,PTR=PINK,ONE=YEL,VW=TEAL;
Object.assign(MAC,{'\\bits':col(ORG,'b'),'\\Npts':col(ORG,'n'),'\\Nin':col(PINK,R`n_{\text{in}}`),'\\piest':col(YEL,R`\hat\pi`),'\\dimd':col(ORG,'d')});
/* lessons 7 to 24: costs and energies YEL, probabilities TEAL, the transition matrix and derivatives BLUE, proposals and the record of past decisions PUR,
   acceptance GRN, parameters of the methods (temperature, step size, k) ORG, the optimum PINK */
Object.assign(MAC,{'\\Cst':col(YEL,'c'),'\\En':col(YEL,'E'),'\\ff':col(YEL,'f'),'\\gg':col(YEL,'g'),'\\Dc':col(YEL,R`\Delta c`),'\\rv':col(YEL,'r'),
  '\\prho':col(TEAL,R`\rho`),'\\PP':col(TEAL,'P'),'\\Qm':col(BLUE,'Q'),'\\Cm':col(PUR,'C'),'\\Am':col(GRN,'A'),
  '\\Tt':col(ORG,'T'),'\\bbt':col(ORG,R`\beta`),'\\al':col(ORG,R`\alpha`),'\\dl':col(ORG,R`\delta`),'\\kk':col(ORG,'k'),'\\prz':col(ORG,'p'),
  '\\xst':col(PINK,'x^*'),'\\gr':col(BLUE,R`\nabla f`),'\\df':col(BLUE,"f'"),'\\ddf':col(PUR,"f''"),'\\Hs':col(PUR,R`\nabla^2 f`),'\\wh':col(PUR,R`\text{whence}`),'\\wij':col(ORG,'w'),'\\pk':col(GRN,'p')});
/* numbers in English: point as decimal separator, trailing zeros removed; fk adds thousands separators */
const fe=(v,d)=>{const p=Math.pow(10,d===undefined?2:d);return String(Math.round(v*p)/p).replace('-','−')};
const fk=v=>Math.round(v).toLocaleString('en-US');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rect=(x,y,w,h,f,st,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||'none')+'"'+(st?' stroke="'+st+'"':'')+(o||'')+'/>';
const line=(x1,y1,x2,y2,c,w,o)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||1.5)+'"'+(o||'')+'/>';
/* label with a black outline, readable over lines */
const lbl=(x,y,t,c,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||13.5)+'" text-anchor="'+(o.a||'middle')+'"'+(o.w?' font-weight="'+o.w+'"':'')+' style="paint-order:stroke;stroke:#000;stroke-width:4px;fill:'+(c||'#fff')+'">'+t+'</text>'};
const MONO='font-family:ui-monospace,Menlo,Consolas,monospace';
const mono=(x,y,t,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||13)+'" text-anchor="'+(o.a||'start')+'"'+(o.w?' font-weight="'+o.w+'"':'')+' style="'+MONO+';fill:'+(o.f||'#ddd')+'">'+t+'</text>'};
/* seeded random numbers, so every figure shows the same sample on every visit */
const lcg=seed=>{let x=seed;return()=>{x=(x*16807)%2147483647;return (x-1)/2147483646}};
/* English slider: label, value on the right formatted by show(v) */
const sld=(label,min,max,step,val,on,show)=>{
  const l=el('label','sl'),s=el('span','',label),i=el('input'),v=el('span','v');
  i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;
  i.oninput=()=>{v.textContent=show(+i.value);on(+i.value)};v.textContent=show(val);
  l.append(s,i,v);return l;
};
/* a grid of cells with numbers. vals: 2-d array; o: cw, ch, f (text colour), fill(i,j), dash(i,j) for virtual cells, s font size */
function grid(x,y,vals,o){
  o=o||{};const cw=o.cw||34,ch=o.ch||30,fs=o.s||14;let s='';
  vals.forEach((row,i)=>row.forEach((v,j)=>{const X=x+j*cw,Y=y+i*ch,dv=o.dash&&o.dash(i,j);
    s+=rect(X,Y,cw,ch,(o.fill&&o.fill(i,j))||'#0d0d0d',dv?'#666':'#555',dv?' stroke-dasharray="3 3"':'')+
      (v===''||v===null||v===undefined?'':tx(X+cw/2,Y+ch/2+fs*0.36,v,{s:fs,f:dv?'#7a7a7a':(o.fc&&o.fc(i,j))||o.f||'#fff'}))}));
  return s;
}
/* python keywords in pre.code blocks, comments in grey (text nodes outside coloured spans only) */
const PYK=/\b(import|from|as|for|in|if|else|def|return|while|True|False|None|and|or|not|print)\b/g;
function codeHL(root){root.querySelectorAll('pre.code:not([data-hl])').forEach(pre=>{pre.dataset.hl=1;
  [...pre.childNodes].forEach(n=>{if(n.nodeType!==3)return;
    const html=n.nodeValue.split('\n').map(ln=>{const k=ln.indexOf('#');const a=k<0?ln:ln.slice(0,k),c=k<0?'':ln.slice(k);
      return esc(a).replace(PYK,m=>'<span class="kw">'+m+'</span>')+(c?'<span style="color:var(--dim)">'+esc(c)+'</span>':'')}).join('\n');
    const sp=document.createElement('span');sp.innerHTML=html;n.replaceWith(...sp.childNodes)})})}
/* arrow markers, one id per figure */
const arrowM=(id,c)=>'<defs>'+arrowDef(id,c)+'</defs>';

/* miniatures: each one recalls the main figure of its lesson */
(function(){
  const sv=s=>'<svg viewBox="0 0 108 72" aria-hidden="true">'+s+'</svg>';
  /* lesson 1: the 4-bit wheel with the seam between 7 and -8 */
  let t='<circle cx="54" cy="36" r="24" fill="none" stroke="#555" stroke-width="2"/>';
  for(let k=0;k<16;k++){const a=(-90+k*22.5)*Math.PI/180;t+='<circle cx="'+(54+24*Math.cos(a)).toFixed(1)+'" cy="'+(36+24*Math.sin(a)).toFixed(1)+'" r="2.6" fill="'+(k<8?BLUE:PUR)+'"/>'}
  const s1=(-90+7.5*22.5)*Math.PI/180;t+='<line x1="'+(54+14*Math.cos(s1)).toFixed(1)+'" y1="'+(36+14*Math.sin(s1)).toFixed(1)+'" x2="'+(54+33*Math.cos(s1)).toFixed(1)+'" y2="'+(36+33*Math.sin(s1)).toFixed(1)+'" stroke="'+RED+'" stroke-width="2.5"/>';
  THUMB[1]=sv(t);
  /* lesson 2: pointer, header, contiguous data */
  t='<line x1="6" y1="44" x2="102" y2="44" stroke="#444"/><line x1="6" y1="58" x2="102" y2="58" stroke="#444"/>'+
    '<rect x="12" y="44" width="12" height="14" fill="'+PINK+'" fill-opacity=".7"/><rect x="50" y="44" width="14" height="14" fill="'+ORG+'" fill-opacity=".8"/>';
  for(let k=0;k<4;k++)t+='<rect x="'+(66+k*9)+'" y="45" width="7" height="12" fill="'+BLUE+'" fill-opacity=".75"/>';
  t+='<path d="M18 44C18 18 52 18 56 40" fill="none" stroke="'+PINK+'" stroke-width="2"/>';
  THUMB[2]=sv(t);
  /* lesson 3: Monte Carlo points and the quarter circle */
  t='<rect x="30" y="8" width="56" height="56" fill="none" stroke="#666"/>';
  let sd=11;const r=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646};for(let k=0;k<70;k++){const x=r(),y=r();t+='<circle cx="'+(30+x*56).toFixed(1)+'" cy="'+(64-y*56).toFixed(1)+'" r="1.6" fill="'+(x*x+y*y<=1?BLUE:'#666')+'"/>'}
  t+='<path d="M86 64A56 56 0 0 0 30 8" fill="none" stroke="'+YEL+'" stroke-width="2"/>';
  THUMB[3]=sv(t);
  /* lesson 4: a small configuration graph with a local minimum */
  t='';const g4=[[20,52],[40,22],[60,46],[82,20],[92,54]],e4=[[0,1],[1,2],[2,3],[3,4],[0,2],[2,4]];
  e4.forEach(([a,b])=>{t+='<line x1="'+g4[a][0]+'" y1="'+g4[a][1]+'" x2="'+g4[b][0]+'" y2="'+g4[b][1]+'" stroke="#555" stroke-width="2"/>'});
  g4.forEach((p,k)=>{t+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="#111" stroke="'+(k===2?PUR:k===4?PINK:'#999')+'" stroke-width="2.5"/>'});
  t+='<path d="M24 46Q34 30 54 44" fill="none" stroke="'+GRN+'" stroke-width="2"/>';
  THUMB[4]=sv(t);
  /* lesson 5: a TSP route through random cities */
  t='';sd=77;const pts5=[];for(let k=0;k<12;k++){const a=2*Math.PI*k/12;pts5.push([54+30*Math.cos(a)+(r()-.5)*10,36+24*Math.sin(a)+(r()-.5)*8])}
  t+='<path d="M'+pts5.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z" fill="none" stroke="'+PINK+'" stroke-width="2"/>';
  pts5.forEach(p=>{t+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="2.4" fill="#fff"/>'});
  THUMB[5]=sv(t);
  /* lesson 6: two objects, one shared array */
  t='<rect x="10" y="10" width="34" height="18" fill="none" stroke="#999"/><rect x="10" y="44" width="34" height="18" fill="none" stroke="#999"/>';
  for(let k=0;k<4;k++)t+='<rect x="'+(62+k*10)+'" y="28" width="9" height="16" fill="'+BLUE+'" fill-opacity=".75"/>';
  t+='<path d="M44 19C56 19 54 32 62 34" fill="none" stroke="'+PINK+'" stroke-width="2"/><path d="M44 53C56 53 54 40 62 38" fill="none" stroke="'+PINK+'" stroke-width="2"/>';
  THUMB[6]=sv(t);
  const L=(a,b,c,d,k,w,o)=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+k+'" stroke-width="'+(w||2)+'"'+(o||'')+'/>',C=(x,y,q,f,st,w)=>'<circle cx="'+(+x).toFixed(1)+'" cy="'+(+y).toFixed(1)+'" r="'+q+'" fill="'+f+'"'+(st?' stroke="'+st+'" stroke-width="'+(w||2)+'"':'')+'/>',B=(x,y,w,h,f,st,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(st?' stroke="'+st+'"':'')+(o||'')+'/>',P=(d,k,w,o)=>'<path d="'+d+'" fill="none" stroke="'+k+'" stroke-width="'+(w||2)+'"'+(o||'')+'/>';
  /* 7: a cloud of walkers */
  t='';sd=5;for(let k=1;k<7;k++)t+=L(0,k*12-6,108,k*12-6,'#1f1f1f',1)+L(k*18-9,0,k*18-9,72,'#1f1f1f',1);for(let k=0;k<110;k++){const a=2*Math.PI*r(),q=Math.sqrt(-2*Math.log(1-r()))*13;t+=C(54+q*Math.cos(a),36+q*.8*Math.sin(a),1.5,TEAL)}t+=P('M54 36v-6h7v-7h6v7h7v6h-7','#fff',1.8);THUMB[7]=sv(t);
  /* 8: three states and their flows */
  t=P('M26 30Q40 14 54 30',GRN,2.4)+P('M54 42Q40 58 26 42',PUR,2.4)+P('M58 30Q72 14 84 30',GRN,2.4)+P('M84 42Q72 58 58 42',PUR,2.4)+C(22,36,11,'#111',TEAL,2.6)+C(56,36,8,'#111',TEAL,2.6)+C(88,36,8,'#111',TEAL,2.6);THUMB[8]=sv(t);
  /* 9: a ball over an energy landscape */
  t=P('M6 14C16 52 28 56 38 42S52 20 62 40 78 70 88 52 98 24 102 12',YEL,2.4)+C(37,34,5,ORG,'#000')+P('M42 28Q52 8 64 30',ORG,1.8,' stroke-dasharray="3 3"')+C(79,60,3,PINK);THUMB[9]=sv(t);
  /* 10: cost going down with beta going up */
  t=L(14,60,100,60,'#888',1.5)+L(14,8,14,60,'#888',1.5)+P('M16 14C30 15 34 30 48 40S80 54 98 55',YEL,2.6)+P('M16 58L98 14',ORG,2,' stroke-dasharray="4 3"');THUMB[10]=sv(t);
  /* 11: layered graph with its best path */
  t='';const g11=[[14,22],[14,50],[40,14],[40,36],[40,58],[68,22],[68,50],[94,36]],e11=[[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[3,6],[4,6],[5,7],[6,7]],b11=[[0,3],[3,5],[5,7]];e11.forEach(([a,b])=>{const on=b11.some(e=>e[0]===a&&e[1]===b);t+=L(...g11[a],...g11[b],on?PINK:'#555',on?3:1.6)});g11.forEach((p,k)=>{t+=C(p[0],p[1],5,'#111',[0,3,5,7].includes(k)?PINK:'#aaa')});THUMB[11]=sv(t);
  /* 12: an image with a seam */
  t='';for(let i=0;i<6;i++)for(let j=0;j<9;j++){const v=Math.round(40+60*Math.abs(Math.sin(i*.9+j*.7)));t+=B(9+j*10,6+i*10,10,10,'rgb('+v+','+(v+14)+','+(v+24)+')')}[4,4,5,4,3,4].forEach((j,i)=>{t+=B(9+j*10,6+i*10,10,10,RED)});THUMB[12]=sv(t);
  /* 13: a rod and its cuts */
  t=B(8,16,40,14,ORG,null,' rx="3"')+B(52,16,20,14,PINK,null,' rx="3"')+B(76,16,24,14,TEAL,null,' rx="3"')+L(54,38,30,50,'#777',1.6)+L(54,38,54,50,'#777',1.6)+L(54,38,78,50,'#777',1.6)+C(54,38,4,YEL)+C(30,54,4,'#999')+C(54,54,4,'#999')+C(78,54,4,'#999');THUMB[13]=sv(t);
  /* 14: a table filled from the left */
  t='';for(let k=0;k<5;k++)t+=B(12+k*17,34,17,17,k<3?'#3d3d12':'#111','#888');t+=P('M71 32Q58 12 46 30',PUR,2.2)+P('M71 32Q50 2 29 30',PUR,2.2)+'<text x="71.500" y="47" font-size="12" text-anchor="middle" style="fill:#fff">?</text>';THUMB[14]=sv(t);
  /* 15: a directed graph */
  t=P('M22 46Q36 18 52 14',BLUE,2)+P('M60 16Q84 24 88 46',BLUE,2)+P('M26 50L84 50',BLUE,2)+P('M54 20L24 46',PUR,2)+C(20,50,8,'#111','#bbb')+C(56,14,8,'#111',ORG,2.6)+C(90,50,8,'#111','#bbb');THUMB[15]=sv(t);
  /* 16: a matrix with a mask */
  t='';for(let i=0;i<4;i++)for(let j=0;j<4;j++){const on=(i*3+j*5)%7<2;t+=B(26+j*14,8+i*14,14,14,on?ORG:i===1?'#1d3a44':j===1?'#23391f':'#111','#777',on?' fill-opacity=".8"':'')}THUMB[16]=sv(t);
  /* 17: descent on a curve */
  t=P('M6 10C20 60 34 66 48 48S70 30 80 44 96 40 102 8',YEL,2.4);[[14,30],[20,43],[26,51],[31,55]].forEach(([x,y],k,A)=>{t+=C(x,y,3.4,k===3?PINK:ORG);if(k)t+=L(A[k-1][0],A[k-1][1],x,y,ORG,1.4)});THUMB[17]=sv(t);
  /* 18: secant and tangent */
  t=P('M8 62Q54 60 100 8',YEL,2.4)+L(22,64,98,22,BLUE,2)+C(40,54.5,3.4,ORG)+C(84,29.5,3.4,ORG);THUMB[18]=sv(t);
  /* 19: contour lines and gradient */
  t='';[30,22,14,7].forEach((q,k)=>{t+='<ellipse cx="50" cy="38" rx="'+q*1.35+'" ry="'+q*.8+'" fill="none" stroke="'+[YEL,'#c9c926','#8f9a3a','#5f7d48'][k]+'" stroke-width="1.8" transform="rotate(-20 50 38)"/>'});t+=L(74,46,94,58,BLUE,2.6)+C(74,46,4,ORG)+C(50,38,3,PINK);THUMB[19]=sv(t);
  /* 20: two trajectories in a valley */
  t='';[30,20,11].forEach(q=>{t+='<ellipse cx="54" cy="36" rx="'+q*1.6+'" ry="'+q*.62+'" fill="none" stroke="#555" stroke-width="1.5"/>'});t+=P('M10 26L18 46 26 28 34 44 42 31 50 40',RED,2)+P('M10 26Q30 40 54 36',GRN,2.6)+C(54,36,3.4,PINK);THUMB[20]=sv(t);
  /* 21: noisy points and the fitted curve */
  t=P('M6 40C16 8 24 8 32 36S48 66 58 38 76 10 84 36 98 62 104 44',PINK,2.4);sd=9;[[10,22],[17,16],[24,20],[32,38],[40,54],[48,52],[56,44],[64,24],[72,16],[80,24],[88,46],[96,56]].forEach(p=>{t+=C(p[0],p[1]+(r()-.5)*10,2.4,'#fff')});THUMB[21]=sv(t);
  /* 22: a binary search tree */
  t='';const g22=[[54,12],[30,32],[78,32],[18,54],[42,54],[66,54],[92,54]];[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].forEach(([a,b])=>{t+=L(...g22[a],...g22[b],'#666',1.8)});g22.forEach((p,k)=>{t+=C(p[0],p[1],7,'#111',k===0?PINK:k===1||k===3||k===4?BLUE:ORG,2.2)});THUMB[22]=sv(t);
  /* 23: a node leaves, its successor moves up */
  t='';[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].forEach(([a,b])=>{t+=L(...g22[a],...g22[b],'#666',1.8)});g22.forEach((p,k)=>{t+=C(p[0],p[1],7,k===5?GRN:'#111',k===0?RED:k===5?GRN:'#999',2.2)});t+=P('M66 45Q74 20 62 14',GRN,2,' stroke-dasharray="3 3"')+L(49,7,59,17,RED,2)+L(59,7,49,17,RED,2);THUMB[23]=sv(t);
  /* 24: a checklist */
  t='';[14,32,50].forEach((y,k)=>{t+=B(20,y,11,11,k<2?GRN:'#111',k<2?GRN:'#999',' rx="2"')+B(40,y+3,[48,38,44][k],5,'#777',null,' rx="2"');if(k<2)t+=P('M22.500 '+(y+5.5)+'l3 3 5-6','#000',1.8)});THUMB[24]=sv(t);
  /* 124: nine sheets, one with a play sign */
  t='';for(let r=0;r<3;r++)for(let k=0;k<3;k++)t+=B(22+k*22,5+r*21,17,17,k===1&&r===1?GRN:'#111',k===1&&r===1?GRN:'#888',' rx="3"');t+=P('M50 30.500L57 35L50 39.500Z','#000',1,' fill="#000"');THUMB[124]=sv(t);
})();

/* Computer Programming: components shared by lessons 7 to 24 (loaded after macro.js and thumbs.js, before labs.js, vivo.js and lN.js).
   Each lesson N keeps everything it needs in js/lN.js: STELLE[N], INIT[N] (figures with their missions), LAB[N] (the challenge), QZ, EX. */
const tela=(w,h,label,maxw)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.style.cssText='width:100%;max-width:'+(maxw||'38rem');return s};
const bene=t=>'<span class="ok">'+t+'</span>',male=t=>'<span class="bad">'+t+'</span>',cod=t=>'<code>'+t+'</code>',num=v=>'<span class="num">'+v+'</span>';
const kol=(c,t)=>'<span class="k-'+NAME[c]+'">'+t+'</span>';
const riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};
const neg=v=>String(v).replace('-','−'),f1=v=>neg(v.toFixed(1)),f2=v=>neg(v.toFixed(2)),f3=v=>neg(v.toFixed(3));
/* slider: .input is the control, .set(v) moves it without calling on */
const cur=(label,min,max,step,val,on,show)=>{show=show||neg;const l=sld(label,min,max,step,val,on,show);l.input=l.querySelector('input');l.set=v=>{l.input.value=v;l.querySelector('.v').textContent=show(+v)};return l};
/* one button per option, one pressed at a time */
const scelta=(titolo,opz,val,on)=>{const bs=opz.map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{bs.forEach((x,i)=>press(x,opz[i][0]===v));on(v)};press(b,v===val);return b});const g=group(titolo,bs);g.bs=bs;g.set=v=>bs.forEach((x,i)=>press(x,opz[i][0]===v));return g};
const pieno=t=>{const b=btn(t);b.classList.add('solid');return b};
const punto=(x,y,r,f,o)=>'<circle cx="'+(+x).toFixed(1)+'" cy="'+(+y).toFixed(1)+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';
const BBG='rgba(88,196,221,.16)',PBG='rgba(220,117,205,.24)',TBG='rgba(92,208,179,.22)',OBG='rgba(255,134,47,.2)',LBG='rgba(202,163,232,.2)',RBG='rgba(252,98,85,.22)',GBG='rgba(131,193,103,.24)',YBG='rgba(255,255,0,.16)';
/* seeded random numbers (mulberry32), the same on every visit; rN is a standard normal drawn from it */
const seme=s=>{s=s>>>0||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const rN=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
const mescola=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calmo=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* a movement that lasts ms: f(u) with u from 0 to 1, smoothed; end() at the end */
function moto(ms,f,end){let id=0,on=true,t0=null;const fine=()=>{on=false;f(1);if(end)end()};
  if(calmo()||ms<=0){fine();return {stop(){}}}
  const fr=t=>{if(!on)return;if(t0===null)t0=t;const u=(t-t0)/ms;if(u>=1)fine();else{f(ease(Math.max(0,u)));id=requestAnimationFrame(fr)}};id=requestAnimationFrame(fr);
  return {stop(){on=false;cancelAnimationFrame(id)}}}
/* run / pause button around a step repeated every ms; step returns false when there is nothing left to do */
function corsa(label,step,ms,pausa){const b=pieno(label);let id=null;const stop=()=>{if(id!==null){clearInterval(id);id=null;b.textContent=label}};
  const tic=()=>{if(!b.isConnected||b.offsetParent===null&&!document.getElementById('V'))return stop();if(step()===false)stop()};
  b.start=()=>{if(id===null){b.textContent=pausa||'Pause';id=setInterval(tic,ms);tic()}};b.stop=stop;b.onclick=()=>id===null?b.start():stop();b.attivo=()=>id!==null;return b}
/* algorithm shown step by step, with video controls: play, bar, previous and next. draw(k,user) draws step k of n */
function passi(host,n,draw,o){o=o||{};const P='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',Q='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" fill="currentColor"/></svg>',
    A=d=>'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+(d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const bar=el('div','player passi'),b=el('button','',P),pr=el('button','',A(-1)),nx=el('button','',A(1)),tm=el('span','tm'),sc=el('input');[b,pr,nx].forEach(x=>{x.type='button'});b.setAttribute('aria-label',UI.play);pr.setAttribute('aria-label','Previous step');nx.setAttribute('aria-label','Next step');
  sc.type='range';sc.min=0;sc.max=n;sc.step=1;sc.value=0;sc.setAttribute('aria-label',UI.seek);bar.append(b,pr,nx,tm,sc);host.append(bar);let k=0,id=null;
  const show=u=>{sc.value=k;tm.textContent=k+' / '+n;pr.disabled=k<=0;nx.disabled=k>=n;draw(k,u)},stop=()=>{if(id!==null){clearInterval(id);id=null}b.innerHTML=P;b.setAttribute('aria-label',UI.play)};
  const go=(v,u)=>{k=clamp(Math.round(v),0,n);show(u)};b.onclick=()=>{if(id!==null)return stop();if(k>=n)go(0,true);b.innerHTML=Q;b.setAttribute('aria-label',UI.pause);id=setInterval(()=>{if(k>=n||!bar.isConnected)return stop();go(k+1,true);if(k>=n)stop()},o.ms||850)};
  pr.onclick=()=>{stop();go(k-1,true)};nx.onclick=()=>{stop();go(k+1,true)};sc.addEventListener('input',()=>{stop();go(+sc.value,true)});
  const api={bar,go,stop,get k(){return k},get n(){return n},reset(m){stop();n=m===undefined?n:m;sc.max=n;k=0;show(false)}};show(false);return api}
/* ---- arrows and graphs: the heads are drawn by hand, so each arrow has its own colour ---- */
/* arrow from (x1,y1) to (x2,y2). o: c colour, w width, k curvature, r1 r2 gap at the ends, dash, op, h head size, t label, tc tf ts label colour/font size, tp label position along the arrow, td label distance, head false = plain line */
function freccia(x1,y1,x2,y2,o){o=o||{};const c=o.c||'#777',w=o.w||2,k=o.k||0,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=dy/L,ny=-dx/L,mx=(x1+x2)/2+nx*k*L,my=(y1+y2)/2+ny*k*L;
  const a1=Math.atan2(my-y1,mx-x1),a2=Math.atan2(y2-my,x2-mx),h=o.head===false?0:(o.h||8+w),sx=x1+Math.cos(a1)*(o.r1||0),sy=y1+Math.sin(a1)*(o.r1||0),ex=x2-Math.cos(a2)*(o.r2||0),ey=y2-Math.sin(a2)*(o.r2||0),bx=ex-Math.cos(a2)*h*.8,by=ey-Math.sin(a2)*h*.8,F=v=>v.toFixed(1);
  let s='<path d="M'+F(sx)+' '+F(sy)+(k?'Q'+F(mx)+' '+F(my)+' ':'L')+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+(o.cap?' stroke-linecap="round"':'')+'/>';
  if(h){const p=(d,q)=>F(ex-Math.cos(a2)*d+Math.cos(a2+Math.PI/2)*q)+' '+F(ey-Math.sin(a2)*d+Math.sin(a2+Math.PI/2)*q);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+p(h,h*.46)+'L'+p(h*.72,0)+'L'+p(h,-h*.46)+'Z" fill="'+c+'"/>'}
  if(o.t!==undefined&&o.t!==''){const t=o.tp===undefined?.5:o.tp,q=1-t,px=q*q*sx+2*q*t*mx+t*t*ex,py=q*q*sy+2*q*t*my+t*t*ey,d=o.td===undefined?12:o.td;s+=lbl(F(px+nx*d),F(py+ny*d+(o.ts||14)*.35),o.t,o.tc||YEL,{s:o.ts||14,w:600})}
  return o.op!==undefined?'<g opacity="'+o.op+'">'+s+'</g>':s}
/* loop on a node, leaving in direction ang (degrees) */
function anello(x,y,r,ang,o){o=o||{};const a=ang*Math.PI/180,q=o.q||r*1.15,cx=x+Math.cos(a)*(r+q*.62),cy=y+Math.sin(a)*(r+q*.62),b=Math.PI+a,g=.62,F=v=>v.toFixed(1),c=o.c||'#777',w=o.w||2,s0=b+g,s1=b-g+2*Math.PI-.16;
  const p=t=>[cx+q*Math.cos(t),cy+q*Math.sin(t)],[ax,ay]=p(s0),[bx,by]=p(s1),t2=s1+Math.PI/2+.22,h=8+w;let s='<path d="M'+F(ax)+' '+F(ay)+'A'+F(q)+' '+F(q)+' 0 1 1 '+F(bx)+' '+F(by)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  const [ex,ey]=p(b-g+2*Math.PI),z=(d,k)=>F(ex-Math.cos(t2)*d+Math.cos(t2+Math.PI/2)*k)+' '+F(ey-Math.sin(t2)*d+Math.sin(t2+Math.PI/2)*k);s+='<path d="M'+F(ex)+' '+F(ey)+'L'+z(h,h*.46)+'L'+z(h*.72,0)+'L'+z(h,-h*.46)+'Z" fill="'+c+'"/>';
  if(o.t!==undefined)s+=lbl(F(x+Math.cos(a)*(r+q*1.62+(o.td||12))),F(y+Math.sin(a)*(r+q*1.62+(o.td||12))+5),o.t,o.tc||YEL,{s:o.ts||14,w:600});return s}
/* a node: circle with its name, an optional second line below. o: r, f fill, c stroke, w stroke width, tc text colour, s font size, t data-t */
const nodo=(x,y,name,o)=>{o=o||{};const r=o.r||18;return '<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+'"':'')+(o.op!==undefined?' opacity="'+o.op+'"':'')+'>'+(o.t!==undefined?punto(x,y,r+7,'transparent'):'')+(o.f&&o.f[0]!=='#'?punto(x,y,r,'#0b1013'):'')+punto(x,y,r,o.f||'#111',' stroke="'+(o.c||'#bbb')+'" stroke-width="'+(o.w||2)+'"')+(name===''?'':tx((+x).toFixed(1),(+y+(o.s||16)*.36).toFixed(1),name,{s:o.s||16,f:o.tc||'#fff',w:600}))+'</g>'};
/* ---- tables of numbers ---- o: cw ch, s font size, fmt(v,i,j), fill fc st sw wt as functions of (i,j), rows cols labels, lc label colour, t prefix for data-t, title */
function tab(x,y,A,o){o=o||{};const cw=o.cw||44,ch=o.ch||32,fs=o.s||15,q=(f,i,j,d)=>{const v=f?f(i,j):undefined;return v===undefined||v===null||v===false?d:v};let s='';
  if(o.title)s+=(o.tm?mono:tx)(x+A[0].length*cw/2,y-(o.cols?28:10),o.title,{s:15,f:o.tcol||'#fff',a:'middle',w:600});
  if(o.cols)o.cols.forEach((c,j)=>{s+=tx(x+j*cw+cw/2,y-8,c,{s:13.5,f:q(o.cc,j,0,o.lc||GRAY)})});if(o.rows)o.rows.forEach((c,i)=>{s+=tx(x-9,y+i*ch+ch/2+5,c,{s:13.5,f:q(o.rc,i,0,o.lc||GRAY),a:'end'})});
  const late=[];A.forEach((R,i)=>R.forEach((v,j)=>{const X=x+j*cw,Y=y+i*ch,w=q(o.sw,i,j,1),t=o.fmt?o.fmt(v,i,j):v;const g='<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+','+i+','+j+'"':'')+(o.cls?' class="'+o.cls(i,j)+'"':'')+'>'+rect(X,Y,cw,ch,q(o.fill,i,j,'#0d0d0d'),q(o.st,i,j,'#4a4a4a'),' stroke-width="'+w+'"'+(o.rx?' rx="'+o.rx+'"':''))+(t===''||t===null||t===undefined?'':tx(X+cw/2,(Y+ch/2+fs*.36).toFixed(1),t,{s:fs,f:q(o.fc,i,j,'#fff'),w:q(o.wt,i,j,0)}))+'</g>';if(w>1)late.push(g);else s+=g}));
  return s+late.join('')}
/* ---- axes for a function of one variable ---- */
let assiId=0;
function assi(o){const W=o.W,H=o.H,l=o.l===undefined?48:o.l,r=o.r===undefined?16:o.r,t=o.t===undefined?14:o.t,b=o.b===undefined?42:o.b,[a,c]=o.x,[d,e]=o.y,id='ax'+(++assiId),F=v=>v.toFixed(1);
  const X=v=>l+(v-a)/(c-a)*(W-l-r),Y=v=>H-b-(v-d)/(e-d)*(H-t-b),IX=p=>a+(p-l)/(W-l-r)*(c-a),IY=p=>d+(H-b-p)/(H-t-b)*(e-d);
  return {W,H,X,Y,IX,IY,x:o.x,y:o.y,id,clip:s=>'<g clip-path="url(#'+id+')">'+s+'</g>',
    base:(tx_,ty,lx,ly,g)=>{let s='<defs><clipPath id="'+id+'"><rect x="'+l+'" y="'+t+'" width="'+(W-l-r)+'" height="'+(H-t-b)+'"/></clipPath></defs>';
      ty.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];if(g!==false)s+=line(l,F(Y(p)),W-r,F(Y(p)),'#1f1f1f',1);s+=tx(l-8,F(Y(p)+4.6),n,{s:13,f:GRAY,a:'end'})});tx_.forEach(v=>{const [p,n]=Array.isArray(v)?v:[v,neg(v)];s+=tx(F(X(p)),H-b+19,n,{s:13,f:GRAY})});
      s+='<path d="M'+l+' '+t+'V'+(H-b)+'H'+(W-r)+'" fill="none" stroke="#fff" stroke-width="1.4"/>';if(lx)s+=tx((l+W-r)/2,H-4,lx,{s:13.5,f:GRAY});if(ly)s+=tx(14,(t+H-b)/2,ly,{s:13.5,f:GRAY,x:' transform="rotate(-90 14 '+(t+H-b)/2+')"'});return s},
    curva:(f,col_,w,ex,n,u,v)=>{const A=u===undefined?a:u,B=v===undefined?c:v,N=n||160;let p='';for(let i=0;i<=N;i++){const x=A+(B-A)*i/N,y=f(x);if(!isFinite(y))continue;p+=(p?'L':'M')+F(X(x))+' '+F(clamp(Y(y),-2e3,4e3))}return '<path d="'+p+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'"'+(ex||'')+'/>'},
    poli:(P,col_,w,ex)=>P.length?'<path d="'+P.map((q,i)=>(i?'L':'M')+F(X(q[0]))+' '+F(clamp(Y(q[1]),-2e3,4e3))).join('')+'" fill="none" stroke="'+col_+'" stroke-width="'+(w||2.6)+'" stroke-linejoin="round"'+(ex||'')+'/>':''}}
/* ---- contour lines of f(x,y) by marching squares: curve(level) returns the path ---- */
function livelli(f,xr,yr,X,Y,n){n=n||60;const V=[],px=i=>xr[0]+(xr[1]-xr[0])*i/n,py=j=>yr[0]+(yr[1]-yr[0])*j/n;for(let j=0;j<=n;j++){V.push([]);for(let i=0;i<=n;i++)V[j].push(f(px(i),py(j)))}
  return {V,curve:z=>{let d='';for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=V[j][i],b=V[j][i+1],c=V[j+1][i+1],e=V[j+1][i],P=[],I=(u,v,x1,y1,x2,y2)=>{if((u<z)!==(v<z)){const t=(z-u)/(v-u);P.push([X(x1+(x2-x1)*t),Y(y1+(y2-y1)*t)])}};
    I(a,b,px(i),py(j),px(i+1),py(j));I(b,c,px(i+1),py(j),px(i+1),py(j+1));I(e,c,px(i),py(j+1),px(i+1),py(j+1));I(a,e,px(i),py(j),px(i),py(j+1));for(let k=0;k+1<P.length;k+=2)d+='M'+P[k][0].toFixed(1)+' '+P[k][1].toFixed(1)+'L'+P[k+1][0].toFixed(1)+' '+P[k+1][1].toFixed(1)}return d}}}
/* ---- python code that lights up line by line ---- */
const PYT=/(#.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(import|from|as|for|in|if|elif|else|def|class|return|while|break|continue|True|False|None|and|or|not|is|lambda|print|raise|assert)\b/gm;
const pyHL=s=>{let o='',k=0;s.replace(PYT,(m,c,q,w,i)=>{o+=esc(s.slice(k,i))+(c?'<span class="cdc">'+esc(c)+'</span>':q?'<span class="cdq">'+esc(q)+'</span>':'<span class="kw">'+w+'</span>');k=i+m.length;return m});return o+esc(s.slice(k))};
function codice(host,src,o){o=o||{};const d=el('div','cdx'+(o.cls?' '+o.cls:'')),L=src.replace(/\n$/,'').split('\n').map(t=>{const r=el('div','cl',pyHL(t)||' ');d.append(r);return r});if(host)host.append(d);
  return {el:d,L,hl(k,cls){const K=k===undefined||k===null?[]:[].concat(k);L.forEach((r,i)=>{r.className='cl'+(K.includes(i)?' on'+(cls?' '+cls:''):'')})}}}
/* watch panel: name = value pairs next to the code */
const spia=host=>{const d=el('div','cdv');if(host)host.append(d);return {el:d,set:P=>{d.innerHTML=P.map(([k,v,c])=>'<span><code>'+k+'</code> = <b'+(c?' style="color:'+c+'"':'')+'>'+v+'</b></span>').join('')}}};
/* two columns that become one on a phone: drawing and code side by side */
const affianca=(host,...k)=>{const d=el('div','cdduo');k.forEach(x=>{const c=el('div');[].concat(x).forEach(y=>c.append(y));d.append(c)});host.append(d);return d};
/* the challenge that closes a lesson: goal, star, confetti. Returns the function to call when it is won */
function sfida(host,id,goal){const t=el('div','labtag','Challenge · '+goal),s=el('b','sfok');t.append(s);host.append(t);const key='sfida|cp|'+id;try{if(localStorage.getItem(key)==='1')s.textContent='★'}catch(e){}
  return ()=>{if(s.textContent){coriandoli(host);return}s.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}festaStella(host)}}
/* a game of questions with two or more answers: J=[[question,index of the answer,why]], B=[labels] */
function smista(h,J,B,o){o=o||{};let i=0,g=0,fb='';const q=el('p','ptq'),u=out(),pal=el('div','ctl'),again=btn('Play again'),b=B.map((t,k)=>{const z=btn(t,true);z.onclick=()=>{const ok=J[i][1]===k;if(ok)g++;fb='<b>'+(ok?bene('Right'):male('No'))+'.</b> '+J[i][2];i++;draw(true)};return z});again.onclick=()=>{i=g=0;fb='';draw()};pal.setAttribute('aria-hidden','true');
  h.append(el('div','pick',o.pick||''),q,riga(...b),riga(again),pal,u);const draw=user=>{const fin=i>=J.length;q.innerHTML=fin?'Round over: '+g+' of '+J.length+'.':(i+1)+' of '+J.length+': '+J[i][0];renderMath(q);b.forEach(x=>{x.hidden=fin});again.parentNode.hidden=!fin;pal.innerHTML=J.map((_,k)=>'<i style="width:.8rem;height:.8rem;border-radius:50%;background:'+(k<i?BLUE:'#333')+'"></i>').join('');u.innerHTML=fb||(o.hint||'');renderMath(u);if(user&&o.on)o.on(fin&&g===J.length,g)};draw();return {draw}}
/* colour between two hex colours */
const sfuma=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(t,0,1)).toString(16).padStart(2,'0')).join('')};
/* ---- a surface z=f(x,y) in perspective, to be turned with a finger: canvas, painter's algorithm ----
   o: f, xr, yr, zr, n, cw ch size, col(t) colour of the height in 0..1, over(ctx,P) draws on top with P(x,y,z)->[px,py] */
function superficie(host,o){const cv=el('canvas','sup3'),D=2,W=o.cw||560,H=o.ch||380,c=cv.getContext('2d');cv.width=W*D;cv.height=H*D;cv.style.cssText='width:100%;max-width:'+(o.maxw||'36rem')+';touch-action:none;cursor:grab;display:block';cv.setAttribute('role','img');cv.setAttribute('aria-label',o.label||'Surface');host.append(cv);
  const n=o.n||34,[xa,xb]=o.xr,[ya,yb]=o.yr,[za,zb]=o.zr,Z=[];for(let j=0;j<=n;j++){Z.push([]);for(let i=0;i<=n;i++)Z[j].push(o.f(xa+(xb-xa)*i/n,ya+(yb-ya)*j/n))}
  const s={az:o.az===undefined?.7:o.az,el:o.el===undefined?.62:o.el},hz=o.hz||.62;
  const P=(x,y,z)=>{const u=(x-xa)/(xb-xa)*2-1,v=(y-ya)/(yb-ya)*2-1,w=(clamp(z,za,zb)-za)/(zb-za)*2*hz-hz,ca=Math.cos(s.az),sa=Math.sin(s.az),X=u*ca-v*sa,Y=u*sa+v*ca,ce=Math.cos(s.el),se=Math.sin(s.el),d=Y*ce-w*se+4.4,k=W*1.02/d;return [W/2+X*k,H*.52-(Y*se+w*ce)*k,d]};
  const draw=()=>{c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);const Q=[],G=[];for(let j=0;j<=n;j++){G.push([]);for(let i=0;i<=n;i++)G[j].push(P(xa+(xb-xa)*i/n,ya+(yb-ya)*j/n,Z[j][i]))}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=G[j][i],b=G[j][i+1],e=G[j+1][i+1],f=G[j+1][i],z=(Z[j][i]+Z[j][i+1]+Z[j+1][i+1]+Z[j+1][i])/4;if(z>zb+(zb-za)*.02&&o.cut!==false)continue;Q.push([a[2]+b[2]+e[2]+f[2],a,b,e,f,(z-za)/(zb-za)])}
    Q.sort((a,b)=>b[0]-a[0]);Q.forEach(([,a,b,e,f,t])=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(e[0],e[1]);c.lineTo(f[0],f[1]);c.closePath();c.fillStyle=o.col?o.col(clamp(t,0,1)):sfuma('#123a4a','#ffe45e',t);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.6;c.stroke()});if(o.over)o.over(c,P)};
  let q=null;cv.addEventListener('pointerdown',e=>{q=[e.clientX,e.clientY];cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId)}catch(_){}});cv.addEventListener('pointermove',e=>{if(!q)return;s.az+=(e.clientX-q[0])*.009;s.el=clamp(s.el+(e.clientY-q[1])*.007,.12,1.45);q=[e.clientX,e.clientY];draw();if(o.on)o.on(s)});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{q=null;cv.style.cursor='grab'}));
  draw();return {cv,s,P,draw}}
/* ---- contour maps, lessons 19 to 21: o = {x,y,w,h,xr,yr,f,liv,n}; returns X, Y, their inverses, the drawing (fondo), a clip and the axes ---- */
function mappaQ(o){o=Object.assign({x:20,y:14,w:330,h:330,xr:[-3.5,3],yr:[-3,3.5],n:64},o);const X=v=>o.x+(v-o.xr[0])/(o.xr[1]-o.xr[0])*o.w,Y=v=>o.y+o.h-(v-o.yr[0])/(o.yr[1]-o.yr[0])*o.h,L=livelli(o.f,o.xr,o.yr,X,Y,o.n),mx=o.liv.length;let s=rect(o.x,o.y,o.w,o.h,'#0a1014','#5b676d',' stroke-width="1.4"');o.liv.forEach((z,i)=>{s+='<path d="'+L.curve(z)+'" fill="none" stroke="'+sfuma('#2f8fa6','#ffe45e',i/(mx-1))+'" stroke-width="1.7"/>'});
  const id='mp'+Math.random().toString(36).slice(2,8);return {o,X,Y,IX:p=>o.xr[0]+(p-o.x)/o.w*(o.xr[1]-o.xr[0]),IY:p=>o.yr[0]+(o.y+o.h-p)/o.h*(o.yr[1]-o.yr[0]),fondo:s,clip:q=>'<defs><clipPath id="'+id+'"><rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+q+'</g>',assi:(tx_,ty)=>{let q='';tx_.forEach(v=>{q+=tx(X(v),o.y+o.h+18,neg(v),{s:13,f:GRAY})});ty.forEach(v=>{q+=tx(o.x-6,Y(v)+4.5,neg(v),{s:13,f:GRAY,a:'end'})});return q}}}
/* drag or tap on a map: f(x,y) in the units of the map */
function trascina(svg,M,f){let g_=false;svg.style.touchAction='none';svg.style.cursor='crosshair';const go=e=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,p=(e.clientX-r.left)/r.width*vb.width,q=(e.clientY-r.top)/r.height*vb.height;if(!g_&&(p<M.o.x-6||p>M.o.x+M.o.w+6||q<M.o.y-6||q>M.o.y+M.o.h+6))return;g_=true;f(clamp(M.IX(p),...M.o.xr),clamp(M.IY(q),...M.o.yr))};svg.addEventListener('pointerdown',e=>{go(e);try{svg.setPointerCapture(e.pointerId)}catch(_){}});svg.addEventListener('pointermove',e=>{if(g_)go(e)});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{g_=false}))}
/* ---- Floyd-Warshall, lessons 15 and 16: the two graphs of the notes, the algorithm and the drawing of a directed graph ---- */
const FWL=(()=>{const I=Infinity,W0=[[0,9,3,1],[-.5,0,-.8,.1],[.1,3.3,0,2.2],[I,I,I,0]],W1=[[0,20,10,63,72,I],[I,0,0,40,I,70],[I,5,0,40,34,100],[I,I,-20,0,-5,36],[I,-31,I,5,0,80],[I,I,I,I,I,0]];
const P0=[[48,172],[292,158],[170,290],[170,44]],P1=[[46,268],[322,272],[190,346],[190,40],[330,122],[44,122]];
const fv=v=>v===I?'∞':fe(v,1);
const fw=w=>{const n=w.length,r=w.map(x=>x.slice()),p=w.map((x,i)=>x.map(v=>v<I?i:-1)),H=[r.map(x=>x.slice())],ch=[];for(let k=0;k<n;k++){const c=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=r[i][k]+r[k][j];if(v<r[i][j]-1e-9){r[i][j]=v;p[i][j]=p[k][j];c.push([i,j])}}H.push(r.map(x=>x.slice()));ch.push(c)}return {r,p,H,ch}};
const strada=(p,i,j)=>{if(p[i][j]<0)return [];const L=[j];while(L[0]!==i)L.unshift(p[i][L[0]]);return L};
/* directed graph: hi(i,j) = style of an arrow in evidence, nd(i) = style of a node */
function grafo(W,P,o){o=o||{};let s='',l='';const n=W.length,r=o.r||17;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&W[i][j]<I){const h=o.hi&&o.hi(i,j),due=W[j][i]<I,k=due?.09:0;const D=freccia(...P[i],...P[j],{c:h?h.c:'#56626a',w:h?h.w||4:1.7,k,r1:r+1,r2:r+3,t:o.lab===false&&!h?undefined:fv(W[i][j]),tp:o.tp||.3,td:due?9:9,tc:h?'#fff':'#b9b34a',ts:n>4?12.5:14.5});if(h)l+=D;else s+=D}s+=l;P.forEach((p,i)=>{const q=o.nd?o.nd(i)||{}:{};s+=nodo(p[0],p[1],i,{r,s:15.5,f:q.f||'#10181c',c:q.c||'#cfd8dc',w:q.w||2.2,t:o.t?i:undefined,tc:q.tc})});return s}
return {W0,W1,P0,P1,fv,fw,strada,grafo}})();
/* ---- binary search trees, lessons 22 and 23: the class of the lecture and its drawing ---- */
const AL=(()=>{
const nuovo=()=>({root:null,size:0}),N=k=>({key:k,parent:null,left:null,right:null});
const ins=(t,k)=>{const n=N(k),via=[];if(!t.root){t.root=n;t.size=1;return {n,via}}let p=null,o=t.root;while(o){p=o;via.push(o);if(k<o.key)o=o.left;else if(k>o.key)o=o.right;else return {n:null,via}}n.parent=p;if(k<p.key)p.left=n;else p.right=n;t.size++;return {n,via}};
const fai=K=>{const t=nuovo();K.forEach(k=>ins(t,k));return t};
const cerca=(t,k)=>{const via=[];let p=t.root;while(p){via.push(p);if(k<p.key)p=p.left;else if(k>p.key)p=p.right;else return {n:p,via}}return {n:null,via}};
const ord=(r,L)=>{L=L||[];if(r){ord(r.left,L);L.push(r);ord(r.right,L)}return L};
const min=r=>{while(r.left)r=r.left;return r},max=r=>{while(r.right)r=r.right;return r},prof=r=>r?1+Math.max(prof(r.left),prof(r.right)):0;
/* transplant(root, old) as in the lecture; fix = also clear the parent of the new root of the tree */
const trap=(t,r,o,fix)=>{const p=o.parent;if(!p){t.root=r;if(fix&&r)r.parent=null;return}if(p.left===o)p.left=r;else p.right=r;if(r){r.parent=p;o.parent=null}};
const del=(t,n,fix)=>{const l=n.left,r=n.right;t.size--;if(!l&&!r){trap(t,null,n,fix);return 1}if(!l){trap(t,r,n,fix);return 2}if(!r){trap(t,l,n,fix);return 3}const s=min(r);if(s===r){trap(t,r,n,fix);l.parent=r;r.left=l;return 4}trap(t,s.right,s,fix);s.left=l;s.right=r;r.parent=s;l.parent=s;trap(t,s,n,fix);return 5};
const caso=n=>!n.left&&!n.right?1:!n.left?2:!n.right?3:min(n.right)===n.right?4:5;
/* positions: x by rank in sorted order, or by key if o.k = [kmin, kmax]; y by depth */
const posa=(t,o)=>{const P=new Map(),L=ord(t.root),n=L.length,D=prof(t.root),dy=Math.min(o.dy||60,(o.y1-o.y0)/Math.max(1,D-1));const X=o.k?k=>o.x0+(k-o.k[0])/(o.k[1]-o.k[0])*(o.x1-o.x0):null;const go=(q,d)=>{if(!q)return;P.set(q,[X?X(q.key):o.x0+(L.indexOf(q)+.5)/n*(o.x1-o.x0),o.y0+d*dy]);go(q.left,d+1);go(q.right,d+1)};go(t.root,0);return P};
/* drawing; o.n(node) and o.e(child) give the style of nodes and edges */
const disegna=(t,P,o)=>{o=o||{};const r=o.r||17;let a='',b='';ord(t.root).forEach(q=>{const p=P.get(q),h=o.n&&o.n(q)||{};if(q.parent&&P.get(q.parent)){const z=P.get(q.parent),e=o.e&&o.e(q)||{};a+=line(z[0],z[1],p[0],p[1],e.c||'#66737a',e.w||2,(e.dash?' stroke-dasharray="'+e.dash+'"':'')+(e.op!==undefined?' opacity="'+e.op+'"':''))}b+=nodo(p[0],p[1],o.muto?'':q.key,{r:h.r||r,s:o.s||(r>15?15:r*.86),f:h.f||'#10181c',c:h.c||'#cfd8dc',w:h.w||2,tc:h.tc||'#fff',t:o.t?q.key:undefined,op:h.op})});return a+b};
const testo=q=>'Node(key='+q.key+(q.parent?', parent='+q.parent.key:'')+(q.left?', left='+q.left.key:'')+(q.right?', right='+q.right.key:'')+')';
/* order of insertion that gives a balanced tree: the middle first */
const bil=a=>{if(!a.length)return [];const m=a.length>>1;return [a[m],...bil(a.slice(0,m)),...bil(a.slice(m+1))]};
const K20=[35,176,157,139,12,130,92,77,193,7,107,68,97,55,167,191,194,161,21,67],K50=K20.concat([160,13,197,56,36,66,8,88,51,110,62,85,27,123,33,93,178,132,9,152,162,106,109,155,1,156,163,50,153,119]);
return {nuovo,ins,fai,cerca,ord,min,max,prof,trap,del,caso,posa,disegna,testo,bil,K20,K50}})();

/* Challenges and exercises of lessons 1 to 6: LAB[n] = the figure <div class="w" id="labN">, EX['na'], EX['nb'] */
(function(){
/* 1: the smallest type that fits */
LAB[1]=function(){
  const h=$('#lab1'),win=sfida(h,'valigia','seven columns, no overflow, not one byte wasted'),T=[['uint8',1,0,255],['int8',1,-128,127],['uint16',2,0,65535],['int16',2,-32768,32767],['uint32',4,0,4294967295],['int32',4,-2147483648,2147483647],['uint64',8,0,18446744073709551615],['int64',8,-9223372036854775808,9223372036854775807]],Q=[['age in years',0,120],['temperature in °C',-40,50],['distance in metres',0,60000],['year of a coin',-600,2026],['bank balance in cents',-50000000,2000000000],['population of a country',0,1500000000],['views of a video',0,8000000000]];let i=0,S=[],err=0,fb='';const hd=el('div','pick'),r=el('div','ctl'),svg=tela(680,120,'Memory used by the columns','43rem'),o=out(),z=btn('Pack again');h.append(hd,r,svg,riga(z),o);const nm=v=>(v<0?'−':'')+fk(Math.abs(v)),min=q=>Math.min(...T.filter(t=>t[2]<=q[1]&&t[3]>=q[2]).map(t=>t[1]));
  r.style.maxWidth='34rem';T.forEach((t,k)=>{const b=btn(t[0],true);b.dataset.k=k;b.style.minWidth='6.2rem';b.onclick=()=>{if(i>=Q.length)return;const q=Q[i],fits=t[2]<=q[1]&&t[3]>=q[2],m=min(q);if(!fits){err++;fb=male('It does not fit.')+' '+t[0]+' goes from '+nm(t[2])+' to '+nm(t[3])+': some values would wrap around.'}else if(t[1]>m){err++;fb=male('It fits, with waste')+': '+t[1]+' bytes for each value, and '+m+(m===1?' is enough.':' are enough.')}else{S.push(t);fb=bene('Right')+': '+t[0]+', '+nm(t[2])+' to '+nm(t[3])+'.';i++;if(i===Q.length){if(!err){win();fb+='<br>'+bene('Perfectly packed.')}else fb+='<br>Attempts wasted: '+err+'. Pack again for the star.'}}draw()};r.append(b)});z.onclick=()=>{i=0;S=[];err=0;fb='';draw()};
  function draw(){const f=i>=Q.length;hd.innerHTML=f?'The suitcase is closed.':'Column '+(i+1)+' of 7, a million rows: <strong>'+Q[i][0]+'</strong>, from '+nm(Q[i][1])+' to '+nm(Q[i][2])+'. Which type?';[...r.children].forEach(b=>{b.disabled=f});const W=580/56,C=[BLUE,TEAL,GRN,YEL,ORG,PINK,PUR];let x=50,s=tx(50,22,'with int64 for all: 56 MB',{s:14,f:GRAY,a:'start'})+rect(50,30,580,20,'#161c20','#4a565d',' rx="4"')+tx(50,78,'your suitcase: '+S.reduce((a,t)=>a+t[1],0)+' MB',{s:14,f:'#fff',a:'start'})+rect(50,86,580,20,'none','#4a565d',' rx="4"');S.forEach((t,k)=>{s+=rect(x,86,t[1]*W,20,C[k],'#000',' stroke-width="1"');x+=t[1]*W});svg.innerHTML=s;o.innerHTML=fb||'The u means unsigned: no negative numbers, twice the maximum.'}
  draw();
};
/* 2: the address of an element */
LAB[2]=function(){
  const h=$('#lab2'),win=sfida(h,'postino','five addresses in a row'),TY=[['uint8',1],['int16',2],['int32',4],['float32',4]];let q,n=0,sel=null,fb='';const hd=el('div','pick'),svg=tela(680,236,'A piece of memory, one box per byte','43rem'),o=out(),nx=pieno('Next address');h.append(hd,svg,riga(nx),o);const R_=()=>Math.random(),A=()=>q.st+(q.F?q.j*q.r+q.i:q.i*q.c+q.j)*q.t[1];
  const nuova=()=>{do{const t=TY[Math.floor(R_()*4)],r=2+Math.floor(R_()*3),c=3+Math.floor(R_()*3);q={t,r,c,i:Math.floor(R_()*r),j:Math.floor(R_()*c),F:R_()<.35,st:1000+4*Math.floor(R_()*3)}}while(q.r*q.c*q.t[1]>52||q.i+q.j<2);sel=null;draw()};nx.onclick=nuova;toccabile(svg,t=>{if(sel!==null)return;sel=+t;const a=A();if(sel===a){n++;fb=bene('Delivered.');if(n===5)win()}else{fb=male('Wrong address.')+(sel>a&&sel<a+q.t[1]?' It is inside the element, but the address is that of its first byte.':'');n=0}fb+='<br>'+q.st+' + ('+(q.F?q.j+' × '+q.r+' + '+q.i:q.i+' × '+q.c+' + '+q.j)+') × '+q.t[1]+' = '+num(a);draw()});
  function draw(){const a=A(),tot=q.r*q.c*q.t[1];hd.innerHTML='<code>x</code> has shape ('+q.r+', '+q.c+'), type '+q.t[0]+', stored '+(q.F?'<strong>column by column</strong>':'row by row')+' from address '+q.st+'.<br>Tap the first byte of <code>x['+q.i+', '+q.j+']</code>.';let s='';for(let k=0;k<64;k++){const ad=1000+k,x=52+(k%16)*38,y=30+Math.floor(k/16)*52,dn=ad>=q.st&&ad<q.st+tot,el_=dn?Math.floor((ad-q.st)/q.t[1]):0,ok=sel!==null&&ad>=a&&ad<a+q.t[1];s+='<g class="tocca" data-t="'+ad+'">'+rect(x,y,36,34,ok?'#2c4a24':sel===ad?'#4d2622':dn?(el_%2?'#17333d':'#10242b'):'#0c0f11',ok?GRN:sel===ad?RED:dn?'#3f7484':'#2a3338',' rx="4" stroke-width="'+(ok||sel===ad?2.6:1.3)+'"')+'</g>';if(k%16===0)s+=tx(44,y+22,ad,{s:12.5,f:GRAY,a:'end'});if(k<16)s+=tx(x+18,22,'+'+k,{s:11,f:'#6a767c'})}svg.innerHTML=s;nx.disabled=sel===null;o.innerHTML=fb+(fb?'<br>':'')+'In a row: '+num(n)+' of 5. Each stripe is one element.';fb=''}
  nuova();
};
/* 3: does x change? */
LAB[3]=function(){
  const h=$('#lab3'),win=sfida(h,'cambia','twelve out of twelve'),o=el('div');o.style.width='100%';h.append(o);const V='<code>x = np.arange(6)</code>, then ',Q=[['<code>y = x[1:4]</code>, <code>y[0] = 99</code>',0,'A slice is a view: <code>y[0]</code> and <code>x[1]</code> are the same cell.'],['<code>y = x[[1, 2, 3]]</code>, <code>y[0] = 99</code>',1,'A list of indices makes a copy.'],['<code>y = x[x > 2]</code>, <code>y[0] = 99</code>',1,'A mask makes a copy.'],['<code>x[x > 2] = 0</code>',0,'Here the mask is on the left of the equal sign: you are writing into <code>x</code> itself.'],['<code>y = x</code>, <code>y[0] = 99</code>',0,'No copy at all: two names for one array.'],['<code>y = x.copy()</code>, <code>y[0] = 99</code>',1,'The copy has its own memory.'],['<code>y = x[1:4]</code>, <code>y = y * 2</code>',1,'<code>y * 2</code> is a new array, and the name <code>y</code> moves to it.'],['<code>y = x[1:4]</code>, <code>y *= 2</code>',0,'In place: it writes in the cells of the view.'],['<code>y = x.reshape(2, 3)</code>, <code>y[0, 0] = 99</code>',0,'The data do not move, only the way of reading them: it is a view.'],['<code>y = x + 0</code>, <code>y[0] = 99</code>',1,'Any operation returns a new array.'],['<code>y = x[::-1]</code>, <code>y[0] = 99</code>',0,'A slice with step −1 is still a view: the last element of <code>x</code> changes.'],['<code>y = x[2]</code>, <code>y = 99</code>',1,'<code>x[2]</code> is a single number, and then the name <code>y</code> moves to another.']].map(q=>[V+q[0].replace(/ > /g,' &gt; ')+'. Does <code>x</code> change?',q[1],q[2]]);
  smista(o,mescola(Q,Math.random),['Yes, x changes','No, x stays the same'],{pick:'One line at a time',hint:'Ask yourself whether y has memory of its own.',on:w=>{if(w)win()}});
};
/* 4: where greedy pays too many coins */
LAB[4]=function(){
  const h=$('#lab4'),win=sfida(h,'monetine','settle all three sets of coins without a false claim'),K=[[4,3,1],[25,10,1],[50,20,10,5,2,1]],P=[];K.forEach(C=>{const b=[[]];for(let a=1;a<=99;a++){let m=null;C.forEach(c=>{if(c<=a&&(!m||b[a-c].length+1<m.length))m=b[a-c].concat(c)});b.push(m)}P.push(b)});const gr=(C,a)=>{const L=[];C.forEach(c=>{while(a>=c){L.push(c);a-=c}});return L},bad=(k,a)=>gr(K[k],a).length>P[k][a].length;let k=0,a=9,fatto=[0,0,0],err=0,fb='';const svg=tela(680,210,'Coins chosen by greedy and the fewest possible','43rem'),o=out(),b1=pieno('Greedy is wrong here'),b2=btn('Greedy is never wrong with these'),z=btn('Start again'),sc=scelta('Coins',K.map((C,i)=>[i,C.join(', ')]),0,v=>{k=v;fb='';draw()});h.append(sc,svg,cur('amount to pay',1,99,1,a,v=>{a=v;fb='';draw()}),riga(b1,b2),riga(z),o);z.onclick=()=>{fatto=[0,0,0];err=0;fb='';draw()};const fine=()=>{if(fatto.every(Boolean)){if(!err)win();else fb+='<br>False claims: '+err+'. Start again for the star.'}};
  b1.onclick=()=>{if(bad(k,a)){fatto[k]=1;fb=bene('Yes.')+' Taking the largest coin first is not always the best way.';fine()}else{err++;fb=male('No')+': with '+a+' greedy uses as few coins as possible.'}draw()};b2.onclick=()=>{if(k===2){fatto[2]=1;fb=bene('Right.')+' For the euro coins greedy always works: the cash desk can be greedy.';fine()}else{err++;fb=male('There is an amount')+' for which it is wrong. Keep looking.'}draw()};
  function draw(){const G=gr(K[k],a),B=P[k][a],fila=(L,y,c,t)=>{const r=Math.min(20,Math.max(9,280/Math.max(1,L.length)));let s=tx(20,y-32,t,{s:14.5,f:c,a:'start',w:600});L.slice(0,32).forEach((v,i)=>{const R=r*(.72+.28*(v/K[k][0]));s+=punto(40+i*Math.min(2*r+6,620/Math.max(1,L.length)),y,R,'#1b1a10',' stroke="'+c+'" stroke-width="2"')+(r>10?tx(40+i*Math.min(2*r+6,620/Math.max(1,L.length)),y+4.5,v,{s:Math.min(13.5,r*.8),f:'#fff'}):'')});return s};svg.innerHTML=fila(G,60,ORG,'greedy, the largest first: '+G.length+(G.length===1?' coin':' coins'))+(fatto[k]||fb.includes(bene('Yes.').slice(0,12))?fila(B,166,GRN,'the fewest possible: '+B.length):tx(20,134,'the fewest possible: ?',{s:14.5,f:GRAY,a:'start',w:600})+tx(20,160,'Can you pay '+a+' with fewer coins?',{s:14,f:GRAY,a:'start'}));o.innerHTML=(fb||'You have '+K[k].join(', ')+' and must pay '+num(a)+'.')+'<br>Settled: '+num(fatto.reduce((x,y)=>x+y,0))+' of 3.'}
  draw();
};
/* 5: the four distances of the delta-cost */
LAB[5]=function(){
  const h=$('#lab5'),win=sfida(h,'quattro','three moves without a mistake');let D,ro,e1,e2,S,ph,err,giro,fb,X;const hd=el('div','pick'),svg=tela(680,372,'Route and distance matrix','43rem'),o=out(),ya=btn('Accept it',true),no=btn('Reject it',true),nx=pieno('Next move'),z=btn('Start again');h.append(hd,svg,riga(ya,no),riga(nx,z),o);const N=7;
  const nuova=()=>{do{X=Array.from({length:N},()=>[Math.random(),Math.random()])}while(X.some((p,i)=>X.some((q,j)=>i<j&&Math.hypot(p[0]-q[0],p[1]-q[1])<.17)));D=X.map(p=>X.map(q=>Math.round(100*Math.hypot(p[0]-q[0],p[1]-q[1]))));ro=mescola([...Array(N).keys()],Math.random);do{e1=Math.floor(Math.random()*N);e2=Math.floor(Math.random()*N);if(e1>e2)[e1,e2]=[e2,e1]}while(e1===e2||e1+1===e2||(e2+1)%N===e1);S=[];ph=0;fb='';draw()},zero=()=>{giro=0;err=0;nuova()},c=()=>[ro[e1],ro[e1+1],ro[e2],ro[(e2+1)%N]],T=()=>{const [a,b,p,q]=c();return [[a,b],[p,q],[a,p],[b,q]]},dl=()=>{const t=T();return D[t[2][0]][t[2][1]]+D[t[3][0]][t[3][1]]-D[t[0][0]][t[0][1]]-D[t[1][0]][t[1][1]]};z.onclick=zero;nx.onclick=nuova;
  toccabile(svg,t=>{const p=t.split(',');if(p[0]!=='d'||ph>1)return;const i=+p[1],j=+p[2],W=T().slice(ph*2,ph*2+2),k=W.findIndex(w=>(w[0]===i&&w[1]===j)||(w[0]===j&&w[1]===i)),id=ph*2+k;if(k<0){err++;fb=male('Not that one')+': '+(ph?'the new edges join route[e1] with route[e2], and route[e1+1] with route[e2+1].':'the old edges join route[e1] with route[e1+1], and route[e2] with route[e2+1].')}else if(!S.includes(id)){S.push(id);fb=bene('Yes.');if(S.length===2)ph=1;if(S.length===4)ph=2}draw()});
  const giud=v=>{const ok=(dl()<=0)===v;if(!ok)err++;giro++;ph=3;fb=(ok?bene('Right'):male('No'))+': the change is '+fe(dl(),0)+', so greedy '+(dl()<=0?'accepts.':'rejects.');if(giro===3&&!err)win();draw()};ya.onclick=()=>giud(true);no.onclick=()=>giud(false);
  function draw(){const [a,b,p,q]=c(),t=T();hd.innerHTML='Move '+Math.min(3,giro+(ph===3?0:1))+' of 3: e1 = '+e1+', e2 = '+e2+'. '+(['Tap the two distances that <strong>disappear</strong>.','Now the two that <strong>appear</strong>.','Accept the move?','Done.'][ph]);let s=tab(38,42,[ro],{cw:40,ch:34,s:16,cols:[...Array(N).keys()],title:'',fmt:v=>v,fill:(i,j)=>[a,b].includes(ro[j])||[p,q].includes(ro[j])?YBG:null})+tx(38,14,'route',{s:14,f:GRAY,a:'start'});s+=tab(364,56,D,{cw:42,ch:40,s:14,t:'d',rows:[...Array(N).keys()],cols:[...Array(N).keys()],fmt:v=>v,fill:(i,j)=>{const k=t.findIndex((w,m)=>S.includes(m)&&((w[0]===i&&w[1]===j)||(w[0]===j&&w[1]===i)));return k<0?null:k<2?RBG:TBG},st:(i,j)=>{const k=t.findIndex((w,m)=>S.includes(m)&&((w[0]===i&&w[1]===j)||(w[0]===j&&w[1]===i)));return k<0?null:k<2?RED:TEAL},sw:(i,j)=>t.some((w,m)=>S.includes(m)&&((w[0]===i&&w[1]===j)||(w[0]===j&&w[1]===i)))?2.6:1});const PX=i=>[46+X[i][0]*250,110+X[i][1]*236];for(let i=0;i<N;i++){const u=PX(ro[i]),v=PX(ro[(i+1)%N]),old=i===e1||i===e2;s+=line(...u,...v,old?RED:'#7b878d',old?3:2,old&&S.includes(i===e1?0:1)?' stroke-dasharray="4 5"':'')}[2,3].forEach(k=>{if(S.includes(k))s+=line(...PX(t[k][0]),...PX(t[k][1]),TEAL,3.4)});X.forEach((_,i)=>{const u=PX(i);s+=nodo(u[0],u[1],i,{r:14,s:14,c:[a,b,p,q].includes(i)?YEL:'#cfd8dc'})});svg.innerHTML=s;ya.disabled=no.disabled=ph!==2;nx.disabled=ph!==3||giro>=3;const L=k=>D[t[k][0]][t[k][1]];o.innerHTML=(ph>1?'Δc = '+L(2)+' + '+L(3)+' − '+L(0)+' − '+L(1)+'. ':'')+(fb||'The edge e joins route[e] and route[e+1].')+(giro===3&&ph===3?'<br>'+(err?'Mistakes: '+err+'. Start again for the star.':bene('Three moves, no mistake.')):'')}
  zero();
};
/* 6: find the guilty line */
LAB[6]=function(){
  const h=$('#lab6'),win=sfida(h,'bachi','eight bugs, at most one wrong tap'),Q=[['The best route is always the last one.','for step in range(repeats):\n    c = one_run(probl)\n    if c < best_c:\n        best_c = c\n        best_probl = probl',4,'<code>best_probl</code> is a second name for the object that the next restart will overwrite. It needs <code>probl.copy()</code>.'],['The cost climbs instead of going down.','move = probl.propose_move()\ndelta_c = probl.compute_delta_cost(move)\nif delta_c >= 0:\n    probl.accept_move(move)\n    c += delta_c',2,'It accepts what makes things worse. The condition is <code>delta_c <= 0</code>.'],['Moves are accepted, but the route never changes.','def accept_move(self, move):\n    e1, e2 = move\n    new_route = self.route.copy()\n    new_route[e1+1:e2+1] = new_route[e2:e1:-1]\n    route = new_route',4,'<code>route</code> is a local name. You need <code>self.route[:] = new_route</code>.'],['Every move is applied, even the bad ones.','move = probl.propose_move()\nprobl.accept_move(move)\ndelta_c = probl.compute_delta_cost(move)\nif delta_c <= 0:\n    c += delta_c',1,'The move is made before deciding. <code>accept_move</code> belongs inside the <code>if</code>.'],['The running cost does not match the real one.','for step in range(repeats):\n    c = probl.cost()\n    probl.init_config()\n    for t in range(num_iters):\n        c = one_step(probl, c)',[1,2],'The cost is computed before the new random configuration: it refers to the old one.'],['The function always returns None.','best_c = 0\nbest_probl = None\nfor step in range(repeats):\n    c = one_run(probl)\n    if c < best_c:\n        best_c, best_probl = c, probl.copy()\nreturn best_probl',0,'No route has negative length, so nothing is ever better than 0. Start from <code>np.inf</code>.'],['All the restarts give exactly the same result.','for step in range(repeats):\n    np.random.seed(seed)\n    probl.init_config()\n    c = one_run(probl)\n    best_c = min(best_c, c)',1,'The seed is set again at every restart, and the random numbers start over. It goes before the loop.'],['An error: could not broadcast shapes.','e1, e2 = move\nnew_route = route.copy()\nnew_route[e1:e2+1] = new_route[e2:e1:-1]\nreturn new_route',2,'The left side has one element more than the right side. The block to reverse starts at <code>e1+1</code>.']];let i,err,sel,ok;const hd=el('div','pick'),bx=el('div'),nx=pieno('Next bug'),z=btn('Start again'),o=out();bx.style.cssText='width:100%;max-width:34rem';h.append(hd,bx,riga(nx,z),o);const zero=()=>{i=0;err=0;sel=null;ok=false;draw()};z.onclick=zero;nx.onclick=()=>{if(i<7){i++;sel=null;ok=false;draw()}};
  function draw(){const q=Q[i];hd.innerHTML='Bug '+(i+1)+' of 8. <strong>'+q[0]+'</strong> Tap the guilty line.';bx.innerHTML='';const cd=codice(bx,q[1]);cd.L.forEach((d,k)=>{d.style.cursor='pointer';d.setAttribute('role','button');d.tabIndex=0;const go=()=>{if(ok)return;sel=k;if([].concat(q[2]).includes(k)){ok=true;if(i===7&&err<=1)win()}else err++;draw()};d.onclick=go;d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});if(sel!==null)cd.hl(sel,ok?'g':'r');nx.disabled=!ok||i===7;o.innerHTML=(sel===null?'Read what goes wrong, then the code.':ok?bene('Found.')+' '+q[3].replace(/<= 0/g,'&lt;= 0'):male('That line is fine.')+' Look at the others.')+'<br>Wrong taps: '+num(err)+'.'+(ok&&i===7?(err<=1?' '+bene('Good hunting.'):' Start again for the star.'):'')}
  zero();
};
EX['1a']=()=>({q:'What do <code>np.uint8(250) + np.uint8(10)</code> and <code>np.int8(100) + np.int8(100)</code> give?',f:[{l:'uint8',a:4,t:.01},{l:'int8',a:-56,t:.01}],
  h:'Both types go around after 256 values. The first starts from 0, the second from −128.',s:'\\(260 - 256 = 4\\). \\(200 - 256 = -56\\).'});
EX['1b']=()=>({q:'What is the largest \\(k\\) for which \\(3^k\\) fits in an <code>int64</code>? And in an <code>int32</code>?',f:[{l:'int64',a:39,t:.01},{l:'int32',a:19,t:.01}],
  h:'The maximum values are \\(2^{63} - 1\\) and \\(2^{31} - 1\\). Use \\(\\log 2 / \\log 3 = 0.631\\).',s:'\\(63 \\cdot 0.631 \\approx 39.75\\) and \\(31 \\cdot 0.631 \\approx 19.56\\): 39 and 19. Indeed \\(3^{20} = 3{,}486{,}784{,}401\\) is more than 2,147,483,647.'});
EX['2a']=()=>({q:'<code>x</code> has shape (100, 50) and type <code>float32</code>, stored row by row. How many bytes separate the start of a row from the start of the next? And the start of the data from <code>x[3, 7]</code>?',f:[{l:'between rows',a:200,t:.01},{l:'from the start',a:628,t:.01}],
  h:'A <code>float32</code> takes 4 bytes, and a row has 50 of them.',s:'\\(50 \\cdot 4 = 200\\). Then \\(3 \\cdot 200 + 7 \\cdot 4 = 628\\).'});
EX['2b']=()=>({q:'Two consecutive bytes contain 3 and 1. What do you read if they are one <code>uint16</code> in little endian order? And which number has the bits 00010110?',f:[{l:'uint16',a:259,t:.01},{l:'bits',a:22,t:.01}],
  h:'In little endian the first byte is the least significant: the second counts 256 each.',s:'\\(3 + 1 \\cdot 256 = 259\\). \\(16 + 4 + 2 = 22\\).'});
EX['3a']=()=>({q:'You throw 1,000 points in the unit square, and 780 fall inside the quarter circle. What is the estimate of π? The typical error is 0.05: what would it be with 100,000 points?',f:[{l:'estimate',a:3.12,t:.001},{l:'error',a:.005,t:.0001}],
  h:'Four times the fraction. The error goes down with the square root of the number of points.',s:'\\(4 \\cdot 0.78 = 3.12\\). A hundred times as many points, an error \\(\\sqrt{100} = 10\\) times smaller: 0.005.'});
EX['3b']=()=>({q:'<code>x = np.arange(20).reshape(4, 5)</code>. What is <code>x[1:3, ::2].sum()</code>? And how many elements does <code>x.reshape(4, 5, 1) + np.ones(3)</code> have?',f:[{l:'sum',a:57,t:.01},{l:'elements',a:60,t:.01}],
  h:'Rows 1 and 2, columns 0, 2 and 4. For the second, align the shapes on the right.',s:'\\(5 + 7 + 9 = 21\\) and \\(10 + 12 + 14 = 36\\): 57. Shapes (4, 5, 1) and (3,) give (4, 5, 3): 60 elements.'});
EX['4a']=()=>({q:'The configurations are strings of 20 bits, and two are neighbours if they differ in one bit. How many configurations are there? And how many neighbours does each have?',f:[{l:'configurations',a:1048576,t:.5},{l:'neighbours',a:20,t:.01}],
  h:'Two choices for each bit. To get a neighbour you choose which bit to flip.',s:'\\(2^{20} = 1{,}048{,}576\\), and 20. A greedy step looks at a tiny part of the whole.'});
EX['4b']=()=>({q:'A run of greedy finds the global minimum with probability 0.3. What is the probability that at least one of 5 restarts finds it? And how many are needed to exceed 99%?',f:[{l:'with 5',a:.832,t:.003},{l:'restarts',a:13,t:.01}],
  h:'Compute the probability that they all fail.',s:'\\(1 - 0.7^5 = 0.832\\). \\(0.7^{12} = 0.0138\\) is still more than 1%, \\(0.7^{13} = 0.0097\\) is not: 13.'});
EX['5a']=()=>({q:'How many different tours are there with 8 cities? A move removes two edges of length 3 and 4, and adds two of length 2 and 2.5. What is \\(\\Delta c\\)?',f:[{l:'tours',a:2520,t:.5},{l:'Δc',a:-2.5,t:.001}],
  h:'\\(n!/(2n)\\). For the move: new minus old.',s:'\\(40{,}320/16 = 2{,}520\\). \\(2 + 2.5 - 3 - 4 = -2.5\\): greedy accepts.'});
EX['5b']=()=>({q:'<code>route = [0, 3, 1, 4, 2, 5]</code>, and the move is e1 = 1, e2 = 4. After the move, which city is in <code>route[2]</code>? And in <code>route[4]</code>?',f:[{l:'route[2]',a:2,t:.01},{l:'route[4]',a:1,t:.01}],
  h:'The positions from e1 + 1 to e2 are reversed.',s:'Positions 2, 3, 4 contain 1, 4, 2, which become 2, 4, 1. The route is [0, 3, 2, 4, 1, 5].'});
EX['6a']=()=>({q:'With n = 10 and <code>e1 = 7</code>, <code>np.random.randint(n-3)</code> returns 4. What is <code>e2</code> before sorting? And how many different valid values can <code>e2</code> have?',f:[{l:'e2',a:3,t:.01},{l:'values',a:7,t:.01}],
  h:'<code>(e1 + 2 + r) % n</code>, and r goes from 0 to n − 4.',s:'\\((7 + 2 + 4) \\bmod 10 = 3\\). All the edges except e1 and its two neighbours: \\(10 - 3 = 7\\).'});
EX['6b']=()=>({q:'A TSP has 200 cities and you try 200,000 moves. How many distances do you add up if you compute the cost of each new route from scratch? And how many with the four-edge formula?',f:[{l:'from scratch',a:40000000,t:1},{l:'four edges',a:800000,t:1}],
  h:'One route has 200 edges.',s:'\\(200{,}000 \\cdot 200 = 40{,}000{,}000\\) against \\(200{,}000 \\cdot 4 = 800{,}000\\): fifty times fewer.'});
})();

/* Computer Programming: interactive figures in the body of the lessons, with missions and stars (December 2026).
   VIVO[N] runs after INIT[N]. prendi(id) empties the still drawing made in lN.js and mounts one to play with;
   containers that exist only in the lesson's HTML are new figures. Same rules as materie/micro/js/vivo.js (see README). */
(function(){
const NSV='http://www.w3.org/2000/svg';
const prendi=id=>{const h=$('#'+id);if(!h)return null;h.innerHTML='';return h};
const tela=(w,h,label,maxw)=>{const s=document.createElementNS(NSV,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.style.cssText='width:100%;max-width:'+(maxw||'34rem');return s};
const bene=t=>'<span class="ok">'+t+'</span>',male=t=>'<span class="bad">'+t+'</span>',cod=t=>'<code>'+t+'</code>',num=v=>'<span class="num">'+v+'</span>';
const riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};
const tocca=toccabile;
const S=(label,min,max,step,val,on,show)=>{const l=sld(label,min,max,step,val,on,show||(v=>String(v).replace('-','−')));l.input=l.querySelector('input');l.set=v=>{l.input.value=v;l.querySelector('.v').textContent=(show||(x=>String(x).replace('-','−')))(+v)};return l};
/* one button per option, only one pressed */
const scelta=(titolo,opz,val,on)=>{const bs=opz.map(([v,t])=>{const b=btn(t,true);b.onclick=()=>{bs.forEach((x,i)=>press(x,opz[i][0]===v));on(v)};press(b,v===val);return b});const g=group(titolo,bs);g.set=v=>bs.forEach((x,i)=>press(x,opz[i][0]===v));return g};
const pieno=t=>{const b=btn(t);b.classList.add('solid');return b};
const neg=v=>String(v).replace('-','−');
const punto=(x,y,r,f,o)=>'<circle cx="'+(+x).toFixed(1)+'" cy="'+(+y).toFixed(1)+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';
const BBG='rgba(88,196,221,.14)',PBG='rgba(220,117,205,.24)',TBG='rgba(92,208,179,.2)',OBG='rgba(255,134,47,.18)',LBG='rgba(202,163,232,.16)',RBG='rgba(252,98,85,.22)',GBG='rgba(131,193,103,.22)';

/* a guess with a slider before the measurement: d={id,q,max,ini,vero,bene,vicino,su,giu}; the rest of the figure stays hidden until the reader answers */
function stima(h,d){if(!h)return;const fg=h.closest('figure'),L=[...h.children,...(fg?fg.querySelectorAll(':scope > figcaption'):[])],box=el('div','ptu'),b=pieno('Show the measurement'),fb=el('div','fb');let v=d.ini;const s=S('how many times',1,d.max,1,v,x=>{v=x},x=>x+'×'),key='ptu|'+materiaQui()+'|'+d.id;fb.setAttribute('aria-live','polite');L.forEach(c=>{c.hidden=true});
  box.append(el('p','ptq',d.q),s,riga(b),fb);h.prepend(box);
  const apri=()=>{b.parentNode.remove();s.input.disabled=true;L.forEach(c=>{c.hidden=false});const e=Math.abs(v-d.vero);fb.innerHTML='You said '+v+'×, the measurement says about '+d.vero+'×. '+(e<=d.bene?bene('Spot on.'):e<=d.vicino?'Close.':v<d.vero?d.su:d.giu)};
  b.onclick=()=>{try{localStorage.setItem(key,String(v))}catch(e){}if(Math.abs(v-d.vero)<=d.vicino)coriandoli(box);apri()};let z=null;try{z=localStorage.getItem(key)}catch(e){}if(z!==null){v=+z;s.set(v);apri()}}

/* ================= Lesson 1 ================= */
STELLE[1]=['limite','retta','ruota','somma8','testo','forma','sfida|cp|valigia'];
VIVO[1]=function(){
  /* powers in int64: base and exponent */
  (function(){
    const h=prendi('c1pow');if(!h)return;let b=3,k=100;const W=620,H=300,L0=58,R0=W-14,T0=16,B0=H-46,X=j=>L0+(j-1)/99*(R0-L0),Y=f=>B0-(f+1)/2*(B0-T0),M=2n**64n,H63=2n**63n,MAX=Number(H63-1n);
    const wrap=p=>{let v=p%M;return v>=H63?v-M:v},prima=g=>{let p=1n;for(let j=1;;j++){p*=BigInt(g);if(p>=H63)return j}};const svg=tela(W,H,'Value of np.int64(base)**k as a fraction of the largest int64, for k from 1 to 100','40rem'),o=out();
    h.append(scelta('Base',[[2,'2'],[3,'3'],[10,'10']],b,v=>{b=v;draw(1)}),legend([[BLUE,'equals the true power','dot'],[PUR,'wrapped around','dot'],[PINK,'the exponent you chose','ring']]),svg,S('exponent <i>k</i>',1,100,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'limite','With base 10, find the first exponent for which numpy prints a wrong number.');
    function draw(u){let s='';[-1,-.5,0,.5,1].forEach(f=>{s+=line(L0,Y(f),R0,Y(f),f===0?'#3a3a3a':'#1c1c1c',1)+tx(L0-8,Y(f)+5,f===1?'max':f===-1?'min':neg(f),{s:13,f:GRAY,a:'end'})});[1,20,40,60,80,100].forEach(j=>{s+=tx(X(j),B0+20,j,{s:13,f:GRAY})});
      s+='<path d="M'+L0+' '+T0+'V'+B0+'H'+R0+'" fill="none" stroke="#fff" stroke-width="1.3"/>'+tx((L0+R0)/2,H-6,'exponent k',{s:13,f:GRAY})+tx(14,(T0+B0)/2,'value / largest int64',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'});
      let p=1n,vk=0n,pk=1n;for(let j=1;j<=100;j++){p*=BigInt(b);const v=wrap(p);if(j===k){vk=v;pk=p;s+=line(X(j),Y(0),X(j),Y(Number(v)/MAX),PINK,1.6)}s+=punto(X(j),Y(Number(v)/MAX),j===k?5.5:3.4,v===p?BLUE:PUR,j===k?' stroke="'+PINK+'" stroke-width="3"':'')}svg.innerHTML=s;
      const t=pk.toString(),lung=t.length>24?t.slice(0,12)+'… ('+t.length+' digits)':t,ok=vk===pk;o.innerHTML='True '+b+'<sup>'+k+'</sup> = '+num(lung)+'.<br>'+cod('np.int64('+b+')**'+k)+' prints '+(ok?bene(vk.toString()):male(neg(vk.toString())))+(ok?': correct.':vk===0n?': every surviving bit is 0.':vk<0n?': wrong, and even negative.':': wrong, and nothing in the number warns you.');if(u)m(b===10&&k===prima(10))}
    draw();
  })();
  /* the first n squares in Python, C and numpy: medians measured for this page */
  (function(){
    const h=prendi('c1tempo');if(!h)return;const N=[1e3,1e4,1e5,1e6,1e7],R=[['Python list',LST,[.0233,.2584,3.239,37.36,405.2]],['C loop',GRN,[.00032,.00385,.0383,.592,24.26]],['numpy array',ARR,[.00105,.00567,.0463,.774,17.80]]];let k=3;const svg=tela(600,150,'Time to compute the first n squares in Python, C and numpy','38rem'),o=out(),T=t=>t<.001?fe(t*1e6,0)+' ns':t<1?fe(t*1e3,t<.01?2:1)+' µs':fe(t,1)+' ms';
    h.append(scelta('How many squares?',N.map((n,i)=>[i,fk(n)]),k,v=>{k=v;draw()}),svg,o);
    function draw(){const mx=R[0][2][k];let s='';R.forEach(([t,c,v],i)=>{const y=10+i*46,w=Math.max(2,v[k]/mx*330);s+=tx(130,y+23,t,{s:15,a:'end',f:'#fff'})+rect(142,y,330,34,'#141414',null,' rx="5"')+rect(142,y,w,34,c,null,' rx="'+(w>10?5:1)+'"')+tx(484,y+23,T(v[k]),{s:15,a:'start',f:'#fff'})});svg.innerHTML=s;
      const a=mx/R[1][2][k],b=mx/R[2][2][k];o.innerHTML='For '+fk(N[k])+' squares the list takes about '+num(Math.round(a))+' times as long as C, and '+num(Math.round(b))+' times as long as numpy.<br>'+(k<2?'Either way you would not notice.':k===4?'Now the difference is almost 0.4 seconds, for one line of code.':'Repeat it a thousand times and you will notice.')}
    draw();stima(h,{id:'c1tempo',q:'The first million squares. How many times longer does the Python line take than the C loop?',max:200,ini:5,vero:63,bene:5,vicino:20,su:'The gap is wider than you thought.',giu:'The gap is smaller than you thought.'});
  })();
  /* two plt.plot calls whose points can be dragged */
  (function(){
    const h=prendi('c1plot');if(!h)return;const PL=[{x:[1,2,3],y:[6,2,8],c:BLUE},{x:[0,2,4],y:[0,10,10],c:ORG}],W=460,H=290,L0=46,R0=W-16,T0=14,B0=H-44,X=v=>L0+v/4*(R0-L0),Y=v=>B0-v/10*(B0-T0),svg=tela(W,H,'Two line plots on the same axes; drag the points up and down','30rem'),o=out(),cd=el('div');svg.style.touchAction='none';svg.style.cursor='ns-resize';cd.style.cssText='display:grid;gap:.3rem;justify-items:start';let q=null;
    h.append(cd,svg,o);const m=missione(h,'retta','Drag the orange points until the second call draws one straight line.');
    const vic=(x,y)=>{let b=null,d=1e9;PL.forEach((p,a)=>p.x.forEach((v,i)=>{const e=Math.hypot(X(v)-x,Y(p.y[i])-y);if(e<d){d=e;b=[a,i]}}));return d<60?b:null};
    svg.addEventListener('pointerdown',e=>{const [x,y]=svgPoint(svg,e,W,H);q=vic(x,y);if(q){try{svg.setPointerCapture(e.pointerId)}catch(z){}}});svg.addEventListener('pointermove',e=>{if(!q)return;const y=svgPoint(svg,e,W,H)[1];PL[q[0]].y[q[1]]=clamp(Math.round((B0-y)/(B0-T0)*10),0,10);draw(1)});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{q=null}));
    function draw(u){let s='';[0,2,4,6,8,10].forEach(v=>{s+=line(L0,Y(v),R0,Y(v),'#1e1e1e',1)+tx(L0-8,Y(v)+5,v,{s:13,f:GRAY,a:'end'})});[0,1,2,3,4].forEach(v=>{s+=tx(X(v),B0+20,v,{s:13,f:GRAY})});
      s+='<path d="M'+L0+' '+T0+'V'+B0+'H'+R0+'" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx((L0+R0)/2,H-6,'x values',{s:13,f:GRAY})+tx(14,(T0+B0)/2,'y values',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'});
      PL.forEach(p=>{s+='<path d="'+p.x.map((v,i)=>(i?'L':'M')+X(v)+' '+Y(p.y[i])).join('')+'" fill="none" stroke="'+p.c+'" stroke-width="3"/>'+p.x.map((v,i)=>punto(X(v),Y(p.y[i]),8,p.c,' stroke="#000" stroke-width="2"')).join('')});svg.innerHTML=s;
      cd.innerHTML=PL.map(p=>'<span><i style="display:inline-block;width:1.1rem;height:3px;vertical-align:middle;margin-right:.6rem;background:'+p.c+'"></i><code>plt.plot(['+p.x.join(',')+'], ['+p.y.join(',')+'])</code></span>').join('');
      const a=PL[1].y,ok=a[1]-a[0]===a[2]-a[1];o.innerHTML=ok?bene('One straight line')+': the three points are aligned, but '+cod('plot')+' still draws two segments.':'Each point is one position in the two lists: x from the first, y from the second.';if(u)m(ok)}
    draw();
  })();
  /* one wheel, two readings, a counter that adds */
  (function(){
    const h=prendi('c1wheel');if(!h)return;let sg=true,T=5;const W=360,cx=180,cy=176,ang=k=>(-90+k*22.5)*Math.PI/180,P=(k,r)=>[cx+r*Math.cos(ang(k)),cy+r*Math.sin(ang(k))],svg=tela(W,356,'Wheel of the 16 patterns of 4 bits with the current value','24rem'),o=out();
    const add=d=>()=>{T+=d;draw(1)},b=[[1,'+1'],[5,'+5'],[-1,'−1']].map(([d,t])=>{const z=btn(t);z.onclick=add(d);return z}),r=btn('Back to 0');r.onclick=()=>{T=0;draw()};
    h.append(scelta('How are the 4 bits read?',[[true,'signed: int4'],[false,'unsigned: uint4']],sg,v=>{sg=v;draw()}),legend([[BLUE,'zero or positive','dot'],[PUR,'negative','dot'],[RED,'the seam: +1 jumps to the other end'],[PINK,'where you are','ring']]),svg,riga(...b,r),o);const m=missione(h,'ruota','With int4, keep adding until a positive sum turns into a negative number.');
    const val=(k)=>sg&&k>7?k-16:k;
    function draw(u){const k0=((T%16)+16)%16;let s='<circle cx="'+cx+'" cy="'+cy+'" r="116" fill="none" stroke="#444" stroke-width="2"/>';for(let k=0;k<16;k++){const v=val(k),c=v<0?PUR:BLUE,qui=k===k0,[bx,by]=P(k,88),[vx,vy]=P(k,143),[dx,dy]=P(k,116);s+=punto(dx,dy,qui?10:5,c,qui?' stroke="'+PINK+'" stroke-width="4"':'')+mono(bx.toFixed(1),(by+4.5).toFixed(1),k.toString(2).padStart(4,'0'),{s:12,a:'middle',f:qui?'#fff':'#999',w:qui?700:0})+tx(vx.toFixed(1),(vy+5.5).toFixed(1),neg(v),{s:qui?20:16,f:c,w:600})}
      const seam=sg?7.5:15.5,[a1,b1]=P(seam,102),[a2,b2]=P(seam,160);s+=line(a1.toFixed(1),b1.toFixed(1),a2.toFixed(1),b2.toFixed(1),RED,3)+tx(cx,cy-6,'true sum '+neg(T),{s:15,f:'#bbb'})+tx(cx,cy+20,(sg?'int4: ':'uint4: ')+neg(val(k0)),{s:18,f:val(k0)===T?GRN:RED,w:600});svg.innerHTML=s;
      const v=val(k0),mn=sg?-8:0,mx=sg?7:15,gi=Math.floor((T-mn)/16);o.innerHTML=v===T?neg(T)+' fits between '+neg(mn)+' and '+mx+': the type prints it as it is.':'The true sum is '+neg(T)+', outside '+neg(mn)+' to '+mx+'. '+(Math.abs(gi)===1?'One turn':Math.abs(gi)+' turns')+' of the wheel '+(gi>0?'removed':'added')+': '+neg(T)+(gi>0?' − ':' + ')+(Math.abs(gi)*16)+' = '+male(neg(v))+'.';if(u)m(sg&&T>0&&v<0)}
    draw();
  })();
  /* a real 8-bit type: two numbers, one sum, one shift by 256 */
  (function(){
    const h=prendi('c1byte');if(!h)return;let sg=false,a=[200,30];const W=620,H=150,svg=tela(W,H,'Number line with the range of the 8-bit type, the true sum and the printed value','40rem'),o=out();const lim=()=>sg?[-128,127]:[0,255];
    const s1=S('first number',0,255,1,a[0],v=>{a[0]=v;draw(1)}),s2=S('second number',0,255,1,a[1],v=>{a[1]=v;draw(1)});
    h.append(scelta('Type',[[false,'np.uint8'],[true,'np.int8']],sg,v=>{sg=v;const [l,g]=lim();[s1,s2].forEach((z,i)=>{z.input.min=l;z.input.max=g;a[i]=clamp(a[i],l,g);z.set(a[i])});draw(1)}),legend([[BLUE,'range of the type','box'],[ORG,'true sum','dot'],[PINK,'printed result','dot']]),svg,s1,s2,o);const m=missione(h,'somma8','With np.uint8, add two numbers both above 100 and make numpy print exactly 4.');
    function draw(u){const [l,g]=lim(),t=a[0]+a[1],v=((t-l)%256+256)%256+l,lo=-260,hi=515,X=x=>14+(x-lo)/(hi-lo)*(W-28),y=84;let s=line(14,y,W-14,y,'#666',1.5)+rect(X(l),y-13,X(g)-X(l),26,'rgba(88,196,221,.3)',BLUE,' rx="4"');[-256,-128,0,127,255,510].filter((x,i,A)=>x===l||x===g||x===-256||x===510||x===0).forEach(x=>{s+=line(X(x),y+13,X(x),y+19,'#888',1.3)+tx(X(x),y+36,neg(x),{s:13,f:GRAY})});
      if(v!==t){const p=X(t),q=X(v),c=(p+q)/2;s+='<defs>'+arrowDef('c1by',PINK)+'</defs><path d="M'+p.toFixed(1)+' '+(y-14)+'Q'+c.toFixed(1)+' '+(y-86)+' '+q.toFixed(1)+' '+(y-14)+'" fill="none" stroke="'+PINK+'" stroke-width="2.2" marker-end="url(#c1by)"/>'+tx(c,y-58,t>v?'− 256':'+ 256',{s:15,f:PINK,w:600})}
      s+=punto(X(t),y,8,ORG,' stroke="#000" stroke-width="2"')+(v!==t?punto(X(v),y,8,PINK,' stroke="#000" stroke-width="2"'):'');svg.innerHTML=s;const ty=sg?'np.int8':'np.uint8';
      o.innerHTML=cod(ty+'('+neg(a[0])+') + '+ty+'('+neg(a[1])+')')+' → '+(v===t?bene(neg(v))+', the true sum.':male(neg(v))+', while the true sum is '+neg(t)+'.')+'<br>'+(v===t?'It fits between '+neg(l)+' and '+g+'.':'The type can only move the sum by 256 until it lands inside the range.');if(u)m(!sg&&v===4&&a[0]>100&&a[1]>100)}
    draw();
  })();
  /* one dtype for all */
  (function(){
    const h=prendi('c1dtype');if(!h)return;const B=[1,3,5,7],TY=['int','float','bool','str'];let e=[0,0,0,0];const W=560,H=252,cw=96,x0=(W-4*cw)/2,svg=tela(W,H,'A Python list of four elements and the array numpy builds from it; tap an element to change its type','36rem'),o=out();
    const li=(v,t)=>t===0?String(v):t===1?v+'.0':t===2?'True':"'hello'";h.append(legend([[LST,'list element: tap to change its type','box'],[ARR,'array element','box'],[HDR,'converted','box']]),svg,o);const m=missione(h,'testo','Change one single element so that the whole array becomes text.');
    tocca(svg,t=>{e[+t]=(e[+t]+1)%4;draw(1)});
    function draw(u){const has=k=>e.includes(k),str=has(3),fl=has(1),dt=str?(fl?'&lt;U32':has(0)?'&lt;U21':'&lt;U5'):fl?'float64':has(0)?'int64':'bool';let s=arrowM('c1dv','#888')+mono(x0,20,'np.array([ … ])',{s:14,f:'#fff'});
      e.forEach((t,i)=>{const x=x0+i*cw,orig=li(B[i],t),v=str?(t===3?orig:"'"+orig+"'"):fl?(t===2?'1.':B[i]+'.'):has(0)?(t===2?'1':String(B[i])):'True',cv=str?t!==3:fl?t!==1:has(0)?t!==0:false;
        s+='<g class="tocca" data-t="'+i+'">'+rect(x+3,34,cw-6,40,LBG,LST,' rx="6"')+mono(x+cw/2,59,orig,{s:15,a:'middle',f:'#fff'})+tx(x+cw/2,92,TY[t],{s:13,f:GRAY})+'</g>'+line(x+cw/2,102,x+cw/2,136,'#888',1.5,' marker-end="url(#c1dv)"')+rect(x+3,146,cw-6,40,BBG,cv?HDR:'#666',(cv?' stroke-width="2.4"':'')+' rx="6"')+mono(x+cw/2,171,v,{s:15,a:'middle',f:'#fff'})});
      svg.innerHTML=s+mono(W/2,222,'dtype: <tspan style="fill:'+HDR+'">'+dt+'</tspan>',{s:17,a:'middle',f:'#fff'});const uno=e.filter(t=>t===3).length===1&&e.filter(t=>t===0).length===3;
      o.innerHTML=e.every(t=>t===3)?'All elements already share one type: nothing to convert.':str?'Text cannot become a number, so everything becomes '+male('text')+'. '+(uno?'One element was enough.':''):fl&&(has(0)||has(2))?'A float can hold an integer, not the other way round: everything becomes '+cod('float64')+'.':has(0)&&has(2)?'True becomes 1: '+cod('int64')+' can hold both.':'All elements already share one type: nothing to convert.';if(u)m(uno)}
    draw();
  })();
  /* shape, size and two indices */
  (function(){
    const h=prendi('c1nd');if(!h)return;let r=2,c=3,q=[0,1];const A=[[4,5,6,1,8],[2,3,1,7,0],[9,0,2,5,3],[6,8,4,2,7]],W=560,H=290,gx=170,gy=62,cw=60,ch=50,svg=tela(W,H,'A 2-dimensional array: tap a cell to index it','36rem'),o=out();
    h.append(svg,S('rows (axis 0)',1,4,1,r,v=>{r=v;q[0]=Math.min(q[0],r-1);draw(1)}),S('columns (axis 1)',1,5,1,c,v=>{c=v;q[1]=Math.min(q[1],c-1);draw(1)}),o);const m=missione(h,'forma','Build an array of size 12 with 3 rows, then tap <code>a[2,1]</code>.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){let s=arrowM('c1nv','#bbb');for(let i=0;i<4;i++)for(let j=0;j<5;j++){const x=gx+j*cw,y=gy+i*ch;if(i<r&&j<c){const k=i===q[0]&&j===q[1],ln=i===q[0]||j===q[1];s+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(x,y,cw,ch,k?'rgba(220,117,205,.45)':ln?'rgba(220,117,205,.12)':BBG,k?PINK:'#555',k?' stroke-width="3"':'')+tx(x+cw/2,y+ch/2+6,A[i][j],{s:19,f:'#fff'})+'</g>'}else s+=rect(x,y,cw,ch,'none','#1f1f1f')}
      for(let j=0;j<c;j++)s+=tx(gx+j*cw+cw/2,gy-10,j,{s:14,f:j===q[1]?PINK:GRAY,w:j===q[1]?700:0});for(let i=0;i<r;i++)s+=tx(gx-14,gy+i*ch+ch/2+5,i,{s:14,f:i===q[0]?PINK:GRAY,a:'end',w:i===q[0]?700:0});
      s+=line(gx,gy-32,gx+c*cw-6,gy-32,'#bbb',1.5,' marker-end="url(#c1nv)"')+tx(gx+c*cw/2,gy-42,'axis 1',{s:13.5,f:GRAY})+line(gx-42,gy,gx-42,gy+r*ch-6,'#bbb',1.5,' marker-end="url(#c1nv)"')+tx(gx-54,gy+r*ch/2+5,'axis 0',{s:13.5,f:GRAY,a:'end'});svg.innerHTML=s;
      o.innerHTML=cod('a['+q[0]+','+q[1]+']')+' → '+num(A[q[0]][q[1]])+': row '+q[0]+', column '+q[1]+'.<br>'+cod('a.ndim')+' = 2, '+cod('a.shape')+' = ('+r+', '+c+'), '+cod('a.size')+' = '+r+' × '+c+' = '+r*c+'.';if(u)m(r===3&&c===4&&q[0]===2&&q[1]===1)}
    draw();
  })();
};

/* ================= Lesson 2 ================= */
STELLE[2]=['byte','lettura','sposta','ordine','asse','arco','sfida|cp|postino'];
VIVO[2]=function(){
  (function(){
    const h=prendi('c2bin');if(!h)return;let v=14;const W=600,H=150,cw=64,x0=(W-8*cw)/2,svg=tela(W,H,'The 8 bits of a byte with their place values; tap a bit to flip it','38rem'),o=out();const bs=[2,14,3,8].map(k=>{const b=btn(String(k));b.onclick=()=>{v=k;draw(1)};return b});
    h.append(group('Load a number of the list, or tap the bits',bs),svg,o);const m=missione(h,'byte','Switch on the right bits to write 77.');tocca(svg,t=>{v^=1<<(7-t);draw(1)});
    function draw(u){bs.forEach((b,i)=>press(b,[2,14,3,8][i]===v));let s='',P=[];for(let p=0;p<8;p++){const e=7-p,w=1<<e,on=v>>e&1,x=x0+p*cw;if(on)P.push(w);s+=tx(x+cw/2,24,'2<tspan dy="-7" font-size="11">'+e+'</tspan>',{s:15,f:GRAY})+tx(x+cw/2,50,w,{s:16,f:on?YEL:'#999',w:on?600:0})+'<g class="tocca" data-t="'+p+'">'+rect(x+3,62,cw-6,62,on?'rgba(255,255,0,.3)':'#0d0d0d',on?YEL:'#555',' rx="7"')+mono(x+cw/2,101,on,{s:24,a:'middle',f:on?'#fff':'#777'})+'</g>'}svg.innerHTML=s;
      o.innerHTML=cod(v.toString(2).padStart(8,'0'))+' = '+(P.length?P.join(' + ')+(P.length>1?' = '+v:''):'0')+'<br>'+(v===255?'All eight bits on: the largest value of a byte.':v===0?'All bits off.':'Flipping a bit adds or removes its place value.');if(u)m(v===77)}
    draw();
  })();
  /* same bytes, different header */
  (function(){
    const h=prendi('c2hdr');if(!h)return;let t=1;const D=[2,14,3,8],W=600,H=214,dx=230,cw=84,y=84,hh=46,svg=tela(W,H,'Four bytes of data read according to the type written in the header; tap a byte to add 1','38rem'),o=out();
    h.append(scelta('Type written in the header',[[1,'uint8'],[2,'uint16'],[4,'uint32']],t,v=>{t=v;draw(1)}),legend([[PTR,'pointer','box'],[HDR,'header','box'],[ARR,'values read','box']]),svg,o);const m=missione(h,'lettura','Choose the type with which the CPU finds exactly two numbers in these four bytes.');tocca(svg,k=>{D[k]=(D[k]+1)%256;draw(0,+k)});
    function draw(u,k){const L=4/t;let s=arrowM('c2hv',PTR)+rect(20,14,36,32,'rgba(220,117,205,.2)',PTR)+tx(38,36,'a',{s:17,f:PTR,i:1})+'<path d="M56 30C100 30 150 40 150 '+(y-8)+'" fill="none" stroke="'+PTR+'" stroke-width="2" marker-end="url(#c2hv)"/>'+rect(80,y,140,hh,OBG,HDR)+tx(150,y+19,'uint'+8*t,{s:14.5,f:HDR,w:600})+tx(150,y+37,'length '+L,{s:14,f:HDR})+tx(dx+2*cw,y-12,'data, one byte per cell',{s:13,f:GRAY});
      D.forEach((v,i)=>{s+='<g class="tocca" data-t="'+i+'">'+rect(dx+i*cw,y,cw,hh,'#0d0d0d','#666')+tx(dx+i*cw+cw/2,y+29,v,{s:18,f:'#fff'})+'</g>'});const R=[];for(let i=0;i<L;i++){let v=0;for(let j=t-1;j>=0;j--)v=v*256+D[i*t+j];R.push(v);const a=dx+i*t*cw+4,b=dx+(i+1)*t*cw-4;s+='<path d="M'+a+' '+(y+hh+10)+'v8H'+b+'v-8" fill="none" stroke="'+ARR+'" stroke-width="2"/>'+tx((a+b)/2,y+hh+44,fk(v),{s:19,f:ARR,w:600})}
      svg.innerHTML=s;o.innerHTML=(L===1?'One number of 4 bytes: ':L+' numbers of '+t+(t===1?' byte':' bytes')+' each: ')+R.map(fk).join('; ')+'.<br>'+(k===undefined?'Same bits, '+(t===1?'read one by one.':'read in groups of '+t+'.'):'You added 1 to byte '+k+(D[k]===0?', which wrapped to 0':'')+'. In its number, each unit of that byte is worth '+fk(Math.pow(256,k%t))+'.');if(u)m(t===2)}
    draw();
  })();
  /* replace an element: compact layout versus list */
  (function(){
    const h=prendi('c2list');if(!h)return;const V=[2,14,3,8,5,9,1,7],W=640,H=356,cw=46,nw=136,hw=34,x0=16;let q=2;const svg=tela(W,H,'The same assignment in a compact layout and in a Python list; tap an element to replace it with 3**100','42rem'),o=out();
    h.append(legend([[HDR,'header','box'],[PTR,'pointer, or the new value','box'],[RED,'entries that must move','box']]),svg,o);const m=missione(h,'sposta','Tap the element whose replacement is the most expensive in the compact layout.');tocca(svg,t=>{q=+t;draw(1)});
    function draw(u){const n=V.length-1-q;let s=arrowM('c2lv',RED)+arrowM('c2lp',PTR)+arrowM('c2lg','#777');s+=tx(x0,18,'compact layout, before (tap an element)',{s:13.5,f:GRAY,a:'start'})+rect(x0,26,hw,36,OBG,HDR)+tx(x0+hw/2,49,'h',{s:15,f:HDR});
      V.forEach((v,i)=>{const x=x0+hw+i*cw;s+='<g class="tocca" data-t="'+i+'">'+rect(x,26,cw,36,i===q?PBG:'#0d0d0d',i===q?PTR:'#666',i===q?' stroke-width="2.5"':'')+tx(x+cw/2,49,v,{s:16,f:'#fff'})+'</g>'});
      s+=tx(x0,92,'compact layout, after: the new value needs 20 bytes',{s:13.5,f:GRAY,a:'start'})+rect(x0,100,hw,36,OBG,HDR)+tx(x0+hw/2,123,'h',{s:15,f:HDR});let x=x0+hw;V.forEach((v,i)=>{const w=i===q?nw:cw,mv=i>q;s+=rect(x,100,w,36,i===q?PBG:mv?RBG:'#0d0d0d',i===q?PTR:mv?RED:'#666')+tx(x+w/2,123,i===q?'3**100':v,{s:16,f:i===q?PTR:'#fff'});x+=w});
      s+=line(10,160,W-10,160,'#262626',1)+tx(x0,184,'Python list: an array of pointers',{s:13.5,f:GRAY,a:'start'})+rect(x0,192,hw,32,OBG,HDR)+tx(x0+hw/2,213,'h',{s:15,f:HDR});const ox=i=>x0+8+i*62;
      V.forEach((v,i)=>{const px=x0+hw+i*cw;s+='<g class="tocca" data-t="'+i+'">'+rect(px,192,cw,32,i===q?PBG:'rgba(220,117,205,.1)',PTR,i===q?' stroke-width="2.5"':'')+punto(px+cw/2,208,4,PTR)+'</g>';const a=px+cw/2,b=ox(i)+27,old=i===q;s+='<path d="M'+a+' 226C'+a+' 256 '+b+' 266 '+b+' 292" fill="none" stroke="#777" stroke-width="1.6"'+(old?' stroke-dasharray="4 4" opacity=".5"':'')+' marker-end="url(#c2lg)"/><g opacity="'+(old?.35:1)+'">'+rect(ox(i),300,54,32,'#111','#666')+tx(ox(i)+27,321,v,{s:15,f:'#fff'})+'</g>'});
      const a=x0+hw+q*cw+cw/2;s+='<path d="M'+a+' 226C'+a+' 250 568 250 568 292" fill="none" stroke="'+PTR+'" stroke-width="2.6" marker-end="url(#c2lp)"/>'+rect(520,300,104,32,PBG,PTR,' stroke-width="2"')+tx(572,321,'3**100',{s:15,f:PTR});svg.innerHTML=s;
      o.innerHTML='Compact: '+(n===0?bene('no entry moves')+', it was the last one.':male(n+(n===1?' entry moves':' entries move'))+'.')+' List: '+bene('1 pointer rewritten')+'.<br>'+(q===0?'The worst case: with a million elements, almost a million moves for one assignment. That is O(N).':'Move towards the start of the list and watch the first count.');if(u)m(q===0)}
    draw();
  })();
  /* row-major and column-major together */
  (function(){
    const h=prendi('c2order');if(!h)return;const A=[[1,2,5],[3,14,7]],W=600,H=300,svg=tela(W,H,'A 2 by 3 matrix and its data block in the two orders; tap an entry to follow it','38rem'),o=out(),vis=new Set();let q=[1,0];
    h.append(legend([[PTR,'the entry you tapped','box'],[ARR,'data block','box']]),svg,o);const m=missione(h,'ordine','Two entries sit at the same position in both orders. Tap them both.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const [i,j]=q,pr=3*i+j,pc=2*j+i,gx=(W-3*70)/2;let s='';A.forEach((r,a)=>r.forEach((v,b)=>{const k=a===i&&b===j;s+='<g class="tocca" data-t="'+a+'-'+b+'">'+rect(gx+b*70,14+a*46,70,46,k?PBG:'#0d0d0d',k?PTR:'#666',k?' stroke-width="3"':'')+tx(gx+b*70+35,43+a*46,v,{s:19,f:'#fff'})+'</g>'}));
      [['row-major: C, Python',pr,k=>[Math.floor(k/3),k%3],138],['column-major: Fortran, MATLAB, Julia',pc,k=>[k%2,Math.floor(k/2)],230]].forEach(([t,p,f,y])=>{const x0=(W-6*62)/2;s+=tx(x0,y-6,t,{s:13.5,f:GRAY,a:'start'});for(let k=0;k<6;k++){const [a,b]=f(k),on=k===p;s+='<g class="tocca" data-t="'+a+'-'+b+'">'+rect(x0+k*62,y,62,38,on?PBG:BBG,on?PTR:'#555',on?' stroke-width="3"':'')+tx(x0+k*62+31,y+25,A[a][b],{s:17,f:'#fff'})+'</g>'+tx(x0+k*62+31,y+55,k,{s:13,f:on?PTR:GRAY,w:on?700:0})}});svg.innerHTML=s;
      if(u&&pr===pc)vis.add(t2(q));o.innerHTML=cod('a['+i+','+j+']')+' = '+A[i][j]+'. Row-major position: 3 · '+i+' + '+j+' = '+pr+'. Column-major position: 2 · '+j+' + '+i+' = '+pc+'.<br>'+(pr===pc?bene('Same place')+' in both orders. Found '+Math.max(1,vis.size)+' of 2.':'The entry is the same, its address is not.');if(u)m(vis.size===2)}
    function t2(z){return z.join('-')}draw();
  })();
  /* bet on the speed-up first */
  stima($('#c2time'),{id:'c2time',q:'A million random numbers. How many times faster is <code>a.sum()</code> on the array than <code>sum(l)</code> on the list?',max:30,ini:3,vero:9,bene:1,vicino:4,su:'More than you expected.',giu:'Less than you expected: '+cod('sum')+' is a built-in written in C too, so it is not that slow.'});
  /* the axis that disappears */
  (function(){
    const h=prendi('c2axis');if(!h)return;let ax=0,c=2;const W=560,H=270,cw=62,ch=54,svg=tela(W,H,'A table with 2 rows and its sum along the chosen axis','36rem'),o=out();
    h.append(scelta('Which sum?',[[-1,'<code>a.sum()</code>'],[0,'<code>a.sum(axis=0)</code>'],[1,'<code>a.sum(axis=1)</code>']],ax,v=>{ax=v;draw(1)}),svg,S('columns of <i>a</i>',2,4,1,c,v=>{c=v;draw(1)}),o);const m=missione(h,'asse','With 3 columns, choose the axis that returns only 2 numbers.');
    function draw(u){const x0=(W-c*cw-(ax===1?110:0))/2,y0=16;let s=arrowM('c2av',PTR),tot=0;const col=Array(c).fill(0),rw=[0,0];for(let i=0;i<2;i++)for(let j=0;j<c;j++){const v=i*c+j+1;tot+=v;col[j]+=v;rw[i]+=v;s+=rect(x0+j*cw,y0+i*ch,cw,ch,BBG,'#555')+tx(x0+j*cw+cw/2-(ax===0?10:0),y0+i*ch+ch/2+6-(ax===1?8:0),v,{s:20,f:'#fff'})}
      const R=(x,y,v)=>rect(x,y,cw,46,PBG,PTR)+tx(x+cw/2,y+30,v,{s:20,f:PTR,w:600});let res;
      if(ax===0){for(let j=0;j<c;j++){const x=x0+j*cw+cw/2+14;s+=line(x,y0+10,x,y0+2*ch+22,PTR,2.4,' marker-end="url(#c2av)"')+R(x0+j*cw,y0+2*ch+34,col[j])}res='['+col.join(', ')+']'}
      else if(ax===1){for(let i=0;i<2;i++){const y=y0+i*ch+ch/2+14;s+=line(x0+10,y,x0+c*cw+32,y,PTR,2.4,' marker-end="url(#c2av)"')+R(x0+c*cw+44,y0+i*ch+4,rw[i])}res='['+rw.join(', ')+']'}
      else{s+=line(W/2,y0+2*ch+4,W/2,y0+2*ch+24,PTR,2.4,' marker-end="url(#c2av)"')+R(W/2-cw/2,y0+2*ch+34,tot);res=String(tot)}
      s+=tx(W/2,H-14,'shape (2, '+c+')  →  '+(ax===0?'('+c+',)':ax===1?'(2,)':'a single number'),{s:14.5,f:GRAY});svg.innerHTML=s;o.innerHTML=(ax===0?'Along axis 0, down the rows: '+res+'. The 2 disappears from the shape.':ax===1?'Along axis 1, across the columns: '+res+'. The '+c+' disappears from the shape.':'Every element: '+res+'. Both axes disappear.');if(u)m(c===3&&ax===1)}
    draw();
  })();
  /* how many angles look like a circle */
  (function(){
    const h=prendi('c2arc');if(!h)return;let n=4;const W=330,H=316,L0=44,B0=282,Sz=250,X=v=>L0+v*Sz,Y=v=>B0-v*Sz,svg=tela(W,H,'Quarter of a circle drawn with straight segments between equally spaced angles','23rem'),o=out();
    h.append(legend([[YEL,'plt.plot(xs, ys)'],['#777','true arc','dash']]),svg,S('num_points',2,30,1,n,v=>{n=v;draw(1)}),o);const m=missione(h,'arco','Find the smallest number of points whose line is less than 0.01 shorter than the true arc, π/2.');
    function draw(u){let s=rect(X(0),Y(1),Sz,Sz,'none','#444');[0,.5,1].forEach(v=>{s+=tx(X(v),B0+20,v,{s:13,f:GRAY})+(v?tx(L0-9,Y(v)+5,v,{s:13,f:GRAY,a:'end'}):'')});s+='<path d="M'+X(1)+' '+Y(0)+'A'+Sz+' '+Sz+' 0 0 0 '+X(0)+' '+Y(1)+'" fill="none" stroke="#777" stroke-width="2" stroke-dasharray="5 5"/>';const P=[];for(let k=0;k<n;k++){const t=Math.PI/2*k/(n-1);P.push([Math.cos(t),Math.sin(t)])}
      s+='<path d="'+P.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')+'" fill="none" stroke="'+YEL+'" stroke-width="3"/>'+P.map(p=>punto(X(p[0]),Y(p[1]),n>16?3.5:5.5,YEL)).join('');svg.innerHTML=s;const l=2*(n-1)*Math.sin(Math.PI/4/(n-1)),d=Math.PI/2-l;
      o.innerHTML=n-1+(n===2?' segment':' segments')+', total length '+num(l.toFixed(4))+'. The arc is π/2 = 1.5708.<br>Missing: '+(d<.01?bene(d.toFixed(4)):male(d.toFixed(4)))+'.';if(u)m(n===6)}
    draw();
  })();
};

/* ================= Lesson 3 ================= */
STELLE[3]=['pigreco','maschera','booleani','copie','regole','fetta','vista','sfida|cp|cambia'];
VIVO[3]=function(){
  /* throw the points yourself */
  (function(){
    const h=prendi('c3mc');if(!h)return;let r=lcg(31415),n=0,k=0,giro=0;const V=[],box=el('div'),cv=el('canvas'),o=out();box.style.cssText='width:100%;max-width:23rem';cv.width=cv.height=720;cv.style.cssText='width:100%;height:auto;display:block';cv.setAttribute('role','img');cv.setAttribute('aria-label','Random points in the unit square, coloured by whether they fall inside the quarter circle');box.append(cv);
    const sv=tela(560,170,'The estimate of pi as points are added','36rem'),bs=[10,100,1000].map(d=>{const b=btn('+'+fk(d)+' points');b.onclick=()=>{lancia(d);draw(1)};return b}),z=btn('New sample');z.onclick=()=>{giro++;r=lcg(31415+977*giro);n=k=0;V.length=0;sfondo();lancia(100);draw()};
    h.append(legend([[BLUE,'inside: x² + y² ≤ 1','dot'],['#777','outside','dot'],[YEL,'quarter circle, and the estimate']]),box,riga(...bs,z),sv,o);const m=missione(h,'pigreco','With at least 1,000 points, get an estimate less than 0.01 away from π.');const cx=cv.getContext('2d'),mm=50,Q=720-2*mm;
    function sfondo(){if(!cx)return;cx.fillStyle='#000';cx.fillRect(0,0,720,720)}
    function lancia(d){d=Math.min(d,20000-n);for(let i=0;i<d;i++){const x=r(),y=r(),s=x*x+y*y<=1;n++;if(s)k++;if(cx){cx.fillStyle=s?BLUE:'#666';cx.beginPath();cx.arc(mm+x*Q,mm+Q-y*Q,n<=200?7:n<=2000?4:2.4,0,7);cx.fill()}if(n<200||n%20===0)V.push([n,4*k/n])}}
    function draw(u){if(cx){cx.strokeStyle='#bbb';cx.lineWidth=2;cx.strokeRect(mm,mm,Q,Q);cx.strokeStyle=YEL;cx.lineWidth=5;cx.beginPath();cx.arc(mm,mm+Q,Q,-Math.PI/2,0);cx.stroke()}
      const X=v=>52+(Math.log10(v)-1)/(Math.log10(20000)-1)*490,Y=v=>12+(3.6-clamp(v,2.7,3.6))/.9*118;let s='';[2.8,3,3.2,3.4].forEach(v=>{s+=line(52,Y(v),542,Y(v),'#1d1d1d',1)+tx(44,Y(v)+5,v.toFixed(1),{s:13,f:GRAY,a:'end'})});[10,100,1000,10000].forEach(v=>{s+=tx(X(v),150,fk(v),{s:13,f:GRAY})});s+=line(52,Y(Math.PI),542,Y(Math.PI),'#fff',1.4,' stroke-dasharray="5 4"')+tx(538,Y(Math.PI)-7,'π',{s:15,f:'#fff',a:'end'})+'<path d="'+V.filter(p=>p[0]>=10).map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')+'" fill="none" stroke="'+YEL+'" stroke-width="2"/>'+punto(X(Math.max(10,n)),Y(4*k/n),5,YEL);sv.innerHTML=s+tx(297,168,'number of points (log scale)',{s:13,f:GRAY});
      bs.forEach(b=>{b.disabled=n>=20000});const e=4*k/n,d=Math.abs(e-Math.PI);o.innerHTML=K('\\piest = 4\\cdot '+k+'/'+n+' = '+e.toFixed(4))+', off by '+(d<.01?bene(d.toFixed(4)):num(d.toFixed(4)))+' from π.<br>'+(n>=20000?'That is the limit of this figure: start a new sample.':n<1000?'With few points the estimate jumps around.':'The jumps get smaller, slowly.');if(u)m(n>=1000&&d<.01)}
    sfondo();lancia(100);draw();
  })();
  /* eight points you can drag, with the arrays under them */
  (function(){
    const h=prendi('c3mask');if(!h)return;const px=[.12,.85,.40,.93,.55,.20,.71,.66],py=[.30,.62,.77,.45,.18,.95,.60,.40],W=640,H=470,Sz=230,X=v=>205+v*Sz,Y=v=>12+Sz-v*Sz,svg=tela(W,H,'Eight points to drag and the arrays numpy computes from them','42rem'),o=out();let q=null;svg.style.touchAction='none';
    h.append(legend([[BLUE,'True','box'],['#777','False','box'],[PTR,'count','box'],[YEL,'estimate','box']]),svg,o);const m=missione(h,'maschera','Drag the points until the estimate is exactly 3.5.');
    svg.addEventListener('pointerdown',e=>{const [x,y]=svgPoint(svg,e,W,H);let b=null,d=26;px.forEach((_,i)=>{const z=Math.hypot(X(px[i])-x,Y(py[i])-y);if(z<d){d=z;b=i}});q=b;if(q!==null){try{svg.setPointerCapture(e.pointerId)}catch(z){}}});svg.addEventListener('pointermove',e=>{if(q===null)return;const [x,y]=svgPoint(svg,e,W,H);px[q]=Math.round(clamp((x-205)/Sz,0,1)*100)/100;py[q]=Math.round(clamp((12+Sz-y)/Sz,0,1)*100)/100;draw(1)});['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{q=null}));
    function draw(u){const R=px.map((x,i)=>x*x+py[i]*py[i]),I=R.map(v=>v<=1+1e-12),k=I.filter(Boolean).length;let s=rect(X(0),Y(1),Sz,Sz,'none','#888')+'<path d="M'+X(1)+' '+Y(0)+'A'+Sz+' '+Sz+' 0 0 0 '+X(0)+' '+Y(1)+'" fill="none" stroke="'+YEL+'" stroke-width="2.6"/>';
      px.forEach((x,i)=>{s+=punto(X(x),Y(py[i]),12,I[i]?BLUE:'#777',' stroke="'+(q===i?'#fff':'#000')+'" stroke-width="2" style="cursor:grab"')+tx(X(x),Y(py[i])+5,i,{s:13,f:'#000',w:700})});const lx=150,cw=60,ch=32,y0=278;for(let j=0;j<8;j++)s+=tx(lx+j*cw+cw/2,y0-9,j,{s:13,f:q===j?'#fff':GRAY,w:q===j?700:0});
      [['pxs',px.map(v=>v.toFixed(2))],['pys',py.map(v=>v.toFixed(2))],['pxs**2 + pys**2',R.map(v=>v.toFixed(4))],['… &lt;= 1',I.map(b=>b?'True':'False')]].forEach((r,i)=>{const y=y0+i*ch;s+=mono(lx-10,y+21,r[0],{s:13.5,a:'end',f:'#fff'});r[1].forEach((v,j)=>{s+=rect(lx+j*cw,y,cw,ch,i===3?(I[j]?'rgba(88,196,221,.28)':'#111'):q===j?'#1c1c1c':'#0d0d0d','#3a3a3a')+mono(lx+j*cw+cw/2,y+21,v,{s:13.5,a:'middle',f:i===3?(I[j]?BLUE:'#8a8a8a'):'#eee'})})});
      const y=y0+4*ch+28;s+=mono(lx-10,y,'np.sum(…)',{s:13.5,a:'end',f:'#fff'})+tx(lx,y,k+'   (each True counts as 1)',{s:15,a:'start',f:PTR})+mono(lx-10,y+27,'4 * ninside / 8',{s:13.5,a:'end',f:'#fff'})+tx(lx,y+27,(4*k/8).toFixed(1),{s:17,a:'start',f:YEL,w:600});svg.innerHTML=s;
      o.innerHTML=k+' of 8 points are inside, so the estimate is '+num((k/2).toFixed(1))+'. With 8 points it can only move in steps of 0.5.';if(u)m(k===7)}
    draw();
  })();
  /* operators, cell by cell */
  (function(){
    const h=prendi('c3same');if(!h)return;const A=[[3,4,0],[1,2,2]],B=[[1,3,2],[2,5,1]],OP={'*':(a,b)=>a*b,'+':(a,b)=>a+b,'**':(a,b)=>Math.pow(a,b),'>':(a,b)=>a>b,'==':(a,b)=>a===b};let op='*',q=[0,1];const W=620,H=150,svg=tela(W,H,'Two arrays of shape (2, 3) combined element by element; tap a result','40rem'),o=out();
    h.append(scelta('Operator',Object.keys(OP).map(k=>[k,'<code>'+k.replace('>','&gt;')+'</code>']),op,v=>{op=v;draw(1)}),legend([[ARR,'a','box'],[LST,'b','box'],[PTR,'result','box']]),svg,o);const m=missione(h,'booleani','Choose an operator that turns two arrays of numbers into an array of booleans.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const C=A.map((r,i)=>r.map((v,j)=>OP[op](v,B[i][j]))),bo=typeof C[0][0]==='boolean',cw=48,ch=44,y=26,fl=(c,bg)=>(i,j)=>i===q[0]&&j===q[1]?bg:'#0d0d0d';let s=grid(12,y,A,{f:ARR,cw,ch,s:17,fill:fl(ARR,'rgba(88,196,221,.35)')})+tx(182,y+ch+7,op.replace('>','&gt;'),{s:22,f:'#fff'})+grid(208,y,B,{f:LST,cw,ch,s:17,fill:fl(LST,'rgba(202,163,232,.35)')})+tx(378,y+ch+7,'→',{s:22,f:'#fff'}),w=66;
      C.forEach((r,i)=>r.forEach((v,j)=>{const on=i===q[0]&&j===q[1];s+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(404+j*w,y+i*ch,w,ch,on?'rgba(220,117,205,.45)':PBG,on?PTR:'#555',on?' stroke-width="2.6"':'')+tx(404+j*w+w/2,y+i*ch+28,bo?(v?'True':'False'):v,{s:bo?15:18,f:'#fff'})+'</g>'}));svg.innerHTML=s+tx(84,y+2*ch+22,'(2, 3)',{s:13,f:GRAY})+tx(280,y+2*ch+22,'(2, 3)',{s:13,f:GRAY})+tx(503,y+2*ch+22,'(2, 3)',{s:13,f:GRAY});
      const [i,j]=q,v=C[i][j];o.innerHTML='Row '+i+', column '+j+': '+A[i][j]+' '+op.replace('>','&gt;')+' '+B[i][j]+' → '+(bo?(v?'True':'False'):v)+'.<br>'+(bo?'Comparisons work cell by cell too: the answer is six booleans, not one.':'Each result only looks at the two numbers in its own position.');if(u)m(bo)}
    draw();
  })();
  /* virtual copies */
  (function(){
    const h=prendi('c3bc');if(!h)return;const a=[[3,4,0],[1,2,2]],CS=[{l:'a * 3',A:a,dA:()=>false,B:[[3,3,3],[3,3,3]],dB:(i,j)=>i>0||j>0,sA:'(2, 3)',sB:'scalar → (2, 3)'},{l:'a * b',A:a,dA:()=>false,B:[[2,4,0],[2,4,0]],dB:i=>i>0,sA:'(2, 3)',sB:'(3,) → (2, 3)'},{l:'c * b',A:[[3,3,3],[1,1,1]],dA:(i,j)=>j>0,B:[[2,4,0],[2,4,0]],dB:i=>i>0,sA:'(2, 1) → (2, 3)',sB:'(3,) → (2, 3)'}];let k=1,q=[1,1];const W=620,H=156,svg=tela(W,H,'Broadcasting: stored cells are solid, virtual copies are dashed; tap a result','40rem'),o=out();
    h.append(scelta('Expression, with <code>a</code> of shape (2, 3), <code>b = [2, 4, 0]</code>, <code>c = [[3], [1]]</code>',CS.map((c,i)=>[i,'<code>'+c.l+'</code>']),k,v=>{k=v;draw(1)}),legend([[ARR,'first operand','box'],[LST,'second operand','box'],['#777','virtual copy, never stored','dash'],[PTR,'result','box']]),svg,o);const m=missione(h,'copie','Tap a result that is computed from two virtual copies, one on each side.');tocca(svg,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const c=CS[k],[i,j]=q,cw=50,ch=44,y=18,gr=(x,V,col,d)=>V.map((r,a)=>r.map((v,b)=>{const on=a===i&&b===j,vi=d(a,b);return rect(x+b*cw+1,y+a*ch+1,cw-2,ch-2,on?(col===ARR?'rgba(88,196,221,.35)':'rgba(202,163,232,.35)'):'#0d0d0d',vi?'#777':col,vi?' stroke-dasharray="4 4"':' stroke-width="1.6"')+tx(x+b*cw+cw/2,y+a*ch+28,v,{s:17,f:vi?'#8a8a8a':'#fff'})}).join('')).join('');
      let s=gr(12,c.A,ARR,c.dA)+tx(186,y+ch+8,'*',{s:24,f:'#fff'})+gr(210,c.B,LST,c.dB)+tx(384,y+ch+7,'=',{s:22,f:'#fff'});c.A.forEach((r,a)=>r.forEach((v,b)=>{const on=a===i&&b===j;s+='<g class="tocca" data-t="'+a+'-'+b+'">'+rect(410+b*64,y+a*ch,64,ch,on?'rgba(220,117,205,.45)':PBG,on?PTR:'#555',on?' stroke-width="2.6"':'')+tx(442+b*64,y+a*ch+28,v*c.B[a][b],{s:18,f:'#fff'})+'</g>'}));
      svg.innerHTML=s+tx(87,y+2*ch+24,c.sA,{s:13.5,f:GRAY})+tx(285,y+2*ch+24,c.sB,{s:13.5,f:GRAY})+tx(506,y+2*ch+24,'(2, 3)',{s:13.5,f:GRAY});const va=c.dA(i,j),vb=c.dB(i,j);
      o.innerHTML=c.A[i][j]+' · '+c.B[i][j]+' = '+c.A[i][j]*c.B[i][j]+'.<br>'+(va&&vb?bene('Two virtual copies')+': neither number is stored at that position.':va||vb?'The '+(va?'first':'second')+' number is a virtual copy, the other one is really stored there.':'Both numbers are really stored there.');if(u)m(va&&vb)}
    draw();
  })();
  /* build two shapes and see if they broadcast */
  (function(){
    const h=prendi('c3rules');if(!h)return;let A=[0,2,3],B=[0,0,2];const W=560,H=280,svg=tela(W,H,'Two shapes aligned on the right and the shape of the result; tap a size to change it','36rem'),o=out(),b1=btn('Load the slides\' example');b1.onclick=()=>{A=[3,2,1];B=[0,2,4];draw(1)};const b2=btn('Back to the error');b2.onclick=()=>{A=[0,2,3];B=[0,0,2];draw(1)};
    h.append(legend([[HDR,'missing axis: a 1 is added in front','box'],[VW,'size 1: stretched','box'],[RED,'incompatible','box'],[PTR,'result','box']]),svg,riga(b1,b2),o);const m=missione(h,'regole','(2, 3) and (2,) give an error. Change only <code>b</code> until the result is (2, 3).');
    tocca(svg,t=>{const [r,c]=t.split('-').map(Number),V=r?B:A,nx=(V[c]+1)%5;V[c]=nx;if(nx===0){if(c===2)V[2]=1;else for(let i=0;i<c;i++)V[i]=0}else for(let i=c+1;i<3;i++)if(!V[i])V[i]=1;draw(1)});
    const sh=V=>{const z=V.filter(x=>x);return '('+z.join(', ')+(z.length===1?',':'')+')'};
    function draw(u){const cx=230,cw=92,x=c=>cx+c*cw,mx=[0,1,2].map(c=>Math.max(A[c]||1,B[c]||1)),used=[0,1,2].map(c=>A[c]||B[c]),bad=[0,1,2].map(c=>{const a=A[c]||1,b=B[c]||1;return a!==b&&a!==1&&b!==1}),err=bad.some(Boolean);let s=tx(cx+1.5*cw-10,18,'axes, aligned on the right',{s:13,f:GRAY});
      [['a',A],['b',B]].forEach(([n,V],r)=>{const y=32+r*76;s+=mono(cx-20,y+31,n+'  '+sh(V),{s:15,a:'end',f:'#fff'});[0,1,2].forEach(c=>{const v=V[c],av=used[c],st=bad[c]?RED:!v&&av?HDR:v===1&&mx[c]>1?VW:v?'#999':'#333';s+='<g class="tocca" data-t="'+r+'-'+c+'">'+rect(x(c),y,cw-14,46,bad[c]?RBG:!v&&av?OBG:v===1&&mx[c]>1?TBG:'#0d0d0d',st,(v?'':' stroke-dasharray="4 4"')+' stroke-width="2" rx="6"')+tx(x(c)+(cw-14)/2,y+30,v||(av?'1':'·'),{s:19,f:st===RED?RED:v?'#fff':av?HDR:'#666'})+'</g>'+(!bad[c]&&av&&(v||1)===1&&mx[c]>1?tx(x(c)+(cw-14)/2,y+63,'→ '+mx[c],{s:13,f:VW}):'')})});
      s+=line(40,190,W-40,190,'#333',1)+mono(cx-20,231,'a + b',{s:15,a:'end',f:'#fff'});[0,1,2].forEach(c=>{if(used[c])s+=rect(x(c),200,cw-14,46,bad[c]?RBG:PBG,bad[c]?RED:PTR,' stroke-width="2" rx="6"')+tx(x(c)+(cw-14)/2,230,bad[c]?'✕':mx[c],{s:19,f:bad[c]?RED:PTR,w:600})});svg.innerHTML=s;const R=mx.filter((_,c)=>used[c]);
      o.innerHTML=err?male('Error')+': on '+(bad.filter(Boolean).length>1?'some axes':'one axis')+' the sizes differ and neither is 1.':bene('Works')+': the result has shape ('+R.join(', ')+(R.length===1?',':'')+').<br>Tap a size to change it. An empty slot means that the array does not have that axis.';if(u)m(!err&&sh(A)==='(2, 3)'&&R.join()==='2,3')}
    draw();
  })();
  /* slices by hand */
  (function(){
    const h=prendi('c3idx');if(!h)return;const A=[6,2,8,1,7,3];let a=0,b=5,c=2;const W=580,H=170,cw=78,x0=(W-6*cw)/2,svg=tela(W,H,'An array of six elements and the ones picked by the slice','38rem'),o=out(),f=v=>v===6?'end':String(v);
    h.append(legend([[TEAL,'picked by the slice','box']]),svg,S('start',0,5,1,a,v=>{a=v;draw(1)}),S('stop (excluded)',0,6,1,b,v=>{b=v;draw(1)}),S('step',-3,3,1,c,v=>{c=v;draw(1)}),o);const m=missione(h,'fetta','Set the slice that returns [8, 7].');
    function draw(u){const P=[];if(c>0)for(let i=a;i<b;i+=c)P.push(i);else if(c<0)for(let i=a;i>b;i+=c)P.push(i);let s='';A.forEach((v,i)=>{const k=P.indexOf(i),on=k>=0;s+=tx(x0+i*cw+cw/2,18,i,{s:14,f:GRAY})+rect(x0+i*cw+2,28,cw-4,56,on?'rgba(92,208,179,.35)':'#0d0d0d',on?TEAL:'#555',on?' stroke-width="2.6" rx="5"':' rx="5"')+tx(x0+i*cw+cw/2,63,v,{s:22,f:'#fff'})+(on?tx(x0+i*cw+cw/2,106,(k+1)+(k===0?'st':k===1?'nd':k===2?'rd':'th'),{s:13.5,f:TEAL}):'')});
      s+=mono(W/2,150,c===0?'ValueError: slice step cannot be zero':'→ ['+P.map(i=>A[i]).join(', ')+']',{s:18,a:'middle',f:c===0?RED:'#fff'});svg.innerHTML=s;const r=P.map(i=>A[i]).join();
      o.innerHTML=cod('a['+a+':'+b+':'+c+']')+(c===0?': the step says how far to jump, so it cannot be 0.':P.length?': start at position '+a+', jump by '+neg(c)+', stop before '+b+'.':c>0?': empty, because the start is not before the stop.':': empty, because with a negative step the start must come after the stop.');if(u)m(r==='8,7')}
    draw();
  })();
  /* write into b and look at a */
  (function(){
    const h=prendi('c3view');if(!h)return;let t=0,A,Bv;const vis=new Set(),src=[0,2,4],W=460,H=250,cw=62,ax=(W-5*cw)/2+14,bx=ax+cw,svg=tela(W,H,'The array a and the array b taken from it; tap a cell of b to write 999','30rem'),o=out(),r=btn('Start again'),TT=['a[0:5:2]','a[[0, 2, 4]]','a[a % 2 == 0]'];const az=()=>{A=[0,1,2,3,4];Bv=[0,2,4]};az();r.onclick=()=>{az();draw()};
    h.append(scelta('How do you take elements 0, 2 and 4?',[[0,'slice'],[1,'list of positions'],[2,'boolean mask']],t,v=>{t=v;az();draw()}),legend([[VW,'view: a window on the data of a','box'],[ARR,'independent copy','box'],[PTR,'written by you','box']]),svg,riga(r),o);const m=missione(h,'vista','Write into <code>b</code> with all three kinds of index. Which one also changes <code>a</code>?');
    tocca(svg,k=>{k=+k;if(t===0)A[src[k]]=999;Bv[k]=999;vis.add(t);draw(1)});
    function draw(u){const vw=t===0,val=k=>vw?A[src[k]]:Bv[k];let s=mono(W/2,20,'b = '+TT[t],{s:16,a:'middle',f:'#fff'});src.forEach((j,k)=>{const x1=bx+k*cw+cw/2,x2=ax+j*cw+cw/2;s+=vw?line(x1,166,x2,92,VW,3):line(x1,162,x2,t===2?114:96,'#555',1.4,' stroke-dasharray="4 4"')});
      s+=mono(ax-12,76,'a',{s:18,a:'end',f:'#fff'});A.forEach((v,j)=>{const w=v===999;s+=rect(ax+j*cw,50,cw,42,w?PBG:'#0d0d0d',w?PTR:'#666',w?' stroke-width="2.6"':'')+tx(ax+j*cw+cw/2,77,v,{s:18,f:w?PTR:'#fff'})+(t===2?mono(ax+j*cw+cw/2,109,j%2?'False':'True',{s:13,a:'middle',f:j%2?'#777':BLUE}):'')});
      s+=mono(bx-12,192,'b',{s:18,a:'end',f:'#fff'});[0,1,2].forEach(k=>{const w=val(k)===999;s+='<g class="tocca" data-t="'+k+'">'+rect(bx+k*cw,166,cw,42,w?PBG:vw?TBG:BBG,w?PTR:vw?VW:ARR,w?' stroke-width="2.6"':'')+tx(bx+k*cw+cw/2,193,val(k),{s:18,f:w?PTR:'#fff'})+'</g>'});svg.innerHTML=s+tx(W/2,236,'tap a cell of b to write 999 into it',{s:13.5,f:GRAY});
      const wr=Bv.includes(999);o.innerHTML=(wr?(vw?male('a changed too')+': b has no data of its own.':bene('a is untouched')+': b has its own data.'):cod('b.base is a')+' → '+(vw?'True: b is a view.':'False: b is a copy.'))+'<br>Kinds of index tried: '+vis.size+' of 3.';if(u)m(vis.size===3)}
    draw();
  })();
};

/* ================= Lesson 4 ================= */
STELLE[4]=['nove','anno','cubo','riparti','delta','strada','sfida|cp|monetine'];
VIVO[4]=function(){
  const sc=.78,GX=v=>(G4.P[v][0]-190)*sc+18,GY=v=>(G4.P[v][1]-215)*sc+30,V=Object.keys(G4.cost).map(Number),C=G4.cost,loc=v=>G4.nb[v].every(w=>C[w]>C[v]);
  const grafo=(o)=>{let s='';G4.E.forEach(([a,b])=>{s+=line(GX(a).toFixed(1),GY(a).toFixed(1),GX(b).toFixed(1),GY(b).toFixed(1),'#555',2)});if(o.sotto)s+=o.sotto;
    V.forEach(v=>{const gl=v===9,l=loc(v),[dx,dy]=G4.L[v];s+='<g'+(o.tap?' class="tocca" data-t="'+v+'"':'')+'>'+punto(GX(v),GY(v),o.qui===v?20:16,o.qui===v?ORG:o.fill?o.fill(v):'#111',' stroke="'+(gl?PINK:l?PUR:'#bbb')+'" stroke-width="'+(gl||l?3.6:1.5)+'"')+tx(GX(v).toFixed(1),(GY(v)+5).toFixed(1),v,{s:15,f:o.qui===v?'#000':'#fff',w:600})+'</g>'+lbl((GX(v)+dx*sc*1.45).toFixed(1),(GY(v)+dy*sc*1.45+5).toFixed(1),o.lab?o.lab(v):C[v].toFixed(1),YEL,{s:15,w:600})});return s+(o.sopra||'')};
  /* you are greedy */
  (function(){
    const h=prendi('c4walk');if(!h)return;let x=12,last=null,passi=0,prove=0,via=[12];const svg=tela(680,510,'Graph of 13 configurations with their costs; the orange one is where the search is now','42rem'),o=out(),b=pieno('Propose a random neighbour'),r=btn('Start again from 12');
    b.onclick=()=>{const n=G4.nb[x],y=n[Math.floor(Math.random()*n.length)],ok=C[y]<=C[x];last=[x,y,ok];prove++;if(ok){x=y;passi++;via.push(y)}draw(1)};const da=v=>{x=v;last=null;passi=prove=0;via=[v];draw()};r.onclick=()=>da(12);
    h.append(legend([[YEL,'cost','box'],[ORG,'where you are','dot'],[GRN,'accepted'],[RED,'rejected'],[PUR,'local minimum','ring'],[PINK,'global minimum','ring']]),svg,riga(b,r),o);const m=missione(h,'nove','Get greedy to the global minimum, 9. If it gets stuck, start again from any circle you tap.');tocca(svg,t=>da(+t));
    function draw(u){let s='';for(let i=1;i<via.length;i++)s+=line(GX(via[i-1]).toFixed(1),GY(via[i-1]).toFixed(1),GX(via[i]).toFixed(1),GY(via[i]).toFixed(1),GRN,5);let e='';if(last){const [a,c,ok]=last,x1=GX(a),y1=GY(a),x2=GX(c),y2=GY(c),L=Math.hypot(x2-x1,y2-y1),q=ok?GRN:RED;e='<defs>'+arrowDef('c4w1',q)+'</defs>'+line((x1+(x2-x1)/L*21).toFixed(1),(y1+(y2-y1)/L*21).toFixed(1),(x2-(x2-x1)/L*26).toFixed(1),(y2-(y2-y1)/L*26).toFixed(1),q,3.4,(ok?'':' stroke-dasharray="6 5"')+' marker-end="url(#c4w1)"')}
      svg.innerHTML=grafo({qui:x,sotto:s,sopra:e,tap:1});const fermo=loc(x);o.innerHTML=(last?'Proposal: from '+last[0]+' to '+last[1]+', cost '+C[last[0]].toFixed(1)+' → '+C[last[1]].toFixed(1)+': '+(last[2]?bene('accepted'):male('rejected'))+'.':'You are at '+x+', cost '+C[x].toFixed(1)+'.')+'<br>'+(x===9&&!passi?'You started on the global minimum: try from another circle.':x===9?bene('The global minimum')+', after '+passi+(passi===1?' accepted move.':' accepted moves.'):fermo?male('Stuck')+' at a local minimum: every neighbour costs more, so every proposal will be rejected.':'At least one neighbour is cheaper: go on.');if(u)m(x===9&&passi>0)}
    draw();
  })();
  /* 2^n on a time line */
  (function(){
    const h=prendi('c4grow');if(!h)return;let n=30,g=9;const W=640,H=150,Y0=365.25*86400,L=[[-6,'1 µs'],[-3,'1 ms'],[0,'1 s'],[Math.log10(86400),'1 day'],[Math.log10(Y0),'1 year'],[Math.log10(Y0*1e3),'1,000 years'],[Math.log10(Y0*13.8e9),'age of the universe']],X=v=>40+(clamp(v,-9,19)+9)/28*560,svg=tela(W,H,'Time needed to check all binary strings of length n, on a logarithmic line','42rem'),o=out();
    const nu=(v,u)=>v+' '+u+(v==='1'?'':'s'),T=t=>t<1e-9?fe(t*1e9,3)+' ns':t<1e-6?fe(t*1e9,1)+' ns':t<1e-3?fe(t*1e6,1)+' µs':t<1?fe(t*1e3,1)+' ms':t<60?fe(t,1)+' s':t<3600?nu(fe(t/60,1),'minute'):t<86400?nu(fe(t/3600,1),'hour'):t<Y0?nu(fe(t/86400,1),'day'):t<Y0*1e6?nu(t<Y0*100?fe(t/Y0,1):fk(t/Y0),'year'):t<Y0*1e9?fe(t/Y0/1e6,1)+' million years':fe(t/Y0/1e9,1)+' billion years';
    h.append(svg,S('length n',10,80,1,n,v=>{n=v;draw(1)}),S('strings per second',6,15,1,g,v=>{g=v;draw(1)},v=>'10'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.floor(v/10)].replace('⁰','')+'⁰¹²³⁴⁵⁶⁷⁸⁹'[v%10]),o);const m=missione(h,'anno','At a billion strings per second (10⁹), find the first n that takes more than a year.');
    function draw(u){const t=Math.pow(2,n)/Math.pow(10,g),l=Math.log10(t),y=66;let s=line(40,y,600,y,'#666',2);L.forEach(([v,a],i)=>{s+=line(X(v),y-8,X(v),y+8,'#aaa',1.5)+tx(X(v),i%2?y+30:y-16,a,{s:13.5,f:GRAY})});s+=rect(40,y-4,X(l)-40,8,t>Y0?RED:BLUE,null,' rx="4"')+punto(X(l),y,10,t>Y0?RED:BLUE,' stroke="#000" stroke-width="2"');svg.innerHTML=s+tx(W/2,132,'each step to the right multiplies the time (logarithmic scale)',{s:13.5,f:GRAY});
      o.innerHTML='2<sup>'+n+'</sup> = '+(n<54?fk(Math.pow(2,n)):'about '+fe(Math.pow(2,n)/Math.pow(10,Math.floor(n*Math.log10(2))),1)+' · 10<sup>'+Math.floor(n*Math.log10(2))+'</sup>')+' strings: '+(t>Y0?male(T(t)):num(T(t)))+'.<br>A computer 1,000 times faster only buys you 10 more bits.';if(u)m(g===9&&n===55)}
    draw();
  })();
  /* walk on the cube */
  (function(){
    const h=prendi('c4cube');if(!h)return;let x='000',via=['000'],msg='';const W=440,H=310,P={'000':[90,240],'100':[260,240],'010':[90,96],'110':[260,96],'001':[180,284],'101':[350,284],'011':[180,140],'111':[350,140]},ks=Object.keys(P),df=(a,b)=>[0,1,2].filter(i=>a[i]!==b[i]),svg=tela(W,H,'The eight binary strings of length 3; tap a neighbour to move there','28rem'),o=out(),r=btn('Back to 000');r.onclick=()=>{x='000';via=['000'];msg='';draw()};
    h.append(legend([[ORG,'where you are','box'],[PINK,'its three neighbours, with the flipped bit','box']]),svg,riga(r),o);const m=missione(h,'cubo','From 000 reach 111 in the smallest number of moves.');tocca(svg,t=>{const d=df(x,t).length;if(d===1){x=t;via.push(t);msg=''}else if(d)msg=t+' differs from '+x+' in '+d+' bits: it is not a neighbour.';draw(1)});
    function draw(u){let s='';ks.forEach(a=>ks.forEach(b=>{if(a<b&&df(a,b).length===1){const hi=a===x||b===x;s+=line(P[a][0],P[a][1],P[b][0],P[b][1],hi?PINK:'#444',hi?3.4:1.8)}}));for(let i=1;i<via.length;i++)s+=line(P[via[i-1]][0],P[via[i-1]][1],P[via[i]][0],P[via[i]][1],ORG,5);
      ks.forEach(a=>{const q=a===x,nb=df(a,x).length===1,[X,Y]=P[a];s+='<g class="tocca" data-t="'+a+'">'+rect(X-34,Y-19,68,38,q?ORG:'#111',q?ORG:nb?PINK:'#777',' rx="7"'+(nb?' stroke-width="2.4"':''))+mono(X,Y+7,a.split('').map((b,i)=>'<tspan'+(nb&&b!==x[i]?' style="fill:'+PINK+';font-weight:700"':'')+'>'+b+'</tspan>').join(''),{s:19,a:'middle',f:q?'#000':'#fff'})+'</g>'});svg.innerHTML=s;const k=via.length-1;
      o.innerHTML=(msg?male(msg):'Moves so far: '+k+'.')+'<br>'+(x==='111'?(k===3?bene('Three moves')+': the strings differ in three bits, and each move changes one.':'You made it, but not by the shortest way: the two strings differ in only 3 bits.'):'Every string has exactly 3 neighbours, out of 8 strings. With 1,000 bits it would have 1,000.');if(u)m(x==='111'&&k===3)}
    draw();
  })();
  /* restarts for real, over the exact probabilities */
  (function(){
    const h=$('#c4restart');if(!h)return;const n={4:0,6:0,9:0};let T=0,pr=0,ult=null;const box=el('div','w'),svg=tela(560,170,'Where the restarts ended','36rem'),o=out();
    const uno=()=>{const v0=1+Math.floor(Math.random()*13);let v=v0;while(!loc(v)){const w=G4.nb[v][Math.floor(Math.random()*G4.nb[v].length)];if(C[w]<=C[v])v=w}T++;if(v===9&&!pr)pr=T;n[v]++;ult=[v0,v]};const bs=[[1,'Run one restart'],[10,'Run 10']].map(([k,t],i)=>{const b=i?btn(t):pieno(t);b.onclick=()=>{for(let j=0;j<k;j++)uno();draw(1)};return b}),z=btn('Clear');z.onclick=()=>{n[4]=n[6]=n[9]=T=pr=0;ult=null;draw()};
    box.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:1rem';box.append(el('p','ptq','Now try it: each restart begins from a random configuration'),svg,riga(...bs,z),o);h.append(box);const m=missione(box,'riparti','Run at least 40 restarts and compare your share of 9s with the exact 38%.');
    function draw(u){let s='';[[9,'9, global',PINK],[6,'6, local',PUR],[4,'4, local',PUR]].forEach(([k,t,c],i)=>{const y=12+i*44,w=T?n[k]/T*330:0;s+=tx(118,y+22,t,{s:15,a:'end',f:'#fff'})+rect(130,y,330,32,'#151515',null,' rx="5"')+rect(130,y,w,32,c,null,' rx="5"')+tx(474,y+22,n[k],{s:15,a:'start',f:'#fff'})});svg.innerHTML=s+line(130+330*5/13,4,130+330*5/13,50,'#fff',2,' stroke-dasharray="4 4"')+tx(130+330*5/13,162,'the dashed line is the exact probability of ending at 9: 5/13',{s:13.5,f:GRAY});
      o.innerHTML=!T?'No restarts yet.':(ult?'Last one: from '+ult[0]+' to '+ult[1]+'. ':'')+'After '+T+(T===1?' restart':' restarts')+', '+Math.round(n[9]/T*100)+'% ended at 9.<br>'+(pr?'The first success came at restart '+pr+': '+bene('from then on you hold the best configuration')+'.':'None has found 9 yet.');if(u)m(T>=40)}
    draw();
  })();
  /* a long route, one node changed */
  (function(){
    const h=prendi('c4delta');if(!h)return;let N=20,nw=false;const W=640,H=290,P={A:[34,110],X:[200,110],Y:[300,42],W:[300,178],Z:[400,110],B:[606,110]},svg=tela(W,H,'Replacing one node of a route: four pieces change whatever the length','42rem'),o=out(),b=pieno('Apply the move');b.onclick=()=>{nw=!nw;b.textContent=nw?'Undo the move':'Apply the move';draw(1)};
    h.append(legend([[RED,'removed'],[TEAL,'added'],['#777','untouched','dash']]),svg,riga(b),S('intermediate nodes',10,2000,10,N,v=>{N=v;draw(1)},fk),o);const m=missione(h,'delta','Make the route so long that computing the cost from scratch takes more than 400 times the work of the delta-cost.');
    function draw(u){let s=line(34,110,200,110,'#777',2.4,' stroke-dasharray="2 7"')+line(400,110,606,110,'#777',2.4,' stroke-dasharray="2 7"');const L=(a,c,q,on)=>line(P[a][0],P[a][1],P[c][0],P[c][1],q,on?4.5:2.2,on?'':' stroke-dasharray="6 6" opacity=".55"');s+=L('X','Y',RED,!nw)+L('Y','Z',RED,!nw)+L('X','W',TEAL,nw)+L('W','Z',TEAL,nw);
      Object.keys(P).forEach(k=>{const on=k==='Y'?!nw:k==='W'?nw:true;s+='<g opacity="'+(on?1:.45)+'">'+punto(P[k][0],P[k][1],18,'#111',' stroke="'+(k==='Y'?RED:k==='W'?TEAL:'#bbb')+'" stroke-width="2.4"')+tx(P[k][0],P[k][1]+6,k,{s:16,f:'#fff',w:600})+'</g>'});
      const f=N+1,w=v=>Math.max(3,v/2001*430);s+=tx(150,238,'from scratch',{s:14,a:'end',f:'#fff'})+rect(162,222,w(f),24,BLUE,null,' rx="4"')+tx(170+w(f),240,fk(f),{s:14.5,a:'start',f:'#fff'})+tx(150,274,'delta-cost',{s:14,a:'end',f:'#fff'})+rect(162,258,w(4),24,GRN,null,' rx="4"')+tx(170+w(4),276,'4',{s:14.5,a:'start',f:'#fff'});svg.innerHTML=s;
      o.innerHTML='A route with '+fk(N)+' intermediate nodes has '+fk(f)+' pieces to add up; the delta-cost looks at 4.<br>'+(f/4>=10?'From scratch is about '+bene(fk(Math.round(f/4))+' times')+' more work, for every single proposal.':'With a short route the difference is small.');if(u)m(f/4>400)}
    draw();
  })();
  /* build the path yourself */
  (function(){
    const h=prendi('c4layer');if(!h)return;const N={S1:[107,407],S2:[107,541],A:[355,314],B:[355,473],C:[355,632],D:[603,314],E:[603,420],F:[603,526],G:[603,632],H:[851,314],I:[851,473],J:[851,632],F1:[1098,407],F2:[1098,541]};
    const Ed=[['S1','A',1.0],['S1','C',.5],['S2','B',.3],['S2','C',1.2],['A','E',.9],['B','D',.8],['B','G',1.1],['C','E',1.0],['C','F',.3],['D','H',1.2],['D','I',.3],['E','J',.6],['F','H',.5],['G','I',.8],['H','F1',.3],['H','F2',1.0],['I','F1',1.2],['J','F1',.5]];
    let p=[],gr=false;const W=660,H=360,X=v=>(N[v][0]-107)/991*590+35,Y=v=>(N[v][1]-314)/318*270+50,svg=tela(W,H,'Paths from left to right with the cost of each edge; tap the next node','42rem'),o=out(),u1=btn('Step back'),u2=btn('Clear'),u3=btn('Let partial buildup play'),tot=()=>p.slice(1).reduce((a,v,i)=>a+Ed.find(e=>e[0]===p[i]&&e[1]===v)[2],0),nx=()=>p.length?Ed.filter(e=>e[0]===p[p.length-1]):Ed.filter(e=>e[0].length===2&&e[0][0]==='S');
    u1.onclick=()=>{p.pop();gr=false;draw()};u2.onclick=()=>{p=[];gr=false;draw()};u3.onclick=()=>{let e=Ed.filter(z=>z[0][0]==='S').reduce((a,z)=>z[2]<a[2]?z:a);p=[e[0],e[1]];let L;while((L=Ed.filter(z=>z[0]===p[p.length-1])).length)p.push(L.reduce((a,z)=>z[2]<a[2]?z:a)[1]);gr=true;draw()};
    h.append(legend([[YEL,'edge cost','box'],[ORG,'your path'],[TEAL,'where you can go next','ring']]),svg,riga(u1,u2,u3),o);const m=missione(h,'strada','Build the cheapest path from the start to the finish.');
    tocca(svg,t=>{const ok=p.length?Ed.some(e=>e[0]===p[p.length-1]&&e[1]===t):t[0]==='S';if(!ok&&t[0]==='S'){p=[t];gr=false}else if(ok){p.push(t);gr=false}draw(1)});
    function draw(u){const on=e=>p.some((v,i)=>i&&p[i-1]===e[0]&&v===e[1]),su=new Set(p.length?nx().map(e=>e[1]):['S1','S2']);let s=tx(35,22,'start',{s:14,f:GRAY})+tx(W-35,22,'finish',{s:14,f:GRAY});Ed.forEach(e=>{const k=on(e);s+=line(X(e[0]),Y(e[0]).toFixed(1),X(e[1]),Y(e[1]).toFixed(1),k?ORG:'#555',k?5:2)});
      Ed.forEach(e=>{const x1=X(e[0]),y1=Y(e[0]),x2=X(e[1]),y2=Y(e[1]),L=Math.hypot(x2-x1,y2-y1),a=(y2-y1)/L,b=-(x2-x1)/L;s+=lbl((x1+(x2-x1)*.32+a*11).toFixed(1),(y1+(y2-y1)*.32+b*11+5).toFixed(1),e[2].toFixed(1),on(e)?ORG:YEL,{s:15,w:600})});
      Object.keys(N).forEach(v=>{const k=p.includes(v);s+='<g class="tocca" data-t="'+v+'">'+punto(X(v),Y(v),22,'transparent')+punto(X(v),Y(v),12,k?ORG:'#000',' stroke="'+(k?ORG:su.has(v)?TEAL:'#aaa')+'" stroke-width="'+(su.has(v)&&!k?4:2.2)+'"')+'</g>'});svg.innerHTML=s;u1.disabled=!p.length;const t=tot(),fin=p.length&&p[p.length-1][0]==='F'&&p[p.length-1].length===2,op=Math.abs(t-1.6)<1e-9;
      o.innerHTML=!p.length?'Tap one of the two starts.':(gr?'Partial buildup took the cheapest edge every time. ':'')+'Cost so far: '+num(t.toFixed(1))+'.'+(fin?'<br>'+(op?bene('The cheapest of all 11 paths')+'.':'There is a cheaper path.'):'<br>Choose the next node.');if(u)m(fin&&op)}
    draw();
  })();
};

/* ================= Lesson 5 ================= */
STELLE[5]=['giro','vicino','ritorno','incroci','distanza','dieci','sfida|cp|quattro'];
VIVO[5]=function(){
  /* draw your own tour */
  (function(){
    const h=prendi('c5tour');if(!h)return;const P=tspMake(9,5371),B=(()=>{let b=1e9,br=null;const rec=(r,c,L)=>{if(c>=b)return;if(!L.length){const t=c+P.d[r[r.length-1]][0];if(t<b){b=t;br=r.slice()}return}L.forEach(v=>{r.push(v);rec(r,c+P.d[r[r.length-2]][v],L.filter(z=>z!==v));r.pop()})};rec([0],0,[1,2,3,4,5,6,7,8]);return {c:b,r:br}})();
    const lato=(a,b,c)=>(P.x[b]-P.x[a])*(P.y[c]-P.y[a])-(P.y[b]-P.y[a])*(P.x[c]-P.x[a]),incr=R=>{for(let i=0;i<9;i++)for(let j=i+2;j<9;j++){if(i===0&&j===8)continue;const a=R[i],b=R[(i+1)%9],c=R[j],d=R[(j+1)%9];if(lato(a,b,c)*lato(a,b,d)<0&&lato(c,d,a)*lato(c,d,b)<0)return true}return false};
    let r=[],sh=false;const W=420,H=380,Q=340,X=v=>40+P.x[v]*Q,Y=v=>20+Q-P.y[v]*Q,svg=tela(W,H,'Nine cities: tap them in the order you want to visit them','28rem'),o=out(),b1=btn('Undo'),b2=btn('Clear'),b3=btn('Show the shortest');b1.onclick=()=>{r.pop();sh=false;draw()};b2.onclick=()=>{r=[];sh=false;draw()};b3.onclick=()=>{sh=!sh;draw()};
    h.append(legend([[PINK,'your route'],[BLUE,'the shortest route','dash']]),svg,riga(b1,b2,b3),o);const m=missione(h,'giro','Draw a route at most 5% longer than the shortest one.');tocca(svg,t=>{t=+t;if(!r.includes(t)){r.push(t);sh=false;draw(1)}});
    function draw(u){const fin=r.length===9,Lr=fin?tspCost(P,r):r.slice(1).reduce((a,v,i)=>a+P.d[r[i]][v],0);let s=rect(24,4,W-48,H-8,'none','#2c2c2c',' rx="8"');if(sh)s+='<path d="'+B.r.concat([B.r[0]]).map((v,i)=>(i?'L':'M')+X(v).toFixed(1)+' '+Y(v).toFixed(1)).join('')+'" fill="none" stroke="'+BLUE+'" stroke-width="7" stroke-dasharray="3 9" stroke-linecap="round"/>';
      if(r.length)s+='<path d="'+(fin?r.concat([r[0]]):r).map((v,i)=>(i?'L':'M')+X(v).toFixed(1)+' '+Y(v).toFixed(1)).join('')+'" fill="none" stroke="'+PINK+'" stroke-width="3.2" stroke-linejoin="round"/>';for(let i=0;i<9;i++){const k=r.indexOf(i);s+='<g class="tocca" data-t="'+i+'">'+punto(X(i),Y(i),24,'transparent')+punto(X(i),Y(i),14,k>=0?PINK:'#111',' stroke="#fff" stroke-width="2"')+(k>=0?tx(X(i),Y(i)+5,k+1,{s:14,f:'#000',w:700}):'')+'</g>'}svg.innerHTML=s;b1.disabled=!r.length;b3.disabled=!fin;b3.textContent=sh?'Hide the shortest':'Show the shortest';
      const g=(Lr/B.c-1)*100;o.innerHTML=!r.length?'Tap the cities one after another. The last one connects back to the first by itself.':!fin?'Length so far '+num(Lr.toFixed(2))+', '+(9-r.length)+(9-r.length===1?' city':' cities')+' to go.':'Your route: '+num(Lr.toFixed(3))+'. The shortest of all 20,160: '+num(B.c.toFixed(3))+'.<br>'+(g<1e-6?bene('That is the shortest one')+'.':g<=5?bene('Only '+g.toFixed(1)+'% longer')+'.':male(g.toFixed(1)+'% longer')+'. '+(incr(r)?'There is a crossing: removing it always makes the route shorter.':'No crossings here, but another order is shorter.'));if(u)m(fin&&g<=5)}
    draw();
  })();
  /* nearest neighbour from any city */
  (function(){
    const h=prendi('c5nn');if(!h)return;const P=tspMake(40,4242),run=tspGreedy(P,8000,lcg(777)),LL=Array.from({length:40},(_,i)=>tspCost(P,tspNN(P,i)));let q=0;const vis=new Set([0]),duo=el('div','duo'),d1=el('div'),d2=el('div'),s1=tela(328,328,'Nearest neighbour route from the ringed city; tap another city to start from there','21rem'),s2=tela(328,328,'Route of random-search greedy','21rem'),o=out();
    d1.append(el('h4','','Nearest neighbour: tap a start'),s1);d2.append(el('h4','','Random-search greedy'),s2,el('div','cellnote','Length <b>'+run.c.toFixed(2)+'</b>.'));const n1=el('div','cellnote');d1.append(n1);duo.append(d1,d2);h.append(legend([[ORG,'nearest neighbour'],[PINK,'random-search greedy']]),duo,o);const m=missione(h,'vicino','Find a starting city from which nearest neighbour stays below 6.');s2.innerHTML=tspMap(P,run.route,{r:3.6});tocca(s1,t=>{q=+t;vis.add(q);draw(1)});
    function draw(u){let s=tspMap(P,tspNN(P,q),{c:ORG,ring:q,r:4});for(let i=0;i<40;i++)s+='<g class="tocca" data-t="'+i+'">'+punto(14+P.x[i]*300,314-P.y[i]*300,13,'transparent')+'</g>';s1.innerHTML=s;const c=LL[q];n1.innerHTML='From city '+q+': length <b>'+c.toFixed(2)+'</b>.';
      const b=Math.min(...[...vis].map(i=>LL[i]));o.innerHTML='Starts tried: '+vis.size+' of 40, best '+num(b.toFixed(2))+'.<br>'+(vis.size<4?'The rule is the same, the route depends on where you start.':'From the best start of all 40 it reaches '+Math.min(...LL).toFixed(2)+', from the worst '+Math.max(...LL).toFixed(2)+'.');if(u)m(c<6)}
    draw();
  })();
  /* the permutation: swap two entries and watch the edges */
  (function(){
    const h=prendi('c5perm');if(!h)return;let r=[3,0,4,1,5,2],sel=null,e=5;const base=[3,0,4,1,5,2],W=560,H=410,ax=140,cw=56,pt=[];base.forEach((v,k)=>{const a=(210-60*k)*Math.PI/180;pt[v]=[W/2+Math.cos(a)*138,266-Math.sin(a)*122]});const svg=tela(W,H,'A route as an array of six cities and as a loop on the map; tap two entries to swap them','36rem'),o=out(),z=btn('Start again');z.onclick=()=>{r=base.slice();sel=null;e=5;draw()};
    h.append(legend([[PINK,'edges of the route'],[ORG,'the comeback edge','dash'],[TEAL,'entry selected for the swap','box']]),svg,riga(z),o);const m=missione(h,'ritorno','Swap two entries of <code>route</code> so that the comeback edge joins cities 2 and 4.');tocca(svg,t=>{t=+t;if(sel===null)sel=t;else{if(sel!==t){[r[sel],r[t]]=[r[t],r[sel]]}sel=null}draw(1)});
    function draw(u){let s=arrowM('c5v1',PINK)+arrowM('c5v2',ORG)+tx(ax-14,24,'position',{s:13.5,f:GRAY,a:'end'})+mono(ax-14,62,'route',{s:15,a:'end',f:'#fff'});r.forEach((v,i)=>{s+=tx(ax+i*cw+cw/2,24,i,{s:13.5,f:i===5||i===0?ORG:GRAY})+'<g class="tocca" data-t="'+i+'">'+rect(ax+i*cw+2,34,cw-4,42,sel===i?'rgba(92,208,179,.4)':'rgba(220,117,205,.16)',sel===i?TEAL:'#777',(sel===i?' stroke-width="3"':'')+' rx="5"')+tx(ax+i*cw+cw/2,62,v,{s:19,f:'#fff',w:600})+'</g>'});
      for(let k=0;k<6;k++){const [x1,y1]=pt[r[k]],[x2,y2]=pt[r[(k+1)%6]],L=Math.hypot(x2-x1,y2-y1),c=k===5?ORG:PINK,mx=x1+(x2-x1)*.3,my=y1+(y2-y1)*.3;s+=line(x1.toFixed(1),y1.toFixed(1),(x2-(x2-x1)/L*20).toFixed(1),(y2-(y2-y1)/L*20).toFixed(1),c,k===5?3.6:2.4,(k===5?' stroke-dasharray="8 5"':'')+' marker-end="url(#c5v'+(k===5?2:1)+')"')+lbl(mx.toFixed(1),(my+5).toFixed(1),k,k===5?ORG:'#ddd',{s:14,w:600})}
      pt.forEach((p,v)=>{s+=punto(p[0],p[1],15,'#111',' stroke="#fff" stroke-width="2"')+tx(p[0].toFixed(1),(p[1]+5).toFixed(1),v,{s:15,f:'#fff',w:600})});svg.innerHTML=s;const a=r[5],b=r[0];
      o.innerHTML='Edge 5 joins '+cod('route[5]')+' = '+a+' and '+cod('route[(5+1) % 6]')+' = '+cod('route[0]')+' = '+b+'.<br>'+(sel===null?'Tap two entries to swap them.':'City '+r[sel]+' selected: tap the entry to swap it with.');if(u)m(Math.min(a,b)===2&&Math.max(a,b)===4)}
    draw();
  })();
  /* swap-paths by hand */
  (function(){
    const h=prendi('c5swap');if(!h)return;const n=10,P={n,x:[],y:[],d:[]};for(let k=0;k<n;k++){const a=Math.PI/2-2*Math.PI*k/n,q=k%2?.42:.38;P.x.push(.5+q*Math.cos(a));P.y.push(.5+q*Math.sin(a))}for(let i=0;i<n;i++)P.d.push(P.x.map((x,j)=>Math.hypot(x-P.x[i],P.y[j]-P.y[i])));
    const E1=[0,1,5,4,3,2,6,7,8,9],E2=[0,5,2,7,4,9,1,6,3,8],opt=tspCost(P,[0,1,2,3,4,5,6,7,8,9]);let r=E1.slice(),sel=[1,5],mosse=0,duro=false,msg='';const W=440,H=478,Q=360,X=v=>40+P.x[v]*Q,Y=v=>30+(1-P.y[v])*Q,svg=tela(W,H,'A route through ten cities; tap two edges to swap them','29rem'),o=out(),go=pieno('Make the move'),a1=btn('One crossing'),a2=btn('Tangled route');
    const val=()=>{if(sel.length<2)return false;const [a,b]=sel;return a!==b&&a+1!==b&&(b+1)%n!==a},del=()=>{const [a,b]=sel,A=r[a],B=r[(a+1)%n],C=r[b],D=r[(b+1)%n];return P.d[A][C]+P.d[B][D]-P.d[A][B]-P.d[C][D]};
    go.onclick=()=>{const d=del(),[a,b]=sel;if(d<=1e-12){let i=a+1,j=b;while(i<j){[r[i],r[j]]=[r[j],r[i]];i++;j--}mosse++;msg=bene('Accepted')+': the block from position '+(a+1)+' to '+b+' was reversed.'}else msg=male('Rejected')+': Δc = +'+d.toFixed(2)+', the route would get longer.';sel=[];draw(1)};const car=(L,d)=>()=>{r=L.slice();sel=d?[]:[1,5];mosse=0;duro=d;msg='';draw()};a1.onclick=car(E1,false);a2.onclick=car(E2,true);
    h.append(group('Load a route',[a1,a2]),legend([[RED,'the two old edges'],[TEAL,'the two new edges','dash'],[ORG,'block to reverse','box']]),svg,riga(go),o);const m=missione(h,'incroci','Load the tangled route and make moves until no crossing is left.');tocca(svg,t=>{t=+t;msg='';if(sel.length===2)sel=[];if(sel.includes(t))sel=[];else sel=[...sel,t].sort((a,b)=>a-b);draw()});
    function draw(u){press(a1,!duro);press(a2,duro);const v=val(),d=v?del():0;let s='',bl=v?[sel[0]+1,sel[1]]:null;for(let e=0;e<n;e++){const a=r[e],b=r[(e+1)%n],on=sel.includes(e);s+='<g class="tocca" data-t="'+e+'">'+line(X(a).toFixed(1),Y(a).toFixed(1),X(b).toFixed(1),Y(b).toFixed(1),'transparent',20)+line(X(a).toFixed(1),Y(a).toFixed(1),X(b).toFixed(1),Y(b).toFixed(1),on?RED:'#aaa',on?5:2.6)+'</g>'}
      if(v){const A=r[sel[0]],B=r[(sel[0]+1)%n],C=r[sel[1]],D=r[(sel[1]+1)%n];s+=line(X(A),Y(A),X(C),Y(C),TEAL,3.4,' stroke-dasharray="7 6" pointer-events="none"')+line(X(B),Y(B),X(D),Y(D),TEAL,3.4,' stroke-dasharray="7 6" pointer-events="none"')}
      for(let i=0;i<n;i++)s+=punto(X(i),Y(i),13,'#111',' stroke="#fff" stroke-width="1.8" pointer-events="none"')+tx(X(i).toFixed(1),(Y(i)+5).toFixed(1),i,{s:14,f:'#fff',x:' pointer-events="none"'});const cw=38,x0=(W-n*cw)/2;r.forEach((c,i)=>{const k=bl&&i>=bl[0]&&i<=bl[1];s+=tx(x0+i*cw+cw/2,430,i,{s:13,f:GRAY})+rect(x0+i*cw,436,cw,34,k?'rgba(255,134,47,.3)':'#0d0d0d',k?ORG:'#555')+tx(x0+i*cw+cw/2,459,c,{s:16,f:k?ORG:'#fff'})});svg.innerHTML=s;go.disabled=!v;const c=tspCost(P,r),ok=Math.abs(c-opt)<1e-9;
      o.innerHTML=(msg?msg:v?'(e1, e2) = ('+sel.join(', ')+'): Δc = '+(Math.abs(d)<.005?bene('0.00'):d<0?bene(neg(d.toFixed(2))):male('+'+d.toFixed(2)))+'.':sel.length===2?male('Not a real move')+': the two edges touch, so the loop would stay the same.':sel.length?'Edge '+sel[0]+' chosen: tap a second one.':'Tap two edges of the route.')+'<br>Length '+num(c.toFixed(2))+', moves made: '+mosse+'.'+(ok?' '+bene('No crossing left')+'.':'');if(u)m(duro&&ok&&mosse>0)}
    draw();
  })();
  /* the matrix and the map */
  (function(){
    const h=prendi('c5dist');if(!h)return;const P=tspMake(8,909);let q=[2,5];const duo=el('div','duo'),d1=el('div'),d2=el('div'),s1=tela(330,330,'Eight cities with the selected pair joined','21rem'),s2=tela(346,346,'Distance matrix; tap a cell to see its two cities','22rem'),o=out();d1.append(el('h4','','The map'),s1);d2.append(el('h4','','<code>dist[i, j]</code>: tap a cell'),s2);duo.append(d1,d2);h.append(duo,o);const m=missione(h,'distanza','Read the matrix and find the two closest cities.');
    const mx=Math.max(...P.d.map(r=>Math.max(...r)));let mn=9;P.d.forEach((r,i)=>r.forEach((v,j)=>{if(i!==j)mn=Math.min(mn,v)}));tocca(s2,t=>{q=t.split('-').map(Number);draw(1)});
    function draw(u){const [a,b]=q,X=v=>28+P.x[v]*270,Y=v=>298-P.y[v]*270;let s=rect(14,14,300,300,'none','#333');if(a!==b)s+=line(X(a),Y(a),X(b),Y(b),PINK,4);for(let i=0;i<8;i++){const k=i===a||i===b;s+=punto(X(i),Y(i),13,k?PINK:'#111',' stroke="#fff" stroke-width="1.8"')+tx(X(i).toFixed(1),(Y(i)+5).toFixed(1),i,{s:14,f:k?'#000':'#fff',w:600})}if(a!==b){const mx=(X(a)+X(b))/2,my=(Y(a)+Y(b))/2,L=Math.hypot(X(b)-X(a),Y(b)-Y(a)),nx=-(Y(b)-Y(a))/L,ny=(X(b)-X(a))/L,lib=[24,-24,38,-38].map(q=>{const x=clamp(mx+nx*q,34,296),y=clamp(my+ny*q,26,304);let z=99;for(let i=0;i<8;i++)z=Math.min(z,Math.hypot(X(i)-x,Y(i)-y));return [z-Math.abs(q)*.2,x,y]}).sort((p,q)=>q[0]-p[0])[0];s+=lbl(lib[1].toFixed(1),(lib[2]+5).toFixed(1),P.d[a][b].toFixed(2),PINK,{s:16,w:600})}s1.innerHTML=s;
      const cw=38,gx=32,gy=28;let t='';for(let i=0;i<8;i++){t+=tx(gx-8,gy+i*cw+cw/2+5,i,{s:13,f:i===a?PINK:GRAY,a:'end'})+tx(gx+i*cw+cw/2,gy-8,i,{s:13,f:i===b?PINK:GRAY});for(let j=0;j<8;j++){const v=P.d[i][j],k=v/mx;t+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(gx+j*cw,gy+i*cw,cw,cw,'rgba(88,196,221,'+(.08+.8*k).toFixed(2)+')','#222')+tx(gx+j*cw+cw/2,gy+i*cw+cw/2+5,v.toFixed(2).replace(/^0/,''),{s:13,f:k>.72?'#000':'#fff'})+'</g>'}}
      t+=rect(gx+b*cw,gy+a*cw,cw,cw,'none',PINK,' stroke-width="3.4" pointer-events="none"')+(a!==b?rect(gx+a*cw,gy+b*cw,cw,cw,'none',PINK,' stroke-width="2" stroke-dasharray="4 3" pointer-events="none"'):'');s2.innerHTML=t;o.innerHTML=a===b?'A city is at distance 0 from itself: that is the diagonal.':cod('dist['+a+', '+b+']')+' = '+num(P.d[a][b].toFixed(3))+', and '+cod('dist['+b+', '+a+']')+' (dashed) holds the same number.<br>'+(Math.abs(P.d[a][b]-mn)<1e-12?bene('The closest pair')+'.':'Darker cells are closer pairs.');if(u)m(a!==b&&Math.abs(P.d[a][b]-mn)<1e-12)}
    draw();
  })();
  /* restarts, one at a time */
  (function(){
    const h=prendi('c5restart');if(!h)return;const P=tspMake(100,456329);let r=lcg(1282323),R=[],best=null,ult=null;const duo=el('div','duo'),d1=el('div'),d2=el('div'),s1=tela(328,328,'Best route found so far','21rem'),s2=tela(330,328,'Final cost of each restart, in the order they were run','21rem'),n1=el('div','cellnote'),o=out();d1.append(el('h4','','Best route so far'),s1,n1);d2.append(el('h4','','Final cost of each restart'),s2);duo.append(d1,d2);
    const fa=k=>{for(let i=0;i<k&&R.length<40;i++){const z=tspGreedy(P,50000,r);R.push(z.c);ult=z.c;if(!best||z.c<best.c)best={c:z.c,route:z.route.slice(),i:R.length}}},b1=pieno('Run one restart'),b2=btn('Run 5'),b3=btn('Clear');b1.onclick=()=>{fa(1);draw(1)};b2.onclick=()=>{fa(5);draw(1)};b3.onclick=()=>{r=lcg(1282323+R.length*7919);R=[];best=ult=null;fa(1);draw()};
    h.append(legend([[PINK,'best so far','dot'],[BLUE,'other restarts','dot'],[ORG,'best cost so far']]),duo,riga(b1,b2,b3),o);const m=missione(h,'dieci','Run at least 10 restarts. How much shorter does the best route get?');
    function draw(u){s1.innerHTML=tspMap(P,best.route,{r:3});n1.innerHTML='Length <b>'+best.c.toFixed(2)+'</b>, found at restart '+best.i+'.';const lo=7.6,hi=10.2,X=k=>50+k*6.7,Y=v=>280-(clamp(v,lo,hi)-lo)/(hi-lo)*262;let s='';for(let v=8;v<=10;v+=.5)s+=line(42,Y(v),322,Y(v),'#1e1e1e',1)+tx(36,Y(v)+5,v.toFixed(1),{s:13,f:GRAY,a:'end'});let b=1e9,p='';R.forEach((c,k)=>{b=Math.min(b,c);p+=(k?'H'+X(k)+'V':'M'+X(k)+' ')+Y(b).toFixed(1)});s+='<path d="'+p+'" fill="none" stroke="'+ORG+'" stroke-width="2"/>';R.forEach((c,k)=>{s+=punto(X(k),Y(c),k===best.i-1?6:4,k===best.i-1?PINK:BLUE)});s2.innerHTML=s+line(42,280,322,280,'#888',1.3)+tx(182,304,'restarts, in order',{s:13.5,f:GRAY});
      b1.disabled=b2.disabled=R.length>=40;o.innerHTML='Restart '+R.length+' ended at '+num(ult.toFixed(2))+'; the first one ended at '+num(R[0].toFixed(2))+'.<br>'+(R.length<2?'One run stops at one local minimum. Try more.':best.i===1?'The first one is still the best.':'The best is '+bene(((1-best.c/R[0])*100).toFixed(1)+'% shorter')+' than the first.')+(R.length>=40?' That is enough for this figure.':'');if(u)m(R.length>=10)}
    fa(1);draw();
  })();
};

/* ================= Lesson 6 ================= */
STELLE[6]=['interfaccia','alias','copia','anello','storto','latino','sfida|cp|bachi'];
VIVO[6]=function(){
  /* who does what */
  (function(){
    const h=prendi('c6chi');if(!h)return;const J=[['draw a random permutation of the cities',0,'This is init_config, in the table below: only the problem knows what a configuration looks like.'],['compare <code>delta_c</code> with 0',1,'The acceptance rule is the same for every problem.'],['compare the lengths of the edges removed and added',0,'This is compute_delta_cost: it needs to know what an edge is.'],['repeat everything 5 times with new starts',1,'The restarts loop never looks inside the problem.'],['reverse the block between two edges',0,'This is the method accept_move, in the table below: it changes the configuration.'],['remember the lowest cost seen so far',1,'It compares numbers, whatever they measure.'],['choose two edges that are not adjacent',0,'This is propose_move: a move only makes sense for its problem.'],['stop after <code>num_iters</code> iterations',1,'A counter in the main loop.']];
    let i=0,g=0,fin=false,fb='';const q=el('p','ptq'),o=out(),pal=el('div','ctl'),b=['the problem (class TSP)','the optimizer (greedy)'].map((t,k)=>{const z=btn(t);z.onclick=()=>{const ok=J[i][1]===k;if(ok)g++;fb='Job '+(i+1)+', '+J[i][0]+': '+(ok?bene('right'):male('no'))+'.<br>'+J[i][2];i++;if(i===J.length)fin=true;draw(1)};return z}),z=btn('Play again');z.onclick=()=>{i=g=0;fin=false;fb='';draw()};pal.setAttribute('aria-hidden','true');h.append(el('div','pick','Who has to know how to do this?'),q,riga(...b),riga(z),pal,o);const m=missione(h,'interfaccia','Assign all eight jobs without a mistake.');
    function draw(u){q.innerHTML=fin?'Round over: '+g+' of 8.':(i+1)+' of 8: '+J[i][0];b.forEach(x=>{x.hidden=fin});z.parentNode.hidden=!fin;pal.innerHTML=J.map((_,k)=>'<i style="width:.8rem;height:.8rem;border-radius:50%;background:'+(k<i?BLUE:'#333')+'"></i>').join('');o.innerHTML=fb||'Ask yourself: would this line change if you were searching strings of bits instead of routes?';if(u)m(fin&&g===8)}
    draw();
  })();
  /* names and arrays */
  (function(){
    const h=prendi('c6alias');if(!h)return;let AR,sr,rt,ult;const az=()=>{AR=[[3,0,2,1]];sr=0;rt=null;ult='self.route = np.array([3, 0, 2, 1])'};az();const W=560,H=230,svg=tela(W,H,'Two names and the arrays they refer to','36rem'),o=out();
    const CM=[['route = self.route',()=>{rt=sr}],['route[:] = 7',()=>{AR[rt]=[7,7,7,7]}],['route[0] = 5',()=>{AR[rt][0]=5}],['route = np.full(4, 9)',()=>{AR.push([9,9,9,9]);rt=AR.length-1}]].map(([t,f],k)=>{const b=btn('<code>'+t+'</code>',true);b.onclick=()=>{f();ult=t;AR=AR.map((a,i)=>i===sr||i===rt?a:null);draw(1)};b._k=k;return b}),z=btn('Start again');z.onclick=()=>{az();draw()};
    h.append(group('Run a statement',CM),legend([[PINK,'a name refers to an array'],[BLUE,'array data','box']]),svg,riga(z),o);const m=missione(h,'alias','First make <code>route</code> a second name for <code>self.route</code>. Then make the two show different numbers.');let lega=false;
    function draw(u){CM.forEach(b=>{b.disabled=b._k>0&&b._k<3&&rt===null});let s=arrowM('c6v1',PINK);const nome=(y,t,on)=>rect(16,y,132,40,'#141414',on?PINK:'#444',' rx="6"')+mono(82,y+26,t,{s:15.5,a:'middle',f:on?'#fff':'#666'}),yA=i=>i===sr?28:138,arr=(y,A)=>A.map((v,i)=>rect(310+i*52,y,52,46,BBG,'#777')+tx(336+i*52,y+30,v,{s:19,f:'#fff'})).join(''),fr=(y1,y2)=>'<path d="M150 '+y1+'C220 '+y1+' 240 '+y2+' 302 '+y2+'" fill="none" stroke="'+PINK+'" stroke-width="2.6" marker-end="url(#c6v1)"/>';
      s+=nome(31,'self.route',true)+nome(141,'route',rt!==null)+arr(28,AR[sr])+fr(51,51);if(rt!==null){if(rt===sr)s+=fr(161,64);else s+=arr(138,AR[rt])+fr(161,161)}else s+=tx(170,167,'does not exist yet',{s:14,f:GRAY,a:'start'});svg.innerHTML=s+mono(W/2,218,'last: '+ult,{s:14,a:'middle',f:'#aaa'});
      const st=rt===sr,dv=rt!==null&&AR[rt].join()!==AR[sr].join();if(u&&st)lega=true;o.innerHTML=rt===null?'Only one name so far.':st?'Two names, '+bene('one array')+': what you write through one is seen by the other.':'Two names, '+bene('two arrays')+': '+cod('route = …')+' makes the name '+cod('route')+' refer to another array and leaves '+cod('self.route')+' alone.';if(u)m(lega&&dv)}
    draw();
  })();
  /* save the best, then restart */
  (function(){
    const h=prendi('c6copy');if(!h)return;let k=0,sal=false,cur,sv,rot;const N0=[1,3,5,0,2,4],W=600,H=270,svg=tela(W,H,'The object probl, the saved object and their routes','38rem'),o=out(),b1=pieno('Save the best'),b2=btn('Next restart'),az=()=>{sal=rot=false;cur=N0.slice();sv=null};az();b1.onclick=()=>{sal=true;rot=false;sv=cur.slice();draw()};b2.onclick=()=>{let z;do{z=tspPerm(6,Math.random)}while(z.join()===cur.join());cur=z;rot=true;draw(1)};
    h.append(scelta('How do you save?',[[0,'<code>best = probl</code>'],[1,'<code>copy.copy(probl)</code>'],[2,'<code>copy.deepcopy(probl)</code>']],k,v=>{k=v;az();draw()}),legend([[PINK,'refers to'],[GRN,'saved route intact','box'],[RED,'saved route lost','box']]),svg,riga(b1,b2),o);const m=missione(h,'copia','Save the best route so that it survives the next restart.');
    function draw(u){b1.disabled=sal;b2.disabled=!sal;let s=arrowM('c6w1',PINK);const nome=(y,t)=>rect(8,y,112,38,'#141414','#999',' rx="6"')+mono(64,y+25,t,{s:15,a:'middle',f:'#fff'}),ob=(y,t)=>rect(184,y,118,52,'#141414','#999',' rx="6"')+tx(243,y+21,t,{s:14,f:'#fff'})+mono(196,y+42,'.route',{s:14,f:'#bbb'})+punto(286,y+37,5,PINK),ar=(y,A,c,bg)=>A.map((v,i)=>rect(366+i*37,y,37,40,bg,c)+tx(384.5+i*37,y+26,v,{s:17,f:'#fff'})).join(''),fr=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'C'+(x1+36)+' '+y1+' '+(x2-40)+' '+y2+' '+(x2-6)+' '+y2+'" fill="none" stroke="'+PINK+'" stroke-width="2.4" marker-end="url(#c6w1)"/>';
      const con=sal&&k<2,perso=con&&rot;s+=nome(34,'probl')+ob(26,'TSP object')+fr(122,53,184,50)+ar(42,cur,perso?RED:con?GRN:'#777',perso?RBG:con?GBG:BBG)+fr(292,63,366,62)+tx(477,28,'current route',{s:13.5,f:GRAY});
      if(sal){s+=nome(182,'best');if(k===0)s+=fr(122,201,184,70);else{s+=ob(174,k===1?'shallow copy':'deep copy')+fr(122,201,184,198);if(k===1)s+=fr(292,211,366,74);else s+=ar(190,sv,GRN,GBG)+fr(292,211,366,210)+tx(477,176,'its own route',{s:13.5,f:GRAY})}}
      svg.innerHTML=s;o.innerHTML=!sal?'The current route is the best so far. Save it before the next restart writes over it.':!rot?'Saved. Now the next restart calls '+cod('init_config()')+', which writes a new random route in place.':k===2?bene('Safe')+': the restart wrote into its own array, the deep copy kept ['+sv.join(', ')+'].':male('Lost')+': '+(k===0?'there is only one object, and best is another name for it.':'there are two objects, but both point to the same route array.');if(u)m(k===2&&rot)}
    draw();
  })();
  /* e2 without rejections */
  (function(){
    const h=prendi('c6ring');if(!h)return;let e=8,r=0;const n=10,W=440,H=440,cx=220,cy=200,R=150,A=k=>(-90+k*36)*Math.PI/180,PX=(k,q)=>[cx+q*Math.cos(A(k)),cy+q*Math.sin(A(k))],svg=tela(W,H,'Ring of ten edges with e1, its invalid partners and the chosen e2','28rem'),o=out();
    h.append(legend([[ORG,'e1','dot'],[RED,'invalid partner','ring'],[TEAL,'e2','dot']]),svg,S('e1',0,9,1,e,v=>{e=v;draw(1)}),S('r = randint(n-3)',0,6,1,r,v=>{r=v;draw(1)}),o);const m=missione(h,'anello','With e1 = 3, find the value of r that gives e2 = 1.');
    function draw(u){const e2=(e+2+r)%n;let s=arrowM('c6u',TEAL);s+=punto(cx,cy,R,'none',' stroke="#333" stroke-width="2"');const a0=A(e)+.14,a1=A(e+2+r)-.16,q=R-40,la=a1-a0>Math.PI?1:0;s+='<path d="M'+(cx+q*Math.cos(a0)).toFixed(1)+' '+(cy+q*Math.sin(a0)).toFixed(1)+'A'+q+' '+q+' 0 '+la+' 1 '+(cx+q*Math.cos(a1)).toFixed(1)+' '+(cy+q*Math.sin(a1)).toFixed(1)+'" fill="none" stroke="'+TEAL+'" stroke-width="3" marker-end="url(#c6u)"/>';
      for(let k=0;k<n;k++){const [x,y]=PX(k,R),bad=k===(e+1)%n||k===(e+n-1)%n,c=k===e?ORG:k===e2?TEAL:bad?RED:'#888';s+=punto(x,y,20,k===e?ORG:k===e2?TEAL:'#111',' stroke="'+c+'" stroke-width="'+(bad?3.4:2)+'"')+tx(x.toFixed(1),(y+6).toFixed(1),k,{s:17,f:k===e||k===e2?'#000':'#fff',w:600})}
      svg.innerHTML=s+tx(cx,cy-4,'2 + r = '+(2+r),{s:17,f:TEAL,w:600})+tx(cx,cy+20,'steps from e1',{s:14,f:GRAY})+mono(cx,cy+R+62,'('+e+' + 2 + '+r+') % 10 = '+e2,{s:17,a:'middle',f:'#fff'});
      o.innerHTML='The seven values of r reach the seven valid edges, one each. '+(e+2+r>=n?'Here '+(e+2+r)+' goes past 9, so the modulus wraps it to '+e2+'.':'No wrap this time.');if(u)m(e===3&&e2===1)}
    draw();
  })();
  /* draw pairs and count them */
  (function(){
    const h=prendi('c6wrong');if(!h)return;let k=1,T=0,N;const n=10,cw=42,gx=40,gy=34,W=gx+n*cw+14,H=gy+n*cw+40,svg=tela(W,H,'How often each pair of indices has been drawn','29rem'),o=out(),az=()=>{T=0;N=Array.from({length:n},()=>Array(n).fill(0))},ri=(a,b)=>a+Math.floor(Math.random()*(b-a));az();
    const una=()=>{let a,b;if(k===0){do{a=ri(0,n);b=ri(0,n)}while(a===b);if(a>b)[a,b]=[b,a]}else{a=ri(0,n-1);b=ri(a+1,n)}N[a][b]++;T++},bs=[[100,'Draw 100 pairs'],[1000,'Draw 1,000']].map(([d,t],i)=>{const b=i?btn(t):pieno(t);b.onclick=()=>{for(let j=0;j<d;j++)una();draw(1)};return b}),z=btn('Clear');z.onclick=()=>{az();draw()};
    h.append(scelta('Method',[[0,'draw, reject, sort'],[1,'the shortcut: <code>randint(n-1)</code>, then <code>randint(e1+1, n)</code>']],k,v=>{k=v;az();draw()}),svg,riga(...bs,z),o);const m=missione(h,'storto','Draw at least 2,000 pairs with the shortcut. Which pair comes out most often?');
    function draw(u){let s='',mx=0,q=null;N.forEach((r,i)=>r.forEach((c,j)=>{if(c>mx){mx=c;q=[i,j]}}));const sc=Math.max(mx/Math.max(1,T),.03);for(let i=0;i<n;i++){s+=tx(gx-9,gy+i*cw+cw/2+5,i,{s:13.5,f:GRAY,a:'end'})+tx(gx+i*cw+cw/2,gy-10,i,{s:13.5,f:GRAY});for(let j=0;j<n;j++){const p=T?N[i][j]/T:0;s+=rect(gx+j*cw,gy+i*cw,cw,cw,i<j?'rgba(220,117,205,'+(.05+.9*Math.min(1,p/sc)).toFixed(3)+')':'#080808','#222')+(i<j&&T?tx(gx+j*cw+cw/2,gy+i*cw+cw/2+5,(p*100).toFixed(1),{s:13,f:p/sc>.8?'#000':'#fff'}):'')}}
      svg.innerHTML=s+tx(gx+n*cw/2,gy+n*cw+26,'row e1, column e2: % of the pairs drawn',{s:13.5,f:GRAY});const at=(i)=>k===0?1/45:1/9/(9-i);o.innerHTML=!T?'With a fair method each of the 45 pairs should come out 2.2% of the time.':fk(T)+' pairs. Most frequent: ('+q.join(', ')+'), '+(mx/T*100).toFixed(1)+'% of the time; its exact probability is '+(at(q[0])*100).toFixed(1)+'%.<br>'+(k===0?'With enough pairs all the cells tend to 2.2%: what is left is chance.':T<1000?'Draw more pairs to see the pattern.':'The bottom rows are '+male('far too frequent')+': few values are left for e2 when e1 is large.');if(u)m(k===1&&T>=2000)}
    draw();
  })();
  /* a Latin square to fix */
  (function(){
    const h=$('#c6latin');if(!h)return;const duo=h.querySelector('.duo');if(!duo)return;duo.firstElementChild.remove();const lg=h.querySelector('.legend');if(lg)lg.replaceWith(legend([[GRN,'row and column both valid','box'],[RED,'in a row or column that violates the rule','box']]));duo.style.cssText='display:flex;justify-content:center';const T=[[0,1,2],[1,2,2],[1,0,2]],W=430,H=290,cw=62,gx=120,gy=16,svg=tela(W,H,'A 3 by 3 table; tap a cell to change its number','28rem'),o=out(),d=el('div'),z=btn('Start again'),T0=JSON.stringify(T);let mv=0;z.onclick=()=>{JSON.parse(T0).forEach((r,i)=>{T[i]=r});mv=0;draw()};
    d.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:1rem';d.append(svg,riga(z),o);h.insertBefore(d,duo);const m=missione(d,'latino','Tap the cells until the cost is 0.');tocca(svg,t=>{const [i,j]=t.split('-').map(Number);T[i][j]=(T[i][j]+1)%3;mv++;draw(1)});
    function draw(u){const di=a=>new Set(a).size,co=j=>T.map(r=>r[j]),R=T.map(di),C=[0,1,2].map(j=>di(co(j)));let s='';T.forEach((r,i)=>r.forEach((v,j)=>{const ok=R[i]===3&&C[j]===3;s+='<g class="tocca" data-t="'+i+'-'+j+'">'+rect(gx+j*cw,gy+i*cw,cw,cw,ok?'rgba(131,193,103,.2)':'rgba(252,98,85,.24)','#777')+tx(gx+j*cw+cw/2,gy+i*cw+cw/2+8,v,{s:24,f:'#fff'})+'</g>'}));
      R.forEach((v,i)=>{s+=tx(gx-14,gy+i*cw+cw/2+5,'row '+i,{s:14,f:GRAY,a:'end'})+tx(gx+3*cw+24,gy+i*cw+cw/2+7,v===3?'✓':'✕',{s:20,f:v===3?GRN:RED,w:600})});C.forEach((v,j)=>{s+=tx(gx+j*cw+cw/2,gy+3*cw+28,v===3?'✓':'✕',{s:20,f:v===3?GRN:RED,w:600})});const c1=R.concat(C).filter(v=>v<3).length,c2=R.concat(C).reduce((a,v)=>a+3-v,0);svg.innerHTML=s+tx(gx+1.5*cw,gy+3*cw+66,'cost = '+c1,{s:20,f:YEL,w:600});
      o.innerHTML=c1===0?bene('A Latin square')+', after '+mv+(mv===1?' change.':' changes.')+' There are 12 of them among the 19,683 tables of this size.':'Wrong rows and columns: '+c1+'. Counting the missing values instead: '+c2+'.<br>'+(c2>c1?'The second count is finer: it also says how wrong they are.':'Every wrong line misses just one value.');if(u)m(c1===0)}
    draw();
  })();
};
})();

/* Lesson 1: why numpy, fixed-width integers, the ndarray */
INIT[1]=function(){
  codeHL($('#lezione-1'));
  /* the matplotlib example of the slides: two plt.plot calls on the same axes */
  (function(){
    const root=$('#c1plot');
    root.append(legend([[BLUE,'<code>plt.plot([1,2,3], [6,2,8])</code>'],[ORG,'<code>plt.plot([0,2,4], [0,10,10])</code>']]));
    const W=460,H=290,L0=46,R0=W-16,T0=14,B0=H-44,X=v=>L0+v/4*(R0-L0),Y=v=>B0-v/10*(B0-T0);let s='';
    [0,2,4,6,8,10].forEach(v=>{s+=line(L0,Y(v),R0,Y(v),'#1e1e1e',1)+tx(L0-8,Y(v)+5,v,{s:13,f:GRAY,a:'end'})});
    [0,1,2,3,4].forEach(v=>{s+=tx(X(v),B0+20,v,{s:13,f:GRAY})});
    s+='<path d="M'+L0+' '+T0+'V'+B0+'H'+R0+'" fill="none" stroke="#fff" stroke-width="1.5"/>';
    s+=tx((L0+R0)/2,H-6,'x values',{s:13,f:GRAY})+tx(14,(T0+B0)/2,'y values',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'});
    const pl=(pts,c)=>'<path d="'+pts.map((p,i)=>(i?'L':'M')+X(p[0])+' '+Y(p[1])).join('')+'" fill="none" stroke="'+c+'" stroke-width="3"/>'+pts.map(p=>'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="4.5" fill="'+c+'"/>').join('');
    s+=pl([[1,6],[2,2],[3,8]],BLUE)+pl([[0,0],[2,10],[4,10]],ORG);
    svgBox(root,W,H,s,'Two line plots drawn on the same axes','30rem');
  })();
  /* the 4-bit wheel: signed and unsigned readings of the same 16 patterns */
  (function(){
    const root=$('#c1wheel'),duo=el('div','duo');
    root.append(legend([[BLUE,'non-negative value','dot'],[PUR,'negative value','dot'],[RED,'where +1 wraps around'],[PINK,'5 · 4 lands here','dot']]),duo);
    const W=320,cx=160,cy=160,ang=k=>(-90+k*22.5)*Math.PI/180,P=(k,r)=>[cx+r*Math.cos(ang(k)),cy+r*Math.sin(ang(k))];
    const bits=k=>k.toString(2).padStart(4,'0');
    const wheel=(signed,id)=>{
      let s=arrowM(id,'#fff')+'<circle cx="'+cx+'" cy="'+cy+'" r="112" fill="none" stroke="#444" stroke-width="2"/>';
      for(let k=0;k<16;k++){const v=signed&&k>7?k-16:k,c=v<0?PUR:BLUE,[bx,by]=P(k,84),[vx,vy]=P(k,136),[dx,dy]=P(k,112);
        s+='<circle cx="'+dx.toFixed(1)+'" cy="'+dy.toFixed(1)+'" r="5" fill="'+c+'"/>'+mono(bx.toFixed(1),(by+4.5).toFixed(1),bits(k),{s:12,a:'middle',f:'#bbb'})+
          tx(vx.toFixed(1),(vy+5.5).toFixed(1),String(v).replace('-','−'),{s:16,f:c,w:600})}
      const seam=signed?7.5:15.5,[a1,b1]=P(seam,100),[a2,b2]=P(seam,152);
      s+=line(a1.toFixed(1),b1.toFixed(1),a2.toFixed(1),b2.toFixed(1),RED,3);
      const k0=signed?7:15,[sx,sy]=P(k0+0.02,56),[ex,ey]=P(k0+0.98,56);
      s+='<path d="M'+sx.toFixed(1)+' '+sy.toFixed(1)+'A56 56 0 0 1 '+ex.toFixed(1)+' '+ey.toFixed(1)+'" fill="none" stroke="#fff" stroke-width="2" marker-end="url(#'+id+')"/>';
      s+=tx(cx,cy-4,signed?'7 + 1':'15 + 1',{s:16,f:'#fff'})+tx(cx,cy+20,signed?'→ −8':'→ 0',{s:16,f:RED,w:600});
      if(!signed){const [px,py]=P(4,112);s+='<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="8.5" fill="none" stroke="'+PINK+'" stroke-width="3"/>'}
      return s};
    cell(duo,'Signed: int4, from −8 to 7',wheel(true,'c1a1'),W,W,'Wheel of 16 bit patterns read as signed numbers','The first half of the patterns is 0 to 7, the second half −8 to −1. Past 7 comes <span class="bad">−8</span>.');
    cell(duo,'Unsigned: uint4, from 0 to 15',wheel(false,'c1a2'),W,W,'Wheel of 16 bit patterns read as unsigned numbers','All 16 patterns are 0 to 15. Past 15 comes <span class="bad">0</span>, and 5 · 4 = 20 gives <span class="bad">4</span>.');
  })();
  /* np.int64(3)**k for k = 1..100, computed exactly with BigInt */
  (function(){
    const root=$('#c1pow');root.append(legend([[BLUE,'equals the true power','dot'],[PUR,'wrapped around','dot'],[PINK,'k = 100','dot']]));
    const W=620,H=320,L0=58,R0=W-14,T0=44,B0=H-46,X=k=>L0+(k-1)/99*(R0-L0),Y=f=>B0-(f+1)/2*(B0-T0);
    const M=2n**64n,H63=2n**63n,MAXI=Number(H63-1n);let s=arrowM('c1pw',BLUE);
    [-1,-0.5,0,0.5,1].forEach(f=>{s+=line(L0,Y(f),R0,Y(f),f===0?'#3a3a3a':'#1c1c1c',1)+tx(L0-8,Y(f)+5,f===1?'max':f===-1?'min':String(f).replace('-','−'),{s:13,f:GRAY,a:'end'})});
    [1,20,40,60,80,100].forEach(k=>{s+=tx(X(k),B0+20,k,{s:13,f:GRAY})});
    s+='<path d="M'+L0+' '+T0+'V'+B0+'H'+R0+'" fill="none" stroke="#fff" stroke-width="1.3"/>';
    s+=tx((L0+R0)/2,H-6,'exponent k',{s:13,f:GRAY})+tx(14,(T0+B0)/2,'value / largest int64',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'});
    const xb=X(39.5);s+=line(xb,T0-26,xb,B0,'#888',1.2,' stroke-dasharray="4 4"')+lbl(xb+10,T0-16,'from k = 40: 3<tspan dy="-6" font-size="10">k</tspan><tspan dy="6"> &gt; max</tspan>',GRAY,{a:'start',s:13});
    s+=line(X(39),Y(0.5),X(39),T0-24,BLUE,1.6,' stroke-dasharray="3 3" marker-end="url(#c1pw)"')+lbl(X(39)-12,T0-16,'true value keeps growing',BLUE,{a:'end',s:13});
    let p=1n;for(let k=1;k<=100;k++){p*=3n;let v=p%M;if(v>=H63)v-=M;const f=Number(v)/MAXI,c=k<40?BLUE:PUR;
      s+='<circle cx="'+X(k).toFixed(1)+'" cy="'+Y(f).toFixed(1)+'" r="3.6" fill="'+c+'"/>';
      if(k===100)s+='<circle cx="'+X(k).toFixed(1)+'" cy="'+Y(f).toFixed(1)+'" r="8" fill="none" stroke="'+PINK+'" stroke-width="2.5"/>'}
    svgBox(root,W,H,s,'np.int64(3) to the power k, as a fraction of the int64 maximum, for k from 1 to 100','40rem');
  })();
  /* exercise 2: one dtype for the whole array */
  (function(){
    const root=$('#c1dtype');root.append(legend([[LST,'list element (a Python object)','box'],[ARR,'array element','box'],[HDR,'converted to the array\'s type','box']]));
    const cases=[{code:'np.array([1, 3, 5, 7])',inp:[['1','int'],['3','int'],['5','int'],['7','int']],outv:['1','3','5','7'],conv:[0,0,0,0],dt:'int64'},
      {code:'np.array([1, 2.0, 3, 4.0])',inp:[['1','int'],['2.0','float'],['3','int'],['4.0','float']],outv:['1.','2.','3.','4.'],conv:[1,0,1,0],dt:'float64'},
      {code:'np.array([1, 2.0, 3, 4.0, \'hello\'])',inp:[['1','int'],['2.0','float'],['3','int'],['4.0','float'],['\'hello\'','str']],outv:['\'1\'','\'2.0\'','\'3\'','\'4.0\'','\'hello\''],conv:[1,1,1,1,0],dt:'&lt;U32'}];
    const W=710,rh=118,cw=64,lx=10,ax=376;let s=arrowM('c1dt','#888');
    cases.forEach((c,k)=>{const y=k*rh+34;
      s+=mono(lx,y-12,esc(c.code),{s:14,f:'#fff'});
      c.inp.forEach((e,j)=>{const x=lx+j*cw;s+=rect(x,y,cw,36,'rgba(202,163,232,.16)',LST)+mono(x+cw/2,y+23,e[0],{s:13.5,a:'middle',f:'#eee'})+tx(x+cw/2,y+56,e[1],{s:13,f:GRAY})});
      s+=line(lx+5*cw+8,y+18,ax-10,y+18,'#888',1.5,' marker-end="url(#c1dt)"');
      c.outv.forEach((v,j)=>{const x=ax+j*cw,cv=c.conv[j];s+=rect(x,y,cw,36,'rgba(88,196,221,.14)',cv?HDR:'#555',cv?' stroke-width="2.2"':'')+mono(x+cw/2,y+23,v,{s:13.5,a:'middle',f:'#eee'})});
      s+=mono(ax,y+58,'dtype: <tspan style="fill:'+HDR+'">'+c.dt+'</tspan>',{s:14,f:'#fff'});
      if(k<2)s+=line(lx,y+rh-40,W-10,y+rh-40,'#1f1f1f',1)});
    svgBox(root,W,3*rh-6,s,'Three lists converted to arrays, each ending with a single dtype','44rem');
  })();
  /* the 2-d array of the slides with its axes and attributes */
  (function(){
    const W=580,H=250,gx=150,gy=74,cw=64,ch=50,A=[[4,5,6],[2,3,1]];let s=arrowM('c1ax','#bbb');
    s+=grid(gx,gy,A,{cw,ch,s:20,fill:(i,j)=>i===0&&j===1?'rgba(220,117,205,.35)':'rgba(88,196,221,.12)',fc:(i,j)=>i===0&&j===1?PINK:'#fff'});
    [0,1,2].forEach(j=>{s+=tx(gx+j*cw+cw/2,gy-10,j,{s:14,f:GRAY})});
    [0,1].forEach(i=>{s+=tx(gx-12,gy+i*ch+ch/2+5,i,{s:14,f:GRAY,a:'end'})});
    s+=line(gx,gy-34,gx+3*cw-6,gy-34,'#bbb',1.5,' marker-end="url(#c1ax)"')+tx(gx+1.5*cw,gy-44,'axis 1: columns, 3 of them',{s:13.5,f:GRAY});
    s+=line(gx-44,gy,gx-44,gy+2*ch-6,'#bbb',1.5,' marker-end="url(#c1ax)"')+tx(gx-56,gy+ch,'axis 0: rows, 2',{s:13.5,f:GRAY,a:'end'});
    s+=mono(gx+cw*1.5,gy+2*ch+34,'a[0,1] → <tspan style="fill:'+PINK+'">5</tspan>',{s:15,a:'middle',f:'#fff'});
    const ax=gx+3*cw+40;
    [['a.ndim','2'],['a.shape','(2, 3)'],['a.size','6']].forEach((r,k)=>{s+=mono(ax,gy+18+k*30,r[0],{s:15,f:'#fff'})+mono(ax+86,gy+18+k*30,'→ <tspan style="fill:'+HDR+'">'+r[1]+'</tspan>',{s:15,f:'#bbb'})});
    svgBox($('#c1nd'),W,H,s,'A 2 by 3 array with its axes, an indexed element and its attributes','34rem');
  })();
};
QZ['1a']=()=>[
  {q:'You need the special function <code>erf</code>. Which line gives you access to it the way the slides show?',
   o:['<code>import numpy as erf</code>','<code>from scipy import special</code>, then <code>special.erf(1.5)</code>','<code>import matplotlib.pyplot as plt</code>, then <code>plt.erf(1.5)</code>','<code>np.log(4 + np.exp(3))</code>'],a:1,
   e:'scipy is a collection of submodules, and special functions such as erf live in <code>scipy.special</code>.',
   h:'Special functions belong to the library that collects algorithms for scientific computing, organized in submodules.'}
];
QZ['1b']=()=>[
  {q:'In the hypothetical signed 4-bit type, what is 6 + 3?',
   o:['9','−8','−7','1'],a:2,
   e:'The true sum is 9, which is past the maximum 7. The pattern of 9 is 1001, which the signed type reads as 9 − 16 = −7: two steps past the red line on the wheel.',
   h:'Count 3 steps clockwise from 6 on the wheel, read as signed. What happens after 7?'}
];
QZ['1c']=()=>[
  {q:'In the spirit of exercise 1 of the course: <code>x = np.int16(32767)</code>. What does <code>x + np.int16(1)</code> give?',
   o:['32768','−32768','0','An error: the result does not fit'],a:1,
   e:'32,767 = 2<sup>15</sup> − 1 is the maximum of int16. One step past it wraps to the minimum, −2<sup>15</sup> = −32,768 (numpy also prints an overflow warning).',
   h:'Compute the range of a signed 16-bit integer from the formula, then think of the wheel.'}
];
QZ['1']=()=>[
  {q:'Which pair is the range of <code>np.int8</code>?',
   o:['0 to 255','−127 to 127','−128 to 127','−256 to 255'],a:2,
   e:'With b = 8 the signed range is −2<sup>7</sup> = −128 to 2<sup>7</sup> − 1 = 127: 256 values in total.',
   h:'Use −2<sup>b−1</sup> and 2<sup>b−1</sup> − 1 with b = 8.'},
  {q:'<code>np.uint8(250) + np.uint8(10)</code> gives what?',
   o:['260','4','−6','255'],a:1,
   e:'uint8 computes modulo 256: 260 − 256 = 4.',
   h:'An unsigned 8-bit integer has 256 values, from 0 to 255. What happens one step past 255?'},
  {q:'<code>a = np.ones((3,5,2), dtype=np.int64)</code>. What are <code>a.ndim</code> and <code>a.size</code>?',
   o:['3 and 30','2 and 30','3 and 10','30 and 3'],a:0,
   e:'The shape tuple has three entries, so ndim = 3; the total number of elements is 3 × 5 × 2 = 30.',
   h:'ndim counts the entries of the shape tuple; size multiplies them.'},
  {q:'A theory question of the course: why is it a good idea to fix the data type of a structure, as ndarrays do?',
   o:['Because it lets an array hold strings and numbers together','Because every element then takes a known number of bits, so the CPU can process elements with single instructions and skip type checks','Because fixed types make integers unlimited, like Python\'s','Because it avoids the need for a header'],a:1,
   e:'A fixed type gives each element a predictable size and a known machine operation, so numpy can work in bulk on contiguous memory instead of checking each element.',
   h:'Think of what the CPU needs to know before it can add two numbers, and how often a list must find it out.'},
  {q:'<code>a = 3</code> and <code>b = np.int64(3)</code>. <code>a == b</code> is True, but <code>a**100</code> and <code>b**100</code> differ. Why?',
   o:['Python integers overflow at 64 bits and numpy integers don\'t','The comparison <code>==</code> is broken for numpy types','numpy computes powers with floating point numbers','<code>a</code> and <code>b</code> have the same value but different types: numpy keeps only 64 bits of the result'],a:3,
   e:'Equality is not identity: a Python int grows as needed, while an int64 keeps the last 64 bits of the result, which here read as a negative number.',
   h:'Ask which of the two types has a fixed number of bits.'},
  {q:'Following the slides, which statement about a 1-dimensional ndarray is true?',
   o:['Its size can grow with append, like a list','Its elements can have different types, like a list','All its elements have the same type and its size is fixed','Indexing it starts from 1'],a:2,
   e:'A 1-d ndarray is homogeneous and has a fixed size; it is indexed like a list, starting from 0.',
   h:'The slides list two differences from a Python list.'}
];

/* Lesson 2: storing arrays and lists in memory */
INIT[2]=function(){
  codeHL($('#lezione-2'));
  const OBG='rgba(255,134,47,.16)',BBG='rgba(88,196,221,.14)',PBG='rgba(220,117,205,.2)',LBG='rgba(202,163,232,.16)';
  const b8=v=>v.toString(2).padStart(8,'0');
  /* nine bytes of RAM: the list is there, but nothing marks it */
  (function(){
    const rnd=lcg(20251),cw=78,x0_=20,y=64,h=40,W=x0_*2+9*cw,H=196;let s='';
    const bytes=[0,1,2].map(()=>Math.floor(rnd()*256)).concat([2,14,3,8]).concat([0,1].map(()=>Math.floor(rnd()*256)));
    s+=line(6,y,W-6,y,'#555',1.5)+line(6,y+h,W-6,y+h,'#555',1.5);
    bytes.forEach((v,k)=>{const x=x0_+k*cw;
      s+=line(x,y,x,y+h,'#555',1.5)+tx(x+cw/2,y-12,k,{s:13,f:GRAY})+mono(x+cw/2,y+h/2+5,b8(v),{s:12.5,a:'middle',f:'#eee'})+tx(x+cw/2,y+h+22,v,{s:14,f:k>=3&&k<=6?'#fff':GRAY})});
    s+=line(x0_+9*cw,y,x0_+9*cw,y+h,'#555',1.5)+tx(x0_+cw*4.5,y-36,'address',{s:13,f:GRAY});
    s+=tx(x0_+3*cw,y+h+52,'start?',{s:15,f:HDR,w:600})+tx(x0_+7*cw,y+h+52,'end?',{s:15,f:HDR,w:600});
    s+=line(x0_+3*cw,y+h+4,x0_+3*cw,y+h+36,HDR,1.5,' stroke-dasharray="3 3"')+line(x0_+7*cw,y+h+4,x0_+7*cw,y+h+36,HDR,1.5,' stroke-dasharray="3 3"');
    s+=tx(x0_+5*cw,y+h+74,'the list [2, 14, 3, 8] was written here',{s:13,f:GRAY});
    svgBox($('#c2ram'),W,H,s,'Nine bytes of memory with addresses; four of them hold the list but nothing marks its boundaries','44rem');
  })();
  /* binary representation of the four numbers */
  (function(){
    const cw=44,ch=36,gx=70,gy=62,W=gx+8*cw+190,H=gy+4*ch+16;let s='';
    for(let p=0;p<8;p++){const x=gx+p*cw+cw/2,e=7-p;s+=tx(x,22,'2<tspan dy="-7" font-size="10">'+e+'</tspan>',{s:14,f:GRAY})+tx(x,46,Math.pow(2,e),{s:14,f:'#fff'})}
    [2,14,3,8].forEach((v,r)=>{const y=gy+r*ch,bs=b8(v);s+=tx(gx-16,y+ch/2+5,v,{s:16,f:'#fff',a:'end',w:600});
      for(let p=0;p<8;p++){const on=bs[p]==='1';s+=rect(gx+p*cw,y,cw,ch,on?'rgba(255,255,0,.28)':'#0d0d0d','#444')+mono(gx+p*cw+cw/2,y+ch/2+5,bs[p],{s:15,a:'middle',f:on?YEL:'#777'})}
      const parts=[];for(let p=0;p<8;p++)if(bs[p]==='1')parts.push(Math.pow(2,7-p));
      s+=tx(gx+8*cw+14,y+ch/2+5,'= '+parts.join(' + '),{s:14,f:GRAY,a:'start'})});
    svgBox($('#c2bin'),W,H,s,'Place value table: 2, 14, 3 and 8 written as 8 bits each','36rem');
  })();
  /* header + data: the type decides how the same bytes are read */
  (function(){
    const root=$('#c2hdr'),duo=el('div','duo');root.append(legend([[PTR,'pointer','box'],[HDR,'header','box'],[ARR,'values read','box']]),duo);
    const W=340,H=236,y=110,h=40,hx=16,hw=104,dx=hx+hw+4,cw=50,data=[2,14,3,8];
    const panel=(type,len,id)=>{let s=arrowM(id,PTR);
      s+=rect(14,14,34,30,PBG,PTR)+tx(31,35,'a',{s:16,f:PTR,i:1});
      s+='<path d="M48 29C80 29 '+(hx+hw/2)+' 40 '+(hx+hw/2)+' '+(y-6)+'" fill="none" stroke="'+PTR+'" stroke-width="2" marker-end="url(#'+id+')"/>';
      s+=tx(hx+hw/2,y+h+20,'header',{s:12.5,f:GRAY});
      s+=rect(hx,y,hw,h,OBG,HDR)+tx(hx+hw/2,y+17,type,{s:13,f:HDR})+tx(hx+hw/2,y+33,'length '+len,{s:13,f:HDR});
      s+=tx(dx+2*cw,y-10,'data',{s:12.5,f:GRAY});
      data.forEach((v,k)=>{s+=rect(dx+k*cw,y,cw,h,'#0d0d0d','#555')+tx(dx+k*cw+cw/2,y+h/2+5,v,{s:15,f:'#eee'})});
      const by=y+h+10;
      if(len===4)data.forEach((v,k)=>{const x=dx+k*cw;s+='<path d="M'+(x+4)+' '+by+'v6H'+(x+cw-4)+'v-6" fill="none" stroke="'+ARR+'" stroke-width="1.5"/>'+tx(x+cw/2,by+28,v,{s:16,f:ARR,w:600})});
      else s+='<path d="M'+(dx+4)+' '+by+'v6H'+(dx+4*cw-4)+'v-6" fill="none" stroke="'+ARR+'" stroke-width="1.5"/>'+tx(dx+2*cw,by+28,'134,417,922',{s:16,f:ARR,w:600});
      return s};
    cell(duo,'Header: uint8, length 4',panel('uint8',4,'c2h1'),W,H,'Four bytes read as four uint8 values','1 byte per element: [2, 14, 3, 8].');
    cell(duo,'Header: uint32, length 1',panel('uint32',1,'c2h2'),W,H,'Four bytes read as one uint32 value','4 bytes per element: one number. Added on this page.');
  })();
  /* replacing 3 with 3**100: compact layout versus array of pointers */
  (function(){
    const root=$('#c2list'),duo=el('div','duo');root.append(legend([[HDR,'header','box'],[PTR,'pointer','box'],[RED,'entries that must move']]),duo);
    const W=340,H=262;
    /* compact */
    let s=arrowM('c2l1',RED);const cw=44,ch=34,xs=12;
    const row=(y,cells)=>{let x=xs,r='';cells.forEach(c=>{const w=c.w||cw;r+=rect(x,y,w,ch,c.bg||'#0d0d0d',c.st||'#555')+tx(x+w/2,y+ch/2+5,c.t,{s:c.s||14,f:c.f||'#eee'});c.x=x;x+=w});return r};
    const before=[{t:'h',bg:OBG,st:HDR,f:HDR,w:30},{t:'2'},{t:'14'},{t:'3'},{t:'8'},{t:'…',f:GRAY}];
    const after=[{t:'h',bg:OBG,st:HDR,f:HDR,w:30},{t:'2'},{t:'14'},{t:'3**100 (20 bytes)',w:124,s:12.5,f:PTR,bg:PBG,st:PTR},{t:'8',st:RED,f:RED},{t:'…',f:RED,w:36}];
    s+=tx(xs,38,'before',{s:13,f:GRAY,a:'start'})+row(48,before)+tx(xs,134,'after',{s:13,f:GRAY,a:'start'})+row(144,after);
    s+=line(before[4].x+cw/2,48+ch+4,after[4].x+cw/2-4,144-6,RED,2,' marker-end="url(#c2l1)"');
    s+=line(before[5].x+cw/2,48+ch+4,after[5].x+18,144-6,RED,2,' marker-end="url(#c2l1)"');
    s+=tx(W/2,214,'8 and every later entry move:',{s:13.5,f:RED})+tx(W/2,234,'cost O(N)',{s:13.5,f:RED,w:600});
    cell(duo,'Compact layout',s,W,H,'In a compact layout the large value pushes every later entry to the right','<span class="bad">Does not work</span> for a list: assignment would cost O(N), and a new type could not be read.');
    /* pointers */
    s=arrowM('c2l2',PTR)+arrowM('c2l3','#666');const py=26,pw=40,px=70;
    s+=rect(px-34,py,30,ch,OBG,HDR)+tx(px-19,py+22,'h',{s:14,f:HDR});
    for(let k=0;k<4;k++)s+=rect(px+k*pw,py,pw,ch,PBG,PTR)+'<circle cx="'+(px+k*pw+pw/2)+'" cy="'+(py+ch/2)+'" r="4" fill="'+PTR+'"/>';
    s+=tx(px+2*pw,py-8,'array of pointers, 64 bits each',{s:12.5,f:GRAY});
    const obj=(x,y,t,v,o)=>{o=o||{};const vw=o.vw||40;return '<g opacity="'+(o.op||1)+'">'+rect(x,y,34,ch,'#161616','#555')+tx(x+17,y+22,t,{s:12.5,f:GRAY})+rect(x+34,y,vw,ch,o.bg||'#0d0d0d',o.st||'#555')+tx(x+34+vw/2,y+22,v,{s:o.s||14,f:o.f||'#eee'})+'</g>'};
    const O=[[8,118,'2'],[66,196,'14'],[176,118,'3'],[262,196,'8']];
    O.forEach((o,k)=>{s+=obj(o[0],o[1],'int',o[2],k===2?{op:.35}:{})});
    s+=obj(146,196,'int','3**100',{vw:70,s:12.5,f:PTR,bg:PBG,st:PTR});
    const from=k=>[px+k*pw+pw/2,py+ch/2+5];
    const arr=(k,tx_,ty_,c,id,d)=>{const [fx,fy]=from(k);return '<path d="M'+fx+' '+fy+'C'+fx+' '+(fy+40)+' '+tx_+' '+(ty_-40)+' '+tx_+' '+(ty_-6)+'" fill="none" stroke="'+c+'" stroke-width="2"'+(d?' stroke-dasharray="4 4"':'')+' marker-end="url(#'+id+')"/>'};
    s+=arr(0,42,118,'#666','c2l3')+arr(1,100,196,'#666','c2l3')+arr(3,296,196,'#666','c2l3')+arr(2,211,118,'#666','c2l3',true)+arr(2,170,196,PTR,'c2l2');
    s+=tx(W/2,252,'one pointer rewritten: cost O(1)',{s:13.5,f:PTR,w:600});
    cell(duo,'Python list: array of pointers',s,W,H,'A list is an array of pointers to objects; assignment rewrites one pointer','<span class="ok">Works.</span> Each object carries its own type; reading an element takes two jumps.');
  })();
  /* a 2 by 3 matrix: list of lists versus one numpy block */
  (function(){
    const root=$('#c2two'),duo=el('div','duo');root.append(legend([[PTR,'pointer','box'],[HDR,'header','box'],[ARR,'data','box']]),duo);
    const W=340,H=236,ch=34;
    let s=arrowM('c2t1',PTR);
    s+=rect(14,26,34,ch,PBG,PTR)+rect(48,26,34,ch,PBG,PTR)+'<circle cx="31" cy="43" r="4" fill="'+PTR+'"/><circle cx="65" cy="43" r="4" fill="'+PTR+'"/>'+tx(48,18,'array of pointers',{s:12.5,f:GRAY});
    const vec=(x,y,vals,lab)=>{let r=rect(x,y,28,ch,OBG,HDR)+tx(x+14,y+22,'h',{s:14,f:HDR});vals.forEach((v,k)=>{r+=rect(x+28+k*36,y,36,ch,BBG,'#555')+tx(x+28+k*36+18,y+22,v,{s:15,f:'#eee'})});return r+tx(x+(28+36*3)/2,y+ch+18,lab,{s:12.5,f:GRAY})};
    s+=vec(110,96,[1,2,5],'row 0, stored apart')+vec(170,170,[3,14,7],'row 1, stored apart');
    s+='<path d="M31 64C31 110 70 113 104 113" fill="none" stroke="'+PTR+'" stroke-width="2" marker-end="url(#c2t1)"/>';
    s+='<path d="M65 64C65 170 120 187 164 187" fill="none" stroke="'+PTR+'" stroke-width="2" marker-end="url(#c2t1)"/>';
    cell(duo,'Rows linked by pointers (not numpy)',s,W,H,'Each row stored as a separate vector, linked by pointers','Like a Python list of lists: one more layer of pointers, so one more jump.');
    s='';const hy=40;
    s+=rect(14,hy,124,112,OBG,HDR);[['type','int64'],['size','6'],['dim','2'],['shape','(2, 3)']].forEach((r,k)=>{s+=tx(24,hy+26+k*25,r[0],{s:13,f:GRAY,a:'start'})+tx(128,hy+26+k*25,r[1],{s:13.5,f:HDR,a:'end',w:600})});
    s+=tx(76,hy-12,'one header',{s:12.5,f:GRAY});
    const dx=142,dy=hy+38;[1,2,5,3,14,7].forEach((v,k)=>{s+=rect(dx+k*32,dy,32,ch,BBG,'#555')+tx(dx+k*32+16,dy+22,v,{s:15,f:'#eee'})});
    s+=line(dx+96,dy-12,dx+96,dy+ch+12,'#bbb',1.5,' stroke-dasharray="3 3"')+tx(dx+48,dy-16,'row 0',{s:12.5,f:GRAY})+tx(dx+144,dy-16,'row 1',{s:12.5,f:GRAY});
    s+=tx(dx+96,dy+ch+30,'contiguous data',{s:12.5,f:GRAY});
    cell(duo,'numpy: one header, one block',s,W,H,'numpy stores the matrix as one header followed by all six values','All entries in contiguous slots; the header now also needs dim and shape.');
  })();
  /* row-major and column-major order */
  (function(){
    const root=$('#c2order'),duo=el('div','duo');root.append(legend([[PTR,'order of writing'],[ARR,'data block','box']]),duo);
    const M=[[1,2,5],[3,14,7]],W=300,H=274,cw=68,ch=56,gx=48,gy=14;
    const panel=(path,id)=>{let s=arrowM(id,PTR)+grid(gx,gy,M,{cw,ch,s:17,fill:()=>'#0d0d0d'});
      const c=([i,j])=>[gx+j*cw+cw/2,gy+i*ch+ch/2];
      for(let k=0;k<path.length-1;k++){const [x1,y1]=c(path[k]),[x2,y2]=c(path[k+1]),dxl=x2-x1,dyl=y2-y1,L_=Math.hypot(dxl,dyl),ux=dxl/L_,uy=dyl/L_;
        s+=line((x1+ux*17).toFixed(1),(y1+uy*17).toFixed(1),(x2-ux*19).toFixed(1),(y2-uy*19).toFixed(1),PTR,2.2,' marker-end="url(#'+id+')"')}
      const sy=gy+2*ch+48,sx=18;path.forEach(([i,j],k)=>{s+=rect(sx+k*44,sy,44,36,BBG,'#555')+tx(sx+k*44+22,sy+23,M[i][j],{s:15,f:'#eee'})+tx(sx+k*44+22,sy+54,k,{s:12.5,f:GRAY})});
      s+=tx(W/2,sy-12,'data block',{s:12.5,f:GRAY});return s};
    cell(duo,'Row-major (C, C++, Python)',panel([[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]],'c2o1'),W,H,'Row-major order: 1 2 5 3 14 7','Row by row: 1, 2, 5, 3, 14, 7.');
    cell(duo,'Column-major (Fortran, MATLAB, Julia)',panel([[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]],'c2o2'),W,H,'Column-major order: 1 3 2 14 5 7','Column by column: 1, 3, 2, 14, 5, 7.');
  })();
  /* the timings of the first demo */
  (function(){
    const root=$('#c2time'),duo=el('div','duo');root.append(legend([[LST,'Python list','box'],[ARR,'numpy array','box']]),duo);
    const W=330,H=150,bx=66,bw=190;
    const panel=(vals,mx,ticks)=>{let s='';
      ticks.forEach(t=>{const x=bx+t/mx*bw;s+=line(x,16,x,104,'#222',1)+tx(x,124,t,{s:12.5,f:GRAY})});
      vals.forEach((v,k)=>{const y=24+k*42;s+=tx(bx-10,y+20,k?'array':'list',{s:13.5,f:'#fff',a:'end'})+rect(bx,y,Math.max(1.5,v/mx*bw),28,k?ARR:LST)+tx(bx+v/mx*bw+6,y+19,v.toFixed(1)+' ms',{s:13.5,f:'#fff',a:'start'})});
      s+=line(bx,16,bx,104,'#888',1.5)+tx(bx+bw/2,144,'milliseconds',{s:12.5,f:GRAY});return s};
    cell(duo,'Create 1,000,000 random numbers',panel([109.8,9.4],140,[0,40,80,120]),W,H,'Creating a million random numbers: list 110 ms, array 9.4 ms','The array is about <b>12 times</b> faster.');
    cell(duo,'Sum them',panel([9.0,1.0],12,[0,4,8,12]),W,H,'Summing a million numbers: list 9.0 ms, array 1.0 ms','The array is about <b>9 times</b> faster.');
  })();
  /* sum with and without axis */
  (function(){
    const root=$('#c2axis'),trio=el('div','trio');root.append(trio);
    const W=230,H=200,cw=46,ch=40,A=[[1,2],[3,4]];
    const res=(x,y,vals,vert)=>vals.map((v,k)=>rect(vert?x:x+k*cw,vert?y+k*ch:y,cw,ch,PBG,PTR)+tx((vert?x:x+k*cw)+cw/2,(vert?y+k*ch:y)+ch/2+6,v,{s:17,f:PTR,w:600})).join('');
    let s=arrowM('c2s1','#bbb')+grid(70,16,A,{cw,ch,s:17,fill:()=>BBG});
    s+=line(116,106,116,128,'#bbb',1.5,' marker-end="url(#c2s1)"')+res(93,138,[10]);
    cell(trio,'a.sum()',s,W,H,'Sum of all elements: 10','Everything: 10.');
    s=arrowM('c2s2',PTR)+grid(70,16,A,{cw,ch,s:17,fill:()=>BBG});
    [0,1].forEach(j=>{const x=70+j*cw+cw/2+15;s+=line(x,22,x,126,PTR,2,' marker-end="url(#c2s2)" opacity=".85"')});
    s+=res(70,138,[4,6]);
    cell(trio,'a.sum(axis=0)',s,W,H,'Sum down each column: 4 and 6','Down each column: [4, 6].');
    s=arrowM('c2s3',PTR)+grid(30,40,A,{cw,ch,s:17,fill:()=>BBG});
    [0,1].forEach(i=>{const y=40+i*ch+ch/2+13;s+=line(34,y,150,y,PTR,2,' marker-end="url(#c2s3)" opacity=".85"')});
    s+=res(160,40,[3,7],true);
    cell(trio,'a.sum(axis=1)',s,W,H,'Sum along each row: 3 and 7','Along each row: [3, 7], returned as a 1-d array.');
  })();
  /* quarter circle from equally spaced angles */
  (function(){
    const root=$('#c2arc'),duo=el('div','duo');root.append(legend([[YEL,'plt.plot(xs, ys)'],['#fff','unit square']]),duo);
    const W=250,H=250,L0=34,B0=222,Sz=196,X=v=>L0+v*Sz,Y=v=>B0-v*Sz;
    const panel=n=>{let s=rect(X(0),Y(1),Sz,Sz,'none','#bbb');
      [0,0.5,1].forEach(v=>{s+=tx(X(v),B0+18,v,{s:12.5,f:GRAY})+(v?tx(L0-13,Y(v)+4,v,{s:12.5,f:GRAY,a:'end'}):'')});
      const pts=[];for(let k=0;k<n;k++){const t=Math.PI/2*k/(n-1);pts.push([Math.cos(t),Math.sin(t)])}
      s+='<path d="'+pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')+'" fill="none" stroke="'+YEL+'" stroke-width="2.5"/>';
      pts.forEach(p=>{s+='<circle cx="'+X(p[0]).toFixed(1)+'" cy="'+Y(p[1]).toFixed(1)+'" r="'+(n<10?5:1.8)+'" fill="'+YEL+'"/>'});return s};
    cell(duo,'num_points = 5',panel(5),W,H,'Quarter circle drawn with 5 points: a visible polygon','5 angles: four straight segments.');
    cell(duo,'num_points = 100',panel(100),W,H,'Quarter circle drawn with 100 points: looks round','100 angles: the segments are too short to see.');
  })();
};
QZ['2a']=()=>[
  {q:'Which number does the byte 00010011 represent?',
   o:['13','19','35','11'],a:1,
   e:'The 1s sit at the places 16, 2 and 1: 16 + 2 + 1 = 19.',
   h:'Write the place values 128, 64, 32, 16, 8, 4, 2, 1 above the bits and add those under a 1.'}
];
QZ['2b']=()=>[
  {q:'A theory question of the course: why is a Python list more flexible about the types of its elements than an ndarray, and what does the array gain by giving that up?',
   o:['A list stores its values side by side with one type in the header; the array uses pointers and is slower','A list stores pointers to objects that each carry their own type; the array stores same-sized values in one contiguous block, so it needs no type checks and no jumps','A list converts all elements to strings; the array keeps them as numbers','There is no difference in memory, only in syntax'],a:1,
   e:'Each list element is a separate object reached through a pointer, so any type fits and assignment is O(1). The ndarray stores raw values of one type behind one header: faster to read and process in bulk, but homogeneous and of fixed size.',
   h:'Think of how the list and the compact layout differ in the figure above, and of what the header of an ndarray holds.'}
];
QZ['2c']=()=>[
  {q:'An array has shape (2, 3) and is stored in row-major order. At which position of the data block, counting from 0, is <code>a[1,2]</code>?',
   o:['3','4','5','6'],a:2,
   e:'Row 0 fills positions 0 to 2; row 1 starts at 3, so column 2 of row 1 is at 3 · 1 + 2 = 5, the last of the six positions.',
   h:'Each complete row before row 1 takes 3 positions.'}
];
QZ['2d']=()=>[
  {q:'Exercise 18: you want the 4 values 0, 0.25, 0.5, 0.75: from 0 to 1 at regular steps, end point excluded. Which call gives them?',
   o:['<code>np.linspace(0, 1, 4)</code>','<code>np.arange(0, 1, 1/4)</code>','<code>np.arange(4)</code>','<code>np.linspace(0, 0.75, 3)</code>'],a:1,
   e:'arange works like range and excludes the end. <code>np.linspace(0, 1, 4)</code> includes both ends, so it gives 0, 1/3, 2/3, 1.',
   h:'One of the two constructors includes the end point, the other does not.'},
  {q:'<code>np.linspace(1.0, 2.0, 6)</code> returns six equally spaced values. What is the step between them?',
   o:['1/6','0.25','0.1','0.2'],a:3,
   e:'Both ends are included, so six values make five intervals: (2.0 − 1.0) / 5 = 0.2, giving 1.0, 1.2, 1.4, 1.6, 1.8, 2.0.',
   h:'linspace includes the end point. How many gaps are there between six points?'}
];
QZ['2']=()=>[
  {q:'An ndarray of type <code>uint32</code> has 1,000 elements. How many bytes does its data block take?',
   o:['1,000','4,000','32,000','It depends on the values'],a:1,
   e:'Each uint32 element takes 32 bits, i.e. 4 bytes, whatever its value: 1,000 · 4 = 4,000 bytes.',
   h:'A byte is 8 bits, and every element of an ndarray has the same size.'},
  {q:'Why does assignment to a Python list element cost O(1) even when the new value is much larger than the old one?',
   o:['Because Python moves all later elements very quickly','Because lists have a fixed size','Because the new object is written elsewhere in memory and only one pointer is updated','Because Python converts the value to 64 bits'],a:2,
   e:'The list holds pointers of fixed size. The new value gets its own object anywhere in memory, and only the pointer in the list changes.',
   h:'Recall what the list actually stores in its slots.'},
  {q:'In which order does column-major storage write the matrix <code>[[1,2,5],[3,14,7]]</code>?',
   o:['1, 3, 2, 14, 5, 7','1, 2, 5, 3, 14, 7','7, 14, 3, 5, 2, 1','1, 14, 2, 7, 3, 5'],a:0,
   e:'Column by column: first column 1, 3, then 2, 14, then 5, 7.',
   h:'Go down the first column, then the second, then the third.'},
  {q:'<code>a = np.array([[1,2],[3,4]])</code>. What is <code>a.sum(axis=0)</code>?',
   o:['10','[3, 7]','[1, 2]','[4, 6]'],a:3,
   e:'Summing along axis 0 combines the two rows, one column at a time: 1 + 3 = 4 and 2 + 4 = 6. Axis 0 disappears from the result.',
   h:'Axis 0 runs over the rows. Which entries are combined when you move along it?'},
  {q:'<code>a = np.zeros((3,3)); a.fill(5)</code>. What is <code>a[0,0]</code>?',
   o:['5, an integer','5.0, a float','An error: 5 is not a float','0.0'],a:1,
   e:'zeros builds a float array by default, and fill converts the value to the type of the array: 5 becomes 5.0.',
   h:'Which default type does np.zeros use, and what does fill do with a value of another type?'},
  {q:'According to the notes, what does the single header of a 2-d numpy array hold?',
   o:['Only the length and the type','The type, the size (total entries), the number of dimensions and the shape','A pointer to each row','The values of the first row'],a:1,
   e:'With all data in one contiguous block, the header needs the type, the total size, dim = 2 and the shape (rows, columns).',
   h:'In 1-d the header had length and type. What more is needed to read a table out of a single row of values?'}
];

/* Lesson 3: Monte Carlo pi, broadcasting, indexing, views and copies */
INIT[3]=function(){
  codeHL($('#lezione-3'));
  const BBG='rgba(88,196,221,.14)',PBG='rgba(220,117,205,.2)',TBG='rgba(92,208,179,.2)',OBG='rgba(255,134,47,.2)',RBG='rgba(252,98,85,.22)';
  /* Monte Carlo estimate of pi with a slider on the number of points */
  (function(){
    const root=$('#c3mc'),N=10000,rnd=lcg(31415),P=new Float64Array(2*N),cum=new Int32Array(N+1);
    for(let i=0;i<N;i++){P[2*i]=rnd();P[2*i+1]=rnd();cum[i+1]=cum[i]+(P[2*i]*P[2*i]+P[2*i+1]*P[2*i+1]<=1?1:0)}
    root.append(legend([[BLUE,'inside: x² + y² ≤ 1','dot'],['#777','outside','dot'],[YEL,'quarter circle']]));
    const box=el('div');box.style.cssText='width:100%;max-width:24rem';const cv=el('canvas');cv.width=720;cv.height=720;
    cv.style.cssText='width:100%;height:auto;display:block';cv.setAttribute('role','img');cv.setAttribute('aria-label','Random points in the unit square, coloured by whether they fall inside the quarter circle');
    box.append(cv);root.append(box);const o=out();
    const ctx=cv.getContext('2d'),m=56,S=720-2*m;
    function draw(n){
      if(!ctx)return;ctx.fillStyle='#000';ctx.fillRect(0,0,720,720);
      const r=n<=100?8:n<=1000?4.5:2.6;
      for(let i=0;i<n;i++){const x=P[2*i],y=P[2*i+1];ctx.fillStyle=x*x+y*y<=1?BLUE:'#6a6a6a';ctx.beginPath();ctx.arc(m+x*S,m+S-y*S,r,0,2*Math.PI);ctx.fill()}
      ctx.strokeStyle='#bbb';ctx.lineWidth=2;ctx.strokeRect(m,m,S,S);
      ctx.strokeStyle=YEL;ctx.lineWidth=5;ctx.beginPath();ctx.arc(m,m+S,S,-Math.PI/2,0);ctx.stroke();
      ctx.fillStyle='#8c8c8c';ctx.font='26px Figtree, system-ui, sans-serif';ctx.textAlign='center';
      [0,0.5,1].forEach(v=>{ctx.fillText(String(v),m+v*S,m+S+34)});ctx.textAlign='right';[0.5,1].forEach(v=>{ctx.fillText(String(v),m-18,m+S-v*S+9)});
      const nin=cum[n],est=4*nin/n;
      o.innerHTML=K('\\Npts')+' = '+fk(n)+' points, '+K('\\Nin')+' = '+fk(nin)+' inside: '+K('\\piest = 4\\cdot '+nin+'/'+n+' = '+est.toFixed(4))+', off by <span class="num">'+Math.abs(est-Math.PI).toFixed(4)+'</span> from π.';
    }
    const nOf=k=>Math.round(Math.pow(10,1+k/10));
    root.append(sld('number of points n',0,30,1,20,k=>draw(nOf(k)),k=>fk(nOf(k))),o);draw(nOf(20));
  })();
  /* the vectorized line on eight points */
  (function(){
    const px=[0.12,0.85,0.40,0.93,0.55,0.20,0.71,0.66],py=[0.30,0.62,0.77,0.45,0.18,0.95,0.60,0.40];
    const r2=px.map((x,i)=>x*x+py[i]*py[i]),ins=r2.map(v=>v<=1),k=ins.filter(Boolean).length;
    const lx=200,cw=58,ch=34,y0_=34,W=lx+8*cw+14,H=y0_+4*ch+86;let s='';
    for(let j=0;j<8;j++)s+=tx(lx+j*cw+cw/2,22,'point '+(j+1),{s:12.5,f:GRAY});
    const rows=[['pxs',px.map(v=>v.toFixed(2)),()=>'#eee'],['pys',py.map(v=>v.toFixed(2)),()=>'#eee'],['pxs**2 + pys**2',r2.map(v=>v.toFixed(3)),()=>'#eee'],['… &lt;= 1',ins.map(b=>b?'True':'False'),j=>ins[j]?BLUE:'#8a8a8a']];
    rows.forEach((r,i)=>{const y=y0_+i*ch;s+=mono(lx-12,y+ch/2+5,r[0],{s:13.5,a:'end',f:'#fff'});
      r[1].forEach((v,j)=>{s+=rect(lx+j*cw,y,cw,ch,i===3?(ins[j]?BBG:'#111'):'#0d0d0d','#3a3a3a')+mono(lx+j*cw+cw/2,y+ch/2+5,v,{s:13,a:'middle',f:r[2](j)})})});
    const yb=y0_+4*ch+30;
    s+=mono(lx-12,yb,'np.sum(…)',{s:13.5,a:'end',f:'#fff'})+tx(lx,yb,'→ '+k+'  (each True counts as 1)',{s:14,a:'start',f:PTR})+
      mono(lx-12,yb+32,'4 * ninside / n_mc',{s:13.5,a:'end',f:'#fff'})+tx(lx,yb+32,'→ 4 · '+k+' / 8 = '+(4*k/8).toFixed(1),{s:14,a:'start',f:YEL});
    svgBox($('#c3mask'),W,H,s,'Eight points, their squared distance, the boolean comparison and the count','44rem');
  })();
  /* element-wise: same shape, and a function applied to each cell */
  (function(){
    const root=$('#c3same'),duo=el('div','duo');root.append(legend([[ARR,'first operand','box'],[LST,'second operand','box'],[PTR,'result','box']]),duo);
    const A=[[3,4,0],[1,2,2]],B=[[1,3,2],[2,5,1]],C=A.map((r,i)=>r.map((v,j)=>v*B[i][j]));
    const W=380,H=128,gy=30;
    let s=grid(8,gy,A,{f:ARR})+tx(124,gy+36,'*',{s:22,f:'#fff'})+grid(138,gy,B,{f:LST})+tx(254,gy+37,'=',{s:22,f:'#fff'})+grid(270,gy,C,{f:PTR,fill:()=>PBG});
    s+=tx(59,gy+84,'(2, 3)',{s:12.5,f:GRAY})+tx(189,gy+84,'(2, 3)',{s:12.5,f:GRAY})+tx(321,gy+84,'(2, 3)',{s:12.5,f:GRAY});
    cell(duo,'a * b, same shape',s,W,H,'Element-wise product of two 2 by 3 arrays','Cell by cell, e.g. 4 · 3 = 12. Not a matrix product.');
    const D=[[2,4,1],[1,2,2]],E=D.map(r=>r.map(v=>Math.log2(v).toFixed(1)));
    s=mono(8,gy+36,'np.log2(',{s:15,f:'#fff'})+grid(92,gy,D,{f:ARR})+mono(196,gy+36,')',{s:15,f:'#fff'})+tx(226,gy+37,'=',{s:22,f:'#fff'})+grid(244,gy,E,{f:PTR,fill:()=>PBG,cw:40});
    cell(duo,'np.log2(a), one function per cell',s,W,H,'log2 applied to each element of a 2 by 3 array','Each cell separately, e.g. log2(4) = 2.0.');
  })();
  /* three broadcasting cases: scalar, row, column */
  (function(){
    const root=$('#c3bc');root.append(legend([[ARR,'first operand','box'],[LST,'second operand','box'],['#777','virtual copy, never stored','dash'],[PTR,'result','box']]));
    const a=[[3,4,0],[1,2,2]],W=640,rh=114,gA=196,gB=342,gC=500;let s='';
    const rows=[
      {lab:'a * 3',sub:'3 is a scalar',A:a,dA:()=>false,B:[[3,3,3],[3,3,3]],dB:(i,j)=>i||j,shA:'(2, 3)',shB:'scalar → (2, 3)'},
      {lab:'a * b',sub:'b = [2, 4, 0]',A:a,dA:()=>false,B:[[2,4,0],[2,4,0]],dB:i=>i>0,shA:'(2, 3)',shB:'(3,) → (2, 3)'},
      {lab:'c * b',sub:'c = [[3], [1]]',A:[[3,3,3],[1,1,1]],dA:(i,j)=>j>0,B:[[2,4,0],[2,4,0]],dB:i=>i>0,shA:'(2, 1) → (2, 3)',shB:'(3,) → (2, 3)'}];
    rows.forEach((r,k)=>{const y=18+k*rh,C=r.A.map((row,i)=>row.map((v,j)=>v*r.B[i][j]));
      s+=mono(10,y+26,r.lab,{s:16,f:'#fff'})+mono(10,y+48,r.sub,{s:13,f:GRAY});
      s+=grid(gA,y,r.A,{f:ARR,dash:r.dA})+tx(gA+122,y+36,'*',{s:22,f:'#fff'})+grid(gB,y,r.B,{f:LST,dash:r.dB})+tx(gB+124,y+37,'=',{s:22,f:'#fff'})+grid(gC,y,C,{f:PTR,fill:()=>PBG});
      s+=tx(gA+51,y+82,r.shA,{s:12.5,f:GRAY})+tx(gB+51,y+82,r.shB,{s:12.5,f:GRAY})+tx(gC+51,y+82,'(2, 3)',{s:12.5,f:GRAY});
      if(k<2)s+=line(10,y+rh-12,W-10,y+rh-12,'#1f1f1f',1)});
    svgBox(root,W,18+3*rh-10,s,'Broadcasting a scalar, a row and a column against a 2 by 3 array','44rem');
  })();
  /* the general rules: align on the right, pad, stretch */
  (function(){
    const root=$('#c3rules'),duo=el('div','duo');root.append(legend([[HDR,'padded size 1','box'],[VW,'size 1 stretched','box'],[PTR,'result','box'],[RED,'incompatible','box']]),duo);
    const W=330,H=244,cx=128,cw=56,ch=32;
    const c=(col,row,v,o)=>{o=o||{};const x=cx+col*cw,y=22+row*54;return rect(x,y,cw-6,ch,o.bg||'#0d0d0d',o.st||'#555')+tx(x+(cw-6)/2,y+ch/2+5,v,{s:15,f:o.f||'#eee'})+(o.note?tx(x+(cw-6)/2,y+ch+13,o.note,{s:13,f:o.nf||VW}):'')};
    const lab=(row,t)=>mono(cx-12,22+row*54+ch/2+5,t,{s:13.5,a:'end',f:'#fff'});
    let s=lab(0,'a')+c(0,0,3)+c(1,0,2)+c(2,0,1,{bg:TBG,st:VW,f:VW,note:'→ 4'});
    s+=lab(1,'b')+c(1,1,2)+c(2,1,4);
    s+=lab(2,'b padded')+c(0,2,1,{bg:OBG,st:HDR,f:HDR,note:'→ 3'})+c(1,2,2)+c(2,2,4);
    s+=lab(3,'a + b')+c(0,3,3,{bg:PBG,st:PTR,f:PTR})+c(1,3,2,{bg:PBG,st:PTR,f:PTR})+c(2,3,4,{bg:PBG,st:PTR,f:PTR});
    cell(duo,'(3, 2, 1) + (2, 4)',s,W,H,'Shapes 3,2,1 and 2,4 broadcast to 3,2,4','<span class="ok">Works:</span> result shape (3, 2, 4).');
    s=lab(0,'a')+c(1,0,2)+c(2,0,3,{bg:RBG,st:RED,f:RED});
    s+=lab(1,'b')+c(2,1,2,{bg:RBG,st:RED,f:RED});
    s+=lab(2,'b padded')+c(1,2,1,{bg:OBG,st:HDR,f:HDR,note:'→ 2'})+c(2,2,2,{bg:RBG,st:RED,f:RED});
    s+=lab(3,'a + b')+c(1,3,2,{bg:PBG,st:PTR,f:PTR})+c(2,3,'✕',{bg:RBG,st:RED,f:RED});
    cell(duo,'(2, 3) + (2,)',s,W,H,'Shapes 2,3 and 2 cannot be broadcast','<span class="bad">Error:</span> 3 and 2 on the last axis, neither is 1.');
  })();
  /* scaling analysis of the Monte Carlo estimate */
  (function(){
    const root=$('#c3scale'),duo=el('div','duo');root.append(legend([[BLUE,'mean ± one standard deviation'],[RED,'π ± 1.7/√n'],['#fff','π','dash']]),duo);
    const gam=x=>Math.abs(x-1)<1e-9?1:Math.abs(x-0.5)<1e-9?Math.sqrt(Math.PI):(x-1)*gam(x-1);
    const est=(n,d,rnd)=>{let k=0;for(let i=0;i<n;i++){let q=0;for(let t=0;t<d;t++){const u=rnd();q+=u*u}if(q<=1)k++}
      return k?Math.pow(Math.pow(2,d)*gam(d/2+1)*k/n,2/d):0};
    const stats=v=>{const m=v.reduce((a,b)=>a+b,0)/v.length,sd=Math.sqrt(v.reduce((a,b)=>a+(b-m)*(b-m),0)/v.length);return [m,sd]};
    const rnd=lcg(2718);
    const ns=[];for(let k=0;k<8;k++)ns.push(Math.round(Math.pow(10,2+3*k/7)));
    const r1_=ns.map(n=>stats(Array.from({length:50},()=>est(n,2,rnd))));
    const ds=[2,3,4,5,6,7,8,9,10],r2_=ds.map(d=>stats(Array.from({length:10},()=>est(10000,d,rnd))));
    const W=330,H=262,L0=50,R0=W-12,T0=12,B0=H-48,ylo=2.7,yhi=3.6,Y=v=>B0-(clamp(v,ylo,yhi)-ylo)/(yhi-ylo)*(B0-T0);
    const frame=(xt,xl)=>{let s='';[2.8,3,3.2,3.4,3.6].forEach(v=>{s+=line(L0,Y(v),R0,Y(v),'#1c1c1c',1)+tx(L0-7,Y(v)+4.5,v.toFixed(1),{s:12.5,f:GRAY,a:'end'})});
      xt.forEach(([x,t])=>{s+=tx(x,B0+18,t,{s:12.5,f:GRAY})});
      s+='<path d="M'+L0+' '+T0+'V'+B0+'H'+R0+'" fill="none" stroke="#fff" stroke-width="1.3"/>'+line(L0,Y(Math.PI),R0,Y(Math.PI),'#fff',1.2,' stroke-dasharray="5 4" opacity=".75"');
      return s+tx((L0+R0)/2,H-8,xl,{s:13,f:GRAY})+tx(14,(T0+B0)/2,'estimate of π',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'})};
    const bar=(x,[m,sd])=>line(x,Y(m-sd),x,Y(m+sd),BLUE,2.2)+line(x-4,Y(m-sd),x+4,Y(m-sd),BLUE,2)+line(x-4,Y(m+sd),x+4,Y(m+sd),BLUE,2)+'<circle cx="'+x.toFixed(1)+'" cy="'+Y(m).toFixed(1)+'" r="3.8" fill="'+BLUE+'"/>';
    const X1=n=>L0+12+(Math.log10(n)-2)/3*(R0-L0-24);
    let s=frame([[X1(100),'100'],[X1(1000),'1,000'],[X1(10000),'10,000'],[X1(100000),'100,000']],'number of points n (log scale)');
    [1,-1].forEach(sg=>{const pts=[];for(let k=0;k<=60;k++){const n=Math.pow(10,2+3*k/60);pts.push(X1(n).toFixed(1)+' '+Y(Math.PI+sg*1.7/Math.sqrt(n)).toFixed(1))}s+='<path d="M'+pts.join('L')+'" fill="none" stroke="'+RED+'" stroke-width="1.8"/>'});
    ns.forEach((n,k)=>{s+=bar(X1(n),r1_[k])});
    cell(duo,'d = 2, more and more points',s,W,H,'Mean and spread of the estimate of pi as the number of points grows','Bars shrink like 1/√n.');
    const X2=d=>L0+14+(d-2)/8*(R0-L0-28);
    s=frame(ds.map(d=>[X2(d),String(d)]),'dimension d (n = 10,000)');
    ds.forEach((d,k)=>{s+=bar(X2(d),r2_[k])});
    cell(duo,'n = 10,000, more and more dimensions',s,W,H,'Mean and spread of the estimate of pi as the dimension grows','Bars grow with d: fewer points fall inside.');
  })();
  /* views and copies: the same write into three kinds of result */
  (function(){
    const root=$('#c3view'),trio=el('div','trio');root.append(legend([[VW,'view: shares the data of a','box'],[ARR,'independent copy','box'],[PTR,'the value written','box']]),trio);
    const W=250,H=214,cw=40,ax=25,ay=40,bx=65,by=150,ch=32;
    const panel=(view,mask,id)=>{let s='';const A=[0,1,view?999:2,3,4],src=[0,2,4];
      src.forEach((j,k)=>{const x1=bx+k*cw+cw/2,x2=ax+j*cw+cw/2;
        s+=view?line(x1,by,x2,ay+ch,VW,2):line(x2,ay+ch+(mask?22:4),x1,by-4,'#555',1.3,' stroke-dasharray="4 4"')});
      s+=mono(ax-8,ay+ch/2+5,'a',{s:15,a:'end',f:'#fff'});
      A.forEach((v,j)=>{const hit=view&&j===2;s+=rect(ax+j*cw,ay,cw,ch,hit?TBG:'#0d0d0d',hit?VW:'#555')+tx(ax+j*cw+cw/2,ay+ch/2+5,v,{s:v>99?12.5:15,f:hit?VW:'#eee',w:hit?600:null})});
      if(mask)'TFTFT'.split('').forEach((t,j)=>{s+=mono(ax+j*cw+cw/2,ay+ch+17,t,{s:13,a:'middle',f:t==='T'?BLUE:'#777'})});
      s+=mono(bx-8,by+ch/2+5,'b',{s:15,a:'end',f:'#fff'});
      [0,999,4].forEach((v,k)=>{const w=k===1;s+=rect(bx+k*cw,by,cw,ch,w?PBG:(view?TBG:BBG),w?PTR:(view?VW:ARR))+tx(bx+k*cw+cw/2,by+ch/2+5,v,{s:v>99?12.5:15,f:w?PTR:'#eee',w:w?600:null})});
      s+=mono(W/2,by+ch+26,'b[1] = 999',{s:13,a:'middle',f:'#bbb'});
      return s};
    cell(trio,'b = a[0:5:2]',panel(true,false),W,H,'A slice is a view: writing into b changes a','<span style="color:var(--teal);font-weight:600">View:</span> <code>b.base is a</code>. Now <code>a[2]</code> is 999.');
    cell(trio,'b = a[[0, 2, 4]]',panel(false,false),W,H,'Indexing with a list copies: a is unchanged','<b>Copy:</b> <code>b.base</code> is None. <code>a</code> is unchanged.');
    cell(trio,'b = a[a % 2 == 0]',panel(false,true),W,H,'Indexing with a mask copies: a is unchanged','<b>Copy:</b> the mask picks 0, 2, 4. <code>a</code> is unchanged.');
  })();
};
QZ['3a']=()=>[
  {q:'<code>v = np.array([3, -1, 2, 5])</code>. What does <code>np.sum(v &gt; 0)</code> give?',
   o:['9','[True, False, True, True]','3','4'],a:2,
   e:'<code>v &gt; 0</code> is [True, False, True, True]; summing booleans counts the Trues: 3.',
   h:'First work out the boolean array, then remember what True and False are worth in a sum.'}
];
QZ['3b']=()=>[
  {q:'Exercise 5 of the course: you rebuilt an array <code>b</code> of length 6 and want to check that it equals the original <code>a</code>. Which check works?',
   o:['<code>assert a == b</code>','<code>assert a is b</code>','<code>assert np.array_equal(a, b)</code>','<code>assert a + b</code>'],a:2,
   e:'<code>a == b</code> broadcasts and returns six booleans, which assert cannot turn into one truth value (numpy raises an error). <code>a is b</code> asks whether they are the same object, which they are not. <code>np.array_equal</code>, or <code>np.all(a == b)</code>, compares the whole arrays.',
   h:'What kind of object does <code>==</code> return when both sides are arrays?'}
];
QZ['3c']=()=>[
  {q:'Arrays with shapes (4, 1) and (3,) are added. What is the shape of the result?',
   o:['(4, 1)','(4, 3)','(3, 4)','An error'],a:1,
   e:'(3,) is padded to (1, 3). Axis 0: 4 and 1, so 4. Axis 1: 1 and 3, so 3. Result (4, 3), like the column times row case in the figure.',
   h:'Align the shapes on the right and pad the shorter one with 1 at the front.'}
];
QZ['3d']=()=>[
  {q:'With n = 10,000 points, why does the estimate of π get worse as the dimension d grows?',
   o:['Because the formula for the volume of the ball is wrong for large d','Because random numbers are less random in many dimensions','Because numpy overflows when d is large','Because the fraction of the cube inside the ball shrinks fast, so very few points are inside to count'],a:3,
   e:'The fraction is V<sub>d</sub>/2<sup>d</sup>: about 0.79 for d = 2 but 0.0025 for d = 10, about 25 points out of 10,000. A count of 25 fluctuates a lot, and the estimate with it.',
   h:'Compare how many of the 10,000 points fall inside the ball in 2 and in 10 dimensions.'}
];
QZ['3e']=()=>[
  {q:'A theory question of the course: <code>x = np.arange(10)</code>, <code>y = x[[1,3,5,7,9]]</code>, <code>z = x[1::2]</code>. What is the main difference between <code>y</code> and <code>z</code>?',
   o:['They hold different values','<code>y</code> is a view and <code>z</code> a copy','<code>y</code> has 5 elements and <code>z</code> has 4','They hold the same values, but <code>y</code> is an independent copy and <code>z</code> is a view of <code>x</code>'],a:3,
   e:'Both contain 1, 3, 5, 7, 9. Indexing with a list gives independent data; the slice gives a view, so writing into <code>z</code> changes <code>x</code>.',
   h:'Look at the rules table: which kind of index produces a view?'}
];
QZ['3f']=()=>[
  {q:'A theory question of the course: <code>y</code> is a view of <code>x</code>. How can you check it, and what happens to <code>x</code> if you change an element of <code>y</code>?',
   o:['<code>y.base is x</code> is True, and the change also appears in <code>x</code>','<code>y == x</code> is True, and <code>x</code> does not change','<code>y.copy() is x</code>, and the change appears in <code>x</code>','<code>x.base is y</code> is True, and <code>x</code> does not change'],a:0,
   e:'A view stores a reference to the array it views in <code>.base</code>. Since it shares the data, writing into the view writes into the original.',
   h:'Which attribute points from a view to the array that owns the data?'}
];
QZ['3g']=()=>[
  {q:'Exercise 4: which of these does <em>not</em> build an integer array of length <code>n</code> filled with −1?',
   o:['<code>np.full(n, -1)</code>','<code>-np.ones(n, dtype=int)</code>','<code>np.array([-1]) * n</code>','<code>np.zeros(n, dtype=int) - 1</code>'],a:2,
   e:'<code>np.array([-1]) * n</code> multiplies the single element by n, giving the one-element array [−n]. The other three are among the ways in the official solution: a dedicated constructor, a negation, and a broadcast subtraction.',
   h:'For an array, <code>*</code> with a number is not repetition, as it would be for a list.'},
  {q:'Exercise 7: <code>a = np.array([4, 3, 6, 8, 9])</code>, <code>n = 5</code>. Which single slice gives the first half in reverse, [3, 4]? (With n odd the middle element belongs to the second half.)',
   o:['<code>a[:n//2:-1]</code>','<code>a[(n//2-1)::-1]</code>','<code>a[n//2::-1]</code>','<code>a[::-1][:n//2]</code>'],a:1,
   e:'With a negative step you start from the last element of the first half, index n//2 − 1 = 1, and go down to the beginning: [3, 4]. <code>a[n//2::-1]</code> would include the middle 6, and the other two read from the end of the array.',
   h:'With step −1 the start index is the first element you get. Which index is the last element of the first half?'},
  {q:'Exercise 8: <code>x = np.array([4, 6, 1])</code>. What is <code>x[[2, 0, 1, 0, 0, 1]]</code>?',
   o:['An error: the index list is longer than the array','[1, 4, 6]','[1, 4, 6, 4, 4, 6]','[4, 6, 1, 4, 6, 1]'],a:2,
   e:'Each entry of the index list picks one element, repetitions included, so the result has 6 elements: x[2], x[0], x[1], x[0], x[0], x[1].',
   h:'Indexing with a list builds a new array with one element per entry of the list.'},
  {q:'Exercise 12: <code>a = np.zeros(5, dtype=int)</code>, then <code>a[0] = 5.7</code>. What is <code>a[0]</code>?',
   o:['5','5.7','6','An error'],a:0,
   e:'The array keeps its integer type, so the float is converted on assignment by dropping the decimal part: 5, as in the official solution. The array does not change type to fit the value.',
   h:'Can an assignment change the dtype of an existing array?'},
  {q:'Exercise 15: which line makes every element of <code>a</code> non-negative, using masks both to read and to assign?',
   o:['<code>a = a[a &gt;= 0]</code>','<code>a[a &lt; 0] = 0</code>','<code>a = -a</code>','<code>mask = a &lt; 0; a[mask] = -a[mask]</code>'],a:3,
   e:'The mask marks the negative entries; <code>-a[mask]</code> reads them and flips their sign, and the assignment writes them back in the same places. The first option drops elements, the second changes values, the third flips the positive ones too.',
   h:'You want to keep every element and its size, and only change the sign of some.'}
];
QZ['3']=()=>[
  {q:'Exercise 16 of the course: <code>a = np.zeros(7)</code>, then <code>a[1::2] = 1</code>. What is <code>a</code>?',
   o:['[1, 0, 1, 0, 1, 0, 1]','[0, 1, 0, 1, 0, 1, 0]','[0, 1, 1, 1, 1, 1, 1]','An error: 1 is a scalar and the slice has 3 elements'],a:1,
   e:'<code>1::2</code> selects the odd positions 1, 3, 5; the scalar 1 is broadcast into all of them (and converted to 1.0).',
   h:'Which positions does <code>1::2</code> select in an array of length 7? And can a scalar be assigned to several cells at once?'},
  {q:'Exercise 11 of the course: <code>s = np.random.rand(10)</code> and <code>a[s &lt; 0.3]</code> picks elements of a length-10 array. Over many calls, what is the average length of the result?',
   o:['0.3','10','7','3'],a:3,
   e:'Each element is kept with probability 0.3, so the expected length is n · r = 10 · 0.3 = 3.',
   h:'A uniform number in [0, 1) is below 0.3 with probability 0.3.'},
  {q:'<code>x = np.arange(10)</code>, <code>z = x[::-1]</code>, <code>z[0] = 100</code>. What is <code>x[9]</code>?',
   o:['9','100','0','An error'],a:1,
   e:'<code>x[::-1]</code> is a slice, so a view that reads <code>x</code> backwards. <code>z[0]</code> is the same memory as <code>x[9]</code>, which becomes 100.',
   h:'Is a reversed slice a view or a copy? Which element of x does z[0] point to?'},
  {q:'Exercise 23 of the course: <code>t = np.arange(5) + np.arange(3).reshape(3,1)</code>. What is <code>t[2,4]</code>?',
   o:['6','8','4','2'],a:0,
   e:'Shapes (5,) and (3, 1) broadcast to (3, 5), and <code>t[i,j] = j + i</code>. So <code>t[2,4]</code> = 4 + 2 = 6.',
   h:'Work out the shape first, then which numbers are added in row 2, column 4.'},
  {q:'You estimate π in 2 dimensions with n = 10,000 points. Following the solution\'s curves, about how far from π is a typical estimate?',
   o:['about 0.17','about 0.0017','about 0.017','about 1.7'],a:2,
   e:'The spread is about 1.7/√n = 1.7/100 = 0.017.',
   h:'The red curves in the scaling figure give the typical spread as a function of n.'},
  {q:'What does <code>np.sqrt(-2.0)</code> do?',
   o:['Raises an error, like math.sqrt','Returns nan and prints a RuntimeWarning','Returns the complex number 1.414j','Returns −1.414'],a:1,
   e:'numpy returns nan (not a number) with a warning instead of stopping. That is why the slides insist: never ignore warnings.',
   h:'numpy prefers not to stop the program when a value falls outside a function\'s domain. What special value could it return instead?'}
];

/* Lesson 4: optimization problems and greedy approaches */
/* the slides' configuration graph: costs, neighbours, positions (slide pixels) */
const G4={cost:{1:.7,2:1.2,3:1.1,4:.3,5:.8,6:.5,7:.5,8:1.0,9:.2,10:.6,11:2.5,12:2.5,13:.3},
  E:[[1,2],[1,6],[2,5],[3,5],[3,4],[5,6],[5,7],[5,9],[5,10],[4,7],[7,9],[7,11],[6,8],[6,10],[8,12],[10,12],[9,10],[9,13],[11,13]],
  P:{1:[253,340],2:[430,282],3:[750,240],4:[966,338],5:[575,386],6:[381,478],7:[806,463],8:[220,572],9:[714,566],10:[490,620],11:[968,672],12:[345,743],13:[661,803]},
  L:{1:[-6,-22],2:[0,-24],3:[30,-14],4:[0,-24],5:[0,-24],6:[2,-24],7:[-26,-20],8:[-14,-24],9:[36,6],10:[0,34],11:[24,-22],12:[-40,6],13:[-30,-18]}};
G4.nb=(()=>{const nb={};Object.keys(G4.cost).forEach(v=>nb[v]=[]);G4.E.forEach(([a,b])=>{nb[a].push(b);nb[b].push(a)});return nb})();
/* probability of ending at 9 when each proposal is a uniformly random neighbour (rejections only repeat) */
G4.p9=(()=>{const m={};const f=v=>{if(m[v]!==undefined)return m[v];const b=G4.nb[v].filter(w=>G4.cost[w]<=G4.cost[v]);
  m[v]=b.length?b.reduce((a,w)=>a+f(w),0)/b.length:(+v===9?1:0);return m[v]};Object.keys(G4.cost).forEach(f);return m})();
INIT[4]=function(){
  codeHL($('#lezione-4'));
  const isLoc=v=>G4.nb[v].every(w=>G4.cost[w]>G4.cost[v]);
  /* draw the graph: o.sc scale, o.fill(v) node fill, o.extra(X,Y) extra layers, o.lab(v) label under node */
  const graph=o=>{const sc=o.sc||0.78,X=v=>(G4.P[v][0]-190)*sc+18,Y=v=>(G4.P[v][1]-215)*sc+30,r=o.r||15;let s='';
    G4.E.forEach(([a,b])=>{s+=line(X(a).toFixed(1),Y(a).toFixed(1),X(b).toFixed(1),Y(b).toFixed(1),'#666',2)});
    if(o.under)s+=o.under(X,Y);
    Object.keys(G4.cost).forEach(v=>{const lc=isLoc(v),gl=+v===9;
      s+='<circle cx="'+X(v).toFixed(1)+'" cy="'+Y(v).toFixed(1)+'" r="'+r+'" fill="'+(o.fill?o.fill(v):'#111')+'" stroke="'+(gl?PINK:lc?PUR:'#bbb')+'" stroke-width="'+(gl||lc?3.5:1.5)+'"/>'+
        tx(X(v).toFixed(1),(Y(v)+5).toFixed(1),v,{s:o.fs||14,f:'#fff',w:600});
      const [dx,dy]=G4.L[v];s+=lbl((X(v)+dx*sc*1.15).toFixed(1),(Y(v)+dy*sc*1.15+5).toFixed(1),o.lab?o.lab(v):G4.cost[v].toFixed(1),o.lab?PINK:YEL,{s:o.ls||14,w:600})});
    if(o.over)s+=o.over(X,Y);return s};
  /* opening: the greedy walk from 12 */
  (function(){
    const root=$('#c4walk');root.append(legend([[YEL,'cost','box'],[GRN,'move accepted'],[RED,'move rejected'],[PUR,'local minimum','dot'],[PINK,'global minimum','dot']]));
    const W=680,H=520;
    const arc=(X,Y,a,b,c,k,id,dash)=>{const x1=X(a),y1=Y(a),x2=X(b),y2=Y(b),dx=x2-x1,dy=y2-y1,L_=Math.hypot(dx,dy),ux=dx/L_,uy=dy/L_,nx=-uy*k,ny=ux*k;
      const sx=x1+ux*20+nx*.35,sy=y1+uy*20+ny*.35,ex=x2-ux*22+nx*.35,ey=y2-uy*22+ny*.35,cx=(x1+x2)/2+nx,cy=(y1+y2)/2+ny;
      return {d:'<path d="M'+sx.toFixed(1)+' '+sy.toFixed(1)+'Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="2.6"'+(dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+')"/>',mx:(sx+2*cx+ex)/4,my:(sy+2*cy+ey)/4}};
    const badge=(x,y,t,c)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="10" fill="#000" stroke="'+c+'" stroke-width="2"/>'+tx(x.toFixed(1),(y+4.5).toFixed(1),t,{s:12.5,f:c,w:600});
    const s=arrowM('c4ok',GRN)+arrowM('c4no',RED)+graph({over:(X,Y)=>{let o='';
      const steps=[[12,10,GRN,'c4ok','1',-28],[10,5,RED,'c4no','2',-30],[10,6,GRN,'c4ok','3',-30]];
      steps.forEach(([a,b,c,id,t,k])=>{const r=arc(X,Y,a,b,c,k,id,c===RED);o+=r.d+badge(r.mx,r.my,t,c)});
      [1,5,8,10].forEach(b=>{const r=arc(X,Y,6,b,RED,b===10?-30:22,'c4no',true);o+=r.d+lbl(r.mx.toFixed(1),(r.my+5).toFixed(1),'✕',RED,{s:14,w:600})});
      o+=lbl(X(12),Y(12)+36,'start',ORG,{s:14,w:600})+lbl(X(6)-2,Y(6)+38,'end',ORG,{s:14,w:600})+lbl(X(9)+8,Y(9)+40,'global minimum',PINK,{s:13.5,w:600})+lbl(X(4),Y(4)+38,'local minimum',PUR,{s:13.5,w:600});
      return o}});
    svgBox(root,W,H,s,'Graph of 13 configurations with costs and the greedy walk from 12 to 6','42rem');
  })();
  /* time to check all 2^n strings */
  (function(){
    const rows=[10,20,30,40,50,60],W=620,lx=92,rx=W-110,lo=-7,hi=10,Xl=v=>lx+(v-lo)/(hi-lo)*(rx-lx);let s='';
    const fmtT=t=>t<1e-3?fe(t*1e6,1)+' µs':t<1?fe(t*1e3,1)+' ms':t<60?fe(t,1)+' s':t<3600?Math.round(t/60)+' minutes':t<86400?fe(t/3600,1)+' hours':t<86400*365.25?Math.round(t/86400)+' days':fe(t/86400/365.25,1)+' years';
    [[-6,'1 µs'],[-3,'1 ms'],[0,'1 s'],[Math.log10(86400),'1 day'],[Math.log10(86400*365.25),'1 year']].forEach(([v,t])=>{s+=line(Xl(v),14,Xl(v),246,'#222',1)+tx(Xl(v),266,t,{s:12.5,f:GRAY})});
    rows.forEach((n,k)=>{const t=Math.pow(2,n)/1e9,y=22+k*38;s+=tx(lx-12,y+19,'n = '+n,{s:14,f:'#fff',a:'end'})+rect(lx,y,Xl(Math.log10(t))-lx,26,k>3?RED:BLUE)+tx(Xl(Math.log10(t))+8,y+18,fmtT(t),{s:14,f:'#fff',a:'start'})});
    s+=line(lx,14,lx,246,'#888',1.5)+tx((lx+rx)/2,288,'time to check all 2ⁿ strings (logarithmic scale)',{s:13,f:GRAY});
    svgBox($('#c4grow'),W,298,s,'Time to check all binary strings of length n at a billion per second','40rem');
  })();
  /* the 3-bit cube */
  (function(){
    const W=420,H=300,pos={'000':[90,230],'100':[250,230],'010':[90,90],'110':[250,90],'001':[170,270],'101':[330,270],'011':[170,130],'111':[330,130]};
    const ks=Object.keys(pos),diff=(a,b)=>[0,1,2].filter(i=>a[i]!==b[i]);let s='';const c='010';
    ks.forEach(a=>ks.forEach(b=>{if(a<b&&diff(a,b).length===1){const hi=a===c||b===c;s+=line(pos[a][0],pos[a][1],pos[b][0],pos[b][1],hi?PINK:'#555',hi?3:1.8)}}));
    ks.forEach(a=>{const hi=a===c,nb=diff(a,c).length===1,[x,y]=pos[a];
      s+=rect(x-30,y-17,60,34,hi?'#3a1d36':'#111',hi?PINK:nb?PINK:'#777',hi||nb?' stroke-width="2"':'');
      const ch=a.split('').map((b,i)=>'<tspan'+(nb&&b!==c[i]?' style="fill:'+PINK+';font-weight:700"':'')+'>'+b+'</tspan>').join('');
      s+=mono(x,y+6,ch,{s:17,a:'middle',f:'#fff'})});
    svgBox($('#c4cube'),W,H,s,'The eight 3-bit strings joined when they differ in one bit','28rem');
  })();
  /* restarts: probability of reaching 9 from each start, and with k restarts */
  (function(){
    const root=$('#c4restart');root.append(legend([[PINK,'probability of ending at 9','box']]));
    const s=graph({fill:v=>'rgba(220,117,205,'+(0.08+0.8*G4.p9[v]).toFixed(2)+')',lab:v=>Math.round(100*G4.p9[v])+'%'});
    svgBox(root,680,526,s,'Probability of reaching the global minimum from each start','40rem');
    const pbar=Object.values(G4.p9).reduce((a,b)=>a+b,0)/13,W=620,H=220,L0=56,B0=176,T0=14,bw=40;let t='';
    [0,0.25,0.5,0.75,1].forEach(v=>{const y=B0-v*(B0-T0);t+=line(L0,y,W-10,y,'#1e1e1e',1)+tx(L0-8,y+4.5,Math.round(v*100)+'%',{s:12.5,f:GRAY,a:'end'})});
    for(let k=1;k<=10;k++){const p=1-Math.pow(1-pbar,k),x=L0+16+(k-1)*55,y=B0-p*(B0-T0);t+=rect(x,y,bw,B0-y,PINK)+tx(x+bw/2,y-6,Math.round(p*100)+'%',{s:12.5,f:'#fff'})+tx(x+bw/2,B0+18,k,{s:13,f:GRAY})}
    t+=line(L0,B0,W-10,B0,'#888',1.5)+tx((L0+W)/2,H-6,'number of restarts k',{s:13,f:GRAY});
    svgBox(root,W,H,t,'Probability that at least one of k restarts reaches the global minimum','40rem');
  })();
  /* a local move on a route: four pieces change */
  (function(){
    const W=640,H=224,P={A:[30,120],d1:[110,120],X:[200,120],Y:[300,44],W:[300,176],Z:[400,120],d2:[490,120],B:[600,120]};let s='';
    s+=line(P.A[0],120,P.X[0],120,'#777',2,' stroke-dasharray="2 6"')+line(P.Z[0],120,P.B[0],120,'#777',2,' stroke-dasharray="2 6"');
    s+=line(P.X[0],P.X[1],P.Y[0],P.Y[1],RED,3)+line(P.Y[0],P.Y[1],P.Z[0],P.Z[1],RED,3);
    s+=line(P.X[0],P.X[1],P.W[0],P.W[1],TEAL,3)+line(P.W[0],P.W[1],P.Z[0],P.Z[1],TEAL,3);
    ['A','X','Y','W','Z','B'].forEach(k=>{const [x,y]=P[k];s+='<circle cx="'+x+'" cy="'+y+'" r="17" fill="#111" stroke="'+(k==='Y'?RED:k==='W'?TEAL:'#bbb')+'" stroke-width="2"/>'+tx(x,y+5.5,k,{s:15,f:'#fff',w:600})});
    s+=lbl(300,20,'old: X → Y → Z',RED,{s:14})+lbl(300,222,'new: X → W → Z',TEAL,{s:14})+tx(115,104,'…',{s:20,f:GRAY})+tx(495,104,'…',{s:20,f:GRAY});
    svgBox($('#c4delta'),W,H+10,s,'Replacing one intermediate node changes four pieces of the route','40rem');
  })();
  /* partial buildup on the layered graph */
  (function(){
    const root=$('#c4layer'),duo=el('div','duo');root.append(legend([[YEL,'edge cost','box'],[ORG,'partial buildup'],[BLUE,'optimal path']]),duo);
    const N={S1:[107,407],S2:[107,541],A:[355,314],B:[355,473],C:[355,632],D:[603,314],E:[603,420],F:[603,526],G:[603,632],H:[851,314],I:[851,473],J:[851,632],F1:[1098,407],F2:[1098,541]};
    const Ed=[['S1','A',1.0],['S1','C',0.5],['S2','B',0.3],['S2','C',1.2],['A','E',0.9],['B','D',0.8],['B','G',1.1],['C','E',1.0],['C','F',0.3],['D','H',1.2],['D','I',0.3],['E','J',0.6],['F','H',0.5],['G','I',0.8],['H','F1',0.3],['H','F2',1.0],['I','F1',1.2],['J','F1',0.5]];
    const out=v=>Ed.filter(e=>e[0]===v);
    /* partial buildup: cheapest first edge among both starts, then cheapest outgoing edge */
    const gp=[];let cur=Ed.filter(e=>e[0][0]==='S'&&e[0].length===2).reduce((a,e)=>e[2]<a[2]?e:a);gp.push(cur);
    while(out(cur[1]).length){cur=out(cur[1]).reduce((a,e)=>e[2]<a[2]?e:a);gp.push(cur)}
    /* optimal: best total over all complete paths (exhaustive, the graph is tiny) */
    const paths=[];const walk=(v,acc)=>{const o=out(v);if(!o.length){if(v[0]==='F')paths.push(acc);return}o.forEach(e=>walk(e[1],acc.concat([e])))};
    walk('S1',[]);walk('S2',[]);const tot=p=>p.reduce((a,e)=>a+e[2],0),op=paths.reduce((a,p)=>tot(p)<tot(a)?p:a);
    const W=340,H=272,X=v=>(N[v][0]-107)/991*286+26,Y=v=>(N[v][1]-314)/318*190+44;
    const panel=(path,c,id)=>{let s=arrowM(id,c);const on=e=>path.includes(e);
      Ed.forEach(e=>{if(!on(e))s+=line(X(e[0]),Y(e[0]),X(e[1]),Y(e[1]),'#555',1.6)});
      path.forEach(e=>{const x1=X(e[0]),y1=Y(e[0]),x2=X(e[1]),y2=Y(e[1]),L_=Math.hypot(x2-x1,y2-y1);
        s+=line(x1,y1,(x2-(x2-x1)/L_*11).toFixed(1),(y2-(y2-y1)/L_*11).toFixed(1),c,3,' marker-end="url(#'+id+')"')});
      Ed.forEach(e=>{const x1=X(e[0]),y1=Y(e[0]),x2=X(e[1]),y2=Y(e[1]),L_=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L_,ny=-(x2-x1)/L_;s+=lbl((x1+(x2-x1)*0.3+nx*9).toFixed(1),(y1+(y2-y1)*0.3+ny*9+4).toFixed(1),e[2].toFixed(1),on(e)?c:YEL,{s:12.5,w:600})});
      Object.keys(N).forEach(v=>{const inP=path.some(e=>e[0]===v||e[1]===v);s+='<circle cx="'+X(v).toFixed(1)+'" cy="'+Y(v).toFixed(1)+'" r="8.5" fill="#000" stroke="'+(inP?c:'#bbb')+'" stroke-width="2.2"/>'});
      s+=tx(18,24,'start',{s:13,f:GRAY,a:'start'})+tx(W-8,24,'finish',{s:13,f:GRAY,a:'end'});
      return s};
    cell(duo,'Partial buildup',panel(gp,ORG,'c4l1'),W,H,'Greedy partial buildup path','Cheapest edge each time: total <b>'+fe(tot(gp),1)+'</b>.');
    cell(duo,'Optimal path',panel(op,BLUE,'c4l2'),W,H,'Optimal path','Best of all '+paths.length+' complete paths: total <b>'+fe(tot(op),1)+'</b>.');
  })();
};
QZ['4a']=()=>[
  {q:'A configuration is a sequence of 20 yes or no decisions. How many configurations are there?',
   o:['400','40','1,048,576','20!'],a:2,
   e:'Each of the 20 positions has 2 choices, independently: 2<sup>20</sup> = 1,048,576.',
   h:'Count the choices for the first decision, then for the first two, then for the first three.'}
];
QZ['4b']=()=>[
  {q:'In the opening graph, greedy starts at configuration 3 (cost 1.1). At which configurations can it end, depending on the random proposals?',
   o:['Only 9','4, 6 or 9','Only 4','3, 4 or 5'],a:1,
   e:'From 3 it can go to 4 (stuck) or 5. From 5 every lower neighbour is possible: 6 (stuck), 7, 9, 10. From 7 it reaches 4 or 9, from 10 it reaches 6 or 9. So the possible ends are the three minima 4, 6 and 9.',
   h:'Follow every downhill path from 3 until you reach a node whose neighbours are all more expensive.'}
];
QZ['4c']=()=>[
  {q:'In the left-to-right example, suppose partial buildup is forced to start from the upper start node. What total cost does it reach?',
   o:['2.6','2.0','3.0','1.6'],a:3,
   e:'From the upper node the cheapest edge is 0.5, then 0.3, then the only edge 0.5, then 0.3 rather than 1.0: total 1.6, which happens to be the optimum. Greedy is not always wrong; it just has no guarantee.',
   h:'Repeat the rule "take the cheapest edge out of the current node" from the upper start, reading the costs on the figure.'}
];
QZ['4']=()=>[
  {q:'You want to <em>maximize</em> a profit p(x). How do you state it as the problem of the slides?',
   o:['Minimize 1/p(x)','Minimize −p(x)','Minimize p(x) and take the last value','It cannot be stated that way'],a:1,
   e:'The x that makes p(x) largest is the one that makes −p(x) smallest. (1/p would fail for negative or zero profits.)',
   h:'Which transformation turns the largest value into the smallest, for any sign?'},
  {q:'In the opening graph greedy starts at 10, and each proposal is a neighbour picked uniformly at random. What is the probability that it ends at the global minimum 9?',
   o:['0.25','1','0.5','0.6'],a:2,
   e:'The lower neighbours of 10 (cost 0.6) are 6 (0.5) and 9 (0.2); 5 and 12 are rejected and just cause another draw. So the first accepted move goes to 6 or 9 with equal probability, and 6 is a dead end: 0.5.',
   h:'Think about what a rejected proposal does, and which accepted moves lead to a dead end.'},
  {q:'Which of these configurations of the opening graph is <em>not</em> a local minimum?',
   o:['6 (0.5)','4 (0.3)','9 (0.2)','13 (0.3)'],a:3,
   e:'13 has the neighbour 9, which costs less (0.2), so greedy can still move from 13. The other three have only more expensive neighbours.',
   h:'For each candidate, compare its cost with those of its neighbours.'},
  {q:'A route from A to B has 1,000 intermediate nodes, and a move replaces one of them. How many pieces of the route enter the delta-cost?',
   o:['4','1,001','2','It depends on the length'],a:0,
   e:'Two pieces are removed (X to Y and Y to Z) and two are added (X to W and W to Z); all the others cancel in the difference, so the work is O(1).',
   h:'Draw X → Y → Z and X → W → Z: which pieces differ?'},
  {q:'At a billion configurations per second, roughly how long does checking all binary strings of length 40 take?',
   o:['About a second','About 18 minutes','About 13 days','About 37 years'],a:1,
   e:'2<sup>40</sup> ≈ 1.1 · 10<sup>12</sup> strings, divided by 10<sup>9</sup> per second, is about 1,100 seconds: 18 minutes. Ten more bits multiply this by 1,024.',
   h:'2<sup>10</sup> is about a thousand, so 2<sup>40</sup> is about 10<sup>12</sup>.'},
  {q:'What does the slides\' "things might need to get worse before they get better" mean for the opening graph?',
   o:['That greedy should start from the most expensive configuration','That costs change over time','That to go from the local minimum 6 to 9 the search must first accept an uphill step, which greedy never does','That restarts make the cost worse'],a:2,
   e:'Every path from 6 to 9 passes through 5 or 10, both more expensive than 6. A method that sometimes accepts uphill moves can escape; this is the idea behind simulated annealing.',
   h:'Look at the neighbours of 6 and ask how greedy could ever leave it.'}
];

/* Lesson 5: greedy for the travelling salesman problem */
/* a small TSP simulator that follows the course code: random permutation, swap-paths move with rejection, 4-edge delta, reversal */
function tspMake(n,seed){const r=lcg(seed),x=[],y=[];for(let i=0;i<n;i++){x.push(r());y.push(r())}
  const d=[];for(let i=0;i<n;i++){d.push(new Float64Array(n));for(let j=0;j<n;j++)d[i][j]=Math.hypot(x[i]-x[j],y[i]-y[j])}return {n,x,y,d}}
const tspCost=(P,route)=>{let c=0;for(let i=0;i<P.n;i++)c+=P.d[route[i]][route[(i+1)%P.n]];return c};
function tspPerm(n,r){const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function tspGreedy(P,iters,r,onAccept){const n=P.n,route=tspPerm(n,r);let c=tspCost(P,route);if(onAccept)onAccept(0,route,c);
  for(let t=1;t<=iters;t++){let e1,e2;
    while(true){e1=Math.floor(r()*n);e2=Math.floor(r()*n);if(e1>e2){const q=e1;e1=e2;e2=q}if(e1!==e2&&e1+1!==e2&&(e2+1)%n!==e1)break}
    const a=route[e1],b=route[(e1+1)%n],p=route[e2],q=route[(e2+1)%n],dc=P.d[a][p]+P.d[b][q]-P.d[a][b]-P.d[p][q];
    if(dc<=0){let i=e1+1,j=e2;while(i<j){const w=route[i];route[i]=route[j];route[j]=w;i++;j--}c+=dc;if(onAccept)onAccept(t,route,c)}}
  return {route,c}}
function tspNN(P,start){const n=P.n,seen=new Array(n).fill(false),route=[start];seen[start]=true;
  for(let k=1;k<n;k++){const u=route[k-1];let best=-1;for(let v=0;v<n;v++)if(!seen[v]&&(best<0||P.d[u][v]<P.d[u][best]))best=v;route.push(best);seen[best]=true}return route}
/* draw a route on a square map: returns svg pieces */
const tspMap=(P,route,o)=>{o=o||{};const m=o.m||14,S=o.S||300,X=v=>m+P.x[v]*S,Y=v=>m+S-P.y[v]*S;let s=rect(m,m,S,S,'none','#333');
  if(route)s+='<path d="'+route.concat([route[0]]).map((v,i)=>(i?'L':'M')+X(v).toFixed(1)+' '+Y(v).toFixed(1)).join('')+'" fill="none" stroke="'+(o.c||PINK)+'" stroke-width="'+(o.w||2)+'" stroke-linejoin="round"/>';
  for(let i=0;i<P.n;i++)s+='<circle cx="'+X(i).toFixed(1)+'" cy="'+Y(i).toFixed(1)+'" r="'+(o.r||3.2)+'" fill="#fff"/>';
  if(o.ring!==undefined)s+='<circle cx="'+X(o.ring).toFixed(1)+'" cy="'+Y(o.ring).toFixed(1)+'" r="8" fill="none" stroke="'+ORG+'" stroke-width="2.5"/>';
  return s};
INIT[5]=function(){
  codeHL($('#lezione-5'));
  const P40=tspMake(40,4242),hist=[],T=8000;
  const run40=tspGreedy(P40,T,lcg(777),(t,route,c)=>hist.push({t,route:route.slice(),c}));
  /* opening animation */
  (function(){
    const root=$('#c5anim');root.append(legend([[PINK,'current route'],[YEL,'cost (route length)']]));
    const box=el('div');box.style.cssText='width:100%;max-width:30rem';root.append(box);const o=out();
    const W=420,mapS=320,cy0=364,ch=110,cx0=46,cw=W-cx0-30,cmax=Math.ceil(hist[0].c),cmin=Math.floor(hist[hist.length-1].c*0.9);
    const CX=t=>cx0+t/T*cw,CY=c=>cy0+ch-(c-cmin)/(cmax-cmin)*ch;
    let curve='';hist.forEach((h,i)=>{const nx=i+1<hist.length?hist[i+1].t:T;curve+=(i?'L':'M')+CX(h.t).toFixed(1)+' '+CY(h.c).toFixed(1)+'H'+CX(nx).toFixed(1)});
    let axes=line(cx0,cy0,cx0,cy0+ch,'#888',1.3)+line(cx0,cy0+ch,cx0+cw,cy0+ch,'#888',1.3)+tx(cx0-6,CY(cmax)+4,cmax,{s:12.5,f:GRAY,a:'end'})+tx(cx0-6,CY(cmin)+4,cmin,{s:12.5,f:GRAY,a:'end'})+
      [0,2000,4000,6000,8000].map(t=>tx(CX(t),cy0+ch+17,fk(t),{s:12.5,f:GRAY})).join('')+tx(cx0+cw/2,cy0+ch+36,'iteration t',{s:13,f:GRAY})+'<path d="'+curve+'" fill="none" stroke="'+YEL+'" stroke-width="2"/>';
    const frame=t=>{let k=0;while(k+1<hist.length&&hist[k+1].t<=t)k++;const h=hist[k];
      box.innerHTML='<svg viewBox="0 0 '+W+' '+(cy0+ch+44)+'" role="img" aria-label="Greedy improving a route through 40 cities">'+'<g transform="translate('+((W-mapS)/2-14)+',0)">'+tspMap(P40,h.route,{S:mapS,w:2.2})+'</g>'+axes+
        '<circle cx="'+CX(t).toFixed(1)+'" cy="'+CY(h.c).toFixed(1)+'" r="5" fill="'+YEL+'" stroke="#000" stroke-width="1.5"/></svg>';
      o.innerHTML='Iteration <span class="num">'+fk(t)+'</span> of '+fk(T)+': '+k+' moves accepted so far, route length <span class="num">'+h.c.toFixed(3)+'</span>.'};
    root.append(o);player(root,20,p=>frame(Math.round(T*Math.pow(p/20,2))));
  })();
  /* nearest neighbour versus random-search greedy */
  (function(){
    const root=$('#c5nn'),duo=el('div','duo');root.append(legend([[ORG,'nearest neighbour'],[PINK,'random-search greedy']]),duo);
    const nn=tspNN(P40,0),cn=tspCost(P40,nn);
    cell(duo,'Nearest neighbour from city 0',tspMap(P40,nn,{c:ORG,ring:0}),328,328,'Nearest neighbour route','Length <b>'+cn.toFixed(2)+'</b>.');
    cell(duo,'Random-search greedy',tspMap(P40,run40.route),328,328,'Greedy route','Length <b>'+run40.c.toFixed(2)+'</b>.');
  })();
  /* a route as a permutation */
  (function(){
    const route=[3,0,4,1,5,2],n=6,W=560,H=400,ax=150,cw=44,pts=[];route.forEach((v,k)=>{const a=(210-60*k)*Math.PI/180;pts[v]=[0.5+0.42*Math.cos(a),0.5+0.42*Math.sin(a)]});let s=arrowM('c5p',PINK);
    s+=tx(ax-14,30,'position',{s:12.5,f:GRAY,a:'end'})+mono(ax-14,58,'route',{s:14,a:'end',f:'#fff'});
    route.forEach((v,i)=>{s+=tx(ax+i*cw+cw/2,30,i,{s:12.5,f:GRAY})+rect(ax+i*cw,38,cw,30,'rgba(220,117,205,.16)','#555')+tx(ax+i*cw+cw/2,58,v,{s:16,f:PINK,w:600})});
    const X=v=>W/2+(pts[v][0]-0.5)*330,Y=v=>244+(0.5-pts[v][1])*290;
    for(let e=0;e<n;e++){const a=route[e],b=route[(e+1)%n],x1=X(a),y1=Y(a),x2=X(b),y2=Y(b),L_=Math.hypot(x2-x1,y2-y1);
      s+=line(x1,y1,(x2-(x2-x1)/L_*16).toFixed(1),(y2-(y2-y1)/L_*16).toFixed(1),PINK,2.4,' marker-end="url(#c5p)"'+(e===n-1?' stroke-dasharray="6 5"':''));
      const mx=(x1+x2)/2,my=(y1+y2)/2,ox=mx-W/2,oy=my-244,ol=Math.hypot(ox,oy);s+=lbl((mx+ox/ol*24).toFixed(1),(my+oy/ol*24+5).toFixed(1),'e = '+e,'#bbb',{s:13})}
    pts.forEach((p,v)=>{s+='<circle cx="'+X(v).toFixed(1)+'" cy="'+Y(v).toFixed(1)+'" r="13" fill="#111" stroke="#fff" stroke-width="1.8"/>'+tx(X(v).toFixed(1),(Y(v)+5).toFixed(1),v,{s:14,f:'#fff',w:600})});
    svgBox($('#c5perm'),W,H,s,'A route as a permutation of six cities, with edges numbered','36rem');
  })();
  /* the swap-paths move on a small route with a crossing */
  (function(){
    const root=$('#c5swap'),duo=el('div','duo');root.append(legend([[RED,'removed edges'],[TEAL,'new edges'],[ORG,'reversed block','box']]),duo);
    const n=10,pts=[];for(let k=0;k<n;k++){const a=Math.PI/2-2*Math.PI*k/n,rr=k%2?0.42:0.38;pts.push([0.5+rr*Math.cos(a),0.5+rr*Math.sin(a)])}
    const before=[0,1,5,4,3,2,6,7,8,9],e1=1,e2=5,after=before.slice();after.splice(e1+1,e2-e1,...before.slice(e1+1,e2+1).reverse());
    const W=320,H=410,S=250,m=35,X=v=>m+pts[v][0]*S,Y=v=>m+(1-pts[v][1])*S;
    const panel=(route,old)=>{let s='';const oldE=[[before[e1],before[e1+1]],[before[e2],before[(e2+1)%n]]],newE=[[before[e1],before[e2]],[before[e1+1],before[(e2+1)%n]]];
      const isE=(a,b,L)=>L.some(([p,q])=>(p===a&&q===b)||(p===b&&q===a));
      for(let e=0;e<n;e++){const a=route[e],b=route[(e+1)%n],c=old&&isE(a,b,oldE)?RED:!old&&isE(a,b,newE)?TEAL:'#777';s+=line(X(a).toFixed(1),Y(a).toFixed(1),X(b).toFixed(1),Y(b).toFixed(1),c,c==='#777'?1.8:3.2)}
      const nm={};nm[before[e1]]='i';nm[before[e1+1]]='j';nm[before[e2]]='l';nm[before[(e2+1)%n]]='k';
      pts.forEach((p,v)=>{s+='<circle cx="'+X(v).toFixed(1)+'" cy="'+Y(v).toFixed(1)+'" r="11" fill="#111" stroke="#ddd" stroke-width="1.5"/>'+tx(X(v).toFixed(1),(Y(v)+4.5).toFixed(1),v,{s:12.5,f:'#fff'});
        if(nm[v]){const dx=(p[0]-0.5)*44,dy=-(p[1]-0.5)*44;s+=lbl((X(v)+dx).toFixed(1),(Y(v)+dy+5).toFixed(1),nm[v],'#fff',{s:15,w:600})}});
      const ay=338,cw=28,ax=(W-n*cw)/2;
      route.forEach((v,i)=>{const rev=i>e1&&i<=e2;s+=rect(ax+i*cw,ay,cw,28,rev?'rgba(255,134,47,.25)':'#0d0d0d',rev?ORG:'#555')+tx(ax+i*cw+cw/2,ay+19,v,{s:13.5,f:rev?ORG:'#eee'})+tx(ax+i*cw+cw/2,ay-6,i,{s:12.5,f:GRAY})});
      s+=tx(W/2,ay+50,old?'edges e1 = 1 and e2 = 5 marked':'positions 2 to 5 reversed',{s:13,f:GRAY});return s};
    cell(duo,'Before: route has a crossing',panel(before,true),W,H,'Route before the move','Old edges i → j and l → k (red).');
    cell(duo,'After: route[2:6] = route[5:1:-1]',panel(after,false),W,H,'Route after the move','New edges i → l and j → k (teal): the crossing is gone.');
  })();
  /* the distance matrix */
  (function(){
    const root=$('#c5dist'),duo=el('div','duo');root.append(duo);
    const P=tspMake(8,909),W=330,S=270,m=28;let s=rect(m,m,S,S,'none','#333');
    for(let i=0;i<8;i++){const x=m+P.x[i]*S,y=m+S-P.y[i]*S;s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="11" fill="#111" stroke="#fff" stroke-width="1.6"/>'+tx(x.toFixed(1),(y+4.5).toFixed(1),i,{s:12.5,f:'#fff'})}
    cell(duo,'Eight cities',s,W,W,'Eight random cities','Coordinates uniform in the unit square.');
    const cw=38,gx=32,gy=28,mx=Math.max(...P.d.map(r=>Math.max(...r)));let t='';
    for(let i=0;i<8;i++){t+=tx(gx-8,gy+i*cw+cw/2+4.5,i,{s:12.5,f:GRAY,a:'end'})+tx(gx+i*cw+cw/2,gy-8,i,{s:12.5,f:GRAY});
      for(let j=0;j<8;j++){const v=P.d[i][j],a=(v/mx);t+=rect(gx+j*cw,gy+i*cw,cw,cw,'rgba(88,196,221,'+(0.08+0.8*a).toFixed(2)+')','#222')+tx(gx+j*cw+cw/2,gy+i*cw+cw/2+4.5,v.toFixed(2).replace(/^0/,''),{s:12.5,f:a>0.55?'#000':'#fff'})}}
    cell(duo,'dist[i, j]',t,346,346,'Symmetric distance matrix with zero diagonal','Symmetric, zero diagonal. Values shown without the leading 0.');
  })();
  /* random restarts: 100 cities, 30 runs of 50,000 iterations */
  (function(){
    const root=$('#c5restart'),duo=el('div','duo');root.append(legend([[PINK,'best restart','box'],[BLUE,'other restarts','box']]),duo);
    const P=tspMake(100,456329),r=lcg(1282323),res=[];for(let k=0;k<30;k++)res.push(tspGreedy(P,50000,r));
    const best=res.reduce((a,b)=>b.c<a.c?b:a),cs=res.map(x=>x.c).sort((a,b)=>a-b);
    cell(duo,'Best of 30 restarts',tspMap(P,best.route,{r:2.6}),328,328,'Best route of 30 restarts on 100 cities','Length <b>'+best.c.toFixed(2)+'</b>.');
    const W=330,H=328,L0=48,B0=280,T0=16,lo=Math.floor(cs[0]*10)/10-0.1,hi=Math.ceil(cs[29]*10)/10+0.05,Y=v=>B0-(v-lo)/(hi-lo)*(B0-T0);let s='';
    const step=(hi-lo)>1?0.2:0.1;for(let v=Math.ceil(lo/step)*step;v<=hi+1e-9;v+=step)s+=line(L0,Y(v),W-8,Y(v),'#1e1e1e',1)+tx(L0-6,Y(v)+4.5,v.toFixed(1),{s:12.5,f:GRAY,a:'end'});
    cs.forEach((c,k)=>{const x=L0+8+k*9.2;s+='<circle cx="'+x.toFixed(1)+'" cy="'+Y(c).toFixed(1)+'" r="3.6" fill="'+(k===0?PINK:BLUE)+'"/>'});
    s+=line(L0,B0,W-8,B0,'#888',1.3)+tx((L0+W)/2,B0+22,'30 restarts, sorted by final cost',{s:13,f:GRAY})+tx(14,(T0+B0)/2,'final cost',{s:13,f:GRAY,x:' transform="rotate(-90 14 '+(T0+B0)/2+')"'});
    cell(duo,'Final cost of each restart',s,W,H,'Final costs of 30 restarts, sorted','From <b>'+cs[0].toFixed(2)+'</b> to <b>'+cs[29].toFixed(2)+'</b>.');
  })();
};
QZ['5a']=()=>[
  {q:'How many different routes does a TSP with 6 cities have, counting a loop once whatever its starting city and direction?',
   o:['720','60','120','36'],a:1,
   e:'6! = 720 orderings, divided by 6 possible starting cities and 2 directions: 720 / 12 = 60.',
   h:'Count the orderings, then divide out the choices that describe the same loop.'}
];
QZ['5b']=()=>[
  {q:'<code>route = np.array([3, 0, 4, 1, 5, 2])</code>, so <code>n = 6</code>. Which two cities does edge <code>e = 5</code> join?',
   o:['2 and 3','5 and 2','2 and nothing: it is the last city','1 and 5'],a:0,
   e:'Edge e joins <code>route[e]</code> and <code>route[(e+1) % n]</code>: <code>route[5]</code> = 2 and <code>route[6 % 6]</code> = <code>route[0]</code> = 3. It is the comeback edge.',
   h:'Apply the formula with the modulus: what is (5 + 1) % 6?'}
];
QZ['5c']=()=>[
  {q:'<code>route = [0, 1, 2, 3, 4, 5, 6, 7]</code> and the move is (e1, e2) = (2, 6). What is <code>route</code> after <code>route[e1+1:e2+1] = route[e2:e1:-1]</code>?',
   o:['[0, 1, 6, 5, 4, 3, 2, 7]','[0, 1, 2, 6, 5, 4, 3, 7]','[0, 1, 2, 3, 6, 5, 4, 7]','[7, 6, 5, 4, 3, 2, 1, 0]'],a:1,
   e:'Positions 3 to 6 receive <code>route[6:2:-1]</code> = [6, 5, 4, 3]. Positions 0 to 2 and 7 are untouched: [0, 1, 2, 6, 5, 4, 3, 7].',
   h:'The slice on the left covers positions e1+1 to e2. The one on the right reads from e2 down to e1+1.'}
];
QZ['5d']=()=>[
  {q:'For a proposed move, the four distances are d(c11, c12) = 0.40, d(c21, c22) = 0.35 (the old edges), d(c11, c21) = 0.30 and d(c12, c22) = 0.50 (the new edges). What does greedy do?',
   o:['Accepts: Δc = −0.05','Rejects: Δc = +0.05','Accepts: Δc = +0.05','Rejects: Δc = −0.05'],a:1,
   e:'Δc = (0.30 + 0.50) − (0.40 + 0.35) = 0.80 − 0.75 = +0.05 &gt; 0: the route would get longer, so the move is rejected.',
   h:'New edges minus old edges; greedy accepts only when the result is ≤ 0.'}
];
QZ['5']=()=>[
  {q:'With n = 10 cities, the code draws e1 = 0 and e2 = 9. Why is the pair rejected?',
   o:['Because e1 must be positive','Because e2 is out of range','Because edges 9 and 0 are adjacent: they share the first city of the route','Because e2 − e1 is odd'],a:2,
   e:'Edge 9 joins <code>route[9]</code> to <code>route[0]</code>, and edge 0 starts at <code>route[0]</code>. The test <code>(e2+1) % n != e1</code> catches it: (9 + 1) % 10 = 0.',
   h:'Which city does edge n − 1 end at?'},
  {q:'Why does the efficient delta-cost not need to look at the reversed block of the route?',
   o:['Because the block is always short','Because distances are symmetric, so walking the block backwards gives the same length','Because the block is recomputed later in accept_move','Because the cost of the block is stored in the header'],a:1,
   e:'The block keeps the same edges, only traversed in the opposite direction, and d<sub>ij</sub> = d<sub>ji</sub>. Only the 4 edges at its two ends change.',
   h:'Compare the edges inside the block before and after the move.'},
  {q:'<code>x.shape</code> is <code>(n,)</code> and <code>xT = x.reshape((n,1))</code>. What is the shape of <code>xT - x</code>, and what is its element [i, j]?',
   o:['(n,), the element x<sub>i</sub> − x<sub>i</sub> = 0','(n, n), the element x<sub>j</sub> − x<sub>i</sub>','(n, 1), the element x<sub>i</sub> − x<sub>0</sub>','(n, n), the element x<sub>i</sub> − x<sub>j</sub>'],a:3,
   e:'(n, 1) with (n,) broadcasts to (n, n). Row i comes from xT (value x<sub>i</sub> repeated along the row), column j from x (value x<sub>j</sub>): element x<sub>i</sub> − x<sub>j</sub>.',
   h:'Recall lesson 3: which operand varies along the rows and which along the columns?'},
  {q:'Which statement about the nearest neighbour heuristic for the TSP is true, according to the slides?',
   o:['It is a partial buildup greedy: from the last chosen city it always goes to the closest unvisited one, and it works awfully','It always finds the optimal route','It is the random-search greedy with the swap-paths move','It needs the delta-cost to be O(1)'],a:0,
   e:'It builds the route one city at a time choosing the cheapest next step, with no way to undo early choices; the slides judge it very poor.',
   h:'Which of the two greedy families builds a configuration piece by piece?'},
  {q:'In the greedy loop, why does <code>c = c + delta_c</code> replace a call to <code>cost</code> after each accepted move?',
   o:['Because cost is wrong for long routes','Because delta_c is exact and O(1), while recomputing the cost from scratch is O(n)','Because the cost never changes','Because cost can only be called once'],a:1,
   e:'The delta-cost already gives the exact change, so the running cost stays correct without an O(n) recomputation.',
   h:'Compare the work done by the two expressions.'},
  {q:'The variable <code>best_c</code> starts at <code>np.inf</code>. Why?',
   o:['So that the first restart\'s cost is always stored as the best so far','Because costs are infinite at the start','To make the loop run forever','Because np.inf is the cost of a random route'],a:0,
   e:'Any real cost is smaller than infinity, so the test <code>c &lt; best_c</code> succeeds on the first restart and the best is initialized correctly.',
   h:'What happens to the comparison <code>c &lt; best_c</code> the first time it runs?'}
];

/* Lesson 6: a generic optimizer, in-place changes, shallow and deep copies, fair moves, Latin squares */
INIT[6]=function(){
  codeHL($('#lezione-6'));
  const BBG='rgba(88,196,221,.14)',PBG='rgba(220,117,205,.2)',GBG='rgba(131,193,103,.22)',RBG='rgba(252,98,85,.22)';
  const arr=(x,y,vals,o)=>{o=o||{};const cw=o.cw||30;let s='';vals.forEach((v,i)=>{s+=rect(x+i*cw,y,cw,28,o.bg||BBG,o.st||'#555')+tx(x+i*cw+cw/2,y+19,v,{s:14,f:o.f||'#eee'})});return s};
  const name=(x,y,t,c)=>rect(x,y,96,28,'#141414',c||'#888')+mono(x+48,y+19,t,{s:13.5,a:'middle',f:'#fff'});
  const curve=(x1,y1,x2,y2,c,id,dash)=>'<path d="M'+x1+' '+y1+'C'+(x1+40)+' '+y1+' '+(x2-40)+' '+y2+' '+(x2-6)+' '+y2+'" fill="none" stroke="'+c+'" stroke-width="2"'+(dash?' stroke-dasharray="4 4"':'')+' marker-end="url(#'+id+')"/>';
  /* two names, one array */
  (function(){
    const root=$('#c6alias'),trio=el('div','trio');root.append(legend([[PINK,'name refers to'],[BLUE,'array data','box'],[ORG,'value written','box']]),trio);
    const W=290,H=190;
    const panel=(k,id)=>{let s=arrowM(id,PINK)+arrowM(id+'g','#666');
      s+=name(6,30,'self.route',PINK)+name(6,110,'route',PINK);
      const A=k===1?[7,7,7,7]:[3,0,2,1];s+=arr(170,66,A,{bg:k===1?'rgba(255,134,47,.22)':BBG,st:k===1?ORG:'#555',f:k===1?ORG:'#eee',cw:28});
      s+=curve(102,44,170,80,PINK,id);
      if(k===2){s+=arr(170,146,[9,9,9,9],{cw:28})+curve(102,124,170,160,PINK,id)+curve(102,124,170,86,'#666',id+'g',true)}
      else s+=curve(102,124,170,84,PINK,id);
      return s};
    cell(trio,'route = self.route',panel(0,'c6a1'),W,H,'Two names refer to the same array','One array, two names.');
    cell(trio,'route[:] = 7',panel(1,'c6a2'),W,H,'Writing through route changes the shared array','The shared data change: <code>self.route</code> sees 7s.');
    cell(trio,'route = np.full(4, 9)',panel(2,'c6a3'),W,H,'Rebinding route leaves self.route unchanged','Only the name moves: <code>self.route</code> is unchanged.');
  })();
  /* three ways to save the best object */
  (function(){
    const root=$('#c6copy'),trio=el('div','trio');root.append(legend([[PINK,'refers to'],[RED,'saved route overwritten','box'],[GRN,'saved route intact','box']]),trio);
    const W=290,H=260;
    const obj=(x,y,t,c)=>rect(x,y,104,58,'#141414',c)+mono(x+52,y+18,t,{s:13,a:'middle',f:c})+mono(x+12,y+44,'.route',{s:13,f:'#bbb'})+'<circle cx="'+(x+88)+'" cy="'+(y+40)+'" r="4" fill="'+PINK+'"/>';
    const panel=(k,id)=>{let s=arrowM(id,PINK);
      s+=name(4,18,'probl','#888')+name(4,206,'best_probl','#888');
      const newR=[5,2,0,4,1,3],oldR=[1,3,5,0,2,4];
      if(k===0){s+=obj(132,96,'TSP object','#bbb')+curve(100,32,132,112,PINK,id)+curve(100,220,132,126,PINK,id)+arr(132,186,newR,{cw:26,bg:RBG,st:RED,f:RED})+curve(220,136,200,186,PINK,id)}
      else{s+=obj(132,14,'TSP object','#bbb')+obj(132,126,k===1?'shallow copy':'deep copy','#bbb')+curve(100,32,132,30,PINK,id)+curve(100,220,132,146,PINK,id);
        s+=arr(132,82,newR,{cw:26,bg:k===1?RBG:BBG,st:k===1?RED:'#555',f:k===1?RED:'#eee'});
        s+=curve(220,54,214,82,PINK,id);
        if(k===1)s+='<path d="M220 166C262 166 262 116 238 112" fill="none" stroke="'+PINK+'" stroke-width="2" marker-end="url(#'+id+')"/>';
        else{s+=arr(132,200,oldR,{cw:26,bg:GBG,st:GRN,f:GRN})+curve(220,166,214,200,PINK,id)}}
      return s};
    cell(trio,'best_probl = probl',panel(0,'c6c1'),W,H,'No copy: one object with two names','<span class="bad">Lost:</span> one object, overwritten by the next restart.');
    cell(trio,'copy.copy(probl)',panel(1,'c6c2'),W,H,'Shallow copy shares the route array','<span class="bad">Lost:</span> two objects, one shared route.');
    cell(trio,'copy.deepcopy(probl)',panel(2,'c6c3'),W,H,'Deep copy owns its route','<span class="ok">Safe:</span> the copy has its own route.');
  })();
  /* moves without rejection: the ring of edges */
  (function(){
    const root=$('#c6ring');root.append(legend([[RED,'invalid partner for e1','box'],[TEAL,'valid e2, one per value of r','box']]));
    const n=10,e1=8,W=420,H=410,cx=210,cy=180,R=140,ang=k=>(-90+k*36)*Math.PI/180;let s=arrowM('c6r','#888');
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#333" stroke-width="2"/>';
    for(let k=0;k<n;k++){const bad=k===e1||k===(e1+1)%n||k===(e1+n-1)%n,x=cx+R*Math.cos(ang(k)),y=cy+R*Math.sin(ang(k));
      s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="17" fill="'+(bad?RBG:'rgba(92,208,179,.2)')+'" stroke="'+(bad?RED:TEAL)+'" stroke-width="2.2"/>'+tx(x.toFixed(1),(y+5).toFixed(1),k,{s:15,f:'#fff',w:600});
      if(!bad){const r=(k-e1-2+2*n)%n,ix=cx+(R-84)*Math.cos(ang(k)),iy=cy+(R-84)*Math.sin(ang(k)),sx=cx+(R-62)*Math.cos(ang(k)),sy=cy+(R-62)*Math.sin(ang(k));
        s+=line(sx.toFixed(1),sy.toFixed(1),(cx+(R-22)*Math.cos(ang(k))).toFixed(1),(cy+(R-22)*Math.sin(ang(k))).toFixed(1),'#666',1.5,' marker-end="url(#c6r)"')+lbl(ix.toFixed(1),(iy+5).toFixed(1),'r = '+r,TEAL,{s:13})}}
    s+=tx(cx,cy+6,'e1 = 8',{s:16,f:'#fff',w:600})+mono(cx,cy+R+46,'e2 = (e1 + 2 + r) % 10',{s:14,a:'middle',f:'#bbb'});
    svgBox(root,W,H,s,'Ring of ten edges: the seven valid partners of edge 8, one for each random value','28rem');
  })();
  /* exercise 2: exact pair probabilities */
  (function(){
    const root=$('#c6wrong'),duo=el('div','duo');root.append(legend([[PINK,'probability of the pair (brighter = more likely)','box']]),duo);
    const n=10,p1=(i,j)=>i<j?2/(n*n-n):0,p2=(i,j)=>i<j&&i<n-1?1/(n-1)/(n-1-i):0,mx=p2(n-2,n-1),cw=30,gx=30,gy=26,W=gx+n*cw+8;
    const panel=f=>{let s='';for(let i=0;i<n;i++){s+=tx(gx-7,gy+i*cw+cw/2+4.5,i,{s:12.5,f:GRAY,a:'end'});
      for(let j=0;j<n;j++){const p=f(i,j);s+=rect(gx+j*cw,gy+i*cw,cw,cw,p?'rgba(220,117,205,'+(0.06+0.9*p/mx).toFixed(3)+')':'#0b0b0b','#1e1e1e');
        if(p&&(j===n-1||(i===0&&j===1)))s+=tx(gx+j*cw+cw/2,gy+i*cw+cw/2+4.5,Math.round(p*1000)/10,{s:12,f:p/mx>0.55?'#000':'#fff'})}}
      for(let j=0;j<n;j++)s+=tx(gx+j*cw+cw/2,gy-8,j,{s:12.5,f:GRAY});
      s+=tx(gx+n*cw/2,gy+n*cw+22,'e2 (columns), e1 (rows); numbers in %',{s:12.5,f:GRAY});return s};
    cell(duo,'Draw, reject, sort (correct)',panel(p1),W,gy+n*cw+30,'Uniform probability over all valid pairs','Every pair: <b>2.2%</b>. Uniform.');
    cell(duo,'randint(n-1), then randint(e1+1, n)',panel(p2),W,gy+n*cw+30,'Biased probabilities: large e1 pairs are favoured','From <b>1.2%</b> (row 0) to <b>11.1%</b> (pair 8, 9).');
  })();
  /* Latin squares: the exercise's example and two cost functions for a row */
  (function(){
    const root=$('#c6latin'),duo=el('div','duo');root.append(legend([[GRN,'row or column valid','box'],[RED,'violates the rule','box']]),duo);
    const T=[[0,1,2],[1,2,2],[1,0,2]],n=3,cw=46,gx=86,gy=30,ok=a=>new Set(a).size===a.length;
    let s='';const rows=T.map(ok),cols=[0,1,2].map(j=>ok(T.map(r=>r[j])));
    T.forEach((r,i)=>r.forEach((v,j)=>{s+=rect(gx+j*cw,gy+i*cw,cw,cw,!rows[i]||!cols[j]?'rgba(252,98,85,.28)':'#0d0d0d','#555')+tx(gx+j*cw+cw/2,gy+i*cw+cw/2+6,v,{s:18,f:'#fff'})}));
    rows.forEach((o,i)=>{s+=tx(gx+n*cw+18,gy+i*cw+cw/2+6,o?'✓':'✕',{s:18,f:o?GRN:RED,w:600})});
    cols.forEach((o,j)=>{s+=tx(gx+j*cw+cw/2,gy+n*cw+24,o?'✓':'✕',{s:18,f:o?GRN:RED,w:600})});
    [0,1,2].forEach(i=>{s+=tx(gx-12,gy+i*cw+cw/2+5,'row '+i,{s:12.5,f:GRAY,a:'end'})});
    const cost=rows.filter(o=>!o).length+cols.filter(o=>!o).length;
    s+=tx(gx+n*cw/2,gy+n*cw+56,'cost = '+cost,{s:16,f:YEL,w:600});
    cell(duo,'Cost: rows and columns that violate',s,300,250,'A 3 by 3 table with cost 3','Row 1 and columns 0 and 2: cost <b>'+cost+'</b>.');
    const R=[[0,0,0,0,0],[0,4,2,1,1]],c1=a=>a.length!==new Set(a).size?1:0,c3=a=>a.length-new Set(a).size;
    let t=tx(150,24,'exercises 4, 5',{s:12.5,f:GRAY})+tx(230,24,'exercise 6',{s:12.5,f:GRAY});
    R.forEach((r,k)=>{const y=42+k*86;r.forEach((v,j)=>{t+=rect(10+j*24,y,24,30,'#0d0d0d','#555')+tx(22+j*24,y+20,v,{s:14,f:'#fff'})});
      t+=tx(150,y+21,c1(r),{s:18,f:YEL,w:600})+tx(230,y+21,c3(r),{s:18,f:YEL,w:600})+tx(70,y+50,k?'almost correct':'completely wrong',{s:12.5,f:GRAY})});
    t+=tx(150,224,'1 if wrong',{s:12.5,f:GRAY})+tx(230,224,'n − distinct',{s:12.5,f:GRAY});
    cell(duo,'Two costs for one row (n = 5)',t,280,236,'Two rows of length 5 under two cost functions','The refined cost tells them apart: <b>4</b> versus <b>1</b>.');
  })();
};
QZ['6a']=()=>[
  {q:'You write a new class for a different problem and want to use the course\'s <code>greedy</code> unchanged. What must the class provide?',
   o:['A subclass of TSP','A route attribute and a dist matrix','The methods init_config, cost, propose_move, compute_delta_cost, accept_move and copy (display is optional)','A function called greedy'],a:2,
   e:'The optimizer only calls these methods, so any object that implements them, with the same meaning, can be optimized. Nothing about routes or distances is required.',
   h:'Read which calls appear inside the greedy loop.'}
];
QZ['6b']=()=>[
  {q:'Inside a method: <code>route = self.route</code>, then <code>route = np.random.permutation(self.n)</code>. What happens to <code>self.route</code>?',
   o:['It is unchanged: the second line only gives the name route a new array','It becomes the new permutation','It is deleted','It becomes a view of the new permutation'],a:0,
   e:'Assigning to a name rebinds the name. To change the shared data you must write into it, as <code>init_config</code> does with <code>self.route[:] = ...</code>.',
   h:'Is the second line writing into an array, or giving a name a new value?'}
];
QZ['6c']=()=>[
  {q:'Why would <code>best_probl = copy.copy(probl)</code> (a shallow copy) still lose the best route?',
   o:['Because copy.copy only copies numbers','Because the copy and the original share the same route array, which the next restart overwrites in place','Because shallow copies are read-only','Because copy.copy returns the same object'],a:1,
   e:'A shallow copy is a new object whose attributes refer to the same values; its <code>route</code> is the very array that <code>init_config</code> and <code>accept_move</code> modify in place.',
   h:'Which attributes are duplicated by a shallow copy, and which are only shared?'}
];
QZ['6d']=()=>[
  {q:'With n = 10, the line <code>e2 = (e1 + 2 + np.random.randint(n-3)) % n</code> is run with <code>e1 = 8</code>. Which values can e2 take?',
   o:['0 to 9 except 8','10 to 16','2 to 8','0 to 6'],a:3,
   e:'<code>np.random.randint(7)</code> gives 0 to 6, so e1 + 2 + that is 10 to 16, and modulo 10 that is 0 to 6. The excluded values are 7, 8 and 9: e1 itself and its two neighbours on the ring.',
   h:'Find the smallest and largest value before the modulus is applied.'}
];
QZ['6e']=()=>[
  {q:'Exercise 5 starts from a table whose columns are all 0, 1, …, n−1 in order. What is its cost (rows plus columns that violate the rule), for n &gt; 1?',
   o:['0','2n','n','1'],a:2,
   e:'Every column is valid. Each row repeats one value n times, so every row is wrong: cost n, one per row.',
   h:'Write the table for n = 3 and check rows and columns separately.'}
];
QZ['6']=()=>[
  {q:'Exercise 3: the move swaps two cities that are <em>not</em> adjacent along the route, say the route goes … a, i, b … c, j, d …. How many edges change length in the delta-cost?',
   o:['2','4','6','All n'],a:1,
   e:'The edges (a, i), (i, b), (c, j) and (j, d) are replaced by (a, j), (j, b), (c, i) and (i, d): four edges out, four in. If i and j are adjacent the edge between them survives, which is one of the special cases the exercise warns about.',
   h:'Write the route around each of the two cities before and after the swap, and compare the edges.'},
  {q:'Why does version 4 make <code>propose_move</code> return a tuple <code>(e1, e2)</code> instead of a new route?',
   o:['Because tuples are faster to print','Because most proposals are rejected, and encoding a move is O(1) while building a new route is O(n)','Because routes cannot be returned from methods','Because the tuple is the new route'],a:1,
   e:'The move is evaluated by compute_delta_cost before anything is changed; the O(n) work of accept_move is paid only for accepted moves.',
   h:'Compare the work spent on a rejected proposal in the two designs.'},
  {q:'What does the <code>debug_delta_cost</code> option check?',
   o:['That the cost is positive','That the move is valid','That the current cost plus delta_c equals the cost of a copy on which the move was really accepted','That copy() returns a deep copy'],a:2,
   e:'It applies the move to a copy and compares the cost from scratch with c + delta_c, within 1e-10. It tests the fast formula against the slow, obvious one.',
   h:'Read the assert line in the code.'},
  {q:'<code>a = np.zeros(3)</code>; <code>b = a</code>; <code>b[0] = 5</code>; <code>b = np.ones(3)</code>. What is <code>a</code>?',
   o:['[0, 0, 0]','[5, 0, 0]','[1, 1, 1]','[5, 1, 1]'],a:1,
   e:'<code>b[0] = 5</code> writes into the array that both names share, so a[0] becomes 5. Then <code>b = np.ones(3)</code> only moves the name b; a is left as [5, 0, 0].',
   h:'Separate the line that writes into an array from the line that rebinds a name.'},
  {q:'In exercise 2\'s shortcut, <code>e1 = np.random.randint(n-1)</code> and <code>e2 = np.random.randint(e1+1, n)</code>, with n = 10. What is the probability of the pair (8, 9)?',
   o:['1/9, about 11%','1/45, about 2.2%','1/90','1/10'],a:0,
   e:'e1 = 8 has probability 1/9; then e2 must be drawn from {9} only, probability 1. So 1/9 ≈ 11.1%, five times the fair 1/45.',
   h:'Multiply the probability of e1 = 8 by the probability of e2 = 9 given e1 = 8.'},
  {q:'Exercise 6 changes the cost of a row from "1 if wrong" to "n minus the number of distinct values". What is the cost of the row [0, 4, 2, 1, 1] (n = 5) under the new rule?',
   o:['0','4','1','2'],a:2,
   e:'Its distinct values are 0, 1, 2, 4: four of them, so the cost is 5 − 4 = 1. The row [0, 0, 0, 0, 0] costs 5 − 1 = 4.',
   h:'Count the distinct values and subtract from n.'},
  {q:'According to the exercise sheet, what made the Latin square solver dramatically better in exercises 5 and 6?',
   o:['More iterations and more restarts','A faster computer','Changing the greedy loop','A smaller search space with moves that keep columns valid, and a cost that measures how wrong a row is'],a:3,
   e:'The loop never changed. Exercise 5 changed the representation and the moves, exercise 6 the cost function: the sheet calls this the importance of choosing a suitable representation, moves and cost.',
   h:'Which parts of the code were modified between exercises 4, 5 and 6?'}
];

/* Lesson 7: random walks, Markov chains, transition matrix, stationary distribution */
(function(){
STELLE[7]=['raggio','griglia','ago','memoria','acqua','toro','cella','accordo','lungo','sfida|cp|riposo'];
/* the three-tank chain: Q[j][i] = probability of going from i to j; stationary distribution 1/7, 2/7, 4/7 */
const Q3=[[.5,.25,0],[.5,.25,.25],[0,.5,.75]],PI3=[1/7,2/7,4/7];
const passo=(Q,p)=>Q.map(r=>r.reduce((a,q,i)=>a+q*p[i],0));
/* three tanks with their roads: level p, drops in flight (u from 0 to 1) */
function vasche(Q,p,u,opt){opt=opt||{};const X=[70,280,490],w=100,yb=250,hh=150;let s='';const C=i=>X[i]+w/2;
  const vie=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j&&Q[j][i]>0)vie.push([i,j,Q[j][i]]);
  const geo=(i,j)=>{const su=i<j,lung=Math.abs(i-j)>1,y=su?82:264,k=.26,x1=C(i)+(su?18:-18),x2=C(j)+(su?-18:18);return {x1,x2,y,cy:su?y-Math.abs(x2-x1)*k:y+Math.abs(x2-x1)*k}};
  vie.forEach(([i,j,q])=>{const g=geo(i,j);s+=freccia(g.x1,g.y,g.x2,g.y,{c:'#6f7a82',w:2,k:.26,t:fe(q,2),tc:'#fff',ts:15,td:13})});
  for(let i=0;i<3;i++){const h=clamp(p[i],0,1)*hh;s+=rect(X[i],yb-hh,w,hh,'#0b1114','#56636b',' rx="8"')+rect(X[i]+2,(yb-h).toFixed(1),w-4,Math.max(0,h-2).toFixed(1),TEAL,null,' rx="6" fill-opacity=".78"')+lbl(C(i),yb-hh/2+7,p[i].toFixed(3),'#fff',{s:19,w:600});
    s+=tx(X[i]+w-14,yb-hh+22,i+1,{s:15,f:'#9fb0b8',w:600});if(Q[i][i]>0)s+=tx(X[i]+w+8,yb-14,'stays',{s:12.5,f:GRAY,a:'start'})+tx(X[i]+w+8,yb+4,fe(Q[i][i],2),{s:15,f:'#fff',a:'start'})}
  if(u>0&&u<1)vie.forEach(([i,j,q])=>{const g=geo(i,j),m=q*opt.da[i];if(m<.003)return;const n=Math.max(1,Math.round(m*22));for(let k=0;k<n;k++){const t=clamp(u*1.5-k/n*.5,0,1);if(t<=0||t>=1)continue;const a=(1-t)*(1-t),b=2*t*(1-t),c=t*t,mx=(g.x1+g.x2)/2;s+=punto(a*g.x1+b*mx+c*g.x2,a*g.y+b*g.cy+c*g.y,4.4,TEAL)}});
  return s}
/* five-state random chain, as in the lecture's transition_matrix */
const Q5=(()=>{const r=seme(51),A=Array.from({length:5},()=>Array.from({length:5},()=>r()));for(let i=0;i<5;i++){const t=A.reduce((a,R)=>a+R[i],0);A.forEach(R=>{R[i]/=t})}return A})();
const P5=[[1,0,0,0,0],[0,0,0,0,1],[.2,.2,.2,.2,.2],[0,.7,0,.3,0]];
INIT[7]=function(){
  codeHL($('#lezione-7'));
  /* the crowd */
  (function(){
    const h=$('#c7walk'),D=[[0,1],[0,-1],[1,0],[-1,0]],M=30,W=520,c=8,X=v=>W/2+v*c;let n=1,t=0,P,tr,r=8;const svg=tela(W,W-20,'Random walkers on a square grid seen from above','32rem'),o=out();
    const nuovo=()=>{P=Array.from({length:n},()=>[0,0]);tr=Array.from({length:Math.min(n,10)},()=>[[0,0]]);t=0};
    const uno=()=>{P.forEach((p,k)=>{const m=D[Math.floor(Math.random()*4)];p[0]+=m[0];p[1]+=m[1];if(k<tr.length)tr[k].push([p[0],p[1]])});t++};
    const go=corsa('Walk',()=>{if(t>=100)return false;uno();draw(1);return t<100},70),st=btn('One step'),nw=btn('Start again'),rs=cur('radius of the circle',0,30,.5,r,v=>{r=v;draw(1)});
    st.onclick=()=>{go.stop();if(t<100)uno();draw(1)};nw.onclick=()=>{go.stop();nuovo();draw()};
    h.append(scelta('How many walkers?',[[1,'1'],[10,'10'],[1000,'1,000']],n,v=>{go.stop();n=v;nuovo();draw()}),svg,riga(go,st,nw),rs,o);
    const m=missione(h,'raggio','With 1,000 walkers at step 100, find the circle that holds about half of the crowd.');
    const COL=[TEAL,ORG,BLUE,PINK,YEL,GRN,PUR,RED,'#8fd3ff','#ffd27f'];
    function draw(u){let s='';for(let v=-M;v<=M;v+=2)s+=line(X(v),10,X(v),W-30,'#171717',1)+line(10,X(v)-10,W-10,X(v)-10,'#171717',1);const Y=v=>X(-v)-10;let dn=0,dd=0;
      if(n===1000){const C={};P.forEach(p=>{const k=p[0]+','+p[1];C[k]=(C[k]||0)+1});Object.keys(C).forEach(k=>{const [a,b]=k.split(',').map(Number);if(Math.abs(a)<=M&&Math.abs(b)<=M)s+=rect(X(a)-c/2,Y(b)-c/2,c,c,TEAL,null,' fill-opacity="'+Math.min(1,.22+C[k]*.13).toFixed(2)+'"')});
        s+=punto(X(0),Y(0),Math.max(.1,r*c),'none',' stroke="'+PINK+'" stroke-width="2.4" stroke-dasharray="7 5"');P.forEach(p=>{const q=Math.hypot(p[0],p[1]);dd+=q;if(q<=r)dn++})}
      else{tr.forEach((T,k)=>{s+='<path d="'+T.map((p,i)=>(i?'L':'M')+X(p[0])+' '+Y(p[1])).join('')+'" fill="none" stroke="'+COL[k]+'" stroke-width="2" stroke-opacity=".75"/>'});P.forEach((p,k)=>{s+=punto(X(p[0]),Y(p[1]),6,COL[k%10],' stroke="#000" stroke-width="1.5"');dd+=Math.hypot(p[0],p[1])})}
      s+=punto(X(0),Y(0),3,'#fff');svg.innerHTML=s;rs.hidden=n!==1000;nw.disabled=t===0;st.disabled=go.disabled=t>=100;const q=dn/n;
      o.innerHTML='Step '+num(t)+' of 100. '+(n===1?(t?'He is at ('+neg(P[0][0])+', '+neg(P[0][1])+'), '+f1(dd)+' from the start.':'He stands in the centre.')+'<br>'+(t>=100?'Start again: he will end somewhere else.':'Every step is one of four, with probability 1/4 each.'):'Average distance from the start: '+f1(dd/n)+'.<br>'+(n===10?(t>=100?'Ten paths, ten different stories.':'Ten walkers, ten colours.'):'The circle of radius '+r+' holds '+num(Math.round(q*100)+'%')+' of the crowd'+(t>=100&&Math.abs(q-.5)<=.04?': '+bene('half of it')+'. Start again and check: it hardly changes.':'.')));
      if(u)m(n===1000&&t>=100&&Math.abs(q-.5)<=.04)}
    nuovo();{const g=seme(4);for(let i=0;i<60;i++){const q=D[Math.floor(g()*4)];P[0][0]+=q[0];P[0][1]+=q[1];tr[0].push([P[0][0],P[0][1]]);t++}}draw();
  })();
  /* error of random points and of a grid */
  (function(){
    const h=$('#c7vol');let mm=1,e=2;const A=assi({W:600,H:320,x:[1,8],y:[-4.2,0],l:66,b:46}),svg=tela(600,320,'Error against number of points for random points and for a grid','38rem'),o=out(),P10=k=>'10'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.floor(k/10)].replace('⁰','')+'⁰¹²³⁴⁵⁶⁷⁸⁹'[k%10],MN='⁰¹²³⁴⁵⁶⁷⁸⁹';
    h.append(legend([[TEAL,'random points: 1/√n'],[PUR,'regular grid: 1/ᵐ√n'],[ORG,'error you want','dash']]),svg,cur('dimensions m',1,10,1,mm,v=>{mm=v;draw(1)}),o);
    const m=missione(h,'griglia','Find the smallest number of dimensions in which random points need fewer points than a grid for the same error.');
    function draw(u){let s=A.base([1,2,3,4,5,6,7,8].map(k=>[k,P10(k)]),[0,1,2,3,4].map(k=>[-k,k?'10⁻'+MN[k]:'1']),'number of points n','error');s+=A.clip(A.curva(x=>-x/2,TEAL,3.4)+A.curva(x=>-x/mm,PUR,3.4))+line(A.X(1),A.Y(-e),A.X(8),A.Y(-e),ORG,1.6,' stroke-dasharray="6 5"');
      const a=2*e,b=mm*e;[[a,TEAL],[b,PUR]].forEach(([v,c])=>{if(v<=8)s+=line(A.X(v),A.Y(-e),A.X(v),A.H-46,c,1.4,' stroke-dasharray="3 4"')+punto(A.X(v),A.Y(-e),6,c,' stroke="#000" stroke-width="2"')});svg.innerHTML=s;
      o.innerHTML='For an error of 0.01, random points need about '+kol(TEAL,P10(a))+' of them, in any dimension. A grid in '+mm+(mm===1?' dimension':' dimensions')+' needs about '+kol(PUR,P10(b))+'.<br>'+(b<a?'Here the grid is far better.':b===a?'A tie.':bene('Random points win')+' by a factor '+P10(b-a)+'.');if(u)m(mm===3)}
    draw();
  })();
  /* a function concentrated in a small disc */
  (function(){
    const h=$('#c7needle');let q=.3,pts=null,E=[];const W=600,H=430,L=280,x0_=160,y0_=12,svg=tela(W,H,'A square with a disc where the function is large, random points, and a line with the last estimates','38rem'),o=out(),b=pieno('Throw 100 points');
    b.onclick=()=>{pts=Array.from({length:100},()=>[Math.random(),Math.random()]);const k=pts.filter(p=>Math.hypot(p[0]-.62,p[1]-.4)<=q).length;E.push(k/100/(Math.PI*q*q));if(E.length>12)E.shift();draw(1,k)};
    h.append(legend([[YEL,'where the function is large','box'],['#fff','points outside','dot'],[RED,'points inside','dot'],[PINK,'exact value: 1','dash']]),svg,cur('radius of the disc',.02,.36,.01,q,v=>{q=v;pts=null;E=[];draw()},v=>v.toFixed(2)),riga(b),o);
    const m=missione(h,'ago','Make the disc so small that 100 points miss it completely.');
    function draw(u,k){let s=rect(x0_,y0_,L,L,'#0d0d0d','#777')+'<circle cx="'+(x0_+.62*L)+'" cy="'+(y0_+.4*L)+'" r="'+(q*L).toFixed(1)+'" fill="'+YEL+'" fill-opacity=".75"/>';if(pts)pts.forEach(p=>{const i=Math.hypot(p[0]-.62,p[1]-.4)<=q;s+=punto(x0_+p[0]*L,y0_+p[1]*L,i?4.6:2.6,i?RED:'#ddd',i?' stroke="#000" stroke-width="1"':'')});
      const mx=Math.max(3,...E)*1.05,X=v=>70+v/mx*470,y=352;s+=line(70,y,548,y,'#777',1.5)+line(X(1),y-22,X(1),y+22,PINK,2.4,' stroke-dasharray="5 4"');[0,1,mx>12?Math.floor(mx/5)*5:mx>4?Math.floor(mx):2].forEach(v=>{s+=tx(X(v),y+40,v,{s:13,f:GRAY})});E.forEach((v,i)=>{const z=i===E.length-1;s+=punto(X(v),y-(i%3-1)*7,z?7:5,z?ORG:'#cfcfcf',' fill-opacity="'+(z?1:.6)+'"')});s+=tx(309,y+64,'estimates of the integral',{s:13.5,f:GRAY});svg.innerHTML=s;
      const a=Math.PI*q*q*100;o.innerHTML=k===undefined?'The disc covers '+fe(a,1)+'% of the box: of 100 points, expect about '+fe(a,1)+' inside.':'Points inside: '+num(k)+'. Estimate: '+num(k)+'/100 × '+fe(1/(Math.PI*q*q),1)+' = '+(Math.abs(E[E.length-1]-1)<.25?bene(E[E.length-1].toFixed(2)):male(E[E.length-1].toFixed(2)))+'.<br>'+(k===0?'Not one point found the disc: the estimate is 0, and nothing warns you.':'The exact value is 1. Throw again and watch the spread.');if(u)m(k===0)}
    {const g=seme(7);let k=0;for(let j=0;j<4;j++){pts=Array.from({length:100},()=>[g(),g()]);k=pts.filter(p=>Math.hypot(p[0]-.62,p[1]-.4)<=q).length;E.push(k/100/(Math.PI*q*q))}draw(0,k)}
  })();
  /* is the present enough? */
  (function(){
    const h=$('#c7memo');let m;smista(h,[['The drunk walker: the state is his position on the grid.',0,'His next position depends only on the current one: four neighbours, 1/4 each.'],
      ['Cards drawn from a deck and not put back: the state is the last card drawn.',1,'You also need the cards drawn earlier, because they cannot come out again.'],
      ['A board game with one die: the state is the square you stand on.',0,'The next square is the current one plus the roll. How you got there is irrelevant.'],
      ['A walker who never steps on a corner he has already visited: the state is his position.',1,'To know which neighbours are allowed you need the whole path so far.'],
      ['The sum of all the dice rolled so far: the state is the current sum.',0,'The new sum is the old sum plus one roll. The single rolls no longer matter.']],['the present is enough','the past matters too'],{pick:'Is it a Markov chain with this state?',hint:'Ask yourself: if I erase everything but the current state, can I still say how likely each next state is?',on:(f)=>m(f)});
    m=missione(h,'memoria','Classify all five without a mistake.');
  })();
  /* the tanks */
  (function(){
    const h=$('#c7flow');let p=[1,0,0],da=p,t=0,mv=null,ini=0,fermo=false;const ST=[[1,0,0],[0,0,1],[1/3,1/3,1/3]],svg=tela(660,345,'Three tanks connected by roads; the water is probability','42rem'),o=out(),b=pieno('One step'),z=btn('Back to the start');
    const reset=()=>{if(mv)mv.stop();mv=null;p=ST[ini].slice();da=p;t=0;fermo=false;b.disabled=false;draw(0)};
    b.onclick=()=>{if(mv)return;da=p.slice();const q=passo(Q3,p);b.disabled=true;mv=moto(1000,u=>{p=da.map((v,i)=>v+(q[i]-v)*u);draw(u)},()=>{p=q;t++;mv=null;b.disabled=false;fermo=da.every((v,i)=>Math.abs(v-q[i])<.001);draw(0,1)})};z.onclick=reset;
    h.append(scelta('Where does the water start?',[[0,'all in 1'],[1,'all in 3'],[2,'one third each']],0,v=>{ini=v;reset()}),svg,riga(b,z),o);const m=missione(h,'acqua','Keep stepping until a whole step moves less than 0.001 of water in every tank.');
    function draw(u,us){svg.innerHTML=vasche(Q3,p,u,{da});if(u>0&&u<1)return;const c=[0,1,2].map(i=>fe(Q3[1][i],2)+' × '+da[i].toFixed(3)).join(' + ');
      o.innerHTML='Step '+num(t)+'. '+(t?'Tank 2 received '+c+' = '+kol(TEAL,p[1].toFixed(3))+'.':'Press the button to let one tick go by.')+'<br>'+(fermo?bene('Still water')+': the flows go on, but every tank gets back exactly what it gives.':'The three levels add up to '+(p[0]+p[1]+p[2]).toFixed(3)+'.');if(us)m(fermo)}
    draw(0);
  })();
  /* periodic boundary conditions */
  (function(){
    const h=$('#c7torus');let p=[0,0],n=0,last=null;const W=420,H=390,c=50,X=j=>60+j*c,Y=i=>30+i*c,svg=tela(W,H,'A 7 by 7 grid whose opposite sides are joined','26rem'),o=out(),B=[['Up',[-1,0]],['Down',[1,0]],['Left',[0,-1]],['Right',[0,1]]].map(([t,d])=>{const b=btn(t);b.onclick=()=>{const g=[p[0]+d[0],p[1]+d[1]],q=g.map(v=>(v+7)%7);last=[p,d,g,q];p=q;n++;draw(1)};return b}),z=btn('Back to (0, 0)');z.onclick=()=>{p=[0,0];n=0;last=null;draw()};
    h.append(svg,riga(...B),riga(z),o);const m=missione(h,'toro','From (0, 0) reach the opposite corner, (6, 6), in only two moves.');
    function draw(u){let s='';for(let i=0;i<7;i++)s+=line(X(0),Y(i),X(6),Y(i),'#3a3a3a',1.6)+line(X(i),Y(0),X(i),Y(6),'#3a3a3a',1.6)+tx(X(i),Y(0)-14,i,{s:13,f:GRAY})+tx(X(0)-22,Y(i)+5,i,{s:13,f:GRAY});for(let i=0;i<7;i++)for(let j=0;j<7;j++)s+=punto(X(j),Y(i),3,'#666');
      if(last){const [a,d,g,q]=last,w=g[0]!==q[0]||g[1]!==q[1];if(w){s+=freccia(X(a[1]),Y(a[0]),X(a[1])+d[1]*34,Y(a[0])+d[0]*34,{c:PINK,w:3,r1:12})+freccia(X(q[1])-d[1]*36,Y(q[0])-d[0]*36,X(q[1]),Y(q[0]),{c:PINK,w:3,r2:13,dash:'5 4'})}else s+=freccia(X(a[1]),Y(a[0]),X(q[1]),Y(q[0]),{c:ORG,w:3,r2:13})}
      s+=punto(X(6),Y(6),13,'none',' stroke="'+GRN+'" stroke-width="2.4" stroke-dasharray="4 4"')+punto(X(p[1]),Y(p[0]),12,ORG,' stroke="#000" stroke-width="2"');svg.innerHTML=s;
      o.innerHTML=last?cod('pos + m')+' = ('+neg(last[2][0])+', '+neg(last[2][1])+'), and '+cod('% 7')+' gives ('+p[0]+', '+p[1]+').<br>'+(last[2][0]!==p[0]||last[2][1]!==p[1]?bene('Out from one side, back from the other.'):'No edge crossed.')+' Moves: '+n+'.':'You are at (0, 0). Move with the buttons.';if(u)m(p[0]===6&&p[1]===6&&n===2)}
    draw();
  })();
  /* the 9 by 9 matrix */
  (function(){
    const h=$('#c7Q');let src=5,dst=null;const W=660,H=330,lab=k=>[Math.floor((k-1)/3),(k-1)%3],id=(r,c)=>((r+3)%3)*3+((c+3)%3)+1,nb=k=>{const [r,c]=lab(k);return [id(r+1,c),id(r-1,c),id(r,c+1),id(r,c-1)]},GX=k=>48+lab(k)[1]*84,GY=k=>250-lab(k)[0]*84,svg=tela(W,H,'The nine states of a 3 by 3 grid and their transition matrix','42rem'),o=out(),mx=346,my=32,cw=32;
    h.append(legend([[ORG,'source i: the column','box'],[PINK,'destination j: the row','box']]),svg,o);toccabile(svg,t=>{const a=t.split(',');if(a[0]==='n'){src=+a[1];dst=null}else{dst=+a[1]+1;src=+a[2]+1}draw(1)});const m=missione(h,'cella','Tap the cell of the matrix that holds the probability of going from 4 to 5.');
    function draw(u){let s='';for(let k=1;k<=9;k++){const [r,c]=lab(k);if(c<2)s+=line(GX(k),GY(k),GX(k+1),GY(k),'#7a6a2a',3);if(r<2)s+=line(GX(k),GY(k),GX(k+3),GY(k+3),'#7a6a2a',3)}
      const D=nb(src),[r0,c0]=lab(src);D.forEach(d=>{const [r,c]=lab(d),wrap=Math.abs(r-r0)>1||Math.abs(c-c0)>1,on=dst===null||dst===d,q=on?PINK:'#6b4a66';if(!wrap)s+=freccia(GX(src),GY(src),GX(d),GY(d),{c:q,w:3,r1:17,r2:18});else{const dx=Math.sign(c0-c),dy=-Math.sign(r0-r);s+=freccia(GX(src),GY(src),GX(src)+dx*40,GY(src)+dy*40,{c:q,w:3,r1:17,dash:'4 4'})+freccia(GX(d)-dx*42,GY(d)-dy*42,GX(d),GY(d),{c:q,w:3,r2:18,dash:'4 4'})}});
      for(let k=1;k<=9;k++)s+=nodo(GX(k),GY(k),k,{r:16,t:'n,'+k,f:k===src?ORG:'#111',c:k===src?ORG:k===dst?PINK:'#bbb',w:k===dst?3.4:2,tc:k===src?'#000':'#fff'});
      const A=Array.from({length:9},(_,j)=>Array.from({length:9},(_,i)=>nb(i+1).includes(j+1)?'¼':'')),R=Array.from({length:9},(_,k)=>k+1);s+=tab(mx,my,A,{cw,ch:cw,s:15,rows:R,cols:R,t:'c',cc:i=>i+1===src?ORG:null,rc:i=>i+1===dst?PINK:null,fill:(j,i)=>i+1===src&&j+1===dst?PBG:i+1===src?OBG:j+1===dst?'rgba(220,117,205,.1)':null,st:(j,i)=>i+1===src&&j+1===dst?PINK:null,sw:(j,i)=>i+1===src&&j+1===dst?2.6:1,fc:(j,i)=>i+1===src?'#fff':'#9a9a9a'});svg.innerHTML=s;
      o.innerHTML=dst===null?'Column '+src+' of \\(\\Qm\\): from '+src+' you go to '+D.slice().sort().join(', ')+', with probability 1/4 each. The column adds up to 1.':'\\(\\Qm_{'+dst+','+src+'}\\) is the probability of going from '+src+' to '+dst+': '+(D.includes(dst)?bene('1/4'):dst===src?'0, the walker never stands still':'0, they are not neighbours')+'.';renderMath(o);if(u)m(dst===5&&src===4)}
    draw();
  })();
  /* four starts, one destination */
  (function(){
    const h=$('#c7conv');let t=0;const inf=(()=>{let p=P5[0];for(let k=0;k<400;k++)p=passo(Q5,p);return p})(),R=k=>P5.map(p=>{let q=p;for(let i=0;i<k;i++)q=passo(Q5,q);return q}),W=660,H=330,svg=tela(W,H,'Four probability vectors after t steps','42rem'),o=out(),NM=['all in state 1','all in state 5','one fifth each','0.7 in 2, 0.3 in 4'];
    h.append(legend([[TEAL,'probability after t steps','box'],[PINK,'the common limit','dash']]),svg,cur('steps t',0,12,1,0,v=>{t=v;draw(1)}),o);const m=missione(h,'accordo','Find the first step at which the four vectors agree to two decimals.');const ok=k=>{const V=R(k).map(p=>p.map(v=>v.toFixed(2)).join());return V.every(v=>v===V[0])};let first=0;while(!ok(first))first++;
    function draw(u){const V=R(t);let s='';V.forEach((p,k)=>{const x=20+(k%2)*325,y=22+Math.floor(k/2)*160;s+=tx(x+150,y,'start: '+NM[k],{s:13.5,f:'#ddd'});p.forEach((v,i)=>{const X=x+14+i*57,h_=v*92,yb=y+112;s+=rect(X,(yb-h_).toFixed(1),44,h_.toFixed(1),TEAL,null,' rx="3"')+line(X-4,(yb-inf[i]*92).toFixed(1),X+48,(yb-inf[i]*92).toFixed(1),PINK,2,' stroke-dasharray="5 3"')+tx(X+22,yb+19,v.toFixed(2),{s:13.5,f:'#fff'})});s+=line(x+6,y+112,x+298,y+112,'#888',1.4)});svg.innerHTML=s;
      const d=Math.max(...[0,1,2,3,4].map(i=>Math.max(...V.map(p=>p[i]))-Math.min(...V.map(p=>p[i]))));o.innerHTML='After '+num(t)+(t===1?' step':' steps')+' the largest disagreement between two starts is '+num(d<.0005?'less than 0.001':d.toFixed(3))+'.<br>'+(t===0?'Four very different beginnings.':ok(t)?bene('The start no longer shows')+' at two decimals.':'The starts are being forgotten.');if(u)m(t===first)}
    draw();
  })();
  /* time spent by one walker */
  (function(){
    const h=$('#c7time');let x=0,N=0,c=[0,0,0],S=[];const W=600,H=300,svg=tela(W,H,'Fraction of time spent by one walker in each of the three states','38rem'),o=out();
    const uno=()=>{const u=Math.random();let a=0,j=0;for(;j<3;j++){a+=Q3[j][x];if(u<a)break}x=Math.min(j,2);c[x]++;N++;S.push(x);if(S.length>40)S.shift()},b1=btn('1 step'),go=corsa('Run',()=>{for(let k=0;k<(N<400?6:40);k++)uno();draw(1)},60),z=btn('Clear');b1.onclick=()=>{go.stop();uno();draw(1)};z.onclick=()=>{go.stop();x=0;N=0;c=[0,0,0];S=[];draw()};
    h.append(legend([[BLUE,'fraction of time so far','box'],[PINK,'stationary probability','dash']]),svg,riga(go,b1,z),o);const m=missione(h,'lungo','After at least 500 steps, stop the walker while all three fractions are within 0.01 of the dashed marks.');
    function draw(u){let s='';const K3=[TEAL,ORG,PUR];[0,1,2].forEach(i=>{const f=N?c[i]/N:0,X=90+i*160,hh=f*270,y=190;s+=rect(X,(y-hh).toFixed(1),100,hh.toFixed(1),BLUE,null,' rx="4" fill-opacity=".85"')+line(X-12,(y-PI3[i]*270).toFixed(1),X+112,(y-PI3[i]*270).toFixed(1),PINK,2.6,' stroke-dasharray="7 5"')+tx(X+50,y+22,'state '+(i+1),{s:14,f:'#ddd'})+tx(X+50,y+42,N?f.toFixed(3):'',{s:15,f:'#fff',w:600})});s+=line(60,190,540,190,'#999',1.4);
      S.forEach((v,i)=>{s+=rect(20+i*14,254,12,26,K3[v],null,' rx="2" fill-opacity=".85"')+tx(26+i*14,272,v+1,{s:12.5,f:'#000',w:600})});svg.innerHTML=s;const d=N?Math.max(...c.map((v,i)=>Math.abs(v/N-PI3[i]))):1,ok=N>=500&&d<=.01;
      o.innerHTML=!N?'One walker, starting in state 1.':'After '+num(fk(N))+(N===1?' step':' steps')+' the largest gap from the stationary distribution is '+num(d.toFixed(3))+'.<br>'+(ok?bene('Close')+'. He is still jumping: it is the fractions that settle.':'The walker never stops, but his fractions slow down.');if(u)m(ok&&!go.attivo())}
    go.addEventListener('click',()=>draw(1));{const g=seme(3);for(let k=0;k<40;k++){let a=0,j=0;const v=g();for(;j<3;j++){a+=Q3[j][x];if(v<a)break}x=Math.min(j,2);c[x]++;N++;S.push(x)}}draw();
  })();
};
/* challenge: pour the stationary distribution by hand, for two chains */
LAB[7]=function(){
  const h=$('#lab7'),win=sfida(h,'riposo','pour the water so that one step moves nothing');
  const CH=[{Q:[[.5,.2,0],[.5,.5,.5],[0,.3,.5]],pi:[.2,.5,.3]},{Q:[[.7,0,.75],[.3,.5,0],[0,.5,.25]],pi:[.5,.3,.2]}];let k=0,a=6,b=6,mv=null,p=[.3,.3,.4],da=p,res='';
  const hd=el('div','pick'),svg=tela(660,345,'Three tanks to fill by hand','42rem'),o=out(),go=pieno('Let one step go by'),nx=btn('Second chain'),lv=()=>{p=[a/20,b/20,(20-a-b)/20];da=p};
  const s1=cur('tank 1',0,20,1,a,v=>{a=v;if(a+b>20){b=20-a;s2.set(b)}mossa()},v=>(v/20).toFixed(2)),s2=cur('tank 2',0,20,1,b,v=>{b=v;if(a+b>20){a=20-b;s1.set(a)}mossa()},v=>(v/20).toFixed(2));
  h.append(hd,svg,s1,s2,riga(go,nx),o);
  function mossa(){if(mv){mv.stop();mv=null}go.disabled=false;lv();res='';draw(0)}
  go.onclick=()=>{lv();const q=passo(CH[k].Q,p),d=Math.max(...q.map((v,i)=>Math.abs(v-da[i]))),i=q.map((v,j)=>Math.abs(v-da[j])).indexOf(d);go.disabled=true;mv=moto(1100,u=>{p=da.map((v,j)=>v+(q[j]-v)*u);draw(u)},()=>{mv=null;go.disabled=false;
    if(d<1e-9){res=bene('Nothing moved.')+' '+(k?'Here no pair of tanks is balanced: the water goes round, and still every level stays.':'In this chain every pair of neighbours exchanges equal amounts.');if(k===0)nx.hidden=false;else win()}
    else res='Tank '+(i+1)+' went from '+da[i].toFixed(2)+' to '+q[i].toFixed(3)+': it '+(q[i]>da[i]?'receives more than it gives, so give it more water at the start.':'gives more than it receives, so it should start with less.');draw(0)})};
  nx.onclick=()=>{k=1;a=b=6;s1.set(6);s2.set(6);nx.hidden=true;mossa()};nx.hidden=true;
  function draw(u){hd.textContent='Chain '+(k+1)+' of 2';svg.innerHTML=vasche(CH[k].Q,p,u,{da});if(!(u>0&&u<1))o.innerHTML=res||'Set the levels, then let one step go by.'}
  mossa();
};
EX['7a']=()=>({q:'In the chain of the tanks, half of tank 1 stays and half goes to tank 2; tank 2 sends 0.25 to tank 1 and 0.5 to tank 3; tank 3 sends 0.25 to tank 2. At some moment the levels are \\(\\prho = (0.4,\\ 0.4,\\ 0.2)\\). What are the levels of tanks 1 and 3 one step later?',f:[{l:'tank 1',a:.3,t:.0015},{l:'tank 3',a:.35,t:.0015}],
  h:'For each tank, add what stays and what arrives. What stays in tank 3 is what does not leave it.',s:'Tank 1: 0.5 · 0.4 + 0.25 · 0.4 = 0.3. Tank 3 keeps 0.75 of its water: 0.5 · 0.4 + 0.75 · 0.2 = 0.35. Tank 2 gets the rest, 0.35.'});
EX['7b']=()=>({q:'A chain has two states. From state 1 it goes to state 2 with probability 0.1, and stays otherwise. From state 2 it goes to state 1 with probability 0.5. What is the stationary probability of state 1?',f:[{l:'\\(\\prho^\\star_1\\)',a:5/6,t:.004}],
  h:'At rest, the water that goes from 1 to 2 must equal the water that comes back.',s:'Balance: \\(0.1\\,\\prho_1 = 0.5\\,\\prho_2\\), so \\(\\prho_1 = 5\\,\\prho_2\\). Together they make 1, so \\(\\prho_1 = 5/6 \\approx 0.833\\).'});
QZ['7a']=()=>[{q:'You need the volume of a region in 6 dimensions. With 10,000 random points the typical error is 0.01. How many random points for an error of 0.001?',o:['100,000','1,000,000','10,000,000,000','20,000'],a:1,e:'The error goes like \\(1/\\sqrt{n}\\): ten times smaller needs \\(10^2 = 100\\) times more points. The number of dimensions does not enter.',h:'By how much must \\(\\sqrt{n}\\) grow?'}];
QZ['7b']=()=>[{q:'In the flow formula \\(\\PP(x^t) = \\sum \\PP(x^t \\mid x^{t-1})\\, \\PP(x^{t-1})\\), what is the sum over?',o:['All the times before \\(t\\), from the start of the walk','All the states where you could have been one step earlier','All the walkers of the crowd, each with its own position','Only the states different from \\(x^t\\)'],a:1,e:'It adds the contributions of every possible origin, including \\(x^t\\) itself when the chain can stay where it is.',h:'Look at what changes under the sum sign: a time, or a state?'}];
QZ['7c']=()=>[{q:'The first column of a 3 by 3 transition matrix is \\((?,\\ 0.2,\\ 0.3)\\). What is the missing number, and what does it mean?',o:['0.5: the probability of staying in state 1','0.5: the probability of arriving in state 1 from anywhere','0: a chain never stays still','It cannot be known without the first row'],a:0,e:'Columns add up to 1, so the entry is \\(1 - 0.2 - 0.3 = 0.5\\). It sits on the diagonal: from 1 to 1.',h:'The column says where you go when you are in state 1.'}];
QZ['7']=()=>[
  {q:'A crowd of walkers starts at the centre of a grid. Which statement is true after 100 steps?',o:['Each walker is about 100 steps away','The position of one walker can be computed from the transition matrix','The shape of the crowd is nearly the same at every run','All walkers have returned to the start'],a:2,e:'The distribution is stable even though each path is random. The average distance is about 9, close to the square root of 100.',h:'What did you see change, and what stay the same, when you pressed Start again?'},
  {q:'\\(\\Qm_{2,3} = 0.4\\). What does it say?',o:['From state 2 you go to state 3 with probability 0.4','You are in state 2 at time 3 with probability 0.4','40% of the time is spent in states 2 and 3','From state 3 you go to state 2 with probability 0.4'],a:3,e:'The column, second index, is the source; the row, first index, is the destination.',h:'Which index is multiplied by \\(\\prho^{(t)}\\) in the matrix product?'},
  {q:'In the lecture\'s <code>transition_matrix</code>, why is it <code>Q.sum(axis=0)</code> and not <code>axis=1</code>?',o:['Because <code>axis=0</code> gives one total per row, and rows must add up to 1','Because with <code>axis=1</code> the division that follows would raise an error','Because <code>axis=0</code> gives one total per column, and columns must add up to 1','No reason: for a square matrix the two give the same totals'],a:2,e:'Summing over axis 0 runs down each column and returns M totals. Dividing broadcasts them over the rows, so each column is divided by its own total.',h:'What must add up to 1: rows or columns?'},
  {q:'With \\(\\Qm = \\begin{pmatrix} 0.5 & 0.2 \\\\ 0.5 & 0.8 \\end{pmatrix}\\) and \\(\\prho = (0.5,\\ 0.5)\\), what is \\(\\prho\\) after one step?',o:['(0.35, 0.65)','(0.7, 1.3)','(0.5, 0.5)','(0.25, 0.4)'],a:0,e:'First entry: 0.5 · 0.5 + 0.2 · 0.5 = 0.35. The second is 0.5 · 0.5 + 0.8 · 0.5 = 0.65.',h:'Row times column, then check that the total is still 1.'},
  {q:'What does it mean that \\(\\prho^\\star\\) is stationary?',o:['The walker stops when he reaches it','No probability flows between the states any more','All its entries are equal','Applying \\(\\Qm\\) to it gives it back unchanged'],a:3,e:'\\(\\prho^\\star = \\Qm \\prho^\\star\\). Flows go on, and walkers keep moving; each state just receives as much as it gives.',h:'Think of the still water in the tanks: was nothing moving?'}
];
})();

/* Lesson 8: Metropolis-Hastings, detailed balance, the sampler */
(function(){
STELLE[8]=['mano','pigro','mai','bilancia','senza','isola','diecimila','sfida|cp|monete'];
const C3=[[0,.5,0],[1,0,1],[0,.5,0]],T3=[.5,.25,.25],X3=[130,330,530],Y3=150;
const passo=(Q,p)=>Q.map(r=>r.reduce((a,q,i)=>a+q*p[i],0));
/* Metropolis-Hastings: A and Q from target p and proposals C (row = destination, column = source) */
const MH=(p,C)=>{const n=p.length,A=C.map(r=>r.map(()=>0)),Q=C.map(r=>r.map(()=>0));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&C[i][j]>0){A[i][j]=Math.min(1,C[j][i]*p[i]/(C[i][j]*p[j]));Q[i][j]=C[i][j]*A[i][j]}for(let i=0;i<n;i++)Q[i][i]=1-Q.reduce((a,r,j)=>a+(j===i?0:r[i]),0);return {A,Q}};
const FR={0:'0',.25:'1/4',.5:'1/2',.75:'3/4',1:'1'},fr=v=>FR[v]!==undefined?FR[v]:Math.abs(v-1/3)<1e-9?'1/3':Math.abs(v-2/3)<1e-9?'2/3':fe(v,3);
/* coloured pieces of text on one line, with a dark halo */
const pezzi=(x,y,P,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font:600 '+(s||16)+'px var(--sans)" stroke="#000" stroke-width="4" paint-order="stroke" stroke-linejoin="round">'+P.map(([t,c],i)=>'<tspan fill="'+c+'"'+(i?' dx="8"':'')+'>'+t+'</tspan>').join('')+'</text>';
/* the three rooms in a row. lab(i,j) = coloured pieces on the arrow j->i, hot = {i,j,c} arrow in evidence */
function trio(o){let s='';const go=(j,i)=>{const su=i>j,y=Y3,h=o.hot&&o.hot.i===i&&o.hot.j===j,c=h?o.hot.c:(o.ac||'#77828a');return freccia(X3[j]+(su?22:-22),y+(su?-24:24),X3[i]+(su?-22:22),y+(su?-24:24),{c,w:h?4:2,k:.3})};
  [[0,1],[1,2],[1,0],[2,1]].forEach(([j,i])=>{s+=go(j,i);const P=o.lab?o.lab(i,j):null;if(P&&P.length){const su=i>j,mx=(X3[i]+X3[j])/2;s+=pezzi(mx,su?Y3-78:Y3+88,P)}});
  if(o.stay)o.stay.forEach((v,i)=>{if(v!==null)s+=tx(X3[i],Y3+(i===1?76:70),v,{s:14,f:'#ddd'})});
  for(let i=0;i<3;i++)s+=nodo(X3[i],Y3,i+1,{r:30,s:22,f:o.nf?o.nf(i):'#10181c',c:o.nc?o.nc(i):TEAL,w:o.nw?o.nw(i):2.4,t:o.t?o.t+i:undefined});return s}
const barre=(p,t,x,y,w,h,g,n)=>{let s='';p.forEach((v,i)=>{const X=x+i*(w+g),H=clamp(v,0,1)*h;s+=rect(X,(y-H).toFixed(1),w,H.toFixed(1),TEAL,null,' rx="3" fill-opacity=".85"')+tx(X+w/2,y+19,n?n[i]:i+1,{s:14,f:'#ddd'})+lbl(X+w/2,(y-Math.max(H,t?t[i]*h:0)-9).toFixed(1),v.toFixed(3),'#fff',{s:14,w:600});if(t)s+=line(X-8,(y-t[i]*h).toFixed(1),X+w+8,(y-t[i]*h).toFixed(1),PINK,2.6,' stroke-dasharray="7 5"')});return s+line(x-14,y,x+p.length*(w+g)-g+14,y,'#999',1.4)};
INIT[8]=function(){
  codeHL($('#lezione-8'));
  /* the museum guard */
  (function(){
    const h=$('#c8rooms');let a=1,b=1,gx=0,gn=0,gc=[0,0,0],go;const svg=tela(660,330,'Three rooms in a row and the guard\'s long-run time in each','42rem'),o=out();
    h.append(legend([[TEAL,'share of time, long run','box'],[PINK,'what was asked','dash']]),svg,cur('leave room 1 with probability',.05,1,.05,a,v=>{a=v;gn=0;gc=[0,0,0];draw(1)},v=>v.toFixed(2)),cur('leave room 3 with probability',.05,1,.05,b,v=>{b=v;gn=0;gc=[0,0,0];draw(1)},v=>v.toFixed(2)),riga(go=corsa('Let him walk',()=>{const u=Math.random();gx=gx===1?(u<.5?0:2):u<(gx===0?a:b)?1:gx;gc[gx]++;gn++;draw()},220,'Stop')),o);const m=missione(h,'mano','Make the guard spend exactly 1/2, 1/4 and 1/4 of his time in the three rooms.');
    function draw(u){const w=[1/(2*a),1,1/(2*b)],t=w[0]+w[1]+w[2],p=w.map(v=>v/t),L=[90,280,470];let s='';[0,1,2].forEach(i=>{s+=rect(L[i],22,150,96,'#0c1418','#56707c',' rx="6" stroke-width="2"')+tx(L[i]+75,44,'room '+(i+1),{s:14.5,f:'#bcd'})});
      const ar=(x1,x2,y,v,su)=>freccia(x1,y,x2,y,{c:v<1&&v!==.5?ORG:'#8b98a0',w:2.4,t:fe(v,2),tc:v===.5?'#cfd8dc':ORG,ts:15,td:su?14:14,k:0});s+=ar(216,304,70,a,1)+ar(304,216,98,.5)+ar(406,494,70,.5,1)+ar(494,406,98,b);
      s+=punto(L[gx]+75,68,10,'#fff')+'<path d="M'+(L[gx]+60)+' 106a15 22 0 0 1 30 0z" fill="#fff"/>';s+=barre(p,T3,115,300,100,215,90);if(gn)gc.forEach((c,i)=>{s+=tx(L[i]+75,136,(100*c/gn).toFixed(0)+'% of '+gn+' ticks',{s:13.5,f:'#9fb0b8'})});svg.innerHTML=s;const ok=p.every((v,i)=>Math.abs(v-T3[i])<.004);
      o.innerHTML=ok?bene('As ordered.')+' From room 1 he leaves once in four tries, from room 3 once in two.':p[0]<.496?'Too little time in room 1: '+(a>.25?'he should leave it less often.':'look at room 3.'):p[0]>.504?'Too much time in room 1.':'Room 1 is right. Compare rooms 2 and 3.';if(u)m(ok)}
    draw();
  })();
  /* lazier and lazier: many chains, one stationary distribution */
  (function(){
    const h=$('#c8lazy'),Q=MH(T3,C3).Q;let v=1;const svg=tela(660,250,'Transition matrix of the lazy guard and his probabilities after 12 steps','42rem'),o=out();
    h.append(legend([[TEAL,'probability after 12 steps','box'],[PINK,'target','dash']]),svg,cur('s, how often he acts',0,1,.05,1,x=>{v=x;draw(1)},x=>x.toFixed(2)),o);const m=missione(h,'pigro','Find the value of s for which he never forgets the room he started from.');
    function draw(u){const S=Q.map((r,i)=>r.map((q,j)=>v*q+(i===j?1-v:0)));let p=[0,0,1];for(let k=0;k<12;k++)p=passo(S,p);svg.innerHTML=tab(60,60,S,{cw:74,ch:44,s:16,fmt:x=>x.toFixed(3),cols:['from 1','from 2','from 3'],rows:['to 1','to 2','to 3'],fill:(i,j)=>S[i][j]>0?'rgba(88,196,221,'+(.08+S[i][j]*.42).toFixed(2)+')':null})+barre(p,T3,360,215,64,165,30);const d=Math.max(...p.map((x,i)=>Math.abs(x-T3[i])));
      o.innerHTML=(v===0?'He never moves: \\(\\Qm\\) leaves <em>every</em> distribution as it is, and he stays in room 3.':'\\(\\Qm\\prho = \\prho\\) holds for the target, as for every s. After 12 steps the largest gap from it is '+num(d.toFixed(3))+'.')+(v===1?'<br>The most active chain is the fastest to forget.':'');renderMath(o);if(u)m(v===0)}
    draw();
  })();
  /* one tick: proposal, coin, move */
  (function(){
    const h=$('#c8step'),A=MH(T3,C3).A;let x=0,N=0,c=[0,0,0],mv=null,L=null,H=[];const svg=tela(660,350,'One step of the chain: proposal, random number, decision','42rem'),o=out(),b=pieno('One tick'),b2=btn('50 ticks'),z=btn('Start again'),q=el('div','pick','From which room is a move never refused? Tap it.');
    const tira=()=>{const j=x,i=j===1?(Math.random()<.5?0:2):1,u=Math.random(),ok=u<A[i][j];return {i,j,u,ok,a:A[i][j],c:C3[i][j]}},chiudi=()=>{if(L.ok)x=L.i;c[x]++;N++;H.push(x);if(H.length>30)H.shift()};
    b.onclick=()=>{if(mv)return;L=tira();b.disabled=b2.disabled=true;mv=moto(1500,t=>draw(t),()=>{chiudi();mv=null;b.disabled=b2.disabled=false;draw(1)})};b2.onclick=()=>{if(mv)return;for(let k=0;k<50;k++){L=tira();chiudi()}draw(1)};z.onclick=()=>{if(mv)mv.stop();mv=null;b.disabled=b2.disabled=false;x=0;N=0;c=[0,0,0];H=[];L=null;draw(0)};
    h.append(legend([[PUR,'proposed'],[GRN,'accepted'],[RED,'refused']]),svg,riga(b,b2,z),q,o);let ris='';toccabile(svg,t=>{const i=+t.slice(1);ris=i===1?bene('Room 2')+': both its acceptances are 1, because both ratios in the formula are above 1: 4 towards room 1, 2 towards room 3.':'From room '+(i+1)+' the coin says yes only with probability '+(i===0?'1/4':'1/2')+'.';m(i===1);draw(mv?undefined:L?1:0)});const m=missione(h,'mai','Find the room from which no move is ever refused.');
    function draw(t){if(t===undefined)t=1;const going=mv!==null&&t<1,f=L?{i:L.i,j:L.j,c:t<.4?PUR:L.ok?GRN:RED}:null;let s=trio({hot:f,t:'r',lab:(i,j)=>[[fr(C3[i][j]),PUR],['·',GRAY],[fr(A[i][j]),GRN]],nf:i=>i===(going?L.j:x)?'#1d5648':'#10181c',nw:i=>i===(going?L.j:x)?4:2.4});
      const at=going?L.j:x;let gx=X3[at],gy=Y3;if(going&&t>.7){const v=(t-.7)/.3;if(L.ok){gx=X3[L.j]+(X3[L.i]-X3[L.j])*v}}s+=punto(gx,gy-46,9,'#fff',' stroke="#000" stroke-width="2"')+line(gx,gy-37,gx,gy-32,'#fff',2);
      const bx=150,bw=360,by=292;s+=rect(bx,by,bw,16,'#1a1a1a','#666',' rx="4"');if(L){const v=going?clamp((t-.3)/.3,0,1):1;s+=rect(bx,by,L.a*bw,16,GRN,null,' rx="4" fill-opacity=".55"')+tx(bx-10,by+13,'coin',{s:14,f:GRAY,a:'end'});if(v>0)s+=line(bx+L.u*bw*v,by-7,bx+L.u*bw*v,by+23,'#fff',3)+lbl(bx+L.u*bw*v,by-12,'u',"#fff",{s:14,w:600})}
      H.forEach((k,i)=>{s+=rect(120+i*14,328,12,18,[TEAL,ORG,PUR][k],null,' rx="2" fill-opacity=".85"')+tx(126+i*14,341.5,k+1,{s:11.5,f:'#000',w:600})});svg.innerHTML=s;
      if(going)return;o.innerHTML=(ris?ris+'<br>':'')+(L&&N%50!==0||N===1?'From '+(L.j+1)+' to '+(L.i+1)+': u = '+L.u.toFixed(2)+(L.ok?' is below ':' is not below ')+fe(L.a,2)+', '+(L.ok?bene('he goes'):male('he stays'))+'. ':'')+(N?'Ticks: '+N+', spent '+c[0]+' in room 1, '+c[1]+' in room 2, '+c[2]+' in room 3.':'He is in room 1. Let one tick go by.')}
    draw(0);
  })();
  /* pairs and states: which balance? */
  (function(){
    const h=$('#c8bal'),F=[[[0,.10,.08],[.10,0,.05],[.08,.05,0]],[[0,.04,.10],[.10,0,.04],[.04,.10,0]],[[0,.05,.03],[.12,0,.06],[.02,.10,0]]],P=[[330,62],[520,268],[140,268]],R=[0,1,2],WHY=['Every pair exchanges equal amounts, so this is detailed balance, and the states are even as a consequence.','No pair is even, and yet each state gives '+.14+' and receives '+.14+': the water goes round. Global balance only.','State 1 gives 0.14 and receives 0.08: its level is about to drop. This distribution is not stationary.'];
    let k=0,ans=null,err=0,fatti=0;const svg=tela(660,330,'Flows of probability between three states','40rem'),o=out(),hd=el('div','pick'),B=['every pair is even','only every state is even','neither'].map((t,i)=>{const b=btn(t,true);b.onclick=()=>{if(ans!==null)return;ans=i;if(i===k)fatti++;else err++;draw(1)};return b}),nx=pieno('Next chain');nx.onclick=()=>{if(k<2)k++;else{k=0;err=0;fatti=0}ans=null;draw()};
    h.append(hd,svg,riga(...B),riga(nx),o);const m=missione(h,'bilancia','Recognize the three chains without a mistake.');
    function draw(u){hd.textContent='Chain '+(k+1)+' of 3: what is balanced?';let s='';[[0,1],[1,2],[2,0]].forEach(([a,b])=>{const f=F[k][b][a],g=F[k][a][b],eq=Math.abs(f-g)<1e-9,c1=ans===null?TEAL:eq?GRN:RED;[[a,b,f],[b,a,g]].forEach(([i,j,v])=>{s+=freccia(P[i][0],P[i][1],P[j][0],P[j][1],{c:c1,w:1.5+v*34,k:-.13,r1:34,r2:37,h:11+v*20,t:v.toFixed(2),tc:'#fff',ts:15.5,td:-15})})});
      R.forEach(i=>{const ou=R.reduce((t,j)=>t+F[k][j][i],0),en=R.reduce((t,j)=>t+F[k][i][j],0);s+=nodo(P[i][0],P[i][1],i+1,{r:28,s:20,f:'#10181c',c:ans===null?'#ccc':Math.abs(ou-en)<1e-9?GRN:RED,w:3});if(ans!==null)s+=tx(P[i][0]+(i===0?48:i===1?42:-42),P[i][1]+(i===0?-14:6),'out '+ou.toFixed(2),{s:14.5,f:'#fff',a:i===2?'end':'start'})+tx(P[i][0]+(i===0?48:i===1?42:-42),P[i][1]+(i===0?6:26),'in '+en.toFixed(2),{s:14.5,f:'#fff',a:i===2?'end':'start'})});svg.innerHTML=s;
      B.forEach((b,i)=>{b.disabled=ans!==null;press(b,ans===i)});nx.parentNode.hidden=ans===null;nx.textContent=k<2?'Next chain':'Again from the first';
      o.innerHTML=ans===null?'Compare the two numbers of each pair, then add up what leaves and what enters each state.':(ans===k?bene('Right')+'. ':male('No')+'. ')+WHY[k];if(u)m(k===2&&err===0&&fatti===3)}
    draw();
  })();
  /* the worked example of the slides, step by step */
  (function(){
    const h=$('#c8ex'),{A,Q}=MH(T3,C3),svg=tela(660,470,'The worked example: proposals, acceptances and transition matrix','42rem'),o=out();h.append(legend([[PUR,'proposal C'],[GRN,'acceptance A'],[BLUE,'transition Q'],[TEAL,'target']]),svg);
    const ORD=[[1,0],[0,1],[2,1],[1,2]],T=['We want \\(\\prho = (\\tfrac12, \\tfrac14, \\tfrac14)\\). Nothing else is given.','Choose \\(\\Cm\\): only neighbours, zeros on the diagonal, columns that add up to 1. From 1 and 3 there is only one way to go.',
      '\\(\\Am_{21} = \\min\\left(1, \\frac{\\Cm_{12}\\,\\prho_2}{\\Cm_{21}\\,\\prho_1}\\right) = \\min\\left(1, \\frac{1/2 \\,\\cdot\\, 1/4}{1 \\,\\cdot\\, 1/2}\\right) = \\frac14\\)','\\(\\Am_{12} = \\min\\left(1, \\frac{1 \\,\\cdot\\, 1/2}{1/2 \\,\\cdot\\, 1/4}\\right) = \\min(1, 4) = 1\\): the same fraction upside down.','\\(\\Am_{32} = \\min\\left(1, \\frac{1 \\,\\cdot\\, 1/4}{1/2 \\,\\cdot\\, 1/4}\\right) = \\min(1, 2) = 1\\)','\\(\\Am_{23} = \\min\\left(1, \\frac{1/2 \\,\\cdot\\, 1/4}{1 \\,\\cdot\\, 1/4}\\right) = \\frac12\\)',
      'Off the diagonal, multiply: \\(\\Qm_{ij} = \\Cm_{ij}\\Am_{ij}\\).','On the diagonal, what is missing to 1 in each column: 3/4, 0, 1/2.','Check: \\(\\Qm\\prho = \\left(\\tfrac34 \\cdot \\tfrac12 + \\tfrac12 \\cdot \\tfrac14,\\ \\tfrac14 \\cdot \\tfrac12 + \\tfrac12 \\cdot \\tfrac14,\\ \\tfrac12 \\cdot \\tfrac14 + \\tfrac12 \\cdot \\tfrac14\\right) = \\left(\\tfrac12, \\tfrac14, \\tfrac14\\right)\\). Done.'];
    function draw(k){const seen=(i,j)=>{const q=ORD.findIndex(e=>e[0]===i&&e[1]===j);return q>=0&&k>=2+q},hot=k>=2&&k<=5?{i:ORD[k-2][0],j:ORD[k-2][1],c:GRN}:null;
      let s=trio({hot,lab:(i,j)=>{const P=[];if(k>=1)P.push([fr(C3[i][j]),PUR]);if(seen(i,j))P.push([fr(A[i][j]),GRN]);if(k>=6)P.push([fr(Q[i][j]),BLUE]);return P},stay:k>=7?[0,1,2].map(i=>'stays '+fr(Q[i][i])):[null,null,null],nc:()=>k>=8?GRN:TEAL});
      [0,1,2].forEach(i=>{s+=tx(X3[i],30,'target '+fr(T3[i]),{s:15,f:TEAL,w:600})});const tt=(x,c,n,M,on)=>tab(x,310,M,{cw:52,ch:40,s:16,fmt:v=>v,title:n,tcol:c,fc:()=>c,st:(i,j)=>on&&on(i,j)?c:null,sw:(i,j)=>on&&on(i,j)?3:1});const V=[0,1,2];
      s+=tt(36,PUR,'C',V.map(i=>V.map(j=>k>=1?fr(C3[i][j]):'?')));s+=tt(252,GRN,'A',V.map(i=>V.map(j=>C3[i][j]?seen(i,j)?fr(A[i][j]):'?':k>=2?'0':'?')),(i,j)=>hot&&hot.i===i&&hot.j===j);s+=tt(468,BLUE,'Q',V.map(i=>V.map(j=>i===j?k>=7?fr(Q[i][i]):'?':k>=6?fr(Q[i][j]):'?')),(i,j)=>k===7&&i===j);svg.innerHTML=s;o.innerHTML=T[k];renderMath(o)}
    passi(h,8,draw,{ms:2600});h.append(o);
  })();
  /* any target */
  (function(){
    const h=$('#c8any');let a=6,b=6,sel=[1,0];const svg=tela(660,330,'Proposals, acceptances and transition matrix for the chosen target','42rem'),o=out(),V=[0,1,2];
    const s1=cur('target of state 1',1,18,1,a,v=>{a=v;if(a+b>19){b=19-a;s2.set(b)}draw(1)},v=>(v/20).toFixed(2)),s2=cur('target of state 2',1,18,1,b,v=>{b=v;if(a+b>19){a=19-b;s1.set(a)}draw(1)},v=>(v/20).toFixed(2));
    h.append(svg,s1,s2,o);toccabile(svg,t=>{const q=t.split(',');if(C3[q[1]][q[2]]>0){sel=[+q[1],+q[2]];draw(1)}});const m=missione(h,'senza','Choose the target for which no proposal is ever refused.');
    function draw(u){const p=[a/20,b/20,(20-a-b)/20],{A,Q}=MH(p,C3),Z=passo(Q,p),D=v=>v===0?'0':v===1?'1':v.toFixed(3);let s=barre(p,null,220,96,52,82,32);const O=(c,n,x,M,ex)=>tab(x,190,M,Object.assign({cw:62,ch:40,s:15.5,fmt:D,title:n,tcol:c,fc:(i,j)=>M[i][j]===0?'#777':c},ex||{}));
      s+=O(PUR,'C',14,C3)+O(GRN,'A',237,A,{t:'a',st:(i,j)=>i===sel[0]&&j===sel[1]?GRN:null,sw:(i,j)=>i===sel[0]&&j===sel[1]?3:1,fill:(i,j)=>A[i][j]===1?GBG:null})+O(BLUE,'Q',460,Q,{fill:(i,j)=>i===j?BBG:null});svg.innerHTML=s;const [i,j]=sel,r=C3[j][i]*p[i]/(C3[i][j]*p[j]);
      const all=Math.abs(A[1][0]-1)+Math.abs(A[0][1]-1)+Math.abs(A[2][1]-1)+Math.abs(A[1][2]-1)<1e-9;
      o.innerHTML='\\(\\Am_{'+(i+1)+(j+1)+'} = \\min\\left(1, \\frac{'+fe(C3[j][i],2)+' \\,\\cdot\\, '+fe(p[i],2)+'}{'+fe(C3[i][j],2)+' \\,\\cdot\\, '+fe(p[j],2)+'}\\right) = \\min(1,\\ '+fe(r,3)+') = '+fe(Math.min(1,r),3)+'\\)<br>'+(all?bene('All accepted')+': the proposals alone already leave this target unchanged. With no refusals, though, the chain jumps back and forth between state 2 and the other two, and never settles.':'\\(\\Qm\\prho\\) = ('+Z.map(v=>v.toFixed(2)).join(', ')+'): the target comes back unchanged.');renderMath(o);if(u)m(all)}
    draw();
  })();
  /* bad proposals */
  (function(){
    const h=$('#c8prop'),K={a:[1,-1],b:[2,-2],c:[1,2,3,4,5]};let k='a',t=0;const svg=tela(660,300,'Six states on a ring and the probabilities after t steps','42rem'),o=out(),CX=140,CY=150,RR=98,P=i=>[CX+RR*Math.sin(i*Math.PI/3),CY-RR*Math.cos(i*Math.PI/3)];
    h.append(scelta('From each state, propose:',[['a','one step back or forward'],['b','two steps back or forward'],['c','any other state']],k,v=>{k=v;draw(1)}),svg,cur('steps t',0,14,1,0,v=>{t=v;draw(1)}),o);const m=missione(h,'isola','Find the proposal that leaves three states at probability 0 for ever, and prove it with at least 8 steps.');
    function draw(u){let p=[1,0,0,0,0,0];const J=K[k];for(let q=0;q<t;q++)p=p.map((_,i)=>J.reduce((a,d)=>a+p[(i-d+12)%6]/J.length,0));let s='';const seen={};for(let i=0;i<6;i++)J.forEach(d=>{const j=(i+d+6)%6,e=Math.min(i,j)+'-'+Math.max(i,j);if(seen[e])return;seen[e]=1;s+=line(...P(i).map(v=>v.toFixed(1)),...P(j).map(v=>v.toFixed(1)),PUR,2,' stroke-opacity=".7"')});
      p.forEach((v,i)=>{const [x,y]=P(i);s+=nodo(x,y,i,{r:21,s:17,f:v>1e-9?sfuma('#0d2a24','#5cd0b3',Math.sqrt(v)):'#0a0a0a',c:v>1e-9?TEAL:'#555',tc:v>.4?'#000':'#fff'});const X=300+i*57,H=v*190;s+=rect(X,(238-H).toFixed(1),42,H.toFixed(1),TEAL,null,' rx="3" fill-opacity=".85"')+line(X-4,238-190/6,X+46,238-190/6,PINK,2,' stroke-dasharray="6 4"')+tx(X+21,258,i,{s:14,f:'#ddd'})+lbl(X+21,(230-Math.max(H,190/6)).toFixed(1),v.toFixed(2),'#fff',{s:13.5,w:600})});s+=line(292,238,640,238,'#999',1.4)+tx(466,284,'probability after '+t+(t===1?' step':' steps')+', target 1/6',{s:14,f:GRAY});svg.innerHTML=s;const d=Math.max(...p.map(v=>Math.abs(v-1/6)));
      o.innerHTML=k==='b'?(t<2?'Two at a time.':male('Not connected.')+' From 0 you only reach 2 and 4. States 1, 3 and 5 are on another island.'):k==='a'?(t<3?'One at a time.':male('Not aperiodic.')+' At even times he is always on 0, 2 or 4, at odd times on 1, 3 or 5. He never forgets the parity.'):d<.005?bene('Start forgotten')+' after '+t+' steps.':'Everything is one jump away.';if(u)m(k==='b'&&t>=8)}
    draw();
  })();
  /* the sampler, line by line. TGT is the target of the last two figures */
  const TGT=[.05,.3,.1,.4,.15],M5=5,RI=(i,d)=>(i+d+M5)%M5,A5=(n,i)=>Math.min(1,TGT[n]/TGT[i]);
  (function(){
    const h=$('#c8code'),W=330,H=290,P=i=>[165+100*Math.sin(i*2*Math.PI/5),145-100*Math.cos(i*2*Math.PI/5)],svg=tela(W,H,'Five states on a ring','19rem'),box=el('div'),cd=codice(null,'def MCMC_sampler(C, A, steps=60):\n    M = C.shape[0]\n    i = np.random.randint(M)\n    for t in range(steps):\n        new_i = (i + np.random.choice([-1,1])) % M\n        if np.random.rand() < A[new_i,i]:\n            i = new_i\n    return i'),sp=spia(null),o=out(),again=btn('Another walk');let S=[],sd=5;
    const nuova=()=>{const r=seme(sd++);let i=Math.floor(r()*5);S=[{l:2,i,t:''}];for(let t=0;t<8;t++){const n=RI(i,r()<.5?-1:1),u=r(),a=A5(n,i);S.push({l:4,i,n,t});const ok=u<a;S.push({l:5,i,n,t,u,a,ok});if(ok){i=n;S.push({l:6,i,n,t,u,a,ok,m:1})}}};nuova();affianca(h,[svg],[cd.el,sp.el]).classList.add('largo2');
    const pl=passi(h,S.length-1,k=>{const q=S[k];cd.hl(q.l,q.l===5?(q.ok?'g':'r'):'');let s='';for(let i=0;i<5;i++){const [x,y]=P(i),[X,Y]=P((i+1)%5);s+=line(x.toFixed(1),y.toFixed(1),X.toFixed(1),Y.toFixed(1),'#4d3f59',2.4)}
      if(q.n!==undefined&&!q.m){const [x,y]=P(q.i),[X,Y]=P(q.n);s+=freccia(x,y,X,Y,{c:q.l===4?PUR:q.ok?GRN:RED,w:4,r1:20,r2:26})}for(let i=0;i<5;i++){const [x,y]=P(i),r=12+30*Math.sqrt(TGT[i])*.95;s+=nodo(x,y,i,{r,s:17,f:i===q.i?'#1d5648':'#10181c',c:i===q.i?'#fff':TEAL,w:i===q.i?4:2});const g=1+((r+17)/100);s+=tx((165+(x-165)*g).toFixed(1),(145+(y-145)*g+5).toFixed(1),TGT[i].toFixed(2),{s:13.5,f:TEAL})}
      s+=tx(165,150,q.t===''?'start':'t = '+q.t,{s:15,f:'#bbb'});svg.innerHTML=s;sp.set([['i',q.i,TEAL],['new_i',q.n===undefined?'':q.n,PUR],['A[new_i,i]',q.a===undefined?'':fe(q.a,3),GRN],['rand',q.u===undefined?'':q.u.toFixed(3)]]);
      o.innerHTML=q.l===2?'Start from a random state.':q.l===4?'Propose: from '+q.i+' to '+q.n+'.':q.l===5?(q.ok?bene('Accepted')+': '+q.u.toFixed(3)+' &lt; '+fe(q.a,3)+'.':male('Refused')+': '+q.u.toFixed(3)+' ≥ '+fe(q.a,3)+'. The loop goes on with the same i.'):'The current state is now '+q.i+'.'},{ms:1200});again.onclick=()=>{nuova();pl.reset(S.length-1)};h.append(riga(again),o);
  })();
  /* frequencies of the samples */
  (function(){
    const h=$('#c8freq');let k=2,N=0,c=[0,0,0,0,0];const svg=tela(600,270,'Frequencies of the samples and target','36rem'),o=out(),b1=btn('100 walks'),b2=pieno('10,000 walks'),z=btn('Clear');const vai=n=>{for(let q=0;q<n;q++){let i=Math.floor(Math.random()*5);for(let t=0;t<k;t++){const w=RI(i,Math.random()<.5?-1:1);if(Math.random()<A5(w,i))i=w}c[i]++}N+=n;draw(1)};b1.onclick=()=>vai(100);b2.onclick=()=>vai(10000);z.onclick=()=>{N=0;c=[0,0,0,0,0];draw()};
    h.append(legend([[TEAL,'frequency of the samples','box'],[PINK,'target','dash']]),svg,cur('steps per walk',0,60,1,k,v=>{k=v;N=0;c=[0,0,0,0,0];draw()}),riga(b1,b2,z),o);const m=missione(h,'diecimila','With at least 10,000 walks, bring every frequency within 0.01 of the target.');
    function draw(u){const f=c.map(v=>N?v/N:0);svg.innerHTML=barre(f,TGT,70,225,66,400,34,[0,1,2,3,4]);const d=Math.max(...f.map((v,i)=>Math.abs(v-TGT[i]))),ok=N>=10000&&d<=.01;o.innerHTML=N?num(fk(N))+' samples, '+k+(k===1?' step':' steps')+' each. Largest gap: '+num(d.toFixed(3))+'.<br>'+(ok?bene('The sampler works.'):N<10000?'Few samples: part of the gap is luck.':k<6?'More walks will not help: with '+k+(k===1?' step':' steps')+' the start is not forgotten yet.':'Almost. A few more walks.'):'No samples yet. Choose how long each walk is, then run.';if(u)m(ok)}
    {const r=seme(9);for(let q=0;q<100;q++){let i=Math.floor(r()*5);for(let t=0;t<k;t++){const w=RI(i,r()<.5?-1:1);if(r()<A5(w,i))i=w}c[i]++}N=100}draw();
  })();
};
/* challenge: eight coins on a ring of four */
LAB[8]=function(){
  const h=$('#lab8'),win=sfida(h,'monete','every pair balanced, no move wasted'),T=[.1,.2,.3,.4],VAL=[1,3/4,2/3,1/2,1/4],TX=['1','3/4','2/3','1/2','1/4'],P=[[170,80],[490,80],[490,300],[170,300]],PAIR=[[0,1],[1,2],[2,3],[3,0]];let A={},last=null;PAIR.forEach(([a,b])=>{A[a+'>'+b]=0;A[b+'>'+a]=0});
  const svg=tela(660,380,'Four states on a ring with an acceptance on every arrow','42rem'),o=out(),z=btn('Start again');z.onclick=()=>{Object.keys(A).forEach(k=>A[k]=0);last=null;draw()};h.append(svg,riga(z),o);toccabile(svg,k=>{A[k]=(A[k]+1)%5;last=k;draw(1)});
  const stato=([a,b])=>{const u=VAL[A[a+'>'+b]],v=VAL[A[b+'>'+a]],eq=Math.abs(T[a]*u-T[b]*v)<1e-9;return eq?Math.max(u,v)===1?2:1:0};
  function draw(u){let s='';PAIR.forEach(q=>{const st=stato(q),c=st===2?GRN:st===1?YEL:'#8a5a55';[[q[0],q[1]],[q[1],q[0]]].forEach(([i,j])=>{s+=freccia(P[i][0],P[i][1],P[j][0],P[j][1],{c,w:3,k:-.1,r1:44,r2:48})})});
    PAIR.forEach(q=>{[[q[0],q[1]],[q[1],q[0]]].forEach(([i,j])=>{const dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1],L=Math.hypot(dx,dy),mx=(P[i][0]+P[j][0])/2-dy/L*(L*.05+17)*1,my=(P[i][1]+P[j][1])/2+dx/L*(L*.05+17),k=i+'>'+j,on=k===last;s+='<g class="tocca" data-t="'+k+'">'+rect((mx-26).toFixed(1),(my-16).toFixed(1),52,32,on?'#17303a':'#121a1e',on?BLUE:'#5a6a72',' rx="9" stroke-width="'+(on?2.4:1.4)+'"')+tx(mx.toFixed(1),(my+5.5).toFixed(1),TX[A[k]],{s:16,f:'#fff',w:600})+'</g>'})});
    T.forEach((t,i)=>{s+=nodo(P[i][0],P[i][1],i+1,{r:38,s:22,f:'#0f1a1c',c:TEAL,w:3})+tx(P[i][0],P[i][1]+27,t.toFixed(1),{s:13.5,f:TEAL,w:600})});svg.innerHTML=s;const n=PAIR.filter(q=>stato(q)===2).length;let t='Four pairs to balance. Tap a number.';
    if(last){const [i,j]=last.split('>').map(Number),f=(a,b)=>T[a].toFixed(1)+' × 1/2 × '+TX[A[a+'>'+b]]+' = '+fe(T[a]*.5*VAL[A[a+'>'+b]],4),q=PAIR.find(q=>q.includes(i)&&q.includes(j)),st=stato(q);t='From '+(i+1)+' to '+(j+1)+': '+f(i,j)+'. Back: '+f(j,i)+'.<br>'+(st===2?bene('Even')+'. ':st===1?'Even, but both coins refuse more often than they need to. ':male('Not even')+'. ')+'Pairs done: '+n+' of 4.'}
    if(n===4)t=bene('All balanced')+': run this chain long enough and it visits the four states 10%, 20%, 30% and 40% of the time.';o.innerHTML=t;if(u&&n===4)win()}
  draw();
};
EX['8a']=()=>({q:'Two states, target \\(\\prho = (0.2,\\ 0.8)\\). From each state the only possible proposal is the other one, so \\(\\Cm_{12} = \\Cm_{21} = 1\\). What is the acceptance of the move from 2 to 1, and what is \\(\\Qm_{22}\\)?',f:[{l:'\\(\\Am_{12}\\)',a:.25,t:.001},{l:'\\(\\Qm_{22}\\)',a:.75,t:.001}],
  h:'The proposals are symmetric: only the ratio of the target probabilities counts. The first index is the destination.',s:'\\(\\Am_{12} = \\min(1,\\ 0.2/0.8) = 0.25\\). From 2 you leave with probability \\(1 \\cdot 0.25\\), so you stay with probability 0.75.'});
EX['8b']=()=>({q:'Take the three rooms and the proposals of the worked example, but with target \\(\\prho = \\left(\\tfrac12, \\tfrac13, \\tfrac16\\right)\\). What are the probabilities of staying in state 1 and in state 3?',f:[{l:'\\(\\Qm_{11}\\)',a:2/3,t:.004},{l:'\\(\\Qm_{33}\\)',a:0,t:.004}],
  h:'From 1 and from 3 the only proposal is state 2, with probability 1. Compute the two acceptances with the general formula, not the symmetric one.',s:'\\(\\Am_{21} = \\frac{1/2 \\,\\cdot\\, 1/3}{1 \\,\\cdot\\, 1/2} = \\tfrac13\\), so \\(\\Qm_{11} = 1 - \\tfrac13 = \\tfrac23\\). \\(\\Am_{23} = \\min\\left(1, \\frac{1/2 \\,\\cdot\\, 1/3}{1 \\,\\cdot\\, 1/6}\\right) = 1\\), so from 3 he always leaves and \\(\\Qm_{33} = 0\\).'});
QZ['8a']=()=>[{q:'In 10 ticks the guard proposes 10 moves, and 6 of them are refused. How many states does his recorded trajectory gain?',o:['4','6','10','16'],a:2,e:'One per tick. A refusal records the current state once more, and that repetition is what gives likely states their weight.',h:'Does the clock stop when he stays where he is?'}];
QZ['8b']=()=>[{q:'Proposals are symmetric, \\(\\prho_i = 0.06\\) and \\(\\prho_j = 0.08\\). What are the acceptances of the moves \\(j \\to i\\) and \\(i \\to j\\)?',o:['0.75 and 1','1 and 0.75','0.06 and 0.08','0.75 and 0.25'],a:0,e:'Towards the less likely state: \\(0.06/0.08 = 0.75\\). Towards the more likely one the ratio is above 1, so the move is always accepted.',h:'Which of the two moves goes towards the more likely state?'}];
QZ['8c']=()=>[{q:'The sampler has an <code>if</code> without an <code>else</code>. What happens when <code>np.random.rand()</code> is not below <code>A[new_i,i]</code>?',o:['The proposal is repeated until one is accepted','The walk restarts from a random state','<code>i</code> keeps its value and the loop moves on to the next step','The function returns early'],a:2,e:'Staying put is a legitimate step of the chain. Repeating the proposal until it is accepted would give a different chain, with the wrong frequencies.',h:'Read the line after the <code>if</code>: which variable changes only there?'}];
QZ['8']=()=>[
  {q:'What is the idea behind the "detailed balance" condition of Metropolis-Hastings?',o:['All the states must have the same probability, so that none of them is preferred','Every state must be reachable from every other one, in some number of steps','The acceptance must be the same in the two directions, for every pair of states','For every pair of states the flow one way equals the flow back, so the target does not change'],a:3,e:'If all pairs are even, each state gets back exactly what it gives, and \\(\\prho\\) is stationary. This is one of the theory questions of the past exams.',h:'Balance of what, between whom?'},
  {q:'A chain leaves \\(\\prho\\) unchanged. Must it satisfy detailed balance?',o:['Yes, the two conditions are equivalent','No: flows that go round in a circle can keep every state even','Yes, at least when the proposals are symmetric and the chain is connected','No, and in that case it does not converge either'],a:1,e:'Detailed balance is sufficient, not necessary. What is necessary and sufficient is global balance.',h:'Think of the second of the three chains you had to recognize.'},
  {q:'From state 1 you propose states 2 and 3 with probability 1/2 each. The acceptances are \\(\\Am_{21} = 0.4\\) and \\(\\Am_{31} = 1\\). What is \\(\\Qm_{11}\\)?',o:['0','0.7','0.6','0.3'],a:3,e:'\\(\\Qm_{21} = 0.2\\) and \\(\\Qm_{31} = 0.5\\), so what stays is \\(1 - 0.2 - 0.5 = 0.3\\).',h:'First find the two probabilities of really leaving.'},
  {q:'You know a target only up to a constant: the three states have weights 3, 1 and 4. Proposals are symmetric. Can you run the algorithm, and what is the acceptance from the third state to the second?',o:['Yes, 0.25','No, you must first divide by the sum','Yes, 1','Yes, 0.125'],a:0,e:'Only the ratio \\(1/4\\) enters: dividing both weights by 8 would not change it. That is why the method works where the sum is out of reach.',h:'Write the acceptance as a ratio and see what cancels.'},
  {q:'Four states on a ring, equal target probabilities, proposals one step forward or back. What goes wrong?',o:['Some states can never be reached, whatever the start','The chain alternates for ever between even and odd states','The acceptances are all zero, so the chain never moves','Nothing: from any start it converges to 1/4 each'],a:1,e:'With equal targets no move is ever refused, so at every tick the parity changes. The probabilities never settle, although \\((1/4, 1/4, 1/4, 1/4)\\) is stationary.',h:'Where can he be after an even number of steps?'}
];
})();

/* Lesson 9: Boltzmann distribution, acceptance rule, cooling */
(function(){
STELLE[9]=['cristallo','spartiacque','meta','raro','secolo','decimo','fuga','cento','sfida|cp|termostato'];
/* landscapes: cosine arcs between the given extremes */
const paesaggio=(A,N,ripidi)=>{const C=[];for(let i=0;i<N;i++){let k=0;while(k<A.length-2&&i>A[k+1][0])k++;const [a,p]=A[k],[b,r]=A[k+1],u=(i-a)/(b-a);C.push(ripidi&&k===0?r+(p-r)*(1-Math.sin(Math.PI/2*u)):ripidi&&k===A.length-2?p+(r-p)*(1-Math.cos(Math.PI/2*u)):p+(r-p)*(1-Math.cos(Math.PI*u))/2)}return C};
const N2=41,L2=paesaggio([[0,8],[10,3],[19,5.4],[29,1],[40,7.5]],N2,true),VETTA=19;
const N5=61,L5=paesaggio([[0,8],[6,3.6],[12,5.6],[19,2.8],[27,6.2],[34,3.4],[40,5.8],[48,1],[54,4.6],[60,8]],N5);
const mossa=(C,x,T,r)=>{const y=x+((r||Math.random)()<.5?-1:1);if(y<0||y>=C.length)return x;const d=C[y]-C[x];return d<=0||(T>0&&(r||Math.random)()<Math.exp(-d/T))?y:x};
const boltz=(C,T)=>{const m=Math.min(...C),w=C.map(c=>Math.exp(-(c-m)/T)),z=w.reduce((a,b)=>a+b);return w.map(v=>v/z)};
const ft=T=>T===0?'0':T<1?T.toFixed(2):T<10?T.toFixed(1):T.toFixed(0);
/* axes of a landscape with the costs drawn as a stepped line of dots */
const terra=(C,W,H,o)=>{o=o||{};const A=assi({W,H,x:[-1,C.length],y:[o.y0||0,8.6],l:46,b:o.b||34,t:o.t||12});return {A,disegna:()=>A.base([],[0,2,4,6,8],'','cost',o.g)+A.clip(A.poli(C.map((c,i)=>[i,c]),YEL,3))}};
INIT[9]=function(){
  codeHL($('#lezione-9'));
  /* the metal */
  (function(){
    const h=$('#c9metal'),N=60,D=8;let s,S=100,t=0,fatto=false;const cv=el('canvas','pix');cv.width=cv.height=N*D;cv.style.cssText='width:100%;max-width:23rem';cv.setAttribute('role','img');cv.setAttribute('aria-label','A square of metal made of small grains with three orientations');const c=cv.getContext('2d'),o=out(),reg=el('div','ctl');
    const caldo=()=>{const r=Math.random;s=new Int8Array(N*N);for(let k=0;k<N*N;k++)s[k]=Math.floor(r()*3)},nb=(k,q)=>{const r=(k/N)|0,x=k%N;return (s[((r+1)%N)*N+x]===q)+(s[((r+N-1)%N)*N+x]===q)+(s[r*N+(x+1)%N]===q)+(s[r*N+(x+N-1)%N]===q)};
    const rotti=()=>{let b=0;for(let k=0;k<N*N;k++){const r=(k/N)|0,x=k%N;b+=(s[((r+1)%N)*N+x]!==s[k])+(s[r*N+(x+1)%N]!==s[k])}return b/(2*N*N)};
    const spazza=T=>{for(let u=0;u<N*N;u++){const k=(Math.random()*N*N)|0,q=(s[k]+1+((Math.random()*2)|0))%3,d=nb(k,s[k])-nb(k,q);if(d<=0||(T>0&&Math.random()<Math.exp(-d/T)))s[k]=q}};
    const T=()=>t===0?1.6:1.6*(1-t/S);const go=corsa('Heat, then cool',()=>{const n=Math.max(1,Math.round(S/130));for(let q=0;q<n&&t<S;q++){t++;spazza(T())}draw(1);return t<S},45,'Stop');const avvia=go.start;go.start=()=>{if(t===0||t>=S){caldo();t=0;fatto=false}avvia()};go.onclick=()=>go.attivo()?go.stop():go.start();
    h.append(scelta('Cooling time',[[15,'plunge in water'],[100,'fast'],[1000,'slow']],S,v=>{go.stop();S=v;t=0;caldo();draw()}),cv,riga(go),o);const m=missione(h,'cristallo','Cool the metal until fewer than 3.5% of the neighbours disagree.');
    function draw(u){const T0=T()/1.6,K=[['#3b5563','#ffb45a'],['#7f9dab','#ffe08a'],['#c9dbe3','#fff4cf']].map(([a,b])=>sfuma(a,b,T0*.9));for(let k=0;k<N*N;k++){c.fillStyle=K[s[k]];c.fillRect((k%N)*D,((k/N)|0)*D,D,D)}const b=rotti(),fine=t>=S;o.innerHTML='Temperature '+num(T().toFixed(2))+'. Neighbours that disagree: '+num((100*b).toFixed(1)+'%')+'.<br>'+(t===0?'Molten: every grain points where it likes.':!fine?'Cooling...':b<.035?bene('Almost a perfect crystal.'):b<.1?'Large regions, but with borders between them.':male('Full of defects')+': it froze before it could settle.');if(u&&fine)m(b<.035)}
    caldo();for(let q=0;q<8;q++)spazza(1.6);draw();
  })();
  /* greedy descent on two valleys */
  (function(){
    const h=$('#c9trap');let x=null,x0=null,id=null,best=99;const W=640,H=310,{A,disegna}=terra(L2,W,H),svg=tela(W,H,'A landscape with two valleys and a ball','40rem'),o=out();h.append(legend([[YEL,'cost'],[PINK,'the ball','dot']]),svg,o);const m=missione(h,'spartiacque','Find the leftmost state from which the ball reaches the deep valley.');
    toccabile(svg,k=>{if(id)clearInterval(id);x=x0=+k;draw();const tic=()=>{const n=[x-1,x+1].filter(y=>y>=0&&y<N2&&L2[y]<L2[x]).sort((a,b)=>L2[a]-L2[b]);if(!n.length){clearInterval(id);id=null;draw(1);return}x=n[0];draw()};id=setInterval(tic,calmo()?0:70)});
    function draw(fine){let s=disegna();for(let i=0;i<N2;i++)s+='<g class="tocca" data-t="'+i+'">'+rect((A.X(i)-7.2).toFixed(1),12,14.4,H-46,'transparent')+punto(A.X(i),A.Y(L2[i]),3.6,x0===i?PINK:'#b9b300')+'</g>';s+=tx(A.X(10),H-14,'left valley, cost 3',{s:13.5,f:'#ccc'})+tx(A.X(29),H-14,'deep valley, cost 1',{s:13.5,f:'#ccc'});if(x!==null){if(x0!==x)s+=punto(A.X(x0),A.Y(L2[x0]),8,'none',' stroke="'+PINK+'" stroke-width="1.6" stroke-dasharray="3 3"');s+=punto(A.X(x),A.Y(L2[x])-11,10,PINK,' stroke="#000" stroke-width="2"')}svg.innerHTML=s;
      if(x===null){o.innerHTML='Tap anywhere on the landscape.';return}if(!fine){o.innerHTML='Rolling from state '+x0+'...';return}if(x===29&&x0<best)best=x0;o.innerHTML='From state '+num(x0)+' it stops in state '+num(x)+', at cost '+num(fe(L2[x],1))+'. '+(x===29?bene('The best state.'):male('Stuck')+': both neighbours cost more.')+(best<99?'<br>Leftmost success so far: state '+best+'.':'');m(x===29&&x0===VETTA)}
    draw();
  })();
  /* the five costs of the lecture */
  (function(){
    const h=$('#c9boltz'),C=[12,2,5,8,21];let T=20;const svg=tela(640,330,'Five costs and their Boltzmann probabilities','40rem'),o=out(),v2=v=>.5*Math.pow(400,v/100),inv=t=>100*Math.log(t/.5)/Math.log(400);T=v2(Math.round(inv(20)));h.append(legend([[YEL,'cost','box'],[TEAL,'probability','box']]),svg,cur('temperature T',0,100,1,Math.round(inv(20)),v=>{T=v2(v);draw(1)},v=>ft(v2(v))),o);
    const m=missione(h,'meta','Find the temperature at which the cheapest state has about half of the probability.');
    function draw(u){const p=boltz(C,T);let s=line(40,130,610,130,'#888',1.4)+line(40,290,610,290,'#888',1.4)+tx(26,90,'cost',{s:13.5,f:GRAY,x:' transform="rotate(-90 26 90)"'})+tx(26,230,'probability',{s:13.5,f:GRAY,x:' transform="rotate(-90 26 230)"'});C.forEach((c,i)=>{const x=62+i*112,H=c*5,P=p[i]*125;s+=rect(x,130-H,72,H,YEL,null,' rx="3" fill-opacity=".85"')+lbl(x+36,122-H,c,'#fff',{s:15,w:600})+rect(x,(290-P).toFixed(1),72,P.toFixed(1),TEAL,null,' rx="3" fill-opacity=".85"')+lbl(x+36,(281-P).toFixed(1),p[i]<.001?'<0.001'.replace('<','&lt;'):p[i].toFixed(3),'#fff',{s:15,w:600})+tx(x+36,312,'state '+i,{s:13.5,f:'#bbb'})});svg.innerHTML=s;
      o.innerHTML='At T = '+num(ft(T))+' the state of cost 2 has probability '+num(p[1].toFixed(3))+', the one of cost 21 '+num(p[4]<.001?'less than 0.001':p[4].toFixed(3))+'.<br>'+(T>90?'So hot that costs hardly matter.':T<1?'So cold that only the cheapest counts.':'Cheaper means more likely.');if(u)m(Math.abs(p[1]-.5)<=.02)}
    draw();
  })();
  /* the same on the landscape */
  (function(){
    const h=$('#c9land');let T=8;const W=640,H=330,{A,disegna}=terra(L2,W,H,{b:24}),svg=tela(W,H,'Cost and probability along the landscape','40rem'),o=out(),v2=v=>.1*Math.pow(1000,v/100);T=v2(63);h.append(legend([[YEL,'cost'],[TEAL,'probability at temperature T','box']]),svg,cur('temperature T',0,100,1,63,v=>{T=v2(v);draw()},v=>ft(v2(v))),o);
    function draw(){const p=boltz(L2,T),mx=Math.max(...p);let s='';p.forEach((v,i)=>{const H1=v/mx*240;s+=rect((A.X(i)-6.4).toFixed(1),(H-24-H1).toFixed(1),12.8,H1.toFixed(1),TEAL,null,' fill-opacity=".5"')});s=disegna()+s+A.clip(A.poli(L2.map((c,i)=>[i,c]),YEL,3))+lbl(A.X(29),A.Y(1)-16,'x*',PINK,{s:17,w:600});svg.innerHTML=s;const l=p.slice(0,VETTA).reduce((a,b)=>a+b,0),r=1-l-p[VETTA];
      o.innerHTML='At T = '+num(ft(T))+': '+num((100*l).toFixed(0)+'%')+' of the probability is in the left valley, '+num((100*r).toFixed(0)+'%')+' in the deep one. The best state alone holds '+num((100*p[29]).toFixed(1)+'%')+'.'}
    draw();
  })();
  /* rare good states */
  (function(){
    const h=$('#c9many'),B=[];for(let k=0;k<=20;k++){let b=1;for(let i=0;i<k;i++)b=b*(20-i)/(i+1);B.push(Math.round(b))}let T=2;const svg=tela(640,390,'How many configurations, how likely each one, and how likely each cost','40rem'),o=out();
    h.append(svg,cur('temperature T',.2,5,.05,T,v=>{T=v;draw(1)},v=>v.toFixed(2)),o);const m=missione(h,'raro','Find a temperature at which the cost you see most often is exactly 3.');
    function draw(u){const w=B.map((_,k)=>Math.exp(-k/T)),q=B.map((b,k)=>b*w[k]),z=q.reduce((a,b)=>a+b),P=q.map(v=>v/z),mx=Math.max(...P),top=P.indexOf(mx);let s='';const R=(y,V,c,t)=>{s+=tx(20,y-86,t,{s:14.5,f:c,a:'start',w:600})+line(20,y,630,y,'#777',1.3);V.forEach((v,k)=>{const H=v*76;s+=rect(24+k*29,(y-H).toFixed(1),23,Math.max(H,v>0?.8:0).toFixed(1),c,null,' rx="2" fill-opacity="'+(c===TEAL&&k===top?1:.72)+'"')})};
      R(100,B.map(b=>b/184756),GRAY,'how many configurations have this cost');R(222,w,YEL,'how likely is each one, compared with cost 0');R(344,P.map(v=>v/mx),TEAL,'product: how often you see this cost');for(let k=0;k<=20;k++)s+=tx(35.5+k*29,363,k,{s:12.5,f:k===top?'#fff':GRAY,w:k===top?700:0});s+=tx(325,383,'cost: number of switches that are on',{s:13.5,f:GRAY});svg.innerHTML=s;
      o.innerHTML='The single most likely configuration always costs 0. The cost you see most often is '+num(top)+', '+num((100*mx).toFixed(0)+'%')+' of the time.'+(top===0?'<br>Cold enough: now the best one also wins in practice.':'');if(u)m(top===3)}
    draw();
  })();
  /* Z has too many terms */
  (function(){
    const h=$('#c9z');let n=8;const o=out(),big=el('div','eq'),bar=tela(640,120,'Time to compute the constant on a logarithmic scale','40rem'),fac=k=>{let f=1;for(let i=2;i<=k;i++)f*=i;return f},sup=v=>String(v).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');h.append(big,bar,cur('cities n',4,30,1,n,v=>{n=v;draw(1)}),o);const m=missione(h,'secolo','Find the smallest number of cities for which the sum takes more than a century.');
    function draw(u){const R=fac(n-1)/2,s=R/1e9,e=Math.floor(Math.log10(R)),anni=s/3.156e7;big.innerHTML='\\[ \\frac{('+n+'-1)!}{2} = '+(R<1e7?fk(R).replace(/,/g,'{,}'):(R/Math.pow(10,e)).toFixed(2)+' \\times 10^{'+e+'}')+'\\ \\text{routes} \\]';renderMath(big);
      const X=v=>20+(v+9)/33*600,v=Math.log10(s),M=[[-9,'1 ns'],[-3,'1 ms'],[0,'1 s'],[4.94,'1 day'],[9.5,'1 century'],[17.64,'age of the universe']];let t=line(20,60,620,60,'#777',2)+rect(20,52,Math.max(3,X(clamp(v,-9,24))-20).toFixed(1),16,s>3.156e9?RED:TEAL,null,' rx="6"');M.forEach(([p,l],i)=>{t+=line(X(p),44,X(p),76,'#aaa',1.4)+tx(X(p),i%2?34:98,l,{s:13.5,f:'#ccc'})});bar.innerHTML=t;
      const q=s<1e-3?(s*1e6).toFixed(s<1e-5?3:0)+' microseconds':s<1?(s*1e3).toFixed(1)+' milliseconds':s<120?s.toFixed(1)+' seconds':s<7200?(s/60).toFixed(0)+' minutes':s<172800?(s/3600).toFixed(0)+' hours':anni<1?(s/86400).toFixed(0)+' days':anni<1e6?fk(Math.round(anni*(anni<100?10:1))/(anni<100?10:1))+' years':(anni/Math.pow(10,Math.floor(Math.log10(anni)))).toFixed(1)+' × 10'+sup(Math.floor(Math.log10(anni)))+' years';
      o.innerHTML='To compute \\(Z\\): '+num(q)+'. '+(s>3.156e9?male('Hopeless.'):s>60?'Getting long.':'Easy.')+'<br>To compute one acceptance: one difference of costs, whatever n is.';renderMath(o);if(u)m(n===22)}
    draw();
  })();
  /* the acceptance curve */
  (function(){
    const h=$('#c9acc');let b=.5,d=1;const A=assi({W:600,H:300,x:[-3,6],y:[0,1.12],l:64,b:44}),svg=tela(600,300,'Acceptance probability against cost difference','38rem'),o=out();h.append(legend([[GRN,'acceptance'],[YEL,'the move you are considering','dot']]),svg,cur('inverse temperature β',0,6,.05,b,v=>{b=v;draw(1)},v=>v.toFixed(2)),cur('change of cost Δc',-3,6,.25,d,v=>{d=v;draw(1)},v=>(v>0?'+':'')+f2(v)),o);const m=missione(h,'decimo','Choose β so that a move that costs 2 more is accepted about once in ten.');
    function draw(u){const f=x=>x<=0?1:Math.exp(-b*x),a=f(d);svg.innerHTML=A.base([-3,-2,-1,0,1,2,3,4,5,6],[0,.25,.5,.75,1],'change of cost','probability of accepting')+line(A.X(0),14,A.X(0),A.Y(0),'#555',1.4,' stroke-dasharray="4 4"')+tx(A.X(-1.5),A.Y(.5),'better',{s:15,f:GRN})+tx(A.X(3),A.Y(1.05),'worse',{s:15,f:RED})+A.clip(A.curva(f,GRN,3.4,'',260))+line(A.X(d),A.Y(0),A.X(d),A.Y(a),YEL,1.6,' stroke-dasharray="4 4"')+punto(A.X(d),A.Y(a),8,YEL,' stroke="#000" stroke-width="2"');
      o.innerHTML=(d<=0?'The move does not worsen the cost: '+bene('accepted for sure')+'.':'\\(e^{-'+fe(b,2)+' \\times '+fe(d,2)+'} = '+a.toFixed(3)+'\\): accepted '+num(a<.005?'almost never':'about '+(100*a<1.5?'once':(100*a).toFixed(0)+' times')+' in 100')+'.')+'<br>'+(b===0?'β = 0: everything goes.':b>=5?'Very picky: almost greedy.':'T = 1/β = '+(1/b).toFixed(2)+'.');renderMath(o);if(u)m(d===2&&Math.abs(a-.1)<=.012)}
    draw();
  })();
  /* a chain at fixed temperature */
  (function(){
    const h=$('#c9walk');let T=.3,x=10,t=0,cn=new Float64Array(N2),fu=0;const W=640,H=310,{A,disegna}=terra(L2,W,H,{b:24}),svg=tela(W,H,'A chain moving on the landscape at a fixed temperature','40rem'),o=out();
    const zero=()=>{x=10;t=0;fu=0;cn=new Float64Array(N2)},go=corsa('Run',()=>{for(let k=0;k<12;k++){x=mossa(L2,x,T);t++;cn[x]++;if(!fu&&x>=24){fu=t;draw(1)}}draw(1);return t<20000},33),z=btn('Back to the left valley');z.onclick=()=>{go.stop();zero();draw()};
    h.append(legend([[YEL,'cost'],[TEAL,'time spent so far','box'],[PINK,'current state','dot']]),svg,cur('temperature T',.1,6,.1,T,v=>{T=v;go.stop();zero();draw()},v=>v.toFixed(1)),riga(go,z),o);const m=missione(h,'fuga','Reach the deep valley within 600 steps.');
    function draw(u){const mx=Math.max(1,...cn);let s=disegna();cn.forEach((v,i)=>{if(v)s+=rect((A.X(i)-6.4).toFixed(1),(H-24-v/mx*150).toFixed(1),12.8,(v/mx*150).toFixed(1),TEAL,null,' fill-opacity=".55"')});s+=punto(A.X(x),A.Y(L2[x])-11,10,PINK,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const r=Array.from(cn).slice(VETTA+1).reduce((a,b)=>a+b,0);
      o.innerHTML='Step '+num(fk(t))+'. '+(fu?'It crossed the hill at step '+num(fk(fu))+' and has spent '+num((100*r/t).toFixed(0)+'%')+' of its time on the right.':t?'Still on the left side.':'At the bottom of the left valley.')+'<br>'+(fu&&fu<=600?bene('Quick escape.')+' If you were slow before, that was the temperature, or luck.':T<.5?'At this temperature single uphill steps happen, but climbing the whole hill is very rare.':T>4?'So hot that it hardly notices the valleys.':'Uphill steps happen, but it takes a run of them.');if(u)m(fu>0&&fu<=600)}
    draw();
  })();
  /* one hundred chains cooling together */
  (function(){
    const h=$('#c9cool');let S=300,T0=.2,t=0,P;const n=100,W=640,H=330,{A,disegna}=terra(L2,W,H,{b:24}),svg=tela(W,H,'One hundred chains cooling on the landscape','40rem'),o=out(),semina=()=>{P=Array.from({length:n},()=>Math.floor(Math.random()*N2));t=0},T=()=>t>=S?0:T0*(1-t/S);
    const go=corsa('Cool down',()=>{const k=Math.ceil(S/90);for(let q=0;q<k&&t<S;q++){const Tq=T();for(let i=0;i<n;i++)P[i]=mossa(L2,P[i],Tq);t++}if(t>=S)for(let i=0;i<n;i++)for(let g=0;g<40;g++){const y=[P[i]-1,P[i]+1].filter(v=>v>=0&&v<N2&&L2[v]<L2[P[i]])[0];if(y===undefined)break;P[i]=y}draw(1);return t<S},40,'Stop'),av=go.start;go.start=()=>{if(t>=S||t===0)semina();av()};go.onclick=()=>go.attivo()?go.stop():go.start();
    const riparti=()=>{go.stop();semina();draw()};h.append(svg,scelta('Steps for the whole cooling',[[300,'300'],[3000,'3,000'],[30000,'30,000']],S,v=>{S=v;riparti()}),cur('starting temperature',.2,4,.1,T0,v=>{T0=v;riparti()},v=>v.toFixed(1)),riga(go),o);const m=missione(h,'cento','Bring at least 90 chains out of 100 into the deep valley.');
    function draw(u){const cn={};let s=disegna();P.forEach(x=>{const k=cn[x]=(cn[x]||0)+1;if(k<=26)s+=punto(A.X(x)+(((k-1)%2)*7-3.5)*(k>13?1:0),A.Y(L2[x])-7-((k-1)%13)*9.4,4,PINK,' fill-opacity=".9"')});Object.keys(cn).map(Number).forEach(x=>{if(cn[x]>13&&![-2,-1,1,2].some(d=>(cn[x+d]||0)>cn[x]||cn[x+d]===cn[x]&&d<0))s+=lbl(A.X(+x),A.Y(L2[x])-7-13*9.4-2,cn[x],'#fff',{s:15,w:600})});svg.innerHTML=s;const r=P.filter(x=>x>VETTA).length,fine=t>=S;
      o.innerHTML=(t===0?'A hundred chains in random states.':'Temperature '+num(T().toFixed(2))+', step '+num(fk(t))+' of '+fk(S)+'.')+' In the deep valley: '+num(r)+'.<br>'+(!fine?'':r>=90?bene('Slow enough, and hot enough at the start.'):r>=70?'Better than chance. More time would help.':T0<.6?'Too cold from the beginning: this is just greedy.':'Cooled too fast: they froze on the wrong side.');if(u&&fine)m(r>=90)}
    semina();draw();
  })();
};
/* challenge: the reader is the thermostat */
LAB[9]=function(){
  const h=$('#lab9'),win=sfida(h,'termostato','end in the deepest of four valleys'),W=660,H=330,{A,disegna}=terra(L5,W,H,{b:24}),svg=tela(W,H,'Four valleys and a ball','42rem'),o=out(),S=12000;let T=0,x=6,t=0,tr=[],stato='',prove=0,vinte=0;
  const go=corsa('Start',()=>{for(let k=0;k<30&&t<S;k++){x=mossa(L5,x,T);t++}tr.push([t,T]);if(t>=S){for(let g=0;g<70;g++){const y=[x-1,x+1].filter(v=>v>=0&&v<N5&&L5[v]<L5[x]).sort((a,b)=>L5[a]-L5[b])[0];if(y===undefined)break;x=y}prove++;if(x===48){vinte++;stato='si';win()}else stato='no'}draw();return t<S},33,'Give up'),sl=cur('temperature T',0,5,.05,0,v=>{T=v;if(!go.attivo())draw()},v=>v.toFixed(2));
  go.onclick=()=>{if(go.attivo()){go.stop();stato='';t=0;tr=[];x=6;draw()}else{t=0;tr=[];x=6;stato='';go.start()}};h.append(svg,sl,riga(go),o);
  function draw(){let s=disegna();if(tr.length)s+='<path d="'+tr.map(([a,b],i)=>(i?'L':'M')+(A.X(-1)+a/S*(A.X(N5)-A.X(-1))).toFixed(1)+' '+(12+44-b/5*40).toFixed(1)).join('')+'" fill="none" stroke="'+ORG+'" stroke-width="2.4"/>'+tx(A.X(N5)-4,26,'your temperature',{s:13,f:ORG,a:'end'});s+=punto(A.X(x),A.Y(L5[x])-11,10,PINK,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const at=go.attivo&&go.attivo()&&t<S;
    o.innerHTML=stato==='si'?bene('The deepest valley, cost 1.')+' '+vinte+' of '+prove+(prove===1?' try.':' tries.'):stato==='no'?male('Stopped at cost '+fe(L5[x],1)+'.')+' '+(tr.length&&tr[tr.length-1][1]>1.5?'You were still hot at the end: the last drop was a gamble.':Math.max(...tr.map(v=>v[1]))<.5?'Too cold: crossing a hill took too long.':'Close. Try cooling more slowly around T = 1.')+' '+vinte+' of '+prove+'.':at?'Step '+num(fk(t))+' of '+fk(S)+', cost now '+num(fe(L5[x],1))+'.':'The ball starts in the first valley, cost 3.6. Heat it, let it travel, then cool it.'}
  draw();
};
EX['9a']=()=>({q:'You are in a configuration of cost 12 and the inverse temperature is \\(\\bbt = 0.5\\). With what probability do you accept a proposal of cost 15? And one of cost 8?',f:[{l:'cost 15',a:Math.exp(-1.5),t:.004},{l:'cost 8',a:1,t:.001}],
  h:'Compute the change of cost first, with its sign.',s:'To 15: \\(\\Dc = 3\\), so \\(e^{-0.5 \\cdot 3} = e^{-1.5} \\approx 0.223\\). To 8: \\(\\Dc = -4\\), an improvement, accepted with probability 1.'});
EX['9b']=()=>({q:'A problem has only two configurations, of cost 2 and 5. At temperature \\(\\Tt = 3\\), what is the Boltzmann probability of the cheaper one? And what becomes of it when \\(\\Tt\\) is enormous?',f:[{l:'at \\(\\Tt = 3\\)',a:1/(1+Math.exp(-1)),t:.003},{l:'enormous \\(\\Tt\\)',a:.5,t:.003}],
  h:'You may subtract the same number from both costs: the probabilities do not change.',s:'Weights \\(e^{-2/3}\\) and \\(e^{-5/3}\\): dividing by the first, 1 and \\(e^{-1} \\approx 0.368\\). So \\(1/1.368 \\approx 0.731\\). When \\(\\Tt\\) grows both weights tend to 1, and the probability to 1/2.'});
QZ['9a']=()=>[{q:'You add 100 to the cost of every state and keep the same temperature. What happens to the Boltzmann probabilities?',o:['They all become smaller','They become more uniform','They do not change','They concentrate on the minimum'],a:2,e:'Every weight is multiplied by the same factor \\(e^{-100/T}\\), and so is \\(Z\\). Only differences of cost matter.',h:'What factor appears in every exponential, and also in their sum?'}];
QZ['9b']=()=>[{q:'\\(\\bbt = 2\\) and a move worsens the cost by 0.5. How often is it accepted?',o:['About 37% of the time','About 78% of the time','Never','About 14% of the time'],a:0,e:'\\(e^{-2 \\cdot 0.5} = e^{-1} \\approx 0.37\\).',h:'Multiply the two numbers and put a minus in front.'}];
QZ['9c']=()=>[{q:'When the temperature is lowered, where does the next round of MCMC steps start from?',o:['From a new random configuration, to explore another region','From the best configuration seen so far, to lose nothing','From the global minimum, which is now easier to keep','From the configuration where the previous round stopped'],a:3,e:'Every time you continue from where you left: that state is already typical of a temperature only slightly higher.',h:'Look at the pseudocode: how many times is <code>x</code> initialized?'}];
QZ['9']=()=>[
  {q:'Why is there no universal scale of temperatures that works for every problem?',o:['Because every computer rounds the exponentials in its own way, and the scale moves','Because what counts is \\(\\bbt\\Dc\\), and the typical size of \\(\\Dc\\) changes from problem to problem','Because the temperature must be an integer, and for some problems no integer is suitable','Because \\(Z\\) is different for each problem, and you need it before you can choose \\(\\Tt\\)'],a:1,e:'A temperature is hot or cold only compared with the differences of cost between neighbours. Costs in metres and in kilometres need values of \\(\\bbt\\) a thousand times apart. A theory question of the past exams.',h:'Which product enters the acceptance?'},
  {q:'With \\(\\bbt = \\infty\\), what does the algorithm do?',o:['A random walk: every move is accepted, whatever it costs','It samples all the configurations with equal probability','The greedy algorithm: only moves that do not worsen the cost','Nothing, because the exponential is not defined'],a:2,e:'\\(e^{-\\infty}=0\\) for any worsening. That is why the last annealing step is a greedy finish.',h:'What is left of the acceptance when \\(\\Dc\\) is positive?'},
  {q:'Why is it so important that \\(Z\\) cancels?',o:['It has one term per configuration, and there are far too many to add up','It could be negative, and then the probabilities would make no sense','It depends on the starting state, which is chosen at random','It changes at every MCMC step, so you would have to update it'],a:0,e:'With 22 cities it would already take centuries. The ratio of two probabilities needs only the two costs.',h:'How many terms does the sum have for the traveling salesman?'},
  {q:'Two states have costs 4 and 6. At temperature 1, how many times more likely is the first?',o:['2 times','1.5 times','About 20 times','About 7.4 times'],a:3,e:'The ratio is \\(e^{-4}/e^{-6} = e^{2} \\approx 7.39\\).',h:'Write the ratio of the two exponentials: which difference appears?'},
  {q:'At a middling temperature a chain is usually found in a state of medium cost, not in the best one. Why?',o:['Because the medium states are individually more likely','Because there are many more medium states than good ones','Because the chain has not run long enough','Because the best state is never proposed'],a:1,e:'Each good state is individually more likely, but they are few. Number times probability is what you see.',h:'Think of the twenty switches: how many configurations cost 0, how many cost 10?'}
];
})();

/* Lesson 10: the simann function, its schedule, the acceptance rate, new problems */
(function(){
STELLE[10]=['sorpasso','passo2','termometro','colora','metodi','scambi','vicinato','sfida|cp|taratura'];
/* the lecture's optimizer: P has init, cost, prop, delta, acc, save */
function sa(P,o){const r=o.r||Math.random,B=[];for(let i=0;i<o.L-1;i++)B.push(o.b0+(o.L>2?(o.b1-o.b0)*i/(o.L-2):0));B.push(Infinity);P.init(r);let c=P.cost(),best=c,bs=P.save();const H=[];for(const b of B){let a=0;for(let t=0;t<o.M;t++){const m=P.prop(r),d=P.delta(m);if(d<=0||(b<Infinity&&r()<Math.exp(-b*d))){a++;P.acc(m);c+=d;if(c<best-1e-9){best=c;bs=P.save()}}}H.push([b,a/o.M,c,best])}return {best,bs,H}}
function TSP(n,sd){const r=seme(sd),X=Array.from({length:n},()=>[r(),r()]),D=X.map(a=>X.map(b=>Math.hypot(a[0]-b[0],a[1]-b[1])));const P={X,D,n,route:null,init(r){P.route=mescola(X.map((_,i)=>i),r)},cost(){let c=0;for(let i=0;i<n;i++)c+=D[P.route[i]][P.route[(i+1)%n]];return c},prop(r){let a=Math.floor(r()*n),b=(a+2+Math.floor(r()*(n-3)))%n;if(a>b)[a,b]=[b,a];return [a,b]},delta([a,b]){const R=P.route,p=R[a],q=R[(a+1)%n],u=R[b],v=R[(b+1)%n];return D[p][u]+D[q][v]-D[p][q]-D[u][v]},acc([a,b]){let i=a+1,j=b;const R=P.route;while(i<j){const t=R[i];R[i]=R[j];R[j]=t;i++;j--}},save(){return P.route.slice()}};return P}
const giro=(P,R,x,y,w,c,o)=>{o=o||{};const F=i=>(x+P.X[i][0]*w).toFixed(1)+' '+(y+w-P.X[i][1]*w).toFixed(1);let s='<path d="M'+R.map(F).join('L')+'Z" fill="none" stroke="'+c+'" stroke-width="'+(o.w||1.8)+'" stroke-linejoin="round"/>';P.X.forEach((p,i)=>{s+=punto(x+p[0]*w,y+w-p[1]*w,o.r||2.6,'#fff')});return s};
/* acceptance (green) and cost (yellow) along a run */
function curve(H,x,y,w,h,cm){const n=H.length,X=i=>x+i/(n-1)*w,mx=cm||Math.max(...H.map(v=>v[2])),mn=5.5,Y=v=>y+h-v*h,Z=v=>y+h-(clamp(v,mn,mx)-mn)/(mx-mn)*h;let s='';[0,.25,.5,.75,1].forEach(v=>{s+=line(x,Y(v),x+w,Y(v),'#1f1f1f',1)+tx(x-8,Y(v)+4.5,v*100+'%',{s:12.5,f:GRN,a:'end'})});s+=line(x,y,x,y+h,'#888',1.3)+line(x,y+h,x+w,y+h,'#888',1.3)+tx(x+w/2,y+h+20,'annealing step',{s:13,f:GRAY})+tx(x+w+6,Z(H[0][2])+4,H[0][2].toFixed(0),{s:12.5,f:YEL,a:'start'})+tx(x+w+6,Z(H[n-1][2])+4,H[n-1][2].toFixed(1),{s:12.5,f:YEL,a:'start'});
  const L=(g,c)=>'<path d="'+H.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+g(v).toFixed(1)).join('')+'" fill="none" stroke="'+c+'" stroke-width="2.8" stroke-linejoin="round"/>';return s+L(v=>Z(v[2]),YEL)+L(v=>Y(v[1]),GRN)}
/* graph of the colouring exam: m x m jittered grid, three nearest neighbours */
function GRAFO(m,sig,sd){const r=seme(sd),n=m*m,X=[];for(let i=0;i<m;i++)for(let j=0;j<m;j++)X.push([j+sig*rN(r),i+sig*rN(r)]);const N=X.map(()=>[]),d=(a,b)=>Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1]);for(let i=0;i<n;i++)X.map((_,j)=>j).sort((a,b)=>d(a,i)-d(b,i)).slice(1,4).forEach(j=>{if(!N[i].includes(j))N[i].push(j);if(!N[j].includes(i))N[j].push(i)});return {X,N,n}}
INIT[10]=function(){
  codeHL($('#lezione-10'));
  /* the race */
  (function(){
    const h=$('#c10tsp'),n=80,G=TSP(n,7),A=TSP(n,7),NN=150000,BE=[];for(let i=0;i<49;i++)BE.push(2+98*i/48);BE.push(Infinity);let t=0,cg,ca,start,H=[];const W=660,HH=470,svg=tela(W,HH,'Two tours of the same 80 cities, greedy and simulated annealing','42rem'),o=out();
    const nuovo=()=>{G.init(Math.random);A.route=G.route.slice();start=G.cost();cg=ca=start;t=0;H=[[0,start,start]]},beta=()=>BE[Math.min(49,Math.floor(t/3000))];
    const tic=()=>{for(let q=0;q<500&&t<NN;q++){let m=G.prop(Math.random),d=G.delta(m);if(d<=0){G.acc(m);cg+=d}m=A.prop(Math.random);d=A.delta(m);const b=beta();if(d<=0||(b<Infinity&&Math.random()<Math.exp(-b*d))){A.acc(m);ca+=d}t++}H.push([t,cg,ca]);draw();return t<NN};
    const go=corsa('Start the race',tic,38,'Pause'),z=btn('New starting tour');z.onclick=()=>{go.stop();go.textContent='Start the race';nuovo();draw()};go.onclick=()=>{if(go.attivo()){go.stop();go.textContent='Continue';const d=cg-ca;m(d>0&&d<=.1&&t>30000&&t<NN);draw()}else{if(t>=NN)nuovo();go.start()}};
    h.append(svg,riga(go,z),o);const m=missione(h,'sorpasso','Press pause just as the annealer overtakes: ahead by no more than 0.10.');
    function draw(){let s=tx(165,20,'greedy: '+cg.toFixed(2),{s:16,f:RED,w:600})+tx(495,20,'annealer: '+ca.toFixed(2),{s:16,f:BLUE,w:600})+giro(G,G.route,30,34,270,RED)+giro(A,A.route,360,34,270,BLUE);const X=v=>60+v/NN*570,mx=Math.max(20,start),Y=v=>440-(Math.min(v,20)-6)/14*110;[7,10,15,20].forEach(v=>{s+=line(60,Y(v),630,Y(v),'#1f1f1f',1)+tx(52,Y(v)+4.5,v,{s:12.5,f:GRAY,a:'end'})});s+=line(60,330,60,440,'#999',1.3)+line(60,440,630,440,'#999',1.3)+tx(345,462,'moves tried, up to 150,000; tour length on the vertical axis (above 20 is cut)',{s:13,f:GRAY});
      [[1,RED],[2,BLUE]].forEach(([k,c])=>{s+='<path d="'+H.map((v,i)=>(i?'L':'M')+X(v[0]).toFixed(1)+' '+Y(v[k]).toFixed(1)).join('')+'" fill="none" stroke="'+c+'" stroke-width="2.6"/>'});svg.innerHTML=s;const b=beta(),d=cg-ca;
      o.innerHTML='Moves: '+num(fk(t))+', β = '+num(b===Infinity?'∞':b.toFixed(1))+'. '+(t===0?'Both start from length '+start.toFixed(1)+'.':t>=NN?(d>0?bene('The annealer wins')+' by '+d.toFixed(2)+'.':'This time greedy was lucky. Try another start.'):d>0?bene('The annealer is ahead')+' by '+d.toFixed(2)+'.':'Greedy is ahead by '+(-d).toFixed(2)+'.')}
    nuovo();draw();
  })();
  /* the function, line by line */
  (function(){
    const h=$('#c10code'),P=TSP(7,2),lim=(()=>{const a=P.X.map(p=>p[0]),b=P.X.map(p=>p[1]);return [Math.min(...a),Math.min(...b),Math.max(Math.max(...a)-Math.min(...a),Math.max(...b)-Math.min(...b))]})(),Q={X:P.X.map(p=>[(p[0]-lim[0])/lim[2],(p[1]-lim[1])/lim[2]])},r=seme(69),B=[2,8,Infinity],M=4,svg=tela(330,360,'A tour of seven cities','20rem'),o=out(),sp=spia(null),cd=codice(null,'for beta in betas:\n    accepted = 0\n    for t in range(mcmc_steps):\n        move = probl.propose_move()\n        delta_c = probl.compute_delta_cost(move)\n        if accept(delta_c, beta):\n            accepted += 1\n            probl.accept_move(move)\n            c = c + delta_c\n            if c < best_c:\n                best_c = c\n                best_probl = probl.copy()\n    print(beta, accepted/mcmc_steps, c, best_c)\nreturn best_probl'),S=[];
    P.init(r);let c=P.cost(),b=c,br=P.save(),acc=0;const snap=(l,x)=>S.push(Object.assign({l,R:P.save(),c,b,br,acc},x));snap([],{f:'A random tour of length '+c.toFixed(2)+'.',be:null});
    B.forEach((be,k)=>{acc=0;snap([0,1],{be,f:be===Infinity?'Last temperature: β is infinite. No worsening is accepted from now on.':'A new temperature: β = '+be+'.'});for(let t=0;t<M;t++){const m=P.prop(r),d=P.delta(m);snap([3,4],{be,t,m,d,f:'Proposal: '+(d<=0?'the tour would get shorter by '+(-d).toFixed(2)+'.':'the tour would get longer by '+d.toFixed(2)+'.')});const pr=d<=0?1:be===Infinity?0:Math.exp(-be*d),ok=d<=0||(be<Infinity&&r()<pr);
      if(!ok){snap([5],{be,t,m,d,ok,f:male('Refused')+(be===Infinity?': β is infinite.':': it had probability '+pr.toFixed(2)+'.')});continue}acc++;snap([5],{be,t,m,d,ok,f:bene('Accepted')+(d<=0?': it is not worse.':', although it is worse: it had probability '+pr.toFixed(2)+'.')});P.acc(m);c+=d;const nb=c<b-1e-9;if(nb){b=c;br=P.save()}snap(nb?[6,7,8,9,10,11]:[6,7,8,9],{be,t,ok:null,f:nb?'New best: stored with a copy.':'The current cost is '+c.toFixed(2)+', the best stays '+b.toFixed(2)+'.'})}snap([12],{be,f:'At β = '+(be===Infinity?'∞':be)+' it accepted '+acc+' of 4.'})});snap([13],{be:Infinity,fine:1,f:'It returns the best tour, '+b.toFixed(2)+', not the last one, '+c.toFixed(2)+'.'});
    affianca(h,[svg],[cd.el,sp.el]).classList.add('largo2');
    passi(h,S.length-1,k=>{const q=S[k];cd.hl(q.l,q.l[0]===5?(q.ok?'g':'r'):'');const R=q.fine?q.br:q.R,x=20,y=52,w=280,F=i=>[x+Q.X[i][0]*w,y+w-Q.X[i][1]*w];let s=giro(Q,R,x,y,w,q.fine?BLUE:'#8fb7c4',{r:0,w:2.6});if(q.m){const [a,e]=q.m,n=7,p=R[a],u=R[(a+1)%n],v=R[e],z=R[(e+1)%n],L=(i,j,c_,d)=>line(...F(i).map(v=>v.toFixed(1)),...F(j).map(v=>v.toFixed(1)),c_,4,d||'');s+=L(p,u,RED)+L(v,z,RED)+L(p,v,GRN,' stroke-dasharray="8 6"')+L(u,z,GRN,' stroke-dasharray="8 6"')}
      P.X.forEach((_,i)=>{const [X,Y]=F(i);s+=nodo(X,Y,i,{r:13,s:14,f:'#10181c',c:'#cfd8dc'})});s+=tx(165,20,'c = '+q.c.toFixed(2)+', best_c = '+q.b.toFixed(2),{s:16,f:YEL,w:600});svg.innerHTML=s;sp.set([['beta',q.be===null?'':q.be===Infinity?'inf':q.be,ORG],['t',q.t===undefined?'':q.t],['delta_c',q.d===undefined?'':f2(q.d),YEL],['accepted',q.acc,GRN]]);o.innerHTML=q.f},{ms:1500});h.append(o);
  })();
  /* the schedule */
  (function(){
    const h=$('#c10betas');let a=2,b=40,L=12;const svg=tela(640,330,'The values of beta, one per annealing step','40rem'),o=out();h.append(svg,cur('beta0',1,20,1,a,v=>{a=v;draw(1)}),cur('beta1',20,100,1,b,v=>{b=v;draw(1)}),cur('annealing_steps',3,60,1,L,v=>{L=v;draw(1)}),o);const m=missione(h,'passo2','With beta0 = 2 and beta1 = 100, choose annealing_steps so that β grows by exactly 2 each time.');
    function draw(u){const X=i=>70+i/(L-1)*540,Y=v=>285-v/100*210,g=L>2?(b-a)/(L-2):0;let s='';[0,25,50,75,100].forEach(v=>{s+=line(60,Y(v),620,Y(v),'#1f1f1f',1)+tx(52,Y(v)+4.5,v,{s:13,f:GRAY,a:'end'})});s+=line(60,40,60,285,'#fff',1.3)+line(60,285,620,285,'#fff',1.3)+tx(52,34,'∞',{s:18,f:RED,a:'end'})+tx(340,322,'annealing step',{s:13.5,f:GRAY})+tx(24,165,'beta',{s:14,f:ORG,x:' transform="rotate(-90 24 165)"'});for(let i=0;i<L-1;i++){const v=a+g*i;s+=line(X(i).toFixed(1),285,X(i).toFixed(1),Y(v).toFixed(1),'#5a3a1c',2)+punto(X(i),Y(v),L>35?3.6:5.5,ORG)}s+=punto(X(L-1),28,7,RED);const st=540/(L-1)<26;[0,L-2,L-1].forEach((i,q)=>{s+=tx(X(i)+(st?[0,3,-3][q]:0),303,i,{s:13,f:i===L-1?RED:'#ccc',a:st?['middle','end','start'][q]:'middle'})});svg.innerHTML=s;
      o.innerHTML=num(L-1)+' finite values, so '+num(L-2)+(L===3?' gap':' gaps')+' between them: β grows by ('+b+' − '+a+') / '+(L-2)+' = '+num(fe(g,3))+' each time.<br>Then one greedy step at '+cod('np.inf')+'.';if(u)m(a===2&&b===100&&L===51)}
    draw();
  })();
  /* reading the acceptance rate */
  (function(){
    const h=$('#c10rate'),K=[{b0:.3,b1:4,l:1,w:'Up to the last finite temperature it accepts about half of the moves: it never settled. Then the greedy step does all the work alone. Raise \\(\\bbt_1\\).'},{b0:3,b1:90,l:2,w:'It starts by accepting more than half, comes down smoothly, and ends below 1%, while the cost follows.'},{b0:250,b1:900,l:0,w:'Only a few percent from the first step: it is greedy in disguise, stuck early. Lower \\(\\bbt_0\\).'}],P=TSP(60,7);K.forEach((k,i)=>{k.H=sa(P,{b0:k.b0,b1:k.b1,L:40,M:1500,r:seme(11+i)}).H});
    let i=0,ans=null,ok=0;const hd=el('div','pick'),svg=tela(640,330,'Acceptance rate and cost along a run','40rem'),o=out(),B=['too cold too early','too hot until the end','well tuned'].map((t,k)=>{const b=btn(t,true);b.onclick=()=>{if(ans!==null)return;ans=k;if(k===K[i].l)ok++;draw(1)};return b}),nx=pieno('Next run');nx.onclick=()=>{if(i<2)i++;else{i=0;ok=0}ans=null;draw()};
    h.append(hd,legend([[GRN,'acceptance rate'],[YEL,'cost']]),svg,riga(...B),riga(nx),o);const m=missione(h,'termometro','Diagnose the three runs without a mistake.');
    function draw(u){const k=K[i];hd.textContent='Run '+(i+1)+' of 3';svg.innerHTML=curve(k.H,64,24,500,260,34);B.forEach((b,q)=>{b.disabled=ans!==null;press(b,ans===q)});nx.parentNode.hidden=ans===null;nx.textContent=i<2?'Next run':'Again from the first';
      const best=k.H[k.H.length-1][3];o.innerHTML=ans===null?'Look at where the green line starts and where it ends.':(ans===k.l?bene('Right')+'. ':male('No')+'. ')+k.w+' Best cost: '+num(best.toFixed(2))+' (β from '+k.b0+' to '+k.b1+').';renderMath(o);if(u)m(i===2&&ok===3)}
    draw();
  })();
  /* colouring by hand */
  (function(){
    const h=$('#c10color'),G=GRAFO(4,.12,35),COL=[TEAL,ORG,PUR],NM=['green','orange','purple'];let C,mano=true,last=null;const svg=tela(520,430,'A graph of sixteen points to colour with three colours','32rem'),o=out(),X=i=>[80+G.X[i][0]*120,390-G.X[i][1]*115];
    const cost=()=>{let k=0;G.N.forEach((N,i)=>N.forEach(j=>{if(j>i&&C[i]===C[j])k++}));return k},caso=()=>{do{C=G.X.map(()=>Math.floor(Math.random()*3))}while(cost()<8)},dc=(i,q)=>G.N[i].reduce((d,j)=>d+(C[j]===q)-(C[j]===C[i]),0);let t=0;
    const an=corsa('Let the annealer do it',()=>{for(let k=0;k<4;k++){const b=2+8*Math.min(1,t/500),i=Math.floor(Math.random()*16),q=(C[i]+1+Math.floor(Math.random()*2))%3,d=dc(i,q);t++;if(d<=0||Math.random()<Math.exp(-b*d))C[i]=q}last=null;draw();return cost()>0&&t<4000},45,'Stop'),z=btn('New random colours');const av=an.start;an.start=()=>{if(cost()===0)caso();t=0;mano=false;av()};an.onclick=()=>an.attivo()?an.stop():an.start();z.onclick=()=>{an.stop();caso();mano=true;last=null;draw()};
    h.append(svg,riga(z,an),o);toccabile(svg,k=>{an.stop();k=+k;const q=(C[k]+1)%3,N=G.N[k],a=N.filter(j=>C[j]===q).length,b=N.filter(j=>C[j]===C[k]).length;last=[k,q,a,b];C[k]=q;draw(1)});const m=missione(h,'colora','Start from random colours and remove every conflict with your own taps.');
    function draw(u){let s='';G.N.forEach((N,i)=>N.forEach(j=>{if(j>i){const e=C[i]===C[j],[a,b]=X(i),[c,d]=X(j);s+=line(a.toFixed(1),b.toFixed(1),c.toFixed(1),d.toFixed(1),e?RED:'#5c676d',e?6:2.4)}}));for(let i=0;i<16;i++){const [a,b]=X(i);s+=nodo(a,b,i,{r:19,s:15,f:COL[C[i]],c:last&&last[0]===i?'#fff':'#000',w:last&&last[0]===i?4:2,tc:'#000',t:i})}svg.innerHTML=s;const c=cost();
      o.innerHTML='Conflicts: '+(c?male(c):bene(0))+'.<br>'+(last?'Point '+last[0]+' became '+NM[last[1]]+': '+last[2]+(last[2]===1?' new conflict, ':' new conflicts, ')+last[3]+' removed, so Δc = '+neg(last[2]-last[3])+'.':c===0?(mano?'':'Solved by the annealer in '+t+' moves. Now try yourself.'):'Tap a point: its colour changes, and with it the cost.');if(u)m(mano&&c===0)}
    {const r=seme(3);do{C=G.X.map(()=>Math.floor(r()*3))}while(cost()<8)}draw();
  })();
  /* which method? */
  (function(){
    const h=$('#c10seven');let m;const L=['init_config','cost','propose_move','compute_delta_cost','accept_move'];smista(h,[['<code>i = np.random.randint(n)</code>, then <code>new_col = (colors[i] + np.random.randint(1, c)) % c</code>',2,'It chooses a point and a different colour, and only describes the move. Nothing has changed yet.'],
      ['<code>colors[:] = np.random.choice(c, n)</code>',0,'A random colour for every point: the starting configuration, written in place with <code>[:]</code>.'],
      ['<code>for j in neighbors[i]:</code> &nbsp;<code>delta_c += (colors[j] == new_col)</code>, &nbsp;<code>delta_c -= (colors[j] == old_col)</code>',3,'Conflicts that would appear minus conflicts that would go away, looking only at the neighbours of one point.'],
      ['<code>self.colors[i] = new_col</code>',4,'One assignment: the move is applied to the current configuration.'],
      ['<code>for i in range(n):</code> &nbsp;<code>for j in neighbors[i]:</code> &nbsp;<code>cost += (colors[j] == colors[i])</code>, and at the end <code>cost /= 2</code>',1,'All the borders, each seen from both sides: that is why it divides by two.']],L,{pick:'Which method contains this code?',hint:'Ask what each line needs, and whether it changes the configuration.',on:f=>m(f)});m=missione(h,'metodi','Five lines, five methods, no mistakes.');
  })();
  /* matching */
  (function(){
    const h=$('#c10match'),n=6;let A,B,D,P,sel=null,info=null,best;const svg=tela(560,400,'Six blue points paired with six red points','34rem'),o=out(),z=btn('New points'),mk=r=>{const lontani=()=>{const Q=[];while(Q.length<12){const p=[.06+r()*.88,.08+r()*.84];if(Q.every(q=>Math.hypot(p[0]-q[0],(p[1]-q[1])*.72)>.13))Q.push(p)}return Q};const Q=lontani();A=Q.slice(0,6);B=Q.slice(6);D=A.map(a=>B.map(b=>Math.hypot(a[0]-b[0],(a[1]-b[1])*.7)*10));best=99;const V=[];const perm=(k,c)=>{if(k===6){best=Math.min(best,c);return}for(let j=0;j<6;j++)if(!V.includes(j)){V.push(j);perm(k+1,c+D[k][j]);V.pop()}};perm(0,0);do{P=mescola([0,1,2,3,4,5],r)}while(tot()<best+4);sel=info=null},tot=()=>P.reduce((a,j,i)=>a+D[i][j],0);z.onclick=()=>{mk(Math.random);draw()};
    h.append(legend([[BLUE,'group A','dot'],[RED,'group B','dot']]),svg,riga(z),o);toccabile(svg,k=>{k=+k;if(sel===null){sel=k;info=null}else if(sel===k)sel=null;else{const i=sel,j=k,a=P[i],b=P[j];info={i,j,a,b,v:[D[i][b],D[j][a],D[i][a],D[j][b]]};P[i]=b;P[j]=a;sel=null}draw(1)});const m=missione(h,'scambi','Reach the shortest possible matching.');
    function draw(u){const XA=i=>[A[i][0]*540+10,A[i][1]*390+5],XB=i=>[B[i][0]*540+10,B[i][1]*390+5];let s='';if(info)[[info.i,info.a],[info.j,info.b]].forEach(([i,j])=>{s+=line(...XA(i),...XB(j),RED,2,' stroke-dasharray="5 6" stroke-opacity=".7"')});P.forEach((j,i)=>{const on=info&&(info.i===i||info.j===i)||sel===i;s+=line(...XA(i),...XB(j),on?(sel===i?YEL:GRN):'#cfd8dc',on?4:2.6)});B.forEach((_,j)=>{const [x,y]=XB(j);s+=punto(x,y,9,RED,' stroke="#000" stroke-width="2"')});A.forEach((_,i)=>{const [x,y]=XA(i);s+=nodo(x,y,i,{r:15,s:14,f:BLUE,c:sel===i?YEL:'#000',w:sel===i?4:2,tc:'#000',t:i})});svg.innerHTML=s;const T=tot(),win=T<best+1e-9;
      o.innerHTML='Total length '+num(T.toFixed(2))+'. '+(win?bene('No matching is shorter.'):'')+'<br>'+(info?'Δc = '+info.v[0].toFixed(2)+' + '+info.v[1].toFixed(2)+' − '+info.v[2].toFixed(2)+' − '+info.v[3].toFixed(2)+' = '+(info.v[0]+info.v[1]-info.v[2]-info.v[3]<0?bene(f2(info.v[0]+info.v[1]-info.v[2]-info.v[3])):male('+'+f2(info.v[0]+info.v[1]-info.v[2]-info.v[3]))):sel!==null?'Point '+sel+' chosen. Now the second one.':'Tap a blue point.');if(u)m(win)}
    mk(seme(12));draw();
  })();
  /* size of the neighbourhood in k-medoids */
  (function(){
    const h=$('#c10kmed'),n=200,k=20,r0=seme(8),X=Array.from({length:n},()=>[r0(),r0()]),D=X.map(a=>X.map(b=>Math.hypot(a[0]-b[0],a[1]-b[1]))),ORDN=D.map(R=>R.map((_,j)=>j).sort((a,b)=>R[a]-R[b])),DV=[1,2,3,5,10,20,50,199],mem={};let q=0;
    const run=(Dn,sd)=>{const r=seme(sd);let C=mescola(X.map((_,i)=>i),r).slice(0,k),J=new Int16Array(n),d0=new Float64Array(n);const re=()=>{let s=0;for(let i=0;i<n;i++){let m=9,z=0;for(let j=0;j<k;j++)if(D[i][C[j]]<m){m=D[i][C[j]];z=j}J[i]=z;d0[i]=m;s+=m}return s};let c=re(),best=c,bs=C.slice(),acc=0;const L=20,M=60;for(let l=0;l<L;l++){const b=l===L-1?Infinity:10+140*l/(L-2);for(let t=0;t<M;t++){const j=Math.floor(r()*k),v=ORDN[C[j]][1+Math.floor(r()*Dn)];let d=0;for(let i=0;i<n;i++){let e=D[i][v];if(J[i]===j){for(let w=0;w<k;w++)if(w!==j&&D[i][C[w]]<e)e=D[i][C[w]]}else if(d0[i]<e)e=d0[i];d+=e-d0[i]}if(d<=0||(b<Infinity&&r()<Math.exp(-b*d))){C[j]=v;c=re();acc++;if(c<best-1e-9){best=c;bs=C.slice()}}}}return {best,bs,acc:acc/(L*M)}};
    const svg=tela(660,350,'Houses, shops and the average cost for each neighbourhood size','42rem'),o=out(),go=pieno('Run twelve times'),sc=scelta('D, how many near houses a shop can move to',DV.map((v,i)=>[i,v===199?'199, all':String(v)]),0,v=>{q=v;draw()});go.onclick=()=>{const Dn=DV[q],R=Array.from({length:12},(_,s)=>run(Dn,s*31+q+1));mem[q]={m:R.reduce((a,b)=>a+b.best,0)/12,a:R.reduce((a,b)=>a+b.acc,0)/12,bs:R[11].bs};draw(1)};
    h.append(svg,sc,riga(go),o);const m=missione(h,'vicinato','Try D = 1, a D between 10 and 50, and all the houses, then stay on the best of the three.');
    function draw(u){let s='';const g=mem[q],F=p=>[14+p[0]*310,20+p[1]*310];if(g)X.forEach((p,i)=>{const j=g.bs.reduce((a,b)=>D[i][b]<D[i][a]?b:a);s+=line(...F(p).map(v=>v.toFixed(1)),...F(X[j]).map(v=>v.toFixed(1)),'#6b8790',1.3)});X.forEach((p,i)=>{const [x,y]=F(p);s+=punto(x,y,3,'#cfd8dc')});if(g)g.bs.forEach(j=>{const [x,y]=F(X[j]);s+=punto(x,y,7.5,PINK,' stroke="#000" stroke-width="2"')});s+=tx(505,18,'average cost of twelve runs',{s:14,f:GRAY});const V=v=>(v-13)*30;DV.forEach((d,i)=>{const x=362+i*36,e=mem[i];s+=tx(x+13,338,d,{s:13,f:i===q?'#fff':GRAY,w:i===q?700:0});if(e){const H=clamp(V(e.m),3,270);s+=rect(x,(318-H).toFixed(1),26,H.toFixed(1),i===q?YEL:'#8f8f1e',null,' rx="3"')+lbl(x+13,(311-H).toFixed(1),e.m.toFixed(1),'#fff',{s:13,w:600})}});s+=line(354,318,650,318,'#999',1.3);svg.innerHTML=s;
      const ok=mem[0]&&mem[7]&&[4,5,6].some(i=>mem[i]);o.innerHTML=g?'D = '+DV[q]+': average cost '+num(g.m.toFixed(2))+', moves accepted '+num((100*g.a).toFixed(0)+'%')+'.<br>'+(q===0?'Each shop bounces between two houses.':q<=3?'Better, but it still explores slowly.':q<=6?bene('Small changes, enough freedom.'):'Long jumps: most of them are refused.'):'Not tried yet. Press the button.';if(ok){const B=[0,4,5,6,7].filter(i=>mem[i]).sort((a,b)=>mem[a].m-mem[b].m)[0];m(q===B)}}
    draw();
  })();
};
/* challenge: tune beta0 and beta1 */
LAB[10]=function(){
  const h=$('#lab10'),win=sfida(h,'taratura','an average of 6.45 or less over five runs'),P=TSP(60,7),V=v=>Math.pow(10,-1+4*v/100);let a=0,b=50,R=null;const fv=v=>{const x=V(v);return x<1?x.toFixed(2):x<10?x.toFixed(1):x.toFixed(0)},svg=tela(660,330,'Average acceptance rate of the five runs and their final costs','42rem'),o=out(),go=pieno('Run five times'),s1=cur('beta0',0,100,1,a,v=>{a=v;if(a>b){b=a;s2.set(b)}R=null;draw()},fv),s2=cur('beta1',0,100,1,b,v=>{b=v;if(b<a){a=b;s1.set(a)}R=null;draw()},fv);let giri=0;
  go.onclick=()=>{giri++;const Z=[0,1,2,3,4].map(i=>sa(P,{b0:V(a),b1:V(b),L:40,M:1500,r:seme(giri*97+i*13)}));R={c:Z.map(z=>z.best),H:Z[0].H.map((q,i)=>[q[0],Z.reduce((s,z)=>s+z.H[i][1],0)/5,Z.reduce((s,z)=>s+z.H[i][2],0)/5])};draw(1)};
  h.append(legend([[GRN,'acceptance rate'],[YEL,'average cost'],[PINK,'the five results','dot']]),svg,s1,s2,riga(go),o);
  function draw(u){let s='';if(R){s=curve(R.H,60,24,360,250,34);const X=v=>470,Y=v=>274-(clamp(v,6.1,9)-6.1)/2.9*240;s+=line(520,24,520,274,'#888',1.3);[6.5,7,7.5,8,8.5,9].forEach(v=>{s+=tx(512,Y(v)+4.5,v.toFixed(1),{s:12.5,f:GRAY,a:'end'})});s+=line(520,Y(6.45),640,Y(6.45),GRN,2,' stroke-dasharray="6 5"')+tx(640,Y(6.45)-7,'goal',{s:13,f:GRN,a:'end'});R.c.forEach((v,i)=>{s+=punto(540+i*22,Y(v),6.5,PINK,' stroke="#000" stroke-width="1.6"')});s+=tx(580,294,'results',{s:13,f:GRAY})}else s=tx(330,160,'press the button to run',{s:15,f:'#666'});svg.innerHTML=s;
    if(!R){o.innerHTML='β from '+num(fv(a))+' to '+num(fv(b))+', then ∞.';return}const M=R.c.reduce((x,y)=>x+y)/5,p0=R.H[0][1],p1=R.H[38][1],ok=M<=6.45;o.innerHTML='Average '+num(M.toFixed(2))+'. Acceptance: '+num((100*p0).toFixed(0)+'%')+' at the first step, '+num((100*p1).toFixed(p1<.02?1:0)+'%')+' at the last finite one.<br>'+(ok?bene('Well tuned.'):p1>.02?male('Still too hot at the end.')+' Raise beta1.':p0<.25?male('Too cold from the start.')+' Lower beta0.':p1<.002?male('Frozen too soon.')+' The second half of the run is wasted: lower beta1.':'Close. Run again or adjust a little.');if(u&&ok)win()}
  draw();
};
EX['10a']=()=>({q:'The lecture calls <code>simann</code> with <code>beta0=2.</code>, <code>beta1=100.</code>, <code>annealing_steps=50</code> and <code>mcmc_steps=10000</code>. What is the second value in <code>betas</code>, and how many moves are proposed at a finite \\(\\bbt\\)?',f:[{l:'betas[1]',a:2+98/48,t:.012},{l:'moves',a:490000,t:.5}],
  h:'How many finite values are there, and how many gaps between them?',s:'There are 49 finite values and 48 gaps: \\((100 - 2)/48 \\approx 2.04\\), so <code>betas[1]</code> is about 4.04. Finite temperatures: 49 · 10,000 = 490,000 moves.'});
EX['10b']=()=>({q:'A matching with three pairs. The distances from A (rows) to B (columns) are \\(\\begin{pmatrix} 2 & 7 & 4 \\\\ 5 & 3 & 9 \\\\ 6 & 8 & 1 \\end{pmatrix}\\) and <code>neighb = [1, 2, 0]</code>. What is the change of cost of the move <code>(0, 1)</code>, which swaps the partners of the first two points? And the cost afterwards?',f:[{l:'\\(\\Dc\\)',a:-9,t:.01},{l:'new cost',a:13,t:.01}],
  h:'Row <code>i</code>, column <code>neighb[i]</code>. Old pairs of points 0 and 1: which two numbers?',s:'Old pairs: 7 and 9. New pairs: point 0 with column 2, point 1 with column 1, so 4 and 3. \\(\\Dc = 7 - 16 = -9\\). The cost was 7 + 9 + 6 = 22 and becomes 13.'});
QZ['10a']=()=>[{q:'In <code>accept</code>, a move with <code>delta_c = 0</code> arrives when <code>beta</code> is <code>np.inf</code>. What does it return, and why is the order of the two tests important?',o:['<code>False</code>: at infinite β nothing is accepted, not even an improvement, so the order of the tests is irrelevant','<code>True</code>: the first test answers at once. In the other order the last step would refuse every move, improvements included','<code>True</code>, but only half of the times: with a change of 0 the coin is fair, whatever β is, and the order does not count','An error, because infinity cannot be multiplied by zero: the order decides which line raises it'],a:1,e:'The greedy step must accept whatever does not worsen the cost, so <code>delta_c &lt;= 0</code> comes first. Together the two tests also keep <code>np.inf * 0</code>, which is <code>nan</code>, from ever being computed.',h:'Which <code>return</code> is reached first?'}];
QZ['10b']=()=>[{q:'A run prints acceptance rates 0.97, 0.96, 0.95, ... 0.91 and then 0.02 for the last step, at infinite β. What do you change?',o:['Lower <code>beta0</code>: it must start hotter, so that every move is accepted at first','Use fewer moves per step: most of them were accepted, so they were wasted','Raise <code>beta1</code>: it was hot all the time, then greedy did the work alone','Nothing: the acceptance decreases from one step to the next, as it should'],a:2,e:'At 91% it was still roaming around. The temperature must go down until only a few percent of the moves are accepted.',h:'What should the acceptance be at the last finite temperature?'}];
QZ['10c']=()=>[{q:'With \\(D = 1\\) in the shops problem, which condition on the proposals is in danger?',o:['Connectedness: a shop may never reach most of the houses','No terms on the diagonal: a shop could stay where it is','The acceptance could exceed 1, because of the short moves','None: the run is only slower than with a larger \\(D\\)'],a:0,e:'If two houses are each other\'s nearest, a shop that arrives there can only go back and forth between them.',h:'Follow the arrows "my nearest house" starting from one house: where can you get?'}];
QZ['10']=()=>[
  {q:'How can you find suitable values of \\(\\bbt\\) for a new problem?',o:['By trial and error, watching that the acceptance rate goes from roughly 30-80% down to a few percent','By computing \\(Z\\) at a few temperatures, and keeping the one where it is largest','They are always 0.1 and 10, the default values of the function, for every problem','By running at \\(\\bbt = \\infty\\) first, and lowering \\(\\bbt\\) until the cost stops going down'],a:0,e:'The scale depends on the typical \\(\\Dc\\) of the problem, so you tune by looking. A theory question of the past exams.',h:'Which quantity does the function print at every annealing step, and why?'},
  {q:'A tour has 200 cities. How many distances does the fast <code>compute_delta_cost</code> read, and how many does <code>cost</code>?',o:['200 and 200','4 and 40,000','2 and 199','4 and 200'],a:3,e:'Two links leave and two enter, whatever the number of cities. The whole tour has 200 links, comeback included.',h:'How many links does a 2-opt move touch?'},
  {q:'Why does the colouring exam propose <code>(colors[i] + np.random.randint(1, c)) % c</code> and not <code>np.random.randint(c)</code>?',o:['Because the remainder is faster to compute than a second random number','Because the colour of a point must increase at every move','Because <code>randint(c)</code> could return a colour that does not exist','Because the second could propose the colour the point already has, a wasted move'],a:3,e:'With 3 colours one proposal in three would change nothing. Adding 1 or 2 and wrapping around always gives a different colour, each with probability 1/2.',h:'What are the possible values of <code>randint(1, 3)</code>?'},
  {q:'Someone writes <code>best_probl = probl</code> instead of <code>best_probl = probl.copy()</code>. What does the function return?',o:['The best configuration, exactly as with the copy','An error, because an object cannot have two names','The last configuration, because both names point to the same object','The initial configuration, because the name is never updated'],a:2,e:'An assignment does not copy: every later move also changes what <code>best_probl</code> shows. The same trap you met with arrays and views.',h:'How many objects exist after that line?'},
  {q:'In the colouring problem the acceptance rate stays well above zero even at the very end, with \\(\\bbt = \\infty\\). Is it a sign of bad tuning?',o:['Yes: at infinity it must be zero','No: many moves have \\(\\Dc = 0\\), and those are always accepted','Yes: <code>beta1</code> is too low','No: the generator of random numbers is biased'],a:1,e:'If all the neighbours of a point share one colour, the point can switch between the other two for free. The slides mention this exception, and the exam of August 2024 asks about it.',h:'Which moves does the greedy step accept, besides improvements?'}
];
})();

/* Lesson 11: the layered network, recursion with a memo, forward and backward pass */
(function(){
STELLE[11]=['miliardo','amano','taglia','rompi','pari','quando','sfida|cp|errore'];
/* the slides' network */
const NP={S1:[0,.35],S2:[0,.77],A:[.25,0],B:[.25,.5],C:[.25,1],D:[.5,0],E:[.5,.335],F:[.5,.667],G:[.5,1],H:[.75,0],I:[.75,.5],J:[.75,1],F1:[1,.35],F2:[1,.77]};
const ED=[['S1','A',1.0],['S1','C',.5],['S2','B',.3],['S2','C',1.2],['A','E',.9],['B','D',.8],['B','G',1.1],['C','E',1.0],['C','F',.3],['D','H',1.2],['D','I',.3],['E','J',.6],['F','H',.5],['G','I',.8],['H','F1',.3],['H','F2',1.0],['I','F1',1.2],['J','F1',.5]];
const ENTRA=v=>ED.filter(e=>e[1]===v),BEST=(()=>{const c={S1:0,S2:0},w={};['A','B','C','D','E','F','G','H','I','J','F1','F2'].forEach(v=>{c[v]=Infinity;ENTRA(v).forEach(e=>{const q=c[e[0]]+e[2];if(q<c[v]-1e-9){c[v]=q;w[v]=e[0]}})});return {c,w}})();
const NX=v=>42+NP[v][0]*576,NY=v=>62+NP[v][1]*236;
/* edges with their cost near the source. st(e) = {c,w,dash,op,head} */
function archi(st,r){let s='';ED.forEach(e=>{const o=st(e)||{};s+=freccia(NX(e[0]),NY(e[0]),NX(e[1]),NY(e[1]),{c:o.c||'#5f686e',w:o.w||2,dash:o.dash,r1:r||19,r2:(r||19)+2,head:o.head===undefined?false:o.head,op:o.op})});ED.forEach(e=>{const o=st(e)||{},x1=NX(e[0]),y1=NY(e[0]),x2=NX(e[1]),y2=NY(e[1]),L=Math.hypot(x2-x1,y2-y1),a=(y2-y1)/L,b=-(x2-x1)/L,t=e[0]==='S1'&&e[1]==='C'?.3:.34;s+=lbl((x1+(x2-x1)*t+a*12).toFixed(1),(y1+(y2-y1)*t+b*12+5).toFixed(1),e[2].toFixed(1),o.tc||YEL,{s:15,w:600})});return s}
const rete=(W,H)=>tela(W||660,H||350,'A network of nodes in five layers with the cost of each link','42rem');
INIT[11]=function(){
  codeHL($('#lezione-11'));
  /* paths against links */
  (function(){
    const h=$('#c11count');let L=4;const svg=tela(660,230,'A layered network with three nodes per layer','42rem'),o=out();h.append(svg,cur('layers',2,30,1,L,v=>{L=v;draw(1)}),o);const m=missione(h,'miliardo','Find the smallest number of layers with more than a billion paths.');
    function draw(u){const n=Math.min(L,14),X=i=>330+(i-(n-1)/2)*(580/Math.max(5,n-1)),Y=j=>40+j*70;let s='';for(let i=0;i+1<n;i++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)s+=line(X(i).toFixed(1),Y(a),X(i+1).toFixed(1),Y(b),'#3d464b',1.4);const r=seme(L);let p=Math.floor(r()*3);for(let i=0;i+1<n;i++){const q=Math.floor(r()*3);s+=line(X(i).toFixed(1),Y(p),X(i+1).toFixed(1),Y(q),ORG,4);p=q}for(let i=0;i<n;i++)for(let a=0;a<3;a++)s+=punto(X(i),Y(a),n>9?7:10,'#10181c',' stroke="#cfd8dc" stroke-width="2"');if(L>14)s+=tx(330,218,'the first 14 layers of '+L,{s:14,f:GRAY});svg.innerHTML=s;
      const P=Math.pow(3,L),K=9*(L-1);o.innerHTML='Complete paths: '+num(P<1e15?fk(P):(P/Math.pow(10,Math.floor(Math.log10(P)))).toFixed(2)+' × 10<sup>'+Math.floor(Math.log10(P))+'</sup>')+'. Links: '+num(K)+'.<br>'+(L<6?'One path is drawn in orange. Add layers.':P>1e9?male('Too many paths')+' to try one by one. The links are still few.':'Each new layer multiplies the paths by 3 and adds 9 links.');if(u)m(L===19)}
    draw();
  })();
  /* the two passes by hand */
  (function(){
    const h=$('#c11hand'),ORDI=['A','B','C','D','E','F','G','H','I','J','F1','F2'];let c,w,k,fase,path,err,msg,no;const svg=rete(660,356),o=out(),z=btn('Start again');z.onclick=()=>{zero();draw()};
    h.append(legend([[YEL,'cost of a link'],[TEAL,'minimum cost found','box'],[PUR,'where it came from'],[PINK,'best path']]),svg,riga(z),o);const m=missione(h,'amano','Complete the forward and the backward pass without a mistake.');
    const metti=v=>{const E=ENTRA(v),b=E.reduce((a,e)=>c[e[0]]+e[2]<c[a[0]]+a[2]-1e-9?e:a);c[v]=c[b[0]]+b[2];w[v]=b[0]},avanza=()=>{while(k<ORDI.length&&ENTRA(ORDI[k]).length===1){metti(ORDI[k]);k++}if(k>=ORDI.length&&fase===0){fase=1;msg+=' Forward pass complete. Now tap the cheapest finish node.'}},zero=()=>{c={S1:0,S2:0};w={};k=0;fase=0;path=[];err=0;msg='';no=null;avanza();msg='Node C can be reached from S1 or from S2. Tap the better one.'};
    toccabile(svg,v=>{no=null;if(fase===0){const t=ORDI[k],E=ENTRA(t),e=E.find(q=>q[0]===v);if(!e)return;const b=E.reduce((a,q)=>c[q[0]]+q[2]<c[a[0]]+a[2]-1e-9?q:a),txt=q=>c[q[0]].toFixed(1)+' + '+q[2].toFixed(1)+' = '+(c[q[0]]+q[2]).toFixed(1);if(e===b){metti(t);k++;msg=bene('Yes')+': '+E.map(q=>'from '+q[0]+', '+txt(q)).join('; ')+'.';avanza();if(fase===0)msg+=' Next: node '+ORDI[k]+'.'}else{err++;no=v;msg=male('No')+': from '+v+' it costs '+txt(e)+'. There is a cheaper way in.'}}
      else if(fase===1){const at=path[0],ok=at?w[at]===v:v==='F1';if(ok){path.unshift(v);if(v[0]==='S'){fase=2;msg=bene('Done')+': '+path.join(', ')+', total cost 1.6.'+(err?' With '+err+(err===1?' mistake':' mistakes')+': try again for the star.':'')}else msg='Good. Now follow the purple arrow back from '+v+'.'}else{err++;no=v;msg=male('No')+': '+(at?'the record of node '+at+' says it came from '+w[at]+'.':'that finish costs '+c[v].toFixed(1)+', the other one less.')}}draw(1)});
    function draw(u){const cand=fase===0?ENTRA(ORDI[k]).map(e=>e[0]):fase===1?(path[0]?ENTRA(path[0]).map(e=>e[0]):['F1','F2']):[],now=fase===0?ORDI[k]:null;let s=tx(NX('S1'),24,'start',{s:14,f:GRAY})+tx(NX('F1'),24,'finish',{s:14,f:GRAY})+archi(e=>{const i=path.indexOf(e[1]);if(i>0&&path[i-1]===e[0])return {c:PINK,w:5,head:true};if(w[e[1]]===e[0])return {c:PUR,w:2.8,head:true};if(w[e[1]]!==undefined)return {c:'#50585d',w:1.6,dash:'5 5',tc:'#8d8d3a'};if(e[1]===now)return {c:ORG,w:3,head:true};return null},20);
      Object.keys(NP).forEach(v=>{const p=path.includes(v),q=cand.includes(v);s+=nodo(NX(v),NY(v),v===now?'?':v,{r:19,s:15,f:v===no?RBG:p?'#4a1d43':v===now?'#4d2a10':'#10181c',c:v===no?RED:p?PINK:q||v===now?ORG:c[v]!==undefined?TEAL:'#777',w:q||p?4:2.4,t:q?v:undefined});if(c[v]!==undefined)s+=lbl(NX(v),NY(v)+38,c[v].toFixed(1),TEAL,{s:15,w:600})});svg.innerHTML=s;o.innerHTML=msg;if(u)m(fase===2&&err===0)}
    zero();draw();
  })();
  /* the tree of calls */
  (function(){
    const h=$('#c11tree');let memo=false,sel=null,msg='';const T=[];const cr=(v,d)=>{const n={v,d,ch:[],i:T.length};T.push(n);if(v[0]!=='S')ENTRA(v).forEach(e=>n.ch.push(cr(e[0],d+1)));return n},root=cr('F1',0);let foglie=0;const pos=n=>{if(!n.ch.length)n.x=foglie++;else{n.ch.forEach(pos);n.x=(n.ch[0].x+n.ch[n.ch.length-1].x)/2}};pos(root);const visti=new Set();const vis=n=>{n.rip=visti.has(n.v);n.ch.forEach(vis);visti.add(n.v)};vis(root);const giu=(n,g)=>{n.giu=g;n.ch.forEach(q=>giu(q,g||n.rip))};giu(root,false);
    const svg=tela(660,390,'Tree of the recursive calls for node F1','42rem'),o=out(),sc=scelta('The function has',[[0,'no memory'],[1,'a memo']],0,v=>{memo=!!v;sel=null;msg='';draw()});h.append(sc,svg,o);toccabile(svg,k=>{sel=+k;const n=T[sel];msg=!n.rip?male('First time')+' that '+n.v+' is asked: this work is needed.':n.ch.length?bene('A repeat')+': the cost of '+n.v+' was found before, so everything below this call is wasted.':n.v+' is a start: its answer is 0 at once, there is nothing below to save.';draw(1)});const m=missione(h,'taglia','Without the memo, tap a call whose whole branch is wasted work.');
    function draw(u){const X=n=>42+n.x*82.5,Y=n=>36+n.d*78;let s='';T.forEach(n=>n.ch.forEach(q=>{if(memo&&q.giu)return;s+=line(X(n).toFixed(1),Y(n)+17,X(q).toFixed(1),Y(q)-17,q.rip?'#5a4a4a':'#7a858b',2)}));T.forEach(n=>{if(memo&&n.giu)return;const r=n.rip;s+=nodo(X(n),Y(n),n.v,{r:17,s:14.5,f:r?(memo?'#14302a':'#2a1512'):'#10181c',c:n.i===sel?'#fff':r?(memo?TEAL:RED):'#cfd8dc',w:n.i===sel?4:2.2,t:memo?undefined:n.i});if(memo&&r&&n.v[0]!=='S')s+=tx(X(n),Y(n)+34,'in the memo',{s:12.5,f:TEAL})});svg.innerHTML=s;const N=memo?T.filter(n=>!n.giu).length:T.length,R=T.filter(n=>n.rip&&(!memo||!n.giu)).length;
      o.innerHTML='Calls: '+num(N)+', of which '+num(R)+' ask something already answered.<br>'+(msg||(memo?'Where the answer is in the memo, the branch never opens.':'Repeats are in red. Tap a call.'));if(u&&sel!==null&&!memo)m(T[sel].rip&&T[sel].ch.length>0)}
    draw();
  })();
  /* top-down, call by call */
  (function(){
    const h=$('#c11top'),S=[],memo={},st=[],w={};const snap=(f,x)=>S.push(Object.assign({st:st.slice(),memo:Object.assign({},memo),w:Object.assign({},w),f},x));snap('We want the costs of the two finish nodes.');
    const go=v=>{if(memo[v]!==undefined){snap(kol(TEAL,v+' is in the memo')+': cost '+memo[v].toFixed(1)+', no work to do.',{look:v,da:st[st.length-1]});return memo[v]}st.push(v);if(v[0]==='S'){memo[v]=0;snap(v+' is a start: cost 0. This is the base case.');st.pop();return 0}snap('How much does it cost to reach '+v+'? Ask the nodes before it: '+ENTRA(v).map(e=>e[0]).join(', ')+'.');let b=Infinity,q=null;const L=[];ENTRA(v).forEach(e=>{const c=go(e[0])+e[2];L.push('from '+e[0]+' '+c.toFixed(1));if(c<b-1e-9){b=c;q=e[0]}});memo[v]=b;w[v]=q;snap(v+(L.length>1?': '+L.join(', ')+'. The minimum is '+b.toFixed(1)+', written in the memo.':' costs '+b.toFixed(1)+', written in the memo.'));st.pop();return b};go('F1');go('F2');snap('Finished: every node was solved once. Best cost 1.6.',{fine:1});
    const svg=rete(660,356),o=out(),sp=spia(null);h.append(legend([[ORG,'in progress or waiting','ring'],[TEAL,'solved','ring'],[PUR,'best way in']]),svg);
    passi(h,S.length-1,k=>{const q=S[k],top=q.st[q.st.length-1];let s=archi(e=>{const i=q.st.indexOf(e[1]);if(i>=0&&q.st[i+1]===e[0])return {c:ORG,w:3.4,head:true};if(q.look===e[0]&&q.da===e[1])return {c:TEAL,w:3.4,head:true};if(q.w[e[1]]===e[0])return {c:PUR,w:2.8,head:true};if(q.w[e[1]])return {c:'#50585d',w:1.6,dash:'5 5',tc:'#8d8d3a'};return null},20);
      Object.keys(NP).forEach(v=>{const d=q.memo[v]!==undefined,a=q.st.includes(v)&&!d,x=NX(v),y=NY(v);s+=nodo(x,y,a?(v===top?'?':''):v,{r:19,s:a?20:15,f:a?'#4d2a10':'#10181c',c:a?ORG:d?TEAL:'#777',w:v===top||v===q.look?4:2.4});if(a&&v!==top)s+=rect(x-7,y-8,5,16,ORG)+rect(x+2,y-8,5,16,ORG);if(d)s+=lbl(x,y+38,q.memo[v].toFixed(1),TEAL,{s:15,w:600});else if(a)s+=lbl(x,y+38,v,'#ddd',{s:14})});svg.innerHTML=s;
      sp.set([['calls open',q.st.length?q.st.join(' → '):'none',ORG],['len(memo)',Object.keys(q.memo).length,TEAL]]);o.innerHTML=q.f},{ms:1200});h.append(sp.el,o);
  })();
  /* bottom-up on the exercise network, with matrices */
  (function(){
    const h=$('#c11mat'),I=Infinity,G0=[[[6,8,13]],[[9,15,I],[8,10,12],[I,8,7]],[[15,I],[20,8],[I,7]],[[3],[4]]],LAY=[[0],[1,2,3],[4,5,6],[7,8],[9]];let G=G0.map(M=>M.map(r=>r.slice())),rotto=null;const svg=tela(660,470,'The exercise network and the matrix step in progress','42rem'),o=out(),XN=l=>50+l*140,YN=(l,j)=>{const n=LAY[l].length;return 118+(j-(n-1)/2)*(n===2?96:86)};
    const calc=()=>{const c=[[0]],w=[[0]];G.forEach((M,l)=>{c.push(M[0].map((_,j)=>{let b=I;M.forEach((r,k)=>{b=Math.min(b,c[l][k]+r[j])});return b}));w.push(M[0].map((_,j)=>{let b=I,q=-1;M.forEach((r,k)=>{if(c[l][k]+r[j]<b){b=c[l][k]+r[j];q=k}});return q}))});return {c,w}},fv=v=>v===I?'∞':String(v);let pl,K=0;
    toccabile(svg,t=>{const [l,k,j]=t.split(',').map(Number),era=rotto&&rotto.join()===t;G=G0.map(M=>M.map(r=>r.slice()));if(era)rotto=null;else{rotto=[l,k,j];G[l][k][j]=I}draw(K,1)});h.append(legend([[YEL,'cost of a link'],[TEAL,'best cost so far','box'],[PUR,'row it came from','box']]),svg);
    const draw=(k,u)=>{K=k;const {c,w}=calc(),fatti=Math.min(k,4);let s='',P=[];if(k===5){let j=0;P=[[4,0]];for(let l=4;l>0;l--){j=w[l][j];if(j<0)break;P.unshift([l-1,j])}}const inP=(l,a,b)=>P.some(([x,y],i)=>x===l&&y===a&&P[i+1]&&P[i+1][1]===b);
      G0.forEach((M,l)=>M.forEach((r,a)=>r.forEach((v,b)=>{if(v===I)return;const br=rotto&&rotto[0]===l&&rotto[1]===a&&rotto[2]===b,x1=XN(l),y1=YN(l,a),x2=XN(l+1),y2=YN(l+1,b),on=l===k-1&&k<=4,win=l<fatti&&w[l+1][b]===a&&!br;s+='<g class="tocca" data-t="'+[l,a,b].join()+'">'+line(x1,y1,x2,y2,'transparent',18)+freccia(x1,y1,x2,y2,{c:br?RED:inP(l,a,b)?PINK:win?PUR:on?ORG:'#5f686e',w:inP(l,a,b)?5:win||on?3:1.8,dash:br?'3 7':l<fatti&&!win&&!inP(l,a,b)?'5 5':'',r1:18,r2:20,head:!br})+lbl((x1+(x2-x1)*.36).toFixed(1),(y1+(y2-y1)*.36-7).toFixed(1),br?'∞':v,br?RED:YEL,{s:15,w:600})+'</g>'})));
      LAY.forEach((L,l)=>L.forEach((v,j)=>{const p=P.some(q=>q[0]===l&&q[1]===j);s+=nodo(XN(l),YN(l,j),v,{r:17,s:15,f:p?'#4a1d43':'#10181c',c:p?PINK:l<=fatti?TEAL:'#888',w:p?4:2.4});if(l<=fatti)s+=lbl(XN(l),YN(l,j)+35,fv(c[l][j]),TEAL,{s:15,w:600})}));
      if(k>=1&&k<=4){const l=k-1,M=G[l],cw=100,ch=36,n=M[0].length,x=240,y=282;s+=tab(x-126,y,M.map((_,a)=>[fv(c[l][a])]),{cw:62,ch,s:16,fc:()=>TEAL,title:'c['+l+']',tm:1,rows:LAY[l],tcol:'#bbb'})+tab(x,y,M.map((r,a)=>r.map(v=>v)),{cw,ch,s:15,fmt:(v,a,b)=>v===I?'∞':c[l][a]+' + '+v+' = '+(c[l][a]+v),fc:(a,b)=>w[k][b]===a?'#fff':'#8a8a8a',fill:(a,b)=>w[k][b]===a?'rgba(202,163,232,.25)':null,st:(a,b)=>w[k][b]===a?PUR:null,sw:(a,b)=>w[k][b]===a?2.4:1,title:'w = c['+l+'] + g['+l+']',tm:1,tcol:'#bbb'});const y2=y+M.length*ch+14;s+=tab(x,y2,[c[k].map(fv)],{cw,ch:32,s:16,fc:()=>TEAL,rows:['c['+k+']']})+tab(x,y2+32,[w[k].map(v=>v<0?'?':v)],{cw,ch:30,s:15,fc:()=>PUR,rows:['whence']})}
      else if(k===5)s+=tx(330,310,'c[4] = '+fv(c[4][0]),{s:22,f:PINK,w:600})+tx(330,344,'path: '+P.map(([l,j])=>LAY[l][j]).join(' → '),{s:18,f:'#fff'});else s+=tx(330,330,'Only the start is known: it costs 0.',{s:16,f:'#aaa'});svg.innerHTML=s;
      o.innerHTML=k===0?'Press play, or step.':k<=4?'Layer '+k+': '+LAY[k].map((v,j)=>'node '+v+' costs '+num(fv(c[k][j]))).join(', ')+'.'+(k===2&&!rotto?' Node 6 has a tie, 8 + 12 = 13 + 7: the first one is kept.':''):'Backward pass: start from node 9 and read '+cod('whence')+'. Best cost '+num(fv(c[4][0]))+(rotto?' with the link broken; it was 30.':'.')+' Tap a link to break it.';if(u)m(k===5&&c[4][0]===33&&rotto!==null)};
    let m=()=>{};pl=passi(h,5,draw,{ms:2200});h.append(o);m=missione(h,'rompi','Go to the last step, then break one link so that the best cost becomes 33.');draw(0);
  })();
  /* ties */
  (function(){
    const h=$('#c11ties');let x=2;const P={S:[70,120],A:[290,52],B:[290,188],T:[510,120]},svg=tela(580,250,'Two routes from S to T','36rem'),o=out();h.append(legend([[TEAL,'if new < best'.replace('<','&lt;')],[ORG,'if new <= best'.replace('<','&lt;')]]),svg,cur('cost of the link from B to T',1,7,.5,x,v=>{x=v;draw(1)},v=>fe(v,1)),o);const m=missione(h,'pari','Make the two programs return different routes.');
    function draw(u){const a=5,b=1+x,p=b<a?'B':'A',q=b<=a?'B':'A';let s='';[['S','A',2],['A','T',3],['S','B',1],['B','T',x]].forEach(([i,j,c])=>{const v=i==='S'?j:i;s+=freccia(...P[i],...P[j],{c:'#5f686e',w:2,r1:24,r2:26,t:fe(c,1),tc:YEL,ts:17,td:v==='A'?14:-16});const L=[[p===v,TEAL,-7],[q===v,ORG,7]];L.forEach(([on,col,d])=>{if(on)s+=line(P[i][0]+(i==='S'?26:22),P[i][1]+d*.6+(P[j][1]-P[i][1])*.12,P[j][0]-26,P[j][1]+d*.6-(P[j][1]-P[i][1])*.12,col,4,' stroke-opacity=".9"')})});
      Object.keys(P).forEach(k=>{s+=nodo(...P[k],k,{r:22,s:18,f:'#10181c',c:'#cfd8dc',w:2.6})});svg.innerHTML=s;o.innerHTML='Through A: 2 + 3 = '+num(5)+'. Through B: 1 + '+fe(x,1)+' = '+num(fe(b,1))+'. A is tried first.<br>'+(p!==q?bene('A tie')+': with '+cod('&lt;')+' the first stays, with '+cod('&lt;=')+' the last wins. Same cost, different routes.':'Both programs go through '+p+'.');if(u)m(p!==q)}
    draw();
  })();
  /* does it apply? */
  (function(){
    const h=$('#c11when');let m;smista(h,[['Climb a staircase of 100 steps, one or two at a time. Every step has a price. Spend as little as possible.',0,'The cheapest way to step i comes from step i − 1 or i − 2. One answer per step: 100 subproblems.'],
      ['The shortest tour through 40 cities, visiting each one once.',2,'What remains to do depends on <em>which</em> cities you have visited: one subproblem for each subset, about a thousand billion of them.'],
      ['The longest route between two towns that never visits a town twice.',1,'The longest way to a town in the middle may already use the towns you need afterwards. Good pieces do not make a good whole.'],
      ['Pay 137 euros with as few banknotes and coins as possible.',0,'The best way to pay an amount is one piece plus the best way to pay the rest. One answer per amount.']],['yes, it applies','no: a best solution is not made of best pieces','no: too many different subproblems'],{pick:'Can dynamic programming solve it efficiently?',hint:'Look for a small question whose answers you could write in a table.',on:f=>m(f)});m=missione(h,'quando','Judge the four problems without a mistake.');
  })();
};
/* challenge: the first wrong label */
LAB[11]=function(){
  const h=$('#lab11'),win=sfida(h,'errore','three wrong nodes found in a row'),LY=[1,3,3,3,1];let R,ser=0,ans=null;const svg=tela(660,350,'A random network with the minimum costs written by a student','42rem'),o=out(),nx=pieno('Next network'),NM=[['S'],['A','B','C'],['D','E','F'],['G','H','I'],['T']],X=l=>50+l*140,Y=(l,j)=>172+(j-(LY[l]-1)/2)*112;
  const nuova=()=>{for(;;){const E=[];for(let l=1;l<5;l++)for(let j=0;j<LY[l];j++){const n=LY[l-1],k=l===1?1:l===4?3:2,s=mescola(Array.from({length:n},(_,i)=>i),Math.random).slice(0,Math.min(k,n));if(l>1&&l<4&&!s.includes(j)&&Math.random()<.6)s[0]=j;[...new Set(s)].forEach(i=>E.push([l,i,j,1+Math.floor(Math.random()*9)]))}
      const C=[[0]],cand=[];let bug=null;for(let l=1;l<5;l++){C.push([]);for(let j=0;j<LY[l];j++){const V=E.filter(e=>e[0]===l&&e[2]===j).map(e=>C[l-1][e[1]]+e[3]).sort((a,b)=>a-b);C[l].push(V[0]);if(V.length>1&&V[1]>V[0])cand.push([l,j])}}if(cand.length<3)continue;bug=cand[Math.floor(Math.random()*cand.length)];const D=[[0]];for(let l=1;l<5;l++){D.push([]);for(let j=0;j<LY[l];j++){const V=E.filter(e=>e[0]===l&&e[2]===j).map(e=>D[l-1][e[1]]+e[3]).sort((a,b)=>a-b);let v=V[0];if(bug[0]===l&&bug[1]===j){if(V[1]===V[0]){v=null;break}v=V[1]}D[l].push(v)}if(D[l].includes(null))break}
      if(D.length<5||D.some(r=>r.includes(null)))continue;R={E,D,bug};ans=null;return}};
  nx.onclick=()=>{nuova();draw()};h.append(legend([[YEL,'cost of a link'],[TEAL,'what the student wrote','box']]),svg,riga(nx),o);toccabile(svg,t=>{if(ans)return;const [l,j]=t.split(',').map(Number);if(l===0)return;ans=[l,j];const ok=l===R.bug[0]&&j===R.bug[1];ser=ok?ser+1:0;if(ser===3){win();ser=0;R.tre=true}draw()});
  const conto=(l,j)=>R.E.filter(e=>e[0]===l&&e[2]===j).map(e=>R.D[l-1][e[1]]+' + '+e[3]+' = '+(R.D[l-1][e[1]]+e[3])).join(', ');
  function draw(){let s='';const E=R.E;E.forEach(([l,i,j])=>{const on=ans&&ans[0]===l&&ans[1]===j||ans&&R.bug[0]===l&&R.bug[1]===j;s+=freccia(X(l-1),Y(l-1,i),X(l),Y(l,j),{c:on?ORG:'#5f686e',w:on?3.2:2,r1:20,r2:23})});E.forEach(([l,i,j,c])=>{const x1=X(l-1),y1=Y(l-1,i),x2=X(l),y2=Y(l,j),t=.4,L=Math.hypot(x2-x1,y2-y1);s+=lbl((x1+(x2-x1)*t+(y2-y1)/L*11).toFixed(1),(y1+(y2-y1)*t-(x2-x1)/L*11+5).toFixed(1),c,YEL,{s:15.5,w:600})});
    NM.forEach((r,l)=>r.forEach((v,j)=>{const b=ans&&R.bug[0]===l&&R.bug[1]===j,a=ans&&ans[0]===l&&ans[1]===j;s+=nodo(X(l),Y(l,j),v,{r:20,s:16,f:'#10181c',c:b?GRN:a?RED:'#cfd8dc',w:b||a?4:2.4,t:ans?undefined:l+','+j})+lbl(X(l),Y(l,j)+39,R.D[l][j],TEAL,{s:17,w:600})}));svg.innerHTML=s;nx.parentNode.hidden=!ans;const [bl,bj]=R.bug;
    if(!ans){o.innerHTML='Found in a row: '+num(ser)+' of 3. Check each number against the numbers before it.';return}const ok=ans[0]===bl&&ans[1]===bj;o.innerHTML=(ok?bene('Found it.')+' ':male('Not there.')+' Node '+NM[ans[0]][ans[1]]+' is right: '+conto(...ans)+'. ')+'Node '+NM[bl][bj]+': '+conto(bl,bj)+', but the student wrote '+R.D[bl][bj]+'.<br>'+(R.tre?bene('Three in a row.'):'In a row: '+ser+' of 3.')}
  nuova();draw();
};
EX['11a']=()=>({q:'A node can be reached from three previous nodes, whose minimum costs are 4.0, 2.5 and 3.1. The links cost 1.0, 2.9 and 1.7, in the same order. What is its minimum cost, and what goes into <code>whence</code>, counting the previous nodes from 0?',f:[{l:'cost',a:4.8,t:.001},{l:'whence',a:2,t:.001}],
  h:'Three sums, then the smallest. The cheapest previous node does not have to win.',s:'4.0 + 1.0 = 5.0, 2.5 + 2.9 = 5.4, 3.1 + 1.7 = 4.8. The minimum is 4.8, from the third node, whose index is 2.'});
EX['11b']=()=>({q:'A network has 20 layers of 5 nodes each, and every node is linked to all the nodes of the next layer. How many links does the forward pass look at, and how many costs does it store?',f:[{l:'links',a:475,t:.5},{l:'costs',a:100,t:.5}],
  h:'Between two consecutive layers there are 5 · 5 links. How many pairs of consecutive layers?',s:'19 pairs of layers with 25 links each: 475. One cost per node: 20 · 5 = 100. The complete paths would be \\(5^{20}\\), about 95 thousand billion.'});
QZ['11a']=()=>[{q:'In the network, the best way to reach F1 passes through H. What can you say about the first part of that path, up to H?',o:['It is the best way to reach H','It could be any path that arrives at H','It is made of the cheapest link at each step','It is the shortest in number of links'],a:0,e:'If there were a cheaper way to reach H, using it would make the whole path to F1 cheaper. This is the optimal substructure.',h:'What would happen if you replaced the first part with a cheaper one?'}];
QZ['11b']=()=>[{q:'With a memo, the cost of a node is asked by three different callers. How many times is it <em>computed</em>?',o:['Three times','Never, it is a base case','Once: the other two times it is only read','It depends on the order of the calls'],a:2,e:'The first call does the work and writes it down; the others find it in the memo and return at once.',h:'What does the first line of the function check?'}];
QZ['11c']=()=>[{q:'Why does the backward pass start from the finish, and not from the start?',o:['Because the costs are larger there, so the first choices are the most important','Because <code>whence</code> says from where you arrived, so it can only be read backwards','Because the start has no cost, so there would be nothing to compare','It could begin from either side: the path that comes out is the same'],a:1,e:'At the start you do not know which way leads to the best finish. From the finish, each record points to exactly one previous node.',h:'What does the record of a node contain: the next node or the previous one?'}];
QZ['11']=()=>[
  {q:'What are the differences between the top-down and the bottom-up approach?',o:['Top-down is exact and needs a memo; bottom-up is an approximation, faster because it skips some subproblems','They solve two different recursive relations, which have the same base case and the same number of subproblems','Top-down makes the greedy choice at each level; bottom-up tries all the solutions and keeps the best one','Top-down is recursive and needs a memo; bottom-up fills a preallocated table with loops, in the order of the dependencies'],a:3,e:'Same relation, same result. In the bottom-up version you can read the complexity directly from the nested loops. A theory question of the past exams.',h:'Which one calls itself? Which one needs to know the order in advance?'},
  {q:'Two correct implementations of dynamic programming on the same problem return different solutions. Is that possible? And could one of them cost more?',o:['No, the optimal solution is always unique; and no','Yes, and yes: dynamic programming is a heuristic','Yes, if the loops run in a different order; and yes, slightly more','Yes, if there are ties; no, both must have the optimal cost'],a:3,e:'The choice between equal costs is arbitrary, so the paths may differ. The cost is the minimum in both cases. A theory question of the past exams.',h:'Think of the comparison with <code>&lt;</code> and with <code>&lt;=</code>.'},
  {q:'Can you expect to vectorize <em>all</em> the loops of a bottom-up algorithm?',o:['Yes: numpy can turn any loop into an operation between arrays, if the table is preallocated','No: the loop over the layers needs the results of the previous turn, so it must run in order','No: numpy has no operation that takes the minimum along one direction of a table','Yes, but only if the answers are kept in a memo and not in a table'],a:1,e:'Inside one layer the nodes do not depend on each other and can be computed together. From one layer to the next they do. A theory question of the past exams.',h:'Which quantities can be computed at the same time?'},
  {q:'A node has minimum cost 7. A link of cost 2 goes from it to node X. What do you know about the minimum cost of X?',o:['It is exactly 9','It is at least 9','It is at most 9','It is 2'],a:2,e:'There is at least one way in that costs 9; another previous node might offer less.',h:'The formula takes a minimum over all the ways in. This is one of them.'},
  {q:'Which property makes the memo worth it?',o:['The same subproblem is met many times, and the different ones are few','The costs are all positive, so a longer path is never cheaper','The network has a single start, so all the paths share it','The recursion is short, so the pile of open calls stays low'],a:0,e:'Overlapping subproblems. If every subproblem appeared once, writing the answers down would save nothing.',h:'When is a notebook useful?'}
];
})();

/* Lesson 12: seam carving, on the lecture's 5 by 4 example and on a real picture */
(function(){
STELLE[12]=['intatti','piatto','cucitura','risali','ombre','sfida|cp|sparito'];
const IMG=[[1,2,1,1],[2,0,0,3],[1,1,2,0],[2,2,.5,1],[2,1,1,0]];
const xgrad=A=>A.map(r=>r.map((v,j)=>j===0?Math.abs(v-r[1]):j===r.length-1?Math.abs(v-r[j-1]):(Math.abs(v-r[j-1])+Math.abs(v-r[j+1]))/2));
/* forward pass as in the lecture's version with loops: ties go to top, then left */
const forward=g=>{const n=g.length,m=g[0].length,c=[g[0].slice()],w=[g[0].map(()=>null)];for(let i=1;i<n;i++){c.push([]);w.push([]);for(let j=0;j<m;j++){const l=j>0?c[i-1][j-1]:Infinity,t=c[i-1][j],r=j<m-1?c[i-1][j+1]:Infinity,b=Math.min(l,t,r);c[i][j]=g[i][j]+b;w[i][j]=b===t?0:b===l?-1:1}}return {c,w}};
const seamOf=g=>{const {c,w}=forward(g),n=g.length,s=[];let j=c[n-1].indexOf(Math.min(...c[n-1]));for(let i=n-1;i>=0;i--){s[i]=j;if(i)j+=w[i][j]}return s};
const v2=v=>v===Infinity?'∞':v===null?'':fe(v,2),sg=v=>v===null?'×':v>0?'+1':v<0?'−1':'0';
const grigio=(v,mx)=>{const t=Math.round(28+200*clamp(v/mx,0,1));return 'rgb('+t+','+t+','+t+')'};
/* ---- the scene: 420 x 224 pixels, drawn once; mask: 1 castle, 2 balloon, 3 friends, 4 tree, 5 ropes ---- */
const SW=420,SH=224;let SC=null;
function scena(){if(SC)return SC;const cv=document.createElement('canvas');cv.width=SW;cv.height=SH;const c=cv.getContext('2d',{willReadFrequently:true}),mk=new Uint8Array(SW*SH),r=seme(77);const M=(k,x0,y0,x1,y1,f)=>{for(let y=Math.max(0,y0|0);y<Math.min(SH,y1);y++)for(let x=Math.max(0,x0|0);x<Math.min(SW,x1);x++)if(!f||f(x+.5,y+.5))mk[y*SW+x]=k};
  const G=c.createLinearGradient(0,0,0,170);G.addColorStop(0,'#17264d');G.addColorStop(.55,'#6d4a7c');G.addColorStop(1,'#f4a764');c.fillStyle=G;c.fillRect(0,0,SW,SH);
  c.fillStyle='#4c3a63';c.beginPath();c.moveTo(0,168);for(let x=0;x<=SW;x+=4)c.lineTo(x,150-10*Math.sin(x/70)-5*Math.sin(x/31+1));c.lineTo(SW,SH);c.lineTo(0,SH);c.fill();
  c.fillStyle='#2f5d3a';c.fillRect(0,172,SW,52);const I=c.getImageData(0,172,SW,52);for(let k=0;k<SW*52;k++){const q=(r()-.5)*(6+(k/SW)*.35);I.data[4*k]+=q;I.data[4*k+1]+=q*1.4;I.data[4*k+2]+=q}c.putImageData(I,0,172);
  /* castle */
  const R=(x,y,w,h,col,k)=>{c.fillStyle=col;c.fillRect(x,y,w,h);if(k)M(k,x,y,x+w,y+h)};R(34,96,96,92,'#8d8799',1);for(let x=34;x<130;x+=16)R(x,88,9,8,'#8d8799',1);R(24,62,30,126,'#a59fb2',1);R(112,62,30,126,'#a59fb2',1);[24,35,46].forEach(x=>R(x,54,8,8,'#a59fb2',1));[112,123,134].forEach(x=>R(x,54,8,8,'#a59fb2',1));
  R(68,146,28,42,'#3a2b2b',1);c.fillStyle='#3a2b2b';c.beginPath();c.arc(82,146,14,Math.PI,0);c.fill();[[33,80],[33,112],[121,80],[121,112],[60,112],[96,112]].forEach(([x,y])=>R(x,y,11,17,'#ffd75e',1));R(38,30,2,26,'#ddd',1);R(126,30,2,26,'#ddd',1);c.fillStyle='#e0554b';c.beginPath();c.moveTo(40,31);c.lineTo(58,37);c.lineTo(40,43);c.fill();c.beginPath();c.moveTo(128,31);c.lineTo(146,37);c.lineTo(128,43);c.fill();[40,128].forEach(q=>M(1,q,31,q+18,43,(x,y)=>Math.abs(y-37)<=6*(q+18-x)/18));
  /* friends */
  [[196,'#58c4dd','#f2c9a0'],[214,'#dc75cd','#c98f62']].forEach(([x,a,b])=>{c.fillStyle=b;c.beginPath();c.arc(x,152,6.5,0,7);c.fill();c.fillStyle=a;c.beginPath();c.moveTo(x-8,190);c.lineTo(x-6,161);c.lineTo(x+6,161);c.lineTo(x+8,190);c.fill();M(3,x-8,145,x+8,190)});
  /* balloon */
  const bx=287,by=62,br=30;M(2,bx-br-1,by-br-1,bx+br+1,by+br+2,(x,y)=>Math.hypot(x-bx,y-by)<=br+1);c.save();c.beginPath();c.arc(bx,by,br,0,7);c.clip();['#ff862f','#fff4cf','#ff862f','#fff4cf','#ff862f'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(bx-br+i*12,by-br,12.2,2*br)});c.restore();c.strokeStyle='#e8dcc8';c.lineWidth=1.4;[[-16,-8],[16,8]].forEach(([a,b])=>{c.beginPath();c.moveTo(bx+a,by+26);c.lineTo(bx+b,by+46);c.stroke()});M(5,bx-17,by+24,bx+18,by+46,(x,y)=>Math.hypot(x-bx,y-by)>br+1);R(bx-9,by+46,18,12,'#8a5a2b',2);
  /* tree */
  R(371,140,10,48,'#5b3b22',4);[[376,120,26],[358,132,18],[394,132,18],[376,98,18]].forEach(([x,y,q])=>{c.fillStyle='#3f7d4a';c.beginPath();c.arc(x,y,q,0,7);c.fill();M(4,x-q,y-q,x+q+1,y+q+1,(a,b)=>Math.hypot(a-x,b-y)<=q)});[[366,116,8],[386,110,7],[376,132,9],[396,130,6],[356,130,6]].forEach(([x,y,q])=>{c.fillStyle='#69a765';c.beginPath();c.arc(x,y,q,0,7);c.fill()});
  /* texture on the objects: bricks on the castle, grain on the rest, so that the filter sees them */
  const D=c.getImageData(0,0,SW,SH),br_={};for(let y=0;y<SH;y++)for(let x=0;x<SW;x++){const p=y*SW+x,k=mk[p];if(!k||k===5)continue;let q;if(k===1){const f=Math.floor(y/5),b=f+'|'+Math.floor((x+(f%2)*4)/8);if(br_[b]===undefined)br_[b]=(r()-.5)*26;q=br_[b]+(y%5===0||(x+(f%2)*4)%8===0?-20:0)+(r()-.5)*10}else q=(r()-.5)*(k===3?34:k===2?26:22);for(let a=0;a<3;a++)D.data[4*p+a]=clamp(D.data[4*p+a]+q,0,255)}c.putImageData(D,0,0);
  SC={cv,data:c.getImageData(0,0,SW,SH),mk,W:SW,H:SH};return SC}
/* seam carver on a picture: when[p] = at which cut pixel p disappears; pen = extra cost per pixel */
function sarto(P,pen){const {W,H,data}=P,N=W*H,gr=new Float32Array(N),idx=new Int32Array(N),when=new Int16Array(N).fill(32000),g=new Float32Array(W),wh=new Int8Array(N);let c0=new Float64Array(W),c1=new Float64Array(W);for(let k=0;k<N;k++){gr[k]=(data.data[4*k]+data.data[4*k+1]+data.data[4*k+2])/3;idx[k]=k}
  const s={w:W,k:0,when,step(){const m=s.w;if(m<3)return false;for(let i=0;i<H;i++){const o=i*W;for(let j=0;j<m;j++){const v=gr[idx[o+j]];g[j]=(j===0?Math.abs(v-gr[idx[o+1]]):j===m-1?Math.abs(v-gr[idx[o+j-1]]):(Math.abs(v-gr[idx[o+j-1]])+Math.abs(v-gr[idx[o+j+1]]))/2)+(pen?pen[idx[o+j]]:0)}
      if(i===0){for(let j=0;j<m;j++)c0[j]=g[j]}else{for(let j=0;j<m;j++){let b=c0[j],q=0;if(j>0&&c0[j-1]<b){b=c0[j-1];q=-1}if(j<m-1&&c0[j+1]<b){b=c0[j+1];q=1}c1[j]=g[j]+b;wh[o+j]=q}const t=c0;c0=c1;c1=t}}
    let j=0;for(let q=1;q<m;q++)if(c0[q]<c0[j])j=q;s.k++;for(let i=H-1;i>=0;i--){const o=i*W;when[idx[o+j]]=s.k;const q=i?wh[o+j]:0;idx.copyWithin(o+j,o+j+1,o+m);j+=q}s.w--;return true}};return s}
/* draws the picture after k cuts, centred; the next seam in pink */
function stampa(c,P,s,k,cx,o){o=o||{};const {W,H,data}=P,w=W-k,I=c.createImageData(w,H);for(let i=0;i<H;i++){let q=i*w*4;for(let j=0;j<W;j++){const p=i*W+j;if(s.when[p]<=k)continue;const n=s.when[p]===k+1&&o.next!==false,t=o.tinta&&o.tinta[p];I.data[q]=n?255:t?Math.min(255,data.data[4*p]*.5+126):data.data[4*p];I.data[q+1]=n?90:t?data.data[4*p+1]*.5+24:data.data[4*p+1];I.data[q+2]=n?220:t?data.data[4*p+2]*.5+30:data.data[4*p+2];I.data[q+3]=255;q+=4}}c.clearRect(0,0,c.canvas.width,H);c.putImageData(I,Math.round(cx-w/2),0)}
const persi=(P,s,k,m)=>{let t=0,a=0;for(let p=0;p<P.mk.length;p++)if(P.mk[p]===m){t++;if(s.when[p]<=k)a++}return a/t};
INIT[12]=function(){
  codeHL($('#lezione-12'));
  /* carve the picture */
  (function(){
    const h=$('#c12carve');let P=scena(),s=sarto(P),k=0,foto=false,rif=0;const cv=el('canvas','pix'),cv2=el('canvas','pix'),o=out(),f=el('input');[cv,cv2].forEach(c=>{c.style.cssText='width:100%;max-width:33rem';c.setAttribute('role','img')});cv.setAttribute('aria-label','The picture narrowed by seam carving');cv2.setAttribute('aria-label','The same picture squashed');f.type='file';f.accept='image/*';f.style.display='none';
    const b=btn('Use a photo of yours'),b2=btn('Back to the scene'),sl=cur('columns removed',0,200,1,0,v=>{k=v;vai(1)});b.onclick=()=>f.click();f.onchange=()=>{const F=f.files[0];if(!F)return;const u=URL.createObjectURL(F),im=new Image();im.onload=()=>{let w=420,q=Math.round(420*im.height/im.width);if(q>300){w=Math.max(60,Math.round(w*300/q));q=300}const c=document.createElement('canvas');c.width=w;c.height=q;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,q);P={cv:c,data:x.getImageData(0,0,w,q),W:w,H:q,mk:null};foto=true;nuovo();URL.revokeObjectURL(u)};im.src=u;f.value=''};b2.onclick=()=>{P=scena();foto=false;nuovo()};
    const nuovo=()=>{s=sarto(P);k=0;[cv,cv2].forEach(c=>{c.width=P.W;c.height=P.H});sl.input.max=Math.min(200,P.W-20);sl.set(0);b2.hidden=!foto;vai()};h.append(cv,cv2,sl,riga(b,b2,f),o);const m=missione(h,'intatti','Remove as many columns as you can while every object loses less than 1% of its pixels.');
    function vai(u){cancelAnimationFrame(rif);const t0=performance.now();while(s.k<k+1&&performance.now()-t0<40)if(!s.step())break;const d=Math.min(k,s.k);stampa(cv.getContext('2d'),P,s,Math.max(0,d-(s.k>d?0:1)),P.W/2);const c2=cv2.getContext('2d');c2.clearRect(0,0,P.W,P.H);c2.drawImage(P.cv,(P.W-(P.W-d))/2,0,P.W-d,P.H);
      if(s.k<k+1&&s.w>3){rif=requestAnimationFrame(()=>vai(u));o.innerHTML='Computing seam '+s.k+' of '+k+'...';return}if(foto){o.innerHTML=num(k)+(k===1?' seam':' seams')+' removed from your picture: '+P.W+' columns became '+(P.W-k)+'.';return}const NM=['castle','balloon','friends','tree'],F=q=>[1,2,3,4].map(i=>persi(P,s,q,i)),D=F(k),L=Math.max(...D)<.01?0:1;let next=0;if(L===0&&k>40){for(let q=0;q<4&&s.k<k+4;q++)s.step();next=Math.max(...F(k+3))>=.01?1:0}
      o.innerHTML=num(k)+(k===1?' seam':' seams')+' removed: '+P.W+' columns became '+(P.W-k)+'. Damage: '+(L===0?bene(Math.max(...D)<.001?'none':'under 1%'):D.map((v,i)=>v>=.01?male(NM[i]+' '+(100*v).toFixed(v<.1?1:0)+'%'):'').filter(Boolean).join(', '))+'.<br>'+(k===0?'Move the slider. The pink line is the first seam.':L===0?'The seams go around the objects.':'The quiet ways are used up: now the seams cut through things.');if(u)m(L===0&&next>0)}
    nuovo();
  })();
  /* the filter */
  (function(){
    const h=$('#c12grad');let A=IMG.map(r=>r.slice()),sel=[1,1];const svg=tela(660,290,'The test image and its horizontal differences','42rem'),o=out(),z=btn('Original image');z.onclick=()=>{A=IMG.map(r=>r.slice());draw()};h.append(svg,riga(z),o);const m=missione(h,'piatto','Change one single pixel of the image so that the whole first row of g becomes 0.');
    toccabile(svg,t=>{const [q,i,j]=t.split(','),a=+i,b=+j;if(q==='a'){A[a][b]=A[a][b]>=3?0:Math.floor(A[a][b])+1;sel=[a,b]}else sel=[a,b];draw(1)});
    function draw(u){const g=xgrad(A),[i,j]=sel,V=j===0?[1]:j===3?[2]:[j-1,j+1],O={cw:66,ch:44,s:17,fmt:v=>fe(v,2),rows:[0,1,2,3,4],cols:[0,1,2,3]};svg.innerHTML=tab(40,52,A,Object.assign({},O,{title:'img',tm:1,t:'a',fill:(a,b)=>grigio(A[a][b],3),fc:(a,b)=>A[a][b]>1.6?'#000':'#fff',st:(a,b)=>a===i&&b===j?ORG:a===i&&V.includes(b)?TEAL:null,sw:(a,b)=>a===i&&(b===j||V.includes(b))?3.4:1}))+tab(376,52,g,Object.assign({},O,{title:'g',tm:1,t:'g',fill:(a,b)=>'rgba(255,255,0,'+(.04+.2*Math.min(1,g[a][b]/3)).toFixed(2)+')',fc:()=>YEL,st:(a,b)=>a===i&&b===j?ORG:null,sw:(a,b)=>a===i&&b===j?3.4:1}));
      const x=A[i][j],D=V.map(q=>'|'+fe(x,2)+' − '+fe(A[i][q],2)+'|');o.innerHTML=cod('g['+i+','+j+']')+' = '+(V.length===1?D[0]:'('+D.join(' + ')+') / 2')+' = '+num(fe(g[i][j],2))+'.<br>'+(V.length===1?'At the border there is only one neighbour.':g[i][j]===0?'Same value as both neighbours: a flat area.':'The average of the two differences.');let d=0;A.forEach((r,a)=>r.forEach((v,b)=>{if(v!==IMG[a][b])d++}));if(u)m(d===1&&g[0].every(v=>v===0))}
    draw();
  })();
  const g0=xgrad(IMG),{c:c0,w:w0}=forward(g0);
  /* draw a seam by hand */
  (function(){
    const h=$('#c12seam');let S=[],best=99;const svg=tela(420,310,'The cost matrix with the seam you are drawing','27rem'),o=out(),z=btn('Clear');z.onclick=()=>{S=[];draw()};h.append(svg,riga(z),o);const m=missione(h,'cucitura','Draw the cheapest seam.');toccabile(svg,t=>{const [,i,j]=t.split(',').map(Number);if(i===0)S=[j];else if(i<=S.length&&Math.abs(j-S[i-1])<=1)S=S.slice(0,i).concat([j]);draw(1)});
    function draw(u){const i=S.length,ok=(a,b)=>a===i&&(a===0||Math.abs(b-S[a-1])<=1);let s=tab(60,34,g0,{cw:78,ch:52,s:19,fmt:v=>fe(v,2),rows:[0,1,2,3,4],cols:[0,1,2,3],t:'c',fill:(a,b)=>S[a]===b?PBG:'#0d0d0d',fc:(a,b)=>S[a]===b?'#fff':YEL,st:(a,b)=>S[a]===b?PINK:ok(a,b)?TEAL:null,sw:(a,b)=>S[a]===b||ok(a,b)?3:1});svg.innerHTML=s;const T=S.reduce((t,j,a)=>t+g0[a][j],0);if(i===5)best=Math.min(best,T);
      o.innerHTML=i===0?'Start from any cell of the first row.':'seam = ['+S.join(', ')+']'+(i<5?', cost so far '+num(fe(T,2))+'. Next row: one of the outlined cells.':'. Cost: '+S.map((j,a)=>fe(g0[a][j],2)).join(' + ')+' = '+num(fe(T,2))+'.<br>'+(T===2?bene('The cheapest of all.'):'A cheaper one exists.'+(best<T?' Your best so far: '+fe(best,2)+'.':'')));if(u)m(i===5&&T===2)}
    draw();
  })();
  /* forward pass, cell by cell */
  (function(){
    const h=$('#c12fill'),svg=tela(660,280,'Matrices g, c and whence during the forward pass','42rem'),o=out();h.append(legend([[YEL,'cost of a pixel'],[TEAL,'minimum cost so far'],[PUR,'where it came from']]),svg);const O={cw:46,ch:42,s:15.5,rows:[0,1,2,3,4],cols:[0,1,2,3]};
    passi(h,17,k=>{const at=k>=2?[1+Math.floor((k-2)/4),(k-2)%4]:null,fatto=(a,b)=>a===0?k>=1:k>=2&&(a-1)*4+b<=k-2,cand=at?[-1,0,1].map(d=>at[1]+d).filter(q=>q>=0&&q<4):[];const win=at?at[1]+w0[at[0]][at[1]]:-1;
      svg.innerHTML=tab(30,50,g0,Object.assign({},O,{title:'g',tm:1,fmt:v2,fc:()=>YEL,st:(a,b)=>at&&a===at[0]&&b===at[1]?ORG:k===1&&a===0?ORG:null,sw:(a,b)=>at&&a===at[0]&&b===at[1]||k===1&&a===0?3:1}))+tab(248,50,c0,Object.assign({},O,{title:'c',tm:1,fmt:(v,a,b)=>fatto(a,b)?v2(v):'',fc:()=>TEAL,fill:(a,b)=>at&&a===at[0]-1&&b===win?LBG:null,st:(a,b)=>at&&a===at[0]&&b===at[1]?ORG:at&&a===at[0]-1&&cand.includes(b)?PUR:null,sw:(a,b)=>at&&(a===at[0]&&b===at[1]||a===at[0]-1&&cand.includes(b))?3:1}))+tab(466,50,w0,Object.assign({},O,{title:'whence',tm:1,fmt:(v,a,b)=>fatto(a,b)?a===0?'−10⁴':sg(v):'',s:14,fc:(a)=>a===0?'#666':PUR,st:(a,b)=>at&&a===at[0]&&b===at[1]?ORG:null,sw:(a,b)=>at&&a===at[0]&&b===at[1]?3:1}));
      if(k===0){o.innerHTML='Two empty matrices of the same size as g.';return}if(k===1){o.innerHTML='Base case: the first row of c is a copy of the first row of g.';return}const [i,j]=at,C=cand.map(q=>v2(c0[i-1][q]));o.innerHTML=cod('c['+i+','+j+']')+' = '+v2(g0[i][j])+' + min('+C.join(', ')+') = '+num(v2(c0[i][j]))+', from '+(win===j?'straight above':win<j?'the left, column '+win:'the right, column '+win)+'.<br>'+(j===0||j===3?'Border: only two pixels above.':new Set(C).size<C.length&&C.filter(x=>x===v2(c0[i-1][win])).length>1?'A tie: this code prefers straight above, then left.':'Three pixels above.')},{ms:1100});h.append(o);
  })();
  /* backward pass by hand */
  (function(){
    const h=$('#c12back');let S=[],err=0,msg='';const svg=tela(660,280,'Matrices c and whence for the backward pass','42rem'),o=out(),z=btn('Start again');z.onclick=()=>{S=[];err=0;msg='';draw()};h.append(svg,riga(z),o);const m=missione(h,'risali','Recover the whole seam without a mistake.'),giusto=seamOf(g0);
    toccabile(svg,t=>{const [,i,j]=t.split(',').map(Number),r=4-S.length;if(r<0)return;if(i!==r){msg='Now row '+r+'.'}else if(giusto[i]===j){S.push(j);msg=i===0?bene('Done')+': seam = ['+giusto.join(', ')+']'+(err?', with '+err+(err===1?' mistake':' mistakes')+'.':'.'):bene('Yes')+'. '+(r===4?'The smallest cost of the last row is '+v2(c0[4][j])+'. ':'')+'In this cell whence is '+sg(w0[i][j])+', so in row '+(i-1)+' the column is '+(j+w0[i][j])+'.'+(i===4?' Tap it.':'')}else{err++;msg=male('No')+'. '+(r===4?'Look for the smallest number in the last row of c.':'whence['+(i+1)+','+giusto[i+1]+'] is '+sg(w0[i+1][giusto[i+1]])+': add it to column '+giusto[i+1]+'.')}draw(1)});
    function draw(u){const in_=(a,b)=>S[4-a]===b,O={cw:62,ch:42,s:17,rows:[0,1,2,3,4],cols:[0,1,2,3],st:(a,b)=>in_(a,b)?PINK:a===4-S.length?'#8a9aa3':null,sw:(a,b)=>in_(a,b)?3.4:a===4-S.length?2:1,fill:(a,b)=>in_(a,b)?PBG:null};svg.innerHTML=tab(50,50,c0,Object.assign({},O,{title:'c',tm:1,fmt:v2,fc:()=>TEAL,t:'c'}))+tab(380,50,w0,Object.assign({},O,{title:'whence',tm:1,fmt:sg,fc:(a)=>a===0?'#666':PUR,t:'w'}));o.innerHTML=msg||'Where does the best seam end? Tap it in the last row.';if(u)m(S.length===5&&err===0)}
    draw();
  })();
  /* the shifted rows */
  (function(){
    const h=$('#c12aux');let i=4,V=[null,null,null,null],err=0,msg='';const svg=tela(660,330,'Three shifted copies of the previous row of c','42rem'),o=out();h.append(svg,cur('row i',1,4,1,i,v=>{i=v;V=[null,null,null,null];err=0;msg='';draw()}),o);const m=missione(h,'ombre','With i = 4, find the four winners without a mistake.');const aux=()=>{const p=c0[i-1];return [p.slice(),p.slice(1).concat([Infinity]),[Infinity].concat(p.slice(0,3))]},am=(A,j)=>{let b=0;for(let q=1;q<3;q++)if(A[q][j]<A[b][j])b=q;return b};
    toccabile(svg,t=>{const [,a,b]=t.split(',').map(Number),A=aux(),w=am(A,b);if(V[b]!==null)return;if(a===w){V[b]=a;msg=bene('Yes')+': column '+b+', the smallest is '+v2(A[a][b])+', in row '+a+'.'}else{err++;msg=male('No')+': in column '+b+' there is something smaller than '+v2(A[a][b])+(A[a][b]===A[w][b]?', or equal and higher up: argmin returns the first.':'.')}draw(1)});
    function draw(u){const A=aux(),O={cw:92,ch:38,s:17,cols:[0,1,2,3]};let s=tab(190,40,[c0[i-1]],Object.assign({},O,{fmt:v2,fc:()=>TEAL,rows:['c['+(i-1)+', :]']}))+tab(190,118,A,Object.assign({},O,{cols:null,fmt:v2,rows:['0  top','1  right','2  left'],title:'c_aux',tm:1,t:'x',fc:(a,b)=>A[a][b]===Infinity?'#777':TEAL,fill:(a,b)=>V[b]===a?LBG:null,st:(a,b)=>V[b]===a?PUR:null,sw:(a,b)=>V[b]===a?3:1}))+tab(190,248,[V.map(v=>v===null?'?':v)],Object.assign({},O,{cols:null,ch:34,rows:['whence['+i+', :]'],fc:()=>PUR}))+tab(190,286,[V.map((v,j)=>v===null?'?':v2(c0[i][j]))],Object.assign({},O,{cols:null,ch:34,rows:['c['+i+', :]'],fc:()=>TEAL}));svg.innerHTML=s;const n=V.filter(v=>v!==null).length;
      o.innerHTML=(msg||'In each column tap the smallest of the three.')+(n===4?'<br>Add g['+i+', :] = ('+g0[i].map(v2).join(', ')+') and row '+i+' of c is finished: four pixels in one go.':'');if(u)m(i===4&&n===4&&err===0)}
    draw();
  })();
  /* cut and repeat */
  (function(){
    const h=$('#c12cut'),ST=[];let A=IMG.map(r=>r.slice());for(let q=0;q<2;q++){const s=seamOf(xgrad(A));ST.push({A,s});A=A.map((r,i)=>r.filter((_,j)=>j!==s[i]));}ST.push({A,s:null});const svg=tela(660,270,'The test image losing two seams','42rem'),o=out();h.append(svg);
    passi(h,2,k=>{let x=40,s='';ST.slice(0,k+1).forEach((t,q)=>{const m=t.A[0].length,seam=t.s;s+=tab(x,46,t.A,{cw:48,ch:42,s:16,fmt:v=>fe(v,2),cols:t.A[0].map((_,j)=>j),fill:(a,b)=>seam&&seam[a]===b?'#6b2a62':grigio(t.A[a][b],3),fc:(a,b)=>seam&&seam[a]===b?'#fff':t.A[a][b]>1.6?'#000':'#fff',st:(a,b)=>seam&&seam[a]===b?PINK:null,sw:(a,b)=>seam&&seam[a]===b?3:1});x+=m*48+58;if(q<k)s+=freccia(x-48,150,x-12,150,{c:'#999',w:2.4})});svg.innerHTML=s;const t=ST[k];o.innerHTML=k===0?'The first seam: ['+t.s.join(', ')+'].':k===1?'Five rows, three columns. The filter is computed again, and the new best seam is ['+t.s.join(', ')+'].':'Two columns left. '+cod('xgrad')+' needs at least two, so one more cut is possible, and then it stops.'},{ms:1600});h.append(o);
  })();
};
/* challenge: make the balloon vanish */
LAB[12]=function(){
  const h=$('#lab12'),win=sfida(h,'sparito','the balloon gone, the castle and the friends intact'),P=scena(),cv=el('canvas','pix'),o=out(),go=pieno('Carve'),z=btn('Start again');cv.width=SW;cv.height=SH;cv.style.cssText='width:100%;max-width:36rem;touch-action:none;cursor:crosshair';cv.setAttribute('role','img');cv.setAttribute('aria-label','The scene: paint the object to remove');let T,s,k,run=null,giu=false;const c=cv.getContext('2d');
  const zero=()=>{if(run)clearInterval(run);run=null;T=new Uint8Array(SW*SH);s=sarto(P);k=0;draw()},dip=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*SW,y=(e.clientY-r.top)/r.height*SH;for(let a=Math.max(0,Math.floor(y-11));a<Math.min(SH,y+11);a++)for(let b=Math.max(0,Math.floor(x-11));b<Math.min(SW,x+11);b++)if(Math.hypot(b-x,a-y)<11)T[a*SW+b]=1};
  cv.addEventListener('pointerdown',e=>{if(run||k)return;giu=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}dip(e);draw()});cv.addEventListener('pointermove',e=>{if(giu){dip(e);draw()}});['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{giu=false}));
  z.onclick=zero;go.onclick=()=>{if(run||k)return;const pen=new Float32Array(SW*SH);let n=0;T.forEach((v,p)=>{if(v){pen[p]=-1000;n++}});if(!n){o.innerHTML='First paint what must disappear.';return}s=sarto(P,pen);const resta=()=>{for(let p=0;p<T.length;p++)if(T[p]&&s.when[p]>k)return true;return false};run=setInterval(()=>{for(let q=0;q<2&&resta()&&k<220;q++){s.step();k++}if(!resta()||k>=220){clearInterval(run);run=null;draw(1);return}draw()},40)};
  h.append(cv,riga(go,z),o);
  function draw(fine){stampa(c,P,s,k,SW/2,{next:false,tinta:T});const L=[1,2,3,4,5].map(q=>persi(P,s,k,q)),ok=L[1]>.985&&L[4]>.95&&L[0]<.02&&L[2]<.03;if(!k){let a=0,b=0;for(let p=0;p<T.length;p++)if(P.mk[p]===2||P.mk[p]===5){b++;if(T[p])a++}o.innerHTML=a?'Balloon painted: '+num((100*a/b).toFixed(0)+'%')+'. Do not forget the ropes and the basket.':'Paint over the balloon.';return}
    o.innerHTML=k+' columns removed. Balloon left: '+num((100*(1-L[1])).toFixed(0)+'%')+'.'+(fine?'<br>'+(ok?bene('It was never there.'):L[1]<=.985||L[4]<=.95?male('Something is still flying.')+' Start again and paint all of it.':male('Too much damage')+' to the '+(L[0]>=.02?'castle':'friends')+': paint less around the balloon.'):'');if(fine&&ok)win()}
  zero();
};
EX['12a']=()=>({q:'A pixel costs \\(g = 1.5\\). The three minimum costs in the row above are 3.0 on the left, 2.5 straight above, 2.0 on the right. What do you write in <code>c</code> and in <code>whence</code>?',f:[{l:'c',a:3.5,t:.001},{l:'whence',a:1,t:.001}],
  h:'One number is a cost, the other says how the column changes when you go up.',s:'\\(1.5 + \\min(3.0, 2.5, 2.0) = 3.5\\). The winner is on the right, so the column changes by +1.'});
EX['12b']=()=>({q:'A picture has 100 rows and 80 columns, and you remove 20 seams. How many columns are left, and how many cells of <code>c</code> are filled in total, over all the calls of <code>get_seam</code>?',f:[{l:'columns',a:60,t:.1},{l:'cells',a:141000,t:1}],
  h:'The first call works on 80 columns, the second on 79, and so on: how many columns has the last one?',s:'60 columns remain. The calls work on 80, 79, ..., 61 columns: their sum is \\(20 \\cdot (80 + 61)/2 = 1410\\), times 100 rows is 141,000 cells.'});
QZ['12a']=()=>[{q:'In a row of the image the values are 5, 5, 5, 9. What are the values of \\(g\\) in that row?',o:['0, 0, 0, 4','0, 0, 2, 4','0, 0, 4, 4','5, 5, 7, 9'],a:1,e:'First column: |5 − 5| = 0. Second: 0. Third: (0 + 4)/2 = 2. Last: |9 − 5| = 4.',h:'The third pixel has two neighbours, the last only one.'}];
QZ['12b']=()=>[{q:'Someone forgets the check at the left border and writes <code>c_left = c[i-1, j-1]</code> for every <code>j</code>. What happens when <code>j = 0</code>?',o:['Python raises an IndexError, and the program stops there','It returns 0, so the border always looks convenient','It silently reads the last column of the row above','It returns infinity, which is exactly what is needed'],a:2,e:'Index −1 is valid in Python: it means the last element. No error, just wrong seams that jump across the picture. On the other side, <code>j+1 = m</code> does raise an error.',h:'What does <code>a[-1]</code> mean in Python?'}];
QZ['12c']=()=>[{q:'Why is \\(g\\) computed again after every cut?',o:['Because every cut makes the image a little darker, and the differences shrink','Because pixels that were not neighbours now are, so the differences change','Because <code>carve</code> overwrites the old array while it builds the new image','It is only a habit: the old one would give the same seams, one column shorter'],a:1,e:'Along the seam the two sides are sewn together. The differences there are new, and the old \\(g\\) has one column too many anyway.',h:'Look at the row of pixels on the two sides of the seam before and after.'}];
QZ['12']=()=>[
  {q:'What is the base case of the seam carving recursion?',o:['\\(\\Cst_{0j} = 0\\) for every column','\\(\\Cst_{n-1,j} = g_{n-1,j}\\)','\\(\\Cst_{i0} = \\infty\\) for every row','\\(\\Cst_{0j} = g_{0j}\\) for every column'],a:3,e:'A seam that ends in the first row consists of that pixel only, so it costs its \\(g\\).',h:'How long is a seam that starts and ends in the first row?'},
  {q:'How does the time of <code>get_seam</code> grow with a picture of \\(n\\) rows and \\(m\\) columns?',o:['Like \\(n\\, m\\)','Like \\(3^n\\)','Like \\(n^2 m^2\\)','Like \\(n + m\\)'],a:0,e:'Each of the \\(n\\,m\\) cells takes a minimum over three numbers. The seams are about \\(m\\,3^{n-1}\\), but they are never enumerated.',h:'How many cells are filled, and how much work for each?'},
  {q:'In the backward pass, <code>whence[7, 12]</code> is \\(-1\\). Which pixel comes next in the seam?',o:['Row 6, column 11','Row 8, column 11','Row 6, column 13','Row 7, column 11'],a:0,e:'You go up one row, and the column changes by −1.',h:'Two things change: the row always in the same way, the column as written.'},
  {q:'In the vectorized version, why does the loop over the rows remain?',o:['Because numpy cannot add two rows of the same array','Because the seam must be stored in a list, one row at a time','Because each row needs the finished costs of the previous one','Because the image could have a single row, or a single column'],a:2,e:'The columns of one row are independent of each other and can be computed together. The rows are a chain.',h:'Which cells does <code>c[i, j]</code> depend on?'},
  {q:'The version with loops prefers left over right in a tie; the vectorized one prefers right, because it comes first in <code>c_aux</code>. What can happen?',o:['One of the two returns a more expensive seam','Nothing: ties are impossible','The vectorized one raises an error','They may return different seams with the same cost'],a:3,e:'Both are optimal. Ties are frequent in flat areas, where many costs are 0.',h:'Remember the tiny network with two routes in lesson 11.'}
];
})();

/* Lesson 13: rod cutting, top-down */
(function(){
STELLE[13]=['duevie','tretocchi','primo','ramo','sporco','corrotto','sfida|cp|ingordo'];
const P10=[1,5,8,9,10,17,17,20,24,30],solve=p=>{const r=[0],w=[0];for(let j=1;j<=p.length;j++){let b=-1,k=0;for(let i=1;i<=j;i++)if(p[i-1]+r[j-i]>b){b=p[i-1]+r[j-i];k=i}r.push(b);w.push(k)}return {r,w}},R10=solve(P10);
const cutsOf=(w,j)=>{const c=[];while(j>0){c.push(w[j]);j-=w[j]}return c};
const MET=['#9fb4bf','#7f96a2','#b7c9d2','#8aa2ae'];
/* a rod made of pieces; u = pixels per unit of length. hi(k) = colour of piece k */
function asta(x,y,u,h,pz,o){o=o||{};let s='',X=x;pz.forEach((l,k)=>{const w=l*u-4,c=o.hi&&o.hi(k)||MET[l%4];s+=rect((X+2).toFixed(1),y,w.toFixed(1),h,c,'#dfe8ec',' rx="'+Math.min(8,h/3)+'" stroke-width="1.2"')+rect((X+6).toFixed(1),y+h*.16,Math.max(1,w-8).toFixed(1),h*.14,'rgba(255,255,255,.45)',null,' rx="3"');if(o.lab!==false)s+=tx((X+l*u/2).toFixed(1),(y+h*.68).toFixed(1),l,{s:o.s||18,f:'#0b1216',w:700});X+=l*u});return s}
INIT[13]=function(){
  codeHL($('#lezione-13'));
  /* cut the rod */
  (function(){
    const h=$('#c13rod');let n=7,C=new Set([3]);const vie=new Set(),svg=tela(660,250,'A rod to cut and the price list','42rem'),o=out();
    h.append(scelta('Length of the rod',[[4,'4'],[7,'7'],[10,'10']],n,v=>{n=v;C=new Set();draw()}),svg,o);toccabile(svg,k=>{k=+k;C.has(k)?C.delete(k):C.add(k);draw(1)});const m=missione(h,'duevie','For length 7, find the two different sets of pieces that earn the maximum, 18.');
    const pezzi=()=>{const c=[0,...[...C].sort((a,b)=>a-b),n];return c.slice(1).map((v,i)=>v-c[i])};
    function draw(u){const pz=pezzi(),T=pz.reduce((a,l)=>a+P10[l-1],0),W=56,x0=330-n*W/2;let s=tab(60,34,[P10],{cw:56,ch:36,s:16,cols:P10.map((_,i)=>i+1),fc:()=>YEL,fill:(i,j)=>pz.includes(j+1)?YBG:null,rows:['price']});s+=asta(x0,120,W,54,pz,{lab:false});for(let k=1;k<n;k++){const x=x0+k*W;s+='<g class="tocca" data-t="'+k+'">'+rect(x-18,100,36,96,'transparent')+line(x,104,x,190,C.has(k)?RED:'#8a8a8a',C.has(k)?3:1.6,C.has(k)?'':' stroke-dasharray="5 5"')+'</g>'}pz.reduce((a,l)=>{const X=(x0+(a+l/2)*W).toFixed(1);s+='<text x="'+X+'" y="156.7" font-size="18" font-weight="700" text-anchor="middle" style="paint-order:stroke;stroke:'+MET[l%4]+';stroke-width:9px;fill:#0b1216;pointer-events:none">'+l+'</text>'+tx(X,216,P10[l-1],{s:18,f:YEL,w:600});return a+l},0);svg.innerHTML=s;const best=R10.r[n],k=pz.slice().sort((a,b)=>a-b).join();if(n===7&&T===18)vie.add(k);
      o.innerHTML='Revenue: '+pz.map(l=>P10[l-1]).join(' + ')+(pz.length>1?' = '+num(T):'')+'. '+(T===best?bene('The best possible.'):'You can do better.')+(n===7&&vie.size?'<br>Ways to earn 18 found: '+vie.size+' of 2.':'');if(u)m(vie.size===2)}
    draw();
  })();
  /* the eight ways */
  (function(){
    const h=$('#c13ways'),V=[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]],POS=[[340,40],[136,130],[340,130],[544,130],[136,220],[340,220],[544,220],[340,310]],pz=c=>{const q=[0,...c,4];return q.slice(1).map((v,i)=>v-q[i])};let sel=null,n=0,fin=false;const visti=new Set(),svg=tela(660,350,'The eight ways to cut a rod of length 4, linked when they differ by one cut','42rem'),o=out(),z=btn('Start again');z.onclick=()=>{sel=null;n=0;visti.clear();fin=false;draw()};
    h.append(svg,riga(z),o);toccabile(svg,k=>{sel=+k;if(!visti.has(sel)){visti.add(sel);n++}draw(1)});const m=missione(h,'tretocchi','Prices are 1, 5, 8, 9. Find the best way by tapping at most three of the eight.');
    function draw(u){let s='';V.forEach((a,i)=>V.forEach((b,j)=>{if(b.length===a.length+1&&a.every(x=>b.includes(x)))s+=line(POS[i][0],POS[i][1]+22,POS[j][0],POS[j][1]-22,sel===i||sel===j?ORG:'#4b565c',sel===i||sel===j?2.6:1.6)}));V.forEach((c,i)=>{const [x,y]=POS[i],p=pz(c),T=p.reduce((a,l)=>a+P10[l-1],0);s+='<g class="tocca" data-t="'+i+'">'+rect(x-66,y-21,132,42,sel===i?'#1b2b33':'#0b0f12',sel===i?ORG:visti.has(i)?'#6f7a82':'#39434a',' rx="10" stroke-width="'+(sel===i?3:1.4)+'"')+asta(x-56,y-13,28,26,p,{s:15})+'</g>'+(visti.has(i)?lbl(x+88,y+6,T,T===10?GRN:YEL,{s:17,w:600}):'')});['no cut','1 cut','2 cuts','3 cuts'].forEach((t,i)=>{s+=tx(2,45+i*90,t,{s:13.5,f:GRAY,a:'start'})});svg.innerHTML=s;
      if(sel===null){o.innerHTML='Tap one of the eight.';return}const p=pz(V[sel]),T=p.reduce((a,l)=>a+P10[l-1],0);o.innerHTML=p.join(' + ')+' earns '+p.map(l=>P10[l-1]).join(' + ')+(p.length>1?' = '+T:'')+'. '+(T===10?bene('The best of the eight.'):'Not the best.')+' Opened: '+n+' of 8.';if(u)m(T===10&&n<=3)}
    draw();
  })();
  /* the first piece */
  (function(){
    const h=$('#c13first');let j=7,sel=null,primo=null,vis=new Set();const svg=tela(660,450,'Every possible first piece and the best revenue of the rest','42rem'),o=out();h.append(legend([[YEL,'price of the first piece','box'],[TEAL,'best revenue of what is left','box']]),svg,cur('length j of the rod',1,10,1,j,v=>{j=v;sel=null;primo=null;vis=new Set();draw()}),o);toccabile(svg,k=>{sel=+k;if(primo===null)primo=sel;vis.add(sel);draw(1)});const m=missione(h,'primo','Set j = 9. The first row you tap must already be one of the best.');
    function draw(u){const H=36;let s='';['i','first piece','rest','total'].forEach((t,k)=>{s+=tx([40,190,420,612][k],22,t,{s:14,f:GRAY})});const best=R10.r[j];for(let i=1;i<=j;i++){const y=34+(i-1)*(H+4),T=P10[i-1]+R10.r[j-i],on=sel===i,v=vis.has(i);s+='<g class="tocca" data-t="'+i+'">'+rect(14,y,636,H,on?'#16242b':'#0b0f12',on?ORG:v&&T===best?GRN:'#283036',' rx="8" stroke-width="'+(on||v&&T===best?2.4:1)+'"')+tx(40,y+24,i,{s:17,f:'#fff',w:600})+asta(74,y+7,24,22,[i],{lab:false,hi:()=>'#c9b94a'})+tx(74+i*24+16,y+24,P10[i-1],{s:17,f:YEL,w:600,a:'start'})+(j-i>0?asta(360,y+7,17,22,on?cutsOf(R10.w,j-i):[j-i],{lab:false,hi:()=>'#4e9f8c'}):'')+tx(360+(j-i)*17+12,y+24,j-i>0?'r('+(j-i)+') = '+R10.r[j-i]:'r(0) = 0',{s:15.5,f:TEAL,a:'start'})+tx(612,y+24,v?T:'?',{s:18,f:v?(T===best?GRN:'#fff'):'#777',w:700})+'</g>'}svg.innerHTML=s;
      o.innerHTML=sel===null?'Tap a row to add up the two numbers.':'First piece '+sel+': '+P10[sel-1]+' + '+R10.r[j-sel]+' = '+num(P10[sel-1]+R10.r[j-sel])+'. '+(P10[sel-1]+R10.r[j-sel]===best?bene('This is r('+j+').'):'There is a better first piece.')+(sel===j?' The rod stays whole.':'');if(u)m(j===9&&sel===primo&&P10[sel-1]+R10.r[j-sel]===best)}
    draw();
  })();
  /* the pile of calls */
  (function(){
    const h=$('#c13stack'),S=[],st=[],p=P10;const snap=(l,f,c)=>S.push({l,f,c,st:st.map(x=>Object.assign({},x))});
    const go=j=>{const F={j,i:'',b:'−∞',w:''};st.push(F);if(j===0){snap([1,2,3],'Length 0: base case. It returns 0 and disappears.','g');st.pop();return 0}snap([1,4],(S.length?'':'The function is called on a rod of length 3, with prices 1, 5, 8. ')+'A new sheet for length '+j+'.');let b=-1;for(let i=1;i<=j;i++){F.i=i;F.w='waits for r('+(j-i)+')';snap([5,6],'First piece '+i+', worth '+p[i-1]+'. What can be done with '+(j-i)+'? Ask.');const r=go(j-i),T=p[i-1]+r;F.w='got '+r;const v=T>b;if(v){b=T;F.b=b}snap(v?[6,7,8]:[6,7],p[i-1]+' + '+r+' = '+T+(v?', the best so far.':', not better than '+b+'.'),v?'g':'')}F.w='returns '+b;snap([9],'Length '+j+' is solved: it returns '+b+'.','g');st.pop();return b};const R=go(3);snap([],'The pile is empty. The answer is '+R+': leave the rod whole.');
    const svg=tela(330,300,'The pile of open calls','20rem'),cd=codice(null,'def opt_cut_rec1(p):\n    j = len(p)\n    if j == 0:\n        return 0.0\n    best_r = -np.inf\n    for i in range(1, j+1):\n        r_j = p[i-1] + opt_cut_rec1(p[:j-i])\n        if r_j > best_r:\n            best_r = r_j\n    return best_r'),o=out();affianca(h,[svg],[cd.el]).classList.add('largo2');let calls=0;
    passi(h,S.length-1,k=>{const q=S[k];cd.hl(q.l,q.c);let s='';q.st.forEach((F,i)=>{const y=238-i*66,on=i===q.st.length-1;s+=rect(18+i*7,y,284,58,on?'#16303a':'#11171b',on?BLUE:'#4a565d',' rx="9" stroke-width="'+(on?2.6:1.4)+'"')+tx(34+i*7,y+24,'length j = '+F.j,{s:16,f:'#fff',w:600,a:'start'})+tx(34+i*7,y+45,(F.i===''?'':'i = '+F.i+',  ')+'best_r = '+F.b,{s:14.5,f:'#c4ced3',a:'start'})+tx(290+i*7,y+24,F.w,{s:13.5,f:on?TEAL:ORG,a:'end'})});if(!q.st.length)s=tx(165,150,k===0?'no open calls yet':'result: '+R,{s:18,f:k===0?'#777':GRN,w:600});svg.innerHTML=s;o.innerHTML=q.f},{ms:1300});h.append(o);
  })();
  /* the tree of calls */
  (function(){
    const h=$('#c13tree');let n=5,memo=false,sel=null,T,msg='';const svg=tela(660,400,'Tree of the recursive calls','42rem'),o=out();const costruisci=()=>{T=[];let f=0;const cr=(j,d)=>{const q={j,d,ch:[],i:T.length};T.push(q);for(let i=1;i<=j;i++)q.ch.push(cr(j-i,d+1));q.x=q.ch.length?(q.ch[0].x+q.ch[q.ch.length-1].x)/2:f++;return q},r=cr(n,0),v=new Set();const vis=q=>{q.rip=v.has(q.j);q.ch.forEach(vis);v.add(q.j)};vis(r);const giu=(q,g)=>{q.giu=g;q.ch.forEach(c=>giu(c,g||q.rip))};giu(r,false);T.f=f};
    h.append(scelta('',[[0,'no memory'],[1,'with a memo']],0,v=>{memo=!!v;sel=null;msg='';draw()}),svg,cur('length of the rod',2,5,1,n,v=>{n=v;sel=null;msg='';costruisci();draw()}),o);toccabile(svg,k=>{sel=+k;const q=T[sel],sz=Math.pow(2,q.j);msg=q.rip?bene('A repeat')+': length '+q.j+' was already solved. The memo saves '+(sz===1?'this call':'the whole branch, '+sz+' calls')+'.':male('First time')+' for length '+q.j+': this one is needed.';draw(1)});const m=missione(h,'ramo','With length 5 and no memory, tap the largest branch that a memo would cut.');
    function draw(u){const X=q=>28+(T.f>1?q.x/(T.f-1)*604:302),Y=q=>32+q.d*66;let s='';T.forEach(q=>q.ch.forEach(c=>{if(memo&&c.giu)return;s+=line(X(q).toFixed(1),Y(q)+13,X(c).toFixed(1),Y(c)-13,c.rip?'#6a4038':'#74838b',1.6)}));T.forEach(q=>{if(memo&&q.giu)return;s+=nodo(X(q),Y(q),q.j,{r:14,s:14,f:q.rip?(memo?'#14302a':'#2a1512'):'#10181c',c:q.i===sel?'#fff':q.rip?(memo?TEAL:RED):'#cfd8dc',w:q.i===sel?3.6:2,t:memo?undefined:q.i})});svg.innerHTML=s;const N=T.length,V=T.filter(q=>!q.giu),nr=V.filter(q=>!q.rip).length;
      o.innerHTML=(memo?'Solved: '+num(nr)+' lengths. Looked up in the memo: '+num(V.length-nr)+(V.length-nr===1?' time.':' times.'):'Calls: '+num(N)+' = 2<sup>'+n+'</sup>, for only '+(n+1)+' different lengths.')+'<br>'+(msg||(memo?'Green nodes are read from the notebook: nothing opens below them.':'With length 30 they would be more than a billion.'));if(u&&sel!==null){const q=T[sel];m(!memo&&n===5&&q.rip&&q.j===3)}}
    costruisci();draw();
  })();
  /* mutable default argument */
  (function(){
    const h=$('#c13def'),SH={A:[1,5,8,9],B:[2,3,4,5]};let mod=0,def={},log=[],chi='';const box=el('div'),o=out(),bA=pieno('Call it for shop A'),bB=pieno('Call it for shop B'),z=btn('Restart Python');box.style.cssText='width:100%;max-width:38rem';
    const f=(p,memo)=>{const j=p.length;if(j===0)return 0;let b=-1;for(let i=1;i<=j;i++){const k=j-i;let r;if(memo[k]!==undefined)r=memo[k];else{r=f(p.slice(0,k),memo);memo[k]=r}if(p[i-1]+r>b)b=p[i-1]+r}return b};const dz=d=>'{'+Object.keys(d).map(k=>k+': '+d[k]).join(', ')+'}';
    const chiama=k=>()=>{const M=mod?{}:def,prima=dz(M),r=f(SH[k],M),v=solve(SH[k]).r[4];log.push([k,prima,r,v]);if(prima==='{}')chi=k;if(log.length>4)log.shift();draw(1)};bA.onclick=chiama('A');bB.onclick=chiama('B');z.onclick=()=>{def={};log=[];draw()};
    h.append(scelta('The function begins with',[[0,'def f(p, memo={})'],[1,'def f(p, memo=None)']],0,v=>{mod=v;def={};log=[];draw()}),riga(bA,bB,z),box,o);const m=missione(h,'sporco','Make the function return a wrong revenue.');
    function draw(u){box.innerHTML='<table class="tight"><thead><tr><th>call</th><th>prices</th><th>memo at the start</th><th>returns</th></tr></thead><tbody>'+(log.length?log.map(([k,p,r,v])=>'<tr><td>shop '+k+'</td><td>'+SH[k].join(', ')+'</td><td><code>'+p+'</code></td><td>'+(r===v?bene(r):male(r+', should be '+v))+'</td></tr>').join(''):'<tr><td>&nbsp;</td><td>A: 1, 5, 8, 9</td><td>B: 2, 3, 4, 5</td><td></td></tr>')+'</tbody></table>';const L=log[log.length-1];
      o.innerHTML=!L?'Nobody has called the function yet.':L[2]!==L[3]?male('Wrong.')+' It found the answers of the other shop in the notebook and trusted them.':L[1]!=='{}'?(chi===L[0]?'The notebook already holds the answers for this same shop: right, and not by luck.':'The notebook was not empty, and this time the result is right by luck.'):'The notebook was empty: '+bene('the result is right')+'.';if(u)m(L&&L[2]!==L[3])}
    draw();
  })();
  /* the shared list */
  (function(){
    const h=$('#c13list'),run=giusto=>{const S=[],memo={},p=P10.slice(0,4);const danno=()=>Object.keys(memo).some(k=>memo[k][1].reduce((a,b)=>a+b,0)!==+k);const snap=(f,x)=>S.push(Object.assign({f,memo:Object.keys(memo).map(k=>[k,memo[k][0],memo[k][1].slice(),memo[k][1]]),danno:danno()},x));snap('The memo is empty.');
      const go=j=>{if(j===0)return [0,[]];let b=-1,bc=[];for(let i=1;i<=j;i++){const k=j-i;let R;if(memo[k])R=memo[k];else{R=go(k);memo[k]=R;snap('Length '+k+' is solved: revenue '+R[0]+', cuts ['+R[1].join(', ')+']. Stored in the memo.',{key:k,j})}const T=p[i-1]+R[0];if(T>b){b=T;if(giusto){bc=[i].concat(R[1]);snap('For length '+j+', first piece '+i+' wins with '+T+'. A <em>new</em> list: ['+i+'] + ['+R[1].join(', ')+'] = ['+bc.join(', ')+'].',{j,bc:bc.slice()})}else{const prima=R[1].join(', ');R[1].push(i);bc=R[1];snap('For length '+j+', first piece '+i+' wins with '+T+'. '+cod('append('+i+')')+' on the list ['+prima+'], which belongs to the memo.',{j,bc:bc.slice(),k})}}}return [b,bc]};const R=go(4);snap('The function returns '+R[0]+' and ['+R[1].join(', ')+'].'+(giusto?' The pieces add up to 4.':' The pieces add up to '+R[1].reduce((a,b)=>a+b,0)+', and the rod is 4 long.'),{fine:1,bc:R[1].slice()});return S};
    const SS=[run(false),run(true)];let v=0,qui='';const svg=tela(620,300,'Contents of the memo','40rem'),o=out(),b=btn('The memo is damaged here'),sc=scelta('Version',[[0,'append on the list'],[1,'[i] + cuts_j_i']],0,x=>{v=x;qui='';pl.reset(SS[v].length-1)});h.append(sc,svg);
    const primo=SS[0].findIndex(q=>q.danno);let k0=0;const draw=k=>{k0=k;const q=SS[v][k];let s=tx(70,26,'length',{s:14,f:GRAY})+tx(180,26,'revenue',{s:14,f:GRAY})+tx(290,26,'cuts',{s:14,f:GRAY,a:'start'});for(let i=0;i<4;i++){const e=q.memo.find(z=>+z[0]===i),y=38+i*58,mal=e&&e[2].reduce((a,b)=>a+b,0)!==i;s+=rect(20,y,580,48,'#0c1115',mal?RED:e&&q.key===i?TEAL:'#2b343a',' rx="9" stroke-width="'+(mal||e&&q.key===i?2.4:1.2)+'"')+tx(70,y+31,i,{s:19,f:'#fff',w:600});if(e){s+=tx(180,y+31,e[1],{s:19,f:YEL,w:600});if(e[2].length)s+=asta(286,y+11,Math.min(26,(mal?200:280)/e[2].reduce((a,b)=>a+b,0)),26,e[2],{s:15,hi:()=>mal?'#d98579':undefined});else s+=tx(290,y+30,'empty list',{s:14.5,f:'#8a949a',a:'start'});if(mal)s+=tx(592,y+31,'adds up to '+e[2].reduce((a,b)=>a+b,0),{s:14,f:RED,a:'end'})}}svg.innerHTML=s;o.innerHTML=q.f+(qui?'<br>'+qui:'')};
    const pl=passi(h,SS[0].length-1,(k,u)=>{if(u)qui='';draw(k)},{ms:1700});b.onclick=()=>{if(v===1){qui='This version never damages the memo.'}else if(k0===primo){qui=bene('Exactly here')+': the answer for length 0 is no longer empty.'}else qui=k0<primo?male('Not yet')+': every list still adds up to its length.':male('It happened before')+'. Go back.';draw(k0);m(v===0&&k0===primo)};h.append(riga(b),o);const m=missione(h,'corrotto','In the first version, stop at the first step that damages the memo, and press the button.');
  })();
};
/* challenge: prices that ruin the greedy rule */
LAB[13]=function(){
  const h=$('#lab13'),win=sfida(h,'ingordo','make the greedy shopkeeper lose at least 5'),p=[1,5,8,9],svg=tela(620,270,'The greedy cuts and the best cuts of a rod of length 4','40rem'),o=out();h.append(svg);p.forEach((v,i)=>h.append(cur('price of length '+(i+1),0,20,1,v,x=>{p[i]=x;draw(1)})));h.append(o);
  const greedy=()=>{const c=[];let n=4;while(n>0){let b=1;for(let i=2;i<=n;i++)if(p[i-1]/i>=p[b-1]/b-1e-12)b=i;c.push(b);n-=b}return c};
  function draw(u){const g=greedy(),G=g.reduce((a,l)=>a+p[l-1],0),{r,w}=solve(p),B=cutsOf(w,4),d=r[4]-G;let s=tab(180,34,[p,p.map((v,i)=>v/(i+1))],{cw:78,ch:34,s:16,cols:[1,2,3,4],rows:['price','per unit'],fmt:(v,i)=>i?fe(v,2):v,fc:(i)=>i?'#bbb':YEL,fill:(i,j)=>i===1&&j+1===g[0]?OBG:null});[[g,G,'greedy',ORG,130],[B,r[4],'best',GRN,196]].forEach(([c,T,t,k,y])=>{s+=tx(120,y+33,t,{s:16,f:k,a:'end',w:600})+asta(150,y,80,48,c)+tx(500,y+33,T,{s:24,f:k,w:700,a:'start'})});svg.innerHTML=s;
    o.innerHTML='Greedy cuts '+g.join(' + ')+' and earns '+num(G)+'. The best is '+B.join(' + ')+', '+num(r[4])+'.<br>'+(d>=5?bene('Lost: '+d+'.')+' The best ratio leaves behind a piece worth almost nothing.':d>0?'Lost: '+d+'. Make the leftover of his first cut worthless.':'Here greed works. Look for a first piece that looks good and leaves an awkward rest.');if(u&&d>=5)win()}
  draw();
};
EX['13a']=()=>({q:'New prices for lengths 1 to 6: 2, 5, 9, 10, 12, 15. Compute the best revenues of all the lengths from 1 up. What are \\(\\rv_4\\) and \\(\\rv_6\\)?',f:[{l:'\\(\\rv_4\\)',a:11,t:.01},{l:'\\(\\rv_6\\)',a:18,t:.01}],
  h:'Go in order: \\(\\rv_1 = 2\\), then \\(\\rv_2 = \\max(2 + \\rv_1,\\ 5)\\), and so on.',s:'\\(\\rv_1 = 2\\), \\(\\rv_2 = 5\\), \\(\\rv_3 = 9\\), \\(\\rv_4 = \\max(2+9,\\ 5+5,\\ 9+2,\\ 10) = 11\\), \\(\\rv_5 = 14\\), \\(\\rv_6 = \\max(2+14,\\ 5+11,\\ 9+9,\\ 10+5,\\ 12+2,\\ 15) = 18\\).'});
EX['13b']=()=>({q:'A rod has length 12. In how many ways can it be cut? And how many times is the function without memo called in total, counting also the calls for length 0?',f:[{l:'ways',a:2048,t:.5},{l:'calls',a:4096,t:.5}],
  h:'How many places where you can cut, with two choices each? For the calls, look at the pattern for lengths 2, 3, 4 and 5 in the figure of the tree.',s:'11 cut points: \\(2^{11} = 2048\\). The calls are \\(2^{12} = 4096\\): a call of length \\(j\\) opens one call for each shorter length, so each unit of length doubles the total.'});
QZ['13a']=()=>[{q:'What would go wrong if you defined \\(\\rv_0\\) as \\(-\\infty\\) instead of 0?',o:['Nothing: that value is never used, because no rod has length 0','A rod could never be left whole, or finished exactly: every total would be \\(-\\infty\\)','The rod would always be cut into pieces of length 1, the only ones left','Only the rods of odd length would be wrong, because they end with a 1'],a:1,e:'Every way of cutting ends with a remainder of length 0. Its value is added at the end of every chain, so it must be 0.',h:'Which case of the formula is \\(i = j\\)?'}];
QZ['13b']=()=>[{q:'Why can the key of the memo be just the length of the rod?',o:['Because dictionaries accept only integers as keys, and the length is the only integer that is available there','Because the prices of a shorter rod are always the first entries of the same list, so the length identifies the subproblem','Because two rods of the same length have always been cut in the same way by the calls that came before','Because the list of prices is mutable, and Python could use it as a key only after a very slow conversion'],a:1,e:'All the subproblems use the same price list, cut shorter. The only thing that changes from one to the other is \\(j\\).',h:'In which way do two subproblems of the same run differ?'}];
QZ['13c']=()=>[{q:'After <code>a = [2, 2]</code>, <code>b = [1] + a</code> and <code>b.append(5)</code>, what is <code>a</code>?',o:['[1, 2, 2, 5]','[2, 2, 5]','[2, 2]','[1, 2, 2]'],a:2,e:'The sum of two lists is a new list. Changing <code>b</code> does not touch <code>a</code>. With <code>b = a</code> it would.',h:'How many lists exist after the second instruction?'}];
QZ['13']=()=>[
  {q:'With the lecture\'s prices, \\(\\rv_1,\\dots,\\rv_4\\) are 1, 5, 8, 10 and \\(p_5 = 10\\). What is \\(\\rv_5\\)?',o:['10','11','15','13'],a:3,e:'\\(\\max(1+10,\\ 5+8,\\ 8+5,\\ 9+1,\\ 10) = 13\\).',h:'Five first pieces to try, each with the best of what is left.'},
  {q:'The dictionary <code>memo</code> is passed to every recursive call. Is a copy made each time?',o:['No: all the calls share the same object, and that is the point','Only the keys are copied, while the values stay shared','Yes, a new dictionary each time, so that every call has its own notes','Only when it is empty; afterwards it is shared'],a:0,e:'Passing an argument in Python gives a new name to the same object. What one call writes, all the others can read.',h:'If each call had its own notes, who would read them?'},
  {q:'How does the work of the version with memo grow with the length \\(\\Npts\\)?',o:['Like \\(\\Npts^2\\)','Like \\(2^{\\Npts}\\)','Like \\(\\Npts\\)','Like \\(\\log \\Npts\\)'],a:0,e:'Each length from 1 to \\(\\Npts\\) is solved once, and solving length \\(j\\) takes a loop over \\(j\\) first pieces: \\(1 + 2 + \\dots + \\Npts\\).',h:'How many different subproblems, and how long is the loop inside each?'},
  {q:'What happens to <code>opt_cut_rec1</code> if you delete the two lines of the base case?',o:['It returns 0, because an empty rod is worth nothing','It works, but more slowly: the loop handles that case too','It returns the price of the whole rod, without any cut','For length 0 the loop never runs: it returns \\(-\\infty\\), which spoils every total'],a:3,e:'With \\(j = 0\\) the range is empty, so <code>best_r</code> keeps its initial value. Every chain ends there, so everything becomes \\(-\\infty\\).',h:'What is <code>range(1, 1)</code>?'},
  {q:'In the memo you store the pair <code>(revenue, cuts)</code>. Which line is safe?',o:['<code>best_cuts = cuts_j_i; best_cuts.append(i)</code>','<code>cuts_j_i += [i]; best_cuts = cuts_j_i</code>','<code>best_cuts = [i] + cuts_j_i</code>','<code>best_cuts = cuts_j_i.append(i)</code>'],a:2,e:'Only this one builds a new list. The first two modify the list in the memo; the last also does, and stores <code>None</code>, because <code>append</code> returns nothing.',h:'Which one never changes <code>cuts_j_i</code>?'}
];
})();

/* Lesson 14: bottom-up, and dynamic programming problems from past exams */
(function(){
STELLE[14]=['mille','taglio','energia','sorgenti','impossibile','doppioni','sfida|cp|duepassate'];
const P10=[1,5,8,9,10,17,17,20,24,30],solve=p=>{const r=[0],w=[0];for(let j=1;j<=p.length;j++){let b=-1,k=0;for(let i=1;i<=j;i++)if(p[i-1]+r[j-i]>b){b=p[i-1]+r[j-i];k=i}r.push(b);w.push(k)}return {r,w}},R10=solve(P10);
const MET=['#9fb4bf','#7f96a2','#b7c9d2','#8aa2ae'];
function asta(x,y,u,h,pz,o){o=o||{};let s='',X=x;pz.forEach((l,k)=>{const w=l*u-4;s+=rect((X+2).toFixed(1),y,w.toFixed(1),h,o.hi&&o.hi(k)||MET[l%4],'#dfe8ec',' rx="'+Math.min(8,h/3)+'" stroke-width="1.2"')+rect((X+6).toFixed(1),y+h*.16,Math.max(1,w-8).toFixed(1),h*.14,'rgba(255,255,255,.45)',null,' rx="3"')+tx((X+l*u/2).toFixed(1),(y+h*.68).toFixed(1),l,{s:o.s||18,f:'#0b1216',w:700});X+=l*u+(o.gap||0)});return s}
INIT[14]=function(){
  codeHL($('#lezione-14'));
  /* order of the two loops: combinations or sequences */
  (function(){
    const h=$('#c14loops'),C=[1,2,5];let A=4,q=0;const svg=tela(680,236,'All the ways counted by the two versions','43rem'),o=out();h.append(scelta('Outer loop',[[0,'over the coins'],[1,'over the amounts']],0,v=>{q=v;draw(1)}),svg,cur('amount',1,7,1,A,v=>{A=v;draw(1)}),o);const m=missione(h,'doppioni','Find the order of the loops that counts nine ways to pay 5.');
    const conta=()=>{const w=[1].concat(Array(A).fill(0));if(q)for(let a=1;a<=A;a++)C.forEach(c=>{if(c<=a)w[a]+=w[a-c]});else C.forEach(c=>{for(let a=c;a<=A;a++)w[a]+=w[a-c]});return w},modi=()=>{const L=[],go=(r,s)=>{if(!r){L.push(s);return}C.forEach(c=>{if(c<=r&&(q||!s.length||c>=s[s.length-1]))go(r-c,s.concat(c))})};go(A,[]);return L};
    function draw(u){const w=conta(),L=modi(),K={1:ORG,2:YEL,5:TEAL};const ra=c=>c===5?13:c===2?10.5:8.5,lar=v=>v.reduce((a,c)=>a+2*ra(c)+1.6,-1.6),col=Math.max(...L.map(lar))+16;let s='';L.forEach((v,i)=>{const y=13+(i%6)*38,rip=q&&v.some((c,k)=>k&&c<v[k-1]);let X=Math.floor(i/6)*col;v.forEach(c=>{X+=ra(c);s+=punto(X.toFixed(1),y,ra(c),rip?'#241a14':'#101a1e',' stroke="'+K[c]+'" stroke-width="2"'+(rip?' stroke-opacity=".75"':''))+tx(X.toFixed(1),y+4.2,c,{s:11.5,f:'#fff'});X+=ra(c)+1.6})});const R=Math.ceil(L.length/6)*col-16,H=Math.min(5,L.length-1)*38+26,k=Math.min(1.5,664/R,228/H);svg.innerHTML='<g transform="translate('+((680-R*k)/2).toFixed(1)+' '+((236-H*k)/2).toFixed(1)+') scale('+k.toFixed(3)+')">'+s+'</g>';
      o.innerHTML='<code>w = ['+w.join(', ')+']</code>, so '+num(w[A])+(w[A]===1?' way':' ways')+' to pay '+A+'.<br>'+(q?(L.length>1?'The same coins in a different order count as another way.':'Only one way.'):'In each way the coins go from the smallest to the largest: no repetition.');if(u)m(!!q&&A===5)}
    draw();
  })();
  /* the two loops */
  (function(){
    const h=$('#c14fill'),n=5,p=P10.slice(0,n),S=[],r=[0,null,null,null,null,null],w=[0,null,null,null,null,null];const snap=(l,f,x)=>S.push(Object.assign({l,f,r:r.slice(),w:w.slice()},x));snap([0],'The base case is already there: a rod of length 0 earns 0.');
    for(let j=1;j<=n;j++){let b=-Infinity,k=null;for(let i=1;i<=j;i++){const T=p[i-1]+r[j-i],v=T>b;if(v){b=T;k=i}snap(v?[4,5,6,7]:[4,5],'First piece '+i+': '+p[i-1]+' + r['+(j-i)+'] = '+p[i-1]+' + '+r[j-i]+' = '+num(T)+(v?', the best so far.':', not better than '+b+'.'),{j,i,b,k,v})}r[j]=b;w[j]=k;snap([8,9],'Length '+j+' is finished: r['+j+'] = '+b+', first piece '+k+'.',{j,b,k,fin:1})}
    const svg=tela(420,290,'The arrays p, r and whence','25rem'),cd=codice(null,'r[0] = 0\nfor j in range(1, n+1):\n    best_r = -np.inf\n    for i in range(1, j+1):\n        r_j = p[i-1] + r[j-i]\n        if r_j > best_r:\n            best_r = r_j\n            best_cut = i\n    r[j] = best_r\n    whence[j] = best_cut'),sp=spia(null),o=out();affianca(h,[svg],[cd.el,sp.el]);const X=k=>74+k*56;
    passi(h,S.length-1,k=>{const q=S[k];cd.hl(q.l,q.v||q.fin?'g':'');const O={cw:56,ch:42,s:18};let s=tab(X(1),42,[p],Object.assign({},O,{rows:['p'],cols:[1,2,3,4,5],fc:()=>YEL,fill:(a,b)=>q.i===b+1&&!q.fin?YBG:null,st:(a,b)=>q.i===b+1&&!q.fin?YEL:null,sw:(a,b)=>q.i===b+1&&!q.fin?3:1}))+tab(X(0),158,[q.r.map(v=>v===null?'':v)],Object.assign({},O,{rows:['r'],cols:[0,1,2,3,4,5],fc:()=>TEAL,fill:(a,b)=>q.j===b?'#16303a':null,st:(a,b)=>q.j===b?BLUE:!q.fin&&q.i&&b===q.j-q.i?TEAL:null,sw:(a,b)=>q.j===b||!q.fin&&q.i&&b===q.j-q.i?3:1}))+tab(X(0),226,[q.w.map(v=>v===null?'':v)],Object.assign({},O,{rows:['whence'],fc:()=>PUR,fill:(a,b)=>q.j===b?'#16303a':null}));if(q.i&&!q.fin)s+=freccia(X(q.j-q.i)+28,158,X(q.j)+28,158,{c:TEAL,w:2.6,k:.3,r1:16,r2:16});svg.innerHTML=s;
      sp.set([['j',q.j||'',BLUE],['i',q.i||''],['best_r',q.b===undefined?'':q.b,TEAL],['best_cut',q.k||'',PUR]]);o.innerHTML=q.f},{ms:1100});h.append(o);
  })();
  /* the triangle of the inner turns */
  (function(){
    const h=$('#c14work');let n=8;const svg=tela(560,310,'A triangle with one square for each turn of the inner loop','32rem'),o=out();h.append(svg,cur('length n',1,60,1,n,v=>{n=v;draw(1)}),o);const m=missione(h,'mille','Find the longest rod for which the two loops need fewer than 1,000 turns.');
    function draw(u){const c=Math.min(30,265/n);let s='';const x0=280-n*c/2;for(let j=1;j<=n;j++)for(let i=1;i<=j;i++)s+=rect((x0+(j-1)*c).toFixed(1),(280-i*c).toFixed(1),(c-(c>6?2:.6)).toFixed(1),(c-(c>6?2:.6)).toFixed(1),BLUE,null,' fill-opacity="'+(j===n?1:.62)+'"');s+=tx(280,302,'j from 1 to '+n,{s:14,f:GRAY})+tx(x0-12,280-n*c/2,'i',{s:15,f:GRAY,a:'end'});svg.innerHTML=s;const T=n*(n+1)/2,R=Math.pow(2,n);o.innerHTML='Two loops: '+n+' · '+(n+1)+' / 2 = '+num(fk(T))+(T===1?' turn':' turns')+'.<br>Recursion without memo: 2<sup>'+n+'</sup> = '+num(R<1e12?fk(R):(R/Math.pow(10,Math.floor(Math.log10(R)))).toFixed(1)+' · 10<sup>'+Math.floor(Math.log10(R))+'</sup>')+' calls.';if(u)m(n===44)}
    draw();
  })();
  /* backward pass on the rod */
  (function(){
    const h=$('#c14back');let n=4,rod=4,C=[],err=0,msg='';const svg=tela(660,260,'The arrays r and whence and the rod being cut','42rem'),o=out(),zero=()=>{rod=n;C=[];err=0;msg=''};h.append(svg,cur('length of the rod',1,10,1,n,v=>{n=v;zero();draw()}),o);const m=missione(h,'taglio','Recover the cuts for a rod of length 9, and then for one of length 7, without mistakes.');const fatto=new Set();
    toccabile(svg,k=>{k=+k;if(rod===0)return;if(k===rod){const c=R10.w[k];C.push(c);rod-=c;msg='whence['+k+'] = '+c+': '+(rod?'a piece of length '+c+' comes off, '+rod+' remains.':'the last piece is '+c+'. '+bene('cuts = ['+C.join(', ')+']')+', worth '+C.map(l=>P10[l-1]).join(' + ')+(C.length>1?' = '+R10.r[n]:'')+'.');if(rod===0&&!err)fatto.add(n)}else{err++;msg=male('No')+': the rod in your hands is '+rod+' long, so read cell '+rod+'.'}draw(1)});
    function draw(u){const O={cw:52,ch:40,s:17};let s=tab(76,34,[R10.r],Object.assign({},O,{cols:R10.r.map((_,i)=>i),rows:['r'],fc:()=>TEAL,fill:(a,b)=>b===n?TBG:null}))+tab(76,82,[R10.w],Object.assign({},O,{rows:['whence'],t:'w',fc:()=>PUR,fmt:(v,a,b)=>b===0?'':v}));s=s.replace(/data-t="w,0,(\d+)"/g,'data-t="$1"');const W=52,x0=330-(n*W+C.length*10)/2;s+=asta(x0,164,W,50,C.concat(rod?[rod]:[]),{gap:10,hi:k=>k<C.length?'#b48fd6':undefined})+tx(330,244,rod?'the rod: '+rod+' still to cut':'nothing left',{s:14.5,f:GRAY});svg.innerHTML=s;o.innerHTML=msg||'The rod is '+rod+' long. Which cell of whence tells you what to cut?';if(u)m(fatto.has(9)&&fatto.has(7))}
    draw();
  })();
  /* energy jumps */
  (function(){
    const h=$('#c14jump'),R=[3,.4,.3,1.8,.5],K=[1.5,2.4,2],n=5;let path=[0],E=[3],msg='',tab_=false;const dp=[3],pr=[-1];for(let j=1;j<n;j++){let b=-1,q=-1;for(let l=1;l<=3&&j-l>=0;l++)if(dp[j-l]>=K[l-1]){const v=dp[j-l]-K[l-1]+R[j];if(v>b){b=v;q=j-l}}dp.push(b);pr.push(q)}
    const svg=tela(660,330,'Five platforms with their rewards and the traveller','42rem'),o=out(),z=btn('Start again'),t=btn('Show the table',true);z.onclick=()=>{path=[0];E=[3];msg='';draw()};t.onclick=()=>{tab_=!tab_;press(t,tab_);t.textContent=tab_?'Hide the table':'Show the table';draw()};h.append(svg,riga(z,t),o);const m=missione(h,'energia','Reach platform 4 with the maximum energy, 1.8.');const X=i=>70+i*130,Y=i=>[190,215,205,180,200][i];
    toccabile(svg,k=>{k=+k;const i=path[path.length-1],l=k-i,e=E[E.length-1];if(l<=0){if(k===0){path=[0];E=[3];msg=''}else msg=male('You can only jump forward.')}else if(l>3)msg=male('Too far')+': the longest jump is 3.';else if(e<K[l-1]-1e-9)msg=male('Not enough energy')+': a jump of length '+l+' costs '+K[l-1].toFixed(1)+' and you have '+f1(e)+'.';else{const v=e-K[l-1]+R[k];path.push(k);E.push(v);msg='Jump of length '+l+': '+f1(e)+' − '+K[l-1].toFixed(1)+' + '+R[k].toFixed(1)+' = '+num(f1(v))+'.'}draw(1)});
    function draw(u){const at=path[path.length-1],e=E[E.length-1];let s='';for(let i=0;i<n;i++){const on=path.includes(i);s+='<g class="tocca" data-t="'+i+'">'+rect(X(i)-46,Y(i),92,118,'transparent')+rect(X(i)-42,Y(i),84,14,on?'#2f6f61':'#37474f',on?TEAL:'#7c8c94',' rx="4" stroke-width="2"')+rect(X(i)-32,Y(i)+14,64,300-Y(i)-14,'#141b20')+tx(X(i),Y(i)+40,'+'+R[i].toFixed(1),{s:17,f:YEL,w:600})+'</g>'+tx(X(i),318,i,{s:15,f:'#cfd8dc'})}
      for(let k=1;k<path.length;k++){const a=path[k-1],b=path[k];s+=freccia(X(a),Y(a)-34,X(b),Y(b)-34,{c:TEAL,w:3,k:.28,r1:14,r2:20,t:'−'+K[b-a-1].toFixed(1),tc:ORG,ts:15.5,td:10})}s+=punto(X(at),Y(at)-32,9,'#fff')+'<path d="M'+(X(at)-11)+' '+(Y(at)-2)+'a11 20 0 0 1 22 0z" fill="#fff"/>';s+=tx(20,28,'energy',{s:14.5,f:GRAY,a:'start'})+rect(86,15,240,18,'#161616','#666',' rx="6"')+rect(86,15,clamp(e/3,0,1)*240,18,GRN,null,' rx="6" fill-opacity=".8"')+tx(340,30,f1(e),{s:17,f:'#fff',w:600,a:'start'})+tx(650,28,'costs: 1.5, 2.4, 2.0',{s:14.5,f:ORG,a:'end'});if(tab_)for(let i=0;i<n;i++)s+=lbl(X(i),Y(i)+62,'E = '+dp[i].toFixed(1),TEAL,{s:15,w:600})+tx(X(i),Y(i)+80,i?'from '+pr[i]:'start',{s:13,f:PUR});svg.innerHTML=s;
      const fin=at===n-1,vic=[1,2,3].filter(l=>at+l<n&&e>=K[l-1]-1e-9);o.innerHTML=(msg||'You stand on platform 0 with energy 3.0.')+'<br>'+(fin?(Math.abs(e-1.8)<1e-9?bene('Arrived with the maximum energy.'):'Arrived.'):vic.length?'From here you can afford jumps of length '+vic.join(' or ')+'.':male('Stuck')+': no jump is affordable.');if(u)m(fin&&Math.abs(e-1.8)<1e-9)}
    draw();
  })();
  /* coins */
  (function(){
    const h=$('#c14coin'),C=[1,2,5];let A=8,sel=null,sc=[],msg='';const svg=tela(660,260,'Table with the number of ways to pay each amount','42rem'),o=out(),T=()=>{const w=[Array(A+1).fill(0)];w[0][0]=1;C.forEach((c,i)=>{w.push([]);for(let a=0;a<=A;a++)w[i+1][a]=w[i][a]+(a>=c?w[i+1][a-c]:0)});return w};
    h.append(svg,cur('amount to pay',5,12,1,A,v=>{A=v;sel=null;sc=[];msg='';draw()}),o);const m=missione(h,'sorgenti','For an amount of 10, tap the two cells that are added to give the last one.');
    toccabile(svg,t=>{const [,i,a]=t.split(',').map(Number);sel=[i,a];sc.push(i+','+a);if(sc.length>2)sc.shift();draw(1)});
    function draw(u){const w=T(),cw=Math.min(52,520/(A+1)),x=118;const src=sel&&sel[0]>0?[[sel[0]-1,sel[1]]].concat(sel[1]>=C[sel[0]-1]?[[sel[0],sel[1]-C[sel[0]-1]]]:[]):[],is=(L,i,a)=>L.some(q=>q[0]===i&&q[1]===a);let s=tab(x,46,w,{cw,ch:46,s:17,cols:Array.from({length:A+1},(_,a)=>a),rows:['no coins','1','1, 2','1, 2, 5'],t:'w',fc:(i,a)=>w[i][a]?'#fff':'#666',fill:(i,a)=>sel&&sel[0]===i&&sel[1]===a?'#16303a':is(src,i,a)?(i===sel[0]?BBG:OBG):null,st:(i,a)=>sel&&sel[0]===i&&sel[1]===a?GRN:is(src,i,a)?(i===sel[0]?BLUE:ORG):i===3&&a===A?PINK:null,sw:(i,a)=>sel&&sel[0]===i&&sel[1]===a||is(src,i,a)||i===3&&a===A?3:1});const c=(i,a)=>[x+a*cw+cw/2,46+i*46+23];if(sel)src.forEach(([i,a])=>{const [x1,y1]=c(i,a),[x2,y2]=c(...sel);s+=freccia(x1,y1,x2,y2,{c:i===sel[0]?BLUE:ORG,w:3,r1:15,r2:18,k:i===sel[0]&&sel[1]-a>1?-.16:0})});svg.innerHTML=s;
      const N=['no coins','coin 1','coins 1 and 2','coins 1, 2 and 5'];o.innerHTML=!sel?'Ways to pay '+A+': '+num(w[3][A])+', in the outlined cell. Tap any cell.':sel[1]===0?'One way to pay 0: give nothing.':sel[0]===0?'With no coins you cannot pay '+sel[1]+'.':'Ways to pay '+sel[1]+' with '+N[sel[0]]+': '+kol(ORG,w[sel[0]-1][sel[1]]+' without the '+C[sel[0]-1])+(sel[1]>=C[sel[0]-1]?' + '+kol(BLUE,w[sel[0]][sel[1]-C[sel[0]-1]]+' with at least one '+C[sel[0]-1]):', and the '+C[sel[0]-1]+' is too big to be used')+' = '+num(w[sel[0]][sel[1]])+'.';if(u)m(A===10&&sc.length===2&&sc.includes('2,10')&&sc.includes('3,5'))}
    draw();
  })();
  /* subset sum */
  (function(){
    const h=$('#c14sum'),V=[3,7,2,10],S=22;let sel=null;const M=[],W=[];M.push(Array.from({length:S+1},(_,s)=>s===0));W.push(Array(S+1).fill(-1));V.forEach((v,j)=>{M.push([]);W.push([]);for(let s=0;s<=S;s++){const si=M[j][s];M[j+1][s]=si||s>=v&&M[j][s-v];W[j+1][s]=si?W[j][s]:M[j+1][s]?j:-1}});
    const svg=tela(680,250,'Table of the sums that can be made with the first numbers','43rem'),o=out();h.append(legend([[GRN,'possible','box'],['#444','impossible','box'],[PINK,'the way back','box']]),svg,o);const m=missione(h,'impossibile','Find the largest sum below 20 that cannot be made.');toccabile(svg,t=>{sel=+t.split(',')[2];draw(1)});
    function draw(u){let P=[],G=[];if(sel!==null&&M[4][sel]){let s=sel,j=4;while(s>0){const q=W[j][s];P.push([j,s]);for(let k=j-1;k>q;k--)P.push([k,s]);G.push(V[q]);s-=V[q];j=q}for(let k=j;k>=0;k--)P.push([k,s])}const on=(i,s)=>P.some(q=>q[0]===i&&q[1]===s);svg.innerHTML=tab(66,40,M,{cw:26.4,ch:38,s:13,fmt:v=>'',cols:Array.from({length:S+1},(_,s)=>s),rows:['none','3','3, 7','…, 2','…, 10'],t:'m',fill:(i,s)=>M[i][s]?(on(i,s)?'#c763b8':'rgba(131,193,103,.75)'):'#191919',st:(i,s)=>s===sel?'#fff':'#333',sw:(i,s)=>s===sel?2.4:1});
      o.innerHTML=sel===null?'Tap a sum. The bottom row uses all four numbers.':sel===0?'0 can always be made: take nothing.':M[4][sel]?bene('Yes')+': '+sel+' = '+G.join(' + ')+'.'+(G.length>1?' Going back, each number that was needed moves you to a smaller sum in a higher row.':''):male('No')+': no group of 3, 7, 2, 10 adds up to '+sel+'.';if(u)m(sel===18)}
    draw();
  })();
};
/* challenge: both passes with new prices */
LAB[14]=function(){
  const h=$('#lab14'),win=sfida(h,'duepassate','fill six lengths and recover the cuts without a mistake'),n=6;let p,r,w,j,rod,C,err,msg;const svg=tela(660,400,'Prices, arrays and possible first pieces','42rem'),o=out(),z=btn('New prices');
  const nuovo=()=>{do{p=[1+Math.floor(Math.random()*3)];for(let i=1;i<n;i++)p.push(p[i-1]+1+Math.floor(Math.random()*6))}while((()=>{const s=solve(p);let q=s.w[6];return q===6||q===1&&s.w[5]===5})());r=[0];w=[0];j=1;rod=n;C=[];err=0;msg='Length 1: only one possibility. Tap it.'};z.onclick=()=>{nuovo();draw()};h.append(svg,riga(z),o);
  toccabile(svg,t=>{const [q,a]=t.split(',');const k=+a;if(q==='i'&&j<=n){let b=-1;for(let i=1;i<=j;i++)b=Math.max(b,p[i-1]+r[j-i]);const T=p[k-1]+r[j-k];if(T===b){r[j]=b;w[j]=k;msg=bene('Yes')+': r['+j+'] = '+p[k-1]+' + '+r[j-k]+' = '+b+'.';j++;if(j<=n)msg+=' Now length '+j+'.';else msg+=' Forward pass finished. Now the rod is '+n+' long: tap the cell of whence to read.'}else{err++;msg=male('No')+': '+p[k-1]+' + '+r[j-k]+' = '+T+', and there is something better.'}}
    else if(q==='w'&&j>n&&rod>0){if(k===rod){const c=w[k];C.push(c);rod-=c;msg=rod?'Cut '+c+', '+rod+' left.':bene('cuts = ['+C.join(', ')+']')+', revenue '+r[n]+'.'+(err?' With '+err+(err===1?' mistake':' mistakes')+': try new prices for the star.':'')}else{err++;msg=male('No')+': the rod is '+rod+' long.'}}draw(1)});
  function draw(u){const O={cw:64,ch:40,s:17},x=130;let s=tab(x+64,34,[p],Object.assign({},O,{cols:[1,2,3,4,5,6],rows:['p'],fc:()=>YEL}))+tab(x,104,[Array.from({length:n+1},(_,i)=>i<r.length?r[i]:'')],Object.assign({},O,{cols:[0,1,2,3,4,5,6],rows:['r'],fc:()=>TEAL,st:(a,b)=>b===j?BLUE:null,sw:(a,b)=>b===j?3:1}))+tab(x,150,[Array.from({length:n+1},(_,i)=>i&&i<w.length?w[i]:'')],Object.assign({},O,{rows:['whence'],fc:()=>PUR,t:j>n?'q':undefined,st:(a,b)=>b===j?BLUE:null,sw:(a,b)=>b===j?3:1}));s=s.replace(/data-t="q,0,(\d+)"/g,'data-t="w,$1"');
    if(j<=n){s+=tx(330,222,'length '+j+': which first piece?',{s:15,f:'#cfd8dc'});const c=100,x0=330-j*c/2;for(let i=1;i<=j;i++){const X=x0+(i-1)*c+4;s+='<g class="tocca" data-t="i,'+i+'">'+rect(X,238,c-8,96,'#10181c','#5a6a72',' rx="10"')+tx(X+c/2-4,264,'piece '+i,{s:15,f:'#fff',w:600})+tx(X+c/2-4,290,'p = '+p[i-1],{s:15,f:YEL})+tx(X+c/2-4,316,'+ r['+(j-i)+']',{s:15,f:TEAL})+'</g>'}}
    else s+=asta(330-(n*62+C.length*10)/2,250,62,54,C.concat(rod?[rod]:[]),{gap:10,hi:k=>k<C.length?'#b48fd6':undefined});svg.innerHTML=s;o.innerHTML=msg+(err&&rod?'<br>Mistakes: '+err+'.':'');if(u&&j>n&&rod===0&&!err)win()}
  nuovo();draw();
};
EX['14a']=()=>({q:'Energy jumps with <code>rewards = [4, 0, 2, 0, 3]</code> and <code>costs = [2, 2.5]</code>, for jumps of length 1 and 2. What is the maximum energy on platform 2, and on platform 4?',f:[{l:'\\(E_2\\)',a:3.5,t:.001},{l:'\\(E_4\\)',a:4,t:.001}],
  h:'Fill the array in order: \\(E_0 = 4\\), then \\(E_1\\). Before each jump check that you can afford it.',s:'\\(E_1 = 4 - 2 + 0 = 2\\). \\(E_2 = \\max(2 - 2 + 2,\\ 4 - 2.5 + 2) = 3.5\\). \\(E_3 = 3.5 - 2 + 0 = 1.5\\) (from 1 the jump of 2 is not affordable). \\(E_4\\): from 3 there is not enough energy; from 2, \\(3.5 - 2.5 + 3 = 4\\).'});
EX['14b']=()=>({q:'In how many ways can you pay 4 with coins of 1 and 2? And with coins of 1, 2 and 3?',f:[{l:'coins 1, 2',a:3,t:.01},{l:'coins 1, 2, 3',a:4,t:.01}],
  h:'The second answer is the first plus the ways that use at least one 3.',s:'With 1 and 2: 1+1+1+1, 2+1+1, 2+2, so 3. Adding the 3: the ways to pay \\(4 - 3 = 1\\) are one, so \\(3 + 1 = 4\\).'});
QZ['14a']=()=>[{q:'Why does the array <code>r</code> have <code>n+1</code> cells and not <code>n</code>?',o:['Because numpy needs one extra cell to mark the end of the array','Because the lengths go from 0 to n, and the case 0 is used by every whole rod','To keep the final result separate from the partial ones, in the last cell','Because the prices start from 1 and the array of prices from 0'],a:1,e:'The subproblems are the lengths \\(0, 1, \\dots, \\Npts\\). When the first piece is the whole rod, the code reads <code>r[0]</code>.',h:'Which cell does the code read when <code>i = j</code>?'}];
QZ['14b']=()=>[{q:'In the table of the coins, the cell for amount 6 in the row "1, 2, 5" is the sum of two cells. Which ones?',o:['Row "1, 2" at amount 6, and row "1, 2, 5" at amount 1','Row "1, 2" at amount 6, and row "1, 2" at amount 1','Row "1, 2, 5" at amounts 5 and 1','Row "1" at amount 6, and row "1, 2" at amount 5'],a:0,e:'Without the 5: the row above, same amount. With at least one 5: pay it, and 1 is left, still with the 5 available.',h:'After paying a 5, may you use another one?'}];
QZ['14c']=()=>[{q:'In the subset sum, suppose you look for <code>ss - v[j-1]</code> in the <em>same</em> row instead of the row above. Which problem would you be solving?',o:['The same one, only slower, because the row is read twice','The sums of consecutive numbers, in the order of the list','The sums where each number may be used as many times as you want','The smallest group of numbers with exactly that sum'],a:2,e:'The same row still allows the number just used, exactly as with the coins.',h:'What does a row stand for: which numbers are allowed in it?'}];
QZ['14']=()=>[
  {q:'With the lecture\'s prices the arrays are <code>r = [0, 1, 5, 8, 10, 13, 17, ...]</code> and <code>whence = [0, 1, 2, 3, 2, 2, 6, ...]</code>. What are the cuts for a rod of length 5?',o:['[2, 3]','[2, 2]','[5]','[2, 2, 1]'],a:0,e:'<code>whence[5] = 2</code>, 3 remain; <code>whence[3] = 3</code>, nothing remains. Revenue 5 + 8 = 13.',h:'Read cell 5, subtract, read again.'},
  {q:'Why must <code>whence</code> be created with <code>dtype=int</code>?',o:['Because integers take less memory than floats, and the table is as large as the one of the revenues','Because the prices are integers, and the table must have the same type as the prices','Because its values are used as indices and lengths, and an array of floats cannot be used to index','It makes no difference: Python converts a float such as 3.0 into an index by itself'],a:2,e:'<code>rod -= whence[rod]</code> and then <code>whence[rod]</code> again: with floats numpy would refuse the index.',h:'Where does the value read from <code>whence</code> end up in the next turn?'},
  {q:'In the energy problem, what is the sentinel value −1 for?',o:['It marks the platforms that have already been visited, so that they are not used again','It avoids an IndexError at the first platform, which has no previous ones','It is the cost of a jump of length 0, which is never allowed','It marks a platform that cannot be reached, since energy is never negative'],a:3,e:'Real energies are zero or more, so −1 cannot be confused with a result. And since costs are positive, <code>dp[i] >= cost</code> is false for an unreachable platform: nobody can jump from it.',h:'Could −1 ever be a real value of the array?'},
  {q:'You swap the two loops of the bottom-up rod cutting: outside <code>i</code> from 1 to n, inside <code>j</code> from i to n, with <code>r[j] = max(r[j], p[i-1] + r[j-i])</code> and <code>r</code> starting from zeros. Is the final <code>r</code> right?',o:['No: when it is needed, r[j-i] has not been computed yet, so some totals are wrong','Yes: when piece i is considered, r[j-i] already accounts for all the pieces up to i','Only if the prices are sorted, because the pieces are now tried one at a time','No: each piece can now be used at most once, so the revenue can be too low'],a:1,e:'It is the order of the coin table: one more piece allowed at each turn, and the same row is reused, so a piece can be repeated. After the last turn every length has seen every piece.',h:'Compare with the coins: what does one row of that table correspond to?'},
  {q:'What makes divide and conquer different from dynamic programming?',o:['It does not use recursion, so there are no repeated calls to avoid','It works only on lists, because it has to cut the data in two','It finds approximate solutions, and it is faster for this reason','Its subproblems are separate, so storing their answers would not save anything'],a:3,e:'Sorting the two halves of a list never asks the same question twice. Dynamic programming pays off when the subproblems overlap.',h:'When is a memo useful?'}
];
})();

/* Lesson 15: Floyd-Warshall, costs */
(function(){
STELLE[15]=['detour','lungogiro','mezzo','circolo','duecelle','ordini','sfida|cp|algoritmo'];
const I=Infinity,{W0,W1,P0,P1,fv,fw,strada,grafo}=FWL,F0=fw(W0),F1=fw(W1);
INIT[15]=function(){
  codeHL($('#lezione-15'));
  /* find the detours */
  (function(){
    const h=$('#c15graph');let L=[],msg='',B=W0.map(r=>r.slice());const svg=tela(660,340,'Four towns, one-way roads and the table of the best costs found','42rem'),o=out(),z=btn('Start from another town'),z2=btn('Clear everything');z.onclick=()=>{L=[];msg='';draw()};z2.onclick=()=>{L=[];msg='';B=W0.map(r=>r.slice());draw()};h.append(svg,riga(z,z2),o);const m=missione(h,'detour','Find the three trips for which a detour is cheaper than the direct road.');
    toccabile(svg,k=>{k=+k;if(!L.length){L=[k];msg=''}else{const i=L[L.length-1];if(k===i)return;if(W0[i][k]===I){msg=male('No road')+' from '+i+' to '+k+'.'}else{L.push(k);let c=0;for(let q=1;q<L.length;q++)c+=W0[L[q-1]][L[q]];const a=L[0],old=B[a][k];msg='Route '+L.join(' → ')+': cost '+num(fe(c,1))+'. ';if(a===k)msg+='You are back where you started: a loop never pays here.';else if(c<old-1e-9){B[a][k]=c;msg+=bene('Cheaper')+' than '+fv(old)+'!'}else msg+=L.length===2?'This is the direct road.':'Not better than '+fv(old)+'.'}}draw(1)});
    function draw(u){const on=(i,j)=>L.some((v,q)=>q&&L[q-1]===i&&v===j),D=(i,j)=>B[i][j]<W0[i][j]-1e-9,n=[0,1,2,3].reduce((a,i)=>a+[0,1,2,3].filter(j=>Math.abs(F0.r[i][j]-B[i][j])<1e-9&&D(i,j)).length,0);svg.innerHTML=grafo(W0,P0,{t:1,hi:(i,j)=>on(i,j)?{c:ORG}:null,nd:i=>L.includes(i)?{c:ORG,f:'#4d2a10',w:3.4}:null})+tab(404,84,B,{cw:58,ch:48,s:17,fmt:fv,rows:[0,1,2,3],cols:[0,1,2,3],title:'best cost found',fc:(i,j)=>D(i,j)?GRN:i===j?'#777':YEL,fill:(i,j)=>D(i,j)?GBG:null,st:(i,j)=>D(i,j)?GRN:null,sw:(i,j)=>D(i,j)?2.6:1});o.innerHTML=(msg||'Tap the town you leave from.')+'<br>Detours found: '+n+' of 3.';if(u)m(n===3)}
    draw();
  })();
  /* a cycle that pays */
  (function(){
    const h=$('#c15neg');let x=2;const svg=tela(660,280,'A trip with a loop and its cost after each lap','42rem'),o=out(),P=[[60,200],[165,60],[270,200]];h.append(svg,cur('cost of the road from C back to A',-5,5,1,x,v=>{x=v;draw(1)}),o);const m=missione(h,'lungogiro','Make every extra lap save exactly 2.');
    function draw(u){const cy=4-3+x,T=n=>1+n*cy;let s=freccia(...P[0],...P[1],{c:TEAL,w:3,r1:20,r2:23,t:'4',ts:16})+freccia(...P[1],...P[2],{c:TEAL,w:3,r1:20,r2:23,t:'−3',ts:16})+freccia(...P[2],...P[0],{c:ORG,w:3,r1:20,r2:23,t:neg(x),ts:16,td:14});['A','B','C'].forEach((t,i)=>{s+=nodo(...P[i],t,{r:20,s:17})});const TT=[0,1,2,3,4,5,6].map(T),px=Math.min(110/Math.max(8,...TT),72/Math.max(5.24,...TT.map(v=>-v))),Y=v=>140-v*px;s+=line(330,140,650,140,'#888',1.4);for(let n=0;n<7;n++){const v=T(n),X=340+n*44;s+=rect(X,Math.min(140,Y(v)).toFixed(1),32,Math.abs(Y(v)-140).toFixed(1),v<=1&&n&&cy<0?RED:YEL,null,' rx="3" fill-opacity=".85"')+lbl(X+16,(v>=0?Y(v)-8:Y(v)+18).toFixed(1),neg(v),'#fff',{s:14,w:600})+tx(X+16,268,n,{s:13.5,f:'#ccc'})}s+=tx(490,250,'laps before stopping in C',{s:13.5,f:GRAY});svg.innerHTML=s;
      o.innerHTML='From A to C: 4 − 3 = 1. One lap costs 4 − 3 '+(x<0?'− '+(-x):'+ '+x)+' = '+num(neg(cy))+'.<br>'+(cy>0?'A lap only adds to the bill: the best trip has none.':cy===0?'A lap is free: useless, but harmless.':male('A negative cycle')+': whatever total you name, one more lap does better.');if(u)m(cy===-2)}
    draw();
  })();
  /* pass through k */
  (function(){
    const h=$('#c15piece'),TR=[[0,5],[1,5],[2,1]];let q=0,k=null;const svg=tela(660,385,'Six towns; the best route and the two halves through a chosen town','42rem'),o=out();h.append(scelta('Trip',TR.map(([a,b],i)=>[i,'from '+a+' to '+b]),0,v=>{q=v;k=null;draw()}),svg,o);toccabile(svg,v=>{k=+v;draw(1)});const m=missione(h,'mezzo','For the trip from 1 to 5, tap a stop that makes it more expensive.');
    function draw(u){const [a,b]=TR[q],R=k===null?strada(F1.p,a,b):null,A=k===null?[]:strada(F1.p,a,k),B=k===null?[]:strada(F1.p,k,b),on=(L,i,j)=>L&&L.some((v,z)=>z&&L[z-1]===i&&v===j);svg.innerHTML=grafo(W1,P1,{t:1,lab:false,hi:(i,j)=>on(R,i,j)?{c:PINK}:on(A,i,j)&&on(B,i,j)?{c:'#fff',w:5}:on(A,i,j)?{c:TEAL}:on(B,i,j)?{c:ORG}:null,nd:i=>i===k?{c:'#fff',f:'#3b3b3b',w:4}:i===a||i===b?{c:PINK,f:'#4a1d43',w:3.4}:null})+(()=>{const x=390;let s=tx(x,70,'best route: '+strada(F1.p,a,b).join(' → '),{s:16.5,f:PINK,a:'start',w:600})+tx(x,98,'c['+a+','+b+'] = '+fv(F1.r[a][b]),{s:16.5,f:PINK,a:'start'});if(k!==null)s+=tx(x,158,A.length?A.join(' → '):'no way to '+k,{s:16.5,f:TEAL,a:'start',w:600})+tx(x,184,'c['+a+','+k+'] = '+fv(F1.r[a][k]),{s:16.5,f:TEAL,a:'start'})+tx(x,232,B.length?B.join(' → '):'no way out of '+k,{s:16.5,f:ORG,a:'start',w:600})+tx(x,258,'c['+k+','+b+'] = '+fv(F1.r[k][b]),{s:16.5,f:ORG,a:'start'})+tx(x,312,'sum: '+fv(F1.r[a][k]+F1.r[k][b]),{s:20,f:'#fff',a:'start',w:700});return s})();
      if(k===null){o.innerHTML='The best route is in pink. Tap a town to force a stop there.';return}const S=F1.r[a][k]+F1.r[k][b],C=F1.r[a][b],on2=strada(F1.p,a,b).includes(k);o.innerHTML=S===I?male('Impossible')+' to pass through '+k+' on this trip.':Math.abs(S-C)<1e-9?bene('Same cost')+(on2?': '+k+' is on the best route, and the two pieces are the best ones.':': '+k+' is not on the pink route, but reaching it from 4 and coming back costs 5 − 5 = 0, a loop for free.'):'Through '+k+' it costs '+fv(S)+', '+fe(S-C,1)+' more. '+k+' is not on a best route.';if(u)m(q===1&&k!==1&&k!==5&&S<I&&S>C)}
    draw();
  })();
  /* the recursion is not closed */
  (function(){
    const h=$('#c15loop');let L=[];const svg=tela(420,350,'Six by six table of unknown costs and their dependencies','27rem'),o=out(),z=btn('Start again');z.onclick=()=>{L=[];draw()};h.append(svg,riga(z),o);const m=missione(h,'circolo','Build a chain of questions that comes back to a cell you already asked for.');let circ=null;
    toccabile(svg,t=>{const [,i,j]=t.split(',').map(Number);if(i===j)return;if(L.length&&!circ){const [a,b]=L[L.length-1];if(!(i===a||j===b)||i===a&&j===b)return}if(circ){L=[];circ=null}const q=L.findIndex(c=>c[0]===i&&c[1]===j);if(q>=0){circ=L.slice(q);L.push([i,j])}else L.push([i,j]);draw(1)});
    function draw(u){const c=(i,j)=>[60+j*56+28,40+i*46+23],e=L[L.length-1],d=(i,j)=>e&&!circ&&i!==j&&(i===e[0]||j===e[1])&&!(i===e[0]&&j===e[1]),q=(i,j)=>L.some(v=>v[0]===i&&v[1]===j);if(!L.length)circ=null;let s=tab(60,40,W1,{cw:56,ch:46,s:14.5,fmt:(v,i,j)=>i===j?'0':'c'+i+j,rows:[0,1,2,3,4,5],cols:[0,1,2,3,4,5],t:'c',fc:(i,j)=>i===j?'#555':q(i,j)?'#fff':d(i,j)?ORG:'#8a949a',fill:(i,j)=>q(i,j)?(circ?RBG:OBG):null,st:(i,j)=>q(i,j)?(circ?RED:ORG):d(i,j)?'#9a5a26':null,sw:(i,j)=>q(i,j)?3:d(i,j)?2:1});for(let k=1;k<L.length;k++){const [a,b]=c(...L[k-1]),[x,y]=c(...L[k]);const D=Math.hypot(x-a,y-b);s+=freccia(a,b,x,y,{c:circ?RED:'#fff',w:3,k:.2,r1:Math.min(19,D*.25),r2:Math.min(21,D*.34)})}svg.innerHTML=s;const N=v=>'c'+v[0]+v[1];
      o.innerHTML=!L.length?'Which cost would you compute first? Tap it.':circ?male('A circle')+': '+L.map(N).join(' needs ')+'. Nobody can go first.':'To know '+N(e)+' you need its whole row and its whole column. Tap one of the lit cells.';if(u)m(!!circ)}
    draw();
  })();
  /* open one town at a time */
  (function(){
    const h=$('#c15allow');let k=0,sel=null;const trov=new Set(),svg=tela(660,370,'The small graph with the towns already open and the table of costs','42rem'),o=out(),nx=pieno('Open town 0'),z=btn('Back to the direct roads');nx.onclick=()=>{if(k<4)k++;sel=null;draw()};z.onclick=()=>{k=0;sel=null;draw()};h.append(legend([[GRN,'just improved','box'],[ORG,'row and column of the next town','box']]),svg,riga(nx,z),o);const m=missione(h,'duecelle','When town 2 is about to open, tap the two trips that will improve.');
    toccabile(svg,t=>{const [,i,j]=t.split(',').map(Number);sel=[i,j];if(k===2&&F0.ch[2].some(c=>c[0]===i&&c[1]===j))trov.add(i+''+j);draw(1)});
    function draw(u){const R=F0.H[k],C=k?F0.ch[k-1]:[],imp=(i,j)=>C.some(c=>c[0]===i&&c[1]===j),[a,b]=sel||[],cr=(i,j)=>k<4&&(i===k||j===k);svg.innerHTML=grafo(W0,P0,{hi:(i,j)=>sel&&k<4&&a!==k&&b!==k&&(i===a&&j===k||i===k&&j===b)&&W0[i][j]<I?{c:ORG}:sel&&i===a&&j===b?{c:BLUE}:null,nd:i=>i<k?{f:TEAL,tc:'#000',c:TEAL}:i===k?{c:ORG,w:3.6}:null})+tab(404,92,R,{cw:58,ch:50,s:17,fmt:fv,t:'r',rows:[0,1,2,3],cols:[0,1,2,3],title:k===0?'r0 = w':'r'+k,rc:i=>i===k?ORG:null,cc:i=>i===k?ORG:null,fc:(i,j)=>imp(i,j)?GRN:i===j?'#777':YEL,fill:(i,j)=>imp(i,j)?GBG:cr(i,j)?'rgba(255,134,47,.13)':null,st:(i,j)=>sel&&i===a&&j===b?'#fff':imp(i,j)?GRN:null,sw:(i,j)=>sel&&i===a&&j===b?3:imp(i,j)?2.4:1})+tx(170,350,k===0?'no town is open':k===4?'all the towns are open':'open: '+Array.from({length:k},(_,i)=>i).join(', '),{s:14.5,f:TEAL});nx.disabled=k===4;nx.textContent=k<4?'Open town '+k:'All open';
      let t;if(sel&&k<4){const v=R[a][k]+R[k][b];t='From '+a+' to '+b+': now '+fv(R[a][b])+'; through '+k+' it would cost '+fv(R[a][k])+' + '+(R[k][b]<0?'('+fv(R[k][b])+')':fv(R[k][b]))+' = '+num(fv(v))+'. '+(v<R[a][b]-1e-9?bene('Better.'):'No gain.')}else t=k===0?'Only direct roads. Town 0 is about to open: tap a cell to see whether it helps.':k===4?'Finished: these are the best costs. Three of them differ from the direct roads.':C.length?'Opening town '+(k-1)+' improved '+C.length+(C.length===1?' trip.':' trips.'):'Opening town '+(k-1)+' changed nothing.';o.innerHTML=t;if(u)m(trov.size===2)}
    draw();
  })();
  /* six towns */
  (function(){
    const h=$('#c15big'),svg=tela(680,385,'The algorithm on six towns, one step for each value of k','43rem'),o=out();h.append(svg);passi(h,6,k=>{const R=F1.H[k],C=k?F1.ch[k-1]:[],imp=(i,j)=>C.some(c=>c[0]===i&&c[1]===j),q=k-1,L=(()=>{const p=W1.map((x,i)=>x.map(v=>v<I?i:-1)),r=W1.map(x=>x.slice());for(let a=0;a<k;a++)for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(r[i][a]+r[a][j]<r[i][j]-1e-9){r[i][j]=r[i][a]+r[a][j];p[i][j]=p[a][j]}return r[0][5]<I?strada(p,0,5):[]})(),on=(i,j)=>L.some((v,z)=>z&&L[z-1]===i&&v===j);
      svg.innerHTML=grafo(W1,P1,{lab:false,hi:(i,j)=>on(i,j)?{c:PINK}:null,nd:i=>i<k?{f:TEAL,tc:'#000',c:TEAL}:null})+tab(394,66,R,{cw:46,ch:44,s:14.5,fmt:fv,rows:[0,1,2,3,4,5],cols:[0,1,2,3,4,5],title:'r'+k,rc:i=>i===q?ORG:null,cc:i=>i===q?ORG:null,fc:(i,j)=>imp(i,j)?GRN:i===j?'#666':R[i][j]===I?'#777':YEL,fill:(i,j)=>imp(i,j)?GBG:k&&(i===q||j===q)?'rgba(255,134,47,.12)':null,st:(i,j)=>i===0&&j===5?PINK:imp(i,j)?GRN:null,sw:(i,j)=>i===0&&j===5?3:imp(i,j)?2.2:1});
      o.innerHTML=k===0?'The direct roads. No road from 0 to 5.':'k = '+q+': '+(C.length?C.length+' trips improved. ':'nothing improved. ')+'From 0 to 5: '+num(fv(R[0][5]))+(L.length?', by '+L.join(' → '):'')+'.'},{ms:1900});h.append(o);
  })();
  /* order of the loops */
  (function(){
    const h=$('#c15order'),ORD=['i, j, k','i, k, j','j, i, k','j, k, i','k, i, j','k, j, i'];let sel=null,sc=[];const svg=tela(420,340,'Table of costs obtained with the chosen order of the loops','27rem'),o=out(),run=s=>{const r=W1.map(x=>x.slice()),v=s.split(', '),t={};for(t[v[0]]=0;t[v[0]]<6;t[v[0]]++)for(t[v[1]]=0;t[v[1]]<6;t[v[1]]++)for(t[v[2]]=0;t[v[2]]<6;t[v[2]]++)r[t.i][t.j]=Math.min(r[t.i][t.j],r[t.i][t.k]+r[t.k][t.j]);return r};
    const bs=ORD.map(s=>{const b=btn(s,true);b.onclick=()=>{sel=s;if(!sc.includes(s))sc.push(s);draw(1)};return b}),z=btn('Forget what I tried');z.onclick=()=>{sel=null;sc=[];draw()};h.append(group('Loops, from the outermost to the innermost',bs),svg,riga(z),o);const m=missione(h,'ordini','Two of the six orders are right: open those two before any other.');
    function draw(u){bs.forEach((b,i)=>press(b,ORD[i]===sel));if(!sel){svg.innerHTML=tx(210,170,'choose an order',{s:16,f:'#666'});o.innerHTML='Think first: which loop must have finished updating everybody before the next step?';return}const r=run(sel),bad=(i,j)=>Math.abs(r[i][j]-F1.r[i][j])>1e-9&&r[i][j]!==F1.r[i][j];let n=0;r.forEach((x,i)=>x.forEach((_,j)=>{if(bad(i,j))n++}));let s=tab(60,40,r,{cw:56,ch:46,s:15.5,fmt:(v,i,j)=>bad(i,j)?'':fv(v),rows:[0,1,2,3,4,5],cols:[0,1,2,3,4,5],fc:(i,j)=>i===j?'#666':r[i][j]===I?'#777':YEL,fill:(i,j)=>bad(i,j)?RBG:null,st:(i,j)=>bad(i,j)?RED:null,sw:(i,j)=>bad(i,j)?2.6:1});r.forEach((x,i)=>x.forEach((v,j)=>{if(bad(i,j))s+=tx(88+j*56,58+i*46,fv(v),{s:15.5,f:'#fff',w:600})+tx(88+j*56,77+i*46,'not '+fv(F1.r[i][j]),{s:12,f:'#ffb3aa'})}));svg.innerHTML=s;o.innerHTML='Order '+cod(sel)+': '+(n?male(n+' wrong costs')+'. With a single pass, some detours are looked at too early.':bene('all the costs are right')+'.')+(sc.length?' Opened: '+sc.length+'.':'');if(u)m(sc.length===2&&sc.every(s=>s[0]==='k'))}
    draw();
  })();
};
/* challenge: be the algorithm on a random map */
LAB[15]=function(){
  const h=$('#lab15'),win=sfida(h,'algoritmo','open four towns without missing a trip'),n=4,P=[[60,190],[290,190],[175,310],[175,60]];let W,F,k,S,err,msg,fine;const svg=tela(660,370,'A random map with four towns and its table of costs','42rem'),o=out(),nx=pieno(''),z=btn('New map');
  const nuovo=()=>{for(;;){W=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Math.random()<.28?I:1+Math.floor(Math.random()*12)));F=fw(W);const c=F.ch.map(x=>x.length);if(c.reduce((a,b)=>a+b)>=5&&c.filter(x=>x>0).length>=3&&Math.max(...c)<=4)break}k=0;S=new Set();err=0;fine=false;msg='Town 0 is about to open. Tap the trips that get cheaper; if there are none, just open it.'};z.onclick=()=>{nuovo();draw()};
  nx.onclick=()=>{if(fine)return;const G=new Set(F.ch[k].map(c=>c.join())),man=[...G].filter(x=>!S.has(x)),tr=[...S].filter(x=>!G.has(x));if(man.length||tr.length){err+=man.length+tr.length;msg=male('Not quite')+': '+(man.length?'missed '+man.map(x=>x.replace(',',' → ')).join(', '):'')+(man.length&&tr.length?'; ':'')+(tr.length?'no gain for '+tr.map(x=>x.replace(',',' → ')).join(', '):'')+'. '}else msg=bene('Right')+(G.size?': '+G.size+(G.size===1?' trip':' trips')+' improved. ':': nothing to improve. ');k++;S=new Set();if(k===n){fine=true;msg+=err?'Finished with '+err+(err===1?' mistake':' mistakes')+'. Try a new map.':bene('The whole table is right.');if(!err)win()}else msg+='Now town '+k+'.';draw()};
  h.append(svg,riga(nx,z),o);toccabile(svg,t=>{if(fine)return;const [,i,j]=t.split(',').map(Number);if(i===j)return;const q=i+','+j;S.has(q)?S.delete(q):S.add(q);draw()});
  function draw(){const R=F.H[k];svg.innerHTML=grafo(W,P,{nd:i=>i<k?{f:TEAL,tc:'#000',c:TEAL}:i===k&&!fine?{c:ORG,w:3.6}:null})+tab(404,92,R,{cw:58,ch:50,s:18,fmt:fv,t:'r',rows:[0,1,2,3],cols:[0,1,2,3],title:'r'+k,rc:i=>i===k?ORG:null,cc:i=>i===k?ORG:null,fc:(i,j)=>i===j?'#777':YEL,fill:(i,j)=>S.has(i+','+j)?GBG:!fine&&(i===k||j===k)?'rgba(255,134,47,.13)':null,st:(i,j)=>S.has(i+','+j)?GRN:null,sw:(i,j)=>S.has(i+','+j)?3:1});nx.disabled=fine;nx.textContent=fine?'All open':'Open town '+k;o.innerHTML=msg+(err&&!fine?' Mistakes: '+err+'.':'')}
  nuovo();draw();
};
EX['15a']=()=>({q:'Three nodes, with \\(w = \\begin{pmatrix} 0 & 5 & 2 \\\\ 1 & 0 & 9 \\\\ \\infty & 1 & 0 \\end{pmatrix}\\). Run the algorithm. What are the best costs from 1 to 2 and from 2 to 0?',f:[{l:'\\(\\Cst_{12}\\)',a:3,t:.01},{l:'\\(\\Cst_{20}\\)',a:2,t:.01}],
  h:'Open node 0, then node 1, then node 2. After each opening rewrite the table.',s:'Opening 0: from 1 to 2, \\(1 + 2 = 3 \\lt 9\\). Opening 1: from 2 to 0, \\(1 + 1 = 2 \\lt \\infty\\). Opening 2: from 0 to 1, \\(2 + 1 = 3 \\lt 5\\). So \\(\\Cst_{12} = 3\\) and \\(\\Cst_{20} = 2\\).'});
EX['15b']=()=>({q:'On a graph with 200 nodes the function with three loops takes 4 seconds. About how long does it take with 600 nodes? And how many times is the inner line executed for 200 nodes?',f:[{l:'seconds',a:108,t:1},{l:'times',a:8000000,t:1}],
  h:'By what factor does \\(\\Npts\\) grow? And the work?',s:'Three times the nodes, \\(3^3 = 27\\) times the work: \\(4 \\cdot 27 = 108\\) seconds. The line runs \\(200^3 = 8{,}000{,}000\\) times.'});
QZ['15a']=()=>[{q:'A graph has some negative costs, but no negative cycle. A best route from \\(i\\) to \\(j\\) passes twice through the same node. What can you conclude?',o:['The loop between the two visits costs 0, so there is an equally good route without it','The graph must contain a negative cycle, or the best route would be shorter than that','The algorithm made a mistake: a best route never passes twice through a node','The route has more than \\(n\\) nodes, so it cannot be a best one'],a:0,e:'The loop costs at least 0, and if it cost more than 0 the route would not be the best. Cutting it out gives a route with the same cost.',h:'What could the loop between the two visits cost?'}];
QZ['15b']=()=>[{q:'In \\(\\rv^{3}_{ij}\\), which routes from \\(i\\) to \\(j\\) are being compared?',o:['Those with at most 3 roads, whatever the nodes they touch','Those that pass through node 3 at least once','Those whose intermediate stops are among nodes 0, 1 and 2','The three cheapest ones found up to that moment'],a:2,e:'After opening the first three nodes, 0, 1 and 2 can be used as stops, all, some or none of them.',h:'Which nodes have been opened when \\(k\\) has taken the values 0, 1, 2?'}];
QZ['15c']=()=>[{q:'Why is it correct to overwrite <code>r</code> instead of keeping \\(\\rv^{k}\\) and \\(\\rv^{k+1}\\) separate?',o:['Because numpy makes a copy by itself, before each assignment','Because the costs are all positive, so they can only go down','It is not: the result is approximate, but the error is tiny','Because during step \\(k\\) row \\(k\\) and column \\(k\\), the only ones being read, do not change'],a:3,e:'\\(\\rv_{ik} \\leftarrow \\min(\\rv_{ik},\\ \\rv_{ik} + \\rv_{kk})\\) with \\(\\rv_{kk} = 0\\): nothing happens to them.',h:'Write the update of \\(\\rv_{ik}\\) itself when node \\(k\\) is opened.'}];
QZ['15']=()=>[
  {q:'At some point \\(\\rv_{ik} = 7\\), \\(\\rv_{kj} = -3\\) and \\(\\rv_{ij} = 5\\). What is \\(\\rv_{ij}\\) after node \\(k\\) has been opened?',o:['5','4','10','−3'],a:1,e:'\\(\\min(5,\\ 7 - 3) = 4\\).',h:'Compare the old value with the sum of the two halves.'},
  {q:'What is wrong with computing \\(\\Cst_{ij} = \\min_k(\\Cst_{ik} + \\Cst_{kj})\\) directly by recursion?',o:['The formula is false: a best route is not always made of two best routes','It would need negative costs: with positive ones the minimum is always the direct road','It considers only routes with two roads, so longer trips would never be found','To compute one cost you need others that in turn need the first: there is no base from which to start'],a:3,e:'The recursion is not closed. Restricting the allowed stops gives each table a previous one to rest on.',h:'Which costs does \\(\\Cst_{05}\\) need? And what do they need?'},
  {q:'You double the number of nodes. What happens to the running time of the three loops?',o:['It doubles','It becomes 4 times longer','It becomes 8 times longer','It does not change if the roads are the same'],a:2,e:'The work is \\(\\Npts^3\\), and \\(2^3 = 8\\). The number of roads does not matter: missing ones are just infinities.',h:'How many loops of length \\(\\Npts\\) are nested?'},
  {q:'Why does the code begin with <code>r = w.copy()</code> and not <code>r = w</code>?',o:['To convert the numbers to float, since infinity is not an integer','Because otherwise the function would modify the matrix of the caller','Because <code>w</code> is read-only inside a function, like every argument','It is only faster: the loops then work on contiguous memory'],a:1,e:'<code>r = w</code> gives a second name to the same array: at the end the caller would find the best costs in the place of the direct roads.',h:'How many arrays exist after <code>r = w</code>?'},
  {q:'Which of the three loops can you <em>not</em> move inside another one?',o:['The one over <code>k</code>','The one over <code>i</code>','The one over <code>j</code>','None can be moved'],a:0,e:'Each value of \\(k\\) needs the table left by the previous one. Within one value of \\(k\\) the pairs \\((i,j)\\) can be visited in any order.',h:'Which index says how many nodes are open?'}
];
})();

/* Lesson 16: predecessors, path reconstruction, vectorization */
(function(){
STELLE[16]=['ricostruisci','inganno','duecosti','filtro','soglia','gratis','sfida|cp|navigatore'];
const I=Infinity,{W0,W1,P0,P1,fv,fw,strada,grafo}=FWL,F0=fw(W0),F1=fw(W1);
/* the same algorithm with the wrong last line, pred[i,j] = k */
const PK=(()=>{const n=6,r=W1.map(x=>x.slice()),p=W1.map((x,i)=>x.map(v=>v<I?i:-1));for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(r[i][k]+r[k][j]<r[i][j]-1e-9){r[i][j]=r[i][k]+r[k][j];p[i][j]=k}return p})();
const conto=(W,L)=>{let c=0;for(let q=1;q<L.length;q++)c+=W[L[q-1]][L[q]];return c},ns=n=>Array.from({length:n},(_,i)=>i);
INIT[16]=function(){
  codeHL($('#lezione-16'));
  /* arbitrage: a negative cycle of logarithms */
  (function(){
    const h=$('#c16arb'),N=['EUR','USD','GBP','CHF'],P=[[120,64],[540,64],[540,290],[120,290]];let u=1.08;const svg=tela(660,354,'Four currencies and their exchange rates','42rem'),o=out();h.append(svg,cur('from EUR to USD',1.04,1.14,.005,u,v=>{u=v;draw(1)},f3),o);const m=missione(h,'gratis','Move the rate until a profitable loop appears.');const R=()=>[[1,u,.85,.95],[.87,1,.785,.88],[1.17,1.265,1,1.12],[1.045,1.13,.885,1]];
    function draw(us){const r=R();let best=null;const go=(c,g)=>{const i=c[c.length-1];if(c.length>1){const G=g*r[i][c[0]];if(!best||G>best.G+1e-12)best={c:c.slice(),G}}for(let j=c[0]+1;j<4;j++)if(!c.includes(j))go(c.concat(j),g*r[i][j])};for(let i=0;i<4;i++)go([i],1);const W=r.map(q=>q.map(v=>-Math.log(v))),neg_=FWL.fw(W).r.some((q,i)=>q[i]<-1e-9),B=best.c,win=best.G>1+1e-9,on=(i,j)=>{const k=B.indexOf(i);return k>=0&&B[(k+1)%B.length]===j};let a='',b='';for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){const e=on(i,j),s=freccia(...P[i],...P[j],{c:e?(win?GRN:'#b8a13a'):'#46535a',w:e?4.4:1.7,k:.085,r1:31,r2:33,t:r[i][j].toFixed(i===0&&j===1?3:3),tp:.3,td:10,tc:e?'#fff':'#a9a45a',ts:13.5});e?b+=s:a+=s}svg.innerHTML=a+b+P.map((p,i)=>nodo(p[0],p[1],N[i],{r:29,s:15,c:B.includes(i)?(win?GRN:'#b8a13a'):'#cfd8dc',w:2.6})).join('');const S_=B.reduce((x,i,k)=>x+W[i][B[(k+1)%B.length]],0);
      o.innerHTML='Best loop: '+B.concat(B[0]).map(i=>N[i]).join(' → ')+'. 100 '+N[B[0]]+' become '+num((100*best.G).toFixed(2))+'.<br>Sum of the weights '+num(S_.toFixed(4).replace('-','−'))+': '+(neg_?bene('negative cycle')+', the diagonal goes below zero.':'no negative cycle, no free money.');if(us)m(win)}
    draw();
  })();
  /* follow the predecessors */
  (function(){
    const h=$('#c16pred'),TR=[[0,5],[3,2],[5,0]];let q=0,L,err,msg,fin;const svg=tela(680,370,'The graph with six towns and the table of the predecessors','43rem'),o=out(),zero=()=>{L=[TR[q][1]];err=0;fin=false;msg='You arrive in '+L[0]+', coming from '+TR[q][0]+'. Which cell tells you the town just before?'};h.append(scelta('Trip',TR.map(([a,b],i)=>[i,'from '+a+' to '+b]),0,v=>{q=v;zero();draw()}),svg,o);const m=missione(h,'ricostruisci','Rebuild the trip from 0 to 5 without reading a wrong cell.');
    toccabile(svg,t=>{if(fin)return;const [,i,j]=t.split(',').map(Number),[a]=TR[q];if(i===a&&j===L[0]){const z=F1.p[i][j];if(z<0){fin=true;msg='pred['+i+','+j+'] = −1: '+male('there is no way')+' from '+i+' to '+j+'. The function returns an empty list.'}else{L.unshift(z);if(z===a){fin=true;msg=bene('Back at the start')+': '+L.join(' → ')+', cost '+fv(F1.r[a][TR[q][1]])+'.'}else msg='pred['+i+','+j+'] = '+z+': before '+j+' comes '+z+'. And before '+z+'?'}}else{err++;msg=male('Not that one')+': the start is '+a+', so stay in row '+a+'; you are looking for what comes before '+L[0]+'.'}draw(1)});
    function draw(u){const [a,b]=TR[q],on=(i,j)=>L.some((v,z)=>z&&L[z-1]===i&&v===j),let_=(i,j)=>i===a&&L.slice(1).includes(j)||fin&&i===a&&j===b;svg.innerHTML=grafo(W1,P1,{lab:false,hi:(i,j)=>on(i,j)?{c:PINK}:null,nd:i=>i===a||i===b?{c:PINK,f:'#4a1d43',w:3.4}:L.includes(i)?{c:PINK}:null})+tab(394,66,F1.p,{cw:46,ch:44,s:16,fmt:v=>v<0?'−1':v,rows:ns(6),cols:ns(6),title:'pred',tm:1,t:'p',rc:i=>i===a?PINK:null,fc:(i,j)=>F1.p[i][j]<0?'#777':let_(i,j)?'#fff':PUR,fill:(i,j)=>let_(i,j)?PBG:i===a?'rgba(220,117,205,.07)':null,st:(i,j)=>let_(i,j)?PINK:null,sw:(i,j)=>let_(i,j)?3:1});o.innerHTML=msg;if(u)m(q===0&&fin&&err===0)}
    zero();draw();
  })();
  /* pred[k,j] or k */
  (function(){
    const h=$('#c16rule');let v=1,a=null,b=null;const svg=tela(660,380,'A trip rebuilt with the chosen rule','42rem'),o=out();h.append(scelta('The last line of the update',[[0,'pred[i,j] = pred[k,j]'],[1,'pred[i,j] = k']],1,x=>{v=x;draw(1)}),svg,o);toccabile(svg,k=>{k=+k;if(a===null||b!==null){a=k;b=null}else if(k!==a)b=k;draw(1)});const m=missione(h,'inganno','With the wrong line, find a trip that costs more than the table of costs promised.');
    function draw(u){const p=v?PK:F1.p,L=a!==null&&b!==null?strada(p,a,b):[],on=(i,j)=>L.some((z,q)=>q&&L[q-1]===i&&z===j),C=conto(W1,L),R=a!==null&&b!==null?F1.r[a][b]:0;let s=grafo(W1,P1,{t:1,lab:false,hi:(i,j)=>on(i,j)?{c:C>R+1e-9?RED:PINK}:null,nd:i=>i===a||i===b?{c:ORG,f:'#4d2a10',w:3.6}:null});for(let q=1;q<L.length;q++)if(W1[L[q-1]][L[q]]===I)s+=freccia(...P1[L[q-1]],...P1[L[q]],{c:RED,w:4,dash:'7 6',r1:18,r2:20,t:'no road',tc:'#fff',ts:13});const x=392;if(L.length)s+=tx(x,110,'route: '+L.join(' → '),{s:17,f:'#fff',a:'start',w:600})+tx(x,150,'bill: '+L.slice(1).map((z,q)=>fv(W1[L[q]][z])).join(' + ').replace(/\+ −/g,'− ')+(L.length>2?' = '+fv(C):''),{s:16,f:YEL,a:'start'})+tx(x,190,'promised: r['+a+','+b+'] = '+fv(R),{s:16,f:TEAL,a:'start'});svg.innerHTML=s;
      o.innerHTML=a===null?'Tap the start, then the destination.':b===null?'From '+a+' to...':!L.length?'No way from '+a+' to '+b+'.':C>R+1e-9?male('The route does not match the cost')+'. '+(C===I?'It even uses a road that does not exist: a stretch was skipped.':'A stretch was skipped: k is on the way, but it is not the last stop.'):bene('Route and cost agree.')+(v?(L.length===2?' The direct road is the best one, so this line never ran for this trip. Try another.':' For this trip k happened to be the last stop. Try another.'):'');if(u)m(v===1&&L.length>0&&C>R+1e-9)}
    draw();
  })();
  /* column plus row */
  (function(){
    const h=$('#c16vec');let k=1,rs=1;const svg=tela(680,330,'Column k plus row k compared with r','43rem'),o=out();h.append(scelta('The column is',[[1,'r[:,k].reshape(n,1)'],[0,'r[:,k]']],1,v=>{rs=v;draw(1)}),svg,cur('k',0,3,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'duecosti','With the reshape, find the k for which exactly two costs improve.');
    function draw(u){const R=F0.H[k],col_=R.map(r=>r[k]),row=R[k],N=rs?R.map((_,i)=>row.map(v=>col_[i]+v)):R.map(()=>row.map((v,j)=>col_[j]+v)),imp=(i,j)=>N[i][j]<R[i][j]-1e-9;let n=0;N.forEach((r,i)=>r.forEach((_,j)=>{if(imp(i,j))n++}));const O={cw:48,ch:42,s:15,fmt:fv};let s=tab(28,96,R,Object.assign({},O,{title:'r',tm:1,rows:ns(4),cols:ns(4),fc:(i,j)=>i===k&&j===k?'#fff':j===k?GRN:i===k?ORG:'#aaa',fill:(i,j)=>j===k?GBG:i===k?OBG:null}));
      if(rs)s+=tab(262,96,col_.map(v=>[v]),Object.assign({},O,{fc:()=>GRN,fill:()=>GBG,title:'(4,1)',tm:1}))+tx(330,186,'+',{s:26,f:'#ddd'})+tab(350,162,[row],Object.assign({},O,{cw:26,s:11.5,fc:()=>ORG,fill:()=>OBG}))+mono(402,150,'(4,)',{s:14,f:'#ddd',a:'middle'});else s+=tab(262,120,[col_],Object.assign({},O,{cw:44,fc:()=>GRN,fill:()=>GBG}))+mono(350,112,'(4,)',{s:14,f:'#ddd',a:'middle'})+tx(350,186,'+',{s:24,f:'#ddd'})+tab(262,196,[row],Object.assign({},O,{cw:44,fc:()=>ORG,fill:()=>OBG}));
      s+=tx(rs?466:452,186,'=',{s:26,f:'#ddd'})+tab(482,96,N,Object.assign({},O,{title:'r_new',tm:1,fc:(i,j)=>imp(i,j)?'#fff':YEL,fill:(i,j)=>imp(i,j)?(rs?GBG:RBG):null,st:(i,j)=>imp(i,j)?(rs?GRN:RED):null,sw:(i,j)=>imp(i,j)?3:1}));svg.innerHTML=s;
      o.innerHTML=rs?'Row i, column j of r_new is r[i,'+k+'] + r['+k+',j]. '+(n?bene(n+(n===1?' cost improves.':' costs improve.')):'Nothing improves.'):male('Four numbers instead of sixteen')+': r[j,'+k+'] + r['+k+',j], repeated in every row. '+(n?n+(n===1?' cost':' costs')+' would be overwritten with nonsense.':'');if(u)m(rs===1&&n===2)}
    draw();
  })();
  /* the mask */
  (function(){
    const h=$('#c16mask'),R=[[0,2,1],[2,0,3],[1,I,0]],N=[[0,2,.5],[3,0,2],[2,1,0]],M=(i,j)=>N[i][j]<R[i][j];let S=new Set(),fatto=false;const svg=tela(640,270,'Tables r and r_new and the mask','40rem'),o=out(),go=pieno('Run r[to_update] = r_new[to_update]'),z=btn('Start again');z.onclick=()=>{S=new Set();fatto=false;draw()};go.onclick=()=>{fatto=true;draw(1)};h.append(svg,riga(go,z),o);const m=missione(h,'filtro','Mark exactly the cells that will be overwritten, then run the line.');toccabile(svg,t=>{if(fatto)return;const q=t.slice(2);S.has(q)?S.delete(q):S.add(q);draw()});
    function draw(u){const O={cw:58,ch:50,s:18,fmt:fv,rows:ns(3),cols:ns(3),tm:1},ok=(i,j)=>S.has(i+','+j)===M(i,j);svg.innerHTML=tab(36,56,fatto?R.map((r,i)=>r.map((v,j)=>M(i,j)?N[i][j]:v)):R,Object.assign({},O,{title:'r',t:'r',fc:(i,j)=>fatto&&M(i,j)?GRN:YEL,fill:(i,j)=>S.has(i+','+j)?(fatto&&!M(i,j)?RBG:GBG):null,st:(i,j)=>fatto&&!ok(i,j)?RED:S.has(i+','+j)?GRN:null,sw:(i,j)=>fatto&&!ok(i,j)||S.has(i+','+j)?3:1}))+tab(246,56,N,Object.assign({},O,{title:'r_new',fc:()=>YEL}))+tab(456,56,N.map((r,i)=>r.map((_,j)=>fatto?(M(i,j)?'T':'F'):'?')),Object.assign({},O,{fmt:v=>v,title:'to_update',fc:(i,j)=>!fatto?'#777':M(i,j)?GRN:'#8a8a8a',fill:(i,j)=>fatto&&M(i,j)?GBG:null}));const all=[0,1,2].every(i=>[0,1,2].every(j=>ok(i,j)));
      o.innerHTML=fatto?(all?bene('Exactly those three.')+' An equal value does not count: the comparison is with &lt;.':male('Not exactly.')+' True where r_new is <em>strictly</em> smaller: three cells.'):'Compare the two tables cell by cell. Marked: '+S.size+'.';go.disabled=fatto;if(u)m(fatto&&all)}
    draw();
  })();
  /* measured times */
  (function(){
    const h=$('#c16time'),NN=[20,50,100,200,400],TL=[.0063,.0713,.531,5.04,null],TV=[.00019,.00077,.00276,.0215,.1725];let q=2;const L10=Math.log10,A=assi({W:620,H:330,x:[1.2,2.7],y:[-4,1.2],l:70,b:46}),svg=tela(620,330,'Running time of the loops and of the vectorized version','39rem'),o=out(),T=v=>v<.001?(v*1e6).toFixed(0)+' µs':v<1?(v*1e3).toFixed(v<.01?1:0)+' ms':v.toFixed(1)+' s';h.append(legend([[RED,'three loops','dot'],[TEAL,'one loop and numpy','dot']]),svg,scelta('Nodes in the graph',NN.map((n,i)=>[i,String(n)]),q,v=>{q=v;draw()}),o);
    function draw(){let s=A.base(NN.map(n=>[L10(n),n]),[[-4,'0.1 ms'],[-3,'1 ms'],[-2,'10 ms'],[-1,'0.1 s'],[0,'1 s'],[1,'10 s']],'number of nodes','');const D=(Y,c)=>{const P=NN.map((n,i)=>Y[i]===null?null:[L10(n),L10(Y[i])]).filter(Boolean);s+=A.poli(P,c,2.8)+P.map(p=>punto(A.X(p[0]),A.Y(p[1]),5,c)).join('')};D(TL,RED);D(TV,TEAL);const x=A.X(L10(NN[q]));if(TL[q])s+=line(x,A.Y(L10(TL[q]))+8,x,A.Y(L10(TV[q]))-8,'#fff',2,' stroke-dasharray="4 4"')+punto(x,A.Y(L10(TL[q])),8,'none',' stroke="#fff" stroke-width="2"')+lbl(x+8,(A.Y(L10(TL[q]))+A.Y(L10(TV[q])))/2+5,'× '+(TL[q]/TV[q]).toFixed(0),'#fff',{s:18,w:700,a:'start'});s+=punto(x,A.Y(L10(TV[q])),8,'none',' stroke="#fff" stroke-width="2"');svg.innerHTML=s;o.innerHTML=NN[q]+' nodes: '+(TL[q]?kol(RED,T(TL[q]))+' with three loops, ':'the loops were not measured (about 40 seconds expected), ')+kol(TEAL,T(TV[q]))+' with numpy.<br>'+(q<4?'The larger the graph, the larger the gain.':'Even here the work grows like the cube of the nodes.')}
    draw();
  })();
  /* negative cycles on the diagonal */
  (function(){
    const h=$('#c16neg');let x=33;const svg=tela(660,350,'The small graph with an adjustable road and the diagonal of r','42rem'),o=out();h.append(svg,cur('cost of the road from 2 to 1',-20,40,1,x,v=>{x=v;draw(1)},v=>fe(v/10,1)),o);const m=missione(h,'soglia','Find the highest cost of that road for which the algorithm reports a negative cycle.');
    function draw(u){const W=W0.map(r=>r.slice());W[2][1]=x/10;const r=W.map(z=>z.slice());let bk=-1;for(let k=0;k<4&&bk<0;k++){for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=r[i][k]+r[k][j];if(v<r[i][j]-1e-9)r[i][j]=v}if(r.some((z,i)=>z[i]<-1e-9))bk=k}const bad=bk>=0;svg.innerHTML=grafo(W,P0,{hi:(i,j)=>i===2&&j===1?{c:ORG}:bad&&i===1&&j===2?{c:RED}:null})+tab(404,86,r,{cw:58,ch:50,s:17,fmt:v=>v===I?'∞':fe(Math.round(v*10)/10,1),rows:ns(4),cols:ns(4),title:bad?'r, when it stops':'r, at the end',fc:(i,j)=>i===j?(r[i][i]<-1e-9?'#fff':'#ddd'):'#8f8b3a',fill:(i,j)=>i===j?(r[i][i]<-1e-9?RBG:TBG):null,st:(i,j)=>i===j?(r[i][i]<-1e-9?RED:TEAL):null,sw:(i,j)=>i===j?2.6:1});
      o.innerHTML='Loop 1 → 2 → 1: −0.8 '+(x<0?'− '+fe(-x/10,1):'+ '+fe(x/10,1))+' = '+num(fe((x-8)/10,1))+'.<br>'+(bad?male('Negative cycle detected')+' while opening node '+bk+': a cost on the diagonal went below 0.':x===8?'The loop is free: the diagonal stays at 0.':'The diagonal is all zeros: no loop pays.');if(u)m(x===7)}
    draw();
  })();
};
/* challenge: three routes in a row */
LAB[16]=function(){
  const h=$('#lab16'),win=sfida(h,'navigatore','three routes in a row without a wrong cell'),n=6;let W,F,a,b,L,fin,ser=0,msg,sb;const P=P1,svg=tela(680,380,'A random table of predecessors, and the map when the route is complete','43rem'),o=out(),nx=pieno('Next trip');
  const nuovo=()=>{for(;;){W=ns(n).map(i=>ns(n).map(j=>i===j?0:Math.random()<.5?I:1+Math.floor(Math.random()*20)));F=fw(W);const C=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&F.p[i][j]>=0){const s=strada(F.p,i,j);if(s.length>=4)C.push([i,j])}if(C.length>=2){[a,b]=C[Math.floor(Math.random()*C.length)];break}}L=[b];fin=false;sb=false;msg='From '+a+' to '+b+'. Which cell do you read first?'};nx.onclick=()=>{nuovo();draw()};h.append(svg,riga(nx),o);
  toccabile(svg,t=>{if(fin)return;const [,i,j]=t.split(',').map(Number);if(i===a&&j===L[0]){const z=F.p[i][j];L.unshift(z);if(z===a){fin=true;if(!sb)ser++;msg=(sb?'Complete':bene('Complete'))+': '+L.join(' → ')+', cost '+F.r[a][b]+'.'+(sb?'':' In a row: '+ser+' of 3.');if(ser>=3){win();ser=0}}else msg='Before '+j+' comes '+z+'.'}else{sb=true;ser=0;msg=male('Wrong cell')+': row '+a+', column '+L[0]+'. The count starts again.'}draw()});
  function draw(){const on=(i,j)=>L.some((v,z)=>z&&L[z-1]===i&&v===j),let_=(i,j)=>i===a&&(L.slice(1).includes(j)||fin&&j===b);svg.innerHTML=(fin?grafo(W,P,{hi:(i,j)=>on(i,j)?{c:PINK}:null,lab:false,nd:i=>L.includes(i)?{c:PINK,f:'#4a1d43'}:null}):tx(190,150,'from '+a+' to '+b,{s:30,f:PINK,w:600})+tx(190,200,L.length>1?'... '+L.join(' → '):'',{s:20,f:'#ddd'}))+tab(394,66,F.p,{cw:46,ch:44,s:16,fmt:v=>v<0?'−1':v,rows:ns(6),cols:ns(6),title:'pred',tm:1,t:'p',fc:(i,j)=>let_(i,j)?'#fff':F.p[i][j]<0?'#777':PUR,fill:(i,j)=>let_(i,j)?PBG:null,st:(i,j)=>let_(i,j)?PINK:null,sw:(i,j)=>let_(i,j)?3:1});nx.hidden=!fin;o.innerHTML=msg}
  nuovo();draw();
};
EX['16a']=()=>({q:'In a graph with five nodes, row 2 of <code>pred</code> is <code>[4, 3, 2, 2, 3]</code>. How many roads does the best route from 2 to 0 have? Which node comes right after 2?',f:[{l:'roads',a:3,t:.01},{l:'node',a:3,t:.01}],
  h:'Start from column 0 and stay in row 2: each value is the next column to read.',s:'Before 0 comes 4; <code>pred[2,4] = 3</code>; <code>pred[2,3] = 2</code>, the start. The route is 2, 3, 4, 0: three roads, and after 2 comes 3.'});
EX['16b']=()=>({q:'Let \\(r = \\begin{pmatrix} 0 & 4 & 9 \\\\ 2 & 0 & 3 \\\\ 8 & 1 & 0 \\end{pmatrix}\\) and \\(k = 1\\). Compute <code>r_new</code> and the mask <code>r_new &lt; r</code>. How many cells are true? What is the new value of <code>r[2,0]</code>?',f:[{l:'true cells',a:2,t:.01},{l:'r[2,0]',a:3,t:.01}],
  h:'Column 1 is (4, 0, 1), row 1 is (2, 0, 3). Add each number of the column to the whole row.',s:'<code>r_new</code> has rows (6, 4, 7), (2, 0, 3), (3, 1, 4). It is smaller than <code>r</code> in [0,2], where 7 &lt; 9, and in [2,0], where 3 &lt; 8. Two cells, and <code>r[2,0]</code> becomes 3.'});
QZ['16a']=()=>[{q:'The trip from \\(i\\) to \\(j\\) improves by passing through \\(k\\). The best route from \\(k\\) to \\(j\\) is \\(k \\to 7 \\to 4 \\to j\\). What do you write in <code>pred[i,j]</code>?',o:['\\(k\\)','7','4','\\(i\\)'],a:2,e:'The last town before \\(j\\) on the new route is the last one before \\(j\\) on its second half: <code>pred[k,j] = 4</code>.',h:'Write the whole new route: which town is just before \\(j\\)?'}];
QZ['16b']=()=>[{q:'<code>a</code> has shape <code>(4,1)</code> and <code>b</code> has shape <code>(4,)</code>. What is the shape of <code>a + b</code>?',o:['(4,)','(4,1)','(4,4)','An error is raised'],a:2,e:'<code>b</code> is treated as a row <code>(1,4)</code>. The column is stretched along the columns, the row along the rows.',h:'Which dimension of each array has length 1, and what happens to it?'}];
QZ['16c']=()=>[{q:'After the algorithm, <code>r[3,3]</code> is −5. What does it mean?',o:['Node 3 is isolated: no road arrives there, and the number is only the sentinel','There is a loop through node 3 with negative cost, so the best costs do not exist','The road from 3 to 3 costs −5, as written in the matrix of the weights','Node 3 is the cheapest: every best route should pass through it'],a:1,e:'Leaving from 3 and coming back earns 5. One more lap earns 5 more: the results in the table are meaningless.',h:'What trip does an element of the diagonal describe?'}];
QZ['16']=()=>[
  {q:'How much memory do the best routes of all the pairs need?',o:['A table of \\(\\Npts \\times \\Npts\\) integers','One list for each pair, up to \\(\\Npts\\) nodes long','A table of \\(\\Npts \\times \\Npts \\times \\Npts\\) integers','Only the row of the starting node'],a:0,e:'One predecessor per pair is enough: the pieces of a best route are best routes, so the rest is read from the other cells of the same row.',h:'What does each cell of <code>pred</code> contain?'},
  {q:'Which expression gives the table with row \\(i\\) full of \\(i\\)?',o:['<code>np.arange(n).reshape(1,n) + np.zeros((n,1), dtype=int)</code>','<code>np.zeros((n,n), dtype=int) + np.arange(n)</code>','<code>np.arange(n*n).reshape(n,n)</code>','<code>np.arange(n).reshape(n,1) + np.zeros(n, dtype=int)</code>'],a:3,e:'A column with 0, 1, ..., n−1, stretched sideways by the sum with a row of zeros. The first option gives columns instead of rows.',h:'The numbers must change going down, and stay the same going sideways: what shape must the <code>arange</code> have?'},
  {q:'What does <code>r[m] = q[m]</code> do, when <code>m</code> is a mask with the same shape as <code>r</code> and <code>q</code>?',o:['It replaces the whole of <code>r</code> with <code>q</code>, if the mask has at least one true cell','It swaps the two arrays in the cells where the mask is true','It deletes the cells where the mask is false','It copies from <code>q</code> to <code>r</code> only the cells where the mask is true'],a:3,e:'On the right the mask extracts the chosen values, on the left it says where to put them, in the same order.',h:'The mask appears twice: what does it select on each side?'},
  {q:'The vectorized version is 200 times faster. Has the number of additions changed?',o:['No: it is still about \\(\\Npts^3\\), but done in compiled code','Yes: it became \\(\\Npts^2\\), the number of cells in the table','Yes: it became \\(\\Npts\\), since only one loop is left','No, but numpy skips the infinite values'],a:0,e:'For each of the \\(\\Npts\\) values of \\(k\\), \\(\\Npts^2\\) sums. What disappears is the cost of the Python interpreter for each of them.',h:'How many numbers does <code>r_new</code> contain, and how many times is it computed?'},
  {q:'In <code>reconstruct_path</code>, what would happen without the first <code>if</code>, for a pair with no route?',o:['It would return the direct road, even if it does not exist','It would read <code>pred[i,-1]</code>, the last column, and return a false route or never stop','It would raise an error at once, because −1 is not a valid index','It would return an empty list anyway, because the loop would never start'],a:1,e:'−1 is a valid index in Python: the last column. On the six-town graph, from 1 to 0 it would return [1, −1, 0]. The sentinel must be checked before it is used as an index.',h:'What does numpy do with the index −1?'}
];
})();

/* Lesson 17: gradient descent in one dimension */
(function(){
STELLE[17]=['nebbia','tre','insu','promessa','svelto','orlo','raddoppio','sfida|cp|cinque'];
const g=x=>x**4+4*x**3+x*x-10*x+1,dg=x=>4*x**3+12*x*x+2*x-10,XM=.7523,XL=-2.32,XC=-1.4323;
const quadro=o=>assi(Object.assign({W:640,H:340,x:[-4.4,2.2],y:[-8,30],l:46,b:40},o||{}));
const fondo=(A,lx)=>A.base([-4,-3,-2,-1,0,1,2],[0,10,20,30],lx===undefined?'x':lx,'');
INIT[17]=function(){
  codeHL($('#lezione-17'));
  /* beyond the limit: where the iterations end up for each step size */
  (function(){
    const h=$('#c17map'),d=x=>4*x**3+12*x*x+2*x-10,A=assi({W:680,H:360,x:[.03,.118],y:[-1.15,1.4],l:52,b:46,r:14,t:12});let al=.08;const cv=document.createElement('canvas'),D=2,w=A.X(.118)-A.X(.03),q=A.Y(-1.15)-A.Y(1.4);cv.width=w*D;cv.height=q*D;const c=cv.getContext('2d');c.fillStyle='rgba(120,196,221,.36)';for(let i=0;i<w*D;i+=1){const a=.03+(.118-.03)*i/(w*D);let x=.3;for(let k=0;k<500;k++)x-=a*d(x);for(let k=0;k<130;k++){x-=a*d(x);c.fillRect(i,(1.4-x)/2.55*q*D,1.3,1.3)}}const img=cv.toDataURL('image/png'),svg=tela(680,360,'Final positions for each step size','44rem'),o=out();h.append(svg,cur('α',.03,.117,.001,al,v=>{al=v;draw(1)},f3),o);const m=missione(h,'raddoppio','Find a step size for which the walker jumps forever between four points.');
    function draw(u){let x=.3;for(let k=0;k<4000;k++)x-=al*d(x);const S=new Map();for(let k=0;k<200;k++){x-=al*d(x);S.set(x.toFixed(6),x)}const n=S.size,L=[...S.values()].sort((a,b)=>a-b);svg.innerHTML='<image href="'+img+'" x="'+A.X(.03)+'" y="'+A.Y(1.4)+'" width="'+w+'" height="'+q+'"/>'+A.base([.03,.05,.07,.09,.11],[-1,-.5,0,.5,1],'step size α','where it ends up',false)+line(A.X(2/26.85),A.Y(1.4),A.X(2/26.85),A.Y(-1.15),'#8a6a34',1.6,' stroke-dasharray="4 5"')+tx(A.X(2/26.85)-8,A.Y(1.4)+16,'2 / 26.9',{s:13,f:ORG,a:'end'})+line(A.X(al),A.Y(1.4),A.X(al),A.Y(-1.15),'#fff',1.4,' opacity=".6"')+L.slice(0,200).map(v=>punto(A.X(al),A.Y(v),n<20?6:2.4,PINK,n<20?' stroke="#000" stroke-width="1.5"':'')).join('');
      o.innerHTML='α = '+num(f3(al))+': '+(n===1?bene('it converges')+' to '+f3(L[0])+'.':n<=60?male('it jumps between '+n+' points')+(n===2?', '+f2(L[0])+' and '+f2(L[1]):'')+', forever.':male('it never repeats')+': '+(n>=200?'200 different positions out of 200.':'a long tour of '+n+' positions.'))+'<br>'+(n===1?'The minimum, as it should be.':'The slope is computed correctly at every step. Only the step is too long.');if(u)m(n===4)}
    draw();
  })();
  /* fog */
  (function(){
    const h=$('#c17fog');let P=[-.95],j=.5,fine=false;const A=quadro({H:320,x:[-3.2,2.2],y:[-7,16]}),svg=tela(640,320,'A mountain hidden by fog, with the ground known only where you have been','40rem'),o=out(),go=pieno('Jump'),z=btn('Start again');z.onclick=()=>{P=[-.95];fine=false;draw()};go.onclick=()=>{if(fine)return;P.push(clamp(+(P[P.length-1]+j).toFixed(3),-3.1,2.1));fine=Math.abs(dg(P[P.length-1]))<=1||P.length>9;draw(1)};
    h.append(svg,cur('jump',-1.5,1.5,.05,j,v=>{j=v},v=>(v>0?'+':'')+f2(v)),riga(go,z),o);const m=missione(h,'nebbia','Reach a point where the slope is between −1 and 1, in at most 6 jumps.');
    function draw(u){let s='<rect x="0" y="0" width="640" height="320" fill="#0a0d10"/>'+A.base([-3,-2,-1,0,1,2],[-5,0,5,10,15],'position','height',false);if(fine)s+=A.clip(A.curva(g,YEL,3));P.forEach((x,i)=>{const y=g(x),d=dg(x),L=.2/Math.sqrt(1+(d*.14)**2),on=i===P.length-1;s+=line(A.X(x-L).toFixed(1),A.Y(y-d*L).toFixed(1),A.X(x+L).toFixed(1),A.Y(y+d*L).toFixed(1),on?'#fff':'#6d7a82',on?5:3,' stroke-linecap="round"')+punto(A.X(x),A.Y(y),on?8:5,on?PINK:'#8d99a0')});svg.innerHTML=s;const x=P[P.length-1],d=dg(x),n=P.length-1;go.disabled=fine;
      o.innerHTML='Position '+num(f2(x))+', height '+num(f1(g(x)))+', slope '+num(f1(d))+'. Jumps: '+n+'.<br>'+(Math.abs(d)<=1?bene('Flat ground')+(x>0?': this is the bottom of the deepest valley.':': a flat place, but the deepest valley was elsewhere.'):fine?'The fog lifts. Try again.':d>0?'The ground rises towards the right.':'The ground falls towards the right.');if(u)m(Math.abs(d)<=1&&n<=6)}
    draw();
  })();
  /* stationary points */
  (function(){
    const h=$('#c17flat');let x=-3.2;const tr=new Set(),A=quadro({H:270,b:20,y:[-8,24],x:[-3.6,1.8]}),B=quadro({H:170,b:36,t:8,y:[-30,30],x:[-3.6,1.8]}),s1=tela(640,270,'The function with its tangent','40rem'),s2=tela(640,170,'The derivative','40rem'),o=out();h.append(legend([[YEL,'g(x)'],[BLUE,'derivative and tangent']]),s1,s2,cur('x',-3.6,1.8,.01,x,v=>{x=v;draw(1)},f2),o);const m=missione(h,'tre','Find all three points where the curve is flat.');
    function draw(u){const d=dg(x),y=g(x),near=[[XL,'local minimum'],[XC,'local maximum'],[XM,'global minimum']].find(q=>Math.abs(q[0]-x)<.025);if(near&&u)tr.add(near[1]);const L=.7/Math.sqrt(1+(d*.12)**2);s1.innerHTML=A.base([],[0,10,20],'','')+A.clip(A.curva(g,YEL,3.2)+line(A.X(x-L),A.Y(y-d*L),A.X(x+L),A.Y(y+d*L),BLUE,3.4))+punto(A.X(x),A.Y(y),7,near?GRN:'#fff',' stroke="#000" stroke-width="2"')+(near?lbl(A.X(x),A.Y(y)+(near[0]===XC?-22:21.5),near[1],GRN,{s:16,w:600}):'');s2.innerHTML=B.base([-3,-2,-1,0,1],[-20,0,20],'x','')+line(B.X(-3.6),B.Y(0),B.X(1.8),B.Y(0),'#888',1.4)+B.clip(B.curva(dg,BLUE,3))+line(B.X(x),B.Y(0),B.X(x),clamp(B.Y(d),8,134),BLUE,2,' stroke-dasharray="4 4"')+punto(B.X(x),clamp(B.Y(d),8,134),6,near?GRN:'#fff',' stroke="#000" stroke-width="2"');
      o.innerHTML='g('+f2(x)+') = '+num(f2(y))+', slope '+num(f2(d))+'.<br>'+(near?bene('Flat')+': '+near[1]+'. ':d>0?'The curve is going up. ':'The curve is going down. ')+'Found: '+tr.size+' of 3.';if(u)m(tr.size===3)}
    draw();
  })();
  /* Taylor */
  (function(){
    const h=$('#c17taylor'),f=x=>x**6-5*x*x-3*x+.5,d1=x=>6*x**5-10*x-3,d2=x=>30*x**4-10;let a=.5,D=.3;const A=assi({W:640,H:340,x:[-2,1.4],y:[-9,8],l:46,b:40}),svg=tela(640,340,'A function with its first and second order approximations','40rem'),o=out();h.append(legend([[YEL,'f(x)'],[BLUE,'tangent, 1st order'],[PUR,'parabola, 2nd order']]),svg,cur('point',-1.4,1.3,.05,a,v=>{a=v;draw(1)},f2),cur('distance',-1,1,.05,D,v=>{D=v;draw(1)},v=>(v>0?'+':'')+f2(v)),o);const m=missione(h,'insu','Move the point to a place where the parabola opens upwards, like a valley.');
    function draw(u){const T1=x=>f(a)+d1(a)*(x-a),T2=x=>T1(x)+.5*d2(a)*(x-a)**2,x=a+D,yy=[f(x),T1(x),T2(x)];svg.innerHTML=A.base([-2,-1.5,-1,-.5,0,.5,1],[-8,-4,0,4,8],'x','')+A.clip(A.curva(T2,PUR,2.6)+A.curva(T1,BLUE,2.6)+A.curva(f,YEL,3.4)+line(A.X(x),A.Y(-9),A.X(x),A.Y(8),'#555',1.4,' stroke-dasharray="4 5"')+[YEL,BLUE,PUR].map((c,i)=>punto(A.X(x),A.Y(yy[i]),6,c,' stroke="#000" stroke-width="1.6"')).join(''))+punto(A.X(a),A.Y(f(a)),7,'#fff',' stroke="#000" stroke-width="2"');
      o.innerHTML='At distance '+fe(D,2)+': true value '+kol(YEL,f2(yy[0]))+', tangent '+kol(BLUE,f2(yy[1]))+', parabola '+kol(PUR,f2(yy[2]))+'.<br>'+(d2(a)>0?'Second derivative '+f1(d2(a))+': the parabola opens '+bene('upwards')+', and it has a minimum.':'Second derivative '+f1(d2(a))+': the parabola opens downwards.');if(u)m(d2(a)>0)}
    draw();
  })();
  /* one step: promise and reality */
  (function(){
    const h=$('#c17step'),x0=-.5;let dir=1,a=.02;const A=quadro({H:320,x:[-4,2.2],y:[-10,26]}),svg=tela(640,320,'One step from the point −0.5','40rem'),o=out(),d=dg(x0);h.append(legend([[YEL,'the curve'],[BLUE,'the promise of the tangent','dash'],[PINK,'where you land','dot']]),svg,scelta('Direction p',[[1,'against the slope, p = −g′'],[-1,'along the slope, p = +g′']],1,v=>{dir=v;draw(1)}),cur('step size α',.005,.4,.005,a,v=>{a=v;draw(1)},v=>v.toFixed(3)),o);const m=missione(h,'promessa','Go in the right direction, and still end up higher than where you started.');
    function draw(u){const p=-dir*d,x=x0+a*p,pr=g(x0)+d*(x-x0),out_=x<-4||x>2.2;let s=fondo(A)+A.clip(A.curva(g,YEL,3.2)+line(A.X(x0),A.Y(g(x0)),A.X(x),A.Y(pr),BLUE,2.6,' stroke-dasharray="7 5"')+line(A.X(x),A.Y(pr),A.X(x),A.Y(g(x)),'#888',1.4,' stroke-dasharray="3 4"')+punto(A.X(x),A.Y(pr),5,BLUE))+punto(A.X(x0),A.Y(g(x0)),7,'#fff',' stroke="#000" stroke-width="2"')+A.clip(punto(A.X(x),A.Y(g(x)),8,PINK,' stroke="#000" stroke-width="2"'));s+=freccia(A.X(x0),A.Y(-8.6),A.X(clamp(x,-3.95,2.15)),A.Y(-8.6),{c:p*d<0?GRN:RED,w:3});svg.innerHTML=s;
      o.innerHTML='g′ · p = '+num(f1(d*p))+(d*p<0?', negative: '+bene('a descent direction')+'.':', positive: '+male('not a descent direction')+'.')+'<br>From '+f2(g(x0))+' you land at '+num(out_?'a height off the chart':f2(g(x)))+'; the tangent promised '+f2(pr)+'. '+(g(x)<g(x0)?bene('Lower.'):dir>0?male('Higher')+': the step was too long for the promise to hold.':male('Higher.'));if(u)m(dir>0&&g(x)>g(x0))}
    draw();
  })();
  /* the algorithm */
  (function(){
    const h=$('#c17gd');let x0=.1,a=.01,k=0,T=[];const A=quadro({H:350,x:[-4.6,2.4],y:[-8,40]}),svg=tela(640,350,'Trajectory of gradient descent on the curve','40rem'),o=out(),traj=()=>{T=[x0];let x=x0;for(let i=0;i<100;i++){x-=a*dg(x);T.push(x);if(!isFinite(x)||Math.abs(x)>1e8)break}};let pl;
    h.append(svg,cur('start x0',-4.5,2.3,.1,x0,v=>{x0=v;traj();pl.reset(T.length-1);draw(0)},v=>f1(v)),cur('step size α',.001,.1,.001,a,v=>{a=v;traj();pl.reset(T.length-1);draw(0)},v=>v.toFixed(3)));traj();
    const draw=(kk,u)=>{k=kk;const V=T.slice(0,k+1);let s=A.base([-4,-3,-2,-1,0,1,2],[0,10,20,30,40],'x','')+A.clip(A.curva(g,YEL,3)+(V.length>1?A.poli(V.map(x=>[clamp(x,-9,9),clamp(g(x),-50,400)]),PINK,1.8):'')+V.map((x,i)=>Math.abs(x)<9?punto(A.X(x),A.Y(clamp(g(x),-50,400)),i===k?8:4,i===k?PINK:'#e6a8dd',i===k?' stroke="#000" stroke-width="2"':''):'').join(''));svg.innerHTML=s;const x=V[k],d=dg(x),bad=!isFinite(x)||Math.abs(x)>1e3;
      o.innerHTML='Iteration '+num(k)+': x = '+num(bad?'exploded':x.toFixed(4).replace('-','−'))+(bad?'':', slope '+num(f3(d)))+'.<br>'+(bad?male('Too long a step')+': each jump lands farther away.':Math.abs(d)<.01?bene('Arrived')+' in the '+(x>-1.43?'global':'local')+' minimum.':k===0?'Press play, or drag the bar.':d>0?'The slope is positive: the next step goes left.':'The slope is negative: the next step goes right.');if(u)m(Math.abs(x0-.1)<1e-9&&k<=8&&Math.abs(d)<.01)};
    let m=()=>{};pl=passi(h,T.length-1,draw,{ms:220});h.append(o);m=missione(h,'svelto','Starting from 0.1, bring the slope below 0.01 in at most 8 iterations.');draw(0);
  })();
  /* iterations against step size */
  (function(){
    const h=$('#c17alpha');let a=20;const N=a_=>{let x=.1;for(let k=0;k<=400;k++){if(Math.abs(dg(x))<.01)return k;x-=a_*dg(x);if(!isFinite(x)||Math.abs(x)>1e4)return 401}return 401},Y=[];for(let i=1;i<=100;i++)Y.push(N(i/1000));const A=assi({W:640,H:300,x:[0,.1],y:[0,2.6],l:56,b:44}),B=quadro({H:180,b:18,t:8,x:[-.2,1.7],y:[-5,4]}),s1=tela(640,180,'First steps of the trajectory near the minimum','40rem'),s2=tela(640,300,'Number of iterations for each step size','40rem'),o=out();h.append(s1,s2,cur('step size α',1,100,1,a,v=>{a=v;draw(1)},v=>(v/1000).toFixed(3)),o);const m=missione(h,'orlo','Find the largest step size, among those on the slider, that still converges.');let ult=0;Y.forEach((v,i)=>{if(v<=400)ult=i+1});
    function draw(u){const T=[.1];for(let k=0;k<14;k++){const x=T[T.length-1];T.push(x-a/1000*dg(x))}s1.innerHTML=B.base([],[],'','',false)+B.clip(B.curva(g,YEL,2.8)+B.poli(T.map(x=>[clamp(x,-5,5),clamp(g(x),-30,60)]),PINK,1.8)+T.map((x,i)=>punto(B.X(clamp(x,-5,5)),B.Y(clamp(g(x),-30,60)),i?4.5:7,PINK)).join(''));const n=Y[a-1],L=v=>Math.log10(Math.max(1,v));let s=A.base([[0,'0'],[.02,'0.02'],[.04,'0.04'],[.06,'0.06'],[.08,'0.08'],[.1,'0.10']],[[0,'1'],[1,'10'],[2,'100']],'step size α','iterations')+rect(A.X(ult/1000+.0005),14,A.X(.1)-A.X(ult/1000+.0005),A.Y(0)-14,'rgba(252,98,85,.16)');const P=Y.map((v,i)=>[(i+1)/1000,v]).filter(q=>q[1]<=400).map(q=>[q[0],L(q[1])]);s+=A.poli(P,BLUE,3)+tx((A.X(ult/1000)+A.X(.1))/2,60,'never arrives',{s:14.5,f:RED});s+=line(A.X(a/1000),14,A.X(a/1000),A.Y(0),ORG,2,' stroke-dasharray="5 5"')+(n<=400?punto(A.X(a/1000),A.Y(L(n)),7,ORG,' stroke="#000" stroke-width="2"'):'');s2.innerHTML=s;const q=1-a/1000*26.85;
      o.innerHTML='α = '+(a/1000).toFixed(3)+': '+(n<=400?num(n)+' iterations.':male('it never arrives')+'.')+' Near the minimum each step multiplies the distance by '+num(f2(q))+'.<br>'+(Math.abs(q)<.15?'Almost zero: this is the ideal step for this valley.':q>0?'Positive: it approaches from one side.':q>-1?'Negative: it jumps from one side to the other, and still gets closer.':'Below −1: near the minimum each jump lands farther away, so it never settles there.');if(u)m(a===ult)}
    draw();
  })();
};
/* challenge: one step size for five starting points */
LAB[17]=function(){
  const h=$('#lab17'),win=sfida(h,'cinque','all five home, each in its own valley, within 30 iterations'),S=[-4.5,-3,-1,1,2.5],C=[TEAL,BLUE,GRN,ORG,PINK];let a=.005,t=null;const A=assi({W:660,H:340,x:[-4.8,2.8],y:[-8,60],l:46,b:40}),svg=tela(660,340,'Five walkers on the curve','42rem'),o=out(),corri=x=>{const T=[x];for(let k=0;k<30;k++){if(Math.abs(dg(x))<.01)break;x-=a*dg(x);T.push(x);if(!isFinite(x)||Math.abs(x)>1e5)break}return T};let R=S.map(corri);
  const go=corsa('Send them down',()=>{t++;draw(t>=30);return t<30},130,'Stop'),av=go.start;go.start=()=>{if(t===null||t>=30){t=0;R=S.map(corri)}av()};go.onclick=()=>go.attivo()?go.stop():go.start();h.append(svg,cur('step size α',.001,.06,.001,a,v=>{go.stop();a=v;t=null;R=S.map(corri);draw()},v=>v.toFixed(3)),riga(go),o);
  function draw(fine){const k=t===null?0:t;let s=A.base([-4,-3,-2,-1,0,1,2],[0,20,40,60],'x','')+A.clip(A.curva(g,'#8f8b1f',3)+line(A.X(XC),A.Y(-8),A.X(XC),A.Y(60),'#444',1.4,' stroke-dasharray="4 5"'));const st=R.map((T,i)=>{const x=T[Math.min(k,T.length-1)],arr=isFinite(x)&&Math.abs(dg(x))<.01,suo=T.slice(0,k+1).every(v=>(v<XC)===(S[i]<XC));s+=A.clip(T.slice(0,k+1).map(v=>Math.abs(v)<9?punto(A.X(v),A.Y(clamp(g(v),-50,300)),3,C[i],' fill-opacity=".5"'):'').join('')+(Math.abs(x)<9?punto(A.X(x),A.Y(clamp(g(x),-50,300)),8,C[i],' stroke="#000" stroke-width="2"'):''));return !isFinite(x)||Math.abs(x)>100?'esploso':arr?(suo?'casa':'altra'):'via'});svg.innerHTML=s;const n=st.filter(v=>v==='casa').length;
    if(t===null){o.innerHTML='Five walkers, one step size: '+num(a.toFixed(3))+'. Send them down.';return}o.innerHTML='Iteration '+num(k)+'. Home: '+num(n)+' of 5.<br>'+(fine?(n===5?bene('Everybody is home.'):st.includes('esploso')?male('Somebody flew away')+': on the steep sides the step was too long.':st.includes('altra')?male('Somebody jumped over the hill')+' into the other valley.':male('Somebody is still walking')+': thirty iterations were not enough. A short step does this, and so does a first jump that lands near the top of the hill.'):'Walking...');if(fine&&n===5)win()}
  draw();
};
EX['17a']=()=>({q:'Minimize \\(\\ff(x) = 2x^2 - 8x + 1\\) with gradient descent, from \\(x^0 = 0\\) with \\(\\al = 0.1\\). What is \\(x^2\\), the point after two steps? And where is the exact minimum?',f:[{l:'\\(x^2\\)',a:1.28,t:.002},{l:'\\(\\xst\\)',a:2,t:.001}],
  h:'The derivative is \\(4x - 8\\). Mind the two minus signs.',s:'\\(x^1 = 0 - 0.1 \\cdot (-8) = 0.8\\). \\(x^2 = 0.8 - 0.1 \\cdot (3.2 - 8) = 1.28\\). The minimum is where \\(4x - 8 = 0\\), at 2.'});
EX['17b']=()=>({q:'At \\(\\bar x = 1\\) a function has value 3, first derivative −2 and second derivative 4. Estimate \\(\\ff(1.5)\\) with the tangent, and then with the parabola.',f:[{l:'tangent',a:2,t:.001},{l:'parabola',a:2.5,t:.001}],
  h:'The distance is 0.5. The parabola adds one term to the tangent.',s:'Tangent: \\(3 - 2 \\cdot 0.5 = 2\\). Parabola: \\(2 + \\frac12 \\cdot 4 \\cdot 0.25 = 2.5\\).'});
QZ['17a']=()=>[{q:'At a point the derivative is zero. What can you conclude?',o:['It is a global minimum: nowhere else is the function lower','It is a local minimum: every point nearby has a higher value','It is a stationary point: it could be a minimum, a maximum or a saddle','Nothing, unless you know the whole formula of the function'],a:2,e:'Being flat is necessary for a minimum, not sufficient. The sign of the second derivative helps: positive in a valley, negative on a hilltop.',h:'Is a hilltop flat?'}];
QZ['17b']=()=>[{q:'At the current point \\(\\df = -3\\). Which of these directions satisfies the descent condition?',o:['\\(p = -3\\)','\\(p = 0\\)','\\(p = 0.5\\)','None: the derivative is already negative'],a:2,e:'The product must be negative: \\(-3 \\cdot 0.5 = -1.5\\). The curve falls towards the right, so any positive \\(p\\) goes down, at least for a while.',h:'The curve is decreasing: which way is down?'}];
QZ['17c']=()=>[{q:'Near a minimum the second derivative is 10. Beyond which step size does gradient descent move away from it?',o:['0.1','0.2','2','10'],a:1,e:'Each step multiplies the distance by \\(1 - 10\\al\\). It is below −1 when \\(\\al \\gt 0.2\\). With 0.1 the factor is 0: one step would be enough on an exact parabola.',h:'When is \\(1 - \\al\\,\\ddf\\) equal to −1?'}];
QZ['17']=()=>[
  {q:'What is the condition on the derivative at a local minimum, and how does gradient descent use it?',o:['It is negative; the method moves to the right until it becomes positive, and then stops','It is as small as possible; the method looks for the point where the derivative is smallest','It is infinite; the method keeps away from the points where the slope grows too much','It is zero; the method keeps moving against the slope, and the moves vanish as the slope does'],a:3,e:'\\(x \\leftarrow x - \\al\\df(x)\\) stands still exactly where \\(\\df = 0\\). A theory question of the past exams.',h:'For which \\(x\\) does the update change nothing?'},
  {q:'\\(\\ff(x) = x^2\\), start from \\(x = 5\\) with \\(\\al = 1\\). What happens?',o:['It jumps between 5 and −5 for ever','It reaches the minimum in a single step','It explodes: each jump is longer than the last','It approaches 0, more and more slowly'],a:0,e:'\\(5 - 1 \\cdot 10 = -5\\), then \\(-5 + 10 = 5\\). The factor \\(1 - \\al\\,\\ddf = 1 - 2 = -1\\): the distance never changes.',h:'Compute the first two steps.'},
  {q:'Two runs with the same function and the same \\(\\al\\) end in different points. Why?',o:['The algorithm is random','They started from different points, on different sides of a hill','One of the two made a mistake','The number of iterations was even in one and odd in the other'],a:1,e:'Gradient descent has no randomness: the starting point decides which valley it falls into. It finds a local minimum, like the greedy method.',h:'Does the code contain a random number?'},
  {q:'Why do the steps become shorter near the minimum, even though \\(\\al\\) is fixed?',o:['Because \\(\\al\\) is multiplied by the slope, which tends to zero','Because the program makes \\(\\al\\) smaller at each iteration','Because the value of the function is smaller near the minimum','They do not: with a fixed \\(\\al\\) all the steps are equal'],a:0,e:'The step is \\(\\al\\,|\\df(x)|\\). At the bottom the slope vanishes, and the step with it.',h:'What is the length of a step made of?'},
  {q:'The tangent promises a decrease of 2, but after the step the cost has gone up. What do you do?',o:['Reverse the direction: the slope had the wrong sign','Compute the derivative again: it must be wrong','Increase the step size, to jump over the obstacle','Reduce the step size: the promise holds only near the point'],a:3,e:'With a descent direction and a step small enough, the cost always decreases. The step went beyond the region where the tangent is a good description.',h:'What kind of information is the slope: about the whole curve, or about the neighbourhood?'}
];
})();

/* Lesson 18: numerical derivatives, closures, stopping, Newton, convexity */
(function(){
STELLE[18]=['corda','fondo','zaino','basta','cima','corde','tartaglia','sfida|cp|colpevole'];
const g=x=>x**4+4*x**3+x*x-10*x+1,dg=x=>4*x**3+12*x*x+2*x-10,ddg=x=>12*x*x+24*x+2,k=x=>{const v=g(x);return v>500?v:Math.log(1+Math.exp(v))},dk=x=>dg(x)/(1+Math.exp(-g(x)));
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',p10=e=>e===0?'1':'10⁻'+String(e).split('').map(d=>SUP[+d]).join('');
const sci=v=>{if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v)));return e>=-2&&e<4?String(+v.toPrecision(2)):(v/10**e).toFixed(1)+' · 10'+(e<0?'⁻':'')+String(Math.abs(e)).split('').map(d=>SUP[+d]).join('')};
INIT[18]=function(){
  codeHL($('#lezione-18'));
  /* stencils: Pascal's triangle */
  (function(){
    const h=$('#c18sten'),DV=[.5,.2,.1,.05,.02,.01,.001,.0001],DS=['0.5','0.2','0.1','0.05','0.02','0.01','0.001','0.0001'];let n=2,e=0;const EX_=[0,dg(1),ddg(1),48,24,0],svg=tela(680,330,'Points and coefficients for the derivative of order n','43rem'),o=out(),A=assi({W:680,H:330,x:[-.55,2.55],y:[-14,64],l:44,b:40});h.append(svg,cur('order n',1,5,1,n,v=>{n=v;draw(1)}),cur('δ',0,7,1,e,v=>{e=v;draw(1)},v=>DS[v]),o);const m=missione(h,'tartaglia','With n = 4, find a δ so small that the result is wrong by more than 10%.');
    function draw(u){const d=DV[e],B=[1];for(let j=1;j<=n;j++)B.push(B[j-1]*(n-j+1)/j);let v=0;const P=B.map((b,j)=>{const x=1+(n/2-j)*d,c=(j%2?-1:1)*b;v+=c*g(x);return [x,c]});v/=d**n;const t=EX_[n],er=Math.abs(v-t);let s=A.base([-.5,0,.5,1,1.5,2,2.5],[0,20,40,60],'x','')+A.clip(A.curva(g,YEL,3));P.forEach(([x,c],j)=>{const X=A.X(x),Y=A.Y(g(x)),L=d>=.2||n<2;s+=(L?line(X,Y,X,A.Y(-10),'#4d5a61',1.4,' stroke-dasharray="3 4"'):'')+punto(X,Y,d>=.05?6.5:4.5,c>0?GRN:RED,' stroke="#000" stroke-width="1.5"')});const w=58,x0=340-(n*w)/2;P.slice().reverse().forEach(([x,c],j)=>{s+=rect(x0+j*w-24,14,48,34,c>0?GBG:RBG,c>0?GRN:RED,' rx="8" stroke-width="1.8"')+tx(x0+j*w,37,(c>0?'+':'−')+Math.abs(c),{s:17,f:'#fff',w:600})});svg.innerHTML=s;
      o.innerHTML='Order '+num(n)+', δ = '+DS[e]+': '+num(Math.abs(v)<1e4?f2(v):v.toExponential(1))+', exact value '+num(t)+'.<br>'+(er>.1*Math.max(1,Math.abs(t))?male('Garbage')+': you are dividing rounding errors by δ<sup>'+n+'</sup>.':(n+1)+' evaluations. Applying <code>grad</code> to itself '+n+(n===1?' time':' times')+' takes '+2**n+'.');if(u)m(n===4&&er>.1*t)}
    draw();
  })();
  /* secant and tangent */
  (function(){
    const h=$('#c18sec'),x0=1.2;let d=.3,c=0;const A=assi({W:640,H:330,x:[.4,1.75],y:[-3,13],l:46,b:40}),svg=tela(640,330,'The curve with a secant and the tangent','40rem'),o=out();h.append(legend([[YEL,'k(x)'],[ORG,'secant through two points'],[BLUE,'true tangent','dash']]),scelta('The two points',[[0,'x and x + δ'],[1,'x − δ and x + δ']],0,v=>{c=v;draw(1)}),svg,cur('δ',.02,.5,.02,d,v=>{d=v;draw(1)},v=>v.toFixed(2)),o);const m=missione(h,'corda','With δ = 0.20, find the choice whose slope is wrong by less than 5.');
    function draw(u){const a=c?x0-d:x0,b=x0+d,s=(k(b)-k(a))/(b-a),t=dk(x0),y0=k(a);svg.innerHTML=A.base([.5,.75,1,1.25,1.5,1.75],[0,4,8,12],'x','')+A.clip(line(A.X(x0-2),A.Y(k(x0)-2*t),A.X(x0+2),A.Y(k(x0)+2*t),BLUE,2.4,' stroke-dasharray="7 5"')+line(A.X(a-2),A.Y(y0-2*s),A.X(a+2),A.Y(y0+2*s),ORG,3)+A.curva(k,YEL,3.4))+punto(A.X(x0),A.Y(k(x0)),6,'#fff',' stroke="#000" stroke-width="2"')+A.clip([a,b].map(x=>punto(A.X(x),A.Y(k(x)),7,ORG,' stroke="#000" stroke-width="2"')).join(''))+line(A.X(a),A.Y(-3)-6,A.X(b),A.Y(-3)-6,ORG,3)+lbl((A.X(a)+A.X(b))/2,A.Y(-3)-14,c?'2δ':'δ',ORG,{s:15,w:600});
      o.innerHTML='Secant '+num(f2(s))+', tangent '+num(f2(t))+'. Error: '+num(Math.abs(s-t).toFixed(2))+'.<br>'+(c?'One point on each side: the curvature pulls the two ends the same way, and most of the error cancels.':'Both points on the same side: the curve bends away.');if(u)m(Math.abs(d-.2)<.005&&Math.abs(s-t)<5)}
    draw();
  })();
  /* the error against delta */
  (function(){
    const h=$('#c18err'),x0=1.2;let e=2;const ER=Array.from({length:17},(_,q)=>{const d=10**-q;return [Math.abs((k(x0+d)-k(x0))/d-dk(x0)),Math.abs((k(x0+d)-k(x0-d))/(2*d)-dk(x0)),Math.abs((g(x0+d)-2*g(x0)+g(x0-d))/d/d-ddg(x0))]}),C=[RED,TEAL,PUR],NM=['forward','centred','second derivative'];let on=[1,1,0];const A=assi({W:640,H:340,x:[0,16],y:[-11,4],l:66,b:46}),svg=tela(640,340,'Error of three numerical derivatives against delta','40rem'),o=out(),bs=NM.map((t,i)=>{const b=btn(t,true);b.onclick=()=>{on[i]=on[i]?0:1;draw(1)};return b});const vinti=new Set();
    h.append(group('Show',bs),svg,cur('δ',0,16,1,e,v=>{e=v;draw(1)},v=>p10(v)),o);const m=missione(h,'fondo','Find the best δ for the forward difference, and the best one for the centred.');
    function draw(u){bs.forEach((b,i)=>press(b,!!on[i]));let s=A.base([0,2,4,6,8,10,12,14,16].map(v=>[v,p10(v)]),[-10,-8,-6,-4,-2,0,2,4].map(v=>[v,v>0?'10'+SUP[v]:p10(-v)]),'δ, smaller and smaller','error');ER[0].forEach((_,i)=>{if(!on[i])return;const P=ER.map((r,q)=>[q,Math.log10(Math.max(r[i],1e-12))]);s+=A.clip(A.poli(P,C[i],3))+P.map(p=>p[1]<4?punto(A.X(p[0]),A.Y(p[1]),p[0]===e?7:3.6,C[i],p[0]===e?' stroke="#fff" stroke-width="2"':''):'').join('')});s+=line(A.X(e),14,A.X(e),A.Y(-11),'#777',1.4,' stroke-dasharray="4 5"');svg.innerHTML=s;[0,1].forEach(i=>{const b=ER.map(r=>r[i]).indexOf(Math.min(...ER.map(r=>r[i])));if(u&&e===b)vinti.add(i)});const best=i=>ER[e][i]===Math.min(...ER.map(r=>r[i]));
      o.innerHTML='δ = '+p10(e)+'. '+[0,1,2].filter(i=>on[i]).map(i=>NM[i]+': '+kol(C[i],sci(ER[e][i]))+(best(i)?' '+bene('(best)'):'')).join(', ')+'.<br>'+(on[2]&&(e===8||e===9)?'The first derivative is still good; the second is already garbage.':e<4?'The secant is still far from the tangent.':e>9?'Mostly rounding noise.':'Close to the best compromise.');if(u)m(vinti.size===2)}
    draw();
  })();
  /* closures: what does it print? */
  (function(){
    const h=$('#c18clos');let m;const K=[['f = lambda x: x**2\ndf = lambda x: grad(f, x)\nprint(round(df(3), 3))',['9','6.0','an error'],1,'<code>df</code> has one argument; <code>f</code> was filled in when it was created. The slope of x² at 3 is 6.'],
      ['def make(a):\n    return lambda x: a * x\n\ntwice = make(2)\nten = make(10)\nprint(twice(4), ten(4))',['8 40','40 40','8 8'],0,'Each call of <code>make</code> creates its own <code>a</code>. Each function carries its own.'],
      ['a = 2\nf = lambda x: a * x\na = 10\nprint(f(3))',['6','30','an error'],1,'The closure remembers the variable <code>a</code>, not the 2. When it is called, <code>a</code> is worth 10.'],
      ['fs = []\nfor n in [1, 2, 3]:\n    fs.append(lambda x: n * x)\nprint(fs[0](10), fs[1](10))',['10 20','30 30','10 10'],1,'All three functions look at the same variable <code>n</code>, and after the loop <code>n</code> is 3.']];let i=0,ok=0,ans=null;const hd=el('div','pick'),box=el('div'),o=out(),nx=pieno('Next'),r=el('div','ctl');box.style.cssText='width:100%;max-width:30rem';h.append(hd,box,r,riga(nx),o);nx.onclick=()=>{if(i<3)i++;else{i=0;ok=0}ans=null;draw()};
    function draw(u){const [src,op,a,why]=K[i];hd.textContent='Program '+(i+1)+' of 4: what does it print?';box.innerHTML='';codice(box,src);r.innerHTML='';op.forEach((t,q)=>{const b=btn(t,true);b.disabled=ans!==null;press(b,ans===q);b.onclick=()=>{ans=q;if(q===a)ok++;draw(1)};r.append(b)});nx.parentNode.hidden=ans===null;nx.textContent=i<3?'Next':'Again from the first';o.innerHTML=ans===null?'Read it as Python would.':(ans===a?bene('Right')+'. ':male('No')+', it prints '+op[a]+'. ')+why;if(u)m(i===3&&ok===4)}
    m=missione(h,'zaino','Four out of four.');draw();
  })();
  /* stopping criterion */
  (function(){
    const h=$('#c18conv');let e=6,M=1000;const T=[],X=[.3];{let x=.3;for(let q=0;q<1000;q++){const p=-(k(x+1e-6)-k(x-1e-6))/2e-6;T.push(Math.abs(p));x+=.1*p;X.push(x);if(Math.abs(p)<1e-9)break}}const A=assi({W:640,H:320,x:[0,360],y:[-9,1],l:60,b:46}),svg=tela(640,320,'Absolute slope at each iteration on a logarithmic scale','40rem'),o=out();h.append(svg,cur('threshold ε',1,8,1,e,v=>{e=v;draw(1)},v=>p10(v)),cur('max_iters',20,340,20,340,v=>{M=v;draw(1)}),o);M=340;const m=missione(h,'basta','Choose a threshold that stops within 100 iterations, with x correct to two decimals.');
    function draw(u){const n=T.findIndex(v=>v<10**-e)+1,stop=n>0&&n<=M?n:M,conv=n>0&&n<=M;let s=A.base([0,50,100,150,200,250,300,350],[0,-2,-4,-6,-8].map(v=>[v,p10(-v)]),'iteration','slope')+line(A.X(0),A.Y(-e),A.X(360),A.Y(-e),ORG,2.4,' stroke-dasharray="7 5"')+lbl(A.X(352),A.Y(-e)-8,'ε',ORG,{s:16,w:600});const L=T.map((v,i)=>[i+1,Math.log10(v)]);s+=A.clip(A.poli(L.slice(stop),'#4d5a61',2)+A.poli(L.slice(0,stop),BLUE,3.2))+line(A.X(M),14,A.X(M),A.Y(-9),RED,2,' stroke-dasharray="3 5"')+tx(A.X(M)-6,28,'max_iters',{s:13,f:RED,a:'end'})+punto(A.X(stop),A.Y(clamp(Math.log10(T[Math.min(stop,T.length)-1]),-9,1)),7,conv?GRN:RED,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const x=X[Math.min(stop,X.length-1)],ok=Math.abs(x-.75233)<.005;
      o.innerHTML=(conv?'Stops at iteration '+num(stop)+' with '+cod('converged = True'):male('Runs out of iterations')+' at '+num(stop)+': '+cod('converged = False'))+'.<br>x = '+num(x.toFixed(5))+', true minimum 0.75233.'+(ok?'':' Not correct to two decimals.');if(u)m(conv&&stop<=100&&ok)}
    draw();
  })();
  /* Newton */
  (function(){
    const h=$('#c18newton');let x0=1.5,T,pl;const A=assi({W:640,H:350,x:[-4.6,2.6],y:[-10,40],l:46,b:40}),svg=tela(640,350,'Newton steps on the curve','40rem'),o=out(),traj=()=>{T=[x0];let x=x0;for(let i=0;i<30&&Math.abs(dg(x))>1e-6;i++){x-=dg(x)/ddg(x);T.push(x);if(Math.abs(x)>50)break}};traj();h.append(svg,cur('start',-4.5,2.5,.1,x0,v=>{x0=v;traj();pl.reset(T.length-1);draw(0,1)},f1));let m=()=>{};
    const draw=(q,u)=>{const x=T[q],a=ddg(x),P=z=>g(x)+dg(x)*(z-x)+.5*a*(z-x)**2,nx=T[q+1];let s=A.base([-4,-3,-2,-1,0,1,2],[0,10,20,30,40],'x','')+A.clip(A.curva(P,PUR,2.4,' stroke-dasharray="8 5"')+A.curva(g,YEL,3.2));if(nx!==undefined)s+=A.clip(punto(A.X(nx),A.Y(P(nx)),6,PUR)+line(A.X(nx),A.Y(P(nx)),A.X(nx),A.Y(g(nx)),'#888',1.5,' stroke-dasharray="3 4"')+punto(A.X(nx),A.Y(g(nx)),6,'none',' stroke="'+PINK+'" stroke-width="2.4"'));T.slice(0,q).forEach(v=>{s+=A.clip(punto(A.X(v),A.Y(g(v)),4,'#e6a8dd'))});s+=A.clip(punto(A.X(x),A.Y(g(x)),8,PINK,' stroke="#000" stroke-width="2"'));svg.innerHTML=s;const fin=q===T.length-1,top=fin&&ddg(x)<0;
      o.innerHTML='Iteration '+num(q)+': x = '+num(x.toFixed(4).replace('-','−'))+', slope '+num(Math.abs(dg(x))<1e-5?'0':f2(dg(x)))+', curvature '+num(f1(a))+'.<br>'+(fin?(top?male('A maximum')+': the slope is zero, but it is the top of the hill.':bene('A minimum')+', in '+q+(q===1?' iteration.':' iterations.')):a>0?'The parabola opens upwards: its vertex is lower.':'The parabola opens downwards: its vertex is a maximum.');if(u)m(top&&q>0)};
    pl=passi(h,T.length-1,draw,{ms:1300});h.append(o);m=missione(h,'cima','Choose a start from which Newton ends on the top of the hill, and follow it there.');draw(0);
  })();
  /* convexity */
  (function(){
    const h=$('#c18conv2');let q=0,a=-1.6,b=1.4;const F=[[x=>.9*x*x+.4*x+1,[-1,9],'a parabola'],[g,[-8,22],'the lecture\'s g']];const svg=tela(640,320,'A curve and a chord','40rem'),o=out();h.append(scelta('Function',F.map((f,i)=>[i,f[2]]),0,v=>{q=v;draw(1)}),svg,cur('first point',-3.4,1.6,.1,a,v=>{a=v;draw(1)},f1),cur('second point',-3.4,1.6,.1,b,v=>{b=v;draw(1)},f1),o);const m=missione(h,'corde','Find a chord that goes below the curve.');
    function draw(u){const [f,Y]=F[q],A=assi({W:640,H:320,x:[-3.6,1.8],y:Y,l:46,b:40}),l=Math.min(a,b),r=Math.max(a,b),C=x=>f(l)+(f(r)-f(l))*(x-l)/((r-l)||1);let sotto=false;const seg=[];for(let i=1;i<100&&r>l;i++){const x=l+(r-l)*i/100;if(C(x)<f(x)-1e-9){sotto=true;seg.push(x)}}let s=A.base([-3,-2,-1,0,1],q?[0,10,20]:[0,4,8],'x','')+A.clip(A.curva(f,YEL,3.2)+line(A.X(l),A.Y(f(l)),A.X(r),A.Y(f(r)),GRN,3)+(seg.length?line(A.X(seg[0]),A.Y(C(seg[0])),A.X(seg[seg.length-1]),A.Y(C(seg[seg.length-1])),RED,4.6):''))+[a,b].map(x=>A.clip(punto(A.X(x),A.Y(f(x)),7,'#fff',' stroke="#000" stroke-width="2"'))).join('');svg.innerHTML=s;
      o.innerHTML=a===b?'Two different points, please.':sotto?male('Part of the chord is below the curve')+': this function is not convex.':q?'This chord stays above. One is not enough: it must hold for all.':bene('Always above')+', whatever points you choose: a parabola that opens upwards is convex.';if(u)m(sotto)}
    draw();
  })();
};
/* challenge: match outputs and lines */
LAB[18]=function(){
  const h=$('#lab18'),win=sfida(h,'colpevole','match all five without a mistake'),V=[['(f(x+d) - f(x-d)) / (2*d)','6.0','Right: difference over the whole distance, 2d.'],['(f(x+d) - f(x-d)) / 2*d','6e-06','Without brackets Python divides by 2 and then <em>multiplies</em> by d: 0.012 / 2 × 0.001.'],['(f(x+d) - f(x-d)) / d','12.0','The two points are 2d apart, not d: the slope is doubled.'],['f(x+d) - f(x-d) / (2*d)','-4487.99','Division comes first: f(x−d) alone is divided by 0.002, and then subtracted.'],['(f(x+d) - f(x)) / d','6.001','The forward difference: right idea, larger error. The error is exactly d for x².']];let ord,i,err,fatte,msg;const hd=el('div','pick'),big=el('div','eq'),r=el('div','ctl'),o=out(),z=btn('Shuffle and start again');r.style.flexDirection='column';
  const zero=()=>{ord=mescola([0,1,2,3,4],Math.random);i=0;err=0;fatte=[];msg='';draw()};z.onclick=zero;h.append(hd,big,r,riga(z),o);
  function draw(){const fin=i>=5;hd.textContent=fin?'Finished':'Output '+(i+1)+' of 5. The program printed:';big.innerHTML=fin?'':'<span style="font:600 1.7rem/1.4 ui-monospace,Menlo,Consolas,monospace;color:#fff">'+V[ord[i]][1]+'</span>';r.innerHTML='';V.forEach((v,k)=>{const b=btn('',true);b.innerHTML='<code style="font-size:.92rem">'+v[0]+'</code>';b.disabled=fatte.includes(k)||fin;press(b,fatte.includes(k));b.onclick=()=>{if(k===ord[i]){fatte.push(k);msg=bene('Yes.')+' '+v[2];i++;if(i===5&&!err){win();msg+='<br>'+bene('Five out of five.')}else if(i===5)msg+='<br>Mistakes: '+err+'. Shuffle for the star.'}else{err++;msg=male('No')+': that line would print '+v[1]+'.'}draw()};r.append(b)});o.innerHTML=msg||'Which line produced it?'}
  zero();
};
EX['18a']=()=>({q:'Estimate the derivative of \\(\\ff(x) = x^2\\) at \\(x = 3\\) with \\(\\dl = 0.1\\), first with the forward difference, then with the centred one.',f:[{l:'forward',a:6.1,t:.001},{l:'centred',a:6,t:.001}],
  h:'\\(3.1^2 = 9.61\\) and \\(2.9^2 = 8.41\\).',s:'Forward: \\((9.61 - 9)/0.1 = 6.1\\). Centred: \\((9.61 - 8.41)/0.2 = 6\\). For a parabola the centred difference is exact.'});
EX['18b']=()=>({q:'Estimate the second derivative of \\(x^3\\) at 2 with three evaluations and \\(\\dl = 0.5\\). Then: Newton\'s method on \\(2x^2 - 8x\\), from \\(x = 5\\). Where does the first step land?',f:[{l:'second derivative',a:12,t:.01},{l:'Newton',a:2,t:.001}],
  h:'\\(2.5^3 = 15.625\\), \\(1.5^3 = 3.375\\). For Newton you need the slope and the curvature at 5.',s:'\\((15.625 - 16 + 3.375)/0.25 = 12\\). For Newton: slope \\(4 \\cdot 5 - 8 = 12\\), curvature 4, so \\(5 - 12/4 = 2\\), the exact minimum: on a parabola one step is enough.'});
QZ['18a']=()=>[{q:'With \\(\\dl = 0.1\\) the forward error is 0.2 and the centred error is 0.05. What do you expect with \\(\\dl = 0.01\\)?',o:['0.02 and 0.005','0.2 and 0.05','0.002 and 0.0005','0.02 and 0.0005'],a:3,e:'The first is proportional to \\(\\dl\\): ten times smaller. The second to \\(\\dl^2\\): a hundred times smaller.',h:'By what factor does \\(\\dl^2\\) shrink?'}];
QZ['18b']=()=>[{q:'What is a closure, and which syntax creates one on the fly?',o:['A function that never ends, because it calls itself; <code>while True</code>','A function that carries with it variables from where it was defined; <code>lambda</code>','A class with a single method and no attributes; <code>class</code>','An independent copy of an existing function; <code>deepcopy</code>'],a:1,e:'<code>lambda x: grad(f, x)</code> uses <code>f</code>, which is not among its arguments. A theory question of the past exams.',h:'Where does a function find a variable that is not among its arguments?'}];
QZ['18c']=()=>[{q:'At the current point \\(\\df = 6\\) and \\(\\ddf = -3\\). Where does Newton\'s method go?',o:['To the left by 2, downhill','To the right by 2, uphill','It stops: the slope is not 0','To the left by 18, downhill'],a:1,e:'\\(x - 6/(-3) = x + 2\\). The slope is positive, so the right is uphill: with negative curvature Newton looks for a maximum.',h:'Mind the two signs.'}];
QZ['18']=()=>[
  {q:'With \\(\\dl = 10^{-15}\\) the numerical derivative is almost random. Why?',o:['Because the computer rounds \\(\\dl\\) to zero, so it divides zero by zero and the result has no meaning','Because the secant is still too far from the tangent, and the error grows when \\(\\dl\\) gets smaller','Because the two values of the function agree in nearly all the digits kept, and the difference is mostly rounding','Because Python keeps its decimal numbers in 32 bits, which is about 7 digits'],a:2,e:'About 16 digits are stored. If the first 15 are equal, the subtraction leaves one, and dividing by \\(\\dl\\) magnifies its error.',h:'How many digits does the computer keep for each of the two values?'},
  {q:'In the signature, <code>grad_f=None</code>. What does the function do if you do not pass a derivative?',o:['It builds one with a closure that calls the numerical derivative of <code>f</code>','It raises an exception, because the argument is required','It does a random walk, and keeps the moves that lower the cost','It assumes that the derivative is zero, so it stops at the start'],a:0,e:'<code>None</code> is the signal "not provided", as for the memo in lesson 13. It is convenient, and costs two evaluations of <code>f</code> per iteration.',h:'What are the first two lines of the function?'},
  {q:'A run returns <code>converged = False</code>. What do you know?',o:['The function has no minimum, or it goes down for ever','The result is wrong, and the run must be thrown away','The derivative was computed with a \\(\\dl\\) that is too small','The iterations finished before the slope fell below the threshold'],a:3,e:'It may be close or far from the minimum, or it may be exploding: look at the trajectory, then change \\(\\al\\) or the number of iterations.',h:'In which case does the loop end without <code>break</code>?'},
  {q:'On the logarithmic plot the slope decreases along a straight line. After 50 iterations it is \\(10^{-2}\\), after 100 \\(10^{-3}\\). When does it reach \\(10^{-6}\\)?',o:['About iteration 200','About iteration 1,000','About iteration 250','Never'],a:2,e:'One digit every 50 iterations: three more digits, 150 more iterations.',h:'How many iterations does each digit cost?'},
  {q:'A function is convex and gradient descent has found a point with zero slope. What is it?',o:['Certainly the global minimum','A local minimum, maybe not the best','A maximum or a minimum','It cannot be said'],a:0,e:'In a convex function there are no other valleys. That is why convex problems are considered easy.',h:'Can there be a hill between two valleys if every chord stays above the curve?'}
];
})();

/* Lesson 19: gradient, contour plots, gradient descent in two dimensions */
(function(){
STELLE[19]=['manopole','quota','piatta','mezza','interi','rapida','chiocciola','sfida|cp|senzamappa'];
const g=(x,y)=>x*x+4*y*y-2*x*y+3*x-y-1,G=(x,y)=>[2*x-2*y+3,8*y-2*x-1],XM=[-11/6,-1/3],GM=g(...XM);
const LIV=[-3.4,-3,-2,0,3,7,12,18,26,36,48];
const M19=o=>mappaQ(Object.assign({f:g,liv:LIV},o));
const P2=v=>'('+v.map(q=>f2(q)).join(', ')+')';
INIT[19]=function(){
  codeHL($('#lezione-19'));
  /* a horizontal cut makes a contour line */
  (function(){
    const h=$('#c19cut');let z=12;const l1=5-Math.sqrt(13),l2=5+Math.sqrt(13),v1=(()=>{const a=2,b=2-l1,n=Math.hypot(a,b);return [a/n,b/n]})(),v2=[-v1[1],v1[0]],giro=(z,n=90)=>{const e=z-GM;if(e<=0)return [];return Array.from({length:n+1},(_,k)=>{const t=2*Math.PI*k/n,p=Math.sqrt(2*e/l1)*Math.cos(t),q=Math.sqrt(2*e/l2)*Math.sin(t);return [XM[0]+p*v1[0]+q*v2[0],XM[1]+p*v1[1]+q*v2[1]]})},XR=[-3.5,2],YR=[-2.5,2],dentro=p=>p[0]>=XR[0]&&p[0]<=XR[1]&&p[1]>=YR[0]&&p[1]<=YR[1],visti=[],box=el('div'),svg=tela(330,300,'The cut seen from above','20rem'),o=out();box.style.width='100%';affianca(h,[box],[svg]);
    const S=superficie(box,{f:g,xr:XR,yr:YR,zr:[-4,47],n:26,cw:420,ch:360,az:.6,el:.5,label:'The surface cut by a horizontal plane',col:t=>sfuma('#123f4e','#b9ad4a',Math.pow(t,.6)),over:(c,P)=>{c.beginPath();[[XR[0],YR[0]],[XR[1],YR[0]],[XR[1],YR[1]],[XR[0],YR[1]]].forEach((q,i)=>{const p=P(q[0],q[1],z);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath();c.fillStyle='rgba(255,255,255,.13)';c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2;c.stroke();c.beginPath();let giu=false;giro(z,240).forEach(q=>{if(!dentro(q)){giu=false;return}const p=P(q[0],q[1],z);giu?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);giu=true});c.strokeStyle='#ffd43b';c.lineWidth=3.2;c.stroke()}});
    const M=M19({x:34,y:12,w:282,h:282*4.5/5.5,xr:XR,yr:YR,liv:[]});h.append(cur('height of the cut',-3.5,40,.5,z,v=>{z=v;const k=Math.round(v/4)*4;if(!visti.includes(k)&&k>GM)visti.push(k);S.draw();draw(1)},f1),o);const m=missione(h,'quota','Lower the plane until the cut shrinks almost to a point.');
    function draw(u){const via=(L,c,w)=>{let d='',on=false;L.forEach(p=>{if(!dentro(p)){on=false;return}d+=(on?'L':'M')+M.X(p[0]).toFixed(1)+' '+M.Y(p[1]).toFixed(1);on=true});return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'};svg.innerHTML=M.fondo+M.assi([-3,-2,-1,0,1,2],[-2,-1,0,1,2])+visti.map(k=>via(giro(k,200),sfuma('#2f8fa6','#9d9440',clamp((k+4)/44,0,1)),1.6)).join('')+via(giro(z,240),YEL,3.2);
      o.innerHTML='Height '+num(f1(z))+'.<br>'+(z<=-3.3?bene('Almost a point')+': the minimum is at height −3.58.':visti.length>4?'The map is taking shape: where the lines are close together, the ground is steep.':'Move the plane: every cut leaves its line on the map.');if(u)m(z<=-3.3)}
    draw();
  })();
  /* two knobs */
  (function(){
    const h=$('#c19knobs');let x=1.5,y=1.5;const tr=[[1.5,1.5]],o=out();const S=superficie(h,{f:g,xr:[-3.5,2],yr:[-2.5,2],zr:[-4,47],n:30,cw:560,ch:340,az:.6,el:.62,label:'Surface of the cost with a ball',col:t=>sfuma('#123f4e','#ffe45e',Math.pow(t,.6)),over:(c,P)=>{c.beginPath();tr.forEach(([a,b],i)=>{const p=P(a,b,g(a,b)+.4);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.strokeStyle='#ff862f';c.lineWidth=2.5;c.stroke();const p=P(x,y,g(x,y)+1.2);c.beginPath();c.arc(p[0],p[1],8,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=2;c.strokeStyle='#000';c.stroke()}});
    const mu=()=>{const l=tr[tr.length-1];if(l[0]!==x||l[1]!==y)tr.push([x,y]);S.draw();draw(1)};h.append(cur('first knob, x0',-3.5,2,.1,x,v=>{x=v;mu()},f1),cur('second knob, x1',-2.5,2,.1,y,v=>{y=v;mu()},f1),o);const m=missione(h,'manopole','Bring the cost below −3.5.');
    function draw(u){const v=g(x,y);o.innerHTML='Cost at ('+f1(x)+', '+f1(y)+'): '+num(f2(v))+'.<br>'+(v<-3.5?bene('Almost at the bottom')+', which is −3.58.':tr.length<3?'Move one knob until it no longer helps, then the other.':'Go back to the first knob: its best position has moved.');if(u)m(v<-3.5)}
    draw();
  })();
  /* slices */
  (function(){
    const h=$('#c19slice');let x=1,y=1.4;const M=M19({w:310,h:310,x:30}),svg=tela(680,360,'Contour map with a point and the two slices through it','43rem'),o=out();h.append(svg,o);trascina(svg,M,(a,b)=>{x=Math.round(a*20)/20;y=Math.round(b*20)/20;draw(1)});const m=missione(h,'piatta','Find a point where the first component of the gradient is 0 and the second is not.');
    function draw(u){const [gx,gy]=G(x,y);let s=M.fondo+M.assi([-3,-2,-1,0,1,2,3],[-3,-2,-1,0,1,2,3])+line(M.X(-3.5),M.Y(y),M.X(3),M.Y(y),TEAL,2,' stroke-dasharray="6 5"')+line(M.X(x),M.Y(-3),M.X(x),M.Y(3.5),ORG,2,' stroke-dasharray="6 5"')+punto(M.X(x),M.Y(y),8,'#fff',' stroke="#000" stroke-width="2"');const sl=(yy,f,r,c,at,d,t)=>{const A=assi({W:300,H:158,x:r,y:[-6,46],l:14,r:8,t:10,b:20}),L=.9;return '<g transform="translate(372,'+yy+')">'+A.base([-3,-2,-1,0,1,2,3],[],'','',false)+A.clip(A.curva(f,c,2.8)+line(A.X(at-L),A.Y(f(at)-d*L),A.X(at+L),A.Y(f(at)+d*L),'#fff',2.6))+punto(A.X(at),A.Y(f(at)),5.5,'#fff')+tx(150,20,t+' = '+f2(d),{s:15,f:c,w:600})+'</g>'};s+=sl(8,v=>g(v,y),[-3.5,3],TEAL,x,gx,'slope along x0')+sl(182,v=>g(x,v),[-3,3.5],ORG,y,gy,'slope along x1');svg.innerHTML=s;
      const z=Math.hypot(gx,gy);o.innerHTML='At '+P2([x,y])+' the gradient is ('+kol(TEAL,f2(gx))+', '+kol(ORG,f2(gy))+').<br>'+(z<.25?bene('Both slices are flat')+': this is the minimum.':Math.abs(gx)<.03?'The first slice is flat, the second is not: only the second knob helps now.':Math.abs(gy)<.03?'The second slice is flat, the first is not: only the first knob helps now.':'Both knobs matter here.');if(u)m(Math.abs(gx)<.03&&Math.abs(gy)>.5)}
    draw();
  })();
  /* directions of descent */
  (function(){
    const h=$('#c19dir');let an=20;const x=.6,y=1.1,M=M19({w:330,h:330,x:26,xr:[-1.6,2.8],yr:[-1.1,3.3],liv:[-2,-1,0,2,4,6,8,10,13,16,20,25,30]}),svg=tela(680,372,'Contour map with a point, the gradient and a direction to turn','43rem'),o=out(),[gx,gy]=G(x,y),N=Math.hypot(gx,gy),ag=Math.atan2(gy,gx);h.append(legend([[BLUE,'gradient'],[ORG,'your direction p']]),svg,cur('direction p',0,355,5,an,v=>{an=v;draw(1)},v=>v+'°'),o);const m=missione(h,'mezza','Find a direction that goes down about half as fast as the steepest one.');
    function draw(u){const a=an*Math.PI/180,p=[Math.cos(a),Math.sin(a)],sc=gx*p[0]+gy*p[1],q=-sc/N,cx=M.X(x),cy=M.Y(y),R=120;const arc=(b,c)=>{const e=k=>(cx+R*Math.cos(b+k)).toFixed(1)+' '+(cy-R*Math.sin(b+k)).toFixed(1);return '<path d="M'+cx+' '+cy+'L'+e(-Math.PI/2)+'A'+R+' '+R+' 0 0 0 '+e(Math.PI/2)+'Z" fill="'+c+'" fill-opacity=".17"/>'};let s=M.fondo+M.clip(arc(ag+Math.PI,GRN)+arc(ag,RED)+freccia(cx,cy,cx+gx/N*105,cy-gy/N*105,{c:BLUE,w:4,cap:1})+freccia(cx,cy,cx+p[0]*105,cy-p[1]*105,{c:ORG,w:5,cap:1}))+punto(cx,cy,7,'#fff',' stroke="#000" stroke-width="2"');
      const bx=420,bw=220;s+=tx(bx,120,'change of cost along p',{s:14.5,f:GRAY,a:'start'})+rect(bx,134,bw,22,'#161616','#666',' rx="5"')+line(bx+bw/2,128,bx+bw/2,162,'#999',1.4)+rect(q>0?bx+bw/2:bx+bw/2+q*bw/2,134,Math.abs(q)*bw/2,22,q>0?GRN:RED,null,' fill-opacity=".85"')+tx(bx,182,'up',{s:13.5,f:RED,a:'start'})+tx(bx+bw,182,'down',{s:13.5,f:GRN,a:'end'})+tx(bx,226,'⟨∇g, p⟩ = '+f1(sc),{s:18,f:'#fff',a:'start',w:600});svg.innerHTML=s;const th=Math.acos(clamp(sc/N,-1,1))*180/Math.PI;
      o.innerHTML='Angle with the gradient: '+num(th.toFixed(0)+'°')+'. '+(q>.02?bene('Goes down')+' at '+num((100*q).toFixed(0)+'%')+' of the steepest descent.':q<-.02?male('Goes up.'):'Along the contour: the height does not change.');if(u)m(Math.abs(q-.5)<.045)}
    draw();
  })();
  /* numerical gradient in place */
  (function(){
    const h=$('#c19num');let int=0;const run=it=>{const S=[],x=[1,2],gr=[0,0],D=.001,F=v=>g(v[0],v[1]),set=(i,v)=>{x[i]=it?Math.trunc(v):v};const sn=(l,f,o)=>S.push(Object.assign({l,f,x:x.slice(),g:gr.slice()},o));sn([1,2],'x = '+(it?'[1, 2], integers':'[1., 2.]')+'. The gradient is still empty.');for(let i=0;i<2;i++){const xi=x[i];sn([4],'Remember the original value of x['+i+'], '+xi+'.',{i,xi});set(i,xi+D);const fp=F(x);sn([5,6],'Write '+(xi+D)+' in x['+i+']'+(it?': the array holds integers, so it becomes '+x[i]+'.':' and evaluate: f_plus = '+fp.toFixed(6)+'.'),{i,xi,fp,mal:it});set(i,xi-D);const fm=F(x);sn([7,8],'Write '+(xi-D).toFixed(3)+': '+(it?'it becomes '+x[i]+'.':'f_minus = '+fm.toFixed(6)+'.'),{i,xi,fp,fm,mal:it});gr[i]=(fp-fm)/(2*D);sn([9,10],'g['+i+'] = ('+fp.toFixed(6)+' − '+fm.toFixed(6)+') / 0.002 = '+num(fe(gr[i],3))+'.',{i,xi,fp,fm});set(i,xi);sn([11],'Put '+xi+' back.',{i})}sn([12],it?male('The gradient would be ('+gr.map(v=>fe(v,1)).join(', ')+')')+'. The true one is (1, 13).':bene('The gradient is (1, 13)')+', after four evaluations of the function.',{fin:1});return S};
    const SS=[run(0),run(1)],svg=tela(330,200,'The arrays x and g','20rem'),cd=codice(null,'def grad(f, x, delta=1e-6):\n    N = len(x)\n    g = np.zeros(N)\n    for i in range(N):\n        xi = x[i]\n        x[i] = xi + delta\n        f_plus = f(x)\n        x[i] = xi - delta\n        f_minus = f(x)\n        g[i] = ((f_plus - f_minus)\n                / (2 * delta))\n        x[i] = xi\n    return g'),o=out();h.append(scelta('The starting point is',[[0,'np.array([1., 2.])'],[1,'np.array([1, 2])']],0,v=>{int=v;pl.reset(SS[v].length-1)}));affianca(h,[svg],[cd.el]).classList.add('largo2');let m=()=>{};
    const pl=passi(h,SS[0].length-1,(k,u)=>{const q=SS[int][k];cd.hl(q.l,q.mal?'r':q.fin&&!int?'g':'');svg.innerHTML=tab(84,40,[q.x.map(v=>int?v:v===Math.round(v)?v+'.0':v.toFixed(3))],{cw:104,ch:48,s:19,rows:['x'],cols:[0,1],fmt:v=>v,st:(a,b)=>b===q.i?(q.mal?RED:ORG):null,sw:(a,b)=>b===q.i?3:1,fill:(a,b)=>b===q.i?(q.mal?RBG:OBG):null})+tab(84,122,[q.g.map(v=>fe(v,3))],{cw:104,ch:48,s:19,rows:['g'],fmt:v=>v,fc:()=>BLUE});o.innerHTML=q.f;if(u)m(int===1&&!!q.fin)},{ms:1500});h.append(o);m=missione(h,'interi','Find the starting point for which the gradient comes out wrong, and run it to the end.');
  })();
  /* descent on the map */
  (function(){
    const h=$('#c19gd');let s0=[.1,2.3],a=.05,T,pl;const M=M19({w:350,h:350,x:28}),svg=tela(680,392,'Trajectory of gradient descent on the contour map','43rem'),o=out(),traj=()=>{T=[s0.slice()];let [x,y]=s0;for(let k=0;k<200;k++){const [p,q]=G(x,y);if(Math.hypot(p,q)<.01)break;x-=a*p;y-=a*q;T.push([x,y]);if(Math.hypot(x,y)>1e5)break}};traj();h.append(svg);trascina(svg,M,(x,y)=>{s0=[+x.toFixed(1),+y.toFixed(1)];traj();pl.reset(T.length-1);pl.go(T.length-1,true)});const bk=btn('Start of the lecture',true);bk.onclick=()=>{s0=[.1,2.3];traj();pl.reset(T.length-1);pl.go(T.length-1,true)};h.append(cur('step size α',.01,.26,.01,a,v=>{a=v;traj();pl.reset(T.length-1);pl.go(T.length-1,true)},v=>v.toFixed(2)),riga(bk));let m=()=>{};const A=assi({W:270,H:200,x:[0,60],y:[-2,2],l:44,b:38});
    const draw=(k,u)=>{const [x,y]=T[k],[p,q]=G(x,y),N=Math.hypot(p,q),V=T.slice(0,k+1);let s=M.fondo+M.assi([-3,-2,-1,0,1,2,3],[-3,-2,-1,0,1,2,3])+M.clip('<path d="'+V.map((v,i)=>(i?'L':'M')+clamp(M.X(v[0]),-2e3,3e3).toFixed(1)+' '+clamp(M.Y(v[1]),-2e3,3e3).toFixed(1)).join('')+'" fill="none" stroke="'+PINK+'" stroke-width="2.4"/>'+V.map((v,i)=>punto(clamp(M.X(v[0]),-2e3,3e3),clamp(M.Y(v[1]),-2e3,3e3),i===k?7:3.4,i===k?'#fff':PINK,i===k?' stroke="#000" stroke-width="2"':'')).join('')+punto(M.X(XM[0]),M.Y(XM[1]),5,'none',' stroke="'+GRN+'" stroke-width="2.4"'));s+='<g transform="translate(396,80)">'+A.base([0,20,40,60],[[-2,'0.01'],[0,'1'],[2,'100']],'iteration','')+A.clip(A.poli(V.map((v,i)=>[i,Math.log10(Math.max(1e-3,Math.hypot(...G(...v))))]),BLUE,2.8))+tx(150,2,'norm of the gradient',{s:14,f:BLUE})+'</g>';svg.innerHTML=s;const bad=Math.hypot(x,y)>50;
      o.innerHTML='Iteration '+num(k)+': '+(bad?male('it ran away'):'x = '+P2([x,y])+', norm of the gradient '+num(N<.01?'below 0.01':N.toFixed(2)))+'.<br>'+(bad?'The step was too long for the steep side of the valley.':N<.01?bene('Arrived')+' at (−11/6, −1/3) after '+k+' iterations.':'From (' +s0.join(', ').replace(/-/g,'−')+') with α = '+a.toFixed(2)+'.');if(u)m(N<.01&&k<=25&&s0[0]===.1&&s0[1]===2.3)};
    pl=passi(h,T.length-1,draw,{ms:170});h.append(o);m=missione(h,'rapida','From the start of the lecture, (0.1, 2.3), arrive in at most 25 iterations.');draw(0);pl.go(30);
  })();
  /* chain rule: @ and * */
  (function(){
    const h=$('#c19chain');let op=1;const X=[1,2],h0=Math.exp(.01*X[0]**2-.005*X[0]*(X[1]-.1)),h1=Math.exp(.01*X[1]**2-.005*X[1]+.3),J=[[h0*(.02*X[0]-.005*(X[1]-.1)),h0*(-.005*X[0])],[0,h1*(.02*X[1]-.005)]],gg=G(h0,h1),JT=[[J[0][0],J[1][0]],[J[0][1],J[1][1]]],V=JT.map(r=>r[0]*gg[0]+r[1]*gg[1]),B=JT.map(r=>r.map((v,j)=>v*gg[j]));const svg=tela(680,230,'The transposed Jacobian times the gradient','43rem'),o=out();h.append(scelta('Operator',[[1,'gh.T @ gg'],[0,'gh.T * gg']],1,v=>{op=v;draw(1)}),svg,o);const m=missione(h,'chiocciola','Find the operator that returns something that cannot be a gradient.');
    function draw(u){const O={cw:92,ch:50,s:16.5,fmt:v=>fe(v,4)};let s=tab(30,70,JT,Object.assign({},O,{title:'gh.T',tm:1,fc:()=>BLUE}))+tx(242,126,op?'@':'*',{s:26,f:'#fff',w:700})+(op?tab(268,70,gg.map(v=>[v]),Object.assign({},O,{title:'gg',tm:1,fc:()=>YEL})):tab(268,95,[gg],Object.assign({},O,{cw:84,title:'gg',tm:1,fc:()=>YEL})))+tx(op?386:456,126,'=',{s:26,f:'#fff'})+(op?tab(414,70,V.map(v=>[v]),Object.assign({},O,{cw:110,title:'shape (2,)',tm:1,fc:()=>GRN,st:()=>GRN,sw:()=>2.4})):tab(480,70,B,Object.assign({},O,{title:'shape (2, 2)',tm:1,fc:()=>'#fff',fill:()=>RBG,st:()=>RED})));svg.innerHTML=s;o.innerHTML=op?bene('Two numbers')+', one for each input: '+fe(JT[0][0],4)+' · '+fe(gg[0],3)+' + '+fe(JT[0][1],4)+' · '+fe(gg[1],3)+' = '+fe(V[0],4)+'. This is ∇k.':male('Four numbers')+': each column of the matrix was multiplied by one number of gg, and nothing was added up.';if(u)m(op===0)}
    draw();
  })();
};
/* challenge: hidden landscape */
LAB[19]=function(){
  const h=$('#lab19'),win=sfida(h,'senzamappa','the bottom in at most seven taps'),svg=tela(420,410,'A hidden landscape: tap to read the height and the direction of descent','28rem'),o=out(),z=btn('New landscape');let c,A,f,Gf,P,fin,M;
  const nuovo=()=>{c=[-2+4*Math.random(),-2+4*Math.random()];const t=Math.random()*Math.PI,l1=1+Math.random()*.6,l2=2.6+Math.random()*2.4,C=Math.cos(t),S_=Math.sin(t);A=[[l1*C*C+l2*S_*S_,(l1-l2)*C*S_],[(l1-l2)*C*S_,l1*S_*S_+l2*C*C]];f=(x,y)=>{const a=x-c[0],b=y-c[1];return .5*(A[0][0]*a*a+2*A[0][1]*a*b+A[1][1]*b*b)};Gf=(x,y)=>{const a=x-c[0],b=y-c[1];return [A[0][0]*a+A[0][1]*b,A[0][1]*a+A[1][1]*b]};P=[];fin='';M=M19({x:30,y:14,w:360,h:360,xr:[-3.5,3.5],yr:[-3.5,3.5],f,liv:[.1,.4,1,2,4,7,11,16,22,30,40]})};
  h.append(svg,riga(z),o);z.onclick=()=>{nuovo();draw()};svg.addEventListener('click',e=>{if(fin)return;const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,x=M.IX((e.clientX-r.left)/r.width*vb.width),y=M.IY((e.clientY-r.top)/r.height*vb.height);if(Math.abs(x)>3.5||Math.abs(y)>3.5)return;P.push([x,y]);const v=f(x,y);if(v<.15){fin='si';win()}else if(P.length>=7)fin='no';draw()});
  function draw(){let s=fin?M.fondo:rect(30,14,360,360,'#0a1014','#5b676d',' stroke-width="1.4"');s+=M.assi([-3,-2,-1,0,1,2,3],[-3,-2,-1,0,1,2,3]);P.forEach(([x,y],i)=>{const [a,b]=Gf(x,y),N=Math.hypot(a,b),L=clamp(12+N*7,14,90),on=i===P.length-1,X=M.X(x),Y=M.Y(y);if(N>.02)s+=freccia(X,Y,X-a/N*L,Y+b/N*L,{c:on?GRN:'#5f8a55',w:on?4:2.4,r1:9});s+=punto(X,Y,on?9:7,on?'#fff':'#aab4ba',' stroke="#000" stroke-width="2"')+lbl(X,Y-15,f(x,y).toFixed(1),on?YEL:'#9a963a',{s:15,w:600})});if(fin)s+=punto(M.X(c[0]),M.Y(c[1]),7,'none',' stroke="'+PINK+'" stroke-width="3"');svg.innerHTML=s;const l=P[P.length-1];
    o.innerHTML=!P.length?'Tap anywhere to begin.':'Tap '+num(P.length)+' of 7: height '+num(f(...l).toFixed(2))+'.'+(fin==='si'?'<br>'+bene('The bottom!'):fin==='no'?'<br>'+male('Out of taps.')+' The arrow shows the steepest way, not the way to the bottom.':'<br>'+(P.length<2?'The arrow says where it falls most steeply here.':'Two arrows from different points tell you more than one.'))}
  nuovo();draw();
};
EX['19a']=()=>({q:'For the lecture\'s \\(\\gg\\), the gradient is \\((2x_0 - 2x_1 + 3,\\ 8x_1 - 2x_0 - 1)\\). You are at \\((1, 0)\\) and take one step of gradient descent with \\(\\al = 0.1\\). Where do you arrive?',f:[{l:'\\(x_0\\)',a:.5,t:.001},{l:'\\(x_1\\)',a:.3,t:.001}],
  h:'First the gradient at (1, 0), then subtract a tenth of it.',s:'Gradient: \\((2 + 3,\\ -2 - 1) = (5, -3)\\). New point: \\((1 - 0.5,\\ 0 + 0.3) = (0.5,\\ 0.3)\\).'});
EX['19b']=()=>({q:'At some point the gradient is \\((3, 4)\\). What is its norm? And how many times does <code>grad</code> call the function, for a cost that depends on 1,000 variables?',f:[{l:'norm',a:5,t:.001},{l:'calls',a:2000,t:.5}],
  h:'Square, add, take the root. For the calls, count those inside the loop.',s:'\\(\\sqrt{9 + 16} = 5\\). Two calls for each variable: 2,000 for a single gradient.'});
QZ['19a']=()=>[{q:'You are on a contour line and move along it by a tiny step \\(p\\). What is \\(\\langle \\gr,\\, p\\rangle\\)?',o:['Zero: the height does not change, so the gradient is perpendicular to the line','Negative: you are looking for the minimum, so every step must go down','Equal to the norm of the gradient, because the step is tiny','It depends on the height of the line: larger where the ground is higher'],a:0,e:'\\(\\ff(x+p) = \\ff(x)\\) on the contour, so the first-order term must vanish.',h:'By how much does the cost change along a contour?'}];
QZ['19b']=()=>[{q:'A student starts from <code>x0 = np.array([0, 0])</code>. The program stops at the first iteration with <code>converged = True</code>, still at (0, 0). What happened?',o:['(0, 0) is the minimum: there the gradient is zero, and the test of convergence did exactly what it was written for','The step size was too small: the walker moved by less than the numbers can show, and the test took it for a stop','The array contains integers: 0.000001 and −0.000001 are both stored as 0, so the numerical gradient is zero','The function has no gradient at (0, 0), so <code>grad</code> returned its initial value, an array full of zeros'],a:2,e:'An integer array drops the decimals, so here all the differences are 0. From other integers it can be worse: 2.999999 becomes 2, and the slope comes out in the millions. Write <code>[0., 0.]</code>.',h:'What type do the elements of that array have?'}];
QZ['19c']=()=>[{q:'In the loop someone writes <code>x += alpha * p</code> instead of <code>x = x + alpha * p</code>. What goes wrong?',o:['Nothing: they are two ways of writing the same thing, and the second is only a little slower for long arrays','The list <code>xs</code> ends up containing the same array many times, and the starting point is overwritten too','The gradient is computed at the wrong point, because <code>p</code> is updated before <code>x</code> and not after it','An error is raised: an array cannot be changed while the loop that created it is still running'],a:1,e:'The first form modifies the array in place. All the elements of the list are names of the same object, which is also <code>x0</code>.',h:'Which of the two creates a new array?'}];
QZ['19']=()=>[
  {q:'What is the gradient of a function of three variables?',o:['A number, the sum of the three slopes','A vector with three partial derivatives','A 3 by 3 matrix of partial derivatives','The largest of the three slopes'],a:1,e:'One component per variable, each computed with the others kept still.',h:'How many knobs, how many slopes?'},
  {q:'The gradient is \\((2, -1)\\). Which of these is a descent direction?',o:['\\((1, 1)\\)','\\((1, 2)\\)','\\((0, -1)\\)','\\((-1, 0)\\)'],a:3,e:'Scalar products: 1, 0, −2, 1. Only the third is negative.',h:'Compute \\(2p_0 - p_1\\) for each.'},
  {q:'Why does the stopping test use the norm of the gradient?',o:['Because the norm decreases at every iteration, so the test is always passed sooner or later','Because the norm of the gradient is equal to the distance from the minimum','To save memory: comparing every component would need a second array','Because all the components must be close to zero, and the norm is small only if they all are'],a:3,e:'It is the length of the arrow. It can also grow for a while during the descent.',h:'What do you want to be true of <em>every</em> component?'},
  {q:'On a contour map the lines are very close together in one area. What does it mean?',o:['The minimum is there, in the middle','The function is almost flat there','The ground is steep: the gradient is long','The function is not continuous there'],a:2,e:'A short walk crosses many levels. Where the lines are far apart the ground is almost flat.',h:'How far do you walk to change height by one level?'},
  {q:'The function \\(h\\) has 3 inputs and 2 outputs, and \\(k(x) = \\gg(h(x))\\) returns a number. What are the shapes of \\(J_h\\) and of \\(\\nabla k\\)?',o:['(2, 3) and (3,)','(3, 2) and (2,)','(2, 3) and (2,)','(3, 3) and (3,)'],a:0,e:'One row per output, one column per input. \\(J_h^{\\mathsf T}\\) is (3, 2), times a vector with 2 entries gives 3: one slope per input of \\(k\\).',h:'How many knobs does \\(k\\) have?'}
];
})();

/* Lesson 20: quadratic functions, Newton, quasi-Newton, momentum, step size */
(function(){
STELLE[20]=['tondo','sella','frecce','cifre','secante','collina','frena','gara','gelo','sfida|cp|orme'];
const g=x=>x**4+4*x**3+x*x-10*x+1,d=x=>4*x**3+12*x*x+2*x-10,dd=x=>12*x*x+24*x+2;
const cl=(M,v)=>[clamp(M.X(v[0]),-3e3,4e3),clamp(M.Y(v[1]),-3e3,4e3)];
const via=(M,V,c,w,r,cur_)=>'<path d="'+V.map((v,i)=>{const p=cl(M,v);return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('')+'" fill="none" stroke="'+c+'" stroke-width="'+(w||2.4)+'" stroke-linejoin="round"/>'+V.map((v,i)=>{const p=cl(M,v),u=i===V.length-1&&cur_!==false;return punto(p[0],p[1],u?7:(r||3.2),u?'#fff':c,u?' stroke="#000" stroke-width="2"':'')}).join('');
const VAL=K=>(x,y)=>.5*(x*x+K*y*y),LV=[.5,2,5,10,18,28,42,60,85,120,170,240];
/* the four methods on 1/2 (x^2 + K y^2) */
function corri(m,K,s,a,b,tol,N){const P=[s.slice()];let [x,y]=s,v=0,w=0;for(let k=0;k<N&&Math.hypot(x,y)>tol;k++){if(m==='newton'){x=0;y=0}else{const p=m==='nes'?x+b*v:x,q=m==='nes'?y+b*w:y,A=typeof a==='function'?a(k+1):a;v=(m==='gd'?0:b*v)-A*p;w=(m==='gd'?0:b*w)-A*K*q;x+=v;y+=w}P.push([x,y]);if(Math.hypot(x,y)>1e4)break}return P}
INIT[20]=function(){
  codeHL($('#lezione-20'));
  /* narrow valley */
  (function(){
    const h=$('#c20zig');let K=12;const S=[9,1.9],svg=tela(680,430,'Gradient descent in an elongated valley and number of iterations','44rem'),o=out(),n_=k=>corri('gd',k,S,2/(1+k),0,.05,900).length-1,N=Array.from({length:60},(_,i)=>[i+1,n_(i+1)]);h.append(svg,cur('curvature across / along',1,60,1,K,v=>{K=v;draw(1)}),o);const m=missione(h,'tondo','Find the only shape for which one step is enough.');
    function draw(u){const M=mappaQ({x:20,y:10,w:640,h:260,xr:[-2,10.4],yr:[-2.52,2.52],f:VAL(K),liv:LV,n:70}),P=corri('gd',K,S,2/(1+K),0,.05,900),n=P.length-1,A=assi({W:680,H:150,x:[1,60],y:[0,165],l:60,r:20,t:8,b:44});svg.innerHTML=M.fondo+M.clip(via(M,P,PINK,2.2,2.6,false)+punto(...cl(M,S),7,'#fff',' stroke="#000" stroke-width="2"')+punto(...cl(M,[0,0]),6,'none',' stroke="'+GRN+'" stroke-width="2.6"'))+'<g transform="translate(0,280)">'+A.base([1,10,20,30,40,50,60],[0,50,100,150],'curvature across / along','iterations')+A.poli(N,BLUE,2.8)+punto(A.X(K),A.Y(n),7,'#fff',' stroke="#000" stroke-width="2"')+'</g>';
      o.innerHTML='Best step: α = 2 / (1 + '+K+') = '+num((2/(1+K)).toFixed(3))+'. Iterations: '+num(n)+'.<br>'+(K===1?bene('A round bowl')+': the steepest descent points straight at the minimum.':'Along the valley each step covers only '+(100*2/(1+K)).toFixed(0)+'% of the remaining distance.');if(u)m(K===1)}
    draw();
  })();
  /* quadratic forms */
  (function(){
    const h=$('#c20quad');let a=2,c=2,b=-1,S;const box=el('div'),svg=tela(230,96,'The matrix A','15rem'),o=out();box.style.cssText='width:100%;display:flex;justify-content:center';h.append(box,svg,cur('top left',-3,4,.5,a,v=>{a=v;draw(1)},f1),cur('bottom right',-3,4,.5,c,v=>{c=v;draw(1)},f1),cur('off the diagonal',-4,4,.5,b,v=>{b=v;draw(1)},f1),o);const m=missione(h,'sella','Make a saddle with both numbers on the diagonal positive.');
    function draw(u){const f=(x,y)=>.5*(a*x*x+c*y*y)+b*x*y,az=S?S.s:null;box.innerHTML='';S=superficie(box,{f,xr:[-2,2],yr:[-2,2],zr:[-13,13],n:28,cw:520,ch:262,az:az?az.az:.7,el:az?az.el:.5,label:'Quadratic surface',maxw:'33rem',cut:false,col:t=>t<.5?sfuma('#b8322a','#2a2f33',t*2):sfuma('#2a2f33','#58c4dd',t*2-1)});svg.innerHTML=tab(58,14,[[a,b],[b,c]],{cw:62,ch:34,s:17,fmt:f1,fc:(i,j)=>i===j?BLUE:'#fff'})+tx(30,54,'A =',{s:18,f:'#fff'});const T=(a+c)/2,R_=Math.sqrt(((a-c)/2)**2+b*b),l1=T-R_,l2=T+R_,z=v=>Math.abs(v)<1e-9;
      o.innerHTML='Eigenvalues: '+num(f2(l1))+' and '+num(f2(l2))+'.<br>'+(l1>1e-9?bene('Positive definite')+': a bowl, one minimum.':z(l1)&&l2>1e-9?'Positive semi-definite: a gutter, flat along one direction.':l1<0&&l2>1e-9?male('A saddle')+': up in one direction, down in another.':z(l1)&&z(l2)?'A plane.':'It never curves upwards: no minimum.');if(u)m(a>0&&c>0&&l1<-1e-9)}
    draw();
  })();
  /* Newton in two dimensions */
  (function(){
    const h=$('#c20newton');let x=.8,y=2;const G=(x,y)=>[2*x-2*y+3,8*y-2*x-1],F=(x,y)=>x*x+4*y*y-2*x*y+3*x-y-1,X=[-11/6,-1/3],M=mappaQ({x:26,y:12,w:400,h:400,xr:[-5,2.5],yr:[-3.8,3.7],f:F,liv:[-3.4,-3,-2,0,3,7,12,18,26,36,48,64]}),svg=tela(440,440,'Contour map with the gradient direction and the Newton step','30rem'),o=out();h.append(legend([[PINK,'gradient descent, −∇g'],[PUR,'Newton\'s step']]),svg,o);trascina(svg,M,(a,b)=>{x=a;y=b;draw(1)});const m=missione(h,'frecce','Find a point, away from the minimum, where the two arrows agree.');
    function draw(u){const [p,q]=G(x,y),N=Math.hypot(p,q),nx=X[0]-x,ny=X[1]-y,D=Math.hypot(nx,ny),cs=D>1e-6?clamp((-p*nx-q*ny)/N/D,-1,1):1,an=Math.acos(cs)*180/Math.PI,cx=M.X(x),cy=M.Y(y),L=Math.min(2.4,.4+N*.14);svg.innerHTML=M.fondo+M.assi([-5,-4,-3,-2,-1,0,1,2],[-3,-2,-1,0,1,2,3])+M.clip((D>.05?freccia(cx,cy,M.X(x-p/N*L),M.Y(y-q/N*L),{c:PINK,w:4,cap:1})+freccia(cx,cy,M.X(X[0]),M.Y(X[1]),{c:PUR,w:4,cap:1}):'')+punto(M.X(X[0]),M.Y(X[1]),6,'none',' stroke="'+GRN+'" stroke-width="2.6"')+punto(cx,cy,7,'#fff',' stroke="#000" stroke-width="2"'));
      o.innerHTML=D<.3?'You are at the minimum: there is no way down.':'Angle between the two: '+num(an.toFixed(0)+'°')+'. Newton\'s step is ('+f2(nx)+', '+f2(ny)+') and lands on the minimum.<br>'+(an<4?bene('They agree')+': you are on one of the main axes of the ellipses.':'The steepest descent would pass beside it.');if(u)m(D>1&&an<4)}
    draw();
  })();
  /* correct digits */
  (function(){
    const h=$('#c20rate');let k=0;const X=.7523321767940239,R=[[],[],[]];{let a=1.5,b=1.5-.01*d(1.5),x=1.5,n=1.5;for(let i=0;i<=80;i++){R[0].push(x);x-=.01*d(x);R[1].push(a);if(Math.abs(b-a)>1e-15){const B=(d(b)-d(a))/(b-a),c=b-d(b)/B;a=b;b=c}else a=b;R[2].push(n);n-=d(n)/dd(n)}}
    const dg=v=>{const s=v.toFixed(12),t=X.toFixed(12);let q=0;while(q<s.length&&s[q]===t[q])q++;return q<=1?(q?0:-1):q-2},NM=['gradient descent','quasi-Newton','Newton'],C=[PINK,TEAL,PUR],svg=tela(680,372,'Correct decimals of three methods at each iteration','43rem'),o=out();h.append(svg,cur('iteration',0,80,1,0,v=>{k=v;draw(1)}),o);const m=missione(h,'cifre','Give gradient descent the time to get ten decimals right.');
    const A=assi({W:680,H:190,x:[0,80],y:[0,12.6],l:60,r:20,t:8,b:40});
    function draw(u){let s='';NM.forEach((t,i)=>{const v=R[i][k],q=dg(v),z=v.toFixed(12),y=34+i*46;s+=tx(176,y+6,t,{s:16,f:C[i],a:'end',w:600});[...z].forEach((c,j)=>{s+='<text x="'+(210+j*21)+'" y="'+(y+7)+'" text-anchor="middle" font-family="'+MONO+'" font-size="22" font-weight="600" style="fill:'+(q>=0&&(j<2||j<q+2)?GRN:'#5c666c')+'">'+c+'</text>'});s+=tx(570,y+6,Math.max(0,q)+(q===1?' decimal':' decimals'),{s:15,f:'#fff',a:'start'})});s+='<g transform="translate(0,172)">'+A.base([0,10,20,30,40,50,60,70,80],[0,4,8,12],'iteration','correct decimals')+[0,1,2].map(i=>A.poli(R[i].slice(0,k+1).map((v,j)=>[j,Math.max(0,dg(v))]),C[i],2.8)).join('')+line(A.X(k),8,A.X(k),150,'#777',1.4,' stroke-dasharray="4 5"')+'</g>';svg.innerHTML=s;const q=R.map(r=>Math.max(0,dg(r[k])));
      o.innerHTML='After '+num(k)+(k===1?' iteration: ':' iterations: ')+q[0]+', '+q[1]+' and '+q[2]+' correct decimals.<br>'+(k<3?'Move the slider one step at a time.':q[0]>=10?'Newton had them after 5.':q[2]>=12?'Newton has finished. Gradient descent goes on, one digit at a time.':'Newton doubles, gradient descent adds.');if(u)m(q[0]>=10)}
    draw();
  })();
  /* secant: curvature from two gradients */
  (function(){
    const h=$('#c20quasi');let s0=1.6,T,pl;const A=assi({W:640,H:340,x:[-.1,2.05],y:[-14,64],l:52,b:42}),svg=tela(640,340,'The derivative and the secant through the last two slopes','40rem'),o=out(),mk=()=>{let a=s0,b=a-.01*d(a);T=[a,b];while(Math.abs(d(b))>1e-3&&T.length<20){const B=(d(b)-d(a))/(b-a),c=b-d(b)/B;a=b;b=c;T.push(b)}};mk();h.append(svg,cur('start',.2,2,.1,s0,v=>{s0=v;mk();pl.reset(T.length-1);draw(0,1)},f1));let m=()=>{};
    const draw=(k,u)=>{const x=T[k];let s=A.base([0,.5,1,1.5,2],[0,20,40,60],'x','slope')+line(A.X(-.1),A.Y(0),A.X(2.05),A.Y(0),'#cfd8dc',1.6)+A.clip(A.curva(d,BLUE,3.2));let t='';if(k>0){const a=T[k-1],B=(d(x)-d(a))/(x-a),nx=x-d(x)/B,L=z=>d(x)+B*(z-x);s+=A.clip(line(A.X(-.1),A.Y(L(-.1)),A.X(2.05),A.Y(L(2.05)),PUR,2.4,' stroke-dasharray="8 5"'));s+=A.clip(punto(A.X(a),A.Y(d(a)),6,'#e6a8dd'));if(k<T.length-1)s+=line(A.X(nx),A.Y(0),A.X(nx),A.Y(d(nx)),'#888',1.5,' stroke-dasharray="3 4"')+punto(A.X(nx),A.Y(0),6,PUR);t='Measured curvature: ('+f2(d(x))+' − '+(d(a)<0?'('+f2(d(a))+')':f2(d(a)))+') / ('+f3(x)+' − '+f3(a)+') = '+num(f1(B))+', true value here '+f1(dd(x))+'.'}s+=A.clip(punto(A.X(x),A.Y(d(x)),7.5,PINK,' stroke="#000" stroke-width="2"'));svg.innerHTML=s;const fin=k===T.length-1;
      o.innerHTML=(k?t:'Start at x = '+num(f1(x))+', slope '+num(f2(d(x)))+'. The first move is a plain step of gradient descent.')+'<br>'+(fin?bene('Slope practically zero')+' at x = '+f3(x)+' after '+k+' steps.':k?'The line crosses zero at the next point.':'');if(u)m(fin&&k<=4)};
    pl=passi(h,T.length-1,draw,{ms:1300});h.append(o);m=missione(h,'secante','Choose a start from which it arrives in at most four steps, and follow it to the end.');draw(0);
  })();
  /* momentum ball */
  (function(){
    const h=$('#c20mom');let b=.5,T,pl;const A=assi({W:640,H:330,x:[-4,2.05],y:[-9,42],l:46,b:40}),svg=tela(640,330,'A ball with momentum on the curve','40rem'),o=out(),sim=B=>{let x=-3.6,v=0;const R=[x];for(let i=0;i<400;i++){v=B*v-.005*d(x);x+=v;R.push(x);if(Math.abs(v)<1e-4&&Math.abs(d(x))<1e-2)break}return R};T=sim(b);const T0=sim(0);h.append(legend([['#fff','with momentum','ring'],[PINK,'gradient descent, β = 0','dot']]),svg,cur('β',0,1,.05,b,v=>{b=v;T=sim(v);pl.reset(T.length-1);draw(0,1)},f2));let m=()=>{};
    const draw=(k,u)=>{const x=T[k],z=T0[Math.min(k,T0.length-1)];svg.innerHTML=A.base([-4,-3,-2,-1,0,1,2],[0,10,20,30,40],'x','')+A.clip(A.curva(g,YEL,3.2)+T.slice(Math.max(0,k-26),k).map((v,i,L)=>punto(A.X(v),A.Y(g(v))-9,4,'#fff',' opacity="'+(.08+.35*i/L.length).toFixed(2)+'"')).join('')+punto(A.X(z),A.Y(g(z))-8,6.5,PINK)+punto(A.X(x),A.Y(g(x))-10,10,'#fff',' stroke="#000" stroke-width="2"'));const fin=k===T.length-1,deep=fin&&b<1&&x>0;
      o.innerHTML='Iteration '+num(k)+': x = '+num(f2(x))+', velocity '+num(k?f3(x-T[k-1]):'0')+'.<br>'+(fin?(b===1?male('Still moving')+' after 400 iterations: nothing slows it down.':deep?bene('It crossed the hill')+' and stopped in the deep valley, at 0.75.':'Stopped in the first valley, at −2.32, like gradient descent.'):b===0?'No memory: the two dots move together.':'');if(u)m(deep)};
    pl=passi(h,T.length-1,draw,{ms:55});h.append(o);m=missione(h,'collina','Choose β so that the ball crosses the hill and stops in the deep valley. Follow it to the end.');draw(0);
  })();
  /* Nesterov against momentum: one step */
  (function(){
    const h=$('#c20nest'),a=.2,V=[1.5,-.9],K=6;let x=-2.2,y=.75;const M=mappaQ({x:20,y:10,w:640,h:320,xr:[-4,4],yr:[-2,2],f:VAL(K),liv:[.15,.6,1.4,2.6,4.2,6.4,9,12.5,17],n:70}),svg=tela(680,340,'One step of momentum and one of Nesterov','44rem'),o=out();h.append(legend([['#fff','βv, the inertia'],[PINK,'momentum: slope measured here'],[TEAL,'Nesterov: slope measured ahead']]),svg,o);trascina(svg,M,(p,q)=>{x=p;y=q;draw(1)});const m=missione(h,'frena','Find a point where momentum still pushes along the velocity, while Nesterov already brakes.');
    function draw(u){const P=[x,y],B=[x+V[0],y+V[1]],G1=[-a*x,-a*K*y],G2=[-a*B[0],-a*K*B[1]],E1=[B[0]+G1[0],B[1]+G1[1]],E2=[B[0]+G2[0],B[1]+G2[1]],q=v=>[M.X(v[0]),M.Y(v[1])],s1=G1[0]*V[0]+G1[1]*V[1],s2=G2[0]*V[0]+G2[1]*V[1],l=(A,Z,c,w)=>Math.hypot(Z[0]-A[0],Z[1]-A[1])>.04?freccia(...q(A),...q(Z),{c,w,cap:1}):'';svg.innerHTML=M.fondo+M.clip(l(P,B,'#e8eef1',4)+l(P,[P[0]+G1[0],P[1]+G1[1]],'#8c4f85',2.4)+l(B,E1,PINK,4)+l(B,E2,TEAL,4)+punto(...q(E1),7,PINK,' stroke="#000" stroke-width="2"')+punto(...q(E2),7,TEAL,' stroke="#000" stroke-width="2"')+punto(...q([0,0]),6,'none',' stroke="'+GRN+'" stroke-width="2.6"')+punto(...q(P),8,'#fff',' stroke="#000" stroke-width="2"'));
      o.innerHTML='Momentum '+(s1>0?'pushes along the velocity':'brakes')+'; Nesterov '+(s2>0?'pushes too.':'brakes.')+'<br>'+(s1>0&&s2<0?bene('It has seen the other side')+' of the valley in advance.':s1>0?'Still far from the bottom: both speed up.':'Already past the bottom: both slow down.');if(u)m(s1>0&&s2<0)}
    draw();
  })();
  /* the race */
  (function(){
    const h=$('#c20race'),K=40,S=[-9,2];let me='gd',P,pl;const Q={gd:[.03,0],mom:[.03,.9],nes:[.03,.9],newton:[1,0]},best={},NM={gd:'gradient descent',mom:'momentum',nes:'Nesterov',newton:'Newton'},C={gd:PINK,mom:YEL,nes:TEAL,newton:PUR};const M=mappaQ({x:20,y:10,w:640,h:320,xr:[-10,2.4],yr:[-3.1,3.1],f:VAL(K),liv:LV,n:70}),svg=tela(680,392,'Trajectories in the narrow valley','44rem'),o=out(),mk=()=>{P=corri(me,K,S,Q[me][0],Q[me][1],.05,400)};mk();const agg=()=>{mk();pl.reset(P.length-1);pl.go(P.length-1,true)};
    const ca=cur('α',.005,.09,.005,.03,v=>{Q[me][0]=v;agg()},f3),cb=cur('β',0,.95,.05,.9,v=>{Q[me][1]=v;agg()},f2);h.append(scelta('Method',Object.keys(NM).map(k=>[k,NM[k]]),'gd',v=>{me=v;ca.hidden=v==='newton';cb.hidden=v==='newton'||v==='gd';if(v!=='newton'){ca.set(Q[v][0]);cb.set(Q[v][1])}agg()}),svg,ca,cb);cb.hidden=true;let m=()=>{};
    const draw=(k,u)=>{const [x,y]=P[k],ok=k===P.length-1&&Math.hypot(x,y)<=.05;if(ok&&(best[me]===undefined||k<best[me]))best[me]=k;let s=M.fondo+M.clip(via(M,P.slice(0,k+1),C[me],2.3,2.8)+punto(...cl(M,[0,0]),6,'none',' stroke="'+GRN+'" stroke-width="2.6"'));Object.keys(NM).forEach((q,i)=>{const X=30+i*160;s+=tx(X,362,NM[q],{s:14,f:C[q],a:'start',w:600})+tx(X,382,best[q]===undefined?'not yet':'best: '+best[q],{s:14.5,f:best[q]===undefined?GRAY:'#fff',a:'start'})});svg.innerHTML=s;
      o.innerHTML=NM[me][0].toUpperCase()+NM[me].slice(1)+', iteration '+num(k)+': '+(Math.hypot(x,y)>50?male('it ran away')+', α is too large.':ok?bene('arrived')+(me==='newton'?', but it needed the Hessian.':'.'):k===P.length-1?male('not there yet')+' after 400 iterations.':'distance '+f2(Math.hypot(x,y))+'.');if(u)m(ok&&me!=='newton'&&k<=30)};
    pl=passi(h,P.length-1,draw,{ms:70});h.append(o);m=missione(h,'gara','Arrive in at most 30 iterations without the Hessian.');draw(0);pl.go(P.length-1);
  })();
  /* step schedules */
  (function(){
    const h=$('#c20sched'),K=12,S=[9,1.9],a0=.16;let q=0,g_=.5,r=.9;const M=mappaQ({x:20,y:10,w:640,h:220,xr:[-2,10.4],yr:[-2.14,2.14],f:VAL(K),liv:LV,n:70}),svg=tela(680,340,'Path and step sizes for three rules','44rem'),o=out(),cg=cur('γ',.1,1.5,.1,g_,v=>{g_=v;draw(1)},f1),cr=cur('ρ',.6,.99,.01,r,v=>{r=v;draw(1)},f2);h.append(scelta('Rule for the step',[[0,'fixed'],[1,'α₀ / k^γ'],[2,'ρ^k α₀']],0,v=>{q=v;cg.hidden=v!==1;cr.hidden=v!==2;draw(1)}),svg,cg,cr,o);cg.hidden=cr.hidden=true;const m=missione(h,'gelo','Find a rule so impatient that it freezes more than 3 away from the minimum.');
    function draw(u){const f=k=>q===0?a0:q===1?a0/k**g_:a0*r**k,P=corri('gd',K,S,f,0,.05,200),L=P[P.length-1],D=Math.hypot(...L);let s=M.fondo+M.clip(via(M,P,PINK,2.2,2.6)+punto(...cl(M,[0,0]),6,'none',' stroke="'+GRN+'" stroke-width="2.6"'));for(let k=1;k<=40;k++){const v=f(k)/a0*70;s+=rect(34+k*15,318-v,10,Math.max(.6,v),ORG)}s+=line(44,318,650,318,'#fff',1.4)+tx(40,336,'k = 1',{s:13,f:GRAY,a:'start'})+tx(648,336,'k = 40',{s:13,f:GRAY,a:'end'});svg.innerHTML=s;const fr=D>.05&&(q===2||q===1&&g_>=1.2);
      o.innerHTML=(D<=.05?bene('Arrived')+' after '+num(P.length-1)+' iterations.':'After 200 iterations it is still '+num(f2(D))+' away.')+'<br>'+(q===0?'Constant steps, constant zigzag.':q===1?(D<=.05?'Shorter and shorter, but never too short.':g_>1?male('Frozen')+', or almost: with γ above 1 the sum of all the steps is finite.':'It is still moving, slowly.'):D<=.05?'ρ is close enough to 1.':male('Frozen')+': all the steps together add up to '+f2(a0*r/(1-r))+'.');if(u)m(fr&&D>3)}
    draw();
  })();
};
/* challenge: whose footprints? */
LAB[20]=function(){
  const h=$('#lab20'),win=sfida(h,'orme','all six trails without a mistake'),NM=['Gradient descent, small α','Gradient descent, α almost too large','Gradient descent, α too large','Momentum','Newton'],WHY=['Down into the valley first, then a long creep of tiny steps along it.','From one side to the other, with the zigzag slowly closing.','The zigzag <em>opens</em>: each jump is longer than the one before.','Wide curves, and it goes past the minimum before coming back.','A single jump, straight to the bottom.'];let Q,i,err,msg,lk;const hd=el('div','pick'),svg=tela(680,300,'A trail of footprints in a valley','44rem'),r=el('div','ctl'),o=out(),nx=pieno('Next trail'),z=btn('New trails');h.append(hd,svg,r,riga(nx,z),o);
  const mk=t=>{const K=10+14*Math.random(),sx=(6.5+3*Math.random())*(Math.random()<.5?-1:1),sy=(1.3+.8*Math.random())*(Math.random()<.5?-1:1),s=[sx,sy];const P=t===0?corri('gd',K,s,(.32+.2*Math.random())/K,0,.05,46):t===1?corri('gd',K,s,(1.9+.05*Math.random())/K,0,.05,60):t===2?corri('gd',K,[sx,sy*.25],(2.1+.08*Math.random())/K,0,.05,16):t===3?corri('mom',K,s,(.35+.2*Math.random())/K,.86+.05*Math.random(),.05,90):[s,[0,0]];return {K,P,t}};
  const zero=()=>{Q=mescola([0,1,2,3,4,Math.floor(Math.random()*5)],Math.random).map(mk);i=0;err=0;msg='';lk=false;draw()};z.onclick=zero;nx.onclick=()=>{if(i<5){i++;lk=false;msg='';draw()}};
  function draw(){const q=Q[i],M=mappaQ({x:20,y:8,w:640,h:284,xr:[-10,10],yr:[-2.6,2.6],f:VAL(q.K),liv:LV,n:70});hd.textContent='Trail '+(i+1)+' of 6';svg.innerHTML=M.fondo+M.clip(via(M,q.P,'#ffd98a',1.6,3.4,false)+punto(...cl(M,q.P[0]),8,'#fff',' stroke="#000" stroke-width="2"')+punto(...cl(M,[0,0]),8,'none',' stroke="'+PINK+'" stroke-width="2.6"'));r.innerHTML='';NM.forEach((t,k)=>{const b=btn(t,true);b.disabled=lk;press(b,lk&&k===q.t);b.onclick=()=>{if(k===q.t){lk=true;msg=bene('Yes.')+' '+WHY[k];if(i===5){if(!err){win();msg+='<br>'+bene('Six out of six.')}else msg+='<br>Mistakes: '+err+'. New trails for the star.'}}else{err++;msg=male('No')+'. '+['That one would creep along the bottom with tiny steps.','That one would jump from side to side, and close in.','That one would get further and further away.','That one would draw wide curves and go past the minimum.','That one would need one jump.'][k]}draw()};r.append(b)});nx.disabled=!lk||i===5;o.innerHTML=msg||'Look at the length of the steps, and at how they change.'}
  zero();
};
EX['20a']=()=>({q:'\\(\\ff(x) = x_0^2 + 10\\,x_1^2\\), and you are at \\((4, 1)\\). Take one step of gradient descent with \\(\\al = 0.05\\). Then, from the same starting point, one step of Newton\'s method. Where is \\(x_0\\) in the two cases?',f:[{l:'after gradient descent',a:3.6,t:.001},{l:'after Newton',a:0,t:.001}],
  h:'Gradient: \\((2x_0,\\ 20x_1)\\). The Hessian is diagonal, with 2 and 20: dividing by it means dividing each component by its own curvature.',s:'Gradient \\((8, 20)\\). Gradient descent: \\((4 - 0.4,\\ 1 - 1) = (3.6,\\ 0)\\): \\(x_1\\) is already right, \\(x_0\\) has barely moved. Newton: \\((4 - 8/2,\\ 1 - 20/20) = (0, 0)\\).'});
EX['20b']=()=>({q:'A ball starts at rest on a slope with constant gradient \\(-1\\), with \\(\\al = 0.1\\) and \\(\\bbt = 0.9\\). What is its velocity after two steps? And after a very long time?',f:[{l:'after 2 steps',a:.19,t:.001},{l:'in the long run',a:1,t:.01}],
  h:'\\(v \\leftarrow 0.9\\,v + 0.1\\). In the long run \\(v\\) no longer changes.',s:'\\(0.1\\), then \\(0.09 + 0.1 = 0.19\\). When it no longer changes, \\(v = 0.9v + 0.1\\), so \\(v = 1\\): ten times the speed of gradient descent, which would always move by 0.1.'});
QZ['20a']=()=>[{q:'Along one direction the curvature is 1, along another it is 100. Which is the largest \\(\\al\\) that does not make gradient descent explode, and what happens along the first direction?',o:['About 2, and it arrives in a single step, because there the ground is gentle','About 0.02, and it covers at most 2% of the distance at each step','About 0.02, and along the first direction it explodes after a few steps','About 1, and it zigzags between the two sides of the valley'],a:1,e:'The factor \\(1 - \\al c\\) must stay between −1 and 1 for the largest curvature: \\(\\al \\lt 2/100\\). Along the other direction the factor is then 0.98.',h:'\\(1 - 100\\,\\al\\) must be greater than −1.'}];
QZ['20b']=()=>[{q:'Where does a quasi-Newton method get its information on the curvature?',o:['It computes the second derivatives numerically','It uses the Hessian of the first point for all the iterations','It asks the user','It compares the gradients at successive points'],a:3,e:'If the slope changed by \\(y\\) while you moved by \\(s\\), the matrix must satisfy \\(B s = y\\). Only gradients are needed.',h:'What do you already have, for free, after a step?'}];
QZ['20c']=()=>[{q:'In the update of momentum you set \\(\\bbt = 0\\). What do you get?',o:['Gradient descent','Newton\'s method','A ball that never stops','Nesterov\'s method'],a:0,e:'\\(v = -\\al \\gr\\) and \\(x \\leftarrow x + v\\). The memory of the past has disappeared.',h:'Which term of the formula vanishes?'}];
QZ['20']=()=>[
  {q:'\\(A = \\begin{pmatrix} 1 & 3 \\\\ 3 & 1 \\end{pmatrix}\\). What does the surface \\(\\tfrac12 x^{\\mathsf T}Ax\\) look like?',o:['A bowl, because the diagonal is positive','A plane','A dome','A saddle: the eigenvalues are 4 and −2'],a:3,e:'Along \\((1, 1)\\) it goes up, along \\((1, -1)\\) it goes down: \\(\\tfrac12(1 + 1 - 6) = -2\\).',h:'Try \\(x = (1, 1)\\) and \\(x = (1, -1)\\).'},
  {q:'A model has 10,000 parameters. How many numbers are in the gradient, and how many in the Hessian?',o:['10,000 and 100 million','10,000 and 20,000','100 and 10,000','10,000 and 10,000'],a:0,e:'\\(n\\) and \\(n^2\\). With 8 bytes each: 80 kilobytes against 800 megabytes, to be computed again at every step.',h:'One row and one column for each parameter.'},
  {q:'A method converges linearly with \\(c = 0.1\\), another quadratically with \\(c = 1\\). Both are now at distance \\(10^{-2}\\). How far are they after two more iterations?',o:['\\(10^{-4}\\) and \\(10^{-4}\\)','\\(10^{-3}\\) and \\(10^{-4}\\)','\\(10^{-4}\\) and \\(10^{-8}\\)','\\(10^{-4}\\) and \\(10^{-6}\\)'],a:2,e:'Linear: one digit at a time, \\(10^{-3}\\), \\(10^{-4}\\). Quadratic: \\(10^{-4}\\), then \\(10^{-8}\\).',h:'Square it twice.'},
  {q:'What is the only difference between momentum and Nesterov\'s method?',o:['Nesterov multiplies the gradient by the inverse of the Hessian matrix','Nesterov has no velocity: it forgets the past at every step','Nesterov computes the gradient at the point where the inertia is about to carry it','Nesterov uses a larger \\(\\bbt\\), which grows while it runs'],a:2,e:'\\(\\gr(x + \\bbt v)\\) in the place of \\(\\gr(x)\\). The cost per iteration is the same.',h:'Compare the arguments of the gradient in the two formulas.'},
  {q:'You use \\(\\al_k = 0.5^k\\) for \\(k = 1, 2, \\dots\\) and the program stops moving far from the minimum, with a gradient that is not small. Why?',o:['The function has no minimum, so there is nowhere to arrive','The sum of all the steps is at most 1: it has run out of travel','The step is too large, and it jumps from one side to the other','The numerical gradient is wrong, because \\(\\dl\\) is too small'],a:1,e:'\\(0.5 + 0.25 + 0.125 + \\dots = 1\\). After twenty iterations the steps are a millionth of the first.',h:'Add up all the values of \\(\\al_k\\).'}
];
})();

/* Lesson 21: least squares fit, minimize, local minima, restarts */
(function(){
STELLE[21]=['aocchio','media','duecento','oggetto','gradi','valle','riavvii','sfida|cp|lancio'];
/* data of the lecture: seed 1231231, 30 points in [-5, 5], noise 0.5 */
const YD=[.585,.0385,.1698,.7485,.2109,1.69,.8982,.2323,-1.6975,-.1413,2.6166,.9542,.5758,-.5864,.1962,1.5834,1.0913,.2577,-.329,.0848,.3244,1.6246,2.4761,-.8086,.0888,.4393,1.0388,1.8944,.8208,.2422],XD=YD.map((_,i)=>-5+10*i/29),FIT=[.5773,.9819,3.3224],FM=.3572;
const cost=(X,Y)=>[z=>{let s=0;for(let i=0;i<X.length;i++){const e=z[0]+z[1]*Math.sin(z[2]*X[i])-Y[i];s+=e*e}return s/X.length},z=>{const g=[0,0,0];for(let i=0;i<X.length;i++){const S_=Math.sin(z[2]*X[i]),e=z[0]+z[1]*S_-Y[i];g[0]+=e;g[1]+=e*S_;g[2]+=e*z[1]*Math.cos(z[2]*X[i])*X[i]}return g.map(v=>2*v/X.length)}];
const [F,G]=cost(XD,YD),ult=T=>T[T.length-1];
/* small BFGS with backtracking */
function bfgs(F,G,x0,N){const I=()=>x0.map((_,i)=>x0.map((_,j)=>i===j?1:0));let x=x0.slice(),f=F(x),g=G(x),H=I();const T=[x.slice()];for(let k=0;k<(N||80);k++){if(Math.max(...g.map(Math.abs))<1e-5)break;let p=H.map(r=>-r.reduce((s,v,j)=>s+v*g[j],0)),D=p.reduce((s,v,i)=>s+v*g[i],0);if(D>=0){H=I();p=g.map(v=>-v);D=-g.reduce((s,v)=>s+v*v,0)}let t=k?1:Math.min(1,1/Math.hypot(...g)),y,fy;for(let q=0;q<40;q++){y=x.map((v,i)=>v+t*p[i]);fy=F(y);if(fy<=f+1e-4*t*D)break;t*=.5}const gy=G(y),s=y.map((v,i)=>v-x[i]),w=gy.map((v,i)=>v-g[i]),sw=s.reduce((a,v,i)=>a+v*w[i],0);if(sw>1e-12){const Hw=H.map(r=>r.reduce((a,v,j)=>a+v*w[j],0)),wh=w.reduce((a,v,i)=>a+v*Hw[i],0);H=H.map((r,i)=>r.map((v,j)=>v+(1+wh/sw)*s[i]*s[j]/sw-(Hw[i]*s[j]+s[i]*Hw[j])/sw))}x=y;f=fy;g=gy;T.push(x.slice())}return T}
/* lowest MSE for a given frequency: a and b by least squares */
function profilo(X,Y,c){const n=X.length,S_=X.map(x=>Math.sin(c*x)),m=S_.reduce((a,v)=>a+v,0)/n,my=Y.reduce((a,v)=>a+v,0)/n;let sxx=0,sxy=0,syy=0;for(let i=0;i<n;i++){sxx+=(S_[i]-m)**2;sxy+=(S_[i]-m)*(Y[i]-my);syy+=(Y[i]-my)**2}return (syy-(sxx>1e-9?sxy*sxy/sxx:0))/n}
const onda=z=>x=>z[0]+z[1]*Math.sin(z[2]*x),zt=z=>'a = '+f2(z[0])+', b = '+f2(z[1])+', c = '+f2(z[2]);
INIT[21]=function(){
  codeHL($('#lezione-21'));
  /* by hand */
  (function(){
    const h=$('#c21hand');const z=[.5,1.5,2.8];const A=assi({W:680,H:330,x:[-5.3,5.3],y:[-2.4,3],l:44,b:38}),svg=tela(680,330,'Thirty noisy points and a sine wave','43rem'),o=out();h.append(svg,cur('a, height',-1,2,.1,z[0],v=>{z[0]=v;draw(1)},f1),cur('b, amplitude',0,2.5,.1,z[1],v=>{z[1]=v;draw(1)},f1),cur('c, frequency',2,5,.05,z[2],v=>{z[2]=v;draw(1)},f2),o);const m=missione(h,'aocchio','Bring the MSE below 0.40 by hand.');
    function draw(u){const w=onda(z),v=F(z);svg.innerHTML=A.base([-4,-2,0,2,4],[-2,-1,0,1,2,3],'x','')+A.clip(XD.map((x,i)=>line(A.X(x),A.Y(YD[i]),A.X(x),A.Y(w(x)),RED,2.6)).join('')+A.curva(w,YEL,3))+XD.map((x,i)=>punto(A.X(x),A.Y(YD[i]),4.6,'#fff')).join('');
      o.innerHTML='MSE = '+num(v.toFixed(3))+'.<br>'+(v<.4?bene('You cannot do much better')+': the minimum is 0.357.':v<.6?'Close. Now small adjustments.':v<.85?'About as good as a flat line, which gives 0.836.':'Worse than a flat line, which gives 0.836.');if(u)m(v<.4)}
    draw();
  })();
  /* squares and the mean */
  (function(){
    const h=$('#c21mean'),Y=[1,2,2,4,6];let a=1.2,last=6;const U=34,svg=tela(680,330,'Squared errors from a constant and the MSE curve','43rem'),o=out();h.append(svg,cur('the constant a',0,8,.1,a,v=>{a=v;draw(1)},f1),cur('the last point',1,8,.5,6,v=>{Y[4]=v;draw(0)},f1),o);const m=missione(h,'media','Make the total area of the squares as small as possible.');
    function draw(u){const mu=Y.reduce((s,v)=>s+v,0)/5,M=v=>Y.reduce((s,y)=>s+(y-v)**2,0)/5,YY=v=>300-v*U,A=assi({W:270,H:270,x:[0,8],y:[0,26],l:40,b:40,t:10});let s=line(24,YY(0),370,YY(0),'#8a969c',1.4)+line(24,YY(0),24,20,'#8a969c',1.4)+[2,4,6,8].map(v=>tx(18,YY(v)+4.5,v,{s:13,f:GRAY,a:'end'})).join('');Y.forEach((y,i)=>{const X=58+i*62,L=Math.abs(y-a)*U,left=X+L>372;s+='<rect x="'+(left?X-L:X)+'" y="'+Math.min(YY(y),YY(a))+'" width="'+L+'" height="'+L+'" fill="'+RED+'" fill-opacity=".2" stroke="'+RED+'" stroke-width="1.6"/>'});s+=line(24,YY(a),372,YY(a),YEL,3)+Y.map((y,i)=>punto(58+i*62,YY(y),6,'#fff',' stroke="#000" stroke-width="1.5"')).join('');s+='<g transform="translate(404,30)">'+A.base([0,2,4,6,8],[0,10,20],'a','MSE')+A.clip(A.curva(M,YEL,3))+punto(A.X(a),A.Y(M(a)),7,PINK,' stroke="#000" stroke-width="2"')+'</g>';svg.innerHTML=s;const ok=Math.abs(a-mu)<.051;
      o.innerHTML='MSE = '+num(f2(M(a)))+' at a = '+f1(a)+'.<br>'+(ok?bene('The minimum')+': it is the mean of the five points, '+f1(mu)+'.':a<mu?'A little higher.':'A little lower.');if(u)m(ok)}
    draw();
  })();
  /* gradient descent and minimize */
  (function(){
    const h=$('#c21gd');let me=0,al=.01,T,pl;const MT=[[.5,1.5,2.8],[.5517,1.051,3.7032],[.627,.4375,3.2781],[.5607,.7896,3.3222],[.6228,1.0015,3.3366],[.5587,.9952,3.3163],[.5777,.9796,3.3224],[.5773,.982,3.3225],[.5774,.9819,3.3224],[.5773,.9819,3.3224]];const gd=a=>{let x=[.5,1.5,2.8];const R=[x];for(let k=0;k<3000;k++){const g=G(x);x=x.map((v,i)=>v-a*g[i]);R.push(x);if(Math.hypot(...g)<1e-8)break}return R};
    const A=assi({W:330,H:300,x:[-5.2,5.2],y:[-2.2,3],l:34,b:34}),M=mappaQ({x:384,y:14,w:280,h:252,xr:[2.4,3.9],yr:[0,1.8],f:(c,b)=>F([FIT[0],b,c]),liv:[.37,.42,.5,.6,.7,.82,1,1.2,1.4,1.6,1.9],n:60}),svg=tela(680,310,'The fit on the data and the path on the map of the cost','44rem'),o=out();
    const idx=k=>me?k:Math.round((k/50)**2*(T.length-1)),mk=()=>{T=me?MT:gd(al)};mk();const ca=cur('α',.01,.2,.01,al,v=>{al=v;mk();pl.reset(50);pl.go(50,true)},f2);h.append(scelta('Method',[[0,'grad_desc'],[1,'minimize']],0,v=>{me=v;ca.hidden=!!v;mk();pl.reset(v?9:50);draw(0)}),svg,ca);let m=()=>{};
    const draw=(k,u)=>{const i=Math.min(idx(k),T.length-1),z=T[i],c=me?TEAL:PINK,P=T.slice(0,i+1).filter((_,j)=>me||j<30||j%5===0||j===i);svg.innerHTML=A.base([-4,-2,0,2,4],[-2,-1,0,1,2,3],'','')+A.clip(A.curva(onda(T[0]),'#5a666c',2,' stroke-dasharray="6 5"')+A.curva(onda(z),c,3.2))+XD.map((x,j)=>punto(A.X(x),A.Y(YD[j]),3.6,'#fff')).join('')+M.fondo+M.assi([2.5,3,3.5],[0,.5,1,1.5])+tx(524,302,'c',{s:15,f:ORG})+tx(373,24,'b',{s:15,f:ORG})+M.clip('<path d="'+P.map((v,j)=>(j?'L':'M')+M.X(v[2]).toFixed(1)+' '+M.Y(v[1]).toFixed(1)).join('')+'" fill="none" stroke="'+c+'" stroke-width="2.6"/>'+P.map(v=>punto(M.X(v[2]),M.Y(v[1]),me?4.4:2.6,c)).join('')+punto(M.X(FIT[2]),M.Y(FIT[1]),6,'none',' stroke="'+GRN+'" stroke-width="2.6"')+punto(M.X(z[2]),M.Y(z[1]),7,'#fff',' stroke="#000" stroke-width="2"'));const fin=i===T.length-1;
      o.innerHTML='Iteration '+num(fk(i))+' of '+fk(T.length-1)+': '+zt(z)+'.<br>MSE = '+num(F(z).toFixed(4))+(fin?', '+bene('converged')+'. Calls of the function: '+(me?'40':fk((T.length-1)*6))+'.':'.');if(u)m(!me&&fin&&T.length-1<200)};
    pl=passi(h,50,draw,{ms:110});h.append(o);m=missione(h,'duecento','Make gradient descent converge in fewer than 200 iterations.');draw(0);
  })();
  /* the result object */
  (function(){
    const h=$('#c21res'),R=['  message: Optimization terminated successfully.','  success: True','   status: 0','      fun: 0.35718717303274405','        x: [ 5.773e-01  9.819e-01  3.322e+00]','      nit: 9','      jac: [-7.752e-06 -9.678e-06  3.863e-06]',' hess_inv: [[ 5.271e-01  4.896e-02 -2.863e-03]\n            [ 4.896e-02  1.148e+00 -3.964e-02]\n            [-2.863e-03 -3.964e-02  1.500e-01]]','     nfev: 40','     njev: 10'],W=['The outcome in words.','<code>True</code> if it stopped because the gradient was practically zero, and not because of a problem.','The outcome as a number: 0 means that all is well.','The value of the function at the minimum, here the MSE.','The point where the minimum is: a, b, c, in this order.','The number of iterations.','The gradient at the final point: practically zero.','The estimate of the inverse of the Hessian, built by BFGS along the way.','How many times the function was called.','How many times the gradient was computed: ten, with four calls each.'],Q=[['Which attribute holds the best values of a, b, c?',4],['Which one says how small the MSE is?',3],['How many times was the function called?',8],['How many steps did it take?',5],['Which True or False value says that it did not run out of iterations?',1]];let i=0,err=0,sel=-1,lk=false;const hd=el('div','pick'),bx=el('div'),o=out(),nx=pieno('Next');bx.style.cssText='width:100%;display:flex;justify-content:center';h.append(hd,bx,riga(nx),o);const src=R.join('\n'),cd=codice(bx,src),own=[];R.forEach((r,k)=>r.split('\n').forEach(()=>own.push(k)));cd.L.forEach((d,j)=>{d.style.cursor='pointer';d.setAttribute('role','button');d.tabIndex=0;const go=()=>{sel=own[j];if(!lk){if(sel===Q[i][1])lk=true;else err++}draw(1)};d.onclick=go;d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});nx.onclick=()=>{if(i<Q.length-1)i++;else{i=0;err=0}lk=false;sel=-1;draw()};const m=missione(h,'oggetto','All five without a mistake.');
    function draw(u){hd.textContent='Question '+(i+1)+' of 5. '+Q[i][0];const H=own.map((k,j)=>k===sel?j:-1).filter(j=>j>=0);cd.hl(H,lk&&sel===Q[i][1]?'g':sel>=0&&!lk?'r':'');nx.disabled=!lk;nx.textContent=i<4?'Next':'Again';o.innerHTML=sel<0?'Tap the line with the answer.':(lk&&sel===Q[i][1]?bene('Yes')+', <code>r.'+R[sel].trim().split(':')[0]+'</code>. ':!lk?male('No.')+' ':'')+W[sel]+(lk&&i===4&&!err&&sel===Q[i][1]?'<br>'+bene('Five out of five.'):'');if(u)m(lk&&i===4&&!err)}
    draw();
  })();
  /* degree of a polynomial */
  (function(){
    const h=$('#c21over');let k=1;const vera=t=>.6*t**3-1.6*t+.4,r=seme(84),n01=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r()),X=Array.from({length:12},(_,i)=>-2+4*i/11),Y=X.map(x=>vera(x)+.6*n01()),X2=Array.from({length:40},(_,i)=>-1.95+3.9*i/39),Y2=X2.map(x=>vera(x)+.6*n01());
    /* orthogonal polynomials on the 12 points (three-term recurrence) */
    const base=x=>{const Q=[],q=[];const al=[],be=[];let p0=X.map(()=>0),p1=X.map(()=>1),v0=0,v1=1,n0=1;for(let j=0;j<12;j++){const nn=p1.reduce((s,v)=>s+v*v,0),c=p1.reduce((s,v,i)=>s+v*Y[i],0)/nn;Q.push(c);q.push(v1);const a=p1.reduce((s,v,i)=>s+X[i]*v*v,0)/nn,b=j?nn/n0:0,p2=p1.map((v,i)=>(X[i]-a)*v-b*p0[i]),v2=(x-a)*v1-b*v0;p0=p1;p1=p2;v0=v1;v1=v2;n0=nn}return Q.map((c,j)=>c*q[j])},pol=(d,x)=>base(x).slice(0,d+1).reduce((s,v)=>s+v,0);
    const mse=(A_,B,d)=>A_.reduce((s,x,i)=>s+(pol(d,x)-B[i])**2,0)/A_.length,TR=Array.from({length:12},(_,d)=>mse(X,Y,d)),TE=Array.from({length:12},(_,d)=>mse(X2,Y2,d)),bd=TE.indexOf(Math.min(...TE));h.dataset.best=bd;
    const A=assi({W:350,H:300,x:[-2.1,2.1],y:[-3.4,4],l:34,b:34}),B=assi({W:320,H:300,x:[0,11],y:[-3,2],l:58,b:44}),svg=tela(690,310,'Polynomial fit and error against the degree','44rem'),o=out();h.append(legend([['#fff','data used for the fit','dot'],['#6d7a80','new points','dot'],[YEL,'fit']]),svg,cur('degree',0,11,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'gradi','Find the degree with the smallest error on the new points.');const lg=v=>Math.log10(Math.max(v,1e-3));
    function draw(u){svg.innerHTML=A.base([-2,-1,0,1,2],[-2,0,2,4],'','')+X2.map((x,i)=>punto(A.X(x),A.Y(Y2[i]),3,'#6d7a80')).join('')+A.clip(A.curva(x=>pol(k,x),YEL,3))+X.map((x,i)=>punto(A.X(x),A.Y(Y[i]),5,'#fff')).join('')+'<g transform="translate(364,0)">'+B.base([0,2,4,6,8,10],[[-3,'0.001'],[-2,'0.01'],[-1,'0.1'],[0,'1'],[1,'10'],[2,'100']],'degree','MSE')+B.clip(B.poli(TR.map((v,i)=>[i,lg(v)]),'#fff',2.4)+B.poli(TE.map((v,i)=>[i,lg(v)]),RED,2.8))+TR.map((v,i)=>B.clip(punto(B.X(i),B.Y(lg(v)),i===k?6:3,'#fff'))).join('')+TE.map((v,i)=>B.clip(punto(B.X(i),B.Y(lg(v)),i===k?6:3,RED))).join('')+tx(B.X(6.2),B.Y(lg(TE[7]))-16,'on new points',{s:14,f:RED,a:'middle',w:600})+tx(B.X(.4),B.Y(-1.5),'on the data',{s:14,f:'#fff',a:'start',w:600})+'</g>';
      o.innerHTML='Degree '+num(k)+', '+(k+1)+(k?' knobs':' knob')+': MSE '+num(TR[k]<.0005?'0':TR[k].toFixed(TR[k]<.01?4:2))+' on the data, '+kol(RED,TE[k].toFixed(2))+' on new points.<br>'+(k===bd?bene('The best on new points')+'. The curve behind the data has degree 3.':k<3?'Too stiff to follow the points.':k===11?'It passes through all twelve points, and is useless between them.':'It follows the noise too.');if(u)m(k===bd)}
    draw();
  })();
  const PROF=Array.from({length:391},(_,i)=>[.2+i*.025,profilo(XD,YD,.2+i*.025)]);
  /* basins */
  (function(){
    const h=$('#c21basin');let c0=5;const A=assi({W:680,H:180,x:[-5.2,5.2],y:[-2.2,3],l:46,b:26,t:8}),B=assi({W:680,H:230,x:[.5,6.5],y:[.3,2.55],l:46,b:42,t:12}),svg=tela(680,420,'Fit and landing point for a chosen starting frequency','43rem'),o=out(),fatti=new Set();h.append(svg,cur('start: c',1,6,.05,c0,v=>{c0=v;draw(1)},f2),o);const m=missione(h,'valle','Find a start that ends in the wrong valley, and one that ends in the deepest.');
    function draw(u){const T=bfgs(F,G,[.5,1.5,c0]),z=ult(T),v=F(z),ok=v<.36,cc=Math.abs(z[2]);svg.innerHTML=A.base([-4,-2,0,2,4],[-2,0,2],'','')+A.clip(A.curva(onda(z),ok?GRN:RED,3))+XD.map((x,i)=>punto(A.X(x),A.Y(YD[i]),3.8,'#fff')).join('')+'<g transform="translate(0,186)">'+B.base([1,2,3,4,5,6],[.5,1,1.5,2],'c, frequency','MSE')+B.clip(B.poli(PROF,YEL,3)+B.poli(T.map(p=>[Math.abs(p[2]),F(p)]),PINK,1.8)+T.map(p=>punto(B.X(Math.abs(p[2])),B.Y(F(p)),3.4,PINK)).join('')+punto(B.X(c0),B.Y(F(T[0])),7,'#fff',' stroke="#000" stroke-width="2"')+punto(B.X(cc),B.Y(v),8,ok?GRN:RED,' stroke="#000" stroke-width="2"'))+tx(B.X(c0),B.Y(F(T[0]))-13,'start',{s:14,f:'#fff'})+'</g>';if(u)fatti.add(ok);
      o.innerHTML='From c = '+f2(c0)+' to c = '+num(f2(cc))+' in '+(T.length-1)+' iterations, MSE '+num(v.toFixed(3))+'.<br>'+(ok?bene('The deepest valley.'):T.length>80?male('Stopped by the limit of 80 iterations')+': c goes to 0 and b grows without end, almost a straight line.':male('A local minimum')+': zero slope, wrong wave.');if(u)m(fatti.size===2)}
    draw();
  })();
  /* many random starts */
  (function(){
    const h=$('#c21many'),p=.193;let R=[],n=5;const A=assi({W:680,H:220,x:[0,10],y:[.3,.92],l:50,b:42,t:12}),svg=tela(680,300,'Landing points of random starts and probability of success','43rem'),o=out(),b1=pieno('10 random starts'),b2=btn('Clear');h.append(svg,riga(b1,b2),cur('number of starts',1,40,1,n,v=>{n=v;draw(1)}),o);b1.onclick=()=>{for(let i=0;i<10;i++){const z=ult(bfgs(F,G,[-2+4*Math.random(),3*Math.random(),10*Math.random()]));R.push([Math.abs(z[2]),F(z)])}draw()};b2.onclick=()=>{R=[];draw()};const m=missione(h,'riavvii','How many starts do you need to be 99% sure of finding the deepest valley at least once?');
    function draw(u){const P=1-(1-p)**n,k=R.filter(r=>r[1]<.36).length;svg.innerHTML=A.base([0,2,4,6,8,10],[.4,.6,.8],'c, where the run ends','MSE')+A.clip(A.poli(PROF,'#6b6a2a',2)+R.map(r=>punto(A.X(r[0]),A.Y(r[1]),5,r[1]<.36?GRN:RED,' fill-opacity=".6"')).join(''))+rect(50,252,580,18,'#161616','#666',' rx="5"')+rect(50,252,580*P,18,P>=.99?GRN:TEAL,null,' rx="5"')+tx(50,290,'probability of at least one success in '+n+(n===1?' start':' starts'),{s:14,f:GRAY,a:'start'})+tx(630,290,(100*P).toFixed(1)+'%',{s:15,f:'#fff',a:'end',w:600});
      o.innerHTML=(R.length?'Runs: '+num(R.length)+', in the deepest valley: '+num(k)+'. Best MSE '+num(Math.min(...R.map(r=>r[1])).toFixed(3))+'.':'Press the button to launch.')+'<br>1 − (1 − 0.193)<sup>'+n+'</sup> = '+num(P.toFixed(3))+(P>=.99?', '+bene('enough')+'.':'.');if(u)m(P>=.99&&n<=22)}
    draw();
  })();
};
/* challenge: read the guess from the plot */
LAB[21]=function(){
  const h=$('#lab21'),win=sfida(h,'lancio','the deepest valley within two launches');let D,z,L,left,best;const A=assi({W:680,H:330,x:[-3.2,3.2],y:[-3.4,3.4],l:44,b:40}),svg=tela(680,330,'Noisy data and the starting guess','43rem'),o=out(),go=pieno('Launch minimize'),nw=btn('New data'),C=[cur('a',-1.5,1.5,.1,0,v=>{z[0]=v;L=null;draw()},f1),cur('b',.2,2,.1,1,v=>{z[1]=v;L=null;draw()},f1),cur('c',1,9,.1,2,v=>{z[2]=v;L=null;draw()},f1)];h.append(svg,...C,riga(go,nw),o);
  const nuovo=()=>{let ok=false;while(!ok){const t=[-1+2*Math.random(),1+.7*Math.random(),3.2+4.4*Math.random()],X=Array.from({length:44},(_,i)=>-3+6*i/43),Y=X.map(x=>onda(t)(x)+.22*(Math.random()+Math.random()+Math.random()+Math.random()-2)*1.73);D={X,Y,t,c:cost(X,Y)};best=ult(bfgs(D.c[0],D.c[1],t));ok=Math.abs(Math.abs(best[2])-t[2])<.25}z=[0,1,2];C.forEach((c,i)=>c.set(z[i]));L=null;left=2;draw()};nw.onclick=nuovo;go.onclick=()=>{if(!left)return;left--;L=bfgs(D.c[0],D.c[1],z);const w=ult(L);if(D.c[0](w)<D.c[0](best)+.01)win();draw()};
  function draw(){const w=L&&ult(L),v=L&&D.c[0](w),ok=L&&v<D.c[0](best)+.01;svg.innerHTML=A.base([-3,-2,-1,0,1,2,3],[-3,-2,-1,0,1,2,3],'x','')+A.clip(A.curva(onda(z),'#8f9aa0',2.2,' stroke-dasharray="7 5"')+(L?A.curva(onda(w),ok?GRN:RED,3.2):''))+D.X.map((x,i)=>punto(A.X(x),A.Y(D.Y[i]),4.2,'#fff')).join('');go.disabled=!left||!!ok;
    o.innerHTML=L?'From '+zt(z)+' it arrived at '+zt(w)+', MSE '+num(v.toFixed(3))+'.<br>'+(ok?bene('The deepest valley.')+' True values: '+zt(D.t)+'.':male('Wrong valley.')+' '+(left?'One launch left: count the peaks again.':'The true frequency was '+f2(D.t[2])+'. Try with new data.')):'The dashed curve is your guess. Launches left: '+num(left)+'.'}
  h._sol=()=>D.t;nuovo();
};
EX['21a']=()=>({q:'The model is a constant \\(a\\), the data are \\(y = 2, 3, 7\\). Which \\(a\\) minimizes the MSE, and what is the MSE there?',f:[{l:'\\(a\\)',a:4,t:.001},{l:'MSE',a:4.6667,t:.01}],
  h:'Set to zero the derivative of \\((2-a)^2 + (3-a)^2 + (7-a)^2\\).',s:'The mean: \\(12/3 = 4\\). Errors −2, −1, 3, squares 4, 1, 9: \\(14/3 = 4.67\\).'});
EX['21b']=()=>({q:'The model is \\(y = w\\,x\\), the data are \\((1, 2)\\) and \\((2, 3)\\). Starting from \\(w = 1\\), what is the derivative of the MSE? And where does one step with \\(\\al = 0.1\\) take you?',f:[{l:'derivative',a:-3,t:.001},{l:'new \\(w\\)',a:1.3,t:.001}],
  h:'\\(\\mathrm{MSE}(w) = \\tfrac12\\big((2-w)^2 + (3-2w)^2\\big)\\).',s:'Derivative: \\(-(2-w) - 2(3-2w)\\), which at 1 is \\(-1 - 2 = -3\\). New value: \\(1 + 0.3 = 1.3\\). The minimum is at \\(8/5 = 1.6\\).'});
QZ['21a']=()=>[{q:'Why do we pass <code>lambda z: MSE_loss(z, x_train, y_train)</code> and not <code>MSE_loss</code>?',o:['Because lambda functions are compiled, and so they are much faster than a normal function with three arguments','Because <code>minimize</code> varies the only argument of the function it receives: the data must already be inside','Because <code>MSE_loss</code> returns an array, and <code>minimize</code> needs a function that returns a single number','Because otherwise <code>minimize</code> would modify the data while it looks for the best parameters'],a:1,e:'The closure keeps the data and leaves only the unknowns free. This line appears in the solutions of nearly all the exams.',h:'How many arguments does the function given to <code>minimize</code> have to accept?'}];
QZ['21b']=()=>[{q:'A polynomial of degree 9 has MSE 0.05 on the data, one of degree 3 has 0.40. The noise has variance 0.36. Which one do you trust?',o:['Degree 9: its error is eight times smaller, and a smaller error is always better','Neither: with a noise of that size no polynomial can be trusted, whatever the degree','Degree 9, but only between the points: outside them it could go anywhere','Degree 3: its error is about as large as the noise, the other is smaller than it should be'],a:3,e:'No honest curve can have an error much smaller than the noise: it means that it is following the noise.',h:'How large should the error of the <em>true</em> curve be?'}];
QZ['21c']=()=>[{q:'<code>r.success</code> is <code>True</code>, but the curve does not resemble the data at all. What do you do?',o:['Change the starting guess, or launch from many random ones and keep the lowest <code>r.fun</code>','Increase the maximum number of iterations, because it stopped before the end','Divide the data by two, so that the curve has fewer points to follow','Nothing: success is success, and the data must contain a mistake'],a:0,e:'It has converged to a local minimum. More iterations would leave it where it is.',h:'Where is it stuck, and why?'}];
QZ['21']=()=>[
  {q:'In your tests <code>minimize</code> took far fewer iterations than your gradient descent. What is the main reason?',o:['It is written in a faster language, so that in the same time it can do many more iterations than a loop in Python','It uses only a part of the data at each iteration, and changes that part every time','It starts from a better point, because it tries many at random before choosing one of them','It is a quasi-Newton method: it estimates the curvature from past gradients, and picks direction and step length accordingly'],a:3,e:'The language explains the time per iteration, not their number. The question was asked in the exam of December 2022.',h:'What does BFGS know that gradient descent does not?'},
  {q:'<code>sol = minimize(f, z0)</code>. How do you get the best parameters and the corresponding cost?',o:['<code>sol[0]</code> and <code>sol[1]</code>','<code>sol.x</code> and <code>sol.fun</code>','<code>sol.min</code> and <code>sol.cost</code>','<code>f(sol)</code> and <code>sol</code>'],a:1,e:'The result is an object with named attributes. <code>f(sol.x)</code> also gives the cost.',h:'Look at the printed object.'},
  {q:'With 30 points, errors of 0.5 on 29 of them and of 5 on the last. What part of the total of the squares comes from that single point?',o:['About 1/30','About 15%','About 78%','All of it'],a:2,e:'\\(29 \\cdot 0.25 = 7.25\\), against 25: \\(25/32.25 = 78\\%\\). Squares give great weight to the points that are far away.',h:'Square first, then add.'},
  {q:'The fitted parameters give a smaller MSE than the true ones. How is it possible?',o:['The fit also follows part of the noise of this sample','There is a bug in the cost: it cannot happen','The true parameters were computed badly','The MSE was computed on different points'],a:0,e:'The minimum over all the curves is at most the value at the true curve. With more data the two get closer.',h:'Among all the possible curves, which has the smallest MSE by definition?'},
  {q:'One random start succeeds with probability 0.2. What is the probability that at least one of 10 succeeds?',o:['20%','100%, because 10 × 0.2 = 2','About 89%','About 11%'],a:2,e:'All ten fail with probability \\(0.8^{10} = 0.107\\).',h:'Compute the probability that they <em>all</em> fail.'}
];
})();

/* Lesson 22: binary search trees, insertion, search, in-order visit, depth */
(function(){
STELLE[22]=['tutti','intruso','figliodestro','posto','lunga','inordine','equilibrio','sfida|cp|pianta'];
INIT[22]=function(){
  codeHL($('#lezione-22'));
  /* sorted array */
  (function(){
    const h=$('#c22list'),V=[4,11,19,26,33,42,47,58,66,71,85,93];let k=52;const svg=tela(680,210,'Insertion in a sorted array','43rem'),o=out();h.append(svg,cur('new score',1,99,1,k,v=>{if(V.includes(v))v++;k=v;draw(1)},v=>V.includes(v)?v+1:v),o);const m=missione(h,'tutti','Choose a score that forces all twelve to move.');
    function draw(u){const p=V.filter(v=>v<k).length,n=12-p,W=48,X=i=>28+i*W,y1=34,y2=140;let s='';V.forEach((v,i)=>{const mo=i>=p;s+=rect(X(i),y1,W,40,mo?OBG:'#11171b',mo?ORG:'#5b676d',' stroke-width="1.6"')+tx(X(i)+W/2,y1+26,v,{s:16,f:'#fff'});s+=freccia(X(i)+W/2,y1+42,X(mo?i+1:i)+W/2,y2-3,{c:mo?ORG:'#3f4a50',w:mo?2.4:1.4,cap:1})});for(let i=0;i<13;i++){const v=i<p?V[i]:i===p?k:V[i-1],c=i===p?GRN:i>p?ORG:'#5b676d';s+=rect(X(i),y2,W,40,i===p?GBG:i>p?OBG:'#11171b',c,' stroke-width="'+(i===p?2.6:1.6)+'"')+tx(X(i)+W/2,y2+26,v,{s:16,f:'#fff',w:i===p?700:400})}s+=tx(28,22,'before',{s:13.5,f:GRAY,a:'start'})+tx(28,200,'after',{s:13.5,f:GRAY,a:'start'});svg.innerHTML=s;
      o.innerHTML='Score '+num(k)+' goes to position '+num(p)+': '+kol(ORG,n+(n===1?' element moves':' elements move'))+'.<br>'+(n===12?'The smallest is the most expensive.':n===0?'The largest is free: nobody moves.':'Finding the position took at most 4 comparisons. The rest is moving.');if(u)m(n===12)}
    draw();
  })();
  /* find the intruder: the key that breaks the rule is a leaf */
  (function(){
    const h=$('#c22prop'),Q=[[[50,30,70,20,40,60,80],[40,55],'55 is larger than 50, but it is in the left subtree of 50. It is larger than its parent 30, and that is not enough.'],[[40,20,60,10,30,50,75,25,33],[50,35],'35 is smaller than 40, but it is on its right.'],[[80,40,95,15,60,8,22,55,70],[55,38],'38 is in the right subtree of 40, and it is smaller than 40.'],[[50,41,90,37,45,62,97,43,48],[48,53],'53 is larger than 50, but it is in the left subtree of 50. With its parent 45 it is fine: the problem is two levels up.']];let i=0,ok=0,sel=null,lk=false;const hd=el('div','pick'),svg=tela(640,276,'A tree with one node in the wrong place','40rem'),o=out(),nx=pieno('Next tree');h.append(hd,svg,riga(nx),o);let T,P;const mk=()=>{T=AL.fai(Q[i][0]);P=AL.posa(T,{x0:20,x1:620,y0:30,y1:260,dy:72});AL.cerca(T,Q[i][1][0]).n.key=Q[i][1][1]};mk();nx.onclick=()=>{if(i<3)i++;else{i=0;ok=0}sel=null;lk=false;mk();draw()};toccabile(svg,t=>{if(lk)return;sel=+t;lk=true;if(sel===Q[i][1][1])ok++;draw(1)});const m=missione(h,'intruso','All four at the first attempt.');
    function draw(u){const bad=Q[i][1][1];hd.textContent='Tree '+(i+1)+' of 4';svg.innerHTML=AL.disegna(T,P,{r:21,t:1,n:q=>lk&&q.key===bad?{f:RBG,c:RED,w:3.4}:lk&&q.key===sel?{c:YEL,w:3}:null});nx.disabled=!lk;nx.textContent=i<3?'Next tree':'Again';o.innerHTML=!lk?'Compare each node with <em>all</em> its ancestors.':(sel===bad?bene('Right.'):male('No, it is '+bad+'.'))+' '+Q[i][2];if(u)m(i===3&&ok===4)}
    draw();
  })();
  /* what a node contains */
  (function(){
    const h=$('#c22node'),T=AL.fai(AL.K20),P=AL.posa(T,{x0:8,x1:672,y0:22,y1:410,dy:43});let s=157;const svg=tela(680,440,'The tree of the lecture with twenty keys','44rem'),sp=spia(null),o=out();h.append(legend([[PUR,'parent'],[TEAL,'left'],[ORG,'right']]),svg,sp.el,o);toccabile(svg,t=>{s=+t;draw(1)});const m=missione(h,'figliodestro','Find the only node with a right child and no left child.');
    function draw(u){const q=AL.cerca(T,s).n;svg.innerHTML=AL.disegna(T,P,{r:15,s:12.5,t:1,n:z=>z===q?{f:'#2c3a42',c:'#fff',w:3.2}:z===q.parent?{f:LBG,c:PUR,w:3}:z===q.left?{f:TBG,c:TEAL,w:3}:z===q.right?{f:OBG,c:ORG,w:3}:null,e:z=>z===q?{c:PUR,w:4}:z.parent===q?{c:z===q.left?TEAL:ORG,w:4}:null});const K=z=>z?'Node '+z.key:'None';sp.set([['key',q.key,'#fff'],['parent',K(q.parent),PUR],['left',K(q.left),TEAL],['right',K(q.right),ORG]]);o.innerHTML='<code>print</code> shows: <code>'+AL.testo(q)+'</code>.<br>'+(q.parent?q.left||q.right?'':'No children: it is a <strong>leaf</strong>.':'No parent: it is the root.');if(u)m(!q.left&&!!q.right)}
    draw();
  })();
  /* guided insertion */
  (function(){
    const h=$('#c22ins'),K0=[35,176,157,139,12],NEW=[193,21,167,130,7,139];let T,i,cur_,err,msg,fin;const svg=tela(330,330,'The tree while a key goes down','20rem'),cd=codice(null,'parent = None\nopen_spot = self.root\nwhile open_spot is not None:\n    parent = open_spot\n    if node.key < parent.key:\n        open_spot = parent.left\n    elif node.key > parent.key:\n        open_spot = parent.right\n    else:\n        raise Exception(\n            "Cannot add the same key twice")\nnode.parent = parent\nif node.key < parent.key:\n    parent.left = node\nelse:\n    parent.right = node'),hd=el('div','pick'),bl=btn('smaller: go left',true),br=btn('larger: go right',true),be=btn('equal',true),z=btn('Start again'),o=out();h.append(hd);affianca(h,[svg],[cd.el]).classList.add('largo2');h.append(riga(bl,be,br),riga(z),o);const zero=()=>{T=AL.fai(K0);i=0;cur_=T.root;err=0;msg='';fin=false;draw([1,2,3])};
    const passo=w=>{if(fin)return;const k=NEW[i],c=cur_.key,g=k<c?0:k>c?2:1;if(w!==g){err++;msg=male('No')+': '+k+(g===1?' is equal to ':g?' is larger than ':' is smaller than ')+c+'.';draw([4,6,8],1,'r');return}if(g===1){msg=bene('The exception')+': '+k+' is already in the tree. Nothing is inserted.';fin=true;draw([9,10],1,'r');return}const nx=g?cur_.right:cur_.left;if(nx){cur_=nx;msg=k+(g?' &gt; ':' &lt; ')+c+': go '+(g?'right':'left')+', to '+nx.key+'.';draw([g?7:5,2,3],1)}else{AL.ins(T,k);msg=bene('Room found')+': '+k+' becomes the '+(g?'right':'left')+' child of '+c+'.';i++;const n=AL.cerca(T,k).n;last=n;cur_=T.root;draw([11,g?15:13],1,'g')}};let last=null;bl.onclick=()=>passo(0);be.onclick=()=>passo(1);br.onclick=()=>passo(2);z.onclick=zero;const m=missione(h,'posto','Insert all the keys without a wrong turn. The last one hides a surprise.');
    function draw(L,u,c){const P=AL.posa(T,{x0:0,x1:330,y0:58,y1:300,dy:50}),k=NEW[Math.min(i,5)];hd.innerHTML=fin?'Done':'Key '+(i+1)+' of 6: insert <strong>'+k+'</strong>';let s=AL.disegna(T,P,{r:16,s:13.5,n:q=>q===cur_&&!fin?{f:'#2c3a42',c:YEL,w:3.4}:q===last?{f:GBG,c:GRN,w:3}:null});if(!fin){const p=P.get(cur_);s+=nodo(p[0],p[1]-36,k,{r:14,s:13,f:GBG,c:GRN,w:2.4})}svg.innerHTML=s;cd.hl(L,c);[bl,be,br].forEach(b=>{b.disabled=fin});o.innerHTML=(msg||'You are at the root. Where does '+k+' go?')+(err?'<br>Wrong turns: '+err+'.':'');if(u)m(fin&&!err)}
    zero();
  })();
  /* search */
  (function(){
    const h=$('#c22search'),T=AL.fai(AL.K50),P=AL.posa(T,{x0:9,x1:671,y0:18,y1:370,dy:29});let k=97;const svg=tela(680,390,'Search in the tree with fifty keys','44rem'),o=out();h.append(svg,cur('key',0,199,1,k,v=>{k=v;draw(1)}),o);const m=missione(h,'lunga','Find a key that is present and needs the longest possible search, 13 comparisons.');
    function draw(u){const {n,via}=AL.cerca(T,k),S=new Set(via),L=via[via.length-1];svg.innerHTML=AL.disegna(T,P,{r:10.5,s:8.8,n:q=>q===n?{f:GBG,c:GRN,w:3}:S.has(q)?{f:q===L&&!n?RBG:'#2c3a42',c:q===L&&!n?RED:YEL,w:2.8}:{c:'#5b676d',w:1.4},e:q=>S.has(q)?{c:YEL,w:3.4}:{c:'#3f4a50',w:1.5}});const v=via.length;
      o.innerHTML='Search for '+num(k)+': '+num(v)+(v===1?' comparison, ':' comparisons, ')+(n?bene('found'):male('None')+', it would hang from '+L.key)+'.<br>'+(n?'Going through a list from the start could take up to 50.':'The other '+(50-v)+' nodes were never looked at.');if(u)m(!!n&&v===13)}
    draw();
  })();
  /* in-order visit */
  (function(){
    const h=$('#c22order');let T,P,L,i,err,msg;const svg=tela(560,330,'A tree to visit in order','36rem'),o=out(),z=btn('New tree');h.append(svg,riga(z),o);const nuovo=()=>{let t;do{const K=[];while(K.length<10){const v=1+Math.floor(98*Math.random());if(!K.includes(v))K.push(v)}t=AL.fai(K)}while(AL.prof(t.root)>5||AL.prof(t.root)<4||!t.root.left||!t.root.right);T=t;const Q=AL.posa(T,{x0:10,x1:550,y0:28,y1:300,dy:66});P=Q;L=AL.ord(T.root);i=0;err=0;msg='';draw()};z.onclick=nuovo;toccabile(svg,t=>{if(i>=L.length)return;const k=+t;if(k===L[i].key){i++;msg=i<L.length?(L[i-1].right?'Printed. Now its right subtree, starting from the far left.':'Printed. It has nothing on the right: go back up.'):''}else{err++;msg=male('Not yet')+': '+(k>L[i].key?'something smaller still has to be printed.':'already printed.')}draw(1)});const m=missione(h,'inordine','Visit the whole tree without a mistake.');
    function draw(u){const S=new Set(L.slice(0,i));svg.innerHTML=AL.disegna(T,P,{r:20,t:1,n:q=>S.has(q)?{f:GBG,c:GRN,w:2.6}:null});o.innerHTML='Printed: '+(i?L.slice(0,i).map(q=>num(q.key)).join(' '):'nothing yet')+'.<br>'+(i===L.length?bene('All in increasing order')+(err?', with '+(err===1?'one mistake.':err+' mistakes.'):', without a mistake.'):msg||'Which node comes first? Think of the code.');if(u)m(i===L.length&&!err)}
    nuovo();
  })();
  /* shape and order of arrival */
  (function(){
    const h=$('#c22shape');let n=15,q=0,sd=4;const svg=tela(680,360,'Tree shape for three orders of insertion','44rem'),o=out(),z=btn('Another random order');h.append(scelta('Order of insertion',[[0,'already sorted'],[1,'random'],[2,'the middle first']],0,v=>{q=v;z.parentNode.hidden=v!==1;draw(1)}),svg,cur('number of keys n',1,63,1,n,v=>{n=v;draw(1)}),riga(z),o);z.parentNode.hidden=true;z.onclick=()=>{sd++;draw(1)};const m=missione(h,'equilibrio','Put 31 keys into only 5 levels.');
    function draw(u){const S=Array.from({length:n},(_,i)=>i+1),K=q===0?S:q===2?AL.bil(S):mescola(S.slice(),seme(sd*97+n)),T=AL.fai(K),D=AL.prof(T.root),P=AL.posa(T,{x0:8,x1:672,y0:22,y1:344,dy:56}),r=clamp(Math.min(300/n,170/D),2.2,17),b=Math.ceil(Math.log2(n+1)-1e-9);svg.innerHTML=AL.disegna(T,P,{r,muto:r<8,s:r*.9});
      o.innerHTML=num(n)+(n===1?' key, ':' keys, ')+num(D)+(D===1?' level':' levels')+'. The minimum possible is '+b+'.<br>'+(D===b?bene('Perfect')+': no tree with these keys is lower.':q===0?male('A chain')+': searching it is like going through a list.':q===1?(D>=n-1?'By bad luck, a chain or almost.':'Not perfect, but far from a chain.'):'');if(u)m(n===31&&D===5)}
    draw();
  })();
};
/* challenge: plan the order of insertion */
LAB[22]=function(){
  const h=$('#lab22'),win=sfida(h,'pianta','fifteen keys in four levels'),row=el('div','ctl'),svg=tela(680,330,'The tree you are building','44rem'),o=out(),z=btn('New keys'),un=btn('Undo');let K,Q,vinto;h.append(row,svg,riga(un,z),o);
  const nuovo=()=>{const S=new Set();while(S.size<15)S.add(1+Math.floor(98*Math.random()));K=[...S].sort((a,b)=>a-b);Q=[];vinto=false;draw()};z.onclick=nuovo;un.onclick=()=>{if(!vinto){Q.pop();draw()}};row.style.maxWidth='40rem';
  function draw(){row.innerHTML='';K.forEach(k=>{const b=btn(String(k),true);b.disabled=Q.includes(k);b.style.minWidth='2.9rem';b.onclick=()=>{Q.push(k);draw();if(Q.length===15&&AL.prof(AL.fai(Q).root)===4&&!vinto){vinto=true;win()}};row.append(b)});const T=AL.fai(Q),D=AL.prof(T.root),P=AL.posa(T,{k:[K[0],K[14]],x0:24,x1:656,y0:26,y1:306,dy:62});
    /* evenly spaced by position in the sorted row */
    P.forEach((p,q)=>{p[0]=30+K.indexOf(q.key)*44.2});svg.innerHTML=AL.disegna(T,P,{r:17,s:14,n:q=>P.get(q)[1]>26+3.1*62?{f:RBG,c:RED,w:2.6}:null});un.disabled=!Q.length||vinto;const bad=D>4;
    o.innerHTML=Q.length?num(Q.length)+' of 15 inserted, '+num(D)+(D===1?' level':' levels')+'.'+(Q.length===15?'<br>'+(D===4?bene('Perfect tree.'):male('Too tall')+'. Undo, or try again.'):bad?'<br>'+male('A fifth level')+': one of the keys arrived too early.':''):'Which key should be the root?'}
  nuovo();
};
EX['22a']=()=>({q:'Insert these keys in an empty tree, in this order: 8, 3, 10, 1, 6, 14, 4, 7, 13. How many levels does the tree have? And how many comparisons does the search for 7 take?',f:[{l:'levels',a:4,t:.01},{l:'comparisons for 7',a:4,t:.01}],
  h:'Draw it. 7 is smaller than 8, larger than 3 and larger than 6.',s:'Root 8; then 3 and 10; then 1, 6 and 14; then 4, 7 and 13: four levels. The path to 7 is 8, 3, 6, 7: four comparisons.'});
EX['22b']=()=>({q:'You have one million different keys. What is the smallest possible number of levels? And the largest?',f:[{l:'smallest',a:20,t:.01},{l:'largest',a:1000000,t:.5}],
  h:'With \\(L\\) full levels there is room for \\(2^L - 1\\) nodes.',s:'\\(2^{19} - 1 = 524{,}287\\) is not enough, \\(2^{20} - 1 = 1{,}048{,}575\\) is: 20 levels. In the worst case, a chain: one million.'});
QZ['22a']=()=>[{q:'A node with key 40 has left child 25, and 25 has a right child. Which values can that right child have?',o:['Any value larger than 25','Any value larger than 40','Only values between 25 and 40','Only values smaller than 25'],a:2,e:'It is larger than its parent, 25, but it is also in the left subtree of 40, so it must be smaller than 40.',h:'It has two ancestors. What does each one demand?'}];
QZ['22b']=()=>[{q:'Why does the loop of <code>insert</code> keep the variable <code>parent</code> as well as <code>open_spot</code>?',o:['To count the levels, because the tree must know its own depth after each insertion','Because when the free place is found <code>open_spot</code> is <code>None</code>, and you still need the node to hang the new one from','To go back to the root at the end, and check that the tree is still ordered','Because Python does not allow a loop that changes the only variable of its condition'],a:1,e:'<code>None</code> does not know who its parent was. The variable one step behind does.',h:'What is the value of <code>open_spot</code> at the end of the loop?'}];
QZ['22c']=()=>[{q:'You build a tree with <code>build_tree(sorted(a))</code>, with \\(n\\) keys. How much does the whole construction cost?',o:['\\(O(n)\\)','\\(O(\\log n)\\)','\\(O(n \\log n)\\)','\\(O(n^2)\\)'],a:3,e:'Each new key goes down the whole chain: \\(1 + 2 + \\dots + n\\). The \\(O(n \\log n)\\) in the comment of the lecture holds when the tree stays reasonably balanced.',h:'How long is the path of the last key?'}];
QZ['22']=()=>[
  {q:'In a BST, is it automatic to know whether a key is already present?',o:['Yes: the tree keeps a list of all its keys, and <code>in</code> looks at that list in constant time','Yes: it is enough to compare the key with the root, which is always the middle one','No: you must visit all the nodes, because the key could be in either subtree of each node','No: you must search for it from the root, left or right according to <code>key</code>, until you find it or reach <code>None</code>'],a:3,e:'A theory question of the exams. The attributes used are <code>key</code>, <code>left</code> and <code>right</code>. <code>insert</code> does it along the way, and raises an exception if it finds it.',h:'What does the tree know about itself?'},
  {q:'What is the defining property of a BST?',o:['For each node, the keys in the left subtree are smaller and those in the right subtree larger','Every node has exactly two children, except the leaves in the last level','All the leaves are at the same level, so every search takes the same number of steps','Each parent has a key larger than those of its children, so the root is the maximum'],a:0,e:'The third describes a perfectly full tree, the fourth another structure, called a heap.',h:'Which rule makes the search possible?'},
  {q:'A tree with 1,000 nodes has 1,000 levels. How was it built, most likely?',o:['With keys inserted in increasing or decreasing order','With the middle key first, then those of the two halves','With keys inserted in random order, one at a time','It is impossible: the maximum is about ten levels'],a:0,e:'Each new key is an extreme one and goes to the end of the chain.',h:'When does every node have only one child?'},
  {q:'You have a million readings, loaded once and never changed, and you need to search them many times. What do you choose?',o:['A BST: its search is always faster than the one in an array','A sorted array: same logarithmic search, less memory, no insertions to pay for','An unsorted list: with no insertions there is no need for an order','A BST built by inserting the readings in increasing order'],a:1,e:'The advantage of the tree is in insertions and deletions. Without them you pay its memory for nothing.',h:'Which cost of the array disappears if the data never change?'},
  {q:'<code>in_order_print</code> visits the left subtree, then the node, then the right one. What would be printed if you exchanged left and right?',o:['The keys in random order','Only the leaves','The keys in decreasing order','The levels one at a time'],a:2,e:'First everything larger, then the node, then everything smaller.',h:'What is on the right of each node?'}
];
})();

/* Lesson 23: minimum, successor, transplant, deletion */
(function(){
STELLE[23]=['zeropassi','scalata','potatura','unsolo','cinque','perso','cerchio','sfida|cp|erede'];
const sopra=(P,a,b,c,w,k)=>{const p=P.get(a),q=P.get(b);return p&&q?freccia(p[0],p[1],q[0],q[1],{c,w:w||3,k:k||0,r1:17,r2:19}):''};
INIT[23]=function(){
  codeHL($('#lezione-23'));
  const T20=()=>AL.fai(AL.K20),PO={x0:8,x1:672,y0:22,y1:410,dy:43};
  /* minimum and maximum of a subtree */
  (function(){
    const h=$('#c23min'),T=T20(),P=AL.posa(T,PO);let s=157;const svg=tela(680,434,'Walk to the minimum and to the maximum of a subtree','44rem'),o=out();h.append(legend([[TEAL,'towards the minimum'],[ORG,'towards the maximum']]),svg,o);toccabile(svg,t=>{s=+t;draw(1)});const m=missione(h,'zeropassi','Find a node that is not at the bottom, and is already the minimum of its subtree.');
    function draw(u){const q=AL.cerca(T,s).n,A=[q],B=[q];while(A[A.length-1].left)A.push(A[A.length-1].left);while(B[B.length-1].right)B.push(B[B.length-1].right);const S=new Set(AL.ord(q)),a=A[A.length-1],b=B[B.length-1];svg.innerHTML=AL.disegna(T,P,{r:15,s:12.5,t:1,n:z=>z===q?{f:'#2c3a42',c:'#fff',w:3.2}:z===a?{f:TBG,c:TEAL,w:3}:z===b?{f:OBG,c:ORG,w:3}:A.includes(z)?{c:TEAL,w:2.6}:B.includes(z)?{c:ORG,w:2.6}:S.has(z)?null:{op:.34},e:z=>z!==q&&A.includes(z)?{c:TEAL,w:4}:z!==q&&B.includes(z)?{c:ORG,w:4}:S.has(z)&&z!==q?null:{op:.3}});const n=v=>num(v)+(v===1?' step':' steps');
      o.innerHTML='Subtree of '+q.key+', '+S.size+(S.size===1?' node':' nodes')+': minimum '+kol(TEAL,a.key)+' in '+n(A.length-1)+', maximum '+kol(ORG,b.key)+' in '+n(B.length-1)+'.<br>'+(A.length===1?bene('No left child')+': the search for the minimum ends before it begins.':'');if(u)m(A.length===1&&!!q.right)}
    draw();
  })();
  /* successor and predecessor */
  (function(){
    const h=$('#c23succ'),T=T20(),P=AL.posa(T,PO);let s=97,d=1;const svg=tela(680,434,'Walk to the next or previous key','44rem'),o=out();h.append(scelta('Looking for the',[[0,'successor'],[1,'predecessor']],1,v=>{d=v;draw(1)}),svg,o);toccabile(svg,t=>{s=+t;draw(1)});const m=missione(h,'scalata','Find a node that has to climb eight levels to meet its neighbour.');
    function draw(u){const q=AL.cerca(T,s).n,R_=d?'left':'right',L_=d?'right':'left',V=[q];let r=null,giu=!!q[R_];if(giu){let z=q[R_];V.push(z);while(z[L_]){z=z[L_];V.push(z)}r=z}else{let n=q,p=n.parent;while(p){V.push(p);if(p[L_]===n){r=p;break}n=p;p=n.parent}}const S=new Set(V),c=giu?GRN:PUR;svg.innerHTML=AL.disegna(T,P,{r:15,s:12.5,t:1,n:z=>z===q?{f:'#2c3a42',c:'#fff',w:3.2}:z===r?{f:YBG,c:YEL,w:3.4}:S.has(z)?{c,w:2.6}:null})+V.slice(1).map((z,i)=>sopra(P,V[i],z,c,3.4,.1)).join('');const w=d?'predecessor':'successor',k=V.length-1;
      o.innerHTML=(r?'The '+w+' of '+q.key+' is '+num(r.key)+', in '+k+(k===1?' step.':' steps.'):q.key+' has no '+w+': it is the '+(d?'minimum':'maximum')+' of the tree.')+'<br>'+(giu?kol(GRN,'Case 1')+': it has a '+R_+' subtree. One step '+R_+', then always '+L_+'.':kol(PUR,'Case 2')+': no '+R_+' subtree. Climb until you arrive from the '+L_+'.');if(u)m(!giu&&!!r&&k>=8)}
    draw();
  })();
  /* naive cut */
  (function(){
    const h=$('#c23naive');let T,P,s=null;const svg=tela(680,434,'What is lost with a naive deletion','44rem'),o=out(),z=btn('Put everything back'),mk=()=>{T=T20();P=AL.posa(T,PO);s=null};mk();h.append(svg,riga(z),o);z.onclick=()=>{mk();draw()};toccabile(svg,t=>{const q=AL.cerca(T,+t).n;s=q.parent?q:null;draw(1,q)});const m=missione(h,'potatura','Find a node for which this deletion does no damage.');
    function draw(u,q){const S=s?new Set(AL.ord(s)):new Set(),n=S.size-1;svg.innerHTML=AL.disegna(T,P,{r:15,s:12.5,t:1,n:z=>z===s?{f:RBG,c:RED,w:3}:S.has(z)?{c:RED,op:.5,w:2}:null,e:z=>z===s?{op:0}:S.has(z)?{c:RED,op:.4}:null});
      o.innerHTML=u&&!s&&q&&!q.parent?'The root has no parent: here you would write <code>self.root = None</code>, and lose the whole tree.':!s?'Tap a node to cut its link with the parent.':'Removed '+num(s.key)+'. '+(n?male(n+(n===1?' other node is':' other nodes are')+' lost with it.')+'<br>No reference leads there from the root any more.':bene('Nothing else is lost')+': it is a leaf.<br>This is case 1 of the deletion.');if(u)m(!!s&&!n)}
    draw();
  })();
  /* transplant */
  (function(){
    const h=$('#c23trans');let lato=0,nu=1,S,pl;const svg=tela(300,312,'References before and after the transplant','20rem'),cd=codice(null,'def transplant(self, root, old_root):\n    parent = old_root.parent\n    if parent is None:\n        self.root = root\n        return\n    if parent.left is old_root:\n        parent.left = root\n    else:\n        parent.right = root\n    if root is not None:\n        root.parent = parent\n        old_root.parent = None'),o=out();
    const mk=()=>{const g={giu:'old',su:'old',vs:'p'};S=[];const p=(l,f,k)=>{Object.assign(g,k||{});S.push(Object.assign({},g,{l,f}))};p([0],'Before. '+(lato===2?'The old node is the top of the tree.':'The old node is the '+(lato?'right':'left')+' child of 50.')+' In its place we want '+(nu?'its child':'nothing')+'.');p([1],lato===2?'It has no parent: <code>parent</code> is <code>None</code>.':'<code>parent</code> is the node 50.');if(lato===2){p([2,3],'The tree now starts from '+(nu?'the new node.':'nothing: it is empty.'),{giu:'new'});p([4],nu?male('And it returns.')+' The new top still has a parent, the old node. We will come back to this.':'And it returns.',{err:nu})}else{p(lato?[5,7,8]:[5,6],'It was on the '+(lato?'right':'left')+': that reference now leads to '+(nu?'the new node.':'<code>None</code>.'),{giu:'new'});if(nu){p([9,10],'The new node gets the right parent.',{su:'p'});p([11],'The old one is let go. It still points to its child, but nobody points to it.',{vs:null})}else p([9],'<code>root</code> is <code>None</code>: no second reference to correct. '+bene('One change in all.'))}};mk();
    const ri=()=>{mk();pl.reset(S.length-1);draw(0,1)};h.append(scelta('The old node is',[[0,'a left child'],[1,'a right child'],[2,'the top of the tree']],0,v=>{lato=v;ri()}),scelta('In its place',[[1,'its child'],[0,'None']],1,v=>{nu=v;ri()}));affianca(h,[svg],[cd.el]).classList.add('largo2');let m=()=>{};
    const draw=(k,u)=>{const g=S[k],p=[150,40],od=lato===2?[150,140]:lato?[226,140]:[74,140],nw=lato===2?[150,254]:lato?[252,254]:[48,254],nk=lato===1?[80,70]:lato===0?[30,20]:[50,30],D=(a,b,c,s,x)=>freccia(...a,...b,Object.assign({c,w:3,k:s,r1:21,r2:23},x||{})),dn=.14*(lato===1?1:-1);let s='';if(lato===2)s+=tx(150,46,'self.root',{s:15,f:'#cfd8dc'});if(g.giu==='old')s+=lato===2?freccia(150,54,150,140,{c:'#e8eef1',w:3,r1:0,r2:23}):D(p,od,'#e8eef1',dn);else if(nu)s+=lato===2?freccia(164,54,170,238,{c:YEL,w:4,k:-.35,r1:0,r2:2}):D(p,nw,YEL,lato?-.34:.34,{w:4});if(lato!==2&&g.vs==='p')s+=D(od,p,PUR,dn,{dash:'5 4',w:2.4});if(nu){s+=D(od,nw,g.vs===null||g.giu==='new'?'#4d5a61':'#e8eef1',-.13);s+=g.su==='old'?D(nw,od,g.err?RED:PUR,-.13,{dash:'5 4',w:g.err?4:2.4}):D(nw,p,YEL,lato?.52:-.52,{dash:'6 4',w:3.4})}if(lato!==2)s+=nodo(...p,50,{r:20,c:'#cfd8dc'});s+=nodo(...od,nk[0],{r:20,f:RBG,c:RED,w:2.6,op:g.giu==='new'?.6:1});if(nu)s+=nodo(...nw,nk[1],{r:20,f:GBG,c:GRN,w:2.8});s+=tx(od[0]+(lato===1?0:0),od[1]+(lato===2?-28:-28),'old',{s:13,f:RED})+(nu?tx(nw[0],nw[1]+38,'root',{s:13,f:GRN}):'');if(g.giu==='new'&&!nu)s+=tx(lato===2?150:lato?246:54,lato===2?84:100,'None',{s:15,f:YEL,w:600});svg.innerHTML=s;cd.hl(g.l,g.err?'r':k===S.length-1?'g':'');o.innerHTML=g.f;if(u)m(k===S.length-1&&(lato===2||!nu))};
    pl=passi(h,S.length-1,draw,{ms:1500});h.append(o);m=missione(h,'unsolo','Find a situation in which only one reference changes, and follow it to the end.');draw(0);
  })();
  /* deletion, five cases */
  (function(){
    const h=$('#c23del');let T,P,s=null,v=null,msg='';const visti=new Set(),svg=tela(680,372,'Deleting a node from a tree','44rem'),o=out(),d=pieno('Delete it'),z=btn('New tree'),bd=el('div','ctl');h.append(bd,svg,riga(d,z),o);const opz={x0:14,x1:666,y0:28,y1:340,dy:68};
    const nuovo=()=>{for(;;){const K=[];while(K.length<15){const k=1+Math.floor(98*Math.random());if(!K.includes(k))K.push(k)}T=AL.fai(K);if(AL.prof(T.root)<=5&&new Set(AL.ord(T.root).map(AL.caso)).size===5&&T.root.left&&T.root.right)break}P=AL.posa(T,opz);s=null;msg='';draw()};z.onclick=()=>{if(v)v.stop();nuovo()};toccabile(svg,t=>{const q=AL.cerca(T,+t).n;if(q){if(v)v.stop();P=AL.posa(T,opz);s=q;msg='';draw()}});const TX=[0,'no children. Its parent forgets it, and that is all.','only a right child, which takes its place with all its subtree.','only a left child, which takes its place with all its subtree.','two children, and the right one has nobody on its left: it is the successor. It moves up and takes the left subtree.','two children, and the successor is deeper. It leaves its place, and comes to take this one.'];const m=missione(h,'cinque','Delete a node in each of the five cases.');
    d.onclick=()=>{if(!s)return;const q=s,c=AL.caso(q),P0=P,g=P0.get(q);const er=c===5||c===4?AL.min(q.right):q.left||q.right;AL.del(T,q,true);visti.add(c);s=null;const P1=AL.posa(T,opz);msg=bene('Deleted '+q.key)+', case '+c+'. '+(c===1?'Nobody takes its place.':er.key+' is now in its place.')+(T.size<4?' The tree is almost empty: take a new one.':'');m(visti.size===5);if(v)v.stop();v=moto(800,u=>{const Q=new Map();P1.forEach((p,k)=>{const a=P0.get(k)||p;Q.set(k,[a[0]+(p[0]-a[0])*u,a[1]+(p[1]-a[1])*u])});P=Q;draw(er,q,g,1-u)},()=>{P=AL.posa(T,opz);draw(er)})};
    function draw(er,q,g,op){const c=s?AL.caso(s):0,e=s&&(c>3?AL.min(s.right):s.left||s.right);bd.innerHTML='';for(let i=1;i<6;i++){const b=el('span','','case '+i+(visti.has(i)?' ✓':''));b.style.cssText='font-family:var(--sans);padding:.2rem .7rem;border-radius:999px;font-size:.92rem;border:1px solid '+(visti.has(i)?GRN:'#3a444b')+';color:'+(visti.has(i)?GRN:'#9aa5ab');bd.append(b)}svg.innerHTML=AL.disegna(T,P,{r:18,s:14.5,t:1,n:z=>z===s?{f:RBG,c:RED,w:3.2}:z===e||z===er?{f:GBG,c:GRN,w:3}:c===5&&z===e.right?{f:YBG,c:YEL,w:2.6}:null})+(q&&op>.02?nodo(g[0],g[1],q.key,{r:18*op+.1,s:14.5*op,f:RBG,c:RED,op}):'');d.disabled=!s;o.innerHTML=s?'<strong>Case '+c+'</strong> for '+s.key+': '+TX[c]+(c===5?' <br>Successor: '+kol(GRN,e.key)+(e.right?', whose place goes to '+kol(YEL,e.right.key)+'.':', whose place stays empty.'):''):msg||'Tap the node to delete.'}
    nuovo();
  })();
  /* case 5, order of the operations */
  (function(){
    const h=$('#c23five');let w=0,pl;const svg=tela(330,360,'The references during case 5','21rem'),C=['y = s.right\nself.transplant(y, s)\ns.left = l\ns.right = r\nr.parent = s\nl.parent = s\nself.transplant(s, node)','s.left = l\ns.right = r\nr.parent = s\nl.parent = s\nself.transplant(s.right, s)\nself.transplant(s, node)'],o=out(),bx=el('div');bx.style.width='100%';let cd=codice(bx,C[0]);
    const A={90:[262,34],50:[160,96],30:[62,168],80:[250,168],60:[190,244],65:[236,316],85:[304,244]},E0=[[90,50],[50,30],[50,80],[80,60],[80,85],[60,65]];
    const G=[{p:A,e:E0,l:[],f:'Node 50 has two children, l = 30 and r = 80. The successor is s = 60.'},{p:Object.assign({},A,{65:A[60],60:[160,196]}),e:[[90,50],[50,30],[50,80],[80,65],[80,85]],n:[80,65],l:[0,1],f:'65 takes the place of 60, which is now free and has no ties.'},{p:Object.assign({},A,{65:A[60],60:[160,196]}),e:[[90,50],[50,30],[50,80],[80,65],[80,85],[60,30],[60,80]],n:[60,30,80],l:[2,3,4,5],f:'60 takes both subtrees of 50. For a moment 30 and 80 are claimed by two nodes.'},{p:Object.assign({},A,{65:A[60],60:A[50],50:[44,40]}),e:[[90,60],[60,30],[60,80],[80,65],[80,85]],n:[60],l:[6],out:50,f:bene('Done')+'. 60 is in the place of 50, and all the keys are there.'}];
    const B=[G[0],{p:Object.assign({},A,{60:[160,196],65:[196,296]}),e:[[90,50],[50,30],[50,80],[80,60],[80,85],[60,30],[60,80]],n:[60,30,80],lost:65,l:[0,1],f:male('s.right was 65')+', and it has been overwritten with 80. Nobody points to 65 any more.'},{p:Object.assign({},A,{60:[160,196],65:[196,296]}),e:[[90,50],[50,30],[50,80],[80,60],[80,85],[60,30],[60,80]],n:[60,80],lost:65,cir:1,l:[2,3],f:male('And there is a circle')+': 60 has 80 on its right, and 80 still has 60 on its left. The next line makes it worse: 80 becomes its own left child.'}];
    h.append(scelta('Order',[[0,'free the successor first'],[1,'attach the subtrees first']],0,v=>{w=v;bx.innerHTML='';cd=codice(bx,C[v]);pl.reset(v?2:3);draw(0,1)}));affianca(h,[svg],[bx]).classList.add('largo2');let m=()=>{};
    const draw=(k,u)=>{const g=(w?B:G)[k];let s='';g.e.forEach(([a,b])=>{const cc=g.cir&&((a===60&&b===80)||(a===80&&b===60)),nw=k&&!(w?B:G)[k-1].e.some(q=>q[0]===a&&q[1]===b);s+=freccia(...g.p[a],...g.p[b],{c:cc?RED:nw?YEL:a===50&&k>1?'#4d5a61':'#8b979d',w:cc||nw?3.6:2.2,k:cc?.22:0,r1:19,r2:21})});Object.keys(g.p).forEach(q=>{const n=+q;s+=nodo(...g.p[q],n,{r:18,s:14.5,f:n===50?RBG:n===60?GBG:n===g.lost?RBG:'#10181c',c:n===50?RED:n===60?GRN:n===g.lost?RED:n===65?YEL:'#cfd8dc',w:n===50||n===60||n===65?2.8:2,op:g.out===n?.4:1})});s+=tx(g.p[60][0]-30,g.p[60][1]+5,'s',{s:15,f:GRN,w:600})+(k<3?tx(g.p[50][0]-32,g.p[50][1]+5,'node',{s:13,f:RED,a:'end'}):'')+(g.lost?tx(g.p[65][0],g.p[65][1]+36,'lost',{s:14,f:RED,w:600}):'');svg.innerHTML=s;cd.hl(g.l,g.lost?'r':k===3?'g':'');o.innerHTML=g.f;if(u)m(!!w&&k===2)};
    pl=passi(h,3,draw,{ms:1700});h.append(o);m=missione(h,'perso','Find the order that loses a key, and follow it to the end.');draw(0);
  })();
  /* the missing line */
  (function(){
    const h=$('#c23root');let fix=0,pl,girato=false;const P={60:[280,60],30:[140,160],70:[400,160],80:[480,262]},N=(f,k)=>f?[80,70,60,null][k]:k===0?80:k%2?70:60,svg=tela(560,320,'Climbing from the maximum in the two versions','36rem'),o=out();h.append(scelta('Version of transplant',[[0,'as in the lecture'],[1,'with the missing line']],0,v=>{fix=v;pl.reset(v?3:14);draw(0,1)}),svg);let m=()=>{};
    const draw=(k,u)=>{const n=N(fix,k),pr=fix&&n===60?null:n===null?null:n===80?70:n===70?60:70;let s='';[[60,30],[60,70],[70,80]].forEach(([a,b])=>{s+=line(...P[a],...P[b],'#66737a',2.2)});[[30,60],[80,70],[70,60]].forEach(([a,b])=>{s+=freccia(...P[a],...P[b],{c:PUR,w:2.6,k:.2,dash:'6 4',r1:22,r2:24})});if(!fix)s+=freccia(...P[60],...P[70],{c:RED,w:4,k:.34,dash:'7 4',r1:22,r2:24});Object.keys(P).forEach(q=>{s+=nodo(...P[q],q,{r:21,c:+q===n?YEL:'#cfd8dc',w:+q===n?4:2,f:+q===n?YBG:'#10181c'})});s+=tx(280,24,'root',{s:14,f:GRAY})+tx(20,306,'dashed: parent',{s:13.5,f:PUR,a:'start'});svg.innerHTML=s;const L=Array.from({length:k+1},(_,i)=>N(fix,i)===null?'None':N(fix,i));if(!fix&&k>=6)girato=true;
      o.innerHTML='Climb: '+L.join(' → ')+(!fix&&k===14?' → …':'')+'.<br>'+(n===null?bene('None')+': 80 is the maximum. Right answer.':k===0?'80 has no right subtree: climb.':!fix&&k>=3?male('In circles')+': the parent of the root is 70, one of its own children.':'It arrives from the right: keep climbing.');if(u)m(!!fix&&k===3&&girato)};
    pl=passi(h,14,draw,{ms:600});h.append(o);m=missione(h,'cerchio','Watch it go in circles for at least six steps, then add the missing line and get the right answer.');draw(0);
  })();
};
/* challenge: who inherits the place? */
LAB[23]=function(){
  const h=$('#lab23'),win=sfida(h,'erede','six heirs without a mistake');let Q,i,err,lk,sel;const hd=el('div','pick'),svg=tela(640,330,'A tree and a node to delete','40rem'),o=out(),nb=btn('Nobody',true),nx=pieno('Next tree'),z=btn('Start again');h.append(hd,svg,riga(nb,nx,z),o);
  const nuova=c=>{for(;;){const K=[];while(K.length<10){const v=1+Math.floor(98*Math.random());if(!K.includes(v))K.push(v)}const T=AL.fai(K);if(AL.prof(T.root)>5)continue;const L=AL.ord(T.root).filter(q=>AL.caso(q)===c);if(L.length)return {T,q:L[Math.floor(Math.random()*L.length)],c}}},er=q=>q.c===1?null:q.c<4?(q.q.left||q.q.right).key:AL.min(q.q.right).key;
  const zero=()=>{Q=mescola([1,2,3,4,5,5],Math.random).map(nuova);i=0;err=0;lk=false;sel=undefined;draw()};z.onclick=zero;nx.onclick=()=>{if(i<5){i++;lk=false;sel=undefined;draw()}};const dai=k=>{if(lk)return;sel=k;lk=true;if(k!==er(Q[i]))err++;else if(i===5&&!err)win();draw()};nb.onclick=()=>dai(null);toccabile(svg,t=>{if(+t!==Q[i].q.key)dai(+t)});
  const W=[0,'It has no children.','It has only a right child.','It has only a left child.','Its right child has nobody on its left, so it is the successor.','The successor is at the far left of the right subtree.'];
  function draw(){const g=Q[i],r=er(g),P=AL.posa(g.T,{x0:14,x1:626,y0:28,y1:300,dy:66});hd.innerHTML='Tree '+(i+1)+' of 6: delete <strong>'+g.q.key+'</strong>. Who takes its place?';svg.innerHTML=AL.disegna(g.T,P,{r:19,t:1,n:q=>q===g.q?{f:RBG,c:RED,w:3.2}:lk&&q.key===r?{f:GBG,c:GRN,w:3.2}:lk&&q.key===sel?{c:YEL,w:3}:null});nb.disabled=lk;nx.disabled=!lk||i===5;o.innerHTML=!lk?'Tap a node, or the button.':(sel===r?bene('Right')+'. ':male('No')+': '+(r===null?'nobody':r)+'. ')+W[g.c]+' Case '+g.c+'.'+(i===5?'<br>'+(err?'Mistakes: '+err+'. Start again for the star.':bene('Six out of six.')):'')}
  zero();
};
EX['23a']=()=>({q:'Insert 8, 3, 10, 1, 6, 14, 4, 7, 13 in an empty tree. What is the successor of 7? And the predecessor of 13?',f:[{l:'successor of 7',a:8,t:.01},{l:'predecessor of 13',a:10,t:.01}],
  h:'7 has no right subtree and 13 has no left subtree: both must climb.',s:'From 7 climb to 6 and to 3, arriving from the right, then to 8, arriving from the left: 8. From 13 climb to 14, arriving from the left, then to 10, arriving from the right: 10. You can check by writing the keys in order.'});
EX['23b']=()=>({q:'In the same tree, delete 3. Which key takes its place? And which key is its right child afterwards?',f:[{l:'in the place of 3',a:4,t:.01},{l:'its right child',a:6,t:.01}],
  h:'3 has two children, 1 and 6. Is 6 the successor?',s:'The successor of 3 is 4, the minimum of the subtree of 6. It is not the right child, so this is case 5: 4 leaves its place empty, takes 1 on the left and 6 on the right, and hangs from 8.'});
QZ['23a']=()=>[{q:'A node has no right child. It is the right child of its parent, which is the left child of the grandparent. Who is its successor?',o:['The parent','The grandparent','The minimum of the whole tree','It has none'],a:1,e:'Climbing, you reach the parent from the right, so it is smaller. You reach the grandparent from the left: it is the first larger one.',h:'From which side do you arrive at each ancestor?'}];
QZ['23b']=()=>[{q:'In case 5, why not simply put the right child in the place of the deleted node?',o:['Because the right child has a smaller key than the node, and the order would be lost','Because the right child would be left without a parent, and the climb would stop there','It would work just as well: the lecture chooses the successor only for symmetry','Because it already has a left subtree, and there would be no room for that of the deleted node'],a:3,e:'It would need three children. The successor, on the other hand, never has a left child: that place is free.',h:'After the move, where would the left subtree of the deleted node go?'}];
QZ['23c']=()=>[{q:'After some deletions, <code>successor</code> called on the maximum never ends. What do you check first?',o:['Whether <code>bst.root.parent</code> is <code>None</code>','Whether the keys are sorted','Whether <code>size</code> is correct','Whether the tree is balanced'],a:0,e:'The climb stops only when it meets a <code>None</code> parent. If the root has a parent, it goes past the top.',h:'What is the condition of the <code>while</code> loop?'}];
QZ['23']=()=>[
  {q:'You want to delete a node from a BST. Which is the best case, the one that needs the fewest operations?',o:['The node has two children: the successor takes its place at once','The node has no children: one reference of the parent becomes <code>None</code>','The node is the root: it has no parent whose references must be corrected','The node is the minimum: it is always at the bottom of the tree'],a:1,e:'A theory question of the exams. The minimum may still have a right child to move.',h:'In which case is there nobody to put in its place?'},
  {q:'You look for the minimum of the subtree of a node. In which situation is the work smallest?',o:['When the node is the root: there is nothing above it','When the subtree is balanced: its levels are few','When the node has no left child: it is itself the minimum','When the node has no right child: there is one way only'],a:2,e:'The loop stops before starting. It is another question from the exams.',h:'When is the condition of the loop false right away?'},
  {q:'Why is <code>parent.left = None</code> not enough, and what does <code>transplant</code> do in its place?',o:['It would leave the node in memory; <code>transplant</code> also deletes the object, so that the space is free again','It would be slow, because the tree must be rebuilt; <code>transplant</code> does the same thing with fewer comparisons','It would raise an exception if the node has children; <code>transplant</code> checks for that case first','It would lose the whole subtree of the node; <code>transplant</code> hangs another subtree there, correcting the references in both directions'],a:3,e:'The third of the exam questions on trees: explain how it works and why a naive approach is not enough.',h:'What hung from the deleted node?'},
  {q:'A node has two children. Can its successor have a left child?',o:['No: that child would be larger than the node and smaller than the successor, so it would be the successor itself','Yes, always: the successor is an ordinary node, and nothing is known about its children','Only if the tree is balanced, because then every node above the last level has two children','Only if the successor is the right child of the node, because then it keeps its own left subtree'],a:0,e:'This is why the successor can always be moved with a single transplant of its right child.',h:'Where would the key of that child be, in the sorted order?'},
  {q:'You have a tree of depth \\(d\\) with \\(n\\) keys. How much does it cost to print all the keys in order by calling <code>successor</code> \\(n - 1\\) times from the minimum, at worst?',o:['\\(O(1)\\)','\\(O(d)\\)','At most \\(O(n\\,d)\\), because each call costs at most \\(O(d)\\)','\\(O(2^n)\\)'],a:2,e:'It is a safe bound. In fact each link of the tree is travelled only once down and once up, so the total is even \\(O(n)\\).',h:'How much does one call cost at most?'}
];
})();

/* Lesson 24: exam review. Bet on the past exams, code with gaps, map, open questions, choice of the tool, question bank */
(function(){
STELLE[24]=['scommessa','buchi','carte','sfida|cp|attrezzo'];
/* the nine past exams: first exercise, technique, second exercise, theory questions (s = search trees, a = annealing or Markov chains, n = numpy, d = dynamic programming, o = optimization, p = Python) */
const EXS=[['14 Dec 2022','Word break','dp','Fit a trajectory','so','minimize against gradient descent; best case of a deletion from a BST'],['4 Jul 2023','Matrix products: where to put the brackets','dp','Align a vector','sd','transplant; top-down and bottom-up'],['28 Aug 2023','Bipartite matching','sa','Fit a polynomial','so','is a key in a BST; gradient at a minimum'],['13 Dec 2023','Subset sum','dp','Fit a function of 20 variables','sp','is a BST worth it; closures'],['24 Jan 2024','K-medoids clustering','sa','Clusters with continuous centres','nd','list and array; when dynamic programming applies'],['2 Jul 2024','Optimal tree, top-down','dp','A chain of variables','na','fixed data type; detailed balance'],['28 Aug 2024','Colouring a planar graph','sa','Minimum and derivatives in 1D','ns','views; property and insertion of a BST'],['27 Aug 2025','Counting the ways to give change','dp','Finite differences and minimize','sa','is a key in a BST, against a list; Boltzmann probability'],['16 Dec 2025','Energy jumps','dp','Matching two functions','as','the parameter β; trade-offs of a BST']];
INIT[24]=function(){
  codeHL($('#lezione-24'));
  /* bet, then reveal */
  (function(){
    const h=$('#c24bet'),Q=[['dynamic programming is the first exercise',EXS.filter(e=>e[2]==='dp').length],['simulated annealing is the first exercise',EXS.filter(e=>e[2]==='sa').length],['there is an exercise with scipy minimize',9],['at least one theory question is on search trees',EXS.filter(e=>e[4].includes('s')).length]],B=[4,4,4,4];let su=false,s=-1;const svg=tela(680,330,'The nine past exams','44rem'),o=out(),go=pieno('Turn over the cards'),C=Q.map((q,i)=>cur(q[0],0,9,1,B[i],v=>{B[i]=v},v=>v+' of 9'));h.append(el('p','pick','In how many of the nine exams…'),...C,riga(go),svg,o);C.forEach(c=>{const sp=c.querySelector&&c.querySelector('span');if(sp)sp.style.minWidth='min(20rem,42vw)'});go.onclick=()=>{su=true;go.disabled=true;C.forEach(c=>{const i=c.input||c.querySelector('input');i.disabled=true});draw(1)};toccabile(svg,t=>{if(su){s=+t;draw()}});const m=missione(h,'scommessa','Get within 2 of the right number on all four.');
    function draw(u){let q='';EXS.forEach((e,i)=>{const x=10+(i%3)*224,y=8+Math.floor(i/3)*108,c=e[2]==='dp'?BLUE:ORG;q+='<g class="tocca" data-t="'+i+'">'+rect(x,y,212,96,su?'#10181c':'#1a2329',su?(s===i?'#fff':c):'#3a464d',' rx="12" stroke-width="'+(s===i?3:1.8)+'"')+(su?tx(x+14,y+24,e[0],{s:14,f:GRAY,a:'start'})+tx(x+14,y+47,e[2]==='dp'?'dynamic programming':'simulated annealing',{s:14.5,f:c,a:'start',w:600})+tx(x+14,y+67,'minimize',{s:14.5,f:PUR,a:'start',w:600})+tx(x+14,y+86,e[4].includes('s')?'a question on trees':'no question on trees',{s:13.5,f:e[4].includes('s')?GRN:GRAY,a:'start'}):tx(x+106,y+58,'?',{s:30,f:'#4d5a61',w:700}))+'</g>'});svg.innerHTML=q;const ok=su&&Q.every((r,i)=>Math.abs(B[i]-r[1])<=2);
      o.innerHTML=!su?'Nobody is looking.':s>=0?'<strong>'+EXS[s][0]+'</strong>. '+EXS[s][1]+'. Then: '+EXS[s][3].toLowerCase().replace('1d','1D')+'.<br>Theory: '+EXS[s][5]+'.':'Dynamic programming '+num(Q[0][1])+', annealing '+num(Q[1][1])+', minimize '+num(Q[2][1])+', trees '+num(Q[3][1])+'. '+(ok?bene('Good eye.'):'')+'<br>Tap a card to see what was asked.';if(u)m(ok)}
    draw();
  })();
  /* code with gaps */
  (function(){
    const h=$('#c24gaps'),K=[['Greedy and annealing','for t in range(mcmc_steps):\n    move = probl.propose_move()\n    delta_c = ________________________\n    if accept(delta_c, beta):\n        probl.accept_move(move)\n        c += delta_c',2,['probl.compute_delta_cost(move)','probl.cost()','probl.accept_move(move)'],0,'Only the difference is needed, and it must be known before the move is made.'],['Metropolis rule','def accept(delta_c, beta):\n    if delta_c <= 0:\n        return True\n    return np.random.rand() < ________________',3,['np.exp(-beta * delta_c)','np.exp(beta * delta_c)','beta * delta_c'],0,'It must be 1 for a move that costs nothing and go down towards 0 as the move gets worse.'],['Keep the best','if c < best_c:\n    best_c = c\n    best_probl = ____________',2,['probl','probl.copy()','probl.accept_move(move)'],1,'Without a copy, <code>best_probl</code> would be another name of the object that keeps changing.'],['Bottom-up, rod cutting','for j in range(1, n+1):\n    for i in range(1, j+1):\n        val = v[i] + ________\n        if val > r[j]:\n            r[j] = val\n            whence[j] = i',2,['r[i]','r[j-i]','v[j-i]'],1,'After a first piece of length i, a rod of length j − i remains, whose best value is already in the table.'],['Rebuilding the solution','sol = []\nwhile n > 0:\n    sol.append(whence[n])\n    ______________',3,['n -= 1','n = whence[n]','n -= whence[n]'],2,'whence[n] is the length of the first piece: what remains is shorter by that amount.'],['Floyd-Warshall','for k in range(n):\n    for i in range(n):\n        for j in range(n):\n            r[i, j] = min(r[i, j],\n                          ________________)',4,['r[i, k] + r[k, j]','w[i, k] + w[k, j]','r[k, i] + r[j, k]'],0,'From i to k, then from k to j, with the best distances found so far.'],['Centred difference','def grad(f, x, delta=1e-6):\n    return (f(x + delta) - f(x - delta)) / __________',1,['delta','2 * delta','(2 * delta)'],2,'The two points are 2δ apart. Without brackets Python would divide by 2 and multiply by delta.'],['Fit with minimize','z0 = np.ones(3)\nr = minimize(____________________________, z0)\nz_best = r.x',1,['mse(z, x_data, y_data)','lambda z: mse(z, x_data, y_data)','lambda x_data, y_data: mse(z, x_data, y_data)'],1,'minimize wants a function of the unknowns alone, not a number.'],['Mean squared error, no loops','def mse(z, x, y):\n    y_pred = model(x, z)\n    return ________________________',2,['((y - y_pred)**2).mean()','(y - y_pred).mean()**2','(y - y_pred**2).mean()'],0,'First the differences, then the squares, then the average.'],['Search in a BST','node = self.root\nwhile node is not None:\n    if key < node.key:\n        ________________\n    elif key > node.key:\n        node = node.right\n    else:\n        return node\nreturn None',3,['node = node.parent','return node.left','node = node.left'],2,'Smaller keys are on the left. You go there and continue, you do not stop.']];let i=0,ok=0,sel=null;const hd=el('div','pick'),bx=el('div'),r=el('div','ctl'),nx=pieno('Next'),o=out();bx.style.cssText='width:100%;max-width:36rem';r.style.flexDirection='column';h.append(hd,bx,r,riga(nx),o);const m=missione(h,'buchi','Ten out of ten.');nx.onclick=()=>{if(i<K.length-1)i++;else{i=0;ok=0}sel=null;draw()};
    function draw(u){const [t,src,ln,op,a,why]=K[i];hd.innerHTML='<strong>'+t+'</strong>, '+(i+1)+' of '+K.length;bx.innerHTML='';const cd=codice(bx,sel===null?src:src.replace(/_{6,}/,()=>op[a]));cd.hl(ln,sel===null?'':sel===a?'g':'r');r.innerHTML='';op.forEach((x,k)=>{const b=btn('',true);b.innerHTML='<code style="font-size:.88rem">'+esc(x)+'</code>';b.disabled=sel!==null;press(b,sel===k);b.onclick=()=>{sel=k;if(k===a)ok++;draw(1)};r.append(b)});nx.disabled=sel===null;nx.textContent=i<K.length-1?'Next':'Again';o.innerHTML=sel===null?'What goes in the highlighted line?':(sel===a?bene('Right.'):male('No')+': <code>'+esc(op[a])+'</code>.')+' '+why+(i===K.length-1?'<br>'+ok+' out of '+K.length+'.':'');if(u)m(i===K.length-1&&ok===K.length)}
    draw();
  })();
  /* open questions */
  (function(){
    const h=$('#c24cards'),K=[[1,'Why is <code>minimize</code> quicker than our gradient descent?','By default it uses BFGS, a quasi-Newton method. From the gradients of the past steps it builds an estimate of the curvature, and so it chooses a better direction and a suitable step length. Convergence is superlinear, not linear: far fewer iterations.','20 and 21'],[2,'What is the best case when you delete a node from a BST?','A node with no children. It is enough to set to <code>None</code> the reference of its parent. With one child you need one transplant; with two you also have to look for the successor.','23'],[3,'Can all the loops of a dynamic programming algorithm be vectorized?','No. An operation can be vectorized if its elements are independent of each other. In dynamic programming some values depend on others just computed, and that loop must stay in order. The inner one can often go: in seam carving a whole row depends only on the previous one.','12 and 14'],[4,'<code>x[[1,3,5,7,9]]</code> and <code>x[1::2]</code>: what is the difference?','The values are the same. The first, with a list of indices, is a copy: new memory. The second, a slice, is a view: it looks at the same memory with a different stride, and changing it changes <code>x</code>.','2'],[5,'When is finding the minimum of a subtree cheapest?','When its root has no left child: it is already the minimum, and the loop does not even start. In general the cost is the length of the path that always goes left.','23'],[6,'How does <code>transplant</code> work, and why is a naive approach not enough?','It hangs one subtree in the place of another: it finds on which side of the parent the old node was, points that side to the new node, and updates the parent of the new one. Setting the parent\'s reference to <code>None</code> would lose the whole subtree of the deleted node.','23'],[7,'Top-down and bottom-up: what are the differences?','Top-down is recursive: it starts from the whole problem and needs a memo to avoid solving the same subproblems again. It solves only those it needs. Bottom-up fills a table from the smallest, with loops, and must know the right order. In the second the cost is more visible: you count the iterations of the loops.','11 and 14'],[8,'Is it automatic to know if a key is in a BST?','No, you have to search for it. From the root compare the keys: if smaller go to <code>left</code>, if larger to <code>right</code>, until you find it or arrive at <code>None</code>. You use <code>key</code>, <code>left</code> and <code>right</code>.','22'],[9,'What is true of the gradient at a local minimum, and how is it used?','It is zero: if it were not, moving a little in the opposite direction would lower the cost. First-order methods move along the negative gradient, and stop when its norm is below a threshold.','17 to 19'],[10,'Is it always worth storing the data in a BST?','No. Predecessor and successor cost as much as the depth: about log n if the tree is balanced, n if it is a chain. It pays when the data change often. If they are fixed, a sorted array is better: neighbours at once, less memory.','22'],[11,'What is a closure, and how do you create one on the fly?','A function that uses variables of the environment in which it was defined, and carries them with it. It is useful to reduce the number of arguments, for example to give <code>minimize</code> a function of the unknowns only. On the fly: <code>lambda z: f(z, data)</code>.','18'],[12,'Why is there no universal scale of temperatures?','What counts is the product β Δc, and the typical Δc depends on the problem and on its units. You look for a range by trying: at the start the acceptance rate should be high, at the end close to zero. Small β: almost all moves are accepted. Large β: only improvements.','9 and 10'],[13,'Why is a list more flexible than an array, and at what price?','A list contains references to objects scattered in memory, which can be of any type. An array contains the values themselves, one after the other, all of the same type and size. You lose flexibility and gain memory and speed.','1 and 2'],[14,'When can dynamic programming be used? Can two versions give different solutions?','When an optimal solution is made of optimal solutions of smaller problems, and the same subproblems come back many times. Two correct versions can return different solutions if there are ties, but with the same optimal cost. If one costs more, it is wrong.','11'],[15,'Why is it good to fix the data type of an array?','All the elements take the same number of bytes: the position of any of them is a multiplication, memory is contiguous, and the operations run in compiled code without checking each type.','1 and 2'],[16,'What is the idea of detailed balance?','At equilibrium, for each pair of states, the flow of probability from i to j equals the flow from j to i. It is a sufficient condition for the target distribution to be stationary, and it involves only ratios, so the normalization is not needed.','8'],[17,'What is a view, and how do you recognize it?','An array that has no data of its own but looks at those of another. It saves time and memory. <code>y.base is x</code>, or <code>np.shares_memory(x, y)</code>. If you change <code>y</code>, <code>x</code> changes too.','2'],[18,'What is the defining property of a BST, and how do you insert?','For each node, all the keys on its left are smaller and all those on its right larger. To insert go down from the root comparing, until you find <code>None</code>: the new node goes there, as a child of the last one visited.','22'],['Aug 2025','How much does it cost to check whether a key is in a BST, compared with an unsorted list?','In the tree each comparison discards a subtree: the cost is the depth, about log n if balanced. In an unsorted list you may have to look at all n elements. If the tree is a chain, the advantage disappears.','22'],['Aug 2025','Which function gives a probability to the configurations, and what does temperature do?','The Boltzmann distribution: the probability is proportional to exp(−c/T). At high T they are all almost equally likely; as T goes down it concentrates on the lowest costs.','9'],['Dec 2025','What does β represent, and why is there no universal schedule?','It is the inverse of the temperature. With β = 0 all the configurations are equally likely; with large β the probability concentrates on the minima. The right values depend on how large the differences of cost are, and so on the problem.','9 and 10'],['Dec 2025','Which operations become cheaper in a BST than in a list, and which more cumbersome?','Cheaper: search, minimum and maximum, insertion in the right place, next and previous key. More cumbersome: access by position, going through everything, and the management of references; it also takes more memory, and you have to keep the tree from becoming a chain.','22 and 23']],key=i=>'carte|cp|'+i,LG=i=>{try{return localStorage.getItem(key(i))}catch(e){return null}},SV=(i,v)=>{try{v===null?localStorage.removeItem(key(i)):localStorage.setItem(key(i),v)}catch(e){}};let i=0,su=false;const st=K.map((_,j)=>LG(j));const dots=tela(680,34,'Progress on the open questions','44rem'),card=el('div'),r=el('div','ctl'),o=out(),bv=pieno('Turn'),b1=btn('I knew it',true),b0=btn('Not yet',true),pv=btn('‹',true),nx=btn('›',true),rs=btn('Start over');pv.setAttribute('aria-label','Previous question');nx.setAttribute('aria-label','Next question');card.style.cssText='width:100%;max-width:38rem;box-sizing:border-box;min-height:15rem;border:1px solid #2b353b;border-radius:16px;background:#0c1216;padding:1.2rem 1.3rem;display:flex;flex-direction:column;gap:.7rem;text-align:left;font-family:var(--sans)';h.append(dots,card,riga(pv,bv,b0,b1,nx),riga(rs),o);const vai=k=>{i=(k+K.length)%K.length;su=false;draw()},prossima=()=>{for(let q=1;q<=K.length;q++){const j=(i+q)%K.length;if(st[j]!=='1')return vai(j)}vai(i+1)};bv.onclick=()=>{su=true;draw()};b1.onclick=()=>{st[i]='1';SV(i,'1');m(st.filter(v=>v==='1').length>=18);prossima()};b0.onclick=()=>{st[i]='0';SV(i,'0');prossima()};pv.onclick=()=>vai(i-1);nx.onclick=()=>vai(i+1);rs.onclick=()=>{st.forEach((_,j)=>{st[j]=null;SV(j,null)});vai(0)};toccabile(dots,t=>vai(+t));const m=missione(h,'carte','Know at least eighteen of the twenty-two.');
    function draw(){const [n,q,a,l]=K[i];card.innerHTML='<p style="margin:0;font:600 .8rem/1.3 var(--sans);letter-spacing:.05em;text-transform:uppercase;color:#8a969c">'+(typeof n==='number'?'Question '+n+' of the course file':'Exam of '+n.replace('Aug','August').replace('Dec','December'))+'</p><p style="margin:0;font-size:1.12rem;line-height:1.5;color:#fff">'+q+'</p>'+(su?'<p style="margin:0;line-height:1.6;color:#d7dee2;border-top:1px solid #2b353b;padding-top:.7rem">'+a+'</p><p style="margin:0;font:400 .9rem/1.3 var(--sans);color:'+TEAL+'">Lesson'+(/and|to/.test(l)?'s ':' ')+l+'</p>':'');dots.innerHTML=K.map((_,j)=>'<g class="tocca" data-t="'+j+'">'+rect(8+j*30.2,4,26,26,st[j]==='1'?'#2c4a24':st[j]==='0'?'#4d2622':'#141b20',j===i?'#fff':st[j]==='1'?GRN:st[j]==='0'?RED:'#46535a',' rx="7" stroke-width="'+(j===i?2.6:1.3)+'"')+tx(21+j*30.2,22,j+1,{s:12.5,f:'#fff'})+'</g>').join('');bv.disabled=su;b1.disabled=b0.disabled=!su;const k=st.filter(v=>v==='1').length;o.innerHTML='Known: '+num(k)+' of '+K.length+'. To review: '+num(st.filter(v=>v==='0').length)+'.'}
    draw();
  })();
  banca();
};
MAPPA['24']={c:'Computer Programming',r:[
  {t:'1-3 · Arrays',c:BLUE,v:['Contiguous memory, dtype, strides','Views and copies','Broadcasting, no loops']},
  {t:'4-6 · Greedy',c:YEL,v:['Configurations, cost, moves','TSP: change of cost in O(1)','A class for each problem']},
  {t:'7-10 · Annealing',c:ORG,v:['Markov chains, stationary distribution','Metropolis: detailed balance','β from small to large']},
  {t:'11-16 · Dynamic programming',c:TEAL,v:['Optimal substructure, memo','Bottom-up, whence, solution','Seams, rods, Floyd-Warshall']},
  {t:'17-21 · Gradient',c:PUR,v:['Derivatives, step, stopping','Newton, quasi-Newton, momentum','MSE and minimize']},
  {t:'22-23 · Search trees',c:GRN,v:['Smaller left, larger right','Successor, transplant, delete','The cost is the depth']}]};
/* challenge: which tool? */
LAB[24]=function(){
  const h=$('#lab24'),win=sfida(h,'attrezzo','at least thirteen out of fourteen'),o=el('div');o.style.width='100%';h.append(o);
  const T=['Dynamic programming','Simulated annealing','minimize','Floyd-Warshall','Search tree'],Q=[['Split a string without spaces into words of a dictionary, if possible.',0,'The first part must be splittable, and the rest is a word: a smaller problem of the same kind. Exam of December 2022.'],['Pair n red points with n blue points so that the total length of the segments is small.',1,'n! possible pairings, a cost for each, and a small move: exchange two partners. Exam of August 2023.'],['Find the coefficients of the polynomial closest to fifty noisy points.',2,'The unknowns are real numbers and the cost is smooth. Exam of August 2023.'],['The driving time between every pair of a hundred towns, given the times on each road.',3,'All pairs, on a graph with weights.'],['An index of tickets sorted by number, with new ones arriving and old ones closed all day.',4,'Order, with constant insertions and deletions.'],['Is there a subset of these integers whose sum is exactly s?',0,'With or without the last number: two smaller problems. Exam of December 2023.'],['Choose k representative points among 500, so that everyone is close to one of them.',1,'Too many choices, and a simple move: replace one representative with a neighbour. Exam of January 2024.'],['Colour a map with four colours so that as few neighbours as possible share the same one.',1,'4 to the power n colourings, move: change the colour of one node. Exam of August 2024.'],['The cheapest order in which to multiply ten matrices.',0,'The last product splits the chain into two shorter ones, each to be done at its best. Exam of July 2023.'],['The values of six parameters that make two given functions as similar as possible on the data.',2,'Mean squared error and a closure. Exam of December 2025.'],['The number of different ways to pay 5 euros with the coins you have.',0,'It is not an optimum but a count, and the structure is the same. Exam of August 2025.'],['Given a key, find the next one present, in a set that changes continuously.',4,'It is the successor: it costs as much as the depth.'],['Jumps along a row of platforms: landing gives energy, jumping costs some. Reach the last one with as much energy as possible.',0,'The best energy on arrival at each platform depends on those before. Exam of December 2025.'],['Is there a loop with negative total cost in this network of exchanges?',3,'A negative number on the diagonal of the table of distances reveals it.']];
  smista(o,Q,T,{pick:'How would you attack it?',hint:'Is the solution a sequence, a configuration, a set of real numbers?',on:(w,s)=>{if(s>=13)win()}});
};
EX['24a']=()=>({q:'An array of <code>float64</code> has shape (1000, 500). How many bytes do its data take? And how many times does the numerical gradient with centred differences call a function of 500 variables?',f:[{l:'bytes',a:4000000,t:.5},{l:'calls',a:1000,t:.5}],
  h:'Each <code>float64</code> takes 8 bytes. For the gradient, two calls for each variable.',s:'\\(1000 \\cdot 500 \\cdot 8 = 4{,}000{,}000\\) bytes, about 4 MB. Calls: \\(2 \\cdot 500 = 1{,}000\\).'});
EX['24b']=()=>({q:'With \\(\\bbt = 1.5\\), with what probability is a move accepted that increases the cost by 2? And how many levels does a balanced tree with 500 keys have, at least?',f:[{l:'probability',a:.0498,t:.001},{l:'levels',a:9,t:.01}],
  h:'\\(e^{-\\bbt\\, \\Dc}\\). For the tree, look for the smallest \\(L\\) with \\(2^L - 1 \\ge 500\\).',s:'\\(e^{-3} = 0.0498\\), one time in twenty. \\(2^8 - 1 = 255\\) is not enough, \\(2^9 - 1 = 511\\) is: 9 levels.'});
/* ---- question bank: [topic, question, [right, wrong, wrong, wrong], explanation]; the order shown is shuffled in a stable way ---- */
const T24={py:['Python and numpy','1, 2, 3'],gr:['Hard problems and greedy','4, 5, 6'],mc:['Monte Carlo and Markov chains','3, 7, 8'],sa:['Simulated annealing','9, 10'],dp:['Dynamic programming','11 to 14'],fw:['Shortest paths','15, 16'],gd:['Derivatives and gradient descent','17, 18, 19'],op:['Faster methods and fitting','20, 21'],bs:['Search trees','22, 23']};
const B24=[
['py','<code>x = np.arange(12, dtype=np.int64).reshape(3, 4)</code>. What is <code>x.strides</code>?',['(32, 8)','(8, 32)','(4, 1)','(3, 4)'],'To go to the next row you jump 4 elements of 8 bytes, 32; to go to the next column, 8.'],
['py','<code>x = np.arange(6)</code>, <code>y = x[::2]</code>, <code>y[0] = 99</code>. What is <code>x[0]</code> now?',['99','0','An error is raised','2'],'A slice is a view: it looks at the same memory.'],
['py','<code>a = np.array([1, 2, 3])</code>, then <code>a[0] = 2.7</code>. What does <code>a</code> contain?',['[2, 2, 3]','[2.7, 2, 3]','[3, 2, 3]','An error is raised'],'The array was created with integers: the value is truncated, without warning.'],
['py','Shapes (3, 1) and (4,). What is the shape of the sum?',['(3, 4)','(4, 3)','(3, 1)','An error is raised'],'(4,) becomes (1, 4), and the two dimensions equal to 1 are stretched.'],
['py','Shapes (3, 4) and (3,). What happens if you add them?',['An error: the last dimensions are 4 and 3','The shape is (3, 4): one number is added to each row','The shape is (3,)','The shape is (3, 3)'],'The shapes are compared starting from the last dimension. You need <code>b.reshape(3, 1)</code>, or <code>b[:, None]</code>.'],
['py','<code>x</code> has shape (3, 4). What is the shape of <code>x.sum(axis=0)</code>?',['(4,)','(3,)','(3, 4)','()'],'Axis 0 is the one that disappears: you add up the three rows and one number per column remains.'],
['py','<code>def f(x, L=[]): L.append(x); return L</code>. What does the second call return, after <code>f(1)</code> and then <code>f(2)</code>?',['[1, 2]','[2]','[1]','An error is raised'],'The default value is created only once, when the function is defined, and all the calls share it. This is why the lectures use <code>None</code>.'],
['py','<code>route = self.route</code>, then <code>route[0] = 5</code>. Does <code>self.route</code> change?',['Yes: they are two names of the same array','No: the first line makes a copy','Only if <code>route</code> is a list and not an array','Only after <code>self.route = route</code>'],'The assignment does not copy anything. Writing inside the array is seen through both names.'],
['gr','How many different closed tours are there with 10 cities, ignoring the starting point and the direction?',['181,440','3,628,800','362,880','1,024'],'\\((10-1)!/2 = 362{,}880/2\\).'],
['gr','Greedy search stops improving. What do you know about the configuration it has reached?',['None of the moves tried improves it: probably a local minimum','It is the best of all: otherwise it would have moved','Its cost is zero, or as close to zero as possible','All the possible moves have been used up, one time each'],'It only sees the neighbours. A better configuration may exist further away.'],
['gr','Why is <code>compute_delta_cost</code> written, when it is enough to compute the cost before and after?',['Because in the TSP a move changes four distances, whatever n is: O(1) against O(n)','Because the cost of a configuration cannot be computed twice in the same step','Because it is more precise: the sum of n distances piles up the rounding errors','Because a move that has been carried out could not be undone'],'For millions of moves the difference decides whether the program is usable.'],
['gr','What makes the function <code>greedy</code> usable with any problem?',['It only calls methods with an agreed name, and the object knows how to carry them out','It contains the code of all the problems, and it chooses with a series of <code>if</code>','It uses recursion, so every problem is split into smaller ones','It converts each problem into a TSP before starting'],'The interface is the contract: <code>init_config</code>, <code>cost</code>, <code>propose_move</code> and the others.'],
['gr','What does <code>assert abs(c + delta_c - probl_copy.cost()) &lt; 1e-10</code> check?',['That the fast difference agrees with the cost computed from scratch','That the cost has gone down, so the move can be accepted','That the configuration is optimal, up to a rounding error','That the move is allowed, and the route visits each city once'],'A safety net while you write the method. The tolerance is there because of rounding.'],
['gr','With the same number of moves in all, why is it better to repeat greedy from several random starts?',['Each start may end in a different local minimum, and you keep the lowest','Each start continues from the best configuration of the previous one','It makes the single moves faster, because the array is already in memory','With enough moves for each start, it guarantees the global minimum'],'It increases the probability of ending in a good valley, without any guarantee.'],
['gr','A move of the TSP removes two links and reconnects the route. What happens to the array of the route?',['The part between the two links is reversed','The two cities next to the links are exchanged','The city between the two links is removed','The route is sorted again from the first city'],'The two links are replaced by two others, and the piece in the middle is travelled backwards.'],
['gr','What does it mean, for a problem, to have a combinatorial number of configurations?',['It grows so fast with the size that trying them all is impossible in practice','There are two for each element, so they double when the size doubles','They can be sorted by cost, and the best one is the first of the list','The best one can be found in a time proportional to n'],'With 20 cities there are already more than \\(10^{16}\\) tours.'],
['mc','The estimate of π with random points has an error of 0.01. About how many times as many points do you need to get to 0.001?',['100','10','1,000','2'],'The error decreases as \\(1/\\sqrt n\\).'],
['mc','In the transition matrix of the course, \\(\\Qm_{ji}\\) is the probability of going from i to j. What adds up to 1?',['Each column','Each row','The diagonal','The whole matrix'],'The column i contains all the possible destinations from i.'],
['mc','What is a stationary distribution?',['One that does not change when you apply the matrix: \\(\\Qm\\,\\prho = \\prho\\)','One in which the walker no longer moves from its state','The uniform one, with the same probability everywhere','The distribution of the walker at the first step'],'The walkers keep moving. It is their distribution that stays the same.'],
['mc','What does detailed balance require?',['\\(\\Qm_{ij}\\,\\prho_j = \\Qm_{ji}\\,\\prho_i\\) for each pair','That \\(\\Qm\\) is the identity','That all states have the same probability','That each move is accepted'],'Equal flows in both directions, pair by pair. It is sufficient for stationarity.'],
['mc','In Metropolis-Hastings the proposals are symmetric. The target is 0.3 in the current state and 0.1 in the proposed one. With what probability do you accept?',['1/3','1','3','0.1'],'\\(\\min(1,\\ 0.1/0.3)\\).'],
['mc','A proposed move is rejected. What do you do?',['Stay where you are, and count that state once more','Propose until one is accepted, without counting','Go back to the start','Accept the next one in any case'],'Rejections are part of the time spent in a state. Without counting them the distribution would be wrong.'],
['mc','Why is it enough to know the target distribution up to a constant?',['Only the ratio of two probabilities appears in the acceptance rule','The constant is always 1, because probabilities add up to 1','The constant is estimated at the end, from the visits','Because the proposals are symmetric'],'It is the great advantage of the method: the sum over all the states would be impossible to calculate.'],
['mc','A chain has two groups of states with no arrows between them. What happens?',['The long-run distribution depends on where you start','It converges to the uniform distribution','It has no stationary distribution at all','It stops at the first state with no arrows'],'From one group you never see the other: the chain is not irreducible.'],
['sa','What happens with \\(\\bbt = 0\\)?',['All moves are accepted: a random walk','Only improvements are accepted','No move is accepted','Half the moves are accepted'],'\\(e^{0} = 1\\).'],
['sa','A move increases the cost by 4. With \\(\\bbt = 0.5\\), with what probability is it accepted?',['About 0.14','About 0.61','About 0.86','About 0.02'],'\\(e^{-2} = 0.135\\).'],
['sa','All the costs of a problem are multiplied by 1,000. How should the values of \\(\\bbt\\) change to have the same behaviour?',['Divided by 1,000','Multiplied by 1,000','They stay the same','Halved'],'What counts is the product \\(\\bbt\\,\\Dc\\).'],
['sa','At the first temperature the acceptance rate is 3%. What does it suggest?',['The initial \\(\\bbt\\) is too large: it is almost a greedy search','The initial \\(\\bbt\\) is too small: it is almost a random walk','The problem is solved: there is nothing left to improve','There are too few moves for each temperature'],'At the beginning you want to explore: the slides suggest between 30% and 80%.'],
['sa','Why does <code>simann</code> keep a copy of the best configuration?',['Because it also accepts worse ones, and the last may not be the best seen','To restart from there every time the cost increases','To save memory: the others can be thrown away','To compute the acceptance rate at the end of each step'],'The copy must be a real one: a second name would follow all the changes.'],
['sa','The temperature is lowered too quickly. What is the risk?',['Getting stuck in a poor local minimum, as with greedy','Accepting too many moves, as in a random walk','Never stopping, because the cost goes up and down','Reaching a negative cost, which has no meaning'],'The system freezes before it has explored.'],
['sa','To solve a new problem with annealing, what do you have to write?',['A class with the configuration, the cost, the moves and their effect','A new version of <code>simann</code>, with the loops of that problem','A recurrence and a base case, to fill the table','The gradient of the cost with respect to each variable'],'The optimizer does not change.'],
['sa','In the bipartite matching, <code>neighb[i]</code> is the partner of i, and a move exchanges the partners of j1 and j2. How many distances are needed for the change of cost?',['Four: two removed and two added','Two: the new ones of j1 and j2','All n, since the total changes','n squared, one for each pair'],'The other pairs do not change.'],
['dp','Which two properties make dynamic programming possible and useful?',['Optimal solutions made of optimal solutions of subproblems, and subproblems that come back many times','Real variables without constraints, and a smooth cost whose gradient can be computed at every point','A single local minimum, and a function that always lies above its tangent lines','Independent subproblems, all different from each other, that can be solved in any order'],'The first makes it correct, the second makes it worthwhile.'],
['dp','A recursive function without memo calls itself twice on problems smaller by 1 and 2. How does the number of calls grow with n?',['Exponentially','Linearly','As \\(n^2\\)','As \\(\\log n\\)'],'It is the case of Fibonacci. With a memo it becomes linear.'],
['dp','What is stored in <code>whence</code>?',['The choice that gave the best value of each subproblem','The best values found so far, one for each subproblem','The number of times each subproblem was called','The original data, before the table is filled'],'The values say how much, whence says how. Following it backwards you rebuild the solution.'],
['dp','Prices 1, 5, 8, 9 for lengths 1 to 4. What is the best value of a rod of length 4?',['10','9','8','13'],'Two pieces of length 2: 5 + 5.'],
['dp','In seam carving, what is the cost of the best path that ends at pixel (i, j)?',['The gradient of the pixel plus the smallest of the costs of the three above it','The gradient of the pixel plus the sum of the costs of the three above it','The smallest gradient of the row, plus the cost of the row above','The gradient of the pixel times the number of its row'],'At the edges there are only two above.'],
['dp','Which loop of the bottom-up version of seam carving can be replaced by array operations?',['The one over the columns: a row depends only on the previous one','The one over the rows: each row is computed at the same time','Both: the whole table can be filled with a single expression','Neither: each pixel needs the one before it in its row'],'The rows must be done in order, from top to bottom.'],
['dp','In the subset sum, <code>r[i, s]</code> says whether the sum s can be made with the first i numbers. What is the recurrence?',['<code>r[i-1, s] or r[i-1, s - v[i-1]]</code>','<code>r[i-1, s] and r[i-1, s - v[i-1]]</code>','<code>r[i, s-1] + r[i-1, s - v[i-1]]</code>','<code>min(r[i-1, s], v[i-1])</code>'],'Either you leave out the last number, or you take it and a smaller sum remains.'],
['dp','Your top-down and your colleague\'s bottom-up return two different ways of cutting the rod. Can both be right?',['Yes, if the total value is the same: there is a tie','No: the optimal solution of a problem is unique','Yes, even with different values: the order matters','Only if the rod is shorter than the longest price'],'The optimal value is unique, the solution may not be.'],
['fw','What is the meaning of \\(r_{ij}\\) after step k of Floyd-Warshall?',['The shortest distance from i to j passing only through nodes from 0 to k','The shortest distance from i to j with at most k arrows','The weight of the arrow from i to j, if it is the k-th','The shortest distance from i to k, for each j'],'At each step one more node is allowed as an intermediate stop.'],
['fw','Which loop must be the outermost?',['The one over the intermediate node k','The one over the starting node i','The one over the arrival node j','Any: the three can be exchanged'],'The distances through the previous nodes must all be ready before a new one is allowed.'],
['fw','With 100 nodes it takes a second. With 300, about how long?',['27 seconds','3 seconds','9 seconds','300 seconds'],'The cost is \\(n^3\\), and \\(3^3 = 27\\).'],
['fw','At the end \\(r_{22} = -4\\). What does it mean?',['There is a loop through node 2 with negative total cost: the shortest distances do not exist','The graph has no arrows that leave from node 2, so its distance is not defined','The shortest distance from node 2 to itself is 4, with the sign changed','There is a mistake in the code: the diagonal must stay at zero'],'Going around again and again the cost decreases without end.'],
['fw','What do you put in the initial table for two nodes without an arrow between them?',['An infinite distance','0','−1','The average of the weights'],'So any real route is better. On the diagonal, 0.'],
['fw','When \\(r_{ik} + r_{kj}\\) is better than \\(r_{ij}\\), how is the table of predecessors updated?',['\\(p_{ij} = p_{kj}\\)','\\(p_{ij} = k\\)','\\(p_{ij} = p_{ik}\\)','\\(p_{ij} = i\\)'],'The last stop before j on the new route is the last stop on the route from k to j.'],
['fw','Which numpy expression gives all the sums \\(r_{ik} + r_{kj}\\) for a fixed k?',['<code>r[:, [k]] + r[[k], :]</code>','<code>r[k, k] + r</code>','<code>r[:, k] + r[k, :]</code>','<code>r[k, :] @ r[:, k]</code>'],'A column (n, 1) and a row (1, n) give an n by n table. <code>r[:, k] + r[k, :]</code> would give only n numbers.'],
['fw','You have \\(p_{ij}\\), the node before j on the best route from i. How do you rebuild the route?',['Start from j and go backwards until you reach i','Start from i and go forwards until you reach j','Read the whole row i from left to right','Sort the row i from the smallest node'],'Then reverse the list.'],
['gd','You are at x = 2, the derivative is −3 and \\(\\al = 0.1\\). Where do you go?',['2.3','1.7','−1','2.03'],'\\(2 - 0.1 \\cdot (-3)\\): the slope goes down towards the right.'],
['gd','The cost grows at every iteration and x jumps from side to side, further and further. What do you do?',['Reduce the step size','Increase the step size','Increase the number of iterations','Change the sign of the gradient'],'The step is so long that it passes the minimum and lands higher up.'],
['gd','In the centred difference you go from \\(\\dl = 10^{-2}\\) to \\(10^{-3}\\). By how much does the error shrink?',['About 100 times','About 10 times','About 1,000 times','It grows'],'The error is proportional to \\(\\dl^2\\), as long as rounding does not matter.'],
['gd','Why is \\(\\dl = 10^{-15}\\) a bad choice?',['The two values of the function differ only in the last digits, and the rounding error is magnified','The computer rounds it to zero, and then the division by zero raises an exception','The derivative does not exist for such a small increment','It takes too long: the smaller the increment, the more the iterations'],'The best value for the centred difference is around \\(10^{-6}\\).'],
['gd','<code>a = 1</code>, <code>f = lambda x: x + a</code>, <code>a = 5</code>. What is <code>f(1)</code>?',['6','2','An error is raised','1'],'The closure remembers the variable, not its value at the time of the definition.'],
['gd','The gradient at a point is (0, 3). In which direction is the contour line?',['Along the first axis','Along the second axis','At 45 degrees','It cannot be known'],'The gradient is perpendicular to the contour.'],
['gd','At a point the gradient is zero. Is it certainly a minimum?',['No: it may be a maximum or a saddle','Yes, always','Only if the function is a polynomial','Only if the norm is also zero'],'It is a necessary condition, not a sufficient one.'],
['gd','<code>grad</code> modifies <code>x[i]</code>, and then puts back the original value. What happens if the last line is forgotten?',['The next partial derivatives are taken at a shifted point, and the caller\'s array stays changed','Nothing: the function works on its own copy of the array, so the caller never notices','An error is raised at the next call, because the array has been modified inside a loop','The gradient is zero, because the two values of the function become equal'],'The array is the same as the caller\'s: the function works in place.'],
['op','On a quadratic function with positive definite Hessian, how many steps does Newton\'s method need?',['One, from any point','It depends on \\(\\al\\)','As many as the variables','It never arrives exactly'],'The parabola that approximates the function is the function itself.'],
['op','Why is Newton\'s method rarely used with millions of parameters?',['The Hessian has n squared elements, to be computed and inverted at each step','It converges too slowly: the number of iterations grows like n squared','It needs too many random numbers, at least one for each parameter','It only works in one dimension, where the second derivative is a number'],'Quasi-Newton methods and momentum give up part of that information.'],
['op','What does a quasi-Newton method use to estimate the curvature?',['The differences between successive gradients','The value of the function only','Random directions','The second derivatives computed by hand'],'\\(B\\,s = y\\): the estimate must explain how the gradient changed during the last move.'],
['op','What does the term \\(\\bbt v\\) do in momentum?',['It keeps part of the previous velocity','It reduces the step at each iteration','It estimates the Hessian','It adds noise'],'In flat areas the ball keeps moving; across a narrow valley the pushes cancel each other out.'],
['op','A valley is 100 times more curved across than along. What limits the step of gradient descent?',['The direction of greatest curvature','The direction of least curvature','The average of the two','The starting point'],'Beyond 2 divided by the largest curvature, it explodes. The other direction is then very slow.'],
['op','What does <code>minimize(f, x0)</code> return?',['An object with attributes such as <code>x</code>, <code>fun</code>, <code>nit</code> and <code>success</code>','The minimum value of f, as a single number','The array of the best variables, ready to be used','A tuple with two elements, <code>x</code> and <code>f(x)</code>'],'The variables are in <code>r.x</code>, the value in <code>r.fun</code>.'],
['op','You start <code>minimize</code> from a point where the gradient is exactly zero. What happens?',['It stops at once and returns the starting point','It raises an exception, because the slope is zero','It moves at random until the gradient is not zero','It always finds the global minimum'],'It is what happens in the exam of July 2024 with the vector of zeros: a trivial stationary point. It is enough to change the start.'],
['op','A model with as many parameters as there are data points has zero error on them. What do you expect on new data?',['A large error: it has learned the noise','Zero error','The same error as a simpler model','It cannot have zero error'],'Overfitting.'],
['bs','You insert 5, 2, 8, 6, 9, 1 in an empty BST. Which node is the parent of 6?',['8','5','9','2'],'6 is larger than 5, go right to 8; smaller than 8, go left: free place.'],
['bs','How much does it cost to insert n keys that arrive already sorted?',['\\(O(n^2)\\)','\\(O(n)\\)','\\(O(n \\log n)\\)','\\(O(\\log n)\\)'],'Each key goes down the whole chain.'],
['bs','A node has a right subtree. Where is its successor?',['It is the minimum of the right subtree','It is the right child, always','It is the parent','It is the maximum of the left subtree'],'The maximum of the left subtree is the predecessor.'],
['bs','A node has no right subtree. Where is its successor?',['It is the first ancestor reached arriving from a left child','It is its parent, in all the cases','It does not exist: the node is the maximum of the tree','It is the root of the whole tree, or its right child'],'As long as you arrive from the right, the ancestors are smaller.'],
['bs','You delete a node with two children. Which key takes its place, in the code of the lecture?',['That of its successor','That of its left child','That of its parent','The root'],'It is larger than everything on the left and smaller than everything that remains on the right.'],
['bs','What does an in-order visit print?',['The keys in increasing order','The keys level by level','First the root, then the leaves','The keys in the order in which they arrived'],'Left, node, right, recursively.'],
['bs','What does <code>insert</code> do with a key that is already there?',['It raises an exception','It replaces the node','It ignores it silently','It adds a second copy on the right'],'In the code of the lecture: "Cannot add the same key twice".'],
['bs','A BST has 100 nodes. Between which values can the number of levels be?',['7 and 100','1 and 100','10 and 50','6 and 99'],'\\(2^6 - 1 = 63\\) is not enough, \\(2^7 - 1 = 127\\) is. The chain has 100.']
];
function banca(){
  const root=document.getElementById('banca24');if(!root||root.dataset.ok)return;root.dataset.ok='1';
  const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},SS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},RS=k=>{try{localStorage.removeItem(k)}catch(e){}};
  const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h},L='ABCD',plain=s=>{const d=document.createElement('div');d.innerHTML=s;return d.textContent.replace(/\s+/g,' ').trim()};
  const QS=B24.map(([t,q,o,e],i)=>{const h=hash(q+'|'+o.join('|')),rnd=seme(h||1),ord=mescola(o.map((_,j)=>j),rnd);return {i,t,q,o,e,ord,key:'banca|cp|'+h.toString(36)}});
  const st=q=>{let v=null;try{v=JSON.parse(LS(q.key))}catch(e){}return Object.assign({s:null,w:0,f:false},v||{})},put=(q,v)=>{if(v.s===null&&!v.w&&!v.f)RS(q.key);else SS(q.key,JSON.stringify(v))},stato=q=>{const v=st(q);return v.s===null?'todo':(v.s===0?'ok':'ko')};
  const head=el('div','b21head'),cnt=el('div','b21cnt'),rowF=el('div','b21row'),rowT=el('div','b21row'),rowA=el('div','b21row');rowF.append(el('span','b21lab','Show'));rowT.append(el('span','b21lab','Topic'));rowA.append(el('span','b21lab','Actions'));let filt='all',topic='all';
  const fb=[['all','All'],['todo','To do'],['ko','Wrong'],['flag','To review']].map(([k,n])=>{const b=btn(n);b.classList.add('b21chip');b.onclick=()=>{filt=k;draw()};rowF.append(b);return [k,b]}),tb=[['all','All']].concat(Object.keys(T24).map(k=>[k,T24[k][0]])).map(([k,n])=>{const b=btn(n);b.classList.add('b21chip');b.onclick=()=>{topic=k;draw()};rowT.append(b);return [k,b]});
  const bExp=btn('Export for Claude'),bRetry=btn('Retry the wrong ones'),bReset=btn('Reset everything');bExp.classList.add('solid','b21act');bRetry.classList.add('b21act');bReset.classList.add('b21act');rowA.append(bExp,bRetry,bReset);head.append(cnt,rowF,rowT,rowA);
  const exp=el('div','b21exp');exp.hidden=true;const optPast=el('label','b21opt','<input type="checkbox" checked> also include the questions answered wrong in the past and then corrected'),ta=el('textarea','b21ta');ta.readOnly=true;ta.rows=12;ta.setAttribute('aria-label','Text to export');const eRow=el('div','b21row'),bCopy=btn('Copy the text'),bDl=btn('Download .md'),eMsg=el('span','b21msg');bCopy.classList.add('solid','b21act');bDl.classList.add('b21act');eRow.append(bCopy,bDl,eMsg);
  exp.append(el('p','b21note','Paste this text in a chat with Claude: it contains the questions you got wrong and those marked to review, with your answer, the right one and the explanation.'),optPast,ta,eRow);const list=el('div','b21list'),empty=el('p','b21empty','No questions in this view.');root.append(head,exp,list,empty);
  const cards=QS.map((q,n)=>{const box=el('div','q b21q');box.dataset.t=q.t;const top=el('div','b21top','<span class="b21tag">'+T24[q.t][0]+' · lessons '+T24[q.t][1]+'</span>'),fl=btn('☆ To review');fl.classList.add('b21flag');top.append(fl);box.append(top,el('p','','<b class="qn">Question '+(n+1)+'.</b> '+q.q));
    const opts=el('div','opts'),fbk=el('div','fb'),chk=btn('Check'),again=btn('Try again'),bar=el('div','b21bar');chk.classList.add('solid','chk');fbk.setAttribute('aria-live','polite');again.classList.add('b21again');bar.append(chk,again);let sel=null;
    const bs=q.ord.map(j=>{const b=btn('',true);b.innerHTML=q.o[j];b.dataset.j=j;b.onclick=()=>{if(box.classList.contains('done'))return;sel=j;bs.forEach(x=>press(x,+x.dataset.j===j));fbk.innerHTML=''};opts.append(b);return b});
    const show=v=>{box.classList.toggle('done',v.s!==null);box.classList.toggle('ok',v.s===0);box.classList.toggle('ko',v.s!==null&&v.s!==0);bs.forEach(x=>{press(x,false);x.classList.remove('right','wrong');x.disabled=v.s!==null});fl.setAttribute('aria-pressed',v.f?'true':'false');fl.textContent=(v.f?'★':'☆')+' To review';chk.hidden=v.s!==null;again.hidden=v.s===null;if(v.s===null){fbk.innerHTML=v.w?'<span class="b21past">Wrong '+v.w+(v.w>1?' times':' time')+' in the past.</span>':'';return}bs.find(x=>+x.dataset.j===0).classList.add('right');if(v.s!==0)bs.find(x=>+x.dataset.j===v.s).classList.add('wrong');fbk.innerHTML=(v.s===0?'<b>Right.</b>':'<b>Wrong.</b> The right answer is in green.')+'<div class="expl"><b>Why.</b> '+q.e+'</div>';renderMath(fbk)};
    chk.onclick=()=>{if(sel===null){fbk.innerHTML='Choose an answer first.';return}const v=st(q);v.s=sel;if(sel!==0)v.w++;put(q,v);show(v);if(sel===0)coriandoli(box);else{box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake')}sel=null;counts()};again.onclick=()=>{const v=st(q);v.s=null;put(q,v);sel=null;show(v);counts()};fl.onclick=()=>{const v=st(q);v.f=!v.f;put(q,v);show(v);counts();if(filt==='flag'&&!v.f)draw()};
    box.append(opts,bar,fbk);list.append(box);show(st(q));return {q,box,re:()=>{sel=null;show(st(q))}}});
  codeHL(list);renderMath(list);
  function counts(){let ok=0,ko=0,f=0;QS.forEach(q=>{const v=st(q);if(v.s===0)ok++;else if(v.s!==null)ko++;if(v.f)f++});const done=ok+ko,pc=done?Math.round(ok/done*100):0;cnt.innerHTML='<span class="lpbar"><i style="width:'+Math.round(done/QS.length*100)+'%"></i></span><span><b>'+done+'</b> / '+QS.length+' answered · <b class="g">'+ok+'</b> right · <b class="r">'+ko+'</b> wrong'+(done?' ('+pc+'% right)':'')+' · <b>'+f+'</b> to review</span>';bRetry.disabled=!ko;if(!exp.hidden)fill()}
  function draw(){fb.forEach(([k,b])=>press(b,k===filt));tb.forEach(([k,b])=>press(b,k===topic));let vis=0;cards.forEach(({q,box})=>{const v=st(q),s=stato(q);box.hidden=!((filt==='all'||(filt==='flag'?v.f:s===filt))&&(topic==='all'||q.t===topic));if(!box.hidden)vis++});empty.hidden=vis>0}
  function fill(){const past=optPast.querySelector('input').checked,sel=QS.filter(q=>{const v=st(q);return (v.s!==null&&v.s!==0)||v.f||(past&&v.w>0)});let txt='# To review · 30509 Computer Programming\n\nHi Claude, I am preparing the exam of Computer Programming (Bocconi, 30509). Below are the multiple-choice questions I got wrong or marked to review. For each topic: explain the idea behind it starting from my mistake, with a small numerical example or a few lines of Python; then ask me 2 or 3 new questions on the same topic, one at a time, and correct me.\n\n'+sel.length+' questions out of '+QS.length+'.\n';const by={};sel.forEach(q=>{(by[q.t]=by[q.t]||[]).push(q)});Object.keys(T24).forEach(t=>{if(!by[t])return;txt+='\n## '+T24[t][0]+' (lessons '+T24[t][1]+')\n';by[t].forEach(q=>{const v=st(q),lab=j=>L[q.ord.indexOf(j)]+') '+plain(q.o[j]);txt+='\n### Question '+(q.i+1)+'\n'+plain(q.q)+'\n'+q.ord.map(j=>'- '+lab(j)).join('\n')+'\n'+(v.s!==null?'My answer: '+lab(v.s)+'\n':'')+'Right answer: '+lab(0)+'\nExplanation: '+plain(q.e)+'\n'})});if(!sel.length)txt='No wrong questions or questions to review for now.';ta.value=txt}
  bExp.onclick=()=>{exp.hidden=!exp.hidden;press(bExp,!exp.hidden);if(!exp.hidden){fill();exp.scrollIntoView({block:'nearest'})}};optPast.querySelector('input').onchange=fill;
  bCopy.onclick=()=>{fill();const done=()=>{eMsg.textContent='Copied.';setTimeout(()=>{eMsg.textContent=''},2500)},alt=()=>{ta.select();document.execCommand('copy');done()};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(ta.value).then(done,alt);else alt()};
  bDl.onclick=()=>{fill();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ta.value],{type:'text/markdown'}));a.download='cp-to-review.md';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  bRetry.onclick=()=>{QS.forEach(q=>{const v=st(q);if(v.s!==null&&v.s!==0){v.s=null;put(q,v)}});cards.forEach(c=>c.re());counts();filt='todo';draw();list.scrollIntoView({block:'start'})};
  let arm=false;bReset.onclick=()=>{if(!arm){arm=true;bReset.textContent='Press again to reset';setTimeout(()=>{arm=false;bReset.textContent='Reset everything'},4000);return}arm=false;bReset.textContent='Reset everything';QS.forEach(q=>RS(q.key));cards.forEach(c=>c.re());counts();filt='all';draw()};
  counts();draw();
}
})();

/* Past exams, solved: the page has only videos (shared/video.js mounts them) */
INIT[124]=function(){};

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
