/* Computer Programming, exam of 16 December 2025, solved: script and direction. */
(()=>{
const V=window.V,{B,all,sh,luce,mk,fila,hi0,dim,testo,traccia,moto}=V,c=(i,d)=>V.c(i,d),D=V.D.e9,R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',RD='#fc6255',OR='#ff862f';
V.lesson({n:'cp2512',label:'Exam of 16 December 2025',title:'Exam of 16 December 2025, solved',subject:'Computer Programming',poster:['fill',.97]});
/* the five platforms of the example */
const RW=[3,.4,.3,1.8,.5],px=i=>70+i*150,plat=()=>RW.map((r,i)=>'<g data-k="p'+i+'"><rect x="'+(px(i)-46)+'" y="150" width="92" height="16" rx="5" fill="#4a545c"/>'+V.t(px(i),190,i,{s:16,f:'#9aa1a8'})+V.cir(px(i),128,15,'#3f3f08',' stroke="#ffff00" stroke-width="2"')+V.t(px(i),133,r,{s:13.5})+'</g>').join(''),
 arc=(k,i,j,col,t,h)=>'<path data-k="'+k+'" data-h d="M'+px(i)+' 106Q'+(px(i)+px(j))/2+' '+(h||10)+' '+(px(j)-8)+' 100" fill="none" stroke="'+col+'" stroke-width="3"/>'+V.g(k+'t',V.t((px(i)+px(j))/2,(206+2*(h||10))/4-9,t,{s:16,f:col}));

V.section('The exam at a glance');
V.esame({kick:'Computer Programming · past exam',title:'16 December 2025',sub:'Jumping along platforms without running out of energy, two functions to match, two theory questions.',say:'Computer Programming. The exam of the sixteenth of December, twenty twenty-five, solved step by step.'});
V.doc('plan',[
  {p:'Three parts',cls:'mid'},
  {cols:[[{q:'Exercise 1',t:'<strong>Optimal jumps with limited energy.</strong> Dynamic programming, bottom-up. 7 tasks, and a vectorized version to debug.',k:'a'}],[{q:'Exercise 2',t:'<strong>Function matching.</strong> A mean squared error in two versions, then minimize. 5 tasks.',k:'b'}]]},
  {q:'Theory',t:'What β means; list against BST.',k:'c',css:'max-width:640px'}
],[
  B('^A traveller who jumps from platform to platform: dynamic programming, bottom-up. ^Two functions to make as similar as possible, with minimize. ^And two theory questions.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2))))
]);

V.section('Jumps: the problem');
V.doc('problem',[
  {q:'The problem',t:'Platforms in a row, each with an energy reward. A jump of length ℓ costs <code>costs[ℓ−1]</code>, and you can jump only if you have that energy. Reach the last platform with as much energy as possible.'},
  {svg:plat()+arc('a1',0,1,OR,'−1.5',40)+arc('a2',1,2,OR,'−1.5',40)+arc('a3',2,3,RD,'1.5 ?',40)+arc('b1',0,3,GR,'−2.0',-24)+arc('b2',3,4,GR,'−1.5',40)+'<text data-k="en" x="70" y="222" font-size="19" text-anchor="middle" style="fill:#fff" font-weight="600">3.0</text>',vb:[740,232],w:760},
  {p:'jumps of length 1, 2, 3 cost <b>1.5, 2.4, 2.0</b>',cls:'p'},
  {stack:[{k:'n1',rows:[{p:'energy 0.7, the jump costs 1.5: <span class="rd">stuck</span>',cls:'mid'}]},{k:'n2',rows:[{p:'arrives with <span class="gr"><b>1.8</b></span>',cls:'mid'}]}]}
],[
  B('Five platforms. In yellow the energy you find when you land. You start with three. Each jump costs energy, and you can only jump if you have enough.'),
  B('The natural way is one step at a time. ^Three, minus one point five, plus zero point four: one point nine. ^Then zero point seven. ^And now you need one point five. Stuck.',{run:all(traccia('a1',c(0),.8),sh('a1t',c(0)),moto(s=>{const e=V.els('en')[0];e.setAttribute('x',px(s));e.textContent=s<1?'3.0':'1.9'},c(0),1),traccia('a2',c(1),.8),sh('a2t',c(1)),moto(s=>{const e=V.els('en')[0];e.setAttribute('x',px(1+s));e.textContent=s<1?'1.9':'0.7'},c(1),1),traccia('a3',c(2),.8),sh(['a3t','n1'],c(2)))}),
  B('A long jump is better. ^From zero straight to three: it costs two, and there you find one point eight. You have two point eight. ^One more jump, and you arrive with one point eight.',{run:all(hi0(['a1','a1t','a2','a2t','a3','a3t','n1'],0),V.att('en','x',70,.2),testo('en','3.0',.2),traccia('b1',c(0),1),sh('b1t',c(0)),moto(s=>{const e=V.els('en')[0];e.setAttribute('x',px(3*s));e.textContent=s<1?'3.0':'2.8'},c(0),1.2),traccia('b2',c(1),.8),sh('b2t',c(1)),moto(s=>{const e=V.els('en')[0];e.setAttribute('x',px(3+s));e.textContent=s<1?'2.8':'1.8'},c(1),1),sh('n2',c(1,1)))})
]);
V.doc('rec',[
  {p:'<code>dp[j]</code> = the <em>largest</em> energy you can have when you arrive on platform j',cls:'mid'},
  {tex:R`⟦a|dp[j]⟧⟦b|\;=\;\max_{i}⟧\Big(⟦c|dp[i]⟧⟦d|-\text{cost}(j-i)⟧⟦e|+\text{reward}[j]⟧\Big)`,size:28},
  {tex:R`⟦f|\text{only for } i\in\{j-K,\dots,j-1\}\text{ with } dp[i]\ge\text{cost}(j-i)⟧`,size:21},
  {p:'If no i works, <code>dp[j]</code> stays at <b>−1</b>: unreachable.',k:'n'},
  {p:'Why is the largest energy enough? More energy never hurts: whatever you could do with less, you can do with more.',k:'m'}
],[
  B('The small question: how much energy can I have, at most, when I land on platform j?'),
  B('^It is the ^maximum over the platforms I could come from: ^my best energy there, ^minus the jump, ^plus the reward I find.',all(sh('a',c(0)),sh('b',c(1)),sh('c',c(2)),sh('d',c(3)),sh('e',c(4)))),
  B('^But only among the platforms close enough, and with enough energy to make the jump. ^If there is none, minus one: a sentinel. Energy is never negative, so it cannot be confused with a real value.',all(sh('f',c(0)),sh('n',c(1)))),
  B('^And one point to think about: we keep only the best energy for each platform. We can, because more energy never does any harm.',sh('m',c(0)))
]);

V.section('Tasks 1 to 4: the forward pass');
V.doc('t14',[
  {q:'Tasks 1 to 4',t:'Initialize <code>dp</code> with −1; base case; feasibility check; energy update.'},
  {code:`
@a~     n = 0 ¦     n = len(rewards)
@b~     dp = [0.0] ¦     dp = -np.ones(n)
@d+     dp[0] = rewards[0]

     for j in range(1, n):
         for i in range(max(0, j-K), j):
@e~             if True: ¦             if dp[i] < costs[j-i-1]:
                 continue
@f~             candidate = 0 ¦             candidate = dp[i] - costs[j-i-1] + rewards[j]
             if candidate > dp[j]:
                 dp[j] = candidate
     return dp[-1]
`,size:17},
  {stack:[{k:'n1',rows:[{p:'<code>-np.ones(n)</code> is already made of floats: we will write energies in it.'}]},{k:'n2',rows:[{p:'The <code>continue</code> skips this i. So the condition is the <b>opposite</b> of "I can jump".'}]},{k:'n3',rows:[{p:'Length ℓ = j − i, cost in position ℓ − 1: so <code>costs[j-i-1]</code>.'}]}]}
],[
  B('Task one. ^N is the number of platforms, ^and the table is full of minus one.',all(sh('a',c(0)),sh('b',c(1)),sh('n1',c(1,.4)))),
  B('^Task two: on the first platform you have its reward.',all(sh('d',c(0)),hi0('n1',c(0)))),
  B('^Task three. Look at the structure: after the if there is a continue, which skips this platform. So the condition must be true when you can not jump: the energy is less than the cost. If you write it the other way round, you keep only the impossible jumps.',all(sh('e',c(0)),luce('e',c(0,.6)),sh('n2',c(0,1)))),
  B('^Task four: energy, minus the jump, plus the reward. ^And the index, the text warned you: a jump of length one is in position zero. So j minus i, minus one.',all(luce([],c(0)),sh('f',c(0)),hi0('n2',c(0)),luce('f',c(1)),sh('n3',c(1)))),
  B('Do we also need to check that platform i is reachable? No: if it is minus one, it is less than any cost, and the same condition throws it out. That is an advantage of a good sentinel.')
]);
V.doc('fill',[
  {tab:{k:'t',cell:46,cw:92,fs:19,head:['0','1','2','3','4'],side:['rewards','dp','pred'],data:[['3.0','0.4','0.3','1.8','0.5'],['3.0','1.9','0.9','2.8','1.8'],['−1','0','0','0','3']],hid:1,on:[0,1,2,3,4].map(j=>'0,'+j)}},
  {p:'costs: 1.5 &nbsp; 2.4 &nbsp; 2.0'},
  {stack:[{k:'n0',rows:[{p:'j = 1, from 0: 3.0 − 1.5 + 0.4 = <b>1.9</b>',cls:'mid'}]},{k:'n1',rows:[{p:'j = 2, from 0: 3.0 − 2.4 + 0.3 = <span class="gr"><b>0.9</b></span><br>from 1: 1.9 − 1.5 + 0.3 = 0.7',cls:'mid'}]},{k:'n2',rows:[{p:'j = 3, from 0: 3.0 − 2.0 + 1.8 = <span class="gr"><b>2.8</b></span><br>from 1 and 2: <span class="rd">not enough energy</span>',cls:'mid'}]},{k:'n3',rows:[{p:'j = 4, from 3: 2.8 − 1.5 + 0.5 = <span class="gr"><b>1.8</b></span><br>from 1 and 2: <span class="rd">not enough energy</span>',cls:'mid'}]}]}
],[
  B('Let us run it. ^Start with three. ^Platform one: only from zero. One point nine.',all(fila([['t:1,0']],c(0),0),fila([['t:1,1']],c(1),0),mk('t:1,0','b',c(1)),mk('t:1,1','g',c(1)),sh('n0',c(1)))),
  B('^Platform two. From zero, with a jump of two: zero point nine. From one, with a short jump: zero point seven. Keep the larger.',all(hi0('n0',c(0)),mk(['t:1,0','t:1,1'],'',c(0)),fila([['t:1,2']],c(0,.4),0),mk('t:1,0','b',c(0,.4)),mk('t:1,2','g',c(0,.4)),sh('n1',c(0,.3)))),
  B('^Platform three. From zero, the long jump: two point eight. From one you would need two point four, and you have one point nine. From two, one point five, and you have zero point nine. Not possible.',all(hi0('n1',c(0)),mk('t:1,2','',c(0)),fila([['t:1,3']],c(0,.4),0),mk('t:1,3','g',c(0,.4)),mk(['t:1,1','t:1,2'],'r',c(0,3.4)),sh('n2',c(0,.3)))),
  B('^Platform four: only from three. One point eight. It is the answer.',all(hi0('n2',c(0)),mk(['t:1,0','t:1,1','t:1,2','t:1,3'],'',c(0)),mk('t:1,3','b',c(0,.4)),fila([['t:1,4']],c(0,.4),0),mk('t:1,4','g',c(0,.4)),sh('n3',c(0,.3)))),
  B('And if at every step we also write where we came from, ^we get this row: the predecessors.',all(fila([0,1,2,3,4].map(j=>'t:2,'+j),c(0),.2)))
]);

V.section('Tasks 5 to 7: the path');
V.doc('t57',[
  {q:'Tasks 5, 6, 7',t:'An integer array <code>pred</code>, initially −1. Update it with <code>dp</code>. Then rebuild the path, or return an empty list.'},
  {cols:[[{code:`
@a+     pred = -np.ones(n, dtype=int)
         ...
             if candidate > dp[j]:
                 dp[j] = candidate
@b+                 pred[j] = i

@d+     if dp[-1] == -1:
@d+         return []
@e+     j = n - 1
@e+     path = [j]
@f+     while j > 0:
@f+         j = pred[j]
@f+         path.append(j)
@g+     path.reverse()
@g+     return path
`,size:16}],[{tab:{k:'t',cell:42,cw:50,fs:17,head:['0','1','2','3','4'],side:['pred'],data:[['−1','0','0','0','3']]},k:'tt'},{stack:[{k:'s1',rows:[{p:'path = [4]',cls:'mid'}]},{k:'s2',rows:[{p:'path = [4, 3]',cls:'mid'}]},{k:'s3',rows:[{p:'path = [4, 3, 0]',cls:'mid'}]},{k:'s4',rows:[{p:'path = <span class="gr">[0, 3, 4]</span>',cls:'mid'}]}]}]],tpl:'1.15fr 1fr'}
],[
  B('^Task five: integers this time, because these are positions. ^Task six: every time you improve d p, write down where you come from. The two lines go together.',all(sh('a',c(0)),sh('b',c(1)))),
  B('Task seven has two cases. ^Unreachable: an empty list.',sh('d',c(0))),
  B('^Otherwise start from the end, platform four. ^Its predecessor is three. ^The one of three is zero. And at zero we stop.',all(sh(['e','tt','s1'],c(0)),mk('t:0,4','y',c(0)),sh('f',c(1)),hi0('s1',c(1)),sh('s2',c(1,.2)),mk('t:0,3','y',c(1,.2)),hi0('s2',c(2)),sh('s3',c(2,.2)),mk('t:0,0','y',c(2,.2)))),
  B('^Reverse, and return: zero, three, four.',all(sh('g',c(0)),hi0('s3',c(0)),sh('s4',c(0,.2))))
]);

V.section('Advanced: find the bugs');
V.doc('adv',[
  {q:'Advanced A1',t:'A vectorized version, almost correct. Spot and fix the hidden bugs.'},
  {code:`
     for j in range(1, n):
@a~         i = np.arange(min(0, j-K), j-1) ¦         i = np.arange(max(0, j-K), j)
@b~         l = i - j ¦         l = j - i
@d~         feasible = dp[i] == costs[l] ¦         feasible = dp[i] >= costs[l-1]
         if feasible.sum() > 0:
@e~             dp[j] = np.max(dp[i][feasible] + costs[l]) + rewards[j] ¦             dp[j] = np.max(dp[i][feasible] - costs[l-1][feasible]) + rewards[j]
`,size:15.6},
  {stack:[{k:'n1',rows:[{p:'<code>min</code> would give negative positions; and <code>arange</code> already excludes the end.'}]},{k:'n2',rows:[{p:'A length is positive: arrival minus departure.'}]},{k:'n3',rows:[{p:'Not equal: <b>at least</b>. And the index is always length minus one.'}]},{k:'n4',rows:[{p:'Minus, not plus. And the mask on <b>both</b> arrays, or the shapes do not match.'}]}]}
],[
  B('Now a detective story. This version has no inner loop, and it is full of bugs. Read one line at a time, and compare it with the loop you already trust.'),
  B('^First line: the candidates. The start is the maximum with zero, not the minimum. And the end is j, because arange already leaves it out.',all(sh('a',c(0)),luce('a',c(0,.5)),sh('n1',c(0,.5)))),
  B('^Second line: the length is j minus i, not the opposite.',all(sh('b',c(0)),luce('b',c(0,.5)),hi0('n1',c(0)),sh('n2',c(0,.3)))),
  B('^Third: enough energy means greater or equal. And the cost of length l is in position l minus one.',all(sh('d',c(0)),luce('d',c(0,.5)),hi0('n2',c(0)),sh('n3',c(0,.3)))),
  B('^Fourth: the cost is subtracted. And the mask must be applied to the costs too, otherwise you subtract arrays of different length. ^In all, eight corrections in four lines. The tests are your safety net: run them after every change.',all(sh('e',c(0)),luce('e',c(0,.5)),hi0('n3',c(0)),sh('n4',c(0,.3))))
]);

V.section('Exercise 2: match two functions');
V.doc('gh',[
  {q:'Exercise 2',t:'Two functions from the plane to the plane, with three parameters each. Choose the parameters so that they give similar results on the data.'},
  {tex:R`⟦a|g(x,\theta)=\big(e^{\theta_0x_0},\;\tanh(\theta_1x_1+\theta_2)\big)⟧`,size:24},
  {tex:R`⟦b|h(x,\omega)=\big(\cos(\omega_0x_0),\;e^{\omega_1x_1+\omega_2}\big)⟧`,size:24},
  {q:'Task 1',t:'Implement them. Each one returns a vector.',k:'q'},
  {code:`
 def g(x, theta):
@d+     return np.array([np.exp(theta[0]*x[0]), np.tanh(theta[1]*x[1] + theta[2])])

 def h(x, omega):
@e+     return np.array([np.cos(omega[0]*x[0]), np.exp(omega[1]*x[1] + omega[2])])
`,size:15.8,k:'co'}
],[
  B('Second exercise. ^A function g, with an exponential and a hyperbolic tangent. ^A function h, with a cosine and an exponential. They are different on purpose: can we make them look alike?',all(sh('a',c(0)),sh('b',c(1)))),
  B('^Task one. ^Compute the two components, and put them in an array. ^And the same for h. If you write them with numpy functions, they also work when x zero and x one are whole rows of data. It will be useful in a moment.',all(sh(['q','co'],c(0)),sh('d',c(1)),sh('e',c(2))))
]);
V.doc('mse',[
  {tex:R`\text{MSE}=\frac1{2m}\sum_{i=1}^{m}\big\|g(x^{(i)},\theta)-h(x^{(i)},\omega)\big\|^2`,size:25},
  {q:'Task 2',t:'First with <code>for</code> loops, then vectorized. <code>data</code> has shape (2, 10): a <b>column</b> for each point.'},
  {code:`
 def squared_diff(theta, omega, data):
@a+     m = data.shape[1]
@a+     s = 0.0
@b+     for i in range(m):
@b+         d = g(data[:,i], theta) - h(data[:,i], omega)
@b+         s += np.sum(d**2)
@a+     return s / (2*m)

@d+     return ((g(data, theta) - h(data, omega))**2).mean()
`,size:16.5},
  {p:'The mean divides by the number of elements: 2 × 10 = <b>2m</b>. Exactly the factor of the formula.',k:'n'}
],[
  B('Task two: the mean squared error. Look at the shape of the data first: two rows, ten columns. Here each point is a column, not a row.'),
  B('^With a loop: ^for each point, the difference of the two vectors, squared and summed. At the end, divide by two m.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^And in one line: give the whole matrix to g and h. Inside, x zero becomes the first row, all the points together. ^In your file comment out the loop, or the second return never runs. ^And the mean divides by all the elements, two times ten: exactly two m. Nice, but check it: it is not always so.',all(sh('d',c(0)),dim(['a','b'],.3,c(1)),sh('n',c(2))))
]);
V.doc('t35',[
  {q:'Tasks 3, 4, 5',t:'<code>mse(z, data)</code>, with both sets of parameters in one array. Then minimize from all ones, and print.'},
  {code:`
 def mse(z, data):
@a+     return squared_diff(z[:3], z[3:], data)

@b+ res = minimize(lambda z: mse(z, data), np.ones(6))
@d+ print("theta =", res.x[:3])
@d+ print("omega =", res.x[3:])
@d+ print("mse =", res.fun)
`,size:18},
  {tab:{k:'t',cell:42,cw:120,fs:17,head:['before','after'],side:['MSE'],data:[['2.12','0.00000014']],hid:1}},
  {p:'θ = (−0.029, 1.130, 1.054) &nbsp;&nbsp; ω = (0.936, 0.497, −0.243)',k:'n'}
],[
  B('Task three is a trick we already know: ^one array z, the first three are theta, the others omega.',sh('a',c(0))),
  B('^Task four: minimize, from six ones. ^And task five: cut the result in two, and print.',all(sh('b',c(0)),sh('d',c(1)))),
  B('^The error goes from two, to about one ten millionth. ^The two functions are almost identical on these ten points. But only there: all the data are in a tiny square near zero. Far away they are completely different.',all(fila([['t:0,0','t:0,1']],c(0),0),sh('n',c(1))))
]);
const tt=[...Array(101).keys()].map(i=>-1+i*.02),mx=2.6,P0=V.plot({W:520,H:290,x:[-1,1],y:[0,mx],xt:[-1,-.5,0,.5,1],yt:[0,1,2],xl:'t: how far from the minimum',yl:'MSE',curves:D.sl.map((s,k)=>({k:'s'+k,d:s.map((v,i)=>[tt[i],v]),c:[BL,OR,GR][k],w:3})),pts:[{x:0,y:0,c:YE,r:7}]});
const P1=V.plot({W:520,H:290,x:[-.1,.6],y:[0,.0026],xt:[0,.1,.2,.3,.4,.5],yt:[0,.001,.002],xl:'t: how far from the minimum (zoom)',yl:'MSE',m:{l:66},curves:[{k:'z2',d:D.slz.map((v,i)=>[-.1+i*.01,v]),c:GR,w:3.2}],pts:[{x:0,y:0,c:YE,r:7}]});
V.doc('land',[
  {q:'Advanced A2',t:'Three random directions from the minimum: plot the error along each one. What does it tell you about convexity?'},
  {cols:[[{stack:[{g:'p0',rows:[{svg:P0.svg,vb:P0.vb,w:480}]},{k:'p1',rows:[{svg:P1.svg,vb:P1.vb,w:480}]}]}],[{code:`
@a+ t = np.linspace(-1, 1, 100)
@a+ for k in range(3):
@a+     v = np.random.randn(6)
@a+     plt.plot(t, [mse(res.x + s*v, data)
@a+                  for s in t])
`,size:14.6},{p:'Convex: along <b>every</b> line the curve is a bowl. One curve that bends down is enough to say no.',cls:'l',k:'n'},{p:'The green one goes up, down, and up again: <span class="rd"><b>not convex</b></span>.',cls:'l',k:'nc'},{p:'Three perfect bowls would <b>not</b> be a proof.',cls:'l',k:'m'}]],tpl:'1.25fr 1fr'}
],[
  B('The advanced task: look at the landscape. ^Start from the minimum, choose a random direction, walk along it, and draw the error. Three times.',{run:all(sh('a',c(0)),traccia('s0',c(0,2),1.2),traccia('s1',c(0,3.2),1.2),traccia('s2',c(0,4.4),1.2)),min:9}),
  B('^What can we conclude? If the function were convex, every curve would be a bowl, and it would never bend down. ^They look like bowls. But zoom in on the green one, near the minimum. ^It goes up, then down, then up again. So the function is not convex.',{run:all(sh('n',c(0)),hi0('p0',c(1)),sh('p1',c(1,.5)),traccia('z2',c(2,-.3),2.6),sh('nc',c(2,1.5)))}),
  B('^Careful with the opposite. If you saw three perfect bowls, it would not be a proof: there are infinitely many other directions.',sh('m',c(0)))
]);

V.section('Theory');
const bz=b=>[0,1,2,3,4].map(k=>Math.exp(-k*b)),bar=(b,k,col)=>{const w=bz(b),z=w.reduce((a,q)=>a+q);return '<g data-k="'+k+'" data-h>'+w.map((v,i)=>'<rect x="'+(40+i*56)+'" y="'+(180-v/z*170).toFixed(1)+'" width="42" height="'+(v/z*170).toFixed(1)+'" rx="4" fill="'+col+'"/>').join('')+'</g>'};
V.teoria('th1','Question 1','What does β represent in simulated annealing? How does it affect the probability of the configurations? Why is there no universal schedule?',[
  'β is the <b>inverse of the temperature</b>. The probability of a configuration with cost c is proportional to <b>exp(−β c)</b>.',
  '<b>β = 0:</b> all equally likely. <b>Large β:</b> only the configurations with the lowest cost.',
  'In the acceptance rule it multiplies the change of cost: exp(−β Δc). It decides how large a loss we tolerate.',
  '<b>No universal schedule:</b> what counts is β · Δc, and the typical Δc changes with the problem, its size and its units.'],[
  B('Theory. ^Beta is the inverse of the temperature: it is the number that multiplies the cost inside the exponential.',sh('a0',c(0))),
  B('^With beta equal to zero, every configuration has the same probability. ^When beta grows, the probability moves towards the cheapest ones.',all(sh('a1',c(0)),sh('b0',c(0)),hi0('b0',c(1)),sh('b1',c(1,.3)))),
  B('^In practice it says how large a loss you are ready to accept. ^And so there cannot be a schedule for everybody. In one problem a move changes the cost by a thousandth, in another by a million. The same beta would freeze one, and leave the other boiling.',all(sh('a2',c(0)),sh('a3',c(1))))
],{tpl:'1.6fr 1fr',agap:10,fig:{svg:bar(0,'b0',OR)+bar(1.4,'b1',BL)+V.l(30,180,322,180,'#7d838c')+[0,1,2,3,4].map(i=>V.t(61+i*56,200,i,{s:14,f:'#9aa1a8'})).join('')+V.t(176,222,'cost of the configuration',{s:14,f:'#c9c9c9'})+V.g('b0',V.t(210,40,'β = 0',{s:18,f:OR}))+V.g('b1',V.t(210,40,'β = 1.4',{s:18,f:BL})),vb:[340,230],w:300}});
V.doc('th2',[
  {q:'Question 2',t:'A BST accepts some trade-offs compared with a Python list. Which operations get cheaper, which more cumbersome, and why?'},
  {cols:[[{p:'<span class="gr">cheaper</span>',cls:'mid'},{p:'<b>search</b>: each comparison discards a subtree',cls:'ans',k:'a0'},{p:'<b>insert and delete, keeping the order</b>: a few references change, nothing is shifted',cls:'ans',k:'a1'},{p:'<b>minimum, maximum, successor, predecessor</b>: one walk along a branch',cls:'ans',k:'a2'}],[{p:'<span class="rd">more cumbersome</span>',cls:'mid'},{p:'<b>access by position</b>: in a list, <code>x[i]</code> is immediate',cls:'ans',k:'b0'},{p:'<b>memory</b>: each node also keeps left, right and parent',cls:'ans',k:'b1'},{p:'<b>code</b>: references to keep consistent, and a tree that can become a chain',cls:'ans',k:'b2'}]],al:'start'},
  {p:'All these operations cost at most the <b>depth</b>: about log₂ n if the tree is balanced, n if it is a chain.',k:'n'}
],[
  B('Last question: list against tree. What gets cheaper? ^Searching: each comparison throws away a whole side. ^Inserting and deleting while keeping the order: in a sorted list you have to shift everything after that point. ^And the minimum, the maximum, the next key.',all(sh('a0',c(0)),sh('a1',c(1)),sh('a2',c(2)))),
  B('What gets worse? ^Reaching element number i: in a list it is immediate, in a tree you have to walk. ^More memory, ^and more delicate code.',all(sh('b0',c(0)),sh('b1',c(1)),sh('b2',c(2)))),
  B('^And close with the condition: all of this is true if the tree is balanced. Always say it: it is the sentence that shows you have understood.',sh('n',c(0)))
]);

V.section('To take away');
V.doc('end',[
  {p:'What this exam teaches',cls:'kick',k:'k'},
  {p:'Read what comes <em>after</em> the if. A <code>continue</code> wants the opposite condition.',cls:'mid',k:'a'},
  {p:'Length ℓ lives in position ℓ − 1. Try it with ℓ = 1.',cls:'mid',k:'b'},
  {p:'Look at the shape of the data before writing the first line.',cls:'mid',k:'c'}
],[
  B('^To take away. ^Look at what comes after the if: a continue wants the opposite condition. ^When an index is shifted by one, try it with the smallest case. ^And look at the shape of the data before you write anything.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('c',c(3))))
],{gap:26});
})();
