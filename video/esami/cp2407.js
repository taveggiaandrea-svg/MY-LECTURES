/* Computer Programming, exam of 2 July 2024, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia,moto}=V,c=(i,d)=>V.c(i,d),D=V.D.e6,R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',RD='#fc6255',OR='#ff862f';
V.lesson({n:'cp2407',label:'Exam of 2 July 2024',title:'Exam of 2 July 2024, solved',subject:'Computer Programming',poster:['three',.97]});
/* a node of the tree: value 1 = white, 0 = dark, as in the picture of the exam */
const N=(x,y,v,k,h,r)=>'<g'+(k?' data-k="'+k+'"'+(h?' data-h':''):'')+'><circle cx="'+x+'" cy="'+y+'" r="'+(r||19)+'" fill="'+(v===1?'#f1ece0':v===0?'#12161a':'#1f2a33')+'" stroke="'+(v===''?'#58c4dd':'#c9c9c9')+'" stroke-width="2.4"/>'+V.t(x,y+6,v,{s:17,f:v===1?'#111':'#fff',w:600})+'</g>',
 J=(x,y,a,b,y2,k,h)=>'<g'+(k?' data-k="'+k+'"'+(h?' data-h':''):'')+'>'+V.l(x,y,x,y+30)+V.l(x,y+36,a,y2)+V.l(x,y+36,b,y2)+'<rect x="'+(x-7)+'" y="'+(y+28)+'" width="14" height="14" fill="#000" stroke="#ffff00" stroke-width="2"/></g>';

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'2 July 2024',sub:'The most likely tree, with top-down dynamic programming; a chain of variables; two theory questions.',say:'Computer Programming. The exam of the second of July, twenty twenty-four, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Optimal tree.</strong> Dynamic programming, top-down with memo. 6 tasks, 2 advanced.',k:'a'}],[{q:'Exercise 2',t:'<strong>A chain of variables.</strong> A cost without loops, and a <code>minimize</code> that does not move.',k:'b'}]]},
  {q:'Theory',t:'Why fix the data type; the idea of detailed balance.',k:'c',css:'max-width:640px'},
  {p:'The text of the first exercise looks frightening. The code is not.',k:'d'}
],[
  B('^A tree to reconstruct, top-down with a memo. ^A small exercise with minimize. ^Two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2)))),
  B('^A warning: the text of the first exercise looks frightening, with probabilities and three indices. Do not panic. Once you have understood the picture, the code is a few lines, and you have already seen all of them.',sh('d',c(0)))
]);

V.section('The most likely tree');
V.doc('problem',[
  {q:'The problem',t:'You see only the leaves: a sequence of 0 and 1. A table <code>P[hp, hl, hr]</code> gives the probability that a parent <code>hp</code> has children <code>hl</code>, <code>hr</code>. Which tree is the most likely?'},
  {cols:[[{svg:J(190,38,130,300,106,'j1',1)+J(130,106,78,182,168,'j2',1)+J(78,168,52,104,232,'j3',1)+J(182,168,156,208,232,'j4',1)+N(190,32,1,'n1',1)+N(130,106,1,'n2',1)+N(300,112,0,'l5')+N(78,168,0,'n3',1)+N(182,168,0,'n4',1)+N(52,238,1,'l1')+N(104,238,0,'l2')+N(156,238,1,'l3')+N(208,238,1,'l4'),vb:[350,262],w:360}],[{p:'leaves: <b>1, 0, 1, 1, 0</b>',cls:'l'},{p:'four junctions, four numbers from the table:',cls:'l',k:'a'},{tex:R`⟦q1|P[0,1,0]⟧⟦q2|\cdot P[0,1,1]⟧⟦q3|\cdot P[1,0,0]⟧⟦q4|\cdot P[1,1,0]⟧`,size:19.5},{p:'With 5 leaves there are 14 shapes, and 16 ways to choose the 4 inner values: 224 trees. With 20 leaves, about 10<sup>15</sup>.',cls:'l',k:'m'}]],tpl:'1fr 1.15fr'}
],[
  B('You see the leaves of a tree, from left to right: one, zero, one, one, zero. The rest of the tree is hidden.'),
  B('This is one possible tree, the one of the exam. ^At every junction, a parent and two children, and a number from the table. ^The probability of the tree is the product.',{run:all(sh(['j3','n3'],c(0)),sh(['j4','n4'],c(0,.7)),sh(['j2','n2'],c(0,1.4)),sh(['j1','n1'],c(0,2.1)),sh('a',c(1)),fila(['q1','q2','q3','q4'],c(1,.2),.6))}),
  B('We want the tree with the largest product. ^But you can group the leaves in fourteen ways, and choose the hidden values in sixteen: two hundred and twenty-four trees, for five leaves only.',sh('m',c(0)))
]);
V.doc('rec',[
  {p:'Stand on the root, and ask one question: <em>where do I split the leaves?</em>',cls:'mid'},
  {svg:J(380,34,190,560,104,'j',1)+N(380,30,'hp','r',1,21)+N(190,110,'hl','a',1,21)+N(560,110,'hr','b',1,21)+V.g('la','<path d="M40 178L190 132L340 178Z" fill="#153643" stroke="'+BL+'" stroke-width="2"/>'+V.t(190,168,'best tree for seq[:k]',{s:15}))+V.g('lb','<path d="M410 178L560 132L710 178Z" fill="#4a2a10" stroke="'+OR+'" stroke-width="2"/>'+V.t(560,168,'best tree for seq[k:]',{s:15})),vb:[760,184],w:720},
  {tex:R`⟦p0|p(h_p)⟧⟦p1|\;=\;\max_{k}\;\max_{h_l,h_r}⟧⟦p2|\;p_{\text{left}}(h_l)⟧⟦p3|\;p_{\text{right}}(h_r)⟧⟦p4|\;P[h_p,h_l,h_r]⟧`,size:26},
  {p:'Base case: one leaf. The root <b>is</b> the leaf: probability 1 for its value, 0 for the other.',k:'z'}
],[
  B('Stand on the root. Some leaves go to the left, the others to the right. ^If I knew the best tree for the left part, and the best one for the right, I would only have to join them.',all(sh(['r','j','a','b'],c(0)),sh('la',c(0,.8)),sh('lb',c(0,1.6)))),
  B('^So: the best probability of a tree with this value at the root ^is the maximum, over the splitting point k and the values of the two children, ^of left, ^times right, ^times the junction.',all(sh('p0',c(0)),sh('p1',c(1)),sh('p2',c(2)),sh('p3',c(3)),sh('p4',c(4)))),
  B('For every piece of the sequence, then, we need two numbers, not one: the best probability if the root is zero, and if the root is one. ^And with a single leaf there is nothing to decide.',sh('z',c(0)))
]);

V.section('Tasks 1 to 4');
V.doc('t12',[
  {q:'Tasks 1, 2',t:'<code>p_best</code>: a vector of two floats, starting from zero. Then split the sequence at <code>k</code>.'},
  {code:`
@a~     p_best = 0 ¦     p_best = np.zeros(2)
     if L == 1:
@z=         p_best[seq[0]] = 1
         memo[str(seq)] = p_best
         return p_best
     for k in range(1, L):
@b~         left_seq = 0 ¦         left_seq = seq[:k]
@d~         right_seq = 0 ¦         right_seq = seq[k:]
         key_left = str(left_seq); key_right = str(right_seq)
`,size:18},
  {stack:[{k:'n1',rows:[{p:'We look for a maximum of probabilities: 0 is below all of them. One entry for each value of the root.'}]},{k:'n2',rows:[{p:'<code>seq[:k]</code> stops before k, <code>seq[k:]</code> starts from k: nothing lost, nothing repeated.'}]},{k:'n3',rows:[{p:'<code>str(...)</code>: an array cannot be the key of a dictionary, because it can change. A string cannot.'}]}]}
],[
  B('Task one. ^Two numbers, one for each value of the root, both zero at the start: any probability will be larger.',all(sh('a',c(0)),sh('n1',c(0,.4)))),
  B('^Look how elegant the base case is: the value of the leaf is used as an index. If the leaf is one, the entry number one becomes one.',luce('z',c(0))),
  B('^Task two: two slices. Up to k, and from k on.',all(hi0('n1',c(0)),luce([],c(0)),sh(['b','d'],c(0)),sh('n2',c(0,.4)))),
  B('^And notice the keys: the pieces of the sequence, turned into strings. Arrays can change, so Python does not accept them as keys.',all(hi0('n2',c(0)),sh('n3',c(0,.3))))
]);
V.doc('t3',[
  {q:'Task 3',t:'For each of the two parts: if it is in <code>memo</code>, take it; otherwise solve it with a recursive call. Remember to pass <code>memo</code>.'},
  {code:`
         if key_left in memo:
@a~             p_left = 0 ¦             p_left = memo[key_left]
         else:
@b~             p_left = 0 ¦             p_left = max_likelihood_tree_rec1(left_seq, P, memo=memo)

         if key_right in memo:
@d~             p_right = 0 ¦             p_right = memo[key_right]
         else:
@e~             p_right = 0 ¦             p_right = max_likelihood_tree_rec1(right_seq, P, memo=memo)
`,size:17},
  {p:'Without <code>memo=memo</code> each call would start with an empty dictionary: correct result, enormous waste.',k:'n'}
],[
  B('Task three: the memo. ^Already solved? Take it. ^If not, call the function on the shorter sequence. ^And the same on the right.',all(sh('a',c(0)),sh('b',c(1)),sh(['d','e'],c(2)))),
  B('Here nobody writes in the memo after the call. Why? Because the function does it itself, in its last line, just before returning. ^But you have to pass the dictionary along, or every call starts with an empty one.',all(sh('n',c(0)),luce(['b','e'],c(0))))
]);
V.doc('t4',[
  {q:'Task 4',t:'The recursion: compute the probability, compare it with the best one for this <code>hp</code>, and update.'},
  {code:`
         for hp in range(2):
             for hl in range(2):
                 for hr in range(2):
@a~                     p = 0 ¦                     p = p_left[hl] * p_right[hr] * P[hp, hl, hr]
@b~                     if False: ¦                     if p > p_best[hp]:
@d~                         pass ¦                         p_best[hp] = p
`,size:18},
  {p:'Three loops of two: eight combinations for each split k.',k:'n'}
],[
  B('Task four, the heart. ^Left, times right, times the junction: the formula, letter by letter. ^If it is better than the best one for this parent, ^replace it.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)))),
  B('^Eight combinations for each splitting point. That is all: test one passes.',sh('n',c(0)))
]);
/* the example 1 0 1 with the table P2 of the exam */
V.doc('three',[
  {p:'leaves <b>1, 0, 1</b> &nbsp; with the table <code>P2</code> of the exam',cls:'p'},
  {tab:{k:'P',cell:38,cw:112,fs:16,head:['0, 0','0, 1','1, 0','1, 1'],side:['parent 0','parent 1'],cor:'children:',data:[['0','0','0.554','0.446'],['0.865','0.135','0','0']]}},
  {cols:[[{p:'<b>k = 1:</b> &nbsp; 1 | 0 1',cls:'mid',k:'a'},{svg:J(150,30,80,220,94,'ja',1)+J(220,94,180,260,158,'jb',1)+N(150,28,0,'ra',1)+N(80,100,1,'x1',1)+N(220,96,1,'xm',1)+N(180,166,0,'x2',1)+N(260,166,1,'x3',1),vb:[330,190],w:270},{p:'0.135 × 0.446 = <b>0.060</b>, root 0',k:'a1'}],[{p:'<b>k = 2:</b> &nbsp; 1 0 | 1',cls:'mid',k:'b'},{svg:J(180,30,110,250,94,'jc',1)+J(110,94,70,150,158,'jd',1)+N(180,28,1,'rb',1)+N(250,100,1,'y3',1)+N(110,96,0,'ym',1)+N(70,166,1,'y1',1)+N(150,166,0,'y2',1),vb:[330,190],w:270},{p:'0.554 × 0.135 = <span class="gr"><b>0.075</b></span>, root 1',k:'b1'}]]}
],[
  B('Let us do three leaves by hand, with one of the two tables of the exam. Row: the parent. Column: the two children.'),
  B('^Split after the first leaf. ^On the right, zero and one: only parent one can have them, with probability zero point one three five. ^Then one and one at the top: only parent zero. The product is six percent.',{run:all(sh(['a','x1','x2','x3'],c(0)),sh(['jb','xm'],c(1)),mk('P:1,1','y',c(1)),sh(['ja','ra'],c(2)),mk('P:1,1','',c(2)),mk('P:0,3','y',c(2)),sh('a1',c(2,.8)))}),
  B('^Split after the second. ^One and zero have parent zero, with fifty-five percent. ^Then zero and one: parent one. Seven and a half percent: better. The most likely tree has a one at the root.',{run:all(mk('P:0,3','',c(0)),sh(['b','y1','y2','y3'],c(0)),sh(['jd','ym'],c(1)),mk('P:0,2','y',c(1)),sh(['jc','rb'],c(2)),mk('P:0,2','',c(2)),mk('P:1,1','y',c(2)),sh('b1',c(2,.8)))})
]);

V.section('Tasks 5 and 6: remember the choices');
V.doc('t56',[
  {q:'Tasks 5, 6',t:'In the second function <code>memo</code> stores a pair: the probabilities, and the best choices <code>(k, hl, hr)</code>.'},
  {code:`
         if key_left in memo:
@a~             p_left = memo[key_left] ¦             p_left = memo[key_left][0]
         else:
@b~             p_left = max_likelihood_tree_rec1(left_seq, P, memo=memo) ¦             p_left = max_likelihood_tree_rec2(left_seq, P, memo=memo)
         ...
                     if p > p_best[hp]:
                         p_best[hp] = p
@d+                         best_choice[hp] = (k, hl, hr)
     memo[str(seq)] = p_best, best_choice
`,size:16.5},
  {stack:[{k:'n1',rows:[{p:'The function returns only the probabilities; the memo contains a pair. So: <code>[0]</code> on the memo, nothing on the call.'}]},{k:'n2',rows:[{p:'Three numbers say everything: where to split, and the values of the two children.'}]}]}
],[
  B('Now we also want the tree, not just its probability. The memo stores a pair: ^so when you read it, take the first element. ^And the recursive call must be to the new function: a classic copy and paste mistake.',all(sh('a',c(0)),luce('a',c(0,.6)),sh('n1',c(0,.8)),sh('b',c(1)),luce('b',c(1,.6)))),
  B('^Task six: when you find something better, write down how you got it. Where to split, and the two children. It is the whence of this problem.',all(sh('d',c(0)),luce('d',c(0,.6)),hi0('n1',c(0)),sh('n2',c(0,.4))))
]);
V.doc('adv1',[
  {q:'Advanced 1',t:'Complete the recursion that rebuilds the tree: the right side.'},
  {code:`
     split, best_value_left, best_value_right = best_choice

     left = Node(best_value_left, parent=root); root.left = left
     left_seq = seq[:split]
     reconstruct_optimal_tree_rec(tree, left_seq, memo, left)

@a+     right = Node(best_value_right, parent=root); root.right = right
@b+     right_seq = seq[split:]
@d+     reconstruct_optimal_tree_rec(tree, right_seq, memo, right)
`,size:17.5},
  {p:'New node, connected in both directions; its part of the leaves; the same function on it.',k:'n'}
],[
  B('First advanced task: rebuild the tree. The left side is already written. Copy it, and change every left into right. ^Create the node and connect it, ^take the other part of the leaves, ^and call the function again on it.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)),sh('n',c(2,.4))))
]);
V.doc('adv2',[
  {q:'Advanced 2',t:'Replace the two inner loops with vectorized operations.'},
  {code:`
         for hp in range(2):
@a+             p = p_left.reshape(2,1) * p_right * P[hp]
@b+             hl, hr = np.unravel_index(np.argmax(p), p.shape)
@d+             if p[hl, hr] > p_best[hp]:
@d+                 p_best[hp] = p[hl, hr]
@d+                 best_choice[hp] = (k, hl, hr)
`,size:18},
  {cols:[[{svg:'<rect x="20" y="30" width="44" height="100" fill="#153643" stroke="'+BL+'" stroke-width="2"/>'+V.t(42,86,'left',{s:14})+V.t(42,150,'(2,1)',{s:13,f:'#8c8c8c'})+V.t(84,86,'×',{s:22})+'<rect x="104" y="58" width="100" height="44" fill="#4a2a10" stroke="'+OR+'" stroke-width="2"/>'+V.t(154,86,'right',{s:14})+V.t(154,150,'(2,)',{s:13,f:'#8c8c8c'})+V.t(224,86,'×',{s:22})+'<rect x="244" y="30" width="100" height="100" fill="#3f3f08" stroke="'+YE+'" stroke-width="2"/>'+V.t(294,86,'P[hp]',{s:14})+V.t(294,150,'(2,2)',{s:13,f:'#8c8c8c'}),vb:[364,158],w:340,k:'s'}],[{p:'<code>argmax</code> of a matrix gives <b>one</b> number, as if it were unrolled in a line: 0, 1, 2, 3. <code>unravel_index</code> turns it back into (row, column).',cls:'l',k:'n'}]]}
],[
  B('Second advanced task: no inner loops. ^Left as a column, times right as a row: all the pairs. Times the page of the table for this parent. Four numbers in one go.',all(sh('a',c(0)),sh('s',c(0,.5)))),
  B('^Then the largest. Argmax on a matrix gives a single position, counted along the rows; unravel index turns it into row and column, that is, left child and right child. ^And the rest is as before.',all(sh('b',c(0)),sh('n',c(0,.4)),sh('d',c(1))))
]);

V.section('Exercise 2: a minimize that does not move');
V.doc('chain',[
  {q:'Exercise 2',t:'A chain of n real numbers. Each one interacts with the next. Minimize f.'},
  {tex:R`f(x)=⟦a|\frac14\sum_{i=0}^{n-1}x_i^4⟧\;+\;⟦b|\sum_{i=0}^{n-2}J_i\,x_i\,x_{i+1}⟧`,size:29},
  {svg:[0,1,2,3,4].map(i=>(i<4?V.l(70+i*150,40,220+i*150,40,i%2?RD:GR,3.5)+V.t(145+i*150,26,'J'+['₀','₁','₂','₃'][i],{s:16,f:'#c9c9c9'}):'')).join('')+[0,1,2,3,4].map(i=>V.cir(70+i*150,40,20,'#12161a',' stroke="#58c4dd" stroke-width="2.4"')+V.t(70+i*150,46,'x'+['₀','₁','₂','₃','₄'][i],{s:16})).join(''),vb:[740,70],w:700},
  {q:'Task 1',t:'Write it with no loops. Notice: <code>x</code> has n entries, <code>J</code> has n−1.',k:'q'},
  {code:`
@r~     return 0.0 ¦     return 0.25 * np.sum(x**4) + np.sum(J * x[:-1] * x[1:])
`,size:18.5,k:'co'}
],[
  B('Second exercise. ^The first term keeps the numbers small. ^The second rewards or punishes each pair of neighbours, depending on the sign of J.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^No loops. ^The trick is to shift: x without the last one, times x without the first one. They have the same length, n minus one, just like J, and they are exactly the pairs of neighbours.',all(sh(['q','co'],c(0)),sh('r',c(1))))
]);
const xs=[...Array(81).keys()].map(i=>-1.6+i*.04),P0=V.plot({W:430,H:270,x:[-1.6,1.6],y:[-1.4,1.6],xt:[-1,0,1],yt:[-1,0,1],xl:'step along a direction, from x = 0',yl:'f',m:{b:42},curves:[{k:'cu',d:xs.map(x=>[x,.25*x**4+1.2*x*x]),c:BL,w:2.6},{k:'cd',d:xs.map(x=>[x,.5*x**4-1.3*x*x]),c:GR,w:3}],pts:[{x:0,y:0,c:YE,r:7}]});
V.doc('stuck',[
  {q:'Task 2',t:'<code>minimize</code> stops at once, with value 0. A better solution exists. Change the script, in a very simple way.'},
  {cols:[[{svg:P0.svg,vb:P0.vb,w:410}],[{code:`
@a~ x0 = np.zeros(n) ¦ x0 = np.random.rand(n)
 sol = minimize(lambda x: f(x, J), x0)
`,size:16},{p:'At x = 0 every derivative is zero: <b>flat ground</b>. The method sees no slope, and stops.',cls:'l',k:'n1'},{p:'Along some directions f goes up, along others down: it is a <em>saddle</em>, not a minimum.',cls:'l',k:'n2'}]],tpl:'1fr 1.1fr'}
],[
  B('Task two: minimize does nothing. It starts from all zeros, and it stays there. Zero iterations. ^Because at zero all the derivatives are zero. The ground is flat, so the method thinks it has arrived.',sh('n1',c(0))),
  B('^In some directions the function goes up. ^In others it goes down. The exam calls it a trivial local minimum. To be precise it is a saddle: a point where you are flat, but not at the bottom.',all(sh('cu',c(0)),sh(['cd','n2'],c(1)))),
  B('^The cure is one line: start from anywhere else. A random point is enough.',sh('a',c(0)))
]);
V.doc('twenty',[
  {q:'Advanced',t:'Run it 20 times from different points; print the best value and its <code>x</code>.'},
  {code:`
@a+ best = np.inf
@a+ for t in range(20):
@a+     sol = minimize(lambda x: f(x, J), np.random.rand(n))
@a+     if sol.fun < best:
@a+         best, best_x = sol.fun, sol.x
@a+ print(best, best_x)
`,size:17.5},
  {tab:{k:'t',cell:40,cw:72,fs:16,data:[D.runs.slice(0,10).map(v=>(''+v.toFixed(2)).replace('-','−')),D.runs.slice(10).map(v=>(''+v.toFixed(2)).replace('-','−'))],hid:1}},
  {p:'Best: <span class="gr"><b>−6.650</b></span>, found 5 times out of 20.',k:'n'}
],[
  B('The advanced task is a pattern you should know by heart. ^A best value that starts at infinity, a loop, a new random start each time, and an if.',sh('a',c(0))),
  B('^Twenty runs, and several different valleys. ^The best one, minus six point six five, comes out five times. One single run would probably have missed it.',all(fila(D.runs.map((_,i)=>'t:'+Math.floor(i/10)+','+i%10),c(0),.1),mk(D.runs.map((v,i)=>v<-6.65?'t:'+Math.floor(i/10)+','+i%10:null).filter(Boolean),'g',c(1)),sh('n',c(1))))
]);

V.section('Theory');
V.teoria('th1','Question 1','Why is it a good idea to fix the data type of a data structure, as in numpy arrays? What can be gained?',[
  'All the elements take the <b>same number of bytes</b>. The position of element i is one multiplication: start + i × 8.',
  'The memory is <b>contiguous</b>: no references, less space, and the processor reads it quickly.',
  'The type is checked <b>once</b>, not for each element: the loop can run in compiled code.',
  'The price: one type for all, and it is decided at the beginning. Put 2.7 in an array of integers, and you get 2.'],[
  B('Theory. Why fix the type? ^Because then every element has the same size. If each takes eight bytes, element one hundred is at the start plus eight hundred. No searching.',sh('a0',c(0))),
  B('^The values are next to each other, and there are no references to follow. ^And you check the type once for the whole array, not a million times, so the loop can run in fast compiled code. ^You pay with flexibility: one type for all.',all(sh('a1',c(0)),sh('a2',c(1)),sh('a3',c(2))))
],{agap:12});
V.teoria('th2','Question 2','What is the idea behind the <em>detailed balance</em> condition in the Metropolis-Hastings algorithm?',[
  'We want a chain that, in the long run, visits each state with a chosen probability ρ: that is, ρ must be <b>stationary</b>.',
  'Detailed balance asks for more: for <b>each pair</b> of states, the flow from i to j equals the flow from j to i.',
  'If every pair is balanced, nothing changes overall. It is sufficient, and easy to check two states at a time.',
  'It only involves the <b>ratio</b> ρ<sub>j</sub> / ρ<sub>i</sub>: the normalization constant, impossible to compute, disappears.'],[
  B('Second question. ^We want a random walk that visits each state a chosen fraction of the time. So that distribution must not change when the chain moves.',sh('a0',c(0))),
  B('^Detailed balance gets it in the simplest way: between any two states, the traffic is the same in both directions. ^If every road is balanced, the population of every city stays the same.',all(sh('a1',c(0)),sh('fl',c(0,.4)),sh('a2',c(1)))),
  B('^And the great advantage: only the ratio of two probabilities appears. You do not need the sum over all the configurations, which nobody can compute.',sh('a3',c(0)))
],{tpl:'1.7fr 1fr',agap:10,fig:{svg:V.cir(70,90,40,'#153643',' stroke="'+BL+'" stroke-width="2.4"')+V.t(70,86,'state i',{s:15})+V.t(70,106,'ρᵢ',{s:16,f:YE})+V.cir(270,90,30,'#4a2a10',' stroke="'+OR+'" stroke-width="2.4"')+V.t(270,86,'state j',{s:14})+V.t(270,105,'ρⱼ',{s:16,f:YE})+V.g('fl',V.fr(104,64,244,70,GR,{b:-.22,w:3})+V.fr(242,112,106,116,GR,{b:-.22,w:3})+V.t(174,30,'same flow',{s:15,f:GR})),vb:[340,170],w:300}});

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'A long text, a short code. Draw the smallest example before writing.',cls:'mid',k:'a'},
  {p:'Store the value <b>and</b> the choice: the solution comes for free.',cls:'mid',k:'b'},
  {p:'Never start an optimizer from a symmetric point. Flat is not the bottom.',cls:'mid',k:'c'}
],[
  B('^To take away. ^A long text can hide a short program: draw the smallest example first. ^Store the value and the choice that gave it. ^And do not start an optimizer from a perfectly symmetric point: flat does not mean that you are at the bottom.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
