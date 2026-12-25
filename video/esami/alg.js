/* Algorithmic Thinking, mock exam (20 exercises), solved: script and direction. */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,mk,fila,hi0,dim,und,testo,traccia,moto,onceC,vfs}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',RD='#fc6255',OR='#ff862f',TE='#5cd0b3',PK='#dc75cd',PU='#caa3e8',GY='#7d838c',GL='#c9c9c9';
V.lesson({n:'alg',label:'Mock exam',title:'Mock exam of Algorithmic Thinking, solved',subject:'Algorithmic Thinking',poster:['e5',.97]});
const no=(x,y,t,o)=>{o=o||{};return '<g'+(o.k?' data-k="'+o.k+'"':'')+(o.h?' data-h':'')+'>'+V.cir(x,y,o.r||15,o.f||'#12161a',' stroke="'+(o.s||GL)+'" stroke-width="2.2"')+(t==null?'':V.t(x,y+5.5,t,{s:o.fs||15,f:o.tf}))+'</g>'},
 ar=(p,q,k,col,w,h)=>'<line'+(k?' data-k="'+k+'"':'')+(h?' data-h':'')+' x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+(col||GY)+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round"/>';

V.section('The exam at a glance');
V.esame({kick:'Algorithmic Thinking · mock exam',title:'Twenty exercises, solved',sub:'Ninety minutes, forty points. Every answer, with its reason.',say:'Algorithmic Thinking. The mock exam: twenty exercises, solved one by one.'});
V.doc('plan',[
  {p:'90 minutes, 20 exercises, 2 points each',cls:'mid'},
  {tab:{k:'t',cell:44,cw:190,fs:18,head:['right','wrong','blank'],side:['True or False, each','YES or NO','reason for a YES or NO','open question'],data:[['+0.5','−0.5','0'],['+1','0','0'],['+1','0','0'],['+2, or +1 with a small mistake','0','0']],hid:1}},
  {p:'Only True or False can take points away. If you are more than 50% sure, answer.',k:'n'},
  {p:'There are no official solutions: the answers are mine. For the seven exercises with an asterisk the slides of the lecture are missing too: compare them with your notes.',k:'m'}
],[
  B('Twenty exercises, two points each, in ninety minutes: less than five minutes for each one. ^In the true or false questions, a wrong answer costs half a point. ^In all the others you lose nothing: so never leave them empty.',all(fila([['t:0,0','t:0,1','t:0,2']],c(0),0),mk('t:0,1','r',c(0,.4)),fila([['t:1,0','t:1,1','t:1,2'],['t:2,0','t:2,1','t:2,2'],['t:3,0','t:3,1','t:3,2']],c(1),.25))),
  B('^And in true or false? If you are more than fifty percent sure, answering is worth it, on average. ^One warning. The solutions here are mine, there are no official ones. And seven exercises are about lectures whose slides I do not have. They have an asterisk.',all(sh('n',c(0)),sh('m',c(1))))
]);

V.section('Exercises 1 to 5: graphs');
const H={t:[130,24],l:[60,88],r:[200,88],bl:[60,206],br:[200,206]},casa=ar(H.t,H.l)+ar(H.t,H.r)+ar(H.l,H.r)+ar(H.l,H.bl)+ar(H.r,H.br)+ar(H.bl,H.br)+ar(H.l,H.br)+ar(H.r,H.bl)+[['t',2],['l',4],['r',4],['bl',3],['br',3]].map(([k,d])=>'<circle data-k="n'+k+'" cx="'+H[k][0]+'" cy="'+H[k][1]+'" r="17" fill="#12161a" stroke="'+GL+'" stroke-width="2.2"/>'+V.g('d'+k,V.t(H[k][0],H[k][1]+6,d,{s:17,f:d%2?OR:'#fff'}))).join('');
V.doc('e1',[
  {q:'Exercise 1',t:'Look at the graph G. True or false?'},
  {cols:[[{svg:casa,vb:[260,232],w:260},{p:'Eulerian: you can walk along <b>every edge once</b> and come back. In a connected graph: all degrees even.',cls:'p'}],[{vf:[
    ['G is not Eulerian because it has an <b>even</b> number of odd-degree vertices',0,'The number of odd vertices is even in every graph: it cannot be the reason.'],
    ['G is not Eulerian because it has an <b>odd</b> number of odd-degree vertices',0,'There are two. An odd number is impossible.'],
    ['G is Eulerian because it has an even number of odd-degree vertices',0,'It should have none.'],
    ['G is Eulerian because it has some odd-degree vertices',0,'One is enough to exclude it.']]}]],tpl:'.8fr 1.5fr',gap:26}
],[
  B('Exercise one. When is a graph Eulerian? When you can walk along every edge exactly once, and come back to the start. It happens when it is connected and every vertex has an even degree. ^So let us count. Two, four, four, three, three.',fila([['dt'],['dl'],['dr'],['dbl'],['dbr']],c(0,.6),.55)),
  B('Two vertices have odd degree, so it is not Eulerian. Now read the sentences: each one gives a reason, and the reason must really explain the conclusion. ^First: because the number of odd vertices is even. But it is even in every graph, also in the Eulerian ones. False. ^Second: an odd number of them. There are two. False.',all(vfs(0,c(0,1)),vfs(1,c(1,1)))),
  B('^The third and the fourth say that it is Eulerian. False, and false. ^Four times false: it can happen, do not be afraid.',all(vfs(2,c(0)),vfs(3,c(0,1.2))))
]);
const T={u:[60,150],v:[160,40],w:[260,150]};
V.doc('e2',[
  {q:'Exercise 2',t:'In the random graph G(n, p) take three distinct vertices u, v, w. What is the probability that both uv and vw are edges?'},
  {cols:[[{svg:ar(T.u,T.v,'a',BL,4,1)+ar(T.v,T.w,'b',BL,4,1)+'<g opacity=".5">'+ar(T.u,T.w,null,GY,2)+'</g>'+V.g('pa',V.t(94,86,'p',{s:20,f:TE}))+V.g('pb',V.t(226,86,'p',{s:20,f:TE}))+no(...T.u,'u',{r:19})+no(...T.v,'v',{r:19})+no(...T.w,'w',{r:19}),vb:[320,184],w:320}],[{tex:R`⟦a2|\textcolor{#5cd0b3}{p}⟧⟦b2|\cdot \textcolor{#5cd0b3}{p}⟧⟦r|\;=\;\textcolor{#5cd0b3}{p}^2⟧`,size:36},{p:'The third edge, uw, is not mentioned: it can be there or not.',cls:'l',k:'n'}]],tpl:'1fr 1.1fr'},
  {q:'What to write',t:'p². The two edges are present independently, each with probability p.',k:'w'}
],[
  B('Exercise two. In the Erdős Rényi graph every edge appears with probability p, independently from the others. ^The first edge: p. ^The second: p again. ^Independent, so multiply: p squared.',all(sh(['a','pa','a2'],c(0)),sh(['b','pb','b2'],c(1)),sh('r',c(2)))),
  B('^Do not add a factor one minus p for the third edge: nobody said that it must be missing. ^One line is enough, with the word independently.',all(sh('n',c(0)),sh('w',c(1))))
]);
const px=i=>40+i*66,path=[...Array(9).keys()].map(i=>ar([px(i),70],[px(i+1),70],i===4?'cut':null)).join('')+[...Array(10).keys()].map(i=>'<circle data-k="p'+i+'" cx="'+px(i)+'" cy="70" r="16" fill="#12161a" stroke="'+GL+'" stroke-width="2.2"/>').join('');
V.doc('e3',[
  {q:'Exercise 3',t:'G is a path on n vertices. Is it a 0.5-vertex expander? YES or NO, and one sentence.'},
  {p:'0.5-vertex expander: every set S with at most half of the vertices has at least <b>0.5 · |S|</b> neighbours outside.',cls:'p'},
  {svg:path+V.g('sl',V.t((px(0)+px(4))/2,28,'S: half of the path',{s:17,f:BL}))+V.g('nl',V.t(px(5),112,'only one neighbour',{s:17,f:OR})),vb:[674,124],w:674},
  {tex:R`⟦a|\frac{\text{neighbours}}{|S|}⟧⟦b|=\frac{1}{n/2}=\frac{2}{n}⟧⟦d|\;<\;0.5\quad\text{for large } n⟧`,size:26},
  {q:'What to write',t:'NO. Take S = the first half of the path: about n/2 vertices, but only one neighbour outside, so the expansion is about 2/n, below 0.5 for large n.',k:'w'}
],[
  B('Exercise three: is a path an expander? The idea of an expander is that every group of vertices has many neighbours outside. To say no, you need just one bad group.'),
  B('^Take the first half of the path. ^How many neighbours does it have outside? One. Only one, however long the path is.',all(onceC(c(0),()=>[0,1,2,3,4].forEach(i=>V.els('p'+i)[0].style.fill='#1d4a5c')),sh('sl',c(0)),onceC(c(1),()=>{V.els('p5')[0].style.fill='#6b3a10'}),V.att('cut','stroke',OR,c(1)),sh('nl',c(1)))),
  B('^One, divided by n over two: two over n. It goes to zero, and one half is far away. ^The answer is no, and the sentence is this one: the set, how large it is, how many neighbours.',all(sh(['a','b','d'],c(0)),sh('w',c(1))))
]);
const m4=(x0,M,ok)=>{const P=[[x0,40],[x0+90,40],[x0+180,40],[x0,120],[x0+90,120],[x0+180,120]],E=[[0,1],[1,2],[3,4],[4,5],[0,3],[1,4],[2,5]];return E.map(([a,b],i)=>ar(P[a],P[b],null,M.includes(i)?(ok?GR:RD):'#4a545c',M.includes(i)?6:2)).join('')+P.map(p=>no(...p,null,{r:11})).join('')};
V.doc('e4',[
  {q:'Exercise 4',t:'Write the definition of matching.'},
  {svg:m4(40,[0,6],1)+m4(380,[0,1],0)+V.t(130,160,'a matching',{s:17,f:GR})+V.t(470,160,'not a matching: two edges share a vertex',{s:17,f:RD}),vb:[640,170],w:640},
  {q:'What to write',t:'A matching in a graph G = (V, E) is a set of edges M ⊆ E such that no two edges of M share a vertex.',k:'w'},
  {p:'Do not write "every vertex is covered": that is a <b>perfect</b> matching.',k:'n'}
],[
  B('Exercise four, a definition. A matching is a set of edges that do not touch each other: on the left yes, on the right no.'),
  B('^Write what it is, a set of edges, and the condition: no two of them share a vertex. ^And careful not to ask too much. If you also say that every vertex must be covered, you are defining a perfect matching.',all(sh('w',c(0)),sh('n',c(1))))
]);
const U=[[90,40],[90,120],[90,200]],W=[[370,40],[370,120],[370,200]],e5=[[0,0],[1,0],[1,1],[2,0],[2,1],[2,2]],ek=(u,w)=>'e'+u+w;
V.doc('e5',[
  {q:'Exercise 5',t:'The matching has two edges. Find an augmenting path that shows a matching with three.'},
  {cols:[[{svg:e5.map(([a,b])=>{const M=(a===1&&b===0)||(a===2&&b===1);return ar(U[a],W[b],ek(a,b),M?BL:GY,M?6:2.2)}).join('')+'<path data-k="ap" data-h d="M'+U[0]+'L'+W[0]+'L'+U[1]+'L'+W[1]+'L'+U[2]+'L'+W[2]+'" fill="none" stroke="'+YE+'" stroke-width="3" stroke-dasharray="1 0"/>'+U.map((p,i)=>no(...p,K?'u'+'₁₂₃'[i]:'',{r:19,k:'u'+i})).join('')+W.map((p,i)=>no(...p,'v'+'₁₂₃'[i],{r:19,k:'v'+i})).join(''),vb:[460,240],w:460}],[
    {p:'Start from a <b>free</b> vertex: u₁.',cls:'ans',k:'a'},{p:'Alternate: an edge <b>outside</b> the matching, one <b>inside</b>, one outside…',cls:'ans',k:'b'},{p:'Finish on a free vertex: v₃.',cls:'ans',k:'d'},{p:'Swap in and out: one edge more.',cls:'ans',k:'e'}]],tpl:'1.25fr 1fr'},
  {q:'What to draw',t:'the path u₁, v₁, u₂, v₂, u₃, v₃. After the swap: u₁v₁, u₂v₂, u₃v₃.',k:'w'}
],[
  B('Exercise five. The matching has two edges, in blue. Two vertices are free: u one, on the left, and v three, on the right. We cannot join them directly.'),
  B('^Start from the free vertex on the left. ^Go to v one, outside the matching. Come back along the blue edge to u two. Out again to v two. Back along the blue edge to u three. ^And from there to v three, which is free.',{run:all(sh('a',c(0)),sh('b',c(1)),traccia('ap',c(1),7.5),sh('d',c(2)))}),
  B('^Now swap: what was in goes out, what was out goes in. Three out, two in: we gain one. ^A matching with three edges. That is why the path is called augmenting.',all(sh('e',c(0)),hi0('ap',c(0,1.2)),V.att(['e10','e21'],'stroke',GY,c(0,1.4)),V.att(['e10','e21'],'stroke-width',2.2,c(0,1.4)),V.att(['e00','e11','e22'],'stroke',GR,c(0,1.4)),V.att(['e00','e11','e22'],'stroke-width',6,c(0,1.4)),sh('w',c(1))))
]);

V.section('Exercises 6 to 9');
const day=(i,y,f,t)=>'<rect x="'+(20+i*44)+'" y="'+y+'" width="40" height="34" rx="6" fill="'+f+'"/>'+V.t(40+i*44,y+22,t,{s:14.5});
V.doc('e6',[
  {q:'Exercise 6',t:'Describe the best deterministic algorithm for the ski-rental problem.'},
  {p:'Renting costs 1 per day, buying costs B (here 10). You do not know how many days you will ski.',cls:'p'},
  {svg:[...Array(9).keys()].map(i=>V.g('r'+i,day(i,20,'#1d4a5c','rent'))).join('')+V.g('bu','<rect x="416" y="20" width="84" height="34" rx="6" fill="#4a2a10" stroke="'+OR+'" stroke-width="2"/>'+V.t(458,42,'buy, 10',{s:15})),vb:[520,64],w:620},
  {tab:{k:'t',cell:42,cw:150,fs:18,head:['you pay','optimum','ratio'],side:['season of 6 days','season of 10 days or more'],data:[['6','6','1'],['9 + 10 = 19','10','1.9']],hid:1}},
  {q:'What to write',t:'Rent for the first B − 1 days. If we are still skiing on day B, buy the skis. The cost is at most <span style="white-space:nowrap">(2 − 1/B)</span> times the optimum.',k:'w'}
],[
  B('Exercise six, ski rental. If you buy at once, the season may end tomorrow. If you always rent, you may ski for years. What is the best compromise?'),
  B('^Rent until you have spent almost the price of the skis. ^Then, if the season goes on, buy.',all(fila([0,1,2,3,4,5,6,7,8].map(i=>'r'+i),c(0),.16),sh('bu',c(1)))),
  B('^Check it. If the season is short, you do exactly what the optimum does. ^In the worst case it ends just after you bought: nine plus ten, against ten. Not quite twice.',all(fila([['t:0,0','t:0,1','t:0,2']],c(0),0),fila([['t:1,0','t:1,1','t:1,2']],c(1),0),mk('t:1,2','y',c(1,.4)))),
  B('^In the answer put the rule, and also the guarantee: two minus one over B. No deterministic algorithm can do better.',sh('w',c(0)))
]);
V.doc('e7',[
  {q:'Exercise 7 *',t:'Ski rental with predictions: write the trade-off between consistency and robustness.'},
  {cols:[[{q:'Consistency',t:'the ratio when the prediction is right',k:'a'}],[{q:'Robustness',t:'the worst ratio, however wrong it is',k:'b'}]]},
  {p:'Choose how much to trust it: λ between 0 and 1. A small λ means a lot of trust.',k:'l'},
  {tab:{k:'t',cell:42,cw:176,fs:17,cor:'B = 10, λ = 1/2',head:['you buy on day','right','wrong, at worst'],side:['prediction ≥ B','prediction < B'],data:[['λB = 5','14 / 10 = 1.4','14 / 5 = 2.8'],['B/λ = 20','1','29 / 10 = 2.9']],hid:1},k:'tt'},
  {q:'What to write',t:'With λ in (0, 1): if the prediction is at least B, buy on day ⌈λB⌉, otherwise on day ⌈B/λ⌉. It is <span style="white-space:nowrap">(1 + λ)-consistent</span> and <span style="white-space:nowrap">(1 + 1/λ)-robust</span>.',k:'w'},
  {p:'* lecture without slides: this is the standard result, compare it with your notes.',k:'s'}
],[
  B('Exercise seven. Now someone predicts how long the season will be. Two numbers judge you. ^Consistency: how good you are when the prediction is right. ^Robustness: how bad it can get when it is wrong.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^If you trust blindly, one is perfect and the other is a disaster. A parameter lambda decides how much to trust.',sh('l',c(0))),
  B('^With an example: skis at ten, lambda one half. If the prediction says long season, buy early, on day five. ^Right: fourteen instead of ten. ^Wrong, the season ends that same day: fourteen instead of five.',all(sh('tt',c(0)),fila(['t:0,0'],c(0,2),0),fila(['t:0,1'],c(1),0),fila(['t:0,2'],c(2),0))),
  B('^If it says short season, buy late, on day twenty: perfect if it is right, twenty-nine instead of ten if it is wrong. ^In general: one plus lambda, and one plus one over lambda. Make the first smaller, and the second grows: this is the trade-off. ^This lecture is one of those without slides.',all(fila([['t:1,0','t:1,1','t:1,2']],c(0),0),sh('w',c(1)),sh('s',c(2))))
]);
const Q=[[80,30],[80,150],[210,90],[330,90]],gE=[[0,2],[1,2],[2,3]];
V.doc('e8',[
  {q:'Exercise 8 *',t:'What is the relationship between metric TSP and graphical TSP?'},
  {cols:[[{svg:gE.map(([a,b])=>ar(Q[a],Q[b],null,GL,3)).join('')+V.g('cl',[[0,1,'2'],[0,3,'2'],[1,3,'2']].map(([a,b])=>'<path d="M'+Q[a]+'Q'+((Q[a][0]+Q[b][0])/2+(a===0&&b===1?-46:20))+' '+((Q[a][1]+Q[b][1])/2+(b===3?(a===0?-34:34):0))+' '+Q[b]+'" fill="none" stroke="'+OR+'" stroke-width="2.4" stroke-dasharray="6 5"/>').join('')+V.t(40,95,'2',{s:16,f:OR})+V.t(240,28,'2',{s:16,f:OR})+V.t(240,160,'2',{s:16,f:OR}))+Q.map((p,i)=>no(...p,'abcd'[i],{r:16})).join(''),vb:[366,180],w:330},{p:'white: the graph, each edge 1<br><span class="or">dashed</span>: the metric closure',cls:'p',k:'n'}],[{vf:[
    ['Metric TSP is a special case of graphical TSP',1,'A complete graph whose distances already respect the triangle inequality.'],
    ['Graphical TSP can be reduced to metric TSP with the metric closure of the graph',1,'Put between each pair the shortest distance in the graph.'],
    ['Christofides’ algorithm solves metric TSP but not graphical TSP',0,'With the metric closure it works for both.'],
    ['Christofides’ algorithm solves graphical TSP but not metric TSP',0,'It was made for metric TSP.']]}]],tpl:'.8fr 1.5fr',gap:24},
  {p:'* lecture without slides. Here "graphical" means: a graph is given, and the shortest closed walk that visits every vertex may repeat vertices. If your definition is different, check the first answer.',k:'s'}
],[
  B('Exercise eight. In metric TSP you have all the distances, and they respect the triangle inequality: going straight is never longer. In graphical TSP you have a graph, and you can only move along its edges, even passing twice.'),
  B('^From the graph you build the metric closure: between each pair, the length of the shortest path. ^These distances respect the triangle inequality. So graphical TSP becomes metric: second sentence, true. ^And the first? A metric instance is a complete graph, where going through others never helps. A special case: true.',all(sh(['cl','n'],c(0)),vfs(1,c(1,2)),vfs(0,c(2,2.5)))),
  B('^Then the other two are easy: Christofides works for both. False, false. ^Solves here means approximates: within three halves of the optimum. ^And pay attention to the definition of graphical used in class: the slides of that lecture are missing.',all(vfs(2,c(0)),vfs(3,c(0,1)),sh('s',c(2))))
]);
const lap=(m,b)=>[...Array(121).keys()].map(i=>{const x=-6+i*.1;return [x,Math.exp(-Math.abs(x-m)/b)/(2*b)]}),PL=V.plot({W:460,H:230,x:[-5,6],y:[0,.42],xt:[],yt:[],xl:'published value',m:{l:20},curves:[{k:'l1',h:0,d:lap(0,1.3),c:BL,w:3},{k:'l2',d:lap(1,1.3),c:OR,w:3}],extra:(X,Y)=>V.t(X(-1.5),Y(.36),'with you',{s:15,f:BL})+V.g('t2',V.t(X(2.8),Y(.36),'without you',{s:15,f:OR}))});
V.doc('e9',[
  {q:'Exercise 9 *',t:'Describe the Laplace mechanism for the differentially private release of data.'},
  {cols:[[{svg:PL.svg,vb:PL.vb,w:440}],[{tex:R`⟦a|\text{publish}\quad f(D)⟧⟦b|+Z⟧`,size:26},{tex:R`⟦d|Z\sim\text{Laplace, scale } ⟧⟦e|\frac{\Delta}{\varepsilon}⟧`,size:25},{p:'Δ, the <b>sensitivity</b>: how much f can change when one person’s data changes',cls:'l',k:'n1'},{p:'ε: how much privacy. Smaller ε, more noise, more privacy',cls:'l',k:'n2'}]],tpl:'1fr 1fr'},
  {q:'What to write',t:'To release f(D), publish f(D) + Z, with Z Laplace noise of mean 0 and scale Δ/ε, where Δ is the sensitivity of f. The output is ε-differentially private.',k:'w'},
  {p:'* lecture without slides',k:'s'}
],[
  B('Exercise nine. You want to publish a number, for example how many people in a survey have an illness, but nobody must be able to tell whether you were in the survey. ^So you do not publish the exact number: ^you add noise.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^How much? It depends on the sensitivity: how much the number can change if one person changes. ^Divide it by epsilon, which says how much privacy you want.',all(sh(['d','e','n1'],c(0)),sh('n2',c(1)))),
  B('^In the picture: with you or without you, the two distributions overlap a lot. Whoever reads the published value cannot be sure which one it came from. ^Write the formula, the scale, and what the sensitivity is.',all(traccia('l2',c(0),1.4),sh('t2',c(0,1)),sh(['w','s'],c(1))))
]);

V.section('Exercises 10 to 15: randomness');
const L=[[40,120],[112,120],[160,46],[160,194]],Rr=[[480,120],[408,120],[360,46],[360,194]],K4=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
V.doc('e10',[
  {q:'Exercise 10',t:'What is the size of a minimum cut in this graph?'},
  {svg:V.g('gl','<rect x="14" y="22" width="172" height="196" rx="20" fill="rgba(88,196,221,.12)" stroke="'+BL+'" stroke-width="1.6" stroke-dasharray="5 5"/>')+V.g('gr','<rect x="334" y="22" width="172" height="196" rx="20" fill="rgba(255,134,47,.12)" stroke="'+OR+'" stroke-width="1.6" stroke-dasharray="5 5"/>')+K4.map(([a,b])=>ar(L[a],L[b],null,GL,2.6)+ar(Rr[a],Rr[b],null,GL,2.6)).join('')+ar(L[2],Rr[2],'c1',GL,2.6)+ar(L[3],Rr[3],'c2',GL,2.6)+[...L,...Rr].map(p=>no(...p,null,{r:11})).join('')+V.g('two',V.t(260,128,'2 edges',{s:20,f:YE})),vb:[520,236],w:560},
  {p:'Inside a group all four vertices are joined to each other: splitting a group costs at least <b>3</b>.',k:'a'},
  {p:'If you split no group, the only cut left is the one in the middle: <b>2</b>.',k:'b'}
],[
  B('Exercise ten. A cut splits the vertices into two parts, and costs as many edges as you have to remove.'),
  B('^But look at the shape: two groups, very connected inside, and between them only two edges. ^Two.',all(sh(['gl','gr'],c(0)),V.att(['c1','c2'],'stroke',YE,c(1,-.4)),V.att(['c1','c2'],'stroke-width',5,c(1,-.4)),sh('two',c(1)))),
  B('^And could one be enough? In each group everybody is joined to everybody: splitting a group costs at least three edges. ^If you split no group, you must cut in the middle. Two is the minimum.',all(sh('a',c(0)),sh('b',c(1))))
]);
V.doc('e11',[
  {q:'Exercise 11',t:'An algorithm always returns some cut, and with probability 1/n² a minimum one. Can we use it to find a minimum cut with probability 0.99?'},
  {vf:[['No, for large graphs 1/n² is very small: such an algorithm is useless',0,'It is small, but not that small: n² repetitions are still polynomial.'],
    ['Yes, repeat it 100 n² times and report the <b>most common</b> cut',0,'A wrong cut can come out much more often than the right one.'],
    ['Yes, repeat it 100 n² times and report the <b>smallest</b> cut found',1,'If the minimum came out even once, you have it.'],
    ['No, for a different reason',0,'We can: see above.']]},
  {tex:R`⟦a|P(\text{never found})=\Big(1-\frac{1}{n^2}\Big)^{100\,n^2}⟧⟦b|\approx e^{-100}⟧`,size:25}
],[
  B('Exercise eleven. One over n squared: with a thousand vertices, one chance in a million. ^Useless? No: we can repeat it. One hundred n squared is a hundred million times: many, but still polynomial.',vfs(0,c(0,1))),
  B('But then which cut do we choose? ^The most common one? No: the minimum may be rare. ^The smallest one. We do not need to know which is right: a cut is a cut, and we can count its edges. ^True.',all(vfs(1,c(0,1)),vfs(2,c(2)))),
  B('^And how likely is it that in all those attempts the minimum never comes out? ^E to the minus one hundred. ^Practically zero, much better than what was asked. So the last one is false.',all(sh('a',c(0)),sh('b',c(1)),vfs(3,c(2,1))))
]);
/* passeggiate vere, seme fisso */
const walks=(()=>{let s=20261225;const r=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296},N=400,W=[];for(let k=0;k<14;k++){let x=0;const d=[[0,0]];for(let i=1;i<=N;i++){x+=r()<.5?-1:1;if(i%2===0)d.push([i,x])}W.push(d)}return W})();
const env=q=>[...Array(101).keys()].map(i=>[i*4,q*Math.sqrt(i*4)]),PW=V.plot({W:560,H:260,x:[0,400],y:[-62,62],xt:[0,100,200,300,400],yt:[-40,-20,0,20,40],xl:'steps n',yl:'position',curves:[...walks.map((d,i)=>({k:'pw'+i,d,c:['#58c4dd','#caa3e8','#5cd0b3','#dc75cd','#83c167'][i%5],w:1.4})),{k:'up',d:env(1),c:YE,w:3},{k:'dn',d:env(-1),c:YE,w:3}],extra:(X,Y)=>V.g('eq',V.t(X(352),Y(31),'√n',{s:20,f:YE,x:' stroke="#000" stroke-width="6" paint-order="stroke"'}))});
V.doc('e12',[
  {q:'Exercise 12',t:'A random walk on a line: a fair coin decides one step right or left. For large n, the typical distance from the start after n steps is around…'},
  {cols:[[{svg:PW.svg,vb:PW.vb,w:520}],[{vf:[['C √n',1,'The variance is n: the standard deviation is √n.'],['C n',0,'One side should always win by a fixed percentage, for example 55 to 45.'],['C log n',0,'Too small.'],['a constant',0,'It keeps growing.']]}]],tpl:'1.55fr 1fr',gap:22}
],[
  B('Exercise twelve. Toss a coin, and step to the right or to the left. Where are you after n steps? On average, at the start. But how far, typically? ^Here are fourteen walks of four hundred steps.',{run:all(...walks.map((_,i)=>traccia('pw'+i,c(0,i*.12),3)))}),
  B('^Each step has variance one. The steps are independent, so the variances add up: n. The typical distance is the square root. ^The yellow curve. With four hundred steps, about twenty.',all(vfs(0,c(0)),traccia('up',c(1),1.2),traccia('dn',c(1),1.2),sh('eq',c(1,1)))),
  B('^A constant times n would need one side to win by a fixed percentage, say fifty-five to forty-five. With a fair coin and many tosses, this practically never happens. ^And logarithm and constant are too small: the walks do spread out.',all(vfs(1,c(0)),vfs(2,c(1)),vfs(3,c(1,1))))
]);
const bx=(x,y,w,h,t,col)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+col+'" stroke="#fff" stroke-opacity=".35"/>'+V.t(x+w/2,y+h/2+6,t,{s:17});
V.doc('e13',[
  {q:'Exercise 13',t:'Three n × n matrices A, B, C. In one sentence: how do you check fast, with a randomized algorithm, that AB = C?'},
  {svg:V.g('p0',V.t(150,24,'multiply and compare: about n³',{s:16,f:RD})+bx(60,40,80,80,'A','#1d4a5c')+bx(150,40,80,80,'B','#4a2a10'),0)+V.g('p1',V.t(500,24,'use a random vector: n² each',{s:16,f:GR})+bx(370,40,80,80,'A','#1d4a5c')+V.t(464,86,'(',{s:30})+bx(476,40,80,80,'B','#4a2a10')+bx(564,40,18,80,'z','#33274a')+V.t(596,86,')',{s:30}))+V.g('p2',V.t(620,88,'=',{s:24})+V.t(620,64,'?',{s:16,f:YE})+bx(640,40,80,80,'C','#23401d')+bx(728,40,18,80,'z','#33274a')),vb:[760,134],w:760},
  {p:'If AB = C, the two vectors are always equal. If AB ≠ C, a random z of 0 and 1 reveals it with probability <b>at least 1/2</b>.',k:'a'},
  {p:'Repeat 20 times: the error is below one in a million.',k:'b'},
  {q:'What to write',t:'Pick a random 0/1 vector z, compute A(Bz) and Cz in O(n²) time, accept if they are equal; repeat a few times to make the error small.',k:'w'}
],[
  B('Exercise thirteen. To check a product you could redo it, but it is slow. ^The trick: do not compare the matrices, compare what they do to a random vector. ^First B times z, then A times the result: two products of a matrix with a vector. And C times z on the other side.',all(sh('p1',c(0)),sh('p2',c(1,1.6)))),
  B('^If the product is right, the two sides are always equal. If it is wrong, a random vector discovers it at least half of the time. ^And twenty vectors leave less than one chance in a million.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^In the sentence put the vector, the order of the products, and the time. The brackets matter: if you compute A times B first, you have gained nothing.',sh('w',c(0)))
]);
V.doc('e14',[
  {q:'Exercise 14',t:'Which statements are correct?'},
  {vf:[['The best known algorithm for multiplying long numbers is the standard long multiplication, O(n²)',0,'Karatsuba does it with 3 products of half size, not 4: O(n<sup>1.585</sup>). And it is not even the best.'],
    ['The best known algorithm for multiplying two matrices is the definition, O(n³)',0,'Strassen: 7 products instead of 8, O(n<sup>2.81</sup>). And others are faster.'],
    ['With fast matrix multiplication we can count triangles faster than by checking all the triples',1,'The diagonal of A³ counts the closed walks of 3 steps: add it up and divide by 6.'],
    ['We know an algorithm for multiplying two matrices in time O(n²)',0,'Nobody knows whether it exists.']]},
  {tex:R`⟦a|\#\text{triangles}=\tfrac16\,\text{trace}(A^3)⟧`,size:25}
],[
  B('Exercise fourteen, on multiplication. ^Long numbers: at school you learn n squared, but Karatsuba saves one product out of four, at every level. False. ^For matrices the same idea: Strassen saves one product out of eight. False.',all(vfs(0,c(0)),vfs(1,c(1)))),
  B('^Triangles. Take the matrix of the graph and compute its cube. On the diagonal you find how many walks of three steps come back to the start. Each triangle is counted six times: three starting points, two directions. ^So two fast multiplications are enough. True.',all(sh('a',c(0)),vfs(2,c(1)))),
  B('^And n squared? It would be the ideal, because you must at least read the matrices. But nobody has found such an algorithm, and nobody has proved that it does not exist. We do not know one: false.',vfs(3,c(0)))
]);
V.doc('e15',[
  {q:'Exercise 15',t:'Count the distinct elements of a stream using much less space than the length of the stream and the range of values. Is there an algorithm…'},
  {tab:{k:'t',cell:62,cw:190,fs:20,head:['exact','approximate'],side:['deterministic','randomized'],data:[['FALSE','FALSE'],['FALSE','TRUE']],hid:1}},
  {p:'You need <b>both</b>: random choices and a small error.',cls:'mid',k:'a'},
  {svg:ar([40,40],[600,40],null,GY,2)+V.t(40,68,'0',{s:15,f:GL})+V.t(600,68,'1',{s:15,f:GL})+[.13,.24,.37,.45,.58,.66,.79,.9].map((x,i)=>V.cir(40+560*x,40,7,i?BL:YE)).join('')+V.t(40+560*.13,22,'the smallest hash',{s:15,f:YE}),vb:[640,78],w:640,k:'h'},
  {p:'The idea: a hash sends each value to a random point of [0, 1]. Repeated values fall on the same point. With d different values the smallest is about 1/(d + 1): keep only that.',k:'n'}
],[
  B('Exercise fifteen. The stream is enormous, and we want to know how many different elements it contains, with very little memory. Four combinations. ^Deterministic and exact: no, it would have to remember exactly which ones it has seen. ^Give up only one of the two: still no.',all(fila(['t:0,0'],c(0),0),mk('t:0,0','r',c(0)),fila([['t:0,1'],['t:1,0']],c(1),.7),mk(['t:0,1','t:1,0'],'r',c(1)))),
  B('^Randomized and approximate: yes. ^You need both.',all(fila(['t:1,1'],c(0),0),mk('t:1,1','g',c(0)),sh('a',c(1)))),
  B('^How? Send each value to a random point between zero and one, always the same point for the same value. ^If the smallest one is close to zero, there were many different values. One number to remember. Repeat with several hashes, and the estimate becomes good.',all(sh('h',c(0)),sh('n',c(1))))
]);

V.section('Exercises 16 to 20');
V.doc('e16',[
  {q:'Exercise 16 *',t:'Alice sends Bob an n-bit file (2 GB) on a channel that flips each bit with probability 10%. Bob must recover all of it with probability 99%.'},
  {vf:[['If she just repeats each bit, the number of repetitions must be quite large, because the file is large',1,'Each bit must fail with probability below 0.01/n. Here: 49 copies of every bit.'],
    ['With a cleverer way she can send only C n bits, where C depends only on the noise',1,'Error-correcting codes. In theory, with 10% of noise, C is about 1.9.'],
    ['It can be done with a small overhead, but decoding necessarily takes exponential time',0,'There are codes that are decoded fast.'],
    ['The channel is noisy: they cannot do better than probability 1/2',0,'With redundancy the probability goes close to 1.']],fs:17.5},
  {cols:[[{p:'repeating: <span class="or"><b>98 GB</b></span>',cls:'mid',k:'a'}],[{p:'a good code: <span class="gr"><b>about 4 GB</b></span>',cls:'mid',k:'b'}]]},
  {p:'* lecture without slides',k:'s'}
],[
  B('Exercise sixteen. One bit out of ten arrives wrong. The simplest cure: send each bit many times, and let the majority decide. ^But the file has sixteen billion bits, and they must all be right. So each one can fail very, very rarely. ^I did the calculation: forty-nine copies. True, and the number grows like the logarithm of n.',all(sh('a',c(1,2)),vfs(0,c(1)))),
  B('^You can do much better if you protect the bits together, not one by one. These are the error correcting codes: the length is a constant times n. ^Four gigabytes instead of ninety-eight. True.',all(vfs(1,c(0)),sh('b',c(1)))),
  B('^And decoding is fast: your phone does it all the time. False. ^As for the last one, noise does not stop you: redundancy brings the probability as close to one as you like. False. ^This lecture has no slides either.',all(vfs(2,c(0)),vfs(3,c(1)),sh('s',c(2))))
]);
const bars=(x0,a,col)=>a.map((v,i)=>'<rect x="'+(x0+i*22)+'" y="'+(110-v*8)+'" width="17" height="'+v*8+'" rx="2.5" fill="'+col(i,v)+'"/>').join('');
V.doc('e17',[
  {q:'Exercise 17 *',t:'Test if an array is sorted, reading only a tiny fraction of it.'},
  {vf:[['Exactly, it cannot be done: if a single element is out of order, you must read most of the array',1,'The entries you skipped could hide that one.'],
    ['If it is either sorted, or at least n/3 values must be changed, a tiny fraction is enough',1,'Take a random element and look for it with binary search: far from sorted, it often fails.'],
    ['If n/3 values must be changed, a random index has a[i] > a[i+1] with probability at least 1/3',0,'See the picture on the left.'],
    ['If n/3 values must be changed, a random pair i < j has a[i] > a[j] with probability at least 1/3',0,'See the picture on the right.']],fs:17},
  {svg:V.g('p1',bars(30,[7,8,9,10,11,12,1,2,3,4,5,6],i=>i<6?BL:OR)+V.t(160,134,'two sorted halves, swapped: one single descent',{s:14.5,f:GL}))+V.g('p2',bars(400,[2,1,4,3,6,5,8,7,10,9,12,11],i=>i%2?OR:BL)+V.t(530,134,'neighbours swapped: 6 bad pairs out of 66',{s:14.5,f:GL})),vb:[690,142],w:640},
  {p:'* lecture without slides',k:'s'}
],[
  B('Exercise seventeen. Is the array sorted? ^If you want to be certain, you must read almost everything: the only element out of place could be exactly one that you did not read. True.',vfs(0,c(0))),
  B('^But if you only have to tell a sorted array from one that is very far from sorted, a few readings are enough. Take a random element, forget where it was, and look for it with binary search. In a sorted array you always find it. In one that is far from sorted, often you do not. True.',vfs(1,c(0))),
  B('The last two propose simpler tests, and they are both wrong. ^Swap the two halves of a sorted array: half of the values must change, but there is only one descent. You would almost never see it. False. ^Now swap each number with its neighbour: again, half of the values must change. But almost all the pairs are in the right order. False.',all(sh('p1',c(0)),vfs(2,c(0,3)),sh('p2',c(1)),vfs(3,c(1,3)),sh('s',c(1,3)))),
  B('This is how you refute an if then sentence: one example, as simple as possible.')
]);
const Gs=[[70,40],[150,24],[130,104],[50,118],[250,50],[320,34],[300,116]];
V.doc('e18',[
  {q:'Exercise 18 *',t:'A graph arrives as a stream of edges inserted and deleted. A randomized algorithm reads it once and says whether the final graph is connected.'},
  {cols:[[{svg:[[0,1],[1,2],[2,3],[0,3],[4,5],[5,6]].map(([a,b])=>ar(Gs[a],Gs[b],null,GL,2.6)).join('')+ar(Gs[1],Gs[4],'del',RD,3,1)+Gs.map((p,i)=>no(...p,null,{r:12,k:'g'+i})).join('')+Gs.map((p,i)=>V.g('k'+i,'<rect x="'+(p[0]+10)+'" y="'+(p[1]-26)+'" width="20" height="14" rx="3" fill="'+YE+'"/>')).join(''),vb:[360,150],w:340},{p:'<em>■</em> a small summary for each vertex, not the edges',cls:'p',k:'n'}],[{vf:[
    ['It has to store all the edges currently in the graph',0,'Only a sketch for each vertex: a few random sums.'],
    ['It uses much less memory than the n²/2 edges of a dense graph',1,'About n, times some logarithms.'],
    ['It can also find the connected components',1,'It builds them, joining groups edge by edge.'],
    ['It never makes a mistake',0,'It is randomized: it fails with small probability.']]}]],tpl:'.85fr 1.4fr',gap:24},
  {p:'* lecture without slides',k:'s'}
],[
  B('Exercise eighteen. Edges arrive one by one, and some are deleted later. ^You cannot simply remember one edge that joined two groups: later it may disappear.',sh('del',c(0))),
  B('^The solution is a sketch: a small random summary for each vertex. When an edge is deleted, you subtract it from the summary. And if you add the summaries of a group, the edges inside cancel, and only those that go out remain.',all(sh('n',c(0)),fila([0,1,2,3,4,5,6].map(i=>'k'+i),c(0,.6),.15),hi0('del',c(0,3)))),
  B('^So it does not store the edges: false. ^The memory is about n, times logarithms: true. ^At the end it joins the groups one edge at a time, and gives you the components: true. ^And it is randomized, so sometimes it is wrong: false.',all(vfs(0,c(0)),vfs(1,c(1)),vfs(2,c(2)),vfs(3,c(3)),sh('s',c(3))))
]);
const cx=i=>40+i*56;
V.doc('e19',[
  {q:'Exercise 19',t:'Eleven cities on a straight road, at 0, 1, 2, …, 10. How long is a minimum spanning tree? And the shortest tour that visits all of them and comes back?'},
  {svg:'<path data-k="go" data-h d="M'+cx(0)+' 58H'+cx(10)+'" stroke="'+GR+'" stroke-width="6" fill="none" stroke-linecap="round"/><path data-k="to" data-h d="M'+cx(0)+' 44C'+cx(0)+' 14 '+cx(1)+' 14 '+cx(1)+' 14H'+cx(9)+'C'+cx(10)+' 14 '+cx(10)+' 14 '+cx(10)+' 44" stroke="'+YE+'" stroke-width="3" fill="none"/>'+[...Array(11).keys()].map(i=>no(cx(i),58,i,{r:14,fs:14})).join('')+V.g('t10',V.t(cx(5),100,'tree: ten pieces of length 1 = 10',{s:18,f:GR}))+V.g('t20',V.t(cx(5),128,'tour: 10 to go, 10 to come back = 20',{s:18,f:YE})),vb:[640,138],w:640},
  {tab:{k:'t',cell:50,cw:150,fs:22,head:['tree','tour'],data:[['10','20']],hid:1}},
  {p:'The tour is exactly twice the tree: it is the worst case of the rule "tour ≤ 2 · MST".',k:'n'}
],[
  B('Exercise nineteen: two numbers. ^The tree must connect eleven cities, so it has ten edges, and the shortest ones are between neighbours. Ten.',all(traccia('go',c(0),1.5),sh('t10',c(0,1)),fila(['t:0,0'],c(0,1.6),0),mk('t:0,0','g',c(0,1.6)))),
  B('^The tour has to reach the last city, and to come back. Whatever the order of the visits, every piece of the road is crossed at least twice. Twenty.',all(traccia('to',c(0),1.8),sh('t20',c(0,1.4)),fila(['t:0,1'],c(0,2.4),0),mk('t:0,1','y',c(0,2.4)))),
  B('^A nice detail: exactly double. The rule says that a tour can always be built with at most twice the weight of the tree, and here the shortest tour really needs it.',sh('n',c(0)))
]);
V.doc('e20',[
  {q:'Exercise 20 *',t:'Alice and Bob run Diffie-Hellman on a public channel. Eve reads every message.'},
  {svg:no(70,60,'A',{r:24,s:BL,fs:20})+no(610,60,'B',{r:24,s:OR,fs:20})+V.t(340,14,'public: 5, and the prime 23',{s:16,f:GL})
   +V.g('sa',V.t(70,108,'secret 7',{s:16,f:BL}))+V.g('sb',V.t(610,108,'secret 3',{s:16,f:OR}))
   +V.g('m1',V.fr(108,50,572,50,BL,{b:0,w:2.6})+V.t(340,43,'5⁷ mod 23 = 17',{s:17,f:BL}).replace('⁷','<tspan font-size="12" dy="-7">7</tspan><tspan dy="7">&#8203;</tspan>'))
   +V.g('m2',V.fr(572,74,108,74,OR,{b:0,w:2.6})+V.t(340,95,'5³ mod 23 = 10',{s:17,f:OR}))
   +V.g('k1',V.t(40,140,'10<tspan font-size="12" dy="-7">7</tspan><tspan dy="7"> mod 23 = 14</tspan>',{s:18,f:GR,a:'start'}))+V.g('k2',V.t(640,140,'17³ mod 23 = 14',{s:18,f:GR,a:'end'})),vb:[680,152],w:700},
  {vf:[['At the end they know the same secret number and, as far as we know, Eve cannot compute it',1,'She would need a secret exponent: no fast algorithm is known.'],
    ['Before they start, they must agree on a secret password',0,'It is exactly what the exchange avoids.'],
    ['The shared number is chosen by Alice and sent to Bob in encrypted form',0,'They build it together, and it never travels.'],
    ['An attacker who can also change the messages can break the protocol',1,'He plays Bob with Alice, and Alice with Bob: the man in the middle.']],fs:17},
  {p:'* lecture without slides',k:'s'}
],[
  B('Last exercise. Two people who have never met want to share a secret, while Eve listens to everything. ^Each one chooses a secret number. ^Alice sends five to the power of hers, modulo twenty-three: seventeen. ^Bob does the same: ten.',all(sh(['sa','sb'],c(0)),sh('m1',c(1)),sh('m2',c(2)))),
  B('^Then each one raises what he received to his own secret. Fourteen, and fourteen: the same number, because the order of the two powers does not matter. ^Eve has seen seventeen and ten, but not the secrets. With huge numbers, nobody knows how to go back fast. True.',all(sh('k1',c(0)),sh('k2',c(0,1)),vfs(0,c(1,3)))),
  B('^No password before: false. ^And nobody sends the secret: they build it together. False. ^But if the attacker can also change the messages, he puts himself in the middle, and makes one key with Alice and one with Bob. True.',all(vfs(1,c(0)),vfs(2,c(1)),vfs(3,c(2)),sh('s',c(2))))
]);

V.section('To take away');
V.doc('end',[
  {p:'What this mock teaches',cls:'kick',k:'k'},
  {p:'A sentence with "because" is true only if the reason really <em>explains</em> the conclusion.',cls:'mid',k:'a'},
  {p:'To say no, one example is enough: the first half of a path, two swapped halves.',cls:'mid',k:'b'},
  {p:'Small probability? <em>Repeat</em>, and keep the best.',cls:'mid',k:'d'},
  {p:'In the open questions: the rule, <em>and</em> the guarantee.',cls:'mid',k:'e'}
],[
  B('^To take away. ^When a sentence says because, check that the reason really explains the conclusion. ^To refute something, look for the simplest example. ^If an algorithm succeeds rarely, repeat it, and keep the best result. ^And in the open questions, after the rule, write the guarantee. Good luck.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3)),sh('e',c(4))))
],{gap:22});
})();
