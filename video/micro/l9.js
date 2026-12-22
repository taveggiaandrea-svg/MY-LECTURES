/* Microeconomia, lezione 9, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const PINKH='#DC75CD',REDH='#FC6255',fillIs=(k,c)=>V=>[...V.svgs()[k].querySelectorAll('rect')].filter(r=>r.getAttribute('fill')===c);
const R=String.raw;
/* la figura della dittatura seriale scrive «1° a scegliere»: in inglese gli ordinali hanno il suffisso */
const ordinals=()=>{const S=['1st','2nd','3rd','4th'];V.stage.querySelectorAll('text').forEach(t=>{const m=t.textContent.match(/^(\d)° a scegliere$/);if(m)t.textContent=S[m[1]-1]+' to choose'})};

V.lesson({n:9,title:'Who gets the best cave?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(9,'Who gets the best cave?','The jungle: an economy without property, where houses go to the strongest. Equilibrium, serial dictatorship and Pareto stability.','Lesson nine. Who gets the best cave?');
V.scene({id:'many',fig:'text',w:860,scale:1,opts:{gap:20,lines:[['kick','Many individuals, the same wishes'],['mid','A rule must say who gets what.'],['big','The first rule we study is the most brutal:<br><em>force</em>.']]},
  beats:[
    B('So far there was a single individual: what they prefer, what they choose, what they buy. From this lesson on there are many, and they want the same things. ^A rule must say who gets what.',all(A('line',0,0,.5),A('line',1,c0,.5))),
    B('^The first rule we study is the most brutal: force. We start from a game played in class.',A('line',2,c0,.6))
  ]});

V.section('Four players, four caves');
V.scene(V.pg('jun0',{id:'caves',w:620,init:V=>V.hideQ('.pwcol'),
  beats:[
    B('Four players, numbered from one to four, and four caves, A, B, C and D. Each cave holds one person. ^Player one is the strongest, then two, then three, then four. There is one rule: whoever wants a cave occupied by someone weaker takes it, and the other leaves without a fight.',V.ringC(V=>V.q('.pwp')()[0],c0,{hold:2.5})),
    B('Each column is a player, with the caves from the favourite, at the top, to the last. Everyone prefers any cave to having none. ^The game starts with player one in D, two in A, three in C and four in B.',
      all(...[0,1,2,3].map(i=>V.inC(V=>V.q('.pwcol')()[i],.4*i,.6)),V.boxC('.pwmine',c0,{hold:3.5}))),
    B('In pink, the cave each player occupies. ^Above it, the caves they would prefer: red if they can take them, because the occupant is weaker. ^Three players can improve their lot.',
      all(V.boxC('.pwred',c0,{hold:3}),V.ringC(V=>V.q('.pwp')().slice(0,3),c1,{hold:2.5})))
  ]}));

V.section('Two games, the same ending');
const rows=k=>V=>[...V.svgs()[k].querySelectorAll('.jrow')];
V.scene(V.pg('junPlay',{id:'play',w:820,init:V=>{[0,1].forEach(k=>V.setOp(rows(k)(V).slice(1),0));V.setOp(V.q('.out')(),0)},
  beats:[
    B('At each turn a moderator decides who moves, without looking at strength. The player whose turn it is checks the caves they can take, the empty ones and those of weaker players: if one is better than their own they move there, otherwise they pass. Whoever is evicted waits outside for their turn.',
      all(...[1,2,3,4].map(r=>V.fade(V=>rows(0)(V)[r],0,1,.12+.19*(r-1),.17+.19*(r-1))))),
    B('Strength decides from whom you can take a cave, not when it is your turn. No trades, no payments. Half of the groups in class started from D, A, C, B, and half from A, B, D, C.',
      all(...[1,2,3,4,5,6].map(r=>V.fade(V=>rows(1)(V)[r],0,1,.08+.14*(r-1),.13+.14*(r-1))))),
    B('The two games stop at the same point, B, D, A, C, and for the same reason: nobody can take a cave they prefer to their own. But two games prove nothing. To know whether this always happens, we need a model.',
      all(V.boxC(V=>[rows(0)(V).pop(),rows(1)(V).pop()],.3,{hold:4}),V.inC('.out',.3,.6)))
  ]}));

V.section('The model: a society, then a jungle');
V.scene({id:'society',fig:'formula',w:920,scale:1,opts:{head:'A society, then a jungle',size:42,
    tex:R`⟦1|\langle\, \sN,\ \sH,\ (\pf_i)_{i \in \sN} \,\rangle⟧⟦2|\quad +\quad \pw⟧`,
    notes:['a finite set of individuals, as many houses, and a strict preference over houses for each individual','a power relation: complete, transitive and antisymmetric, from the strongest to the weakest']},
  beats:[
    B('A society is made of three things: ^a finite set N of individuals, a finite set H of houses, as many as the individuals, and for each individual a strict preference over houses. Strict means that nobody is indifferent between two houses.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('Who gets what is decided by power. Between any two individuals one is stronger, with no ties. ^We write i, triangle, j when i can take j’s house. Add this relation to a society, and you get a jungle.',all(A('piece',2,c0,.6),A('note',1,c0,.6))),
    B('Power need not be physical: it can be seniority, status, the ability to persuade. There are no property rights. The outcome of a fight is certain, so no fight takes place. And taking a house costs nothing.')
  ]});
V.scene(V.pg('junAssign',{id:'assign',w:820,
  beats:[
    B('An assignment gives a house to each individual. ^It may give the same house to two people, as in the first picture.',V.boxC(fillIs(0,REDH),c0,{hold:3})),
    B('An allocation is an assignment in which each house goes to one individual only, as in the second. That is the whole difference.')
  ]}));

V.section('When the jungle stops');
V.scene({id:'eqdef',fig:'formula',w:920,scale:1,opts:{head:'Equilibrium of the jungle',size:38,
    tex:R`⟦1|\text{no } i,\ j \ \text{ with } \ i \pw j \ \text{ and } \ \aA^*(j) \spf_i \aA^*(i)⟧`,
    notes:['nobody prefers the house of someone weaker to their own; envying the house of someone stronger is allowed']},
  beats:[
    B('In a model, an equilibrium is an outcome that is stable with respect to the forces the model considers. Here there is only one force: taking the house of someone weaker.',A('piece',1,0,.7)),
    B('So an allocation a star is an equilibrium of the jungle if there are no two individuals i and j, with i stronger than j, such that i prefers j’s house to their own.'),
    B('In words: ^nobody prefers the house of a weaker individual to the one they occupy. Envying the house of someone stronger is allowed: you cannot take it.',A('note',0,c0,.6))
  ]});
V.scene(V.pg('junEq',{id:'eq',w:860,
  beats:[
    B('The same preferences, two allocations. In the first, the start of the game: ^four red cells in three columns, so three individuals who can improve.',V.boxC(V=>[...V.svgs()[0].querySelectorAll('.pwred')],c0,{hold:3})),
    B('In the second, the point where the games stopped: ^no red cell. It is an equilibrium.',V.boxC(V=>[...V.svgs()[1].querySelectorAll('.pwmine')],c0,{hold:3}))
  ]}));

V.section('An equilibrium always exists');
const scol=V=>V.q('.scol')();
V.scene(V.pg('junSerial',{id:'serial',w:900,init:V=>{ordinals();V.setOp(scol(V).slice(1),0)},
  beats:[
    B('To find it, there is no need to play. Can player one end up anywhere but B? No: it is their favourite, and they can take it from anyone. ^With B gone, player two takes the best of the remaining caves, D. ^And so on.',
      all(V.inC(V=>scol(V)[1],c0,.7),V.inC(V=>scol(V)[2],c1,.6),V.inC(V=>scol(V)[3],V.c(1,.35),.5))),
    B('This procedure is called serial dictatorship. Fix an order of the individuals. The first gets the house they like best. Each one after gets the house they like best among those not yet taken. ^Here the result is B, D, A, C.',V.boxC(fillIs(0,PINKH),c0,{hold:3})),
    B('In every jungle, the serial dictatorship in the order of strength gives an equilibrium. Each individual’s house is the best among those not taken by stronger individuals, and the houses of the weaker ones are all among them: nobody prefers a weaker individual’s house to their own.')
  ]}));

V.section('And there is only one');
V.scene(V.pg('junUniq',{id:'unique',w:940,init:V=>V.hideQ('.uq1','.uq2'),
  beats:[
    B('Could there be a second equilibrium? With strict preferences, no. Suppose a and b are two different equilibria, ^and let i star be the strongest individual who gets different houses in the two.',V.inC('.uq1',c0,.7)),
    B('Everyone stronger than i star has the same house in a and in b. ^So the house i star gets in a goes, in b, to someone weaker, j; and the house i star gets in b goes, in a, to someone weaker, k.',all(V.boxC('.uq0 rect',.2,{hold:2.5}),V.inC('.uq2',c0,.8))),
    B('Since a is an equilibrium, i star prefers their house in a to k’s house, which is their house in b. ^Since b is an equilibrium, they prefer their house in b to their house in a. The two conclusions contradict each other.',V.boxC('.uq1 rect',c0,{hold:4}))
  ]}));
V.scene({id:'warnings',fig:'cards',w:960,opts:{cols:2,head:'Two warnings',headOn:true,items:[
    {k:'Static',h:'Where it stops, not how',d:'that the game in turns always reaches the equilibrium is something more to prove',c:C.blue},
    {k:'Strict preferences',h:'Essential',d:'if player 1 is indifferent between A and B, both (A, B) and (B, A) are equilibria',c:C.orange}]},
  beats:[
    B('Two warnings. ^Equilibrium is a static concept: it says where things stop, not how they get there. That the game in turns always converges to it, from any start, has to be proved separately.',A('card',0,c0,.6)),
    B('^And strict preferences are essential. With two individuals and two houses, if player one is indifferent between A and B, both allocations are equilibria: one does not strictly prefer the other’s house, and two has nobody below.',A('card',1,c0,.6))
  ]});

V.section('Same caves, without force');
V.scene({id:'clan',fig:'text',w:900,scale:1,opts:{gap:20,lines:[['kick','A new rule: the clan'],['mid','Same players, same caves, same preferences.'],['big','An allocation is replaced only if<br>nobody loses and at least one gains.'],['mid','We start again from (D, A, C, B).']]},
  beats:[
    B('Change the rule. Players, caves and preferences stay the same, ^but now they are a clan: an allocation is replaced only if everyone agrees, that is, nobody loses and at least one gains. ^We start again from D, A, C, B.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.6),A('line',3,c1,.5)))
  ]});
V.scene(V.pg('clanSwap',{id:'swaps',w:880,init:V=>V.hideQ('.srow'),
  beats:[
    B('First round: only swaps between two players. ^There are six possible swaps, and in each of them at least one of the two loses. No swap is accepted.',all(...[0,1,2,3,4,5].map(r=>V.inC(V=>V.q('.srow')()[r],V.c(0,.55*r),.5))))
  ]}));
V.scene(V.pg('clanCycle',{id:'cycle',w:860,init:V=>V.hideQ('.cy1','.cy2','.cy3','.cy5'),
  beats:[
    B('Second round: proposals involving three or four players are allowed too. Here is a rotation of three: ^one moves into three’s cave, ^three into two’s, ^and two into one’s. ^Player four does not move, and whoever does not move does not block the proposal.',
      all(V.inC('.cy1',c0,.6),V.inC('.cy2',c1,.6),V.inC('.cy3',c2,.6),V.ringC('.cy4',c3,{hold:2.5}))),
    B('Three players gain and nobody loses. The result is C, D, A, B. From there, nothing more can be done: three and four already have their favourite caves, and swapping C and D would make player one worse off.',V.inC('.cy5',0,.7))
  ]}));

V.section('Pareto stability');
V.scene({id:'paretodef',fig:'formula',w:920,scale:1,opts:{head:'Pareto domination',size:36,
    tex:R`\begin{gathered}⟦1|\aB(i) \pf_i \aA(i) \ \text{ for every } i⟧\\[.6em]⟦2|\aB(i) \spf_i \aA(i) \ \text{ for at least one } i⟧\end{gathered}`,
    notes:['an allocation is <b>Pareto stable</b> if no allocation dominates it','Pareto optimal, Pareto efficient and Pareto stable are three names for the same thing']},
  beats:[
    B('The clan game suggests a second criterion of stability: an allocation holds if there is no other allocation that everyone would accept instead.',all(A('piece',1,0,.6),A('piece',2,0,.6))),
    B('Allocation b dominates allocation a if everyone finds b at least as good as a, and at least one strictly prefers it.'),
    B('^An allocation is Pareto stable if no allocation dominates it. Power does not appear in the definition: it is a source of instability different from force.',A('note',0,c0,.6)),
    B('^Pareto optimal, Pareto efficient and Pareto stable are three names for the same thing.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('parDom',{id:'dom',w:880,init:V=>V.hideQ('.rkb','.rkarr','.rklab'),
  beats:[
    B('For each individual, the position in their own ranking of the house received in a, the empty circle, ^and in b, the full one. ^Three arrows up and none down: b dominates a.',all(V.inC('.rkb',c0,.6),V.inC('.rkarr',c1,.7),V.inC('.rklab',c1,.7))),
    B('There is a hidden assumption: that a Pareto improvement, when there is one, gets made. It is not obvious. If two allocations both dominate a, and the group quarrels over which one to pick, the negotiation can stall and everyone stays in a.'),
    B('For every society and every order of the individuals, the allocation of a serial dictatorship is Pareto stable. The first individual in the order who gets a different house in a dominating allocation would get a better one; but it was still free when their turn came, and the procedure would have given it to them.')
  ]}));

V.section('Force and agreement compared');
V.scene(V.pg('clanEnvy',{id:'envy',w:620,
  beats:[
    B('Two notions, then: equilibrium is immune to the use of force, Pareto stability to a reallocation everyone agrees on. How do they relate? The equilibrium of every jungle is Pareto stable: it is unique, it is the serial dictatorship in the order of strength, and every serial dictatorship is Pareto stable. In the jungle, force wastes nothing.'),
    B('The converse does not hold. Look at the clan outcome, C, D, A, B, through the eyes of the jungle. ^There are two red cells: players one and two both prefer B, which belongs to the weaker player four, and they can take it. A Pareto stable allocation that is not an equilibrium.',V.boxC('.pwred',c0,{hold:4}))
  ]}));
V.scene(V.pg('parCmp',{id:'compare',w:880,init:V=>V.hideQ('.rkb','.rkarr','.rklab'),
  beats:[
    B('From the jungle outcome to the clan outcome, ^player one goes down, ^player four goes up, and two and three keep the same cave. Neither allocation dominates the other.',all(V.inC('.rk1',c0,.6),V.inC('.rk4,.rk2,.rk3',c1,.6))),
    B('So Pareto stability does not single out one allocation, and it says nothing about fairness. It only rules out improvements that cost nobody anything.')
  ]}));

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:900,scale:1,opts:{gap:22,lines:[['kick','If one thing stays with you'],['big','In the jungle, the equilibrium is found by letting<br>individuals choose <em>from the strongest to the weakest</em>.'],['p','It is the only one, and it is Pareto stable; but it is not the only Pareto stable allocation.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^in the jungle, the equilibrium is found by letting individuals choose from the strongest to the weakest. ^It is the only one, and it is Pareto stable; but it is not the only Pareto stable allocation.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 10'],['big','The exchange economy:<br>instead of force, prices.']]},
  beats:[
    B('In the next lesson, the exchange economy: instead of force, there are prices.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
