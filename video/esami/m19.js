/* Computational Microeconomics, lesson 19: bargaining (Topic 9-3, first part). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila,testo,mk}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd';
V.lesson({n:'m19',label:'Lesson 19',title:'Who wins a negotiation?',subject:'Computational Microeconomics',poster:['pir',.97]});
V.section('Take it or leave it');
V.esame({kick:'Computational Microeconomics · lesson 19',title:'Who wins a negotiation?',sub:'Ultimatums, counteroffers, patience, and five pirates.',say:'Who wins a negotiation? The one who makes the offer, and the one who is not in a hurry.'});
const bar=(k,w1,y)=>'<rect data-k="'+k+'1" x="30" y="'+y+'" width="'+w1+'" height="44" rx="8" fill="'+PK+'"/><rect data-k="'+k+'2" x="'+(30+w1)+'" y="'+y+'" width="'+(600-w1)+'" height="44" rx="8" fill="'+BL+'"/>';
V.doc('ult',[{p:'P1 offers a share m. P2 says yes, or nobody gets anything.',cls:'mid'},{svg:bar('u',300,40)+V.t(34,30,'P1 keeps 1 − m',{s:18,f:PK,a:'start'})+V.t(626,30,'P2 gets m',{s:18,f:BL,a:'end'}),vb:[660,96],w:660},{p:'m &gt; 0: accepting is better than 0. &nbsp; m = 0: the same.',cls:'mid',k:'a'},{p:'Equilibrium: P1 offers <em>zero</em>, P2 accepts everything',cls:'mid',k:'b'},{p:'If P2 refused zero, every positive offer could still be cut in half: no best offer, no equilibrium',cls:'p',k:'d'}],[
  B('Two pirates find a treasure that is worth one. Pirate one offers a share m to pirate two. If she says yes, they divide. If she says no, the treasure goes into the sea.'),
  B('^Start from the end. If the offer is positive, accepting is better than nothing. If it is zero, it is the same. ^So pirate one lowers the offer, down to zero, and pirate two accepts. The one who makes the offer takes everything.',all(sh('a',c(0)),moto(v=>{const w=300+300*v;V.els('u1').forEach(e=>e.setAttribute('width',w));V.els('u2').forEach(e=>{e.setAttribute('x',30+w);e.setAttribute('width',Math.max(0,600-w))})},c(1),2.6),sh('b',c(1,3)))),
  B('^And why does she accept zero? Because if she refused it, pirate one would offer a little more than zero. But half of that would be even better, and half again. There would be no best offer, and so no equilibrium.',sh('d',c(0)))
],{gap:20});
V.section('Patience');
V.doc('disc',[{p:'100 euros next week, or <em>95 euros now</em>?',cls:'big',k:'a'},{tex:R`⟦b|\delta_i\in(0,1)⟧⟦d|\qquad \text{value today}=\delta_i\cdot x⟧`,size:32},{p:'close to 1: patient &nbsp;·&nbsp; close to 0: in a hurry',cls:'mid',k:'e'}],[
  B('^In real negotiations you can answer with a counteroffer. But it takes time, and time has a price. One hundred euros next week, or ninety five now?',sh('a',c(0))),
  B('^The discount factor, delta, says how much one euro of tomorrow is worth today. ^With delta equal to zero point ninety five, you would be indifferent. ^Close to one means patient. Close to zero means in a hurry.',all(sh('b',c(0)),sh('d',c(1)),sh('e',c(2))))
],{gap:30});
const T1=V.alb({k:'t',W:640,H:230,N:{a:{x:50,y:90,p:'P1',},b:{x:220,y:90,p:'2'},s:{x:390,y:34,pay:['1 − m','m']},n:{x:390,y:160,p:'2'},f:{x:540,y:160,pay:['0','δ₂']}},E:[['a','b','offers m'],['b','s','yes'],['b','n','no'],['n','f','takes all']]});
V.doc('two',[{svg:T1.svg,vb:T1.vb,w:680},{tex:R`⟦a|\text{she accepts if } m\ge\delta_2⟧⟦b|\qquad\Rightarrow\qquad (1-\delta_2,\ \delta_2)⟧`,size:28},{p:'Patience is power: whoever can wait does not have to',cls:'mid',k:'n'}],[
  B('Two rounds. If she refuses, one period passes, and it is her turn to make the offer. ^That second round is an ultimatum, and she takes everything. But tomorrow: today it is worth delta two.',sh(['te:b>n','te:n>f'],c(0))),
  B('^So at the first round she accepts any offer of at least delta two. ^And pirate one offers exactly delta two. They agree immediately.',all(sh('a',c(0)),hi0(['te:b>n','te:n>f'],c(1)),sh(['te:a>b','te:b>s','b'],c(1)))),
  B('^Patience is power. If she is not in a hurry, she can afford to wait, and for this reason she does not have to. The patience of pirate one does not count: at the second round he would get zero anyway.',sh('n',c(0)))
],{gap:20});
V.section('Without an end');
const Pq=V.plot({W:380,H:340,x:[0,1],y:[0,1],xt:[0,.5,1],yt:[0,.5,1],xl:'m₁, offer to P1',yl:'m₂, offer to P2',curves:[{k:'c2',d:[[0,.8],[1,0]],c:BL,w:3.6},{k:'c1',d:[[.9,0],[0,1]],c:PK,w:3.6}],pts:[{k:'x',x:.9*.2/.28,y:.8*.1/.28,c:YE,r:9}]});
V.doc('inf',[{cols:[[{svg:Pq.svg,vb:Pq.vb,w:370}],[{tex:R`⟦a|\textcolor{#58c4dd}{m_2=\delta_2(1-m_1)}⟧`,size:26},{tex:R`⟦b|\textcolor{#dc75cd}{m_1=\delta_1(1-m_2)}⟧`,size:26},{tex:R`⟦d|\text{P1 gets }\ \frac{1-\delta_2}{1-\delta_1\delta_2}⟧`,size:28},{p:'Equal patience, δ close to 1: <em>half and half</em>',cls:'mid',k:'e'}]],tpl:'1fr 1.1fr'}],[
  B('And if the negotiation never ends? There is no last round to start from. But every two periods the game is exactly the same. So we look for two offers that never change.'),
  B('^Who makes the offer gives just enough to make the other indifferent: what the other would get by refusing, and proposing at the next round, discounted. ^One equation for each player.',all(sh('a',c(0)),traccia('c2',c(0),1.6),sh('b',c(1)),traccia('c1',c(1),1.6))),
  B('^They cross in one point. ^This is what the first player gets: more if he is patient, less if the other is patient. ^And if they are equally patient, and delta is close to one, they divide in half.',all(sh('x',c(0)),sh('d',c(1)),sh('e',c(2))))
]);
V.section('Five pirates, one hundred coins');
V.doc('pir',[{tab:{k:'t',cell:44,cw:92,fs:20,head:['A','B','C','D','E'],side:['D proposes','C proposes','B proposes','A proposes'],data:[['','','','100','0'],['','','99','0','1'],['','99','0','1','0'],['98','0','1','0','1']],hid:1}},{p:'Buy the votes of those who would be worse off at the next round',cls:'mid',k:'n'}],[
  B('Last game. Five pirates, from the oldest to the youngest, and one hundred coins. The oldest makes a proposal, and everybody votes. In case of a tie, his vote decides. If he loses, he goes into the sea, and the next one proposes. They want to live, then to have coins, and then, if nothing changes, to throw somebody into the sea.'),
  B('^You would say that A must give away almost everything. Start from the end. ^With two pirates, D votes for himself, and a tie is enough. He keeps everything.',sh(['t:0,3','t:0,4'],c(1))),
  B('^When C proposes, he needs one more vote. E would get zero later, so one coin is enough.',all(sh(['t:1,2','t:1,3','t:1,4'],c(0)),mk('t:1,4','g',c(0,2)))),
  B('^When B proposes, he buys D, again with one coin.',all(sh(['t:2,1','t:2,2','t:2,3','t:2,4'],c(0)),mk('t:2,3','g',c(0,1)))),
  B('^And A needs two votes: C and E, who would get zero. One coin each. He keeps ninety eight. ^Nobody is generous. You buy the votes of those who would be worse off at the next round.',all(sh(['t:3,0','t:3,1','t:3,2','t:3,3','t:3,4'],c(0)),mk(['t:3,2','t:3,4'],'g',c(0,1.5)),mk('t:3,0','y',c(0,4)),sh('n',c(1))))
],{gap:22});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Your power is what you get if you say <em>no</em>.',cls:'big',k:'a'},{p:'Take it or leave it: whoever makes the offer takes everything.',cls:'mid',k:'b'},{p:'Who is patient gets more.',cls:'mid',k:'d'}],[
  B('^In short. ^In a negotiation, your power is what you would get by saying no. ^If your offer is take it or leave it, you take everything. ^And if you can wait, you get more. Next: a seller who negotiates with himself, tomorrow.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
