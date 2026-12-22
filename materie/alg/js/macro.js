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
