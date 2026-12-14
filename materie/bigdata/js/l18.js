/* Lezione 18: percettrone e MLP (D. Tonini). Colori: pesi TEAL (negativi RED), input netto BLUE, soglia ORG, tasso di apprendimento PUR, classe 1 PINK, classe 0 grigio */
Object.assign(MAC,{'\\ww':col(TEAL,'w'),'\\nt':col(BLUE,'\\mathit{net}'),'\\tht':col(ORG,'\\theta'),'\\al':col(PUR,'\\alpha')});
const ACT18={gradino:z=>z>0?1:0,sigmoide:sigm,tanh:Math.tanh,ReLU:z=>Math.max(0,z)};
/* simulazione del percettrone: restituisce le presentazioni con pesi prima e dopo */
function perc18(D,w,th,a,maxEp){const out=[];w=w.slice();
  for(let ep=1;ep<=maxEp;ep++){let err=0;D.forEach((d,i)=>{const net=w[0]*d[0]+w[1]*d[1],yh=net>th?1:0,e=d[2]-yh,w0=w.slice();
      if(e){err++;w=[w[0]+a*d[0]*e,w[1]+a*d[1]*e]}out.push({ep,i,net,yh,y:d[2],e,w0,w1:w.slice()})});if(!err)break}return out}
INIT[18]=function(){
  /* rete 2-3-1 */
  (function(){
    const I=[[90,90],[90,190]],H=[[300,50],[300,140],[300,230]],O=[[510,140]],W1=[[.9,-.6],[.3,1.2],[-1.1,.5]],W2=[1.3,-.8,.7];let s='';
    s+=rect(60,22,480,238,'none',ORG,' stroke-dasharray="7 5" stroke-width="1.5" rx="16"')+lbl(300,282,'architettura (strati e neuroni): la sceglie chi progetta la rete',ORG,{s:13});
    H.forEach((h,j)=>I.forEach((i,k)=>{const w=W1[j][k];s+=line(i[0]+20,i[1],h[0]-20,h[1],w>0?TEAL:RED,1+Math.abs(w)*3,' opacity=".85"')}));
    H.forEach((h,j)=>{const w=W2[j];s+=line(h[0]+20,h[1],O[0][0]-20,O[0][1],w>0?TEAL:RED,1+Math.abs(w)*3,' opacity=".85"')});
    s+=lbl(195,60,'w = 0,9',TEAL,{s:12.5})+lbl(445,82,'w = 1,3',TEAL,{s:12.5})+lbl(410,206,'w = −0,8',RED,{s:12.5});
    I.forEach((p,k)=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="20" fill="#141414" stroke="#ddd" stroke-width="2"/>'+tx(p[0],p[1]+5,'x'+(k+1),{s:14,f:'#fff',i:1}));
    H.forEach((p,k)=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="20" fill="#141414" stroke="'+BLUE+'" stroke-width="2"/>'+tx(p[0],p[1]+5,'h'+(k+1),{s:14,f:'#fff',i:1}));
    s+='<circle cx="510" cy="140" r="20" fill="#141414" stroke="'+PINK+'" stroke-width="2"/>'+tx(510,145,'ŷ',{s:15,f:'#fff',i:1});
    [[90,'input'],[300,'nascosto'],[510,'output']].forEach(([x,t])=>s+=tx(x,16,t,{s:13,f:GRAY}));
    s+=lbl(600,140,'pesi:',TEAL,{s:13,a:'start'})+lbl(600,158,'li impara',TEAL,{s:13,a:'start'})+lbl(600,176,'la rete',TEAL,{s:13,a:'start'});
    svgBox($('#b18net'),690,296,s,'Rete feedforward 2-3-1','42rem');
  })();
  /* neurone interattivo */
  (function(){
    const h=$('#b18neuron');provaTu(h,'accendi il neurone');const S=liveSvg(h,720,250,'44rem','Neurone artificiale');
    let x1=1,x2=.5,w1=.8,w2=-.4,b=.1,act='sigmoide';
    const bs=Object.keys(ACT18).map(k=>{const q=btn(k);q.onclick=()=>{act=k;draw()};return q});const o=out();
    h.append(group('funzione di attivazione',bs),slider('x₁',-2,2,.1,x1,v=>{x1=v;draw()}),slider('x₂',-2,2,.1,x2,v=>{x2=v;draw()}),slider('w₁',-2,2,.1,w1,v=>{w1=v;draw()}),slider('w₂',-2,2,.1,w2,v=>{w2=v;draw()}),slider('b',-2,2,.1,b,v=>{b=v;draw()}),o);
    function draw(){bs.forEach(q=>press(q,q.textContent===act));const net=w1*x1+w2*x2+b,f=ACT18[act],y=f(net);let s='';
      const ed=(x,y0,w,lab)=>line(x+22,y0,208,118,w>=0?TEAL:RED,1+Math.abs(w)*2.2)+lbl((x+230)/2,(y0+118)/2-8,lab,w>=0?TEAL:RED,{s:12.5});
      s+=ed(40,50,w1,'w₁ = '+fi(w1,1))+ed(40,190,w2,'w₂ = '+fi(w2,1))+line(208,118,208,118,'#000');
      s+='<circle cx="40" cy="50" r="22" fill="#141414" stroke="#ddd" stroke-width="2"/>'+tx(40,55,fi(x1,1),{s:13,f:'#fff'})+tx(40,22,'x₁',{s:13,f:GRAY});
      s+='<circle cx="40" cy="190" r="22" fill="#141414" stroke="#ddd" stroke-width="2"/>'+tx(40,195,fi(x2,1),{s:13,f:'#fff'})+tx(40,230,'x₂',{s:13,f:GRAY});
      s+='<circle cx="230" cy="118" r="34" fill="#141414" stroke="'+BLUE+'" stroke-width="2.5"/>'+tx(230,112,'Σ + b',{s:13,f:GRAY})+tx(230,132,fi(net,2),{s:15,f:BLUE,w:600});
      s+=line(264,118,312,118,'#ddd',2)+'<rect x="312" y="96" width="48" height="44" rx="8" fill="#141414" stroke="'+PUR+'" stroke-width="2"/>'+tx(336,123,'f',{s:16,f:PUR,i:1});
      s+=line(360,118,392,118,'#ddd',2)+'<circle cx="410" cy="118" r="18" fill="'+PINK+'" opacity="'+(.25+.75*clamp(Math.abs(y),0,1))+'"/>'+tx(410,123,fi(y,2),{s:13,f:'#fff',w:600});
      const L=470,R=700,T=20,B=210,X=v=>L+(v+4)/8*(R-L),lo=act==='tanh'?-1:0,hi=act==='ReLU'?4:1,Y=v=>B-(v-lo)/(hi-lo)*(B-T);
      s+=line(L,Y(0),R,Y(0),'#444',1)+line(X(0),T,X(0),B,'#444',1)+tx(R,Y(0)+16,'net',{s:12,f:GRAY,a:'end'})+tx(X(0)+6,T+8,fi(hi,0),{s:11.5,f:GRAY,a:'start'});
      if(act==='gradino')s+='<path d="M'+L+' '+Y(0)+'L'+X(0)+' '+Y(0)+'M'+X(0)+' '+Y(1)+'L'+R+' '+Y(1)+'" stroke="'+PUR+'" stroke-width="3" fill="none"/>';
      else s+='<path d="'+fpath(f,-4,4,X,Y)+'" fill="none" stroke="'+PUR+'" stroke-width="3"/>';
      const nx=clamp(net,-4,4);s+=line(X(nx),Y(0),X(nx),Y(clamp(y,lo,hi)),BLUE,1.2,' stroke-dasharray="4 3"')+'<circle cx="'+X(nx)+'" cy="'+Y(clamp(y,lo,hi))+'" r="6" fill="'+PINK+'" stroke="#000" stroke-width="2"/>';
      S.set(s);o.innerHTML='net = '+fi(w1,1)+'·'+fi(x1,1)+' + '+fi(w2,1)+'·'+fi(x2,1)+' + '+fi(b,1)+' = <b>'+fi(net,2)+'</b> → '+act+' → output <b>'+fi(y,3)+'</b>'+(act==='ReLU'&&net<0?' (ReLU azzera i valori negativi)':act==='gradino'?' (il percettrone risponde solo 0 o 1)':'')}
    draw();
  })();
  /* esempio 1 delle slide: tabella animata */
  (function(){
    const D=[[.8,.3,1],[.4,.1,0]],P=perc18(D,[.6,.2],.1,.2,10),h=$('#b18perc1');
    const S=liveSvg(h,700,34+P.length*24,'44rem','Addestramento del percettrone, esempio 1');const o=out();
    const C=[['epoca',60],['x₁',56],['x₂',56],['y',44],['w₁',62],['w₂',62],['net',70],['θ',50],['ŷ',44],['errore',70],['',126]];
    function draw(k){let s='',x=0;C.forEach(([t,w])=>{s+=tx(x+w/2,20,t,{s:13,f:GRAY,i:t.length<3});x+=w});
      P.forEach((r,i)=>{const y=30+i*24,on=i===k,past=i<k;if(on)s+=rect(2,y,696,22,'rgba(88,196,221,.16)');
        const v=[r.ep,fi(D[r.i][0],1),fi(D[r.i][1],1),r.y,fi(r.w0[0],2),fi(r.w0[1],2),fi(r.net,3),'0,1',r.yh,r.e,r.e?'Δw = '+fi(r.w1[0]-r.w0[0],2)+'; '+fi(r.w1[1]-r.w0[1],2):''];
        let xx=0;v.forEach((t,j)=>{const w=C[j][1],c=j===9&&r.e?RED:j===6?BLUE:j>=4&&j<=5?TEAL:j===10?RED:'#ddd';s+=tx(xx+w/2,y+16,String(t).replace('-','−'),{s:13,f:i>k?'#3a3a3a':c,w:on?600:400});xx+=w});
        if(i%2===1&&i<P.length-1)s+=line(4,y+23,696,y+23,'#2a2a2a',1)});
      S.set(s);const r=P[k];o.innerHTML='Epoca <b>'+r.ep+'</b>, osservazione '+(r.i+1)+': net = '+fi(r.net,3)+(r.net>.1?' &gt; ':' ≤ ')+'0,1 → ŷ = '+r.yh+', vero y = '+r.y+'. '+
        (r.e?'<span style="color:var(--red)">Errore</span>: w₁ → '+fi(r.w1[0],2)+', w₂ → '+fi(r.w1[1],2)+'.':(k===P.length-1?'<b style="color:var(--green)">Epoca senza errori: convergenza.</b>':'Giusto: i pesi non cambiano.'))}
    player(h,15,t=>draw(Math.min(P.length-1,Math.floor(t/15*P.length))));h.append(o);draw(0);
  })();
  /* esempio 2: la retta che si sposta */
  (function(){
    const D=[[.6,.9,1],[.2,.6,0],[.6,.1,0],[.9,.5,1],[.3,.2,0]],th=.15,P=perc18(D,[-.3,.5],th,.2,20),h=$('#b18perc2');
    h.append(legend([[PINK,'classe 1','dot'],['#9a9a9a','classe 0','dot'],[ORG,'retta w₁x₁ + w₂x₂ = θ']]));
    const S=liveSvg(h,430,400,'28rem','Percettrone, esempio 2');const o=out();
    const L=50,R=400,T=14,B=364,X=v=>L+v*(R-L),Y=v=>B-v*(B-T);
    function seg(w){const pts=[];const f=(a,b)=>pts.push([a,b]);
      if(Math.abs(w[1])>1e-9){[0,1].forEach(x=>{const y=(th-w[0]*x)/w[1];if(y>=0&&y<=1)f(x,y)})}
      if(Math.abs(w[0])>1e-9){[0,1].forEach(y=>{const x=(th-w[1]*y)/w[0];if(x>=0&&x<=1)f(x,y)})}return pts.slice(0,2)}
    function region(w){
      const poly=[];const C=[[0,0],[1,0],[1,1],[0,1]];for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4],fa=w[0]*a[0]+w[1]*a[1]-th,fb=w[0]*b[0]+w[1]*b[1]-th;
        if(fa>0)poly.push(a);if((fa>0)!==(fb>0)){const t=fa/(fa-fb);poly.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}
      return poly.length?'<path d="'+poly.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')+'Z" fill="rgba(220,117,205,.14)"/>':''}
    function draw(t){const k=Math.min(P.length-1,Math.floor(t)),u=clamp((t-k-.45)/.45,0,1),r=P[k],w=[r.w0[0]+(r.w1[0]-r.w0[0])*ease(u),r.w0[1]+(r.w1[1]-r.w0[1])*ease(u)];let s='';
      [0,.2,.4,.6,.8,1].forEach(v=>s+=line(X(v),T,X(v),B,'#1a1a1a',1)+line(L,Y(v),R,Y(v),'#1a1a1a',1)+tx(X(v),B+18,fi(v,1),{s:12,f:GRAY})+tx(L-8,Y(v)+4,fi(v,1),{s:12,f:GRAY,a:'end'}));
      s+=region(w);const sg=seg(w);if(sg.length===2)s+=line(X(sg[0][0]),Y(sg[0][1]),X(sg[1][0]),Y(sg[1][1]),ORG,3);
      D.forEach((d,i)=>{s+='<circle cx="'+X(d[0])+'" cy="'+Y(d[1])+'" r="10" fill="'+(d[2]?PINK:'#9a9a9a')+'" stroke="#000" stroke-width="2"/>'+tx(X(d[0]),Y(d[1])+4.5,String(i+1),{s:12,f:'#000',w:600});
        if(i===r.i)s+='<circle cx="'+X(d[0])+'" cy="'+Y(d[1])+'" r="17" fill="none" stroke="'+(r.e?RED:GRN)+'" stroke-width="2.5"/>'});
      s+=line(L,B,R,B,'#777',1.2)+line(L,T,L,B,'#777',1.2)+tx((L+R)/2,B+36,'x₁',{s:13,f:GRAY,i:1})+tx(16,(T+B)/2,'x₂',{s:13,f:GRAY,i:1});
      S.set(s);o.innerHTML='Epoca <b>'+r.ep+'</b>, punto '+(r.i+1)+': net = '+fi(r.net,3)+' → ŷ = '+r.yh+', y = '+r.y+'. '+(r.e?'<span style="color:var(--red)">Sbagliato</span>: w = ('+fi(r.w1[0],2)+'; '+fi(r.w1[1],2)+'), la retta si sposta.':(k===P.length-1?'<b style="color:var(--green)">Un\'epoca intera senza errori: la retta separa le classi.</b>':'Giusto: la retta resta ferma.'))}
    player(h,P.length,t=>draw(Math.min(t,P.length-.001)));h.append(o);draw(0);
  })();
  /* AND e XOR con retta trascinabile */
  (function(){
    const duo=el('div','duo');$('#b18xor').append(duo);
    const mk=(title,D,init)=>{const d=el('div');d.append(el('h4','',title));duo.append(d);const S=liveSvg(d,320,300,'100%',title);const note=el('div','cellnote');d.append(note);
      let H=init.map(p=>p.slice());const L=40,R=300,T=14,B=264,X=v=>L+(v+.25)/1.5*(R-L),Y=v=>B-(v+.25)/1.5*(B-T),iX=px=>(px-L)/(R-L)*1.5-.25,iY=py=>(B-py)/(B-T)*1.5-.25;
      function draw(){const [a,b]=H,dx=b[0]-a[0],dy=b[1]-a[1],side=p=>(p[0]-a[0])*dy-(p[1]-a[1])*dx;let s='';
        const c1=D.filter(d=>d[2]).map(side),pos=c1.length&&c1.reduce((x,y)=>x+y,0)>=0;
        const err=D.filter(d=>(side(d)>=0)===pos?!d[2]:d[2]).length,best=Math.min(err,D.filter(d=>(side(d)>=0)!==pos?!d[2]:d[2]).length);
        const ext=t=>[a[0]+dx*t,a[1]+dy*t];const p1=ext(-10),p2=ext(10);
        s+='<clipPath id="cl'+title.length+'"><rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'"/></clipPath>';
        s+=rect(L,T,R-L,B-T,'#070707','#333');s+='<g clip-path="url(#cl'+title.length+')">'+line(X(p1[0]),Y(p1[1]),X(p2[0]),Y(p2[1]),ORG,3)+'</g>';
        D.forEach(d=>{const ok=((side(d)>=0)===pos)===!!d[2];s+='<circle cx="'+X(d[0])+'" cy="'+Y(d[1])+'" r="12" fill="'+(d[2]?PINK:'#9a9a9a')+'" stroke="'+(ok?'#000':RED)+'" stroke-width="'+(ok?2:4)+'"/>'+tx(X(d[0]),Y(d[1])-18,'('+d[0]+','+d[1]+')',{s:11.5,f:GRAY})});
        H.forEach((p,i)=>s+='<circle class="hd" data-i="'+i+'" cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="9" fill="'+ORG+'" stroke="#fff" stroke-width="2" style="cursor:grab"/>');
        s+=tx((L+R)/2,B+28,'x₁',{s:13,f:GRAY,i:1});
        S.set(s);note.innerHTML=Math.min(err,best)===0?'<span class="ok">Separati.</span> Zero errori.':'<span class="bad">'+Math.min(err,best)+' '+(Math.min(err,best)===1?'punto':'punti')+' dalla parte sbagliata.</span>'}
      let cur=-1;S.svg.style.touchAction='none';
      S.svg.addEventListener('pointerdown',e=>{const [px,py]=svgPoint(S.svg,e,320,300);let bd=1e9;H.forEach((p,i)=>{const d=Math.hypot(X(p[0])-px,Y(p[1])-py);if(d<bd){bd=d;cur=i}});if(bd>40)cur=-1;else{try{S.svg.setPointerCapture(e.pointerId)}catch(_){}}});
      S.svg.addEventListener('pointermove',e=>{if(cur<0)return;const [px,py]=svgPoint(S.svg,e,320,300);H[cur]=[clamp(iX(px),-.2,1.2),clamp(iY(py),-.2,1.2)];draw()});
      ['pointerup','pointercancel'].forEach(t=>S.svg.addEventListener(t,()=>{cur=-1}));draw()};
    mk('AND',[[0,0,0],[1,0,0],[0,1,0],[1,1,1]],[[.5,1.2],[1.2,.5]]);
    mk('XOR',[[0,0,0],[1,0,1],[0,1,1],[1,1,0]],[[-.1,.9],[.9,-.1]]);
  })();
  /* regioni di decisione */
  (function(){
    const t=el('div','trio');$('#b18reg').append(t);const fr=s=>rect(10,10,180,150,'#070707','#333')+s;
    const A=(x,y)=>tx(x,y,'A',{s:16,f:PINK,w:600}),Bb=(x,y)=>tx(x,y,'B',{s:16,f:'#9a9a9a',w:600});
    cell(t,'Nessuno strato nascosto',fr('<path d="M10 160L190 30L190 160Z" fill="rgba(220,117,205,.18)"/>'+line(10,160,190,30,ORG,2.5)+A(140,130)+Bb(60,60)),200,170,'Semipiano','Un <b>semipiano</b>.');
    cell(t,'Uno strato nascosto',fr('<path d="M60 40L160 70L120 145Z" fill="rgba(220,117,205,.22)" stroke="'+ORG+'" stroke-width="2.5"/>'+A(115,92)+Bb(40,135)+Bb(170,30)),200,170,'Regione convessa','Regioni <b>convesse</b>.');
    cell(t,'Due strati nascosti',fr('<path d="M30 50C50 20 90 30 85 60S40 100 30 50Z" fill="rgba(220,117,205,.22)" stroke="'+ORG+'" stroke-width="2.5"/><path d="M110 90C150 60 190 100 170 130S120 150 110 120C100 105 130 110 110 90Z" fill="rgba(220,117,205,.22)" stroke="'+ORG+'" stroke-width="2.5"/>'+A(58,60)+A(145,118)+Bb(150,40)+Bb(50,140)),200,170,'Regioni arbitrarie','Forme <b>arbitrarie</b>, anche staccate.');
  })();
  /* mini playground */
  (function(){
    const h=$('#b18play');provaTu(h,'addestra la rete');
    const mkData=k=>{const R=lcg(99+k*7),g=gaussR(5+k),D=[];
      if(k===0)[[-1,-1,0],[1,1,0],[-1,1,1],[1,-1,1]].forEach(c=>{for(let i=0;i<22;i++)D.push([c[0]*.55+g()*.17,c[1]*.55+g()*.17,c[2]])});
      else if(k===1)for(let i=0;i<110;i++){const r=i%2?R()*.42:.62+R()*.3,a=R()*6.283;D.push([r*Math.cos(a),r*Math.sin(a),i%2])}
      else for(let i=0;i<90;i++){const c=i%2;D.push([(c?.45:-.45)+g()*.25,(c?.35:-.35)+g()*.25,c])}return D};
    let ds=0,H=3,lr=.5,D=mkData(0),net,ep=0;
    const init=()=>{const R=gaussR(2024+H*13+ds);net={W1:Array.from({length:H},()=>[R()*1.2,R()*1.2]),b1:Array.from({length:H},()=>R()*.3),W2:Array.from({length:H},()=>R()*1.2),b2:0};ep=0};
    const fwd=(x,y)=>{const a=net.W1.map((w,j)=>Math.tanh(w[0]*x+w[1]*y+net.b1[j]));return [a,sigm(a.reduce((s,v,j)=>s+v*net.W2[j],net.b2))]};
    const step=()=>{const g1=net.W1.map(()=>[0,0]),gb1=Array(H).fill(0),g2=Array(H).fill(0);let gb2=0;
      D.forEach(([x,y,t])=>{const [a,o]=fwd(x,y),d=o-t;gb2+=d;a.forEach((v,j)=>{g2[j]+=d*v;const dh=d*net.W2[j]*(1-v*v);g1[j][0]+=dh*x;g1[j][1]+=dh*y;gb1[j]+=dh})});
      const n=D.length;net.b2-=lr*gb2/n;for(let j=0;j<H;j++){net.W2[j]-=lr*g2[j]/n;net.W1[j][0]-=lr*g1[j][0]/n;net.W1[j][1]-=lr*g1[j][1]/n;net.b1[j]-=lr*gb1[j]/n}ep++};
    const loss=()=>{let l=0,c=0;D.forEach(([x,y,t])=>{const o=fwd(x,y)[1];l-=t?Math.log(o+1e-9):Math.log(1-o+1e-9);c+=(o>.5)===!!t?1:0});return [l/D.length,c/D.length]};
    const cv=el('canvas');cv.width=240;cv.height=240;cv.style.cssText='width:100%;max-width:20rem;aspect-ratio:1;border-radius:10px;image-rendering:auto';h.append(cv);const ctx=cv.getContext('2d');
    function paint(){const im=ctx.createImageData(60,60);for(let i=0;i<60;i++)for(let j=0;j<60;j++){const o=fwd(-1.25+j/59*2.5,1.25-i/59*2.5)[1],k=(i*60+j)*4;
        im.data[k]=Math.round(40+o*180);im.data[k+1]=Math.round(110-o*60);im.data[k+2]=Math.round(170+o*20);im.data[k+3]=255}
      const tmp=document.createElement('canvas');tmp.width=60;tmp.height=60;tmp.getContext('2d').putImageData(im,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(tmp,0,0,240,240);
      D.forEach(([x,y,t])=>{ctx.beginPath();ctx.arc((x+1.25)/2.5*240,(1.25-y)/2.5*240,4.2,0,7);ctx.fillStyle=t?'#DC75CD':'#58C4DD';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#fff';ctx.stroke()})}
    const o=out();
    function upd(){paint();const [l,a]=loss();o.innerHTML='Epoca <b>'+ep+'</b> · errore (entropia incrociata) <b>'+fi(l,3)+'</b> · accuratezza <b>'+fi(a*100,0)+'%</b>'+(a>.97?' · <span style="color:var(--green)">risolto!</span>':'')}
    const TOT=900,DUR=20;init();
    const pl=player(h,DUR,t=>{const target=Math.round(t/DUR*TOT);if(target<ep)init();while(ep<target)step();upd()});
    const dsb=['XOR','cerchio','due nuvole'].map((n,k)=>{const b=btn(n);b.onclick=()=>{ds=k;D=mkData(k);reset()};return b});
    function reset(){dsb.forEach((b,k)=>press(b,k===ds));init();pl.seek(0)}
    h.append(group('dati',dsb),slider('neuroni nascosti',1,8,1,H,v=>{H=v;reset()}),slider('tasso di apprendimento α',.05,2,.05,lr,v=>{lr=v;reset()}),o);
    reset();
  })();
  /* discesa del gradiente */
  (function(){
    const h=$('#b18gd');provaTu(h,'fai scendere la pallina');const E=w=>.1*w**4-w*w-.4*w+3,dE=w=>.4*w**3-2*w-.4;
    const S=liveSvg(h,640,260,'40rem','Discesa del gradiente');const o=out();let w0=-.4,a=.08,path=[];const N=30;
    const comp=()=>{path=[w0];let w=w0;for(let i=0;i<N;i++){w=w-a*dE(w);if(!isFinite(w)||Math.abs(w)>50){path.push(NaN);break}path.push(w)}};
    function draw(t){const k=Math.min(path.length-1,Math.floor(t/12*(path.length-1)+1e-9)),L=50,R=620,T=14,B=220,X=v=>L+(v+3.5)/7*(R-L),Y=v=>B-(v+.5)/6.5*(B-T);let s='';
      s+='<path d="'+fpath(E,-3.5,3.5,X,v=>Y(clamp(v,-.5,6)))+'" fill="none" stroke="'+YEL+'" stroke-width="3"/>'+line(L,B,R,B,'#777',1.2);
      [-3,-2,-1,0,1,2,3].forEach(v=>s+=tx(X(v),B+18,String(v).replace('-','−'),{s:12,f:GRAY}));s+=tx((L+R)/2,B+36,'peso w',{s:12.5,f:GRAY})+tx(L-30,(T+B)/2,'errore E(w)',{s:12.5,f:GRAY,x:' transform="rotate(-90 '+(L-30)+' '+(T+B)/2+')"'});
      for(let i=1;i<=k;i++){const p=path[i-1],q=path[i];if(isNaN(q))break;s+=line(X(clamp(p,-3.5,3.5)),Y(clamp(E(p),-.5,6)),X(clamp(q,-3.5,3.5)),Y(clamp(E(q),-.5,6)),PUR,1.5,' opacity=".7"')}
      const w=path[k];if(isNaN(w)){s+=lbl((L+R)/2,60,'i pesi esplodono: α troppo grande',RED,{s:15,w:600})}
      else{const ww=clamp(w,-3.5,3.5);s+='<circle cx="'+X(ww)+'" cy="'+Y(clamp(E(w),-.5,6))+'" r="9" fill="'+PINK+'" stroke="#000" stroke-width="2"/>'}
      S.set(s);const fin=path[path.length-1];o.innerHTML=isNaN(w)?'Con α = '+fi(a,2)+' i passi crescono a ogni rimbalzo: la discesa diverge.':'Passo <b>'+k+'</b> di '+(path.length-1)+': w = '+fi(w,3)+', E = '+fi(E(w),3)+(k===path.length-1?(Math.abs(fin+2)<.4&&w0<0?' · fermo nella valle di sinistra: un <b>minimo locale</b>.':Math.abs(dE(fin))<.05?' · fermo nella valle più profonda.':' · non si è ancora fermato.'):'')}
    const pl=player(h,12,draw);
    h.append(slider('punto di partenza',-3.2,3.2,.1,w0,v=>{w0=v;comp();pl.seek(0)}),slider('tasso di apprendimento α',.02,.6,.01,a,v=>{a=v;comp();pl.seek(0)}),o);comp();draw(0);
  })();
};
EX['18a']=()=>({q:'Nel primo esempio, epoca 1, la seconda osservazione è \\(x_1=0{,}4\\), \\(x_2=0{,}1\\), \\(y=0\\), con pesi 0,6 e 0,2, soglia 0,1 e \\(\\al=0{,}2\\). Il percettrone risponde 1. Di quanto cambiano i due pesi?',
  f:[{l:'Δw₁',a:-.08,t:.001},{l:'Δw₂',a:-.02,t:.001}],h:'Δw = α · x · (y − ŷ), con y − ŷ = 0 − 1.',s:'Δw₁ = 0,2 · 0,4 · (−1) = −0,08; Δw₂ = 0,2 · 0,1 · (−1) = −0,02. I nuovi pesi sono 0,52 e 0,18.'});
EX['18b']=()=>({q:'Un MLP ha 10 input, uno strato nascosto da 20 neuroni e 1 neurone di output, con un bias per ogni neurone. Quanti pesi (bias compresi) deve imparare?',
  f:[{l:'pesi',a:241,t:0}],h:'Ogni neurone nascosto ha 10 pesi più un bias; il neurone di output ha 20 pesi più un bias.',s:'Strato nascosto: 20 · (10 + 1) = 220. Output: 20 + 1 = 21. Totale 241.'});
EX['18c']=()=>({q:'Il dataset delle frodi del workflow ha 25 predittori e un output. Con la regola \\((\\text{input}+\\text{output})\\cdot 2/3\\), quanti neuroni nascosti (arrotonda all\'intero più vicino)? E qual è il massimo secondo la regola «mai più del doppio degli input»?',
  f:[{l:'regola dei 2/3',a:17,t:0},{l:'massimo',a:50,t:0}],h:'(25 + 1) · 2/3, poi 2 · 25.',s:'(25 + 1) · 2/3 = 17,3, cioè circa 17 neuroni; il massimo è 2 · 25 = 50. Sono solo punti di partenza: si confrontano le architetture sul test, come fa il ciclo del workflow.'});
QZ['18a']=()=>[{q:'Perché i neuroni usano una funzione di attivazione non lineare?',o:['Per rendere il calcolo più veloce','Perché una catena di somme pesate resta una somma pesata: senza la piega non lineare, più strati valgono quanto uno','Per avere output sempre positivi','Perché i pesi devono stare fra 0 e 1'],a:1,
  e:'La composizione di funzioni lineari è lineare. L\'attivazione non lineare permette alla rete di imparare forme e relazioni non lineari.',h:'Che cosa succede componendo due funzioni lineari?'}];
QZ['18b']=()=>[{q:'Perché un percettrone non può imparare lo XOR?',o:['Perché ha troppo pochi dati','Perché il tasso di apprendimento è troppo piccolo','Perché traccia una sola retta, e nessuna retta separa le due classi dello XOR','Perché lo XOR ha output continui'],a:2,
  e:'I punti (1,0) e (0,1) da una parte, (0,0) e (1,1) dall\'altra: stanno su diagonali incrociate, non linearmente separabili. Serve almeno uno strato nascosto.',h:'Prova a separarli con la retta della figura.'}];
QZ['18']=()=>[
  {q:'Durante l\'addestramento, che cosa impara una rete neurale?',o:['Il numero di strati','Il numero di neuroni per strato','I pesi delle connessioni (e i bias)','La funzione di attivazione'],a:2,e:'L\'architettura la sceglie il progettista; l\'addestramento cambia solo i pesi.',h:'Rileggi la frase in grassetto della seconda sezione.'},
  {q:'Quando si ferma l\'addestramento del percettrone con la sua regola?',o:['Dopo una sola epoca','Quando un\'intera epoca passa senza errori (oppure al numero massimo di epoche)','Quando i pesi diventano zero','Quando la soglia arriva a 0,5'],a:1,
   e:'Se nessuna osservazione è sbagliata tutti i Δw sono zero: il percettrone è arrivato a convergenza. Nel primo esempio succede alla sesta epoca.',h:'Pensa all\'ultima riga della tabella animata.'},
  {q:'Con \\(\\al=0{,}1\\), un input \\(x_j=0{,}5\\), valore vero 1 e risposta 0, quanto vale \\(\\Delta \\ww_j\\)?',o:['−0,05','0,05','0,5','0'],a:1,e:'0,1 · 0,5 · (1 − 0) = 0,05: il peso sale, così la prossima volta l\'input netto è più alto.',h:'Δw = α · x · (y − ŷ).'},
  {q:'Che cos\'è il bias di un neurone?',o:['Un errore sistematico dei dati','La soglia portata dall\'altra parte, \\(b=-\\tht\\), trattata come il peso di un input sempre uguale a 1','Il numero di neuroni nascosti','Il tasso di apprendimento'],a:1,
   e:'Così la soglia si impara come gli altri pesi; è come l\'intercetta di una regressione.',h:'Guarda la sezione sul bias.'},
  {q:'Perché nell\'MLP la sigmoide ha preso il posto del gradino?',o:['Perché è più veloce da calcolare','Perché la discesa del gradiente ha bisogno di un\'attivazione continua e derivabile','Perché il gradino non funziona con più di due input','Perché la sigmoide non ha bisogno di pesi'],a:1,
   e:'La regola aggiorna i pesi con le derivate parziali dell\'errore: il gradino ha derivata zero quasi ovunque.',h:'Che cosa serve per calcolare ∂E/∂w?'},
  {q:'La discesa del gradiente si ferma in un minimo locale. Che rimedio suggeriscono le slide?',o:['Aumentare il tasso di apprendimento a 1','Ripetere l\'addestramento partendo da pesi casuali diversi e tenere il risultato migliore','Togliere gli strati nascosti','Usare l\'attivazione a gradino'],a:1,
   e:'Le ripartenze casuali (random restart) esplorano valli diverse della superficie d\'errore.',h:'Prova il laboratorio con partenze diverse.'},
  {q:'Nel workflow delle frodi, perché si usa SMOTE prima di addestrare l\'MLP?',o:['Per normalizzare i predittori','Perché le frodi sono rarissime: SMOTE crea esempi sintetici della classe rara fino a un rapporto 20/80','Per scegliere il numero di neuroni','Per togliere i valori mancanti'],a:1,
   e:'Con classi molto sbilanciate la rete impara a dire sempre «legittima»; riequilibrare il training la costringe a guardare le frodi.',h:'Ricorda il modello pigro della lezione 12.'}
];
MAPPA[18]={c:'Come impara una rete di neuroni artificiali?',r:[
  {t:'La rete',c:BLUE,v:['Neuroni, strati, connessioni','Impara solo i pesi','Feedforward o ricorrente']},
  {t:'Il neurone',c:TEAL,v:['net = Σ w·x + b','Attivazione non lineare','Gradino, sigmoide, tanh, ReLU']},
  {t:'Percettrone',c:ORG,v:['Un neurone a gradino','Δw = α·x·(y − ŷ)','Epoche fino a zero errori']},
  {t:'Limite',c:RED,v:['Solo classi separabili da una retta','XOR impossibile']},
  {t:'MLP',c:PINK,v:['Strati nascosti','Regioni convesse, poi arbitrarie','Classificazione o regressione']},
  {t:'Addestrare',c:PUR,v:['Discesa del gradiente','Retropropagazione: avanti e indietro','Minimi locali: ripartenze']},
  {t:'Caso frodi',c:GRN,v:['SMOTE 20/80, normalizzazione','9 architetture a confronto','Accuratezza, sensibilità, AUC']}]};
