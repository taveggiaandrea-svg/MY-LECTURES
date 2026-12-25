/* Computational Microeconomics, lesson 15: Nash equilibrium, pure and mixed (Topics 8-1 and 8-3). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd',TE='#5cd0b3';
V.lesson({n:'m15',label:'Lesson 15',title:'When does nobody want to change?',subject:'Computational Microeconomics',poster:['alg',.97]});
V.section('When beliefs are correct');
V.esame({kick:'Computational Microeconomics · lesson 15',title:'When does nobody want to change?',sub:'Nash equilibrium: in a matrix, and with a coin.',say:'When does nobody want to change? Today: Nash equilibrium, the most famous idea of game theory.'});
const Gs=V.matr({k:'s',rows:['A','B'],cols:['A','B'],cells:[[[2,1],[0,0]],[[0,0],[1,2]]],cw:120,rh:66,fs:25,n1:'1',n2:'player 2'});
V.doc('why',[{cols:[[{svg:Gs.svg,vb:Gs.vb,w:380}],[{p:'a convention, repeated a thousand times',cls:'ans',k:'a'},{p:'an agreement made before the game',cls:'ans',k:'b'},{p:'a mediator who suggests what to do',cls:'ans',k:'d'}]],tpl:'1fr 1.05fr'},{p:'Then each player expects what the other will <em>really</em> do',cls:'mid',k:'n'}],[
  B('^In the battle of the sexes, two reasonable people could end up here, with zero, because their beliefs were wrong. Sometimes life is like that: you look for a friend on your first day at Disneyland, without a phone.',sh('sh:0,1',c(0,2))),
  B('^But often something has already solved the problem. A convention, ^an agreement, ^or a mediator. ^Then each player expects exactly what the other will do.',all(sh('a',c(0,2)),sh('b',c(1)),sh('d',c(2)),sh('n',c(3)),hi0('sh:0,1',c(3)))),
  B('^And in that case only some outcomes can last. In A, A nobody wants to move alone: player one would drop from two to zero, player two from one to zero. ^The same in B, B. ^In the other two cells, both want to move.',all(sh('sg:0,0',c(0)),sh('sg:1,1',c(1))))
]);
V.doc('def',[{tex:R`⟦a|s\ \text{is a \textbf{Nash equilibrium} if}\quad s_i\in BR_i(s_{-i})\ \text{ for every player } i⟧`,size:26},{tex:R`⟦b|u_i(s_i,s_{-i})\;\ge\;u_i(s_i',s_{-i})\quad\text{for every } s_i'⟧`,size:28},{p:'Nobody gains by changing <em>alone</em>',cls:'big',k:'d'},{p:'<b>strict</b>: whoever changes loses something',cls:'mid',k:'e'}],[
  B('^A profile of strategies is a Nash equilibrium if everyone is playing a best response to the others. ^In numbers: no other strategy would give more, as long as the others stay where they are.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^Nobody gains by changing alone. Alone is the important word: in the prisoners\' dilemma, defect defect is an equilibrium, although together they could do better.',sh('d',c(0))),
  B('You can read it as a stable point, as a convention, as an agreement that enforces itself, or as good advice: advice that is good for everyone at the same time.'),
  B('^If the best response is unique for every player, the equilibrium is called strict.',sh('e',c(0)))
],{gap:28});
V.section('How to find it in a matrix');
const Ga=V.matr({k:'a',rows:['J','K','L','M'],cols:['X','Y','Z'],cells:[[[5,6],[3,7],[0,4]],[[8,3],[3,1],[5,2]],[[7,5],[4,4],[5,6]],[[3,4],[7,5],[3,3]]],cw:108,rh:58,fs:23,n1:'1',n2:'player 2'});
V.doc('alg',[{cols:[[{svg:Ga.svg,vb:Ga.vb,w:440}],[{p:'1. For each column, the best payoff of player 1',cls:'ans',k:'p1'},{p:'2. For each row, the best payoff of player 2',cls:'ans',k:'p2'},{p:'3. Marked twice: Nash equilibrium',cls:'ans',k:'p3'},{p:'(L, Z) is not strict: with K, player 1 also gets 5',cls:'ans',k:'p4'}]],tpl:'1.15fr 1fr'}],[
  B('In a matrix there is a mechanical recipe. ^First, for each column, mark the highest payoff of player one. In column X it is eight. ^In Y, seven. ^In Z, five, twice.',all(sh('p1',c(0)),sh('aa:1,0',c(0,4)),sh('aa:3,1',c(1)),sh(['aa:1,2','aa:2,2'],c(2)))),
  B('^Then, for each row, mark the highest payoff of player two. Row J, seven. ^Row K, three. ^Row L, six. ^Row M, five.',all(sh('p2',c(0)),sh('ab:0,1',c(0,3.5)),sh('ab:1,0',c(1)),sh('ab:2,2',c(2)),sh('ab:3,1',c(3)))),
  B('^The cells marked twice are the equilibria: K X, L Z, and M Y.',all(sh('p3',c(0)),sh('ag:1,0',c(0,3)),sh('ag:2,2',c(0,4)),sh('ag:3,1',c(0,5)))),
  B('^One of them is not strict. In L Z, player one gets five, but against Z he would get five also with K. He would not lose by moving. It is still an equilibrium: he does not gain.',sh('p4',c(0)))
]);
V.section('When the only way is a coin');
const Gm=V.matr({k:'m',rows:['H','T'],cols:['H','T'],cells:[[[1,-1],[-1,1]],[[-1,1],[1,-1]]],cw:112,rh:62,fs:23,n1:'1',n2:'player 2'});
const Pq=V.plot({W:360,H:330,x:[0,1],y:[0,1],xt:[0,.5,1],yt:[0,.5,1],xl:'p, probability that 1 plays H',yl:'q, probability that 2 plays H',curves:[{k:'r1',d:[[0,0],[0,.5],[1,.5],[1,1]],c:PK,w:5.5},{k:'r2',d:[[0,1],[.5,1],[.5,0],[1,0]],c:BL,w:4}],pts:[{k:'ne',x:.5,y:.5,c:YE,r:9}]});
V.doc('mp',[{cols:[[{svg:Gm.svg,vb:Gm.vb,w:340},{p:'No pure equilibrium',cls:'mid',k:'n'}],[{svg:Pq.svg,vb:Pq.vb,w:360}]],tpl:'1fr 1fr'},{p:'The mixed equilibrium: one half and one half, for both',cls:'mid',k:'e'}],[
  B('Matching pennies. If the coins are equal, player one wins. If they are different, player two wins. ^In every cell somebody wants to change. There is no pure equilibrium.',sh('n',c(0))),
  B('^So do not let the other predict you. Call p the probability of heads for player one, and q for player two. If q is less than one half, player one prefers tails, that is p equal to zero. If it is more, he prefers heads. ^At exactly one half, anything is fine.',traccia('r1',c(0,8),7)),
  B('^For player two it is the opposite. ^The two lines meet in the middle: both play one half and one half, and nobody can do better.',all(traccia('r2',c(0),2.4),sh(['ne','e'],c(1))))
]);
V.doc('rule',[{p:'You mix only between strategies that pay <em>the same</em>',cls:'big',k:'a'},{p:'My probabilities make <em>the other</em> player indifferent',cls:'big',k:'b'},{cols:[[{svg:V.matr({k:'z',rows:['A','B'],cols:['A','B'],cells:[[[2,1],[0,0]],[[0,0],[1,2]]],cw:92,rh:52,fs:20}).svg,vb:V.matr({k:'z',rows:['A','B'],cols:['A','B'],cells:[[[2,1],[0,0]],[[0,0],[1,2]]],cw:92,rh:52,fs:20}).vb,w:270,k:'g'}],[{tex:R`⟦d|\text{player 2 indifferent:}\ \ p\cdot 1=(1-p)\cdot 2\Rightarrow p=\tfrac23⟧`,size:21},{tex:R`⟦e|\text{player 1 indifferent:}\ \ 2q=1-q\Rightarrow q=\tfrac13⟧`,size:21},{p:'Each gets 2/3: less than in the pure equilibria',cls:'mid',k:'f'}]],tpl:'.7fr 1.3fr'}],[
  B('^Here is the rule. If one strategy paid more than the other, you would never mix. So you mix only between strategies that pay the same.',sh('a',c(0))),
  B('^And this has a surprising consequence. My probabilities are not chosen to make me indifferent. They make the other player indifferent.',sh('b',c(0))),
  B('^Try with the battle of the sexes. Player two is indifferent when p equals two times one minus p: two thirds. ^Player one is indifferent when q is one third. ^It is a third equilibrium, and not a good one: they often miss each other, and get two thirds each.',all(sh(['g','d'],c(0)),sh('e',c(1)),sh('f',c(2))))
],{gap:22});
V.doc('ex',[{p:'Nash, 1950',cls:'kick',k:'k'},{p:'Every finite game has at least one Nash equilibrium, pure or mixed.',cls:'big',k:'a'},{p:'Another reading: p is the <em>share of a population</em> that plays the first strategy',cls:'mid',k:'b'}],[
  B('^In nineteen fifty John Nash proved, in one page, that every finite game has at least one equilibrium. Maybe in mixed strategies, but there is always one.',sh(['k','a'],c(0))),
  B('^And if coins seem strange to you, think of a large population. Nobody tosses anything: p is simply the share of people who play the first strategy, and you do not know whom you will meet.',sh('b',c(0)))
],{gap:28});
V.section('The full recipe');
const G4=V.matr({k:'q',rows:['A','B','C','D'],cols:['L','R'],cells:[[[5,0],[3,6]],[[4,4],[5,1]],[[0,5],[6,3]],[[2,5],[5,4]]],cw:92,rh:50,fs:20}),L=(u,v)=>[[0,u],[1,v]];
const P4=V.plot({W:460,H:310,x:[0,1],y:[0,6.5],xt:[0,1],yt:[0,2,4,6],xl:'q, probability that 2 plays R',yl:'payoff of player 1',m:{r:34},curves:[{k:'la',d:L(5,3),c:PK,w:3.2,h:0},{k:'lb',d:L(4,5),c:OR,w:3.2,h:0},{k:'lc',d:L(0,6),c:TE,w:3.2,h:0},{k:'ld',d:L(2,5),c:'#9aa3a9',w:3.2,h:0}],pts:[{k:'x1',x:1/3,y:13/3,c:YE,r:8,l:'q = 1/3',dy:-16,s:16},{k:'x2',x:.8,y:4.8,c:'#ffffff',r:7,l:'q = 4/5',dy:-16,dx:-10,s:16}],extra:(X,Y)=>V.t(X(1)+8,Y(3)+5,'A',{s:18,f:PK,w:700,a:'start'})+V.t(X(1)+8,Y(5)-2,'B',{s:18,f:OR,w:700,a:'start'})+V.t(X(1)+8,Y(6)+5,'C',{s:18,f:TE,w:700,a:'start'})+V.t(X(1)+8,Y(5)+17,'D',{s:18,f:'#9aa3a9',w:700,a:'start'})});
V.doc('proc',[{cols:[[{svg:G4.svg,vb:G4.vb,w:280},{tex:R`⟦a|4(1-a)=6a+(1-a)\Rightarrow a=\tfrac13⟧`,size:20}],[{svg:P4.svg,vb:P4.vb,w:460}]],tpl:'.85fr 1.2fr'},{tex:R`⟦e|\sigma_1=\left(\tfrac13,\tfrac23,0,0\right)⟧⟦f|\qquad\sigma_2=\left(\tfrac23 L,\ \tfrac13 R\right)⟧`,size:25}],[
  B('Last, a larger game, with no pure equilibrium. First, delete the dominated strategies. ^D is always below: a mix of B and C, mostly on B, beats it.',all(sh('qxr:3',c(0)),dim('ld',.25,c(0)))),
  B('^Player one mixes only where two lines cross at the top. A and B, when q is one third. ^Or B and C, when q is four fifths.',all(sh('x1',c(0,3.5)),sh('x2',c(1,1.5)))),
  B('^The second one does not work: against B and C, player two always prefers L, so he would not mix. ^In the first one, call a the weight of A. Player two is indifferent when a is one third.',all(hi0('x2',c(0,3)),sh('a',c(1)))),
  B('^So the only equilibrium is: player one plays A with one third and B with two thirds, ^and player two plays R with one third.',all(sh('e',c(0)),sh('f',c(1))))
]);
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Nash equilibrium: everyone is already best responding.',cls:'mid',k:'a'},{p:'In a matrix: mark the best payoffs, and look for cells marked twice.',cls:'mid',k:'b'},{p:'Mixed: my probabilities make the other indifferent.',cls:'mid',k:'d'},{p:'In every finite game there is at least one.',cls:'mid',k:'e'}],[
  B('^In short. ^In a Nash equilibrium everyone is already playing a best response. ^In a matrix, mark the best payoffs, and look for the cells marked twice. ^In a mixed equilibrium my probabilities make the other player indifferent. ^And there is always at least one. Next: firms, traffic, and elections.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3)),sh('e',c(4))))
],{gap:24});
})();
