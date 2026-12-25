/* Computer Programming, exam of 4 July 2023, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia}=V,c=(i,d)=>V.c(i,d),D=V.D.e2,R=String.raw;
V.lesson({n:'cp2307',label:'Exam of 4 July 2023',title:'Exam of 4 July 2023, solved',subject:'Computer Programming',poster:['table',.95]});

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'4 July 2023',sub:'Where to put the brackets in a product of matrices, a vector to align, two theory questions.',say:'Computer Programming. The exam of the fourth of July, twenty twenty-three, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Optimal parenthesization.</strong> Dynamic programming, top-down with a memo. 8 tasks.',k:'a'}],[{q:'Exercise 2',t:'<strong>Align a vector.</strong> A cost to write twice, then minimize. 3 tasks.',k:'b'}]]},
  {q:'Theory',t:'The transplant of a BST; top-down against bottom-up.',k:'c',css:'max-width:640px'},
  {p:'Many of the eight tasks are <b>the same line</b>, repeated in three versions of the same function.',k:'d'}
],[
  B('Eight tasks in the first exercise look like a lot. ^It is dynamic programming, this time top-down: a recursive function with a memo. ^Then a small exercise with minimize, ^and two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2)))),
  B('^But look closer: the same function is written three times, without memo, with memo, and with memo and solution. Find a line once, and you have solved it three times.',sh('d',c(0)))
]);

V.section('Why the order matters');
const mat=(x,y,w,h,col,t,a,b)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+col+'" fill-opacity=".22" stroke="'+col+'" stroke-width="2"/>'+V.t(x+w/2,y+h/2+6,t,{s:17,w:600})+V.t(x-7,y+h/2+5,a,{s:14,f:'#ffb27a',a:'end'})+V.t(x+w/2,y-8,b,{s:14,f:'#ffb27a'});
V.doc('why',[
  {q:'The problem',t:'You must multiply a chain of matrices. The result does not depend on where you put the brackets. The number of operations does.'},
  {svg:mat(90,78,78,46,'#58c4dd','A₀',23,52)+mat(270,50,108,78,'#83c167','A₁',52,72)+mat(480,36,26,106,'#dc75cd','A₂',72,6)+mat(610,82,72,26,'#caa3e8','A₃',6,47),vb:[760,150],w:700},
  {p:'<code>p = [23, 52, 72, 6, 47]</code>: four matrices, <b>five</b> sizes',k:'p'},
  {tex:R`⟦a|(a\times b)\cdot(b\times c)⟧⟦b|\;\longrightarrow\; a\cdot b\cdot c \text{ multiplications}⟧`,size:26}
],[
  B('You have a chain of matrices to multiply. Wherever you put the brackets, the result is the same. The work is not.'),
  B('This is the first test of the exam. A zero has twenty-three rows and fifty-two columns, A one has fifty-two rows and seventy-two columns, and so on. Neighbours share a size, so ^one vector p is enough: five numbers for four matrices.',sh('p',c(0))),
  B('^To multiply a matrix a by b, by a matrix b by c, ^you need a times b times c multiplications: three nested loops.',all(sh('a',c(0)),sh('b',c(1))))
]);
V.doc('two',[
  {p:'Only the first three: 23 × 52, 52 × 72, 72 × 6',cls:'mid'},
  {cols:[[{p:'<b>(A₀ A₁) A₂</b>',cls:'mid'},{p:'23·52·72 = 86,112',k:'a1'},{p:'+ 23·72·6 = 9,936',k:'a2'},{p:'<span class="rd"><b>96,048</b></span>',cls:'big',k:'a3'}],[{p:'<b>A₀ (A₁ A₂)</b>',cls:'mid'},{p:'52·72·6 = 22,464',k:'b1'},{p:'+ 23·52·6 = 7,176',k:'b2'},{p:'<span class="gr"><b>29,640</b></span>',cls:'big',k:'b3'}]]},
  {p:'Same result, three times less work: the 6 makes everything after it small.',k:'n'}
],[
  B('Take the first three only. If we start from the left, ^the first product costs eighty-six thousand, ^the second almost ten thousand. ^Ninety-six thousand in all.',all(sh('a1',c(0)),sh('a2',c(1)),sh('a3',c(2)))),
  B('If we start from the right, ^twenty-two thousand, ^plus seven thousand. ^Less than thirty thousand. ^Same result, a third of the work.',all(sh('b1',c(0)),sh('b2',c(1)),sh('b3',c(2)),sh('n',c(3))))
]);
V.doc('rec',[
  {p:'Look at the <em>last</em> product you will do',cls:'mid'},
  {tex:R`⟦a|(A_i \cdots A_{k-1})⟧\;⟦b|(A_k \cdots A_{j-1})⟧`,size:30},
  {tex:R`⟦c|c_{ij}=\min_{i<k<j}⟧\;⟦d|c_{ik}⟧⟦e|+c_{kj}⟧⟦f|+p_i\,p_k\,p_j⟧`,size:32},
  {tex:R`⟦g|c_{i,i+1}=0⟧`,size:28},
  {stack:[{k:'n1',rows:[{p:'left chain, right chain, and the final product: a matrix <code>p[i] × p[k]</code> times one <code>p[k] × p[j]</code>'}]},{k:'n2',rows:[{p:'One matrix alone: nothing to multiply.'}]}]}
],[
  B('Where is the smaller problem? Look at the last multiplication. It splits the chain in two, at some point k: ^a left part, ^and a right part.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^The best cost from i to j is the minimum over k of three things: ^the best cost of the left part, ^the best cost of the right part, ^and the final product, whose sizes are p i, p k and p j.',all(sh('c',c(0)),sh('d',c(1)),sh('e',c(2)),sh('f',c(3)),sh('n1',c(3,.4)))),
  B('^And the base case: one matrix alone costs nothing. Careful: one matrix means that j is i plus one, because j is excluded, as in every Python slice.',all(sh('g',c(0)),hi0('n1',c(0)),sh('n2',c(0,.3))))
]);

V.section('Tasks 1 and 2: how many matrices?');
V.doc('t12',[
  {q:'Task 1',t:'Deduce <code>n</code>, the number of matrices, from the vector <code>p</code>; in <code>print_parentheses</code>, from <code>split</code>.'},
  {cols:[[{code:`
@a~ n = 0 ¦ n = len(p) - 1
`,size:20,head:'from the sizes p'}],[{code:`
@b~ n = 0 ¦ n = len(split) + 1
`,size:20,head:'from the splits'}]]},
  {tab:{k:'t',cell:44,cw:64,side:['p','matrices','splits'],data:[[23,52,72,6,47],['A₀','A₁','A₂','A₃',''],['','1','2','3','']],fs:17}},
  {q:'Task 2',t:'Correct the assertion on the length of <code>split</code>.',k:'q2'},
  {code:`@c~ assert len(split) == 0 ¦ assert len(split) == n - 1`,size:20,k:'q2c'}
],[
  B('Task one: count. ^Five sizes, four matrices: n is the length of p minus one. ^Four matrices, three places where you can cut: so from the splits, n is their number plus one.',all(sh('a',c(0)),mk(['t:0,0','t:0,1','t:0,2','t:0,3','t:0,4'],'o',c(0)),sh('b',c(1)),mk(['t:2,1','t:2,2','t:2,3'],'y',c(1)))),
  B('^And task two is the same fact, read in the other direction: the splits must be n minus one. ^If a count like this confuses you, draw three matrices on paper and count with your finger.',all(sh('q2',c(0)),sh('q2c',c(0)),sh('c',c(0,.8))))
]);

V.section('Tasks 3 to 6: the recursion');
V.doc('t36',[
  {q:'Tasks 3 to 6',t:'Base case, starting value of <code>best_c</code>, indices of the two recursive calls, total cost.'},
  {code:`
 def optparentheses_rec1(p, i=0, j=None):
     n = len(p) - 1
     if j is None:
         j = n
@a~     if j == i: ¦     if j - i == 1:
         return 0
@b~     best_c = "placeholder" ¦     best_c = np.inf
     for k in range(i+1, j):
@d~         c_left = optparentheses_rec1(p, 0.1, 0.1) ¦         c_left = optparentheses_rec1(p, i, k)
@e~         c_right = optparentheses_rec1(p, 0.1, 0.1) ¦         c_right = optparentheses_rec1(p, k, j)
         c1 = p[i] * p[k] * p[j]
@f~         c = 0 ¦         c = c_left + c_right + c1
         if c < best_c:
             best_c = c
     return best_c
`,size:16}
],[
  B('Here is the recursive function. ^Task three: the base case is one matrix, so j minus i equals one. If you leave j equal to i, you never get there: with two matrices k has one value only, and then you ask for a chain of one, whose loop is empty. The function returns the placeholder.',{run:all(sh('a',c(0)),luce('a',c(0,.7)))}),
  B('^Task four: we are looking for a minimum, so the starting value must be larger than any cost. Infinity. Anything we find will be better.',all(sh('b',c(0)),luce('b',c(0,.7)))),
  B('^Task five: the left chain goes from i to k. ^The right one from k to j. The same k: excluded on the left, included on the right. No matrix is lost, and none is counted twice.',all(sh('d',c(0)),luce('d',c(0,.7)),sh('e',c(1)),luce('e',c(1,.7)))),
  B('^Task six: left, plus right, plus the final product. Exactly the formula.',all(sh('f',c(0)),luce('f',c(0,.7))))
]);
const cell=(i,j)=>'t:'+i+','+(j-1);
const val=(i,j)=>j===i+1?'0':D.c[i+','+j].toLocaleString('en-US');
V.doc('table',[
  {p:'<code>p = [23, 52, 72, 6, 47]</code>',cls:'p'},
  {tab:{k:'t',cell:52,cw:104,fs:18,head:['j = 1','j = 2','j = 3','j = 4'],side:['i = 0','i = 1','i = 2','i = 3'],data:[0,1,2,3].map(i=>[1,2,3,4].map(j=>j>i?val(i,j):'')),hid:1}},
  {stack:[{k:'n1',rows:[{p:'one matrix: 0'}]},{k:'n2',rows:[{p:'two matrices: only one way'}]},{k:'n3',rows:[{p:'k = 1: 0 + 22,464 + 23·52·6 = <span class="gr">29,640</span> &nbsp;&nbsp; k = 2: 86,112 + 0 + 23·72·6 = 96,048'}]},{k:'n4',rows:[{p:'k = 3: 29,640 + 0 + 23·6·47 = <span class="gr">36,126</span> &nbsp; (k = 1: 93,340 &nbsp; k = 2: 184,248)'}]},{k:'n5',rows:[{p:'First split 3, then 1, then 2: <b>(A₀ (A₁ A₂)) A₃</b>',cls:'mid'}]}]}
],[
  B('What does the recursion compute, on our four matrices? ^One matrix: zero. ^Two matrices: only one way.',all(fila([[cell(0,1),cell(1,2),cell(2,3),cell(3,4)]],c(0),0),sh('n1',c(0)),fila([cell(0,2),cell(1,3),cell(2,4)],c(1),.3),hi0('n1',c(1)),sh('n2',c(1,.3)))),
  B('^Three matrices, from A zero to A two: we have just done it. Splitting at one gives twenty-nine thousand six hundred and forty. Splitting at two, ninety-six thousand. Keep the first. ^The other triple costs thirty-seven thousand.',{run:all(hi0('n2',c(0)),fila([cell(0,3)],c(0),0),mk([cell(0,1),cell(1,3)],'g',c(0,.4)),mk(cell(0,3),'y',c(0,.4)),sh('n3',c(0,.4)),mk([cell(0,1),cell(1,3),cell(0,3)],'',c(1)),fila([cell(1,4)],c(1),0))}),
  B('^And all four. The best is to split at three: the first three matrices, already solved, times the last one. ^Thirty-six thousand, one hundred and twenty-six: it is the number the test expects.',{run:all(hi0('n3',c(0)),fila([cell(0,4)],c(0),0),mk([cell(0,3),cell(3,4)],'g',c(0,.5)),mk(cell(0,4),'y',c(0,.5)),sh('n4',c(0,.4)))}),
  B('^The first split is the last multiplication. ^So: three, then inside the left part, one, then two.',{run:all(hi0('n4',c(0)),sh('n5',c(0,.3)))})
]);

V.section('Tasks 7 and 8: the memo');
V.doc('t7',[
  {q:'Task 7',t:'Avoid recomputing: keep in a dictionary <code>memo</code>, with keys <code>(i, j)</code>, every cost already found.'},
  {code:`
     if memo is None:
         memo = {}
     ...
     for k in range(i+1, j):
         if (i, k) in memo:
@a~             c_left = 0 ¦             c_left = memo[i, k]
         else:
@b~             c_left = optparentheses_rec1_memo(p, 0.1, 0.1, memo) ¦             c_left = optparentheses_rec1_memo(p, i, k, memo)
@d~             pass ¦             memo[i, k] = c_left
`,size:16.5},
  {p:'The same three lines for the right part, with <code>(k, j)</code>.',k:'n'}
],[
  B('Task seven: do not solve the same chain twice. Before each call, look in the dictionary. ^If the answer is there, take it. ^If not, compute it, passing the memo along, ^and write it down.',all(sh('a',c(0)),luce('a',c(0,.7)),sh('b',c(1)),luce('b',c(1,.7)),sh('d',c(2)),luce('d',c(2,.7)))),
  B('The line people forget is the last one. Without it the memo stays empty, the result is right, and the program is as slow as before. ^Then the same for the right part.',all(luce('d',0),sh('n',c(0))))
]);
V.doc('count',[
  {p:'How many calls, for 15 matrices?',cls:'mid'},
  {cols:[[{p:'without memo',cls:'kick'},{p:'<span class="rd">4,782,969</span>',cls:'big',k:'a'},{p:'3 to the 14th power'  ,k:'a2'}],[{p:'with memo',cls:'kick'},{p:'<span class="gr">120</span>',cls:'big',k:'b'},{p:'one for each pair i &lt; j: 15·16/2',k:'b2'}]]},
  {p:'The third test of the exam has 15 matrices: without memo you wait, with memo it is instantaneous.',k:'n'}
],[
  B('Is it worth it? The third test has fifteen matrices. ^Without memo, almost five million calls: each extra matrix multiplies them by three. ^With the memo, one hundred and twenty: one for each pair of ends. ^This also answers the last advanced question: put a counter in the function, and compare.',all(sh(['a','a2'],c(0)),sh(['b','b2'],c(1)),sh('n',c(2))))
]);
V.doc('none',[
  {q:'Advanced',t:'Why does <code>memo</code> start as <code>None</code>, and become an empty dictionary inside the function?'},
  {cols:[[{code:`
 def f(p, i, j, memo={}):
     ...
`,size:17,head:'the trap'},{p:'The default value is created <b>once</b>, when the function is defined. Every call shares it.',cls:'l',k:'a'},{p:'<span class="rd">Second problem, new p: the memo is full of the old costs.</span>',cls:'l',k:'b'}],[{code:`
 def f(p, i, j, memo=None):
     if memo is None:
         memo = {}
`,size:17,head:'the right way'},{p:'<span class="gr">A new, empty dictionary for every new problem.</span>',cls:'l',k:'d'}]]}
],[
  B('Why not simply write memo equals empty dictionary, in the arguments? ^Because Python creates default values once, when it reads the definition. All the calls would share the same dictionary. ^You solve one problem, then another, and the second finds the answers of the first.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^With None you create a fresh one each time somebody calls from outside. It is a classic question: you will meet it again.',sh('d',c(0)))
]);
V.doc('t8',[
  {q:'Task 8',t:'Return also the list of the optimal splits: first the split at the top, then those of the left part, then those of the right part.'},
  {code:`
     if j - i == 1:
@z=         return 0, []
@a~     best_s = "placeholder" ¦     best_s = None
     ...
@b~             c_left, s_left = 0, [0] ¦             c_left, s_left = memo[i, k]
     ...
@m~             pass ¦             memo[i, k] = c_left, s_left
     ...
@s~         s = [k] ¦         s = [k] + s_left + s_right
         if c < best_c:
             best_c = c
             best_s = s
     return best_c, best_s
`,size:16.5}
],[
  B('Task eight: we also want the solution, not only its cost. ^One matrix has no splits: an empty list. ^The placeholder can be None: it will be replaced at the first k.',all(luce('z',c(0)),sh('a',c(1)),luce('a',c(1,.7)))),
  B('^Now the memo keeps pairs: cost and splits. ^Two things in, two things out.',all(sh('b',c(0)),luce('b',c(0,.7)),sh('m',c(1)),luce('m',c(1,.7)))),
  B('^And the splits of a chain are: k, then those of the left part, then those of the right part. With lists, the plus sign glues them together. ^For our four matrices: three, one, two. Exactly what the test wants.',all(sh('s',c(0)),luce('s',c(0,.7))))
]);

V.section('Exercise 2: align a vector');
V.doc('cost',[
  {q:'Exercise 2',t:'Find the vector <code>v</code> that minimizes this cost. <code>a</code>, <code>b</code> and the three λ are given.'},
  {tex:R`C(v)=⟦a|-\sum_{i,j} J_{ij}\,v_j⟧\;⟦b|+\;\lambda_v\sum_i v_i^2⟧\qquad ⟦c|J_{ij}=\lambda_a a_i a_j+\lambda_b b_i b_j⟧`,size:25},
  {q:'Task 1',t:'Write it with two <code>for</code> loops, following the definition.',k:'q'},
  {code:`
     n = len(v)
     for i in range(n):
         for j in range(n):
@x+             cost -= (lambda_a*a[i]*a[j] + lambda_b*b[i]*b[j]) * v[j]
@y+         cost += lambda_v * v[i]**2
`,size:17,k:'co'}
],[
  B('Second exercise. A cost with two terms: ^the first rewards v when it is aligned with J, ^the second punishes it when it becomes too long. ^J is built from a and b.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2)))),
  B('^Task one: the plain version. Two loops for the double sum, ^one line inside. Mind the minus sign. ^The second sum has only one index: so it goes in the outer loop. If you put it inside, you add it n times.',all(sh(['q','co'],c(0)),sh('x',c(1)),luce('x',c(1,.7)),sh('y',c(2)),luce('y',c(2,.7))))
]);
V.doc('vec',[
  {q:'Task 2',t:'The same cost, vectorized: no loops, one line.'},
  {code:`
@a+ J = lambda_a * a * a.reshape(-1,1) + lambda_b * b * b.reshape(-1,1)
@b+ cost = -(J * v).sum() + lambda_v * (v*v).sum()
`,size:18.5},
  {cols:[[{tab:{k:'r',cell:36,cw:58,fs:15,side:['aᵢ'],data:[['a₀'],['a₁'],['a₂']]},k:'A'}],[{tab:{k:'q',cell:36,cw:58,fs:15,data:[['a₀','a₁','a₂']]},k:'BB'},{p:'times, stretched to 3 × 3',k:'BBt'}],[{tab:{k:'m',cell:36,cw:66,fs:15,data:[['a₀a₀','a₀a₁','a₀a₂'],['a₁a₀','a₁a₁','a₁a₂'],['a₂a₀','a₂a₁','a₂a₂']]},k:'C'}]],tpl:'.7fr 1.2fr 1.2fr'},
  {p:'<code>J * v</code>: v is a row, so it multiplies the <b>columns</b> of J, that is, the index j. As in the formula.',k:'n'}
],[
  B('Task two: no loops. ^A column times a row gives a whole table: ^every a i times every a j. This is the matrix J, without writing a single loop.',all(sh('a',c(0)),sh('A',c(0,.3)),sh(['BB','BBt'],c(0,.8)),sh('C',c(1)))),
  B('^Then multiply by v and sum everything. ^A one-dimensional v behaves like a row, so it goes along the columns: v j, as the formula says. In the exam you can write it all in a single line; here it is split in two to read it better.',all(sh('b',c(0)),sh('n',c(1)))),
  B('How do you check? The file already does it: the loop version and this one must give the same number, one point two eight five four.')
]);
V.doc('min',[
  {q:'Task 3',t:'Use <code>minimize</code> to find the best <code>v</code>; print the cost and the vector.'},
  {code:`
@a+ v0 = np.ones(len(a_test))
@b+ res = minimize(lambda v: cost_function_vec(v, a_test, b_test,
@b+                lambda_a_test, lambda_b_test, lambda_v_test), v0)
@d+ print("optimal cost:", res.fun)
@d+ print("optimal v:", res.x)
`,size:17.5},
  {p:'optimal cost: <b>−0.7443</b>',k:'r',cls:'mid'},
  {q:'Advanced',t:'Does the result depend on the starting point? Why?',k:'q'},
  {p:'No. The cost is a <b>parabola</b> in every direction: a linear part plus λ<sub>v</sub> v², with λ<sub>v</sub> &gt; 0. It is convex, and has one minimum only: v<sub>j</sub> = Σ<sub>i</sub> J<sub>ij</sub> / (2 λ<sub>v</sub>).',k:'n'}
],[
  B('Task three. ^Any starting vector of the right length. ^Then the usual line: a lambda with v as the only unknown. ^Print the two results: ^the minimum is minus zero point seven four.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)),sh('r',c(3)))),
  B('^The advanced question: does the starting point matter? ^No. Along any direction the cost is a parabola that opens upwards. One valley, one minimum. Start from plus one or from minus one: you end up in the same place. I checked, and it is also the formula you get by setting the gradient to zero.',all(sh('q',c(0)),sh('n',c(1))))
]);

V.section('Theory');
const nd=(x,y,k,o)=>'<g data-k="n'+(o&&o.id||k)+'">'+V.cir(x,y,20,'#12161a',' stroke="'+((o&&o.c)||'#7d838c')+'" stroke-width="2.4"')+V.t(x,y+6,k,{s:16})+'</g>';
V.teoria('th1','Question 1','How is <code>transplant</code> implemented in a BST, and why is it useful? Why is a more naive approach not enough?',[
  'It puts the subtree rooted in <code>new</code> <b>in the place of</b> the one rooted in <code>old</code>. It changes two references.',
  '<b>Down:</b> if <code>old</code> is the root, the root of the tree becomes <code>new</code>; otherwise the parent of <code>old</code>, on the side where <code>old</code> was, points to <code>new</code>.',
  '<b>Up:</b> if <code>new</code> is not <code>None</code>, its parent becomes the parent of <code>old</code>.',
  'The naive way, putting <code>None</code> in the place of the node, would <b>lose its whole subtree</b>.'],[
  B('Theory. The transplant of a search tree. ^It takes a subtree, and hangs it in the place of another one.',sh('a0',c(0))),
  B('^First, the link that goes down: the parent of the old node, on the correct side, must point to the new one. If there is no parent, the new node becomes the root. ^Then the link that goes up: the new node must know its new parent. If it exists.',all(sh('a1',c(0)),traccia('dn',c(0,.6),.8),dim(['nold','eold','eold2'],.18,c(0,.6)),sh('a2',c(1)),traccia('up',c(1,.5),.8))),
  B('^And why not simply set to None the reference to the node you want to delete? Because under that node there may be others, and you would lose them all.',sh('a3',c(0)))
],{tpl:'1.7fr 1fr',agap:9,fig:{svg:V.l(140,40,80,110)+'<g data-k="eold">'+V.l(140,40,200,110)+'</g><g data-k="eold2">'+V.l(200,110,240,185)+'</g>'+V.l(240,185,205,250)+V.l(240,185,280,250)+nd(140,40,5)+nd(80,110,2)+nd(200,110,8,{id:'old',c:'#fc6255'})+nd(240,185,12,{c:'#83c167'})+nd(205,250,10)+nd(280,250,15)+'<path data-k="dn" data-h d="M152 58Q262 80 250 164" fill="none" stroke="#ffff00" stroke-width="3"/><path data-k="up" data-h d="M226 172Q150 150 138 62" fill="none" stroke="#58c4dd" stroke-width="3"/>',vb:[320,280],w:270}});
V.teoria('th2','Question 2','Top-down and bottom-up: what are the differences? Is any extra structure needed? In which one is the complexity more apparent?',[
  '<b>Top-down:</b> recursive. It starts from the whole problem and asks for the smaller ones. It needs a <b>memo</b>, and it solves only the subproblems it meets.',
  '<b>Bottom-up:</b> loops. It fills a table from the smallest problem to the largest, in an order that <b>you</b> must know. The table takes the place of the memo.',
  'The complexity is clearer in the <b>bottom-up</b>: count the iterations of the loops. Here: about n² cells, up to n values of k in each, so O(n³).'],[
  B('Second question. ^Top-down is what we have just written: a recursive function that starts from the whole problem. It needs an extra structure, the memo, or it repeats the same work an enormous number of times.',sh('a0',c(0))),
  B('^Bottom-up turns it around: start from the smallest problems, and fill a table with loops. No recursion, but you must know in which order to go.',sh('a1',c(0))),
  B('^And the cost is easier to read in the bottom-up version, because you just count the loops. For our matrices: n squared pairs, and for each one up to n places to cut.',sh('a2',c(0)))
],{agap:14});
V.teoria('adv','Advanced','Which poor choices of the temperatures make simulated annealing as bad as greedy, or worse? How could you monitor the number of recursive calls?',[
  '<b>Always cold</b> (β too large from the start): only improvements are accepted. It is a greedy, and it stops in the first local minimum.',
  '<b>Always hot</b> (β too small until the end): almost everything is accepted. It wanders at random, and is worse than greedy.',
  '<b>Too fast</b> from hot to cold: it freezes wherever it happens to be.',
  'To count the calls: a counter that every call increases, for example a list or a dictionary passed as an argument, or a global variable.'],[
  B('The advanced ones. When is simulated annealing no better than greedy? ^When it is always cold: it only accepts improvements, so it is a greedy. ^When it is always hot it is even worse: it accepts everything, and wanders at random. ^Or when it cools down too quickly.',all(sh('a0',c(0)),sh('a1',c(1)),sh('a2',c(2)))),
  B('^And to count the calls, a counter is enough. We have already seen the result: from almost five million, to one hundred and twenty.',sh('a3',c(0)))
]);

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'Split the problem at its <em>last</em> step: the two parts are problems of the same kind.',cls:'mid',k:'a'},
  {p:'Look in the memo <b>before</b> the call, write in it <b>after</b>.',cls:'mid',k:'b'},
  {p:'Loops first, one line later: and check that they give the same number.',cls:'mid',k:'c'}
],[
  B('^Three things to keep. ^Split the problem at its last step. ^Look in the memo before the call, and write in it after. ^And when they ask for a vectorized version, write the loops first: they are your test.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
