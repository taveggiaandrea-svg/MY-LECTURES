/* Microeconomia, lezione 12, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;

V.lesson({n:12,title:'What does a player believe?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(12,'What does a player believe?','Beliefs, mixed strategies and expected payoff; then the general assumptions of the theory: rationality, common knowledge, realism.','Lesson twelve. What does a player believe?');
const mcell=i=>V=>[V.panels()[0].querySelectorAll('rect')[i]];
V.scene(V.pg('bos12',{id:'bos',w:880,init:V.hidePanels(1),
  beats:[
    B('In lesson eleven a game was a tree or a matrix. Now we step inside the players’ heads. Take the battle of the sexes: you are player one, I am player two. If you are sure I will choose B, what do you choose? And if you are sure I will choose A?'),
    B('If you are sure of B, ^you choose B: one against zero. If you are sure of A, ^you choose A: two against zero. And if you are not sure of anything?',all(V.boxC(mcell(3),c0,{hold:2.5}),V.boxC(mcell(0),c1,{hold:2.5}))),
    B('It depends on how much you believe one or the other. Call q the probability you give to my choosing A. A gives you on average two q, B gives you one minus q. ^A is better when q is above one third; at one third you are indifferent. Your choice depends on what you believe about mine.',
      all(V.inC(V.panel(1),0,.8),V.boxC(V=>[V.panels()[1].querySelector('line[stroke-dasharray="4 5"]')],c0,{hold:3.5,pad:6})))
  ]}));

V.section('Beliefs');
V.scene({id:'belief',fig:'formula',w:920,scale:1,opts:{head:'A belief',size:44,
    tex:R`⟦1|\bel_{-i} \;\in\; \Delta \sS_{-i}⟧`,
    notes:['a probability distribution over the other players’ strategies','a subjective probability, like the '+K(R`\ppi`)+' of lesson five: it can be wrong']},
  beats:[
    B('A belief of player i is a probability distribution ^over the strategies of the other players. Delta S minus i is the set of all such distributions.',all(A('piece',1,0,.6),A('note',0,c0,.6))),
    B('What does it mean that player one’s belief is one third and two thirds, over A and B? Not that player one thinks the other will toss a coin. It means that player one is uncertain about what the other will do, and measures the uncertainty with probabilities.'),
    B('^A belief can be wrong: you can be sure of A and see B arrive. It is a subjective probability, like the pi of lesson five. In the battle of the sexes, one third and two thirds is exactly the point where player one is indifferent between A and B.',A('note',1,c0,.6)),
    B('Strategies need not be few. In the game who says the larger number, both players announce a number between zero and one; the larger wins one, the other loses one, a tie gives zero. A belief of player one could be: the other says a number at random, uniform between zero and one.')
  ]});

V.section('Mixed strategies');
V.scene({id:'mixed',fig:'formula',w:920,scale:1,opts:{head:'A mixed strategy',size:44,
    tex:R`⟦1|\sig_i \;\in\; \Delta \sS_i⟧`,
    notes:['a probability distribution over one’s own strategies: choosing at random, with probabilities set in advance',''+K(R`\sig_i`)+' is what I do; '+K(R`\bel_{-i}`)+' is what I believe the others do']},
  beats:[
    B('A relative of the belief is the mixed strategy: ^choosing a strategy at random, with probabilities decided in advance. For example, tossing a coin and playing A on heads, B on tails.',all(A('piece',1,0,.6),A('note',0,c0,.6))),
    B('The difference is one of perspective. ^Sigma i describes what I do, randomizing for real. Theta minus i describes what I believe about the others.',A('note',1,c0,.6))
  ]});

V.section('The expected payoff');
V.scene({id:'eudef',fig:'formula',w:940,scale:1,opts:{head:'Expected payoff',size:36,
    tex:R`⟦1|\uu_i(\sig_i, \bel_{-i}) \;=\; \sum_{s_i \in \sS_i}\ \sum_{s_{-i} \in \sS_{-i}} \sig_i(s_i)\, \bel_{-i}(s_{-i})\, \uu_i(s_i, s_{-i})⟧`,
    notes:['each cell of the matrix gets a weight: the probability of my row times that of the other’s column']},
  beats:[
    B('With a mixed strategy and a belief, every cell of the matrix has a probability: that of my row times that of the other’s column. ^The expected payoff is the average of the payoffs, weighted with these probabilities.',all(A('piece',1,0,.6),A('note',0,c0,.6)))
  ]});
const three=V=>[...V.stage.querySelector('.multi').children];
V.scene(V.pg('eu12',{id:'cases',w:940,init:V=>V.setOp(three(V).slice(1),0),
  beats:[
    B('The three cases of the slides, in the battle of the sexes. In each matrix the intensity of a cell is its weight, and the pink number is player one’s payoff.'),
    B('Mixing half and half against a belief that is sure of A gives one. ^Playing A for sure against a belief of half and half also gives one. ^Half and half against half and half gives a quarter of two plus a quarter of one: zero point seven five.',all(V.inC(V=>three(V)[1],c0,.7),V.inC(V=>three(V)[2],c1,.7))),
    B('Is this expected utility, or subjective expected utility? The mixed strategy is a real lottery, with objective probabilities, but the belief about the others is subjective. That is why game theory describes a rational player as one who maximizes their subjective expected payoff, as in lesson five.')
  ]}));

V.section('The assumptions of the theory');
V.scene({id:'assume',fig:'cards',w:960,opts:{cols:3,head:'Three assumptions',headOn:true,items:[
    {k:'Rationality',h:'Maximize',d:'the subjective expected payoff, given one’s beliefs',c:C.yellow},
    {k:'Common knowledge',h:'Of the game',d:'everyone knows it, knows that everyone knows it, and so on forever',c:C.blue},
    {k:'Realism',h:'An approximation',d:'real behavior departs from the ideal, sometimes systematically',c:C.orange}]},
  beats:[
    B('The basic assumption: ^if a player knows that their action decides which outcome occurs, they choose the action that leads to the outcome they prefer. With uncertainty about the others, that means maximizing the subjective expected payoff.',A('card',0,c0,.6)),
    B('It is a weak assumption, in the sense that it accepts any coherent preference. It does not mean that players only want money. If someone cares about fairness, reputation or other people’s well-being, it is enough to put that into the payoffs.'),
    B('The traditional analysis also requires a shared understanding of the game. ^A fact is common knowledge if every player knows it, every player knows that the others know it, every player knows that every other knows that they know it, and so on, forever.',A('card',1,c0,.6)),
    B('The game is assumed to be common knowledge: as if, before playing, the players sat around a table with the game drawn on it. The difference between everyone knows and common knowledge seems subtle. A puzzle from the slides shows that it is not.')
  ]});
V.scene({id:'logicians',fig:'text',w:900,scale:1,opts:{gap:20,lines:[['kick','An island of logicians'],['mid','1,000 people: 100 with blue eyes, 900 with brown.<br>Nobody knows these numbers.'],['mid','Everyone sees the others’ eyes, never their own.'],['big','Whoever discovers their eye colour<br>performs a ritual the next day at noon.']]},
  beats:[
    B('On an island live a thousand people: a hundred have blue eyes, nine hundred brown, but nobody knows these numbers. ^Everyone sees everyone else’s eyes, but not their own, and talking about it is forbidden. ^Whoever discovers the colour of their own eyes must perform a ritual the next day at noon. Everyone is perfectly logical, and that is common knowledge.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.6)))
  ]});
const eyc=V=>V.q('.eyc')();
V.scene(V.pg('eyes12',{id:'eyes',w:900,init:V=>V.setOp(eyc(V).slice(1),0),
  beats:[
    B('One day a blue-eyed foreigner, a highly respected guest, remarks: how strange to see another person with blue eyes around here. ^With a single blue-eyed person, she would understand at once that it is her, and perform the ritual on the first day.',V.boxC(V=>[eyc(V)[0].querySelectorAll('rect')[0]],c0,{hold:3})),
    B('With two, each one waits. If on the first day the other does not perform the ritual, it means that she sees someone with blue eyes, and that someone is me: ^on the second day both perform it. ^With a hundred, the reasoning repeats, and on the hundredth day all of them perform the ritual together.',
      all(V.inC(V=>eyc(V)[1],0,.8),V.boxC(V=>[eyc(V)[1].querySelectorAll('rect')[1]],c0,{hold:2.5}),V.inC(V=>eyc(V)[2],c1,.8))),
    B('The foreigner said nothing that anyone did not already know: everyone sees at least ninety-nine people with blue eyes. But now the fact that at least one person has blue eyes has become common knowledge, and that is what lets the induction start.')
  ]}));
V.scene({id:'realism',fig:'text',w:900,scale:1,opts:{gap:18,lines:[['kick','How realistic is all this?'],['mid','The theory assumes players capable of any calculation.'],['p','Real behavior sometimes departs from this ideal, and systematically.'],['mid','Not a perfect forecast: an approximation.'],['p','Where it approximates poorly, the theory can help people understand the situation and choose better strategies.']]},
  beats:[
    B('The standard theory assumes sophisticated players, capable of any calculation. ^In reality, behavior sometimes departs from this ideal, and systematically: players may not share an understanding of the game, a cognitive bias may distort their beliefs, they may not be able to do the calculations, or not understand how rational the others are.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.6))),
    B('^Models are not expected to be perfect forecasts: the right question is how well they approximate reality. ^Where the approximation is poor, the theory can play a normative role, helping people understand the situation and choose better strategies.',all(A('line',3,c0,.6),A('line',4,c1,.6)))
  ]});

V.section('Where we go from here');
V.scene({id:'next3',fig:'cards',w:960,opts:{cols:3,head:'The next topics',headOn:true,items:[
    {k:'Topic 7',h:'Static games',d:'rationalizability and Nash equilibrium: everyone’s strategy is a best response to the others',c:C.pink},
    {k:'Topic 8',h:'Dynamic games',d:'backward induction and subgame perfection: rationality at every information set',c:C.blue},
    {k:'Topic 9',h:'Information',d:'the same concepts, when part of the game is decided by nature',c:C.teal}]},
  beats:[
    B('Game theory has two parts: building solution concepts, which say precisely what it means to play rationally, and applying them to concrete examples. ^Static games in normal form come next, with rationalizability and Nash equilibrium.',A('card',0,c0,.6)),
    B('^Then dynamic games in extensive form, where rationality is required at every information set, not only at the start. ^And finally games in which part of the game is decided by nature.',all(A('card',1,c0,.6),A('card',2,c1,.6)))
  ]});

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:900,scale:1,opts:{gap:22,lines:[['kick','If one thing stays with you'],['big','A rational player chooses the best strategy<br><em>given their beliefs</em> about the others.'],['p','And the theory assumes that the game, and this rationality, are common knowledge.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^a rational player chooses the best strategy given their beliefs about the others, ^and the theory assumes that the game, and this rationality, are common knowledge.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next'],['big','How games are played:<br>rationalizability and Nash equilibrium.']]},
  beats:[
    B('The next topic uses these ideas to predict how games are played: rationalizability and Nash equilibrium.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
