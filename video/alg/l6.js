/* Algoritmi, lezione 6, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,nn=a=>a.map(v=>'n'+v),svg=k=>V.svgs()[k||0];

V.lesson({n:6,title:'Can you stagger your way to the solution?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(6,'Can you stagger your way to the solution?','Six guests, two rooms, eight demands. Move one person at random, then another: sooner or later everything is fine.','Lesson six. Can you stagger your way to the solution?');
V.scene(V.pg('a6cena',{id:'dinner',w:760,
  beats:[
    B('In lesson five the algorithm guessed, failed, and started again from zero. This time it does not start again: it takes a wrong solution and adjusts it. But first, let us try by hand.'),
    B('You have six guests for dinner and two rooms, the kitchen and the garden. Everyone is in one of the two. And everyone, being a person, has demands: the rules respected are in green, the broken ones in red.'),
    B('^Bruno goes to the kitchen, Clara to the garden, Elif to the kitchen, Finn to the garden. Eight rules out of eight.',{run:tocchi(nn([1,2,4,5]),c0,1.15),min:8.4}),
    B('Only one arrangement works. With six people there are sixty-four combinations, and you find it. With sixty people there are more than a billion billion, and trying them all is no longer a method.')
  ]}));

V.section('The dinner, written in formulas');
V.scene({id:'clauses',fig:'formula',w:920,scale:1,opts:{head:'Each rule is a clause',size:46,
    tex:R`⟦1|a \lor d⟧\qquad\qquad⟦2|\lnot d \lor e⟧`,
    notes:['“at least one of Ana and Dev is in the garden”','“Dev is in the garden only if Elif is there too”','<b>2-SAT</b>: '+K(R`\nn`)+' variables, '+K(R`\mm`)+' clauses, two literals per clause']},
  beats:[
    B('Read the rules again: they all say the same thing, that two particular positions cannot happen together. Give each guest a switch: a is true if Ana is in the garden, false if she is in the kitchen. ^At least one of Ana and Dev is in the garden: a, or d.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('^Dev is in the garden only if Elif is there too: not d, or e. Either Dev is not there, or Elif is.',all(A('piece',2,c0,.6),A('note',1,c0,.6))),
    B('Every rule is a clause made of two pieces. ^Finding values that make all the clauses true at once is the problem called [2-SAT|two sat]. And the clauses only say “or”: once Ana is in the garden, the first one tells us nothing about Dev. That is why we have to try.',A('note',2,c0,.6))
  ]});

V.section('The careful way: follow the consequences');
V.scene(V.pg('a6frecce',{id:'arrows',w:880,init:V.LATO,
  beats:[
    B('Every rule hides two threats. If Ana is in the kitchen, Dev is forced into the garden. And if Dev is in the kitchen, Ana is forced. Two arrows. Eight rules give sixteen arrows, among twelve boxes: every guest in every room.'),
    B('^Suppose that Ana is in the kitchen, and follow the arrows. In yellow, a chain of consequences that ends at Ana in the garden. So the assumption contradicts itself: Ana cannot be in the kitchen.',{run:tocchi(['n6'],c0,1),min:10}),
    B('Now add a ninth rule: Ana and Clara are not both in the garden. ^This time the other assumption fails too. ^One path goes, the other comes back: neither room is good for Ana, and the dinner is impossible.',{run:all(pressC('Add rule',.6),tocchi(['n0'],c0,1),tocchi(['n6'],c1,1)),min:11}),
    B('The converse is true as well: if nobody has the two paths, a solution exists. This method is fast, of the order of n plus m, and it is never wrong. But finding all the vicious circles quickly takes an algorithm worth a lesson of its own. Is there anything simpler?')
  ]}));

V.section('The careless way: move someone at random');
V.scene(V.pg('a6moneta',{id:'coin',w:780,
  beats:[
    B('The algorithm by Christos Papadimitriou, from nineteen ninety-one, has three lines. Place the guests in any way. As long as there is a broken rule, take one: it names two people, here in yellow. Toss a coin, and move one of the two.'),
    B('Ana and Elif are both in the garden, and they should not be. ^The coin says Ana. That rule is now fine, but Ana was in the right room: the curve below goes down. And the algorithm does not see that curve.',{run:pressC('Move Ana',c0),min:10}),
    B('It goes on. ^Bruno, ^Clara, ^Ana again, ^Elif, ^and Finn. No broken rule, after six moves.',{run:all(pressC('Move Bruno',c0),pressC('Move Clara',c1),pressC('Move Ana',c2),pressC('Move Elif',V.c(3)),pressC('Move Finn',V.c(4))),min:7.6}),
    B('And which broken rule should we choose? The first, the last, the one an enemy picks: it does not matter. The guarantee holds anyway.')
  ]}));

V.section('Why the coin is on our side');
V.scene({id:'pawn',fig:'cards',w:920,opts:{cols:3,items:[
    {k:'A broken rule',h:'At least one of the two is in the wrong room',d:'because the true solution respects every rule',c:C.red},
    {k:'The coin',h:'It picks that one at least half of the times',d:'and then the count goes up by one',c:C.yellow},
    {k:'A pawn',h:'On a row from 0 to '+K(R`\nn`),d:'one step right with probability at least '+K(R`\tfrac12`)+', otherwise one step left',c:C.green}]},
  beats:[
    B('Fix a true solution, and count how many guests are already in the right room. ^If a rule is broken, the two people are placed in a way that the solution does not allow. So at least one of the two is in the wrong room. ^And the coin picks that one at least half of the times.',all(A('card',0,c0,.6),A('card',1,c1,.6))),
    B('So the count is a pawn ^on a row from zero to n. At every move it takes one step to the right or one to the left, and to the right with probability at least one half. How long does such a pawn take to go n steps ahead?',A('card',2,c0,.6))
  ]});
V.scene(V.pg('a6radice',{id:'sqrt',w:900,init:V.LATO,
  beats:[
    B('Forty walks with a fair coin: one step up or one step down. On average they go nowhere, but they do not stand still either. The yellow curve is the square root of the number of steps: after nine hundred steps, the typical distance is thirty.'),
    B('^To go twice as far, sixty, we need four times as many steps: three thousand six hundred.',{run:sldC('steps',900,3600,c0,4),min:8}),
    B('So to travel n steps of road, the pawn needs about n squared moves.')
  ]}));
V.scene({id:'hitting',fig:'formula',w:920,scale:1,opts:{head:'Average number of moves from '+K('j'),size:42,
    tex:R`⟦1|h(j) \;=\; 1 + \tfrac12 h(j-1) + \tfrac12 h(j+1)⟧`,
    notes:['one move, then half and half','the solution is '+K(R`h(j) = \nn^2 - j^2`),'worst start: '+K(R`h(0) = \nn^2`)]},
  beats:[
    B('We can even compute it. Let h of j be the average number of moves from position j, with a fair coin. ^We make one move, and then we are at j minus one or at j plus one, half and half.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('Try n squared minus j squared. ^The average of the two neighboring squares is j squared plus one, and the one cancels with the move. ^The worst start is zero, and it costs n squared. If the coin is better than fair, we only finish earlier.',all(A('note',1,.3,.6),A('note',2,c1,.6)))
  ]});

V.section('From the average to certainty, or almost');
V.scene({id:'markov',fig:'formula',w:920,scale:1,opts:{head:'Theorem (Papadimitriou)',size:42,
    tex:R`⟦1|\Pr\bigl[\text{more than } 2\nn^2 \text{ moves}\bigr]⟧⟦2|\;\le\; \tfrac12⟧`,
    notes:['Markov’s inequality: a quantity exceeds twice its average at most half of the times','if a solution exists, one round of '+K(R`2\nn^2`)+' moves finds it with probability at least '+K(R`\tfrac12`)+', from any start']},
  beats:[
    B('On average, n squared moves. But an average promises nothing about a single run. Here is a simple argument: if the average is n squared, ^going beyond twice that ^cannot happen more than half of the times, otherwise the average would be higher. This is Markov’s inequality.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,c1,.6))),
    B('^So if a solution exists, the walk finds it within two n squared moves with probability at least one half, from any starting point. Is one half too little? From lesson five we know what to do.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('a6giri',{id:'rounds',w:900,init:V.LATO,
  beats:[
    B('Two thousand walks on a row of twenty, all from the worst point. In blue, the fraction that has not arrived yet. In yellow the guaranteed limit, which is halved at every round. After two rounds it is twenty-five percent, but in the simulation only one percent is still walking.'),
    B('^After ten rounds, it fails at most once in a thousand.',{run:sldC('rounds',2,10,c0,2.6),min:6}),
    B('Like Karger, this algorithm is wrong on one side only. If it gives an arrangement, it is right: you check it in a second. But if after many rounds it has found nothing, “I did not find it” does not mean “it does not exist”.')
  ]}));

V.section('One more person per rule');
V.scene({id:'three',fig:'formula',w:920,scale:1,opts:{head:'3-SAT',size:46,
    tex:R`⟦1|\Pr[\text{ahead}] \ge \tfrac13⟧\qquad⟦2|3\nn \text{ moves, then restart}⟧`,
    notes:['three people per rule: only one in three is surely out of place','Schöning, 1999: about '+K(R`(4/3)^{\nn}`)+' attempts']},
  beats:[
    B('If each rule names three people, the problem is called [3-SAT|three sat], and its nature changes. ^Now only one in three is surely out of place: in the worst case the pawn goes ahead with probability one third, and back with two thirds. Left alone, it sinks.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('In nineteen ninety-nine [Uwe|Oova] [Schöning|Sherning] saved it with one line: ^walk for only three n moves, then start again from a new arrangement. Almost all attempts sink, but some start close enough. It takes about four thirds, to the power n.',all(A('piece',2,c0,.6),A('note',1,c0,.6)))
  ]});
V.scene(V.pg('a6schoning',{id:'schoning',w:900,init:V.LATO,
  beats:[
    B('In red, trying everything. In green, [Schöning|Sherning]. The vertical scale goes in powers of ten. At a million attempts per second, with thirty variables: eighteen minutes against less than a second.'),
    B('^With sixty, thirty-six thousand years against half a minute. ^With eighty-seven, it is still less than a day.',{run:all(sldC('variables',30,60,c0,2.2),sldC('variables',60,87,c1,1.8)),min:9}),
    B('It is still exponential, and nobody expects much better: for 3-SAT no fast algorithm is known, and almost nobody believes that one exists. But the base went down from two to one point three three.')
  ]}));

V.section('In short');
V.scene({id:'short',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Implication graph',h:'Time '+K(R`O(\nn + \mm)`),d:'if there is no solution, it proves it; with three people per rule it stops working',c:C.blue},
    {k:'Random walk',h:K(R`2\nn^2`)+' moves per round',d:'after '+K('r')+' rounds it is wrong at most once in '+K('2^r')+'; if there is no solution, it never notices; it adapts to 3-SAT',c:C.yellow}]},
  beats:[
    B('Two ways to the same dinner. ^The implication graph is fast and always right, but only with two people per rule. ^The random walk is simpler. It is wrong at most once in two to the r, after r rounds, and it adapts to harder problems. But it never notices that a dinner is impossible.',all(A('card',0,c0,.6),A('card',1,c1,.6)))
  ]});
V.chiusura({big:'A random walk with even just a <em>fifty percent</em><br>chance of going ahead gets to the end,',mid:'and it takes the square of the distance.',
  say:'If one thing stays with you from this lesson, let it be this: ^a random walk with even just a fifty percent chance of going ahead gets to the end, ^and it takes the square of the distance.',
  n:'Lesson 7',next:'How do you check that a huge calculation is right,<br>without doing it again?',nextSay:'So far we have used chance to search. In lesson seven we will use it to check: how do you verify that a huge calculation is right, without doing it again?'});
})();
