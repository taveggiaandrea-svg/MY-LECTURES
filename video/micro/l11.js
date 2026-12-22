/* Microeconomia, lezione 11, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3),c4=V.c(4);
/* elementi degli alberi e delle matrici (shared/core.js): foglie per testo, nodi, insiemi di informazione, celle */
const svgOf=k=>V=>typeof k==='number'?V.panels()[k].querySelector('svg'):V.svgs()[0];
const leaf=(k,...t)=>V=>[...svgOf(k)(V).querySelectorAll('text')].filter(e=>t.includes(e.textContent.replace(/\s/g,'')));
const nodes=k=>V=>[...svgOf(k)(V).querySelectorAll('circle[r="6"]')];
const infoset=k=>V=>[...svgOf(k)(V).querySelectorAll('line[stroke-dasharray="5 5"]')];
const cells=(...ix)=>V=>{const r=[...V.svgs()[0].querySelectorAll('rect')];return ix.map(i=>r[i])};
const R=String.raw;

V.lesson({n:11,title:'How do you write a game?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(11,'How do you write a game?','An introduction to game theory: the extensive form, information sets, strategies as complete plans, and the normal form.','Lesson eleven. How do you write a game?');
V.scene({id:'interactive',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','From decisions to games'],['big','Interactive decisions'],['mid','What one does depends on what the others do.'],['p','From here the reference text is Strategy, by Joel Watson.']]},
  beats:[
    B('The first half of the course was decision theory: one individual alone in front of a problem. ^The second half is game theory, which can be called the theory of interactive decisions. ^From here the reference text changes: it is Strategy, by Joel Watson.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',3,c1,.6))),
    B('^The decisive feature is interdependence: the consequences of what one person does depend on what the others do. Whoever is aware of this tries to anticipate the others’ moves. That is the essence of strategic thinking.',A('line',2,c0,.6))
  ]});
V.scene({id:'games',fig:'cards',w:960,opts:{cols:5,head:'To describe a game you always need five things',headOn:true,items:[
    {k:'One',h:'Who plays',d:'the players',c:C.pink},
    {k:'Two',h:'What they can do',d:'their actions',c:C.blue},
    {k:'Three',h:'What they know',d:'when they act',c:C.teal},
    {k:'Four',h:'How actions lead to outcomes',d:'the rules',c:C.orange},
    {k:'Five',h:'What they prefer',d:'among the outcomes',c:C.yellow}]},
  beats:[
    B('To describe a game you always need five things: ^who plays; ^what each player can do; ^what they know when they act;',all(A('card',0,c0,.5),A('card',1,c1,.5),A('card',2,c2,.5))),
    B('^how actions lead to outcomes; ^and what each player prefers among the outcomes. Non-cooperative games are written in two forms: the extensive form and the normal form.',all(A('card',3,c0,.5),A('card',4,c1,.5)))
  ]});

V.section('The extensive form: a tree');
V.scene(V.pg('price11',{id:'price',w:900,init:V.hidePanels(1),
  beats:[
    B('Two firms sell the same product, and each chooses a high price, H, or a low one, L. Firm one chooses first; firm two sees its choice, then chooses. ^If both choose H they share the market and earn one million each. ^If one chooses H and the other L, the low price takes the whole market and earns two, the other zero. ^If both choose L, a half each.',
      all(V.boxC(leaf(0,'1,1'),c0,{hold:2.5}),V.boxC(leaf(0,'0,2','2,0'),c1,{hold:3}),V.boxC(leaf(0,'0.5,0.5'),c2,{hold:2.5}))),
    B('The game is drawn as a tree. ^At decision nodes someone chooses, and it says who; the branches are the actions; ^at terminal nodes the game ends, with the payoff vector, first player one’s and then player two’s.',
      all(V.ringC(nodes(0),c0,{hold:2.5,r:13}),V.boxC(leaf(0,'1,1','0,2','2,0','0.5,0.5'),c1,{hold:3}))),
    B('Now change one thing: ^the two firms choose without knowing each other’s choice. The tree is the same, but firm two does not know which of its two nodes it is at. ^A dashed line marks this: the two nodes form a single information set.',
      all(V.inC(V.panel(1),c0,.8),V.boxC(infoset(1),c1,{hold:3,pad:6}))),
    B('An information set is a group of decision nodes of the same player, which they cannot tell apart when they have to choose. A player with x information sets must specify x choices, one for each, even for those that might never be reached.')
  ]}));
V.scene(V.pg('rps11',{id:'rps',w:940,
  beats:[
    B('Rock, paper, scissors. Two players count to three and show rock, paper or scissors at the same time. Rock beats scissors, scissors beat paper, paper beats rock; the same shape is a draw. The winner gets one, the loser minus one, a draw zero.'),
    B('Player two chooses without knowing what player one chose: ^all three of their nodes are in one information set. And who sits at the root? With simultaneous choices it does not matter: the order of the nodes in the tree is not the order in time, but the order of what is known.',V.boxC(infoset(),c0,{hold:3.5,pad:6}))
  ]}));

V.section('Strategies: complete plans');
V.scene({id:'stratdef',fig:'formula',w:920,scale:1,opts:{head:'A strategy',size:38,
    tex:R`\begin{gathered}⟦1|s_i \in \sS_i⟧\\[1em]⟦2|s = (s_1, \dots, s_n) \in \sS = \sS_1 \times \cdots \times \sS_n⟧\end{gathered}`,
    notes:['a complete, contingent plan: what the player would do in each of their information sets','a strategy profile: one strategy for each player']},
  beats:[
    B('A strategy is a complete and contingent plan of action: ^it says what the player would do in each of their information sets. It is one of the most important concepts of the theory, and the most insidious.',all(A('note',0,c0,.6),A('piece',1,c0,.6))),
    B('In the sequential price game, a strategy of firm two says which price it picks if firm one chose H, and which if it chose L. We write it by putting the labels in a row: H, L prime means high after high, low after low. Firm two has four strategies.'),
    B('The strategy space S i contains all the strategies of player i. ^A strategy profile has one strategy for each player, and the set of profiles is the Cartesian product of the strategy spaces.',all(A('piece',2,c0,.6),A('note',1,c0,.6)))
  ]});
V.scene(V.pg('tree11',{id:'plans',w:880,
  beats:[
    B('Another game from the slides. ^Player one chooses between going out, O, and going in, I. ^If they go in, player two chooses between O and I. ^If player two goes in too, player one chooses again, between A and B.',
      all(V.ringC(V=>nodes()(V)[0],c0,{hold:2,r:13}),V.ringC(V=>nodes()(V)[1],c1,{hold:2,r:13}),V.ringC(V=>nodes()(V)[2],c2,{hold:2.5,r:13}))),
    B('Why not just three strategies for player one, O, I A and I B? Because the plan must be complete, so player one has four: O A, O B, I A, I B. There are two reasons.'),
    B('First: to decide, player two must ask ^what player one would do at the second node, so they need a belief about it, even if player one plans to go out. Second: people make mistakes. If my instructions say only go out, and you go in by mistake and player two goes in too, you are left without instructions.',V.ringC(V=>nodes()(V)[2],c0,{hold:3,r:13}))
  ]}));
V.scene({id:'charity',fig:'text',w:900,scale:1,opts:{gap:20,lines:[['kick','Strategies can be functions'],['mid','A charity project succeeds only if it collects at least 900.'],['mid','Two donors, with 600 each.'],['big','Player 1 gives x first;<br>player 2 sees x and gives y.']]},
  beats:[
    B('Strategies can be functions. Two people decide how much to give to a charity project, which succeeds only if the total reaches at least nine hundred. ^Each has six hundred. ^Player one chooses a contribution x first; player two sees it and chooses y.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.6)))
  ]});
V.scene(V.pg('charity11',{id:'functions',w:780,init:V=>V.hideQ('.ch1','.ch2'),
  beats:[
    B('Player two has an information set for every x they can observe, and a strategy must say what they do in each one. A strategy is not a number: ^it is a whole curve, which gives a response y for every observed x. ^Here are two of infinitely many.',all(V.inC('.ch1',c0,.9),V.inC('.ch2',c1,.8)))
  ]}));

V.section('The normal form');
V.scene({id:'nfdef',fig:'formula',w:920,scale:1,opts:{head:'A game in normal form',size:40,
    tex:R`⟦1|\{1,\dots,n\}⟧⟦2|,\quad \sS_1,\dots,\sS_n⟧⟦3|,\quad \uu_i : \sS \to \mathbb{R}⟧`,
    notes:['every profile leads to a terminal node, so to a payoff for each player','players, strategy spaces and payoff functions','with two players and finitely many strategies, a matrix']},
  beats:[
    B('A strategy profile describes a whole play: starting from the root and following the actions the strategies prescribe, you reach a terminal node, and so a payoff vector. So every profile gives each player a payoff.',A('note',0,0,.6)),
    B('A game in normal form, or strategic form, is made of ^a set of players, ^their strategy spaces, ^and their payoff functions.',all(A('piece',1,c0,.5),A('piece',2,c1,.5),A('piece',3,c2,.5),A('note',1,c2,.6))),
    B('With two players and finitely many strategies, ^it is written as a matrix: rows for player one’s strategies, columns for player two’s, and in each cell the payoffs of that profile.',A('note',2,c0,.6))
  ]});
V.scene(V.pg('nf11',{id:'matrix',w:640,
  beats:[
    B('The game with three decisions, in normal form. Each cell comes from following the tree: for example ^I A against I leads to in, in, then A, with payoffs four and two.',V.boxC(cells(5),c0,{hold:3})),
    B('^The rows O A and O B are identical: going out at once, the second choice does not matter. But the plan still has to say it.',V.boxC(cells(0,1,2,3),c0,{hold:3.5,pad:2}))
  ]}));
V.scene(V.pg('nfp11',{id:'twoforms',w:880,init:V.hidePanels(1),
  beats:[
    B('From the extensive form to the normal form there is only one way. Not the other way round: different games in extensive form can have the same normal form.'),
    B('The two versions of the price game. In the sequential one firm two has four strategies; ^in the simultaneous one, two. And the simultaneous game gives the same matrix whether firm one or firm two sits at the root.',V.inC(V.panel(1),c0,.8))
  ]}));
const six=V=>[...V.stage.querySelector('.multi').children];
V.scene(V.pg('classic11',{id:'classic',w:700,init:V=>V.setOp(six(V),0),
  beats:[
    B('Some two by two matrices come up so often that they have names: matching pennies, ^the prisoners’ dilemma, ^the battle of the sexes, ^hawk and dove, ^coordination, ^and Pareto coordination. We will use them for the rest of the course.',
      all(V.inC(V=>six(V)[0],0,.5),...[1,2,3,4].map(i=>V.inC(V=>six(V)[i],V.c(i-1),.5)),V.inC(V=>six(V)[5],V.c(4),.5))),
    B('In each cell, the payoff of the row player in pink and that of the column player in blue. The numbers are those of Watson’s book.')
  ]}));

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:900,scale:1,opts:{gap:22,lines:[['kick','If one thing stays with you'],['big','A strategy is a <em>complete plan</em>:<br>what to do in every information set.'],['p','Even in those that the plan itself avoids.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^a strategy is a complete plan, which says what to do in every information set, ^even in those that the plan itself avoids.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 12'],['big','What a player thinks of the others’ strategies,<br>and how to put it in numbers.']]},
  beats:[
    B('In the next lesson: what a player thinks of the other players’ strategies, and how to put it in numbers.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
