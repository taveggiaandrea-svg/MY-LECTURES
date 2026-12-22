/* Microeconomia, lezione 1, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,tw,once,onceC,press,pressC,play,capOn,tapC,sld,sldC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;

V.lesson({n:1,title:'What does it mean to “prefer”?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(1,'What does it mean to “prefer”?','Preferences and utility: how a model describes a person’s attitude towards a set of alternatives.','Lesson one. What does it mean to prefer?');
V.scene(V.pg('hero',{id:'hero',w:620,
  beats:[
    B('Here are three alternatives: a, b and c. Think of three holiday packages, or three flats. You only have to compare them two at a time.'),
    B('With these answers, a beats b, b beats c, and c beats a. So which one is the best of the three? There is none.'),
    B('Change a single answer: between a and c, ^now you prefer a. The three answers fit together, and the order is a, then b, then c.',tapC('.pair:nth-child(2) button:nth-child(1)',c0)),
    B('Comparing two things is easy. Staying consistent across all the comparisons is not. This lesson says precisely what consistent means, and when a list of comparisons can be summed up with numbers.')
  ]}));

V.section('A questionnaire, not a feeling');
V.scene({id:'rational',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','Rational, in a narrow sense'],['big','A choice is rational if it is the best<br><em>according to the preferences of whoever chooses</em>.'],['p','Which preferences those are is their own business. Economics does not judge tastes.']]},
  beats:[
    B('The first half of the course studies a single person who decides. We assume they do it rationally, but here the word has a narrower meaning than in everyday life.',A('line',0,0,.6)),
    B('A choice is rational if it is the best according to the preferences of whoever chooses. ^Which preferences those are is their own business: economics does not judge tastes.',all(A('line',1,0,.7),A('line',2,c0,.7)))
  ]});
V.scene({id:'order',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','Order, not intensity'],['big','“I prefer a to b”: <em>yes</em>.'],['big','“I love a and I hate b”: <span class="rd">no</span>.']]},
  beats:[
    B('Preferences are a mental attitude, and they exist even without a choice. You can prefer one painting to another in a museum you will never visit.',A('line',0,0,.6)),
    B('In everyday life we say “I prefer a to b”, ^but also “I love a and I hate b”. The model keeps only the first kind of sentence. What counts is the order, not the intensity.',all(A('line',1,0,.6),A('line',2,c0,.6)))
  ]});
V.scene({id:'relation',fig:'formula',w:900,scale:1,opts:{head:'Three answers, one relation',size:40,
    tex:R`\begin{gathered}⟦1|x \pf y⟧\\[1.1em]⟦2|x \ind y \;\;\text{if}\;\; x \pf y \;\text{and}\; y \pf x⟧\\[.6em]⟦3|x \spf y \;\;\text{if}\;\; x \pf y \;\text{but not}\; y \pf x⟧\end{gathered}`,
    notes:['for each pair: <b>I prefer x</b> · <b>I prefer y</b> · <b>they are equally good</b>','read: “x is <b>at least as desirable as</b> y”','<b>indifference</b>: both answers are yes','<b>strict preference</b>: only the first one is']},
  beats:[
    B('Think of preferences as the answers to a questionnaire. For each pair, x and y, it asks which of three sentences describes you best: I prefer x, I prefer y, or for me they are equally good.',A('note',0,.1,.7)),
    B('The three answers can be coded with one relation. ^We write this symbol between x and y, and read it: x is at least as desirable as y.',all(A('piece',1,c0,.6),A('note',1,c0,.6))),
    B('The other two relations follow from it. ^Indifference: x is at least as good as y, and y is at least as good as x. ^Strict preference: x is at least as good as y, but not the other way round.',all(A('piece',2,c0,.6),A('note',2,c0,.6),A('piece',3,c1,.6),A('note',3,c1,.6)))
  ]});

V.section('Two rules to call it a preference');
V.scene({id:'rules',fig:'formula',w:920,scale:1,opts:{head:'What we ask of a preference',size:34,
    tex:R`\begin{gathered}⟦1|\textbf{Completeness:}\;\; x \pf y \;\text{ or }\; y \pf x \;\text{ (or both)}⟧\\[1.2em]⟦2|\textbf{Transitivity:}\;\; x \pf y \;\text{ and }\; y \pf z \;\Rightarrow\; x \pf z⟧\end{gathered}`,
    notes:['the person answers every question, even when x and y are the same alternative','the answers have to fit together']},
  beats:[
    B('Not every relation deserves the name preference. We ask for two things. ^First, completeness: the person answers every question. For any x and y, x is at least as good as y, or the other way round, or both.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('Second, transitivity. ^If x is at least as good as y, and y is at least as good as z, then x must be at least as good as z. The answers have to fit together.',all(A('piece',2,c0,.6),A('note',1,c0,.6))),
    B('A relation that is complete and transitive is called a preference relation.')
  ]});
V.scene(V.pg('relgrid',{id:'relgrid',w:600,
  beats:[
    B('Here a relation is written as a table of yeses and noes. Each cell answers one question: is the alternative of the row at least as good as the one of the column?'),
    B('In this example nobody has answered on a and c, in either direction. The relation is not complete. Transitivity, on the other hand, holds.'),
    B('Load the second example. ^Now every pair has a yes. But a is at least as good as b, b at least as good as c, and a is not at least as good as c. Transitivity fails.',{run:pressC('goes round',c0),min:8}),
    B('The third example passes both tests. ^It is a preference: a is strictly better than b, and b is indifferent to c.',{run:pressC('preference',c0),min:6}),
    B('The two rules are independent: you can break one without touching the other.')
  ]}));
V.scene({id:'equiv',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','Indifference'],['big','Reflexive, symmetric and transitive:<br>an <em>equivalence relation</em>.'],['p','It splits the alternatives into separate groups, the indifference sets.']]},
  beats:[
    B('One consequence of transitivity: indifference and strict preference are transitive too.',A('line',0,0,.6)),
    B('Indifference is also reflexive and symmetric. ^A relation with these three properties is an equivalence relation, and it always splits the set into separate groups. Inside a group everything is equally desirable.',all(A('line',1,0,.7),A('line',2,c0,.7)))
  ]});

V.section('Where could preferences come from?');
V.scene({id:'work',fig:'cards',w:940,opts:{cols:3,head:'Three procedures that always give a preference',headOn:true,items:[
    {k:'One',h:'A value function',d:'a number '+K(R`\vv(x)`)+' for each alternative; '+K('x')+' is at least as good as '+K('y')+' when '+K(R`\vv(x) \ge \vv(y)`),c:C.yellow},
    {k:'Two',h:'Distance from an ideal',d:'the closer, the better: the same as the value '+K(R`\vv(x) = -d(x)`),c:C.blue},
    {k:'Three',h:'Lexicographic',d:'a first criterion decides; a second one only breaks the ties',c:C.teal}]},
  init:()=>[0,1,2].forEach(i=>V.api.card(0,i)),
  beats:[
    B('In the models, preferences are given. But we can imagine how a person forms them, and ask whether the procedure always produces a preference relation. Three procedures do.'),
    B('A value function: ^each alternative gets a number, and higher is better. It is complete because two numbers can always be compared, and transitive because greater or equal is.',A('card',0,c0,.7)),
    B('Distance from an ideal: ^the closer to it, the better. It is the same thing, with minus the distance as the value.',A('card',1,c0,.7)),
    B('Lexicographic preferences: ^a first criterion decides, and a second one breaks the ties. For a computer, first the memory, and with equal memory, the screen resolution.',A('card',2,c0,.7))
  ]});
V.scene(V.pg('cond',{id:'cond',w:620,
  beats:[
    B('Now the person has three criteria in mind, each one an ordering of a, b and c with no ties, and has to combine them. Two natural rules: unanimity, or majority.'),
    B('With these three criteria, a majority puts a above b, b above c, and c above a. The relation is complete, but it goes round in a circle. This is the [Condorcet|Condor-say] paradox.'),
    B('Switch to unanimity. ^No pair is ranked the same way by all three criteria, so no question gets an answer. Transitive, but not complete.',{run:pressC('unanimity',c0),min:7}),
    B('The two rules fail in opposite ways. Unanimity is always transitive, but may be incomplete. Majority is always complete, but may not be transitive.')
  ]}));

V.section('Are we really transitive?');
V.scene(V.pg(3,{id:'survey',w:620,
  beats:[
    B('Transitivity looks obvious, and people caught breaking it usually correct themselves. Yet it is easy to build a situation in which almost everyone breaks it.'),
    B('The authors of the book put a long and tiring questionnaire online: thirty-six comparisons between nine holiday packages. Out of about thirteen hundred people, only fifteen percent made no violation at all.'),
    B('The most telling case uses two descriptions of the same weekend in Paris, with the features listed in a different order. Almost everyone is indifferent between them. Yet a quarter of the participants compare a third package differently, depending on which description they have in front of them.'),
    B('The consistent answers often follow a simple rule: look at one feature only, or give priority to one and use another to break the ties. Simple rules are easier to apply consistently.')
  ]}));

V.section('From comparisons to numbers');
V.scene({id:'rep',fig:'formula',w:900,scale:1,opts:{head:'A utility function represents the preference',size:44,
    tex:R`⟦1|x \pf y⟧⟦2|\quad\Longleftrightarrow\quad⟧⟦3|\uu(x) \ge \uu(y)⟧`,
    notes:['100 alternatives: <b>4,950</b> pairs to compare','for example, '+K(R`a \spf b \ind c \spf d`)+': &nbsp;'+K(R`\uu = 5,\ -1,\ -1,\ -17`)]},
  beats:[
    B('A preference is a bulky object. With a hundred alternatives there are [4,950|four thousand nine hundred and fifty] pairs to compare. It would be handier to give each alternative a number: the higher, the better.',A('note',0,.2,.7)),
    B('A function u represents the preference ^if x is at least as good as y exactly when u of x is at least u of y. Such a function is a utility function.',all(A('piece',1,c0,.5),A('piece',2,c0,.6),A('piece',3,c0,.7))),
    B('Careful with the direction of the sentence. We are not saying that the person computes numbers, only that their preferences can be described by numbers.'),
    B('An example. ^If a is better than b, b is indifferent to c, and c is better than d, then five, minus one, minus one and minus seventeen do the job. The values themselves do not matter: only who is above whom.',A('note',1,c0,.7))
  ]});
V.scene(V.pg('build',{id:'build',w:700,css:'#V #build{display:grid!important;grid-template-columns:auto auto;gap:20px 56px;align-items:center;justify-items:center}',
  beats:[
    B('Can it always be done? With finitely many alternatives, yes. And the proof is a recipe.'),
    B('Take the alternatives that are worst of all, the minimal ones, and give them utility one. Remove them. Among those left, take the minimal ones again, and give them two. Go on until nothing is left.'),
    B('Here d is the worst, so it gets one. Then b and c, which are indifferent, get two. Then a gets three. Each step is a set of indifferent alternatives.'),
    B('Change one answer: ^now b is strictly better than c. The staircase gains a step, and a climbs to four.',{run:tapC('.pair:nth-child(4) button:nth-child(1)',c0),min:6})
  ]}));
V.scene(V.pg('cinemaLeg',{id:'cinema',w:600,capH:56,init:()=>V.seek(0),
  beats:[
    B('A cinema. The rows are numbered from the screen, the columns from left to right. A viewer has lexicographic preferences: first of all, she wants to sit as far back as possible. Within a row, as far left as possible, next to the exit.'),
    B('Now the recipe goes to work. ^At each step it removes the worst seat left, and gives it the number of the step.',{run:play(0,7,.35,1,true),min:8}),
    B('The first seat to go is in the front row, last column. ^The last one is in the back row, column one: her favourite seat.',{run:play(7,20,.05,.95,true),min:9}),
    B('With r the row and c the column, in this ten by ten room the result is u equals ten r, minus c, plus one. In the book’s room, forty rows by fifty columns, the same recipe gives fifty r minus c plus one.',capOn(K(R`\uu(x) = 10\,r(x) - c(x) + 1`)))
  ]}));

V.section('When numbers are not enough');
V.scene(V.pg('sqLeg',{id:'square',w:560,
  beats:[
    B('Many preferences on infinite sets have a utility too. On the non-negative numbers, more is better is represented by u of x equals x. But not all of them have one.'),
    B('Take the points of the unit square, with lexicographic preferences: the first coordinate rules, and the second one breaks ties. In blue, the points preferred to z: everything to its right, plus the vertical segment above it.'),
    B('Move z ^upwards: nothing changes on its left. ^Now a tiny step to the right. However small, it beats any jump upwards.',{run:all(sldC('#z2',.4,.85,c0,1.6),sldC('#z1',.45,.5,c1,1)),min:8}),
    B('There is a wall like this one for every value of the first coordinate. There are too many walls to line them all up on the line of numbers, so no utility function can represent these preferences.')
  ]}));

V.section('How many utilities work?');
V.scene(V.pg('fbtns',{id:'transform',w:660,
  beats:[
    B('If a function u represents a preference, many others do too. Take the example with five, minus one, minus one and minus seventeen, and apply a function f to the values.'),
    B('With f of u equal to three u minus seven, the lines do not cross: the order stays the same.'),
    B('The cube, ^or e to the u over five: ^still increasing, still the same order.',{run:all(pressC(1,c0),pressC(2,c1)),min:6}),
    B('Minus u is decreasing, ^and the order flips. U squared is not increasing on the negative numbers: ^minus seventeen squared overtakes five.',{run:all(pressC(3,c0),pressC(4,c1)),min:8}),
    B('So any increasing transformation of a utility represents the same preferences. A utility is a label of order, not a measure.')
  ]}));
V.scene(V.pg('mohs',{id:'mohs',w:680,
  beats:[
    B('Geologists have used a scale like this for two centuries: the [Mohs|Moze] scale of mineral hardness. A mineral gets a higher number than another if it scratches it. Nothing else.'),
    B('Diamond is ten and talc is one, but diamond is not ten times harder than talc, and the step from nine to ten is not as big as the step from one to two. The numbers only tell the order.')
  ]}));
V.scene({id:'ordinal',fig:'formula',w:900,scale:1,opts:{head:'Not even differences mean anything',size:36,
    tex:R`\begin{gathered}⟦1|\uu(1)-\uu(0)=1 \;\;>\;\; \uu(\tfrac32)-\uu(1)=\tfrac12⟧\\[1em]⟦2|\text{with } f(t)=t^3:\quad 1 \;\;<\;\; \tfrac{27}{8}-1=\tfrac{19}{8}⟧\end{gathered}`,
    notes:['“Nature has placed mankind under the governance of two sovereign masters, <b>pain</b> and <b>pleasure</b>.” Jeremy Bentham, 1789','an increasing transformation, the same preferences, the opposite comparison']},
  beats:[
    B('For Jeremy Bentham, in seventeen eighty-nine, utility was an objective measure of pleasure and pain. Economists today read it as ordinal: not even the differences in utility mean anything.',A('note',0,.1,.7)),
    B('With u of x equal to x, ^the step from zero to one is bigger than the step from one to one and a half.',A('piece',1,c0,.7)),
    B('Apply the cube, which is increasing. ^Now the second step is bigger. The comparison has flipped, and the preferences have not changed.',all(A('piece',2,c0,.7),A('note',1,c0,.7)))
  ]});

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','A preference is a <em>consistent list of comparisons</em>.'],['p','A utility is just a handy way to write it with numbers.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^a preference is a consistent list of comparisons, ^and a utility is just a handy way to write it with numbers.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 2'],['big','From what a person thinks<br>to what a person does.']]},
  beats:[
    B('So far we have described what a person thinks of the alternatives. Next time we look at what they do, and at when the two descriptions can be linked.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
