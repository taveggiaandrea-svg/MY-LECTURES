/* Computer Programming, exam of 13 December 2023, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia}=V,c=(i,d)=>V.c(i,d),D=V.D.e4,R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd';
V.lesson({n:'cp2312',label:'Exam of 13 December 2023',title:'Exam of 13 December 2023, solved',subject:'Computer Programming',poster:['fill',.95]});

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'13 December 2023',sub:'Subset sum with dynamic programming, a hidden bug, a fit with twenty-one unknowns, two theory questions.',say:'Computer Programming. The exam of the thirteenth of December, twenty twenty-three, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Subset sum.</strong> Dynamic programming, bottom-up. 7 tasks, and a bug to find.',k:'a'}],[{q:'Exercise 2',t:'<strong>Fit a function</strong> of 20 variables. 3 tasks.',k:'b'}]]},
  {q:'Theory',t:'Is a search tree always worth it? What is a closure?',k:'c',css:'max-width:640px'}
],[
  B('^The first exercise is a table of trues and falses, filled bottom-up, with a bug hidden in the text of the exam itself. ^The second is a fit with twenty-one unknowns. ^And two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2))))
]);

V.section('Subset sum: the idea');
const bx=(i,v,k)=>'<g data-k="'+k+'"><rect x="'+(40+i*120)+'" y="26" width="92" height="64" rx="11" fill="#12161a" stroke="#4a545c" stroke-width="2"/>'+V.t(86+i*120,69,v,{s:32})+'</g>'+V.t(86+i*120,112,'v['+i+']',{s:15,f:'#8c8c8c'}),ring=(i,k,col)=>'<rect data-k="'+k+'" data-h x="'+(36+i*120)+'" y="22" width="100" height="72" rx="14" fill="none" stroke="'+col+'" stroke-width="4"/>';
V.doc('problem',[
  {q:'The problem',t:'Given positive integers <code>v</code> and a number <code>s</code>: is there a subset of <code>v</code> whose sum is exactly <code>s</code>? Which one?'},
  {svg:[3,7,2,10].map((v,i)=>bx(i,v,'n'+i)).join('')+ring(1,'r1',GR)+ring(3,'r3',GR)+ring(0,'r0',GR)+ring(2,'r2',GR),vb:[520,122],w:560},
  {stack:[{k:'t1',rows:[{p:'s = 17: yes, 7 + 10',cls:'mid'}]},{k:'t2',rows:[{p:'s = 5: yes, 3 + 2',cls:'mid'}]},{k:'t3',rows:[{p:'s = 21: <span class="rd">no</span>, whatever you try',cls:'mid'}]}]},
  {p:'Each number is in or out: 2<sup>n</sup> subsets. With 40 numbers, a thousand billion.',k:'m'}
],[
  B('Four numbers. Can you choose some of them, so that the sum is seventeen? ^Yes: seven and ten.',all(sh(['r1','r3','t1'],c(0)))),
  B('Five? ^Three and two. ^Twenty-one? No, whatever you try.',all(hi0(['r1','r3','t1'],0),sh(['r0','r2','t2'],c(0)),hi0(['r0','r2','t2'],c(1)),sh('t3',c(1,.3)))),
  B('And to say no, you have to be sure about all the subsets. ^Each number is in or out: with forty numbers there are a thousand billion of them. But if s is small, there is a better way.',sh('m',c(0)))
]);
V.doc('idea',[
  {p:'Two sizes shrink together: the <em>sum</em> and the <em>list</em>',cls:'mid'},
  {p:'<code>m[ss, j]</code> = can the first <code>j</code> numbers, <code>v[0:j]</code>, sum up to <code>ss</code>?'},
  {cols:[[{q:'Without the last one',t:'If it was already possible with <code>j−1</code> numbers, it still is.',k:'a'}],[{q:'With the last one',t:'Then the others must make the rest: <code>ss − v[j−1]</code>.',k:'b'}]]},
  {tex:R`⟦c|m[ss,j]⟧⟦d|\;=\;m[ss,\,j-1]⟧⟦e|\;\text{ or }\;m[\,ss-v_{j-1},\;j-1\,]⟧`,size:28},
  {p:'Zero is always possible: take nothing. So the first row is all True.',k:'z'}
],[
  B('We build a table of trues and falses. The box at row s s and column j answers this question: using only the first j numbers, can I make s s?'),
  B('Think about the last of those numbers. ^Either you do not need it, and then it was already possible without it. ^Or you use it, and then the others must make what is missing. Two smaller questions of the same kind.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^In symbols: ^the box on the left, ^or the box in a row above, at the rest, one column to the left. ^And the base case: zero is always possible, you take nothing.',all(sh('c',c(0)),sh('d',c(1)),sh('e',c(2)),sh('z',c(3))))
]);

V.section('Tasks 1 to 3: before the loops');
V.doc('t123',[
  {q:'Tasks 1, 2, 3',t:'Check that all entries are positive, without loops. Initialize <code>m</code> and <code>whence</code>. Fill the first row.'},
  {code:`
@a+     if not (v > 0).all():
@a+         raise Exception("all elements of v must be strictly positive")

@b~     m = 0. ¦     m = np.zeros((s+1, n+1), dtype=bool)
@d~     whence = 0. ¦     whence = -np.ones((s+1, n+1), dtype=int)

@e+     m[0, :] = True
`,size:18.5},
  {stack:[{k:'n1',rows:[{p:'<code>v &gt; 0</code> is an array of True and False. <code>.all()</code> asks if they are all True.'}]},{k:'n2',rows:[{p:'Rows: sums from 0 to s, so <b>s + 1</b>. Columns: how many numbers, from 0 to n, so <b>n + 1</b>. The shape is a tuple: two brackets.'}]},{k:'n3',rows:[{p:'For the sum 0 there is no last element: <code>whence</code> stays at −1.'}]}]}
],[
  B('Task one: only positive numbers. ^Compare the whole array with zero, and ask if they are all True. No loop.',all(sh('a',c(0)),sh('n1',c(0,.4)))),
  B('Task two: ^a table of False, with s plus one rows and n plus one columns. ^And whence, with the same shape, made of integers, full of minus one.',all(sh('b',c(0)),hi0('n1',c(0)),sh('n2',c(0,.3)),sh('d',c(1)))),
  B('^Task three: the whole first row is True. And whence stays at minus one there: to make zero you do not take anything.',all(sh('e',c(0)),hi0('n2',c(0)),sh('n3',c(0,.3))))
]);

V.section('Tasks 4 and 5: the forward pass');
V.doc('t45',[
  {q:'Tasks 4, 5',t:'Compute the rest and write the condition. Then update <code>m</code> and <code>whence</code> for the whole rest of the row, and skip to the next one.'},
  {code:`
     for ss in range(1, s+1):
         for j in range(1, n+1):
@a~             rest = 0 ¦             rest = ss - v[j-1]
@b~             if False: ¦             if m[rest, j-1]:
@d+                 m[ss, j:] = True
@e+                 whence[ss, j:] = j-1
@f+                 break
`,size:19},
  {stack:[{k:'n1',rows:[{p:'Column j looks at the number <code>v[j−1]</code>: column 0 means "no numbers".'}]},{k:'n2',rows:[{p:'What you can do with j numbers you can also do with more: fill the row to the right, all at once.'}]},{k:'n3',rows:[{p:'<code>whence</code>: the <b>last</b> number that you really need.'}]}]}
],[
  B('Task four. ^The rest is s s, minus the last number: v of j minus one, because column zero means no numbers at all. ^And the condition: can the others make the rest?',all(sh('a',c(0)),sh('n1',c(0,.4)),sh('b',c(1)))),
  B('^Task five: if yes, this box is True, and so are all those on its right. With more numbers you can only do more. So use a slice, from j to the end.',all(hi0('n1',c(0)),sh('d',c(0)),sh('n2',c(0,.4)))),
  B('^In whence, on the same slice, write j minus one: the last number we need. ^And break: this row is finished.',all(sh('e',c(0)),hi0('n2',c(0)),sh('n3',c(0,.3)),sh('f',c(1))))
]);
const T=i=>D.m[i].map(v=>v?'T':'F'),W=D.w5,wq=[[-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1],[-1,-1,-1,2,2],[-1,0,0,0,0],[-1,-1,-1,-1,-1],[-1,-1,-1,2,2]].map(r=>r.map(v=>v<0?'−1':v)),row=(t,i)=>[0,1,2,3,4].map(j=>t+':'+i+','+j);
V.doc('fill',[
  {p:'<code>v = [3, 7, 2, 10]</code> &nbsp; <code>s = 5</code>',cls:'p'},
  {cols:[[{p:'m',cls:'mid'},{tab:{k:'m',cell:42,cw:52,fs:17,head:['none','3','7','2','10'],side:['0','1','2','3','4','5'],cor:'ss',data:[0,1,2,3,4,5].map(T),hid:1}}],[{p:'whence',cls:'mid'},{tab:{k:'w',cell:42,cw:52,fs:17,head:['none','3','7','2','10'],data:wq,hid:1}}]],tpl:'1.1fr 1fr'},
  {stack:[{k:'p0',rows:[{p:'the sum 0: always'}]},{k:'p1',rows:[{p:'ss = 2, number 2: the rest is 0. <span class="gr">Yes.</span>'}]},{k:'p2',rows:[{p:'ss = 3, number 3: the rest is 0. <span class="gr">Yes</span>, and for every column after it.'}]},{k:'p3',rows:[{p:'ss = 5, number 2: the rest is 3, and with [3, 7] you can make 3. <span class="gr">Yes.</span>'}]}]}
],[
  B('Let us fill it: this is the example of the exam. ^Row zero, all True. ^Row one: nobody makes one.',all(fila([row('m',0).concat(row('w',0))],c(0),0),sh('p0',c(0)),fila([row('m',1).concat(row('w',1))],c(1),0),hi0('p0',c(1)))),
  B('^Row two. When we arrive at the number two, the rest is zero: True, and from there to the right. Whence says two: the index of that number.',all(fila([row('m',2).concat(row('w',2))],c(0),0),mk(['m:2,3','m:2,4','w:2,3','w:2,4'],'g',c(0,.4)),mk('m:0,2','y',c(0,.9)),sh('p1',c(0,.4)))),
  B('^Row three: already with the first number. ^Row four, nothing.',all(hi0('p1',0),mk('m:0,2','',0),fila([row('m',3).concat(row('w',3))],c(0),0),mk(['m:3,1','m:3,2','m:3,3','m:3,4','w:3,1','w:3,2','w:3,3','w:3,4'],'g',c(0,.4)),sh('p2',c(0,.3)),fila([row('m',4).concat(row('w',4))],c(1),0))),
  B('^Row five. With three: the rest is two, and with no numbers you cannot make two. With seven: too large. With the number two, the rest is three: ^look at row three, one column to the left. True. So five is possible.',{run:all(hi0('p2',0),fila([row('m',5).concat(row('w',5))],c(0),0),mk(['m:5,3','m:5,4','w:5,3','w:5,4'],'g',c(1,.9)),mk('m:3,2','y',c(1)),sh('p3',c(1)))}),
  B('The answer to the whole problem is in the last box: all the sum, all the numbers.',all(mk('m:3,2','g',0),mk('m:5,4','y',.4)))
]);

V.section('Tasks 6 and 7: the answer, and the subset');
V.doc('t67',[
  {q:'Tasks 6, 7',t:'Return <code>None</code> if there is no solution. Otherwise rebuild the list of indices from <code>whence</code>.'},
  {cols:[[{code:`
@a+     if not m[s, n]:
@a+         return None

@b+     inds = []
@b+     r = s
@b+     j = n
@d+     while whence[r, j] != -1:
@e+         j = whence[r, j]
@f+         r -= v[j]
@g+         inds.append(j)
@h+     inds.reverse()
     return inds
`,size:16.5}],[{tab:{k:'w',cell:36,cw:46,fs:15,head:['none','3','7','2','10'],side:['0','1','2','3','4','5'],cor:'r',data:wq}},{stack:[{k:'s1',rows:[{p:'r = 5, j = 4 &nbsp;→&nbsp; index <b>2</b>, the number 2'}]},{k:'s2',rows:[{p:'r = 3, j = 2 &nbsp;→&nbsp; index <b>0</b>, the number 3'}]},{k:'s3',rows:[{p:'r = 0: −1, stop. &nbsp;<span class="gr">inds = [0, 2]</span>'}]}]}]],tpl:'1.05fr 1fr'}
],[
  B('^Task six. The last box is False: no solution, return None.',all(sh('a',c(0)),luce('a',c(0,.6)))),
  B('^Task seven: walk backwards, with two running numbers: r, what is still missing, and j, how many numbers we may still use. ^We start from the corner, and go on until we find the sentinel.',all(luce([],c(0)),sh('b',c(0)),sh('d',c(1)))),
  B('^Whence at five, four, is two: we need the number at index two. ^Take it away from the rest: five minus two is three. ^Write it down.',all(sh('e',c(0)),mk('w:5,4','y',c(0)),sh('s1',c(0,.3)),sh('f',c(1)),sh('g',c(2)))),
  B('^Now we are at row three, column two. Whence says zero: the first number. The rest is zero. ^And there we find minus one: stop. ^Reverse, and we have indices zero and two. Three plus two, five.',all(mk('w:5,4','',c(0)),mk('w:3,2','y',c(0)),hi0('s1',c(0)),sh('s2',c(0,.3)),mk('w:3,2','',c(1)),mk('w:0,0','y',c(1)),hi0('s2',c(1)),sh('h',c(2)),sh('s3',c(2)))),
  B('Notice that j becomes the index of the number just used. In the new column that number is no longer allowed: so you never take the same one twice.')
]);

V.section('Advanced: the hidden bug');
const T5=D.m5.map(r=>r.map(v=>v?'T':'F'));
V.doc('bug',[
  {q:'Advanced',t:'There is a subtle bug in the core of the algorithm, hidden also in the description. Find it.'},
  {cols:[[{tab:{k:'m',cell:42,cw:52,fs:17,head:['none','3','7','2','10'],side:['0','1','2','3','4','5'],cor:'ss',data:T5}}],[{p:'ss = 4, number 7:',cls:'l',k:'a'},{p:'<code>rest = 4 − 7 = −3</code>',cls:'l',k:'b'},{p:'<code>m[−3, 1]</code> in numpy is the <b>third row from the bottom</b>: row 3. And it is True!',cls:'l',k:'d'},{p:'So the table says: "4 is possible". <span class="rd">It is not.</span>',cls:'l',k:'e'}]],tpl:'1fr 1.15fr'},
  {code:`
             rest = ss - v[j-1]
@f+             if rest < 0:
@f+                 continue
`,size:18,k:'fx'}
],[
  B('Now the bug. The table we have just seen is the right one. This is what the code really computes, on the same example. Look at rows one and four: they say True, and nobody can make one, or four, with these numbers.',mk(['m:1,2','m:1,3','m:1,4','m:4,2','m:4,3','m:4,4'],'r',1)),
  B('What happened? ^Take four, and the number seven. ^The rest is minus three. It should be impossible: seven is too large. ^But in numpy a negative index counts from the end. Row minus three is row three, and there we find True.',all(sh('a',c(0)),mk('m:4,2','y',c(0)),sh('b',c(1)),sh('d',c(2)),mk('m:3,1','y',c(2,.6)))),
  B('^No error, no warning, and in this example even the final answer is right. With other sums the program finds subsets that do not exist, or it crashes because the index is too far.',sh('e',c(0))),
  B('^The cure is one check: if the rest is negative, continue. This number is too large, try the next one. The lesson is worth more than the points: when you compute an index, ask yourself if it can become negative.',all(sh('fx',c(0)),sh('f',c(0,.3))))
]);

V.section('Exercise 2: twenty-one unknowns');
V.doc('f',[
  {q:'Exercise 2',t:'Thirty data points, each with 20 coordinates. Fit them with this function: the unknowns are <code>w</code> and <code>b</code>.'},
  {tex:R`f(x;w,b)=⟦a|\tanh⟧\Big(⟦b|\sum_{i=0}^{n-1} w_i x_i⟧⟦c|+b⟧\Big)`,size:30},
  {q:'Task 1',t:'Complete the definition, without <code>for</code> loops.',k:'q'},
  {code:`
 def f(x, w, b):
     assert len(w) == len(x)
@r~     return 0. ¦     return np.tanh(np.dot(w, x) + b)
`,size:19,k:'co'},
  {p:'Test in the file: three ones, three ones, b = 0.5 → tanh(3.5) = 0.99818',k:'n'}
],[
  B('Second exercise. ^A weighted sum of the twenty coordinates, ^plus a constant, ^all inside a hyperbolic tangent, which squeezes the result between minus one and one. It is a neural network with a single neuron.',all(sh('b',c(0)),sh('c',c(1)),sh('a',c(2)))),
  B('^Task one. ^The weighted sum is a dot product. Plus b, inside tanh. ^Check with the test: three plus one half, tanh of three point five.',all(sh(['q','co'],c(0)),sh('r',c(1)),sh('n',c(2))))
]);
V.doc('t2',[
  {q:'Task 2',t:'<code>fit_error(z, x_train, y_train)</code>: <code>z</code> contains <code>w</code> followed by <code>b</code>. Use a comprehension for the predictions, then one vectorized expression.'},
  {code:`
@a+     w = z[:-1]
@a+     b = z[-1]
@b+     num_points = len(y_train)
@b+     y_pred = np.array([f(x_train[i,:], w, b) for i in range(num_points)])
@d+     return np.sum((y_pred - y_train)**2) / num_points
`,size:18},
  {svg:[...Array(21).keys()].map(i=>'<rect x="'+(20+i*34)+'" y="18" width="31" height="34" rx="5" fill="'+(i<20?'#153643':'#4a2a10')+'" stroke="'+(i<20?BL:'#ff862f')+'" stroke-width="1.6"/>').join('')+V.t(20+10*34,76,'w = z[:-1], 20 numbers',{s:15,f:BL})+V.t(20+20*34+14,76,'b = z[-1]',{s:15,f:'#ff862f'}),vb:[760,88],w:720,k:'z'}
],[
  B('Task two: the mean squared error. The unknowns arrive in a single array, z. ^Everything except the last one is w. The last one is b.',all(sh('a',c(0)),sh('z',c(0)))),
  B('^A comprehension: for each point, one row of the training matrix, one prediction. Then into an array. ^And the usual line: differences, squares, sum, divided by the number of points.',all(sh('b',c(0)),sh('d',c(1))))
]);
const X=[...Array(20).keys()],P0=V.plot({W:560,H:270,x:[-.7,19.7],y:[-2.6,2.8],xt:[0,5,10,15],yt:[-2,-1,0,1,2],xl:'component of w',yl:'value',pts:X.map(i=>({k:'t',x:i,y:D.wt[i],r:6.5,c:'#ff862f'})).concat(X.map(i=>({k:'o',x:i,y:D.w_0[i],r:3.6,c:'#fff'})))});
V.doc('t3',[
  {q:'Task 3',t:'Join the starting values in <code>z0</code>, call <code>minimize</code>, extract and print <code>w_opt</code> and <code>b_opt</code> next to the true ones.'},
  {code:`
@a+ z0 = np.append(w0, b0)
@b+ sol = minimize(lambda z: fit_error(z, x_train, y_train), z0)
@d+ w_opt, b_opt = sol.x[:-1], sol.x[-1]
@d+ print(w_opt, w_true, b_opt, b_true)
`,size:18},
  {cols:[[{svg:P0.svg,vb:P0.vb,w:620}],[{p:'<span class="or">orange:</span> the true weights',cls:'l',k:'l1'},{p:'<b>white:</b> the ones we found',cls:'l',k:'l2'},{p:'largest difference: 0.05',cls:'l',k:'l3'},{p:'b: true 1.51, found 1.42',cls:'l',k:'l4'}]],tpl:'2fr 1fr'}
],[
  B('Task three. ^Join w and b in one array. ^Minimize, with a lambda of z only. ^And split the result in the same way: all but the last, and the last.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)))),
  B('^In orange, the twenty true weights. ^In white, the ones we have found. ^They differ by five hundredths at most, ^and b by nine hundredths. With thirty points and twenty-one unknowns, it is a very good result.',all(sh(['t','l1'],c(0)),sh(['o','l2'],c(1)),sh('l3',c(2)),sh('l4',c(3))))
]);

V.section('Theory');
const n2=(x,y,k)=>V.cir(x,y,14,'#12161a',' stroke="#7d838c" stroke-width="2"')+V.t(x,y+5,k,{s:12.5});
V.teoria('th1','Question 1','Is it always worth storing data in a BST, if you need predecessor and successor? What determines the gain compared with a list? What are the trade-offs?',[
  '<b>Not always.</b> Predecessor and successor cost at most the <b>depth</b> of the tree.',
  'Balanced tree: about log₂ n. For a million keys, 20 steps. An unsorted list: you look at all n.',
  'But if the keys arrive in order the tree becomes a <b>chain</b>: depth n, no gain.',
  '<b>Trade-offs:</b> more memory (three references for each node), no direct access by position, more complicated code. If the data never change, a sorted array is better.'],[
  B('Theory. Is a search tree always worth it? ^No. Successor and predecessor walk along one branch, so what counts is the depth.',sh('a0',c(0))),
  B('^If the tree is balanced, the depth is about the logarithm of n: twenty steps for a million keys. In an unsorted list, you look at all of them. ^But if the keys arrive already in order, every new one goes to the right. The tree is a chain, and you have gained nothing.',all(sh('a1',c(0)),sh('bt',c(0)),sh('a2',c(1)),sh('ct',c(1)))),
  B('^And you pay something in any case: memory for the references, no access by position, more delicate code. If the data do not change, sort them once in an array.',sh('a3',c(0)))
],{tpl:'1.7fr 1fr',agap:9,fig:{svg:V.g('bt',V.l(90,26,50,66)+V.l(90,26,130,66)+V.l(50,66,30,106)+V.l(50,66,70,106)+V.l(130,66,110,106)+V.l(130,66,150,106)+n2(90,26,4)+n2(50,66,2)+n2(130,66,6)+n2(30,106,1)+n2(70,106,3)+n2(110,106,5)+n2(150,106,7)+V.t(90,144,'depth 3',{s:14,f:GR}))+V.g('ct',[0,1,2,3,4,5].map(i=>V.l(196+i*19,26+i*34,215+i*19,60+i*34)).join('')+[0,1,2,3,4,5,6].map(i=>n2(196+i*19,26+i*34,i+1)).join('')+V.t(226,262,'depth 7',{s:14,f:'#fc6255'})),vb:[340,272],w:280}});
V.teoria('th2','Question 2','What is a closure, and when can it be useful? Which syntax creates one "on the fly"?',[
  'A function that uses variables of the place where it was <b>defined</b>, and carries them along.',
  'Useful to <b>reduce the number of arguments</b>: <code>minimize</code> wants a function of the unknowns only, our cost also needs the data.',
  'On the fly: <code>lambda</code>.'],[
  B('Second question: closures. ^A function that remembers variables from the place where it was born. ^It is useful when somebody wants a function with one argument, and yours has three. Minimize is the perfect example.',all(sh('a0',c(0)),sh('a1',c(1)))),
  B('^And you have just written one: ^lambda z, fit error of z and the data. The data are not arguments: the function carries them with it.',all(sh('a2',c(0)),sh('co',c(1))))
],{fig:{code:`
 # x_train, y_train: defined here
 lambda z: fit_error(z,
                     x_train,
                     y_train)
`,size:16,k:'co'},tpl:'1.35fr 1fr'});
V.teoria('adv','Advanced','Why is there no universal choice of the temperatures in simulated annealing? How do you find suitable β? How do they affect the moves?',[
  'What counts is the product <b>β · Δc</b>, and the typical Δc depends on the problem, and even on the units: kilometres or metres.',
  'Try, and look at the <b>acceptance rate</b>: at the first β it should be high, at the last one close to zero.',
  'Small β: almost every move is accepted, the chain explores. Large β: only improvements, it goes down to the nearest minimum.'],[
  B('The advanced question. Why no universal temperature? ^Because in the exponential there is beta times the change of cost. If you measure the distances in metres instead of kilometres, every change is a thousand times larger, and the same beta is a completely different temperature.',sh('a0',c(0))),
  B('^So you look for a range with a few trials, watching the acceptance rate: high at the beginning, almost zero at the end. ^With a small beta the chain explores, with a large one it only goes down.',all(sh('a1',c(0)),sh('a2',c(1))))
],{agap:14});

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'"With the last one, or without it?" It is the question behind many tables.',cls:'mid',k:'a'},
  {p:'A negative index is not an error for numpy. <em>You</em> must check it.',cls:'mid',k:'b'},
  {p:'All the unknowns in one array <code>z</code>, and <code>z[:-1]</code>, <code>z[-1]</code> to take them back.',cls:'mid',k:'c'}
],[
  B('^To take away. ^With the last one, or without it: this question fills many tables. ^A negative index is not an error for numpy, so you have to check it yourself. ^And put all the unknowns in one array, then take them back with slices.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
