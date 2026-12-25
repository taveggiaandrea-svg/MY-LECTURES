/* Computer Programming, exam of 28 August 2024, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia,moto}=V,c=(i,d)=>V.c(i,d),D=V.D.e7,R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',RD='#fc6255',OR='#ff862f',COL=['#58c4dd','#dc75cd','#ff862f'];
V.lesson({n:'cp2408',label:'Exam of 28 August 2024',title:'Exam of 28 August 2024, solved',subject:'Computer Programming',poster:['run',.97]});
/* the graph of the exam: 100 vertices on a perturbed grid (seed 1234) */
const S=350,m=18,PX=(P,n)=>p=>m+(p[0]+.35)/(n-.3)*(S-2*m),PY=(P,n)=>p=>S-m-(p[1]+.35)/(n-.3)*(S-2*m),X=PX(D.P,10),Y=PY(D.P,10),
 edg=(E,P,x,y,col,w)=>E.map(e=>V.l(x(P[e[0]]),y(P[e[0]]),x(P[e[1]]),y(P[e[1]]),col||'#6d747b',w||1.4)).join(''),
 bad=(E,C)=>E.filter(e=>C[e[0]]===C[e[1]]);

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'28 August 2024',sub:'Colouring a graph with simulated annealing, a minimum and its derivatives, two theory questions.',say:'Computer Programming. The exam of the twenty-eighth of August, twenty twenty-four, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Colour a graph.</strong> A class to complete, then annealing. 7 tasks, 2 advanced.',k:'a'}],[{q:'Exercise 2',t:'<strong>Always check your derivatives.</strong> A plot, a minimum, a numerical derivative. 4 tasks.',k:'b'}]]},
  {q:'Theory',t:'What is a view? The property of a BST.',k:'c',css:'max-width:640px'}
],[
  B('^A graph to colour, with simulated annealing. ^A function of one variable, and three derivatives, of which only one is right. ^And two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2))))
]);

V.section('Colouring: the problem');
V.doc('problem',[
  {cols:[[{svg:edg(D.E,D.P,X,Y)+'<g data-k="v0">'+edg(bad(D.E,D.start),D.P,X,Y,RD,3.6)+D.P.map((p,i)=>V.cir(X(p),Y(p),7.5,COL[D.start[i]])).join('')+'</g><g data-k="v1" data-h>'+D.P.map((p,i)=>V.cir(X(p),Y(p),7.5,COL[D.best[i]])).join('')+'</g>',vb:[S,S],w:390}],[{q:'The problem',t:'Give a colour to every vertex, so that two neighbours never have the same one. You have three colours.'},{p:'random colours: <span class="rd"><b>54</b> violations</span> out of 169 edges',cls:'l',k:'l0'},{p:'after annealing: <span class="gr"><b>0</b></span>',cls:'l',k:'l1'},{p:'3<sup>100</sup> colourings: about 5 · 10<sup>47</sup>',cls:'l',k:'l2'}]],tpl:'1.05fr 1fr'}
],[
  B('One hundred vertices, three colours, and one rule: two neighbours must not have the same colour. ^With random colours there are fifty-four violations, in red. The cost is their number.',sh('l0',c(0))),
  B('^This is a perfect solution: zero. ^And there is no hope of finding it by trying everything.',all(dim('v0',0,c(0)),V.und('v1',0,c(0)),sh('l1',c(0,.4)),sh('l2',c(1))))
]);

V.section('Tasks 1 to 3: build the graph');
V.doc('t1',[
  {q:'Task 1',t:'Check the arguments: <code>n</code> a positive integer and a perfect square, <code>c</code> an integer larger than 1 and smaller than 5.'},
  {code:`
@a+         if not (isinstance(n, int) and n > 0):
@a+             raise Exception("n must be a positive integer")
@b+         if int(np.sqrt(n))**2 != n:
@b+             raise Exception("n must be a perfect square")
@d+         if not (isinstance(c, int) and 1 < c < 5):
@d+             raise Exception("c must be 2, 3 or 4")
`,size:18},
  {p:'The square because the vertices sit on a grid with √n rows and √n columns.',k:'n'}
],[
  B('Task one: checks. ^N is a positive integer. ^N is a perfect square: take the root, cut the decimals, square it again, and see if you come back to n. ^C is an integer from two to four.',all(sh('a',c(0)),sh('b',c(1)),sh('n',c(1,.6)),sh('d',c(2)))),
  B('Read the text carefully here: smaller than five. The official solution accepts five too, and it checks the type of n twice instead of that of c. Small slips, but this is the kind of detail a test can catch.')
]);
const ex=[[0,0],[70,8],[4,72],[78,66],[148,20],[20,138]];
V.doc('t2',[
  {q:'Task 2',t:'Connect every vertex with its 3 closest ones. The edge goes in both lists; never add it twice.'},
  {code:`
         for i in range(n):
             closest = np.argsort(dist[i,:])
@a~             for j in range(n): ¦             for j in closest[1:k+1]:
                 if not (j in neighbors[i]):
@b~                     pass ¦                     neighbors[i].append(j)
                 if not (i in neighbors[j]):
@d~                     pass ¦                     neighbors[j].append(i)
`,size:18},
  {stack:[{k:'n1',rows:[{p:'<code>closest[0]</code> is i itself, at distance 0. The 3 closest are in positions 1, 2, 3.'}]},{k:'n2',rows:[{p:'j is among my 3 closest, but maybe I am not among his. That is why some vertices end up with more than 3 neighbours.'}]}]}
],[
  B('Task two: the edges. ^Argsort gives the vertices from the closest to the farthest. Skip the first one, because it is i itself, and take the next three.',all(sh('a',c(0)),luce('a',c(0,.6)),sh('n1',c(0,.6)))),
  B('^Then j becomes a neighbour of i, ^and i of j. ^The two checks are not a formality: the closest friend of my friend may be somebody else. When we come to j, i could already be in the list.',all(luce([],c(0)),sh('b',c(0)),sh('d',c(1)),hi0('n1',c(2)),sh('n2',c(2,.3))))
]);
V.doc('t34',[
  {q:'Tasks 3, 4',t:'Count the edges. Then give each vertex a random colour, without creating a new array.'},
  {code:`
     def n_edges(self):
@a~         edges = -1 ¦         edges = sum(len(neighbors[i]) for i in range(n)) // 2
         return edges

     def init_config(self):
@b~         pass ¦         colors[:] = np.random.randint(0, c, n)
`,size:18},
  {stack:[{k:'n1',rows:[{p:'Each edge is in <b>two</b> lists: divide by 2. Here: 338 / 2 = 169.'}]},{k:'n2',rows:[{p:'The test: at the start all the vertices have the same colour, so <b>every</b> edge is a violation. The cost must be 169 too.'}]},{k:'n3',rows:[{p:'<code>colors[:] = …</code> writes inside. <code>colors = …</code> would only change the local name, and nothing would happen.'}]}]}
],[
  B('Task three. ^Add up the lengths of the lists. Every edge has been counted twice, once from each side: divide by two. ^The test is clever: if everybody has the same colour, every edge is a violation, so the cost must be equal to the number of edges.',all(sh('a',c(0)),sh('n1',c(0,.5)),hi0('n1',c(1)),sh('n2',c(1,.3)))),
  B('^Task four: random colours. Once more, the two dots. Without them you create a new array, called colors, which disappears as soon as the method ends.',all(hi0('n2',c(0)),sh('b',c(0)),luce('b',c(0,.6)),sh('n3',c(0,.5))))
]);

V.section('Tasks 5 and 6');
V.doc('t5',[
  {q:'Task 5',t:'In <code>display</code>, each turn of the loop paints <b>all</b> the vertices again. Fix it with a boolean mask.'},
  {code:`
         for col in range(c):
@a~             plt.plot(x, y, 'o', c=color_list[col]) ¦             plt.plot(x[colors == col], y[colors == col], 'o', c=color_list[col])
`,size:16.5},
  {tab:{k:'t',cell:42,cw:82,fs:17,side:['colors','colors == 1','x','x[colors == 1]'],data:[[0,1,1,2,0,1],['F','T','T','F','F','T'],['0.1','0.9','2.0','3.1','4.0','5.2'],['','0.9','2.0','','','5.2']],hid:1,on:[0,1,2,3,4,5].flatMap(j=>['0,'+j,'2,'+j])}}
],[
  B('Task five: a drawing bug. In every turn of the loop all the points are painted, so at the end they all have the last colour. We need to choose.'),
  B('^Compare the array with a colour: you get an array of True and False. ^Used as an index, it keeps only the True ones. ^The same mask for x and for y.',all(fila([[0,1,2,3,4,5].map(j=>'t:1,'+j)],c(0),0),mk(['t:1,1','t:1,2','t:1,5'],'g',c(0,.4)),fila([['t:3,1','t:3,2','t:3,5']],c(1),0),sh('a',c(2))))
]);
const nb=[[60,30,1],[60,150,0],[250,40,1],[250,140,2]];
V.doc('t6',[
  {q:'Task 6',t:'<code>compute_delta_cost</code>: how many violations appear, and how many disappear, if vertex i changes colour?'},
  {cols:[[{svg:nb.map(p=>V.l(155,92,p[0],p[1],'#6d747b',2)).join('')+V.g('b0',V.l(155,92,60,30,RD,5)+V.l(155,92,250,40,RD,5))+V.g('b1',V.l(155,92,250,140,RD,5))+nb.map(p=>V.cir(p[0],p[1],15,COL[p[2]])).join('')+V.cir(155,92,20,COL[1])+V.g('nw',V.cir(155,92,20,COL[2]))+V.t(155,98,'i',{s:17,f:'#000',w:600}),vb:[310,180],w:330}],[{p:'before: <b>2</b> violations',cls:'l',k:'l0'},{p:'after: <b>1</b> violation',cls:'l',k:'l1'},{p:'Δc = 1 − 2 = <span class="gr"><b>−1</b></span>',cls:'l',k:'l2'}]],tpl:'1.2fr 1fr'},
  {code:`
         i, col = move
@a+         for j in neighbors[i]:
@b+             delta_c += (colors[j] == col)
@d+             delta_c -= (colors[j] == colors[i])
`,size:18}
],[
  B('Task six: only one vertex changes, so only its edges matter. ^Now it is pink, and it has two pink neighbours: two violations. ^If it becomes orange, one. ^The change is minus one.',all(sh(['b0','l0'],c(0)),hi0('b0',c(1)),sh(['nw','b1','l1'],c(1)),sh('l2',c(2)))),
  B('In code: ^for each neighbour, ^add one if it has the new colour, ^take away one if it has the old one. In a sum, True counts as one. And here no division by two: we look at each edge only once.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2))))
]);

V.section('Task 7: down to zero');
const tr=D.tr,P0=V.plot({W:470,H:250,x:[0,60],y:[0,56],xt:[0,20,40,60],yt:[0,20,40],xl:'annealing step (of 200)',yl:'violations',curves:[{k:'cu',d:tr.map((v,i)=>[i,v]),c:GR,w:2.6}]});
V.doc('run',[
  {q:'Task 7',t:'Choose <code>mcmc_steps</code> and <code>anneal_steps</code> so that ten different runs all find the lowest cost.'},
  {tab:{k:'t',cell:40,cw:150,fs:17,head:['mcmc_steps','anneal_steps','ten results'],data:[['10','2','from 42 to 55'],['100','200','0, ten times']],hid:1}},
  {cols:[[{svg:P0.svg,vb:P0.vb,w:480}],[{p:'100 vertices: 100 moves are about <b>one try for each vertex</b>.',cls:'l',k:'n1'},{p:'It starts at 54, and the first zero comes after 43 steps.',cls:'l',k:'n2'}]],tpl:'1.5fr 1fr'}
],[
  B('Task seven. ^With the values in the file, ten moves per temperature and two temperatures, there is no time to do anything: more than forty violations remain.',all(fila([['t:0,0','t:0,1','t:0,2']],c(0),0),mk('t:0,2','r',c(0,.4)))),
  B('^Think of the size: one hundred vertices. One hundred moves mean about one attempt for each. ^With two hundred temperatures, all ten runs reach zero. ^This is one of them: it falls quickly, then it cleans up the last few.',all(sh('n1',c(0)),fila([['t:1,0','t:1,1','t:1,2']],c(1),0),mk('t:1,2','g',c(1,.4)),traccia('cu',c(2),2.4),sh('n2',c(2,.8))))
]);

V.section('Advanced: two good questions');
V.doc('adv1',[
  {q:'Advanced 1',t:'The acceptance rate does not go to zero, not even at zero temperature. Why?'},
  {cols:[[{svg:[[50,40],[50,150],[250,95]].map(p=>V.l(150,95,p[0],p[1],'#6d747b',2.4)+V.cir(p[0],p[1],15,COL[1])).join('')+V.cir(150,95,21,COL[0])+V.g('nw',V.cir(150,95,21,COL[2])),vb:[300,190],w:310}],[{p:'All the neighbours of this vertex are pink.',cls:'l'},{p:'<span class="bl">Blue</span> or <span class="or">orange</span>: both are fine, Δc = 0.',cls:'l',k:'a'},{p:'And a move with Δc ≤ 0 is <b>always</b> accepted, even at β = ∞.',cls:'l',k:'b'},{p:'In our runs, between 7% and 18% of the moves in the last step.',cls:'l',k:'d'}]],tpl:'1fr 1.25fr'}
],[
  B('The advanced questions. Even at the end, when the temperature is zero, some moves are still accepted. How come? ^Look at this vertex. All its neighbours are pink. ^So it can be blue, or orange, and nothing changes.',all(sh('a',c(1)),V.moto(s=>{V.els('nw')[0].style.opacity=Math.sin(s*Math.PI*5)>0?1:0},c(1),5,1))),
  B('^A move that costs nothing is always accepted, at any temperature. ^These free vertices go on changing colour for ever. In our runs they are about one move in ten.',all(sh('b',c(0)),sh('d',c(1))))
]);
const KK=D.K,X2=PX(KK.P,5),Y2=PY(KK.P,5),qe=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)qe.push([KK.q[i],KK.q[j]]);
V.doc('adv2',[
  {q:'Advanced 2',t:'25 vertices, <code>sigma = 0.2</code>. Most of the time no perfect colouring is found. What is happening?'},
  {cols:[[{svg:edg(KK.E,KK.P,X2,Y2)+V.g('q',edg(qe,KK.P,X2,Y2,YE,4.5))+KK.P.map((p,i)=>'<g data-k="'+(KK.q.includes(i)?'in':'ou')+'">'+V.cir(X2(p),Y2(p),11,COL[KK.col[i]])+'</g>').join(''),vb:[S,S],w:320}],[{p:'<code>test_adv</code>: a new graph each time, without a seed; anneal; <code>display()</code>. Here the best cost is <b>1</b>.',cls:'l'},{p:'Four vertices, <b>all connected to each other</b>.',cls:'l',k:'a'},{p:'They need four different colours. We have three.',cls:'l',k:'b'},{p:'I generated 200 graphs like this: 82% contain such a group of four.',cls:'l',k:'d'},{p:'It is not the algorithm that fails: <span class="gr">the solution does not exist</span>.',cls:'l',k:'e'}]],tpl:'1fr 1.15fr'}
],[
  B('Second question. A smaller graph, a bit more irregular, and annealing always stops at one. Too fast? No. ^Look here: four vertices, all connected to each other.',all(sh('q',c(0)),dim('ou',.3,c(0)),sh('a',c(0,.4)))),
  B('^Four vertices, all neighbours, need four colours. With three, at least one edge will be wrong. ^I counted: more than eight graphs out of ten contain a group like this. ^So the algorithm is not failing. There is nothing to find.',all(sh('b',c(0)),sh('d',c(1)),sh('e',c(2))))
]);

V.section('Exercise 2: a minimum');
V.doc('g',[
  {q:'Exercise 2',t:'A function g, already written with <code>erfc</code>. You do not need to know what <code>erfc</code> is.'},
  {tex:R`g(x)=\frac a4\Big[\text{erfc}\big(-\tfrac{b\,x}{\sqrt2}\big)\Big]^2-\frac c2\,\text{erfc}\big(-\tfrac{x}{\sqrt2}\big)+d`,size:25},
  {q:'Tasks 1, 2',t:'Plot it on [−10, 10], with at least 100 points. Then find the minimum starting from the origin; print where it is and how many evaluations were needed.',k:'q'},
  {code:`
@a+ xs = np.linspace(-10, 10, 200)
@a+ plt.plot(xs, g(xs, a, b, c, d))

@b+ res = minimize(lambda x: g(x, a, b, c, d), 0.0)
@d+ print("minimum at x =", res.x)
@d+ print("function evaluations:", res.nfev)
`,size:17,k:'co'}
],[
  B('Second exercise. The function looks terrible. But it is already written in the file: the text says it clearly, you can treat it as a black box.'),
  B('^Task one: ^two hundred points from minus ten to ten, and a plot. The function works on a whole array, no loop needed.',all(sh(['q','co'],c(0)),sh('a',c(1)))),
  B('Task two. ^Minimize wants a function of x only, but g has five arguments: lambda. The starting point is zero. ^Then two prints: x for the place, and n f e v for the number of evaluations.',all(sh('b',c(0)),sh('d',c(1))))
]);
const gp=D.gx.map((x,i)=>[x,D.gy[i]]),P1=V.plot({W:560,H:300,x:[-10,10],y:[.335,.415],xt:[-10,-5,0,5,10],yt:[.34,.36,.38,.4],fy:v=>v.toFixed(2),xl:'x',yl:'g(x)',m:{l:70},curves:[{k:'cu',d:gp,c:BL,w:3}],pts:[{k:'mi',x:D.xmin,y:D.gmin,c:GR,r:7,l:'1.692',dx:36,dy:6},{k:'to',x:D.top[0],y:D.top[1],c:OR,r:6,l:'−2.04'},{k:'st',x:0,y:gp[100][1],c:'#fff',r:5,l:'start',dx:24,dy:-6}]});
V.doc('gplot',[
  {svg:P1.svg,vb:P1.vb,w:640},
  {stack:[{k:'n1',rows:[{p:'minimum at x = <b>1.692</b>, where g = 0.3445, with 20 evaluations'}]},{k:'n2',rows:[{p:'A valley on the right, a small hill on the left, and then almost flat, at 0.40.'}]}]}
],[
  B('^Here is the plot. ^Starting from zero you roll down to one point seven, in twenty evaluations.',all(traccia('cu',c(0),1.6),sh('st',c(1)),sh(['mi','n1'],c(1,.8)))),
  B('^Look at the left side too: there is a small hill, at about minus two, and beyond it the function is almost flat. Keep it in mind for the advanced task.',all(sh('to',c(0)),hi0('n1',c(0)),sh('n2',c(0,.3))))
]);

V.section('Always check your derivatives');
V.doc('t34b',[
  {q:'Task 3',t:'The numerical derivative with centred differences, <code>delta_x = 1e-5</code>. It must be a <b>closure</b> on g and on the parameters.'},
  {code:`
 delta_x = 1e-5
@a+ def dg_num(x):
@b+     return (g(x + delta_x, a, b, c, d) - g(x - delta_x, a, b, c, d)) / (2 * delta_x)
`,size:16.5},
  {p:'Only x is an argument. <code>g, a, b, c, d</code> come from outside: this is the closure.',k:'n1'},
  {p:'Mind the brackets: <code>/ 2*delta_x</code> would divide by 2 and <b>multiply</b> by delta.',k:'n2'}
],[
  B('Task three: the derivative without formulas. ^A step forward, a step back, the difference, divided by the distance between the two points.',all(sh(['a','b'],c(0)))),
  B('^It is a closure because it uses g and the four parameters without receiving them: it finds them outside. ^And do not forget the brackets at the bottom, or the result is ten billion times too small.',all(sh('n1',c(0)),sh('n2',c(1))))
]);
const F=v=>v.toFixed(5).replace('-','−');
V.doc('t4b',[
  {q:'Task 4',t:'Three candidates, only one correct. Compare them with the numerical derivative in a few points.'},
  {tab:{k:'t',cell:44,cw:128,fs:18,head:['dg_num','dg1','dg2','dg3'],side:D.T.map(r=>'x = '+String(r[0]).replace('-','−')),data:D.T.map(r=>r.slice(1).map(F)),hid:1}},
  {p:'<span class="gr"><b>dg2</b></span> is the right one: it agrees everywhere.',k:'n',cls:'mid'},
  {p:'<code>dg2(x) = 2*a*b * f(b*x)*gauss(b*x) - c*gauss(x)</code>',k:'m'},
  {p:'dg1 has forgotten the <b>b</b> of the chain rule, and has the wrong sign.',k:'o'}
],[
  B('Task four. An expert gives us three formulas, and two are wrong. ^Take a point, compute all of them. ^The second one agrees. ^And in the other points too: the first and the third do not.',all(fila([['t:1,0','t:1,1','t:1,2','t:1,3']],c(0),0),mk(['t:1,0','t:1,2'],'g',c(1)),fila([['t:0,0','t:0,1','t:0,2','t:0,3'],['t:2,0','t:2,1','t:2,2','t:2,3']],c(2),.4),mk(['t:0,0','t:0,2','t:2,0','t:2,2'],'g',c(2,.8)),mk(['t:0,1','t:0,3','t:1,1','t:1,3','t:2,1','t:2,3'],'r',c(2,1.2)))),
  B('^So the answer is dg two. ^You could also see it by hand: the derivative of f of b x brings out a factor b, by the chain rule. The first candidate has lost it.',all(sh('n',c(0)),sh(['m','o'],c(1)))),
  B('Use more than one point. In a single point a wrong formula can be close to the right one by chance.')
]);
V.doc('thr',[
  {q:'Advanced',t:'For which starting points does <code>minimize</code> miss the global minimum?'},
  {svg:V.plot({W:560,H:270,x:[-10,10],y:[.335,.415],xt:[-10,-5,-2,0,5,10],yt:[.34,.36,.38,.4],fy:v=>v.toFixed(2),xl:'starting point x₀',yl:'g(x)',m:{l:70},curves:[{k:'cl',d:gp.filter(p=>p[0]<=-2),c:RD,w:3.4},{k:'cr',d:gp.filter(p=>p[0]>=-2.05),c:GR,w:3.4}]}).svg,vb:[560,270],w:620},
  {code:`
@a+ x_glob = res.x[0]
@a+ x0 = -5.0
@a+ while abs(minimize(lambda x: g(x, a, b, c, d), x0).x[0] - x_glob) > 1e-2:
@a+     x0 += 0.01
`,size:15.5},
  {p:'It stops at <b>x₀ = −2.03</b>: exactly the top of the hill.',k:'n'}
],[
  B('Last one: from where do you miss the minimum? ^If you start on the right of the hill, you slide into the valley. ^If you start on the left, you slide away, towards minus infinity.',all(sh('cr',c(0)),sh('cl',c(1)))),
  B('^You can look for the border by trying many starting points: it is minus two point zero three. ^The top of the hill, as the plot suggested. The plot costs one line, and it answers half of the questions.',all(sh('a',c(0)),sh('n',c(1))))
]);

V.section('Theory');
V.teoria('th1','Question 1','What is a <em>view</em> of a numpy array, and why is it useful? If y is a view of x, how do you check it? What happens to x if you change y?',[
  'An array with <b>no data of its own</b>: it looks at the memory of another array, with its own start, shape and strides.',
  'Useful because nothing is copied: it saves <b>time and memory</b>. Every slice is a view.',
  'Check: <code>y.base is x</code>, or <code>np.shares_memory(x, y)</code>.',
  'If you change an element of y, <b>x changes too</b>: it is the same memory.'],[
  B('Theory. ^A view is an array that does not own its data. It is another way of looking at the same memory. For example x, from one, every two.',all(sh('a0',c(0)),sh('vw',c(0,1.5)))),
  B('^Why is it useful? Because nothing is copied. ^You recognize it from its base. ^And be careful: if I write ninety-nine in the first place of y, x changes too.',all(sh('a1',c(0)),sh('a2',c(1)),sh('a3',c(2)),testo('mm:0,1','99',c(2,1.6)),mk('mm:0,1','r',c(2,1.6))))
],{agap:10,tpl:'1.55fr 1fr',fig:{rows:[{p:'x = np.arange(6)'},{tab:{k:'mm',cell:42,cw:44,fs:17,data:[[0,1,2,3,4,5]]}},{svg:V.g('vw',[1,3,5].map((j,i)=>V.fr(66+i*96+8,72,46+j*48-20,12,YE,{b:0,w:2.2})).join('')+[0,1,2].map(i=>'<rect x="'+(50+i*96)+'" y="74" width="46" height="34" rx="7" fill="none" stroke="'+YE+'" stroke-width="2" stroke-dasharray="5 4"/>'+V.t(73+i*96,97,'y['+i+']',{s:14,m:1})).join('')),vb:[310,116],w:300},{p:'y = x[1::2]'}],gap:8}});
const nd=(x,y,k)=>'<g data-k="n'+k+'"><circle data-k="q'+k+'" cx="'+x+'" cy="'+y+'" r="21" fill="#12161a" stroke="#7d838c" stroke-width="2.4"/>'+V.t(x,y+6,k,{s:16})+'</g>';
V.teoria('th2','Question 2','What is the defining property of a BST? How do you add a new node?',[
  'For <b>every</b> node: all the keys in its left subtree are smaller, all those in its right subtree are larger.',
  'To insert: go down from the root, comparing. Smaller to the left, larger to the right, until you find an empty place.',
  'The new node goes there, as a <b>leaf</b>: child of the last node visited. Set both references, down and up.',
  'If the tree was empty, the new node is the root.'],[
  B('Second question. ^The property: for every node, everything on its left is smaller, everything on its right is larger. All of the subtree, not just the child.',sh('a0',c(0))),
  B('^To insert seven: seven is less than eight, left. More than three, right. More than six, right: and there is nobody. ^So seven goes there, as a child of six.',{run:all(sh('a1',c(0)),V.att('q8','stroke',YE,c(0,1.6)),V.att('q3','stroke',YE,c(0,3.4)),V.att('q6','stroke',YE,c(0,5.2)),sh('nw',c(1)),sh('a2',c(1)))}),
  B('^And remember the special case: an empty tree.',sh('a3',c(0)))
],{tpl:'1.6fr 1fr',agap:10,fig:{svg:V.l(170,36,90,104)+V.l(170,36,250,104)+V.l(90,104,48,172)+V.l(90,104,132,172)+V.l(250,104,292,172)+V.g('nw',V.l(132,172,168,240,GR,2.4)+V.cir(168,240,21,'#23401d',' stroke="'+GR+'" stroke-width="2.6"')+V.t(168,246,7,{s:16}))+nd(170,36,8)+nd(90,104,3)+nd(250,104,10)+nd(48,172,1)+nd(132,172,6)+nd(292,172,14),vb:[340,270],w:290}});

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'<code>colors[:] = …</code> changes the object. <code>colors = …</code> changes only a name.',cls:'mid',k:'a'},
  {p:'Cost not zero? Ask first whether zero is <em>possible</em>.',cls:'mid',k:'b'},
  {p:'A numerical derivative is three lines, and it catches every wrong formula.',cls:'mid',k:'c'}
],[
  B('^To take away. ^With the two dots you change the object, without them only a name. ^If the cost does not reach zero, ask yourself whether zero is possible. ^And before you trust a derivative, compare it with the numerical one.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
