/* Computer Programming, exam of 28 August 2023, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia,moto}=V,c=(i,d)=>V.c(i,d),D=V.D.e3,R=String.raw,BL='#58c4dd',RD='#fc6255',GR='#83c167',YE='#ffff00';
V.lesson({n:'cp2308',label:'Exam of 28 August 2023',title:'Exam of 28 August 2023, solved',subject:'Computer Programming',poster:['anneal',.97]});
/* the thirty pairs of the exam (seed 112) in a square of side S */
const S=330,px=p=>8+p[0]*(S-16),py=p=>S-8-p[1]*(S-16),segs=(nb,k,col,w)=>'<g data-k="'+k+'">'+nb.map((j,i)=>'<line data-s="'+i+'" x1="'+px(D.A[i]).toFixed(1)+'" y1="'+py(D.A[i]).toFixed(1)+'" x2="'+px(D.B[j]).toFixed(1)+'" y2="'+py(D.B[j]).toFixed(1)+'" stroke="'+(col||'#8d959c')+'" stroke-width="'+(w||1.8)+'"/>').join('')+'</g>',
 dots=()=>'<rect x="0" y="0" width="'+S+'" height="'+S+'" rx="8" fill="none" stroke="#2c343b"/>'+D.A.map(p=>V.cir(px(p),py(p),5,BL)).join('')+D.B.map(p=>V.cir(px(p),py(p),5,RD)).join('');

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'28 August 2023',sub:'Pairing two groups of points with simulated annealing, a polynomial to fit, two theory questions.',say:'Computer Programming. The exam of the twenty-eighth of August, twenty twenty-three, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Bipartite matching.</strong> A class to complete, then simulated annealing and greedy. 9 tasks.',k:'a'}],[{q:'Exercise 2',t:'<strong>Fit a polynomial.</strong> 3 tasks with minimize.',k:'b'}]]},
  {q:'Theory',t:'Is a key in a BST? The gradient at a minimum.',k:'c',css:'max-width:640px'}
],[
  B('Three parts again. ^The first exercise is simulated annealing: you do not write the algorithm, you complete the class that describes the problem. ^The second is a polynomial to fit. ^Then the two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2))))
]);

V.section('The problem');
V.doc('problem',[
  {cols:[[{svg:dots()+segs(D.start,'s0')+'<g data-k="s1" data-h>'+segs(D.nopt,'s1b',GR,2.4)+'</g>'+dots(),vb:[S,S],w:350}],[{q:'The problem',t:'30 points in group A, 30 in group B. Give each A a different partner in B, so that the total length is as small as possible.'},{p:'random pairs: total length <b>15.58</b>',cls:'l',k:'l0'},{p:'the best pairs: <span class="gr"><b>7.59</b></span>',cls:'l',k:'l1'},{p:'30! ways to pair them: about 2.7 · 10³²',cls:'l',k:'l2'}]],tpl:'1fr 1.25fr'}
],[
  B('Thirty blue points, group A. Thirty red points, group B. Each blue point needs its own red partner, and we want the total length of the segments to be small. ^A random pairing is a mess: fifteen point six.',sh('l0',c(0))),
  B('^This is the best one: seven point six. ^And you cannot find it by trying them all: the possible pairings are thirty factorial.',all(dim('s0',0,c(0),.6),V.und('s1',0,c(0),.9),sh('l1',c(0,.3)),sh('l2',c(1))))
]);
const cx=i=>70+i*90;
V.doc('repr',[
  {p:'One array says everything: <code>neighb[i]</code> is the partner of point <code>i</code>',cls:'mid'},
  {cols:[[{tab:{k:'t',cell:52,cw:64,fs:21,head:['A: 0','A: 1','A: 2'],side:['neighb'],data:[[2,0,1]]}}],[{svg:V.g('q',V.l(60,40,250,180,'#8d959c',2.5)+V.l(60,110,250,40,'#8d959c',2.5)+V.l(60,180,250,110,'#8d959c',2.5),0)+V.g('z',V.l(60,40,250,40,YE,3)+V.l(60,110,250,180,YE,3))+[0,1,2].map(i=>V.cir(60,40+70*i,9,BL)+V.t(34,46+70*i,i,{s:18})+V.cir(250,40+70*i,9,RD)+V.t(276,46+70*i,i,{s:18})).join('')+'<g data-k="bar" data-h>'+V.l(60,40,250,180,'#000',3)+V.l(60,110,250,40,'#000',3)+'</g>',vb:[310,220],w:300}]]},
  {code:`
 # the move: swap the partners of j1 and j2
 neighb[j1], neighb[j2] = neighb[j2], neighb[j1]
`,size:18,k:'mv'},
  {p:'After a swap every B still has exactly one A: we only ever visit <b>perfect matchings</b>.',k:'n'}
],[
  B('How do we write a pairing? With one array. Point zero of A goes with two, point one with zero, point two with one. Every index appears once: it is a permutation.'),
  B('^The move: choose two points of A, and exchange their partners. ^Two segments disappear, two new ones appear. And no red point is ever left alone, or taken twice.',all(sh('mv',c(0)),dim('q',0,c(1),.01),V.und('bar',0,c(1),.01),V.onceC(c(1),()=>{const g=V.els('q')[0];g.children[0].style.opacity=0;g.children[1].style.opacity=0;g.style.opacity=1;V.els('bar')[0].style.opacity=0}),sh('z',c(1,.2)),testo('t:0,0','0',c(1,.2)),testo('t:0,1','2',c(1,.2)),mk(['t:0,0','t:0,1'],'y',c(1,.2)),sh('n',c(1,1.4))))
]);

V.section('Tasks 1 to 4: build the problem');
V.doc('t12',[
  {q:'Tasks 1, 2',t:'Check that <code>n</code> is a positive integer, or raise an exception with a clear message. Then draw the coordinates.'},
  {code:`
     def __init__(self, n, seed=None):
@a+         if not (isinstance(n, int) and n > 0):
@b+             raise Exception("n must be a positive integer")
         ...
@x~         Ax = 0. ¦         Ax = np.random.rand(n)
@x~         Ay = 0. ¦         Ay = np.random.rand(n)
@x~         Bx = 0. ¦         Bx = np.random.rand(n)
@x~         By = 0. ¦         By = np.random.rand(n)
`,size:18},
  {stack:[{k:'n1',rows:[{p:'First the type, then the sign: if <code>n</code> is a string, <code>n &gt; 0</code> would crash. With <code>and</code>, Python stops at the first False.'}]},{k:'n2',rows:[{p:'<code>np.random.rand(n)</code>: n numbers, uniform between 0 (included) and 1 (excluded).'}]}]}
],[
  B('Task one: check the argument. ^It must be an integer, and positive. ^If not, raise an exception with a message that a person can understand. ^The order matters: first the type, then the sign.',all(sh('a',c(0)),sh('b',c(1)),sh('n1',c(2)))),
  B('^Task two: the coordinates. Rand gives uniform numbers from zero to one, one excluded: exactly the square of the text.',all(sh('x',c(0)),hi0('n1',c(0)),sh('n2',c(0,.3))))
]);
V.doc('t3',[
  {q:'Task 3',t:'Precompute the matrix <code>dist</code>: row = point of A, column = point of B. First with loops, then in one line with broadcasting.'},
  {code:`
@a+ dist = np.zeros((n, n), dtype=float)
@b+ for i in range(n):
@b+     for j in range(n):
@b+         dist[i, j] = np.sqrt((Ax[i] - Bx[j])**2 + (Ay[i] - By[j])**2)

@d+ dist = np.sqrt((Ax.reshape(n,1) - Bx)**2 + (Ay.reshape(n,1) - By)**2)
`,size:17},
  {cols:[[{svg:V.g('m1','<rect x="20" y="16" width="34" height="96" fill="#153643" stroke="'+BL+'" stroke-width="2"/>'+V.t(37,70,'Ax',{s:15})+V.t(37,132,'(n, 1)',{s:13,f:'#8c8c8c'})+V.t(78,70,'−',{s:24})+'<rect x="102" y="48" width="96" height="32" fill="#46201c" stroke="'+RD+'" stroke-width="2"/>'+V.t(150,69,'Bx',{s:15})+V.t(150,132,'(n,)',{s:13,f:'#8c8c8c'}))+V.g('m2',V.t(226,70,'=',{s:24})+'<rect x="254" y="16" width="96" height="96" fill="#1a2329" stroke="#fff" stroke-width="2"/>'+V.t(302,69,'dist',{s:15})+V.t(302,132,'(n, n)',{s:13,f:'#8c8c8c'})),vb:[370,142],w:370}],[{p:'The <b>column</b> decides which index is the row: A must be the one that is reshaped.',cls:'l',k:'n1'},{p:'<span class="or">Watch out:</span> the solution file reshapes B. It gives the transposed matrix, and then <code>dist[i, neighb[i]]</code> reads the wrong distance.',cls:'l',k:'n2'}]],tpl:'1fr 1.1fr'}
],[
  B('Task three: all the distances, once and for all. ^A matrix of zeros, floating point. ^Then two loops: i is a point of A, j a point of B.',all(sh('a',c(0)),sh('b',c(1)))),
  B('Now in one line. ^Make A a column, leave B as a row: ^their difference is a whole table, every A against every B. ^Square, add, and take the root.',all(sh('m1',c(0)),sh('m2',c(1)),sh('d',c(2)))),
  B('^Which one becomes the column? The one that must label the rows: A. ^Here the official solution has a slip: it reshapes B, and gets the transposed table. Nothing crashes, but the total length is then the one of another pairing. That is why you keep the loops, and compare.',all(sh('n1',c(0)),sh('n2',c(1))))
]);
V.doc('t4',[
  {q:'Task 4',t:'Start from a random permutation of 0, 1, …, n−1: fix <code>init_config</code>, then call it in <code>__init__</code>.'},
  {code:`
     def init_config(self):
         n = self.n
@a~         neighb = np.arange(n) ¦         neighb = np.random.permutation(n)
@b=         self.neighb[:] = neighb

     # at the end of __init__
@d+         self.init_config()
`,size:18.5},
  {p:'<code>[:]</code> writes <b>inside</b> the array that already exists. No new array.',k:'n'}
],[
  B('Task four. ^A random permutation is one function of numpy. ^The two dots in square brackets write inside the array that already exists. ^And the constructor calls this method, so every new problem starts shuffled.',all(sh('a',c(0)),luce('b',c(1)),sh('n',c(1)),sh('d',c(2)),luce('d',c(2,.6))))
]);

V.section('Tasks 5 and 6: look at it, measure it');
V.doc('t5',[
  {q:'Task 5',t:'<code>display</code> should connect each point of A with its partner. It does something else. Find the bug.'},
  {code:`
         for i in range(n):
             start_x, start_y = Ax[i], Ay[i]
@a~             end_x, end_y = Bx[i], By[i] ¦             end_x, end_y = Bx[neighb[i]], By[neighb[i]]
             plt.plot([start_x, end_x], [start_y, end_y], '-', c="black")
`,size:17},
  {q:'Task 6',t:'<code>cost</code>: the total length, using the distances already stored.',k:'q6'},
  {code:`
@b+         for i in range(n):
@b+             c1 += dist[i, neighb[i]]
@d+         c = np.sum(dist[np.arange(n), neighb])     # advanced: in one line
`,size:17,k:'c6'}
],[
  B('Task five is a bug to find. The plot connects point i of A with point i of B. ^But the partner is neighb of i. The clue is in a comment of the test file: if you shuffle and plot again, the picture does not change.',all(sh('a',c(0)),luce('a',c(0,.7)))),
  B('^Task six: the cost. ^One loop: row i, column neighb of i. ^The advanced version does it in one line: two arrays of indices, taken in pairs. Row zero with its column, row one with its column, and so on.',all(sh(['q6','c6'],c(0)),luce([],c(0)),sh('b',c(1)),sh('d',c(2)),luce('d',c(2,.7))))
]);

V.section('Tasks 7 and 8: the move, and its cost');
V.doc('t7',[
  {q:'Task 7',t:'<code>j1</code> and <code>j2</code> must be different, and still uniformly random.'},
  {code:`
         j1 = np.random.randint(n)
@a~         j2 = np.random.randint(n) ¦         j2 = (j1 + np.random.randint(1, n)) % n
`,size:19},
  {svg:[0,1,2,3,4,5,6,7].map(i=>{const a=-Math.PI/2+i*Math.PI/4,x=160+92*Math.cos(a),y=118+92*Math.sin(a);return '<g data-k="p'+i+'">'+V.cir(x,y,19,'#12161a',' stroke="#7d838c" stroke-width="2"')+V.t(x,y+6,i,{s:16})+'</g>'}).join('')+V.g('r1','<circle cx="'+(160+92*Math.cos(0))+'" cy="'+(118+92*Math.sin(0))+'" r="22" fill="none" stroke="'+YE+'" stroke-width="3.5"/>')+V.g('r2','<circle cx="'+(160+92*Math.cos(-3*Math.PI/4))+'" cy="'+(118+92*Math.sin(-3*Math.PI/4))+'" r="22" fill="none" stroke="'+GR+'" stroke-width="3.5"/>')+'<path data-k="arc" data-h d="M'+(160+58)+' 118A58 58 0 1 1 '+(160+58*Math.cos(-3*Math.PI/4)).toFixed(1)+' '+(118+58*Math.sin(-3*Math.PI/4)).toFixed(1)+'" fill="none" stroke="#c9c9c9" stroke-width="2.5"/>'+V.g('lab',V.t(160,124,'+5',{s:19,f:'#c9c9c9'})),vb:[320,236],w:290},
  {p:'n = 8, j1 = 2, jump 5: (2 + 5) % 8 = 7. The jump goes from 1 to n−1: it never comes back to j1.',k:'n'}
],[
  B('Task seven. Two random points could be the same one, and the swap would do nothing. ^The elegant way: put the points on a circle. Start from j one, and jump forward by at least one, and at most n minus one.',all(sh('a',c(0)),luce('a',c(0,.7)))),
  B('^From two, ^jump five: ^seven. You can never land where you started, and all the others are equally likely. A while loop that draws again when the two are equal is fine too.',all(sh('r1',c(0)),traccia('arc',c(1),1),sh('lab',c(1)),sh('r2',c(2)),sh('n',c(2,.4))))
]);
V.doc('t8',[
  {q:'Task 8',t:'<code>compute_delta_cost</code>: the change of cost of a swap, without computing the whole cost again.'},
  {cols:[[{svg:V.g('o1',V.l(50,50,290,150,'#fc6255',3)+V.l(50,150,290,50,'#fc6255',3))+V.g('w1',V.l(50,50,290,50,GR,3.4)+V.l(50,150,290,150,GR,3.4))+V.cir(50,50,10,BL)+V.cir(50,150,10,BL)+V.cir(290,50,10,RD)+V.cir(290,150,10,RD)+V.t(50,30,'j1',{s:17})+V.t(50,184,'j2',{s:17})+V.t(290,30,'neighb[j2]',{s:15})+V.t(290,184,'neighb[j1]',{s:15}),vb:[350,200],w:330}],[{p:'<span class="rd">two segments leave</span>',cls:'l',k:'a1'},{p:'<span class="gr">two segments arrive</span>',cls:'l',k:'a2'},{p:'The other 28 do not move.',cls:'l',k:'a3'}]],tpl:'1fr .8fr'},
  {code:`
@b+         delta_c += dist[j1, neighb[j2]] + dist[j2, neighb[j1]]
@d+         delta_c -= dist[j1, neighb[j1]] + dist[j2, neighb[j2]]
`,size:18}
],[
  B('Task eight, the one that makes the program fast. A move changes only two pairs. ^These two segments leave, ^these two arrive. ^All the others stay where they are.',all(sh(['o1','a1'],c(0)),dim('o1',.35,c(1)),sh(['w1','a2'],c(1)),sh('a3',c(2)))),
  B('So the change of cost is ^plus the new ones, ^minus the old ones. Four numbers from the table, whatever n is. The slow version, already in the file, computes the whole cost twice: use it to check yours, then comment it out.',all(sh('b',c(0)),luce('b',c(0,.5)),sh('d',c(1)),luce('d',c(1,.5))))
]);

V.section('Task 9: turn the knobs');
V.doc('t9',[
  {q:'Task 9',t:'Choose the parameters of <code>simann</code> so that five runs from different starts reach the same minimum. Then tune <code>greedy</code>.'},
  {tab:{k:'t',cell:44,cw:92,fs:17,head:['mcmc_steps','anneal_steps','β₀ → β₁','five results'],data:[['100','5','1 → 10','8.52 … 8.83'],['400','100','0.5 → 200','7.593 … 7.595'],['2000','100','1 → 100','7.593, all five']],hid:1},css:'--cw:150px'},
  {stack:[{k:'n1',rows:[{p:'the values in the file: five different results, all bad'}]},{k:'n2',rows:[{p:'the values of the solution file: the best in three runs out of five, the others very close'}]},{k:'n3',rows:[{p:'<span class="gr">more steps at each temperature: the best one, every time</span>'}]}]}
],[
  B('Now the parameters. ^With the values in the file, five runs give five different results, and none is good: too few steps, and it freezes too suddenly.',all(fila([['t:0,0','t:0,1','t:0,2','t:0,3']],c(0),0),mk('t:0,3','r',c(0,.4)),sh('n1',c(0,.4)))),
  B('^These are the values of the solution file: a hundred temperatures, and much colder at the end. The results are equal up to a few thousandths. ^With more steps at each temperature, all five runs end at the same number.',all(fila([['t:1,0','t:1,1','t:1,2','t:1,3']],c(0),0),mk('t:1,3','o',c(0,.4)),hi0('n1',c(0)),sh('n2',c(0,.4)),fila([['t:2,0','t:2,1','t:2,2','t:2,3']],c(1),0),mk('t:2,3','g',c(1,.4)),hi0('n2',c(1)),sh('n3',c(1,.4)))),
  B('And it really is the minimum: I checked with an exact algorithm. Five equal results are a good sign, not a proof.')
]);
/* the film of one run: 11 snapshots */
const F=D.film,upd=k=>{const g=V.els('sg')[0];F[k][2].forEach((j,i)=>{const l=g.children[i];l.setAttribute('x2',px(D.B[j]).toFixed(1));l.setAttribute('y2',py(D.B[j]).toFixed(1))});V.els('cv')[0].textContent=F[k][1].toFixed(2);V.els('bv')[0].textContent=F[k][0]==null?(k?'∞':'start'):F[k][0]};
V.doc('anneal',[
  {cols:[[{svg:segs(D.start,'sg','#83c167',2.1)+dots()+'',vb:[S,S],w:380}],[{p:'total length',cls:'kick'},{svg:'<text data-k="cv" x="100" y="46" font-size="46" text-anchor="middle" style="fill:#fff" font-weight="300">15.58</text>',vb:[200,60],w:200},{p:'<span style="text-transform:none">β</span>, the inverse of the temperature',cls:'kick'},{svg:'<text data-k="bv" x="100" y="34" font-size="32" text-anchor="middle" style="fill:#ff862f">start</text>',vb:[200,46],w:200},{stack:[{k:'m1',rows:[{p:'hot: also bad swaps are accepted'}]},{k:'m2',rows:[{p:'colder: only small losses'}]},{k:'m3',rows:[{p:'cold: only improvements'}]}]}]],tpl:'1.15fr 1fr'}
],[
  B('Watch one run. ^At the beginning it is hot: many bad swaps are accepted, and the picture is a mess. ^Then beta grows, and long segments become too expensive.',{run:all(moto(s=>upd(Math.round(s*2)),c(0),3,1),sh('m1',c(0)),moto(s=>upd(2+Math.round(s*2)),c(1),2.4,1),hi0('m1',c(1)),sh('m2',c(1,.3)))}),
  B('^At the end only improvements pass. ^Seven point five nine.',{run:all(moto(s=>upd(4+Math.round(s*(F.length-5))),c(0),3.4,1),hi0('m2',c(0)),sh('m3',c(0,.3))),min:7})
]);
V.doc('greedy',[
  {p:'And the greedy? Ten starts, 10,000 swaps each',cls:'mid'},
  {tab:{k:'g',cell:42,cw:78,fs:17,data:[D.greedy.map(v=>v.toFixed(3))],hid:1}},
  {p:'Two starts out of ten find the best: 7.593. A single start would probably have missed it.',k:'n'},
  {q:'Advanced',t:'With few pairs, which one is quicker? And when n grows?',k:'q'},
  {p:'<b>Few pairs:</b> greedy, repeated a few times. <b>Many pairs:</b> the local minima multiply, and almost every start of greedy gets stuck in one. Annealing can climb out, if you cool slowly enough.',k:'r'}
],[
  B('Greedy only accepts improvements. ^From ten different starts it stops in several different places. Two of them are the best one. ^So repeat it many times, and keep the lowest.',all(fila(D.greedy.map((_,i)=>'g:0,'+i),c(0),.12),mk(D.greedy.map((v,i)=>v<7.5929?'g:0,'+i:null).filter(Boolean),'g',c(0,2)),sh('n',c(1)))),
  B('^Who wins? ^With a handful of pairs, greedy: it is quick, and one of the starts gets there. When n grows, the local minima multiply, and you need something that can climb out of them.',all(sh('q',c(0)),sh('r',c(1))))
]);

V.section('Exercise 2: fit a polynomial');
V.doc('poly',[
  {q:'Exercise 2',t:'50 points come from a polynomial of degree 4 with unknown coefficients, plus noise. Find the coefficients.'},
  {tex:R`f(x)=⟦a|c_0⟧+⟦b|c_1x⟧+⟦c|c_2x^2+\dots+c_kx^k⟧=⟦d|\sum_{i=0}^{k} c_i\,x^i⟧`,size:26},
  {q:'Task 1',t:'Complete <code>pol_function(coeff, x)</code>.',k:'q'},
  {code:`
     f = 0.0
@x+     for i in range(len(coeff)):
@y+         f += coeff[i] * x**i
     return f
`,size:18,k:'co'},
  {p:'Degree k means <b>k + 1</b> coefficients. And x can be a whole array: the loop is over the powers, not over the points.',k:'n'}
],[
  B('Second exercise. ^A polynomial: ^a constant, ^a term in x, and so on up to the fourth power.',all(sh('a',c(1)),sh('b',c(2)),sh(['c','d'],c(2,.6)))),
  B('^Task one: ^a loop over the powers. ^The array has five coefficients, for degree four. And notice that x can be an entire array of points: numpy computes them all together.',all(sh(['q','co'],c(0)),fila(['x','y'],c(1),.5),sh('n',c(2))))
]);
V.doc('mse',[
  {q:'Tasks 2, 3',t:'The mean squared error between the points and the polynomial; then <code>minimize</code>.'},
  {code:`
 def mean_squared_error(xs, ys, coeff):
@a+     yh = pol_function(coeff, xs)
@b+     return ((yh - ys)**2).sum() / len(xs)

@d+ init_coeff = np.zeros(k+1)
@e+ sol = minimize(lambda coeff: mean_squared_error(xs, ys, coeff), init_coeff)
@f+ sol_coeff = sol.x
`,size:17.5},
  {stack:[{k:'n1',rows:[{p:'predictions, differences, squares, average'}]},{k:'n2',rows:[{p:'<span class="or">Careful:</span> <code>coeff</code> is the <b>last</b> argument. The lambda puts it in the right place.'}]}]}
],[
  B('Task two: the mean squared error. ^The predictions, all at once. ^The differences, squared, summed, divided by the number of points.',all(sh('a',c(0)),sh('b',c(1)),sh('n1',c(1)))),
  B('Task three. ^Start from zeros: k plus one of them, and floats, not integers. ^Then minimize. In this function the coefficients are the last argument, not the first. The lambda takes care of that. ^And the answer is in sol dot x.',all(sh('d',c(0)),hi0('n1',c(0)),sh('e',c(1)),sh('n2',c(1,.6)),sh('f',c(2))))
]);
const pf=(q,x)=>q.reduce((t,a,i)=>t+a*x**i,0),g2=[...Array(81).keys()].map(i=>-2+i*.05),P0=V.plot({W:470,H:320,x:[-2.1,2.1],y:[-3,13],xt:[-2,-1,0,1,2],yt:[0,5,10],xl:'x',yl:'y',curves:[{k:'g1',d:g2.map(x=>[x,pf(D.true,x)]),c:RD,dash:'7 6'},{k:'g2',d:g2.map(x=>[x,pf(D.sol,x)]),c:BL,w:3}],pts:D.px.map((x,i)=>({k:'o',x,y:D.py[i],r:4,c:'#e8e8e8'}))});
V.doc('polyres',[
  {cols:[[{svg:P0.svg,vb:P0.vb,w:600}],[{p:'<span class="rd">true polynomial</span>',cls:'l',k:'l1'},{p:'<span class="bl">fitted polynomial</span>',cls:'l',k:'l2'},{p:'error of the fit: <b>1.082</b><br>error of the true one: <b>1.095</b>',cls:'l',k:'l3'},{p:'The noise has variance 1: an error near 1 is all you can ask for.',cls:'l',k:'l4'}]],tpl:'1.6fr 1fr'}
],[
  B('^The fifty points. ^In red, dashed, the true curve. ^In blue, the one we found: almost the same.',all(sh('o',c(0)),V.und(['g1'],0,c(1)),sh('l1',c(1)),traccia('g2',c(2),1.4),sh('l2',c(2)))),
  B('^A curious detail: our error is even a bit smaller than that of the true polynomial. It is normal. The fit adapts to these fifty points, noise included. ^And the noise has variance one, so one is about the best you can get.',all(sh('l3',c(0)),sh('l4',c(1))))
]);

V.section('Theory');
const nd=(x,y,k,f)=>'<g data-k="n'+k+'"><circle data-k="q'+k+'" cx="'+x+'" cy="'+y+'" r="21" fill="#12161a" stroke="'+(f||'#7d838c')+'" stroke-width="2.4"/>'+V.t(x,y+6,k,{s:16})+'</g>';
V.teoria('th1','Question 1','In a BST, is it automatic to know if a key is already present? If not, how do you check? Which attributes of the nodes do you use?',[
  '<b>No.</b> The tree does not know its keys: you have to search.',
  'From the root, compare: smaller goes to <code>left</code>, larger goes to <code>right</code>. Stop when you find it, or when you arrive at <code>None</code>: it is not there.',
  'You use <code>key</code> to decide, <code>left</code> and <code>right</code> to go down. <code>parent</code> is only needed to go back up.',
  'The cost is at most the depth: about log n if the tree is balanced.'],[
  B('Theory. Is it automatic to know if a key is in the tree? ^No, you have to look for it.',sh('a0',c(0))),
  B('^Say we look for six. Six is less than eight: go left. More than three: go right. ^Found. ^If we had looked for seven, we would arrive at an empty place: it is not there.',{run:all(sh('a1',c(0)),V.att('q8','stroke',YE,c(0,1.2)),V.att('q3','stroke',YE,c(0,3)),V.att('q6','stroke',GR,c(1)),sh('none',c(2)))}),
  B('^You use the key to decide, left and right to move. ^And you only visit one node for each level.',all(sh('a2',c(0)),sh('a3',c(1))))
],{tpl:'1.6fr 1fr',agap:10,fig:{svg:V.l(170,36,90,110)+V.l(170,36,250,110)+V.l(90,110,48,184)+V.l(90,110,132,184)+V.l(250,110,292,184)+V.g('none',V.l(132,184,160,248,'#fc6255',2,' stroke-dasharray="5 5"')+V.t(166,268,'None',{s:15,f:'#fc6255'}))+nd(170,36,8)+nd(90,110,3)+nd(250,110,10)+nd(48,184,1)+nd(132,184,6)+nd(292,184,14),vb:[340,276],w:290}});
const par=g2.map(x=>[x*1.6,(x*1.6)**2*.5+.6]),P1=V.plot({W:360,H:270,x:[-3.3,3.3],y:[0,6],xt:[],yt:[],xl:'parameter',yl:'cost',m:{l:30,b:30},curves:[{d:par,c:BL,w:3,k:'cu',h:0}],pts:[]});
V.teoria('th2','Question 2','What is the condition for the gradient at a local minimum? How does a first-order method use it?',[
  'At a local minimum the gradient is <b>zero</b>. If it were not, a small step against it would lower the cost.',
  'Away from the minimum, a first-order method moves <b>against the gradient</b>: x ← x − α ∇f(x).',
  'Near the minimum the gradient shrinks, and the steps with it. <b>Stop</b> when its norm is below a small threshold.',
  'Zero gradient is necessary, not sufficient: also a maximum or a saddle has it.'],[
  B('Second question. ^At a local minimum the gradient is zero. If it were not, you could go down a little more.',all(sh('a0',c(0)),sh('b0',c(0)))),
  B('^A first-order method uses this in two ways. It follows the slope downhill, ^and it stops when the slope is almost flat: when the norm of the gradient is below a small number.',{run:all(sh('a1',c(0)),moto(s=>{const x=-2.7*Math.pow(.25,s*2.2),e=V.els('ball')[0];e.setAttribute('cx',P1.X(x));e.setAttribute('cy',P1.Y(x*x*.5+.6)-8)},c(0,.8),4,1),sh('a2',c(1)))}),
  B('^Add one line if you have time: the gradient is zero also at a maximum, and at a saddle. So the condition is necessary, but it is not enough.',sh('a3',c(0)))
],{tpl:'1.5fr 1fr',agap:10,fig:{svg:P1.svg+V.g('b0',V.l(P1.X(-1.1),P1.Y(.6),P1.X(1.1),P1.Y(.6),YE,3))+'<circle data-k="ball" cx="'+P1.X(-2.7).toFixed(1)+'" cy="'+(P1.Y(2.7*2.7*.5+.6)-8).toFixed(1)+'" r="8" fill="#ff862f"/>',vb:P1.vb,w:330}});

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'Annealing never changes. You write the <em>problem</em>: configuration, cost, move, change of cost.',cls:'mid',k:'a'},
  {p:'The change of cost looks only at what the move touches: <b>new minus old</b>.',cls:'mid',k:'b'},
  {p:'Keep the slow version until the fast one gives the same number.',cls:'mid',k:'c'}
],[
  B('^To take away. ^The algorithm never changes: you write the configuration, the cost, the move, and the change of cost. ^The change of cost only looks at what the move touches. ^And keep the slow version until the fast one agrees with it.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
