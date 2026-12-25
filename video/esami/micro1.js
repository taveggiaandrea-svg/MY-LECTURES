/* Computational Microeconomics, mock of the 1st partial (version of 12 October 2026), solved: script and direction. */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,luce,mk,fila,hi0,dim,und,testo,traccia,moto,onceC}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',RD='#fc6255',OR='#ff862f',TE='#5cd0b3',PK='#dc75cd',PU='#caa3e8';
const co=(h,s)=>R`\textcolor{${h}}{${s}}`,pf=co(BL,R`\succsim`),sp=co(BL,R`\succ`),ind=co(BL,R`\sim`),v=co(YE,'v'),u=co(YE,'u'),p=co(TE,'p'),la=co(TE,R`\lambda`);
V.lesson({n:'micro1',label:'Mock exam',title:'Mock of the first partial, solved',subject:'Computational Microeconomics',poster:['eq3',.97]});

V.section('The exam at a glance');
V.esame({kick:'Computational Microeconomics · mock exam',title:'First partial, solved',sub:'Five questions, ninety points, ninety minutes. How to answer each one, and why.',say:'Computational Microeconomics. The mock exam of the first partial, solved from the first question to the last.'});
V.doc('plan',[
  {p:'90 minutes, 90 points: one point, one minute',cls:'mid'},
  {tab:{k:'t',cell:46,cw:430,fs:18,side:['1','2','3','4','5'],data:[['Three definitions'],['True, false or uncertain'],['The jungle: one or many equilibria?'],['Risk: how much insurance?'],['A competitive equilibrium']],hid:1}},
  {p:'15 + 15 + 20 + 20 + 20 points. Closed book. The professor asks for explicit steps, and short answers.',k:'n'},
  {p:'There are no official solutions: these are mine, checked against the slides and the book.',k:'m'}
],[
  B('Ninety minutes for ninety points: the points tell you how long to stay on each question. ^Three definitions. ^Two statements, true or false. ^The jungle. ^A choice of insurance. ^And a competitive equilibrium to compute.',all(...[0,1,2,3,4].map(i=>fila([['t:'+i+',0']],c(i),0)))),
  B('^You are asked to write the steps, and not to write too much. So for each question I will first explain the idea, and then show what I would write. ^One warning: there is no official solution of this mock. The answers are mine, checked against the slides and the book.',all(sh('n',c(0)),sh('m',c(1))))
]);

V.section('Question 1: three definitions');
const no=(x,y,t,k)=>'<g data-k="'+k+'">'+V.cir(x,y,24,'#12161a',' stroke="#7d838c" stroke-width="2.2"')+V.t(x,y+7,t,{s:20})+'</g>';
V.doc('d1',[
  {q:'1 a',t:'Define: a preference relation over a set of alternatives X.'},
  {cols:[[{svg:V.g('ab',V.fr(98,150,168,56,BL,{b:.02,w:3}))+V.g('bc',V.fr(206,56,276,150,BL,{b:.02,w:3}))+V.g('aq',V.l(112,172,260,172,'#8f969d',2.4,' stroke-dasharray="5 6"')+V.t(186,196,'?',{s:18,f:'#c9c9c9'}))+V.g('ac',V.fr(110,172,262,172,YE,{b:.02,w:3}))+no(86,172,'a','na')+no(186,36,'b','nb')+no(286,172,'c','nc'),vb:[372,212],w:330}],[
    {tex:R`⟦a|${pf}\ \text{is a binary relation on } X⟧`,size:23},
    {p:'<b>complete</b>: for all x, y, at least one of '+K(R`x${pf}y`)+', '+K(R`y${pf}x`),cls:'ans',k:'b'},
    {p:'<b>transitive</b>: if '+K(R`x${pf}y`)+' and '+K(R`y${pf}z`)+', then '+K(R`x${pf}z`),cls:'ans',k:'d'}]],tpl:'.8fr 1.2fr'},
  {p:'Read '+K(R`x${pf}y`)+' as: x is at least as good as y.',k:'n'}
],[
  B('First definition: a preference relation. ^It is a relation between pairs of alternatives: this one is at least as good as that one. ^But not just any relation: it must have two properties.',all(sh(['a','n'],c(0)))),
  B('^Complete: whatever two alternatives you take, you can compare them. At least one arrow for each pair. Even an alternative with itself.',all(sh('b',c(0)),sh(['ab','bc'],c(0,.8)),sh('aq',c(0,2.6)))),
  B('^And transitive. If a is at least as good as b, and b at least as good as c, then a is at least as good as c. ^No going round in circles. That is all: two properties, one line each.',all(sh('d',c(0)),hi0('aq',c(0,4)),sh('ac',c(0,4.3))))
]);
V.doc('d2',[
  {q:'1 b',t:'Define: a rationalizable choice function.'},
  {tex:R`⟦a|${co(PK,'c')}(${co(GR,'A')})\in ${co(GR,'A')}\quad\text{for every nonempty } ${co(GR,'A')}\subseteq X⟧`,size:24},
  {tex:R`⟦b|\text{rationalizable: there is a preference relation } ${pf}\text{ such that, for every } ${co(GR,'A')},⟧`,size:21},
  {tex:R`⟦d|${co(PK,'c')}(${co(GR,'A')})\ \text{is \textbf{the} best alternative in } ${co(GR,'A')}⟧⟦e|\;:\quad ${co(PK,'c')}(${co(GR,'A')})${sp}y\ \ \text{for all other } y\in ${co(GR,'A')}⟧`,size:22},
  {cols:[[{tab:{k:'t',cell:38,cw:76,fs:17,head:['a, b','b, c','a, c'],side:['chooses'],data:[['a','b','a']]},k:'t1'},{p:'<span class="gr">rationalizable</span>: a ≻ b ≻ c',k:'n1'}],[{tab:{k:'s',cell:38,cw:76,fs:17,head:['a, b','b, c','a, c'],side:['chooses'],data:[['a','b','c']]},k:'t2'},{p:'<span class="rd">not</span>: a ≻ b ≻ c ≻ a',k:'n2'}]]}
],[
  B('Second definition. First say what a choice function is: ^for every set of available alternatives, it picks one of them.',sh('a',c(0))),
  B('^It is rationalizable if there is one preference relation that explains all the choices together. ^In every set, the choice is the best alternative. The best, not a best: the slides insist on this. ^The others are strictly worse.',all(sh('b',c(0)),sh('d',c(1)),sh('e',c(2)))),
  B('Why the insistence? Because if ties were allowed, someone indifferent between everything would explain any behaviour, and the definition would say nothing.'),
  B('^Two examples. This person chooses a over b, b over c, a over c: one ranking explains everything. ^This other one chooses c over a. The choices go round in a circle, and no preference relation can do that.',all(sh(['t1','n1'],c(0)),sh(['t2','n2'],c(1)),mk('s:0,2','r',c(1))))
]);
const zz=(a,b,n)=>[...Array(n+1).keys()].map(i=>a+(b-a)*i/n),v1=z=>1-Math.exp(-z/6),v2=z=>.12+z*.115-z*z*.0028,Pd=V.plot({W:430,H:250,x:[0,10],y:[0,1.1],xt:[],yt:[],xl:'money z',yl:'v(z)',curves:[{k:'v2',d:zz(0,10,60).map(z=>[z,v2(z)]),c:BL,w:3},{k:'v1',d:zz(0,10,60).map(z=>[z,1.02*(1-Math.exp(-z/2.1))]),c:YE,w:3}]});
V.doc('d3',[
  {q:'1 c',t:'Define: the Arrow-Pratt coefficient of absolute risk aversion.'},
  {cols:[[{tex:R`⟦a|r_A(z)=⟧⟦b|-\frac{${v}''(z)}{${v}'(z)}⟧`,size:34},{p:K(v)+' is a twice differentiable Bernoulli function, with '+K(R`${v}'>0`),k:'n'},{p:'<span style="color:#ffff00">very curved</span>: large coefficient<br><span class="bl">almost straight</span>: close to zero',k:'m'}],[{svg:Pd.svg,vb:Pd.vb,w:420}]],tpl:'1fr 1.1fr'},
  {p:'Why divide by v′? If you multiply v by 10, the preferences do not change, and the coefficient must not change either.',k:'w'}
],[
  B('Third definition. Take the Bernoulli function v, the utility of money. ^The coefficient, at wealth z, is minus the second derivative, divided by the first. ^Say what v is: twice differentiable, and increasing.',all(sh(['a','b'],c(0)),sh('n',c(1)))),
  B('^The second derivative measures how much the curve bends. A strong bend means that losing hurts much more than winning pleases: strong risk aversion. ^With a straight line, zero: risk neutral. The minus is there to have a positive number.',all(sh('m',c(0)),traccia('v1',c(0),1.2),traccia('v2',c(1),1.2))),
  B('^And why divide? If you multiply v by ten, the second derivative becomes ten times larger, but the person is the same. Dividing by the first derivative cancels the ten.',sh('w',c(0)))
]);

V.section('Question 2: true, false or uncertain');
const bl=(p1,w,x)=>[[0,w],[w/p1,0]],ic=k=>zz(.3,6,80).map(x=>[x,k/x]),P2=V.plot({W:500,H:320,x:[0,5],y:[0,5],xt:[1,2,3,4],yt:[1,2,3,4],xl:'good 1',yl:'good 2',curves:[{k:'ic4',d:ic(4),c:YE,w:2.6},{k:'ic2',d:ic(2),c:'#b9b93a',w:2.6},{k:'b1',h:0,d:bl(1,4),c:GR,w:3.2},{k:'b2',d:bl(2,4),c:OR,w:3.2}],pts:[{k:'x1',x:2,y:2,c:'#fff',l:'v = 4',dx:26,dy:-8},{k:'x2',x:1,y:2,c:'#fff',l:'v = 2',dx:-28,dy:18}]});
V.doc('t2a',[
  {q:'2 a',t:'u is continuous and represents a monotone preference relation. "The indirect utility v((p₁, p₂), w) is strictly increasing in p₁."'},
  {cols:[[{svg:P2.svg,vb:P2.vb,w:470}],[{p:'<b>False.</b>',cls:'big',k:'f'},{p:'If p₁ rises, every bundle you can still afford was affordable before.',cls:'ans',k:'a'},{p:'The new budget set is <b>inside</b> the old one: the best bundle cannot be better.',cls:'ans',k:'b'},{p:'So v is <b>non-increasing</b> in p₁.',cls:'ans',k:'d'}]],tpl:'1.25fr 1fr'},
  {tex:R`⟦e|u=x_1x_2:\quad v=\frac{w^2}{4p_1p_2}⟧⟦g|\qquad w=4,\ p_2=1:\ \ p_1=1\to v=4,\quad p_1=2\to v=2⟧`,size:19}
],[
  B('Second question. A statement, and you must say if it is true, false, or uncertain, that is, true only under conditions that are not mentioned. The explanation counts more than the label.'),
  B('The indirect utility, v, is the utility of the best bundle you can afford. What happens if good one becomes more expensive? ^The budget line turns inwards.',all(traccia('b2',c(0),1.2))),
  B('^Everything you can afford now, you could afford before. ^So the best of the small set cannot beat the best of the large one. ^V never goes up. The statement is false.',all(sh('a',c(0)),sh('b',c(1)),sh(['d','f'],c(2)))),
  B('To be convincing, add an example. ^With u equal to x one times x two, v is w squared over four p one p two. ^Price one, utility four. Price two, utility two. It goes down.',all(sh('e',c(0)),sh('g',c(1)),sh(['ic4','x1'],c(1)),sh(['ic2','x2'],c(1,1.6))))
]);
const P2b=V.plot({W:430,H:270,x:[0,5],y:[0,5],xt:[1,2,3,4],yt:[1,2,3,4],xl:'good 1',yl:'good 2',curves:[{h:0,d:[[0,4],[5,4]],c:YE,w:2.4},{h:0,d:[[0,2.6],[5,2.6]],c:'#8f8f2a',w:2},{h:0,d:[[0,1.3],[5,1.3]],c:'#6d6d20',w:2},{h:0,d:bl(1,4),c:GR,w:3},{k:'bb',d:bl(2,4),c:OR,w:3}],pts:[{h:0,x:0,y:4,c:'#fff',r:6.5,l:'best, before and after',a:'start',dx:14,dy:-10}]});
V.doc('t2a2',[
  {p:'Does it always go strictly down? Not even that.',cls:'mid'},
  {cols:[[{svg:P2b.svg,vb:P2b.vb,w:430}],[{p:'If only good 2 matters, u = x₂, preferences are still monotone.',cls:'ans'},{p:'You never buy good 1: its price does not matter, and v = w / p₂ is constant in p₁.',cls:'ans',k:'b'},{p:'That is why the slides say <b>non-increasing</b>, not decreasing.',cls:'ans',k:'d'}]],tpl:'1.1fr 1fr'},
  {q:'What to write',t:'False. If p₁ rises, B(p, w) shrinks, so the maximum of u over it cannot rise: v is non-increasing in p₁. Example: u = x₁x₂, v = w²/(4p₁p₂).',k:'w'}
],[
  B('A detail that shows you know the subject. Is v always strictly decreasing? No. ^Suppose this person cares only about good two. Then the price of good one changes nothing, and v stays the same.',all(traccia('bb',c(0,.6),1),sh('b',c(0)))),
  B('^So the correct word is non-increasing, exactly as in the proposition of the slides. ^And this is what I would write: three lines, a reason and an example.',all(sh('d',c(0)),sh('w',c(1))))
]);
const P3=V.plot({W:500,H:320,x:[0,4],y:[0,4],xt:[1,2,3],yt:[1,2,3],xl:'good 1',yl:'good 2',curves:[{h:0,d:zz(.3,4,80).map(x=>[x,2/x]),c:YE,w:3},{k:'c4',h:0,d:bl(1,4),c:'#5f8a4c',w:2.4,dash:'6 5'},{k:'ray',d:[[0,0],[2,2]],c:'#7d838c',w:2,dash:'3 5'},{k:'c3',d:bl(1,2*Math.SQRT2),c:GR,w:2.6}],pts:[{h:0,k:'xx',x:2,y:2,c:RD,r:6.5,l:'x : more than needed',a:'start',dx:12,dy:-6},{k:'hh',x:Math.SQRT2,y:Math.SQRT2,c:GR,r:6.5,l:'h',dx:4,dy:26,s:17}],extra:(X,Y)=>V.t(X(.72),Y(3.5),'ū',{s:18,f:YE})+'<circle data-k="mv" data-h cx="0" cy="0" r="6.5" fill="#fff"/>'});
V.doc('t2b',[
  {q:'2 b',t:'"The Hicksian demand h(p, ū) of the expenditure minimization problem has no excess utility: <span style="white-space:nowrap">u(h(p, ū)) = ū</span>."'},
  {cols:[[{svg:P3.svg,vb:P3.vb,w:450}],[{p:'<b>True.</b>',cls:'big',k:'f'},{p:'Suppose the cheapest bundle x gave u(x) > ū.',cls:'ans',k:'a'},{p:'Shrink it a little: αx, with α just below 1.',cls:'ans',k:'b'},{p:'u is continuous: u(αx) is still ≥ ū.',cls:'ans',k:'d'},{p:'x is not zero, because u(x) > ū ≥ u(0). So αx costs less, and x was not the cheapest: contradiction.',cls:'ans',k:'e'}]],tpl:'1.15fr 1fr'},
  {p:'The slides define the problem only for ū > u(0): write "true", and state this condition. Below u(0) you would buy nothing, and have excess utility.',k:'n'}
],[
  B('Second statement. Expenditure minimization: you want at least utility u bar, and you look for the cheapest bundle that gives it. The claim is: you never get more than you asked for.'),
  B('It is true, and the proof is a small gem. ^Suppose that the cheapest bundle gives more than u bar. It is up here, beyond the curve. ^Then shrink it: a bit less of everything.',{run:all(sh('a',c(0)),sh('b',c(1)),sh('ray',c(1)),moto(s=>{const e=V.els('mv')[0],q=2-.24*s;e.style.opacity=1;e.setAttribute('cx',P3.X(q));e.setAttribute('cy',P3.Y(q))},c(1,.4),2))}),
  B('^Utility is continuous, so with a small step it falls only a little, and stays above u bar. ^But less of everything costs less. So the first bundle was not the cheapest. Contradiction. ^The cheapest one is exactly on the curve.',{run:all(sh('d',c(0)),sh('e',c(1)),moto(s=>{const e=V.els('mv')[0],q=1.76-(1.76-Math.SQRT2)*s;e.setAttribute('cx',P3.X(q));e.setAttribute('cy',P3.Y(q))},c(2,-.6),1.6),traccia('c3',c(2,.6),1),sh('hh',c(2,.8)),sh('f',c(2)))}),
  B('^So why not uncertain? Because the slides define this problem only when u bar is above the utility of zero. If your target were lower than what you have with nothing, you would spend zero, and have more than u bar. Write true, and state the condition.',sh('n',c(0)))
]);

V.section('Question 3: the jungle');
V.doc('j1',[
  {p:'In the jungle, the stronger can take the house of the weaker.',cls:'mid'},
  {q:'Equilibrium',t:'An allocation of the houses in which nobody prefers the house of someone <b>weaker</b> than him.',k:'q'},
  {tex:R`⟦a|\text{no } i,j\text{ with } i\,\triangleright\,j\ \text{ and }\ a(j)${sp}^{i}a(i)⟧`,size:25},
  {tex:R`⟦b|\text{so, if } i\,\triangleright\,j:\qquad a(i)${pf}^{i}a(j)⟧`,size:25},
  {p:'Only this: at least as good. "Strictly better" needs strict preferences.',k:'n'}
],[
  B('Third question, the jungle. There are people and houses, and a ranking of power. If you like the house of someone weaker, you take it. ^An equilibrium is an allocation where nobody wants to do it.',sh('q',c(0))),
  B('^In symbols: there is no pair where the stronger strictly prefers what the weaker has. ^Turn the sentence around: the stronger finds his own house at least as good. ^Keep this line in mind. At least as good, not better. The whole question is here.',all(sh('a',c(0)),sh('b',c(1)),sh('n',c(2))))
]);
V.doc('j2',[
  {q:'The proof given',t:'Two different equilibria, a and b. Take the most powerful individual i* with a different house in the two.'},
  {tab:{k:'t',cell:50,cw:92,fs:21,cor:'strongest →',head:['1','2','i* = 3','4','5'],side:['a','b'],data:[['x','y','z','u','v'],['x','y','u','v','z']]}},
  {tex:R`⟦a|a(i^*)=b(j)⟧⟦b|\qquad b(i^*)=a(k)⟧⟦d|\qquad j,k\text{ weaker than } i^*⟧`,size:23},
  {tex:R`⟦e|a\text{ is an equilibrium}\ \Rightarrow\ a(i^*)${sp}^{i^*}a(k)=b(i^*)⟧`,size:22},
  {tex:R`⟦f|b\text{ is an equilibrium}\ \Rightarrow\ b(i^*)${sp}^{i^*}b(j)=a(i^*)⟧`,size:22},
  {p:'<span class="rd">Each one strictly better than the other: impossible.</span>',k:'g'}
],[
  B('The exam gives you the proof that the equilibrium is unique. Let us read it with an example. ^Two equilibria, a and b. The first two people have the same house in both. ^The third is the first one with a different house: z in a, u in b. He is i star.',all(mk(['t:0,0','t:1,0','t:0,1','t:1,1'],'g',c(0,1.2)),mk(['t:0,2','t:1,2'],'y',c(1)))),
  B('The stronger ones have the same houses, so the rest of the houses is the same too. ^Then z, his house in a, in b belongs to someone weaker: j. ^And u, his house in b, in a belongs to someone weaker: k. ^Until here, nobody spoke about preferences.',all(sh('a',c(0)),mk('t:1,4','o',c(0)),sh('b',c(1)),mk('t:0,3','b',c(1)),sh('d',c(1)))),
  B('Now the last two steps. ^In a, he could take u from the weaker k, and he does not: so he prefers z. ^In b, he could take z from j, and he does not: so he prefers u. ^Each house is strictly better than the other. A contradiction, and so the two equilibria cannot be different.',all(sh('e',c(0)),sh('f',c(1)),sh('g',c(2))))
]);
V.doc('j3',[
  {q:'3 a',t:'Which steps would not go through without strict preferences?'},
  {stack:[{k:'s1',rows:[{tex:R`a(i^*)\,${sp}^{i^*}\,b(i^*)\qquad\text{and}\qquad b(i^*)\,${sp}^{i^*}\,a(i^*)`,size:28}]},{k:'s2',rows:[{tex:R`a(i^*)\,${pf}^{i^*}\,b(i^*)\qquad\text{and}\qquad b(i^*)\,${pf}^{i^*}\,a(i^*)`,size:28}]}]},
  {p:'The equilibrium gives only <b>at least as good</b>.',cls:'mid',k:'n1'},
  {tex:R`⟦k|\text{both together:}\qquad a(i^*)${ind}^{i^*}b(i^*)⟧`,size:26},
  {p:'He is indifferent. No contradiction: <span class="rd">the last step falls</span>.',cls:'mid',k:'n2'},
  {p:'All that comes before (who is i*, where his two houses are) uses only power, and still works.',k:'n3'}
],[
  B('Question a: what breaks if ties are allowed? ^These are the two conclusions of the proof. ^And where do they come from? From the definition of equilibrium, which only says: at least as good. ^With strict preferences, two different houses are never tied, so at least as good becomes better. Without, it does not.',all(sh('s1',c(0)),sh('n1',c(1)),hi0('s1',c(1,.8)),sh('s2',c(1,1.2)))),
  B('^And now put the two together: each is at least as good as the other. It is not a contradiction. It simply means that he is indifferent. ^So the two strict preferences, and the contradiction that uses them, are the steps that fail. ^The first part of the proof is still fine.',all(sh('k',c(0)),sh('n2',c(1)),sh('n3',c(2))))
]);
const ho=(x,t,c)=>'<path d="M'+(x-34)+' 74L'+x+' 40L'+(x+34)+' 74V122H'+(x-34)+'Z" fill="#141a20" stroke="'+c+'" stroke-width="2.6" stroke-linejoin="round"/>'+V.t(x,106,t,{s:24}),pe=(x,t)=>V.cir(x,196,21,'#1b2b34',' stroke="#58c4dd" stroke-width="2.4"')+V.t(x,203,t,{s:19});
V.doc('j4',[
  {q:'3 b',t:'Show that with indifference a jungle may have more than one equilibrium.'},
  {cols:[[{svg:ho(80,'x',GR)+ho(230,'y',GR)+pe(80,'1')+pe(230,'2')+V.t(155,203,'▷',{s:24,f:OR})+V.g('l1',V.l(80,172,80,126,'#fff',3)+V.l(230,172,230,126,'#fff',3))+V.g('l2',V.l(90,175,218,126,YE,3)+V.l(220,175,92,126,YE,3)),vb:[310,224],w:320}],[
    {p:'1 is stronger than 2',cls:'ans',k:'a'},{p:'1: '+K(R`x${ind}^{1}y`)+' (indifferent)',cls:'ans',k:'b'},{p:'2: '+K(R`x${sp}^{2}y`)+' (it could be anything)',cls:'ans',k:'d'}]]},
  {tab:{k:'t',cell:42,cw:120,fs:19,head:['1 gets','2 gets',''],side:['first','second'],data:[['x','y','equilibrium'],['y','x','equilibrium']],hid:1}},
  {p:'In the second, 2 is better off and 1 is just as well: with ties, an equilibrium can even be inefficient.',k:'n'}
],[
  B('Question b asks for an example. Look for the smallest one: two people, two houses. ^One is stronger, ^and does not care which house he gets. ^Two prefers x, but it could be anything.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)))),
  B('^First allocation: x to one, y to two. Would one take y? No, it is the same for him. Two would like x, but he is weaker, and cannot take it. Equilibrium.',all(sh('l1',c(0)),fila([['t:0,0','t:0,1']],c(0),0),fila([['t:0,2']],c(0,7),0),mk('t:0,2','g',c(0,7)))),
  B('^Now swap them. One has y: would he take x? Again, it is the same for him. Equilibrium. ^Two different equilibria, and the question is answered.',all(hi0('l1',c(0)),sh('l2',c(0,.3)),fila([['t:1,0','t:1,1']],c(0),0),fila([['t:1,2']],c(0,4),0),mk('t:1,2','g',c(0,4)))),
  B('^A remark for the curious: in the second one two is happier, and one loses nothing. So the first equilibrium is not even Pareto efficient. With strict preferences this could not happen.',sh('n',c(0)))
]);

V.section('Question 4: how much insurance');
V.doc('r1',[
  {q:'4',t:'Wealth w. With probability p an accident costs D. Pay x for an insurance that gives back λx if the accident occurs.'},
  {tab:{k:'t',cell:50,cw:210,fs:20,cor:'x = amount paid',head:['no accident (1 − p)','accident (p)'],side:['final wealth'],data:[['w − x','w − x − D + λx']],hid:1}},
  {tab:{k:'e',cell:42,cw:128,fs:19,cor:'w = 100, D = 40, p = 1/4, λ = 4',head:['no accident','accident','expected'],side:['x = 0','x = 5','x = 10','x = 12'],data:[['100','60','90'],['95','75','90'],['90','90','90'],['88','96','90']],hid:1},k:'ex'}
],[
  B('Fourth question. You have wealth w, and with probability p you lose D. You can buy insurance: you pay x now, and you receive lambda x if the accident happens.'),
  B('The first thing to write is always the same: how much you have in each case. ^Without the accident: w minus x. ^With the accident: w, minus x, minus the damage, plus the refund. The premium is paid in both cases.',all(fila([['t:0,0']],c(0),0),fila([['t:0,1']],c(1),0))),
  B('^Try some numbers. Without insurance: one hundred, or sixty. ^Pay five: ninety-five, or seventy-five. ^Pay ten: ninety, and ninety. ^Pay twelve: now you are better off with the accident. ^And the expected value? Always ninety. This is the key to the first part.',all(sh('ex',c(0)),fila([['e:0,0','e:0,1']],c(0,.8),0),fila([['e:1,0','e:1,1']],c(1),0),fila([['e:2,0','e:2,1']],c(2),0),mk(['e:2,0','e:2,1'],'g',c(2,.6)),fila([['e:3,0','e:3,1']],c(3),0),fila(['e:0,2','e:1,2','e:2,2','e:3,2'],c(4),.25),mk(['e:0,2','e:1,2','e:2,2','e:3,2'],'y',c(4,1.2))))
]);
const vz=z=>1-Math.exp(-(z-48)/17),P4=V.plot({W:520,H:300,x:[52,108],y:[.15,1.02],xt:[60,70,80,90,100],yt:[],xl:'final wealth',yl:'utility',m:{l:34},curves:[{h:0,d:zz(52,108,80).map(z=>[z,vz(z)]),c:YE,w:3}],extra:(X,Y)=>'<path data-k="gp" d="" stroke="#fff" stroke-width="2" stroke-dasharray="3 4"/><path data-k="ch" d="" stroke="#ff862f" stroke-width="2.6" fill="none"/><circle data-k="q0" r="6" fill="#fff"/><circle data-k="q1" r="6" fill="#fff"/><circle data-k="qm" r="7" fill="#ff862f"/>'+V.g('top',V.cir(X(90),Y(vz(90)),7,GR)+V.t(X(90)-8,Y(vz(90))-14,'90 for sure',{s:15,f:GR,a:'end'}))});
const corda=x=>{const a=100-x,b=60+3*x,Q=(k,X,Y)=>{const e=V.els(k)[0];e.setAttribute('cx',P4.X(X));e.setAttribute('cy',P4.Y(Y))};V.els('ch')[0].setAttribute('d','M'+P4.X(b)+' '+P4.Y(vz(b))+'L'+P4.X(a)+' '+P4.Y(vz(a)));V.els('gp')[0].setAttribute('d','M'+P4.X(90)+' '+P4.Y(vz(90))+'V'+P4.Y(.75*vz(a)+.25*vz(b)));Q('q0',b,vz(b));Q('q1',a,vz(a));Q('qm',90,.75*vz(a)+.25*vz(b))};
V.doc('r2',[
  {q:'4 a',t:'Fair price: λ = 1/p. Show that a risk-averse individual chooses x = pD, and is fully insured.'},
  {cols:[[{svg:P4.svg,vb:P4.vb,w:470}],[
    {tex:R`⟦a|E=(1-${p})(w-x)+${p}(w-x-D+${la}x)⟧`,size:18},
    {tex:R`⟦b|=w-x-${p}D+${p}${la}x⟧⟦d|\;=\;w-${p}D⟧`,size:21},
    {p:'the same for every x',cls:'l',k:'e'},
    {tex:R`⟦f|x=${p}D:\ \ ${la}x=D,\ \ w-${p}D\text{ in both states}⟧`,size:19},
    {p:'So x = pD gives <b>for sure</b> what every other x gives on average. A risk-averse person finds it at least as good as all of them.',cls:'l',k:'g'}]],tpl:'1.05fr 1fr',gap:22}
],[
  B('Part a: the price is fair, lambda is one over p. Compute the expected wealth. ^Multiply and add: ^the premium goes out, and p lambda x comes back, which is exactly x. ^What remains is w minus p D. It does not depend on x.',{run:all(onceC(0,()=>corda(0)),sh('a',c(0)),sh('b',c(1)),sh(['d','e'],c(2)))}),
  B('^And with x equal to p D? The refund is D: it covers the whole damage. You have w minus p D in both cases, with certainty.',{run:all(sh('f',c(0)),moto(s=>corda(10*s),c(0,.5),3.5),sh('top',c(0,3.8)))}),
  B('^So all the choices have the same average, and one of them has no risk. That is precisely the definition of risk aversion: the expected value for sure is at least as good as the lottery. We did not even need expected utility.',{run:all(sh('g',c(0)),moto(s=>corda(10-10*Math.sin(s*Math.PI)),c(0,1),5))}),
  B('In the picture you see it with a concave v. The orange point is the expected utility: it is always below the curve, and touches it only when the two outcomes meet.',{run:moto(s=>corda(10-10*s),.6,3)})
]);
V.doc('r3',[
  {q:'4 b',t:'Now pλ < 1: the insurer makes a profit. v is twice differentiable, the individual is strictly risk-averse. Show that λx < D.'},
  {tex:R`⟦a|U(x)=(1-${p})\,${v}(w-x)+${p}\,${v}(w-x-D+${la}x)⟧`,size:23},
  {tex:R`⟦b|U'(x)=-(1-${p})\,${v}'(w-x)+${p}(${la}-1)\,${v}'(w-x-D+${la}x)⟧`,size:23},
  {p:'At <b>full insurance</b>, x = D/λ, the two states give the same wealth: w − D/λ.',k:'n'},
  {tex:R`⟦d|U'(D/${la})=\big[-(1-${p})+${p}${la}-${p}\big]\,${v}'⟧⟦e|\;=\;(${p}${la}-1)\,${v}'(w-D/${la})⟧⟦f|\;<\;0⟧`,size:23},
  {p:'From full insurance, buying <em>a little less</em> makes you better off.',cls:'mid',k:'g'}
],[
  B('Part b. Now the insurance is expensive: p lambda is less than one. Here we use expected utility. ^Write it as a function of x: with probability one minus p you do not have the accident, with probability p you do.',sh('a',c(0))),
  B('^Take the derivative. In the first term x has a minus. In the second its coefficient is lambda minus one, by the chain rule.',sh('b',c(0))),
  B('Now the trick. Do not look for the optimum: test one point, full insurance. ^There the two wealths are equal, so v prime is the same in both terms, and you can collect it. ^In the bracket, the two p cancel. ^You are left with p lambda minus one, which is negative.',all(sh('n',c(0)),sh('d',c(1)),sh('e',c(2)),sh('f',c(2,1.4)))),
  B('^At full insurance, the slope is negative. So a little less insurance is better.',sh('g',c(0)))
]);
const Ux=x=>.75*Math.log(100-x)+.25*Math.log(60+2*x),P5=V.plot({W:560,H:300,x:[0,20],y:[4.436,4.484],xt:[0,5,10,15,20],yt:[],xl:'x: how much you pay for the insurance',yl:'expected utility',m:{l:34},curves:[{k:'cu',h:0,d:zz(0,20,80).map(x=>[x,Ux(x)]),c:YE,w:3},{k:'tg',d:[[13.333-3.6,Ux(13.333)+3.6*.25/86.667],[13.333+3.6,Ux(13.333)-3.6*.25/86.667]],c:RD,w:3}],pts:[{k:'fu',x:13.333,y:Ux(13.333),c:RD,r:6.5,l:'full insurance',dx:44,dy:-14},{k:'op',x:2.5,y:Ux(2.5),c:GR,r:6.5,l:'optimum, x = 2.5',dx:6,dy:-13}]});
V.doc('r4',[
  {p:'w = 100, D = 40, p = 1/4, λ = 3, v = ln',cls:'p'},
  {svg:P5.svg,vb:P5.vb,w:560},
  {tex:R`⟦a|${v}\text{ strictly concave}\Rightarrow U\text{ strictly concave}⟧⟦b|\;\Rightarrow\;U'(x)<0\ \text{ for every } x\ge D/${la}⟧`,size:21},
  {tex:R`⟦d|\text{so the optimum } x^*<D/${la}⟧⟦e|\;:\quad ${la}x^*<D⟧`,size:24}
],[
  B('One step is missing. ^A negative slope at one point says only that this point is not the best. Could the best be further right? No. Why?',all(sh('fu',c(0)),traccia('tg',c(0),.8))),
  B('^Because v is strictly concave: that is strict risk aversion. Then U is concave too, and its slope can only decrease. ^If it is negative here, it is negative everywhere to the right.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^So the optimum is before full insurance. ^Lambda x is less than D: partial insurance. ^In this example you pay two and a half, and if the accident comes you get back seven and a half, out of forty.',all(sh('d',c(0)),sh('e',c(1)),sh('op',c(2)))),
  B('Do not forget this step in the exam. Many people stop at the derivative, but it is concavity that closes the argument. And we also used that v is increasing, for the sign.')
]);

V.section('Question 5: a competitive equilibrium');
V.doc('eq1',[
  {q:'5',t:'Two people, two goods. u<sub>A</sub> = x₁x₂, u<sub>B</sub> = x₁²x₂, endowments e<sub>A</sub> = (2, 3), e<sub>B</sub> = (5, 4). Prices (p₁, 1).'},
  {tab:{k:'t',cell:44,cw:200,fs:19,head:['income','MRS = price ratio'],side:['A','B'],data:[['2p₁ + 3','x₂ / x₁ = p₁'],['5p₁ + 4','2x₂ / x₁ = p₁']],hid:1}},
  {tex:R`⟦a|A:\quad p_1x_1+x_2=2p_1+3⟧⟦b|,\quad x_2=p_1x_1\ \Rightarrow\ 2p_1x_1=2p_1+3⟧`,size:21},
  {tex:R`⟦d|x^A=\Big(\frac{2p_1+3}{2p_1},\ \frac{2p_1+3}{2}\Big)⟧`,size:25},
  {tex:R`⟦e|B:\quad x_2=\tfrac12p_1x_1\ \Rightarrow\ \tfrac32p_1x_1=5p_1+4⟧`,size:21},
  {tex:R`⟦f|x^B=\Big(\frac{2(5p_1+4)}{3p_1},\ \frac{5p_1+4}{3}\Big)⟧`,size:25}
],[
  B('Last question. Two people, two goods, and no money: each one owns some quantities. The price of good two is one. ^How much is A worth? He sells what he has: two units of good one, three of good two. Two p one plus three. ^B: five p one plus four.',all(fila([['t:0,0']],c(0),0),fila([['t:1,0']],c(1),0))),
  B('The best bundle is where the marginal rate of substitution equals the price ratio. ^For A it is x two over x one. ^For B it is twice that, because good one has exponent two.',all(fila([['t:0,1']],c(0),0),fila([['t:1,1']],c(1),0))),
  B('^Put it in the budget. ^A spends the same amount on the two goods: half of his income each. ^So the demand is: half the income, divided by the price.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)))),
  B('^For B the same, but two thirds go to good one, and one third to good two. ^This is his demand.',all(sh('e',c(0)),sh('f',c(1)))),
  B('A shortcut you can use to check: with exponents a and b, the shares of income are a over a plus b, and b over a plus b. One half and one half. Two thirds and one third.')
]);
V.doc('eq2',[
  {q:'5 c',t:'Find the competitive equilibrium: the prices at which the demands add up to what exists.'},
  {tex:R`⟦a|\underbrace{\frac{2p_1+3}{2p_1}}_{A}+\underbrace{\frac{2(5p_1+4)}{3p_1}}_{B}⟧⟦b|\;=\;2+5=7⟧`,size:25},
  {tex:R`⟦d|1+\frac{3}{2p_1}+\frac{10}{3}+\frac{8}{3p_1}=7⟧⟦e|\;\Rightarrow\;\frac{25}{6p_1}=\frac{8}{3}⟧⟦f|\;\Rightarrow\;p_1=\frac{25}{16}⟧`,size:24},
  {tab:{k:'t',cell:42,cw:140,fs:19,head:['good 1','good 2'],side:['A','B','total'],data:[['1.96','3.0625'],['5.04','3.9375'],['7','7']],hid:1}},
  {p:'One market is enough: if everybody spends all the income and good 1 clears, good 2 clears too. But use it as a <b>check</b>.',k:'n'}
],[
  B('Now the equilibrium. ^Add the two demands for good one, ^and set them equal to what exists: seven.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^Split the fractions. ^Move the numbers to the right, and put together the terms with p one. ^The price is twenty-five over sixteen, about one point five six.',all(sh('d',c(0)),sh('e',c(1)),sh('f',c(2)))),
  B('^Substitute in the demands. A gets one point nine six, and three point zero six. ^B gets five point zero four, and three point nine four.',all(fila([['t:0,0','t:0,1']],c(0),0),fila([['t:1,0','t:1,1']],c(1),0))),
  B('^And the second good? You do not need its equation: if everyone spends all the income, the second market clears by itself. ^But add it up: seven, and seven. It is a free check, always do it.',all(sh('n',c(0)),fila([['t:2,0','t:2,1']],c(1),0),mk(['t:2,0','t:2,1'],'g',c(1,.5)))),
  B('And remember: an equilibrium is the prices together with the allocation. Write both.')
]);
const S=46,X0=34,Y0=356,ex=x=>X0+x*S,ey=y=>Y0-y*S,pa=(f,a,b,n)=>{let s='';zz(a,b,n).forEach(x=>{const y=f(x);if(y>=0&&y<=7)s+=(s?'L':'M')+ex(x).toFixed(1)+' '+ey(y).toFixed(1)});return s},PP=25/16,kA=1.96*3.0625,kB=5.04*5.04*3.9375;
const Z=(x,y)=>[470+(x-2)*1500,196-(y-3)*1500*.9];
const box='<rect x="'+ex(0)+'" y="'+ey(7)+'" width="'+7*S+'" height="'+7*S+'" fill="#0b0d10" stroke="#7d838c" stroke-width="1.8"/>'+V.t(ex(0)-14,ey(0)+16,'A',{s:18,f:BL})+V.t(ex(7)+14,ey(7)-4,'B',{s:18,f:OR})+V.t(ex(3.5),ey(0)+20,'good 1',{s:14,f:'#c9c9c9'})+'<text transform="translate('+(X0-12)+' '+ey(3.5)+') rotate(-90)" font-size="14" text-anchor="middle" style="fill:#c9c9c9">good 2</text>'
 +'<path data-k="bu" data-h d="'+pa(x=>3-PP*(x-2),0,7,140)+'" stroke="'+GR+'" stroke-width="2.6" fill="none"/><path data-k="ia" data-h d="'+pa(x=>kA/x,.5,7,140)+'" stroke="'+BL+'" stroke-width="2.6" fill="none"/><path data-k="ib" data-h d="'+pa(x=>7-kB/((7-x)*(7-x)),0,6,140)+'" stroke="'+OR+'" stroke-width="2.6" fill="none"/>'+V.g('en',V.cir(ex(2),ey(3),5,'#fff')+V.t(ex(2)-10,ey(3)+20,'start',{s:14,a:'end'}),0)+V.g('eqd',V.cir(ex(1.96),ey(3.0625),5.5,YE)+V.t(ex(2)-12,ey(3)+22,'equilibrium',{s:14,a:'end',f:YE}))
 +V.g('zo',V.cir(ex(1.98),ey(3.03),13,'none',' stroke="#c9c9c9" stroke-width="1.6"')+V.l(ex(1.98)+13,ey(3.03)-4,392,136,'#7d838c',1.2)+'<circle cx="474" cy="160" r="104" fill="#0b0d10" stroke="#c9c9c9" stroke-width="1.6"/><path d="M'+[1.945,2.03].map(x=>Z(x,3-PP*(x-2)).map(q=>q.toFixed(1)).join(' ')).join('L')+'" stroke="'+GR+'" stroke-width="2.6"/>'+V.cir(...Z(2,3),6,'#fff')+V.cir(...Z(1.96,3.0625),6,YE)+V.t(Z(2,3)[0]+12,Z(2,3)[1]+4,'start',{s:14,a:'start'})+V.t(Z(1.96,3.0625)[0]+12,Z(1.96,3.0625)[1]+2,'equilibrium',{s:14,a:'start',f:YE}));
V.doc('eq3',[
  {cols:[[{svg:box,vb:[590,384],w:590}],[
    {p:'before the trade, the MRS of A is <b>1.5</b>, that of B is <b>1.6</b>',cls:'l',k:'a'},
    {p:'B values good 1 a little more: A sells, B buys',cls:'l',k:'b'},
    {p:'A gives <b>0.04</b> of good 1 for <b>0.0625</b> of good 2',cls:'l',k:'d'},
    {p:'after it, both are 25/16: the two curves <b>touch</b>',cls:'l',k:'e'}]],tpl:'1.75fr 1fr',gap:20}
],[
  B('Let us look at it in the Edgeworth box. A measures from the bottom left, B from the top right. The white point is what they have at the start.'),
  B('^For A, one unit of good one is worth one point five units of good two. ^For B, one point six. They almost agree: so there is little to exchange, but there is something. The price is in between.',all(sh('a',c(0)),sh('b',c(1)),sh('bu',c(1,2.5)))),
  B('^Zoom in. A gives four hundredths of good one, and receives six hundredths of good two. A tiny trade.',all(sh('zo',c(0)),sh('d',c(0,1)))),
  B('^And at the equilibrium both rates are equal to the price. The two indifference curves touch there, and do not cross.',all(hi0('en',c(0)),sh('eqd',c(0)),sh('ia',c(0)),sh('ib',c(0,.6)),sh('e',c(0))))
]);
V.doc('eq4',[
  {q:'5 d',t:'Is the competitive equilibrium allocation Pareto optimal?'},
  {p:'<b>Yes</b>, by the first welfare theorem.',cls:'big',k:'f'},
  {p:'Suppose another allocation b makes one person better off, and nobody worse off.',cls:'ans',k:'a'},
  {p:'The one who is better off could not afford it: his new bundle costs <b>more</b> than his income. For the other, it costs <b>at least</b> his income.',cls:'ans',k:'b'},
  {tex:R`⟦d|p\cdot b_A+p\cdot b_B\;>\;p\cdot e_A+p\cdot e_B⟧`,size:25},
  {p:'But b uses the same 7 and 7 units: the two sides must be equal. Contradiction.',cls:'ans',k:'e'},
  {p:'The two MRS are equal: '+K(R`\tfrac{3.0625}{1.96}=\tfrac{2\cdot 3.9375}{5.04}=\tfrac{25}{16}`)+'<br>The slides say "Pareto stable": it is the same thing.',k:'n'}
],[
  B('Last point: is it Pareto optimal? ^Yes: the first welfare theorem. In the exam name it, say that the preferences are monotone, and add the reason, which is short.',sh('f',c(0))),
  B('^Suppose there is a better allocation. ^The person who gains did not choose that bundle, so it was too expensive. The other one is not worse off, so his new bundle costs at least as much as his income.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^Add up: the new allocation costs more than everything they own. ^But it is made of the same goods. Impossible.',all(sh('d',c(0)),sh('e',c(1)))),
  B('^And if you want a second argument: the two marginal rates are equal, so there is no exchange left that both would accept.',sh('n',c(0)))
],{gap:15});

V.section('To take away');
V.doc('end',[
  {p:'What this mock teaches',cls:'kick',k:'k'},
  {p:'In a definition, the small words count: <em>the</em> best, <em>for every</em> set.',cls:'mid',k:'a'},
  {p:'False? Give the reason <em>and</em> an example.',cls:'mid',k:'b'},
  {p:'Do not solve for the optimum if testing one point, plus concavity, is enough.',cls:'mid',k:'d'},
  {p:'An equilibrium is prices <em>and</em> allocation. Add up the second good: it is a free check.',cls:'mid',k:'e'}
],[
  B('^To take away. ^In the definitions the small words count: the best, for every set. ^When something is false, give the reason and one example. ^In the insurance problem, testing one point was enough, but only thanks to concavity. ^And an equilibrium is made of prices and quantities, together. Good luck.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3)),sh('e',c(4))))
],{gap:22});
})();
