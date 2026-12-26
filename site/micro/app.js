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
  /* 110: il mock, cinque domande con il segno di spunta */
  THUMB[13]=sv('<g fill="none" stroke="#6b767c" stroke-width="1.4"><rect x="26" y="8" width="56" height="18"/><rect x="26" y="26" width="56" height="18"/><rect x="26" y="44" width="56" height="18"/><path d="M54 8V62"/></g><path d="M18 53H90" stroke="'+RED+'" stroke-width="3.4" stroke-linecap="round"/><circle cx="40" cy="17" r="4" fill="'+PINK+'"/><circle cx="68" cy="17" r="4" fill="'+PINK+'"/><circle cx="40" cy="35" r="4" fill="'+BLUE+'"/><circle cx="68" cy="35" r="4" fill="'+BLUE+'"/>');
  THUMB[14]=sv([[8,56,.1],[20,40,.2],[30,24,.35],[38,12,.6]].map(([o,w,p],i)=>'<rect x="'+(18+o)+'" y="'+(8+o*.72)+'" width="'+(72-2*o*.86)+'" height="'+(56-o*1.32)+'" rx="3" fill="'+YEL+'" fill-opacity="'+p*.6+'" stroke="'+YEL+'" stroke-opacity="'+(p+.3)+'" stroke-width="1.6"/>').join(''));
  THUMB[15]=sv('<path d="M28 8V62H84" fill="none" stroke="#777" stroke-width="1.6"/><path d="M28 14H54V62" fill="none" stroke="'+PINK+'" stroke-width="3.4"/><path d="M28 36H54M54 36H84" fill="none" stroke="'+BLUE+'" stroke-width="0"/><path d="M30 60V36H78V12" fill="none" stroke="'+BLUE+'" stroke-width="3"/><circle cx="54" cy="36" r="5.500" fill="'+YEL+'" stroke="#000" stroke-width="1.5"/>');
  THUMB[16]=sv('<g fill="none" stroke-linecap="round"><path d="M18 36L54 12M54 60L90 36" stroke="'+RED+'" stroke-width="5"/><path d="M54 12L90 36M18 36L54 60" stroke="'+BLUE+'" stroke-width="3"/><path d="M54 14V58" stroke="'+YEL+'" stroke-width="3.500" stroke-dasharray="6 5"/></g>'+[[18,36],[54,12],[54,60],[90,36]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5.500" fill="#111" stroke="#fff" stroke-width="2"/>').join(''));
  THUMB[17]=sv('<g stroke-width="2" stroke="#9aa3a9"><path d="M20 38L52 20M20 38L52 58M52 20L88 34"/></g><path d="M52 20L88 10" stroke="'+GRN+'" stroke-width="3.500"/><path d="M52 20L88 34" stroke="'+RED+'" stroke-width="3" stroke-dasharray="4 4"/><circle cx="20" cy="38" r="5" fill="'+PINK+'"/><circle cx="52" cy="20" r="5" fill="'+BLUE+'"/>');
  THUMB[18]=sv('<path d="M16 62H94" stroke="#777" stroke-width="1.6"/><rect x="24" y="14" width="22" height="48" rx="3" fill="'+PINK+'"/><rect x="60" y="38" width="22" height="24" rx="3" fill="'+BLUE+'"/><path d="M50 22L72 30" stroke="'+YEL+'" stroke-width="2.6" stroke-linecap="round"/><path d="M76 32L67 32.500L71 24.500Z" fill="'+YEL+'"/>');
  THUMB[19]=sv('<circle cx="54" cy="36" r="24" fill="'+PINK+'" fill-opacity=".8"/><path d="M54 36L54 12A24 24 0 0 1 74.800 48Z" fill="'+BLUE+'"/><path d="M54 36L54 12M54 36L74.800 48" stroke="#000" stroke-width="2.4"/>');
  THUMB[20]=sv('<path d="M20 8V60H92" fill="none" stroke="#777" stroke-width="1.6"/><path d="M22 14H40V28H58V39H76V47H90" fill="none" stroke="'+PINK+'" stroke-width="3.400" stroke-linejoin="round"/><path d="M22 53H90" stroke="'+ORG+'" stroke-width="2" stroke-dasharray="5 4"/>');
  THUMB[21]=sv('<path d="M14 60H96" stroke="#777" stroke-width="1.6"/>'+[0,1,2,3,4,5].map(t=>{const k=Math.pow(.78,t);return '<rect x="'+(18+t*13)+'" y="'+(60-42*k)+'" width="9" height="'+42*k+'" rx="1.500" fill="'+GRN+'"/>'}).join('')+'<path d="M78 14a9 9 0 1 1-3 9" fill="none" stroke="'+YEL+'" stroke-width="2.400" stroke-linecap="round"/><path d="M74 8L80 15L71 17Z" fill="'+YEL+'"/>');
  THUMB[22]=sv('<rect x="34" y="24" width="40" height="34" rx="3" fill="#2a1d28" stroke="'+PINK+'" stroke-width="2"/><path d="M54 24V58M34 36H74" stroke="'+YEL+'" stroke-width="3"/><path d="M54 24C46 8 36 16 54 24C62 8 72 16 54 24" fill="none" stroke="'+YEL+'" stroke-width="2.400"/><text x="90" y="34" font-size="22" font-weight="700" fill="'+BLUE+'" text-anchor="middle">?</text>');
  THUMB[23]=sv('<path d="M16 50V38Q18 30 32 28L42 16H66L78 28Q92 30 94 38V50Z" fill="'+ORG+'"/><circle cx="36" cy="52" r="8" fill="#111" stroke="#ddd" stroke-width="2.4"/><circle cx="74" cy="52" r="8" fill="#111" stroke="#ddd" stroke-width="2.4"/><text x="55" y="42" font-size="18" font-weight="700" text-anchor="middle" fill="#000">?</text>');
  THUMB[24]=sv('<g transform="rotate(-38 54 32)"><rect x="40" y="16" width="30" height="16" rx="3" fill="'+ORG+'"/><rect x="51" y="32" width="8" height="30" rx="3" fill="'+ORG+'"/></g><rect x="20" y="56" width="34" height="7" rx="3" fill="'+YEL+'"/>');
  THUMB[25]=sv([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39].map(i=>'<circle cx="'+(18+(i%8)*10.3)+'" cy="'+(12+Math.floor(i/8)*12)+'" r="'+([11,3,17,22,30,36].includes(i)?4:2.800)+'" fill="'+(i===11?RED:[3,17,22,30,36].includes(i)?YEL:'#566169')+'"/>').join(''));
  THUMB[26]=sv('<rect x="22" y="8" width="42" height="28" fill="'+GRN+'" fill-opacity=".4"/><rect x="22" y="36" width="42" height="24" fill="'+ORG+'" fill-opacity=".28"/><path d="M22 8V60H90" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="50" cy="26" r="4" fill="'+YEL+'"/><path d="M50 30V42" stroke="'+YEL+'" stroke-width="1.6" stroke-dasharray="3 3"/>');
  THUMB[110]=sv([0,1,2,3,4].map(k=>'<rect x="24" y="'+(6+k*12.6)+'" width="9" height="9" rx="2" fill="'+(k<3?GRN:'none')+'" stroke="'+(k<3?GRN:'#999')+'" stroke-width="1.6"/><rect x="40" y="'+(8.5+k*12.6)+'" width="'+[44,36,46,40,30][k]+'" height="4" rx="2" fill="#777"/>').join('')+'<circle cx="92" cy="56" r="9" fill="none" stroke="'+YEL+'" stroke-width="2"/><path d="M92 50.500V56L96 58.500" stroke="'+YEL+'" stroke-width="2" fill="none"/>');
})();


/* Microeconomia, lezioni dalla 13 in poi: attrezzi comuni (cursori, passi, assi, frecce) presi da materie/alg/js/shared.js, più matrici di gioco e alberi.
   Tutto sta dentro GI, così i nomi non si scontrano con quelli delle lezioni 1-12; ogni lN.js comincia con const {tela,mat,...}=GI. */
const GI=(()=>{
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rect=(x,y,w,h,f,st,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||'none')+'"'+(st?' stroke="'+st+'"':'')+(o||'')+'/>';
const line=(x1,y1,x2,y2,c,w,o)=>'<line x1="'+(+x1).toFixed(1)+'" y1="'+(+y1).toFixed(1)+'" x2="'+(+x2).toFixed(1)+'" y2="'+(+y2).toFixed(1)+'" stroke="'+c+'" stroke-width="'+(w||1.5)+'"'+(o||'')+'/>';
const lbl=(x,y,t,c,o)=>{o=o||{};return '<text x="'+(+x).toFixed(1)+'" y="'+(+y).toFixed(1)+'" font-size="'+(o.s||13.5)+'" text-anchor="'+(o.a||'middle')+'"'+(o.w?' font-weight="'+o.w+'"':'')+' style="paint-order:stroke;stroke:#000;stroke-width:4px;fill:'+(c||'#fff')+'">'+t+'</text>'};
const sld=(label,min,max,step,val,on,show)=>{const l=el('label','sl'),s=el('span','',label),i=el('input'),v=el('span','v');
  i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;i.oninput=()=>{v.textContent=show(+i.value);on(+i.value)};v.textContent=show(val);l.append(s,i,v);return l};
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
/* nodo: cerchio con il nome. o: r, f riempimento, c bordo, w spessore, tc colore del testo, s corpo, t data-t */
const nodo=(x,y,name,o)=>{o=o||{};const r=o.r||18;return '<g'+(o.t!==undefined?' class="tocca" data-t="'+o.t+'"':'')+(o.op!==undefined?' opacity="'+o.op+'"':'')+'>'+(o.t!==undefined?punto(x,y,r+7,'transparent'):'')+(o.f&&o.f[0]!=='#'?punto(x,y,r,'#0b1013'):'')+punto(x,y,r,o.f||'#111',' stroke="'+(o.c||'#bbb')+'" stroke-width="'+(o.w||2)+'"')+(name===''?'':tx((+x).toFixed(1),(+y+(o.s||16)*.36).toFixed(1),name,{s:o.s||16,f:o.tc||'#fff',w:600}))+'</g>'};
/* ---- tabelle di numeri ---- o: cw ch, s corpo, fmt(v,i,j), fill fc st sw wt funzioni di (i,j), rows cols etichette, lc colore, t prefisso di data-t, title */
function tab(x,y,A,o){o=o||{};const cw=o.cw||44,ch=o.ch||32,fs=o.s||15,q=(f,i,j,d)=>{const v=f?f(i,j):undefined;return v===undefined||v===null||v===false?d:v};let s='';
  if(o.title)s+=tx(x+A[0].length*cw/2,y-(o.cols?28:10),o.title,{s:15,f:o.tcol||'#fff',a:'middle',w:600});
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
/* due colonne che diventano una sul telefono */
const affianca=(host,...k)=>{const d=el('div','cdduo');k.forEach(x=>{const c=el('div');[].concat(x).forEach(y=>c.append(y));d.append(c)});host.append(d);return d};
/* la sfida che chiude la lezione: obiettivo, stella, coriandoli. Restituisce la funzione da chiamare alla vittoria */
function sfida(host,id,goal){const t=el('div','labtag','Sfida · '+goal),s=el('b','sfok');t.append(s);host.append(t);const key='sfida|micro|'+id;try{if(localStorage.getItem(key)==='1')s.textContent='★'}catch(e){}
  return ()=>{if(s.textContent){coriandoli(host);return}s.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}festaStella(host)}}
/* gioco di domande con due o più risposte: J=[[domanda,indice della risposta,perché]], B=[etichette] */
function smista(h,J,B,o){o=o||{};let i=0,g=0,fb='';const q=el('p','ptq'),u=out(),pal=el('div','ctl'),again=btn('Rigioca'),b=B.map((t,k)=>{const z=btn(t,true);z.onclick=()=>{const ok=J[i][1]===k;if(ok)g++;fb='<b>'+(ok?bene('Giusto'):male('No'))+'.</b> '+J[i][2];i++;draw(true)};return z});again.onclick=()=>{i=g=0;fb='';draw()};pal.setAttribute('aria-hidden','true');
  h.append(el('div','pick',o.pick||''),q,riga(...b),riga(again),pal,u);const draw=user=>{const fin=i>=J.length;q.innerHTML=fin?'Giro finito: '+g+' su '+J.length+'.':(i+1)+' di '+J.length+': '+J[i][0];renderMath(q);b.forEach(x=>{x.hidden=fin});again.parentNode.hidden=!fin;pal.innerHTML=J.map((_,k)=>'<i style="width:.8rem;height:.8rem;border-radius:50%;background:'+(k<i?BLUE:'#333')+'"></i>').join('');u.innerHTML=fb||(o.hint||'');renderMath(u);if(user&&o.on)o.on(fin&&g===J.length,g)};draw();return {draw}}

/* ---- giochi in forma normale ---- matrice da mettere in un svg: restituisce {s,W,H,cx(j),cy(i)}.
   o: rows cols, cells [[ [u1,u2] ]], x y posizione, cw rh, lw spazio per i nomi delle righe, fs corpo;
   offr(i) offc(j) riga o colonna cancellata, b1(i,j) b2(i,j) cerchia il payoff di 1 o di 2, fill(i,j) sfondo, st(i,j) bordo, tr tc tt prefissi di data-t per righe, colonne, caselle, n1 n2 nomi dei giocatori */
const nm=v=>typeof v==='number'?String(Math.round(v*1000)/1000).replace('.',',').replace('-','−'):v;
function mat(o){const cw=o.cw||86,rh=o.rh||48,x=o.x||0,y=o.y||0,x0=x+(o.lw===undefined?46:o.lw),y0=y+(o.n2?48:30),fs=o.fs||16,R=o.rows,C=o.cols,W=x0+C.length*cw+6-x,H=y0+R.length*rh+6-y,or=i=>o.offr&&o.offr(i),oc=j=>o.offc&&o.offc(j);let s='';
  if(o.n2)s+=tx(x0+C.length*cw/2,y+14,o.n2,{s:13.5,f:P2C});if(o.n1)s+=tx(x0-4,y0-10,o.n1,{s:13.5,f:P1C,a:'end'});
  C.forEach((c,j)=>{const g=tx(x0+j*cw+cw/2,y0-9,c,{s:fs,f:P2C,w:600});s+=o.tc!==undefined?'<g class="tocca" data-t="'+o.tc+j+'"><rect x="'+(x0+j*cw+4)+'" y="'+(y0-29)+'" width="'+(cw-8)+'" height="27" rx="7" fill="#58C4DD" fill-opacity="'+(o.pc&&o.pc(j)?.34:.1)+'"/>'+g+'</g>':g});
  R.forEach((r,i)=>{const g=tx(x0-12,y0+i*rh+rh/2+5.5,r,{s:fs,f:P1C,w:600,a:'end'}),lw=o.lw===undefined?46:o.lw;s+=o.tr!==undefined?'<g class="tocca" data-t="'+o.tr+i+'"><rect x="'+(x0-lw+2)+'" y="'+(y0+i*rh+6)+'" width="'+(lw-6)+'" height="'+(rh-12)+'" rx="7" fill="#DC75CD" fill-opacity="'+(o.pr&&o.pr(i)?.36:.1)+'"/>'+g+'</g>':g;
    C.forEach((c,j)=>{const X=x0+j*cw,Y=y0+i*rh,[a,b]=o.cells[i][j],off=or(i)||oc(j),d=Math.max(17,fs*(.5+.32*Math.max(nm(a).toString().length,nm(b).toString().length)));
      s+='<g'+(o.tt!==undefined?' class="tocca" data-t="'+o.tt+i+','+j+'"':'')+(off?' opacity=".2"':'')+'>'+rect(X,Y,cw,rh,(o.fill&&o.fill(i,j))||'#0d1114',(o.st&&o.st(i,j))||'#4a5359',' stroke-width="'+(o.st&&o.st(i,j)?2.6:1.2)+'"')+
        (o.b1&&o.b1(i,j)?'<rect x="'+(X+cw/2-d-5).toFixed(1)+'" y="'+(Y+rh/2-fs*.85).toFixed(1)+'" width="'+(d-1).toFixed(1)+'" height="'+(fs*1.7).toFixed(1)+'" rx="7" fill="#DC75CD" fill-opacity=".3" stroke="#DC75CD" stroke-width="1.8"/>':'')+
        (o.b2&&o.b2(i,j)?'<rect x="'+(X+cw/2+6).toFixed(1)+'" y="'+(Y+rh/2-fs*.85).toFixed(1)+'" width="'+(d-1).toFixed(1)+'" height="'+(fs*1.7).toFixed(1)+'" rx="7" fill="#58C4DD" fill-opacity=".28" stroke="#58C4DD" stroke-width="1.8"/>':'')+
        tx((X+cw/2-5-d/2-.5).toFixed(1),(Y+rh/2+fs*.36).toFixed(1),nm(a),{s:fs,f:P1C,w:600})+tx(X+cw/2,(Y+rh/2+fs*.36).toFixed(1),',',{s:fs,f:'#8c8c8c'})+tx((X+cw/2+5.5+d/2).toFixed(1),(Y+rh/2+fs*.36).toFixed(1),nm(b),{s:fs,f:P2C,w:600})+'</g>'})});
  R.forEach((_,i)=>{if(or(i))s+=line(x0-lw_(o)+4,y0+i*rh+rh/2,x0+C.length*cw,y0+i*rh+rh/2,RED,3)});C.forEach((_,j)=>{if(oc(j))s+=line(x0+j*cw+cw/2,y0-26,x0+j*cw+cw/2,y0+R.length*rh,RED,3)});
  return {s,W,H,cx:j=>x0+j*cw+cw/2,cy:i=>y0+i*rh+rh/2,x0,y0,cw,rh}}
const lw_=o=>o.lw===undefined?46:o.lw;
/* migliori risposte pure: b1[i][j] se la riga i è ottima contro la colonna j, b2[i][j] il contrario; offr e offc come in mat */
function migliori(U,offr,offc){const n=U.length,m=U[0].length,b1=U.map(r=>r.map(()=>false)),b2=U.map(r=>r.map(()=>false)),or=i=>offr&&offr(i),oc=j=>offc&&offc(j);
  for(let j=0;j<m;j++){if(oc(j))continue;let q=-1e9;for(let i=0;i<n;i++)if(!or(i))q=Math.max(q,U[i][j][0]);for(let i=0;i<n;i++)if(!or(i)&&Math.abs(U[i][j][0]-q)<1e-9)b1[i][j]=true}
  for(let i=0;i<n;i++){if(or(i))continue;let q=-1e9;for(let j=0;j<m;j++)if(!oc(j))q=Math.max(q,U[i][j][1]);for(let j=0;j<m;j++)if(!oc(j)&&Math.abs(U[i][j][1]-q)<1e-9)b2[i][j]=true}
  return {b1,b2}}
/* ---- alberi ---- N={id:{x,y,p:'1'|'2'|'N'|testo, dx,dy posizione del nome, pay:[..], pa ancoraggio, t testo sotto}}, E=[[da,a,etichetta,{dy,dx,c,w}]], info=[[id,id..]]
   o: on(da,a) ramo evidenziato (colore), off(da,a) ramo spento, te prefisso per rami toccabili, nodo(id) {f,c}, fs, extra */
const coloreG=p=>p==='1'||/^1/.test(p)?P1C:p==='2'||/^2/.test(p)?P2C:p==='N'?'#fff':GRN;
function alb(N,E,o){o=o||{};let s='',t='';const fs=o.fs||15;
  (o.info||[]).forEach(g=>{for(let k=0;k<g.length-1;k++){const a=N[g[k]],b=N[g[k+1]];s+='<path d="M'+a.x+' '+a.y+'Q'+((a.x+b.x)/2+(o.ic===undefined?14:o.ic))+' '+(a.y+b.y)/2+' '+b.x+' '+b.y+'" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="5 5"/>'}});
  E.forEach(([u,v,l,q])=>{q=q||{};const a=N[u],b=N[v],on=o.on&&o.on(u,v),of=o.off&&o.off(u,v),c=on?(on===true?YEL:on):q.c||'#9aa3a9',mx=a.x+(b.x-a.x)*(q.k||.5),my=a.y+(b.y-a.y)*(q.k||.5),sg=b.y<a.y?-1:1;
    s+='<g'+(of?' opacity=".22"':'')+'>'+freccia(a.x,a.y,b.x,b.y,{c,w:on?4.2:q.w||2,r1:7,r2:b.pay?3:8,h:on?13:9})+(l===''||l===undefined?'':lbl(mx+(q.dx||0),my+(q.dy===undefined?(sg<0?-8:19):q.dy),l,on?c:'#fff',{s:fs,w:on?700:500}))+'</g>';
    if(o.te!==undefined)t+='<path class="tocca" data-t="'+o.te+u+'>'+v+'" d="M'+a.x+' '+a.y+'L'+b.x+' '+b.y+'" stroke="#000" stroke-opacity="0" stroke-width="26" fill="none"/>'});
  Object.keys(N).forEach(id=>{const n=N[id],g=o.nodo?o.nodo(id)||{}:{};if(n.pay){const cs=n.pay.length===3?[P1C,P2C,GRN]:[P1C,P2C],off=o.offn&&o.offn(id);s+='<text x="'+(n.x+(n.pa==='middle'?0:n.pa==='end'?-6:7))+'" y="'+(n.y+(n.pa==='middle'?20:5.5))+'" font-size="'+(o.ps||16)+'" text-anchor="'+(n.pa||'start')+'" font-weight="600"'+(off?' opacity=".25"':'')+'>'+n.pay.map((v,i)=>(i?'<tspan style="fill:#8c8c8c">, </tspan>':'')+'<tspan style="fill:'+cs[i]+'">'+nm(v)+'</tspan>').join('')+'</text>'}
    else{s+=punto(n.x,n.y,n.p==='N'?6:7,g.f||(n.p==='N'?'#000':'#fff'),' stroke="'+(g.c||(n.p==='N'?'#fff':'#000'))+'" stroke-width="2"');if(n.p&&n.p!=='N')s+=lbl(n.x+(n.dx||0),n.y+(n.dy===undefined?-13:n.dy),n.p,coloreG(n.p),{s:fs+1,w:700});if(n.t)s+=lbl(n.x+(n.tx||0),n.y+(n.ty||24),n.t,n.tc||GRAY,{s:fs-1})}});
  return s+t+(o.extra||'')}
/* ---- dominanza ---- pag(U,w) = tabella dei payoff del giocatore w (0 o 1) con le sue strategie sulle righe.
   dominata(A,k,on,off) cerca una strategia, pura o mista, che dà più di k contro ogni colonna ancora in gioco: restituisce i pesi (con il denominatore più piccolo) o null.
   sostiene(A,k,on,off) cerca una convinzione contro cui k è una miglior risposta. on = righe ancora in gioco, off = colonne ancora in gioco */
const pag=(U,w)=>w===0?U.map(r=>r.map(c=>c[0])):U[0].map((_,j)=>U.map(r=>r[j][1]));
const pesiD=(n,D)=>{const o=[],v=[];const f=(i,left)=>{if(i===n-1){v[i]=left;o.push(v.slice());return}for(let a=0;a<=left;a++){v[i]=a;f(i+1,left-a)}};if(n)f(0,D);return o};
function dominata(A,k,on,off,debole){const R=on.filter(i=>i!==k);for(const D of [1,2,3,4,5,6,8,10,12,20])for(const w of pesiD(R.length,D)){let ok=true,st=false;for(const j of off){let q=0;R.forEach((i,z)=>{q+=w[z]*A[i][j]});q=q/D-A[k][j];if(debole?q<-1e-9:q<=1e-9){ok=false;break}if(q>1e-9)st=true}if(ok&&st)return R.map((i,z)=>[i,w[z]/D]).filter(x=>x[1]>0)}return null}
function sostiene(A,k,on,off){for(const D of [1,2,3,4,5,6,8,10,12,20])for(const w of pesiD(off.length,D)){let ok=true;const v=i=>off.reduce((a,j,z)=>a+w[z]*A[i][j],0),q=v(k);for(const i of on)if(v(i)>q+1e-9){ok=false;break}if(ok)return off.map((j,z)=>[j,w[z]/D]).filter(x=>x[1]>0)}return null}
const fraz=v=>{for(const d of [1,2,3,4,5,6,8,10,12,20,60])if(Math.abs(v*d-Math.round(v*d))<1e-6)return d===1?String(Math.round(v)):Math.round(v*d)+'/'+d;return nm(v)};
/* mescolanza a parole: [[i,peso]] -> «metà U e metà M» o «1/3 di U e 2/3 di M» */
const mista=(w,N)=>w.length===1?'<b>'+N[w[0][0]]+'</b>':w.map(([i,q])=>fraz(q)+' di <b>'+N[i]+'</b>').join(' e ');
/* ---- triangolo delle convinzioni ---- tre strategie dell'altro ai vertici; ogni punto è una convinzione. A = payoff miei (righe) contro le tre colonne: le zone colorate sono quelle in cui una riga è miglior risposta.
   o: nomi (3), A, righe, col colori delle righe, v convinzione iniziale, on(v,user), passo */
function triangolo(host,o){const W=380,H=318,V=[[40,276],[340,276],[190,30]],xy=t=>[t[0]*V[0][0]+t[1]*V[1][0]+t[2]*V[2][0],t[0]*V[0][1]+t[1]*V[1][1]+t[2]*V[2][1]],N=o.passo||60;let v=o.v.slice();const svg=tela(W,H,o.label||'Triangolo delle convinzioni','25rem');svg.style.touchAction='none';svg.style.cursor='grab';host.append(svg);
  const taglia=(P,f)=>{const r=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],x=f(a),y=f(b);if(x>=-1e-9)r.push(a);if(x*y<0&&Math.abs(x)>1e-9&&Math.abs(y)>1e-9){const t=x/(x-y);r.push(a.map((q,z)=>q+(b[z]-q)*t))}});return r};
  let zone='';if(o.A)o.A.forEach((r,i)=>{let P=[[1,0,0],[0,1,0],[0,0,1]];o.A.forEach((q,j)=>{if(j!==i&&P.length)P=taglia(P,t=>t.reduce((a,x,z)=>a+x*(r[z]-q[z]),0))});if(P.length<3)return;const c=P.reduce((a,t)=>a.map((x,z)=>x+t[z]/P.length),[0,0,0]),[cx,cy]=xy(c);zone+='<path d="M'+P.map(t=>xy(t).map(x=>x.toFixed(1)).join(' ')).join('L')+'Z" fill="'+o.col[i]+'" fill-opacity=".26" stroke="'+o.col[i]+'" stroke-width="1.4"/>'+lbl(cx,cy+6,o.righe[i],o.col[i],{s:19,w:700})});
  const draw=()=>{const [x,y]=xy(v);svg.innerHTML='<path d="M'+V.map(p=>p.join(' ')).join('L')+'Z" fill="#0b0f12" stroke="#cfd8dc" stroke-width="1.8"/>'+zone+tx(V[0][0]-4,V[0][1]+24,o.nomi[0]+' sicuro',{s:14,f:P2C,a:'middle'})+tx(V[1][0]+2,V[1][1]+24,o.nomi[1]+' sicuro',{s:14,f:P2C,a:'middle'})+tx(V[2][0],V[2][1]-10,o.nomi[2]+' sicuro',{s:14,f:P2C})+punto(x,y,16,YEL,' fill-opacity=".18"')+punto(x,y,8.5,YEL,' stroke="#000" stroke-width="2"')};
  const set=(t,u)=>{v=t.slice();draw();if(o.on)o.on(v,u)};
  drag(svg,e=>{const [x,y]=svgPoint(svg,e,W,H);let c=clamp((V[0][1]-y)/(V[0][1]-V[2][1]),0,1),b=(x-V[0][0]-c*(V[2][0]-V[0][0]))/(V[1][0]-V[0][0]);b=clamp(b,0,1-c);c=Math.round(c*N)/N;b=Math.min(Math.round(b*N)/N,1-c);set([Math.max(0,1-b-c),b,c],true)});
  set(v,false);return {svg,set,get v(){return v}}}
/* ---- payoff attesi contro due colonne ---- una retta per strategia, p sull'asse. L=[[nome,[u se p=1,u se p=0],colore,extra]]; restituisce l'SVG; q = p attuale */
function rette(A,L,p,o){o=o||{};let s=A.base(o.xt||[0,.25,.5,.75,1],o.yt,o.xl,o.yl),f=u=>x=>x*u[0]+(1-x)*u[1],best=-1e9;L.forEach(l=>{if(!l[4])best=Math.max(best,f(l[1])(p))});
  if(o.inv)s+=A.poli(Array.from({length:101},(_,i)=>[i/100,Math.max(...L.filter(l=>!l[4]).map(l=>f(l[1])(i/100)))]),'#fff',9,' stroke-opacity=".2" stroke-linecap="round"');
  L.forEach(l=>{s+=A.curva(f(l[1]),l[2],l[4]?3:2.8,l[3]||'',2)});if(p!==null)s+=line(A.X(p),A.Y(A.y[0]),A.X(p),A.Y(A.y[1]),'#fff',1.4,' stroke-dasharray="4 5"');
  const E=[];L.forEach(l=>{const y=f(l[1])(p),on=!l[4]&&Math.abs(y-best)<1e-9;s+=punto(A.X(p),A.Y(y),on?8:5.5,l[2],' stroke="'+(on?'#fff':'#000')+'" stroke-width="2"')});
  L.forEach(l=>{if(l[4]){const k=l[5];s+=lbl(A.X(k),A.Y(f(l[1])(k))-9,l[0],l[2],{s:14.5,w:700});return}const k=l[5]===undefined?1:l[5];E.push([A.X(k)+(k>.5?8:-8),A.Y(f(l[1])(k))+5,l[0],l[2],k>.5?'start':'end'])});E.sort((a,b)=>a[1]-b[1]);for(let i=1;i<E.length;i++)if(E[i][4]===E[i-1][4]&&E[i][1]-E[i-1][1]<17)E[i][1]=E[i-1][1]+17;E.forEach(e=>{s+=lbl(e[0],e[1],e[2],e[3],{s:15,w:700,a:e[4]})});return s}
/* barre orizzontali: B=[[nome,valore,colore,segno in più]] su scala 0..max (o min..max) */
function barre(B,o){o=o||{};const W=o.W||340,l=o.l||70,h=o.h||30,g=o.g||12,mn=o.min||0,mx=o.max,X=v=>l+(clamp(v,mn,mx)-mn)/(mx-mn)*(W-l-64);let s='';B.forEach((b,i)=>{const y=4+i*(h+g),z=X(Math.max(0,mn)),x=X(b[1]);s+=tx(l-10,y+h/2+5.5,b[0],{s:15,f:b[2],a:'end',w:600})+rect(l,y,W-l-64,h,'#12171b',null,' rx="6"')+rect(Math.min(z,x).toFixed(1),y,Math.max(1.5,Math.abs(x-z)).toFixed(1),h,b[2],null,' rx="6" fill-opacity="'+(b[4]?1:.72)+'"')+tx(W-56,y+h/2+5.5,b[3]||nm(Math.round(b[1]*1000)/1000),{s:String(b[3]||'').length>6?14:15.5,f:'#fff',a:'start',w:600})});return {s,W,H:4+B.length*(h+g)}}
/* gioco a caselle da toccare: segna i payoff massimi e gli equilibri. o: U, rows, cols, id e testo della missione, n1 n2, cw rh, dopo (testo a fine), senza = non segna le migliori risposte finché non si tocca */
function trovaNash(host,o){const {b1,b2}=migliori(o.U),NE=[];o.U.forEach((r,i)=>r.forEach((_,j)=>{if(b1[i][j]&&b2[i][j])NE.push(i+','+j)}));const presi=new Set(),visti=new Set();let sel=null;const probe=mat({rows:o.rows,cols:o.cols,cells:o.U,cw:o.cw,rh:o.rh,lw:o.lw,n1:o.n1,n2:o.n2}),svg=tela(probe.W,probe.H,o.label||'Matrice del gioco: tocca una casella per sapere se qualcuno vorrebbe spostarsi',o.maxw||Math.min(34,probe.W/16+4)+'rem'),u=out();host.append(svg,u);const m=o.id?missione(host,o.id,o.testo):()=>{};
  const freccie=()=>{if(!sel)return '';const [i,j]=sel;let s='',P=probe,g='';if(!b1[i][j]){const k=o.U.map((r,a)=>[r[j][0],a]).sort((a,b)=>b[0]-a[0])[0][1];s+=freccia(P.cx(j)-P.cw/2+9,P.cy(i),P.cx(j)-P.cw/2+9,P.cy(k),{c:P1C,w:4,r1:4,r2:6,h:13})}if(!b2[i][j]){const k=o.U[i].map((c,a)=>[c[1],a]).sort((a,b)=>b[0]-a[0])[0][1];s+=freccia(P.cx(j),P.cy(i)+P.rh/2-7,P.cx(k),P.cy(i)+P.rh/2-7,{c:P2C,w:4,r1:14,r2:14,h:13})}return s};
  const draw=user=>{svg.innerHTML=mat({rows:o.rows,cols:o.cols,cells:o.U,cw:o.cw,rh:o.rh,lw:o.lw,n1:o.n1,n2:o.n2,tt:'c',b1:(i,j)=>visti.has(i+','+j)&&b1[i][j],b2:(i,j)=>visti.has(i+','+j)&&b2[i][j],fill:(i,j)=>presi.has(i+','+j)?'#1d3a17':sel&&sel[0]===i&&sel[1]===j?'#1d252b':0,st:(i,j)=>presi.has(i+','+j)?GRN:sel&&sel[0]===i&&sel[1]===j?'#fff':0}).s+freccie();
    if(!sel)u.innerHTML=o.hint||'Tocca una casella: le frecce dicono chi vorrebbe spostarsi, e dove.';else{const [i,j]=sel,A=o.nome1||'il giocatore 1',B=o.nome2||'il giocatore 2',n='('+o.rows[i]+', '+o.cols[j]+')',mg=(w)=>w===0?o.rows.filter((_,k)=>b1[k][j]).join(' o '):o.cols.filter((_,k)=>b2[i][k]).join(' o ');
      u.innerHTML=b1[i][j]&&b2[i][j]?bene(n+': nessuno guadagna a spostarsi da solo')+'. È un equilibrio di Nash.'+(presi.size===NE.length?' '+(o.dopo||(NE.length===1?'È l\'unico.':'Li hai trovati tutti: '+NE.length+'.')):''):n+': '+[b1[i][j]?null:A+' passerebbe a '+mg(0),b2[i][j]?null:B+' passerebbe a '+mg(1)].filter(Boolean).join(', ')+'. '+male('Non è un equilibrio')+'.'}if(user)m(presi.size===NE.length)};
  toccabile(svg,t=>{sel=t.slice(1).split(',').map(Number);const k=sel.join(',');visti.add(k);if(NE.includes(k))presi.add(k);draw(true)});draw(false);return {NE,draw}}
/* eliminazione a giri: si tocca il nome di una riga o di una colonna per cancellarla; si può solo se è strettamente dominata in ciò che resta. o: U rows cols, id testo, fine(rows,cols) testo, n1 n2, cw */
function elimina(host,o){const U=o.U,n=U.length,m=U[0].length,A=pag(U,0),B=pag(U,1);let R=new Set([...Array(n).keys()]),C=new Set([...Array(m).keys()]),sto=[],msg='';const probe=mat({rows:o.rows,cols:o.cols,cells:U,cw:o.cw,rh:o.rh,lw:o.lw,n1:o.n1,n2:o.n2}),svg=tela(probe.W,probe.H,'Matrice: tocca il nome di una riga o di una colonna per eliminarla',o.maxw||Math.min(34,probe.W/16+4)+'rem'),u=out(),rs=btn('Ricomincia');host.append(svg,riga(rs),u);const ms=o.id?missione(host,o.id,o.testo):()=>{};
  const fermo=()=>{const r=[...R],c=[...C];return !r.some(i=>dominata(A,i,r,c))&&!c.some(j=>dominata(B,j,c,r))};
  const draw=user=>{if(!svg.isConnected&&user)return;svg.innerHTML=mat({rows:o.rows,cols:o.cols,cells:U,cw:o.cw,rh:o.rh,lw:o.lw,n1:o.n1,n2:o.n2,tr:'r',tc:'c',offr:i=>!R.has(i),offc:j=>!C.has(j),fill:(i,j)=>sto.length&&fermo()&&R.has(i)&&C.has(j)?'#1d3a17':0}).s;const f=sto.length&&fermo();u.innerHTML=(msg||o.hint||'Tocca il nome di una riga o di una colonna che nessun giocatore razionale userebbe.')+(f?' '+(o.fine||'Non resta altro da eliminare.'):'');if(user)ms(f)};
  toccabile(svg,t=>{const k=+t.slice(1),r=[...R],c=[...C];if(t[0]==='r'){if(!R.has(k))return;const w=r.length>1&&dominata(A,k,r,c);if(w){R.delete(k);sto.push(t);msg='<b>'+o.rows[k]+'</b> '+bene('eliminata')+': '+mista(w,o.rows)+(w.length>1?' danno':' dà')+' di più contro ogni colonna rimasta.'+(o.nota?' '+(o.nota(sto.length)||''):'');if(o.on)o.on(true)}else{const q=sostiene(A,k,r,c);msg='<b>'+o.rows[k]+'</b> '+male('resta')+': è una miglior risposta se il giocatore 2 gioca '+(q?mista(q,o.cols):'')+'.';if(o.on)o.on(false)}}
    else{if(!C.has(k))return;const w=c.length>1&&dominata(B,k,c,r);if(w){C.delete(k);sto.push(t);msg='<b>'+o.cols[k]+'</b> '+bene('eliminata')+': '+mista(w,o.cols)+(w.length>1?' danno':' dà')+' di più al giocatore 2 contro ogni riga rimasta.'+(o.nota?' '+(o.nota(sto.length)||''):'');if(o.on)o.on(true)}else{const q=sostiene(B,k,c,r);msg='<b>'+o.cols[k]+'</b> '+male('resta')+': è una miglior risposta se il giocatore 1 gioca '+(q?mista(q,o.rows):'')+'.';if(o.on)o.on(false)}}draw(true)});
  rs.onclick=()=>{R=new Set([...Array(n).keys()]);C=new Set([...Array(m).keys()]);sto=[];msg='';draw(true)};draw(false);return {draw}}
/* equilibri misti di un gioco 2 x 2: due cursori (p = probabilità della prima riga, q = della prima colonna), le due curve di miglior risposta nel quadrato e la voglia di spostarsi di ciascuno.
   o: G, rows, cols, p, q, id, testo, cond(p,q) per la missione; .carica(G,rows,cols) cambia gioco */
function quadrato(host,o){const W=330,H=320,A=assi({W,H,x:[0,1],y:[0,1],l:46,r:16,t:14,b:46}),mt=tela(230,140,'Matrice del gioco','15rem'),sv=tela(W,H,'Curve di miglior risposta: in orizzontale p, in verticale q','22rem'),u=out();let G=o.G,R=o.rows,C=o.cols,p=o.p,q=o.q;const D=12,mo=v=>fraz(Math.round(v*D)/D);
  const c1=cur('p, prob. della prima riga',0,1,1/D,p,v=>{p=Math.round(v*D)/D;draw(true)},mo),c2=cur('q, prob. della prima colonna',0,1,1/D,q,v=>{q=Math.round(v*D)/D;draw(true)},mo);affianca(host,[mt,c1,c2],sv);host.append(u);const m=o.id?missione(host,o.id,o.testo):()=>{};
  const d1=x=>x*(G[0][0][0]-G[1][0][0])+(1-x)*(G[0][1][0]-G[1][1][0]),d2=x=>x*(G[0][0][1]-G[0][1][1])+(1-x)*(G[1][0][1]-G[1][1][1]);
  const curva=(f,sc)=>{const a=f(0),b=f(1),P=[],T=a*b<0?a/(a-b):null,lv=z=>z>1e-9?1:z<-1e-9?0:.5;if(T===null)return [[0,lv(a+b)],[1,lv(a+b)]].map(sc);return [[0,lv(a)],[T,lv(a)],[T,lv(b)],[1,lv(b)]].map(sc)};
  const draw=user=>{const M=mat({rows:R,cols:C,cells:G,n1:'1',n2:'giocatore 2',lw:o.lw});mt.setAttribute('viewBox','0 0 '+M.W+' '+M.H);mt.innerHTML=M.s;let s=A.base([[0,'0'],[.5,'1/2'],[1,'1']],[[0,'0'],[.5,'1/2'],[1,'1']],'p, prob. che 1 giochi '+R[0],'q, prob. che 2 giochi '+C[0]);s+=A.poli(curva(d1,([x,y])=>[y,x]),P1C,5)+A.poli(curva(d2,([x,y])=>[x,y]),P2C,3.4);
    const a=d1(q),b=d2(p),px=a>1e-9?1:a<-1e-9?0:p,qy=b>1e-9?1:b<-1e-9?0:q;if(Math.abs(px-p)>.04)s+=freccia(A.X(p),A.Y(q),A.X(p+(px-p)*Math.min(1,.3/Math.abs(px-p))),A.Y(q),{c:P1C,w:4,r1:9,h:12});if(Math.abs(qy-q)>.04)s+=freccia(A.X(p),A.Y(q),A.X(p),A.Y(q+(qy-q)*Math.min(1,.3/Math.abs(qy-q))),{c:P2C,w:4,r1:9,h:12});s+=punto(A.X(p),A.Y(q),8,YEL,' stroke="#000" stroke-width="2"');sv.innerHTML=s;
    const e=(w)=>p*q*G[0][0][w]+p*(1-q)*G[0][1][w]+(1-p)*q*G[1][0][w]+(1-p)*(1-q)*G[1][1][w],ne=Math.abs(px-p)<1e-9&&Math.abs(qy-q)<1e-9,T=[a>1e-9?R[0]:a<-1e-9?R[1]:null,b>1e-9?C[0]:b<-1e-9?C[1]:null];
    u.innerHTML=(T[0]?'A 1 conviene <b>'+T[0]+'</b>':'1 è indifferente')+', '+(T[1]?'a 2 conviene <b>'+T[1]+'</b>':'2 è indifferente')+'. '+(ne?bene('Nessuno guadagna a cambiare: è un equilibrio')+', con payoff '+fraz(Math.round(e(0)*1e6)/1e6)+' e '+fraz(Math.round(e(1)*1e6)/1e6)+'.':male('Qualcuno vuole cambiare')+'.');if(user)m(o.cond?o.cond(p,q,ne,G):ne)};
  draw(false);return {draw,carica(g,r,c,pp,qq){G=g;R=r;C=c;p=pp;q=qq;c1.set(p);c2.set(q);draw(false)}}}
/* trova gli equilibri puri: si toccano le caselle e si verifica; o.G = elenco di giochi {U,rows,cols}, win() quando sono giusti tutti di fila */
function cacciaNash(h,o){const t=el('div','pick'),box=el('div'),ok=pieno('Verifica'),nx=pieno('Avanti'),u=out();box.style.cssText='width:100%;display:flex;justify-content:center';h.append(t,box,riga(ok,nx),u);let k=0,sel,fatto,ko=false;
  const NEQ=U=>{const {b1,b2}=migliori(U),L=[];U.forEach((r,i)=>r.forEach((_,j)=>{if(b1[i][j]&&b2[i][j])L.push(i+','+j)}));return {L,b1,b2}};
  const carica=()=>{const g=o.G[k],P=mat({rows:g.rows,cols:g.cols,cells:g.U,cw:g.cw,rh:g.rh,lw:g.lw});box.innerHTML='';const svg=tela(P.W,P.H,'Tocca le caselle che sono equilibri di Nash',Math.min(34,P.W/16+4)+'rem');box.append(svg);sel=new Set();fatto=false;const E=NEQ(g.U);
    const draw=()=>{svg.innerHTML=mat({rows:g.rows,cols:g.cols,cells:g.U,cw:g.cw,rh:g.rh,lw:g.lw,tt:'c',b1:(i,j)=>fatto&&E.b1[i][j],b2:(i,j)=>fatto&&E.b2[i][j],fill:(i,j)=>{const q=i+','+j;return fatto&&E.L.includes(q)?'#1d3a17':sel.has(q)?(fatto?'#3a1916':'#3a3a10'):0},st:(i,j)=>sel.has(i+','+j)?YEL:0}).s;t.textContent='Gioco '+(k+1)+' di '+o.G.length;ok.hidden=fatto;nx.hidden=!fatto};
    toccabile(svg,x=>{if(fatto)return;const q=x.slice(1);if(sel.has(q))sel.delete(q);else sel.add(q);draw()});u.innerHTML='Tocca tutti gli equilibri puri, poi verifica. Se non ce n\'è nessuno, verifica senza toccare niente.';
    ok.onclick=()=>{fatto=true;const giusto=sel.size===E.L.length&&E.L.every(q=>sel.has(q)),nomi=E.L.map(q=>{const [i,j]=q.split(',');return '('+g.rows[i]+', '+g.cols[j]+')'});if(!giusto)ko=true;u.innerHTML=(giusto?bene('Giusto'):male('No'))+'. '+(nomi.length?(nomi.length===1?'L\'equilibrio è ':'Gli equilibri sono ')+nomi.join(', ')+'.':'Non ci sono equilibri puri.')+(ko&&!giusto?' Si ricomincia dal primo gioco.':'');nx.textContent=ko?'Ricomincia':k===o.G.length-1?'Gioca ancora':'Avanti';draw();if(giusto&&!ko&&k===o.G.length-1)o.win()};draw()};
  nx.onclick=()=>{if(ko||k===o.G.length-1){k=0;ko=false}else k++;carica()};carica()}
/* induzione a ritroso: si toccano i rami a partire dal fondo. o: N E W H (come alb), id testo della missione, fine(valori) testo finale, nomi {nodo:testo}, ps */
function ritroso(host,o){const {N,E}=o,figli=u=>E.filter(e=>e[0]===u).map(e=>e[1]),nome=(u,v)=>E.find(e=>e[0]===u&&e[1]===v)[2],chi=u=>+N[u].p[0]-1,CP=[P1C,P2C,GRN],radice=o.radice||E[0][0];let ch={},msg='',err=0;const svg=tela(o.W,o.H,o.label||'Albero di gioco: tocca i rami partendo dal fondo',o.maxw||'34rem'),u=out(),rs=btn('Ricomincia');host.append(svg,riga(rs),u);const m=o.id?missione(host,o.id,o.testo):()=>{};
  const val=v=>N[v].pay?N[v].pay:ch[v]?val(ch[v]):null,via=()=>{const P=[radice];let v=radice;while(ch[v]){v=ch[v];P.push(v)}return P};
  const draw=user=>{const f=!!ch[radice],P=f?via():[];svg.innerHTML=alb(N,E,{te:'',ps:o.ps,fs:o.fs,on:(a,b)=>ch[a]===b?(P.includes(a)&&P.includes(b)?YEL:CP[chi(a)]):null,off:(a,b)=>ch[a]&&ch[a]!==b,offn:id=>{const q=E.find(e=>e[1]===id);return q&&ch[q[0]]&&ch[q[0]]!==id},nodo:id=>!N[id].pay&&!ch[id]&&figli(id).every(v=>val(v))?{f:YEL,c:'#fff'}:{},extra:Object.keys(ch).map(k=>N[k].nv?'':lbl(N[k].x+(N[k].vx||0),N[k].y+(N[k].vy||26),'('+val(k).map(nm).join(', ')+')','#cfd8dc',{s:13.5})).join('')});
    u.innerHTML=msg||(o.hint||'I nodi gialli sono pronti: tocca il ramo che conviene a chi decide lì.');if(user)m(f)};
  toccabile(svg,t=>{const [a,b]=t.split('>');if(ch[a])return;const F=figli(a),w=chi(a);if(!F.every(v=>val(v))){msg='Prima bisogna sapere che cosa succede dopo: comincia dai nodi gialli.';draw(true);return}const best=Math.max(...F.map(v=>val(v)[w])),mio=val(b)[w];if(mio>=best-1e-9){ch[a]=b;msg='Il giocatore '+(w+1)+' sceglie <b>'+nome(a,b)+'</b>: '+nm(mio)+' '+(F.length>1?'invece di '+F.filter(v=>v!==b).map(v=>nm(val(v)[w])).join(' o '):'')+'.'+(ch[radice]?' '+bene('Finito')+'. '+(o.fine||''):'')}else{err++;msg='Con '+nome(a,b)+' il giocatore '+(w+1)+' prenderebbe '+nm(mio)+', ma può avere '+nm(best)+'.'}if(o.on)o.on({a,b,ok:mio>=best-1e-9,fine:!!ch[radice],err});draw(true)});
  rs.onclick=()=>{ch={};msg='';err=0;draw(false)};draw(false);return {draw,get ch(){return ch}}}
return {tela,bene,male,cod,num,kol,riga,neg,f1,f2,f3,cur,scelta,pieno,punto,seme,rN,mescola,calmo,moto,corsa,passi,freccia,nodo,tab,assi,affianca,sfida,smista,esc,rect,line,lbl,sld,nm,mat,migliori,alb,coloreG,pag,dominata,sostiene,fraz,mista,triangolo,rette,barre,trovaNash,elimina,quadrato,cacciaNash,ritroso};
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
  return ()=>{star.textContent='★';try{localStorage.setItem(key,'1')}catch(e){}festaStella(host)};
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
      ?(cmp===0?'<span class="ok">Ecco il punto di indifferenza:</span> '+K('\\alf = \\vv(b) = 0{,}6')+'.':cmp<0?'La miscela è ancora peggio di '+K('[b]')+': alza il peso.':'La miscela è già meglio di '+K('[b]')+': abbassa il peso.')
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
    s+=Math.abs(x-y)<3?tick((x+y)/2,'x, y'):tick(x,'x')+tick(y,'y');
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
 {q:'Nel secondo riquadro della figura, quando il prezzo del bene 2 scende da '+K('\\pd\'')+' a '+K('\\pd\'\'')+' la quantità comprata del bene 2 passa da 5 a 4. In quel tratto il bene 2 è…',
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


/* Mock del primo parziale: le cinque domande, una alla volta, con risposta modello in inglese e voto che ci si dà da soli */
INIT[110]=function(){
  const Q=[
    {n:'1',p:15,t:'Definizioni',l:'1, 2, 4',d:['Definisci: relazione di preferenza su un insieme di alternative X.','Definisci: funzione di scelta razionalizzabile.','Definisci: coefficiente di avversione assoluta al rischio di Arrow-Pratt.'],
      r:['A preference relation on \\(X\\) is a binary relation \\(\\succsim\\) on \\(X\\) that is <strong>complete</strong> (for all \\(x, y \\in X\\), \\(x \\succsim y\\) or \\(y \\succsim x\\)) and <strong>transitive</strong> (if \\(x \\succsim y\\) and \\(y \\succsim z\\), then \\(x \\succsim z\\)).',
         'A choice function \\(c\\) picks an element \\(c(A) \\in A\\) from every nonempty \\(A \\subseteq X\\). It is rationalizable if there is a preference relation \\(\\succsim\\) on \\(X\\) such that, for every \\(A\\), \\(c(A)\\) is <strong>the</strong> best alternative in \\(A\\): \\(c(A) \\succ y\\) for every other \\(y \\in A\\).',
         'Given a twice differentiable Bernoulli function \\(v\\) with \\(v\' \\gt 0\\), the coefficient at \\(z\\) is \\(r_A(z) = -v\'\'(z)/v\'(z)\\).']},
    {n:'2',p:15,t:'Vero, falso o incerto',l:'8',d:['u è continua e rappresenta preferenze monotone su due beni. «L\'utilità indiretta \\(v((p_1, p_2), w)\\) è strettamente crescente in \\(p_1\\).»','«La domanda hicksiana non ha utilità in eccesso: \\(u(h(p, \\bar u)) = \\bar u\\).»'],
      r:['<strong>False.</strong> If \\(p_1\\) rises, every bundle that is still affordable was affordable before, so the maximum utility cannot rise: \\(v\\) is non-increasing in \\(p_1\\). Example: \\(u = x_1x_2\\) gives \\(v = w^2/(4p_1p_2)\\), which falls. With \\(u = x_2\\) it does not even change.',
         '<strong>True</strong> for \\(\\bar u \\gt u(0)\\). Suppose \\(x\\) is optimal and \\(u(x) \\gt \\bar u\\). Then \\(x \\neq 0\\). By continuity \\(u(\\alpha x) \\ge \\bar u\\) for \\(\\alpha \\lt 1\\) close to 1, but \\(\\alpha x\\) is cheaper: a contradiction.']},
    {n:'3',p:20,t:'Giungla',l:'9',d:['Il testo dà la prova che ogni giungla ha un solo equilibrio. Quali passaggi non valgono più, senza l\'ipotesi di preferenze strette?','Mostra che, se qualcuno è indifferente fra due case, gli equilibri possono essere più di uno.'],
      r:['The last two. Equilibrium only says that a stronger individual finds his own house <strong>at least as good</strong> as that of a weaker one: \\(a(i^*) \\succsim b(i^*)\\) and \\(b(i^*) \\succsim a(i^*)\\). With strict preferences these become strict and incompatible; without them, \\(i^*\\) is simply indifferent and there is no contradiction.',
         'Two individuals, \\(1 \\triangleright 2\\), two houses \\(x, y\\), and 1 is indifferent. Both \\((x, y)\\) and \\((y, x)\\) are equilibria: 1 never strictly prefers the house of 2, and 2 is weaker, so he cannot take the house of 1.']},
    {n:'4',p:20,t:'Rischio',l:'4',d:['Ricchezza w; con probabilità p perdi D. Paghi x per un\'assicurazione che ti rende λx se c\'è l\'incidente. Se λ = 1/p, mostra che chi è avverso al rischio sceglie x = pD.','Ora pλ < 1. Mostra che chi è strettamente avverso al rischio, con utilità attesa, si assicura solo in parte: λx < D.'],
      r:['Expected wealth is \\((1-p)(w-x) + p(w-x-D+x/p) = w - pD\\) for every \\(x\\). With \\(x = pD\\) the refund is \\(D\\), so wealth is \\(w - pD\\) for sure. A risk-averse individual finds the expected value for sure at least as good as every lottery with that expected value: \\(x = pD\\) is optimal.',
         'Let \\(U(x) = (1-p)v(w-x) + p\\,v(w-x-D+\\lambda x)\\). At full insurance, \\(x = D/\\lambda\\), wealth is the same in both states and \\(U\'(D/\\lambda) = (p\\lambda - 1)\\,v\'(w - D/\\lambda) \\lt 0\\). Since \\(v\\) is strictly concave, so is \\(U\\): \\(U\' \\lt 0\\) for every \\(x \\ge D/\\lambda\\). Hence \\(x^* \\lt D/\\lambda\\).']},
    {n:'5',p:20,t:'Equilibrio concorrenziale',l:'10',d:['Due persone, \\(u_A = x_1x_2\\) con dotazione (2, 3) e \\(u_B = x_1^2x_2\\) con dotazione (5, 4). Prezzi \\((p_1, 1)\\). Domanda di A? E di B?','Qual è l\'equilibrio concorrenziale? È Pareto ottimale?'],
      r:['A spends half of the income \\(2p_1+3\\) on each good: \\(\\big(\\frac{2p_1+3}{2p_1}, \\frac{2p_1+3}{2}\\big)\\). B spends two thirds of \\(5p_1+4\\) on good 1: \\(\\big(\\frac{2(5p_1+4)}{3p_1}, \\frac{5p_1+4}{3}\\big)\\).',
         'Good 1 clears when the two demands add up to 7: \\(p_1 = 25/16\\), \\(p_2 = 1\\), A gets \\((1.96, 3.0625)\\), B gets \\((5.04, 3.9375)\\). Check: good 2 adds up to 7. It is Pareto optimal by the first welfare theorem (preferences are monotone); both marginal rates of substitution equal \\(25/16\\).']}];
  const h=$('#mock110'),KEY='micro|mock1',nav=el('div','mkn'),card=el('div','mk'),o=out(),pv=btn('‹'),nx=btn('›'),ok=btn('Confronta'),cr=btn('Avvia 90 minuti'),re=btn('Ricomincia'),riga=(...b)=>{const d=el('div','ctl');d.append(...b);return d};let S={},i=0,tm=null,fine=0;
  pv.setAttribute('aria-label','Domanda precedente');nx.setAttribute('aria-label','Domanda successiva');
  try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
  const scrivi=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},nb=Q.map((q,k)=>{const b=btn(q.n);b.onclick=()=>{i=k;mostra()};b.setAttribute('aria-label','Domanda '+q.n);nav.append(b);return b});
  h.append(nav,card,riga(pv,ok,nx),riga(cr,re),o);
  const orologio=()=>{const s=Math.max(0,Math.round((fine-Date.now())/1000));cr.textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' · ferma':'Tempo scaduto';if(!s){clearInterval(tm);tm=null}};
  cr.onclick=()=>{if(tm){clearInterval(tm);tm=null;cr.textContent='Avvia 90 minuti';return}fine=Date.now()+54e5;tm=setInterval(orologio,1000);orologio()};
  pv.onclick=()=>{i=(i+4)%5;mostra()};nx.onclick=()=>{i=(i+1)%5;mostra()};re.onclick=()=>{S={};scrivi();i=0;mostra()};ok.onclick=()=>{S[i]=S[i]||{v:null};scrivi();mostra()};
  function stato(){let p=0,n=0;Q.forEach((q,k)=>{const s=S[k];nb[k].classList.remove('pi','me','ze');nb[k].setAttribute('aria-pressed',k===i);if(s&&s.v!=null){n++;p+=s.v;nb[k].classList.add(s.v>=q.p*.8?'pi':s.v>=q.p*.4?'me':'ze')}});o.innerHTML=n?'Finora '+String(p).replace('.',',')+' punti su '+Q.filter((q,k)=>S[k]&&S[k].v!=null).reduce((a,q)=>a+q.p,0)+'. Domande fatte: '+n+' su 5.':'Scegli una domanda, rispondi su un foglio, poi confronta.'}
  function mostra(){const q=Q[i],s=S[i];card.innerHTML='';card.append(el('p','et','Domanda '+q.n+' · '+q.t+' · '+q.p+' punti · lezion'+(/,/.test(q.l)?'i ':'e ')+q.l));
    q.d.forEach((t,k)=>{card.append(el('p','','<strong>'+'abc'[k]+'.</strong> '+t));if(s)card.append(el('p','so',q.r[k]))});ok.hidden=!!s;
    if(s){card.append(el('p','no','Quanti punti ti dai?'));const m=[0,.25,.5,.75,1].map(f=>Math.round(q.p*f)),bs=m.map(v=>{const b=btn(String(v));b.onclick=()=>{S[i].v=v;scrivi();bs.forEach(y=>y.setAttribute('aria-pressed',y===b));stato()};b.setAttribute('aria-pressed',s.v===v);return b});card.append(riga(...bs))}
    else card.append(el('p','no','Scrivi la risposta in inglese su un foglio, poi premi «Confronta».'));renderMath(card);stato()}
  mostra();
};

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


(function(){
const {tela,bene,male,riga,cur,scelta,pieno,seme,mescola,freccia,assi,affianca,sfida,rect,line,lbl,nm,mat,migliori,pag,dominata,sostiene,fraz,mista,triangolo,rette,barre,trovaNash}=GI;
const Ga=[[[2,3],[5,0]],[[1,0],[4,3]]],Gb=[[[8,3],[0,4],[4,4]],[[4,2],[1,5],[5,3]],[[3,7],[0,1],[2,0]]],Gc=[[[4,1],[0,2]],[[0,0],[4,0]],[[1,3],[1,2]]],
  PD=[[[2,2],[0,3]],[[3,0],[1,1]]],Gbr=[[[2,6],[0,4],[4,4]],[[3,3],[0,0],[1,5]],[[1,1],[3,5],[2,3]]];
STELLE[13]=['dom','coppie','mista','pareto','briU','topolino','retta','zeta','sfida|micro|dominate'];
INIT[13]=function(){
/* gioco (a): si gioca qualche partita, e si conta che cosa avrebbe dato l'altra riga */
(function(){const h=$('#dom13');let sel=null,n=0,io=0,al=0;const r=seme(1307),svg=tela(230,138,'Gioco a: righe U e D, colonne L e R. Tocca una riga per giocare','16rem'),bar=tela(420,88,'Totale con le righe scelte e con le altre','26rem'),u=out(),rs=btn('Ricomincia');affianca(h,[svg,riga(rs)],bar);h.append(u);const m=missione(h,'dom','Gioca almeno sei partite senza usare mai la riga dominata.');let D=0;
  const draw=(j,user)=>{const M=mat({rows:['U','D'],cols:['L','R'],cells:Ga,tr:'r',pr:i=>sel===i,fill:(i,k)=>sel===i&&k===j?'#24313a':0,st:(i,k)=>sel===i&&k===j?YEL:0});svg.setAttribute('viewBox','0 0 '+M.W+' '+M.H);svg.innerHTML=M.s;const B=barre([['tu',io,PINK],['altra riga',al,'#7d8a91']],{max:Math.max(20,io,al),l:84});bar.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bar.innerHTML=B.s;
    u.innerHTML=n===0?'Tocca U o D per giocare una partita.':'Partita '+n+': tu '+'UD'[sel]+', l\'altro '+'LR'[j]+'. Prendi <b>'+Ga[sel][j][0]+'</b>; con '+'DU'[sel]+' avresti preso '+Ga[1-sel][j][0]+', '+(sel===0?bene('uno in meno'):male('uno in più'))+'.';if(user)m(n>=6&&D===0)};
  toccabile(svg,t=>{sel=+t.slice(1);const j=r()<.5?0:1;n++;io+=Ga[sel][j][0];al+=Ga[1-sel][j][0];if(sel===1)D++;draw(j,true)});rs.onclick=()=>{sel=null;n=io=al=D=0;draw(-1,false)};draw(-1,false)})();
/* gioco (b): due righe a confronto */
(function(){const h=$('#coppie13'),svg=tela(330,218,'Gioco b: tocca due righe per confrontarle','27rem'),u=out();h.append(el('div','pick','Tocca prima la riga sospetta, poi la rivale'),svg,u);const m=missione(h,'coppie','Trova la riga dominata e la rivale che la domina.');let A=null,B=null;
  const draw=user=>{const P=mat({rows:['U','M','D'],cols:['L','C','R'],cells:Gb,tr:'r',pr:i=>i===A||i===B,fill:i=>i===A?'#2a1d28':i===B?'#1b2730':0}),X=A!==null&&B!==null;let s=P.s,w=0;if(X)for(let j=0;j<3;j++){const d=Gb[B][j][0]-Gb[A][j][0];if(d>0)w++;s+=freccia(P.cx(j)-32,P.cy(A),P.cx(j)-32,P.cy(B),{c:d>0?GRN:d<0?RED:'#999',w:3.6,r1:15,r2:15,h:12})+lbl(P.cx(j)-32+(1?-1:0),(P.cy(A)+P.cy(B))/2+5,(d>0?'+':'')+nm(d),d>0?GRN:d<0?RED:'#ccc',{s:14.5,w:700})}
    svg.setAttribute('viewBox','0 0 '+P.W+' '+P.H);svg.innerHTML=s;const n='UMD';u.innerHTML=A===null?'Nessuna riga scelta.':B===null?'Riga sospetta: <b>'+n[A]+'</b>. Ora tocca la rivale.':w===3?bene(n[B]+' batte '+n[A]+' in tutte e tre le colonne')+': '+n[A]+' è dominata.':n[B]+' dà di più di '+n[A]+' in '+w+(w===1?' colonna':' colonne')+' su 3: '+male('non la domina')+'.';if(user)m(X&&w===3)};
  toccabile(svg,t=>{const k=+t.slice(1);if(A===null||B!==null){A=k;B=null}else if(k!==A)B=k;draw(true)});draw(false)})();
/* gioco (c): mescolare U e M */
(function(){const h=$('#misto13'),svg=tela(340,96,'Payoff atteso della mescolanza contro L e contro R, con la linea di D','30rem'),mt=tela(230,186,'Gioco c','14rem'),u=out();const M=mat({rows:['U','M','D'],cols:['L','R'],cells:Gc});mt.setAttribute('viewBox','0 0 '+M.W+' '+M.H);mt.innerHTML=M.s;let p=.9;
  const c=cur('p, probabilità di U',0,1,.05,p,v=>{p=v;draw(true)},v=>nm(v));affianca(h,mt,[svg,c]);h.append(u);const m=missione(h,'mista','Trova la mescolanza che dà lo stesso payoff atteso contro L e contro R.');
  const draw=user=>{const a=4*p,b=4*(1-p),B=barre([['contro L',a,TEAL,nm(Math.round(a*100)/100)],['contro R',b,TEAL,nm(Math.round(b*100)/100)]],{max:4,l:82}),x=82+1/4*(340-82-64);svg.setAttribute('viewBox','0 0 '+B.W+' '+(B.H+14));svg.innerHTML=B.s+line(x,0,x,B.H-6,PINK,2.6,' stroke-dasharray="6 5"')+lbl(x,B.H+9,'D = 1',PINK,{s:13.5,w:600});
    const w=Math.min(a,b)>1+1e-9;u.innerHTML='U con probabilità '+nm(p)+', M con '+nm(Math.round((1-p)*100)/100)+': '+(w?bene('meglio di D in entrambi i casi')+', quindi D è dominata.':(a<=1+1e-9?'contro L':'contro R')+' non dà più di 1, '+male('non basta')+'.');if(user)m(Math.abs(p-.5)<1e-9)};draw(false)})();
/* dilemma del prigioniero: matrice e piano dei payoff */
(function(){const h=$('#pd13'),R=['C','D'],svg=tela(230,140,'Dilemma del prigioniero: tocca una casella','18rem'),pl=tela(300,270,'I quattro esiti nel piano dei payoff','19rem'),u=out(),A=assi({W:300,H:270,x:[-.4,3.6],y:[-.4,3.6],l:44,r:12,t:12,b:44}),{b1,b2}=migliori(PD);affianca(h,svg,pl);h.append(u);const m=missione(h,'pareto','Tocca l\'unico profilo inefficiente.');let s=[0,0];
  const draw=user=>{const [i,j]=s,U=PD[i][j],P=mat({rows:R,cols:R,cells:PD,tt:'c',n1:'1',n2:'giocatore 2',fill:(a,b)=>a===i&&b===j?'#24313a':0,st:(a,b)=>a===i&&b===j?YEL:0});let f='';if(!b1[i][j])f+=freccia(P.cx(j)-34,P.cy(i),P.cx(j)-34,P.cy(1-i),{c:P1C,w:4,r1:4,r2:6,h:13});if(!b2[i][j])f+=freccia(P.cx(j),P.cy(i)+17,P.cx(1-j),P.cy(i)+17,{c:P2C,w:4,r1:14,r2:14,h:13});svg.setAttribute('viewBox','0 0 '+P.W+' '+P.H);svg.innerHTML=P.s+f;
    let q=A.base([0,1,2,3],[0,1,2,3],'payoff del giocatore 1','payoff del giocatore 2')+rect(A.X(U[0]).toFixed(1),A.Y(3.6),(A.X(3.6)-A.X(U[0])).toFixed(1),(A.Y(U[1])-A.Y(3.6)).toFixed(1),GRN,null,' fill-opacity=".2"');const dm=[];PD.forEach((r,a)=>r.forEach((c,b)=>{const me=a===i&&b===j,dom=!me&&c[0]>=U[0]&&c[1]>=U[1];if(dom)dm.push('('+R[a]+', '+R[b]+')');q+=GI.punto(A.X(c[0]),A.Y(c[1]),me?9:7,me?YEL:dom?GRN:'#9aa3a9',' stroke="#000" stroke-width="2"')+lbl(A.X(c[0])+(c[0]===3?-12:12),A.Y(c[1])-10,R[a]+R[b],me?YEL:dom?GRN:'#ddd',{s:14,w:600,a:c[0]===3?'end':'start'})}));pl.innerHTML=q;
    const v=[b1[i][j]?null:'il giocatore 1',b2[i][j]?null:'il giocatore 2'].filter(Boolean);u.innerHTML='('+R[i]+', '+R[j]+'): '+(v.length?(v.length===2?'tutti e due vorrebbero':v[0]+' vorrebbe')+' passare a D. ':'nessuno vuole spostarsi. ')+(dm.length?male('Inefficiente')+': '+dm.join(' e ')+' è meglio per tutti e due.':bene('Efficiente')+': ogni altro esito toglie qualcosa a qualcuno.');if(user)m(dm.length>0)};
  toccabile(svg,t=>{s=t.slice(1).split(',').map(Number);draw(true)});draw(false)})();
/* triangolo delle convinzioni */
(function(){const h=$('#br13'),N=['U','M','D'],C=[PINK,ORG,GRN],A=pag(Gbr,0),mt=tela(330,186,'Il gioco: righe U, M, D; colonne L, C, R','19rem'),M=mat({rows:N,cols:['L','C','R'],cells:Gbr,cw:78}),bv=tela(420,130,'Payoff atteso di ciascuna riga','24rem'),u=out(),a=el('div'),b=el('div');a.style.width='100%';mt.setAttribute('viewBox','0 0 '+M.W+' '+M.H);mt.innerHTML=M.s;const d=affianca(h,a,[mt,bv]);h.append(u);const m=missione(h,'briU','Trova una convinzione per cui conviene U.');let T;
  const on=(v,user)=>{const E=A.map(r=>r.reduce((s,x,j)=>s+x*v[j],0)),q=Math.max(...E),w=N.filter((_,i)=>E[i]>q-1e-9),B=barre(E.map((e,i)=>[N[i],e,C[i],nm(Math.round(e*100)/100),e>q-1e-9]),{max:4,l:40});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;u.innerHTML='Convinzione su (L, C, R): ('+v.map(fraz).join(', ')+'). '+(w.length===1?'Miglior risposta: <b>'+w[0]+'</b>.':'Miglior risposta: '+w.join(' e ')+', a pari merito.');if(user)m(w.length===1&&w[0]==='U')};
  a.style.cssText='width:100%;display:flex;justify-content:center';T=triangolo(a,{nomi:['L','C','R'],A,righe:N,col:C,v:[.2,.7,.1],on});const b1=btn('sicuro di L'),b2=btn('(1/3, 1/2, 1/6)');b1.onclick=()=>T.set([1,0,0],true);b2.onclick=()=>T.set([1/3,1/2,1/6],true);h.insertBefore(group('Oppure scegli una convinzione delle slide',[b1,b2]),u)})();
/* Topolino */
(function(){const h=$('#topo13'),G=[[[1,3],[0,0]],[[0,0],[3,1]]],mt=tela(230,140,'Il gioco: (1,3) in A A, (3,1) in B B','14rem'),M=mat({rows:['A','B'],cols:['A','B'],cells:G}),A=assi({W:380,H:240,x:[0,1],y:[0,3.2],l:44,r:34,b:44}),sv=tela(380,240,'Payoff atteso di A e di B al variare della convinzione','25rem'),u=out();mt.setAttribute('viewBox','0 0 '+M.W+' '+M.H);mt.innerHTML=M.s;let p=1;
  const c=cur('p, quanto credi in A',0,1,.05,p,v=>{p=v;draw(true)},v=>nm(v));affianca(h,mt,[sv,c]);h.append(u);const m=missione(h,'topolino','Trova la convinzione per cui A e B ti danno lo stesso.');
  const draw=user=>{sv.innerHTML=rette(A,[['A',[1,0],PINK],['B',[0,3],ORG,'',0,0]],p,{yt:[0,1,2,3],xl:'p, probabilità che l\'altro giochi A',yl:'payoff atteso',inv:1});const a=p,b=3*(1-p);u.innerHTML='A ti dà in media '+nm(Math.round(a*100)/100)+', B ti dà '+nm(Math.round(b*100)/100)+'. '+(Math.abs(a-b)<1e-9?bene('Sei indifferente')+'.':a>b?'Conviene <b>A</b>'+(p===1?': Topolino sbaglia.':'.'):'Conviene <b>B</b>.');if(user)m(Math.abs(a-b)<1e-9)};draw(false)})();
/* rette dei payoff attesi e mescolanza */
(function(){const h=$('#rette13'),G=[[[6,3],[0,1]],[[2,1],[5,0]],[[3,2],[3,1]]],mt=tela(230,186,'Il gioco','13rem'),M=mat({rows:['U','M','D'],cols:['L','R'],cells:G}),A=assi({W:400,H:270,x:[0,1],y:[0,6.4],l:40,r:36,b:44}),sv=tela(400,270,'Payoff attesi di U, M, D e della mescolanza','27rem'),u=out();mt.setAttribute('viewBox','0 0 '+M.W+' '+M.H);mt.innerHTML=M.s;let p=.4,q=.8;
  const c1=cur('p, probabilità di L',0,1,.05,p,v=>{p=v;draw(true)}),c2=cur('q, peso di U',0,1,.05,q,v=>{q=v;draw(true)});affianca(h,mt,[sv,c1,c2]);h.append(u);const m=missione(h,'retta','Trova un peso \\(q\\) per cui la linea gialla sta sopra D dappertutto.');
  const draw=user=>{const mx=[6*q+2*(1-q),5*(1-q)];sv.innerHTML=rette(A,[['U',[6,0],PINK],['M',[2,5],ORG,'',0,0],['D',[3,3],GRN],['mista',mx,YEL,' stroke-dasharray="7 5"',1,.62]],p,{yt:[0,1,2,3,4,5,6],xl:'p, probabilità che l\'altro giochi L',yl:'payoff atteso',inv:1});
    const E=[6*p,5-3*p,3],k=E.indexOf(Math.max(...E)),w=Math.min(...mx)>3+1e-9;u.innerHTML='Con p = '+nm(p)+' la scelta migliore è <b>'+'UMD'[k]+'</b>. La mescolanza dà '+nm(Math.round(mx[0]*100)/100)+' contro L e '+nm(Math.round(mx[1]*100)/100)+' contro R: '+(w?bene('sempre più di 3')+', domina D.':male('non basta')+', '+(mx[0]<=3+1e-9?'contro L':'contro R')+' non supera 3.');if(user)m(w)};draw(false)})();
/* esercizio 4 x 2 */
(function(){const h=$('#zeta13'),G=[[[2,4],[2,5]],[[2,0],[7,1]],[[6,5],[1,2]],[[5,6],[3,0]]],N=['W','X','Y','Z'],C=['#9aa3a9',PINK,ORG,GRN],mt=tela(230,230,'Il gioco con quattro righe','13rem'),M=mat({rows:N,cols:['L','R'],cells:G}),A=assi({W:400,H:270,x:[0,1],y:[0,7.6],l:40,r:36,b:44}),sv=tela(400,270,'Payoff attesi di W, X, Y, Z','27rem'),u=out();mt.setAttribute('viewBox','0 0 '+M.W+' '+M.H);mt.innerHTML=M.s;let p=.2;
  const c=cur('p, probabilità di L',0,1,.05,p,v=>{p=v;draw(true)});affianca(h,mt,[sv,c]);h.append(u);const m=missione(h,'zeta','Trova una convinzione per cui la miglior risposta è Z.');
  const draw=user=>{const L=G.map((r,i)=>[N[i],[r[0][0],r[1][0]],C[i],'',0,i===1?0:1]);sv.innerHTML=rette(A,L,p,{yt:[0,1,2,3,4,5,6,7],xl:'p, probabilità che l\'altro giochi L',yl:'payoff atteso',inv:1});const E=L.map(l=>p*l[1][0]+(1-p)*l[1][1]),q=Math.max(...E),w=N.filter((_,i)=>E[i]>q-1e-9);u.innerHTML='Contro ('+nm(p)+'; '+nm(Math.round((1-p)*100)/100)+'): '+N.map((n,i)=>n+' '+nm(Math.round(E[i]*100)/100)).join(', ')+'. Miglior risposta: <b>'+w.join(' e ')+'</b>.';if(user)m(w.includes('Z'))};draw(false)})();
/* il numero del gioco del 70 per cento, ripreso nella lezione 14 */
(function(){const h=$('#set13'),K7='micro|settanta';let v=50,g=null;try{g=localStorage.getItem(K7)}catch(e){}if(g!==null)v=+g;const u=out(),b=pieno('Consegna il numero'),c=cur('il tuo numero',0,100,1,v,x=>{v=x});h.append(c,riga(b),u);u.innerHTML=g!==null?'Hai consegnato <b>'+nm(v)+'</b>. Puoi ancora cambiarlo.':'Pensaci: la media dipende anche da quello che pensano gli altri.';
  b.onclick=()=>{try{localStorage.setItem(K7,String(v))}catch(e){}u.innerHTML='Consegnato: <b>'+nm(v)+'</b>.'+(v>70?' Però guarda: la media non può superare 100, quindi il 70% della media non supera mai 70. Un numero sopra 70 non è mai più vicino di 70.':'')}})();
};
/* sfida: riga dominata, da una pura, da una mista, o nessuna */
LAB[13]=function(){const h=$('#lab13');if(!h)return;const win=sfida(h,'dominate','cinque matrici di fila senza errori');
  const Q=[[[3,1],[5,2],[2,6]],[[6,0],[0,6],[2,2]],[[4,0],[1,5],[3,3]],[[7,1],[1,4],[3,2]],[[5,1,4],[2,0,3],[1,6,2]]],N=['A','B','C'];let k=0,err=0,fine=false,seq=[];const svg=tela(330,186,'Matrice con i soli payoff del giocatore 1','20rem'),t=el('div','pick'),no=btn('Vanno tenute tutte'),nx=pieno('Avanti'),u=out();h.append(t,svg,riga(no,nx),u);
  const giro=()=>{const r=seme(77+err*13+k);return Q.map((_,i)=>i)};let A,ans,stato;
  const carica=()=>{const g=Q[seq[k]],r=seme(400+k*7+err*31),p=mescola([0,1,2],r);A=p.map(i=>g[i]);const on=[0,1,2],off=A[0].map((_,j)=>j);ans=on.findIndex(i=>dominata(A,i,on,off));stato=0;draw()};
  const draw=(sel)=>{const c=A[0].map((_,j)=>['L','C','R'][A[0].length===2&&j===1?2:j]),cw=76,x0=52,y0=34;let s='';c.forEach((n,j)=>{s+=tx(x0+j*cw+cw/2,y0-9,n,{s:16,f:P2C,w:600})});A.forEach((r,i)=>{const kk=stato&&i===ans;s+='<g class="tocca" data-t="'+i+'">'+rect(6,y0+i*48+6,40,36,PINK,null,' rx="7" fill-opacity="'+(sel===i?.36:.12)+'"')+tx(26,y0+i*48+30,N[i],{s:16,f:P1C,w:600})+r.map((v,j)=>rect(x0+j*cw,y0+i*48,cw,48,kk?'#3a1916':'#0d1114','#4a5359')+tx(x0+j*cw+cw/2,y0+i*48+30,v,{s:17,f:P1C,w:600})).join('')+'</g>'});svg.setAttribute('viewBox','0 0 '+(x0+c.length*cw+6)+' '+(y0+150));svg.innerHTML=s;t.textContent='Matrice '+(k+1)+' di '+Q.length+': quale riga è dominata?';no.disabled=!!stato;nx.hidden=!stato};
  const dai=x=>{if(stato)return;stato=1;const ok=x===ans,on=[0,1,2],off=A[0].map((_,j)=>j);let w;if(ans<0){const cn=['L','C','R'].filter((_,j)=>A[0].length===3||j!==1);w='Nessuna è dominata: ognuna è miglior risposta a qualche convinzione'+on.map(i=>', '+N[i]+' a '+mista(sostiene(A,i,on,off),cn)).join('')+'.'}else{const d=dominata(A,ans,on,off);w=N[ans]+' è dominata da '+mista(d,N)+'.'}
    if(!ok)fine=true;u.innerHTML=(ok?bene('Giusto')+'. ':male('No')+'. ')+w+(ok?'':' Si ricomincia dalla prima.');draw(x);nx.textContent=ok?(k===Q.length-1?'Gioca ancora':'Avanti'):'Ricomincia';if(ok&&k===Q.length-1)win()};
  toccabile(svg,x=>dai(+x));no.onclick=()=>dai(-1);const start=()=>{k=0;fine=false;seq=mescola([0,1,2,3,4],seme(9+err));u.innerHTML='Tocca una riga, oppure «Vanno tenute tutte».';carica()};nx.onclick=()=>{if(fine||k===Q.length-1){err++;start()}else{k++;u.innerHTML='';carica()}};start()};
EX['13a']=()=>({q:'Nel gioco del triangolo (righe U, M, D con payoff del giocatore 1 \\((2, 0, 4)\\), \\((3, 0, 1)\\), \\((1, 3, 2)\\) contro L, C, R) la tua convinzione è \\(\\bel_{-1} = (1/2,\\ 1/4,\\ 1/4)\\). Quanto valgono le tre righe?',
  f:[{l:'payoff atteso di U',a:2,t:.001},{l:'payoff atteso di M',a:1.75,t:.001},{l:'payoff atteso di D',a:1.75,t:.001}],h:'Moltiplica ogni payoff della riga per la probabilità della sua colonna e somma.',
  s:'U: \\(\\tfrac12\\cdot 2+\\tfrac14\\cdot 0+\\tfrac14\\cdot 4=2\\). M: \\(\\tfrac12\\cdot 3+0+\\tfrac14\\cdot 1=1{,}75\\). D: \\(\\tfrac12\\cdot 1+\\tfrac14\\cdot 3+\\tfrac14\\cdot 2=1{,}75\\). La miglior risposta è U.'});
EX['13b']=()=>({q:'Nel gioco delle rette U dà \\((6, 0)\\), M dà \\((2, 5)\\) e D dà \\((3, 3)\\) contro L e R. La strategia mista che gioca U con probabilità \\(q\\) e M con probabilità \\(1-q\\) domina D quando \\(q\\) sta fra due valori. Quali?',
  f:[{l:'q deve essere maggiore di',a:.25,t:.001},{l:'e minore di',a:.4,t:.001}],h:'Scrivi il payoff della mista contro L e contro R, e chiedi che siano tutti e due maggiori di 3.',
  s:'Contro L: \\(6q+2(1-q)\\gt 3\\), cioè \\(q\\gt 1/4\\). Contro R: \\(5(1-q)\\gt 3\\), cioè \\(q\\lt 2/5\\). Il \\(q=1/3\\) delle slide sta nel mezzo.'});
MAPPA[13]={c:'Che cosa non farebbe mai un giocatore razionale?',r:[{t:'Dominata',c:RED,v:['un\'altra strategia dà di più contro ogni mossa','chi domina può essere una mista','debole: mai peggio, a volte meglio']},{t:'Prima tensione',c:ORG,v:['dilemma del prigioniero: (D, D)','ma (C, C) è meglio per tutti e due','vendette e contratti vanno scritti nel gioco']},{t:'Pareto',c:GRN,v:['confronta esiti, non strategie','efficiente: nessun altro esito va meglio a qualcuno senza andare peggio a un altro']},{t:'Miglior risposta',c:YEL,v:['il payoff atteso più alto, data la convinzione','non convince l\'altro: Topolino sbaglia']},{t:'Due elenchi uguali',c:BLUE,v:['UD: non dominate','B: migliori risposte a qualche convinzione','gioco finito a due giocatori: UD = B']}]};
QZ['13a']=()=>[{q:'Gioco (b): il giocatore 2 confronta la colonna C con la colonna R. Che cosa può dire?',o:['C domina R solo debolmente','C domina R in senso stretto','R domina C','Nessuna delle due è mai migliore dell\'altra'],a:0,e:'Contro M e D la colonna C gli dà 5 e 1, la R 3 e 0. Contro U danno tutte e due 4: per la dominanza stretta basta quella parità a far cadere tutto.',h:'Leggi i secondi numeri, riga per riga: 4 e 4, 5 e 3, 1 e 0.'}];
QZ['13b']=()=>[{q:'Una strategia non è battuta da nessun\'altra strategia pura, ma non è miglior risposta a nessuna convinzione. Gioco finito, due giocatori. Che cosa ne segue?',o:['È impossibile','È dominata da una strategia mista','È debolmente dominata, ma non strettamente','È la strategia più prudente'],a:1,e:'Per la proposizione \\(B_i = UD_i\\): se non è miglior risposta a niente, è dominata. Nessuna pura la domina, quindi lo fa una mista, come per D nel gioco delle rette.',h:'Usa la proposizione: fuori da \\(B_i\\) vuol dire fuori da…'}];
QZ['13']=()=>[
 {q:'Che cosa bisogna sapere dell\'altro giocatore per scartare una strategia dominata?',o:['Niente','I suoi payoff','La sua convinzione','Se è razionale'],a:0,e:'La strategia che domina dà di più contro ogni sua mossa: qualunque cosa faccia, conviene quella.',h:'La disuguaglianza della definizione vale per quali \\(s_{-i}\\)?'},
 {q:'Nel dilemma del prigioniero, quale profilo è inefficiente?',o:['(C, C)','(C, D)','(D, C)','(D, D)'],a:3,e:'(C, C) dà 2 a tutti e due invece di 1. Negli altri tre casi, per migliorare qualcuno bisogna peggiorare l\'altro.',h:'Cerca un profilo che ne ha un altro migliore per tutti e due.'},
 {q:'Il tuo payoff da U contro (L, R) è (4, 0), da M è (0, 4), da D è (2, 2). D è dominata?',o:['Sì, dalla mista metà U e metà M','Sì, da U','No: metà U e metà M dà esattamente 2, non di più','No, perché D è la più prudente'],a:2,e:'La mista metà e metà dà 2 e 2: pari, non di più. Con altri pesi si scende sotto 2 in una colonna. D è miglior risposta alla convinzione (1/2, 1/2), insieme a U e M.',h:'La definizione chiede un maggiore stretto in ogni colonna.'},
 {q:'Sei certo che l\'altro giocherà A, ma il risultato migliore per te sarebbe (B, B). Il gioco è simultaneo. Perché giocare B non serve a «farsi rispettare»?',o:['Perché B è dominata','Perché (A, A) è efficiente','Perché l\'altro non vede la tua mossa prima di scegliere, quindi non può reagire','Perché l\'altro è irrazionale'],a:2,e:'La tua scelta non cambia la sua. Puoi solo rispondere al meglio a ciò che credi farà.',h:'Quando l\'altro sceglie, che cosa sa della tua mossa?'},
 {q:'Per verificare in fretta se una riga è in \\(B_1\\), da dove conviene partire?',o:['Dalle mescolanze di tutte le altre righe','Dai payoff del giocatore 2','Dalla somma dei payoff della riga','Dalle convinzioni sicure di una sola colonna'],a:3,e:'Le migliori risposte a una colonna sicura si leggono a occhio, e sono subito in \\(B_1\\). Le mescolanze si provano solo per le righe rimaste in dubbio.',h:'Ripensa all\'ordine dei tre passi.'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,passi,freccia,assi,affianca,sfida,rect,line,lbl,punto,nm,mat,elimina,barre}=GI;
STELLE[14]=['settanta','bz','scontro','accanto','centro','quadrato','insieme','sfida|micro|iterata'];
/* guadagno in dollari di chi sta in a contro chi sta in b */
const spiaggia=(a,b)=>{let s=0;for(let r=1;r<=9;r++){const x=Math.abs(r-a),y=Math.abs(r-b);s+=x<y?10:x===y?5:0}return s};
INIT[14]=function(){
/* il gioco del 70 per cento, anno per anno */
(function(){const h=$('#set14'),D=[[2020,23.13,17],[2021,16.15,12.5],[2022,35.01,25],[2023,22.26,15.454321],[2025,23.98,17.15]];let v=33;try{const g=localStorage.getItem('micro|settanta');if(g!==null)v=+g}catch(e){}
  const W=460,H=232,X=p=>62+p/60*(W-80),svg=tela(W,H,'Per ogni anno: media, 70 per cento della media, numero vincente e il tuo','34rem'),u=out(),c=cur('il tuo numero',0,100,.1,v,x=>{v=x;draw(true)},x=>nm(Math.round(x*10)/10));h.append(legend([[ '#9aa3a9','media','dot'],[ORG,'70% della media','dot'],[GRN,'numero vincente','dot'],[YEL,'il tuo numero']]),svg,c,u);const m=missione(h,'settanta','Trova un numero che avrebbe vinto in due anni diversi.');
  const draw=user=>{let s='';[0,10,20,30,40,50,60].forEach(t=>{s+=line(X(t),14,X(t),H-32,'#1c2226',1)+tx(X(t),H-12,t,{s:13,f:GRAY})});const w=[];D.forEach(([a,mu,x],i)=>{const y=34+i*36,t=.7*mu,vi=Math.abs(v-t)<Math.abs(x-t)-1e-9;if(vi)w.push(a);s+=tx(50,y+5,a,{s:15,f:vi?YEL:'#ddd',a:'end',w:vi?700:400})+line(X(0),y,X(60),y,'#333',1.4)+punto(X(mu),y,6,'#9aa3a9')+punto(X(t),y,6,ORG)+punto(X(x),y,5,'none',' stroke="'+GRN+'" stroke-width="2.6"')});
    if(v<=60)s+=line(X(v),14,X(v),H-32,YEL,2.4);svg.innerHTML=s;u.innerHTML=w.length?'Con '+nm(Math.round(v*10)/10)+' '+bene('avresti battuto il vincitore')+' nel '+w.join(' e nel ')+'.':'Con '+nm(Math.round(v*10)/10)+' non avresti vinto in nessun anno'+(v>70?', e nemmeno ci sarebbe stata speranza: il bersaglio non supera mai 70.':v<1?': giusto in teoria, troppo basso in aula.':'.');if(user)m(w.length>=2)};draw(false)})();
elimina($('#elim14'),{U:[[[3,3],[0,5],[0,4]],[[0,0],[3,1],[1,2]]],rows:['A','B'],cols:['X','Y','Z'],cw:92,rh:56,id:'bz',testo:'Cancella finché resta una sola casella.',nota:k=>['','Serve solo che lei sia razionale.','Serve che tu sappia che lei è razionale.','Serve che lei sappia che tu sai che lei è razionale.'][k],fine:'<b>Resta (B, Z).</b>'});
/* battaglia dei sessi: due convinzioni, un esito */
(function(){const h=$('#bos14'),G=[[[2,1],[0,0]],[[0,0],[1,2]]],svg=tela(230,140,'Battaglia dei sessi','18rem'),u=out();let a=.8,b=.9;const c1=cur('1 crede in A con prob.',0,1,.05,a,v=>{a=v;draw(true)}),c2=cur('2 crede in A con prob.',0,1,.05,b,v=>{b=v;draw(true)});affianca(h,svg,[c1,c2]);h.append(u);const m=missione(h,'scontro','Scegli due convinzioni per cui finiscono in (0, 0) pur giocando al meglio.');
  const draw=user=>{const r=a>1/3?0:1,c=b>2/3+1e-9?0:1,P=mat({rows:['A','B'],cols:['A','B'],cells:G,n1:'1',n2:'giocatore 2',pr:i=>0,fill:(i,j)=>i===r&&j===c?(r===c?'#1d3a17':'#3a1916'):0,st:(i,j)=>i===r&&j===c?YEL:0});svg.setAttribute('viewBox','0 0 '+P.W+' '+P.H);svg.innerHTML=P.s;u.innerHTML='Il giocatore 1 confronta '+nm(Math.round(2*a*100)/100)+' da A con '+nm(Math.round((1-a)*100)/100)+' da B e sceglie <b>'+'AB'[r]+'</b>. Il 2 confronta '+nm(Math.round(b*100)/100)+' con '+nm(Math.round(2*(1-b)*100)/100)+' e sceglie <b>'+'AB'[c]+'</b>. '+(r===c?bene('Si trovano'):male('Si mancano')+': tutte e due le convinzioni sono sbagliate')+'.';if(user)m(r!==c)};draw(false)})();
/* spiaggia */
(function(){const h=$('#spiaggia14'),W=600,H=170,cw=62,x0=21,svg=tela(W,H,'Spiaggia divisa in nove tratti con i due chioschi','40rem'),u=out();let P=[2,5],chi=0;const sc=scelta('Quale chiosco sposti?',[[0,'Chris'],[1,'Pat']],0,v=>{chi=v;sc.set(v)});h.append(sc,svg,u);const m=missione(h,'accanto','Metti Pat in 3, poi trova la posizione che fa guadagnare di più a Chris.');
  const om=(x,y,c,t)=>'<path d="M'+(x-20)+' '+y+'q20 -26 40 0z" fill="'+c+'"/>'+line(x,y-2,x,y+26,c,3)+rect(x-13,y+18,26,12,c,null,' rx="2"')+tx(x,y-18,t,{s:14,f:c,w:700});
  const draw=user=>{const [a,b]=P;let s='';for(let r=1;r<=9;r++){const x=x0+(r-1)*cw,da=Math.abs(r-a),db=Math.abs(r-b);s+='<g class="tocca" data-t="'+r+'">'+rect(x,100,cw-4,44,da<=db?P1C:P2C,null,' fill-opacity=".45" rx="6"')+(da===db?rect(x+(cw-4)/2,100,(cw-4)/2,44,P2C,null,' fill-opacity=".8"')+rect(x,100,(cw-4)/2,44,P1C,null,' fill-opacity=".3" rx="6"'):'')+tx(x+cw/2-2,162,r,{s:15,f:'#ddd'})+rect(x,20,cw-4,130,'transparent')+'</g>'}
    const xa=x0+(a-1)*cw+cw/2-2,xb=x0+(b-1)*cw+cw/2-2,k=a===b?13:0;s+='<g pointer-events="none">'+om(xa-k,62,P1C,a===b?'C':'Chris')+om(xb+k,62,P2C,a===b?'P':'Pat')+'</g>';svg.innerHTML=s;const ua=spiaggia(a,b),ub=spiaggia(b,a),best=Math.max(...[1,2,3,4,5,6,7,8,9].map(z=>spiaggia(z,b)));
    u.innerHTML='Chris in '+a+' guadagna <b class="k-pink">'+nm(ua)+' $</b>, Pat in '+b+' guadagna <b class="k-blue">'+nm(ub)+' $</b>. '+(ua===best?bene('Contro Pat in '+b+', Chris non può fare meglio')+'.':'Spostandosi, Chris potrebbe arrivare a '+nm(best)+' $.');if(user)m(b===3&&ua===best)};
  toccabile(svg,t=>{P[chi]=+t;draw(true)});draw(false)})();
/* eliminazione delle posizioni */
(function(){const h=$('#giri14'),W=600,svg=tela(W,70,'Le nove posizioni: tocca quella da eliminare','40rem'),bv=tela(600,190,'Guadagni a confronto','40rem'),u=out(),rs=btn('Ricomincia');h.append(svg,bv,riga(rs),u);const m=missione(h,'centro','Elimina posizioni finché ne resta una sola.');let R,sel=null,msg='';
  const vivi=()=>[...R].sort((a,b)=>a-b),vic=k=>k<5?k+1:k-1;
  const draw=user=>{let s='';for(let r=1;r<=9;r++){const x=21+(r-1)*62,on=R.has(r);s+='<g class="tocca" data-t="'+r+'" opacity="'+(on?1:.3)+'">'+rect(x,8,58,50,on?(R.size===1?'#1d3a17':'#12222f'):'#141414',r===sel?YEL:on?'#58C4DD':'#444',' rx="9" stroke-width="'+(r===sel?3:1.5)+'"')+tx(x+29,40,r,{s:20,w:600,f:on?'#fff':'#888'})+(on?'':line(x+10,33,x+48,33,RED,3))+'</g>'}svg.innerHTML=s;
    let q='';if(sel!==null&&sel!==5){const k=sel,v=vic(k),L=vivi(),bw=540/9;L.forEach(z=>{const x=21+(z-1)*62,a=spiaggia(k,z),b=spiaggia(v,z);q+=rect(x+5,150-a*1.45,22,Math.max(1,a*1.45),PINK,null,' rx="3"')+rect(x+31,150-b*1.45,22,Math.max(1,b*1.45),YEL,null,' rx="3" fill-opacity=".85"')+tx(x+16,144-a*1.45,nm(a),{s:12.5,f:PINK})+tx(x+42,144-b*1.45,nm(b),{s:12.5,f:YEL})+tx(x+29,168,'contro '+z,{s:12.5,f:GRAY})});q+=line(16,150,584,150,'#777',1.4)}else q=tx(300,90,sel===5?'La posizione 5 non è mai battuta dalle vicine.':'Tocca una posizione: qui vedrai quanto guadagna contro ogni mossa dell\'altro.',{s:15,f:GRAY});bv.innerHTML=q;u.innerHTML=msg||'Quale posizione non conviene mai?';if(user)m(R.size===1)};
  toccabile(svg,t=>{const k=+t;if(!R.has(k))return;sel=k;const L=vivi();const w=[vic(k)].concat(L).filter(z=>z!==k&&R.has(z)).find(d=>L.every(z=>spiaggia(d,z)>spiaggia(k,z)));if(w!==undefined){R.delete(k);msg='<b>'+k+'</b> '+bene('eliminata')+': '+w+' guadagna di più contro ogni posizione rimasta.'+(R.size===1?' <b>Resta solo il centro.</b>':'')}else{const z=L.find(z=>L.every(d=>spiaggia(d,z)<=spiaggia(k,z)));msg='<b>'+k+'</b> '+male('resta')+(z?': è la miglior risposta a un rivale in '+z+'.':': nessuna posizione la batte sempre.')}draw(true)});
  const start=()=>{R=new Set([1,2,3,4,5,6,7,8,9]);sel=1;msg='';draw(false)};rs.onclick=start;start()})();
/* soci: migliori risposte e quadrati */
(function(){const h=$('#soci14'),A=assi({W:400,H:380,x:[0,4.15],y:[0,4.15],l:44,r:14,t:12,b:46}),svg=tela(400,380,'Migliori risposte dei due soci e quadrati che si stringono','28rem'),u=out();let c=.2,k=0;h.append(legend([[PINK,'miglior risposta del socio 1'],[BLUE,'miglior risposta del socio 2'],[YEL,'ciò che resta','box']]),svg,cur('c, quanto si aiutano',.02,.24,.02,c,v=>{c=v;draw(k,true)}));
  const est=n=>{let L=0,U=4;for(let i=0;i<n;i++){L=1+c*L;U=1+c*U}return [L,U]};const m=missione(h,'quadrato','Stringi il quadrato finché il lato è sotto 0,05.');
  const draw=(n,user)=>{k=n;let s=A.base([0,1,2,3,4],[0,1,2,3,4],'x, impegno del socio 1','y, impegno del socio 2');for(let i=0;i<=n;i++){const [L,U]=est(i);s+=rect(A.X(L).toFixed(1),A.Y(U).toFixed(1),(A.X(U)-A.X(L)).toFixed(1),(A.Y(L)-A.Y(U)).toFixed(1),YEL,i===n?YEL:'#8a8a30',' fill-opacity="'+(i===n?.24:.05)+'" stroke-width="'+(i===n?2.4:1.2)+'"')}
    s+=A.clip(A.poli([[1,0],[1+c*4,4],[1+c*4.15,4.15]],PINK,3)+A.poli([[0,1],[4,1+c*4],[4.15,1+c*4.15]],BLUE,3))+lbl(A.X(1+c*3.4)+12,A.Y(3.4),'BR₁',PINK,{s:15,w:700,a:'start'})+lbl(A.X(3.4),A.Y(1+c*3.4)-10,'BR₂',BLUE,{s:15,w:700})+punto(A.X(1/(1-c)),A.Y(1/(1-c)),5,'#fff',' stroke="#000" stroke-width="1.5"');svg.innerHTML=s;const [L,U]=est(n),f=v=>nm(Math.round(v*1000)/1000);
    u.innerHTML=(n===0?'Prima di ragionare: ogni impegno da 0 a 4.':'Dopo '+n+(n===1?' giro':' giri')+': da <b>'+f(L)+'</b> a <b>'+f(U)+'</b>.')+' Lato '+nm(+(U-L).toPrecision(3))+'. Il punto d\'arrivo è 1/(1 − c) = '+f(1/(1-c))+'.';if(user)m(U-L<.05)};
  passi(h,8,draw,{ms:1300});h.append(u);h.append(h.querySelector('.mis'))})();
/* impegno comune e tentazione di ridurlo */
(function(){const h=$('#eff14'),c=.2,f=e=>4*e+2*c*e*e-e*e,A=assi({W:460,H:270,x:[0,4],y:[0,7.6],l:44,r:16,b:44}),svg=tela(460,270,'Payoff di ciascuno se si impegnano tutti e due allo stesso modo','32rem'),u=out();let e=1.25;h.append(svg,cur('e, impegno di tutti e due',0,4,.05,e,v=>{e=v;draw(true)}),u);const m=missione(h,'insieme','Trova l\'impegno comune che rende di più a ciascuno.');
  const draw=user=>{const b=1+c*e,G=x=>2*(x+e+c*x*e)-x*x;let s=A.base([0,1,2,3,4],[0,2,4,6],'e, impegno di ciascuno','payoff di ciascuno')+A.curva(f,YEL,3)+line(A.X(1.25),A.Y(0),A.X(1.25),A.Y(f(1.25)),'#777',1.4,' stroke-dasharray="4 5"')+lbl(A.X(1.25),A.Y(0)-8,'1,25',GRAY,{s:13})+line(A.X(10/3),A.Y(0),A.X(10/3),A.Y(f(10/3)),'#777',1.4,' stroke-dasharray="4 5"')+lbl(A.X(10/3),A.Y(0)-8,'3,33',GRAY,{s:13});
    if(Math.abs(b-e)>.03)s+=freccia(A.X(e),A.Y(f(e)),A.X(b),A.Y(G(b)),{c:PINK,w:3.4,r1:8,r2:2,h:12});s+=punto(A.X(e),A.Y(f(e)),8,YEL,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const d=G(b)-f(e);u.innerHTML='Tutti e due '+nm(Math.round(e*100)/100)+': ciascuno prende '+nm(Math.round(f(e)*100)/100)+'. '+(Math.abs(b-e)>.001?'Da solo, uno passerebbe a '+nm(Math.round(b*100)/100)+' e guadagnerebbe '+(d<.01?'qualche millesimo':nm(Math.round(d*100)/100))+' in più'+(e>1.3?', '+male('a spese dell\'altro'):'')+'.':'Nessuno vuole cambiare: è l\'impegno razionalizzabile.');if(user)m(Math.abs(e-10/3)<.06)};draw(false)})();
};
LAB[14]=function(){const h=$('#lab14');if(!h)return;const win=sfida(h,'iterata','tre giochi fino all\'ultima casella, con un solo errore');
  const G=[[[[1,5],[2,5],[2,3]],[[5,3],[4,4],[1,0]],[[5,0],[0,3],[3,2]]],[[[4,4],[4,2],[3,3]],[[4,2],[6,6],[4,2]],[[6,1],[0,2],[2,6]]],[[[6,0],[4,4],[2,3],[0,5]],[[1,0],[0,5],[1,0],[5,2]],[[6,1],[6,2],[1,3],[1,2]],[[5,3],[5,4],[4,6],[5,2]]]];
  const t=el('div','pick'),box=el('div'),nx=btn('Gioco seguente');nx.classList.add('solid');box.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:.8rem';h.append(t,box,riga(nx));let k=0,err=0;
  const tit=()=>{t.textContent='Gioco '+(k+1)+' di 3. Errori: '+err+' su 1.'};
  const start=()=>{box.innerHTML='';nx.hidden=true;const n=G[k].length;elimina(box,{U:G[k],rows:['A','B','C','D'].slice(0,n),cols:['W','X','Y','Z'].slice(4-n),cw:80,rh:n===4?46:50,on:ok=>{if(!ok){err++;if(err>1){t.innerHTML='Secondo errore: si ricomincia dal primo gioco.';setTimeout(()=>{k=err=0;start()},1800);return}tit()}else setTimeout(()=>{if(/Non resta/.test(box.textContent)&&nx.hidden){if(k===2){win();nx.textContent='Gioca ancora'}else nx.textContent='Gioco seguente';nx.hidden=false}},0)}});tit()};
  nx.onclick=()=>{k=(k+1)%3;if(k===0)err=0;start()};start()};
EX['14a']=()=>({q:'Nel gioco dei soci prendi \\(c = 0{,}1\\). Qual è l\'unico impegno razionalizzabile? E quello che renderebbe massima la somma dei payoff? (due decimali)',f:[{l:'impegno razionalizzabile',a:10/9,t:.006},{l:'impegno efficiente',a:2.5,t:.006}],h:'Il primo è il punto in cui \\(x = 1 + cx\\). Il secondo risolve \\(4 + 4cx - 2x = 0\\).',s:'\\(\\frac{1}{1-0{,}1}=1{,}11\\) e \\(\\frac{2}{1-0{,}2}=2{,}5\\). Con meno complementarità tutti e due gli impegni scendono, ma quello razionalizzabile resta meno della metà di quello efficiente.'});
EX['14b']=()=>({q:'Dal Problem Set 4: sulla spiaggia c\'è un festival nel tratto 9. I tratti da 1 a 8 hanno 40 clienti ciascuno, il tratto 9 ne ha 360. Ogni bibita rende 25 centesimi. Quanti dollari guadagna un venditore in 8 se l\'altro è in 9? E se stanno tutti e due in 9?',f:[{l:'io in 8, l\'altro in 9 (dollari)',a:80,t:.01},{l:'tutti e due in 9 (dollari)',a:85,t:.01}],h:'Con me in 8 e l\'altro in 9 servo tutti i tratti da 1 a 8. Con tutti e due in 9 ci dividiamo l\'intera spiaggia.',s:'In 8 servo \\(8\\cdot 40=320\\) clienti: 80 dollari. In 9 la metà di \\(320+360=680\\), cioè 340 clienti: 85 dollari. Più di metà dei clienti sta nel tratto 9, quindi l\'eliminazione iterata porta tutti e due lì.'});
MAPPA[14]={c:'Fin dove arriva «io so che tu sai»?',r:[{t:'A giri',c:RED,v:['cancella le dominate','guarda il gioco che resta','ripeti: R¹, R², fino a R']},{t:'Che cosa serve',c:PUR,v:['giro 1: essere razionali','giro 2: sapere che l\'altro lo è','sempre: conoscenza comune']},{t:'Seconda tensione',c:ORG,v:['convinzioni sensate ma sbagliate','battaglia dei sessi: resta tutto']},{t:'La spiaggia',c:TEAL,v:['cadono i bordi, poi i vicini dei bordi','resta il centro: (5, 5)','benzinai, cereali, candidati']},{t:'I soci',c:YEL,v:['BR: 1 + c per l\'impegno atteso','resta 1/(1 − c), al limite','troppo poco: l\'ottimo è 2/(1 − 2c)']},{t:'70 per cento',c:GRN,v:['in teoria zero','in aula si vince fra 12 e 25']}]};
QZ['14a']=()=>[{q:'Nel gioco con X, Y e Z, che cosa serve per cancellare la riga A?',o:['Che tu sia razionale','Che tu sappia che lei è razionale, oltre a esserlo tu','Che lei sappia che tu sei razionale','Che i payoff di (A, X) siano i più alti'],a:1,e:'A non è dominata finché X è possibile. Per escludere X devi sapere che lei non gioca strategie dominate.',h:'A è la miglior risposta a X. Come fai a escludere X?'}];
QZ['14b']=()=>[{q:'Perché al primo giro la posizione 2 non si elimina?',o:['Perché guadagna più di 5 contro tutti','Perché è battuta solo da 3','Perché è la miglior risposta a un rivale in 1','Perché vale 45 dollari'],a:2,e:'Contro 1 la posizione 2 prende otto tratti su nove, 80 dollari: nessuna fa meglio. Quando 1 sparisce, sparisce anche questa giustificazione.',h:'Cerca una posizione dell\'altro contro cui nessuna fa meglio di 2.'}];
QZ['14']=()=>[
 {q:'Una strategia è razionalizzabile. Che cosa sappiamo?',o:['Che è la scelta giusta','Che l\'altro si aspetta che la giochi','Che si può giustificare con una convinzione su strategie dell\'altro a loro volta giustificabili','Che dà il payoff più alto'],a:2,e:'Le convinzioni devono essere sensate a ogni livello, ma possono essere sbagliate.',h:'Pensa alla battaglia dei sessi, dove sono tutte razionalizzabili.'},
 {q:'Al secondo giro cancelli una riga che al primo non era dominata. Come è possibile?',o:['Era buona solo contro colonne che ora non ci sono più','Hai sbagliato al primo giro','I payoff sono cambiati','L\'altro è diventato razionale'],a:0,e:'Nel gioco ridotto la dominanza si controlla solo contro ciò che resta, quindi è più facile.',h:'Contro quali colonne si controlla la dominanza?'},
 {q:'Nel gioco dei soci con \\(c = 1/5\\), dopo il primo giro restano gli impegni…',o:['da 0 a 4','da 1 a 1,8','da 1,2 a 1,36','solo 1,25'],a:1,e:'\\(1 + c\\cdot 0 = 1\\) e \\(1 + c\\cdot 4 = 1{,}8\\).',h:'Applica \\(1 + c\\bar y\\) ai due estremi di [0, 4].'},
 {q:'Perché i soci si impegnano meno dell\'ottimo comune?',o:['Perché ognuno riceve metà del profitto ma paga tutta la sua fatica','Perché l\'impegno dell\'altro rende inutile il proprio','Perché \\(c\\) è troppo grande','Perché non sanno calcolare la miglior risposta'],a:0,e:'Dei benefici del mio impegno metà va all\'altro, e io non ne tengo conto. Le complementarità alzano l\'impegno ma non tolgono il problema.',h:'Confronta quanto rende un\'ora in più all\'impresa e quanto rende a chi la lavora.'},
 {q:'Sulla spiaggia di nove tratti con 40 clienti ciascuno, Chris è in 4 e Pat in 6. Quanto guadagna Chris?',o:['40 dollari','50 dollari','35 dollari','45 dollari'],a:3,e:'I tratti da 1 a 4 sono suoi, 5 si divide a metà: 4,5 tratti, cioè 45 dollari.',h:'Quale tratto è alla stessa distanza dai due?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,assi,affianca,sfida,line,lbl,punto,nm,mat,migliori,rette,barre,fraz,trovaNash,quadrato,cacciaNash}=GI;
STELLE[15]=['zoo','mutue','monete','proc','sfida|micro|nash'];
const MP=[[[1,-1],[-1,1]],[[-1,1],[1,-1]]],BOS=[[[2,1],[0,0]],[[0,0],[1,2]]],HD=[[[0,0],[3,1]],[[1,3],[2,2]]];
const ZOO=[['Dilemma del prigioniero',[[[2,2],[0,3]],[[3,0],[1,1]]],['C','D'],['C','D'],'Un solo equilibrio, e inefficiente.'],
  ['Battaglia dei sessi',BOS,['opera','film'],['opera','film'],'Due equilibri: ognuno preferisce il suo, ma il peggio è mancarsi.'],
  ['Falco e colomba',HD,['H','D'],['H','D'],'Due equilibri: uno fa il falco e l\'altro cede. È il gioco di chi sterza per primo.'],
  ['Coordinamento',[[[1,1],[0,0]],[[0,0],[1,1]]],['A','B'],['A','B'],'Due equilibri uguali: conta solo fare la stessa cosa.'],
  ['Coordinamento con un esito migliore',[[[2,2],[0,0]],[[0,0],[1,1]]],['A','B'],['A','B'],'Anche (B, B) è un equilibrio: si può restare bloccati nel peggiore.'],
  ['I due maiali',[[[4,2],[2,3]],[[6,-1],[0,0]]],['P','D'],['P','D'],'Un solo equilibrio: il maiale forte (riga) preme la leva, e il piccolo mangia.'],
  ['Pari o dispari',MP,['H','T'],['H','T'],'']];
INIT[15]=function(){
(function(){const h=$('#zoo15'),box=el('div'),fatti=new Set(),sub=el('div','pick');box.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:.9rem';let k=0,vis=new Set();
  const sc=scelta('Scegli un gioco',ZOO.map((g,i)=>[i,g[0]]),0,i=>{k=i;sc.set(i);carica()});h.append(sc,box,sub);const m=missione(h,'zoo','Trova tutti gli equilibri dei sei giochi che ne hanno, e controlla ogni casella di quello che non ne ha.');
  const conta=()=>{sub.innerHTML='Giochi completati: '+fatti.size+' su 7';m(fatti.size===7)};
  const carica=()=>{box.innerHTML='';vis=new Set();const g=ZOO[k],pre=new Set(),lw=g[2][0].length>2?62:46;trovaNash(box,{U:g[1],rows:g[2],cols:g[3],cw:100,rh:58,lw,dopo:g[4]});const nq=migliori(g[1]),NE=[];g[1].forEach((r,i)=>r.forEach((_,j)=>{if(nq.b1[i][j]&&nq.b2[i][j])NE.push(i+','+j)}));const svg=box.querySelector('svg'),u=box.querySelector('.out');
    toccabile(svg,t=>{const q=t.slice(1);if(NE.length){if(NE.includes(q))pre.add(q);if(pre.size===NE.length)fatti.add(k)}else{vis.add(q);if(vis.size===4){fatti.add(k);u.innerHTML='In ogni casella qualcuno vuole spostarsi: '+male('nessun equilibrio puro')+'. Ci torniamo più avanti.'}}conta()})};carica();sub.innerHTML='Giochi completati: 0 su 7'})();
/* la ricetta sulla matrice 4 x 3 */
(function(){const h=$('#alg15'),U=[[[5,6],[3,7],[0,4]],[[8,3],[3,1],[5,2]],[[7,5],[4,4],[5,6]],[[3,4],[7,5],[3,3]]],R=['J','K','L','M'],C=['X','Y','Z'],{b1,b2}=migliori(U),P=mat({rows:R,cols:C,cells:U,cw:96,rh:52}),svg=tela(P.W,P.H,'Matrice: tocca i nomi per segnare le migliori risposte','26rem'),u=out(),rs=btn('Ricomincia');h.append(svg,riga(rs),u);const m=missione(h,'mutue','Segna tutte le migliori risposte e fai comparire i tre equilibri.');let cs=new Set(),rgs=new Set(),msg='';
  const draw=user=>{const f=(i,j)=>cs.has(j)&&rgs.has(i)&&b1[i][j]&&b2[i][j];svg.innerHTML=mat({rows:R,cols:C,cells:U,cw:96,rh:52,tr:'r',tc:'c',pc:j=>cs.has(j),pr:i=>rgs.has(i),b1:(i,j)=>cs.has(j)&&b1[i][j],b2:(i,j)=>rgs.has(i)&&b2[i][j],fill:(i,j)=>f(i,j)?'#1d3a17':0,st:(i,j)=>f(i,j)?GRN:0}).s;const E=[];U.forEach((r,i)=>r.forEach((_,j)=>{if(f(i,j))E.push('('+R[i]+', '+C[j]+')')}));u.innerHTML=(msg||'Comincia dal nome di una colonna.')+(E.length?' '+bene('Equilibri trovati: '+E.join(', '))+'.':'');if(user)m(cs.size===3&&rgs.size===4)};
  toccabile(svg,t=>{const k=+t.slice(1);if(t[0]==='c'){cs.add(k);const w=R.filter((_,i)=>b1[i][k]);msg='Contro '+C[k]+' il giocatore 1 sceglie '+w.join(' o ')+(w.length>1?', a pari merito':'')+'.'}else{rgs.add(k);const w=C.filter((_,j)=>b2[k][j]);msg='Contro '+R[k]+' il giocatore 2 sceglie '+w.join(' o ')+'.'}draw(true)});rs.onclick=()=>{cs=new Set();rgs=new Set();msg='';draw(false)};draw(false)})();
/* equilibri misti in tre giochi 2 x 2 */
(function(){const h=$('#misto15'),L=[['Pari o dispari',MP,['H','T'],['H','T'],10/12,3/12],['Battaglia dei sessi',BOS,['A','B'],['A','B'],6/12,6/12],['Falco e colomba',HD,['H','D'],['H','D'],9/12,3/12]];let k=0;const b=el('div');b.style.width='100%';let Q;const presi=new Set(),sc=scelta('Scegli il gioco',L.map((g,i)=>[i,g[0]]),0,i=>{k=i;sc.set(i);const g=L[i];Q.carica(g[1],g[2],g[3],g[4],g[5])});h.append(sc);
  Q=quadrato(h,{G:MP,rows:['H','T'],cols:['H','T'],p:10/12,q:3/12,id:'monete',testo:'Trova l\'equilibrio misto in tutti e tre i giochi.',cond:(p,q,ne)=>{if(ne&&p>0&&p<1&&q>0&&q<1)presi.add(k);return presi.size===3}})})();
/* procedura: gioco 4 x 2 */
(function(){const h=$('#proc15'),U=[[[5,0],[3,6]],[[4,4],[5,1]],[[0,5],[6,3]],[[2,5],[5,4]]],N=['A','B','C','D'],CO=[PINK,ORG,TEAL,'#9aa3a9'],P=mat({rows:N,cols:['L','R'],cells:U}),mt=tela(P.W,P.H,'Il gioco','13rem'),A=assi({W:400,H:270,x:[0,1],y:[0,6.6],l:44,r:34,b:44}),sv=tela(400,270,'Payoff del giocatore 1 da A, B, C, D','27rem'),bv=tela(340,88,'Payoff del giocatore 2 da L e da R','22rem'),u=out();mt.innerHTML=P.s;let q=.5,a=.6;
  const c1=cur('q, prob. di R',0,1,1/60,q,v=>{q=Math.round(v*60)/60;draw(true)},v=>nm(Math.round(v*100)/100)),c2=cur('a, peso di A (il resto su B)',0,1,1/60,a,v=>{a=Math.round(v*60)/60;draw(true)},v=>nm(Math.round(v*100)/100));affianca(h,[mt,bv,c2],[sv,c1]);h.append(u);const m=missione(h,'proc','Rendi indifferenti tutti e due: è l\'equilibrio.');
  const draw=user=>{const L=U.map((r,i)=>[N[i],[r[1][0],r[0][0]],CO[i],'',0,i===0?0:1]);sv.innerHTML=rette(A,L,q,{yt:[0,1,2,3,4,5,6],xt:[0,[1/3,'1/3'],[.8,'4/5'],1],xl:'q, probabilità che il 2 giochi R',yl:'payoff atteso di 1',inv:1});const vL=a*0+(1-a)*4,vR=a*6+(1-a)*1,B=barre([['da L',vL,BLUE,nm(Math.round(vL*100)/100)],['da R',vR,BLUE,nm(Math.round(vR*100)/100)]],{max:6,l:62});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;
    const E=L.map(l=>q*l[1][0]+(1-q)*l[1][1]),M=Math.max(...E),w=N.filter((_,i)=>E[i]>M-1e-9),e2=Math.abs(vL-vR)<1e-9,e1=w.includes('A')&&w.includes('B');u.innerHTML='A 1 conviene '+w.join(' e ')+(w.length>1?', a pari merito':'')+'. A 2 '+(e2?'L e R rendono lo stesso':'conviene '+(vL>vR?'L':'R'))+'. '+(e1&&e2?bene('Equilibrio')+': 1 gioca A con 1/3 e B con 2/3, 2 gioca R con 1/3. Payoff 13/3 e 8/3.':male('Non ancora')+'.');if(user)m(e1&&e2)};draw(false)})();
};
LAB[15]=function(){const h=$('#lab15');if(!h)return;const win=sfida(h,'nash','cinque matrici di fila senza errori');
  cacciaNash(h,{win,G:[{U:[[[3,2],[1,1]],[[0,0],[2,4]]],rows:['A','B'],cols:['L','R'],cw:96},{U:[[[2,1],[0,3]],[[1,2],[3,0]]],rows:['A','B'],cols:['L','R'],cw:96},{U:[[[4,4],[1,5],[0,2]],[[5,1],[2,2],[1,0]],[[2,0],[0,1],[3,3]]],rows:['A','B','C'],cols:['X','Y','Z']},{U:[[[1,2],[3,3],[2,1]],[[4,0],[3,1],[0,2]],[[2,5],[1,4],[5,5]]],rows:['A','B','C'],cols:['X','Y','Z']},{U:[[[8,6],[6,8],[0,0]],[[6,8],[8,6],[0,0]],[[0,0],[0,0],[5,5]]],rows:['w','y','z'],cols:['k','l','m']}]})};
EX['15a']=()=>({q:'Un rigore. Il giocatore 1 tira a sinistra o a destra, il portiere 2 si tuffa a sinistra o a destra. Il payoff di 1 è la probabilità di segnare, in decimi: 4 se vanno tutti e due a sinistra, 9 se 1 tira a sinistra e 2 va a destra, 8 se 1 tira a destra e 2 va a sinistra, 5 se vanno tutti e due a destra. Il payoff di 2 è l\'opposto. Nell\'equilibrio misto, con che probabilità 1 tira a sinistra? E 2 si tuffa a sinistra?',
  f:[{l:'1 tira a sinistra con probabilità',a:.375,t:.002},{l:'2 si tuffa a sinistra con probabilità',a:.5,t:.002}],h:'La probabilità di 1 si trova rendendo indifferente il portiere, e viceversa.',
  s:'Il portiere è indifferente se \\(4p+8(1-p)=9p+5(1-p)\\), cioè \\(p=3/8\\). Chi tira è indifferente se \\(4q+9(1-q)=8q+5(1-q)\\), cioè \\(q=1/2\\). Si segna 6,5 volte su 10. I numeri sono inventati.'});
EX['15b']=()=>({q:'Nell\'esercizio delle slide (righe w, y, z; colonne k, l, m) l\'unico equilibrio puro è (z, m), con payoff 5 a testa. Ce n\'è uno misto in cui si usano solo w, y e k, l, con payoff (8, 6), (6, 8) nella riga w e (6, 8), (8, 6) nella riga y. Con che probabilità si gioca w? Quanto prende ciascuno?',
  f:[{l:'probabilità di w',a:.5,t:.002},{l:'payoff di ciascuno',a:7,t:.01}],h:'Rendi indifferente il giocatore 2 fra k e l.',s:'Fra k e l: \\(6p+8(1-p)=8p+6(1-p)\\), quindi \\(p=1/2\\), e lo stesso vale per k. Ognuno prende la media di 8 e 6, cioè 7: più dei 5 dell\'equilibrio puro. Passare a z o a m darebbe 0. C\'è anche un terzo equilibrio, che usa tutto: w e y con \\(5/24\\) ciascuna e z con \\(7/12\\), lo stesso su k, l, m. Lì ognuna rende \\(35/12\\approx 2{,}9\\).'});
MAPPA[15]={c:'Quando nessuno vuole cambiare mossa?',r:[{t:'Equilibrio di Nash',c:YEL,v:['ognuno è miglior risposta agli altri','convinzioni corrette','nessuno guadagna a cambiare da solo']},{t:'Come leggerlo',c:TEAL,v:['punto stabile, convenzione','accordo che si regge da solo','consiglio buono per tutti']},{t:'Stretto o no',c:PUR,v:['stretto: chi cambia ci perde','ogni strategia di equilibrio è razionalizzabile']},{t:'Nella matrice',c:PINK,v:['massimi di 1 per colonna','massimi di 2 per riga','caselle segnate due volte']},{t:'Misto',c:ORG,v:['si mescola solo se rendono uguale','le mie probabilità rendono indifferente l\'altro','quote di una popolazione']},{t:'Esiste sempre',c:GRN,v:['ogni gioco finito, puro o misto']}]};
QZ['15a']=()=>[{q:'Un accordo dice: «io coopero, tu cooperi», nel dilemma del prigioniero. Perché non regge da solo?',o:['Perché ciascuno, se l\'altro lo rispetta, guadagna a tradire','Perché (C, C) è inefficiente','Perché (C, C) è razionalizzabile','Perché manca un mediatore'],a:0,e:'Contro C, D dà 3 invece di 2. Un accordo si regge da solo solo se è un equilibrio.',h:'Se l\'altro rispetta l\'accordo, che cosa ti conviene?'}];
QZ['15b']=()=>[{q:'In un equilibrio misto il giocatore 1 gioca A e B con probabilità positive. Che cosa è vero di sicuro?',o:['A e B gli danno lo stesso payoff atteso','A e B hanno la stessa probabilità','Il giocatore 2 gioca una strategia pura','A domina B'],a:0,e:'Se una rendesse di più, spostare peso su quella migliorerebbe il payoff: la mista non sarebbe una miglior risposta.',h:'Che cosa faresti se A rendesse più di B?'}];
QZ['15']=()=>[
 {q:'Che cosa aggiunge l\'equilibrio di Nash alla razionalizzabilità?',o:['Che i giocatori siano razionali','Che l\'esito sia efficiente','Che le convinzioni di ognuno coincidano con ciò che gli altri fanno davvero','Che ci sia un solo esito'],a:2,e:'La razionalità c\'era già. In più si chiede che nessuno si sbagli sugli altri.',h:'Che cosa andava storto nella battaglia dei sessi?'},
 {q:'Nel gioco dei due maiali (righe P e D, payoff (4, 2), (2, 3) e (6, −1), (0, 0)), perché il maiale forte preme la leva?',o:['Perché P è dominante per lui','Perché il piccolo non la premerà mai, e allora 2 è meglio di 0','Perché è più generoso','Perché così prende 4'],a:1,e:'Per il piccolo P è dominata: 2 contro 3, −1 contro 0. Contro D, al forte conviene P.',h:'Elimina prima la strategia dominata del piccolo.'},
 {q:'Quanti equilibri, puri e misti, ha la battaglia dei sessi?',o:['Uno','Tre','Due','Nessuno'],a:1,e:'(A, A), (B, B) e quello misto con \\(p = 2/3\\), \\(q = 1/3\\).',h:'Conta gli incroci delle due linee nel quadrato.'},
 {q:'In (L, Z) il giocatore 1 prende 5, e con K prenderebbe ancora 5. (L, Z) è…',o:['un equilibrio stretto','non è un equilibrio','un equilibrio solo se 1 gioca K','un equilibrio, ma non stretto'],a:3,e:'La definizione chiede \\(\\ge\\): basta che cambiare non faccia guadagnare. Per essere stretto dovrebbe far perdere.',h:'Confronta il segno nelle due definizioni.'},
 {q:'Si alza il payoff di 2 da (H, H) nel gioco pari o dispari. Nell\'equilibrio misto quali probabilità cambiano?',o:['Quelle di 2, perché il payoff è suo','Tutte e due','Quelle di 1, perché deve rendere indifferente 2','Nessuna'],a:2,e:'Le probabilità di 1 si trovano dall\'indifferenza di 2, che ora è cambiata. Quelle di 2 dipendono solo dai payoff di 1.',h:'Quale equazione contiene i payoff di 2? E quale incognita?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,corsa,freccia,nodo,assi,affianca,sfida,rect,line,lbl,punto,nm,barre,calmo}=GI;
STELLE[16]=['cournot','cartello','bertrand','braess','mediano','voto','sfida|micro|leader'];
const mil=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,' ').replace('-','−'),U1=(a,b)=>(900-a-b)*a,BR=q=>Math.max(0,450-q/2);
const piano=(q)=>assi({W:400,H:370,x:[0,620],y:[0,620],l:50,r:14,t:12,b:46});
const base=A=>A.base([0,150,300,450,600],[0,150,300,450,600],'q₁, mattoni dell\'impresa 1','q₂, mattoni dell\'impresa 2')+A.clip(A.poli([[450,0],[140,620]],P1C,3)+A.poli([[0,450],[620,140]],P2C,3))+lbl(A.X(196),A.Y(560),'BR₁',P1C,{s:15,w:700,a:'start'})+lbl(A.X(560),A.Y(170)-12,'BR₂',P2C,{s:15,w:700});
INIT[16]=function(){
(function(){const h=$('#cournot16'),A=piano(),svg=tela(400,370,'Migliori risposte nel duopolio di Cournot','28rem'),u=out();let a=500,b=100;const c1=cur('q₁',0,600,1,a,v=>{a=v;draw(true)},nm),c2=cur('q₂',0,600,1,b,v=>{b=v;draw(true)},nm),bt=btn('Una mossa a testa');h.append(svg,c1,c2,riga(bt),u);const m=missione(h,'cournot','Trova le quantità da cui nessuna impresa vuole spostarsi.');
  bt.onclick=()=>{a=Math.round(BR(b));b=Math.round(BR(a));c1.set(a);c2.set(b);draw(true)};
  const draw=user=>{const r1=BR(b),r2=BR(a);let s=base(A);if(Math.abs(r1-a)>4)s+=freccia(A.X(a),A.Y(b),A.X(r1),A.Y(b),{c:P1C,w:4,r1:9,h:12});if(Math.abs(r2-b)>4)s+=freccia(A.X(a),A.Y(b),A.X(a),A.Y(r2),{c:P2C,w:4,r1:9,h:12});s+=punto(A.X(a),A.Y(b),8,YEL,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const p=Math.max(0,1000-a-b),ne=Math.abs(r1-a)<1&&Math.abs(r2-b)<1;
    u.innerHTML='Prezzo '+p+'. Profitti: <b class="k-pink">'+mil((p-100)*a)+'</b> e <b class="k-blue">'+mil((p-100)*b)+'</b> euro. '+(ne?bene('Nessuna vuole cambiare')+': è l\'equilibrio.':'L\'impresa 1 passerebbe a '+nm(Math.round(r1))+', la 2 a '+nm(Math.round(r2))+'.');if(user)m(ne)};draw(false)})();
(function(){const h=$('#cartello16'),A=piano(),svg=tela(400,370,'Zona in cui le due imprese guadagnano più che in equilibrio','28rem'),bv=tela(340,88,'Profitti delle due imprese','24rem'),u=out();let P=[300,300];svg.style.touchAction='none';h.append(svg,bv,u);const m=missione(h,'cartello','Trova le quantità che danno a tutte e due il profitto più alto possibile, uguale per entrambe.');
  const lo=q=>((900-q)-Math.sqrt(Math.max(0,(900-q)**2-360000)))/2,hi=q=>900-q-90000/q,L=[];for(let q=150;q<=300;q+=5)L.push([q,lo(q)]);for(let q=300;q>=150;q-=5)L.push([q,hi(q)]);
  const draw=user=>{const [a,b]=P,p=1000-a-b,x=(p-100)*a,y=(p-100)*b;svg.innerHTML=base(A)+'<path d="M'+L.map(z=>A.X(z[0]).toFixed(1)+' '+A.Y(z[1]).toFixed(1)).join('L')+'Z" fill="'+GRN+'" fill-opacity=".42" stroke="'+GRN+'" stroke-width="1.6"/>'+punto(A.X(300),A.Y(300),6,'#fff',' stroke="#000" stroke-width="1.5"')+lbl(A.X(300)+12,A.Y(300)-8,'equilibrio','#fff',{s:13.5,a:'start'})+punto(A.X(a),A.Y(b),16,YEL,' fill-opacity=".2"')+punto(A.X(a),A.Y(b),8,YEL,' stroke="#000" stroke-width="2"');
    const B=barre([['1',x/1000,PINK,mil(x)],['2',y/1000,BLUE,mil(y)]],{max:205,l:30}),X=30+90/205*(340-30-64);bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s+line(X,0,X,B.H-6,'#fff',2,' stroke-dasharray="5 4"');const r=BR(b),d=U1(r,b)-x;
    u.innerHTML='Con '+a+' e '+b+' mattoni: '+(x>90000+1&&y>90000+1?bene('meglio dell\'equilibrio per tutte e due'):x<90000-1&&y<90000-1?male('peggio per tutte e due'):a===300&&b===300?'è l\'equilibrio':'non meglio per tutte e due')+'. '+(d>50?'Ma l\'impresa 1, da sola, passerebbe a '+nm(Math.round(r))+' e guadagnerebbe '+mil(d)+' euro in più.':'');if(user)m(Math.abs(a-225)<=5&&Math.abs(b-225)<=5)};
  drag(svg,e=>{const [x,y]=svgPoint(svg,e,400,370);P=[A.IX(x),A.IY(y)].map(v=>clamp(Math.round(v/5)*5,0,600));draw(true)});draw(false)})();
(function(){const h=$('#bertrand16'),bv=tela(340,88,'Profitti in migliaia di euro','26rem'),u=out();let a=400,b=300;const c1=cur('p₁, prezzo dell\'impresa 1',50,600,5,a,v=>{a=v;draw(true)},nm),c2=cur('p₂, prezzo dell\'impresa 2',50,600,5,b,v=>{b=v;draw(true)},nm);h.append(bv,c1,c2,u);const m=missione(h,'bertrand','Trova i due prezzi da cui nessuna vuole muoversi.');
  const pi=(x,y)=>x>y?0:(1000-x)*(x-100)*(x===y?.5:1),vuole=(x,y)=>{if(x<100&&x<=y)return 'alzare: sta vendendo in perdita';if(x===y)return x===100?null:x>550?'scendere a 550 e prendersi tutto il mercato':'scendere di un soffio sotto '+x+' e prendersi tutto il mercato';if(x>y)return y>100?(y>550?'scendere a 550':'scendere di un soffio sotto '+y)+' e prendersi tutto il mercato':null;return x<Math.min(y,550)?'alzare un po\', restando la più economica':x>550?'scendere verso 550':null};
  const draw=user=>{const x=pi(a,b),y=pi(b,a),B=barre([['1',x/1000,PINK,nm(Math.round(x/100)/10)],['2',y/1000,BLUE,nm(Math.round(y/100)/10)]],{min:-50,max:205,l:30});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;const v=vuole(a,b),w=vuole(b,a);u.innerHTML=(v?'L\'impresa <b class="k-pink">1</b> vorrebbe '+v+'. ':'')+(w?'L\'impresa <b class="k-blue">2</b> vorrebbe '+w+'.':'')+(!v&&!w?bene('Nessuna vuole cambiare')+': il prezzo è uguale al costo e i profitti sono zero.':'');if(user)m(!v&&!w)};draw(false)})();
/* rete stradale */
(function(){const h=$('#braess16'),W=600,H=300,svg=tela(W,H,'Rete stradale da A a D con i percorsi per B e per C','40rem'),tb=tela(340,130,'Tempo di viaggio dei tre percorsi','28rem'),u=out();let S=[30,30,0],aperta=false,mossi=0;const T=(n,m,p)=>[70+1.1*n+p,70+1.1*m+p,aperta?30+n+m+2.1*p:null];
  const N={A:[50,150],B:[300,46],C:[300,254],D:[550,150]};const go=corsa('Lascia guidare',()=>passo(),170,'Pausa'),op=scelta('Strada nuova fra B e C',[[false,'chiusa'],[true,'aperta']],false,v=>{aperta=v;op.set(v);mossi=0;if(!v&&S[2]){S=[S[0]+Math.ceil(S[2]/2),S[1]+Math.floor(S[2]/2),0]}draw(true)});h.append(op,svg,tb,riga(go),u);const m=missione(h,'braess','Apri la strada nuova e lascia guidare finché nessuno vuole più cambiare.');
  const cerca=()=>{let b=null;for(let i=0;i<3;i++)if(S[i]>0){const t=T(...S)[i];for(let j=0;j<3;j++)if(j!==i&&(j<2||aperta)){const z=S.slice();z[i]--;z[j]++;const g=t-T(...z)[j];if(g>1e-9&&(!b||g>b.g))b={g,z,i,j}}}return b};
  const passo=()=>{const b=cerca();if(!b){draw(true);return false}S=b.z;mossi++;draw(true);return !!cerca()};
  const draw=user=>{const [n,q,p]=S,E=[['A','B',n+p,10+n+p,'10 + n'],['B','D',n,60+.1*n,'60 + 0,1n'],['A','C',q,60+.1*q,'60 + 0,1n'],['C','D',q+p,10+q+p,'10 + n']];if(aperta)E.push(['B','C',p,10+.1*p,'10 + 0,1n']);let s='';E.forEach(([a,b,k,t,f])=>{const [x1,y1]=N[a],[x2,y2]=N[b],corto=f==='10 + n',c=corto?(k>=35?RED:ORG):'#58C4DD',up=(a==='A'&&b==='B')||(a==='B'&&b==='D'),v=a==='B'&&b==='C',mx=(x1+x2)/2,my=(y1+y2)/2;s+=freccia(x1,y1,x2,y2,{c,w:2+k*.32,r1:20,r2:24,h:14+k*.22})+lbl(mx+(v?14:0),my+(v?0:up?-30:28),k+' auto',c,{s:15,w:700,a:v?'start':'middle'})+lbl(mx+(v?14:0),my+(v?19:up?-12:46),nm(Math.round(t*10)/10)+' min','#ddd',{s:14,a:v?'start':'middle'})});Object.keys(N).forEach(k=>{s+=nodo(N[k][0],N[k][1],k,{r:19,f:'#0d1418',c:'#fff'})});svg.innerHTML=s;
    const t=T(...S),B=barre([['per B',t[0],TEAL,nm(Math.round(t[0]*10)/10)],['per C',t[1],TEAL,nm(Math.round(t[1]*10)/10)]].concat(aperta?[['B e poi C',t[2],YEL,nm(Math.round(t[2]*10)/10)]]:[]),{max:140,l:78});tb.setAttribute('viewBox','0 0 '+B.W+' '+B.H);tb.innerHTML=B.s;const b=cerca(),tot=n*t[0]+q*t[1]+(aperta?p*t[2]:0);
    u.innerHTML='Percorsi: '+n+' per B, '+q+' per C'+(aperta?', '+p+' con la scorciatoia':'')+'. Tempo totale '+mil(tot)+'. '+(b?'Chi passa '+['da B','da C','dalla scorciatoia'][b.i]+' risparmierebbe '+nm(Math.round(b.g*10)/10)+' minuti cambiando.':aperta?male('Equilibrio')+': tutti a 112 minuti, 9 in più di prima.':bene('Equilibrio')+': tutti a 103 minuti.');if(user)m(aperta&&!b)};draw(false)})();
/* elettore mediano */
(function(){const h=$('#mediano16'),A=assi({W:460,H:250,x:[0,1],y:[0,2.5],l:20,r:20,t:26,b:44}),svg=tela(460,250,'Distribuzione degli elettori e posizioni dei due candidati','34rem'),u=out(),f=x=>.68*Math.exp(-(((x-.27)/.13)**2)/2)/(.13*2.5066)+.32*Math.exp(-(((x-.72)/.1)**2)/2)/(.1*2.5066),N=1000,F=[0];for(let i=1;i<=N;i++)F.push(F[i-1]+f((i-.5)/N)/N);const Z=F[N];const cum=x=>F[Math.round(clamp(x,0,1)*N)]/Z;let x=.5;
  h.append(svg,cur('la tua posizione',0,1,.005,x,v=>{x=v;draw(true)},v=>nm(Math.round(v*1000)/1000)),u);const m=missione(h,'mediano','Trova la posizione che l\'altro non può battere.');
  const area=(a,b,c)=>{let p='M'+A.X(a)+' '+A.Y(0);for(let i=0;i<=80;i++){const z=a+(b-a)*i/80;p+='L'+A.X(z).toFixed(1)+' '+A.Y(f(z)).toFixed(1)}return '<path d="'+p+'L'+A.X(b)+' '+A.Y(0)+'Z" fill="'+c+'" fill-opacity=".45"/>'};
  const draw=user=>{const L=cum(x),pari=Math.abs(L-.5)<=.011,y=pari?x:L>.5?x-.005:x+.005,md=(x+y)/2,mio=pari?.5:L>.5?1-cum(md):cum(md);let s=pari?area(0,1,PUR):area(0,md,x<y?PINK:BLUE)+area(md,1,x<y?BLUE:PINK);s+=A.curva(f,'#fff',2.2)+line(A.X(0),A.Y(0),A.X(1),A.Y(0),'#fff',1.4)+tx(A.X(0),A.Y(0)+19,'0, sinistra',{s:13,f:GRAY,a:'start'})+tx(A.X(1),A.Y(0)+19,'1, destra',{s:13,f:GRAY,a:'end'});
    s+=line(A.X(x),A.Y(0),A.X(x),20,PINK,2.6)+punto(A.X(x)-(pari?5:L>.5?-5:5),A.Y(0),8,PINK,' stroke="#000" stroke-width="2"')+punto(A.X(y)+(pari?5:L>.5?-5:5),A.Y(0),8,BLUE,' stroke="#000" stroke-width="2"')+lbl(clamp(A.X(x),50,410),15,'tu: '+nm(Math.round(mio*1000)/10)+'%',PINK,{s:14.5,w:700});svg.innerHTML=s;u.innerHTML='A sinistra della tua posizione c\'è il '+Math.round(L*100)+'% degli elettori. '+(pari?bene('Sei sulla mediana')+': all\'altro conviene solo copiarti, e pareggiate.':'L\'altro si mette appena a '+(L>.5?'sinistra':'destra')+' e '+male('ti batte')+'.');if(user)m(pari)};draw(false)})();
/* voto strategico */
(function(){const h=$('#voto16'),P={L:['B','S','T'],M:['S','B','T'],C:['T','S','B']},NO={B:'Bustamante',S:'Schwarzenegger',T:'McClintock'},Q={L:['Liberali',34,BLUE],M:['Moderati',33,PUR],C:['Conservatori',33,ORG]},svg=tela(460,210,'Voti per ciascun candidato','30rem'),u=out(),V={L:'B',M:'S',C:'T'};
  const vince=v=>{const t={B:0,S:0,T:0};for(const k in v)t[v[k]]+=Q[k][1];return ['B','S','T'].sort((a,b)=>t[b]-t[a])[0]},pay=(k,v)=>2-P[k].indexOf(v[k])+2*(2-P[k].indexOf(vince(v)));const box=el('div','trio');box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:1rem;width:100%';const gs={};
  ['L','M','C'].forEach(k=>{gs[k]=scelta('<b class="k-'+NAME[Q[k][2]]+'">'+Q[k][0]+'</b><br>'+P[k].join(' ≻ '),['B','S','T'].map(z=>[z,z]),V[k],z=>{V[k]=z;gs[k].set(z);draw(true)});box.append(gs[k])});h.append(box,svg,u);const m=missione(h,'voto','Trova tre voti che siano un equilibrio di Nash.');
  const draw=user=>{const w=vince(V);let s='';['B','S','T'].forEach((z,i)=>{const x=60+i*130;let y=160;['L','M','C'].forEach(k=>{if(V[k]===z){y-=Q[k][1]*1.35;s+=rect(x,y.toFixed(1),80,(Q[k][1]*1.35-2).toFixed(1),Q[k][2],null,' rx="5" fill-opacity=".8"')}});s+=tx(x+40,182,NO[z],{s:14.5,f:z===w?YEL:'#ddd',w:z===w?700:400})+(z===w?tx(x+40,202,'vince',{s:13.5,f:YEL}):'')});s+=line(40,160,430,160,'#777',1.4);svg.innerHTML=s;
    const d=[];['L','M','C'].forEach(k=>{const me=pay(k,V);let b=null;['B','S','T'].forEach(z=>{const q=pay(k,Object.assign({},V,{[k]:z}));if(q>me&&(!b||q>b[1]))b=[z,q]});if(b)d.push('i '+Q[k][0].toLowerCase()+' passerebbero a '+b[0]+' ('+b[1]+' invece di '+me+')')});u.innerHTML='Payoff: liberali <b>'+pay('L',V)+'</b>, moderati <b>'+pay('M',V)+'</b>, conservatori <b>'+pay('C',V)+'</b>. '+(d.length?d[0][0].toUpperCase()+d.join('; ').slice(1)+'.':bene('Nessun blocco vuole cambiare')+': è un equilibrio.');if(user)m(!d.length)};draw(false)})();
};
LAB[16]=function(){const h=$('#lab16');if(!h)return;const win=sfida(h,'leader','più di 750 000 euro in otto mesi'),svg=tela(560,190,'Profitto mese per mese','38rem'),u=out(),go=pieno('Produci'),rs=btn('Ricomincia');let q=300,L=[],prec=null;const c=cur('i tuoi mattoni, q₁',0,900,5,q,v=>{q=v},nm);h.append(svg,c,riga(go,rs),u);
  const draw=()=>{let s=line(20,150,545,150,'#777',1.4),t=0;L.forEach((r,i)=>{t+=r.u;const x=26+i*65,k=clamp(r.u/1000,-40,120);s+=rect(x,(k>=0?150-k:150).toFixed(1),44,Math.max(1,Math.abs(k)).toFixed(1),r.u>90000?GRN:r.u<0?RED:PINK,null,' rx="4"')+tx(x+22,(k>=0?142-k:166-k).toFixed(1),mil(r.u/1000),{s:13.5,w:600})+tx(x+22,k<0?184:168,r.a+' / '+Math.round(r.b),{s:12.5,f:GRAY})});for(let i=L.length;i<8;i++)s+=tx(48+i*65,168,'mese '+(i+1),{s:12.5,f:'#666'});svg.innerHTML=s;const f=L.length===8;go.disabled=f;const nx=prec===null?300:BR(prec);
    u.innerHTML=(L.length?'Totale <b>'+mil(t)+'</b> euro in '+L.length+(L.length===1?' mese':' mesi')+'. ':'Sotto ogni barra: i tuoi mattoni e i suoi. ')+(f?(t>750000?bene('Obiettivo raggiunto')+': produrre più di 300 spinge l\'altra impresa a ridursi.':male('Non basta')+'. Che cosa fa l\'altra se un mese produci molto?'):'Il mese '+(L.length+1)+' l\'altra impresa produrrà '+nm(Math.round(nx*10)/10)+'.');if(f&&t>750000)win()};
  go.onclick=()=>{const b=prec===null?300:BR(prec);L.push({a:q,b,u:Math.max(-100*q,U1(q,b))});prec=q;draw()};rs.onclick=()=>{L=[];prec=null;draw()};draw()};
EX['16a']=()=>({q:'Un altro duopolio di Cournot: il prezzo è \\(p = 120 - q_1 - q_2\\) e ogni pezzo costa 30. Quanto produce ciascuna impresa in equilibrio? E quanto guadagna?',f:[{l:'quantità di ciascuna',a:30,t:.01},{l:'profitto di ciascuna',a:900,t:.5}],h:'Deriva \\((120-q_1-q_2)q_1-30q_1\\) rispetto a \\(q_1\\), poi usa la simmetria.',s:'\\(90-2q_1-q_2=0\\); con \\(q_1=q_2\\) si ha \\(3q=90\\), quindi 30 a testa. Il prezzo è 60 e il profitto \\((60-30)\\cdot 30=900\\).'});
EX['16b']=()=>({q:'Con la strada nuova aperta, il comune convince 25 persone a passare per B, 25 per C e solo 10 a usare la scorciatoia. Quanti minuti ci mette chi passa per B? E chi usa la scorciatoia?',f:[{l:'chi passa per B (minuti)',a:107.5,t:.05},{l:'chi usa la scorciatoia (minuti)',a:101,t:.05}],h:'\\(T_{ABD}=70+1{,}1n+p\\) e \\(T_{ABCD}=30+n+m+2{,}1p\\).',s:'\\(70+27{,}5+10=107{,}5\\) e \\(30+50+21=101\\). Chi usa la scorciatoia arriva prima, quindi altri vorranno imitarlo: non è un equilibrio.'});
MAPPA[16]={c:'Nash al lavoro: cinque casi',r:[{t:'Cournot: quantità',c:PINK,v:['BR = 450 − metà dell\'altra','equilibrio (300, 300)','mettendosi d\'accordo farebbero 225 a testa']},{t:'Bertrand: prezzi',c:ORG,v:['si scende sempre sotto l\'altro','equilibrio: prezzo = costo','profitti a zero']},{t:'Braess: strade',c:TEAL,v:['da 103 a 112 minuti','ognuno ignora il ritardo che causa','più scelte, equilibrio peggiore']},{t:'Elettore mediano',c:PUR,v:['i candidati convergono','alla mediana, non al centro']},{t:'Voto strategico',c:GRN,v:['il voto sincero può non essere equilibrio','conta se il tuo blocco è decisivo']}]};
QZ['16a']=()=>[{q:'Nel duopolio di Bertrand i prezzi sono 300 e 300. Perché non è un equilibrio?',o:['Perché i profitti sono zero','Perché ognuna, scendendo a 299, venderebbe a tutti invece che a metà','Perché conviene alzare il prezzo','Perché il prezzo è sotto il costo'],a:1,e:'Il guadagno per mattone scende di un euro, i clienti raddoppiano. Lo stesso vale per ogni prezzo uguale sopra 100.',h:'Confronta il profitto a 300 con metà mercato e a 299 con tutto il mercato.'}];
QZ['16b']=()=>[{q:'In (B, S, S) i liberali prendono 4 e vorrebbero che vincesse Bustamante. Perché non cambiano voto?',o:['Perché preferiscono Schwarzenegger','Perché sono il blocco più piccolo','Perché il voto è segreto','Perché da soli non possono cambiare il vincitore, e votare Bustamante è già il loro preferito'],a:3,e:'Due blocchi su tre votano S. Qualunque cosa facciano, vince S: tanto vale prendersi i 2 punti del voto preferito.',h:'Se i liberali cambiano voto, chi vince?'}];
QZ['16']=()=>[
 {q:'Nel duopolio di Cournot l\'impresa 2 produce 200. Quanto conviene produrre alla 1?',o:['300','250','350','400'],a:2,e:'\\(450 - 200/2 = 350\\).',h:'Usa la formula della miglior risposta.'},
 {q:'Perché le due imprese di Cournot non restano a (225, 225)?',o:['Perché ognuna, se l\'altra resta a 225, guadagna di più producendo 337,5','Perché lì i profitti sono più bassi','Perché il prezzo è sotto il costo','Perché è vietato'],a:0,e:'\\(BR(225) = 337{,}5\\). È lo stesso problema del dilemma del prigioniero.',h:'Calcola la miglior risposta a 225.'},
 {q:'Che cosa dice il paradosso di Braess?',o:['Che le strade nuove sono sempre inutili','Che i pendolari sono irrazionali','Che il traffico si divide sempre a metà','Che in equilibrio un\'opzione in più può peggiorare tutti'],a:3,e:'Ognuno sceglie il meglio per sé e ignora il ritardo che causa agli altri. Con più opzioni l\'equilibrio cambia, e non per forza in meglio.',h:'Confronta 103 e 112.'},
 {q:'Il 60% degli elettori sta fra 0 e 0,3, gli altri fra 0,3 e 1. Dove sta l\'equilibrio dei due candidati?',o:['In un punto sotto 0,3','In 0,5','In un punto sopra 0,3','Ai due estremi'],a:0,e:'La mediana lascia metà elettori a sinistra: siccome il 60% sta prima di 0,3, la si trova prima di 0,3.',h:'Dove si arriva al 50% contando da sinistra?'},
 {q:'Cournot e Bertrand hanno le stesse imprese e gli stessi costi. Perché i profitti sono così diversi?',o:['Perché in Bertrand la domanda è più bassa','Perché in Cournot le imprese si accordano','Perché cambia la variabile che si sceglie: con i prezzi basta un ritocco per prendere tutti i clienti','Perché in Bertrand le imprese non massimizzano il profitto'],a:2,e:'Con le quantità, produrre un po\' di più ruba poco all\'altra. Con i prezzi, scendere di un soffio ruba tutto.',h:'Che cosa succede ai clienti se ritocchi appena la tua mossa?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,affianca,sfida,rect,line,lbl,punto,nm,mat,migliori,alb,ritroso,moto,calmo}=GI;
STELLE[17]=['minaccia','indietro','regole','sottogiochi','spe','sfida|micro|fiammiferi'];
INIT[17]=function(){
/* gioco dell'ingresso */
(function(){const h=$('#entrata17'),N={a:{x:60,y:120,p:'1',dx:-4},o:{x:230,y:196,pay:[0,4]},b:{x:240,y:70,p:'2'},c:{x:430,y:26,pay:[2,2]},g:{x:430,y:122,pay:[-1,-1]}},E=[['a','b','entra'],['a','o','resta fuori',{dy:26,dx:-12}],['b','c','si adatta'],['b','g','guerra']],svg=tela(500,220,'Albero del gioco dell\'ingresso','32rem'),u=out();let x='b',y='c';
  const s1=scelta('Tu (giocatore 1)',[['b','entra'],['o','resta fuori']],x,v=>{x=v;s1.set(v);draw(true)}),s2=scelta('Lui, se entri (giocatore 2)',[['c','si adatta'],['g','guerra']],y,v=>{y=v;s2.set(v);draw(true)});h.append(svg);affianca(h,s1,s2);h.append(u);const m=missione(h,'minaccia','Trova l\'equilibrio di Nash che si regge su una minaccia vuota.');
  const pay=(p,q)=>p==='o'?[0,4]:N[q].pay;const draw=user=>{const e=pay(x,y),d1=pay(x==='b'?'o':'b',y)[0]>e[0],d2=pay(x,y==='c'?'g':'c')[1]>e[1],ne=!d1&&!d2;svg.innerHTML=alb(N,E,{on:(a,b)=>a==='a'?b===x&&YEL:b===y?(x==='b'?YEL:P2C):null,off:(a,b)=>a==='a'&&b!==x});
    u.innerHTML='Payoff ('+nm(e[0])+', '+nm(e[1])+'). '+(ne?bene('Equilibrio di Nash')+'. ':male('Non è un equilibrio')+': '+(d1?'a te conviene cambiare':'a lui conviene cambiare')+'. ')+(y==='g'?'Se entrassi davvero, la guerra gli darebbe −1 invece di 2: '+male('minaccia non credibile')+'.':'Se entri, adattarsi è davvero la sua scelta migliore: '+bene('credibile')+'.');if(user)m(ne&&y==='g')};draw(false)})();
/* induzione a ritroso */
ritroso($('#indietro17'),{W:560,H:330,ps:17,N:{r:{x:40,y:166,p:'1',nv:0,vx:0,vy:30},u:{x:180,y:86,p:'2',vx:8,vy:30},d:{x:180,y:246,p:'2',vx:0,vy:-24,dy:28},c:{x:330,y:204,p:'1',vx:-4,vy:34},t1:{x:300,y:44,pay:[1,4]},t2:{x:300,y:124,pay:[5,2]},t3:{x:470,y:172,pay:[3,3]},t4:{x:470,y:240,pay:[2,0]},t5:{x:300,y:300,pay:[6,2]}},E:[['r','u','U'],['r','d','D'],['u','t1','A'],['u','t2','B'],['d','c','C'],['d','t5','D'],['c','t3','E'],['c','t4','F']],id:'indietro',testo:'Risolvi l\'albero dal fondo all\'inizio.',fine:'Equilibrio: il giocatore 1 gioca D ed E, il 2 gioca A dopo U e C dopo D. Esito (3, 3).'});
/* regole degli alberi */
(function(){const h=$('#regole17'),n=(x,y,p)=>punto(x,y,6.5,'#fff')+(p?lbl(x,y-14,p,GI.coloreG(p),{s:16,w:700}):''),r=(x1,y1,x2,y2,t,dy)=>GI.freccia(x1,y1,x2,y2,{c:'#9aa3a9',w:2,r1:7,r2:4,h:9})+(t?lbl((x1+x2)/2,(y1+y2)/2+(dy===undefined?-8:dy),t,'#fff',{s:15}):''),tr=(x,a,b)=>line(x,a,x,b,'#fff',1.8,' stroke-dasharray="5 5"');
  const Z=[['Un solo nodo prima di ogni nodo',r(50,100,160,50,'U')+r(50,100,160,150,'D',20)+r(160,50,270,100,'A')+r(160,150,270,100,'B',20)+n(50,100,'1')+n(160,50,'2')+n(160,150)+n(270,100,'1')+r(270,100,360,60,'')+r(270,100,360,140,''),1,'Due strade diverse portano allo stesso nodo: si sono ricongiunte.'],
   ['Nomi diversi',r(70,100,230,40,'A')+r(70,100,230,100,'B')+r(70,100,230,160,'A',20)+n(70,100,'1'),1,'Dallo stesso nodo escono due rami con lo stesso nome, A.'],
   ['Stesso giocatore',tr(180,50,150)+r(60,100,180,50,'')+r(60,100,180,150,'')+n(60,100,'1')+n(180,50,'1')+n(180,150)+lbl(180,176,'2',P2C,{s:16,w:700})+r(180,50,320,22,'')+r(180,50,320,78,'')+r(180,150,320,122,'')+r(180,150,320,178,''),1,'La linea tratteggiata unisce un nodo del giocatore 1 e uno del 2.'],
   ['Stesse azioni',tr(180,50,150)+r(60,100,180,50,'')+r(60,100,180,150,'')+n(60,100,'1')+n(180,50,'2')+n(180,150)+r(180,50,320,22,'')+r(180,50,320,78,'')+r(180,150,320,116,'')+r(180,150,320,150,'')+r(180,150,320,184,''),1,'In alto le azioni sono due, in basso tre: contandole, il giocatore 2 capirebbe dove si trova.'],
   ['',tr(180,50,150)+r(60,100,180,50,'U')+r(60,100,180,150,'D',20)+n(60,100,'1')+n(180,50,'2')+n(180,150)+r(180,50,320,22,'X')+r(180,50,320,78,'Y',18)+r(180,150,320,122,'X')+r(180,150,320,178,'Y',18),0,'Tutto in ordine: il giocatore 2 non vede la mossa di 1, ed è un gioco simultaneo.'],
   ['',tr(180,50,150)+r(60,100,180,50,'U')+r(60,100,180,150,'D',20)+n(60,100,'1')+n(180,50,'1')+n(180,150)+r(180,50,320,22,'X')+r(180,50,320,78,'Y',18)+r(180,150,320,122,'X')+r(180,150,320,178,'Y',18),2,'Le regole sono rispettate, ma il giocatore 1 ha dimenticato la propria mossa.']];
  const svg=tela(390,200,'Un albero di gioco da giudicare','26rem'),t=el('div','pick'),u=out(),B=['Scritto bene','Viola una regola','Manca la memoria'].map((x,i)=>{const b=btn(x);b.onclick=()=>dai(i);return b}),nx=pieno('Avanti');h.append(t,svg,riga(...B,nx),u);const m=missione(h,'regole','Giudica tutti e sei gli alberi senza sbagliare.');let k=0,ok=0;const O=[4,0,2,5,1,3];
  const draw=()=>{t.textContent='Albero '+(k+1)+' di 6';svg.innerHTML=Z[O[k]][1];nx.hidden=true;B.forEach(b=>{b.disabled=false});u.innerHTML='Che cosa ne pensi?'};const dai=i=>{const z=Z[O[k]],g=[1,1,1,1,0,2][O[k]]===i;if(g)ok++;u.innerHTML=(g?bene('Giusto'):male('No'))+'. '+z[3]+(k===5?' Risultato: '+ok+' su 6.':'');B.forEach(b=>{b.disabled=true});nx.hidden=false;nx.textContent=k===5?'Ricomincia':'Avanti';if(k===5)m(ok===6)};nx.onclick=()=>{if(k===5){k=0;ok=0}else k++;draw()};draw()})();
/* sottogiochi: albero a tre giocatori */
(function(){const h=$('#sotto17'),N={r:{x:40,y:180,p:'1',ty:26,t:'inizio'},x:{x:170,y:92,p:'2',t:'x',dy:-20,ty:32},v:{x:170,y:268,p:'2',t:'v',dy:-20,ty:32},y:{x:310,y:46,p:'1',t:'y',ty:30,tx:-6},z:{x:310,y:138,p:'3',t:'z',tx:-20,ty:24,dy:-20},w:{x:310,y:226,p:'3',t:'w',tx:-20,ty:24,dy:-20,dx:-12},a:{x:440,y:22,pay:[3,3,6]},b:{x:440,y:72,pay:[1,5,7]},c:{x:440,y:114,pay:[2,0,3]},d:{x:440,y:164,pay:[7,7,2]},e:{x:440,y:202,pay:[0,6,1]},f:{x:440,y:252,pay:[8,6,0]},g:{x:310,y:316,pay:[6,2,4]}},E=[['r','x','U'],['r','v','D'],['x','y','A'],['x','z','B'],['v','w','C'],['v','g','D'],['y','a','E'],['y','b','F'],['z','c','G'],['z','d','H'],['w','e','G'],['w','f','H']];
  const svg=tela(540,336,'Albero con tre giocatori: tocca i nodi che danno inizio a un sottogioco','36rem'),u=out();const rs=btn('Ricomincia');h.append(svg,riga(rs),u);rs.onclick=()=>{si.clear();no.clear();draw(null,false)};const m=missione(h,'sottogiochi','Tocca tutti i nodi che danno inizio a un sottogioco, e solo quelli.');const si=new Set(),no=new Set(),nomi={r:'Dal nodo iniziale',x:'Da x',v:'Da v',y:'Da y',z:'Da z',w:'Da w'};
  const W={r:'parte il gioco intero, che è sempre un sottogioco',y:'parte un sottogioco: dopo ci sono solo E e F, e nessuna linea tratteggiata lo lega al resto',x:'no: dopo x c\'è z, legato a w, che non viene dopo x',v:'no: dopo v c\'è w, legato a z, che non viene dopo v',z:'no: z è legato a w, e il giocatore 3 non li distingue',w:'no: w è legato a z, e il giocatore 3 non li distingue'};
  const draw=(k,user)=>{let s=alb(N,E,{info:[['z','w']],ic:0,ps:16,nodo:id=>si.has(id)?{f:GRN,c:'#fff'}:no.has(id)?{f:RED,c:'#fff'}:{}});['r','x','v','y','z','w'].forEach(id=>{s+='<g class="tocca" data-t="'+id+'">'+punto(N[id].x,N[id].y,20,'#fff',' fill-opacity="0"')+(si.has(id)||no.has(id)?'':punto(N[id].x,N[id].y,13,'none',' stroke="'+YEL+'" stroke-opacity=".7" stroke-width="1.8" stroke-dasharray="3 4"'))+'</g>'});svg.innerHTML=s;u.innerHTML=k?nomi[k]+' '+(k==='r'||k==='y'?bene(W[k]):male(W[k]))+'.':'Sei nodi da controllare.';if(user&&si.size===2&&no.size)u.innerHTML+=' Li hai trovati, ma hai toccato anche nodi sbagliati: ricomincia per la stella.';if(user)m(si.size===2&&no.size===0)};toccabile(svg,k=>{if(k==='r'||k==='y')si.add(k);else{no.add(k)}draw(k,true)});draw(null,false)})();
/* esempio di SPE */
(function(){const h=$('#spe17'),N={r:{x:36,y:86,p:'1'},n:{x:150,y:50,p:'1'},a:{x:266,y:24,p:'2'},b:{x:266,y:92},D:{x:150,y:140,pay:[2,6]},p1:{x:372,y:8,pay:[3,4]},p2:{x:372,y:42,pay:[1,4]},p3:{x:372,y:76,pay:[2,1]},p4:{x:372,y:112,pay:[2,0]}},E=[['r','n','U'],['r','D','D'],['n','a','A'],['n','b','B'],['a','p1','X'],['a','p2','Y'],['b','p3','X'],['b','p4','Y']];Object.keys(N).forEach(k=>{N[k].y+=18});
  const G=[[[3,4],[1,4]],[[2,1],[2,0]],[[2,6],[2,6]],[[2,6],[2,6]]],R=['UA','UB','DA','DB'],S=G.slice(0,2),q=migliori(G),z=migliori(S),tv=tela(450,176,'Albero dell\'esempio','32rem'),g1=tela(230,230,'Matrice del gioco intero: tocca una casella','15rem'),g2=tela(230,140,'Matrice del sottogioco','15rem'),u=out(),a=el('div'),b=el('div');a.append(el('div','pick','Gioco intero'),g1);b.append(el('div','pick','Sottogioco dopo U'),g2);[a,b].forEach(d=>{d.style.cssText='display:flex;flex-direction:column;align-items:center;gap:.4rem;width:100%'});h.append(tv);affianca(h,a,b);h.append(u);const m=missione(h,'spe','Trova i tre equilibri di Nash, e poi tocca l\'unico che è perfetto nei sottogiochi.');const ne=new Set();let c=[2,1];
  const draw=user=>{const [i,j]=c,k=i%2,isN=q.b1[i][j]&&q.b2[i][j],isS=z.b1[k][j]&&z.b2[k][j];if(isN&&user)ne.add(i+','+j);tv.innerHTML=alb(N,E,{info:[['a','b']],ic:0,on:(x,y)=>x==='r'?(y===(i<2?'n':'D')&&YEL):x==='n'?y===(k?'b':'a')&&(i<2?YEL:P1C):y===(x==='a'?['p1','p2']:['p3','p4'])[j]&&(i<2&&x===(k?'b':'a')?YEL:P2C)});
    const M=mat({rows:R,cols:['X','Y'],cells:G,lw:54,rh:42,tt:'c',b1:(x,y)=>x===i&&y===j&&q.b1[x][y],b2:(x,y)=>x===i&&y===j&&q.b2[x][y],fill:(x,y)=>x===i&&y===j?'#24313a':ne.has(x+','+y)?'#1d3a17':0,st:(x,y)=>x===i&&y===j?YEL:0}),L=mat({rows:['A','B'],cols:['X','Y'],cells:S,rh:42,b1:(x,y)=>x===k&&y===j&&z.b1[x][y],b2:(x,y)=>x===k&&y===j&&z.b2[x][y],fill:(x,y)=>x===k&&y===j?(isS?'#1d3a17':'#3a1916'):0,st:(x,y)=>x===k&&y===j?YEL:0});g1.setAttribute('viewBox','0 0 '+M.W+' '+M.H);g1.innerHTML=M.s;g2.setAttribute('viewBox','0 0 '+L.W+' '+L.H);g2.innerHTML=L.s;
    u.innerHTML='('+R[i]+', '+'XY'[j]+'): '+(isN?bene('equilibrio di Nash')+' del gioco intero':male('non è un equilibrio')+' del gioco intero')+'; nel sottogioco ('+'AB'[k]+', '+'XY'[j]+') '+(isS?bene('è un equilibrio'):male('non lo è')+': '+(!z.b1[k][j]?'il giocatore 1 passerebbe a '+'BA'[k]:'il giocatore 2 passerebbe a '+'YX'[j]))+'. Trovati '+ne.size+' su 3.';if(user)m(ne.size===3&&isN&&isS)};toccabile(g1,t=>{c=t.slice(1).split(',').map(Number);draw(true)});draw(false)})();
};
/* fiammiferi: si tolgono 1, 2 o 3, chi prende l'ultimo vince */
LAB[17]=function(){const h=$('#lab17');if(!h)return;const win=sfida(h,'fiammiferi','vinci tre partite di fila, scegliendo bene chi comincia'),Q=[9,12,15,10,16,13],svg=tela(560,110,'Fiammiferi sul tavolo','36rem'),t=el('div','pick'),u=out(),io=btn('Comincio io'),lui=btn('Comincia lui'),P=[1,2,3].map(k=>{const b=pieno('Togli '+k);b.onclick=()=>mossa(k,0);return b}),nx=pieno('Prossima partita');h.append(t,svg,riga(io,lui,...P,nx),u);let g=0,serie=0,n,fase,tolti=[],att=false;
  const draw=()=>{let s='';const M=Q[g%6];for(let i=0;i<M;i++){const x=24+i*(512/(M-1||1)),v=i<n,w=v?null:tolti[M-1-i];s+='<g opacity="'+(v?1:.28)+'">'+line(x,28,x,92,v?'#d9b98a':w?P2C:P1C,5,' stroke-linecap="round"')+punto(x,26,5.6,v?RED:w?P2C:P1C)+'</g>'}svg.innerHTML=s;t.textContent='Partita '+(serie+1)+' di 3. Fiammiferi: '+n;[io,lui].forEach(b=>{b.hidden=fase!=='chi'});P.forEach((b,i)=>{b.hidden=fase!=='gioco';b.disabled=att||i+1>n});nx.hidden=fase!=='fine'};
  const start=()=>{n=Q[g%6];tolti=[];fase='chi';att=false;u.innerHTML='Chi comincia?';draw()};
  const mossa=(k,w)=>{if(fase!=='gioco'||(w===0&&att))return;n-=k;for(let i=0;i<k;i++)tolti.push(w);if(n===0){fase='fine';if(w===0){serie++;u.innerHTML=bene('Hai preso l\'ultimo: hai vinto')+'. '+(serie===3?'I multipli di 4 sono la trappola: chi deve muovere da lì perde sempre.':'Vittorie di fila: '+serie+'.');if(serie===3){win();serie=0}}else{serie=0;u.innerHTML=male('L\'ultimo l\'ha preso lui')+'. Si ricomincia da zero vittorie. Guarda quanti ne restavano ogni volta che muovevi tu.'}g++;draw();return}
    if(w===0){att=true;u.innerHTML='Hai tolto '+k+'. Ne restano '+n+'. Tocca a lui…';draw();setTimeout(()=>{att=false;const r=n%4||1+(n*7+g)%3;mossa(Math.min(r,n),1)},calmo()?60:750)}else{u.innerHTML='Lui ne toglie '+k+'. Ne restano <b>'+n+'</b>: tocca a te.';draw()}};
  io.onclick=()=>{fase='gioco';u.innerHTML='Tocca a te.';draw()};lui.onclick=()=>{fase='gioco';att=true;u.innerHTML='Comincia lui…';draw();setTimeout(()=>{att=false;const r=n%4||1+(n*7+g)%3;mossa(r,1)},calmo()?60:750)};nx.onclick=start;start()};
EX['17a']=()=>({q:'Il giocatore 1 sceglie L o R. Dopo L il giocatore 2 sceglie fra (4, 1) e (0, 3). Dopo R sceglie fra (2, 2) e (5, 0). Qual è il payoff di ciascuno con l\'induzione a ritroso?',f:[{l:'payoff del giocatore 1',a:2,t:.001},{l:'payoff del giocatore 2',a:2,t:.001}],h:'Parti dalle due scelte del giocatore 2, e guarda solo i suoi payoff.',s:'Dopo L il giocatore 2 prende 3 invece di 1, quindi si finisce in (0, 3). Dopo R prende 2 invece di 0, quindi (2, 2). Il giocatore 1 confronta 0 e 2 e sceglie R: esito (2, 2). Il 4 e il 5 non li vedrà mai.'});
EX['17b']=()=>({q:'Il gioco della pubblicità delle slide. L\'impresa 1 sceglie \\(a \\in [0, 1]\\) e l\'impresa 2, dopo averla vista, esce o resta. Se esce i payoff sono \\((1 - a,\\ 0)\\); se resta \\((a - a^2,\\ 1/4 - a/2)\\). Se quando è indifferente l\'impresa 2 esce, quale \\(a\\) sceglie l\'impresa 1 nell\'equilibrio perfetto? E quanto guadagna?',f:[{l:'pubblicità a',a:.5,t:.001},{l:'payoff dell\'impresa 1',a:.5,t:.001}],h:'Per quali \\(a\\) l\'impresa 2 preferisce uscire? Fra quelli, quale conviene a 1?',s:'L\'impresa 2 resta se \\(1/4 - a/2 \\gt 0\\), cioè \\(a \\lt 1/2\\), ed esce da \\(1/2\\) in su. Se esce, a 1 conviene spendere il meno possibile: \\(a = 1/2\\), payoff \\(1/2\\). Se resta, il massimo di \\(a - a^2\\) è sotto \\(1/4\\). La slide chiede solo gli insiemi di strategie: il conto è nostro.'});
MAPPA[17]={c:'Questa minaccia è credibile?',r:[{t:'Il problema',c:RED,v:['Nash guarda i piani dall\'inizio','una minaccia mai messa in atto può sembrare ottima']},{t:'Razionalità sequenziale',c:YEL,v:['ottimo in ogni punto dell\'albero','anche dove non si arriva']},{t:'A ritroso',c:TEAL,v:['dal fondo all\'inizio','solo con informazione perfetta','Zermelo: scacchi, fiammiferi']},{t:'Alberi scritti bene',c:PUR,v:['un solo nodo prima di ogni nodo','insiemi: stesso giocatore, stesse azioni','memoria perfetta']},{t:'Sottogioco',c:ORG,v:['un nodo e tutto ciò che segue','non si taglia una linea tratteggiata']},{t:'SPE',c:GRN,v:['Nash in ogni sottogioco','scarta le minacce vuote']}]};
QZ['17a']=()=>[{q:'Nell\'esempio dell\'induzione a ritroso, perché bisogna dire che cosa farebbe il giocatore 2 dopo U, se poi U non viene giocata?',o:['Per completezza grafica','Perché è proprio quella risposta a rendere U una scelta peggiore di D','Perché U potrebbe essere giocata per errore del libro','Non bisogna dirlo'],a:1,e:'Dopo U il 2 sceglierebbe A, che dà 1 al giocatore 1. Se scegliesse B, U darebbe 5 e il giocatore 1 cambierebbe idea.',h:'Che cosa succederebbe se il giocatore 2 scegliesse B?'}];
QZ['17b']=()=>[{q:'Un gioco ha un solo sottogioco, quello intero. Che rapporto c\'è fra equilibri di Nash ed equilibri perfetti nei sottogiochi?',o:['Coincidono','Gli equilibri perfetti sono di meno','Non ci sono equilibri perfetti','Gli equilibri perfetti sono di più'],a:0,e:'L\'equilibrio perfetto chiede Nash in ogni sottogioco. Se ce n\'è uno solo, la richiesta è la stessa.',h:'Quante condizioni in più aggiunge l\'equilibrio perfetto, qui?'}];
QZ['17']=()=>[
 {q:'Nel gioco dell\'ingresso, che cosa non va in (resta fuori, guerra)?',o:['Non è un equilibrio di Nash','È inefficiente','Il giocatore 1 preferirebbe entrare','È un equilibrio di Nash, ma la guerra non sarebbe la scelta ottima se si entrasse'],a:3,e:'Dato che lui promette guerra, entrare darebbe −1: restare fuori è ottimo. Ma la promessa non verrebbe mantenuta.',h:'Controlla prima se è un equilibrio, poi guarda il nodo non raggiunto.'},
 {q:'Quale gioco si può risolvere con l\'induzione a ritroso semplice?',o:['Sasso, carta, forbici','La battaglia dei sessi','Gli scacchi, con abbastanza tempo','Un\'asta a buste chiuse'],a:2,e:'È finito e ognuno vede tutte le mosse. Negli altri tre si sceglie senza vedere la scelta dell\'altro.',h:'In quale non c\'è nessuna linea tratteggiata?'},
 {q:'Un nodo appartiene a un insieme di informazione con due nodi. Può dare inizio a un sottogioco?',o:['Sì, sempre','Solo se è il nodo iniziale','No, mai','Solo se il giocatore ha memoria perfetta'],a:2,e:'L\'altro nodo dell\'insieme non viene dopo di lui, quindi il taglio separerebbe due situazioni che chi muove non distingue.',h:'L\'altro nodo dell\'insieme viene dopo di lui?'},
 {q:'(DB, Y) nell\'esempio con due sottogiochi non è perfetto. Perché?',o:['Perché nel sottogioco, contro B, il giocatore 2 preferirebbe X','Perché D dà meno di U','Perché non è un equilibrio di Nash del gioco intero','Perché B è dominata'],a:0,e:'Se il giocatore 1 gioca B, X dà 1 al giocatore 2 e Y dà 0. In quel sottogioco (B, Y) non è un equilibrio.',h:'Guarda la riga B della matrice piccola.'},
 {q:'Memoria perfetta e informazione perfetta sono la stessa cosa?',o:['Sì','No: la seconda riguarda solo i giochi simultanei','No: la prima vale solo negli scacchi','No: la prima riguarda ricordare le proprie mosse e ciò che si è visto, la seconda vedere tutte le mosse fatte prima'],a:3,e:'In sasso, carta, forbici non vedi la mossa dell\'altro, ma ricordi benissimo la tua: memoria perfetta senza informazione perfetta.',h:'Pensa a un gioco simultaneo.'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,passi,freccia,assi,affianca,sfida,rect,line,lbl,punto,nm,alb,barre,ritroso}=GI;
STELLE[18]=['leader','impegno','ingresso','quattro','capacita','sfida|micro|primo'];
const mil=v=>(Math.round(v)<0?'−':'')+String(Math.abs(Math.round(v))).replace(/\B(?=(\d{3})+(?!\d))/g,' '),BR=q=>Math.max(0,(900-q)/2);
INIT[18]=function(){
(function(){const h=$('#leader18'),A=assi({W:460,H:270,x:[0,900],y:[0,115],l:54,r:16,b:44}),svg=tela(460,270,'Profitto dell\'impresa 1 in funzione della sua quantità','32rem'),bv=tela(340,88,'Quantità delle due imprese','24rem'),u=out();let q=300;h.append(svg,bv,cur('q₁, la tua quantità',0,900,5,q,v=>{q=v;draw(true)},nm),u);const m=missione(h,'leader','Trova la quantità che ti fa guadagnare di più.');
  const f=x=>(900-x)*x/2000;const draw=user=>{const r=BR(q);svg.innerHTML=A.base([0,150,300,450,600,750,900],[0,[50.625,'50,6'],[90,'90'],[101.25,'101']],'q₁','il tuo profitto, migliaia')+line(A.X(0),A.Y(90),A.X(900),A.Y(90),'#fff',1.6,' stroke-dasharray="6 5"')+A.curva(f,PINK,3)+punto(A.X(q),A.Y(f(q)),8,YEL,' stroke="#000" stroke-width="2"');const B=barre([['q₁',q,PINK,nm(q)],['q₂',r,BLUE,nm(r)]],{max:900,l:40});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;
    u.innerHTML='L\'altra risponde con '+nm(r)+'. Prezzo '+nm(1000-q-r)+'. Tu guadagni <b class="k-pink">'+mil(f(q)*1000)+'</b>, lei <b class="k-blue">'+mil(r*r)+'</b>. '+(q===450?bene('Non si può fare meglio')+'.':f(q)>90?'Più che scegliendo nello stesso momento.':'');if(user)m(q===450)};draw(false)})();
(function(){const h=$('#impegno18'),A=assi({W:400,H:330,x:[150,480],y:[150,480],l:50,r:14,t:12,b:46}),svg=tela(400,330,'Le due imprese rivedono le quantità a turno','27rem'),u=out(),P=[[450,225]];for(let i=0;i<8;i++){const [a,b]=P[i];P.push(i%2===0?[BR(b),b]:[a,BR(a)])}h.append(svg);const m=missione(h,'impegno','Lascia cambiare idea finché le due quantità distano meno di 5.');
  const draw=(k,user)=>{let s=A.base([150,225,300,375,450],[150,225,300,375,450],'q₁','q₂')+A.clip(A.poli([[600,150],[270,480]].map(([a,b])=>[BR(b),b]),P1C,2.6)+A.poli([[150,375],[480,210]],P2C,2.6));for(let i=0;i<k;i++)s+=freccia(A.X(P[i][0]),A.Y(P[i][1]),A.X(P[i+1][0]),A.Y(P[i+1][1]),{c:i%2?P2C:P1C,w:3,h:9});s+=punto(A.X(450),A.Y(225),6,'#fff',' stroke="#000"')+lbl(A.X(450),A.Y(225)+22,'con impegno','#fff',{s:13})+punto(A.X(P[k][0]),A.Y(P[k][1]),8,YEL,' stroke="#000" stroke-width="2"');svg.innerHTML=s;const [a,b]=P[k],e=v=>nm(Math.round(v*10)/10);u.innerHTML=(k===0?'Con l\'impegno: 450 e 225, e 101 250 euro all\'impresa 1.':(k%2?'L\'impresa 1 ci ripensa':'L\'impresa 2 risponde')+': '+e(a)+' e '+e(b)+'. L\'impresa 1 guadagna '+mil((900-a-b)*a)+'.')+(k===8?' Si torna a Cournot.':'');if(user)m(Math.abs(a-b)<5)};passi(h,8,draw,{ms:1100});h.append(u);h.append(h.querySelector('.mis'))})();
(function(){const h=$('#ingresso18'),svg=tela(520,220,'Albero dell\'ingresso con il costo c','33rem'),u=out();let c=3;h.append(svg,cur('c, costo per entrare',0,12,.1,c,v=>{c=v;draw(true)},v=>nm(Math.round(v*10)/10)),u);const m=missione(h,'ingresso','Trova il primo costo, a passi di 0,1, per cui conviene restare fuori.');
  const draw=user=>{const e=64/9-c,In=e>0,r=v=>Math.round(v*100)/100,N={a:{x:60,y:110,p:'1'},b:{x:270,y:52,pay:[r(e),r(64/9)]},o:{x:270,y:170,pay:[0,16]}},s=alb(N,[['a','b','entra'],['a','o','resta fuori']],{ps:20,on:(x,y)=>y===(In?'b':'o')&&YEL}).replace('>1</text>','>E</text>');svg.innerHTML=s+tx(300,80,'8/3 a testa, prezzo 8/3',{s:14,f:GRAY,a:'start'})+tx(300,198,'I produce 4, prezzo 4',{s:14,f:GRAY,a:'start'});u.innerHTML='Entrando incassa 7,11 e paga '+nm(Math.round(c*10)/10)+': '+(In?bene('conviene entrare')+'.':male('conviene restare fuori')+', e I resta monopolista.');if(user)m(Math.abs(c-7.2)<.01)};draw(false)})();
/* quattro sottogiochi della fabbrica */
(function(){const h=$('#quattro18'),L=[['I grande, E fuori',1e9,0,60],['I grande, E dentro',1e9,150,60],['I piccola, E fuori',150,0,35],['I piccola, E dentro',150,150,35]],bv=tela(340,88,'Profitti delle due imprese','24rem'),u=out(),fatti=new Set();let k=0,a=100,b=0;const c1=cur('quantità di I',0,400,5,a,v=>{a=Math.min(v,L[k][1]);c1.set(a);draw(true)},nm),c2=cur('quantità di E',0,400,5,b,v=>{b=Math.min(v,L[k][2]);c2.set(b);draw(true)},nm);
  const sc=scelta('Scegli la situazione',L.map((l,i)=>[i,l[0]]),0,v=>{k=v;sc.set(v);a=100;b=L[k][2]?60:0;c1.set(a);c2.set(b);draw(false)});h.append(sc,bv,c1,c2,u);const m=missione(h,'quattro','Trova l\'equilibrio in tutte e quattro le situazioni.');
  const draw=user=>{const [,ca,cb,F]=L[k];c2.hidden=!cb;const p=600-a-b,x=p*a-F*1000,y=cb?p*b-35000:0,ra=Math.min(ca,(600-b)/2),rb=cb?Math.min(cb,(600-a)/2):0,ne=Math.abs(ra-a)<.6&&Math.abs(rb-b)<.6;if(ne)fatti.add(k);const B=barre([['I',x/1000,PINK,mil(x)],['E',y/1000,BLUE,cb?mil(y):'fuori']],{min:-65,max:50,l:26});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;
    u.innerHTML='Prezzo '+nm(p)+'. '+(ne?bene('Equilibrio')+': I '+mil(x)+(cb?', E '+mil(y):'')+'.':(Math.abs(ra-a)>=.6?'I vorrebbe produrre '+nm(ra)+(ra===ca?', il suo limite':'')+'. ':'')+(Math.abs(rb-b)>=.6?'E vorrebbe produrre '+nm(rb)+(rb===cb?', il suo limite':'')+'.':''))+' Risolte: '+fatti.size+' su 4.';if(user)m(fatti.size===4)};draw(false)})();
(function(){const h=$('#riduci18');ritroso(h,{W:520,H:260,ps:17,N:{r:{x:50,y:130,p:'1',vy:30},g:{x:210,y:62,p:'2',vy:30},s:{x:210,y:198,p:'2',vy:-26,dy:28},a:{x:380,y:24,pay:[30,0]},b:{x:380,y:104,pay:[-9.375,-1.25]},c:{x:380,y:160,pay:[32.5,0]},d:{x:380,y:236,pay:[10,10]}},E:[['r','g','grande'],['r','s','piccola'],['g','a','fuori'],['g','b','dentro'],['s','c','fuori'],['s','d','dentro']],id:'capacita',testo:'Risolvi il gioco ridotto.',fine:'I costruisce grande, E resta fuori.'})})();
};
LAB[18]=function(){const h=$('#lab18');if(!h)return;const win=sfida(h,'primo','tre mercati di fila, un tentativo ciascuno'),Q=[{a:700,c:100,F:0},{a:560,c:80,F:0},{a:650,c:50,F:10000}],t=el('div','pick'),bv=tela(340,88,'Quantità delle due imprese','24rem'),u=out(),go=pieno('Produci'),nx=pieno('Avanti');let k=0,q=100,f=false,ok=false;const c=cur('la tua quantità',0,600,5,q,v=>{q=v},nm);h.append(t,bv,c,riga(go,nx),u);
  const altro=(z,x)=>{const n=z.a-z.c,r=Math.max(0,(n-x)/2);return z.F?(r*r>z.F?r:0):r},pi=(z,x)=>(z.a-z.c-x-altro(z,x))*x,best=z=>{let b=0;for(let x=0;x<=600;x+=5)b=Math.max(b,pi(z,x));return b};
  const start=()=>{const z=Q[k];f=false;t.innerHTML='Mercato '+(k+1)+' di 3: prezzo '+z.a+' − Q, costo '+z.c+' al pezzo'+(z.F?', costo fisso per l\'altra '+mil(z.F):'')+'.';bv.innerHTML='';const B=barre([['tu',0,PINK,'?'],['lei',0,BLUE,'?']],{max:600,l:40});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;go.hidden=false;nx.hidden=true;u.innerHTML='Un solo tentativo. '+(z.F?'L\'altra entra solo se il guadagno supera il costo fisso.':'Ragiona dal fondo: come risponderà?')};
  go.onclick=()=>{const z=Q[k],r=altro(z,q),x=pi(z,q),b=best(z);ok=x>=.99*b;const B=barre([['tu',q,PINK,nm(q)],['lei',r,BLUE,r?nm(r):'fuori']],{max:600,l:40});bv.innerHTML=B.s;u.innerHTML='Guadagni '+mil(x)+' su un massimo di '+mil(b)+'. '+(ok?bene('Perfetto')+(k===2?': produrre abbastanza da tenerla fuori rende più che lasciarla entrare.':'.'):male('Non basta')+'. '+(z.F?'Con abbastanza produzione l\'altra non copre il costo fisso: qual è la quantità minima?':'Il leader produce metà di (prezzo massimo meno costo).')+' Si ricomincia.');go.hidden=true;nx.hidden=false;nx.textContent=ok?(k===2?'Gioca ancora':'Mercato seguente'):'Ricomincia';if(ok&&k===2)win()};
  nx.onclick=()=>{k=ok?(k+1)%3:0;start()};start()};
EX['18a']=()=>({q:'Prezzo \\(120 - q_1 - q_2\\), costo 30 al pezzo, come nell\'esercizio della lezione 16. Ora però l\'impresa 1 sceglie per prima e l\'altra la vede. Quanto produce ciascuna? E quanto guadagna la prima?',f:[{l:'quantità dell\'impresa 1',a:45,t:.01},{l:'quantità dell\'impresa 2',a:22.5,t:.01},{l:'profitto dell\'impresa 1',a:1012.5,t:.6}],h:'La risposta dell\'impresa 2 è \\((90-q_1)/2\\). Mettila nel profitto della prima.',s:'\\(\\uu_1=(90-q_1)q_1/2\\), massimo a \\(q_1=45\\); \\(q_2=22{,}5\\). Il profitto è \\(45\\cdot 45/2=1012{,}5\\), contro i 900 di quando sceglievano insieme.'});
EX['18b']=()=>({q:'Nel gioco della fabbrica, supponi che quella piccola costi 30 000 euro invece di 35 000, per tutti e due. Quanto guadagna E se entra dopo che I ha costruito grande? E quanto guadagna I nell\'equilibrio perfetto?',f:[{l:'E, entrando dopo «grande»',a:3750,t:1},{l:'I, nell\'equilibrio',a:15000,t:1}],h:'Le quantità non cambiano: dopo «grande» 225 e 150, dopo «piccola» 150 e 150. Rifai i conti con il costo nuovo.',s:'Dopo «grande»: \\(225\\cdot 150-30\\,000=3750\\gt 0\\), quindi E entra comunque, e I farebbe \\(-9375\\). Dopo «piccola»: \\(300\\cdot 150-30\\,000=15\\,000\\) a testa. La fabbrica grande non scoraggia più, e I costruisce piccola.'});
MAPPA[18]={c:'Conviene muovere per primi?',r:[{t:'Stackelberg',c:PINK,v:['il leader prevede la risposta','450 e 225 invece di 300 e 300','l\'equilibrio contiene tutta la funzione di risposta']},{t:'Impegno',c:YEL,v:['conta non poter tornare indietro','a 225 si vorrebbe 337,5','un annuncio modificabile non vale']},{t:'Non sempre',c:RED,v:['sasso, carta, forbici: chi si mostra perde']},{t:'Ingresso',c:TEAL,v:['da solo 16, in due 64/9 a testa','si entra se c è sotto 64/9']},{t:'Capacità',c:ORG,v:['quattro sottogiochi','grande: E resta fuori','troppo grande per produrre, giusta per scoraggiare']}]};
QZ['18a']=()=>[{q:'L\'impresa 1 annuncia 450 sui giornali, ma può cambiare fino all\'ultimo minuto senza che l\'altra lo sappia. Che cosa ci aspettiamo?',o:['450 e 225','450 e 450','300 e 300','225 e 225'],a:2,e:'L\'annuncio non impegna: le quantità si decidono di fatto nello stesso momento, ed è il gioco di Cournot.',h:'L\'impresa 2 vede davvero la quantità dell\'altra?'}];
QZ['18b']=()=>[{q:'Se E fosse obbligata a entrare, quale fabbrica costruirebbe I?',o:['Grande','Piccola','Nessuna','È indifferente'],a:1,e:'Con E dentro in ogni caso, piccola dà 10 000 e grande −9 375. La fabbrica grande serve solo a tenerla fuori.',h:'Confronta i due payoff di I quando E entra.'}];
QZ['18']=()=>[
 {q:'Come si scrive l\'equilibrio perfetto nei sottogiochi di Stackelberg?',o:['(450, 225)','(300, 300)','\\(q_1 = 450\\) e \\(q_2 = 450 - q_1/2\\) solo per \\(q_1 = 450\\)','\\(q_1 = 450\\) e \\(s_2(q_1) = \\max\\{0, (900-q_1)/2\\}\\)'],a:3,e:'(450, 225) è l\'esito. La strategia dell\'impresa 2 è una funzione: una risposta per ogni quantità che potrebbe vedere.',h:'Che cos\'è una strategia per chi muove dopo aver visto la mossa dell\'altro?'},
 {q:'Rispetto a Cournot, in Stackelberg i clienti…',o:['stanno peggio: meno mattoni','stanno meglio: più mattoni e prezzo più basso','stanno uguale','stanno meglio solo se comprano dalla prima impresa'],a:1,e:'La quantità totale passa da 600 a 675, il prezzo da 400 a 325.',h:'Confronta quantità totale e prezzo nella tabella.'},
 {q:'Nel gioco dell\'ingresso con \\(c = 5\\), che cosa succede?',o:['Si entra, e l\'entrante guadagna circa 2,11','Si resta fuori','Si entra, e l\'entrante guadagna 7,11','È indifferente'],a:0,e:'\\(64/9 - 5 \\approx 2{,}11 \\gt 0\\).',h:'Confronta 5 con 64/9.'},
 {q:'Perché I costruisce una fabbrica grande anche se da solo ne farebbe una piccola?',o:['Perché costa meno','Perché vuole produrre 600 pezzi','Perché E lo minaccia','Perché la fabbrica grande rende l\'ingresso in perdita per E'],a:3,e:'Dopo «grande», entrando E perderebbe 1 250. Restando solo, I guadagna 30 000 invece dei 10 000 che avrebbe con E dentro.',h:'Che cosa fa E dopo ciascuna scelta?'},
 {q:'Quale di queste mosse dà un vantaggio perché è un impegno?',o:['Costruire un impianto che non si può rivendere','Dire «produrrò tantissimo»','Tenere segreta la quantità','Aspettare la mossa dell\'altro'],a:0,e:'È visibile e irrevocabile: cambia davvero che cosa converrà fare dopo.',h:'Quale delle quattro non si può ritrattare?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,assi,affianca,sfida,rect,line,lbl,punto,nm,alb}=GI;
STELLE[19]=['ultimatum','due','infinito','pirati','sfida|micro|offerte'];
const r2=v=>nm(Math.round(v*100)/100),r3=v=>nm(Math.round(v*1000)/1000);
/* torta divisa in due: quota di P1 in rosa, di P2 in azzurro */
const torta=(svg,a,b,ok,na,nb)=>{const W=440,x=20,w=400,k=x+w*a;svg.setAttribute('viewBox','0 0 440 92');svg.innerHTML=(ok?rect(x,26,(w*a).toFixed(1),36,PINK,null,' rx="7"')+rect(k.toFixed(1),26,(w*b).toFixed(1),36,BLUE,null,' rx="7"'):rect(x,26,w,36,'#14191d','#555',' rx="7" stroke-dasharray="6 5"')+tx(220,49,'niente per nessuno',{s:15,f:GRAY}))+tx(x,17,(na||'P1')+' '+r2(ok?a:0),{s:15,f:PINK,a:'start',w:600})+tx(x+w,17,(nb||'P2')+' '+r2(ok?b:0),{s:15,f:BLUE,a:'end',w:600})};
INIT[19]=function(){
(function(){const h=$('#ultimatum19'),svg=tela(440,92,'Come si divide il tesoro','32rem'),u=out();let m=.5,t=0;const sc=scelta('Come risponde P2',[[0,'accetta tutto'],[1,'accetta tutto tranne lo zero']],0,v=>{t=v;sc.set(v);draw(true)});h.append(sc,svg,cur('m, quanto offri a P2',0,1,.05,m,v=>{m=v;draw(true)},r2),u);const ms=missione(h,'ultimatum','Con un P2 che accetta tutto, trova l\'offerta che ti lascia di più.');
  const draw=user=>{const ok=!(t&&m===0);torta(svg,1-m,m,ok);u.innerHTML=ok?'P2 '+bene('accetta')+': '+r2(m)+' è '+(m>0?'meglio di 0':'lo stesso di 0')+'. Tu tieni <b>'+r2(1-m)+'</b>. '+(t&&m>0?'Ma con '+r3(m/2)+' terresti di più, e accetterebbe ancora: qui non esiste un\'offerta migliore di tutte.':m===0?bene('Non puoi avere di più')+'.':'Puoi scendere ancora.'):'P2 '+male('rifiuta')+' lo zero: il tesoro finisce in mare.';if(user)ms(t===0&&m===0)};draw(false)})();
(function(){const h=$('#due19'),svg=tela(560,250,'Albero della trattativa in due periodi','35rem'),u=out();let d=.8,m=.4;h.append(svg,cur('δ₂, pazienza di P2',.05,.95,.05,d,v=>{d=v;draw(true)},r2),cur('m¹, offerta di P1',0,1,.05,m,v=>{m=v;draw(true)},r2),u);const ms=missione(h,'due','Metti \\(\\delta_2\\) a 0,8, poi trova l\'offerta che lascia a P1 il massimo.');
  const draw=user=>{const si=m>=d-1e-9,N={a:{x:46,y:110,p:'1'},b:{x:190,y:110,p:'2'},s:{x:330,y:46,pay:[+r2(1-m).replace(',','.'),m]},n:{x:330,y:176,p:'2'},f:{x:470,y:176,pay:[0,d]}};svg.innerHTML=alb(N,[['a','b','offre '+r2(m)],['b','s','accetta'],['b','n','rifiuta'],['n','f','tiene tutto']],{ps:18,on:(x,y)=>x==='a'?YEL:x==='b'?y===(si?'s':'n')&&YEL:!si&&YEL})+tx(110,232,'primo periodo',{s:13.5,f:GRAY})+tx(400,232,'secondo periodo, scontato',{s:13.5,f:GRAY})+line(262,20,262,222,'#444',1.4,' stroke-dasharray="4 6"');
    u.innerHTML='Aspettare per P2 vale oggi '+r2(d)+'. L\'offerta '+r2(m)+' è '+(si?bene('accettata')+': P1 tiene '+r2(1-m)+(m>d+1e-9?', ma poteva offrire meno':', e non può fare meglio')+'.':male('rifiutata')+': P1 resta a zero.');if(user)ms(Math.abs(d-.8)<1e-9&&Math.abs(m-.8)<1e-9)};draw(false)})();
(function(){const h=$('#infinito19'),A=assi({W:340,H:310,x:[0,1],y:[0,1],l:46,r:14,t:12,b:46}),svg=tela(340,310,'Condizioni sulle due offerte','23rem'),tt=tela(440,92,'Divisione del tesoro','26rem'),u=out();let a=.9,b=.6;const c1=cur('δ₁, pazienza di P1',.05,.99,.01,a,v=>{a=v;draw(true)},r2),c2=cur('δ₂, pazienza di P2',.05,.99,.01,b,v=>{b=v;draw(true)},r2);affianca(h,svg,[tt,c1,c2]);h.append(u);const ms=missione(h,'infinito','Trova una coppia di pazienze per cui si divide a metà, entro un punto percentuale.');
  const draw=user=>{const D=1-a*b,m1=a*(1-b)/D,m2=b*(1-a)/D;svg.innerHTML=A.base([[0,'0'],[.5,'0,5'],[1,'1']],[[0,'0'],[.5,'0,5'],[1,'1']],'m₁, offerta a P1','m₂, offerta a P2')+A.curva(x=>b*(1-x),BLUE,3,'',2)+A.poli([[a,0],[0,1]],PINK,3)+punto(A.X(m1),A.Y(m2),8,YEL,' stroke="#000" stroke-width="2"');torta(tt,1-m2,m2,true,'P1','P2');
    u.innerHTML='P1 offre '+r3(m2)+' e tiene <b>'+r3(1-m2)+'</b>. '+(Math.abs(.5-m2)<=.01?bene('Praticamente metà e metà')+(a===b?': tutti e due pazientissimi.':': il vantaggio di chi comincia è compensato da una P2 più paziente.'):a>b?'P1 è più paziente e comincia per primo.':a<b?'P2 è più paziente, e recupera.':'Pazienti uguali: a P1 resta il vantaggio di chi comincia, 1/(1 + δ).');if(user)ms(Math.abs(.5-m2)<=.01)};draw(false)})();
/* pirati */
(function(){const h=$('#pirati19'),P=['A','B','C','D','E'],svg=tela(560,330,'Le proposte dei pirati, dal fondo','36rem'),u=out(),go=pieno('Proponi'),rs=btn('Ricomincia');let r,R,sel;h.append(svg,riga(go,rs),u);const ms=missione(h,'pirati','Risali fino ad A con le proposte migliori.');
  const base=[0,0,0,0,100],start=()=>{r=3;R={4:base};sel=new Set();draw('Propone D, e vota anche lui: gli basta il suo voto? Se sì, premi «Proponi» senza comprare nessuno.')};
  const prev=()=>R[r+1],costo=i=>prev()[i]+1;
  const draw=(t,user)=>{let s='';P.forEach((p,i)=>{s+=tx(150+i*84,22,p,{s:18,w:700,f:i===r?YEL:'#ddd'})});for(let k=4;k>=0;k--){const y=36+(4-k)*58,on=k===r,f=R[k];s+=tx(96,y+30,'propone '+P[k],{s:14,a:'end',f:on?YEL:f?'#ddd':'#555'});for(let i=0;i<5;i++){const x=112+i*84,m=i<k;let c='#12171b',v='',st=m?'#222':'#4a5359',tc='#fff';if(m){v='✕';tc='#333'}else if(f){v=f[i];if(f[i]>0)c=i===k?'#3a3a10':'#1d3a17'}else if(on){if(i===k){v=100-[...sel].reduce((a,j)=>a+costo(j),0);c='#3a3a10'}else if(sel.has(i)){v='+'+costo(i);c='#1d3a17';st=GRN}else{v='0';tc='#888'}}
      s+='<g'+(on&&i>k&&!f?' class="tocca" data-t="'+i+'"':'')+'>'+rect(x,y+4,76,46,c,st,' rx="8" stroke-width="1.6"')+tx(x+38,y+33,v,{s:17,f:tc,w:600})+'</g>'}}svg.innerHTML=s;go.disabled=r<0;u.innerHTML=t;if(user)ms(r<0)};
  toccabile(svg,t=>{const i=+t;if(r<0||i<=r)return;if(costo(i)>100){draw(P[i]+' al giro dopo avrebbe '+prev()[i]+' monete: non basta tutto il tesoro per comprarlo.',true);return}if(sel.has(i))sel.delete(i);else sel.add(i);const n=5-r,si=1+sel.size;draw(P[i]+' al giro dopo avrebbe '+prev()[i]+': '+(sel.has(i)?'ne offri '+costo(i)+'.':'non compri il suo voto.')+' Voti a favore: '+si+' su '+n+'.',true)});
  go.onclick=()=>{const n=5-r,si=1+sel.size,spesa=[...sel].reduce((a,j)=>a+costo(j),0);if(si*2<n){draw(male('Bocciata')+': '+si+' voti su '+n+'. '+P[r]+' finisce in mare. Compra almeno un altro voto.',true);return}
    const altri=P.map((_,i)=>i).filter(i=>i>r).map(costo).sort((a,b)=>a-b),k=Math.ceil(n/2)-1,min=altri.slice(0,k).reduce((a,b)=>a+b,0);if(spesa>min){draw('Passerebbe, ma '+P[r]+' spende '+spesa+' monete e ne bastano '+min+'. Compra i voti meno cari, e solo quelli che servono.',true);return}
    const v=P.map((_,i)=>i<r?0:sel.has(i)?costo(i):i===r?100-spesa:0);R[r]=v;const chi=P[r];r--;sel=new Set();draw(bene('Approvata')+': '+chi+' tiene '+v[r+1]+(spesa?' e compra '+P.filter((_,i)=>i>r+1&&v[i]>0).map((p,i)=>p).join(' e ')+'':'')+'. '+(r>=0?'Ora propone '+P[r]+': servono '+Math.ceil((5-r)/2)+' voti su '+(5-r)+', compreso il suo.':'A si salva con due monete in tutto.'),true)};rs.onclick=start;start()})();
};
LAB[19]=function(){const h=$('#lab19');if(!h)return;const win=sfida(h,'offerte','tre offerte giuste di fila'),Q=[['Due periodi, δ₁ = 0,9 e δ₂ = 0,7. Se non c\'è accordo al secondo, addio tesoro.',.7,'P2 al secondo periodo prenderebbe tutto, che oggi vale 0,7.'],['Tre periodi: propone P1, poi P2, poi di nuovo P1. δ₁ = 0,9 e δ₂ = 0,9.',.09,'Al terzo periodo P1 prende tutto; al secondo P2 deve offrirgli 0,9 e tiene 0,1; oggi quel 0,1 per lei vale 0,09.'],['Trattativa senza fine, δ₁ = δ₂ = 0,8.',.8*.2/.36,'m₂ = 0,8 · 0,2 / (1 − 0,64) = 0,444.']],t=el('p','ptq'),svg=tela(440,92,'Divisione del tesoro','30rem'),u=out(),go=pieno('Offri'),nx=pieno('Avanti');let k=0,m=.5,ok=false;const c=cur('offri a P2',0,1,.01,m,v=>{m=v;torta(svg,1-m,m,true)},r2);h.append(t,svg,c,riga(go,nx),u);
  const start=()=>{t.textContent='Trattativa '+(k+1)+' di 3. '+Q[k][0];go.hidden=false;nx.hidden=true;u.innerHTML='Un solo tentativo.';torta(svg,1-m,m,true)};
  go.onclick=()=>{const v=Q[k][1],si=m>=v-1e-9;ok=si&&m<=v+.0101;torta(svg,1-m,m,si);u.innerHTML=(!si?male('Rifiutata')+'. ':ok?bene('Accettata, e non potevi offrire meno')+'. ':male('Accettata, ma hai regalato '+Math.round((m-v)*100)+' punti')+'. ')+Q[k][2]+(ok?'':' Si ricomincia.');go.hidden=true;nx.hidden=false;nx.textContent=ok?(k===2?'Gioca ancora':'Trattativa seguente'):'Ricomincia';if(ok&&k===2)win()};nx.onclick=()=>{k=ok?(k+1)%3:0;start()};start()};
EX['19a']=()=>({q:'Trattativa senza fine con \\(\\delta_1 = 0{,}9\\) e \\(\\delta_2 = 0{,}8\\); comincia P1. Che quota prende ciascuno? (tre decimali)',f:[{l:'quota di P1',a:.2/.28,t:.002},{l:'quota di P2',a:.08/.28,t:.002}],h:'P1 prende \\((1-\\delta_2)/(1-\\delta_1\\delta_2)\\).',s:'\\(1-\\delta_1\\delta_2=0{,}28\\). P1: \\(0{,}2/0{,}28=0{,}714\\). P2: \\(0{,}8\\cdot 0{,}1/0{,}28=0{,}286\\). P1 comincia ed è più paziente: due vantaggi.'});
EX['19b']=()=>({q:'Tre periodi: propone P1, poi P2, poi P1; dopo il terzo rifiuto il tesoro è perso. Con \\(\\delta_1 = 0{,}9\\) e \\(\\delta_2 = 0{,}8\\), quanto offre P2 a P1 nel secondo periodo? E quanto offre P1 a P2 nel primo?',f:[{l:'secondo periodo, a P1',a:.9,t:.001},{l:'primo periodo, a P2',a:.08,t:.001}],h:'Al terzo periodo P1 prende tutto. Torna indietro un periodo alla volta, scontando.',s:'Al terzo P1 prende 1, che al secondo per lui vale 0,9: P2 gli offre 0,9 e tiene 0,1. Al primo, quel 0,1 per P2 vale \\(0{,}8\\cdot 0{,}1=0{,}08\\): P1 offre 0,08 e tiene 0,92.'});
MAPPA[19]={c:'Chi vince una trattativa?',r:[{t:'Ultimatum',c:PINK,v:['chi propone prende tutto','P2 deve accettare anche lo zero']},{t:'Fattore di sconto',c:ORG,v:['quanto vale oggi un euro di domani','vicino a 1: paziente']},{t:'Due periodi',c:BLUE,v:['P1 offre δ₂','accordo subito','conta solo la pazienza di P2']},{t:'Senza fine',c:TEAL,v:['ogni offerta rende l\'altro indifferente','quota di P1: (1 − δ₂)/(1 − δ₁δ₂)','pazienti uguali: verso metà e metà']},{t:'Cinque pirati',c:YEL,v:['98, 0, 1, 0, 1','si comprano i voti di chi dopo starebbe peggio']}]};
QZ['19a']=()=>[{q:'Nei due periodi, se \\(\\delta_1\\) passa da 0,5 a 0,9, che cosa succede alla divisione?',o:['P1 prende di più','Niente','P2 prende di più','L\'accordo arriva al secondo periodo'],a:1,e:'Al secondo periodo P1 prenderebbe zero in ogni caso, e zero scontato è zero. La divisione dipende solo da \\(\\delta_2\\).',h:'Quanto prende P1 se si arriva al secondo periodo?'}];
QZ['19b']=()=>[{q:'Perché A non offre una moneta a D?',o:['Perché D è il più pericoloso','Perché D vota sempre contro','Perché D è morto','Perché D al giro dopo avrebbe già una moneta, quindi ne vorrebbe due'],a:3,e:'Con B alla guida D riceve 1. A parità di monete un pirata preferisce buttare a mare chi propone, quindi per D ne servono 2. C ed E, che avrebbero 0, costano 1 a testa.',h:'Guarda la riga in cui propone B.'}];
QZ['19']=()=>[
 {q:'Perché nel gioco dell\'ultimatum «P2 rifiuta lo zero e accetta il resto» non può far parte di un equilibrio?',o:['Perché P2 è irrazionale','Perché P1 non ha una miglior risposta: ogni offerta positiva si può ancora abbassare','Perché lo zero è vietato','Perché l\'esito sarebbe inefficiente'],a:1,e:'Per P2 quella strategia è sequenzialmente razionale. È P1 che non riesce a rispondere al meglio.',h:'Qual è la più piccola offerta positiva?'},
 {q:'In quale trattativa si arriva al secondo periodo, in equilibrio?',o:['Due periodi','Senza fine','Nessuna delle due','Tutte e due'],a:2,e:'Chi propone offre subito quanto basta: aspettare farebbe solo perdere valore.',h:'A chi conviene far passare il tempo?'},
 {q:'Due persone ugualmente pazienti con \\(\\delta = 0{,}5\\) trattano senza fine. Quanto prende chi comincia?',o:['1/2','3/4','1','2/3'],a:3,e:'\\(1/(1+\\delta) = 1/1{,}5 = 2/3\\).',h:'Usa \\(1/(1+\\delta)\\).'},
 {q:'Restano solo i pirati D ed E. Che cosa succede?',o:['D tiene tutto: vota per sé e la parità gli basta','D offre metà a E','E butta a mare D','D offre una moneta a E'],a:0,e:'Un voto su due è parità, e in caso di parità decide chi propone.',h:'Quanti voti servono quando si vota in due?'},
 {q:'Il tuo avversario ha un treno fra un\'ora, e tu lo sai. In termini di questa lezione…',o:['il suo \\(\\delta\\) è basso, e tu ottieni di più','il suo \\(\\delta\\) è alto, e tu ottieni di meno','il tuo \\(\\delta\\) è basso','non cambia niente'],a:0,e:'Ha fretta: aspettare gli costa molto, quindi accetta un\'offerta più bassa.',h:'Che cosa misura \\(\\delta\\)?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,assi,affianca,sfida,rect,line,lbl,punto,nm,barre}=GI;
STELLE[20]=['monopolio','domani','soglia20','coase','sfida|micro|aspetta'];
const mil=v=>(Math.round(v)<0?'−':'')+String(Math.abs(Math.round(v))).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
/* clienti ordinati per valore: 40 barrette da 1000 a 0; col(v) dà il colore, pr = prezzi da segnare [[prezzo,colore,testo]] */
const folla=(svg,col,pr)=>{const W=520,H=250,l=46,b=34,h=v=>v/1000*(H-b-14);let s='';for(let i=0;i<40;i++){const v=1000-12.5-i*25,x=l+i*11.6,c=col(v);if(c)s+=rect(x.toFixed(1),(H-b-h(v)).toFixed(1),9.6,h(v).toFixed(1),c,null,' rx="2.5"')}[0,250,500,750,1000].forEach(v=>{s+=tx(l-7,H-b-h(v)+4.5,v,{s:13,f:GRAY,a:'end'})});pr.forEach(([p,c,t],i)=>{const y=H-b-h(p);s+=line(l,y,W-8,y,c,2.4,' stroke-dasharray="7 5"')+lbl(W-10,y-7,t,c,{s:14.5,a:'end',w:700})});s+=line(l,H-b,W-8,H-b,'#fff',1.4)+tx((l+W)/2,H-10,'clienti, dal valore più alto al più basso',{s:13.5,f:GRAY});svg.innerHTML=s};
INIT[20]=function(){
(function(){const h=$('#mono20'),svg=tela(520,250,'Clienti che comprano al prezzo scelto','36rem'),u=out();let p=300;h.append(svg,cur('p, prezzo',100,1000,10,p,v=>{p=v;draw(true)},nm),u);const m=missione(h,'monopolio','Trova il prezzo che rende di più.');
  const draw=user=>{folla(svg,v=>v>p?GRN:'#2a3338',[[100,ORG,'costo 100'],[p,YEL,'prezzo '+p]]);const q=1000-p,g=(p-100)*q;u.innerHTML='Comprano in '+q+'. Profitto <b>'+mil(g)+'</b> euro. '+(p===550?bene('È il massimo')+'.':p<550?'Vendi a molti, ma a poco.':'Il prezzo è alto, ma comprano in pochi.');if(user)m(p===550)};draw(false)})();
(function(){const h=$('#dopo20'),svg=tela(520,250,'Clienti rimasti il secondo giorno','36rem'),u=out();let p=500;h.append(svg,cur('prezzo di domani',100,550,5,p,v=>{p=v;draw(true)},nm),u);const m=missione(h,'domani','Trova il prezzo di domani che rende di più su chi è rimasto.');
  const draw=user=>{folla(svg,v=>v>550?null:v>p?BLUE:'#2a3338',[[100,ORG,'costo 100'],[p,YEL,'domani '+p]]);const q=550-p,g=(p-100)*q;u.innerHTML='Domani comprerebbero in '+q+': altri <b>'+mil(g)+'</b> euro. '+(p===325?bene('È il massimo')+': a metà fra 550 e 100.':'');if(user)m(p===325)};draw(false)})();
(function(){const h=$('#soglia20'),svg=tela(520,250,'Chi compra oggi, chi domani, chi mai','36rem'),bv=tela(340,46,'Profitto totale','24rem'),u=out();let p=600;h.append(legend([[GRN,'compra oggi','box'],[BLUE,'compra domani','box'],['#4a555b','non compra','box']]),svg,bv,cur('p₁, prezzo di oggi',100,800,5,p,v=>{p=v;draw(true)},nm),u);const m=missione(h,'soglia20','Trova il prezzo di oggi che rende di più, contando anche domani.');
  const draw=user=>{const x=clamp((p-25)*4/3,100,1000),p2=(x+100)/2,g=(p-100)*(1000-x)+.5*(x-100)**2/4;folla(svg,v=>v>x?GRN:v>p2?BLUE:'#2a3338',[[p,YEL,'oggi '+p],[p2,BLUE,'domani '+nm(Math.round(p2))]]);const B=barre([['profitto',g/1000,YEL,mil(g)]],{max:202.5,l:70}),X=70+(340-70-64);bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s+line(X,0,X,38,'#fff',2,' stroke-dasharray="5 4"');
    u.innerHTML=(x>=1000?'Nessuno compra oggi: aspettano tutti.':'Soglia '+nm(Math.round(x))+': oggi comprano in '+nm(Math.round(1000-x))+', domani in '+nm(Math.round(x-p2))+'.')+' '+(p===505?bene('Il meglio possibile')+': 182 250, sotto i 202 500 della linea bianca.':'');if(user)m(p===505)};draw(false)})();
/* congettura di Coase: equilibrio stazionario con domanda lineare; b = (1-√(1-δ))/δ, primo prezzo 100 + 900 b √(1-δ), poi si moltiplica per b */
(function(){const h=$('#coase20'),A=assi({W:480,H:270,x:[0,3],y:[0,600],l:50,r:16,b:44}),svg=tela(480,270,'Il prezzo nel tempo per diverse frequenze di offerta','34rem'),u=out(),L=[['una volta all\'anno',1,PINK],['ogni mese',12,ORG],['ogni settimana',52,YEL],['ogni giorno',365,GRN]];let k=0;const sc=scelta('Ogni quanto può cambiare prezzo',L.map((l,i)=>[i,l[0]]),0,v=>{k=v;sc.set(v);draw(true)});h.append(sc,svg,u);const m=missione(h,'coase','Trova una frequenza con cui il primo prezzo scende sotto 200.');const S=n=>{const d=Math.pow(.5,1/n),r=Math.sqrt(1-d);return {b:(1-r)/d,a:(1-r)/d*r}};
  const draw=user=>{let s=A.base([0,1,2,3],[0,100,200,300,400,500,600],'anni','prezzo')+line(A.X(0),A.Y(100),A.X(3),A.Y(100),ORG,2,' stroke-dasharray="7 5"')+lbl(A.X(3)-4,A.Y(100)+17,'costo 100',ORG,{s:14,a:'end'})+line(A.X(0),A.Y(550),A.X(3),A.Y(550),'#fff',1.6,' stroke-dasharray="4 5"')+lbl(A.X(3)-4,A.Y(550)-7,'monopolio, una volta sola: 550','#fff',{s:13.5,a:'end'});L.forEach((l,i)=>{const {a,b}=S(l[1]),P=[];let q=a;for(let t=0;t<=3*l[1];t++){P.push([t/l[1],100+900*q]);P.push([Math.min(3,(t+1)/l[1]),100+900*q]);q*=b}s+=A.poli(P,l[2],i===k?3.6:1.6,i===k?'':' stroke-opacity=".35"')});svg.innerHTML=s;const {a}=S(L[k][1]),p=100+900*a;u.innerHTML='Prezzo '+L[k][0]+': si parte da <b>'+nm(Math.round(p))+'</b> e poi si scende. '+(p<200?bene('Quasi il costo')+', con un solo venditore.':'');if(user)m(p<200)};draw(false)})();
};
LAB[20]=function(){const h=$('#lab20');if(!h)return;const win=sfida(h,'aspetta','cinque decisioni giuste di fila'),Q=[[505,900],[505,600],[400,480],[325,420],[550,690]],t=el('p','ptq'),svg=tela(340,88,'Guadagno comprando oggi o domani','24rem'),u=out(),a=btn('Compro oggi'),b=btn('Aspetto domani'),nx=pieno('Avanti');let k=0,ok=0,g=false;h.append(t,svg,riga(a,b,nx),u);
  const bar=(x,y)=>{const B=barre([['oggi',x||0,GRN,x===null?'?':nm(x)],['domani',y||0,BLUE,y===null?'?':nm(Math.round(y*10)/10)]],{max:420,l:66});svg.setAttribute('viewBox','0 0 '+B.W+' '+B.H);svg.innerHTML=B.s};
  const start=()=>{t.innerHTML='Acquisto '+(k+1)+' di 5. L\'oggetto oggi costa <b>'+Q[k][0]+'</b>, per te vale <b>'+Q[k][1]+'</b>.';bar(null,null);[a,b].forEach(z=>{z.disabled=false});nx.hidden=true;u.innerHTML='Chi resta domani? E allora a quanto venderà?'};
  const dai=s=>{const [p,v]=Q[k],x=(p-25)*4/3,p2=(x+100)/2,o=v-p,d=(v-p2)/2;g=(o>d)===s;bar(o,d);u.innerHTML=(g?bene('Giusto'):male('No'))+'. La soglia è '+nm(Math.round(x))+' e domani il prezzo sarà '+nm(Math.round(p2))+': '+(o>d?'conviene comprare subito':'conviene aspettare')+'.'+(g?'':' Si ricomincia.');[a,b].forEach(z=>{z.disabled=true});nx.hidden=false;nx.textContent=g?(k===4?'Gioca ancora':'Avanti'):'Ricomincia';if(g&&k===4)win()};a.onclick=()=>dai(true);b.onclick=()=>dai(false);nx.onclick=()=>{k=g?(k+1)%5:0;start()};start()};
EX['20a']=()=>({q:'Il primo giorno hanno comprato tutti i clienti con valore sopra 500. Che prezzo sceglie il venditore il secondo giorno? E quanto guadagna quel giorno, senza scontare?',f:[{l:'prezzo del secondo giorno',a:300,t:.5},{l:'guadagno del secondo giorno',a:40000,t:5}],h:'\\(p_2(x) = (x + 100)/2\\), con \\(x = 500\\).',s:'\\(p_2=300\\). Comprano i clienti con valore fra 300 e 500, cioè 200, e su ognuno si guadagnano 200 euro: 40 000.'});
EX['20b']=()=>({q:'Stesso mercato, ma con \\(\\delta = 2/3\\). La soglia migliore diventa \\(x = 700\\). Quanto vale il prezzo del secondo giorno? E quello del primo?',f:[{l:'prezzo del secondo giorno',a:400,t:.5},{l:'prezzo del primo giorno',a:500,t:.5}],h:'Il cliente di soglia è indifferente: \\(x-p_1=\\delta\\,(x-p_2)\\).',s:'\\(p_2=(700+100)/2=400\\). \\(700-p_1=\\tfrac23\\cdot 300=200\\), quindi \\(p_1=500\\). Il profitto totale è \\(400\\cdot 300+\\tfrac23\\cdot 300\\cdot 300=180\\,000\\).'});
MAPPA[20]={c:'Si può fare concorrenza a se stessi?',r:[{t:'Una volta sola',c:YEL,v:['prezzo 550, profitto 202 500']},{t:'La tentazione',c:RED,v:['domani conviene lo sconto','prezzo a metà fra x e il costo']},{t:'I clienti lo sanno',c:BLUE,v:['chi ha valore alto compra oggi','gli altri aspettano','soglia: indifferente fra oggi e domani']},{t:'Due giorni',c:PINK,v:['505 e poi 370','profitto 182 250: meno di prima']},{t:'Impegno',c:GRN,v:['promettere non basta','servono scelte irrevocabili']},{t:'Coase',c:ORG,v:['offerte sempre più frequenti','il prezzo va verso il costo','un solo venditore, come in concorrenza']}]};
QZ['20a']=()=>[{q:'Perché compra oggi proprio chi dà all\'oggetto il valore più alto?',o:['Perché è più ricco','Perché per lui dimezzare il guadagno di domani costa di più dello sconto','Perché teme che l\'oggetto finisca','Perché non sa che domani costerà meno'],a:1,e:'La differenza fra oggi e domani è \\((1-\\delta)(v-x)\\): cresce con \\(v\\), ed è positiva solo sopra la soglia.',h:'Confronta \\(v-p_1\\) con metà di \\(v-p_2\\) quando \\(v\\) è molto grande.'}];
QZ['20b']=()=>[{q:'Il venditore dichiara: «il prezzo resterà 550 per sempre». Che cosa fanno i clienti razionali?',o:['Ci credono, e comprano in 450','Non compra nessuno','Prevedono che domani gli converrà comunque abbassarlo, e alcuni aspettano','Comprano tutti'],a:2,e:'È una promessa che domani non conviene mantenere: non è credibile, come la guerra dei prezzi della lezione 17.',h:'Domani, dopo le prime vendite, che cosa gli conviene fare?'}];
QZ['20']=()=>[
 {q:'Con due giorni il venditore guadagna meno che con uno. Da dove viene la perdita?',o:['Dai costi del secondo giorno','Dal fatto che vende meno oggetti','Da un errore di calcolo del venditore','Dai clienti che aspettano e lo costringono ad abbassare anche il primo prezzo'],a:3,e:'Vende di più, 630 contro 450, ma a prezzi più bassi: 505 invece di 550 il primo giorno, e 370 il secondo.',h:'Confronta i prezzi del primo giorno nei due casi.'},
 {q:'Il cliente di soglia ha valore 640. Quanto guadagna comprando oggi a 505, e quanto aspettando?',o:['135 e 135','135 e 270','270 e 135','95 e 135'],a:0,e:'\\(640-505=135\\) e \\(\\frac12(640-370)=135\\): per questo è lui la soglia.',h:'Il guadagno di domani va dimezzato.'},
 {q:'Che cosa cambia nell\'esperimento della congettura di Coase?',o:['Il numero di venditori cresce','Il tempo fra un\'offerta e la successiva diventa piccolissimo','Il costo scende a zero','I clienti diventano mille volte di più'],a:1,e:'Aspettare la prossima offerta non costa quasi niente, quindi nessuno accetta un prezzo alto.',h:'Che cosa vuol dire \\(\\delta\\) vicino a 1 fra un\'offerta e l\'altra?'},
 {q:'Perché noleggiare invece di vendere aiuta il monopolista?',o:['Perché il noleggio è più caro','Perché i clienti non se ne accorgono','Perché non deve produrre niente','Perché domani i clienti di oggi sono ancora sul mercato, e abbassare il prezzo costerebbe anche su di loro'],a:3,e:'Chi vende abbassa il prezzo domani perché i clienti migliori hanno già pagato. Con il noleggio pagano di nuovo, e lo sconto varrebbe anche per loro.',h:'Che cosa rende conveniente lo sconto del secondo giorno?'},
 {q:'Quale lezione precedente ha la stessa morale?',o:['La 13: le strategie dominate','La 12: le convinzioni','La 18: conta potersi impegnare','La 15: gli equilibri misti'],a:2,e:'In Stackelberg l\'impegno dà un vantaggio; qui la mancanza di impegno crea un danno.',h:'Dove contava non poter tornare indietro?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,assi,affianca,sfida,rect,line,lbl,punto,nm,mat,migliori,barre}=GI;
STELLE[21]=['regola','grilletto','folk','accordo','sfida|micro|trenta'];
const r2=v=>nm(Math.round(v*100)/100),r3=v=>nm(Math.round(v*1000)/1000);
INIT[21]=function(){
(function(){const h=$('#due21'),G=[[[4,3],[0,0],[1,4]],[[0,0],[2,1],[0,0]]],E={az:[1,4],by:[2,1]},g1=tela(330,140,'Gioco di stadio','19rem'),g2=tela(330,140,'Primo giorno più secondo','19rem'),u=out(),R={X:'by',Y:'by',Z:'by'},M=mat({rows:['A','B'],cols:['X','Y','Z'],cells:G,cw:78,b1:(i,j)=>migliori(G).b1[i][j],b2:(i,j)=>migliori(G).b2[i][j]});g1.setAttribute('viewBox','0 0 '+M.W+' '+M.H);g1.innerHTML=M.s;const a=el('div'),b=el('div');[a,b].forEach(d=>{d.style.cssText='display:flex;flex-direction:column;align-items:center;gap:.4rem;width:100%'});a.append(el('div','pick','Un giorno'),g1);b.append(el('div','pick','Primo giorno più secondo'),g2);affianca(h,a,b);
  const box=el('div');box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(10rem,1fr));gap:.9rem;width:100%';['X','Y','Z'].forEach(k=>{const s=scelta('Se 2 gioca '+k+', domani',[['az','(A, Z)'],['by','(B, Y)']],R[k],v=>{R[k]=v;s.set(v);draw(true)});box.append(s)});h.append(box,u);const m=missione(h,'regola','Trova una regola che rende (A, X) un equilibrio del primo giorno.');
  const draw=user=>{const T=G.map(r=>r.map((c,j)=>{const e=E[R['XYZ'[j]]];return [c[0]+e[0],c[1]+e[1]]})),q=migliori(T),P=mat({rows:['A','B'],cols:['X','Y','Z'],cells:T,cw:78,b1:(i,j)=>q.b1[i][j],b2:(i,j)=>q.b2[i][j],fill:(i,j)=>q.b1[i][j]&&q.b2[i][j]?'#1d3a17':0}),ok=q.b1[0][0]&&q.b2[0][0];g2.setAttribute('viewBox','0 0 '+P.W+' '+P.H);g2.innerHTML=P.s;u.innerHTML=ok?bene('(A, X) è un equilibrio')+' del primo giorno: totale 5 e 7. Passando a Z il giocatore 2 guadagnerebbe 1 oggi e perderebbe 3 domani.':'(A, X) non è un equilibrio: contro A il giocatore 2 prende '+T[0][0][1]+' con X e '+T[0][2][1]+' con Z.';if(user)m(ok)};draw(false)})();
(function(){const h=$('#grilletto21'),svg=tela(560,254,'Guadagni turno per turno, scontati','36rem'),bv=tela(340,88,'Valore totale delle due scelte','24rem'),u=out();let d=.2;h.append(svg,bv,cur('δ, quanto conta il domani',0,.95,1/60,d,v=>{d=Math.round(v*60)/60;draw(true)},r2),u);const m=missione(h,'grilletto','Trova il δ più piccolo per cui collaborare conviene.');
  const draw=user=>{let s=line(30,212,550,212,'#fff',1.4);for(let t=0;t<9;t++){const k=Math.pow(d,t),x=40+t*56,a=3*k*46,b=(t===0?4:1)*k*46;s+=rect(x,(212-a).toFixed(1),22,Math.max(.6,a).toFixed(1),GRN,null,' rx="3"')+rect(x+25,(212-b).toFixed(1),22,Math.max(.6,b).toFixed(1),RED,null,' rx="3"')+tx(x+23,232,t+1,{s:13.5,f:GRAY})}s+=tx(290,248,'turno',{s:13,f:GRAY});svg.innerHTML=s;const c=3/(1-d),t=4+d/(1-d),B=barre([['coopera',c,GRN,r2(c)],['tradisce',t,RED,r2(t)]],{max:Math.max(12,c,t),l:76});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;const g=c-t;
    u.innerHTML='Cooperare sempre vale '+r2(c)+', tradire oggi '+r2(t)+'. '+(Math.abs(g)<1e-9?bene('Pari')+': è la soglia, δ = 1/3.':g>0?bene('Collaborare conviene')+'.':male('Conviene tradire')+': il domani conta troppo poco.');if(user)m(Math.abs(g)<1e-9)};draw(false)})();
(function(){const h=$('#folk21'),A=assi({W:330,H:310,x:[-.3,4.5],y:[-.3,4.5],l:42,r:12,t:12,b:44}),svg=tela(330,310,'Payoff medi possibili','22rem'),cy=tela(330,76,'I quattro turni del ciclo','22rem'),u=out(),O=[['C, C',3,3],['D, C',4,0],['C, D',0,4],['D, D',1,1]],S=[3,3,3,3];affianca(h,svg,[el('div','pick','Tocca i turni del ciclo (prima la mossa di 1)'),cy]);h.append(u);const m=missione(h,'folk','Costruisci un ciclo in cui il giocatore 1 prende in media più di 3 e il 2 più di 1.');
  const draw=user=>{const x=S.reduce((a,k)=>a+O[k][1],0)/4,y=S.reduce((a,k)=>a+O[k][2],0)/4,P=v=>v.map(p=>A.X(p[0]).toFixed(1)+' '+A.Y(p[1]).toFixed(1)).join('L');svg.innerHTML=A.base([0,1,2,3,4],[0,1,2,3,4],'media del giocatore 1','media del giocatore 2')+'<path d="M'+P([[0,4],[3,3],[4,0],[1,1]])+'Z" fill="#26323a" stroke="#8fa0aa" stroke-width="1.4"/><path d="M'+P([[1,1],[1,11/3],[3,3],[11/3,1]])+'Z" fill="'+GRN+'" fill-opacity=".35" stroke="'+GRN+'" stroke-width="1.6"/>'+O.map((o,i)=>punto(A.X(o[1]),A.Y(o[2]),5,'#fff')+lbl(A.X(o[1])+(i===1?-6:9),A.Y(o[2])+(i===3?18:-8),o[0],'#ddd',{s:13,a:i===1?'end':'start'})).join('')+punto(A.X(x),A.Y(y),9,YEL,' stroke="#000" stroke-width="2"');
    cy.innerHTML=S.map((k,i)=>'<g class="tocca" data-t="'+i+'">'+rect(6+i*81,8,74,58,k===0?'#1d3a17':k===3?'#3a1916':'#33301a','#7d868c',' rx="10" stroke-width="1.5"')+tx(43+i*81,34,O[k][0],{s:17,w:600})+tx(43+i*81,55,O[k][1]+', '+O[k][2],{s:14,f:'#b9c2c7'})+'</g>').join('');const ok=x>1&&y>1;u.innerHTML='Media: '+r2(x)+' al giocatore 1, '+r2(y)+' al 2. '+(ok?bene('Sostenibile')+' da giocatori abbastanza pazienti: tutti e due prendono più di 1.':x===1&&y===1?'È la punizione stessa: '+bene('un equilibrio')+' a qualunque δ.':male('Non sostenibile')+' con questa minaccia: qualcuno non sta meglio che nella punizione.');if(user)m(x>3&&y>1)};toccabile(cy,t=>{S[+t]=(S[+t]+1)%4;draw(true)});draw(false)})();
(function(){const h=$('#cartello21'),A=assi({W:380,H:230,x:[0,.75],y:[0,.16],l:58,r:14,b:44}),svg=tela(380,230,'Il tuo guadagno di oggi al variare della tua quantità','26rem'),bv=tela(340,88,'Rispettare o tradire','24rem'),u=out();let q=.25,d=.3;const c1=cur('quanto produci oggi',0,.75,1/40,q,v=>{q=Math.round(v*40)/40;draw(true)},r3),c2=cur('δ',0,.95,.01,d,v=>{d=v;draw(true)},r2);affianca(h,[svg,c1],[bv,c2]);h.append(u);const m=missione(h,'accordo','Trova la deviazione migliore, poi il δ più basso, a passi di 0,01, che la scoraggia.');
  const f=x=>(.75-x)*x;const draw=user=>{svg.innerHTML=A.base([0,[.25,'1/4'],[.375,'3/8'],.75],[0,[.125,'1/8'],[9/64,'9/64']],'la tua quantità','guadagno di oggi')+A.curva(f,PINK,3)+punto(A.X(.25),A.Y(.125),6,GRN,' stroke="#000"')+punto(A.X(q),A.Y(f(q)),8,YEL,' stroke="#000" stroke-width="2"');const c=.125/(1-d),leale=Math.abs(q-.25)<1e-9,t=leale?c:Math.max(f(q),0)+d/9/(1-d),B=barre([['rispetti',c,GRN,r3(c)],[leale?'devii: no':'devii',leale?0:t,RED,leale?'0':r3(t)]],{max:Math.max(.35,c,t),l:76});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s;const mg=Math.abs(q-.375)<1e-9;
    u.innerHTML=(Math.abs(q-.25)<1e-9?'Stai rispettando l\'accordo: prova a spostare la tua quantità.':'Oggi prendi '+r3(f(q))+' invece di 0,125, poi 1/9 per sempre.')+' '+(mg?'È la deviazione migliore. ':'')+(Math.abs(q-.25)<1e-9?'':c>=t?bene('Non conviene')+' tradire'+(mg?'':' così')+'.':male('Conviene tradire')+'.');if(user)m(mg&&Math.abs(d-.53)<1e-9)};draw(false)})();
};
LAB[21]=function(){const h=$('#lab21');if(!h)return;const win=sfida(h,'trenta','almeno 70 punti in trenta turni'),svg=tela(580,210,'Le tue mosse e quelle degli avversari','38rem'),t=el('div','pick'),u=out(),c=btn('Coopera'),d=btn('Tradisci'),nx=pieno('Avanti'),rs=btn('Ricomincia');h.append(t,svg,riga(c,d,nx,rs),u);const N=['il grilletto','pan per focaccia','sempre D'];let ord,L,k,tot,giro=0;
  const start=()=>{ord=GI.mescola([0,1,2],GI.seme(2100+giro*17));giro++;L=[[],[],[]];k=0;tot=0;nx.hidden=true;u.innerHTML='Primo avversario. Che cosa fai?';draw()};
  const draw=()=>{let s='';for(let a=0;a<3;a++){const y=20+a*64;s+=tx(8,y+16,'tu',{s:13.5,f:PINK,a:'start'})+tx(8,y+41,'lui',{s:13.5,f:BLUE,a:'start'});for(let i=0;i<10;i++){const r=L[a][i],x=42+i*42,on=a===k&&i===L[a].length;s+=rect(x,y,37,22,r?(r[0]?'#46201c':'#23401d'):'#101418',on?YEL:'#3a4449',' rx="5"')+rect(x,y+25,37,22,r?(r[1]?'#46201c':'#23401d'):'#101418','#3a4449',' rx="5"')+(r?tx(x+18.5,y+16,r[0]?'D':'C',{s:14,w:600})+tx(x+18.5,y+41,r[1]?'D':'C',{s:14,w:600}):'')}const p=L[a].reduce((z,r)=>z+r[2],0);s+=tx(470,y+22,L[a].length?p+' punti':'',{s:15,a:'start',w:600})+tx(470,y+42,L[a].length===10?N[ord[a]]:'',{s:13,f:GRAY,a:'start'})}svg.innerHTML=s;t.textContent='Totale: '+tot+' punti su 70';const f=L[Math.min(k,2)].length===10;[c,d].forEach(b=>{b.disabled=f});nx.hidden=!f||k===2};
  const gioca=m=>{const H=L[k],b=ord[k],o=b===2?1:b===0?(H.some(r=>r[0])?1:0):(H.length?H[H.length-1][0]:0),p=m?(o?1:4):(o?0:3);H.push([m,o,p]);tot+=p;u.innerHTML='Tu '+(m?'tradisci':'cooperi')+', lui '+(o?'tradisce':'coopera')+': '+p+(p===1?' punto':' punti')+'. '+(H.length===10?'Era '+N[b]+'. ':'')+(H.length===10&&k===2?(tot>=70?bene('Obiettivo raggiunto')+': '+tot+' punti.':male(tot+' punti')+': si può fare meglio. Con chi collabora conviene collaborare fino al penultimo turno.'):'');draw();if(H.length===10&&k===2&&tot>=70)win()};c.onclick=()=>gioca(0);d.onclick=()=>gioca(1);nx.onclick=()=>{k++;nx.hidden=true;u.innerHTML='Nuovo avversario.';draw()};rs.onclick=start;start()};
EX['21a']=()=>({q:'L\'esercizio in aula delle slide: nel dilemma del prigioniero ripetuto senza fine, il guadagno di chi tradisce da solo sale da 4 a 5. Tutto il resto resta uguale. Qual è il \\(\\delta\\) minimo perché il grilletto sostenga la cooperazione?',f:[{l:'δ minimo',a:.5,t:.002}],h:'Confronta \\(\\frac{3}{1-\\delta}\\) con \\(5+\\frac{\\delta}{1-\\delta}\\).',s:'\\(3\\ge 5(1-\\delta)+\\delta\\), cioè \\(4\\delta\\ge 2\\): \\(\\delta\\ge 1/2\\). La tentazione è più forte, serve più pazienza. La punizione resta credibile, perché (D, D) è ancora l\'equilibrio di stadio; e con una fine nota si tradirebbe a ogni turno.'});
EX['21b']=()=>({q:'Stavolta cambia la punizione: se tradiscono tutti e due prendono 2 a testa invece di 1 (3 cooperando, 4 a chi tradisce da solo, 0 all\'altro). Qual è il \\(\\delta\\) minimo? E quanto vale oggi cooperare per sempre a quel \\(\\delta\\)?',f:[{l:'δ minimo',a:.5,t:.002},{l:'valore di cooperare sempre',a:6,t:.01}],h:'\\(\\frac{3}{1-\\delta}\\ge 4+\\frac{2\\delta}{1-\\delta}\\).',s:'\\(3\\ge 4(1-\\delta)+2\\delta\\), cioè \\(\\delta\\ge 1/2\\). A \\(\\delta=1/2\\) cooperare vale \\(3/0{,}5=6\\). Con una punizione più dolce serve più pazienza: è lo stesso motivo per cui nel Cournot la soglia è alta.'});
MAPPA[21]={c:'Perché collaborare se oggi conviene tradire?',r:[{t:'Due turni',c:PINK,v:['due equilibri di stadio: premio e punizione','(A, X) diventa possibile']},{t:'Fine nota',c:RED,v:['un solo equilibrio di stadio','la collaborazione si disfa dal fondo']},{t:'Senza fine',c:TEAL,v:['x per sempre vale x/(1 − δ)','grilletto: coopera finché tutti cooperano','basta δ ≥ 1/3']},{t:'Tanti equilibri',c:GRN,v:['tradire sempre lo è comunque','ogni media sopra la punizione, se si è pazienti']},{t:'Cournot',c:ORG,v:['accordo: 1/4 a testa','deviazione migliore 3/8','serve δ ≥ 9/17']},{t:'Fuori dal modello',c:YEL,v:['dazi fra paesi','la reputazione si compra e si vende']}]};
QZ['21a']=()=>[{q:'Perché la minaccia di giocare (B, Y) il secondo giorno è credibile?',o:['Perché fa male a tutti e due','Perché è scritta in un contratto','Perché il giocatore 1 è arrabbiato','Perché (B, Y) è un equilibrio di Nash del gioco di stadio'],a:3,e:'Arrivati al secondo giorno, se ognuno si aspetta (B, Y) nessuno vuole cambiare. Una punizione che non fosse un equilibrio non verrebbe eseguita.',h:'Che cosa deve succedere in ogni sottogioco?'}];
QZ['21b']=()=>[{q:'Due imprese hanno un accordo di prezzo e scoprono che il mercato chiuderà fra tre anni, data certa. Che cosa succede, secondo il modello?',o:['L\'accordo regge fino all\'ultimo anno','L\'accordo diventa più forte','L\'accordo crolla subito','Dipende dal prezzo'],a:2,e:'L\'ultimo anno si gioca Cournot; allora anche il penultimo, e così via fino a oggi: l\'equilibrio di stadio è uno solo.',h:'Parti dall\'ultimo anno.'}];
QZ['21']=()=>[
 {q:'Che cos\'è una strategia in un gioco ripetuto?',o:['Un\'azione per turno','La mossa del primo turno','Un\'azione per ogni storia possibile, anche quelle che non si verificano','Una promessa'],a:2,e:'È un piano completo: che cosa fare dopo ogni possibile passato.',h:'Pensa agli insiemi di informazione dell\'albero.'},
 {q:'Quanto vale oggi ricevere 6 a ogni turno per sempre, con \\(\\delta = 0{,}75\\)?',o:['8','24','4,5','18'],a:1,e:'\\(6/(1-0{,}75) = 24\\).',h:'Usa \\(x/(1-\\delta)\\).'},
 {q:'Con \\(\\delta = 0{,}2\\) nel dilemma del prigioniero delle slide, il grilletto è un equilibrio?',o:['Sì','Sì, ma solo il primo turno','Dipende dall\'altro','No: \\(0{,}2 \\lt 1/3\\), e tradire subito rende di più'],a:3,e:'Cooperare vale \\(3/0{,}8 = 3{,}75\\), tradire \\(4 + 0{,}25 = 4{,}25\\).',h:'Confronta con la soglia.'},
 {q:'Perché per sostenere l\'accordo di Cournot serve più pazienza che per il dilemma del prigioniero?',o:['Perché la punizione, 1/9, è vicina al premio, 1/8: si perde poco','Perché le imprese sono due','Perché la deviazione rende pochissimo','Perché i costi sono zero'],a:0,e:'La minaccia scoraggia tanto più quanto più fa perdere. Qui la differenza è piccola, quindi il futuro deve contare molto.',h:'Confronta quanto si perde a ogni turno dopo aver tradito.'},
 {q:'«Tradire sempre» in un gioco infinitamente ripetuto è…',o:['un equilibrio perfetto a qualunque \\(\\delta\\)','un equilibrio solo se \\(\\delta \\lt 1/3\\)','mai un equilibrio','irrazionale'],a:0,e:'Se l\'altro tradisce sempre, tradire è la miglior risposta a ogni turno, e nulla di ciò che fai cambia il seguito.',h:'Se l\'altro tradisce qualunque cosa succeda, che cosa ti conviene?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,affianca,sfida,rect,line,lbl,punto,nm,mat,migliori,alb,elimina,trovaNash,quadrato,fraz}=GI;
STELLE[22]=['dono','matrice','tipi','piani22','costi','sfida|micro|bayes'];
const r2=v=>nm(Math.round(v*100)/100);
INIT[22]=function(){
/* gioco del dono */
(function(){const h=$('#dono22'),N={n:{x:270,y:150,p:'N'},f:{x:270,y:56,p:'1'},e:{x:270,y:244,p:'1',dy:28},f0:{x:120,y:56,pay:[0,0],pa:'end'},e0:{x:120,y:244,pay:[0,0],pa:'end'},f2:{x:410,y:56,p:'2'},e2:{x:410,y:244,p:'2',dy:28},a:{x:530,y:22,pay:[1,1]},b:{x:530,y:92,pay:[-1,0]},c:{x:530,y:208,pay:[1,-1]},d:{x:530,y:280,pay:[-1,0]}},E=[['n','f','',{}],['n','e','',{}],['f','f0','N',{dy:-9}],['e','e0','N',{dy:-9}],['f','f2','G',{dy:-9}],['e','e2','G',{dy:-9}],['f2','a','A'],['f2','b','R'],['e2','c','A'],['e2','d','R']],svg=tela(610,304,'Gioco del dono','38rem'),u=out();let p=.3,s=1;
  const sc=scelta('Che cosa fai con il pacco',[[1,'accetto (A)'],[0,'rifiuto (R)']],1,v=>{s=v;sc.set(v);draw(true)});h.append(svg,cur('p, prob. che sia un amico',0,1,.05,p,v=>{p=v;draw(true)},r2),sc,u);const m=missione(h,'dono','Trova il p per cui accettare e rifiutare ti danno lo stesso, se mandano tutti e due.');
  const draw=user=>{svg.innerHTML=alb(N,E,{info:[['f2','e2']],ic:0,on:(a,b)=>(a==='f'&&b==='f2')||(a==='e'&&b==='e2')?P1C:(a==='f2'&&b===(s?'a':'b'))||(a==='e2'&&b===(s?'c':'d'))?P2C:null})+lbl(256,108,'F ('+r2(p)+')','#fff',{s:15,a:'end'})+lbl(256,200,'E ('+r2(1-p)+')','#fff',{s:15,a:'end'});const g=2*p-1;u.innerHTML='Accettando prendi in media '+r2(p)+' · 1 + '+r2(1-p)+' · (−1) = <b>'+r2(g)+'</b>, rifiutando 0. '+(Math.abs(g)<1e-9?bene('Indifferente')+'.':(g>0)===!!s?bene('Scelta giusta')+'.':male('Conviene '+(g>0?'accettare':'rifiutare'))+'.');if(user)m(Math.abs(g)<1e-9)};draw(false)})();
/* forma normale bayesiana del dono */
(function(){const h=$('#matrice22'),R=['G G','G N','N G','N N'],box=el('div'),nota=el('div','pick');box.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:.8rem';let p=.75,presi=new Set();h.append(cur('p, prob. che sia un amico',.05,.95,.05,p,v=>{p=v;carica()},r2),box);const m=missione(h,'matrice','Metti p a 0,75 e trova i due equilibri puri.');
  const carica=()=>{box.innerHTML='';presi=new Set();const q=v=>Math.round(v*100)/100,U=[[[1,q(2*p-1)],[-1,0]],[[q(p),q(p)],[q(-p),0]],[[q(1-p),q(p-1)],[q(p-1),0]],[[0,0],[0,0]]],o=trovaNash(box,{U,rows:R,cols:['A','R'],cw:124,rh:48,lw:58,n1:'F ed E',n2:'giocatore 2',nome1:'il giocatore 1',nome2:'il giocatore 2',hint:'Tocca una casella. Nella riga «G N» l\'amico manda il pacco e il nemico no.'}),svg=box.querySelector('svg');toccabile(svg,t=>{const k=t.slice(1);if(o.NE.includes(k))presi.add(k);m(Math.abs(p-.75)<1e-9&&presi.size===o.NE.length)})};carica()})();
/* due tipi, una matrice */
(function(){const h=$('#tipi22'),T={12:{C:{A:[12,9],B:[6,0]},D:{A:[3,6],B:[6,9]}},0:{C:{A:[0,9],B:[6,0]},D:{A:[3,6],B:[6,9]}}},svg=tela(250,300,'I due giochi possibili','15rem'),g=tela(280,236,'Forma normale bayesiana','18rem'),u=out(),P=['AA','AB','BA','BB'],NP=['A¹²A⁰','A¹²B⁰','B¹²A⁰','B¹²B⁰'],fatte=new Set();let a='A',b='A',c='C';
  const s1=scelta('Tipo x = 12 (2/3)',[['A','A'],['B','B']],a,v=>{a=v;s1.set(v);draw(true)}),s2=scelta('Tipo x = 0 (1/3)',[['A','A'],['B','B']],b,v=>{b=v;s2.set(v);draw(true)}),s3=scelta('Giocatore 2',[['C','C'],['D','D']],c,v=>{c=v;s3.set(v);draw(true)});affianca(h,svg,g);const box=el('div');box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(8rem,1fr));gap:.8rem;width:100%';box.append(s1,s2,s3);h.append(box,u);const m=missione(h,'tipi','Riempi tutte e otto le caselle della matrice.');
  const val=(k,z)=>[0,1].map(w=>(2*T[12][z][k[0]][w]+T[0][z][k[1]][w])/3);const draw=user=>{const k=a+b;if(user)fatte.add(k+c);const mm=(x,y,t,act)=>{const M=mat({rows:['A','B'],cols:['C','D'],cells:['A','B'].map(r=>['C','D'].map(z=>T[t][z][r])),x,y,cw:84,rh:44,fill:(i,j)=>'AB'[i]===act&&'CD'[j]===c?'#3a3a10':0,st:(i,j)=>'AB'[i]===act&&'CD'[j]===c?YEL:0});return M.s};
    svg.innerHTML=tx(130,14,'x = 12, probabilità 2/3',{s:14.5,w:600})+mm(20,18,12,a)+tx(130,164,'x = 0, probabilità 1/3',{s:14.5,w:600})+mm(20,168,0,b);const M=mat({rows:NP,cols:['C','D'],cells:P.map(q=>['C','D'].map(z=>fatte.has(q+z)?val(q,z).map(v=>Math.round(v*100)/100):['·','·'])),lw:68,cw:96,rh:48,fill:(i,j)=>P[i]===k&&'CD'[j]===c?'#3a3a10':0,st:(i,j)=>P[i]===k&&'CD'[j]===c?YEL:0});g.setAttribute('viewBox','0 0 '+M.W+' '+M.H);g.innerHTML=M.s;const v=val(k,c),x=T[12][c][a],y=T[0][c][b];u.innerHTML=(fatte.has(k+c)?'2/3 di ('+x.join(', ')+') più 1/3 di ('+y.join(', ')+') fa <b>('+v.map(r2).join(', ')+')</b>.':'Tocca un pulsante per calcolare la casella gialla.')+' Caselle: '+fatte.size+' su 8.';if(user)m(fatte.size===8)};draw(false)})();
elimina($('#elim22'),{U:[[[8,9],[3,6]],[[10,6],[4,7]],[[4,3],[5,8]],[[6,0],[6,9]]],rows:['A12A0','A12B0','B12A0','B12B0'],cols:['C','D'],cw:112,rh:46,lw:78,id:'piani22',testo:'Elimina finché resta un solo profilo.',fine:'<b>Resta (B12B0, D).</b>'});
/* Cournot con costi nascosti */
(function(){const h=$('#cournot22'),svg=tela(480,150,'Le tre quantità e le migliori risposte','33rem'),u=out();let q=6,a=1,b=3;const f=v=>{};const c1=cur('q₁, impresa 1',0,8,.25,q,v=>{q=v;draw(true)},r2),c2=cur('q₂ se il costo è basso',0,8,.25,a,v=>{a=v;draw(true)},r2),c3=cur('q₂ se il costo è alto',0,8,.25,b,v=>{b=v;draw(true)},r2);h.append(svg,c1,c2,c3,u);const m=missione(h,'costi','Porta tutte e tre le quantità sulla loro miglior risposta.');
  const draw=user=>{const B=[Math.max(0,5-(a+b)/4),Math.max(0,5-q/2),Math.max(0,3-q/2)],V=[q,a,b],L=['q₁','q₂ basso','q₂ alto'],C=[PINK,BLUE,TEAL],X=v=>92+v*44;let s='';V.forEach((v,i)=>{const y=10+i*46;s+=tx(82,y+21,L[i],{s:15,f:C[i],a:'end',w:600})+rect(92,y,352,30,'#12171b',null,' rx="6"')+rect(92,y,Math.max(1,v*44).toFixed(1),30,C[i],null,' rx="6" fill-opacity=".75"')+line(X(B[i]),y-5,X(B[i]),y+35,'#fff',3.4)+tx(452,y+21,r2(v),{s:15,a:'start',w:600})});svg.innerHTML=s;const d=V.map((v,i)=>Math.abs(v-B[i])<1e-6);
    u.innerHTML=d.every(Boolean)?bene('Equilibrio di Nash bayesiano')+': 4, 3 e 1. Prezzo 3 se il costo è basso, 5 se è alto.':'Migliori risposte: '+B.map((v,i)=>L[i]+' '+r2(v)).join(', ')+'. '+d.filter(Boolean).length+' su 3 al loro posto.';if(user)m(d.every(Boolean))};draw(false)})();
};
LAB[22]=function(){const h=$('#lab22');if(!h)return;const win=sfida(h,'bayes','prima il piano dominato, poi l\'equilibrio misto'),b1=el('div'),b2=el('div');[b1,b2].forEach(b=>{b.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:.9rem'});h.append(b1,b2);let fatto=false;
  elimina(b1,{U:[[[0,4],[0,4],[4,0],[4,0]],[[3,1],[2,0],[1,3],[0,2]]],rows:['L','D'],cols:['AX','AY','BX','BY'],cw:78,rh:52,hint:'Quale piano del giocatore 2 è battuto da una mescolanza di altri due?',fine:'Restano AX, AY e BX: nessun altro è dominato.',on:ok=>{if(ok&&!fatto){fatto=true;quadrato(b2,{G:[[[0,4],[4,0]],[[3,1],[1,3]]],rows:['L','D'],cols:['AX','BX'],p:9/12,q:3/12,lw:46});b2.addEventListener('input',()=>{if(/Nessuno guadagna/.test(b2.textContent))win()})}}})};
EX['22a']=()=>({q:'Nel gioco del dono la probabilità che sia un amico è \\(p = 0{,}7\\). Il giocatore 1 manda il pacco in ogni caso (\\(G^F G^E\\)) e il giocatore 2 accetta. Quanto vale la casella della forma normale bayesiana per ciascuno?',f:[{l:'payoff del giocatore 1',a:1,t:.001},{l:'payoff del giocatore 2',a:.4,t:.001}],h:'Fai la media dei due rami con pesi 0,7 e 0,3.',s:'Giocatore 1: \\(0{,}7\\cdot 1+0{,}3\\cdot 1=1\\). Giocatore 2: \\(0{,}7\\cdot 1+0{,}3\\cdot(-1)=0{,}4\\), cioè \\(2p-1\\).'});
EX['22b']=()=>({q:'Il prezzo è \\(13 - Q\\). L\'impresa 1 non ha costi; l\'impresa 2 ha costo 0 o 4 con probabilità 1/2 ciascuno, e solo lei lo sa. Trova l\'equilibrio di Nash bayesiano.',f:[{l:'q₁',a:5,t:.01},{l:'q₂ con costo basso',a:4,t:.01},{l:'q₂ con costo alto',a:2,t:.01}],h:'Le migliori risposte sono \\(q_1=\\frac{13-\\bar q_2}{2}\\), dove \\(\\bar q_2\\) è la media dei due tipi, \\(q_2^L=\\frac{13-q_1}{2}\\) e \\(q_2^H=\\frac{9-q_1}{2}\\).',s:'La media è \\(\\bar q_2=\\frac{11-q_1}{2}\\). Quindi \\(q_1=\\frac{13}{2}-\\frac{11-q_1}{4}\\), cioè \\(\\frac34 q_1=\\frac{15}{4}\\) e \\(q_1=5\\). Poi \\(q_2^L=4\\) e \\(q_2^H=2\\).'});
MAPPA[22]={c:'Come si gioca senza sapere chi hai davanti?',r:[{t:'Informazione privata',c:RED,v:['uno sa, l\'altro no','poker, case, costi delle imprese']},{t:'Natura e tipi',c:GRN,v:['la natura sceglie a caso','il tipo è ciò che vedi solo tu','strategia: un\'azione per tipo']},{t:'Il dono',c:PINK,v:['amico o nemico','se mandano tutti, si accetta con p ≥ 1/2']},{t:'Metodo 1',c:YEL,v:['matrice con i payoff medi','poi dominanza e Nash come sempre']},{t:'Metodo 2',c:BLUE,v:['ogni tipo risponde al meglio','utile con tante azioni o tanti tipi']},{t:'Cournot nascosto',c:TEAL,v:['4 contro 3 oppure 1','chi non sa risponde alla media']}]};
QZ['22a']=()=>[{q:'Quante strategie pure ha un giocatore con 3 tipi e 2 azioni?',o:['2','6','8','9'],a:2,e:'Un\'azione per ogni tipo: \\(2 \\cdot 2 \\cdot 2 = 8\\).',h:'Per ogni tipo deve scegliere fra 2 azioni.'}];
QZ['22b']=()=>[{q:'L\'impresa 2 ha costo alto, e l\'impresa 1 non lo sa. Se potesse dimostrarlo, le converrebbe?',o:['Sì, l\'impresa 1 produrrebbe meno','No: l\'impresa 1 produrrebbe di più, sapendo che lei produce poco','È indifferente','Solo se il costo è 4'],a:1,e:'L\'impresa 1 ora produce 4, una via di mezzo. Sapendo che l\'altra ha costo alto, produrrebbe di più e la schiaccerebbe. Sarebbe il tipo a costo basso a volersi far riconoscere.',h:'Come cambia la miglior risposta dell\'impresa 1 se sa che l\'altra produce poco?'}];
QZ['22']=()=>[
 {q:'Che cosa distingue la natura dagli altri giocatori?',o:['Muove sempre per ultima','Conosce tutti i tipi','Gioca l\'equilibrio','Non ha payoff: sceglie con probabilità fissate'],a:3,e:'È un modo per scrivere il caso dentro l\'albero.',h:'La natura ha qualcosa da guadagnare?'},
 {q:'Informazione incompleta e informazione imperfetta sono la stessa cosa?',o:['Sì','No: la seconda riguarda solo la natura','No: nella prima non si conosce qualcosa degli altri giocatori, nella seconda non si vede una mossa già fatta','No: la prima riguarda solo i giochi ripetuti'],a:2,e:'Sasso, carta, forbici ha informazione completa ma imperfetta. Il trucco della natura trasforma la prima nella seconda: il tipo diventa una mossa che gli altri non vedono.',h:'In sasso, carta, forbici sai tutto dell\'altro?'},
 {q:'Il piano \\(A^{12}B^0\\) contro \\(C\\) dà \\((10, 6)\\). Come si ottiene?',o:['Media semplice di (12, 9) e (6, 0)','\\(\\frac13(12, 9) + \\frac23(6, 0)\\)','\\(\\frac23(12, 9) + \\frac13(6, 0)\\)','Somma di (12, 9) e (6, 0)'],a:2,e:'\\(8+2=10\\) e \\(6+0=6\\).',h:'Qual è la probabilità di \\(x = 12\\)?'},
 {q:'Nel Cournot con costi nascosti, \\(q_2^H\\) è 1. Se l\'impresa 1 sapesse di avere davanti il costo alto, l\'equilibrio sarebbe…',o:['lo stesso','\\(q_1 = 14/3\\), \\(q_2 = 2/3\\): lei produrrebbe ancora meno','\\(q_1 = 4\\), \\(q_2 = 3\\)','\\(q_1 = 3\\), \\(q_2 = 1\\)'],a:1,e:'\\(q_1 = 5 - q_2/2\\) e \\(q_2 = 3 - q_1/2\\) danno \\(q_1 = 14/3\\) e \\(q_2 = 2/3\\).',h:'Risolvi le due migliori risposte con un tipo solo.'},
 {q:'Un tipo che capita con probabilità 1/10 potrebbe guadagnare 5 in più cambiando azione. Di quanto migliora il piano completo?',o:['0,5','5','0','50'],a:0,e:'\\(\\Pr(t_i)\\cdot\\Delta = 0{,}5\\). È positivo: se un tipo può migliorare, il profilo non è un equilibrio in nessuno dei due metodi.',h:'Prima che la natura scelga, quanto pesa quel tipo?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,passi,assi,affianca,sfida,seme,mescola,rect,line,lbl,punto,nm,barre}=GI;
STELLE[23]=['pesche','mondi','spirale','sfida|micro|usato'];
const r2=v=>nm(Math.round(v*100)/100),AR='#FF862F';
/* sagoma di un'auto */
const auto=(x,y,c,on)=>'<g transform="translate('+x+' '+y+')" opacity="'+(on?1:.2)+'"><path d="M2 20V14Q3 10 9 9L14 3H28L34 9Q41 10 42 14V20Z" fill="'+c+'"/><circle cx="12" cy="21" r="4.6" fill="#111" stroke="#ddd" stroke-width="1.6"/><circle cx="32" cy="21" r="4.6" fill="#111" stroke="#ddd" stroke-width="1.6"/></g>';
/* che cosa si scambia: 2 tutte, 1 solo bidoni, 0 niente */
const esito=(q,p)=>p>=2000?(p<=1000+2000*q+1e-6?2:0):p<=1000?1:0;
INIT[23]=function(){
(function(){const h=$('#auto23'),lot=tela(280,170,'Venti auto in vendita o ritirate','19rem'),A=assi({W:330,H:290,x:[0,1],y:[0,3000],l:54,r:12,t:12,b:44}),mp=tela(330,290,'Mappa: quota di auto buone e prezzo','22rem'),u=out();let q=.4,p=1800;const ord=mescola([...Array(20).keys()],seme(231));affianca(h,lot,mp);h.append(cur('p, prezzo',0,3000,100,p,v=>{p=v;draw(true)},nm),cur('q, quota di auto buone',0,.95,.05,q,v=>{q=v;draw(true)},r2),u);const m=missione(h,'pesche','Trova la quota più bassa e il prezzo con cui si vendono anche le auto buone.');
  const draw=user=>{const n=Math.round(q*20),e=esito(q,p),off=p>=2000;let s='';ord.forEach((k,i)=>{const b=k<n;s+=auto(8+(i%5)*54,8+Math.floor(i/5)*41,b?GRN:AR,b?off:true)});lot.innerHTML=s;const P=v=>v.map(z=>A.X(z[0]).toFixed(1)+' '+A.Y(z[1]).toFixed(1)).join('L');mp.innerHTML=A.base([0,.25,.5,.75,1],[0,1000,2000,3000],'q, quota di auto buone','p, prezzo')+'<path d="M'+P([[0,0],[1,0],[1,1000],[0,1000]])+'Z" fill="'+AR+'" fill-opacity=".3"/><path d="M'+P([[.5,2000],[1,2000],[1,3000]])+'Z" fill="'+GRN+'" fill-opacity=".38"/>'+lbl(A.X(.5),A.Y(420),'solo bidoni',AR,{s:14.5,w:600})+lbl(A.X(.86),A.Y(2180),'tutte',GRN,{s:14.5,w:600})+lbl(A.X(.3),A.Y(1500),'niente',GRAY,{s:14.5})+punto(A.X(q),A.Y(p),8,YEL,' stroke="#000" stroke-width="2"');
    const v=off?1000+2000*q:1000;u.innerHTML=(off?'A '+nm(p)+' euro si vendono tutte: per Jacob valgono in media '+nm(Math.round(v))+'. ':n?'A '+nm(p)+' euro chi ha un\'auto buona se la tiene: restano i bidoni, che valgono 1000. ':'Ci sono solo bidoni: valgono 1000. ')+(e===2?bene('Jacob compra')+(q>0?', e si scambiano anche le auto buone.':'.'):e===1?'Jacob compra, ma '+male('solo bidoni')+'.':male('Jacob non compra')+'.');if(user)m(e===2&&Math.abs(q-.5)<1e-9)};draw(false)})();
(function(){const h=$('#mondi23'),svg=tela(520,140,'Prezzi accettati da entrambi','36rem'),u=out();let k=0,q=.3;const sc=scelta('Chi conosce la qualità?',[[0,'solo il venditore'],[1,'nessuno'],[2,'tutti e due']],0,v=>{k=v;sc.set(v);draw(true)});h.append(sc,svg,cur('q, quota di auto buone',.05,.95,.05,q,v=>{q=v;draw(true)},r2),u);const m=missione(h,'mondi','Con q sotto 0,5 e un solo mercato, trova il caso in cui si scambiano anche le auto buone.');
  const X=v=>40+v/3000*450;const draw=user=>{const I=k===0?[[0,1000,AR,'solo bidoni']].concat(q>=.5?[[2000,1000+2000*q,GRN,'tutte']]:[]):k===1?[[2000*q,1000+2000*q,GRN,'tutte, allo stesso prezzo']]:[[0,1000,AR,'mercato dei bidoni'],[2000,3000,GRN,'mercato delle auto buone']];let s=line(X(0),96,X(3000),96,'#fff',1.4);[0,1000,2000,3000].forEach(v=>{s+=line(X(v),92,X(v),100,'#fff',1.4)+tx(X(v),118,v,{s:13.5,f:GRAY})});I.forEach(([a,b,c,t])=>{s+=rect(X(a).toFixed(1),62,Math.max(4,X(b)-X(a)).toFixed(1),30,c,null,' rx="7" fill-opacity=".75"')+lbl(clamp((X(a)+X(b))/2,90,430),50,t,c,{s:15,w:600})});svg.innerHTML=s+tx(265,136,'prezzo',{s:13.5,f:GRAY});
    u.innerHTML=k===0?(q>=.5?'Con abbastanza auto buone c\'è anche un prezzo che va bene a tutti.':male('Le auto buone restano ferme')+': nessun prezzo accontenta chi le vende e chi compra.'):k===1?bene('Ci sono sempre prezzi buoni per tutti e due')+': per chi vende l\'auto vale in media '+nm(Math.round(2000*q))+', per chi compra '+nm(Math.round(1000+2000*q))+'.':bene('Ogni auto trova il suo prezzo')+', ma in due mercati separati.';if(user)m(k===1&&q<.5)};draw(false)})();
(function(){const h=$('#spirale23'),svg=tela(520,210,'Auto ordinate per valore: quelle sopra il prezzo escono dal mercato','36rem'),u=out(),P=[750];for(let i=0;i<9;i++)P.push(P[i]*.75);h.append(svg);const m=missione(h,'spirale','Fai scendere il prezzo finché resta in vendita meno del 10% delle auto.');
  const draw=(k,user)=>{const p=P[k],X=v=>34+v*.46;let s='';for(let i=0;i<40;i++){const v=12.5+i*25,on=v<=p;s+=rect(X(v)-4.6,(170-v*.14).toFixed(1),9.2,(v*.14).toFixed(1),on?AR:'#2a3338',null,' rx="2.5"')}s+=line(X(0),170,X(1000),170,'#fff',1.4)+line(X(p),22,X(p),170,YEL,2.6)+lbl(clamp(X(p),70,450),16,'prezzo '+nm(Math.round(p)),YEL,{s:14.5,w:700})+line(X(p/2),170,X(p/2),182,PINK,3)+lbl(clamp(X(p/2),82,440),197,'media per chi vende '+nm(Math.round(p/2)),PINK,{s:13.5});svg.innerHTML=s;const f=p/10;u.innerHTML='È in vendita il '+nm(Math.round(f))+'% delle auto. In media valgono '+nm(Math.round(p/2))+' per chi vende e '+nm(Math.round(.75*p))+' per chi compra: '+(f<10?male('il mercato è quasi sparito')+'.':'meno del prezzo, che deve scendere.');if(user)m(f<10)};passi(h,9,draw,{ms:1000});h.append(u);h.append(h.querySelector('.mis'))})();
};
LAB[23]=function(){const h=$('#lab23');if(!h)return;const win=sfida(h,'usato','cinque decisioni giuste di fila'),Q=[[800,.2],[1500,.9],[2400,.8],[2400,.6],[2600,.9]],t=el('p','ptq'),svg=tela(280,90,'Le auto in circolazione','19rem'),u=out(),a=btn('Compro'),b=btn('Lascio perdere'),nx=pieno('Avanti');let k=0,g=false;h.append(t,svg,riga(a,b,nx),u);
  const lotto=(f)=>{const [p,q]=Q[k],n=Math.round(q*10);let s='';for(let i=0;i<10;i++)s+=auto(8+(i%5)*54,8+Math.floor(i/5)*41,i<n?GRN:AR,!f||i>=n||p>=2000);svg.innerHTML=s},start=()=>{const [p,q]=Q[k];t.innerHTML='Annuncio '+(k+1)+' di 5. Prezzo <b>'+nm(p)+'</b>, auto buone in circolazione <b>'+Math.round(q*100)+'%</b>.';lotto(false);[a,b].forEach(z=>{z.disabled=false});nx.hidden=true;u.innerHTML='Chi venderebbe a questo prezzo?'};
  const dai=s=>{const [p,q]=Q[k],v=p>=2000?1000+2000*q:1000;g=(v>p)===s;lotto(true);u.innerHTML=(g?bene('Giusto'):male('No'))+'. A '+nm(p)+' euro '+(p>=2000?'vendono tutti: in media l\'auto vale ':'vendono solo i bidoni: l\'auto vale ')+nm(Math.round(v))+'. '+(v>p?'Conviene comprare':'Non conviene')+'.'+(g?'':' Si ricomincia.');[a,b].forEach(z=>{z.disabled=true});nx.hidden=false;nx.textContent=g?(k===4?'Gioca ancora':'Avanti'):'Ricomincia';if(g&&k===4)win()};a.onclick=()=>dai(true);b.onclick=()=>dai(false);nx.onclick=()=>{k=g?(k+1)%5:0;start()};start()};
EX['23a']=()=>({q:'Il 70% delle Mustang in circolazione è buono, e solo chi vende sa che auto ha. Fra quali prezzi si possono scambiare anche le auto buone?',f:[{l:'prezzo minimo',a:2000,t:.5},{l:'prezzo massimo',a:2400,t:.5}],h:'Il minimo lo decide chi ha un\'auto buona, il massimo il valore medio per Jacob.',s:'Chi ha un\'auto buona vuole almeno 2000. Per Jacob il valore medio è \\(0{,}7\\cdot 3000+0{,}3\\cdot 1000=2400\\).'});
EX['23b']=()=>({q:'Supponi che a chi la possiede un\'auto buona valga 2500 euro invece di 2000. Tutto il resto resta uguale. Qual è la quota minima di auto buone perché si possano vendere? E qual è il prezzo più alto possibile quando \\(q = 0{,}8\\)?',f:[{l:'quota minima',a:.75,t:.001},{l:'prezzo massimo con q = 0,8',a:2600,t:.5}],h:'Serve un prezzo che stia sopra 2500 e sotto \\(1000+2000q\\).',s:'\\(1000+2000q\\ge 2500\\) dà \\(q\\ge 0{,}75\\). Con \\(q=0{,}8\\) il massimo è \\(2600\\). Più il venditore è affezionato all\'auto buona, più è facile che il mercato si rompa.'});
MAPPA[23]={c:'Perché un\'auto usata buona non si vende?',r:[{t:'Il gioco',c:BLUE,v:['buona: 3000 e 2000','bidone: 1000 e 0','solo chi vende sa']},{t:'Solo bidoni',c:ORG,v:['prezzo fra 0 e 1000','chi ha un\'auto buona se la tiene']},{t:'Tutte e due',c:GRN,v:['prezzo fra 2000 e 1000 + 2000q','serve q ≥ 1/2']},{t:'Niente',c:RED,v:['equilibrio a ogni prezzo','inefficiente: ogni scambio vale 1000']},{t:'Chi sa',c:PUR,v:['nessuno sa: si scambia tutto','sanno tutti: due mercati','sa uno solo: guai']},{t:'Selezione avversa',c:YEL,v:['i migliori escono per primi','rimedi: garanzie, controlli, reputazione']}]};
QZ['23a']=()=>[{q:'\\(q = 0{,}8\\) e \\(p = 1500\\). Che cosa può succedere in equilibrio?',o:['Si scambiano tutte le auto','Si scambiano solo i bidoni','Si scambiano solo le auto buone','Non si scambia niente'],a:3,e:'A 1500 chi ha un\'auto buona non vende. Restano i bidoni, che valgono 1000: Jacob rifiuta. La quota di auto buone in circolazione non conta, perché quelle non sono in vendita.',h:'Chi vende a 1500 euro?'}];
QZ['23b']=()=>[{q:'Perché la garanzia di un anno può sbloccare il mercato?',o:['Perché costa poco a chi vende un\'auto buona e molto a chi vende un bidone, quindi li separa','Perché abbassa il prezzo','Perché obbliga a comprare','Perché fa salire \\(q\\)'],a:0,e:'Chi ha un bidone dovrebbe pagare le riparazioni e non la offre. Vedere la garanzia rivela la qualità.',h:'A chi conviene offrirla?'}];
QZ['23']=()=>[
 {q:'Perché l\'esito con soli bidoni scambiati è inefficiente?',o:['Perché un\'auto buona vale 1000 euro in più per chi compra che per chi vende, e lo scambio non avviene','Perché i bidoni sono brutti','Perché il prezzo è troppo basso per Jacob','Perché Francesco guadagna'],a:0,e:'3000 contro 2000: c\'è un guadagno possibile che va perso.',h:'Quanto vale l\'auto buona per ciascuno dei due?'},
 {q:'\\(q = 0{,}4\\). Esiste un prezzo a cui si vendono anche le auto buone?',o:['Sì, 2000','No: servirebbero almeno 2000 euro, ma il valore medio è 1800','Sì, 1800','Sì, qualunque prezzo sopra 2000'],a:1,e:'\\(1000 + 2000 \\cdot 0{,}4 = 1800 \\lt 2000\\).',h:'Calcola il valore medio per Jacob.'},
 {q:'«Nessuno scambio» è un equilibrio a ogni prezzo. Perché?',o:['Perché tutti ci perdono','Perché il prezzo è fisso','Perché se l\'altro rifiuta, accettare da solo non cambia niente','Perché Jacob ha paura'],a:2,e:'Serve il sì di tutti e due. Nessuna deviazione di uno solo crea lo scambio.',h:'Che cosa succede se cambi idea da solo?'},
 {q:'Nessuno dei due conosce la qualità, e \\(q = 0{,}3\\). A quale prezzo si può scambiare?',o:['A nessuno','A 1000','A 2000','Solo sotto 600'],a:1,e:'Per chi vende l\'auto vale in media 600, per chi compra 1600: ogni prezzo in mezzo va bene, e 1000 è uno di questi.',h:'Calcola i due valori medi.'},
 {q:'Un\'assicurazione alza il premio perché i clienti rimasti sono più rischiosi. Che cosa rischia?',o:['Di guadagnare troppo','Niente','Che se ne vadano i migliori fra i rimasti, e che la media peggiori ancora','Che tutti si assicurino'],a:2,e:'È la stessa spirale delle auto: ogni aumento spinge fuori chi costa meno.',h:'Chi trova troppo caro il nuovo premio?'}];
})();

(function(){
const {tela,bene,male,riga,cur,pieno,corsa,assi,affianca,sfida,seme,rect,line,lbl,punto,nm,barre}=GI;
STELLE[24]=['sincero','meta','ricavi','maledetto','sfida|micro|aste'];
const r1=v=>nm(Math.round(v*10)/10);
INIT[24]=function(){
(function(){const h=$('#seconda24'),A=assi({W:500,H:300,x:[0,900],y:[-430,520],l:52,r:14,b:44}),svg=tela(500,300,'Guadagno al variare dell\'offerta dell\'altro','36rem'),u=out();let b=400;h.append(legend([['#fff','offrendo 500, il tuo valore'],[YEL,'con la tua offerta'],[RED,'dove fai peggio','box']]),svg,cur('la tua offerta',0,900,20,b,v=>{b=v;draw(true)},nm),u);const m=missione(h,'sincero','Trova l\'unica offerta che non fa mai peggio di nessun\'altra.');
  const V=500,g=(x,o)=>x>o?V-o:0;const draw=user=>{const P=(a,z)=>'<path d="M'+[[a,0],[a,V-a],[z,V-z],[z,0]].map(q=>A.X(q[0]).toFixed(1)+' '+A.Y(q[1]).toFixed(1)).join('L')+'Z" fill="'+RED+'" fill-opacity=".45"/>';let s=A.base([0,200,400,[500,'500'],700,900],[-400,-200,0,250,500],'offerta dell\'altro','il tuo guadagno');if(b<V)s+=P(b,V);if(b>V)s+=P(V,b);s+=line(A.X(0),A.Y(0),A.X(900),A.Y(0),'#777',1.2)+A.poli([[0,500],[500,0],[900,0]],'#fff',3)+A.poli([[0,500],[b,V-b],[b,0],[900,0]],YEL,3,' stroke-dasharray="8 6"')+line(A.X(b),A.Y(-430),A.X(b),A.Y(-395),YEL,3)+lbl(clamp(A.X(b)+(b>=V?-74:0),120,420),A.Y(-340),'la tua offerta '+b,YEL,{s:13.5});svg.innerHTML=s;
    u.innerHTML=b===V?bene('Non fai mai peggio')+', qualunque cosa offra l\'altro. E non ti serve sapere niente di lui.':b<V?'Se l\'altro offre fra '+b+' e 500 '+male('perdi un\'asta che ti avrebbe fatto guadagnare')+', fino a '+(V-b)+' euro.':'Se l\'altro offre fra 500 e '+b+' '+male('vinci pagando troppo')+', e perdi fino a '+(b-V)+' euro.';if(user)m(b===V)};draw(false)})();
(function(){const h=$('#prima24'),A=assi({W:270,H:240,x:[0,1],y:[0,900],l:48,r:10,b:44}),C=assi({W:290,H:240,x:[0,900],y:[0,460],l:48,r:12,b:44}),s1=tela(270,240,'Probabilità di vincere e guadagno se si vince','18rem'),s2=tela(290,240,'Guadagno atteso al variare dell\'offerta','19rem'),u=out();let v=600,x=150;affianca(h,s1,s2);h.append(cur('v, il tuo valore',100,900,20,v,z=>{v=z;draw(true)},nm),cur('x, la tua offerta',0,900,10,x,z=>{x=z;draw(true)},nm),u);const m=missione(h,'meta','Metti il valore a 600 e trova l\'offerta con il guadagno atteso più alto.');
  const f=z=>(v-z)*Math.min(1,z/450);const draw=user=>{const p=Math.min(1,x/450),g=v-x;s1.innerHTML=A.base([0,.5,1],[0,300,600,900],'probabilità di vincere','guadagno se vinci')+(g>0?rect(A.X(0),A.Y(g).toFixed(1),(A.X(p)-A.X(0)).toFixed(1),(A.Y(0)-A.Y(g)).toFixed(1),YEL,YEL,' fill-opacity=".35" stroke-width="2.4"'):'');s2.innerHTML=C.base([0,300,600,900],[0,150,300,450],'offerta','guadagno atteso')+C.clip(C.curva(f,PINK,3))+(f(x)>=0?punto(C.X(x),C.Y(f(x)),8,YEL,' stroke="#000" stroke-width="2"'):'');
    u.innerHTML='Vinci nel '+Math.round(p*100)+'% dei casi, e se vinci guadagni '+nm(g)+'. In media <b>'+r1(f(x))+'</b>. '+(x===v/2?bene('È il massimo')+': metà del tuo valore.':x>v?male('Offri più di quanto vale')+'.':x<v/2?'Un\'offerta più alta vincerebbe più spesso.':'Un\'offerta più bassa costerebbe meno.');if(user)m(v===600&&x===300)};draw(false)})();
(function(){const h=$('#ricavi24'),A=assi({W:500,H:260,x:[0,2000],y:[0,600],l:50,r:24,b:44}),svg=tela(500,260,'Incasso medio delle due aste','36rem'),u=out();let r=seme(2424),n=0,a=0,b=0,Pa=[],Pb=[];const passo=()=>{for(let i=0;i<20&&n<2000;i++){const x=r()*900,y=r()*900;n++;a+=Math.max(x,y)/2;b+=Math.min(x,y);if(n<20||n%10===0){Pa.push([n,a/n]);Pb.push([n,b/n])}}draw(true);return n<2000},go=corsa('Fai le aste',passo,90,'Pausa'),rs=btn('Ricomincia');h.append(legend([[PINK,'primo prezzo'],[BLUE,'secondo prezzo']]),svg,riga(go,rs),u);const m=missione(h,'ricavi','Fai almeno 1000 aste e confronta i due incassi medi.');
  const draw=user=>{svg.innerHTML=A.base([0,500,1000,1500,2000],[0,150,300,450,600],'aste fatte','incasso medio')+line(A.X(0),A.Y(300),A.X(2000),A.Y(300),'#fff',1.4,' stroke-dasharray="5 5"')+A.poli(Pb,BLUE,2.6)+A.poli(Pa,PINK,2.6);u.innerHTML=n?n+' aste. Incasso medio: primo prezzo <b class="k-pink">'+r1(a/n)+'</b>, secondo prezzo <b class="k-blue">'+r1(b/n)+'</b>.'+(n>=1000?' '+bene('Tutte e due intorno a 300')+'.':''):'Premi per cominciare.';if(user)m(n>=1000)};rs.onclick=()=>{go.stop();r=seme(2424);n=a=b=0;Pa=[];Pb=[];draw(false)};draw(false)})();
(function(){const h=$('#maledetto24'),svg=tela(500,150,'Stime delle compagnie intorno al valore vero','36rem'),u=out();let n=5,d=0,k=1;const c1=cur('quante compagnie',2,10,1,n,v=>{n=v;draw(true)},nm),c2=cur('sconto sull\'offerta',0,100,1,d,v=>{d=v;draw(true)},nm),nu=btn('Altre stime');h.append(svg,c1,c2,riga(nu),u);nu.onclick=()=>{k++;draw(true)};const m=missione(h,'maledetto','Con cinque compagnie, trova lo sconto più piccolo con cui chi vince in media non perde.');
  const X=v=>250+(v-500)*2.1;const draw=user=>{const r=seme(77+k*31),E=Array.from({length:n},()=>(r()*2-1)*100),M=Math.max(...E);let s=line(X(395),80,X(605),80,'#777',1.4)+line(X(500),34,X(500),98,'#fff',2)+lbl(X(500),26,'vale 500','#fff',{s:14});[400,450,550,600].forEach(v=>{s+=tx(X(v),116,v,{s:13,f:GRAY})});E.forEach(e=>{s+=punto(X(500+e),80,e===M?9:6.5,e===M?YEL:'#9aa3a9',' stroke="#000" stroke-width="1.5"')});s+=lbl(clamp(X(500+M),70,430),58,'stima più alta '+Math.round(500+M),YEL,{s:13.5,w:600})+(d?GI.freccia(X(500+M),80,X(500+M-d),80,{c:RED,w:3,h:10,r1:9})+lbl(clamp(X(500+M-d),70,430),140,'offre '+Math.round(500+M-d),RED,{s:13.5}):'');svg.innerHTML=s;const g=d-100*(n-1)/(n+1),q=d-M;
    u.innerHTML='In questa gara il vincitore '+(q>=0?'guadagna '+Math.round(q):'perde '+Math.round(-q))+'. In media, con '+n+' compagnie e sconto '+d+', '+(g>=0?bene('guadagna '+r1(g)):male('perde '+r1(-g)))+'.';if(user)m(n===5&&d===67)};draw(false)})();
};
LAB[24]=function(){const h=$('#lab24');if(!h)return;const win=sfida(h,'aste','dieci aste, almeno il 95% del guadagno di equilibrio'),t=el('p','ptq'),bv=tela(340,130,'Tuo valore, tua offerta, offerta dell\'altro','24rem'),u=out(),go=pieno('Consegna la busta'),nx=pieno('Asta seguente');let g=0,k,L,tot,eq,b=300,fatto;const c=cur('la tua offerta',0,900,10,b,v=>{b=v;dis(null)},nm);h.append(t,bv,c,riga(go,nx),u);
  const dis=o=>{const B=barre([['valore',L[k][0],'#cfd8dc',nm(L[k][0])],['tu',b,PINK,nm(b)],['altro',o===null?0:o,BLUE,o===null?'?':nm(o)]],{max:900,l:62});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s};
  const start=()=>{const r=seme(4100+g*13);g++;L=Array.from({length:10},()=>[Math.round(r()*44)*20+20,Math.round(r()*900)]);k=0;tot=eq=0;turno()};
  const turno=()=>{t.innerHTML='Asta '+(k+1)+' di 10, <b>'+(k<5?'secondo':'primo')+' prezzo</b>. Il quadro per te vale <b>'+nm(L[k][0])+'</b>.';fatto=false;go.hidden=false;nx.hidden=true;u.innerHTML=k===0?'Quanto offri?':'Finora '+nm(Math.round(tot))+'.';dis(null)};
  go.onclick=()=>{const [v,w]=L[k],s=k<5,o=s?w:Math.round(w/2),pg=x=>x>o?(s?v-o:v-x):x===o?(v-o)/2:0,z=pg(b);tot+=z;eq+=pg(s?v:v/2);dis(o);const f=k===9;u.innerHTML=(b>o?'Vinci e paghi '+nm(s?o:b)+': '+(z>=0?'guadagni '+nm(z):male('perdi '+nm(-z))):b===o?'Parità.':'Vince l\'altro.')+' Totale '+nm(Math.round(tot))+'.'+(f?' Con le strategie della lezione avresti fatto '+nm(Math.round(eq))+'. '+(tot>=.95*eq?bene('Obiettivo raggiunto')+'.':male('Non basta')+'.'):'');go.hidden=true;nx.hidden=false;nx.textContent=f?'Altre dieci aste':'Asta seguente';if(f&&tot>=.95*eq)win()};nx.onclick=()=>{if(k===9)start();else{k++;turno()}};start()};
EX['24a']=()=>({q:'Per te il quadro vale 640. Quanto offri nell\'asta al secondo prezzo? E in quella al primo prezzo, se l\'altro offre metà del suo valore? Quanto ti aspetti di guadagnare in quest\'ultima?',f:[{l:'offerta, secondo prezzo',a:640,t:.5},{l:'offerta, primo prezzo',a:320,t:.5},{l:'guadagno atteso, primo prezzo',a:227.6,t:.6}],h:'Al primo prezzo il guadagno atteso è \\((640-x)\\,x/450\\).',s:'Al secondo prezzo il tuo valore, 640. Al primo la metà, 320: vinci con probabilità \\(320/450=0{,}711\\) e guadagni 320, in media \\(227{,}6\\).'});
EX['24b']=()=>({q:'Due compratori, valori indipendenti e uniformi fra 0 e 600. Quanto vale in media il più alto dei due? E quanto incassa in media chi vende, in ciascuna delle due aste?',f:[{l:'valore medio del più alto',a:400,t:.5},{l:'incasso medio',a:200,t:.5}],h:'Il massimo di due numeri uniformi fra 0 e \\(M\\) vale in media \\(2M/3\\).',s:'\\(2\\cdot 600/3=400\\). Al primo prezzo si incassa la metà, 200; al secondo il valore più basso, che in media è \\(600/3=200\\).'});
MAPPA[24]={c:'Quanto conviene offrire a un\'asta?',r:[{t:'Il gioco',c:GRN,v:['valori privati, a caso fra 0 e 900','una strategia: un\'offerta per ogni valore']},{t:'Secondo prezzo',c:BLUE,v:['si paga l\'offerta dell\'altro','offri il tuo valore','debolmente dominante']},{t:'Primo prezzo',c:PINK,v:['si paga la propria offerta','offri metà del valore','più basso: guadagni di più, vinci meno']},{t:'Ricavi',c:YEL,v:['in media uguali: 300','il più alto vale in media 600']},{t:'Valore comune',c:RED,v:['petrolio: uguale per tutti, ignoto','vince chi ha stimato di più','chiediti quanto vale sapendo che hai vinto']}]};
QZ['24a']=()=>[{q:'Asta al secondo prezzo, il tuo valore è 500. Offri 500, l\'altro 499. Quanto guadagni? E se avessi offerto 700?',o:['1 in tutti e due i casi','0 e 201','1 e −199','500 e 700'],a:0,e:'Vinci e paghi 499 comunque: il prezzo lo decide l\'altro. Offrire 700 cambia qualcosa solo se l\'altro supera 500, e in quel caso ci perdi.',h:'Chi decide quanto paghi?'}];
QZ['24b']=()=>[{q:'Valori 600 e 500. Quale asta rende di più alla venditrice, questa volta?',o:['Il primo prezzo: 300 contro 250','Uguale: 300','Il primo prezzo: 600 contro 500','Il secondo prezzo: 500 contro 300'],a:3,e:'Al primo prezzo il vincitore offre 300. Al secondo paga 500. La singola asta può andare in un senso o nell\'altro; a essere uguali sono le medie.',h:'Quanto offre chi ha 600 al primo prezzo?'}];
QZ['24']=()=>[
 {q:'Perché nell\'asta al secondo prezzo non serve prevedere che cosa farà l\'altro?',o:['Perché l\'altro offre sempre la verità','Perché le offerte sono segrete','Perché offrire il proprio valore non è mai peggio di un\'altra offerta, qualunque sia la sua','Perché si paga sempre 300'],a:2,e:'È una strategia debolmente dominante. Al primo prezzo, invece, la miglior offerta dipende da come offre l\'altro.',h:'Quale proprietà ha una strategia dominante?'},
 {q:'Asta al primo prezzo, valore 800, l\'altro offre metà del suo valore. Conviene offrire 450?',o:['Sì, così vinci sempre','Sì, è metà di 900','No, conviene 800','No: con 400 vinci un po\' meno spesso ma in media guadagni di più'],a:3,e:'Con 450 guadagni 350 di sicuro. Con 400: \\(400 \\cdot 400/450 = 355{,}6\\).',h:'Calcola i due guadagni attesi.'},
 {q:'Il massimo di due valori uniformi fra 0 e 900 è in media…',o:['450','675','600','900'],a:2,e:'Due terzi del massimo possibile. Il minimo è in media 300, un terzo.',h:'I due valori dividono in media l\'intervallo in tre parti uguali.'},
 {q:'Che cosa impari, vincendo la gara per un giacimento?',o:['Che la tua stima era giusta','Che gli altri hanno offerto meno, quindi probabilmente le loro stime erano più basse della tua','Che il giacimento è ricco','Niente'],a:1,e:'È una cattiva notizia sul valore: va messa in conto prima di offrire.',h:'Se tutti usano la stessa regola, chi vince?'},
 {q:'Nell\'asta del quadro c\'è la maledizione del vincitore?',o:['Sì, sempre','No: il tuo valore lo conosci già, e vincere non lo cambia','Solo al secondo prezzo','Solo se i compratori sono molti'],a:1,e:'Con valori privati la stima degli altri non ti dice niente su quanto il quadro vale per te.',h:'Il valore del quadro per te dipende da quello che sanno gli altri?'}];
})();

(function(){
const {tela,bene,male,riga,cur,scelta,pieno,affianca,sfida,seme,mescola,rect,line,lbl,punto,nm,alb,barre}=GI;
STELLE[25]=['test','variante','credenza','pbe','sfida|micro|pacchi'];
const r2=v=>nm(Math.round(v*100)/100),pc=v=>nm(Math.round(v*1000)/10)+'%';
/* albero del dono; e = payoff del ramo del nemico [accetta, rifiuta] */
const dono=(svg,e,on,extra)=>{svg.setAttribute('viewBox','72 0 510 304');const N={n:{x:270,y:150,p:'N'},f:{x:270,y:56,p:'1'},e:{x:270,y:244,p:'1',dy:28},f0:{x:120,y:56,pay:[0,0],pa:'end'},e0:{x:120,y:244,pay:[0,0],pa:'end'},f2:{x:410,y:56,p:'2'},e2:{x:410,y:244,p:'2',dy:28},a:{x:530,y:22,pay:[1,1]},b:{x:530,y:92,pay:[-1,0]},c:{x:530,y:208,pay:[1,e[0]]},d:{x:530,y:280,pay:[-1,e[1]]}},E=[['n','f',''],['n','e',''],['f','f0','N',{dy:-9}],['e','e0','N',{dy:-9}],['f','f2','G',{dy:-9}],['e','e2','G',{dy:-9}],['f2','a','A'],['f2','b','R'],['e2','c','A'],['e2','d','R']];svg.innerHTML=alb(N,E,{info:[['f2','e2']],ic:0,on})+lbl(256,108,'amico','#fff',{s:15,a:'end'})+lbl(256,200,'nemico','#fff',{s:15,a:'end'})+(extra||'')};
const via=(g,h,s)=>(a,b)=>(a==='f'&&b===(g?'f2':'f0'))||(a==='e'&&b===(h?'e2':'e0'))?P1C:(a==='f2'&&b===(s?'a':'b'))||(a==='e2'&&b===(s?'c':'d'))?P2C:null;
INIT[25]=function(){
(function(){const h=$('#test25'),cv=tela(520,262,'Mille persone, malati e positivi','36rem'),u=out();let H=.1,S=99,F=1;const ord=mescola([...Array(1000).keys()],seme(2501));h.append(legend([[RED,'malato, positivo','dot'],[ORG,'malato, negativo','dot'],[YEL,'sano, ma positivo','dot'],['#3a444a','sano, negativo','dot']]),cv,cur('diffusione della malattia',.1,20,.1,H,v=>{H=v;draw(true)},v=>nm(Math.round(v*10)/10)+'%'),cur('malati riconosciuti',50,100,1,S,v=>{S=v;draw(true)},v=>v+'%'),cur('sani dati per malati',0,30,1,F,v=>{F=v;draw(true)},v=>v+'%'),u);const m=missione(h,'test','Senza toccare il test, trova la diffusione a cui un positivo è malato una volta su due.');
  const draw=user=>{const m0=Math.round(H*10),a=Math.round(m0*S/100),b=Math.round((1000-m0)*F/100);let s='';ord.forEach((k,i)=>{const c=k<a?RED:k<m0?ORG:k<m0+b?YEL:'#3a444a';s+=punto(12+(i%50)*10.12,12+Math.floor(i/50)*12.4,k<m0+b?4.9:3.4,c)});cv.innerHTML=s;const q=H/100*S/100,w=(1-H/100)*F/100,p=q+w>0?q/(q+w):null;u.innerHTML=(p===null?'Nessuno risulta positivo.':(a===1?'Un positivo malato':a+' positivi malati')+' e '+(b===1?'uno sano':b+' sani')+'. Un positivo è malato con probabilità <b>'+pc(p)+'</b>. '+(Math.abs(p-.5)<.002?bene('Una volta su due')+'.':''));if(user)m(p!==null&&Math.abs(p-.5)<.002&&S===99&&F===1)};draw(false)})();
(function(){const h=$('#variante25'),svg=tela(610,304,'Variante del gioco del dono','34rem'),u=out();let g=1,e=1,s=1;const s1=scelta('L\'amico',[[1,'manda'],[0,'non manda']],g,v=>{g=v;s1.set(v);draw(true)}),s2=scelta('Il nemico',[[1,'manda'],[0,'non manda']],e,v=>{e=v;s2.set(v);draw(true)}),s3=scelta('Tu, se arriva un pacco',[[1,'accetti'],[0,'rifiuti']],s,v=>{s=v;s3.set(v);draw(true)}),box=el('div');box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(10rem,1fr));gap:.9rem;width:100%';box.append(s1,s2,s3);h.append(svg,box,u);const m=missione(h,'variante','Trova l\'equilibrio di Nash bayesiano in cui il giocatore 2 farebbe la scelta sbagliata.');
  const draw=user=>{dono(svg,[0,-1],via(g,e,s));const d1=s?(!g||!e):(g||e),d2=(g||e)&&!s,ne=!d1&&!d2;u.innerHTML=(ne?bene('Equilibrio di Nash bayesiano')+'. ':male('Non è un equilibrio')+': '+(d1?(s?'chi non manda vorrebbe mandare':'chi manda vorrebbe smettere'):'a te conviene accettare')+'. ')+(s?'Accettare è la scelta giusta in tutti e due i nodi.':'Ma rifiutare è peggio in tutti e due i nodi: 0 invece di 1, −1 invece di 0. '+male('Non è sequenzialmente razionale')+'.');if(user)m(ne&&!s)};draw(false)})();
(function(){const h=$('#credenza25'),svg=tela(330,250,'Aree: chi manda il pacco','22rem'),bv=tela(340,46,'Convinzione q','22rem'),u=out();let p=.5,g=1,e=1;const c0=cur('p, amici in partenza',.05,.95,.05,p,v=>{p=v;draw(true)},r2),c1=cur('l\'amico manda',0,1,.05,g,v=>{g=v;draw(true)},r2),c2=cur('il nemico manda',0,1,.05,e,v=>{e=v;draw(true)},r2);affianca(h,svg,[bv,c0,c1,c2]);h.append(u);const m=missione(h,'credenza','Con p = 0,5, fai in modo che la convinzione q sia 2/3.');
  const draw=user=>{const w=290,X=20,H=200,a=w*p;svg.innerHTML=rect(X,14,a.toFixed(1),H,'#1b1419','#6a5a66')+rect(X+a,14,(w-a).toFixed(1),H,'#141a14','#5a6a5a')+rect(X,(14+H*(1-g)).toFixed(1),a.toFixed(1),(H*g).toFixed(1),PINK,null,' fill-opacity=".75"')+rect(X+a,(14+H*(1-e)).toFixed(1),(w-a).toFixed(1),(H*e).toFixed(1),'#9aa3a9',null,' fill-opacity=".75"')+tx(X+a/2,236,'amico',{s:14.5,f:PINK})+tx(X+a+(w-a)/2,236,'nemico',{s:14.5,f:'#cfd8dc'});const n=p*g,d=n+(1-p)*e,q=d>0?n/d:null,B=barre([['q',q||0,YEL,q===null?'libera':r2(q)]],{max:1,l:26});bv.setAttribute('viewBox','0 0 '+B.W+' '+B.H);bv.innerHTML=B.s+line(26+.5*(340-26-64),0,26+.5*(340-26-64),36,'#fff',2,' stroke-dasharray="4 4"');
    u.innerHTML=q===null?'Nessuno manda pacchi: '+male('Bayes non si può usare')+', e qualunque convinzione va bene.':'q = '+r2(n)+' / ('+r2(n)+' + '+r2((1-p)*e)+') = <b>'+GI.fraz(q)+'</b>. '+(Math.abs(q-.5)<1e-9?'Accettare e rifiutare rendono lo stesso.':q>.5?bene('Accetti')+'.':male('Rifiuti')+'.');if(user)m(Math.abs(p-.5)<1e-9&&q!==null&&Math.abs(q-2/3)<1e-6)};draw(false)})();
(function(){const h=$('#ricetta25'),svg=tela(610,304,'Gioco del dono','34rem'),u=out(),L=[[0,1,'manda solo il nemico'],[1,0,'manda solo l\'amico'],[1,1,'mandano tutti e due'],[0,0,'non manda nessuno']],presi=new Set();let k=0,p=.9,q0=.9;u.style.minHeight='7.5rem';const sc=scelta('1. Scegli la strategia del giocatore 1',L.map((l,i)=>[i,l[2]]),0,v=>{k=v;sc.set(v);draw(true)}),cq=cur('q, la tua convinzione',0,1,.05,q0,v=>{q0=v;draw(true)},r2);h.append(sc,svg,cur('p, amici in partenza',.05,.95,.05,p,v=>{p=v;draw(true)},r2),cq,u);const m=missione(h,'pbe','Con p = 0,9 trova tutti e due gli equilibri bayesiani perfetti.');
  const draw=user=>{const [g,e]=L[k],lib=k===3,q=lib?q0:p*g/(p*g+(1-p)*e);cq.hidden=!lib;const pari=Math.abs(q-.5)<1e-9,s=pari?(k===2?1:0):q>.5?1:0;dono(svg,[-1,0],via(g,e,s),lbl(424,150,'q = '+r2(q),YEL,{s:16,w:700,a:'start'}));const imita=s?(!g||!e):(g||e),ok=!imita;if(ok&&Math.abs(p-.9)<1e-9)presi.add(k);
    u.innerHTML='2. Convinzione: '+(lib?'il pacco non arriva mai, quindi q è libera; hai scelto '+r2(q):'q = '+r2(q)+' per la regola di Bayes')+'.<br>3. Risposta: '+(pari?'indifferente, prendiamo '+(s?'A':'R'):s?'accetti (A)':'rifiuti (R)')+'.<br>4. '+(ok?bene('Nessun tipo vuole cambiare: è un PBE')+'.':male((s?(k===1?'Il nemico vorrebbe imitare l\'amico':k===0?'L\'amico vorrebbe imitare il nemico':'Conviene mandare il pacco'):'Chi manda il pacco viene rifiutato e smette')+': non è un PBE')+'.')+(Math.abs(p-.9)<1e-9?' Trovati '+presi.size+' su 2.':'');if(user)m(presi.has(2)&&presi.has(3))};draw(false)})();
};
LAB[25]=function(){const h=$('#lab25');if(!h)return;const win=sfida(h,'pacchi','cinque pacchi giusti di fila'),Q=[[.3,1,.2],[.7,.2,.8],[.9,.1,1],[.2,.9,.2],[.6,.3,.5]],t=el('p','ptq'),svg=tela(340,90,'Amici e nemici che mandano pacchi','24rem'),u=out(),a=btn('Apro'),b=btn('Rimando indietro'),nx=pieno('Avanti');let k=0,g=false;h.append(t,svg,riga(a,b,nx),u);
  const start=()=>{const [p,x,y]=Q[k];t.innerHTML='Pacco '+(k+1)+' di 5. Gli amici sono il <b>'+Math.round(p*100)+'%</b> e mandano pacchi nel <b>'+Math.round(x*100)+'%</b> dei casi; i nemici nel <b>'+Math.round(y*100)+'%</b>.';svg.innerHTML='';[a,b].forEach(z=>{z.disabled=false});nx.hidden=true;u.innerHTML='Da chi arriva, più probabilmente?'};
  const dai=s=>{const [p,x,y]=Q[k],n=p*x,d=(1-p)*y,q=n/(n+d);g=(q>.5)===s;const B=barre([['amici',n,PINK,r2(n)],['nemici',d,'#9aa3a9',r2(d)]],{max:Math.max(.35,n,d),l:66});svg.setAttribute('viewBox','0 0 '+B.W+' '+B.H);svg.innerHTML=B.s;u.innerHTML=(g?bene('Giusto'):male('No'))+'. Su 100 persone arrivano '+nm(Math.round(n*100))+' pacchi da amici e '+nm(Math.round(d*100))+' da nemici: q = '+r2(q)+'.'+(g?'':' Si ricomincia.');[a,b].forEach(z=>{z.disabled=true});nx.hidden=false;nx.textContent=g?(k===4?'Gioca ancora':'Avanti'):'Ricomincia';if(g&&k===4)win()};a.onclick=()=>dai(true);b.onclick=()=>dai(false);nx.onclick=()=>{k=g?(k+1)%5:0;start()};start()};
EX['25a']=()=>({q:'Un\'altra malattia colpisce il 2% delle persone. Il test riconosce il 90% dei malati e dà per malato il 5% dei sani. Se il test è positivo, con che probabilità sei malato? (in %)',f:[{l:'probabilità in %',a:26.9,t:.2}],h:'Prendi 1000 persone: quante sono malate e positive? Quante sane e positive?',s:'Malati positivi: \\(20\\cdot 0{,}9=18\\). Sani positivi: \\(980\\cdot 0{,}05=49\\). \\(18/67=26{,}9\\%\\).'});
EX['25b']=()=>({q:'Gioco del dono originale, \\(p = 0{,}4\\). L\'amico manda sempre il pacco, il nemico una volta su due. Arriva un pacco: quanto vale \\(q\\)? E quanto ti aspetti di guadagnare accettando?',f:[{l:'q',a:.4/.7,t:.003},{l:'guadagno atteso accettando',a:.8/.7-1,t:.003}],h:'\\(q=\\frac{p\\cdot 1}{p\\cdot 1+(1-p)\\cdot 0{,}5}\\); accettare vale \\(q-(1-q)\\).',s:'\\(q=0{,}4/(0{,}4+0{,}3)=0{,}571\\). Accettare vale \\(2q-1=0{,}143\\gt 0\\): conviene, anche se in partenza i nemici erano la maggioranza.'});
MAPPA[25]={c:'Quanto pesa una prova?',r:[{t:'Il test di Niko',c:RED,v:['1 malato su 1000, 10 falsi positivi','9%, non 99%']},{t:'Bayes',c:YEL,v:['casi veri con la prova, diviso tutti i casi con la prova','da a priori a a posteriori']},{t:'Perché non basta SPE',c:ORG,v:['senza sottogiochi propri non controlla niente','rifiutare un regalo sempre gradito']},{t:'Convinzioni nel gioco',c:PINK,v:['la mossa di chi sa è una prova','fuori dal percorso la convinzione è libera']},{t:'PBE',c:GRN,v:['azioni ottime in ogni insieme di informazione','convinzioni secondo Bayes dove si può']},{t:'Due famiglie',c:BLUE,v:['separante: la mossa rivela il tipo','pooling: tutti fanno lo stesso']}]};
QZ['25a']=()=>[{q:'Il test di Niko viene ripetuto, con un esame indipendente e uguale, ed è di nuovo positivo. Che probabilità ha adesso?',o:['Circa il 91%','Ancora il 9%','Circa il 18%','99,9%'],a:0,e:'La probabilità a priori ora è circa 9%: \\(0{,}09 \\cdot 0{,}99 / (0{,}09 \\cdot 0{,}99 + 0{,}91 \\cdot 0{,}01) \\approx 0{,}91\\). Ogni prova parte da dove era arrivata la precedente.',h:'La nuova probabilità a priori è quella a cui eri arrivato.'}];
QZ['25b']=()=>[{q:'\\(p = 0{,}3\\). Quali equilibri bayesiani perfetti puri ha il gioco del dono originale?',o:['Nessuno','Solo «non manda nessuno», con \\(q \\le 1/2\\)','Solo «mandano tutti»','Tutti e due'],a:1,e:'Se mandassero tutti, \\(q = 0{,}3\\) e rifiuteresti, quindi smetterebbero. Resta quello in cui non arriva niente.',h:'Se mandano tutti, quanto vale \\(q\\)?'}];
QZ['25']=()=>[
 {q:'Perché un test affidabile al 99% può sbagliare quasi sempre quando dice «positivo»?',o:['Perché i sani sono così tanti che anche l\'1% di errori supera i malati veri','Perché è fatto male','Perché i malati non si fanno controllare','Perché i sani risultano positivi più spesso dei malati'],a:0,e:'Dieci falsi positivi contro un malato vero. Dipende dalla diffusione, non solo dal test.',h:'Quanti sono i sani, su mille?'},
 {q:'Amici e nemici mandano pacchi con la stessa frequenza. Che cosa impari quando ne arriva uno?',o:['Che è un amico','Niente: \\(q = p\\)','Che è un nemico','Che \\(q = 1/2\\)'],a:1,e:'Una prova ugualmente probabile nei due casi non sposta la convinzione.',h:'Nella formula, semplifica la frequenza comune.'},
 {q:'Perché la variante del gioco del dono serve a introdurre il PBE?',o:['Perché non ha equilibri di Nash','Perché ha tre giocatori','Perché il giocatore 2 è irrazionale','Perché un equilibrio perfetto nei sottogiochi può prescrivere una scelta sbagliata in un punto non raggiunto'],a:3,e:'Non ci sono sottogiochi propri, quindi quel criterio non elimina niente. Controllare ogni insieme di informazione sì.',h:'Quanti sottogiochi ha?'},
 {q:'In un PBE, quando la convinzione può essere scelta liberamente?',o:['Mai','Quando \\(p = 1/2\\)','Negli insiemi di informazione che non si raggiungono mai','Sempre'],a:2,e:'Lì Bayes dividerebbe per zero. La convinzione però deve esserci, e l\'azione deve essere ottima rispetto a quella.',h:'Quando il denominatore è zero?'},
 {q:'«Manda solo l\'amico» non è un equilibrio. Chi lo rompe?',o:['Il giocatore 2, che rifiuta','L\'amico, che smette','Il nemico: visto che il pacco verrebbe accettato, gli conviene mandarlo','La natura'],a:2,e:'Con \\(q = 1\\) accetti, e il nemico prende 1 invece di 0 se manda anche lui. Per separarsi, imitare deve costare: è la lezione 26.',h:'Che cosa prende il nemico se manda, e tu accetti?'}];
})();

(function(){
const {tela,bene,male,cur,scelta,sfida,smista,rect,line,lbl,punto,nm,alb,barre,assi}=GI;
STELLE[26]=['soglia26','separa','imprevisto','esame','sfida|micro|rettore'];
const kl=(t,c)=>'<b style="color:'+c+'">'+t+'</b>',r2=v=>nm(Math.round(v*100)/100);
INIT[26]=function(){
(function(){const h=$('#posto26'),A=assi({W:470,H:270,x:[0,1],y:[0,10],l:44,r:16,b:44}),svg=tela(470,270,'Profitto atteso dell\'azienda','34rem'),u=out();let r=.7;h.append(legend([[BLUE,'ti fa manager'],[GRAY,'ti fa impiegato']]),svg,cur('r, probabilità che tu sia bravo',0,1,.05,r,v=>{r=v;draw(true)},r2),u);const m=missione(h,'soglia26','Trova la convinzione a cui per l\'azienda i due posti rendono uguale.');
  const draw=user=>{const M=10*r;svg.innerHTML=A.base([0,.2,.4,.6,.8,1],[0,4,10],'r','profitto atteso')+line(A.X(0),A.Y(4),A.X(1),A.Y(4),GRAY,3)+line(A.X(0),A.Y(0),A.X(1),A.Y(10),BLUE,3.4)+line(A.X(r),A.Y(0),A.X(r),A.Y(Math.max(M,4)),'#fff',1.4,' stroke-dasharray="4 5"')+punto(A.X(r),A.Y(4),M>4?5:8,M>4?GRAY:'#fff')+punto(A.X(r),A.Y(M),M>4?8:5,BLUE)+line(A.X(1/3),A.Y(0),A.X(1/3),A.Y(.45),YEL,3)+lbl(A.X(1/3)-7,A.Y(.5),'1/3',YEL,{s:14,w:700,a:'end'});
    u.innerHTML='Manager: 10 · '+r2(r)+' = <b>'+r2(M)+'</b>. Impiegato: <b>4</b>. '+(Math.abs(M-4)<1e-9?bene('Indifferente')+': la soglia è 2/5.':M>4?'Ti fa '+kl('manager',BLUE)+'.':'Ti fa '+kl('impiegato',GRAY)+'.');if(user)m(Math.abs(M-4)<1e-9)};draw(false)})();
(function(){const h=$('#albero26'),svg=tela(600,318,'Gioco dei segnali sul mercato del lavoro','38rem'),u=out();let s={H:0,L:0},q0=.2;u.style.minHeight='7.5rem';const mk=(k,t)=>{const c=scelta(t,[[1,'studia'],[0,'non studia']],s[k],v=>{s[k]=v;c.set(v);draw(true)});return c},cq=cur('convinzione su chi non ti aspettavi',0,1,.05,q0,v=>{q0=v;draw(true)},r2),box=el('div');box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(11rem,1fr));gap:.9rem;width:100%';box.append(mk('H','Il bravo (H)'),mk('L','Il meno bravo (L)'));h.append(svg,box,cq,u);const m=missione(h,'separa','Trova l\'equilibrio separante.');
  const draw=user=>{const mE=(s.H?1/3:0)+(s.L?2/3:0),mN=1-mE,q=mE>0?(s.H?1/3:0)/mE:q0,p=mN>1e-9?(s.H?0:1/3)/mN:q0,E=q>.4?'M':'C',N=p>.4?'M':'C';cq.hidden=mE>0&&mN>1e-9;const V=j=>j==='M'?10:4,pay={H:[V(N),V(E)-4],L:[V(N),V(E)-7]};
    const G={n:{x:300,y:158,p:'N'},H:{x:300,y:64,p:'1',nome:'H'},L:{x:300,y:252,p:'1',nome:'L',dy:28},hn:{x:176,y:64,p:'2'},ln:{x:176,y:252,p:'2',dy:28},he:{x:424,y:64,p:'2'},le:{x:424,y:252,p:'2',dy:28},a:{x:72,y:28,pay:[10,10],pa:'end'},b:{x:72,y:100,pay:[4,4],pa:'end'},c:{x:72,y:216,pay:[10,0],pa:'end'},d:{x:72,y:288,pay:[4,4],pa:'end'},e:{x:528,y:28,pay:[6,10]},f:{x:528,y:100,pay:[0,4]},g:{x:528,y:216,pay:[3,0]},i:{x:528,y:288,pay:[-3,4]}},R=[['n','H',''],['n','L',''],['H','hn','N',{dy:-9}],['H','he','E',{dy:-9}],['L','ln','N',{dy:-9}],['L','le','E',{dy:-9}],['hn','a','M'],['hn','b','C'],['ln','c','M'],['ln','d','C'],['he','e','M'],['he','f','C'],['le','g','M'],['le','i','C']];
    const on=(x,y)=>(x==='H'&&y===(s.H?'he':'hn'))||(x==='L'&&y===(s.L?'le':'ln'))?P1C:(x==='hn'&&y===(N==='M'?'a':'b'))||(x==='ln'&&y===(N==='M'?'c':'d'))||(x==='he'&&y===(E==='M'?'e':'f'))||(x==='le'&&y===(E==='M'?'g':'i'))?P2C:null;
    svg.setAttribute('viewBox','14 0 572 318');svg.innerHTML=alb(G,R,{info:[['hn','ln'],['he','le']],ic:0,on})+lbl(290,116,'bravo, 1/3','#fff',{s:15,a:'end'})+lbl(290,208,'meno, 2/3','#fff',{s:15,a:'end'})+lbl(164,163,'p = '+r2(p),YEL,{s:15.5,w:700,a:'end'})+lbl(436,163,'q = '+r2(q),YEL,{s:15.5,w:700,a:'start'});
    const vH=pay.H[s.H]<pay.H[1-s.H],vL=pay.L[s.L]<pay.L[1-s.L],ok=!vH&&!vL,z=(k,n)=>n+' prende '+nm(pay[k][s[k]])+', cambiando '+nm(pay[k][1-s[k]]);
    u.innerHTML='Ai laureati '+kl(E,P2C)+', agli altri '+kl(N,P2C)+'.<br>'+z('H','Il bravo')+'; '+z('L','il meno bravo')+'.<br>'+(ok?bene('Nessuno vuole cambiare: è un PBE '+(s.H!==s.L?'separante':'di pooling'))+'.':male((vH?'Il bravo':'')+(vH&&vL?' e ':'')+(vL?(vH?'il':'Il')+' meno bravo':'')+(vH&&vL?' vogliono':' vuole')+' cambiare')+'.');if(user)m(ok&&s.H===1&&s.L===0)};draw(false)})();
(function(){const h=$('#imprevisto26'),s1=tela(340,100,'Il bravo','22rem'),s2=tela(340,100,'Il meno bravo','22rem'),u=out();let q=.8;const G=el('div');G.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr));gap:1rem 1.4rem;width:100%;justify-items:center';const col=(t,s)=>{const d=el('div');d.style.cssText='width:100%;display:flex;flex-direction:column;align-items:center;gap:.4rem';d.append(el('div','pick',t),s);return d};G.append(col('Il bravo, costo 4',s1),col('Il meno bravo, costo 7',s2));h.append(G,cur('q, se arriva un laureato inatteso',0,1,.05,q,v=>{q=v;draw(true)},r2),u);const m=missione(h,'imprevisto','Trova la convinzione più alta con cui davvero nessuno studia.');
  const draw=user=>{const M=q>.4+1e-9,v=(M?10:4),f=(s,c)=>{const x=v-c,B=barre([['resta',4,GRAY,'4'],['si laurea',Math.max(0,x),x>4?GRN:RED,nm(x)]],{max:10,l:80});s.setAttribute('viewBox','0 0 '+B.W+' '+B.H);s.innerHTML=B.s};f(s1,4);f(s2,7);u.innerHTML='A un laureato inatteso l\'azienda darebbe '+kl(M?'il posto da manager':'il posto da impiegato',M?P2C:'#b6c0c6')+' (10 · '+r2(q)+' = '+r2(10*q)+(Math.abs(10*q-4)<1e-9?', uguale a 4':'')+'). '+(M?male('Il bravo si laurea')+': 6 è meglio di 4.':bene('Nessuno studia')+': la laurea costa e non cambia il posto.');if(user)m(Math.abs(q-.4)<1e-9)};draw(false)})();
(function(){const h=$('#costi26'),A=assi({W:400,H:370,x:[0,10],y:[0,10],l:46,r:14,b:46}),svg=tela(400,370,'Costi della laurea per i due tipi','26rem'),u=out();let P=[4,7],g=6;svg.style.touchAction='none';svg.style.cursor='grab';h.append(svg,cur('vantaggio del posto',2,9,.5,g,v=>{g=v;draw(true)},nm),u);const m=missione(h,'esame','Vantaggio 6, costo del bravo 4: rendi l\'esame il più facile possibile per l\'altro, senza che la laurea perda valore.');
  const draw=user=>{const X=A.X,Y=A.Y,[a,b]=P,sep=a<=g&&b>=g;svg.innerHTML=A.base([0,2,4,6,8,10],[0,2,4,6,8,10],'costo per il bravo','costo per il meno bravo')+rect(X(0),Y(10),X(g)-X(0),Y(g)-Y(10),GRN,null,' fill-opacity=".3"')+rect(X(0),Y(g),X(g)-X(0),Y(0)-Y(g),ORG,null,' fill-opacity=".2"')+rect(X(g),Y(10),X(10)-X(g),Y(g)-Y(10),'#8a949b',null,' fill-opacity=".2"')+(X(g)-X(0)>120?lbl(X(g/2),(Y(10)+Y(g))/2+5,'distingue',GRN,{s:15.5,w:700}):'')+(Y(0)-Y(g)>40&&X(g)-X(0)>120?lbl(X(g/2),(Y(0)+Y(g))/2+5,'studiano tutti',ORG,{s:15.5,w:700}):'')+(X(10)-X(g)>90?lbl((X(10)+X(g))/2,(Y(10)+Y(g))/2+5,'nessuno','#b6c0c6',{s:15.5,w:700}):'')+rect(X(g),Y(g),X(10)-X(g),Y(0)-Y(g),RED,null,' fill-opacity=".16"')+(X(10)-X(g)>90&&Y(0)-Y(g)>40?lbl((X(10)+X(g))/2,(Y(0)+Y(g))/2+5,'al contrario',RED,{s:15.5,w:700}):'')+punto(X(a),Y(b),17,'none')+'<circle cx="'+X(a).toFixed(1)+'" cy="'+Y(b).toFixed(1)+'" r="17" fill="'+YEL+'" fill-opacity=".18"/>'+punto(X(a),Y(b),8,YEL);
    const f=(n,c)=>n+': '+nm(g)+' '+(g>c?'&gt;':g<c?'&lt;':'=')+' '+nm(c);u.innerHTML=f('Vantaggio e costo per il bravo',a)+'; '+f('per il meno bravo',b)+'. '+(sep?bene('La laurea distingue')+(b===g||a===g?' (qualcuno è indifferente: siamo sul bordo)':'')+'.':a<g&&b<g?male('Si laureano tutti')+': la laurea non prova più niente.':a>g&&b>g?male('Non si laurea nessuno')+': costa troppo anche al bravo.':a===g||b===g?'Siamo sul bordo, e la laurea '+male('non distingue')+': per uno dei due laurearsi o no è lo stesso, ma all\'altro conviene la scelta sbagliata.':male('Si laureerebbe solo il meno bravo')+': la laurea sarebbe una brutta notizia, e il separante non regge.');if(user)m(g===6&&a===4&&b===6)};
  drag(svg,e=>{const [x,y]=svgPoint(svg,e,400,370);P=[A.IX(x),A.IY(y)].map(v=>clamp(Math.round(v*2)/2,0,10));draw(true)});draw(false)})();
};
LAB[26]=function(){const h=$('#lab26');if(!h)return;const win=sfida(h,'rettore','cinque università giuste di fila'),T=(M,C,a,b)=>'Manager <b>'+M+'</b>, impiegato <b>'+C+'</b>. La laurea costa <b>'+a+'</b> al bravo e <b>'+b+'</b> al meno bravo.';
  smista(h,[[T(12,4,7,9),0,'Il vantaggio è 8: più di 7, meno di 9.'],[T(10,6,2,3),1,'Il vantaggio è 4, e supera tutti e due i costi. Ma allora la laurea non prova niente, e la promessa dell\'azienda non regge.'],[T(9,4,6,8),2,'Il vantaggio è 5: troppo poco anche per il bravo.'],[T(15,5,9,9.5).replace('9.5','9,5'),1,'Il vantaggio è 10. Un esame duro non basta: deve essere troppo duro per il meno bravo.'],[T(8,5,1,4),0,'Il vantaggio è 3: più di 1, meno di 4. Un esame facile può bastare, se per l\'altro è caro.']],['Distingue i bravi','La prendono tutti','Non la prende nessuno'],{pick:'Che cosa succede?',hint:'Calcola prima il vantaggio: manager meno impiegato.',on:ok=>{if(ok)win()}})};
EX['26a']=()=>({q:'Un\'altra azienda guadagna 9 con un manager bravo, 1 con uno meno bravo, 4 con un impiegato qualsiasi. Sopra quale probabilità \\(r\\) che il candidato sia bravo lo fa manager?',f:[{l:'r',a:.375,t:.002}],h:'Il profitto atteso da manager è \\(9r + 1\\cdot(1-r)\\).',s:'\\(9r+1-r=8r+1\\), che uguaglia 4 per \\(r=3/8=0{,}375\\).'});
EX['26b']=()=>({q:'Il posto da manager vale 12, quello da impiegato 5. La laurea costa 3 al bravo. Qual è il costo minimo per il meno bravo perché l\'equilibrio separante regga? E quanto prende il bravo in quell\'equilibrio?',f:[{l:'costo minimo',a:7,t:.001},{l:'il bravo prende',a:9,t:.001}],h:'Il meno bravo deve preferire 5 a \\(12 - c\\).',s:'\\(12-c\\le 5\\) dà \\(c\\ge 7\\). Il bravo prende \\(12-3=9\\), più di 5: conviene.'});
MAPPA[26]={c:'A che cosa serve una laurea difficile?',r:[{t:'Il problema',c:RED,v:['solo tu sai se sei bravo','1/3 non basta: tutti impiegati']},{t:'La soglia',c:BLUE,v:['manager se r supera 2/5']},{t:'Separante',c:GRN,v:['il bravo studia: 6 contro 4','l\'altro no: 3 contro 4']},{t:'Pooling',c:PINK,v:['nessuno studia','serve q al massimo 2/5']},{t:'Esame troppo facile',c:ORG,v:['costo 5: conviene imitare','la laurea non prova più niente']},{t:'La regola',c:YEL,v:['costo del bravo sotto il vantaggio','costo dell\'altro sopra']}]};
QZ['26a']=()=>[{q:'Se i candidati bravi fossero la metà, e l\'azienda non avesse altre informazioni, che posto darebbe?',o:['Da impiegato, come prima','Da manager: \\(10 \\cdot 1/2 = 5 \\gt 4\\)','È indifferente','Dipende dalla laurea'],a:1,e:'Sopra 2/5 conviene rischiare. In quel mondo il bravo non avrebbe bisogno di farsi riconoscere.',h:'Confronta 1/2 con la soglia.'}];
QZ['26b']=()=>[{q:'Una borsa di studio toglie 3 al costo della laurea, a tutti: 1 per il bravo e 4 per l\'altro. Il separante regge ancora?',o:['No: anche al meno bravo conviene, \\(10 - 4 = 6 \\gt 4\\)','Sì, meglio di prima','No: al bravo non conviene più','Sì, ma solo se l\'azienda è d\'accordo'],a:0,e:'Il costo dell\'altro scende sotto il vantaggio di 6. Aiutare tutti allo stesso modo può cancellare il segnale.',h:'Il vantaggio è 6: confronta i due costi.'}];
QZ['26']=()=>[
 {q:'In questo modello la laurea non insegna niente. Perché può cambiare il tuo primo lavoro?',o:['Perché l\'azienda si sbaglia','Perché la legge lo impone','Perché costa meno a chi è bravo, quindi averla presa dice chi sei','Perché rende più produttivi'],a:2,e:'Il segnale funziona grazie alla differenza di costo, non a quello che si impara.',h:'In che cosa differiscono i due tipi, davanti all\'esame?'},
 {q:'Nell\'equilibrio separante, che cosa crede l\'azienda davanti a un candidato senza laurea?',o:['Che sia bravo con probabilità 1/3','Che sia bravo con probabilità 2/5','Non può credere niente','Che non sia bravo, con certezza'],a:3,e:'Tutti i bravi studiano, quindi chi non studia è di sicuro dell\'altro tipo. Anche non mandare un segnale è un segnale.',h:'Chi resta senza laurea, in quell\'equilibrio?'},
 {q:'Perché «studiano tutti e due» non è un equilibrio?',o:['Perché l\'azienda resta a 1/3, dà comunque il posto da impiegato, e allora conviene non studiare','Perché la laurea costa più di 10','Perché il bravo prende 10','Perché \\(q\\) è libera'],a:0,e:'Con la laurea si prende 4 meno il costo; senza, almeno 4.',h:'Che posto dà l\'azienda se \\(q = 1/3\\)?'},
 {q:'Nessuno studia, ma davanti a un laureato inatteso l\'azienda crederebbe \\(q = 0{,}6\\). È un equilibrio bayesiano perfetto?',o:['Sì, perché \\(q\\) è libera','No: studierebbe il meno bravo','No: gli darebbe il posto da manager, e il bravo studierebbe','Sì, perché 0,6 è più di 1/3'],a:2,e:'La convinzione è libera, ma ha conseguenze: \\(10\\cdot 0{,}6 = 6 \\gt 4\\), quindi M, e il bravo passa da 4 a 6. Serve \\(q \\le 2/5\\).',h:'Che posto darebbe con \\(q = 0{,}6\\)?'},
 {q:'Se la laurea costasse 5 a tutti e due i tipi, ci sarebbe un equilibrio separante?',o:['Sì, perché 5 è meno di 6','Sì, ma con i ruoli invertiti','Solo se i bravi sono più di 2/5','No: se conviene al bravo conviene anche all\'altro'],a:3,e:'Stesso costo, stessa scelta. Per separare servono costi diversi, uno sotto e uno sopra il vantaggio.',h:'Chi dei due farebbe una scelta diversa?'}];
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
