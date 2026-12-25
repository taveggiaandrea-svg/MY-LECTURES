/* Computational Microeconomics, lesson 17: extensive form, backward induction, subgame perfection (Topics 9-1 and 9-2). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',PK='#dc75cd',RD='#fc6255';
V.lesson({n:'m17',label:'Lesson 17',title:'Is this threat credible?',subject:'Computational Microeconomics',poster:['back',.97]});
V.section('A threat');
V.esame({kick:'Computational Microeconomics · lesson 17',title:'Is this threat credible?',sub:'Backward induction, subgames, and subgame perfect equilibrium.',say:'Is this threat credible? From now on, players move one after the other, and this changes everything.'});
const T1=V.alb({k:'t',W:560,H:240,N:{a:{x:60,y:130,p:'1'},o:{x:250,y:212,pay:[0,4]},b:{x:260,y:76,p:'2'},g:{x:460,y:28,pay:[2,2]},w:{x:460,y:132,pay:[-1,-1]}},E:[['a','b','enter'],['a','o','stay out'],['b','g','accommodate'],['b','w','price war']]});
V.doc('entry',[{svg:T1.svg,vb:T1.vb,w:640},{cols:[[{p:'(enter, accommodate)',cls:'mid',k:'n1'}],[{p:'(stay out, price war)',cls:'mid',k:'n2'}]]},{p:'Both are Nash equilibria. The second one needs a threat that nobody would carry out.',cls:'p',k:'n3'}],[
  B('You want to open a bar in front of another bar. The owner says: if you enter, I start a price war, and we both lose. If you stay out, he gets four and you get nothing. If you enter and he accommodates, two each.'),
  B('^There are two Nash equilibria. In the first you enter, and he accommodates. ^In the second you stay out, because you expect a price war. He can promise it, because he will never have to do it.',all(sh(['te:a>b','te:b>g','n1'],c(0)),hi0(['te:a>b','te:b>g'],c(1)),sh(['te:a>o','te:b>w','n2'],c(1)))),
  B('^But if you really enter, will he do it? Minus one, or two? No, he will not. The threat is not credible. ^Nash equilibrium does not see the problem, because that point of the tree is never reached.',all(sh('tn:b',c(0)),sh('n3',c(1))))
]);
V.doc('seq',[{p:'Sequential rationality',cls:'big',k:'a'},{p:'an optimal action at <em>every</em> information set, also where nobody expects to arrive',cls:'mid',k:'b'}],[
  B('^So we ask for more. ^Every player must do the best thing whenever it is his turn, also at the points that nobody expects to reach. This is called sequential rationality.',all(sh('a',c(0)),sh('b',c(1))))
],{gap:26});
V.section('Start from the end');
const T2=V.alb({k:'b',W:600,H:340,N:{r:{x:44,y:170,p:'1'},u:{x:190,y:90,p:'2'},d:{x:190,y:250,p:'2',dy:30},q:{x:350,y:206,p:'1'},t1:{x:320,y:44,pay:[1,4]},t2:{x:320,y:132,pay:[5,2]},t3:{x:500,y:170,pay:[3,3]},t4:{x:500,y:246,pay:[2,0]},t5:{x:320,y:310,pay:[6,2]}},E:[['r','u','U'],['r','d','D'],['u','t1','A'],['u','t2','B'],['d','q','C'],['d','t5','D'],['q','t3','E'],['q','t4','F']]});
V.doc('back',[{svg:T2.svg,vb:T2.vb,w:620},{p:'Player 1: D, then E. &nbsp; Player 2: A after U, C after D.',cls:'mid',k:'n'}],[
  B('How do we find it? Start from the end. This is called backward induction. ^Look at the last node: player one chooses between three and two. He takes E.',all(sh('bn:q',c(0)),sh('be:q>t3',c(0,4)),dim(['bs:q>t4','bp:t4'],.25,c(0,4)))),
  B('^Now go back one step. After U, player two compares four and two: A. ^After D, she compares C, that leads to three, and D, that gives two. She chooses C.',all(hi0('bn:q',c(0)),sh('bn:u',c(0)),sh('be:u>t1',c(0,3.5)),dim(['bs:u>t2','bp:t2'],.25,c(0,3.5)),hi0('bn:u',c(1)),sh('bn:d',c(1)),sh('be:d>q',c(1,4.5)),dim(['bs:d>t5','bp:t5'],.25,c(1,4.5)))),
  B('^And at the beginning, player one compares one with three. He plays D. The outcome is three, three.',all(hi0('bn:d',c(0)),sh('bn:r',c(0)),sh('be:r>d',c(0,3)),dim('bs:r>u',.25,c(0,3)))),
  B('^But the answer is not only the outcome. It is a complete plan for each player, also at the points that are not reached. They explain why D is better than U.',sh('n',c(0)))
]);
V.doc('zer',[{p:'Finite game, perfect information',cls:'kick',k:'k'},{p:'Backward induction always finds a Nash equilibrium in pure strategies.',cls:'mid',k:'a'},{p:'Zermelo: if one wins when the other loses, either somebody can <em>always win</em>, or both can guarantee <em>at least a tie</em>.',cls:'mid',k:'b'},{p:'Chess has an answer. Nobody knows it.',cls:'mid',k:'d'}],[
  B('^This works in every finite game with perfect information, that is, without dashed lines. ^It always finds an equilibrium.',all(sh('k',c(0)),sh('a',c(1)))),
  B('^There is a famous consequence, the theorem of Zermelo. If one wins when the other loses, then either one player can always win, or both can guarantee at least a tie. ^It is true for chess too. The answer exists. We just do not know it.',all(sh('b',c(0)),sh('d',c(1))))
],{gap:24});
V.section('Trees with dashed lines');
const tb=(k,x,dn)=>V.g(k,dn,0);
const mini=(p,three)=>V.l(150,40,150,140,'#fff',2,' stroke-dasharray="5 6"')+V.l(40,90,150,40,'#9aa3a9',2.2)+V.l(40,90,150,140,'#9aa3a9',2.2)+V.l(150,40,260,14,'#9aa3a9',2.2)+V.l(150,40,260,64,'#9aa3a9',2.2)+(three?V.l(150,140,260,108,'#9aa3a9',2.2)+V.l(150,140,260,140,'#9aa3a9',2.2)+V.l(150,140,260,172,'#9aa3a9',2.2):V.l(150,140,260,116,'#9aa3a9',2.2)+V.l(150,140,260,166,'#9aa3a9',2.2))+V.cir(40,90,7)+V.cir(150,40,7)+V.cir(150,140,7)+V.t(40,74,'1',{s:18,f:PK,w:700})+V.t(150,24,p[0],{s:18,f:p[0]==='1'?PK:BL,w:700})+(p[1]?V.t(150,168,p[1],{s:18,f:BL,w:700}):'');
V.doc('rules',[{cols:[[{svg:mini(['1','2']),vb:[280,184],w:270,k:'a'},{p:'<span class="rd">wrong</span>: two different players',cls:'p',k:'ta'}],[{svg:mini(['2'],1),vb:[280,184],w:270,k:'b'},{p:'<span class="rd">wrong</span>: different actions',cls:'p',k:'tb'}],[{svg:mini(['1']),vb:[280,184],w:270,k:'d'},{p:'allowed, but player 1 forgets his own move',cls:'p',k:'td'}]]},{p:'We always assume <em>perfect recall</em>: everybody remembers what he did and what he saw',cls:'mid',k:'n'}],[
  B('If somebody does not see the previous move, we draw a dashed line. But some trees make no sense. ^The two nodes cannot belong to different players. ^And they cannot have different actions, or you could count them and understand where you are.',all(sh(['a','ta'],c(0)),sh(['b','tb'],c(1)))),
  B('^This one is allowed, but strange: player one does not remember his own move. ^We always assume perfect recall. It is not the same as perfect information: I may not see your move, and still remember mine.',all(sh(['d','td'],c(0)),sh('n',c(1))))
],{gap:24});
const T3=V.alb({k:'s',W:560,H:350,N:{r:{x:40,y:184,p:'1'},x:{x:170,y:96,p:'2'},v:{x:170,y:272,p:'2'},y:{x:310,y:50,p:'1'},z:{x:310,y:142,p:'3'},w:{x:310,y:230,p:'3',dx:-14},a:{x:440,y:26,pay:[3,3,6]},b:{x:440,y:76,pay:[1,5,7]},c:{x:440,y:118,pay:[2,0,3]},d:{x:440,y:168,pay:[7,7,2]},e:{x:440,y:206,pay:[0,6,1]},f:{x:440,y:256,pay:[8,6,0]},g:{x:310,y:322,pay:[6,2,4]}},E:[['r','x','U'],['r','v','D'],['x','y','A'],['x','z','B'],['v','w','C'],['v','g','D'],['y','a','E'],['y','b','F'],['z','c','G'],['z','d','H'],['w','e','G'],['w','f','H']],info:[['z','w']],extra:V.g('box','<rect x="288" y="8" width="232" height="90" rx="14" fill="'+GR+'" fill-opacity=".16" stroke="'+GR+'" stroke-width="2.4"/>')+V.g('bad','<rect x="146" y="8" width="376" height="184" rx="14" fill="'+RD+'" fill-opacity=".1" stroke="'+RD+'" stroke-width="2.4" stroke-dasharray="8 6"/>')});
V.doc('sub',[{cols:[[{svg:T3.svg,vb:T3.vb,w:500}],[{p:'<b>Subgame</b>: a node with everything after it, without cutting a dashed line',cls:'ans',k:'a'},{p:'Here there are two: the whole game, and this one',cls:'ans',k:'b'}]],tpl:'1.4fr 1fr'}],[
  B('The idea to go on: find the pieces of the tree that can be studied alone. ^A subgame is a node with everything that comes after it, without cutting any dashed line.',sh('a',c(0))),
  B('^From this node, yes: after it there are only two actions. ^From this one, no: the piece would cut the dashed line, and separate two situations that player three cannot tell apart.',all(sh('box',c(0)),hi0('box',c(1)),sh('bad',c(1)))),
  B('^So in this tree there are two subgames: the whole game, that always counts, and the small one.',all(hi0('bad',c(0)),sh(['box','b'],c(0))))
]);
V.section('Subgame perfect equilibrium');
const G1=V.matr({k:'g',rows:['UA','UB','DA','DB'],cols:['X','Y'],cells:[[[3,4],[1,4]],[[2,1],[2,0]],[[2,6],[2,6]],[[2,6],[2,6]]],cw:86,rh:46,fs:19,lw:56}),G2=V.matr({k:'h',rows:['A','B'],cols:['X','Y'],cells:[[[3,4],[1,4]],[[2,1],[2,0]]],cw:86,rh:46,fs:19});
const T4=V.alb({k:'q',W:440,H:180,fs:16,N:{r:{x:34,y:96,p:'1'},n:{x:140,y:62,p:'1'},a:{x:250,y:36,p:'2'},b:{x:250,y:112},D:{x:140,y:152,pay:[2,6]},p1:{x:350,y:20,pay:[3,4]},p2:{x:350,y:56,pay:[1,4]},p3:{x:350,y:94,pay:[2,1]},p4:{x:350,y:134,pay:[2,0]}},E:[['r','n','U'],['r','D','D'],['n','a','A'],['n','b','B'],['a','p1','X'],['a','p2','Y'],['b','p3','X'],['b','p4','Y']],info:[['a','b']]});
V.doc('spe',[{p:'<b>SPE</b>: a Nash equilibrium in <em>every</em> subgame',cls:'mid',k:'t'},{cols:[[{svg:T4.svg,vb:T4.vb,w:400}],[{svg:G1.svg,vb:G1.vb,w:220}],[{p:'after U',cls:'p'},{svg:G2.svg,vb:G2.vb,w:200}]],tpl:'1.5fr .9fr .85fr'},{p:'The only one that survives: <em>(UA, X)</em>',cls:'mid',k:'n'}],[
  B('^A profile is a subgame perfect equilibrium if it is a Nash equilibrium in every subgame. ^Here, player one can stop immediately with D, or play U and enter a small simultaneous game.',sh('t',c(0))),
  B('^The whole game has three pure Nash equilibria: U A with X, ^and D with Y, twice.',all(sh('gg:0,0',c(0,4)),sh(['gg:2,1','gg:3,1'],c(1)))),
  B('^But look at the small game alone. Its only pure equilibrium is A, X. ^So D A, Y and D B, Y are discarded. If they really arrived there, somebody would change his mind.',all(sh('hg:0,0',c(0)),hi0(['gg:2,1','gg:3,1'],c(1)),sh(['gh:2,1','gh:3,1'],c(1)),hi0(['gh:2,1','gh:3,1'],c(1,3.5)))),
  B('^Only one survives. This is what subgame perfection does: it removes the equilibria that need an empty threat.',sh('n',c(0)))
],{gap:20});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Nash equilibrium can hide an empty threat.',cls:'mid',k:'a'},{p:'Perfect information: start from the end, and go back.',cls:'mid',k:'b'},{p:'Dashed lines: solve the subgames, then go back.',cls:'mid',k:'d'},{p:'SPE: a Nash equilibrium in every subgame.',cls:'mid',k:'e'}],[
  B('^In short. ^A Nash equilibrium can hide an empty threat. ^With perfect information, start from the end and go back. ^With dashed lines, find the subgames and solve them first. ^A subgame perfect equilibrium is a Nash equilibrium in every subgame. Next: is it an advantage to move first?',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3)),sh('e',c(4))))
],{gap:24});
})();
