/* Computational Microeconomics, lesson 13: dominance and best response (Topic 7-1). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,luce,hi0,dim,traccia,moto}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd';
V.lesson({n:'m13',label:'Lesson 13',title:'What would a rational player never do?',subject:'Computational Microeconomics',poster:['mix',.97]});
V.section('One row beats the other');
V.esame({kick:'Computational Microeconomics · lesson 13',title:'What would a rational player never do?',sub:'Dominance, the prisoners\' dilemma, and best responses.',say:'What would a rational player never do? Before we ask what the others will play, there are choices we can throw away.'});
const Ga=V.matr({k:'a',rows:['U','D'],cols:['L','R'],cells:[[[2,3],[5,0]],[[1,0],[4,3]]],cw:110,rh:62,fs:24,n1:'1',n2:'player 2'});
V.doc('ga',[{svg:Ga.svg,vb:Ga.vb,w:430},{p:'D is <em>dominated</em> by U: whatever the other does, U pays more',cls:'mid',k:'n'}],[
  B('You are player one: you choose the row. The first number, in pink, is yours. The other player chooses the column at the same time, and you do not know which one.'),
  B('^Suppose he plays L. U gives you two, D gives you one. ^Suppose he plays R. Five against four.',all(sh(['ah:0,0','ah:1,0'],c(0)),hi0(['ah:0,0','ah:1,0'],c(1)),sh(['ah:0,1','ah:1,1'],c(1)))),
  B('^In both cases U is better. So D is dominated. And notice: ^you did not have to guess anything about the other player.',all(hi0(['ah:0,1','ah:1,1'],c(0)),sh(['axr:1','n'],c(0))))
]);
const Gb=V.matr({k:'b',rows:['U','M','D'],cols:['L','C','R'],cells:[[[8,3],[0,4],[4,4]],[[4,2],[1,5],[5,3]],[[3,7],[0,1],[2,0]]],cw:104,rh:56,fs:22,n1:'1',n2:'player 2'});
V.doc('gb',[{svg:Gb.svg,vb:Gb.vb,w:470},{p:'M against D: 4 &gt; 3, &nbsp;1 &gt; 0, &nbsp;5 &gt; 2',cls:'mid',k:'n'},{p:'C against R: 4 = 4, &nbsp;5 &gt; 3, &nbsp;1 &gt; 0. Only <em>weakly</em> better',cls:'mid',k:'m'}],[
  B('A larger game. To dominate, a row must win in every column. ^Look at M and D. Four beats three, one beats zero, five beats two. ^D is dominated.',all(sh(['bR:1','bR:2','n'],c(0)),sh('bxr:2',c(1)))),
  B('^Now take the point of view of player two: the blue numbers, and columns C and R. Against M and D, column C is better. But against U they give the same, four and four. ^One tie is enough: C dominates R only weakly. When we say dominated, we mean strictly.',all(hi0(['bR:1','bR:2','bxr:2'],c(0)),sh(['bC:1','bC:2'],c(0)),sh('bh:0,1',c(1)),sh('bh:0,2',c(1)),sh('m',c(1))))
]);
V.section('Sometimes you have to mix');
const Gc=V.matr({k:'c',rows:['U','M','D'],cols:['L','R'],cells:[[[4,1],[0,2]],[[0,0],[4,0]],[[1,3],[1,2]]],cw:92,rh:54,fs:21});
const bar=(y,n,k)=>V.t(82,y+24,n,{s:17,a:'end',f:'#5cd0b3'})+'<rect x="94" y="'+y+'" width="280" height="34" rx="7" fill="#12171b"/><rect data-k="'+k+'" x="94" y="'+y+'" width="0" height="34" rx="7" fill="#5cd0b3"/>';
const bars={svg:bar(30,'against L','bl')+bar(84,'against R','br')+V.l(164,12,164,132,PK,3,' stroke-dasharray="7 6"')+V.t(164,154,'D gives 1',{s:16,f:PK})+V.g('vv',V.t(234,54,'2',{s:20,f:'#000',w:700,x:' dx="-14"'})+V.t(234,108,'2',{s:20,f:'#000',w:700,x:' dx="-14"'})),vb:[380,166],w:400};
V.doc('mix',[{cols:[[{svg:Gc.svg,vb:Gc.vb,w:300}],[{p:'half U, half M',cls:'mid',k:'h'},bars]],tpl:'.8fr 1.1fr'},
  {tex:R`⟦d|s_i\ \text{is dominated if some } \textcolor{#5cd0b3}{\sigma_i}\in\Delta S_i\ \text{gives}\quad u_i(\textcolor{#5cd0b3}{\sigma_i},s_{-i})>u_i(s_i,s_{-i})\ \text{ for every } s_{-i}⟧`,size:21}],[
  B('Third game. U is great against L and useless against R. M is the opposite. D always gives one: it looks like the safe choice. ^No single row beats it.',sh('cR:2',c(0))),
  B('^But toss a coin between U and M. Against L you get four half of the time: two on average. Against R, again two. ^Both are more than one. So D is dominated, by a mixed strategy.',all(sh('h',c(0)),moto(v=>['bl','br'].forEach(k=>V.els(k).forEach(e=>e.setAttribute('width',140*v))),c(0,1.4),2),sh('vv',c(0,3.4)),sh('cxr:2',c(1)))),
  B('^Here is the definition. A pure strategy is dominated if some strategy, pure or mixed, gives strictly more against every strategy of the others.',sh('d',c(0)))
]);
V.section('The prisoners\' dilemma');
const Gp=V.matr({k:'p',rows:['C','D'],cols:['C','D'],cells:[[[2,2],[0,3]],[[3,0],[1,1]]],cw:110,rh:62,fs:24,n1:'1',n2:'player 2'});
V.doc('pd',[{cols:[[{svg:Gp.svg,vb:Gp.vb,w:380}],[{p:'For each player, D dominates C.',cls:'ans',k:'a'},{p:'Prediction: (D, D). Everybody gets 1.',cls:'ans',k:'b'},{p:'But (C, C) gives 2 to both: (D, D) is <b>Pareto dominated</b>.',cls:'ans',k:'d'},{p:'The other three outcomes are efficient.',cls:'ans',k:'e'}]],tpl:'1fr 1.1fr'},
  {p:'Private incentives can lead a group where nobody wants to go',cls:'mid',k:'n'}],[
  B('A famous game. Cooperate, or defect. ^If the other cooperates, defecting gives three instead of two. If he defects, one instead of zero. So C is dominated, for both.',all(sh('a',c(0)),sh(['pxr:0','pxc:0'],c(0,5.5)))),
  B('^The prediction is defect, defect, and each of them gets one. ^Yet by cooperating they would both get two. ^This outcome is Pareto dominated: another one is better for everybody. The other three are efficient, because to improve one player you must hurt the other.',all(sh(['pg:1,1','b'],c(0)),hi0(['pxr:0','pxc:0'],c(1)),sh('ph:0,0',c(1)),sh('d',c(2)),sh('e',c(2,3.5)))),
  B('^Could they take revenge, or sign a contract, or meet again tomorrow? Yes, but then it is another game, and these things must be written in it.',sh('n',c(0)))
]);
V.section('Best response to a belief');
const Gr=V.matr({k:'r',rows:['U','M','D'],cols:['L','C','R'],cells:[[[2,6],[0,4],[4,4]],[[3,3],[0,0],[1,5]],[[1,1],[3,5],[2,3]]],cw:92,rh:52,fs:20});
V.doc('br',[{cols:[[{svg:Gr.svg,vb:Gr.vb,w:350}],[{tex:R`⟦t|\textcolor{#caa3e8}{\theta_{-1}}=\left(\tfrac13,\ \tfrac12,\ \tfrac16\right)⟧`,size:24},{tex:R`⟦u|U:\ \tfrac13\cdot2+\tfrac12\cdot0+\tfrac16\cdot4=\tfrac86⟧`,size:21},{tex:R`⟦m|M:\ \tfrac13\cdot3+\tfrac12\cdot0+\tfrac16\cdot1=\tfrac76⟧`,size:21},{tex:R`⟦d|D:\ \tfrac13\cdot1+\tfrac12\cdot3+\tfrac16\cdot2=\tfrac{13}6⟧`,size:21}]],tpl:'1fr 1.05fr'},
  {p:'The <em>best response</em> to a belief is the strategy with the highest expected payoff',cls:'mid',k:'n'}],[
  B('Dominance removes the absurd choices, but usually more than one remains. Then you need a belief: how likely is each column? ^The best response is the strategy with the highest expected payoff, given that belief.',sh('n',c(0))),
  B('^If you are sure of L, look at the first column only. The best is M, with three.',all(sh(['rC:0','rh:1,0'],c(0)))),
  B('^Now believe one third, one half, one sixth. ^For each row, multiply and add. U gives eight sixths, ^M seven sixths, ^D thirteen sixths. ^The best response is D.',all(hi0(['rC:0','rh:1,0'],c(0)),sh('t',c(0)),sh('u',c(1)),sh('m',c(2)),sh('d',c(3)),sh('rR:2',c(4)),luce('d',c(4)))),
  B('This is only arithmetic. The strategic part is forming a good belief. And your choice cannot change the other player\'s mind: he moves at the same time, and does not see it.')
]);
V.section('Two roads, one set');
const L=(u,v)=>[[0,v],[1,u]],P=V.plot({W:470,H:320,x:[0,1],y:[0,6.4],xt:[0,.5,1],yt:[0,2,4,6],xl:'p, probability of L',yl:'expected payoff',curves:[{k:'cu',d:L(6,0),c:PK,w:3.4,h:0},{k:'cm',d:L(2,5),c:OR,w:3.4,h:0},{k:'cd',d:L(3,3),c:GR,w:3.4,h:0},{k:'cx',d:L(10/3,10/3),c:YE,w:3.6,dash:'9 7'}],m:{r:34},extra:(X,Y)=>V.t(X(1)+8,Y(6)+5,'U',{s:18,f:PK,w:700,a:'start'})+V.t(X(1)+8,Y(2)+5,'M',{s:18,f:OR,w:700,a:'start'})+V.t(X(1)+8,Y(3)+12,'D',{s:18,f:GR,w:700,a:'start'})+V.g('env','<path d="M'+[[0,5],[5/9,10/3],[1,6]].map(p=>X(p[0])+' '+Y(p[1])).join('L')+'" fill="none" stroke="#fff" stroke-width="12" stroke-opacity=".25" stroke-linecap="round" stroke-linejoin="round"/>')});
const Gl=V.matr({k:'l',rows:['U','M','D'],cols:['L','R'],cells:[[[6,3],[0,1]],[[2,1],[5,0]],[[3,2],[3,1]]],cw:86,rh:50,fs:20});
V.doc('ud',[{cols:[[{svg:Gl.svg,vb:Gl.vb,w:270},{p:K(R`B_1`)+': best response to some belief',cls:'ans',k:'b'},{p:K(R`UD_1`)+': not dominated',cls:'ans',k:'u'}],[{svg:P.svg,vb:P.vb,w:470}]],tpl:'.8fr 1.2fr'},
  {tex:R`⟦t|\text{finite game, two players:}\qquad B_i=UD_i⟧`,size:26}],[
  B('We now have two ideas of a reasonable strategy. ^The strategies that are a best response to at least one belief. ^And the strategies that are not dominated. Do they give the same list?',all(sh('b',c(0)),sh('u',c(1)))),
  B('Look at this game. Each line is the expected payoff of one row, as the belief changes. ^The best you can do is the upper edge. ^The line of D never touches it. So D is not a best response to any belief.',all(sh('env',c(0)),sh('lR:2',c(1)))),
  B('^And indeed, one third of U and two thirds of M gives ten thirds against both columns: always above three. D is dominated.',all(sh('cx',c(0)),sh('lxr:2',c(0,3)))),
  B('^This is a theorem. In a finite game with two players, the two sets are equal. A strategy is dominated exactly when no belief can justify it.',sh('t',c(0)))
]);
const G4=V.matr({k:'z',rows:['W','X','Y','Z'],cols:['L','R'],cells:[[[2,4],[2,5]],[[2,0],[7,1]],[[6,5],[1,2]],[[5,6],[3,0]]],cw:92,rh:50,fs:20});
V.doc('proc',[{cols:[[{svg:G4.svg,vb:G4.vb,w:290}],[{p:'1. Best responses to a sure column: X and Y are in.',cls:'ans',k:'a'},{p:'2. Rows beaten by another row: W is out, Z beats it.',cls:'ans',k:'b'},{p:'3. In doubt: Z. Is it beaten by a mix of X and Y?',cls:'ans',k:'d'},{tex:R`⟦e|2p+6(1-p)>5\Rightarrow p<\tfrac14⟧`,size:22},{tex:R`⟦f|7p+(1-p)>3\Rightarrow p>\tfrac13⟧`,size:22},{p:'Impossible together: Z stays. The set is X, Y, Z.',cls:'ans',k:'g'}]],tpl:'.75fr 1.2fr'}],[
  B('So here is the practical recipe. ^First, the easy beliefs: against L the best is Y, against R the best is X. They are in. ^Then look for rows beaten by another row. Z beats W: out.',all(sh('a',c(0)),sh(['za:2,0','za:1,1'],c(0,1.5)),sh('b',c(1)),sh('zxr:0',c(1,2)))),
  B('^Only Z is left in doubt. Could a mix of X and Y dominate it? Against L, the weight of X must be less than one quarter. ^Against R, more than one third. ^Both together are impossible. So Z is not dominated, and some belief makes it the best choice: for example, three fifths on L.',all(sh('d',c(0)),sh('e',c(0,3)),sh('f',c(1)),sh('g',c(2)),sh('zR:3',c(2))))
]);
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Dominated: another strategy, maybe mixed, pays more in <em>every</em> case.',cls:'mid',k:'a'},{p:'Dominance compares strategies. Pareto compares outcomes.',cls:'mid',k:'b'},{p:'Best response: the highest expected payoff, given a belief.',cls:'mid',k:'d'},{p:'No belief justifies it? Then it is dominated.',cls:'mid',k:'e'}],[
  B('^In short. ^A strategy is dominated when another one, maybe mixed, pays more in every case. ^Do not confuse it with Pareto, which compares outcomes. ^A best response is the best choice given a belief. ^And if no belief justifies a strategy, it is dominated. Next: what if I know that you will never play a dominated strategy?',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3)),sh('e',c(4))))
],{gap:24});
})();
