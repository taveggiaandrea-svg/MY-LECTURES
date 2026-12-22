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
  root.querySelectorAll('.katex').forEach(k=>{
    if(k.closest('.katex-display'))return;const n=k.nextSibling;
    if(n&&n.nodeType===3){const m=n.nodeValue.match(/^[.,;:!?»)]+/);
      if(m){const w=document.createElement('span');w.style.whiteSpace='nowrap';k.parentNode.insertBefore(w,k);w.append(k,m[0]);n.nodeValue=n.nodeValue.slice(m[0].length)}}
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
    let s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" fill="#0d0d0d" stroke="'+b.c+'" stroke-width="1.6"/>'+tx(x+14,y+25,b.t,{s:14.5,a:'start',f:b.c,w:600});
    let yy=y+48;ls.forEach(l=>{s+='<circle cx="'+(x+17)+'" cy="'+(yy-4.5)+'" r="2.6" fill="'+b.c+'"/>';l.forEach((t,j)=>s+=tx(x+28,yy+j*18,t,{s:13,a:'start',f:'#e6e6e6'}));yy+=l.length*18+6});
    return {s,h}};
  const hdr=(cx,cy,w,cw)=>{const h=26+cw.length*19;let s='<rect x="'+(cx-w/2)+'" y="'+(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="12" fill="#1c1c1c" stroke="#fff" stroke-width="1.8"/>';
    cw.forEach((t,j)=>s+=tx(cx,cy-h/2+30+j*19,t,{s:15,f:'#fff',w:600}));return {s,h}};
  /* largo: rami divisi fra destra e sinistra in modo da pareggiare le altezze, in senso orario */
  const W=720,cwid=236,g=14,hs=m.r.map(b=>card(0,0,cwid,b,28).h);let k=Math.ceil(m.r.length/2),best=1e9;
  for(let i=1;i<m.r.length;i++){const a=hs.slice(0,i).reduce((p,q)=>p+q+g,0),b=hs.slice(i).reduce((p,q)=>p+q+g,0);if(Math.abs(a-b)<best){best=Math.abs(a-b);k=i}}
  const R=m.r.slice(0,k),Lf=m.r.slice(k).reverse(),col=bs=>bs.reduce((p,b)=>p+card(0,0,cwid,b,28).h+g,-g);
  const H=Math.max(col(R),col(Lf),120)+20,cy=H/2,ce=hdr(W/2,cy,176,wrap(m.c,17)),sp=(i,n)=>n>1?(i/(n-1)-.5)*Math.min(ce.h-20,n*12):0;let s='',lines='';
  [[R,W-cwid-8,W/2+88,1],[Lf,8,W/2-88,-1]].forEach(([bs,x,ex,d])=>{let y=(H-col(bs))/2;bs.forEach((b,i)=>{const c=card(x,y,cwid,b,28),my=y+c.h/2,tx_=d>0?x:x+cwid,sy=cy+sp(d>0?i:bs.length-1-i,bs.length)*(d>0?1:-1);
    lines+='<path d="M'+ex+' '+sy+' C'+(ex+d*30)+' '+sy+','+(tx_-d*30)+' '+my+','+tx_+' '+my+'" fill="none" stroke="'+b.c+'" stroke-width="2" stroke-opacity=".8"/>';s+=c.s;y+=c.h+g})});
  const a=el('div','mm-w');a.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Mappa mentale: '+m.c+'">'+lines+ce.s+s+'</svg>';
  /* stretto: centro in alto, un tronco a sinistra, rami in colonna */
  const N=360,ch=hdr(N/2,0,N-24,wrap(m.c,34));let y=ch.h+22,sn='',ln='',lastY=0;
  m.r.forEach(b=>{const c=card(40,y,N-50,b,38);ln+='<path d="M22 '+(y+21)+' H40" stroke="'+b.c+'" stroke-width="2"/>';sn+=c.s;lastY=y;y+=c.h+12});
  ln='<path d="M22 '+(ch.h+4)+' V'+(lastY+21)+'" stroke="#777" stroke-width="2"/>'+ln;
  const b2=el('div','mm-n');b2.innerHTML='<svg viewBox="0 0 '+N+' '+(y-6)+'" role="img" aria-label="Mappa mentale: '+m.c+'">'+ln+'<g transform="translate(0,'+(ch.h/2+4)+')">'+ch.s+'</g>'+sn+'</svg>';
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
Object.assign(UI,{exTag:'Calcola tu',exCheck:'Verifica',exEmpty:'Scrivi un numero in ogni casella.',exRight:'Giusto!',exWrong:'Non ancora.',exSol:'Soluzione',
  sqlRun:'Esegui',sqlTask:'Compito',sqlSol:'Mostra la soluzione',sqlLoad:'Carico SQLite nel browser…',sqlFail:'Non riesco a caricare SQLite in questa pagina.',
  sqlOk:'Risultato corretto!',sqlNo:'Il risultato non coincide con quello atteso',sqlRows:'righe',sqlTables:'Tabelle (tocca per vederne il contenuto)',
  sqlEmpty:'La query non restituisce righe.',sqlDone:'La query è stata eseguita.',sqlHint:'Ctrl+Invio per eseguire',sqlReset:'Ricomincia',
  stelle:'stelle',stella:'Stella presa!',misTag:'Missione',progQuiz:'quiz risolti',progEx:'esercizi',progAll:'Lezione completata!'});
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
    const st=stelleDi(+art.dataset.n);
    if(st.tot){let q=hero.querySelector('.lstar');if(!q){q=el('div','lstar');hero.append(q)}
      q.innerHTML='<span aria-hidden="true">'+'<i class="on">★</i>'.repeat(st.ok)+'<i>★</i>'.repeat(st.tot-st.ok)+'</span><span>'+st.ok+' / '+st.tot+' '+UI.stelle+'</span>';q.classList.toggle('full',st.ok===st.tot)}
    const a=document.querySelector('.top nav a[data-go="'+art.dataset.n+'"]');if(a)a.classList.toggle('star',ok===tot);
  });
}
/* etichetta «Prova tu» sopra una figura interattiva */
const provaTu=(host,t)=>{const d=el('div','labtag','Prova tu'+(t?' · '+t:''));host.append(d);return d};

/* --- stelle: le missioni dentro le figure ---
   const m=missione(host,'id','testo della missione'); poi m(condizione) a ogni cambiamento: alla prima volta vera la stella si accende e resta salvata nel browser. */
const materiaQui=()=>location.pathname.split('/').filter(Boolean)[0]||'';
const stKey=id=>id.includes('|')?id:'mis|'+materiaQui()+'|'+id;
const haStella=id=>{try{return localStorage.getItem(stKey(id))==='1'}catch(e){return false}};
const stelleDi=n=>{const l=STELLE[n]||[];return {ok:l.filter(haStella).length,tot:l.length}};
function avviso(t){const d=el('div','avviso',t);d.setAttribute('role','status');document.body.append(d);requestAnimationFrame(()=>d.classList.add('su'));setTimeout(()=>d.classList.remove('su'),2400);setTimeout(()=>d.remove(),2900)}
/* dopo una stella: conta quelle della lezione aperta e lo dice in un avviso */
function festaStella(host){const a=host.closest('article.lesson'),s=a?stelleDi(+a.dataset.n):{ok:0,tot:0};coriandoli(host);avviso('<b>★ '+UI.stella+'</b>'+(s.tot?' '+s.ok+' / '+s.tot:''));progresso()}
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
  qnum:'Question',dl:'Download the lessons (Markdown, for NotebookLM)',dlFig:'Figure',dlMap:'Mind map',dlQuiz:'Quiz',dlAns:'Correct answer',dlExp:'Explanation',dlHint:'Hint',dlLesson:'Lesson',dlInq:'In-text quiz',reveal:'Show the solution',stelle:'stars',stella:'Star earned!',misTag:'Mission',tuQui:'you',progQuiz:'quizzes solved',progEx:'exercises',progAll:'Lesson completed!',expl:'Why',askSys:'You are a tutor. Answer in English, briefly and clearly, based on the lessons provided: first the open lesson, then the course map and the excerpts from other lessons. When you use another lesson, say which one. If the question goes beyond the course, say so.',
  askSlow:'no reply in time, trying the next model.',
  askFmt:'Write formulas in LaTeX between \\( \\) or \\[ \\], never with dollar signs.'});
/* colour roles of this subject: ndarray and its data BLUE, Python list PUR, header and metadata ORG, pointers and results PINK,
   bits set to 1 and the estimate of pi YEL, views TEAL, correct GRN, overflow and errors RED, virtual copies dashed grey */
const ARR=BLUE,LST=PUR,HDR=ORG,PTR=PINK,ONE=YEL,VW=TEAL;
Object.assign(MAC,{'\\bits':col(ORG,'b'),'\\Npts':col(ORG,'n'),'\\Nin':col(PINK,R`n_{\text{in}}`),'\\piest':col(YEL,R`\hat\pi`),'\\dimd':col(ORG,'d')});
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
STELLE[1]=['limite','retta','ruota','somma8','testo','forma'];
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
STELLE[2]=['byte','lettura','sposta','ordine','asse','arco'];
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
STELLE[3]=['pigreco','maschera','booleani','copie','regole','fetta','vista'];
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
STELLE[4]=['nove','anno','cubo','riparti','delta','strada'];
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
STELLE[5]=['giro','vicino','ritorno','incroci','distanza','dieci'];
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
STELLE[6]=['interfaccia','alias','copia','anello','storto','latino'];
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
function show(n,scroll){
  lessons.forEach(l=>{l.hidden=+l.dataset.n!==n});
  /* lingua senza questa lezione (per esempio Big Data 10-16 solo in italiano): link spento */
  document.querySelectorAll('.lang a[data-nums]').forEach(a=>{if(a.hasAttribute('aria-current')||!a.dataset.nums)return;const off=!a.dataset.nums.split(',').includes(String(n));
    a.classList.toggle('off',off);if(off){a.title=UI.noLang;a.setAttribute('aria-disabled','true')}else{a.removeAttribute('title');a.removeAttribute('aria-disabled')}});
  links.forEach(a=>{if(+a.dataset.go===n){a.setAttribute('aria-current','page');try{a.scrollIntoView({block:'nearest',inline:'nearest'})}catch(_){}}else a.removeAttribute('aria-current')});
  if(!done[n]){done[n]=true;const art=byN(n);
    renderMath(art);
    try{if(INIT[n])INIT[n]()}catch(e){console.error(e)}
    try{if(LAB[n])LAB[n]()}catch(e){console.error(e)}
    try{if(VIVO[n])VIVO[n]()}catch(e){console.error(e)}
    art.querySelectorAll('[data-quiz]').forEach(q=>{const f=QZ[q.dataset.quiz];if(f)quiz(q,f())});
    art.querySelectorAll('[data-mappa]').forEach(q=>{const m=MAPPA[q.dataset.mappa];if(m)try{mappa(q,m)}catch(e){console.error(e)}});
    art.querySelectorAll('[data-ex]').forEach(q=>{const f=EX[q.dataset.ex];if(f)try{esercizio(q,f())}catch(e){console.error(e)}});
    art.querySelectorAll('[data-sql]').forEach(q=>{const f=SQLX[q.dataset.sql];if(f)try{sqlbox(q,f())}catch(e){console.error(e)}});
    art.querySelectorAll('.quiz,.exbox').forEach(q=>renderMath(q));
  }
  if(scroll)window.scrollTo(0,0);
  if(typeof paintBar==='function')paintBar();
  if(typeof paintThumb==='function')paintThumb();
  if(typeof paintProgress==='function')paintProgress();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-go]');if(!a)return;
  e.preventDefault();const n=+a.dataset.go;
  try{history.replaceState(null,'','#lezione-'+n)}catch(_){}
  show(n,true);
});
/* ---------- Indice iniziale di ogni lezione: i titoli delle sezioni (h2), cliccabili, sotto il titolo della lezione ---------- */
lessons.forEach(l=>{
  const hs=[...l.querySelectorAll('h2')].filter(h=>!h.closest('.hero')),col=l.querySelector('section.hero .col');if(hs.length<2||!col)return;
  const t=el('nav','toc');t.setAttribute('aria-label',UI.toc);
  t.innerHTML='<div class="toch">'+UI.toc+'</div><div class="tocl">'+hs.map((h,k)=>'<a href="#" data-sec="'+k+'"><b>'+(k+1)+'</b><span>'+h.innerHTML+'</span></a>').join('')+'</div>';
  col.append(t);
  t.addEventListener('click',e=>{const a=e.target.closest('[data-sec]');if(!a)return;e.preventDefault();hs[+a.dataset.sec].scrollIntoView({behavior:'smooth',block:'start'})});
});
(function(){const m=location.hash.match(/lezione-(\d+)/);show(m&&NUMS.includes(+m[1])?+m[1]:NUMS[0],false)})();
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
  go();requestAnimationFrame(go);setTimeout(go,120)}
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
   Su schermi larghi l'etichetta segue il cursore della barra di scorrimento; su telefono sta in basso a sinistra.
   La percentuale conta solo il testo da studiare: della lezione aperta si tolgono i quiz, la sezione del quiz finale
   e i riquadri «lezione precedente / successiva», poi si misura quanta parte del resto è passata sopra il bordo inferiore dello schermo. */
var paintProgress=(function(){
  const tag=el('div','prog');tag.setAttribute('aria-hidden','true');document.body.append(tag);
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
    tag.textContent=Math.floor(p*10+1e-9)*10+'%';
    if(window.innerWidth>=900){
      /* centro del cursore: (scroll + metà schermo) / altezza pagina, riportato all'altezza dello schermo */
      const c=(sy+vh/2)/H*vh,hd=(document.querySelector('.top')||{offsetHeight:0}).offsetHeight;
      tag.style.top=Math.round(Math.min(vh-72,Math.max(hd+8,c-14)))+'px';tag.classList.remove('low')}
    else{tag.style.top='';tag.classList.add('low')}}
  const go=()=>{if(!raf)raf=requestAnimationFrame(paint)};
  window.addEventListener('scroll',go,{passive:true});window.addEventListener('resize',go);
  try{new ResizeObserver(go).observe(document.body)}catch(e){}
  return go})();

/* ---------- Ask AI: domande a Gemini sulle lezioni della materia; la chiave resta solo in questo browser ----------
   Veloce: risposta in streaming (il testo compare mentre arriva), ragionamento al livello «low»,
   modelli non disponibili ricordati e saltati. Contesto: la lezione aperta per intero, la mappa del corso
   e i passaggi delle altre lezioni più vicini alla domanda (o le lezioni citate per numero), così la richiesta resta piccola. */
(function(){
  const b=el('button','askbtn',UI.ask),p=el('div','askp');b.type='button';p.hidden=true;
  p.innerHTML='<div class="askh"><b>'+UI.ask+'</b><button type="button" class="askx" aria-label="×">×</button></div><div class="asko" aria-live="polite"></div>'+
    '<textarea rows="3" aria-label="'+UI.ask+'"></textarea><div class="ctl"><button type="button" class="btn solid">'+UI.askSend+'</button><button type="button" class="btn askk">'+UI.askKey+'</button></div>';
  document.body.append(b,p);
  const o=p.querySelector('.asko'),ta=p.querySelector('textarea'),go=p.querySelector('.solid');
  const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
  const key=ask=>{let k=ls('gemini-key');if(!k||ask){k=(prompt(UI.askPrompt)||'').trim();if(k)ls('gemini-key',k)}return k};
  b.onclick=()=>{p.hidden=!p.hidden;if(!p.hidden)ta.focus()};
  p.querySelector('.askx').onclick=()=>{p.hidden=true};
  p.querySelector('.askk').onclick=()=>{ls('gemini-skip','');key(true)};

  /* testo pulito di un nodo: niente figure, pulsanti o quiz; le formule già disegnate tornano in TeX */
  const BLK='p,h1,h2,h3,h4,li,div,figcaption,summary,tr,td,th,br,section,details';
  function clean(node){const c=node.cloneNode(true);
    c.querySelectorAll('.stage,svg,canvas,script,style,button,input,select,.navend,.toc,.parttag,.partend,.partstart,.q,.ctl').forEach(x=>x.remove());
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
  /* archivio: ogni domanda, con la lezione da cui nasce e la risposta, va a /api/domande sul server del sito
     (dietro la stessa password); serve a capire che domande sorgono e a migliorare le lezioni future */
  function save(q,n,ans,model,err){try{const l=byN(n);
    fetch('/api/domande',{method:'POST',keepalive:ans.length<60000,headers:{'Content-Type':'application/json'},
      body:JSON.stringify({materia:location.pathname.split('/').filter(Boolean)[0]||'',corso:document.title,lezione:n,titolo:l?l.dataset.title:'',domanda:q,risposta:ans,modello:model,errore:err})}).catch(()=>{})}catch(e){}}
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
   Testo, tabelle, codice, formule in LaTeX, didascalie delle figure, mappe mentali e quiz con risposta e spiegazione. */
(function(){
  const tog=document.getElementById('tog');if(!tog||!lessons.length)return;
  const b=document.createElement('button');b.type='button';b.className='tog dlbtn';b.title=UI.dl;b.setAttribute('aria-label',UI.dl);
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14"/></svg>';
  tog.parentNode.insertBefore(b,tog);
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
    if(cl.contains('toc')||cl.contains('parttag')||cl.contains('navend')||cl.contains('partstart')||cl.contains('partend')||cl.contains('lvid')||t==='SCRIPT')return;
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
  b.addEventListener('click',()=>{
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
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)});
})();
try{progresso()}catch(e){console.error(e)}

/* griglia animata nella barra: una griglia che subisce lentamente trasformazioni lineari */
(function(){const top=document.querySelector('.top');if(!top)return;const cv=document.createElement('canvas');if(!cv.getContext)return;cv.className='tg';cv.setAttribute('aria-hidden','true');top.insertBefore(cv,top.firstChild);const c=cv.getContext('2d');
  const MS=[[1,0,0,1],[1,.9,0,1],[.82,.5,-.5,.82],[1.25,.25,.35,.8],[.7,-.45,.6,1.05],[1,0,0,1]],SEG=7,HOLD=1.6,TOT=(MS.length-1)*(SEG+HOLD);
  const ez=t=>t*t*t*(t*(6*t-15)+10);let W=0,Hh=0,raf=null,t0=null;
  function size(){const d=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;Hh=cv.clientHeight;cv.width=W*d;cv.height=Hh*d;c.setTransform(d,0,0,d,0,0)}
  function draw(sec){const u=sec%TOT,k=Math.floor(u/(SEG+HOLD)),f=ez(Math.min(1,(u-k*(SEG+HOLD))/SEG)),A=MS[k],B=MS[k+1],m=A.map((v,i)=>v+(B[i]-v)*f);
    c.clearRect(0,0,W,Hh);const s=34,ox=W*.2,oy=Hh/2+6,sk=-.32,P=(x,y)=>{const X=m[0]*x+m[1]*y,Y=m[2]*x+m[3]*y;return [ox+s*(X+sk*Y),oy-s*Y*.62]};
    for(let pass=0;pass<2;pass++)for(let i=-64;i<=64;i++){const main=i%4===0;if((pass===1)!==main)continue;c.strokeStyle=main?'rgba(88,160,230,.42)':'rgba(255,255,255,.13)';c.lineWidth=main?1.2:1;
      let a=P(i,-90),b=P(i,90);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();a=P(-90,i);b=P(90,i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}
  function tick(ts){if(t0==null)t0=ts;draw((ts-t0)/1000);raf=requestAnimationFrame(tick)}
  const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function start(){if(!raf&&!still&&!document.hidden)raf=requestAnimationFrame(tick)}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=null}}
  size();draw(0);start();window.addEventListener('resize',()=>{size();draw(0)});document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
})();

})();
