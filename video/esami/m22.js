/* Computational Microeconomics, lesson 22: incomplete information and Bayesian Nash equilibrium (Topics 10-1 and 10-2). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila,mk}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd',TE='#5cd0b3';
V.lesson({n:'m22',label:'Lesson 22',title:'How do you play without knowing who is in front of you?',subject:'Computational Microeconomics',poster:['bnf',.95]});
V.section('A gift at the door');
V.esame({kick:'Computational Microeconomics · lesson 22',title:'How do you play without knowing who is in front of you?',sub:'Nature, types, and Bayesian Nash equilibrium.',say:'How do you play without knowing who is in front of you? Today: games with incomplete information.'});
const T=V.alb({k:'t',W:640,H:320,N:{n:{x:270,y:160,p:'N'},f:{x:270,y:60,p:'1'},e:{x:270,y:260,p:'1',dy:30},f0:{x:110,y:60,pay:[0,0],pa:'end'},e0:{x:110,y:260,pay:[0,0],pa:'end'},f2:{x:430,y:60,p:'2'},e2:{x:430,y:260,p:'2',dy:30},a:{x:560,y:24,pay:[1,1]},b:{x:560,y:100,pay:[-1,0]},c:{x:560,y:222,pay:[1,-1]},d:{x:560,y:298,pay:[-1,0]}},E:[['n','f',''],['n','e',''],['f','f0','no',{dy:-9}],['e','e0','no',{dy:-9}],['f','f2','gift',{dy:-9}],['e','e2','gift',{dy:-9}],['f2','a','accept'],['f2','b','refuse'],['e2','c','accept'],['e2','d','refuse']],info:[['f2','e2']],extra:V.t(256,116,'friend, p',{s:17,a:'end'})+V.t(256,214,'enemy, 1 − p',{s:17,a:'end'})});
T.svg=T.svg.replace(/x="119"/g,'x="66"');
V.doc('gift',[{svg:T.svg,vb:T.vb,w:660},{tex:R`⟦a|p\cdot1+(1-p)(-1)=2p-1⟧⟦b|\;\ge 0\quad\Leftrightarrow\quad p\ge\tfrac12⟧`,size:26}],[
  B('Somebody leaves a gift at your door. It can be a friend, with something nice, or an enemy, with something nasty. He knows who he is. You only see the box.'),
  B('^In the tree, the first move belongs to nature: it chooses friend or enemy, with a known probability. ^The dashed line says that you do not know where you are.',all(sh('tn:n',c(0)),hi0('tn:n',c(1)),sh(['tn:f2','tn:e2'],c(1)))),
  B('^If both send the gift, accepting gives you one with probability p, and minus one otherwise. ^You accept if p is at least one half.',all(hi0(['tn:f2','tn:e2'],c(0)),sh(['te:f>f2','te:e>e2','te:f2>a','te:e2>c','a'],c(0)),sh('b',c(1)))),
  B('But this is true only if both send it. What a gift means depends on who has an interest in sending it. We will come back to this.')
],{gap:14});
V.doc('types',[{p:'<b>Nature</b>: a player with no interests, who chooses at random',cls:'mid',k:'a'},{p:'<b>Type</b>: what a player knows about himself, and the others do not',cls:'mid',k:'b'},{p:'<b>Strategy</b>: one action for <em>every</em> type',cls:'mid',k:'d'}],[
  B('^So the trick is to add nature, a player with no interests. ^What a player sees, and the others do not, is his type: friend or enemy, good or bad cards, low or high cost. ^And a strategy is a plan with one action for every type.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2))))
],{gap:28});
V.section('First method: one matrix');
const S1=V.matr({k:'p',rows:['A','B'],cols:['C','D'],cells:[[[12,9],[3,6]],[[6,0],[6,9]]],cw:82,rh:46,fs:19}),S2=V.matr({k:'q',rows:['A','B'],cols:['C','D'],cells:[[[0,9],[3,6]],[[6,0],[6,9]]],cw:82,rh:46,fs:19}),M=V.matr({k:'m',rows:['A, A','A, B','B, A','B, B'],cols:['C','D'],cells:[[[8,9],[3,6]],[[10,6],[4,7]],[[4,3],[5,8]],[[6,0],[6,9]]],cw:98,rh:52,fs:21,lw:62});
V.doc('bnf',[{cols:[[{p:'x = 12, probability 2/3',cls:'p'},{svg:S1.svg,vb:S1.vb,w:220},{p:'x = 0, probability 1/3',cls:'p'},{svg:S2.svg,vb:S2.vb,w:220}],[{p:'plan: action at 12, action at 0',cls:'p',k:'pl'},{svg:M.svg,vb:M.vb,w:290,k:'mm'}]],tpl:'1fr 1.2fr',vgap:8},{tex:R`⟦a|\tfrac23(6,9)+\tfrac13(3,6)=(5,8)⟧`,size:25}],[
  B('A number x is twelve with probability two thirds, or zero. Player one sees it, player two does not. The payoffs depend on it.'),
  B('^We write one matrix, with the average payoffs. Player one has four plans. ^For example: B at twelve, A at zero, against D. Two thirds of six, nine, plus one third of three, six. It makes five, eight.',all(sh(['pl','mm'],c(0)),sh(['ph:1,1','qh:0,1','a','mh:2,1'],c(1)))),
  B('^Now use the usual tools. At zero, B is always better than A. Delete two plans. ^Then player two prefers D. ^And against D, player one prefers B also at twelve.',all(hi0(['ph:1,1','qh:0,1','a','mh:2,1'],c(0)),sh(['mxr:0','mxr:2'],c(0,2.5)),sh('mxc:0',c(1)),sh('mxr:1',c(2)))),
  B('^One profile is left. The lucky type gives up the twelve, because he knows that the other will not allow it.',sh('mg:3,1',c(0)))
],{gap:12});
V.section('Second method: one type at a time');
const bw=v=>v*62,br=(y,k,n,col,v)=>V.t(150,y+25,n,{s:19,f:col,a:'end',w:600})+'<rect x="166" y="'+y+'" width="372" height="36" rx="7" fill="#12171b"/>'+V.g(k,'<rect x="166" y="'+y+'" width="'+bw(v)+'" height="36" rx="7" fill="'+col+'"/>'+V.t(166+bw(v)+14,y+26,v,{s:20,a:'start',w:600}));
V.doc('cour',[{p:'<b>Bayesian Nash equilibrium</b>: every type plays a best response',cls:'mid',k:'n'},{tex:R`⟦a|q_1=5-\tfrac14\left(q_2^L+q_2^H\right)⟧⟦b|\qquad q_2^L=5-\tfrac12q_1⟧⟦d|\qquad q_2^H=3-\tfrac12q_1⟧`,size:24},{svg:br(6,'x1','firm 1',PK,4)+br(56,'x2','firm 2, low cost',BL,3)+br(106,'x3','firm 2, high cost',TE,1),vb:[600,150],w:600}],[
  B('With many types or many actions the matrix is too large. ^So take one type at a time, as if each type were a player. In a Bayesian Nash equilibrium, every type plays a best response.',sh('n',c(0))),
  B('Two firms, price ten minus the total quantity. Firm one has no costs. Firm two has cost zero or four, with equal probability, and only she knows it. ^Firm one answers to the average of the two types. ^The low cost type and the high cost type answer to firm one.',all(sh('a',c(0)),sh(['b','d'],c(1)))),
  B('^Solve the three equations together: firm one produces four, ^the low cost type three, and the high cost type one.',all(sh('x1',c(0)),sh(['x2','x3'],c(1)))),
  B('Firm one has only one quantity, good on average. Against the low cost it is too much, against the high cost it is too little. This is the price of not knowing.')
],{gap:24});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Nature chooses the types. Each player sees only his own.',cls:'mid',k:'a'},{p:'One action for every type.',cls:'mid',k:'b'},{p:'If you do not know who is there, answer to the average.',cls:'mid',k:'d'}],[
  B('^In short. ^Nature chooses the types, and each player sees only his own. ^A strategy has one action for every type. ^And if you do not know who is in front of you, you answer to the average. Next: a market that disappears, because one side knows more.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
