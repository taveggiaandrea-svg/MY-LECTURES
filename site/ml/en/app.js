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

/* Machine Learning, English version: interface strings and the same KaTeX macros as the Italian page (one colour per variable) */
Object.assign(UI,{check:'Check',pickFirst:'Pick an answer first.',right:'Correct.',wrong:'Not quite.',play:'Play',pause:'Pause',seek:'Position in the animation',
  prev:'Previous lesson',next:'Next lesson',toc:'In this lesson',qnum:'Question',dl:'Download the lessons (Markdown, for NotebookLM)',dlFig:'Figure',dlMap:'Mind map',dlQuiz:'Quiz',dlAns:'Correct answer',dlExp:'Explanation',dlHint:'Hint',dlLesson:'Lesson',dlInq:'In-text quiz',reveal:'Show the solution',expl:'Why',noLang:'This lesson is not available in this language yet',partTag:'Part {p} · {d}',partEnd:'End of {d}\'s part',partEndTxt:'Lessons {a} to {b} are by {d}. From lesson {n} the course moves on to {d2}.',partStart:'{d}\'s part begins',partStartTxt:'Part {p} of the course starts here, taught by {d}.',partNav:'Part {p}: {d}',toLight:'Switch to light theme',toDark:'Switch to dark theme',ask:'Ask AI',askSend:'Ask',askKey:'Change key',askPrompt:'Gemini API key (kept only in this browser):',
  askSys:'You are a tutor. Answer in English, briefly and clearly, based on the lessons provided: first the open lesson, then the course map and the excerpts from other lessons. When you use another lesson, say which one. If the question goes beyond the course, say so.',
  askSlow:'no reply in time, trying the next model.',
  askFmt:'Write formulas in LaTeX between \\( \\) or \\[ \\], never with dollar signs.'});
Object.assign(UI,{exTag:'Work it out',exCheck:'Check',exEmpty:'Type a number in each box.',exRight:'Correct!',exWrong:'Not yet.',exSol:'Solution',
  progQuiz:'quizzes solved',progEx:'exercises',progAll:'Lesson completed!',
  vTitle:'Lesson video',vLang:{en:'in English',it:'in Italian'},vCC:'Captions',vSpeed:'Speed',vFull:'Full screen',vChapters:'Chapters'});
{const mc=(n,x)=>R`\htmlClass{k-${n}}{${x}}`;
Object.assign(MAC,{
  '\\Ws':mc('yellow','w'),'\\Wv':mc('yellow',String.raw`\mathbf{w}`),'\\Mm':mc('yellow','m'),'\\Bi':mc('yellow','b'),'\\Be':mc('yellow',String.raw`\beta`),
  '\\Xs':mc('blue','x'),'\\Xv':mc('blue',String.raw`\mathbf{x}`),'\\Xm':mc('blue','X'),'\\Ph':mc('blue',String.raw`\phi`),
  '\\Yy':mc('green','y'),'\\Yv':mc('green',String.raw`\mathbf{y}`),'\\Yh':mc('green',String.raw`\hat{y}`),
  '\\Ff':mc('green','f'),'\\Fh':mc('green',String.raw`\hat{f}`),'\\Fb':mc('green',String.raw`\bar{f}`),
  '\\cL':mc('pink',String.raw`\mathcal{L}`),'\\cl':mc('pink',String.raw`\ell`),
  '\\Et':mc('orange',String.raw`\eta`),'\\Kk':mc('orange','k'),'\\Bw':mc('orange',String.raw`\sigma`),'\\Rl':mc('orange',String.raw`\lambda`),
  '\\Eps':mc('purple',String.raw`\varepsilon`),'\\Sg':mc('purple',String.raw`\sigma`),
  '\\Gr':mc('teal',String.raw`\nabla`),
  '\\Al':mc('yellow',String.raw`\alpha`),'\\Sl':mc('pink',String.raw`\xi`),'\\Ka':mc('blue',String.raw`\kappa`),'\\Gk':mc('orange',String.raw`\gamma`)
});}

/* miniature: il diagramma più caratteristico di ogni lezione (viewBox 120x80, stesso rapporto 3:2 del sito) */
(function(){
/* miniature: il diagramma più caratteristico di ogni lezione */
const dots=(pts,c,r)=>pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${r||2.6}" fill="${c}"/>`).join('');
const T={
 0:`<path d="M10 22L110 40" stroke="#FFFF00" stroke-width="1.2" opacity=".3" fill="none"/><path d="M10 40L110 38" stroke="#FFFF00" stroke-width="1.2" opacity=".55" fill="none"/><path d="M10 62L110 20" stroke="#FFFF00" stroke-width="2.4" fill="none"/>`+dots([[18,60],[30,50],[42,52],[55,40],[66,42],[78,30],[90,31],[102,22]],'#fff')+`<path d="M92 58a9 9 0 1 1 9 9" fill="none" stroke="#DC75CD" stroke-width="1.8"/><path d="M101 71l-4 -4.5 6 -1z" fill="#DC75CD"/>`,
 1:`<path d="M8 66C36 58 44 40 62 38S92 22 112 14" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 3" opacity=".7"/>`+dots([[18,20],[30,32],[40,16],[52,26],[26,46],[66,14],[80,12],[44,36]],'#FF862F')+dots([[70,52],[84,44],[96,56],[58,64],[102,36],[80,66],[44,68],[108,62]],'#58C4DD')+`<circle cx="60" cy="42" r="5" fill="#fff" stroke="#000" stroke-width="1.5"/>`,
 2:[10,19,28,37].map(r=>`<ellipse cx="60" cy="50" rx="${r}" ry="${r*1.9}" fill="none" stroke="#58C4DD" stroke-width="1" opacity=".55"/>`).join('')+`<path d="M96 8L44 20L72 30L51 38L66 44L57 48L61 50" fill="none" stroke="#fff" stroke-width="1.2"/>`+dots([[96,8],[44,20],[72,30],[51,38],[66,44],[57,48],[61,50]],'#FFFF00',2.4),
 3:[[18,64,58],[32,44,52],[46,56,46],[60,30,40],[74,44,34],[88,18,28],[102,30,22]].map(q=>`<path d="M${q[0]} ${q[1]}V${q[2]}" stroke="#DC75CD" stroke-width="1.4"/>`).join('')+`<path d="M8 62L112 18" stroke="#FFFF00" stroke-width="2.2"/>`+dots([[18,64],[32,44],[46,56],[60,30],[74,44],[88,18],[102,30]],'#83C167',3),
 5:[0,1,2,3,4].map(j=>[0,1,2,3,4].map(i=>`<rect x="${16+i*18}" y="${10+j*13}" width="15" height="9" fill="${i===j?'#FF862F':'#8c8c8c'}"/>`).join('')).join(''),
 6:[10,18,26].map(r=>`<ellipse cx="78" cy="28" rx="${r*1.5}" ry="${r*.75}" transform="rotate(-35 78 28)" fill="none" stroke="#DC75CD" stroke-width="1.2"/>`).join('')+`<path d="M40 30L64 54L40 78L16 54Z" fill="rgba(88,196,221,.25)" stroke="#58C4DD" stroke-width="1.5"/><circle cx="40" cy="30" r="4" fill="#FFFF00"/><path d="M4 54H116M40 6V78" stroke="#555"/>`,
 7:`<path d="M8 66C50 66 54 14 112 14" fill="none" stroke="#FFFF00" stroke-width="2.2"/>`+dots([[14,66],[24,66],[33,66],[42,66],[52,66],[66,66]],'#58C4DD')+dots([[58,14],[70,14],[80,14],[90,14],[100,14],[108,14]],'#FF862F'),
 8:`<path d="M22 78L98 2" stroke="#FFFF00" stroke-width="2.2"/><path d="M6 66L72 0M48 80L114 14" stroke="#fff" stroke-dasharray="4 3" opacity=".7"/>`+dots([[20,22],[30,34],[14,40],[40,12],[26,10]],'#FF862F',3.2)+dots([[84,58],[98,48],[92,70],[106,64],[76,72]],'#58C4DD',3.2),
 9:dots([[60,40],[54,36],[66,44],[58,46],[64,34]],'#FF862F',3)+dots([[60,10],[84,18],[94,40],[84,62],[60,70],[36,62],[26,40],[36,18]],'#58C4DD',3)+`<circle cx="60" cy="40" r="17" fill="none" stroke="#FFFF00" stroke-width="2"/>`,
 4:`<path d="M14 10V68H110" fill="none" stroke="#555"/><path d="M18 18C34 54 60 62 108 64" fill="none" stroke="#58C4DD" stroke-width="1.6"/><path d="M18 64C60 62 88 50 108 14" fill="none" stroke="#5CD0B3" stroke-width="1.6"/><path d="M18 14C36 46 62 50 74 46S98 30 108 8" fill="none" stroke="#FC6255" stroke-width="2.4"/>`
};
Object.assign(T,{
 10:`<path d="M60 14L30 40M60 14L90 40M30 40L16 66M30 40L44 66M90 40L76 66M90 40L104 66" stroke="#8c8c8c" stroke-width="1.5" fill="none"/>`+[[60,14,'#fff'],[30,40,'#fff'],[90,40,'#fff']].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#000" stroke="${q[2]}" stroke-width="1.6"/>`).join('')+[[16,66,'#FF862F'],[44,66,'#58C4DD'],[76,66,'#58C4DD'],[104,66,'#FF862F']].map(q=>`<rect x="${q[0]-6}" y="${q[1]-6}" width="12" height="12" fill="${q[2]}"/>`).join(''),
 11:`<path d="M12 16L52 38M12 40H52M12 64L52 42" stroke="#58C4DD" stroke-width="2"/><circle cx="64" cy="40" r="14" fill="#000" stroke="#FFFF00" stroke-width="2.4"/><path d="M57 46H63V34H71" stroke="#FFFF00" stroke-width="1.8" fill="none"/><path d="M78 40H108M100 34l8 6-8 6" stroke="#83C167" stroke-width="2" fill="none"/>`,
 12:[[20,[18,40,62]],[60,[10,30,50,70]],[100,[28,52]]].map((L,k,A)=>k<2?L[1].map(y=>A[k+1][1].map(y2=>`<path d="M${L[0]} ${y}L${A[k+1][0]} ${y2}" stroke="#666" stroke-width=".9"/>`).join('')).join(''):'').join('')+[[20,[18,40,62],'#58C4DD'],[60,[10,30,50,70],'#FFFF00'],[100,[28,52],'#83C167']].map(L=>L[1].map(y=>`<circle cx="${L[0]}" cy="${y}" r="5.5" fill="${L[2]}"/>`).join('')).join(''),
 13:`<path d="M10 70H110" stroke="#555"/><rect x="18" y="52" width="22" height="18" fill="#58C4DD"/><rect x="49" y="14" width="22" height="56" fill="#FFFF00"/><rect x="80" y="60" width="22" height="10" fill="#FF862F"/>`,
 14:dots([[22,60],[30,50],[36,58],[44,44],[50,50],[56,38],[62,44],[70,30],[76,38],[84,24],[92,30],[98,18],[40,54],[66,36]],'#58C4DD',2.6)+`<path d="M10 70L110 10" stroke="#FFFF00" stroke-width="2.2"/><path d="M52 30L68 56" stroke="#DC75CD" stroke-width="1.6"/>`,
 15:dots([[20,20],[28,28],[16,32],[30,16],[24,36]],'#58C4DD',3)+dots([[84,22],[94,30],[100,18],[90,14],[104,28]],'#FF862F',3)+dots([[54,58],[62,66],[48,68],[66,56],[58,70]],'#83C167',3)+[[24,26],[94,22],[58,64]].map(q=>`<path d="M${q[0]-5} ${q[1]-5}l10 10m0-10l-10 10" stroke="#fff" stroke-width="2"/>`).join(''),
 16:`<path d="M12 10L50 30V50L12 70Z" fill="rgba(88,196,221,.3)" stroke="#58C4DD" stroke-width="1.6"/><path d="M108 10L70 30V50L108 70Z" fill="rgba(131,193,103,.3)" stroke="#83C167" stroke-width="1.6"/><rect x="54" y="30" width="12" height="20" fill="#FFFF00"/>`,
 17:`<path d="M10 72H110" stroke="#555"/>`+[[28,18,56,34,'#58C4DD'],[60,8,70,48,'#FFFF00'],[92,30,44,38,'#FF862F']].map(q=>`<path d="M${q[0]} ${q[1]}V${q[2]}M${q[0]-6} ${q[1]}h12M${q[0]-6} ${q[2]}h12" stroke="${q[4]}" stroke-width="2"/><circle cx="${q[0]}" cy="${q[3]}" r="4" fill="${q[4]}"/>`).join(''),
 18:[0,1,2,3].map(i=>[0,1,2].map(j=>`<rect x="${14+i*24}" y="${6+j*24}" width="21" height="21" fill="${i===3&&j===0?'#83C167':i===3&&j===1?'#FC6255':i===1&&j===1?'#444':i===0&&j===0?'#3f5a34':'#1c1c1c'}" stroke="#555"/>`).join('')).join('')+`<path d="M72.5 64V16.5H88" stroke="#FFFF00" stroke-width="2" fill="none"/><circle cx="72.5" cy="64" r="5" fill="#FFFF00"/>`
});
for(const k in T)THUMB[k]='<svg viewBox="0 0 120 80" aria-hidden="true">'+T[k]+'</svg>';
})();

/* Machine Learning: motore delle figure (grafici, player, costruzione delle formule) e adattamento al sito */

(function(){
'use strict';
/* ---------- KaTeX ---------- */
const col=(n,s)=>String.raw`\htmlClass{k-${n}}{${s}}`;
const MAC={
  '\\Ws':col('yellow','w'),'\\Wv':col('yellow',String.raw`\mathbf{w}`),'\\Mm':col('yellow','m'),'\\Bi':col('yellow','b'),'\\Be':col('yellow',String.raw`\beta`),
  '\\Xs':col('blue','x'),'\\Xv':col('blue',String.raw`\mathbf{x}`),'\\Xm':col('blue','X'),'\\Ph':col('blue',String.raw`\phi`),
  '\\Yy':col('green','y'),'\\Yv':col('green',String.raw`\mathbf{y}`),'\\Yh':col('green',String.raw`\hat{y}`),
  '\\Ff':col('green','f'),'\\Fh':col('green',String.raw`\hat{f}`),'\\Fb':col('green',String.raw`\bar{f}`),
  '\\cL':col('pink',String.raw`\mathcal{L}`),'\\cl':col('pink',String.raw`\ell`),
  '\\Et':col('orange',String.raw`\eta`),'\\Kk':col('orange','k'),'\\Bw':col('orange',String.raw`\sigma`),'\\Rl':col('orange',String.raw`\lambda`),
  '\\Eps':col('purple',String.raw`\varepsilon`),'\\Sg':col('purple',String.raw`\sigma`),
  '\\Gr':col('teal',String.raw`\nabla`),
  '\\Al':col('yellow',String.raw`\alpha`),'\\Sl':col('pink',String.raw`\xi`),'\\Ka':col('blue',String.raw`\kappa`),'\\Gk':col('orange',String.raw`\gamma`)
};
const KOPT={throwOnError:false,macros:MAC,trust:true,strict:'ignore'};
const K=s=>{try{return window.katex?katex.renderToString(s,Object.assign({},KOPT)):s}catch(e){return s}};

/* ---------- helpers ---------- */
const NS='http://www.w3.org/2000/svg';
function S(tag,at,par){const e=document.createElementNS(NS,tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function H(tag,at,par,html){const e=document.createElement(tag);if(at)for(const k in at){if(k==='class')e.className=at[k];else e.setAttribute(k,at[k])}if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e}
const C={blue:'#58C4DD',yellow:'#FFFF00',pink:'#DC75CD',green:'#83C167',orange:'#FF862F',teal:'#5CD0B3',purple:'#CAA3E8',red:'#FC6255',gray:'#8c8c8c',lg:'#c9c9c9',white:'#fff'};
/* separatore decimale secondo la lingua della pagina: virgola in italiano, punto in inglese */
const DEC=document.documentElement.lang==='en'?'.':',',DECT=DEC===','?'{,}':'.';
// le due facce della moneta: testa e croce, heads e tails
const COIN=DEC===','?['T','C']:['H','T'];
const nf=(x,d=2)=>{if(!isFinite(x))return '∞';let s=x.toFixed(d);if(parseFloat(s)===0)s=(0).toFixed(d);return s.replace('.',DEC).replace('-','−')};
const kn=(x,d=2)=>{let s=x.toFixed(d);if(parseFloat(s)===0)s=(0).toFixed(d);return s.replace('.',DECT)};
const big=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function rng(seed){let a=seed>>>0;const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  r.n=()=>{let u=0;while(u===0)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())};return r}

let uid=0;
function Plot(host,o){
  const W=o.W||600,Hh=o.H||400,m=o.m||[42,12,12,30];
  const svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,class:'plot',role:'img','aria-label':o.label||'Figure'},host);
  svg.style.maxWidth=(o.maxw||W)+'px';
  const id='cp'+(uid++),ax=m[0],ay=m[1],aw=W-m[0]-m[2],ah=Hh-m[1]-m[3];
  const defs=S('defs',null,svg),cp=S('clipPath',{id},defs);S('rect',{x:ax,y:ay,width:aw,height:ah},cp);
  const p={svg,W,H:Hh,ax,ay,aw,ah,xr:o.xr.slice(),yr:o.yr.slice()};
  p.bg=S('g',{'clip-path':`url(#${id})`},svg);p.g=S('g',{'clip-path':`url(#${id})`},svg);p.axg=S('g',null,svg);p.top=S('g',null,svg);
  p.sx=x=>ax+(x-p.xr[0])/(p.xr[1]-p.xr[0])*aw;
  p.sy=y=>ay+ah-(y-p.yr[0])/(p.yr[1]-p.yr[0])*ah;
  p.ix=px=>p.xr[0]+(px-ax)/aw*(p.xr[1]-p.xr[0]);
  p.iy=py=>p.yr[0]+(ay+ah-py)/ah*(p.yr[1]-p.yr[0]);
  p.axes=(xt,yt,xl,yl,fx,fy)=>{
    p.axg.textContent='';
    S('line',{x1:ax,y1:ay+ah,x2:ax+aw,y2:ay+ah,stroke:'#555','stroke-width':1},p.axg);
    S('line',{x1:ax,y1:ay,x2:ax,y2:ay+ah,stroke:'#555','stroke-width':1},p.axg);
    (xt||[]).forEach(v=>{const X=p.sx(v);S('line',{x1:X,y1:ay+ah,x2:X,y2:ay+ah+4,stroke:'#555'},p.axg);
      S('text',{x:X,y:ay+ah+18,'text-anchor':'middle'},p.axg).textContent=fx?fx(v):String(v).replace('.',DEC).replace('-','−')});
    (yt||[]).forEach(v=>{const Y=p.sy(v);S('line',{x1:ax-4,y1:Y,x2:ax,y2:Y,stroke:'#555'},p.axg);
      S('text',{x:ax-8,y:Y+4.5,'text-anchor':'end'},p.axg).textContent=fy?fy(v):String(v).replace('.',DEC).replace('-','−')});
    if(xl)S('text',{x:ax+aw/2,y:Hh-6,'text-anchor':'middle',class:'tag'},p.axg).textContent=xl;
    if(yl)S('text',{x:ax+6,y:ay+12,'text-anchor':'start',class:'tag'},p.axg).textContent=yl;
  };
  p.curve=(fn,x0,x1,n)=>{n=n||240;let d='',pen=false;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;let y=fn(x);
      if(!isFinite(y)){pen=false;continue}const Y=clamp(p.sy(y),-2000,3000);d+=(pen?'L':'M')+p.sx(x).toFixed(1)+' '+Y.toFixed(1);pen=true}return d};
  p.poly=pts=>pts.map((q,i)=>(i?'L':'M')+p.sx(q[0]).toFixed(1)+' '+clamp(p.sy(q[1]),-2000,3000).toFixed(1)).join('');
  p.image=(cv)=>{if(!p.img)p.img=S('image',{x:ax,y:ay,width:aw,height:ah,preserveAspectRatio:'none'},p.bg);p.img.setAttribute('href',cv.toDataURL())};
  return p;
}
function drag(p,target,cb,start){target.style.touchAction='none';
  target.addEventListener('pointerdown',e=>{
    const pos=ev=>{const r=p.svg.getBoundingClientRect();return [p.ix((ev.clientX-r.left)/r.width*p.W),p.iy((ev.clientY-r.top)/r.height*p.H)]};
    const s=pos(e);const tok=start?start(s[0],s[1]):null;if(tok===false)return;
    try{target.setPointerCapture(e.pointerId)}catch(_){}
    const mv=ev=>{const q=pos(ev);cb(q[0],q[1],tok)};
    const up=()=>{target.removeEventListener('pointermove',mv);target.removeEventListener('pointerup',up);target.removeEventListener('pointercancel',up)};
    target.addEventListener('pointermove',mv);target.addEventListener('pointerup',up);target.addEventListener('pointercancel',up);
    mv(e);e.preventDefault();
  });
}
function slider(host,label,min,max,step,val,fmt,cb){
  const l=H('label',{class:'sl'},host);H('span',null,l,label);
  const inp=H('input',{type:'range',min,max,step,value:val},l);const v=H('span',null,l,fmt(+val));
  inp.addEventListener('input',()=>{v.innerHTML=fmt(+inp.value);cb(+inp.value)});
  return {el:l,input:inp,set(x){inp.value=x;v.innerHTML=fmt(+inp.value)},get:()=>+inp.value};
}
function buttons(host,items,sel,cb){
  const r=H('div',{class:'row',role:'group'},host);const bs=items.map((t,i)=>{const b=H('button',{type:'button','aria-pressed':i===sel?'true':'false'},r,t);
    b.addEventListener('click',()=>{bs.forEach((x,j)=>x.setAttribute('aria-pressed',j===i?'true':'false'));cb(i)});return b});
  return {el:r,bs,set(i){bs.forEach((x,j)=>x.setAttribute('aria-pressed',j===i?'true':'false'))}};
}
function btn(host,text,cb){const b=H('button',{type:'button'},host,text);b.addEventListener('click',()=>cb(b));return b}
/* controlli in stile video: play/pausa, tempo, barra trascinabile */
function player(host,N,fps,onFrame){
  const IC={play:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" fill="currentColor"/></svg>'};
  const bar=H('div',{class:'player'},host),b=H('button',{type:'button','aria-label':'Play'},bar,IC.play),tm=H('span',{class:'tm'},bar);
  const sc=H('input',{type:'range',min:0,max:N,step:0.01,value:0,'aria-label':'Position in the animation'},bar);
  let pos=0,raf=null,last=0;const f=x=>{const s=Math.floor(x/fps+1e-6);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  function show(){sc.value=pos;tm.textContent=f(pos)+' / '+f(N);onFrame(pos)}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=null}b.innerHTML=IC.play;b.setAttribute('aria-label','Play')}
  function tick(ts){if(!last)last=ts;pos=Math.min(N,pos+Math.min(0.1,(ts-last)/1000)*fps);last=ts;show();if(pos>=N){raf=null;stop()}else raf=requestAnimationFrame(tick)}
  function play(){if(pos>=N)pos=0;last=0;b.innerHTML=IC.pause;b.setAttribute('aria-label','Pause');raf=requestAnimationFrame(tick)}
  b.addEventListener('click',()=>raf?stop():play());
  sc.addEventListener('input',()=>{stop();pos=+sc.value;show()});
  show();return {stop,play,seek(k){stop();pos=k;show()}};
}
const out=host=>H('div',{class:'res','aria-live':'polite'},host);
const legend=(host,items)=>H('div',{class:'mini'},host,items.map(a=>`<span><i class="${a[2]||''}" style="background:${a[0]}${a[3]?';'+a[3]:''}"></i>${a[1]}</span>`).join(''));

/* ---------- numerica ---------- */
function lstsq(Phi,y){const N=Phi.length,k=Phi[0].length,Q=[],R=[];
  for(let j=0;j<k;j++){R.push(new Float64Array(k));const v=new Float64Array(N);for(let i=0;i<N;i++)v[i]=Phi[i][j];
    for(let pass=0;pass<2;pass++)for(let q=0;q<j;q++){let d=0;for(let i=0;i<N;i++)d+=Q[q][i]*v[i];R[q][j]+=d;for(let i=0;i<N;i++)v[i]-=d*Q[q][i]}
    let nr=0;for(let i=0;i<N;i++)nr+=v[i]*v[i];nr=Math.sqrt(nr);R[j][j]=nr;if(nr>1e-9)for(let i=0;i<N;i++)v[i]/=nr;else v.fill(0);Q.push(v)}
  const w=new Float64Array(k);for(let j=k-1;j>=0;j--){let s=0;for(let i=0;i<N;i++)s+=Q[j][i]*y[i];for(let q=j+1;q<k;q++)s-=R[j][q]*w[q];w[j]=R[j][j]>1e-9?s/R[j][j]:0}
  return w}
function cheb(x,deg,a,b){const t=(2*x-a-b)/(b-a),r=[1];if(deg>=1)r.push(t);for(let j=2;j<=deg;j++)r.push(2*t*r[j-1]-r[j-2]);return r}
function polyFit(xs,ys,deg,a,b){const w=lstsq(xs.map(x=>cheb(x,deg,a,b)),ys);return x=>{const c=cheb(x,deg,a,b);let s=0;for(let j=0;j<=deg;j++)s+=w[j]*c[j];return s}}
const mse=(fn,xs,ys)=>{let s=0;for(let i=0;i<xs.length;i++){const e=ys[i]-fn(xs[i]);s+=e*e}return s/xs.length};

const FIG={};
window.__ML={DEC,DECT,COIN,FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,cheb,polyFit,mse,KOPT,MAC};
})();
(function(){
'use strict';
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,polyFit,mse}=window.__ML;

/* ===== Lezione 0 ===== */
const PART={1:['#58C4DD','Supervised learning and model evaluation'],2:['#83C167','Unsupervised learning'],3:['#FF862F','Reinforcement learning'],0:['#8c8c8c','Coding session']};
const LESS=[
 {n:'1',t:'Introduction',p:1,go:1,f:'01-Introduction',d:'What machine learning is, the three kinds of learning, how error is measured, train/validation/test and a first classifier: k-NN.'},
 {n:'2',t:'Optimization',p:1,go:2,f:'02-optimization',d:'Cost functions, minima and convexity, gradient descent, step size, SGD, subgradients and constraints.'},
 {n:'3',t:'Least squares (OLS)',p:1,go:3,f:'03-OLS',d:'The best line: closed form, normal equations, orthogonal projection and maximum likelihood.'},
 {n:'4',t:'Bias and variance',p:1,go:4,f:'04-bias variance',d:'Basis functions, underfitting and overfitting, bias-variance decomposition.'},
 {n:'5',t:'Model selection',p:1,go:5,f:'05-model selection',d:'True and empirical risk, hold-out, Hoeffding\'s inequality, k-fold cross-validation.'},
 {n:'6',t:'Regularization',p:1,go:6,f:'06-regularization & coding session',d:'Penalizing large weights: ridge, lasso, and their geometric reading.'},
 {n:'7',t:'Logistic regression',p:1,go:7,f:'07-Logistic regression',d:'Linear classifiers, sigmoid, maximum likelihood, softmax, confusion matrix and ROC curve.'},
 {n:'8',t:'SVM',p:1,go:8,f:'8-SVM',d:'The separator with the widest margin, soft margin and hinge loss.'},
 {n:'9',t:'Kernel methods',p:1,go:9,f:'9-Kernel methods',d:'Dual form, support vectors, kernel trick, polynomial and RBF kernels.'},
 {n:'·',t:'Coding session 2',p:0,f:'Coding session 2'},
 {n:'10',t:'Entropy and decision trees',p:1,go:10,f:'entropy_decision trees',d:'Information and entropy, information gain, how a tree grows, when to stop it, random forests.'},
 {n:'11',t:'k-NN and Perceptron',p:1,go:11,f:'Supervised learning intro, KNN & Perceptron',d:'Classifying with neighbours, the artificial neuron, the perceptron learning rule and its convergence.'},
 {n:'12',t:'MLP and backpropagation',p:1,go:12,f:'MLP_backprop',d:'The XOR limit, multi-layer networks, activation functions, backpropagation, mini-batch SGD, early stopping.'},
 {n:'13',t:'Softmax',p:1,go:13,f:'softmax_lecture_notes',d:'The output layer for many classes, the cross-entropy and the update rules.'},
 {n:'14',t:'PCA',p:2,go:14,f:'Lecture_PCA',d:'Reducing dimensions while keeping the variance: principal directions, eigenvectors of the covariance, reconstruction.'},
 {n:'15',t:'Clustering',p:2,go:15,f:'Lecture_Clustering',d:'Distances, hierarchical clustering and dendrograms, k-means and its limits.'},
 {n:'·',t:'Coding session 3',p:0,f:'coding_session_3.ipynb.zip'},
 {n:'16',t:'Autoencoders and VAEs',p:2,go:16,f:'AE_VAE, autoencoders_vae_lecture_notes',d:'Compressing and reconstructing, the bottleneck, detecting anomalies, and generating new data with VAEs.'},
 {n:'17',t:'Bandits',p:3,go:17,f:'22-bandits',d:'Explore or exploit: regret, explore-then-commit, ε-greedy, UCB, Hedge and EXP3.'},
 {n:'18',t:'Introduction to RL',p:3,go:18,f:'23-rl',d:'Markov decision processes, value functions, Bellman equations, Q-learning.'}
];

window.__ML.LESS=LESS;window.__ML.PART=PART;

/* il ciclo di apprendimento in funzione */
FIG.loop=function(st){
  const r=rng(31),tr=[],te=[];for(let i=0;i<14;i++){const x=(i+r())/14;tr.push([x,0.55+1.5*x+0.22*r.n()])}for(let i=0;i<10;i++){const x=r();te.push([x,0.55+1.5*x+0.22*r.n()])}
  const eta=0.12,TMAX=60;
  const cost=(P,m,b)=>P.reduce((s,d)=>s+(m*(d[0]-.5)+b-d[1])**2,0)/P.length;
  const ST=[];{let m=-1.6,b=1.9;for(let t=0;t<=TMAX;t++){ST.push({m,b,tr:cost(tr,m,b),te:cost(te,m,b)});let gm=0,gb=0;tr.forEach(d=>{const e=m*(d[0]-.5)+b-d[1];gm+=2*e*(d[0]-.5);gb+=2*e});m-=eta*gm/tr.length*6;b-=eta*gb/tr.length}}
  legend(st,[['#fff','training','dot'],['transparent','test','dot','box-shadow:inset 0 0 0 1.5px #c9c9c9'],[C.yellow,'model'],[C.pink,'errors'],[C.lg,'training cost'],[C.red,'test cost']]);
  const duo=H('div',{class:'duo'},st);
  const p=Plot(duo,{W:420,H:346,m:[34,10,10,42],xr:[0,1],yr:[-0.2,2.8],label:'Data and model line'});p.axes([0,0.5,1],[0,1,2],'input','output');
  const q=Plot(duo,{W:420,H:346,m:[40,10,12,42],xr:[0,TMAX],yr:[0,1.6],label:'Training and test cost at each round'});q.axes([0,20,40,60],[0,0.5,1,1.5],'rounds','cost');
  const g=S('g',null,p.g),gq=S('g',null,q.g),res=out(st);
  function draw(tf){g.textContent='';gq.textContent='';const t=Math.min(TMAX,Math.floor(tf)),fr=tf-t,nx=ST[Math.min(TMAX,t+1)],L=(a,b)=>a+(b-a)*fr,s={m:L(ST[t].m,nx.m),b:L(ST[t].b,nx.b),tr:L(ST[t].tr,nx.tr),te:L(ST[t].te,nx.te)},f=x=>s.m*(x-.5)+s.b;
    tr.forEach(d=>S('line',{x1:p.sx(d[0]),x2:p.sx(d[0]),y1:p.sy(d[1]),y2:p.sy(f(d[0])),stroke:C.pink,'stroke-width':1.6},g));
    S('line',{x1:p.sx(0),y1:p.sy(f(0)),x2:p.sx(1),y2:p.sy(f(1)),stroke:C.yellow,'stroke-width':2.5},g);
    te.forEach(d=>S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:4,fill:'none',stroke:'#c9c9c9','stroke-width':1.5},g));
    tr.forEach(d=>S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:4.2,fill:'#fff'},g));
    const h=ST.slice(0,t+1).concat([s]),hx=i=>i<=t?i:tf;
    S('path',{d:q.poly(h.map((v,i)=>[hx(i),v.tr])),fill:'none',stroke:C.lg,'stroke-width':2},gq);S('path',{d:q.poly(h.map((v,i)=>[hx(i),v.te])),fill:'none',stroke:C.red,'stroke-width':2},gq);
    S('circle',{cx:q.sx(tf),cy:q.sy(s.tr),r:4.5,fill:C.lg},gq);S('circle',{cx:q.sx(tf),cy:q.sy(s.te),r:4.5,fill:C.red},gq);
    const d0=t?ST[t-1].tr-ST[t].tr:0;
    res.innerHTML=(t===0?'Round 0: the line is the starting one, deliberately a bad choice.':`Round ${t}: the correction lowered the cost by ${nf(d0,4)}.`+(d0<0.0005?' <span class="ok">By now there is almost nothing left to correct.</span>':''))+
      `<br>Training cost ${nf(ST[t].tr,3)} · test cost <span style="color:${C.red}">${nf(ST[t].te,3)}</span> · slope ${nf(ST[t].m,2)}`}
  player(st,TMAX,4,draw);
};

/* ===== Lezione 1 ===== */
FIG.tradml=function(st){
  const r=rng(9),P=[];for(let i=0;i<9;i++)P.push([clamp(3.4+1.5*r.n(),0.4,9.6),0]);for(let i=0;i<9;i++)P.push([clamp(6.6+1.5*r.n(),0.4,9.6),1]);
  let mode=1,s=2.5;const CC=[C.orange,C.blue];
  buttons(st,['Traditional programming','Machine learning'],1,i=>{mode=i;draw()});
  const p=Plot(st,{W:600,H:210,m:[14,10,14,30],xr:[0,10],yr:[0,3],label:'Labelled examples along an axis and the threshold of the rule'});
  p.axes([0,2,4,6,8,10],null);
  const g=S('g',null,p.g),hd=S('circle',{r:9,fill:C.yellow,stroke:'#000','stroke-width':2},p.top),res=out(st);
  const errs=t=>P.reduce((n,q)=>n+((q[0]>t?1:0)!==q[1]?1:0),0);
  function learn(){const xs=P.map(q=>q[0]).sort((a,b)=>a-b);let best=0,be=1e9;for(let i=0;i<=xs.length;i++){const t=i===0?xs[0]-0.3:i===xs.length?xs[i-1]+0.3:(xs[i-1]+xs[i])/2,e=errs(t);if(e<be){be=e;best=t}}return best}
  function draw(){if(mode===1)s=learn();g.textContent='';
    S('rect',{x:p.sx(0),y:p.ay,width:p.sx(s)-p.sx(0),height:p.ah,fill:'rgba(255,134,47,.16)'},g);S('rect',{x:p.sx(s),y:p.ay,width:p.sx(10)-p.sx(s),height:p.ah,fill:'rgba(88,196,221,.16)'},g);
    S('line',{x1:p.sx(s),x2:p.sx(s),y1:p.ay,y2:p.ay+p.ah,stroke:C.yellow,'stroke-width':2.5},g);
    P.forEach(q=>{const wrong=(q[0]>s?1:0)!==q[1];S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]?1:2),r:6.5,fill:CC[q[1]],stroke:wrong?'#fff':'#000','stroke-width':wrong?2.5:1,class:mode===1?'hd':''},g)});
    hd.setAttribute('cx',p.sx(s));hd.setAttribute('cy',p.ay+p.ah);hd.setAttribute('display',mode===0?'':'none');
    const e=errs(s),rule=`if the measurement exceeds <b style="color:${C.yellow}">${nf(s,1)}</b> then blue, otherwise orange`;
    res.innerHTML=(mode===0?`Rule written by you: ${rule}.`:`Rule derived from the 18 examples: ${rule}.`)+`<br>Misclassified examples (white border): ${e} out of 18.`+(mode===0?'':' Drag an example.')}
  drag(p,p.svg,(x,y,i)=>{if(mode===0)s=Math.round(clamp(x,0.2,9.8)*10)/10;else P[i][0]=Math.round(clamp(x,0.3,9.7)*10)/10;draw()},(x,y)=>{if(mode===0)return -1;let bi=0,bd=1e9;P.forEach((q,i)=>{const d=((q[0]-x)*p.aw/10)**2+(((q[1]?1:2)-y)*p.ah/3)**2;if(d<bd){bd=d;bi=i}});return bi});
  draw();
};
FIG.encode=function(st){
  let cat=2,mode=0;const names=['a','b','c'];
  buttons(st,names.map(n=>K(`x=\\text{${n}}`)),cat,i=>{cat=i;draw()});
  buttons(st,['One-hot','Dummy'],0,i=>{mode=i;draw()});
  const v=H('div',{class:'vec'},st),res=out(st);
  function draw(){const vec=mode===0?[0,1,2].map(j=>j===cat?1:0):[0,1].map(j=>j===cat?1:0);
    v.innerHTML=K(`o(x)=(${vec.join(',\\,')})`);
    res.innerHTML=mode===0?`Three positions, one per category: the one for "${names[cat]}" is 1. The sum of the three is always 1.`
      :`Two positions, for "a" and "b"; "c" is the reference category`+(cat===2?' and becomes the all-zeros vector.':`. Here the position of "${names[cat]}" is 1.`)}
  draw();
};

/* ---- k-NN ---- */
const KNN=(function(){
  const r=rng(11),XR=[-3,3],YR=[-2.15,2.15];
  const cen=[[[-1.5,0.5],[-0.3,1.25],[1.0,1.3]],[[0.3,-0.35],[1.6,0.1],[-0.9,-1.2]]];
  function draw(n){const P=[];for(let c=0;c<2;c++)for(let i=0;i<n;i++){let x,y;do{const m=cen[c][Math.floor(r()*3)];x=m[0]+0.62*r.n();y=m[1]+0.62*r.n()}while(x<XR[0]+.1||x>XR[1]-.1||y<YR[0]+.1||y>YR[1]-.1);P.push([x,y,c])}return P}
  const train=draw(100),test=draw(250);
  function order(x,y){const d=train.map((t,i)=>[(t[0]-x)**2+(t[1]-y)**2,i]);d.sort((a,b)=>a[0]-b[0]);return d.map(q=>q[1])}
  function cum(x,y){const o=order(x,y),c=new Uint8Array(o.length);let s=0;for(let i=0;i<o.length;i++){s+=train[o[i]][2];c[i]=s}return c}
  const KS=[1,3,5,7,9,11,15,21,31,45,65,95,135,199];
  let errs=null;
  function errors(){if(errs)return errs;const f=(set)=>{const cs=set.map(q=>cum(q[0],q[1]));return KS.map(k=>{let e=0;set.forEach((q,i)=>{const pred=cs[i][k-1]*2>k?1:0;if(pred!==q[2])e++});return e/set.length})};
    errs={tr:f(train),te:f(test)};return errs}
  let grid=null;const NX=120,NY=86;
  function regions(){if(grid)return grid;grid=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=XR[0]+(i+.5)/NX*(XR[1]-XR[0]),y=YR[1]-(j+.5)/NY*(YR[1]-YR[0]);grid.push(cum(x,y))}return grid}
  return {train,test,order,KS,errors,regions,XR,YR,NX,NY};
})();
window.__ML.KNN=KNN;
FIG.knn=function(st,o){
  const CC=[C.orange,C.blue],NM=['orange','blue'];
  let ki=Math.max(0,KNN.KS.indexOf(o.k||1)),tp=[-0.35,0.25];
  let sl=null;
  if(o.regions)sl=slider(st,K('\\Kk')+' (number of neighbours)',0,KNN.KS.length-1,1,ki,v=>KNN.KS[v],v=>{ki=v;redraw(true)});
  const p=Plot(st,{W:600,H:430,m:[0,0,0,0],xr:KNN.XR,yr:KNN.YR,label:'Orange and blue points in the plane with a white point to classify'});
  S('rect',{x:.5,y:.5,width:599,height:429,fill:'none',stroke:'#333'},p.top);
  const gl=S('g',null,p.g),gp=S('g',null,p.g);
  const dots=KNN.train.map(t=>S('circle',{cx:p.sx(t[0]),cy:p.sy(t[1]),r:4.2,fill:CC[t[2]],stroke:'#000','stroke-width':1},gp));
  const me=S('circle',{r:9,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},p.top);
  const res=out(st);
  let ep=null,mark=null;
  if(o.errors){
    legend(st,[[C.lg,'training error'],[C.red,'test error']]);
    ep=Plot(st,{W:600,H:230,m:[44,12,14,44],xr:[-0.5,KNN.KS.length-0.5],yr:[0,0.42],label:'Training and test error as k varies'});
    ep.axes(KNN.KS.map((_,i)=>i),[0,0.1,0.2,0.3,0.4],null,null,v=>KNN.KS[v]);S('text',{x:ep.ax+ep.aw,y:ep.ay+12,'text-anchor':'end',class:'tag'},ep.axg).textContent='fraction of errors';
    S('text',{x:ep.ax+ep.aw/2,y:ep.H-6,'text-anchor':'middle',class:'tag'},ep.axg).textContent='k';
    S('text',{x:ep.sx(0)+2,y:ep.H-6,'text-anchor':'start'},ep.axg).textContent='← overfitting';
    S('text',{x:ep.ax+ep.aw,y:ep.H-6,'text-anchor':'end'},ep.axg).textContent='underfitting →';
    const E=KNN.errors();
    [['tr',C.lg],['te',C.red]].forEach(a=>{S('path',{d:ep.poly(E[a[0]].map((v,i)=>[i,v])),fill:'none',stroke:a[1],'stroke-width':2},ep.g);
      E[a[0]].forEach((v,i)=>S('circle',{cx:ep.sx(i),cy:ep.sy(v),r:3,fill:a[1]},ep.top))});
    mark=S('line',{y1:ep.ay,y2:ep.ay+ep.ah,stroke:'#fff','stroke-dasharray':'4 4'},ep.top);
  }
  function redraw(full){
    const k=KNN.KS[ki];
    if(o.regions&&full){const G=KNN.regions(),cv=document.createElement('canvas');cv.width=KNN.NX;cv.height=KNN.NY;const c=cv.getContext('2d'),im=c.createImageData(KNN.NX,KNN.NY);
      for(let i=0;i<G.length;i++){const one=G[i][k-1]*2>k;im.data[4*i]=one?88:255;im.data[4*i+1]=one?196:134;im.data[4*i+2]=one?221:47;im.data[4*i+3]=52}
      c.putImageData(im,0,0);p.image(cv)}
    const ord=KNN.order(tp[0],tp[1]).slice(0,k);let n1=0;ord.forEach(i=>n1+=KNN.train[i][2]);const pred=n1*2>k?1:0;
    gl.textContent='';const show=ord.slice(0,25);
    show.forEach(i=>{const t=KNN.train[i];S('line',{x1:p.sx(tp[0]),y1:p.sy(tp[1]),x2:p.sx(t[0]),y2:p.sy(t[1]),stroke:'#fff','stroke-width':1,opacity:.7},gl)});
    if(k>25){const far=KNN.train[ord[k-1]],rad=Math.hypot(far[0]-tp[0],far[1]-tp[1])*p.aw/(p.xr[1]-p.xr[0]);S('circle',{cx:p.sx(tp[0]),cy:p.sy(tp[1]),r:rad,fill:'none',stroke:'#fff','stroke-dasharray':'4 4',opacity:.7},gl)}
    me.setAttribute('cx',p.sx(tp[0]));me.setAttribute('cy',p.sy(tp[1]));me.setAttribute('stroke',CC[pred]);me.setAttribute('stroke-width',4);
    let s=k===1?`The nearest training point is <b style="color:${CC[pred]}">${NM[pred]}</b>: the white point is classified as ${NM[pred]}.`
      :`Among the ${k} nearest: <span style="color:${C.orange}">${k-n1} orange</span>, <span style="color:${C.blue}">${n1} blue</span>. The majority wins: <b style="color:${CC[pred]}">${NM[pred]}</b>.`;
    if(o.errors){const E=KNN.errors();s+=`<br>With ${K('\\Kk='+k)}: training error ${nf(E.tr[ki]*100,1)}%, test error <span style="color:${C.red}">${nf(E.te[ki]*100,1)}%</span>.`;
      mark.setAttribute('x1',ep.sx(ki));mark.setAttribute('x2',ep.sx(ki))}
    res.innerHTML=s;
  }
  drag(p,p.svg,(x,y)=>{tp=[clamp(x,KNN.XR[0]+.08,KNN.XR[1]-.08),clamp(y,KNN.YR[0]+.08,KNN.YR[1]-.08)];redraw(false)});
  redraw(true);
};

/* ---- flessibilità: train vs test ---- */
FIG.flex=function(st){
  const f=x=>Math.sin(2*Math.PI*x)+0.7*x,sd=0.38,r=rng(5);
  const N=30,xs=[],ys=[],xt=[],yt=[];
  for(let i=0;i<N;i++){const x=(i+0.15+0.7*r())/N;xs.push(x);ys.push(f(x)+sd*r.n())}
  for(let i=0;i<600;i++){const x=r();xt.push(x);yt.push(f(x)+sd*r.n())}
  const DMAX=14,fits=[],tr=[],te=[];
  for(let d=1;d<=DMAX;d++){const g=polyFit(xs,ys,d,0,1);fits.push(g);tr.push(mse(g,xs,ys));te.push(mse(g,xt,yt))}
  let d=1;
  const sl=slider(st,'Flexibility (degree)',1,DMAX,1,d,v=>v,v=>{d=v;draw()});
  legend(st,[['#fff','true '+K('\\Ff'),'','height:2px'],[C.yellow,'model '+K('\\Fh')],[C.lg,'Training MSE'],[C.red,'Test MSE']]);
  const duo=H('div',{class:'duo'},st);
  const p=Plot(duo,{W:420,H:346,m:[34,10,10,42],xr:[0,1],yr:[-1.9,2.6],label:'Training data, true function and fitted model'});
  p.axes([0,0.5,1],[-1,0,1,2],'x','y');
  S('path',{d:p.curve(f,0,1),fill:'none',stroke:'#fff','stroke-width':1.5,'stroke-dasharray':'5 4'},p.g);
  const fitp=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.5},p.g);
  xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(ys[i]),r:3.6,fill:'#fff'},p.g));
  const q=Plot(duo,{W:420,H:346,m:[40,10,12,42],xr:[0.5,DMAX+0.5],yr:[0,0.8],label:'Training and test MSE as flexibility varies'});
  q.axes([1,4,7,10,13],[0,0.2,0.4,0.6,0.8],'flexibility','MSE');
  S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(sd*sd),y2:q.sy(sd*sd),stroke:C.purple,'stroke-dasharray':'5 4'},q.g);
  S('path',{d:q.poly(tr.map((v,i)=>[i+1,v])),fill:'none',stroke:C.lg,'stroke-width':2},q.g);
  S('path',{d:q.poly(te.map((v,i)=>[i+1,v])),fill:'none',stroke:C.red,'stroke-width':2},q.g);
  const m1=S('circle',{r:5,fill:C.lg},q.g),m2=S('circle',{r:5,fill:C.red},q.g);
  const res=out(st);let best=0;te.forEach((v,i)=>{if(v<te[best])best=i});
  function draw(){fitp.setAttribute('d',p.curve(fits[d-1],0,1));
    m1.setAttribute('cx',q.sx(d));m1.setAttribute('cy',q.sy(tr[d-1]));m2.setAttribute('cx',q.sx(d));m2.setAttribute('cy',q.sy(Math.min(te[d-1],5)));
    const v=d<best+1?'The model is too rigid: it gets even the training data wrong.':d===best+1?'<span class="ok">Here the test error is at its minimum.</span>':'Training keeps improving, test gets worse: the model is chasing the noise.';
    res.innerHTML=`Training MSE ${nf(tr[d-1],3)} · test MSE <span style="color:${C.red}">${nf(te[d-1],3)}</span> · ${K('\\mathrm{Var}(\\Eps)='+kn(sd*sd,3))}<br>${v}`}
  draw();
};
})();
(function(){
'use strict';
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,out,legend}=window.__ML;

/* ---- esempio delle slide: y = 1,2,3,4 (+20) ---- */
FIG.cost=function(st,o){
  let five=!!o.five,w=4;
  const tb=btn(st,'',()=>{five=!five;setup()});
  const p=Plot(st,{W:600,H:150,m:[16,8,16,28],xr:[0,8],yr:[0,6],label:'Observations on the number line and the model value w'});
  const q=Plot(st,{W:600,H:210,m:[16,10,16,10],xr:[0,8],yr:[0,1],label:'Cost as w varies'});
  if(o.mae)legend(st,[[C.pink,'sum of squares (MSE)'],[C.teal,'sum of absolute values (MAE)']]);
  const tw=H('div',{class:'tw'},st),res=out(st);
  let Y,gd=S('g',null,p.g),gq=S('g',null,q.g),hw;
  const sse=v=>Y.reduce((s,y)=>s+(y-v)*(y-v),0),sae=v=>Y.reduce((s,y)=>s+Math.abs(y-v),0);
  function setup(){
    Y=five?[1,2,3,4,20]:[1,2,3,4];const hi=five?21:8;p.xr=[0,hi];q.xr=[0,hi];
    tb.innerHTML=five?'Remove '+K('\\Yy_5=20'):'Add '+K('\\Yy_5=20');tb.setAttribute('aria-pressed',five?'true':'false');
    p.axes(five?[0,5,10,15,20]:[0,1,2,3,4,5,6,7,8],null);q.axg.textContent='';
    S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.ay+q.ah,y2:q.ay+q.ah,stroke:'#555'},q.axg);
    w=clamp(w,0,hi);draw()}
  function draw(){
    gd.textContent='';p.top.textContent='';
    Y.forEach((y,i)=>{const yy=p.sy(1+i);S('line',{x1:p.sx(w),x2:p.sx(y),y1:yy,y2:yy,stroke:C.pink,'stroke-width':3},gd);
      S('circle',{cx:p.sx(y),cy:yy,r:5.5,fill:C.green},gd)});
    S('line',{x1:p.sx(w),x2:p.sx(w),y1:p.ay,y2:p.ay+p.ah,stroke:C.yellow,'stroke-width':2},gd);
    S('circle',{cx:p.sx(w),cy:p.ay+p.ah,r:9,fill:C.yellow,stroke:'#000','stroke-width':2,class:'hd'},p.top);
    gq.textContent='';
    const hi=p.xr[1],mx1=Math.max(sse(0),sse(hi)),mx2=Math.max(sae(0),sae(hi));
    S('path',{d:q.curve(v=>0.04+0.92*sse(v)/mx1,0,hi),fill:'none',stroke:C.pink,'stroke-width':2.5},gq);
    const mean=Y.reduce((a,b)=>a+b,0)/Y.length;
    S('circle',{cx:q.sx(mean),cy:q.sy(0.04+0.92*sse(mean)/mx1),r:4.5,fill:'none',stroke:C.pink,'stroke-width':2},gq);
    S('circle',{cx:q.sx(w),cy:q.sy(0.04+0.92*sse(w)/mx1),r:5.5,fill:C.pink},gq);
    if(o.mae){S('path',{d:q.curve(v=>0.04+0.92*sae(v)/mx2,0,hi,480),fill:'none',stroke:C.teal,'stroke-width':2.5},gq);
      const med=five?3:2.5;S('circle',{cx:q.sx(med),cy:q.sy(0.04+0.92*sae(med)/mx2),r:4.5,fill:'none',stroke:C.teal,'stroke-width':2},gq);
      S('circle',{cx:q.sx(w),cy:q.sy(0.04+0.92*sae(w)/mx2),r:5.5,fill:C.teal},gq)}
    S('line',{x1:q.sx(w),x2:q.sx(w),y1:q.ay,y2:q.ay+q.ah,stroke:C.yellow,'stroke-width':1,'stroke-dasharray':'3 4'},gq);
    let h='<table><thead><tr><th>'+K('\\Ws')+'</th>'+[1,2,3,4,5,6,7].map(v=>`<th>${v}</th>`).join('')+'</tr></thead><tbody>';
    h+='<tr><td>'+K('\\textstyle\\sum_i(\\Yy_i-\\Ws)^2')+'</td>'+[1,2,3,4,5,6,7].map(v=>`<td>${sse(v)}</td>`).join('')+'</tr>';
    if(o.mae)h+='<tr><td>'+K('\\textstyle\\sum_i|\\Yy_i-\\Ws|')+'</td>'+[1,2,3,4,5,6,7].map(v=>`<td>${sae(v)}</td>`).join('')+'</tr>';
    tw.innerHTML=h+'</tbody></table>';
    let s=`${K('\\Ws='+kn(w,1))}: sum of squares <span style="color:${C.pink}">${nf(sse(w),2)}</span>`;
    if(o.mae)s+=`, sum of absolute values <span style="color:${C.teal}">${nf(sae(w),1)}</span>`;
    s+=`.<br>Minimum of the squares at ${K('\\Ws='+kn(mean,1))}, the mean of the data`;
    if(o.mae)s+=five?`; minimum of the absolute values at ${K('\\Ws=3')}, the median.`:`; minimum of the absolute values anywhere between 2 and 3.`;else s+='.';
    res.innerHTML=s;
  }
  drag(p,p.svg,x=>{w=Math.round(clamp(x,0,p.xr[1])*10)/10;draw()});
  drag(q,q.svg,x=>{w=Math.round(clamp(x,0,q.xr[1])*10)/10;draw()});
  setup();
};

/* ---- corda: convessa / non convessa ---- */
FIG.chord=function(st){
  const F=[x=>0.45*x*x-0.6,x=>0.32*x*x+1.5*Math.sin(2.6*x)+0.9];
  let k=1,a=-0.6,b=1.75;
  buttons(st,['Convex','Non-convex'],1,i=>{k=i;draw()});
  const p=Plot(st,{W:600,H:340,m:[12,10,12,12],xr:[-3.2,3.2],yr:[-1.6,4.6],label:'Graph of a function with a chord between two points'});
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);
  const cur=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.5},p.g),gm=S('g',null,p.g),ch=S('line',{'stroke-width':3},p.g);
  const ha=S('circle',{r:8,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},p.top),hb=S('circle',{r:8,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},p.top);
  const res=out(st);
  function draw(){const f=F[k];cur.setAttribute('d',p.curve(f,-3.2,3.2,400));
    gm.textContent='';
    const mins=[];for(let i=1;i<640;i++){const x=-3.2+i*0.01;if(f(x)<f(x-0.01)&&f(x)<=f(x+0.01))mins.push(x)}
    let g=mins[0];mins.forEach(x=>{if(f(x)<f(g))g=x});
    mins.forEach(x=>{S('circle',{cx:p.sx(x),cy:p.sy(f(x)),r:3.5,fill:C.pink},gm);const t=S('text',{x:p.sx(x),y:p.sy(f(x))+20,'text-anchor':'middle'},gm);t.textContent=x===g?'global min':'local min'});
    let below=0;for(let i=1;i<200;i++){const t=i/200,x=a+(b-a)*t,c=f(a)+(f(b)-f(a))*t;below=Math.max(below,f(x)-c)}
    const ok=below<=1e-9;
    ch.setAttribute('x1',p.sx(a));ch.setAttribute('y1',p.sy(f(a)));ch.setAttribute('x2',p.sx(b));ch.setAttribute('y2',p.sy(f(b)));ch.setAttribute('stroke',ok?C.green:C.red);
    ha.setAttribute('cx',p.sx(a));ha.setAttribute('cy',p.sy(f(a)));hb.setAttribute('cx',p.sx(b));hb.setAttribute('cy',p.sy(f(b)));
    res.innerHTML=ok?(k===0?'<span class="ok">The chord lies above the graph.</span> For this function it happens with any pair of points: it is convex, and has a single minimum.'
        :'<span class="ok">For this pair the chord lies above the graph</span>, but that is not enough: the definition asks for it to hold for every pair. Try stepping over a hump.')
      :'<span class="ko">The chord passes below the graph</span>: the function is not convex. Indeed it has local minima that are not global.';
  }
  drag(p,p.svg,(x,y,tok)=>{x=Math.round(clamp(x,-3.1,3.1)*20)/20;if(tok==='a')a=x;else b=x;draw()},x=>Math.abs(x-a)<Math.abs(x-b)?'a':'b');
  draw();
};

/* ---- grid search ---- */
FIG.grid=function(st){
  let d=3;
  slider(st,'Number of parameters '+K('d'),1,12,1,d,v=>v,v=>{d=v;draw()});
  const svg=S('svg',{viewBox:'0 0 600 70',class:'plot',role:'img','aria-label':'Bar on a logarithmic scale of the number of evaluations'},st);svg.style.maxWidth='600px';
  S('rect',{x:10,y:20,width:580,height:18,fill:'#1c1c1c'},svg);const bar=S('rect',{x:10,y:20,height:18,fill:C.pink},svg);
  [0,3,6,9,12].forEach(e=>{const x=10+580*e/12;S('line',{x1:x,x2:x,y1:38,y2:44,stroke:'#555'},svg);const t=S('text',{x,y:60,'text-anchor':e===0?'start':e===12?'end':'middle'},svg);t.textContent=e===0?'1':'10'+['','³','⁶','⁹','¹²'][e/3]});
  const res=out(st);
  function tm(n){const s=n/1e6;if(s<1)return 'less than a second';if(s<120)return Math.round(s)+' seconds';if(s<7200)return Math.round(s/60)+' minutes';if(s<172800)return Math.round(s/3600)+' hours';if(s<63072000)return Math.round(s/86400)+' days';return big(s/31536000)+' years'}
  function draw(){const n=Math.pow(10,d);bar.setAttribute('width',580*d/12);
    res.innerHTML=`${K('10^{'+d+'}')} = <span style="color:${C.pink}">${big(n)}</span> evaluations of ${K('\\cL')}.<br>At a million evaluations per second: ${tm(n)}.`}
  draw();
};

/* ---- GD in una dimensione (Example 4.1) ---- */
FIG.gd1=function(st){
  const Y=[1,2,3,4],mu=2.5,L=w=>0.5*Y.reduce((s,y)=>s+(y-w)*(y-w),0)/Y.length;
  let eta=0.3;const T=10;
  slider(st,'Step size '+K('\\Et'),0.05,2.3,0.05,eta,v=>nf(v,2),v=>{eta=v;draw()});
  const p=Plot(st,{W:600,H:352,m:[40,10,12,44],xr:[-4,9],yr:[0,22],label:'Cost parabola with the gradient descent steps'});
  p.axes([-4,-2,0,2,4,6,8],[0,5,10,15,20],'w','cost');
  S('path',{d:p.curve(L,-4,9),fill:'none',stroke:C.pink,'stroke-width':2.5},p.g);
  S('line',{x1:p.sx(mu),x2:p.sx(mu),y1:p.ay,y2:p.ay+p.ah,stroke:'#555','stroke-dasharray':'4 4'},p.g);
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const ws=[0];for(let t=0;t<T;t++)ws.push(ws[t]-eta*(ws[t]-mu));
    S('path',{d:p.poly(ws.map(w=>[w,L(w)])),fill:'none',stroke:'#fff','stroke-width':1.2,opacity:.8},g);
    ws.forEach((w,t)=>S('circle',{cx:p.sx(w),cy:clamp(p.sy(L(w)),-50,900),r:t===0?6:4.5,fill:C.yellow,opacity:t===0?1:Math.max(.35,1-t*0.06)},g));
    const fac=1-eta,e=Math.round(eta*100)/100;
    const v=e<1?'<span class="ok">It converges</span>, always approaching from the same side.':e===1?'<span class="ok">It reaches the mean in a single step.</span>':e<2?'<span class="ok">It converges</span>, but jumping over the minimum at every step.':e===2?'<span class="ko">It bounces forever</span> between the same two points.':'<span class="ko">It diverges</span>: every step ends up farther away than the previous one.';
    res.innerHTML=`At each step the distance from the mean is multiplied by ${K('1-\\Et='+kn(fac,2))}. After ${T} steps: ${K('\\Ws='+kn(ws[T],2))}.<br>${v}`}
  draw();
};

/* ---- GD in due dimensioni (slide) ---- */
FIG.gd2=function(st,o){
  const PRE=[[2,0.105],[10,0.105],[10,0.055]];
  let pi=o.preset!=null?o.preset:0,a=PRE[pi][0],eps=PRE[pi][1],beta=0,w0=[2.6,4.4];const T=20;
  let pb=null;
  if(!o.mom)pb=buttons(st,[K('2\\Ws_1^2+\\Ws_2^2')+', step 0.105',K('10\\Ws_1^2+\\Ws_2^2')+', step 0.105',K('10\\Ws_1^2+\\Ws_2^2')+', step 0.055'],pi,i=>{a=PRE[i][0];eps=PRE[i][1];se.set(eps);draw()});
  const se=slider(st,'Step size',0.005,0.2,0.005,eps,v=>nf(v,3),v=>{eps=v;if(pb)pb.set(PRE.findIndex(q=>q[0]===a&&Math.abs(q[1]-eps)<1e-9));draw()});
  if(o.mom)slider(st,'Momentum '+K('\\beta'),0,0.9,0.05,beta,v=>nf(v,2),v=>{beta=v;draw()});
  const p=Plot(st,{W:600,H:470,m:[10,10,10,10],xr:[-4.35,4.35],yr:[-1.75,5],label:'Contour lines and gradient descent path'});
  const gc=S('g',null,p.g),gp=S('g',null,p.g),h0=S('circle',{r:8,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},p.top);
  S('rect',{x:p.ax+.5,y:p.ay+.5,width:p.aw-1,height:p.ah-1,fill:'none',stroke:'#333'},p.top);
  const res=out(st),u=p.aw/(p.xr[1]-p.xr[0]);
  function draw(){gc.textContent='';gp.textContent='';
    for(let i=1;i<=14;i++){const c=0.35*i*i;S('ellipse',{cx:p.sx(0),cy:p.sy(0),rx:Math.sqrt(c/a)*u,ry:Math.sqrt(c)*u,fill:'none',stroke:C.blue,'stroke-width':1,opacity:.45},gc)}
    S('circle',{cx:p.sx(0),cy:p.sy(0),r:3,fill:C.pink},gc);
    const f=w=>a*w[0]*w[0]+w[1]*w[1];let w=w0.slice(),v=w0.slice();const path=[w.slice()];
    for(let t=0;t<T;t++){const nv=[w[0]-eps*2*a*w[0],w[1]-eps*2*w[1]];w=[nv[0]+beta*(nv[0]-v[0]),nv[1]+beta*(nv[1]-v[1])];v=nv;path.push(w.slice())}
    const cl=q=>[clamp(q[0],-60,60),clamp(q[1],-60,60)];
    S('path',{d:p.poly(path.map(cl)),fill:'none',stroke:'#fff','stroke-width':1.5},gp);
    path.forEach((q,t)=>{if(t)S('circle',{cx:p.sx(cl(q)[0]),cy:p.sy(cl(q)[1]),r:3.5,fill:C.yellow},gp)});
    h0.setAttribute('cx',p.sx(w0[0]));h0.setAttribute('cy',p.sy(w0[1]));
    const f1=1-2*a*eps,f2=1-2*eps,fin=f(path[T]),div=Math.abs(f1)>1+1e-9||Math.abs(f2)>1+1e-9;
    let s=o.mom?`Condition number ${K('\\kappa='+a)}. `:'';
    if(!o.mom||beta===0)s+=`At each step ${K('\\Ws_1')} is multiplied by ${K(kn(f1,2))} and ${K('\\Ws_2')} by ${K(kn(f2,2))}.<br>`;else s+='<br>';
    s+=(!o.mom||beta===0)&&div?`<span class="ko">The step exceeds the threshold ${K('1/'+a+'='+kn(1/a,2))}: the path diverges.</span>`
      :`After ${T} steps ${K('f(\\Wv)='+(fin<1e-4?fin.toExponential(1).replace('.',window.__ML.DECT).replace('e','\\cdot10^{')+'}':kn(fin,3)))}`+(fin>1e3?' <span class="ko">(diverges)</span>.':'.');
    res.innerHTML=s}
  drag(p,p.svg,(x,y)=>{w0=[Math.round(clamp(x,-4,4)*10)/10,Math.round(clamp(y,-1.4,4.7)*10)/10];draw()});
  draw();
};

/* ---- GD, mini-batch, SGD ---- */
FIG.sgd=function(st){
  const r0=rng(21),N=64,X=[],Y=[];for(let i=0;i<N;i++){const x=r0.n();X.push(x);Y.push(1+2*x+0.9*r0.n())}
  let sx=0,sy=0,sxx=0,sxy=0,syy=0;for(let i=0;i<N;i++){sx+=X[i];sy+=Y[i];sxx+=X[i]*X[i];sxy+=X[i]*Y[i];syy+=Y[i]*Y[i]}
  const L=(b,m)=>(syy-2*b*sy-2*m*sxy+N*b*b+2*b*m*sx+m*m*sxx)/N;
  const mS=(N*sxy-sx*sy)/(N*sxx-sx*sx),bS=(sy-mS*sx)/N,Lmin=L(bS,mS);
  const BS=[1,8,64];let bi=0,seed=3;const T=60,eta=0.08;
  buttons(st,['Batch 1 (SGD)','Batch 8','Batch 64 (full gradient)'],0,i=>{bi=i;draw()});
  btn(st,'Run again',()=>{seed++;draw()});
  const p=Plot(st,{W:600,H:434,m:[44,10,12,44],xr:[-2.6,4.2],yr:[-0.6,4.6],label:'Path in parameter space'});
  p.axes([-2,-1,0,1,2,3,4],[0,1,2,3,4],'intercept','slope');
  const cv=document.createElement('canvas');cv.width=200;cv.height=140;const c=cv.getContext('2d'),im=c.createImageData(200,140);
  for(let j=0;j<140;j++)for(let i=0;i<200;i++){const v=L(p.xr[0]+(i+.5)/200*(p.xr[1]-p.xr[0]),p.yr[1]-(j+.5)/140*(p.yr[1]-p.yr[0]));
    let t=Math.sqrt(Math.min(1,(v-Lmin)/22));t=Math.floor(t*12)/12;const k=4*(j*200+i);im.data[k]=8+50*t;im.data[k+1]=18+120*t;im.data[k+2]=30+150*t;im.data[k+3]=255}
  c.putImageData(im,0,0);p.image(cv);
  S('path',{d:`M${p.sx(bS)-6} ${p.sy(mS)}h12M${p.sx(bS)} ${p.sy(mS)-6}v12`,stroke:'#fff','stroke-width':2},p.g);
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const B=BS[bi],r=rng(100+seed*7+bi);let w=[-2,4.1];const path=[w.slice()];
    let idx=[],ptr=N;
    for(let t=0;t<T;t++){let gb=0,gm=0;for(let j=0;j<B;j++){if(ptr>=N){idx=X.map((_,i)=>i);for(let i=N-1;i>0;i--){const k=Math.floor(r()*(i+1));[idx[i],idx[k]]=[idx[k],idx[i]]}ptr=0}
        const i=idx[ptr++],e=w[0]+w[1]*X[i]-Y[i];gb+=2*e;gm+=2*e*X[i]}
      w=[w[0]-eta*gb/B,w[1]-eta*gm/B];path.push(w.slice())}
    S('path',{d:p.poly(path),fill:'none',stroke:C.yellow,'stroke-width':1.6},g);
    S('circle',{cx:p.sx(path[0][0]),cy:p.sy(path[0][1]),r:5,fill:'#fff'},g);S('circle',{cx:p.sx(w[0]),cy:p.sy(w[1]),r:5,fill:C.yellow},g);
    res.innerHTML=`${T} steps with batches of ${B}: <b>${big(T*B)}</b> gradients computed in all.<br>Final cost ${nf(L(w[0],w[1]),3)}; the lowest possible is ${nf(Lmin,3)}.`}
  draw();
};

/* ---- subgradiente di |w| ---- */
FIG.subg=function(st){
  let w=0,g=0.4;
  slider(st,'Slope '+K('g'),-2,2,0.1,g,v=>nf(v,1),v=>{g=v;draw()});
  const p=Plot(st,{W:600,H:320,m:[12,10,12,26],xr:[-3,3],yr:[-1.1,2.9],label:'Graph of the absolute value with a line of slope g'});
  p.axes([-3,-2,-1,0,1,2,3],null);
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#333'},p.bg);
  S('path',{d:p.poly([[-3,3],[0,0],[3,3]]),fill:'none',stroke:C.pink,'stroke-width':2.5},p.g);
  const ln=S('line',{'stroke-width':2.5},p.g),hd=S('circle',{r:8,fill:C.yellow,stroke:'#000','stroke-width':2,class:'hd'},p.top),res=out(st);
  function draw(){const y=Math.abs(w),gg=Math.round(g*10)/10;const ok=w<0?gg===-1:w>0?gg===1:Math.abs(gg)<=1;
    ln.setAttribute('x1',p.sx(-3));ln.setAttribute('y1',p.sy(y+gg*(-3-w)));ln.setAttribute('x2',p.sx(3));ln.setAttribute('y2',p.sy(y+gg*(3-w)));ln.setAttribute('stroke',ok?C.green:C.red);
    hd.setAttribute('cx',p.sx(w));hd.setAttribute('cy',p.sy(y));
    const set=w<0?'\\{-1\\}':w>0?'\\{1\\}':'[-1,1]';
    res.innerHTML=`At ${K('\\Ws='+kn(w,1))} the subdifferential is ${K(set)}.<br>`+(ok?`<span class="ok">${K('g='+kn(gg,1))} is a subgradient</span>: the line stays below the graph.`:`<span class="ko">${K('g='+kn(gg,1))} is not a subgradient</span>: the line cuts the graph.`)}
  drag(p,p.svg,x=>{x=Math.round(clamp(x,-2.8,2.8)*10)/10;if(Math.abs(x)<0.15)x=0;w=x;draw()});
  draw();
};

/* ---- proiezione su un insieme convesso ---- */
FIG.proj=function(st){
  const SETS=[{n:'Ball '+K('\\lVert\\Wv\\rVert_2\\le R'),pr:w=>{const n=Math.hypot(w[0],w[1]);return n<=1.5?w:[w[0]*1.5/n,w[1]*1.5/n]}},
    {n:'Box '+K('a_i\\le\\Ws_i\\le b_i'),pr:w=>[clamp(w[0],-1.6,1.2),clamp(w[1],-1,1.3)]},
    {n:'Non-negativity '+K('\\Ws_i\\ge0'),pr:w=>[Math.max(0,w[0]),Math.max(0,w[1])]}];
  let k=0,w=[2.3,1.6];
  buttons(st,SETS.map(s=>s.n),0,i=>{k=i;draw()});
  const p=Plot(st,{W:600,H:440,m:[10,10,10,10],xr:[-3.1,3.1],yr:[-2.24,2.24],label:'Feasible set, a point and its projection'});
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},p.bg);
  const gs=S('g',null,p.g),gl=S('g',null,p.g),res=out(st),u=p.aw/6.2;
  const hw=S('circle',{r:8,fill:'#000',stroke:C.yellow,'stroke-width':3,class:'hd'},p.top);
  function draw(){gs.textContent='';gl.textContent='';const at={fill:'rgba(109,185,244,.22)',stroke:C.blue,'stroke-width':1.5};
    if(k===0)S('circle',Object.assign({cx:p.sx(0),cy:p.sy(0),r:1.5*u},at),gs);
    if(k===1)S('rect',Object.assign({x:p.sx(-1.6),y:p.sy(1.3),width:2.8*u,height:2.3*u},at),gs);
    if(k===2)S('rect',Object.assign({x:p.sx(0),y:p.sy(4),width:5*u,height:4*u},at),gs);
    const q=SETS[k].pr(w),d2=(w[0]-q[0])**2+(w[1]-q[1])**2;
    S('line',{x1:p.sx(w[0]),y1:p.sy(w[1]),x2:p.sx(q[0]),y2:p.sy(q[1]),stroke:'#fff','stroke-dasharray':'5 4'},gl);
    S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:6,fill:C.yellow},gl);
    hw.setAttribute('cx',p.sx(w[0]));hw.setAttribute('cy',p.sy(w[1]));
    res.innerHTML=`${K('\\Wv=('+kn(w[0],1)+';\\,'+kn(w[1],1)+')')} &nbsp; ${K('\\Pi_C(\\Wv)=('+kn(q[0],2)+';\\,'+kn(q[1],2)+')')}<br>`+
      (d2<1e-12?'<span class="ok">The point is feasible</span>: the projection does not move it and the penalty is zero.':`The point is outside ${K('C')}. Penalty ${K('\\lVert\\Wv-\\Pi_C(\\Wv)\\rVert^2='+kn(d2,2))}.`)}
  drag(p,p.svg,(x,y)=>{w=[Math.round(clamp(x,-2.9,2.9)*10)/10,Math.round(clamp(y,-2.1,2.1)*10)/10];draw()});
  draw();
};
})();
(function(){
'use strict';
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,out,legend,lstsq,polyFit,mse}=window.__ML;

/* ===== Lezione 3 ===== */
const BASE=(function(){const r=rng(8),P=[];[8,9,10,11,12,13,13,14,15,16,16,17,18,20].forEach(x=>P.push([x,Math.round(clamp(-9+3.3*x+7.5*r.n(),4,76))]));return P})();
function ols(P){const n=P.length;let sx=0,sy=0;P.forEach(q=>{sx+=q[0];sy+=q[1]});const mx=sx/n,my=sy/n;let c=0,v=0;P.forEach(q=>{c+=(q[0]-mx)*(q[1]-my);v+=(q[0]-mx)**2});
  const m=v>1e-12?c/v:0;return {m,b:my-m*mx,mx,my,cov:c/n,vr:v/n}}
const mseL=(P,m,b)=>P.reduce((s,q)=>s+(q[1]-m*q[0]-b)**2,0)/P.length;

FIG.line=function(st,o){
  const P=BASE.map(q=>q.slice()),XA=7,XB=21;let ya=46,yb=41,shown=false,sig=8;
  const best0=ols(P);if(o.lik){ya=22;yb=58}
  let bb=null;
  if(!o.ols)bb=btn(st,o.lik?'Go to the least squares line':'Show the least squares line',()=>{if(o.lik){ya=best0.m*XA+best0.b;yb=best0.m*XB+best0.b}else{shown=!shown;bb.setAttribute('aria-pressed',shown?'true':'false')}draw()});
  if(o.lik)slider(st,'Noise '+K('\\Sg'),3,16,1,sig,v=>v,v=>{sig=v;draw()});
  const p=Plot(st,{W:600,H:400,m:[46,10,12,44],xr:[6,22],yr:[0,80],label:'Years of education and income with a line'});
  p.axes([6,10,14,18,22],[0,20,40,60,80]);
  S('text',{x:p.ax+p.aw/2,y:p.H-6,'text-anchor':'middle',class:'tag'},p.axg).textContent='years of education';
  S('text',{x:p.ax+6,y:p.ay+12,class:'tag'},p.axg).textContent='income (thousands)';
  const gb=S('g',null,p.g),gl=S('g',null,p.g),gp=S('g',null,p.g),res=out(st);
  const ha=S('circle',{r:8,fill:C.yellow,stroke:'#000','stroke-width':2,class:'hd'},p.top),hb=S('circle',{r:8,fill:C.yellow,stroke:'#000','stroke-width':2,class:'hd'},p.top);
  if(o.ols){ha.setAttribute('display','none');hb.setAttribute('display','none')}
  function draw(){
    const B=ols(P);let m,b;if(o.ols){m=B.m;b=B.b}else{m=(yb-ya)/(XB-XA);b=ya-m*XA}
    gb.textContent='';gl.textContent='';gp.textContent='';
    const uy=p.ah/80;
    P.forEach(q=>{const yh=m*q[0]+b,X=p.sx(q[0]);
      if(o.squares){const side=Math.abs(q[1]-yh)*uy,top=Math.min(p.sy(q[1]),p.sy(yh));S('rect',{x:X+side>p.ax+p.aw?X-side:X,y:top,width:side,height:side,fill:'rgba(220,117,205,.22)',stroke:C.pink,'stroke-width':1},gb)}
      if(o.lik){let d='';for(let i=0;i<=40;i++){const t=-3*sig+6*sig*i/40,dx=30*Math.exp(-t*t/(2*sig*sig));d+=(i?'L':'M')+(X+dx).toFixed(1)+' '+p.sy(yh+t).toFixed(1)}
        S('path',{d,fill:'none',stroke:C.purple,'stroke-width':1.2,opacity:.8},gb);S('line',{x1:X,x2:X,y1:p.sy(yh-3*sig),y2:p.sy(yh+3*sig),stroke:C.purple,opacity:.35},gb);
        const e=q[1]-yh;S('line',{x1:X,x2:X+30*Math.exp(-e*e/(2*sig*sig)),y1:p.sy(q[1]),y2:p.sy(q[1]),stroke:C.purple,'stroke-width':3},gb)}
      else S('line',{x1:X,x2:X,y1:p.sy(q[1]),y2:p.sy(yh),stroke:C.pink,'stroke-width':1.5},gb)});
    if(shown)S('line',{x1:p.sx(XA),y1:p.sy(B.m*XA+B.b),x2:p.sx(XB),y2:p.sy(B.m*XB+B.b),stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 5'},gl);
    S('line',{x1:p.sx(6),y1:p.sy(m*6+b),x2:p.sx(22),y2:p.sy(m*22+b),stroke:C.yellow,'stroke-width':2.5},gl);
    if(o.ols)S('path',{d:`M${p.sx(B.mx)-9} ${p.sy(B.my)}h18M${p.sx(B.mx)} ${p.sy(B.my)-9}v18`,stroke:'#fff','stroke-width':2.5},gl);
    P.forEach(q=>S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:o.dragPts?6:5,fill:C.green,stroke:'#000','stroke-width':1},gp));
    ha.setAttribute('cx',p.sx(XA));ha.setAttribute('cy',p.sy(ya));hb.setAttribute('cx',p.sx(XB));hb.setAttribute('cy',p.sy(yb));
    const L=mseL(P,m,b),Lb=mseL(P,B.m,B.b);
    let s;
    if(o.ols)s=`${K('\\mathrm{Cov}(\\Xs,\\Yy)='+kn(B.cov,1))}, ${K('\\mathrm{Var}(\\Xs)='+kn(B.vr,1))}, so ${K('\\Mm^*='+kn(B.m,2))} and ${K('\\Bi^*='+kn(B.b,1))}.<br>Point of the means: ${K('(\\bar{\\Xs},\\bar{\\Yy})=('+kn(B.mx,1)+',\\,'+kn(B.my,1)+')')}.`;
    else if(o.lik){const n=P.length,ll=-n/2*Math.log(2*Math.PI*sig*sig)-L*n/(2*sig*sig),lm=-n/2*Math.log(2*Math.PI*sig*sig)-Lb*n/(2*sig*sig);
      s=`Sum of squares ${nf(L*n,0)} (lowest possible ${nf(Lb*n,0)}).<br>Log-likelihood ${nf(ll,2)} (highest possible with this ${K('\\Sg')}: ${nf(lm,2)}).`+(L-Lb<0.05?' <span class="ok">They coincide.</span>':'')}
    else{s=`${K('\\Mm='+kn(m,2))}, ${K('\\Bi='+kn(b,1))}, ${K('\\cL='+kn(L,1))}`;
      s+=shown?`<br>The least squares line (dashed) has ${K('\\cL='+kn(Lb,1))}`+(L-Lb<0.6?': <span class="ok">you are practically on top of it.</span>':`: yours costs ${nf(L/Lb,2)} times as much.`):'<br><span class="dim">Drag the two yellow ends.</span>'}
    res.innerHTML=s;
  }
  if(o.dragPts)drag(p,p.svg,(x,y,i)=>{P[i][1]=Math.round(clamp(y,1,79));P[i][0]=Math.round(clamp(x,6.5,21.5)*2)/2;draw()},(x,y)=>{let bi=0,bd=1e9;P.forEach((q,i)=>{const d=((q[0]-x)*p.aw/16)**2+((q[1]-y)*p.ah/80)**2;if(d<bd){bd=d;bi=i}});return bi});
  else if(!o.ols)drag(p,p.svg,(x,y,t)=>{y=Math.round(clamp(y,-10,90)*2)/2;if(t==='a')ya=y;else yb=y;draw()},x=>x<14?'a':'b');
  draw();
};

FIG.surface=function(st){
  const P=BASE,B=ols(P);let m=1.2,b=30;
  const duo=H('div',{class:'duo'},st);
  const p=Plot(duo,{W:420,H:356,m:[38,10,10,42],xr:[6,22],yr:[0,80],label:'Data and the line for the chosen parameters'});
  p.axes([6,14,22],[0,40,80],'x','y');
  P.forEach(q=>S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:4.5,fill:C.green},p.g));
  const ln=S('line',{stroke:C.yellow,'stroke-width':2.5},p.g);
  const q=Plot(duo,{W:420,H:356,m:[42,10,10,42],xr:[-3,9],yr:[-70,70],label:'Cost as a function of slope and intercept'});
  q.axes([-2,0,2,4,6,8],[-60,-30,0,30,60],'m','b');
  const nx=210,ny=150,cv=document.createElement('canvas');cv.width=nx;cv.height=ny;const c=cv.getContext('2d'),im=c.createImageData(nx,ny);
  const Lm=mseL(P,B.m,B.b),lmax=Math.log(1+mseL(P,9,70)/Lm);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const v=mseL(P,q.xr[0]+(i+.5)/nx*12,q.yr[1]-(j+.5)/ny*140);let t=Math.min(1,Math.log(v/Lm)/lmax);t=Math.floor(t*14)/14;const k=4*(j*nx+i);im.data[k]=6+60*t;im.data[k+1]=14+140*t;im.data[k+2]=26+170*t;im.data[k+3]=255}
  c.putImageData(im,0,0);q.image(cv);
  S('path',{d:`M${q.sx(B.m)-6} ${q.sy(B.b)}h12M${q.sx(B.m)} ${q.sy(B.b)-6}v12`,stroke:'#fff','stroke-width':2},q.g);
  const hd=S('circle',{r:8,fill:C.yellow,stroke:'#000','stroke-width':2,class:'hd'},q.top),res=out(st);
  function draw(){ln.setAttribute('x1',p.sx(6));ln.setAttribute('y1',p.sy(m*6+b));ln.setAttribute('x2',p.sx(22));ln.setAttribute('y2',p.sy(m*22+b));
    hd.setAttribute('cx',q.sx(m));hd.setAttribute('cy',q.sy(b));const L=mseL(P,m,b);
    res.innerHTML=`${K('\\Mm='+kn(m,2))}, ${K('\\Bi='+kn(b,1))}, ${K('\\cL='+kn(L,1))}. The bottom (white cross) is at ${K('\\Mm^*='+kn(B.m,2))}, ${K('\\Bi^*='+kn(B.b,1))}, where ${K('\\cL='+kn(Lm,1))}.<br>`+
      (L<Lm*1.05?'<span class="ok">You are at the bottom.</span>':'The bowl is a narrow, slanted valley: slope and intercept compensate for each other.')}
  drag(q,q.svg,(x,y)=>{m=Math.round(clamp(x,-2.8,8.8)*20)/20;b=Math.round(clamp(y,-68,68));draw()});
  draw();
};

FIG.projy=function(st){
  const X=[2,1];let y=[1.2,2.4],w=0.3;
  const sl=slider(st,'Weight '+K('\\Ws'),-0.3,1.8,0.01,w,v=>nf(v,2),v=>{w=v;draw()});
  btn(st,'Go to '+K('\\Ws^*'),()=>{w=ws();sl.set(w);draw()});
  const p=Plot(st,{W:600,H:420,m:[10,10,10,10],xr:[-1.2,4.6],yr:[-0.9,3.16],label:'Vector y, the line spanned by the column of X and the projection'});
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},p.bg);
  S('text',{x:p.ax+p.aw-6,y:p.sy(0)-8,'text-anchor':'end'},p.bg).textContent='data point 1';S('text',{x:p.sx(0)+8,y:p.ay+16},p.bg).textContent='data point 2';
  S('line',{x1:p.sx(-2*2),y1:p.sy(-2),x2:p.sx(6),y2:p.sy(3),stroke:C.blue,'stroke-width':2},p.g);
  const g=S('g',null,p.g),hy=S('circle',{r:8,fill:C.green,stroke:'#000','stroke-width':2,class:'hd'},p.top),res=out(st);
  const ws=()=>(X[0]*y[0]+X[1]*y[1])/5;
  function arrow(a,b2,c,wd){const A=[p.sx(a[0]),p.sy(a[1])],Bq=[p.sx(b2[0]),p.sy(b2[1])];S('line',{x1:A[0],y1:A[1],x2:Bq[0],y2:Bq[1],stroke:c,'stroke-width':wd||2.5},g);
    const an=Math.atan2(Bq[1]-A[1],Bq[0]-A[0]);if(Math.hypot(Bq[0]-A[0],Bq[1]-A[1])>12)S('path',{d:`M${Bq[0]} ${Bq[1]}L${Bq[0]-11*Math.cos(an-0.4)} ${Bq[1]-11*Math.sin(an-0.4)}L${Bq[0]-11*Math.cos(an+0.4)} ${Bq[1]-11*Math.sin(an+0.4)}z`,fill:c},g)}
  function draw(){g.textContent='';const f=[X[0]*w,X[1]*w],r=[y[0]-f[0],y[1]-f[1]],opt=ws(),nr=Math.hypot(r[0],r[1]);
    arrow([0,0],X,C.blue,4);arrow([0,0],y,C.green);arrow([0,0],f,C.yellow);
    S('line',{x1:p.sx(f[0]),y1:p.sy(f[1]),x2:p.sx(y[0]),y2:p.sy(y[1]),stroke:C.pink,'stroke-width':2.5,'stroke-dasharray':'6 4'},g);
    const T=(t,q,c,dx,dy)=>{const e=S('text',{x:p.sx(q[0])+dx,y:p.sy(q[1])+dy,class:'lab',style:'fill:'+c},g);e.textContent=t};
    T('y',y,C.green,10,-8);T('Xw',f,C.yellow,6,22);T('col(X)',[4.0,2.0],C.blue,-18,26);
    const dot=r[0]*X[0]+r[1]*X[1],ang=nr<1e-9?90:Math.acos(clamp(dot/(nr*Math.sqrt(5)),-1,1))*180/Math.PI,at=Math.abs(w-opt)<0.006;
    if(at){const u=[X[0]/Math.sqrt(5),X[1]/Math.sqrt(5)],n=nr>1e-9?[r[0]/nr,r[1]/nr]:[0,0],s=0.16;
      S('path',{d:p.poly([[f[0]+u[0]*s,f[1]+u[1]*s],[f[0]+u[0]*s+n[0]*s,f[1]+u[1]*s+n[1]*s],[f[0]+n[0]*s,f[1]+n[1]*s]]),fill:'none',stroke:'#fff','stroke-width':1.5},g)}
    hy.setAttribute('cx',p.sx(y[0]));hy.setAttribute('cy',p.sy(y[1]));
    res.innerHTML=`Distance ${K('\\lVert\\Yv-\\Xm\\Ws\\rVert='+kn(nr,3))}, angle between residual and column ${nf(ang,1)}°. The minimum is at ${K('\\Ws^*='+kn(opt,2))}.<br>`+
      (at?'<span class="ok">Residual perpendicular to the line: this is the orthogonal projection.</span>':'The residual is not perpendicular: by moving '+K('\\Ws')+' you can still get closer.')}
  drag(p,hy,(x,yy)=>{y=[Math.round(clamp(x,-1,4.4)*10)/10,Math.round(clamp(yy,-0.7,3)*10)/10];draw()});
  draw();
};

FIG.cost3=function(st){
  let ln=4,ld=2,lt=2;const f=v=>K('10^{'+v+'}');
  slider(st,'Data points '+K('N'),2,8,1,ln,f,v=>{ln=v;draw()});
  slider(st,'Features '+K('d'),1,5,1,ld,f,v=>{ld=v;draw()});
  slider(st,'GD iterations '+K('T'),1,5,1,lt,f,v=>{lt=v;draw()});
  const b=H('div',{class:'bars'},st),res=out(st);
  function row(n,v,c){return `<span>${n}</span><div class="bar"><i style="width:${Math.min(100,v/18*100)}%;background:${c}"></i></div><span>${K('\\approx10^{'+kn(v,1)+'}')}</span>`}
  function draw(){const cf=Math.log10(Math.pow(10,ln+2*ld)+Math.pow(10,3*ld)),gd=lt+ln+ld;
    b.innerHTML=row('Closed form',cf,C.blue)+row('Gradient descent',gd,C.yellow);
    const r=Math.abs(cf-gd);res.innerHTML=r<0.05?'The two costs are of the same order.':(cf<gd?'<b>Closed form</b>':'<b>Gradient descent</b>')+` cheaper by a factor of about ${K('10^{'+kn(r,1)+'}')}.`+
      (ld>=ln?`<br><span class="ko">Careful: here ${K('d\\ge N')}, so ${K('\\Xm^\\top\\Xm')} is singular and the closed form cannot be used as it stands.</span>`:'')}
  draw();
};

/* ===== Lezione 4 ===== */
const F4=x=>12*(x-0.4)*(x-0.4)-0.3;
function sample(r,N,sd){const xs=[],ys=[];for(let i=0;i<N;i++){const x=(i+r())/N;xs.push(x);ys.push(F4(x)+sd*r.n())}return [xs,ys]}

FIG.poly=function(st,o){
  let deg=o.deg||1,N=10,sd=0.4,seed=o.extra?41:27;
  const sdg=slider(st,'Degree of the polynomial',1,9,1,deg,v=>v,v=>{deg=v;draw()});
  let sN=null;
  if(o.extra){const NS=[10,20,50,100,300];sN=slider(st,'Training points '+K('N'),0,4,1,0,v=>NS[v],v=>{N=NS[v];gen();draw()});
    slider(st,'Noise '+K('\\Sg'),0,0.8,0.1,sd,v=>nf(v,1),v=>{sd=v;gen();draw()})}
  btn(st,'New dataset',()=>{seed++;gen();draw()});
  legend(st,[['#fff','training','dot'],['transparent','test','dot','box-shadow:inset 0 0 0 1.5px #c9c9c9'],[C.yellow,'model '+K('\\Fh')],['#fff','true '+K('\\Ff'),'','height:2px;opacity:.6']]);
  const p=Plot(st,{W:600,H:414,m:[40,10,12,44],xr:[0,1],yr:[-1.8,5.2],label:'Training and test data with the fitted polynomial'});
  p.axes([0,0.2,0.4,0.6,0.8,1],[-1,0,1,2,3,4,5],'x','y');
  S('path',{d:p.curve(F4,0,1),fill:'none',stroke:'#fff','stroke-width':1.5,'stroke-dasharray':'5 4',opacity:.75},p.g);
  const fp=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.5},p.g),g=S('g',null,p.g),res=out(st);
  let xs,ys,xt,yt;
  function gen(){const r=rng(seed*13+N);[xs,ys]=sample(r,N,sd);[xt,yt]=sample(r,400,sd)}
  function draw(){const d=Math.min(deg,N-1),fn=polyFit(xs,ys,d,0,1);fp.setAttribute('d',p.curve(fn,0,1,400));g.textContent='';
    for(let i=0;i<14;i++)S('circle',{cx:p.sx(xt[i*28+5]),cy:p.sy(yt[i*28+5]),r:4,fill:'none',stroke:'#c9c9c9','stroke-width':1.5},g);
    const rr=N>60?2.6:4.5;xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(ys[i]),r:rr,fill:'#fff'},g));
    const a=mse(fn,xs,ys),b=mse(fn,xt,yt),irr=sd*sd;
    const v=a>irr*2.2+0.15?'High error on both: <b>underfitting</b>.':(b>2.5*a&&b>irr*1.5+0.03)?'Low training error, high test error: <b>overfitting</b>.':'The two errors are close to each other and to the noise: the model generalizes.';
    res.innerHTML=`Degree ${d}: training MSE ${nf(a,3)} · test MSE <span style="color:${C.red}">${b>999?'over 999':nf(b,3)}</span> · ${K('\\Sg^2='+kn(irr,2))}<br>${v}`}
  gen();draw();
};

FIG.basis=function(st){
  const r=rng(4),N=40,xs=[],ys=[],G=x=>x<0.5?0.6+2.4*x:1.8-2.6*(x-0.5)+1.4*Math.sin(9*(x-0.5))*(x-0.5);
  for(let i=0;i<N;i++){const x=(i+r())/N;xs.push(x);ys.push(G(x)+0.13*r.n())}
  let fam=0,deg=3,c=0.5,k=6,bw=0.12;
  buttons(st,['Polynomial','Piecewise linear','Radial (RBF)'],0,i=>{fam=i;ctl();draw()});
  const cw=H('div',{style:'width:100%;display:flex;flex-direction:column;align-items:center;gap:.6rem;min-height:4.6rem;justify-content:center'},st);
  const p=Plot(st,{W:600,H:394,m:[40,10,12,44],xr:[0,1],yr:[-1.4,2.8],label:'Data fitted with basis functions'});
  p.axes([0,0.2,0.4,0.6,0.8,1],[-1,0,1,2],'x','y');
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#333'},p.bg);
  const gb=S('g',null,p.g),fp=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.5},p.g);
  xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(ys[i]),r:3.5,fill:'#fff'},p.g));
  const res=out(st);
  function ctl(){cw.textContent='';
    if(fam===0)slider(cw,'Degree '+K('p'),1,7,1,deg,v=>v,v=>{deg=v;draw()});
    if(fam===1)slider(cw,'Breakpoint '+K('c'),0.1,0.9,0.05,c,v=>nf(v,2),v=>{c=v;draw()});
    if(fam===2){slider(cw,'Number of functions '+K('\\Kk'),2,12,1,k,v=>v,v=>{k=v;draw()});slider(cw,'Bandwidth '+K('\\Bw'),0.02,0.5,0.01,bw,v=>nf(v,2),v=>{bw=v;draw()})}}
  function basis(){
    if(fam===0)return Array.from({length:deg+1},(_,j)=>x=>Math.pow(x,j));
    if(fam===1)return [x=>1,x=>x<=c?x:0,x=>x>c?x:0,x=>x>c?1:0];
    return Array.from({length:k},(_,j)=>{const mu=k===1?0.5:j/(k-1);return x=>Math.exp(-(x-mu)*(x-mu)/(2*bw*bw))})}
  function draw(){const B=basis(),w=lstsq(xs.map(x=>B.map(f=>f(x))),ys),fn=x=>{let s=0;for(let j=0;j<B.length;j++)s+=w[j]*B[j](x);return s};
    gb.textContent='';B.forEach((f,j)=>S('path',{d:p.curve(x=>w[j]*f(x),0,1,300),fill:'none',stroke:C.blue,'stroke-width':1,opacity:.55},gb));
    if(fam===1)S('line',{x1:p.sx(c),x2:p.sx(c),y1:p.ay,y2:p.ay+p.ah,stroke:'#555','stroke-dasharray':'4 4'},gb);
    fp.setAttribute('d',fam===1?p.curve(fn,0,c-1e-6,200)+p.curve(fn,c+1e-6,1,200):p.curve(fn,0,1,400));
    res.innerHTML=`${B.length} basis functions, so ${B.length} weights to estimate. Training MSE ${nf(mse(fn,xs,ys),4)}.<br>`+
      ['With a high degree the individual terms become huge and cancel each other out: this is the sign of numerical trouble.','Each piece has its own line: changing the breakpoint moves where the slope is allowed to change.','Each Gaussian acts only near its centre. With a small '+K('\\Bw')+' the curve turns spiky; with a large '+K('\\Bw')+' the functions overlap and the curve stiffens.'][fam]}
  ctl();draw();
};

function mc(deg,N,sd,M,seed){const r=rng(seed),G=40,gx=Array.from({length:G},(_,i)=>(i+.5)/G),sum=new Float64Array(G),sq=new Float64Array(G),fits=[];
  for(let s=0;s<M;s++){const [xs,ys]=sample(r,N,sd),fn=polyFit(xs,ys,deg,0,1);if(s<30)fits.push(fn);for(let i=0;i<G;i++){const v=fn(gx[i]);sum[i]+=v;sq[i]+=v*v}}
  let b2=0,vr=0;const mean=[];for(let i=0;i<G;i++){const mu=sum[i]/M;mean.push(mu);b2+=(mu-F4(gx[i]))**2;vr+=sq[i]/M-mu*mu}
  return {b2:b2/G,vr:vr/G,gx,mean,fits}}

FIG.spread=function(st){
  let deg=5,seed=1;const N=10,sd=0.4;
  slider(st,'Degree of the polynomial',1,7,1,deg,v=>v,v=>{deg=v;draw()});
  btn(st,'30 more datasets',()=>{seed++;draw()});
  legend(st,[[C.yellow,'model on one dataset','','opacity:.45;height:2px'],[C.yellow,'average model '+K('\\Fb')],['#fff','true '+K('\\Ff'),'','height:2px']]);
  const p=Plot(st,{W:600,H:414,m:[40,10,12,44],xr:[0,1],yr:[-1.8,5.2],label:'Models fitted to different datasets, their average and the true function'});
  p.axes([0,0.2,0.4,0.6,0.8,1],[-1,0,1,2,3,4,5],'x','y');
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const R=mc(deg,N,sd,400,seed*31+deg);
    R.fits.forEach(fn=>S('path',{d:p.curve(fn,0,1,160),fill:'none',stroke:C.yellow,'stroke-width':1,opacity:.3},g));
    S('path',{d:p.poly(R.gx.map((x,i)=>[x,R.mean[i]])),fill:'none',stroke:C.yellow,'stroke-width':3},g);
    S('path',{d:p.curve(F4,0,1),fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 5'},g);
    res.innerHTML=`Degree ${deg}, estimates over 400 datasets: ${K('\\text{bias}^2\\approx'+kn(R.b2,3))}, ${K('\\text{variance}\\approx'+(R.vr>999?'\\text{over }999':kn(R.vr,3)))}.<br>`+
      (deg===1?'Nearly identical lines, all far from the parabola.':deg===2?'The right class: average on the parabola, curves not very spread out.':'The average stays on the parabola, but the individual curves drift further and further away.')}
  draw();
};

FIG.ucurve=function(st){
  const NS=[10,15,20,30,50,100],sd=0.4,D=[1,2,3,4,5,6,7];let ni=0;
  slider(st,'Training points '+K('N'),0,NS.length-1,1,ni,v=>NS[v],v=>{ni=v;draw()});
  legend(st,[[C.blue,'bias²'],[C.teal,'variance'],[C.purple,'irreducible error '+K('\\Sg^2')],[C.red,'expected test error']]);
  const p=Plot(st,{W:600,H:380,m:[42,10,12,44],xr:[0.6,7.4],yr:[0,1.5],label:'Squared bias, variance and total error as the degree varies'});
  p.axes(D,[0,0.5,1,1.5]);
  S('text',{x:p.ax+p.aw/2,y:p.H-6,'text-anchor':'middle',class:'tag'},p.axg).textContent='degree of the polynomial (complexity)';
  const g=S('g',null,p.g),res=out(st),cache={};
  function draw(){g.textContent='';const N=NS[ni];if(!cache[N])cache[N]=D.map(d=>mc(d,N,sd,500,77+d+N));const R=cache[N];
    const tot=R.map(q=>q.b2+q.vr+sd*sd);
    const L=(arr,c,wd)=>{S('path',{d:p.poly(arr.map((v,i)=>[D[i],Math.min(v,50)])),fill:'none',stroke:c,'stroke-width':wd||2},g);arr.forEach((v,i)=>S('circle',{cx:p.sx(D[i]),cy:p.sy(Math.min(v,50)),r:3.5,fill:c},g))};
    S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(sd*sd),y2:p.sy(sd*sd),stroke:C.purple,'stroke-width':2,'stroke-dasharray':'5 4'},g);
    L(R.map(q=>q.b2),C.blue);L(R.map(q=>q.vr),C.teal);L(tot,C.red,3);
    let bi=0;tot.forEach((v,i)=>{if(v<tot[bi])bi=i});S('circle',{cx:p.sx(D[bi]),cy:p.sy(tot[bi]),r:8,fill:'none',stroke:'#fff','stroke-width':2},g);
    const off=tot.filter(v=>v>1.5).length;
    res.innerHTML=`With ${K('N='+N)} the expected error is lowest at degree ${D[bi]}: ${nf(tot[bi],3)}, of which ${nf(sd*sd,2)} is irreducible.<br>`+
      `At degree 7 the variance is ${R[6].vr>999?'over 999':nf(R[6].vr,2)}`+(off?' (off the scale).':'.')}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,polyFit,mse}=M;

/* ---------- helper condivisi ---------- */
function Svg(host,W,Hh,label,maxw){const s=S('svg',{viewBox:`0 0 ${W} ${Hh}`,class:'plot',role:'img','aria-label':label},host);s.style.maxWidth=(maxw||W)+'px';return s}
function proj3(az,el,cx,cy,sc,c0){const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
  return q=>{const x=q[0]-c0[0],y=q[1]-c0[1],z=q[2]-c0[2],xr=x*ca+y*sa,yr=-x*sa+y*ca;return [cx+sc*xr,cy-sc*(z*ce+yr*se)]}}
function wire(g,P,fn,xr,yr,n,stroke,op){const L=(a)=>a.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
  for(let i=0;i<=n;i++){const u=xr[0]+(xr[1]-xr[0])*i/n,a=[],b=[];for(let j=0;j<=n*2;j++){const v=yr[0]+(yr[1]-yr[0])*j/(n*2),v2=xr[0]+(xr[1]-xr[0])*j/(n*2);a.push(P([u,v,fn(u,v)]));b.push(P([v2,yr[0]+(yr[1]-yr[0])*i/n,fn(v2,yr[0]+(yr[1]-yr[0])*i/n)]))}
    S('path',{d:L(a),fill:'none',stroke,'stroke-width':1,opacity:op||.8},g);S('path',{d:L(b),fill:'none',stroke,'stroke-width':1,opacity:op||.8},g)}}
function heat(p,fn,vmax,nx){nx=nx||180;const ny=Math.round(nx*p.ah/p.aw),cv=document.createElement('canvas');cv.width=nx;cv.height=ny;const c=cv.getContext('2d'),im=c.createImageData(nx,ny);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const v=fn(p.xr[0]+(i+.5)/nx*(p.xr[1]-p.xr[0]),p.yr[1]-(j+.5)/ny*(p.yr[1]-p.yr[0]));let t=Math.sqrt(clamp(v/vmax,0,1));t=Math.floor(t*12)/12;const k=4*(j*nx+i);im.data[k]=8+50*t;im.data[k+1]=18+120*t;im.data[k+2]=30+150*t;im.data[k+3]=255}
  c.putImageData(im,0,0);p.image(cv)}
function arrow(g,x1,y1,x2,y2,c,w){S('line',{x1,y1,x2,y2,stroke:c,'stroke-width':w||2.5},g);const an=Math.atan2(y2-y1,x2-x1),h=6+2*(w||2.5);
  if(Math.hypot(x2-x1,y2-y1)>h)S('path',{d:`M${x2} ${y2}L${x2-h*Math.cos(an-.42)} ${y2-h*Math.sin(an-.42)}L${x2-h*Math.cos(an+.42)} ${y2-h*Math.sin(an+.42)}z`,fill:c},g)}
const cap=(host,t)=>H('div',{class:'sub'},host,t);
Object.assign(M,{Svg,proj3,wire,heat,arrow,cap});

/* ================= LEZIONE 1 ================= */
/* ECG schematici: dagli esempi etichettati alla previsione */
FIG.ecg=function(st){
  const W=600,Hh=372,svg=Svg(st,W,Hh,'Three labelled traces and a new trace to classify');
  const g=x=>Math.exp(-x*x);
  function trace(type,seed){const r=rng(seed),beats=[];let t=0.06;while(t<1.02){beats.push(t);t+=type===1?0.11+0.16*r():0.185}
    return x=>{let y=0;beats.forEach(b=>{const d=(x-b);
      if(type!==1)y+=0.12*g((d+0.045)/0.012);
      if(type===2)y+=0.55*g((d+0.006)/0.006)-0.25*g(d/0.004)+0.75*g((d-0.012)/0.007);
      else y+=1.0*g(d/0.0045)-0.16*g((d+0.011)/0.004)-0.2*g((d-0.011)/0.004);
      y+=0.2*g((d-0.06)/0.02)});
      if(type===1)y+=0.035*Math.sin(140*x+seed)+0.03*Math.sin(233*x);return y}}
  const rows=[{f:trace(0,3),l:'no anomaly',y:52},{f:trace(1,5),l:'atrial fibrillation',y:132},{f:trace(2,7),l:'right bundle branch block',y:212},{f:trace(1,12),l:'atrial fibrillation',y:330,nw:true}];
  const X0=14,X1=370,amp=44;
  S('line',{x1:X0,x2:W-14,y1:262,y2:262,stroke:'#333','stroke-dasharray':'4 5'},svg);
  const els=rows.map(r=>{const p=S('path',{fill:'none',stroke:r.nw?'#fff':C.blue,'stroke-width':1.6},svg);
    const t=S('text',{x:X1+28,y:r.y+5,style:`fill:${C.green};font-size:16px`},svg);t.textContent=r.l;
    const a=S('g',null,svg);arrow(a,X1+2,r.y,X1+16,r.y,r.nw?C.yellow:'#8c8c8c',1.5);return {p,t,a}});
  const q=S('text',{x:X1+28,y:335,style:'fill:#fff;font-size:18px'},svg);q.textContent='?';
  const tg=S('text',{x:X0,y:281,class:'tag'},svg);tg.textContent='new trace, with no label';
  const res=out(st);res.style.minHeight='3.4em';
  function path(f,y,frac){let d='';const n=Math.max(2,Math.round(420*frac));for(let i=0;i<=n;i++){const u=i/420;d+=(i?'L':'M')+(X0+u*(X1-X0)).toFixed(1)+' '+(y+12-amp*f(u)).toFixed(1)}return d}
  const N=96;
  function draw(i){const a=clamp(i/24,0,1),b=clamp((i-24)/27,0,1),c=clamp((i-54)/20,0,1),d=clamp((i-78)/10,0,1);
    rows.forEach((r,k)=>{const e=els[k];if(r.nw){e.p.setAttribute('d',c>0?path(r.f,r.y,c):'');e.t.setAttribute('opacity',d);e.a.setAttribute('opacity',d);q.setAttribute('opacity',c>=1&&d<1?1:0);tg.setAttribute('opacity',c>0?1:0)}
      else{e.p.setAttribute('d',path(r.f,r.y,a));const o=clamp(b*3-k,0,1);e.t.setAttribute('opacity',o);e.a.setAttribute('opacity',o)}});
    res.innerHTML=i<24?'Three recorded traces: for now they are only <span style="color:#58C4DD">inputs</span>.':i<54?'A cardiologist gives each one its <span style="color:#83C167">label</span>: now they are (input, output) pairs, that is, training data.':i<78?'A trace arrives that nobody has labelled.':'The model, tuned on the examples, <span style="color:#FFFF00">predicts</span> the label: this is generalizing.'}
  player(st,N,6,draw).seek(N);
};

/* tre tipi di output */
FIG.outtypes=function(st){
  const r=rng(2),xs=[],lab=[];for(let i=0;i<16;i++){const x=(i+.2+.6*r())/16;xs.push(x);lab.push(r()<1/(1+Math.exp(-9*(x-.5)))?1:0)}
  const tri=H('div',{class:'trio'},st);
  const mk=(yl,yt,yr)=>{const d=H('div',null,tri),p=Plot(d,{W:230,H:190,m:[30,10,8,24],xr:[0,1],yr,label:yl});p.axes([0,1],yt,'input');return [p,d]};
  let [p,d]=mk('Classification',[0,1],[-.25,1.25]);
  S('path',{d:p.poly([[0,0],[.5,0],[.5,1],[1,1]]),fill:'none',stroke:C.yellow,'stroke-width':2.2},p.g);
  xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(lab[i]),r:4,fill:lab[i]?C.blue:C.orange},p.g));cap(d,'<b>Classification</b><br>the output is a category');
  [p,d]=mk('Regression',[0,1,2],[-.3,2.4]);const f=x=>0.3+1.6*x+0.25*Math.sin(6*x);
  S('path',{d:p.curve(f,0,1),fill:'none',stroke:C.yellow,'stroke-width':2.2},p.g);
  xs.forEach(x=>S('circle',{cx:p.sx(x),cy:p.sy(f(x)+0.16*r.n()),r:4,fill:C.green},p.g));cap(d,'<b>Regression</b><br>the output is a number');
  [p,d]=mk('Probability estimation',[0,0.5,1],[-.25,1.25]);
  S('path',{d:p.curve(x=>1/(1+Math.exp(-9*(x-.5))),0,1),fill:'none',stroke:C.yellow,'stroke-width':2.2},p.g);
  xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(lab[i]),r:4,fill:lab[i]?C.blue:C.orange,opacity:.75},p.g));cap(d,'<b>Probability estimation</b><br>the output is between 0 and 1');
};

/* i punti della slide stanno su un piano */
FIG.plane3d=function(st){
  const D=[[2,3,10],[5,8,2],[7,2,6],[9,8,-2],[8,1,6],[4,10,1],[8,8,-1],[8,1,6],[4,5,6],[3,10,2]];
  const W=600,Hh=400,svg=Svg(st,W,Hh,'Ten points in space that all lie on the same plane'),g=S('g',null,svg),res=out(st);res.style.minHeight='3.4em';
  const N=80,L=q=>q.map((a,i)=>(i?'L':'M')+a[0].toFixed(1)+' '+a[1].toFixed(1)).join('');
  function draw(i){g.textContent='';const t=i/N,e=t*t*(3-2*t),az=(-25+70*e)*Math.PI/180,el=(28*(1-e))*Math.PI/180,P=proj3(az,el,300,205,21,[5.5,5.5,4]);
    const box=[[0,0],[11,0],[11,11],[0,11]];
    [-3,11].forEach(z=>S('path',{d:L(box.map(b=>P([b[0],b[1],z])))+'Z',fill:'none',stroke:'#3a3a3a'},g));
    box.forEach(b=>S('path',{d:L([P([b[0],b[1],-3]),P([b[0],b[1],11])]),stroke:'#3a3a3a',fill:'none'},g));
    S('path',{d:L([[1,1,13],[11,1,3],[11,11,-7+0],[1,11,3]].map(P))+'Z',fill:'rgba(88,196,221,.2)',stroke:C.blue,'stroke-width':1.2},g);
    D.forEach(q=>{const a=P(q);S('circle',{cx:a[0],cy:a[1],r:5,fill:'#fff'},g)});
    const cc=P([5.5,5.5,4]);[['X',[11,0,-3],1-e],['Y',[0,11,-3],1-e],['Z',[11,11,11],1]].forEach(a=>{const q=P(a[1]),dx=q[0]-cc[0],dy=q[1]-cc[1],n=Math.hypot(dx,dy)||1,e2=S('text',{x:q[0]+dx/n*16,y:q[1]+dy/n*16+6,class:'lab','text-anchor':'middle',opacity:a[2]},g);e2.textContent=a[0]});
    res.innerHTML=t<0.35?'Ten rows of the table, three columns: ten points in space.':t<0.95?'Rotating the viewpoint, the points line up…':'Seen edge-on they all lie on a line: in space they occupy a <b style="color:#58C4DD">plane</b>. Two numbers are enough to describe them, not three.'}
  player(st,N,7,draw);
};

/* reinforcement learning: una quadrupla per passo */
FIG.rlgrid=function(st){
  const W=600,Hh=250,svg=Svg(st,W,Hh,'An agent moves in a grid and receives a reward on arrival'),cs=62,ox=(W-5*cs)/2,oy=20;
  const path=[[0,2],[1,2],[1,1],[2,1],[3,1],[3,0],[4,0]],wall=[[2,2],[2,0]];
  for(let c=0;c<5;c++)for(let r=0;r<3;r++){const w=wall.some(q=>q[0]===c&&q[1]===r),goal=c===4&&r===0;
    S('rect',{x:ox+c*cs,y:oy+r*cs,width:cs,height:cs,fill:w?'#2a2a2a':goal?'rgba(131,193,103,.25)':'#000',stroke:'#444'},svg)}
  const gt=S('text',{x:ox+4.5*cs,y:oy+.5*cs+5,'text-anchor':'middle',style:`fill:${C.green};font-size:15px`},svg);gt.textContent='+1';
  const tr=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2,opacity:.5},svg),ag=S('circle',{r:13,fill:C.yellow},svg),res=out(st);res.style.minHeight='5em';
  const ctr=q=>[ox+(q[0]+.5)*cs,oy+(q[1]+.5)*cs],nm=q=>`(${q[0]+1},${3-q[1]})`;
  function draw(pf){const i0=Math.min(path.length-1,Math.floor(pf)),fr0=clamp((pf-i0)/0.45,0,1),fr=fr0*fr0*(3-2*fr0),A=ctr(path[i0]),B=ctr(path[Math.min(path.length-1,i0+1)]),c=[A[0]+(B[0]-A[0])*fr,A[1]+(B[1]-A[1])*fr],i=pf-i0>1e-9?Math.min(path.length-1,i0+1):i0;
    ag.setAttribute('cx',c[0]);ag.setAttribute('cy',c[1]);gt.setAttribute('opacity',i===path.length-1&&fr>0.6?0:1);
    tr.setAttribute('d',path.slice(0,i0+1).map((q,k)=>(k?'L':'M')+ctr(q).join(' ')).join('')+'L'+c.join(' '));
    if(i===0){res.innerHTML='The agent starts at the bottom left. It does not know where the goal is: it finds out only from the rewards.';return}
    const a=path[i-1],b=path[i],act=b[0]>a[0]?'right':b[1]<a[1]?'up':'down',rw=i===path.length-1?1:0;
    res.innerHTML=`Step ${i}: ${K(`\\langle x,a,x',r\\rangle=\\langle`)} ${nm(a)}, ${act}, ${nm(b)}, <b style="color:${rw?C.green:'#fff'}">${rw}</b> ${K('\\rangle')}<br>`+
      (rw?'<span class="ok">Reward.</span> From data collected this way one learns which action pays off in each cell.':'No reward: the data point only says what happened, not what the right thing to do was.')}
  player(st,path.length-1,0.5,draw);
};

/* errore riducibile e irriducibile */
FIG.errsplit=function(st){
  const f=x=>1.1+1.3*Math.sin(2.4*x)+0.5*x,r=rng(14),N=22,xs=[],zs=[];for(let i=0;i<N;i++){xs.push((i+.15+.7*r())/N*3);zs.push(r.n())}
  let sg=0.35,x0=2.2;
  slider(st,'Noise '+K('\\Sg'),0,0.8,0.05,sg,v=>nf(v,2),v=>{sg=v;draw()});
  legend(st,[['#fff','true '+K('\\Ff'),'','height:2px'],[C.yellow,'estimate '+K('\\Fh')],[C.pink,'reducible part'],[C.purple,'noise '+K('\\Eps')]]);
  const p=Plot(st,{W:600,H:360,m:[40,10,12,42],xr:[0,3],yr:[-0.4,4.2],label:'Data, true function and linear estimate'});p.axes([0,1,2,3],[0,1,2,3,4],'x','y');
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const ys=xs.map((x,i)=>f(x)+sg*zs[i]),w=lstsq(xs.map(x=>[1,x]),ys),fh=x=>w[0]+w[1]*x;
    xs.forEach((x,i)=>S('line',{x1:p.sx(x),x2:p.sx(x),y1:p.sy(f(x)),y2:p.sy(ys[i]),stroke:C.purple,'stroke-width':2},g));
    S('path',{d:p.curve(f,0,3),fill:'none',stroke:'#fff','stroke-width':1.8,'stroke-dasharray':'6 4'},g);
    S('line',{x1:p.sx(0),y1:p.sy(fh(0)),x2:p.sx(3),y2:p.sy(fh(3)),stroke:C.yellow,'stroke-width':2.5},g);
    xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(ys[i]),r:4,fill:C.green},g));
    S('line',{x1:p.sx(x0),x2:p.sx(x0),y1:p.ay,y2:p.ay+p.ah,stroke:'#555','stroke-dasharray':'3 4'},g);
    S('line',{x1:p.sx(x0),x2:p.sx(x0),y1:p.sy(f(x0)),y2:p.sy(fh(x0)),stroke:C.pink,'stroke-width':5},g);
    S('circle',{cx:p.sx(x0),cy:p.sy(f(x0)),r:5,fill:'#fff'},g);S('circle',{cx:p.sx(x0),cy:p.sy(fh(x0)),r:5,fill:C.yellow},g);
    const red=(f(x0)-fh(x0))**2;
    res.innerHTML=`At ${K('\\Xs='+kn(x0,1))}: reducible part ${K('[\\Ff-\\Fh]^2='+kn(red,3))}, irreducible part ${K('\\mathrm{Var}(\\Eps)='+kn(sg*sg,3))}.<br>`+
      (sg===0?'Without noise the data lie on the true curve, but the line is still wrong: only the reducible part is left.':'Drag the vertical line: the pink part changes from point to point, the purple one does not.')}
  drag(p,p.svg,x=>{x0=Math.round(clamp(x,0.05,2.95)*20)/20;draw()});draw();
};

/* piano contro superficie flessibile */
FIG.surf2=function(st){
  const r=rng(6),D=[];const tru=(e,s)=>20+28/(1+Math.exp(-(e-14)/1.6))+0.18*s+5*Math.sin(s/28);
  for(let i=0;i<26;i++){const e=10+12*r(),s=20+160*r();D.push([e,s,tru(e,s)+3*r.n()])}
  const wl=lstsq(D.map(d=>[1,d[0],d[1]]),D.map(d=>d[2])),lin=(e,s)=>wl[0]+wl[1]*e+wl[2]*s;
  const cen=[];for(let a=0;a<4;a++)for(let b=0;b<3;b++)cen.push([10+a*4,20+b*80]);
  const ph=(e,s)=>[1,e,s].concat(cen.map(c=>Math.exp(-(((e-c[0])/3.2)**2)-(((s-c[1])/60)**2))));
  const wf=lstsq(D.map(d=>ph(d[0],d[1])),D.map(d=>d[2])),flex=(e,s)=>{const v=ph(e,s);let t=0;for(let j=0;j<v.length;j++)t+=wf[j]*v[j];return t};
  const duo=H('div',{class:'duo'},st);
  [[lin,'Linear model: a plane'],[flex,'More flexible model']].forEach(a=>{const d=H('div',null,duo),svg=Svg(d,420,330,a[1]),g=S('g',null,svg);
    const P0=proj3(-0.62,0.42,205,168,1,[0,0,0]),P=q=>P0([(q[0]-16)*21,(q[1]-100)*1.55,(q[2]-55)*2.7]);
    wire(g,P,a[0],[10,22],[20,180],8,C.yellow,.6);
    D.forEach(q=>{const u=P(q),v=P([q[0],q[1],a[0](q[0],q[1])]);S('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:C.pink,'stroke-width':1.5},g);S('circle',{cx:u[0],cy:u[1],r:3.5,fill:C.green},g)});
    const T=(t,q,an)=>{const u=P(q),e=S('text',{x:u[0],y:u[1],'text-anchor':an},g);e.textContent=t};
    T('years of education',[16,20,18],'middle');T('seniority',[23,110,22],'start');{const e=S('text',{x:8,y:22,'text-anchor':'start'},g);e.textContent='income'}
    const m=D.reduce((s,q)=>s+(q[2]-a[0](q[0],q[1]))**2,0)/D.length;cap(d,`<b>${a[1]}</b><br>mean squared error on the training set ${nf(m,1)}`)});
};

/* tre classificatori sugli stessi dati */
FIG.tript=function(st){
  const KNN=M.KNN,E=KNN.errors(),G=KNN.regions(),tri=H('div',{class:'trio'},st);
  [[1,'Too sensitive','chases every single point'],[15,'Balanced','captures the shape, ignores the noise'],[199,'Too rigid','does not capture the shape of the data']].forEach(a=>{const k=a[0],ki=KNN.KS.indexOf(k),d=H('div',null,tri);
    const p=Plot(d,{W:230,H:166,m:[0,0,0,0],xr:KNN.XR,yr:KNN.YR,label:a[1]});
    const cv=document.createElement('canvas');cv.width=KNN.NX;cv.height=KNN.NY;const c=cv.getContext('2d'),im=c.createImageData(KNN.NX,KNN.NY);
    for(let i=0;i<G.length;i++){const one=G[i][k-1]*2>k;im.data[4*i]=one?88:255;im.data[4*i+1]=one?196:134;im.data[4*i+2]=one?221:47;im.data[4*i+3]=95}
    c.putImageData(im,0,0);p.image(cv);
    KNN.train.forEach(t=>S('circle',{cx:p.sx(t[0]),cy:p.sy(t[1]),r:2,fill:t[2]?C.blue:C.orange},p.g));
    S('rect',{x:.5,y:.5,width:229,height:165,fill:'none',stroke:'#333'},p.top);
    cap(d,`<b>${a[1]}</b><br>${a[2]}<br>training ${nf(E.tr[ki]*100,0)}% · test <span style="color:${C.red}">${nf(E.te[ki]*100,0)}%</span>`)});
};

/* scegliere k con il validation set */
FIG.valbars=function(st){
  const KNN=M.KNN,KS=[1,3,7,15,31,65,135];let seed=1;
  H('div',{class:'split',role:'img','aria-label':'160 training points, 40 validation points, and the test points kept apart',style:'max-width:36rem'},st,
    '<div style="flex:160;background:#c9c9c9">160 points: training</div><div style="flex:40;background:#FF862F">40: validation</div><div style="flex:60;background:#FC6255;margin-left:.6rem">test</div>');
  btn(st,'Shuffle',()=>{seed++;draw()});
  const p=Plot(st,{W:600,H:320,m:[48,26,14,48],xr:[-0.7,8.7],yr:[0,30],label:'Validation points misclassified for each value of k, and test error of the chosen value'});
  const g=S('g',null,p.g),res=out(st);
  p.axes([0,1,2,3,4,5,6],[0,10,20,30],null,null,v=>'k = '+KS[v],v=>v+'%');
  S('text',{x:p.ax+6,y:p.ay-10,class:'tag'},p.axg).textContent='misclassified points';
  S('line',{x1:p.sx(7),x2:p.sx(7),y1:p.ay,y2:p.ay+p.ah,stroke:'#444','stroke-dasharray':'3 5'},p.axg);
  S('text',{x:p.sx(8),y:p.ay+p.ah+18,'text-anchor':'middle'},p.axg).textContent='on the test set';
  function draw(){g.textContent='';const r=rng(seed*17),idx=KNN.train.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
    const va=idx.slice(0,40).map(i=>KNN.train[i]),tr=idx.slice(40).map(i=>KNN.train[i]);
    const wrong=(set,k)=>{let e=0;set.forEach(q=>{const d=tr.map(t=>[(t[0]-q[0])**2+(t[1]-q[1])**2,t[2]]).sort((a,b)=>a[0]-b[0]);let s=0;for(let i=0;i<k;i++)s+=d[i][1];if((s*2>k?1:0)!==q[2])e++});return e};
    const ev=KS.map(k=>wrong(va,k));let b=0;ev.forEach((v,i)=>{if(v<ev[b])b=i});const te=wrong(KNN.test,KS[b])/KNN.test.length*100;
    const bar=(x,v,c,op,lab,bold)=>{S('rect',{x:p.sx(x)-22,y:p.sy(v),width:44,height:Math.max(1,p.sy(0)-p.sy(v)),fill:c,opacity:op},g);const t=S('text',{x:p.sx(x),y:p.sy(v)-7,'text-anchor':'middle',style:`fill:${bold?'#fff':'#9a9a9a'}`},g);t.textContent=lab};
    ev.forEach((v,i)=>bar(i,v/40*100,C.orange,i===b?1:.4,nf(v/40*100,1).replace(',0','')+'%',i===b));
    const t=S('text',{x:p.sx(b),y:p.sy(ev[b]/40*100)-26,'text-anchor':'middle',style:'fill:#fff;font-size:15px'},g);t.textContent='chosen';
    bar(8,te,C.red,1,nf(te,1).replace(',0','')+'%',true);
    res.innerHTML=`${K('\\Kk='+KS[b])} wins: it gets ${ev[b]} validation points out of 40 wrong, that is ${nf(ev[b]/40*100,1)}%.<br>Put to the test on the 500 test points, it gets <span style="color:${C.red}">${nf(te,1)}%</span> wrong.`}
  draw();
};

/* la scala delle features decide chi è vicino */
FIG.scale=function(st){
  const r=rng(23),P=[];for(let i=0;i<16;i++)P.push([22+46*r(),20+120*r()]);let q=[45,80];
  const sd=a=>{const m=a.reduce((s,v)=>s+v,0)/a.length;return Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/a.length)},sa=sd(P.map(d=>d[0])),sr=sd(P.map(d=>d[1]*1000));
  legend(st,[[C.red,'nearest with the original units'],[C.green,'nearest after normalization']]);
  const p=Plot(st,{W:600,H:360,m:[52,10,14,44],xr:[18,72],yr:[10,150],label:'People by age and salary, with the nearest point under two distances'});
  p.axes([20,30,40,50,60,70],[20,60,100,140],'age (years)','salary (thousands)');
  const g=S('g',null,p.g),hd=S('circle',{r:9,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},p.top),res=out(st);
  function draw(){g.textContent='';let a=0,b=0,da=1e99,db=1e99;P.forEach((d,i)=>{const u=(d[0]-q[0])**2+((d[1]-q[1])*1000)**2,v=((d[0]-q[0])/sa)**2+((d[1]-q[1])*1000/sr)**2;if(u<da){da=u;a=i}if(v<db){db=v;b=i}});
    S('line',{x1:p.sx(q[0]),y1:p.sy(q[1]),x2:p.sx(P[a][0]),y2:p.sy(P[a][1]),stroke:C.red,'stroke-width':2.5},g);
    S('line',{x1:p.sx(q[0]),y1:p.sy(q[1]),x2:p.sx(P[b][0]),y2:p.sy(P[b][1]),stroke:C.green,'stroke-width':2.5,'stroke-dasharray':a===b?'5 5':''},g);
    P.forEach((d,i)=>S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:5.5,fill:C.blue,stroke:i===a?C.red:i===b?C.green:'#000','stroke-width':i===a||i===b?3:1},g));
    hd.setAttribute('cx',p.sx(q[0]));hd.setAttribute('cy',p.sy(q[1]));
    res.innerHTML=`With salary in euros and age in years, one year of difference weighs as much as one euro: the <span style="color:${C.red}">red</span> neighbour is simply the one with the most similar salary (${nf(Math.abs(P[a][1]-q[1]),1)} thousand euros away, ${nf(Math.abs(P[a][0]-q[0]),0)} years).<br>`+
      (a===b?'Here the two distances agree.':`After normalizing the two features, the nearest becomes the <span style="color:${C.green}">green</span> one.`)}
  drag(p,p.svg,(x,y)=>{q=[Math.round(clamp(x,20,70)),Math.round(clamp(y,15,145))];draw()});
  (function(){for(let x=30;x<=60;x+=1)for(let y=40;y<=120;y+=2){let a=0,b=0,da=1e99,db=1e99;P.forEach((d,i)=>{const u=(d[0]-x)**2+((d[1]-y)*1000)**2,v=((d[0]-x)/sa)**2+((d[1]-y)*1000/sr)**2;if(u<da){da=u;a=i}if(v<db){db=v;b=i}});if(a!==b&&Math.abs(P[a][0]-x)>12){q=[x,y];return}}})();
  draw();
};

/* ================= LEZIONE 2 ================= */
FIG.losses=function(st){
  const hub=e=>{const d=1.345,a=Math.abs(e);return a<=d?e*e/2:d*a-d*d/2},tuk=e=>{const c=4.685,a=Math.abs(e);return a>=c?c*c/6:c*c/6*(1-Math.pow(1-(a/c)**2,3))};
  const F=[[e=>e*e,C.pink,'square'],[e=>Math.abs(e),C.teal,'absolute value'],[hub,C.orange,'Huber'],[tuk,C.blue,'Tukey']];let e0=3;
  legend(st,F.map(f=>[f[1],f[2]]));
  const p=Plot(st,{W:600,H:340,m:[40,10,12,42],xr:[-6,6],yr:[0,6.5],label:'Four cost functions as a function of the error'});p.axes([-6,-4,-2,0,2,4,6],[0,2,4,6],'error e','cost');
  F.forEach(f=>S('path',{d:p.curve(f[0],-6,6,400),fill:'none',stroke:f[1],'stroke-width':2.3},p.g));
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';S('line',{x1:p.sx(e0),x2:p.sx(e0),y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-dasharray':'3 4'},g);
    F.forEach(f=>S('circle',{cx:p.sx(e0),cy:p.sy(f[0](e0)),r:5,fill:f[1]},g));
    res.innerHTML=`An error of ${K('e='+kn(e0,1))} costs `+F.map(f=>`<span style="color:${f[1]}">${nf(f[0](e0),2)}</span>`).join(' · ')+'.<br>Near zero the square, Huber and Tukey almost coincide; far from zero the square blows up, Huber grows in a straight line, Tukey stops growing.'}
  drag(p,p.svg,x=>{e0=Math.round(clamp(x,-5.9,5.9)*10)/10;draw()});draw();
};

FIG.minima3=function(st){
  const tri=H('div',{class:'trio'},st);
  [[x=>0.5*x*x+0.4,'A single global minimum'],[x=>Math.abs(x)<1.2?0.5:0.5+1.3*(Math.abs(x)-1.2)**1.5,'Infinitely many global minima'],[x=>0.32*x*x+1.5*Math.sin(2.6*x)+0.9+0.5,'Local minima and one global minimum']].forEach((a,k)=>{const d=H('div',null,tri),f=a[0];
    const p=Plot(d,{W:230,H:170,m:[8,8,8,8],xr:[-3.1,3.1],yr:[-1.4,4.6],label:a[1]});
    S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);
    S('path',{d:p.curve(f,-3.1,3.1,300),fill:'none',stroke:C.pink,'stroke-width':2.3},p.g);
    if(k===1)S('line',{x1:p.sx(-1.2),x2:p.sx(1.2),y1:p.sy(.5),y2:p.sy(.5),stroke:'#fff','stroke-width':4},p.g);
    else{const ms=[];for(let i=1;i<620;i++){const x=-3.1+i*.01;if(f(x)<f(x-.01)&&f(x)<=f(x+.01))ms.push(x)}let gm=ms[0];ms.forEach(x=>{if(f(x)<f(gm))gm=x});
      ms.forEach(x=>S('circle',{cx:p.sx(x),cy:p.sy(f(x)),r:x===gm?5.5:4,fill:x===gm?'#fff':'none',stroke:'#fff','stroke-width':1.8},p.g))}
    cap(d,'<b>'+a[1]+'</b>'+(k===2?'<br>filled: global · hollow: local':''))});
};

FIG.tangent=function(st){
  const f=x=>0.35*x*x+0.25*Math.exp(0.7*x),df=x=>0.7*x+0.175*Math.exp(0.7*x);let x0=-1.4;
  const p=Plot(st,{W:600,H:320,m:[12,10,12,12],xr:[-3.2,3.2],yr:[-1.2,5],label:'Convex function with the tangent at a point'});
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);
  S('path',{d:p.curve(f,-3.2,3.2,300),fill:'none',stroke:C.pink,'stroke-width':2.5},p.g);
  const ln=S('line',{stroke:C.teal,'stroke-width':2.5},p.g),hd=S('circle',{r:8,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},p.top),res=out(st);res.style.minHeight='1.7em';
  function draw(){const y=f(x0),m=df(x0);ln.setAttribute('x1',p.sx(-3.2));ln.setAttribute('y1',p.sy(y+m*(-3.2-x0)));ln.setAttribute('x2',p.sx(3.2));ln.setAttribute('y2',p.sy(y+m*(3.2-x0)));
    hd.setAttribute('cx',p.sx(x0));hd.setAttribute('cy',p.sy(y));res.innerHTML=`Slope of the tangent ${nf(m,2)}. Wherever you move it, the tangent touches the graph at one point and lies below it everywhere else.`}
  drag(p,p.svg,x=>{x0=Math.round(clamp(x,-3,3)*20)/20;draw()});draw();
};

FIG.stat3=function(st){
  const tri=H('div',{class:'trio'},st);
  [[(x,y)=>x*x+y*y,'Local minimum'],[(x,y)=>2-x*x-y*y,'Local maximum'],[(x,y)=>1+x*x-y*y,'Saddle point']].forEach((a,k)=>{const d=H('div',null,tri),svg=Svg(d,230,180,a[1]),g=S('g',null,svg);
    const P=proj3(-0.7,0.5,115,k===1?104:k===0?132:96,52,[0,0,k===2?1:k===1?2:0]);wire(g,P,a[0],[-1,1],[-1,1],7,C.blue,.7);
    const c=P([0,0,a[0](0,0)]);S('circle',{cx:c[0],cy:c[1],r:5,fill:C.pink,stroke:'#000'},g);cap(d,'<b>'+a[1]+'</b>')});
};

FIG.gridpts=function(st){
  const tri=H('div',{class:'trio'},st);
  [1,2,3].forEach(dm=>{const d=H('div',null,tri),svg=Svg(d,230,180,'Grid in '+dm+' dimensions');
    if(dm===1)for(let i=0;i<10;i++)S('circle',{cx:25+i*20,cy:90,r:4,fill:C.pink},svg);
    if(dm===2)for(let i=0;i<10;i++)for(let j=0;j<10;j++)S('circle',{cx:43+i*16,cy:18+j*16,r:3,fill:C.pink},svg);
    if(dm===3){const P=proj3(-0.5,0.45,115,92,13.5,[4.5,4.5,4.5]);const pts=[];for(let i=0;i<10;i++)for(let j=0;j<10;j++)for(let k=0;k<10;k++)pts.push([i,j,k]);
      pts.sort((a,b)=>(a[1]*Math.cos(.5)+a[0]*Math.sin(.5))-(b[1]*Math.cos(.5)+b[0]*Math.sin(.5))).reverse().forEach(q=>{const u=P(q);S('circle',{cx:u[0],cy:u[1],r:1.7,fill:C.pink,opacity:.75},svg)})}
    cap(d,`<b>${dm} parameter${dm===1?'':'s'}</b><br>${big(Math.pow(10,dm))} evaluations`)});
};

/* direzioni di discesa */
FIG.descdir=function(st){
  const w0=[1.7,1.0],gr=[2*w0[0],4*w0[1]],gn=Math.hypot(gr[0],gr[1]);let th=3.5;
  legend(st,[[C.teal,'gradient'],[C.yellow,'chosen direction'],['rgba(131,193,103,.5)','descent directions','dot']]);
  const p=Plot(st,{W:600,H:400,m:[10,10,10,10],xr:[-1.2,4.2],yr:[-0.9,2.7],label:'Contour lines, gradient and chosen direction'}),u=p.aw/5.4;
  for(let i=1;i<=12;i++){const c=0.5*i*i;S('ellipse',{cx:p.sx(0),cy:p.sy(0),rx:Math.sqrt(c)*u,ry:Math.sqrt(c/2)*u,fill:'none',stroke:C.blue,opacity:.4},p.g)}
  S('circle',{cx:p.sx(0),cy:p.sy(0),r:3.5,fill:C.pink},p.g);
  const cx=p.sx(w0[0]),cy=p.sy(w0[1]),R=120,ga=Math.atan2(-gr[1],gr[0]);
  S('path',{d:`M${cx+R*Math.cos(ga+Math.PI/2)} ${cy+R*Math.sin(ga+Math.PI/2)}A${R} ${R} 0 0 1 ${cx+R*Math.cos(ga-Math.PI/2)} ${cy+R*Math.sin(ga-Math.PI/2)}Z`,fill:'rgba(131,193,103,.2)'},p.g);
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const ux=Math.cos(th),uy=Math.sin(th),dot=ux*gr[0]+uy*gr[1];
    arrow(g,cx,cy,cx+95*gr[0]/gn,cy-95*gr[1]/gn,C.teal,3);arrow(g,cx,cy,cx+105*ux,cy-105*uy,C.yellow,3);S('circle',{cx,cy,r:5,fill:'#fff'},g);
    S('circle',{cx:cx+105*ux,cy:cy-105*uy,r:9,fill:C.yellow,opacity:.25,class:'hd'},g);
    res.innerHTML=`Angle with the gradient: <b>${Math.round(Math.acos(clamp(dot/gn,-1,1))*180/Math.PI)}°</b>. `+(dot<-1e-6?'<span class="ok">More than 90°: a descent direction.</span> A small enough step leads to a lower contour line.':'<span class="ko">No more than 90°: on this side the cost does not go down.</span>')+
      (Math.abs(dot+gn)<0.06?'<br>It is exactly the opposite of the gradient: the steepest descent.':'<br>All the directions in the green half are fine; the steepest is the opposite of the gradient.')}
  drag(p,p.svg,(x,y)=>{th=Math.atan2(y-w0[1],x-w0[0]);draw()});draw();
};

/* il punto di partenza conta */
FIG.init=function(st){
  const f=x=>0.32*x*x+1.5*Math.sin(2.6*x)+1.4,df=x=>0.64*x+3.9*Math.cos(2.6*x);let x0=2.6;
  const p=Plot(st,{W:600,H:330,m:[12,10,12,12],xr:[-3.2,3.2],yr:[-1.0,5.4],label:'Non-convex function and gradient descent path'});
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);
  S('path',{d:p.curve(f,-3.2,3.2,400),fill:'none',stroke:C.pink,'stroke-width':2.5},p.g);
  let gm=0;for(let i=0;i<640;i++){const x=-3.2+i*.01;if(f(x)<f(gm))gm=x}
  const g=S('g',null,p.g),hd=S('circle',{r:8,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},p.top),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';let x=x0;const pts=[x];for(let t=0;t<300;t++){x-=0.04*df(x);if(t<40)pts.push(x)}
    S('path',{d:p.poly(pts.map(v=>[v,f(v)])),fill:'none',stroke:'#fff','stroke-width':1,opacity:.7},g);pts.forEach(v=>S('circle',{cx:p.sx(v),cy:p.sy(f(v)),r:3.2,fill:C.yellow},g));
    S('circle',{cx:p.sx(x),cy:p.sy(f(x)),r:6,fill:'none',stroke:C.yellow,'stroke-width':2.5},g);hd.setAttribute('cx',p.sx(x0));hd.setAttribute('cy',p.sy(f(x0)));
    const glob=Math.abs(x-gm)<0.05;res.innerHTML=`Starting from ${K('\\Ws_0='+kn(x0,2))} you arrive at ${K('\\Ws='+kn(x,2))}, where the cost is ${nf(f(x),2)}.<br>`+(glob?'<span class="ok">It is the global minimum.</span>':'<span class="ko">It is a local minimum</span>: the global minimum is elsewhere, but from here the slope does not let you see it.')}
  drag(p,p.svg,x=>{x0=Math.round(clamp(x,-3.1,3.1)*20)/20;draw()});draw();
};

FIG.sched=function(st){
  const F=[[t=>0.5,'#fff','constant'],[t=>0.5/Math.sqrt(t),C.orange,K('c/\\sqrt{t}')],[t=>0.5/t,C.blue,K('c/t')],[t=>0.5*Math.pow(0.8,Math.floor((t-1)/10)),C.yellow,'step decay ('+K('\\gamma=0.8')+', every 10 steps)']];
  legend(st,F.map(f=>[f[1],f[2]]));
  const p=Plot(st,{W:600,H:300,m:[44,10,12,42],xr:[1,60],yr:[0,0.56],label:'Step size over time under four rules'});p.axes([1,10,20,30,40,50,60],[0,0.1,0.2,0.3,0.4,0.5],'step t','step size');
  F.forEach((f,k)=>{const pts=[];for(let t=1;t<=60;t++){pts.push([t,f[0](t)]);if(k===3&&t<60)pts.push([t+1,f[0](t)])}S('path',{d:p.poly(pts),fill:'none',stroke:f[1],'stroke-width':2.3},p.g)});
};

/* normalizzare le features cambia la forma della valle */
FIG.normfeat=function(st){
  const r=rng(77),N=60,X=[];for(let i=0;i<N;i++){X.push([r.n(),4*r.n()])}const y=X.map(x=>1.5*x[0]+0.4*x[1]+0.3*r.n());
  const duo=H('div',{class:'duo'},st);
  [[1,1,'Features on different scales'],[1,4,'Normalized features']].forEach(a=>{const Z=X.map(x=>[x[0]/a[0],x[1]/a[1]]);
    let A=0,B=0,Cc=0,d1=0,d2=0;Z.forEach((z,i)=>{A+=z[0]*z[0];B+=z[0]*z[1];Cc+=z[1]*z[1];d1+=z[0]*y[i];d2+=z[1]*y[i]});A/=N;B/=N;Cc/=N;d1/=N;d2/=N;
    const det=A*Cc-B*B,ws=[(Cc*d1-B*d2)/det,(A*d2-B*d1)/det],L=(u,v)=>{const a1=u-ws[0],a2=v-ws[1];return A*a1*a1+2*B*a1*a2+Cc*a2*a2};
    const tr=A+Cc,l1=tr/2+Math.sqrt(tr*tr/4-det),l2=tr/2-Math.sqrt(tr*tr/4-det),eta=0.9/(2*l1)*1;
    const d=H('div',null,duo),p=Plot(d,{W:420,H:330,m:[8,8,8,8],xr:[ws[0]-2.2,ws[0]+2.2],yr:[ws[1]-1.7,ws[1]+1.7],label:a[2]});
    heat(p,L,L(ws[0]+2.2,ws[1]+1.7)*1.1,150);
    let w=[ws[0]-1.8,ws[1]+1.4];const pts=[w.slice()];for(let t=0;t<25;t++){const g1=2*(A*(w[0]-ws[0])+B*(w[1]-ws[1])),g2=2*(B*(w[0]-ws[0])+Cc*(w[1]-ws[1]));w=[w[0]-eta*g1,w[1]-eta*g2];pts.push(w.slice())}
    S('path',{d:p.poly(pts),fill:'none',stroke:'#fff','stroke-width':1.3},p.g);pts.forEach(q=>S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:3,fill:C.yellow},p.g));
    S('path',{d:`M${p.sx(ws[0])-6} ${p.sy(ws[1])}h12M${p.sx(ws[0])} ${p.sy(ws[1])-6}v12`,stroke:'#fff','stroke-width':2},p.g);
    cap(d,`<b>${a[2]}</b><br>${K('\\kappa\\approx'+kn(l1/l2,1))} · after 25 steps the excess cost is ${L(w[0],w[1])<1e-4?'practically zero':nf(L(w[0],w[1]),3)}`)});
};

/* gradienti dei singoli esempi, media di un batch, gradiente vero */
FIG.gradarrows=function(st){
  const r0=rng(21),N=64,X=[],Y=[];for(let i=0;i<N;i++){const x=r0.n();X.push(x);Y.push(1+2*x+0.9*r0.n())}
  const w=[-0.4,3.2],G=X.map((x,i)=>{const e=w[0]+w[1]*x-Y[i];return [2*e,2*e*x]}),full=[G.reduce((s,q)=>s+q[0],0)/N,G.reduce((s,q)=>s+q[1],0)/N];
  const BS=[1,2,4,8,16,64];let bi=0,seed=1;
  slider(st,'Batch size '+K('B'),0,5,1,bi,v=>BS[v],v=>{bi=v;draw()});btn(st,'Draw more batches',()=>{seed++;draw()});
  legend(st,[['#777','gradient of a single example'],[C.yellow,'mean over a batch','dot'],[C.teal,'full gradient']]);
  const p=Plot(st,{W:600,H:380,m:[10,10,10,10],xr:[-9,5],yr:[-3.2,5.67],label:'Gradient vectors of the single examples and their means'});
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#333'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#333'},p.bg);
  G.forEach(q=>S('line',{x1:p.sx(0),y1:p.sy(0),x2:p.sx(clamp(q[0],-20,20)),y2:p.sy(clamp(q[1],-20,20)),stroke:'#777','stroke-width':1,opacity:.7},p.g));
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const B=BS[bi],r=rng(seed*31+bi);let sd=0;const M2=60;
    for(let k=0;k<M2;k++){let a=0,b=0;const idx=X.map((_,i)=>i);for(let j=0;j<B;j++){const t=j+Math.floor(r()*(N-j));[idx[j],idx[t]]=[idx[t],idx[j]];a+=G[idx[j]][0];b+=G[idx[j]][1]}a/=B;b/=B;sd+=(a-full[0])**2+(b-full[1])**2;
      S('circle',{cx:p.sx(clamp(a,-20,20)),cy:p.sy(clamp(b,-20,20)),r:4,fill:C.yellow,opacity:.75},g)}
    arrow(g,p.sx(0),p.sy(0),p.sx(full[0]),p.sy(full[1]),C.teal,3.5);
    res.innerHTML=`60 batches of ${B} example${B===1?'':'s'}: the yellow points are their means. Mean squared distance from the full gradient: ${nf(sd/M2,2)}.<br>`+(B===N?'With '+K('B=N')+' every batch is the whole dataset: no noise.':'They scatter around the tip of the arrow: on average they land on it, and the larger the batch the closer they stay.')}
  draw();
};

FIG.hinge=function(st){
  const p=Plot(st,{W:600,H:260,m:[40,10,12,42],xr:[-2,3],yr:[0,3.2],label:'Hinge loss as a function of the product y times y hat'});p.axes([-2,-1,0,1,2,3],[0,1,2,3],'y · ŷ','hinge loss');
  S('path',{d:p.poly([[-2,3],[1,0],[3,0]]),fill:'none',stroke:C.pink,'stroke-width':2.5},p.g);
  S('circle',{cx:p.sx(1),cy:p.sy(0),r:6,fill:'#fff'},p.g);const t=S('text',{x:p.sx(1)+8,y:p.sy(0)-14,class:'tag'},p.g);t.textContent='kink';
};

/* projected gradient descent */
FIG.pgd=function(st){
  const c=[2.4,1.5],R=1.5,L=w=>(w[0]-c[0])**2+2*(w[1]-c[1])**2,eta=0.22,pr=w=>{const n=Math.hypot(w[0],w[1]);return n<=R?w:[w[0]*R/n,w[1]*R/n]};
  const fr=[[-1.1,-0.6]];let w=fr[0];for(let t=0;t<5;t++){const v=[w[0]-eta*2*(w[0]-c[0]),w[1]-eta*4*(w[1]-c[1])];fr.push(v);w=pr(v);fr.push(w)}
  legend(st,[[C.yellow,'descent step'],['#fff','projection onto '+K('C')],[C.pink,'unconstrained minimum','dot']]);
  const p=Plot(st,{W:600,H:400,m:[10,10,10,10],xr:[-2.6,3.9],yr:[-1.9,2.43],label:'Path of projected gradient descent'}),u=p.aw/6.5;
  for(let i=1;i<=12;i++){const k=0.3*i*i;S('ellipse',{cx:p.sx(c[0]),cy:p.sy(c[1]),rx:Math.sqrt(k)*u,ry:Math.sqrt(k/2)*u,fill:'none',stroke:C.blue,opacity:.35},p.g)}
  S('circle',{cx:p.sx(0),cy:p.sy(0),r:R*u,fill:'rgba(109,185,244,.2)',stroke:C.blue,'stroke-width':1.5},p.g);S('circle',{cx:p.sx(c[0]),cy:p.sy(c[1]),r:4.5,fill:C.pink},p.g);
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(pf){g.textContent='';const i0=Math.min(fr.length-1,Math.floor(pf)),f0=clamp((pf-i0)/0.5,0,1),ff=f0*f0*(3-2*f0),i=pf-i0>1e-9?Math.min(fr.length-1,i0+1):i0,cur=i>i0?[fr[i0][0]+(fr[i][0]-fr[i0][0])*ff,fr[i0][1]+(fr[i][1]-fr[i0][1])*ff]:fr[i0];
    for(let k=1;k<=i;k++){const a=fr[k-1],b=k===i&&i>i0?cur:fr[k],st2=k%2===1;S('line',{x1:p.sx(a[0]),y1:p.sy(a[1]),x2:p.sx(b[0]),y2:p.sy(b[1]),stroke:st2?C.yellow:'#fff','stroke-width':st2?2:1.5,'stroke-dasharray':st2?'':'4 3'},g)}
    for(let k=0;k<=i0;k++)S('circle',{cx:p.sx(fr[k][0]),cy:p.sy(fr[k][1]),r:3.2,fill:k%2?'#000':C.yellow,stroke:C.yellow,'stroke-width':1.5},g);S('circle',{cx:p.sx(cur[0]),cy:p.sy(cur[1]),r:6,fill:C.yellow,stroke:'#000','stroke-width':1.5},g);
    const out2=Math.hypot(fr[i][0],fr[i][1])>R+1e-9;res.innerHTML=i===0?'We start from a feasible point.':i%2?`Step ${(i+1)/2}: descent along the opposite of the gradient. `+(out2?'<span class="ko">The point has left the set.</span>':'The point is still inside.'):`Step ${i/2}: projection. `+(i>=8?'<span class="ok">The path has stopped on the border, at the feasible point with the lowest cost.</span>':'We go back to the nearest point of the set.')}
  player(st,fr.length-1,0.7,draw);
};

/* penalità: all'aumentare di rho ci si avvicina all'ottimo vincolato */
FIG.penalty=function(st){
  let lr=0;const L=w=>(w-3)*(w-3),P=w=>{const d=Math.max(0,Math.abs(w)-1);return d*d};
  slider(st,'Severity '+K('\\rho'),-1,2.5,0.05,lr,v=>nf(Math.pow(10,v),v<1?2:0),v=>{lr=v;draw()});
  legend(st,[[C.pink,K('\\cL(\\Ws)')],['#fff',K('\\cL(\\Ws)+\\rho P(\\Ws)')],['rgba(109,185,244,.5)','feasible set '+K('C=[-1,1]'),'dot']]);
  const p=Plot(st,{W:600,H:330,m:[40,10,12,42],xr:[-2,4.5],yr:[0,14],label:'Original cost and penalized cost'});p.axes([-2,-1,0,1,2,3,4],[0,4,8,12],'w','cost');
  S('rect',{x:p.sx(-1),y:p.ay,width:p.sx(1)-p.sx(-1),height:p.ah,fill:'rgba(109,185,244,.18)'},p.g);
  S('path',{d:p.curve(L,-2,4.5),fill:'none',stroke:C.pink,'stroke-width':2.2},p.g);
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const rho=Math.pow(10,lr),J=w=>L(w)+rho*P(w),ws=(3+rho)/(1+rho);
    S('path',{d:p.curve(J,-2,4.5,400),fill:'none',stroke:'#fff','stroke-width':2.2},g);S('circle',{cx:p.sx(ws),cy:p.sy(J(ws)),r:6,fill:C.yellow},g);
    S('circle',{cx:p.sx(1),cy:p.sy(L(1)),r:6,fill:'none',stroke:C.yellow,'stroke-width':2},g);
    res.innerHTML=`The minimum of the penalized problem is at ${K('\\Ws='+kn(ws,3))}; the constrained optimum (hollow circle) is at ${K('\\Ws=1')}.<br>The violation is ${nf(ws-1,3)}: the more severe the penalty, the smaller it gets.`}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,polyFit,mse,Svg,proj3,wire,heat,arrow,cap}=M;

/* ================= LEZIONE 3 ================= */
const BASE=(function(){const r=rng(8),P=[];[8,9,10,11,12,13,13,14,15,16,16,17,18,20].forEach(x=>P.push([x,Math.round(clamp(-9+3.3*x+7.5*r.n(),4,76))]));return P})();
function ols(P){const n=P.length;let sx=0,sy=0;P.forEach(q=>{sx+=q[0];sy+=q[1]});const mx=sx/n,my=sy/n;let c=0,v=0;P.forEach(q=>{c+=(q[0]-mx)*(q[1]-my);v+=(q[0]-mx)**2});const m=v>1e-12?c/v:0;return {m,b:my-m*mx,mx,my,cov:c/n,vr:v/n}}
const mseL=(P,m,b)=>P.reduce((s,q)=>s+(q[1]-m*q[0]-b)**2,0)/P.length;
function scatter(host,o){const p=Plot(host,Object.assign({W:600,H:380,m:[46,10,12,44],xr:[6,22],yr:[0,80],label:'Years of education and income'},o||{}));
  p.axes([6,10,14,18,22],[0,20,40,60,80],'years of education','income (thousands)');return p}

/* la classe di ipotesi: tante rette, e ognuna è un punto (m, b) */
FIG.fan=function(st){
  const r=rng(3),Ls=[];for(let i=0;i<28;i++)Ls.push([-2+9*r(),0]);Ls.forEach(l=>{l[1]=36-l[0]*14+26*(r()-.5)});let sel=5;
  const duo=H('div',{class:'duo'},st);
  const p=Plot(duo,{W:420,H:346,m:[38,10,10,42],xr:[6,22],yr:[0,80],label:'Data with many candidate lines'});p.axes([6,14,22],[0,40,80],'x','y');
  const q=Plot(duo,{W:420,H:346,m:[42,10,10,42],xr:[-3,8],yr:[-80,80],label:'Each line as a point in the parameter plane'});q.axes([-2,0,2,4,6,8],[-60,-30,0,30,60],'m','b');
  const g=S('g',null,p.g),gq=S('g',null,q.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';gq.textContent='';
    Ls.forEach((l,i)=>{if(i!==sel)S('line',{x1:p.sx(6),y1:p.sy(l[0]*6+l[1]),x2:p.sx(22),y2:p.sy(l[0]*22+l[1]),stroke:C.yellow,'stroke-width':1,opacity:.28},g)});
    const l=Ls[sel];S('line',{x1:p.sx(6),y1:p.sy(l[0]*6+l[1]),x2:p.sx(22),y2:p.sy(l[0]*22+l[1]),stroke:C.yellow,'stroke-width':2.8},g);
    BASE.forEach(d=>S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:4.5,fill:C.green},g));
    Ls.forEach((l2,i)=>S('circle',{cx:q.sx(l2[0]),cy:q.sy(l2[1]),r:i===sel?8:5,fill:C.yellow,opacity:i===sel?1:.4,class:'hd'},gq));
    res.innerHTML=`The highlighted line is the point ${K('(\\Mm,\\Bi)=('+kn(l[0],2)+',\\,'+kn(l[1],1)+')')}. Pick another one in the second panel.`}
  drag(q,q.svg,(x,y)=>{let b=0,bd=1e9;Ls.forEach((l,i)=>{const d=((l[0]-x)*q.aw/11)**2+((l[1]-y)*q.ah/160)**2;if(d<bd){bd=d;b=i}});sel=b;draw()});draw();
};

/* legge dei grandi numeri: il rischio empirico converge a quello vero */
FIG.lln=function(st){
  const m=2.6,b=2,gen=r=>{const x=8+12*r(),y=-9+3.3*x+7.5*r.n();return (y-m*x-b)**2};
  const rt=rng(999);let R=0;for(let i=0;i<60000;i++)R+=gen(rt);R/=60000;let seed=1;
  btn(st,'Five more samples',()=>{seed++;draw()});
  legend(st,[[C.lg,'empirical risk of one sample'],[C.pink,'true risk '+K('R')]]);
  const NMAX=2000,lx=n=>Math.log10(n);
  const p=Plot(st,{W:600,H:330,m:[48,10,14,42],xr:[0,lx(NMAX)],yr:[0,R*2.4],label:'Empirical risk as the number of data points grows'});
  p.axes([0,1,2,3],[0,Math.round(R/10)*10,Math.round(R/10)*20],'number of data points N',null,v=>big(Math.pow(10,v)));
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(R),y2:p.sy(R),stroke:C.pink,'stroke-width':2,'stroke-dasharray':'6 4'},p.g);
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';let last=[];for(let k=0;k<5;k++){const r=rng(seed*100+k);let s=0;const pts=[];for(let n=1;n<=NMAX;n++){s+=gen(r);if(n<40||n%5===0)pts.push([lx(n),s/n])}last.push(s/NMAX);
      S('path',{d:p.poly(pts),fill:'none',stroke:C.lg,'stroke-width':1.3,opacity:.8},g)}
    res.innerHTML=`One fixed line, five different samples. With 10 data points the empirical risk can be far off; with ${big(NMAX)} the five values lie between ${nf(Math.min(...last),1)} and ${nf(Math.max(...last),1)}, around the true risk ${nf(R,1)}.`}
  draw();
};

/* le due derivate parziali come pendenze di due sezioni della conca */
FIG.slices=function(st){
  const P=BASE,B=ols(P);let m=1.5,b=20;
  const sm=slider(st,'Slope '+K('\\Mm'),-1,7,0.05,m,v=>nf(v,2),v=>{m=v;draw()}),sb=slider(st,'Intercept '+K('\\Bi'),-60,60,1,b,v=>nf(v,0),v=>{b=v;draw()});
  const duo=H('div',{class:'duo'},st);
  const p=Plot(duo,{W:420,H:320,m:[50,10,10,42],xr:[-1,7],yr:[0,1500],label:'Cost as the slope varies'});p.axes([0,2,4,6],[0,500,1000,1500],'m (with b fixed)','cost');
  const q=Plot(duo,{W:420,H:320,m:[50,10,10,42],xr:[-60,60],yr:[0,1500],label:'Cost as the intercept varies'});q.axes([-60,-30,0,30,60],[0,500,1000,1500],'b (with m fixed)','cost');
  const g=S('g',null,p.g),gq=S('g',null,q.g),res=out(st);
  const n=P.length,dm=()=>2/n*P.reduce((s,d)=>s+(m*d[0]+b-d[1])*d[0],0),db=()=>2/n*P.reduce((s,d)=>s+(m*d[0]+b-d[1]),0);
  function draw(){g.textContent='';gq.textContent='';const L=mseL(P,m,b),gm=dm(),gb=db();
    S('path',{d:p.curve(v=>mseL(P,v,b),-1,7),fill:'none',stroke:C.pink,'stroke-width':2.3},g);S('path',{d:q.curve(v=>mseL(P,m,v),-60,60),fill:'none',stroke:C.pink,'stroke-width':2.3},gq);
    S('line',{x1:p.sx(m-1.2),y1:p.sy(L-1.2*gm),x2:p.sx(m+1.2),y2:p.sy(L+1.2*gm),stroke:C.teal,'stroke-width':2.5},g);S('circle',{cx:p.sx(m),cy:p.sy(L),r:5.5,fill:C.yellow},g);
    S('line',{x1:q.sx(b-18),y1:q.sy(L-18*gb),x2:q.sx(b+18),y2:q.sy(L+18*gb),stroke:C.teal,'stroke-width':2.5},gq);S('circle',{cx:q.sx(b),cy:q.sy(L),r:5.5,fill:C.yellow},gq);
    const z=Math.abs(gm)<4&&Math.abs(gb)<0.3;
    res.innerHTML=`${K('\\partial\\cL/\\partial\\Mm='+kn(gm,1))}, ${K('\\partial\\cL/\\partial\\Bi='+kn(gb,2))}.<br>`+(z?'<span class="ok">Both tangents are flat: you are at the minimum.</span>':'The two slopes vanish together only at the bottom of the bowl.')}
  btn(st,'Go to the minimum',()=>{m=Math.round(B.m*20)/20;b=Math.round(B.b);m=B.m;b=B.b;sm.set(m);sb.set(b);draw()});draw();
};

/* covarianza come area con segno */
FIG.covrect=function(st){
  const P=BASE.map(q=>q.slice());
  legend(st,[['rgba(131,193,103,.55)','positive product','dot'],['rgba(252,98,85,.55)','negative product','dot'],[C.yellow,'least squares line']]);
  const p=scatter(st),g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const B=ols(P);
    P.forEach(d=>{const x1=Math.min(p.sx(d[0]),p.sx(B.mx)),y1=Math.min(p.sy(d[1]),p.sy(B.my)),pos=(d[0]-B.mx)*(d[1]-B.my)>=0;
      S('rect',{x:x1,y:y1,width:Math.abs(p.sx(d[0])-p.sx(B.mx)),height:Math.abs(p.sy(d[1])-p.sy(B.my)),fill:pos?'rgba(131,193,103,.2)':'rgba(252,98,85,.25)',stroke:pos?C.green:C.red,'stroke-width':.8},g)});
    S('line',{x1:p.sx(B.mx),x2:p.sx(B.mx),y1:p.ay,y2:p.ay+p.ah,stroke:'#777','stroke-dasharray':'4 4'},g);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(B.my),y2:p.sy(B.my),stroke:'#777','stroke-dasharray':'4 4'},g);
    S('line',{x1:p.sx(6),y1:p.sy(B.m*6+B.b),x2:p.sx(22),y2:p.sy(B.m*22+B.b),stroke:C.yellow,'stroke-width':2.5},g);
    P.forEach(d=>S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:6,fill:'#fff',stroke:'#000',class:'hd'},g));
    res.innerHTML=`Each rectangle has area ${K('(\\Xs_i-\\bar{\\Xs})(\\Yy_i-\\bar{\\Yy})')}. Their signed mean is ${K('\\mathrm{Cov}='+kn(B.cov,1))}; divided by ${K('\\mathrm{Var}(\\Xs)='+kn(B.vr,1))} it gives ${K('\\Mm^*='+kn(B.m,2))}.`}
  drag(p,p.svg,(x,y,i)=>{P[i][1]=Math.round(clamp(y,1,79));P[i][0]=Math.round(clamp(x,6.5,21.5)*2)/2;draw()},(x,y)=>{let bi=0,bd=1e9;P.forEach((q,i)=>{const d=((q[0]-x)*p.aw/16)**2+((q[1]-y)*p.ah/80)**2;if(d<bd){bd=d;bi=i}});return bi});draw();
};

/* due features: il modello è un piano */
FIG.plane2=function(st){
  const r=rng(12),D=[];for(let i=0;i<22;i++){const a=4*r(),b=4*r();D.push([a,b,1+0.9*a-0.6*b+0.45*r.n()])}
  const w=lstsq(D.map(d=>[1,d[0],d[1]]),D.map(d=>d[2])),f=(a,b)=>w[0]+w[1]*a+w[2]*b;
  const svg=Svg(st,600,400,'Points in space and the least squares plane'),g=S('g',null,svg),res=out(st);res.style.minHeight='1.7em';
  const N=120;
  function draw(i){g.textContent='';const az=(-38+34*Math.sin(2*Math.PI*i/N))*Math.PI/180,P=proj3(az,0.42,300,215,62,[2,2,1.6]);
    wire(g,P,f,[0,4],[0,4],8,C.yellow,.55);
    D.forEach(d=>{const u=P(d),v=P([d[0],d[1],f(d[0],d[1])]);S('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:C.pink,'stroke-width':1.8},g);S('circle',{cx:u[0],cy:u[1],r:4.5,fill:C.green},g)});
    [['x₁',[4.5,0,f(4.5,0)]],['x₂',[0,4.5,f(0,4.5)]]].forEach(a=>{const u=P(a[1]),e=S('text',{x:u[0],y:u[1],class:'lab','text-anchor':'middle',style:'fill:'+C.blue},g);e.textContent=a[0]});
    res.innerHTML=`${K('\\Yh='+kn(w[0],2)+(w[1]<0?'':'+')+kn(w[1],2)+'\\,\\Xs_1'+(w[2]<0?'':'+')+kn(w[2],2)+'\\,\\Xs_2')}: three weights, found with the same formula.`}
  player(st,N,8,draw);
};

/* una riga della design matrix per volta */
FIG.matmul=function(st){
  const X=[[1,2,5],[1,4,1],[1,3,3],[1,6,2]],w=[1,2,-1];let sel=1;
  const wrap=H('div',{class:'mm'},st),res=out(st);res.style.minHeight='1.7em';
  function draw(){const yh=X.map(r=>r.reduce((s,v,j)=>s+v*w[j],0));
    const col=(vals,c,click)=>'<div class="mcol">'+vals.map((v,i)=>`<span class="${click?'mrow':''}${click&&i===sel?' on':''}" ${click?`data-i="${i}"`:''} style="color:${c}">${v}</span>`).join('')+'</div>';
    wrap.innerHTML=`<div class="mlab">${K('\\Xm')}</div>`+col(X.map(r=>r.join('&nbsp;&nbsp;&nbsp;')),C.blue,true)+'<div class="mop">·</div>'+`<div class="mlab">${K('\\Wv')}</div>`+col(w.map(String),C.yellow)+'<div class="mop">=</div>'+`<div class="mlab">${K('\\hat{\\Yv}')}</div>`+col(yh.map((v,i)=>i===sel?'<b>'+v+'</b>':v),C.green);
    wrap.querySelectorAll('.mrow').forEach(e=>e.addEventListener('click',()=>{sel=+e.dataset.i;draw()}));
    const r=X[sel];res.innerHTML=`Row ${sel+1}: ${K('\\Yh_'+(sel+1)+'='+r.map((v,j)=>'\\htmlClass{k-blue}{'+v+'}\\cdot\\htmlClass{k-yellow}{'+(w[j]<0?'('+w[j]+')':w[j])+'}').join('+')+'='+yh[sel])}. The first column of ones multiplies the intercept.`}
  draw();
};

/* features correlate: la conca diventa un canale; ridge lo richiude */
FIG.collin=function(st){
  const r=rng(5),N=50,Z=[];for(let i=0;i<N;i++)Z.push([r.n(),r.n(),r.n()]);let rho=0.6,ll=-3;
  slider(st,'Correlation between the two features',0,1,0.01,rho,v=>nf(v,2),v=>{rho=v;draw()});
  slider(st,'Ridge '+K('\\Rl'),-3,0,0.05,ll,v=>v<=-3?'0':nf(Math.pow(10,v),3),v=>{ll=v;draw()});
  const p=Plot(st,{W:600,H:400,m:[44,10,12,44],xr:[-2,4],yr:[-2,4],label:'Cost as a function of the two weights'});p.axes([-2,0,2,4],[-2,0,2,4],'weight of feature 1','weight of feature 2');
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const lam=ll<=-3?0:Math.pow(10,ll),s=Math.sqrt(1-rho*rho);let A=0,B=0,Cc=0,d1=0,d2=0;
    Z.forEach(z=>{const x1=z[0],x2=rho*z[0]+s*z[1],y=x1+x2+0.3*z[2];A+=x1*x1;B+=x1*x2;Cc+=x2*x2;d1+=x1*y;d2+=x2*y});A=A/N+lam;B/=N;Cc=Cc/N+lam;d1/=N;d2/=N;
    const det=A*Cc-B*B,sing=det<1e-9;let ws=sing?[1,1]:[(Cc*d1-B*d2)/det,(A*d2-B*d1)/det];
    const L=(u,v)=>{const a=u-ws[0],b=v-ws[1];return A*a*a+2*B*a*b+Cc*b*b};heat(p,L,8,170);
    if(sing)S('line',{x1:p.sx(-2),y1:p.sy(4),x2:p.sx(4),y2:p.sy(-2),stroke:'#fff','stroke-width':3},g);
    else S('path',{d:`M${p.sx(ws[0])-7} ${p.sy(ws[1])}h14M${p.sx(ws[0])} ${p.sy(ws[1])-7}v14`,stroke:'#fff','stroke-width':2.5},g);
    const tr=A+Cc,l2=tr/2-Math.sqrt(Math.max(0,tr*tr/4-det)),l1=tr-l2;
    res.innerHTML=sing?'<span class="ko">Perfectly collinear features:</span> the bottom is no longer a point but a whole line of minima (in white). '+K('\\Xm^\\top\\Xm')+' is not invertible.'
      :`Unique minimum at (${nf(ws[0],2)}, ${nf(ws[1],2)}). Condition number ${K('\\kappa\\approx'+(l1/l2>9999?'10^{'+Math.round(Math.log10(l1/l2))+'}':kn(l1/l2,1)))}.<br>`+(lam>0?'The ridge term raises the walls of the channel: the minimum is unique again, even with correlation 1.':'Bring the correlation to 1 and watch what happens to the bottom.')}
  draw();
};

/* dal rumore alla loss */
FIG.noise2loss=function(st){
  legend(st,[[C.pink,'Gaussian noise'],[C.teal,'Laplace noise']]);
  const duo=H('div',{class:'duo'},st),gs=e=>Math.exp(-e*e/2)/Math.sqrt(2*Math.PI),lp=e=>Math.exp(-Math.abs(e)/0.75)/1.5;
  let d=H('div',null,duo),p=Plot(d,{W:420,H:300,m:[40,10,10,42],xr:[-4,4],yr:[0,0.72],label:'Density of the noise'});p.axes([-4,-2,0,2,4],[0,0.2,0.4,0.6],'error','density');
  S('path',{d:p.curve(gs,-4,4),fill:'none',stroke:C.pink,'stroke-width':2.3},p.g);S('path',{d:p.curve(lp,-4,4,400),fill:'none',stroke:C.teal,'stroke-width':2.3},p.g);cap(d,'<b>How likely each error is</b>');
  d=H('div',null,duo);p=Plot(d,{W:420,H:300,m:[40,10,10,42],xr:[-4,4],yr:[0,8],label:'Minus the logarithm of the density'});p.axes([-4,-2,0,2,4],[0,2,4,6,8],'error','−log density');
  S('path',{d:p.curve(e=>-Math.log(gs(e))+Math.log(gs(0)),-4,4),fill:'none',stroke:C.pink,'stroke-width':2.3},p.g);S('path',{d:p.curve(e=>-Math.log(lp(e))+Math.log(lp(0)),-4,4,400),fill:'none',stroke:C.teal,'stroke-width':2.3},p.g);cap(d,'<b>How much each error costs</b><br>a parabola and an absolute value');
};

/* ================= LEZIONE 4 ================= */
const F4=x=>12*(x-0.4)*(x-0.4)-0.3;
function sample(r,N,sd){const xs=[],ys=[];for(let i=0;i<N;i++){const x=(i+r())/N;xs.push(x);ys.push(F4(x)+sd*r.n())}return [xs,ys]}

/* la stessa nuvola vista contro x e contro x al quadrato */
FIG.lift=function(st){
  const r=rng(9),xs=[],ys=[];for(let i=0;i<26;i++){const x=-1+2*(i+r())/26;xs.push(x);ys.push(0.4+1.8*x*x+0.12*r.n())}
  const w=lstsq(xs.map(x=>[1,x*x]),ys),duo=H('div',{class:'duo'},st);
  let d=H('div',null,duo),p=Plot(d,{W:420,H:320,m:[40,10,10,42],xr:[-1.1,1.1],yr:[0,2.6],label:'The data against x'});p.axes([-1,0,1],[0,1,2],'x','y');
  S('path',{d:p.curve(x=>w[0]+w[1]*x*x,-1.1,1.1),fill:'none',stroke:C.yellow,'stroke-width':2.5},p.g);xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(ys[i]),r:4,fill:C.green},p.g));cap(d,'<b>Against '+K('\\Xs')+'</b><br>a curve is needed');
  d=H('div',null,duo);p=Plot(d,{W:420,H:320,m:[40,10,10,42],xr:[-0.1,1.1],yr:[0,2.6],label:'The same data against x squared'});p.axes([0,0.5,1],[0,1,2],'φ(x) = x²','y');
  S('line',{x1:p.sx(-0.1),y1:p.sy(w[0]-0.1*w[1]),x2:p.sx(1.1),y2:p.sy(w[0]+1.1*w[1]),stroke:C.yellow,'stroke-width':2.5},p.g);xs.forEach((x,i)=>S('circle',{cx:p.sx(x*x),cy:p.sy(ys[i]),r:4,fill:C.green},p.g));cap(d,'<b>Against '+K('\\Ph(\\Xs)=\\Xs^2')+'</b><br>a line is enough');
};

FIG.monos=function(st){
  const p=Plot(st,{W:600,H:300,m:[40,10,60,42],xr:[-1,1],yr:[-1.15,1.15],label:'The functions 1, x, x squared up to x to the fifth'});p.axes([-1,-0.5,0,0.5,1],[-1,0,1],'x');
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#333'},p.bg);
  for(let j=0;j<=5;j++){S('path',{d:p.curve(x=>Math.pow(x,j),-1,1),fill:'none',stroke:C.blue,'stroke-width':2,opacity:1-j*0.13},p.g);
    const t=S('text',{x:p.ax+p.aw+6,y:p.sy(j===0?1:Math.pow(0.86,j))+(j===0?4:8+j*3),class:'tag'},p.axg);t.textContent=j===0?'1':j===1?'x':'x'+'²³⁴⁵'[j-2]}
};

FIG.terms=function(st){
  let d=2,pp=2;const binom=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
  slider(st,'Variables '+K('d'),1,20,1,d,v=>v,v=>{d=v;draw()});slider(st,'Degree '+K('p'),1,8,1,pp,v=>v,v=>{pp=v;draw()});
  const svg=Svg(st,600,64,'Bar on a logarithmic scale of the number of terms');S('rect',{x:10,y:16,width:580,height:18,fill:'#1c1c1c'},svg);const bar=S('rect',{x:10,y:16,height:18,fill:C.blue},svg);
  [0,2,4,6].forEach(e=>{const x=10+580*e/6.5;S('line',{x1:x,x2:x,y1:34,y2:40,stroke:'#555'},svg);const t=S('text',{x,y:56,'text-anchor':e===0?'start':'middle'},svg);t.textContent=e===0?'1':'10'+['','²','⁴','⁶'][e/2]});
  const res=out(st);res.style.minHeight='1.7em';
  function draw(){const n=binom(d+pp,pp);bar.setAttribute('width',580*Math.min(1,Math.log10(n)/6.5));res.innerHTML=`With ${d} variable${d===1?'':'s'} and degree ${pp}: <span style="color:${C.blue}">${big(n)}</span> basis functions, and as many weights to estimate.`}
  draw();
};

FIG.pwbasis=function(st){
  const c=0.5,F=[[x=>1,'\\Ph_1=1'],[x=>x<=c?x:0,'\\Ph_2=\\Xs\\cdot\\mathbb 1(\\Xs\\le c)'],[x=>x>c?x:0,'\\Ph_3=\\Xs\\cdot\\mathbb 1(\\Xs>c)'],[x=>x>c?1:0,'\\Ph_4=\\mathbb 1(\\Xs>c)']];
  const q=H('div',{class:'quad'},st);
  F.forEach(f=>{const d=H('div',null,q),p=Plot(d,{W:200,H:150,m:[8,8,8,8],xr:[0,1],yr:[-0.15,1.2],label:'Piecewise basis function'});
    S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);S('line',{x1:p.sx(c),x2:p.sx(c),y1:p.ay,y2:p.ay+p.ah,stroke:'#555','stroke-dasharray':'3 4'},p.bg);
    S('path',{d:p.curve(f[0],0,c-1e-6,60)+p.curve(f[0],c+1e-6,1,60),fill:'none',stroke:C.blue,'stroke-width':2.5},p.g);cap(d,K(f[1]))});
};

FIG.rbf1=function(st){
  let bw=0.08;const mus=[0.1,0.3,0.5,0.7,0.9];
  slider(st,'Bandwidth '+K('\\Bw'),0.02,0.4,0.01,bw,v=>nf(v,2),v=>{bw=v;draw()});
  const p=Plot(st,{W:600,H:260,m:[40,10,12,42],xr:[0,1],yr:[0,1.15],label:'Five Gaussian radial functions'});p.axes([0,0.1,0.3,0.5,0.7,0.9,1],[0,0.5,1],'x');
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';mus.forEach((mu,j)=>{S('path',{d:p.curve(x=>Math.exp(-(x-mu)*(x-mu)/(2*bw*bw)),0,1,300),fill:'none',stroke:C.blue,'stroke-width':j===2?2.8:1.6,opacity:j===2?1:.6},g);S('line',{x1:p.sx(mu),x2:p.sx(mu),y1:p.sy(0),y2:p.sy(0)-7,stroke:'#fff','stroke-width':2},g)});
    const ov=Math.exp(-(0.1*0.1)/(2*bw*bw));res.innerHTML=`Halfway between two neighbouring centres each function is worth ${nf(ov,2)}: `+(ov<0.1?'the functions barely touch, each one sees only the data around its own centre.':ov<0.75?'the functions overlap just enough to join up smoothly.':'the functions are almost indistinguishable: many bases, little flexibility.')}
  draw();
};

/* tre gradi sugli stessi dati */
FIG.fit3=function(st){
  const r=rng(27*13+10),[xs,ys]=sample(r,10,0.4),[xt,yt]=sample(r,400,0.4),tri=H('div',{class:'trio'},st);
  [[1,'Underfitting'],[2,'Just right'],[7,'Overfitting']].forEach(a=>{const d=H('div',null,tri),fn=polyFit(xs,ys,a[0],0,1),p=Plot(d,{W:230,H:190,m:[8,8,8,8],xr:[0,1],yr:[-1.8,5.2],label:a[1]});
    S('path',{d:p.curve(F4,0,1),fill:'none',stroke:'#fff','stroke-dasharray':'4 4',opacity:.6},p.g);S('path',{d:p.curve(fn,0,1,300),fill:'none',stroke:C.yellow,'stroke-width':2.2},p.g);
    for(let i=0;i<12;i++)S('circle',{cx:p.sx(xt[i*33+7]),cy:p.sy(yt[i*33+7]),r:3,fill:'none',stroke:'#c9c9c9'},p.g);xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(ys[i]),r:3.6,fill:'#fff'},p.g));
    cap(d,`<b>${a[1]}</b> · degree ${a[0]}<br>training ${nf(mse(fn,xs,ys),2)} · test <span style="color:${C.red}">${nf(mse(fn,xt,yt),2)}</span>`)});
};

/* il modello medio si costruisce un dataset alla volta */
FIG.avg=function(st){
  const deg=5,NF=60,r=rng(4242),G=60,gx=Array.from({length:G},(_,i)=>i/(G-1)),fits=[];for(let k=0;k<NF;k++){const [xs,ys]=sample(r,10,0.4),fn=polyFit(xs,ys,deg,0,1);fits.push(gx.map(fn))}
  legend(st,[[C.yellow,'one dataset, one model','','opacity:.45;height:2px'],[C.yellow,'average of the models seen so far'],['#fff','true '+K('\\Ff'),'','height:2px']]);
  const p=Plot(st,{W:600,H:400,m:[40,10,12,42],xr:[0,1],yr:[-1.8,5.2],label:'The models pile up and their average settles'});p.axes([0,0.2,0.4,0.6,0.8,1],[-1,0,1,2,3,4,5],'x','y');
  const g=S('g',null,p.g),res=out(st);res.style.cssText='min-height:6.7em!important';
  function draw(pf){g.textContent='';const k=Math.max(1,Math.min(NF,Math.floor(pf))),fq=k<NF?clamp(pf-k,0,1):0,mk=n=>gx.map((_,j)=>{let s=0;for(let a=0;a<n;a++)s+=fits[a][j];return s/n}),m1=mk(k),m2=fq>0?mk(k+1):m1,mean=m1.map((v,j)=>v+(m2[j]-v)*fq);
    for(let a=0;a<k;a++)S('path',{d:p.poly(gx.map((x,j)=>[x,fits[a][j]])),fill:'none',stroke:C.yellow,'stroke-width':1,opacity:a===k-1?.22+.68*(1-fq):.22},g);
    if(fq>0)S('path',{d:p.poly(gx.map((x,j)=>[x,fits[k][j]])),fill:'none',stroke:C.yellow,'stroke-width':1.6,opacity:.9*fq},g);
    S('path',{d:p.curve(F4,0,1),fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 5'},g);S('path',{d:p.poly(gx.map((x,j)=>[x,mean[j]])),fill:'none',stroke:C.yellow,'stroke-width':3.2},g);
    let d2=0;gx.forEach((x,j)=>d2+=(mean[j]-F4(x))**2);d2/=G;
    res.innerHTML=`${k} dataset${k===1?'':'s'}, ${k} polynomial${k===1?'':'s'} of degree ${deg}. Mean squared distance between their average and the truth: ${nf(d2,3)}.<br>`+(k<4?'With few models the average is still just any curve.':k<25?'The wiggles of one model are cancelled by those of the others.':'The average has settled on the parabola: it is '+K('\\Fb')+', and shows that the bias of this model is almost zero.')}
  player(st,NF,2.5,draw);
};

/* bias e varianza in un solo punto */
FIG.pointwise=function(st){
  let deg=5,x0=0.9;const NF=80;
  slider(st,'Degree of the polynomial',1,7,1,deg,v=>v,v=>{deg=v;fit();draw()});
  legend(st,[[C.yellow,K('\\Fh_S(\\Xs)')+' for 80 datasets','dot','opacity:.6'],[C.yellow,K('\\Fb(\\Xs)')],['#fff',K('\\Ff(\\Xs)')],[C.pink,'bias']]);
  const p=Plot(st,{W:600,H:400,m:[40,10,12,42],xr:[0,1],yr:[-1.8,5.2],label:'Predictions of many models at the same point'});p.axes([0,0.2,0.4,0.6,0.8,1],[-1,0,1,2,3,4,5],'x','y');
  const g=S('g',null,p.g),res=out(st);let fns=[];
  function fit(){const r=rng(900+deg);fns=[];for(let k=0;k<NF;k++){const [xs,ys]=sample(r,10,0.4);fns.push(polyFit(xs,ys,deg,0,1))}}
  function draw(){g.textContent='';fns.slice(0,25).forEach(fn=>S('path',{d:p.curve(fn,0,1,120),fill:'none',stroke:C.yellow,'stroke-width':1,opacity:.16},g));
    S('path',{d:p.curve(F4,0,1),fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 5'},g);
    const v=fns.map(fn=>fn(x0)),mu=v.reduce((s,a)=>s+a,0)/NF,vr=v.reduce((s,a)=>s+(a-mu)**2,0)/NF,X=p.sx(x0);
    S('line',{x1:X,x2:X,y1:p.ay,y2:p.ay+p.ah,stroke:'#666'},g);v.forEach(a=>S('circle',{cx:X,cy:p.sy(a),r:3.2,fill:C.yellow,opacity:.55},g));
    S('line',{x1:X+9,x2:X+9,y1:p.sy(mu),y2:p.sy(F4(x0)),stroke:C.pink,'stroke-width':4},g);
    S('line',{x1:X-12,x2:X+12,y1:p.sy(mu),y2:p.sy(mu),stroke:C.yellow,'stroke-width':3.5},g);S('line',{x1:X-12,x2:X+12,y1:p.sy(F4(x0)),y2:p.sy(F4(x0)),stroke:'#fff','stroke-width':3.5},g);
    res.innerHTML=`At ${K('\\Xs='+kn(x0,2))}: ${K('\\text{bias}^2='+kn((mu-F4(x0))**2,3))}, ${K('\\text{variance}='+kn(vr,3))}.<br>Drag the line: with the high degree the variance is larger at the edges; with degree 1 the bias changes from point to point.`}
  drag(p,p.svg,x=>{x0=Math.round(clamp(x,0.02,0.98)*50)/50;draw()});fit();draw();
};

/* curve di apprendimento: errore atteso al crescere dei dati */
FIG.learn=function(st){
  const NS=[8,10,14,20,30,50,100,200],sd=0.4,G=40,gx=Array.from({length:G},(_,i)=>(i+.5)/G);
  function ex(deg,N){const r=rng(31*deg+N);let s=0;const Mm=300;for(let k=0;k<Mm;k++){const [xs,ys]=sample(r,N,sd),fn=polyFit(xs,ys,deg,0,1);gx.forEach(x=>{s+=(fn(x)-F4(x))**2})}return s/(Mm*G)+sd*sd}
  const A=NS.map(N=>ex(1,N)),B=NS.map(N=>ex(6,N));
  legend(st,[[C.blue,'simple model (degree 1)'],[C.yellow,'complex model (degree 6)'],[C.purple,'irreducible error']]);
  const lx=n=>Math.log10(n),p=Plot(st,{W:600,H:330,m:[44,10,14,42],xr:[lx(7),lx(220)],yr:[0,1.6],label:'Expected test error as the training data grow'});
  p.axes(NS.map(lx),[0,0.5,1,1.5],'training points N','expected test error',v=>Math.round(Math.pow(10,v)));
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(sd*sd),y2:p.sy(sd*sd),stroke:C.purple,'stroke-width':2,'stroke-dasharray':'5 4'},p.g);
  [[A,C.blue],[B,C.yellow]].forEach(a=>{S('path',{d:p.poly(a[0].map((v,i)=>[lx(NS[i]),Math.min(v,20)])),fill:'none',stroke:a[1],'stroke-width':2.5},p.g);a[0].forEach((v,i)=>S('circle',{cx:p.sx(lx(NS[i])),cy:p.sy(Math.min(v,20)),r:3.5,fill:a[1]},p.g))});
  const res=out(st);const cross=NS.find((n,i)=>B[i]<A[i]);
  res.innerHTML=`With ${NS[0]} points the complex model has error ${nf(B[0],2)}, the simple one ${nf(A[0],2)}. From ${cross} points up the complex one is the best, and with 200 it reaches ${nf(B[7],2)}: almost only irreducible error.<br>The simple model stops at ${nf(A[7],2)}: more data do not remove its bias.`;
};

/* double descent: schema qualitativo */
FIG.dd=function(st){
  const p=Plot(st,{W:600,H:300,m:[14,10,14,40],xr:[0,10],yr:[0,3],label:'Qualitative sketch of double descent'});
  S('line',{x1:p.ax,y1:p.ay+p.ah,x2:p.ax+p.aw,y2:p.ay+p.ah,stroke:'#555'},p.axg);S('line',{x1:p.ax,y1:p.ay,x2:p.ax,y2:p.ay+p.ah,stroke:'#555'},p.axg);
  const f=x=>x<5?0.9+1.3*Math.pow((x-2.2)/2.8,2)+ (x>3.6?1.1*Math.pow((x-3.6)/1.4,3):0):0.55+2.75*Math.exp(-(x-5)*1.1);
  S('path',{d:p.curve(f,0.2,9.8,400),fill:'none',stroke:C.red,'stroke-width':2.8},p.g);
  S('line',{x1:p.sx(5),x2:p.sx(5),y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-dasharray':'4 4'},p.g);
  const T=(x,y,t,an)=>{const e=S('text',{x:p.sx(x),y,class:'tag','text-anchor':an||'middle'},p.axg);e.textContent=t};
  T(2.5,p.H-12,'classical regime (d < N)');T(7.5,p.H-12,'over-parametrized regime (d ≫ N)');T(5.15,p.ay+p.ah-12,'d ≈ N','start');T(0.3,p.ay+14,'test error','start');
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,polyFit,mse,Svg,proj3,wire,heat,arrow,cap}=M;

/* il costo è la media dei costi dei singoli esempi */
FIG.permean=function(st){
  const r=rng(15),D=[];for(let i=0;i<8;i++){const x=0.5+i*0.5+0.2*(r()-.5);D.push([x,0.6+0.8*x+0.45*r.n()])}let w=0.4;
  slider(st,'Parameter '+K('\\Ws')+' (slope)',0,1.6,0.02,w,v=>nf(v,2),v=>{w=v;draw()});
  const duo=H('div',{class:'duo'},st);
  const p=Plot(duo,{W:420,H:320,m:[36,10,10,42],xr:[0,4.6],yr:[0,5],label:'Data, model and errors'});p.axes([0,1,2,3,4],[0,2,4],'x','y');
  const q=Plot(duo,{W:420,H:320,m:[40,10,10,42],xr:[0.3,8.7],yr:[0,4],label:'Cost of each example and their mean'});q.axes([1,2,3,4,5,6,7,8],[0,1,2,3,4],'example i','cost');
  const g=S('g',null,p.g),gq=S('g',null,q.g),res=out(st);
  function draw(){g.textContent='';gq.textContent='';const f=x=>0.6+w*x;let s=0;
    D.forEach((d,i)=>{const e=d[1]-f(d[0]);s+=e*e;S('line',{x1:p.sx(d[0]),x2:p.sx(d[0]),y1:p.sy(d[1]),y2:p.sy(f(d[0])),stroke:C.pink,'stroke-width':2.5},g);
      S('rect',{x:q.sx(i+1)-13,y:q.sy(Math.min(e*e,4)),width:26,height:Math.max(0.5,q.sy(0)-q.sy(Math.min(e*e,4))),fill:C.pink,opacity:.8},gq)});
    S('line',{x1:p.sx(0),y1:p.sy(f(0)),x2:p.sx(4.6),y2:p.sy(f(4.6)),stroke:C.yellow,'stroke-width':2.5},g);D.forEach(d=>S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:4.5,fill:C.green},g));
    const L=s/D.length;S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(Math.min(L,4)),y2:q.sy(Math.min(L,4)),stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 4'},gq);
    res.innerHTML=`Each bar is ${K('\\cl(e_i)=e_i^2')} for one example; the dashed line is their mean, ${K('\\cL(\\Ws)='+kn(L,3))}.`}
  draw();
};

/* i quattro tipi di vincolo dell'elenco */
FIG.csets=function(st){
  const q=H('div',{class:'quad'},st),at={fill:'rgba(109,185,244,.28)',stroke:C.blue,'stroke-width':1.5};
  [['Non-negativity',p=>S('rect',Object.assign({x:p.sx(0),y:p.sy(3),width:p.sx(3)-p.sx(0),height:p.sy(0)-p.sy(3)},at),p.g)],
   ['Bounded norm',p=>S('circle',Object.assign({cx:p.sx(0),cy:p.sy(0),r:p.sx(1.3)-p.sx(0)},at),p.g)],
   ['Simplex',p=>S('line',{x1:p.sx(1.5),y1:p.sy(0),x2:p.sx(0),y2:p.sy(1.5),stroke:C.blue,'stroke-width':5,'stroke-linecap':'round'},p.g)],
   ['Box',p=>S('rect',Object.assign({x:p.sx(-1.2),y:p.sy(1.4),width:p.sx(1.6)-p.sx(-1.2),height:p.sy(-0.8)-p.sy(1.4)},at),p.g)]].forEach(a=>{const d=H('div',null,q),p=Plot(d,{W:200,H:200,m:[6,6,6,6],xr:[-2,2],yr:[-2,2],label:a[0]});
    S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#555'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#555'},p.bg);a[1](p);cap(d,'<b>'+a[0]+'</b>')});
};

/* prodotto di densità contro somma di logaritmi */
FIG.logsum=function(st){
  const r=rng(77),NM=1500,lp=[];for(let i=0;i<NM;i++){const e=r.n();lp.push(-0.5*Math.log(2*Math.PI)-e*e/2)}let ln=2.9;
  slider(st,'Number of data points '+K('N'),1,Math.log10(NM),0.01,ln,v=>big(Math.round(Math.pow(10,v))),v=>{ln=v;draw()});
  legend(st,[[C.purple,K('\\log_{10}')+' of the product of the densities'],['#fff','below this threshold the computer writes 0']]);
  const p=Plot(st,{W:600,H:300,m:[52,10,26,42],xr:[0,NM],yr:[-700,20],label:'Logarithm of the product of the densities as the data grow'});p.axes([0,500,1000,1500],[0,-200,-400,-600],'number of data points','log₁₀ of the product',null,v=>String(v).replace('-','−'));
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(-323.3),y2:p.sy(-323.3),stroke:'#fff','stroke-dasharray':'6 4'},p.g);
  const cum=[0];lp.forEach(v=>cum.push(cum[cum.length-1]+v));
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const N=Math.round(Math.pow(10,ln));const pts=[];for(let k=0;k<=N;k+=Math.max(1,Math.floor(N/200)))pts.push([k,cum[k]/Math.LN10]);pts.push([N,cum[N]/Math.LN10]);
    S('path',{d:p.poly(pts),fill:'none',stroke:C.purple,'stroke-width':2.5},g);S('circle',{cx:p.sx(N),cy:p.sy(cum[N]/Math.LN10),r:5,fill:C.purple},g);
    let prod=1;for(let k=0;k<N;k++)prod*=Math.exp(lp[k]);
    res.innerHTML=`With ${big(N)} data points: product of the densities computed by the computer = <b>${prod===0?'<span class="ko">0</span>':K(prod.toExponential(2).replace('.',window.__ML.DECT).replace(/e([+-]?\d+)/,'\\cdot10^{$1}'))}</b>; sum of the logarithms = <b>${nf(cum[N],1)}</b>.<br>`+(prod===0?'The product has become too small to be represented, and every comparison between models is lost. The sum of the logarithms is still an ordinary number.':'Every factor is less than 1, so the product shrinks with each extra data point.')}
  draw();
};

/* i tre pezzi dell'errore, per tre gradi */
FIG.stack3=function(st){
  const F4=x=>12*(x-0.4)*(x-0.4)-0.3,sd=0.4,G=40,gx=Array.from({length:G},(_,i)=>(i+.5)/G);
  function mc(deg){const r=rng(500+deg),Mm=500,sum=new Float64Array(G),sq=new Float64Array(G);for(let k=0;k<Mm;k++){const xs=[],ys=[];for(let i=0;i<10;i++){const x=(i+r())/10;xs.push(x);ys.push(F4(x)+sd*r.n())}const fn=polyFit(xs,ys,deg,0,1);gx.forEach((x,j)=>{const v=fn(x);sum[j]+=v;sq[j]+=v*v})}
    let b=0,v=0;gx.forEach((x,j)=>{const mu=sum[j]/Mm;b+=(mu-F4(x))**2;v+=sq[j]/Mm-mu*mu});return [b/G,v/G]}
  legend(st,[[C.blue,'bias²'],[C.teal,'variance'],[C.purple,'irreducible error']]);
  const wrap=H('div',{class:'bars',style:'max-width:38rem'},st);let h='';
  [1,2,5].forEach(d=>{const [b,v]=mc(d),tot=b+v+sd*sd,sc=100/1.1;h+=`<span>Degree ${d}</span><div class="bar" style="display:flex"><i style="width:${b*sc}%;background:${C.blue}"></i><i style="width:${v*sc}%;background:${C.teal}"></i><i style="width:${sd*sd*sc}%;background:${C.purple}"></i></div><span>${nf(tot,2)}</span>`});
  wrap.innerHTML=h;
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,Svg,proj3,wire,arrow,cap}=M;

/* iris: dalle quattro misure alla specie (righe della tabella delle slide) */
FIG.iris=function(st){
  const R=[[4.3,3.0,1.1,0.1,'setosa'],[5.0,3.3,1.4,0.2,'setosa'],[7.7,3.8,6.7,2.2,'virginica'],[5.5,2.5,4.0,1.3,'versicolor']];
  const W=600,Hh=330,svg=Svg(st,W,Hh,'A stylized iris flower with the four measurements and the species'),g=S('g',null,svg),res=out(st);res.style.minHeight='1.7em';
  const cx=175,cy=168,sc=17,SEG=24,N=SEG*3;
  const leaf=(ang,len,wid,fill,op)=>{const a=ang*Math.PI/180,L=len*sc,Wd=wid*sc/2,ux=Math.cos(a),uy=-Math.sin(a),px=-uy,py=ux;
    const P=(t,s)=>[(cx+ux*L*t+px*Wd*s).toFixed(1),(cy+uy*L*t+py*Wd*s).toFixed(1)].join(' ');
    S('path',{d:`M${cx} ${cy}C${P(.25,1.25)} ${P(.8,1.1)} ${P(1,0)}C${P(.8,-1.1)} ${P(.25,-1.25)} ${cx} ${cy}Z`,fill,opacity:op,stroke:'#000','stroke-width':1},g)};
  function dim(ang,len,off,label){const a=ang*Math.PI/180,ux=Math.cos(a),uy=-Math.sin(a),px=-uy,py=ux,x1=cx+px*off,y1=cy+py*off,x2=x1+ux*len*sc,y2=y1+uy*len*sc;
    S('line',{x1,y1,x2,y2,stroke:C.blue,'stroke-width':1.5},g);[[x1,y1],[x2,y2]].forEach(q=>S('line',{x1:q[0]-px*4,y1:q[1]-py*4,x2:q[0]+px*4,y2:q[1]+py*4,stroke:C.blue,'stroke-width':1.5},g))}
  function draw(i){g.textContent='';const k=Math.min(2,Math.floor(i/SEG)),t0=clamp((i-k*SEG-10)/14,0,1),t=i>=N?1:t0*t0*(3-2*t0),a=R[k],b=R[Math.min(3,k+1)],v=[0,1,2,3].map(j=>a[j]+(b[j]-a[j])*t),cur=t<0.5?a:b;
    [90,210,330].forEach(an=>leaf(an,v[0],v[1],'#7745b5',.95));[30,150,270].forEach(an=>leaf(an,v[2],v[3],'#CAA3E8',.95));S('circle',{cx,cy,r:5,fill:C.yellow},g);
    dim(90,v[0],-v[1]*sc/2-10,'');dim(30,v[2],v[3]*sc/2+8,'');
    const X=370,rows=[['sepal length',v[0]],['sepal width',v[1]],['petal length',v[2]],['petal width',v[3]]];
    rows.forEach((r,j)=>{const y=70+j*34,e=S('text',{x:X,y,class:'tag'},g);e.textContent=r[0];const n=S('text',{x:W-16,y,'text-anchor':'end',style:`fill:${C.blue};font-size:17px`},g);n.textContent=nf(r[1],1)+' cm'});
    S('line',{x1:X,x2:W-16,y1:210,y2:210,stroke:'#444'},g);const e=S('text',{x:X,y:244,class:'tag'},g);e.textContent='species';
    const sp=S('text',{x:W-16,y:244,'text-anchor':'end',style:`fill:${C.green};font-size:19px;font-style:italic`,opacity:Math.abs(t-.5)*2},g);sp.textContent=cur[4];
    const l1=S('text',{x:cx,y:22,'text-anchor':'middle',style:'fill:#7745b5;font-size:14px'},g);l1.textContent='sepals (dark)';const l2=S('text',{x:cx,y:Hh-8,'text-anchor':'middle',style:'fill:#CAA3E8;font-size:14px'},g);l2.textContent='petals (light)';
    res.innerHTML=`Row ${Math.min(4,Math.floor((i+7)/SEG)+1)} of the table: four numbers in, one category out.`}
  player(st,N,6,draw);
};

/* dalle features scritte a mano all'apprendimento end-to-end */
FIG.pipes=function(st){
  const W=600,Hh=210,svg=Svg(st,W,Hh,'Diagram: hand-crafted features and a learned classifier, or everything learned'),g=S('g',null,svg),res=out(st);res.style.minHeight='3.4em';
  const N=40,mix=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')';
  function draw(i){g.textContent='';const t0=clamp((i/N-0.35)/0.4,0,1),t=t0*t0*(3-2*t0),x0=120,x1=470,y0=45,h=110,nb=6;
    const tx=S('text',{x:60,y:104,'text-anchor':'middle',style:'fill:'+C.blue+';font-size:16px'},g);tx.textContent='image';arrow(g,96,100,x0-4,100,'#fff',1.6);
    for(let k=0;k<nb;k++){const bw=(x1-x0)/nb,last=k===nb-1,col=last?C.yellow:mix([90,90,90],[255,255,0],t),gap=last?4:4*t,sh=1-0.07*k;
      S('rect',{x:x0+k*bw+gap/2,y:y0+h*(1-sh)/2,width:bw-gap,height:h*sh,fill:col,opacity:last?1:.55+.45*t},g);
      const lb=S('text',{x:x0+(k+.5)*bw,y:104,'text-anchor':'middle',style:'fill:#000;font-size:15px;font-style:italic',opacity:last?1:clamp((t-0.6)/0.4,0,1)},g);lb.textContent='θ'+(last?(t>.5?'L':''):'₁₂₃₄₅'[k])}
    const f=S('text',{x:x0+(x1-x0)*5/12,y:104,'text-anchor':'middle',style:'fill:#fff;font-size:15px',opacity:clamp(1-t/0.4,0,1)},g);f.textContent='feature extraction, fixed by hand';
    arrow(g,x1+4,100,x1+34,100,'#fff',1.6);const an=S('text',{x:x1+40,y:104,style:'fill:'+C.green+';font-size:16px'},g);an.textContent='cat / dog';
    const bx=x0+(x1-x0)*(5/6)*(1-t);S('path',{d:`M${bx} 170v8H${x1}v-8`,fill:'none',stroke:C.yellow,'stroke-width':1.5},g);
    const lt=S('text',{x:(bx+x1)/2,y:198,'text-anchor':'middle',style:'fill:'+C.yellow+';font-size:15px'},g);lt.textContent=t<.5?'learned part':'everything learned, end to end';
    res.innerHTML=t<.5?'<b>"Good Old Fashioned AI".</b> The features are chosen by a person; only the final classifier is learned from the data. The optimization problem is typically <em>convex</em>: it has a single bottom to find (lesson 2).':'<b>Deep learning.</b> Each layer has its own parameters and everything is learned together (<em>end-to-end</em>). The optimization problem is no longer convex: there are many possible bottoms.'}
  player(st,N,6,draw);
};

/* perché non numerare le categorie */
FIG.enc2=function(st){
  const r=rng(4),mu=[5,1,4],D=[];for(let c=0;c<3;c++)for(let i=0;i<7;i++)D.push([c,mu[c]+0.5*r.n()]);
  const gm=[0,1,2].map(c=>{const v=D.filter(d=>d[0]===c).map(d=>d[1]);return v.reduce((s,x)=>s+x,0)/v.length});
  const w=lstsq(D.map(d=>[1,d[0]+1]),D.map(d=>d[1])),lin=c=>w[0]+w[1]*(c+1);
  const duo=H('div',{class:'duo'},st),nm=['a','b','c'];
  [['Integers: a = 1, b = 2, c = 3',lin],['One position per category',c=>gm[c]]].forEach((a,k)=>{const d=H('div',null,duo),p=Plot(d,{W:420,H:300,m:[36,10,10,30],xr:[0.4,3.6],yr:[-0.5,6.5],label:a[0]});
    p.axes([1,2,3],[0,2,4,6],null,'response',v=>nm[v-1]);
    if(k===0)S('line',{x1:p.sx(0.5),y1:p.sy(w[0]+w[1]*0.5),x2:p.sx(3.5),y2:p.sy(w[0]+w[1]*3.5),stroke:C.yellow,'stroke-width':2.5},p.g);
    D.forEach((q,i)=>S('circle',{cx:p.sx(q[0]+1)+((i%7)-3)*5,cy:p.sy(q[1]),r:3.5,fill:C.green,opacity:.8},p.g));
    [0,1,2].forEach(c=>S('line',{x1:p.sx(c+1)-26,x2:p.sx(c+1)+26,y1:p.sy(a[1](c)),y2:p.sy(a[1](c)),stroke:C.yellow,'stroke-width':4},p.g));
    const m=D.reduce((s,q)=>s+Math.abs(q[1]-a[1](q[0])),0)/D.length;cap(d,`<b>${a[0]}</b><br>on average the model is off by ${nf(m,2)}`)});
};

/* le due codifiche, fianco a fianco */
FIG.encode=function(st){
  let cat=0;const nm=['a','b','c'];
  const lab=H('div',{class:'ctl'},st);H('span',{class:'ctl-l'},lab,'Choose the category of '+K('x'));
  buttons(lab,nm.map(n=>'"'+n+'"'),cat,i=>{cat=i;draw()});
  const duo=H('div',{class:'duo panels'},st),A=H('div',{class:'panel'},duo),B=H('div',{class:'panel'},duo);
  function vec(v,heads){return '<div class="vrow">'+v.map((x,j)=>`<div class="vcell${x?' on':''}"><small>${heads[j]}</small>${x}</div>`).join('')+'</div>'}
  function draw(){const oh=[0,1,2].map(j=>j===cat?1:0),du=[0,1].map(j=>j===cat?1:0);
    A.innerHTML='<div class="ptitle">One-hot encoding</div>'+vec(oh,['is it a?','is it b?','is it c?'])+'<div class="sub">three positions, exactly one 1</div>';
    B.innerHTML='<div class="ptitle">Dummy encoding</div>'+vec(du,['is it a?','is it b?'])+`<div class="sub">two positions; "c" is the reference${cat===2?': <b>all zeros</b>':''}</div>`}
  draw();
};

/* la ridondanza della one-hot con l'intercetta */
FIG.redund=function(st){
  let t=0;const mu=[5,1,4],nm=['a','b','c'];
  slider(st,'Intercept',-2,6,0.5,t,v=>nf(v,1),v=>{t=v;draw()});
  legend(st,[['#fff','intercept'],[C.yellow,'weight of the category'],[C.green,'prediction','dot']]);
  const p=Plot(st,{W:600,H:300,m:[40,10,12,30],xr:[0.4,3.6],yr:[-2.5,6.8],label:'Intercept plus a weight for each category'});p.axes([1,2,3],[-2,0,2,4,6],null,null,v=>nm[v-1]);
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#555'},p.bg);
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';mu.forEach((m,c)=>{const X=p.sx(c+1);
      arrow(g,X-16,p.sy(0),X-16,p.sy(t)+(t===0?0:0),'#fff',3);arrow(g,X+16,p.sy(t),X+16,p.sy(m),C.yellow,3);
      S('line',{x1:X-30,x2:X+30,y1:p.sy(t),y2:p.sy(t),stroke:'#777','stroke-dasharray':'3 4'},g);S('circle',{cx:X+16,cy:p.sy(m),r:6,fill:C.green},g)});
    res.innerHTML=`Intercept ${nf(t,1)}, weights (${mu.map(m=>nf(m-t,1)).join(', ')}): the predictions stay <span style="color:${C.green}">5, 1, 4</span>.<br>`+(t===4?'<span class="ok">With the intercept at 4 the weight of "c" is zero: this is exactly the dummy encoding with "c" as the reference.</span>':'Any value of the intercept will do: the data cannot choose one.')}
  draw();
};

/* un paesaggio non convesso */
FIG.landscape=function(st){
  const svg=Svg(st,600,330,'Surface with many peaks and hollows'),g=S('g',null,svg);
  const f=(x,y)=>0.35*(x*x+y*y)*0.25+0.55*Math.sin(2.1*x+0.5)*Math.cos(1.7*y)+0.35*Math.sin(3.3*y+x)+0.25*Math.cos(4*x-1.3*y);
  const P=proj3(-0.65,0.62,300,150,62,[0,0,0.4]);wire(g,P,f,[-3,3],[-3,3],22,C.blue,.6);
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,clamp,Plot,drag,slider,player,out,legend,arrow,cap}=M;
const ez=t=>t*t*(3-2*t);
/* piano con la stessa scala sui due assi e curve di livello di a·w1² + b·w2² */
function plane(host,o){const W=o.W||600,Hh=o.H||400,m=[10,10,10,10],aw=W-20,ah=Hh-20,sp=(o.xr[1]-o.xr[0])*ah/aw,p=Plot(host,{W,H:Hh,m,xr:o.xr,yr:[o.yc-sp/2,o.yc+sp/2],label:o.label}),u=aw/(o.xr[1]-o.xr[0]);
  for(let i=1;i<=(o.n||14);i++){const c=(o.k||0.5)*i*i;S('ellipse',{cx:p.sx(0),cy:p.sy(0),rx:Math.sqrt(c/o.a)*u,ry:Math.sqrt(c/o.b)*u,fill:'none',stroke:C.blue,opacity:.65},p.bg)}
  S('circle',{cx:p.sx(0),cy:p.sy(0),r:4,fill:C.pink},p.bg);S('rect',{x:p.ax+.5,y:p.ay+.5,width:aw-1,height:ah-1,fill:'none',stroke:'#333'},p.top);p.u=u;return p}
const lab=(g,x,y,t,c,an)=>{const e=S('text',{x,y,'text-anchor':an||'middle'},g);e.style.fill=c||'#ddd';e.style.fontSize='14px';e.textContent=t;return e};

/* ---------- minimo locale e minimo globale ---------- */
FIG.locglob=function(st){
  const f=x=>0.15*x*x*x*x-0.9*x*x+0.35*x+2.5,MIN=[];for(let x=-2.9;x<2.9;x+=0.001)if(f(x)<f(x-0.001)&&f(x)<f(x+0.001))MIN.push(x);
  const gmin=MIN.reduce((a,b)=>f(a)<f(b)?a:b);let x0=MIN.find(x=>x!==gmin),r=0.8;
  slider(st,'Width of the neighbourhood',0.2,3,0.05,r,v=>nf(v,2),v=>{r=v;draw()});
  const p=Plot(st,{W:600,H:320,m:[14,12,14,36],xr:[-3,3],yr:[0,4.8],label:'A curve with two hollows and a draggable point'});p.axes([-3,-2,-1,0,1,2,3],null,'value of the parameter');
  const band=S('rect',{y:p.ay,height:p.ah,fill:'rgba(255,255,0,.10)',stroke:'rgba(255,255,0,.35)'},p.g);S('path',{d:p.curve(f,-3,3,400),fill:'none',stroke:C.pink,'stroke-width':2.6},p.g);
  const low=S('circle',{r:6,fill:C.red,stroke:'#000'},p.g),pt=S('circle',{r:9,fill:C.yellow,stroke:'#000','stroke-width':2,class:'hd'},p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){const a=Math.max(-3,x0-r),b=Math.min(3,x0+r);band.setAttribute('x',p.sx(a));band.setAttribute('width',p.sx(b)-p.sx(a));pt.setAttribute('cx',p.sx(x0));pt.setAttribute('cy',p.sy(f(x0)));
    let bx=x0;for(let x=a;x<=b;x+=0.002)if(f(x)<f(bx))bx=x;const isLow=f(bx)>f(x0)-0.004,isG=Math.abs(x0-gmin)<1e-6;low.setAttribute('opacity',isLow?0:1);low.setAttribute('cx',p.sx(bx));low.setAttribute('cy',p.sy(f(bx)));
    res.innerHTML=isLow?(isG?'<span class="ok">In the yellow neighbourhood no point is lower, and this stays true however much you widen it: it is the global minimum.</span>':'<span class="ok">In the yellow neighbourhood no point is lower: it is a local minimum.</span> Widen the neighbourhood and see whether it stays true.')
      :'<span class="ko">In the yellow neighbourhood there is a lower point</span> (in red): '+(MIN.some(m=>Math.abs(m-x0)<1e-6)?'this minimum is only local, not global.':'there is no minimum here.')}
  drag(p,p.svg,(x)=>{x0=clamp(x,-2.9,2.9);const s=MIN.find(m=>Math.abs(m-x0)<0.09);if(s!=null)x0=s;draw()});draw();
};

/* ---------- la derivata come effetto di una piccola spinta ---------- */
FIG.nudge1=function(st){
  const f=w=>(w-2.5)*(w-2.5)+1.25,d=w=>2*(w-2.5);let w0=1,h=0.8;
  slider(st,'Shift of '+K('\\Ws'),0.02,1,0.02,h,v=>nf(v,2),v=>{h=v;draw()});
  legend(st,[[C.yellow,'shift of the parameter'],[C.pink,'change in the cost'],[C.teal,'tangent line: the slope']]);
  const p=Plot(st,{W:600,H:340,m:[40,12,14,40],xr:[0,5],yr:[0,8],label:'The cost of the constant model and the effect of a small shift'});p.axes([0,1,2,3,4,5],[0,2,4,6,8],'parameter w','cost');
  S('path',{d:p.curve(f,0,5,300),fill:'none',stroke:'#bbb','stroke-width':2.2},p.g);
  const tan=S('line',{stroke:C.teal,'stroke-width':2.2},p.g),hs=S('line',{stroke:C.yellow,'stroke-width':4},p.g),vs=S('line',{stroke:C.pink,'stroke-width':4},p.g),q=S('circle',{r:5,fill:'#fff'},p.g),pt=S('circle',{r:9,fill:C.yellow,stroke:'#000','stroke-width':2,class:'hd'},p.g),res=out(st);res.style.minHeight='5em';
  function draw(){const y0=f(w0),w1=w0+h,y1=f(w1),s=d(w0);pt.setAttribute('cx',p.sx(w0));pt.setAttribute('cy',p.sy(y0));
    hs.setAttribute('x1',p.sx(w0));hs.setAttribute('x2',p.sx(w1));hs.setAttribute('y1',p.sy(y0));hs.setAttribute('y2',p.sy(y0));vs.setAttribute('x1',p.sx(w1));vs.setAttribute('x2',p.sx(w1));vs.setAttribute('y1',p.sy(y0));vs.setAttribute('y2',p.sy(y1));q.setAttribute('cx',p.sx(w1));q.setAttribute('cy',p.sy(y1));
    tan.setAttribute('x1',p.sx(w0-1.6));tan.setAttribute('x2',p.sx(w0+1.6));tan.setAttribute('y1',p.sy(y0-1.6*s));tan.setAttribute('y2',p.sy(y0+1.6*s));
    const dy=y1-y0;res.innerHTML=`Shifting ${K('\\Ws')} by ${nf(h,2)} changes the cost by <b>${nf(dy,2)}</b>: ${nf(dy/h,2)} per unit of shift. With smaller and smaller shifts this ratio tends to <b>${nf(s,2)}</b>, the slope of the curve at that point.<br>${Math.abs(s)<0.05?'Zero slope: we are at the bottom.':s<0?'Negative slope: moving right the cost goes down.':'Positive slope: moving right the cost goes up.'}`}
  drag(p,p.svg,(x)=>{w0=Math.round(clamp(x,0.2,3.9)*20)/20;draw()});draw();
};

/* ---------- il gradiente: una sensibilità per parametro ---------- */
FIG.gradparts=function(st){
  let w=[1.9,0.9];legend(st,[[C.yellow,'sensitivity to '+K('\\Ws_1')],[C.orange,'sensitivity to '+K('\\Ws_2')],[C.teal,'gradient']]);
  const p=plane(st,{xr:[-1.4,4.4],yc:0.7,a:1,b:2,label:'Contour lines of the cost and gradient at a draggable point'}),g=S('g',null,p.g),res=out(st);res.style.minHeight='5em';
  lab(p.top,p.ax+p.aw-10,p.sy(0)-8,'w₁','#999','end');lab(p.top,p.sx(0)+8,p.ay+18,'w₂','#999','start');S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#333'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#333'},p.bg);
  function draw(){g.textContent='';const gr=[2*w[0],4*w[1]],k=0.22,cx=p.sx(w[0]),cy=p.sy(w[1]),ex=cx+gr[0]*k*p.u,ey=cy-gr[1]*k*p.u;
    S('line',{x1:ex,y1:cy,x2:ex,y2:ey,stroke:C.orange,'stroke-width':1.5,'stroke-dasharray':'4 4'},g);S('line',{x1:cx,y1:ey,x2:ex,y2:ey,stroke:C.yellow,'stroke-width':1.5,'stroke-dasharray':'4 4'},g);
    if(Math.abs(gr[0])>0.15)arrow(g,cx,cy,ex,cy,C.yellow,3);if(Math.abs(gr[1])>0.15)arrow(g,cx,cy,cx,ey,C.orange,3);arrow(g,cx,cy,ex,ey,C.teal,3.5);S('circle',{cx,cy,r:9,fill:'#fff',stroke:'#000','stroke-width':2,class:'hd'},g);
    res.innerHTML=`Shifting only ${K('\\Ws_1')} by 0.1 changes the cost by about ${nf(gr[0]*0.1,2)}; shifting only ${K('\\Ws_2')} by 0.1, by about ${nf(gr[1]*0.1,2)}.<br>The gradient is the arrow that has these two sensitivities as components: <b>(${nf(gr[0],1)}, ${nf(gr[1],1)})</b>. It points where the cost rises fastest.`}
  drag(p,p.svg,(x,y)=>{w=[Math.round(clamp(x,-1.1,3.2)*10)/10,Math.round(clamp(y,-0.9,2.0)*10)/10];draw()});draw();
};

/* ---------- quanto lungo: il costo lungo la direzione opposta al gradiente ---------- */
FIG.steplen=function(st){
  const w0=[1.7,1.0],gr=[3.4,4],f=q=>q[0]*q[0]+2*q[1]*q[1],at=e=>[w0[0]-e*gr[0],w0[1]-e*gr[1]],L0=f(w0);let eta=0.1;
  slider(st,'Step length',0,0.8,0.01,eta,v=>nf(v,2),v=>{eta=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo);
  const p=plane(dl,{W:420,H:330,xr:[-2.6,2.6],yc:-0.4,a:1,b:2,n:10,label:'The step on the contour map'}),g=S('g',null,p.g);
  S('line',{x1:p.sx(at(-0.1)[0]),y1:p.sy(at(-0.1)[1]),x2:p.sx(at(0.85)[0]),y2:p.sy(at(0.85)[1]),stroke:'#666','stroke-dasharray':'4 4'},p.bg);
  const q=Plot(dr,{W:420,H:330,m:[40,12,12,40],xr:[0,0.8],yr:[0,9],label:'The cost as the step length varies'});q.axes([0,0.2,0.4,0.6,0.8],[0,3,6,9],'step length','cost');
  S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(L0),y2:q.sy(L0),stroke:'#888','stroke-dasharray':'5 4'},q.g);lab(q.g,q.sx(0.32),q.sy(L0)-7,'starting cost','#aaa');
  S('path',{d:q.curve(e=>f(at(e)),0,0.8,200),fill:'none',stroke:C.pink,'stroke-width':2.6},q.g);const dq=S('circle',{r:7,fill:C.yellow,stroke:'#000'},q.g);
  cap(dl,'<b>the map</b>: the step goes in the direction opposite to the gradient');cap(dr,'<b>the cost</b> at the point of arrival');const res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const e=at(eta),L=f(e);arrow(g,p.sx(w0[0]),p.sy(w0[1]),p.sx(e[0]),p.sy(e[1]),C.yellow,3);S('circle',{cx:p.sx(w0[0]),cy:p.sy(w0[1]),r:6,fill:'#fff',stroke:'#000'},g);S('circle',{cx:p.sx(e[0]),cy:p.sy(e[1]),r:6,fill:C.yellow,stroke:'#000'},g);
    dq.setAttribute('cx',q.sx(eta));dq.setAttribute('cy',q.sy(L));
    res.innerHTML=`Starting cost ${nf(L0,2)}, after the step <b>${nf(L,2)}</b>. `+(eta===0?'':L<L0-1e-9?(eta<0.25?'<span class="ok">The cost goes down.</span>':'<span class="ok">The cost is still lower than before</span>, but the step has already jumped over the lowest point of the direction.'):'<span class="ko">The step is too long: you end up higher than before.</span>')}
  draw();
};

/* ---------- gradient descent, un passo alla volta ---------- */
FIG.gdsteps=function(st){
  const eta=0.15,f=q=>q[0]*q[0]+2*q[1]*q[1],P=[[3.0,1.6]];for(let t=0;t<9;t++){const w=P[t];P.push([w[0]-eta*2*w[0],w[1]-eta*4*w[1]])}
  legend(st,[[C.teal,'gradient: the steepest ascent'],[C.yellow,'step: the opposite way']]);
  const p=plane(st,{xr:[-1.4,4.4],yc:0.9,a:1,b:2,label:'Gradient descent step by step'}),g=S('g',null,p.g),res=out(st),PER=18,n=P.length-1;
  player(st,n*PER+6,8,pos=>{g.textContent='';const fin=pos>=n*PER,k=Math.min(n-1,Math.floor(pos/PER)),fr=fin?1:pos/PER-k,w=P[k],v=P[k+1],sx=q=>p.sx(q[0]),sy=q=>p.sy(q[1]);
    const d=P.slice(0,k+1);if(d.length>1)S('path',{d:p.poly(d),fill:'none',stroke:'#fff','stroke-width':1.5,opacity:.7},g);d.forEach(q=>S('circle',{cx:sx(q),cy:sy(q),r:3.5,fill:'#fff'},g));
    const a1=ez(clamp(fr/0.3,0,1)),a2=ez(clamp((fr-0.3)/0.3,0,1)),a3=ez(clamp((fr-0.62)/0.38,0,1)),up=[w[0]+(w[0]-v[0]),w[1]+(w[1]-v[1])],cur=[w[0]+(v[0]-w[0])*a3,w[1]+(v[1]-w[1])*a3];
    if(!fin){const gA=S('g',{opacity:a1*(1-a3*0.75)},g);arrow(gA,sx(w),sy(w),sx(w)+(sx(up)-sx(w))*a1,sy(w)+(sy(up)-sy(w))*a1,C.teal,3);
      if(a2>0){const gB=S('g',{opacity:a2},g);arrow(gB,sx(w),sy(w),sx(w)+(sx(v)-sx(w))*a2,sy(w)+(sy(v)-sy(w))*a2,C.yellow,3)}}
    else S('path',{d:p.poly(P),fill:'none',stroke:'#fff','stroke-width':1.5,opacity:.7},g);
    S('circle',{cx:sx(fin?P[n]:cur),cy:sy(fin?P[n]:cur),r:8,fill:C.yellow,stroke:'#000','stroke-width':2},g);
    res.innerHTML=fin?`After ${n} steps the cost has dropped from ${nf(f(P[0]),2)} to <b>${nf(f(P[n]),2)}</b>. The steps shorten by themselves: near the bottom the slope is small.`
      :`<b>Step ${k+1}.</b> ${fr<0.3?'The gradient is computed at the current point.':fr<0.62?'The opposite direction is taken, shortened by the step size (here 0.15).':'We move.'} Cost: ${nf(f(cur),2)}.`});
};

/* ---------- una direzione per volta: perché la valle stretta rallenta ---------- */
FIG.percoord=function(st){
  let eta=0.055;const T=9,X0=[2.6,4.4];
  slider(st,'Step size '+K('\\Et'),0.005,0.12,0.005,eta,v=>nf(v,3),v=>{eta=v;draw()});
  const sv=M.Svg(st,600,300,'The two coordinates of the point, each on its own line, step after step'),g=S('g',null,sv),res=out(st);res.style.minHeight='5em';
  const R=[{t:'steep direction (curvature 20)',c:C.yellow,y:92,lim:3.2,cv:20},{t:'flat direction (curvature 2)',c:C.orange,y:232,lim:5,cv:2}];
  const X=(v,lim)=>300+v/lim*270;
  function draw(){g.textContent='';const msg=[];R.forEach((r,i)=>{const fac=1-eta*r.cv;lab(g,30,r.y-58,r.t,'#ddd','start');S('line',{x1:30,x2:570,y1:r.y,y2:r.y,stroke:'#777'},g);S('line',{x1:X(0,r.lim),x2:X(0,r.lim),y1:r.y-9,y2:r.y+9,stroke:C.pink,'stroke-width':3},g);lab(g,X(0,r.lim),r.y+30,'minimum',C.pink);
      let x=X0[i];for(let t=0;t<T;t++){const nx=x*fac,a=X(clamp(x,-r.lim,r.lim),r.lim),b=X(clamp(nx,-r.lim,r.lim),r.lim),hh=Math.min(42,10+Math.abs(b-a)*0.4);
        S('path',{d:`M${a} ${r.y}Q${(a+b)/2} ${r.y-hh*1.9} ${b} ${r.y}`,fill:'none',stroke:r.c,'stroke-width':1.6,opacity:Math.max(0.25,1-t*0.09)},g);S('circle',{cx:a,cy:r.y,r:t?4:7,fill:t?r.c:'#fff',stroke:'#000'},g);x=nx}
      S('circle',{cx:X(clamp(x,-r.lim,r.lim),r.lim),cy:r.y,r:4,fill:r.c,stroke:'#000'},g);
      msg.push(`${i?'Flat direction':'Steep direction'}: at each step the distance from the minimum is multiplied by <b>${nf(fac,2)}</b>`+(Math.abs(fac)>1+1e-9?' <span class="ko">(it moves away: it diverges)</span>':fac<-1e-9?' (it changes side every time: it bounces)':fac>0.8?' (it gets closer, but slowly)':'')+'.')});
    res.innerHTML=msg.join('<br>')}
  draw();
};
/* ================= formule spiegate nel riquadro ================= */
const FORM=M.FORM={};
const tx=t=>t.replace(/\\\((.+?)\\\)/g,(m,a)=>K(a));
FIG.formula=function(st,o){const sp=FORM[o.id];if(!sp){st.textContent='Formula not available.';return}
  const tex=sp.tex.replace(/⟦(\d+)\|([^⟧]*)⟧/g,(m,k,t)=>`\\htmlClass{fp fp${k}}{${t}}`),box=H('div',{class:'fx'},st,K('\\displaystyle '+tex)),res=out(st),n=sp.parts.length,PER=30,els=sp.parts.map((q,k)=>[...box.querySelectorAll('.fp'+k)]);
  let last=-9;const pl=player(st,(n+2)*PER,8,pos=>{const k=Math.min(n+1,Math.floor(pos/PER))-1;if(k===last)return;last=k;
    els.forEach((a,i)=>a.forEach(e=>{e.classList.toggle('on',i===k);e.classList.toggle('dim',k>=0&&k<n&&i!==k)}));box.classList.toggle('focus',k>=0&&k<n);
    res.innerHTML=k<0?tx(sp.intro):k>=n?tx(sp.ex):`<b>${tx(sp.parts[k].n)}.</b> ${tx(sp.parts[k].e)}`});
  els.forEach((a,i)=>a.forEach(e=>{e.style.cursor='pointer';e.addEventListener('click',()=>pl.seek((i+1)*PER+1))}));
};
const R=String.raw;
FORM.cost={tex:R`⟦0|\cL(\Wv)⟧\;=\;⟦1|\frac1N\sum_{i=1}^{N}⟧\ ⟦2|\cl(e_i)⟧`,intro:'Press play, or tap a piece of the formula to see what it says.',
  parts:[{n:'The cost',e:'A single number that says how bad the parameters \\(\\Wv\\) are. It is what we want to make small.'},{n:'The mean over the data',e:'The contributions of all \\(N\\) data points are added up and divided by \\(N\\).'},{n:'The cost of one error',e:'\\(e_i\\) is the error on data point \\(i\\): right answer minus prediction. The loss \\(\\cl\\) turns it into a cost.'}],
  ex:'<b>Example.</b> Three data points with errors 1, −2 and 3 and the "squared error" loss: the costs are 1, 4 and 9, the mean is 4.67.'};
FORM.msemae={tex:R`\begin{aligned}\cL_{\text{mse}}(\Wv)&=⟦0|\frac1N\sum_{i=1}^{N}⟧\ ⟦2|\big(⟧⟦1|\Yy_i-\Ff_{\Wv}(\Xs_i)⟧⟦2|\big)^2⟧\\[.5em]\cL_{\text{mae}}(\Wv)&=⟦0|\frac1N\sum_{i=1}^{N}⟧\ ⟦3|\big|⟧⟦1|\Yy_i-\Ff_{\Wv}(\Xs_i)⟧⟦3|\big|⟧\end{aligned}`,intro:'The two formulas are the same except in one place. Press play to see it.',
  parts:[{n:'The mean',e:'The same in both formulas: the mean is taken over all the data.'},{n:'The error',e:'This too is the same: the right answer \\(\\Yy_i\\) minus the model prediction \\(\\Ff_{\\Wv}(\\Xs_i)\\).'},{n:'MSE: the square',e:'An error of 2 costs 4, one of 14 costs 196. Large errors weigh a great deal.'},{n:'MAE: the absolute value',e:'An error of 2 costs 2, one of 14 costs 14. The cost grows in proportion to the error.'}],
  ex:'<b>Example.</b> Errors 1, 1, 1, 14. MSE: (1 + 1 + 1 + 196) / 4 = 49.75, almost all due to a single data point. MAE: (1 + 1 + 1 + 14) / 4 = 4.25.'};
FORM.convex={tex:R`⟦0|f\big(⟧⟦2|(1-\alpha)x+\alpha y⟧⟦0|\big)⟧\;\le\;⟦1|(1-\alpha)f(x)+\alpha f(y)⟧`,intro:'It is the sentence about the chord written in symbols. Press play.',
  parts:[{n:'The height of the graph',e:'The value of the function at a point between \\(x\\) and \\(y\\).'},{n:'The height of the chord',e:'The same mixture, but taken on the two heights \\(f(x)\\) and \\(f(y)\\): it is the corresponding point on the segment joining the two points of the graph.'},{n:'The intermediate point',e:'\\(\\alpha\\) goes from 0 to 1: with 0 you are at \\(x\\), with 1 at \\(y\\), with 0.5 halfway.'}],
  ex:'<b>Example</b> with \\(f(x)=x^2\\), between 0 and 2, halfway: the graph is at \\(1^2=1\\), the chord at \\((0+4)/2=2\\). The graph lies below.'};
FORM.grad={tex:R`⟦0|\Gr\cL(\Wv)⟧\;=\;\Big(⟦1|\frac{\partial\cL}{\partial\Ws_1}⟧,\ ⟦2|\frac{\partial\cL}{\partial\Ws_2}⟧,\ ⟦3|\dots⟧\Big)`,intro:'The gradient written in symbols. Press play.',
  parts:[{n:'The gradient',e:'It is written with an upside-down triangle, "nabla". It is a vector: an arrow in parameter space.'},{n:'The sensitivity to the first parameter',e:'How much the cost changes when only \\(\\Ws_1\\) is shifted slightly. The symbol \\(\\partial\\) is a reminder that the other parameters stay still.'},{n:'The sensitivity to the second',e:'The same, shifting only \\(\\Ws_2\\).'},{n:'And so on',e:'One component for each parameter: with a million parameters the gradient has a million numbers.'}],
  ex:'<b>Example.</b> In the figure above, at the starting point, the two sensitivities are 3.8 and 3.6: the gradient is the arrow (3.8, 3.6).'};
FORM.gd={tex:R`⟦0|\Wv_{t+1}⟧\;=\;⟦1|\Wv_t⟧\;⟦2|-⟧\;⟦3|\Et⟧\;⟦4|\Gr\cL(\Wv_t)⟧`,intro:'One gradient descent step in symbols. Press play.',
  parts:[{n:'The new point',e:'The parameters after the step.'},{n:'The current point',e:'The parameters before the step. The index \\(t\\) counts the steps.'},{n:'The minus sign',e:'We go the opposite way to the gradient, because the gradient points uphill.'},{n:'The step size',e:'A positive number, usually small, that shortens the step.'},{n:'The gradient',e:'Computed at the current point: it says where the cost rises fastest.'}],
  ex:'<b>Example</b> from the animation: point (3.0, 1.6), gradient (6.0, 6.4), step size 0.15. New point: (3.0 − 0.9, 1.6 − 0.96) = (2.1, 0.64).'};
FORM.factor={tex:R`⟦0|\tilde{\Ws}_i^{(t+1)}⟧\;=\;⟦1|(1-\Et\lambda_i)⟧\ ⟦2|\tilde{\Ws}_i^{(t)}⟧`,intro:'The rule the figure shows, for one direction. Press play.',
  parts:[{n:'The distance after the step',e:'How far we are from the minimum along direction \\(i\\), after the step.'},{n:'The factor',e:'\\(\\lambda_i\\) is the curvature of the valley in that direction. The larger it is, the further the factor moves away from 1, until it becomes negative.'},{n:'The distance before',e:'How far we were before the step.'}],
  ex:'<b>Example</b> with step size 0.055. Steep direction, curvature 20: factor 1 − 1.1 = −0.1. Flat direction, curvature 2: factor 1 − 0.11 = 0.89.'};
FORM.mom={tex:R`\begin{aligned}⟦0|v_{t+1}⟧&=⟦1|\Wv_t-\alpha\,\Gr f(\Wv_t)⟧\\[.4em]⟦3|\Wv_{t+1}⟧&=⟦0|v_{t+1}⟧+⟦2|\beta\,(v_{t+1}-v_t)⟧\end{aligned}`,intro:'Momentum in two lines. Press play.',
  parts:[{n:'The "trial" point',e:'Where the ordinary descent step would lead.'},{n:'The ordinary descent step',e:'The one from before, with step size \\(\\alpha\\).'},{n:'The push',e:'A fraction \\(\\beta\\) of the displacement between the last two trial points. If the steps always go the same way, the pushes add up; if they bounce, they cancel.'},{n:'The new point',e:'The trial point plus the push.'}],
  ex:'With \\(\\beta=0\\) the push disappears and we are back to the gradient descent from before.'};
FORM.sgd={tex:R`⟦0|\Wv_{t+1}⟧\;=\;⟦0|\Wv_t⟧-⟦0|\Et⟧\ ⟦1|\Gr\cl_{⟧⟦2|i_t⟧⟦1|}(\Wv_t)⟧`,intro:'One SGD step. Only one thing changes compared with gradient descent. Press play.',
  parts:[{n:'As before',e:'New point, current point and step size are those of gradient descent.'},{n:'The gradient of a single example',e:'Not the gradient of the mean cost \\(\\cL\\), but that of the loss \\(\\cl\\) on one data point only.'},{n:'Which example',e:'The index \\(i_t\\) is drawn at random at each step, with the same probability for all the data.'}],
  ex:'With a million data points, one SGD step costs a millionth of a gradient descent step.'};
FORM.pen={tex:R`\min_{\Wv}\ \ ⟦0|\cL(\Wv)⟧+⟦1|\rho⟧\ ⟦2|P(\Wv)⟧`,intro:'The problem with the penalty. Press play.',
  parts:[{n:'The cost',e:'The usual one.'},{n:'The severity',e:'A positive number: how much each exit from the set is charged.'},{n:'The penalty',e:'It is zero inside the allowed set and grows as you move away. A common choice is the squared distance from the set.'}],
  ex:'As the severity rises, the minimum of this sum approaches the minimum of the constrained problem.'};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,clamp,rng,Plot,player,out,arrow,Svg}=M;
const ez=t=>t*t*(3-2*t),R=String.raw,tx=t=>t.replace(/\\\((.+?)\\\)/g,(m,a)=>K(a));
const lab=(g,x,y,t,c,an,sz)=>{const e=S('text',{x,y,'text-anchor':an||'middle'},g);e.style.fill=c||'#ddd';e.style.fontSize=(sz||14)+'px';e.textContent=t;return e};
const BUILD=M.BUILD={};

/* Una formula costruita un pezzo alla volta: a ogni passo una domanda (perché serve il pezzo),
   una scena concreta con i numeri, e il pezzo nuovo che compare nella formula. */
FIG.build=function(st,o){const sp=BUILD[o.id];if(!sp){st.textContent='Figure not available.';return}
  const q=H('div',{class:'bq'},st),host=H('div',{class:'bs'},st),upd=sp.scene(host);
  const tex=sp.tex.replace(/⟦(\d+)\|([^⟧]*)⟧/g,(m,k,t)=>`\\htmlClass{fp fp${k}}{${t}}`),box=H('div',{class:'fx'},st,K('\\displaystyle '+tex)),res=out(st);
  const ids=[...new Set([].concat(...sp.steps.map(s=>s.add)))],els={};ids.forEach(k=>els[k]=[...box.querySelectorAll('.fp'+k)]);
  const n=sp.steps.length,PER=44;let last=-9;
  player(st,n*PER+10,8,pos=>{const fin=pos>=n*PER,k=Math.min(n-1,Math.floor(pos/PER)),fr=fin?1:pos/PER-k,key=fin?99:k;
    if(key!==last){last=key;const vis=new Set([].concat(...sp.steps.slice(0,k+1).map(s=>s.add))),hot=new Set(fin?[]:sp.steps[k].add);
      ids.forEach(i=>els[i].forEach(e=>{e.classList.toggle('off',!vis.has(i));e.classList.toggle('on',hot.has(i))}));
      q.innerHTML=tx(fin&&sp.end?sp.end:sp.steps[k].q);res.innerHTML=tx(sp.steps[k].say)}
    upd(k,fr,fin)});
};

/* ---------- 1. il costo: errore → loss → somma → media ---------- */
BUILD.cost={tex:R`⟦5|\cL(\Wv)\;=\;⟧⟦4|\frac1N⟧⟦3|\sum_{i=1}^{N}⟧\ ⟦2|\cl\big(⟧⟦1|e_i⟧⟦2|\big)⟧`,end:'Here is the cost: the mean of the costs of the individual errors.',
  steps:[{q:'The model always predicts 2. How wrong is it on one data point?',add:[1],say:'The <b>error</b> on data point number \\(i\\): the right answer minus the prediction. On data point 4 the error is 4 − 2 = 2.'},
    {q:'Being off by −1 or by +1 is equally bad. How do we turn errors into costs?',add:[2],say:'With a function, the <b>loss</b>. Here the square: the errors −1, 0, 1, 2 become the costs 1, 0, 1, 4.'},
    {q:'There are four data points. How do we take all of them into account?',add:[3],say:'The costs of all the data points are <b>added up</b>: 1 + 0 + 1 + 4 = 6.'},
    {q:'With twice the data the sum would double, even without being more wrong.',add:[4],say:'We divide by the number of data points \\(N\\): the <b>mean</b>. Here 6 / 4 = 1.5.'},
    {q:'Changing the prediction changes the result.',add:[5],say:'It is the <b>cost</b> of the parameters \\(\\Wv\\): one number for each possible choice. With the prediction 2 it is 1.5.'}],
  scene(host){const sv=Svg(host,600,250,'Four data points, one prediction, the errors and their costs'),g=S('g',null,sv),X=v=>70+v*92,B=176,D=[1,2,3,4],w=2,U=26;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.45,0,1));S('line',{x1:X(0),x2:X(5),y1:B,y2:B,stroke:'#777'},g);[0,1,2,3,4,5].forEach(v=>lab(g,X(v),B+20,String(v),'#888',null,13));
      S('line',{x1:X(w),x2:X(w),y1:B-140,y2:B+6,stroke:C.yellow,'stroke-width':2,'stroke-dasharray':'5 4'},g);lab(g,X(w),B-148,'prediction',C.yellow);
      D.forEach(d=>{const e=d-w,c=e*e,es=String(e).replace('-','−');if(k>=1){const h=c*U*(k===1?t:1);S('rect',{x:X(d)-15,y:B-h,width:30,height:h,fill:C.pink,opacity:.85},g);lab(g,X(d),B+60,'cost '+c,C.pink,null,13)}
        if(k===0&&d===4){S('line',{x1:X(w),x2:X(w)+(X(d)-X(w))*t,y1:B-26,y2:B-26,stroke:'#fff','stroke-width':3},g);lab(g,X(3),B-36,'4 − 2 = 2','#fff',null,14)}
        if(k>=1||d===4)lab(g,X(d),B+42,'error '+es,'#fff',null,13);
        S('circle',{cx:X(d),cy:B,r:6,fill:C.green,stroke:'#000'},g)});
      if(k>=2)lab(g,560,60,'sum = 6',C.pink,'end',16);
      if(k>=3){const y=B-1.5*U,a=k===3?t:1;S('line',{x1:X(0.6),x2:X(0.6)+(X(4.4)-X(0.6))*a,y1:y,y2:y,stroke:'#fff','stroke-dasharray':'6 4'},g);lab(g,560,84,'mean = 1.5','#fff','end',16)}}}};

/* ---------- 2. MSE e MAE ---------- */
BUILD.msemae={tex:R`\begin{aligned}⟦2|\cL_{\text{mse}}(\Wv)⟧&⟦2|=\frac1N\sum_{i=1}^{N}⟧\ ⟦1|\big(⟧⟦0|\Yy_i-\Ff_{\Wv}(\Xs_i)⟧⟦1|\big)^2⟧\\[.5em]⟦4|\cL_{\text{mae}}(\Wv)⟧&⟦4|=\frac1N\sum_{i=1}^{N}⟧\ ⟦3|\big|⟧⟦3|\Yy_i-\Ff_{\Wv}(\Xs_i)⟧⟦3|\big|⟧\end{aligned}`,end:'Same mean, different loss: the MSE is dominated by the largest error, the MAE is not.',
  steps:[{q:'Four data points: on three the model is off by 1, on one by 14. What is the error, written out?',add:[0],say:'The right answer \\(\\Yy_i\\) minus the model prediction, \\(\\Ff_{\\Wv}(\\Xs_i)\\).'},
    {q:'First choice: large errors must cost a great deal.',add:[1],say:'The error is <b>squared</b>: 1 stays 1, but 14 becomes 196.'},
    {q:'Then the mean, as before.',add:[2],say:'It is the <b>MSE</b>, mean squared error: (1 + 1 + 1 + 196) / 4 = 49.75. Almost all of it comes from a single data point.'},
    {q:'Second choice: each error costs in proportion to how large it is.',add:[3],say:'We take the <b>absolute value</b>: 1 stays 1 and 14 stays 14.'},
    {q:'The mean again.',add:[4],say:'It is the <b>MAE</b>, mean absolute error: (1 + 1 + 1 + 14) / 4 = 4.25.'}],
  scene(host){const sv=Svg(host,600,230,'The costs of four errors with the square and with the absolute value'),g=S('g',null,sv),E=[1,1,1,14],B=188,sc=160/196,X=i=>110+i*125;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));S('line',{x1:40,x2:560,y1:B,y2:B,stroke:'#777'},g);
      E.forEach((e,i)=>{lab(g,X(i),B+22,'error '+e,'#fff',null,14);
        if(k>=1){const h=Math.max(1.5,e*e*sc*(k===1?t:1));S('rect',{x:X(i)-34,y:B-h,width:30,height:h,fill:C.pink},g);if(e>1||k<3)lab(g,X(i)-19,B-h-6,String(e*e),C.pink,null,13)}
        if(k>=3){const h=Math.max(1.5,e*sc*(k===3?t:1));S('rect',{x:X(i)+4,y:B-h,width:30,height:h,fill:C.orange},g);if(e>1)lab(g,X(i)+19,B-h-6,String(e),C.orange,null,13)}});
      if(k>=2){const y=B-49.75*sc;S('line',{x1:40,x2:40+(520)*(k===2?t:1),y1:y,y2:y,stroke:C.pink,'stroke-dasharray':'6 4'},g);lab(g,46,y-7,'mean of the squares: 49.75',C.pink,'start',13)}
      if(k>=4){const y=B-4.25*sc;S('line',{x1:40,x2:40+520*(k===4?t:1),y1:y,y2:y,stroke:C.orange,'stroke-dasharray':'6 4'},g);lab(g,46,y-9,'mean of the absolute values: 4.25',C.orange,'start',13)}}}};

/* ---------- 3. convessità ---------- */
BUILD.convex={tex:R`⟦1|f\big(⟧⟦0|(1-\alpha)\,x+\alpha\,y⟧⟦1|\big)⟧\;⟦3|\le⟧\;⟦2|(1-\alpha)\,f(x)+\alpha\,f(y)⟧`,end:'Convex: between any two points, the graph stays below the chord.',
  steps:[{q:'Two points on the axis, \\(x\\) and \\(y\\). How do we denote any point between the two?',add:[0],say:'With a number \\(\\alpha\\) between 0 and 1 that says how far along the way we are: 0 means \\(x\\), 1 means \\(y\\), 0.5 halfway.'},
    {q:'How high is the graph above that point?',add:[1],say:'We apply the function \\(f\\) to the intermediate point: it is the <b>height of the graph</b>.'},
    {q:'And how high is the chord, above the same point?',add:[2],say:'The same mixture, but taken on the two heights \\(f(x)\\) and \\(f(y)\\): it is the <b>height of the chord</b>.'},
    {q:'What do we ask of a convex function?',add:[3],say:'That the graph never rises above the chord, for every pair of points and every \\(\\alpha\\).'}],
  scene(host){const sv=Svg(host,600,260,'A curve, a chord and a point sliding between the two ends'),g=S('g',null,sv),f=t=>0.3*(t-1.7)*(t-1.7)+0.3,X=t=>70+t*118,Y=v=>226-v*88,x=0.4,y=3.7;let d='';for(let i=0;i<=100;i++){const t=i/25;d+=(i?'L':'M')+X(t)+' '+Y(f(t))}
    return (k,fr)=>{g.textContent='';const al=0.5-0.38*Math.cos(2*Math.PI*fr),m=(1-al)*x+al*y,ch=(1-al)*f(x)+al*f(y);S('line',{x1:X(0),x2:X(4),y1:Y(0),y2:Y(0),stroke:'#777'},g);S('path',{d,fill:'none',stroke:'#bbb','stroke-width':2.2},g);
      [[x,'x'],[y,'y']].forEach(q=>{S('line',{x1:X(q[0]),x2:X(q[0]),y1:Y(0),y2:Y(f(q[0])),stroke:'#555','stroke-dasharray':'3 4'},g);S('circle',{cx:X(q[0]),cy:Y(f(q[0])),r:5,fill:'#fff'},g);const e=lab(g,X(q[0]),Y(0)+20,q[1],'#fff',null,17);e.style.fontStyle='italic'});
      if(k>=2)S('line',{x1:X(x),y1:Y(f(x)),x2:X(y),y2:Y(f(y)),stroke:C.teal,'stroke-width':2.2},g);
      if(k>=3)S('line',{x1:X(m),x2:X(m),y1:Y(f(m)),y2:Y(ch),stroke:C.green,'stroke-width':5,opacity:.8},g);
      else if(k>=1)S('line',{x1:X(m),x2:X(m),y1:Y(0),y2:Y(k>=2?ch:f(m)),stroke:'#777','stroke-dasharray':'3 4'},g);
      if(k>=1){S('circle',{cx:X(m),cy:Y(f(m)),r:6.5,fill:C.pink,stroke:'#000'},g);if(k===1)lab(g,X(m)+12,Y(f(m))+22,'graph',C.pink,'start')}
      if(k>=2){S('circle',{cx:X(m),cy:Y(ch),r:6.5,fill:C.teal,stroke:'#000'},g);if(k===2)lab(g,X(m)+12,Y(ch)-10,'chord',C.teal,'start')}
      S('circle',{cx:X(m),cy:Y(0),r:6.5,fill:C.yellow,stroke:'#000'},g);lab(g,X(m),Y(0)-12,'α = '+nf(al,2),C.yellow,null,13)}}};

/* piano con curve di livello di w1² + 2·w2² e stessa scala sui due assi */
function plane(host,W,Hh,xr,yc,label){const m=[10,10,10,10],aw=W-20,ah=Hh-20,sp=(xr[1]-xr[0])*ah/aw,p=Plot(host,{W,H:Hh,m,xr,yr:[yc-sp/2,yc+sp/2],label}),u=aw/(xr[1]-xr[0]);
  for(let i=1;i<=14;i++){const c=0.5*i*i;S('ellipse',{cx:p.sx(0),cy:p.sy(0),rx:Math.sqrt(c)*u,ry:Math.sqrt(c/2)*u,fill:'none',stroke:C.blue,opacity:.6},p.bg)}
  S('circle',{cx:p.sx(0),cy:p.sy(0),r:4,fill:C.pink},p.bg);S('rect',{x:p.ax+.5,y:p.ay+.5,width:aw-1,height:ah-1,fill:'none',stroke:'#333'},p.top);return p}

M.bld={lab,plane,ez,tx};
/* ---------- 4. il gradiente ---------- */
BUILD.grad={tex:R`⟦3|\Gr\cL(\Wv)\;=\;\Big(⟧⟦1|\frac{\partial\cL}{\partial\Ws_1}⟧⟦3|\,,\ ⟧⟦2|\frac{\partial\cL}{\partial\Ws_2}⟧⟦3|\Big)⟧`,end:'The gradient: one sensitivity for each parameter, gathered into an arrow.',
  steps:[{q:'I shift only the first parameter slightly. How much does the cost change?',add:[1],say:'It is the <b>partial derivative</b> with respect to \\(\\Ws_1\\): the symbol \\(\\partial\\) is a reminder that the other parameter stays still. At this point it is 3.8.'},
    {q:'And if I shift only the second?',add:[2],say:'The partial derivative with respect to \\(\\Ws_2\\). Here it is 3.6.'},
    {q:'Two numbers that say how the cost reacts. How do we keep them together?',add:[3],say:'We put them in a vector: the <b>gradient</b>, here (3.8, 3.6). It is the arrow that points where the cost rises fastest.'}],
  scene(host){const p=plane(host,600,330,[-1.4,4.4],0.9,'A map of the cost and the two sensitivities at a point'),g=S('g',null,p.g),w=[1.9,0.9],gr=[3.8,3.6],s=0.3,cx=p.sx(w[0]),cy=p.sy(w[1]),ex=p.sx(w[0]+gr[0]*s),ey=p.sy(w[1]+gr[1]*s);
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),a=k===0?t:1,b=k===1?t:k>1?1:0,c=k===2?t:0;
      if(a>0.02){arrow(g,cx,cy,cx+(ex-cx)*a,cy,C.yellow,3);if(a>0.9)lab(g,(cx+ex)/2,cy+20,'3.8',C.yellow,null,15)}
      if(b>0.02){arrow(g,cx,cy,cx,cy+(ey-cy)*b,C.orange,3);if(b>0.9)lab(g,cx-10,(cy+ey)/2+5,'3.6',C.orange,'end',15)}
      if(c>0.02){S('line',{x1:ex,y1:cy,x2:ex,y2:ey,stroke:'#888','stroke-dasharray':'4 4'},g);S('line',{x1:cx,y1:ey,x2:ex,y2:ey,stroke:'#888','stroke-dasharray':'4 4'},g);arrow(g,cx,cy,cx+(ex-cx)*c,cy+(ey-cy)*c,C.teal,3.5)}
      S('circle',{cx,cy,r:7,fill:'#fff',stroke:'#000','stroke-width':2},g)}}};

/* ---------- 5. il passo di gradient descent ---------- */
BUILD.gd={tex:R`⟦4|\Wv_{t+1}\;=\;⟧⟦0|\Wv_t⟧\;⟦2|-⟧\;⟦3|\Et\,⟧⟦1|\Gr\cL(\Wv_t)⟧`,end:'One gradient descent step. From the new point we start again.',
  steps:[{q:'We are at a point of the map and want to go down.',add:[0],say:'The <b>current point</b>: the parameters after \\(t\\) steps. Here (1.0, 0.5), where the cost is 1.5.'},
    {q:'Which way does the cost rise, here?',add:[1],say:'The <b>gradient</b> computed at the current point says so: (2, 2).'},
    {q:'But we want to go down.',add:[2],say:'The <b>minus sign</b> turns the arrow the opposite way.'},
    {q:'A step this long would lead to the other side of the valley, where the cost is 5.5: worse than before.',add:[3],say:'The <b>step size</b> shortens the arrow. With 0.25 the displacement becomes (−0.5, −0.5).'},
    {q:'Where do we arrive?',add:[4],say:'At the <b>new point</b>: (1.0 − 0.5, 0.5 − 0.5) = (0.5, 0). The cost has dropped from 1.5 to 0.25.'}],
  scene(host){const p=plane(host,440,440,[-1.6,3.4],0.5,'A gradient descent step built piece by piece'),g=S('g',null,p.g),w=[1,0.5],gr=[2,2],eta=0.25,P=q=>[p.sx(q[0]),p.sy(q[1])],c=P(w);p.svg.style.maxWidth='440px';
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1));
      if(k===1){const e=P([w[0]+gr[0]*t,w[1]+gr[1]*t]);arrow(g,c[0],c[1],e[0],e[1],C.teal,3.5)}
      if(k===2){const an=Math.PI*t,dx=gr[0]*Math.cos(an)-gr[1]*Math.sin(an),dy=gr[0]*Math.sin(an)+gr[1]*Math.cos(an),e=P([w[0]+dx,w[1]+dy]);arrow(g,c[0],c[1],e[0],e[1],t>0.5?C.yellow:C.teal,3.5)}
      if(k>=3){const sc=k===3?1-(1-eta)*t:eta,e=P([w[0]-gr[0]*sc,w[1]-gr[1]*sc]);if(k===3){const f=P([w[0]-gr[0],w[1]-gr[1]]);S('line',{x1:c[0],y1:c[1],x2:f[0],y2:f[1],stroke:'#666','stroke-dasharray':'4 4'},g)}arrow(g,c[0],c[1],e[0],e[1],C.yellow,3.5)}
      const pos=k===4?P([w[0]-gr[0]*eta*t,w[1]-gr[1]*eta*t]):c;if(k===4)S('circle',{cx:c[0],cy:c[1],r:5,fill:'none',stroke:'#fff'},g);
      S('circle',{cx:pos[0],cy:pos[1],r:8,fill:'#fff',stroke:'#000','stroke-width':2},g)}}};

/* ---------- 6. una direzione per volta ---------- */
BUILD.factor={tex:R`⟦3|\tilde{\Ws}^{(t+1)}\;=\;⟧⟦2|(1-⟧⟦1|\Et\lambda⟧⟦2|)\;⟧⟦0|\tilde{\Ws}^{(t)}⟧`,end:'At each step the distance from the minimum is multiplied by the same factor.',
  steps:[{q:'Let us look at a single direction of the valley. How far are we from the bottom?',add:[0],say:'The <b>distance from the minimum</b> along that direction after \\(t\\) steps. Here 2.'},
    {q:'How much closer does one step bring us?',add:[1],say:'By a fraction of the distance: step size \\(\\Et\\) times the <b>curvature</b> \\(\\lambda\\) of the valley in that direction. With 0.055 and curvature 2 that makes 11%.'},
    {q:'How much of the way is left?',add:[2],say:'What has not been covered: 1 − 0.11 = 0.89 of the distance.'},
    {q:'And at the next step?',add:[3],say:'The same factor, every time: 2 → 1.78 → 1.58 → 1.41… With curvature 20 the factor would be 1 − 1.1 = −0.1: you end up on the other side of the minimum.'}],
  scene(host){const sv=Svg(host,600,150,'The distance from the minimum along one direction, step after step'),g=S('g',null,sv),X=v=>70+v*215,Y=92,f=0.89;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));S('line',{x1:40,x2:570,y1:Y,y2:Y,stroke:'#777'},g);S('line',{x1:X(0),x2:X(0),y1:Y-10,y2:Y+10,stroke:C.pink,'stroke-width':3},g);lab(g,X(0),Y+30,'minimum',C.pink);
      if(k===1||k===2){arrow(g,X(2),Y-22,X(2)-(X(2)-X(2*f))*(k===1?t:1),Y-22,C.orange,3);lab(g,X(1.89),Y-34,'11%',C.orange)}
      if(k===2){S('line',{x1:X(0),x2:X(0)+(X(2*f)-X(0))*t,y1:Y+46,y2:Y+46,stroke:C.yellow,'stroke-width':3},g);if(t>0.8)lab(g,X(0.89),Y+42-8+24,'89% is left',C.yellow)}
      if(k===3){let x=2;const n=Math.floor(fr*9)+1;for(let i=0;i<n&&i<8;i++){const nx=x*f,a=X(x),b=X(nx);S('path',{d:`M${a} ${Y}Q${(a+b)/2} ${Y-34} ${b} ${Y}`,fill:'none',stroke:C.yellow,'stroke-width':1.8},g);S('circle',{cx:b,cy:Y,r:4.5,fill:C.yellow,stroke:'#000'},g);x=nx}}
      S('circle',{cx:X(2),cy:Y,r:7.5,fill:'#fff',stroke:'#000','stroke-width':2},g);lab(g,X(2),Y+30,'distance 2','#fff')}}};

/* ---------- 7. momentum ---------- */
BUILD.mom={tex:R`\begin{aligned}⟦0|v_{t+1}⟧&⟦0|=\Wv_t-\alpha\,\Gr f(\Wv_t)⟧\\[.4em]⟦2|\Wv_{t+1}⟧&⟦2|=v_{t+1}⟧\;⟦1|+\,\beta\,(v_{t+1}-v_t)⟧\end{aligned}`,end:'The ordinary step, plus a push in the direction we were already moving in.',
  steps:[{q:'We begin with the usual step.',add:[0],say:'Let us call \\(v_{t+1}\\) the <b>trial point</b>: where the ordinary descent step leads. Here from 3.2 to 2.8.'},
    {q:'But we were already going that way: the previous trial point was 4.0.',add:[1],say:'A <b>push</b> is added: a fraction \\(\\beta\\) of the displacement between the last two trial points. With \\(\\beta=0.5\\): half of (2.8 − 4.0), that is −0.6.'},
    {q:'Where do we end up?',add:[2],say:'At the <b>new point</b>: 2.8 − 0.6 = 2.2. If instead the steps bounced back and forth, the pushes would cancel.'}],
  scene(host){const sv=Svg(host,600,170,'Ordinary step and momentum push along a line'),g=S('g',null,sv),X=v=>60+(v-1.6)*178,Y=96;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));S('line',{x1:40,x2:570,y1:Y,y2:Y,stroke:'#777'},g);
      S('circle',{cx:X(4),cy:Y,r:6,fill:'#888',stroke:'#000'},g);lab(g,X(4),Y+26,'previous trial 4.0','#aaa',null,13);
      arrow(g,X(3.2),Y-20,X(3.2)-(X(3.2)-X(2.8))*(k===0?t:1),Y-20,C.yellow,3);if(k>0||t>0.8)lab(g,X(3.0),Y-32,'ordinary step',C.yellow,null,13);
      if(k>=1){S('path',{d:`M${X(4)} ${Y-46}H${X(2.8)}`,stroke:'#999','stroke-dasharray':'4 4',fill:'none'},g);lab(g,X(3.4),Y-54,'displacement between the trial points: −1.2','#bbb',null,13);
        arrow(g,X(2.8),Y-20,X(2.8)-(X(2.8)-X(2.2))*(k===1?t:1),Y-20,C.orange,3);if(k>1||t>0.8)lab(g,X(2.5),Y-32,'push −0.6',C.orange,null,13)}
      S('circle',{cx:X(2.8),cy:Y,r:5,fill:C.yellow,stroke:'#000'},g);lab(g,X(2.8),Y+26,'trial 2.8',C.yellow,null,13);
      const cur=k===2?3.2-(3.2-2.2)*t:3.2;if(k===2&&t>0.9)lab(g,X(2.2),Y+26,'new point 2.2','#fff',null,13);else lab(g,X(3.2),Y+46,'current point 3.2','#fff',null,13);
      S('circle',{cx:X(cur),cy:Y,r:7.5,fill:'#fff',stroke:'#000','stroke-width':2},g)}}};

/* ---------- 8. SGD ---------- */
BUILD.sgd={tex:R`\begin{aligned}⟦0|\Gr\cL(\Wv_t)⟧&⟦0|=\frac1N\sum_{n=1}^{N}\Gr\cl_n(\Wv_t)⟧\\[.5em]⟦3|\Wv_{t+1}⟧&⟦3|=\Wv_t-\Et\,⟧⟦1|\Gr\cl⟧_{⟦2|i_t⟧}⟦1|(\Wv_t)⟧\end{aligned}`,end:'SGD: the same step as before, but with the gradient of a single example drawn at random.',
  steps:[{q:'The cost is a mean over the data. And its gradient?',add:[0],say:'It is the mean of the gradients of the single examples: each grey arrow is the push of one data point, the teal arrow is their <b>mean</b>. With a million data points that is a million arrows to compute, at every step.'},
    {q:'What if we computed just one?',add:[1],say:'The gradient of the loss on <b>a single example</b>: it costs a millionth.'},
    {q:'Which example?',add:[2],say:'One <b>drawn at random</b> at each step, the index \\(i_t\\). Each single arrow points the wrong way, but on average they point like the true one.'},
    {q:'The rest does not change.',add:[3],say:'We take the <b>step</b> the opposite way to the drawn arrow, shortened by the step size.'}],
  scene(host){const sv=Svg(host,600,250,'The gradients of the single examples, their mean and one drawn at random'),g=S('g',null,sv),r=rng(41),A=[],cx=300,cy=140;for(let i=0;i<14;i++)A.push([70+55*r.n(),-38+48*r.n()]);const mx=A.reduce((s,a)=>s+a[0],0)/14,my=A.reduce((s,a)=>s+a[1],0)/14,PK=[3,9,6,12,1];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.4,0,1)),a=k===0?t:1,pk=PK[Math.min(4,Math.floor(fr*5))];
      A.forEach((v,i)=>{const hot=k>=2&&i===pk||k===1&&i===3;arrow(g,cx,cy,cx+v[0]*a,cy+v[1]*a,hot?C.yellow:'#777',hot?3:1.4)});
      const gm=S('g',{opacity:k>=1?.45:1},g);arrow(gm,cx,cy,cx+mx*a,cy+my*a,C.teal,3.5);
      if(k===3){const v=A[pk];arrow(g,cx,cy,cx-v[0]*0.5,cy-v[1]*0.5,'#fff',3);lab(g,cx-v[0]*0.5-8,cy-v[1]*0.5+22,'step','#fff','end',13)}
      S('circle',{cx,cy,r:7,fill:'#fff',stroke:'#000','stroke-width':2},g)}}};

/* ---------- 9. penalità ---------- */
BUILD.pen={tex:R`⟦3|\min_{\Wv}\ \ ⟧⟦0|\cL(\Wv)⟧⟦1|\;+\;⟧⟦2|\rho\,⟧⟦1|P(\Wv)⟧`,end:'Cost plus penalty: the higher the severity, the closer the minimum gets to the allowed interval.',
  steps:[{q:'The parameter must stay between −1 and 1, but the cost has its minimum at 3.',add:[0],say:'The usual <b>cost</b>. On its own it would lead outside the allowed interval.'},
    {q:'We need something that grows when we leave.',add:[1],say:'The <b>penalty</b> \\(P\\): it is zero inside the interval and, outside, the squared distance from the border. It is added to the cost.'},
    {q:'How much should leaving weigh compared with the cost?',add:[2],say:'The <b>severity</b> \\(\\rho\\) decides. Watch the minimum of the sum as \\(\\rho\\) rises from 0 to 10: from 3 it comes down towards 1.'},
    {q:'What do we compute, in the end?',add:[3],say:'The <b>minimum</b> of the sum, with no constraints left: with \\(\\rho=10\\) it is at 1.18, just outside the interval.'}],
  scene(host){const p=Plot(host,{W:600,H:270,m:[40,12,14,38],xr:[-2,4.5],yr:[0,12],label:'Cost, penalty and their sum as the severity varies'});p.axes([-2,-1,0,1,2,3,4],[0,4,8,12],'parameter','');const L=w=>(w-3)*(w-3),Pn=w=>{const d=Math.max(0,Math.abs(w)-1);return d*d};
    S('rect',{x:p.sx(-1),y:p.ay,width:p.sx(1)-p.sx(-1),height:p.ah,fill:'rgba(131,193,103,.16)'},p.bg);lab(p.bg,p.sx(0),p.ay+p.ah-10,'allowed',C.green,null,13);const note=H('div',{class:'sub'},host.parentNode);note.style.minHeight='1.5em';note.style.color=C.yellow;S('path',{d:p.curve(L,-2,4.5),fill:'none',stroke:C.pink,'stroke-width':2.4},p.g);const g=S('g',null,p.g);
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.8,0,1));if(k===0)S('circle',{cx:p.sx(3),cy:p.sy(0),r:6,fill:C.pink,stroke:'#000'},g);
      if(k>=1)S('path',{d:p.curve(Pn,-2,4.5),fill:'none',stroke:C.orange,'stroke-width':2.2,opacity:k===1?t:1},g);
      if(k>=2){const rho=k===2?10*t:10,wm=(3+rho)/(1+rho);S('path',{d:p.curve(w=>L(w)+rho*Pn(w),-2,4.5,300),fill:'none',stroke:C.yellow,'stroke-width':2.8},g);S('circle',{cx:p.sx(wm),cy:p.sy(L(wm)+rho*Pn(wm)),r:6.5,fill:C.yellow,stroke:'#000'},g);note.textContent='severity '+nf(rho,1)+' · minimum of the sum at '+nf(wm,2)}else note.textContent=''}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* ---------- 1. errore riducibile e irriducibile ---------- */
BUILD.l01_irr={
  tex:R`\begin{aligned}⟦1|\Yy⟧&⟦1|=\Ff(\Xs)⟧⟦2|\;+\;\Eps⟧\\[.35em]⟦3|\Yh⟧&⟦3|=\Fh(\Xs)⟧\\[.35em]⟦6|\mathbb E[(\Yy-\Yh)^2]⟧&⟦6|=⟧⟦4|[\Ff(\Xs)-\Fh(\Xs)]^2⟧⟦5|+\mathrm{Var}(\Eps)⟧\end{aligned}`,
  end:'Two pieces: the first shrinks with a better model, the second stays even with the perfect model.',
  steps:[
    {q:'We want to predict a response from the features. If the features said everything, what would the data look like?',add:[1],say:'There would be a function \\(\\Ff\\), the <b>true rule</b>, that turns the input \\(\\Xs\\) into the response \\(\\Yy\\). The data would all lie on the white curve.'},
    {q:'Real data never lie on a curve: two people with the same features have different responses.',add:[2],say:'We add the <b>noise</b> \\(\\Eps\\): everything that affects the response and that the features do not see. On average it is zero; here it typically moves each point by 0.5.'},
    {q:'We do not know the true rule. What do we use in its place?',add:[3],say:'An <b>estimate</b> \\(\\Fh\\) obtained from the data, here the yellow line. The prediction \\(\\Yh\\) is what the estimate answers.'},
    {q:'Let us stop at input 7. How far is the estimate from the true rule?',add:[4],say:'The true rule says 4.0 and the estimate 3.2: the distance is 0.8, and squared it makes 0.64. It is the <b>reducible</b> error: a better estimate shortens it.'},
    {q:'And if the estimate were perfect? The responses for input 7 would still fall a little above and a little below.',add:[5],say:'How much they scatter is measured by the <b>variance of the noise</b>: here 0.5² = 0.25. It is the <b>irreducible</b> error: no estimate can remove it.'},
    {q:'How wrong will we be on average, then, predicting with the yellow line?',add:[6],say:'The <b>expected squared error</b> is the sum of the two pieces: 0.64 + 0.25 = 0.89. With the perfect estimate 0.25 would be left.'}],
  scene(host){
    const p=Plot(host,{W:600,H:290,m:[38,12,14,36],xr:[0,10],yr:[0,5.6],label:'The true rule, the data with noise, the estimate and the two pieces of the error'});
    p.axes([0,2,4,6,8,10],[0,1,2,3,4,5],'input','response');
    const f=x=>4-0.06*(x-7)*(x-7),fh=x=>1.1+0.3*x,r=rng(7),D=[],Q=[];
    for(let i=0;i<13;i++){const x=0.5+i*0.72+(i>8?0.35:0);D.push([x,0.5*clamp(r.n(),-1.8,1.8)])}
    for(let i=0;i<11;i++)Q.push(0.5*clamp(r.n(),-2,2));
    S('path',{d:p.curve(f,0,10),fill:'none',stroke:'#fff','stroke-width':2.4},p.bg);
    const g=S('g',null,p.g),x0=7,X0=p.sx(x0);
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));
      if(k<=2)lab(g,p.sx(2.2),p.sy(4.55),'true rule','#fff',null,14);
      const a=k===0?0:k===1?t:1,dim=k>=3,dop=k>=4?.14:.3;
      D.forEach(d=>{const y0=f(d[0]),y=y0+d[1]*a;
        if(a>0.02)S('line',{x1:p.sx(d[0]),x2:p.sx(d[0]),y1:p.sy(y0),y2:p.sy(y),stroke:C.purple,'stroke-width':2,opacity:dim?dop:.95},g);
        S('circle',{cx:p.sx(d[0]),cy:p.sy(y),r:5,fill:C.green,stroke:'#000',opacity:dim?dop:1},g)});
      if(k>=2){const e=k===2?t:1;S('line',{x1:p.sx(0),y1:p.sy(fh(0)),x2:p.sx(10*e),y2:p.sy(fh(10*e)),stroke:C.yellow,'stroke-width':2.6},g);
        if(k===2&&t>0.8)lab(g,p.sx(8.6),p.sy(fh(8.6))+24,'estimate',C.yellow,null,14)}
      if(k>=3){S('line',{x1:X0,x2:X0,y1:p.sy(0),y2:p.sy(5.4),stroke:'#666','stroke-dasharray':'4 4'},g);
        const e=k===3?t:1,ya=p.sy(f(x0)),yb=p.sy(fh(x0));
        S('line',{x1:X0,x2:X0,y1:ya,y2:ya+(yb-ya)*e,stroke:C.pink,'stroke-width':6},g);
        S('circle',{cx:X0,cy:ya,r:4.5,fill:'#fff',stroke:'#000'},g);S('circle',{cx:X0,cy:yb,r:4.5,fill:C.yellow,stroke:'#000'},g);
        if(e>0.8)lab(g,X0-12,(ya+yb)/2+5,'0.8',C.pink,'end',15)}
      if(k>=4){const e=k===4?t:1,xc=X0+26;
        Q.forEach((q,i)=>S('circle',{cx:xc+(i%3)*9,cy:p.sy(f(x0)+q*e),r:3.6,fill:C.purple,stroke:'#000'},g));
        if(e>0.8){const xb=xc+34;S('path',{d:`M${xb} ${p.sy(f(x0)+0.5)}h7V${p.sy(f(x0)-0.5)}h-7`,fill:'none',stroke:C.purple,'stroke-width':1.6},g);lab(g,xb+12,p.sy(4.55)+5,'± 0.5',C.purple,'start',14)}}
      if(k>=5){const e=k===5?t:1,o=S('g',{opacity:e},g);lab(o,p.sx(0.5),p.sy(4.4),'0.64 + 0.25 = 0.89','#fff','start',17)}}}
};

/* ---------- 2. dal vicino più vicino ai k vicini ---------- */
BUILD.l01_knn={
  tex:R`\begin{aligned}⟦2|i^*⟧&⟦2|=\arg\min_{i}\ ⟧⟦1|\lVert\Xs_*-\Xs_i\rVert_2⟧\\[.35em]⟦3|\Yh_*⟧&⟦3|=\Yy_{i^*}⟧\\[.35em]⟦4|\Yh_*⟧&⟦4|=\text{majority of the }\Kk\text{ neighbours}⟧\end{aligned}`,
  end:'A single neighbour also copies atypical labels; with more neighbours the majority decides.',
  steps:[
    {q:'The white point is new and has no colour. To look at "who is around" we first need to know how far away each point is.',add:[1],say:'The <b>distance</b> between the new point \\(\\Xs_*\\) and training point number \\(i\\): the length of the segment joining them. The three shortest here are 0.67, 1.00 and 1.08.'},
    {q:'Among all the training points, which one counts?',add:[2],say:'The one with the smallest distance. The notation \\(\\arg\\min\\) means "the index for which the distance is smallest": we call it \\(i^*\\). Here it is the orange point at 0.67.'},
    {q:'What colour do we give the new point?',add:[3],say:'It <b>copies the label</b> of the nearest one: orange. This is the 1-NN rule. But everything around is blue: a single atypical point has decided.'},
    {q:'How do we stop an atypical point from deciding on its own?',add:[4],say:'We look at the \\(\\Kk\\) nearest points and go by <b>majority</b>. With \\(\\Kk=3\\) one orange and two blue vote: the new point becomes blue.'}],
  scene(host){
    const sv=Svg(host,600,300,'A new point, the distances from the training points, the nearest one and the three nearest'),g=S('g',null,sv),U=58,X=v=>20+v*U,Y=v=>292-v*U,T=[4,3];
    const P=[[4.6,3.3,1],[3.2,2.4,0],[3.4,3.9,0],[2.5,3.3,0],[4.4,1.5,0],[1.8,2.0,0],[2.2,4.4,0],[1.0,3.4,0],[3.0,0.9,0],[5.3,4.5,0],
      [7.0,3.0,1],[7.8,4.2,1],[6.6,1.8,1],[8.4,2.6,1],[6.3,4.3,1],[8.8,4.4,1],[7.6,1.2,1],[9.3,1.7,1]].map(q=>({x:q[0],y:q[1],c:q[2],d:Math.hypot(q[0]-T[0],q[1]-T[1])}));
    const col=c=>c?C.orange:C.blue;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));
      if(k===3){S('circle',{cx:X(T[0]),cy:Y(T[1]),r:1.2*U*t,fill:'rgba(255,255,255,.07)',stroke:'#bbb','stroke-dasharray':'5 4'},g)}
      P.forEach((q,i)=>{const near=i<3,a=k===0?t:1;let op=k===0?.75:k===1?(i===0?1:.75-.6*t):k===2?(i===0?1:.15):(near?1:0);
        if(op>0.02)S('line',{x1:X(T[0]),y1:Y(T[1]),x2:X(T[0])+(X(q.x)-X(T[0]))*a,y2:Y(T[1])+(Y(q.y)-Y(T[1]))*a,stroke:near&&k===3?col(q.c):i===0&&k>=1?C.orange:'#aaa','stroke-width':i===0&&k>=1||near&&k===3?2.6:1.2,opacity:op},g)});
      P.forEach((q,i)=>{S('circle',{cx:X(q.x),cy:Y(q.y),r:6.5,fill:col(q.c),stroke:'#000'},g);
        if(i===0&&(k===1||k===2))S('circle',{cx:X(q.x),cy:Y(q.y),r:11,fill:'none',stroke:'#fff','stroke-width':2},g)});
      if(k===0&&t>0.85||k>=1){lab(g,X(4.6)+12,Y(3.3)-9,'0.67','#fff','start',14);if(k===0||k===3){lab(g,X(3.2)-8,Y(2.4)+22,'1.00','#fff','end',14);lab(g,X(3.4)-8,Y(3.9)-12,'1.08','#fff','end',14)}}
      let fc='#fff';if(k===2)fc=t>0.5?C.orange:'#fff';if(k===3)fc=t>0.6?C.blue:C.orange;
      S('circle',{cx:X(T[0]),cy:Y(T[1]),r:9,fill:fc,stroke:'#fff','stroke-width':2.5},g);
      if(k===3&&t>0.85)lab(g,X(4.9),Y(0.45),'votes: 2 blue, 1 orange','#fff','start',15)}}
};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* I quattro dati usati in tutti i build della lezione: (1,2) (2,2) (3,4) (4,4).
   Retta «di prova» m=0,5 b=1,5 (costo 0,375); retta dei minimi quadrati m=0,8 b=1 (costo 0,2). */
const D=[[1,2],[2,2],[3,4],[4,4]],G=[0.5,1.5],O=[0.8,1],U=54,X=v=>50+v*U,Y=v=>286-v*U;
const mix=(t)=>[G[0]+(O[0]-G[0])*t,G[1]+(O[1]-G[1])*t];
const num=(v,d)=>nf(v,d==null?2:d),short=v=>nf(v,2).replace(/0+$/,'').replace(/[,.]$/,'');
function axes(g){S('line',{x1:X(0),x2:X(5),y1:Y(0),y2:Y(0),stroke:'#666'},g);S('line',{x1:X(0),x2:X(0),y1:Y(0),y2:Y(5),stroke:'#666'},g);
  [1,2,3,4,5].forEach(v=>{lab(g,X(v),Y(0)+18,String(v),'#888',null,13);lab(g,X(0)-10,Y(v)+5,String(v),'#888','end',13)})}
function line(g,m,b,c,w,dash){const a={x1:X(0),y1:Y(b),x2:X(5),y2:Y(5*m+b),stroke:c||C.yellow,'stroke-width':w||2.6};if(dash)a['stroke-dasharray']=dash;return S('line',a,g)}
function pts(g){D.forEach(d=>S('circle',{cx:X(d[0]),cy:Y(d[1]),r:6,fill:C.green,stroke:'#000'},g))}
const CX=[452,494,536,578];
function row(g,y,name,vals,c,sz){lab(g,346,y,name,c,'start',14);vals.forEach((v,i)=>{if(v!=null)lab(g,CX[i],y,v,c,null,sz||14)})}

/* ---------- 1. un numero per ogni retta ---------- */
BUILD.l03_sse={
  tex:R`⟦5|\cL(\Mm,\Bi)\;=\;⟧⟦4|\frac1N⟧⟦3|\sum_{i=1}^{N}⟧⟦2|\big(⟧⟦1|\Yy_i-⟧⟦0|(\Mm\Xs_i+\Bi)⟧⟦2|\big)^2⟧`,
  end:'One number for each line: the lower it is, the better the line explains the data.',
  steps:[
    {q:'Four data points and a trial line, with slope 0.5 and intercept 1.5. What does the line answer on data point number \\(i\\)?',add:[0],say:'The <b>prediction</b>: the input \\(\\Xs_i\\) times the slope \\(\\Mm\\), plus the intercept \\(\\Bi\\). On the third data point, which has input 3: 0.5 · 3 + 1.5 = 3.'},
    {q:'But the right answer for the third data point is 4. How far off was the line?',add:[1],say:'The <b>error</b> (or residual): the right answer \\(\\Yy_i\\) minus the prediction. On the four data points: 0, −0.5, 1, 0.5. They are the pink segments.'},
    {q:'Added up like this, positive and negative errors would cancel. How do we make them all costs?',add:[2],say:'Each error is <b>squared</b>: 0, 0.25, 1, 0.25. In the drawing it is the area of the square built on the segment.'},
    {q:'We need a verdict on the whole line, not on a single data point.',add:[3],say:'The squares of all \\(N\\) data points are <b>added up</b>: 0 + 0.25 + 1 + 0.25 = 1.5.'},
    {q:'With twice the data the sum would double, even with the same line.',add:[4],say:'We divide by the number of data points: the <b>mean</b>, 1.5 / 4 = 0.375. It is the average area of the squares.'},
    {q:'What happens to this number if we change the line?',add:[5],say:'It changes: it is the <b>cost</b> of the line, a function of slope and intercept. With slope 0.8 and intercept 1 it drops from 0.375 to 0.2.'}],
  scene(host){const sv=Svg(host,600,310,'Four data points, one line, the errors and the squares built on the errors'),bg=S('g',null,sv),g=S('g',null,sv);axes(bg);
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),mv=k===5?ez(clamp(fr/0.75,0,1)):0,w=mix(mv),m=w[0],b=w[1];
      const pr=D.map(d=>m*d[0]+b),e=D.map((d,i)=>d[1]-pr[i]),sq=e.map(v=>v*v),sum=sq.reduce((a,c)=>a+c,0),f=k===5?(v=>num(v,2)):short,sz=k===5?13:14;
      if(k>=2)D.forEach((d,i)=>{const s=Math.abs(e[i])*U*(k===2?t:1);if(s>0.5)S('rect',{x:X(d[0]),y:Math.min(Y(d[1]),Y(pr[i])),width:s,height:Math.abs(e[i])*U,fill:C.pink,opacity:.38,stroke:C.pink},g)});
      line(g,m,b);
      if(k===0){const a=t;S('line',{x1:X(3),x2:X(3),y1:Y(0),y2:Y(0)+(Y(pr[2])-Y(0))*a,stroke:C.yellow,'stroke-dasharray':'4 4'},g);if(a>0.8){S('circle',{cx:X(3),cy:Y(pr[2]),r:5,fill:C.yellow,stroke:'#000'},g);lab(g,X(3)+10,Y(pr[2])+20,'prediction 3',C.yellow,'start',14)}}
      if(k>=1)D.forEach((d,i)=>{const a=k===1?t:1;S('line',{x1:X(d[0]),x2:X(d[0]),y1:Y(pr[i]),y2:Y(pr[i])+(Y(d[1])-Y(pr[i]))*a,stroke:C.pink,'stroke-width':3.5},g)});
      pts(g);
      row(g,34,'data point',['1','2','3','4'],'#999');
      row(g,66,'prediction',pr.map(f),C.yellow,sz);
      if(k>=1)row(g,98,'error',e.map(f),'#fff',sz);
      if(k>=2)row(g,130,'square',sq.map(f),C.pink,sz);
      if(k>=3)lab(g,346,176,'sum of the squares: '+(k===5?num(sum,2):'1.5'),C.pink,'start',15);
      if(k>=4)lab(g,346,206,'mean: '+(k===5?num(sum/4,3):'0.375'),'#fff','start',16);
      if(k===5)lab(g,346,250,'slope '+num(m,2)+' · intercept '+num(b,2),C.yellow,'start',14)}}
};

/* ---------- 2. il fondo della conca: le due sensibilità a zero ---------- */
BUILD.l03_norm={
  tex:R`\begin{aligned}⟦1|\frac{\partial\cL}{\partial\Bi}⟧&⟦1|=\frac2N\sum_{i=1}^{N}(\Mm\Xs_i+\Bi-\Yy_i)⟧⟦3|\;=0⟧\\[.3em]⟦2|\frac{\partial\cL}{\partial\Mm}⟧&⟦2|=\frac2N\sum_{i=1}^{N}(\Mm\Xs_i+\Bi-\Yy_i)\,\Xs_i⟧⟦3|\;=0⟧\\[.5em]⟦4|\Bi^*⟧&⟦4|=\bar{\Yy}-\Mm^*\,\bar{\Xs}⟧\\[.3em]⟦5|\Mm^*⟧&⟦5|=\frac{\sum_i(\Xs_i-\bar{\Xs})(\Yy_i-\bar{\Yy})}{\sum_i(\Xs_i-\bar{\Xs})^2}⟧\end{aligned}`,
  end:'Two sensitivities set to zero, two formulas: the least squares line.',
  steps:[
    {q:'We are on the trial line. I raise the intercept slightly: the whole line goes up. How much does the cost change?',add:[1],say:'Every prediction rises by the same amount, and each square reacts in proportion to twice its error. The errors, prediction minus response, are 0, 0.5, −1, −0.5: they add up to −1, and the <b>sensitivity to the intercept</b> is 2/4 · (−1) = −0.5. It is negative: raising the line lowers the cost.'},
    {q:'And if I increase the slope slightly, keeping the intercept fixed?',add:[2],say:'The line rotates: on data point \\(i\\) the prediction rises in proportion to its input \\(\\Xs_i\\), so each error counts multiplied by \\(\\Xs_i\\). Here 0 · 1 + 0.5 · 2 − 1 · 3 − 0.5 · 4 = −4, and the <b>sensitivity to the slope</b> is 2/4 · (−4) = −2.'},
    {q:'As long as one of the two sensitivities is not zero, a small push still takes us down. And at the bottom of the bowl?',add:[3],say:'There no push helps: the two sensitivities are <b>zero together</b>. They are two equations in the two unknowns slope and intercept. Watch the two numbers as the line moves towards the bottom.'},
    {q:'What does the first equation say?',add:[4],say:'That the errors add up to zero: the line passes through the <b>point of the means</b>. The bar denotes a mean: here the mean of the inputs is 2.5 and that of the responses is 3. Once the slope is known, the intercept is already decided.'},
    {q:'And the second, once the intercept is substituted?',add:[5],say:'It gives the <b>slope</b>. The deviations of the inputs from the mean are −1.5, −0.5, 0.5, 1.5, those of the responses −1, −1, 1, 1. On top, the sum of the products: 4. Below, the sum of the squares: 5. So 4 / 5 = 0.8, and the intercept is 3 − 0.8 · 2.5 = 1.'}],
  scene(host){const sv=Svg(host,600,310,'The trial line shifted and rotated slightly, then the least squares line'),bg=S('g',null,sv),g=S('g',null,sv);axes(bg);
    const T=(y,s,c,sz)=>lab(g,346,y,s,c||'#fff','start',sz||14);
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),mv=k===2?ez(clamp(fr/0.8,0,1)):k>2?1:0,w=mix(mv),m=w[0],b=w[1];
      const er=D.map(d=>m*d[0]+b-d[1]),db=er.reduce((a,c)=>a+c,0)/2,dm=er.reduce((a,c,i)=>a+c*D[i][0],0)/2,cost=er.reduce((a,c)=>a+c*c,0)/4;
      D.forEach((d,i)=>S('line',{x1:X(d[0]),x2:X(d[0]),y1:Y(d[1]),y2:Y(m*d[0]+b),stroke:C.pink,'stroke-width':3,opacity:.85},g));
      if(k===0){const s=0.5-0.5*Math.cos(2*Math.PI*fr),db2=0.35*s;line(g,m,b+db2,C.orange,2,'6 4');D.forEach(d=>{if(db2>0.06)arrow(g,X(d[0])+12,Y(m*d[0]+b),X(d[0])+12,Y(m*d[0]+b+db2),C.orange,2)})}
      if(k===1){const s=0.5-0.5*Math.cos(2*Math.PI*fr),dm2=0.11*s;line(g,m+dm2,b,C.orange,2,'6 4');D.forEach(d=>{if(dm2*d[0]>0.06)arrow(g,X(d[0])+12,Y(m*d[0]+b),X(d[0])+12,Y((m+dm2)*d[0]+b),C.orange,2)})}
      line(g,m,b);
      if(k>=3){const a=k===3?t:1,cx=X(2.5),cy=Y(3);S('line',{x1:cx,x2:cx,y1:Y(0),y2:cy,stroke:'#888','stroke-dasharray':'3 4',opacity:a},g);S('line',{x1:X(0),x2:cx,y1:cy,y2:cy,stroke:'#888','stroke-dasharray':'3 4',opacity:a},g);
        S('path',{d:`M${cx-9} ${cy}h18M${cx} ${cy-9}v18`,stroke:'#fff','stroke-width':3,opacity:a},g)}
      if(k===4){const a=t,x1=X(2.5),y1=Y(3),x2=X(3.5),y2=Y(3.8);S('line',{x1,y1,x2:x1+(x2-x1)*a,y2:y1,stroke:C.teal,'stroke-width':2.5},g);if(a>0.5){const c=(a-0.5)*2;S('line',{x1:x2,y1,x2,y2:y1+(y2-y1)*c,stroke:C.teal,'stroke-width':2.5},g)}
        if(a>0.9){lab(g,(x1+x2)/2,y1+18,'1',C.teal,null,14);lab(g,x2+8,(y1+y2)/2+5,'0.8',C.teal,'start',14)}}
      pts(g);
      if(k===0){T(40,'errors (prediction − response)','#bbb');['0','0.5','−1','−0.5'].forEach((v,i)=>lab(g,362+i*58,68,v,C.pink,null,15));if(t>0.5){T(110,'sum: −1');T(140,'times 2/4:  −0.5',C.orange,16)}}
      if(k===1){T(40,'errors, each times its input','#bbb');['0 · 1','0.5 · 2','−1 · 3','−0.5 · 4'].forEach((v,i)=>lab(g,366+i*64,68,v,C.pink,null,14));if(t>0.5){T(110,'sum: 0 + 1 − 3 − 2 = −4');T(140,'times 2/4:  −2',C.orange,16)}}
      if(k>=2){T(40,'sensitivity to the intercept: '+num(db,2),C.orange,15);T(70,'sensitivity to the slope: '+num(dm,2),C.orange,15);T(112,'cost: '+num(cost,3),C.pink,15);T(142,'slope '+num(m,2)+' · intercept '+num(b,2),C.yellow)}
      if(k>=3){T(190,'mean of the inputs: 2.5','#fff');T(216,'mean of the responses: 3','#fff')}
      if(k===4&&t>0.6)T(258,'slope = 4 / 5 = 0.8',C.teal,15)}}
};

/* ---------- 3. le equazioni normali in forma di matrice ---------- */
BUILD.l03_mat={
  tex:R`\begin{aligned}⟦3|\Gr\cL(\Wv)⟧&⟦3|=2\,⟧⟦2|\Xm^\top(⟧⟦1|\Xm\Wv-\Yv⟧⟦2|)⟧⟦4|\;=\mathbf 0⟧\\[.4em]⟦4|\Xm^\top\Xm\,\Wv⟧&⟦4|=\Xm^\top\Yv⟧\\[.4em]⟦5|\Wv^*⟧&⟦5|=(\Xm^\top\Xm)^{-1}\,\Xm^\top\Yv⟧\end{aligned}`,
  end:'The normal equations and their solution: the same line as before, written for any number of features.',
  steps:[
    {q:'The same four data points, in a table. The column of 1s is for the intercept, which is the first weight. How wrong is the model on all the data together?',add:[1],say:'The product \\(\\Xm\\Wv\\) gives all the predictions at once; subtracting the responses \\(\\Yv\\) leaves the <b>vector of errors</b>. With the trial weights (1.5, 0.5): 0, 0.5, −1, −0.5.'},
    {q:'How sensitive is the cost to each weight? In the case of the line each error counted multiplied by its input.',add:[2],say:'Here it is the same, one column at a time: \\(\\Xm^\\top\\) multiplies each <b>column of \\(\\Xm\\) by the errors</b> and adds up. The column of 1s gives −1, the column of inputs gives −4: the two numbers from before.'},
    {q:'Only the 2 that comes from the square is missing.',add:[3],say:'It is the <b>gradient</b> of the sum of squares: one sensitivity for each weight. Here 2 · (−1, −4) = (−2, −8).'},
    {q:'At the bottom of the bowl all the sensitivities are zero. What equations come out?',add:[4],say:'Moving the responses to the other side gives the <b>normal equations</b>, one per weight. Here \\(\\Xm^\\top\\Xm\\) contains 4 (the number of data points), 10 (the sum of the inputs) and 30 (the sum of their squares); \\(\\Xm^\\top\\Yv\\) contains 12 and 34.'},
    {q:'How do we get the weights?',add:[5],say:'We solve the system: in symbols, we multiply by the <b>inverse</b> of \\(\\Xm^\\top\\Xm\\), when it exists. Out come intercept 1 and slope 0.8: 4 · 1 + 10 · 0.8 = 12 and 10 · 1 + 30 · 0.8 = 34. The errors now give zero with both columns.'}],
  scene(host){const sv=Svg(host,600,290,'The table of the four data points with predictions and errors, and the system of normal equations'),g=S('g',null,sv),cx=[100,160,285,400,510],ry=[92,120,148,176];
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),mv=k===4?ez(clamp(fr/0.75,0,1)):0,w=mix(mv),m=w[0],b=w[1],f=k===4?(v=>num(v,2)):short;
      const pr=D.map(d=>m*d[0]+b),er=D.map((d,i)=>pr[i]-d[1]),s1=er.reduce((a,c)=>a+c,0),s2=er.reduce((a,c,i)=>a+c*D[i][0],0);
      lab(g,300,26,'weights: intercept '+num(b,2)+' · slope '+num(m,2),C.yellow,null,15);
      const hot=k===1?(fr<0.5?0:1):-1;
      [0,1].forEach(j=>{if(hot===j)S('rect',{x:cx[j]-22,y:44,width:44,height:142,rx:6,fill:'rgba(88,196,221,.18)'},g)});
      if(k===1)S('rect',{x:cx[4]-34,y:44,width:68,height:142,rx:6,fill:'rgba(220,117,205,.18)'},g);
      lab(g,130,62,'columns of X',C.blue,null,13);lab(g,cx[2],62,'prediction',C.yellow,null,13);lab(g,cx[3],62,'response',C.green,null,13);lab(g,cx[4],62,'error',C.pink,null,13);
      S('line',{x1:60,x2:550,y1:70,y2:70,stroke:'#444'},g);
      D.forEach((d,i)=>{lab(g,cx[0],ry[i],'1',C.blue,null,15);lab(g,cx[1],ry[i],String(d[0]),C.blue,null,15);lab(g,cx[2],ry[i],f(pr[i]),C.yellow,null,15);lab(g,cx[3],ry[i],String(d[1]),C.green,null,15);
        const e=lab(g,cx[4],ry[i],f(er[i]),C.pink,null,15);if(k===0)e.setAttribute('opacity',t)});
      if(k===1||k===2){lab(g,60,216,'column of 1s times the errors:  0 + 0.5 − 1 − 0.5 = −1',hot===0||k===2?'#fff':'#777','start',14);
        if(fr>=0.5||k===2)lab(g,60,242,'column of inputs times the errors:  0 + 1 − 3 − 2 = −4','#fff','start',14)}
      if(k===2){const o=S('g',{opacity:t},g);lab(o,60,272,'gradient = 2 · (−1, −4) = (−2, −8)',C.teal,'start',15)}
      if(k>=3){const o=S('g',{opacity:k===3?t:1},g);lab(o,300,216,'4 · intercept + 10 · slope = 12','#fff',null,15);lab(o,300,242,'10 · intercept + 30 · slope = 34','#fff',null,15)}
      if(k===4)lab(g,300,272,'columns times errors:  '+num(s1,2)+'  e  '+num(s2,2),C.teal,null,15)}}
};

/* ---------- 4. dalla campana alla somma dei quadrati ---------- */
BUILD.l03_mle={
  tex:R`\begin{aligned}⟦2|p(\Yv\mid\Xm,\Wv)⟧&⟦2|=\prod_{i=1}^{N}⟧⟦1|\frac{1}{\sqrt{2\pi\Sg^2}}\exp\!\Big(\!-\frac{(\Yy_i-\Wv^\top\Xv_i)^2}{2\Sg^2}\Big)⟧\\[.5em]⟦3|\log p⟧&⟦3|=⟧⟦4|-\tfrac N2\log(2\pi\Sg^2)⟧⟦5|\,-\,\tfrac{1}{2\Sg^2}\sum_{i}(\Yy_i-\Wv^\top\Xv_i)^2⟧\end{aligned}`,
  end:'Maximizing the Gaussian likelihood is minimizing the sum of squared errors.',
  steps:[
    {q:'Each data point has its own bell curve, centred on the line. How "likely" is the third data point, which is 1 away from the trial line?',add:[1],say:'The <b>density</b> of the bell at the height of the point says so: the white bar. The exponent holds the squared error, with a minus sign: the farther the point is from the line, the shorter the bar. With \\(\\Sg=1\\) here it is 0.24.'},
    {q:'And the whole dataset?',add:[2],say:'The noise terms are independent, so the densities <b>multiply</b>: 0.40 · 0.35 · 0.24 · 0.35 = 0.012. It is the likelihood of this line.'},
    {q:'A product of many small numbers is awkward to handle. How do we turn it into a sum?',add:[3,4],say:'With the <b>logarithm</b>: it is increasing, so the point of maximum does not move. The first piece collects the constants in front of the bells: it does not contain the weights. Here it is −3.68.'},
    {q:'And the exponents?',add:[5],say:'The logarithm cancels the exponential: what is left are the <b>squared errors</b>, added up and with the sign changed. Here −1.5 / 2 = −0.75. In all −3.68 − 0.75 = −4.43, which is exactly the logarithm of 0.012.'},
    {q:'Which line makes this number largest?',add:[],say:'Only the second piece depends on the line, and it has a minus sign: to raise the total we must <b>lower the sum of squares</b>. On the least squares line the sum drops to 0.8 and the total rises to −4.08.'}],
  scene(host){const sv=Svg(host,600,310,'A Gaussian bell on each data point, centred on the line, and the density of each point'),bg=S('g',null,sv),g=S('g',null,sv);axes(bg);
    const A=92,phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI),cid='l03c'+Math.round(Math.random()*1e6),cp=S('clipPath',{id:cid},S('defs',null,sv));S('rect',{x:X(0),y:Y(5.2),width:5*U+10,height:5.2*U},cp);
    const T=(y,s,c,sz)=>lab(g,346,y,s,c||'#fff','start',sz||14);
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),mv=k===4?ez(clamp(fr/0.75,0,1)):0,w=mix(mv),m=w[0],b=w[1];
      const pr=D.map(d=>m*d[0]+b),de=D.map((d,i)=>phi(d[1]-pr[i])),prod=de.reduce((a,c)=>a*c,1),sse=D.reduce((a,d,i)=>a+(d[1]-pr[i])*(d[1]-pr[i]),0),c0=-2*Math.log(2*Math.PI),gc=S('g',{'clip-path':`url(#${cid})`},g);
      D.forEach((d,i)=>{const on=k>=1||i===2,a=k===0?(i===2?t:0):k===1&&i!==2?t:1;if(!on||a<0.02)return;let p='';for(let j=0;j<=60;j++){const z=-3+j/10;p+=(j?'L':'M')+(X(d[0])+A*phi(z)*a).toFixed(1)+' '+Y(pr[i]+z).toFixed(1)}
        S('path',{d:p+`L${X(d[0])} ${Y(pr[i]+3)}L${X(d[0])} ${Y(pr[i]-3)}Z`,fill:'rgba(202,163,232,.2)',stroke:C.purple,'stroke-width':1.5},gc);
        S('line',{x1:X(d[0]),x2:X(d[0])+A*de[i]*a,y1:Y(d[1]),y2:Y(d[1]),stroke:'#fff','stroke-width':3.5},gc)});
      line(g,m,b);pts(g);
      row(g,34,'data point',['1','2','3','4'],'#999');
      row(g,64,'density',de.map((v,i)=>k>=1||i===2?num(v,2):null),'#fff',13);
      if(k>=1)T(104,'product: '+num(prod,3),C.purple,15);
      if(k>=2)T(146,'constants: '+num(c0,2),'#bbb',15);
      if(k>=3){T(174,'− sum of squares / 2: '+num(-sse/2,2),C.pink,15);T(212,'logarithm of the product: '+num(c0-sse/2,2),'#fff',15)}
      if(k===4)T(254,'sum of the squares: '+num(sse,2),C.pink,15)}}
};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
/* etichetta con alone nero, per restare leggibile sopra le curve */
const labh=(g,x,y,t,c,an,sz)=>{const e=lab(g,x,y,t,c,an,sz);e.style.paintOrder='stroke';e.style.stroke='#000';e.style.strokeWidth='6px';e.style.strokeLinejoin='round';return e};

/* ---------- 1. il modello con le basis functions ---------- */
BUILD.l04_feat={
  tex:R`⟦4|\Yh\;=\;⟧⟦3|\sum_{j=1}^{k}⟧\ ⟦2|\Ws_j\,⟧⟦1|\Ph_j(\Xs)⟧`,
  end:'A curve with respect to the input, but each weight appears only multiplied by a number: the model stays linear in the weights.',
  steps:[
    {q:'A line cannot bend. What more can we give the model?',add:[1],say:'Some <b>basis functions</b> \\(\\Ph_j\\): new features computed from the input. Here there are three: 1, \\(\\Xs\\) and \\(\\Xs^2\\). For \\(\\Xs=0.5\\) they are 1, 0.5, 0.25.'},
    {q:'How much should each feature count?',add:[2],say:'A <b>weight</b> for each one says so, as in lesson 3. With the weights 1.62, −9.6, 12 the three contributions at 0.5 become 1.62, −4.8, 3.'},
    {q:'How do we go from the contributions to the prediction?',add:[3],say:'They are <b>added up</b>: 1.62 − 4.8 + 3 = −0.18. At every point the yellow curve is the sum of the three blue curves.'},
    {q:'What have we obtained?',add:[4],say:'The <b>prediction</b> \\(\\Yh\\): a parabola, built with the same recipe as the line. The features have changed, not the way of combining them.'}],
  scene(host){
    const p=Plot(host,{W:600,H:300,m:[44,12,14,38],xr:[0,1],yr:[-0.35,1.3],label:'Three basis functions, their weighted contributions and the sum'}),g=S('g',null,p.g);
    const B=[x=>1,x=>x,x=>x*x],Wt=[1.62,-9.6,12],x0=0.5,N1=['1','0.5','0.25'],N2=['1.62','−4.8','3'];
    return (k,fr,fin)=>{g.textContent='';
      const t=k===1?ez(clamp(fr/0.6,0,1)):k>1?1:0,grow=k===0?ez(clamp(fr/0.4,0,1)):1;
      p.yr=[-0.35+(-5.6+0.35)*t,1.3+(12.6-1.3)*t];
      const tk=t<0.02?[0,0.5,1]:t>0.98?[-4,0,4,8,12]:[0];p.axes([0,0.25,0.5,0.75,1],tk,'input x','');
      S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},g);
      S('line',{x1:p.sx(x0),x2:p.sx(x0),y1:p.ay,y2:p.ay+p.ah,stroke:'#666','stroke-dasharray':'4 4'},g);
      B.forEach((f,j)=>{const w=1+(Wt[j]-1)*t;
        S('path',{d:p.curve(x=>w*f(x),0,grow,120),fill:'none',stroke:C.blue,'stroke-width':2,opacity:k>=2?.75:1},g);
        if(grow>0.6){S('circle',{cx:p.sx(x0),cy:p.sy(w*f(x0)),r:5,fill:C.blue,stroke:'#000'},g);
          if(k===0||t>0.95)labh(g,p.sx(x0)+9,p.sy(w*f(x0))+5,k===0?N1[j]:N2[j],C.blue,'start',14)}});
      if(k>=2){const a=k===2?ez(clamp(fr/0.6,0,1)):1,fn=x=>Wt[0]+Wt[1]*x+Wt[2]*x*x;
        S('path',{d:p.curve(fn,0,a,160),fill:'none',stroke:C.yellow,'stroke-width':3},g);
        if(a>=0.5){S('circle',{cx:p.sx(x0),cy:p.sy(fn(x0)),r:6,fill:C.yellow,stroke:'#000'},g);labh(g,p.sx(x0)-11,p.sy(fn(x0))+19,'sum −0.18',C.yellow,'end',14)}}}}
};

/* ---------- 2. la gaussiana radiale ---------- */
BUILD.l04_rbf={
  tex:R`⟦5|\Ph_j(\Xs)\;=\;⟧⟦4|\exp\!\Big(-⟧⟦3|\frac{1}{2\Bw^2}\,⟧⟦2|\lVert⟧⟦1|\Xs-\mu_j⟧⟦2|\rVert^2⟧⟦4|\Big)⟧`,
  end:'A bell around the centre: it is 1 at the centre and fades as you move away, the faster the smaller the bandwidth.',
  steps:[
    {q:'We want a function that "lights up" only near a chosen point, the centre. What should it depend on?',add:[1],say:'On the <b>deviation from the centre</b> \\(\\mu_j\\). With the centre at 0.5 and the input at 0.7 the deviation is 0.2.'},
    {q:'Being on one side of the centre or the other must count the same.',add:[2],say:'We take the <b>squared distance</b>: 0.2² = 0.04. The double bars denote the length of a vector: they are needed when the input has several coordinates.'},
    {q:'Near or far compared with what? We need a unit of measure.',add:[3],say:'We divide by \\(2\\Bw^2\\), where \\(\\Bw\\) is the <b>bandwidth</b>, the typical width of the function (the 2 is a convention). With \\(\\Bw=0.2\\): 0.04 / 0.08 = 0.5.'},
    {q:'This number is 0 at the centre and grows as you move away. We need the opposite.',add:[4],say:'The <b>exponential</b> with a minus sign flips it: at the centre it is 1, and at 0.7 it is \\(e^{-0.5}\\), that is about 0.61.'},
    {q:'And if the bandwidth is halved?',add:[5],say:'The <b>basis function</b> narrows. With \\(\\Bw=0.1\\) the sum at 0.7 becomes 0.04 / 0.02 = 2, and the value drops from 0.61 to about 0.14.'}],
  scene(host){
    const p=Plot(host,{W:600,H:280,m:[44,12,14,38],xr:[0,1],yr:[-0.6,1.25],label:'The radial function built from the deviation from the centre'}),g=S('g',null,p.g),mu=0.5,x0=0.7;
    p.axes([0,0.25,0.5,0.75,1],[-0.5,0,0.5,1],'input x','');
    const F=[x=>x-mu,x=>(x-mu)*(x-mu),x=>(x-mu)*(x-mu)/0.08,x=>Math.exp(-(x-mu)*(x-mu)/0.08)];
    const NM=['deviation:','squared:','divided by 2σ²:','value:'];
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1));let fn,nm;
      if(k===0){fn=F[0];nm=NM[0]}
      else if(k<=3){const a=F[k-1],b=F[k];fn=x=>a(x)+(b(x)-a(x))*t;nm=t<0.5?NM[k-1]:NM[k]}
      else{const s=0.2-0.1*ez(clamp((fr-0.15)/0.6,0,1)),d=2*s*s;fn=x=>Math.exp(-(x-mu)*(x-mu)/d);nm='σ = '+nf(s,2)+' · value:'}
      S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},g);
      S('line',{x1:p.sx(mu),x2:p.sx(mu),y1:p.ay,y2:p.ay+p.ah,stroke:C.orange,'stroke-dasharray':'5 4'},g);lab(g,p.sx(mu)-8,p.ay+p.ah-10,'centre 0.5',C.orange,'end',13);
      S('line',{x1:p.sx(x0),x2:p.sx(x0),y1:p.sy(0),y2:p.sy(Math.min(fn(x0),1.25)),stroke:'#888','stroke-dasharray':'3 4'},g);
      S('path',{d:p.curve(fn,0,k===0?ez(clamp(fr/0.4,0,1)):1,240),fill:'none',stroke:C.blue,'stroke-width':2.6},g);
      const v=fn(x0);S('circle',{cx:p.sx(x0),cy:p.sy(v),r:6,fill:'#fff',stroke:'#000'},g);
      labh(g,p.sx(x0)+12,p.sy(v)+5,nm+' '+nf(v,2),'#fff','start',14)}}
};

/* ---------- 3. la decomposizione bias-varianza in un punto ---------- */
BUILD.l04_bv={
  tex:R`\begin{aligned}&⟦2|\mathbb E_{S,\Yy}\big[⟧⟦1|(\Yy-\Fh_S(\Xs))^2⟧⟦2|\big]⟧\\[.25em]&⟦3|=\;\Sg^2\quad\small\text{(noise)}⟧\\[.25em]&⟦4|+\;\big(\Ff(\Xs)-\Fb(\Xs)\big)^2\quad\small\text{(bias}^2\text{)}⟧\\[.25em]&⟦5|+\;\mathbb E_S\big[(\Fh_S(\Xs)-\Fb(\Xs))^2\big]\quad\small\text{(variance)}⟧\end{aligned}`,
  end:'The expected error at a point is the sum of three pieces: 0.16 + 1 + 0.32 = 1.48.',
  steps:[
    {q:'Let us fix an input. How wrong is a prediction on a new data point?',add:[1],say:'The <b>squared error</b>: observed output \\(\\Yy\\) minus the prediction \\(\\Fh_S(\\Xs)\\) of the model trained on dataset \\(S\\). Here the new data point is 2.3 and the model predicts 3.4: (2.3 − 3.4)² = 1.21.'},
    {q:'That number depends on which dataset we happened to get and on which new data point arrives. How do we judge the algorithm in general?',add:[2],say:'With the <b>mean</b> over all datasets \\(S\\) and over all new data points \\(\\Yy\\). Here five datasets give the predictions 2.2, 2.6, 3.0, 3.4, 3.8 and the mean squared error is 1.48. Where does it come from?'},
    {q:'First culprit: the new data points jitter around the truth, which here is 2. Even a perfect model would be wrong.',add:[3],say:'The <b>variance of the noise</b> \\(\\Sg^2\\). Here the noise has a typical size of 0.4, so 0.4² = 0.16. It does not depend on the model.'},
    {q:'Second culprit: even averaging all the models we do not reach the truth.',add:[4],say:'The squared <b>bias</b>: the distance between the truth \\(\\Ff(\\Xs)\\) and the average model \\(\\Fb(\\Xs)\\). Here the mean of the five predictions is 3: (2 − 3)² = 1.'},
    {q:'Third culprit: the individual models do not coincide with their average.',add:[5],say:'The <b>variance</b>: the mean of the squared deviations from the average model. The deviations are −0.8, −0.4, 0, 0.4, 0.8, the squares 0.64, 0.16, 0, 0.16, 0.64, their mean 0.32.'}],
  scene(host){
    const sv=Svg(host,600,300,'At a point: new data, predictions of five models, truth and average model'),g=S('g',null,sv);
    const X=v=>60+(v-1)*140,AY=150,P=[2.2,2.6,3.0,3.4,3.8],r=rng(7),D=[];
    for(let i=0;i<26;i++)D.push([clamp(2+0.4*r.n(),1.15,2.95),62+((i*37)%44)]);
    D[0]=[2.3,96];
    const BX=150,U=220,BY=262;
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1)),on=j=>k>j?1:k===j?t:0;
      S('line',{x1:X(1),x2:X(4.5),y1:AY,y2:AY,stroke:'#777'},g);[1,2,3,4].forEach(v=>{S('line',{x1:X(v),x2:X(v),y1:AY,y2:AY+5,stroke:'#777'},g);lab(g,X(v),AY+21,String(v),'#888',null,13)});
      /* dati nuovi */
      const nd=k===0?1:k===1?1+Math.floor(25*clamp(fr/0.7,0,1)):26;
      for(let i=0;i<nd;i++)S('circle',{cx:X(D[i][0]),cy:D[i][1],r:4.2,fill:C.purple,opacity:k>=3?.35:(k===2||i===0&&k===0?1:.8)},g);
      /* previsioni */
      const np=k===0?1:k===1?1+Math.floor(4.99*clamp(fr/0.6,0,1)):5,ord=[3,0,1,2,4];
      for(let i=0;i<np;i++)S('circle',{cx:X(P[ord[i]]),cy:AY,r:6.5,fill:C.yellow,stroke:'#000',opacity:k===2?.4:1},g);
      if(k===0){lab(g,X(2.3),50,'new data point: 2.3',C.purple,null,14);lab(g,X(3.4),AY+44,'one model predicts 3.4',C.yellow,null,14);
        S('line',{x1:X(2.3),x2:X(2.3)+(X(3.4)-X(2.3))*t,y1:122,y2:122,stroke:'#fff','stroke-width':3},g);if(t>0.8)lab(g,X(2.85),112,'(2.3 − 3.4)² = 1.21','#fff',null,14)}
      if(k===1){lab(g,X(2),50,'many new data points',C.purple,null,14);lab(g,X(3),AY+44,'five datasets, five predictions',C.yellow,null,14)}
      /* verità */
      if(k>=2){const a=on(2);S('line',{x1:X(2),x2:X(2),y1:AY+8-(AY+8-52)*a,y2:AY+8,stroke:'#fff','stroke-width':2.5},g);lab(g,X(2),AY+44,'truth 2','#fff',null,14)}
      if(k===2){const a=t;S('line',{x1:X(2)-56*a,x2:X(2)+56*a,y1:38,y2:38,stroke:C.purple,'stroke-width':3},g);[-1,1].forEach(s=>S('line',{x1:X(2)+s*56*a,x2:X(2)+s*56*a,y1:32,y2:44,stroke:C.purple,'stroke-width':3},g));lab(g,X(2),24,'typical size of the noise: ± 0.4',C.purple,null,14)}
      /* modello medio e bias */
      if(k>=3){const a=on(3);S('line',{x1:X(3),x2:X(3),y1:AY-28,y2:AY+8,stroke:C.yellow,'stroke-width':3.5,opacity:a},g);lab(g,X(3)+70,AY+44,'average of the models 3',C.yellow,null,14);
        S('line',{x1:X(2),x2:X(2)+(X(3)-X(2))*a,y1:AY-22,y2:AY-22,stroke:C.blue,'stroke-width':4},g);if(a>0.8)lab(g,X(2.5),AY-31,'bias 1',C.blue,null,14)}
      /* scarti dalla media */
      if(k>=4){const a=on(4);P.forEach((v,i)=>{const y=208+i*8;S('line',{x1:X(3),x2:X(3)+(X(v)-X(3))*a,y1:y,y2:y,stroke:C.teal,'stroke-width':3.5},g);S('circle',{cx:X(3)+(X(v)-X(3))*a,cy:y,r:3.5,fill:C.teal},g)});
        lab(g,X(3)-125,230,'deviations from the average',C.teal,'end',14)}
      /* barra dei tre pezzi */
      if(k>=1){const a=k===1?t:1;S('rect',{x:BX,y:BY,width:1.48*U*a,height:24,fill:'none',stroke:'#aaa'},g);lab(g,BX-10,BY+17,'expected error','#ddd','end',14);if(a>0.9)lab(g,BX+1.48*U+10,BY+17,'1.48','#fff','start',15)}
      [[2,0,0.16,C.purple,'0.16'],[3,0.16,1,C.blue,'1'],[4,1.16,0.32,C.teal,'0.32']].forEach(q=>{const a=on(q[0]);if(a<=0)return;
        S('rect',{x:BX+q[1]*U,y:BY,width:q[2]*U*a,height:24,fill:q[3]},g);if(a>0.9){const e=lab(g,BX+(q[1]+q[2]/2)*U,BY+17,q[4],'#000',null,14);e.style.fontWeight='600'}})}}
};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
/* etichetta con alone nero, per restare leggibile sopra le curve */
const labh=(g,x,y,t,c,an,sz)=>{const e=lab(g,x,y,t,c,an,sz);e.style.paintOrder='stroke';e.style.stroke='#000';e.style.strokeWidth='6px';e.style.strokeLinejoin='round';return e};

/* ---------- 1. la fascia attorno all'errore di test ---------- */
BUILD.l05_band={
  tex:R`\begin{aligned}&⟦1|\big|\cL_{\mathcal D}(\Ff)-\cL_{S_{te}}(\Ff)\big|⟧\\[.3em]&⟦2|\le\;\frac{1}{\sqrt{N_{te}}}⟧⟦3|\;\cdot\sqrt{\tfrac12\log(2/\delta)}⟧⟦4|\;\cdot\,(b-a)⟧\end{aligned}`,
  end:'With probability at least \\(1-\\delta\\), test error and true risk are closer than this.',
  steps:[
    {q:'A classifier is really wrong 20% of the time. We try it on a test set of 200 points: how far does the test error stray from the true risk?',add:[1],say:'The <b>distance</b> between the true risk and the test error. It depends on the test set we happened to get: here one gives 0.24, that is 0.04 of distance. The grey hill shows where the errors of many different test sets fall.'},
    {q:'How large can it be, at most? The more test points there are, the more the mean settles.',add:[2],say:'The band narrows as <b>one over the square root</b> of the number of test points \\(N_{te}\\). With 200 points it is 0.071; with 800, four times as many, it is 0.035: only half.'},
    {q:'"At most" with what confidence? Some unlucky test set will always fall outside.',add:[3],say:'We fix \\(\\delta\\), the <b>probability of falling outside</b> that we are willing to tolerate. With \\(\\delta=0.05\\) the factor is 1.36 and the band becomes 0.096. With \\(\\delta=0.01\\) it rises only to 1.63: the logarithm grows slowly.'},
    {q:'And if the loss were not a 0 or a 1?',add:[4],say:'What counts is the <b>scale of the loss</b>: \\(a\\) is the smallest value it can take on a point, \\(b\\) the largest. Here it is 0 or 1, so \\(b-a=1\\) and nothing changes. With a loss between 0 and 4 the band would be four times as wide.'}],
  scene(host){
    const p=Plot(host,{W:600,H:270,m:[14,34,14,40],xr:[0,0.4],yr:[0,1.1],label:'Where the test errors fall and the guaranteed band around the true risk'}),g=S('g',null,p.g),tp=S('g',null,p.top),pt=0.2;
    p.axes([0,0.1,0.2,0.3,0.4],null,'test error');
    return (k,fr,fin)=>{g.textContent='';tp.textContent='';const t=ez(clamp(fr/0.6,0,1));
      let N=200,c=1;
      if(k===1){const u=fr<0.5?ez(clamp((fr-0.08)/0.37,0,1)):1-ez(clamp((fr-0.58)/0.37,0,1));N=200*Math.pow(4,u)}
      let dl=2*Math.exp(-2);if(k>=2){dl=dl*Math.pow(0.05/dl,k===2?t:1);c=Math.sqrt(0.5*Math.log(2/dl))}
      const sd=Math.sqrt(pt*(1-pt)/N),hh=k===0?ez(clamp(fr/0.45,0,1)):1,bell=x=>0.9*hh*Math.exp(-(x-pt)*(x-pt)/(2*sd*sd)),eps=c/Math.sqrt(N);
      if(k>=1){const a=k===1?clamp(fr/0.08,0,1):1,x1=p.sx(pt-eps),x2=p.sx(pt+eps);S('rect',{x:x1,y:p.ay,width:x2-x1,height:p.ah,fill:'rgba(88,196,221,.2)',opacity:a},g);
        [x1,x2].forEach(x=>S('line',{x1:x,x2:x,y1:p.ay,y2:p.ay+p.ah,stroke:C.blue,'stroke-width':2,opacity:a},g))}
      S('path',{d:p.curve(bell,0,0.4,300)+`L${p.sx(0.4)} ${p.sy(0)}L${p.sx(0)} ${p.sy(0)}Z`,fill:'rgba(201,201,201,.45)',stroke:C.lg,'stroke-width':1.5},g);
      S('line',{x1:p.sx(pt),x2:p.sx(pt),y1:p.ay,y2:p.ay+p.ah,stroke:C.red,'stroke-width':2.5},g);lab(tp,p.sx(pt),p.ay-12,'true risk 0.20',C.red,null,14);
      if(k===0){const X=p.sx(0.24),Y=p.sy(1.0);S('line',{x1:X,x2:X,y1:p.sy(0),y2:Y,stroke:C.orange,'stroke-dasharray':'4 4'},g);S('circle',{cx:X,cy:p.sy(0)-7,r:6,fill:C.orange,stroke:'#000'},g);
        if(hh>0.9){const a=ez(clamp((fr-0.45)/0.3,0,1));S('line',{x1:p.sx(pt),x2:p.sx(pt)+(X-p.sx(pt))*a,y1:Y,y2:Y,stroke:'#fff','stroke-width':3},g);if(a>0.8)labh(g,X+9,Y+5,'distance 0.04','#fff','start',14)}
        labh(g,X+12,p.sy(0)-14,'one test set: 0.24',C.orange,'start',14)}
      const xr=p.ax+p.aw-8;lab(g,xr,p.ay+18,'test points: '+Math.round(N),'#ddd','end',14);
      if(k>=1)lab(g,xr,p.ay+40,'band: ± '+nf(eps,3),C.blue,'end',14);
      if(k>=2)lab(g,xr,p.ay+62,'δ = '+nf(dl,2),'#ddd','end',14);
      if(k>=3)lab(g,xr,p.ay+84,'loss between 0 and 1','#ddd','end',14)}}
};

/* ---------- 2. la garanzia per la scelta fra p modelli ---------- */
BUILD.l05_sel={
  tex:R`\begin{aligned}⟦1|\cL_{\mathcal D}\big(\Ff^{(\hat m)}\big)⟧\;&⟦2|\le\;\cL_{\mathcal D}\big(\Ff^{(m^*)}\big)⟧⟦3|\;+\;2\,\epsilon⟧\\[.5em]⟦4|\epsilon\;⟧&⟦4|=\;\sqrt{\frac{(b-a)^2\,\log(2p/\delta)}{2\,|S_{te}|}}⟧\end{aligned}`,
  end:'The chosen model can be worse than the best one, but by two bands at most. And the band grows very little with the number of models.',
  steps:[
    {q:'Among many models we keep the one with the lowest test error. What do we really care about in it?',add:[1],say:'Its <b>true risk</b>. Let us call the chosen model \\(\\hat m\\): here it has the lowest test error, 0.22, but its true risk (which we do not see) is 0.27. It was a little lucky.'},
    {q:'What do we compare it with?',add:[2],say:'With the <b>best model</b> of all, \\(m^*\\): the one with the lowest true risk, here 0.20. On the test set it did worse, 0.25, and this is why it was not chosen.'},
    {q:'How much worse can the chosen model be?',add:[3],say:'By <b>two bands</b>. Let \\(\\epsilon\\) be the half-width of the band in which test error and true risk stay together. The risk of \\(\\hat m\\) exceeds its test error by at most \\(\\epsilon\\); that error is the lowest of all; and that of \\(m^*\\) exceeds its risk by at most \\(\\epsilon\\).'},
    {q:'But the band must hold for all \\(p\\) models together, not for just one.',add:[4],say:'It is the band from before with \\(p\\) inside the <b>logarithm</b>. With 500 test points and \\(\\delta=0.05\\) it is 0.061 for one model and 0.077 for ten. The ceiling is 0.20 + 2 · 0.077, that is about 0.35. With a thousand models the band would be 0.103.'}],
  scene(host){
    const sv=Svg(host,600,250,'Test error and true risk of the chosen model and of the best model'),g=S('g',null,sv),X=v=>60+(v-0.1)*1650,Y1=92,Y2=160,AY=205;
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1));
      S('circle',{cx:96,cy:20,r:6,fill:C.orange},g);lab(g,108,25,'test error (we see it)',C.orange,'start',14);S('circle',{cx:330,cy:20,r:6,fill:C.red},g);lab(g,342,25,'true risk (we do not see it)',C.red,'start',14);
      S('line',{x1:X(0.1),x2:X(0.42),y1:AY,y2:AY,stroke:'#777'},g);[0.1,0.2,0.3,0.4].forEach(v=>{S('line',{x1:X(v),x2:X(v),y1:AY,y2:AY+5,stroke:'#777'},g);lab(g,X(v),AY+22,nf(v,1),'#999',null,13)});lab(g,X(0.26),AY+40,'error','#999',null,13);
      [['chosen|model',Y1],['best|model',Y2]].forEach(r=>r[0].split('|').forEach((w,i)=>lab(g,16,r[1]-4+18*i,w,'#ddd','start',14)));
      const eps=k<3?0.0607:k===3?0.0607+(0.0774-0.0607)*t:0.0774,ba=k===2?t:k>2?1:0;
      if(ba>0)[[0.22,Y1],[0.25,Y2]].forEach(q=>{S('rect',{x:X(q[0]-eps*ba),y:q[1]-11,width:(X(q[0]+eps*ba)-X(q[0]-eps*ba)),height:22,fill:'rgba(255,134,47,.22)',stroke:C.orange,'stroke-opacity':.6},g)});
      /* test */
      [[0.22,Y1,'0.22'],[0.25,Y2,'0.25']].forEach(q=>{S('circle',{cx:X(q[0]),cy:q[1],r:7,fill:C.orange,stroke:'#000'},g);lab(g,X(q[0]),q[1]-18,q[2],C.orange,null,14)});
      /* rischio vero */
      const a1=k===0?t:1,a2=k===1?t:k>1?1:0;
      const dm=(x,y,a,tt)=>{if(a<=0)return;S('rect',{x:X(x)-6,y:y-6,width:12,height:12,fill:C.red,stroke:'#000',opacity:a,transform:`rotate(45 ${X(x)} ${y})`},g);if(a>0.5)lab(g,X(x),y+30,tt,C.red,null,14)};
      dm(0.27,Y1,a1,'0.27');dm(0.20,Y2,a2,'0.20');
      if(k>=2&&ba>0.9){const xc=X(0.20+2*eps),ao=k===2?clamp((fr-0.5)/0.2,0,1):1;S('line',{x1:xc,x2:xc,y1:54,y2:AY,stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 4',opacity:ao},g);
        if(ao>0.5)lab(g,Math.min(xc,470),46,'ceiling: 0.20 + 2ε'+(k>=3?' = '+nf(0.20+2*eps,2):''),'#fff',null,14)}}}
};

/* ---------- 3. l'errore di cross-validation ---------- */
BUILD.l05_cv={
  tex:R`⟦4|\cL_{\text{cv}}\;=\;⟧⟦3|\frac1k\sum_{j=1}^{k}⟧\ ⟦1|\cL⟧_{⟦2|S_j⟧}⟦1|\big(\Ff⟧_{⟦2|S\setminus S_j⟧}⟦1|\big)⟧`,
  end:'The cross-validation error: the mean of the errors obtained by setting aside one fold at a time.',
  steps:[
    {q:'Let us start from what we can already do: a model, a loss, an error.',add:[1],say:'The <b>error of a model</b> on some data. For now it is a hold-out: degree 3 trained on 24 points and tried on the 6 set aside gets 0.193.'},
    {q:'Those 6 points were picked by chance. What if everyone took a turn?',add:[2],say:'The subscripts say who does what in round \\(j\\): the fold \\(S_j\\) acts as the <b>test</b> set, and the model is trained on all the rest, \\(S\\setminus S_j\\) (that is \\(S\\) without fold \\(j\\)). The other four rounds give 0.152, 0.149, 0.038, 0.264.'},
    {q:'Five rounds, five very different errors. Which one do we keep?',add:[3],say:'None in particular: their <b>mean</b>. Here (0.193 + 0.152 + 0.149 + 0.038 + 0.264) / 5 = 0.159.'},
    {q:'What have we obtained?',add:[4],say:'A single number for the model, the <b>cross-validation error</b>. Each point has been used for testing just once and for training all the other times.'}],
  scene(host){
    const sv=Svg(host,600,250,'Five rounds of cross-validation: in each a different fold is set aside'),g=S('g',null,sv),E=['0.193','0.152','0.149','0.038','0.264'],EV=[0.193,0.152,0.149,0.038,0.264],BX=92,BW=66,GAP=6,RY=j=>36+j*35;
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));
      S('rect',{x:BX,y:8,width:14,height:14,fill:C.orange},g);lab(g,BX+20,20,'test fold',C.orange,'start',13);S('rect',{x:BX+130,y:8,width:14,height:14,fill:'#8c8c8c'},g);lab(g,BX+150,20,'training','#bbb','start',13);
      const rows=k===0?1:k===1?1+4*clamp(fr/0.8,0,1):5;
      for(let j=0;j<5;j++){const a=clamp(rows-j,0,1);if(a<=0)continue;const gr=S('g',{opacity:a},g),y=RY(j);
        lab(gr,16,y+19,'round '+(j+1),'#ddd','start',14);
        for(let i=0;i<5;i++){const te=i===j;S('rect',{x:BX+i*(BW+GAP),y,width:BW,height:26,rx:3,fill:te?C.orange:'#8c8c8c',opacity:te?1:.55},gr);if(te){const e=lab(gr,BX+i*(BW+GAP)+BW/2,y+18,'6 points','#000',null,13);e.style.fontWeight='600'}}
        const bx=BX+5*(BW+GAP)+8;S('rect',{x:bx,y:y+5,width:EV[j]*160,height:16,fill:C.pink,opacity:.85},gr);lab(gr,bx+52,y+18,E[j],C.pink,'start',14)}
      if(k>=2){const bx=BX+5*(BW+GAP)+8,xm=bx+0.159*160,a=k===2?t:1;S('line',{x1:xm,x2:xm,y1:RY(0)-4,y2:RY(0)-4+(RY(4)+30-RY(0)+4)*a,stroke:'#fff','stroke-width':2,'stroke-dasharray':'5 4'},g);
        if(a>0.8)lab(g,300,236,'mean of the five errors: 0.796 / 5 = 0.159','#fff',null,15)}}}
};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* ---------- 1. il costo ridge: errore + lambda · somma dei quadrati dei pesi ---------- */
BUILD.l06_ridge={
  tex:R`⟦4|\min_{\Wv}\ \ ⟧⟦0|\frac{1}{2N}\sum_{i=1}^{N}\big(\Yy_i-\Xv_i^\top\Wv\big)^2⟧⟦1|\;+\;⟧⟦3|\Rl⟧⟦2|\sum_{j=1}^{d}\Ws_j^2⟧`,
  end:'Ridge regression: the error on the data, plus a penalty that grows with the square of the weights.',
  steps:[
    {q:'Two candidate models for the same data. Looking only at the data, which one is preferable?',add:[0],say:'The usual <b>error</b>: the mean of the squared differences between the responses \\(\\Yy_i\\) and the predictions \\(\\Xv_i^\\top\\Wv\\), divided by two. Model A gets 0.2 and B gets 0.8: so far A wins.'},
    {q:'But A uses large weights, 3 and −4; B uses small weights, 1 and −1. We need a number that says how large the weights are.',add:[2],say:'The <b>sum of the squares of the weights</b>. The square cancels the sign and makes large weights count a lot: for A it is 9 + 16 = 25, for B it is 1 + 1 = 2.'},
    {q:'How much should the size of the weights count compared with the error?',add:[1,3],say:'\\(\\Rl\\) decides, a positive number chosen by us: it multiplies the sum of squares, and the result (the <b>penalty</b>) is added to the error. With \\(\\Rl=0.1\\): A pays 0.2 + 2.5 = 2.7; B pays 0.8 + 0.2 = 1.0.'},
    {q:'Who wins, now?',add:[4],say:'We look for the <b>minimum</b> of the total over all possible weights. Between our two candidates B now wins: A is less wrong, but the gain does not pay for the penalty.'}],
  scene(host){const sv=Svg(host,600,275,'Two candidate models: error, sum of the squares of the weights and penalty'),g=S('g',null,sv),B=218,U=44,q=13,
      MD=[{n:'Model A',w:[3,-4],e:0.2,x:112},{n:'Model B',w:[1,-1],e:0.8,x:400}];
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.6,0,1)),lam=k<2?0:k===2?0.1*t:0.1;
      S('line',{x1:40,x2:560,y1:B,y2:B,stroke:'#777'},g);
      MD.forEach((m,i)=>{const ss=m.w[0]*m.w[0]+m.w[1]*m.w[1],he=m.e*U*(k===0?t:1),hp=lam*ss*U,x=m.x,win=k>=3&&i===1;
        lab(g,x+50,22,m.n,'#fff',null,16);lab(g,x+50,42,'weights '+String(m.w[0])+' and '+String(m.w[1]).replace('-','−'),C.yellow,null,14);
        S('rect',{x:x-22,y:B-he,width:44,height:he,fill:C.pink},g);
        if(hp>0.3)S('rect',{x:x-22,y:B-he-hp,width:44,height:hp,fill:C.orange},g);
        if(win){const a=ez(clamp(fr/0.5,0,1));S('rect',{x:x-28,y:B-he-hp-6,width:56,height:he+hp+6,fill:'none',stroke:'#fff','stroke-width':2.5,opacity:a,rx:4},g)}
        lab(g,x,B+20,'error '+nf(m.e,1),C.pink,null,14);
        if(k>=2){lab(g,x,B+40,'penalty '+nf(lam*ss,2),C.orange,null,14);lab(g,x,B-he-hp-(win?14:8),'total '+nf(m.e+lam*ss,2),'#fff',null,14)}
        if(k>=1){const a=k===1?t:1;let sx=x+44;m.w.forEach(v=>{const s=Math.abs(v)*q;S('rect',{x:sx,y:B-s,width:s,height:s,fill:C.orange,opacity:.5*a,stroke:C.orange,'stroke-width':1.5},g);sx+=s+8});
          const e=lab(g,x+44,B+20,m.w.map(v=>v*v).join(' + ')+' = '+ss,C.orange,'start',14);e.style.opacity=a}});
      if(k>=2)lab(g,300,104,'λ = '+nf(lam,2),C.orange,null,17)}}};

/* ---------- scena comune: un solo peso, pendenza dell'errore contro pendenza della multa ---------- */
function pull(host,label){
  const p=Plot(host,{W:600,H:322,m:[40,12,14,98],xr:[-0.6,3.2],yr:[-0.2,3.2],label});p.axes([0,1,2,3],[0,1,2,3]);lab(p.top,p.ax+p.aw-4,p.ay+16,'cost','#c9c9c9','end',14);
  S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},p.bg);
  const g=S('g',null,p.g),s=S('g',null,p.top),note=H('div',{class:'sub'},host.parentNode);note.style.minHeight='1.5em';note.style.color='#fff';
  lab(p.top,p.ax+p.aw,p.ay+p.ah+36,'weight w','#c9c9c9','end',14);
  const KP=90,Y1=276,Y2=304;
  /* o: a, w, err(w), pen(w) oppure null, dpen (pendenza della multa in w), sum (mostra la somma), op (opacità multa), os (opacità somma), eq */
  function draw(o){g.textContent='';s.textContent='';const X=p.sx(o.w),tot=w=>o.err(w)+(o.pen?o.pen(w):0);
    S('line',{x1:p.sx(o.a),x2:p.sx(o.a),y1:p.ay,y2:p.ay+p.ah,stroke:C.pink,'stroke-dasharray':'4 4',opacity:.7},g);
    S('path',{d:p.curve(o.err,-0.6,3.2,200),fill:'none',stroke:C.pink,'stroke-width':2.2},g);
    if(o.pen)S('path',{d:p.curve(o.pen,-0.6,3.2,200),fill:'none',stroke:C.orange,'stroke-width':2.2,opacity:o.op},g);
    if(o.sum)S('path',{d:p.curve(tot,-0.6,3.2,400),fill:'none',stroke:'#fff','stroke-width':2.8,opacity:o.os},g);
    const yv=o.sum?tot(o.w):o.err(o.w),Y=p.sy(yv);
    S('line',{x1:X,x2:X,y1:Y,y2:p.ay+p.ah,stroke:'#999','stroke-dasharray':'3 4'},g);
    S('circle',{cx:X,cy:Y,r:7,fill:C.yellow,stroke:'#000','stroke-width':1.5},g);
    if(o.eq)lab(g,X,Y-16,'balance','#fff',null,14);
    const de=o.w-o.a,L1=-de*KP;
    if(Math.abs(L1)>3)arrow(s,X,Y1,X+L1,Y1,C.pink,3);S('circle',{cx:X,cy:Y1,r:4,fill:'#fff'},s);
    lab(s,Math.max(X,X+L1)+10,Y1+5,'error: slope '+nf(de,2),C.pink,'start',14);
    if(o.pen&&o.op>0.05){const L2=o.dpen*KP*o.op;if(L2>3)arrow(s,X,Y2,X-L2,Y2,C.orange,3);S('circle',{cx:X,cy:Y2,r:4,fill:'#fff'},s);
      lab(s,X+10,Y2+5,'penalty: slope +'+nf(o.dpen,2),C.orange,'start',14)}
    note.textContent=o.note||''}
  return draw}

/* ---------- 2. ridge su un peso solo: le due pendenze si bilanciano, il peso viene diviso ---------- */
BUILD.l06_shrink={
  tex:R`\begin{gathered}⟦0|(\Ws-a)⟧⟦1|\;+\;2\,\Rl\,\Ws⟧⟦2|\;=\;0⟧\\[.6em]⟦3|\Ws^*\;=\;\frac{a}{1+2\,\Rl}⟧\end{gathered}`,
  end:'Ridge divides the weight by a number greater than 1: it shrinks it, but does not zero it.',
  steps:[
    {q:'A single weight. Without the penalty the best value is 2. If I shift it slightly, how much does the error change?',add:[0],say:'By the <b>slope of the error</b>: the distance \\(\\Ws-a\\) from the best value \\(a\\). At 2 it is zero; at 1 it is −1: there increasing the weight would lower the error. The pink arrow shows which way the error goes down.'},
    {q:'And the penalty, how much does it change with the same shift?',add:[1],say:'By the <b>slope of the penalty</b> \\(\\Rl\\Ws^2\\), which is \\(2\\Rl\\Ws\\): proportional to the weight. With \\(\\Rl=0.5\\), at 1 it is +1: the penalty goes down moving towards zero (orange arrow).'},
    {q:'Where does the weight stop?',add:[2],say:'Where the two slopes <b>cancel</b> each other, and moving no longer pays in either direction. Here it happens at 1: −1 + 1 = 0. It is the bottom of the white curve, the sum of error and penalty.'},
    {q:'What is that point, in general?',add:[3],say:'Solving, we find the value without the penalty <b>divided by</b> \\(1+2\\Rl\\). With \\(\\Rl=0.5\\): 2 / 2 = 1. Watch \\(\\Rl\\) rise to 2: the weight drops to 0.4, but dividing never gives zero.'}],
  scene(host){const draw=pull(host,'Cost, ridge penalty and their sum as a function of a single weight'),a=2,err=w=>0.5*(w-a)*(w-a);
    return (k,fr,fin)=>{const t=ez(clamp(fr/0.6,0,1));
      if(k===0)return draw({a,w:2-t,err});
      let lam=0.5;if(k===3)lam=fr<0.25?0.5*(1-ez(fr/0.25)):2*ez(clamp((fr-0.25)/0.65,0,1));
      const w=k===3?a/(1+2*lam):1,pen=x=>lam*x*x;
      draw({a,w,err,pen,dpen:2*lam*w,op:k===1?t:1,sum:k>=2,os:k===2?t:1,eq:k===2&&fr>0.5,
        note:k===3?'λ = '+nf(lam,2)+' · best weight: 2 / '+nf(1+2*lam,2)+' = '+nf(w,2):''})}}};

/* ---------- 3. lasso su un peso solo: la multa spinge sempre con la stessa forza ---------- */
BUILD.l06_lasso={
  tex:R`\begin{gathered}⟦0|(\Ws-a)⟧⟦1|\;+\;\Rl⟧⟦2|\;=\;0⟧\\[.6em]⟦2|\Ws^*\;=\;a-\Rl⟧⟦3|\qquad\text{but}\quad\Ws^*=0\ \ \text{if}\ \ a\le\Rl⟧\end{gathered}`,
  end:'The lasso takes a fixed amount off the weight; if the weight is smaller than that amount, it zeroes it.',
  steps:[
    {q:'The same weight as before: without the penalty the best value is 2. The slope of the error has not changed.',add:[0],say:'It is still the distance \\(\\Ws-a\\) from the best value. At 1.5 it is −0.5: the error goes down moving towards 2.'},
    {q:'Now the penalty is the absolute value of the weight, times \\(\\Rl\\). What is its slope?',add:[1],say:'For a positive weight it is always <b>the same</b>, \\(\\Rl\\): here 0.5, far from zero just as one step from zero. Watch the orange arrow as the weight moves: it never shortens. With ridge, near zero, it vanished.'},
    {q:'Where does the weight stop?',add:[2],say:'Where the two slopes cancel: \\(\\Ws-a=-\\Rl\\). The weight is the value without the penalty <b>minus</b> \\(\\Rl\\): 2 − 0.5 = 1.5. A fixed amount less, not a division.'},
    {q:'And if the value without the penalty is smaller than \\(\\Rl\\)?',add:[3],say:'Subtracting would take us below zero, but the weight <b>stops at zero</b>. With \\(a=0.3\\) the error pulls to the right with at most 0.3, the penalty towards zero with 0.5: the penalty wins, all the way.'}],
  scene(host){const draw=pull(host,'Cost, lasso penalty and their sum as a function of a single weight'),lam=0.5,pen=x=>lam*Math.abs(x);
    return (k,fr,fin)=>{const t=ez(clamp(fr/0.6,0,1));let a=2;const err=w=>0.5*(w-a)*(w-a);
      if(k===0)return draw({a,w:2-0.5*t,err});
      if(k===1){const u=Math.sin(Math.PI*clamp(fr/0.9,0,1));return draw({a,w:1.5-1.2*u*u,err,pen,dpen:lam,op:ez(clamp(fr/0.25,0,1))})}
      if(k===2)return draw({a,w:1.5,err,pen,dpen:lam,op:1,sum:true,os:t,eq:fr>0.5});
      a=2-1.7*ez(clamp(fr/0.85,0,1));const w=Math.max(0,a-lam);
      draw({a,w,err,pen,dpen:lam,op:1,sum:true,os:1,note:'without the penalty: '+nf(a,2)+' · with the penalty: '+(w>1e-9?nf(a,2)+' − 0.50 = '+nf(w,2):'exactly zero')})}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
const sig=z=>1/(1+Math.exp(-z));

/* ---------- 1. dal punteggio alla probabilità: la sigmoide in tre mosse ---------- */
BUILD.l07_sigmoid={
  tex:R`\begin{gathered}⟦0|z⟧⟦1|\to e^{-z}⟧⟦2|\,\to 1{+}e^{-z}⟧⟦3|\,\to\frac{1}{1{+}e^{-z}}⟧⟦4|\,=\sigma(z)⟧\\[.7em]⟦5|P(\Yy=1\mid\Xv)\;=\;\sigma(\Wv^\top\Xv+\Ws_0)⟧\end{gathered}`,
  end:'Logistic regression: the linear score, passed through the sigmoid, becomes a probability.',
  steps:[
    {q:'The score can be any number, even negative or greater than 1. A probability cannot.',add:[0],say:'Let us call \\(z\\) the <b>score</b>. We follow two examples, \\(z=1\\) and \\(z=-1\\): as it stands, the second falls outside the green band between 0 and 1, where probabilities live.'},
    {q:'First move: get rid of negative numbers.',add:[1],say:'The <b>exponential</b> is always positive. It is applied to \\(-z\\), so that high scores give small numbers: 1 becomes 0.37 and −1 becomes 2.72.'},
    {q:'A number greater than 1 has one merit: its reciprocal lies between 0 and 1. Let us bring everything above 1.',add:[2],say:'We <b>add 1</b>: 0.37 becomes 1.37 and 2.72 becomes 3.72. Now the whole curve lies above 1.'},
    {q:'Last move: flip it.',add:[3],say:'We take the <b>reciprocal</b>: 1 / 1.37 = 0.73 and 1 / 3.72 = 0.27. The whole curve has entered the band between 0 and 1, and high scores give values close to 1.'},
    {q:'This function has a name.',add:[4],say:'It is the <b>sigmoid</b>, written \\(\\sigma\\). At \\(z=0\\) it is 1 / (1 + 1) = ½. It is symmetric: the two examples together make 1, because 0.73 + 0.27 = 1.'},
    {q:'What do we put inside it?',add:[5],say:'The linear score of the customer. With weight 4 and intercept −6, a balance of 2 (thousand dollars) gives \\(z=4\\cdot 2-6=2\\): the <b>probability</b> of default is \\(\\sigma(2)=0.88\\).'}],
  scene(host){const p=Plot(host,{W:600,H:300,m:[40,12,14,40],xr:[-6,6],yr:[-1.5,4.2],label:'From the score to the sigmoid: exponential, plus one, reciprocal'}),g=S('g',null,p.g);
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.6,0,1)),zoom=k>3?1:k===3?ez(clamp((fr-0.5)/0.4,0,1)):0,u=ez(clamp(fr/0.45,0,1));
      const f=k===0?z=>z:k===1?z=>(1-t)*z+t*Math.exp(-z):k===2?z=>Math.exp(-z)+t:k===3?z=>{const q=1+Math.exp(-z);return (1-u)*q+u/q}:sig;
      p.yr[0]=-1.5+1.38*zoom;p.yr[1]=4.2-3*zoom;p.axes([-6,-4,-2,0,2,4,6],zoom>0.5?[0,0.5,1]:[-1,0,1,2,3,4],'score z');
      S('rect',{x:p.ax,y:p.sy(1),width:p.aw,height:p.sy(0)-p.sy(1),fill:'rgba(131,193,103,.16)'},g);
      [0,1].forEach(v=>S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(v),y2:p.sy(v),stroke:C.green,'stroke-dasharray':'4 4',opacity:.8},g));
      if(!(k===3&&u>0.01&&u<0.99))lab(g,p.ax+10,p.sy(0.5)+5,'probabilities live here',C.green,'start',13);
      S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},g);
      S('path',{d:p.curve(f,-6,6,300),fill:'none',stroke:C.yellow,'stroke-width':2.8},g);
      if(k<5)[1,-1].forEach(z0=>{const v=f(z0),X=p.sx(z0),Y=p.sy(v),inc=f(z0+0.05)>f(z0-0.05);
        S('line',{x1:X,x2:X,y1:Y,y2:p.ay+p.ah,stroke:'#888','stroke-dasharray':'3 4'},g);S('circle',{cx:X,cy:Y,r:6,fill:'#fff',stroke:'#000','stroke-width':1.5},g);
        if(z0>0)lab(g,X+11,inc?Y+21:Y-10,nf(v,2),'#fff','start',15);else lab(g,X-11,inc?Y-10:Y+21,nf(v,2),'#fff','end',15)});
      else{const X=p.sx(2),Y=p.sy(sig(2)),a=ez(clamp(fr/0.5,0,1));
        S('path',{d:`M${X} ${p.ay+p.ah}V${Y}H${p.ax}`,fill:'none',stroke:'#aaa','stroke-dasharray':'3 4',opacity:a},g);
        S('circle',{cx:X,cy:Y,r:7,fill:'#fff',stroke:'#000','stroke-width':1.5},g);
        const e=lab(g,X+14,p.sy(0.45),'z = 2  →  σ(2) = 0.88','#fff','start',15);e.style.opacity=a}}}};

/* ---------- 2. dalla probabilità dei dati alla log loss ---------- */
BUILD.l07_logloss={
  tex:R`⟦4|\cL(\Wv)\;=\;-⟧⟦3|\sum_{i=1}^{N}⟧⟦1|\Big[\,\Yy_i\,⟧⟦2|\log⟧⟦0|p_i⟧⟦1|\;+\;(1-\Yy_i)\,⟧⟦2|\log⟧⟦0|(1-p_i)⟧⟦1|\,\Big]⟧`,
  end:'The log loss: how little the model believed the true answers, added up over all the customers.',
  steps:[
    {q:'Four customers, and for each the probability of default \\(p\\) stated by the model. How much probability had it given to the true answer?',add:[0],say:'If the customer defaults it is \\(p_i\\) itself; if the customer repays it is the rest, \\(1-p_i\\). For the four customers: 0.9, 0.6, 0.8, 0.3. The last one is a mistake: the model put default at 70% and the customer repaid.'},
    {q:'Two cases, two expressions. Can they be written as one?',add:[1],say:'Yes, using the answer as a <b>switch</b>: \\(\\Yy_i\\) is 1 or 0, and \\(1-\\Yy_i\\) the opposite. One of the two terms always switches off: with \\(\\Yy_i=1\\) what is left is \\(p_i\\), with \\(\\Yy_i=0\\) what is left is \\(1-p_i\\).'},
    {q:'A good model gets all the customers right together: we multiply, 0.9 × 0.6 × 0.8 × 0.3 ≈ 0.13. With a thousand customers, though, the product would be a tiny number.',add:[2],say:'We move to the (natural) <b>logarithm</b>, which turns products into sums without changing which weights are the best. The four probabilities become −0.11, −0.51, −0.22, −1.20: the lower the probability, the more negative the number.'},
    {q:'The logarithm of a product is the sum of the logarithms.',add:[3],say:'The contributions of the customers are <b>added up</b>: −0.11 − 0.51 − 0.22 − 1.20 = −2.04, which is exactly the logarithm of 0.13. The best weights are those that bring this number highest.'},
    {q:'We are used to minimizing a cost, not to maximizing.',add:[4],say:'It is enough to <b>change sign</b>: here is the <b>log loss</b>, here 2.04. Each customer pays \\(-\\log\\) of the probability given to their true answer. The one confidently misjudged pays 1.20: more than the other three put together (0.84).'}],
  scene(host){const sv=Svg(host,600,300,'Four customers: probability of the true answer, logarithm and cost'),g=S('g',null,sv),D=[{y:1,p:0.9},{y:1,p:0.6},{y:0,p:0.2},{y:0,p:0.7}],X=i=>105+i*130,B=168,UP=95,UL=55;
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.6,0,1));S('line',{x1:30,x2:570,y1:B,y2:B,stroke:'#777'},g);
      D.forEach((d,i)=>{const q=d.y?d.p:1-d.p,L=-Math.log(q),x=X(i);
        lab(g,x,20,d.y?'defaults, y = 1':'repays, y = 0',d.y?C.orange:C.blue,null,14);lab(g,x,40,'model: p = '+nf(d.p,1),'#ddd',null,14);
        if(k<4||t<1){const h=q*UP*(k===0?t:1),o=k===4?1-t:1;S('rect',{x:x-20,y:B-h,width:40,height:h,fill:C.green,opacity:o},g);
          const e=lab(g,x,B-h-7,(d.y?'p = ':'1 − p = ')+nf(q,1),C.green,null,14);e.style.opacity=o}
        if(k===1){const e=lab(g,x,B+22,d.y+' · '+nf(d.p,1)+' + '+(1-d.y)+' · '+nf(1-d.p,1),'#fff',null,14);e.style.opacity=t}
        if(k===2||k===3){const len=L*UL*(k===2?t:1);S('rect',{x:x-20,y:B,width:40,height:len,fill:C.teal},g);lab(g,x,B+len+18,nf(-L,2),C.teal,null,14)}
        if(k===4){const s=-1+2*t,len=Math.abs(s)*L*UL;
          if(s<0){S('rect',{x:x-20,y:B,width:40,height:len,fill:C.teal},g);lab(g,x,B+len+18,nf(-L,2),C.teal,null,14)}
          else{S('rect',{x:x-20,y:B-len,width:40,height:len,fill:C.pink},g);if(t>0.9)lab(g,x,B-len-7,nf(L,2),C.pink,null,14)}}});
      if(k===2)lab(g,300,286,'all together: 0.9 × 0.6 × 0.8 × 0.3 ≈ 0.13','#fff',null,15);
      if(k===3)lab(g,300,286,'sum of the logarithms: −2.04 = log 0.13','#fff',null,15);
      if(k===4&&t>0.5)lab(g,300,286,'log loss: 0.11 + 0.51 + 0.22 + 1.20 = 2.04',C.pink,null,15)}}};

/* ---------- 3. il gradiente: tre sensibilità in catena ---------- */
BUILD.l07_grad={
  tex:R`\begin{gathered}⟦3|\frac{\partial\cl_i}{\partial\Ws}\;=\;⟧⟦0|\Xs_i⟧⟦1|\;\cdot\;p_i(1-p_i)⟧⟦2|\;\cdot\;\frac{p_i-\Yy_i}{p_i(1-p_i)}⟧\\[.5em]⟦4|=\;(p_i-\Yy_i)\,\Xs_i⟧\\[.7em]⟦5|\Gr\cL(\Wv)\;=\;\sum_{i=1}^{N}\big(\sigma(\Wv^\top\Xv_i)-\Yy_i\big)\,\Xv_i⟧\end{gathered}`,
  end:'The gradient of the log loss: for each customer, (prediction − answer) × input.',
  steps:[
    {q:'The cost depends on the weight through a chain: weight, score, probability, cost. First link: if I shift the weight slightly, how much does the score change?',add:[0],say:'The score is weight × input + intercept, so it changes <b>\\(\\Xs_i\\) times as much</b>. This customer has balance 2: taking the weight from 4 to 4.01 raises the score by 0.02.'},
    {q:'Second link: how sensitive is the probability to the score?',add:[1],say:'It is the slope of the sigmoid, which is <b>\\(p(1-p)\\)</b>: large halfway up, almost zero at the ends. Here 0.881 × 0.119 ≈ 0.105, and the probability rises by 0.02 × 0.105 ≈ 0.0021.'},
    {q:'Third link: how sensitive is the cost to the probability?',add:[2],say:'It is the slope of the log loss. For a customer with \\(\\Yy=1\\) the cost is \\(-\\log p\\) and the fraction reduces to \\(-1/p\\): here −1.14. Raising the probability lowers the cost, by about 0.0024.'},
    {q:'Three sensitivities in a row. What is the overall effect of the weight on the cost \\(\\cl_i\\) of this customer?',add:[3],say:'They are <b>multiplied</b>, link after link: 2 × 0.105 × (−1.14) ≈ −0.24. It is negative: increasing the weight lowers the cost of this customer.'},
    {q:'In the product there is a term that appears both above and below.',add:[4],say:'\\(p(1-p)\\) <b>cancels</b>, and what is left is (prediction − answer) × input: (0.88 − 1) × 2 = −0.24. The same number, without going through the chain.'},
    {q:'So far one customer and one weight. And with all of them?',add:[5],say:'We <b>add up</b> over the customers and repeat for every weight: the sensitivities are gathered into a vector, the gradient of the log loss. In place of \\(p_i\\) it is written out as \\(\\sigma(\\Wv^\\top\\Xv_i)\\).'}],
  scene(host){const sv=Svg(host,600,232,'The chain weight, score, probability, cost and how a small shift propagates'),g=S('g',null,sv),X=[75,225,375,525],
      T=['weight w','score z','probability p','cost'],V0=[4,2,0.8808,0.1269],V1=[4.01,2.02,0.8829,0.1246],DG=[2,2,3,3],CL=[C.yellow,'#fff',C.green,C.pink],
      MU=['× 2','× 0.105','× (−1.14)'],DL=['+0.01','+0.02','+0.0021','−0.0024'],
      CP=['the weight rises by 0.01  →  the score rises by 0.02','the score rises by 0.02  →  the probability rises by 0.0021','the probability rises by 0.0021  →  the cost drops by 0.0024','2 × 0.105 × (−1.14) ≈ −0.24','(0.88 − 1) × 2 = −0.24','(prediction − answer) × input, added up over all the customers'];
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.6,0,1)),nud=i=>k>=3||i<=k||(i===k+1&&t>0.9);
      for(let j=0;j<3;j++){const act=k>=3||j===k,x1=X[j]+62,x2=X[j+1]-62;arrow(g,x1,78,x2,78,act?'#fff':'#777',2.5);
        if(j<=k||k>=3){const e=lab(g,(X[j]+X[j+1])/2,32,MU[j],k===4&&j>0?'#999':'#fff',null,15);e.style.opacity=j===k&&k<3?t:1}
        if(j===k&&k<3&&t<1)S('circle',{cx:X[j]+58+(X[j+1]-X[j]-116)*t,cy:78,r:5,fill:C.orange},g)}
      X.forEach((x,i)=>{const n=nud(i);S('rect',{x:x-58,y:46,width:116,height:64,rx:8,fill:'#161616',stroke:n?CL[i]:'#666','stroke-width':n?2:1.2},g);
        lab(g,x,68,T[i],'#bbb',null,14);lab(g,x,96,nf(n?V1[i]:V0[i],DG[i]),CL[i],null,19);
        if(n)lab(g,x,132,DL[i],CL[i],null,15)});
      const e=lab(g,300,176,CP[k],'#fff',null,16);e.style.opacity=k>=3?ez(clamp(fr/0.4,0,1)):1;
      lab(g,300,214,'customer who defaults (y = 1), balance x = 2; model with weight 4 and intercept −6','#c9c9c9',null,14)}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* ---------- 1. il margine di un punto: punteggio → distanza → per l'etichetta ---------- */
BUILD.l8_margin={
  tex:R`⟦4|\Gk_i\;=\;⟧⟦3|\Yy_i\,\big(⟧⟦1|\Wv^\top\Xv_i+\Bi⟧⟦3|\big)⟧⟦2|\;\big/\;\lVert\Wv\rVert⟧`,
  end:'The margin of a point: how far it is from the boundary, with a plus sign if it is on the right side.',
  steps:[
    {q:'A boundary and two points: A of class +1, B of class −1. Which side of the boundary is each on?',add:[1],say:'The <b>score</b> says so: weights times features, plus the intercept. With \\(\\Wv=(3,\\,4)\\) and \\(\\Bi=-10\\), for A = (4, 2) it is 3·4 + 4·2 − 10 = 10, for B = (1, 0.5) it is 3 + 2 − 10 = −5. Plus sign: the side \\(\\Wv\\) points towards.'},
    {q:'But 10 is not a distance: doubling weights and intercept leaves the boundary where it is and the score becomes 20.',add:[2],say:'We divide by the <b>length of the weights</b>, here \\(\\sqrt{3^2+4^2}=5\\). Now the number no longer depends on the scale: A is 10 / 5 = 2 away, B is −5 / 5 = −1 away. It is the signed distance.'},
    {q:'B is on the right side, yet its distance is negative. How do we say "on the right side" with a single number?',add:[3],say:'We multiply by the <b>label</b>. For B: (−1) · (−1) = 1. For A: (+1) · 2 = 2. Positive means the right side, whatever the class.'},
    {q:'What do we call this number?',add:[4],say:'It is the <b>margin</b> of the point. The smallest of all, here that of B which is 1, is the margin of the classifier: half the width of the street.'}],
  scene(host){const sv=Svg(host,600,300,'A boundary, two points and their distances from the boundary'),g=S('g',null,sv),u=52,X=x=>40+(x+0.5)*u,Y=y=>268-(y+0.6)*u;
    const A=[4,2],B=[1,0.5],fA=[2.8,0.4],fB=[1.6,1.3],L1=[-0.5,2.875],L2=[4.1333,-0.6],n=[0.6,0.8];
    const row=(y,t,c,o)=>{const e=lab(g,400,y,t,c,'start',14);if(o!=null)e.style.opacity=o;return e};
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));
      if(k>=3){const h=k===3?t:1,P=[[L1[0]+n[0]*h,L1[1]+n[1]*h],[L2[0]+n[0]*h,L2[1]+n[1]*h],[L2[0]-n[0]*h,L2[1]-n[1]*h],[L1[0]-n[0]*h,L1[1]-n[1]*h]];
        S('path',{d:'M'+P.map(q=>X(q[0])+' '+Y(q[1])).join('L')+'Z',fill:'rgba(255,255,0,.16)'},g)}
      S('line',{x1:X(L1[0]),y1:Y(L1[1]),x2:X(L2[0]),y2:Y(L2[1]),stroke:'#fff','stroke-width':2.4},g);lab(g,X(3.25),Y(0.5),'boundary','#ddd','start',13);
      arrow(g,X(0.4),Y(2.2),X(0.4+n[0]*1.3),Y(2.2+n[1]*1.3),C.yellow,3);lab(g,X(1.18)+12,Y(3.24)+12,'w',C.yellow,'start',16).style.fontWeight='700';
      if(k>=1){const a=k===1?t:1;[[A,fA],[B,fB]].forEach(q=>S('line',{x1:X(q[0][0]),y1:Y(q[0][1]),x2:X(q[0][0]+(q[1][0]-q[0][0])*a),y2:Y(q[0][1]+(q[1][1]-q[0][1])*a),stroke:C.pink,'stroke-width':3},g))}
      if(k>=3)S('circle',{cx:X(B[0]),cy:Y(B[1]),r:8+7*(k===3?t:1),fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
      S('circle',{cx:X(A[0]),cy:Y(A[1]),r:8,fill:C.orange,stroke:'#000','stroke-width':1.5},g);lab(g,X(A[0])+14,Y(A[1])-10,'A',C.orange,'start',16);
      S('circle',{cx:X(B[0]),cy:Y(B[1]),r:8,fill:C.blue,stroke:'#000','stroke-width':1.5},g);lab(g,X(B[0])-14,Y(B[1])+20,'B',C.blue,'end',16);
      const o1=k===1?t:1,o2=k===2?t:1;
      row(44,'A, class +1',C.orange).style.fontWeight='700';row(68,'score 10','#fff',k===0?t:1);
      if(k>=1)row(92,'distance 10 / 5 = 2',C.pink,o1);if(k>=2)row(116,'margin (+1) · 2 = 2','#fff',o2);
      row(170,'B, class −1',C.blue).style.fontWeight='700';row(194,'score −5','#fff',k===0?t:1);
      if(k>=1)row(218,'distance −5 / 5 = −1',C.pink,o1);if(k>=2)row(242,'margin (−1) · (−1) = 1','#fff',o2);
      if(k>=3)row(278,'margin of the classifier: 1',C.yellow,k===3?t:1)}}};

/* ---------- 2. SVM a margine rigido: vincoli → lunghezza dei pesi → minimo ---------- */
BUILD.l8_hard={
  tex:R`\begin{gathered}⟦3|\min_{\Wv,\,\Bi}\ ⟧⟦4|\frac12⟧⟦2|\lVert\Wv\rVert⟧⟦4|{}^2⟧\\[.5em]⟦1|\text{with}\quad \Yy_i\,(\Wv^\top\Xv_i+\Bi)\ \ge\ 1\quad\text{for every } i⟧\end{gathered}`,
  end:'The hard-margin SVM: the shortest weights that keep every point out of the street.',
  steps:[
    {q:'Multiplying weights and intercept by a number does not move the boundary. Which scale do we choose, among the infinitely many possible?',add:[1],say:'The one in which the edges of the street have score +1 and −1. The <b>constraint</b> asks every point to be on the right side and outside the street: label times score at least 1. Here the nearest point has score 2: constraint satisfied.'},
    {q:'On this scale, how wide is the street?',add:[2],say:'It depends only on the <b>length of the weights</b>: each edge is 1 divided by the length away from the boundary. With length 1 the street is 2 wide; with length 2 it narrows to 1. Short weights, wide street.'},
    {q:'We want the widest possible street.',add:[3],say:'So we look for the <b>shortest</b> weights that satisfy all the constraints. Here we go down to 0.5: the street is 4 wide and touches the nearest points. Below 0.5 those points would end up inside.'},
    {q:'One last touch, just for ease of calculation.',add:[4],say:'The <b>square</b> and the factor ½ do not change the winner: the shortest weights also have the smallest square. In return the problem becomes easy to differentiate. Here the minimum is ½ · 0.5² = 0.125.'}],
  scene(host){const sv=Svg(host,600,290,'A street around the boundary that widens as the weights shorten'),g=S('g',null,sv),X=x=>300+x*62,Y=y=>142-y*60;
    const P=[[-2,0.5,-1],[-2.9,-0.8,-1],[-3.6,0.9,-1],[-2.6,1.4,-1],[-3.9,-0.3,-1],[2,-0.4,1],[2.7,1.0,1],[3.5,-1.0,1],[3.1,0.2,1],[4.0,1.3,1]];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.6,0,1));let nw=1;
      if(k===1)nw=1+Math.sin(Math.PI*clamp(fr/0.85,0,1));if(k===2)nw=1-0.5*t;if(k===3)nw=0.5;
      const e=1/nw;S('rect',{x:X(-e),y:36,width:X(e)-X(-e),height:212,fill:'rgba(255,255,0,.16)'},g);
      [-e,e].forEach(x=>S('line',{x1:X(x),x2:X(x),y1:36,y2:248,stroke:C.yellow,'stroke-width':1.5,'stroke-dasharray':'5 4'},g));
      S('line',{x1:X(0),x2:X(0),y1:36,y2:248,stroke:'#fff','stroke-width':2.4},g);
      lab(g,20,26,'score','#bbb','start',13);lab(g,X(-e),26,'−1',C.yellow,null,14);lab(g,X(0),26,'0','#fff',null,14);lab(g,X(e),26,'+1',C.yellow,null,14);
      P.forEach(d=>{if(k>=2&&Math.abs(d[0])===2)S('circle',{cx:X(d[0]),cy:Y(d[1]),r:12,fill:'none',stroke:C.yellow,'stroke-width':2.5,opacity:k===2?t:1},g);
        S('circle',{cx:X(d[0]),cy:Y(d[1]),r:7,fill:d[2]>0?C.orange:C.blue,stroke:'#000','stroke-width':1.5},g)});
      if(k===0){const a=t;S('line',{x1:X(0),x2:X(0)+(X(2)-X(0))*a,y1:Y(-0.4)+20,y2:Y(-0.4)+20,stroke:C.pink,'stroke-width':3},g);if(a>0.9)lab(g,X(1.5),Y(-0.4)+40,'score 2',C.pink,null,13)}
      lab(g,300,274,'length of the weights '+nf(nw,2)+'  ·  street width '+nf(2/nw,2),'#fff',null,16)}}};

/* ---------- 3. hinge loss e obiettivo della SVM a margine morbido ---------- */
BUILD.l8_hinge={
  tex:R`⟦4|\frac1N\sum_{i=1}^{N}⟧⟦3|\max\!\big\{0,\ ⟧⟦2|1-⟧⟦1|\Yy_i(\Wv^\top\Xv_i+\Bi)⟧⟦3|\big\}⟧⟦5|\;+\;\frac{\Rl}{2}\lVert\Wv\rVert^2⟧`,
  end:'The objective of the soft-margin SVM: a mean loss, the hinge, plus a penalty on the weights.',
  steps:[
    {q:'Four points. For each one, a single number that says which side it is on and how far it is from the boundary?',add:[1],say:'The <b>label times the score</b>, which we call \\(m\\). Here it is −0.5 (wrong side), 0.4 (right side, but inside the street), 1.2 and 2 (beyond the edge, which is at \\(m=1\\)).'},
    {q:'The constraint asked to reach at least 1. How much is each one short?',add:[2],say:'<b>One minus \\(m\\)</b>: the first point is short by 1.5, the second by 0.6. The other two are not short at all: the sum gives −0.2 and −1.'},
    {q:'Whoever is already beyond the edge must not get a reward: its slack is zero, not negative.',add:[3],say:'We take the <b>larger of zero and that number</b>. It is the bare minimum slack, and it is called the hinge loss: 1.5, 0.6, 0, 0.'},
    {q:'How do we take all the points into account?',add:[4],say:'With the <b>mean</b>, as for every loss: (1.5 + 0.6 + 0 + 0) / 4 = 0.525.'},
    {q:'And the wide street, what happened to it?',add:[5],say:'It is the <b>penalty</b> on the weights: short weights, wide street. With \\(\\Rl=0.1\\) and weights of length 2 it is 0.05 · 4 = 0.2. In all 0.525 + 0.2 = 0.725.'}],
  scene(host){const sv=Svg(host,600,312,'Four points ordered by label times score and how much each is short of the edge'),g=S('g',null,sv),X=m=>60+(m+1)*128,Ms=[-0.5,0.4,1.2,2],RY=[58,98,138,178],B=206;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));
      S('rect',{x:X(-1),y:34,width:X(1)-X(-1),height:B-34,fill:'rgba(255,255,0,.07)'},g);
      S('line',{x1:X(-1.2),x2:X(2.5),y1:B,y2:B,stroke:'#777'},g);[-1,0,1,2].forEach(v=>lab(g,X(v),B+18,String(v).replace('-','−'),'#aaa',null,13));
      S('line',{x1:X(0),x2:X(0),y1:34,y2:B,stroke:'#fff','stroke-width':2},g);lab(g,X(0),26,'boundary','#fff',null,13);
      S('line',{x1:X(1),x2:X(1),y1:34,y2:B,stroke:C.yellow,'stroke-width':1.5,'stroke-dasharray':'5 4'},g);lab(g,X(1),26,'edge of the street',C.yellow,null,13);
      lab(g,X(-1.2),B+38,'m = label × score','#bbb','start',13);
      Ms.forEach((m,i)=>{const y=RY[i],gap=1-m,viol=gap>0;
        if(k>=1){const a=k===1?t:1,fade=!viol&&k>=2?(k===2?1-t:0):1;if(fade>0.02){const x2=X(m)+(X(1)-X(m))*a;S('line',{x1:X(m),x2,y1:y,y2:y,stroke:viol?C.pink:'#999','stroke-width':viol?4:3,opacity:fade,'stroke-dasharray':viol?'':'4 4'},g)}}
        S('circle',{cx:X(m),cy:y,r:7,fill:'#fff',stroke:'#000','stroke-width':1.5},g);
        const txt=k===0?'m = '+nf(m,1):k===1?'1 − m = '+nf(gap,1):'loss '+(viol?nf(gap,1):'0');
        lab(g,590,y+5,txt,k>=1&&viol?C.pink:'#ddd','end',14)});
      if(k>=3){const e=lab(g,X(-1.2),274,'mean: (1.5 + 0.6 + 0 + 0) / 4 = 0.525',C.pink,'start',15);e.style.opacity=k===3?t:1}
      if(k>=4){const e=lab(g,X(-1.2),298,'penalty: 0.05 · 2² = 0.2',C.orange,'start',15),e2=lab(g,590,298,'total 0.725','#fff','end',15);e.style.opacity=t;e2.style.opacity=t}}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* ---------- 1. la previsione usa i dati solo dentro prodotti scalari → kernel ---------- */
BUILD.l9_dots={
  tex:R`\begin{aligned}⟦0|\Yh(\Xv)⟧&⟦0|=\Wv^\top\Xv⟧\\[.35em]&⟦1|=\Big(\sum_{i}\Al_i\,\Xv_i\Big)^{\!\top}\Xv⟧\\[.35em]&⟦2|=\sum_{i}\Al_i\,\big(\Xv_i^\top\Xv\big)⟧\\[.35em]&⟦3|\longrightarrow\ \sum_{i}\Al_i\,\Ka(\Xv_i,\Xv)⟧\end{aligned}`,
  end:'Of the data only the dot products are needed. Replacing them with a kernel changes the space without changing the calculation.',
  steps:[
    {q:'A new point arrives, \\(\\Xv=(2,\\,1)\\). How is the prediction computed?',add:[0],say:'With the <b>weights</b>, as always: weights times features. With \\(\\Wv=(-2.5,\\ 3)\\) it comes to (−2.5) · 2 + 3 · 1 = −2.'},
    {q:'But where do those weights come from?',add:[1],say:'From the dual form: they are a <b>sum of the data</b>, each with its own coefficient. Here 0.5 · (1, 2) − 1 · (3, 0) + 2 · (0, 1) = (−2.5, 3).'},
    {q:'Then the weights need not be computed at all: we bring the new point inside the sum.',add:[2],say:'What is left, for each data point, is the <b>dot product</b> with the new point: 4, 6 and 1. The prediction is 0.5 · 4 − 1 · 6 + 2 · 1 = −2, the same as before.'},
    {q:'With a feature map, in place of those three numbers we would need the dot products between vectors with millions of coordinates.',add:[3],say:'A <b>kernel function</b> computes them, directly from the original points. Example: the square of the dot product gives 16, 36 and 1, and the prediction becomes 0.5 · 16 − 1 · 36 + 2 · 1 = −26. It is another model, in a larger space.'}],
  scene(host){const sv=Svg(host,600,250,'Three data points with their coefficients, a new point and the dot products between them'),g=S('g',null,sv);
    const D=[['x₁ = (1, 2)','α₁ = 0.5','1·2 + 2·1 = 4','4² = 16'],['x₂ = (3, 0)','α₂ = −1','3·2 + 0·1 = 6','6² = 36'],['x₃ = (0, 1)','α₃ = 2','0·2 + 1·1 = 1','1² = 1']],CX=[82,218,372,528],
      HD=['data point','coefficient','dot product with x','kernel'],CL=[C.blue,C.yellow,'#fff',C.orange],
      RES=['prediction: (−2.5) · 2 + 3 · 1 = −2','w = 0.5 · (1, 2) − 1 · (3, 0) + 2 · (0, 1) = (−2.5, 3)','prediction: 0.5 · 4 − 1 · 6 + 2 · 1 = −2','with the kernel: 0.5 · 16 − 1 · 36 + 2 · 1 = −26'];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));
      lab(g,170,30,'new point  x = (2, 1)',C.blue,null,15);const w=lab(g,430,30,'weights  w = (−2.5, 3)',C.yellow,null,15);w.style.opacity=k>=2?(k===2?1-0.65*t:0.35):1;
      S('line',{x1:20,x2:580,y1:46,y2:46,stroke:'#444'},g);
      const nc=k===0?0:k===1?2:k===2?3:4;
      for(let c=0;c<nc;c++){const isNew=(k===1&&c<2)||(k===2&&c===2)||(k===3&&c===3);
        const h=lab(g,CX[c],72,HD[c],'#aaa',null,13);if(isNew)h.style.opacity=t;
        D.forEach((r,i)=>{const o=isNew?ez(clamp((fr-0.12*i)/0.4,0,1)):1,e=lab(g,CX[c],104+i*30,r[c],CL[c],null,15);e.style.opacity=o;if(k===3&&c===2)e.style.opacity=1-0.6*t})}
      if(nc>0)S('line',{x1:20,x2:580,y1:184,y2:184,stroke:'#444'},g);
      const e=lab(g,300,k===0?130:220,RES[k],k===3?C.orange:'#fff',null,16);e.style.opacity=ez(clamp((fr-(k===0?0:0.35))/0.4,0,1))}}};

/* ---------- 2. il kernel RBF: distanza → meno gamma → esponenziale ---------- */
BUILD.l9_rbf={
  tex:R`⟦4|\Ka(\Xv,\Xv')\;=\;⟧⟦3|\exp\!\big(⟧⟦2|-\Gk\,⟧⟦1|\lVert\Xv-\Xv'\rVert^2⟧⟦3|\big)⟧`,
  end:'The RBF kernel: a similarity that is 1 for two equal points and falls towards 0 as they move apart.',
  steps:[
    {q:'We want a number that says how similar two points are. Where do we start?',add:[1],say:'From their <b>squared distance</b>: the difference between the two points, coordinate by coordinate, squared and added up. Points at distance 0, 1 and 3 give 0, 1 and 9.'},
    {q:'But this way the number is large for distant points. A similarity needs the opposite.',add:[2],say:'The <b>minus sign</b> reverses the order, and the parameter \\(\\Gk\\) decides how much the distance weighs. With \\(\\Gk=0.5\\): 0, −0.5, −4.5.'},
    {q:'Negative numbers with no floor are awkward to read as similarities.',add:[3],say:'The <b>exponential</b> brings them between 0 and 1: zero becomes 1, while −0.5 becomes 0.61 and −4.5 becomes 0.01.'},
    {q:'What changes when we choose another \\(\\Gk\\)?',add:[4],say:'It is the <b>RBF kernel</b>, a bell around each point. With a large \\(\\Gk\\) the bell is narrow: only very close points are similar. With a small \\(\\Gk\\) it is wide.'}],
  scene(host){const sv=Svg(host,600,285,'The similarity between two points as their distance varies'),g=S('g',null,sv),X=d=>80+d*125,DM=3.6,T=50,B=230;
    const F=[d=>d*d,d=>-0.5*d*d,d=>Math.exp(-0.5*d*d)],YY=[v=>B-v*18,v=>T-v*36,v=>B-v*180],BL=[B,T,B],COL=[C.blue,C.pink,C.yellow],NM=['squared distance','minus γ times the squared distance','similarity'];
    const path=(f,Yf,dm)=>{let s='';for(let i=0;i<=80;i++){const d=dm*i/80;s+=(i?'L':'M')+X(d).toFixed(1)+' '+clamp(Yf(f(d)),T-14,B+2).toFixed(1)}return s};
    return (k,fr)=>{g.textContent='';const j=Math.min(k,2),t=ez(clamp(fr/0.6,0,1)),a=k<=2?t:1,f=F[j],Yf=YY[j];
      S('line',{x1:X(0),x2:X(DM),y1:BL[j],y2:BL[j],stroke:'#777'},g);S('line',{x1:X(0),x2:X(0),y1:T-14,y2:B,stroke:'#555'},g);
      [0,1,2,3].forEach(d=>lab(g,X(d),B+22,String(d),'#aaa',null,13));lab(g,X(1.8),B+44,'distance between the two points','#bbb',null,13);
      lab(g,590,26,NM[j],COL[j],'end',14);
      if(k===3){const o=t;[[2,'γ = 2',0.14,0.3],[0.1,'γ = 0.1',2.6,0.6]].forEach(q=>{const e=S('path',{d:path(d=>Math.exp(-q[0]*d*d),YY[2],DM),fill:'none',stroke:'#aaa','stroke-width':1.8,'stroke-dasharray':'6 4',opacity:o},g);lab(g,X(q[2]),YY[2](q[3]),q[1],'#ccc','start',14).style.opacity=o});
        lab(g,X(1.62),YY[2](0.36),'γ = 0.5',C.yellow,'start',14)}
      S('path',{d:path(f,Yf,DM*a),fill:'none',stroke:COL[j],'stroke-width':2.6},g);
      [0,1,3].forEach(d=>{if(d>DM*a+0.01)return;const v=f(d),y=Yf(v);S('circle',{cx:X(d),cy:y,r:6,fill:'#fff',stroke:'#000','stroke-width':1.5},g);
        lab(g,X(d)+10,j===1?y+20:y-10,nf(v,j===0?0:j===1?1:2).replace(/^1[,.]00$/,'1').replace(/^0[,.]0$/,'0'),'#fff','start',14)})}}};

/* ---------- 3. il punteggio della SVM con kernel: somiglianza → voto → peso → somma ---------- */
BUILD.l9_score={
  tex:R`⟦5|\Ff(\Xv)\;=\;⟧⟦4|\sum_{i}\ ⟧⟦3|\Al_i\,⟧⟦2|\Yy_i\,⟧⟦1|\Ka(\Xv_i,\Xv)⟧⟦4|\;+\;\Bi⟧`,
  end:'The score of the kernel SVM: a sum of similarities with the support vectors, each with its sign and its weight.',
  steps:[
    {q:'A new point (white) arrives. Which support vectors is it similar to, and how much?',add:[1],say:'The <b>kernel</b> says so, computed between the new point and each support vector. With the RBF kernel and \\(\\Gk=0.5\\), at distance 1, 2 and 3 we get 0.61, 0.14, 0.01.'},
    {q:'Each support vector pulls the new point towards its own class.',add:[2],say:'The <b>label</b> gives the vote its sign: +0.61 from the orange point (class +1), −0.14 and −0.01 from the two blue ones (class −1).'},
    {q:'Not all support vectors count the same.',add:[3],say:'Each vote is multiplied by the <b>coefficient</b> of its data point, the one found by solving the dual. With 1, 2 and 0.5 the votes become +0.61, −0.27, −0.01.'},
    {q:'What is the verdict?',add:[4],say:'The votes are <b>added up</b> and the intercept is added, here −0.1: 0.61 − 0.27 − 0.01 − 0.1 = 0.23.'},
    {q:'What do we do with this number?',add:[5],say:'It is the <b>score</b> of the new point. It is positive, so the predicted class is +1: the nearest support vector won, even though it weighed less.'}],
  scene(host){const sv=Svg(host,600,300,'A new point, three support vectors and their votes'),g=S('g',null,sv),cx=170,cy=160,u=45;
    const V=[{p:[cx+u*Math.cos(-0.5),cy+u*Math.sin(-0.5)],y:1,d:1,a:1,nm:'orange'},{p:[cx+2*u*Math.cos(4.2),cy+2*u*Math.sin(4.2)],y:-1,d:2,a:2,nm:'near blue'},{p:[cx+3*u*Math.cos(2.75),cy+3*u*Math.sin(2.75)],y:-1,d:3,a:0.5,nm:'far blue'}];
    V.forEach(v=>v.k=Math.exp(-0.5*v.d*v.d));const X0=452,SC=150,RY=[70,128,186],sg=x=>(x>0?'+':'')+nf(x,2);
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1));
      V.forEach((v,i)=>{const a=k===0?ez(clamp((fr-0.1*i)/0.4,0,1)):1,col=v.y>0?C.orange:C.blue;
        S('line',{x1:cx,y1:cy,x2:cx+(v.p[0]-cx)*a,y2:cy+(v.p[1]-cy)*a,stroke:'#888','stroke-dasharray':'4 4'},g);
        S('circle',{cx:v.p[0],cy:v.p[1],r:k>=2?5+3*Math.sqrt(v.a)*(k===2?t:1)+3*(k===2?1-t:0):8,fill:col,stroke:'#000','stroke-width':1.5},g)});
      lab(g,V[0].p[0]+14,V[0].p[1]-8,'distance 1','#ccc','start',13);lab(g,V[1].p[0]+14,V[1].p[1]+2,'distance 2','#ccc','start',13);lab(g,V[2].p[0]-6,V[2].p[1]+26,'distance 3','#ccc','start',13);
      S('circle',{cx,cy,r:8,fill:'#fff',stroke:'#000','stroke-width':1.5},g);lab(g,cx+2,cy+28,'new point','#fff',null,13);
      RY.concat(k>=3?[244]:[]).forEach(y=>S('line',{x1:X0,x2:X0,y1:y-3,y2:y+19,stroke:'#888'},g));
      V.forEach((v,i)=>{const col=v.y>0?C.orange:C.blue,y=RY[i];let val,txt,bc='#ddd';
        if(k===0){val=v.k*ez(clamp((fr-0.1*i)/0.4,0,1));txt='similarity '+nf(v.k,2)}
        else if(k===1){val=v.k*(1+(v.y-1)*t);txt='vote '+sg(v.y*v.k);bc=col}
        else if(k===2){val=v.y*v.k*(1+(v.a-1)*t);txt=nf(v.a,v.a===0.5?1:0)+' × ('+sg(v.y*v.k)+') = '+sg(v.y*v.k*v.a);bc=col}
        else{val=v.y*v.k*v.a;txt='weighted vote '+sg(val);bc=col}
        lab(g,350,y-8,txt,k===0?'#ddd':col,'start',14);const w=val*SC;S('rect',{x:Math.min(X0,X0+w),y,width:Math.max(1.5,Math.abs(w)),height:16,fill:bc},g)});
      if(k>=3){const tot=0.2303,a=k===3?t:1;lab(g,350,236,k===3?'sum + intercept = 0.23':'score 0.23: class +1','#fff','start',14);S('rect',{x:X0,y:244,width:Math.max(1.5,tot*SC*a),height:16,fill:'#fff'},g)}}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* ---------- 1. il contenuto informativo: 1/P → log2 → bit ---------- */
BUILD.l10_bit={
  tex:R`⟦3|h(x)\;=\;⟧⟦2|\log_2⟧⟦1|\frac{1}{P(x)}⟧`,
  end:'The information content: the base-2 logarithm of the inverse of the probability.',
  steps:[
    {q:'One head has probability 1/2, two heads in a row 1/4, three 1/8. We need a number that grows when the event is rarer.',add:[1],
     say:'The simplest candidate is the <b>inverse of the probability</b>: 2, 4 and 8. A certain event would give 1.'},
    {q:'But three coins should say three times as much as one, not four times: probabilities multiply, information should add up.',add:[2],
     say:'The <b>base-2 logarithm</b> turns products into sums: 2, 4 and 8 become 1, 2 and 3. And the certain event goes from 1 to 0.'},
    {q:'What do we call this number?',add:[3],
     say:'It is the <b>information content</b> of the event \\(x\\), and it is measured in <b>bits</b>: here one bit for each coin.'}],
  scene(host){const sv=Svg(host,600,250,'One, two and three coins: probability, inverse of the probability and bits'),g=S('g',null,sv),B=226,X=[110,300,490];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));S('line',{x1:30,x2:570,y1:B,y2:B,stroke:'#777'},g);
      X.forEach((x,i)=>{const n=i+1,inv=Math.pow(2,n);
        for(let j=0;j<n;j++){const cx=x+(j-(n-1)/2)*36;S('circle',{cx,cy:30,r:15,fill:C.yellow,stroke:'#000'},g);const e=lab(g,cx,35.5,window.__ML.COIN[0],'#000',null,15);e.style.fontWeight='700'}
        lab(g,x,72,'probability 1/'+inv,'#ddd',null,14);
        const h0=inv*12,h1=n*30,h=k===0?h0*t:k===1?h0+(h1-h0)*t:h1,pink=k>=2||k===1&&t>0.5;
        S('rect',{x:x-27,y:B-Math.max(1.5,h),width:54,height:Math.max(1.5,h),fill:pink?C.pink:C.lg,opacity:.9},g);
        if(k>0||t>0.6)lab(g,x,B-h-9,pink?'log₂ '+inv+' = '+n+(k>=2?' bits':''):'1/P = '+inv,pink?C.pink:'#fff',null,15)})}}};

/* ---------- 2. l'entropia: sorpresa → peso → somma ---------- */
BUILD.l10_ent={
  tex:R`⟦4|H(Y)\;=\;⟧⟦3|\sum_{k}⟧⟦2|P(Y=k)\,⟧⟦1|\log_2\frac{1}{P(Y=k)}⟧`,
  end:'Entropy: the average surprise, weighting each value by its probability.',
  steps:[
    {q:'A bag with 6 blue balls and 2 orange ones. You draw one: how much does each colour surprise you?',add:[1],
     say:'The <b>surprise</b> of each value \\(k\\), computed as before. Blue has probability 3/4 and carries 0.415 bits; orange has probability 1/4 and carries 2 bits.'},
    {q:'But orange comes out only one time in four. How much does each surprise really count?',add:[2],
     say:'Each surprise is multiplied by the <b>probability</b> with which it occurs: 0.75 · 0.415 = 0.31 for blue, 0.25 · 2 = 0.50 for orange.'},
    {q:'And the surprise we expect from one draw, without knowing the colour?',add:[3],
     say:'The contributions of all the possible values are <b>added up</b>: 0.31 + 0.50 = 0.81 bits.'},
    {q:'What do we call the result?',add:[4],
     say:'It is the <b>entropy</b> of \\(Y\\), the colour drawn: 0.81 bits. With 4 balls per colour it would be 1 bit; with 8 blue balls it would be 0.'}],
  scene(host){const sv=Svg(host,600,250,'A bag of eight balls and the surprise of each colour'),g=S('g',null,sv),U=92,X0=318,
      ROW=[{c:C.blue,p:0.75,s:Math.log2(4/3),y:92,pt:'P = 3/4',st:'0.415 bits',wt:'0.75 · 0.415 = 0.31'},{c:C.orange,p:0.25,s:2,y:178,pt:'P = 1/4',st:'2 bits',wt:'0.25 · 2 = 0.50'}];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));
      lab(g,104,40,'the bag','#ddd',null,14);S('rect',{x:24,y:56,width:160,height:92,rx:12,fill:'#0c0c0c',stroke:'#777'},g);
      for(let i=0;i<8;i++)S('circle',{cx:50+(i%4)*36,cy:84+Math.floor(i/4)*36,r:13,fill:i<6?C.blue:C.orange,stroke:'#000'},g);
      lab(g,104,172,'6 blue, 2 orange','#ddd',null,14);
      lab(g,X0,40,k===0?'surprise of each colour':'width = surprise, height = probability','#bbb','start',13);
      ROW.forEach(r=>{S('circle',{cx:226,cy:r.y,r:11,fill:r.c,stroke:'#000'},g);lab(g,244,r.y+5,r.pt,'#fff','start',14);
        const w=r.s*U*(k===0?t:1),h=k===0?8:k===1?8+(r.p*60-8)*t:r.p*60;
        S('rect',{x:X0,y:r.y-h/2,width:Math.max(1.5,w),height:h,fill:r.c,opacity:.9},g);
        if(k>0||t>0.6)lab(g,X0,r.y-h/2-8,k===0?r.st:r.wt,r.c,'start',14)});
      if(k>=2){const a=k===2?t:1,e=lab(g,X0,236,'0.31 + 0.50 = 0.81 bits','#fff','start',16);e.style.opacity=a;e.style.fontWeight='700'}}}};

/* ---------- 3. information gain: prima − media pesata del dopo ---------- */
BUILD.l10_ig={
  tex:R`\begin{aligned}⟦3|IG(X)⟧&⟦3|=\;⟧⟦0|H(Y)⟧\\[.1em]&⟦3|\;\;-\;⟧⟦2|\sum_{x}P(X=x)\,⟧⟦1|H(Y\mid X=x)⟧\end{aligned}`,
  end:'The information gain: the uncertainty before minus what is left, on average, after the question.',
  steps:[
    {q:'Six examples: five with answer T, one with answer F. How much uncertainty is there before asking questions?',add:[0],
     say:'The <b>starting entropy</b> of the answers \\(Y\\): with probabilities 5/6 and 1/6 it is 0.65 bits.'},
    {q:'We ask the question \\(X_1\\): the examples split into two groups. How uncertain is each group?',add:[1],
     say:'The <b>entropy within a group</b>: that of \\(Y\\) counting only the examples that gave the answer \\(x\\). The group of four is pure, 0 bits. The group of two is half and half, 1 bit.'},
    {q:'Two numbers, but the first group is twice as large as the second. How much uncertainty is left on average?',add:[2],
     say:'Each group is weighted by its <b>share of examples</b> and added up: 4/6 · 0 + 2/6 · 1 = 0.33 bits.'},
    {q:'How much did the question gain us?',add:[3],
     say:'The <b>difference</b> between before and after: 0.65 − 0.33 = 0.32 bits. It is the <b>information gain</b> of the question \\(X\\).'}],
  scene(host){const sv=Svg(host,600,290,'Six examples split into two groups by a question'),g=S('g',null,sv),Y=[1,1,1,1,1,0],col=y=>y?C.green:C.red,
      TOP=i=>[300+(i-2.5)*32,52],DST=i=>i<4?[150+(i-1.5)*32,158]:[450+(i-4.5)*32,158],GX=[150,450];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),m=k===0?0:k===1?t:1;
      lab(g,300,24,'before the question: entropy 0.65 bits','#fff',null,15);
      Y.forEach((y,i)=>{const a=TOP(i);S('rect',{x:a[0]-12,y:a[1]-12,width:24,height:24,fill:k===0?col(y):'none',stroke:col(y),'stroke-width':1.5,opacity:k===0?1:.55},g);
        const e=lab(g,a[0],a[1]+5,y?'T':'F',k===0?'#000':col(y),null,14);e.style.fontWeight='700';if(k>0)e.style.opacity=.55});
      if(k>=1){GX.forEach((x,j)=>{S('line',{x1:300+(j?40:-40),y1:72,x2:300+(x-300)*m+(j?40:-40)*(1-m),y2:72+50*m,stroke:'#777','stroke-width':1.5},g)});
        Y.forEach((y,i)=>{const a=TOP(i),b=DST(i),x=a[0]+(b[0]-a[0])*m,yy=a[1]+(b[1]-a[1])*m;S('rect',{x:x-12,y:yy-12,width:24,height:24,fill:col(y)},g);const e=lab(g,x,yy+5,y?'T':'F','#000',null,14);e.style.fontWeight='700'});
        if(m>0.9){lab(g,300,104,'X₁ ?','#fff',null,15);lab(g,GX[0],196,'X₁ = T · entropy 0 bits','#ddd',null,14);lab(g,GX[1],196,'X₁ = F · entropy 1 bit','#ddd',null,14)}}
      if(k>=2){const a=k===2?t:1;[['4 examples out of 6',GX[0]],['2 examples out of 6',GX[1]]].forEach(q=>{const e=lab(g,q[1],218,q[0],C.yellow,null,14);e.style.opacity=a});
        const e=lab(g,300,250,'after the question, on average: 4/6 · 0 + 2/6 · 1 = 0.33 bits','#fff',null,15);e.style.opacity=a}
      if(k>=3){const e=lab(g,300,278,'gain: 0.65 − 0.33 = 0.32 bits',C.yellow,null,16);e.style.opacity=t;e.style.fontWeight='700'}}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* ---------- 1. il neurone: input → somma pesata → bias → gradino ---------- */
BUILD.l11_neuron={
  tex:R`\begin{aligned}⟦3|a⟧&⟦3|=⟧⟦1|\sum_{i=1}^{N}\Ws_i\,⟧⟦0|\Xs_i⟧⟦2|\;+\;\Bi⟧\\[.5em]⟦3|f(a)⟧&⟦3|=\begin{cases}1&\text{if } a\gt 0\\0&\text{otherwise}\end{cases}⟧\end{aligned}`,
  end:'The artificial neuron: a weighted sum of the inputs, a bias and a step.',
  steps:[
    {q:'A neuron receives three signals. How do we represent them?',add:[0],
     say:'With numbers, the <b>inputs</b> \\(\\Xs_i\\): one for each incoming signal. Here they are 1, 0.5 and 0.8.'},
    {q:'Not all connections count the same, and some hold back instead of pushing.',add:[1],
     say:'Each input is multiplied by its <b>weight</b> \\(\\Ws_i\\), which can be negative, and the products are added up: 0.8 − 0.6 + 0.48 = 0.68.'},
    {q:'How large must the sum be for the neuron to fire? We need a threshold that can be adjusted.',add:[2],
     say:'A constant is added, the <b>bias</b> \\(\\Bi\\). Here it is −0.3: the weighted sum must exceed 0.3 to give a positive result. 0.68 − 0.3 = 0.38.'},
    {q:'The response of a real neuron is "all or nothing". How do we get that?',add:[3],
     say:'We call the number obtained \\(a\\), the <b>activation</b>, and apply a <b>step</b> \\(f\\) to it: 1 if \\(a\\) is positive, 0 otherwise. Here 0.38 is positive: the output is 1.'}],
  scene(host){const sv=Svg(host,600,300,'A neuron with three inputs built one piece at a time'),g=S('g',null,sv),x=[1,0.5,0.8],w=[0.8,-1.2,0.6],b=-0.3,ys=[56,150,244],cx=340,cy=150,
      PL=['× 0.8 = 0.80','× (−1.2) = −0.60','× 0.6 = 0.48'],LY=[26,122,282];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),a=k===0?0:k===1?t:1;
      x.forEach((v,i)=>{const pr=w[i]*v,x2=cx-50,y2=cy+(ys[i]-cy)*0.3;
        S('line',{x1:92,y1:ys[i],x2:92+(x2-92)*(k===0?1:1),y2,stroke:k===0?'#555':w[i]>0?C.yellow:C.red,'stroke-width':k===0?1.2:1.2+7*Math.abs(pr)*a,opacity:.85},g);
        S('circle',{cx:70,cy:ys[i],r:22,fill:'#000',stroke:C.blue,'stroke-width':2},g);lab(g,70,ys[i]+5,nf(v,v===1?0:1),C.blue,null,15);
        if(k>=1&&a>0.5)lab(g,100,LY[i],PL[i],w[i]>0?C.yellow:C.red,'start',14)});
      if(k===0)lab(g,70,ys[0]-32,'input','#ddd',null,14);
      S('circle',{cx,cy,r:50,fill:'#000',stroke:k===0?'#666':'#fff','stroke-width':2.4},g);
      if(k>=1){const val=k===1?0.68*t:k===2?0.68+b*t:0.38;lab(g,cx,cy-12,k===1?'sum':k===2?'sum + bias':'activation','#bbb',null,13);const e=lab(g,cx,cy+14,nf(val,2),'#fff',null,21);e.style.fontWeight='700'}
      if(k>=2){const o=k===2?t:1,gb=S('g',{opacity:o},g);arrow(gb,cx,cy+94,cx,cy+56,C.yellow,2.5);lab(gb,cx,cy+116,'bias −0.3',C.yellow,null,14)}
      if(k>=3){const on=t>0.6;arrow(g,cx+54,cy,cx+54+92*t,cy,on?C.green:'#888',on?4:2);
        S('circle',{cx:cx+184,cy,r:30,fill:on?C.green:'#000',stroke:C.green,'stroke-width':2},g);const e=lab(g,cx+184,cy+8,on?'1':'?',on?'#000':C.green,null,22);e.style.fontWeight='700';
        lab(g,cx+184,cy+56,'output','#ddd',null,14);lab(g,cx+100,cy-14,'0.38 > 0','#ddd',null,14)}}}};

/* ---------- 2. la regola di aggiornamento del perceptron ---------- */
BUILD.l11_update={
  tex:R`⟦3|\Wv\ \leftarrow\ ⟧⟦0|\Wv⟧⟦1|\;+\;⟧⟦2|\Et\,⟧⟦1|\Yy_k\,\Xv_k⟧`,
  end:'The perceptron rule: we correct only when we are wrong, moving the weights towards the right class.',
  steps:[
    {q:'The circled point is of class −1, but with the current weights it lies in the region where +1 is predicted.',add:[0],
     say:'The <b>current weights</b>: (0, 1, 0.5), where the first acts as the bias. The point (2, −2), with its constant input 1, gets the score 0 · 1 + 1 · 2 + 0.5 · (−2) = 1. It should be negative.'},
    {q:'In which direction should we move the weights to lower exactly that score?',add:[1],
     say:'The score is the sum of the weights times the inputs of the point: if you add the <b>input itself</b> \\(\\Xv_k\\) to the weights it goes up, if you subtract it it goes down. The <b>class</b> \\(\\Yy_k\\) chooses the direction: here it is −1, so we subtract (1, 2, −2).'},
    {q:'How long should the step be?',add:[2],
     say:'The <b>learning rate</b> \\(\\Et\\) decides, a positive number. With 0.2 the correction becomes −0.2 · (1, 2, −2) = (−0.2, −0.4, 0.4).'},
    {q:'Where do the weights end up, and the point?',add:[3],
     say:'The <b>new weights</b>: (0, 1, 0.5) + (−0.2, −0.4, 0.4) = (−0.2, 0.6, 0.9). The score of the point drops from 1 to −0.8, that is by 0.2 · 9: the 9 is 1² + 2² + (−2)², the squared length of its input.'}],
  scene(host){const yr=[-2.6,2.7],xh=(yr[1]-yr[0])*556/292/2,p=Plot(host,{W:600,H:340,m:[34,10,10,38],xr:[-xh,xh],yr,label:'A perceptron correction built piece by piece'});
    p.axes([-4,-2,0,2,4],[-2,-1,0,1,2],'input x₁','input x₂');
    const ALL=[[-2,1,1],[1,1,1],[1.5,-0.5,1],[-2,-1,-1],[-1,-1.5,-1],[2,-2,-1]],pt=[2,-2],w0=[0,1,0.5],w1=[-0.2,0.6,0.9],eta=0.2;
    const zone=S('path',{fill:'rgba(255,134,47,.13)'},p.bg),g=S('g',null,p.g),note=H('div',{class:'sub'},host.parentNode);note.style.minHeight='1.5em';
    const P=q=>[p.sx(q[0]),p.sy(q[1])];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1)),m=k===3?t:0,w=w0.map((v,i)=>v+(w1[i]-v)*m),n2=w[1]*w[1]+w[2]*w[2],n=Math.sqrt(n2),
        f=[-w[0]*w[1]/n2,-w[0]*w[2]/n2],d=[-w[2]/n,w[1]/n],u=[w[1]/n,w[2]/n],A=[f[0]+d[0]*20,f[1]+d[1]*20],B=[f[0]-d[0]*20,f[1]-d[1]*20];
      zone.setAttribute('d',p.poly([A,B,[B[0]+u[0]*20,B[1]+u[1]*20],[A[0]+u[0]*20,A[1]+u[1]*20]])+'Z');
      S('path',{d:p.poly([A,B]),fill:'none',stroke:'#fff','stroke-width':2.2},g);
      lab(g,p.sx(3.4),p.sy(2.2),'here +1 is predicted',C.orange,null,13);
      ALL.forEach(q=>{const c=P(q);S('circle',{cx:c[0],cy:c[1],r:7,fill:q[2]>0?C.orange:C.blue,stroke:'#000'},g)});
      const c=P(pt),sc=w[0]+w[1]*pt[0]+w[2]*pt[1];S('circle',{cx:c[0],cy:c[1],r:16,fill:'none',stroke:sc>0?C.red:C.green,'stroke-width':3},g);
      if(k>=1&&k<3){const o=P([0,0]);const gi=S('g',{opacity:.9},g);arrow(gi,o[0],o[1],o[0]+(c[0]-o[0])*0.86,o[1]+(c[1]-o[1])*0.86,C.blue,2);lab(g,p.sx(0.35),p.sy(-1.25),'input of the point',C.blue,'end',13)}
      const a=P(f),tip=[f[0]+w[1],f[1]+w[2]],b=P(tip);arrow(g,a[0],a[1],b[0],b[1],C.yellow,3);
      if(k===0)lab(g,b[0]+10,b[1]-4,'weights (w₁, w₂)',C.yellow,'start',13);
      if(k===1||k===2){const s=k===1?t:1-(1-eta)*t,e=P([tip[0]-2*s,tip[1]+2*s]);
        if(k===2){const ff=P([tip[0]-2,tip[1]+2]);S('line',{x1:b[0],y1:b[1],x2:ff[0],y2:ff[1],stroke:'#777','stroke-dasharray':'4 4'},g)}
        if(s>0.03)arrow(g,b[0],b[1],e[0],e[1],k===2?C.orange:'#fff',3);
        const far=P([tip[0]-2,tip[1]+2]);lab(g,far[0]+14,far[1]+5,k===1?'the input is subtracted':'shortened to 0.2',k===2?C.orange:'#fff','start',13)}
      note.innerHTML='score of the circled point: <b style="color:'+(sc>0?C.red:C.green)+'">'+nf(sc,2)+'</b> '+(sc>0?'(positive: wrong)':'(negative: correct)')}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* La rete minima della lezione: tre unità in fila, una per strato.
   z0 = 1 --w1=0,4--> a1, z1=σ(a1) --w2=1,5--> a2, z2=σ(a2); risposta giusta y = 1; loss ½(y − z2)². */
const sg=x=>1/(1+Math.exp(-x));
const Z0=1,W1=0.4,W2=1.5,Y=1;
const A1=W1*Z0,Z1=sg(A1),A2=W2*Z1,Z2=sg(A2),L0=0.5*(Y-Z2)*(Y-Z2);
const S2=Z2*(1-Z2),E2=Z2-Y,D2=S2*E2,G2=Z1*D2;          // σ'(a2), ∂ℓ/∂z2, δ2, ∂ℓ/∂w2
const S1=Z1*(1-Z1),DZ1=W2*D2,D1=S1*DZ1,G1=D1*Z0;       // σ'(a1), ∂ℓ/∂z1, δ1, ∂ℓ/∂w1

/* una casella con nome (colorato) e valore */
function box(g,x,y,name,val,col,o){o=o||{};const w=o.w||104,h=50,gg=S('g',{opacity:o.op==null?1:o.op},g);
  S('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:8,fill:o.hot?'#262626':'#000',stroke:col,'stroke-width':o.hot?3:1.8},gg);
  lab(gg,x,y-5,name,col,null,14);const e=lab(gg,x,y+16,val,'#fff',null,16);e.style.fontWeight='700';
  if(o.sub)lab(gg,x,y+h/2+18,o.sub,'#aaa',null,13);return gg}
function link(g,x1,y1,x2,y2,col,op,w){const gg=S('g',{opacity:op==null?1:op},g);arrow(gg,x1,y1,x2,y2,col||'#888',w||1.8);return gg}

/* ---------- 1. da che cosa dipende il costo ---------- */
BUILD.l12_dep={
  tex:R`\begin{aligned}⟦1|\cl⟧&⟦1|=\tfrac12\big(\Yy-z^{(2)}\big)^2⟧\\[.45em]⟦2|z^{(2)}⟧&⟦2|=\sigma\big(a^{(2)}\big)⟧\\[.45em]⟦3|a^{(2)}⟧&⟦3|=\Ws^{(2)}\,z^{(1)}⟧\end{aligned}`,
  end:'The weight does not touch the cost directly: it goes through the weighted sum, then through the output.',
  steps:[
    {q:'On this example the network answers 0.711 and the right answer is 1. How much does the mistake cost?',add:[1],say:'The squared <b>loss</b>: half the square of the distance between the right answer \\(\\Yy\\) and the output \\(z^{(2)}\\) of the last unit (the 2 in brackets is the number of the layer). Here ½ · (1 − 0.711)² = 0.042.'},
    {q:'To lower the cost we must move the output. What does the output depend on?',add:[2],say:'It is the logistic function \\(\\sigma\\) applied to a single number, which we call \\(a^{(2)}\\). Here \\(\\sigma(0.898)=0.711\\).'},
    {q:'And that number, where does it come from?',add:[3],say:'It is the <b>weighted sum</b> of the unit: the weight \\(\\Ws^{(2)}\\) times the output \\(z^{(1)}\\) of the previous unit. Here 1.5 · 0.599 ≈ 0.898.'},
    {q:'Let us try: I raise the weight from 1.5 to 1.6 and recompute everything.',add:[],say:'The push travels down the chain: the weighted sum rises from 0.898 to 0.958, the output from 0.711 to 0.723, and the cost falls from 0.0419 to 0.0384. But redoing all the sums for every weight would cost too much: we need a shortcut.'}],
  scene(host){const sv=Svg(host,600,270,'The chain of dependencies: weight and previous output, weighted sum, output, cost'),g=S('g',null,sv);
    const xw=72,xa=222,xz=372,xl=522,ym=120;
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.45,0,1)),ap=s=>fin||k>s?1:k===s?t:0;
      let w=W2;if(k===3&&!fin){w=W2+0.1*ez(clamp((fr-0.12)/0.55,0,1))}else if(fin)w=W2+0.1;
      const a=w*Z1,z=sg(a),l=0.5*(Y-z)*(Y-z),mv=k===3||fin,ph=k===3&&!fin?clamp((fr-0.12)/0.55,0,1):0;
      /* frecce */
      link(g,xz+56,ym,xl-58,ym,'#999');link(g,xl,ym+84,xl,ym+30,C.green);
      link(g,xa+56,ym,xz-58,ym,'#999',ap(1));if(ap(1)>0.6)lab(g,(xa+xz)/2,ym-10,'σ','#ccc',null,15);
      link(g,xw+56,ym-52,xa-58,ym-10,'#999',ap(2));link(g,xw+56,ym+52,xa-58,ym+10,'#999',ap(2));
      /* caselle */
      box(g,xl,ym,'cost ℓ',nf(l,mv?4:3),C.pink,{hot:k===0&&!fin||mv&&ph>0.75});
      box(g,xz,ym,'output z⁽²⁾',nf(z,3),'#fff',{hot:k===1||mv&&ph>0.5&&ph<=0.75});
      box(g,xl,ym+110,'answer y',nf(Y,0),C.green);
      box(g,xa,ym,'sum a⁽²⁾',nf(a,3),'#fff',{op:ap(1),hot:k===2||mv&&ph>0.25&&ph<=0.5});
      box(g,xw,ym-62,'weight w⁽²⁾',nf(w,2),C.yellow,{op:ap(2),hot:mv&&ph>0&&ph<=0.25});
      box(g,xw,ym+62,'output z⁽¹⁾',nf(Z1,3),C.blue,{op:ap(2)});
      if(k===0&&!fin)lab(g,300,34,'½ · (1 − 0.711)² = 0.042',C.pink,null,16);
      if(k===1)lab(g,300,34,'σ(0.898) = 0.711','#fff',null,16);
      if(k===2&&t>0.5)lab(g,300,34,'1.5 · 0.599 ≈ 0.898',C.yellow,null,16);
      if(mv)lab(g,300,34,'weight '+nf(w,2)+'  →  cost '+nf(l,4),C.yellow,null,16)}}};

/* ---------- 2. tre sensibilità moltiplicate ---------- */
BUILD.l12_sens={
  tex:R`\begin{aligned}⟦0|\frac{\partial\cl}{\partial\Ws^{(2)}}⟧&⟦1|=\frac{\partial a^{(2)}}{\partial\Ws^{(2)}}⟧⟦2|\cdot\frac{\partial z^{(2)}}{\partial a^{(2)}}⟧⟦3|\cdot\frac{\partial\cl}{\partial z^{(2)}}⟧\\[.55em]&⟦1|=\;z^{(1)}⟧⟦2|\,\cdot\,\sigma'\big(a^{(2)}\big)⟧⟦3|\,\cdot\,\big(z^{(2)}-\Yy\big)⟧\\[.45em]&⟦4|=\;z^{(1)}\,\delta^{(2)}⟧\end{aligned}`,
  end:'The derivative with respect to a weight: three sensitivities in a row, multiplied.',
  steps:[
    {q:'I shift the weight slightly. How much does the cost change?',add:[0],say:'It is the <b>derivative</b> of the cost with respect to the weight: how many units of cost per unit of push. The push makes three stops, and at each stop it is multiplied by a number.'},
    {q:'First stop: I shift the weight, how much does the weighted sum change?',add:[1],say:'The sum is weight times \\(z^{(1)}\\): every push on the weight arrives multiplied by \\(z^{(1)}\\), which here is 0.599. A push of 0.1 becomes 0.060.'},
    {q:'Second stop: the sum has moved, how much does the output change?',add:[2],say:'It depends on how steep the logistic function is at that point: its slope \\(\\sigma\'\\) is output times (1 − output), here 0.711 · 0.289 ≈ 0.206. The push becomes 0.060 · 0.206 = 0.012.'},
    {q:'Third stop: the output has moved, how much does the cost change?',add:[3],say:'The loss is half a square, so its slope is the distance itself: output minus right answer, 0.711 − 1 = −0.289. It is negative: raising the output lowers the cost, by about 0.0036.'},
    {q:'The two factors that do not concern the weight can be computed once and for all.',add:[4],say:'Their product is the <b>error signal</b> \\(\\delta^{(2)}\\) of the unit: 0.206 · (−0.289) = −0.0595. The derivative is then 0.599 · (−0.0595) = −0.0356: raising the weight lowers the cost.'}],
  scene(host){const sv=Svg(host,600,240,'A push on the weight travels through weighted sum, output and cost'),g=S('g',null,sv);
    const X=[75,225,375,525],yb=72,NM=['weight w⁽²⁾','sum a⁽²⁾','output z⁽²⁾','cost ℓ'],VL=[nf(W2,2),nf(A2,3),nf(Z2,3),nf(L0,3)],CL=[C.yellow,'#fff','#fff',C.pink];
    const MU=['× 0.599','× 0.206','× (−0.289)'],DV=[0.1,0.1*Z1,0.1*Z1*S2,0.1*Z1*S2*E2],DT=['+0.100','+0.060','+0.012','−0.0036'];
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),kk=fin?4:k;
      for(let i=0;i<3;i++){const on=kk>i,hot=kk===i+1&&!fin,x1=X[i]+56,x2=X[i+1]-58,xe=hot?x1+(x2-x1)*Math.max(t,0.25):x2;
        arrow(g,x1,yb,on?xe:x2,yb,on?C.orange:'#666',on?2.6:1.6);
        if(on){const e=lab(g,(X[i]+X[i+1])/2,yb-36,MU[i],C.orange,null,15);e.style.fontWeight='700';if(hot)e.setAttribute('opacity',t)}}
      X.forEach((x,i)=>{box(g,x,yb,NM[i],VL[i],CL[i],{hot:!fin&&(kk===i||kk===0&&i===0)});
        if(i<=Math.min(kk,3)){const a=(i===kk&&i>0&&!fin)?t:1,neg=DV[i]<0,c=neg?C.pink:'#fff',len=Math.max(2,Math.abs(DV[i])*460*a),gg=S('g',{opacity:Math.max(a,0.05)},g);
          lab(gg,x,yb+52,DT[i],c,null,15);S('rect',{x:x-len/2,y:yb+62,width:len,height:7,rx:2,fill:c},gg)}});
      lab(g,X[0],yb+92,'nudge','#aaa',null,13);
      if(kk>=4){const a=fin?1:t,gg=S('g',{opacity:a},g),xl=X[1]+20,xr=X[3]-20,yy=178;
        S('path',{d:`M${xl} ${yy-8}V${yy}H${xr}V${yy-8}`,fill:'none',stroke:C.pink,'stroke-width':1.8},gg);
        lab(gg,(xl+xr)/2,yy+22,'δ⁽²⁾ = 0.206 · (−0.289) = −0.0595',C.pink,null,15);
        lab(gg,300,yy+48,'derivative = 0.599 · (−0.0595) = −0.0356',C.teal,null,15)}}}};

/* ---------- 3. un passo all'indietro ---------- */
BUILD.l12_back={
  tex:R`\begin{aligned}⟦2|\delta^{(1)}⟧&⟦2|=\;⟧⟦1|\sigma'\big(a^{(1)}\big)\,\cdot\,⟧⟦0|\Ws^{(2)}\,\delta^{(2)}⟧\\[.55em]⟦3|\frac{\partial\cl}{\partial\Ws^{(1)}}⟧&⟦3|=\;\delta^{(1)}\,z^{(0)}⟧\end{aligned}`,
  end:'The error of the last unit, carried back one layer, gives the error of the one before.',
  steps:[
    {q:'Now the weight of the first layer. It acts on the cost only by moving \\(z^{(1)}\\). If I shift \\(z^{(1)}\\) slightly, how much does the cost change?',add:[0],say:'\\(z^{(1)}\\) enters the weighted sum of the last unit multiplied by the weight \\(\\Ws^{(2)}\\), and from there on the road is already built: it is \\(\\delta^{(2)}\\). So 1.5 · (−0.0595) = −0.089.'},
    {q:'And if I slightly shift the weighted sum \\(a^{(1)}\\) of the hidden unit?',add:[1],say:'Between the sum and the output there is the logistic function: we multiply by its slope at that point, 0.599 · 0.401 ≈ 0.240. Result: 0.240 · (−0.089) ≈ −0.021.'},
    {q:'What have we computed?',add:[2],say:'The <b>error signal</b> of the hidden unit, \\(\\delta^{(1)}\\): how much the cost changes if its weighted sum changes. It was obtained from that of the next layer: the error travels backwards.'},
    {q:'And the derivative with respect to the weight \\(\\Ws^{(1)}\\)?',add:[3],say:'Same rule as before: error of the unit of arrival times output of the unit of departure. Here −0.021 · 1 = −0.021. With another layer in front the same step would be repeated.'}],
  scene(host){const sv=Svg(host,600,250,'Three units in a row: the error signal passes from the last to the one before'),g=S('g',null,sv);
    const X=[90,290,490],yn=84,r=42;
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1)),ap=s=>fin||k>s?1:k===s?t:0;
      /* collegamenti e pesi */
      [[0,'w⁽¹⁾ = 0.4'],[1,'w⁽²⁾ = 1.5']].forEach(q=>{const i=q[0];S('line',{x1:X[i]+r,y1:yn,x2:X[i+1]-r,y2:yn,stroke:'#777','stroke-width':1.6},g);lab(g,(X[i]+X[i+1])/2,yn-12,q[1],C.yellow,null,14)});
      /* il segnale che torna indietro */
      if(k===0&&!fin){const x1=X[2]-r-2,x2=X[1]+r+10;arrow(g,x1,yn+14,x1+(x2-x1)*Math.max(t,0.15),yn+14,C.pink,3)}
      else arrow(g,X[2]-r-2,yn+14,X[1]+r+10,yn+14,C.pink,2.2);
      if(ap(3)>0){const x1=X[1]-r-2,x2=X[0]+r+10,a=ap(3);arrow(g,x1,yn+14,x1+(x2-x1)*Math.max(a,0.15),yn+14,C.pink,2.2)}
      /* unità */
      S('circle',{cx:X[0],cy:yn,r,fill:'#000',stroke:C.blue,'stroke-width':2.2},g);lab(g,X[0],yn+5,'z⁽⁰⁾ = 1',C.blue,null,15);
      [[1,A1,Z1,'¹'],[2,A2,Z2,'²']].forEach(q=>{S('circle',{cx:X[q[0]],cy:yn,r,fill:'#000',stroke:'#fff','stroke-width':2.2},g);
        lab(g,X[q[0]],yn-6,'a = '+nf(q[1],3),'#ddd',null,13.5);const e=lab(g,X[q[0]],yn+14,'z = '+nf(q[2],3),'#fff',null,13.5);e.style.fontWeight='700'});
      lab(g,X[2]+r+8,yn+5,'y = 1',C.green,'start',15);
      lab(g,X[0],26,'input','#aaa',null,13);lab(g,X[1],26,'layer 1','#aaa',null,13);lab(g,X[2],26,'layer 2','#aaa',null,13);
      /* numeri sotto */
      const e2=lab(g,X[2],yn+r+26,'δ⁽²⁾ = −0.0595',C.pink,null,15);e2.style.fontWeight='700';
      const row=(y,s,c,a,b)=>{const e=lab(g,X[1],y,s,c,null,15);e.setAttribute('opacity',a);if(b)e.style.fontWeight='700'};
      const kk=fin?3:k;
      if(kk===0)row(yn+r+26,'1.5 · (−0.0595) = −0.089','#fff',ap(0));
      if(kk===1){row(yn+r+26,'slope σ′ = 0.240',C.orange,1);row(yn+r+50,'0.240 · (−0.089) ≈ −0.021','#fff',ap(1))}
      if(kk>=2)row(yn+r+26,'δ⁽¹⁾ = −0.021',C.pink,ap(2),true);
      if(kk>=3){const a=ap(3),e=lab(g,(X[0]+X[1])/2,yn+r+62,'derivative: −0.021 · 1 = −0.021',C.teal,null,15);e.setAttribute('opacity',a);
        const f=lab(g,(X[1]+X[2])/2+30,yn+r+86,'derivative: 0.599 · (−0.0595) = −0.0356',C.teal,null,15);f.setAttribute('opacity',a)}}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
const KC=[C.blue,C.green,C.orange,C.purple];
const sm=a=>{const e=a.map(Math.exp),s=e.reduce((u,v)=>u+v,0);return e.map(v=>v/s)};
const bold=e=>{e.style.fontWeight='700';return e};

/* ---------- 1. softmax: punteggi → positivi → sommano a 1 ---------- */
BUILD.l13_softmax={
  tex:R`⟦3|p_k\;=\;⟧\begin{array}{c}⟦1|e^{a_k}⟧\\[-.5em]⟦2|\rule{4.6em}{.045em}⟧\\[-.28em]⟦2|\displaystyle\sum_{i=1}^{K}e^{a_i}⟧\end{array}`,
  end:'The softmax: exponential of each score, divided by the sum of all the exponentials.',
  steps:[
    {q:'Three scores: 2.5, 2.0 and −1. A probability cannot be negative. How do I make them all positive?',add:[1],say:'With the <b>exponential</b> of the score \\(a_k\\) of class \\(k\\): it is always positive and respects the order, a higher score corresponds to a larger number. They become 12.18, 7.39 and 0.37. The square would not do: it would give −3 more weight than 2.'},
    {q:'Now they are positive, but their sum is 19.94. Probabilities must add up to 1.',add:[2],say:'We <b>divide by the sum</b> of all the exponentials, one for each of the \\(K\\) classes. Each number becomes its share of the total: 12.18 / 19.94 = 0.61, and likewise the others.'},
    {q:'What have we obtained?',add:[3],say:'The probability \\(p_k\\) that the network assigns to class \\(k\\). They are three numbers between 0 and 1 and the sum is 1: 0.61 + 0.37 + 0.02.'},
    {q:'The classes now talk to each other. What happens if I raise only the third score, from −1 to 3?',add:[],say:'Its probability rises from 0.02 to 0.51. The other two scores have not changed, but their probabilities fall, from 0.61 to 0.31 and from 0.37 to 0.19: the total to be shared stays 1.'}],
  scene(host){const sv=Svg(host,600,290,'Three scores become exponentials and then probabilities'),g=S('g',null,sv);
    const A=[2.5,2,-1],E=A.map(Math.exp),SUM=E.reduce((u,v)=>u+v,0),P=E.map(v=>v/SUM),X=[130,300,470],B=198,bw=74;
    const US=28,UE=11.5,UP=160;   // pixel per unità: punteggi, esponenziali, probabilità
    return (k,fr,fin)=>{g.textContent='';const kk=fin?3:k;let h,txt,top='',note='';
      const m=ez(clamp((fr-0.18)/0.5,0,1)),sc3=kk===3?(fin?3:-1+4*ez(clamp((fr-0.1)/0.65,0,1))):-1;
      if(kk===0){h=A.map((a,i)=>a*US*(1-m)+E[i]*UE*m);txt=A.map((a,i)=>m<0.5?nf(a,1):'e^'+nf(a,1)+' = '+nf(E[i],2));top=m<0.5?'the scores':'the exponentials: all positive'}
      else if(kk===1){h=E.map((e,i)=>e*UE*(1-m)+P[i]*UP*m);txt=E.map((e,i)=>m<0.5?nf(e,2):nf(e,2)+' / 19.94 = '+nf(P[i],2));top=m<0.5?'sum = 12.18 + 7.39 + 0.37 = 19.94':'each divided by 19.94'}
      else{const p=sm([A[0],A[1],sc3]);h=p.map(v=>v*UP);txt=p.map((v,i)=>'p'+'₁₂₃'[i]+' = '+nf(v,2));top='sum of the three probabilities = 1'}
      S('line',{x1:60,x2:540,y1:B,y2:B,stroke:'#888'},g);
      X.forEach((x,i)=>{const hh=h[i],up=hh>=0;S('rect',{x:x-bw/2,y:up?B-hh:B,width:bw,height:Math.max(1.5,Math.abs(hh)),fill:KC[i]},g);
        lab(g,x,up?B-hh-9:B-9,txt[i],'#fff',null,14.5);
        const sc=i===2?sc3:A[i];bold(lab(g,x,B+50,'class '+(i+1),KC[i],null,14));lab(g,x,B+70,'score '+nf(sc,1),i===2&&kk===3?C.yellow:'#bbb',null,13.5)});
      lab(g,300,24,top,C.yellow,null,15)}}};

/* ---------- 2. cross-entropy ---------- */
BUILD.l13_ce={
  tex:R`\begin{aligned}⟦2|\cL⟧&⟦2|=\;⟧⟦1|-\log⟧⟦0|\,p_t⟧\\[.5em]&⟦3|=\;-\sum_{k=1}^{K}\Yy_k\log p_k⟧\end{aligned}`,
  end:'The cross-entropy: minus the logarithm of the probability given to the true class.',
  steps:[
    {q:'The network gave these four probabilities, and the true class is the third. Which number says whether it did well?',add:[0],say:'The probability assigned to the <b>true class</b>, which we call \\(p_t\\) (\\(t\\) is the number of the true class). Here 0.58. The other three bars do not count.'},
    {q:'We want a cost: small if \\(p_t\\) is close to 1, large if it is close to 0.',add:[1],say:'We take the <b>logarithm and change sign</b>. The logarithm of 1 is zero, and that of numbers smaller than 1 is negative: with the minus in front we get a positive cost. Here −log 0.58 = 0.54.'},
    {q:'How harsh is this cost on those who get it wrong?',add:[2],say:'It is the <b>cross-entropy</b> \\(\\cL\\). Follow the point: with \\(p_t=0.9\\) it costs 0.11; with 0.05 it costs 3.00, and it keeps rising without limit as \\(p_t\\) goes towards zero. Being sure of the wrong answer costs dearly.'},
    {q:'Can it be written without saying in advance which the true class is?',add:[3],say:'Yes, with the one-hot target \\(\\Yy_k\\): we add up the logarithms of all the classes, each multiplied by its \\(\\Yy_k\\). Three terms are multiplied by 0 and vanish; the one for the true class is left, multiplied by 1.'}],
  scene(host){const sv=Svg(host,600,280,'Four probabilities, the true class, and the curve of minus logarithm'),g=S('g',null,sv);
    const P=sm([1.2,0.3,2.0,-0.5]),T=2,X=[52,112,172,232],B=196,UP=170,bw=40;
    const x0=345,x1=572,yb=196,yt=36,LM=3.3,px=p=>x0+(x1-x0)*p,py=l=>yb-(yb-yt)*Math.min(l,LM)/LM,f=p=>-Math.log(p);
    return (k,fr,fin)=>{g.textContent='';const kk=fin?3:k,t=ez(clamp(fr/0.5,0,1));
      /* barre */
      S('line',{x1:24,x2:262,y1:B,y2:B,stroke:'#888'},g);
      P.forEach((v,i)=>{const hot=i===T;S('rect',{x:X[i]-bw/2,y:B-v*UP,width:bw,height:v*UP,fill:C.yellow,opacity:hot?1:.35},g);
        const e=lab(g,X[i],B-v*UP-8,nf(v,2),hot?'#fff':'#aaa',null,14);if(hot)bold(e);lab(g,X[i],B+20,'class '+(i+1),hot?'#fff':'#aaa',null,13);
        if(kk>=3){const a=fin?1:t,e2=bold(lab(g,X[i],B+62,hot?'1':'0',C.green,null,17));e2.setAttribute('opacity',hot?a:a*0.8)}});
      lab(g,X[T],B+40,'true',C.green,null,13);
      if(kk>=3)lab(g,143,B+82,'one-hot target',C.green,null,13).setAttribute('opacity',fin?1:t);
      lab(g,143,22,'predicted probabilities',C.yellow,null,14);
      /* curva */
      if(kk>=1){const a=kk===1?t:1;S('line',{x1:x0,x2:x1,y1:yb,y2:yb,stroke:'#888'},g);S('line',{x1:x0,x2:x0,y1:yb,y2:yt-6,stroke:'#888'},g);
        [0,0.5,1].forEach(v=>{S('line',{x1:px(v),x2:px(v),y1:yb,y2:yb+4,stroke:'#888'},g);lab(g,px(v),yb+20,nf(v,v===0.5?1:0),'#aaa',null,13)});
        [1,2,3].forEach(v=>{S('line',{x1:x0-4,x2:x0,y1:py(v),y2:py(v),stroke:'#888'},g);lab(g,x0-9,py(v)+5,String(v),'#aaa','end',13)});
        lab(g,(x0+x1)/2,yb+42,'probability of the true class','#bbb',null,13);lab(g,x0+10,yt-14,'cost',C.pink,'start',13);
        let d='';const pe=0.037+(1-0.037)*a;for(let i=0;i<=120;i++){const p=0.037+(pe-0.037)*i/120;d+=(i?'L':'M')+px(p).toFixed(1)+' '+py(f(p)).toFixed(1)}
        S('path',{d,fill:'none',stroke:C.pink,'stroke-width':2.6},g);
        let p=P[T];if(kk===2&&!fin){const u=fr;p=u<0.1?P[T]:u<0.4?P[T]+(0.9-P[T])*ez((u-0.1)/0.3):u<0.5?0.9:u<0.9?0.9+(0.05-0.9)*ez((u-0.5)/0.4):0.05}
        if(kk>1||a>0.75){const cx=px(p),cy=py(f(p));S('line',{x1:cx,x2:cx,y1:yb,y2:cy,stroke:'#777','stroke-dasharray':'3 4'},g);S('circle',{cx,cy,r:6.5,fill:'#fff',stroke:'#000','stroke-width':2},g);
          bold(lab(g,460,yt+22,'−log '+nf(p,2)+' = '+nf(f(p),2),'#fff',null,15))}}}}};

/* ---------- 3. la derivata rispetto ai punteggi: p − y ---------- */
BUILD.l13_pmy={
  tex:R`⟦3|\delta_k\;=\;⟧⟦0|\frac{\partial\cL}{\partial a_k}⟧⟦1|\;=\;p_k⟧⟦2|\;-\;\Yy_k⟧`,
  end:'Predicted probability minus target: it is all the last layer needs.',
  steps:[
    {q:'Three scores, and the true class is the first. I shift one score slightly: how much does the loss change?',add:[0],say:'It is the <b>derivative</b> of the loss with respect to the score \\(a_k\\). There is one per class. We start from here: the network gives the true class only 0.19, and the loss is 1.64.'},
    {q:'I raise by 0.1 the score of the second class, which is wrong.',add:[1],say:'Its probability grows at the expense of the others, and that of the true class falls: the loss rises by 0.072. Relative to the push that is about 0.7, and it is exactly the probability \\(p_k\\) of that class, 0.71. The more a wrong class was believed, the more it counts.'},
    {q:'I raise the score of the true class by 0.1 instead.',add:[2],say:'The loss falls by 0.080: relative to the push about −0.8, that is 0.19 − 1. The same rule holds, but we subtract the target \\(\\Yy_k\\), which is 1 only for the true class.'},
    {q:'Let us put the three classes together.',add:[3],say:'They are the <b>error signals</b> \\(\\delta_k\\) of the last layer: −0.81, 0.71 and 0.10. Gradient descent goes the opposite way: it raises the score of the true class and lowers the others, more so the one that was highest.'}],
  scene(host){const sv=Svg(host,600,290,'Three scores: shifting one changes the loss'),g=S('g',null,sv);
    const A=[0.3,1.6,-0.4],P0=sm(A),L0=-Math.log(P0[0]),X=[120,300,480],B=190,UP=130,bw=70,NM=['class 1 (true)','class 2','class 3'];
    return (k,fr,fin)=>{g.textContent='';const kk=fin?3:k,t=ez(clamp((fr-0.1)/0.55,0,1)),a=A.slice(),j=kk===1?1:kk===2?0:-1;
      if(j>=0)a[j]+=0.1*t;const p=sm(a),L=-Math.log(p[0]);
      S('line',{x1:40,x2:560,y1:B,y2:B,stroke:'#888'},g);
      X.forEach((x,i)=>{const hot=i===j,h=p[i]*UP;
        if(j>=0){S('line',{x1:x-bw/2-8,x2:x+bw/2+8,y1:B-P0[i]*UP,y2:B-P0[i]*UP,stroke:'#fff','stroke-dasharray':'4 4',opacity:.7},g)}
        S('rect',{x:x-bw/2,y:B-h,width:bw,height:h,fill:KC[i]},g);lab(g,x,B-Math.max(h,P0[i]*UP)-10,'p = '+nf(p[i],kk===0||kk===3?2:3),'#fff',null,14.5);
        bold(lab(g,x,B+22,NM[i],KC[i],null,14));const e=lab(g,x,B+42,'score '+nf(a[i],2),hot?C.yellow:'#bbb',null,13.5);if(hot)bold(e);
        if(kk===3){const d=P0[i]-(i===0?1:0),ap=fin?1:t,gg=S('g',{opacity:Math.max(ap,0.05)},g);bold(lab(gg,x,B+68,nf(P0[i],2)+' − '+(i===0?1:0)+' = '+nf(d,2),C.pink,null,15));
          const len=14+Math.abs(d)*34,xa=x+bw/2+26,ym=B-52;arrow(gg,xa,ym+(d<0?len/2:-len/2),xa,ym+(d<0?-len/2:len/2),C.yellow,3)}});
      if(kk===1||kk===2){const dl=L-L0;bold(lab(g,300,B+72,'loss: '+nf(L0,3)+' → '+nf(L,3)+'   ('+(dl>=0?'+':'')+nf(dl,3)+')',C.pink,null,15));lab(g,300,24,'dashed line: the probabilities before the push','#bbb',null,13)}
      else if(kk===0)bold(lab(g,300,24,'loss = −log 0.194 = 1.64',C.pink,null,15));
      else lab(g,300,24,'yellow arrows: where gradient descent moves each score',C.yellow,null,13.5)}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
const ln=(g,x1,y1,x2,y2,c,w,dash,op)=>{const a={x1,y1,x2,y2,stroke:c,'stroke-width':w||1.5};if(dash)a['stroke-dasharray']=dash;if(op!=null)a.opacity=op;return S('line',a,g)};
const dotc=(g,x,y,r,c)=>S('circle',{cx:x,cy:y,r,fill:c,stroke:'#000','stroke-width':1},g);

/* ---------- 1. codice, ricostruzione, scarto: un dato e una direzione ---------- */
BUILD.l14_code={
  tex:R`\begin{aligned}⟦2|z⟧&⟦2|=⟧⟦1|\mathbf b^\top⟧⟦0|\Xv⟧\\[.45em]⟦3|\tilde{\Xv}⟧&⟦3|=\mathbf b\,z⟧\\[.45em]⟦4|\lVert\Xv\rVert^2⟧&⟦4|=z^2+\lVert\Xv-\tilde{\Xv}\rVert^2⟧\end{aligned}`,
  end:'One number to compress, one multiplication to go back, and Pythagoras to say how much was lost.',
  steps:[
    {q:'A data point has two coordinates, 5 and 5. We want to describe it with a single number.',add:[0],say:'The <b>data point</b> \\(\\Xv\\): the point (5, 5) of the plane. For now two numbers are needed to say where it is.'},
    {q:'We choose a line through the origin along which to measure it. How do we indicate its direction?',add:[1],say:'With a vector \\(\\mathbf b\\) of length 1: here (0.8, 0.6), and indeed 0.64 + 0.36 = 1. The notation \\(\\mathbf b^\\top\\Xv\\) means: multiply the coordinates pairwise and add up.'},
    {q:'How far must we advance along the line to draw level with the data point?',add:[2],say:'0.8 · 5 + 0.6 · 5 = 7. It is the <b>code</b> \\(z\\) of the data point: its coordinate along the line. Only this number is kept.'},
    {q:'Whoever receives only the 7, how do they get back to a point of the plane?',add:[3],say:'They take \\(z\\) steps along \\(\\mathbf b\\): 7 · (0.8, 0.6) = (5.6, 4.2). It is the <b>reconstruction</b> \\(\\tilde{\\Xv}\\), that is the projection of the data point onto the line.'},
    {q:'How much was lost along the way?',add:[4],say:'The <b>residual</b> between data point and reconstruction has length 1. Code and residual are the legs of a right triangle that has the data point as hypotenuse: 7² + 1² = 50, the squared length of the data point. The larger the code, the smaller the residual.'}],
  scene(host){const sv=Svg(host,600,300,'A point, a line through the origin, the projection of the point and the residual'),bg=S('g',null,sv),g=S('g',null,sv),O=[56,262],u=40,X=v=>O[0]+v*u,Y=v=>O[1]-v*u,b=[0.8,0.6],x=[5,5],z=7,xr=[5.6,4.2],PX=352;
    ln(bg,X(0),Y(0),X(6.7),Y(0),'#777');ln(bg,X(0),Y(0),X(0),Y(5.7),'#777');for(let i=1;i<=6;i++){ln(bg,X(i),Y(0),X(i),Y(0)+5,'#777');lab(bg,X(i),Y(0)+20,String(i),'#888',null,13)}for(let i=1;i<=5;i++){ln(bg,X(0)-5,Y(i),X(0),Y(i),'#777');lab(bg,X(0)-10,Y(i)+5,String(i),'#888','end',13)}
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1)),on=j=>k>j?1:k===j?t:0;
      /* guide delle coordinate */
      if(k===0){const a=on(0);ln(g,X(5),Y(0),X(5),Y(0)+(Y(5)-Y(0))*a,C.blue,1.2,'4 4',.8);ln(g,X(0),Y(5),X(0)+(X(5)-X(0))*a,Y(5),C.blue,1.2,'4 4',.8)}
      /* la retta e la direzione */
      if(k>=1){const a=on(1);ln(g,X(-0.5*b[0]),Y(-0.5*b[1]),X((-0.5+8.2*a)*b[0]),Y((-0.5+8.2*a)*b[1]),'#bbb',1.6)}
      /* ipotenusa */
      if(k>=4){const a=on(4);ln(g,X(0),Y(0),X(x[0]*a),Y(x[1]*a),'#fff',2)}
      /* scarto */
      if(k>=2){const a=k===2?t:1;ln(g,X(x[0]),Y(x[1]),X(x[0]+(xr[0]-x[0])*a),Y(x[1]+(xr[1]-x[1])*a),C.pink,k>=4?3.5:2,k>=4?null:'5 4')}
      /* codice: misura lungo la retta, spostata di lato */
      if(k===2||k>=4){const a=k===2?t:1,ox=7,oy=9;ln(g,X(0)+ox,Y(0)+oy,X(z*a*b[0])+ox,Y(z*a*b[1])+oy,C.orange,3.5);ln(g,X(0)+ox-4,Y(0)+oy-5,X(0)+ox+4,Y(0)+oy+5,C.orange,2);if(a>0.97){ln(g,X(xr[0])+ox-4,Y(xr[1])+oy-5,X(xr[0])+ox+4,Y(xr[1])+oy+5,C.orange,2);lab(g,X(2.8)+24,Y(2.1)+34,k>=4?'7':'z = 7',C.orange,'start',16)}}
      /* ricostruzione: z passi lungo b */
      if(k===3){const n=z*t;for(let i=0;i<Math.floor(n+1e-6);i++)arrow(g,X(i*b[0]),Y(i*b[1]),X((i+1)*b[0]),Y((i+1)*b[1]),C.orange,3);const f=n-Math.floor(n+1e-6);if(f>0.25&&n<z)ln(g,X(Math.floor(n)*b[0]),Y(Math.floor(n)*b[1]),X(n*b[0]),Y(n*b[1]),C.orange,3);if(t>0.97)lab(g,X(2.8)+24,Y(2.1)+34,'7 steps of length 1',C.orange,'start',15)}
      if(k>=1&&k!==3){arrow(g,X(0),Y(0),X(b[0]),Y(b[1]),'#fff',3.5);if(k===1&&t>0.6)lab(g,X(0.4),Y(0.95),'b','#fff',null,17)}
      if(k>=3){const a=k===3?(t>0.97?1:0):1;if(a)dotc(g,X(xr[0]),Y(xr[1]),6.5,C.orange)}
      dotc(g,X(x[0]),Y(x[1]),7,C.blue);lab(g,X(x[0])-12,Y(x[1])-8,'x',C.blue,'end',17);
      /* riquadro dei numeri */
      lab(g,PX,64,'data point: x = (5, 5)',C.blue,'start',15);
      if(k>=1)lab(g,PX,94,'direction: b = (0.8, 0.6)','#fff','start',15).setAttribute('opacity',on(1));
      if(k>=2)lab(g,PX,124,'code: z = 4 + 3 = 7',C.orange,'start',15).setAttribute('opacity',on(2));
      if(k>=3)lab(g,PX,154,'reconstruction: (5.6, 4.2)',C.orange,'start',15).setAttribute('opacity',on(3));
      if(k>=4){lab(g,PX,184,'residual: length 1',C.pink,'start',15).setAttribute('opacity',on(4));lab(g,PX,214,'7² + 1² = 50 = 5² + 5²','#fff','start',15).setAttribute('opacity',on(4))}}}};

/* ---------- 2. la varianza lungo una direzione ---------- */
BUILD.l14_var={
  tex:R`\begin{aligned}⟦3|V⟧&⟦3|=⟧⟦2|\frac1N\sum_{n=1}^{N}⟧⟦1|\big(⟧⟦0|\mathbf b^\top\Xv_n⟧⟦1|\big)^2⟧⟦5|\;=\;\mathbf b^\top S\,\mathbf b⟧\\[.4em]⟦4|S⟧&⟦4|=\frac1N\sum_{n=1}^{N}\Xv_n\Xv_n^\top⟧\end{aligned}`,
  end:'The variance along a direction depends on the data only through the table S. The maximum, 8, is at 45°: how do we find it without trying?',
  steps:[
    {q:'Four data points with zero mean and one direction, the same as before: (0.8, 0.6). Where do the projections fall?',add:[0],say:'The <b>code</b> of data point number \\(n\\), computed as before. For the four data points: 3, 2.6, −3, −2.6.'},
    {q:'How spread out are they around the origin? The sign must not count: −3 is as far as 3.',add:[1],say:'Each code is <b>squared</b>: 9, 6.76, 9, 6.76.'},
    {q:'We need a single number for all the data.',add:[2,3],say:'The <b>mean</b> of the squares over the \\(N\\) data points: (9 + 6.76 + 9 + 6.76) / 4 = 7.88. It is the variance \\(V\\) of the projections along \\(\\mathbf b\\).'},
    {q:'To try another direction we would have to project all the data again. Can we look at them just once?',add:[4],say:'Yes: we summarize them in a table, the <b>covariance matrix</b> \\(S\\). On the diagonal the variance of each coordinate, 5 and 5; off it, how much the two coordinates vary together: 3.'},
    {q:'And the variance along \\(\\mathbf b\\), how does it come out of the table?',add:[5],say:'By multiplying \\(S\\) by \\(\\mathbf b\\) on both sides: 5 · 0.64 + 2 · 3 · 0.48 + 5 · 0.36 = 7.88. The same number as before, without touching the data any more.'},
    {q:'Now changing direction costs little. Which one gives the most?',add:[],say:'Rotating \\(\\mathbf b\\) the variance goes from a minimum of 2 to a maximum of 8. The maximum is at 45°, the direction along which the cloud is stretched.'}],
  scene(host){const sv=Svg(host,600,320,'Four points projected onto a line, the squares of the projections and the covariance matrix'),bg=S('g',null,sv),g=S('g',null,sv),O=[158,160],u=38,X=v=>O[0]+v*u,Y=v=>O[1]-v*u,P=[[3,1],[1,3],[-3,-1],[-1,-3]],TH=Math.atan2(0.6,0.8),PX=342;
    ln(bg,X(-3.9),Y(0),X(3.9),Y(0),'#555');ln(bg,X(0),Y(-3.9),X(0),Y(3.9),'#555');[-3,-2,-1,1,2,3].forEach(i=>{ln(bg,X(i),Y(0)-3,X(i),Y(0)+3,'#666');ln(bg,X(0)-3,Y(i),X(0)+3,Y(i),'#666')});lab(bg,X(3),Y(0)+19,'3','#888',null,13);lab(bg,X(0)-9,Y(3)+5,'3','#888','end',13);
    const V=a=>5+3*Math.sin(2*a),GX=d=>PX+14+d/180*220,GY=v=>272-v*22;
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1)),on=j=>k>j?1:k===j?t:0;
      let th=TH;if(k===5){const a=ez(clamp(fr/0.2,0,1)),c=ez(clamp((fr-0.34)/0.5,0,1));th=TH+(Math.PI/4-TH)*a+(Math.PI/2)*c;if(fin)th=Math.PI/4}
      const b=[Math.cos(th),Math.sin(th)],pj=k===0?t:1;
      ln(g,X(-4*b[0]),Y(-4*b[1]),X(4*b[0]),Y(4*b[1]),'#ddd',1.7);
      P.forEach(q=>{const z=q[0]*b[0]+q[1]*b[1];ln(g,X(q[0]),Y(q[1]),X(q[0]+(z*b[0]-q[0])*pj),Y(q[1]+(z*b[1]-q[1])*pj),C.pink,1.3)});
      P.forEach(q=>{const z=q[0]*b[0]+q[1]*b[1];if(pj>0.02)dotc(g,X(q[0]+(z*b[0]-q[0])*pj),Y(q[1]+(z*b[1]-q[1])*pj),5,C.orange);dotc(g,X(q[0]),Y(q[1]),6,C.blue)});
      arrow(g,X(0),Y(0),X(b[0]),Y(b[1]),'#fff',3.2);
      if(k<=2){const Z=[3,2.6,-3,-2.6],T0=['3','2.6','−3','−2.6'],T1=['3² = 9','2.6² = 6.76','(−3)² = 9','(−2.6)² = 6.76'],bx=PX+118,sc=12.5;
        lab(g,PX,52,k===0?'the codes of the four data points':'the squared codes','#ddd','start',14);
        Z.forEach((zz,i)=>{const y=86+i*34;lab(g,PX,y+5,k===0?'z = '+T0[i]:T1[i],C.orange,'start',15);if(k>=1){const w=zz*zz*sc*(k===1?t:1);S('rect',{x:bx,y:y-9,width:w,height:18,fill:C.orange,opacity:.85},g)}});
        if(k===2){const xm=bx+7.88*sc;ln(g,xm,70,xm,70+142*t,'#fff',2,'5 4');if(t>0.9)lab(g,PX+248,240,'mean = 7.88','#fff','end',16)}}
      else{const cx=PX+92,cy=40,cw=52,vals=[[5,3],[3,5]],a3=on(3);
        if(k<5){lab(g,cx-16,cy+cw+7,'S =','#fff','end',18).setAttribute('opacity',a3);
        vals.forEach((r,i)=>r.forEach((v,j)=>{S('rect',{x:cx+j*cw,y:cy+i*cw,width:cw-4,height:cw-4,fill:i===j?'#2b2b2b':'#181818',stroke:'#555',opacity:a3},g);lab(g,cx+j*cw+cw/2-2,cy+i*cw+cw/2+5,String(v),i===j?C.blue:C.teal,null,20).setAttribute('opacity',a3)}))}
        if(k===3){lab(g,PX,178,'5 and 5: the variances of x₁ and of x₂',C.blue,'start',14).setAttribute('opacity',a3);lab(g,PX,204,'3: how much they vary together',C.teal,'start',14).setAttribute('opacity',a3)}
        if(k===4){lab(g,PX,186,'5·0.64 + 2·3·0.48 + 5·0.36','#ddd','start',15).setAttribute('opacity',t);lab(g,PX,216,'= 3.2 + 2.88 + 1.8 = 7.88',C.orange,'start',16).setAttribute('opacity',t)}
        if(k===5){let d='';for(let i=0;i<=90;i++){const a=i*2;d+=(i?'L':'M')+GX(a).toFixed(1)+' '+GY(V(a*Math.PI/180)).toFixed(1)}
          ln(g,GX(0),GY(0),GX(180),GY(0),'#777');[0,45,90,135,180].forEach(a=>{ln(g,GX(a),GY(0),GX(a),GY(0)+4,'#777');lab(g,GX(a),GY(0)+19,a+'°','#888',null,13)});
          [[2,'2'],[8,'8']].forEach(q=>{ln(g,GX(0),GY(q[0]),GX(180),GY(q[0]),'#555',1,'3 4');lab(g,GX(0)-6,GY(q[0])+5,q[1],'#aaa','end',13)});
          S('path',{d,fill:'none',stroke:C.orange,'stroke-width':2.4},g);const deg=((th*180/Math.PI)%180+180)%180;ln(g,GX(deg),GY(0),GX(deg),GY(V(th)),'#fff',1,'4 4');dotc(g,GX(deg),GY(V(th)),6,C.orange);
          lab(g,PX+14,52,'direction '+nf(deg,0)+'° · variance '+nf(V(th),2),C.orange,'start',15)}}}}};

/* ---------- 3. autovettore e autovalore ---------- */
BUILD.l14_eig={
  tex:R`\begin{aligned}⟦0|S\,\mathbf b⟧&⟦1|=\Rl\,\mathbf b⟧\\[.5em]⟦2|\mathbf b^\top S\,\mathbf b⟧&⟦2|=⟧⟦3|\Rl\,\mathbf b^\top\mathbf b⟧⟦4|\;=\Rl⟧\end{aligned}`,
  end:'The direction of maximum variance is an eigenvector of S, and the variance along it is its eigenvalue.',
  steps:[
    {q:'What does the table \\(S\\) do to a vector? Let us try with \\(\\mathbf b\\) = (1, 0).',add:[0],say:'Multiplying \\(S\\) by \\(\\mathbf b\\) gives another vector, (5, 3): <b>longer and rotated</b> with respect to \\(\\mathbf b\\).'},
    {q:'Let us rotate \\(\\mathbf b\\). Is there a direction in which \\(S\\) stretches without rotating?',add:[1],say:'Yes, at 45°. There \\(\\mathbf b\\) = (0.71, 0.71) and out comes (5.66, 5.66): the same vector, 8 times longer. Such a vector is an <b>eigenvector</b> of \\(S\\), and the factor \\(\\Rl\\) = 8 is its <b>eigenvalue</b>.'},
    {q:'Meanwhile the variance along \\(\\mathbf b\\) has risen from 5 to 8, its maximum. Is that a coincidence?',add:[],say:'No. \\(S\\mathbf b\\) always leans to the side on which the variance grows; the teal stroke shows by how much. As long as it leans, rotating \\(\\mathbf b\\) that way is a gain. At the maximum there is nothing left to gain: \\(S\\mathbf b\\) is aligned with \\(\\mathbf b\\).'},
    {q:'What is the variance along an eigenvector?',add:[2,3],say:'In the formula for the variance we write \\(\\Rl\\mathbf b\\) in place of \\(S\\mathbf b\\). \\(\\Rl\\) is a number and moves to the front.'},
    {q:'And what is left, \\(\\mathbf b^\\top\\mathbf b\\)?',add:[4],say:'It is the squared length of \\(\\mathbf b\\): 0.5 + 0.5 = 1. Only \\(\\Rl\\) is left: the variance along an eigenvector is its eigenvalue, here 8.'}],
  scene(host){const sv=Svg(host,600,320,'A vector of length 1 and the vector that the covariance matrix makes of it'),bg=S('g',null,sv),g=S('g',null,sv),O=[112,276],u=30,X=v=>O[0]+v*u,Y=v=>O[1]-v*u,PX=352,Sb=b=>[5*b[0]+3*b[1],3*b[0]+5*b[1]];
    ln(bg,X(-2.6),Y(0),X(7.4),Y(0),'#555');ln(bg,X(0),Y(-1),X(0),Y(8.2),'#555');S('circle',{cx:X(0),cy:Y(0),r:u,fill:'none',stroke:'#777','stroke-dasharray':'3 4'},bg);
    const cx=PX+70,cy=30,cw=42;lab(bg,cx-14,cy+cw+5,'S =','#fff','end',17);[[5,3],[3,5]].forEach((r,i)=>r.forEach((v,j)=>{S('rect',{x:cx+j*cw,y:cy+i*cw,width:cw-4,height:cw-4,fill:i===j?'#2b2b2b':'#181818',stroke:'#555'},bg);lab(bg,cx+j*cw+cw/2-2,cy+i*cw+cw/2+4,String(v),i===j?C.blue:C.teal,null,18)}));
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.6,0,1));let deg=45,grow=1;
      if(k===0){deg=0;grow=t}else if(k===1)deg=45*ez(clamp(fr/0.75,0,1));else if(k===2&&!fin)deg=45+32*Math.sin(2*Math.PI*clamp(fr/0.92,0,1));
      const a=deg*Math.PI/180,b=[Math.cos(a),Math.sin(a)],s=Sb(b),v=b[0]*s[0]+b[1]*s[1],al=Math.abs(deg-45)<0.6;
      ln(g,X(0),Y(0),X(7*b[0]),Y(7*b[1]),'#888',1,'5 5');
      const e=[b[0]+(s[0]-b[0])*grow,b[1]+(s[1]-b[1])*grow];
      if(k===2&&!al)ln(g,X(v*b[0]),Y(v*b[1]),X(s[0]),Y(s[1]),C.teal,3.5);
      arrow(g,X(0),Y(0),X(e[0]),Y(e[1]),C.yellow,3.2);arrow(g,X(0),Y(0),X(b[0]),Y(b[1]),'#fff',3.6);
      lab(g,PX,150,'b = ('+nf(b[0],2)+', '+nf(b[1],2)+')','#fff','start',15);
      if(grow>0.6)lab(g,PX,178,'S b = ('+nf(s[0],2)+', '+nf(s[1],2)+')',C.yellow,'start',15);
      if(k>=1)lab(g,PX,206,'variance along b: '+nf(v,2),C.orange,'start',15);
      if(k===1&&al||k>=3)lab(g,PX,240,'S b = 8 · b : same direction',C.yellow,'start',15);
      if(k===2&&!al)lab(g,PX,240,'S b leans towards 45°',C.teal,'start',15);
      if(k===2&&al)lab(g,PX,240,'aligned: maximum',C.teal,'start',15);
      if(k>=3)lab(g,PX,268,k===3?'bᵀ S b = 8 · bᵀ b':'bᵀ S b = 8 · 1 = 8',C.orange,'start',15)}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
const ln=(g,x1,y1,x2,y2,c,w,dash,op)=>{const a={x1,y1,x2,y2,stroke:c,'stroke-width':w||1.5};if(dash)a['stroke-dasharray']=dash;if(op!=null)a.opacity=op;return S('line',a,g)};
const dotc=(g,x,y,r,c)=>S('circle',{cx:x,cy:y,r,fill:c,stroke:'#000','stroke-width':1},g);

/* ---------- 1. la distanza di Minkowski ---------- */
BUILD.l15_mink={
  tex:R`⟦4|d_p(\Xv,\mathbf y)\;=\;⟧⟦3|\Big(⟧⟦1|\sum_{k=1}^{D}⟧⟦0|\lvert\Xs_k-y_k\rvert⟧^{⟦2|p⟧}⟦3|\Big)^{1/p}⟧`,
  end:'A family of distances: only the exponent changes, that is how much large differences weigh.',
  steps:[
    {q:'Two points of the plane: \\(\\Xv\\) = (1, 1) and \\(\\mathbf y\\) = (5, 4). How much do they differ, one coordinate at a time?',add:[0],say:'The <b>difference</b> on coordinate number \\(k\\), in absolute value because what counts is by how much they differ and not in which direction: 4 on the first coordinate, 3 on the second.'},
    {q:'Two numbers are too many: we need one. The simplest thing?',add:[1],say:'<b>Adding up</b> the differences of all \\(D\\) coordinates: 4 + 3 = 7. It is the route of someone who can move only along the axes, as between the blocks of a city: the Manhattan distance.'},
    {q:'As the crow flies, though, the route is shorter. How is it computed?',add:[2,3],say:'With Pythagoras\' theorem: each difference <b>squared</b>, then the sum, then the square root: √(16 + 9) = 5. It is the Euclidean distance. With any exponent \\(p\\) in place of the 2, and the power \\(1/p\\) in place of the root, we get a whole family.'},
    {q:'What happens as \\(p\\) is raised?',add:[],say:'The largest difference weighs more and more: with \\(p\\) = 3 the distance is 4.50, with \\(p\\) = 10 it is 4.02. In the limit only that one counts, 4: it is the Chebyshev distance.'},
    {q:'We need a name for the whole family.',add:[4],say:'The <b>Minkowski distance</b> of exponent \\(p\\). On the same pair of points it is 7 with \\(p\\) = 1, 5 with \\(p\\) = 2, and falls towards 4 as \\(p\\) grows.'}],
  scene(host){const sv=Svg(host,600,300,'Two points on a grid: the path along the axes, the one as the crow flies and the distance as the exponent varies'),bg=S('g',null,sv),g=S('g',null,sv),O=[40,268],u=44,X=v=>O[0]+v*u,Y=v=>O[1]-v*u,a=[1,1],b=[5,4],PX=338,GX=d=>PX+16+(d-4)*72,GY=226;
    for(let i=0;i<=6;i++)ln(bg,X(i),Y(0),X(i),Y(5),'#2c2c2c');for(let i=0;i<=5;i++)ln(bg,X(0),Y(i),X(6),Y(i),'#2c2c2c');
    for(let i=1;i<=6;i++)lab(bg,X(i),Y(0)+18,String(i),'#888',null,13);for(let i=1;i<=5;i++)lab(bg,X(0)-9,Y(i)+5,String(i),'#888','end',13);
    const dp=p=>Math.pow(Math.pow(4,p)+Math.pow(3,p),1/p);
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1)),on=j=>k>j?1:k===j?t:0,hot=k===1;
      /* i due tratti lungo gli assi */
      const a0=k===0?clamp(t*2,0,1):1,a1=k===0?clamp(t*2-1,0,1):1;
      ln(g,X(a[0]),Y(a[1]),X(a[0]+4*a0),Y(a[1]),C.orange,hot?4.5:3,null,k>=2?.75:1);if(a1>0)ln(g,X(b[0]),Y(a[1]),X(b[0]),Y(a[1]+3*a1),C.orange,hot?4.5:3,null,k>=2?.75:1);
      if(a0>0.95)lab(g,X(3),Y(1)+21,'4',C.orange,null,17);if(a1>0.95)lab(g,X(5)+13,Y(2.5)+6,'3',C.orange,'start',17);
      /* linea d'aria */
      if(k>=2){const e=on(2);ln(g,X(a[0]),Y(a[1]),X(a[0]+4*e),Y(a[1]+3*e),C.teal,3.5);if(e>0.95)lab(g,X(2.8)-10,Y(2.35)-10,'5',C.teal,'end',17)}
      dotc(g,X(a[0]),Y(a[1]),7.5,C.blue);lab(g,X(a[0])-12,Y(a[1])-10,'x',C.blue,'end',17);dotc(g,X(b[0]),Y(b[1]),7.5,'#fff');lab(g,X(b[0])+12,Y(b[1])-8,'y','#fff','start',17);
      /* riquadro dei numeri */
      lab(g,PX,52,'differences: 4 and 3',C.orange,'start',15).setAttribute('opacity',k===0?clamp(t*2-1,0,1):1);
      if(k>=1)lab(g,PX,82,'p = 1, Manhattan: 4 + 3 = 7',C.orange,'start',15).setAttribute('opacity',on(1));
      if(k>=2)lab(g,PX,112,'p = 2, Euclidean: √(16 + 9) = 5',C.teal,'start',15).setAttribute('opacity',on(2));
      if(k>=3){let p;if(fin)p=2;else if(k===3)p=2+10*ez(clamp(fr/0.85,0,1));else{const s=clamp(fr/0.9,0,1);p=1+11*s*s}
        const d=dp(p),o=on(3);
        if(!fin)lab(g,PX,152,'p = '+nf(p,1)+'  →  distance '+nf(d,2),C.yellow,'start',16);else lab(g,PX,152,'p → ∞, Chebyshev: 4',C.pink,'start',15);
        const gg=S('g',{opacity:o},g);ln(gg,GX(3.85),GY,GX(7.15),GY,'#888',1.5);
        [[4,C.pink,'4'],[5,C.teal,'5'],[7,C.orange,'7']].forEach(q=>{ln(gg,GX(q[0]),GY-7,GX(q[0]),GY+7,q[1],2.5);lab(gg,GX(q[0]),GY+25,q[2],q[1],null,15)});
        lab(gg,GX(4)-10,GY+46,'Chebyshev',C.pink,'start',14);lab(gg,GX(5),GY-16,'Euclidean',C.teal,null,14);lab(gg,GX(7)+10,GY+46,'Manhattan',C.orange,'end',14);
        if(!fin)dotc(gg,GX(d),GY,7,C.yellow)}}}};

/* ---------- 2. la distorsione di k-means ---------- */
BUILD.l15_J={
  tex:R`⟦4|J(c,\boldsymbol\mu)\;=\;⟧⟦3|\sum_{i=1}^{N}⟧⟦2|\lVert⟧⟦0|\Xv_i⟧⟦1|-\boldsymbol\mu_{c_i}⟧⟦2|\rVert^2⟧`,
  end:'The distortion and the two moves that lower it: they are the two steps of the algorithm.',
  steps:[
    {q:'Five data points on a line: 1, 2, 3, 6, 8. Two provisional centroids, at 4 and at 9. How good is this choice? Let us start from one data point.',add:[0],say:'<b>Data point</b> number \\(i\\). We follow the one that is 6.'},
    {q:'Who represents it, and how far away is it?',add:[1],say:'Each data point goes with the nearest centroid: \\(c_i\\) is the number of its group, \\(\\boldsymbol\\mu_{c_i}\\) the centroid of that group. The 6 goes with the centroid at 4, because 9 is farther. The <b>difference</b> is 2.'},
    {q:'To the left or to the right of the centroid is the same: the sign must not count.',add:[2],say:'We take the <b>squared distance</b>, as for the errors in lesson 2. For the 6 it is 4; for the five data points, in order: 9, 4, 1, 4 and 1.'},
    {q:'We need a single number for the whole choice.',add:[3,4],say:'The <b>sum</b> over the \\(N\\) data points: 9 + 4 + 1 + 4 + 1 = 19. It is the <b>distortion</b> \\(J\\), which depends on the groups \\(c\\) and on the centroids \\(\\boldsymbol\\mu\\). The lower it is, the more tightly the data sit around their centroids.'},
    {q:'How do we lower it? First move: groups fixed, the centroids move.',add:[],say:'Each centroid goes to the <b>mean</b> of its data points: (1 + 2 + 3 + 6) / 4 = 3, and the other to 8. Now \\(J\\) = 4 + 1 + 0 + 9 + 0 = 14.'},
    {q:'Second move: centroids fixed, the groups are revised.',add:[],say:'The 6 is now 3 away from its centroid and only 2 from the other: it <b>changes group</b>, and its square drops from 9 to 4. \\(J\\) = 4 + 1 + 0 + 4 + 0 = 9.'},
    {q:'The means again.',add:[],say:'The centroids go to 2 and to 7: \\(J\\) = 1 + 0 + 1 + 1 + 1 = 4. Reassigning the data, nobody changes group any more: we stop.'}],
  scene(host){const sv=Svg(host,600,290,'Five data points on a line, two centroids and the squared distances'),bg=S('g',null,sv),g=S('g',null,sv),X=v=>45+v*51,B=178,D=[1,2,3,6,8],U=11,COL=[C.blue,C.orange];
    ln(bg,X(0),B,X(10),B,'#777');for(let i=0;i<=10;i++){ln(bg,X(i),B-4,X(i),B+4,'#777');lab(bg,X(i),B+24,String(i),D.includes(i)?'#fff':'#777',null,14)}
    lab(bg,X(0)-6,B+59,'centroids','#bbb','start',13);
    const cross=(x,y,c)=>{S('path',{d:`M${x-8} ${y-8}L${x+8} ${y+8}M${x-8} ${y+8}L${x+8} ${y-8}`,stroke:c,'stroke-width':3.5,'stroke-linecap':'round'},g)};
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.6,0,1));
      let mu=[4,9],sw=0;const c=[0,0,0,0,1];/* sw: avanzamento del cambio di gruppo del dato 6 */
      if(k===4)mu=[4-t,9-t];else if(k===5){mu=[3,8];sw=t}else if(k>=6){sw=1;mu=[3-t,8-t]}
      const grp=i=>i===3?(sw>0.5?1:0):c[i];
      /* quadrati */
      let J=0;const sq=D.map((d,i)=>{let v;if(i===3){const v0=(d-mu[0])**2,v1=(d-mu[1])**2;v=v0+(v1-v0)*sw}else v=(d-mu[c[i]])**2;J+=v;return v});
      if(k>=2)D.forEach((d,i)=>{const h=sq[i]*U*(k===2?t:1);S('rect',{x:X(d)-13,y:B-12-h,width:26,height:Math.max(h,0.5),fill:C.pink,opacity:.9},g);if(k>2||t>0.9)lab(g,X(d),B-12-h-7,nf(sq[i],Math.abs(sq[i]-Math.round(sq[i]))<0.005?0:1),C.pink,null,15)});
      /* il dato seguito e la sua distanza dal centroide */
      if(k===0)S('circle',{cx:X(6),cy:B,r:13+2*Math.sin(fr*12),fill:'none',stroke:'#fff','stroke-width':2},g);
      if(k===1){const m=mu[0];ln(g,X(6),B-22,X(6)+(X(m)-X(6))*t,B-22,'#fff',3);ln(g,X(6),B-28,X(6),B-16,'#fff',2);if(t>0.9){ln(g,X(m),B-28,X(m),B-16,'#fff',2);lab(g,X(5),B-32,'2','#fff',null,16)}}
      /* centroidi: croci sotto la retta, con un filo fino alla loro posizione */
      mu.forEach((m,j)=>{ln(g,X(m),B+30,X(m),B+44,COL[j],1.2,'3 3');cross(X(m),B+54,COL[j]);lab(g,X(m),B+86,nf(m,Math.abs(m-Math.round(m))<0.005?0:1),COL[j],null,15)});
      /* dati */
      D.forEach((d,i)=>{const col=k===0?C.lg:COL[grp(i)];dotc(g,X(d),B,7.5,k===1&&t<0.5?C.lg:col)});
      if(k>=3){const a=k===3?t:1;lab(g,580,34,'J = '+nf(J,Math.abs(J-Math.round(J))<0.005?0:1),C.pink,'end',19).setAttribute('opacity',a)}}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
const gs=(x,m,s)=>Math.exp(-0.5*((x-m)/s)**2)/(s*2.5066);
const bell=(X,Y0,sc,m,s,a,b)=>{let d='';for(let i=0;i<=160;i++){const x=a+(b-a)*i/160;d+=(i?'L':'M')+X(x).toFixed(1)+' '+(Y0-sc*gs(x,m,s)).toFixed(1)}return d};

/* ---------- 1. l'obiettivo dell'autoencoder: dato → codice → ricostruzione → confronto → media → minimo ---------- */
BUILD.l16_ae={
  tex:R`⟦5|\min\ \ ⟧⟦4|\frac1N\sum_{i=1}^{N}\ ⟧⟦3|\cl\big(\Xv_i,\ ⟧⟦2|f\big(⟧⟦1|g(⟧⟦0|\Xv_i⟧⟦1|)⟧⟦2|\big)⟧⟦3|\big)⟧`,
  end:'The objective of the autoencoder: to make small, on average, the distance between each data point and its reconstruction.',
  steps:[
    {q:'There are no labels. Where do we start from?',add:[0],say:'From a <b>data point</b>, and nothing else: \\(\\Xv_i\\) is image number \\(i\\), a grid of 12 × 12 pixels, that is 144 numbers between 0 and 1.'},
    {q:'The image must pass through the bottleneck. Who summarizes it?',add:[1],say:'The <b>encoder</b>, which we call \\(g\\): a network that turns the 144 numbers into the <b>code</b>, here eight numbers (the yellow bars).'},
    {q:'From the code we must go back to an image.',add:[2],say:'The <b>decoder</b> does it, which we call \\(f\\): it receives only the eight numbers and produces 144 pixels, the <b>reconstruction</b>.'},
    {q:'Did it come out well? We need a number that says so.',add:[3],say:'A <b>loss</b> \\(\\cl\\) compares the data point with its reconstruction, pixel by pixel.'},
    {q:'A single image is not enough to judge the network.',add:[4],say:'We take the <b>mean</b> of the loss over all \\(N\\) data points.'},
    {q:'What can be changed to lower that number?',add:[5],say:'The weights of the two networks. Training the autoencoder means looking for the weights of \\(g\\) and \\(f\\) that <b>minimize</b> the mean loss: a supervised problem in which the right answer is the input itself.'}],
  scene(host){
    const P=M.pic,W=M.AEW,sv=Svg(host,600,318,'An image goes through encoder and decoder and is compared with its reconstruction');
    if(!P||!W){lab(sv,300,160,'Figure not available.');return ()=>{}}
    const G=P.G,D=P.D,o=W.ae8,bin=atob(o.b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
    const a=new Int16Array(u.buffer);let q=0;const Wm=[],bb=[];
    for(let l=1;l<o.sizes.length;l++){const w=[];for(let j=0;j<o.sizes[l];j++){const r=new Float64Array(o.sizes[l-1]);for(let i=0;i<r.length;i++)r[i]=a[q++]/o.sc;w.push(r)}const b=new Float64Array(o.sizes[l]);for(let j=0;j<b.length;j++)b[j]=a[q++]/o.sc;Wm.push(w);bb.push(b)}
    const layer=(l,z,last)=>Wm[l].map((row,j)=>{let s=bb[l][j];for(let i=0;i<row.length;i++)s+=row[i]*z[i];return last?1/(1+Math.exp(-s)):Math.tanh(s)});
    const img=i=>Float64Array.from(P.IMGS[i],x=>clamp(x,0,1)),mse=(x,y)=>{let s=0;for(let k=0;k<D;k++)s+=(x[k]-y[k])**2;return s/D};
    const ids=[150,151,152,153,154,155,160,163],X=ids.map(img),Z=X.map(x=>layer(0,x,false)),XR=Z.map(z=>layer(1,z,true)),E=X.map((x,i)=>mse(x,XR[i])),mean=E.reduce((s,e)=>s+e,0)/E.length,emax=Math.max(...E);
    const st=BUILD.l16_ae.steps,d0=2;
    st[3].say=`A <b>loss</b> \\(\\cl\\) compares the data point with its reconstruction, pixel by pixel. Here the mean of the squared differences: for this image it is ${nf(E[d0],3)}. Zero would mean a perfect copy.`;
    st[4].say=`We take the <b>mean</b> of the loss over all \\(N\\) data points. On the eight images of the figure the errors range from ${nf(Math.min(...E),3)} to ${nf(emax,3)}, and the mean is ${nf(mean,3)}.`;
    const draw=(g,v,x,y,px)=>{for(let k=0;k<D;k++){const c=Math.round(255*clamp(v[k],0,1));S('rect',{x:x+(k%G)*px,y:y+Math.floor(k/G)*px,width:px+0.4,height:px+0.4,fill:`rgb(${c},${c},${c})`},g)}S('rect',{x,y,width:G*px,height:G*px,fill:'none',stroke:'#555'},g)};
    const gI=S('g',null,sv),gR=S('g',null,sv),gT=S('g',null,sv),g=S('g',null,sv),PX=10,IY=22,IW=G*PX;
    draw(gI,X[d0],30,IY,PX);draw(gR,XR[d0],450,IY,PX);const TX=i=>132+i*54;ids.forEach((id,i)=>draw(gT,X[i],TX(i)+6,278,3));
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),hot=k===5&&!fin?C.yellow:'#bbb';
      gR.setAttribute('opacity',k>2?1:k===2?t:0);gT.setAttribute('opacity',k>4?1:k===4?t:0);
      lab(g,30+IW/2,IY+IW+19,'data point: 144 numbers',C.blue,null,14);
      if(k>=1){const a1=k===1?t:1;arrow(g,160,IY+IW/2,160+52*a1,IY+IW/2,hot,2.6);lab(g,186,IY+IW/2-12,'encoder g',hot,null,13);
        S('line',{x1:226,x2:374,y1:IY+IW/2,y2:IY+IW/2,stroke:'#666'},g);Z[d0].forEach((v,j)=>{const h=Math.abs(v)*50*a1;S('rect',{x:233+j*17.5,y:v>0?IY+IW/2-h:IY+IW/2,width:12,height:h,fill:C.yellow},g)});
        lab(g,300,IY+IW+19,'code: 8 numbers',C.yellow,null,14)}
      if(k>=2){const a2=k===2?t:1;arrow(g,386,IY+IW/2,386+52*a2,IY+IW/2,hot,2.6);lab(g,412,IY+IW/2-12,'decoder f',hot,null,13);lab(g,450+IW/2,IY+IW+19,'reconstruction',C.green,null,14)}
      if(k>=3){const a3=k===3?t:1,y=IY+IW+34;S('path',{d:`M${30+IW/2} ${y}v9H${30+IW/2+(420)*a3}${a3>0.98?'v-9':''}`,fill:'none',stroke:C.pink,'stroke-width':2},g);
        if(a3>0.5)lab(g,300,y+27,'loss of this image: '+nf(E[d0],3),C.pink,null,14)}
      if(k>=4){const a4=k===4?t:1,B=272,sc=42/emax;E.forEach((e,i)=>{const h=e*sc*a4;S('rect',{x:TX(i)+12,y:B-h,width:24,height:h,fill:C.pink,opacity:i===d0?1:0.55},g)});
        const ym=B-mean*sc;S('line',{x1:126,x2:126+440*a4,y1:ym,y2:ym,stroke:'#fff','stroke-dasharray':'6 4'},g);
        lab(g,118,B-22,'mean loss',k===5&&!fin?C.yellow:'#fff','end',13);lab(g,118,B-4,nf(mean,3),k===5&&!fin?C.yellow:'#fff','end',15)}}}};

/* ---------- 2. la loss del VAE: ricostruzione + KL ---------- */
BUILD.l16_vae={
  tex:R`⟦4|\cL\;=\;⟧⟦0|\lVert\Xv-\tilde{\Xv}\rVert^2⟧⟦1|\;+\;⟧⟦4|\sum_{j}⟧⟦3|\tfrac12\big(⟧⟦1|\mu_j^2⟧⟦2|\,+\,\sigma_j^2-1-\log\sigma_j^2⟧⟦3|\big)⟧`,
  end:'The VAE loss: reconstruct well, but with bells that stay close to the standard Gaussian.',
  steps:[
    {q:'Now for each image the encoder produces a bell, and the code is drawn from there. What does the decoder ask for?',add:[0],say:'The <b>reconstruction error</b>, as before. On its own, though, it would push the encoder to narrow the bell down to a point: the less chance there is, the easier it is to reconstruct. We would be back to the ordinary autoencoder.'},
    {q:'We need a penalty that keeps the bells close to the standard one (dashed). First possible flaw: being far from zero.',add:[1],say:'We pay the <b>square of the mean</b>. Here the yellow bell has mean \\(\\mu=1.5\\): it costs 1.5² = 2.25. With zero mean it costs nothing.'},
    {q:'Second possible flaw: being too narrow, or too wide.',add:[2],say:'A term that depends only on the <b>standard deviation</b> \\(\\sigma\\): it is zero when \\(\\sigma=1\\) and grows both when narrowing and when widening. With \\(\\sigma=0.6\\): 0.36 − 1 + 1.02 = 0.38 (the logarithm of 0.36 is −1.02).'},
    {q:'How much does this bell cost in all?',add:[3],say:'Half the sum: ½ · (2.25 + 0.38) = 1.32. It is the <b>KL divergence</b> between the yellow bell and the standard one; the factor ½ comes from its exact formula for two Gaussians.'},
    {q:'The code has several coordinates, and each has its own bell.',add:[4],say:'The penalties of all the coordinates \\(j\\) of the code are <b>added up</b>, and the total is added to the reconstruction error: it is the loss \\(\\cL\\) of the VAE.'}],
  scene(host){const sv=Svg(host,600,272,'The bell produced by the encoder compared with the standard Gaussian'),g=S('g',null,sv),X=v=>30+(v+4)*49,B=222,SC=150,mu=1.5;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),sd=k===0?0.6-0.3*Math.sin(Math.PI*clamp(fr/0.9,0,1)):0.6;
      S('line',{x1:X(-4),x2:X(4),y1:B,y2:B,stroke:'#777'},g);[-4,-2,0,2,4].forEach(v=>{S('line',{x1:X(v),x2:X(v),y1:B,y2:B+5,stroke:'#777'},g);lab(g,X(v),B+21,String(v).replace('-','−'),'#999',null,13)});lab(g,X(0),B+42,'value of the code','#999',null,13);
      if(k>=1)S('path',{d:bell(X,B,SC,0,1,-4,4),fill:'none',stroke:'#fff','stroke-width':1.8,'stroke-dasharray':'5 4',opacity:k===1?t:1},g);
      S('path',{d:bell(X,B,SC,mu,sd,-4,4)+`L${X(4)} ${B}L${X(-4)} ${B}Z`,fill:'rgba(255,255,0,.12)',stroke:C.yellow,'stroke-width':2.6},g);
      if(k===0){lab(g,440,60,'reconstruction only:','#ddd','start',14);lab(g,440,82,'σ = '+nf(sd,2),C.yellow,'start',15)}
      if(k>=1){const a=k===1?t:1;arrow(g,X(0),B-10,X(0)+(X(mu)-X(0))*a,B-10,C.orange,2.6);if(a>0.6)lab(g,X(0)-8,B-6,'μ = 1.5',C.orange,'end',13);lab(g,440,60,'μ² = 2.25',C.orange,'start',15)}
      if(k>=2){const a=k===2?t:1,y1=B-SC*gs(mu+0.6,mu,0.6),y0=B-SC*gs(1,0,1);
        S('line',{x1:X(mu),x2:X(mu)+(X(mu+0.6)-X(mu))*a,y1,y2:y1,stroke:C.purple,'stroke-width':3},g);lab(g,X(mu+0.6)+8,y1+5,'σ = 0.6',C.purple,'start',13);
        S('line',{x1:X(0),x2:X(0)-(X(0)-X(-1))*a,y1:y0,y2:y0,stroke:'#fff','stroke-width':3},g);lab(g,X(-1)-18,y0-3,'σ = 1','#fff','end',13);
        lab(g,440,88,'σ² − 1 − log σ² = 0.38',C.purple,'start',14)}
      if(k>=3){S('line',{x1:440,x2:590,y1:102,y2:102,stroke:'#666'},g);lab(g,440,126,'KL penalty = 1.32',C.pink,'start',16)}
      if(k>=4){lab(g,440,158,'one for each coordinate','#bbb','start',13);lab(g,440,176,'of the code, added up','#bbb','start',13)}}}};

/* ---------- 3. il reparameterization trick ---------- */
BUILD.l16_rep={
  tex:R`⟦3|z\;=\;⟧⟦2|\mu\;+\;⟧⟦1|\sigma\cdot⟧⟦0|\Eps⟧⟦0|\,,\qquad\Eps\sim\mathcal N(0,1)⟧`,
  end:'Chance comes in from outside; the code is an ordinary formula of mean and standard deviation.',
  steps:[
    {q:'Drawing a random number cannot be differentiated. Can we at least draw it without using the parameters of the network?',add:[0],say:'Yes: we draw a <b>noise</b> term \\(\\Eps\\) from the standard Gaussian, which always has mean 0 and standard deviation 1 (this is what the notation \\(\\Eps\\sim\\mathcal N(0,1)\\) says). Here 0.3 came out.'},
    {q:'But the encoder wanted a bell of width \\(\\sigma=2\\).',add:[1],say:'We <b>multiply</b> the noise by \\(\\sigma\\): the bell becomes twice as wide, and the point goes to 2 · 0.3 = 0.6.'},
    {q:'And it wanted it centred at \\(\\mu=5\\).',add:[2],say:'We <b>add</b> \\(\\mu\\): the whole bell shifts, and the point arrives at 5 + 0.6 = 5.6.'},
    {q:'What have we gained?',add:[3],say:'The <b>code</b> \\(z\\) has the same distribution as before, but now it responds smoothly to the parameters. I shift \\(\\mu\\) by 1: \\(z\\) shifts by 1. I shift \\(\\sigma\\) by 1: \\(z\\) shifts by 0.3, that is by \\(\\Eps\\). The noise stays still.'}],
  scene(host){const sv=Svg(host,600,292,'The standard noise and the code obtained from it'),g=S('g',null,sv),X=v=>30+(v+4)*33.75,B1=104,B2=236,eps=0.3;
    const axis=(B,tt)=>{S('line',{x1:X(-4),x2:X(12),y1:B,y2:B,stroke:'#777'},g);for(let v=-4;v<=12;v+=2){S('line',{x1:X(v),x2:X(v),y1:B,y2:B+5,stroke:'#777'},g);lab(g,X(v),B+20,String(v).replace('-','−'),'#999',null,13)}};
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.55,0,1));let mu=0,sd=1,note='';
      if(k===1)sd=1+t;if(k>=2)sd=2;if(k===2)mu=5*t;if(k>=3)mu=5;
      if(k===3){if(fr<0.5){mu=5+Math.sin(Math.PI*clamp(fr/0.45,0,1));note='I shift μ: z shifts by the same amount'}else{sd=2+Math.sin(Math.PI*clamp((fr-0.5)/0.45,0,1));note='I shift σ: z shifts ε times as much'}}
      const z=mu+sd*eps;axis(B1);lab(g,X(-4),20,'noise ε, drawn from the standard Gaussian',C.purple,'start',13);
      S('path',{d:bell(X,B1,150,0,1,-4,12)+`L${X(12)} ${B1}L${X(-4)} ${B1}Z`,fill:'rgba(202,163,232,.14)',stroke:C.purple,'stroke-width':2},g);
      const dy=k===0?B1-70*(1-t):B1;S('circle',{cx:X(eps),cy:dy,r:7,fill:C.purple,stroke:'#000'},g);lab(g,X(2.6),B1-34,'ε = 0.3',C.purple,'start',15);
      if(k>=1){axis(B2);lab(g,X(12),B2+44,'code z','#bbb','end',13);
        S('path',{d:bell(X,B2,170,mu,sd,-4,12)+`L${X(12)} ${B2}L${X(-4)} ${B2}Z`,fill:'rgba(255,255,0,.10)',stroke:C.yellow,'stroke-width':2.2},g);
        S('line',{x1:X(eps),y1:B1+26,x2:X(z),y2:B2-8,stroke:'#888','stroke-dasharray':'4 4'},g);S('circle',{cx:X(z),cy:B2,r:7,fill:C.yellow,stroke:'#000'},g);
        const sr=Math.round(sd*10)/10,mr=Math.round(mu*10)/10,tx2=k===1?'σ · ε = '+nf(sr,1)+' · 0.3 = '+nf(sr*eps+1e-9,2):'μ + σ · ε = '+nf(mr,1)+' + '+nf(sr,1)+' · 0.3 = '+nf(mr+sr*eps+1e-9,2);lab(g,X(12),B1+44,tx2,C.yellow,'end',14);
        if(note)lab(g,X(-4),B2+44,note,'#fff','start',13)}
      else lab(g,X(4),B2-40,'the code is computed below, starting from this number','#888',null,13)}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;

/* ---------- 1. il regret: da «quanto avrei vinto» a gap × tiri ---------- */
BUILD.l17_regret={
  tex:R`⟦2|R_T\;=\;⟧⟦0|T\mu^*⟧⟦1|\;-\;\mathbb E\Big[\sum_{t=1}^{T}r_t\Big]⟧⟦4|\;=\;\sum_{a}⟧⟦3|\Delta_a⟧⟦4|\,\mathbb E[N_a(T)]⟧`,
  end:'Regret accumulates only by pulling the wrong arms: for each one, gap times number of pulls.',
  steps:[
    {q:'Thirty rounds, three machines with means 0.7, 0.5 and 0.3. How much would someone who already knew which is best win?',add:[0],say:'They would always play that one. On average they collect the <b>number of rounds</b> \\(T\\) times the mean of the best arm, \\(\\mu^*\\): 30 · 0.7 = 21.'},
    {q:'We instead pulled the first 15 times, the second 10 and the third 5.',add:[1],say:'The <b>expected total reward</b>: \\(r_t\\) is the reward of round \\(t\\), the sum collects them all, and \\(\\mathbb E\\) denotes the mean over all possible outcomes of chance. Here 15 · 0.7 + 10 · 0.5 + 5 · 0.3 = 17.'},
    {q:'How much did not knowing cost us?',add:[2],say:'The difference is the <b>regret</b> after \\(T\\) rounds: 21 − 17 = 4.'},
    {q:'Where do those 4 points come from? Let us look at one pull at a time.',add:[3],say:'Each pull of an arm \\(a\\) loses on average its <b>gap</b> \\(\\Delta_a\\), the distance from the mean of the best one: 0 for the first machine, 0.2 for the second, 0.4 for the third.'},
    {q:'Then it is enough to count the pulls of each arm.',add:[4],say:'\\(N_a(T)\\) is the <b>number of pulls</b> received by arm \\(a\\) in the \\(T\\) rounds. Gap times pulls, added up over all the arms: 0 · 15 + 0.2 · 10 + 0.4 · 5 = 4. The same number as before.'}],
  scene(host){const sv=Svg(host,600,268,'Thirty pulls split among three machines and what was lost compared with the best one'),g=S('g',null,sv),B=206,U=214,X0=64,W=496/30,MU=[0.7,0.5,0.3],N=[15,10,5],CL=[C.blue,C.orange,C.green],ST=[0,15,25];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),yT=B-0.7*U;
      S('line',{x1:X0-6,x2:X0+496,y1:B,y2:B,stroke:'#777'},g);
      const a0=k===0?t:1;S('rect',{x:X0,y:yT,width:496*a0,height:0.7*U,fill:'rgba(255,255,255,.05)',stroke:'none'},g);S('line',{x1:X0,x2:X0+496*a0,y1:yT,y2:yT,stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 4'},g);
      lab(g,X0-10,yT+5,'0.7','#fff','end',13);lab(g,X0-10,B+5,'0','#999','end',13);lab(g,X0,24,'know-it-all: 30 · 0.7 = 21','#fff','start',14);
      if(k===0)lab(g,X0+248,B+22,'30 rounds, always the best machine','#bbb',null,13);
      if(k>=1){const a1=k===1?t:1;for(let i=0;i<30;i++){const j=i<15?0:i<25?1:2,h=MU[j]*U*a1;S('rect',{x:X0+i*W+1.2,y:B-h,width:W-2.4,height:h,fill:CL[j],opacity:.85},g)}
        MU.forEach((m,j)=>{const cx=X0+(ST[j]+N[j]/2)*W;lab(g,cx,B+20,N[j]+' pulls',CL[j],null,14);lab(g,cx,B+39,'mean '+nf(m,1),CL[j],null,13)});lab(g,340,24,'us: 17','#ddd',null,14)}
      if(k>=2){const a2=k===2?t:1;[1,2].forEach(j=>{const x=X0+ST[j]*W,w=N[j]*W,h=(0.7-MU[j])*U;S('rect',{x:x+1,y:yT+1,width:w-2,height:(h-2)*a2,fill:C.pink,opacity:.5},g);
          if(k===3){const a3=t,xa=x+13;S('line',{x1:xa,x2:xa,y1:yT+3,y2:yT+3+(h-6)*a3,stroke:'#fff','stroke-width':2.4},g);if(a3>0.6)lab(g,xa+8,yT+h/2+5,'gap '+nf(0.7-MU[j],1),'#fff','start',13)}
          if(k>=4)lab(g,x+w/2,yT+h/2+5,nf(0.7-MU[j],1)+' · '+N[j]+' = 2','#fff',null,13)});
        lab(g,X0+496,24,k>=4?'regret: 2 + 2 = 4':'regret: 21 − 17 = 4',C.pink,'end',14)}}}};

/* ---------- 2. l'indice UCB: media + margine di incertezza ---------- */
BUILD.l17_ucb={
  tex:R`⟦2|\mathrm{UCB}_t(a)\;=\;⟧⟦0|\hat\mu_t(a)⟧⟦2|\;+\;⟧⟦1|\sqrt{\frac{2\log T}{N_t(a)}}⟧`,
  end:'The UCB index: the observed mean plus a margin that narrows with every pull. We play the arm with the highest index.',
  steps:[
    {q:'Two machines, a hundred rounds in all. A has been tried 50 times, B only 2. Which one looks better?',add:[0],say:'The <b>observed mean</b> \\(\\hat\\mu_t(a)\\) of arm \\(a\\) before round \\(t\\): 0.60 for A, 0.50 for B. A looks better, but on B we have only two pulls.'},
    {q:'How far can we trust a mean computed on a few pulls?',add:[1],say:'An <b>uncertainty margin</b> says so, which narrows with the number of pulls \\(N_t(a)\\) of the arm. With \\(T=100\\) the numerator is 9.21: for A the margin is 0.43, for B it is 2.15. The term \\(\\log T\\) keeps it wide enough to contain the true value almost certainly in all the rounds.'},
    {q:'Inside the band the true value can be anywhere. Which end should we believe?',add:[2],say:'The <b>top</b> one: it is optimism in the face of uncertainty. The index of A is 0.60 + 0.43 = 1.03, that of B is 0.50 + 2.15 = 2.65. We play B, precisely because little is known about it.'},
    {q:'And if B, tried again, does not keep its promise?',add:[],say:'Every pull narrows its band. After 40 pulls, with a mean of 0.45, the margin of B has fallen to 0.48 and the index to 0.93: less than 1.03. We go back to A. The optimism has corrected itself, without wasting more pulls.'}],
  scene(host){const sv=Svg(host,600,300,'Observed mean and uncertainty band of two machines'),g=S('g',null,sv),Y=v=>244-v*72,L=2*Math.log(100),XA=210,XB=420;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),u=k===3?ez(clamp(fr/0.8,0,1)):0,nB=k===3?Math.round(2+38*u):2,mB=k===3?0.5-0.05*u:0.5,a1=k===0?0:k===1?t:1;
      S('line',{x1:90,x2:540,y1:Y(0),y2:Y(0),stroke:'#777'},g);[0,1,2].forEach(v=>{S('line',{x1:84,x2:90,y1:Y(v),y2:Y(v),stroke:'#777'},g);lab(g,78,Y(v)+5,String(v),'#999','end',13)});S('line',{x1:90,x2:90,y1:Y(0),y2:Y(2.8),stroke:'#777'},g);
      const D=[[XA,0.6,50,C.blue,'A'],[XB,mB,nB,C.orange,'B']].map(d=>{const mg=Math.sqrt(L/d[2]);return {x:d[0],m:d[1],n:d[2],c:d[3],nm:d[4],mg,ix:d[1]+mg}}),best=D[0].ix>=D[1].ix?0:1;
      D.forEach((d,j)=>{const hi=d.m+d.mg*a1,lo=Math.max(0,d.m-d.mg*a1);
        if(a1>0){S('rect',{x:d.x-15,y:Y(hi),width:30,height:Y(lo)-Y(hi),rx:4,fill:d.c,opacity:.45},g);if(a1>0.7)lab(g,d.x+26,(Y(hi)+Y(d.m))/2+5,'± '+nf(d.mg,2),d.c,'start',14)}
        if(k>=2){const a2=k===2?t:1;S('line',{x1:d.x-24*a2,x2:d.x+24*a2,y1:Y(hi),y2:Y(hi),stroke:C.yellow,'stroke-width':3.5},g);lab(g,d.x-30,Y(hi)+5,nf(d.ix,2),C.yellow,'end',15);
          if(j===best&&(k>2||t>0.6))S('rect',{x:d.x-88,y:26,width:176,height:270,rx:9,fill:'none',stroke:C.yellow,'stroke-width':2},g)}
        S('circle',{cx:d.x,cy:Y(d.m),r:6.5,fill:'#fff',stroke:'#000'},g);if(k<2)lab(g,d.x-24,Y(d.m)+5,nf(d.m,2),'#fff','end',14);
        lab(g,d.x,Y(0)+21,'machine '+d.nm+': mean '+nf(d.m,2),d.c,null,14);lab(g,d.x,Y(0)+40,d.n+' pulls','#ccc',null,13)})}}};

/* ---------- 3. l'aggiornamento di Hedge ---------- */
BUILD.l17_hedge={
  tex:R`⟦3|w_{t+1}(a)\;=\;⟧⟦0|w_t(a)⟧⟦1|\;e⟧^{⟦1|-⟧⟦2|\Et\,⟧⟦1|\cl_t(a)⟧}`,
  end:'Hedge: at each round the weight of an arm shrinks the more the arm has lost.',
  steps:[
    {q:'Two machines and a weight for each, at the start 1 and 1. With what probability is each one played?',add:[0],say:'\\(w_t(a)\\) is the <b>weight</b> of arm \\(a\\) at round \\(t\\). Each arm is played in proportion to its weight: here 1 / (1 + 1), that is 50% each.'},
    {q:'The losses of the round arrive: machine 1 lost 1, machine 2 lost 0. Whoever lost must count less.',add:[1],say:'The weight is <b>multiplied</b> by \\(e\\) raised to minus the loss \\(\\cl_t(a)\\): with loss 0 the factor is 1 and the weight stays intact; with loss 1 it is 0.37. Multiplying, rather than subtracting, keeps the weights always positive.'},
    {q:'A single unlucky round, and machine 1 has lost almost two thirds of its weight. Is that not too much?',add:[2],say:'The reaction is tuned with the <b>learning rate</b> \\(\\Et\\), which multiplies the loss. With \\(\\Et=0.5\\) the factor becomes \\(e^{-0.5}\\), that is 0.61: a lighter punishment.'},
    {q:'What changes at the next round?',add:[3],say:'The <b>new weights</b> are 0.61 and 1. Machine 1 will be played with probability 0.61 / 1.61, that is 38%; machine 2 with 62%. Neither is ruled out: the adversary cannot predict the choice.'}],
  scene(host){const sv=Svg(host,600,282,'The weights of two machines before and after the losses, and the probabilities of play'),g=S('g',null,sv),B=176,U=110,XS=[150,390],CL=[C.blue,C.green];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),e1=Math.exp(-1),e5=Math.exp(-0.5),w1=k===0?1:k===1?1-(1-e1)*t:k===2?e1+(e5-e1)*t:e5,W=[w1,1],p1=k<3?0.5:0.5+(e5/(1+e5)-0.5)*t;
      S('line',{x1:60,x2:540,y1:B,y2:B,stroke:'#777'},g);
      XS.forEach((x,j)=>{S('rect',{x:x-32,y:B-U,width:64,height:U,fill:'none',stroke:'#666','stroke-dasharray':'4 4'},g);S('rect',{x:x-32,y:B-W[j]*U,width:64,height:W[j]*U,fill:CL[j],opacity:.85},g);
        lab(g,x,B+20,'machine '+(j+1),CL[j],null,14);lab(g,x-40,B-W[j]*U+5,'weight '+nf(W[j],2),'#fff','end',14);
        if(k>=1)lab(g,x,30,'loss '+(j?'0':'1'),j?'#bbb':C.red,null,15)});
      if(k===1){lab(g,XS[0]+42,B-U/2,'× 0.37','#fff','start',15);lab(g,XS[0]+42,B-U/2+19,'(e to the −1)','#bbb','start',13)}
      if(k>=2){lab(g,XS[0]+42,B-U/2,'× 0.61','#fff','start',15);lab(g,XS[0]+42,B-U/2+19,'(e to the −0.5)','#bbb','start',13)}
      if(k>=1)lab(g,XS[1]+42,B-U/2,'× 1','#fff','start',15);
      const SX=60,SW=480,SY=234;lab(g,300,SY-9,k<3?'probability of play in this round':'probability of play at the next round','#ccc',null,13);
      S('rect',{x:SX,y:SY,width:SW*p1,height:28,fill:CL[0],opacity:.85},g);S('rect',{x:SX+SW*p1,y:SY,width:SW*(1-p1),height:28,fill:CL[1],opacity:.85},g);
      lab(g,SX+SW*p1/2,SY+19,'machine 1: '+Math.round(p1*100)+'%','#000',null,14);lab(g,SX+SW*p1+SW*(1-p1)/2,SY+19,'machine 2: '+Math.round((1-p1)*100)+'%','#000',null,14)}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {K,S,H,C,nf,kn,clamp,rng,Plot,arrow,Svg}=M,{lab,plane,ez,tx}=M.bld,BUILD=M.BUILD,R=String.raw;
const vcol=v=>v>=0?`rgba(131,193,103,${clamp(0.04+0.8*v,0,0.9)})`:`rgba(252,98,85,${clamp(-0.85*v,0,0.9)})`;
const DX=[0,1,0,-1],DY=[-1,0,1,0];

/* ---------- 1. il ritorno scontato ---------- */
BUILD.l18_ret={
  tex:R`⟦3|G\;=\;⟧⟦0|r_0⟧⟦1|\;+\;\Gk\,r_1⟧⟦2|\;+\;\Gk^2r_2⟧⟦3|\;+\;\dots⟧⟦4|\;=\;\sum_{t\ge0}\Gk^t\,r_t⟧`,
  end:'The return: all the rewards to come, each discounted once for every step of waiting.',
  steps:[
    {q:'The student decides to study three times in a row: −2, −2, +10. How much is this plan worth? Let us begin with the first move.',add:[0],say:'The <b>immediate reward</b>, \\(r_0\\): −2. Anyone looking only at this would never study.'},
    {q:'Does the reward of the next move count as much as the one now?',add:[1],say:'A little less: it is multiplied by the <b>discount factor</b> \\(\\Gk\\), a number between 0 and 1. With \\(\\Gk=0.9\\) the second −2 weighs 0.9 · (−2) = −1.8.'},
    {q:'And the one that arrives two moves later?',add:[2],say:'It is discounted <b>twice</b>: 0.9 · 0.9 = 0.81. The final +10 counts 8.1.'},
    {q:'Now we can grade the whole plan.',add:[3],say:'The <b>return</b> \\(G\\) is the sum of the discounted rewards: −2 − 1.8 + 8.1 = 4.3. The dots say that, if the story goes on, each extra move brings one more discount.'},
    {q:'Can it be written more compactly?',add:[4],say:'Yes: the reward \\(r_t\\) received after \\(t\\) steps weighs \\(\\Gk^t\\), and they are all added up. For \\(t=0\\) the weight is 1: the immediate reward counts in full.'}],
  scene(host){const sv=Svg(host,600,262,'Three rewards and their value after discounting'),g=S('g',null,sv),B=168,U=12.5,XS=[130,290,450],RW=[-2,-2,10],WT=[1,0.9,0.81],WL=['1','0.9','0.81'],DL=['−2','−1.8','+8.1'];
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1));S('line',{x1:60,x2:560,y1:B,y2:B,stroke:'#777'},g);
      RW.forEach((v,i)=>{const x=XS[i],bar=(x0,val,col,op)=>S('rect',{x:x0,y:B-Math.max(0,val)*U,width:38,height:Math.abs(val)*U,fill:col,opacity:op},g);
        bar(x-42,v,'#888',1);lab(g,x-23,v>0?B-v*U-8:B-8,String(v).replace('-','−').replace(/^(\d)/,'+$1'),'#ccc',null,14);
        if(k>=i){const a=k===i?t:1,d=v*(1+(WT[i]-1)*a);bar(x+4,d,C.yellow,.95);if(a>0.5)lab(g,x+23,v>0?B-d*U-8:B-8,DL[i],C.yellow,null,14)}
        lab(g,x,B+46,'move '+(i+1),'#ccc',null,14);if(k>=i)lab(g,x,B+66,'weight '+WL[i],C.orange,null,14)});
      if(k>=3){lab(g,560,B+46,'…','#aaa','end',20);lab(g,60,26,'G = −2 − 1.8 + 8.1 = 4.3',C.yellow,'start',16)}
      else lab(g,60,26,'grey: reward · yellow: discounted reward','#aaa','start',13)}}};

/* ---------- 2. l'equazione di Bellman su una casella ---------- */
BUILD.l18_bell={
  tex:R`⟦4|V^*(s)\;=\;⟧⟦3|\max_a\Big(⟧⟦0|r(s,a)⟧⟦1|\;+\;⟧⟦2|\Gk⟧⟦1|\sum_{s'}p(s,a,s')\,V^*(s')⟧⟦3|\Big)⟧`,
  end:'The Bellman equation: the value of a state is the best, among the actions, of "reward now plus discounted value of where I arrive".',
  steps:[
    {q:'You are in the cell next to the pit, and the other cells already have their value. You try a move: up. What do you receive right away?',add:[0],say:'The <b>immediate reward</b> \\(r(s,a)\\) of action \\(a\\) taken in state \\(s\\). Going up you do not enter any cell with a prize: 0.'},
    {q:'But the move takes you to another cell, and from there the game goes on.',add:[1],say:'We add the <b>value of the state of arrival</b>, \\(V^*(s\')\\): going up you arrive in the cell worth 1.00. The sum weighted with the probabilities \\(p\\) is needed when the outcome is uncertain: it averages over the possible arrivals. Here the arrival is certain and only one term is left.'},
    {q:'That value, though, you will collect one move later.',add:[2],say:'So it is <b>discounted</b>: 0.9 · 1.00 = 0.90. The move "up" is worth in all 0 + 0.90 = 0.90.'},
    {q:'And the other three moves?',add:[3],say:'Same calculation: right ends in the pit, −1; down is worth 0.9 · 0.81 = 0.73; on the left there is the wall, you stay put and the move is worth 0.9 times this same cell. Whoever plays best chooses the <b>best</b> one: the maximum over the actions.'},
    {q:'How much, then, is this cell worth?',add:[4],say:'The maximum, 0.90: it is its <b>optimal value</b> \\(V^*(s)\\). The move to the left is therefore worth 0.9 · 0.90 = 0.81. The same equation holds in every cell: each is defined from its neighbours.'}],
  scene(host){const sv=Svg(host,600,276,'The grid world and the comparison of the four moves from one cell'),CS=80,GX=14,GY=18;
    if(!M.rl){lab(sv,300,140,'Figure not available.');return ()=>{}}
    const step=M.rl.step,TERM={3:1,7:-1,0:0.2},WALL=5,free=s=>s!==WALL&&!(s in TERM),X=s=>GX+(s%4)*CS,Y=s=>GY+Math.floor(s/4)*CS;
    let V=new Float64Array(12);for(let n=0;n<60;n++){const N=new Float64Array(12);for(let s=0;s<12;s++){if(!free(s))continue;let b=-1e9;for(let a=0;a<4;a++){const q=step(s,a);b=Math.max(b,q[1]+0.9*V[q[0]])}N[s]=b}V=N}
    const sel=6,bg=S('g',null,sv),g=S('g',null,sv),cx=X(sel)+CS/2,cy=Y(sel)+CS/2,AN=['up','right','down','left'];
    for(let s=0;s<12;s++){S('rect',{x:X(s)+2,y:Y(s)+2,width:CS-4,height:CS-4,rx:5,fill:s===WALL?'#3a3a3a':s in TERM?vcol(TERM[s]*(TERM[s]>0&&TERM[s]<1?2.2:1)):s===sel?'#101010':vcol(V[s]*0.6),stroke:'#555'},bg);
      if(s in TERM)lab(bg,X(s)+CS/2,Y(s)+CS/2+7,(TERM[s]>0?'+':'−')+nf(Math.abs(TERM[s]),TERM[s]%1?1:0),'#fff',null,20).style.fontWeight='600';
      else if(s===WALL)lab(bg,X(s)+CS/2,Y(s)+CS/2+5,'wall','#aaa',null,14);else if(s!==sel)lab(bg,X(s)+CS/2,Y(s)+CS/2+6,nf(V[s],2),'#fff',null,16)}
    const Q=[0,1,2,3].map(a=>{const q=step(sel,a);return {r:q[1],to:q[0],v:V[q[0]],tot:q[1]+0.9*V[q[0]]}}),PX=352,sg=v=>v<0?'−'+nf(-v,0):nf(v,0);
    return (k,fr,fin)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),nOther=k<3?0:k===3?Math.min(3,Math.floor(fr*3.6)+1):3;
      S('rect',{x:X(sel)+2,y:Y(sel)+2,width:CS-4,height:CS-4,rx:5,fill:k>=4?vcol(V[sel]*0.6):'none',stroke:C.yellow,'stroke-width':3},g);
      lab(g,cx,cy+6,k>=4?nf(V[sel],2):'?',k>=4?C.yellow:'#fff',null,k>=4?17:20).style.fontWeight='600';
      const ar=(a,col,len)=>arrow(g,cx+DX[a]*20,cy+DY[a]*20-(DY[a]?0:-18),cx+DX[a]*(20+len),cy+DY[a]*(20+len)-(DY[a]?0:-18),col,2.6);
      ar(0,C.yellow,k===0?34*t:34);
      if(k===1||k===2)S('rect',{x:X(2)+2,y:Y(2)+2,width:CS-4,height:CS-4,rx:5,fill:'none',stroke:C.teal,'stroke-width':3,opacity:k===1?t:1},g);
      for(let i=1;i<=nOther;i++)ar(i,k>=4?'#777':'#ccc',30);
      const line=(i,txt,col,w)=>{const e=lab(g,PX,62+i*30,txt,col,'start',14);if(w)e.style.fontWeight='600';return e};
      const up=k===0?'up: 0':k===1?'up: 0 + … · 1.00':'up: 0 + 0.9 · 1.00 = 0.90';line(0,up,C.yellow,k>=4);
      for(let i=1;i<=nOther;i++){const q=Q[i],self=q.to===sel;line(i,AN[i]+': '+sg(q.r)+' + 0.9 · '+(self&&k<4?'?':nf(q.v,2))+(self&&k<4?'':' = '+nf(q.tot,2)),k>=4?'#999':'#ddd')}
      lab(g,PX,34,'how much each move is worth','#aaa','start',13);
      if(k>=3&&(k>3||fr>0.85)){S('line',{x1:PX,x2:586,y1:62+3.55*30,y2:62+3.55*30,stroke:'#666'},g);lab(g,PX,62+4.5*30,'the maximum: 0.90 (up)',C.yellow,'start',15).style.fontWeight='600'}}}};

/* ---------- 3. la regola di Q-learning ---------- */
BUILD.l18_q={
  tex:R`⟦3|Q(s,a)\;\leftarrow\;⟧⟦2|(1-\Et)\,⟧⟦0|Q(s,a)⟧⟦2|\;+\;\Et⟧⟦1|\Big(r+\Gk\max_{a'}Q(s',a')\Big)⟧`,
  end:'Q-learning: at each move the old value shifts towards the target by a fraction equal to the learning rate.',
  steps:[
    {q:'Any moment of training. The agent is in the cell next to the pit and is about to go up. What does the table say today about this move?',add:[0],say:'The <b>old value</b> \\(Q(s,a)\\): the current estimate of how much taking action \\(a\\) in state \\(s\\) pays. For "up" from this cell, let us suppose 0.40.'},
    {q:'The move is made: reward 0, and the agent is in a new cell. What does this experience suggest?',add:[1],say:'A <b>target</b>: the reward \\(r\\) just received, plus the discount \\(\\Gk\\) times the value of the best move in the state of arrival \\(s\'\\), read from the table. Here the best is "right", 0.80: the target is 0 + 0.9 · 0.80 = 0.72.'},
    {q:'The target comes from a single experience and from estimates that are still uncertain. Can it be trusted completely?',add:[2],say:'No: we move towards the target only by a fraction \\(\\Et\\), the <b>learning rate</b>. With \\(\\Et=0.5\\) we keep half of the old value and half of the target: 0.5 · 0.40 + 0.5 · 0.72 = 0.56.'},
    {q:'What changes in the table?',add:[3],say:'The arrow \\(\\leftarrow\\) means "becomes": the number for "up" in that cell goes from 0.40 to 0.56. All the others stay as they are. One move, one number updated.'}],
  scene(host){const sv=Svg(host,600,272,'Two cells of the Q table, one move and the update of the value'),bg=S('g',null,sv),g=S('g',null,sv),CS=116,GX=14,GY=20,cell=(c,r)=>[GX+c*CS,GY+r*CS];
    const QA=[0,0.8,0.2,0.1],QB=[0.4,-0.5,0,0],wedge=(par,x,y,a,v,st)=>{const d=CS-6,x0=x+3,y0=y+3,mx=x0+d/2,my=y0+d/2,P=[[x0,y0,x0+d,y0],[x0+d,y0,x0+d,y0+d],[x0+d,y0+d,x0,y0+d],[x0,y0+d,x0,y0]][a];
      return S('path',{d:`M${mx} ${my}L${P[0]} ${P[1]}L${P[2]} ${P[3]}z`,fill:Math.abs(v)<1e-4?'#101010':vcol(v),stroke:st||'#333','stroke-width':st?3:1},par)};
    [[1,0,1,'+1'],[1,1,-1,'−1']].forEach(o=>{const p=cell(o[0],o[1]);S('rect',{x:p[0]+2,y:p[1]+2,width:CS-4,height:CS-4,rx:6,fill:vcol(o[2]),stroke:'#555'},bg);lab(bg,p[0]+CS/2,p[1]+CS/2+9,o[3],'#fff',null,26).style.fontWeight='600'});
    const pA=cell(0,0),pB=cell(0,1),num=(p,a,v,col,w)=>{const e=lab(g,p[0]+CS/2+DX[a]*36,p[1]+CS/2+DY[a]*36+5,nf(v,2),col||'#eee',null,14);if(w)e.style.fontWeight='700'};
    const LX=v=>312+v*262,LY=150;
    return (k,fr)=>{g.textContent='';const t=ez(clamp(fr/0.5,0,1)),nv=k<3?0.4:0.4+0.16*t;
      QA.forEach((v,a)=>wedge(g,pA[0],pA[1],a,v));QB.forEach((v,a)=>wedge(g,pB[0],pB[1],a,a===0?nv:v));
      if(k===0||k===3)wedge(g,pB[0],pB[1],0,nv,k===3?C.yellow:'#fff');if(k>=1&&k<3)wedge(g,pA[0],pA[1],1,0.8,C.teal);
      QA.forEach((v,a)=>num(pA,a,v,k>=1&&k<3&&a===1?'#fff':'#ddd',k>=1&&k<3&&a===1));QB.forEach((v,a)=>num(pB,a,a===0?nv:v,a===0&&k===3?C.yellow:'#ddd',a===0&&(k===0||k===3)));
      const m=k===0?0:k===1?t:1,ax=pB[0]+CS/2,ay=pB[1]+CS/2-(CS)*m;S('circle',{cx:ax,cy:ay,r:11,fill:C.yellow,stroke:'#000','stroke-width':2},g);
      S('line',{x1:LX(0),x2:LX(1),y1:LY,y2:LY,stroke:'#777'},g);[0,0.5,1].forEach(v=>{S('line',{x1:LX(v),x2:LX(v),y1:LY,y2:LY+6,stroke:'#777'},g);lab(g,LX(v),LY+22,nf(v,1),'#888',null,13)});
      S('circle',{cx:LX(0.4),cy:LY,r:6.5,fill:'#fff',stroke:'#000'},g);lab(g,LX(0.4)+4,LY-16,'old 0.40','#fff','end',14);
      if(k>=1){S('circle',{cx:LX(0.72),cy:LY,r:6.5,fill:C.teal,stroke:'#000',opacity:k===1?t:1},g);lab(g,LX(0.72)-4,LY-16,'target 0.72',C.teal,'start',14);lab(g,LX(0.5),50,'target = 0 + 0.9 · 0.80 = 0.72',C.teal,null,14)}
      if(k>=2){const a=k===2?t:1,x=LX(0.4+0.16*a);arrow(g,LX(0.4)+8,LY,Math.max(LX(0.4)+9,x-8),LY,C.yellow,2.6);S('circle',{cx:x,cy:LY,r:7,fill:C.yellow,stroke:'#000'},g);
        if(a>0.7){lab(g,LX(0.56),LY+46,'new 0.56',C.yellow,null,14);lab(g,LX(0.5),LY+84,'0.5 · 0.40 + 0.5 · 0.72 = 0.56',C.yellow,null,14)}}
      else lab(g,LX(0.5),LY+84,'the line of possible values for this move','#888',null,13)}}};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,polyFit,mse,Svg,arrow,cap}=M;

const F5=x=>0.9*Math.sin(2*Math.PI*x)+1.3*x,SD=0.3;
const DS=(function(){const r=rng(52),xs=[],ys=[];for(let i=0;i<30;i++){const x=(i+r())/30;xs.push(x);ys.push(F5(x)+SD*r.n())}
  const xf=[],yf=[];for(let i=0;i<4000;i++){const x=r();xf.push(x);yf.push(F5(x)+SD*r.n())}return {xs,ys,xf,yf}})();
const DEG=[1,2,3,4,5,6,7,8];
function shuffle(n,r){const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const pick=(a,idx)=>idx.map(i=>a[i]);
function scat(host,o){const p=Plot(host,Object.assign({W:420,H:330,m:[34,10,10,42],xr:[0,1],yr:[-1.2,2.8],label:'Data and fitted polynomial'},o||{}));p.axes([0,0.5,1],[-1,0,1,2],'x','y');return p}
function bars(host,o){const p=Plot(host,Object.assign({W:420,H:330,m:[44,10,10,42],xr:[0.4,8.6],yr:[0,0.5],label:'Error for each degree'},o||{}));p.axes(DEG,[0,0.1,0.2,0.3,0.4,0.5],'degree of the polynomial');return p}

FIG.trainonly=function(st){
  let d=3;slider(st,'Degree of the polynomial',1,10,1,d,v=>v,v=>{d=v;draw()});
  const p=Plot(st,{W:600,H:380,m:[40,10,12,42],xr:[0,1],yr:[-1.2,2.8],label:'Thirty points and fitted polynomial'});p.axes([0,0.2,0.4,0.6,0.8,1],[-1,0,1,2],'x','y');
  const fp=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.5},p.g);DS.xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(DS.ys[i]),r:4.2,fill:'#fff'},p.g));
  const res=out(st);res.style.minHeight='1.7em';
  function draw(){const fn=polyFit(DS.xs,DS.ys,d,0,1);fp.setAttribute('d',p.curve(fn,0,1,400));res.innerHTML=`Degree ${d}: mean squared error on the thirty points ${nf(mse(fn,DS.xs,DS.ys),3)}.`}
  draw();
};

FIG.gap=function(st){
  legend(st,[[C.lg,'training error'],[C.red,'true error']]);
  const p=bars(st,{W:600,H:320,m:[48,10,12,42]}),res=out(st);res.style.minHeight='1.7em';let best=0,bv=9;
  DEG.forEach(d=>{const fn=polyFit(DS.xs,DS.ys,d,0,1),a=mse(fn,DS.xs,DS.ys),b=mse(fn,DS.xf,DS.yf);if(b<bv){bv=b;best=d}
    S('rect',{x:p.sx(d)-21,y:p.sy(Math.min(a,.5)),width:19,height:p.sy(0)-p.sy(Math.min(a,.5)),fill:C.lg},p.g);S('rect',{x:p.sx(d)+2,y:p.sy(Math.min(b,.5)),width:19,height:p.sy(0)-p.sy(Math.min(b,.5)),fill:C.red},p.g)});
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(SD*SD),y2:p.sy(SD*SD),stroke:C.purple,'stroke-dasharray':'5 4'},p.g);
  res.innerHTML=`The training error would point to degree 8; the true error is lowest at degree ${best}. The purple line is the noise of the data, below which no model can go.`;
};

FIG.holdsel=function(st){
  let seed=1;btn(st,'Shuffle',()=>{seed++;draw()});
  const duo=H('div',{class:'duo'},st),p=scat(duo),q=bars(duo,{label:'Error on the points set aside, for each degree'});
  const g=S('g',null,p.g),gq=S('g',null,q.g),res=out(st);
  function draw(){g.textContent='';gq.textContent='';const idx=shuffle(30,rng(seed*7+3)),te=idx.slice(0,6),tr=idx.slice(6),xt=pick(DS.xs,tr),yt=pick(DS.ys,tr),xe=pick(DS.xs,te),ye=pick(DS.ys,te);
    const er=DEG.map(d=>mse(polyFit(xt,yt,d,0,1),xe,ye));let b=0;er.forEach((v,i)=>{if(v<er[b])b=i});
    S('path',{d:p.curve(polyFit(xt,yt,DEG[b],0,1),0,1,300),fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
    tr.forEach(i=>S('circle',{cx:p.sx(DS.xs[i]),cy:p.sy(DS.ys[i]),r:4,fill:'#fff'},g));te.forEach(i=>S('circle',{cx:p.sx(DS.xs[i]),cy:p.sy(DS.ys[i]),r:5.5,fill:C.orange,stroke:'#000'},g));
    er.forEach((v,i)=>S('rect',{x:q.sx(DEG[i])-15,y:q.sy(Math.min(v,.5)),width:30,height:q.sy(0)-q.sy(Math.min(v,.5)),fill:C.orange,opacity:i===b?1:.4},gq));
    res.innerHTML=`With this split degree ${DEG[b]} wins: error ${nf(er[b],3)} on the 6 points set aside.`}
  draw();
};

FIG.splitprice=function(st){
  const r=rng(77),N=40,xs=[],ys=[];for(let i=0;i<N;i++){const x=(i+r())/N;xs.push(x);ys.push(F5(x)+SD*r.n())}
  const FR=[0.1,0.2,0.3,0.4,0.5,0.6,0.7],xf=DS.xf.slice(0,500),yf=DS.yf.slice(0,500),R=FR.map(fr=>{const nt=Math.round(N*fr),est=[];let tru=0;
    for(let k=0;k<300;k++){const idx=shuffle(N,r),te=idx.slice(0,nt),tr=idx.slice(nt),fn=polyFit(pick(xs,tr),pick(ys,tr),3,0,1);est.push(mse(fn,pick(xs,te),pick(ys,te)));tru+=mse(fn,xf,yf)}
    est.sort((a,b)=>a-b);return {lo:est[30],hi:est[270],tru:tru/300}});
  legend(st,[['rgba(255,134,47,.5)','where the estimate falls (8 times out of 10)','dot'],[C.red,'true error of the model']]);
  const p=Plot(st,{W:600,H:320,m:[48,10,12,42],xr:[0.05,0.75],yr:[0,0.4],label:'Estimate of the error and true error as the share of data set aside varies'});
  p.axes(FR,[0,0.1,0.2,0.3,0.4],'share of data set aside for the test','error',v=>Math.round(v*100)+'%');
  S('path',{d:p.poly(R.map((q,i)=>[FR[i],q.hi]).concat(R.map((q,i)=>[FR[i],q.lo]).reverse()))+'Z',fill:'rgba(255,134,47,.3)',stroke:'none'},p.g);
  S('path',{d:p.poly(R.map((q,i)=>[FR[i],q.tru])),fill:'none',stroke:C.red,'stroke-width':2.5},p.g);R.forEach((q,i)=>S('circle',{cx:p.sx(FR[i]),cy:p.sy(q.tru),r:4,fill:C.red},p.g));
};

FIG.hoeff=function(st){
  let ln=2.3,dl=0.05;const pt=0.2,T=2000;
  slider(st,'Points in the test set '+K('N_{te}'),1.7,3.3,0.05,ln,v=>big(Math.round(Math.pow(10,v))),v=>{ln=v;draw()});
  slider(st,'Tolerated probability '+K('\\delta'),0.01,0.3,0.01,dl,v=>nf(v,2),v=>{dl=v;draw()});
  const p=Plot(st,{W:600,H:300,m:[14,10,14,42],xr:[0,0.4],yr:[0,1],label:'Histogram of the test errors over many test sets'});p.axes([0,0.1,0.2,0.3,0.4],null,'test error');
  const g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const N=Math.round(Math.pow(10,ln)),eps=Math.sqrt(Math.log(2/dl)/(2*N)),r=rng(N*13+7),stp=Math.max(1,Math.round(N*0.4/50)),B=Math.ceil(N*0.4/stp),h=new Array(B).fill(0);let outn=0;const sd=Math.sqrt(pt*(1-pt)/N);
    for(let t=0;t<T;t++){let e;if(N<=400){let c=0;for(let i=0;i<N;i++)if(r()<pt)c++;e=c/N}else e=Math.round((pt+sd*r.n())*N)/N;if(Math.abs(e-pt)>eps)outn++;const b=Math.floor(Math.round(e*N)/stp);if(b>=0&&b<B)h[b]++}
    const mx=Math.max(...h);
    S('rect',{x:p.sx(Math.max(0,pt-eps)),y:p.ay,width:p.sx(Math.min(.4,pt+eps))-p.sx(Math.max(0,pt-eps)),height:p.ah,fill:'rgba(109,185,244,.18)'},g);
    const bwd=p.sx(stp/N)-p.sx(0);h.forEach((c,b)=>{if(c)S('rect',{x:p.sx(b*stp/N)+.5,y:p.sy(c/mx*0.95),width:Math.max(1,bwd-1),height:p.sy(0)-p.sy(c/mx*0.95),fill:C.lg},g)});
    S('line',{x1:p.sx(pt),x2:p.sx(pt),y1:p.ay,y2:p.ay+p.ah,stroke:C.red,'stroke-width':2},g);
    res.innerHTML=`With ${K('N_{te}='+N)} and ${K('\\delta='+kn(dl,2))} the band is ${K('0.20\\pm'+kn(eps,3))}.<br>Out of ${big(T)} test sets, ${outn} fall outside (${nf(outn/T*100,1)}%): the formula guaranteed at most ${nf(dl*100,0)}%.`}
  draw();
};

FIG.logp=function(st){
  let ln=2.7;slider(st,'Points in the test set',2,3.7,0.05,ln,v=>big(Math.round(Math.pow(10,v))),v=>{ln=v;draw()});
  const p=Plot(st,{W:600,H:280,m:[48,10,14,42],xr:[0,4],yr:[0,0.5],label:'Penalty as the number of models compared grows'});
  p.axes([0,1,2,3,4],[0,0.1,0.2,0.3,0.4,0.5],'number of models compared p','penalty',v=>big(Math.pow(10,v)));
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const N=Math.round(Math.pow(10,ln)),f=lp=>2*Math.sqrt(Math.log(2*Math.pow(10,lp)/0.05)/(2*N));
    S('path',{d:p.curve(f,0,4),fill:'none',stroke:C.pink,'stroke-width':2.5},g);[1,3].forEach(l=>S('circle',{cx:p.sx(l),cy:p.sy(f(l)),r:5,fill:C.pink},g));
    res.innerHTML=`With ${big(N)} test points and ${K('\\delta=0.05')} (loss between 0 and 1): penalty ${nf(f(1),3)} for 10 models, ${nf(f(3),3)} for 1000.`}
  draw();
};

FIG.kfold=function(st){
  const k=5,idx=shuffle(30,rng(11)),folds=Array.from({length:k},(_,j)=>idx.slice(j*6,j*6+6)),R=folds.map(te=>{const tr=idx.filter(i=>!te.includes(i)),fn=polyFit(pick(DS.xs,tr),pick(DS.ys,tr),3,0,1);return {fn,err:mse(fn,pick(DS.xs,te),pick(DS.ys,te))}});
  const mean=R.reduce((s,q)=>s+q.err,0)/k;
  const duo=H('div',{class:'duo'},st),p=scat(duo),q=Plot(duo,{W:420,H:330,m:[44,10,10,42],xr:[0.4,5.6],yr:[0,0.3],label:'Error of each fold'});q.axes([1,2,3,4,5],[0,0.1,0.2,0.3],'round','error on the fold set aside');
  const g=S('g',null,p.g),gq=S('g',null,q.g),res=out(st);
  function draw(pf){g.textContent='';gq.textContent='';const j=Math.min(k-1,Math.floor(pf)),fr=pf-j,done=pf>=k;
    if(!done)S('path',{d:p.curve(R[j].fn,0,1,300),fill:'none',stroke:C.yellow,'stroke-width':2.5,opacity:clamp(fr/0.25,0,1)},g);
    idx.forEach(i=>{const inF=!done&&folds[j].includes(i);S('circle',{cx:p.sx(DS.xs[i]),cy:p.sy(DS.ys[i]),r:inF?5.5:4,fill:inF?C.orange:'#fff',stroke:'#000'},g)});
    R.forEach((r2,i)=>{const h=i<j||done?1:i===j?clamp((fr-0.3)/0.4,0,1):0;if(h>0)S('rect',{x:q.sx(i+1)-20,y:q.sy(r2.err*h),width:40,height:q.sy(0)-q.sy(r2.err*h),fill:C.orange,opacity:i===j&&!done?1:.55},gq)});
    if(done)S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(mean),y2:q.sy(mean),stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 4'},gq);
    res.innerHTML=done?`Five rounds, five errors. Their mean, ${nf(mean,3)}, is the estimate of the error of degree 3. Each point has been used for testing just once.`:`Round ${j+1} of ${k}: the 6 orange points are set aside, the polynomial is fitted on the other 24.`+(fr>0.5?` Error on the 6 points: ${nf(R[j].err,3)}.`:'')}
  player(st,k+0.6,0.4,draw);
};

FIG.cvsel=function(st){
  let seed=1;btn(st,'Twenty more reshuffles',()=>{seed++;draw()});
  const duo=H('div',{class:'duo'},st),A=H('div',null,duo),B=H('div',null,duo),p=bars(A,{label:'Error estimated with one hold-out'}),q=bars(B,{label:'Error estimated with 5-fold'});
  const ca=cap(A,''),cb=cap(B,''),g=S('g',null,p.g),gq=S('g',null,q.g);
  function draw(){g.textContent='';gq.textContent='';const r=rng(seed*91),ch=[[],[]];
    for(let t=0;t<20;t++){const idx=shuffle(30,r);
      const ho=DEG.map(d=>{const te=idx.slice(0,6),tr=idx.slice(6);return mse(polyFit(pick(DS.xs,tr),pick(DS.ys,tr),d,0,1),pick(DS.xs,te),pick(DS.ys,te))});
      const cv=DEG.map(d=>{let s=0;for(let j=0;j<5;j++){const te=idx.slice(j*6,j*6+6),tr=idx.filter(i=>!te.includes(i));s+=mse(polyFit(pick(DS.xs,tr),pick(DS.ys,tr),d,0,1),pick(DS.xs,te),pick(DS.ys,te))}return s/5});
      [[ho,g,p,0],[cv,gq,q,1]].forEach(a=>{S('path',{d:a[2].poly(a[0].map((v,i)=>[DEG[i],Math.min(v,2)])),fill:'none',stroke:C.orange,'stroke-width':1.2,opacity:.55},a[1]);let b=0;a[0].forEach((v,i)=>{if(v<a[0][b])b=i});ch[a[3]].push(DEG[b])})}
    const cnt=a=>{const m={};a.forEach(v=>m[v]=(m[v]||0)+1);return Object.keys(m).sort((x,y)=>m[y]-m[x]).map(k2=>`degree ${k2}: ${m[k2]} times`).join(' · ')};
    ca.innerHTML='<b>A single hold-out (24 + 6)</b><br>choices: '+cnt(ch[0]);cb.innerHTML='<b>5-fold cross-validation</b><br>choices: '+cnt(ch[1])}
  draw();
};

FIG.strat=function(st){
  let seed=2;btn(st,'Shuffle',()=>{seed++;draw()});
  const duo=H('div',{class:'duo'},st),A=H('div',null,duo),B=H('div',null,duo);
  function grid(host,folds,title){host.textContent='';const svg=Svg(host,300,210,title);folds.forEach((f,j)=>{const t=S('text',{x:8,y:32+j*38,class:'tag'},svg);t.textContent='fold '+(j+1);
      f.forEach((c,i)=>S('circle',{cx:86+i*30,cy:27+j*38,r:10,fill:c?C.orange:C.blue},svg));const n=f.reduce((s,c)=>s+c,0),e=S('text',{x:286,y:32+j*38,'text-anchor':'end',style:'fill:'+(n===0?C.red:'#c9c9c9')},svg);e.textContent=n});
    cap(host,'<b>'+title+'</b>')}
  function draw(){const r=rng(seed*5),lab=Array.from({length:30},(_,i)=>i<6?1:0),idx=shuffle(30,r),rnd=Array.from({length:5},(_,j)=>idx.slice(j*6,j*6+6).map(i=>lab[i]));
    const pos=shuffle(6,r),neg=shuffle(24,r),sf=Array.from({length:5},()=>[]);pos.forEach((_,i)=>sf[i%5].push(1));neg.forEach((_,i)=>sf[(i+1)%5].push(0));
    grid(A,rnd,'Random split');grid(B,sf.map(f=>f.sort((a,b)=>b-a)),'Stratified split')}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,polyFit,mse,Svg,proj3,wire,arrow,cap}=M;

/* ---------- polinomio di grado 9 con ridge ---------- */
const F6=x=>0.9*Math.sin(2*Math.PI*x)+1.3*x,SD=0.3,DG=9,NP=12;
const feat=x=>{const t=2*x-1,r=[1];for(let j=1;j<=DG;j++)r.push(r[j-1]*t);return r};
function ridgeW(xs,ys,lam){const k=Math.sqrt(2*xs.length*lam),Phi=xs.map(feat),y=ys.slice();
  for(let j=1;j<=DG;j++){const row=new Array(DG+1).fill(0);row[j]=k;Phi.push(row);y.push(0)}return lstsq(Phi,y)}
const evalW=w=>x=>{const f=feat(x);let s=0;for(let j=0;j<=DG;j++)s+=w[j]*f[j];return s};
function sample(r){const xs=[],ys=[];for(let i=0;i<NP;i++){const x=(i+0.15+0.7*r())/NP;xs.push(x);ys.push(F6(x)+SD*r.n())}return {xs,ys}}
const D6=sample(rng(64));
const lamFmt=v=>{const l=Math.pow(10,v);return l<0.001?l.toExponential(0).replace('e-','·10⁻').replace('⁻7','⁻⁷').replace('⁻6','⁻⁶').replace('⁻5','⁻⁵').replace('⁻4','⁻⁴'):nf(l,l<0.1?3:2)};

FIG.ridgefit=function(st){
  let lv=-7;slider(st,'Strength of the penalty '+K('\\Rl'),-7,1,0.05,lv,lamFmt,v=>{lv=v;draw()});
  const duo=H('div',{class:'duo'},st);
  const p=Plot(duo,{W:420,H:330,m:[34,10,10,42],xr:[0,1],yr:[-1.4,3],label:'Twelve points and polynomial of degree 9'});p.axes([0,0.5,1],[-1,0,1,2],'x','y');
  const sl=v=>Math.sign(v)*Math.log10(1+Math.abs(v)),TK=[-1000,-100,-10,0,10,100,1000];
  const q=Plot(duo,{W:420,H:330,m:[52,10,10,42],xr:[-0.6,9.6],yr:[-3.6,3.6],label:'Value of the ten weights'});
  q.axes([0,1,2,3,4,5,6,7,8,9],TK.map(sl),'weight number j','value of the weight',null,v=>{const x=Math.round(Math.sign(v)*(Math.pow(10,Math.abs(v))-1));return (x<0?'−':'')+big(Math.abs(x))});
  S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(0),y2:q.sy(0),stroke:'#777'},q.bg);
  S('path',{d:p.curve(F6,0,1,200),fill:'none',stroke:C.green,'stroke-width':1.5,'stroke-dasharray':'5 4',opacity:.8},p.g);
  const fp=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.5},p.g);D6.xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(D6.ys[i]),r:4.5,fill:'#fff'},p.g));
  const bs=[];for(let j=0;j<=DG;j++)bs.push(S('rect',{x:q.sx(j)-12,width:24,fill:C.yellow},q.g));
  const res=out(st);res.style.minHeight='3.4em';
  function draw(){const w=ridgeW(D6.xs,D6.ys,Math.pow(10,lv));fp.setAttribute('d',p.curve(evalW(w),0,1,400));let mx=0,nr=0;
    for(let j=0;j<=DG;j++){const y=q.sy(sl(w[j])),z=q.sy(0);bs[j].setAttribute('y',Math.min(y,z));bs[j].setAttribute('height',Math.max(1,Math.abs(y-z)));if(j){mx=Math.max(mx,Math.abs(w[j]));nr+=w[j]*w[j]}}
    res.innerHTML=`Largest weight in absolute value: ${nf(mx,mx<10?2:0)}. Sum of the squares of the weights: ${nf(nr,nr<10?2:0)}.<br>Error on the twelve points: ${nf(mse(evalW(w),D6.xs,D6.ys),3)}. The dashed green line is the true function.`}
  draw();
};

/* ---------- bias, varianza, errore al variare di lambda ---------- */
FIG.lamU=function(st){
  const LV=[];for(let v=-7;v<=1.001;v+=0.4)LV.push(v);
  const r=rng(606),T=300,G=40,gx=Array.from({length:G},(_,i)=>(i+.5)/G),sum=LV.map(()=>new Float64Array(G)),sq=LV.map(()=>new Float64Array(G));
  for(let t=0;t<T;t++){const d=sample(r);LV.forEach((v,k)=>{const f=evalW(ridgeW(d.xs,d.ys,Math.pow(10,v)));for(let i=0;i<G;i++){const y=f(gx[i]);sum[k][i]+=y;sq[k][i]+=y*y}})}
  const R=LV.map((v,k)=>{let b=0,va=0;for(let i=0;i<G;i++){const m=sum[k][i]/T;b+=(m-F6(gx[i]))**2;va+=sq[k][i]/T-m*m}return {b:b/G,v:va/G,e:b/G+va/G+SD*SD}});
  let bi=0;R.forEach((q,i)=>{if(q.e<R[bi].e)bi=i});
  legend(st,[[C.blue,'bias²'],[C.teal,'variance'],[C.red,'expected test error'],[C.purple,'irreducible error']]);
  const p=Plot(st,{W:600,H:330,m:[48,10,14,42],xr:[-7,1],yr:[0,0.6],label:'Bias, variance and test error as lambda varies'});
  p.axes([-7,-5,-3,-1,1],[0,0.1,0.2,0.3,0.4,0.5,0.6],'strength of the penalty λ (logarithmic scale)',null,v=>['10⁻⁷','','10⁻⁵','','10⁻³','','10⁻¹','','10'][v+7]);
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(SD*SD),y2:p.sy(SD*SD),stroke:C.purple,'stroke-dasharray':'5 4'},p.g);
  [['b',C.blue,2],['v',C.teal,2],['e',C.red,2.8]].forEach(a=>S('path',{d:p.poly(R.map((q,i)=>[LV[i],q[a[0]]])),fill:'none',stroke:a[1],'stroke-width':a[2]},p.g));
  const X=p.sx(LV[bi]),Y=p.sy(R[bi].e);S('path',{d:`M${X-7} ${Y-7}L${X+7} ${Y+7}M${X-7} ${Y+7}L${X+7} ${Y-7}`,stroke:'#fff','stroke-width':2.5},p.g);
  const T2=(x,t,an)=>{const e=S('text',{x,y:p.ay+16,'text-anchor':an,class:'tag'},p.top);e.textContent=t};T2(p.ax+90,'little penalty: overfitting','start');T2(p.ax+p.aw-6,'too much penalty: underfitting','end');
  const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`Minimum error ${nf(R[bi].e,3)} with ${K('\\Rl\\approx'+kn(Math.pow(10,LV[bi]),3))}; without the penalty (on the left) the error exceeds ${nf(Math.min(R[0].e,99),1)}.`;
};

/* ---------- dieci features, tre utili ---------- */
const P10=(function(){const r=rng(610),N=60,d=10,X=[],y=[],tw=[3,-2,1.5,0,0,0,0,0,0,0];
  for(let i=0;i<N;i++){const z=r.n(),row=[];for(let j=0;j<d;j++)row.push(0.45*z+0.9*r.n());X.push(row)}
  for(let j=0;j<d;j++){let m=0,s=0;for(let i=0;i<N;i++)m+=X[i][j];m/=N;for(let i=0;i<N;i++){X[i][j]-=m;s+=X[i][j]**2}s=Math.sqrt(s/N);for(let i=0;i<N;i++)X[i][j]/=s}
  let my=0;for(let i=0;i<N;i++){let s=0;for(let j=0;j<d;j++)s+=tw[j]*X[i][j];y.push(s+1.6*r.n());my+=y[i]}my/=N;for(let i=0;i<N;i++)y[i]-=my;
  const LV=[];for(let v=-3;v<=2.001;v+=0.05)LV.push(v);
  const ridge=LV.map(v=>{const k=Math.sqrt(2*N*Math.pow(10,v)),A=X.map(r=>r.slice()),b=y.slice();for(let j=0;j<d;j++){const row=new Array(d).fill(0);row[j]=k;A.push(row);b.push(0)}return Array.from(lstsq(A,b))});
  const w=new Float64Array(d),res=y.slice(),lasso=new Array(LV.length);
  for(let q=LV.length-1;q>=0;q--){const lam=Math.pow(10,LV[q]);
    for(let it=0;it<400;it++){let ch=0;for(let j=0;j<d;j++){let rho=0;for(let i=0;i<N;i++)rho+=X[i][j]*(res[i]+X[i][j]*w[j]);rho/=N;const nw=Math.sign(rho)*Math.max(0,Math.abs(rho)-lam),dl=nw-w[j];if(dl){for(let i=0;i<N;i++)res[i]-=X[i][j]*dl;w[j]=nw;ch=Math.max(ch,Math.abs(dl))}}if(ch<1e-7)break}
    lasso[q]=Array.from(w)}
  return {LV,ridge,lasso,d}})();
const PC=[C.yellow,C.blue,C.green];
function pathPlot(host,W,paths,title){
  const p=Plot(host,{W,H:330,m:[40,10,12,42],xr:[-3,2],yr:[-2.6,3.4],label:title});
  p.axes([-3,-2,-1,0,1,2],[-2,-1,0,1,2,3],'strength of the penalty λ (logarithmic scale)',null,v=>['0.001','0.01','0.1','1','10','100'][v+3]);
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#777'},p.bg);
  for(let j=P10.d-1;j>=0;j--)S('path',{d:p.poly(paths.map((w,i)=>[P10.LV[i],w[j]])),fill:'none',stroke:j<3?PC[j]:C.gray,'stroke-width':j<3?2.5:1.3,opacity:j<3?1:.8},p.g);
  return p}

FIG.ridgepath=function(st){
  legend(st,[[C.yellow,'useful feature 1'],[C.blue,'useful feature 2'],[C.green,'useful feature 3'],[C.gray,'the seven useless features']]);
  pathPlot(st,600,P10.ridge,'Ridge weights as lambda varies');
};

FIG.paths2=function(st){
  let lv=-1;slider(st,'Strength of the penalty '+K('\\Rl'),-3,2,0.05,lv,v=>nf(Math.pow(10,v),Math.pow(10,v)<0.1?3:2),v=>{lv=v;draw()});
  legend(st,[[C.yellow,'useful 1'],[C.blue,'useful 2'],[C.green,'useful 3'],[C.gray,'the seven useless ones']]);
  const duo=H('div',{class:'duo'},st),PP=[['ridge','Ridge: penalty on the squares'],['lasso','Lasso: penalty on the absolute values']].map(a=>{const d=H('div',null,duo),p=pathPlot(d,420,P10[a[0]],a[1]);
    const ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':1.5,'stroke-dasharray':'4 3'},p.g),c=cap(d,'');return {p,ln,c,k:a[0],t:a[1]}});
  function draw(){const i=Math.round((lv+3)/0.05);PP.forEach(o=>{const X=o.p.sx(lv);o.ln.setAttribute('x1',X);o.ln.setAttribute('x2',X);const w=P10[o.k][i],nz=w.filter(v=>Math.abs(v)>1e-9).length;
    o.c.innerHTML=`<b>${o.t}</b><br>non-zero weights: <b>${nz} out of 10</b>`})}
  draw();
};

/* ---------- canale e conca ---------- */
FIG.valley2=function(st){
  const duo=H('div',{class:'duo'},st),lam=0.45;
  [[(a,b)=>0.5*(a+b-2)**2,'Least squares: a channel',0],[(a,b)=>0.5*(a+b-2)**2+lam*(a*a+b*b),'With ridge: a bowl',1]].forEach(a=>{const d=H('div',null,duo),svg=Svg(d,420,330,a[1]),g=S('g',null,svg),f=a[0];
    const P0=proj3(0.5,0.62,210,225,1,[0,0,0]),P=q=>P0([(q[0]-1)*56,(q[1]-1)*56,q[2]*15]);
    wire(g,P,f,[-1,3],[-1,3],10,C.pink,.55);
    if(!a[2]){const u=P([3,-1,0]),v=P([-1,3,0]);S('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:'#fff','stroke-width':4,'stroke-linecap':'round'},g)}
    else{const m=1/(2+lam)*2/1,w=2/(2+2*lam)*1;const ws=1/(1+lam);const u=P([ws,ws,f(ws,ws)]);S('circle',{cx:u[0],cy:u[1],r:6,fill:'#fff',stroke:'#000'},g)}
    const T=(t,q,an,dy)=>{const u=P(q),e=S('text',{x:u[0],y:u[1]+(dy||0),'text-anchor':an,class:'tag'},g);e.innerHTML=t};
    T('weight w₁',[1.6,-1,0],'middle',30);T('weight w₂',[3,0.6,0],'start',22);
    cap(d,'<b>'+a[1]+'</b><br>'+(a[2]?'the white point is the only minimum':'every point of the white line is a minimum'))});
};

/* ---------- un solo peso: soglia contro rimpicciolimento ---------- */
FIG.shrink1d=function(st){
  let a=1.6,lam=0.8;
  slider(st,'Best value without the penalty '+K('a'),-2.5,2.5,0.05,a,v=>nf(v,2),v=>{a=v;draw()});
  slider(st,'Strength of the penalty '+K('\\Rl'),0,2,0.05,lam,v=>nf(v,2),v=>{lam=v;draw()});
  legend(st,[[C.pink,'cost without the penalty'],[C.orange,'penalty'],['#fff','total cost']]);
  const duo=H('div',{class:'duo'},st),PP=[['Lasso',w=>Math.abs(w),()=>Math.sign(a)*Math.max(0,Math.abs(a)-lam)],['Ridge',w=>w*w,()=>a/(1+2*lam)]].map(o=>{const d=H('div',null,duo);
    const p=Plot(d,{W:420,H:300,m:[14,10,14,42],xr:[-3,3],yr:[0,4.5],label:o[0]+': cost as a function of the weight'});p.axes([-3,-2,-1,0,1,2,3],null,'weight w');
    S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#555'},p.bg);
    const mk=(c,w,ds)=>S('path',{fill:'none',stroke:c,'stroke-width':w,'stroke-dasharray':ds||''},p.g);
    const e={p,o,va:S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:C.pink,'stroke-dasharray':'4 4',opacity:.8},p.g),c0:mk(C.pink,1.8),c1:mk(C.orange,1.8),c2:mk('#fff',2.8),dot:S('circle',{r:7,fill:C.yellow,stroke:'#000','stroke-width':1.5},p.g),c:cap(d,'')};return e});
  function draw(){PP.forEach(e=>{const p=e.p,pen=e.o[1],ws=e.o[2](),tot=w=>0.5*(w-a)**2+lam*pen(w);
    e.va.setAttribute('x1',p.sx(a));e.va.setAttribute('x2',p.sx(a));
    e.c0.setAttribute('d',p.curve(w=>0.5*(w-a)**2,-3,3,240));e.c1.setAttribute('d',p.curve(w=>lam*pen(w),-3,3,240));e.c2.setAttribute('d',p.curve(tot,-3,3,480));
    e.dot.setAttribute('cx',p.sx(ws));e.dot.setAttribute('cy',p.sy(tot(ws)));
    e.c.innerHTML=`<b>${e.o[0]}</b><br>the minimum is at ${K('\\Ws='+kn(ws,2))}`+(Math.abs(ws)<1e-9&&Math.abs(a)>1e-9?' <b>(exactly zero)</b>':'')})}
  draw();
};

/* ---------- cerchio contro rombo ---------- */
FIG.budget=function(st){
  let t=1.5;const wh=[1.8,0.7],A=[[1,0.4],[0.4,1]];
  const E=(x,y)=>{const u=x-wh[0],v=y-wh[1];return A[0][0]*u*u+2*A[0][1]*u*v+A[1][1]*v*v};
  const l11=Math.sqrt(A[0][0]),l21=A[0][1]/l11,l22=Math.sqrt(A[1][1]-l21*l21);
  const ell=(p,c)=>{let d='';for(let i=0;i<=120;i++){const th=i/120*2*Math.PI,z1=Math.sqrt(c)*Math.cos(th),z2=Math.sqrt(c)*Math.sin(th),v=z2/l22,u=(z1-l21*v)/l11;d+=(i?'L':'M')+p.sx(wh[0]+u).toFixed(1)+' '+p.sy(wh[1]+v).toFixed(1)}return d+'Z'};
  slider(st,'Budget (size of the light blue region)',0.3,2.4,0.02,t,v=>nf(v,2),v=>{t=v;draw()});
  const duo=H('div',{class:'duo'},st);
  const PP=[['Ridge: the allowed region is a circle',0],['Lasso: the allowed region is a diamond',1]].map(o=>{const d=H('div',null,duo);
    const p=Plot(d,{W:420,H:380,m:[34,10,10,41],xr:[-1.3,2.7],yr:[-1.5,2],label:o[0]});p.axes([-1,0,1,2],[-1,0,1,2],'weight w₁','weight w₂');
    S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#555'},p.bg);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#555'},p.bg);
    [0.15,0.6,1.35,2.4,3.75].forEach(c=>S('path',{d:ell(p,c),fill:'none',stroke:C.pink,'stroke-width':1,opacity:.45},p.g));
    S('circle',{cx:p.sx(wh[0]),cy:p.sy(wh[1]),r:4,fill:C.pink},p.g);
    const reg=S('path',{fill:'rgba(88,196,221,.25)',stroke:C.blue,'stroke-width':1.8},p.g),te=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.4},p.g),dot=S('circle',{r:7,fill:C.yellow,stroke:'#000','stroke-width':1.5},p.g);
    return {p,k:o[1],t:o[0],reg,te,dot,c:cap(d,'')}});
  function draw(){PP.forEach(e=>{const p=e.p;let best=null,bv=1e9,d='';const n=2400;
    const inside=e.k?Math.abs(wh[0])+Math.abs(wh[1])<=t:Math.hypot(wh[0],wh[1])<=t;
    for(let i=0;i<=n;i++){const th=i/n*2*Math.PI;let x,y;if(!e.k){x=t*Math.cos(th);y=t*Math.sin(th)}else{const s=i/n*4,k=Math.floor(s)%4,f=s-Math.floor(s),c=[[t,0],[0,t],[-t,0],[0,-t]],u=c[k],v=c[(k+1)%4];x=u[0]+(v[0]-u[0])*f;y=u[1]+(v[1]-u[1])*f}
      if(e.k?i%(n/4)===0:i%20===0)d+=(d?'L':'M')+p.sx(x).toFixed(1)+' '+p.sy(y).toFixed(1);const v=E(x,y);if(v<bv-1e-12){bv=v;best=[x,y]}}
    if(inside){best=wh.slice();bv=0}
    e.reg.setAttribute('d',d+'Z');e.te.setAttribute('d',bv>1e-6?ell(p,bv):'');e.dot.setAttribute('cx',p.sx(best[0]));e.dot.setAttribute('cy',p.sy(best[1]));
    const z=Math.abs(best[1])<2e-3;if(z)best[1]=0;
    e.c.innerHTML=`<b>${e.t}</b><br>solution: ${K('\\Ws_1='+kn(best[0],2)+',\\ \\Ws_2='+kn(best[1],2))}`+(z&&e.k?' <b>(exactly zero)</b>':'')})}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,Svg,arrow,cap}=M;
const sig=z=>1/(1+Math.exp(-z)),CC=[C.blue,C.orange];
const pct=(v,d)=>nf(100*v,d==null?0:d)+'%';
const ring=(g,x,y,c,wrong,r)=>S('circle',{cx:x,cy:y,r:r||4.6,fill:c,stroke:wrong?'#fff':'#000','stroke-width':wrong?2.2:.8},g);

/* clienti simulati sul modello del dataset Default */
const DEF=(function(){const r=rng(707),a=[];
  for(let i=0;i<200;i++)a.push({b:clamp(0.8+0.42*r.n(),0.02,2.62),inc:clamp(33+13*r.n(),6,70),y:0});
  for(let i=0;i<40;i++)a.push({b:clamp(1.8+0.33*r.n(),0.3,2.65),inc:clamp(31+13*r.n(),6,70),y:1});return a})();
/* regressione logistica a una feature (Newton) */
function fit1(xs,ys){let w=0,b=0;for(let it=0;it<40;it++){let g0=0,g1=0,h00=0,h01=0,h11=0;for(let i=0;i<xs.length;i++){const p=sig(w*xs[i]+b),e=p-ys[i],s=p*(1-p)+1e-9;g0+=e;g1+=e*xs[i];h00+=s;h01+=s*xs[i];h11+=s*xs[i]*xs[i]}
    const det=h00*h11-h01*h01;b-=(h11*g0-h01*g1)/det;w-=(-h01*g0+h00*g1)/det}return [w,b]}
const nll=(w,b,xs,ys)=>{let s=0;for(let i=0;i<xs.length;i++){const z=w*xs[i]+b;s+=Math.log(1+Math.exp(-Math.abs(z)))+Math.max(z,0)-ys[i]*z}return s/xs.length};
const DX=DEF.map(d=>d.b),DY=DEF.map(d=>d.y),FIT=fit1(DX,DY);
const jit=(function(){const r=rng(71);return DEF.map(()=>r()-.5)})();

FIG.defscat=function(st){
  let s=1.4;slider(st,'Threshold on the balance',0.2,2.6,0.02,s,v=>big(v*1000)+' $',v=>{s=v;draw()});
  legend(st,[[C.blue,'repays','dot'],[C.orange,'defaults','dot']]);
  const p=Plot(st,{W:600,H:380,m:[44,10,12,42],xr:[0,2.7],yr:[0,75],label:'Customers by balance and income'});p.axes([0,0.5,1,1.5,2,2.5],[0,20,40,60],'card balance (thousands of $)','income (thousands of $)');
  const zone=S('rect',{y:p.ay,height:p.ah,fill:'rgba(255,134,47,.13)'},p.bg),ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':2},p.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const X=p.sx(s);zone.setAttribute('x',X);zone.setAttribute('width',Math.max(0,p.ax+p.aw-X));ln.setAttribute('x1',X);ln.setAttribute('x2',X);let fp=0,fn=0;
    DEF.forEach(d=>{const pr=d.b>s?1:0,w=pr!==d.y;if(w){if(pr)fp++;else fn++}ring(g,p.sx(d.b),p.sy(d.inc),CC[d.y],w,4.2)});
    res.innerHTML=`With the threshold at $${big(s*1000)} you get ${fp+fn} customers out of 240 wrong (white border):<br>${fp} who repay flagged by mistake and ${fn} defaulters not seen.`}
  draw();
};

/* due nuvole in due dimensioni */
const LB=(function(){const r=rng(72),a=[];for(let i=0;i<30;i++)a.push([-1+0.8*r.n(),-0.55+0.8*r.n(),0]);for(let i=0;i<30;i++)a.push([1.05+0.8*r.n(),0.7+0.8*r.n(),1]);return a})();
function lbPlot(host){const p=Plot(host,{W:600,H:413,m:[34,10,10,42],xr:[-4,4],yr:[-2.6,2.6],label:'Points of two classes and decision boundary'});p.axes([-4,-2,0,2,4],[-2,0,2],'feature x₁','feature x₂');return p}
/* striscia di confine: i punti con w·x+w0=c dentro al riquadro */
function hline(p,w,w0,c){const n=Math.hypot(w[0],w[1]),u=[w[0]/n,w[1]/n],k=(c-w0)/n,b=[u[0]*k,u[1]*k],L=12;return [[b[0]-u[1]*L,b[1]+u[0]*L],[b[0]+u[1]*L,b[1]-u[0]*L],u,b]}

Object.assign(M,{hline,ring,sig,CC,lbPlot,pct});
FIG.linbound=function(st){
  let th=100,w0=0.6;
  slider(st,'Direction of '+K('\\Wv'),0,360,1,th,v=>v+'°',v=>{th=v;draw()});
  slider(st,'Intercept '+K('\\Ws_0'),-3,3,0.05,w0,v=>nf(v,2),v=>{w0=v;draw()});
  legend(st,[[C.blue,'class 0','dot'],[C.orange,'class 1','dot'],['rgba(255,134,47,.35)','region where 1 is predicted']]);
  const p=lbPlot(st),zone=S('path',{fill:'rgba(255,134,47,.13)'},p.bg),ln=S('path',{fill:'none',stroke:'#fff','stroke-width':2},p.g),ga=S('g',null,p.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';ga.textContent='';const w=[Math.cos(th*Math.PI/180),Math.sin(th*Math.PI/180)],q=hline(p,w,w0,0),u=q[2],b=q[3];
    ln.setAttribute('d',p.poly([q[0],q[1]]));zone.setAttribute('d',p.poly([q[0],q[1],[q[1][0]+u[0]*20,q[1][1]+u[1]*20],[q[0][0]+u[0]*20,q[0][1]+u[1]*20]])+'Z');
    arrow(ga,p.sx(b[0]),p.sy(b[1]),p.sx(b[0]+u[0]*1.1),p.sy(b[1]+u[1]*1.1),C.yellow,3);let e=0;
    LB.forEach(d=>{const pr=w[0]*d[0]+w[1]*d[1]+w0>=0?1:0;if(pr!==d[2])e++;ring(g,p.sx(d[0]),p.sy(d[1]),CC[d[2]],pr!==d[2],5)});
    res.innerHTML=`${K('\\Wv=('+kn(w[0],2)+',\\,'+kn(w[1],2)+')')}, ${K('\\Ws_0='+kn(w0,2))}: errors ${e} out of 60.`}
  draw();
};

/* minimi quadrati su risposte 0/1 */
FIG.olsclass=function(st){
  const r=rng(73),B=[];for(let i=0;i<14;i++)B.push([0.3+1.9*(i+r())/14,0]);for(let i=0;i<10;i++)B.push([1.9+1.4*(i+r())/10,1]);
  let k=0;slider(st,'Defaulters with a very high balance added',0,12,1,k,v=>v,v=>{k=v;draw()});
  const p=Plot(st,{W:600,H:340,m:[40,10,12,42],xr:[0,7],yr:[-0.5,1.7],label:'Least squares line on zero and one responses'});p.axes([0,1,2,3,4,5,6,7],[0,0.5,1],'balance (thousands of $)','response');
  [[1,1.7],[-0.5,0]].forEach(a=>S('rect',{x:p.ax,width:p.aw,y:p.sy(a[1]),height:p.sy(a[0])-p.sy(a[1]),fill:'rgba(252,98,85,.10)'},p.bg));
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(.5),y2:p.sy(.5),stroke:'#666','stroke-dasharray':'3 4'},p.bg);
  const t1=S('text',{x:p.ax+p.aw-6,y:p.sy(1.45),'text-anchor':'end',class:'tag'},p.top);t1.textContent='above 1: not a probability';
  const ln=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.5},p.g),th=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':1.6,'stroke-dasharray':'5 4'},p.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const D=B.concat(Array.from({length:k},(_,i)=>[4.6+0.19*i,1])),n=D.length;let sx=0,sy=0,sxx=0,sxy=0;D.forEach(d=>{sx+=d[0];sy+=d[1];sxx+=d[0]*d[0];sxy+=d[0]*d[1]});
    const m=(n*sxy-sx*sy)/(n*sxx-sx*sx),b=(sy-m*sx)/n,s=(0.5-b)/m;ln.setAttribute('d',p.poly([[0,b],[7,b+7*m]]));th.setAttribute('x1',p.sx(s));th.setAttribute('x2',p.sx(s));let e=0;
    D.forEach((d,i)=>{const w=(d[0]>s?1:0)!==d[1];if(w&&i<24)e++;ring(g,p.sx(d[0]),p.sy(d[1]),CC[d[1]],w,5.2)});
    res.innerHTML=`The line exceeds 0.5 at a balance of $${big(s*1000)}: errors on the 24 starting customers ${e}.`}
  draw();
};

/* la loss 0-1 è una scala */
FIG.zeroone=function(st){
  const D=DEF.filter((d,i)=>i%5===2).map(d=>[d.b,d.y]);let s=1.2;
  slider(st,'Threshold on the balance',0.1,2.6,0.01,s,v=>big(v*1000)+' $',v=>{s=v;draw()});
  const p=Plot(st,{W:600,H:96,m:[40,8,12,8],xr:[0,2.7],yr:[0,1],label:'Customers along the balance axis'}),q=Plot(st,{W:600,H:250,m:[40,10,12,42],xr:[0,2.7],yr:[0,44],label:'Number of errors for each threshold'});
  q.axes([0,0.5,1,1.5,2,2.5],[0,10,20,30,40],'threshold on the balance (thousands of $)');
  const err=x=>D.reduce((a,d)=>a+((d[0]>x?1:0)!==d[1]?1:0),0);
  S('path',{d:q.curve(err,0,2.7,1350),fill:'none',stroke:C.pink,'stroke-width':2.3},q.g);
  const zone=S('rect',{y:p.ay,height:p.ah,fill:'rgba(255,134,47,.13)'},p.bg),l1=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':2},p.g),l2=S('line',{y1:q.ay,y2:q.ay+q.ah,stroke:'#fff','stroke-width':1.5,'stroke-dasharray':'5 4'},q.g),dot=S('circle',{r:6,fill:C.yellow,stroke:'#000'},q.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const X=p.sx(s);zone.setAttribute('x',X);zone.setAttribute('width',p.ax+p.aw-X);[l1,l2].forEach(l=>{l.setAttribute('x1',X);l.setAttribute('x2',X)});
    D.forEach(d=>ring(g,p.sx(d[0]),p.sy(d[1]?0.72:0.28),CC[d[1]],(d[0]>s?1:0)!==d[1],5));const e=err(s);dot.setAttribute('cx',X);dot.setAttribute('cy',q.sy(e));
    res.innerHTML=`Threshold at $${big(s*1000)}: ${e} errors out of ${D.length}. Moving it slightly does not change the number: the slope is zero.`}
  draw();
};

/* classificatore di Bayes */
FIG.bayes=function(st){
  let pi=0.3;slider(st,'Share of defaulters among the customers',0.05,0.6,0.01,pi,v=>pct(v),v=>{pi=v;draw()});
  legend(st,[[C.blue,'repay'],[C.orange,'default'],['rgba(255,255,255,.55)','unavoidable errors'],[C.yellow,'probability of default']]);
  const gs=(x,m,s)=>Math.exp(-0.5*((x-m)/s)**2)/(s*2.5066),f0=x=>(1-pi)*gs(x,0.85,0.42),f1=x=>pi*gs(x,1.8,0.36),po=x=>f1(x)/(f0(x)+f1(x));
  const p=Plot(st,{W:600,H:190,m:[40,10,12,10],xr:[0,2.7],yr:[0,1],label:'Distribution of the balance in the two classes'}),q=Plot(st,{W:600,H:210,m:[40,10,12,42],xr:[0,2.7],yr:[0,1.05],label:'Probability of default given the balance'});
  q.axes([0,0.5,1,1.5,2,2.5],[0,0.5,1],'balance (thousands of $)');S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(.5),y2:q.sy(.5),stroke:'#777','stroke-dasharray':'3 4'},q.bg);
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.ay+p.ah,y2:p.ay+p.ah,stroke:'#555'},p.axg);
  const er=S('path',{fill:'rgba(255,255,255,.5)'},p.g),c0=S('path',{fill:'none',stroke:C.blue,'stroke-width':2},p.g),c1=S('path',{fill:'none',stroke:C.orange,'stroke-width':2},p.g),cp=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.6},q.g);
  const L=[p,q].map(o=>S('line',{y1:o.ay,y2:o.ay+o.ah,stroke:'#fff','stroke-width':1.6,'stroke-dasharray':'5 4'},o.g)),res=out(st);res.style.minHeight='1.7em';
  function draw(){p.yr[1]=1.05;c0.setAttribute('d',p.curve(f0,0,2.7,300));c1.setAttribute('d',p.curve(f1,0,2.7,300));er.setAttribute('d',p.curve(x=>Math.min(f0(x),f1(x)),0,2.7,300)+`L${p.sx(2.7)} ${p.sy(0)}L${p.sx(0)} ${p.sy(0)}Z`);
    cp.setAttribute('d',q.curve(po,0,2.7,300));let xs=2.7,e=0;for(let i=0;i<2700;i++){const x=(i+.5)/1000;e+=Math.min(f0(x),f1(x))/1000;if(xs===2.7&&po(x)>=0.5)xs=x}
    L.forEach((l,i)=>{const o=i?q:p;l.setAttribute('x1',o.sx(xs));l.setAttribute('x2',o.sx(xs))});
    res.innerHTML=`Bayes threshold: balance of $${big(xs*1000)}. Smallest possible error: ${pct(e,1)} of the customers.`}
  draw();
};

FIG.sigmoid=function(st){
  let z=2;slider(st,'Score '+K('z'),-8,8,0.1,z,v=>nf(v,1),v=>{z=v;draw()});
  const p=Plot(st,{W:600,H:300,m:[40,10,12,42],xr:[-8,8],yr:[-0.06,1.08],label:'The sigmoid function'});p.axes([-8,-6,-4,-2,0,2,4,6,8],[0,0.5,1],'score z','σ(z)');
  [0,1].forEach(v=>S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(v),y2:p.sy(v),stroke:'#555','stroke-dasharray':'3 4'},p.bg));S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},p.bg);
  S('path',{d:p.curve(sig,-8,8,300),fill:'none',stroke:C.yellow,'stroke-width':2.8},p.g);
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';[[z,C.yellow,'#000'],[-z,'#000',C.yellow]].forEach(a=>{const X=p.sx(a[0]),Y=p.sy(sig(a[0]));S('path',{d:`M${X} ${p.sy(-0.06)}V${Y}H${p.ax}`,fill:'none',stroke:'#999','stroke-dasharray':'3 3'},g);S('circle',{cx:X,cy:Y,r:6.5,fill:a[1],stroke:a[2],'stroke-width':2},g)});
    res.innerHTML=`${K('\\sigma('+kn(z,1)+')='+kn(sig(z),3))} (filled point), ${K('\\sigma('+kn(-z,1)+')='+kn(sig(-z),3))} (hollow point): together they make 1.`}
  draw();
};

function strip(p,g,xs,ys,xf,wrong){xs.forEach((x,i)=>ring(g,p.sx(xf?xf(x):x),p.sy(ys[i]?1:0)+jit[i%jit.length]*16,CC[ys[i]],wrong?wrong(i):false,3.8))}
function p01(host,W,label){const p=Plot(host,{W,H:330,m:[40,10,12,42],xr:[0,2.7],yr:[-0.14,1.14],label});p.axes([0,0.5,1,1.5,2,2.5],[0,0.5,1],'balance (thousands of $)','probability');
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(.5),y2:p.sy(.5),stroke:'#555','stroke-dasharray':'3 4'},p.bg);return p}

FIG.logit1d=function(st){
  let w=2,b=-2;
  slider(st,'Weight '+K('\\Ws'),0,12,0.1,w,v=>nf(v,1),v=>{w=v;draw()});
  slider(st,'Intercept '+K('\\Ws_0'),-18,0,0.1,b,v=>nf(v,1),v=>{b=v;draw()});
  const p=p01(st,600,'Customers and logistic curve'),g=S('g',null,p.g);strip(p,g,DX,DY);
  const cv=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.8},p.g),ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':1.6,'stroke-dasharray':'5 4'},p.g),res=out(st);res.style.minHeight='3.4em';
  const best=nll(FIT[0],FIT[1],DX,DY);
  function draw(){cv.setAttribute('d',p.curve(x=>sig(w*x+b),0,2.7,300));const c=w>0?-b/w:99;ln.setAttribute('x1',p.sx(c));ln.setAttribute('x2',p.sx(c));ln.style.display=c>=0&&c<=2.7?'':'none';
    res.innerHTML=`The curve is at ½ at a balance of ${w>0?big(c*1000)+' dollars':'n/a'}.<br>Disagreement with the data (mean log loss): <b>${nf(nll(w,b,DX,DY),3)}</b>. The lowest reachable is ${nf(best,3)}.`}
  draw();
};

/* probabilità in due dimensioni */
const W2=(function(){let w=[0,0],b=0;for(let it=0;it<3000;it++){let g0=0,g1=0,gb=0;LB.forEach(d=>{const e=sig(w[0]*d[0]+w[1]*d[1]+b)-d[2];g0+=e*d[0];g1+=e*d[1];gb+=e});w[0]-=0.3*(g0/60+0.02*w[0]);w[1]-=0.3*(g1/60+0.02*w[1]);b-=0.3*gb/60}return {w,b}})();
FIG.logit2d=function(st){
  let c=1,t=0.5;
  slider(st,'All the weights multiplied by',0.25,5,0.05,c,v=>nf(v,2),v=>{c=v;draw()});
  slider(st,'Threshold '+K('t'),0.05,0.95,0.01,t,v=>nf(v,2),v=>{t=v;draw()});
  const p=lbPlot(st),cvs=document.createElement('canvas'),nx=150,ny=Math.round(nx*p.ah/p.aw);cvs.width=nx;cvs.height=ny;const ctx=cvs.getContext('2d'),im=ctx.createImageData(nx,ny);
  const l5=S('path',{fill:'none',stroke:'#bbb','stroke-width':1.3,'stroke-dasharray':'5 4'},p.g),lt=S('path',{fill:'none',stroke:'#fff','stroke-width':2.4},p.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  LB.forEach(d=>ring(g,p.sx(d[0]),p.sy(d[1]),CC[d[2]],false,4.6));
  function draw(){const w=[W2.w[0]*c,W2.w[1]*c],b=W2.b*c;
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=p.xr[0]+(i+.5)/nx*8,y=p.yr[1]-(j+.5)/ny*5.2,pr=sig(w[0]*x+w[1]*y+b),a=Math.abs(pr-.5)*2,k=4*(j*nx+i),col=pr>.5?[255,134,47]:[88,196,221];
      im.data[k]=14+col[0]*a*.5;im.data[k+1]=14+col[1]*a*.5;im.data[k+2]=14+col[2]*a*.5;im.data[k+3]=255}
    ctx.putImageData(im,0,0);p.image(cvs);const lg=Math.log(t/(1-t)),a=hline(p,w,b,0),q=hline(p,w,b,lg);l5.setAttribute('d',p.poly([a[0],a[1]]));lt.setAttribute('d',p.poly([q[0],q[1]]));
    let n1=0;LB.forEach(d=>{if(sig(w[0]*d[0]+w[1]*d[1]+b)>=t)n1++});
    res.innerHTML=`1 is predicted where the score exceeds ${K('\\log\\frac{t}{1-t}='+kn(lg,2))}: ${n1} points out of 60.<br>The dashed line is the boundary at ${K('t=\\tfrac12')}.`}
  draw();
};

FIG.logloss=function(st){
  let pv=0.7;slider(st,'Probability given to the right answer '+K('p'),0.01,0.99,0.01,pv,v=>nf(v,2),v=>{pv=v;draw()});
  legend(st,[[C.pink,'log loss'],[C.lg,'squared loss']]);
  const p=Plot(st,{W:600,H:310,m:[40,10,12,42],xr:[0,1],yr:[0,5],label:'Log loss and squared loss for a point with response one'});p.axes([0,0.25,0.5,0.75,1],[0,1,2,3,4,5],'probability p assigned to the right answer','cost');
  S('path',{d:p.curve(x=>(1-x)**2,0,1,200),fill:'none',stroke:C.lg,'stroke-width':2},p.g);S('path',{d:p.curve(x=>-Math.log(x),0.004,1,400),fill:'none',stroke:C.pink,'stroke-width':2.8},p.g);
  const d1=S('circle',{r:6,fill:C.pink,stroke:'#000'},p.g),d2=S('circle',{r:5,fill:C.lg,stroke:'#000'},p.g),ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#777','stroke-dasharray':'3 4'},p.bg),res=out(st);res.style.minHeight='1.7em';
  function draw(){const X=p.sx(pv);ln.setAttribute('x1',X);ln.setAttribute('x2',X);d1.setAttribute('cx',X);d1.setAttribute('cy',p.sy(Math.min(5.2,-Math.log(pv))));d2.setAttribute('cx',X);d2.setAttribute('cy',p.sy((1-pv)**2));
    res.innerHTML=`With ${K('p='+kn(pv,2))}: log loss ${K('-\\log p='+kn(-Math.log(pv),2))}, squared loss ${K('(1-p)^2='+kn((1-pv)**2,2))}.`}
  draw();
};

FIG.logitgd=function(st){
  const mu=DX.reduce((a,b)=>a+b,0)/DX.length,sd=Math.sqrt(DX.reduce((a,b)=>a+(b-mu)**2,0)/DX.length),Z=DX.map(x=>(x-mu)/sd),T=80,ST=[];
  {let w=0,b=0;for(let t=0;t<=T;t++){ST.push([w,b,nll(w,b,Z,DY)]);let g0=0,g1=0;Z.forEach((z,i)=>{const e=sig(w*z+b)-DY[i];g0+=e;g1+=e*z});w-=1.2*g1/Z.length;b-=1.2*g0/Z.length}}
  const duo=H('div',{class:'duo'},st),p=p01(duo,420,'Customers and logistic curve during gradient descent'),q=Plot(duo,{W:420,H:330,m:[44,10,12,42],xr:[0,T],yr:[0,0.75],label:'Mean log loss at each step'});
  q.axes([0,20,40,60,80],[0,0.25,0.5,0.75],'gradient descent steps','mean log loss');
  const g=S('g',null,p.g);strip(p,g,DX,DY);const cv=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.8},p.g),lc=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.4},q.g),dot=S('circle',{r:5.5,fill:C.pink,stroke:'#000'},q.g),res=out(st);
  player(st,T,6,tf=>{const t=Math.min(T-1,Math.floor(tf)),fr=tf-t,a=ST[t],b=ST[Math.min(T,t+1)],L=i=>a[i]+(b[i]-a[i])*fr,w=L(0),b0=L(1),l=L(2);
    cv.setAttribute('d',p.curve(x=>sig(w*(x-mu)/sd+b0),0,2.7,200));const pts=[];for(let i=0;i<=t;i++)pts.push([i,ST[i][2]]);pts.push([tf,l]);lc.setAttribute('d',q.poly(pts));dot.setAttribute('cx',q.sx(tf));dot.setAttribute('cy',q.sy(l));
    res.innerHTML=`Step ${Math.round(tf)}: mean log loss ${nf(l,3)}.`});
};

FIG.separable=function(st){
  const X=[0.3,0.5,0.7,0.9,1.1,1.25,1.6,1.75,1.9,2.1,2.3,2.5],Y=[0,0,0,0,0,0,1,1,1,1,1,1],c0=1.425,NF=60,lam=0.01;
  const run=l=>{const R=[];let w=0,it=0;for(let k=0;k<=NF;k++){const tg=Math.round(Math.pow(10,k/15));while(it<tg){let g=0;X.forEach((x,i)=>{g+=(sig(w*(x-c0))-Y[i])*(x-c0)});w-=1.0*(g/X.length+2*l*w);it++}R.push(w)}return R},A=run(0),B=run(lam);
  legend(st,[[C.yellow,'without penalty'],[C.orange,'with ridge penalty']]);
  const duo=H('div',{class:'duo'},st),p=Plot(duo,{W:420,H:330,m:[40,10,12,42],xr:[0,2.8],yr:[-0.14,1.14],label:'Separable data and logistic curves'});p.axes([0,0.5,1,1.5,2,2.5],[0,0.5,1],'feature x','probability');
  const q=Plot(duo,{W:420,H:330,m:[44,10,30,42],xr:[0,4],yr:[0,20],label:'Size of the weight as the steps grow'});q.axes([0,1,2,3,4],[0,5,10,15,20],'gradient descent steps','size of the weight',v=>['1','10','100','1 000','10 000'][v]);
  const g=S('g',null,p.g);X.forEach((x,i)=>ring(g,p.sx(x),p.sy(Y[i]),CC[Y[i]],false,5));
  const ca=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.6},p.g),cb=S('path',{fill:'none',stroke:C.orange,'stroke-width':2.2},p.g),la=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.4},q.g),lb=S('path',{fill:'none',stroke:C.orange,'stroke-width':2.4},q.g),res=out(st);
  player(st,NF,5,tf=>{const t=Math.min(NF-1,Math.floor(tf)),fr=tf-t,wa=A[t]+(A[t+1]-A[t])*fr,wb=B[t]+(B[t+1]-B[t])*fr;
    ca.setAttribute('d',p.curve(x=>sig(wa*(x-c0)),0,2.8,300));cb.setAttribute('d',p.curve(x=>sig(wb*(x-c0)),0,2.8,300));
    const pa=[],pb=[];for(let i=0;i<=t;i++){pa.push([i/15,A[i]]);pb.push([i/15,B[i]])}pa.push([tf/15,wa]);pb.push([tf/15,wb]);la.setAttribute('d',q.poly(pa));lb.setAttribute('d',q.poly(pb));
    res.innerHTML=`After ${big(Math.pow(10,tf/15))} steps: weight without penalty ${nf(wa,1)}, with penalty ${nf(wb,1)}.`});
};

FIG.softmax=function(st){
  const z=[2,1,0],nm=['setosa','versicolor','virginica'],cl=[C.blue,C.green,C.orange];
  nm.forEach((n,k)=>slider(st,'Score of '+n,-3,5,0.1,z[k],v=>nf(v,1),v=>{z[k]=v;draw()}));
  const p=Plot(st,{W:600,H:260,m:[40,22,12,30],xr:[0.4,3.6],yr:[0,1],label:'Probabilities of the three classes'});p.axes(null,[0,0.5,1],null,null);
  nm.forEach((n,k)=>{const e=S('text',{x:p.sx(k+1),y:p.ay+p.ah+20,'text-anchor':'middle'},p.axg);e.textContent=n});
  const bs=nm.map((n,k)=>S('rect',{x:p.sx(k+1)-50,width:100,fill:cl[k]},p.g)),ts=nm.map((n,k)=>S('text',{x:p.sx(k+1),'text-anchor':'middle',style:'fill:#fff;font-size:16px'},p.top)),res=out(st);res.style.minHeight='1.7em';
  function draw(){const e=z.map(Math.exp),s=e[0]+e[1]+e[2];e.forEach((v,k)=>{const Y=p.sy(v/s);bs[k].setAttribute('y',Y);bs[k].setAttribute('height',Math.max(0,p.sy(0)-Y));ts[k].setAttribute('y',Y-7);ts[k].textContent=pct(v/s,1)});
    res.innerHTML=`${K('e^{z}')} is ${e.map(v=>nf(v,2)).join(', ')}; the sum is ${nf(s,2)}. Each probability is its share of the sum.`}
  draw();
};

/* matrice di confusione dal vivo */
const PR=DX.map(x=>sig(FIT[0]*x+FIT[1]));
function cmat(host){const d=H('div',{class:'cmat'},host);d.style.cssText='display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;max-width:440px;margin:10px auto 4px;font-family:Figtree,sans-serif;font-size:15px;text-align:center;align-items:center';
  const cell=(t,bg)=>{const e=H('div',null,d,t);e.style.cssText='padding:8px 6px;border-radius:6px;line-height:1.3;'+(bg?'background:'+bg+';color:#fff':'color:#c9c9c9');return e};
  cell('');cell('predicted <b>0</b>');cell('predicted <b>1</b>');cell('was <b>0</b>');const tn=cell('','rgba(131,193,103,.28)'),fp=cell('','rgba(252,98,85,.3)');cell('was <b>1</b>');const fn=cell('','rgba(252,98,85,.3)'),tp=cell('','rgba(131,193,103,.28)');
  return v=>{tn.innerHTML=`<b>${v.tn}</b><br>true negatives`;fp.innerHTML=`<b>${v.fp}</b><br>false positives`;fn.innerHTML=`<b>${v.fn}</b><br>false negatives`;tp.innerHTML=`<b>${v.tp}</b><br>true positives`}}
const frac=(a,b)=>b?pct(a/b):'n.d.';

FIG.confusion=function(st){
  let t=0.5;slider(st,'Threshold '+K('t'),0.02,0.98,0.01,t,v=>nf(v,2),v=>{t=v;draw()});
  legend(st,[[C.blue,'repays (0)','dot'],[C.orange,'defaults (1)','dot'],['rgba(255,134,47,.35)','predicted to default']]);
  const p=Plot(st,{W:600,H:170,m:[14,10,14,42],xr:[0,1],yr:[0,1],label:'Customers ordered by predicted probability'});p.axes([0,0.25,0.5,0.75,1],null,'probability of default predicted by the model');
  const zone=S('rect',{y:p.ay,height:p.ah,fill:'rgba(255,134,47,.13)'},p.bg),ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':2},p.g),g=S('g',null,p.g),set=cmat(st),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const X=p.sx(t);zone.setAttribute('x',X);zone.setAttribute('width',p.ax+p.aw-X);ln.setAttribute('x1',X);ln.setAttribute('x2',X);const v={tp:0,tn:0,fp:0,fn:0};
    PR.forEach((pr,i)=>{const y=DY[i],ph=pr>=t?1:0;v[ph?(y?'tp':'fp'):(y?'fn':'tn')]++;ring(g,p.sx(pr),p.sy(y?0.74:0.3)+jit[i]*42,CC[y],ph!==y,3.8)});set(v);
    res.innerHTML=`accuracy ${frac(v.tp+v.tn,240)} · recall ${frac(v.tp,v.tp+v.fn)} · precision ${frac(v.tp,v.tp+v.fp)}<br>specificity ${frac(v.tn,v.tn+v.fp)} · false positive rate ${frac(v.fp,v.tn+v.fp)}`}
  draw();
};

const Phi=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=0.3989423*Math.exp(-x*x/2),q=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>=0?1-q:q};
FIG.roc=function(st){
  let d=2,s=1;
  slider(st,'Threshold on the score',-3,6,0.05,s,v=>nf(v,2),v=>{s=v;draw()});
  slider(st,'Distance between the two classes',0,4,0.05,d,v=>nf(v,2),v=>{d=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),gs=(x,m)=>Math.exp(-0.5*(x-m)**2)/2.5066;
  const p=Plot(dl,{W:420,H:330,m:[14,10,14,42],xr:[-3.5,7],yr:[0,0.46],label:'Scores of the two classes and threshold'});p.axes([-2,0,2,4,6],null,'score of the model');
  const q=Plot(dr,{W:420,H:330,m:[66,10,48,42],xr:[0,1],yr:[0,1],label:'ROC curve'});q.axes([0,0.5,1],[0,0.5,1],'false positive rate','recall');
  S('line',{x1:q.sx(0),y1:q.sy(0),x2:q.sx(1),y2:q.sy(1),stroke:'#777','stroke-dasharray':'4 4'},q.g);
  const a1=S('path',{fill:'rgba(255,134,47,.3)'},p.g),a0=S('path',{fill:'rgba(88,196,221,.35)'},p.g),c0=S('path',{d:p.curve(x=>gs(x,0),-3.5,7,300),fill:'none',stroke:C.blue,'stroke-width':2},p.g),c1=S('path',{fill:'none',stroke:C.orange,'stroke-width':2},p.g),ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':2},p.g);
  const au=S('path',{fill:'rgba(255,255,0,.12)'},q.g),rc=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.6},q.g),dot=S('circle',{r:6.5,fill:'#fff',stroke:'#000','stroke-width':1.5},q.g);
  const ca=cap(dl,''),cb=cap(dr,''),res=out(st);res.style.minHeight='1.7em';
  const area=(m,x0)=>{let s2=`M${p.sx(x0)} ${p.sy(0)}`;for(let i=0;i<=120;i++){const x=x0+(7-x0)*i/120;s2+=`L${p.sx(x).toFixed(1)} ${p.sy(gs(x,m)).toFixed(1)}`}return s2+`L${p.sx(7)} ${p.sy(0)}Z`};
  function draw(){c1.setAttribute('d',p.curve(x=>gs(x,d),-3.5,7,300));ln.setAttribute('x1',p.sx(s));ln.setAttribute('x2',p.sx(s));a1.setAttribute('d',area(d,s));a0.setAttribute('d',area(0,s));
    const pts=[];for(let i=0;i<=200;i++){const u=-5+13*i/200;pts.push([1-Phi(u),1-Phi(u-d)])}pts.reverse();rc.setAttribute('d',q.poly(pts));au.setAttribute('d',q.poly(pts)+`L${q.sx(1)} ${q.sy(0)}L${q.sx(0)} ${q.sy(0)}Z`);
    const fpr=1-Phi(s),tpr=1-Phi(s-d);dot.setAttribute('cx',q.sx(fpr));dot.setAttribute('cy',q.sy(tpr));
    ca.innerHTML='to the right of the threshold 1 is predicted:<br>orange area = recall, blue area = false positives';cb.innerHTML=`<b>ROC curve</b><br>the white point is the chosen threshold`;
    res.innerHTML=`Recall ${pct(tpr)}, false positive rate ${pct(fpr)}. Area under the curve (AUC): <b>${nf(Phi(d/Math.SQRT2),2)}</b>.`}
  draw();
};

FIG.imbal=function(st){
  let be=1;slider(st,'Weight of recall '+K('\\beta'),0.25,4,0.05,be,v=>nf(v,2),v=>{be=v;draw()});
  legend(st,[['#3a3a3a','true negative'],[C.red,'false negative (missed)'],[C.green,'true positive'],[C.orange,'false positive (false alarm)']]);
  const r=rng(79),idx=Array.from({length:1000},(_,i)=>i);for(let i=999;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
  const pos=new Set(idx.slice(0,10)),hit=new Set(idx.slice(0,8)),fa=new Set(idx.slice(10,32)),duo=H('div',{class:'duo'},st);
  const PP=[['Always says "repays"',{tp:0,fn:10,fp:0,tn:990},i=>pos.has(i)?C.red:'#3a3a3a'],['Flags 30 customers',{tp:8,fn:2,fp:22,tn:968},i=>hit.has(i)?C.green:pos.has(i)?C.red:fa.has(i)?C.orange:'#3a3a3a']].map(o=>{const d=H('div',null,duo),svg=Svg(d,420,268,o[0]);
    for(let i=0;i<1000;i++){const c=o[2](i),bigc=c!=='#3a3a3a';S('rect',{x:10+(i%40)*10+(bigc?-1:0),y:9+Math.floor(i/40)*10+(bigc?-1:0),width:bigc?10:8,height:bigc?10:8,fill:c},svg)}return {o,c:cap(d,'')}});
  function draw(){PP.forEach(e=>{const v=e.o[1],R=v.tp/(v.tp+v.fn),P=v.tp+v.fp?v.tp/(v.tp+v.fp):null,F=b=>P&&R?(1+b*b)*P*R/(b*b*P+R):0;
    e.c.innerHTML=`<b>${e.o[0]}</b><br>accuracy ${pct((v.tp+v.tn)/1000,1)} · recall ${pct(R)} · precision ${P==null?'n/a':pct(P)}<br>${K('F_1='+kn(F(1),2))} · ${K('F_\\beta='+kn(F(be),2))}`})}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,Svg,arrow,cap,hline,ring,CC,lbPlot,pct}=M;
const col=y=>CC[y>0?1:0];

/* ---------- SMO: duale della SVM con kernel qualsiasi ---------- */
function smo(Km,y,Cc,maxIt){const n=y.length,a=new Float64Array(n),f=new Float64Array(n);let m=0,Mx=0;
  for(let it=0;it<(maxIt||20000);it++){let i=-1,j=-1;m=-1e18;Mx=1e18;
    for(let t=0;t<n;t++){const v=y[t]-f[t];if(((y[t]>0&&a[t]<Cc-1e-12)||(y[t]<0&&a[t]>1e-12))&&v>m){m=v;i=t}if(((y[t]>0&&a[t]>1e-12)||(y[t]<0&&a[t]<Cc-1e-12))&&v<Mx){Mx=v;j=t}}
    if(i<0||j<0||m-Mx<1e-4)break;
    const s=y[i]*y[j];let L,Hh;if(s<0){L=Math.max(0,a[j]-a[i]);Hh=Math.min(Cc,Cc+a[j]-a[i])}else{L=Math.max(0,a[i]+a[j]-Cc);Hh=Math.min(Cc,a[i]+a[j])}
    const eta=Math.max(1e-12,Km[i][i]+Km[j][j]-2*Km[i][j]),aj=clamp(a[j]+y[j]*((f[i]-y[i])-(f[j]-y[j]))/eta,L,Hh),dj=aj-a[j],di=-s*dj;if(Math.abs(dj)<1e-14)break;
    a[j]=aj;a[i]+=di;for(let k=0;k<n;k++)f[k]+=y[i]*di*Km[i][k]+y[j]*dj*Km[j][k]}
  return {a,b:(m+Mx)/2,f}}
M.smo=smo;
const dotK=P=>P.map(p=>P.map(q=>p[0]*q[0]+p[1]*q[1]));
/* SVM lineare in due dimensioni: restituisce w, b, alpha, slack */
function svm2(P,Cc){const y=P.map(p=>p[2]),r=smo(dotK(P),y,Cc),w=[0,0];P.forEach((p,i)=>{w[0]+=r.a[i]*y[i]*p[0];w[1]+=r.a[i]*y[i]*p[1]});
  const xi=P.map(p=>Math.max(0,1-p[2]*(w[0]*p[0]+w[1]*p[1]+r.b)));return {w,b:r.b,a:r.a,xi,n:Math.hypot(w[0],w[1])}}
M.svm2=svm2;

let SEP,BEST;for(let sd=81;sd<140;sd++){const r=rng(sd),a=[];for(let i=0;i<12;i++)a.push([-1.5+0.6*r.n(),-0.8+0.6*r.n(),-1]);for(let i=0;i<12;i++)a.push([1.5+0.6*r.n(),0.9+0.6*r.n(),1]);const s=svm2(a,1e4);SEP=a;BEST=s;if(Math.max(...s.xi)<1e-3&&1/s.n>0.6&&1/s.n<0.85)break}
/* strada attorno al confine w·x+b=0 con bordi a punteggio ±k */
function road(p,o){const g=S('g',null,p.g);o=o||{};const band=S('path',{fill:o.fill||'rgba(255,255,0,.14)'},g),l0=S('path',{fill:'none',stroke:'#fff','stroke-width':2.2},g),la=S('path',{fill:'none',stroke:C.yellow,'stroke-width':1.3,'stroke-dasharray':'5 4'},g),lb=S('path',{fill:'none',stroke:C.yellow,'stroke-width':1.3,'stroke-dasharray':'5 4'},g);
  return (w,b,k)=>{if(!w){[band,l0,la,lb].forEach(e=>e.setAttribute('d',''));return}const q=hline(p,w,b,0),A=hline(p,w,b,k),B=hline(p,w,b,-k);l0.setAttribute('d',p.poly([q[0],q[1]]));
    if(k>1e-9){la.setAttribute('d',p.poly([A[0],A[1]]));lb.setAttribute('d',p.poly([B[0],B[1]]));band.setAttribute('d',p.poly([A[0],A[1],B[1],B[0]])+'Z')}else{la.setAttribute('d','');lb.setAttribute('d','');band.setAttribute('d','')}}}
const pts=(p,g,P,wrong,r)=>P.forEach((d,i)=>ring(g,p.sx(d[0]),p.sy(d[1]),col(d[2]),wrong?wrong(d,i):false,r||5.5));
const LEG=[[C.blue,'class −1','dot'],[C.orange,'class +1','dot']];

FIG.manylines=function(st){
  const a0=Math.atan2(BEST.w[1],BEST.w[0])*180/Math.PI;let th=Math.round(a0)-22,off=0.15;
  slider(st,'Rotation of the boundary',Math.round(a0)-60,Math.round(a0)+60,1,th,v=>(v-Math.round(a0)>0?'+':'')+(v-Math.round(a0))+'°',v=>{th=v;draw()});
  slider(st,'Shift of the boundary',-1.5,1.5,0.02,off,v=>nf(v,2),v=>{off=v;draw()});
  legend(st,LEG.concat([['rgba(255,255,0,.4)','free street around the boundary']]));
  const p=lbPlot(st),rd=road(p),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const w=[Math.cos(th*Math.PI/180),Math.sin(th*Math.PI/180)],b=-off;let mn=1e9,e=0;SEP.forEach(d=>{const m=d[2]*(w[0]*d[0]+w[1]*d[1]+b);if(m<0)e++;mn=Math.min(mn,m)});
    rd(w,b,e?0:mn);pts(p,g,SEP,d=>d[2]*(w[0]*d[0]+w[1]*d[1]+b)<0);
    res.innerHTML=e?`This boundary gets ${e} ${e===1?'point':'points'} wrong: it does not separate the classes.`:`It separates without errors. Width of the street: <b>${nf(2*mn,2)}</b>. The widest possible is ${nf(2/BEST.n,2)}.`}
  draw();
};

FIG.distance=function(st){
  let c=1,pt=[1.6,1.2];const w0=[0.8,0.6],b0=-0.4;
  slider(st,K('\\Wv')+' and '+K('\\Bi')+' multiplied by',0.5,3,0.05,c,v=>nf(v,2),v=>{c=v;draw()});
  const p=lbPlot(st);const q=hline(p,w0,b0,0);S('path',{d:p.poly([q[0],q[1]]),fill:'none',stroke:'#fff','stroke-width':2.2},p.g);
  S('path',{d:p.poly([q[0],q[1],[q[1][0]+w0[0]*20,q[1][1]+w0[1]*20],[q[0][0]+w0[0]*20,q[0][1]+w0[1]*20]])+'Z',fill:'rgba(255,134,47,.10)'},p.bg);
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  drag(p,p.svg,(x,y)=>{pt=[clamp(x,-3.8,3.8),clamp(y,-2.4,2.4)];draw()});
  function draw(){g.textContent='';const sc=w0[0]*pt[0]+w0[1]*pt[1]+b0,foot=[pt[0]-sc*w0[0],pt[1]-sc*w0[1]],bb=q[3];
    {const o=[bb[0]+w0[1]*1.6,bb[1]-w0[0]*1.6];arrow(g,p.sx(o[0]),p.sy(o[1]),p.sx(o[0]+w0[0]*0.7*c),p.sy(o[1]+w0[1]*0.7*c),C.yellow,3)}
    S('line',{x1:p.sx(pt[0]),y1:p.sy(pt[1]),x2:p.sx(foot[0]),y2:p.sy(foot[1]),stroke:C.pink,'stroke-width':2.5},g);S('circle',{cx:p.sx(pt[0]),cy:p.sy(pt[1]),r:8,fill:'#fff',stroke:'#000','stroke-width':1.5,style:'cursor:grab'},g);
    res.innerHTML=`Score ${K('\\Wv^\\top\\Xv+\\Bi='+kn(sc*c,2))}, length ${K('\\lVert\\Wv\\rVert='+kn(c,2))}.<br>Signed distance (pink segment): ${K(kn(sc*c,2)+'/'+kn(c,2)+'=')} <b>${nf(sc,2)}</b>.`}
  draw();
};

/* un separatore con margine stretto */
const NARROW=(function(){const a0=Math.atan2(BEST.w[1],BEST.w[0]);for(let k=0;k<40;k++){const da=(0.9-0.04*(k>>1))*(k%2?-1:1);const w=[Math.cos(a0+da),Math.sin(a0+da)];let lo=1e9,hi=-1e9;SEP.forEach(d=>{const s=w[0]*d[0]+w[1]*d[1];if(d[2]>0)lo=Math.min(lo,s);else hi=Math.max(hi,s)});
    if(lo-hi>0.16){const b=-(hi+0.3*(lo-hi));let mn=1e9;SEP.forEach(d=>{mn=Math.min(mn,d[2]*(w[0]*d[0]+w[1]*d[1]+b))});return {w,b,m:mn}}}return null})();
FIG.noise=function(st){
  let r=0.3;slider(st,'Measurement error '+K('r'),0,1.2,0.01,r,v=>nf(v,2),v=>{r=v;draw()});
  const duo=H('div',{class:'duo'},st),PP=[[NARROW.w,NARROW.b,NARROW.m,'Boundary close to the points'],[[BEST.w[0]/BEST.n,BEST.w[1]/BEST.n],BEST.b/BEST.n,1/BEST.n,'Boundary with the widest margin']].map(o=>{const d=H('div',null,duo);
    const p=Plot(d,{W:420,H:330,m:[10,10,10,10],xr:[-3.4,3.4],yr:[-2.62,2.62],label:o[3]});const q=hline(p,o[0],o[1],0);S('path',{d:p.poly([q[0],q[1]]),fill:'none',stroke:'#fff','stroke-width':2.2},p.g);
    const g=S('g',null,p.g);return {p,g,o,c:cap(d,'')}});
  function draw(){PP.forEach(e=>{e.g.textContent='';const p=e.p,o=e.o,R=p.sx(r)-p.sx(0);let n=0;
    SEP.forEach(d=>{const m=d[2]*(o[0][0]*d[0]+o[0][1]*d[1]+o[1]),bad=r>m;if(bad)n++;S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:R,fill:bad?'rgba(252,98,85,.22)':'rgba(255,255,255,.07)',stroke:bad?C.red:'#777','stroke-width':bad?1.8:1},e.g)});
    SEP.forEach(d=>ring(e.g,p.sx(d[0]),p.sy(d[1]),col(d[2]),false,4));
    e.c.innerHTML=`<b>${o[3]}</b><br>margin ${nf(o[2],2)}: ${n?n+(n===1?' point can':' points can')+' end up on the wrong side':'no point can end up on the wrong side'}`})}
  draw();
};

FIG.rescale=function(st){
  let nw=3;const u=[BEST.w[0]/BEST.n,BEST.w[1]/BEST.n],b0=BEST.b/BEST.n;
  slider(st,'Length of the weights '+K('\\lVert\\Wv\\rVert'),0.4,4,0.02,nw,v=>nf(v,2),v=>{nw=v;draw()});
  legend(st,LEG.concat([[C.yellow,'edges of the street: score ±1']]));
  const p=lbPlot(st),rd=road(p),g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const w=[u[0]*nw,u[1]*nw],b=b0*nw;let v=0;rd(w,b,1);pts(p,g,SEP,d=>{const bad=d[2]*(w[0]*d[0]+w[1]*d[1]+b)<1-1e-6;if(bad)v++;return bad});
    res.innerHTML=`Width of the street ${K('2/\\lVert\\Wv\\rVert='+kn(2/nw,2))}. Violated constraints: <b>${v}</b>.<br>The smallest value of ${K('\\lVert\\Wv\\rVert')} with no violations is ${nf(BEST.n,2)}.`}
  draw();
};

FIG.sv=function(st){
  const P=SEP.map(d=>d.slice());legend(st,LEG.concat([[C.yellow,'support vector','dot','background:transparent;box-shadow:inset 0 0 0 2px #FFFF00']]));
  const p=lbPlot(st),rd=road(p),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';p.svg.style.cursor='grab';
  drag(p,p.svg,(x,y,i)=>{P[i][0]=clamp(x,-3.8,3.8);P[i][1]=clamp(y,-2.4,2.4);draw()},(x,y)=>{let bi=0,bd=1e9;P.forEach((q,i)=>{const d=(p.sx(q[0])-p.sx(x))**2+(p.sy(q[1])-p.sy(y))**2;if(d<bd){bd=d;bi=i}});return bd<900?bi:false});
  function draw(){g.textContent='';const s=svm2(P,1e4),ok=Math.max(...s.xi)<1e-2;let k=0;
    if(ok){rd(s.w,s.b,1);P.forEach((d,i)=>{if(s.a[i]>1e-5){k++;S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:11,fill:'none',stroke:C.yellow,'stroke-width':2.5},g)}})}else rd(null);
    pts(p,g,P,null,6);
    res.innerHTML=ok?`Support vectors: <b>${k}</b> out of ${P.length}. Width of the street: ${nf(2/s.n,2)}.`:'Now the classes are no longer separable: the hard margin has no solution.'}
  draw();
};

FIG.outlier=function(st){
  let t=0;slider(st,'Position of the outlier',0,1,0.01,t,v=>pct(v),v=>{t=v;draw()});
  const p=lbPlot(st),rd=road(p),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const o=[1.2-2.9*t,0.9-1.75*t,1],P=SEP.concat([o]),s=svm2(P,1e4),ok=Math.max(...s.xi)<1e-2;
    if(ok)rd(s.w,s.b,1);else rd(null);S('circle',{cx:p.sx(o[0]),cy:p.sy(o[1]),r:11,fill:'none',stroke:'#fff','stroke-width':2},g);pts(p,g,P,null,5.5);
    res.innerHTML=ok?`Width of the street: <b>${nf(2/s.n,2)}</b> (without the outlier it was ${nf(2/BEST.n,2)}).`:'No line separates the two classes: the hard margin has no solution.'}
  draw();
};

const OVL=(function(){const r=rng(85),a=[];for(let i=0;i<20;i++)a.push([-0.95+0.85*r.n(),-0.5+0.85*r.n(),-1]);for(let i=0;i<20;i++)a.push([0.95+0.85*r.n(),0.6+0.85*r.n(),1]);return a.map(d=>[clamp(d[0],-3.7,3.7),clamp(d[1],-2.4,2.4),d[2]])})();
M.OVL=OVL;
FIG.soft=function(st){
  let lv=-1.5;slider(st,'Weight of the wide street '+K('\\Rl'),-3,0.5,0.05,lv,v=>nf(Math.pow(10,v),3),v=>{lv=v;draw()});
  legend(st,LEG.concat([[C.pink,'slack']]));
  const p=lbPlot(st),rd=road(p),g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const s=svm2(OVL,1/(Math.pow(10,lv)*OVL.length));rd(s.w,s.b,1);let v=0,e=0,sm=0;const u=[s.w[0]/s.n,s.w[1]/s.n];
    OVL.forEach((d,i)=>{const x=s.xi[i];if(x>1e-4){v++;sm+=x;if(x>1)e++;const L=x/s.n*d[2];S('line',{x1:p.sx(d[0]),y1:p.sy(d[1]),x2:p.sx(d[0]+u[0]*L),y2:p.sy(d[1]+u[1]*L),stroke:C.pink,'stroke-width':2},g)}});
    pts(p,g,OVL,(d,i)=>s.xi[i]>1,5);
    res.innerHTML=`Width of the street ${nf(2/s.n,2)}. Points that violate the margin: <b>${v}</b> out of 40, of which ${e} on the wrong side (white border).<br>Sum of the slacks: ${nf(sm,2)}.`}
  draw();
};

FIG.hingecmp=function(st){
  let m=0.4;slider(st,'Label × score '+K('m'),-3,3,0.05,m,v=>nf(v,2),v=>{m=v;draw()});
  legend(st,[[C.lg,'0-1 loss'],[C.pink,'hinge loss'],[C.blue,'log loss']]);
  const p=Plot(st,{W:600,H:320,m:[40,10,12,42],xr:[-3,3],yr:[0,4.2],label:'Zero-one, hinge and logistic loss'});p.axes([-3,-2,-1,0,1,2,3],[0,1,2,3,4],'m = label × score','cost');
  S('rect',{x:p.sx(0),width:p.sx(1)-p.sx(0),y:p.ay,height:p.ah,fill:'rgba(255,255,0,.08)'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#555'},p.bg);
  S('path',{d:`M${p.sx(-3)} ${p.sy(1)}L${p.sx(0)} ${p.sy(1)}L${p.sx(0)} ${p.sy(0)}L${p.sx(3)} ${p.sy(0)}`,fill:'none',stroke:C.lg,'stroke-width':2},p.g);
  const lg=x=>Math.log(1+Math.exp(-x)),hg=x=>Math.max(0,1-x);S('path',{d:p.curve(lg,-3,3,200),fill:'none',stroke:C.blue,'stroke-width':2},p.g);S('path',{d:p.curve(hg,-3,3,300),fill:'none',stroke:C.pink,'stroke-width':2.8},p.g);
  const ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#999','stroke-dasharray':'3 4'},p.g),d1=S('circle',{r:6.5,fill:C.pink,stroke:'#000'},p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){const X=p.sx(m);ln.setAttribute('x1',X);ln.setAttribute('x2',X);d1.setAttribute('cx',X);d1.setAttribute('cy',p.sy(hg(m)));
    res.innerHTML=(m>=1?'Point on the right side and outside the street: zero slack.':m>=0?'Point on the right side but inside the street (yellow band): slack between 0 and 1.':'Point on the wrong side: slack greater than 1.')+`<br>Hinge ${nf(hg(m),2)} · log loss ${nf(lg(m),2)} · 0-1 loss ${m<0?1:0}.`}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,Svg,proj3,wire,arrow,cap,hline,ring,CC,lbPlot,pct,smo,svm2,OVL}=M;
const col=y=>CC[y>0?1:0];
/* SVM con kernel: restituisce la funzione punteggio */
function ksvm(P,kf,Cc){const y=P.map(p=>p[2]),Km=P.map(p=>P.map(q=>kf(p,q))),r=smo(Km,y,Cc,30000);
  const sv=[];P.forEach((p,i)=>{if(r.a[i]>1e-7)sv.push([p,r.a[i]*y[i]])});return {a:r.a,b:r.b,nsv:sv.length,f:x=>{let s=r.b;for(let k=0;k<sv.length;k++)s+=sv[k][1]*kf(sv[k][0],x);return s}}}
function heatClass(p,f,nx){const ny=Math.round(nx*p.ah/p.aw),cv=p._cv||(p._cv=document.createElement('canvas'));cv.width=nx;cv.height=ny;const c=cv.getContext('2d'),im=c.createImageData(nx,ny);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const v=f([p.xr[0]+(i+.5)/nx*(p.xr[1]-p.xr[0]),p.yr[1]-(j+.5)/ny*(p.yr[1]-p.yr[0])]),a=0.12+0.34*clamp(Math.abs(v),0,1),q=v>0?[255,134,47]:[88,196,221],k=4*(j*nx+i);
    im.data[k]=10+q[0]*a;im.data[k+1]=10+q[1]*a;im.data[k+2]=10+q[2]*a;im.data[k+3]=255}c.putImageData(im,0,0);p.image(cv)}
const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const RING=(function(){const r=rng(91),a=[];for(let i=0;i<16;i++){const t=2*Math.PI*r(),q=0.8*Math.sqrt(r());a.push([q*Math.cos(t),q*Math.sin(t),1])}
  for(let i=0;i<24;i++){const t=2*Math.PI*(i+r())/24,q=1.75+0.45*r();a.push([q*Math.cos(t),q*Math.sin(t),-1])}return a})();

FIG.ring=function(st){
  const W=600,Hh=410,svg=Svg(st,W,Hh,'Ring-shaped points lifted into three dimensions'),g=S('g',null,svg),res=out(st);
  const P0=proj3(0.55,0.42,300,296,1,[0,0,0]),P=q=>P0([q[0]*82,q[1]*82,q[2]*33]),R=2.5,zc=1.75,ez=t=>t*t*(3-2*t);
  const ptsOf=(t,hi)=>RING.forEach(d=>{const z=t*(d[0]*d[0]+d[1]*d[1]);if((z>zc)!==hi&&t>0)return;if(t===0&&hi)return;const u=P([d[0],d[1],z]),v=P([d[0],d[1],0]);
    if(z>0.02)S('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:'#666','stroke-width':1},g);S('circle',{cx:u[0],cy:u[1],r:5,fill:col(d[2]),stroke:'#000','stroke-width':.8},g)});
  player(st,100,8,pos=>{g.textContent='';const t=ez(clamp((pos-8)/50,0,1)),a=ez(clamp((pos-66)/22,0,1));
    wire(g,P,()=>0,[-R,R],[-R,R],5,'#777',.45);if(t>0.02){const Lp=a=>a.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');for(let k=1;k<=5;k++){const rr=k*0.5,c=[];for(let i=0;i<=48;i++){const an=i/48*2*Math.PI;c.push(P([rr*Math.cos(an),rr*Math.sin(an),t*rr*rr]))}S('path',{d:Lp(c),fill:'none',stroke:C.pink,'stroke-width':1,opacity:0.3*t},g)}for(let i=0;i<12;i++){const an=i/12*2*Math.PI,c=[];for(let k=0;k<=10;k++){const rr=k*0.25;c.push(P([rr*Math.cos(an),rr*Math.sin(an),t*rr*rr]))}S('path',{d:Lp(c),fill:'none',stroke:C.pink,'stroke-width':1,opacity:0.3*t},g)}}
    ptsOf(t,false);
    if(a>0){const q=[[-R,-R],[R,-R],[R,R],[-R,R]].map(c=>P([c[0],c[1],zc]));S('path',{d:'M'+q.map(c=>c[0].toFixed(1)+' '+c[1].toFixed(1)).join('L')+'Z',fill:`rgba(255,255,0,${0.2*a})`,stroke:C.yellow,'stroke-width':1.5,opacity:a},g)}
    ptsOf(t,true);
    const e=(x,y,tx,an)=>{const u=P([x,y,0]),el=S('text',{x:u[0],y:u[1],'text-anchor':an,class:'tag'},g);el.textContent=tx};e(0.4,-R-0.42,'feature x₁','middle');e(R+0.25,0.2,'feature x₂','start');
    if(t>0.3){const el=S('text',{x:16,y:26,class:'tag',opacity:clamp((t-.3)*3,0,1)},g);el.textContent='height of each point: x₁² + x₂²'}
    res.innerHTML=pos<8?'In the plane, the orange class is surrounded by the blue one: no line separates them.':a<=0?'Each point rises by an amount equal to the square of its distance from the centre.':'A horizontal plane now separates the classes. Seen from above, that plane is a circle.'});
};

FIG.kdim=function(st){
  let d=10,pp=2;const cnt=(d,p)=>{let c=1;for(let i=1;i<=p;i++)c=c*(d+i)/i;return Math.round(c)-1};
  slider(st,'Starting features '+K('d'),2,100,1,d,v=>v,v=>{d=v;draw()});slider(st,'Maximum degree of the products',1,6,1,pp,v=>v,v=>{pp=v;draw()});
  const p=Plot(st,{W:600,H:300,m:[52,10,14,42],xr:[0.6,6.4],yr:[0,10],label:'Number of features as the degree grows'});p.axes([1,2,3,4,5,6],[0,2,4,6,8,10],'maximum degree','number of features',null,v=>['1','100','10⁴','10⁶','10⁸','10¹⁰'][v/2]);
  const ln=S('path',{fill:'none',stroke:C.blue,'stroke-width':2.2},p.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const pts=[1,2,3,4,5,6].map(q=>[q,Math.log10(cnt(d,q))]);ln.setAttribute('d',p.poly(pts));pts.forEach(q=>S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:q[0]===pp?7.5:4,fill:q[0]===pp?C.yellow:C.blue,stroke:'#000'},g));
    res.innerHTML=`From ${d} features, with all the products up to degree ${pp}: <b>${big(cnt(d,pp))}</b> features.`}
  draw();
};

FIG.svtypes=function(st){
  let lv=-1.5;slider(st,'Weight of the wide street '+K('\\Rl'),-3,0.5,0.05,lv,v=>nf(Math.pow(10,v),3),v=>{lv=v;draw()});
  legend(st,[[C.blue,'class −1','dot'],[C.orange,'class +1','dot'],[C.yellow,'on the edge','dot','background:transparent;box-shadow:inset 0 0 0 2px #FFFF00'],[C.pink,'α at the maximum','dot','background:transparent;box-shadow:inset 0 0 0 2px #DC75CD']]);
  const p=lbPlot(st),gr=S('g',null,p.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';gr.textContent='';const Cc=1/(Math.pow(10,lv)*OVL.length),s=svm2(OVL,Cc);
    [[0,'#fff',2.2,''],[1,C.yellow,1.3,'5 4'],[-1,C.yellow,1.3,'5 4']].forEach(a=>{const q=hline(p,s.w,s.b,a[0]);S('path',{d:p.poly([q[0],q[1]]),fill:'none',stroke:a[1],'stroke-width':a[2],'stroke-dasharray':a[3]},gr)});
    let n0=0,n1=0,n2=0;OVL.forEach((d,i)=>{const a=s.a[i];if(a<Cc*1e-4)n0++;else{const bd=a>Cc*(1-1e-4);if(bd)n2++;else n1++;S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:10,fill:'none',stroke:bd?C.pink:C.yellow,'stroke-width':2.4},g)}ring(g,p.sx(d[0]),p.sy(d[1]),col(d[2]),false,5)});
    res.innerHTML=`Out of 40 points: ${n0} with ${K('\\Al_i=0')}, ${n1} on the edge, ${n2} with ${K('\\Al_i')} at the maximum.`}
  draw();
};

FIG.span=function(st){
  let th=35,lam=0.5;const yv=2.4,L=1.5;
  slider(st,'Direction of the data point '+K('\\Xv'),0,180,1,th,v=>v+'°',v=>{th=v;draw()});slider(st,'Strength of the penalty '+K('\\Rl'),0,3,0.05,lam,v=>nf(v,2),v=>{lam=v;draw()});
  const p=Plot(st,{W:600,H:400,m:[34,10,10,42],xr:[-4.3,4.3],yr:[-2.69,2.69],label:'Plane of the weights with a single data point'});p.axes([-4,-2,0,2,4],[-2,0,2],'weight w₁','weight w₂');
  S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},p.bg);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const x=[L*Math.cos(th*Math.PI/180),L*Math.sin(th*Math.PI/180)],al=yv/(L*L+lam),w=[al*x[0],al*x[1]];
    [-2,-1,1,2].forEach(k=>{const q=hline(p,x,0,yv+k*1.1);S('path',{d:p.poly([q[0],q[1]]),fill:'none',stroke:C.pink,'stroke-width':1,opacity:.3},g)});
    const q=hline(p,x,0,yv);S('path',{d:p.poly([q[0],q[1]]),fill:'none',stroke:C.pink,'stroke-width':2.4},g);
    const ex=[-80,80].map(k=>[x[0]*k,x[1]*k]);S('path',{d:p.poly(ex),fill:'none',stroke:C.blue,'stroke-width':1,'stroke-dasharray':'4 4',opacity:.6},g);
    const R=p.sx(Math.hypot(w[0],w[1]))-p.sx(0);S('circle',{cx:p.sx(0),cy:p.sy(0),r:R,fill:'none',stroke:C.orange,'stroke-width':1.2,opacity:.7},g);
    arrow(g,p.sx(0),p.sy(0),p.sx(x[0]),p.sy(x[1]),C.blue,3);
    const o=[q[3][0]-q[2][1]*1.5,q[3][1]+q[2][0]*1.5];S('line',{x1:p.sx(0),y1:p.sy(0),x2:p.sx(o[0]),y2:p.sy(o[1]),stroke:'#999','stroke-dasharray':'3 3'},g);S('circle',{cx:p.sx(o[0]),cy:p.sy(o[1]),r:6,fill:'#000',stroke:'#fff','stroke-width':2},g);
    S('circle',{cx:p.sx(w[0]),cy:p.sy(w[1]),r:7,fill:C.yellow,stroke:'#000','stroke-width':1.5},g);
    res.innerHTML=`Ridge solution: ${K('\\Wv^*=\\Al\\,\\Xv')} with ${K('\\Al='+kn(al,2))}, length ${nf(Math.hypot(w[0],w[1]),2)} (orange circle).<br>The hollow point gives the exact prediction but has length ${nf(Math.hypot(o[0],o[1]),2)}: the part perpendicular to ${K('\\Xv')} is only extra penalty.`}
  draw();
};

FIG.dualcost=function(st){
  let ln=3,ld=2;const f=v=>'10'+['⁰','¹','²','³','⁴','⁵','⁶','⁷'][Math.round(v)]||'';
  slider(st,'Number of data points '+K('N'),1,6,1,ln,v=>big(Math.pow(10,v)),v=>{ln=v;draw()});slider(st,'Number of features '+K('d'),1,7,1,ld,v=>big(Math.pow(10,v)),v=>{ld=v;draw()});
  const p=Plot(st,{W:600,H:190,m:[14,10,14,42],xr:[0,22],yr:[0,2],label:'Cost of the two formulas'});p.axes([0,3,6,9,12,15,18,21],null,'number of operations (order of magnitude)',null,v=>v?'10'+String(v).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join(''):'1');
  const B=[[C.yellow,1.5,'formula in the weights: d × d matrix'],[C.blue,0.55,'formula in the data: N × N matrix']].map(a=>{const r=S('rect',{x:p.sx(0),y:p.sy(a[1])-4,height:26,fill:a[0]},p.g),t=S('text',{x:p.sx(0)+4,y:p.sy(a[1])-11,class:'tag'},p.top);t.textContent=a[2];return r}),res=out(st);res.style.minHeight='1.7em';
  function draw(){const N=Math.pow(10,ln),d=Math.pow(10,ld),c=[Math.log10(d**3+N*d*d),Math.log10(N**3+d*N*N)];B.forEach((r,i)=>r.setAttribute('width',p.sx(c[i])-p.sx(0)));
    const df=Math.abs(c[0]-c[1]);res.innerHTML=df<0.05?'The two formulas cost more or less the same.':`The formula ${c[0]<c[1]?'in the weights':'in the data'} is cheaper: about ${big(Math.pow(10,Math.round(df)))} times fewer operations.`}
  draw();
};

FIG.ktrick=function(st){
  let sd=3;btn(st,'New vectors',()=>{sd++;draw()});
  const duo=H('div',{class:'duo'},st),A=H('div',null,duo),B=H('div',null,duo);[A,B].forEach(e=>{e.style.cssText='font-family:Figtree,sans-serif;font-size:.95rem;line-height:1.9;text-align:left;padding:.4rem .6rem;border:1px solid #333;border-radius:8px'});
  const v3=a=>'('+a.map(x=>nf(x,0)).join(', ')+')',r2=Math.SQRT2,phi=a=>[a[0]*a[0],a[1]*a[1],a[2]*a[2],r2*a[0]*a[1],r2*a[0]*a[2],r2*a[1]*a[2]];
  function draw(){const r=rng(sd*17),gen=()=>[0,1,2].map(()=>{let v=0;while(!v)v=Math.round(r()*6-3);return v}),x=gen(),z=gen(),px=phi(x),pz=phi(z),s=x[0]*z[0]+x[1]*z[1]+x[2]*z[2],V=px.reduce((a,v,i)=>a+v*pz[i],0),f6=a=>'['+a.map(v=>nf(v,Number.isInteger(v)?0:2)).join(', ')+']';
    const head=`${K('\\Xv='+v3(x).replace(/−/g,'-'))} &nbsp; ${K("\\Xv'="+v3(z).replace(/−/g,'-'))}`;
    A.innerHTML=`<b>Long way: going through the six features</b><br>${head}<br>${K('\\Ph(\\Xv)')} = ${f6(px)}<br>${K("\\Ph(\\Xv')")} = ${f6(pz)}<br>dot product, six terms: <b style="color:${C.yellow}">${nf(V,0)}</b>`;
    B.innerHTML=`<b>Shortcut: the kernel</b><br>${head}<br>${K("\\Xv^\\top\\Xv'")} = ${x.map((v,i)=>'('+nf(v,0)+')·('+nf(z[i],0)+')').join(' + ')} = ${nf(s,0)}<br>squared: <b style="color:${C.yellow}">${nf(s*s,0)}</b>`}
  draw();
};

FIG.gram=function(st){
  let lg=0;slider(st,'Parameter '+K('\\Gk'),-1.5,1.5,0.05,lg,v=>nf(Math.pow(10,v),2),v=>{lg=v;draw()});
  const r=rng(93),P=[];for(let i=0;i<6;i++)P.push([-1.2+0.5*r.n(),0.6+0.5*r.n()]);for(let i=0;i<6;i++)P.push([1.2+0.5*r.n(),-0.5+0.5*r.n()]);
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=Plot(dl,{W:420,H:360,m:[10,10,10,10],xr:[-3,3],yr:[-2.5,2.5],label:'Twelve points in two groups'});
  P.forEach((d,i)=>{S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:11,fill:i<6?C.blue:C.orange,stroke:'#000'},p.g);const t=S('text',{x:p.sx(d[0]),y:p.sy(d[1])+4.5,'text-anchor':'middle',style:'fill:#000;font-size:12px;font-weight:700'},p.g);t.textContent=i+1});
  const svg=Svg(dr,420,360,'Kernel matrix of the twelve points'),cs=26,x0=62,y0=30,cells=[];
  for(let i=0;i<12;i++){[[x0+i*cs+cs/2,y0-8,'middle'],[x0-8,y0+i*cs+cs/2+4,'end']].forEach(a=>{const t=S('text',{x:a[0],y:a[1],'text-anchor':a[2],style:`fill:${i<6?C.blue:C.orange};font-size:12px`},svg);t.textContent=i+1});
    for(let j=0;j<12;j++)cells.push(S('rect',{x:x0+j*cs,y:y0+i*cs,width:cs-1.5,height:cs-1.5},svg))}
  cap(dl,'the points, numbered');const cr=cap(dr,'');
  function draw(){const gm=Math.pow(10,lg);for(let i=0;i<12;i++)for(let j=0;j<12;j++){const v=Math.exp(-gm*d2(P[i],P[j]));cells[i*12+j].setAttribute('fill',`rgb(${Math.round(24+231*v)},${Math.round(24+231*v)},${Math.round(24-10*v)})`)}
    cr.innerHTML=`kernel matrix: yellow = 1 (identical), dark = 0`}
  draw();
};

FIG.ktrio=function(st){
  const tri=H('div',{class:'trio'},st);
  [['Linear kernel',(a,b)=>dot(a,b),K("\\Xv^\\top\\Xv'")],['Polynomial kernel, degree 2',(a,b)=>dot(a,b)**2,K("(\\Xv^\\top\\Xv')^2")],['RBF kernel',(a,b)=>Math.exp(-d2(a,b)),K("e^{-\\lVert\\Xv-\\Xv'\\rVert^2}")]].forEach(o=>{const d=H('div',null,tri),p=Plot(d,{W:230,H:230,m:[4,4,4,4],xr:[-2.7,2.7],yr:[-2.7,2.7],label:o[0]});
    const s=ksvm(RING,o[1],10);heatClass(p,s.f,90);let e=0;RING.forEach(q=>{const w=s.f(q)*q[2]<0;if(w)e++;ring(p.g,p.sx(q[0]),p.sy(q[1]),col(q[2]),w,4)});
    cap(d,`<b>${o[0]}</b><br>${o[2]}<br>errors: ${e} out of ${RING.length}`)});
};

const MOON=(function(){const r=rng(95),a=[];for(let i=0;i<30;i++){const t=Math.PI*(i+r())/30;a.push([1.5*Math.cos(t)-0.75+0.24*r.n(),1.5*Math.sin(t)-0.45+0.24*r.n(),1]);a.push([0.75-1.5*Math.cos(t)+0.24*r.n(),0.45-1.5*Math.sin(t)+0.24*r.n(),-1])}return a})();
FIG.rbfsvm=function(st){
  let lg=0,ll=-2;
  slider(st,'Kernel parameter '+K('\\Gk'),-1.5,2,0.05,lg,v=>nf(Math.pow(10,v),2),v=>{lg=v;draw()});slider(st,'Regularization '+K('\\Rl'),-4,0,0.1,ll,v=>nf(Math.pow(10,v),4),v=>{ll=v;draw()});
  const p=Plot(st,{W:600,H:412,m:[34,10,10,42],xr:[-3.4,3.4],yr:[-2.2,2.2],label:'SVM with RBF kernel on two half-moons'});p.axes([-2,0,2],[-2,0,2],'feature x₁','feature x₂');
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const gm=Math.pow(10,lg),s=ksvm(MOON,(a,b)=>Math.exp(-gm*d2(a,b)),1/(Math.pow(10,ll)*MOON.length));heatClass(p,s.f,130);let e=0;
    MOON.forEach(q=>{const w=s.f(q)*q[2]<0;if(w)e++;ring(g,p.sx(q[0]),p.sy(q[1]),col(q[2]),w,4.6)});
    res.innerHTML=`Errors on the training data: ${e} out of 60. Support vectors: ${s.nsv}.`}
  draw();
};

function solve(A,b){const n=b.length,Mx=A.map((r,i)=>r.concat([b[i]]));for(let c=0;c<n;c++){let pv=c;for(let r=c+1;r<n;r++)if(Math.abs(Mx[r][c])>Math.abs(Mx[pv][c]))pv=r;[Mx[c],Mx[pv]]=[Mx[pv],Mx[c]];
    for(let r=c+1;r<n;r++){const f=Mx[r][c]/Mx[c][c];for(let k=c;k<=n;k++)Mx[r][k]-=f*Mx[c][k]}}const x=new Array(n);for(let i=n-1;i>=0;i--){let s=Mx[i][n];for(let k=i+1;k<n;k++)s-=Mx[i][k]*x[k];x[i]=s/Mx[i][i]}return x}
FIG.kridge=function(st){
  let lg=0;slider(st,'Kernel parameter '+K('\\Gk'),-1,1.5,0.05,lg,v=>nf(Math.pow(10,v),2),v=>{lg=v;draw()});
  const r=rng(97),xs=[],ys=[];for(let i=0;i<9;i++){const x=0.4+5.2*(i+0.2+0.6*r())/9;xs.push(x);ys.push(1.2*Math.sin(1.25*x)+0.12*r.n())}
  legend(st,[['#fff','data','dot'],[C.blue,'contribution of each data point'],[C.yellow,'prediction (sum)']]);
  const p=Plot(st,{W:600,H:340,m:[40,10,12,42],xr:[0,6],yr:[-2.2,2.2],label:'Ridge with RBF kernel in one dimension'});p.axes([0,1,2,3,4,5,6],[-2,-1,0,1,2],'x','y');S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#555'},p.bg);
  const gb=S('g',null,p.g),sm=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.8},p.g);xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(ys[i]),r:5,fill:'#fff',stroke:'#000'},p.g));const res=out(st);res.style.minHeight='1.7em';
  function draw(){gb.textContent='';const gm=Math.pow(10,lg),kf=(a,b)=>Math.exp(-gm*(a-b)**2),A=xs.map((a,i)=>xs.map((b,j)=>kf(a,b)+(i===j?0.02*9:0))),al=solve(A,ys);
    al.forEach((a,i)=>S('path',{d:p.curve(x=>a*kf(xs[i],x),0,6,240),fill:'none',stroke:C.blue,'stroke-width':1.2,opacity:.75},gb));sm.setAttribute('d',p.curve(x=>al.reduce((s,a,i)=>s+a*kf(xs[i],x),0),0,6,400));
    res.innerHTML=gm>6?'Narrow bells: the prediction touches the data and returns to zero in between.':gm<0.25?'Very wide bells: the contributions overlap a lot and the curve is almost rigid.':'Bells of intermediate width: the sum follows the data smoothly.'}
  draw();
};

FIG.mercer=function(st){
  let sd=1;btn(st,'New points and new numbers',()=>{sd++;draw()});
  const tri=H('div',{class:'trio'},st),PP=[['RBF kernel',K("e^{-\\lVert\\Xv-\\Xv'\\rVert^2}"),(a,b)=>Math.exp(-d2(a,b))],['Polynomial kernel',K("(\\Xv^\\top\\Xv')^2"),(a,b)=>dot(a,b)**2],['Candidate',K("-\\lVert\\Xv-\\Xv'\\rVert^2"),(a,b)=>-d2(a,b)]].map(o=>{const d=H('div',null,tri),p=Plot(d,{W:230,H:150,m:[6,6,6,22],xr:[-1.1,1.1],yr:[0,1],label:o[0]});p.axes([0],null);
    S('rect',{x:p.ax,y:p.ay,width:p.sx(0)-p.ax,height:p.ah,fill:'rgba(252,98,85,.14)'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#888'},p.bg);return {o,p,g:S('g',null,p.g),c:cap(d,'')}});
  function draw(){const r=rng(sd*31+5),X=Array.from({length:7},()=>[3*r()-1.5,3*r()-1.5]),Cs=Array.from({length:300},()=>X.map(()=>r.n())),J=Cs.map(()=>r());
    PP.forEach(e=>{e.g.textContent='';const Km=X.map(a=>X.map(b=>e.o[2](a,b))),v=Cs.map(c=>{let s=0;for(let i=0;i<7;i++)for(let j=0;j<7;j++)s+=c[i]*c[j]*Km[i][j];return s}),mx=Math.max(...v.map(Math.abs)),neg=v.filter(x=>x<-1e-9).length;
      v.forEach((x,i)=>S('circle',{cx:e.p.sx(x/mx),cy:e.p.sy(0.08+0.84*J[i]),r:2.6,fill:x<0?C.red:C.green,opacity:.85},e.g));
      e.c.innerHTML=`<b>${e.o[0]}</b><br>${e.o[1]}<br>${neg?`<span style="color:${C.red}">${neg} negative values: not a kernel</span>`:'no negative values'}`})}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,Svg,arrow,cap,ring,CC,pct}=M;
const lg2=x=>Math.log(x)/Math.LN2;
const ent=ps=>ps.reduce((s,p)=>s+(p>0?p*lg2(1/p):0),0),ent2=(a,b)=>a+b?ent([a/(a+b),b/(a+b)]):0;
const ez=t=>t*t*(3-2*t);

/* ---------- l'idea di un albero: i punti scendono e si separano ---------- */
FIG.treeidea=function(st){
  const W=600,Hh=380,svg=Svg(st,W,Hh,'A decision tree separates the data into purer and purer groups');
  const NB={r:[300,50,200,62],a:[150,180,150,62],b:[450,180,150,62],aa:[70,318,110,50],ab:[215,318,90,50],ba:[385,318,90,50],bb:[530,318,120,50]};
  [['r','a'],['r','b'],['a','aa'],['a','ab'],['b','ba'],['b','bb']].forEach(e=>{const p=NB[e[0]],q=NB[e[1]];S('line',{x1:p[0],y1:p[1]+p[3]/2,x2:q[0],y2:q[1]-q[3]/2,stroke:'#666','stroke-width':1.5},svg)});
  Object.keys(NB).forEach(k=>{const b=NB[k];S('rect',{x:b[0]-b[2]/2,y:b[1]-b[3]/2,width:b[2],height:b[3],rx:9,fill:'#0c0c0c',stroke:k.length===2?'#fff':'#999','stroke-width':1.5},svg)});
  const lab=(x,y,t,an)=>{const e=S('text',{x,y,'text-anchor':an||'middle',class:'tag'},svg);e.textContent=t;return e};
  lab(410,44,'root: all the data','start');const l1=lab(16,120,'a question splits them','start'),l1b=lab(16,138,'into two child nodes','start'),l2=lab(300,366,'leaves: here the prediction is read');
  const paths=[];[['a','aa',1,5],['a','ab',1,1],['a','ab',0,2],['b','ba',1,2],['b','bb',0,6]].forEach(q=>{for(let i=0;i<q[3];i++)paths.push({p:['r',q[0],q[1]],c:q[2]})});
  const slot=(k,i,n)=>{const b=NB[k],cols=Math.min(n,k==='r'?8:k.length===1?4:3),rows=Math.ceil(n/cols),c=i%cols,r=Math.floor(i/cols);return [b[0]+(c-(cols-1)/2)*19,b[1]+(r-(rows-1)/2)*19]};
  const cnt={},idx=paths.map(()=>[]);[0,1,2].forEach(l=>{paths.forEach((d,i)=>{const k=d.p[l];cnt[k]=cnt[k]||0;idx[i][l]=cnt[k]++})});
  const dots=paths.map(d=>S('circle',{r:7,fill:CC[d.c],stroke:'#000'},svg)),res=out(st);
  player(st,100,8,pos=>{const t1=ez(clamp((pos-10)/30,0,1)),t2=ez(clamp((pos-55)/30,0,1));
    paths.forEach((d,i)=>{const a=slot(d.p[0],idx[i][0],cnt[d.p[0]]),b=slot(d.p[1],idx[i][1],cnt[d.p[1]]),c=slot(d.p[2],idx[i][2],cnt[d.p[2]]),x=a[0]+(b[0]-a[0])*t1+(c[0]-b[0])*t2,y=a[1]+(b[1]-a[1])*t1+(c[1]-b[1])*t2;dots[i].setAttribute('cx',x);dots[i].setAttribute('cy',y)});
    l1.setAttribute('opacity',t1);l1b.setAttribute('opacity',t1);l2.setAttribute('opacity',t2);
    res.innerHTML=pos<10?'In the root the two classes are mixed: 8 orange and 8 blue.':pos<55?'After the first question each child is less mixed than the root: 6 against 2 on the left, 2 against 6 on the right.':'After the second question three leaves out of four contain a single class.'});
};

/* ---------- contenuto informativo ---------- */
FIG.surprise=function(st){
  let lp=-1;slider(st,'Probability of the event '+K('p'),-3.3,0,0.01,lp,v=>{const p=Math.pow(10,v);return p<0.01?nf(p,4):nf(p,3)},v=>{lp=v;draw()});
  const p=Plot(st,{W:600,H:320,m:[40,10,14,42],xr:[0,1],yr:[0,11.5],label:'Information content as a function of the probability'});p.axes([0,0.25,0.5,0.75,1],[0,2,4,6,8,10],'probability p of the event','bit');
  S('path',{d:p.curve(x=>lg2(1/x),0.0004,1,900),fill:'none',stroke:C.pink,'stroke-width':2.8},p.g);
  [[0.5,'heads with one coin: 1 bit',12,4],[1/6,'a 6 with a die: 2.6 bits',12,4],[1/52,'one specific card from a deck of 52: 5.7 bits',12,4]].forEach(a=>{S('circle',{cx:p.sx(a[0]),cy:p.sy(lg2(1/a[0])),r:4.5,fill:'#fff',stroke:'#000'},p.g);const t=S('text',{x:p.sx(a[0])+a[2],y:p.sy(lg2(1/a[0]))+a[3],class:'tag'},p.top);t.textContent=a[1]});
  const dot=S('circle',{r:7,fill:C.yellow,stroke:'#000','stroke-width':1.5},p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){const q=Math.pow(10,lp);dot.setAttribute('cx',p.sx(q));dot.setAttribute('cy',p.sy(lg2(1/q)));
    res.innerHTML=`An event with probability ${nf(q,q<0.01?4:3)} (one in ${big(1/q)}) carries ${K('\\log_2\\frac1p='+kn(lg2(1/q),2))} bits.`}
  draw();
};

const LET='abcdefghijklmnopqrstuvwxyz␣',LP=[.0575,.0128,.0263,.0285,.0913,.0173,.0133,.0313,.0599,.0006,.0084,.0335,.0235,.0596,.0689,.0192,.0008,.0508,.0567,.0706,.0334,.0069,.0119,.0073,.0164,.0007,.1928];
FIG.letters=function(st){
  let sel=4;slider(st,'Letter',0,26,1,sel,v=>'"'+(v===26?'space':LET[v])+'"',v=>{sel=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo);
  const mk=(d,yr,yt,label)=>{const p=Plot(d,{W:420,H:300,m:[42,10,8,30],xr:[-0.7,26.7],yr,label});p.axes(null,yt);LET.split('').forEach((c,i)=>{const t=S('text',{x:p.sx(i),y:p.ay+p.ah+16,'text-anchor':'middle',style:'font-size:11px'},p.axg);t.textContent=c});return p};
  const p=mk(dl,[0,0.2],[0,0.05,0.1,0.15,0.2],'Probability of the letters'),q=mk(dr,[0,11],[0,2,4,6,8,10],'Information content of the letters');
  const b1=LP.map((v,i)=>S('rect',{x:p.sx(i)-5,width:10,y:p.sy(v),height:p.sy(0)-p.sy(v)},p.g)),b2=LP.map((v,i)=>S('rect',{x:q.sx(i)-5,width:10,y:q.sy(lg2(1/v)),height:q.sy(0)-q.sy(lg2(1/v))},q.g));
  const Hh=ent(LP);S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(Hh),y2:q.sy(Hh),stroke:'#fff','stroke-dasharray':'5 4','stroke-width':1.5},q.g);
  cap(dl,'<b>how frequent</b> each letter is');cap(dr,'<b>how many bits</b> each letter carries<br>dashed line: the weighted mean, '+nf(Hh,1)+' bits');
  const res=out(st);res.style.minHeight='1.7em';
  function draw(){b1.forEach((b,i)=>b.setAttribute('fill',i===sel?C.yellow:C.blue));b2.forEach((b,i)=>b.setAttribute('fill',i===sel?C.yellow:C.pink));
    res.innerHTML=`"${sel===26?'space':LET[sel]}": probability ${pct(LP[sel],2)}, information content ${K('\\log_2\\frac{1}{'+kn(LP[sel],4)+'}='+kn(lg2(1/LP[sel]),1))} bits.`}
  draw();
};

FIG.coin=function(st){
  let pv=0.5;slider(st,'Probability of heads '+K('p'),0,1,0.01,pv,v=>nf(v,2),v=>{pv=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo);
  const p=Plot(dl,{W:420,H:300,m:[40,10,12,42],xr:[0,1],yr:[0,1.08],label:'Entropy of a coin'});p.axes([0,0.25,0.5,0.75,1],[0,0.5,1],'probability of heads','entropy (bits)');
  S('path',{d:p.curve(x=>ent([x,1-x]),0,1,300),fill:'none',stroke:C.pink,'stroke-width':2.8},p.g);const dot=S('circle',{r:7,fill:C.yellow,stroke:'#000','stroke-width':1.5},p.g),ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#777','stroke-dasharray':'3 4'},p.bg);
  const svg=Svg(dr,420,300,'Forty simulated tosses'),cells=[];for(let i=0;i<40;i++)cells.push([S('circle',{cx:50+(i%8)*46,cy:46+Math.floor(i/8)*52,r:17,stroke:'#000'},svg),S('text',{x:50+(i%8)*46,y:52+Math.floor(i/8)*52,'text-anchor':'middle',style:'font-size:15px;font-weight:700;fill:#000'},svg)]);
  const U=(function(){const r=rng(104);return Array.from({length:40},()=>r())})();cap(dl,'<b>entropy</b> as p varies');const cr=cap(dr,''),res=out(st);res.style.minHeight='1.7em';
  function draw(){const h=ent([pv,1-pv]);dot.setAttribute('cx',p.sx(pv));dot.setAttribute('cy',p.sy(h));ln.setAttribute('x1',p.sx(pv));ln.setAttribute('x2',p.sx(pv));let nt=0;
    cells.forEach((c,i)=>{const t=U[i]<pv;if(t)nt++;c[0].setAttribute('fill',t?C.yellow:C.lg);c[1].textContent=window.__ML.COIN[t?0:1]});cr.innerHTML=`<b>forty tosses</b> of this coin: ${nt} heads, ${40-nt} tails`;
    res.innerHTML=`Entropy: <b>${nf(h,2)} bits</b>. `+(h>0.97?'The tosses are as unpredictable as possible.':h<0.3?'Almost always the same face: little surprise on average.':'One face comes up more often: you guess right more than one time in two.')}
  draw();
};

/* ---------- information gain su una tabellina ---------- */
FIG.igtable=function(st){
  const D=[[1,1,1],[1,0,1],[1,1,1],[1,0,1],[0,1,1],[0,0,0]],W=600,Hh=346,svg=Svg(st,W,Hh,'Table of six examples and information gain of the two features'),TF=v=>v?'T':'F',col=y=>y?C.green:C.red;
  const T=(x,y,t,o)=>{const e=S('text',Object.assign({x,y,'text-anchor':'middle',style:'font-size:15px;fill:#ddd'},o||{}),svg);e.innerHTML=t;return e};
  ['X₁','X₂','Y'].forEach((h,j)=>T(40+j*44,26,h,{style:'font-size:15px;fill:#fff;font-weight:700'}));
  const yc=D.map((d,i)=>{[0,1].forEach(j=>{S('rect',{x:20+j*44,y:38+i*36,width:40,height:32,fill:'#161616',stroke:'#444'},svg);T(40+j*44,59+i*36,TF(d[j]))});
    const r=S('rect',{x:108,y:38+i*36,width:40,height:32,stroke:'#fff','stroke-width':1.2,style:'cursor:pointer',tabindex:0,role:'button','aria-label':'Change the answer of row '+(i+1)},svg),t=T(128,59+i*36,'',{style:'font-size:15px;fill:#000;font-weight:700;pointer-events:none'});
    const flip=()=>{d[2]=1-d[2];draw()};r.addEventListener('click',flip);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});return [r,t]});
  {const e=S('text',{x:20,y:278,class:'tag'},svg);e.textContent='click on a Y';const e2=S('text',{x:20,y:296,class:'tag'},svg);e2.textContent='to change it'}
  const g=S('g',null,svg),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';yc.forEach((c,i)=>{c[0].setAttribute('fill',col(D[i][2]));c[1].textContent=TF(D[i][2])});const n1=D.filter(d=>d[2]).length,HY=ent2(n1,6-n1),IG=[];
    [0,1].forEach(j=>{const x0=190+j*208,e=(t,o)=>{const el=S('text',Object.assign({x:x0+95,'text-anchor':'middle',style:'font-size:14.5px;fill:#ddd'},o),g);el.innerHTML=t;return el};
      e(`Splitting on X${'₁₂'[j]}`,{y:26,style:'font-size:15px;fill:#fff;font-weight:700'});let hc=0;
      [1,0].forEach((v,k)=>{const rows=D.filter(d=>d[j]===v),a=rows.filter(d=>d[2]).length,h=ent2(a,rows.length-a),y0=42+k*120;hc+=rows.length/6*h;
        S('rect',{x:x0,y:y0,width:190,height:106,rx:8,fill:'#0e0e0e',stroke:'#555'},g);e(`X${'₁₂'[j]} = ${TF(v)} · ${rows.length} rows out of 6`,{y:y0+22});
        rows.forEach((d,i)=>S('rect',{x:x0+95-rows.length*13+i*26,y:y0+34,width:22,height:22,fill:col(d[2])},g));e(rows.length?`entropy ${nf(h,2)} bits`:'no rows',{y:y0+84})});
      IG.push(HY-hc);e(`weighted mean entropy: ${nf(hc,2)}`,{y:302});e(`information gain: <tspan style="fill:${C.yellow};font-weight:700">${nf(HY-hc,2)} bits</tspan>`,{y:330,style:'font-size:16px;fill:#fff'})});
    res.innerHTML=`Entropy of Y before splitting: ${nf(HY,2)} bits. `+(Math.abs(IG[0]-IG[1])<1e-9?'The two features give the same gain.':`It is better to split on ${K('X_'+(IG[0]>IG[1]?1:2))}.`)}
  draw();
};

/* ---------- l'esempio delle forme ---------- */
FIG.shapes=function(st){
  const E=[['Red','Square','Large',1,'#FC6255'],['Blue','Square','Large',1,'#58C4DD'],['Red','Circle','Large',1,'#FC6255'],['Red','Circle','Small',0,'#FC6255'],['Green','Square','Small',0,'#83C167'],['Green','Square','Large',0,'#83C167']];
  const shp=(g,x,y,e)=>{const s=e[2]==='Large'?15:8;if(e[1]==='Square')S('rect',{x:x-s,y:y-s,width:2*s,height:2*s,fill:e[4]},g);else S('circle',{cx:x,cy:y,r:s,fill:e[4]},g);const t=S('text',{x,y:y+34,'text-anchor':'middle',style:'font-size:17px;fill:#fff;font-weight:700'},g);t.textContent=e[3]?'+':'−'};
  const top=Svg(st,600,84,'The six examples with their class');E.forEach((e,i)=>shp(top,60+i*96,28,e));cap(st,'the six examples: below each one its class');
  const tri=H('div',{class:'trio'},st);
  [['Colour',0],['Shape',1],['Size',2]].forEach(f=>{const d=H('div',null,tri),svg=Svg(d,230,290,'Split on '+f[0]),vals=[...new Set(E.map(e=>e[f[1]]))];let hc=0,y=4;
    vals.forEach(v=>{const rows=E.filter(e=>e[f[1]]===v),a=rows.filter(e=>e[3]).length,h=ent2(a,rows.length-a);hc+=rows.length/6*h;const hh=vals.length===3?88:136,oy=vals.length===3?0:22;
      S('rect',{x:4,y,width:222,height:hh,rx:8,fill:'#0e0e0e',stroke:'#555'},svg);rows.forEach((e,i)=>shp(svg,116-(rows.length-1)*24+i*48,y+22+oy,e));
      const t2=S('text',{x:116,y:y+hh-9,'text-anchor':'middle',style:'font-size:12.5px;fill:#bbb'},svg);t2.textContent=v+': entropy '+nf(h,2)+' bits';y+=hh+8});
    cap(d,`<b>${f[0]}</b><br>weighted mean entropy ${nf(hc,2)}<br>information gain <b style="color:${C.yellow}">${nf(1-hc,2)} bits</b>`)});
};

/* ---------- dati in due dimensioni e costruzione greedy ---------- */
const lab2=(x,y)=>((x>0.55&&y>0.42)||(x<0.3&&y<0.36))?1:0;
function gen2(n,seed,noise){const r=rng(seed),a=[];for(let i=0;i<n;i++){const x=r(),y=r();let c=lab2(x,y);if(r()<noise)c=1-c;a.push([x,y,c])}return a}
const TR=gen2(130,101,0.1),TE=gen2(600,102,0.1);
function best(P,feats){const n=P.length,n1=P.reduce((s,d)=>s+d[2],0),H0=ent2(n1,n-n1);let b=null;
  feats.forEach(f=>{const s=P.slice().sort((a,c)=>a[f]-c[f]);let l1=0;for(let i=1;i<n;i++){l1+=s[i-1][2];if(s[i][f]===s[i-1][f])continue;const g=H0-(i/n*ent2(l1,i-l1)+(n-i)/n*ent2(n1-l1,n-i-(n1-l1)));if(!b||g>b.g+1e-12)b={f,v:(s[i][f]+s[i-1][f])/2,g}}});return b}
function grow(P,maxD,opt,d){d=d||0;opt=opt||{};const n1=P.reduce((s,q)=>s+q[2],0),leaf={leaf:1,c:n1*2>=P.length?1:0,n:P.length,n1};
  if(d>=maxD||n1===0||n1===P.length||P.length<2)return leaf;const feats=opt.r?[opt.r()<0.5?0:1]:[0,1],b=best(P,feats);if(!b||b.g<=1e-9)return leaf;
  return {f:b.f,v:b.v,n:P.length,n1,l:grow(P.filter(q=>q[b.f]<b.v),maxD,opt,d+1),r:grow(P.filter(q=>q[b.f]>=b.v),maxD,opt,d+1)}}
const pred=(t,x)=>{while(!t.leaf)t=x[t.f]<t.v?t.l:t.r;return t.c},errOf=(t,P)=>P.reduce((s,q)=>s+(pred(t,q)!==q[2]?1:0),0)/P.length;
function boxes(t,b,o){if(t.leaf){o.push([b,t.c]);return}const l=b.slice(),r=b.slice();if(t.f===0){l[1]=t.v;r[0]=t.v}else{l[3]=t.v;r[2]=t.v}boxes(t.l,l,o);boxes(t.r,r,o)}
function sq(host,W,label){const p=Plot(host,{W,H:W-10,m:[34,10,10,42],xr:[0,1],yr:[0,1],label});p.axes([0,0.5,1],[0,0.5,1],'feature x₁','feature x₂');return p}

FIG.sweep=function(st){
  const P=(function(){const r=rng(107),a=[];for(let i=0;i<40;i++){const x=(i+r())/40;let c=x>0.58?1:0;if(r()<0.13)c=1-c;a.push([x,0,c])}return a})(),xs=P.map(d=>d[0]).sort((a,b)=>a-b),cand=[];for(let i=1;i<xs.length;i++)cand.push((xs[i]+xs[i-1])/2);
  const n=P.length,n1=P.reduce((s,d)=>s+d[2],0),H0=ent2(n1,n-n1),ig=v=>{const L=P.filter(d=>d[0]<v),l1=L.reduce((s,d)=>s+d[2],0);return [H0-(L.length/n*ent2(l1,L.length-l1)+(n-L.length)/n*ent2(n1-l1,n-L.length-(n1-l1))),L.length,l1]};
  let v=0.3;slider(st,'Threshold '+K('v')+' on feature '+K('\\Xs_1'),0.02,0.98,0.005,v,x=>nf(x,2),x=>{v=x;draw()});
  const p=Plot(st,{W:600,H:84,m:[40,8,12,8],xr:[0,1],yr:[0,1],label:'Forty points along feature x1'}),q=Plot(st,{W:600,H:240,m:[40,10,12,42],xr:[0,1],yr:[0,0.8],label:'Information gain for each candidate threshold'});
  q.axes([0,0.25,0.5,0.75,1],[0,0.2,0.4,0.6,0.8],'threshold v on feature x₁','information gain (bits)');
  const jj=rng(5);P.forEach(d=>ring(p.g,p.sx(d[0]),p.sy(d[2]?0.7:0.3)+(jj()-.5)*14,CC[d[2]],false,4.6));
  let bi=0;const gs=cand.map(c=>ig(c)[0]);gs.forEach((g,i)=>{if(g>gs[bi])bi=i});
  S('path',{d:q.poly(cand.map((c,i)=>[c,gs[i]])),fill:'none',stroke:C.pink,'stroke-width':1.3,opacity:.6},q.g);cand.forEach((c,i)=>S('circle',{cx:q.sx(c),cy:q.sy(gs[i]),r:i===bi?6:3.2,fill:i===bi?'#fff':C.pink,stroke:'#000'},q.g));
  const zl=S('rect',{y:p.ay,height:p.ah,x:p.ax,fill:'rgba(255,255,255,.09)'},p.bg),l1=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':2},p.g),l2=S('line',{y1:q.ay,y2:q.ay+q.ah,stroke:'#fff','stroke-width':1.5,'stroke-dasharray':'5 4'},q.g),dot=S('circle',{r:6,fill:C.yellow,stroke:'#000'},q.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){const X=p.sx(v),r=ig(v);zl.setAttribute('width',X-p.ax);[l1,l2].forEach(l=>{l.setAttribute('x1',X);l.setAttribute('x2',X)});dot.setAttribute('cx',X);dot.setAttribute('cy',q.sy(r[0]));
    res.innerHTML=`To the left of ${K('v='+kn(v,2))}: ${r[1]} points (${r[2]} orange). To the right: ${n-r[1]} points (${n1-r[2]} orange).<br>Information gain: <b>${nf(r[0],3)} bits</b>. The maximum, ${nf(gs[bi],3)}, is reached with ${K('v='+kn(cand[bi],2))} (white point).`}
  draw();
};

FIG.rects=function(st){
  let dp=1;slider(st,'Maximum depth of the tree',0,6,1,dp,v=>v,v=>{dp=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=sq(dl,420,'The feature space divided into rectangles'),gb=S('g',null,p.bg),gp=S('g',null,p.g);
  TR.forEach(d=>ring(gp,p.sx(d[0]),p.sy(d[1]),CC[d[2]],false,4));const svg=Svg(dr,420,410,'The corresponding tree'),g=S('g',null,svg);
  cap(dl,'<b>the feature space</b>: the colour of each region is the predicted class');const cr=cap(dr,''),res=out(st);res.style.minHeight='1.7em';
  function draw(){gb.textContent='';g.textContent='';const t=grow(TR,dp),bx=[];boxes(t,[0,1,0,1],bx);
    bx.forEach(b=>S('rect',{x:p.sx(b[0][0]),y:p.sy(b[0][3]),width:p.sx(b[0][1])-p.sx(b[0][0]),height:p.sy(b[0][2])-p.sy(b[0][3]),fill:b[1]?'rgba(255,134,47,.28)':'rgba(88,196,221,.24)',stroke:'#000','stroke-width':1},gb));
    let li=0;const nl=bx.length,pos=(nd,d)=>{if(nd.leaf){nd.x=24+(nl>1?li*(372/(nl-1)):186);li++;nd.y=34+d*56;return}pos(nd.l,d+1);pos(nd.r,d+1);nd.x=(nd.l.x+nd.r.x)/2;nd.y=34+d*56};pos(t,0);
    const drawN=(nd,d)=>{if(!nd.leaf){[nd.l,nd.r].forEach(c=>{S('line',{x1:nd.x,y1:nd.y,x2:c.x,y2:c.y,stroke:'#777','stroke-width':1.3},g);drawN(c,d+1)});
        if(d<2){const w=112;S('rect',{x:nd.x-w/2,y:nd.y-14,width:w,height:28,rx:14,fill:'#000',stroke:'#fff','stroke-width':1.4},g);const tx=S('text',{x:nd.x,y:nd.y+5,'text-anchor':'middle',style:'font-size:15.5px;fill:#fff'},g);tx.textContent=`x${'₁₂'[nd.f]} < ${nf(nd.v,2)} ?`}
        else S('circle',{cx:nd.x,cy:nd.y,r:5,fill:'#000',stroke:'#fff','stroke-width':1.4},g)}
      else{const s=nl>20?4.5:7;S('rect',{x:nd.x-s,y:nd.y-s,width:2*s,height:2*s,fill:CC[nd.c],stroke:'#000'},g)}};drawN(t,0);
    cr.innerHTML=`<b>the tree</b>: "yes" on the left, "no" on the right; ${nl} ${nl===1?'leaf':'leaves'}`;
    res.innerHTML=`Error on the 130 training points: ${pct(errOf(t,TR),1)}. Error on 600 new points: ${pct(errOf(t,TE),1)}.`}
  draw();
};

FIG.depthU=function(st){
  legend(st,[[C.lg,'training error'],[C.red,'test error']]);
  const p=Plot(st,{W:600,H:300,m:[44,10,12,42],xr:[0,12],yr:[0,0.5],label:'Training and test error as the depth grows'});p.axes([0,2,4,6,8,10,12],[0,0.1,0.2,0.3,0.4,0.5],'maximum depth of the tree',null,null,v=>Math.round(v*100)+'%');
  const R=[];for(let d=0;d<=12;d++){const t=grow(TR,d);R.push([errOf(t,TR),errOf(t,TE)])}let bi=0;R.forEach((r,i)=>{if(r[1]<R[bi][1])bi=i});
  [[0,C.lg,2],[1,C.red,2.8]].forEach(a=>{S('path',{d:p.poly(R.map((r,i)=>[i,r[a[0]]])),fill:'none',stroke:a[1],'stroke-width':a[2]},p.g);R.forEach((r,i)=>S('circle',{cx:p.sx(i),cy:p.sy(r[a[0]]),r:3.5,fill:a[1]},p.g))});
  const X=p.sx(bi),Y=p.sy(R[bi][1]);S('path',{d:`M${X-7} ${Y-7}L${X+7} ${Y+7}M${X-7} ${Y+7}L${X+7} ${Y-7}`,stroke:'#fff','stroke-width':2.5},p.g);
  const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`The test error is lowest at depth ${bi} (${pct(R[bi][1],1)}); the full tree reaches ${pct(R[12][0],1)} on training but ${pct(R[12][1],1)} on test.`;
};

FIG.forest=function(st){
  const NT=60,r=rng(1010),trees=[];for(let k=0;k<NT;k++){const bs=Array.from({length:TR.length},()=>TR[Math.floor(r()*TR.length)]);trees.push(grow(bs,12,{r}))}
  const single=grow(TR,12);let n=1;slider(st,'Number of trees in the forest',1,NT,1,n,v=>v,v=>{n=v;draw()});
  const duo=H('div',{class:'duo'},st),PP=[0,1].map(k=>{const d=H('div',null,duo),p=sq(d,420,k?'Vote of the forest':'A single deep tree'),g=S('g',null,p.g);TR.forEach(q=>ring(g,p.sx(q[0]),p.sy(q[1]),CC[q[2]],false,3.4));return {p,c:cap(d,''),cv:document.createElement('canvas')}});
  const paint=(o,f)=>{const nx=96,cv=o.cv;cv.width=nx;cv.height=nx;const c=cv.getContext('2d'),im=c.createImageData(nx,nx);for(let j=0;j<nx;j++)for(let i=0;i<nx;i++){const v=f([(i+.5)/nx,1-(j+.5)/nx]),a=Math.abs(v-.5)*2,q=v>=.5?[255,134,47]:[88,196,221],k=4*(j*nx+i);im.data[k]=12+q[0]*a*.42;im.data[k+1]=12+q[1]*a*.42;im.data[k+2]=12+q[2]*a*.42;im.data[k+3]=255}c.putImageData(im,0,0);o.p.image(cv)};
  paint(PP[0],x=>pred(single,x));PP[0].c.innerHTML=`<b>a single deep tree</b><br>error on new points: ${pct(errOf(single,TE),1)}`;const res=out(st);res.style.minHeight='1.7em';
  function draw(){const f=x=>{let s=0;for(let k=0;k<n;k++)s+=pred(trees[k],x);return s/n},e=TE.reduce((s,q)=>s+((f(q)>=.5?1:0)!==q[2]?1:0),0)/TE.length;paint(PP[1],f);
    PP[1].c.innerHTML=`<b>forest of ${n} ${n===1?'tree':'trees'}</b>: the majority votes<br>error on new points: ${pct(e,1)}`;res.innerHTML='The more intense colour marks regions where the trees agree more.'}
  draw();
};
M.tree={grow,pred,errOf,ent,ent2,lg2};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,Svg,arrow,cap,ring,CC,pct,hline}=M;
const ez=t=>t*t*(3-2*t),FC=['#FFFF00','#FF862F'];/* limoni, arance */

/* ---------- limoni e arance ---------- */
function fruit(n,seed,noisy){const r=rng(seed),a=[];for(let i=0;i<n;i++){const w=7.7+0.55*r.n();a.push([w,w-0.4+0.35*r.n(),1])}for(let i=0;i<n;i++){const w=5.8+0.45*r.n();a.push([w,w+2.2+0.5*r.n(),0])}
  if(noisy)noisy.forEach(q=>a.push(q));return a.map(d=>[clamp(d[0],4.3,9.7),clamp(d[1],4.3,9.7),d[2]])}
const FR=fruit(20,111,[[7.9,7.4,0]]);
function knnVote(P,x,y,k){const d=P.map((q,i)=>[(q[0]-x)**2+(q[1]-y)**2,i]).sort((a,b)=>a[0]-b[0]);let s=0;for(let i=0;i<k;i++)s+=P[d[i][1]][2];return [s*2>k?1:0,d[0][1]]}

FIG.voronoi=function(st){
  let k=1;slider(st,'Number of neighbours '+K('\\Kk'),1,9,2,k,v=>v,v=>{k=v;draw()});
  legend(st,[[FC[0],'lemons','dot'],[FC[1],'oranges','dot']]);
  const p=Plot(st,{W:470,H:462,m:[40,10,10,42],xr:[4,10],yr:[4,10],label:'Decision regions of the k-NN classifier'});p.axes([4,6,8,10],[4,6,8,10],'width (cm)','height (cm)');
  const nx=150,cv=document.createElement('canvas');cv.width=nx;cv.height=nx;const ctx=cv.getContext('2d'),im=ctx.createImageData(nx,nx),g=S('g',null,p.g);
  FR.forEach((d,i)=>{S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:i===FR.length-1?7:5,fill:FC[d[2]],stroke:i===FR.length-1?'#fff':'#000','stroke-width':i===FR.length-1?2.2:1},g)});
  const res=out(st);res.style.minHeight='3.4em';
  function draw(){const V=[],N=[];for(let j=0;j<nx;j++)for(let i=0;i<nx;i++){const r=knnVote(FR,4+(i+.5)/nx*6,10-(j+.5)/nx*6,k);V.push(r[0]);N.push(r[1])}
    for(let j=0;j<nx;j++)for(let i=0;i<nx;i++){const q=j*nx+i,c=V[q]?[255,134,47]:[255,255,0],a=V[q]?0.30:0.17;let e=0;
      if(i<nx-1&&j<nx-1){if(V[q]!==V[q+1]||V[q]!==V[q+nx])e=2;else if(k===1&&(N[q]!==N[q+1]||N[q]!==N[q+nx]))e=1}
      const b=e===2?[255,255,255,1]:e===1?[c[0],c[1],c[2],a*0.45]:[c[0],c[1],c[2],a];im.data[4*q]=10+b[0]*b[3]*.9;im.data[4*q+1]=10+b[1]*b[3]*.9;im.data[4*q+2]=10+b[2]*b[3]*.9;im.data[4*q+3]=255}
    ctx.putImageData(im,0,0);p.image(cv);
    res.innerHTML=k===1?'With a single neighbour each training point rules a cell (dark borders). The atypical lemon, with the white border, carves out a yellow island among the oranges.':`With ${k} neighbours voting, the atypical lemon is outvoted: the island disappears and the boundary (white line) smooths out.`}
  draw();
};

FIG.kchoice=function(st){
  const gen=(n,seed)=>{const r=rng(seed),a=[];for(let i=0;i<n;i++){const x=4+6*r(),y=4+6*r();let c=y<7+1.3*Math.sin(1.4*x)?1:0;if(r()<0.12)c=1-c;a.push([x,y,c])}return a},tr=gen(160,112),va=gen(500,113),KS=[];for(let k=1;k<=121;k+=4)KS.push(k);
  const err=(P,k)=>P.reduce((s,q)=>s+(knnVote(tr,q[0],q[1],k)[0]!==q[2]?1:0),0)/P.length,R=KS.map(k=>[err(tr,k),err(va,k)]);let bi=0;R.forEach((r,i)=>{if(r[1]<R[bi][1])bi=i});
  legend(st,[[C.lg,'training error'],[C.red,'validation error']]);
  const p=Plot(st,{W:600,H:300,m:[44,10,12,42],xr:[0,123],yr:[0,0.4],label:'Training and validation error as K varies'});p.axes([1,21,41,61,81,101,121],[0,0.1,0.2,0.3,0.4],'number of neighbours K',null,null,v=>Math.round(v*100)+'%');
  [[0,C.lg,2],[1,C.red,2.8]].forEach(a=>S('path',{d:p.poly(R.map((r,i)=>[KS[i],r[a[0]]])),fill:'none',stroke:a[1],'stroke-width':a[2]},p.g));
  const X=p.sx(KS[bi]),Y=p.sy(R[bi][1]);S('path',{d:`M${X-7} ${Y-7}L${X+7} ${Y+7}M${X-7} ${Y+7}L${X+7} ${Y-7}`,stroke:'#fff','stroke-width':2.5},p.g);
  const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`On these data the validation error is lowest with ${K('\\Kk='+KS[bi])} (${pct(R[bi][1],1)}). With ${K('\\Kk=1')} the training error is zero, but the validation error is ${pct(R[0][1],1)}.`;
};

FIG.curse=function(st){
  const DS=[1,2,3,5,10,20,50,100,200,500,1000],r=rng(115),R=DS.map(d=>{const ds=[];for(let i=0;i<200;i++){let s=0;for(let j=0;j<d;j++){const u=r()-r();s+=u*u}ds.push(Math.sqrt(s))}ds.sort((a,b)=>a-b);return ds});
  let di=1;slider(st,'Number of features '+K('d'),0,DS.length-1,1,di,v=>big(DS[v]),v=>{di=v;draw()});
  const p=Plot(st,{W:600,H:86,m:[14,8,70,26],xr:[0,1],yr:[0,1],label:'Distances of the two hundred points from the reference point'});p.axes([0,0.5,1],null,null,null,v=>v===0?'0':v===1?'the farthest':'halfway');
  const q=Plot(st,{W:600,H:230,m:[44,10,34,42],xr:[0,3],yr:[0,1.05],label:'Ratio between the distance of the nearest and of the farthest'});q.axes([0,1,2,3],[0,0.5,1],'number of features d','distance of the nearest ÷ distance of the farthest',v=>big(Math.pow(10,v)));
  S('path',{d:q.poly(DS.map((d,i)=>[Math.log10(d),R[i][0]/R[i][199]])),fill:'none',stroke:C.pink,'stroke-width':2.6},q.g);
  const g=S('g',null,p.g),dot=S('circle',{r:6.5,fill:C.yellow,stroke:'#000'},q.g),res=out(st);res.style.minHeight='1.7em';const J=Array.from({length:200},()=>r());
  function draw(){g.textContent='';const ds=R[di],mx=ds[199];ds.forEach((v,i)=>S('circle',{cx:p.sx(v/mx),cy:p.sy(0.15+0.7*J[i]),r:3,fill:i===0?'#fff':C.blue,opacity:i===0?1:.75},g));
    dot.setAttribute('cx',q.sx(Math.log10(DS[di])));dot.setAttribute('cy',q.sy(ds[0]/mx));res.innerHTML=`With ${big(DS[di])} features the nearest point (white) is at ${pct(ds[0]/mx)} of the distance of the farthest.`}
  draw();
};

FIG.mnisterr=function(st){
  const D=[['linear classifier',12.0,0],['2-layer neural network, 300 hidden units',4.7,0],['k-NN, Euclidean distance',5.0,1],['k-NN on deskewed images',2.4,1],['k-NN with "tangent" distance',1.1,1],['SVM with polynomial kernel of degree 4',1.1,0],['LeNet-5 convolutional network',0.8,0]];
  const W=600,rh=40,svg=Svg(st,W,D.length*rh+34,'Test error on MNIST for different methods');
  D.forEach((d,i)=>{const y=8+i*rh,w=d[1]/12*330;const t=S('text',{x:8,y:y+13,class:'tag'},svg);t.textContent=d[0];S('rect',{x:8,y:y+19,width:w,height:13,fill:d[2]?C.yellow:C.lg},svg);const v=S('text',{x:16+w,y:y+31,style:'font-size:14px;fill:#fff'},svg);v.textContent=nf(d[1],1)+'%'});
  const t=S('text',{x:8,y:D.length*rh+26,class:'tag'},svg);t.textContent='error on the test set (shorter is better); in yellow the k-NN variants';
};

/* ---------- il neurone ---------- */
FIG.allornone=function(st){
  let s=0.35;const th=0.6;slider(st,'Intensity of the stimulus',0,1,0.01,s,v=>nf(v,2),v=>{s=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo);
  const p=Plot(dl,{W:420,H:250,m:[20,10,20,12],xr:[0,1],yr:[0,1.05],label:'Stimulus and threshold'});S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.ay+p.ah,y2:p.ay+p.ah,stroke:'#555'},p.axg);
  const bar=S('rect',{x:p.sx(0.38),width:p.sx(0.62)-p.sx(0.38),fill:C.blue},p.g);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(th),y2:p.sy(th),stroke:'#fff','stroke-dasharray':'6 4','stroke-width':1.6},p.g);const tl=S('text',{x:p.ax+6,y:p.sy(th)-7,class:'tag'},p.top);tl.textContent='threshold';
  const q=Plot(dr,{W:420,H:250,m:[20,10,20,12],xr:[0,1],yr:[-0.1,1.2],label:'Response of the neuron'});S('line',{x1:q.ax,x2:q.ax+q.aw,y1:q.sy(0),y2:q.sy(0),stroke:'#555'},q.axg);
  const tr=S('path',{fill:'none',stroke:C.green,'stroke-width':2.6},q.g);cap(dl,'<b>stimulus</b> reaching the neuron');const cr=cap(dr,'');
  function draw(){bar.setAttribute('y',p.sy(s));bar.setAttribute('height',p.sy(0)-p.sy(s));const on=s>=th;bar.setAttribute('fill',on?C.orange:C.blue);
    tr.setAttribute('d',q.curve(x=>on?[0.2,0.5,0.8].reduce((a,c)=>a+Math.exp(-(((x-c)/0.018)**2)),0):0,0,1,600));cr.innerHTML=on?'<b>response</b>: full-amplitude spikes':'<b>response</b>: none'}
  draw();
};

FIG.neuron=function(st){
  const x=[1,0.5,0.8],w=[0.8,-1.2,0.6],b=-0.3;
  x.forEach((v,i)=>slider(st,'Input '+K('\\Xs_'+(i+1)),0,1,0.05,v,u=>nf(u,2),u=>{x[i]=u;draw()}));
  const W=600,Hh=300,svg=Svg(st,W,Hh,'An artificial neuron with three inputs'),g=S('g',null,svg),res=out(st);res.style.minHeight='1.7em';
  const T=(xx,y,t,o)=>{const e=S('text',Object.assign({x:xx,y,'text-anchor':'middle',style:'font-size:15px;fill:#fff'},o||{}),g);e.textContent=t;return e};
  function draw(){g.textContent='';const ys=[60,150,240],cx=330,cy=150;let a=b;
    x.forEach((v,i)=>{const pr=w[i]*v;a+=pr;S('line',{x1:92,y1:ys[i],x2:cx-52,y2:cy+(ys[i]-cy)*0.3,stroke:w[i]>0?C.yellow:C.red,'stroke-width':1.2+7*Math.abs(pr),opacity:.85},g);
      S('circle',{cx:70,cy:ys[i],r:22,fill:'#000',stroke:C.blue,'stroke-width':2},g);T(70,ys[i]+5,nf(v,2),{style:`font-size:15px;fill:${C.blue}`});
      T(102,ys[i]+(i===2?40:-30),`× ${nf(w[i],1)} = ${nf(pr,2)}`,{style:'font-size:14px;fill:#ddd','text-anchor':'start'})});
    S('circle',{cx,cy,r:52,fill:'#000',stroke:'#fff','stroke-width':2.4},g);T(cx,cy-14,'sum + b',{class:'tag',style:''});T(cx,cy+12,nf(a,2),{style:'font-size:20px;fill:#fff;font-weight:700'});T(cx,cy+92,`b = ${nf(b,1)}`,{class:'tag',style:''});S('line',{x1:cx,y1:cy+78,x2:cx,y2:cy+54,stroke:'#999'},g);
    const on=a>0;arrow(g,cx+54,cy,cx+150,cy,on?C.green:'#666',on?4:2);S('circle',{cx:cx+186,cy,r:30,fill:on?C.green:'#000',stroke:C.green,'stroke-width':2},g);T(cx+186,cy+7,on?'1':'0',{style:`font-size:22px;font-weight:700;fill:${on?'#000':C.green}`});T(cx+186,cy+56,'output',{class:'tag',style:''});
    res.innerHTML=`${K('a='+x.map((v,i)=>'('+kn(w[i],1)+')('+kn(v,2)+')').join('+')+kn(b,1)+'='+kn(a,2))}: ${on?'exceeds zero, the neuron fires.':'does not exceed zero, the neuron stays off.'}`}
  draw();
};

/* ---------- XOR: nessuna retta ---------- */
FIG.xor=function(st){
  let th=45,off=0.7;const P=[[0,0,-1],[1,1,-1],[0,1,1],[1,0,1]];
  slider(st,'Rotation of the line',0,360,1,th,v=>v+'°',v=>{th=v;draw()});slider(st,'Shift of the line',-1.5,1.5,0.02,off,v=>nf(v,2),v=>{off=v;draw()});
  const p=Plot(st,{W:470,H:462,m:[40,10,10,42],xr:[-0.7,1.7],yr:[-0.7,1.7],label:'The four XOR points and a line'});p.axes([0,1],[0,1],'input x₁','input x₂');
  const zone=S('path',{fill:'rgba(255,134,47,.14)'},p.bg),ln=S('path',{fill:'none',stroke:'#fff','stroke-width':2.2},p.g),g=S('g',null,p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const w=[Math.cos(th*Math.PI/180),Math.sin(th*Math.PI/180)],q=hline(p,w,-off,0),u=q[2];ln.setAttribute('d',p.poly([q[0],q[1]]));
    zone.setAttribute('d',p.poly([q[0],q[1],[q[1][0]+u[0]*20,q[1][1]+u[1]*20],[q[0][0]+u[0]*20,q[0][1]+u[1]*20]])+'Z');let e=0;
    P.forEach(d=>{const bad=(w[0]*d[0]+w[1]*d[1]-off>0?1:-1)!==d[2];if(bad)e++;ring(g,p.sx(d[0]),p.sy(d[1]),d[2]>0?C.orange:C.blue,bad,13);const t=S('text',{x:p.sx(d[0]),y:p.sy(d[1])+6,'text-anchor':'middle',style:'font-size:17px;font-weight:700;fill:#000'},g);t.textContent=d[2]>0?'1':'0'});
    res.innerHTML=`Points on the wrong side: <b>${e}</b> out of 4. With one line we never get below 1.`}
  draw();
};

/* ---------- l'esempio di apprendimento delle slide ---------- */
FIG.plearn=function(st){
  const eta=0.2,SEQ=[[1,1,1],[2,-2,-1],[-1,-1.5,-1],[-2,-1,-1],[-2,1,1],[1.5,-0.5,1]],ALL=[[-2,1,1],[1,1,1],[1.5,-0.5,1],[-2,-1,-1],[-1,-1.5,-1],[2,-2,-1]];
  const ST=[];{let w=[0,1,0.5];SEQ.forEach(x=>{const s=w[0]+w[1]*x[0]+w[2]*x[1],ok=(s>0?1:-1)===x[2],nw=ok?w.slice():[w[0]+eta*x[2],w[1]+eta*x[2]*x[0],w[2]+eta*x[2]*x[1]];ST.push({x,w:w.slice(),nw,s,ok});w=nw});ST.push({fin:1,w:w.slice(),nw:w.slice()})}
  const p=Plot(st,{W:600,H:462,m:[34,10,10,42],xr:[-3.2,3.2],yr:[-2.42,2.42],label:'The perceptron learns to separate six points'});p.axes([-2,-1,0,1,2],[-2,-1,0,1,2],'input x₁','input x₂');
  legend(st,[[C.orange,'class +1','dot'],[C.blue,'class −1','dot'],[C.yellow,'weight vector (w₁, w₂)']]);
  const zone=S('path',{fill:'rgba(255,134,47,.12)'},p.bg),ln=S('path',{fill:'none',stroke:'#fff','stroke-width':2.2},p.g),ga=S('g',null,p.g),g=S('g',null,p.g),res=out(st),PER=18;
  const f2=v=>nf(v,1),vec=w=>'('+w.map(f2).join(', ')+')';
  player(st,ST.length*PER,8,pos=>{const k=Math.min(ST.length-1,Math.floor(pos/PER)),fr=pos/PER-k,s=ST[k],t=s.fin||s.ok?0:ez(clamp((fr-0.45)/0.45,0,1)),w=s.w.map((v,i)=>v+(s.nw[i]-v)*t);
    g.textContent='';ga.textContent='';const q=hline(p,[w[1],w[2]],w[0],0),u=q[2];ln.setAttribute('d',p.poly([q[0],q[1]]));zone.setAttribute('d',p.poly([q[0],q[1],[q[1][0]+u[0]*20,q[1][1]+u[1]*20],[q[0][0]+u[0]*20,q[0][1]+u[1]*20]])+'Z');
    arrow(ga,p.sx(q[3][0]),p.sy(q[3][1]),p.sx(q[3][0]+w[1]),p.sy(q[3][1]+w[2]),C.yellow,3);
    if(!s.fin){const a=clamp(fr/0.2,0,1);S('circle',{cx:p.sx(s.x[0]),cy:p.sy(s.x[1]),r:16,fill:'none',stroke:s.ok?C.green:C.red,'stroke-width':3,opacity:a},g)}
    ALL.forEach(d=>ring(g,p.sx(d[0]),p.sy(d[1]),d[2]>0?C.orange:C.blue,false,7));
    res.innerHTML=s.fin?`Final weights ${K('\\Wv='+vec(s.w).replace(/−/g,'-').replace(/,/g,',\\,'))}: all six points are on the right side. The algorithm stops.`:
      `Step ${k+1}: point (${f2(s.x[0])}, ${f2(s.x[1])}) of class ${s.x[2]>0?'+1':'−1'}. Score ${nf(s.s,2)}: `+(s.ok?'<b style="color:#83C167">correct</b>, the weights do not change.':`<b style="color:#FC6255">wrong</b>.<br>New weights: ${vec(s.w)} ${s.x[2]>0?'+':'−'} 0.2 · (1, ${f2(s.x[0])}, ${f2(s.x[1])}) = <b>${vec(s.nw)}</b>`)});
};

/* ---------- teorema di convergenza ---------- */
FIG.pbound=function(st){
  const ws=[Math.cos(0.5),Math.sin(0.5)],r=rng(118),BASE=[];for(let i=0;i<40;i++){const y=i<20?1:-1;BASE.push([Math.abs(r.n())*0.7,2.6*(r()-0.5),y])}
  const mk=gap=>BASE.map(b=>{const a=(gap/2+b[0])*b[2];return [a*ws[0]-b[1]*ws[1],a*ws[1]+b[1]*ws[0],b[2]]});
  const run=P=>{let w=[0,0],k=0;for(let ep=0;ep<3000;ep++){let ch=0;P.forEach(d=>{const s=w[0]*d[0]+w[1]*d[1];if((s>=0?1:-1)!==d[2]){w=[w[0]+d[2]*d[0],w[1]+d[2]*d[1]];k++;ch=1}});if(!ch)break}return [w,k]};
  const stat=gap=>{const P=mk(gap),R=Math.max(...P.map(d=>Math.hypot(d[0],d[1]))),gm=Math.min(...P.map(d=>d[2]*(ws[0]*d[0]+ws[1]*d[1]))),o=run(P);return {P,R,gm,w:o[0],k:o[1],bd:R*R/(gm*gm)}};
  let gap=0.3;slider(st,'Distance between the two classes',0.04,1.5,0.01,gap,v=>nf(v,2),v=>{gap=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=Plot(dl,{W:420,H:330,m:[10,10,10,10],xr:[-4.2,4.2],yr:[-3.2,3.2],label:'Two separable classes and the line found'}),g=S('g',null,p.g);
  const GS=[];for(let x=0.04;x<=1.501;x+=0.02)GS.push(x);const CU=GS.map(x=>stat(x));
  const q=Plot(dr,{W:420,H:330,m:[62,10,12,42],xr:[0,1.5],yr:[0,5],label:'Mistakes made and theoretical bound'});q.axes([0,0.5,1,1.5],[0,1,2,3,4,5],'distance between the classes',null,null,v=>big(Math.pow(10,v)));
  S('path',{d:q.poly(CU.map((c,i)=>[GS[i],Math.log10(c.bd)])),fill:'none',stroke:C.pink,'stroke-width':2.4},q.g);S('path',{d:q.poly(CU.map((c,i)=>[GS[i],Math.log10(Math.max(1,c.k))])),fill:'none',stroke:C.yellow,'stroke-width':2.4},q.g);
  const l2=S('line',{y1:q.ay,y2:q.ay+q.ah,stroke:'#fff','stroke-dasharray':'5 4'},q.g);cap(dl,'<b>the data</b> and the line found by the perceptron');cap(dr,`<b style="color:${C.yellow}">mistakes made</b> and <b style="color:${C.pink}">bound ${K('R^2/\\gamma^2')}</b> (logarithmic scale)`);
  const res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';const s=stat(gap),ql=hline(p,s.w,0,0);S('path',{d:p.poly([ql[0],ql[1]]),fill:'none',stroke:'#fff','stroke-width':2.2},g);S('circle',{cx:p.sx(0),cy:p.sy(0),r:p.sx(s.R)-p.sx(0),fill:'none',stroke:'#666','stroke-dasharray':'4 4'},g);
    s.P.forEach(d=>ring(g,p.sx(d[0]),p.sy(d[1]),d[2]>0?C.orange:C.blue,false,4.2));l2.setAttribute('x1',q.sx(gap));l2.setAttribute('x2',q.sx(gap));
    res.innerHTML=`${K('R='+kn(s.R,2))} (dashed circle), ${K('\\gamma='+kn(s.gm,2))}: at most ${big(Math.floor(s.bd))} mistakes. The perceptron made <b>${s.k}</b>.`}
  draw();
};
/* ---------- motivi traslati: nessun classificatore lineare ---------- */
FIG.shiftpat=function(st){
  const A=[0,1,2,5],B=[0,1,4,5],N=16;let sh=3;slider(st,'Shift',0,15,1,sh,v=>v+' cells',v=>{sh=v;draw()});
  const W=600,Hh=250,svg=Svg(st,W,Hh,'Two shifted patterns and the average of their shifts'),g=S('g',null,svg),cw=30,x0=96;
  const row=(y,vals,lab,col)=>{const t=S('text',{x:x0-12,y:y+20,'text-anchor':'end',style:`font-size:15px;fill:${col||'#fff'}`},g);t.textContent=lab;vals.forEach((v,i)=>{const c=Math.round(20+235*v);S('rect',{x:x0+i*cw,y,width:cw-3,height:28,fill:`rgb(${c},${c},${c})`,stroke:'#555'},g)})};
  function draw(){g.textContent='';const pat=P=>Array.from({length:N},(_,i)=>P.includes(((i-sh)%N+N)%N)?1:0);
    row(14,pat(A),'pattern A',C.orange);row(58,pat(B),'pattern B',C.blue);const t=S('text',{x:x0,y:128,class:'tag'},g);t.textContent='average over all 16 shifts (each cell is ¼):';
    row(142,new Array(N).fill(0.25),'average of A',C.orange);row(186,new Array(N).fill(0.25),'average of B',C.blue)}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,Svg,proj3,wire,arrow,cap,ring,CC,pct,hline,sig}=M;
const ez=t=>t*t*(3-2*t);
function pick(host,label,items,sel,cb){const c=H('div',{class:'ctl'},host);H('span',{class:'ctl-l'},c,label);return buttons(c,items,sel,cb)}

/* ---------- piccola libreria per reti a strati ---------- */
const ACT={tanh:[Math.tanh,(a,z)=>1-z*z],sig:[sig,(a,z)=>z*(1-z)],relu:[a=>Math.max(0,a),a=>a>0?1:0],lin:[a=>a,()=>1]};
function mk(sizes,seed,scale){const r=rng(seed),W=[],b=[];for(let l=1;l<sizes.length;l++){const s=(scale||1)/Math.sqrt(sizes[l-1]);W.push(Array.from({length:sizes[l]},()=>Array.from({length:sizes[l-1]},()=>s*r.n())));b.push(Array.from({length:sizes[l]},()=>0.1*s*r.n()))}return {sizes,W,b}}
function fwd(net,x,act){const zs=[x],as=[];let z=x;const L=net.W.length;for(let l=0;l<L;l++){const a=net.W[l].map((row,j)=>{let s=net.b[l][j];for(let i=0;i<row.length;i++)s+=row[i]*z[i];return s});as.push(a);z=l<L-1?a.map(ACT[act][0]):a;zs.push(z)}return {as,zs}}
function bwd(net,c,d,act){const L=net.W.length,gW=[],gb=[];for(let l=L-1;l>=0;l--){gW[l]=d.map(dj=>c.zs[l].map(zi=>dj*zi));gb[l]=d;if(l>0){const prev=c.zs[l],nd=new Array(prev.length);for(let i=0;i<prev.length;i++){let s=0;for(let j=0;j<d.length;j++)s+=net.W[l][j][i]*d[j];nd[i]=s*ACT[act][1](c.as[l-1][i],prev[i])}d=nd}}return {gW,gb}}
/* un passo di discesa su un gruppo di esempi; delta(aOut,y) → [delta, loss] */
function step(net,X,Y,act,lr,delta,l2){const L=net.W.length,GW=net.W.map(w=>w.map(r=>r.map(()=>0))),GB=net.b.map(b=>b.map(()=>0));let loss=0;
  for(let n=0;n<X.length;n++){const c=fwd(net,X[n],act),dl=delta(c.as[L-1],Y[n]);loss+=dl[1];const g=bwd(net,c,dl[0],act);for(let l=0;l<L;l++)for(let j=0;j<GW[l].length;j++){GB[l][j]+=g.gb[l][j];const gr=g.gW[l][j],G=GW[l][j];for(let i=0;i<G.length;i++)G[i]+=gr[i]}}
  const k=lr/X.length;for(let l=0;l<L;l++)for(let j=0;j<GW[l].length;j++){net.b[l][j]-=k*GB[l][j];const w=net.W[l][j],G=GW[l][j];for(let i=0;i<w.length;i++)w[i]-=k*G[i]+(l2?lr*l2*w[i]:0)}return loss/X.length}
const dMSE=(a,y)=>{const d=a.map((v,i)=>v-y[i]);return [d,0.5*d.reduce((s,v)=>s+v*v,0)]};
const dBCE=(a,y)=>{const p=sig(a[0]);return [[p-y[0]],-(y[0]*Math.log(p+1e-12)+(1-y[0])*Math.log(1-p+1e-12))]};
const dCE=(a,y)=>{const m=Math.max(...a),e=a.map(v=>Math.exp(v-m)),s=e.reduce((u,v)=>u+v,0),p=e.map(v=>v/s);let l=0;const d=p.map((v,i)=>{if(y[i])l-=Math.log(v+1e-12);return v-y[i]});return [d,l]};
const clone=n=>({sizes:n.sizes,W:n.W.map(w=>w.map(r=>r.slice())),b:n.b.map(b=>b.slice())});
const lerpNet=(A,B,t)=>({sizes:A.sizes,W:A.W.map((w,l)=>w.map((r,j)=>r.map((v,i)=>v+(B.W[l][j][i]-v)*t))),b:A.b.map((b,l)=>b.map((v,j)=>v+(B.b[l][j]-v)*t))});
M.nn={ACT,mk,fwd,bwd,step,dMSE,dBCE,dCE,clone,lerpNet};M.pick=pick;

/* ---------- XOR con uno strato nascosto ---------- */
const XP=[[0,0],[0,1],[1,0],[1,1]],gr=v=>v>0?1:0,xh=x=>[gr(x[0]+x[1]-0.5),gr(x[0]+x[1]-1.5)],xy=h=>gr(h[0]-h[1]-0.5);
FIG.xornet=function(st){
  let sel=1;pick(st,'Choose the input '+K('(\\Xs_1,\\Xs_2)'),['(0, 0)','(0, 1)','(1, 0)','(1, 1)'],sel,i=>{sel=i;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo);
  const p=Plot(dl,{W:420,H:412,m:[36,10,10,42],xr:[-0.6,1.6],yr:[-0.6,1.6],label:'The input plane with the lines of the two hidden neurons'});p.axes([0,1],[0,1],'input x₁','input x₂');
  S('path',{d:p.poly([[-0.6,1.1],[1.1,-0.6],[1.6,-0.1],[1.6,-0.1],[-0.1,1.6],[-0.6,1.6]])+'Z',fill:'rgba(255,134,47,.0)'},p.bg);
  S('path',{d:p.poly([[-0.6,1.1],[1.1,-0.6],[1.6,-0.6],[1.6,-0.1],[-0.1,1.6],[-0.6,1.6]])+'Z',fill:'rgba(255,134,47,.16)'},p.bg);
  [[0.5,C.yellow],[1.5,C.pink]].forEach(a=>S('path',{d:p.poly([[-0.6,a[0]+0.6],[1.6,a[0]-1.6]]),fill:'none',stroke:a[1],'stroke-width':2.2},p.g));
  const gp=S('g',null,p.g),svg=Svg(dr,420,412,'The network that computes XOR'),g=S('g',null,svg);
  cap(dl,`<b>the input plane</b>: yellow line ${K('h_1')}, pink line ${K('h_2')}; in the orange band the output is 1`);cap(dr,'<b>the network</b>: weights on the connections, biases next to the nodes');
  const res=out(st);res.style.minHeight='3.4em';
  const N={x1:[70,120],x2:[70,290],h1:[220,120],h2:[220,290],y:[360,205]},E=[['x1','h1',1],['x2','h1',1],['x1','h2',1],['x2','h2',1],['h1','y',1],['h2','y',-1]];
  function draw(){gp.textContent='';g.textContent='';const x=XP[sel],h=xh(x),y=xy(h),val={x1:x[0],x2:x[1],h1:h[0],h2:h[1],y};
    XP.forEach((q,i)=>{const o=xy(xh(q));if(i===sel)S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:19,fill:'none',stroke:'#fff','stroke-width':2.5},gp);ring(gp,p.sx(q[0]),p.sy(q[1]),o?C.orange:C.blue,false,12);const t=S('text',{x:p.sx(q[0]),y:p.sy(q[1])+5.5,'text-anchor':'middle',style:'font-size:16px;font-weight:700;fill:#000'},gp);t.textContent=o});
    E.forEach((e,k)=>{const a=N[e[0]],b=N[e[1]],on=val[e[0]]===1;S('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:on?(e[2]>0?C.yellow:C.red):'#555','stroke-width':on?3:1.5},g);
      const f=k<4?(k===1||k===2?0.24:0.5):0.5,tx=a[0]+(b[0]-a[0])*f,ty=a[1]+(b[1]-a[1])*f+(k===1?-8:k===2?22:k===5?22:-9);const t=S('text',{x:tx,y:ty,'text-anchor':'middle',style:'font-size:15px;fill:#ddd'},g);t.textContent=e[2]>0?'1':'−1'});
    [['x1','x₁',C.blue,''],['x2','x₂',C.blue,''],['h1','h₁',C.yellow,'−0.5'],['h2','h₂',C.pink,'−1.5'],['y','y',C.green,'−0.5']].forEach(n=>{const q=N[n[0]],v=val[n[0]];S('circle',{cx:q[0],cy:q[1],r:26,fill:v?n[2]:'#000',stroke:n[2],'stroke-width':2.4},g);
      const t=S('text',{x:q[0],y:q[1]+7,'text-anchor':'middle',style:`font-size:20px;font-weight:700;fill:${v?'#000':n[2]}`},g);t.textContent=v;const l=S('text',{x:q[0],y:q[1]-36,'text-anchor':'middle',class:'tag'},g);l.textContent=n[1]+(n[3]?'   bias '+n[3]:'')});
    res.innerHTML=`${K('h_1')}: ${x[0]} + ${x[1]} − 0.5 = ${nf(x[0]+x[1]-0.5,1)} → <b>${h[0]}</b>. &nbsp; ${K('h_2')}: ${x[0]} + ${x[1]} − 1.5 = ${nf(x[0]+x[1]-1.5,1)} → <b>${h[1]}</b>.<br>Output: ${h[0]} − ${h[1]} − 0.5 = ${nf(h[0]-h[1]-0.5,1)} → <b>${y}</b>, which is the XOR of ${x[0]} and ${x[1]}.`}
  draw();
};

FIG.featspace=function(st){
  const p=Plot(st,{W:470,H:462,m:[40,10,10,42],xr:[-0.6,1.6],yr:[-0.6,1.6],label:'The four XOR points move from the input space to that of the hidden units'});
  p.axes([0,1],[0,1]);const ax=S('g',null,p.axg),g=S('g',null,p.g),ln=S('path',{d:p.poly([[-0.6,-1.1],[1.6,1.1]]),fill:'none',stroke:'#fff','stroke-width':2.2},p.g),zn=S('path',{d:p.poly([[-0.1,-0.6],[1.6,1.1],[1.6,-0.6]])+'Z',fill:'rgba(255,134,47,.16)'},p.bg),res=out(st);
  const la=S('text',{x:p.ax+p.aw/2,y:p.H-6,'text-anchor':'middle',class:'tag'},ax),lb=S('text',{x:p.ax+8,y:p.ay+14,class:'tag'},ax);
  const off=[[0,0],[-0.07,0.07],[0.07,-0.07],[0,0]];
  player(st,100,8,pos=>{g.textContent='';const t=ez(clamp((pos-12)/45,0,1)),a=ez(clamp((pos-66)/22,0,1));la.textContent=t<0.5?'input x₁':'hidden unit h₁';lb.textContent=t<0.5?'input x₂':'hidden unit h₂';[la,lb].forEach(e=>e.setAttribute('opacity',Math.abs(t-0.5)*2));
    ln.setAttribute('opacity',a);zn.setAttribute('opacity',a);
    XP.forEach((q,i)=>{const h=xh(q),x=q[0]+(h[0]+off[i][0]*1-q[0])*t,y=q[1]+(h[1]+off[i][1]*1-q[1])*t,o=xy(h);ring(g,p.sx(x),p.sy(y),o?C.orange:C.blue,false,13);const tx=S('text',{x:p.sx(x),y:p.sy(y)+6,'text-anchor':'middle',style:'font-size:16px;font-weight:700;fill:#000'},g);tx.textContent=o});
    res.innerHTML=pos<12?'In the input space the two orange points sit on opposite corners: no line isolates them.':a<=0?'Each point moves to the position given by the two hidden units. The two orange points both end up at (1, 0).':'In the new space a line separates the classes: it is the one computed by the output neuron.'});
};

FIG.mlpdiag=function(st){
  let L=2,U=4;slider(st,'Hidden layers',1,3,1,L,v=>v,v=>{L=v;draw()});slider(st,'Units per hidden layer',2,8,1,U,v=>v,v=>{U=v;draw()});
  const W=600,Hh=330,svg=Svg(st,W,Hh,'Diagram of a multilayer perceptron'),g=S('g',null,svg),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const sz=[3].concat(Array(L).fill(U),[2]),n=sz.length,X=i=>70+i*(460/(n-1)),Y=(k,m)=>150+(k-(m-1)/2)*Math.min(46,250/m);
    for(let l=0;l<n-1;l++)for(let i=0;i<sz[l];i++)for(let j=0;j<sz[l+1];j++)S('line',{x1:X(l),y1:Y(i,sz[l]),x2:X(l+1),y2:Y(j,sz[l+1]),stroke:'#777','stroke-width':.9},g);
    sz.forEach((m,l)=>{for(let k=0;k<m;k++)S('circle',{cx:X(l),cy:Y(k,m),r:12,fill:l===0?C.blue:l===n-1?C.green:C.yellow,stroke:'#000'},g);const t=S('text',{x:X(l),y:316,'text-anchor':'middle',class:'tag'},g);t.textContent=l===0?'input':l===n-1?'output':'hidden '+l});
    let w=0,b=0;const parts=[];for(let l=0;l<n-1;l++){w+=sz[l]*sz[l+1];b+=sz[l+1];parts.push(sz[l+1]+'×'+sz[l])}
    res.innerHTML=`Weight matrices: ${parts.join(', ')} → ${w} weights, plus ${b} biases.<br>In all <b>${w+b} parameters</b> to learn.`}
  draw();
};

FIG.activ=function(st){
  const F=[['Linear',K('y=a'),z=>z],['ReLU',K('y=\\max(0,a)'),z=>Math.max(0,z)],['Soft ReLU',K('y=\\log(1+e^{a})'),z=>Math.log(1+Math.exp(z))],['Step',K('y=1 \\text{ if } a\\gt 0'),z=>z>0?1:0],['Logistic',K('y=\\frac{1}{1+e^{-a}}'),sig],['Hyperbolic tangent',K('y=\\tanh a'),Math.tanh]];
  [0,1].forEach(r=>{const tri=H('div',{class:'trio'},st);if(r)tri.style.marginTop='.6rem';F.slice(r*3,r*3+3).forEach((f,k)=>{const d=H('div',null,tri),p=Plot(d,{W:230,H:150,m:[8,8,8,8],xr:[-4,4],yr:r?[-1.5,1.6]:[-2.2,4.2],label:f[0]});
    S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#555'},p.bg);S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#555'},p.bg);
    if(r===1&&k===0){S('path',{d:`M${p.sx(-4)} ${p.sy(0)}L${p.sx(0)} ${p.sy(0)}M${p.sx(0)} ${p.sy(1)}L${p.sx(4)} ${p.sy(1)}`,fill:'none',stroke:C.yellow,'stroke-width':2.6},p.g)}else S('path',{d:p.curve(f[2],-4,4,200),fill:'none',stroke:C.yellow,'stroke-width':2.6},p.g);
    cap(d,`<b>${f[0]}</b><br>${f[1]}`)})});
};

FIG.linstack=function(st){
  let seed=3;btn(st,'New random weights',()=>{seed++;draw()});
  const duo=H('div',{class:'duo'},st),PP=[['lin','Linear activation'],['relu','ReLU activation']].map(o=>{const d=H('div',null,duo),p=Plot(d,{W:420,H:300,m:[34,10,10,42],xr:[-3,3],yr:[-4,4],label:o[1]});p.axes([-2,0,2],[-4,-2,0,2,4],'input x','output y');
    S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);return {a:o[0],t:o[1],p,c:S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.6},p.g),cp:cap(d,'')}});
  function draw(){const net=mk([1,4,4,1],seed*7+1,1.6);PP.forEach(e=>{const f=x=>fwd(net,[x],e.a).zs[3][0];e.c.setAttribute('d',e.p.curve(f,-3,3,400));
    e.cp.innerHTML=`<b>${e.t}</b><br>${e.a==='lin'?'two hidden layers, but the output is always a line':'the same weights: the output bends'}`})}
  draw();
};

FIG.beta=function(st){
  let lb=0;slider(st,'Factor '+K('\\beta')+' multiplying weights and biases',-0.3,1.5,0.02,lb,v=>nf(Math.pow(10,v),1),v=>{lb=v;draw()});
  const p=Plot(st,{W:600,H:260,m:[40,10,12,42],xr:[-4,4],yr:[-0.08,1.1],label:'The logistic function approaches the step as beta grows'});p.axes([-4,-2,0,2,4],[0,0.5,1],'z');
  S('path',{d:`M${p.sx(-4)} ${p.sy(0)}L${p.sx(0)} ${p.sy(0)}L${p.sx(0)} ${p.sy(1)}L${p.sx(4)} ${p.sy(1)}`,fill:'none',stroke:'#fff','stroke-width':1.4,'stroke-dasharray':'5 4'},p.g);
  const c=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.8},p.g);legend(st,[[C.yellow,'σ(βz)'],['#fff','step']]);
  function draw(){const b=Math.pow(10,lb);c.setAttribute('d',p.curve(z=>sig(b*z),-4,4,500))}
  draw();
};

FIG.univ=function(st){
  let Hn=4;const f=x=>Math.sin(1.5*x)+0.45*Math.sin(4*x)+0.25*x,xs=Array.from({length:240},(_,i)=>-3+6*(i+.5)/240),ys=xs.map(f);
  slider(st,'Units in the hidden layer',1,30,1,Hn,v=>v,v=>{Hn=v;draw()});
  legend(st,[[C.green,'function to approximate','','opacity:.9'],[C.blue,'contribution of each hidden unit'],[C.yellow,'output of the network']]);
  const p=Plot(st,{W:600,H:340,m:[40,10,12,42],xr:[-3,3],yr:[-2.6,2.6],label:'A network with one hidden layer approximates a function'});p.axes([-3,-2,-1,0,1,2,3],[-2,-1,0,1,2],'input x');
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);S('path',{d:p.curve(f,-3,3,400),fill:'none',stroke:C.green,'stroke-width':2,'stroke-dasharray':'6 4'},p.g);
  const gb=S('g',null,p.g),c=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.8},p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){gb.textContent='';const be=Math.max(2,Hn*0.9),cs=Array.from({length:Hn},(_,j)=>-3+6*(j+.5)/Hn),ph=x=>[1].concat(cs.map(cc=>sig(be*(x-cc)))),w=lstsq(xs.map(ph),ys),h=x=>{const v=ph(x);let s=0;for(let j=0;j<v.length;j++)s+=w[j]*v[j];return s};
    cs.forEach((cc,j)=>S('path',{d:p.curve(x=>w[j+1]*sig(be*(x-cc)),-3,3,200),fill:'none',stroke:C.blue,'stroke-width':1,opacity:.55},gb));c.setAttribute('d',p.curve(h,-3,3,400));
    let mx=0;xs.forEach((x,i)=>{mx=Math.max(mx,Math.abs(h(x)-ys[i]))});res.innerHTML=`With ${Hn} hidden units the largest gap between network and function is ${nf(mx,2)}.`}
  draw();
};

/* ---------- backpropagation passo per passo ---------- */
FIG.backprop=function(st){
  const x=[1,0.5],y=1,W1=[[0.5,-0.6],[0.3,0.8]],W2=[0.7,-0.4],eta=0.5;
  const a=W1.map(r=>r[0]*x[0]+r[1]*x[1]),z=a.map(sig),yh=W2[0]*z[0]+W2[1]*z[1],dO=-(y-yh),dH=z.map((v,j)=>v*(1-v)*W2[j]*dO),g2=z.map(v=>dO*v),g1=dH.map(d=>x.map(v=>d*v));
  const nW1=W1.map((r,j)=>r.map((v,i)=>v-eta*g1[j][i])),nW2=W2.map((v,j)=>v-eta*g2[j]),na=nW1.map(r=>r[0]*x[0]+r[1]*x[1]),nyh=nW2[0]*sig(na[0])+nW2[1]*sig(na[1]);
  const W=600,Hh=350,svg=Svg(st,W,Hh,'Backpropagation on a two-two-one network'),g=S('g',null,svg),res=out(st);
  const N={x0:[80,105],x1:[80,245],h0:[300,105],h1:[300,245],o:[520,175]},f3=v=>nf(v,3),f2=v=>nf(v,2);
  const T=(xx,yy,t,o)=>{const e=S('text',Object.assign({x:xx,y:yy,'text-anchor':'middle',style:'font-size:14.5px;fill:#fff'},o||{}),g);e.textContent=t;return e};
  const PER=22,NS=7;
  player(st,NS*PER,8,pos=>{g.textContent='';const k=Math.min(NS-1,Math.floor(pos/PER)),fr=clamp((pos/PER-k)/0.35,0,1),al=s=>k>s?1:k===s?fr:0;
    const edge=(A,B,lab,gl,nl,dy,fpos)=>{const p=N[A],q=N[B];S('line',{x1:p[0]+36,y1:p[1],x2:q[0]-42,y2:q[1],stroke:'#777','stroke-width':1.4},g);
      if(al(1)>0&&al(3)<1&&k<3)S('line',{x1:p[0]+34,y1:p[1],x2:p[0]+34+(q[0]-p[0]-68)*al(B==='o'?2:1),y2:p[1]+(q[1]-p[1])*al(B==='o'?2:1),stroke:C.blue,'stroke-width':3,opacity:.8},g);
      if(k>=3&&k<5&&(B==='o'?al(3)>0:al(4)>0)){const t=B==='o'?al(3):al(4);S('line',{x1:q[0]-34,y1:q[1],x2:q[0]-34-(q[0]-p[0]-68)*t,y2:q[1]-(q[1]-p[1])*t,stroke:C.pink,'stroke-width':3,opacity:.8},g)}
      const tx=p[0]+34+(q[0]-p[0]-68)*fpos,ty=p[1]+(q[1]-p[1])*fpos+dy;
      if(k<5)T(tx,ty,'w = '+f2(lab),{style:`font-size:14px;fill:${C.yellow}`});else if(k===5){T(tx,ty,'w = '+f2(lab),{style:`font-size:14px;fill:${C.yellow}`,opacity:1-0.6*fr});T(tx,ty+17,'∂ = '+f3(gl),{style:`font-size:14px;fill:${C.teal};font-weight:700`,opacity:fr})}
      else{T(tx,ty,'w = '+f2(lab+(nl-lab)*fr),{style:`font-size:14px;fill:${C.yellow};font-weight:700`})}};
    edge('x0','h0',W1[0][0],g1[0][0],nW1[0][0],-10,0.5);edge('x1','h0',W1[0][1],g1[0][1],nW1[0][1],-20,0.2);edge('x0','h1',W1[1][0],g1[1][0],nW1[1][0],12,0.2);edge('x1','h1',W1[1][1],g1[1][1],nW1[1][1],22,0.5);
    edge('h0','o',W2[0],g2[0],nW2[0],-12,0.5);edge('h1','o',W2[1],g2[1],nW2[1],24,0.5);
    [['x0',x[0]],['x1',x[1]]].forEach(n=>{const q=N[n[0]];S('circle',{cx:q[0],cy:q[1],r:34,fill:'#000',stroke:C.blue,'stroke-width':2.2},g);T(q[0],q[1]+6,'x = '+nf(n[1],1),{style:`font-size:15px;fill:${C.blue}`})});
    [0,1].forEach(j=>{const q=N['h'+j];S('circle',{cx:q[0],cy:q[1],r:40,fill:'#000',stroke:'#fff','stroke-width':2.2},g);
      T(q[0],q[1]-5,'a = '+f3(a[j]),{opacity:al(1),style:'font-size:13.5px;fill:#fff'});T(q[0],q[1]+14,'z = '+f3(z[j]),{opacity:al(1),style:'font-size:13.5px;fill:#fff;font-weight:700'});
      T(q[0],q[1]+(j?62:-50),'δ = '+f3(dH[j]),{opacity:al(4),style:`font-size:15px;fill:${C.pink};font-weight:700`})});
    {const q=N.o;S('circle',{cx:q[0],cy:q[1],r:40,fill:'#000',stroke:C.green,'stroke-width':2.2},g);T(q[0],q[1]+6,'ŷ = '+f3(k<6?yh:yh+(nyh-yh)*fr),{opacity:al(2),style:`font-size:15px;fill:${C.green};font-weight:700`});
      T(q[0],q[1]-52,'δ = '+f3(dO),{opacity:k<6?al(3):1-fr,style:`font-size:15px;fill:${C.pink};font-weight:700`});T(q[0],q[1]+62,'answer y = 1',{class:'tag',style:''})}
    T(190,24,'layer 1',{class:'tag',style:''});T(410,24,'layer 2',{class:'tag',style:''});
    res.innerHTML=['A small network: two inputs, two hidden units with the logistic function, a linear output. On the connections the starting weights.',
      `<b>Forward, layer 1.</b> Each hidden unit computes the weighted sum ${K('a')} and then ${K('z=\\sigma(a)')}. For the first: ${K('0.5\\cdot1-0.6\\cdot0.5='+kn(a[0],1))}.`,
      `<b>Forward, output.</b> ${K('\\Yh='+kn(W2[0],1)+'\\cdot'+kn(z[0],3)+kn(W2[1],1)+'\\cdot'+kn(z[1],3)+'='+kn(yh,3))}. The cost is ${K('\\tfrac12(1-\\Yh)^2='+kn(0.5*(1-yh)**2,3))}.`,
      `<b>Backward, output.</b> The error signal of the output is ${K('\\delta=-(\\Yy-\\Yh)='+kn(dO,3))}.`,
      `<b>Backward, hidden layer.</b> Each unit receives the ${K('\\delta')} of the output through its weight: ${K("\\delta_j=\\sigma'(a_j)\\,w_j\\,\\delta")}. For the first: ${K(kn(z[0]*(1-z[0]),3)+'\\cdot'+kn(W2[0],1)+'\\cdot('+kn(dO,3)+')='+kn(dH[0],3))}.`,
      `<b>The derivatives.</b> For each weight: ${K('\\delta')} of the node of arrival × value of the node of departure. They are the green numbers.`,
      `<b>One descent step</b> with ${K('\\Et=0.5')}: each weight moves against its derivative. The output goes from ${f3(yh)} to ${f3(nyh)}, closer to 1.`][k]});
};

/* ---------- una rete che impara ---------- */
const BLOB=(function(){const r=rng(121),a=[];[[-1,-1,0],[1,1,0],[-1,1,1],[1,-1,1]].forEach(c=>{for(let i=0;i<16;i++)a.push([c[0]+0.42*r.n(),c[1]+0.42*r.n(),c[2]])});return a})();
function heatP(p,f,nx){const ny=Math.round(nx*p.ah/p.aw),cv=p._cv||(p._cv=document.createElement('canvas'));cv.width=nx;cv.height=ny;const c=cv.getContext('2d'),im=c.createImageData(nx,ny);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const pr=f([p.xr[0]+(i+.5)/nx*(p.xr[1]-p.xr[0]),p.yr[1]-(j+.5)/ny*(p.yr[1]-p.yr[0])]),a=Math.abs(pr-.5)*2,q=pr>.5?[255,134,47]:[88,196,221],k=4*(j*nx+i);im.data[k]=12+q[0]*a*.45;im.data[k+1]=12+q[1]*a*.45;im.data[k+2]=12+q[2]*a*.45;im.data[k+3]=255}c.putImageData(im,0,0);p.image(cv)}
M.heatP=heatP;
FIG.bptrain=function(st){
  const X=BLOB.map(d=>[d[0],d[1]]),Y=BLOB.map(d=>[d[2]]),net=mk([2,4,1],5,1.2),SN=[],LS=[],NF=100,EV=2;
  for(let f=0;f<=NF;f++){SN.push(clone(net));let l=0;BLOB.forEach(d=>{l+=dBCE(fwd(net,[d[0],d[1]],'tanh').as[1],[d[2]])[1]});LS.push(l/BLOB.length);for(let e=0;e<EV;e++)step(net,X,Y,'tanh',0.45,dBCE)}
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=Plot(dl,{W:420,H:330,m:[10,10,10,10],xr:[-2.4,2.4],yr:[-2.0,2.0],label:'Probability predicted by the network during training'}),g=S('g',null,p.g);
  BLOB.forEach(d=>ring(g,p.sx(d[0]),p.sy(d[1]),CC[d[2]],false,4.2));
  const q=Plot(dr,{W:420,H:330,m:[44,10,12,42],xr:[0,NF*EV],yr:[0,0.8],label:'Cost at each step'});q.axes([0,50,100,150,200],[0,0.2,0.4,0.6,0.8],'gradient descent steps');
  const lc=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.4},q.g),dot=S('circle',{r:5.5,fill:C.pink,stroke:'#000'},q.g);cap(dl,'<b>the background</b> is the predicted class at each point');cap(dr,'<b>the cost</b> goes down step after step');const res=out(st);
  player(st,NF,8,tf=>{const t=Math.min(NF-1,Math.floor(tf)),fr=tf-t,nt=lerpNet(SN[t],SN[t+1],fr),l=LS[t]+(LS[t+1]-LS[t])*fr;heatP(p,x=>sig(fwd(nt,x,'tanh').as[1][0]),72);
    const pts=[];for(let i=0;i<=t;i++)pts.push([i*EV,LS[i]]);pts.push([tf*EV,l]);lc.setAttribute('d',q.poly(pts));dot.setAttribute('cx',q.sx(tf*EV));dot.setAttribute('cy',q.sy(l));
    let e=0;BLOB.forEach(d=>{if((fwd(nt,[d[0],d[1]],'tanh').as[1][0]>0?1:0)!==d[2])e++});res.innerHTML=`Step ${Math.round(tf*EV)}: log loss ${nf(l,3)}, points wrong ${e} out of ${BLOB.length}.`});
};

FIG.saddle=function(st){
  const tri=H('div',{class:'trio'},st);
  [['Local minimum',(x,y)=>0.5*(x*x+y*y),0],['Local maximum',(x,y)=>4-0.5*(x*x+y*y),4],['Saddle point',(x,y)=>2+0.5*(x*x-y*y),2]].forEach(o=>{const d=H('div',null,tri),svg=Svg(d,230,200,o[0]),g=S('g',null,svg),P0=proj3(0.6,0.5,115,150,1,[0,0,0]),P=q=>P0([q[0]*34,q[1]*34,q[2]*22]);
    wire(g,P,o[1],[-2,2],[-2,2],8,C.pink,.6);const u=P([0,0,o[2]]);S('circle',{cx:u[0],cy:u[1],r:5.5,fill:'#fff',stroke:'#000'},g);cap(d,`<b>${o[0]}</b>`)});
};

FIG.inits=function(st){
  const r=rng(123),X=[],Y=[];for(let i=0;i<12;i++){const x=-2.5+5*(i+.5)/12;X.push([x]);Y.push([Math.sin(2.2*x)+0.5*Math.cos(0.9*x)])}
  const NR=8,IT=60,EV=25,R=[];for(let s=0;s<NR;s++){const net=mk([1,3,1],200+s*11,2.2),ls=[];for(let i=0;i<=IT;i++){let l=0;X.forEach((x,k)=>{l+=dMSE(fwd(net,x,'tanh').as[1],Y[k])[1]});ls.push(l/X.length);for(let e=0;e<EV;e++)step(net,X,Y,'tanh',0.08,dMSE)}R.push(ls)}
  const fin=R.map(l=>l[IT]),lo=Math.min(...fin),hi=Math.max(...fin);
  const p=Plot(st,{W:600,H:300,m:[48,10,26,42],xr:[0,IT*EV],yr:[0,0.5],label:'Cost during training for eight different initializations'});p.axes([0,500,1000,1500],[0,0.1,0.2,0.3,0.4,0.5],'gradient descent steps');
  R.forEach((ls,s)=>S('path',{d:p.poly(ls.map((l,i)=>[i*EV,l])),fill:'none',stroke:fin[s]<=lo+1e-6?C.yellow:C.lg,'stroke-width':fin[s]<=lo+1e-6?2.8:1.6,opacity:fin[s]<=lo+1e-6?1:.8},p.g));
  const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`Same network, same data, eight random starting points. The final cost ranges from ${nf(lo,3)} (yellow line) to ${nf(hi,3)}.`;
};

FIG.minibatch=function(st){
  const r=rng(125),N=256,D=[];for(let i=0;i<N;i++){const x=2*r()-1;D.push([x,1.4*x+0.5+0.6*r.n()])}
  const cost=(w,b)=>D.reduce((s,d)=>s+0.5*(d[1]-w*d[0]-b)**2,0)/N,MS=[1,4,16,64,256];let mi=0;
  slider(st,'Examples per mini-batch '+K('m'),0,MS.length-1,1,mi,v=>MS[v],v=>{mi=v;draw()});
  legend(st,[[C.yellow,'chosen mini-batch'],[C.lg,'all the data at every step']]);
  const p=Plot(st,{W:600,H:300,m:[48,10,12,42],xr:[0,120],yr:[0.15,0.9],label:'Cost at each update for the chosen mini-batch size'});p.axes([0,20,40,60,80,100,120],[0.2,0.4,0.6,0.8],'number of weight updates');
  const base=S('path',{fill:'none',stroke:C.lg,'stroke-width':1.6,'stroke-dasharray':'5 4'},p.g),c=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.4},p.g),res=out(st);res.style.minHeight='1.7em';
  const run=m=>{const rr=rng(77+m);let w=-1,b=1.6;const ls=[cost(w,b)];for(let t=0;t<120;t++){let gw=0,gb=0;for(let k=0;k<m;k++){const d=m===N?D[k]:D[Math.floor(rr()*N)],e=w*d[0]+b-d[1];gw+=e*d[0];gb+=e}w-=0.25*gw/m;b-=0.25*gb/m;ls.push(cost(w,b))}return ls};
  base.setAttribute('d',p.poly(run(N).map((l,i)=>[i,l])));
  function draw(){const m=MS[mi],ls=run(m);c.setAttribute('d',p.poly(ls.map((l,i)=>[i,l])));res.innerHTML=`Each update uses ${m} ${m===1?'example':'examples'} out of ${N}: 120 updates cost ${big(120*m)} gradients instead of ${big(120*N)}.`}
  draw();
};

FIG.earlystop=function(st){
  const r=rng(127),f=x=>Math.sin(1.6*x),X=[],Y=[],XV=[],YV=[];for(let i=0;i<14;i++){const x=-2.6+5.2*(i+r())/14;X.push([x]);Y.push([f(x)+0.35*r.n()])}for(let i=0;i<80;i++){const x=-2.6+5.2*r();XV.push([x]);YV.push([f(x)+0.35*r.n()])}
  const net=mk([1,24,1],31,2.5),rm=(A,B)=>Math.sqrt(A.reduce((s,x,k)=>s+(fwd(net,x,'tanh').as[1][0]-B[k][0])**2,0)/A.length),NP=90,R=[];let it=0;
  for(let k=0;k<=NP;k++){const tg=Math.round(Math.pow(10,k/NP*4.3));while(it<tg){step(net,X,Y,'tanh',0.05,dMSE);it++}R.push([Math.log10(tg),rm(X,Y),rm(XV,YV)])}
  let bi=0;R.forEach((q,i)=>{if(q[2]<R[bi][2])bi=i});
  legend(st,[[C.lg,'training error'],[C.red,'validation error']]);
  const p=Plot(st,{W:600,H:300,m:[48,10,24,42],xr:[0,4.3],yr:[0,1],label:'Training and validation error during training'});p.axes([0,1,2,3,4],[0,0.25,0.5,0.75,1],'gradient descent steps (logarithmic scale)',null,v=>big(Math.pow(10,v)));
  [[1,C.lg,2],[2,C.red,2.8]].forEach(a=>S('path',{d:p.poly(R.map(q=>[q[0],q[a[0]]])),fill:'none',stroke:a[1],'stroke-width':a[2]},p.g));
  S('line',{x1:p.sx(R[bi][0]),x2:p.sx(R[bi][0]),y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-dasharray':'5 4'},p.g);const t=S('text',{x:p.sx(R[bi][0])-6,y:p.ay+p.ah-10,'text-anchor':'end',class:'tag'},p.top);t.textContent='stop here';
  const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`The validation error is lowest after about ${big(Math.pow(10,R[bi][0]))} steps (${nf(R[bi][2],2)}); going on to ${big(Math.pow(10,4.3))} steps it rises to ${nf(R[NP][2],2)}, while the training error falls to ${nf(R[NP][1],2)}.`;
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,slider,buttons,btn,player,out,legend,Svg,arrow,cap,ring,pct,sig,nn,pick}=M;
const ez=t=>t*t*(3-2*t),KC=[C.blue,C.green,C.orange,C.purple],sm=a=>{const m=Math.max(...a),e=a.map(v=>Math.exp(v-m)),s=e.reduce((u,v)=>u+v,0);return e.map(v=>v/s)};
function barsP(host,W,Hh,n,label,names){const p=Plot(host,{W,H:Hh,m:[36,22,10,28],xr:[0.4,n+0.6],yr:[0,1.05],label});p.axes(null,[0,0.5,1]);(names||[]).forEach((t,k)=>{const e=S('text',{x:p.sx(k+1),y:p.ay+p.ah+19,'text-anchor':'middle'},p.axg);e.textContent=t});return p}

FIG.ovr=function(st){
  const a=[2.5,2.0,-1],nm=['class 1','class 2','class 3'];nm.forEach((n,k)=>slider(st,'Score of '+n,-3,5,0.1,a[k],v=>nf(v,1),v=>{a[k]=v;draw()}));
  const duo=H('div',{class:'duo'},st),PP=[['Three separate sigmoids (one against all)',x=>x.map(sig)],['Softmax',sm]].map(o=>{const d=H('div',null,duo),p=barsP(d,420,270,3,o[0],nm),bs=nm.map((n,k)=>S('rect',{x:p.sx(k+1)-38,width:76,fill:KC[k]},p.g)),ts=nm.map((n,k)=>S('text',{x:p.sx(k+1),'text-anchor':'middle',style:'font-size:15px;fill:#fff'},p.top));return {o,p,bs,ts,c:cap(d,'')}});
  function draw(){PP.forEach(e=>{const v=e.o[1](a),s=v.reduce((u,w)=>u+w,0);v.forEach((x,k)=>{const Y=e.p.sy(x);e.bs[k].setAttribute('y',Y);e.bs[k].setAttribute('height',Math.max(0,e.p.sy(0)-Y));e.ts[k].setAttribute('y',Y-6);e.ts[k].textContent=nf(x,2)});
    e.c.innerHTML=`<b>${e.o[0]}</b><br>sum of the three outputs: <b style="color:${Math.abs(s-1)<1e-6?C.green:C.red}">${nf(s,2)}</b>`})}
  draw();
};

FIG.celoss=function(st){
  const a=[1.2,0.3,2.0,-0.5],p=sm(a),nm=['class 1','class 2','class 3','class 4'];let t=2;
  pick(st,'Choose the true class',nm,t,i=>{t=i;draw()});legend(st,[[C.yellow,'predicted probability p'],[C.green,'target y (one-hot)']]);
  const pl=barsP(st,600,280,4,'Predicted probabilities and target vector',nm),g=S('g',null,pl.top),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';p.forEach((v,k)=>{const x=pl.sx(k+1),y=k===t?1:0;S('rect',{x:x-44,y:pl.sy(v),width:40,height:pl.sy(0)-pl.sy(v),fill:C.yellow,opacity:k===t?1:.45},g);S('rect',{x:x+4,y:pl.sy(y),width:40,height:Math.max(2,pl.sy(0)-pl.sy(y)),fill:C.green,opacity:y?1:.45},g);
      const e=S('text',{x:x-24,y:pl.sy(v)-6,'text-anchor':'middle',style:'font-size:14px;fill:#fff'},g);e.textContent=nf(v,2);const e2=S('text',{x:x+24,y:pl.sy(y)-6,'text-anchor':'middle',style:'font-size:14px;fill:#fff'},g);e2.textContent=y});
    const yv='('+nm.map((n,k)=>k===t?1:0).join(',\\,')+')';res.innerHTML=`Target ${K('\\Yv='+yv)}. Probability given to the true class: ${K('p_'+(t+1)+'='+kn(p[t],2))}.<br>Loss: ${K('-\\log '+kn(p[t],2)+'=')} <b>${nf(-Math.log(p[t]),2)}</b>.`}
  draw();
};

FIG.delta=function(st){
  const eta=0.5,NS=40,ST=[];{let a=[0.3,1.6,-0.4];for(let i=0;i<=NS;i++){const p=sm(a);ST.push({a:a.slice(),p});a=a.map((v,k)=>v-eta*(p[k]-(k===0?1:0)))}}
  legend(st,[['#fff','target'],[C.pink,'direction in which the score moves']]);
  const nm=['class 1 (true)','class 2','class 3'],pl=barsP(st,600,300,3,'The probabilities move towards the target',nm),g=S('g',null,pl.top),res=out(st);
  player(st,NS*2,8,pos=>{g.textContent='';const tf=pos/2,i=Math.min(NS-1,Math.floor(tf)),fr=tf-i,A=ST[i],B=ST[i+1],p=A.p.map((v,k)=>v+(B.p[k]-v)*fr),a=A.a.map((v,k)=>v+(B.a[k]-v)*fr);
    p.forEach((v,k)=>{const x=pl.sx(k+1),y=k===0?1:0;S('rect',{x:x-42,y:pl.sy(v),width:84,height:pl.sy(0)-pl.sy(v),fill:KC[k]},g);S('line',{x1:x-54,x2:x+54,y1:pl.sy(y),y2:pl.sy(y),stroke:'#fff','stroke-width':2.5},g);
      if(Math.abs(v-y)>0.03)arrow(g,x+66,pl.sy(v),x+66,pl.sy(v)+(y>v?-1:1)*Math.min(46,Math.abs(v-y)*110+10),C.pink,2.5);
      const ins=v>0.8,e=S('text',{x,y:ins?pl.sy(v)+22:pl.sy(v)-8,'text-anchor':'middle',style:`font-size:15px;fill:${ins?'#000':'#fff'};font-weight:${ins?700:400}`},g);e.textContent='p = '+nf(v,2);const e2=S('text',{x,y:pl.ay+pl.ah+38,'text-anchor':'middle',class:'tag'},pl.top);});
    res.innerHTML=`Step ${Math.round(tf)}: scores (${a.map(v=>nf(v,2)).join(', ')}), loss ${K('-\\log p_1=')} ${nf(-Math.log(p[0]),2)}.<br>${K('p-y')} = (${p.map((v,k)=>nf(v-(k===0?1:0),2)).join(', ')})`});
};

FIG.outer=function(st){
  const z=[0.9,0.2,0.6,0.0],p=sm([1.0,0.4,-0.2]);let t=1;pick(st,'Choose the true class',['class 1','class 2','class 3'],t,i=>{t=i;draw()});
  const W=600,Hh=300,svg=Svg(st,W,Hh,'Update of the weights of the last layer'),g=S('g',null,svg),res=out(st);res.style.minHeight='1.7em';
  const T=(x,y,s,o)=>{const e=S('text',Object.assign({x,y,'text-anchor':'middle',style:'font-size:15px;fill:#fff'},o||{}),g);e.innerHTML=s;return e};
  function draw(){g.textContent='';const d=p.map((v,k)=>v-(k===t?1:0)),x0=250,y0=96,cw=78,ch=56;
    T(x0+2*cw,22,'output of the hidden units z',{class:'tag',style:''});z.forEach((v,j)=>{S('rect',{x:x0+j*cw+6,y:34,width:cw-12,height:40,rx:6,fill:'#000',stroke:C.blue,'stroke-width':1.6},g);T(x0+j*cw+cw/2,60,nf(v,1),{style:`font-size:16px;fill:${C.blue}`})});
    T(145,84,'error p − y of each class',{class:'tag',style:''});
    d.forEach((v,k)=>{S('rect',{x:70,y:y0+k*ch+6,width:150,height:ch-12,rx:6,fill:'#000',stroke:C.pink,'stroke-width':1.6},g);T(145,y0+k*ch+ch/2+6,nf(p[k],2)+' − '+(k===t?1:0)+' = '+nf(v,2),{style:`font-size:15px;fill:${C.pink}`});T(36,y0+k*ch+ch/2+5,'cl. '+(k+1),{class:'tag',style:''});
      z.forEach((zz,j)=>{const u=-v*zz,a=clamp(Math.abs(u)/0.8,0,1);S('rect',{x:x0+j*cw+3,y:y0+k*ch+3,width:cw-6,height:ch-6,rx:5,fill:u>0?`rgba(131,193,103,${0.15+0.75*a})`:u<0?`rgba(252,98,85,${0.15+0.75*a})`:'#1a1a1a'},g);T(x0+j*cw+cw/2,y0+k*ch+ch/2+6,(u>0?'+':'')+nf(u,2))})});
    T(x0+2*cw,y0+3*ch+26,'change of each weight: −η (p − y) z, with η = 1',{class:'tag',style:''});
    res.innerHTML=`The row of the true class (${t+1}) is green: its weights grow. The others fall, more so where ${K('p_k')} was high. The last column stays still because ${K('z_4=0')}.`}
  draw();
};

FIG.smtrain=function(st){
  const r=rng(131),D=[];for(let c=0;c<3;c++)for(let i=0;i<28;i++){const t=i/28,rad=0.25+1.6*t,an=2*Math.PI*c/3+2.2*t+0.18*r.n();D.push([rad*Math.cos(an),rad*Math.sin(an),c])}
  const X=D.map(d=>[d[0],d[1]]),Y=D.map(d=>[0,1,2].map(k=>k===d[2]?1:0)),net=nn.mk([2,10,3],9,1.3),SN=[],LS=[],NF=100,EV=4;
  for(let f=0;f<=NF;f++){SN.push(nn.clone(net));let l=0;D.forEach((d,i)=>{l+=nn.dCE(nn.fwd(net,X[i],'tanh').as[1],Y[i])[1]});LS.push(l/D.length);for(let e=0;e<EV;e++)nn.step(net,X,Y,'tanh',0.35,nn.dCE)}
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=Plot(dl,{W:420,H:330,m:[10,10,10,10],xr:[-2.6,2.6],yr:[-2.1,2.1],label:'Regions of the three classes during training'}),g=S('g',null,p.g);
  D.forEach(d=>ring(g,p.sx(d[0]),p.sy(d[1]),KC[d[2]],false,4.2));const RGB=[[88,196,221],[131,193,103],[255,134,47]],cv=document.createElement('canvas'),nx=72,ny=Math.round(nx*p.ah/p.aw);cv.width=nx;cv.height=ny;const ctx=cv.getContext('2d'),im=ctx.createImageData(nx,ny);
  const q=Plot(dr,{W:420,H:330,m:[44,10,24,42],xr:[0,NF*EV],yr:[0,1.2],label:'Cross-entropy at each step'});q.axes([0,100,200,300,400],[0,0.4,0.8,1.2],'gradient descent steps');
  const lc=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.4},q.g),dot=S('circle',{r:5.5,fill:C.pink,stroke:'#000'},q.g);cap(dl,'<b>the background</b> is the most likely class at each point');cap(dr,'<b>the cross-entropy</b> goes down');const res=out(st);
  player(st,NF,8,tf=>{const t=Math.min(NF-1,Math.floor(tf)),fr=tf-t,nt=nn.lerpNet(SN[t],SN[t+1],fr),l=LS[t]+(LS[t+1]-LS[t])*fr;
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const pr=sm(nn.fwd(nt,[p.xr[0]+(i+.5)/nx*5.2,p.yr[1]-(j+.5)/ny*4.2],'tanh').as[1]);let b=0;if(pr[1]>pr[b])b=1;if(pr[2]>pr[b])b=2;const a=0.1+0.36*clamp((pr[b]-1/3)*1.5,0,1),k=4*(j*nx+i);im.data[k]=12+RGB[b][0]*a;im.data[k+1]=12+RGB[b][1]*a;im.data[k+2]=12+RGB[b][2]*a;im.data[k+3]=255}
    ctx.putImageData(im,0,0);p.image(cv);const pts=[];for(let i=0;i<=t;i++)pts.push([i*EV,LS[i]]);pts.push([tf*EV,l]);lc.setAttribute('d',q.poly(pts));dot.setAttribute('cx',q.sx(tf*EV));dot.setAttribute('cy',q.sy(l));
    let e=0;D.forEach((d,i)=>{const a=nn.fwd(nt,X[i],'tanh').as[1];let b=0;if(a[1]>a[b])b=1;if(a[2]>a[b])b=2;if(b!==d[2])e++});res.innerHTML=`Step ${Math.round(tf*EV)}: cross-entropy ${nf(l,3)}, points wrong ${e} out of ${D.length}.`});
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,Svg,arrow,cap,ring,pct,hline}=M;
const ez=t=>t*t*(3-2*t);
/* ---------- algebra ---------- */
function cov2(P){const n=P.length;let a=0,b=0,c=0;P.forEach(p=>{a+=p[0]*p[0];b+=p[0]*p[1];c+=p[1]*p[1]});return [a/n,b/n,c/n]}
function eig2(s){const tr=s[0]+s[2],d=Math.sqrt(((s[0]-s[2])/2)**2+s[1]*s[1]),l1=tr/2+d,l2=tr/2-d,th=0.5*Math.atan2(2*s[1],s[0]-s[2]);return {l1,l2,th,b1:[Math.cos(th),Math.sin(th)],b2:[-Math.sin(th),Math.cos(th)]}}
/* autovalori e autovettori di una matrice simmetrica (metodo di Jacobi) */
function jacobi(A){const n=A.length,V=Array.from({length:n},(_,i)=>{const r=new Float64Array(n);r[i]=1;return r});A=A.map(r=>Float64Array.from(r));
  for(let sw=0;sw<9;sw++){let off=0;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)off+=A[p][q]*A[p][q];if(off<1e-14)break;
    for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(Math.abs(A[p][q])<1e-13)continue;const th=(A[q][q]-A[p][p])/(2*A[p][q]),t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),s=t*c;
      for(let k=0;k<n;k++){const akp=A[k][p],akq=A[k][q];A[k][p]=c*akp-s*akq;A[k][q]=s*akp+c*akq}
      for(let k=0;k<n;k++){const apk=A[p][k],aqk=A[q][k];A[p][k]=c*apk-s*aqk;A[q][k]=s*apk+c*aqk}
      for(let k=0;k<n;k++){const vkp=V[k][p],vkq=V[k][q];V[k][p]=c*vkp-s*vkq;V[k][q]=s*vkp+c*vkq}}}
  const idx=Array.from({length:n},(_,i)=>i).sort((a,b)=>A[b][b]-A[a][a]);return {val:idx.map(i=>A[i][i]),vec:idx.map(i=>{const v=new Float64Array(n);for(let k=0;k<n;k++)v[k]=V[k][i];return v})}}
M.lin={cov2,eig2,jacobi};

function cloud(n,seed,s1,s2,ang){const r=rng(seed),P=[];for(let i=0;i<n;i++){const a=s1*r.n(),b=s2*r.n();P.push([a*Math.cos(ang)-b*Math.sin(ang),a*Math.sin(ang)+b*Math.cos(ang)])}let mx=0,my=0;P.forEach(p=>{mx+=p[0];my+=p[1]});P.forEach(p=>{p[0]-=mx/n;p[1]-=my/n});return P}
function plane(host,W,xr,yr,label,lab){const pxu=(W-34-10)/(xr[1]-xr[0]),p=Plot(host,{W,H:Math.round(pxu*(yr[1]-yr[0]))+52,m:[34,10,10,42],xr,yr,label});p.axes([Math.ceil(xr[0]),0,Math.floor(xr[1])].filter((v,i,a)=>a.indexOf(v)===i),[Math.ceil(yr[0]),0,Math.floor(yr[1])].filter((v,i,a)=>a.indexOf(v)===i),lab?lab[0]:'x₁',lab?lab[1]:'x₂');
  S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},p.bg);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);return p}

FIG.drop=function(st){
  const P=cloud(70,141,2.0,0.16,0),p=plane(st,600,[-5,5],[-3,3],'An almost flat cloud projected onto one axis and then onto the other'),g=S('g',null,p.g),res=out(st);
  const e1=P.reduce((s,q)=>s+q[1]*q[1],0)/P.length,e2=P.reduce((s,q)=>s+q[0]*q[0],0)/P.length;
  player(st,120,8,pos=>{g.textContent='';const a=ez(clamp((pos-10)/28,0,1))-ez(clamp((pos-58)/12,0,1)),b=ez(clamp((pos-72)/28,0,1));
    P.forEach(q=>{const x=q[0]*(1-b),y=q[1]*(1-a);if(a>0.02||b>0.02)S('line',{x1:p.sx(q[0]),y1:p.sy(q[1]),x2:p.sx(x),y2:p.sy(y),stroke:C.pink,'stroke-width':1,opacity:.7},g);S('circle',{cx:p.sx(x),cy:p.sy(y),r:4,fill:a>0.5||b>0.5?C.orange:C.blue,stroke:'#000','stroke-width':.6},g)});
    res.innerHTML=pos<10?'Seventy points with two coordinates. Almost all the variation lies along x₁.':pos<58?`We throw away x₂ and keep only x₁: each point moves very little. Mean squared error: <b>${nf(e1,2)}</b>.`:pos<72?'Let us go back to the starting data and try the opposite.':`We throw away x₁ and keep only x₂: the points end up piled together. Mean squared error: <b>${nf(e2,2)}</b>.`});
};

const CL=cloud(60,142,1.6,0.5,0.62),SC=cov2(CL),EC=eig2(SC);
FIG.proj1=function(st){
  let an=5;slider(st,'Direction of the line',0,180,1,an,v=>v+'°',v=>{an=v;draw()});
  legend(st,[[C.blue,'data','dot'],[C.orange,'projections','dot'],[C.pink,'residual']]);
  const p=plane(st,600,[-4.6,4.6],[-2.8,2.8],'Points projected onto a line through the origin'),g=S('g',null,p.g);
  legend(st,[[C.orange,'variance of the projections'],[C.pink,'reconstruction error']]);
  const q=Plot(st,{W:600,H:190,m:[40,10,12,42],xr:[0,180],yr:[0,3.4],label:'Variance of the projections and error as the direction varies'});q.axes([0,45,90,135,180],[0,1,2,3],'direction of the line (degrees)',null,v=>v+'°');
  const tot=SC[0]+SC[2],vr=a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return c*c*SC[0]+2*c*s*SC[1]+s*s*SC[2]};
  S('path',{d:q.curve(vr,0,180,180),fill:'none',stroke:C.orange,'stroke-width':2.4},q.g);S('path',{d:q.curve(a=>tot-vr(a),0,180,180),fill:'none',stroke:C.pink,'stroke-width':2.4},q.g);
  const ln=S('line',{y1:q.ay,y2:q.ay+q.ah,stroke:'#fff','stroke-dasharray':'5 4'},q.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const b=[Math.cos(an*Math.PI/180),Math.sin(an*Math.PI/180)];S('line',{x1:p.sx(-9*b[0]),y1:p.sy(-9*b[1]),x2:p.sx(9*b[0]),y2:p.sy(9*b[1]),stroke:'#fff','stroke-width':1.8},g);
    CL.forEach(d=>{const z=d[0]*b[0]+d[1]*b[1];S('line',{x1:p.sx(d[0]),y1:p.sy(d[1]),x2:p.sx(z*b[0]),y2:p.sy(z*b[1]),stroke:C.pink,'stroke-width':1.3},g)});
    CL.forEach(d=>{const z=d[0]*b[0]+d[1]*b[1];S('circle',{cx:p.sx(z*b[0]),cy:p.sy(z*b[1]),r:3.4,fill:C.orange},g);S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:4,fill:C.blue,stroke:'#000','stroke-width':.6},g)});
    ln.setAttribute('x1',q.sx(an));ln.setAttribute('x2',q.sx(an));const v=vr(an);
    res.innerHTML=`Variance of the projections: <b>${nf(v,2)}</b>. Mean squared reconstruction error: <b>${nf(tot-v,2)}</b>.<br>The sum is always ${nf(tot,2)}, the total variance of the data.`}
  draw();
};

FIG.encdec=function(st){
  let pt=[1.9,2.0];const b=EC.b1,duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo);
  const p=plane(dl,420,[-4.2,4.2],[-3.3,3.3],'A point, its projection and the principal direction'),g=S('g',null,p.g);
  CL.forEach(d=>S('circle',{cx:p.sx(d[0]),cy:p.sy(d[1]),r:3,fill:C.blue,opacity:.45},p.bg));S('line',{x1:p.sx(-9*b[0]),y1:p.sy(-9*b[1]),x2:p.sx(9*b[0]),y2:p.sy(9*b[1]),stroke:'#fff','stroke-width':1.6},p.bg);
  const svg=Svg(dr,420,320,'From the data point to the code and back'),gs=S('g',null,svg);cap(dl,'<b>drag the white point</b>: in orange its reconstruction');cap(dr,'<b>encoding and decoding</b> with a single direction');
  drag(p,p.svg,(x,y)=>{pt=[clamp(x,-4,4),clamp(y,-3.1,3.1)];draw()});
  const T=(x,y,t,o)=>{const e=S('text',Object.assign({x,y,'text-anchor':'middle',style:'font-size:15px;fill:#fff'},o||{}),gs);e.textContent=t;return e};
  function draw(){g.textContent='';gs.textContent='';const z=pt[0]*b[0]+pt[1]*b[1],xr=[z*b[0],z*b[1]];
    S('line',{x1:p.sx(pt[0]),y1:p.sy(pt[1]),x2:p.sx(xr[0]),y2:p.sy(xr[1]),stroke:C.pink,'stroke-width':2},g);S('circle',{cx:p.sx(xr[0]),cy:p.sy(xr[1]),r:6.5,fill:C.orange,stroke:'#000'},g);S('circle',{cx:p.sx(pt[0]),cy:p.sy(pt[1]),r:8,fill:'#fff',stroke:'#000','stroke-width':1.5,style:'cursor:grab'},g);
    const box=(x,w,h,c,lab,vals,sub)=>{S('rect',{x:x-w/2,y:160-h/2,width:w,height:h,rx:8,fill:c,opacity:.9},gs);vals.forEach((v,i)=>T(x,160+(i-(vals.length-1)/2)*30+6,nf(v,2),{style:'font-size:17px;fill:#000;font-weight:700'}));T(x,160-h/2-12,lab,{style:'font-size:15px;fill:#fff'});T(x,160+h/2+22,sub,{class:'tag',style:''})};
    box(64,84,120,C.yellow,'data point x',pt,'2 numbers');box(210,84,60,C.blue,'code z',[z],'1 number');box(356,84,120,C.yellow,'reconstruction x̃',xr,'2 numbers');
    arrow(gs,112,160,162,160,'#fff',2);arrow(gs,258,160,308,160,'#fff',2);T(137,146,'bᵀx',{class:'tag',style:''});T(283,146,'b·z',{class:'tag',style:''});
    T(210,292,`gap between x and x̃: ${nf(Math.hypot(pt[0]-xr[0],pt[1]-xr[1]),2)}`,{style:`font-size:15px;fill:${C.pink}`})}
  draw();
};

FIG.eig=function(st){
  let an=10;slider(st,'Direction of the vector '+K('\\mathbf{b}'),0,180,0.5,an,v=>nf(v,1)+'°',v=>{an=v;draw()});
  legend(st,[['#fff','vector b, of length 1'],[C.yellow,'the vector S b'],[C.gray,'directions of the eigenvectors']]);
  const p=plane(st,470,[-2.9,2.9],[-2.9,2.9],'The action of the covariance matrix on a vector',['','']),g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  const Sb=b=>[SC[0]*b[0]+SC[1]*b[1],SC[1]*b[0]+SC[2]*b[1]];let d='',e='';for(let i=0;i<=120;i++){const t=i/120*2*Math.PI,b=[Math.cos(t),Math.sin(t)],s=Sb(b);d+=(i?'L':'M')+p.sx(b[0]).toFixed(1)+' '+p.sy(b[1]).toFixed(1);e+=(i?'L':'M')+p.sx(s[0]).toFixed(1)+' '+p.sy(s[1]).toFixed(1)}
  S('path',{d,fill:'none',stroke:'#777','stroke-dasharray':'3 4'},p.bg);S('path',{d:e,fill:'none',stroke:C.yellow,'stroke-width':1,opacity:.45},p.bg);
  [EC.b1,EC.b2].forEach(b=>S('line',{x1:p.sx(-4*b[0]),y1:p.sy(-4*b[1]),x2:p.sx(4*b[0]),y2:p.sy(4*b[1]),stroke:C.gray,'stroke-dasharray':'6 5'},p.bg));
  function draw(){g.textContent='';const b=[Math.cos(an*Math.PI/180),Math.sin(an*Math.PI/180)],s=Sb(b),v=b[0]*s[0]+b[1]*s[1],cr=Math.abs(b[0]*s[1]-b[1]*s[0]);
    arrow(g,p.sx(0),p.sy(0),p.sx(s[0]),p.sy(s[1]),C.yellow,3.2);arrow(g,p.sx(0),p.sy(0),p.sx(b[0]),p.sy(b[1]),'#fff',2.6);
    res.innerHTML=`${K('\\mathbf{b}^\\top S\\,\\mathbf{b}='+kn(v,2))}: the variance of the data projected along ${K('\\mathbf{b}')}.<br>`+(cr<0.03?`<b>${K('S\\mathbf{b}')} is parallel to ${K('\\mathbf{b}')}</b>: it is an eigenvector, with eigenvalue ${K('\\lambda='+kn(v,2))}.`:`${K('S\\mathbf{b}')} points in another direction: ${K('\\mathbf{b}')} is not an eigenvector.`)}
  draw();
};

FIG.steps=function(st){
  const r=rng(145),RAW=[];for(let i=0;i<70;i++){const a=r.n(),b=r.n();RAW.push([2.6+1.5*a,2.1-0.55*a+0.32*b])}
  const n=RAW.length,mu=[0,1].map(k=>RAW.reduce((s,q)=>s+q[k],0)/n),sd=[0,1].map(k=>Math.sqrt(RAW.reduce((s,q)=>s+(q[k]-mu[k])**2,0)/n)),Z=RAW.map(q=>[(q[0]-mu[0])/sd[0],(q[1]-mu[1])/sd[1]]),E=eig2(cov2(Z));
  const p=plane(st,600,[-3.6,5.8],[-2.6,3.6],'The four steps of PCA'),g=S('g',null,p.g),res=out(st);
  player(st,120,8,pos=>{g.textContent='';const a=ez(clamp((pos-8)/20,0,1)),b=ez(clamp((pos-38)/20,0,1)),c=ez(clamp((pos-68)/12,0,1)),d=ez(clamp((pos-90)/22,0,1));
    if(c>0){[[E.b1,E.l1,C.yellow],[E.b2,E.l2,C.gray]].forEach(e=>{const L=2*Math.sqrt(e[1]);S('line',{x1:p.sx(-L*e[0][0]),y1:p.sy(-L*e[0][1]),x2:p.sx(L*e[0][0]),y2:p.sy(L*e[0][1]),stroke:e[2],'stroke-width':2.6,opacity:c},g)})}
    RAW.forEach((q,i)=>{let x=q[0]-mu[0]*a,y=q[1]-mu[1]*a;x=x*(1-b)+Z[i][0]*b*(a>=1?1:0)+(a<1?x*b*0:0);y=y*(1-b)+Z[i][1]*b;if(b>0){x=(q[0]-mu[0])*(1-b)+Z[i][0]*b;y=(q[1]-mu[1])*(1-b)+Z[i][1]*b}
      if(d>0){const z=Z[i][0]*E.b1[0]+Z[i][1]*E.b1[1],px=z*E.b1[0],py=z*E.b1[1];S('line',{x1:p.sx(x),y1:p.sy(y),x2:p.sx(x+(px-x)*d),y2:p.sy(y+(py-y)*d),stroke:C.pink,'stroke-width':1,opacity:.7},g);S('circle',{cx:p.sx(x+(px-x)*d),cy:p.sy(y+(py-y)*d),r:3.4,fill:C.orange},g)}
      S('circle',{cx:p.sx(x),cy:p.sy(y),r:3.8,fill:C.blue,stroke:'#000','stroke-width':.6,opacity:d>0?1-0.6*d:1},g)});
    res.innerHTML=pos<8?'The starting data: far from the origin, and much more spread out along x₁ than along x₂.':pos<38?'<b>1. The mean is subtracted.</b> The cloud moves onto the origin.':pos<68?'<b>2. We standardize.</b> Each coordinate is divided by its standard deviation: now each has variance 1 and does not depend on the unit of measure.':pos<90?'<b>3. Eigenvectors of the covariance.</b> In yellow the direction with the largest eigenvalue: it is the first principal component.':'<b>4. Projection.</b> Each point is replaced by its projection onto the first component.'});
};

/* ---------- immagini sintetiche di cifre ---------- */
const G=12,D=G*G;
const IMGS=(function(){const r=rng(147),A=[],seg=(x,y,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,t=clamp(((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-x1-t*dx,y-y1-t*dy)};
  for(let i=0;i<180;i++){const k=i%3,ox=5.5+0.45*r.n(),oy=5.5+0.4*r.n(),th=0.85+0.3*r(),sz=3.3+0.6*r(),sl=0.8*r.n(),v=new Float64Array(D);
    for(let y=0;y<G;y++)for(let x=0;x<G;x++){let d;if(k===0)d=Math.abs(Math.hypot((x-ox)/0.82,y-oy)-sz);else if(k===1)d=seg(x,y,ox+sl,oy-sz-0.6,ox-sl,oy+sz+0.6);else d=Math.min(seg(x,y,ox-sz*0.8,oy-sz,ox+sz*0.8,oy-sz),seg(x,y,ox+sz*0.8,oy-sz,ox-sz*0.3+sl,oy+sz+0.6));
      v[y*G+x]=clamp(1.35-d/th,0,1)+0.015*r.n()}A.push(v)}return A})();
const PCA=(function(){let c=null;return ()=>{if(c)return c;const n=IMGS.length,mu=new Float64Array(D);IMGS.forEach(v=>{for(let j=0;j<D;j++)mu[j]+=v[j]/n});const X=IMGS.map(v=>v.map((x,j)=>x-mu[j])),Sm=Array.from({length:D},()=>new Float64Array(D));
  X.forEach(v=>{for(let a=0;a<D;a++){const va=v[a];if(va===0)continue;const row=Sm[a];for(let b=a;b<D;b++)row[b]+=va*v[b]/n}});for(let a=0;a<D;a++)for(let b=0;b<a;b++)Sm[a][b]=Sm[b][a];
  const e=jacobi(Sm),tot=e.val.reduce((s,v)=>s+Math.max(v,0),0);c={mu,X,val:e.val,vec:e.vec,tot};return c}})();
function pic(host,v,px,mode){const cv=H('canvas',{width:G,height:G,role:'img','aria-label':'image'},host);cv.style.cssText=`width:${px}px;height:${px}px;image-rendering:pixelated;border:1px solid #333`;const c=cv.getContext('2d'),im=c.createImageData(G,G);let mx=0;if(mode)for(let j=0;j<D;j++)mx=Math.max(mx,Math.abs(v[j]));
  for(let j=0;j<D;j++){let col;if(mode){const t=v[j]/mx,a=Math.abs(t);col=t>0?[20+235*a,20+114*a,20+27*a]:[20+68*a,20+176*a,20+201*a]}else{const g=Math.round(255*clamp(v[j],0,1));col=[g,g,g]}im.data[4*j]=col[0];im.data[4*j+1]=col[1];im.data[4*j+2]=col[2];im.data[4*j+3]=255}c.putImageData(im,0,0);return cv}
const rowDiv=(host,gap)=>{const d=H('div',null,host);d.style.cssText=`display:flex;flex-wrap:wrap;justify-content:center;gap:${gap||8}px;margin:.3rem 0`;return d};
const cell=(row,v,px,mode,lab)=>{const d=H('div',null,row);d.style.cssText='display:flex;flex-direction:column;align-items:center;font-family:Figtree,sans-serif;font-size:.8rem;color:#bbb;line-height:1.5';pic(d,v,px,mode);if(lab)H('span',null,d,lab);return d};

FIG.eigimg=function(st){
  const P=PCA();cap(st,'<b>twelve of the 180 images</b> (12 × 12 pixels, so 144 numbers each)');const r0=rowDiv(st,6);for(let i=0;i<12;i++)cell(r0,IMGS[i*7],44);
  cap(st,'<b>the mean image and the first five principal components</b>');const r1=rowDiv(st,10);cell(r1,P.mu,76,0,'mean');for(let k=0;k<5;k++)cell(r1,P.vec[k],76,1,'component '+(k+1));
  legend(st,[[C.orange,'pixels the component switches on'],[C.blue,'pixels it switches off']]);
};

FIG.scree=function(st){
  const P=PCA(),n=24,fr=P.val.slice(0,n).map(v=>v/P.tot);let cum=0;const cs=fr.map(v=>cum+=v);
  legend(st,[[C.yellow,'variance captured by each component'],[C.pink,'cumulative variance']]);
  const p=Plot(st,{W:600,H:300,m:[48,10,12,42],xr:[0.3,n+0.7],yr:[0,1.02],label:'Variance captured by the first principal components'});p.axes([1,4,8,12,16,20,24],[0,0.25,0.5,0.75,1],'principal component',null,null,v=>Math.round(v*100)+'%');
  fr.forEach((v,i)=>S('rect',{x:p.sx(i+1)-8,y:p.sy(v),width:16,height:p.sy(0)-p.sy(v),fill:C.yellow},p.g));S('path',{d:p.poly(cs.map((v,i)=>[i+1,v])),fill:'none',stroke:C.pink,'stroke-width':2.4},p.g);cs.forEach((v,i)=>S('circle',{cx:p.sx(i+1),cy:p.sy(v),r:3,fill:C.pink},p.g));
  let c9=0,k90=0;for(let k=0;k<P.val.length;k++){c9+=Math.max(P.val[k],0)/P.tot;if(c9>=0.9){k90=k+1;break}}const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`The first component alone captures ${pct(fr[0])} of the variance; ${k90} out of 144 are enough to reach 90%.`;
};

FIG.recon=function(st){
  const P=PCA(),MS=[0,1,2,3,5,8,12,20,40,144];let mi=3;slider(st,'Principal components kept '+K('M'),0,MS.length-1,1,mi,v=>MS[v],v=>{mi=v;draw()});
  const ids=[0,3,1,4,2,5,6,10];cap(st,'<b>originals</b>');const r0=rowDiv(st,8);ids.forEach(i=>cell(r0,IMGS[i],60));const c1=cap(st,''),r1=rowDiv(st,8),res=out(st);res.style.minHeight='1.7em';
  function draw(){r1.textContent='';const m=MS[mi];let err=0;ids.forEach(i=>{const x=P.X[i],v=Float64Array.from(P.mu);for(let k=0;k<m;k++){let z=0;const b=P.vec[k];for(let j=0;j<D;j++)z+=b[j]*x[j];for(let j=0;j<D;j++)v[j]+=z*b[j]}cell(r1,v,60);for(let j=0;j<D;j++)err+=(v[j]-IMGS[i][j])**2});
    let kept=0;for(let k=0;k<m;k++)kept+=P.val[k];c1.innerHTML=`<b>reconstructions with ${m} ${m===1?'number':'numbers'} per image</b> instead of 144`;
    res.innerHTML=m===0?'With zero components every image is reconstructed as the mean image.':`Variance retained: <b>${pct(kept/P.tot)}</b>. Each image is the mean plus ${m} ${m===1?'component':'components'}, each with its coefficient.`}
  draw();
};
M.pic={IMGS,PCA,pic,rowDiv,cell,G,D};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,Svg,arrow,cap,ring,pct}=M;
const ez=t=>t*t*(3-2*t),PAL=[C.blue,C.orange,C.green,C.pink,C.yellow,C.purple,C.teal,C.red,'#fff','#9aa','#c96','#69c'];
const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,de=(a,b)=>Math.sqrt(d2(a,b));
function blob(r,n,cx,cy,s){const a=[];for(let i=0;i<n;i++)a.push([cx+s*r.n(),cy+s*r.n()]);return a}
function sqp(host,W,xr,yr,label,noax){const pxu=(W-20)/(xr[1]-xr[0]),p=Plot(host,{W,H:Math.round(pxu*(yr[1]-yr[0]))+20,m:[10,10,10,10],xr,yr,label});if(!noax)S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.bg);return p}
const dot=(g,p,q,c,r)=>S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:r||4.2,fill:c,stroke:'#000','stroke-width':.7},g);
const cross=(g,p,q,c)=>{const x=p.sx(q[0]),y=p.sy(q[1]);S('path',{d:`M${x-8} ${y-8}L${x+8} ${y+8}M${x-8} ${y+8}L${x+8} ${y-8}`,stroke:'#000','stroke-width':6,'stroke-linecap':'round'},g);S('path',{d:`M${x-8} ${y-8}L${x+8} ${y+8}M${x-8} ${y+8}L${x+8} ${y-8}`,stroke:c,'stroke-width':3,'stroke-linecap':'round'},g)};

/* ---------- che cos'è un gruppo ---------- */
FIG.whatis=function(st){
  const r=rng(151),G=[blob(r,34,-3.4,1.2,0.5),blob(r,34,-3.0,-1.5,0.45),[],blob(r,22,2.4,0,0.4)];for(let i=0;i<46;i++){const t=2*Math.PI*i/46,q=2.1+0.12*r.n();G[2].push([2.4+q*Math.cos(t),q*Math.sin(t)])}
  const duo=H('div',{class:'duo'},st);[['the data, without labels',0],['the groups we would like to find',1]].forEach(o=>{const d=H('div',null,duo),p=sqp(d,420,[-5.2,5.2],[-3,3],o[0]);G.forEach((g,k)=>g.forEach(q=>dot(p.g,p,q,o[1]?PAL[k]:C.lg,3.4)));cap(d,'<b>'+o[0]+'</b>')});
};

/* ---------- distanze ---------- */
FIG.unitballs=function(st){
  const PS=[1,1.5,2,3,6,Infinity];let pi=2,B=[1.5,0.9];
  slider(st,'Exponent '+K('p')+' of the distance',0,PS.length-1,1,pi,v=>isFinite(PS[v])?String(PS[v]).replace('.',window.__ML.DEC):'∞',v=>{pi=v;draw()});
  const pxu=420/5.2,p=Plot(st,{W:470,H:462,m:[40,10,10,42],xr:[-2.6,2.6],yr:[-2.6,2.6],label:'Points at the same distance from A as the metric varies'});p.axes([-2,-1,0,1,2],[-2,-1,0,1,2],'x₁','x₂');
  S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#444'},p.bg);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#444'},p.bg);
  const g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';const dp=(q,pp)=>isFinite(pp)?Math.pow(Math.pow(Math.abs(q[0]),pp)+Math.pow(Math.abs(q[1]),pp),1/pp):Math.max(Math.abs(q[0]),Math.abs(q[1]));
  drag(p,p.svg,(x,y)=>{B=[clamp(x,-2.4,2.4),clamp(y,-2.4,2.4)];draw()});
  function draw(){g.textContent='';const pp=PS[pi],d=dp(B,pp);let s='';for(let i=0;i<=240;i++){const t=i/240*2*Math.PI,c=Math.cos(t),sn=Math.sin(t),k=d/dp([c,sn],pp);s+=(i?'L':'M')+p.sx(c*k).toFixed(1)+' '+p.sy(sn*k).toFixed(1)}
    S('path',{d:s+'Z',fill:'rgba(255,255,0,.10)',stroke:C.yellow,'stroke-width':2.2},g);S('line',{x1:p.sx(0),y1:p.sy(0),x2:p.sx(B[0]),y2:p.sy(B[1]),stroke:'#888','stroke-dasharray':'4 4'},g);
    [[0,0,'A'],[B[0],B[1],'B']].forEach(q=>{S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:11,fill:'#fff',stroke:'#000','stroke-width':1.5,style:q[2]==='B'?'cursor:grab':''},g);const t=S('text',{x:p.sx(q[0]),y:p.sy(q[1])+5,'text-anchor':'middle',style:'font-size:13px;font-weight:700;fill:#000'},g);t.textContent=q[2]});
    res.innerHTML=`Distance between A and B: Manhattan <b>${nf(dp(B,1),2)}</b> · Euclidean <b>${nf(dp(B,2),2)}</b> · Chebyshev <b>${nf(dp(B,Infinity),2)}</b>.<br>The yellow line passes through all the points that, with the chosen exponent, are as far from A as B is.`}
  draw();
};

/* ---------- clustering gerarchico ---------- */
function hc(P,mode,dist){dist=dist||de;let cl=P.map((q,i)=>({id:i,m:[i]}));const mg=[];let nid=P.length;const D=(a,b)=>{let mn=1e9,mx=0,s=0;a.m.forEach(i=>b.m.forEach(j=>{const d=dist(P[i],P[j]);mn=Math.min(mn,d);mx=Math.max(mx,d);s+=d}));return mode==='single'?mn:mode==='complete'?mx:s/(a.m.length*b.m.length)};
  while(cl.length>1){let bi=0,bj=1,bd=1e9;for(let i=0;i<cl.length;i++)for(let j=i+1;j<cl.length;j++){const d=D(cl[i],cl[j]);if(d<bd-1e-12){bd=d;bi=i;bj=j}}
    const a=cl[bi],b=cl[bj],n={id:nid++,m:a.m.concat(b.m),l:a,r:b,h:bd};mg.push(n);cl=cl.filter((c,k)=>k!==bi&&k!==bj);cl.push(n)}return mg}
/* disegna un dendrogramma dato l'elenco delle fusioni; restituisce la posizione delle foglie */
function dendro(g,mg,n,box,hmax,labels,upTo,frac,colorOf){const root=mg[mg.length-1],order=[];(function w(c){if(c.l){w(c.l);w(c.r)}else order.push(c.id)})(root);
  const X=i=>box[0]+(n>1?order.indexOf(i)*(box[2]/(n-1)):box[2]/2),Y=h=>box[1]+box[3]-h/hmax*box[3],pos={};order.forEach(i=>pos[i]=[X(i),0]);
  mg.forEach((c,k)=>{const a=pos[c.l.id],b=pos[c.r.id];pos[c.id]=[(a[0]+b[0])/2,c.h];if(upTo!=null&&k>upTo)return;const f=upTo!=null&&k===upTo?frac:1,col=colorOf?colorOf(c,k):'#fff';
    const ya=Y(a[1]),yb=Y(b[1]),yt=Y(c.h);S('path',{d:`M${a[0]} ${ya}L${a[0]} ${ya+(yt-ya)*f}`+(f>=1?`L${b[0]} ${yt}`:'')+`M${b[0]} ${yb}L${b[0]} ${yb+(yt-yb)*f}`,fill:'none',stroke:col,'stroke-width':2},g)});
  order.forEach(i=>{const t=S('text',{x:X(i),y:box[1]+box[3]+17,'text-anchor':'middle',style:'font-size:13px;fill:#ddd'},g);t.textContent=labels?labels[i]:i+1});return {X,Y,order}}

FIG.linkage=function(st){
  const A=[[-2.2,0.5],[-1.5,1.2],[-1.6,-0.4],[-2.6,-0.5],[-0.9,0.3]],B=[[1.2,0.9],[2.1,0.2],[1.6,-0.7],[2.6,1.0]],tri=H('div',{class:'trio'},st),prs=[];A.forEach(a=>B.forEach(b=>prs.push([a,b,de(a,b)])));prs.sort((x,y)=>x[2]-y[2]);
  [['Single linkage','the closest pair',[prs[0]]],['Complete linkage','the farthest pair',[prs[prs.length-1]]],['Average linkage','the average over all pairs',prs]].forEach((o,k)=>{const d=H('div',null,tri),p=sqp(d,230,[-3.4,3.4],[-2,2],o[0],1);
    o[2].forEach(s=>S('line',{x1:p.sx(s[0][0]),y1:p.sy(s[0][1]),x2:p.sx(s[1][0]),y2:p.sy(s[1][1]),stroke:C.yellow,'stroke-width':k===2?1:2.6,opacity:k===2?.5:1},p.g));A.forEach(q=>dot(p.g,p,q,C.blue,5));B.forEach(q=>dot(p.g,p,q,C.orange,5));
    const v=k===2?prs.reduce((s,x)=>s+x[2],0)/prs.length:o[2][0][2];cap(d,`<b>${o[0]}</b><br>${o[1]}<br>distance between the groups: ${nf(v,2)}`)});
};

const HP=(function(){const r=rng(153);return blob(r,5,-2.4,1.0,0.45).concat(blob(r,4,-1.2,-1.4,0.4),blob(r,5,2.2,0.3,0.55))})();
FIG.agglo=function(st){
  const mg=hc(HP,'average'),n=HP.length,duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=sqp(dl,420,[-4.2,4.2],[-3.2,3.2],'Fourteen points merging into groups'),g=S('g',null,p.g);
  const svg=Svg(dr,420,330,'The dendrogram as it grows'),gd=S('g',null,svg);cap(dl,'<b>the points</b>: same colour, same group');cap(dr,'<b>the dendrogram</b>: the height of each merge is the distance between the two groups joined');
  const res=out(st),PER=11,hmax=mg[n-2].h*1.05,cen=m=>[m.reduce((s,i)=>s+HP[i][0],0)/m.length,m.reduce((s,i)=>s+HP[i][1],0)/m.length];
  player(st,(n-1)*PER+8,8,pos=>{g.textContent='';gd.textContent='';const k=Math.min(n-2,Math.floor(pos/PER)),fr=clamp((pos/PER-k)/0.7,0,1),done=pos>=(n-1)*PER;
    let cl=HP.map((q,i)=>({id:i,m:[i]}));for(let j=0;j<k+(done||fr>=1?1:0);j++){const c=mg[j];cl=cl.filter(x=>x.id!==c.l.id&&x.id!==c.r.id);cl.push(c)}
    const cur=mg[k];if(!done&&fr<1){const a=cen(cur.l.m),b=cen(cur.r.m);S('line',{x1:p.sx(a[0]),y1:p.sy(a[1]),x2:p.sx(b[0]),y2:p.sy(b[1]),stroke:'#fff','stroke-width':2,'stroke-dasharray':'5 4',opacity:fr},g)}
    cl.forEach(c=>{const col=PAL[Math.min(...c.m)%PAL.length],ce=cen(c.m);if(c.m.length>1)c.m.forEach(i=>S('line',{x1:p.sx(HP[i][0]),y1:p.sy(HP[i][1]),x2:p.sx(ce[0]),y2:p.sy(ce[1]),stroke:col,'stroke-width':1.3,opacity:.7},g));c.m.forEach(i=>dot(g,p,HP[i],col,5.5))});
    dendro(gd,mg,n,[30,16,360,270],hmax,null,done?n-2:k,done?1:fr);
    res.innerHTML=done?'All the points are in a single group: the dendrogram is complete.':`Merge ${k+1} of ${n-1}: the two closest groups are joined, at distance ${nf(cur.h,2)}. ${n-k-(fr>=1?1:0)} groups are left.`});
};

FIG.abcd=function(st){
  const P=[[1,6],[1,4],[1,1],[5,1]],L=['A','B','C','D'],man=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]),leaf=i=>({id:i,m:[i]});
  const mk=seq=>{const nodes=[0,1,2,3].map(leaf),mg=[];seq.forEach((s,k)=>{const n={id:4+k,l:nodes[s[0]],r:nodes[s[1]],h:s[2],m:nodes[s[0]].m.concat(nodes[s[1]].m)};nodes.push(n);mg.push(n)});return mg};
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=Plot(dl,{W:420,H:300,m:[34,10,10,42],xr:[0,6],yr:[0,7],label:'The four points of the example'});p.axes([0,1,2,3,4,5,6],[0,1,2,3,4,5,6,7],'x₁','x₂');
  P.forEach((q,i)=>{S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:13,fill:C.orange,stroke:'#000'},p.g);const t=S('text',{x:p.sx(q[0]),y:p.sy(q[1])+5.5,'text-anchor':'middle',style:'font-size:15px;font-weight:700;fill:#000'},p.g);t.textContent=L[i]});
  const sv=Svg(dr,420,300,'Matrix of Manhattan distances'),cw=62,x0=110,y0=62;L.forEach((l,i)=>{[[x0+i*cw+cw/2,y0-14],[x0-22,y0+i*cw*0.8+32]].forEach(q=>{const t=S('text',{x:q[0],y:q[1],'text-anchor':'middle',style:`font-size:17px;fill:${C.orange};font-weight:700`},sv);t.textContent=l});
    L.forEach((m,j)=>{const v=man(P[i],P[j]);S('rect',{x:x0+j*cw,y:y0+i*cw*0.8,width:cw-4,height:cw*0.8-4,fill:i===j?'#161616':'#222',stroke:'#444'},sv);const t=S('text',{x:x0+j*cw+cw/2-2,y:y0+i*cw*0.8+31,'text-anchor':'middle',style:'font-size:17px;fill:#fff'},sv);t.textContent=v})});
  cap(dl,'<b>four points</b>');cap(dr,'<b>Manhattan distances</b> between every pair');
  const tri=H('div',{class:'trio'},st);tri.style.marginTop='.8rem';
  [['Single linkage',[[0,1,2],[4,2,3],[5,3,4]],'{A,B} with C at 3, then D at 4'],['Complete linkage',[[0,1,2],[2,3,4],[4,5,9]],'C with D at 4, then everything at 9'],['Average linkage',[[0,1,2],[2,3,4],[4,5,6]],'C with D at 4, then everything at 6']].forEach(o=>{const d=H('div',null,tri),s=Svg(d,230,220,o[0]),g=S('g',null,s),mg=mk(o[1]),info=dendro(g,mg,4,[56,14,140,170],10,L);
    [0,2,4,6,8,10].forEach(h=>{const y=info.Y(h);S('line',{x1:34,x2:38,y1:y,y2:y,stroke:'#666'},g);const t=S('text',{x:30,y:y+4,'text-anchor':'end',style:'font-size:11px;fill:#aaa'},g);t.textContent=h});S('line',{x1:38,x2:38,y1:info.Y(0),y2:info.Y(10),stroke:'#666'},g);
    cap(d,`<b>${o[0]}</b><br>${o[2]}`)});
};

const CUTP=(function(){const r=rng(155);return blob(r,9,-2.3,-0.6,0.5).concat(blob(r,9,1.2,1.0,0.5),[[3.6,-2.4]])})();
FIG.cut=function(st){
  const mg=hc(CUTP,'average'),n=CUTP.length,hmax=mg[n-2].h*1.06;let h=hmax*0.55;
  slider(st,'Height of the cut',0.05,hmax*0.98,0.02,h,v=>nf(v,2),v=>{h=v;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=sqp(dl,420,[-4.4,4.8],[-3.4,2.8],'The points coloured according to the cut'),g=S('g',null,p.g),svg=Svg(dr,420,300,'Dendrogram with the cut line'),gd=S('g',null,svg);
  cap(dl,'<b>the groups</b> resulting from the cut');cap(dr,'<b>the dendrogram</b> and the cut line');const res=out(st);res.style.minHeight='1.7em';
  function draw(){g.textContent='';gd.textContent='';const top=new Map();(function w(c){if(!c.l||c.h<=h){const key=Math.min(...c.m);c.m.forEach(i=>top.set(i,key));return}w(c.l);w(c.r)})(mg[n-2]);const keys=[...new Set(top.values())].sort((a,b)=>a-b);
    CUTP.forEach((q,i)=>dot(g,p,q,PAL[keys.indexOf(top.get(i))%PAL.length],5.5));
    const info=dendro(gd,mg,n,[26,14,370,250],hmax,CUTP.map(()=>''),null,1,c=>c.h<=h?PAL[keys.indexOf(top.get(c.m[0]))%PAL.length]:'#777');S('line',{x1:10,x2:410,y1:info.Y(h),y2:info.Y(h),stroke:'#fff','stroke-width':1.6,'stroke-dasharray':'6 4'},gd);
    res.innerHTML=`Cutting at this height gives <b>${keys.length}</b> ${keys.length===1?'group':'groups'}.`+(keys.length===3?' The isolated point at the bottom right forms a group on its own: it is a candidate outlier.':'')}
  draw();
};

/* ---------- k-means ---------- */
function assign(P,mu){return P.map(q=>{let b=0;for(let j=1;j<mu.length;j++)if(d2(q,mu[j])<d2(q,mu[b]))b=j;return b})}
function update(P,c,mu){return mu.map((m,j)=>{let x=0,y=0,n=0;P.forEach((q,i)=>{if(c[i]===j){x+=q[0];y+=q[1];n++}});return n?[x/n,y/n]:m.slice()})}
const Jof=(P,c,mu)=>P.reduce((s,q,i)=>s+d2(q,mu[c[i]]),0);
function kmeans(P,mu,maxIt){let c=assign(P,mu);for(let it=0;it<(maxIt||100);it++){const nm=update(P,c,mu),nc=assign(P,nm);const same=nc.every((v,i)=>v===c[i]);mu=nm;c=nc;if(same)break}return {c,mu,J:Jof(P,c,mu)}}
const KP=(function(){const r=rng(157);return blob(r,24,-2.2,1.2,0.6).concat(blob(r,24,2.0,1.4,0.6),blob(r,24,0.2,-1.6,0.65))})();

FIG.kmeans=function(st){
  const ST=[];{let mu=[[-3.2,-2.2],[-2.4,-2.6],[3.4,-2.4]],c=null;ST.push({t:'i',mu,c:null});for(let it=0;it<12;it++){const nc=assign(KP,mu);if(c&&nc.every((v,i)=>v===c[i]))break;c=nc;ST.push({t:'a',mu,c,J:Jof(KP,c,mu)});const nm=update(KP,c,mu);ST.push({t:'u',mu:nm,pm:mu,c,J:Jof(KP,c,nm)});mu=nm}}
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=sqp(dl,420,[-4.4,4.4],[-3.4,3.4],'k-means step by step'),g=S('g',null,p.g);
  const Jm=Math.max(...ST.filter(s=>s.J).map(s=>s.J))*1.08,q=Plot(dr,{W:420,H:330,m:[48,10,12,42],xr:[0,ST.length-1],yr:[0,Jm],label:'The distortion at each half step'});q.axes(ST.map((s,i)=>i).filter(i=>i%2===1),[0,Math.round(Jm/2/10)*10,Math.round(Jm/10)*10],'half steps of the algorithm','distortion J');
  const lc=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.4},q.g),gq=S('g',null,q.g);cap(dl,'<b>points and centroids</b> (the crosses)');cap(dr,'<b>the distortion</b> never goes up');const res=out(st),PER=14;
  player(st,(ST.length-1)*PER+10,8,pos=>{g.textContent='';gq.textContent='';const fin=pos>=(ST.length-1)*PER,k=Math.min(ST.length-2,Math.floor(pos/PER)),t=fin?1:ez(clamp((pos/PER-k)/0.6,0,1)),prev=ST[k],s=ST[k+1];
    const mu=s.t==='u'?s.mu.map((m,j)=>[s.pm[j][0]+(m[0]-s.pm[j][0])*t,s.pm[j][1]+(m[1]-s.pm[j][1])*t]):s.mu;
    KP.forEach((pt,i)=>{const cc=s.t==='a'?(t>0.5?s.c[i]:(prev.c?prev.c[i]:-1)):s.c[i];if(s.t==='a'&&!fin&&t>0.15)S('line',{x1:p.sx(pt[0]),y1:p.sy(pt[1]),x2:p.sx(mu[s.c[i]][0]),y2:p.sy(mu[s.c[i]][1]),stroke:PAL[s.c[i]],'stroke-width':.8,opacity:.45},g);dot(g,p,pt,cc<0?C.lg:PAL[cc],4)});
    mu.forEach((m,j)=>cross(g,p,m,PAL[j]));const nd=k+(t>=1?1:0),done=[];for(let i=1;i<=nd;i++)done.push([i,ST[i].J]);lc.setAttribute('d',done.length>1?q.poly(done):'');done.forEach(d=>S('circle',{cx:q.sx(d[0]),cy:q.sy(d[1]),r:4,fill:C.pink},gq));
    res.innerHTML=fin?`The groups no longer change: the algorithm stops. Final distortion ${nf(ST[ST.length-1].J,1)}.`:s.t==='a'?`<b>Assignment.</b> Each point takes the colour of the nearest centroid. ${K('J='+kn(s.J,1))}.`:`<b>Update.</b> Each centroid moves to the mean of its points. ${K('J='+kn(s.J,1))}.`});
};

const KP4=(function(){const r=rng(159);return blob(r,20,-2.6,1.6,0.5).concat(blob(r,20,2.4,1.7,0.5),blob(r,20,-2.2,-1.7,0.5),blob(r,20,2.6,-1.5,0.5))})();
FIG.kinit=function(st){
  let seed=2;const hist=[];btn(st,'New random initialization',()=>{seed++;draw()});
  const duo=H('div',{class:'duo'},st),dl=H('div',null,duo),dr=H('div',null,duo),p=sqp(dl,420,[-4.4,4.4],[-3.2,3.2],'Result of k-means from a random initialization'),g=S('g',null,p.g);
  const q=Plot(dr,{W:420,H:310,m:[48,10,12,42],xr:[0.5,12.5],yr:[0,260],label:'Final distortion of each attempt'});q.axes([1,3,5,7,9,11],[0,100,200],'attempt','final distortion J');const gq=S('g',null,q.g),c1=cap(dl,''),res=out(st);cap(dr,'<b>final distortion</b> of each attempt');res.style.minHeight='1.7em';
  function draw(){g.textContent='';gq.textContent='';const r=rng(seed*13+1),idx=[];while(idx.length<4){const i=Math.floor(r()*KP4.length);if(!idx.includes(i))idx.push(i)}const init=idx.map(i=>KP4[i].slice()),o=kmeans(KP4,init);
    init.forEach(m=>S('circle',{cx:p.sx(m[0]),cy:p.sy(m[1]),r:11,fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'3 3'},g));KP4.forEach((pt,i)=>dot(g,p,pt,PAL[o.c[i]],4));o.mu.forEach((m,j)=>cross(g,p,m,PAL[j]));
    hist.push(o.J);if(hist.length>12)hist.shift();const mn=Math.min(...hist);hist.forEach((v,i)=>S('rect',{x:q.sx(i+1)-10,y:q.sy(Math.min(v,260)),width:20,height:q.sy(0)-q.sy(Math.min(v,260)),fill:Math.abs(v-mn)<1e-6?C.yellow:C.lg},gq));
    c1.innerHTML='<b>dashed circles</b>: initial centroids · <b>crosses</b>: final centroids';res.innerHTML=`This attempt: ${K('J='+kn(o.J,1))}. The best so far: ${nf(mn,1)}`+(o.J>mn*1.2?'. Here the algorithm stopped in a local minimum.':'.')}
  draw();
};

FIG.elbow=function(st){
  const r=rng(161),R=[];for(let k=1;k<=8;k++){let b=1e9;for(let t=0;t<12;t++){const idx=[];while(idx.length<k){const i=Math.floor(r()*KP.length);if(!idx.includes(i))idx.push(i)}b=Math.min(b,kmeans(KP,idx.map(i=>KP[i].slice())).J)}R.push(b)}
  const p=Plot(st,{W:600,H:300,m:[52,10,12,42],xr:[0.5,8.5],yr:[0,R[0]*1.06],label:'Minimum distortion as the number of groups varies'});p.axes([1,2,3,4,5,6,7,8],[0,Math.round(R[0]/2/10)*10,Math.round(R[0]/10)*10],'number of groups K','distortion J');
  S('path',{d:p.poly(R.map((v,i)=>[i+1,v])),fill:'none',stroke:C.pink,'stroke-width':2.6},p.g);R.forEach((v,i)=>S('circle',{cx:p.sx(i+1),cy:p.sy(v),r:i===2?7:4.5,fill:i===2?C.yellow:C.pink,stroke:'#000'},p.g));
  const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`From ${K('K=1')} to ${K('K=3')} the distortion collapses from ${nf(R[0],0)} to ${nf(R[2],0)}; from 3 to 4 it only falls to ${nf(R[3],0)}. The "elbow" suggests three groups.`;
};

FIG.kfail=function(st){
  const r=rng(163),A=blob(r,40,0,0,0.45);for(let i=0;i<70;i++){const t=2*Math.PI*i/70,q=2.5+0.12*r.n();A.push([q*Math.cos(t),q*Math.sin(t)])}
  const B=blob(r,70,-1.6,0,1.15).concat(blob(r,26,2.3,1.3,0.28),blob(r,26,2.5,-1.3,0.28));
  const run=(P,k)=>{let best=null;const rr=rng(5);for(let t=0;t<15;t++){const idx=[];while(idx.length<k){const i=Math.floor(rr()*P.length);if(!idx.includes(i))idx.push(i)}const o=kmeans(P,idx.map(i=>P[i].slice()));if(!best||o.J<best.J)best=o}return best};
  const duo=H('div',{class:'duo'},st);[[A,2,'A ring around a group','k-means with K = 2 cuts in half: it cannot put the ring in a single group'],[B,3,'One wide group and two small dense ones','k-means with K = 3 splits the wide group instead of separating the two small ones']].forEach(o=>{const d=H('div',null,duo),p=sqp(d,420,[-4.4,4.4],[-3.2,3.2],o[2]),res=run(o[0],o[1]);
    o[0].forEach((q,i)=>dot(p.g,p,q,PAL[res.c[i]],3.4));res.mu.forEach((m,j)=>cross(p.g,p,m,PAL[j]));cap(d,`<b>${o[2]}</b><br>${o[3]}`)});
};
M.clu={hc,dendro,kmeans,blob,PAL};
})();
window.__ML.AEW={"ae8":{"sizes":[144,8,144],"sc":8329.405137054733,"b":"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"},"ae2":{"sizes":[144,32,2,32,144],"sc":2868.2152028999512,"b":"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"},"ae2s":{"sizes":[144,2,144],"sc":7015.940996491286,"b":"FxEBC0v8l/5xA7UA0AJ0BRkF8wmK79P6f/CU//EC/AFNANT/CAXAA+z8VvtQ/2cgw/CM+Pv59P0LAFcCcwTFAPv8yf00/xP8DQCS+4EAo/n1+xcD/wNN/DT6AP8h+sv9+/EA/UL/SP6l/7EGUQQa/uz9wfsjAeEH1QtrApr9VfoJAFEFJP7T/i/+Q//qAYIHKQeq/V/42P20/r4O9P6F/LT9kvuI/owDZPbXArz+NQBA+iANIwOBANr8+fyIAEz+OxH3AdIBPf0Z/70F4gEZ/dT+Kv7KBSj/ShteCmcAiP0l/pL/NQcK/7z7fgdxAvAGdA6x/yT/i/wwARYBAQKcASn9J/KQIIcDD/wU/V0GvAalAZkGdwVZDT/9gecaE2UCrguxCTgAjgAHAXUEngHp+UD81vktAdIL9A31E/H+ivX9AX4FcAQf/Yf1Lv8A/LkL2ONW+nT3UPsm/PwI+QbJ/6X57/38ABsKjfLiAyXyUAAtAmoEm/88AJsBA/vO+VD9+wGtAa8FTgGX/qQO2f6G/GsBoAF77eEMjQax/PYFYAO5BoQH0AMH/KD9/gDN7P/mFwUwALf+BwT2++wC1AHI+ncBOwEw7iIALRFP/U/+2wXi+/oGLgN8/JsENPrp/cgXYwKZBKX5UgU9BGECBQWGAaT9vvg5/BECpBbI6dzzqvwy/dQCiAq8CjD5+fwi+b7rzhGXCt79Df3L/IUC5gW2+bDyHewTDyQd9e/iCgv++v1NAa4EXwJa/5D5CQauCQMElQqECGjhSrMn5UGuJe0Sniv4c59KCRzM8ROi2TUSPNiP+JvDJvMDumrwO5Uh5x6z/t0snUvujL5I4sq4ZRxjsB8MX7fGAC7mfQESAJsCyfte/4fajAxpq04Kgroi7dak2uN2xDzcL6Qz82Gu8Q9qxgbtwtEN2Wn1YOdAEGfklge81Evo8/JUzPsFC9LZ7SyyFOVpvBfdCsLM5N6hB+X+5zm9YRDI2mkLKBKoDKoQ/A/84ZjsC8yL5BPli88+4wGzpuMSspvipKX31pTBfqy37kGFN+8l6DzsAESVAJxOr/AVBYnNhbzq5y29h94F2ajAn9ztlxPdCaZozRK+Ap+C7JCKzuoW+C/chFGo+Q5ixtzDDyLKJb8995Sbkd4w5A3VEuCPsHPcWbus4lHQupls4iWWl/W/+O7Xo2IJ5EhfEtDRBWvYY68y//CYQ+wC3l+srvUZy0rVja3Q142rnq1N4wCDPgpw7pHmZFnP2wBEV+B/70T4rpPn+/KXjso9zb+YpOJVnY3eFLyG4+mvxLkpv7+WWvh/1zn3uhjS7SgPJhCdzfsaspkN6gmxk8by2em4N9+duADdGZ+c4JG5+9PVtJPXlNZQ3WfnkOsdFGXa3SVJzSMQJbkR2sTU77M95I+4oOC8uNXjZcL729+qifcLrwUKM7PDBE3S4gAs/uP7Gw8g95n1pOj6x7jeK6FZ6P2YQtT7v+rU9M4R3f6viOz4jQb6Pa3rAibD+QVc4L8EOeNLAtTGBN4opQXhHq/o2VSbn+DI0fW/7cM/yZPLcMz0yY/JTMlbxVfPM8NyyNW+nb7N3uH6tvq/+0j++v1s/k/qq9SjuNi/2cZU9oIbASSXIvEoLy0yHST04duRv+G1SMwP51DzuvbP8NftgRYiJ5j+0cvFvkbFacRO2BTmDeLBxXrTvBR0JIbxmsEnyF2/YM7w37vdYNZLw7rjYw1XAvPooMCNwlC6eMX85ePb49i/zyD6OwLv7vbXYdSJuaS83M0K4M/TF+n96D3+CfNz7QDlFdKeym+6HcM752fo0QWeEgH5UO7b8GrZdLrDudHFcr2Bzoz2eBqPEjoE9vEf4k/MOb81vP6638FSz7fs2APJ9+vlSODkznPEbcWdtEKvUcJC1D3UPtevzzrMJsiwwpDAmMSwsg=="},"ae32":{"sizes":[144,32,144],"sc":10478.159618601632,"b":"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"},"dae":{"sizes":[144,24,144],"sc":11328.998724832547,"b":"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"},"venc":{"sizes":[144,32,4],"sc":20568.617321429803,"b":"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"},"vdec":{"sizes":[2,32,144],"sc":4887.896729095054,"b":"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"},"snaps":[{"ep":0,"loss":0.21871,"b":"a32Dh4dsa62gd6mTqF+HY2l4dn6fg4ZJdGJ0j3+vc62AdHGIl4xrepGBnZynnG59hnNnUH5vjHaWTbFemKOWhKF/gXqZg3WOpYVQXGJ0sJeOd4OTaGuna312jWawj2WefICfWWZiaUmikaeSfrVXUX+kkIJrqXN8d2ugi35vdXSmdHqCj4VTZ2KdenShh6xqgXF9e3ZmWamxdp6llWxyW5CBh26WjI1Af2ZzeYaXb5SMZ26WqWZ5bJh+fpmwk3GHZoBVWoeImm2NWqFQjKOglKKBeoiLfYaQqpNVYG2ImpeUdJWadmmYdHWKi3SrrU2Sj4GYS2OEYFyblMCporhhWo6fk2NwrmuBcWO8ln2CYGagjXqVpIZPaFqjh3mYkLdoZYSDi451kIRuf4d9nm6We2GJc4WJb4OBc3SAmHOZfJJqinp6caF1h3uFmoN3lH13k2WIcHZoboOJbZWRkYNzeYV3iXWShWuIe3Ztc2tmonyCfHV6cnyKbH5zhHiQZY+NdXuCiIJhfGaIgGprXoVyb26DfJ14hISAhoZwf3lxiImaZX1zfXuGf4mGdHmHbn9/bYaJhoh8jIV0coZ9jG+MeW6Kdo2Fc3p+gIV8k3aPepZqfoOFeJ10kHCDm4CEi4Zwj3R/fnN0c32McISJiId0gnd4iHR/hHmGeIBzb2xnk317i4Bthn6Ef4Z4gniJcYaMeXaBh39mhXh/fHJuYYd6gG+Edph+gYKAg35xfnV4fomGbXh4en6Hg4eBenSFeIWMXImNlppxg5yEdJh+qGaYe1COcpiNcoZybmeNqHytfLJdfH13cKRteHWDrYyZo4JsoGZ2Znxng4yUUrWPlpGBgI1jkoCYjGSgi4ZdaFZct4SIjIV9Z4akaIBxkm2lW3yLZ3yPdGpOilWXfGdtWKFdZnGfjpl5k42Gd3xxfIByhY+bZXlugYB3b4CAeX+QcJKCWJaWm5qMl4tqa55pl2aXgUZ2XqKXe2aAfY1/o2ysh7huiYZ0cLxnpnaBvouDkYJnqnCOc2VXbYWbXpyVkY10bnJzkWWNjmaFfHpmaGVTq5B3nXdnc3yYfopyhmeVVZynY2+YjoNJkF2Ie1JcQ4xud1mSba9/gZJ2iIRXZ31klJSDW3RpYoJ8d4V4eW6ZfYCJ"},{"ep":1,"loss":0.19078,"b":"TXBxYHNnjXRmaYCQpUSeaWWOkoCFU3ptgXBwl2atX4tCf3mmap9snE6ioHtxilxijkN2alB8P1KXXlyPlJJfkmKDnVJ8eFKQVlRPTFxGllV1eWU5lVh8goBpZW2XZZqIim9oiZxbbG1xioVYNWlna1OQWbt0kW1qoG5vjVZpWXqwZGRefISHnX6TZmt5T3KAY250Y2hzf3N3aYCZjFaEY4CGkXOGZ3RhjoRrfmmZZX1eeXmlh4V5m2eXj4J8fmBvdFtwdlmGT02TbVZ/ipdzlWWJkll2eGSIamZXV3BYgmh8gHZJllh1j3t+ZneVhomPlW9zfZx3ZntxjZhvVHFzdV+LXaB9lG1qm2qMiWF1V3OgfWZ1hod3k3KVeWx+Z4J7U21pZXNdlnFdfnCPrU+kbGqYk299So57b2B0l2ygYHZCinOXYp1yg1idjnRhk2Fui0CAZ2B5Q2CHaWiVmIVZiXWBll+KdlWMWFNaXl5UnU57YF1QhGN2Z3pjbnaOYZ13iHpckZliaGx3hn5WQmRpY2N/arVsiGx1m3tvll9tZX66YG9hhXqUnYyVX3FwR2x7VnBvY29hlHZic3GNok+daHKblHV6Sol5eGtwlm+ZX3xCgHqfZp5viFGbkXFtjmpoikl3cF+BSF+JaGCOkohZjm1/lF58d2GLV1xdW1xVlU93amZKkWZ0dIFkcXaKapN2h3Zdj5RjcXdzgYNXRGlsbmWBa7Nvhmt3lXRul1tzX3+sZWtkg3qVnoySYmtvTXOGRHRzdYpWkntfdnuGt0mvdFCeiod/S42AaVGGrm61apI6hnGMUqdqfVOdoXdvoWhjnDd4X19qS3WRVYmimYFWhndnoGqRf0iiV1lOVkxFslR9bmVOeGyHXHdlfG+aRpZ3dHNjholQelt9fl9OM3NcXliTcrhri3x8kH1ejF9oa4O8U2xXgnmTkY2JXnhzQG18RHl2d4VhoW5PdXeBrU2uc1Oag4WCSoGMdGZ/qWOrbYhAkHWQVLNrk1ScpHBfmWxjnDmEbFZnQHKQYXSoln5Lf2lun16JgU2WTVdVWFVCqFd2dGJIg2Z4Z3preXGNSKSDdmtilptUe2VxfFREL2VrakyEX8Buf396m4RViF5mbYS1UmpZeXeempWJX25yQ2WC"},{"ep":2,"loss":0.16342,"b":"NllfR2hLcGtnUmyPqSyaYlOYooJqO3tYa0p2nnfHW50nY2ykTYNffDiroH2KiUdHiClWWkODP0qaP1aRjIxXnk9nqlhyZzOnQ0Q3ODs4nT1uc14eilJ9dXBlZWGeRYRffWdNcIZWfWVmenlIH1tGWlqzarltlGBdkFNhh0dsQXK0W09DeX95k21/Vm5fMGJ3Ql9oTF1hcm1wUXKOmTaHYFyLnnxvRXJRdWRvj3e7W580ZXeiYYRkg0KhooSRgUhMgj1bY0eIREKZR1GJi5pomk1zpFFxaD2ZVE4+QEhAlEhufGQkiVV/hXZnY2KcWYhqgW1YdYxdfG5ofIZOKV1LYWKtbLJ3lGJXkU9sgFZyR3mhblBNdIVtjWl+ZWppQm18PVRTSF5BgmlYbl6StDOgWWCdol5pMZJhWz5rlXe2WHkudWKbTohkaEqmhnVtkUdafidkUlF9PFKFTlqLlIFNkGpzm1uDZTuURj5ASEJMozd1S042eVFxV2pdbWmTUYtXgXJDfpBkaF9vfYNHLlVKTGyXeLVci1dnkWFpmk9rSm7FVltLhnCGmHyRTGlaLGFsPlhZS2BDg21aZ2GPrTSeWGOgn2ZpMo1jYEVrmHqyWoEucGeeT41hbEWii3J2j1FWgSxgWVGAQVaHTlmIkIJMkmVvml17Z0OURUZDR0BLnzpyU1U1glVxXnBfc2mQVIRYfm9FfYpicmZteIBGL1tNU2yYebNdiFlri19lmU1uSnC7VlpNg3CKmH6NTmVaMGZ1MGFhYIQ8fHZaZG2AvDKvakGhjoRsOI1tUzKHtX/MbqQrcWCGO5ZaZEegnnqBoVdNmCJeS1JlTXmTO4mbknZKh21SpHOLcDGsRkg5QTI+u0d1YFo4aWKGSmhjhGKbMIBaZGlPbnJNiEx0b1JBIWtCSl6ugrRciW5zfmlPiFJmV3bAQ1xAfG6HhX58S3NgKmBvL2BgXoI7g29RZGiAuTKxZ0WkjoFsNYp1WDWDs3jIbpordF+LOZpbbUWim3N2nllNliBgUE1lRniRQHyfj3BBh2dSpW+FcTOqPUY7QTM8tkRyYFk0cl57TGhog2WUMINcZ2NLdHxShlJub049IGRJT1and7dag251hG1MikxlVXPBQVpBfWuRjYN+SW9cKFtx"},{"ep":3,"loss":0.1345,"b":"Jz9EL1QtXk9NRE6Lnh2USlybomhUKHFOXTBjjn7NZYokUE+mN2ZSdjqrgnWBdjY5ahZBVDB8OkiQOzeCdW49mz1ao1VeWCWfJi8vLi07ijFjWUwTiThaaFd1ZFyMOmtGd00xYYpwe2tSa2k4FkI+TVq2aa9UgUlThUZUhTNlM1O5RT00dmd4k194PltCG0phLkVNNEo/Y1JVQlOJkSODTF6SoWdWLWtJZUVhhn/EYZApVF6jRWxWeD6ki3uLczg6ayFFXTWDPD+QPzaCeYBKmTphok5fWSuYMjgzNTM9hjZjZVIVhj9hdmByY1yORnNMeFU4aY9vfnNUanI4GkM+VGK0bq5hhE5Oh0JafkBtN2CnVz06cW9vjl90TFpJJVNrKTw8MksrakxFWEaOqSKWRl+cok1TI4JRTylghnvDY28pYkmXOWhYX0uncnRrfzJGYhRLSzp2N0x/Qz6FgGs6jVBhnVdyViWVKyswOjFIli5qP0AfcDhXTlBya2GJPnZCeFgtaZR7aV9ZbWw1HT08P2ildKtNfkdWiE9cjz9lOlTIRkQ4gF97kWeCO1s/GUlVKj9BNVAsalBHVEmLpSOVSF+eoFVUJX9TUyxii37DZXgpXkyYOWxXY0ild3NzgDhDZxZJTjt3O1CDQkGEfWs7j01dnVpuWCiYLDAxODBGljFpRkYfdTxZUlRzb2GIPXFDdVYvaI53cWNZamg2HUI9RGandqpPfUpZhE5ZjT5nO1fCRkQ5fmB9kGl/PVtBG0xbIkJEPW4kW1hMUFKBtR+lVkWflXBVKoFWRx16pojZdZomWUWIKmlRXEalhH2DjTk8eBFEQDtjR2yQMWSOfGA8i1NGpHJ4XB2uKy8qMCU8qzpsT0oeZURsQ010e1yUJWZAY1M1VXJlhU5fZkw3FlA0PF++f6dMglVedlFLgD5hQFbGN0UvemB3gGNxOWpEF0hUIUFCO28hXVdIT1CCtB6pVEihlHBVKYFaSRx2pobYdZUlWEKNKWpPYUSngXl+izs8dxBDQThjRW2PM16MeVs2jFJHonFzXB+sJi4rLyU8pzlqTUgcbEFlRE12e1yQJmRBZU4zV3Rng1BcZkw3FU83Plu7ealIf1JgeFRJgzhfPlLIM0Qve119hWRzNWZCFkZU"},{"ep":5,"loss":0.09128,"b":"FSEiGjAYPignLihmeRFtLlmBiD41GlAyNhdAZpPMjoQ3PSl4Hjs5ZVqRa3l5URwlOgouRyNcRlF6Nx5eTT8rcChRhk1SPhN1ExgsMh5VeDpONSkMVR0ySzR+dE5jKkcnUi0aTX+ehm0/Rj0eDSEmM2+zhYkzVCo0YC02YTdoRDOnJyMeVjtVaz5VIzgiDCczGCYqHywjQysuLSxocBVhMlZ9ikI2HU0wPSNFZZPHiI43QDV2JUE+ZVmNeH+HVB4lPw4xUiZkSEl/OCBoU1E2cyZQi0hVQBV6Gh4uNyFPeDxQQzANVCM7WTp7cU9pLlAqUjQeU4OXjHVBRkAdDyIlOnS2iYxBWjIyYys6W0VyRUGXNSQiU0VQaEFQLzwnEC4+FB0dGiwVPyQiNiJogRJuLFeBiDAyF1gxLBI/YJDJkHE6RSJqHDY7UmqRYXlpVRgpMwgwPiZXRVRuOCFhUDooZjBThU9eOxByFBQoNx5ehDZRJyIQQhsvOSyDd09hJ0ojUC8XTIWneV9BRzocDh0iKXarjIMuUikzYDA5Yz9nSDG3JSQeWzZSZj5YITkfCiQpFB4eGy4VPyUkNiRoghJvLVaChzMzGFgxLRJBY5HKkXY5RCNqHDY7U2iQY3ptVxkpNQgwPiZWR1ZwNyJiUDopZzBRhVFePBB1FBUpNh5dhDhRKSQQQxwxOi2DeVBjJkgjTy8YS4GlfF9CRjkcDh8iKnWujIMvUyo0XzA5Yz5oSDK1JSUeWzdTZT5XITogCiUrEh8fHD4SNSwpMipjjg97NEuCgkQ1HFoxKg1Ldp3ZmJM3PSFnGDQ3VWCQaYN/XRolPgcsNSVNUGl9LS9fTzYrajNFhmJhPA+CFBUmLRhWjkBTLSYPQx47Ni19fk1sHT8jSS4bP2qXilZFRzQhDCcfKHK+kYEsWCs2VjA0XjljSS+3HyYbWThPXzlSHkIiCiUpEiAfG0QQMy8qMSxhkQ6CNUuDf0s3HVozKgxLfKDcm5o3OiBrFjQ0W1yQaYOBXBwkQQcrMyRKU2+BKzFaTTIpbDREhGddPQ+CEhUnKhdWjUJSLiYOSR47Ni57gExrHTokSSwcPGOUjVVGRzUjDCsgKHDAkIEqWCo5VDEyYDJfSSy4GycaWTdRYThTHEEjCiUq"},{"ep":8,"loss":0.06753,"b":"DRMUDxUXKxUTFxQ2Nws3Il12dz0oFyYbIRQoWJe5sZBeNBtJEyUoc2J7fHKBMBITHQkoVR9WU1B4PAwxKCUrSBVac0RHNA83CxA5PBlga0dAMxcHNBAfWTF1e01ALykXLRcSUXunkn44JiIOCRAYNnqnkWslKBYbNxccOUNqVC1dFxISKx8xQScwGRkSCRYgERkdFRQnMhgbGBg9NRAtKFJyfT4oGSgbKCUzWJm2pZ1VOCtGGywzamR4jIGXOBQVJA8uZyZgUkSBPQ9HMj1DUBVPfT9VORBHFBg8ShxRbUdJSSAILxgsbDdudE9PMzgZLiAXXYOZmog/JyQOChEWQIWxnXE8MyEaPRciNGB8V0ZPKxMWLCsuPSwsKiEXDR0tCg4ODhYPIRIQGhAzRAk5I1F0dDIlFysXFAksXJvEvYdjOBEyDRonUXR8cnl1NAwTGAUlOCFIW2FtMRAwJhsnOxtVdlZZLQk5CgssORVtiUpEIBAJHQ0eNCN+h05BHyMRJRYPP26uils7IxoNCA4QI4GpnlocJxMYLhcbNU1mXCZ3EREOLBgnMiAtExsPBhETCg4ODhYOIBIQGxAzRQk6JFF1dDMlFywXFAktXZzFvYljOBEyDRknUXN8cnp2NQwUGAUlOCFHXGNuMREwJxsoOxxUdlhaLQk6CgssOBRsiktEIBAJHQ0fMyN+iE5CHyMRJRYPPmyui1s7JBoNCA4QI4GqnlkcJxMYLhcbNU1mXCZ3EREOLBknMiAtExwPBhETCQ8PDh0NHRUTGhMzTghDKU12cUEoGy0YFAczbabRwKBhNRE0DBklVmp6dYKHOQ0THAUjMR9AYnJ7KhUuJxopPh1LdWZbLQlBCgsqMBJmj1RGIhIIIA4kMiN4i05IGh8RJBYRN1yllVc9JRoPBxIQI3+3n1kbKxQaLBcaNUZjWiN6DxINLRonMR4tEh8QBhITCREQDicLGhoXGRgyVwhPL0x3b1UsIC8ZFQY4frDawbZhMBE7CxojX194d4iWPA8SIgUiLR47aIKIJhorJxkqRB9Fc3VZLglICgwrKBBhkF5GJRQIJhApMyVxjk1NGBwTJRYUMU2boFY+JxwTBxcRI3vAnlsZLxQdKhkZNz1eWCB8DRQNLhwpNB4uECITBhMV"},{"ep":12,"loss":0.05532,"b":"DBASDAwdKBANDQ8hFwkeHGB4fT4lFBQTHxweTI6utI1jLBw6ESInlGF+fmmDJxEMFAwvfCNiRTd9UgUeGB8xTA5eaCs/QxMcCA9NThxUSzdESxQFMQwdhkRrZEZBSR4THw8TbpaciptBHBoIBwoWSHiljnsrGBASJg4TKjVlUDUkFAsPGBYlMiEjGQ4OChIgDxYeFAw2LhMYEBMqGxEWI0RugDcfFBkSIjIwUZy1p6dOMjEtGyc7eXV3lZCpNREOHBY+lDRkRTCQTgtBKEVsWQ9AcSlsTw42FxxVcx48VTRidCAGHhk+mUFZV0xpRzQTHx0dhJ2BjqBaHhkJCQwQVJe+soNZJyARLQ4aImyHX2IhMw0SHCYdJyYcNhsUDxotBQgHCA0MFAsJDwkZIgUgIk11djEjFhcMCgUqW5LDyntwOQoYBw4iSXGEc3FmLAcKDAMhLSBMYV9gLAoXEw4gLBVeflVUKQYbBgYlMhJ3lkVAGQkGDgcZKCKKjEo8GRIJEgwMN2mwhk05FQ0HBQgJHnelmVAUEwoNFwwPIUVhWiI+CAkIFgwUGhMbDg8IAwkJBQgHCA4MFAsJDwkZIwUhI012djEjFhcMCgUrXZLEy3txOQoXBw0iR3CEcnJmLQcKDAMhLCBLYmFgKwoXEw0gLBVdf1hUKQYcBgYlMRF3mEZAGQkGDgcaJyGLjko8GBEJEgwMNmiwh0s5FQ0HBQgJHXemmU4UFAoNFgwPIUZhWiE/CAkIFgwUGRMbDQ8IAwkJBgkJCRYKEQ8MDw0aLQUtME95dE0sHxoOCwQ4e6bVzaV1OAsdBw8iUV58dH+FNAkKEgMfIxw/aH14Iw8XFQ4iMBZNfXRXKAYkBgcjJA5qnltCGwsFEwkgJiKAlk5CExALEw0PK0+kmkk4Fw8KBAwKHnO4lk0SGAsQFg4PJD9fVB5FBwsIGA8WHBMdDRMKBAsLBgwMCioJDxkTDxUdPwRFRlR/c348MR8RDQNLpL3lztB7NQ0oBxEgYUZwdY+sPg0LHQQcGxgyb6KZGxgWFw8jNxg8eppYJgcyBgkiFwtao3tEHw8FHgwrJiRxoVNKDg4OFg4VITSUskk2HBMRBBcMIG3LkEsQIQ0VFxAPKTVcSxlNBg4IGxMaIRQhCxoPBQ4O"},{"ep":20,"loss":0.04071,"b":"Cg0QCQgbJAwKCAwWCwgPDlJ6ejkVCgwOGhoPPp69t6NQGRkrDx0mv4R3cXOZIw8IEA1JtjRTLSGYdgQWERtMdw5DOxFVbhYSBw93gCMxHR1pdhMDKAstv1g6MEBtcxgPFgsaobh/d8RyHxQGBgcTT4+7t6s+EQwMGwkOHiRXWz0OEAgMDhIaJBkaGAsLCg8dCxAUDggiIA4RCg0bDgwLETZvcysPCQ8MFhsYS7HNubo9Gh4cEhs7pqJwgaa2LQwJFBJlwUlGLCauaQgsGzKUhhAnOxOWfw0iEReEpx0hIhyWkxgFExRhxUIqJkyiZyQNFBQstblgc8KZIxEGBggNW7XT17JpHBYLHQkSF0pyc1wQIAkMERoSGRkUJxQOCxIeAwMDBAgKDgUECAQLDgMRFkVwcSEaDgsGBAIgPXK0xlFgNQUJAwYaMWmeg1U8IgQFBQIUFh5oeks5HQUJCAUOHRSCkUQ4GwMKAwMUGxOYpTcqCwQDBQMPEh+hmT4qDQcECAUHH1e5ijwpDQYDAwMFE2CUlkUKCAQGCgYIGEJhYyEdAwQECgUJDAwUCwgEAgQDAwMDBAgKDgUECAQLDwMSF0VwcSEaDgsGBAIgPnK0xlFgNgUJAwYaL2mehFY8IwQFBQIUFR5oe005HAUJCAUOHRSCkkY4GgMKAwMTGxOZpzgqCgQDBQMPER+imz4pDAcECAUHHlW5ijsoDQYDAwMFE2CUlkQKCAQGCQYIGENiYyAdAwQECgUJDAwUCwgEAgQDAwYHBxYKDA0KCQoOHQMtQ2B9eF5ALREJBgJPla/XzbeMSwoSBAkiQUB0dYCTPQgGDQISCxI7bp18FQsLDAgPGxJIkZxKEwQWBAUSCwtruX4tCwcDDQYWDh2QuVcpBwcHCwcMEzexrzodDwoIAwoHGme1fDIIDwcLDAgKIk5rRxcmAwcFDgkNEhAYCw4HAwcHBAkJCCIJDBQPCQ8QJwNEZnGEe4hdShULCAJuvMbiz9ihVw0ZBAsmSy9hbZK6TQsGFAMRCA0rab+fExAMDQkPGRE0kMFSEQUfBAYRBwlXwaMuCwoDFAkZDR2IxmMoBQcJDQkPDiyvvjoYEAwMAhAIHWjCbSsHFAgODQoLKlFvOhQqAwkFEAwQFhMcChIKBAkJ"},{"ep":35,"loss":0.0325,"b":"BQcIBQkQFgkGBQcLBwQLC1iJhlMSCAcIDQsISr7VzshoEw4ZBw8bxo5hUXS5LAoECQdAujQpGh+1hgMJCQxBiREhHg5mfxQJAwhpiCAZDhp5fQwCGAYnw14fHkKGcAsJDAYUnLqAd8aJJAsEAwUNOZDFx7s6CwYIDgYIFBVHVDAKBgUHCAkPFg8UDwcGBQgNBQgIBgcREQgHBgcNCAUGCDFubSgHBAgHCQkIScXf08g/DgwOBwwwvL1wcKzAKwcFCglt2VEiFyHGdwYSDRaYrRYSFgywoQoQBw2PxhgOCxWzog4DCgpp2TwREFPHeREHCgkryLtUbc3DLwgDBAUKTbja6NBuEAkGDgUJDShmfU4LCwUGCQsKDQwQGAwHBAgLAQICAwgSEQMCBAIEBgIKDTRvciMQCAUDAgISHVGrrzg9IwMEAgMMGFa3nzogFQICAgEGDCSXoTMZEQMEBAIEERiqsC8WDwIEAgEHDxm4tiYQBgICAgEGCCW0qicVBwMCAwIDDT+zli4YCQIBAgIDDkSUlkAJBAIDBAMFEjhpbTEPAgICBAIEBgkSEQYCAQIBAQICAwgSEQMCBAIEBgIKDTRuciMRCAUDAgITHlGrrzc9IwMDAQMMGFa3nzsfFQICAgEGCyOXojQYEAMEBAIEERiqsTAWDgIEAgEHDhm4uCYQBgICAgEGByS2qygUBwMCAwIDDT6zly0XCAIBAgIDDkSUlj8JBAIDBAMFEjlqbTEPAQICBAIEBgkSEQYCAQIBAgQFBhEPDQoHBgYHDgIvVnCBe2RSOQwFBANprsLVzsekYwwJAgYqOzhkbpGpQgYDBwMNBAsrYreEEAYGBgUJCQsyn71GBwMLAwQLAwhizZQgBAQCBgQNBRqfzVwVAgQEBgUJDD+/rTMLBwUEAgUFIXa0Zx0ECAQGBgUIK2xxNhUSAgQDBwUIDRQWDAkEAgQEAgQGBxQODQwJBwcIEAJBdIWIgX1wUw0FBAODxs7Y0de7eA8LAgcvQi5VYpe9TQcECQMMAggiXcuWEAcGBwYIBwoqotNGBQMMAwULAgdd1a0eAwQCCQUMBBqm2GQQAgQFBgUJCT3HszEIBgYFAgcFI3e0UxYDCAQHBwUJNXFtKxATAgUDCAYJDxgYCwkFAwUF"},{"ep":60,"loss":0.02704,"b":"AwQEAwcJDQYDAwQGBAIIDmGip3gWDAUFBgYGU8/g4+KTGgsMAwcQsX09MWDTQwcCBQMusSMODxbEmQIEBAYyhw4MEQtwihEEAgRJiB0MCRl/gwoBDAMYvF8ZFkWSWAYFBgMKf8GRd8KLHgUCAgMII4TEyrcrBgMEBwMFDRA0RSEHAwMEBAQJDQgMCAQDAwQGAwMDAwUICAQDAwMGBQMDBB5aWRgDAgUDAwMGQ8Pk5scxCgUFAwUuwsuIjcLAJgQDBQZi4EUODybTXQYIBg2VuRIHDAy8ngUIAwmJyg4GBhi1owkCAwZr3CUKDFTRYwgDBAUqyK1Qc8TOMAMCAgMHUbri7tJuCgQDBgMFByp9iUQKBAIDBQUEBggNEgkDAgQEAgICAgsbGgYCBAIEBQIJCTJteCUNBQYCAQMKDkirkzQnEwQDAgMEDEy9njAXEgICAgECCTC9tCAKDwMCBAICESLNtRwIDQQCAgEDDSLNthoFBwICAgEDBjCvpRsLDAMCAwMCBzWqkCoWCwQCAgICCkaYnkYOBAECAwIHFC9pcj8OAgICAwIDBgkbGwoCAgIBAQEBAgsWFAMBAwECAwEHCSdwdSoKBQMBAQIMDzyztTUpEwMCAQIEDUm+rDUVDwEBAQEBCBymuTALDAICAgEBDBKuxicHCwICAQECCRa7vyEFBwIBAQECBB/Hsh4JBQIBAgECBTa2nycOBgEBAQECDDSkjToMAgECAgIEDTFvazEKAQEBAgEDBAcSFwgBAQEBAQIDBQsNCgYFBAMEBgIlSV53d1E8KQgCAgRvssTW3MigWgoDAgMtPD1le62nNAMCAwMLAwUWXcWECwQEAwUJBAUbp8dGBAEFAgQKAgRU05McAgIBAgMLAxCly10SAQMCAwMJDEfFqjIGAwICAQIEJoPCaBUDBAIDAwIHJnx4MA0JAgICAwMECBMSCgcCAgICAgIEBg4NCwgGBQMEBgJJhYySkYiBXgoDAgWY0tPV3NzQjBEFAgQrOCNCVZzASQUCBAMJAQIRXNWNDAMDAwQFAgMaueA7AgIFAgQHAQRk5LAWAQIBBAMHARXA4GQKAAIDAwMGBkjYsSwDAgMDAQMEH3i0QQsBAwIDAwMIOntgHQgIAgICBAMGDRkSBwUCAgIC"},{"ep":100,"loss":0.0173,"b":"AQEBAQMDBAIBAQEDAgECCmC1w3ILBwMCAgIDWefn7u2TFAYEAQIKmHMkG1rmSQMBAgEovhwEBgrWlwICAgNEogsDBQWWmgYCAQJFqw4EAg+jiQcBBAEWzEkOCEm8SAMCAwEFesKffs2mEQIBAQECEZfj4rAfBAECAwECAww7OhUEAQEBAgIDBAIFAwIBAQECAQEBAQIDAgEBAQEDAgEBARhYWAwBAAIBAQEERNfk8MUcBAICAQIu1c+QltTLGQIBAgNd6jUFByTjRwMEAgegyQkBAwnKjQIEAQWezQQCAhLHlQUBAQNs5hgFB1TbUgMBAgIf1aZbgNLTGQEBAQEESc7x88xTBgIBAgECAyWTdCwHAgEBAgICAwQKCAQBAQEBAwMDAg8YFQoFBAQFCAMKCC1MUysMBAQCAgYICE6vcjUnBwMFBAMCCHzLgzoUDAIDBAEBB1ncohoDDwUCBgMBE0byrgYCDAYCBAEBC1v0kAUBDQUCAwEBBWrsUwQFFAcEBQQCB3nWPgkSFAcEAgMDGXetQiQXCQICBgINHFBnVScUAwMDBAQDCQcfIRMFBAQCAAABAQUJBwEBAQABAQEDBBVajysEAgEBAQEICji/1kggBgEBAAACCUTAt0EaCQABAQAABQyfuyUHCAEBAQAACQepyhcCBQABAAABBQvDtQ4CBQEAAQAAAxTdoQ0EAgEBAQAAAjvilBMHAwAAAAABBz3dfRUGAQEBAQECBTONQg4FAQABAQEBAgMLDQYBAAAAAQIDBAkLBwUFBAQDBQMoOC0+ZVo0IAQCAgaLuKrS6d2/TgcDAgM4bVNuqNq0JwICAwMKAgIKatyNCgMEAwYJAgIZucYwAwEEAwMIAQVk24QOAgIBAgMKBBXOuikLAQQEAwMKDnLigA0EAgIDAQIFNqrgLgcCBAMCBAIKKa+NIgQIAgICAgQDCxYWCAUDAgIBAQIDBQgJBwcIBQMDBQJZkpWIl5eNVwkBAgat3t7P2uXghw4EAgMoLiEzPa3JOwICAwMGAAELWtx9BwICAwUFAQIhwdopAQEDAgMEAAWa6X8MAAEBAwIFASDk2C8GAAIDAwMEBWvxjw4BAQMDAQIDIqnOIwMAAwICAwIMT59mDwIFAgICAwMEDxgSBAMCAgIC"},{"ep":160,"loss":0.01228,"b":"AQEBAAEDBAIBAQECAQEBB0260pQOBgMBAQEDZO7p8vewFQYCAQEHqWwUD1vuTAIBAQEuzBYCAgrboAIBAQJSvg0BAQSguQYCAQFEzxQCAQmuogYBAgES3lsLBDrNTgIBAgECf9yxec60DQEBAQEBC5zv4qQVAwEBAgEBAQ85LwsDAQEBAQECAgEDAgEBAQEBAQEAAAEBAgEAAAECAQEAAAxMTgcAAAEBAQEDO9/p8bYLAQEBAQEr49GVqtelCgEBAQJq8DQGAybdKAECAQS30ggBAQfScwECAQO10QQCAQzdggIBAQJ+6xMEBFDnOgEBAQEd3aBfkeTVDAEAAQEDO77499Q7BAEBAQEBAiSbex4GAQABAQEBAgMKBwIBAAEBAQICAwwXJgwEAwIDAwIGBR9idDwIAgIBAgQDBTKQhzYUAgEDAgIBA2m1ejULBAEBAgAACVTYwRgBBwUCAwEAGVTzyQIBDAcCAgABDnX5kAEAEwcBAgEBBJn6OQEDGAQCAwEBBq3tIwIPEwMCAQICG62tHw4UBwECAwEKGldSKxANAgECAgIDBgQODAgCAgIBAAAAAAMJEAIBAAABAQECAghPqzwDAQAAAAEFBhqY41cTAgABAAABBDaqykUSBAAAAAAABQqg2SsDBAEBAAAACgjD3AwBBAEBAAAABg/lxgQABAIAAAAAAh7ypAMCAgEAAQAAAT/zgAMFAwAAAAAAA1DpXQYEAQABAQACA0OUKQUEAQAAAQABAgMLBwMAAAAAAQIDBAQHCQUEAwICAwMZFxguUzcTCQMBAgaMvKq86+W9LAQCAgNNf2h4xPHOIAICAgMHAwEFb/GRCgIDAgUIAwENsNknAwEDAgMIAgNu1GgGAwIBAQIJBxfdtRAEAQICAgIGGY7rYQIDAgECAQEEVezhHgICAwICAwINTtajEwIFAgEBAgMFDycZBQMCAgEBAQEDBggLDAkIBQICAwN6tLassK+jWAgBAge35OLK1ujpbwsDAgIjHBEcJKnCIgIBAgIEAAAHWeRZBQECAgMDAAIiyNcUAQECAgICAAay7WIDAAEBAgICASv22xUCAAECAgICBI36hgIAAAICAQICHdLQDwAAAQECAgELUqlYBgACAgEBAgIFDxQMAgEBAQIB"},{"ep":250,"loss":0.01037,"b":"AQEBAAEDBQIBAQEBAQEBBE/J4a8SBQMBAQECZfHo8/rGFQUBAQEFtl4LCmPzTQIBAQEx1BEBAQvbrQMBAQFWzg0BAAOgyQcBAQBD3hkBAASusgUBAgAQ520LATbSXAIBAQECi+y2ctW5DAEBAQEACqvz458SAwEBAQEBAQ8vJgYCAQEBAQEBAQEBAQABAQEBAQEAAAABAQAAAAABAQEAAAY3PwUAAAABAQECOubq88oKAQEBAQEo7uKUr9uzBwEAAQF18zsFASzaKwEBAQO/3wkBAAjRdwECAQK/2gUCAAnjhAEBAQGH7xYEA0LrOgEBAQEd5K5fiuXXCgEAAQACOMH6+No0AwEBAQEBAiyiihoEAQABAQEBAQILCQIBAAEAAQECAgcWNxMDAgECAQICAhVznlcHAQEBAQMBAx+Ln0QNAQECAQEAAlGZYy0GAQABAQAACT3R0REBAwYBAQAAHVTyyQEADgkBAgAAFIr5cAAAFgkBAQAACLj8HgABGAMCAQEABMz1GQAOEAIBAQEADb+1EwUQBgECAQEGDkpDGgcIAQEBAQECAwIHBQMBAQEBAAAAAAEKHgIAAAABAAEBAQROv0wDAAAAAAEDAw2I6VkHAAAAAAAAAySWz0QGAQAAAAAAAwew5ykBAQEBAAAABwfd4AYAAgEBAQAABRLywAEAAgEAAAAAAiv5mwEBAQABAAAAAEX5fwECAgAAAAAAAVLwVQICAQABAAABAUKTIgIDAAAAAAABAQIMBQIAAAAAAQECAgMFBQMDAgEBAgMTDxYpQicLBAIBAQeWurPB6eC2FQMBAQNReWR/xfHKDAEBAQIFAgEGa/N4BAECAQMFAgEUsNkXAgECAgIFAgKV1lMCAgEBAQIFBRbuvAgBAQECAQIDFpbyWgECAQEBAQEDWPbnEwEBAgEBAQEMXNyqDgACAgEBAQIFECQbBAEBAgEBAQEDBgkRDgcHBQIBAQSUyM3EysSxWAcBAQm/5OPJ2ertTQYCAQIjGQgQGqO2DgEBAQMDAAAEWeJCAgEBAQMCAAEk1MwKAQEBAgIBAASx8lgBAAEBAQIBASv63g4AAAEBAQIBA6L8igEAAAICAQEBFOHUCQAAAQEBAQEHM5xFAwABAgEBAQEECQsGAQEBAgEB"}]};
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,big,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,Svg,arrow,cap,pct,sig,nn,pick}=M;
const {IMGS,pic,rowDiv,cell,G,D}=M.pic,W=M.AEW,TC=[C.blue,C.orange,C.green],TN=['"0"','"1"','"7"'];
const X=IMGS.map(v=>Float64Array.from(v,x=>clamp(x,0,1)));
function unpack(o){const bin=atob(o.b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const a=new Int16Array(u.buffer);let k=0;const Wm=[],b=[];
  for(let l=1;l<o.sizes.length;l++){const w=[];for(let j=0;j<o.sizes[l];j++){const r=new Float64Array(o.sizes[l-1]);for(let i=0;i<r.length;i++)r[i]=a[k++]/o.sc;w.push(r)}const bb=new Float64Array(o.sizes[l]);for(let j=0;j<bb.length;j++)bb[j]=a[k++]/o.sc;Wm.push(w);b.push(bb)}return {sizes:o.sizes,W:Wm,b}}
const NET={};const net=k=>NET[k]||(NET[k]=unpack(W[k]));
const lay=(n,l,z,last)=>n.W[l].map((row,j)=>{let s=n.b[l][j];for(let i=0;i<row.length;i++)s+=row[i]*z[i];return last?sig(s):Math.tanh(s)});
function run(n,x,from,to){let z=x;const L=n.W.length;for(let l=from||0;l<(to==null?L:to);l++)z=lay(n,l,z,l===L-1);return z}
const mse=(a,b)=>{let s=0;for(let k=0;k<D;k++)s+=(a[k]-b[k])**2;return s/D};
const TEST=Array.from({length:30},(_,i)=>150+i);
const big2=(host,v,px,lab)=>{const d=H('div',null,host);d.style.cssText='display:flex;flex-direction:column;align-items:center;gap:.25rem;font-family:Figtree,sans-serif;font-size:.85rem;color:#ccc';pic(d,v,px);H('span',null,d,lab);return d};

FIG.aeidea=function(st){
  const ids=[150,151,152,153,154,155,160,163];let sel=0;const lab=H('div',{class:'ctl'},st);H('span',{class:'ctl-l'},lab,'Choose an image');const row=rowDiv(lab,6),bs=ids.map((id,i)=>{const b=H('button',{type:'button','aria-label':'image '+(i+1),'aria-pressed':'false'},row);b.style.cssText='padding:3px;line-height:0';pic(b,X[id],40);b.addEventListener('click',()=>{sel=i;draw()});return b});
  const flow=H('div',null,st);flow.style.cssText='display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.6rem;margin-top:.8rem';const res=out(st);res.style.minHeight='1.7em';
  function draw(){bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===sel?'true':'false'));flow.textContent='';const n=net('ae8'),x=X[ids[sel]],z=run(n,x,0,1),xr=run(n,z,1);
    big2(flow,x,120,'input: 144 numbers');const ar=t=>{const d=H('div',null,flow,`<div style="font-family:Figtree,sans-serif;font-size:.8rem;color:#bbb;text-align:center">${t}<br><span style="font-size:1.3rem;color:#fff">→</span></div>`);return d};ar('encoder');
    const d=H('div',null,flow);d.style.cssText='display:flex;flex-direction:column;align-items:center;gap:.25rem;font-family:Figtree,sans-serif;font-size:.85rem;color:#ccc';const sv=Svg(d,150,120,'The code: eight numbers');sv.style.width='150px';
    S('line',{x1:6,x2:144,y1:60,y2:60,stroke:'#666'},sv);z.forEach((v,k)=>S('rect',{x:10+k*17,y:v>0?60-v*52:60,width:12,height:Math.abs(v)*52,fill:C.yellow},sv));H('span',null,d,'code: 8 numbers');ar('decoder');
    big2(flow,xr,120,'reconstruction: 144 numbers');res.innerHTML=`Reconstruction error (mean of the squared differences, pixel by pixel): <b>${nf(mse(x,xr),3)}</b>.`}
  draw();
};

FIG.aetrain=function(st){
  const SN=W.snaps.map(s=>{const bin=atob(s.b),ims=[];for(let i=0;i<6;i++){const v=new Float64Array(D);for(let k=0;k<D;k++)v[k]=bin.charCodeAt(i*D+k)/255;ims.push(v)}return {ep:s.ep,loss:s.loss,ims}}),ids=[0,3,1,4,2,5],n=SN.length;
  cap(st,'<b>six training images</b>');const r0=rowDiv(st,8);ids.forEach(i=>cell(r0,X[i],64));const c1=cap(st,''),r1=rowDiv(st,8),cvs=ids.map(()=>{const d=H('div',null,r1);return pic(d,X[0],64)});
  const p=Plot(st,{W:600,H:210,m:[48,10,14,42],xr:[0,n-1],yr:[0,0.23],label:'Reconstruction error during training'});p.axes(SN.map((s,i)=>i),[0,0.05,0.1,0.15,0.2],'training epochs (each epoch goes once through all the data)',null,v=>SN[v].ep);
  const lc=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.4},p.g),dt=S('circle',{r:5.5,fill:C.pink,stroke:'#000'},p.g),PER=10;
  player(st,(n-1)*PER,8,pos=>{const k=Math.min(n-2,Math.floor(pos/PER)),fr=pos/PER-k,A=SN[k],B=SN[k+1],im=new ImageData(G,G);
    cvs.forEach((cv,i)=>{const c=cv.getContext('2d');for(let j=0;j<D;j++){const g=Math.round(255*(A.ims[i][j]+(B.ims[i][j]-A.ims[i][j])*fr));im.data[4*j]=g;im.data[4*j+1]=g;im.data[4*j+2]=g;im.data[4*j+3]=255}c.putImageData(im,0,0)});
    const l=A.loss+(B.loss-A.loss)*fr,pts=[];for(let i=0;i<=k;i++)pts.push([i,SN[i].loss]);pts.push([k+fr,l]);lc.setAttribute('d',p.poly(pts));dt.setAttribute('cx',p.sx(k+fr));dt.setAttribute('cy',p.sy(l));
    c1.innerHTML=`<b>their reconstructions after ${Math.round(A.ep+(B.ep-A.ep)*fr)} epochs</b> · error ${nf(l,3)}`});
};

FIG.bottleneck=function(st){
  const ids=[150,151,152,153,154,155,160,163];cap(st,'<b>originals</b> (images never seen in training)');const r0=rowDiv(st,8);ids.forEach(i=>cell(r0,X[i],58));
  [['ae2s',2],['ae8',8],['ae32',32]].forEach(o=>{const n=net(o[0]),e=TEST.reduce((s,i)=>s+mse(X[i],run(n,X[i])),0)/TEST.length;cap(st,`<b>bottleneck of ${o[1]} numbers</b> · mean error ${nf(e,3)}`);const r=rowDiv(st,8);ids.forEach(i=>cell(r,run(n,X[i]),58))});
};

FIG.bce1=function(st){
  let x=0.7;slider(st,'True value of the pixel '+K('\\Xs'),0.02,0.98,0.01,x,v=>nf(v,2),v=>{x=v;draw()});legend(st,[[C.pink,'binary cross-entropy'],[C.lg,'squared error']]);
  const p=Plot(st,{W:600,H:300,m:[40,10,12,42],xr:[0,1],yr:[0,2.4],label:'The two losses for a pixel as the reconstructed value varies'});p.axes([0,0.25,0.5,0.75,1],[0,1,2],'reconstructed value x̃');
  const c1=S('path',{fill:'none',stroke:C.pink,'stroke-width':2.8},p.g),c2=S('path',{fill:'none',stroke:C.lg,'stroke-width':2},p.g),ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-dasharray':'5 4'},p.g),d1=S('circle',{r:6,fill:C.pink,stroke:'#000'},p.g),d2=S('circle',{r:5,fill:C.lg,stroke:'#000'},p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){const b=t=>-(x*Math.log(t)+(1-x)*Math.log(1-t));c1.setAttribute('d',p.curve(b,0.004,0.996,400));c2.setAttribute('d',p.curve(t=>(t-x)**2,0,1,200));ln.setAttribute('x1',p.sx(x));ln.setAttribute('x2',p.sx(x));d1.setAttribute('cx',p.sx(x));d1.setAttribute('cy',p.sy(b(x)));d2.setAttribute('cx',p.sx(x));d2.setAttribute('cy',p.sy(0));
    res.innerHTML=`Both curves have their minimum where the reconstruction equals the true value, ${K('\\tilde{\\Xs}='+kn(x,2))}.`}
  draw();
};

const BOOT=(function(){const v=new Float64Array(D),seg=(x,y,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,t=clamp(((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-x1-t*dx,y-y1-t*dy)};
  for(let y=0;y<G;y++)for(let x=0;x<G;x++){const d=Math.min(seg(x,y,3.2,1.5,3.2,8.5)-0.9,seg(x,y,3.2,8.6,9,8.6)-1.1,seg(x,y,5,6.6,8.6,7.6)-0.7);v[y*G+x]=clamp(1.2-d/0.8,0,1)}return v})();
FIG.anomaly=function(st){
  const n=net('ae8'),R=TEST.map(i=>({i,e:mse(X[i],run(n,X[i])),x:X[i]}));R.push({i:-1,e:mse(BOOT,run(n,BOOT)),x:BOOT});R.sort((a,b)=>a.e-b.e);const an=R.find(r=>r.i<0),worst=R.filter(r=>r.i>=0).pop();
  const p=Plot(st,{W:600,H:250,m:[48,10,12,42],xr:[0.3,R.length+0.7],yr:[0,Math.max(an.e*1.1,0.05)],label:'Reconstruction error of thirty-one images, in increasing order'});p.axes(null,[0,0.05,0.1,0.15,0.2,0.25].filter(v=>v<=p.yr[1]),'31 test images, ordered by reconstruction error','reconstruction error');
  R.forEach((r,k)=>S('rect',{x:p.sx(k+1)-6.5,y:p.sy(r.e),width:13,height:p.sy(0)-p.sy(r.e),fill:r.i<0?C.red:C.lg},p.g));
  const row=rowDiv(st,14);cell(row,worst.x,84,0,'the worst digit');cell(row,run(n,worst.x),84,0,'reconstructed · error '+nf(worst.e,3));H('div',null,row).style.width='18px';cell(row,an.x,84,0,'the shoe');cell(row,run(n,an.x),84,0,'reconstructed · error '+nf(an.e,3));
  const res=out(st);res.style.minHeight='1.7em';res.innerHTML=`The red bar is the shoe: its error is ${nf(an.e/worst.e,1)} times that of the worst reconstructed digit.`;
};

FIG.denoise=function(st){
  let seed=1;btn(st,'Other images',()=>{seed++;draw()});const n=net('dae'),box=H('div',null,st);
  function draw(){box.textContent='';const r=rng(seed*19+3),ids=[];while(ids.length<7){const i=150+Math.floor(r()*30);if(!ids.includes(i))ids.push(i)}const noisy=ids.map(i=>X[i].map(v=>clamp(v+0.3*r.n(),0,1)));
    cap(box,'<b>images corrupted with noise</b>: what goes into the network');const r0=rowDiv(box,8);noisy.forEach(v=>cell(r0,v,62));cap(box,'<b>what comes out</b>');const r1=rowDiv(box,8);noisy.forEach(v=>cell(r1,run(n,v),62));cap(box,'<b>the clean images</b>, which the network has never seen');const r2=rowDiv(box,8);ids.forEach(i=>cell(r2,X[i],62))}
  draw();
};

/* ---------- spazio latente: autoencoder e VAE ---------- */
FIG.vaelatent=function(st){
  legend(st,TN.map((t,k)=>[TC[k],'images of '+t,'dot']));const duo=H('div',{class:'duo'},st);
  const mk=(title,R,codes,dec,start,extra)=>{const d=H('div',null,duo),p=Plot(d,{W:420,H:412,m:[36,10,10,42],xr:[-R,R],yr:[-R,R],label:title});p.axes([-Math.floor(R),0,Math.floor(R)],[-Math.floor(R),0,Math.floor(R)],'first number of the code','second number');
    S('line',{x1:p.sx(0),x2:p.sx(0),y1:p.ay,y2:p.ay+p.ah,stroke:'#333'},p.bg);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#333'},p.bg);if(extra)extra(p);
    codes.forEach((c,i)=>S('circle',{cx:p.sx(c[0]),cy:p.sy(c[1]),r:3.4,fill:TC[i%3],opacity:.85},p.g));const cur=S('circle',{r:9,fill:'#fff',stroke:'#000','stroke-width':2,style:'cursor:grab'},p.g);let z=start;
    const row=rowDiv(d,10),holder=H('div',null,row),c=cap(d,'');const draw=()=>{cur.setAttribute('cx',p.sx(z[0]));cur.setAttribute('cy',p.sy(z[1]));holder.textContent='';pic(holder,dec(z),96);c.innerHTML=`<b>${title}</b><br>the white point (${nf(z[0],2)}, ${nf(z[1],2)}) decoded`};
    drag(p,p.svg,(x,y)=>{z=[clamp(x,-R*0.97,R*0.97),clamp(y,-R*0.97,R*0.97)];draw()});draw()};
  const a=net('ae2'),ve=net('venc'),vd=net('vdec');
  mk('Autoencoder',1.1,X.map(x=>run(a,x,0,2)),z=>run(a,z,2),[-0.6,-0.62]);
  mk('VAE',3.2,X.map(x=>{const o=ve.W[1].map((row,j)=>{const h=lay(ve,0,x,false);let s=ve.b[1][j];for(let i=0;i<row.length;i++)s+=row[i]*h[i];return s});return [o[0],o[1]]}),z=>run(vd,z),[0.3,-0.4],p=>{[1,2].forEach(r=>S('circle',{cx:p.sx(0),cy:p.sy(0),r:p.sx(r)-p.sx(0),fill:'none',stroke:'#777','stroke-dasharray':'4 4'},p.bg))});
};

const gs=(x,m,s)=>Math.exp(-0.5*((x-m)/s)**2)/(s*2.5066);
FIG.kl=function(st){
  let mu=1.5,sd=0.6;slider(st,'Mean '+K('\\mu'),-3,3,0.05,mu,v=>nf(v,2),v=>{mu=v;draw()});slider(st,'Standard deviation '+K('\\sigma'),0.2,2.5,0.05,sd,v=>nf(v,2),v=>{sd=v;draw()});
  legend(st,[[C.yellow,'distribution produced by the encoder'],['#fff','standard Gaussian N(0, 1)']]);
  const p=Plot(st,{W:600,H:270,m:[14,10,14,42],xr:[-5,5],yr:[0,2.1],label:'The distribution of the encoder and the standard Gaussian'});p.axes([-4,-2,0,2,4],null,'value of the code z');
  S('path',{d:p.curve(x=>gs(x,0,1),-5,5,300),fill:'none',stroke:'#fff','stroke-width':1.6,'stroke-dasharray':'5 4'},p.g);const c=S('path',{fill:'rgba(255,255,0,.12)',stroke:C.yellow,'stroke-width':2.6},p.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){c.setAttribute('d',p.curve(x=>gs(x,mu,sd),-5,5,500)+`L${p.sx(5)} ${p.sy(0)}L${p.sx(-5)} ${p.sy(0)}Z`);const kl=0.5*(mu*mu+sd*sd-1-Math.log(sd*sd));res.innerHTML=`KL divergence: <b>${nf(kl,2)}</b>. It is zero only when the two curves coincide (${K('\\mu=0')}, ${K('\\sigma=1')}).`}
  draw();
};

FIG.reparam=function(st){
  let mu=5,sd=2,eps=0.3,k=0;const E=[0.3,-1.1,0.8,-0.4,1.6,-1.9,0.1];
  slider(st,'Mean '+K('\\mu')+' produced by the encoder',0,8,0.1,mu,v=>nf(v,1),v=>{mu=v;draw()});slider(st,'Standard deviation '+K('\\sigma')+' produced by the encoder',0.3,3,0.1,sd,v=>nf(v,1),v=>{sd=v;draw()});btn(st,'New noise ε',()=>{k=(k+1)%E.length;eps=E[k];draw()});
  const mkp=(H2,lab,xl)=>{const p=Plot(st,{W:600,H:H2,m:[14,10,14,42],xr:[-4,12],yr:[0,0.46],label:lab});p.axes([-4,-2,0,2,4,6,8,10,12],null,xl);return p};
  const p=mkp(150,'The standard noise','noise ε, drawn from N(0, 1)'),q=mkp(170,'The resulting code','code z = μ + σ · ε');
  S('path',{d:p.curve(x=>gs(x,0,1),-4,12,500),fill:'rgba(202,163,232,.14)',stroke:C.purple,'stroke-width':2},p.g);const c=S('path',{fill:'rgba(255,255,0,.10)',stroke:C.yellow,'stroke-width':2.2},q.g),d1=S('circle',{r:7,fill:C.purple,stroke:'#000'},p.g),d2=S('circle',{r:7,fill:C.yellow,stroke:'#000'},q.g),l1=S('line',{stroke:C.purple,'stroke-dasharray':'3 3'},p.g),l2=S('line',{stroke:C.yellow,'stroke-dasharray':'3 3'},q.g),res=out(st);res.style.minHeight='1.7em';
  function draw(){const z=mu+sd*eps;c.setAttribute('d',q.curve(x=>gs(x,mu,sd),-4,12,500));d1.setAttribute('cx',p.sx(eps));d1.setAttribute('cy',p.sy(0));d2.setAttribute('cx',q.sx(z));d2.setAttribute('cy',q.sy(0));
    [[l1,p,eps,gs(eps,0,1)],[l2,q,z,gs(z,mu,sd)]].forEach(a=>{a[0].setAttribute('x1',a[1].sx(a[2]));a[0].setAttribute('x2',a[1].sx(a[2]));a[0].setAttribute('y1',a[1].sy(0));a[0].setAttribute('y2',a[1].sy(a[3]))});
    res.innerHTML=`${K('\\Eps='+kn(eps,1))}, so ${K('z='+kn(mu,1)+'+'+kn(sd,1)+'\\cdot('+kn(eps,1)+')=')} <b>${nf(z,2)}</b>.`}
  draw();
};

FIG.manifold=function(st){
  const vd=net('vdec'),n=9,wrap=H('div',null,st);wrap.style.cssText='display:grid;grid-template-columns:repeat(9,auto);gap:2px;justify-content:center;line-height:0';
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const z=[-2+4*i/(n-1),2-4*j/(n-1)],d=H('div',null,wrap);pic(d,run(vd,z),40).style.border='0'}
  cap(st,'from left to right the first number of the code goes from −2 to 2; from bottom to top, the second');
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,clamp,rng,Plot,slider,btn,player,out,legend,cap}=M;
const AC=[C.blue,C.orange,C.green],AN=['A','B','C'];
const ez=t=>t*t*(3-2*t);
const Phi=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=0.3989423*Math.exp(-x*x/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-p:p};

/* ---------- tre macchine da provare ---------- */
FIG.slots=function(st){
  let seed=3,G;const N=30;
  const row=H('div',null,st);row.style.cssText='display:flex;flex-wrap:wrap;gap:.7rem;justify-content:center;width:100%';
  const res=out(st);res.style.minHeight='3.4em';btn(st,'Start again with three new machines',()=>{seed++;start()});
  function start(){const r=rng(seed*77+5),P=[0.35,0.55,0.75];for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));const t=P[i];P[i]=P[j];P[j]=t}G={r,P,n:[0,0,0],w:[0,0,0],h:[[],[],[]],t:0,reg:0};draw()}
  function draw(){row.textContent='';const end=G.t>=N,best=Math.max(...G.P);
    AN.forEach((nm,a)=>{const c=H('div',null,row);c.style.cssText='flex:1 1 150px;max-width:200px;border:1px solid #444;border-radius:10px;padding:.6rem;text-align:center;font-family:Figtree,sans-serif;color:#ddd;font-size:.92rem;line-height:1.5';
      H('div',null,c,`<b style="color:${AC[a]};font-size:1.05rem">Machine ${nm}</b>`);
      const b=H('button',{type:'button'},c,'Pull the lever');b.style.margin='.45rem 0';b.disabled=end;
      b.addEventListener('click',()=>{const win=G.r()<G.P[a]?1:0;G.n[a]++;G.w[a]+=win;G.h[a].push(win);G.t++;G.reg+=best-G.P[a];draw()});
      const d=H('div',null,c);d.style.cssText='display:flex;flex-wrap:wrap;gap:3px;justify-content:center;min-height:30px;margin:.2rem 0';
      G.h[a].forEach(v=>{const i=H('i',null,d);i.style.cssText=`width:10px;height:10px;border-radius:50%;background:${v?C.green:'#555'}`});
      H('div',null,c,G.n[a]?`${G.w[a]} wins out of ${G.n[a]}<br>observed mean <b style="color:#fff">${nf(G.w[a]/G.n[a],2)}</b>`:'never tried<br>&nbsp;');
      if(end)H('div',null,c,`true probability <b style="color:${C.yellow}">${nf(G.P[a],2)}</b>`)});
    const tot=G.w[0]+G.w[1]+G.w[2];
    res.innerHTML=end?`You won <b>${tot}</b> times out of ${N}. Always playing the best machine you would have won ${nf(N*best,1)} on average; with your choices the expected value was ${nf(N*best-G.reg,1)}. The difference, <b>${nf(G.reg,1)}</b>, is your regret.`
      :`You have ${N-G.t} pulls. Each green dot is a win. Wins so far: <b>${tot}</b>.`}
  start();
};

/* ---------- follow the leader si blocca ---------- */
FIG.ftl=function(st){
  let seed=2;const T=60,R=20;btn(st,'Twenty more games',()=>{seed++;draw()});
  legend(st,[[C.yellow,'follow the leader, twenty games'],[C.blue,'uniform exploration']]);
  const p=Plot(st,{W:600,H:300,m:[44,10,14,42],xr:[0,T],yr:[0,16],label:'Regret of follow the leader in twenty games'});p.axes([0,10,20,30,40,50,60],[0,5,10,15],'round','cumulative regret');
  S('path',{d:p.poly([[0,0],[T,T/8]]),fill:'none',stroke:C.blue,'stroke-width':2.4,'stroke-dasharray':'6 4'},p.g);const g=S('g',null,p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';const r=rng(seed*131+7);let stuck=0;
    for(let k=0;k<R;k++){let n1=0,s1=0,reg=0;const pts=[[0,0]];
      for(let t=1;t<=T;t++){let a;if(t===1)a=1;else if(t===2)a=2;else a=(s1/n1>=0.25)?1:2;if(a===1){n1++;s1+=r()<0.5?1:0}else reg+=0.25;pts.push([t,reg+ (k-R/2)*0.05])}
      if(reg>T/8)stuck++;S('path',{d:p.poly(pts),fill:'none',stroke:C.yellow,'stroke-width':1.2,opacity:.7},g)}
    res.innerHTML=`In <b>${stuck}</b> games out of ${R} machine 1 disappointed at the start and was never touched again: the regret rises by ¼ at every round, without end.`}
  draw();
};

/* ---------- explore then commit: quanto esplorare ---------- */
FIG.etc=function(st){
  const T=1000,D=0.2,MX=150,pw=[0];
  (function(){const pm=(m,q)=>{const a=new Float64Array(m+1);a[0]=Math.pow(1-q,m);for(let k=1;k<=m;k++)a[k]=a[k-1]*(m-k+1)/k*q/(1-q);return a};
    for(let m=1;m<=MX;m++){const a=pm(m,0.5),b=pm(m,0.7);let cb=0,s=0;for(let k=0;k<=m;k++){s+=a[k]*(cb+b[k]/2);cb+=b[k]}pw.push(s)}})();
  const ex=m=>m*D,er=m=>(T-2*m)*D*pw[m];let m=10;
  slider(st,'Trial pulls per machine '+K('T_0'),1,MX,1,m,v=>String(v),v=>{m=v;draw()});
  legend(st,[[C.blue,'cost of exploration'],[C.orange,'cost of a wrong final choice'],[C.yellow,'total expected regret']]);
  const p=Plot(st,{W:600,H:300,m:[44,10,14,42],xr:[0,MX],yr:[0,90],label:'Expected regret of explore-then-commit as the trial pulls vary'});p.axes([0,25,50,75,100,125,150],[0,20,40,60,80],'trial pulls per machine',null);
  const ms=Array.from({length:MX},(_,i)=>i+1);
  S('path',{d:p.poly(ms.map(v=>[v,ex(v)])),fill:'none',stroke:C.blue,'stroke-width':2},p.g);S('path',{d:p.poly(ms.map(v=>[v,er(v)])),fill:'none',stroke:C.orange,'stroke-width':2},p.g);S('path',{d:p.poly(ms.map(v=>[v,ex(v)+er(v)])),fill:'none',stroke:C.yellow,'stroke-width':3},p.g);
  const ln=S('line',{y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-dasharray':'5 4'},p.g),dt=S('circle',{r:6,fill:C.yellow,stroke:'#000'},p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){ln.setAttribute('x1',p.sx(m));ln.setAttribute('x2',p.sx(m));dt.setAttribute('cx',p.sx(m));dt.setAttribute('cy',p.sy(ex(m)+er(m)));
    res.innerHTML=`With ${m} trial pulls each the wrong machine is chosen in <b>${nf(100*pw[m],1)}%</b> of cases. Expected regret: ${nf(ex(m),1)} + ${nf(er(m),1)} = <b>${nf(ex(m)+er(m),1)}</b>.`}
  draw();
};

/* ---------- UCB: gli intervalli che si stringono ---------- */
FIG.ucb=function(st){
  const mu=[0.3,0.5,0.7],T=120,r=rng(2024),n=[0,0,0],s=[0,0,0],ST=[];
  const ub=(n,s,k)=>n[k]?s[k]/n[k]+Math.sqrt(2*Math.log(T)/n[k]):9;
  for(let t=0;t<T;t++){let a=0;if(t<3)a=t;else for(let k=1;k<3;k++)if(ub(n,s,k)>ub(n,s,a))a=k;const rew=r()<mu[a]?1:0;ST.push({a,rew,n:n.slice(),s:s.slice()});n[a]++;s[a]+=rew}ST.push({a:-1,n:n.slice(),s:s.slice()});
  legend(st,[['#fff','observed mean','dot'],[C.lg,'confidence interval'],[C.yellow,'true mean, hidden from the player','','height:0;border-top:2px dashed '+C.yellow+';background:none']]);
  const p=Plot(st,{W:600,H:340,m:[40,14,12,46],xr:[0.4,3.6],yr:[0,2.3],label:'The confidence intervals of UCB during the game'});p.axes(null,[0,0.5,1,1.5,2],null,null);
  const xl=[1,2,3].map((x,k)=>{const t=S('text',{x:p.sx(x),y:p.H-26,'text-anchor':'middle'},p.axg);t.style.fontWeight='600';t.style.fill=AC[k];t.textContent='Machine '+AN[k];return S('text',{x:p.sx(x),y:p.H-8,'text-anchor':'middle',class:'tag'},p.axg)});
  mu.forEach((v,k)=>S('line',{x1:p.sx(k+1)-46,x2:p.sx(k+1)+46,y1:p.sy(v),y2:p.sy(v),stroke:C.yellow,'stroke-width':2,'stroke-dasharray':'5 4'},p.g));
  const bar=[0,1,2].map(k=>S('rect',{x:p.sx(k+1)-13,width:26,rx:4,fill:AC[k],opacity:.5},p.g)),top=[0,1,2].map(k=>S('line',{x1:p.sx(k+1)-22,x2:p.sx(k+1)+22,stroke:AC[k],'stroke-width':3},p.g)),dot=[0,1,2].map(k=>S('circle',{cx:p.sx(k+1),r:6,fill:'#fff',stroke:'#000'},p.g)),hl=S('rect',{width:112,y:p.ay,height:p.ah,rx:8,fill:'none',stroke:C.yellow,'stroke-width':2},p.bg);
  const res=out(st),PER=2;
  const iv=(q,k)=>{if(!q.n[k])return [0.5,0,9];const m=q.s[k]/q.n[k],b=Math.sqrt(2*Math.log(T)/q.n[k]);return [m,m-b,m+b]};
  player(st,T*PER,10,pos=>{const fin=pos>=T*PER,k=Math.min(T-1,Math.floor(pos/PER)),fr=fin?1:pos/PER-k,A=ST[k],B=ST[k+1],t=ez(clamp((fr-0.4)/0.6,0,1));
    for(let j=0;j<3;j++){const a=iv(A,j),b=iv(B,j),m=a[0]+(b[0]-a[0])*t,lo=Math.max(0,a[1]+(b[1]-a[1])*t),hi=Math.min(4,a[2]+(b[2]-a[2])*t),none=!B.n[j]&&!A.n[j];
      bar[j].setAttribute('y',p.sy(hi));bar[j].setAttribute('height',Math.max(0,p.sy(lo)-p.sy(hi)));bar[j].setAttribute('opacity',none?.18:.5);top[j].setAttribute('y1',p.sy(hi));top[j].setAttribute('y2',p.sy(hi));dot[j].setAttribute('cy',p.sy(m));dot[j].setAttribute('opacity',(t>0.5?B.n[j]:A.n[j])?1:0);
      const nn=(t>0.5||fin)?B.n[j]:A.n[j];xl[j].textContent=nn?`played ${nn} time${nn===1?'':'s'}`:'never played'}
    hl.setAttribute('x',p.sx(A.a+1)-56);hl.setAttribute('opacity',fin?0:1);
    res.innerHTML=fin?`After ${T} rounds: A played ${B.n[0]} times, B ${B.n[1]}, C ${B.n[2]}. The worse machines have been tried just enough to rule them out.`
      :`<b>Round ${k+1}.</b> ${k<3?'First pass: each machine is tried once.':'The highest upper bound is that of machine '+AN[A.a]+' ('+nf(ub(A.n,A.s,A.a),2)+').'} It plays <b style="color:${AC[A.a]}">${AN[A.a]}</b> and ${A.rew?'wins':'loses'}.`});
};

/* ---------- regret al variare del gap: ETC e UCB ---------- */
FIG.etcucb=function(st){
  const T=1000,DS=Array.from({length:41},(_,i)=>i*0.025),MS=[[25,'#2f7d92'],[50,'#58C4DD'],[100,'#bfe9f3']];
  const etc=(m,d)=>m*d+(T-2*m)*d*Phi(-d*Math.sqrt(m/2));
  const ucb=d=>{let tot=0;const R=120;for(let q=0;q<R;q++){const r=rng(900+q),n=[1,1],s=[r.n(),d+r.n()];let reg=d;for(let t=2;t<T;t++){const b=2*Math.log(T),a=(s[1]/n[1]+Math.sqrt(b/n[1])>=s[0]/n[0]+Math.sqrt(b/n[0]))?1:0;n[a]++;s[a]+=(a?d:0)+r.n();if(!a)reg+=d}tot+=reg}return tot/R};
  legend(st,MS.map(a=>[a[1],'ETC with '+a[0]+' trial pulls']).concat([[C.yellow,'UCB']]));
  const p=Plot(st,{W:600,H:310,m:[44,10,14,42],xr:[0,1],yr:[0,110],label:'Expected regret as the gap between the two machines varies'});p.axes([0,0.2,0.4,0.6,0.8,1],[0,25,50,75,100],'gap Δ between the means of the two machines',null);
  MS.forEach(a=>S('path',{d:p.poly(DS.map(d=>[d,etc(a[0],d)])),fill:'none',stroke:a[1],'stroke-width':2},p.g));
  const U=DS.map(d=>[d,ucb(d)]),sm=U.map((q,i)=>[q[0],(U[Math.max(0,i-1)][1]+q[1]*2+U[Math.min(U.length-1,i+1)][1])/4]);sm[0][1]=0;
  S('path',{d:p.poly(sm),fill:'none',stroke:C.yellow,'stroke-width':3},p.g);
};

/* ---------- confronto: regret nel tempo ---------- */
FIG.compare=function(st){
  const mu=[0.3,0.5,0.7],T=20000,STP=200,R=24,best=0.7,NP=T/STP;
  const sim=(pol)=>{const acc=new Float64Array(NP+1);for(let q=0;q<R;q++){const r=rng(31+q*17),n=[0,0,0],s=[0,0,0];let reg=0;const ctx={};for(let t=0;t<T;t++){const a=pol(t,n,s,r,ctx);n[a]++;s[a]+=r()<mu[a]?1:0;reg+=best-mu[a];if((t+1)%STP===0)acc[(t+1)/STP]+=reg/R}}return Array.from(acc,(v,i)=>[i*STP,v])};
  const am=(n,s)=>{let a=0;for(let k=1;k<3;k++)if(s[k]/n[k]>s[a]/n[a])a=k;return a};
  const L2=2*Math.log(T),T0=Math.round(Math.pow(T/3,2/3)*Math.pow(Math.log(T),1/3));
  const eps=(t,n,s,r)=>t<3?t:(r()<0.1?Math.floor(r()*3):am(n,s));
  const etc=(t,n,s,r,c)=>{if(t<3*T0)return t%3;if(c.a==null)c.a=am(n,s);return c.a};
  const ucb=(t,n,s)=>{if(t<3)return t;let a=0,b=-1;for(let k=0;k<3;k++){const u=s[k]/n[k]+Math.sqrt(L2/n[k]);if(u>b){b=u;a=k}}return a};
  legend(st,[[C.orange,'ε-greedy with ε = 0.1'],[C.blue,'explore-then-commit'],[C.yellow,'UCB']]);
  const p=Plot(st,{W:600,H:310,m:[48,10,34,42],xr:[0,T],yr:[0,520],label:'Cumulative regret of three strategies'});p.axes([0,5000,10000,15000,20000],[0,100,200,300,400,500],'round',null,v=>v?v/1000+'k':'0');
  [[eps,C.orange],[etc,C.blue],[ucb,C.yellow]].forEach(a=>S('path',{d:p.poly(sim(a[0])),fill:'none',stroke:a[1],'stroke-width':2.6},p.g));
  cap(st,`three machines with win probabilities 0.3, 0.5 and 0.7 · mean over ${R} games · explore-then-commit tries each machine ${T0} times`);
};

/* ---------- avversario contro una strategia deterministica ---------- */
FIG.advdet=function(st){
  const T=12,ST=[];{const c=[0,0];let me=0;for(let t=0;t<T;t++){const a=c[0]<=c[1]?0:1;ST.push({a,c:c.slice(),me});c[a]++;me++}ST.push({a:-1,c:c.slice(),me})}
  legend(st,[[C.red,'the learner'],[C.blue,'machine 1'],[C.green,'machine 2']]);
  const p=Plot(st,{W:600,H:300,m:[40,12,14,42],xr:[0,T],yr:[0,T+0.5],label:'Cumulative loss against an adversary'});p.axes([0,2,4,6,8,10,12],[0,3,6,9,12],'round','cumulative loss');
  const L=[C.blue,C.green,C.red].map(c=>S('path',{fill:'none',stroke:c,'stroke-width':c===C.red?3:2.4},p.g)),res=out(st),PER=10;
  player(st,T*PER,8,pos=>{const fin=pos>=T*PER,k=Math.min(T-1,Math.floor(pos/PER)),fr=fin?1:ez(clamp((pos/PER-k)/0.6,0,1)),pt=[[],[],[]];
    for(let i=0;i<=k;i++){pt[0].push([i,ST[i].c[0]-0.06]);pt[1].push([i,ST[i].c[1]+0.06]);pt[2].push([i,ST[i].me])}
    const A=ST[k],B=ST[k+1];pt[0].push([k+fr,A.c[0]-0.06+(B.c[0]-A.c[0])*fr]);pt[1].push([k+fr,A.c[1]+0.06+(B.c[1]-A.c[1])*fr]);pt[2].push([k+fr,A.me+fr]);L.forEach((l,i)=>l.setAttribute('d',p.poly(pt[i])));
    res.innerHTML=fin?`After ${T} rounds the learner has lost <b>${T}</b>, each machine only <b>${T/2}</b>. The regret is ${T/2}, half the rounds: it grows linearly.`
      :`<b>Round ${k+1}.</b> The learner chooses machine ${A.a+1}, the one with fewer losses so far${A.c[0]===A.c[1]?' (a tie, so number 1)':''}. The adversary had foreseen it: loss 1 there, 0 on the other.`});
};

/* ---------- Hedge e il tasso di apprendimento ---------- */
FIG.hedge=function(st){
  const T=40,LS=[];for(let t=0;t<T;t++)LS.push(t===0?[0.5,0]:t<20?(t%2?[0,1]:[1,0]):[0,1]);
  const cum=[0,0];LS.forEach(l=>{cum[0]+=l[0];cum[1]+=l[1]});const bestL=Math.min(cum[0],cum[1]);let eta=0.5;
  slider(st,'Learning rate '+K('\\Et'),0.02,4,0.02,eta,v=>nf(v,2),v=>{eta=v;draw()});
  const p=Plot(st,{W:600,H:250,m:[44,12,14,20],xr:[0,T],yr:[0,1],label:'Probability with which Hedge plays machine 1'});p.axes([0,10,20,30,40],[0,0.5,1],null,'probability of playing machine 1');
  S('line',{x1:p.sx(20),x2:p.sx(20),y1:p.ay,y2:p.ay+p.ah,stroke:'#555','stroke-dasharray':'4 4'},p.bg);S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0.5),y2:p.sy(0.5),stroke:'#333'},p.bg);
  const ln=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.8,'stroke-linejoin':'round'},p.g);
  const sv=M.Svg(st,600,74,'The losses decided by the adversary, round by round');
  [0,1].forEach(a=>{S('text',{x:38,y:20+a*24,'text-anchor':'end',class:'tag',fill:'#ccc'},sv).textContent='m. '+(a+1);LS.forEach((l,t)=>S('rect',{x:p.sx(t)+1.5,y:8+a*24,width:p.aw/T-3,height:16,rx:2,fill:C.red,opacity:0.12+0.88*l[a]},sv))});
  S('text',{x:p.ax+p.aw/2,y:70,'text-anchor':'middle',class:'tag',fill:'#ccc'},sv).textContent='round (solid red = loss 1 in that round)';
  const res=out(st);res.style.minHeight='3.4em';
  function draw(){const w=[1,1],pts=[];let loss=0;LS.forEach((l,t)=>{const x=w[0]/(w[0]+w[1]);pts.push([t,x],[t+1,x]);loss+=x*l[0]+(1-x)*l[1];w[0]*=Math.exp(-eta*l[0]);w[1]*=Math.exp(-eta*l[1]);const z=w[0]+w[1];w[0]/=z;w[1]/=z});
    ln.setAttribute('d',p.poly(pts));res.innerHTML=`Expected loss of Hedge: ${nf(loss,1)}. Loss of the best machine (number 1): ${nf(bestL,1)}. Regret: <b>${nf(loss-bestL,1)}</b>.`}
  draw();
};
/* ---------- EXP3: una stima rumorosa ma giusta in media ---------- */
FIG.ipw=function(st){
  let x=0.2;const T=300,L=0.5,U=(function(){const r=rng(77),a=[];for(let i=0;i<T;i++)a.push(r());return a})();
  slider(st,'Probability with which the arm is played',0.1,1,0.05,x,v=>nf(v,2),v=>{x=v;draw()});
  legend(st,[[C.lg,'estimate at each round'],[C.yellow,'mean of the estimates so far'],[C.pink,'true loss, 0.5','','height:0;border-top:2px dashed '+C.pink+';background:none']]);
  const p=Plot(st,{W:600,H:290,m:[40,12,14,42],xr:[0,T],yr:[0,5.3],label:'The EXP3 estimates for one arm and their mean'});p.axes([0,100,200,300],[0,1,2,3,4,5],'round',null);
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(L),y2:p.sy(L),stroke:C.pink,'stroke-width':2,'stroke-dasharray':'6 4'},p.g);const g=S('g',null,p.g),ln=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2.6},p.g),res=out(st);res.style.minHeight='3.4em';
  function draw(){g.textContent='';let sum=0,n=0;const pts=[];for(let t=0;t<T;t++){const est=U[t]<x?L/x:0;if(est){n++;S('line',{x1:p.sx(t+0.5),x2:p.sx(t+0.5),y1:p.sy(0),y2:p.sy(est),stroke:C.lg,'stroke-width':1.6,opacity:.7},g)}sum+=est;pts.push([t+1,sum/(t+1)])}ln.setAttribute('d',p.poly(pts));
    res.innerHTML=`The arm was played ${n} times out of ${T}. Each time the estimate is ${K('0.5/'+kn(x,2)+'='+kn(L/x,2))}, the other times 0. Final mean: <b>${nf(sum/T,2)}</b>.`}
  draw();
};
})();
(function(){
'use strict';
const M=window.__ML;
const {FIG,K,S,H,C,nf,kn,clamp,rng,Plot,slider,btn,player,out,legend,Svg,arrow,cap}=M;
const ez=t=>t*t*(3-2*t),sg=(v,d)=>(v>0?'+':'')+nf(v,d==null?0:d);

/* ================= lo studente (MDP di David Silver) ================= */
const SP={FB:[110,84],C1:[110,250],C2:[300,250],C3:[490,250],SL:[300,84]},SN={FB:'Facebook',C1:'Class 1',C2:'Class 2',C3:'Class 3',SL:'In bed'};
const ACT={C1:[{n:'Study',r:-2,to:'C2'},{n:'Facebook',r:-1,to:'FB'}],FB:[{n:'Stay on Facebook',r:-1,to:'FB'},{n:'Quit',r:0,to:'C1'}],C2:[{n:'Study',r:-2,to:'C3'},{n:'Go to sleep',r:0,to:'SL'}],C3:[{n:'Study',r:10,to:'SL'},{n:'Go to the pub',r:1,to:[['C1',0.2],['C2',0.4],['C3',0.4]]}],SL:[]};
FIG.student=function(st){
  const sv=Svg(st,600,400,'The decision process of the student'),g=S('g',null,sv),R=36,col='#8a8a8a';
  const lab=(x,y,t,an,c)=>{const e=S('text',{x,y,'text-anchor':an||'middle',class:'tag'},g);if(c)e.style.fill=c;e.textContent=t;return e};
  const shrink=(a,b,ra,rb)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/d,(b[1]-a[1])/d];return [a[0]+u[0]*ra,a[1]+u[1]*ra,b[0]-u[0]*rb,b[1]-u[1]*rb]};
  const ar=(a,b,ra,rb)=>{const q=shrink(a,b,ra==null?R+3:ra,rb==null?R+5:rb);arrow(g,q[0],q[1],q[2],q[3],col,2)};
  ar(SP.C1,SP.C2);lab(205,240,'Study −2');ar(SP.C2,SP.C3);lab(395,240,'Study −2');
  ar([SP.C2[0],SP.C2[1]],[SP.SL[0],SP.SL[1]]);lab(310,172,'Sleep 0','start');
  ar(SP.C3,SP.SL);lab(412,150,'Study +10','start');
  arrow(g,122,250-R-3,122,84+R+5,col,2);lab(132,172,'Facebook −1','start');arrow(g,98,84+R+3,98,250-R-5,col,2);lab(88,172,'Quit 0','end');
  S('path',{d:'M88 54C60 6 160 6 132 54',fill:'none',stroke:col,'stroke-width':2},g);S('path',{d:'M132 54l-1 -11l9 5z',fill:col},g);lab(110,16,'Facebook −1');
  const PB=[410,352];ar(SP.C3,PB,R+3,7);lab(466,318,'Pub +1','start');S('circle',{cx:PB[0],cy:PB[1],r:6,fill:col},g);
  const cv=(d,x,y,t)=>{S('path',{d,fill:'none',stroke:col,'stroke-width':1.6,'stroke-dasharray':'5 4'},g);lab(x,y,t,'middle','#9a9a9a')};
  const hd=(x,y,fx,fy)=>{const an=Math.atan2(y-fy,x-fx);S('path',{d:`M${x} ${y}L${x-10*Math.cos(an-.4)} ${y-10*Math.sin(an-.4)}L${x-10*Math.cos(an+.4)} ${y-10*Math.sin(an+.4)}z`,fill:col},g)};
  cv(`M${PB[0]-7} ${PB[1]+2}Q230 400 128 289`,226,394,'0.2');hd(128,289,160,330);cv(`M${PB[0]-6} ${PB[1]-4}L326 283`,352,336,'0.4');hd(326,283,PB[0],PB[1]);cv(`M${PB[0]+7} ${PB[1]+2}Q570 384 520 284`,566,340,'0.4');hd(520,284,540,322);
  const node={};Object.keys(SP).forEach(k=>{const p=SP[k];node[k]=k==='SL'?S('rect',{x:p[0]-R,y:p[1]-R,width:2*R,height:2*R,rx:8,fill:'#111',stroke:'#aaa','stroke-width':2},g):S('circle',{cx:p[0],cy:p[1],r:R,fill:'#111',stroke:'#aaa','stroke-width':2},g);
    const w=SN[k].split(' ');w.forEach((t,i)=>{const e=S('text',{x:p[0],y:p[1]+5+(i-(w.length-1)/2)*17,'text-anchor':'middle'},g);e.style.fill='#fff';e.style.fontSize='14px';e.textContent=t})});
  const ctl=H('div',{class:'row'},st),res=out(st);res.style.minHeight='5em';let s,tot,log;const r=rng(12);
  function start(){s='C1';tot=0;log=[];draw()}
  function draw(){Object.keys(node).forEach(k=>{node[k].setAttribute('stroke',k===s?C.yellow:'#aaa');node[k].setAttribute('stroke-width',k===s?4.5:2);node[k].setAttribute('fill',k===s?'#3a3a00':'#111')});ctl.textContent='';
    if(s==='SL'){btn(ctl,'Start again from Class 1',start)}else ACT[s].forEach(a=>btn(ctl,`${a.n} (${sg(a.r)})`,()=>{let to=a.to;if(Array.isArray(to)){let u=r(),i=0;while(u>to[i][1]&&i<to.length-1){u-=to[i][1];i++}to=to[i][0]}tot+=a.r;log.push(`${a.n} ${sg(a.r)}`);s=to;draw()}));
    const tail=log.slice(-5).join(' · ');
    res.innerHTML=s==='SL'?`Episode over in ${log.length} moves. Total reward: <b>${sg(tot)}</b>.`:`You are in <b>${SN[s]}</b>. ${log.length?`Last moves: ${tail}. `:''}Total reward so far: <b>${sg(tot)}</b>.`}
  start();
};

/* ---------- lo sconto ---------- */
FIG.discount=function(st){
  let ga=0.9;const RW=[-2,-2,10],NM=['Study','Study','Study'];slider(st,'Discount factor '+K('\\gamma'),0,1,0.01,ga,v=>nf(v,2),v=>{ga=v;draw()});
  legend(st,[['#777','reward'],[C.yellow,'discounted reward']]);
  const p=Plot(st,{W:600,H:280,m:[40,12,14,46],xr:[-0.6,2.6],yr:[-3,10.5],label:'The three rewards of the "always study" plan before and after discounting'});p.axes(null,[-2,0,2,4,6,8,10],null,null);
  S('line',{x1:p.ax,x2:p.ax+p.aw,y1:p.sy(0),y2:p.sy(0),stroke:'#777'},p.g);
  RW.forEach((v,t)=>{S('rect',{x:p.sx(t)-40,width:36,y:p.sy(Math.max(0,v)),height:Math.abs(p.sy(v)-p.sy(0)),fill:'#777'},p.g);S('text',{x:p.sx(t),y:p.H-24,'text-anchor':'middle',class:'tag'},p.axg).textContent=`move ${t+1}: ${NM[t]}`});
  const bars=RW.map((v,t)=>S('rect',{x:p.sx(t)+4,width:36,fill:C.yellow},p.g)),tx=RW.map((v,t)=>{const e=S('text',{x:p.sx(t),y:p.H-6,'text-anchor':'middle'},p.axg);return e}),res=out(st);res.style.minHeight='3.4em';
  function draw(){let G=0;RW.forEach((v,t)=>{const d=v*Math.pow(ga,t);G+=d;bars[t].setAttribute('y',p.sy(Math.max(0,d)));bars[t].setAttribute('height',Math.abs(p.sy(d)-p.sy(0)));tx[t].textContent=`weight ${nf(Math.pow(ga,t),2)} → ${nf(d,2)}`});
    res.innerHTML=`Return of "always study": <b>${nf(G,2)}</b>. Studying once and then going to sleep gives −2. ${G>-2+1e-9?'It pays to study all the way.':G<-2-1e-9?'With such a strong discount the final +10 does not pay for the second class.':'The two plans are equivalent.'}`}
  draw();
};

/* ---------- il topo: che cosa mettere nello stato ---------- */
FIG.rat=function(st){
  const SEQ=[[0,0,1,2],[2,0,1,1],[1,0,1,2]],OUT=['shock','cheese','?'],NM=['light','lever','bell'],NP=['lights','levers','bells'],IC=[C.yellow,C.orange,C.blue];let mode=0;
  M.pick(st,'Choose what counts as the state',['the last three signals','how many signals of each type','the whole sequence'],mode,i=>{mode=i;draw()});
  legend(st,NM.map((n,i)=>[IC[i],n,'dot']));
  const sv=Svg(st,600,236,'Three sequences of signals seen by a rat and their outcome'),g=S('g',null,sv),res=out(st);res.style.minHeight='3.4em';
  const ix=i=>150+i*74,ry=r=>44+r*74;
  function icon(k,x,y){if(k===0)S('circle',{cx:x,cy:y,r:14,fill:IC[0]},g);else if(k===1){S('rect',{x:x-15,y:y+4,width:30,height:9,rx:2,fill:IC[1]},g);S('line',{x1:x,y1:y+6,x2:x+11,y2:y-14,stroke:IC[1],'stroke-width':5,'stroke-linecap':'round'},g)}else S('path',{d:`M${x-14} ${y+11}Q${x-12} ${y-16} ${x} ${y-16}Q${x+12} ${y-16} ${x+14} ${y+11}z`,fill:IC[2]},g)}
  function draw(){g.textContent='';const key=q=>mode===0?q.slice(1).join():mode===1?[0,1,2].map(k=>q.filter(v=>v===k).length).join():q.join(),k3=key(SEQ[2]),m=[0,1].filter(r=>key(SEQ[r])===k3);
    SEQ.forEach((q,r)=>{const y=ry(r),hit=r===2||m.includes(r),t=S('text',{x:30,y:y+6,'text-anchor':'start',class:'tag'},g);t.textContent=r<2?'day '+(r+1):'today';
      q.forEach((k,i)=>icon(k,ix(i),y));
      if(mode!==1)S('rect',{x:ix(mode===0?1:0)-30,y:y-24,width:(mode===0?2:3)*74+60,height:48,rx:10,fill:'none',stroke:hit?C.yellow:'#555','stroke-width':hit?2.6:1.4},g);
      else{const e=S('text',{x:ix(1.5),y:y+36,'text-anchor':'middle'},g);e.style.fontSize='13px';e.style.fill=hit?C.yellow:'#9a9a9a';e.textContent=[0,1,2].map(k=>{const n=q.filter(v=>v===k).length;return n+' '+(n===1?NM[k]:NP[k])}).join(' · ')}
      arrow(g,ix(3)+44,y,ix(3)+84,y,'#888',2);const o=S('text',{x:ix(3)+96,y:y+6,'text-anchor':'start'},g);o.style.fontWeight='600';const ot=r<2?OUT[r]:(m.length?OUT[m[0]]:'?');o.style.fill=ot==='shock'?C.red:ot==='cheese'?C.green:C.yellow;o.textContent=ot+(r===2&&m.length?'?':'')});
    res.innerHTML=m.length?`With this state, today the rat is in the same situation as on day ${m[0]+1}: it expects <b>${m[0]===0?'the shock':'the cheese'}</b>.`:`With this state today's situation has never been seen: the rat cannot predict anything.`}
  draw();
};

/* ================= il mondo a griglia ================= */
const NC=4,NR=3,NS=12,WALL=5,TERM={3:1,7:-1,0:0.2},START=10,DX=[0,1,0,-1],DY=[-1,0,1,0],GA=0.9,AN=['up','right','down','left'],CS=118,W0=NC*CS+16,H0=NR*CS+16;
const X=s=>8+(s%NC)*CS,Y=s=>8+Math.floor(s/NC)*CS;
function step(s,a){const c=s%NC+DX[a],r=Math.floor(s/NC)+DY[a];let t=r*NC+c;if(c<0||c>=NC||r<0||r>=NR||t===WALL)t=s;return [t,TERM[t]||0,t in TERM]}
const free=s=>s!==WALL&&!(s in TERM);
const vcol=v=>v>=0?`rgba(131,193,103,${clamp(0.04+0.8*v,0,0.9)})`:`rgba(252,98,85,${clamp(-0.85*v,0,0.9)})`;
function world(host,label,noStart){const sv=Svg(host,W0,H0,label,W0),bg=S('g',null,sv),g=S('g',null,sv),top=S('g',null,sv),cell=[];
  for(let s=0;s<NS;s++){const r=S('rect',{x:X(s)+2,y:Y(s)+2,width:CS-4,height:CS-4,rx:6,fill:s===WALL?'#3a3a3a':s in TERM?vcol(TERM[s]*(TERM[s]<1&&TERM[s]>0?2.2:1)):'#101010',stroke:'#555'},bg);cell.push(r);
    if(s in TERM){const e=S('text',{x:X(s)+CS/2,y:Y(s)+CS/2+9,'text-anchor':'middle'},top);e.style.fill='#fff';e.style.fontSize='26px';e.style.fontWeight='600';e.textContent=sg(TERM[s],TERM[s]%1?1:0)}
    if(s===WALL){const e=S('text',{x:X(s)+CS/2,y:Y(s)+CS/2+5,'text-anchor':'middle'},top);e.textContent='wall'}
    if(s===START&&!noStart){const e=S('text',{x:X(s)+CS/2,y:Y(s)+CS-10,'text-anchor':'middle'},top);e.style.fontSize='13px';e.textContent='start'}}
  return {sv,bg,g,top,cell}}
const VSTAR=(function(){let V=new Float64Array(NS);const all=[V];for(let n=0;n<30;n++){const N=new Float64Array(NS);let ch=0;for(let s=0;s<NS;s++){if(!free(s))continue;let b=-1e9;for(let a=0;a<4;a++){const q=step(s,a);b=Math.max(b,q[1]+GA*V[q[0]])}N[s]=b;ch=Math.max(ch,Math.abs(b-V[s]))}if(ch<1e-9)break;all.push(N);V=N}return all})();
const qv=(V,s,a)=>{const q=step(s,a);return q[1]+GA*V[q[0]]};
function darrow(g,s,a,c,len){const cx=X(s)+CS/2,cy=Y(s)+CS/2-12,l=(len||30)/2;arrow(g,cx-DX[a]*l,cy-DY[a]*l,cx+DX[a]*l,cy+DY[a]*l,c||C.yellow,2.4)}

/* ---------- lo stesso mondo, due policy ---------- */
FIG.vpi=function(st){
  const VR=(function(){let V=new Float64Array(NS);for(let n=0;n<400;n++){const N=new Float64Array(NS);for(let s=0;s<NS;s++){if(!free(s))continue;let v=0;for(let a=0;a<4;a++)v+=qv(V,s,a)/4;N[s]=v}V=N}return V})(),VS=VSTAR[VSTAR.length-1],duo=H('div',{class:'duo'},st);
  [[VR,'random policy: each move with probability ¼',false],[VS,'optimal policy: follow the arrows',true]].forEach(o=>{const d=H('div',null,duo),w=world(d,'Value of each cell with the '+o[1],true);
    for(let s=0;s<NS;s++){if(!free(s))continue;const e=S('text',{x:X(s)+CS/2,y:Y(s)+CS-14,'text-anchor':'middle'},w.top);e.style.fill='#fff';e.style.fontSize='22px';e.textContent=nf(o[0][s],2);w.cell[s].setAttribute('fill',vcol(o[0][s]*(o[0][s]<0?1.6:0.6)));
      if(o[2]){const q=[0,1,2,3].map(a=>qv(VS,s,a)),b=Math.max(...q);q.forEach((x,a)=>{if(Math.abs(x-b)<1e-9)darrow(w.g,s,a,C.yellow,40)})}}
    cap(d,'<b>'+o[1]+'</b>')});
};

/* ---------- l'equazione di Bellman in una casella ---------- */
FIG.bellman=function(st){
  const V=VSTAR[VSTAR.length-1],w=world(st,'The optimal values of the cells and the comparison of the four moves',true);let sel=6;
  const txt=[];for(let s=0;s<NS;s++){if(!free(s)){txt.push(null);continue}const e=S('text',{x:X(s)+CS/2,y:Y(s)+CS/2+7,'text-anchor':'middle'},w.top);e.style.fill='#fff';e.style.fontSize='19px';e.textContent=nf(V[s],2);txt.push(e);
    w.cell[s].setAttribute('fill',vcol(V[s]*0.6));w.cell[s].style.cursor='pointer';e.style.pointerEvents='none';w.cell[s].addEventListener('click',()=>{sel=s;draw()})}
  const res=out(st);res.style.minHeight='5em';
  function draw(){w.g.textContent='';for(let s=0;s<NS;s++)if(free(s)){w.cell[s].setAttribute('stroke',s===sel?C.yellow:'#555');w.cell[s].setAttribute('stroke-width',s===sel?4:1)}
    const q=[0,1,2,3].map(a=>qv(V,sel,a)),b=Math.max(...q);q.forEach((v,a)=>{const best=Math.abs(v-b)<1e-9,cx=X(sel)+CS/2+DX[a]*40,cy=Y(sel)+CS/2+DY[a]*40+5,e=S('text',{x:cx,y:cy,'text-anchor':'middle'},w.g);e.style.fill=best?C.yellow:'#aaa';e.style.fontSize='12.5px';e.style.fontWeight=best?'700':'400';e.style.pointerEvents='none';e.textContent=nf(v,2)});
    res.innerHTML=`From the chosen cell: `+q.map((v,a)=>{const t=step(sel,a);return `${AN[a]} ${K(sg(t[1],t[1]%1?1:0).replace(',','{,}').replace('−','-')+'+0.9\\cdot'+kn(V[t[0]],2)+'='+kn(v,2))}`}).join(', ')+`. The maximum, <b>${nf(b,2)}</b>, is the value of the cell.`}
  draw();
};

/* ---------- value iteration ---------- */
FIG.vi=function(st){
  const w=world(st,'Value iteration on the grid world',true),n=VSTAR.length-1,txt=[];
  for(let s=0;s<NS;s++){if(!free(s)){txt.push(null);continue}const e=S('text',{x:X(s)+CS/2,y:Y(s)+CS-14,'text-anchor':'middle'},w.top);e.style.fill='#fff';e.style.fontSize='18px';txt.push(e)}
  const res=out(st),PER=18;
  player(st,n*PER+8,8,pos=>{const fin=pos>=n*PER,k=Math.min(n-1,Math.floor(pos/PER)),t=fin?1:ez(clamp((pos/PER-k)/0.55,0,1)),A=VSTAR[k],B=VSTAR[k+1],Vd=t>=0.5?B:A;w.g.textContent='';
    for(let s=0;s<NS;s++){if(!free(s))continue;const v=A[s]+(B[s]-A[s])*t;txt[s].textContent=nf(v,2);w.cell[s].setAttribute('fill',vcol(v*0.6));
      if(Vd[s]>1e-9){const q=[0,1,2,3].map(a=>qv(Vd,s,a)),b=Math.max(...q);q.forEach((x,a)=>{if(Math.abs(x-b)<1e-9&&b>1e-9)darrow(w.g,s,a,C.yellow,34)})}}
    res.innerHTML=fin?`After ${n} sweeps the values no longer change: they are the optimal values ${K('V^*')}. Following the arrows from any cell you reach the big prize.`
      :`<b>Sweep ${k+1} of ${n}.</b> ${k===0?'We start from all zeros: only the cells next to a prize acquire a value.':'Each cell looks at its neighbours and keeps the best of "reward + 0.9 × value of the neighbour". The information spreads by one cell.'}`});
};

/* ---------- Q-learning ---------- */
function greedy(Q,s,r){let b=-1e9,l=[];for(let a=0;a<4;a++){const v=Q[s*4+a];if(v>b+1e-12){b=v;l=[a]}else if(Math.abs(v-b)<=1e-12)l.push(a)}return l[Math.floor(r()*l.length)]}
function ql(eps,E,seed,eta,capn,keep){const r=rng(seed),Q=new Float64Array(NS*4),log=[];for(let e=0;e<E;e++){let s=START;for(let k=0;k<capn;k++){const ex=r()<eps,a=ex?Math.floor(r()*4):greedy(Q,s,r),q=step(s,a);let m=0;if(!q[2]){m=-1e9;for(let b=0;b<4;b++)m=Math.max(m,Q[q[0]*4+b])}const nv=(1-eta)*Q[s*4+a]+eta*(q[1]+GA*m);if(keep){let mx=-1e9,nt=0;for(let b=0;b<4;b++)mx=Math.max(mx,Q[s*4+b]);for(let b=0;b<4;b++)if(Math.abs(Q[s*4+b]-mx)<=1e-12)nt++;log.push({e,k,s,a,t:q[0],rew:q[1],ex,tie:nt>1,old:Q[s*4+a],m,nv,done:q[2]})}Q[s*4+a]=nv;s=q[0];if(q[2])break}}return {Q,log}}
function endOf(Q){let s=START;for(let k=0;k<40;k++){let a=0;for(let b=1;b<4;b++)if(Q[s*4+b]>Q[s*4+a])a=b;const q=step(s,a);s=q[0];if(q[2])return TERM[s]}return 0}
M.rl={ql,endOf,step};
const QSEED=68,QEP=22;
FIG.qlearn=function(st){
  const L=ql(0.2,QEP,QSEED,0.5,40,true).log,n=L.length,w=world(st,'Q-learning on the grid world'),tri=[];
  legend(st,[['rgba(131,193,103,.85)','high Q: promising move'],['rgba(252,98,85,.85)','negative Q: move to avoid'],[C.yellow,'the agent','dot']]);st.insertBefore(st.lastChild,w.sv);
  for(let s=0;s<NS;s++){if(!free(s)){tri.push(null);continue}const x=X(s)+3,y=Y(s)+3,d=CS-6,cx=x+d/2,cy=y+d/2,P=[[x,y,x+d,y],[x+d,y,x+d,y+d],[x+d,y+d,x,y+d],[x,y+d,x,y]];w.cell[s].setAttribute('fill','none');
    tri.push(P.map(q=>S('path',{d:`M${cx} ${cy}L${q[0]} ${q[1]}L${q[2]} ${q[3]}z`,fill:'#101010',stroke:'#2a2a2a'},w.bg)))}
  const trail=S('path',{fill:'none',stroke:C.yellow,'stroke-width':2,opacity:.45,'stroke-linejoin':'round'},w.g),ag=S('circle',{r:13,fill:C.yellow,stroke:'#000','stroke-width':2},w.g),res=out(st);
  const cx=s=>X(s)+CS/2,cy=s=>Y(s)+CS/2;
  player(st,n,5,pos=>{const fin=pos>=n,k=Math.min(n-1,Math.floor(pos)),fr=fin?1:pos-k,e=L[k],Q=new Float64Array(NS*4);for(let i=0;i<k+(fr>0.6?1:0);i++)Q[L[i].s*4+L[i].a]=L[i].nv;
    for(let s=0;s<NS;s++)if(tri[s])for(let a=0;a<4;a++)tri[s][a].setAttribute('fill',Math.abs(Q[s*4+a])<1e-4?'#101010':vcol(Q[s*4+a]));
    const t=ez(clamp(fr/0.6,0,1)),px=cx(e.s)+(cx(e.t)-cx(e.s))*t,py=cy(e.s)+(cy(e.t)-cy(e.s))*t;ag.setAttribute('cx',px);ag.setAttribute('cy',py);
    let d='';for(let i=k-e.k;i<k;i++)d+=(d?'L':'M')+cx(L[i].s)+' '+cy(L[i].s);d+=(d?'L':'M')+cx(e.s)+' '+cy(e.s)+'L'+px.toFixed(1)+' '+py.toFixed(1);trail.setAttribute('d',d);
    res.innerHTML=`<b>Episode ${e.e+1} of ${QEP}, move ${e.k+1}: ${AN[e.a]}</b> (${e.ex?'chosen at random, to explore':e.tie?'at random among the tied best':'the best according to Q'}). ${e.t===e.s?'It bumps and stays put. ':''}Reward ${sg(e.rew,e.rew%1?1:0)}. New value: ${K('0.5\\cdot'+kn(e.old,2).replace('-','-')+'+0.5\\cdot('+kn(e.rew,e.rew%1?1:0)+'+0.9\\cdot'+kn(e.m,2)+')='+kn(e.nv,2))}.`});
};

/* ---------- quanto esplorare ---------- */
FIG.explore=function(st){
  const EP=[0,0.1,0.2,0.3,0.4,0.5],R=200,res=EP.map(eps=>{let big=0,small=0;for(let sd=1;sd<=R;sd++){const e=endOf(ql(eps,300,sd,0.5,60,false).Q);if(e===1)big++;else if(e===0.2)small++}return [big/R,small/R]});
  legend(st,[[C.green,'reaches the big prize (+1)'],[C.orange,'settles for the small prize (+0.2)']]);
  const p=Plot(st,{W:600,H:290,m:[48,12,14,46],xr:[-0.6,5.6],yr:[0,1],label:'What Q-learning learns as epsilon varies'});p.axes(EP.map((e,i)=>i),[0,0.25,0.5,0.75,1],'probability ε of making a random move',null,i=>nf(EP[i],1),v=>Math.round(v*100)+'%');
  res.forEach((q,i)=>{const x=p.sx(i)-26;S('rect',{x,width:52,y:p.sy(q[0]),height:p.sy(0)-p.sy(q[0]),fill:C.green},p.g);S('rect',{x,width:52,y:p.sy(q[0]+q[1]),height:p.sy(q[0])-p.sy(q[0]+q[1]),fill:C.orange},p.g);
    const e=S('text',{x:p.sx(i),y:p.sy(q[0])+20,'text-anchor':'middle'},p.g);e.style.fill='#000';e.style.fontWeight='600';e.textContent=Math.round(q[0]*100)+'%'});
  cap(st,`${R} trials for each value of ε, 300 episodes each; then the learned strategy is followed, with no more random moves`);
};
})();
/* ---------- adattamento al sito: quiz in QZ, figure in INIT, mappa del corso ---------- */
(function(){
'use strict';
const {FIG,K,LESS,PART}=window.__ML;
/* le formule dei quiz si scrivono già pronte, perché il sito monta i quiz dopo aver reso le formule della lezione */
const pre=s=>String(s).replace(/\\\((.+?)\\\)/g,(m,x)=>K(x));
const QUIZ={
'2a':[{q:'At a point the gradient of the cost is \\((3,\\,-1)\\). Which of these small shifts of the two parameters lowers the cost fastest?',
  o:['\\((3,\\,-1)\\)','\\((-3,\\,1)\\)','\\((1,\\,3)\\)','\\((3,\\,1)\\)'],a:1,
  ok:'It is the opposite of the gradient: the steepest descent. \\((1,3)\\) is perpendicular to the gradient, so along that direction the cost hardly changes; the other two form an angle smaller than 90° with the gradient and go uphill.',hint:'The gradient points where the cost rises fastest. Which way must we go?'}],
'18a':[{q:'In a grid like the one in the lesson, a cell has the +1 prize on its right and a cell of value 0.9 above it. With \\(\\gamma=0.9\\), how much is it worth?',
  o:['0.81','0.9','1','1.81'],a:2,
  ok:'Going right is worth \\(1+0.9\\cdot0=1\\) (the prize ends the episode, there is nothing after it); going up is worth \\(0+0.9\\cdot0.9=0.81\\). The Bellman equation takes the maximum: 1.',hint:'Compute reward + 0.9 × value of arrival for each of the two moves, then take the maximum.'}],
'18b':[{q:'\\(Q(s,a)=0.2\\). The agent takes \\(a\\), receives reward 0 and arrives in a state where the highest \\(Q\\) is 1. With \\(\\Et=0.5\\) and \\(\\gamma=0.9\\), what is the new \\(Q(s,a)\\)?',
  o:['0.45','0.55','0.9','1.1'],a:1,
  ok:'The target is \\(0+0.9\\cdot1=0.9\\). The new value is halfway between the old one and the target: \\(0.5\\cdot0.2+0.5\\cdot0.9=0.55\\).',hint:'First compute the target \\(r+\\gamma\\max Q\\), then the weighted mean with the old value.'}],
18:[
 {q:'What does the Markov property state?',
  o:['That rewards are always positive','That, given the present state, the future does not depend on the past history','That actions always have a certain outcome','That the optimal policy is random'],a:1,
  ok:'The state sums up everything that is needed. This is why a policy can just look at the present state.',hint:'Think back to the student in the state "Class 2": does it matter where they came from?'},
 {q:'An agent receives the rewards 1, 1, 1 in the first three steps and then nothing. With \\(\\gamma=0.5\\), what is the return?',
  o:['1','1.5','1.75','3'],a:2,
  ok:'\\(1+0.5\\cdot1+0.25\\cdot1=1.75\\). Each step of delay halves the weight of the reward.',hint:'The weights are \\(\\gamma^0,\\gamma^1,\\gamma^2\\).'},
 {q:'Why can value iteration not be used when the environment is unknown?',
  o:['Because it does not converge','Because the update requires the rewards and the transition probabilities of every action','Because a neural network is needed','Because it only works without discounting'],a:1,
  ok:'The formula contains \\(r(s,a)\\) and \\(p(s,a,s\')\\) for all actions and all states. It is planning: we compute, we do not try.',hint:'Look at which quantities appear on the right-hand side of the formula.'},
 {q:'Why does Q-learning learn \\(Q(s,a)\\) instead of \\(V(s)\\)?',
  o:['Because \\(Q\\) takes up less memory','Because with \\(Q\\) the best action is chosen without knowing where the actions lead','Because \\(V\\) does not exist without discounting','Because \\(Q\\) does not need rewards'],a:1,
  ok:'With \\(V\\) we would need to know which state each action leads to in order to compare them. With \\(Q\\) it is enough to take the maximum over the row of the table.',hint:'What is needed to choose an action when we only have the values of the states?'},
 {q:'What does it mean that Q-learning is off-policy?',
  o:['That it uses no policy at all','That it learns the value of the optimal policy even while the agent behaves differently, for example exploring','That it only works offline','That it ignores rewards'],a:1,
  ok:'The target uses \\(\\max_{a\'}Q(s\',a\')\\), the best action, whatever the one the agent will really take.',hint:'Which action appears in the target: the best one or the one actually chosen afterwards?'},
 {q:'What is the replay memory in DQN for?',
  o:['To remember the optimal policy','To train the network on transitions drawn at random from the past, less correlated than consecutive ones','To reduce the number of states','To eliminate exploration'],a:1,
  ok:'Consecutive transitions are very similar. Shuffling them makes the mini-batches more like independent data, and training more stable.',hint:'What flaw do data collected one after another by the same agent have?'}],
'17a':[{q:'Three machines have means 0.8, 0.6 and 0.3. In 100 rounds you played the first 70 times, the second 20, the third 10. What is the regret?',
  o:['4','9','30','80'],a:1,
  ok:'The gaps are 0, 0.2 and 0.5. The regret is \\(20\\cdot0.2+10\\cdot0.5=4+5=9\\). Pulls on the best machine cost nothing.',hint:'Multiply the number of pulls of each machine by its gap and add up.'}],
'17b':[{q:'Two machines have the same observed mean, 0.6. The first has been played 4 times, the second 100. Which one does UCB choose?',
  o:['The first','The second','One at random','Neither: it stops'],a:0,
  ok:'With equal means what counts is the exploration term \\(\\sqrt{2\\log T/N}\\), larger where \\(N\\) is small. The first could be much better than it looks; enough is already known about the second.',hint:'Which of the two confidence intervals is wider?'}],
17:[
 {q:'What makes a bandit problem different from supervised learning?',
  o:['There are more data','Only the outcome of the chosen action is observed, and the choices determine which data are seen','Rewards are always negative','No algorithm is needed'],a:1,
  ok:'It is "bandit" feedback: nothing is known about the arm not played. This is why we must also decide what is worth observing.',hint:'Think back to the doctor: what do they learn about the treatments they did not choose?'},
 {q:'Why does follow the leader have linear regret in the example of the two machines?',
  o:['Because it explores too much','Because an unlucky first result can make it discard the best machine forever','Because the rewards are negative','Because it does not compute the means'],a:1,
  ok:'Whoever no longer plays an arm cannot correct their estimate of it. With probability ½ we stay on the worse machine, losing ¼ at every round.',hint:'What happens if the first pull of machine 1 gives 0?'},
 {q:'In explore-then-commit, what happens when the trial pulls \\(T_0\\) are increased a lot?',
  o:['The regret always goes down','The final choice becomes more reliable, but the cost of the pulls spent on the worse machines grows','The final choice becomes less reliable','Nothing changes'],a:1,
  ok:'They are the two curves of the figure: one goes down, the other goes up. The total regret has a minimum in the middle, and where it lies depends on the gap.',hint:'Think back to the two components of the regret in the figure with the slider.'},
 {q:'Why does ε-greedy with constant \\(\\Eps\\) have linear regret?',
  o:['Because it never explores','Because it keeps playing at random a fixed fraction of the rounds, even when it already knows the best arm','Because it gets stuck like follow the leader','Because it uses intervals that are too wide'],a:1,
  ok:'A fraction \\(\\Eps\\) of the rounds is spent at random forever: the regret grows with a slope proportional to \\(\\Eps\\).',hint:'What does the algorithm do at round one million?'},
 {q:'Against an adversary, why can a deterministic strategy not have sublinear regret?',
  o:['Because the adversary can predict the choice and put the loss exactly on that arm','Because the losses are random','Because there are too many arms','Because \\(T\\) is not known'],a:0,
  ok:'The learner loses 1 at every round, while the better of the two arms loses at most \\(T/2\\). Choosing at random takes this possibility away from the adversary.',hint:'Think back to the animation with the two machines.'},
 {q:'In EXP3 an arm is played with probability 0.25 and a loss of 0.4 is observed. What is the estimate used to update its weight?',
  o:['0.1','0.4','1.6','0'],a:2,
  ok:'\\(0.4/0.25=1.6\\). Dividing by the probability makes up for the times the arm is not observed: on average the estimate is 0.4.',hint:'The observed loss is divided by the probability with which the arm was chosen.'}],
'16a':[{q:'An autoencoder has a code of 200 numbers for images of 144 pixels, and no other restriction. What is it likely to learn?',
  o:['To copy the input without extracting any structure from it','Nothing: it cannot be trained','To classify the digits','To generate new images'],a:0,
  ok:'Without a bottleneck the network can let every pixel through as it is. The error goes to zero, but the code summarizes nothing.',hint:'What forces the network to find the important features?'}],
'16b':[{q:'A VAE is trained with the KL term removed from the loss. What happens?',
  o:['The encoder chooses \\(\\sigma\\) close to zero and the VAE goes back to behaving like an ordinary autoencoder','All the images get the same code','The generated images become more varied','Nothing changes'],a:0,
  ok:'The noise in the code makes the reconstruction worse. If nothing prevents it, the network removes it by taking \\(\\sigma\\) to zero, and the latent space becomes irregular again.',hint:'Which of the two terms has an interest in keeping \\(\\sigma\\) away from zero?'}],
16:[
 {q:'What is the "right answer" an autoencoder is trained with?',
  o:['The class label','The input itself','The correct latent code','An image chosen at random'],a:1,
  ok:'The network must give back what it received. This is why no labels are needed.',hint:'Think back to the formula of the minimization problem: what is compared with \\(f(g(\\Xv))\\)?'},
 {q:'An autoencoder trained on digits receives three images and reconstructs them with error 0.010, 0.014 and 0.060. Which one do you suspect is not a digit?',
  o:['The first','The second','The third','Nothing can be said'],a:2,
  ok:'An error much higher than usual signals a data point different from those seen in training: the network has no suitable code to describe it.',hint:'The autoencoder reconstructs well only what resembles the training data.'},
 {q:'In a denoising autoencoder, what goes into the network and what is the output compared with?',
  o:['The clean image goes in, and is compared with the noisy one','The noisy image goes in, and is compared with the clean one','The noisy image goes in and is compared with itself','The clean image goes in and is compared with itself'],a:1,
  ok:'The input is noisy, the target is clean. Copying the input is no longer enough: the network must remove the noise.',hint:'Which of the two images must the network learn to produce?'},
 {q:'The encoder of a VAE produces \\(\\mu=2\\) and \\(\\sigma=0.5\\), and the noise drawn is \\(\\Eps=-1\\). What is the code \\(z\\)?',
  o:['1.5','2.5','2','−1'],a:0,
  ok:'\\(z=\\mu+\\sigma\\cdot\\Eps=2+0.5\\cdot(-1)=1.5\\).',hint:'Apply the formula of the reparameterization trick.'},
 {q:'Why is the reparameterization trick needed?',
  o:['To make the images sharper','Because a random draw cannot be differentiated, while \\(\\mu+\\sigma\\Eps\\) can','To reduce the number of parameters','To eliminate the KL term'],a:1,
  ok:'The randomness is moved into \\(\\Eps\\), which does not depend on the parameters. So the gradient can travel back up to \\(\\mu\\) and \\(\\sigma\\), that is up to the encoder.',hint:'What blocks backpropagation between encoder and decoder?'},
 {q:'How is a new image generated with a trained VAE?',
  o:['An image is passed to the encoder','We draw \\(\\mathbf z\\) from \\(\\mathcal N(0,I)\\) and pass it to the decoder','Two training images are added together','The network is trained again'],a:1,
  ok:'The KL term pushed the codes of the real data to fill the region of the standard Gaussian: a code drawn there falls in a region the decoder knows.',hint:'Which half of the network turns codes into images?'}],
'15a':[{q:'In the example of the four points, after joining A and B, how far is the group {A,B} from point D with complete linkage?',
  o:['4','7','8','9'],a:3,
  ok:'Complete linkage looks at the farthest pair: \\(d(A,D)=9\\) and \\(d(B,D)=7\\), so 9. With single linkage it would be 7, with average linkage 8.',hint:'Read in the table the distances of A and of B from D, and take the one the criterion requires.'}],
15:[
 {q:'What is the Manhattan distance between \\((1,6)\\) and \\((5,1)\\)?',
  o:['4','5','About 6.4','9'],a:3,
  ok:'\\(|1-5|+|6-1|=4+5=9\\). The Euclidean distance would be \\(\\sqrt{41}\\approx6.4\\), the Chebyshev distance 5.',hint:'Add up the differences, in absolute value, coordinate by coordinate.'},
 {q:'Which linkage criterion tends to produce long, thin, chain-like groups?',
  o:['Single linkage','Complete linkage','Average linkage','All in the same way'],a:0,
  ok:'With single linkage a single pair of close points is enough to join two groups: the groups grow longer one point at a time.',hint:'Which criterion looks only at the closest pair?'},
 {q:'Why can the distortion \\(J\\) of k-means never increase from one step to the next?',
  o:['Because the centroids do not move','Because both the assignment and the update minimize \\(J\\) with respect to one part of the variables, keeping the other fixed','Because \\(J\\) is convex','Because \\(K\\) grows at every step'],a:1,
  ok:'Assigning to the nearest centroid is the best choice of groups for fixed centroids; the mean is the best choice of centroids for fixed groups. Neither step can make \\(J\\) worse.',hint:'Consider the two steps separately: what does each one optimize?'},
 {q:'You run k-means twice on the same data with the same \\(K\\) and get two different groupings. Why?',
  o:['Because k-means is wrong','Because \\(J\\) has several local minima and where you end up depends on the initial centroids','Because the data have changed','Because the Euclidean distance is not symmetric'],a:1,
  ok:'k-means always goes down, but it stops in the local minimum nearest to the starting point. This is why we repeat it and keep the result with the lowest \\(J\\).',hint:'Think back to the figure with the "New initialization" button.'},
 {q:'The data form a ring around a central cloud. What does k-means do with \\(K=2\\)?',
  o:['It separates the ring from the cloud','It cuts everything in half with a straight boundary','It puts all the points in one group','It does not converge'],a:1,
  ok:'The boundary between two centroids is the line equidistant from both. A ring cannot lie entirely on one side of a line while leaving the centre on the other.',hint:'What shape is the boundary between the points closer to one centroid and those closer to the other?'}],
'14a':[{q:'A cloud of points has total variance 5. Along the chosen direction, the projections have variance 4. What is the mean squared reconstruction error?',
  o:['0.8','1','4','9'],a:1,
  ok:'Variance of the projections and error always add up to the total variance: \\(5-4=1\\). 80% of the variance has been retained.',hint:'In the figure above, what happens to the sum of the two quantities when you rotate the line?'}],
14:[
 {q:'Why, before looking for the direction of maximum variance, do we require \\(\\mathbf b\\) to have length 1?',
  o:['To make \\(S\\) symmetric','Because otherwise it would be enough to lengthen \\(\\mathbf b\\) to increase \\(\\mathbf b^\\top S\\mathbf b\\) without limit','Because the eigenvalues must be positive','To centre the data'],a:1,
  ok:'\\(\\mathbf b^\\top S\\mathbf b\\) grows with the square of the length of \\(\\mathbf b\\). What matters is the direction, not the length.',hint:'What happens to \\(\\mathbf b^\\top S\\mathbf b\\) if you double \\(\\mathbf b\\)?'},
 {q:'The covariance matrix of a two-dimensional dataset has eigenvalues 9 and 1. What share of the variance does the first principal component retain?',
  o:['10%','50%','90%','100%'],a:2,
  ok:'The variance along a component is its eigenvalue, and the total variance is the sum: \\(9/(9+1)=90\\%\\).',hint:'The total variance is the sum of the eigenvalues.'},
 {q:'The data have \\(D=784\\) coordinates and \\(M=30\\) components are kept. What are the dimensions of the code \\(\\mathbf z\\) and of the reconstruction \\(\\tilde{\\Xv}\\)?',
  o:['30 e 30','30 e 784','784 e 30','784 e 784'],a:1,
  ok:'\\(\\mathbf z=B^\\top\\Xv\\) has one number for each component kept; \\(\\tilde{\\Xv}=B\\mathbf z\\) goes back to the starting space.',hint:'The code has one coordinate for each chosen direction; the reconstruction lives in the original space.'},
 {q:'One feature is measured in grams and another in tonnes. What happens if we do PCA without standardizing?',
  o:['Nothing: PCA does not depend on the units','The feature in grams, with much larger numbers, dominates the first component','The feature in tonnes dominates the first component','PCA cannot be computed'],a:1,
  ok:'PCA looks for the largest variance, and the variance depends on the unit of measure. Dividing each feature by its standard deviation puts them on the same footing.',hint:'Which of the two features has the numerically larger values, and so the larger variance?'}],
'13a':[{q:'Four classes; the network predicts \\(p=(0.1,\\ 0.2,\\ 0.6,\\ 0.1)\\) and the true class is the third. What is the cross-entropy (natural logarithm)?',
  o:['About 0.22','About 0.51','0.6','About 2.30'],a:1,
  ok:'\\(-\\log 0.6\\approx0.51\\). The other three probabilities do not enter the calculation: only the one given to the true class counts.',hint:'The loss is \\(-\\log p_t\\), where \\(t\\) is the true class.'}],
13:[
 {q:'Why, for mutually exclusive classes, is the softmax preferred to \\(K\\) separate sigmoids?',
  o:['Because it is faster to compute','Because it produces probabilities that add up to 1, making the classes compete with each other','Because it requires no weights','Because it avoids backpropagation'],a:1,
  ok:'With the sigmoids each class is judged on its own and the outputs can add up to more or less than 1. The softmax divides each exponential by the sum of all of them.',hint:'Think back to the sum of the three outputs in the two versions of the first figure.'},
 {q:'Three classes, \\(p=(0.7,\\ 0.2,\\ 0.1)\\), true class the second. What is \\(\\partial\\cL/\\partial a_k\\) for the three classes?',
  o:['\\((0.7;\\ 0.2;\\ 0.1)\\)','\\((0.7;\\ -0.8;\\ 0.1)\\)','\\((-0.3;\\ 0.2;\\ 0.1)\\)','\\((0;\\ -1;\\ 0)\\)'],a:1,
  ok:'\\(p-\\Yv=(0.7-0,\\ 0.2-1,\\ 0.1-0)\\). The score of the true class goes up, the others go down, the first more than the third.',hint:'Subtract the one-hot vector \\((0,1,0)\\) from the probabilities.'},
 {q:'In the rule \\(\\Ws_{kj}\\leftarrow\\Ws_{kj}-\\Et(p_k-\\Yy_k)z_j\\), what happens to the weights leaving a hidden unit with \\(z_j=0\\)?',
  o:['They all grow','They all fall','They do not change','They are set to zero'],a:2,
  ok:'The change is proportional to \\(z_j\\): a unit that is off did not contribute to the score, so its outgoing weights are not corrected for this example.',hint:'Look at what multiplies the error in the formula.'},
 {q:'The true class received probability \\(p_t=0.99\\). What will the update of the weights of the last layer be like?',
  o:['Large, because the network is very confident','Almost zero, because \\(p-\\Yv\\) is almost zero for all the classes','Zero only for the true class','Negative for all the weights'],a:1,
  ok:'For the true class \\(p_t-1=-0.01\\); the other classes share the remaining \\(0.01\\). When the prediction is already right there is little to correct.',hint:'What is \\(p_k-\\Yy_k\\) for the true class? And how much probability is left for the others?'}],
'12a':[{q:'A network has three hidden layers, all with linear activation \\(y=z\\). What can it represent?',
  o:['Any continuous function','Only linear functions of the input, like a single layer','Only XOR','Step functions'],a:1,
  ok:'The product of several matrices is a matrix: \\(W^{(3)}W^{(2)}W^{(1)}\\Xv=W\'\\Xv\\). Without a nonlinearity between the layers, depth adds nothing.',hint:'What do you get by multiplying together the matrices of the three layers?'}],
12:[
 {q:'In the XOR network seen at the beginning, what does the hidden unit \\(h_2\\) compute, with weights \\((1,1)\\) and bias \\(-1.5\\)?',
  o:['1 if at least one input is 1','1 only if both inputs are 1','1 if the inputs are different','Always 0'],a:1,
  ok:'The sum \\(\\Xs_1+\\Xs_2-1.5\\) is positive only when \\(\\Xs_1=\\Xs_2=1\\). It is an AND; \\(h_1\\), with bias \\(-0.5\\), is an OR.',hint:'Try the four inputs and see when \\(\\Xs_1+\\Xs_2-1.5\\) exceeds zero.'},
 {q:'A fully connected layer has 5 inputs and 3 units. How many parameters does it have, counting the biases?',
  o:['8','15','18','20'],a:2,
  ok:'The weight matrix is \\(3\\times5=15\\), plus one bias for each of the 3 units: 18.',hint:'Each unit has one weight for each input, plus a bias.'},
 {q:'What does the universal approximation theorem guarantee?',
  o:['That gradient descent always finds the best weights','That there exists a network with one large enough hidden layer able to approximate a continuous function as closely as we like','That a few hidden units are enough','That the cost of a network is convex'],a:1,
  ok:'It is an existence result: it does not say how many units are needed, nor how to find the weights.',hint:'The theorem is about what a network can represent, not about how it is trained.'},
 {q:'In backpropagation, what is the derivative of the loss with respect to the weight \\(\\Ws_{ji}^{(l)}\\)?',
  o:['\\(\\delta_j^{(l)}\\,z_i^{(l-1)}\\): the error of the unit of arrival times the output of the unit of departure','\\(\\delta_i^{(l-1)}\\,z_j^{(l)}\\)','\\(\\sigma\'(a_j^{(l)})\\)','\\(\\Ws_{ji}^{(l)}\\,\\delta_j^{(l)}\\)'],a:0,
  ok:'The weight enters the loss only through \\(a_j^{(l)}=\\sum_i\\Ws_{ji}^{(l)}z_i^{(l-1)}\\): the derivative of \\(a_j^{(l)}\\) with respect to the weight is \\(z_i^{(l-1)}\\), and that of the loss with respect to \\(a_j^{(l)}\\) is \\(\\delta_j^{(l)}\\).',hint:'In the numerical example: \\(\\delta\\) of the node of arrival times the value of the node of departure.'},
 {q:'During training the training error keeps going down, while the validation error has started to rise. What is the best thing to do?',
  o:['Carry on: sooner or later the validation error will go down too','Stop and keep the weights from the moment when the validation error was lowest','Increase the step size','Remove the validation set'],a:1,
  ok:'It is early stopping. From that point on the network is learning the noise of the training set.',hint:'Which of the two errors says how the network will do on new data?'}],
'11a':[{q:'You have 100 training points, 60 oranges and 40 lemons, and you choose \\(\\Kk=100\\). What does k-NN predict for a new fruit?',
  o:['It depends on where the fruit is','Always "orange"','Always "lemon"','It cannot decide'],a:1,
  ok:'The 100 neighbours are all the data, wherever the point is: the most numerous class always wins. It is the extreme case of a \\(\\Kk\\) that is too large.',hint:'Which points end up among the 100 nearest, if there are 100 data points in all?'}],
'11b':[{q:'The weights are \\((\\Ws_0,\\Ws_1,\\Ws_2)=(0,\\,1,\\,0.5)\\) and \\(\\Et=0.2\\). The point \\((\\Xs_1,\\Xs_2)=(2,-2)\\) of class \\(-1\\) arrives. What happens?',
  o:['It is classified correctly: the weights stay the same','It is wrong: the new weights are \\((-0.2,\\,0.6,\\,0.9)\\)','It is wrong: the new weights are \\((0.2,\\,1.4,\\,0.1)\\)','It is wrong: the new weights are \\((0,\\,-1,\\,-0.5)\\)'],a:1,
  ok:'The score is \\(0+1\\cdot2+0.5\\cdot(-2)=1\\gt 0\\): predicted \\(+1\\), but the class is \\(-1\\). We subtract \\(0.2\\cdot(1,\\,2,\\,-2)\\): \\((0-0.2,\\ 1-0.4,\\ 0.5+0.4)\\).',hint:'First compute the score \\(\\Ws_0+\\Ws_1\\Xs_1+\\Ws_2\\Xs_2\\). If the sign is wrong, add \\(\\Et\\Yy\\Xv\\) with \\(\\Xv=(1,\\,2,\\,-2)\\).'}],
11:[
 {q:'Why is the training error of k-NN always zero with \\(\\Kk=1\\)?',
  o:['Because the model is linear','Because the nearest neighbour of every training point is the point itself','Because the data are separable','Because there are no hyperparameters'],a:1,
  ok:'Every training point is at distance zero from itself, so it "votes" for itself. This is why the training error says nothing about the choice of \\(\\Kk\\).',hint:'Who is the nearest point to a point that is already part of the data?'},
 {q:'Why does k-NN work badly when there are hundreds of features?',
  o:['Because it cannot be computed','Because all the points end up at almost the same distance, and "the nearest" loses its meaning','Because the boundary becomes a line','Because numerical labels are needed'],a:1,
  ok:'In many dimensions distances concentrate: the nearest point is only slightly nearer than the farthest, and resembling the nearest is no longer information.',hint:'Think back to the ratio between the distance of the nearest and that of the farthest.'},
 {q:'A perceptron has weights \\(\\Wv=(2,-1)\\) and bias \\(\\Bi=-1\\), with a step function. What output does it give for \\(\\Xv=(1,2)\\)?',
  o:['1, because the sum is positive','0, because the sum is \\(2-2-1=-1\\)','0, because the sum is zero','It cannot be said without the learning rate'],a:1,
  ok:'\\(a=2\\cdot1+(-1)\\cdot2-1=-1\\), which does not exceed zero: the neuron stays off.',hint:'Compute \\(a=\\Ws_1\\Xs_1+\\Ws_2\\Xs_2+\\Bi\\) and look at the sign.'},
 {q:'The points lie within distance \\(R=4\\) of the origin and are separable with margin \\(\\Gk=0.5\\). How many mistakes can the perceptron make at most?',
  o:['8','16','64','It depends on the number of points'],a:2,
  ok:'\\(R^2/\\Gk^2=16/0.25=64\\). The number of points does not appear in the bound.',hint:'The bound is \\(R^2/\\Gk^2\\).'},
 {q:'What happens if a perceptron is trained on the four XOR points?',
  o:['It converges after four mistakes','It converges, but slowly','It never stops: no line classifies them all','It finds a line that classifies four out of four correctly'],a:2,
  ok:'XOR is not linearly separable: any line gets at least one point wrong, so there is always a mistake to correct and the weights keep changing.',hint:'The convergence guarantee holds only for linearly separable data.'}],
'10a':[{q:'You toss two fair coins and get two heads, an event with probability ¼. How many bits of information does it carry?',
  o:['¼ of a bit','1 bit','2 bits','4 bits'],a:2,
  ok:'\\(\\log_2\\frac{1}{1/4}=2\\). It is the sum of one bit for each coin: for independent events probabilities multiply and bits add up.',hint:'Each coin, on its own, carries one bit. What happens to the bits of two independent events?'}],
'10b':[{q:'You have 20 normal emails and 10 spam. A question splits them into two groups: 12 normal and 6 spam on one side, 8 normal and 4 spam on the other. What is the information gain?',
  o:['Zero','About 0.33 bits','About 0.92 bits','1 bit'],a:0,
  ok:'In both groups spam is one third, exactly as before splitting. The entropy of each group equals the starting one, so the question has not reduced the uncertainty.',hint:'Compare the share of spam in the two groups with the share of spam at the start.'}],
10:[
 {q:'Which of these events has the highest information content?',
  o:['An event with probability 1','An event with probability ½','An event with probability 1/8','An event with probability 0.9'],a:2,
  ok:'\\(\\log_2 8=3\\) bits. The less likely an event is, the more bits it carries: the certain one carries zero.',hint:'The information content is \\(\\log_2(1/P)\\): it grows as \\(P\\) falls.'},
 {q:'A node contains 8 points: 4 of one class and 4 of the other. What is its entropy?',
  o:['0 bits','0.5 bits','1 bit','4 bits'],a:2,
  ok:'With two equally likely classes \\(H=\\tfrac12\\log_22+\\tfrac12\\log_22=1\\) bit: it is the most mixed node possible.',hint:'It is the same situation as a fair coin.'},
 {q:'A split sends 4 points out of 6 into a pure group (entropy 0) and 2 into a half-and-half group (entropy 1). What is the conditional entropy?',
  o:['0','About 0.33 bits','0.5 bits','1 bit'],a:1,
  ok:'\\(\\tfrac46\\cdot0+\\tfrac26\\cdot1\\approx0.33\\). Each group weighs in proportion to how many points it contains.',hint:'Take the mean of the two entropies, weighting each by the share of points in its group.'},
 {q:'You let a tree grow until every leaf contains a single training point. What do you expect?',
  o:['Training and test error both at zero','Zero training error, test error higher than with a shallower tree','High training error, low test error','The tree stops being a classifier'],a:1,
  ok:'The tree has memorized the noisy points too. On training it is perfect, but on new data the rectangles built around the noise are wrong.',hint:'Think back to the figure with the two error curves as the depth grows.'},
 {q:'Why, in a random forest, is each tree trained on a different sample and with features drawn at random?',
  o:['To make each tree more accurate','To make the trees different from each other: averaging reduces the variance only if the errors are not all the same','To reduce the depth of the trees','To be able to use categorical features'],a:1,
  ok:'If all the trees were the same, the vote would give the same result as a single tree. The variance of the mean falls like \\(\\sigma^2/n\\) only if the predictions are weakly correlated.',hint:'What would happen to the vote if the sixty trees were identical?'}],
'9a':[{q:'With two features, \\(\\Xv=(1,2)\\) and \\(\\Xv\'=(3,1)\\). What is the kernel \\(\\Ka(\\Xv,\\Xv\')=(\\Xv^\\top\\Xv\')^2\\)?',
  o:['5','10','25','50'],a:2,
  ok:'\\(\\Xv^\\top\\Xv\'=1\\cdot3+2\\cdot1=5\\), and \\(5^2=25\\). No squared feature has been computed.',hint:'First the dot product, then the square.'}],
9:[
 {q:'In the dual solution of an SVM, a data point has \\(\\Al_i=0\\). What does it mean?',
  o:['That it is misclassified','That it lies exactly on the edge of the street','That it lies beyond the margin on the right side and does not affect the boundary','That it is an outlier'],a:2,
  ok:'The weights are \\(\\sum_i\\Al_i\\Yy_i\\Xv_i\\): a data point with \\(\\Al_i=0\\) does not contribute, and could be removed without changing the solution.',hint:'Look at the formula that rebuilds \\(\\Wv^*\\) from the \\(\\Al_i\\).'},
 {q:'You must solve a ridge regression with \\(N=100\\) data points and \\(d=1\\,000\\,000\\) features. Which formula is cheaper?',
  o:['The one in the weights: it inverts a \\(d\\times d\\) matrix','The one in the data: it inverts an \\(N\\times N\\) matrix','They are equivalent in cost too','Neither: gradient descent is needed'],a:1,
  ok:'Inverting a \\(100\\times100\\) matrix is immediate; a \\(10^6\\times10^6\\) one is out of reach. The cost of the form in the data grows with \\(N\\), not with \\(d\\).',hint:'Compare the sizes of the two matrices to invert.'},
 {q:'Why can the dot product be replaced with a kernel without changing the algorithm?',
  o:['Because the kernel is always faster','Because in the dual form the data appear only through dot products between pairs of points','Because the kernel makes the data separable','Because the kernel eliminates the hyperparameters'],a:1,
  ok:'Both the dual problem and the prediction use the data only inside \\(\\Xv_i^\\top\\Xv_j\\). Putting \\(\\Ka(\\Xv_i,\\Xv_j)\\) in their place amounts to working in the feature space \\(\\Ph\\).',hint:'In what form do the data appear in the dual problem?'},
 {q:'In an SVM with RBF kernel you increase \\(\\Gk\\) a lot. What do you expect?',
  o:['The boundary becomes a line','The boundary tightens around the individual training points: risk of overfitting','The number of support vectors falls to two','The training error rises'],a:1,
  ok:'With a large \\(\\Gk\\) the similarity collapses as soon as you move away: each point affects only its immediate surroundings and the model memorizes.',hint:'Think back to the kernel matrix with a large \\(\\Gk\\): whom does each point resemble?'},
 {q:'What properties must a function have to be a valid kernel (Mercer conditions)?',
  o:['Be always positive','Be symmetric and give positive semidefinite kernel matrices','Be differentiable','Be 1 when the two points coincide'],a:1,
  ok:'They are the properties of every dot product. A kernel can also take negative values (the linear one does), and need not be 1 on the diagonal.',hint:'There are two conditions: one on swapping the two arguments, one on the sum \\(\\sum_{i,j}c_ic_j\\Ka(\\Xv_i,\\Xv_j)\\).'}],
'8a':[{q:'An SVM has \\(\\Wv=(2,-1)\\) and \\(\\Bi=1\\). Where is the point \\((0,2)\\)?',
  o:['On the boundary','Exactly on the edge of the street, on the side of class −1','Inside the street','Beyond the street, on the side of class +1'],a:1,
  ok:'The score is \\(2\\cdot0-1\\cdot2+1=-1\\): exactly the value of the points on the edge, on the −1 side. For comparison, \\((2,1)\\) has score \\(4-1+1=4\\): class +1, well beyond the street.',hint:'Compute \\(\\Wv^\\top\\Xv+\\Bi\\). The edges of the street are the points with score \\(+1\\) and \\(-1\\).'}],
8:[
 {q:'In the hard-margin SVM, how wide is the street?',
  o:['\\(\\lVert\\Wv\\rVert\\)','\\(1/\\lVert\\Wv\\rVert\\)','\\(2/\\lVert\\Wv\\rVert\\)','\\(2\\lVert\\Wv\\rVert\\)'],a:2,
  ok:'The edges are at score \\(\\pm1\\), that is at distance \\(1/\\lVert\\Wv\\rVert\\) from the boundary, one on each side. This is why minimizing \\(\\lVert\\Wv\\rVert\\) widens the street.',hint:'The distance is the score divided by \\(\\lVert\\Wv\\rVert\\). What score do the two edges have?'},
 {q:'You remove from the dataset a point that is not a support vector and train the SVM again. What changes?',
  o:['The boundary rotates slightly','The street widens','Nothing: the solution depends only on the support vectors','The problem becomes non-separable'],a:2,
  ok:'That point satisfied its constraint with room to spare: it was not "pushing" against the street, so removing it frees nothing.',hint:'In the figure with the draggable points, what happened when a point far from the street was moved?'},
 {q:'In the soft margin a point has slack \\(\\Sl_i=1.4\\). Where is it?',
  o:['Outside the street, on the right side','On the edge of the street','Inside the street, but on the right side of the boundary','On the wrong side of the boundary'],a:3,
  ok:'\\(\\Sl_i=1-\\Yy_i(\\Wv^\\top\\Xv_i+\\Bi)\\gt 1\\) means that label × score is negative: the point is misclassified.',hint:'The slack is \\(1-m\\), where \\(m\\) is label × score. What sign does \\(m\\) have if the slack exceeds 1?'},
 {q:'You increase \\(\\Rl\\) in the soft-margin SVM. What happens?',
  o:['The street narrows and the violations decrease','The street widens and the violations increase','The boundary stops being a line','Nothing, if the data are separable'],a:1,
  ok:'\\(\\Rl\\) weighs the term \\(\\lVert\\Wv\\rVert^2\\): the larger it is, the more it pays to have small weights, that is a wide street, accepting more points inside it.',hint:'Which of the two terms of the function to minimize becomes more important?'}],
'7a':[{q:'A model has \\(\\Wv=(2,-1)\\) and \\(\\Ws_0=-1\\). What probability does it assign to class 1 for the point \\(\\Xv=(1,1)\\)?',
  o:['0','About 0.27','0.5','About 0.73'],a:2,
  ok:'The score is \\(2\\cdot1-1\\cdot1-1=0\\), and \\(\\sigma(0)=\\tfrac12\\): the point lies exactly on the boundary.',hint:'First compute the score \\(\\Wv^\\top\\Xv+\\Ws_0\\), then recall the value of the sigmoid there.'}],
'7b':[{q:'On 100 customers a model gets TP = 8, FN = 2, FP = 12, TN = 78. What is the recall?',
  o:['10%','40%','80%','86%'],a:2,
  ok:'The true defaulters are \\(TP+FN=10\\), and the model found 8 of them: recall 80%. 40% is the precision (8 right alarms out of 20), 86% is the accuracy.',hint:'Recall looks only at the true positives: how many are there in all, and how many did the model find?'}],
7:[
 {q:'Why are least squares a bad choice for classifying?',
  o:['Because they have no closed formula','Because the squared loss also punishes predictions far beyond the right answer, and easy points move the boundary','Because they only work with one feature','Because the gradient is always zero'],a:1,
  ok:'For the squared loss predicting 3 when the answer is 1 is a serious error. So distant, obvious points pull the line and move the threshold.',hint:'Think back to what happened when the customers with a very high balance were added.'},
 {q:'Why do we not minimize the number of errors (0-1 loss) directly?',
  o:['Because it is a step function: the gradient is zero almost everywhere and does not indicate a direction','Because it is always equal to zero','Because it is not defined for two classes','Because it gives too much weight to outliers'],a:0,
  ok:'Shifting the weights slightly does not change the number of errors. Without a slope gradient descent cannot move.',hint:'What shape did the error curve have as the threshold varied?'},
 {q:'You train a logistic regression without penalty on perfectly separable data. What happens to the weights?',
  o:['They converge to zero','They converge to a finite value','They keep growing: the log loss always goes down without ever reaching a minimum','They oscillate'],a:2,
  ok:'Enlarging the weights makes the sigmoid steeper and every probability closer to the right answer. A penalty on the weights is needed to stop them.',hint:'If no point is on the wrong side, what effect does doubling all the weights have?'},
 {q:'You lower the threshold \\(t\\) from 0.5 to 0.2. What do you expect?',
  o:['Recall and precision both rise','Recall rises, precision tends to fall','Recall falls, precision rises','Nothing changes: the boundary is the same'],a:1,
  ok:'More customers are flagged: more true defaulters are found (higher recall), but among those flagged the false alarms increase (lower precision).',hint:'With a lower threshold do the flagged customers increase or decrease?'},
 {q:'A model has AUC = 0.5. What does it mean?',
  o:['That it gets half of the positives wrong','That its scores do not distinguish the classes better than chance','That it is the perfect model','That the best threshold is 0.5'],a:1,
  ok:'The ROC curve coincides with the diagonal: a positive is as likely as a negative to receive the higher score.',hint:'Which curve of the ROC figure corresponds to an area of 0.5?'}],
'6a':[{q:'Look at the chart above. Why, on the right, does the test error go back up?',
  o:['Because the variance explodes','Because the weights are so squashed that the model no longer follows the true function: the bias grows','Because the irreducible error increases','Because the polynomial changes degree'],a:1,
  ok:'With a huge \\(\\Rl\\) the curve becomes almost a horizontal line: stable (low variance) but far from the truth (high bias). It is underfitting.',hint:'Follow the two thin curves: on the right, which of the two rises?'}],
6:[
 {q:'Why does the intercept \\(\\Ws_0\\) not appear in the ridge penalty?',
  o:['Because it is always zero','Because it moves the curve up or down without making it more complex','Because it cannot be differentiated','Because it would make the problem non-convex'],a:1,
  ok:'The intercept only sets the average level of the predictions. Penalizing it would force the model towards zero with no gain in simplicity.',hint:'What changes in the shape of the curve if you increase only \\(\\Ws_0\\)?'},
 {q:'Two features of the dataset are identical. What happens with least squares and with ridge?',
  o:['Both have a unique solution','Least squares: infinitely many solutions; ridge: just one','Least squares: just one solution; ridge: infinitely many','Neither has a solution'],a:1,
  ok:'Without the penalty the cost has a flat channel of minima. The term \\(\\Rl\\lVert\\Wv\\rVert_2^2\\) turns it into a bowl: among all the equivalent solutions the one with the smallest weights is left.',hint:'Think back to the figure of the channel and the bowl.'},
 {q:'You have 200 features and suspect that about ten are needed. You want the model to tell you which. What do you use?',
  o:['Least squares','Ridge','Lasso','Ridge with a very large \\(\\Rl\\)'],a:2,
  ok:'The lasso sets exactly to zero the weights of the features that are not needed: those left with a non-zero weight are the selection. Ridge would keep them all, with small weights.',hint:'Which of the two methods produces weights that are exactly zero?'},
 {q:'A single weight: without the penalty the best value is \\(a=0.5\\) and the cost is \\(\\tfrac12(\\Ws-a)^2\\). With the lasso penalty and \\(\\Rl=1\\), where is the minimum?',
  o:['At \\(\\Ws=0.5\\)','At \\(\\Ws\\approx0.17\\)','At \\(\\Ws=0\\)','At \\(\\Ws=-0.5\\)'],a:2,
  ok:'The lasso takes \\(\\Rl\\) off the absolute value of the weight and, if that is not enough, sets it to zero: \\(0.5-1\\lt 0\\), so \\(\\Ws=0\\). With ridge it would be \\(0.5/(1+2)\\approx0.17\\).',hint:'Try it in the figure with the two panels: \\(a=0.5\\) and \\(\\Rl=1\\).'}],
'5a':[{q:'A test set of 1000 points, a loss with values between 0 and 1, and \\(\\delta=0.05\\). How far, at most, can the test error be from the true risk?',
  o:['About 0.004','About 0.043','About 0.14','About 0.43'],a:1,
  ok:'\\(\\sqrt{\\log(2/0.05)/(2\\cdot1000)}=\\sqrt{3.69/2000}\\approx0.043\\). With probability 95% the true error lies within 4.3 percentage points of the measured one.',hint:'Substitute into the formula: \\((b-a)^2=1\\), \\(\\log(2/\\delta)=\\log 40\\approx3.69\\), and \\(2N_{te}=2000\\).'}],
'5b':[{q:'You have 100 data points and 8 candidate models. How many training runs does leave-one-out require in all?',
  o:['8','100','108','800'],a:3,
  ok:'Each model must be trained once for every point left out: 100 training runs per model, times 8 models.',hint:'How many rounds does leave-one-out make for a single model? And how many models are there?'}],
5:[
 {q:'Why is the training error not a good estimate of the error on new data?',
  o:['Because it is computed on too few data','Because the same data are used both to build the model and to judge it','Because it uses the wrong loss','Because it depends on the degree of the polynomial'],a:1,
  ok:'The model was chosen precisely to do well on those data: the estimate is optimistic, the more so the more flexible the model is.',hint:'Think of a test marked when you already know the answers.'},
 {q:'You go from a test set of 500 points to one of 2000. How does the width of the Hoeffding band change?',
  o:['It stays the same','It halves','It becomes a quarter','It doubles'],a:1,
  ok:'The width goes like \\(1/\\sqrt{N_{te}}\\): with four times the data it halves.',hint:'Look at where \\(N_{te}\\) appears in the formula, and under which sign.'},
 {q:'Compared with a single hold-out, 5-fold cross-validation:',
  o:['Takes less time and gives a more stable estimate','Takes more time and gives a more stable estimate','Takes more time and gives a less stable estimate','Uses fewer data for training in each round'],a:1,
  ok:'Each model must be trained five times, but the mean over five splits depends less on chance.',hint:'How many times is each model trained? And what happens when several estimates are averaged?'},
 {q:'In a dataset 3% of the examples are of the positive class. What precaution is needed in cross-validation?',
  o:['Using leave-one-out','Using stratified folds, which preserve the proportions of the classes','Using a single very large fold','None: a random split is always enough'],a:1,
  ok:'With a random split some folds could be left with almost no positives; stratification guarantees that every fold mirrors the dataset.',hint:'What can happen to a fold if the positives are very few and are distributed at random?'}],
'1a':[{q:'You want to predict the income of a person from their years of education. What kind of problem is it?',
  o:['Classification','Regression','Probability estimation','Unsupervised learning'],a:1,
  ok:'Income is a continuous output. Predicting whether the person will repay a loan (yes or no) would be classification; predicting the probability that they repay it, probability estimation.',hint:'Ask yourself what kind of value income is: a category, any number or a probability?'}],
'3a':[{q:'In the figure above, take the rightmost point and drag it far up. What happens to the line?',
  o:['Almost nothing: it is one point out of fourteen','It moves up as a whole, staying parallel to itself','It rotates towards that point, even though the other thirteen have not moved','It stops passing through the point of the means'],a:2,
  ok:'The error is squared, so a distant point weighs a great deal: it is the same effect as the outlier of lesson 2. In addition that point is far from \\(\\bar{\\Xs}\\), its rectangle is large and it has a lot of "leverage" on the slope.',hint:'Try it in the figure, and look at how large the rectangle of that point is compared with the others.'}],
'4a':[{q:'In the figure, leave degree 1 and take the training points to the maximum; then set the noise to zero. Does the line improve?',
  o:['Yes: with enough data any model reaches the truth','Yes, but only by removing the noise','No: it is wrong on training and test, with any amount of data','No on training, yes on test'],a:2,
  ok:'The true function is a parabola and a line cannot represent it. It is underfitting, and it is not cured by collecting more data nor by removing the noise.',hint:'Try it and look at the two errors: do they fall towards \\(\\Sg^2\\) or stay high?'}],
'4b':[{q:'Now put the points back to 10 and the noise to its initial value, choose degree 5 and press "New dataset" several times. Then increase the points. What do you observe?',
  o:['The curve is always the same: degree 5 is stable','With few points the curve changes shape with every dataset; with many it becomes smooth and approaches the parabola','With many points the curve oscillates more and more','The test error is always lower than the training error'],a:1,
  ok:'With few points the model passes very close to the training data but oscillates in between, and changes with every sample: low training error, high test error. It is overfitting. With many points the curve settles on the parabola.',hint:'Look at the shape of the yellow curve while you press "New dataset" with 10 points, then with 300.'}],
1:[
 {q:'You want to predict the species of an iris flower from four measurements in centimetres. What type of problem is it?',
  o:['Regression','Classification','Unsupervised learning','Reinforcement learning'],a:1,
  ok:'The output is a category (one of three species), so it is classification; and the labels are there, so it is supervised.',hint:'Look at what type of value the output has, and whether it is present in the training data.'},
 {q:'A model has almost zero training error and high validation error. What is happening?',
  o:['Underfitting: the model is too rigid','Overfitting: the model is too sensitive to spurious patterns of the training set','The irreducible error is very high','The validation set is too large'],a:1,
  ok:'Low training and high validation is the signature of overfitting: the model has also learned the noise of the training data.',hint:'If it were a model that is too rigid, what would the training error be like?'},
 {q:'What is the validation set for?',
  o:['To learn the weights of the model','To choose between different models or hyperparameters','To give the final assessment of the chosen model','To estimate the variance of the noise'],a:1,
  ok:'The weights are learned on the training set; the validation set is for choosing model and hyperparameters; the final assessment is made on the test set.',hint:'Think back to the three errors: each has a different job.'},
 {q:'With \\(\\Kk=1\\), what is the training error of k-NN?',
  o:['Zero: every training point is the nearest to itself','Equal to the test error','The maximum possible','It depends on the normalization of the features'],a:0,
  ok:'Every training point has distance zero from itself and so copies its own label. Perfect accuracy on training, but poor generalization.',hint:'Ask yourself which training point is nearest to a training point.'}],
2:[
 {q:'The data are 1, 2, 3, 4 and 20, and the model predicts a constant \\(\\Ws\\). Which value minimizes the MSE?',
  o:['3','6','20','2.5'],a:1,
  ok:'The MSE of a constant model is lowest at the mean: (1+2+3+4+20)/5 = 6. The value 3, the median, minimizes the MAE instead.',hint:'In the first figure, where did the minimum end up after the fifth data point was added?'},
 {q:'\\(\\cL\\) is convex and differentiable, and you have found a point where \\(\\Gr\\cL(\\Wv)=0\\). What can you conclude?',
  o:['It is a local minimum, but might not be global','It is a global minimum','It could be a saddle point','Nothing, without looking at the second derivatives'],a:1,
  ok:'For a convex differentiable function, zero gradient is equivalent to global minimum. This is why convexity is so convenient.',hint:'What changes, for stationary points, when the function is convex?'},
 {q:'\\(\\cL(\\Wv)=\\tfrac12\\Wv^\\top A\\Wv\\) with eigenvalues of \\(A\\) equal to 1 and 50. For which constant step sizes does gradient descent converge?',
  o:['\\(\\Et<2\\)','\\(\\Et<2/50\\)','\\(\\Et<1/2\\)','For any \\(\\Et>0\\)'],a:1,
  ok:'We need \\(|1-\\Et\\lambda_i|<1\\) for every eigenvalue, that is \\(\\Et<2/\\lambda_{\\max}=2/50\\). The steepest direction rules.',hint:'The step must be fine for all directions at once: which is the most demanding?'},
 {q:'Why does SGD work, even though it uses a single example per step?',
  o:['Because every step lowers the cost anyway','Because the stochastic gradient is, on average, equal to the true one','Because it makes the cost function convex','Because it does not need a step size'],a:1,
  ok:'The gradient on an example drawn at random is an unbiased estimate of the full gradient. Single steps can even make the cost worse.',hint:'A single SGD step can raise the cost. What happens on average instead?'}],
3:[
 {q:'Which point does the least squares line always pass through?',
  o:['The origin','The point of the means \\((\\bar{\\Xs},\\bar{\\Yy})\\)','The data point with the largest \\(\\Xs\\)','The point of the medians'],a:1,
  ok:'From \\(\\Bi^*=\\bar{\\Yy}-\\Mm^*\\bar{\\Xs}\\) it follows that at \\(\\Xs=\\bar{\\Xs}\\) the line is exactly \\(\\bar{\\Yy}\\).',hint:'Look again at the formula for the intercept and substitute \\(\\Xs=\\bar{\\Xs}\\) into the line.'},
 {q:'If \\(\\Xs\\) and \\(\\Yy\\) are uncorrelated in the sample, what is the least squares line like?',
  o:['Horizontal, at the height of \\(\\bar{\\Yy}\\)','With slope 1','It is not defined','Vertical'],a:0,
  ok:'\\(\\Mm^*=\\mathrm{Cov}/\\mathrm{Var}=0\\) and \\(\\Bi^*=\\bar{\\Yy}\\): the best prediction is the mean, whatever \\(\\Xs\\) is.',hint:'What does the numerator of the slope formula become?'},
 {q:'You encode a feature with three categories as one-hot (three columns) and also add the intercept column. What happens to \\(\\Xm^\\top\\Xm\\)?',
  o:['It stays invertible','It is singular: the three columns add up to the intercept column','It is singular only if \\(N<3\\)','It becomes diagonal'],a:1,
  ok:'The columns are not linearly independent, so \\(\\Xm^\\top\\Xm\\) is not invertible. Dummy encoding, with one column fewer, solves it.',hint:'Try adding up the three one-hot columns, row by row.'},
 {q:'If we assume Laplace noise instead of Gaussian, which loss does maximum likelihood lead to?',
  o:['Still to the squared error','To the absolute error (\\(\\ell_1\\) loss)','To the hinge loss','To none: the likelihood can no longer be maximized'],a:1,
  ok:'Each assumption about the noise produces a different loss: Gaussian gives the squares, Laplace gives the absolute values.',hint:'The squares came from the exponent of the Gaussian. The lecture notes say what Laplace leads to.'}],
4:[
 {q:'The model \\(\\Yh=\\Ws_0+\\Ws_1\\Xs+\\Ws_2\\Xs^2\\) draws a parabola. Why is it still called linear regression?',
  o:['Because it is linear in \\(\\Xs\\)','Because it is linear in the weights \\(\\Wv\\)','Because the degree is low','Because its graph is a piecewise line'],a:1,
  ok:'The linearity that matters for least squares is the one in the parameters: \\(\\Yh=\\Wv^\\top\\Ph(\\Xs)\\). The inputs can be transformed in any way we like.',hint:'With respect to which variable do we differentiate when looking for the least squares solution?'},
 {q:'High training error and high test error. Diagnosis and remedy?',
  o:['Overfitting: more data are needed','Underfitting: a more expressive class of models is needed','It is just noise: there is nothing to do','Overfitting: the complexity must be reduced'],a:1,
  ok:'High error on both is underfitting. More data do not cure it: the hypothesis class must be changed.',hint:'How does an overfitting model do on the training set?'},
 {q:'You collect many more training data, keeping the same model. Which component of the expected error decreases most?',
  o:['The bias','The variance','The irreducible error','All three in the same way'],a:1,
  ok:'With more data the learned model depends less on the sample: the variance falls. The bias is, informally, the error left with infinite data, and the noise cannot be touched.',hint:'Which of the three pieces measures the dependence on the particular training set?'},
 {q:'You fit a polynomial of degree 5 to data generated by a parabola plus noise. What is its bias like?',
  o:['High, because the degree is wrong','Low: the class contains the true parabola','Equal to that of the line','It depends on the amount of noise'],a:1,
  ok:'A polynomial of degree 5 can represent a parabola (just set the weights of degree 3, 4 and 5 to zero), so the average model coincides with the truth. Its problem is the variance.',hint:'The bias concerns the average model over many datasets, not the single curve.'}]
};
for(const k in QUIZ)QZ[k]=()=>QUIZ[k].map(Q=>({q:pre(Q.q),o:Q.o.map(pre),a:Q.a,e:pre(Q.ok),h:pre(Q.hint)}));
const thumb=n=>'<span class="th" aria-hidden="true">'+(THUMB[n]||'')+'</span>';
function mountFigs(root){root.querySelectorAll('figure[data-fig]').forEach(f=>{
  const st=document.createElement('div');st.className='stage';f.insertBefore(st,f.firstChild);
  let o={};try{o=JSON.parse(f.dataset.opts||'{}')}catch(e){}
  try{FIG[f.dataset.fig](st,o)}catch(e){st.textContent='Figure not available.';console.error(f.dataset.fig,e)}
  renderMath(st);
})}
const TITLES={};
document.querySelectorAll('article.lesson').forEach(a=>{const n=+a.dataset.n;TITLES[n]=a.dataset.title;
  INIT[n]=function(){mountFigs(a);if(n===0)map0()}});
function map0(){
document.querySelectorAll('[data-cards]').forEach(c=>{c.innerHTML=LESS.filter(L=>L.go&&TITLES[L.go]).map(L=>`<a href="#lezione-${L.go}" data-go="${L.go}">${thumb(L.go)}<small>Lesson ${L.go} · ${L.t}</small><span>${TITLES[L.go]}</span><span class="d">${L.d}</span></a>`).join('')});
document.querySelectorAll('[data-upcoming]').forEach(t=>{const rest=LESS.filter(L=>!(L.go&&TITLES[L.go])&&L.p);const wrap=t.closest('[data-upwrap]');if(!rest.length){if(wrap)wrap.hidden=true;return}t.innerHTML='<thead><tr><th>On Blackboard</th><th>Topic</th><th>Part of the course</th></tr></thead><tbody>'+
  rest.map(L=>`<tr><td>${L.f}</td><td>${L.t}</td><td><span class="sw" style="background:${PART[L.p][0]}"></span>${PART[L.p][1]}</td></tr>`).join('')+'</tbody>'});
}
document.querySelectorAll('.lesson:not([data-n="0"])>section.hero').forEach(h=>{const a=document.createElement('a');a.className='back';a.href='#lezione-0';a.dataset.go='0';a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>Course map';h.insertBefore(a,h.firstChild)});
})();

/* Machine Learning: sfide «Prova tu», esercizi «Calcola tu» e gioco di smistamento (dicembre 2026).
   Un solo file per le due lingue: L(italiano, inglese) sceglie il testo in base a <html lang>.
   Le sfide sono figure del motore (FIG.lab_*), montate come le altre con <figure data-fig="lab_...">;
   gli esercizi usano EX di shared/gioco.js: <div class="ex" data-ex="2a"></div>.
   Tutti i dati delle sfide sono simulati, e ogni didascalia lo dice. */
(function(){
'use strict';
const M=window.__ML,{FIG,K,S,H,C,nf,kn,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend,lstsq,cheb,polyFit,mse}=M;
const EN=document.documentElement.lang==='en',L=(it,en)=>EN?en:it;
const ok=t=>'<span class="ok">'+t+'</span>',ko=t=>'<span class="ko">'+t+'</span>';
/* riga della sfida: obiettivo, stella quando è superata (resta salvata nel browser), coriandoli */
function sfida(st,id,goal){
  const tag=H('div',{class:'labtag'},st,L('Sfida','Challenge')+' · '+goal),star=H('b',{class:'sfok'},tag);
  const key='sfida|ml|'+id;try{if(localStorage.getItem(key)==='1')star.textContent='★'}catch(e){}
  return ()=>{star.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}coriandoli(st)};
}
/* piano con la stessa scala sui due assi: le distanze che si vedono sono quelle vere */
function square(st,W,Hh,xm,label){const m=[8,8,8,8],ym=xm*(Hh-16)/(W-16);
  const p=Plot(st,{W,H:Hh,m,xr:[0,xm],yr:[0,ym],label});S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);p.ym=ym;return p}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* punti sparsi attorno a un centro, mai troppo vicini fra loro */
function blob(r,n,cx,cy,sd,box,keep,gap){const P=[];let tries=0;
  while(P.length<n&&tries++<4000){const q=[cx+sd*r.n(),cy+sd*r.n()];
    if(q[0]<box[0]||q[0]>box[1]||q[1]<box[2]||q[1]>box[3])continue;
    if(keep.concat(P).some(o=>dist(o,q)<gap))continue;P.push(q)}return P}

/* ===== Lezione 1: gioco di smistamento, tre tipi di apprendimento ===== */
FIG.lab_sort=function(st){
  const win=sfida(st,'sort',L('metti ogni problema nel suo tipo di apprendimento','put each problem under its kind of learning'));
  const cats=['Supervised','Unsupervised','Reinforcement'];
  const items=[
    [L('Prevedere il prezzo di una casa da metratura e zona, avendo i prezzi di mille vendite passate','Predicting the price of a house from size and area, given the prices of a thousand past sales'),0,L('ci sono le risposte giuste (i prezzi): regressione','the right answers (the prices) are there: regression')],
    [L('Dividere i clienti in gruppi simili, senza sapere in anticipo quali gruppi esistono','Splitting customers into similar groups, without knowing in advance which groups exist'),1,L('nessuna etichetta: clustering','no labels: clustering')],
    [L('Un programma che impara gli scacchi giocando, sapendo solo se alla fine ha vinto o perso','A program that learns chess by playing, knowing only whether it won or lost at the end'),2,L('nessuno dice la mossa giusta, arriva solo una ricompensa','nobody tells the right move, only a reward arrives')],
    [L('Riconoscere lo spam a partire da email già marcate «spam» o «non spam»','Recognizing spam from emails already marked "spam" or "not spam"'),0,L('etichette note: classificazione','known labels: classification')],
    [L('Riassumere ogni immagine in pochi numeri che ne conservano il più possibile','Summarizing each image in a few numbers that keep as much of it as possible'),1,L('solo input, nessuna risposta: riduzione di dimensione','inputs only, no answers: dimensionality reduction')],
    [L('Un robot che impara a camminare e riceve un punto per ogni metro percorso','A robot that learns to walk and gets one point for every metre covered'),2,L('prove, errori e ricompense','trial, error and rewards')]];
  const box=H('div',{class:'sortg'},st),res=out(st);let done=0;
  items.forEach(([t,k,why])=>{const r=H('div',{class:'sortr'},box),lab=H('span',{class:'sortt'},r,t),bs=H('span',{class:'row'},r);
    cats.forEach((c,j)=>{const b=H('button',{type:'button'},bs,c);b.addEventListener('click',()=>{if(r.classList.contains('fatto'))return;
      if(j===k){r.classList.add('fatto');b.setAttribute('aria-pressed','true');lab.innerHTML=t+' <small>'+why+'</small>';done++;
        if(done===items.length){res.innerHTML=ok(L('Tutto al suo posto.','Everything in its place.'))+' '+L('La domanda da farsi è sempre la stessa: che cosa riceve chi impara? Le risposte giuste, solo i dati, oppure una ricompensa.','The question to ask is always the same: what does the learner receive? The right answers, the data alone, or a reward.');win()}
        else res.innerHTML=done+L(' su ',' out of ')+items.length+'.'}
      else{b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),500);res.innerHTML=L('Non lì. Chiediti: qualcuno fornisce la risposta giusta per ogni esempio?','Not there. Ask yourself: does anyone provide the right answer for each example?')}})})});
  res.innerHTML=L('Sei problemi, tre tipi. Scegli il tipo di ciascuno.','Six problems, three kinds. Pick the kind of each.');
};

/* ===== Lezione 1: fai tu il k-NN ===== */
FIG.lab_knn=function(st){
  const N=4,win=sfida(st,'knn',L('trova i 3 vicini più vicini di 4 punti nuovi','find the 3 nearest neighbours of 4 new points'));
  legend(st,[[C.blue,L('classe A','class A'),'dot'],[C.orange,L('classe B','class B'),'dot'],['#fff',L('new point','new point'),'dot']]);
  const p=square(st,560,372,10,L('Punti di due classi e un punto nuovo da classificare','Points of two classes and a new point to classify'));
  const g=S('g',null,p.g),res=out(st);let seed=3,round=0,D,q,near,sel,locked;
  const nb=btn(st,L('Prossimo punto','Next point'),()=>{if(round>=N)round=0;make()});
  function make(){
    for(;;){const r=rng(seed++*131+17);q=[4.2+1.6*r(),2.2+2*r()];
      const A=blob(r,13,3.3,3.4,1.55,[.5,9.5,.5,p.ym-.5],[q],.62),B=blob(r,13,6.7,3.2,1.55,[.5,9.5,.5,p.ym-.5],[q].concat(A),.62);
      D=A.map(a=>({x:a,c:0})).concat(B.map(b=>({x:b,c:1})));const o=D.map((d,i)=>[dist(d.x,q),i]).sort((a,b)=>a[0]-b[0]);
      if(D.length===26&&o[3][0]-o[2][0]>.22&&o[0][0]>.5){near=o.slice(0,3).map(a=>a[1]);D.r3=o[2][0];break}}
    sel=new Set();locked=false;nb.disabled=true;draw();
    res.innerHTML=L(`Punto ${round+1} di ${N}. Tocca i <b>tre</b> punti colorati più vicini al punto bianco: sono i suoi vicini con ${K('\\Kk=3')}.`,`Point ${round+1} of ${N}. Tap the <b>three</b> coloured points closest to the white one: they are its neighbours with ${K('\\Kk=3')}.`)}
  function draw(bad){g.textContent='';
    if(locked)S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:(p.sx(D.r3)-p.sx(0))+9,fill:'rgba(255,255,255,.06)',stroke:'#fff','stroke-dasharray':'5 5'},g);
    D.forEach((d,i)=>{const cx=p.sx(d.x[0]),cy=p.sy(d.x[1]);
      if(sel.has(i))S('circle',{cx,cy,r:13,fill:'none',stroke:bad&&!near.includes(i)?C.red:'#fff','stroke-width':2.5},g);
      const c=S('circle',{cx,cy,r:8,fill:d.c?C.orange:C.blue,style:'cursor:pointer'},g);
      c.addEventListener('click',()=>{if(locked)return;if(sel.has(i))sel.delete(i);else if(sel.size<3)sel.add(i);if(sel.size===3)check();else{draw();}})});
    S('circle',{cx:p.sx(q[0]),cy:p.sy(q[1]),r:9,fill:locked?(vote()?C.orange:C.blue):'#fff',stroke:'#fff','stroke-width':2.5},g)}
  const vote=()=>near.filter(i=>D[i].c===1).length>=2;
  function check(){const wrong=[...sel].filter(i=>!near.includes(i)).length;
    if(wrong){draw(true);res.innerHTML=ko(L('Non ancora.','Not yet.'))+' '+L(`${wrong===1?'Uno dei punti scelti non è':wrong+' dei punti scelti non sono'} fra i tre più vicini (anello rosso). Toglilo con un tocco e scegline un altro.`,`${wrong===1?'One of the chosen points is not':wrong+' of the chosen points are not'} among the three nearest (red ring). Tap to remove and pick another.`);return}
    locked=true;round++;nb.disabled=false;draw();const b=near.filter(i=>D[i].c===1).length,a=3-b;
    res.innerHTML=ok(L('Giusto.','Right.'))+' '+L(`I tre vicini votano: ${a} per A, ${b} per B. Il punto nuovo diventa <b style="color:${b>=2?C.orange:C.blue}">${b>=2?'B':'A'}</b>.`,`The three neighbours vote: ${a} for A, ${b} for B. The new point becomes <b style="color:${b>=2?C.orange:C.blue}">${b>=2?'B':'A'}</b>.`)+
      (round>=N?' '+L('Hai fatto a mano quello che k-NN fa per ogni punto: misurare tutte le distanze, tenere le più corte, contare i voti.','You did by hand what k-NN does for every point: measure all distances, keep the shortest, count the votes.'):'');
    if(round>=N){nb.textContent=L('Ricomincia','Start again');win()}else nb.textContent=L('Prossimo punto','Next point')}
  make();
};

/* ===== Lezione 2: scendere a occhi bendati ===== */
FIG.lab_blind=function(st){
  const T=6,win=sfida(st,'blind',L(`arriva in fondo alla valle in al massimo ${T} passi`,`reach the bottom of the valley in at most ${T} steps`));
  let eta=0.5,seed=4,G;
  slider(st,L('Lunghezza del passo ','Step size ')+K('\\Et'),0.1,2.4,0.05,eta,v=>nf(v,2),v=>{eta=v});
  const p=Plot(st,{W:600,H:300,m:[14,12,14,40],xr:[-5,5],yr:[0,10],label:L('Una valle nascosta: si vede solo la pendenza nel punto in cui ci si trova','A hidden valley: only the slope at the current point is visible')});
  p.axes([-4,-2,0,2,4],[],'w','');
  const g=S('g',null,p.g),res=out(st),row=H('div',{class:'row'},st);
  const sb=btn(row,L('Fai un passo','Take a step'),step);btn(row,L('Nuova valle','New valley'),()=>{seed++;start()});
  const f=w=>G.c*(w-G.a)*(w-G.a)/2+.5,sl=w=>G.c*(w-G.a);
  function start(){const r=rng(seed*53+9);const a=-2+4*r(),c=[.45,.7,1.1,1.7][Math.floor(r()*4)];G={a,c,w:[a>0?-4:4],end:false};p.yr[1]=(c*(4+Math.abs(a))*(4+Math.abs(a))/2+.5)*1.12;sb.disabled=false;draw();
    const s=sl(G.w[0]);res.innerHTML=L(`Sei in ${K('w='+kn(G.w[0],1))} e la valle non si vede. Sotto i piedi la pendenza è <b>${nf(s,2)}</b>: il terreno sale verso ${s>0?'destra':'sinistra'}, quindi si scende dall'altra parte. Scegli la lunghezza del passo e parti.`,`You are at ${K('w='+kn(G.w[0],1))} and the valley is hidden. Under your feet the slope is <b>${nf(s,2)}</b>: the ground rises to the ${s>0?'right':'left'}, so downhill is the other way. Choose the step size and go.`)}
  function draw(){g.textContent='';const base=p.ay+p.ah-16,W=G.w,cur=W[W.length-1];
    if(G.end){S('path',{d:p.curve(f,-5,5),fill:'none',stroke:C.pink,'stroke-width':2.5},g);
      S('path',{d:p.poly(W.map(w=>[w,f(w)])),fill:'none',stroke:'#fff','stroke-width':1.2,opacity:.7},g);
      S('line',{x1:p.sx(G.a),x2:p.sx(G.a),y1:p.ay,y2:p.ay+p.ah,stroke:'#555','stroke-dasharray':'4 4'},g);
      W.forEach((w,i)=>S('circle',{cx:p.sx(w),cy:clamp(p.sy(f(w)),-50,900),r:i===W.length-1?7:4.5,fill:C.yellow,opacity:i===W.length-1?1:.6},g));return}
    S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah-34,fill:'#161616'},g);
    S('text',{x:p.ax+p.aw/2,y:p.ay+(p.ah-34)/2+8,'text-anchor':'middle',style:'font-size:20px;fill:#666'},g).textContent=L('valle nascosta','hidden valley');
    W.forEach((w,i)=>{S('circle',{cx:p.sx(w),cy:base,r:i===W.length-1?8:4.5,fill:C.yellow,opacity:i===W.length-1?1:.45},g);
      if(i<W.length-1)S('text',{x:p.sx(w),y:base-10,'text-anchor':'middle',style:'font-size:12px'},g).textContent=i});
    const s=sl(cur),len=clamp(Math.abs(s)*26,10,150),x0=p.sx(cur),dir=s>0?-1:1;
    if(Math.abs(s)>.02){S('line',{x1:x0+dir*12,x2:x0+dir*(12+len),y1:base,y2:base,stroke:C.teal,'stroke-width':3},g);
      S('path',{d:`M${x0+dir*(20+len)} ${base}l${-dir*10} -6v12z`,fill:C.teal},g)}
    S('text',{x:clamp(x0,p.ax+70,p.ax+p.aw-70),y:base-24,'text-anchor':'middle',class:'tag'},g).textContent=L('slope ','slope ')+nf(s,2)}
  function step(){if(G.end)return;const W=G.w,w0=W[W.length-1],s0=sl(w0),w1=w0-eta*s0;W.push(w1);const s1=sl(w1),k=W.length-1;
    const hit=Math.abs(w1-G.a)<=.15;
    if(hit||k>=T){G.end=true;sb.disabled=true;draw();
      res.innerHTML=hit?ok(L(`Arrivato in ${k} ${k===1?'passo':'passi'}.`,`You got there in ${k} ${k===1?'step':'steps'}.`))+' '+L(`Ora la valle si vede: la pendenza è quasi zero (${nf(s1,2)}). Qui la curvatura era ${nf(G.c,2)}: con ${K('\\Et=1/'+kn(G.c,2)+'='+kn(1/G.c,2))} si arrivava in un passo solo, e oltre ${K('\\Et='+kn(2/G.c,2))} ogni passo allontana.`,`Now the valley is visible: the slope is almost zero (${nf(s1,2)}). The curvature here was ${nf(G.c,2)}: with ${K('\\Et=1/'+kn(G.c,2)+'='+kn(1/G.c,2))} one step was enough, and beyond ${K('\\Et='+kn(2/G.c,2))} every step moves you away.`)
        :ko(L(`${T} passi finiti`,`${T} steps used up`))+L(`, e il fondo è ancora a ${nf(Math.abs(w1-G.a),2)} di distanza. Guarda la valle e riprova: se la pendenza cambia segno hai scavalcato il fondo, se cresce il passo era troppo lungo.`,`, and the bottom is still ${nf(Math.abs(w1-G.a),2)} away. Look at the valley and try again: if the slope changes sign you jumped over the bottom, if it grows the step was too long.`);
      if(hit)win();return}
    draw();const flip=s0*s1<0,grow=Math.abs(s1)>Math.abs(s0);
    res.innerHTML=L(`Passo ${k} di ${T}. La pendenza è passata da ${nf(s0,2)} a <b>${nf(s1,2)}</b>. `,`Step ${k} of ${T}. The slope went from ${nf(s0,2)} to <b>${nf(s1,2)}</b>. `)+
      (flip&&grow?ko(L('Ha cambiato segno ed è cresciuta: hai scavalcato il fondo e sei finito più in alto. Accorcia molto il passo.','It changed sign and grew: you jumped over the bottom and ended up higher. Shorten the step a lot.'))
       :flip?L('Ha cambiato segno: hai scavalcato il fondo, ma sei più vicino. Accorcia un po\' il passo.','It changed sign: you jumped over the bottom, but you are closer. Shorten the step a little.')
       :Math.abs(s1)>.6*Math.abs(s0)?L('È calata poco: puoi allungare il passo.','It dropped only a little: you can lengthen the step.'):L('Sta calando bene: continua così.','It is dropping nicely: keep going.'))}
  start();
};

/* ===== Lezione 3: quanto pesa un solo punto ===== */
FIG.lab_pull=function(st){
  const win=sfida(st,'pull',L('trascina il punto rosa finché la retta passa per la stella','drag the pink point until the line goes through the star'));
  legend(st,[['#fff',L('data','data'),'dot'],[C.pink,L('punto da trascinare','point to drag'),'dot'],[C.yellow,L('least squares line','least squares line')],[C.gray,L('retta senza il punto rosa','line without the pink point'),'',"background:repeating-linear-gradient(90deg,#8c8c8c 0 5px,transparent 5px 9px)"]]);
  const X=[1,2,3,4,5,6,7,8],Y=[2.1,2.5,3.2,3.3,4.1,4.3,5.2,5.3],star=[10,7.5];let px=9,py=5.6,done=false;
  const p=Plot(st,{W:600,H:380,m:[40,12,14,40],xr:[0,11],yr:[0,12],label:L('Otto punti quasi allineati, un punto trascinabile e la retta dei minimi quadrati','Eight nearly aligned points, a draggable point and the least squares line')});
  p.axes([0,2,4,6,8,10],[0,2,4,6,8,10,12],'x','y');
  const fit=(xs,ys)=>{const n=xs.length,mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;let sxy=0,sxx=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)*(x-mx)});const m=sxy/sxx;return [m,my-m*mx]};
  const b0=fit(X,Y),g=S('g',null,p.g),res=out(st);
  function draw(){g.textContent='';const b=fit(X.concat(px),Y.concat(py)),at=b[0]*star[0]+b[1];
    S('line',{x1:p.sx(0),y1:p.sy(b0[1]),x2:p.sx(11),y2:p.sy(b0[0]*11+b0[1]),stroke:C.gray,'stroke-width':1.5,'stroke-dasharray':'5 4'},g);
    S('line',{x1:p.sx(px),y1:p.sy(py),x2:p.sx(px),y2:p.sy(b[0]*px+b[1]),stroke:C.pink,'stroke-width':1.5,opacity:.8},g);
    S('line',{x1:p.sx(0),y1:p.sy(b[1]),x2:p.sx(11),y2:p.sy(b[0]*11+b[1]),stroke:C.yellow,'stroke-width':2.5},g);
    X.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(Y[i]),r:5.5,fill:'#fff'},g));
    const sx=p.sx(star[0]),sy=p.sy(star[1]);let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:12;d+=(i?'L':'M')+(sx+r*Math.cos(a)).toFixed(1)+' '+(sy+r*Math.sin(a)).toFixed(1)}
    S('path',{d:d+'z',fill:Math.abs(at-star[1])<.12?C.green:'none',stroke:C.green,'stroke-width':2},g);
    const h=S('circle',{cx:p.sx(px),cy:p.sy(py),r:11,fill:C.pink,stroke:'#fff','stroke-width':2,class:'hd'},g);
    drag(p,h,(x,y)=>{px=clamp(Math.round(x*10)/10,.3,10.7);py=clamp(Math.round(y*10)/10,.3,11.7);draw()});
    const e=py-(b[0]*px+b[1]),hit=Math.abs(at-star[1])<.12;
    res.innerHTML=L(`Pendenza ${nf(b[0],2)} (senza il punto rosa: ${nf(b0[0],2)}). In ${K('x=10')} la retta vale <b>${nf(at,2)}</b>; la stella è a ${nf(star[1],1)}. `,`Slope ${nf(b[0],2)} (without the pink point: ${nf(b0[0],2)}). At ${K('x=10')} the line is at <b>${nf(at,2)}</b>; the star is at ${nf(star[1],1)}. `)+
      (hit?ok(L('Centrata.','Hit.'))+' '+L(`Un solo punto su nove ha spostato tutta la retta: il suo errore, ${nf(Math.abs(e),2)}, entra nel costo al quadrato, e la retta gli va incontro. Ora prova a metterlo al centro, vicino a ${K('x=4.5')}: anche molto in alto alza la retta ma quasi non la inclina.`,`A single point out of nine moved the whole line: its error, ${nf(Math.abs(e),2)}, enters the cost squared, and the line moves to meet it. Now try putting it in the middle, near ${K('x=4.5')}: even very high up it lifts the line but barely tilts it.`):L('Sposta il punto rosa: in alto e lontano dal centro fa più leva.','Move the pink point: high up and far from the centre it has more leverage.'));
    if(hit&&!done){done=true;win()}}
  draw();
};

/* ===== Lezione 4: indovina il grado ===== */
FIG.lab_degree=function(st){
  const RN=5,win=sfida(st,'degree',L(`scegli il grado che va meglio sul test in 3 round su ${RN}`,`pick the degree that does best on the test in 3 rounds out of ${RN}`));
  legend(st,[['#fff',L('training','training'),'dot'],[C.gray,L('test (nascosti finché non controlli)','test (hidden until you check)'),'dot'],[C.yellow,L('polinomio del grado scelto','polynomial of the chosen degree')]]);
  let deg=1,seed=2,round=0,score=0,D,shown=false;
  H('div',{class:'ctl-l'},st,L('Degree of the polynomial','Degree of the polynomial'));
  const bs=buttons(st,['1','2','3','4','5','6'],0,i=>{if(shown)return bs.set(deg-1);deg=i+1;draw()});
  const duo=H('div',{class:'duo'},st),ca=H('div',null,duo),cb=H('div',null,duo);
  const p=Plot(ca,{W:420,H:320,m:[30,10,10,42],xr:[-1,1],yr:[-2.4,2.4],label:L('Dati di training e polinomio adattato','Training data and fitted polynomial')});p.axes([-1,0,1],[-2,0,2],'x','y');
  const q=Plot(cb,{W:420,H:320,m:[46,10,10,42],xr:[.4,6.6],yr:[0,1],label:L('Errore di test per ogni grado','Test error for each degree')});
  const g=S('g',null,p.g),h=S('g',null,q.g),res=out(st),row=H('div',{class:'row'},st);
  const cb1=btn(row,L('Controlla sul test','Check on the test set'),check),nx=btn(row,L('Nuovi dati','New data'),()=>{if(round>=RN){round=0;score=0}make()});
  function make(){const r=rng(seed++*97+3),dt=1+Math.floor(r()*3),c=[];for(let j=0;j<=dt;j++)c.push(-1+2*r());c[dt]=(c[dt]<0?-1:1)*(.6+.4*Math.abs(c[dt]));
    let f=x=>{const t=cheb(x,dt,-1,1);let s=0;for(let j=0;j<=dt;j++)s+=c[j]*t[j];return s},mx=0;for(let i=0;i<=40;i++)mx=Math.max(mx,Math.abs(f(-1+i/20)));const sc=1.5/mx,ff=x=>sc*f(x);
    const xs=[],ys=[],xt=[],yt=[];for(let i=0;i<12;i++){const x=-1+2*(i+.15+.7*r())/12;xs.push(x);ys.push(ff(x)+.33*r.n())}
    for(let i=0;i<40;i++){const x=-1+2*r();xt.push(x);yt.push(ff(x)+.33*r.n())}
    const fits=[1,2,3,4,5,6].map(d=>polyFit(xs,ys,d,-1,1));
    D={xs,ys,xt,yt,fits,tr:fits.map(fn=>mse(fn,xs,ys)),te:fits.map(fn=>mse(fn,xt,yt))};D.best=D.te.indexOf(Math.min(...D.te));
    shown=false;cb1.disabled=false;nx.disabled=true;nx.textContent=L('Nuovi dati','New data');draw()}
  function draw(){g.textContent='';h.textContent='';q.axg.textContent='';
    if(shown)D.xt.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(D.yt[i]),r:3.5,fill:'none',stroke:C.gray,'stroke-width':1.3},g));
    S('path',{d:p.curve(D.fits[deg-1],-1,1),fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
    D.xs.forEach((x,i)=>S('circle',{cx:p.sx(x),cy:p.sy(D.ys[i]),r:5,fill:'#fff'},g));
    const top=shown?Math.min(Math.max(...D.te),5*D.te[D.best])*1.15:Math.max(...D.tr)*1.3;q.yr[1]=top;
    q.axes([1,2,3,4,5,6],[0,+(top/2).toPrecision(1),+(top*.9).toPrecision(1)],L('grado','degree'),shown?L('errore di test (MSE)','test error (MSE)'):L('errore di training (MSE)','training error (MSE)'),null,v=>nf(v,2));
    for(let d=1;d<=6;d++){const v=shown?D.te[d-1]:D.tr[d-1],y=Math.max(q.sy(Math.min(v,top)),q.ay);
      S('rect',{x:q.sx(d)-18,y,width:36,height:q.ay+q.ah-y,fill:shown?(d-1===D.best?C.green:C.red):'#777',opacity:d===deg?1:.45,stroke:d===deg?C.yellow:'none','stroke-width':2.5},h)}
    if(!shown)res.innerHTML=L(`Round ${round+1} di ${RN}, punti ${score}. Con il grado ${deg} l'errore di training è ${nf(D.tr[deg-1],3)}: più sali di grado, più scende. Quale grado andrà meglio su dati mai visti?`,`Round ${round+1} of ${RN}, score ${score}. With degree ${deg} the training error is ${nf(D.tr[deg-1],3)}: the higher the degree, the lower it gets. Which degree will do best on unseen data?`)}
  function check(){if(shown)return;shown=true;cb1.disabled=true;nx.disabled=false;const good=D.te[deg-1]<=1.1*D.te[D.best];round++;if(good)score++;draw();
    res.innerHTML=(good?ok(L('Punto preso.','Point scored.')):ko(L('Niente punto.','No point.')))+' '+L(`Sul test il grado ${deg} sbaglia ${nf(D.te[deg-1],3)}; il migliore è il grado ${D.best+1} con ${nf(D.te[D.best],3)}. `,`On the test set degree ${deg} gets ${nf(D.te[deg-1],3)}; the best is degree ${D.best+1} with ${nf(D.te[D.best],3)}. `)+
      (round>=RN?L(`Fine: ${score} su ${RN}. `,`Done: ${score} out of ${RN}. `)+(score>=3?ok(L('Sfida superata.','Challenge completed.'))+' '+L('L\'errore di training non ti ha ingannato: scende sempre, e non dice quale grado scegliere.','The training error did not fool you: it always goes down, and does not say which degree to choose.'):L('Riprova: l\'errore di training scende sempre con il grado, quello di test no.','Try again: the training error always goes down with the degree, the test error does not.')):L(`Punti ${score}.`,`Score ${score}.`));
    if(round>=RN){nx.textContent=L('Ricomincia','Start again');if(score>=3)win()}}
  make();
};

/* ===== Lezione 5: il finto genio ===== */
FIG.lab_fake=function(st){
  const n=40,goal=12,win=sfida(st,'fake',L('trova un modello che sul test sbaglia al massimo il 30%','find a model with a test error of 30% or less'));
  legend(st,[['#777',L('modelli provati','models tried'),'box'],[C.yellow,L('il migliore sul test','the best on the test set'),'dot'],[C.red,L('errore vero di tutti: 50%','true error of all: 50%')],[C.blue,L('fascia garantita per p modelli','band guaranteed for p models'),'box'],['#fff',L('il migliore, rimesso alla prova','the best, tested again'),'dot','background:none;border:2px solid #fff']]);
  let pN=5,seed=1,E=null,best=0,again=null,done=false;
  slider(st,L('Modelli provati sullo stesso test set, ','Models tried on the same test set, ')+K('p'),1,300,1,pN,v=>String(v),v=>{pN=v});
  const p=Plot(st,{W:600,H:290,m:[40,12,14,44],xr:[-.5,n+.5],yr:[0,1],label:L('Quanti modelli fanno un certo numero di errori sul test','How many models make a given number of errors on the test set')});
  const g=S('g',null,p.g),res=out(st),row=H('div',{class:'row'},st);
  const draws=(r,k)=>{let e=0;for(let i=0;i<n;i++)if(r()<.5)e++;return e};
  btn(row,L('Prova i modelli','Try the models'),()=>{const r=rng(seed++*7919+13);E=[];for(let i=0;i<pN;i++)E.push(draws(r));best=Math.min(...E);again=null;E.p=pN;E.r=r;rb.disabled=false;draw()});
  const rb=btn(row,L('Rimetti il migliore alla prova','Test the best one again'),()=>{if(!E)return;again=draws(E.r);draw()});rb.disabled=true;
  function draw(){g.textContent='';const cnt=new Array(n+1).fill(0);(E||[]).forEach(e=>cnt[e]++);const top=Math.max(4,...cnt)*1.15;p.yr[1]=top;
    p.axes([0,10,20,30,40],[0,Math.round(top/2),Math.floor(top*.95)],L('errore sul test (40 domande)','error on the test set (40 questions)'),L('modelli','models'),v=>Math.round(v/n*100)+'%');
    if(E){const eps=Math.sqrt(Math.log(2*E.p/.05)/(2*n))*n;S('rect',{x:p.sx(20-eps),y:p.ay,width:p.sx(20+eps)-p.sx(20-eps),height:p.ah,fill:C.blue,opacity:.13},g)}
    S('line',{x1:p.sx(20),x2:p.sx(20),y1:p.ay,y2:p.ay+p.ah,stroke:C.red,'stroke-width':2},g);
    S('line',{x1:p.sx(goal),x2:p.sx(goal),y1:p.ay,y2:p.ay+p.ah,stroke:C.orange,'stroke-dasharray':'5 4','stroke-width':1.5},g);
    S('text',{x:p.sx(goal)-6,y:p.ay+16,'text-anchor':'end',style:'fill:'+C.orange},g).textContent='30%';
    cnt.forEach((c,e)=>{if(c)S('rect',{x:p.sx(e-.4),y:p.sy(c),width:p.sx(e+.4)-p.sx(e-.4),height:p.ay+p.ah-p.sy(c),fill:'#777'},g)});
    if(E){S('circle',{cx:p.sx(best),cy:p.sy(cnt[best])-11,r:7,fill:C.yellow},g);
      if(again!==null)S('circle',{cx:p.sx(again),cy:p.ay+p.ah-12,r:7,fill:'none',stroke:'#fff','stroke-width':2.5},g)}
    if(!E){res.innerHTML=L('Ogni modello risponde a caso: il suo errore vero è 50%. Scegli quanti provarne e premi il pulsante: quanto sembra bravo il migliore?','Every model answers at random: its true error is 50%. Choose how many to try and press the button: how good does the best one look?');return}
    const hit=best<=goal,pc=x=>nf(x/n*100,1)+'%';
    res.innerHTML=L(`Il migliore di ${E.p} ${E.p===1?'modello':'modelli'} sbaglia il <b>${pc(best)}</b> sul test. `,`The best of ${E.p} ${E.p===1?'model':'models'} gets <b>${pc(best)}</b> wrong on the test set. `)+
      (again!==null?L(`Rimesso alla prova su 40 domande nuove sbaglia il <b>${pc(again)}</b>: l'errore vero era sempre 50%. `,`Tested again on 40 new questions it gets <b>${pc(again)}</b> wrong: the true error was 50% all along. `):'')+
      (hit?ok(L('Eccolo, il finto genio.','There it is, the fake genius.'))+' '+L('Non è bravo: è il più fortunato fra tanti. Se scegli il modello guardando il test, quell\'errore non è più una stima onesta: per questo la fascia azzurra si allarga con p.','It is not good: it is the luckiest of many. If you choose the model by looking at the test set, that error is no longer an honest estimate: this is why the blue band widens with p.'):L('Non basta: aumenta p, oppure riprova.','Not enough: increase p, or try again.'));
    if(hit&&!done){done=true;win()}}
  draw();
};

/* ===== Lezione 6: sei tentativi per trovare lambda ===== */
FIG.lab_lambda=function(st){
  const T=6,win=sfida(st,'lambda',L(`trova un λ a meno del 5% dal migliore in ${T} misure`,`find a λ within 5% of the best one in ${T} measurements`));
  legend(st,[['#fff',L('training','training'),'dot'],[C.yellow,L('polinomio di grado 9 con ridge','degree 9 polynomial with ridge')],[C.orange,L('errori di validation misurati','measured validation errors'),'dot'],[C.red,L('curva intera (alla fine)','whole curve (at the end)')]]);
  let t=-8,seed=6,D,tries,end;
  slider(st,K('\\log_{10}\\Rl'),-8,2,.25,t,v=>nf(v,2),v=>{t=v;draw()});
  const duo=H('div',{class:'duo'},st),ca=H('div',null,duo),cb=H('div',null,duo);
  const p=Plot(ca,{W:420,H:320,m:[30,10,10,42],xr:[-1,1],yr:[-2,2],label:L('Dati di training e curva adattata','Training data and fitted curve')});p.axes([-1,0,1],[-2,-1,0,1,2],'x','y');
  const q=Plot(cb,{W:420,H:320,m:[46,10,10,42],xr:[-8.4,2.4],yr:[0,1],label:L('Errore di validation al variare di lambda','Validation error as lambda varies')});
  const g=S('g',null,p.g),h=S('g',null,q.g),res=out(st),row=H('div',{class:'row'},st);
  const mb=btn(row,L('Misura sul validation','Measure on the validation set'),measure);btn(row,L('Nuovi dati','New data'),()=>{seed++;make()});
  const TS=[];for(let v=-8;v<=2.001;v+=.25)TS.push(+v.toFixed(2));
  const ex=v=>String(+v.toFixed(2)).replace('.',M.DECT).replace('-','-');
  function ridge(lam){const Phi=D.xs.map(x=>cheb(x,9,-1,1)),y=D.ys.slice(),s=Math.sqrt(lam);
    for(let j=1;j<=9;j++){const r=new Array(10).fill(0);r[j]=s;Phi.push(r);y.push(0)}
    const w=lstsq(Phi,y);return x=>{const c=cheb(x,9,-1,1);let v=0;for(let j=0;j<=9;j++)v+=w[j]*c[j];return v}}
  function make(){const r=rng(seed*211+5),xs=[],ys=[],xv=[],yv=[],f=x=>Math.sin(Math.PI*x);
    for(let i=0;i<11;i++){const x=-1+2*(i+.1+.8*r())/11;xs.push(x);ys.push(f(x)+.3*r.n())}
    for(let i=0;i<80;i++){const x=-.97+1.94*r();xv.push(x);yv.push(f(x)+.3*r.n())}
    D={xs,ys,xv,yv};D.fn=TS.map(v=>ridge(Math.pow(10,v)));D.va=D.fn.map(fn=>mse(fn,xv,yv));D.min=Math.min(...D.va);D.bi=D.va.indexOf(D.min);
    q.yr[1]=Math.min(Math.max(...D.va),5*D.min)*1.1;q.axes([-8,-6,-4,-2,0,2],[0,+(q.yr[1]/2).toPrecision(1),+(q.yr[1]*.9).toPrecision(1)],'log₁₀ λ',L('validation error','validation error'),null,v=>nf(v,2));
    tries=[];end=false;mb.disabled=false;draw();
    res.innerHTML=L(`Hai ${T} misure. Muovi il cursore, guarda la curva gialla e misura l'errore di validation dove ti sembra più promettente.`,`You have ${T} measurements. Move the slider, watch the yellow curve and measure the validation error where it looks most promising.`)}
  function draw(){g.textContent='';h.textContent='';const i=TS.indexOf(+t.toFixed(2));
    S('path',{d:p.curve(x=>Math.sin(Math.PI*x),-1,1),fill:'none',stroke:'#777','stroke-dasharray':'4 4','stroke-width':1.3},g);
    S('path',{d:p.curve(D.fn[i],-1,1),fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
    D.xs.forEach((x,k)=>S('circle',{cx:p.sx(x),cy:p.sy(D.ys[k]),r:5,fill:'#fff'},g));
    S('line',{x1:q.sx(t),x2:q.sx(t),y1:q.ay,y2:q.ay+q.ah,stroke:'#666','stroke-dasharray':'4 4'},h);
    if(end){S('path',{d:q.poly(TS.map((v,k)=>[v,Math.min(D.va[k],q.yr[1])])),fill:'none',stroke:C.red,'stroke-width':2},h);
      S('path',{d:`M${q.sx(TS[D.bi])-7} ${q.sy(D.min)-7}l14 14m0 -14l-14 14`,stroke:'#fff','stroke-width':2.5},h)}
    tries.forEach(k=>S('circle',{cx:q.sx(TS[k]),cy:Math.max(q.sy(Math.min(D.va[k],q.yr[1])),q.ay+5),r:6,fill:C.orange},h))}
  function measure(){if(end)return;const i=TS.indexOf(+t.toFixed(2));if(!tries.includes(i))tries.push(i);const v=D.va[i],hit=v<=1.05*D.min;
    if(hit||tries.length>=T){end=true;mb.disabled=true}draw();
    const bt=Math.min(...tries.map(k=>D.va[k]));
    res.innerHTML=L(`Misura ${tries.length} di ${T}: con ${K('\\Rl=10^{'+ex(t)+'}')} l'errore di validation è <b>${nf(v,3)}</b>. `,`Measurement ${tries.length} of ${T}: with ${K('\\Rl=10^{'+ex(t)+'}')} the validation error is <b>${nf(v,3)}</b>. `)+
      (hit?ok(L('Trovato.','Found.'))+' '+L(`Il minimo della curva intera è ${nf(D.min,3)}, in ${K('\\Rl=10^{'+ex(TS[D.bi])+'}')}. Con λ piccolo la curva insegue il rumore, con λ grande si appiattisce: in mezzo c'è il punto giusto, e lo si trova misurando sul validation.`,`The minimum of the whole curve is ${nf(D.min,3)}, at ${K('\\Rl=10^{'+ex(TS[D.bi])+'}')}. With a small λ the curve chases the noise, with a large λ it flattens: the right spot is in between, and you find it by measuring on the validation set.`)
       :end?ko(L('Misure finite.','No measurements left.'))+' '+L(`Il tuo migliore era ${nf(bt,3)}; il minimo è ${nf(D.min,3)}. Riprova con dati nuovi: parti da valori lontani fra loro e poi stringi.`,`Your best was ${nf(bt,3)}; the minimum is ${nf(D.min,3)}. Try again with new data: start from values far apart and then narrow down.`)
       :L('Dove misuri adesso?','Where do you measure next?'));
    if(hit)win()}
  make();
};
window.__MLLAB={L,EN,sfida,square,dist,blob,ok,ko};
})();

/* ===== Esercizi «Calcola tu», lezioni 1-6 ===== */
(function(){
const {L}=window.__MLLAB;
EX['1a']=()=>({q:L('Un modello prevede 3, 5 e 8 per tre case che in realtà valgono 2, 5 e 11 (in centinaia di migliaia di euro). Quanto valgono la somma degli errori al quadrato e l\'MSE?','A model predicts 3, 5 and 8 for three houses that are actually worth 2, 5 and 11 (in hundreds of thousands of euros). What are the sum of squared errors and the MSE?'),
  f:[{l:L('somma dei quadrati','sum of squares'),a:10,t:.001},{l:'MSE',a:10/3,t:.01}],
  h:L('Gli errori sono 1, 0 e −3. L\'MSE è la media dei loro quadrati.','The errors are 1, 0 and −3. The MSE is the mean of their squares.'),
  s:L('Errori: 3 − 2 = 1, 5 − 5 = 0, 8 − 11 = −3. Quadrati: 1, 0, 9. Somma 10, media 10/3 ≈ 3,33. L\'errore da 3 pesa nove volte quello da 1.','Errors: 3 − 2 = 1, 5 − 5 = 0, 8 − 11 = −3. Squares: 1, 0, 9. Sum 10, mean 10/3 ≈ 3.33. The error of 3 weighs nine times as much as the error of 1.')});
EX['1b']=()=>({q:L('Un classificatore viene provato su 200 esempi di test, mai usati per il training, e ne sbaglia 26. Quanto valgono l\'errore di test e l\'accuratezza, in percentuale?','A classifier is tried on 200 test examples, never used for training, and gets 26 wrong. What are the test error and the accuracy, as percentages?'),
  f:[{l:L('errore di test (%)','test error (%)'),a:13,t:.05},{l:L('accuratezza (%)','accuracy (%)'),a:87,t:.05}],
  h:L('Errore = sbagliati diviso totale. Accuratezza = 100% meno l\'errore.','Error = wrong ones divided by the total. Accuracy = 100% minus the error.'),
  s:L('26/200 = 13% di errore, quindi 87% di accuratezza. Vale come stima solo perché quegli esempi non sono serviti né ad allenare né a scegliere il modello.','26/200 = 13% error, so 87% accuracy. It counts as an estimate only because those examples were used neither to train nor to choose the model.')});
EX['2a']=()=>({q:L(R`Sui dati 1, 2, 3, 4 il costo della lezione è metà della media di \((\Yy_i-\Ws)^2\), e il suo gradiente è \(\Ws-2.5\). Parti da \(\Ws=0\) con \(\Et=0.4\): dove sei dopo un passo? E dopo due?`,R`On the data 1, 2, 3, 4 the cost of the lesson is half the mean of \((\Yy_i-\Ws)^2\), and its gradient is \(\Ws-2.5\). Start from \(\Ws=0\) with \(\Et=0.4\): where are you after one step? And after two?`),
  f:[{l:L('dopo un passo','after one step'),a:1,t:.005},{l:L('dopo due passi','after two steps'),a:1.6,t:.005}],
  h:L(R`Ogni passo: \(\Ws\leftarrow\Ws-\Et\,(\Ws-2.5)\).`,R`Each step: \(\Ws\leftarrow\Ws-\Et\,(\Ws-2.5)\).`),
  s:L(R`Primo passo: \(0-0.4\cdot(0-2.5)=1\). Secondo: \(1-0.4\cdot(1-2.5)=1.6\). A ogni passo la distanza dalla media 2,5 viene moltiplicata per \(1-\Et=0.6\): 2,5, poi 1,5, poi 0,9.`,R`First step: \(0-0.4\cdot(0-2.5)=1\). Second: \(1-0.4\cdot(1-2.5)=1.6\). At every step the distance from the mean 2.5 is multiplied by \(1-\Et=0.6\): 2.5, then 1.5, then 0.9.`)});
EX['2b']=()=>({q:L(R`Per \(f(\Ws)=\Ws^2-4\Ws+7\): quanto vale la derivata in \(\Ws=5\)? Dove arrivi con un passo di gradient descent da \(\Ws=5\) con \(\Et=0.25\)? E dov'è il minimo?`,R`For \(f(\Ws)=\Ws^2-4\Ws+7\): what is the derivative at \(\Ws=5\)? Where do you land with one gradient descent step from \(\Ws=5\) with \(\Et=0.25\)? And where is the minimum?`),
  f:[{l:L('derivata in 5','derivative at 5'),a:6,t:.005},{l:L('dopo un passo','after one step'),a:3.5,t:.005},{l:L('punto di minimo','minimum point'),a:2,t:.005}],
  h:L(R`La derivata è \(2\Ws-4\). Il minimo è dove si annulla.`,R`The derivative is \(2\Ws-4\). The minimum is where it vanishes.`),
  s:L(R`\(f'(5)=2\cdot5-4=6\). Passo: \(5-0.25\cdot6=3.5\). Minimo: \(2\Ws-4=0\), cioè \(\Ws=2\). La funzione è convessa, quindi quel punto è il minimo globale.`,R`\(f'(5)=2\cdot5-4=6\). Step: \(5-0.25\cdot6=3.5\). Minimum: \(2\Ws-4=0\), that is \(\Ws=2\). The function is convex, so that point is the global minimum.`)});
EX['3a']=()=>({q:L('Tre punti: (1; 2), (2; 3) e (3; 5). Calcola a mano la pendenza e l\'intercetta della retta dei minimi quadrati.','Three points: (1, 2), (2, 3) and (3, 5). Work out by hand the slope and the intercept of the least squares line.'),
  f:[{l:L('slope','slope'),a:1.5,t:.01},{l:L('intercept','intercept'),a:1/3,t:.01}],
  h:L(R`Pendenza = somma di \((x_i-\bar x)(y_i-\bar y)\) divisa per la somma di \((x_i-\bar x)^2\). La retta passa per il punto delle medie.`,R`Slope = sum of \((x_i-\bar x)(y_i-\bar y)\) divided by the sum of \((x_i-\bar x)^2\). The line passes through the point of the means.`),
  s:L(R`Medie: \(\bar x=2\), \(\bar y=10/3\). Numeratore: \((-1)(-4/3)+0+(1)(5/3)=3\). Denominatore: \(1+0+1=2\). Pendenza \(3/2=1.5\). Intercetta: \(10/3-1.5\cdot2=1/3\approx0.33\).`,R`Means: \(\bar x=2\), \(\bar y=10/3\). Numerator: \((-1)(-4/3)+0+(1)(5/3)=3\). Denominator: \(1+0+1=2\). Slope \(3/2=1.5\). Intercept: \(10/3-1.5\cdot2=1/3\approx0.33\).`)});
EX['3b']=()=>({q:L(R`Sugli stessi tre punti, (1; 2), (2; 3) e (3; 5), quanto vale la somma dei quadrati degli errori per la retta \(y=1+x\)? E per la retta dei minimi quadrati \(y=\tfrac13+1.5\,x\)?`,R`On the same three points, (1, 2), (2, 3) and (3, 5), what is the sum of squared errors for the line \(y=1+x\)? And for the least squares line \(y=\tfrac13+1.5\,x\)?`),
  f:[{l:L(R`retta \(y=1+x\)`,R`line \(y=1+x\)`),a:1,t:.005},{l:L('least squares line','least squares line'),a:1/6,t:.005}],
  h:L(R`Calcola la previsione in \(x=1,2,3\), poi l'errore, il quadrato, la somma.`,R`Compute the prediction at \(x=1,2,3\), then the error, the square, the sum.`),
  s:L(R`Retta \(y=1+x\): previsioni 2, 3, 4; errori 0, 0, 1; somma dei quadrati 1. Retta dei minimi quadrati: previsioni 1,83, 3,33, 4,83; errori 0,17, −0,33, 0,17; somma \(1/36+4/36+1/36=1/6\approx0.17\). Nessun'altra retta fa meno di così.`,R`Line \(y=1+x\): predictions 2, 3, 4; errors 0, 0, 1; sum of squares 1. Least squares line: predictions 1.83, 3.33, 4.83; errors 0.17, −0.33, 0.17; sum \(1/36+4/36+1/36=1/6\approx0.17\). No other line does better than this.`)});
EX['4a']=()=>({q:L(R`In un punto \(x_0\) il valore vero è 3,0. Allenando lo stesso modello su molti dataset diversi, la previsione media in \(x_0\) è 2,6 e la varianza delle previsioni è 0,25; il rumore ha varianza 0,10. Quanto valgono il bias al quadrato e l'errore atteso?`,R`At a point \(x_0\) the true value is 3.0. Training the same model on many different datasets, the average prediction at \(x_0\) is 2.6 and the variance of the predictions is 0.25; the noise has variance 0.10. What are the squared bias and the expected error?`),
  f:[{l:L('bias²','bias²'),a:.16,t:.002},{l:L('expected error','expected error'),a:.51,t:.002}],
  h:L('Errore atteso = bias² + varianza + errore irriducibile.','Expected error = bias² + variance + irreducible error.'),
  s:L('Bias: 2,6 − 3,0 = −0,4, al quadrato 0,16. Errore atteso: 0,16 + 0,25 + 0,10 = 0,51. Qui la parte più grande è la varianza: aiuterebbero più dati o un modello meno flessibile.','Bias: 2.6 − 3.0 = −0.4, squared 0.16. Expected error: 0.16 + 0.25 + 0.10 = 0.51. Here the largest part is the variance: more data or a less flexible model would help.')});
EX['4b']=()=>({q:L(R`Un polinomio di grado 5 in una variabile quanti pesi ha, contando la costante? E con 12 punti di training, con le \(x\) tutte diverse, qual è il grado più basso che può passare esattamente per tutti?`,R`How many weights does a polynomial of degree 5 in one variable have, counting the constant? And with 12 training points, all with different \(x\), what is the lowest degree that can pass exactly through all of them?`),
  f:[{l:L('pesi del grado 5','weights of degree 5'),a:6,t:.001},{l:L('grado che interpola 12 punti','degree that interpolates 12 points'),a:11,t:.001}],
  h:L(R`Un polinomio di grado \(M\) ha \(M+1\) coefficienti; per passare da \(N\) punti ne servono \(N\).`,R`A polynomial of degree \(M\) has \(M+1\) coefficients; to pass through \(N\) points you need \(N\) of them.`),
  s:L('Grado 5: sei pesi, dalla costante al termine di quinto grado. Con 12 punti servono 12 coefficienti: grado 11. L\'errore di training va a zero, ma è l\'overfitting della lezione: fra un punto e l\'altro la curva oscilla.','Degree 5: six weights, from the constant to the fifth-degree term. With 12 points you need 12 coefficients: degree 11. The training error goes to zero, but this is the overfitting of the lesson: between one point and the next the curve oscillates.')});
EX['5a']=()=>({q:L(R`Hai un test set di 500 esempi e misuri l'errore con la loss 0-1, quindi \(b-a=1\). Con \(\delta=0.05\), quanto vale la semiampiezza della fascia di Hoeffding, in punti percentuali? E con 2000 esempi?`,R`You have a test set of 500 examples and measure the error with the 0-1 loss, so \(b-a=1\). With \(\delta=0.05\), what is the half-width of the Hoeffding band, in percentage points? And with 2000 examples?`),
  f:[{l:L('con 500 esempi','with 500 examples'),a:6.074,t:.06},{l:L('con 2000 esempi','with 2000 examples'),a:3.037,t:.04}],
  h:L(R`\(\epsilon=\sqrt{\log(2/\delta)\,/\,(2N_{te})}\), con il logaritmo naturale.`,R`\(\epsilon=\sqrt{\log(2/\delta)\,/\,(2N_{te})}\), with the natural logarithm.`),
  s:L(R`\(\log(2/0.05)=\log 40\approx3.689\). Con 500 esempi: \(\sqrt{3.689/1000}\approx0.0607\), cioè 6,07 punti. Con 2000: \(\sqrt{3.689/4000}\approx0.0304\), cioè 3,04 punti. Quadruplicare i dati dimezza la fascia.`,R`\(\log(2/0.05)=\log 40\approx3.689\). With 500 examples: \(\sqrt{3.689/1000}\approx0.0607\), that is 6.07 points. With 2000: \(\sqrt{3.689/4000}\approx0.0304\), that is 3.04 points. Four times the data halves the band.`)});
EX['5b']=()=>({q:L('Fai una 5-fold cross-validation su 100 dati per confrontare 4 gradi di polinomio. Quanti dati di training ci sono in ogni giro? Quanti modelli alleni in tutto? Per un certo grado gli errori dei cinque giri sono 0,30, 0,24, 0,36, 0,28 e 0,32: quanto vale il suo errore di cross-validation?','You run a 5-fold cross-validation on 100 data points to compare 4 polynomial degrees. How many training points are there in each round? How many models do you train in total? For one degree the errors of the five rounds are 0.30, 0.24, 0.36, 0.28 and 0.32: what is its cross-validation error?'),
  f:[{l:L('dati di training per giro','training points per round'),a:80,t:.001},{l:L('modelli allenati','models trained'),a:20,t:.001},{l:L('errore di cross-validation','cross-validation error'),a:.3,t:.002}],
  h:L('A ogni giro un quinto dei dati resta fuori. Ogni grado si allena una volta per giro. L\'errore di cross-validation è la media dei giri.','In each round one fifth of the data is left out. Each degree is trained once per round. The cross-validation error is the mean over the rounds.'),
  s:L('Ogni giro tiene fuori 20 dati e allena su 80. Modelli: 4 gradi × 5 giri = 20. Media: (0,30 + 0,24 + 0,36 + 0,28 + 0,32)/5 = 1,50/5 = 0,30.','Each round leaves out 20 points and trains on 80. Models: 4 degrees × 5 rounds = 20. Mean: (0.30 + 0.24 + 0.36 + 0.28 + 0.32)/5 = 1.50/5 = 0.30.')});
EX['6a']=()=>({q:L(R`Con un solo peso il costo ridge della lezione è \(\tfrac12(\Ws-a)^2+\Rl\,\Ws^2\). Se senza multa il peso migliore è \(a=6\), quanto vale il peso ottimo con \(\Rl=1\)? E con \(\Rl=4\)?`,R`With a single weight the ridge cost of the lesson is \(\tfrac12(\Ws-a)^2+\Rl\,\Ws^2\). If without the penalty the best weight is \(a=6\), what is the optimal weight with \(\Rl=1\)? And with \(\Rl=4\)?`),
  f:[{l:L(R`con \(\Rl=1\)`,R`with \(\Rl=1\)`),a:2,t:.005},{l:L(R`con \(\Rl=4\)`,R`with \(\Rl=4\)`),a:2/3,t:.006}],
  h:L(R`Derivata uguale a zero: \((\Ws-a)+2\,\Rl\,\Ws=0\).`,R`Derivative equal to zero: \((\Ws-a)+2\,\Rl\,\Ws=0\).`),
  s:L(R`\(\Ws^*=a/(1+2\Rl)\). Con \(\Rl=1\): \(6/3=2\). Con \(\Rl=4\): \(6/9\approx0.67\). Ridge divide il peso: lo rimpicciolisce sempre, ma non lo porta mai esattamente a zero.`,R`\(\Ws^*=a/(1+2\Rl)\). With \(\Rl=1\): \(6/3=2\). With \(\Rl=4\): \(6/9\approx0.67\). Ridge divides the weight: it always shrinks it, but never brings it exactly to zero.`)});
EX['6b']=()=>({q:L(R`Stesso peso, ora con il lasso: \(\tfrac12(\Ws-a)^2+\Rl\,|\Ws|\), sempre con \(a=6\). Quanto vale il peso ottimo con \(\Rl=4\)? E con \(\Rl=7\)?`,R`Same weight, now with the lasso: \(\tfrac12(\Ws-a)^2+\Rl\,|\Ws|\), again with \(a=6\). What is the optimal weight with \(\Rl=4\)? And with \(\Rl=7\)?`),
  f:[{l:L(R`con \(\Rl=4\)`,R`with \(\Rl=4\)`),a:2,t:.005},{l:L(R`con \(\Rl=7\)`,R`with \(\Rl=7\)`),a:0,t:.005}],
  h:L(R`Per \(\Ws\gt0\) la derivata è \((\Ws-a)+\Rl\). Controlla il segno del risultato.`,R`For \(\Ws\gt0\) the derivative is \((\Ws-a)+\Rl\). Check the sign of the result.`),
  s:L(R`Con \(\Rl=4\): \(\Ws^*=a-\Rl=2\). Con \(\Rl=7\): \(a-\Rl=-1\) non è positivo, quindi la multa spinge il peso fino a zero e lì si ferma: \(\Ws^*=0\). Il lasso sottrae invece di dividere, ed è così che azzera i pesi.`,R`With \(\Rl=4\): \(\Ws^*=a-\Rl=2\). With \(\Rl=7\): \(a-\Rl=-1\) is not positive, so the penalty pushes the weight down to zero and stops there: \(\Ws^*=0\). The lasso subtracts instead of dividing, and that is how it zeroes weights.`)});
})();

/* ===== Sfide delle lezioni 7-12 ===== */
(function(){
'use strict';
const M=window.__ML,{FIG,K,S,H,C,nf,kn,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend}=M;
const {L,sfida,square,dist,blob,ok,ko}=window.__MLLAB;

/* ===== Lezione 7: la soglia che costa meno ===== */
FIG.lab_cost=function(st){
  const cFN=5,cFP=1,win=sfida(st,'cost',L('trova la soglia che costa meno alla banca','find the threshold that costs the bank the least'));
  legend(st,[[C.blue,L('clienti che pagano','customers who repay'),'dot'],[C.orange,L('clienti insolventi','customers who default'),'dot'],['#fff',L('soglia: da qui in su il prestito è rifiutato','threshold: from here up the loan is refused')],[C.yellow,L('costi già provati','costs tried so far'),'dot'],[C.red,L('curva intera (alla fine)','whole curve (at the end)')]]);
  let t=.5,done=false;const r=rng(10),sg=z=>1/(1+Math.exp(-z)),G=[],B=[];
  /* probabilità calibrate: ogni cliente diventa insolvente con la probabilità prevista */
  for(let i=0;i<100;i++){const pr=sg(-1.1+1.5*r.n()),y=r()<pr,j=r();(y?B:G).push([pr,j])}
  const cost=x=>{const fn=B.filter(b=>b[0]<x).length,fp=G.filter(g=>g[0]>=x).length;return {fn,fp,c:cFN*fn+cFP*fp}};
  const TS=[];for(let i=2;i<=98;i++)TS.push(i/100);const CS=TS.map(x=>cost(x).c),cmin=Math.min(...CS),seen=new Set();
  slider(st,L('Threshold ','Threshold ')+K('t'),.02,.98,.01,t,v=>nf(v,2),v=>{t=v;draw()});
  const duo=H('div',{class:'duo'},st),ca=H('div',null,duo),cb=H('div',null,duo);
  const p=Plot(ca,{W:420,H:300,m:[12,10,12,42],xr:[0,1],yr:[0,2.2],label:L('Probabilità di insolvenza prevista per ogni cliente e soglia','Predicted probability of default for each customer and threshold')});
  p.axes([0,.25,.5,.75,1],[],L('probabilità di insolvenza prevista','predicted probability of default'),'');
  const q=Plot(cb,{W:420,H:300,m:[46,10,12,42],xr:[0,1],yr:[0,Math.max(...CS)*1.08],label:L('Costo totale per ogni soglia provata','Total cost for each threshold tried')});
  q.axes([0,.25,.5,.75,1],[0,50,100,150].filter(v=>v<q.yr[1]),L('threshold','threshold'),L('total cost','total cost'));
  const g=S('g',null,p.g),h=S('g',null,q.g),res=out(st);
  function draw(){g.textContent='';h.textContent='';const k=cost(t);seen.add(Math.round(t*100));
    S('rect',{x:p.sx(t),y:p.ay,width:p.sx(1)-p.sx(t),height:p.ah,fill:'#fff',opacity:.07},g);
    G.forEach(a=>{const bad=a[0]>=t;S('circle',{cx:p.sx(a[0]),cy:p.sy(.15+.8*a[1]),r:4.5,fill:C.blue,stroke:bad?C.red:'none','stroke-width':2.2},g)});
    B.forEach(a=>{const bad=a[0]<t;S('circle',{cx:p.sx(a[0]),cy:p.sy(1.25+.8*a[1]),r:4.5,fill:C.orange,stroke:bad?C.red:'none','stroke-width':2.2},g)});
    S('line',{x1:p.sx(t),x2:p.sx(t),y1:p.ay,y2:p.ay+p.ah,stroke:'#fff','stroke-width':2},g);
    if(done)S('path',{d:q.poly(TS.map((x,i)=>[x,CS[i]])),fill:'none',stroke:C.red,'stroke-width':2},h);
    seen.forEach(i=>{const x=i/100;S('circle',{cx:q.sx(x),cy:q.sy(cost(x).c),r:3.5,fill:C.yellow,opacity:.85},h)});
    S('circle',{cx:q.sx(t),cy:q.sy(k.c),r:6.5,fill:'none',stroke:'#fff','stroke-width':2},h);
    const hit=k.c===cmin,c5=cost(.5).c;
    res.innerHTML=L(`Con soglia ${nf(t,2)}: ${k.fn} insolventi accettati (costo ${cFN} l'uno) e ${k.fp} buoni clienti rifiutati (costo ${cFP} l'uno). Costo totale <b>${k.c}</b>. `,`With threshold ${nf(t,2)}: ${k.fn} defaulters accepted (cost ${cFN} each) and ${k.fp} good customers refused (cost ${cFP} each). Total cost <b>${k.c}</b>. `)+
      (hit?ok(L('È il minimo.','This is the minimum.'))+' '+L(`Con la soglia a 0,50 il costo sarebbe ${c5}. Quando un errore costa più dell'altro, la soglia migliore non è ½. Il conto: rifiutare conviene quando ${K('5\\,p\\gt 1-p')}, cioè da ${K('p=1/6')} in su, circa ${nf(1/6,2)}.`,`With the threshold at 0.50 the cost would be ${c5}. When one error costs more than the other, the best threshold is not ½. The sum: refusing pays when ${K('5\\,p\\gt 1-p')}, that is from ${K('p=1/6')} up, about ${nf(1/6,2)}.`):L('Gli anelli rossi sono gli errori. Muovi la soglia e cerca il costo più basso.','The red rings are the errors. Move the threshold and look for the lowest cost.'));
    if(hit&&!done){done=true;win();draw()}}
  draw();
};

/* ===== Lezione 8: chi regge la strada? ===== */
function maxMargin(P,N){let best=null;const dot=(n,x)=>n[0]*x[0]+n[1]*x[1];
  const test=(n,c,m)=>{if(m<=0)return;for(const x of P)if(dot(n,x)-c<m-1e-7)return;for(const x of N)if(c-dot(n,x)<m-1e-7)return;if(!best||m>best.m)best={n,c,m}};
  for(const a of P)for(const b of N){const d=dist(a,b),n=[(a[0]-b[0])/d,(a[1]-b[1])/d];test(n,(dot(n,a)+dot(n,b))/2,d/2)}
  const tri=(A,Bq,sg)=>{for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(const q of Bq){const dx=A[j][0]-A[i][0],dy=A[j][1]-A[i][1],l=Math.hypot(dx,dy);if(l<1e-9)continue;
    let n=[-dy/l,dx/l],D=dot(n,A[i])-dot(n,q);if(D<0){n=[-n[0],-n[1]];D=-D}
    const mid=(dot(n,A[i])+dot(n,q))/2;test(sg>0?n:[-n[0],-n[1]],sg*mid,D/2)}};
  tri(P,N,1);tri(N,P,-1);return best}
FIG.lab_sv=function(st){
  const NEED=2,win=sfida(st,'sv',L(`indovina i vettori di supporto in ${NEED} dataset`,`guess the support vectors in ${NEED} datasets`));
  legend(st,[[C.blue,L('class +1','class +1'),'dot'],[C.orange,L('class −1','class −1'),'dot'],['#fff',L('la tua scelta','your choice'),'dot','background:none;border:2px solid #fff'],[C.yellow,L('vettori di supporto veri','true support vectors'),'dot','background:none;border:2px solid #FFFF00']]);
  const p=square(st,560,400,10,L('Due classi separabili: quali punti reggono il margine','Two separable classes: which points hold the margin'));
  const g=S('g',null,p.g),res=out(st),row=H('div',{class:'row'},st);let seed=2,D,sel,shown,wins=0;
  const cb=btn(row,L('Controlla','Check'),check);btn(row,L('Nuovi punti','New points'),make);
  function make(){
    for(;;){const r=rng(seed++*613+29),a=Math.PI*2*r(),cx=5,cy=p.ym/2,d=2.15;
      const box=[.6,9.4,.6,p.ym-.6],P=blob(r,6,cx+d*Math.cos(a),cy+d*Math.sin(a),1.15,box,[],.7),N=blob(r,6,cx-d*Math.cos(a),cy-d*Math.sin(a),1.15,box,P,.7);
      if(P.length<6||N.length<6)continue;const b=maxMargin(P,N);if(!b||b.m<.45)continue;
      const all=P.map(x=>({x,y:1})).concat(N.map(x=>({x,y:-1})));let okk=true;
      all.forEach(o=>{o.d=o.y*(b.n[0]*o.x[0]+b.n[1]*o.x[1]-b.c);o.sv=Math.abs(o.d-b.m)<1e-6;if(!o.sv&&o.d-b.m<.28)okk=false});
      if(!okk)continue;D={all,b};break}
    sel=new Set();shown=false;cb.disabled=false;draw();
    res.innerHTML=L(`Tocca i punti che secondo te toccano il bordo della strada più larga: i vettori di supporto. Possono essere due o tre. Dataset riusciti: ${wins} su ${NEED}.`,`Tap the points you think touch the edge of the widest street: the support vectors. There can be two or three. Datasets solved: ${wins} out of ${NEED}.`)}
  function draw(){g.textContent='';const b=D.b;
    if(shown){const t=[-b.n[1],b.n[0]],ln=(c,o)=>{const x0=[b.n[0]*c,b.n[1]*c];return S('line',Object.assign({x1:p.sx(x0[0]-30*t[0]),y1:p.sy(x0[1]-30*t[1]),x2:p.sx(x0[0]+30*t[0]),y2:p.sy(x0[1]+30*t[1])},o),g)};
      const c1=[b.n[0]*(b.c-b.m),b.n[1]*(b.c-b.m)],c2=[b.n[0]*(b.c+b.m),b.n[1]*(b.c+b.m)],pt=(c,k)=>p.sx(c[0]+k*30*t[0]).toFixed(1)+' '+p.sy(c[1]+k*30*t[1]).toFixed(1);
      S('path',{d:`M${pt(c1,-1)}L${pt(c1,1)}L${pt(c2,1)}L${pt(c2,-1)}z`,fill:C.yellow,opacity:.13},g);
      ln(b.c,{stroke:'#fff','stroke-width':2});ln(b.c-b.m,{stroke:C.yellow,'stroke-dasharray':'5 4'});ln(b.c+b.m,{stroke:C.yellow,'stroke-dasharray':'5 4'})}
    D.all.forEach((o,i)=>{const cx=p.sx(o.x[0]),cy=p.sy(o.x[1]);
      if(shown&&o.sv)S('circle',{cx,cy,r:16,fill:'none',stroke:C.yellow,'stroke-width':2.5},g);
      if(sel.has(i))S('circle',{cx,cy,r:12,fill:'none',stroke:'#fff','stroke-width':2.5},g);
      S('circle',{cx,cy,r:8,fill:o.y>0?C.blue:C.orange,style:'cursor:pointer'},g).addEventListener('click',()=>{if(shown)return;if(sel.has(i))sel.delete(i);else sel.add(i);draw()})})}
  function check(){if(shown)return;if(!sel.size){res.innerHTML=L('Scegli almeno un punto.','Pick at least one point.');return}
    shown=true;cb.disabled=true;const sv=D.all.map((o,i)=>o.sv?i:-1).filter(i=>i>=0),good=sv.length===sel.size&&sv.every(i=>sel.has(i));if(good)wins++;draw();
    res.innerHTML=(good?ok(L('Esatto.','Exactly.')):ko(L('Non proprio.','Not quite.')))+' '+L(`I vettori di supporto sono ${sv.length} (anello giallo): i soli punti sul bordo della strada, larga ${nf(2*D.b.m,2)}. Tutti gli altri potresti spostarli o toglierli senza muovere il confine. Dataset riusciti: ${Math.min(wins,NEED)} su ${NEED}.`,`There are ${sv.length} support vectors (yellow ring): the only points on the edge of the street, which is ${nf(2*D.b.m,2)} wide. You could move or remove all the others without shifting the boundary. Datasets solved: ${Math.min(wins,NEED)} out of ${NEED}.`);
    if(good&&wins===NEED)win()}
  make();
};

/* ===== Lezione 9: a ogni dataset il suo kernel ===== */
FIG.lab_kernel=function(st){
  const win=sfida(st,'kernel',L('per ognuno dei tre dataset trova il kernel più semplice che separa tutti i punti','for each of the three datasets find the simplest kernel that separates all the points'));
  const KN=[L('Linear','Linear'),L('Polinomiale di grado 2','Polynomial, degree 2'),'RBF'];
  const kf=[(a,b)=>1+a[0]*b[0]+a[1]*b[1],(a,b)=>{const d=1+a[0]*b[0]+a[1]*b[1];return d*d},(a,b)=>Math.exp(-2*((a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1])))],lam=[1e-2,1e-3,1e-3];
  const r=rng(41),DS=[[],[],[]];
  for(let i=0;i<20;i++){DS[0].push([[-1+.42*r.n(),-.6+.42*r.n()],1]);DS[0].push([[1+.42*r.n(),.7+.42*r.n()],-1])}
  for(let i=0;i<20;i++){const a=2*Math.PI*r(),d=.7*Math.sqrt(r());DS[1].push([[d*Math.cos(a),d*Math.sin(a)],1])}
  for(let i=0;i<22;i++){const a=2*Math.PI*r(),d=1.4+.5*r();DS[1].push([[d*Math.cos(a),d*Math.sin(a)],-1])}
  for(let i=0;i<20;i++){const a=Math.PI*(i+.5)/20;DS[2].push([[1.25*Math.cos(a)-.6+.07*r.n(),1.25*Math.sin(a)-.35+.07*r.n()],1]);DS[2].push([[.6-1.25*Math.cos(a)+.07*r.n(),.35-1.25*Math.sin(a)+.07*r.n()],-1])}
  function solve(A,b){const n=b.length;A=A.map(x=>x.slice());b=b.slice();
    for(let i=0;i<n;i++){let m=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[m][i]))m=k;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];
      for(let k=i+1;k<n;k++){const f=A[k][i]/A[i][i];if(!f)continue;for(let j=i;j<n;j++)A[k][j]-=f*A[i][j];b[k]-=f*b[i]}}
    const x=new Array(n);for(let i=n-1;i>=0;i--){let s=b[i];for(let j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i]}return x}
  const cache={};
  function model(d,k){const key=d+'-'+k;if(cache[key])return cache[key];const X=DS[d].map(a=>a[0]),y=DS[d].map(a=>a[1]),n=X.length;
    const A=X.map((a,i)=>X.map((b,j)=>kf[k](a,b)+(i===j?lam[k]:0))),al=solve(A,y),f=x=>{let s=0;for(let i=0;i<n;i++)s+=al[i]*kf[k](X[i],x);return s};
    const wrong=X.filter((x,i)=>f(x)*y[i]<=0).length;return cache[key]={f,wrong}}
  const simplest=[0,1,2].map(d=>[0,1,2].find(k=>model(d,k).wrong===0)),got=[false,false,false];let d=0,k=2;
  H('div',{class:'ctl-l'},st,'Dataset');const bd=buttons(st,['1','2','3'],0,i=>{d=i;draw()});
  H('div',{class:'ctl-l'},st,'Kernel');buttons(st,KN,2,i=>{k=i;draw()});
  legend(st,[[C.blue,L('class +1','class +1'),'dot'],[C.orange,L('class −1','class −1'),'dot'],['#fff',L('boundary','boundary')]]);
  const p=Plot(st,{W:440,H:440,m:[8,8,8,8],xr:[-2.3,2.3],yr:[-2.3,2.3],label:L('Punti di due classi e regioni del classificatore con il kernel scelto','Points of two classes and regions of the classifier with the chosen kernel'),maxw:440});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g),res=out(st),cv=document.createElement('canvas');cv.width=cv.height=88;const ctx=cv.getContext('2d');
  function draw(){g.textContent='';const m=model(d,k),n=88,im=ctx.createImageData(n,n);
    const V=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)V[j*n+i]=m.f([-2.3+4.6*(i+.5)/n,2.3-4.6*(j+.5)/n]);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=V[j*n+i],o=(j*n+i)*4,a=clamp(Math.abs(v),0,1);
      /* confine: un pixel il cui vicino a destra o sotto ha segno diverso */
      const edge=(i<n-1&&v*V[j*n+i+1]<0)||(j<n-1&&v*V[(j+1)*n+i]<0);im.data[o]=edge?255:v>0?88:255;im.data[o+1]=edge?255:v>0?196:134;im.data[o+2]=edge?255:v>0?221:47;im.data[o+3]=edge?235:40+70*a}
    ctx.putImageData(im,0,0);p.image(cv);
    DS[d].forEach(a=>{const f=m.f(a[0])*a[1]<=0;S('circle',{cx:p.sx(a[0][0]),cy:p.sy(a[0][1]),r:6,fill:a[1]>0?C.blue:C.orange,stroke:f?C.red:'#000','stroke-width':f?3:1},g)});
    if(m.wrong===0&&k===simplest[d])got[d]=true;
    const tick=got.map((x,i)=>(x?'✓':'·')+' dataset '+(i+1)).join('   ');
    res.innerHTML=(m.wrong?ko(L(`${m.wrong} ${m.wrong===1?'punto sbagliato':'punti sbagliati'}`,`${m.wrong} ${m.wrong===1?'point wrong':'points wrong'}`))+L(' (anello rosso): questo kernel non basta per questi dati.',' (red ring): this kernel is not enough for these data.')
      :k===simplest[d]?ok(L('Separa tutto, ed è il più semplice che ci riesce.','It separates everything, and it is the simplest one that does.')):L('Separa tutto, ma un kernel più semplice ci riesce lo stesso: più flessibilità del necessario vuol dire più rischio di overfitting.','It separates everything, but a simpler kernel does it too: more flexibility than needed means more risk of overfitting.'))+
      '<br><span class="dim">'+tick+'</span>';
    if(got.every(x=>x)&&!draw.done){draw.done=true;win()}}
  draw();
};

/* ===== Lezione 10: venti domande, ma ne bastano tre ===== */
FIG.lab_20q=function(st){
  const win=sfida(st,'20q',L('scopri l\'oggetto segreto con al massimo 3 domande','find the secret object with at most 3 questions'));
  const col=[C.blue,C.orange,C.green];
  /* forma (0 cerchio, 1 quadrato, 2 triangolo), colore (0 blu, 1 arancione, 2 verde), grande, pieno */
  const O=[[0,0,1,1],[0,0,0,0],[1,0,1,0],[1,1,0,1],[1,1,1,1],[2,1,0,0],[2,2,1,0],[1,0,0,1]];
  const Q=[[L('È blu?','Is it blue?'),o=>o[1]===0],[L('È grande?','Is it big?'),o=>o[2]===1],[L('È pieno?','Is it filled?'),o=>o[3]===1],[L('È un cerchio?','Is it a circle?'),o=>o[0]===0],[L('È un quadrato?','Is it a square?'),o=>o[0]===1],[L('È un triangolo?','Is it a triangle?'),o=>o[0]===2],[L('È verde?','Is it green?'),o=>o[1]===2]];
  const h2=x=>x<=0||x>=1?0:-(x*Math.log2(x)+(1-x)*Math.log2(1-x));
  const W=600,svg=S('svg',{viewBox:`0 0 ${W} 96`,class:'plot',role:'img','aria-label':L('Otto oggetti: uno è quello segreto','Eight objects: one is the secret one')},st);svg.style.maxWidth=W+'px';
  const qb=H('div',{class:'row'},st),res=out(st);res.style.minHeight='5em';let cand,secret,asked,seed=5,log;
  btn(st,L('Nuova partita','New game'),start);
  function start(){const r=rng(seed++*17+3);secret=Math.floor(r()*8);cand=[0,1,2,3,4,5,6,7];asked=0;log='';draw()}
  function draw(){svg.textContent='';qb.textContent='';
    O.forEach((o,i)=>{const cx=38+i*75,cy=48,s=o[2]?24:13,on=cand.includes(i),at={fill:o[3]?col[o[1]]:'none',stroke:col[o[1]],'stroke-width':3,opacity:on?1:.13};
      if(cand.length===1&&on)S('rect',{x:cx-34,y:6,width:68,height:84,rx:10,fill:'none',stroke:C.yellow,'stroke-width':2},svg);
      if(o[0]===0)S('circle',Object.assign({cx,cy,r:s},at),svg);else if(o[0]===1)S('rect',Object.assign({x:cx-s,y:cy-s,width:2*s,height:2*s},at),svg);
      else S('path',Object.assign({d:`M${cx} ${cy-s*1.1}L${cx+s*1.15} ${cy+s*.9}L${cx-s*1.15} ${cy+s*.9}z`},at),svg)});
    const n=cand.length;
    if(n>1)Q.forEach(([t,f])=>{const k=cand.filter(i=>f(O[i])).length,b=H('button',{type:'button'},qb,t+` <small style="opacity:.75">${k} ${L('sì su','yes out of')} ${n} · ${nf(h2(k/n),2)} bit</small>`);
      b.disabled=k===0||k===n;b.addEventListener('click',()=>{const ans=f(O[secret]),before=cand.length;cand=cand.filter(i=>f(O[i])===ans);asked++;
        log=L(`«${t}» ${ans?'Sì':'No'}. Da ${before} a ${cand.length} candidati: ${nf(Math.log2(before/cand.length),2)} bit guadagnati. `,`"${t}" ${ans?'Yes':'No'}. From ${before} to ${cand.length} candidates: ${nf(Math.log2(before/cand.length),2)} bits gained. `);draw()})});
    const bits=Math.log2(8/n);
    if(n===1){const good=asked<=3;res.innerHTML=log+(good?ok(L(`Trovato in ${asked} domande.`,`Found in ${asked} questions.`)):ko(L(`Trovato, ma con ${asked} domande.`,`Found, but with ${asked} questions.`)))+' '+L('Per distinguere 8 oggetti servono log₂ 8 = 3 bit: ci si arriva in tre domande solo se ognuna divide i candidati a metà, cioè vale 1 bit. Una domanda sbilanciata (1 sì su 8) vale in media poco più di mezzo bit.','Telling 8 objects apart takes log₂ 8 = 3 bits: three questions are enough only if each one splits the candidates in half, that is, is worth 1 bit. An unbalanced question (1 yes out of 8) is worth a little more than half a bit on average.');if(good)win()}
    else res.innerHTML=log+L(`Domande fatte: ${asked}. Candidati rimasti: ${n} su 8. Informazione raccolta: ${nf(bits,2)} bit su 3. Accanto a ogni domanda c'è il suo guadagno atteso: scegli quella che ne promette di più.`,`Questions asked: ${asked}. Candidates left: ${n} out of 8. Information collected: ${nf(bits,2)} bits out of 3. Next to each question is its expected gain: pick the one that promises the most.`)}
  start();
};

/* ===== Lezione 11: fai tu il perceptron ===== */
FIG.lab_perc=function(st){
  const eta=.3,win=sfida(st,'perc',L('correggi il perceptron finché separa tutti i punti','correct the perceptron until it separates all the points'));
  legend(st,[[C.blue,L('class +1','class +1'),'dot'],[C.orange,L('class −1','class −1'),'dot'],[C.red,L('punti sbagliati: tocca uno di questi','misclassified points: tap one of these'),'dot','background:none;border:2px solid #FC6255'],['#fff',L('confine del perceptron','perceptron boundary')]]);
  const p=Plot(st,{W:600,H:454,m:[8,8,8,8],xr:[-4,4],yr:[-3,3],label:L('Punti di due classi e la retta del perceptron','Points of two classes and the perceptron line')});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g),res=out(st);let seed=3,D,w,b,n,fin;btn(st,L('Nuovi punti','New points'),make);
  const sc=o=>w[0]*o.x[0]+w[1]*o.x[1]+b,bad=o=>o.y*sc(o)<=0;
  function make(){
    for(;;){const r=rng(seed++*271+11),a=2*Math.PI*r(),ws=[Math.cos(a),Math.sin(a)],bs=-.4+.8*r(),P=[];let tries=0;
      while(P.length<18&&tries++<3000){const x=[-3.6+7.2*r(),-2.6+5.2*r()],s=ws[0]*x[0]+ws[1]*x[1]+bs,y=s>0?1:-1;
        if(Math.abs(s)<.45||P.some(o=>dist(o.x,x)<.5)||P.filter(o=>o.y===y).length>=9)continue;P.push({x,y})}
      if(P.length<18)continue;w=[Math.cos(a+2.2),Math.sin(a+2.2)];b=.5;D=P;
      const R2=Math.max(...P.map(o=>o.x[0]*o.x[0]+o.x[1]*o.x[1]+1)),gm=Math.min(...P.map(o=>o.y*(ws[0]*o.x[0]+ws[1]*o.x[1]+bs)))/Math.hypot(ws[0],ws[1],bs);
      D.bound=Math.ceil(R2/(gm*gm));if(P.filter(bad).length>=4)break}
    n=0;fin=false;draw();say('')}
  function say(pre){const k=D.filter(bad).length;
    res.innerHTML=pre+(k?L(`Correzioni fatte: ${n}. Punti sbagliati: <b>${k}</b>. Tocca un punto con l'anello rosso: i pesi si spostano di ${K('\\Et\\,\\Yy\\,\\Xv')} verso di lui, con ${K('\\Et='+kn(eta,1))}.`,`Corrections made: ${n}. Misclassified points: <b>${k}</b>. Tap a point with a red ring: the weights move by ${K('\\Et\\,\\Yy\\,\\Xv')} towards it, with ${K('\\Et='+kn(eta,1))}.`)
      :ok(L(`Separati con ${n} correzioni.`,`Separated with ${n} corrections.`))+' '+L(`Per questi punti il teorema di convergenza garantisce che ne bastano al più ${D.bound}, qualunque sia l'ordine in cui scegli gli errori. Ogni correzione può rovinare altri punti, ma il conto totale è limitato.`,`For these points the convergence theorem guarantees that at most ${D.bound} are enough, whatever order you pick the mistakes in. Each correction may spoil other points, but the total count is bounded.`))}
  function draw(){g.textContent='';const l=Math.hypot(w[0],w[1]);
    if(l>1e-9){const nn=[w[0]/l,w[1]/l],c=-b/l,x0=[nn[0]*c,nn[1]*c],t=[-nn[1],nn[0]];
      S('line',{x1:p.sx(x0[0]-12*t[0]),y1:p.sy(x0[1]-12*t[1]),x2:p.sx(x0[0]+12*t[0]),y2:p.sy(x0[1]+12*t[1]),stroke:'#fff','stroke-width':2.5},g);
      const m=[clamp(x0[0],-3.2,3.2),clamp(x0[1],-2.3,2.3)];S('line',{x1:p.sx(m[0]),y1:p.sy(m[1]),x2:p.sx(m[0]+.6*nn[0]),y2:p.sy(m[1]+.6*nn[1]),stroke:C.blue,'stroke-width':2.5},g);
      S('text',{x:p.sx(m[0]+.85*nn[0]),y:p.sy(m[1]+.85*nn[1])+5,'text-anchor':'middle',style:'fill:'+C.blue+';font-size:17px'},g).textContent='+1'}
    D.forEach(o=>{const cx=p.sx(o.x[0]),cy=p.sy(o.x[1]),e=bad(o);if(e)S('circle',{cx,cy,r:13,fill:'none',stroke:C.red,'stroke-width':2.5},g);
      S('circle',{cx,cy,r:8,fill:o.y>0?C.blue:C.orange,style:'cursor:pointer'},g).addEventListener('click',()=>{if(fin)return;
        if(!bad(o)){say(L('Quel punto è già dalla parte giusta: il perceptron impara solo dagli errori. ','That point is already on the right side: the perceptron learns only from mistakes. '));return}
        w=[w[0]+eta*o.y*o.x[0],w[1]+eta*o.y*o.x[1]];b+=eta*o.y;n++;draw();if(!D.filter(bad).length){fin=true;say('');win()}else say('')})})}
  make();
};

/* ===== Lezione 12: quanti neuroni servono? ===== */
FIG.lab_hidden=function(st){
  const HS=[1,2,3,4,8],FR=50,win=sfida(st,'hidden',L('trova il numero più piccolo di neuroni nascosti che supera il 97% di accuratezza','find the smallest number of hidden neurons that gets above 97% accuracy'));
  const r0=rng(5),X=[],Y=[];
  for(let i=0;i<60;i++){const a=2*Math.PI*r0(),d=.9*Math.sqrt(r0());X.push([d*Math.cos(a),d*Math.sin(a)]);Y.push(1)}
  for(let i=0;i<80;i++){const a=2*Math.PI*r0(),d=1.5+.8*r0();X.push([d*Math.cos(a),d*Math.sin(a)]);Y.push(0)}
  function train(Hn){const r=rng(1000+Hn),W=[],B=[],V=[],n=X.length,snaps=[],lr=.6,mom=.9;let c=0,vc=0;
    for(let j=0;j<Hn;j++){W.push([r.n()*1.2,r.n()*1.2]);B.push(r.n()*.5);V.push(r.n()*.5)}
    const vW=W.map(()=>[0,0]),vB=B.map(()=>0),vV=V.map(()=>0);
    const fw=(x,h)=>{let z=c;for(let j=0;j<Hn;j++){const a=Math.tanh(W[j][0]*x[0]+W[j][1]*x[1]+B[j]);if(h)h[j]=a;z+=V[j]*a}return 1/(1+Math.exp(-z))};
    const h=new Array(Hn);
    for(let s=0;s<=FR*60;s++){
      if(s%60===0){let loss=0,good=0;for(let i=0;i<n;i++){const q=fw(X[i]);loss-=Y[i]?Math.log(q+1e-12):Math.log(1-q+1e-12);if((q>=.5)===(Y[i]===1))good++}
        snaps.push({W:W.map(w=>w.slice()),B:B.slice(),V:V.slice(),c,loss:loss/n,acc:good/n})}
      const gW=W.map(()=>[0,0]),gB=B.map(()=>0),gV=V.map(()=>0);let gc=0;
      for(let i=0;i<n;i++){const x=X[i],d=(fw(x,h)-Y[i])/n;gc+=d;for(let j=0;j<Hn;j++){gV[j]+=d*h[j];const e=d*V[j]*(1-h[j]*h[j]);gW[j][0]+=e*x[0];gW[j][1]+=e*x[1];gB[j]+=e}}
      for(let j=0;j<Hn;j++){vW[j][0]=mom*vW[j][0]-lr*gW[j][0];vW[j][1]=mom*vW[j][1]-lr*gW[j][1];vB[j]=mom*vB[j]-lr*gB[j];vV[j]=mom*vV[j]-lr*gV[j];W[j][0]+=vW[j][0];W[j][1]+=vW[j][1];B[j]+=vB[j];V[j]+=vV[j]}
      vc=mom*vc-lr*gc;c+=vc}
    return snaps}
  const cache={},get=Hn=>cache[Hn]||(cache[Hn]=train(Hn));let hi=0,pos=0,done=false;
  H('div',{class:'ctl-l'},st,L('Neuroni nello strato nascosto','Neurons in the hidden layer'));
  buttons(st,HS.map(String),0,i=>{hi=i;pl.seek(0)});
  legend(st,[[C.blue,L('classe dentro','inner class'),'dot'],[C.orange,L('classe fuori','outer class'),'dot'],['#fff',L('confine della rete','boundary of the network')]]);
  const p=Plot(st,{W:440,H:440,m:[8,8,8,8],xr:[-2.6,2.6],yr:[-2.6,2.6],label:L('Due classi, una dentro l\'altra, e le regioni decise dalla rete','Two classes, one inside the other, and the regions decided by the network'),maxw:440});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g);X.forEach((x,i)=>S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4.5,fill:Y[i]?C.blue:C.orange,stroke:'#000'},g));
  const res=out(st),cv=document.createElement('canvas');cv.width=cv.height=72;const ctx=cv.getContext('2d');
  function frame(x){pos=x;const sn=get(HS[hi]),s=sn[Math.min(FR,Math.round(x))],Hn=HS[hi],n=72,im=ctx.createImageData(n,n);
    const Z=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const px=-2.6+5.2*(i+.5)/n,py=2.6-5.2*(j+.5)/n;let z=s.c;for(let u=0;u<Hn;u++)z+=s.V[u]*Math.tanh(s.W[u][0]*px+s.W[u][1]*py+s.B[u]);Z[j*n+i]=z}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const z=Z[j*n+i],q=1/(1+Math.exp(-z)),o=(j*n+i)*4,edge=(i<n-1&&z*Z[j*n+i+1]<0)||(j<n-1&&z*Z[(j+1)*n+i]<0);
      im.data[o]=edge?255:q>.5?88:255;im.data[o+1]=edge?255:q>.5?196:134;im.data[o+2]=edge?255:q>.5?221:47;im.data[o+3]=edge?235:30+150*Math.abs(q-.5)}
    ctx.putImageData(im,0,0);p.image(cv);
    res.innerHTML=L(`${Hn} ${Hn===1?'neurone nascosto':'neuroni nascosti'}, passo ${Math.round(x)*60} di ${FR*60}: loss ${nf(s.loss,3)}, accuratezza <b>${nf(s.acc*100,1)}%</b>.`,`${Hn} hidden ${Hn===1?'neuron':'neurons'}, step ${Math.round(x)*60} of ${FR*60}: loss ${nf(s.loss,3)}, accuracy <b>${nf(s.acc*100,1)}%</b>.`)+'<br>'+ans}
  let ans=L('Guarda l\'allenamento con numeri diversi, poi rispondi qui sotto.','Watch the training with different numbers, then answer below.');
  const pl=player(st,FR,2.5,frame);
  H('div',{class:'ctl-l'},st,L('La tua risposta: quanti ne bastano?','Your answer: how many are enough?'));
  const ab=buttons(st,HS.map(String),-1,i=>{const truth=HS.find(v=>{const s=get(v);return s[FR].acc>=.97}),good=HS[i]===truth;
    ans=good?ok(L('Esatto.','Exactly.'))+' '+L(`Con ${truth} neuroni la rete chiude la classe interna dentro un triangolo: ogni neurone nascosto traccia una retta, e ne servono tre per recintare una regione. Con 2 resta una striscia aperta.`,`With ${truth} neurons the network encloses the inner class in a triangle: each hidden neuron draws a line, and it takes three to fence off a region. With 2 only an open strip is left.`)
      :ko(L('Non è quello.','Not that one.'))+' '+(HS[i]<truth?L(`Con ${HS[i]} l'accuratezza finale è ${nf(get(HS[i])[FR].acc*100,1)}%: non basta.`,`With ${HS[i]} the final accuracy is ${nf(get(HS[i])[FR].acc*100,1)}%: not enough.`):L('Basta, ma ne servono meno: prova i numeri più piccoli fino in fondo.','It is enough, but fewer will do: try the smaller numbers all the way to the end.'));
    frame(pos);if(good&&!done){done=true;win()}});
};
})();

/* ===== Esercizi «Calcola tu», lezioni 7-12 ===== */
(function(){
const {L}=window.__MLLAB;
EX['7a']=()=>({q:L(R`Un classificatore logistico ha pesi \(\Wv=(0.8;\,-0.5)\) e bias \(\Bi=-0.3\). Per l'input \(\Xv=(2;\,1)\), quanto valgono il punteggio \(z=\Wv^\top\Xv+\Bi\) e la probabilità \(\sigma(z)\)?`,R`A logistic classifier has weights \(\Wv=(0.8,\,-0.5)\) and bias \(\Bi=-0.3\). For the input \(\Xv=(2,\,1)\), what are the score \(z=\Wv^\top\Xv+\Bi\) and the probability \(\sigma(z)\)?`),
  f:[{l:L(R`punteggio \(z\)`,R`score \(z\)`),a:.8,t:.005},{l:L(R`probabilità \(\sigma(z)\)`,R`probability \(\sigma(z)\)`),a:1/(1+Math.exp(-.8)),t:.004}],
  h:L(R`\(\sigma(z)=1/(1+e^{-z})\).`,R`\(\sigma(z)=1/(1+e^{-z})\).`),
  s:L(R`\(z=0.8\cdot2-0.5\cdot1-0.3=0.8\). \(\sigma(0.8)=1/(1+e^{-0.8})=1/1.449\approx0.69\). Il punteggio è positivo, quindi la probabilità supera ½ e con la soglia ½ la classe prevista è 1.`,R`\(z=0.8\cdot2-0.5\cdot1-0.3=0.8\). \(\sigma(0.8)=1/(1+e^{-0.8})=1/1.449\approx0.69\). The score is positive, so the probability is above ½ and with threshold ½ the predicted class is 1.`)});
EX['7b']=()=>({q:L('Su 200 clienti un classificatore dà 40 veri positivi, 10 falsi positivi, 20 falsi negativi e 130 veri negativi. Calcola accuratezza, precision e recall, in percentuale.','On 200 customers a classifier gives 40 true positives, 10 false positives, 20 false negatives and 130 true negatives. Compute accuracy, precision and recall, as percentages.'),
  f:[{l:L('accuratezza (%)','accuracy (%)'),a:85,t:.06},{l:'precision (%)',a:80,t:.06},{l:'recall (%)',a:200/3,t:.06}],
  h:L('Accuratezza = giusti su tutti. Precision = veri positivi su tutti i previsti positivi. Recall = veri positivi su tutti i positivi veri.','Accuracy = correct ones over all. Precision = true positives over all predicted positives. Recall = true positives over all actual positives.'),
  s:L('Accuratezza: (40 + 130)/200 = 85%. Precision: 40/(40 + 10) = 80%. Recall: 40/(40 + 20) ≈ 66,7%. L\'accuratezza sembra buona, ma un positivo su tre sfugge.','Accuracy: (40 + 130)/200 = 85%. Precision: 40/(40 + 10) = 80%. Recall: 40/(40 + 20) ≈ 66.7%. The accuracy looks good, but one positive in three is missed.')});
EX['8a']=()=>({q:L(R`Il confine è \(\Wv^\top\Xv+\Bi=0\) con \(\Wv=(3;\,4)\) e \(\Bi=-10\). Per il punto \(\Xv=(4;\,2)\), con etichetta \(\Yy=+1\): quanto vale il punteggio \(\Wv^\top\Xv+\Bi\)? E la distanza del punto dal confine?`,R`The boundary is \(\Wv^\top\Xv+\Bi=0\) with \(\Wv=(3,\,4)\) and \(\Bi=-10\). For the point \(\Xv=(4,\,2)\), with label \(\Yy=+1\): what is the score \(\Wv^\top\Xv+\Bi\)? And the distance of the point from the boundary?`),
  f:[{l:L('score','score'),a:10,t:.01},{l:L('distanza dal confine','distance from the boundary'),a:2,t:.005}],
  h:L(R`La distanza è il punteggio diviso per la lunghezza di \(\Wv\).`,R`The distance is the score divided by the length of \(\Wv\).`),
  s:L(R`Punteggio: \(3\cdot4+4\cdot2-10=10\). Lunghezza dei pesi: \(\sqrt{3^2+4^2}=5\). Distanza: \(10/5=2\). Raddoppiando \(\Wv\) e \(\Bi\) il punteggio diventa 20, ma la distanza resta 2: per questo la SVM fissa la scala.`,R`Score: \(3\cdot4+4\cdot2-10=10\). Length of the weights: \(\sqrt{3^2+4^2}=5\). Distance: \(10/5=2\). Doubling \(\Wv\) and \(\Bi\) makes the score 20, but the distance stays 2: this is why the SVM fixes the scale.`)});
EX['8b']=()=>({q:L(R`La hinge loss di un punto è \(\max\{0,\,1-\Yy\,(\Wv^\top\Xv+\Bi)\}\). Quanto vale per tre punti in cui \(\Yy\,(\Wv^\top\Xv+\Bi)\) è 1,8, poi 0,3, poi −0,5?`,R`The hinge loss of a point is \(\max\{0,\,1-\Yy\,(\Wv^\top\Xv+\Bi)\}\). What is it for three points where \(\Yy\,(\Wv^\top\Xv+\Bi)\) is 1.8, then 0.3, then −0.5?`),
  f:[{l:L('per 1,8','for 1.8'),a:0,t:.005},{l:L('per 0,3','for 0.3'),a:.7,t:.005},{l:L('per −0,5','for −0.5'),a:1.5,t:.005}],
  h:L('Oltre il bordo della strada la loss è zero; dentro la strada cresce in linea retta.','Beyond the edge of the street the loss is zero; inside the street it grows in a straight line.'),
  s:L('1,8: fuori dalla strada dalla parte giusta, loss 0. 0,3: dalla parte giusta ma dentro la strada, loss 1 − 0,3 = 0,7. −0,5: dalla parte sbagliata, loss 1 + 0,5 = 1,5.','1.8: outside the street on the right side, loss 0. 0.3: on the right side but inside the street, loss 1 − 0.3 = 0.7. −0.5: on the wrong side, loss 1 + 0.5 = 1.5.')});
EX['9a']=()=>({q:L(R`Per \(\Xv=(1;\,2)\) e \(\Xv'=(3;\,1)\): quanto vale il prodotto scalare \(\Xv^\top\Xv'\)? E il kernel polinomiale di grado 2, \((1+\Xv^\top\Xv')^2\)?`,R`For \(\Xv=(1,\,2)\) and \(\Xv'=(3,\,1)\): what is the dot product \(\Xv^\top\Xv'\)? And the polynomial kernel of degree 2, \((1+\Xv^\top\Xv')^2\)?`),
  f:[{l:L('prodotto scalare','dot product'),a:5,t:.005},{l:L('kernel','kernel'),a:36,t:.01}],
  h:L('Prima il prodotto scalare a due termini, poi aggiungi 1 ed eleva al quadrato.','First the two-term dot product, then add 1 and square.'),
  s:L(R`\(\Xv^\top\Xv'=1\cdot3+2\cdot1=5\). Kernel: \((1+5)^2=36\). È lo stesso numero che si otterrebbe costruendo le sei features di ciascun vettore e facendone il prodotto scalare, ma senza costruirle.`,R`\(\Xv^\top\Xv'=1\cdot3+2\cdot1=5\). Kernel: \((1+5)^2=36\). It is the same number you would get by building the six features of each vector and taking their dot product, but without building them.`)});
EX['9b']=()=>({q:L(R`Kernel RBF con \(\Gk=0.5\): quanto vale per due punti a distanza 2 (quindi \(\lVert\Xv-\Xv'\rVert^2=4\))? E per due punti coincidenti?`,R`RBF kernel with \(\Gk=0.5\): what is it for two points at distance 2 (so \(\lVert\Xv-\Xv'\rVert^2=4\))? And for two coinciding points?`),
  f:[{l:L('a distanza 2','at distance 2'),a:Math.exp(-2),t:.006},{l:L('coincidenti','coinciding'),a:1,t:.005}],
  h:L(R`\(\Ka(\Xv,\Xv')=\exp(-\Gk\,\lVert\Xv-\Xv'\rVert^2)\).`,R`\(\Ka(\Xv,\Xv')=\exp(-\Gk\,\lVert\Xv-\Xv'\rVert^2)\).`),
  s:L(R`A distanza 2: \(e^{-0.5\cdot4}=e^{-2}\approx0.135\). Coincidenti: \(e^{0}=1\). Il kernel RBF è una somiglianza: 1 per punti identici, verso 0 allontanandosi, tanto più in fretta quanto più \(\Gk\) è grande.`,R`At distance 2: \(e^{-0.5\cdot4}=e^{-2}\approx0.135\). Coinciding: \(e^{0}=1\). The RBF kernel is a similarity: 1 for identical points, towards 0 as they move apart, the faster the larger \(\Gk\) is.`)});
EX['10a']=()=>({q:L('Quanto vale l\'entropia, in bit, di una variabile con tre esiti di probabilità ½, ¼ e ¼? E quella di una moneta truccata che dà testa 9 volte su 10?','What is the entropy, in bits, of a variable with three outcomes of probability ½, ¼ and ¼? And that of a biased coin that lands heads 9 times out of 10?'),
  f:[{l:L('tre esiti','three outcomes'),a:1.5,t:.005},{l:L('moneta 0,9 / 0,1','coin 0.9 / 0.1'),a:-(.9*Math.log2(.9)+.1*Math.log2(.1)),t:.005}],
  h:L(R`\(H=\sum_k P_k\log_2(1/P_k)\).`,R`\(H=\sum_k P_k\log_2(1/P_k)\).`),
  s:L(R`Tre esiti: \(\tfrac12\cdot1+\tfrac14\cdot2+\tfrac14\cdot2=1.5\) bit. Moneta: \(0.9\cdot\log_2(1/0.9)+0.1\cdot\log_2(1/0.1)=0.9\cdot0.152+0.1\cdot3.322\approx0.469\) bit. Più l'esito è prevedibile, meno informazione porta.`,R`Three outcomes: \(\tfrac12\cdot1+\tfrac14\cdot2+\tfrac14\cdot2=1.5\) bits. Coin: \(0.9\cdot\log_2(1/0.9)+0.1\cdot\log_2(1/0.1)=0.9\cdot0.152+0.1\cdot3.322\approx0.469\) bits. The more predictable the outcome, the less information it carries.`)});
EX['10b']=()=>({q:L('Un nodo contiene 8 esempi: 4 positivi e 4 negativi. Una domanda li divide in due gruppi da 4: nel primo 3 positivi e 1 negativo, nel secondo 1 positivo e 3 negativi. Quanto vale l\'entropia di ciascun gruppo? E l\'information gain della domanda?','A node holds 8 examples: 4 positive and 4 negative. A question splits them into two groups of 4: in the first 3 positive and 1 negative, in the second 1 positive and 3 negative. What is the entropy of each group? And the information gain of the question?'),
  f:[{l:L('entropia di un gruppo (bit)','entropy of one group (bits)'),a:-(.75*Math.log2(.75)+.25*Math.log2(.25)),t:.005},{l:'information gain (bits)',a:1+(.75*Math.log2(.75)+.25*Math.log2(.25)),t:.005}],
  h:L('Il nodo di partenza ha entropia 1 bit. Il guadagno è l\'entropia di prima meno la media pesata di quelle dopo.','The starting node has an entropy of 1 bit. The gain is the entropy before minus the weighted mean of those after.'),
  s:L(R`Ogni gruppo: \(0.75\cdot\log_2(1/0.75)+0.25\cdot\log_2(1/0.25)=0.311+0.5=0.811\) bit. Media pesata: \(\tfrac12\cdot0.811+\tfrac12\cdot0.811=0.811\). Guadagno: \(1-0.811=0.189\) bit.`,R`Each group: \(0.75\cdot\log_2(1/0.75)+0.25\cdot\log_2(1/0.25)=0.311+0.5=0.811\) bits. Weighted mean: \(\tfrac12\cdot0.811+\tfrac12\cdot0.811=0.811\). Gain: \(1-0.811=0.189\) bits.`)});
EX['11a']=()=>({q:L(R`Come nell'esempio delle slide: learning rate \(\Et=0.2\) e pesi \((0;\,1;\,0.5)\), con il bias al primo posto. Arriva il punto \(\Xv=(1;\,1;\,2)\), dove il primo 1 è l'input fisso del bias, con etichetta \(\Yy=-1\). Il perceptron sbaglia, perché \(\Wv^\top\Xv=2\gt0\). Quali sono i tre pesi dopo la correzione \(\Wv\leftarrow\Wv+\Et\,\Yy\,\Xv\)?`,R`As in the example from the slides: learning rate \(\Et=0.2\) and weights \((0,\,1,\,0.5)\), with the bias first. The point \(\Xv=(1,\,1,\,2)\) arrives, where the first 1 is the fixed bias input, with label \(\Yy=-1\). The perceptron is wrong, because \(\Wv^\top\Xv=2\gt0\). What are the three weights after the correction \(\Wv\leftarrow\Wv+\Et\,\Yy\,\Xv\)?`),
  f:[{l:'bias',a:-.2,t:.005},{l:L('primo peso','first weight'),a:.8,t:.005},{l:L('secondo peso','second weight'),a:.1,t:.005}],
  h:L(R`\(\Et\,\Yy=-0.2\): a ogni peso si toglie 0,2 volte il suo input.`,R`\(\Et\,\Yy=-0.2\): from each weight you subtract 0.2 times its input.`),
  s:L(R`\((0;\,1;\,0.5)-0.2\cdot(1;\,1;\,2)=(-0.2;\,0.8;\,0.1)\). Il nuovo punteggio dello stesso punto è \(-0.2+0.8+0.2=0.8\): ancora positivo, ma più vicino a zero. Servirà un'altra correzione.`,R`\((0,\,1,\,0.5)-0.2\cdot(1,\,1,\,2)=(-0.2,\,0.8,\,0.1)\). The new score of the same point is \(-0.2+0.8+0.2=0.8\): still positive, but closer to zero. Another correction will be needed.`)});
EX['11b']=()=>({q:L('Un punto nuovo ha queste distanze dai cinque dati etichettati più vicini: 0,8 (classe A), 1,1 (classe B), 1,3 (classe B), 1,9 (classe A), 2,4 (classe A). Quanti voti prende la classe A con k = 1, con k = 3 e con k = 5?','A new point has these distances from the five nearest labelled data points: 0.8 (class A), 1.1 (class B), 1.3 (class B), 1.9 (class A), 2.4 (class A). How many votes does class A get with k = 1, with k = 3 and with k = 5?'),
  f:[{l:'k = 1',a:1,t:.001},{l:'k = 3',a:1,t:.001},{l:'k = 5',a:3,t:.001}],
  h:L('Conta solo i k più vicini, in ordine di distanza.','Count only the k nearest, in order of distance.'),
  s:L('k = 1: il più vicino è A, 1 voto su 1, vince A. k = 3: A, B, B, quindi 1 voto su 3, vince B. k = 5: A, B, B, A, A, quindi 3 voti su 5, vince di nuovo A. La previsione dipende da k: per questo k si sceglie sul validation set.','k = 1: the nearest is A, 1 vote out of 1, A wins. k = 3: A, B, B, so 1 vote out of 3, B wins. k = 5: A, B, B, A, A, so 3 votes out of 5, A wins again. The prediction depends on k: this is why k is chosen on the validation set.')});
EX['12a']=()=>({q:L(R`Una rete ha due unità nascoste con attivazione ReLU, \(\max(0,z)\). Per l'input \(\Xv=(1;\,0.5)\) la prima unità ha pesi \((2;\,-2)\) e bias 0,5, la seconda pesi \((-1;\,1)\) e bias 0. L'uscita è \(1\cdot h_1+2\cdot h_2-0.5\). Calcola \(h_1\), \(h_2\) e l'uscita.`,R`A network has two hidden units with ReLU activation, \(\max(0,z)\). For the input \(\Xv=(1,\,0.5)\) the first unit has weights \((2,\,-2)\) and bias 0.5, the second has weights \((-1,\,1)\) and bias 0. The output is \(1\cdot h_1+2\cdot h_2-0.5\). Compute \(h_1\), \(h_2\) and the output.`),
  f:[{l:R`\(h_1\)`,a:1.5,t:.005},{l:R`\(h_2\)`,a:0,t:.005},{l:L('uscita','output'),a:1,t:.005}],
  h:L('Per ogni unità: somma pesata più bias, poi ReLU, che azzera i valori negativi.','For each unit: weighted sum plus bias, then ReLU, which zeroes negative values.'),
  s:L(R`Prima unità: \(2\cdot1-2\cdot0.5+0.5=1.5\), e la ReLU lo lascia com'è. Seconda: \(-1+0.5=-0.5\), che la ReLU porta a 0. Uscita: \(1.5+2\cdot0-0.5=1\).`,R`First unit: \(2\cdot1-2\cdot0.5+0.5=1.5\), and the ReLU leaves it as it is. Second: \(-1+0.5=-0.5\), which the ReLU brings to 0. Output: \(1.5+2\cdot0-0.5=1\).`)});
EX['12b']=()=>({q:L(R`Un peso \(\Ws=1\) arriva a un neurone sigmoide che in questo momento ha \(z=0\), dove la derivata della sigmoide vale 0,25. L'input su quel collegamento è 2 e la sensibilità del costo rispetto all'uscita del neurone è 0,4. Quanto vale la derivata del costo rispetto a \(\Ws\)? E il nuovo peso dopo un passo con \(\Et=0.5\)?`,R`A weight \(\Ws=1\) feeds a sigmoid neuron that currently has \(z=0\), where the derivative of the sigmoid is 0.25. The input on that connection is 2 and the sensitivity of the cost to the neuron's output is 0.4. What is the derivative of the cost with respect to \(\Ws\)? And the new weight after one step with \(\Et=0.5\)?`),
  f:[{l:L('derivata','derivative'),a:.2,t:.003},{l:L('nuovo peso','new weight'),a:.9,t:.003}],
  h:L('Regola della catena: tre sensibilità moltiplicate, dal costo all\'uscita, dall\'uscita a z, da z al peso.','Chain rule: three sensitivities multiplied, from the cost to the output, from the output to z, from z to the weight.'),
  s:L(R`\(0.4\cdot0.25\cdot2=0.2\). Passo: \(1-0.5\cdot0.2=0.9\).`,R`\(0.4\cdot0.25\cdot2=0.2\). Step: \(1-0.5\cdot0.2=0.9\).`)});
})();

/* ===== Sfide delle lezioni 13-18 ===== */
(function(){
'use strict';
const M=window.__ML,{FIG,K,S,H,C,nf,kn,clamp,rng,Plot,drag,slider,buttons,btn,player,out,legend}=M;
const {L,sfida,square,dist,blob,ok,ko}=window.__MLLAB;

/* ===== Lezione 13: centra le probabilità ===== */
FIG.lab_soft=function(st){
  const TG=[[.7,.2,.1],[.5,.25,.25],[.1,.3,.6],[.8,.1,.1],[.4,.4,.2]],NM=['A','B','C'];
  const win=sfida(st,'soft',L('regola i tre punteggi finché le probabilità coincidono con il bersaglio','tune the three scores until the probabilities match the target'));
  legend(st,[[C.yellow,L('probabilità della softmax','softmax probabilities'),'box'],[C.green,L('target','target')]]);
  let z=[0,0,0],ti=0,hit=false;
  const sl=NM.map((nm,i)=>slider(st,L('Score ','Score ')+K('z_{'+nm+'}'),-3,3,.05,0,v=>nf(v,2),v=>{z[i]=v;draw()}));
  const W=560,Hh=250,svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,class:'plot',role:'img','aria-label':L('Probabilità delle tre classi e bersaglio','Probabilities of the three classes and target')},st);svg.style.maxWidth=W+'px';
  const res=out(st),row=H('div',{class:'row'},st);
  const shift=d=>{if(Math.max(...z)+d>3||Math.min(...z)+d<-3)return;z=z.map(v=>+(v+d).toFixed(2));sl.forEach((s,i)=>s.set(z[i]));draw(true)};
  btn(row,L('+0,5 a tutti','+0.5 to all'),()=>shift(.5));btn(row,L('−0,5 a tutti','−0.5 to all'),()=>shift(-.5));
  btn(row,L('Nuovo bersaglio','New target'),()=>{ti=(ti+1)%TG.length;hit=false;draw()});
  function draw(sh){svg.textContent='';const e=z.map(Math.exp),sm=e[0]+e[1]+e[2],pr=e.map(v=>v/sm),t=TG[ti],base=Hh-34,top=16,sc=(base-top);
    S('line',{x1:40,x2:W-20,y1:base,y2:base,stroke:'#555'},svg);
    NM.forEach((nm,i)=>{const x=110+i*150,h=pr[i]*sc,good=Math.abs(pr[i]-t[i])<=.015;
      S('rect',{x,y:base-h,width:90,height:h,fill:C.yellow,opacity:good?1:.75},svg);
      S('line',{x1:x-14,x2:x+104,y1:base-t[i]*sc,y2:base-t[i]*sc,stroke:C.green,'stroke-width':3},svg);
      S('text',{x:x+112,y:base-t[i]*sc+5,style:'fill:'+C.green},svg).textContent=nf(t[i]*100,0)+'%';
      S('text',{x:x+45,y:base-h-8,'text-anchor':'middle',style:'fill:#fff;font-size:17px'},svg).textContent=nf(pr[i]*100,1)+'%';
      S('text',{x:x+45,y:base+22,'text-anchor':'middle',class:'tag'},svg).textContent=L('class ','class ')+nm});
    const all=pr.every((v,i)=>Math.abs(v-t[i])<=.015);
    res.innerHTML=(all?ok(L('Centrato.','On target.'))+' '+L(`Le differenze fra i tuoi punteggi sono ${K('z_A-z_C='+kn(z[0]-z[2],2))} e ${K('z_B-z_C='+kn(z[1]-z[2],2))}: sono i logaritmi dei rapporti fra le probabilità, ${K('\\log('+kn(t[0],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[0]/t[2]),2))} e ${K('\\log('+kn(t[1],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[1]/t[2]),2))}. Ora aggiungi 0,5 a tutti: le probabilità non si muovono, perché alla softmax importano solo le differenze.`,`The differences between your scores are ${K('z_A-z_C='+kn(z[0]-z[2],2))} and ${K('z_B-z_C='+kn(z[1]-z[2],2))}: they are the logarithms of the ratios between the probabilities, ${K('\\log('+kn(t[0],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[0]/t[2]),2))} and ${K('\\log('+kn(t[1],2)+'/'+kn(t[2],2)+')='+kn(Math.log(t[1]/t[2]),2))}. Now add 0.5 to all: the probabilities do not move, because the softmax only cares about differences.`)
      :sh?L('Tutti i punteggi sono cambiati della stessa quantità, e le probabilità sono rimaste identiche.','All the scores changed by the same amount, and the probabilities stayed identical.')
      :L(`Bersaglio: ${t.map((v,i)=>NM[i]+' '+nf(v*100,0)+'%').join(', ')}. Alzare un punteggio toglie probabilità a tutte le altre classi: la somma resta 1.`,`Target: ${t.map((v,i)=>NM[i]+' '+nf(v*100,0)+'%').join(', ')}. Raising one score takes probability away from all the other classes: the sum stays 1.`));
    if(all&&!hit){hit=true;win()}}
  draw();
};

/* ===== Lezione 14: a occhio, dov'è la direzione principale? ===== */
FIG.lab_pc=function(st){
  const NEED=3,win=sfida(st,'pc',L(`trova a occhio la direzione principale: almeno il 98% della varianza massima, ${NEED} volte`,`find the principal direction by eye: at least 98% of the maximum variance, ${NEED} times`));
  legend(st,[[C.blue,L('dati, a media zero','data, with zero mean'),'dot'],['#fff',L('la tua direzione','your direction')],[C.yellow,L('prima componente principale (dopo il controllo)','first principal component (after checking)')],[C.orange,L('projections','projections'),'dot']]);
  const p=Plot(st,{W:600,H:454,m:[8,8,8,8],xr:[-4,4],yr:[-3,3],label:L('Una nuvola di punti e una direzione da ruotare','A cloud of points and a direction to rotate')});
  S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'none',stroke:'#333'},p.axg);
  const g=S('g',null,p.g),hitr=S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'transparent',style:'cursor:grab'},p.top),res=out(st),row=H('div',{class:'row'},st);
  let seed=4,D,phi=0,shown=false,wins=0;
  const cb=btn(row,L('Controlla','Check'),check);btn(row,L('Nuova nuvola','New cloud'),make);
  drag(p,hitr,(x,y)=>{if(shown||Math.hypot(x,y)<.2)return;phi=Math.atan2(y,x);draw()});
  function make(){const r=rng(seed++*389+41),th=Math.PI*r(),s1=1.45+.35*r(),s2=s1*(.42+.2*r()),X=[];
    for(let i=0;i<70;i++){const a=s1*r.n(),b=s2*r.n();X.push([a*Math.cos(th)-b*Math.sin(th),a*Math.sin(th)+b*Math.cos(th)])}
    const mx=X.reduce((s,x)=>s+x[0],0)/70,my=X.reduce((s,x)=>s+x[1],0)/70;X.forEach(x=>{x[0]-=mx;x[1]-=my});
    let a=0,b=0,c=0;X.forEach(x=>{a+=x[0]*x[0]/70;b+=x[0]*x[1]/70;c+=x[1]*x[1]/70});
    const t=.5*Math.atan2(2*b,a-c),l1=(a+c)/2+Math.hypot((a-c)/2,b);D={X,a,b,c,t,l1};phi=t+1.1+.6*r();shown=false;cb.disabled=false;draw();
    res.innerHTML=L(`Trascina sul disegno per ruotare la retta bianca nella direzione in cui la nuvola è più allungata, poi controlla. Riuscite: ${wins} su ${NEED}.`,`Drag on the picture to rotate the white line to the direction in which the cloud is most stretched, then check. Done: ${wins} out of ${NEED}.`)}
  const ln=(a,o)=>S('line',Object.assign({x1:p.sx(-6*Math.cos(a)),y1:p.sy(-6*Math.sin(a)),x2:p.sx(6*Math.cos(a)),y2:p.sy(6*Math.sin(a))},o),g);
  function draw(){g.textContent='';const u=[Math.cos(phi),Math.sin(phi)];
    if(shown)ln(D.t,{stroke:C.yellow,'stroke-width':2.5,'stroke-dasharray':'7 5'});
    ln(phi,{stroke:'#fff','stroke-width':2.5});
    D.X.forEach(x=>{if(shown){const d=x[0]*u[0]+x[1]*u[1];S('line',{x1:p.sx(x[0]),y1:p.sy(x[1]),x2:p.sx(d*u[0]),y2:p.sy(d*u[1]),stroke:C.pink,opacity:.35},g);S('circle',{cx:p.sx(d*u[0]),cy:p.sy(d*u[1]),r:2.8,fill:C.orange},g)}
      S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4.2,fill:C.blue},g)});
    S('circle',{cx:p.sx(2.6*u[0]),cy:p.sy(2.6*u[1]),r:9,fill:'#fff',stroke:'#000'},g)}
  function check(){if(shown)return;shown=true;cb.disabled=true;const u=[Math.cos(phi),Math.sin(phi)],v=D.a*u[0]*u[0]+2*D.b*u[0]*u[1]+D.c*u[1]*u[1],q=v/D.l1,good=q>=.98;if(good)wins++;draw();
    let da=Math.abs(phi-D.t)%Math.PI;if(da>Math.PI/2)da=Math.PI-da;
    res.innerHTML=(good?ok(L('Presa.','Got it.')):ko(L('Non abbastanza.','Not enough.')))+' '+L(`La varianza delle proiezioni lungo la tua retta è ${nf(v,2)}; il massimo possibile, lungo la prima componente principale (gialla), è ${nf(D.l1,2)}. Ne hai catturato il <b>${nf(q*100,1)}%</b>, sbagliando l'angolo di ${nf(da*180/Math.PI,0)}°. Riuscite: ${Math.min(wins,NEED)} su ${NEED}.`,`The variance of the projections along your line is ${nf(v,2)}; the maximum possible, along the first principal component (yellow), is ${nf(D.l1,2)}. You captured <b>${nf(q*100,1)}%</b> of it, off by an angle of ${nf(da*180/Math.PI,0)}°. Done: ${Math.min(wins,NEED)} out of ${NEED}.`);
    if(good&&wins===NEED)win()}
  make();
};

/* ===== Lezione 15: metti tu i centroidi ===== */
FIG.lab_seed=function(st){
  const N=12,win=sfida(st,'seed',L('trova una partenza che arriva al raggruppamento migliore e una che resta bloccata in uno peggiore','find a start that reaches the best clustering and one that gets stuck in a worse one'));
  const CC=[C.blue,C.orange,C.green];
  legend(st,[['#9a9a9a',L('data','data'),'dot'],['#fff',L('centroidi: tocca il disegno per metterne tre','centroids: tap the picture to place three')]]);
  const p=square(st,560,400,10,L('Cento punti in tre gruppi e tre centroidi da piazzare','A hundred points in three groups and three centroids to place')),r=rng(8),X=[];
  for(let i=0;i<28;i++)X.push([2.2+.55*r.n(),5+.5*r.n()]);for(let i=0;i<28;i++)X.push([2.4+.55*r.n(),2+.5*r.n()]);for(let i=0;i<44;i++)X.push([7.2+.95*r.n(),3.5+1.3*r.n()]);
  X.forEach(x=>{x[0]=clamp(x[0],.3,9.7);x[1]=clamp(x[1],.3,p.ym-.3)});
  const assign=Cs=>X.map(x=>{let b=0;for(let k=1;k<3;k++)if(dist(x,Cs[k])<dist(x,Cs[b]))b=k;return b});
  const move=(Cs,A)=>Cs.map((c,k)=>{const P=X.filter((x,i)=>A[i]===k);return P.length?[P.reduce((s,x)=>s+x[0],0)/P.length,P.reduce((s,x)=>s+x[1],0)/P.length]:c.slice()});
  const J=(Cs,A)=>X.reduce((s,x,i)=>{const d=dist(x,Cs[A[i]]);return s+d*d},0);
  function run(C0){const T=[{C:C0,A:null}];let Cs=C0;for(let i=0;i<N/2;i++){const A=assign(Cs);T.push({C:Cs,A});Cs=move(Cs,A);T.push({C:Cs,A})}return T}
  const bestT=run([[2.2,5],[2.4,2],[7.2,3.5]]),Jb=J(bestT[N].C,bestT[N].A);
  const g=S('g',null,p.g),hitr=S('rect',{x:p.ax,y:p.ay,width:p.aw,height:p.ah,fill:'transparent',style:'cursor:crosshair'},p.top),res=out(st);
  let C0=[],T=null,got=[false,false];
  drag(p,hitr,()=>{},(x,y)=>{if(C0.length<3){C0.push([x,y]);if(C0.length===3)T=run(C0);pl.seek(0)}return false});
  function frame(pos){g.textContent='';const k=Math.floor(pos+1e-6),fr=pos-k;
    if(!T){X.forEach(x=>S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4,fill:'#9a9a9a'},g));C0.forEach((c,i)=>cross(c,CC[i]));
      res.innerHTML=L(`Tocca il disegno per mettere i centroidi di partenza: ne mancano ${3-C0.length}. `,`Tap the picture to place the starting centroids: ${3-C0.length} to go. `)+state();return}
    const s=T[Math.min(N,k)],nx=T[Math.min(N,k+1)];
    X.forEach((x,i)=>S('circle',{cx:p.sx(x[0]),cy:p.sy(x[1]),r:4,fill:s.A?CC[s.A[i]]:'#9a9a9a',opacity:.85},g));
    s.C.forEach((c,i)=>{const e=fr*fr*(3-2*fr);cross([c[0]+(nx.C[i][0]-c[0])*e,c[1]+(nx.C[i][1]-c[1])*e],CC[i])});
    if(k>=N){const j=J(s.C,s.A),good=j<=1.01*Jb,bad=j>=1.15*Jb;if(good)got[0]=true;if(bad)got[1]=true;
      res.innerHTML=L(`Fermo: distorsione finale ${K('J='+kn(j,1))}; la migliore possibile con tre centroidi è ${nf(Jb,1)}. `,`Stopped: final distortion ${K('J='+kn(j,1))}; the best possible with three centroids is ${nf(Jb,1)}. `)+
        (good?ok(L('È il raggruppamento migliore.','This is the best clustering.')):bad?ko(L('Bloccato in un minimo locale:','Stuck in a local minimum:'))+' '+L('i due passi non cambiano più nulla, ma la distorsione è più alta. Per questo k-means si rilancia da più partenze.','the two steps no longer change anything, but the distortion is higher. This is why k-means is restarted from several starts.'):L('Quasi lo stesso del migliore.','Almost the same as the best.'))+' '+state();
      if(got[0]&&got[1]&&!frame.done){frame.done=true;win()}}
    else res.innerHTML=(k===0?L('Partenza. Premi play: ','Start. Press play: '):'')+(k%2===0?L(`passo ${k/2+1}, assegnazione: ogni punto prende il colore del centroide più vicino.`,`step ${k/2+1}, assignment: each point takes the colour of the nearest centroid.`):L(`passo ${(k+1)/2}, aggiornamento: ogni centroide va nella media dei suoi punti. ${K('J='+kn(J(nx.C,nx.A),1))}.`,`step ${(k+1)/2}, update: each centroid moves to the mean of its points. ${K('J='+kn(J(nx.C,nx.A),1))}.`))}
  const state=()=>'<br><span class="dim">'+(got[0]?'✓':'·')+L(' partenza che arriva al migliore   ',' start that reaches the best   ')+(got[1]?'✓':'·')+L(' partenza che resta bloccata',' start that gets stuck')+'</span>';
  function cross(c,col){const x=p.sx(c[0]),y=p.sy(c[1]);S('path',{d:`M${x-9} ${y-9}L${x+9} ${y+9}M${x-9} ${y+9}L${x+9} ${y-9}`,stroke:'#000','stroke-width':7,'stroke-linecap':'round'},g);S('path',{d:`M${x-9} ${y-9}L${x+9} ${y+9}M${x-9} ${y+9}L${x+9} ${y-9}`,stroke:col,'stroke-width':3.5,'stroke-linecap':'round'},g)}
  const pl=player(st,N,1,frame);
  btn(st,L('Togli i centroidi e riprova','Remove the centroids and try again'),()=>{C0=[];T=null;pl.seek(0)});
};

/* ===== Lezione 16: disegna tu, e guarda che cosa ne esce ===== */
FIG.lab_draw=function(st){
  const KC=6,T1=.07,T2=.22,win=sfida(st,'draw',L('disegna qualcosa che l\'autoencoder ricostruisce bene, e qualcosa che non sa ricostruire','draw something the autoencoder reconstructs well, and something it cannot reconstruct'));
  const DG=['.###.|#...#|#..##|#.#.#|##..#|#...#|.###.','..#..|.##..|..#..|..#..|..#..|..#..|.###.','.###.|#...#|....#|...#.|..#..|.#...|#####','.###.|#...#|....#|..##.|....#|#...#|.###.','...#.|..##.|.#.#.|#..#.|#####|...#.|...#.','#####|#....|####.|....#|....#|#...#|.###.','..##.|.#...|#....|####.|#...#|#...#|.###.','#####|....#|...#.|..#..|.#...|.#...|.#...','.###.|#...#|#...#|.###.|#...#|#...#|.###.','.###.|#...#|#...#|.####|....#|...#.|.##..'].map(s=>s.replace(/\|/g,''));
  const P=DG.map(s=>[...s].map(c=>c==='#'?1:0)),r=rng(7),X=[];
  P.forEach(q=>{X.push(q);for(let v=0;v<6;v++){const a=q.slice();for(let f=0;f<2;f++){const i=Math.floor(r()*35);a[i]=1-a[i]}X.push(a)}});
  const n=X.length,mu=new Array(35).fill(0);X.forEach(x=>x.forEach((v,i)=>mu[i]+=v/n));const Z=X.map(x=>x.map((v,i)=>v-mu[i])),Cm=[];
  for(let i=0;i<35;i++){Cm.push(new Array(35).fill(0));for(let j=0;j<35;j++){let s=0;for(const z of Z)s+=z[i]*z[j];Cm[i][j]=s/n}}
  const U=[];for(let c=0;c<KC;c++){let v=mu.map((_,i)=>Math.sin(i*1.7+c)+.3);for(let it=0;it<300;it++){let w=Cm.map(row=>row.reduce((s,x,j)=>s+x*v[j],0));for(const u of U){const d=w.reduce((s,x,j)=>s+x*u[j],0);w=w.map((x,j)=>x-d*u[j])}const nr=Math.hypot(...w);v=w.map(x=>x/nr)}U.push(v)}
  let x=P[3].slice(),di=3;const got=[false,false];
  const wrap=H('div',null,st);wrap.style.cssText='display:flex;flex-wrap:wrap;gap:1.4rem;justify-content:center;align-items:flex-start;width:100%';
  const col=(t)=>{const d=H('div',null,wrap);d.style.cssText='display:flex;flex-direction:column;align-items:center;gap:.5rem';H('div',{class:'ctl-l'},d,t);return d};
  const ca=col(L('Il tuo disegno (tocca i quadretti)','Your drawing (tap the squares)')),cc=col(L('Il codice: 6 numeri','The code: 6 numbers')),cb=col(L('La ricostruzione','The reconstruction'));
  const grid=(host,clickable)=>{const gr=H('div',{class:'cellb'},host);gr.style.gridTemplateColumns='repeat(5,34px)';const cs=[];
    for(let i=0;i<35;i++){const c=H(clickable?'button':'div',clickable?{type:'button','aria-label':L('quadretto','square')+' '+(i+1)}:null,gr);c.style.cssText='width:34px;height:34px;padding:0;border-radius:4px;border:1px solid #333;background:#000';
      if(clickable)c.addEventListener('click',()=>{x[i]=1-x[i];draw()});cs.push(c)}return cs};
  const A=grid(ca,true),B=grid(cb,false);
  const sv=S('svg',{viewBox:'0 0 150 238',role:'img','aria-label':L('I sei numeri del codice','The six numbers of the code')},cc);sv.style.cssText='width:150px;height:238px';
  const res=out(st),row=H('div',{class:'row'},st);
  btn(row,L('Carica una cifra','Load a digit'),()=>{di=(di+1)%10;x=P[di].slice();draw()});btn(row,L('Cancella','Clear'),()=>{x=new Array(35).fill(0);draw()});
  function draw(){const z=x.map((v,i)=>v-mu[i]),o=mu.slice(),code=U.map(u=>z.reduce((s,v,j)=>s+v*u[j],0));U.forEach((u,c)=>{for(let j=0;j<35;j++)o[j]+=code[c]*u[j]});
    const err=x.reduce((s,v,i)=>s+(v-o[i])*(v-o[i]),0)/35;
    A.forEach((c,i)=>c.style.background=x[i]?'#fff':'#000');B.forEach((c,i)=>{const v=Math.round(255*clamp(o[i],0,1));c.style.background=`rgb(${v},${v},${v})`});
    sv.textContent='';code.forEach((v,c)=>{const y=14+c*38,w=clamp(Math.abs(v)*22,0,68);S('line',{x1:75,x2:75,y1:y-8,y2:y+22,stroke:'#555'},sv);
      S('rect',{x:v<0?75-w:75,y,width:w,height:14,fill:C.yellow},sv);S('text',{x:v<0?75+6:75-6,y:y+12,'text-anchor':v<0?'start':'end',style:'font-size:13px;fill:#ddd'},sv).textContent=nf(v,1)});
    const good=err<=T1,bad=err>=T2,ink=x.reduce((a,b)=>a+b,0);if(good&&ink>=5)got[0]=true;if(bad)got[1]=true;
    res.innerHTML=L(`Errore di ricostruzione (media degli scarti al quadrato sui 35 quadretti): <b>${nf(err,3)}</b>. `,`Reconstruction error (mean of the squared differences over the 35 squares): <b>${nf(err,3)}</b>. `)+
      (good?ok(L('Ricostruita bene:','Reconstructed well:'))+' '+L('assomiglia alle cifre viste in allenamento, e sei numeri bastano a descriverla.','it looks like the digits seen in training, and six numbers are enough to describe it.')
       :bad?ko(L('Non la sa ricostruire:','It cannot reconstruct it:'))+' '+L('non ha mai visto niente di simile, e la riporta verso un miscuglio di cifre. Un errore così alto è il segnale che si usa per scovare le anomalie.','it has never seen anything like it, and pulls it back towards a blend of digits. Such a high error is the signal used to spot anomalies.')
       :L(`Via di mezzo: sotto ${nf(T1,2)} è ricostruita bene, sopra ${nf(T2,2)} non ci riesce.`,`In between: below ${nf(T1,2)} it is reconstructed well, above ${nf(T2,2)} it fails.`))+
      '<br><span class="dim">'+(got[0]?'✓':'·')+L(' un disegno ricostruito bene   ',' a drawing reconstructed well   ')+(got[1]?'✓':'·')+L(' un disegno che non sa ricostruire',' a drawing it cannot reconstruct')+'</span>';
    if(got[0]&&got[1]&&!draw.done){draw.done=true;win()}}
  draw();
};

/* ===== Lezione 17: tu contro un algoritmo ===== */
FIG.lab_duel=function(st){
  const T=40,AN=['A','B','C'],AC=[C.blue,C.pink,C.teal],win=sfida(st,'duel',L(`in ${T} tiri vinci almeno quanto l'algoritmo che hai sfidato`,`in ${T} pulls win at least as much as the algorithm you challenged`));
  const ON=[L('Explore-then-commit, 4 prove a macchina','Explore-then-commit, 4 trials per machine'),L('ε-greedy, ε = 0,15','ε-greedy, ε = 0.15'),'UCB'];
  H('div',{class:'ctl-l'},st,L('Avversario','Opponent'));let opp=0,seed=2,G;
  buttons(st,ON,0,i=>{opp=i;start()});
  const cards=H('div',null,st);cards.style.cssText='display:flex;flex-wrap:wrap;gap:.7rem;justify-content:center;width:100%';
  const res=out(st);res.style.minHeight='5em';btn(st,L('Rivincita con macchine nuove','Rematch with new machines'),()=>{seed++;start()});
  function start(){const r=rng(seed*91+7),Pm=[.3,.5,.7];for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));[Pm[i],Pm[j]]=[Pm[j],Pm[i]]}
    const R=Pm.map(q=>{const a=[];for(let j=0;j<T;j++)a.push(r()<q?1:0);return a});
    G={P:Pm,R,r,me:{n:[0,0,0],w:[0,0,0],h:[[],[],[]]},op:{n:[0,0,0],w:[0,0,0]},t:0};draw()}
  function pick(){const o=G.op,t=G.t,mean=a=>o.n[a]?o.w[a]/o.n[a]:0,arg=f=>{let b=0;for(let a=1;a<3;a++)if(f(a)>f(b))b=a;return b};
    if(opp===0)return t<12?t%3:arg(mean);
    if(t<3)return t;
    if(opp===1)return G.r()<.15?Math.floor(G.r()*3):arg(mean);
    return arg(a=>mean(a)+Math.sqrt(2*Math.log(T)/o.n[a]))}
  function pull(a){const m=G.me,o=G.op,w=G.R[a][m.n[a]];m.n[a]++;m.w[a]+=w;m.h[a].push(w);const b=pick(),v=G.R[b][o.n[b]];o.n[b]++;o.w[b]+=v;G.t++;draw()}
  function draw(){cards.textContent='';const end=G.t>=T,m=G.me,o=G.op,best=Math.max(...G.P);
    AN.forEach((nm,a)=>{const c=H('div',null,cards);c.style.cssText='flex:1 1 150px;max-width:200px;border:1px solid #444;border-radius:10px;padding:.6rem;text-align:center;font-family:Figtree,sans-serif;color:#ddd;font-size:.92rem;line-height:1.5';
      H('div',null,c,`<b style="color:${AC[a]};font-size:1.05rem">${L('Macchina','Machine')} ${nm}</b>`);
      const b=H('button',{type:'button'},c,L('Pull the lever','Pull the lever'));b.style.margin='.45rem 0';b.disabled=end;b.addEventListener('click',()=>pull(a));
      const d=H('div',null,c);d.style.cssText='display:flex;flex-wrap:wrap;gap:3px;justify-content:center;min-height:30px;margin:.2rem 0';
      m.h[a].forEach(v=>{const i=H('i',null,d);i.style.cssText=`width:10px;height:10px;border-radius:50%;background:${v?C.green:'#555'}`});
      H('div',null,c,(m.n[a]?L(`tu: ${m.w[a]} su ${m.n[a]}`,`you: ${m.w[a]} out of ${m.n[a]}`):L('tu: mai provata','you: never tried'))+'<br>'+L(`avversario: ${o.n[a]} tiri`,`opponent: ${o.n[a]} pulls`));
      if(end)H('div',null,c,L('probabilità vera ','true probability ')+`<b style="color:${C.yellow}">${nf(G.P[a],1)}</b>`)});
    const sm=m.w[0]+m.w[1]+m.w[2],so=o.w[0]+o.w[1]+o.w[2],reg=q=>q.n.reduce((s,k,a)=>s+k*(best-G.P[a]),0);
    res.innerHTML=end?(sm>=so?ok(L(`Hai vinto ${sm} volte, l'avversario ${so}.`,`You won ${sm} times, the opponent ${so}.`)):ko(L(`Hai vinto ${sm} volte, l'avversario ${so}.`,`You won ${sm} times, the opponent ${so}.`)))+' '+L(`Il regret, cioè quanto si è perso in media rispetto a giocare sempre la macchina migliore, è ${nf(reg(m),1)} per te e ${nf(reg(o),1)} per lui. `,`The regret, that is how much was lost on average compared with always playing the best machine, is ${nf(reg(m),1)} for you and ${nf(reg(o),1)} for it. `)+
        [L('Explore-then-commit dopo 12 tiri non cambia più idea: se le prove lo hanno ingannato, sbaglia fino alla fine.','After 12 pulls explore-then-commit never changes its mind: if the trials fooled it, it stays wrong to the end.'),L('ε-greedy continua a sprecare un tiro ogni sette circa, anche quando ha già capito.','ε-greedy keeps wasting about one pull in seven, even once it has worked things out.'),L('Con soli 40 tiri il margine di incertezza di UCB resta largo e lo fa esplorare quasi sempre: la sua forza si vede su orizzonti lunghi.','With only 40 pulls the uncertainty margin of UCB stays wide and keeps it exploring almost all the time: its strength shows on long horizons.')][opp]
      :L(`Tiri rimasti: ${T-G.t}. Tu <b>${sm}</b>, avversario <b>${so}</b>. A ogni tuo tiro tira anche lui; l'esito dell'ennesimo tiro di una macchina è lo stesso per entrambi.`,`Pulls left: ${T-G.t}. You <b>${sm}</b>, opponent <b>${so}</b>. Each time you pull, it pulls too; the outcome of the n-th pull of a machine is the same for both.`);
    if(end&&sm>=so)win()}
  start();
};

/* ===== Lezione 18: insegna la strada all'agente ===== */
FIG.lab_agent=function(st){
  const eta=.5,gam=.9,NC=3,NR=3,CS=104,win=sfida(st,'agent',L('fai abbastanza episodi perché l\'agente, da solo, arrivi al premio','play enough episodes for the agent to reach the prize on its own'));
  legend(st,[[C.yellow,L('agente','agent'),'dot'],[C.green,L('valori Q positivi','positive Q values'),'box'],[C.red,L('valori Q negativi','negative Q values'),'box']]);
  const start=[0,2],goal=[2,0],pit=[2,1],DX=[0,1,0,-1],DY=[-1,0,1,0],AR=['↑','→','↓','←'];
  const W=NC*CS+16,Hh=NR*CS+16,svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,class:'plot',role:'img','aria-label':L('Griglia tre per tre con i valori Q di ogni mossa','Three by three grid with the Q values of each move')},st);svg.style.maxWidth=W+'px';
  const pad=H('div',null,st);pad.style.cssText='display:grid;grid-template-columns:repeat(3,3.2rem);gap:.35rem;justify-content:center';
  const res=out(st),row=H('div',{class:'row'},st);let Q,s,ep,busy=false,done=false;
  const mb=[];[[1,0],[2,1],[1,2],[0,1]].forEach((g,a)=>{const b=H('button',{type:'button','aria-label':L('muovi ','move ')+AR[a]},pad,AR[a]);b.style.cssText=`grid-column:${g[0]+1};grid-row:${g[1]+1};font-size:1.3rem;padding:.4rem 0`;b.addEventListener('click',()=>step(a));mb.push(b)});
  const gb=btn(row,L('Fai provare a lui','Let it try on its own'),greedy);btn(row,L('Azzera tutto','Reset everything'),init);
  const id=c=>c[1]*NC+c[0],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  function init(){Q=[];for(let i=0;i<NC*NR;i++)Q.push([0,0,0,0]);s=start.slice();ep=0;busy=false;draw();
    res.innerHTML=L(`Muovi l'agente con le frecce. A ogni mossa la regola della lezione aggiorna il valore di quella mossa, con ${K('\\Et='+kn(eta,1))} e ${K('\\Gk='+kn(gam,1))}. Il premio vale +10, la trappola −10.`,`Move the agent with the arrows. At each move the rule of the lesson updates the value of that move, with ${K('\\Et='+kn(eta,1))} and ${K('\\Gk='+kn(gam,1))}. The prize is worth +10, the trap −10.`)}
  function draw(){svg.textContent='';
    for(let y=0;y<NR;y++)for(let x=0;x<NC;x++){const X0=8+x*CS,Y0=8+y*CS,cx=X0+CS/2,cy=Y0+CS/2,c=[x,y];
      if(eq(c,goal)||eq(c,pit)){const g=eq(c,goal);S('rect',{x:X0,y:Y0,width:CS,height:CS,fill:g?C.green:C.red,opacity:.3,stroke:'#555'},svg);S('text',{x:cx,y:cy+7,'text-anchor':'middle',style:'font-size:22px;fill:#fff'},svg).textContent=g?'+10':'−10';
        S('text',{x:cx,y:cy+28,'text-anchor':'middle',style:'font-size:13px'},svg).textContent=g?L('premio','prize'):L('trappola','trap');continue}
      const q=Q[id(c)],tri=[`M${X0} ${Y0}L${X0+CS} ${Y0}L${cx} ${cy}z`,`M${X0+CS} ${Y0}L${X0+CS} ${Y0+CS}L${cx} ${cy}z`,`M${X0} ${Y0+CS}L${X0+CS} ${Y0+CS}L${cx} ${cy}z`,`M${X0} ${Y0}L${X0} ${Y0+CS}L${cx} ${cy}z`],tp=[[cx,Y0+22],[X0+CS-22,cy+5],[cx,Y0+CS-12],[X0+22,cy+5]];
      q.forEach((v,a)=>{S('path',{d:tri[a],fill:v>0?C.green:v<0?C.red:'#161616',opacity:v?clamp(.18+Math.abs(v)/11,0,.95):1,stroke:'#333'},svg);
        if(Math.abs(v)>=.005)S('text',{x:tp[a][0],y:tp[a][1],'text-anchor':'middle',style:'font-size:13.5px;fill:#fff'},svg).textContent=nf(v,1)});
      if(eq(c,start))S('text',{x:X0+8,y:Y0+CS/2+34,style:'font-size:12px'},svg).textContent=L('start','start')}
    S('circle',{cx:8+s[0]*CS+CS/2,cy:8+s[1]*CS+CS/2,r:15,fill:C.yellow,stroke:'#000','stroke-width':2},svg);
    mb.forEach(b=>b.disabled=busy);gb.disabled=busy}
  const term=c=>eq(c,goal)||eq(c,pit);
  function step(a){if(busy)return;let n=[s[0]+DX[a],s[1]+DY[a]];if(n[0]<0||n[0]>=NC||n[1]<0||n[1]>=NR)n=s.slice();
    const rw=eq(n,goal)?10:eq(n,pit)?-10:0,mx=term(n)?0:Math.max(...Q[id(n)]),old=Q[id(s)][a],nw=(1-eta)*old+eta*(rw+gam*mx);Q[id(s)][a]=nw;
    let msg=L(`Mossa ${AR[a]}, ricompensa ${rw}. Il suo valore passa da ${nf(old,2)} a <b>${nf(nw,2)}</b> = ${K('(1-'+kn(eta,1)+')\\cdot'+kn(old,2)+'+'+kn(eta,1)+'\\cdot('+rw+'+'+kn(gam,1)+'\\cdot'+kn(mx,2)+')')}. `,`Move ${AR[a]}, reward ${rw}. Its value goes from ${nf(old,2)} to <b>${nf(nw,2)}</b> = ${K('(1-'+kn(eta,1)+')\\cdot'+kn(old,2)+'+'+kn(eta,1)+'\\cdot('+rw+'+'+kn(gam,1)+'\\cdot'+kn(mx,2)+')')}. `);
    s=n;if(term(n)){ep++;s=start.slice();msg+=L(`Episodio ${ep} finito, si riparte. `,`Episode ${ep} over, back to the start. `)+(ep===1&&rw>0?L('Nota: solo l\'ultima mossa ha preso valore. A ogni nuovo episodio il valore arretra di una casella lungo la strada.','Note: only the last move gained value. With each new episode the value moves back one cell along the path.'):'')}
    draw();res.innerHTML=msg}
  function greedy(){if(busy)return;busy=true;s=start.slice();draw();let k=0;
    (function go(){const q=Q[id(s)],m=Math.max(...q);
      if(m<=0){busy=false;draw();res.innerHTML=ko(L('Si ferma qui.','It stops here.'))+' '+L('In questa casella nessuna mossa ha ancora un valore positivo: l\'agente non sa dove andare. Riportalo tu al premio qualche altra volta: il valore deve arretrare fino alla partenza.','In this cell no move has a positive value yet: the agent does not know where to go. Take it to the prize yourself a few more times: the value has to travel back to the start.');s=start.slice();setTimeout(draw,900);return}
      const a=q.indexOf(m);s=[s[0]+DX[a],s[1]+DY[a]];k++;draw();
      if(eq(s,goal)){busy=false;res.innerHTML=ok(L(`Arrivato da solo in ${k} mosse.`,`It got there on its own in ${k} moves.`))+' '+L('Ha seguito in ogni casella la mossa con il Q più alto. Nessuno gli ha detto le regole: i valori sono nati dalle ricompense e sono arretrati di una casella per episodio.','In each cell it followed the move with the highest Q. Nobody told it the rules: the values came from the rewards and moved back one cell per episode.');s=start.slice();setTimeout(draw,1200);if(!done){done=true;win()}return}
      if(eq(s,pit)||k>=12){busy=false;res.innerHTML=ko(L('Non ce l\'ha fatta.','It did not make it.'));s=start.slice();setTimeout(draw,900);return}
      setTimeout(go,520)})()}
  init();
};
})();

/* ===== Esercizi «Calcola tu», lezioni 13-18 ===== */
(function(){
const {L}=window.__MLLAB,e2=Math.exp(2),e1=Math.E,sm=e2+e1+1;
EX['13a']=()=>({q:L(R`Una rete dà alle tre classi i punteggi \(z=(2;\,1;\,0)\). Quali probabilità produce la softmax?`,R`A network gives the three classes the scores \(z=(2,\,1,\,0)\). What probabilities does the softmax produce?`),
  f:[{l:L('class 1','class 1'),a:e2/sm,t:.006},{l:L('class 2','class 2'),a:e1/sm,t:.006},{l:L('class 3','class 3'),a:1/sm,t:.006}],
  h:L(R`Calcola \(e^{2}\), \(e^{1}\), \(e^{0}\) e dividi ciascuno per la loro somma.`,R`Compute \(e^{2}\), \(e^{1}\), \(e^{0}\) and divide each by their sum.`),
  s:L(R`\(e^2\approx7.389\), \(e^1\approx2.718\), \(e^0=1\); somma 11,107. Probabilità: 0,665, 0,245 e 0,090. Un punto di vantaggio nel punteggio vale un fattore \(e\approx2.72\) nella probabilità.`,R`\(e^2\approx7.389\), \(e^1\approx2.718\), \(e^0=1\); sum 11.107. Probabilities: 0.665, 0.245 and 0.090. One point of advantage in the score is worth a factor \(e\approx2.72\) in the probability.`)});
EX['13b']=()=>({q:L(R`Con le probabilità dell'esercizio precedente, \((0.665;\,0.245;\,0.090)\), la classe vera è la seconda. Quanto vale la cross-entropy, con il logaritmo naturale? E la derivata della loss rispetto al secondo punteggio \(z_2\)?`,R`With the probabilities from the previous exercise, \((0.665,\,0.245,\,0.090)\), the true class is the second. What is the cross-entropy, with the natural logarithm? And the derivative of the loss with respect to the second score \(z_2\)?`),
  f:[{l:'cross-entropy',a:-Math.log(e1/sm),t:.01},{l:L(R`derivata rispetto a \(z_2\)`,R`derivative with respect to \(z_2\)`),a:e1/sm-1,t:.006}],
  h:L(R`La loss è \(-\log p_t\), con \(t\) la classe vera. La derivata rispetto ai punteggi è \(p-\Yy\).`,R`The loss is \(-\log p_t\), with \(t\) the true class. The derivative with respect to the scores is \(p-\Yy\).`),
  s:L(R`\(-\log 0.245\approx1.41\). Derivata rispetto a \(z_2\): \(p_2-1=0.245-1=-0.755\). È negativa: la discesa del gradiente alzerà \(z_2\). Per le altre due classi la derivata è \(p_k-0\), positiva: i loro punteggi scenderanno.`,R`\(-\log 0.245\approx1.41\). Derivative with respect to \(z_2\): \(p_2-1=0.245-1=-0.755\). It is negative: gradient descent will raise \(z_2\). For the other two classes the derivative is \(p_k-0\), positive: their scores will go down.`)});
EX['14a']=()=>({q:L('La matrice di covarianza di un dataset con quattro variabili ha autovalori 5, 3, 1,5 e 0,5. Che quota della varianza totale conserva la prima componente principale? E le prime due insieme?','The covariance matrix of a dataset with four variables has eigenvalues 5, 3, 1.5 and 0.5. What share of the total variance does the first principal component keep? And the first two together?'),
  f:[{l:L('prima componente (%)','first component (%)'),a:50,t:.06},{l:L('prime due (%)','first two (%)'),a:80,t:.06}],
  h:L('Ogni autovalore è la varianza lungo la sua direzione; la varianza totale è la loro somma.','Each eigenvalue is the variance along its direction; the total variance is their sum.'),
  s:L('Somma degli autovalori: 10. Prima componente: 5/10 = 50%. Prime due: (5 + 3)/10 = 80%. Passando da quattro numeri a due si perde il 20% della varianza.','Sum of the eigenvalues: 10. First component: 5/10 = 50%. First two: (5 + 3)/10 = 80%. Going from four numbers to two loses 20% of the variance.')});
EX['14b']=()=>({q:L(R`Un dato a media zero è \(\Xv=(3;\,1)\) e la direzione scelta è \(\mathbf b=(0.8;\,0.6)\), di lunghezza 1. Quanto vale il codice \(\mathbf b^\top\Xv\)? E il quadrato della distanza fra il dato e la sua ricostruzione?`,R`A zero-mean data point is \(\Xv=(3,\,1)\) and the chosen direction is \(\mathbf b=(0.8,\,0.6)\), of length 1. What is the code \(\mathbf b^\top\Xv\)? And the squared distance between the data point and its reconstruction?`),
  f:[{l:L('codice','code'),a:3,t:.005},{l:L('scarto al quadrato','squared difference'),a:1,t:.005}],
  h:L(R`La ricostruzione è il codice per \(\mathbf b\).`,R`The reconstruction is the code times \(\mathbf b\).`),
  s:L(R`Codice: \(0.8\cdot3+0.6\cdot1=3\). Ricostruzione: \(3\cdot(0.8;\,0.6)=(2.4;\,1.8)\). Scarto: \((0.6;\,-0.8)\), di lunghezza al quadrato \(0.36+0.64=1\). Controllo: \(\lVert\Xv\rVert^2=10=3^2+1\), codice al quadrato più scarto al quadrato.`,R`Code: \(0.8\cdot3+0.6\cdot1=3\). Reconstruction: \(3\cdot(0.8,\,0.6)=(2.4,\,1.8)\). Difference: \((0.6,\,-0.8)\), with squared length \(0.36+0.64=1\). Check: \(\lVert\Xv\rVert^2=10=3^2+1\), squared code plus squared difference.`)});
EX['15a']=()=>({q:L('Fra i punti (1; 2) e (4; 6), quanto valgono la distanza euclidea (p = 2), quella di Manhattan (p = 1) e quella con p = ∞, che guarda solo la differenza più grande?','Between the points (1, 2) and (4, 6), what are the Euclidean distance (p = 2), the Manhattan distance (p = 1) and the one with p = ∞, which looks only at the largest difference?'),
  f:[{l:L('Euclidean','Euclidean'),a:5,t:.005},{l:'Manhattan',a:7,t:.005},{l:'p = ∞',a:4,t:.005}],
  h:L('Le differenze sulle due coordinate sono 3 e 4.','The differences on the two coordinates are 3 and 4.'),
  s:L(R`Euclidea: \(\sqrt{3^2+4^2}=5\). Manhattan: \(3+4=7\). Con \(p=\infty\): \(\max(3,4)=4\). Al crescere di \(p\) la distanza scende e pesa sempre di più la differenza maggiore.`,R`Euclidean: \(\sqrt{3^2+4^2}=5\). Manhattan: \(3+4=7\). With \(p=\infty\): \(\max(3,4)=4\). As \(p\) grows the distance goes down and the largest difference weighs more and more.`)});
EX['15b']=()=>({q:L('Cinque punti su una retta: 1, 2, 3, 8, 9. I due centroidi partono da 2 e da 5. Fai un giro di k-means, assegnazione e poi aggiornamento: dove finiscono i due centroidi? E quanto vale la distorsione, cioè la somma delle distanze al quadrato dai nuovi centroidi?','Five points on a line: 1, 2, 3, 8, 9. The two centroids start at 2 and at 5. Do one round of k-means, assignment and then update: where do the two centroids end up? And what is the distortion, that is, the sum of squared distances from the new centroids?'),
  f:[{l:L('primo centroide','first centroid'),a:2,t:.005},{l:L('secondo centroide','second centroid'),a:8.5,t:.005},{l:L('distorsione','distortion'),a:2.5,t:.01}],
  h:L('Ogni punto va al centroide più vicino; poi ogni centroide va nella media dei suoi punti.','Each point goes to the nearest centroid; then each centroid moves to the mean of its points.'),
  s:L('Assegnazione: 1, 2 e 3 sono più vicini a 2; 8 e 9 sono più vicini a 5. Aggiornamento: media di 1, 2, 3 = 2; media di 8, 9 = 8,5. Distorsione: 1 + 0 + 1 + 0,25 + 0,25 = 2,5. Un altro giro non cambierebbe nulla: l\'algoritmo si è fermato.','Assignment: 1, 2 and 3 are closer to 2; 8 and 9 are closer to 5. Update: mean of 1, 2, 3 = 2; mean of 8, 9 = 8.5. Distortion: 1 + 0 + 1 + 0.25 + 0.25 = 2.5. Another round would change nothing: the algorithm has stopped.')});
EX['16a']=()=>({q:L('Un autoencoder riceve il dato (1; 0; 1; 1) e restituisce (0,9; 0,2; 0,7; 1,0). Quanto vale l\'errore di ricostruzione, come media degli scarti al quadrato? E se un\'immagine da 28 × 28 pixel viene riassunta in un codice di 32 numeri, di quante volte si riduce?','An autoencoder receives the data point (1, 0, 1, 1) and returns (0.9, 0.2, 0.7, 1.0). What is the reconstruction error, as the mean of the squared differences? And if a 28 × 28 pixel image is summarized in a code of 32 numbers, by what factor does it shrink?'),
  f:[{l:L('reconstruction error','reconstruction error'),a:.035,t:.0006},{l:L('fattore di riduzione','reduction factor'),a:24.5,t:.06}],
  h:L('Scarti: 0,1, −0,2, 0,3, 0. Un\'immagine 28 × 28 ha 784 numeri.','Differences: 0.1, −0.2, 0.3, 0. A 28 × 28 image has 784 numbers.'),
  s:L('Quadrati: 0,01, 0,04, 0,09, 0; media 0,14/4 = 0,035. Riduzione: 784/32 = 24,5 volte.','Squares: 0.01, 0.04, 0.09, 0; mean 0.14/4 = 0.035. Reduction: 784/32 = 24.5 times.')});
EX['16b']=()=>({q:L(R`In un VAE l'encoder restituisce per una dimensione del codice \(\mu=1.5\) e \(\sigma=0.5\), e il rumore estratto è \(\Eps=-0.8\). Quanto vale il codice \(z\) dato dal reparameterization trick? E il termine KL di quella dimensione, \(\tfrac12(\mu^2+\sigma^2-1-\log\sigma^2)\), con il logaritmo naturale?`,R`In a VAE the encoder returns, for one dimension of the code, \(\mu=1.5\) and \(\sigma=0.5\), and the noise drawn is \(\Eps=-0.8\). What is the code \(z\) given by the reparameterization trick? And the KL term of that dimension, \(\tfrac12(\mu^2+\sigma^2-1-\log\sigma^2)\), with the natural logarithm?`),
  f:[{l:R`\(z\)`,a:1.1,t:.005},{l:L('termine KL','KL term'),a:.5*(2.25+.25-1-Math.log(.25)),t:.006}],
  h:L(R`\(z=\mu+\sigma\cdot\Eps\). Per il KL: \(\log 0.25\approx-1.386\).`,R`\(z=\mu+\sigma\cdot\Eps\). For the KL: \(\log 0.25\approx-1.386\).`),
  s:L(R`\(z=1.5+0.5\cdot(-0.8)=1.1\). KL: \(\tfrac12(2.25+0.25-1+1.386)=\tfrac12\cdot2.886\approx1.443\). Il termine è zero solo con \(\mu=0\) e \(\sigma=1\): spinge ogni codice verso la normale standard.`,R`\(z=1.5+0.5\cdot(-0.8)=1.1\). KL: \(\tfrac12(2.25+0.25-1+1.386)=\tfrac12\cdot2.886\approx1.443\). The term is zero only with \(\mu=0\) and \(\sigma=1\): it pushes every code towards the standard normal.`)});
EX['17a']=()=>({q:L('Tre macchine hanno probabilità di vincita 0,3, 0,5 e 0,7. In 100 tiri una strategia ha giocato 10 volte la prima, 20 la seconda e 70 la terza. Quanto vale il suo regret?','Three machines have winning probabilities 0.3, 0.5 and 0.7. In 100 pulls a strategy played the first 10 times, the second 20 and the third 70. What is its regret?'),
  f:[{l:'regret',a:8,t:.02}],
  h:L('Per ogni macchina: distanza dalla migliore per il numero di tiri. Poi somma.','For each machine: gap from the best times the number of pulls. Then add up.'),
  s:L('I gap sono 0,4, 0,2 e 0. Regret: 10 · 0,4 + 20 · 0,2 + 70 · 0 = 4 + 4 + 0 = 8. Giocando sempre la terza si sarebbero vinte in media 70 partite; così 62.','The gaps are 0.4, 0.2 and 0. Regret: 10 · 0.4 + 20 · 0.2 + 70 · 0 = 4 + 4 + 0 = 8. Always playing the third would have won 70 games on average; this way 62.')});
EX['17b']=()=>({q:L(R`Orizzonte \(T=100\). La macchina A è stata giocata 20 volte con media osservata 0,6; la macchina B solo 5 volte, con media 0,4. Calcola l'indice UCB di ciascuna, \(\hat\mu+\sqrt{2\log T/N}\), con il logaritmo naturale. Quale gioca UCB?`,R`Horizon \(T=100\). Machine A has been played 20 times with observed mean 0.6; machine B only 5 times, with mean 0.4. Compute the UCB index of each, \(\hat\mu+\sqrt{2\log T/N}\), with the natural logarithm. Which one does UCB play?`),
  f:[{l:L('indice di A','index of A'),a:.6+Math.sqrt(2*Math.log(100)/20),t:.01},{l:L('indice di B','index of B'),a:.4+Math.sqrt(2*Math.log(100)/5),t:.01}],
  h:L(R`\(2\log 100\approx9.21\).`,R`\(2\log 100\approx9.21\).`),
  s:L(R`A: \(0.6+\sqrt{9.21/20}=0.6+0.68=1.28\). B: \(0.4+\sqrt{9.21/5}=0.4+1.36=1.76\). UCB gioca B: ha la media più bassa, ma è stata provata così poco che potrebbe ancora rivelarsi la migliore.`,R`A: \(0.6+\sqrt{9.21/20}=0.6+0.68=1.28\). B: \(0.4+\sqrt{9.21/5}=0.4+1.36=1.76\). UCB plays B: it has the lower mean, but it has been tried so little that it could still turn out to be the best.`)});
EX['18a']=()=>({q:L(R`Un episodio dà le ricompense 1, 0, 0, 10, una per passo. Con fattore di sconto \(\Gk=0.9\), quanto vale il ritorno scontato \(G\)?`,R`An episode gives the rewards 1, 0, 0, 10, one per step. With discount factor \(\Gk=0.9\), what is the discounted return \(G\)?`),
  f:[{l:R`\(G\)`,a:8.29,t:.01}],
  h:L(R`\(G=r_0+\Gk\,r_1+\Gk^2r_2+\Gk^3r_3\).`,R`\(G=r_0+\Gk\,r_1+\Gk^2r_2+\Gk^3r_3\).`),
  s:L(R`\(1+0+0+0.9^3\cdot10=1+7.29=8.29\). Il 10 arriva tre passi dopo e vale il 72,9% di quanto varrebbe subito.`,R`\(1+0+0+0.9^3\cdot10=1+7.29=8.29\). The 10 arrives three steps later and is worth 72.9% of what it would be worth right away.`)});
EX['18b']=()=>({q:L(R`Q-learning con \(\Et=0.5\) e \(\Gk=0.9\). Ora \(Q(s,a)=2\). L'agente fa la mossa \(a\), riceve \(r=1\) e arriva in uno stato dove il valore Q più alto è 5. Quanto vale il bersaglio \(r+\Gk\max_{a'}Q(s',a')\)? E il nuovo \(Q(s,a)\)?`,R`Q-learning with \(\Et=0.5\) and \(\Gk=0.9\). Now \(Q(s,a)=2\). The agent makes the move \(a\), receives \(r=1\) and lands in a state where the highest Q value is 5. What is the target \(r+\Gk\max_{a'}Q(s',a')\)? And the new \(Q(s,a)\)?`),
  f:[{l:L('target','target'),a:5.5,t:.01},{l:L(R`nuovo \(Q(s,a)\)`,R`new \(Q(s,a)\)`),a:3.75,t:.01}],
  h:L(R`Il nuovo valore è \((1-\Et)\) per il vecchio più \(\Et\) per il bersaglio.`,R`The new value is \((1-\Et)\) times the old one plus \(\Et\) times the target.`),
  s:L(R`Bersaglio: \(1+0.9\cdot5=5.5\). Nuovo valore: \(0.5\cdot2+0.5\cdot5.5=3.75\). Con \(\Et=0.5\) il valore fa metà della strada verso il bersaglio.`,R`Target: \(1+0.9\cdot5=5.5\). New value: \(0.5\cdot2+0.5\cdot5.5=3.75\). With \(\Et=0.5\) the value goes halfway towards the target.`)});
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
