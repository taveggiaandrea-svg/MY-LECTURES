/* Componenti interattivi della materia usati da più lezioni */
/* un SVG che si ridisegna: liveSvg(host,W,H,'38rem','etichetta').set(inner) */
const liveSvg=(host,W,H,maxw,label)=>{const d=svgBox(host,W,H,'',label||'',maxw),s=d.querySelector('svg');return {d,svg:s,set:i=>{s.innerHTML=i}}};
/* numeri casuali normali ripetibili (Box-Muller sul generatore lcg) */
const gaussR=seed=>{const R=lcg(seed);return ()=>{let u=0;while(!u)u=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*R())}};
const sigm=z=>1/(1+Math.exp(-z));
/* tracciato di una funzione: d di un path SVG */
const fpath=(f,a,b,X,Y,n)=>{let d='';n=n||160;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y))continue;d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)}return d};
/* laboratorio della soglia: punteggi di due classi, soglia trascinabile, matrice di confusione e curva ROC dal vivo.
   o: {pos,neg} (punteggi veri) oppure {mp,mn,sd,np,nn,seed} per generarli; lp, ln: nomi delle classi; t: soglia iniziale */
function rocLab(host,o){
  o=Object.assign({mp:1,mn:-1,sd:1,np:150,nn:350,seed:7,t:.5,lp:'Sì',ln:'No'},o);
  const g=gaussR(o.seed);
  const P=o.pos||Array.from({length:o.np},()=>sigm(o.mp+o.sd*g())),N=o.neg||Array.from({length:o.nn},()=>sigm(o.mn+o.sd*g()));
  let auc=0;P.forEach(p=>N.forEach(n=>{auc+=p>n?1:p===n?.5:0}));auc/=P.length*N.length;
  const at=t=>{const tp=P.filter(s=>s>=t).length,fp=N.filter(s=>s>=t).length;return {tp,fn:P.length-tp,fp,tn:N.length-fp}};
  const cur=[];for(let i=200;i>=0;i--){const m=at(i/200);cur.push([m.fp/N.length,m.tp/P.length])}
  provaTu(host,'sposta la soglia');
  host.append(legend([['#9a9a9a','veri «'+o.ln+'»','box'],[PINK,'veri «'+o.lp+'»','box'],[ORG,'soglia'],[TEAL,'curva ROC']]));
  const A=liveSvg(host,700,270,'44rem','Distribuzione dei punteggi e curva ROC');
  const B=liveSvg(host,420,190,'25rem','Matrice di confusione alla soglia scelta');
  const ou=out();host.append(slider('soglia',0.02,0.98,0.01,o.t,v=>draw(v)),ou);
  const bins=25,hp=Array(bins).fill(0),hn=Array(bins).fill(0);
  P.forEach(s=>hp[Math.min(bins-1,Math.floor(s*bins))]++);N.forEach(s=>hn[Math.min(bins-1,Math.floor(s*bins))]++);
  const mx=Math.max(...hp,...hn);
  function draw(t){
    const m=at(t),L=40,R=380,T=14,Bt=226,X=v=>L+v*(R-L),Y=c=>Bt-c/mx*(Bt-T-8);let s='';
    for(let i=0;i<bins;i++){const x=X(i/bins),w=(R-L)/bins;
      s+=rect(x+1,Y(hn[i]),w-2,Bt-Y(hn[i]),i/bins+.5/bins>=t?'rgba(154,154,154,.95)':'rgba(154,154,154,.35)');
      s+=rect(x+1,Y(hp[i]),w-2,Bt-Y(hp[i]),i/bins+.5/bins>=t?'rgba(220,117,205,.85)':'rgba(220,117,205,.3)')}
    s+=line(L,Bt,R,Bt,'#777',1.2);[0,.25,.5,.75,1].forEach(v=>s+=tx(X(v),Bt+18,fi(v,2),{s:12,f:GRAY}));
    s+=line(X(t),T,X(t),Bt,ORG,2.5)+lbl(X(t),T+10,'soglia '+fi(t,2),ORG,{s:12.5,a:t>.75?'end':t<.25?'start':'middle'});
    s+=tx((L+R)/2,Bt+38,'probabilità prevista dal modello',{s:12.5,f:GRAY})+lbl(X(t)+(t>.6?-8:8),T+34,'previsti «'+o.lp+'» →',ORG,{s:12,a:t>.6?'end':'start'});
    const l2=450,S=200,T2=14,XR=v=>l2+v*S,YR=v=>T2+S-v*S;
    [0,.5,1].forEach(v=>{s+=line(XR(v),T2,XR(v),T2+S,'#1d1d1d',1)+line(l2,YR(v),l2+S,YR(v),'#1d1d1d',1)+tx(XR(v),T2+S+16,fi(v,1),{s:11.5,f:GRAY})+tx(l2-6,YR(v)+4,fi(v,1),{s:11.5,f:GRAY,a:'end'})});
    s+=line(XR(0),YR(0),XR(1),YR(1),'#666',1.2,' stroke-dasharray="5 4"');
    s+='<path d="'+cur.map((p,i)=>(i?'L':'M')+XR(p[0]).toFixed(1)+' '+YR(p[1]).toFixed(1)).join('')+'" fill="none" stroke="'+TEAL+'" stroke-width="2.6"/>';
    const fx=m.fp/N.length,ty=m.tp/P.length;s+='<circle cx="'+XR(fx)+'" cy="'+YR(ty)+'" r="6.5" fill="'+ORG+'" stroke="#000" stroke-width="2"/>';
    s+=tx(l2+S/2,T2+S+34,'1 − specificità (falsi positivi)',{s:12,f:GRAY})+tx(l2-34,T2+S/2,'sensibilità',{s:12,f:GRAY,x:' transform="rotate(-90 '+(l2-34)+' '+(T2+S/2)+')"'});
    s+=lbl(XR(.62),YR(.18),'AUC = '+fi(auc,3),TEAL,{s:13.5,w:600});
    A.set(s);B.set(cm12(170,44,m,[o.lp,o.ln],{w:110,h:58,fs:17}));
    const n=P.length+N.length,acc=(m.tp+m.tn)/n,sens=m.tp/P.length,spec=m.tn/N.length,prec=m.tp+m.fp?m.tp/(m.tp+m.fp):NaN;
    ou.innerHTML='Soglia <b>'+fi(t,2)+'</b>: accuratezza <b>'+fi(acc*100,1)+'%</b> · sensibilità <b>'+fi(sens*100,1)+'%</b> · specificità <b>'+fi(spec*100,1)+'%</b> · precisione '+(isNaN(prec)?'non definita':'<b>'+fi(prec*100,1)+'%</b>')}
  draw(o.t);
}
