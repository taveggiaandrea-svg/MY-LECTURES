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
