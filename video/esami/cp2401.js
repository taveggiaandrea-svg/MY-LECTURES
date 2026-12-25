/* Computer Programming, exam of 24 January 2024, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia,moto}=V,c=(i,d)=>V.c(i,d),D=V.D.e5,R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',RD='#fc6255';
V.lesson({n:'cp2401',label:'Exam of 24 January 2024',title:'Exam of 24 January 2024, solved',subject:'Computer Programming',poster:['problem',.97]});
/* the forty points of the exam (seed 324355); C = indices of the centroids */
const S=340,px=p=>10+p[0]*(S-20),py=p=>S-10-p[1]*(S-20),P=D.P,d2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),near=(p,C)=>C.reduce((q,v)=>d2(p,P[v])<d2(p,P[q])?v:q,C[0]),box='<rect x="0" y="0" width="'+S+'" height="'+S+'" rx="8" fill="none" stroke="#2c343b"/>',
 seg=(C,k,h)=>'<g data-k="'+k+'"'+(h?' data-h':'')+'>'+P.map(p=>{const q=P[near(p,C)];return V.l(px(p),py(p),px(q),py(q),RD,1.6)}).join('')+'</g>',pt=()=>P.map(p=>V.cir(px(p),py(p),4.4,BL)).join(''),cen=(C,k,h)=>'<g data-k="'+k+'"'+(h?' data-h':'')+'>'+C.map(v=>V.cir(px(P[v]),py(P[v]),9,RD)).join('')+'</g>',C0=[0,1,2,3,4],C1=D.c5;

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'24 January 2024',sub:'Clustering twice: with simulated annealing and with minimize. Two theory questions.',say:'Computer Programming. The exam of the twenty-fourth of January, twenty twenty-four, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Clustering with annealing.</strong> A class to repair: 6 tasks.',k:'a'}],[{q:'Exercise 2',t:'<strong>Clustering with minimize.</strong> The centres are free to move: 3 tasks.',k:'b'}]]},
  {q:'Theory',t:'Lists and arrays; when dynamic programming applies.',k:'c',css:'max-width:640px'}
],[
  B('This exam solves the same problem in two ways. ^First with simulated annealing, choosing the centres among the points. ^Then with minimize, letting the centres move freely. ^And two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2))))
]);

V.section('Clustering: the problem');
V.doc('problem',[
  {cols:[[{svg:box+seg(C0,'s0',1)+seg(C1,'s1',1)+pt()+cen(C0,'c0',1)+cen(C1,'c1',1),vb:[S,S],w:380}],[{q:'The problem',t:'Given n points, choose k of them as centres (medoids), so that everyone is close to one of them.'},{tex:R`c=\sum_{i=0}^{n-1}\;\min_{v\in C} d_{iv}`,size:25,k:'f'},{p:'first five points as centres: <b>9.52</b>',cls:'l',k:'l0'},{p:'after annealing: <span class="gr"><b>5.92</b></span>',cls:'l',k:'l1'}]],tpl:'1.05fr 1fr'}
],[
  B('Forty points. Choose five of them as centres, so that everybody is close to one of the five.'),
  B('^For example these. ^Join each point to its nearest centre: the cost is the total length of the red segments. ^In symbols: for each point, the distance from the closest centre, and then the sum.',all(sh('c0',c(0)),sh('s0',c(1)),sh('l0',c(1,.6)),sh('f',c(2)))),
  B('^And this is the best choice. The red segments are much shorter.',all(hi0(['c0','s0'],c(0)),sh(['c1','s1'],c(0,.4)),sh('l1',c(0,.6))))
]);
V.doc('data',[
  {p:'Four things to keep in mind',cls:'mid'},
  {cols:[[{q:'dist',t:'the n × n table of the distances',k:'a'},{q:'centr',t:'the k indices of the centres: this is the <b>configuration</b>',k:'b'}],[{q:'neighb',t:'for each point, the list of its D closest points',k:'d'},{q:'jopt',t:'for each point, the <b>position in <code>centr</code></b> of its closest centre',k:'e'}]]},
  {cols:[[{tab:{k:'ce',cell:42,cw:58,fs:18,head:['0','1','2'],side:['centr'],data:[[3,0,8]]}}],[{tab:{k:'jo',cell:42,cw:50,fs:18,head:['0','1','2','…','i'],side:['jopt'],data:[[1,2,0,'…',2]]}}]],k:'t',tpl:'1fr 1.4fr'},
  {p:'The closest centre of point i is <code>centr[jopt[i]]</code>: <code>jopt[i]</code> is 2, <code>centr[2]</code> is 8.',k:'n'}
],[
  B('The class keeps four things. ^The distances. ^The array of the centres. ^For each point, its closest neighbours. ^And j opt: for each point, which centre it belongs to.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)),sh('e',c(3)))),
  B('^Careful with j opt, because half of the mistakes come from here. It does not contain the name of the centre, but its position in the array of the centres. ^Point i has two. So its centre is in position two: point number eight.',all(sh('t',c(0)),mk('jo:0,4','y',c(1)),mk('ce:0,2','y',c(1,1.2)),sh('n',c(1,.6))))
]);

V.section('Tasks 1 to 3');
V.doc('t1',[
  {q:'Task 1',t:'In <code>display</code>, draw the line that joins each point to its nearest centre.'},
  {code:`
         for i in range(n):
             v = centr[jopt[i]]
@a+             plt.plot([x[v], x[i]], [y[v], y[i]], '-', c="red")
`,size:18.5},
  {p:'<code>plot</code> wants the two x together, then the two y. Not one point and then the other.',k:'n'},
  {q:'Task 2',t:'In <code>init_config</code>, overwrite the <b>contents</b> of <code>self.centr</code> with k random indices, all different.',k:'q2'},
  {code:`
@b+         self.centr[:] = np.random.permutation(n)[:k]
         assert self.centr is centr
`,size:18.5,k:'c2'}
],[
  B('Task one: a line for each point. ^V is already computed: it is the centre. ^Remember the format of plot: first the two x, then the two y.',all(sh('a',c(0)),sh('n',c(1)))),
  B('^Task two: k random centres, all different. ^Shuffle all the indices, and take the first k. With randint you could get the same one twice.',all(sh(['q2','c2'],c(0)),sh('b',c(1)))),
  B('And do not forget the two dots in brackets: they write inside the existing array. Without them, the name would point to a new array, and the assertion on the next line would fail.',luce('b',.3))
]);
V.doc('t3',[
  {q:'Task 3',t:'Rewrite <code>cost</code> using <code>jopt</code>. For the full score, one line.'},
  {code:`
         c1 = 0.0
         for i in range(n):
             m = np.inf
             for j in centr:
                 if dist[i,j] < m:
                     m = dist[i,j]
             c1 += m

@a~         c = c1 ¦         c = sum(dist[i, centr[jopt[i]]] for i in range(n))
`,size:18},
  {p:'Before: n × k comparisons. After: n readings. <code>jopt</code> already knows who is closest.',k:'n'}
],[
  B('Task three. The old code looks for the nearest centre of each point, every time. ^But j opt already knows it. So: for each point, the distance from its own centre, and sum.',all(sh('a',c(0)),luce('a',c(0,.7)))),
  B('^No search any more. The old version stays for a while as a check: the assertion compares the two.',sh('n',c(0)))
]);

V.section('Task 4: the neighbours');
V.doc('t4',[
  {q:'Task 4',t:'For each point, the list of the indices of its D closest points. A point is not a neighbour of itself.'},
  {tab:{k:'t',cell:42,cw:78,fs:17,head:['0','1','2','3','4','5'],side:['dist1','argsort'],data:[['0.31','0.00','0.12','0.55','0.20','0.47'],[1,2,4,0,5,3]],hid:1,on:[0,1,2,3,4,5].map(i=>'0,'+i)}},
  {stack:[{k:'n1',rows:[{p:'<code>np.argsort</code>: not the sorted distances, but <b>who</b> is first, second, third…'}]},{k:'n2',rows:[{p:'The first one is the point itself, at distance 0: skip it. From 1 to D + 1.'}]}]},
  {code:`
@a~ neighb1 = others[:D] ¦ neighb1 = np.argsort(dist1)[1:D+1]
@b+ self.neighb = [np.argsort(dist[i,:])[1:D+1] for i in range(n)]   # all in one line
`,size:17.5}
],[
  B('Task four. Here are the distances of point one from six points. ^Argsort tells you in which order they are: first point one, then two, then four.',all(fila([0,1,2,3,4,5].map(i=>'t:1,'+i),c(0),.25),sh('n1',c(0,.6)))),
  B('^The first is always the point itself, at distance zero. ^So we start from position one, and stop at D plus one, excluded.',all(mk('t:1,0','r',c(0)),hi0('n1',c(0)),sh('n2',c(0,.3)),sh('a',c(1)),mk(['t:1,1','t:1,2','t:1,3'],'g',c(1)))),
  B('^And with a comprehension everything fits in one line.',sh('b',c(0)))
]);

V.section('Task 5: only what changes');
const Z=[[60,60],[95,130],[150,70],[230,150],[285,95],[320,160],[205,50]];
V.doc('t5a',[
  {q:'Task 5',t:'When a centre changes, <code>accept_move</code> recomputes <code>jopt</code> for every point. Update it only where needed.'},
  {cols:[[{svg:V.g('oo',V.l(150,70,100,95,RD,2)+V.l(60,60,100,95,RD,2)+V.l(95,130,100,95,RD,2)+V.l(230,150,280,130,'#8d959c',2)+V.l(285,95,280,130,'#8d959c',2)+V.l(320,160,280,130,'#8d959c',2),0)+V.g('nn',V.l(205,50,185,75,GR,2.6)+V.l(150,70,185,75,GR,2.6))+Z.map(p=>V.cir(p[0],p[1],5.5,BL)).join('')+'<g data-k="ca">'+V.cir(100,95,10,RD)+'</g>'+V.cir(280,130,10,'#8d959c')+V.g('cb',V.cir(185,75,10,GR)),vb:[360,190],w:400}],[{p:'<span class="rd">The points of the centre that leaves</span>: search again among all the centres.',cls:'l',k:'a'},{p:'<b>All the others</b>: their centre is still there. Just compare it with the new one.',cls:'l',k:'b'}]],tpl:'1.1fr 1fr'}
],[
  B('Task five is about speed. A centre leaves, a new one arrives. Whose life changes?'),
  B('^The points that belonged to the centre that leaves: they have to look for a new one, from scratch.',sh('a',c(0))),
  B('^All the others still have their centre. For them there is only one question: is the new centre closer than mine? ^If it is, change. If not, nothing.',all(sh('b',c(0)),dim('ca',.15,c(1)),sh(['cb','nn'],c(1))))
]);
V.doc('t5b',[
  {code:`
         jopt = self.jopt
         for i in range(n):
@a+             j0 = jopt[i]
@a+             d0 = dist[i, centr[j0]]
@b+             if j0 == j:
@b+                 j1 = np.argmin(dist[i, new_centr])
@d+             elif dist[i, v] < d0:
@d+                 j1 = j
@e+             else:
@e+                 j1 = j0
@f+             jopt[i] = j1
         self.centr = new_centr
`,size:18.5},
  {stack:[{k:'n1',rows:[{p:'<code>j</code>: position of the centre that changes. &nbsp; <code>v</code>: the point that takes its place.'}]},{k:'n2',rows:[{p:'<code>argmin</code> on the <b>new</b> centres gives directly the position.'}]},{k:'n3',rows:[{p:'The new centre sits in position <code>j</code>, so the answer is <code>j</code>, not <code>v</code>.'}]},{k:'n4',rows:[{p:'The check in the file, <code>np.array_equal(self.jopt, jopt_new1)</code>, can fail even if your code is right.'}]}]}
],[
  B('In code. ^For each point: which centre does it have now, and how far?',all(sh('a',c(0)),sh('n1',c(0)))),
  B('^If it is the one that is changing, search among all the new centres. Argmin gives the position, exactly what j opt wants.',all(sh('b',c(0)),hi0('n1',c(0)),sh('n2',c(0,.3)))),
  B('^Otherwise, if the new one is closer, take it: its position is j. ^Otherwise keep the old one. ^And write it down. The method that computes the change of cost already had this structure: the text of the exam said so.',all(sh('d',c(0)),hi0('n2',c(0)),sh('n3',c(0,.3)),sh('e',c(1)),sh('f',c(2)))),
  B('^One warning. The file already contains a check that compares your j opt with the old computation, and it can stop you even if your code is right. Two centres can land on the same point: then two positions are equally good, and the two methods may pick different ones. Compare the distances, or remove the check, as the official solution does.',all(hi0('n3',c(0)),sh('n4',c(0,.3))))
]);

V.section('Task 6: ten runs, one answer');
V.doc('t6',[
  {q:'Task 6',t:'Eight centres, ten runs. Find <code>beta0</code>, <code>beta1</code> and <code>anneal_steps</code> so that all the runs end at the same energy.'},
  {code:`
@a~ beta0=5.0, beta1=5.0, anneal_steps=5 ¦ beta0=5.0, beta1=50.0, anneal_steps=150
`,size:20},
  {tab:{k:'t',cell:42,cw:72,fs:15.5,side:['before','after'],data:[D.bad8.map(v=>v.toFixed(3)),D.k8['5'].map(v=>v.toFixed(3))],hid:1}},
  {p:'Ten different starts, ten times <b>4.232</b>. With <code>D=6</code> too. Set <code>debug_delta_cost=False</code>, or it is very slow.',k:'n'}
],[
  B('Task six. ^With the values in the file, beta never grows, and then it freezes all at once. Ten runs, ten different results.',all(fila(D.bad8.map((_,i)=>'t:0,'+i),c(0),.1),mk(D.bad8.map((_,i)=>'t:0,'+i),'r',c(0,1.4)))),
  B('^Let beta grow from five to fifty, in one hundred and fifty steps. ^Now all ten runs end at the same number. The script says: looks good. And it works also with six neighbours instead of five, as the text asked.',all(sh('a',c(0)),fila(D.k8['5'].map((_,i)=>'t:1,'+i),c(1),.1),mk(D.k8['5'].map((_,i)=>'t:1,'+i),'g',c(1,1.4)),sh('n',c(1,1.6))))
]);
V.doc('advD',[
  {q:'Advanced',t:'Why keep a list of neighbours, and only move a centre to a close point? What would happen with D = 1, or D = n?'},
  {cols:[[{p:'<b>D = 1</b>',cls:'mid'},{p:'A centre can only go to its nearest point. From there, very often, only back. You never explore.',k:'a'}],[{p:'<b>D around 5</b>',cls:'mid'},{p:'<span class="gr">Small moves, small changes of cost: many are accepted, and step by step you can reach any point.</span>',k:'b'}],[{p:'<b>D = n</b>',cls:'mid'},{p:'The centre jumps anywhere. A good configuration is almost always ruined: nearly every move is refused.',k:'d'}]],al:'start'}
],[
  B('The advanced question. Why move a centre only to a nearby point? ^With D equal to one, a centre goes to its nearest neighbour, and from there usually straight back: you get nowhere.',sh('a',c(0))),
  B('^At the other extreme it jumps anywhere. Once the configuration is good, a random jump almost always makes it worse, and it is refused. ^With a few neighbours the changes are small, and you still get everywhere, one step at a time.',all(sh('d',c(0)),sh('b',c(1))))
]);

V.section('Exercise 2: centres that can move');
V.doc('soft',[
  {q:'Exercise 2',t:'Now the centres are k free points of the plane. Minimize this function of their coordinates, with <code>b = 100</code>.'},
  {tex:R`f=-\frac1b\sum_{i}\log\Big[\sum_{j}e^{-b\,d_{ij}^2}\Big]`,size:30},
  {p:'one point, three centres, d² = 0.01, 0.09, 0.25',k:'x',cls:'p'},
  {tab:{k:'t',cell:40,cw:170,fs:17,side:['e<sup>−100 d²</sup>'],data:[['0.368','0.0001','0.00000000001']],hid:1},k:'tt'},
  {p:'The sum is 0.368. Take the log, change sign, divide by 100: <span class="gr">0.01</span>, the smallest d².',k:'y'},
  {p:'It is a <em>soft minimum</em>: like <code>min</code>, but smooth. So <code>minimize</code> can use it.',k:'z'}
],[
  B('Second exercise: the centres are no longer chosen among the points, they can be anywhere. And the cost is this strange function. Let us understand it before we write it.'),
  B('^Take one point and three centres. ^The exponential of minus one hundred times the squared distance: the closest one wins, the others are practically zero.',all(sh(['x','tt'],c(0)),fila(['t:0,0','t:0,1','t:0,2'],c(1),.6))),
  B('^So the sum is the first term, and the logarithm brings back its exponent: the smallest squared distance. ^It is a minimum, but without corners. And minimize needs smooth functions.',all(sh('y',c(0)),sh('z',c(1))))
]);
V.doc('t21',[
  {q:'Task 1',t:'Write <code>f(z, xp, yp)</code>. In <code>z</code> the coordinates are interleaved: x₀, y₀, x₁, y₁, …'},
  {tab:{k:'z',cell:38,cw:60,fs:16,side:['z'],data:[['x₀','y₀','x₁','y₁','x₂','y₂','…']]}},
  {code:`
@a+     xc = z[::2]
@a+     yc = z[1::2]
@b+     d = (xc - xp.reshape(n,1))**2 + (yc - yp.reshape(n,1))**2
@d+     s = np.sum(np.exp(-b * d), axis=1)
@e+     c = -np.log(s).sum() / b
`,size:18.5},
  {stack:[{k:'n1',rows:[{p:'<code>d</code> has shape (n, k): a row for each point, a column for each centre'}]},{k:'n2',rows:[{p:'<code>axis=1</code>: sum along the row, over the centres. One number per point remains.'}]}]}
],[
  B('Task one. ^First, take the coordinates apart. From zero, every two: the x. From one, every two: the y.',all(sh('a',c(0)),mk(['z:0,0','z:0,2','z:0,4'],'b',c(0,.5)),mk(['z:0,1','z:0,3','z:0,5'],'o',c(0,2.4)))),
  B('^Then the usual trick: the points become a column, the centres stay a row, and you get all the squared distances. ^Exponential, and sum along each row: over the centres.',all(sh('b',c(0)),sh('n1',c(0,.4)),sh('d',c(1)),hi0('n1',c(1)),sh('n2',c(1,.3)))),
  B('^Logarithm, sum over the points, minus sign, divide by b. If you prefer, start with two loops, one inside the other: it is allowed, and then you have something to compare with.',sh('e',c(0)))
]);
const Q=D.Q,bx2=(z,k,col,h)=>'<g data-k="'+k+'"'+(h?' data-h':'')+'>'+[0,1,2,3,4].map(j=>V.cir(px([z[2*j],z[2*j+1]]),py([z[2*j],z[2*j+1]]),9,col)).join('')+'</g>',sg=(z,k,h)=>'<g data-k="'+k+'"'+(h?' data-h':'')+'>'+Q.map(p=>{let b=0;for(let j=1;j<5;j++)if(d2(p,[z[2*j],z[2*j+1]])<d2(p,[z[2*b],z[2*b+1]]))b=j;return V.l(px(p),py(p),px([z[2*b],z[2*b+1]]),py([z[2*b],z[2*b+1]]),'#7a2f29',1.5)}).join('')+'</g>';
V.doc('t22',[
  {q:'Tasks 2, 3 and advanced',t:'A reasonable <code>z0</code>, call <code>minimize</code>, plot the centres as red circles. Then repeat from different starts, and keep the best.'},
  {cols:[[{svg:box+sg(D.z1,'g1',1)+sg(D.z,'g2',1)+Q.map(p=>V.cir(px(p),py(p),4.6,BL)).join('')+bx2(D.z1,'k1',RD,1)+bx2(D.z,'k2',RD,1),vb:[S,S],w:318}],[{code:`
@a+ bestval = np.inf
@a+ for t in range(10):
@b+     z0 = np.random.rand(2*k)
@b+     sol = minimize(lambda z: f(z, xp, yp), z0)
@a+     if sol.fun < bestval:
@a+         bestval = sol.fun
@a+         bestz = sol.x
@d+ plt.plot(bestz[::2], bestz[1::2], "o", c="red")
`,size:14.8},{stack:[{k:'l1',rows:[{p:'first try: <b>0.513</b>',cls:'mid'}]},{k:'l2',rows:[{p:'best of several tries: <span class="gr"><b>0.478</b></span>',cls:'mid'}]}]}]],tpl:'.95fr 1.3fr',gap:20}
],[
  B('Task two: ^the points are in the unit square, so ten random numbers between zero and one are a sensible start. Then minimize. ^Task three: plot the centres, with the same slices as before.',all(sh('b',c(0)),sh(['k1','g1','l1'],c(0,2.5)),sh('d',c(1)))),
  B('^And the advanced part. The problem has many local minima, so one run is a lottery. Repeat, and keep the best. ^In my twenty runs I found ten different values. The best is zero point four seven eight.',all(sh('a',c(0)),hi0(['k1','g1','l1'],c(1)),sh(['k2','g2','l2'],c(1,.4))))
]);

V.section('Theory');
V.teoria('th1','Question 1','Why is a Python list more flexible than a numpy array about types? What do you give up, and what happens in memory?',[
  'A <b>list</b> contains <b>references</b>: addresses of objects scattered in memory. Each object can be of any type.',
  'An <b>array</b> contains the <b>values themselves</b>, one next to the other, all of the same type and size.',
  'The array gives up flexibility, and gains <b>memory and speed</b>: element i is found with one multiplication, and the operations run in compiled code without checking the types.'],[
  B('Theory. Why can a list contain anything? ^Because it does not contain the objects, but their addresses. The objects are somewhere else, each of its own type and size.',all(sh('a0',c(0)),sh('ls',c(0)))),
  B('^An array contains the numbers, one after the other, all the same size. ^So it is less flexible, but to find element i it only needs a multiplication, and it never has to ask: what type are you?',all(sh('a1',c(0)),sh('ar',c(0)),sh('a2',c(1))))
],{tpl:'1.35fr 1fr',fig:{svg:V.g('ls',V.t(170,16,'list',{s:15,f:BL})+[0,1,2,3].map(i=>'<rect x="'+(60+i*56)+'" y="26" width="52" height="32" rx="5" fill="#153643" stroke="'+BL+'"/>'+V.cir(86+i*56,42,4)).join('')+V.fr(86,46,50,104,'#8d959c',{b:0,w:1.6})+V.fr(142,46,232,112,'#8d959c',{b:0,w:1.6})+V.fr(198,46,140,96,'#8d959c',{b:0,w:1.6})+V.fr(254,46,306,96,'#8d959c',{b:0,w:1.6})+[[46,122,'3'],[236,130,'"cat"'],[138,114,'2.5'],[308,114,'True']].map(q=>'<rect x="'+(q[0]-30)+'" y="'+(q[1]-17)+'" width="60" height="27" rx="6" fill="#12161a" stroke="#4a545c"/>'+V.t(q[0],q[1]+2,q[2],{s:14,m:1})).join(''))+V.g('ar',V.t(170,190,'array of float64',{s:15,f:'#ff862f'})+['3.0','1.5','2.5','0.1','7.2'].map((v,i)=>'<rect x="'+(35+i*54)+'" y="200" width="54" height="34" fill="#4a2a10" stroke="#ff862f"/>'+V.t(62+i*54,222,v,{s:14,m:1})).join('')+V.t(170,254,'8 bytes each',{s:13,f:'#8c8c8c'})),vb:[350,262],w:330}});
V.teoria('th2','Question 2','Which properties of a problem allow dynamic programming? Can two implementations return different solutions? Can one of them be sub-optimal?',[
  '<b>Optimal substructure:</b> inside an optimal solution, the parts are optimal solutions of smaller problems.',
  '<b>Overlapping subproblems:</b> the same small problems come back many times, so it is worth storing them.',
  '<b>Different solutions: yes</b>, when there are ties. The order in which you try the options decides which one you keep.',
  '<b>Sub-optimal: no.</b> The optimal cost is unique. If one costs more, that program is wrong.'],[
  B('Second question. Two properties. ^Optimal substructure: a piece of an optimal solution is itself optimal. ^And overlapping subproblems: the same small problems come back again and again.',all(sh('a0',c(0)),sh('a1',c(1)))),
  B('^Can two correct programs return different solutions? Yes, if there are ties. Think of the subset sum: ten is three plus seven, or just ten. ^But the best cost is one number. If a program returns a worse one, it has a bug.',all(sh('a2',c(0)),sh('a3',c(1))))
],{agap:14});
V.teoria('adv','Advanced','The loss f looks like the Boltzmann distribution. What is the role of b? What if b = 0.1? And with many more clusters?',[
  '<code>exp(−b d²)</code> is a Boltzmann weight: the squared distance is the cost, <b>b is the inverse temperature</b>. It says how sharply each point chooses its centre.',
  '<b>b large:</b> only the closest centre counts, f is the sum of the smallest squared distances.',
  '<b>b = 0.1:</b> all the centres count the same. They all go to the same place, the average of the points: no clusters at all.',
  '<b>More clusters:</b> the centres are closer to each other, so b must be <b>larger</b> to tell them apart.'],[
  B('The advanced question. ^That exponential is exactly the Boltzmann weight: the squared distance plays the role of the cost, and b that of beta.',sh('a0',c(0))),
  B('^With a large b, only the nearest centre counts. ^With b equal to zero point one, every centre looks the same to every point. I tried it: the five centres end up all in the same place, the average of the twenty points.',all(sh('a1',c(0)),sh('a2',c(1)))),
  B('^And with many clusters? The centres get closer to one another, the differences between distances become smaller, so b has to grow.',sh('a3',c(0)))
],{agap:12});

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'Know what is <em>inside</em> each array: a name, or a position? <code>centr[jopt[i]]</code>',cls:'mid',k:'a'},
  {p:'After a move, update only what the move touches.',cls:'mid',k:'b'},
  {p:'Many local minima? Many starts, and keep the best.',cls:'mid',k:'c'}
],[
  B('^To take away. ^Always know what an array contains: a name, or a position in another array. ^After a move, update only what it touches. ^And when there are many local minima, start many times, and keep the best.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
