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
