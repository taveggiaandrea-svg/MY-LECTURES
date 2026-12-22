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

/* miniature delle lezioni: richiamano la figura principale di ciascuna */
(function(){
  const sv=s=>'<svg viewBox="0 0 108 72" aria-hidden="true">'+s+'</svg>';
  const ar='<defs><marker id="tha" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+BLUE+'"/></marker></defs>';
  THUMB[1]=sv(ar+'<g stroke="'+BLUE+'" stroke-width="2.5" marker-end="url(#tha)"><line x1="48" y1="20" x2="33" y2="46"/><line x1="36" y1="54" x2="68" y2="54"/><line x1="75" y1="46" x2="60" y2="20"/></g>'+
    '<g fill="#fff"><circle cx="54" cy="14" r="5"/><circle cx="28" cy="54" r="5"/><circle cx="80" cy="54" r="5"/></g>');
  THUMB[2]=sv('<line x1="12" y1="36" x2="96" y2="36" stroke="'+GRAY+'" stroke-width="2"/><g fill="'+GRN+'"><circle cx="20" cy="36" r="5"/><circle cx="37" cy="36" r="5"/><circle cx="54" cy="36" r="5"/><circle cx="71" cy="36" r="5"/><circle cx="88" cy="36" r="5"/></g>'+
    '<circle cx="54" cy="36" r="11" fill="none" stroke="'+PINK+'" stroke-width="2.5"/>');
  THUMB[3]=sv('<polygon points="54,8 14,64 94,64" fill="none" stroke="#fff" stroke-width="2"/><g stroke="'+YEL+'" stroke-width="1.2" opacity=".7"><line x1="30" y1="64" x2="46" y2="19"/><line x1="52" y1="64" x2="65" y2="24"/><line x1="74" y1="64" x2="80" y2="44"/></g>'+
    '<circle cx="46" cy="44" r="6" fill="'+TEAL+'"/><circle cx="68" cy="52" r="6" fill="'+PUR+'"/>');
  THUMB[4]=sv('<path d="M14 8V62H98" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M16 60Q30 18 94 12" fill="none" stroke="'+YEL+'" stroke-width="2.5"/><line x1="24" y1="43" x2="84" y2="13.5" stroke="'+TEAL+'" stroke-width="2"/>'+
    '<circle cx="54" cy="28" r="5" fill="'+TEAL+'"/><circle cx="54" cy="19" r="5" fill="'+YEL+'"/>');
  THUMB[5]=sv('<path d="M14 64L54 8L64 64Z" fill="'+PINK+'" fill-opacity=".4"/><path d="M54 8L94 64L64 64Z" fill="'+PUR+'" fill-opacity=".4"/><polygon points="54,8 14,64 94,64" fill="none" stroke="#fff" stroke-width="2"/><line x1="54" y1="8" x2="64" y2="64" stroke="#fff" stroke-width="2"/>'+
    '<circle cx="46" cy="46" r="5" fill="#fff"/><circle cx="72" cy="50" r="5" fill="#fff"/>');
  THUMB[6]=sv('<path d="M14 8V62H98" fill="none" stroke="#fff" stroke-width="1.5"/><g fill="none" stroke="'+GRAY+'" stroke-width="1.3"><path d="M20 30Q26 54 60 58"/><path d="M48 10Q58 40 96 46"/></g>'+
    '<path d="M32 12Q40 46 90 52" fill="none" stroke="'+BLUE+'" stroke-width="2.5"/><circle cx="46" cy="38" r="5" fill="#fff"/>');
  THUMB[7]=sv('<path d="M14 62L14 20L56 62Z" fill="'+GRN+'" fill-opacity=".3"/><path d="M14 62L14 41L98 62Z" fill="'+PUR+'" fill-opacity=".3"/><path d="M14 8V62H98" fill="none" stroke="#fff" stroke-width="1.5"/>'+
    '<line x1="14" y1="20" x2="56" y2="62" stroke="'+GRN+'" stroke-width="2.5"/><line x1="14" y1="41" x2="98" y2="62" stroke="'+PUR+'" stroke-width="2.5"/><circle cx="24" cy="30" r="5" fill="#fff"/><circle cx="74" cy="56" r="5" fill="#fff"/>');
  THUMB[8]=sv('<path d="M14 62L14 14L86 62Z" fill="'+GRN+'" fill-opacity=".28"/><path d="M14 8V62H98" fill="none" stroke="#fff" stroke-width="1.5"/><line x1="14" y1="14" x2="86" y2="62" stroke="'+GRN+'" stroke-width="2.5"/>'+
    '<path d="M30 8Q38 44 98 52" fill="none" stroke="'+BLUE+'" stroke-width="2.5"/><circle cx="48" cy="37" r="5" fill="'+PINK+'"/>');
  THUMB[10]=sv('<rect x="24" y="8" width="60" height="56" fill="none" stroke="#fff" stroke-width="1.5"/><line x1="36" y1="8" x2="84" y2="64" stroke="'+GRN+'" stroke-width="2.5"/>'+
    '<path d="M42 10Q52 46 84 52" fill="none" stroke="'+YEL+'" stroke-width="2"/><path d="M24 22Q58 26 70 62" fill="none" stroke="'+PUR+'" stroke-width="2"/><circle cx="64" cy="41" r="5" fill="'+PINK+'"/>');
  THUMB[11]=sv('<g stroke="#bdbdbd" stroke-width="1.6"><line x1="54" y1="10" x2="30" y2="36"/><line x1="54" y1="10" x2="78" y2="36"/><line x1="30" y1="36" x2="18" y2="62"/><line x1="30" y1="36" x2="42" y2="62"/><line x1="78" y1="36" x2="66" y2="62"/><line x1="78" y1="36" x2="90" y2="62"/></g>'+
    '<line x1="30" y1="36" x2="78" y2="36" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="54" cy="10" r="5" fill="'+PINK+'"/><circle cx="30" cy="36" r="5" fill="'+BLUE+'"/><circle cx="78" cy="36" r="5" fill="'+BLUE+'"/>');
  THUMB[12]=sv('<rect x="30" y="10" width="24" height="24" fill="'+PINK+'" fill-opacity=".8"/><rect x="54" y="10" width="24" height="24" fill="'+PINK+'" fill-opacity=".25"/><rect x="30" y="34" width="24" height="24" fill="'+PINK+'" fill-opacity=".25"/><rect x="54" y="34" width="24" height="24" fill="'+PINK+'" fill-opacity=".55"/>'+
    '<g fill="none" stroke="#555"><rect x="30" y="10" width="48" height="48"/><line x1="54" y1="10" x2="54" y2="58"/><line x1="30" y1="34" x2="78" y2="34"/></g>');
  THUMB[9]=sv([0,1,2,3].map(c=>[0,1,2,3].map(r=>{const on=[0,1,0,2][c]===r;return '<rect x="'+(17+c*20)+'" y="'+(6+r*15.5)+'" width="14" height="11" rx="2" fill="'+(on?PINK:'none')+'" stroke="'+(on?PINK:'#777')+'" stroke-width="1.3"/>'}).join('')).join(''));
})();


/* Microeconomia: sfide «Ora tocca a te» ed esercizi «Calcola tu» delle lezioni 1-12 (dicembre 2026).
   LAB[N] parte dopo INIT[N], quando la lezione N si apre la prima volta; ogni sfida si monta in <div class="w" id="labN">.
   Persone, clienti e numeri delle sfide sono inventati o estratti a caso, e ogni didascalia lo dice.
   Tutto sta dentro una funzione: i nomi di questo file non si scontrano con quelli delle lezioni. */
(function(){
/* riga della sfida: obiettivo e stella quando è superata (resta salvata nel browser), coriandoli */
function sfida(host,id,goal){
  const tag=el('div','labtag','Sfida · '+goal),star=el('b','sfok');tag.append(star);host.append(tag);
  const key='sfida|micro|'+id;try{if(localStorage.getItem(key)==='1')star.textContent='★'}catch(e){}
  return ()=>{star.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}coriandoli(host)};
}
/* generatore pseudo-casuale con seme: a ogni visita le stesse partite, nello stesso ordine */
const rnd=seed=>{let s=seed>>>0||1;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const shuffle=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SVGNS='http://www.w3.org/2000/svg';
const svgEl=(w,h,cls,label)=>{const s=document.createElementNS(SVGNS,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('class',cls);s.setAttribute('role','img');s.setAttribute('aria-label',label);return s};
const t3=v=>v.toFixed(3).replace('.','{,}');/* tre decimali, per le formule */
const eur=v=>(v<-.004?'−':'')+Math.abs(v).toFixed(2).replace('.',',');/* euro con due decimali */
const ok=t=>'<span class="ok">'+t+'</span>',ko=t=>'<span class="bad">'+t+'</span>';

/* ===== Lezione 1: dai un'utilità a tre persone di cui conosci pochi confronti ===== */
LAB[1]=function(){
  const h=$('#lab1');if(!h)return;
  const win=sfida(h,'utilita','dai un\'utilità che rappresenti le preferenze di tre persone');
  const head=el('div','pick'),stm=el('div','labst'),o=out(),row=el('div','ctl');
  const chk=btn('Controlla');chk.classList.add('solid');const nx=btn('Prossima persona');row.append(chk,nx);
  const W=440,H=262,X0=104,DX=70,Y0=214,DY=40;
  const svg=svgEl(W,H,'labgrid','Scala dei valori di u: tocca una casella per dare a un\'alternativa quel valore');
  h.append(head,stm,svg,row,o);
  const SIZES=[[1,1,1,1],[1,2,1,1],[2,1,2]];let round=0,P,u,done=false;
  function make(){
    const r=rnd(101+round*7919),sizes=SIZES[round%3],n=sizes.reduce((a,b)=>a+b,0),items='abcde'.slice(0,n).split('');
    const al=shuffle(items,r);let k=0;const lev=sizes.map(s=>al.slice(k,k+=s));/* lev[0] è il gruppo migliore */
    const st=[];
    lev.forEach(g=>{for(let i=1;i<g.length;i++)st.push(r()<.5?[g[i-1],'\\ind',g[i]]:[g[i],'\\ind',g[i-1]])});
    for(let i=0;i+1<lev.length;i++)st.push([lev[i][Math.floor(r()*lev[i].length)],'\\spf',lev[i+1][Math.floor(r()*lev[i+1].length)]]);
    P={n,lev,items,st:shuffle(st,r)};u={};items.forEach(x=>u[x]=3);done=false;
    head.innerHTML='Persona '+(round%3+1)+' di 3. Le sole risposte che conosci:';
    stm.innerHTML=P.st.map(s=>'<span>'+K(s.join(' '))+'</span>').join('');
    o.innerHTML='Per transitività bastano a ordinare tutte le alternative. Tocca la scala per dare a ciascuna un valore di '+K('\\uu')+', poi premi «Controlla».';
    chk.disabled=false;nx.hidden=true;draw();
  }
  const rank=x=>P.lev.findIndex(g=>g.includes(x));/* 0 = gruppo migliore */
  const X=i=>X0+DX*i+(5-P.n)*DX/2,Y=k=>Y0-(k-1)*DY;
  function draw(){
    let s='';
    for(let k=1;k<=5;k++)s+='<line x1="'+(X(0)-30)+'" x2="'+(X(P.n-1)+30)+'" y1="'+Y(k)+'" y2="'+Y(k)+'" stroke="#2b2b2b"/>'+tx(X(0)-50,Y(k)+5,String(k),{s:14,f:'#8c8c8c'});
    s+=tx(X(0)-50,Y(5)-26,'u',{s:19,i:true,f:YEL});
    P.items.forEach((x,i)=>{s+='<line x1="'+X(i)+'" x2="'+X(i)+'" y1="'+(Y(5)-14)+'" y2="'+(Y(1)+14)+'" stroke="#1f1f1f" stroke-width="22" stroke-linecap="round"/>';
      s+=tx(X(i),H-8,x,{s:16,i:true,f:'#8c8c8c'})+'<circle cx="'+X(i)+'" cy="'+Y(u[x])+'" r="15" fill="'+YEL+'"/>'+tx(X(i),Y(u[x])+6,x,{s:17,i:true,w:600,f:'#000'})});
    svg.innerHTML=s;
  }
  svg.addEventListener('pointerdown',e=>{if(done)return;const [x,y]=svgPoint(svg,e,W,H);
    const i=Math.round((x-X(0))/DX),k=Math.round((Y0-y)/DY)+1;if(i<0||i>=P.n||k<1||k>5)return;
    u[P.items[i]]=k;draw();o.innerHTML='Ora '+K('\\uu('+P.items[i]+') = '+k)+'. Quando hai sistemato tutte le alternative, premi «Controlla».'});
  chk.onclick=()=>{
    const stated=new Set(P.st.map(s=>[s[0],s[2]].sort().join('')));
    const pairs=[];for(let i=0;i<P.n;i++)for(let j=i+1;j<P.n;j++)pairs.push([P.items[i],P.items[j]]);
    pairs.sort((p,q)=>(stated.has(q.join(''))?1:0)-(stated.has(p.join(''))?1:0));/* prima i confronti scritti */
    for(const [x,y] of pairs){const rx=rank(x),ry=rank(y),need=rx===ry?0:rx<ry?1:-1,have=Math.sign(u[x]-u[y]);if(need===have)continue;
      const [hi,lo]=need>=0?[x,y]:[y,x],rel=need===0?hi+' \\ind '+lo:hi+' \\spf '+lo;
      const why=stated.has([x,y].sort().join(''))?'Fra le risposte c\'è '+K(rel):'Non è scritto, ma per transitività vale '+K(rel);
      o.innerHTML=ko('Non ancora.')+' '+why+', quindi serve '+K(need===0?'\\uu('+hi+') = \\uu('+lo+')':'\\uu('+hi+') \\gt \\uu('+lo+')')+'. Ora hai '+K('\\uu('+x+') = '+u[x])+' e '+K('\\uu('+y+') = '+u[y])+'.';return}
    done=true;chk.disabled=true;
    const order=P.lev.map(g=>g.join(' \\ind ')).join(' \\spf ');
    o.innerHTML=ok('Giusto!')+' La tua '+K('\\uu')+' rappresenta '+K(order)+'. Qualunque altra scelta di numeri nello stesso ordine andrebbe bene lo stesso.';
    if(round%3===2){win();o.innerHTML+=' Tre persone su tre.';nx.textContent='Altre tre persone'}else nx.textContent='Prossima persona';
    nx.hidden=false};
  nx.onclick=()=>{round++;make()};
  make();
};
EX['1a']=()=>({q:'Con 20 alternative, quante coppie di alternative diverse bisogna confrontare per scrivere tutta una preferenza? E con 4 alternative, quante sono le relazioni di preferenza senza pareggi fra alternative diverse, cioè i modi di metterle in fila?',
  f:[{l:'coppie con 20 alternative',a:190,t:0},{l:'ordini di 4 alternative',a:24,t:0}],
  h:'Le coppie di \\(n\\) oggetti diversi, senza contare l\'ordine, sono \\(n(n-1)/2\\). Per mettere in fila 4 alternative scegli la prima, poi la seconda fra quelle rimaste, e così via.',
  s:'\\(20 \\cdot 19/2 = 190\\). In fila: \\(4 \\cdot 3 \\cdot 2 \\cdot 1 = 24\\) ordini, per esempio \\(c \\spf a \\spf d \\spf b\\).'});
EX['1b']=()=>({q:'Nella sala del libro, 40 file per 50 colonne, l\'utilità della spettatrice è \\(\\uu(x) = 50\\,r(x) - c(x) + 1\\). Quanto vale per il posto in fila 12, colonna 7? E per il posto in ultima fila, colonna 50?',
  f:[{l:'fila 12, colonna 7',a:594,t:0},{l:'fila 40, colonna 50',a:1951,t:0}],
  h:'Sostituisci \\(r\\) e \\(c\\) nella formula: ogni fila vale 50, ogni colonna toglie 1.',
  s:'\\(50 \\cdot 12 - 7 + 1 = 594\\) e \\(50 \\cdot 40 - 50 + 1 = 1951\\). Il secondo è il posto peggiore dell\'ultima fila, eppure batte ogni posto della fila 39, che arriva al più a \\(50 \\cdot 39 - 1 + 1 = 1950\\): la fila comanda.'});

/* ===== Lezione 2: la pompa di denaro, dal lato del commerciante ===== */
LAB[2]=function(){
  const h=$('#lab2');if(!h)return;
  const win=sfida(h,'pompa','spilla 6 dollari al cliente in non più di 7 offerte');
  const kind=el('div','pick'),T=el('div','labst'),state=el('div','labhold'),row=el('div','ctl'),o=out(),row2=el('div','ctl');
  const nb=btn('Nuovo cliente'),rb=btn('Prova con un cliente razionale');row2.append(nb,rb);
  h.append(kind,T,state,row,o,row2);
  const IT=['a','b','c','d'],MAX=7,GOAL=6;let seed=11,ch,ord,hold,cash,used,rational,over;
  const key=(x,y)=>[x,y].sort().join('');
  function make(rat){rational=rat;const r=rnd(seed++*977+3);ord=shuffle(IT,r);/* ord[0] è la migliore */
    ch={};for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ch[key(ord[i],ord[j])]=ord[i];
    /* il cliente non razionalizzabile sceglie al contrario fra la prima e la terza: le prime tre girano in tondo */
    if(!rat)ch[key(ord[0],ord[2])]=ord[2];
    hold=IT[Math.floor(r()*4)];if(rat&&hold===ord[0])hold=ord[3];cash=0;used=0;over=false;
    kind.innerHTML=rat?'Cliente razionale. Le sue scelte dalle coppie:':'Le scelte del cliente dalle coppie:';
    T.innerHTML=Object.keys(ch).sort().map(k=>'<span>'+K('\\cf(\\{'+k[0]+','+k[1]+'\\}) = '+ch[k])+'</span>').join('');
    o.innerHTML=rat?'Questo cliente ha una preferenza vera: '+K(ord.join(' \\spf '))+'. Prova a spillargli più dollari che puoi.'
      :'Offrigli un oggetto al posto di quello che ha in mano: se dalla coppia sceglie il tuo, fa cambio e ti paga un dollaro.';
    draw()}
  function draw(){
    state.innerHTML='<span>In mano <b class="labchip">'+hold+'</b></span><span>Dollari spillati <b>'+cash+'</b></span>'+(rational?'':'<span>Offerte <b>'+used+' / '+MAX+'</b></span>');
    row.innerHTML='';IT.filter(x=>x!==hold).forEach(x=>{const b=btn('Offri <i>'+x+'</i>',true);b.disabled=over;b.onclick=()=>offer(x);row.append(b)});
    renderMath(state)}
  function offer(x){if(over)return;used++;const c=ch[key(hold,x)],was=hold,pair=K('\\{'+[was,x].sort().join(',')+'\\}');let m;
    if(c===x){hold=x;cash++;m=ok('Accetta.')+' Da '+pair+' sceglie '+K(x)+': ti dà '+K(was)+' e un dollaro.'}
    else m=ko('Rifiuta.')+' Da '+pair+' sceglie '+K(was)+(rational&&was===ord[0]?': ha in mano la sua alternativa migliore, e non la cede per nulla.':': offerta sprecata.');
    if(!rational&&cash>=GOAL){over=true;win();m+=' '+GOAL+' dollari in '+used+' offerte. E il giro potrebbe continuare all\'infinito: le scelte dalle coppie girano in tondo, quindi qualunque cosa il cliente scelga dall\'insieme dei tre oggetti del giro, la proprietà α salta.'}
    else if(!rational&&used>=MAX){over=true;m+=' Offerte finite: hai spillato '+cash+(cash===1?' dollaro.':' dollari.')+' Cerca nella tabella il giro in tondo e riprova con «Nuovo cliente».'}
    else if(rational&&hold===ord[0])m+=' Con una preferenza vera gli scambi finiscono presto: al più tre, poi il cliente si ferma sulla sua alternativa migliore.';
    o.innerHTML=m;draw()}
  nb.onclick=()=>make(false);rb.onclick=()=>make(true);
  make(false);
};
EX['2a']=()=>({q:'Con 4 alternative, quanti sono i problemi di scelta con almeno due elementi? E quante funzioni di scelta diverse esistono?',
  f:[{l:'problemi di scelta',a:11,t:0},{l:'funzioni di scelta',a:20736,t:0}],
  h:'I problemi sono i sottoinsiemi con almeno due elementi: le coppie, le terne e l\'insieme intero. La funzione di scelta sceglie un elemento da ciascuno, indipendentemente dagli altri.',
  s:'Problemi: \\(6 + 4 + 1 = 11\\). Funzioni di scelta: \\(2^6 \\cdot 3^4 \\cdot 4 = 64 \\cdot 81 \\cdot 4 = 20\\,736\\). Di queste solo 24 sono razionalizzabili, una per ogni modo di mettere in fila le quattro alternative.'});
EX['2b']=()=>({q:'Riprendi i quattro candidati, con \\(\\vv(a) = -1\\), \\(\\vv(b) = -2\\), \\(\\vv(c) = 1\\), \\(\\vv(d) = 3\\), esaminati in ordine alfabetico. Qual è la valutazione \\(\\vv\\) del candidato assunto da \\(\\{a,b,c,d\\}\\) con aspirazione \\(\\vs = 2\\)? E di quello assunto da \\(\\{a,b\\}\\) con \\(\\vs = 0\\)?',
  f:[{l:'da {a,b,c,d}, aspirazione 2',a:3,t:0},{l:'da {a,b}, aspirazione 0',a:-2,t:0}],
  h:'Scorri i candidati in ordine alfabetico e fermati al primo con \\(\\vv \\ge \\vs\\). Se nessuno ci arriva, si prende l\'ultimo dell\'insieme.',
  s:'Con \\(\\vs = 2\\) il primo che ci arriva è \\(d\\), con \\(\\vv(d) = 3\\). Da \\(\\{a,b\\}\\) con \\(\\vs = 0\\) nessuno è soddisfacente: si prende l\'ultimo esaminato, \\(b\\), con \\(\\vv(b) = -2\\).'});

/* ===== Lezione 3: trova v(b) facendo domande, poi prevedi una scelta ===== */
LAB[3]=function(){
  const h=$('#lab3');if(!h)return;
  const win=sfida(h,'marta','trova in 7 domande il peso che rende Marta indifferente, poi prevedi una sua scelta');
  const lg=legend([[ORG,'preferisce '+K('[b]')+' certo','dot'],[BLUE,'preferisce la miscela','dot'],[YEL,'indifferente','dot']]);
  const W=520,H=120,XL=50,XR=470,Y=50,svg=svgEl(W,H,'labseg','Segmento delle miscele fra c e a, con le domande già fatte');
  let al=.5;const sl=slider('peso '+K('\\alf')+' su '+K('a'),0,1,0.01,.5,v=>{al=v;draw()});
  const step=d=>{al=Math.round(Math.min(1,Math.max(0,al+d))*100)/100;sl.set(al);draw()};
  const mi=btn('−0,01'),pl=btn('+0,01'),ask=btn('Chiedi a Marta');ask.classList.add('solid');mi.onclick=()=>step(-.01);pl.onclick=()=>step(.01);
  const row=el('div','ctl');row.append(mi,pl,ask);
  const o=out(),q2=el('div','ctl'),again=btn('Nuova Marta');
  h.append(lg,svg,sl,row,o,q2);
  let seed=5,vb,hist,phase;
  const X=a=>XL+(XR-XL)*a,br=t=>'[<tspan font-style="italic">'+t+'</tspan>]';
  function make(){const r=rnd(seed++*313+29);vb=Math.round((.12+.76*r())*100)/100;hist=[];phase=1;q2.innerHTML='';ask.disabled=false;sl.hidden=false;mi.hidden=pl.hidden=false;al=.5;sl.set(.5);
    o.innerHTML='Marta rispetta continuità e indipendenza, quindi ha un\'utilità attesa. Preferisce '+K('[a]')+' a '+K('[b]')+' e '+K('[b]')+' a '+K('[c]')+', con '+K('\\vv(a) = 1')+' e '+K('\\vv(c) = 0')+'. Scegli un peso e chiedile se preferisce '+K('[b]')+' certo oppure '+K('\\alf \\cdot a \\oplus (1-\\alf) \\cdot c')+'.';draw()}
  function draw(){let s='<line x1="'+XL+'" x2="'+XR+'" y1="'+Y+'" y2="'+Y+'" stroke="#fff" stroke-width="2"/>';
    s+=tx(XL,Y+30,br('c'),{s:16,serif:true})+tx(XR,Y+30,br('a'),{s:16,serif:true})+tx(XL,Y+50,'α = 0',{s:12,f:'#8c8c8c'})+tx(XR,Y+50,'α = 1',{s:12,f:'#8c8c8c'});
    hist.forEach(([a,ans])=>{s+='<line x1="'+X(a)+'" x2="'+X(a)+'" y1="'+(Y-13)+'" y2="'+(Y+13)+'" stroke="'+(ans<0?ORG:ans>0?BLUE:YEL)+'" stroke-width="3"/>'});
    if(phase===1)s+='<circle cx="'+X(al)+'" cy="'+Y+'" r="8" fill="'+TEAL+'"/>'+tx(X(al),Y-20,fmt(al),{s:14,f:TEAL});
    else s+='<circle cx="'+X(vb)+'" cy="'+Y+'" r="8" fill="'+YEL+'"/>'+tx(X(vb),Y-20,'v(b) = '+fmt(vb),{s:14,f:YEL});
    svg.innerHTML=s}
  ask.onclick=()=>{if(phase!==1)return;const d=Math.round((al-vb)*100),ans=Math.sign(d);hist.push([al,ans]);const n=hist.length,a=K('\\alf = '+tn(al));
    if(ans<0)o.innerHTML='Domanda '+n+'. Con '+a+' Marta preferisce '+K('[b]')+' certo: la miscela dà '+K('a')+' troppo di rado. Il peso giusto è più alto.';
    else if(ans>0)o.innerHTML='Domanda '+n+'. Con '+a+' Marta preferisce la miscela. Il peso giusto è più basso.';
    else{phase=2;ask.disabled=true;sl.hidden=true;mi.hidden=pl.hidden=true;
      const msg=ok('Indifferente!')+' Con '+a+' la miscela vale '+K('\\alf \\cdot 1 + (1-\\alf) \\cdot 0 = \\alf')+', quindi '+K('\\vv(b) = '+tn(vb))+'.';
      if(n>7){o.innerHTML=msg+' Ma ti sono servite '+n+' domande: dimezzando ogni volta l\'intervallo che resta ne bastano 7.';q2.innerHTML='';q2.append(again)}
      else predict(msg+' Trovato in '+n+(n===1?' domanda':' domande')+'. Ora usa ciò che sai.')}
    draw()};
  function predict(msg){const r=rnd(seed*71+5);let p,q;
    const lot=()=>{for(;;){const x=Math.floor(r()*11),y=Math.floor(r()*(11-x)),w=[x/10,y/10,(10-x-y)/10];if(w.filter(v=>v>0).length>=2)return w}};
    const U=w=>w[0]+w[1]*vb;
    /* una delle due lotterie ha più a e anche più c dell'altra: senza v(b) non si sa quale vince */
    for(let t=0;t<500;t++){p=lot();q=lot();if((p[0]-q[0])*(p[2]-q[2])>0&&Math.abs(U(p)-U(q))>=.05)break}
    const v=w=>'('+w.map(tn).join(';\\ ')+')';
    o.innerHTML=msg+' Fra '+K('\\Lp = '+v(p))+' e '+K('\\Lq = '+v(q))+', vettori di probabilità su '+K('a, b, c')+', quale sceglie Marta?';
    q2.innerHTML='';[['Sceglie p',1],['Sceglie q',-1]].forEach(([t,s])=>{const b=btn(t);b.onclick=()=>{
      const up=U(p),uq=U(q),good=Math.sign(up-uq)===s,res=K('\\UU(\\Lp) = '+t3(up))+' e '+K('\\UU(\\Lq) = '+t3(uq));
      q2.innerHTML='';
      if(good){win();o.innerHTML=ok('Esatto.')+' '+res+'. Una delle due dava più spesso '+K('a')+', l\'altra più spesso '+K('c')+': per decidere serviva proprio '+K('\\vv(b)')+'. È la costruzione di '+K('\\vv')+' della lezione.'}
      else o.innerHTML=ko('No.')+' '+res+'. Moltiplica ogni probabilità per il '+K('\\vv')+' del suo premio e somma.';
      q2.append(again);renderMath(o)};q2.append(b)})}
  again.onclick=make;
  make();
};
EX['3a']=()=>({q:'Con \\(\\Lp = 0{,}5 \\cdot W \\oplus 0{,}5 \\cdot L\\) e \\(\\Lq = 0{,}1 \\cdot W \\oplus 0{,}6 \\cdot D \\oplus 0{,}3 \\cdot L\\), calcola la lotteria composta \\(0{,}4 \\cdot \\Lp \\oplus 0{,}6 \\cdot \\Lq\\): con quale probabilità dà vittoria, pareggio e sconfitta?',
  f:[{l:'vittoria W',a:.26,t:.005},{l:'pareggio D',a:.36,t:.005},{l:'sconfitta L',a:.38,t:.005}],
  h:'Ogni premio ha probabilità \\(0{,}4\\) per la sua probabilità in \\(\\Lp\\), più \\(0{,}6\\) per la sua probabilità in \\(\\Lq\\).',
  s:'\\(W\\): \\(0{,}4 \\cdot 0{,}5 + 0{,}6 \\cdot 0{,}1 = 0{,}26\\). \\(D\\): \\(0{,}6 \\cdot 0{,}6 = 0{,}36\\). \\(L\\): \\(0{,}4 \\cdot 0{,}5 + 0{,}6 \\cdot 0{,}3 = 0{,}38\\). La somma fa 1, come deve.'});
EX['3b']=()=>({q:'Nelle domande di Allais fissa \\(\\vv(0) = 0\\), \\(\\vv(4000) = 1\\) e \\(\\vv(3000) = 0{,}9\\). Calcola l\'utilità attesa di \\(R_1 = 0{,}25 \\cdot [3000] \\oplus 0{,}75 \\cdot [0]\\) e di \\(L_2 = 0{,}8 \\cdot [4000] \\oplus 0{,}2 \\cdot [0]\\).',
  f:[{l:'U(R₁)',a:.225,t:.005},{l:'U(L₂)',a:.8,t:.005}],
  h:'L\'utilità attesa è la somma, premio per premio, della probabilità per il valore di \\(\\vv\\).',
  s:'\\(\\UU(R_1) = 0{,}25 \\cdot 0{,}9 = 0{,}225\\), più di \\(\\UU(L_1) = 0{,}2\\). \\(\\UU(L_2) = 0{,}8\\), meno di \\(\\UU(R_2) = 0{,}9\\). Con \\(\\vv(3000) = 0{,}9\\), sopra la soglia 0,8, l\'utilità attesa sceglie \\(R_1\\) e \\(R_2\\): una delle due coppie coerenti.'});

/* ===== Lezione 4: vendi una polizza a tre clienti con atteggiamenti diversi verso il rischio ===== */
LAB[4]=function(){
  const h=$('#lab4');if(!h)return;
  const GOAL=6.5,MAXO=4,LOSS=7.5;
  const win=sfida(h,'polizza','guadagna almeno 6,50 euro di profitto atteso con le tre polizze');
  const CL=[{n:'Alice',a:'ad Alice',v:Math.log,tex:'\\ln z',f:true},{n:'Sara',a:'a Sara',v:Math.sqrt,tex:'\\sqrt z',f:true},{n:'Carlo',a:'a Carlo',v:z=>z,tex:'z',f:false}];
  const EU=c=>.9*c.v(100)+.1*c.v(25);
  /* equivalente certo: la somma sicura con la stessa utilità della lotteria (v crescente: bisezione) */
  const CE=c=>{let a=25,b=100;for(let i=0;i<60;i++){const m=(a+b)/2;if(c.v(m)<EU(c))a=m;else b=m}return (a+b)/2};
  const tabs=CL.map((c,i)=>{const b=btn(c.n);b.onclick=()=>{cur=i;draw()};return b});
  let prem=10;const sl=slider('prezzo, in euro',5,15,0.1,10,v=>{prem=v;draw()});
  const step=d=>{prem=Math.round(Math.min(15,Math.max(5,prem+d))*10)/10;sl.set(prem);draw()};
  const mi=btn('−0,10'),pl=btn('+0,10'),offer=btn('Proponi');offer.classList.add('solid');mi.onclick=()=>step(-.1);pl.onclick=()=>step(.1);
  const row=el('div','ctl');row.append(mi,pl,offer);
  const info=el('div','pick'),tab=el('div','labtab'),o=out(),reset=btn('Ricomincia');const row2=el('div','ctl');row2.append(reset);
  h.append(group('Scegli il cliente',tabs),info,sl,row,o,tab,row2);
  let cur=0,st,won=false;
  function make(){st=CL.map(()=>({tries:0,deal:null}));cur=0;won=false;
    o.innerHTML='Proponi un prezzo: il cliente compra la polizza se, con la polizza, la sua utilità è almeno quella che ha senza.';draw()}
  const total=()=>st.reduce((a,s)=>a+(s.deal==null?0:s.deal-LOSS),0);
  /* il massimo che si può ancora guadagnare: per i clienti ancora aperti, il prezzo più alto che accetterebbero */
  const reach=()=>total()+CL.reduce((a,c,i)=>a+(st[i].deal==null&&st[i].tries<MAXO?Math.max(0,Math.floor((100-CE(c))*10+1e-9)/10-LOSS):0),0);
  function draw(){
    tabs.forEach((b,i)=>press(b,i===cur));const c=CL[cur],s=st[cur];
    info.innerHTML=c.n+' ha '+K('\\vv(z) = '+c.tex)+'. Senza polizza: 100 euro con probabilità 0,9, 25 con probabilità 0,1.';
    offer.textContent='Proponi '+eur(prem)+' euro '+c.a;offer.disabled=mi.disabled=pl.disabled=s.deal!=null||s.tries>=MAXO||won;
    let t='<table class="tight"><thead><tr><th>Cliente</th><th>Offerte</th><th>Polizza</th><th class="n">Profitto atteso</th></tr></thead><tbody>';
    CL.forEach((c,i)=>{const s=st[i];t+='<tr><td>'+c.n+'</td><td>'+s.tries+' su '+MAXO+'</td><td>'+(s.deal!=null?'venduta a '+eur(s.deal):s.tries>=MAXO?(c.f?'se ne è andata':'se ne è andato'):'·')+'</td><td class="n">'+(s.deal!=null?eur(s.deal-LOSS):'·')+'</td></tr>'});
    t+='<tr class="tot"><td colspan="3">Totale (obiettivo 6,50)</td><td class="n"><b>'+eur(total())+'</b></td></tr></tbody></table>';tab.innerHTML=t;
    renderMath(info)}
  offer.onclick=()=>{const c=CL[cur],s=st[cur];if(s.deal!=null||s.tries>=MAXO||won)return;s.tries++;
    const with_=c.v(100-prem),eu=EU(c),cmp='con la polizza '+K('\\vv('+tn(100-prem)+') = '+t3(with_))+', senza '+K('\\UU = '+t3(eu));
    if(with_>=eu-1e-12){s.deal=prem;const mx=100-CE(c);
      o.innerHTML=ok(c.n+' accetta:')+' '+cmp+'. Il prezzo più alto che avrebbe accettato è '+K('100 - \\ceq = '+tn(Math.round(mx*100)/100))+(c.n==='Carlo'?': Carlo è neutrale al rischio e non paga più del danno atteso.':'.');
      if(total()>=GOAL-1e-9){won=true;win();o.innerHTML+=' Profitto atteso totale '+eur(total())+' euro: obiettivo raggiunto. Si guadagna solo con chi è avverso al rischio, e di più con chi lo è di più.'}}
    else o.innerHTML=ko(c.n+' rifiuta:')+' '+cmp+'.'+(s.tries>=MAXO?' Era l\'ultima offerta: '+c.n+(c.f?' se ne è andata.':' se ne è andato.'):'');
    if(!won&&reach()<GOAL-1e-9)o.innerHTML+=' Ormai 6,50 euro non si raggiungono più: premi «Ricomincia».';
    draw()};
  reset.onclick=make;
  make();
};
EX['4a']=()=>({q:'Una lotteria dà 4 o 16 euro con probabilità un mezzo: il valore atteso è 10. Calcola l\'equivalente certo per \\(\\vv(z) = \\ln z\\) e per \\(\\vv(z) = \\sqrt z\\).',
  f:[{l:'equivalente certo con ln z',a:8,t:.01},{l:'equivalente certo con √z',a:9,t:.01}],
  h:'Calcola l\'utilità attesa e poi inverti \\(\\vv\\): per il logaritmo si prende l\'esponenziale, per la radice si eleva al quadrato.',
  s:'\\(\\ln \\ceq = \\tfrac12 \\ln 4 + \\tfrac12 \\ln 16 = \\ln 8\\), quindi \\(\\ceq = 8\\). \\(\\sqrt{\\ceq} = \\tfrac12 \\cdot 2 + \\tfrac12 \\cdot 4 = 3\\), quindi \\(\\ceq = 9\\). Tutti e due sotto 10, e il logaritmo, più concavo, va più lontano.'});
EX['4b']=()=>({q:'Calcola il coefficiente di Arrow-Pratt \\(r_A(z) = -\\vv\'\'(z)/\\vv\'(z)\\) per \\(\\vv(z) = \\sqrt z\\) in \\(z = 4\\), e per \\(\\vv(z) = 1 - e^{-3z}\\) in un punto qualsiasi.',
  f:[{l:'√z, in z = 4',a:.125,t:.001},{l:'1 − e^(−3z)',a:3,t:.001}],
  h:'Per la radice \\(\\vv\' = \\tfrac12 z^{-1/2}\\) e \\(\\vv\'\' = -\\tfrac14 z^{-3/2}\\). Per l\'esponenziale \\(\\vv\' = 3e^{-3z}\\) e \\(\\vv\'\' = -9e^{-3z}\\).',
  s:'Per \\(\\sqrt z\\): \\(r_A = \\tfrac14 z^{-3/2} \\big/ \\tfrac12 z^{-1/2} = 1/(2z)\\), che in 4 vale \\(0{,}125\\). Per \\(1 - e^{-3z}\\): \\(r_A = 9e^{-3z}/(3e^{-3z}) = 3\\), lo stesso a ogni livello di ricchezza.'});

/* ===== Lezione 5: le convinzioni di Elena nel triangolo, e un gioco di smistamento ===== */
LAB[5]=function(){
  const h=$('#lab5');if(h){
  const win=sfida(h,'elena','compi le tre missioni spostando soltanto ciò che Elena crede');
  /* stessa disposizione della figura della lezione: Ace in basso a sinistra, Bolt in alto, Challenger in basso a destra */
  const W=420,H=372,A=[44,322],B=[210,34],C=[376,322],svg=svgEl(W,H,'labtri','Triangolo delle convinzioni sulle probabilità di vittoria di Ace, Bolt e Challenger, con il punto trascinabile');
  const mis=el('div','pick'),o=out(),row=el('div','ctl'),nx=btn('Prossima missione');row.append(nx);
  h.append(mis,svg,o,row);
  const M=[{t:'Elena sceglie la scommessa su Bolt.',ok:(a,b,c,U)=>U[2]>U[0]&&U[2]>U[1]},
    {t:'Elena sceglie la scommessa su Challenger, anche se ritiene Ace più probabile di Challenger.',ok:(a,b,c,U)=>U[1]>U[0]&&U[1]>U[2]&&a>c},
    {t:'Le utilità attese delle scommesse su Ace e su Challenger differiscono al più di 20 centesimi, e Bolt è per Elena il meno probabile dei tre.',ok:(a,b,c,U)=>Math.abs(U[0]-U[1])<=.2+1e-9&&b<a&&b<c}];
  let m=0,w=[.3,.3,.4],done=false,moved=false;
  const xy=w=>[w[0]*A[0]+w[1]*B[0]+w[2]*C[0],w[0]*A[1]+w[1]*B[1]+w[2]*C[1]];
  const det=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);
  function bary(x,y){let l0=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(y-C[1]))/det,l1=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(y-C[1]))/det,l2=1-l0-l1;
    let v=[l0,l1,l2].map(z=>Math.max(0,z));const s=v[0]+v[1]+v[2];v=v.map(z=>z/s);
    const r=[Math.round(v[0]*100)/100,Math.round(v[1]*100)/100,0];r[2]=Math.round((1-r[0]-r[1])*100)/100;if(r[2]<0){r[1]=Math.round((r[1]+r[2])*100)/100;r[2]=0}return r}
  /* utilità attese con v(z) = z: f su Ace alla pari, g su Challenger 2 a 1, h su Bolt 3 a 1 */
  const Us=w=>[20*w[0]-10,30*w[2]-10,40*w[1]-10];
  function draw(){const [px,py]=xy(w),U=Us(w);
    let s='<path d="M'+A+'L'+B+'L'+C+'Z" fill="#0d1418" stroke="#555"/>';
    s+=tx(B[0],B[1]-12,'Bolt vince',{s:14})+tx(A[0]-20,A[1]+28,'Ace vince',{s:14,a:'start'})+tx(C[0]+20,C[1]+28,'Challenger vince',{s:14,a:'end'});
    s+='<circle cx="'+px+'" cy="'+py+'" r="10" fill="'+TEAL+'" stroke="#000" stroke-width="2" style="cursor:grab"/>';
    svg.innerHTML=s;
    const top=Math.max(...U),nm=['\\af','\\ag','h'],pr=v=>v.toFixed(2).replace('.',',');
    let t='Elena crede: Ace '+pr(w[0])+', Bolt '+pr(w[1])+', Challenger '+pr(w[2])+'.<br>';
    t+=U.map((v,i)=>{const b=Math.abs(v-top)<1e-9;return '<span class="labu'+(b?' best':'')+'">'+K('\\UU('+nm[i]+')')+' = '+eur(v)+(b?' ✓':'')+'</span>'}).join('');
    /* la missione si compie solo con un gesto: non basta il punto da cui si parte */
    const now=moved&&M[m].ok(w[0],w[1],w[2],U);
    if(now&&!done){done=true;if(m===M.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossima missione';nx.hidden=false}
    o.innerHTML=t+(now?'<br>'+ok('Missione compiuta.')+(m===M.length-1?' Tre su tre: stessa '+K('\\vv')+', scelte diverse, solo perché cambia ciò che Elena crede.':''):done?'<br>Missione già compiuta: passa alla prossima.':'');}
  function setMission(){mis.innerHTML='Missione '+(m+1)+' di 3. '+M[m].t;done=false;moved=false;nx.hidden=true;draw()}
  drag(svg,e=>{const [x,y]=svgPoint(svg,e,W,H);w=bary(x,y);moved=true;draw()});
  nx.onclick=()=>{m=(m+1)%M.length;setMission()};
  setMission();
  }
  const g=$('#lab5s');if(!g)return;
  const won=sfida(g,'smista5','metti ogni situazione nella casella giusta');
  const cats=['Lotteria','Atto'];
  const items=[['Una giocata al SuperEnalotto',0,'le probabilità si calcolano contando le combinazioni'],
    ['Dieci euro su un cavallo, che pagano se vince la corsa',1,'nessuna tabella dice chi vincerà: ciascuno lo valuta con le proprie probabilità'],
    ['Un giro di roulette, puntando sul rosso',0,'18 caselle rosse su 37, per tutti'],
    ['Una scommessa con un amico su quale film vincerà l\'Oscar',1,'ognuno ha le sue convinzioni su chi vincerà'],
    ['Un dado lanciato: vinci 10 euro se esce 6',0,'una probabilità su sei, oggettiva'],
    ['Una scommessa su chi vincerà il campionato di calcio',1,'ogni tifoso ha le sue probabilità']];
  const box=el('div','smista'),o=out();g.append(box,o);let n=0;
  shuffle(items,rnd(55)).forEach(([t,k,why])=>{const r=el('div','smr'),lab=el('span','smt',t),bs=el('span','smb');r.append(lab,bs);
    cats.forEach((c,j)=>{const b=btn(c);b.onclick=()=>{if(r.classList.contains('fatto'))return;
      if(j===k){r.classList.add('fatto','giusto');b.classList.add('solid');n++;lab.innerHTML=t+' <small>'+why+'</small>';
        o.innerHTML=n===items.length?ok('Tutto al suo posto.')+' La domanda è sempre la stessa: le probabilità sono scritte da qualche parte, uguali per tutti, oppure ciascuno le mette di suo?':n+' su '+items.length+'.';if(n===items.length)won()}
      else{b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),500);o.innerHTML='Non lì. Chiediti: c\'è un modo di calcolare le probabilità su cui tutti sarebbero d\'accordo?'}};bs.append(b)});box.append(r)});
  o.innerHTML='Sei situazioni. Per ciascuna scegli se è una lotteria, con probabilità note a tutti, o un atto, che ciascuno valuta con le proprie probabilità.';
};
EX['5a']=()=>({q:'Dario crede che Ace vinca con probabilità 0,5, Bolt con 0,3 e Challenger con 0,2, ed è neutrale al rischio: \\(\\vv(z) = z\\). Calcola l\'utilità attesa delle due scommesse della lezione, \\(\\af\\) su Ace alla pari e \\(\\ag\\) su Challenger data 2 a 1.',
  f:[{l:'U(f)',a:0,t:.01},{l:'U(g)',a:-4,t:.01}],
  h:'\\(\\af\\) dà 10 se vince Ace e \\(-10\\) altrimenti; \\(\\ag\\) dà 20 se vince Challenger e \\(-10\\) altrimenti.',
  s:'\\(\\UU(\\af) = 0{,}5 \\cdot 10 + 0{,}5 \\cdot (-10) = 0\\). \\(\\UU(\\ag) = 0{,}2 \\cdot 20 + 0{,}8 \\cdot (-10) = -4\\). Dario sceglie \\(\\af\\): il rapporto fra le probabilità di Ace e di Challenger è 2,5, sopra la soglia di 3/2.'});
EX['5b']=()=>({q:'Ora la scommessa su Challenger è data 3 a 1: se vince Challenger incassi 30 euro, altrimenti ne perdi 10. Per una persona neutrale al rischio che crede che Challenger vinca con probabilità 0,3, qual è la probabilità minima di vittoria di Ace perché preferisca \\(\\af\\)? E quanto vale per Dario, con le convinzioni dell\'esercizio precedente, l\'utilità attesa di una scommessa da 10 euro su Bolt data 3 a 1?',
  f:[{l:'probabilità minima di Ace',a:.6,t:.001},{l:'U della scommessa su Bolt',a:2,t:.01}],
  h:'Con la nuova quota l\'utilità attesa della scommessa su Challenger è \\(30c - 10(1-c) = 40c - 10\\), quella di \\(\\af\\) è \\(20a - 10\\). La scommessa su Bolt dà 30 con la probabilità di Bolt e \\(-10\\) altrimenti.',
  s:'\\(20a - 10 \\ge 40 \\cdot 0{,}3 - 10\\) vuol dire \\(a \\ge 0{,}6\\): con una quota più alta su Challenger, Ace deve essere due volte più probabile, non più una volta e mezza. Per Dario: \\(0{,}3 \\cdot 30 + 0{,}7 \\cdot (-10) = 2\\).'});
/* ===== Lezioni 6-12 (dicembre 2026) ===== */
/* piano dei panieri per le sfide 6, 7 e 8: griglia leggera, assi, numeri, nomi dei beni */
function bplane(W,H,M,MX,MY,step,grid){
  const X=v=>M.l+v/MX*(W-M.l-M.r),Y=v=>H-M.b-v/MY*(H-M.t-M.b);
  let s='';
  if(grid)for(let v=0;v<=Math.max(MX,MY);v++){const g=v%5===0?'#2a2a2a':'#161616';
    if(v<=MX)s+='<line x1="'+X(v)+'" y1="'+Y(0)+'" x2="'+X(v)+'" y2="'+Y(MY)+'" stroke="'+g+'"/>';
    if(v<=MY)s+='<line x1="'+X(0)+'" y1="'+Y(v)+'" x2="'+X(MX)+'" y2="'+Y(v)+'" stroke="'+g+'"/>'}
  s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(MX)+'" y2="'+Y(0)+'" stroke="#888"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(MY)+'" stroke="#888"/>';
  for(let v=0;v<=MX+1e-9;v+=step)s+=tx(X(v),Y(0)+18,v,{s:13,f:GRAY});
  for(let v=step;v<=MY+1e-9;v+=step)s+=tx(X(0)-8,Y(v)+4,v,{s:13,f:GRAY,a:'end'});
  s+=tx(X(MX),Y(0)+35,'bene 1',{s:13,f:GRAY,a:'end'})+tx(X(0)+8,Y(MY)-8,'bene 2',{s:13,f:GRAY,a:'start'});
  return {X,Y,s,clip:id=>'<clipPath id="'+id+'"><rect x="'+X(0)+'" y="'+Y(MY)+'" width="'+(X(MX)-X(0))+'" height="'+(Y(0)-Y(MY))+'"/></clipPath>'};
}
const bt=p=>'('+tn(p[0])+';\\,'+tn(p[1])+')';
const n2=v=>(v<-.004?'−':'')+Math.abs(Math.round(v*100)/100).toFixed(2).replace('.',',');/* due decimali, nel testo, con il segno meno vero */

/* ===== Lezione 6: indovina quale dei sei consumatori della lezione si nasconde ===== */
LAB[6]=function(){
  const h=$('#lab6');if(!h)return;
  const win=sfida(h,'consumatore','riconosci tre consumatori di fila, con al più quattro confronti ciascuno');
  const ID=[12,9],RT=4/3,MAXQ=4;
  /* gli stessi sei consumatori della figura «Sei modi di volere due beni» (js/l6.js), con gli stessi numeri */
  const C=[
    {n:'Scambio costante',u:p=>RT*p[0]+p[1],why:'scambia i beni a un tasso fisso: un\'unità di bene 1 vale per lui 4/3 di bene 2'},
    {n:'Conta solo il bene 2',u:p=>p[1],why:'guarda soltanto la quantità di bene 2'},
    {n:'Prima 10 del bene 1',u:p=>p[0]<=10?p[0]:11+p[1],why:'finché il bene 1 non supera 10 guarda solo quello, e oltre 10 guarda solo il bene 2'},
    {n:'Complementari',u:p=>Math.min(p[0],p[1]),why:'guarda soltanto la minore delle due quantità'},
    {n:'Paniere ideale',u:p=>-(Math.abs(p[0]-ID[0])+Math.abs(p[1]-ID[1])),why:'preferisce i panieri più vicini al suo ideale, (12; 9)'},
    {n:'Lessicografiche',lex:true,why:'guarda prima il bene 1, e il bene 2 solo a parità di bene 1'}];
  const cmp=(c,a,b)=>{if(c.lex)return a[0]!==b[0]?(a[0]>b[0]?1:-1):a[1]===b[1]?0:a[1]>b[1]?1:-1;
    const d=c.u(a)-c.u(b);return Math.abs(d)<1e-9?0:d>0?1:-1};
  const rel=v=>v>0?'a \\spf b':v<0?'b \\spf a':'a \\ind b';
  const W=400,H=380,M={l:46,r:16,t:26,b:42},MX=20,pl=bplane(W,H,M,MX,MX,5,true),X=pl.X,Y=pl.Y;
  const svg=svgEl(W,H,'labgrid drag','Piano dei panieri con i due panieri a e b da trascinare');
  const info=el('div','pick'),hist=el('div','labst'),o=out(),row=el('div','ctl'),ask=btn('Confronta a e b');ask.classList.add('solid');row.append(ask);
  const guess=C.map((c,i)=>{const b=btn(c.n);b.onclick=()=>pick(i);return b});
  const nx=btn('Prossimo consumatore'),row2=el('div','ctl');row2.append(nx);
  h.append(info,svg,row,hist,group('Chi è? Scegli quando sei pronto',guess),o,row2);
  const r=rnd(606);let order=shuffle([0,1,2,3,4,5],r),k=0,cur,qs,done,streak=0,idx=1,A,B,which=null;
  /* una coppia di panieri che separa due consumatori: serve a spiegare un errore */
  const G=[0,4,8,12,16,20],PTS=[];G.forEach(x=>G.forEach(y=>PTS.push([x,y])));
  function sep(i,j){for(let a=0;a<PTS.length;a++)for(let b=a+1;b<PTS.length;b++){const v1=cmp(C[i],PTS[a],PTS[b]),v2=cmp(C[j],PTS[a],PTS[b]);
    if(v1!==v2)return 'con '+K('a='+bt(PTS[a]))+' e '+K('b='+bt(PTS[b]))+' «'+C[i].n+'» risponde '+K(rel(v1))+', «'+C[j].n+'» invece '+K(rel(v2))}return ''}
  function draw(){
    let s=pl.s;
    [[A,'a',TEAL],[B,'b',PUR]].forEach(([p,l,c])=>{const right=p[0]>16,low=p[1]>17;
      s+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="9" fill="'+c+'" stroke="#000" stroke-width="2"/>'+
        tx(X(p[0])+(right?-14:14),Y(p[1])+(low?22:-11),l,{s:19,i:1,serif:1,f:c,a:right?'end':'start',x:' paint-order="stroke" stroke="#000" stroke-width="3"'})});
    svg.innerHTML=s;
    info.innerHTML='Consumatore '+idx+' di 3 della serie · domande usate: '+qs.length+' su '+MAXQ+' · '+K('a='+bt(A))+', '+K('b='+bt(B));renderMath(info);
    ask.disabled=done||qs.length>=MAXQ;guess.forEach(b=>b.disabled=done)}
  function round(){
    if(streak>=3)streak=0;idx=streak+1;
    if(k>0&&k%6===0)order=shuffle([0,1,2,3,4,5],r);
    cur=order[k%6];k++;qs=[];done=false;A=[5,5];B=[15,15];hist.innerHTML='';nx.hidden=true;guess.forEach(b=>b.classList.remove('solid','nope'));
    o.innerHTML='Si nasconde uno dei sei consumatori della lezione. Trascina i panieri '+K('a')+' e '+K('b')+' e premi «Confronta»: ti dice quale preferisce. Con al più quattro domande, scopri chi è.';
    draw()}
  drag(svg,(e,start)=>{if(done)return;const [x,y]=svgPoint(svg,e,W,H);
    const v=[clamp(Math.round((x-M.l)/(W-M.l-M.r)*MX),0,MX),clamp(Math.round((H-M.b-y)/(H-M.t-M.b)*MX),0,MX)];
    if(start){const da=Math.hypot(X(A[0])-x,Y(A[1])-y),db=Math.hypot(X(B[0])-x,Y(B[1])-y);which=da<=db?A:B}
    if(which){which[0]=v[0];which[1]=v[1];draw()}});
  ask.onclick=()=>{if(done||qs.length>=MAXQ)return;const v=cmp(C[cur],A,B);qs.push([A.slice(),B.slice(),v]);
    hist.innerHTML=qs.map((q,i)=>'<span>'+(i+1)+'. '+K(bt(q[0])+(q[2]>0?'\\ \\spf\\ ':q[2]<0?'\\ \\wpf\\ ':'\\ \\ind\\ ')+bt(q[1]))+'</span>').join('');
    o.innerHTML='Risposta: '+K(rel(v))+'.'+(qs.length>=MAXQ?' Le domande sono finite: ora scegli chi è.':' Puoi fare un\'altra domanda, o scegliere.');renderMath(o);draw()};
  function pick(i){if(done)return;done=true;const c=C[cur];
    if(i===cur){streak++;guess[i].classList.add('solid');
      o.innerHTML=ok('Giusto:')+' è il consumatore «'+c.n+'», che '+c.why+'.'+(streak>=3?' Tre di fila: sai leggere una preferenza dalle sue risposte.':' Serie: '+streak+' su 3.');
      if(streak>=3){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo consumatore'}
    else{guess[cur].classList.add('solid');guess[i].classList.add('nope');
      o.innerHTML=ko('No:')+' era il consumatore «'+c.n+'», che '+c.why+'. Per distinguerlo da «'+C[i].n+'» bastava una domanda: '+sep(cur,i)+'. La serie riparte da zero.';
      streak=0;nx.textContent='Prossimo consumatore'}
    nx.hidden=false;renderMath(o);draw()}
  nx.onclick=round;
  round();
};
EX['6a']=()=>({q:'Con \\(\\uu = x_1x_2\\) prendi i tre panieri indifferenti della lezione: \\(a = (10,\\,10)\\), \\(b = (11,\\ 10-\\beta)\\) e \\(c = (12,\\ 10-\\beta-\\gamma)\\). Quanto valgono \\(\\beta\\) e \\(\\gamma\\)?',
  f:[{l:'β, il bene 2 ceduto per la prima unità di bene 1',a:10/11,t:.005},{l:'γ, il bene 2 ceduto per la seconda',a:100/11-100/12,t:.005}],
  h:'Indifferenti vuol dire stessa utilità: \\(\\uu(a) = 100\\), quindi \\(11\\,(10-\\beta) = 100\\) e \\(12\\,(10-\\beta-\\gamma) = 100\\).',
  s:'Da \\(11\\,(10-\\beta) = 100\\) viene \\(10 - \\beta \\approx 9{,}09\\), cioè \\(\\beta \\approx 0{,}909\\). Da \\(12\\,(10-\\beta-\\gamma) = 100\\) viene \\(10-\\beta-\\gamma \\approx 8{,}33\\), cioè \\(\\gamma \\approx 0{,}758\\). Come vuole la convessità, \\(\\beta \\ge \\gamma\\): la seconda unità di bene 1 il consumatore la paga meno della prima.'});
EX['6b']=()=>({q:'Per \\(\\uu = x_1x_2\\) le valutazioni locali in \\(z\\) sono \\((\\vv_1(z), \\vv_2(z)) = (z_2, z_1)\\). In \\(z = (2,\\,6)\\), quanto vale il rapporto \\(\\vv_1(z)/\\vv_2(z)\\)? E quanto vale lo spostamento \\((\\delta_1, \\delta_2) = (1, -2)\\), misurato con quelle valutazioni?',
  f:[{l:'v₁(z)/v₂(z)',a:3,t:.001},{l:'valore di (1, −2)',a:2,t:.001}],
  h:'Le valutazioni locali di \\(x_1x_2\\) in \\(z\\) sono le due coordinate di \\(z\\), scambiate di posto. Il valore di uno spostamento è \\(\\vv_1\\delta_1 + \\vv_2\\delta_2\\).',
  s:'Le valutazioni sono \\((6, 2)\\): un pezzetto di bene 1 vale per il consumatore tre volte un pezzetto di bene 2. Lo spostamento vale \\(6 \\cdot 1 + 2 \\cdot (-2) = 2 \\gt 0\\): un piccolo passo in quella direzione è un miglioramento. Con \\((1, -4)\\) varrebbe \\(-2\\), e sarebbe un peggioramento.'});

/* ===== Lezione 7: il detective dell'assioma debole ===== */
LAB[7]=function(){
  const h=$('#lab7');if(!h)return;
  const win=sfida(h,'detective','risolvi tre casi di fila: trova la coppia che viola l\'assioma debole, o dichiara che non c\'è');
  const W=400,H=380,M={l:46,r:16,t:26,b:42},MX=20,pl=bplane(W,H,M,MX,MX,5,false),X=pl.X,Y=pl.Y;
  const COL=[GRN,PUR,ORG,TEAL],NM=i=>K('x^{'+(i+1)+'}');
  const svg=svgEl(W,H,'labgrid tap','Quattro rette di bilancio, ciascuna con il paniere scelto da quel bilancio');
  const info=el('div','pick'),chips=el('div','ctl'),o=out(),row=el('div','ctl');
  const acc=btn('Queste due violano l\'assioma');acc.classList.add('solid');const none=btn('Nessuna coppia lo viola');row.append(acc,none);
  const nx=btn('Prossimo caso'),row2=el('div','ctl');row2.append(nx);
  const chg=el('div','grp');chg.append(el('div','pick','Scegli i panieri da accusare (al più due)'),chips);
  h.append(info,svg,chg,row,o,row2);
  /* un bilancio è la retta fra (ix, 0) e (0, iy): il paniere x è acquistabile se x1/ix + x2/iy < 1 */
  const aff=(b,x)=>x[0]/b.ix+x[1]/b.iy;
  function make(seed,target){const r=rnd(seed);
    for(let t=0;t<6000;t++){const obs=[];
      for(let i=0;i<4;i++){const ix=7+Math.floor(r()*13),iy=7+Math.floor(r()*13),x1=Math.round((.18+r()*.64)*ix*2)/2;obs.push({ix,iy,x:[x1,(1-x1/ix)*iy]})}
      let good=true;
      for(let i=0;i<4&&good;i++)for(let j=0;j<4&&good;j++){if(i===j)continue;
        if(Math.abs(aff(obs[i],obs[j].x)-1)<.08)good=false;
        if(Math.hypot(obs[i].x[0]-obs[j].x[0],obs[i].x[1]-obs[j].x[1])<2.4)good=false;
        if(Math.abs(obs[i].ix-obs[j].ix)+Math.abs(obs[i].iy-obs[j].iy)<3)good=false}
      if(!good)continue;
      const viol=[];let cross=0,nest=0;
      for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
        if(aff(obs[i],obs[j].x)<1&&aff(obs[j],obs[i].x)<1)viol.push([i,j]);
        const d=(obs[i].ix-obs[j].ix)*(obs[i].iy-obs[j].iy);if(d<0)cross++;else nest++}
      if(viol.length===target&&cross>=2&&(target===1||nest>=1))return {obs,viol,nest};
    }
    return null}
  let n=0,series=0,pat,cs,sel=[],done,streak=0;
  const p0=()=>{pat=shuffle([1,1,0],rnd(770+series));series++};
  function draw(){
    let s='<defs>'+pl.clip('c7')+'</defs>'+pl.s;
    sel.forEach(i=>{const b=cs.obs[i];s+='<path d="M'+X(0)+' '+Y(0)+'L'+X(b.ix)+' '+Y(0)+'L'+X(0)+' '+Y(b.iy)+'Z" fill="'+COL[i]+'" fill-opacity=".17" clip-path="url(#c7)"/>'});
    cs.obs.forEach((b,i)=>{s+='<line x1="'+X(b.ix)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(b.iy)+'" stroke="'+COL[i]+'" stroke-width="'+(sel.includes(i)?3:1.8)+'" clip-path="url(#c7)"/>'});
    cs.obs.forEach((b,i)=>{const on=sel.includes(i);
      s+='<g data-i="'+i+'" style="cursor:pointer"><circle cx="'+X(b.x[0])+'" cy="'+Y(b.x[1])+'" r="12" fill="'+(on?COL[i]:'#000')+'" stroke="'+COL[i]+'" stroke-width="2.5"/>'+
        tx(X(b.x[0]),Y(b.x[1])+5,i+1,{s:14,f:on?'#000':'#fff',w:600})+'</g>'});
    svg.innerHTML=s;
    chips.innerHTML='';cs.obs.forEach((b,i)=>{const c=btn(NM(i)+' sulla retta '+['verde','viola','arancione','verde acqua'][i],true);c.style.boxShadow='inset 0 -3px 0 '+COL[i];press(c,sel.includes(i));c.onclick=()=>tog(i);c.disabled=done;chips.append(c)});
    info.innerHTML='Caso '+(n)+' · serie: '+streak+' su 3. Ogni retta è un bilancio, e il cerchio con il suo numero è il paniere scelto da quel bilancio.';
    acc.disabled=done||sel.length!==2;none.disabled=done;renderMath(chips)}
  function tog(i){if(done)return;const k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else{sel.push(i);if(sel.length>2)sel.shift()}
    o.innerHTML=sel.length===1?'Ora è colorato il bilancio di '+NM(sel[0])+': ciò che sta dentro il triangolo era acquistabile, e costava meno della ricchezza, quando è stato scelto '+NM(sel[0])+'.':sel.length===2?'Ora sono colorati i bilanci di '+NM(sel[0])+' e di '+NM(sel[1])+': ciò che sta dentro ciascun triangolo era acquistabile, e costava meno della ricchezza, quando è stato scelto il paniere di quel bilancio.':'Tocca un paniere, o il suo pulsante, per colorare il suo bilancio.';renderMath(o);
    draw()}
  svg.addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(g)tog(+g.dataset.i)});
  function round(){if(streak>=3)streak=0;if(n%3===0)p0();const target=pat[n%3];n++;cs=null;
    for(let t=0;!cs&&t<20;t++)cs=make(7000+131*n+977*t,target);
    sel=[];done=false;nx.hidden=true;
    o.innerHTML='Tocca un paniere, o il suo pulsante, per colorare il suo bilancio. Poi scegli due panieri e accusali, oppure dichiara che nessuna coppia viola l\'assioma.';draw()}
  function finish(){
    if(streak>=3){win();o.innerHTML+=' Tre casi di fila: caso chiuso.';nx.textContent='Ricomincia'}else nx.textContent='Prossimo caso';renderMath(o);
    nx.hidden=false;draw()}
  const said=(i,j)=>aff(cs.obs[j],cs.obs[i].x)<1?NM(i)+' era acquistabile quando è stato scelto '+NM(j):NM(i)+' non era acquistabile quando è stato scelto '+NM(j);
  acc.onclick=()=>{if(done||sel.length!==2)return;done=true;const [i,j]=sel.slice().sort((a,b)=>a-b);
    if(cs.viol.some(v=>v[0]===i&&v[1]===j)){streak++;
      o.innerHTML=ok('Giusto.')+' '+said(i,j)+', e '+said(j,i)+': '+NM(i)+' è rivelato migliore di '+NM(j)+', e '+NM(j)+' di '+NM(i)+'. Nessuna preferenza monotona fa entrambe le cose.'}
    else{streak=0;
      o.innerHTML=ko('Non regge:')+' '+said(i,j)+', e '+said(j,i)+'. '+(cs.viol.length?'La coppia giusta era '+NM(cs.viol[0][0])+' e '+NM(cs.viol[0][1])+': ora è colorata.':'In questo caso nessuna coppia viola l\'assioma.')+' La serie riparte.';
      if(cs.viol.length)sel=cs.viol[0].slice()}
    finish()};
  none.onclick=()=>{if(done)return;done=true;
    if(!cs.viol.length){streak++;o.innerHTML=ok('Giusto: nessuna coppia viola l\'assioma.')+' In ogni coppia almeno una delle due scelte non era acquistabile quando è stata fatta l\'altra. Dove un bilancio sta tutto dentro un altro, l\'assioma non può fallire, qualunque cosa si scelga.'}
    else{streak=0;const [i,j]=cs.viol[0];sel=[i,j];o.innerHTML=ko('C\'era:')+' '+said(i,j)+', e '+said(j,i)+'. Ora i due bilanci sono colorati. La serie riparte.'}
    finish()};
  nx.onclick=round;
  round();
};
EX['7a']=()=>({q:'Riprendi la domanda della lezione con \\(\\bet = 0{,}5\\): \\(\\dx_1 = \\frac{\\pd}{\\pu+\\pd}\\cdot\\frac{\\wl}{\\pu}\\) e \\(\\dx_2 = \\frac{\\bet\\,\\pu}{\\pu+\\pd}\\cdot\\frac{\\wl}{\\pd}\\). Con prezzi \\((1, 1)\\) e ricchezza 10, quanto bene 1 compra il consumatore? E quanto spende in tutto?',
  f:[{l:'quantità di bene 1',a:5,t:.001},{l:'spesa totale',a:7.5,t:.001}],
  h:'Con prezzi uguali le due frazioni \\(\\frac{\\pd}{\\pu+\\pd}\\) e \\(\\frac{\\pu}{\\pu+\\pd}\\) valgono un mezzo. La spesa è \\(\\pu\\dx_1 + \\pd\\dx_2\\).',
  s:'\\(\\dx_1 = \\tfrac12 \\cdot 10 = 5\\) e \\(\\dx_2 = 0{,}5 \\cdot \\tfrac12 \\cdot 10 = 2{,}5\\). La spesa è \\(5 + 2{,}5 = 7{,}5\\), meno della ricchezza: con \\(\\bet \\lt 1\\) la legge di Walras non vale. L\'omogeneità invece sì: con prezzi \\((2, 2)\\) e ricchezza 20 il paniere sarebbe lo stesso.'});
EX['7b']=()=>({q:'Il consumatore che spende metà della ricchezza per bene, con prezzi \\((1, 1)\\) e ricchezza 12, sceglie \\(a = (6, 6)\\). Il prezzo del bene 1 sale a 3, con la compensazione di Slutsky. Quanto diventa la ricchezza? E quanto vale \\(\\Delta\\pp \\cdot \\Delta\\dx\\)?',
  f:[{l:'ricchezza compensata',a:24,t:.001},{l:'Δp · Δx',a:-4,t:.001}],
  h:'La ricchezza compensata è il costo di \\(a\\) ai nuovi prezzi. Con quella ricchezza il consumatore spende metà per bene ai prezzi \\((3, 1)\\).',
  s:'\\(\\wl\' = 3 \\cdot 6 + 1 \\cdot 6 = 24\\). La nuova scelta è \\((12/3,\\ 12/1) = (4, 12)\\), quindi \\(\\Delta\\dx = (-2, 6)\\) e \\(\\Delta\\pp = (2, 0)\\): il prodotto è \\(2 \\cdot (-2) + 0 \\cdot 6 = -4 \\le 0\\), come vuole la legge della domanda compensata.'});

/* ===== Lezione 8: compensa un consumatore dopo un rincaro, prima alla Slutsky e poi alla Hicks ===== */
LAB[8]=function(){
  const h=$('#lab8');if(!h)return;
  const win=sfida(h,'compensa','compensa tre consumatori, prima alla Slutsky e poi alla Hicks, sbagliando al più due volte ciascuno');
  const CS=[{al:.5,tex:'\\uu = x_1^{1/2}x_2^{1/2}',p:[2,1],ch:'il prezzo del bene 1 sale a 2'},
    {al:1/3,tex:'\\uu = x_1^{1/3}x_2^{2/3}',p:[1,2],ch:'il prezzo del bene 2 sale a 2'},
    {comp:true,tex:'\\uu = \\min\\{x_1,x_2\\}',p:[3,1],ch:'il prezzo del bene 1 sale a 3'}];
  const P0=[1,1],W0=12,MAXM=2;
  const dem=(c,p,w)=>c.comp?[w/(p[0]+p[1]),w/(p[0]+p[1])]:[c.al*w/p[0],(1-c.al)*w/p[1]];
  const U=(c,x)=>c.comp?Math.min(x[0],x[1]):Math.pow(x[0],c.al)*Math.pow(x[1],1-c.al);
  const spesa=(c,p,u)=>c.comp?(p[0]+p[1])*u:Math.pow(c.al,-c.al)*Math.pow(1-c.al,c.al-1)*Math.pow(p[0],c.al)*Math.pow(p[1],1-c.al)*u;
  const W=400,H=410,M={l:46,r:16,t:26,b:42},MX=24,pl=bplane(W,H,M,MX,MX,6,false),X=pl.X,Y=pl.Y;
  const svg=svgEl(W,H,'labseg','Retta di bilancio dopo il rincaro, con il paniere di partenza e la sua curva di indifferenza');
  const info=el('div','pick'),o=out();let w=W0;
  const sl=slider('nuova ricchezza',6,30,0.1,W0,v=>{w=v;draw()});
  const step=d=>{w=Math.round(clamp(w+d,6,30)*10)/10;sl.set(w);draw()};
  const mi=btn('−0,10'),pp=btn('+0,10'),chk=btn('Verifica');chk.classList.add('solid');mi.onclick=()=>step(-.1);pp.onclick=()=>step(.1);
  const row=el('div','ctl');row.append(mi,pp,chk);const nx=btn('Prossimo consumatore'),row2=el('div','ctl');row2.append(nx);
  h.append(info,legend([['#8c8c8c','bilancio di partenza','dash'],[GRN,'bilancio dopo il rincaro'],[BLUE,'curva di indifferenza di a'],[PINK,'ciò che compra ora','dot']]),svg,sl,row,o,row2);
  let k=0,ph,miss,done,a,ub;
  function draw(){const c=CS[k];let s='<defs>'+pl.clip('c8')+'</defs>'+pl.s;
    s+='<line x1="'+X(W0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(W0)+'" stroke="#8c8c8c" stroke-width="1.6" stroke-dasharray="6 5"/>';
    {let d='';
      if(c.comp)d='M'+X(ub)+' '+Y(MX)+'L'+X(ub)+' '+Y(ub)+'L'+X(MX)+' '+Y(ub);
      else for(let i=0;i<=160;i++){const x1=.4+i*(MX-.4)/160,x2=Math.pow(ub/Math.pow(x1,c.al),1/(1-c.al));d+=(i?'L':'M')+X(x1)+' '+Y(Math.min(x2,MX*1.5))}
      s+='<path d="'+d+'" fill="none" stroke="'+BLUE+'" stroke-width="2.2" clip-path="url(#c8)"/>'}
    const p=c.p;s+='<line x1="'+X(w/p[0])+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(w/p[1])+'" stroke="'+GRN+'" stroke-width="2.6" clip-path="url(#c8)"/>';
    const x=dem(c,p,w);
    s+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="6" fill="#fff"/>'+tx(X(a[0])-11,Y(a[1])+22,'a',{s:18,i:1,serif:1,a:'end',f:'#fff',x:' paint-order="stroke" stroke="#000" stroke-width="3"'});
    if(x[0]<=MX&&x[1]<=MX)s+='<circle cx="'+X(x[0])+'" cy="'+Y(x[1])+'" r="7" fill="'+PINK+'" stroke="#000" stroke-width="2"/>';
    svg.innerHTML=s;
    info.innerHTML='Consumatore '+(k+1)+' di 3: '+K(c.tex)+'. Con prezzi '+K('(1, 1)')+' e ricchezza 12 compra '+K('a='+bt(a))+'. Ora '+c.ch+'.<br><b>'+(ph==='S'?'Compensazione di Slutsky:</b> dagli la ricchezza che basta per ricomprare '+K('a')+'.':'Compensazione di Hicks:</b> dagli la ricchezza minima che lo riporta all\'utilità di prima, sulla curva azzurra.')+' Errori: '+miss+' su '+MAXM+'.';renderMath(info);
    chk.disabled=mi.disabled=pp.disabled=done;sl.input.disabled=done}
  function start(){const c=CS[k];a=dem(c,P0,W0);ub=U(c,a);ph='S';miss=0;done=false;w=W0;sl.set(w);nx.hidden=true;
    o.innerHTML='Muovi il cursore della ricchezza: la retta verde è il nuovo bilancio, il punto rosa ciò che il consumatore comprerebbe. Poi premi «Verifica».';draw()}
  function wrong(t){miss++;
    if(miss>MAXM){o.innerHTML=t+' '+ko('Troppi errori:')+' si ricomincia con questo consumatore.';ph='S';miss=0;w=W0;sl.set(w)}else o.innerHTML=t}
  chk.onclick=()=>{if(done)return;const c=CS[k],p=c.p;
    if(ph==='S'){const t=p[0]*a[0]+p[1]*a[1];
      if(Math.abs(w-t)<=.15){ph='H';w=Math.round(t*10)/10;sl.set(w);
        o.innerHTML=ok('Giusto:')+' '+K('\\wl\' = '+tn(t))+', il costo di '+K('a')+' ai nuovi prezzi: la retta passa per '+K('a')+'. '+(c.comp?'Qui il punto rosa coincide con '+K('a')+': con i beni complementari il consumatore ricompra proprio '+K('a')+', e sta come prima. Ora la compensazione di Hicks: la ricchezza minima che lo lascia contento come prima.':'Ma il punto rosa non è '+K('a')+': ai nuovi prezzi il consumatore compra altro, e sta meglio di prima. Ora trova la ricchezza minima che lo lascia contento come prima.')}
      else wrong(ko(w<t?'Non basta.':'È troppo.')+' '+(w<t?'Con questa ricchezza '+K('a')+' non è più acquistabile.':'Con questa ricchezza '+K('a')+' costa meno di quanto il consumatore ha.'))}
    else{const t=spesa(c,p,ub);
      if(Math.abs(w-t)<=Math.max(.2,.01*t)){done=true;const ts=p[0]*a[0]+p[1]*a[1];
        o.innerHTML=ok('Giusto:')+' bastano '+K('\\ee(\\pp\',\\ub) \\approx '+tn(t))+(c.comp?', proprio quanto con Slutsky. Con i beni complementari non c\'è niente da sostituire: per tornare all\'utilità di prima deve ricomprare '+K('a')+'.':', contro i '+tn(ts).replace('{,}',',')+' di Slutsky: il consumatore torna sulla vecchia curva comprando un paniere diverso da '+K('a')+', con più del bene che non è rincarato.');
        if(k===CS.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo consumatore';nx.hidden=false}
      else wrong(ko(w<t?'Non basta.':'Si può dare meno.')+' '+(w<t?'Con questa ricchezza il punto rosa resta sotto la curva azzurra.':'Il punto rosa è sopra la curva azzurra: con meno ricchezza il consumatore ci arriverebbe lo stesso.'))}
    renderMath(o);draw()};
  nx.onclick=()=>{k=(k+1)%CS.length;start()};
  start();
};
EX['8a']=()=>({q:'Il consumatore della lezione con \\(\\uu = x_1 + \\sqrt{x_2}\\), ricchezza 6 e \\(\\pd = 1\\). Se \\(\\pu = 3\\), qual è il paniere ottimo?',
  f:[{l:'x₁*',a:1.25,t:.005},{l:'x₂*',a:2.25,t:.005}],
  h:'Prima controlla se la soluzione è interna: lo è se \\(2\\sqrt{\\wl/\\pd} \\ge \\pu/\\pd\\). Poi uguaglia \\(\\mrs = 2\\sqrt{x_2}\\) al rapporto fra i prezzi.',
  s:'\\(2\\sqrt 6 \\approx 4{,}9 \\ge 3\\): la soluzione è interna. Da \\(2\\sqrt{x_2^*} = 3\\) viene \\(x_2^* = 9/4 = 2{,}25\\), che costa 2,25. Il resto, 3,75, va nel bene 1: \\(x_1^* = 3{,}75/3 = 1{,}25\\). La formula della lezione dà lo stesso: \\(\\wl/\\pu - \\pu/(4\\pd) = 2 - 0{,}75\\).'});
EX['8b']=()=>({q:'Con \\(\\uu = x_1^{1/2}x_2^{1/2}\\), prezzi \\((1, 4)\\) e ricchezza 40, quanto vale l\'utilità indiretta \\(\\vv(\\pp,\\wl)\\)? E quanto spende, al minimo, chi vuole raggiungere l\'utilità 15 a quei prezzi?',
  f:[{l:'v(p, w)',a:10,t:.01},{l:'e(p, 15)',a:60,t:.01}],
  h:'La domanda Cobb-Douglas con \\(\\alf = 1/2\\) spende metà della ricchezza per bene. Per la spesa minima usa la formula di \\(\\ee\\) con \\(\\alf = 1/2\\): \\(\\ee = 2\\sqrt{\\pu\\pd}\\,\\ub\\).',
  s:'Il consumatore compra \\((20, 5)\\), con utilità \\(\\sqrt{100} = 10\\). La spesa minima è \\(2\\sqrt{1 \\cdot 4} \\cdot 15 = 60\\). Controllo con la dualità: \\(\\ee(\\pp, 10) = 40\\), proprio la ricchezza da cui si era partiti.'});

/* ===== Lezione 9: assegna le caverne, con la forza e con l'accordo ===== */
LAB[9]=function(){
  const h=$('#lab9');if(!h)return;
  const win=sfida(h,'caverne','compi le tre missioni sulle caverne');
  const N=5,HS=['A','B','C','D','E'],r=rnd(909);
  const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x].concat(p)));
  const ALL=perms(HS);let P,J,S;
  const rk=(i,c)=>P[i].indexOf(c);
  const serial=ord=>{const al=[],taken=new Set();ord.forEach(i=>{const c=P[i].find(c=>!taken.has(c));al[i]=c;taken.add(c)});return al};
  const dom=(b,a)=>{let st=false;for(let i=0;i<N;i++){const d=rk(i,a[i])-rk(i,b[i]);if(d<0)return false;if(d>0)st=true}return st};
  const dominator=a=>ALL.find(b=>dom(b,a));
  const same=(a,b)=>a.every((c,i)=>c===b[i]);
  /* preferenze estratte con un seme fisso; la partenza della missione 2 è dominata, ma nessuno scambio a due la migliora */
  for(let t=0;t<400;t++){P=[];for(let i=0;i<N;i++)P.push(shuffle(HS,r));J=serial([0,1,2,3,4]);
    const other=ALL.some(a=>!same(a,J)&&!dominator(a));if(!other)continue;
    const cand=shuffle(ALL,r).filter(a=>{if(same(a,J)||!ALL.some(b=>dom(b,a)&&!same(b,J)))return false;
      for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const b=a.slice();[b[i],b[j]]=[b[j],b[i]];if(dom(b,a))return false}return true});
    if(cand.length){S=cand[0];break}}
  const MS=[{t:'Trova l\'equilibrio della giungla, con la forza '+K('1 \\pw 2 \\pw 3 \\pw 4 \\pw 5')+'.',start:()=>Array(N).fill(null)},
    {t:'Si parte dall\'allocazione '+K('('+S.join(',\\,')+')')+', con il bordo bianco tratteggiato. Nessuno scambio a due la migliora: proponi un\'allocazione che tutti accettano, in cui nessuno ci perde e almeno uno ci guadagna.',start:()=>S.slice()},
    {t:'Trova un\'allocazione Pareto stabile diversa dall\'equilibrio della giungla, che è quella di partenza.',start:()=>J.slice()}];
  const cw=70,ch=46,x0=64,y0=70,W=x0+N*cw+8,H=y0+N*ch+8;
  const svg=svgEl(W,H,'labgrid','Classifiche delle caverne dei cinque giocatori, con la caverna assegnata a ciascuno');svg.style.maxWidth='26rem';
  const mis=el('div','pick'),o=out(),row=el('div','ctl'),chk=btn('Controlla');chk.classList.add('solid');const nx=btn('Prossima missione');row.append(chk,nx);
  h.append(mis,legend([[PINK,'caverna assegnata','box'],[RED,'la preferisce ed è di uno più debole','box'],['#fff','caverna di partenza, nella missione 2','dash']]),svg,row,o);
  let m=0,al,envy=[],done;
  function draw(){
    let s='<defs>'+arrowDef('pw9',ORG)+'</defs>';
    s+=tx(x0+2,16,'più forte',{a:'start',f:ORG,s:13})+tx(x0+N*cw-6,16,'più debole',{a:'end',f:ORG,s:13});
    s+='<line x1="'+(x0+68)+'" y1="12" x2="'+(x0+N*cw-82)+'" y2="12" stroke="'+ORG+'" stroke-width="2" marker-end="url(#pw9)"/>';
    for(let i=0;i<N;i++){const cx=x0+i*cw+cw/2-3;s+='<circle cx="'+cx+'" cy="44" r="15" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx(cx,49,i+1,{s:16})}
    for(let q=0;q<N;q++)s+=tx(x0-12,y0+q*ch+ch/2+4,(q+1)+'ª',{a:'end',f:GRAY,s:13});
    for(let i=0;i<N;i++)P[i].forEach((c,q)=>{const x=x0+i*cw,y=y0+q*ch,cx=x+cw/2-3,mine=al[i]===c,red=envy.some(e=>e[0]===i&&e[1]===c),st=m===1&&S[i]===c;
      s+='<g data-i="'+i+'" data-c="'+c+'" style="cursor:pointer"><rect x="'+(x+1)+'" y="'+(y+2)+'" width="'+(cw-8)+'" height="'+(ch-6)+'" rx="5" fill="'+(mine?PINK:red?RED:'#0c0c0c')+'" stroke="'+(st?'#fff':'#2a2a2a')+'" stroke-width="'+(st?2:1)+'"'+(st?' stroke-dasharray="5 4"':'')+'/>'+
        tx(cx,y+ch/2+3,c,{s:19,f:mine||red?'#000':'#e6e6e6',serif:1,i:1})+'</g>'});
    svg.innerHTML=s;
    mis.innerHTML='Missione '+(m+1)+' di 3. '+MS[m].t;renderMath(mis);chk.disabled=done}
  svg.addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(!g||done)return;const i=+g.dataset.i,c=g.dataset.c;
    if(al[i]===c)al[i]=null;else{const j=al.indexOf(c);if(j>=0)al[j]=null;al[i]=c}envy=[];o.innerHTML='Allocazione: '+K('('+al.map(c=>c||'\\cdot').join(',\\,')+')')+'.';draw()});
  const pos=(i,c)=>(rk(i,c)+1)+'ª';
  chk.onclick=()=>{if(done)return;if(al.some(c=>!c)){o.innerHTML='Ognuno deve avere una caverna: tocca una casella in ogni colonna.';return}
    if(m===0){envy=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(rk(i,al[j])<rk(i,al[i]))envy.push([i,al[j],j]);
      if(!envy.length){done=true;o.innerHTML=ok('È l\'equilibrio:')+' nessuno preferisce la caverna di uno più debole. Lo dà la dittatura seriale: ognuno, dal più forte, prende la migliore fra quelle rimaste.'}
      else{const e=envy[0];o.innerHTML=ko('Non è un equilibrio:')+' le caselle rosse sono caverne di giocatori più deboli che il proprietario della colonna preferisce. Per esempio '+(e[0]+1)+' preferisce '+e[1]+', che è di '+(e[2]+1)+'.'}}
    else if(m===1){if(dom(al,S)){done=true;const up=[];for(let i=0;i<N;i++)if(rk(i,al[i])<rk(i,S[i]))up.push(i+1);
        o.innerHTML=ok('Accettata da tutti:')+' nessuno ci perde, e '+(up.length>1?up.slice(0,-1).join(', ')+' e '+up[up.length-1]+' ci guadagnano':up[0]+' ci guadagna')+'. Serviva un giro a tre o più: è il secondo round del clan.'}
      else{const lo=[];for(let i=0;i<N;i++)if(rk(i,al[i])>rk(i,S[i]))lo.push(i);
        o.innerHTML=ko(lo.length?'Non tutti accettano:':'Nessuno ci guadagna.')+(lo.length?' '+(lo[0]+1)+' ci perde, dalla '+pos(lo[0],S[lo[0]])+' alla '+pos(lo[0],al[lo[0]])+' scelta.':' Cambia qualcosa per qualcuno, senza peggiorare nessuno.')}}
    else{const d=dominator(al);
      if(same(al,J))o.innerHTML='Questo è l\'equilibrio della giungla: serve un\'allocazione diversa.';
      else if(d)o.innerHTML=ko('Non è Pareto stabile:')+' '+K('('+d.join(',\\,')+')')+' la domina, perché nessuno ci perde e qualcuno ci guadagna.';
      else{done=true;o.innerHTML=ok('Pareto stabile, e non è un equilibrio della giungla.')+' La stabilità di Pareto non sceglie un\'allocazione sola: ogni ordine della dittatura seriale ne dà una.'}}
    if(done){if(m===2){win();nx.textContent='Ricomincia'}else nx.textContent='Prossima missione';nx.hidden=false}
    draw()};
  function start(){al=MS[m].start();envy=[];done=false;nx.hidden=true;o.innerHTML='Tocca una caverna nella colonna di un giocatore per dargliela; se era di un altro, l\'altro resta senza. Poi premi «Controlla».';draw()}
  nx.onclick=()=>{m=(m+1)%3;start()};
  start();
};
EX['9a']=()=>({q:'Con 4 individui e 4 case, quante assegnazioni ci sono? E quante allocazioni?',
  f:[{l:'assegnazioni',a:256,t:0},{l:'allocazioni',a:24,t:0}],
  h:'Un\'assegnazione dà a ciascuno una casa qualsiasi, anche la stessa di un altro. Un\'allocazione dà case tutte diverse.',
  s:'Assegnazioni: 4 scelte per ciascuno dei 4 individui, \\(4^4 = 256\\). Allocazioni: 4 case per il primo, 3 per il secondo, 2 per il terzo, 1 per l\'ultimo, \\(4 \\cdot 3 \\cdot 2 \\cdot 1 = 24\\).'});
EX['9b']=()=>({q:'Nel gioco della lezione le preferenze sono \\(B \\spf_1 C \\spf_1 D \\spf_1 A\\), \\(B \\spf_2 D \\spf_2 A \\spf_2 C\\), \\(A \\spf_3 B \\spf_3 C \\spf_3 D\\), \\(B \\spf_4 C \\spf_4 A \\spf_4 D\\). Fai la dittatura seriale nell\'ordine 2, 4, 1, 3. Quale posizione della propria classifica ottiene il giocatore 1? E il giocatore 4?',
  f:[{l:'giocatore 1 (1 = la preferita)',a:3,t:0},{l:'giocatore 4',a:2,t:0}],
  h:'Il primo dell\'ordine prende la sua preferita; ognuno dopo prende la migliore fra quelle rimaste.',
  s:'2 prende \\(B\\); 4, senza \\(B\\), prende \\(C\\), la sua seconda scelta; 1, senza \\(B\\) e \\(C\\), prende \\(D\\), la sua terza; 3 prende \\(A\\). Il risultato è \\((D, B, A, C)\\): è Pareto stabile, come ogni dittatura seriale, anche se non è l\'equilibrio della giungla.'});

/* ===== Lezione 10: il banditore annuncia prezzi finché i mercati tornano ===== */
LAB[10]=function(){
  const h=$('#lab10');if(!h)return;
  const MAXA=6,TOL=.02;
  const win=sfida(h,'banditore','trova il prezzo di equilibrio di tre isole, con al più sei annunci ciascuna');
  /* isole inventate: Ann e Bob con utilità Cobb-Douglas e dotazioni diverse */
  const IS=[{aA:1/2,eA:[6,1],aB:1/3,eB:[2,5],tA:'x_1^{1/2}x_2^{1/2}',tB:'x_1^{1/3}x_2^{2/3}'},
    {aA:2/3,eA:[5,2],aB:1/4,eB:[1,6],tA:'x_1^{2/3}x_2^{1/3}',tB:'x_1^{1/4}x_2^{3/4}'},
    {aA:1/4,eA:[2,6],aB:3/4,eB:[5,1],tA:'x_1^{1/4}x_2^{3/4}',tB:'x_1^{3/4}x_2^{1/4}'}];
  IS.forEach(s=>{s.T=[s.eA[0]+s.eB[0],s.eA[1]+s.eB[1]];s.rs=(s.aA*s.eA[1]+s.aB*s.eB[1])/((1-s.aA)*s.eA[0]+(1-s.aB)*s.eB[0])});
  const dem=(al,e,r)=>{const w=r*e[0]+e[1];return [al*w/r,(1-al)*w]};
  const svg=svgEl(400,330,'labseg','Scatola di Edgeworth con la dotazione, la retta di bilancio al prezzo annunciato e i panieri chiesti da Ann e Bob');
  const info=el('div','pick'),o=out(),tab=el('div','labtab');let r=1;
  const sl=slider('banane per mela',.1,4,.01,1,v=>{r=v;draw()});
  const step=d=>{r=Math.round(clamp(r+d,.1,4)*100)/100;sl.set(r);draw()};
  const mi=btn('−0,01'),pp=btn('+0,01'),ann=btn('Annuncia');ann.classList.add('solid');mi.onclick=()=>step(-.01);pp.onclick=()=>step(.01);
  const row=el('div','ctl');row.append(mi,pp,ann);const nx=btn('Prossima isola'),row2=el('div','ctl');row2.append(nx);
  h.append(info,legend([['#fff','dotazione','dot'],[GRN,'retta di bilancio'],[PINK,'chiesto da Ann','dot'],[TEAL,'chiesto da Bob','ring']]),svg,sl,row,o,tab,row2);
  let k=0,log,done,retry=false;
  function draw(){const s=IS[k],T=s.T,sc=Math.min(300/T[0],240/T[1]),bw=T[0]*sc,bh=T[1]*sc,x0=(400-bw)/2+10,y0=40;
    const X=v=>x0+v*sc,Y=v=>y0+bh-v*sc;let g='<defs><clipPath id="c10"><rect x="'+x0+'" y="'+y0+'" width="'+bw+'" height="'+bh+'"/></clipPath></defs>';
    g+='<rect x="'+x0+'" y="'+y0+'" width="'+bw+'" height="'+bh+'" fill="none" stroke="#888"/>';
    g+=tx(x0,y0+bh+20,'Ann',{s:14,f:PINK,a:'start'})+tx(x0+bw,y0-10,'Bob',{s:14,f:TEAL,a:'end'});
    g+=tx(x0+bw/2,y0+bh+20,T[0]+' mele',{s:13,f:GRAY})+tx(x0-12,y0+bh/2,T[1]+' banane',{s:13,f:GRAY,x:' transform="rotate(-90 '+(x0-12)+' '+(y0+bh/2)+')"'});
    const e=s.eA,L=40;g+='<line x1="'+X(e[0]-L)+'" y1="'+Y(e[1]+L*r)+'" x2="'+X(e[0]+L)+'" y2="'+Y(e[1]-L*r)+'" stroke="'+GRN+'" stroke-width="2.4" clip-path="url(#c10)"/>';
    const last=log[log.length-1];
    /* i panieri chiesti si vedono solo per l'ultimo prezzo annunciato; se escono dalla scatola, un segno tratteggiato sul bordo */
    if(last&&Math.abs(last.r-r)<1e-9){const pin=(x,y)=>[clamp(x,0,T[0]),clamp(y,0,T[1])],a=pin(last.dA[0],last.dA[1]),b=pin(T[0]-last.dB[0],T[1]-last.dB[1]),
        outA=a[0]!==last.dA[0]||a[1]!==last.dA[1],outB=b[0]!==T[0]-last.dB[0]||b[1]!==T[1]-last.dB[1];
      g+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="7" fill="'+(outA?'none':PINK)+'" stroke="'+(outA?PINK:'#000')+'" stroke-width="2"'+(outA?' stroke-dasharray="3 3"':'')+'/>';
      g+='<circle cx="'+X(b[0])+'" cy="'+Y(b[1])+'" r="8" fill="none" stroke="'+TEAL+'" stroke-width="3"'+(outB?' stroke-dasharray="3 3"':'')+'/>'}
    g+='<circle cx="'+X(e[0])+'" cy="'+Y(e[1])+'" r="5.5" fill="#fff"/>';
    svg.innerHTML=g;
    const nm=(v,a,b)=>v+' '+(v===1?a:b);info.innerHTML='Isola '+(k+1)+' di 3. Ann ha '+nm(s.eA[0],'mela','mele')+' e '+nm(s.eA[1],'banana','banane')+', con '+K('\\uu_A = '+s.tA)+'; Bob ha '+nm(s.eB[0],'mela','mele')+' e '+nm(s.eB[1],'banana','banane')+', con '+K('\\uu_B = '+s.tB)+'. Annunci: '+log.length+' su '+MAXA+'.';
    let t='<table class="tight"><thead><tr><th>Prezzo annunciato</th><th class="n">Mele chieste</th><th class="n">Banane chieste</th></tr></thead><tbody>';
    log.forEach(l=>{t+='<tr><td>'+n2(l.r)+'</td><td class="n">'+n2(l.d[0])+' su '+T[0]+'</td><td class="n">'+n2(l.d[1])+' su '+T[1]+'</td></tr>'});
    tab.innerHTML=log.length?t+'</tbody></table>':'';
    ann.disabled=mi.disabled=pp.disabled=done||log.length>=MAXA;sl.input.disabled=done}
  function start(){log=[];done=false;r=1;sl.set(1);nx.hidden=true;
    o.innerHTML='Muovi il prezzo e premi «Annuncia»: Ann e Bob dicono che cosa comprerebbero a quel prezzo, e i loro panieri compaiono nella scatola. Il mercato torna quando i due punti coincidono.';draw()}
  ann.onclick=()=>{if(done||log.length>=MAXA)return;const s=IS[k],dA=dem(s.aA,s.eA,r),dB=dem(s.aB,s.eB,r),d=[dA[0]+dB[0],dA[1]+dB[1]],T=s.T;log.push({r,dA,dB,d});
    const ex=d[0]-T[0];
    if(Math.abs(r-s.rs)/s.rs<=TOL+1e-9){done=true;const xA=dem(s.aA,s.eA,s.rs),xB=dem(s.aB,s.eB,s.rs),r2=v=>Math.round(v*100)/100,exact=Math.abs(r-s.rs)<.004;
      o.innerHTML=ok(exact?'Equilibrio:':'Ci sei:')+(exact?' a '+n2(r)+' banane per mela i due panieri coincidono, e tornano entrambi i mercati.':' a '+n2(r)+' banane per mela i due panieri quasi coincidono: sei entro il 2%. Il prezzo esatto è '+n2(s.rs)+'.')+' Al prezzo di equilibrio Ann chiede '+K(bt(xA.map(r2)))+', Bob '+K(bt(xB.map(r2)))+'.';
      if(k===IS.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossima isola';nx.hidden=false}
    else{o.innerHTML='A '+n2(r)+' le mele '+(ex>0?'non bastano: ne mancano '+n2(ex):'avanzano: ne restano '+n2(-ex))+', e le banane '+(ex>0?'avanzano':'non bastano')+'. '+(ex>0?'Le mele sono troppo a buon mercato.':'Le mele sono troppo care.');
      if(log.length>=MAXA){o.innerHTML+=' '+ko('Annunci finiti:')+' il prezzo di equilibrio stava fra '+n2(Math.floor(s.rs*.9*10)/10)+' e '+n2(Math.ceil(s.rs*1.1*10)/10)+'. Si ricomincia con questa isola.';nx.textContent='Riprova';nx.hidden=false;done=true;retry=true}}
    draw()};
  nx.onclick=()=>{if(!retry)k=(k+1)%IS.length;retry=false;start()};
  start();
};
EX['10a']=()=>({q:'Dalla simulazione del primo parziale: \\(\\sN = \\{A, B\\}\\), \\(\\uu_A = x_1x_2\\), \\(\\uu_B = x_1^2x_2\\), \\(e_A = (2, 3)\\), \\(e_B = (5, 4)\\). Ai prezzi \\((2, 1)\\), quanto bene 1 chiede \\(A\\)? E quanto ne chiedono in tutto \\(A\\) e \\(B\\)?',
  f:[{l:'bene 1 chiesto da A',a:1.75,t:.005},{l:'bene 1 chiesto in tutto',a:1.75+28/6,t:.01}],
  h:'Ai prezzi \\((2, 1)\\) le ricchezze sono i valori delle dotazioni. \\(\\uu_A\\) spende metà della ricchezza per bene; \\(\\uu_B = x_1^2x_2\\) è una trasformazione crescente di \\(x_1^{2/3}x_2^{1/3}\\), quindi spende due terzi nel bene 1.',
  s:'Ricchezze: \\(2 \\cdot 2 + 3 = 7\\) e \\(2 \\cdot 5 + 4 = 14\\). \\(A\\) spende 3,5 nel bene 1 e ne chiede 1,75; \\(B\\) spende \\(28/3\\) e ne chiede \\(14/3 \\approx 4{,}67\\). In tutto circa 6,42, ma ce ne sono 7: a quel prezzo il bene 1 avanza, quindi in equilibrio il suo prezzo deve essere più basso di 2.'});
EX['10b']=()=>({q:'Sull\'isola della lezione Ann ha ora 6 mele e 3 banane, Bob sempre 6 banane; le utilità sono le stesse, \\(\\uu_1 = x_1^{2/3}x_2^{1/3}\\) e \\(\\uu_2 = x_1^{1/3}x_2^{2/3}\\). Quante banane vale una mela in equilibrio? E quante mele tiene Ann?',
  f:[{l:'r di equilibrio',a:2,t:.002},{l:'mele di Ann',a:5,t:.005}],
  h:'Ai prezzi \\((r, 1)\\) Ann vale \\(6r + 3\\) e spende due terzi nelle mele; Bob vale 6 e spende un terzo nelle mele. Le mele sono 6.',
  s:'Ann chiede \\(\\tfrac23(6r+3)/r = 4 + 2/r\\) mele, Bob \\(\\tfrac13 \\cdot 6/r = 2/r\\). Il mercato torna se \\(4 + 4/r = 6\\), cioè \\(r = 2\\). Ann tiene 5 mele e Bob ne compra una. Controllo sulle banane: Ann ne chiede \\(\\tfrac13 \\cdot 15 = 5\\), Bob \\(\\tfrac23 \\cdot 6 = 4\\), in tutto 9, quante ce ne sono.'});

/* ===== Lezione 11: dall'albero alla matrice ===== */
LAB[11]=function(){
  const h=$('#lab11');if(!h)return;
  const MAXE=2;
  const win=sfida(h,'matrice','riempi la forma normale di tre giochi, con al più due errori per albero');
  const it=(t,c)=>'<i class="'+(c||'')+'" style="font-family:var(--serif)">'+t+'</i>';
  const pr=(i,j,R,C)=>'('+it(R[i],'k-pink')+', '+it(C[j],'k-blue')+')';
  const TR=[{t:'il gioco dei prezzi sequenziale',W:300,H:226,ps:13,
      nodes:[{id:'r',x:150,y:34,p:'1'},{id:'a',x:75,y:112,p:'2',lx:-14,ly:-4},{id:'b',x:225,y:112,p:'2',lx:14,ly:-4},
        {id:'aa',x:38,y:188,pay:[1,1]},{id:'ab',x:112,y:188,pay:[0,2]},{id:'ba',x:188,y:188,pay:[2,0]},{id:'bb',x:262,y:188,pay:[0.5,0.5]}],
      edges:[['r','a','H',-9],['r','b','L',9],['a','aa','H',-9],['a','ab','L',9],['b','ba','H′',-9],['b','bb','L′',9]],infos:[],
      R:['H','L'],C:['HH′','HL′','LH′','LL′'],path:(i,j)=>{const s2=[['H','H'],['H','L'],['L','H'],['L','L']][j];return i===0?['r','a',s2[0]==='H'?'aa':'ab']:['r','b',s2[1]==='H'?'ba':'bb']}},
    {t:'il gioco con tre decisioni',W:400,H:200,lift:true,
      nodes:[{id:'r',x:50,y:70,p:'1'},{id:'o1',x:50,y:150,pay:[2,2]},{id:'n2',x:180,y:70,p:'2'},{id:'o2',x:180,y:150,pay:[1,3]},
        {id:'n3',x:310,y:70,p:'1'},{id:'a',x:270,y:150,pay:[4,2]},{id:'b',x:350,y:150,pay:[3,4]}],
      edges:[['r','o1','O'],['r','n2','I'],['n2','o2','O'],['n2','n3','I'],['n3','a','A',-9],['n3','b','B',9]],infos:[],
      R:['OA','OB','IA','IB'],C:['O','I'],path:(i,j)=>i<2?['r','o1']:j===0?['r','n2','o2']:['r','n2','n3',i===2?'a':'b']},
    {t:'un gioco nuovo, con un insieme di informazione con due nodi',W:380,H:276,
      nodes:[{id:'r',x:200,y:34,p:'1'},{id:'u',x:110,y:104,p:'2',lx:-14,ly:-4},{id:'d',x:290,y:104,p:'2',lx:14,ly:-4},
        {id:'n3',x:60,y:174,p:'1',lx:-14,ly:-4},{id:'ur',x:160,y:174,pay:[1,2]},{id:'dl',x:250,y:174,pay:[2,2]},{id:'dr',x:330,y:174,pay:[0,3]},
        {id:'ula',x:28,y:240,pay:[3,1]},{id:'ulb',x:92,y:240,pay:[0,0]}],
      edges:[['r','u','U',-9],['r','d','D',9],['u','n3','l',-9],['u','ur','r',9],['d','dl','l',-9],['d','dr','r',9],['n3','ula','a',-9],['n3','ulb','b',9]],infos:[['u','d']],
      R:['Ua','Ub','Da','Db'],C:['l','r'],path:(i,j)=>i<2?(j===0?['r','u','n3',i===0?'ula':'ulb']:['r','u','ur']):['r','d',j===0?'dl':'dr']}];
  const host=el('div'),mat=el('div','labmat'),o=out(),row=el('div','ctl'),nx=btn('Prossimo albero'),redo=btn('Rifai questo albero');row.append(redo,nx);
  const info=el('div','pick');host.style.cssText='width:100%;max-width:30rem';
  h.append(info,legend([[P1C,'giocatore 1','box'],[P2C,'giocatore 2','box'],['#fff','insieme di informazione con più nodi','dash'],[YEL,'la partita del profilo scelto']]),host,mat,o,row);
  let k=0,T,fill,selc,err,tries,flash=null,done;
  const leafOf=(i,j)=>{const p=T.path(i,j);return p[p.length-1]};
  const story=(i,j)=>{const p=T.path(i,j),N={};T.nodes.forEach(n=>N[n.id]=n);
    return p.slice(0,-1).map((u,q)=>{const e=T.edges.find(e=>e[0]===u&&e[1]===p[q+1]);return 'il giocatore '+N[u].p+' sceglie '+it(e[2])}).join(', ')};
  function drawTree(){const N={};T.nodes.forEach(n=>N[n.id]=n);let s='';
    if(flash){const p=flash.path;for(let q=0;q+1<p.length;q++){const a=N[p[q]],b=N[p[q+1]];s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+YEL+'" stroke-width="5" stroke-linecap="round" opacity=".55"/>'}}
    let gt=gameTree({nodes:T.nodes,edges:T.edges,infos:T.infos,ps:T.ps});if(T.lift)gt=gt.replace(/(<text x="[\d.]+" y=")68(")/g,'$160$2');s+=gt;
    T.nodes.filter(n=>n.pay).forEach(n=>{const bad=flash&&flash.bad===n.id,good=flash&&flash.good===n.id;
      s+='<g data-leaf="'+n.id+'" style="cursor:pointer"><rect x="'+(n.x-28)+'" y="'+(n.y-12)+'" width="56" height="38" rx="7" fill="'+(bad?'rgba(252,98,85,.35)':good?'rgba(131,193,103,.3)':'rgba(255,255,255,.04)')+'" stroke="'+(bad?RED:good?GRN:'#444')+'"/>'+
        '<rect x="'+(n.x-4)+'" y="'+(n.y-4)+'" width="8" height="8" fill="#fff"/></g>'});
    host.innerHTML='<svg viewBox="0 0 '+T.W+' '+T.H+'" class="labseg" role="img" aria-label="Albero del gioco: tocca il nodo terminale a cui porta il profilo scelto">'+s+'</svg>'}
  function drawMat(){let t='<table><thead><tr><th></th>'+T.C.map(c=>'<th>'+it(c,'k-blue')+'</th>').join('')+'</tr></thead><tbody>';
    T.R.forEach((rw,i)=>{t+='<tr><th>'+it(rw,'k-pink')+'</th>';T.C.forEach((c,j)=>{const f=fill[i][j],on=selc&&selc[0]===i&&selc[1]===j;
      t+='<td><button type="button" class="btn" data-i="'+i+'" data-j="'+j+'" aria-pressed="'+on+'"'+(f||done?' disabled':'')+'>'+(f?'<span style="color:'+P1C+'">'+fmt(f[0])+'</span>, <span style="color:'+P2C+'">'+fmt(f[1])+'</span>':'?')+'</button></td>'});t+='</tr>'});
    mat.innerHTML=t+'</tbody></table>';renderMath(mat)}
  function draw(){info.innerHTML='Albero '+(k+1)+' di 3: '+T.t+'. Errori: '+err+' su '+MAXE+'.';drawTree();drawMat()}
  function start(){T=TR[k];fill=T.R.map(()=>T.C.map(()=>null));selc=null;err=0;tries=0;flash=null;done=false;nx.hidden=true;redo.hidden=true;
    o.innerHTML='Tocca una casella della matrice: è un profilo di strategie. Poi tocca nell\'albero il nodo terminale a cui porta quel profilo.';draw()}
  mat.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b||done)return;selc=[+b.dataset.i,+b.dataset.j];tries=0;flash=null;
    o.innerHTML='Profilo '+pr(selc[0],selc[1],T.R,T.C)+': parti dalla radice e, a ogni nodo, segui l\'azione che la strategia di chi muove prescrive lì. A quale nodo terminale arrivi?';draw()});
  host.addEventListener('click',e=>{const g=e.target.closest('g[data-leaf]');if(!g||done)return;
    if(!selc){o.innerHTML='Prima tocca una casella della matrice.';return}
    const [i,j]=selc,want=leafOf(i,j),N={};T.nodes.forEach(n=>N[n.id]=n);
    if(g.dataset.leaf===want){fill[i][j]=N[want].pay;flash={path:T.path(i,j),good:want};
      o.innerHTML=ok('Sì:')+' con '+pr(i,j,T.R,T.C)+' '+story(i,j)+'.';selc=null}
    else{err++;tries++;flash={bad:g.dataset.leaf,path:[]};
      if(tries>=2){fill[i][j]=N[want].pay;flash={path:T.path(i,j),good:want,bad:g.dataset.leaf};o.innerHTML=ko('No.')+' La partita era: '+story(i,j)+'.';selc=null}
      else o.innerHTML=ko('No:')+' quella partita non è '+pr(i,j,T.R,T.C)+'. Ricorda che la strategia di un giocatore dice che cosa fa in ogni suo insieme di informazione: segui solo le azioni del profilo.'}
    if(fill.every(rw=>rw.every(f=>f))){done=true;
      if(err<=MAXE){o.innerHTML+=' '+ok('Matrice completa.')+(k===1?' Le righe '+it('OA','k-pink')+' e '+it('OB','k-pink')+' sono uguali: uscendo subito, la seconda scelta non conta, ma il piano deve dirla lo stesso.':k===2?' Anche qui due righe uguali, '+it('Da','k-pink')+' e '+it('Db','k-pink')+'.':'');
        if(k===TR.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo albero';nx.hidden=false}
      else{o.innerHTML+=' Matrice completa, ma con '+err+' errori: rifai questo albero.';redo.hidden=false}}
    draw()});
  nx.onclick=()=>{k=(k+1)%TR.length;start()};redo.onclick=start;
  start();
};
EX['11a']=()=>({q:'Nel gioco dei prezzi sequenziale le imprese hanno tre prezzi invece di due: alto, medio e basso. L\'impresa 2 vede la scelta dell\'impresa 1. Quante strategie ha l\'impresa 2? E quante celle ha la forma normale?',
  f:[{l:'strategie dell\'impresa 2',a:27,t:0},{l:'celle della matrice',a:81,t:0}],
  h:'L\'impresa 2 ha un insieme di informazione per ogni prezzo che può osservare, e in ciascuno sceglie fra tre prezzi.',
  s:'Tre insiemi di informazione, tre azioni in ciascuno: \\(3^3 = 27\\) strategie, una per ogni modo di rispondere ai tre prezzi possibili. L\'impresa 1 ne ha 3, quindi le celle sono \\(3 \\cdot 27 = 81\\).'});
EX['11b']=()=>({q:'Nel gioco dei prezzi sequenziale della lezione (payoff in milioni), quanto guadagna l\'impresa 1 con il profilo \\((L,\\ HL\')\\)? E quanto guadagna l\'impresa 2 con \\((H,\\ LH\')\\)?',
  f:[{l:'impresa 1, profilo (L, HL′)',a:.5,t:.001},{l:'impresa 2, profilo (H, LH′)',a:2,t:.001}],
  h:'La strategia dell\'impresa 2 si legge così: la prima lettera è la risposta a \\(H\\), la seconda la risposta a \\(L\\).',
  s:'Con \\((L, HL\')\\) l\'impresa 1 sceglie \\(L\\) e l\'impresa 2 risponde \\(L\'\\): prezzi bassi per entrambe, 0,5 ciascuna. Con \\((H, LH\')\\) l\'impresa 1 sceglie \\(H\\) e l\'impresa 2 risponde \\(L\\): prende tutto il mercato, 2 milioni.'});

/* ===== Lezione 12: il punto debole di tre avversari a sasso, carta, forbici ===== */
LAB[12]=function(){
  const h=$('#lab12');if(!h)return;
  const MAXT=2;
  const win=sfida(h,'rps','batti tre avversari: la miglior risposta alle loro abitudini, l\'ultima con una strategia mista');
  const A=['R','P','S'],NAME={R:'sasso',P:'carta',S:'forbici'},beat={R:'S',S:'P',P:'R'};
  const u=(i,j)=>i===j?0:beat[A[i]]===A[j]?1:-1;
  const OPP=[{c:[20,12,8],t:'Trova una miglior risposta alle sue abitudini.'},
    {c:[16,10,14],t:'Trova una miglior risposta. Attenzione: battere la mossa più frequente non basta sempre.'},
    {c:[18,6,12],t:'Qui due mosse rendono lo stesso. Trova una strategia mista, con almeno il 20% su ciascuna delle due, che sia comunque una miglior risposta.'}];
  OPP.forEach((p,q)=>{const r=rnd(1212+q),seq=[];p.c.forEach((n,i)=>{for(let k=0;k<n;k++)seq.push(A[i])});p.seq=shuffle(seq,r);p.n=seq.length;p.th=p.c.map(n=>n/p.n)});
  const Wd=360,Hd=300,TA=[40,262],TP=[180,30],TS=[320,262];
  const svg=svgEl(Wd,Hd,'labtri','Triangolo delle strategie miste: il punto dice con che probabilità giochi sasso, carta e forbici');
  const mis=el('div','pick'),hist=el('div','labhist'),o=out(),row=el('div','ctl'),go=btn('Gioca');go.classList.add('solid');const nx=btn('Prossimo avversario');row.append(go,nx);
  h.append(mis,hist,svg,row,o);
  const det=(TP[1]-TS[1])*(TA[0]-TS[0])+(TS[0]-TP[0])*(TA[1]-TS[1]);
  function bary(x,y){let l0=((TP[1]-TS[1])*(x-TS[0])+(TS[0]-TP[0])*(y-TS[1]))/det,l1=((TS[1]-TA[1])*(x-TS[0])+(TA[0]-TS[0])*(y-TS[1]))/det,l2=1-l0-l1;
    let v=[l0,l1,l2].map(z=>Math.max(0,z));const s=v[0]+v[1]+v[2];v=v.map(z=>z/s);
    const q=[Math.round(v[0]*20)/20,Math.round(v[1]*20)/20,0];q[2]=Math.round((1-q[0]-q[1])*20)/20;if(q[2]<0){q[1]=Math.round((q[1]+q[2])*20)/20;q[2]=0}return q}
  const xy=w=>[w[0]*TA[0]+w[1]*TP[0]+w[2]*TS[0],w[0]*TA[1]+w[1]*TP[1]+w[2]*TS[1]];
  let k=0,sig,tries,done,restart=false;
  const pure=p=>A.map((_,i)=>p.th.reduce((s,t,j)=>s+t*u(i,j),0));
  const pc=v=>Math.round(v*100)+'%';
  function draw(){const p=OPP[k],[px,py]=xy(sig);
    let s='<path d="M'+TA+'L'+TP+'L'+TS+'Z" fill="#0d1418" stroke="#555"/>';
    s+=tx(TP[0],TP[1]-12,'carta (P)',{s:14})+tx(TA[0]-14,TA[1]+26,'sasso (R)',{s:14,a:'start'})+tx(TS[0]+14,TS[1]+26,'forbici (S)',{s:14,a:'end'});
    s+='<circle cx="'+px+'" cy="'+py+'" r="10" fill="'+TEAL+'" stroke="#000" stroke-width="2" style="cursor:grab"/>';
    svg.innerHTML=s;
    mis.innerHTML='Avversario '+(k+1)+' di 3. '+p.t+' Tentativi: '+tries+' su '+MAXT+'.';
    hist.innerHTML='<div class="seq">'+p.seq.map(a=>'<i class="m'+a+'">'+a+'</i>').join('')+'</div><div>Le sue ultime '+p.n+' mani: sasso '+p.c[0]+' volte, carta '+p.c[1]+', forbici '+p.c[2]+'. La tua convinzione: le stesse proporzioni.</div>';
    go.disabled=done}
  function line(){return 'La tua strategia mista: sasso '+pc(sig[0])+', carta '+pc(sig[1])+', forbici '+pc(sig[2])+'.'}
  function start(){sig=[1/3,1/3,1/3].map(v=>Math.round(v*20)/20);sig[2]=Math.round((1-sig[0]-sig[1])*20)/20;tries=0;done=false;nx.hidden=true;draw();
    o.innerHTML=line()+' Trascina il punto e premi «Gioca»: vinci se il tuo payoff atteso, calcolato con le sue frequenze, è il più alto possibile.'}
  drag(svg,e=>{if(done)return;const [x,y]=svgPoint(svg,e,Wd,Hd);sig=bary(x,y);draw();o.innerHTML=line()});
  go.onclick=()=>{if(done)return;const p=OPP[k],pu=pure(p),best=Math.max(...pu),U=sig.reduce((s,v,i)=>s+v*pu[i],0);tries++;
    const why='Contro queste abitudini il sasso rende '+n2(pu[0])+', la carta '+n2(pu[1])+', le forbici '+n2(pu[2])+'.';
    let good=U>=best-1e-9;if(k===2)good=good&&sig[0]>=.2-1e-9&&sig[1]>=.2-1e-9;
    if(good){done=true;
      o.innerHTML=ok('Colpito:')+' payoff atteso '+n2(U)+', il massimo possibile. '+why+(k===1?' La mossa più frequente è il sasso, e la carta lo batte; ma la carta perde contro le forbici, che sono quasi altrettanto frequenti.':k===2?' Una strategia mista rende la media pesata delle sue mosse: è una miglior risposta solo se mette peso soltanto sulle mosse migliori.':'');
      if(k===OPP.length-1){win();nx.textContent='Ricomincia'}else nx.textContent='Prossimo avversario';nx.hidden=false}
    else if(tries>=MAXT){done=true;o.innerHTML=ko('Non è una miglior risposta.')+' Payoff atteso '+n2(U)+', ma si poteva arrivare a '+n2(best)+'. '+why+' Si ricomincia dal primo avversario.';restart=true;nx.textContent='Ricomincia';nx.hidden=false}
    else o.innerHTML=ko('Non ancora:')+' payoff atteso '+n2(U)+(k===2&&U>=best-1e-9?': rende il massimo, ma non è abbastanza mista.':'. Esiste una strategia che rende di più.')+' '+line();
    draw()};
  nx.onclick=()=>{k=restart?0:(k+1)%OPP.length;restart=false;start()};
  start();
};
EX['12a']=()=>({q:'Nella battaglia dei sessi (payoff \\((2, 1)\\) se entrambi scelgono \\(A\\), \\((1, 2)\\) se entrambi scelgono \\(B\\), \\((0, 0)\\) altrimenti) il giocatore 1 gioca \\(\\sig_1 = (0{,}4;\\ 0{,}6)\\) e crede \\(\\bel_{-1} = (0{,}25;\\ 0{,}75)\\), con le azioni nell\'ordine \\((A, B)\\). Quanto vale il suo payoff atteso? E quello del giocatore 2, se gioca proprio \\((0{,}25;\\ 0{,}75)\\) e crede che il giocatore 1 giochi \\((0{,}4;\\ 0{,}6)\\)?',
  f:[{l:'payoff atteso del giocatore 1',a:.65,t:.001},{l:'payoff atteso del giocatore 2',a:1,t:.001}],
  h:'Solo le celle \\((A, A)\\) e \\((B, B)\\) danno qualcosa. Il loro peso è il prodotto delle due probabilità.',
  s:'Giocatore 1: \\(0{,}4 \\cdot 0{,}25 \\cdot 2 + 0{,}6 \\cdot 0{,}75 \\cdot 1 = 0{,}2 + 0{,}45 = 0{,}65\\). Giocatore 2: \\(0{,}4 \\cdot 0{,}25 \\cdot 1 + 0{,}6 \\cdot 0{,}75 \\cdot 2 = 0{,}1 + 0{,}9 = 1\\).'});
EX['12b']=()=>({q:'Nel gioco «chi dice il numero più grande» (vince 1, perde \\(-1\\), parità 0) credi che l\'altro dica un numero a caso, uniforme fra 0 e 1. Quanto vale in media dire 0,8? E quale numero ti dà payoff atteso zero?',
  f:[{l:'payoff atteso dicendo 0,8',a:.6,t:.001},{l:'numero con payoff atteso zero',a:.5,t:.001}],
  h:'Chiediti con che probabilità l\'altro dice un numero più piccolo del tuo, e con quale uno più grande.',
  s:'Il payoff atteso di \\(x\\) è \\(x \\cdot 1 + (1-x)\\cdot(-1) = 2x - 1\\): con 0,8 vale 0,6, e vale zero con \\(x = 0{,}5\\). Con questa convinzione la miglior risposta è dire 1.'});
})();

INIT[1]=function(){
function analyse(items,pairs,ans){
  const n=items.length;
  const Rel=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));
  pairs.forEach(([i,j],k)=>{Rel[i][j]=ans[k]!=='<';Rel[j][i]=ans[k]!=='>';});
  let viol=null;
  for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)
    if(!viol&&Rel[x][y]&&Rel[y][z]&&!Rel[x][z])viol=[x,y,z];
  let levels=null;
  if(!viol){
    levels=[];let rem=items.map((_,i)=>i);
    while(rem.length){
      const m=rem.filter(x=>rem.every(y=>Rel[y][x]));
      if(!m.length)break;
      levels.push(m);rem=rem.filter(x=>!m.includes(x));
    }
  }
  const rel=(x,y)=>items[x]+(Rel[x][y]&&Rel[y][x]?' \\ind ':' \\spf ')+items[y];
  const rank=levels?levels.slice().reverse().map(l=>l.map(i=>items[i]).join(' \\ind ')).join(' \\spf '):'';
  return {viol,levels,rel,rank,items};
}
function questionnaire(root,items,init,render){
  const pairs=[];
  for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++)pairs.push([i,j]);
  const ans=init.slice();
  const rows=el('div','pairs'),o=out();root.append(rows,o);
  const segs=pairs.map(([i,j],k)=>{
    const row=el('div','pair');
    [['>','preferisco '+items[i]],['=','indifferente'],['<','preferisco '+items[j]]].forEach(([v,t])=>{
      const b=btn(t);b.dataset.v=v;b.onclick=()=>{ans[k]=v;upd()};row.append(b);
    });
    rows.append(row);return row;
  });
  function upd(){
    segs.forEach((s,k)=>s.querySelectorAll('button').forEach(b=>press(b,b.dataset.v===ans[k])));
    o.innerHTML=render(analyse(items,pairs,ans));
  }
  upd();
}
const violText=r=>{const [x,y,z]=r.viol;
  return '<span class="bad">Non è una relazione di preferenza.</span> Hai detto '+K(r.rel(x,y))+' e '+K(r.rel(y,z))+
    ', ma anche '+K(r.items[z]+' \\spf '+r.items[x])+': la transitività salta.'};

questionnaire($('#hero'),['a','b','c'],['>','<','>'],r=>
  r.viol?violText(r):'<span class="ok">È una relazione di preferenza.</span> L\'ordine è '+K(r.rank)+'.');

questionnaire($('#build'),['a','b','c','d'],['>','>','>','=','>','>'],r=>{
  if(r.viol)return violText(r)+' Senza transitività può non esserci nessuna minimale da cui partire.';
  const lv=r.levels.map((l,k)=>'<div class="lv"><b>'+l.map(i=>r.items[i]).join(', ')+'</b><i>u = '+(k+1)+'</i><small>M<sub>'+(k+1)+'</sub></small></div>')
    .join('<span class="lt" aria-hidden="true">≺</span>');
  return 'Preferenze: '+K(r.rank)+'<div class="levels">'+lv+'</div>';
});

/* Condorcet */
(function(){
  const root=$('#cond');
  const P=[['a','b','c'],['a','c','b'],['b','a','c'],['b','c','a'],['c','a','b'],['c','b','a']];
  const idx=[0,3,4];let mode='maj';
  const bM=btn('maggioranza'),bU=btn('unanimità');const top=group('Scegli la regola con cui unire i tre criteri',[bM,bU]);
  bM.onclick=()=>{mode='maj';upd()};bU.onclick=()=>{mode='una';upd()};
  const crit=[0,1,2].map(i=>{const b=btn('',true);b.setAttribute('aria-label','Cambia il criterio '+(i+1));
    b.onclick=()=>{idx[i]=(idx[i]+1)%6;upd()};return b});
  const crow=group('I tre criteri: tocca un criterio per passare all\'ordinamento successivo',crit);
  const svg=el('div');svg.style.cssText='width:100%;max-width:20rem';
  const o=out();root.append(top,crow,legend([[BLUE,'batte'],[GRAY,'coppia senza risposta','dash']]),svg,o);
  const pos={a:[160,42],b:[66,196],c:[254,196]};
  const cut=(p,q,r1,r2)=>{const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy);
    return [p[0]+dx/d*r1,p[1]+dy/d*r1,q[0]-dx/d*r2,q[1]-dy/d*r2].map(v=>v.toFixed(1))};
  function upd(){
    press(bM,mode==='maj');press(bU,mode==='una');
    crit.forEach((b,i)=>b.innerHTML=K(P[idx[i]].join(' \\spf_'+(i+1)+' ')));
    const above=(x,y)=>idx.filter(k=>P[k].indexOf(x)<P[k].indexOf(y)).length;
    const need=mode==='maj'?2:3;
    let lines='';const wins={a:0,b:0,c:0},beats=[],inc=[];
    [['a','b'],['b','c'],['a','c']].forEach(([x,y])=>{
      const n=above(x,y);let w=null,l=null;
      if(n>=need){w=x;l=y}else if(3-n>=need){w=y;l=x}
      if(w){wins[w]++;beats.push(w+' \\spf '+l);
        const s=cut(pos[w],pos[l],28,35);
        lines+='<line x1="'+s[0]+'" y1="'+s[1]+'" x2="'+s[2]+'" y2="'+s[3]+'" stroke="'+BLUE+'" stroke-width="3" marker-end="url(#arw)"/>';
      }else{inc.push(x+' e '+y);
        const s=cut(pos[x],pos[y],28,28);
        lines+='<line x1="'+s[0]+'" y1="'+s[1]+'" x2="'+s[2]+'" y2="'+s[3]+'" stroke="'+GRAY+'" stroke-width="2" stroke-dasharray="5 7"/>';
      }
    });
    const nodes=Object.keys(pos).map(k=>'<text x="'+pos[k][0]+'" y="'+(pos[k][1]+10)+'" text-anchor="middle" font-size="30" font-style="italic" style="font-family:var(--serif)">'+k+'</text>').join('');
    svg.innerHTML='<svg viewBox="0 0 320 240" role="img" aria-label="Confronti a coppie fra a, b e c"><defs><marker id="arw" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+BLUE+'"/></marker></defs>'+lines+nodes+'</svg>';
    const order=Object.keys(wins).sort((p,q)=>wins[q]-wins[p]).join(' \\spf ');
    if(mode==='maj'){
      const cyc=wins.a===1&&wins.b===1&&wins.c===1;
      o.innerHTML=cyc?'<span class="bad">Completa, ma non transitiva.</span> '+beats.map(K).join(', ')+': un ciclo.'
        :'<span class="ok">Completa e transitiva.</span> Ne esce '+K(order)+'.';
    }else{
      o.innerHTML=inc.length?'<span class="bad">Transitiva, ma non completa.</span> I criteri non sono unanimi su '+inc.join(', su ')+': quelle coppie restano senza risposta.'
        :'<span class="ok">Completa e transitiva.</span> I tre criteri coincidono: '+K(order)+'.';
    }
  }
  upd();
})();

/* Cinema: la ricetta «togli i peggiori» passo per passo */
(function(){
  const g=$('#seats'),o=$('#seatOut');let sel=null,selInfo=null,k=100;
  $('#cinemaLeg').append(legend([['rgba(255,255,0,.25)','utilità bassa','box'],[YEL,'utilità alta','box'],['#2a2a2a','non ancora tolto','box'],[PINK,'posto selezionato','dash']]));
  const seats=[];
  for(let r=1;r<=10;r++)for(let c=1;c<=10;c++){
    const u=10*r-c+1,b=el('button','seat');b.type='button';b.dataset.u=u;
    b.setAttribute('aria-label','Fila '+r+', colonna '+c);
    b.onclick=()=>{if(sel)press(sel,false);sel=b;selInfo=[r,c,u];press(b,true);pl.seek(DUR)};
    g.append(b);seats.push(b);if(r===7&&c===4){sel=b;selInfo=[r,c,u];press(b,true)}
  }
  function showSeat(r,c,u){
    o.innerHTML='Fila '+r+', colonna '+c+': '+K('\\uu = 10\\cdot'+r+' - '+c+' + 1 = '+u)+
      '. Lo preferisce ad altri <span class="num">'+(u-1)+'</span> posti; <span class="num">'+(100-u)+'</span> sono migliori.';
  }
  const DUR=20;
  function frame(t){
    k=Math.round(t/DUR*100);
    seats.forEach(b=>{const u=+b.dataset.u;
      if(u<=k){b.style.background='';b.style.setProperty('--a',(0.08+0.92*u/100).toFixed(3))}else b.style.background='#2a2a2a';
      b.style.boxShadow=(u===k&&k<100)?'0 0 0 2px #fff':''});
    if(k>=100)showSeat.apply(null,selInfo);
    else if(k===0)o.innerHTML='All\'inizio nessun posto ha ancora un numero. La ricetta cerca il posto peggiore di tutti: prima fila, il più lontano dall\'uscita.';
    else{const r=Math.ceil(k/10),c=10*r-k+1;
      o.innerHTML='Passo <span class="num">'+k+'</span> di 100. Fra i posti rimasti il peggiore è quello in fila '+r+', colonna '+c+': viene tolto e riceve '+K('\\uu = '+k)+'.'}
  }
  const pl=player($('#cinemaPlay'),DUR,frame);pl.seek(DUR);
})();

/* Lessicografiche sul quadrato */
(function(){
  const svg=$('#sq'),s1=$('#z1'),s2=$('#z2');
  $('#sqLeg').append(legend([[BLUE,'preferite a z','box'],['#fff','escluse (stessa prima coordinata, più in basso)','dash']]));
  const X=v=>40+280*v,Y=v=>300-280*v;
  function draw(){
    const a=+s1.value,b=+s2.value,x=X(a),y=Y(b);
    $('#z1v').textContent=fmt(a);$('#z2v').textContent=fmt(b);
    svg.innerHTML=
      '<rect x="'+x+'" y="20" width="'+(320-x)+'" height="280" fill="'+BLUE+'" fill-opacity=".3"/>'+
      '<rect x="40" y="20" width="280" height="280" fill="none" stroke="'+GRAY+'" stroke-width="1.5"/>'+
      '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="20" stroke="'+BLUE+'" stroke-width="3.5"/>'+
      '<line x1="'+x+'" y1="300" x2="'+x+'" y2="'+y+'" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 6"/>'+
      '<circle cx="'+x+'" cy="'+y+'" r="7" fill="#fff"/>'+
      '<text x="'+(x+(a>.8?-14:14))+'" y="'+(y+(b<.12?-10:22))+'" font-size="18" font-style="italic" text-anchor="'+(a>.8?'end':'start')+'" style="font-family:var(--serif)">z</text>'+
      '<text class="g" x="40" y="322" font-size="14" text-anchor="middle">0</text>'+
      '<text class="g" x="320" y="322" font-size="14" text-anchor="middle">1</text>'+
      '<text class="g" x="30" y="26" font-size="14" text-anchor="end">1</text>'+
      '<text class="g" x="180" y="334" font-size="14" text-anchor="middle">prima coordinata x₁</text>'+
      '<text class="g" x="14" y="160" font-size="14" text-anchor="middle" transform="rotate(-90 14 160)">seconda coordinata x₂</text>';
  }
  drag(svg,e=>{const [px,py]=svgPoint(svg,e,340,340);
    s1.value=Math.min(1,Math.max(0,(px-40)/280)).toFixed(2);
    s2.value=Math.min(1,Math.max(0,(300-py)/280)).toFixed(2);draw()});
  s1.oninput=draw;s2.oninput=draw;draw();
})();

/* Trasformazioni dell'utilità */
(function(){
  const U={a:5,b:-1,c:-1,d:-17},names=Object.keys(U);
  const F=[
    {t:'3\\uu-7',f:u=>3*u-7,inc:true},{t:'\\uu^3',f:u=>u*u*u,inc:true},{t:'e^{\\uu/5}',f:u=>Math.exp(u/5),inc:true},
    {t:'-\\uu',f:u=>-u,inc:false},{t:'\\uu^2',f:u=>u*u,inc:false}
  ];
  $('#trLeg').append(legend([[YEL,'valore di un\'alternativa','dot'],[YEL,'stessa alternativa prima e dopo']]));
  let cur=0;const bs=F.map((o,i)=>{const b=btn(K('f(\\uu)='+o.t),true);b.onclick=()=>{cur=i;draw()};$('#fbtns').append(b);return b});
  const order=v=>{const vals=[...new Set(names.map(n=>v[n]))].sort((p,q)=>q-p);
    return vals.map(x=>names.filter(n=>v[n]===x).join(' \\ind ')).join(' \\spf ')};
  function axis(v,y,below){
    const vs=names.map(n=>v[n]),mn=Math.min(...vs),mx=Math.max(...vs);
    const X=x=>70+(mx===mn?.5:(x-mn)/(mx-mn))*500;
    const groups=[...new Set(vs)].sort((p,q)=>p-q);
    let s='<line x1="70" y1="'+y+'" x2="570" y2="'+y+'" stroke="'+GRAY+'" stroke-width="1.5"/>';
    groups.forEach((g,i)=>{
      const ty=below?y+26+(i%2)*19:y-14-(i%2)*19;
      s+='<circle cx="'+X(g)+'" cy="'+y+'" r="6" fill="'+YEL+'"/>'+
        '<text x="'+X(g)+'" y="'+ty+'" font-size="16" text-anchor="middle"><tspan font-style="italic" style="font-family:var(--serif)">'+
        names.filter(n=>v[n]===g).join(', ')+'</tspan><tspan class="g" dx="7" font-size="14">'+fmt(g)+'</tspan></text>';
    });
    return {s,X};
  }
  function draw(){
    bs.forEach((b,i)=>press(b,i===cur));
    const W={};names.forEach(n=>W[n]=F[cur].f(U[n]));
    const A=axis(U,62,false),B=axis(W,150,true);
    let l='';names.forEach(n=>{l+='<line x1="'+A.X(U[n])+'" y1="62" x2="'+B.X(W[n])+'" y2="150" stroke="'+YEL+'" stroke-opacity=".45" stroke-width="1.5"/>'});
    $('#tr').innerHTML='<text x="28" y="68" font-size="19" font-style="italic" fill="'+YEL+'" style="fill:'+YEL+';font-family:var(--serif)">u</text><text x="26" y="156" font-size="19" font-style="italic" style="fill:'+YEL+';font-family:var(--serif)">w</text>'+l+A.s+B.s;
    const same=names.every(p=>names.every(q=>Math.sign(W[p]-W[q])===Math.sign(U[p]-U[q])));
    $('#trOut').innerHTML=same
      ?'<span class="ok">'+(F[cur].inc?'Crescente.':'Stesso ordine.')+'</span> L\'ordine resta '+K(order(W))+': '+K('\\ww')+' rappresenta le stesse preferenze.'
      :'<span class="bad">Non crescente.</span> La garanzia cade, e qui l\'ordine diventa '+K(order(W))+': '+K('\\ww')+' descrive preferenze diverse.';
  }
  draw();
})();

/* Relazione come tabella di sì e di no */
(function(){
  const root=$('#relgrid'),N=['a','b','c'];
  const Rl=[[1,1,0],[0,1,0],[0,0,1]];
  const pre=[['mancano risposte',[[1,1,0],[0,1,0],[0,0,1]]],['gira in tondo',[[1,1,0],[0,1,1],[1,0,1]]],['preferenza',[[1,1,1],[0,1,1],[0,1,1]]]];
  const pb=pre.map(([t,m])=>{const b=btn(t);b.onclick=()=>{m.forEach((r,i)=>r.forEach((v,j)=>Rl[i][j]=v));upd()};return b});
  const g=el('div','grid3'),o=out();
  root.append(group('Carica un esempio, poi modifica le caselle',pb),legend([[BLUE,'sì: la riga vale almeno quanto la colonna','box'],['#333','no','box']]),g,o);
  g.append(el('span','',''));N.forEach(n=>g.append(el('span','hd',n)));
  const cells=[];
  N.forEach((n,i)=>{g.append(el('span','hd',n));cells.push(N.map((m,j)=>{const b=el('button','btn');b.type='button';
    if(i===j)b.disabled=true;else b.onclick=()=>{Rl[i][j]=1-Rl[i][j];upd()};g.append(b);return b}))});
  function upd(){
    N.forEach((n,i)=>N.forEach((m,j)=>{const b=cells[i][j];b.className='btn '+(Rl[i][j]?'yes':'no');b.textContent=Rl[i][j]?'sì':'no';
      b.setAttribute('aria-label',n+' almeno quanto '+m+': '+(Rl[i][j]?'sì':'no'))}));
    let miss=null,viol=null;
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(!miss&&!Rl[i][j]&&!Rl[j][i])miss=[i,j];
    for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<3;z++)if(!viol&&x!==y&&y!==z&&Rl[x][y]&&Rl[y][z]&&!Rl[x][z])viol=[x,y,z];
    let h=miss?'<span class="bad">Non completa:</span> fra '+K(N[miss[0]])+' e '+K(N[miss[1]])+' non c\'è nessun sì.'
              :'<span class="ok">Completa:</span> ogni coppia ha almeno un sì.';
    h+='<br>'+(viol?'<span class="bad">Non transitiva:</span> '+K(N[viol[0]]+' \\pf '+N[viol[1]])+' e '+K(N[viol[1]]+' \\pf '+N[viol[2]])+', ma non '+K(N[viol[0]]+' \\pf '+N[viol[2]])+'.'
              :'<span class="ok">Transitiva:</span> i sì si incastrano.');
    if(!miss&&!viol){const sc=N.map((_,i)=>Rl[i].reduce((p,q)=>p+q,0)),ord=[0,1,2].sort((p,q)=>sc[q]-sc[p]);
      let t=N[ord[0]];for(let k=1;k<3;k++)t+=(Rl[ord[k]][ord[k-1]]?' \\ind ':' \\spf ')+N[ord[k]];
      h+='<br>È una relazione di preferenza: '+K(t)+'.'}
    o.innerHTML=h;
  }
  upd();
})();

/* Scala di Mohs: dieci minerali in ordine, nessuna distanza */
(function(){
  const root=$('#mohs'),M=['talco','gesso','calcite','fluorite','apatite','ortoclasio','quarzo','topazio','corindone','diamante'],X=k=>40+k*64,W=656;
  let s='<defs>'+arrowDef('moA',GRAY)+'</defs><line x1="'+X(0)+'" y1="50" x2="'+X(9)+'" y2="50" stroke="#555" stroke-width="2"/>';
  M.forEach((m,k)=>{s+='<circle cx="'+X(k)+'" cy="50" r="15" fill="#000" stroke="'+YEL+'" stroke-width="2"/>'+tx(X(k),56,k+1,{s:16,f:YEL})+tx(X(k),k%2?104:86,m,{s:13,f:'#e6e6e6'})+(k%2?'<line x1="'+X(k)+'" y1="68" x2="'+X(k)+'" y2="90" stroke="#555"/>':'')});
  s+='<line x1="'+X(2.5)+'" y1="16" x2="'+X(6.5)+'" y2="16" stroke="'+GRAY+'" stroke-width="1.6" marker-end="url(#moA)"/>'+tx(X(1.2),21,'più tenero',{s:13,f:GRAY})+tx(X(7.8),21,'più duro',{s:13,f:GRAY});
  svgBox(root,W,114,s,'Scala di Mohs: talco 1, gesso 2, calcite 3, fluorite 4, apatite 5, ortoclasio 6, quarzo 7, topazio 8, corindone 9, diamante 10','38rem');
})();
};
QZ['1b']=()=>[
 {q:'Una relazione completa è per forza riflessiva?',
  o:['Sì: basta applicare la completezza alla coppia '+K('(x,x)'),'No: la completezza riguarda solo coppie di alternative diverse','Solo se è anche transitiva','Solo se l\'insieme è finito'],a:0,
  e:'La completezza vale per ogni '+K('x')+' e '+K('y')+', anche uguali: con '+K('y=x')+' dice «'+K('x \\pf x')+' oppure '+K('x \\pf x')+'», cioè '+K('x \\pf x')+'.',
  h:'Nella definizione di completezza, '+K('x')+' e '+K('y')+' devono essere diversi?'}
];
QZ['1a']=()=>[
 {q:'Una persona ha una relazione di preferenza e ti dice '+K('a \\spf b')+' e '+K('b \\ind c')+'. Che cosa puoi concludere su '+K('a')+' e '+K('c')+'?',
  o:[K('a \\spf c'),K('a \\ind c'),K('c \\spf a'),'Niente: dipende dalla persona'],a:0,
  e:'Per transitività '+K('a \\pf c')+'. Se valesse anche '+K('c \\pf a')+', da '+K('b \\pf c')+' seguirebbe '+K('b \\pf a')+', contro '+K('a \\spf b')+'.',
  h:'Usa la transitività due volte: una per ottenere '+K('a \\pf c')+', una per escludere '+K('c \\pf a')+'.'}
];
QZ['1']=()=>[
 {q:'Quali due proprietà definiscono una relazione di preferenza?',
  o:['Riflessività e simmetria','Completezza e transitività','Transitività e antisimmetria','Completezza e simmetria'],a:1,
  e:'Completa: ogni coppia è confrontabile. Transitiva: i confronti si incastrano.',h:'Pensa alle due richieste fatte alle risposte del questionario.'},
 {q:'Tre criteri senza pareggi, aggregati a maggioranza. La relazione che ne esce è…',
  o:['sempre completa e transitiva','sempre transitiva, ma non necessariamente completa','sempre completa, ma non necessariamente transitiva','né completa né transitiva'],a:2,
  e:'Su ogni coppia almeno due criteri su tre sono d\'accordo, quindi è completa. Il paradosso di Condorcet mostra che può girare in tondo.',h:'Torna alla figura di Condorcet e guarda che cosa manca con ciascuna regola.'},
 {q:K('\\uu')+' rappresenta '+K('\\pf')+'. Quale di queste funzioni la rappresenta di sicuro?',
  o:[K('\\ww = -\\uu'),K('\\ww = \\uu^2'),K('\\ww = 3\\uu - 7'),K('\\ww = |\\uu|')],a:2,
  e:K('3\\uu-7')+' è una funzione crescente di '+K('\\uu')+', quindi conserva l\'ordine.',h:'Serve una trasformazione crescente.'},
 {q:'Nel cinema del libro, 40 file per 50 colonne, quanto vale l\'utilità del posto in fila 2, colonna 50?',
  o:['2','50','51','99'],a:2,
  e:K('\\uu = 50\\cdot 2 - 50 + 1 = 51')+': è il primo posto della seconda fila a essere tolto, subito dopo i 50 della prima.',h:'Applica '+K('\\uu(x) = 50\\,r(x) - c(x) + 1')+' con '+K('r=2')+' e '+K('c=50')+'.'},
 {q:'Le preferenze lessicografiche sul quadrato unitario…',
  o:['non sono complete','non sono transitive','sono una relazione di preferenza, ma nessuna funzione di utilità le rappresenta','sono rappresentate da '+K('\\uu(x_1,x_2)=x_1+x_2')],a:2,
  e:'Sono complete e transitive. Ma servirebbe un intervallo di numeri separato per ogni valore di '+K('x_1')+', e non ce ne sono abbastanza.',h:'Completezza e transitività qui valgono: il problema è un altro.'}
];


INIT[2]=function(){
(function(){
  const root=$('#choice');
  const probs=[['a','b'],['a','c'],['b','c'],['a','b','c']];
  let ch=['a','a','b','a'];
  const set=p=>'\\{'+p.join(',')+'\\}';
  const pre=group('Carica un esempio',[['primo: razionale',['a','a','b','a']],['secondo: vincitore battuto',['b','a','b','a']],['terzo: ciclo',['a','c','b','a']]].map(([t,v])=>{
    const b=btn(t);b.onclick=()=>{ch=v.slice();upd()};return b}));
  const rows=el('div','pairs');root.append(pre,el('div','pick','Oppure decidi tu la scelta da ogni insieme'),rows);
  const segs=probs.map((p,k)=>{
    const row=el('div','pair');row.append(el('span','lab',K('\\cf('+set(p)+')=')));
    p.forEach(x=>{const b=btn(K(x),true);b.dataset.x=x;b.style.minWidth='2.8rem';
      b.setAttribute('aria-label','Da '+p.join(', ')+' sceglie '+x);
      b.onclick=()=>{ch[k]=x;upd()};row.append(b)});
    rows.append(row);return row;
  });
  const o=out();root.append(o);
  const perms=[['a','b','c'],['a','c','b'],['b','a','c'],['b','c','a'],['c','a','b'],['c','b','a']];
  function upd(){
    segs.forEach((r,k)=>r.querySelectorAll('button').forEach(b=>press(b,b.dataset.x===ch[k])));
    const ok=perms.find(p=>probs.every((A,k)=>p.find(x=>A.includes(x))===ch[k]));
    if(ok){o.innerHTML='<span class="ok">Razionalizzabile.</span> Si comporta come se massimizzasse '+K(ok.join(' \\spf '))+'.';return}
    const top=ch[3];let msg='';
    probs.slice(0,3).forEach((B,k)=>{if(!msg&&B.includes(top)&&ch[k]!==top)
      msg='Da '+K(set(probs[3]))+' sceglie '+K(top)+', che sta anche in '+K(set(B))+'; ma da lì sceglie '+K(ch[k])+'.'});
    o.innerHTML='<span class="bad">Non razionalizzabile.</span> '+msg+' È una violazione della proprietà α.';
  }
  upd();
})();

/* Mediana */
(function(){
  const root=$('#median');let on=[true,true,true,true,true];
  const pre=group('Carica un insieme di alternative disponibili',[['tutte e cinque',[1,1,1,1,1]],['solo a₃, a₄, a₅',[0,0,1,1,1]]].map(([t,v])=>{const b=btn(t);b.onclick=()=>{on=v.map(Boolean);upd()};return b}));
  const svg=el('div');svg.style.cssText='width:100%;max-width:32rem;cursor:pointer';
  const o=out();root.append(pre,legend([[GRN,'disponibile','dot'],[GRAY,'tolta','dot'],[PINK,'scelta: la mediana']]),svg,o);
  const X=i=>70+i*100;
  function upd(){
    const av=on.map((v,i)=>v?i:-1).filter(i=>i>=0),pick=av[Math.floor((av.length-1)/2)];
    let s='<line x1="30" y1="50" x2="510" y2="50" stroke="'+GRAY+'" stroke-width="2"/>';
    on.forEach((v,i)=>{
      s+='<g data-i="'+i+'" tabindex="0" role="button" aria-pressed="'+v+'" aria-label="Alternativa a'+(i+1)+(v?', disponibile':', non disponibile')+'" style="cursor:pointer">'+
        '<rect x="'+(X(i)-45)+'" y="5" width="90" height="100" fill="transparent"/>'+
        (i===pick?'<circle cx="'+X(i)+'" cy="50" r="19" fill="none" stroke="'+PINK+'" stroke-width="3.5"/>':'')+
        '<circle cx="'+X(i)+'" cy="50" r="10" fill="'+(v?GRN:'#000')+'" stroke="'+(v?GRN:GRAY)+'" stroke-width="2"/>'+
        '<text x="'+X(i)+'" y="98" text-anchor="middle" font-size="20" font-style="italic" style="font-family:var(--serif);'+(v?'':'fill:'+GRAY)+'">a<tspan font-size="14" dy="5">'+(i+1)+'</tspan></text></g>';
    });
    svg.innerHTML='<svg viewBox="0 0 540 112" role="group" aria-label="Alternative da a1 ad a5: tocca per togliere o rimettere">'+s+'</svg>';
    svg.querySelectorAll('g').forEach(g=>{const t=()=>{const i=+g.dataset.i;if(on[i]&&on.filter(Boolean).length===1)return;on[i]=!on[i];upd()};
      g.onclick=t;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});
    let t='Sceglie '+K('a_'+(pick+1))+', la mediana di '+av.length+(av.length===1?' alternativa':' alternative')+
      (av.length%2===0?' (la più a sinistra delle due centrali)':'')+'.';
    if(on[2]&&pick!==2)t+=' <span class="bad">Violazione della proprietà α:</span> da tutte e cinque sceglieva '+K('a_3')+', che è ancora disponibile.';
    else if(av.length<5)t+=' Nessuna violazione rispetto alla scelta dall\'insieme completo.';
    o.innerHTML=t;
  }
  upd();
})();

/* Satisficing */
(function(){
  const names=['a','b','c','d'],v=[-1,-2,1,3];let on=[true,true,true,true];
  const sl=$('#vstar'),svg=$('#sat'),o=$('#satOut'),row=$('#satAvail');
  const bs=names.map((n,i)=>{const b=btn(K(n),true);b.style.minWidth='2.8rem';b.setAttribute('aria-label','Candidato '+n);
    b.onclick=()=>{if(on[i]&&on.filter(Boolean).length===1)return;on[i]=!on[i];draw()};row.append(b);return b});
  $('#satLeg').append(legend([[YEL,'soddisfacente','box'],['#5a5a5a','insoddisfacente','box'],[PINK,'scelta'],[ORG,'livello di aspirazione','dash']]));
  const Y=x=>24+(4.5-x)/8*200,cx=i=>140+i*120;
  function draw(){
    const t=+sl.value;$('#vstarv').textContent=fmt(t);
    bs.forEach((b,i)=>press(b,on[i]));
    const av=names.map((_,i)=>i).filter(i=>on[i]);
    let pick=av.find(i=>v[i]>=t);if(pick===undefined)pick=av[av.length-1];
    let s='';
    [-2,0,2,4].forEach(g=>{s+='<text class="g" x="58" y="'+(Y(g)+5)+'" font-size="14" text-anchor="end">'+fmt(g)+'</text>'});
    s+='<text class="g" x="16" y="'+Y(1)+'" font-size="14" text-anchor="middle" transform="rotate(-90 16 '+Y(1)+')">valutazione v</text>';
    names.forEach((n,i)=>{
      const y0=Y(0),y1=Y(v[i]),sat=v[i]>=t,op=on[i]?1:.2;
      s+='<g opacity="'+op+'"><rect x="'+(cx(i)-34)+'" y="'+Math.min(y0,y1)+'" width="68" height="'+Math.abs(y1-y0)+'" fill="'+(sat?YEL:'#5a5a5a')+'"'+
        (i===pick?' stroke="'+PINK+'" stroke-width="4"':'')+'/>'+
        '<text x="'+cx(i)+'" y="'+(v[i]>=0?y1-10:y1+21)+'" font-size="15" text-anchor="middle">'+fmt(v[i])+'</text>'+
        '<text x="'+cx(i)+'" y="250" font-size="21" text-anchor="middle" font-style="italic" style="font-family:var(--serif)">'+n+'</text></g>';
      if(i===pick)s+='<text x="'+cx(i)+'" y="268" font-size="14" text-anchor="middle" style="fill:'+PINK+'">scelta</text>';
    });
    s+='<line x1="70" y1="'+Y(0)+'" x2="590" y2="'+Y(0)+'" stroke="#fff" stroke-width="1.5"/>'+
       '<line x1="70" y1="'+Y(t)+'" x2="590" y2="'+Y(t)+'" stroke="'+ORG+'" stroke-width="2.5" stroke-dasharray="8 6"/>'+
       '<text x="598" y="'+(Y(t)+6)+'" font-size="18" font-style="italic" style="fill:'+ORG+';font-family:var(--serif)">v*</text>';
    svg.innerHTML=s;
    const idx=names.map((_,i)=>i),satL=idx.filter(i=>v[i]>=t),unL=idx.filter(i=>v[i]<t).reverse();
    const pref=satL.concat(unL).map(i=>names[i]).join(' \\spf ');
    const why=av.some(i=>v[i]>=t)?'è il primo disponibile con '+K('\\vv \\ge \\vs'):'nessun disponibile raggiunge '+K('\\vs')+', quindi è l\'ultimo esaminato';
    o.innerHTML='Sceglie '+K(names[pick])+': '+why+'.<br>Preferenza che razionalizza: '+K(pref);
  }
  sl.oninput=draw;draw();
})();

/* Pompa di denaro: il ciclo degli scambi, leggibile a colpo d'occhio */
(function(){
  const root=$('#pump'),P={a:[320,74],c:[492,300],b:[148,300]},r=36;
  const cut=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy);return [p[0]+dx/d*(r+8),p[1]+dy/d*(r+8),q[0]-dx/d*(r+16),q[1]-dy/d*(r+16)].map(v=>v.toFixed(1))};
  const arrow=(x,y)=>{const s=cut(P[x],P[y]);return '<line x1="'+s[0]+'" y1="'+s[1]+'" x2="'+s[2]+'" y2="'+s[3]+'" stroke="'+PINK+'" stroke-width="3.5" marker-end="url(#pmp)"/>'};
  const it=t=>'<tspan font-style="italic" style="font-family:var(--serif)">'+t+'</tspan>';
  const lab=(x,y,anc,x1,x2,to)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anc+'" font-size="16">da {'+it(x1)+', '+it(x2)+'} sceglie '+it(to)+'</text>'+
    '<text x="'+x+'" y="'+(y+24)+'" text-anchor="'+anc+'" font-size="17" font-weight="500" style="fill:'+RED+'">paga 1 $</text>';
  let s='<defs><marker id="pmp" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+PINK+'"/></marker></defs>';
  s+=arrow('a','c')+arrow('c','b')+arrow('b','a');
  Object.keys(P).forEach(k=>{s+='<circle cx="'+P[k][0]+'" cy="'+P[k][1]+'" r="'+r+'" fill="#000" stroke="'+(k==='a'?'#fff':GRAY)+'" stroke-width="'+(k==='a'?3:2)+'"/>'+
    '<text x="'+P[k][0]+'" y="'+(P[k][1]+10)+'" text-anchor="middle" font-size="30" font-style="italic" style="font-family:var(--serif)">'+k+'</text>'});
  s+='<text class="g" x="320" y="22" text-anchor="middle" font-size="14">parte da qui</text>';
  s+=lab(446,170,'start','a','c','c')+lab(320,372,'middle','b','c','b')+lab(194,170,'end','a','b','a');
  s+='<text class="g" x="320" y="222" text-anchor="middle" font-size="15">un giro completo</text>'+
     '<text x="320" y="262" text-anchor="middle" font-size="34" font-weight="500" style="fill:'+RED+'">−3 $</text>';
  const svg=el('div');svg.style.cssText='width:100%;max-width:36rem';
  svg.innerHTML='<svg viewBox="0 0 640 410" role="img" aria-label="Ciclo della pompa di denaro: da a passa a c, da c a b, da b di nuovo ad a, pagando un dollaro a ogni scambio">'+s+'</svg>';
  root.append(legend([[PINK,'scambio accettato'],[RED,'quanto paga a ogni scambio','box']]),svg);
})();
};
QZ['2a']=()=>[
 {q:'Perché nessuna preferenza sui quattro piatti (salmone, bistecca, lumache, cosce di rana) razionalizza il cliente?',
  o:['Perché detesta lumache e cosce di rana','Perché i prezzi dei piatti sono diversi','Perché servirebbe salmone sopra bistecca e, insieme, bistecca sopra salmone','Perché non conosce la città'],a:2,
  e:'Dalla coppia sceglie il salmone, dal menu completo la bistecca: le due scelte chiedono ordini opposti.',h:'Confronta la scelta dal menu corto con quella dal menu lungo.'}
];
QZ['2c']=()=>[
 {q:'Le slide chiedono: un trader convinto che '+K('2+3=6')+' può sopravvivere a lungo sul mercato?',
  o:['Sì: un errore di calcolo non c\'entra con le preferenze','No: chi se ne accorge può guadagnare a sue spese quante volte vuole','Sì, purché le sue scelte soddisfino la completezza','Dipende dalla sua avversione al rischio'],a:1,
  e:'È la logica della pompa di denaro: basta vendergli, separati, due e tre oggetti al prezzo che lui ritiene giusto per sei, e ripetere. Un\'incoerenza sistematica è un\'occasione di guadagno per gli altri. Le slide lasciano la domanda aperta: questa è la risposta che suggerisce l\'argomento.',
  h:'Pensa a che cosa gli proporresti tu, sapendo come fa i conti.'}
];
QZ['2b']=()=>[
 {q:'Le alternative sono '+K('a, b, c, d')+' e '+K('\\cf(\\{a,b,c,d\\}) = b')+'. Se la funzione di scelta soddisfa la proprietà α, quale di queste scelte è obbligata?',
  o:[K('\\cf(\\{a,b\\}) = b'),K('\\cf(\\{a,c,d\\}) = a'),K('\\cf(\\{c,d\\}) = c'),'Nessuna: la proprietà α riguarda solo l\'insieme completo'],a:0,
  e:K('b')+' è scelto dall\'insieme grande e sta ancora in '+K('\\{a,b\\}')+': deve essere scelto anche da lì. Sugli insiemi senza '+K('b')+' la proprietà, da questa sola informazione, non dice nulla.',
  h:'La proprietà scatta solo per i sottoinsiemi che contengono ancora l\'alternativa scelta dall\'insieme grande.'}
];
QZ['2']=()=>[
 {q:'Con tre alternative ci sono 24 funzioni di scelta. Quante sono razionalizzabili?',o:['3','6','12','24'],a:1,
  e:'Una per ciascuno dei 6 ordinamenti stretti di tre alternative.',h:'Quanti modi ci sono di mettere in fila tre alternative?'},
 {q:'Che cosa richiede la proprietà α?',
  o:['Se '+K('\\cf(\\sA) \\in \\sB \\subset \\sA')+', allora '+K('\\cf(\\sB) = \\cf(\\sA)'),'Se '+K('\\sB \\subset \\sA')+', allora '+K('\\cf(\\sB) = \\cf(\\sA)'),
     K('\\cf(\\sA)')+' è l\'alternativa con il valore più alto in '+K('\\sA'),'Se '+K('\\cf(\\sB) \\in \\sA')+', allora '+K('\\cf(\\sA) \\in \\sB')],a:0,
  e:'Vale solo quando la scelta dall\'insieme grande è ancora disponibile in quello piccolo.',h:'La condizione scatta solo se il prescelto di '+K('\\sA')+' sta ancora in '+K('\\sB')+'.'},
 {q:'La procedura «prendo il primo abbastanza buono, altrimenti l\'ultimo» è razionalizzabile?',
  o:['Mai','Solo se il livello di aspirazione è più basso di tutte le valutazioni','Solo se l\'ordine di esame coincide con l\'ordine di qualità','Sempre'],a:3,
  e:'La preferenza: prima i soddisfacenti nell\'ordine di esame, poi gli insoddisfacenti in ordine inverso.',h:'Guarda la preferenza che la figura mostra al variare della soglia.'},
 {q:'I candidati dell\'esempio hanno '+K('\\vv(a)=-1')+', '+K('\\vv(b)=-2')+', '+K('\\vv(c)=1')+', '+K('\\vv(d)=3')+' e sono esaminati in ordine alfabetico. Con livello di aspirazione '+K('\\vs = 2')+', chi viene scelto da '+K('\\{a,b,c\\}')+'?',
  o:[K('a'),K('b'),K('c'),'Nessuno: la procedura non sceglie'],a:2,
  e:'Nessuno dei tre raggiunge 2, quindi la regola prende l\'ultimo nell\'ordine di esame. Che sia anche il migliore dei tre è un caso.',h:'Controlla prima se qualcuno dei tre raggiunge la soglia; poi applica la seconda parte della regola.'},
 {q:'Nella pompa di denaro, la persona parte con '+K('a')+' e accetta tre scambi da un dollaro. Che cosa ha in mano alla fine?',
  o:[K('a')+', e tre dollari in meno',K('b')+', e tre dollari in meno',K('c')+', e tre dollari in meno',K('a')+', e nessuna perdita'],a:0,
  e:'Passa da '+K('a')+' a '+K('c')+', da '+K('c')+' a '+K('b')+' e da '+K('b')+' di nuovo ad '+K('a')+', pagando ogni volta.',h:'Segui i tre scambi nella figura della pompa di denaro.'}
];


INIT[3]=function(){
const lotTex=(w,names)=>{const t=[];w.forEach((v,i)=>{if(v>1e-9)t.push([v,names[i]])});
  return t.length===1?'['+t[0][1]+']':t.map(([v,n])=>tn(v)+'\\cdot '+n).join(' \\oplus ')};
const relPQ=c=>c>0?'\\Lp \\spf \\Lq':c<0?'\\Lq \\spf \\Lp':'\\Lp \\ind \\Lq';

function simplex(root,mode){
  const W=420,H=372,A=[210,34],B=[44,322],C=[376,322];
  const st=mode==='rules'?{p:[.6,.4,0],q:[0,1,0],vb:.6}:mode==='one'?{p:[.5,.2,.3],q:null,vb:.6}:{p:[.3,.2,.5],q:[.1,.7,.2],vb:.6};
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('class','tri');svg.setAttribute('role','img');
  svg.setAttribute('aria-label','Triangolo delle lotterie su tre premi, con le lotterie p e q trascinabili');
  const o=out();
  root.append(legend(mode==='one'?[[TEAL,'lotteria p','dot']]:mode==='eu'?[[TEAL,'lotteria p','dot'],[PUR,'lotteria q','dot'],[YEL,'stessa utilità attesa']]:[[TEAL,'lotteria p','dot'],[PUR,'lotteria q','dot']]));
  root.append(svg);
  let sl=null;
  if(mode==='eu'){sl=slider('valore '+K('\\vv(b)'),0.05,0.95,0.05,st.vb,v=>{st.vb=v;draw()});root.append(sl)}
  root.append(o);
  const xy=w=>[w[0]*A[0]+w[1]*B[0]+w[2]*C[0],w[0]*A[1]+w[1]*B[1]+w[2]*C[1]];
  const det=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);
  function bary(x,y){
    let l0=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(y-C[1]))/det,l1=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(y-C[1]))/det,l2=1-l0-l1;
    let w=[l0,l1,l2].map(v=>v<0.045?0:v);let s=w[0]+w[1]+w[2];if(s<=0)return [1/3,1/3,1/3];
    w=w.map(v=>v/s);
    const r=[Math.round(w[0]*100)/100,Math.round(w[1]*100)/100,0];
    r[2]=Math.round((1-r[0]-r[1])*100)/100;if(r[2]<0){r[1]=Math.round((r[1]+r[2])*100)/100;r[2]=0}
    return r;
  }
  const U=w=>w[0]+w[1]*st.vb;
  function draw(){
    let s='';
    if(mode==='eu'){
      const vb=st.vb,line=(k,thick)=>{
        const P=xy([k,0,1-k]);let Q;
        if(k>=vb){const pa=(k-vb)/(1-vb);Q=xy([pa,1-pa,0])}else{const pb=k/vb;Q=xy([0,pb,1-pb])}
        return '<line x1="'+P[0].toFixed(1)+'" y1="'+P[1].toFixed(1)+'" x2="'+Q[0].toFixed(1)+'" y2="'+Q[1].toFixed(1)+'" stroke="'+YEL+'" stroke-width="'+(thick?3:1.2)+'" stroke-opacity="'+(thick?1:.55)+'"/>';
      };
      for(let k=1;k<10;k++)s+=line(k/10,false);
      s+=line(vb,true);
      const M=xy([vb,0,1-vb]);
      s+='<circle cx="'+M[0]+'" cy="'+M[1]+'" r="4.5" fill="'+YEL+'"/>';
    }
    s+='<polygon points="'+[A,B,C].map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#fff" stroke-width="2"/>';
    const lab=(P,t,dx,dy,anc)=>'<text x="'+(P[0]+dx)+'" y="'+(P[1]+dy)+'" font-size="20" text-anchor="'+anc+'" style="font-family:var(--serif)">[<tspan font-style="italic">'+t+'</tspan>]</text>';
    s+=lab(A,'a',0,-12,'middle')+lab(B,'b',-6,30,'middle')+lab(C,'c',6,30,'middle');
    [['q',PUR],['p',TEAL]].forEach(([k,c])=>{if(!st[k])return;const P=xy(st[k]);
      s+='<circle cx="'+P[0].toFixed(1)+'" cy="'+P[1].toFixed(1)+'" r="11" fill="'+c+'" stroke="#000" stroke-width="2"/>'+
         '<text x="'+P[0].toFixed(1)+'" y="'+(P[1]+6).toFixed(1)+'" text-anchor="middle" font-size="17" font-style="italic" style="fill:#000;font-family:var(--serif)">'+k+'</text>'});
    svg.innerHTML=s;
    const names=['a','b','c'],p=st.p,q=st.q;
    if(mode==='one'){
      o.innerHTML=K('\\Lp = '+lotTex(p,names))+'<div class="bars" style="margin:.6rem auto 0;max-width:22rem">'+names.map((n,i)=>'<div class="bar" style="grid-template-columns:7rem 1fr 3rem"><span>probabilità di '+n+'</span><i style="--w:'+(p[i]*100)+'%"></i><b>'+fmt(p[i])+'</b></div>').join('')+'</div>';
      return;
    }
    let h=K('\\Lp = '+lotTex(p,names))+' &nbsp;&nbsp; '+K('\\Lq = '+lotTex(q,names))+'<br>';
    if(mode==='rules'){
      const worst=w=>w[2]>0?2:w[1]>0?1:0,supp=w=>w.filter(v=>v>0).length,G=w=>Math.round((w[0]+w[1])*100)/100;
      h+='<div class="scroll"><table style="margin-top:.6rem"><tbody>'+
        '<tr><td>Pessimista</td><td>peggior premio: '+K(names[worst(p)])+' e '+K(names[worst(q)])+'</td><td class="n">'+K(relPQ(worst(q)-worst(p)))+'</td></tr>'+
        '<tr><td>Buoni e cattivi</td><td>'+K('G(\\Lp)='+tn(G(p))+',\\ G(\\Lq)='+tn(G(q)))+'</td><td class="n">'+K(relPQ(G(p)-G(q)))+'</td></tr>'+
        '<tr><td>Meno esiti possibili</td><td>premi possibili: '+supp(p)+' e '+supp(q)+'</td><td class="n">'+K(relPQ(supp(q)-supp(p)))+'</td></tr>'+
        '</tbody></table></div>';
    }else{
      const up=Math.round(U(p)*1000)/1000,uq=Math.round(U(q)*1000)/1000;
      h+=K('\\UU(\\Lp)='+tn(up)+'\\qquad \\UU(\\Lq)='+tn(uq)+'\\qquad '+relPQ(up-uq));
    }
    o.innerHTML=h;
  }
  let who='p';
  drag(svg,(e,start)=>{const [x,y]=svgPoint(svg,e,W,H);
    if(start&&st.q){const dp=xy(st.p),dq=xy(st.q);who=Math.hypot(x-dp[0],y-dp[1])<=Math.hypot(x-dq[0],y-dq[1])?'p':'q'}
    st[who]=bary(x,y);draw()});
  draw();
}
simplex($('#simOne'),'one');
simplex($('#simRules'),'rules');
simplex($('#simEU'),'eu');

/* Continuità (lotterie) */
(function(){
  const root=$('#cont3');let kind='eu',al=.6;
  const b1=btn('utilità attesa, con v(b) = 0,6'),b2=btn('pessimista');const c=group('Scegli la persona che confronta',[b1,b2]);
  b1.onclick=()=>{kind='eu';draw()};b2.onclick=()=>{kind='pes';draw()};
  const svg=el('div');svg.style.cssText='width:100%;max-width:34rem';
  const sl=slider('peso '+K('\\alf')+' su '+K('a'),0,1,0.01,al,v=>{al=v;draw()}),o=out();
  root.append(c,legend([[TEAL,'la miscela','dot'],[YEL,'punto di indifferenza con b certo']]),svg,sl,o);
  function draw(){
    press(b1,kind==='eu');press(b2,kind==='pes');
    const X=v=>50+v*460;let cmp;
    if(kind==='eu')cmp=Math.abs(al-.6)<.005?0:al>.6?1:-1;else cmp=al>=1?1:-1;
    let s='<line x1="50" y1="40" x2="510" y2="40" stroke="#fff" stroke-width="2"/>';
    if(kind==='eu')s+='<line x1="'+X(.6)+'" y1="26" x2="'+X(.6)+'" y2="54" stroke="'+YEL+'" stroke-width="3"/><text x="'+X(.6)+'" y="18" text-anchor="middle" font-size="14" style="fill:'+YEL+'">indifferente a [b]</text>';
    s+='<circle cx="'+X(al)+'" cy="40" r="9" fill="'+TEAL+'"/>'+
       '<text x="50" y="76" text-anchor="middle" font-size="18" style="font-family:var(--serif)">[<tspan font-style="italic">c</tspan>]</text>'+
       '<text x="510" y="76" text-anchor="middle" font-size="18" style="font-family:var(--serif)">[<tspan font-style="italic">a</tspan>]</text>';
    svg.innerHTML='<svg viewBox="0 0 560 86" role="img" aria-label="Miscela fra c e a al variare di alfa">'+s+'</svg>';
    const mix=al>=1?'[a]':al<=0?'[c]':tn(al)+'\\cdot a \\oplus '+tn(1-al)+'\\cdot c';
    const rel=cmp>0?'\\spf':cmp<0?'\\wpf':'\\ind';
    o.innerHTML=K(mix+'\\ '+rel+'\\ [b]')+'<br>'+(kind==='eu'
      ?(cmp===0?'<span class="ok">Ecco il punto di indifferenza:</span> '+K('\\alf = \\vv(b) = 0{,}6')+'.':'Avvicinati a '+K('\\alf=0{,}6')+'.')
      :(al>=1?'Solo con '+K('\\alf=1')+' la miscela supera '+K('[b]')+': si salta da peggio a meglio senza passare per l\'indifferenza.':'<span class="bad">Nessun punto di indifferenza:</span> finché '+K('c')+' è possibile, il peggior premio è '+K('c')+'.'));
  }
  draw();
})();

/* Lotteria composta */
(function(){
  const root=$('#comp3');let al=.5;
  const p=[.6,0,.4],q=[.2,.3,.5],cols=[GRN,'#bdbdbd',RED],nm=['W','D','L'];
  const box=el('div','stack'),sl=slider('peso '+K('\\alf')+' su '+K('\\Lp'),0,1,0.05,al,v=>{al=v;draw()}),o=out();
  root.append(legend([[GRN,'vittoria W','box'],['#bdbdbd','pareggio D','box'],[RED,'sconfitta L','box']]),box,sl,o);
  const bar=w=>'<div class="s">'+w.map((v,i)=>v>0?'<span style="width:'+(v*100)+'%;background:'+cols[i]+'">'+(v>=.08?nm[i]+' '+fmt(v):'')+'</span>':'').join('')+'</div>';
  function draw(){
    const m=p.map((v,i)=>Math.round((al*v+(1-al)*q[i])*1000)/1000);
    box.innerHTML='<span>'+K('\\Lp')+'</span>'+bar(p)+'<span>'+K('\\Lq')+'</span>'+bar(q)+'<span>composta</span>'+bar(m);
    o.innerHTML=K(tn(al)+'\\cdot\\Lp \\oplus '+tn(1-al)+'\\cdot\\Lq \\;=\\; '+lotTex(m,nm));
  }
  draw();
})();

/* Allais */
(function(){
  const ans=[null,null];
  const Q=[{t:'Quale scegli?',o:[['L₁','4.000 dollari con probabilità 0,2; altrimenti nulla'],['R₁','3.000 dollari con probabilità 0,25; altrimenti nulla']]},
           {t:'E fra queste due?',o:[['L₂','4.000 dollari con probabilità 0,8; altrimenti nulla'],['R₂','3.000 dollari con certezza']]}];
  const roots=[$('#allaisQ'),$('#allaisR')],views=[];
  roots.forEach((root,ri)=>{
    const wrap=el('div','quiz');wrap.style.width='100%';
    const groups=Q.map((q,k)=>{const g=el('div','q');g.append(el('p','',q.t));const os=el('div','opts');
      q.o.forEach(([n,d],i)=>{const b=btn('<b>'+n+'</b> &nbsp;'+d,true);b.onclick=()=>{ans[k]=i;views.forEach(f=>f())};os.append(b)});
      g.append(os);wrap.append(g);return os});
    const res=el('div','w');
    root.append(wrap);if(ri===1)root.append(res);
    views.push(()=>{
      groups.forEach((os,k)=>[...os.children].forEach((b,i)=>press(b,ans[k]===i)));
      if(ri!==1)return;
      const data=[['L₁ e L₂',20,0,0],['L₁ e R₂',44,0,1],['R₁ e L₂',5,1,0],['R₁ e R₂',31,1,1]];
      let h='<div class="bars">'+data.map(d=>{const me=ans[0]===d[2]&&ans[1]===d[3];
        return '<div class="bar"><span>'+d[0]+(me?' (tu)':'')+'</span><i style="--w:'+d[1]+'%"></i><b>'+d[1]+'%</b></div>'}).join('')+'</div>';
      if(ans[0]===null||ans[1]===null)h+='<div class="out">Rispondi alle due domande per vedere dove ti collochi.</div>';
      else{const cons=ans[0]===ans[1];
        h+='<div class="out">'+(cons?'<span class="ok">Le tue risposte sono compatibili con l\'utilità attesa.</span>':'<span class="bad">Le tue risposte violano l\'indipendenza,</span> come quelle di quasi metà dei partecipanti.')+'</div>'}
      res.innerHTML=h;
    });
  });
  views.forEach(f=>f());
  /* i due confronti sotto l'utilità attesa */
  const root=$('#allaisEU');let t=.7;
  const box=el('div','bars'),sl=slider('valore '+K('\\vv(3000)'),0.5,1,0.01,t,v=>{t=v;draw()}),o=out();
  box.style.maxWidth='34rem';root.append(box,sl,o);
  function draw(){
    const r=(n,u)=>'<div class="bar"><span>'+K(n)+'</span><i style="--w:'+(u*100)+'%"></i><b>'+fmt(u)+'</b></div>';
    box.innerHTML='<h4>Prima domanda</h4>'+r('\\UU(L_1)',.2)+r('\\UU(R_1)',.25*t)+'<h4>Seconda domanda</h4>'+r('\\UU(L_2)',.8)+r('\\UU(R_2)',t);
    const c=Math.abs(t-.8)<.005?0:t<.8?1:-1;
    o.innerHTML=c===0?'Indifferente in entrambe le domande.':c>0?'Sceglie '+K('L_1')+' e '+K('L_2')+': '+K('0{,}2 > 0{,}25\\cdot'+tn(t))+' e '+K('0{,}8 > '+tn(t))+'.'
      :'Sceglie '+K('R_1')+' e '+K('R_2')+': '+K('0{,}25\\cdot'+tn(t)+' > 0{,}2')+' e '+K(tn(t)+' > 0{,}8')+'.';
  }
  draw();
})();


/* Le tre lotterie dell'apertura delle slide: barre di probabilità */
function probBars(root,rows,W,label,maxw){
  const x0=64,bw=W-x0-118,rh=58;let s='';
  rows.forEach((r,k)=>{const y=10+k*rh;let x=x0;
    s+=tx(x0-12,y+30,r.n,{a:'end',s:16,i:r.it});
    r.seg.forEach(g=>{const w=g[0]*bw;
      s+='<rect x="'+x.toFixed(1)+'" y="'+(y+10)+'" width="'+Math.max(w-2,1).toFixed(1)+'" height="30" fill="'+g[2]+'"/>';
      if(w>8*String(g[1]).length+8)s+=tx(x+w/2,y+31,g[1],{s:13,f:g[3]||'#000'});
      s+=tx(x+w/2,y+5,fmt(g[0]),{s:12,f:GRAY});x+=w});
    if(r.mark)s+='<rect x="'+(x0-4)+'" y="'+(y+6)+'" width="'+(bw+6)+'" height="38" fill="none" stroke="'+PINK+'" stroke-width="2.5"/>';
    if(r.r)s+=tx(x0+bw+12,y+31,r.r,{a:'start',s:13,f:'#e6e6e6'});
  });
  svgBox(root,W,10+rows.length*rh,s,label,maxw||'38rem');
}
(function(){
  const sh=v=>'rgba(92,208,179,'+(0.25+0.75*v/1102).toFixed(2)+')';
  const mk=a=>a.map(([p,z])=>[p,'$'+z,z?sh(z):'#3a3a3a',z?'#000':'#e6e6e6']);
  probBars($('#three3'),[
    {n:'(a)',seg:mk([[.57,117],[.22,377],[.21,781]]),r:'media ≈ 314'},
    {n:'(b)',seg:mk([[.27,0],[.73,456]]),r:'media ≈ 333'},
    {n:'(c)',seg:mk([[.07,167],[.62,310],[.25,689],[.06,1102]]),r:'media ≈ 442'}],640,
    'Tre lotterie: (a) 117 dollari con probabilità 0,57, 377 con 0,22, 781 con 0,21; (b) 0 con 0,27, 456 con 0,73; (c) 167 con 0,07, 310 con 0,62, 689 con 0,25, 1102 con 0,06');
})();
/* Allais, versione originale */
(function(){
  const root=$('#allaisO'),Y=[YEL,'#000'],T=[TEAL,'#000'],Z=['#3a3a3a','#e6e6e6'];
  const sg=(a,b,c)=>[[a,'2,5 mln',...Y],[b,'500 000',...T],[c,'0',...Z]].filter(g=>g[0]>0);
  root.append(legend([[YEL,'2 500 000','box'],[TEAL,'500 000','box'],['#3a3a3a','0','box'],[PINK,'la scelta più comune','dash']]));
  probBars(root,[{n:'A₁',seg:sg(0,1,0),mark:1},{n:'A₁′',seg:sg(.10,.89,.01)},{n:'A₂',seg:sg(0,.11,.89)},{n:'A₂′',seg:sg(.10,0,.90),mark:1}],600,
    'Le quattro lotterie di Allais come barre di probabilità sui premi 2 500 000, 500 000 e 0','34rem');
})();
};
QZ['3b']=()=>[
 {q:'Stessi premi, 100, 10 e 1 dollaro. La persona che vuole «meno esiti possibili» confronta '+K('\\Lp=(0;\\ 0;\\ 1)')+' e '+K('\\Lq=(0{,}5;\\ 0{,}5;\\ 0)')+'. Quale preferisce?',
  o:[K('\\Lq')+', perché non dà mai il premio peggiore',K('\\Lp')+', perché ha un solo esito possibile','È indifferente','Non sono confrontabili'],a:1,
  e:'Il supporto di '+K('\\Lp')+' ha un premio solo, quello di '+K('\\Lq')+' ne ha due. A lei non importa che il premio sicuro sia il peggiore dei tre.',
  h:'Conta i premi che hanno probabilità positiva in ciascuna lotteria.'}
];
QZ['3a']=()=>[
 {q:'Con le lotterie della figura, '+K('\\Lp = 0{,}6 \\cdot W \\oplus 0{,}4 \\cdot L')+' e '+K('\\Lq = 0{,}2 \\cdot W \\oplus 0{,}3 \\cdot D \\oplus 0{,}5 \\cdot L')+', con quale probabilità la lotteria composta '+K('0{,}5 \\cdot \\Lp \\oplus 0{,}5 \\cdot \\Lq')+' dà la vittoria '+K('W')+'?',
  o:['0,3','0,4','0,6','0,8'],a:1,
  e:K('0{,}5 \\cdot 0{,}6 + 0{,}5 \\cdot 0{,}2 = 0{,}4')+': la media pesata delle due probabilità di vittoria.',h:'Pesa la probabilità di '+K('W')+' in ciascuna lotteria con la probabilità di giocare quella lotteria.'}
];
QZ['3']=()=>[
 {q:'Con almeno tre premi, quali proprietà violano le preferenze della pessimista?',
  o:['Solo la continuità','Solo l\'indipendenza','Sia la continuità sia l\'indipendenza','Nessuna delle due'],a:2,
  e:'Non c\'è mai una miscela indifferente al premio intermedio, e sostituire un premio con uno migliore può lasciarla indifferente.',h:'Riguarda la figura sulla continuità e l\'esempio con 0,6 e 0,4.'},
 {q:K('\\vv')+' è una funzione di Bernoulli per certe preferenze. Quale di queste lo è di sicuro per le stesse preferenze?',
  o:[K('\\vv^2'),K('2\\vv+3'),K('-\\vv'),K('\\sqrt{\\vv}')],a:1,
  e:'Le funzioni di Bernoulli per le stesse preferenze sono tutte e sole quelle della forma '+K('k\\vv+h')+' con '+K('k>0')+'.',h:'Qui non basta una trasformazione crescente qualsiasi.'},
 {q:'La coppia di risposte più frequente alle domande di Allais, '+K('L_1')+' e '+K('R_2')+', è in conflitto con…',
  o:['la completezza','la transitività','l\'indipendenza','l\'avversione al rischio'],a:2,
  e:'La prima domanda è la seconda diluita con la stessa lotteria: per l\'indipendenza le due risposte devono andare nello stesso verso.',h:'Pensa a come '+K('L_1')+' e '+K('R_1')+' si scrivono usando '+K('L_2')+' e '+K('R_2')+'.'},
 {q:'Premi 100, 10 e 1 dollaro, con '+K('\\Lp=(\\tfrac12,0,\\tfrac12)')+' e '+K('\\Lq=[10]')+'. Quale lotteria sui premi è la composta '+K('\\tfrac14\\cdot\\Lp\\oplus\\tfrac34\\cdot\\Lq')+'?',
  o:[K('(\\tfrac14,\\tfrac12,\\tfrac14)'),K('(\\tfrac18,\\tfrac34,\\tfrac18)'),K('(\\tfrac12,\\tfrac14,\\tfrac14)'),K('(\\tfrac18,\\tfrac18,\\tfrac34)')],a:1,
  e:'Ogni probabilità è la media pesata: '+K('\\tfrac14\\cdot\\tfrac12=\\tfrac18')+' per 100 e per 1, e '+K('\\tfrac34\\cdot 1=\\tfrac34')+' per 10.',
  h:'Moltiplica le probabilità di '+K('\\Lp')+' per un quarto, quelle di '+K('\\Lq')+' per tre quarti, e somma premio per premio.'},
 {q:'Nell\'Allais originale, chi sceglie '+K('A_1')+' e '+K('A_2\'')+' ha una relazione di preferenza? Ed è coerente con l\'utilità attesa?',
  o:['Né l\'una né l\'altra cosa','Può avere una relazione di preferenza, ma non coerente con l\'utilità attesa','È coerente con l\'utilità attesa, ma viola la transitività','Entrambe le cose, con una '+K('\\vv')+' abbastanza concava'],a:1,
  e:'Completezza e transitività non sono in discussione: '+K('A_1 \\spf A_1\' \\spf A_2\' \\spf A_2')+' è un ordinamento legittimo. Ma le due scelte chiedono a '+K('\\vv')+' due disuguaglianze opposte, e nessuna funzione di Bernoulli le soddisfa entrambe.',
  h:'Razionale, nel senso delle prime due lezioni, vuol dire solo avere una preferenza completa e transitiva.'}
];


INIT[4]=function(){
/* Apertura: azione e obbligazione sulla linea del denaro */
(function(){
  const root=$('#ab4'),X=z=>40+z*48,W=560;
  let s='<line x1="'+X(0)+'" y1="92" x2="'+X(10)+'" y2="92" stroke="#fff" stroke-width="1.5"/>';
  for(let z=0;z<=10;z++)s+='<line x1="'+X(z)+'" y1="88" x2="'+X(z)+'" y2="96" stroke="#fff" stroke-width="1"/>'+tx(X(z),114,z,{s:13,f:GRAY});
  s+=tx(X(10)+4,134,'euro',{s:13,f:GRAY,a:'end'});
  [1,9].forEach(z=>{s+='<line x1="'+X(z)+'" y1="92" x2="'+X(z)+'" y2="52" stroke="'+TEAL+'" stroke-width="2"/><circle cx="'+X(z)+'" cy="46" r="9" fill="'+TEAL+'"/>'+tx(X(z),28,'½',{s:15,f:TEAL})});
  s+='<line x1="'+X(5)+'" y1="92" x2="'+X(5)+'" y2="52" stroke="'+PUR+'" stroke-width="2"/><circle cx="'+X(5)+'" cy="46" r="9" fill="'+PUR+'"/>'+tx(X(5),28,'certo',{s:14,f:PUR});
  root.append(legend([[TEAL,'azione: 1 o 9','dot'],[PUR,'obbligazione: 5','dot']]));
  svgBox(root,W,140,s,'Linea del denaro da 0 a 10 euro: l\'azione paga 1 o 9 con probabilità un mezzo, l\'obbligazione paga 5 con certezza','34rem');
  const tr=el('div','trio');
  [['Alice: il rischio non le piace','[5] \\spf \\Lp'],['Carlo: il rischio non gli importa','[5] \\ind \\Lp'],['Bianca: il rischio le piace','\\Lp \\spf [5]']].forEach(a=>{const d=el('div');d.append(el('h4','',a[0]),el('div','',K(a[1])));tr.append(d)});
  root.append(tr);
})();
/* Avversione al rischio */
(function(){
  const root=$('#risk');
  const V=[{t:'\\vv(z)=\\sqrt{z}',f:z=>Math.sqrt(z/100),n:'concava'},{t:'\\vv(z)=z',f:z=>z/100,n:'lineare'},{t:'\\vv(z)=z^2',f:z=>z*z/1e4,n:'convessa'}];
  let cur=0,x=10,y=90,al=.5;
  const bs=V.map((v,i)=>{const b=btn(K(v.t),true);b.onclick=()=>{cur=i;draw()};return b});const c=group('Scegli la funzione di Bernoulli',bs);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 640 360');svg.setAttribute('role','img');
  svg.setAttribute('aria-label','Funzione di Bernoulli, lotteria fra x e y e suo valore atteso');svg.style.maxWidth='36rem';
  const o=out();
  root.append(c,legend([[YEL,'funzione v'],[TEAL,'corda fra x e y'],[YEL,'utilità del valore atteso certo','dot'],[TEAL,'utilità attesa della lotteria','dot']]),svg,slider('somma '+K('x'),0,100,1,x,v=>{x=v;draw()}),slider('somma '+K('y'),0,100,1,y,v=>{y=v;draw()}),slider('probabilità '+K('\\alf')+' di '+K('x'),0,1,0.05,al,v=>{al=v;draw()}),o);
  const X=z=>60+z/100*540,Y=v=>320-v*290;
  function draw(){
    bs.forEach((b,i)=>press(b,i===cur));
    const f=V[cur].f,E=al*x+(1-al)*y,vE=f(E),EU=al*f(x)+(1-al)*f(y);
    let d='';for(let z=0;z<=100;z+=1)d+=(z?'L':'M')+X(z).toFixed(1)+' '+Y(f(z)).toFixed(1);
    let s='<line x1="60" y1="320" x2="600" y2="320" stroke="#fff" stroke-width="1.5"/><line x1="60" y1="320" x2="60" y2="24" stroke="#fff" stroke-width="1.5"/>'+
      '<path d="'+d+'" fill="none" stroke="'+YEL+'" stroke-width="3"/>'+
      '<line x1="'+X(x)+'" y1="'+Y(f(x))+'" x2="'+X(y)+'" y2="'+Y(f(y))+'" stroke="'+TEAL+'" stroke-width="2.5"/>'+
      '<line x1="'+X(E)+'" y1="320" x2="'+X(E)+'" y2="'+Math.min(Y(vE),Y(EU))+'" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 5"/>'+
      '<circle cx="'+X(x)+'" cy="'+Y(f(x))+'" r="5" fill="#fff"/><circle cx="'+X(y)+'" cy="'+Y(f(y))+'" r="5" fill="#fff"/>'+
      '<circle cx="'+X(E)+'" cy="'+Y(vE)+'" r="7" fill="'+YEL+'"/><circle cx="'+X(E)+'" cy="'+Y(EU)+'" r="7" fill="'+TEAL+'"/>';
    const tick=(z,t)=>'<text x="'+X(z)+'" y="344" text-anchor="middle" font-size="17" font-style="italic" style="font-family:var(--serif)">'+t+'</text>';
    s+=tick(x,'x')+tick(y,'y');
    if(Math.abs(E-x)>7&&Math.abs(E-y)>7)s+='<text x="'+X(E)+'" y="344" text-anchor="middle" font-size="15" style="font-family:var(--serif)"><tspan font-style="italic">E</tspan>[<tspan font-style="italic">p</tspan>]</text>';
    s+='<text class="g" x="600" y="306" font-size="14" text-anchor="end">denaro z</text><text x="52" y="22" font-size="17" font-style="italic" text-anchor="end" style="fill:'+YEL+';font-family:var(--serif)">v</text>';
    svg.innerHTML=s;
    const diff=vE-EU,rel=Math.abs(diff)<1e-9?'\\ind':diff>0?'\\spf':'\\wpf';
    o.innerHTML=K('E[\\Lp]='+tn(E)+'\\qquad \\vv(E[\\Lp])='+tn(vE)+'\\qquad \\UU(\\Lp)='+tn(EU))+'<br>'+K('[E[\\Lp]]\\ '+rel+'\\ \\Lp')+' &nbsp; '+
      (cur===0?'La curva sta sopra la corda: <span class="ok">avversa al rischio</span>.':cur===1?'Curva e corda coincidono: neutrale al rischio.':'La curva sta sotto la corda: <span class="bad">non avversa al rischio</span>.');
  }
  draw();
})();

/* Equivalente certo: costruzione geometrica per tre funzioni di Bernoulli */
(function(){
  const root=$('#ce4'),tr=el('div','trio');
  root.append(legend([[YEL,'funzione v'],[TEAL,'corda fra 1 e 9'],[TEAL,'utilità attesa','dot'],[ORG,'equivalente certo c']]),tr);
  const P=[['Alice:&nbsp;'+K('\\vv(z)=\\ln z'),z=>Math.log(z)/Math.log(10),3,'3'],['Carlo:&nbsp;'+K('\\vv(z)=z'),z=>z/10,5,'5'],['Bianca:&nbsp;'+K('\\vv(z)=z^2'),z=>z*z/100,Math.sqrt(41),'6,4']];
  P.forEach((p,k)=>{const f=p[1],X=z=>34+z/10*190,Y=v=>172-v*150;
    let d='';for(let z=1;z<=10.001;z+=.1)d+=(d?'L':'M')+X(z).toFixed(1)+' '+Y(f(z)).toFixed(1);
    if(k>0){d='';for(let z=0;z<=10.001;z+=.1)d+=(d?'L':'M')+X(z).toFixed(1)+' '+Y(f(z)).toFixed(1)}
    const eu=(f(1)+f(9))/2,c=p[2];
    let s='<defs>'+arrowDef('ce'+k,ORG)+'</defs><path d="M34 14V172H232" fill="none" stroke="#fff" stroke-width="1.5"/>';
    s+='<path d="'+d+'" fill="none" stroke="'+YEL+'" stroke-width="3"/>';
    s+='<line x1="'+X(1)+'" y1="'+Y(f(1))+'" x2="'+X(9)+'" y2="'+Y(f(9))+'" stroke="'+TEAL+'" stroke-width="2.2"/>';
    s+='<line x1="'+X(5)+'" y1="172" x2="'+X(5)+'" y2="'+Y(eu)+'" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 4"/>';
    if(Math.abs(c-5)>.05)s+='<line x1="'+X(5)+'" y1="'+Y(eu)+'" x2="'+(X(c)+(c<5?9:-9))+'" y2="'+Y(eu)+'" stroke="'+ORG+'" stroke-width="2.5" marker-end="url(#ce'+k+')"/>';
    s+='<line x1="'+X(c)+'" y1="'+Y(eu)+'" x2="'+X(c)+'" y2="172" stroke="'+ORG+'" stroke-width="2.5"'+(Math.abs(c-5)>.05?'':' stroke-dasharray="6 4"')+'/>';
    s+='<circle cx="'+X(1)+'" cy="'+Y(f(1))+'" r="4" fill="#fff"/><circle cx="'+X(9)+'" cy="'+Y(f(9))+'" r="4" fill="#fff"/><circle cx="'+X(5)+'" cy="'+Y(eu)+'" r="6" fill="'+TEAL+'"/>';
    s+=tx(X(1),190,'1',{s:13,f:GRAY})+tx(X(9),190,'9',{s:13,f:GRAY});
    if(Math.abs(c-5)>.05)s+=tx(X(5),190,'5',{s:13,f:GRAY});
    s+=tx(X(c),208,'c = '+p[3],{s:15,f:ORG})+tx(232,208,'euro',{s:12,f:GRAY,a:'end'});
    cell(tr,p[0],s,240,214,'Costruzione dell\'equivalente certo: '+p[3]+' euro');
  });
})();
/* Più concava, equivalente certo più basso */
(function(){
  const root=$('#ap4'),X=z=>40+z*48;
  let s='<defs>'+arrowDef('apA',GRAY)+'</defs><line x1="'+X(0)+'" y1="96" x2="'+X(10)+'" y2="96" stroke="#fff" stroke-width="1.5"/>';
  for(let z=0;z<=10;z++)s+='<line x1="'+X(z)+'" y1="92" x2="'+X(z)+'" y2="100" stroke="#fff" stroke-width="1"/>'+tx(X(z),118,z,{s:13,f:GRAY});
  s+='<line x1="'+X(5)+'" y1="124" x2="'+X(5)+'" y2="138" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 4"/>'+tx(X(5),154,'valore atteso',{s:13,f:GRAY});
  [[3,'ln z',-1],[4,'√z',1],[5,'z',-1],[Math.sqrt(41),'z²',1]].forEach(a=>{const up=a[2]<0;
    s+='<circle cx="'+X(a[0])+'" cy="96" r="8" fill="'+ORG+'" stroke="#000" stroke-width="1.5"/>'+tx(X(a[0]),up?74:62,a[1],{s:16,f:YEL,i:1})+
      '<line x1="'+X(a[0])+'" y1="'+(up?79:67)+'" x2="'+X(a[0])+'" y2="86" stroke="'+GRAY+'" stroke-width="1"/>'});
  s+='<line x1="'+X(4.6)+'" y1="22" x2="'+X(1.2)+'" y2="22" stroke="'+GRAY+'" stroke-width="1.6" marker-end="url(#apA)"/>'+tx(X(2.9),14,'più avversa al rischio',{s:13,f:GRAY});
  root.append(legend([[ORG,'equivalente certo della lotteria «1 o 9»','dot']]));
  svgBox(root,560,158,s,'Equivalenti certi della lotteria 1 o 9 alla pari: 3 per ln z, 4 per radice di z, 5 per z, circa 6,4 per z al quadrato','34rem');
})();
/* Dominanza stocastica: funzioni di ripartizione a gradini */
(function(){
  const root=$('#fosd4'),duo=el('div','duo');
  root.append(legend([[TEAL,'ripartizione di p'],[PUR,'ripartizione di q','dash']]),duo);
  const draw=(title,xs,xl,F,G,label,foot)=>{const X=k=>44+k*(206/(xs.length)),Y=v=>172-v*140;
    let s='<path d="M44 20V172H254" fill="none" stroke="#fff" stroke-width="1.5"/>';
    [0,.5,1].forEach(v=>{s+=tx(36,Y(v)+4,fmt(v),{s:13,f:GRAY,a:'end'})+(v?'<line x1="44" y1="'+Y(v)+'" x2="254" y2="'+Y(v)+'" stroke="#2a2a2a"/>':'')});
    xl.forEach(a=>{s+=tx(X(a[0]),190,a[1],{s:13,f:GRAY})+'<line x1="'+X(a[0])+'" y1="168" x2="'+X(a[0])+'" y2="176" stroke="#fff"/>'});
    const st=(V,c,dy,dash)=>{let d='M'+X(0)+' '+(Y(0)+dy);V.forEach(a=>{d+='H'+X(a[0])+'V'+(Y(a[1])+dy)});d+='H254';
      return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="3" '+(dash?'stroke-dasharray="7 4"':'')+'/>'};
    s+=st(G,PUR,-2,true)+st(F,TEAL,2,false)+tx(149,210,'premio',{s:13,f:GRAY});
    cell(duo,title,s,264,216,label,foot)};
  draw('Premi 1, 10, 100',[0,1,2,3],[[.6,'1'],[1.8,'10'],[3,'100']],[[1.8,.5],[3,1]],[[.6,.1],[1.8,.7],[3,1]],
    'Funzioni di ripartizione a gradini: quella di p sta sempre sotto o alla pari di quella di q',K('\\FF \\le \\GG')+' ovunque: <span class="ok">'+K('\\Lp')+' domina.</span>');
  draw('Azione (p) e obbligazione (q)',[0,1,2,3,4,5,6,7,8,9],[[1,'1'],[5,'5'],[9,'9']],[[1,.5],[9,1]],[[5,1]],
    'Funzioni di ripartizione dell\'azione e dell\'obbligazione: si incrociano','Fra 1 e 5 è più bassa '+K('\\GG')+', fra 5 e 9 è più bassa '+K('\\FF')+': <span class="bad">nessuna domina.</span>');
})();
};
QZ['4a']=()=>[
 {q:'Una persona ha '+K('\\vv(z)=\\sqrt z')+'. Qual è il suo equivalente certo della lotteria che dà 0 oppure 100 con probabilità un mezzo?',
  o:['50','25','10','5'],a:1,
  e:'L\'utilità attesa è '+K('\\tfrac12\\sqrt0+\\tfrac12\\sqrt{100}=5')+'. L\'equivalente certo risolve '+K('\\sqrt{\\ceq}=5')+', cioè '+K('\\ceq=25')+': la metà del valore atteso.',
  h:'Calcola prima l\'utilità attesa, poi cerca la somma certa che ha proprio quell\'utilità.'}
];
QZ['4b']=()=>[
 {q:'Quanto vale il coefficiente di Arrow-Pratt di '+K('\\vv(z)=\\ln z')+' in '+K('z=2')+'?',
  o:['2','0,5','−0,25','0'],a:1,
  e:K('\\vv\'(z)=1/z')+' e '+K('\\vv\'\'(z)=-1/z^2')+', quindi '+K('r_A(z)=1/z')+', che in 2 vale 0,5. L\'avversione assoluta scende al crescere della ricchezza.',
  h:'Calcola le prime due derivate di '+K('\\ln z')+' e fai il rapporto, cambiato di segno.'}
];
QZ['4c']=()=>[
 {q:'Premi 1, 10 e 100. '+K('\\Lp=(0{,}2;\\ 0{,}3;\\ 0{,}5)')+' e '+K('\\Lq=(0{,}3;\\ 0{,}3;\\ 0{,}4)')+'. '+K('\\Lp')+' domina stocasticamente '+K('\\Lq')+'?',
  o:['Sì: '+K('\\FF \\le \\GG')+' in ogni punto','No: le due funzioni di ripartizione si incrociano','No: è '+K('\\Lq')+' a dominare '+K('\\Lp'),'Dipende dalla funzione di Bernoulli'],a:0,
  e:'Le ripartizioni sono '+K('\\FF=(0{,}2;\\ 0{,}5;\\ 1)')+' e '+K('\\GG=(0{,}3;\\ 0{,}6;\\ 1)')+': quella di '+K('\\Lp')+' non supera mai l\'altra. La dominanza non dipende dalla funzione di Bernoulli: vale per tutte quelle non decrescenti.',
  h:'Somma le probabilità da sinistra per ottenere le due funzioni di ripartizione, poi confrontale premio per premio.'}
];
QZ['4']=()=>[
 {q:'Una persona ha funzione di Bernoulli '+K('\\vv(z)=\\sqrt{z}')+'. Quanto vale l\'utilità attesa della lotteria che dà 0 oppure 100 con probabilità un mezzo ciascuno?',
  o:['5','circa 7,07','10','50'],a:0,
  e:K('0{,}5\\cdot\\sqrt{0} + 0{,}5\\cdot\\sqrt{100} = 5')+'. Il valore atteso certo, 50, varrebbe '+K('\\sqrt{50} \\approx 7{,}07')+': di più, perché '+K('\\vv')+' è concava.',h:'Calcola prima '+K('\\vv')+' dei due premi, poi fai la media: non la radice della media.'},
 {q:'Con preferenze coerenti con l\'utilità attesa, l\'avversione al rischio equivale a una funzione di Bernoulli…',
  o:['crescente','lineare','convessa','concava'],a:3,
  e:'Concava: la curva sta sopra la corda, cioè il valore atteso certo vale almeno quanto la lotteria.',h:'Nella figura, confronta il punto sulla curva con quello sulla corda.'},
 {q:'Una persona ha '+K('\\vv(z)=z^2')+'. La lotteria dà 0 oppure 10 con probabilità un mezzo. Qual è il suo equivalente certo?',
  o:['5','circa 7,07','2,5','10'],a:1,
  e:K('\\ceq^2=\\tfrac12\\cdot 0+\\tfrac12\\cdot 100=50')+', quindi '+K('\\ceq=\\sqrt{50}\\approx 7{,}07')+'. È più del valore atteso, 5: chi ama il rischio chiede più del valore atteso per rinunciare alla lotteria.',
  h:'Risolvi '+K('\\vv(\\ceq)=\\tfrac12\\vv(0)+\\tfrac12\\vv(10)')+'.'},
 {q:K('\\vv_2')+' è più avversa al rischio di '+K('\\vv_1')+'. Che cosa vale per ogni lotteria '+K('\\Lp')+'?',
  o:[K('\\ceq(\\Lp,\\vv_2) \\ge \\ceq(\\Lp,\\vv_1)'),K('\\ceq(\\Lp,\\vv_2) \\le \\ceq(\\Lp,\\vv_1)'),K('\\ceq(\\Lp,\\vv_2) = E[\\Lp]'),'I due equivalenti certi non sono confrontabili'],a:1,
  e:'Chi è più avverso al rischio si accontenta di una somma certa più bassa. È una delle tre definizioni equivalenti, insieme a '+K('r_A')+' più alto ovunque e a '+K('\\vv_2=\\varphi(\\vv_1)')+' con '+K('\\varphi')+' crescente e concava.',
  h:'Pensa a '+K('\\ln z')+' e '+K('\\sqrt z')+' nella figura con la linea del denaro.'},
 {q:'L\'azione paga 1 o 9 alla pari, l\'obbligazione paga 5 di sicuro. Perché nessuna delle due domina stocasticamente l\'altra?',
  o:['Perché hanno lo stesso valore atteso','Perché le loro funzioni di ripartizione si incrociano','Perché una delle due è una lotteria degenere','Perché la dominanza vale solo fra lotterie con gli stessi premi'],a:1,
  e:'Con l\'azione è più probabile finire sotto 5, ma è anche più probabile finire sopra 5. Nessuna delle due ripartizioni sta sempre sotto l\'altra, e infatti Alice e Bianca le ordinano in modo opposto.',
  h:'Guarda il secondo riquadro della figura sulla dominanza stocastica.'}
];


INIT[5]=function(){
/* Stati del mondo e atti: la tabella delle slide in un solo disegno */
(function(){
  const root=$('#states5'),ST=['ABC','ACB','BAC','BCA','CAB','CBA'],rh=40,W=560,y0=44;
  let s=tx(40,26,'stato',{s:13,f:GRAY})+tx(190,26,'ordine d\'arrivo',{s:13,f:GRAY})+tx(380,26,'atto f',{s:15,f:PINK,i:1})+tx(490,26,'atto g',{s:15,f:PUR,i:1});
  ST.forEach((o,k)=>{const y=y0+k*rh,fw=o[0]==='A',gw=o[0]==='C';
    s+='<line x1="10" y1="'+y+'" x2="'+(W-10)+'" y2="'+y+'" stroke="#2a2a2a"/>'+tx(40,y+rh/2+5,k+1,{s:15});
    o.split('').forEach((h,i)=>{const cx=140+i*50;
      s+='<circle cx="'+cx+'" cy="'+(y+rh/2)+'" r="'+(i?12:15)+'" fill="'+(i?'none':'#fff')+'" stroke="'+(i?'#777':'#fff')+'" stroke-width="1.5"/>'+tx(cx,y+rh/2+5,h,{s:i?14:16,f:i?'#c9c9c9':'#000',w:i?400:600})});
    [[380,fw,'+10'],[490,gw,'+20']].forEach(a=>{s+='<rect x="'+(a[0]-36)+'" y="'+(y+6)+'" width="72" height="'+(rh-12)+'" rx="4" fill="'+(a[1]?GRN:'none')+'" stroke="'+(a[1]?GRN:RED)+'" stroke-width="1.4"/>'+tx(a[0],y+rh/2+5,a[1]?a[2]:'−10',{s:15,f:a[1]?'#000':RED})});
  });
  s+=tx(140,y0+6*rh+20,'1°',{s:13,f:GRAY})+tx(190,y0+6*rh+20,'2°',{s:13,f:GRAY})+tx(240,y0+6*rh+20,'3°',{s:13,f:GRAY});
  root.append(legend([['#fff','il cavallo che vince','dot'],[GRN,'la scommessa paga (euro)','box'],[RED,'la scommessa perde (euro)','dash']]));
  svgBox(root,W,y0+6*rh+28,s,'Tabella dei sei stati del mondo con i pagamenti degli atti f e g: f paga 10 quando vince Ace, g paga 20 quando vince Challenger, altrimenti si perdono 10','34rem');
})();
/* Il triangolo delle convinzioni: chi sceglie f e chi sceglie g */
(function(){
  const root=$('#seu5'),A=[60,330],C=[500,330],B=[280,36];
  const P=(a,b,c)=>[a*A[0]+b*B[0]+c*C[0],a*A[1]+b*B[1]+c*C[1]];
  const M=P(.6,0,.4),pp=p=>p[0].toFixed(1)+' '+p[1].toFixed(1);
  let s='<path d="M'+pp(A)+'L'+pp(B)+'L'+pp(M)+'Z" fill="'+PINK+'" fill-opacity=".28"/><path d="M'+pp(B)+'L'+pp(C)+'L'+pp(M)+'Z" fill="'+PUR+'" fill-opacity=".28"/>';
  s+='<path d="M'+pp(A)+'L'+pp(B)+'L'+pp(C)+'Z" fill="none" stroke="#fff" stroke-width="1.5"/><line x1="'+B[0]+'" y1="'+B[1]+'" x2="'+M[0]+'" y2="'+M[1]+'" stroke="#fff" stroke-width="2.5"/>';
  s+=tx(A[0]-8,A[1]+22,'vince Ace di sicuro',{s:13,f:GRAY,a:'start'})+tx(C[0]+8,C[1]+22,'vince Challenger di sicuro',{s:13,f:GRAY,a:'end'})+tx(B[0],B[1]-12,'vince Bolt di sicuro',{s:13,f:GRAY});
  s+=tx(150,314,'sceglie f',{s:17,f:PINK})+tx(372,314,'sceglie g',{s:17,f:PUR});
  const D=P(.5,.3,.2),E=P(.3,.3,.4);
  s+='<circle cx="'+D[0]+'" cy="'+D[1]+'" r="7" fill="#fff" stroke="#000" stroke-width="1.5"/>'+tx(D[0]-12,D[1]-4,'Dario',{s:14,a:'end'})+tx(D[0]-12,D[1]+14,'A 50%, B 30%, C 20%',{s:12,f:'#c9c9c9',a:'end'});
  s+='<circle cx="'+E[0]+'" cy="'+E[1]+'" r="7" fill="#fff" stroke="#000" stroke-width="1.5"/>'+tx(E[0]+12,E[1]-4,'Elena',{s:14,a:'start'})+tx(E[0]+12,E[1]+14,'A 30%, B 30%, C 40%',{s:12,f:'#c9c9c9',a:'start'});
  s+=tx(M[0],M[1]+20,'A 60%, C 40%',{s:12,f:GRAY});
  root.append(legend([[PINK,'convinzioni per cui conviene f','box'],[PUR,'convinzioni per cui conviene g','box'],['#fff','confine: π(vince A) = 1,5 · π(vince C)']]));
  svgBox(root,560,360,s,'Triangolo delle probabilità soggettive di vittoria dei tre cavalli, diviso dalla retta in cui la probabilità di Ace è una volta e mezza quella di Challenger','34rem');
})();
};
QZ['5a']=()=>[
 {q:'Un terzo atto: 10 euro alla pari su Bolt. In quanti dei sei stati del mondo fa vincere 10 euro?',
  o:['Uno','Due','Tre','Dipende dalle probabilità'],a:1,
  e:'Bolt vince negli stati BAC e BCA. Per descrivere l\'atto bastano gli stati e i premi: le probabilità non servono.',
  h:'Scorri la colonna dell\'ordine d\'arrivo e conta le righe in cui Bolt è primo.'}
];
QZ['5b']=()=>[
 {q:'Una persona neutrale al rischio crede che Ace vinca con probabilità 0,4, Bolt con 0,3 e Challenger con 0,3. Quale atto sceglie?',
  o:[K('\\af')+', perché Ace è il favorito',K('\\ag')+', perché ha l\'utilità attesa più alta','È indifferente','Non si può dire senza le probabilità oggettive'],a:1,
  e:K('\\UU(\\af)=0{,}4\\cdot 10-0{,}6\\cdot 10=-2')+' e '+K('\\UU(\\ag)=0{,}3\\cdot 20-0{,}7\\cdot 10=-1')+'. Infatti '+K('0{,}4/0{,}3\\approx 1{,}33 \\lt 1{,}5')+': Ace è favorito, ma non abbastanza da compensare il premio doppio su Challenger.',
  h:'Calcola le due utilità attese con '+K('\\vv(z)=z')+', oppure confronta '+K('0{,}4/0{,}3')+' con '+K('3/2')+'.'}
];
QZ['5']=()=>[
 {q:'Che cos\'è un atto?',
  o:['Una distribuzione di probabilità sui premi','Una funzione che a ogni stato del mondo associa un premio','Una probabilità per ogni stato del mondo','Una funzione di utilità sui premi'],a:1,
  e:'Un atto dice che cosa si ottiene in ciascuno stato. La prima risposta descrive una lotteria, la terza le convinzioni '+K('\\ppi')+'.',
  h:'Nella tabella della corsa, un atto è una colonna intera.'},
 {q:'Perché per la corsa dei cavalli non bastano le lotterie delle lezioni 3 e 4?',
  o:['Perché i premi non sono in denaro','Perché gli esiti possibili sono più di due','Perché le probabilità non sono note né osservabili','Perché gli scommettitori non sono razionali'],a:2,
  e:'Una lotteria è un elenco di premi con le loro probabilità. Per il SuperEnalotto quei numeri esistono; per una corsa no.',
  h:'Che cosa serve per scrivere una lotteria, oltre ai premi?'},
 {q:'Due persone hanno la stessa funzione '+K('\\vv')+' e davanti agli stessi due atti scelgono in modo diverso. Secondo la SEU, perché?',
  o:['Almeno una delle due non è razionale','Attribuiscono probabilità diverse agli stati del mondo','Gli atti danno premi diversi alle due persone','Non può succedere'],a:1,
  e:'Nella SEU le probabilità '+K('\\ppi')+' sono soggettive: con la stessa '+K('\\vv')+', convinzioni diverse bastano a cambiare la scelta. È il caso di Dario ed Elena.',
  h:'Nella formula della SEU ci sono due ingredienti personali. Uno è '+K('\\vv')+'; l\'altro?'},
 {q:'Con '+K('\\vv')+' lineare, per chi crede che Challenger vinca con probabilità 0,2 l\'atto '+K('\\af')+' è preferito a '+K('\\ag')+' quando la probabilità di vittoria di Ace è almeno…',
  o:['0,2','0,3','0,4','0,5'],a:1,
  e:'Serve '+K('\\ppi(\\text{vince A}) \\ge \\tfrac32\\cdot 0{,}2=0{,}3')+'.',
  h:'Usa la soglia: la probabilità di Ace deve essere almeno una volta e mezza quella di Challenger.'}
];


INIT[6]=function(){
const D=20,ID=[12,9];
const PREFS={
  lin:{name:'Scambio costante',u:(p,s)=>s.r*p[0]+p[1],tex:s=>'\\uu = \\vv_1x_1+\\vv_2x_2,\\quad \\vv_1/\\vv_2='+tn(s.r),
    desc:'Ogni unità del bene 1 vale sempre lo stesso numero di unità del bene 2. Le curve di indifferenza sono rette parallele.',
    bg:[[3,3],[6,6],[9,9],[12,12],[15,15]],mono:[1,1],why:'Con entrambi i valori positivi, più di un bene qualsiasi migliora sempre.',
    curve:(a,s)=>{const u0=s.r*a[0]+a[1];return [[[Math.max(0,(u0-D)/s.r),Math.min(D,u0)],[Math.min(D,u0/s.r),Math.max(0,u0-s.r*D)]]]}},
  only2:{name:'Conta solo il bene 2',u:p=>p[1],tex:()=>'\\uu = x_2',
    desc:'Il bene 1 le è del tutto indifferente. Le curve di indifferenza sono rette orizzontali.',
    bg:[[0,4],[0,8],[0,12],[0,16]],mono:[1,0],why:'Più bene 1 da solo lascia indifferenti: monotona, ma non fortemente.',
    curve:a=>[[[0,a[1]],[D,a[1]]]]},
  min1:{name:'Prima 10 del bene 1',u:p=>p[0]<=10?p[0]:11+p[1],tex:()=>'\\uu = \\begin{cases}x_1 & \\text{se } x_1\\le 10\\\\ 11+x_2 & \\text{se } x_1>10\\end{cases}',
    desc:'Finché il bene 1 non supera 10 conta solo quello; oltre, conta solo il bene 2. Sopra la soglia le curve sono semirette orizzontali, aperte a sinistra.',
    bg:[[2.5,0],[5,0],[7.5,0],[10,0],[15,4],[15,8],[15,12],[15,16]],mono:[1,0],why:'Sotto la soglia, più bene 2 non serve; sopra, più bene 1 non serve. Monotona, ma non fortemente.',
    curve:a=>a[0]<=10?[[[a[0],0],[a[0],D]]]:[[[10,a[1]],[D,a[1]]]],open:a=>a[0]>10?[10,a[1]]:null},
  comp:{name:'Complementari',u:p=>Math.min(p[0],p[1]),tex:()=>'\\uu = \\min\\{x_1,x_2\\}',
    desc:'Vuole i due beni nella stessa quantità, come scarpe destre e sinistre. Le curve sono a forma di L.',
    bg:[[4,4],[8,8],[12,12],[16,16]],mono:[1,0],why:'Una scarpa in più senza l\'altra non cambia nulla: monotona, ma non fortemente.',
    curve:a=>{const m=Math.min(a[0],a[1]);return [[[m,D],[m,m],[D,m]]]}},
  ideal:{name:'Paniere ideale',u:p=>-(Math.abs(p[0]-ID[0])+Math.abs(p[1]-ID[1])),tex:()=>'\\uu = -\\big(|x_1-x_1^*|+|x_2-x_2^*|\\big)',
    desc:'Ha in mente un paniere ideale e preferisce i panieri che gli sono più vicini, sommando le differenze nei due beni. Le curve sono rombi attorno all\'ideale.',
    bg:[[ID[0]+3,ID[1]],[ID[0]+6,ID[1]],[ID[0]+9,ID[1]],[ID[0]+12,ID[1]]],mono:[0,0],why:'Superato l\'ideale, avere di più peggiora: non è monotona.',
    curve:a=>{const d=Math.abs(a[0]-ID[0])+Math.abs(a[1]-ID[1]);return [[[ID[0]+d,ID[1]],[ID[0],ID[1]+d],[ID[0]-d,ID[1]],[ID[0],ID[1]-d],[ID[0]+d,ID[1]]]]},star:true},
  lex:{name:'Lessicografiche',geq:(p,q)=>p[0]>q[0]+1e-9||(Math.abs(p[0]-q[0])<=1e-9&&p[1]>=q[1]-1e-9),tex:()=>'\\text{nessuna funzione di utilità}',
    desc:'Conta prima di tutto il bene 1; a parità, il bene 2. Ogni insieme di indifferenza è un solo punto.',
    bg:[],mono:[1,1],why:'Più di un bene qualsiasi migliora sempre: fortemente monotona.',
    curve:a=>[[[a[0],a[1]],[a[0],D]]]},
  prod:{name:'x₁ · x₂',u:p=>p[0]*p[1],tex:()=>'\\uu = x_1x_2',desc:'',
    bg:[[4,4],[8,8],[12,12],[16,16]],
    curve:a=>{const k=a[0]*a[1];if(k<=1e-9)return [[[0,D],[0,0],[D,0]]];const pts=[];for(let i=0;i<=80;i++){const x=k/D+(D-k/D)*Math.pow(i/80,2);pts.push([x,k/x])}return [pts]}},
  max:{name:'max{x₁, x₂}',u:p=>Math.max(p[0],p[1]),tex:()=>'\\uu = \\max\\{x_1,x_2\\}',desc:'',
    bg:[[4,4],[8,8],[12,12],[16,16]],
    curve:a=>{const m=Math.max(a[0],a[1]);return [[[0,m],[m,m],[m,0]]]}}
};
let plotId=0;
function prefPlot(root,o){
  const id='pp'+(++plotId),S=400,x0=46,y0=14,L=340;
  const X=v=>x0+v/D*L,Y=v=>y0+L-v/D*L;
  const st={pref:o.prefs[0],a:o.a.slice(),b:o.b?o.b.slice():null,r:4/3,th:35};
  let bs=[];
  if(o.prefs.length>1){bs=o.prefs.map(k=>{const b=btn(PREFS[k].name);b.onclick=()=>{st.pref=k;draw()};return b});root.append(group(o.pick||'Scegli il consumatore',bs))}
  if(o.legend)root.append(legend(o.legend));
  const wrap=el('div','plot'),cv=el('canvas');cv.width=cv.height=170;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 '+S+' '+S);svg.setAttribute('role','img');
  svg.setAttribute('aria-label',o.label||'Mappa di indifferenza con paniere trascinabile');
  wrap.append(cv,svg);root.append(wrap);
  let rs=null;
  if(o.prefs.includes('lin')){rs=slider('rapporto '+K('\\vv_1/\\vv_2'),0.25,4,0.05,st.r,v=>{st.r=v;draw()});root.append(rs)}
  if(o.tangent){root.append(slider('direzione (gradi)',0,355,5,st.th,v=>{st.th=v;draw()}))}
  const ot=out();root.append(ot);
  const ctx=cv.getContext('2d');
  const geq=(p,q)=>{const P=PREFS[st.pref];return P.geq?P.geq(p,q):P.u(p,st)>=P.u(q,st)-1e-9};
  const path=(pts)=>pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('');
  function draw(){
    const P=PREFS[st.pref];
    bs.forEach((b,i)=>press(b,o.prefs[i]===st.pref));
    if(rs)rs.hidden=st.pref!=='lin';
    let ref=st.a,refName='a';
    if(o.seg&&geq(st.a,st.b)){ref=st.b;refName='b'}
    ctx.clearRect(0,0,170,170);ctx.fillStyle='rgba(88,196,221,.3)';
    const N=85;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const p=[(i+.5)/N*D,(N-j-.5)/N*D];if(geq(p,ref))ctx.fillRect(i*2,j*2,2,2)}
    let s='<defs><clipPath id="'+id+'c"><rect x="'+x0+'" y="'+y0+'" width="'+L+'" height="'+L+'"/></clipPath>'+
      '<marker id="'+id+'g" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+GRN+'"/></marker>'+
      '<marker id="'+id+'r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+RED+'"/></marker></defs>';
    s+='<g clip-path="url(#'+id+'c)">';
    P.bg.forEach(q=>{P.curve(q,st).forEach(c=>{s+='<path d="'+path(c)+'" fill="none" stroke="'+GRAY+'" stroke-width="1.2"/>'})});
    P.curve(ref,st).forEach(c=>{s+='<path d="'+path(c)+'" fill="none" stroke="'+BLUE+'" stroke-width="3"/>'});
    if(o.quad){s+='<rect x="'+X(st.a[0])+'" y="'+Y(D)+'" width="'+(X(D)-X(st.a[0]))+'" height="'+(Y(st.a[1])-Y(D))+'" fill="none" stroke="'+GRN+'" stroke-width="2.5" stroke-dasharray="7 6"/>'}
    let fails=false;
    if(o.seg){const M=60;for(let i=0;i<M;i++){const t0=i/M,t1=(i+1)/M,tm=(t0+t1)/2;
        const p0=[st.a[0]+(st.b[0]-st.a[0])*t0,st.a[1]+(st.b[1]-st.a[1])*t0],p1=[st.a[0]+(st.b[0]-st.a[0])*t1,st.a[1]+(st.b[1]-st.a[1])*t1],pm=[st.a[0]+(st.b[0]-st.a[0])*tm,st.a[1]+(st.b[1]-st.a[1])*tm];
        const good=geq(pm,ref);if(!good)fails=true;
        s+='<line x1="'+X(p0[0]).toFixed(1)+'" y1="'+Y(p0[1]).toFixed(1)+'" x2="'+X(p1[0]).toFixed(1)+'" y2="'+Y(p1[1]).toFixed(1)+'" stroke="'+(good?GRN:RED)+'" stroke-width="4.5" stroke-linecap="round"/>'}}
    let val=0;
    if(o.tangent){const z=st.a,n=Math.hypot(z[0],z[1]),tx=z[0]/n*30,ty=-z[1]/n*30;
      s+='<line x1="'+X(z[0]-tx)+'" y1="'+Y(z[1]-ty)+'" x2="'+X(z[0]+tx)+'" y2="'+Y(z[1]+ty)+'" stroke="#fff" stroke-width="1.8"/>';
      const th=st.th*Math.PI/180,dx=Math.cos(th),dy=Math.sin(th);val=z[1]*dx+z[0]*dy;st.delta=[dx,dy];st.val=val;
      const good=val>1e-9;
      s+='<line x1="'+X(z[0])+'" y1="'+Y(z[1])+'" x2="'+X(z[0]+dx*3.6)+'" y2="'+Y(z[1]+dy*3.6)+'" stroke="'+(good?GRN:RED)+'" stroke-width="3.5" marker-end="url(#'+id+(good?'g':'r')+')"/>'}
    s+='</g>';
    if(P.open){const q=P.open(ref);if(q)s+='<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="4.5" fill="#000" stroke="'+BLUE+'" stroke-width="2"/>'}
    if(P.star)s+='<circle cx="'+X(ID[0])+'" cy="'+Y(ID[1])+'" r="4" fill="'+YEL+'"/><text x="'+(X(ID[0])+8)+'" y="'+(Y(ID[1])-7)+'" font-size="16" font-style="italic" style="fill:'+YEL+';font-family:var(--serif)">x*</text>';
    s+='<line x1="'+x0+'" y1="'+(y0+L)+'" x2="'+(x0+L)+'" y2="'+(y0+L)+'" stroke="#fff" stroke-width="1.5"/><line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+(y0+L)+'" stroke="#fff" stroke-width="1.5"/>';
    [0,10,20].forEach(v=>{s+='<text class="g" x="'+X(v)+'" y="'+(y0+L+20)+'" font-size="13" text-anchor="middle">'+v+'</text>'+(v?'<text class="g" x="'+(x0-8)+'" y="'+(Y(v)+5)+'" font-size="13" text-anchor="end">'+v+'</text>':'')});
    s+='<text class="g" x="'+(x0+L/2)+'" y="'+(S-5)+'" font-size="14" text-anchor="middle">quantità del bene 1</text>'+
       '<text class="g" x="13" y="'+(y0+L/2)+'" font-size="14" text-anchor="middle" transform="rotate(-90 13 '+(y0+L/2)+')">quantità del bene 2</text>';
    const handle=(p,n)=>'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="9" fill="#fff" stroke="#000" stroke-width="2"/>'+
      '<text x="'+(X(p[0])+(p[0]>17?-14:14))+'" y="'+(Y(p[1])+(p[1]>18?24:-10))+'" font-size="19" font-style="italic" text-anchor="'+(p[0]>17?'end':'start')+'" style="font-family:var(--serif);paint-order:stroke;stroke:#000;stroke-width:4px">'+n+'</text>';
    if(st.b)s+=handle(st.b,'b');
    s+=handle(st.a,o.tangent?'z':'a');
    svg.innerHTML=s;
    ot.innerHTML=o.read(st,P,{fails,refName,geq});
  }
  let who='a';
  drag(wrap,(e,start)=>{const [px,py]=svgPoint(svg,e,S,S);
    const lo=o.tangent?1:0,p=[Math.min(D,Math.max(lo,(px-x0)/L*D)),Math.min(D,Math.max(lo,(y0+L-py)/L*D))].map(v=>Math.round(v*10)/10);
    if(start&&st.b){const da=Math.hypot(px-X(st.a[0]),py-Y(st.a[1])),db=Math.hypot(px-X(st.b[0]),py-Y(st.b[1]));who=da<=db?'a':'b'}
    st[who]=p;draw()});
  draw();
}
const SIX=['lin','only2','min1','comp','ideal','lex'];
const bt=p=>'('+tn(p[0])+';\\,'+tn(p[1])+')';
prefPlot($('#map1'),{prefs:SIX,a:[8,6],legend:[[GRAY,'curve di indifferenza'],[BLUE,'curva che passa per a'],['rgba(88,196,221,.45)','buoni almeno quanto a','box']],read:(st,P)=>P.desc+'<br>'+K(P.tex(st))+(P.u?' &nbsp; '+K('a='+bt(st.a)+',\\ \\uu(a)='+tn(P.u(st.a,st))):' &nbsp; '+K('a='+bt(st.a)))});
prefPlot($('#map2'),{prefs:SIX,a:[8,6],quad:true,legend:[[GRAY,'curve di indifferenza'],[BLUE,'curva che passa per a'],['rgba(88,196,221,.45)','buoni almeno quanto a','box'],[GRN,'più di entrambi i beni','dash']],label:'Mappa di indifferenza con il rettangolo dei panieri che hanno più di entrambi i beni',
  read:(st,P)=>'Monotona: <span class="'+(P.mono[0]?'ok">sì':'bad">no')+'</span> &nbsp;·&nbsp; fortemente monotona: <span class="'+(P.mono[1]?'ok">sì':'bad">no')+'</span><br>'+P.why});
prefPlot($('#map3'),{prefs:['prod','comp','lin','ideal','max'],a:[3,15],b:[16,4],seg:true,pick:'Scegli la preferenza',legend:[['rgba(88,196,221,.45)','buoni almeno quanto il peggiore dei due','box'],[GRN,'tratto che resta dentro'],[RED,'tratto che esce']],label:'Due panieri e il segmento che li unisce',
  read:(st,P,x)=>{const w=K(x.refName);
    if(x.fails)return '<span class="bad">Non convessa.</span> Un tratto del segmento è peggiore di '+w+', anche se l\'altro estremo è buono almeno quanto '+w+'.';
    if(st.pref==='max')return 'Qui il segmento resta dentro. Prova a mettere '+K('a')+' e '+K('b')+' ai lati opposti della diagonale: questa preferenza (dal Problema 2 del capitolo) non è convessa.';
    return '<span class="ok">Tutto il segmento è buono almeno quanto '+w+'.</span> Succede per ogni coppia di panieri: la preferenza è convessa.'}});
prefPlot($('#map4'),{prefs:['prod'],a:[7,9],tangent:true,legend:[[BLUE,'curva di indifferenza per z'],['#fff','retta delle valutazioni locali'],[GRN,'spostamento che migliora'],[RED,'spostamento che non migliora']],label:'Curva di indifferenza per z con la retta delle valutazioni locali',
  read:(st)=>{const z=st.a,d=st.delta;
    return K('z='+bt(z)+'\\qquad (\\vv_1,\\vv_2)=(z_2,z_1)='+bt([z[1],z[0]]))+'<br>'+
      K('\\vv_1\\delta_1+\\vv_2\\delta_2 = '+tn(st.val))+' &nbsp; '+(st.val>1e-9?'<span class="ok">Positivo:</span> un piccolo passo in questa direzione porta a un paniere preferito a '+K('z')+'.'
      :'<span class="bad">Non positivo:</span> nessun piccolo passo in questa direzione migliora.')}});

/* Continuità (panieri, lessicografiche) */
(function(){
  const root=$('#cont4');let e=.5;
  const svg=el('div');svg.style.cssText='width:100%;max-width:22rem';
  const sl=slider('raggio '+K('\\epsi'),0.05,0.6,0.05,e,v=>{e=v;draw()}),o=out();root.append(legend([[ORG,'panieri a distanza minore di ε','box'],[RED,'il paniere a','dot']]),svg,sl,o);
  const X=v=>50+v*110,Y=v=>300-v*110;
  function draw(){
    const ax=1-e/2;
    let s='<defs><clipPath id="c4c"><rect x="50" y="10" width="290" height="290"/></clipPath></defs>'+
      '<line x1="50" y1="300" x2="330" y2="300" stroke="#fff" stroke-width="1.5"/><line x1="50" y1="300" x2="50" y2="14" stroke="#fff" stroke-width="1.5"/>'+
      '<line x1="'+X(1)+'" y1="300" x2="'+X(1)+'" y2="14" stroke="'+GRAY+'" stroke-width="1.2" stroke-dasharray="4 6"/>'+
      '<g clip-path="url(#c4c)"><circle cx="'+X(1)+'" cy="'+Y(2)+'" r="'+e*110+'" fill="'+ORG+'" fill-opacity=".18" stroke="'+ORG+'" stroke-width="2"/>'+
      '<circle cx="'+X(1)+'" cy="'+Y(0)+'" r="'+e*110+'" fill="'+ORG+'" fill-opacity=".18" stroke="'+ORG+'" stroke-width="2"/></g>'+
      '<circle cx="'+X(1)+'" cy="'+Y(2)+'" r="6" fill="#fff"/><circle cx="'+X(1)+'" cy="'+Y(0)+'" r="6" fill="#fff"/>'+
      '<circle cx="'+X(ax)+'" cy="'+Y(2)+'" r="6" fill="'+RED+'"/>'+
      '<text x="'+(X(1)+12)+'" y="'+(Y(2)-10)+'" font-size="19" font-style="italic" style="font-family:var(--serif)">x</text>'+
      '<text x="'+(X(1)+12)+'" y="'+(Y(0)-12)+'" font-size="19" font-style="italic" style="font-family:var(--serif)">y</text>'+
      '<text x="'+(X(ax)-10)+'" y="'+(Y(2)-10)+'" font-size="19" font-style="italic" text-anchor="end" style="fill:'+RED+';font-family:var(--serif)">a</text>'+
      '<text class="g" x="'+X(1)+'" y="320" font-size="13" text-anchor="middle">1</text><text class="g" x="'+X(2)+'" y="320" font-size="13" text-anchor="middle">2</text>'+
      '<text class="g" x="40" y="'+(Y(2)+5)+'" font-size="13" text-anchor="end">2</text><text class="g" x="40" y="'+(Y(1)+5)+'" font-size="13" text-anchor="end">1</text>'+
      '<text class="g" x="200" y="341" font-size="14" text-anchor="middle">quantità del bene 1</text>'+
      '<text class="g" x="13" y="160" font-size="14" text-anchor="middle" transform="rotate(-90 13 160)">quantità del bene 2</text>';
    svg.innerHTML='<svg viewBox="0 0 350 346" role="img" aria-label="I panieri x e y con i loro intorni di raggio epsilon">'+s+'</svg>';
    o.innerHTML=K('a=('+tn(ax)+';\\,2)')+' dista '+K('\\epsi/2='+tn(e/2))+' da '+K('x')+', eppure '+K('y \\spf a')+': ha meno del bene 1.';
  }
  draw();
})();

/* Operazioni sui panieri: il segmento fra x e y */
(function(){
  const root=$('#bund'),S=400,x0=46,y0=14,L=340;
  const X=v=>x0+v/D*L,Y=v=>y0+L-v/D*L;
  const st={x:[4,15],y:[16,5],l:.25};
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 '+S+' '+S);svg.setAttribute('role','img');
  svg.setAttribute('aria-label','Due panieri x e y e il paniere intermedio sul segmento che li unisce');svg.style.cssText='max-width:26rem;touch-action:none;cursor:grab';
  const o=out();
  root.append(legend([['#fff','panieri x e y','dot'],[TEAL,'paniere intermedio','dot']]),svg,slider('peso '+K('\\lam')+' su '+K('x'),0,1,0.05,st.l,v=>{st.l=v;draw()}),o);
  function draw(){
    const z=[st.l*st.x[0]+(1-st.l)*st.y[0],st.l*st.x[1]+(1-st.l)*st.y[1]];
    let s='<line x1="'+x0+'" y1="'+(y0+L)+'" x2="'+(x0+L)+'" y2="'+(y0+L)+'" stroke="#fff" stroke-width="1.5"/><line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+(y0+L)+'" stroke="#fff" stroke-width="1.5"/>';
    [0,10,20].forEach(v=>{s+='<text class="g" x="'+X(v)+'" y="'+(y0+L+20)+'" font-size="13" text-anchor="middle">'+v+'</text>'+(v?'<text class="g" x="'+(x0-8)+'" y="'+(Y(v)+5)+'" font-size="13" text-anchor="end">'+v+'</text>':'')});
    s+='<text class="g" x="'+(x0+L/2)+'" y="'+(S-5)+'" font-size="14" text-anchor="middle">quantità del bene 1</text>'+
       '<text class="g" x="13" y="'+(y0+L/2)+'" font-size="14" text-anchor="middle" transform="rotate(-90 13 '+(y0+L/2)+')">quantità del bene 2</text>';
    s+='<line x1="'+X(st.x[0])+'" y1="'+Y(st.x[1])+'" x2="'+X(st.y[0])+'" y2="'+Y(st.y[1])+'" stroke="'+GRAY+'" stroke-width="2"/>';
    const h=(p,n)=>'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="9" fill="#fff" stroke="#000" stroke-width="2"/>'+
      '<text x="'+(X(p[0])+(p[0]>17?-14:14))+'" y="'+(Y(p[1])+(p[1]>18?24:-10))+'" font-size="19" font-style="italic" text-anchor="'+(p[0]>17?'end':'start')+'" style="font-family:var(--serif);paint-order:stroke;stroke:#000;stroke-width:4px">'+n+'</text>';
    s+=h(st.x,'x')+h(st.y,'y')+'<circle cx="'+X(z[0])+'" cy="'+Y(z[1])+'" r="7" fill="'+TEAL+'" stroke="#000" stroke-width="2"/>';
    svg.innerHTML=s;
    o.innerHTML=K('x='+bt(st.x)+'\\qquad y='+bt(st.y))+'<br>'+K(tn(st.l)+'\\,x+'+tn(1-st.l)+'\\,y='+bt(z));
  }
  let who='x';
  drag(svg,(e,start)=>{const [px,py]=svgPoint(svg,e,S,S);
    const p=[clamp((px-x0)/L*D,0,D),clamp((y0+L-py)/L*D,0,D)].map(v=>Math.round(v*2)/2);
    if(start){const da=Math.hypot(px-X(st.x[0]),py-Y(st.x[1])),db=Math.hypot(px-X(st.y[0]),py-Y(st.y[1]));who=da<=db?'x':'y'}
    st[who]=p;draw()});
  draw();
})();
};
QZ['6a']=()=>[
 {q:'Che cos\'altro ti senti di concludere sulle sue preferenze?',
  o:['Preferisce C a B','Preferisce A a C','Preferisce D ad A','Preferisce E a B'],a:0,
  e:'C sta a metà strada fra B e A: se andare fino ad A migliora, è naturale che migliori anche fermarsi in C.',h:'Pensa a un candidato che sta fra i due che la persona ha già confrontato.'}
];
QZ['6']=()=>[
 {q:'Quale dei sei esempi non è monotono?',
  o:['Complementari','Paniere ideale','Lessicografiche','Conta solo il bene 2'],a:1,
  e:'Oltre il paniere ideale, avere di più di entrambi i beni allontana dall\'ideale.',h:'Cerca la mappa in cui il rettangolo tratteggiato esce dall\'area azzurra.'},
 {q:'Le preferenze lessicografiche sui panieri sono…',
  o:['fortemente monotone e convesse, ma non continue','continue, ma non monotone','monotone e continue, ma non convesse','né monotone né convesse'],a:0,
  e:'Più di un bene migliora sempre e le vie di mezzo non peggiorano; ma un passo minuscolo a sinistra ribalta il confronto.',h:'Due delle quattro proprietà valgono, le altre due no.'},
 {q:'Che cosa chiede la convessità?',
  o:['Se '+K('a \\pf b')+', ogni paniere sul segmento fra '+K('a')+' e '+K('b')+' è buono almeno quanto '+K('b'),'Se '+K('a \\pf b')+', ogni paniere sul segmento è buono almeno quanto '+K('a'),
     'Le curve di indifferenza sono rette','La funzione di utilità è concava'],a:0,
  e:'Andare da '+K('b')+' verso qualcosa di almeno altrettanto buono non peggiora, nemmeno fermandosi a metà.',h:'Il confronto è con il peggiore dei due estremi.'},
 {q:'Per la preferenza rappresentata da '+K('\\uu = x_1x_2')+', una coppia di valutazioni locali in '+K('z')+' è…',
  o:[K('(z_1,\\,z_2)'),K('(z_2,\\,z_1)'),K('(1,\\,1)'),K('(1,\\,0)')],a:1,
  e:'Sono le derivate parziali di '+K('\\uu')+': rispetto a '+K('x_1')+' viene '+K('x_2')+', e viceversa.',h:'Calcola le due derivate parziali di '+K('x_1x_2')+'.'},
 {q:'Sempre con '+K('\\uu = x_1x_2')+', nel paniere '+K('z=(7,\\,9)')+' il consumatore fa un piccolo passo nella direzione '+K('(\\delta_1,\\delta_2)=(1,\\,-1)')+': un po\' più di bene 1, altrettanto meno di bene 2. Quanto vale '+K('\\vv_1(z)\\delta_1+\\vv_2(z)\\delta_2')+', e che cosa significa?',
  o:['2: il passo migliora','−2: il passo non migliora','0: resta indifferente','16: il passo migliora'],a:0,
  e:'Le valutazioni locali sono '+K('(9,\\,7)')+', quindi '+K('9\\cdot 1+7\\cdot(-1)=2 > 0')+': un passo abbastanza piccolo porta a un paniere preferito.',h:'Le valutazioni locali in '+K('z')+' sono '+K('(z_2,\\,z_1)')+': moltiplicale per le due componenti dello spostamento e somma.'},
 {q:'Quale proprietà di una funzione di utilità '+K('\\uu')+' equivale alla convessità della preferenza che rappresenta?',
  o:['Essere concava','Essere quasi-concava','Essere crescente in entrambi i beni','Essere continua'],a:1,
  e:'Una '+K('\\uu')+' concava basta, ma non è necessaria: '+K('(\\min\\{x_1,x_2\\})^2')+' non è concava e rappresenta una preferenza convessa. La condizione esatta è '+K('\\uu(\\lam a+(1-\\lam)b) \\ge \\min\\{\\uu(a),\\uu(b)\\}')+'.',
  h:'Una delle risposte è sufficiente ma non necessaria. Quale resiste a qualunque trasformazione crescente di '+K('\\uu')+'?'}
];


INIT[7]=function(){
/* L'insieme di bilancio */
(function(){
  const root=$('#budget5'),pl=plane(20,[0,10,20],'Insieme di bilancio al variare di prezzo, ricchezza e scala');
  const st={p1:2,w:12,l:1},o=out();
  root.append(legend([[GRN,'insieme di bilancio','box'],[GRN,'retta di bilancio']]),pl.svg,
    slider('prezzo del bene 1',0.5,4,0.1,st.p1,v=>{st.p1=v;draw()}),
    slider('ricchezza',4,20,1,st.w,v=>{st.w=v;draw()}),
    slider('moltiplica tutto per '+K('\\lam'),0.5,3,0.1,st.l,v=>{st.l=v;draw()}),o);
  function draw(){
    const p1=st.p1*st.l,p2=st.l,w=st.w*st.l,i1=w/p1,i2=w/p2;
    let s=pl.tri(p1,p2,w,GRN)+pl.bline(p1,p2,w,GRN),m='';
    if(i1<=20)m+='<circle cx="'+pl.X(i1)+'" cy="'+pl.Y(0)+'" r="4.5" fill="'+ORG+'"/>';
    if(i2<=20)m+='<circle cx="'+pl.X(0)+'" cy="'+pl.Y(i2)+'" r="4.5" fill="'+ORG+'"/>';
    pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+m;
    o.innerHTML=K('\\pu='+tn(p1)+'\\qquad \\pd='+tn(p2)+'\\qquad \\wl='+tn(w))+'<br>La retta taglia gli assi in '+K('\\wl/\\pu='+tn(i1))+' e '+K('\\wl/\\pd='+tn(i2))+
      ' (i punti arancioni) e ha pendenza '+K('-\\pu/\\pd=-'+tn(p1/p2))+'.';
  }
  draw();
})();

/* Quattro regole di comportamento */
(function(){
  const root=$('#rules5'),W=12,pl=plane(20,[0,10,20],'Paniere scelto da una regola di comportamento al variare dei prezzi');
  const RU=[
    {t:'tutto sul bene meno caro',f:(a,b)=>Math.abs(a-b)<1e-9?[W/(2*a),W/(2*b)]:a<b?[W/a,0]:[0,W/b],d:'Se i prezzi sono uguali, divide la ricchezza a metà.'},
    {t:'stesse quantità dei due beni',f:(a,b)=>[W/(a+b),W/(a+b)],d:'Compra '+'la stessa quantità dei due beni e spende tutto.'},
    {t:'metà della ricchezza per bene',f:(a,b)=>[W/(2*a),W/(2*b)],d:'Spende 6 per ciascun bene, qualunque siano i prezzi.'},
    {t:'bene 1 fino a 7 unità, poi bene 2',f:(a,b)=>W/a<=7?[W/a,0]:[7,(W-7*a)/b],d:'Compra bene 1 finché arriva a 7 unità; quello che avanza va nel bene 2.'}];
  const st={r:0,p1:1,p2:1.5},o=out();
  const bs=RU.map((r,i)=>{const b=btn(r.t);b.onclick=()=>{st.r=i;draw()};return b});
  root.append(group('Scegli la regola di comportamento',bs),legend([[GRN,'insieme di bilancio','box'],[PINK,'paniere scelto','dot']]),pl.svg,
    slider('prezzo del bene 1',0.6,3,0.1,st.p1,v=>{st.p1=v;draw()}),slider('prezzo del bene 2',0.6,3,0.1,st.p2,v=>{st.p2=v;draw()}),o);
  function draw(){
    bs.forEach((b,i)=>press(b,i===st.r));
    const x=RU[st.r].f(st.p1,st.p2);
    pl.svg.innerHTML=pl.defs+pl.clip(pl.tri(st.p1,st.p2,W,GRN)+pl.bline(st.p1,st.p2,W,GRN))+pl.axes()+pl.dot(x,PINK,8);
    o.innerHTML=RU[st.r].d+'<br>'+K('\\dx((\\pu,\\pd),\\wl)='+pt(x))+': spende '+fmt(st.p1*x[0])+' per il bene 1 e '+fmt(st.p2*x[1])+' per il bene 2.';
  }
  draw();
})();

/* Domanda regolare, domanda incrociata, funzione di Engel */
(function(){
  const root=$('#curves5');
  const C=[
    {t:'metà per bene: x₁ · x₂',f:(p,w)=>[w/(2*p),w/2],d:'Se il bene 1 rincara ne compra meno (bene regolare), mentre la quantità del bene 2 non reagisce. Se la ricchezza sale compra più bene 1 (bene normale).'},
    {t:'complementari: min{x₁, x₂}',f:(p,w)=>[w/(p+1),w/(p+1)],d:'Le due quantità sono sempre uguali: se il bene 1 rincara scendono entrambe. Se la ricchezza sale compra più bene 1 (bene normale).'},
    {t:'x₁ + √x₂',f:(p,w)=>2*Math.sqrt(w)>=p?[w/p-p/4,p*p/4]:[0,w],d:'Se il bene 1 rincara ne compra meno e passa al bene 2: la domanda incrociata sale, finché il bene 1 sparisce dal paniere. Dove ne compra, la funzione di Engel sale; dove non ne compra, resta a zero.'}];
  const st={c:0,p:2,w:12},o=out();o.style.minHeight='5.2em';
  const bs=C.map((r,i)=>{const b=btn(r.t);b.onclick=()=>{st.c=i;draw()};return b});
  const trio=el('div','trio');
  const panels=[['Domanda regolare del bene 1','prezzo del bene 1','bene 1'],['Domanda incrociata del bene 2','prezzo del bene 1','bene 2'],['Funzione di Engel del bene 1','ricchezza','bene 1']].map(([t,xl,yl])=>{
    const d=el('div');d.append(el('h4','',t));const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 240 214');svg.setAttribute('role','img');svg.setAttribute('aria-label',t);
    d.append(svg);trio.append(d);return {svg,xl,yl}});
  root.append(group('Scegli il consumatore',bs),legend([[PINK,'quantità domandata'],['#fff','valori correnti','dot']]),trio,
    slider('prezzo del bene 1',0.5,4,0.1,st.p,v=>{st.p=v;draw()}),slider('ricchezza',2,20,1,st.w,v=>{st.w=v;draw()}),o);
  const nice=m=>{const e=Math.pow(10,Math.floor(Math.log10(m))),f=m/e;return (f<=1?1:f<=2?2:f<=5?5:10)*e};
  function panel(P,fn,lo,hi,cur){
    const ax=40,ay=12,aw=186,ah=154,N=70,pts=[];let mx=0;
    for(let i=0;i<=N;i++){const t=lo+(hi-lo)*i/N,v=fn(t);pts.push([t,v]);mx=Math.max(mx,v)}
    const ym=nice(Math.max(mx,1)*1.05),X=t=>ax+(t-lo)/(hi-lo)*aw,Y=v=>ay+ah-v/ym*ah;
    let s='<line x1="'+ax+'" y1="'+(ay+ah)+'" x2="'+(ax+aw)+'" y2="'+(ay+ah)+'" stroke="#fff" stroke-width="1.5"/><line x1="'+ax+'" y1="'+ay+'" x2="'+ax+'" y2="'+(ay+ah)+'" stroke="#fff" stroke-width="1.5"/>';
    s+='<text class="g" x="'+(ax-6)+'" y="'+(ay+6)+'" font-size="14" text-anchor="end">'+fmt(ym)+'</text><text class="g" x="'+(ax-6)+'" y="'+(ay+ah+4)+'" font-size="14" text-anchor="end">0</text>';
    s+='<text class="g" x="'+ax+'" y="'+(ay+ah+18)+'" font-size="14" text-anchor="middle">'+fmt(lo)+'</text><text class="g" x="'+(ax+aw)+'" y="'+(ay+ah+18)+'" font-size="14" text-anchor="middle">'+fmt(hi)+'</text>';
    s+='<text class="g" x="'+(ax+aw/2)+'" y="'+(ay+ah+38)+'" font-size="15" text-anchor="middle">'+P.xl+'</text>';
    s+='<text class="g" x="13" y="'+(ay+ah/2)+'" font-size="15" text-anchor="middle" transform="rotate(-90 13 '+(ay+ah/2)+')">'+P.yl+'</text>';
    s+='<path d="'+pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')+'" fill="none" stroke="'+PINK+'" stroke-width="3"/>';
    s+='<circle cx="'+X(cur)+'" cy="'+Y(fn(cur))+'" r="6" fill="#fff" stroke="#000" stroke-width="2"/>';
    P.svg.innerHTML=s;
  }
  function draw(){
    bs.forEach((b,i)=>press(b,i===st.c));
    const f=C[st.c].f;
    panel(panels[0],p=>f(p,st.w)[0],0.5,4,st.p);
    panel(panels[1],p=>f(p,st.w)[1],0.5,4,st.p);
    panel(panels[2],w=>f(st.p,w)[0],2,20,st.w);
    o.innerHTML=K('\\dx(('+tn(st.p)+',\\,1),\\,'+tn(st.w)+')='+pt(f(st.p,st.w)))+'<br>'+C[st.c].d;
  }
  draw();
})();

/* Sentiero di espansione della ricchezza e curva di offerta (qualitativi, ridisegnati dalle slide) */
(function(){
  const root=$('#paths7'),duo=el('div','duo');
  root.append(legend([[GRN,'rette di bilancio'],[PINK,'panieri scelti','dot'],[BLUE,'curva che li unisce'],[RED,'tratto in cui la quantità scende']]),duo);
  /* sinistra: prezzi (1,1), ricchezza 6, 10, 14 */
  (function(){const m=mini(15,280);let s='';
    [6,10,14].forEach(w=>{s+=m.bl(1,1,w,GRN,2)});
    s+=m.spline([[0,0],[2.4,1],[4,2],[5.5,4.5]],BLUE)+'<g class="vr1">'+m.spline([[5.5,4.5],[5.2,7],[4.5,9.5]],RED,3.4)+'</g>';
    [[4,2,'w'],[5.5,4.5,'w′'],[4.5,9.5,'w″']].forEach(q=>{s+=m.dot(q,PINK)+m.lab(q,q[2],10,-6)});
    s+=m.lab([6.1,7.6],'bene 1 inferiore',0,0,RED,13);
    cell(duo,'La ricchezza sale: '+K('\\wl \\lt \\wl\' \\lt \\wl\'\''),m.axes()+s,m.S,m.H,'Tre rette di bilancio parallele e il sentiero di espansione della ricchezza che piega verso sinistra nell\'ultimo tratto',
      'Fra '+K('\\wl\'')+' e '+K('\\wl\'\'')+' la quantità del bene 1 scende: lì il bene 1 è inferiore.');
  })();
  /* destra: w=10, p1=1, p2 = 2, 1,25, 0,8 */
  (function(){const m=mini(14,280);let s='';
    [2,1.25,0.8].forEach(p=>{s+=m.bl(1,p,10,GRN,2)});
    s+=m.spline([[9,0.4],[6,2],[3.75,5]],BLUE)+'<g class="vr2">'+m.spline([[3.75,5],[5.2,4.8],[6.8,4]],RED,3.4)+'</g>';
    [[6,2],[3.75,5],[6.8,4]].forEach(q=>{s+=m.dot(q,PINK)});
    s+=m.lab([0.9,4.55],'p₂',4,-7,ORG,14)+m.lab([0.9,7.28],'p₂′',4,-7,ORG,14)+m.lab([0.9,11.4],'p₂″',4,-7,ORG,14);
    s+=m.lab([3.75,5],'x₂ = 5',8,-10,'#fff',13)+m.lab([6.8,4],'x₂ = 4',10,2,'#fff',13)+m.lab([6,2],'x₂ = 2',-10,16,'#fff',13,'end');
    s+=tx(m.X(10),m.Y(0)+17,'w/p₁',{s:13,f:GRAY});
    cell(duo,'Il prezzo del bene 2 scende: '+K('\\pd \\gt \\pd\' \\gt \\pd\'\''),m.axes()+s,m.S,m.H,'Tre rette di bilancio che ruotano attorno a w su p1 e la curva di offerta che nell\'ultimo tratto torna verso il basso',
      'Da '+K('\\pd\'')+' a '+K('\\pd\'\'')+' il bene 2 costa meno, eppure se ne compra meno: da 5 a 4.');
  })();
})();
/* Esempio: tutto sul bene più caro */
(function(){
  const root=$('#exp5'),pl=plane(2.4,[0,1,2],'Due insiemi di bilancio e i panieri scelti da ciascuno');
  const st={r:0},o=out();
  const bs=['tutto sul bene più caro','tutto sul bene meno caro'].map((t,i)=>{const b=btn(t);b.onclick=()=>{st.r=i;draw()};return b});
  root.append(group('Scegli la regola di comportamento',bs),legend([[GRN,'bilancio con prezzi (1, 2)','box'],[PUR,'bilancio con prezzi (2, 1)','box'],['#fff','panieri scelti','dot']]),pl.svg,o);
  function draw(){
    bs.forEach((b,i)=>press(b,i===st.r));
    const a=st.r===0?[0,1]:[2,0],b=st.r===0?[1,0]:[0,2];
    const s=pl.tri(1,2,2,GRN,.3)+pl.tri(2,1,2,PUR,.3)+pl.bline(1,2,2,GRN)+pl.bline(2,1,2,PUR);
    pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+pl.dot(a,'#fff',8)+pl.dot(b,'#fff',8)+
      (st.r===0?pl.lab(a,'a',14,-8)+pl.lab(b,'b',10,-14):pl.lab(a,'a',-4,-16)+pl.lab(b,'b',14,6));
    o.innerHTML=st.r===0
      ?K('a='+pt(a))+' è scelto dal verde, '+K('b='+pt(b))+' dal viola.<br><span class="bad">Contraddizione:</span> '+K('b')+' sta all\'interno del verde, quindi '+K('a \\spf b')+'; ma '+K('a')+' sta all\'interno del viola, quindi '+K('b \\spf a')+'.'
      :K('a='+pt(a))+' è scelto dal verde, '+K('b='+pt(b))+' dal viola.<br><span class="ok">Nessun conflitto:</span> '+K('b')+' non è acquistabile nel verde e '+K('a')+' non lo è nel viola. La regola è razionalizzata da '+K('\\uu=x_1+x_2')+'.';
  }
  draw();
})();

/* Assioma debole delle preferenze rivelate */
(function(){
  const root=$('#warp5'),pl=plane(10,[0,5,10],'Due insiemi di bilancio con le scelte a e b trascinabili sulle rispettive rette');
  pl.svg.style.touchAction='none';pl.svg.style.cursor='grab';
  const st={a:1,b:1},o=out();o.style.minHeight='6.8em';
  root.append(legend([[GRN,'bilancio con prezzi (1, 2)','box'],[PUR,'bilancio con prezzi (2, 1)','box'],['#fff','scelte a e b','dot']]),pl.svg,o);
  const A=()=>[st.a,(10-st.a)/2],B=()=>[(10-st.b)/2,st.b];
  function draw(){
    const a=A(),b=B(),cb=r2(b[0]+2*b[1]),ca=r2(2*a[0]+a[1]),e=1e-6;
    const s=pl.tri(1,2,10,GRN,.3)+pl.tri(2,1,10,PUR,.3)+pl.bline(1,2,10,GRN)+pl.bline(2,1,10,PUR);
    pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+pl.dot(a,'#fff',9)+pl.dot(b,'#fff',9)+pl.lab(a,'a',12,-12)+pl.lab(b,'b',12,-12);
    const aRb=cb<=10+e,aPb=cb<10-e,bRa=ca<=10+e,bPa=ca<10-e;
    const line=(x,y,c,R,P)=>'Ai prezzi del '+c+' '+K(y)+' costa '+fmt(x)+': '+(P?K(R)+' è rivelato migliore di '+K(y)+'.':Rr(x)?K(R)+' è rivelato buono almeno quanto '+K(y)+'.':'non era acquistabile, e la scelta di '+K(R)+' non rivela nulla.');
    const Rr=x=>x<=10+e;
    const viol=(aRb&&bPa)||(bRa&&aPb);
    o.innerHTML=K('a='+pt(a)+'\\qquad b='+pt(b))+'<br>'+line(cb,'b','verde','a',aPb)+'<br>'+line(ca,'a','viola','b',bPa)+'<br>'+
      (viol?'<span class="bad">L\'assioma debole è violato.</span>':'<span class="ok">L\'assioma debole è rispettato.</span>');
  }
  let who='a';
  drag(pl.svg,(e,start)=>{const [px,py]=svgPoint(pl.svg,e,S,S),vx=(px-x0)/L*10,vy=(y0+L-py)/L*10;
    if(start){const a=A(),b=B();who=Math.hypot(vx-a[0],vy-a[1])<=Math.hypot(vx-b[0],vy-b[1])?'a':'b'}
    if(who==='a')st.a=r1(clamp((vx+2.5-vy/2)/1.25,0,10));else st.b=r1(clamp((vy+2.5-vx/2)/1.25,0,10));
    draw()});
  draw();
})();

/* Assioma debole: le cinque situazioni della figura delle slide */
(function(){
  const root=$('#warpEx7'),g=el('div','multi');
  root.append(legend([[GRN,'bilancio da cui si sceglie x′','box'],[PUR,'bilancio da cui si sceglie x″','box']]),g);
  const X=[10/3,10/3],lo=[4.4,1.2],hi=[1,8],fr=[7,1.5],fl=[1.5,4.25];
  const C=[
    ['(a)',lo,fr,true,K('x\'')+' era acquistabile nel viola; '+K('x\'\'')+' non lo era nel verde.'],
    ['(b)',hi,fr,true,'Nessuno dei due era acquistabile nell\'altro bilancio: le scelte non rivelano nulla.'],
    ['(c)',X,fr,true,K('x\'')+' sta sulla retta viola; '+K('x\'\'')+' non era acquistabile nel verde.'],
    ['(d)',X,fl,false,K('x\'\'')+' era acquistabile nel verde e '+K('x\'')+' nel viola.'],
    ['(e)',lo,fl,false,'Ciascuno dei due era acquistabile, con margine, nell\'altro bilancio.']];
  C.forEach(c=>{const m=mini(11,220);
    let s=m.tri(2,1,10,GRN,.28)+m.tri(1,2,10,PUR,.28)+m.bl(2,1,10,GRN)+m.bl(1,2,10,PUR);
    s+=m.dot(c[1],'#fff')+m.dot(c[2],'#fff');
    s+=c[1]===lo?m.lab(c[1],'x′',-9,6,'#fff',15,'end'):m.lab(c[1],'x′',c[1]===hi?10:8,-8,'#fff',15,'start');
    s+=m.lab(c[2],'x″',c[2]===fl?2:6,c[2]===fl?31:-10,'#fff',15,'start');
    cell(g,c[0],m.axes()+s,m.S,m.H,'Situazione '+c[0]+': assioma debole '+(c[3]?'rispettato':'violato'),
      '<span class="'+(c[3]?'ok':'bad')+'">'+(c[3]?'Rispettato.':'Violato.')+'</span> '+c[4]);
  });
})();
/* Compensazione di Slutsky: un solo disegno */
(function(){
  const root=$('#slut7'),pl=plane(20,[0,10,20],'Aumento del prezzo del bene 1 con ricchezza compensata: la nuova retta passa per il vecchio paniere a');
  const a=[6,6],b=[4.5,9];
  let s='<g class="vs1">'+pl.tri(2,1,18,GRN)+'</g>'+pl.bline(1,1,12,GRAY,'stroke-dasharray="6 6"').replace('stroke-width="3"','stroke-width="2"')+'<g class="vs1">'+pl.bline(2,1,18,GRN)+'</g>';
  s+='<line class="vs2" x1="'+pl.X(6)+'" y1="'+pl.Y(6)+'" x2="'+pl.X(9)+'" y2="'+pl.Y(0)+'" stroke="'+RED+'" stroke-width="5" stroke-linecap="round"/>';
  pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+pl.dot(a,'#fff',9)+pl.lab(a,'a',14,4)+'<g class="vs3">'+pl.dot(b,PINK,8)+pl.lab(b,'b',14,-8,PINK)+'</g>'+
     '<text class="g" x="'+(pl.X(12)+7)+'" y="'+(pl.Y(0)-8)+'" font-size="13" text-anchor="start" style="paint-order:stroke;stroke:#000;stroke-width:4px">prima</text>'+
    '<text class="vs1" x="'+(pl.X(2.2)+8)+'" y="'+(pl.Y(13.6))+'" font-size="13" style="fill:'+GRN+';paint-order:stroke;stroke:#000;stroke-width:4px">dopo, compensata</text>';
  root.append(legend([[GRAY,'retta di bilancio di partenza','dash'],[GRN,'bilancio compensato','box'],['#fff','vecchia scelta a','dot'],[PINK,'nuova scelta b','dot'],[RED,'tratto vietato dall\'assioma debole']]),pl.svg);
})();
/* Beatty e Crawford: quote che superano il test e insiemi annidati */
(function(){
  const root=$('#bc7');
  const W=520,rows=[['famiglie vere',95.7,'95,7%',PINK],['famiglie simulate, scelte a caso',91.2,'circa 91%',GRAY]];
  let s='';rows.forEach((r,k)=>{const y=14+k*52;
    s+=tx(0,y+12,r[0],{a:'start',s:14,f:'#fff'})+'<rect x="0" y="'+(y+20)+'" width="'+(W-90)+'" height="16" fill="#1c1c1c"/><rect class="vbar" x="0" y="'+(y+20)+'" width="'+((W-90)*r[1]/100).toFixed(1)+'" height="16" fill="'+r[3]+'"/><g class="vpct">'+tx(W-80,y+34,r[2],{a:'start',s:15,f:'#fff'})+'</g>'});
  svgBox(root,W,116,s,'Quota di famiglie che supera il test di razionalità: 95,7 per cento delle famiglie vere, circa 91 per cento di quelle simulate','32rem');
  const duo=el('div','duo');root.append(legend([[GRN,'primo bilancio','box'],[PUR,'secondo bilancio','box'],['#fff','scelte','dot']]),duo);
  (function(){const m=mini(11,240);
    const s=m.tri(1,1.1,10,PUR,.25)+m.tri(1,1,6,GRN,.4)+m.bl(1,1.1,10,PUR)+m.bl(1,1,6,GRN)+m.dot([2,4],'#fff')+m.dot([6.7,3],'#fff')+m.dot([4.5,1.5],'#fff',4)+m.dot([1,5],'#fff',4)+m.dot([3.4,6],'#fff',4)+m.dot([8.2,1.64],'#fff',4);
    cell(duo,'Uno dentro l\'altro',m.axes()+s,m.S,m.H,'Due insiemi di bilancio annidati','Ovunque cadano le due scelte, quella dal bilancio grande non era acquistabile nel piccolo: <span class="ok">mai una violazione.</span>')})();
  (function(){const m=mini(11,240);
    const s=m.tri(2,1,10,GRN,.28)+m.tri(1,2,10,PUR,.28)+m.bl(2,1,10,GRN)+m.bl(1,2,10,PUR)+m.dot([4.4,1.2],'#fff')+m.dot([1.5,4.25],'#fff');
    cell(duo,'Che si incrociano',m.axes()+s,m.S,m.H,'Due insiemi di bilancio che si incrociano','Qui due scelte possono contraddirsi: <span class="bad">il test può fallire.</span>')})();
})();
};
QZ['7a']=()=>[
 {q:'I prezzi sono '+K('(\\pu,\\pd)=(2,\\,4)')+' e la ricchezza è '+K('\\wl=20')+'. Quale di questi panieri sta sulla retta di bilancio?',
  o:[K('(5;\\,3)'),K('(4;\\,3)'),K('(2;\\,2)'),K('(10;\\,5)')],a:1,
  e:K('2\\cdot 4+4\\cdot 3=20')+': costa esattamente tutta la ricchezza.',h:'Calcola il costo '+K('\\pu x_1+\\pd x_2')+' di ogni paniere: sulla retta deve fare esattamente 20.'}
];

QZ['7b']=()=>[
 {q:'Nell\'esempio qui sopra prendi '+K('\\bet=1/2')+', prezzi '+K('(1,\\,1)')+' e ricchezza 10. Quanto spende in tutto il consumatore?',
  o:['10','5','7,5','2,5'],a:2,
  e:'Compra '+K('\\dx_1=\\tfrac12\\cdot 10=5')+' e '+K('\\dx_2=\\tfrac14\\cdot 10=2{,}5')+': spende 7,5 e ne avanza 2,5. La legge di Walras è violata, l\'omogeneità di grado zero no.',
  h:'Calcola le due quantità con la formula, poi il costo ai prezzi '+K('(1,\\,1)')+'.'}
];
QZ['7c']=()=>[
 {q:'Nel riquadro di destra, quando il prezzo del bene 2 scende da '+K('\\pd\'')+' a '+K('\\pd\'\'')+' la quantità comprata del bene 2 passa da 5 a 4. In quel tratto il bene 2 è…',
  o:['normale','un bene di Giffen','regolare: rispetta la legge della domanda','inferiore, perché la ricchezza è scesa'],a:1,
  e:'Prezzo e quantità si muovono nella stessa direzione: '+K('\\partial \\dx_2/\\partial \\pd \\gt 0')+'. È la definizione di bene di Giffen. La ricchezza in denaro non è cambiata.',
  h:'Confronta il verso in cui si muove il prezzo con quello in cui si muove la quantità.'}
];
QZ['7']=()=>[
 {q:'I due prezzi e la ricchezza triplicano. Che cosa succede all\'insieme di bilancio?',
  o:['Diventa tre volte più grande','Diventa tre volte più piccolo','Resta identico','La retta di bilancio diventa più ripida'],a:2,
  e:'Moltiplicare per 3 i due lati della disuguaglianza non cambia quali panieri la soddisfano: contano solo i rapporti.',h:'Riguarda il terzo cursore nella figura dell\'insieme di bilancio.'},
 {q:'Con prezzi '+K('(1,\\,2)')+' e ricchezza 10 un consumatore sceglie '+K('a=(2;\\,4)')+'. Con prezzi '+K('(2,\\,1)')+' e ricchezza 10 sceglie '+K('b=(4;\\,2)')+'. L\'assioma debole è rispettato?',
  o:['Sì: i due panieri costano uguale','Sì: '+K('b')+' non era acquistabile nel primo bilancio','Non si può dire senza conoscere le preferenze','No: ciascuno dei due panieri è rivelato migliore dell\'altro'],a:3,
  e:'Ai primi prezzi '+K('b')+' costa '+K('4+4=8 \\lt 10')+'; ai secondi '+K('a')+' costa '+K('4+4=8 \\lt 10')+'. Ognuno era acquistabile, con margine, quando è stato scelto l\'altro.',h:'Calcola quanto costa '+K('b')+' ai prezzi del primo bilancio e quanto costa '+K('a')+' ai prezzi del secondo.'},
 {q:'Un consumatore sceglie '+K('a=(4;\\,8)')+' con prezzi '+K('(2,\\,1)')+' e ricchezza 16. Il prezzo del bene 1 sale a 3. Quale ricchezza compensata '+K('\\wl\'')+' gli permette di ricomprare esattamente '+K('a')+'?',
  o:['16','20','24','12'],a:1,
  e:K('\\wl\'=3\\cdot 4+1\\cdot 8=20')+': il costo del vecchio paniere ai nuovi prezzi.',h:'Ricalcola il costo di '+K('a')+' con il nuovo prezzo del bene 1.'},
 {q:'Due insiemi di bilancio hanno gli stessi prezzi e ricchezze diverse, 8 e 12. Un consumatore sceglie un paniere sulla retta di ciascuno. Può violare l\'assioma debole?',
  o:['Sì, se dal bilancio grande sceglie un paniere con meno bene 1','Sì, se i due panieri sono diversi','No, qualunque cosa scelga','Dipende dalle sue preferenze'],a:2,
  e:'Il paniere scelto dal bilancio grande costa 12: nel piccolo non era acquistabile. Quindi non può mai essere vero che ciascuno dei due era acquistabile quando è stato scelto l\'altro. È il motivo per cui nei dati di Beatty e Crawford passano il test anche le scelte casuali.',
  h:'Il paniere scelto dalla retta più alta quanto costa? Era acquistabile con ricchezza 8?'},
 {q:'Quando un bene si dice normale?',
  o:['Quando la sua funzione di Engel è crescente','Quando la sua domanda regolare è decrescente','Quando la sua domanda incrociata è costante','Quando il saggio marginale di sostituzione è pari al rapporto fra i prezzi'],a:0,
  e:'Normale riguarda la ricchezza: se sale, la quantità domandata sale. La reazione al proprio prezzo distingue invece i beni regolari da quelli di Giffen.',h:'Delle tre funzioni viste, una sola tiene fermi i prezzi e muove la ricchezza.'}
];


INIT[8]=function(){
/* Apertura e ritorno: cercare il paniere migliore sulla retta di bilancio */
function chase(root,withMrs){
  const P1=2,P2=1,W=20,pl=plane(20,[0,10,20],'Insieme di bilancio, curva di indifferenza e paniere z trascinabile sulla retta di bilancio');
  pl.svg.style.touchAction='none';pl.svg.style.cursor='grab';
  const st={x:withMrs?2:8},o=out();
  const lg=[[GRN,'panieri acquistabili','box'],[BLUE,'curva di indifferenza di z'],[TEAL,'acquistabili e migliori di z','box']];
  if(withMrs)lg.push(['#fff','retta con pendenza −MRS(z)']);
  root.append(legend(lg),pl.svg,o);
  function draw(){
    const z=[st.x,W-P1*st.x],u=z[0]*z[1],best=Math.abs(st.x-5)<1e-9;
    let s=pl.tri(P1,P2,W,GRN);
    if(!best){const d=Math.sqrt(400-8*u),a=(20-d)/4,b=(20+d)/4,pts=[[a,W-P1*a],[b,W-P1*b]];
      for(let i=0;i<=40;i++){const x=b+(a-b)*i/40;pts.push([x,u/x])}
      s+='<path d="'+pl.path(pts)+'Z" fill="'+TEAL+'" fill-opacity=".5"/>'}
    s+='<path d="'+pl.path(hyp(u,20))+'" fill="none" stroke="'+BLUE+'" stroke-width="3"/>'+pl.bline(P1,P2,W,GRN);
    if(withMrs){const m=z[1]/z[0],n=Math.hypot(1,m),dx=6/n,dy=6*m/n;
      s+='<line x1="'+pl.X(z[0]-dx)+'" y1="'+pl.Y(z[1]+dy)+'" x2="'+pl.X(z[0]+dx)+'" y2="'+pl.Y(z[1]-dy)+'" stroke="#fff" stroke-width="2"/>'}
    pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+pl.dot(z,'#fff',9)+pl.lab(z,'z',14,-12);
    let h;
    if(!withMrs){
      h=K('z='+pt(z))+' costa '+K('2\\cdot'+tn(z[0])+'+1\\cdot'+tn(z[1])+'=20')+', e vale '+K('\\uu(z)='+tn(u))+'.<br>'+
        (best?'<span class="ok">Nessun paniere acquistabile è migliore di questo.</span> La curva tocca la retta senza attraversarla.'
             :'Puoi permetterti di meglio: spostati verso '+(st.x>5?'meno bene 1 e più bene 2':'più bene 1 e meno bene 2')+'.');
    }else{
      const m=z[1]/z[0];
      h=K('\\mrs(z)=z_2/z_1='+tn(m)+'\\qquad \\pu/\\pd=2')+'<br>'+
        (best?'<span class="ok">I due tassi coincidono:</span> nessuno scambio conviene. È la soluzione, '+K('(5;\\,10)')+'.'
         :m<2?'Per te un\'unità del bene 1 vale '+fmt(m)+' unità del bene 2, ma al mercato ne costa 2: conviene cedere bene 1.'
             :'Per te un\'unità del bene 1 vale '+fmt(m)+' unità del bene 2 e al mercato ne costa solo 2: conviene comprarne ancora.');
    }
    o.innerHTML=h;
  }
  drag(pl.svg,e=>{const [px,py]=svgPoint(pl.svg,e,S,S),vx=(px-x0)/L*20,vy=(y0+L-py)/L*20;
    st.x=r1(clamp((vx+40-2*vy)/5,0.5,9.5));draw()});
  draw();
}
chase($('#open5'),false);
chase($('#mrs5'),true);

/* Il problema del consumatore per tre preferenze */
(function(){
  const root=$('#opt5'),W=12,Rg=20,pl=plane(Rg,[0,10,20],'Soluzione del problema del consumatore per tre preferenze');
  const PF=[
    {t:'complementari: min{x₁, x₂}',bg:[3,6,9,12,15].map(m=>[[m,Rg],[m,m],[Rg,m]]),cur:x=>{const m=Math.min(x[0],x[1]);return [[m,Rg],[m,m],[Rg,m]]}},
    {t:'sostituti: x₁ + x₂',bg:[5,10,15,20,25,30].map(k=>[[0,k],[k,0]]),cur:x=>{const k=x[0]+x[1];return [[0,k],[k,0]]}},
    {t:'x₁ · x₂',bg:[4,16,49,100,169].map(k=>hyp(k,Rg)),cur:x=>hyp(x[0]*x[1],Rg)}];
  const st={f:0,p1:1,p2:2},o=out();
  const bs=PF.map((r,i)=>{const b=btn(r.t);b.onclick=()=>{st.f=i;draw()};return b});
  root.append(group('Scegli il consumatore',bs),legend([[GRN,'insieme di bilancio','box'],[GRAY,'curve di indifferenza'],[BLUE,'curva della soluzione'],[PINK,'soluzione','dot']]),pl.svg,
    slider('prezzo del bene 1',0.6,3,0.1,st.p1,v=>{st.p1=v;draw()}),slider('prezzo del bene 2',0.6,3,0.1,st.p2,v=>{st.p2=v;draw()}),o);
  function draw(){
    bs.forEach((b,i)=>press(b,i===st.f));
    const a=st.p1,b=st.p2,eq=Math.abs(a-b)<1e-9;let x,all=false,h;
    if(st.f===0){x=[W/(a+b),W/(a+b)];h=K('x^*='+pt(x))+': quantità uguali, '+K('\\wl/(\\pu+\\pd)=12/'+tn(a+b))+'.'}
    else if(st.f===1){if(eq){all=true;x=[W/(2*a),W/(2*b)];h='I due prezzi sono uguali: <span class="ok">ogni paniere della retta di bilancio è una soluzione.</span>'}
      else{x=a<b?[W/a,0]:[0,W/b];h=K('x^*='+pt(x))+': il bene '+(a<b?1:2)+' costa meno, e tutta la ricchezza va lì.'}}
    else{x=[W/(2*a),W/(2*b)];h=K('x^*='+pt(x))+': metà della ricchezza per ciascun bene, '+K('\\wl/(2\\pu)')+' e '+K('\\wl/(2\\pd)')+'.'}
    let s=pl.tri(a,b,W,GRN);
    PF[st.f].bg.forEach(c=>{s+='<path d="'+pl.path(c)+'" fill="none" stroke="'+GRAY+'" stroke-width="1.2"/>'});
    s+=pl.bline(a,b,W,GRN)+'<path d="'+pl.path(PF[st.f].cur(x))+'" fill="none" stroke="'+BLUE+'" stroke-width="3"'+(all?' stroke-dasharray="2 7"':'')+'/>';
    if(all)s+=pl.bline(a,b,W,PINK,'stroke-linecap="round" stroke-width="6"').replace('stroke-width="3"','');
    pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+(all?'':pl.dot(x,PINK,8));
    o.innerHTML=h;
  }
  draw();
})();

/* Soluzione interna o d'angolo: u = x1 + radice di x2 */
(function(){
  const root=$('#corner5'),W=6,Rg=7,pl=plane(Rg,[0,2,4,6],'Soluzione del problema del consumatore con utilità x1 più radice di x2');
  const st={p1:2},o=out();
  root.append(legend([[GRN,'insieme di bilancio','box'],[GRAY,'curve di indifferenza'],[BLUE,'curva della soluzione'],[PINK,'soluzione','dot']]),pl.svg,
    slider('prezzo del bene 1',1,8,0.1,st.p1,v=>{st.p1=v;draw()}),o);
  function draw(){
    const p=st.p1,inner=2*Math.sqrt(W)>=p,x=inner?[W/p-p/4,p*p/4]:[0,W],m=2*Math.sqrt(x[1]);
    let s=pl.tri(p,1,W,GRN);
    [1.5,3,4.5,6,7.5].forEach(k=>{s+='<path d="'+pl.path(qcurve(k,Rg))+'" fill="none" stroke="'+GRAY+'" stroke-width="1.2"/>'});
    s+=pl.bline(p,1,W,GRN)+'<path d="'+pl.path(qcurve(x[0]+Math.sqrt(x[1]),Rg))+'" fill="none" stroke="'+BLUE+'" stroke-width="3"/>';
    pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+pl.dot(x,PINK,8);
    o.innerHTML=K('x^*='+pt(x)+'\\qquad \\mrs(x^*)=2\\sqrt{x_2^*}='+tn(m)+'\\qquad \\pu/\\pd='+tn(p))+'<br>'+
      (inner?'<span class="ok">Soluzione interna:</span> il saggio marginale di sostituzione è pari al rapporto fra i prezzi.'
            :'<span class="bad">Soluzione d\'angolo:</span> tutta la ricchezza nel bene 2, e '+K('\\mrs(x^*) \\lt \\pu/\\pd')+'. Venderebbe altro bene 1, ma non ne ha.');
  }
  draw();
})();

/* UMP ed EMP: lo stesso punto visto da due problemi */
(function(){
  const root=$('#dual8'),duo=el('div','duo'),Rg=5.4;
  const hp=k=>{const a=[];for(let i=0;i<=60;i++){const x=k/Rg+(Rg-k/Rg)*Math.pow(i/60,2);a.push([x,k/x])}return a};
  root.append(legend([[GRN,'ciò che è fissato'],[GRAY,'ciò che si fa variare'],[BLUE,'il livello ottimo'],[PINK,'soluzione','dot']]),duo);
  (function(){const m=mini(Rg,280);
    let s=m.tri(2,1,4,GRN,.25);[1,3.4].forEach(k=>{s+=m.path(hp(k),GRAY,1.5)});
    s+=m.path(hp(2),BLUE,3)+m.bl(2,1,4,GRN,3)+m.dot([1,2],PINK,7);
    s+=m.lab([3.4,1.5],'u = 2',0,0,BLUE,13)+m.lab([1,2],'(1, 2)',10,-6,PINK,14);
    cell(duo,'Massimo dell\'utilità',m.axes()+s,m.S,m.H,'Insieme di bilancio con ricchezza 4 e tre curve di indifferenza: la più alta che lo tocca passa per (1, 2)',
      'Ricchezza fissa a 4: la curva più alta che tocca il triangolo è '+K('\\uu=2')+'.')})();
  (function(){const m=mini(Rg,280);
    const up=hp(2);let d='M'+up.map(p=>m.X(p[0]).toFixed(1)+' '+m.Y(p[1]).toFixed(1)).join('L')+'L'+m.X(Rg).toFixed(1)+' '+m.Y(Rg).toFixed(1)+'Z';
    let s='<path d="'+d+'" fill="'+GRN+'" fill-opacity=".22"/>';
    s+=m.bl(2,1,3,GRAY,1.5)+m.bl(2,1,5,GRAY,1.5)+m.bl(2,1,4,BLUE,3)+m.path(up,GRN,3)+m.dot([1,2],PINK,7);
    s+=m.lab([1.5,0],'3',-4,-8,GRAY,13,'end')+m.lab([2,0],'4',2,-8,BLUE,13)+m.lab([2.5,0],'5',6,-8,GRAY,13);
    s+=m.lab([3.2,3.6],'utilità ≥ 2',0,0,GRN,13,'middle')+m.lab([1,2],'(1, 2)',10,-6,PINK,14)+tx(m.X(2),m.Y(0)+0,'',{});
    cell(duo,'Minimo della spesa',m.axes()+s,m.S,m.H,'Regione con utilità almeno 2 e tre rette di spesa 3, 4 e 5: la più bassa che la tocca passa per (1, 2)',
      'Utilità fissa a 2: la retta di spesa più bassa che tocca la regione è quella da 4.')})();
})();
/* Compensazione di Hicks */
(function(){
  const root=$('#hicks8'),pl=plane(26,[0,12,24],'Compensazione di Hicks dopo un aumento del prezzo del bene 2');
  const A=[6,6],B=[12,3],C=[6,1.5];
  let s='<g class="vs3">'+pl.tri(1,4,24,GRN,.2)+'</g>'+pl.bline(1,1,12,GRAY,'stroke-dasharray="6 6"').replace('stroke-width="3"','stroke-width="2"')+
    '<g class="vs1">'+pl.bline(1,4,12,GRN).replace('stroke-width="3"','stroke-width="1.6"')+'</g><g class="vs3">'+pl.bline(1,4,24,GRN)+'</g>'+
    '<path d="'+pl.path(hyp(36,26))+'" fill="none" stroke="'+BLUE+'" stroke-width="3"/>';
  const T=(p,t,dx,dy,c,a)=>'<text x="'+(pl.X(p[0])+dx)+'" y="'+(pl.Y(p[1])+dy)+'" font-size="14" text-anchor="'+(a||'start')+'" style="paint-order:stroke;stroke:#000;stroke-width:4px;fill:'+c+'">'+t+'</text>';
  pl.svg.innerHTML=pl.defs+pl.clip(s)+pl.axes()+pl.dot(A,'#fff',8)+'<g class="vs4">'+pl.dot(B,PINK,8)+'</g><g class="vs2">'+pl.dot(C,PUR,7)+'</g>'+
    T(A,'(6, 6)',12,-10,'#fff')+'<g class="vs4">'+T(B,'(12, 3)',6,-14,PINK)+'</g>'+T([2.6,13.8],'utilità 36',8,0,BLUE);
  root.append(legend([[GRAY,'retta di partenza, prezzi (1, 1)','dash'],[GRN,'nuovi prezzi (1, 4): sottile con ricchezza 12, spessa con 24'],[BLUE,'curva di indifferenza di partenza'],['#fff','scelta di partenza','dot'],[PINK,'domanda compensata','dot'],[PUR,'domanda senza compensazione','dot']]),pl.svg);
})();
};
QZ['8a']=()=>[
 {q:'Un consumatore con '+K('\\uu=\\min\\{x_1,x_2\\}')+' ha ricchezza 18 e affronta i prezzi '+K('(2,\\,1)')+'. Quale paniere compra?',
  o:[K('(9;\\,0)'),K('(4{,}5;\\,9)'),K('(6;\\,6)'),K('(0;\\,18)')],a:2,
  e:'Quantità uguali, spendendo tutto: '+K('\\wl/(\\pu+\\pd)=18/3=6')+' di ciascun bene.',h:'La soluzione ha la stessa quantità dei due beni e sta sulla retta di bilancio.'}
];
QZ['8b']=()=>[
 {q:'Un consumatore con '+K('\\uu=x_1x_2')+' ha ricchezza 12 e affronta i prezzi '+K('(2,\\,1)')+'. Quale paniere compra?',
  o:[K('(6;\\,6)'),K('(4;\\,4)'),K('(6;\\,0)'),K('(3;\\,6)')],a:3,
  e:'Spende 6 per ciascun bene: '+K('6/2=3')+' e '+K('6/1=6')+'. Infatti '+K('\\mrs=x_2/x_1=6/3=2=\\pu/\\pd')+'.',h:'Con questa utilità la ricchezza si divide a metà fra i due beni: quante unità compra con ciascuna metà?'}
];
QZ['8c']=()=>[
 {q:'In un paniere '+K('z')+' sulla retta di bilancio vale '+K('\\mrs(z)=3')+', mentre '+K('\\pu/\\pd=2')+'. Che cosa conviene fare?',
  o:['Niente: '+K('z')+' è già la soluzione','Cedere bene 1 e comprare più bene 2','Comprare più bene 1 cedendo bene 2','Spendere meno di tutta la ricchezza'],a:2,
  e:'Per il consumatore un\'unità del bene 1 vale 3 unità del bene 2, ma al mercato ne costa solo 2: ogni unità in più del bene 1 è un affare.',
  h:'Confronta quanto vale per te un\'unità del bene 1 con quanto costa, tutto misurato in unità del bene 2.'}
];
QZ['8d']=()=>[
 {q:'Stessi prezzi '+K('(2,\\,1)')+' e stessa utilità '+K('\\uu=x_1x_2')+', ma ora l\'utilità richiesta è 8. Qual è la spesa minima?',
  o:['4','6','8','16'],a:2,
  e:'Nel punto ottimo '+K('\\mrs=x_2/x_1=2')+', quindi '+K('x_2=2x_1')+'; con '+K('x_1x_2=8')+' si ottiene '+K('(2;\\,4)')+', che costa '+K('2\\cdot 2+4=8')+'.',
  h:'Anche qui la curva tocca la retta dove '+K('\\mrs=\\pu/\\pd')+'. Trova il punto della curva '+K('x_1x_2=8')+' con '+K('x_2/x_1=2')+'.'}
];
QZ['8']=()=>[
 {q:'La preferenza è monotona, convessa e differenziabile, e nella soluzione '+K('x^*')+' il consumatore non compra il bene 1: '+K('x^*_1=0')+'. Che cosa si può dire di sicuro?',
  o:[K('\\mrs(x^*) = \\pu/\\pd'),K('\\mrs(x^*) \\le \\pu/\\pd'),K('\\mrs(x^*) \\ge \\pu/\\pd'),'Niente: nell\'angolo il saggio marginale di sostituzione non è definito'],a:1,
  e:'Il bene 1 vale per lui al più quanto costa. Non può venderne altro, quindi l\'uguaglianza non è garantita.',h:'Pensa all\'esempio con '+K('\\uu=x_1+\\sqrt{x_2}')+' quando il bene 1 è molto caro.'},
 {q:'Un consumatore con '+K('\\uu=x_1^{1/2}x_2^{1/2}')+' ha ricchezza 12 e affronta i prezzi '+K('(1,\\,4)')+'. Quanto vale l\'utilità indiretta '+K('\\vv(\\pp,\\wl)')+'?',
  o:['3','6','9','12'],a:0,
  e:'Spende 6 per bene: compra '+K('(6;\\,1{,}5)')+', e '+K('\\sqrt{6\\cdot 1{,}5}=\\sqrt{9}=3')+'. Con la formula: '+K('\\tfrac12\\cdot 12/(1^{1/2}\\cdot 4^{1/2})=3')+'.',
  h:'Trova prima il paniere domandato (metà della ricchezza per bene), poi calcola la sua utilità.'},
 {q:'Tutti i prezzi raddoppiano e l\'utilità richiesta '+K('\\ub')+' resta la stessa. Che cosa succede alla domanda compensata e alla funzione di spesa?',
  o:[K('\\hh')+' raddoppia, '+K('\\ee')+' resta uguale',K('\\hh')+' resta uguale, '+K('\\ee')+' raddoppia','Raddoppiano entrambe','Restano uguali entrambe'],a:1,
  e:'Il paniere meno caro è lo stesso, ma costa il doppio: '+K('\\hh')+' è omogenea di grado zero nei prezzi, '+K('\\ee')+' di grado uno.',
  h:'Se tutti i prezzi raddoppiano, cambia quale paniere è il meno caro? E quanto costa?'},
 {q:'A che cosa è uguale '+K('\\hh(\\pp,\\,\\vv(\\pp,\\wl))')+'?',
  o:[K('\\ee(\\pp,\\wl)'),K('\\dx(\\pp,\\wl)'),K('\\wl'),K('\\vv(\\pp,\\wl)')],a:1,
  e:'Chiedere il modo meno caro di raggiungere proprio l\'utilità massima ottenibile con '+K('\\wl')+' riporta al paniere che la massimizza.',
  h:'È una delle due identità che legano domanda walrasiana e domanda hicksiana.'},
 {q:'Si sostituisce l\'utilità '+K('\\uu')+' con '+K('\\uu^3')+', che rappresenta la stessa preferenza. Che cosa cambia?',
  o:['La domanda walrasiana','L\'utilità indiretta','Entrambe','Nessuna delle due'],a:1,
  e:'Il paniere migliore è lo stesso, quindi '+K('\\dx(\\pp,\\wl)')+' non cambia. Il valore del massimo sì: diventa '+K('\\vv^3')+'.',
  h:'Quale dei due oggetti è un paniere, e quale è un numero di utilità?'}
];


INIT[9]=function(){
/* preferenze del gioco: per ogni individuo le caverne dalla preferita all'ultima */
const P={1:['B','C','D','A'],2:['B','D','A','C'],3:['A','B','C','D'],4:['B','C','A','D']};
const IND=[1,2,3,4];
const holder=(al,h)=>IND.find(i=>al[i-1]===h);
const rank=(i,h)=>P[i].indexOf(h);

/* tabella delle preferenze con un'allocazione evidenziata.
   mode 'envy': per ogni caverna preferita alla propria dice di chi è (più debole = rosso, più forte = grigio)
   mode 'plain': solo l'allocazione */
function prefTable(al,mode){
  const cw=64,ch=48,x0=62,y0=64,W=x0+4*cw+10,H=y0+4*ch+8;
  let s='<defs>'+arrowDef('pwA',ORG)+'</defs>';
  s+=tx(x0+2,16,'più forte',{a:'start',f:ORG,s:13})+tx(x0+4*cw-6,16,'più debole',{a:'end',f:ORG,s:13});
  s+='<line x1="'+(x0+68)+'" y1="12" x2="'+(x0+4*cw-82)+'" y2="12" stroke="'+ORG+'" stroke-width="2" marker-end="url(#pwA)"/>';
  IND.forEach((i,c)=>{const cx=x0+c*cw+cw/2-3;
    s+='<circle class="pwp" cx="'+cx+'" cy="42" r="14" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx(cx,47,i,{s:16})});
  ['1ª','2ª','3ª','4ª'].forEach((t,r)=>{s+=tx(x0-12,y0+r*ch+ch/2+3,t,{a:'end',f:GRAY,s:13})});
  s+=tx(14,y0+2*ch,'scelta',{f:GRAY,s:13,x:' transform="rotate(-90 14 '+(y0+2*ch)+')"'});
  IND.forEach((i,c)=>{const mine=rank(i,al[i-1]);s+='<g class="pwcol">';
    P[i].forEach((h,r)=>{const x=x0+c*cw,y=y0+r*ch,cx=x+cw/2-3;
      let fill='none',stroke='none',col='#6b6b6b',tag='',tcol=GRAY;
      if(r===mine){fill=PINK;col='#000'}
      else if(r<mine&&mode==='envy'){const k=holder(al,h);
        if(k>i){fill=RED;col='#000';tcol='#000';tag='è di '+k}else{stroke='#777';col='#e6e6e6';tag='è di '+k}}
      else if(r<mine){col='#e6e6e6'}
      s+='<g class="pwcell'+(r===mine?' pwmine':fill===RED?' pwred':'')+'"><rect x="'+(x+1)+'" y="'+(y+2)+'" width="'+(cw-8)+'" height="'+(ch-6)+'" rx="4" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.3"/>';
      s+=tx(cx,y+(tag?21:ch/2+5),h,{s:18,f:col,serif:1,i:1});
      if(tag)s+=tx(cx,y+38,tag,{s:13,f:tcol});
      s+='</g>';
    });s+='</g>'});
  return {s,W,H};
}
const ENVY_LEG=[[PINK,'la caverna che occupa','box'],[RED,'la preferisce, ed è di uno più debole: può prenderla','box'],['#777','la preferisce, ma è di uno più forte','dash']];
const alName=al=>'('+al.join(',\\,')+')';

/* Apertura: l'allocazione di partenza del gioco */
(function(){
  const root=$('#jun0'),t=prefTable(['D','A','C','B'],'envy');
  root.append(legend(ENVY_LEG));svgBox(root,t.W,t.H,t.s,'Tabella delle preferenze dei quattro giocatori con l\'allocazione di partenza D, A, C, B','21rem');
})();

/* Due partite del gioco, passo per passo */
(function(){
  const root=$('#junPlay');
  const games=[
    {t:'Partenza (D, A, C, B)',rows:[
      {who:null,c:{A:2,B:4,C:3,D:1},out:[]},
      {who:1,to:'B',c:{A:2,B:1,C:3,D:0},out:[4]},
      {who:2,to:'D',c:{A:0,B:1,C:3,D:2},out:[4]},
      {who:3,to:'A',c:{A:3,B:1,C:0,D:2},out:[4]},
      {who:4,to:'C',c:{A:3,B:1,C:4,D:2},out:[]}]},
    {t:'Partenza (A, B, D, C)',rows:[
      {who:null,c:{A:1,B:2,C:4,D:3},out:[]},
      {who:3,to:'C',c:{A:1,B:2,C:3,D:0},out:[4]},
      {who:4,to:'D',c:{A:1,B:2,C:3,D:4},out:[]},
      {who:1,to:'B',c:{A:0,B:1,C:3,D:4},out:[2]},
      {who:2,to:'D',c:{A:0,B:1,C:3,D:2},out:[4]},
      {who:3,to:'A',c:{A:3,B:1,C:0,D:2},out:[4]},
      {who:4,to:'C',c:{A:3,B:1,C:4,D:2},out:[]}]}];
  root.append(legend([[PINK,'chi si è appena mosso','box'],[RED,'rimasto senza caverna','box'],['#555','caverna vuota','dash']]));
  const duo=el('div','duo');root.append(duo);
  games.forEach(g=>{
    const d=el('div');d.append(el('h4','',g.t));duo.append(d);
    const lw=78,cw=44,rh=38,y0=34,W=lw+4*cw+62,H=y0+g.rows.length*rh+6;
    let s='';['A','B','C','D'].forEach((h,c)=>{s+=tx(lw+c*cw+cw/2,22,h,{s:17,serif:1,i:1})});
    s+=tx(lw+4*cw+33,22,'fuori',{s:13,f:GRAY});
    g.rows.forEach((r,k)=>{const y=y0+k*rh,last=k===g.rows.length-1;s+='<g class="jrow">';
      s+=tx(lw-10,y+rh/2+5,r.who?'tocca a '+r.who:'inizio',{a:'end',s:13,f:r.who?'#fff':GRAY});
      ['A','B','C','D'].forEach((h,c)=>{const v=r.c[h],x=lw+c*cw,mv=r.who&&r.to===h;
        s+='<rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+(cw-6)+'" height="'+(rh-6)+'" rx="4" fill="'+(mv?PINK:'none')+'" stroke="'+(mv?PINK:(v?(last?'#fff':'#777'):'#555'))+'" stroke-width="'+(last&&v?1.8:1.2)+'"'+(v?'':' stroke-dasharray="3 4"')+'/>';
        if(v)s+=tx(x+cw/2,y+rh/2+5,v,{s:16,f:mv?'#000':'#fff'})});
      r.out.forEach((o,q)=>{const x=lw+4*cw+16+q*30;
        s+='<rect x="'+x+'" y="'+(y+5)+'" width="30" height="'+(rh-10)+'" rx="4" fill="'+RED+'"/>'+tx(x+15,y+rh/2+5,o,{s:16,f:'#000'})});
      s+='</g>';
    });
    svgBox(d,W,H,s,'Sequenza di mosse del gioco della giungla: '+g.t,'21rem');
  });
  const o=out();o.innerHTML='Le due partite partono da allocazioni diverse e fanno un numero diverso di mosse, ma finiscono nello stesso punto: '+K('(B,\\,D,\\,A,\\,C)')+'.';root.append(o);
})();

/* Assegnazione e allocazione */
(function(){
  const root=$('#junAssign'),duo=el('div','duo');root.append(legend([['#fff','individui','dot'],[GRN,'case','box'],[RED,'casa assegnata due volte','box']]),duo);
  [{t:'Un\'assegnazione che non è un\'allocazione',m:['A','B','B','D']},{t:'Un\'allocazione',m:['D','A','C','B']}].forEach(g=>{
    const d=el('div');d.append(el('h4','',g.t));duo.append(d);
    const Y=k=>34+k*50,xl=70,xr=230;let s='';
    const cnt={};g.m.forEach(h=>cnt[h]=(cnt[h]||0)+1);
    g.m.forEach((h,i)=>{const k='ABCD'.indexOf(h);s+='<line x1="'+(xl+16)+'" y1="'+Y(i)+'" x2="'+(xr-18)+'" y2="'+Y(k)+'" stroke="'+(cnt[h]>1?RED:'#fff')+'" stroke-width="2"/>'});
    IND.forEach((i,k)=>{s+='<circle cx="'+xl+'" cy="'+Y(k)+'" r="15" fill="#000" stroke="#fff" stroke-width="1.5"/>'+tx(xl,Y(k)+5,i,{s:16})});
    'ABCD'.split('').forEach((h,k)=>{const c=cnt[h]>1?RED:GRN;
      s+='<rect x="'+(xr-16)+'" y="'+(Y(k)-16)+'" width="32" height="32" rx="4" fill="'+(cnt[h]?c:'none')+'" stroke="'+c+'" stroke-width="1.6"'+(cnt[h]?'':' stroke-dasharray="3 4"')+'/>'+tx(xr,Y(k)+6,h,{s:17,serif:1,i:1,f:cnt[h]?'#000':GRN})});
    svgBox(d,300,222,s,g.t,'18rem');
  });
})();

/* Equilibrio: l'allocazione di partenza e quella finale a confronto */
(function(){
  const root=$('#junEq'),duo=el('div','duo');root.append(legend(ENVY_LEG),duo);
  [['D','A','C','B'],['B','D','A','C']].forEach((al,k)=>{
    const d=el('div');d.append(el('h4','',K(alName(al))+(k?': un equilibrio':': non è un equilibrio')));duo.append(d);
    const t=prefTable(al,'envy');svgBox(d,t.W,t.H,t.s,'Tabella delle preferenze con l\'allocazione '+al.join(', '),'21rem');
  });
})();

/* Dittatura seriale */
(function(){
  const root=$('#junSerial');
  const cw=128,ch=44,x0=30,y0=70,W=x0+4*cw,H=y0+4*ch+50;
  let s='<defs>'+arrowDef('sdA','#fff')+'</defs>',taken=[];
  IND.forEach((i,c)=>{const x=x0+c*cw,cx=x+44;s+='<g class="scol">';
    s+=tx(cx,20,(c+1)+'° a scegliere',{s:13,f:GRAY});
    s+='<circle cx="'+cx+'" cy="46" r="14" fill="none" stroke="#fff" stroke-width="1.5"/>'+tx(cx,51,i,{s:16});
    const pick=P[i].find(h=>!taken.includes(h));
    P[i].forEach((h,r)=>{const y=y0+r*ch,gone=taken.includes(h),me=h===pick;
      s+='<rect x="'+(cx-26)+'" y="'+(y+3)+'" width="52" height="'+(ch-8)+'" rx="4" fill="'+(me?PINK:'none')+'" stroke="'+(me?PINK:'none')+'"/>';
      s+=tx(cx,y+ch/2+5,h,{s:18,serif:1,i:1,f:me?'#000':gone?'#777':'#cfcfcf'});
      if(gone)s+='<line x1="'+(cx-17)+'" y1="'+(y+ch/2-1)+'" x2="'+(cx+17)+'" y2="'+(y+ch/2-1)+'" stroke="'+RED+'" stroke-width="2.5"/>'});
    s+=tx(cx,y0+4*ch+26,'prende '+pick,{s:14,f:PINK});
    if(c<3)s+='<line x1="'+(cx+38)+'" y1="46" x2="'+(cx+cw-42)+'" y2="46" stroke="#fff" stroke-width="1.8" marker-end="url(#sdA)"/>';
    s+='</g>';taken.push(pick);
  });
  root.append(legend([[PINK,'la casa che prende','box'],[RED,'già presa da chi ha scelto prima']]));
  svgBox(root,W,H,s,'Dittatura seriale: gli individui scelgono in ordine di forza la casa migliore fra quelle rimaste','36rem');
})();

/* Schema della dimostrazione di unicità */
(function(){
  const root=$('#junUniq');
  const X=[70,120,194,268,342,416,490,564],lab=['1','2','…','i*−1','i*','j','k','n'],cw=58;
  let s=tx(22,30,'i',{i:1,s:16})+tx(22,74,'a(i)',{i:1,s:16,f:PINK})+tx(22,118,'b(i)',{i:1,s:16,f:PUR});
  X.forEach((x,c)=>{s+='<g class="'+(c<4?'uq0':c===4?'uq1':'uq2')+'">'+tx(x,30,lab[c],{s:15,i:1});
    [[62,'a'],[106,'b']].forEach(([y,row])=>{
      let f='#3a3a3a';
      if(c===4)f=row==='a'?ORG:BLUE;
      if(c===5&&row==='b')f=ORG;
      if(c===6&&row==='a')f=BLUE;
      if(c===2){s+=tx(x,y+6,'…',{s:15,f:GRAY});return}
      s+='<rect x="'+(x-cw/2+4)+'" y="'+(y-16)+'" width="'+(cw-8)+'" height="30" rx="4" fill="'+f+'"/>';
      if(c<4)s+=tx(x,y+5,'=',{s:14,f:GRAY});
    });s+='</g>'});
  s+='<g class="uq0">'+tx(157,150,'qui a e b coincidono',{s:13,f:GRAY})+'</g><g class="uq2">'+tx(453,150,'tutti più deboli di i*',{s:13,f:GRAY})+'</g>';
  root.append(legend([[ORG,'la casa a(i*)','box'],[BLUE,'la casa b(i*)','box'],['#3a3a3a','altre case','box']]));
  svgBox(root,600,162,s,'Le due allocazioni a e b coincidono fino a i* meno 1; la casa a di i* tocca in b a un individuo j più debole, e la casa b di i* tocca in a a un individuo k più debole','36rem');
})();

/* Clan, primo round: i sei scambi a due */
(function(){
  const root=$('#clanSwap'),al=['D','A','C','B'];
  const pairs=[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]],rh=40,W=560,H=34+pairs.length*rh+6;
  let s=tx(60,20,'scambio',{s:13,f:GRAY})+tx(220,20,'il primo',{s:13,f:GRAY})+tx(420,20,'il secondo',{s:13,f:GRAY});
  pairs.forEach(([i,j],k)=>{const y=34+k*rh;s+='<g class="srow">';
    s+='<line x1="10" y1="'+y+'" x2="'+(W-10)+'" y2="'+y+'" stroke="#333"/>';
    s+=tx(60,y+rh/2+5,i+' ↔ '+j,{s:16});
    [[i,j,220],[j,i,420]].forEach(([me,ot,x])=>{const from=al[me-1],to=al[ot-1],good=rank(me,to)<rank(me,from),c=good?GRN:RED;
      s+=tx(x-12,y+rh/2+5,me+':  '+from+' → '+to,{s:16,f:c});
      s+=tx(x+62,y+rh/2+5,good?'ci guadagna':'ci perde',{s:13,f:c,a:'start'})});
    s+='</g>';
  });
  root.append(legend([[GRN,'riceve una caverna che preferisce','box'],[RED,'riceve una caverna peggiore','box']]));
  svgBox(root,W,H,s,'I sei scambi possibili fra due giocatori a partire da D, A, C, B: in ognuno uno dei due ci perde','34rem');
})();

/* Clan, secondo round: la rotazione a tre */
(function(){
  const root=$('#clanCycle'),N={1:[320,78],3:[492,300],2:[148,300]},r=34;
  const cut=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy);return [p[0]+dx/d*(r+8),p[1]+dy/d*(r+8),q[0]-dx/d*(r+16),q[1]-dy/d*(r+16)].map(v=>v.toFixed(1))};
  const arr=(a,b)=>{const c=cut(N[a],N[b]);return '<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+c[2]+'" y2="'+c[3]+'" stroke="'+GRN+'" stroke-width="3.5" marker-end="url(#ccA)"/>'};
  let s='<defs>'+arrowDef('ccA',GRN)+'</defs><g class="cy1">'+arr(1,3)+'</g><g class="cy2">'+arr(3,2)+'</g><g class="cy3">'+arr(2,1)+'</g>';
  const house={1:'D',2:'A',3:'C'};
  [1,2,3].forEach(i=>{s+='<circle cx="'+N[i][0]+'" cy="'+N[i][1]+'" r="'+r+'" fill="#000" stroke="#fff" stroke-width="2"/>'+tx(N[i][0],N[i][1]-2,i,{s:22})+tx(N[i][0],N[i][1]+19,'in '+house[i],{s:13,f:GRAY})});
  s+='<g class="cy1">'+tx(444,166,'1 passa in C',{s:16,a:'start',f:GRN})+tx(444,188,'la preferisce a D',{s:13,a:'start',f:GRAY})+'</g>';
  s+='<g class="cy2">'+tx(320,362,'3 passa in A',{s:16,f:GRN})+tx(320,384,'la preferisce a C',{s:13,f:GRAY})+'</g>';
  s+='<g class="cy3">'+tx(196,166,'2 passa in D',{s:16,a:'end',f:GRN})+tx(196,188,'la preferisce ad A',{s:13,a:'end',f:GRAY})+'</g>';
  s+='<circle class="cy4" cx="578" cy="46" r="26" fill="#000" stroke="'+GRAY+'" stroke-width="2"/>'+tx(578,44,4,{s:20,f:'#c9c9c9'})+tx(578,60,'in B',{s:13,f:GRAY})+tx(578,92,'resta dov\'è',{s:13,f:GRAY});
  s+='<g class="cy5">'+tx(320,220,'tre ci guadagnano',{s:15,f:GRN})+tx(320,244,'nessuno ci perde',{s:15,f:'#fff'})+'</g>';
  root.append(legend([[GRN,'va nella caverna di…']]));
  svgBox(root,640,400,s,'Rotazione a tre: 1 passa nella caverna C di 3, 3 nella caverna A di 2, 2 nella caverna D di 1; 4 resta in B','34rem');
})();

/* Da un'allocazione a un'altra: chi sale e chi scende nella propria classifica */
function rankChart(root,alA,alB,nA,nB){
  const X=i=>120+(i-1)*118,Y=r=>50+r*66,W=560,H=346;
  let s='<defs>'+arrowDef('rkG',GRN)+arrowDef('rkR',RED)+'</defs>';
  ['1ª scelta','2ª scelta','3ª scelta','4ª scelta'].forEach((t,r)=>{s+='<line x1="70" y1="'+Y(r)+'" x2="'+(W-14)+'" y2="'+Y(r)+'" stroke="#2a2a2a"/>'+tx(62,Y(r)+5,t,{a:'end',s:13,f:GRAY})});
  IND.forEach(i=>{const a=alA[i-1],b=alB[i-1],ra=rank(i,a),rb=rank(i,b),x=X(i);
    s+=tx(x,H-30,i,{s:17})+'<g class="rklab rk'+i+'">'+tx(x,H-10,ra===rb?'resta in '+a:(rb<ra?'sta meglio':'sta peggio'),{s:13,f:ra===rb?GRAY:rb<ra?GRN:RED})+'</g>';
    if(ra===rb){s+='<circle cx="'+x+'" cy="'+Y(ra)+'" r="17" fill="'+PUR+'" stroke="#fff" stroke-width="2.5"/>'+tx(x,Y(ra)+6,a,{s:17,serif:1,i:1,f:'#000'});return}
    const up=rb<ra,c=up?GRN:RED,d=up?-1:1;
    s+='<line class="rkarr rk'+i+'" x1="'+x+'" y1="'+(Y(ra)+d*19)+'" x2="'+x+'" y2="'+(Y(rb)-d*26)+'" stroke="'+c+'" stroke-width="3.5" marker-end="url(#'+(up?'rkG':'rkR')+')"/>';
    s+='<circle cx="'+x+'" cy="'+Y(ra)+'" r="17" fill="#000" stroke="#fff" stroke-width="2"/>'+tx(x,Y(ra)+6,a,{s:17,serif:1,i:1});
    s+='<g class="rkb rk'+i+'"><circle cx="'+x+'" cy="'+Y(rb)+'" r="17" fill="'+PUR+'"/>'+tx(x,Y(rb)+6,b,{s:17,serif:1,i:1,f:'#000'})+'</g>';
  });
  s+=tx(W/2+28,H-52,'individuo',{s:13,f:GRAY});
  root.append(legend([['#fff',nA,'dash'],[PUR,nB,'dot'],[GRN,'sta meglio'],[RED,'sta peggio']]));
  svgBox(root,W,H,s,'Posizione, nella classifica di ciascun individuo, della casa ricevuta in '+nA+' e in '+nB,'34rem');
}
rankChart($('#parDom'),['D','A','C','B'],['C','D','A','B'],'a = (D, A, C, B)','b = (C, D, A, B)');
rankChart($('#parCmp'),['B','D','A','C'],['C','D','A','B'],'esito della giungla (B, D, A, C)','esito del clan (C, D, A, B)');

/* L'esito del clan visto con gli occhi della giungla */
(function(){
  const root=$('#clanEnvy'),t=prefTable(['C','D','A','B'],'envy');
  root.append(legend(ENVY_LEG));svgBox(root,t.W,t.H,t.s,'Tabella delle preferenze con l\'esito del clan C, D, A, B: gli individui 1 e 2 preferiscono B, che è del più debole 4','21rem');
})();
};
QZ['9a']=()=>[
 {q:'Si parte da '+K('(D,\\,A,\\,C,\\,B)')+'. Quali giocatori possono prendersi subito una caverna che preferiscono alla propria?',
  o:['Solo il giocatore 1','I giocatori 1, 2 e 3','Tutti e quattro','Nessuno: ognuno ha già una caverna'],a:1,
  e:'Tutti e tre preferiscono B, che è del più debole 4; in più 1 preferisce anche C, che è di 3. Il giocatore 4 ha già la sua preferita, e comunque non ha nessuno sotto di sé.',
  h:'Guarda le caselle rosse nella tabella: in quali colonne compaiono?'}
];
QZ['9b']=()=>[
 {q:'In '+K('(B,\\,D,\\,A,\\,C)')+' l\'individuo 2 occupa D, ma preferirebbe B. Perché l\'allocazione è comunque un equilibrio?',
  o:['Perché 2 è indifferente fra B e D','Perché B è occupata da 1, che è più forte di 2','Perché 2 ha già cambiato caverna una volta','Perché in un equilibrio ognuno ha la sua caverna preferita'],a:1,
  e:'L\'equilibrio vieta solo di preferire la casa di qualcuno più debole. Desiderare la casa di uno più forte non destabilizza niente: non la si può prendere.',
  h:'Rileggi la definizione: di chi deve essere la casa che l\'individuo preferisce, perché l\'equilibrio salti?'}
];
QZ['9c']=()=>[
 {q:'Terzo round: si riparte dall\'esito della giungla, '+K('(B,\\,D,\\,A,\\,C)')+', con le regole del clan. Il gruppo riesce a concordare un cambiamento?',
  o:['Sì: 2 e 4 si scambiano D e C','Sì: basta una rotazione a tre come nel secondo round','No: ogni cambiamento farebbe stare peggio qualcuno','No: le regole del clan vietano di toccare un equilibrio'],a:2,
  e:'1 e 3 hanno già la loro caverna preferita, quindi non possono cambiare senza perderci. Restano 2 e 4, con D e C: lo scambio darebbe a 2 la caverna C, che per lui è l\'ultima.',
  h:'Parti da chi ha già la caverna preferita: può essere spostato? Poi guarda che cosa resta agli altri.'}
];
QZ['9']=()=>[
 {q:'Stesse preferenze del gioco, ma con la forza rovesciata: '+K('4 \\pw 3 \\pw 2 \\pw 1')+'. Qual è l\'equilibrio della giungla?',
  o:[K('(B,\\,D,\\,A,\\,C)'),K('(D,\\,A,\\,C,\\,B)'),K('(C,\\,D,\\,A,\\,B)'),K('(A,\\,B,\\,C,\\,D)')],a:2,
  e:'Dittatura seriale nell\'ordine 4, 3, 2, 1: 4 prende B; 3 prende A; 2 trova B occupata e prende D; a 1 resta C. È proprio l\'esito del gioco del clan.',
  h:'Applica la dittatura seriale partendo dal più forte, che ora è 4.'},
 {q:'Un\'allocazione è un equilibrio della giungla quando…',
  o:['ogni individuo occupa la sua casa preferita','nessun individuo preferisce alla propria la casa di qualcuno più debole','nessun individuo preferisce alla propria la casa di qualcun altro','nessun\'altra allocazione la domina nel senso di Pareto'],a:1,
  e:'Conta solo l\'invidia verso i più deboli, perché solo a loro si può portare via la casa.',
  h:'Quali case un individuo può davvero ottenere, in una giungla?'},
 {q:'Perché '+K('\\aB=(C,\\,D,\\,A,\\,B)')+' domina nel senso di Pareto '+K('\\aA=(D,\\,A,\\,C,\\,B)')+'?',
  o:['Perché in '+K('\\aB')+' tutti hanno la loro casa preferita','Perché 1, 2 e 3 stanno meglio in '+K('\\aB')+' e 4 non sta peggio','Perché '+K('\\aB')+' è un equilibrio della giungla e '+K('\\aA')+' no','Perché la maggioranza preferisce '+K('\\aB')],a:1,
  e:'1 passa da D a C, 2 da A a D, 3 da C ad A: tre miglioramenti. 4 resta in B. Nessuno peggiora e almeno uno migliora.',
  h:'La dominanza di Pareto chiede due cose: nessuno peggiora, e almeno uno migliora.'},
 {q:'Quale di queste affermazioni è vera, per una giungla con preferenze strette?',
  o:['Ogni allocazione Pareto stabile è l\'equilibrio della giungla','L\'equilibrio è unico ed è Pareto stabile, ma possono esserci altre allocazioni Pareto stabili','Possono esserci più equilibri, tutti Pareto stabili','L\'equilibrio è unico, ma può non essere Pareto stabile'],a:1,
  e:'L\'equilibrio è quello della dittatura seriale nell\'ordine di forza, ed è Pareto stabile. L\'esito del clan mostra che esistono allocazioni Pareto stabili diverse dall\'equilibrio.',
  h:'Confronta l\'esito della giungla con quello del clan: sono due allocazioni diverse. Che proprietà hanno in comune?'},
 {q:'Nell\'esito del clan, '+K('(C,\\,D,\\,A,\\,B)')+', con la forza '+K('1 \\pw 2 \\pw 3 \\pw 4')+', che cosa farebbe saltare l\'equilibrio?',
  o:['2 prenderebbe C a 1','1 prenderebbe B a 4','3 prenderebbe B a 4','Niente: è un equilibrio'],a:1,
  e:'1 occupa C ma preferisce B, che è di 4, il più debole: gli basta presentarsi. Lo stesso vale per 2, che occupa D e preferisce B. Invece 3 ha già la sua preferita, e 2 non può togliere niente a 1.',
  h:'Cerca le caselle rosse nella tabella dell\'esito del clan: in quali colonne stanno, e di chi è la caverna?'}
];


INIT[10]=function(){
/* Scatola di Edgeworth: r = 2 (le scelte non combaciano) e r = 1 (equilibrio) */
(function(){
  const root=$('#edge10'),duo=el('div','duo');
  root.append(legend([[GRN,'retta di bilancio'],['#fff','dotazione','dot'],[YEL,'curva di Ann'],[PUR,'curva di Bob'],[PINK,'scelta di Ann','dot'],[TEAL,'scelta di Bob','dot']]),duo);
  const S=260,m=34,L=192,X=v=>m+v/6*L,Y=v=>m+L-v/6*L,f=v=>v.toFixed(1);
  const curve=(fn,lo,hi)=>{let d='';for(let i=0;i<=80;i++){const x=lo+(hi-lo)*i/80,y=fn(x);if(y<0||y>6)continue;d+=(d?'L':'M')+f(X(x))+' '+f(Y(y))}return d};
  [[2,[4,4],[5,2],'r = 2: le richieste non combaciano'],[1,[4,2],[4,2],'r = 1: equilibrio']].forEach(([r,A,B,t])=>{
    let s='<rect x="'+m+'" y="'+m+'" width="'+L+'" height="'+L+'" fill="none" stroke="#fff" stroke-width="1.5"/>';
    s+=tx(m-4,m+L+16,'Ann',{s:13,f:YEL,a:'end'})+tx(m+L+4,m-6,'Bob',{s:13,f:PUR,a:'start'});
    s+=tx(m+L/2,m+L+18,'mele di Ann →',{s:12,f:GRAY})+tx(m+L/2,m-8,'← mele di Bob',{s:12,f:GRAY});
    s+=tx(m-8,m+L/2,'banane di Ann',{s:12,f:GRAY,x:' transform="rotate(-90 '+(m-8)+' '+(m+L/2)+')"'});
    /* retta di bilancio: r x1 + x2 = 6r */
    const x0=Math.max(0,6-6/r);s+='<line x1="'+f(X(x0))+'" y1="'+f(Y(6*r-r*x0))+'" x2="'+f(X(6))+'" y2="'+f(Y(0))+'" stroke="'+GRN+'" stroke-width="2.5"/>';
    const kA=Math.pow(A[0],2)*A[1];s+='<path d="'+curve(x=>kA/(x*x),0.3,6)+'" fill="none" stroke="'+YEL+'" stroke-width="2"/>';
    const yB=[6-B[0],6-B[1]],kB=yB[0]*yB[1]*yB[1];s+='<path d="'+curve(x=>6-Math.sqrt(kB/(6-x)),0,5.9)+'" fill="none" stroke="'+PUR+'" stroke-width="2"/>';
    s+='<circle cx="'+X(6)+'" cy="'+Y(0)+'" r="6" fill="#fff" stroke="#000" stroke-width="1.5"/>';
    if(r===1)s+='<circle cx="'+X(4)+'" cy="'+Y(2)+'" r="7" fill="'+PINK+'" stroke="#000" stroke-width="1.5"/><circle cx="'+X(4)+'" cy="'+Y(2)+'" r="3.5" fill="'+TEAL+'"/>';
    else s+='<circle cx="'+X(A[0])+'" cy="'+Y(A[1])+'" r="7" fill="'+PINK+'" stroke="#000" stroke-width="1.5"/><circle cx="'+X(B[0])+'" cy="'+Y(B[1])+'" r="7" fill="'+TEAL+'" stroke="#000" stroke-width="1.5"/>';
    const note=r===1?'Ann chiede (4, 2), Bob (2, 4): in tutto <span class="ok">(6, 6)</span>.':'Ann chiede (4, 4), Bob (1, 4): in tutto <span class="bad">5 mele e 8 banane</span>.';
    cell(duo,t,s,S+20,S+12,'Scatola di Edgeworth con '+t,note);
  });
})();
/* Domanda in eccesso di mele nel gioco */
(function(){
  const root=$('#z10'),W=560,H=300+20,ax=60,ay=20,aw=470,ah=230,lo=0.25,hi=4,ymin=-3,ymax=6;
  const X=r=>ax+(r-lo)/(hi-lo)*aw,Y=v=>ay+(ymax-v)/(ymax-ymin)*ah,f=v=>v.toFixed(1);
  let s='<line x1="'+ax+'" y1="'+Y(0)+'" x2="'+(ax+aw)+'" y2="'+Y(0)+'" stroke="#fff" stroke-width="1.5"/><line x1="'+ax+'" y1="'+ay+'" x2="'+ax+'" y2="'+(ay+ah)+'" stroke="#fff" stroke-width="1.5"/>';
  [-2,0,2,4,6].forEach(v=>{s+=tx(ax-8,Y(v)+5,fmt(v),{s:13,f:GRAY,a:'end'})});
  [1,2,3,4].forEach(r=>{s+=tx(X(r),Y(0)+18,fmt(r),{s:13,f:GRAY})+'<line x1="'+X(r)+'" y1="'+(Y(0)-4)+'" x2="'+X(r)+'" y2="'+(Y(0)+4)+'" stroke="#fff"/>'});
  s+=tx(ax+aw,ay+ah+40,'prezzo relativo delle mele r',{s:13,f:GRAY,a:'end'});
  const path=fn=>{let d='';for(let i=0;i<=120;i++){const r=lo+(hi-lo)*i/120,v=fn(r);if(v>ymax)continue;d+=(d?'L':'M')+f(X(r))+' '+f(Y(v))}return d};
  s+='<g class="zA"><path d="'+path(r=>-2)+'" fill="none" stroke="'+YEL+'" stroke-width="2.5" stroke-dasharray="7 5"/>'+tx(X(3.2),Y(-2)+20,'Ann: −2',{s:13,f:YEL})+'</g>';
  s+='<g class="zB"><path d="'+path(r=>2/r)+'" fill="none" stroke="'+PUR+'" stroke-width="2.5" stroke-dasharray="7 5"/>'+tx(X(0.62),Y(4.6),'Bob: 2/r',{s:13,f:PUR,a:'start'})+'</g>';
  s+='<g class="zT"><path d="'+path(r=>2/r-2)+'" fill="none" stroke="'+PINK+'" stroke-width="3.5"/>'+tx(X(1.25),Y(-2)-7,'totale: 2/r − 2',{s:13,f:PINK,a:'start'})+'</g>';
  s+='<g class="zE"><circle cx="'+X(1)+'" cy="'+Y(0)+'" r="7" fill="'+ORG+'" stroke="#000" stroke-width="1.5"/>'+tx(X(1)+9,Y(0)-9,'r = 1',{s:14,f:ORG,a:'start'})+'</g>';
  root.append(legend([[YEL,'eccesso di Ann','dash'],[PUR,'eccesso di Bob','dash'],[PINK,'domanda in eccesso totale'],[ORG,'prezzo di equilibrio','dot']]));
  svgBox(root,W,H,s,'Domanda in eccesso di mele: Ann sempre meno 2, Bob 2 diviso r, totale 2 diviso r meno 2, che si annulla in r uguale 1','34rem');
})();
};
QZ['10a']=()=>[
 {q:'Il moderatore annuncia '+K('r=1/2')+'. Che cosa succede sul mercato delle mele?',
  o:['Torna: domanda totale 6','Domanda in eccesso: se ne chiedono 8','Offerta in eccesso: se ne chiedono 5','Nessuno vuole mele'],a:1,
  e:'Ann chiede sempre 4 mele, Bob '+K('2/r=4')+': in tutto 8, ma ce ne sono 6. Il prezzo delle mele va alzato.',
  h:'Usa le domande '+K('(4,\\ 2r)')+' e '+K('(2/r,\\ 4)')+'.'}
];
QZ['10b']=()=>[
 {q:'Con i prezzi '+K('(r,1)')+', quanto vale la ricchezza di Ann se '+K('r=3')+'?',
  o:['6','18','3','2'],a:1,
  e:'La ricchezza è il valore della dotazione: '+K('\\pp\\cdot e(\\text{Ann}) = 3\\cdot 6 + 1\\cdot 0 = 18')+'. Se le mele rincarano, Ann diventa più ricca.',
  h:'Ann possiede 6 mele e nessuna banana. Quanto valgono a quei prezzi?'}
];
QZ['10c']=()=>[
 {q:'Perché nell\'esempio con l\'esternalità l\'equilibrio non è Pareto stabile?',
  o:['Perché i prezzi non sono positivi','Perché l\'individuo 1 subisce un danno dal consumo dell\'altro, che nessun prezzo tiene in conto','Perché le preferenze non sono monotone','Perché c\'è un solo bene'],a:1,
  e:'Il secondo sceglie il bene 2 guardando solo ai prezzi e al proprio piacere; il danno che quel consumo fa al primo non entra nella sua scelta. Dando al primo metà del bene 2 e al secondo tutto il bene 1 stanno meglio entrambi: il primo passa da −1 a −0,5, il secondo da 3 a 3,5.',
  h:'Quale ipotesi usa la dimostrazione del teorema, e quale ipotesi del modello viene a mancare?'}
];
QZ['10']=()=>[
 {q:'In un\'economia con due beni e prezzi positivi tutti spendono esattamente il valore della propria dotazione, e il mercato delle mele torna. Che cosa si può dire di quello delle banane?',
  o:['Torna anch\'esso','Non si può dire nulla','Ha per forza una domanda in eccesso','Torna solo se le preferenze sono Cobb-Douglas'],a:0,
  e:'Sommando i vincoli di bilancio, '+K('\\pu\\cdot(\\text{eccesso di mele}) = -\\pd\\cdot(\\text{eccesso di banane})')+'. Con prezzi positivi, se il primo è zero lo è anche il secondo.',
  h:'Somma i vincoli di bilancio di tutti gli individui.'},
 {q:'Il gioco delle mele non soddisfa le ipotesi della proposizione di esistenza, eppure ha un equilibrio. Perché non c\'è contraddizione?',
  o:['Perché il gioco ha due soli individui','Perché le ipotesi sono sufficienti, non necessarie','Perché la domanda di Bob non è continua','Perché l\'equilibrio trovato è sbagliato'],a:1,
  e:'La proposizione dice: se valgono le ipotesi, un equilibrio esiste. Non dice che senza di esse non esiste.',
  h:'Che tipo di condizione è un «se… allora…»?'},
 {q:'Che cosa afferma il primo teorema dell\'economia del benessere?',
  o:['Ogni allocazione Pareto stabile è un equilibrio','Ogni allocazione di equilibrio è Pareto stabile','L\'equilibrio è equo','L\'equilibrio è unico'],a:1,
  e:'Dice solo che in equilibrio non si spreca nulla. Non dice niente su equità o unicità.',
  h:'In quale verso va il collegamento fra equilibrio e Pareto?'},
 {q:'Se '+K('(\\pp,\\aA)')+' è un equilibrio concorrenziale, quale di questi lo è di sicuro?',
  o:[K('(2\\pp,\\ \\aA)'),K('(\\pp,\\ 2\\aA)'),K('(\\pp + (1,1),\\ \\aA)'),K('(\\pp,\\ e)')],a:0,
  e:'Moltiplicare tutti i prezzi per lo stesso numero positivo non cambia nessun insieme di bilancio, quindi né le scelte né la realizzabilità.',
  h:'Che cosa lascia invariato l\'insieme di bilancio '+K('\\pp\\cdot x \\le \\pp\\cdot e(i)')+'?'},
 {q:'Dalla simulazione d\'esame: '+K('\\uu_A=x_1x_2')+', '+K('\\uu_B=x_1^2x_2')+', '+K('e_A=(2,3)')+', '+K('e_B=(5,4)')+', prezzi '+K('(\\pu,1)')+'. Qual è il prezzo di equilibrio del bene 1?',
  o:['1',K('25/16'),K('7/9'),'2'],a:1,
  e:'A spende metà della ricchezza '+K('2\\pu+3')+' sul bene 1: '+K('(2\\pu+3)/(2\\pu)')+'. B ne spende due terzi di '+K('5\\pu+4')+': '+K('2(5\\pu+4)/(3\\pu)')+'. Ponendo la somma uguale a 7 e moltiplicando per '+K('6\\pu')+': '+K('6\\pu+9+20\\pu+16=42\\pu')+', cioè '+K('\\pu=25/16')+'.',
  h:'Con '+K('x_1^\\alpha x_2^\\beta')+' la quota di ricchezza spesa sul bene 1 è '+K('\\alpha/(\\alpha+\\beta)')+'. Poi fai tornare il mercato del bene 1: in tutto ce ne sono 7.'}
];


INIT[11]=function(){
const pleg=()=>legend([[P1C,'giocatore 1 (payoff e nodi)','box'],[P2C,'giocatore 2','box'],['#fff','insieme di informazione con più nodi','dash']]);
/* Gioco dei prezzi: sequenziale e simultaneo */
(function(){
  const root=$('#price11'),duo=el('div','duo');root.append(pleg(),duo);
  [[false,'Sequenziale: 2 vede la scelta di 1'],[true,'Simultaneo: 2 non la vede']].forEach(([sim,t])=>{
    const n=[{id:'r',x:150,y:34,p:'1'},{id:'a',x:75,y:112,p:'2',lx:-14,ly:-4},{id:'b',x:225,y:112,p:'2',lx:14,ly:-4},
      {id:'aa',x:38,y:188,pay:[1,1]},{id:'ab',x:112,y:188,pay:[0,2]},{id:'ba',x:188,y:188,pay:[2,0]},{id:'bb',x:262,y:188,pay:[0.5,0.5]}];
    const p=sim?'':'′';
    const s=gameTree({nodes:n,edges:[['r','a','H',-9],['r','b','L',9],['a','aa','H',-9],['a','ab','L',9],['b','ba','H'+p,-9],['b','bb','L'+p,9]],infos:sim?[['a','b']]:[]});
    cell(duo,t,s,300,222,'Albero del gioco dei prezzi, versione '+(sim?'simultanea':'sequenziale'));
  });
})();
/* Sasso, carta, forbici */
(function(){
  const root=$('#rps11'),A=['R','P','S'],beats={R:'S',S:'P',P:'R'};
  const nodes=[{id:'r',x:300,y:34,p:'1'}],edges=[];
  A.forEach((a,i)=>{const cx=100+i*200;nodes.push({id:a,x:cx,y:112,p:i===0?'2':'',lx:-14,ly:-4});edges.push(['r',a,a,i===0?-9:i===2?9:9]);
    A.forEach((b,j)=>{const id=a+b,v=a===b?0:beats[a]===b?1:-1;nodes.push({id,x:cx-62+j*62,y:190,pay:[v,-v]});edges.push([a,id,b,j===0?-8:8])})});
  root.append(pleg());
  svgBox(root,600,224,gameTree({nodes,edges,infos:[['R','P','S']]}),'Albero di sasso, carta, forbici con il giocatore 2 in un unico insieme di informazione','36rem');
})();
/* Il gioco con tre decisioni */
(function(){
  const root=$('#tree11');
  const nodes=[{id:'r',x:50,y:70,p:'1'},{id:'o1',x:50,y:160,pay:[2,2]},{id:'n2',x:180,y:70,p:'2'},{id:'o2',x:180,y:160,pay:[1,3]},
    {id:'n3',x:310,y:70,p:'1'},{id:'a',x:270,y:160,pay:[4,2]},{id:'b',x:350,y:160,pay:[3,4]}];
  const edges=[['r','o1','O',9],['r','n2','I',0],['n2','o2','O',9],['n2','n3','I',0],['n3','a','A',-9],['n3','b','B',9]];
  let s=gameTree({nodes,edges}).replace(/<text x="115" y="68"/,'<text x="115" y="60"');
  root.append(pleg());
  svgBox(root,400,196,s,'Albero: il giocatore 1 sceglie O o I; dopo I il giocatore 2 sceglie O o I; dopo I il giocatore 1 sceglie A o B','28rem');
})();
/* Strategie come funzioni: il progetto benefico */
(function(){
  const root=$('#charity11'),W=420,H=330,ax=58,ay=16,L=260,X=v=>ax+v/600*L,Y=v=>ay+L-v/600*L,f=v=>v.toFixed(1);
  let s='<path d="M'+ax+' '+ay+'V'+(ay+L)+'H'+(ax+L)+'" fill="none" stroke="#fff" stroke-width="1.5"/>';
  [0,300,600].forEach(v=>{s+=tx(X(v),ay+L+18,v,{s:13,f:GRAY})+(v?tx(ax-8,Y(v)+5,v,{s:13,f:GRAY,a:'end'}):'')});
  s+=tx(ax+L/2,ay+L+38,'contributo osservato x',{s:13,f:GRAY})+tx(16,ay+L/2,'risposta y = s₂(x)',{s:13,f:GRAY,x:' transform="rotate(-90 16 '+(ay+L/2)+')"'});
  s+='<line x1="'+X(300)+'" y1="'+Y(600)+'" x2="'+X(600)+'" y2="'+Y(300)+'" stroke="#777" stroke-width="1.4" stroke-dasharray="5 5"/>'+tx(X(290),Y(560),'x + y = 900',{s:12,f:GRAY,a:'end'});
  s+='<g class="ch1"><path d="M'+f(X(0))+' '+f(Y(0))+'H'+f(X(300))+'M'+f(X(300))+' '+f(Y(600))+'L'+f(X(600))+' '+f(Y(300))+'" fill="none" stroke="'+P2C+'" stroke-width="3.5"/>';
  s+='<circle cx="'+X(300)+'" cy="'+Y(0)+'" r="4" fill="#000" stroke="'+P2C+'" stroke-width="2"/></g>';
  s+='<line class="ch2" x1="'+X(0)+'" y1="'+Y(300)+'" x2="'+X(600)+'" y2="'+Y(300)+'" stroke="'+TEAL+'" stroke-width="3" stroke-dasharray="9 5"/>';
  root.append(legend([[P2C,'«completo quello che manca, se posso»'],[TEAL,'«verso sempre 300»','dash']]));
  svgBox(root,W,H,s,'Due strategie del giocatore 2 come funzioni del contributo osservato','26rem');
})();
/* Forma normale del gioco con tre decisioni */
(function(){
  const m=gameMatrix(['OA','OB','IA','IB'],['O','I'],[[[2,2],[2,2]],[[2,2],[2,2]],[[1,3],[4,2]],[[1,3],[3,4]]],{cw:84,x0:60});
  svgBox($('#nf11'),m.W,m.H,m.s,'Matrice del gioco con tre decisioni','16rem');
})();
/* Gioco dei prezzi in forma normale */
(function(){
  const root=$('#nfp11'),duo=el('div','duo');root.append(duo);
  const a=gameMatrix(['H','L'],["HH′","HL′","LH′","LL′"],[[[1,1],[1,1],[0,2],[0,2]],[[2,0],[0.5,0.5],[2,0],[0.5,0.5]]],{cw:66,x0:40,ps:13});
  const b=gameMatrix(['H','L'],['H','L'],[[[1,1],[0,2]],[[2,0],[0.5,0.5]]],{cw:80,x0:40});
  cell(duo,'Sequenziale',a.s,a.W,a.H,'Matrice 2 per 4 del gioco dei prezzi sequenziale');
  cell(duo,'Simultaneo',b.s,b.W,b.H,'Matrice 2 per 2 del gioco dei prezzi simultaneo');
})();
/* Giochi classici */
(function(){
  const root=$('#classic11'),g=el('div','multi');root.append(g);
  [['Matching pennies',['T','C'],['T','C'],[[[1,-1],[-1,1]],[[-1,1],[1,-1]]]],
   ['Dilemma del prigioniero',['C','D'],['C','D'],[[[2,2],[0,3]],[[3,0],[1,1]]]],
   ['Battaglia dei sessi',['A','B'],['A','B'],[[[2,1],[0,0]],[[0,0],[1,2]]]],
   ['Falco e colomba',['H','D'],['H','D'],[[[0,0],[3,1]],[[1,3],[2,2]]]],
   ['Coordinamento',['A','B'],['A','B'],[[[1,1],[0,0]],[[0,0],[1,1]]]],
   ['Coordinamento di Pareto',['A','B'],['A','B'],[[[2,2],[0,0]],[[0,0],[1,1]]]]].forEach(([t,r,c,v])=>{
    const m=gameMatrix(r,c,v,{cw:66,x0:34,y0:24});cell(g,t,m.s,m.W,m.H,t)});
})();
};
QZ['11a']=()=>[
 {q:'Nella versione simultanea del gioco dei prezzi, quanti insiemi di informazione ha l\'impresa 2, e quante scelte deve specificare?',
  o:['Due insiemi, due scelte','Un insieme, una scelta','Due insiemi, una scelta','Un insieme, due scelte'],a:1,
  e:'I suoi due nodi sono uniti da un unico insieme di informazione: non sa dove si trova, quindi può decidere una cosa sola. Nella versione sequenziale gli insiemi sono due, e le scelte due.',
  h:'Conta i gruppi di nodi che l\'impresa 2 non sa distinguere.'}
];
QZ['11b']=()=>[
 {q:'Nel gioco con tre decisioni, quanti profili di strategie ci sono?',
  o:['4','6','8','3'],a:2,
  e:'Il giocatore 1 ha 4 strategie ('+K('OA, OB, IA, IB')+'), il giocatore 2 ne ha 2 ('+K('O, I')+'): i profili sono '+K('4\\times 2=8')+', le celle della matrice.',
  h:'L\'insieme dei profili è il prodotto cartesiano dei due spazi di strategie.'}
];
QZ['11']=()=>[
 {q:'Che cos\'è una strategia?',
  o:['L\'azione che il giocatore sceglie per prima','Un piano che dice che cosa fare in ogni insieme di informazione del giocatore','Una distribuzione di probabilità sulle azioni','Il cammino seguito nell\'albero durante la partita'],a:1,
  e:'È un piano completo e contingente, anche per gli insiemi di informazione che il piano stesso non raggiunge.',
  h:'Ricorda perché '+K('O')+' da solo non basta come strategia.'},
 {q:'In un gioco delle slide '+K('\\sS_1=\\{O,A,P\\}')+' e '+K('\\sS_2=\\{A,P\\}')+'. Quanti profili di strategie ci sono?',
  o:['5','6','9','3'],a:1,
  e:K('3\\times 2=6')+'.',
  h:'Moltiplica il numero di strategie dei due giocatori.'},
 {q:'Nell\'albero con tre decisioni, quale profilo dà al giocatore 1 il payoff 4?',
  o:[K('(OA,\\ I)'),K('(IA,\\ I)'),K('(IA,\\ O)'),K('(IB,\\ I)')],a:1,
  e:'Il giocatore 1 entra, il 2 entra, il 1 sceglie '+K('A')+': si arriva alla foglia '+K('(4,2)')+'. È l\'esempio delle slide, '+K('\\uu_1(IA,I)=4')+'.',
  h:'Parti dalla radice e segui le azioni prescritte.'},
 {q:'Il passaggio fra forma estesa e forma normale…',
  o:['è unico in entrambi i versi','è unico dalla forma estesa alla normale, ma non al contrario','è unico dalla normale all\'estesa, ma non al contrario','non è mai unico'],a:1,
  e:'A ogni albero corrisponde una sola matrice; la stessa matrice può venire da alberi diversi, come il gioco dei prezzi simultaneo con l\'una o l\'altra impresa alla radice.',
  h:'Pensa a sasso, carta, forbici con l\'uno o l\'altro giocatore alla radice.'},
 {q:'Nel progetto benefico il giocatore 2 osserva il contributo '+K('x')+' prima di scegliere. Che cos\'è una sua strategia?',
  o:['Un numero in '+K('[0,600]'),'Una coppia di numeri','Una funzione che a ogni '+K('x')+' associa un '+K('y')+' in '+K('[0,600]'),'Una probabilità su '+K('[0,600]')],a:2,
  e:'Ha un insieme di informazione per ogni '+K('x')+' possibile, e il piano deve dire che cosa fa in ciascuno.',
  h:'Quanti insiemi di informazione ha il giocatore 2?'}
];


INIT[12]=function(){
const BOS=[[[2,1],[0,0]],[[0,0],[1,2]]];
/* Battaglia dei sessi e scelta in funzione della convinzione */
(function(){
  const root=$('#bos12'),duo=el('div','duo');root.append(duo);
  const m=gameMatrix(['A','B'],['A','B'],BOS,{cw:80,x0:40});
  cell(duo,'Battaglia dei sessi',m.s,m.W,m.H,'Matrice della battaglia dei sessi');
  const W=300,H=230,ax=40,ay=14,aw=240,ah=170,X=q=>ax+q*aw,Y=v=>ay+ah-v/2*ah;
  let s='<path d="M'+ax+' '+ay+'V'+(ay+ah)+'H'+(ax+aw)+'" fill="none" stroke="#fff" stroke-width="1.5"/>';
  [0,1,2].forEach(v=>{s+=tx(ax-8,Y(v)+5,v,{s:13,f:GRAY,a:'end'})});
  [[0,'0'],[1/3,'1/3'],[1,'1']].forEach(([q,t])=>{s+=tx(X(q),ay+ah+18,t,{s:13,f:GRAY})});
  s+=tx(ax+aw/2,ay+ah+36,'q = probabilità che 2 scelga A',{s:12,f:GRAY});
  s+='<line x1="'+X(1/3)+'" y1="'+ay+'" x2="'+X(1/3)+'" y2="'+(ay+ah)+'" stroke="#777" stroke-dasharray="4 5"/>';
  s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(1)+'" y2="'+Y(2)+'" stroke="'+PINK+'" stroke-width="3"/>'+tx(X(.86)-6,Y(1.72)-8,'A: 2q',{s:13,f:PINK,a:'end'});
  s+='<line x1="'+X(0)+'" y1="'+Y(1)+'" x2="'+X(1)+'" y2="'+Y(0)+'" stroke="'+ORG+'" stroke-width="3"/>'+tx(X(.08),Y(.92)-10,'B: 1 − q',{s:13,f:ORG,a:'start'});
  s+=tx(X(.17),Y(1.85),'conviene B',{s:12,f:ORG})+tx(X(.7),Y(.8),'conviene A',{s:12,f:PINK});
  cell(duo,'Payoff atteso del giocatore 1',s,W,H,'Payoff atteso del giocatore 1 da A e da B in funzione della probabilità q di A: le rette si incrociano in un terzo');
})();
/* I tre casi di payoff atteso */
(function(){
  const root=$('#eu12'),g=el('div','multi');root.append(legend([[PINK,'peso della cella: più intenso, più probabile','box']]),g);
  [[[.5,.5],[1,0]],[[1,0],[.5,.5]],[[.5,.5],[.5,.5]]].forEach(([sg,th])=>{
    const cw=72,rh=46,x0=44,y0=46;let s='',tot=0;
    s+=tx(x0+cw,14,'θ: A '+fmt(th[0])+' · B '+fmt(th[1]),{s:12,f:PUR});
    ['A','B'].forEach((c,j)=>{s+=tx(x0+j*cw+cw/2,y0-8,c,{s:14,i:1,serif:1,f:P2C})});
    ['A','B'].forEach((r,i)=>{s+=tx(x0-8,y0+i*rh+rh/2+5,r,{s:14,i:1,serif:1,f:P1C,a:'end'})+tx(10,y0+i*rh+rh/2+5,fmt(sg[i]),{s:12,f:TEAL,a:'start'});
      ['A','B'].forEach((c,j)=>{const w=sg[i]*th[j],u=BOS[i][j][0];tot+=w*u;
        s+='<rect x="'+(x0+j*cw)+'" y="'+(y0+i*rh)+'" width="'+cw+'" height="'+rh+'" fill="rgba(220,117,205,'+(w*0.9).toFixed(2)+')" stroke="#555"/>'+
          tx(x0+j*cw+cw/2,y0+i*rh+20,u,{s:16,f:w>.3?'#000':P1C,w:600})+tx(x0+j*cw+cw/2,y0+i*rh+37,'peso '+fmt(w),{s:11,f:w>.3?'#000':GRAY})})});
    s+=tx(16,y0-8,'σ',{s:13,f:TEAL,i:1,serif:1});
    cell(g,'σ₁ = ('+fmt(sg[0])+', '+fmt(sg[1])+')',s,x0+2*cw+8,y0+2*rh+8,'Matrice pesata','payoff atteso = <b>'+fmt(tot)+'</b>');
  });
})();
/* L'isola degli occhi azzurri: induzione su 1, 2, 3 */
(function(){
  const root=$('#eyes12'),W=560,cw=176,rh=58,y0=46;let s='';
  [1,2,3].forEach((k,c)=>{const x=10+c*cw;s+='<g class="eyc">'+tx(x+cw/2,20,k+(k===1?' persona':' persone')+' con occhi azzurri',{s:13,f:'#fff'});
    for(let d=1;d<=3;d++){const y=y0+(d-1)*rh,hit=d===k,after=d>k;
      s+='<rect x="'+(x+6)+'" y="'+y+'" width="'+(cw-12)+'" height="'+(rh-10)+'" rx="5" fill="'+(hit?'rgba(88,196,221,.18)':'none')+'" stroke="'+(hit?BLUE:'#333')+'"/>';
      for(let j=0;j<k;j++){const cx=x+cw/2-(k-1)*16+j*32;s+='<circle cx="'+cx+'" cy="'+(y+18)+'" r="10" fill="'+(after?'#333':BLUE)+'" stroke="'+(hit?'#fff':'none')+'" stroke-width="2"/>'}
      s+=tx(x+cw/2,y+42,after?'-':hit?(k===1?'compie il rito':'compiono il rito'):'nessun rito',{s:12,f:hit?BLUE:GRAY});
    }s+='</g>'});
  s+=tx(W/2,y0+3*rh+8,'riga 1: primo giorno dopo l\'annuncio · riga 2: secondo giorno · riga 3: terzo giorno',{s:12,f:GRAY});
  root.append(legend([[BLUE,'persona con gli occhi azzurri','dot'],[BLUE,'giorno del rito','box']]));
  svgBox(root,W,y0+3*rh+16,s,'Con k persone dagli occhi azzurri, tutte compiono il rito il giorno k dopo l\'annuncio','34rem');
})();
};
QZ['12a']=()=>[
 {q:'Battaglia dei sessi: il giocatore 1 gioca '+K('\\sig_1=(1/4,\\ 3/4)')+' e crede '+K('\\bel_{-1}=(1/2,\\ 1/2)')+'. Qual è il suo payoff atteso?',
  o:['0,5','0,625','0,75','1'],a:1,
  e:K('\\tfrac14\\cdot\\tfrac12\\cdot 2+\\tfrac34\\cdot\\tfrac12\\cdot 1=0{,}25+0{,}375=0{,}625')+'. Le celle fuori diagonale danno 0.',
  h:'Contano solo le celle '+K('(A,A)')+' e '+K('(B,B)')+': moltiplica i due pesi per il payoff.'}
];
QZ['12b']=()=>[
 {q:'Che cosa ha aggiunto, di nuovo, l\'annuncio dello straniero?',
  o:['Il fatto che sull\'isola ci sono persone con gli occhi azzurri','Il numero esatto di persone con gli occhi azzurri','Il fatto che «c\'è almeno una persona con gli occhi azzurri» è conoscenza comune','Niente: non ha effetto'],a:2,
  e:'Tutti sapevano già che c\'erano occhi azzurri: ognuno ne vede almeno 99. Non sapevano che tutti sanno che tutti sanno… L\'annuncio pubblico lo rende conoscenza comune, e l\'induzione può partire.',
  h:'Che cosa sa una persona con gli occhi azzurri prima dell\'annuncio? E che cosa sa di ciò che sanno gli altri?'}
];
QZ['12']=()=>[
 {q:'Che cos\'è una convinzione '+K('\\bel_{-i}')+'?',
  o:['La strategia mista di '+K('i'),'Una distribuzione di probabilità sulle strategie degli altri','La strategia che gli altri giocano davvero','Il payoff atteso di '+K('i')],a:1,
  e:'È ciò che '+K('i')+' crede delle scelte altrui. Può essere sbagliata, ed è soggettiva.',
  h:'Di chi sono le strategie su cui è definita?'},
 {q:'Battaglia dei sessi, '+K('\\sig_1=(1,0)')+' e '+K('\\bel_{-1}=(1/2,1/2)')+'. Payoff atteso del giocatore 1?',
  o:['2','1','0,75','0,5'],a:1,
  e:'Gioca '+K('A')+' di sicuro: con probabilità ½ prende 2, con ½ prende 0. Media 1.',
  h:'Guarda solo la riga '+K('A')+'.'},
 {q:'Il giocatore 1 della battaglia dei sessi crede che il 2 scelga '+K('A')+' con probabilità '+K('q=1/4')+'. Che cosa gli conviene?',
  o:[K('A'),K('B'),'È indifferente','Dipende dal giocatore 2'],a:1,
  e:K('A')+' gli dà '+K('2q=0{,}5')+', '+K('B')+' gli dà '+K('1-q=0{,}75')+'. Conviene '+K('A')+' solo per '+K('q \\gt 1/3')+'.',
  h:'Confronta '+K('2q')+' con '+K('1-q')+'.'},
 {q:'Quale di queste affermazioni sulla razionalità in teoria dei giochi è corretta?',
  o:['Un giocatore razionale massimizza il proprio guadagno in denaro','La razionalità esclude preferenze per l\'equità','Un giocatore razionale massimizza il suo payoff atteso soggettivo, qualunque cosa misurino i payoff','Un giocatore razionale conosce le strategie degli altri'],a:2,
  e:'La teoria accoglie ogni preferenza coerente rappresentabile con numeri. Le strategie altrui non le conosce: ha solo convinzioni.',
  h:'Che cosa possono rappresentare i payoff?'},
 {q:'Un fatto è conoscenza comune quando…',
  o:['tutti lo sanno','la maggioranza lo sa','tutti lo sanno, tutti sanno che tutti lo sanno, e così via all\'infinito','è stato annunciato'],a:2,
  e:'Il primo livello non basta, come mostra l\'isola: tutti sapevano degli occhi azzurri, ma non era conoscenza comune.',
  h:'Ripensa all\'effetto dell\'annuncio sull\'isola.'}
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
