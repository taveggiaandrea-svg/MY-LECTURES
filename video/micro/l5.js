/* Microeconomia, lezione 5, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,tw,once,onceC,capOn}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;

V.lesson({n:5,title:'And if nobody knows the probabilities?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(5,'And if nobody knows the probabilities?','Subjective expected utility: states of the world, acts, and probabilities that live in the head of whoever decides.','Lesson five. And if nobody knows the probabilities?');
V.scene({id:'lotto',fig:'cards',w:900,opts:{cols:2,head:'Two bets of two euros',headOn:true,items:[
    {k:'SuperEnalotto, the Italian lottery',h:'1 chance in 622,614,630 of the jackpot',d:'about 1 in 20 of winning some prize: <b>objective</b> numbers that anyone can compute',c:C.teal},
    {k:'A horse race',h:'Ace, Bolt and Challenger',d:'betting on Ace does not mean a 1 in 3 chance: nobody has a table to look it up. <b>The probabilities cannot be observed</b>',c:C.pink}]},
  beats:[
    B('In lessons three and four, a lottery came with its probabilities already written on it. That is a good description of the Italian [SuperEnalotto|Super Ena Lotto]: ^whoever spends two euros on a ticket has one chance in more than six hundred million of hitting the jackpot. Objective numbers, that anyone can compute.',A('card',0,c0,.7)),
    B('Now think of a race with three horses. ^Whoever bets two euros on horse A does not necessarily have one chance in three of winning. It depends on the horses, and nobody has a table to consult.',A('card',1,c0,.7)),
    B('For bets like this, lotteries are not enough: we would not know which numbers to write in them. We need a different object, one that describes the bet without naming the probabilities.')
  ]});

V.section('The states of the world');
V.scene({id:'states',fig:'formula',w:900,scale:1,opts:{head:'States of the world and acts',size:38,
    tex:R`\begin{gathered}⟦1|\sO = \{ABC,\, ACB,\, BAC,\, BCA,\, CAB,\, CBA\}⟧\\[1em]⟦2|\text{an act:}\;\; \af : \sO \to Z⟧\end{gathered}`,
    notes:['a list of everything that can happen: <b>exhaustive</b> (one of them occurs) and <b>exclusive</b> (never two together)','an action, defined by the prize it gives in each state']},
  beats:[
    B('Three horses: Ace, Bolt and Challenger. Ruling out ties, the race can end in six ways, one for each order of arrival. ^These are the states of the world: a list of all the ways the situation can turn out.',all(A('piece',1,c0,.7),A('note',0,c0,.6))),
    B('The list must be exhaustive, so one of them happens, and exclusive, so never two of them together.'),
    B('An act is an action defined by the prize it gives in each state of the world. ^Formally, a function from the states to the prizes.',all(A('piece',2,0,.5),A('note',1,c0,.6)))
  ]});
V.scene(V.pg('states5',{id:'table',w:660,
  beats:[
    B('Two example acts. Act f is a ten-euro bet on Ace, at even odds: if Ace wins you collect ten euros, otherwise you lose ten. Act g is a ten-euro bet on Challenger, at two to one: if Challenger wins you collect twenty, otherwise you lose ten.'),
    B('Each row is a state of the world. The two columns on the right are the two acts: for each state, how many euros you win or lose. An act is its whole column.'),
    B('Notice that no probability appears anywhere in the table. An act says what you get if something happens, not how likely it is to happen.')
  ]}));

V.section('How to choose between two acts');
V.scene({id:'seusteps',fig:'cards',w:960,opts:{cols:4,head:'Subjective expected utility, in four steps',headOn:true,items:[
    {k:'One',h:'Beliefs',d:'a probability '+K(R`\ppi(\omega)`)+' for each state, the person’s own',c:C.teal},
    {k:'Two',h:'Utility',d:'a value '+K(R`\vv(z)`)+' for each prize',c:C.yellow},
    {k:'Three',h:'Expected utility',d:'of each act, with those probabilities and values',c:C.blue},
    {k:'Four',h:'Choice',d:'the act with the highest expected utility',c:C.pink}]},
  beats:[
    B('The theory of subjective expected utility describes someone who chooses in four steps. ^They give each state of the world the probability they believe it has. ^They give each prize a utility.',all(A('card',0,c0,.6),A('card',1,c1,.6))),
    B('They compute the expected utility of each act, with those probabilities and those utilities. ^And they choose the act with the highest one.',all(A('card',2,.05,.6),A('card',3,c0,.6)))
  ]});
V.scene({id:'seuform',fig:'formula',w:940,scale:1,opts:{head:'For a risk-neutral person',size:36,
    tex:R`\begin{gathered}⟦1|\UU(\af) = 10\,\ppi(\text{A wins}) - 10\,\big(1-\ppi(\text{A wins})\big)⟧\\[.6em]⟦2|\UU(\ag) = 20\,\ppi(\text{C wins}) - 10\,\big(1-\ppi(\text{C wins})\big)⟧\\[.9em]⟦3|\af \pf \ag \iff \frac{\ppi(\text{A wins})}{\ppi(\text{C wins})} \;\ge\; \frac32⟧\end{gathered}`,
    notes:['each probability of a winner is the sum of the two states in which that horse comes first']},
  beats:[
    B('Call pi of omega the probability the person attaches to the state omega. The probability that Ace wins is the sum over the two states in which Ace comes first, and the same for the others.',A('note',0,.2,.6)),
    B('With a linear v, a risk-neutral person, ^the expected utility of f is ten times the probability that Ace wins, minus ten times the probability that he does not. ^For g, twenty and minus ten, with Challenger.',all(A('piece',1,c0,.6),A('piece',2,c1,.6))),
    B('The comparison reduces to a ratio. ^The person prefers f when, in their view, Ace is at least one and a half times as likely to win as Challenger.',A('piece',3,c0,.7))
  ]});
V.scene(V.pg('seu5',{id:'beliefs',w:620,
  beats:[
    B('Every point of this triangle is a belief about the chances of the three horses: the closer to a corner, the more that horse is seen as the favourite.'),
    B('The line separates those who choose f from those who choose g, for a risk-neutral person.'),
    B('Dario and Elena have the same Bernoulli function. They choose differently only because they believe different things.')
  ]}));

V.section('The definition, and what changes');
V.scene({id:'seudef',fig:'formula',w:920,scale:1,opts:{head:'A representation with subjective expected utility',size:40,
    tex:R`\begin{gathered}⟦1|\af \pf \ag⟧⟦2|\quad\iff⟧\\[.6em]⟦3|\sum_{\omega \in \sO} \ppi(\omega)\,\vv(\af(\omega)) \;\ge\; \sum_{\omega \in \sO} \ppi(\omega)\,\vv(\ag(\omega))⟧\end{gathered}`,
    notes:['a utility '+K(R`\vv`)+' on the prizes and a probability '+K(R`\ppi`)+' on the states, both belonging to the person']},
  beats:[
    B('Here is the general definition. A preference over acts has a subjective expected utility representation ^if there are a utility function over the prizes and a probability over the states, ^such that one act is at least as good as another exactly when its expected utility is at least as high.',all(A('note',0,c0,.6),A('piece',1,c1,.5),A('piece',2,c1,.5),A('piece',3,c1,.7)))
  ]});
V.scene({id:'compare',fig:'formula',w:920,scale:1,opts:{head:'Put the two formulas one under the other',size:40,
    tex:R`\begin{gathered}⟦1|\UU(\Lp) = \sum_{z \in Z} \Lp(z)\,\vv(z)⟧\\[1em]⟦2|\UU(\af) = \sum_{\omega \in \sO} \ppi(\omega)\,\vv(\af(\omega))⟧\end{gathered}`,
    notes:['the probabilities belong to the <b>lottery</b>: given, the same for everyone','the probabilities belong to the <b>person</b>, like '+K(R`\vv`)]},
  beats:[
    B('Put the two formulas one under the other. ^In the first, the probabilities are part of the alternative: they are given, the same for everyone. Two people can choose differently only because they have different Bernoulli functions.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('In the second, ^the probabilities pi are part of the person, just like v. With subjective expected utility, two people can choose differently because they value the prizes differently, or because they believe different things about the world.',all(A('piece',2,c0,.6),A('note',1,c0,.6)))
  ]});

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','When the probabilities are written nowhere,<br>the theory puts them <em>inside whoever decides</em>.'],['p','Next to their utility.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^when the probabilities are not written anywhere, the theory puts them inside whoever decides, ^next to their utility.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 6'],['big','Uncertainty leaves the stage.<br>The alternatives become quantities of two goods.']]},
  beats:[
    B('With the next lesson, uncertainty leaves the stage, and the alternatives take a precise shape: quantities of two goods.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
