/* Computer Programming, exam of 14 December 2022, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia}=V,c=(i,d)=>V.c(i,d),D=V.D.e1;
V.lesson({n:'cp2212',label:'Exam of 14 December 2022',title:'Exam of 14 December 2022, solved',subject:'Computer Programming',poster:['back',.97]});

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'14 December 2022',sub:'Word break with dynamic programming, a trajectory to fit, two theory questions.',say:'Computer Programming. The exam of the fourteenth of December, twenty twenty-two, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Word break.</strong> Dynamic programming, bottom-up. 5 tasks, 2 advanced.',k:'a'}],[{q:'Exercise 2',t:'<strong>Fit a trajectory.</strong> scipy and minimize. 3 tasks.',k:'b'}]]},
  {q:'Theory',t:'Two short questions, and two advanced ones to leave for last.',k:'c',css:'max-width:640px'},
  {p:'The code is almost complete. You fill the holes, one test at a time.',k:'d'}
],[
  B('There are three parts. ^The first exercise is dynamic programming, bottom-up, with five small tasks. ^The second is a fit with minimize. ^Then two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2)))),
  B('The code is already there, almost complete. ^You fill the holes, and after each task a test tells you if you can go on. The advanced parts come last, and only if everything else is done.',sh('d',c(0)))
]);

V.section('Word break: the idea');
const w='carrottenure',cx=i=>40+i*66,strip=()=>[...w].map((q,i)=>'<rect x="'+cx(i)+'" y="40" width="60" height="54" rx="8" fill="#12161a" stroke="#2c343b" stroke-width="1.5"/>'+V.t(cx(i)+30,76,q,{s:26,m:1})+V.t(cx(i)+30,114,i,{s:13,f:'#8c8c8c'})).join(''),
 br=(k,a,b,c2,t,y)=>V.g(k,'<rect x="'+(cx(a)-3)+'" y="'+(y||37)+'" width="'+((b-a)*66)+'" height="60" rx="11" fill="'+c2+'" fill-opacity=".16" stroke="'+c2+'" stroke-width="2.6"/>'+V.t(cx(a)+(b-a)*33-3,26,t,{s:16,f:c2,w:600}));
V.doc('problem',[
  {q:'The problem',t:'Given a dictionary, is it possible to split a string into valid words, with no letter left out? And how?'},
  {p:'<code>words = ["car", "carrot", "rotten", "cat", "cart", "tenure", "create"]</code>'},
  {svg:strip()+br('g1',0,6,'#83c167','carrot')+br('g2',6,12,'#83c167','tenure')+br('r1',0,3,'#ff862f','car')+br('r2',3,9,'#ff862f','rotten')+br('r3',9,12,'#fc6255','ure ?'),vb:[868,124],w:868},
  {stack:[{k:'t1',rows:[{p:'<span class="gr">carrot + tenure</span>: it works.'}]},{k:'t2',rows:[{p:'<span class="or">car + rotten</span> also fits, but <span class="rd">ure</span> is left alone.'}]}]}
],[
  B('Here is the problem. You have a dictionary, and a string with no spaces: carrottenure. Can you split it into words, using every letter?'),
  B('^Carrot, ^then tenure. ^Yes.',all(sh('g1',c(0)),sh('g2',c(1)),sh('t1',c(2)))),
  B('But a greedy reading can go wrong. ^Car is a word, ^and rotten is a word. ^Then you are left with u, r, e, and you are stuck. So we cannot just take the first word that fits.',{run:all(hi0(['g1','g2','t1'],0),sh('r1',c(0)),sh('r2',c(1)),sh('r3',c(2)),sh('t2',c(2,.4)))})
]);
V.doc('recursion',[
  {p:'Ask it about every beginning of the string',cls:'mid'},
  {p:'<code>r[i]</code> = can the first <code>i</code> letters, <code>s[:i]</code>, be split into words?'},
  {tex:String.raw`⟦a|r[i] = \text{True}⟧\quad⟦b|\text{if, for some } j<i,⟧\quad⟦c|r[j]⟧\;⟦d|\text{ and }⟧\;⟦e|s[j{:}i] \in \text{dictionary}⟧`,size:27},
  {svg:'<rect x="40" y="20" width="420" height="56" rx="10" fill="#153643" stroke="#58c4dd" stroke-width="2" data-k="left" data-h/>'+V.g('leftt',V.t(250,55,'already solved: r[j] is True',{s:18}))+'<rect x="470" y="20" width="250" height="56" rx="10" fill="#4a2a10" stroke="#ff862f" stroke-width="2" data-k="right" data-h/>'+V.g('rightt',V.t(595,55,'one word: s[j:i]',{s:18}))+V.g('jj',V.t(40,100,'0',{s:15,f:'#8c8c8c'})+V.t(465,100,'j',{s:18,f:'#ffff00',w:600})+V.t(720,100,'i',{s:18,f:'#ffff00',w:600})),vb:[760,108],w:760},
  {p:'Base case: the empty string is fine, <code>r[0] = True</code>.',k:'base'}
],[
  B('Dynamic programming asks a smaller question, many times. Can the first i letters be split? Call the answer r of i.'),
  B('^It is true ^if there is a cutting point j, smaller than i, such that ^the part before j can already be split, ^and the piece from j to i is a word.',all(sh('a',c(0)),sh(['b','jj'],c(1)),sh(['c','left','leftt'],c(2)),sh(['d','e','right','rightt'],c(3)))),
  B('The left part is a smaller problem of the same kind, and we have already solved it. ^And it all starts from the empty string, which is fine by definition: r of zero is True.',sh('base',c(0)))
]);

V.section('The forward pass: tasks 1, 2, 3');
V.doc('task1',[
  {q:'Task 1',t:'<code>r</code> and <code>whence</code> start as arrays of <code>0.0</code>. Make <code>r</code> boolean, all False except <code>r[0]</code>; make <code>whence</code> integer, filled with −1.'},
  {code:`
@a~     r = np.zeros(n+1) ¦     r = np.zeros(n+1, dtype=bool)
@b+     r[0] = True
@c~     whence = np.zeros(n+1) ¦     whence = -np.ones(n+1, dtype=int)
`,size:20,w:1},
  {p:'<code>whence[i]</code> will remember <em>where</em> the last word of <code>s[:i]</code> starts. −1 means: not found.',k:'n1'},
  {p:'Why n+1 entries? One for each length: 0, 1, 2, …, n.',k:'n2'}
],[
  B('Task one: initialize. At the start both arrays are full of zeros, as floats. ^We want r to be boolean: a zero becomes False. ^Then the base case, True.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^Whence is made of integers, and starts at minus one. It will remember where the last word begins. ^Minus one is the sentinel: it means, no way found. Zero would not do, because zero is a perfectly good starting point.',all(sh('c',c(0)),sh('n1',c(1)))),
  B('^And why n plus one entries, for n letters? Because we need one for each length, from zero to n. The answer to the whole problem will be in the last one.',sh('n2',c(0)))
]);
V.doc('task3',[
  {q:'Task 3',t:'Fix the condition in the <code>if</code>, and store the breaking point in <code>whence</code>.'},
  {code:`
@i=     for i in range(1, n+1):
@j=         for j in range(i):
@a~             if False:  # CORRECT THIS ¦             if r[j] and (s[j:i] in dictionary):
@t=                 r[i] = True
@w+                 whence[i] = j
@k=                 break
`,size:20},
  {stack:[{k:'x1',rows:[{p:'<code>dictionary</code> is a <b>set</b>: asking "is it in there?" costs the same for ten words or ten thousand.'}]},{k:'x2',rows:[{p:'<code>break</code>: one way is enough. Go on to the next length.'}]}]}
],[
  B('Task three is the heart of it. ^The outer loop goes through the lengths. ^The inner loop tries every cutting point before i.',all(luce('i',c(0)),luce('j',c(1)))),
  B('^The condition is exactly our formula: r of j, and the piece from j to i is in the dictionary. ^The dictionary is a set, so this check is very fast, however many words there are.',{run:all(luce([],0),sh('a',c(0)),luce('a',c(0,.7)),sh('x1',c(1)))}),
  B('^When it works, we also write down j. Without this line we would know that the string can be split, but not how. ^Then break: one way is enough.',all(sh('w',c(0)),luce('w',c(0,.7)),hi0('x1',c(1)),luce('k',c(1)),sh('x2',c(1,.3))))
]);
const R=D.whence.map((v,i)=>i===0||v>=0?'T':'F'),hd=[...Array(13).keys()];
V.doc('trace',[
  {p:'<code>s = "carrottenure"</code>',cls:'p',g:'st'},
  {tab:{k:'t',cell:44,cw:54,fs:17,head:hd.map(i=>i),side:['s[i−1]','r[i]','whence[i]'],data:[['',...w],R,D.whence.map(v=>v<0?'−1':v)],hid:1,on:[...Array(12).keys()].map(i=>'0,'+(i+1))}},
  {stack:[{k:'p1',rows:[{p:'i = 3: j = 0, and <em>car</em> is a word.'}]},{k:'p2',rows:[{p:'i = 6: j = 0, and <em>carrot</em> is a word.'}]},{k:'p3',rows:[{p:'i = 9: j = 3. <code>r[3]</code> is True, and <em>rotten</em> is a word.'}]},{k:'p4',rows:[{p:'i = 12: j = 6. <code>r[6]</code> is True, and <em>tenure</em> is a word.'}]}]},
  {q:'Task 2',t:'Return a tuple: is the string breakable? and the <code>whence</code>.',k:'q2'},
  {code:`@r~     return None ¦     return r[-1], whence`,size:20,k:'q2c'}
],[
  B('Let us run it. ^The base case. ^One letter, two letters: nothing. ^Three letters: car is a word, starting at zero.',{run:all(fila([['t:1,0','t:2,0']],c(0),0),fila([['t:1,1','t:2,1'],['t:1,2','t:2,2']],c(1),.7),fila([['t:1,3','t:2,3']],c(2),0),mk(['t:1,3','t:2,3'],'g',c(2,.3)),sh('p1',c(2,.3)))}),
  B('^Four, five, nothing. ^Six: with j equal to zero we find carrot. So whence is zero.',{run:all(fila([['t:1,4','t:2,4'],['t:1,5','t:2,5']],c(0),.6),hi0('p1',c(1)),fila([['t:1,6','t:2,6']],c(1),0),mk(['t:1,6','t:2,6'],'g',c(1,.3)),sh('p2',c(1,.4)))}),
  B('^At nine, the first j that works is three: r of three is True, and rotten is a word. This is the wrong road we saw before. The table keeps it, no harm done.',{run:all(hi0('p2',.0),fila([['t:1,7','t:2,7'],['t:1,8','t:2,8'],['t:1,9','t:2,9']],c(0,-.6),.5),mk(['t:1,9','t:2,9'],'g',c(0,.7)),mk(['t:1,3'],'y',c(0,1.4)),sh('p3',c(0,.7)))}),
  B('^And at twelve: r of six is True, and tenure is a word. The last entry is True. The string can be split.',{run:all(hi0('p3',0),mk('t:1,3','g',0),fila([['t:1,10','t:2,10'],['t:1,11','t:2,11'],['t:1,12','t:2,12']],c(0,-.6),.5),mk(['t:1,12','t:2,12'],'g',c(0,.7)),mk('t:1,6','y',c(0,1.3)),sh('p4',c(0,.7)))}),
  B('^That gives task two for free. The function must return two things: ^the last value of r, and the whole of whence.',all(hi0('p4',c(0)),sh(['q2','q2c'],c(0)),sh('r',c(1))))
]);

V.section('The way back: tasks 4 and 5');
V.doc('task4',[
  {q:'Task 4',t:'In <code>add_spaces</code>: use <code>whence</code>, and in particular its last entry, to check whether <code>s</code> is <em>not</em> breakable.'},
  {code:`
@a~     if True:  # ADJUST THIS ¦     if whence[n] < 0:
         print("The string cannot be broken down in words from the dictionary!")
         return None
`,size:17},
  {p:'The function receives only <code>s</code> and <code>whence</code>, not <code>r</code>. The sentinel −1 says it all.',k:'n'}
],[
  B('Now the way back. Task four: stop if there is no solution. ^The function does not receive r, only whence. But the sentinel is enough: ^if the last entry is still minus one, no word ends there.',all(sh('n',c(0)),sh('a',c(1))))
]);
const bx=i=>30+i*64;
V.doc('back',[
  {q:'Task 5',t:'Collect in <code>word_positions</code> the index of the first letter of every word. Start from the end.'},
  {svg:D.whence.map((v,i)=>'<g data-k="b'+i+'"><rect x="'+bx(i)+'" y="74" width="58" height="50" rx="8" fill="'+(i===12||i===6||i===0?'#12161a':'#12161a')+'" stroke="#2c343b" stroke-width="1.5"/>'+V.t(bx(i)+29,106,v<0?'−1':v,{s:20,f:v<0?'#6d747b':'#fff'})+'</g>'+V.t(bx(i)+29,142,i,{s:13,f:'#8c8c8c'})).join('')+V.g('ar1',V.fr(bx(12)+29,72,bx(6)+29,70,'#ffff00',{b:.26,w:3}))+V.g('ar2',V.fr(bx(6)+29,72,bx(0)+29,70,'#ffff00',{b:.26,w:3}))+V.g('m12','<rect x="'+bx(12)+'" y="74" width="58" height="50" rx="8" fill="none" stroke="#ffff00" stroke-width="3"/>')+V.g('m6','<rect x="'+bx(6)+'" y="74" width="58" height="50" rx="8" fill="none" stroke="#ffff00" stroke-width="3"/>')+V.g('m0','<rect x="'+bx(0)+'" y="74" width="58" height="50" rx="8" fill="none" stroke="#ffff00" stroke-width="3"/>'),vb:[868,150],w:868},
  {cols:[[{code:`
     j = n
@a+     while j > 0:
@b+         j = whence[j]
@c+         word_positions.append(j)
@d+     word_positions.reverse()
`,size:18}],[{p:'<code>word_positions</code>',cls:'p'},{stack:[{k:'l1',rows:[{p:'<b>[6]</b>',cls:'mid'}]},{k:'l2',rows:[{p:'<b>[6, 0]</b>',cls:'mid'}]},{k:'l3',rows:[{p:'<b>[0, 6]</b>',cls:'mid'}]}]},{p:'<span class="gr">carrot tenure</span>',cls:'mid',k:'fin'}]],tpl:'1.3fr 1fr'},
  {p:'In <code>test5</code> of the file: <code>s_ = add_spaces(s_, whence)</code> → <code>add_spaces(s, whence)</code>',k:'ty'}
],[
  B('Task five: read the solution backwards. ^We stand at the end, position twelve. ^Whence says six: the last word starts there. Write six.',all(sh('m12',c(0)),sh(['a','b','c'],c(1,-.4)),sh('ar1',c(1)),sh('m6',c(1,.6)),sh('l1',c(1,1)))),
  B('Now six is our new end. ^Whence at six says zero. Write zero. ^We are at the beginning, so we stop.',all(sh('ar2',c(0)),sh('m0',c(0,.6)),hi0('l1',c(0,.8)),sh('l2',c(0,1)),luce('a',c(1)))),
  B('Look at the entries we skipped: three and nine also held a solution, but not ours. That is why you cannot read whence from the left.',dim(['b1','b2','b3','b4','b5','b7','b8','b9','b10','b11'],.3,.2)),
  B('^One warning. The test of this task has a typo in the file: it calls add spaces of s underscore, a name that does not exist yet, so it stops with an error whatever you write. Change it to s, as in the solution file.',sh('ty',c(0))),
  B('One last detail. The positions come out in reverse order, and the function that adds the spaces wants them from left to right. ^So, reverse. ^And here is the result: carrot, space, tenure.',all(luce([],0),sh('d',c(0)),hi0('l2',c(0)),sh('l3',c(0,.3)),sh('fin',c(1))))
]);

V.section('Advanced: much faster');
V.doc('fast',[
  {q:'Advanced',t:'If you know the length of the longest word, you can save a lot of work. Where? Then compare the two times, with <code>time.time()</code>, on a long string.'},
  {code:`
     for i in range(1, n+1):
@a~         for j in range(i): ¦         for j in range(max(0, i-l_max), i):
             if r[j] and (s[j:i] in dictionary):
`,size:18},
  {cols:[[{p:'<b>1000 random words</b>, 4,808 letters',cls:'p'},{tab:{k:'v',cell:42,cw:150,fs:17,head:['checks','time'],side:['all j','last 6 only'],data:[['11,556,182','3.07 s'],['24,179','0.005 s']],hid:1}}],[{p:'About <em>600 times</em> faster, and the result is identical.',cls:'mid',k:'n'}]],tpl:'1.35fr 1fr'},
  {p:'Before: about n² checks. Now: at most n times <code>l_max</code>.',k:'m'}
],[
  B('The advanced task. The inner loop starts from zero. But if the longest word has six letters, why check pieces of a hundred letters? They cannot be in the dictionary. ^So j starts from i minus six.',sh('a',c(0))),
  B('To compare, read the clock before and after each call, and subtract. I tried it on a thousand words glued together. ^Before: eleven and a half million checks, three seconds. ^After: twenty-four thousand checks, five thousandths of a second. ^Same result, about six hundred times faster.',all(fila(['v:0,0','v:0,1'],c(0),.5),fila(['v:1,0','v:1,1'],c(1),.5),sh('n',c(2)))),
  B('^The number of checks used to grow with the square of the length. Now it grows in proportion.',sh('m',c(0)))
]);

V.section('Exercise 2: fit a trajectory');
V.doc('law',[
  {q:'Exercise 2',t:'A body moves with constant acceleration. From noisy observations of its position, recover initial position, velocity and acceleration.'},
  {tex:String.raw`x(t)=⟦a|x_{\text{init}}⟧+⟦b|v_{\text{init}}\,t⟧+⟦c|\tfrac12\,a\,t^2⟧`,size:33},
  {q:'Task 1',t:'Complete <code>traj</code>. It must work whatever the number of components.',k:'q1'},
  {code:`
 def traj(t, x_init, v_init, a):
@r~     return 0.0 ¦     return x_init + v_init * t + 0.5 * a * t**2
`,size:19,k:'q1c'},
  {p:'<code>t</code> is a number, the others are vectors of 3: broadcasting multiplies every component.',k:'n'}
],[
  B('Second exercise. A body moves in space, and somebody measured where it was, forty times, with a small error. We want to know how it started and how it accelerates.'),
  B('The law is the one from high school: ^where it started, ^plus velocity times time, ^plus one half of a t squared.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2)))),
  B('^Task one is to write it in Python. ^It is one line, with no loops: t is a single number, the rest are vectors, and numpy multiplies every component by that number.',all(sh(['q1','q1c'],c(0)),sh('r',c(1)),sh('n',c(1,1))))
]);
V.doc('norm',[
  {q:'Task 2',t:'Write the squared norm of a vector, the sum of its squares, with a single vectorized operation.'},
  {code:`
 def squared_norm(x):
@r~     return 0.0 ¦     return np.dot(x, x)
`,size:21},
  {p:'Also good: <code>(x**2).sum()</code>, or <code>x @ x</code>.',k:'n'},
  {p:'It measures <b>how far apart</b> two positions are: <code>squared_norm(predicted − observed)</code>. The error of the fit is the average of these over the 40 times.',k:'m'}
],[
  B('Task two: the squared norm, that is, the sum of the squares. ^The dot product of a vector with itself does exactly that. ^There are other ways, all fine, as long as there is no loop.',all(sh('r',c(0)),sh('n',c(1)))),
  B('Why do we need it? ^To measure how far the predicted position is from the observed one. The cost of the fit is the average of these distances, squared.',sh('m',c(0)))
]);
V.doc('fit',[
  {q:'Task 3',t:'Put the nine unknowns in one array <code>z0</code>, call <code>minimize</code>, print the error and the distance from the true parameters.'},
  {code:`
@a+ z0 = np.hstack((x_init_guess, v_init_guess, a_guess))
@b+ res = minimize(lambda z: fit_error_z(z, t_obs, x_obs), z0)
@c+ print("fit error:", res.fun)
@d+ x_fit, v_fit, a_fit = res.x[:3], res.x[3:6], res.x[6:]
@e+ print("position error:", squared_norm(x_fit - x_init_true))
@f+ print("velocity error:", squared_norm(v_fit - v_init_true))
@g+ print("acceleration error:", squared_norm(a_fit - a_true))
`,size:17.5},
  {stack:[{k:'n1',rows:[{p:'<code>minimize</code> wants <b>one</b> array of unknowns: 3 + 3 + 3 = 9 numbers.'}]},{k:'n2',rows:[{p:'The <code>lambda</code> freezes the data: what is left is a function of <code>z</code> only.'}]},{k:'n3',rows:[{p:'<code>res.fun</code> is the minimum reached, <code>res.x</code> is where.'}]}]}
],[
  B('Task three: the fit. ^First, minimize wants a single array of unknowns. So we stack the three guesses: nine numbers.',all(sh('a',c(0)),sh('n1',c(0,.5)))),
  B('^Then the call. Our cost has three arguments, but the data are fixed. ^The lambda freezes them, and leaves a function of z alone. This line comes back in every exam.',all(sh('b',c(0)),hi0('n1',c(1)),sh('n2',c(1,.3)))),
  B('^From the result we take two things: fun, the minimum value, ^and x, the place where it was found. We cut it back into three pieces, ^and compare each one with the truth. Four prints, each with its label.',all(hi0('n2',c(0)),sh('c',c(0)),sh('n3',c(0,.5)),sh('d',c(1)),fila(['e','f','g'],c(2),.5)))
]);
const o3=D.xo.map((x,i)=>[D.t[i],x[2]]),z=D.fit,tt=[...Array(101).keys()].map(i=>i/10),P0=V.plot({W:470,H:320,x:[0,10],y:[-20,100],xt:[0,2,4,6,8,10],yt:[0,50,100],xl:'time',yl:'third coordinate',curves:[{k:'g0',d:tt.map(t=>[t,.1+.2*t+.15*t*t]),c:'#fc6255'},{k:'g1',d:tt.map(t=>[t,z[2]+z[5]*t+.5*z[8]*t*t]),c:'#83c167',w:3}],pts:o3.map((p,i)=>({k:'o',x:p[0],y:p[1],r:4,c:'#58c4dd'}))});
V.doc('result',[
  {cols:[[{svg:P0.svg,vb:P0.vb,w:600}],[{p:'<span class="bl">40 observations</span>',cls:'l',k:'l1'},{p:'<span class="rd">random guess</span>: error 1521',cls:'l',k:'l2'},{p:'<span class="gr">after minimize</span>: error 0.027, in 16 steps',cls:'l',k:'l3'},{p:'Acceleration found: −0.09, 0.51, 2.51.<br>True one: −0.1, 0.5, 2.5.',cls:'l',k:'l4'},{p:'The noise is 0.1 per component: 3 × 0.1² = 0.03. The error cannot go much lower.',cls:'l',k:'l5'}]],tpl:'1.6fr 1fr'}
],[
  B('This is one of the three coordinates. ^In blue the observations. ^In red the curve of the starting guess: the error is one thousand five hundred. ^In green, after sixteen steps of minimize: zero point zero three.',{run:all(sh(['o','l1'],c(0)),traccia('g0',c(1),1),sh('l2',c(1)),traccia('g1',c(2),1.6),sh('l3',c(2)))}),
  B('^The acceleration is right to about one hundredth. ^And why is the error not zero? Because the measurements are noisy, and no curve can follow the noise. In your run the numbers will be a little different: the noise is random, and there is no seed.',all(sh('l4',c(0)),sh('l5',c(1))))
]);

V.section('Theory');
V.teoria('th1','Question 1','Why is <code>minimize</code> quicker than our gradient descent, on the same problems?',[
  'Gradient descent uses only the slope: a <b>fixed step</b> against the gradient.',
  'By default <code>minimize</code> uses <b>BFGS</b>, a quasi-Newton method: from the gradients of the past steps it builds an estimate of the <b>curvature</b>.',
  'So it picks a better direction, and a suitable step length with a line search: <b>far fewer iterations</b>.'],[
  B('Theory, first question. Why is minimize quicker than our gradient descent? ^Because our version only knows the slope, and takes a step of fixed size.',sh('a0',c(0))),
  B('^Minimize, by default, uses a method called BFGS. It remembers the gradients of the past steps, and from them it estimates how the function bends. ^With the curvature it can choose a better direction and the right length of the step. Each step costs a bit more, but you need far fewer.',all(sh('a1',c(0)),sh('a2',c(1))))
]);
const nd=(x,y,k,o)=>'<g data-k="n'+k+'">'+V.cir(x,y,21,(o&&o.f)||'#12161a',' stroke="'+((o&&o.c)||'#7d838c')+'" stroke-width="2.2"')+V.t(x,y+6,k,{s:17})+'</g>';
V.teoria('th2','Question 2','You want to delete a node from a BST. What is the best case, with the fewest operations?',[
  'A node with <b>no children</b>: put <code>None</code> in the reference of its parent. Done.',
  'With <b>one</b> child, the child takes its place: one transplant.',
  'With <b>two</b>, you also need to look for the successor.'],[
  B('Second question: the best case when you delete a node from a binary search tree. ^It is a leaf. A node with no children, like four here: its parent forgets it, ^and that is all.',all(sh('a0',c(0)),mk('n4','',0),V.att('c4','stroke','#ff862f',c(0)),dim(['n4','e4'],.12,c(1)))),
  B('^With one child, you hang the child in its place. ^With two, you also have to find the successor, and it takes longer.',all(sh('a1',c(0)),sh('a2',c(1)))),
],{fig:{svg:V.l(170,40,90,110)+V.l(170,40,250,110)+'<g data-k="e4">'+V.l(90,110,130,180)+'</g>'+V.l(90,110,50,180)+V.l(250,110,290,180)+nd(170,40,8)+nd(90,110,3)+nd(250,110,10)+nd(50,180,1)+'<g data-k="n4"><circle data-k="c4" cx="130" cy="180" r="21" fill="#12161a" stroke="#7d838c" stroke-width="2.6"/>'+V.t(130,186,4,{s:17})+'</g>'+nd(290,180,14),vb:[340,215],w:320},tpl:'1.35fr 1fr'});
V.teoria('adv','Advanced','Can all the loops of a dynamic programming algorithm be vectorized? And could you solve word break with simulated annealing?',[
  '<b>Vectorize: no.</b> Each <code>r[i]</code> needs the earlier <code>r[j]</code>: that loop must stay in order. Only operations that do not depend on each other can be done together.',
  '<b>Annealing:</b> a configuration could be a set of cuts, a move adds, removes or shifts one cut, the cost counts the pieces that are not words.',
  'But it would work badly: one cut in the wrong place spoils everything, nearby configurations do not guide you, and there is <b>no guarantee</b>. Here dynamic programming gives the exact answer.'],[
  B('The advanced questions. Can we vectorize all the loops? ^No. To compute r of i you need the r of j that come before. That loop must stay in order.',sh('a0',c(0))),
  B('And word break with simulated annealing? ^You could: a configuration is a set of cuts, a move changes one of them, and the cost counts the pieces that are not words. ^But it is a bad idea. The cost does not guide you towards the solution, and there is no guarantee. When dynamic programming works, it wins.',all(sh('a1',c(0)),sh('a2',c(1))))
],{agap:14});

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'Define <code>r[i]</code> as the answer for the first <code>i</code> letters: the table fills itself.',cls:'mid',k:'a'},
  {p:'Next to each answer, write <em>where it came from</em>. Then read it backwards.',cls:'mid',k:'b'},
  {p:'<code>minimize(lambda z: cost(z, data), z0)</code>',cls:'mid',k:'c'}
],[
  B('^Three things to keep. ^Define the small problem well, and the table fills itself. ^Next to each answer write where it came from, and read the solution backwards. ^And a line to know by heart: minimize, lambda z, the cost, the starting point.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
