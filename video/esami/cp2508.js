/* Computer Programming, exam of 27 August 2025, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia,moto}=V,c=(i,d)=>V.c(i,d),D=V.D.e8,R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',RD='#fc6255',OR='#ff862f';
V.lesson({n:'cp2508',label:'Exam of 27 August 2025',title:'Exam of 27 August 2025, solved',subject:'Computer Programming',poster:['fill',.96]});

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'27 August 2025',sub:'Counting the ways to give change, a wrong slope that changes everything, two theory questions.',say:'Computer Programming. The exam of the twenty-seventh of August, twenty twenty-five, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Coin change II.</strong> Dynamic programming, bottom-up, then with less memory. 7 tasks, 3 advanced.',k:'a'}],[{q:'Exercise 2',t:'<strong>Finite differences.</strong> The same optimization with two approximate gradients. 4 tasks.',k:'b'}]]},
  {q:'Theory',t:'Search in a BST; the Boltzmann weights.',k:'c',css:'max-width:640px'},
  {p:'For this exam there is no official solution in the material: the code here has been run on the tests of the file.',k:'d'}
],[
  B('^Counting the ways to pay an amount with some coins. ^Then a minimization, with two different approximations of the derivative. ^And two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2)))),
  B('^One note: for this exam I have no official solution. The code you will see is mine, and it passes all the tests of the file.',sh('d',c(0)))
]);

V.section('Coin change: the idea');
const coin=(x,y,v)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(v===5?21:v===2?18:15)+'" fill="'+(v===5?'#6b5a12':v===2?'#4d4d1c':'#5a3a1c')+'" stroke="'+(v===5?YE:v===2?'#d8d36b':OR)+'" stroke-width="2.2"/>'+V.t(x,y+6,v,{s:17,w:600}),line=(y,L,k)=>{let x=60;return V.g(k,L.map(v=>{const s=coin(x,y,v);x+=52;return s}).join(''))};
V.doc('problem',[
  {q:'The problem',t:'In how many ways can you make <code>amount</code> with these <code>coins</code>? You have as many copies as you want. The order does not count.'},
  {cols:[[{p:'amount = 5, coins = [1, 2, 5]',cls:'mid'},{p:'<b>4 ways</b>',cls:'big',k:'r'}],[{svg:line(30,[5],'a')+line(80,[2,2,1],'b')+line(130,[2,1,1,1],'d')+line(180,[1,1,1,1,1],'e'),vb:[330,206],w:340}]]},
  {p:'2 + 1 + 2 and 1 + 2 + 2 are the same way. We count <b>combinations</b>, not sequences.',k:'n'}
],[
  B('You have coins of one, two and five, as many as you want. In how many ways can you make five? ^Five. ^Two, two, one. ^Two and three ones. ^Five ones. Four ways.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)),sh('e',c(3)),sh('r',c(3,.8)))),
  B('^The order does not count: one, two, two is the same as two, one, two. This is the delicate point, and the table takes care of it by itself.',sh('n',c(0)))
]);
V.doc('idea',[
  {p:'Take the last coin of the list. Two kinds of ways:',cls:'mid'},
  {cols:[[{q:'Without it',t:'Make the same amount with the coins before it.',k:'a'}],[{q:'With at least one',t:'Put one on the table. The rest must be made, and you may use that coin <b>again</b>.',k:'b'}]]},
  {tex:R`⟦c|dp[i][a]⟧⟦d|\;=\;dp[i-1][a]⟧⟦e|\;+\;dp[i][\,a-\text{coin}_i\,]⟧`,size:30},
  {p:'Every way is in exactly one of the two groups: so we <b>add</b>, and nothing is counted twice.',k:'n'},
  {p:'Amount 0: one way, take nothing. No coins: zero ways.',k:'z'}
],[
  B('Look at the last coin of the list. All the ways split into two groups. ^Those that do not use it: same amount, one coin less. ^And those that use it at least once: take one away, and count the ways to make the rest.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^In symbols. ^The row above: without the coin. ^The same row, further left: with the coin. The same row, because you may use it again. If each coin could be used only once, it would be the row above, as in the subset sum.',all(sh('c',c(0)),sh('d',c(1)),sh('e',c(2)))),
  B('^The two groups have nothing in common, so we add. ^And the base case: zero can be made in one way, with nothing.',all(sh('n',c(0)),sh('z',c(1))))
]);
V.doc('fill',[
  {tab:{k:'t',cell:54,cw:74,fs:21,head:['0','1','2','3','4','5'],side:['no coins','[1]','[1, 2]','[1, 2, 5]'],cor:'amount',data:D.dp,hid:1}},
  {stack:[{k:'n0',rows:[{p:'first column: one way to make 0'}]},{k:'n1',rows:[{p:'only ones: always one way'}]},{k:'n2',rows:[{p:'3 with [1, 2]: <span class="or">1</span> without the 2, <span class="bl">1</span> with it (3 − 2 = 1) → <b>2</b>'}]},{k:'n3',rows:[{p:'5 with [1, 2]: <span class="or">1</span> + <span class="bl">2</span> (5 − 2 = 3) → <b>3</b>'}]},{k:'n4',rows:[{p:'5 with all: <span class="or">3</span> without the 5, <span class="bl">1</span> with it (5 − 5 = 0) → <span class="gr"><b>4</b></span>'}]}]}
],[
  B('Let us fill the table of the exam. ^The first column: all ones. ^No coins: zeros. ^With ones only, there is always exactly one way.',all(fila([['t:0,0','t:1,0','t:2,0','t:3,0']],c(0),0),sh('n0',c(0)),fila([[1,2,3,4,5].map(j=>'t:0,'+j)],c(1),0),fila([1,2,3,4,5].map(j=>'t:1,'+j),c(2),.25),hi0('n0',c(2)),sh('n1',c(2,.3)))),
  B('Now the two. One: the two is too large, copy from above. Two: two ways. ^Three: above there is one. ^Two boxes to the left, another one. ^Sum: two.',{run:all(fila(['t:2,1','t:2,2'],.8,1.6),hi0('n1',c(0)),mk('t:1,3','o',c(0)),mk('t:2,1','b',c(1)),fila(['t:2,3'],c(2),0),mk('t:2,3','g',c(2)),sh('n2',c(2)))}),
  B('Four: three. ^Five: one from above, plus two from the left. Three.',{run:all(mk(['t:1,3','t:2,1','t:2,3'],'',0),hi0('n2',0),fila(['t:2,4'],.4,0),mk('t:1,5','o',c(0)),mk('t:2,3','b',c(0,1)),fila(['t:2,5'],c(0,2),0),mk('t:2,5','g',c(0,2)),sh('n3',c(0,.6)))}),
  B('Last row: up to four, the five is too large, so just copy. ^And the last box: three from above, ^plus one, five steps to the left. ^Four. It is the answer.',{run:all(mk(['t:1,5','t:2,3','t:2,5'],'',0),hi0('n3',0),fila([1,2,3,4].map(j=>'t:3,'+j),.6,.35),mk('t:2,5','o',c(0)),mk('t:3,0','b',c(1)),fila(['t:3,5'],c(2),0),mk('t:3,5','g',c(2)),sh('n4',c(1)))})
]);

V.section('Tasks 1 to 4');
V.doc('t1',[
  {q:'Task 1',t:'Create the table as a list of lists full of zeros: one row for each coin, plus one; one column for each amount, from 0.'},
  {cols:[[{code:`
@a+ dp = [[0] * (amount + 1)
@a+       for _ in range(n + 1)]
`,size:17.5,head:'right'},{p:'<span class="gr">a new row at every turn</span>',k:'a1'}],[{code:`
@b+ dp = [[0] * (amount + 1)] * (n + 1)
`,size:17.5,head:'wrong'},{p:'<span class="rd">n + 1 times the <b>same</b> row</span>',k:'b1'}]],tpl:'.85fr 1fr',al:'start'},
  {tab:{k:'t',cell:36,cw:52,fs:16,data:[[0,0,0],[0,0,0],[0,0,0]]},k:'tt'},
  {p:'With the wrong one, <code>dp[0][0] = 1</code> changes every row at once.',k:'n'}
],[
  B('Task one. ^A list of zeros, repeated with a comprehension: n plus one rows, amount plus one columns.',all(sh(['a','a1'],c(0)))),
  B('^And now the most common mistake of this exercise. This line looks shorter and cleverer. But it repeats the same row, not a copy. ^Write one in the first row, and it appears in all of them.',all(sh(['b','b1'],c(0)),sh(['tt','n'],c(1,-.3)),testo(['t:0,0','t:1,0','t:2,0'],'1',c(1,.6)),mk(['t:0,0','t:1,0','t:2,0'],'r',c(1,.6))))
]);
V.doc('t24',[
  {q:'Tasks 2, 3, 4',t:'First column equal to 1. Then, for each cell: the case without the coin, and, if it fits, the case with it.'},
  {code:`
     for i in range(n + 1):
@a+         dp[i][0] = 1

     for i in range(1, n + 1):
         for a in range(1, amount + 1):
@b+             dp[i][a] = dp[i-1][a]
             if a >= coins[i-1]:
@d+                 dp[i][a] += dp[i][a - coins[i-1]]

     return dp[-1][amount]
`,size:18},
  {p:'Row i looks at <code>coins[i−1]</code>: row 0 means "no coins".',k:'n'}
],[
  B('^Task two: the first column. ^Task three: copy from the row above. ^Task four: if the coin fits, add the value on the left, in the same row.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)))),
  B('^Careful with the indices: row one is the first coin, which in the list has index zero. ^And that check, a greater or equal to the coin, is the one that was missing in the subset sum exam. Without it, a negative index would read from the end of the row.',all(sh('n',c(0)),luce('d',c(1))))
]);

V.section('Tasks 5 to 7: two rows are enough');
V.doc('t57',[
  {q:'Tasks 5, 6, 7',t:'Each cell only needs its own row and the one above. Keep two rows, not the whole table.'},
  {code:`
     dp = [0] * (amount + 1)
     dp[0] = 1
     for i in range(1, n + 1):
         nextDP = [0] * (amount + 1)
         nextDP[0] = 1
         for a in range(1, amount + 1):
@a+             nextDP[a] = dp[a]
             if a - coins[i-1] >= 0:
@b+                 nextDP[a] += nextDP[a - coins[i-1]]
@d+         dp = nextDP
     return dp[amount]
`,size:17},
  {stack:[{k:'n1',rows:[{p:'<code>dp</code> is the row above, <code>nextDP</code> the row we are writing.'}]},{k:'n2',rows:[{p:'Indentation matters: <code>dp = nextDP</code> goes <b>after</b> the inner loop, once for each coin.'}]},{k:'n3',rows:[{p:'Memory: from n · m to about 2 · m. The time does not change.'}]}]}
],[
  B('Now save memory. To write a row we look only at that row and at the one above. The others can go. ^D p is the old row, next D p the new one. ^Copy from above, ^and add from the left, in the new row.',all(sh('n1',c(0)),sh('a',c(1)),sh('b',c(2)))),
  B('^When the row is finished, it becomes the old one. ^One line, but it must be outside the inner loop: once for each coin, not for each amount.',all(sh('d',c(0)),luce('d',c(0,.6)),hi0('n1',c(1)),sh('n2',c(1,.2)))),
  B('^The computations are the same. What you save is memory. No copy is needed here, because at the next turn next D p is a new list.',all(hi0('n2',c(0)),sh('n3',c(0,.3))))
]);

V.section('Advanced: coins and polynomials');
V.doc('ogf',[
  {q:'Advanced',t:'A completely different road: a power series for each coin, then multiply them.'},
  {tex:R`⟦a|(1+x+x^2+x^3+x^4)⟧⟦b|\;(1+x^2+x^4)⟧`,size:26},
  {tex:R`⟦c|=1+x+2x^2+2x^3+⟧⟦d|3\,x^4⟧⟦e|+\dots⟧`,size:26},
  {p:'coins 1 and 2, amount 4: the term x<sup>4</sup> comes from <b>x<sup>4</sup>·1</b>, <b>x<sup>2</sup>·x<sup>2</sup></b>, <b>1·x<sup>4</sup></b>. That is 1+1+1+1, 1+1+2, 2+2.',k:'n'},
  {code:`
@f+     coef[0] = 1
     for c in coins:
         fac = np.zeros(amount+1, dtype=np.int64)
@g+         fac[::c] = 1
         coef = np.convolve(coef, fac)
@h+         coef = coef[:amount+1]
     return coef[-1]
`,size:16.5,k:'co'}
],[
  B('The advanced task is a beautiful trick. ^Write the coin of one as a sum of powers: zero coins, one coin, two coins. ^The coin of two jumps by two. ^Multiply: the exponents add up, like the values of the coins.',all(sh('a',c(0)),sh('b',c(1)),sh(['c','d','e'],c(2)))),
  B('^Look at x to the fourth. It appears three times: four ones, two ones and a two, two twos. The coefficient counts the ways. Three.',all(luce('d',c(0)),sh('n',c(0,.4)))),
  B('In code, ^the polynomial one: a one in the first place. ^The series of a coin: a one every c places, with a slice. Numpy multiplies polynomials with convolve. ^And after each product we cut the powers that are too high.',all(sh('co',0),sh('f',c(0)),sh('g',c(1)),sh('h',c(2))))
],{min:720});

V.section('Exercise 2: two derivatives');
V.doc('f12',[
  {q:'Exercise 2',t:'Study the effect of finite differences on an optimization. The function has many valleys.'},
  {tex:R`f(x)=(x+1)^2\,\big(1+\sin(2x)^2\big)`,size:28},
  {q:'Tasks 1, 2',t:'Write f. Then the forward and the centred difference, as closures on the step <code>h = 0.01</code>.',k:'q'},
  {code:`
 def f(x):
@a~     return 0.0 ¦     return (x + 1)**2 * (1 + np.sin(2*x)**2)

 def diff_fow(x):
@b~     return 0.0 ¦     return (f(x + h) - f(x)) / h

 def diff_cen(x):
@d~     return 0.0 ¦     return (f(x + h) - f(x - h)) / (2*h)
`,size:16.5,k:'co'}
],[
  B('Second exercise. This function is a parabola with waves on it. The global minimum is at minus one, where it is zero, but there are many other valleys.'),
  B('^Task one: ^use the functions of numpy, so that it works on arrays too. ^Task two: the forward difference, one step ahead. ^And the centred one, a step ahead and a step back. H is not an argument: it comes from outside. That is what closure means here.',all(sh(['q','co'],c(0)),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
]);
V.doc('t3',[
  {q:'Task 3',t:'Minimize from <code>x0 = 4.025</code>, forcing <code>minimize</code> to use our derivatives. Print position and value.'},
  {code:`
@a+ res_fow = minimize(f, x0, jac=diff_fow)
@b+ res_cen = minimize(f, x0, jac=diff_cen)
@d+ print("forward: ", res_fow.x, res_fow.fun)
@d+ print("centred: ", res_cen.x, res_cen.fun)
`,size:18.5},
  {tab:{k:'t',cell:42,cw:130,fs:18,head:['x min','f min'],side:['forward','centred'],data:[['4.663','32.38'],['−1.000','0.000']],hid:1}},
  {p:'Same function, same starting point, same method. Completely different answers.',k:'n'}
],[
  B('Task three. ^The argument is called jac, from Jacobian: here you give your own derivative. ^The same with the centred one. ^Then print.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)))),
  B('And here is the surprise. ^With the forward difference, it stops at four point six six, and the function is worth thirty-two. ^With the centred one it arrives at minus one, the true minimum. ^Everything else is equal. How is it possible?',all(fila([['t:0,0','t:0,1']],c(0),0),mk('t:0,1','r',c(0,.4)),fila([['t:1,0','t:1,1']],c(1),0),mk('t:1,1','g',c(1,.4)),sh('n',c(2))))
]);
const fp=D.fx.map((x,i)=>[x,D.fy[i]]),P0=V.plot({W:600,H:330,x:[-2,5],y:[0,62],xt:[-2,-1,0,1,2,3,4,5],yt:[0,20,40,60],xl:'x',yl:'f(x)',curves:[{k:'cu',d:fp,c:BL,w:3}],pts:[{k:'x0',x:4.025,y:D.f0,c:'#fff',r:6,l:'x0'},{k:'fw',x:D.fow[0],y:D.fow[1],c:RD,r:7,l:'forward',dy:24},{k:'ce',x:-1,y:0.3,c:GR,r:7,l:'centred',dy:-14},{k:'gd',x:D.gd[0],y:D.gd[1],c:OR,r:7,l:'gradient descent',dy:26}]});
V.doc('t4',[
  {q:'Task 4',t:'Plot f in [−2, 5], the starting point and the two minima, with labels.'},
  {svg:P0.svg,vb:P0.vb,w:560},
  {code:`
@z+ xs = np.linspace(-2, 5, 500); plt.plot(xs, f(xs))
@z+ plt.plot(x0, f(x0), "o", label="x0")
@z+ plt.plot(res_fow.x, res_fow.fun, "o", label="forward")
@z+ plt.plot(res_cen.x, res_cen.fun, "o", label="centred"); plt.legend()
`,size:15}
],[
  B('^Task four draws the picture, and the picture explains it. ^The starting point is almost at the top of a hill. ^The forward run fell into the nearest valley on the right. ^The centred run jumped all the way to the bottom.',all(sh('z',c(0,.4)),traccia('cu',c(0),1.8),sh('x0',c(1)),sh('fw',c(2)),sh('ce',c(3))))
]);
const zx=[...Array(81).keys()].map(i=>4.005+i*.0005),ff=x=>(x+1)**2*(1+Math.sin(2*x)**2),P1=V.plot({W:560,H:280,x:[4.012,4.04],y:[ff(4.0125)-.004,ff(4.0268)+.004],xt:[4.015,4.02,4.025,4.03,4.035],yt:[],fx:v=>v.toFixed(3),xl:'x, near the start',m:{l:22},curves:[{k:'cu',h:0,d:zx.map(x=>[x,ff(x)]),c:BL,w:3},{k:'sf',d:[[4.025,ff(4.025)],[4.035,ff(4.035)]],c:RD,w:3.4},{k:'sc',d:[[4.015,ff(4.015)],[4.035,ff(4.035)]],c:GR,w:3.4}],pts:[{k:'p0',h:0,x:4.025,y:ff(4.025),c:'#fff',r:6,l:'x0'},{k:'pf',x:4.035,y:ff(4.035),c:RD,r:5,l:'x0 + h',dy:22,dx:-6},{k:'pb',x:4.015,y:ff(4.015),c:GR,r:5,l:'x0 − h',dy:22,dx:12}]});
V.doc('why',[
  {p:'Zoom on the starting point: the top of the hill is just after it',cls:'mid'},
  {cols:[[{svg:P1.svg,vb:P1.vb,w:560}],[{p:'true slope: <b>+0.42</b>',cls:'l',k:'l0'},{p:'<span class="rd">forward: −0.57</span>, the wrong sign!',cls:'l',k:'l1'},{p:'<span class="gr">centred: +0.43</span>',cls:'l',k:'l2'},{p:'The error of the forward difference is about h, that of the centred one about h².',cls:'l',k:'l3'}]],tpl:'1.75fr 1fr'}
],[
  B('Zoom in. The top of the hill is a tiny step after the start. ^The true slope is still positive: the function is still going up.',sh('l0',c(0))),
  B('^But the forward difference looks one step ahead, beyond the top, and sees a descent. The sign is wrong, and so it goes to the right. ^The centred one looks on both sides, and gets it right.',all(sh(['sf','pf','l1'],c(0)),hi0(['sf'],c(1)),sh(['sc','pb','l2'],c(1)))),
  B('^In general, the forward difference makes an error proportional to h, the centred one to h squared. Here h is one hundredth: a hundred times smaller.',sh('l3',c(0)))
]);
V.doc('gd',[
  {q:'Question',t:'From this start, where would a naive gradient descent converge, with a small constant step and enough iterations?'},
  {svg:P0.svg.replace(/data-h/g,'').replace(/data-k="(cu|x0|fw|ce)"/g,'data-k="z$1"').replace('data-k="gd"','data-k="gd" data-h')+'<circle data-k="ball" data-h cx="0" cy="0" r="8" fill="#ff862f"/>',vb:P0.vb,w:560},
  {p:'To <b>x = 3.08</b>, with f = 16.90: the bottom of the first valley downhill.',k:'n'}
],[
  B('And a plain gradient descent? The slope at the start is positive, so it moves to the left. ^With small steps it cannot jump over anything: it slides into the first valley, and stays there.',{run:all(hi0(['zfw','zce'],.2),moto(s=>{const x=4.025-(4.025-D.gd[0])*s,e=V.els('ball')[0];e.style.opacity=1;e.setAttribute('cx',P0.X(x));e.setAttribute('cy',P0.Y(ff(x))-9)},c(0),3))}),
  B('^Three point zero eight, where the function is worth almost seventeen. Minimize did better only because its first step was long enough to jump over the valleys. It was lucky: it is not a guarantee.',all(sh('gd',c(0)),hi0('ball',c(0,.2)),sh('n',c(0,.4))))
]);
V.doc('t5',[
  {q:'Advanced',t:'Save the two trajectories, including x0, and plot them. One callback only, and a lambda.'},
  {code:`
@a+ def save(xk, path):
@a+     path.append(xk.copy())

@b+ path_fow, path_cen = [np.array([x0])], [np.array([x0])]
@d+ minimize(f, x0, jac=diff_fow, callback=lambda xk: save(xk, path_fow))
@d+ minimize(f, x0, jac=diff_cen, callback=lambda xk: save(xk, path_cen))
@e+ path_fow, path_cen = np.array(path_fow), np.array(path_cen)
@e+ plt.plot(path_fow, f(path_fow), "x"); plt.plot(path_cen, f(path_cen), "x")
`,size:16},
  {p:'centred: 4.025 → −1.106 → −1.076 → −1.005 → −0.999 → −1.000',k:'n'},
  {p:'<code>minimize</code> calls the callback with <b>one</b> argument. The lambda adds the second one: which list.',k:'m'}
],[
  B('The advanced task. Minimize can call a function of yours after each step: the callback. ^Ours saves the point in a list. ^The two lists start with x zero, because minimize does not report it.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^But the callback receives only the point, and our function wants the list too. Lambda again: same trick as always. ^Then arrays, and a plot with crosses.',all(sh('d',c(0)),sh('m',c(0,.8)),sh('e',c(1)))),
  B('^And you see the jump: from four, straight to minus one point one, in a single step.',sh('n',c(0)))
]);

V.section('Theory');
const nd=(x,y,k)=>'<g data-k="n'+k+'"><circle data-k="q'+k+'" cx="'+x+'" cy="'+y+'" r="21" fill="#12161a" stroke="#7d838c" stroke-width="2.4"/>'+V.t(x,y+6,k,{s:16})+'</g>';
V.teoria('th1','Question 1','In a BST, how do you check if a key is present? What is the cost? More or less than in an unsorted list, and why?',[
  'From the root, compare: equal, found; smaller, go <code>left</code>; larger, go <code>right</code>. If you reach <code>None</code>, it is not there.',
  'The cost is at most the <b>depth</b>. Balanced tree: about log₂ n. A thousand keys, 10 comparisons.',
  'Unsorted list: up to <b>n</b> comparisons, because looking at one element tells you nothing about the others.',
  'In a tree each comparison <b>discards a whole subtree</b>. But a tree that is a chain costs n, like the list.'],[
  B('Theory. ^You start from the root and compare: smaller, left; larger, right; until you find it or you fall off the tree.',sh('a0',c(0))),
  B('^One comparison for each level: the cost is the depth. In a balanced tree of a thousand keys, about ten. ^In a list without order you may need a thousand.',all(sh('a1',c(0)),sh('a2',c(1)))),
  B('^And here is the why, the point many people forget. Each comparison throws away an entire half of the tree. In the list you discard one element at a time. Say also when it goes wrong: a tree that is a chain is as slow as the list.',all(sh('a3',c(0)),dim(['n10','n14','n9','e10','e9','e14'],.15,c(0,.8))))
],{tpl:'1.6fr 1fr',agap:10,fig:{svg:V.l(170,36,90,104)+'<g data-k="e10">'+V.l(170,36,250,104)+'</g>'+V.l(90,104,48,172)+V.l(90,104,132,172)+'<g data-k="e14">'+V.l(250,104,292,172)+'</g><g data-k="e9">'+V.l(250,104,212,172)+'</g>'+nd(170,36,8)+nd(90,104,3)+nd(250,104,10)+nd(48,172,1)+nd(132,172,6)+nd(292,172,14)+nd(212,172,9)+V.t(90,232,'looking for 6',{s:15,f:YE}),vb:[340,244],w:290}});
const bz=T=>[0,1,2,3,4].map(k=>Math.exp(-k/T)),bar=(T,k,h)=>{const w=bz(T),z=w.reduce((a,b)=>a+b);return '<g data-k="'+k+'"'+(h?' data-h':'')+'>'+w.map((v,i)=>'<rect x="'+(40+i*56)+'" y="'+(190-v/z*190).toFixed(1)+'" width="42" height="'+(v/z*190).toFixed(1)+'" rx="4" fill="'+(k==='hot'?OR:BL)+'"/>').join('')+'</g>'};
V.teoria('th2','Question 2','Which function gives a probability weight to the configurations, depending on their cost? How does the temperature affect it?',[
  'The <b>Boltzmann</b> weight: the probability of a configuration is proportional to <b>exp(−c / T)</b>, that is exp(−β c).',
  '<b>High T:</b> the exponent is close to 0 for everybody. All the configurations are almost equally likely: we explore.',
  '<b>Low T:</b> the expensive ones become impossible, the probability concentrates on the minima.',
  'Annealing lowers T slowly: from exploring to choosing.'],[
  B('Second question. ^The function is the exponential of minus the cost, divided by the temperature. High cost, low probability.',sh('a0',c(0))),
  B('^When the temperature is high, the differences in cost hardly matter: everybody has a similar probability. ^When it is low, only the cheapest ones survive.',all(sh('a1',c(0)),sh('hot',c(0)),hi0('hot',c(1)),sh('cold',c(1,.3)),sh('a2',c(1)))),
  B('^And the idea of the algorithm is to go slowly from the first picture to the second.',sh('a3',c(0)))
],{tpl:'1.55fr 1fr',agap:10,fig:{svg:bar(6,'hot',1)+bar(.6,'cold',1)+V.l(30,190,322,190,'#7d838c')+[0,1,2,3,4].map(i=>V.t(61+i*56,210,i,{s:14,f:'#9aa1a8'})).join('')+V.t(176,232,'cost of the configuration',{s:14,f:'#c9c9c9'})+V.g('hot',V.t(210,40,'T = 6',{s:18,f:OR}))+V.g('cold',V.t(210,40,'T = 0.6',{s:18,f:BL})),vb:[340,240],w:300}});

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'To count, split into groups with <em>nothing in common</em>, then add.',cls:'mid',k:'a'},
  {p:'<code>[[0]*m]*n</code> is n times the same row. Use a comprehension.',cls:'mid',k:'b'},
  {p:'Near a hilltop, a small error in the slope can send you to the wrong side.',cls:'mid',k:'c'}
],[
  B('^To take away. ^To count, split the cases into groups with nothing in common, and add. ^A list times n repeats the same row: use a comprehension. ^And near a hilltop, a small error in the derivative is enough to send you to the wrong side.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
