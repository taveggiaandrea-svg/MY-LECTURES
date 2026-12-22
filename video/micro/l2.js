/* Microeconomia, lezione 2, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,tw,once,onceC,press,pressC,capOn,tapC,sld,sldC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;

V.lesson({n:2,title:'What makes a choice rational?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(2,'What makes a choice rational?','Choice: how to describe what a person does, and when it can be read as the search for the best.','Lesson two. What makes a choice rational?');
V.scene({id:'recap',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','Last time'],['big','A preference: <em>complete</em> and <em>transitive</em>.'],['p','On a finite set it can always be summed up by a utility function, unique up to increasing transformations.'],['mid','Today: from what a person thinks<br>to what a person <em>does</em>.']]},
  beats:[
    B('In the last lesson we described a mental attitude. ^A preference relation is complete and transitive, ^and on a finite set it can always be summed up by a utility function.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6))),
    B('Now we change the object. ^We leave the person’s head, and look at what they do.',A('line',3,c0,.7))
  ]});

V.section('Describing behaviour');
V.scene({id:'choicefn',fig:'formula',w:900,scale:1,opts:{head:'A choice function',size:40,
    tex:R`\begin{gathered}⟦1|\text{a choice problem: a non-empty set } \sA \subseteq \sX⟧\\[1em]⟦2|\cf(\sA) \in \sA⟧\end{gathered}`,
    notes:['a job seeker: what she would take from <b>any</b> set of offers, not only from all of them','one alternative chosen from each problem']},
  beats:[
    B('Think of a woman looking for a job. Describing her behaviour does not mean saying only which job she would take if all of them were available. It means saying what she would choose from any set of offers.',A('note',0,.1,.7)),
    B('A choice problem is a non-empty subset A of the alternatives. ^A choice function c picks one element from each problem.',all(A('piece',1,0,.5),A('piece',2,c0,.6),A('note',1,c0,.6))),
    B('Careful with the letter c. In pink, it is the choice function. In white, it stays the alternative c.')
  ]});
V.scene({id:'rationality',fig:'formula',w:900,scale:1,opts:{head:'The rationality hypothesis',size:42,
    tex:R`⟦1|\cf(\sA) \;=\; ⟧⟦2|\arg\max\,\{\, \uu(x) : x \in \sA \,\}⟧`,
    notes:['the person has a preference, knows what is available, and chooses the best','we never see the preference: we only see the choices']},
  beats:[
    B('So far, preferences have not appeared. The usual link in economics is the rationality hypothesis. ^The person has a preference relation, knows which alternatives are available, and picks the best one among them.',all(A('note',0,c0,.6),A('piece',1,c0,.5),A('piece',2,c0,.7))),
    B('If the preference has a utility u, the person behaves as if they maximized u over the set A.'),
    B('Rational says nothing about what the preferences are. Someone who always picks the most painful option is rational in this sense. ^And from the outside we never see the preference. We only see the choices.',A('note',1,c0,.7))
  ]});

V.section('“As if”');
V.scene({id:'asif',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Milton Friedman, 1953'],['q','A billiards champion plays <em>as if</em> he knew the complicated formulas of the trajectories, and computed them in a flash.'],['p','Not because he does, but because, if he did not reach the same result somehow, he would not be a champion.']]},
  beats:[
    B('Almost nobody consciously maximizes a preference relation. The standard justification is more modest: behaviour can often be described as if they did.',A('line',0,0,.6)),
    B('The classic image is from the economist Milton Friedman. ^To predict the shots of a billiards champion, it works very well to assume he knows the formulas of the trajectories and computes them in a flash. ^Not because he does, but because otherwise he would not be a champion.',all(A('line',1,c0,.7),A('line',2,c1,.7)))
  ]});
V.scene({id:'ratdef',fig:'formula',w:900,scale:1,opts:{head:'Rationalizable',size:36,
    tex:R`\begin{gathered}⟦1|\text{there is a preference } \pf \text{ such that, for every } \sA,⟧\\[.7em]⟦2|\cf(\sA) \text{ is \textbf{the} best alternative in } \sA⟧\end{gathered}`,
    notes:['“the best” means <b>the only</b> best: otherwise total indifference would rationalize anything']},
  beats:[
    B('A choice function is rationalizable ^if there is a preference relation such that, for every problem A, the chosen alternative is the best one in A.',all(A('piece',1,c0,.6),A('piece',2,c0,.7))),
    B('The best means the only best. ^If one of the best were enough, the preference in which everything is indifferent would rationalize any choice function, and the definition would say nothing.',A('note',0,c0,.7))
  ]});
V.scene(V.pg('choice',{id:'choice',w:620,
  beats:[
    B('With three alternatives there are four problems with at least two elements. Each row is one of them, and the highlighted alternative is what the person chooses from it.'),
    B('This first example is rationalizable: it behaves as if it maximized a, then b, then c.'),
    B('The second example. ^From all three, the person picks a. From a and b, she picks b, although a is still there. A winner, beaten as soon as some of the others leave.',{run:pressC('second',c0),min:7}),
    B('The third example. ^From the pairs come a against b, b against c, and c against a: the same circle as in lesson one, now seen from the side of behaviour.',{run:pressC('third',c0),min:7}),
    B('With three alternatives there are twenty-four choice functions. Only six are rationalizable: one for each way of ordering a, b and c.')
  ]}));

V.section('Three procedures that escape');
V.scene(V.pg('median',{id:'median',w:640,
  beats:[
    B('Here the alternatives are ordered from left to right, like candidates on a political axis. The person always picks the one in the middle of those available.'),
    B('From all five, she picks a three. ^Now only a three, a four and a five are available. She picks a four, although a three is still there.',{run:pressC('only',c0),min:7}),
    B('No preference can rationalize this: it would need a three above a four, and a four above a three. Yet there is a criterion: I like to be in the middle. It is a preference over positions, not over alternatives.')
  ]}));
V.scene({id:'steak',fig:'cards',w:900,opts:{cols:2,head:'Luce and Raiffa’s restaurant',headOn:true,items:[
    {k:'The first menu',h:'Salmon, $2.50 · Steak, $4',d:'in a place he does not know, he orders <b>the salmon</b>',c:C.teal},
    {k:'The waiter comes back',h:'+ snails and frog legs, $4.50',d:'he hates both, but now he says: <b>then I’ll have the steak</b>',c:C.pink}]},
  beats:[
    B('A story from Luce and Raiffa, two decision theorists. A customer walks into a restaurant in a town he does not know. ^The waiter offers salmon or steak. He would take the steak in a first-class restaurant, but here, not knowing where he is, he orders the salmon.',A('card',0,c0,.7)),
    B('Soon the waiter comes back: there are also snails and frog legs. The customer hates both, ^and yet he answers: then I’ll have the steak.',A('card',1,c0,.7)),
    B('The reasonable explanation: the steak is not the same dish in the two cases. Snails and frog legs on the menu signal a good kitchen. Behind a choice function there is a hidden assumption: an alternative is the same thing in every set in which it appears.')
  ]});
V.scene({id:'party',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','The party'],['mid','Invited by A and B<sub>1</sub>: she goes to B<sub>1</sub>.'],['mid','Invited by A, B<sub>1</sub> and B<sub>2</sub>: she goes to <em>A</em>.'],['p','B<sub>1</sub> and B<sub>2</sub> are both good friends of hers, but there is tension between them.']]},
  beats:[
    B('One more. A, B one and B two each throw a party, and you can only go to one. ^Invited by A and B one, she goes to B one.',all(A('line',0,0,.5),A('line',1,c0,.6))),
    B('Invited by all three, she goes to A, ^so as not to offend either of her two friends, who do not get along. Again, what choosing B one means depends on who else has invited her.',all(A('line',2,0,.5),A('line',3,c0,.6)))
  ]});

V.section('The test: property α');
V.scene({id:'alpha',fig:'formula',w:900,scale:1,opts:{head:'Property <span style="text-transform:none">α</span>',size:40,
    tex:R`⟦1|\sB \subset \sA \;\text{ and }\; \cf(\sA) \in \sB⟧⟦2|\quad\Longrightarrow\quad⟧⟦3|\cf(\sB) = \cf(\sA)⟧`,
    notes:['removing alternatives that were not chosen must not change the choice','also called <b>independence of irrelevant alternatives</b>']},
  beats:[
    B('The three examples fail in the same way. Something is chosen from a large set. Then the set shrinks, the chosen thing is still available, and the choice changes.'),
    B('Property alpha forbids exactly this. ^If B is a part of A, and the choice from A is still in B, ^then the choice from B must be the same.',all(A('piece',1,c0,.6),A('piece',2,c1,.4),A('piece',3,c1,.6))),
    B('Whoever wins a tournament still wins when playing against only some of the same opponents. ^Removing alternatives that were not chosen must not change the choice. That is why it is also called independence of irrelevant alternatives.',all(A('note',0,c0,.6),tw(v=>V.api.note(v,1),0,1,.8,.95)))
  ]});
V.scene({id:'theorem',fig:'cards',w:900,opts:{cols:2,head:'What property α is worth',headOn:true,items:[
    {k:'Always',h:'Rationalizable ⇒ property α',d:'if '+K(R`\cf(\sA)`)+' is at least as good as everything in '+K(R`\sA`)+', it is also at least as good as everything in a part of it',c:C.blue},
    {k:'With finitely many alternatives',h:'Property α ⇒ rationalizable',d:'a recipe: '+K(R`a_1 = \cf(\sX)`)+', remove it, '+K('a_2')+' is the choice from what is left, and so on. The order '+K(R`a_1 \spf a_2 \spf \dots`)+' rationalizes '+K(R`\cf`),c:C.yellow}]},
  beats:[
    B('This property is exactly what separates the rationalizable choice functions from the others. ^Every rationalizable function satisfies it: if the choice is at least as good as everything in A, it is also at least as good as everything in a part of A.',A('card',0,c0,.7)),
    B('And with finitely many alternatives, every function that satisfies it is rationalizable. ^The proof is again a recipe, this time from the top. Call a one the choice from the whole set. Remove it, and call a two the choice from what is left. Then a three, and so on. The order a one, a two, a three rationalizes the function.',A('card',1,c0,.7))
  ]});

V.section('Satisficing');
V.scene(V.pg('satLeg',{id:'satisfice',w:660,
  beats:[
    B('An employer has to hire. She interviews the candidates in alphabetical order, and stops at the first one who is good enough. If nobody is, she takes the last one.'),
    B('The height of each bar is a candidate’s value. With an aspiration level of zero, she hires c, although d is worth more.'),
    B('Raise the aspiration to two. ^Now c is no longer good enough, and the first candidate to reach it is d.',{run:sldC('aspiration',0,2,c0,1.2),min:7}),
    B('It does not look like maximization. Yet every choice function of this kind, called satisficing, is rationalizable. The preference behind it puts the satisfactory alternatives on top, in the order of examination, and the unsatisfactory ones below, in reverse order. The figure writes it out.'),
    B('Rationalizable does not mean that the person really maximizes something. It means that an observer cannot tell her apart from someone who does.')
  ]}));

V.section('The money pump');
V.scene(V.pg('pump',{id:'pump',w:640,
  beats:[
    B('An argument often used to defend rationality: whoever is not rationalizable can be squeezed. Take someone who picks a from a and b, b from b and c, and c from a and c.'),
    B('Whatever she holds, there is another object she is willing to pay something for, say one dollar, in order to swap. She starts with a, and after three swaps she holds a again, with three dollars less. And the round can be repeated forever.'),
    B('The trick works with any choice function that violates property alpha. The argument only holds if the victim does not notice being exploited. How convincing that is, the book leaves to you.')
  ]}));

V.section('What people actually do');
V.scene(V.pg(4,{id:'attention',w:640,
  beats:[
    B('A lot of research shows that human behaviour is sometimes not rational in this sense. Three classic experiments, with answers collected online by the authors from students all over the world.'),
    B('Camera A has an average rating of nine point one and six megapixels. Camera B has eight point three and nine megapixels. Between the two, choices split almost evenly.'),
    B('Another group also sees camera C, worse than B on both counts. Almost nobody picks C, but its presence moves many choices from A to B: for some participants, a violation of property alpha.')
  ]}));
V.scene(V.pg(5,{id:'framing',w:760,opts:{k:5,whole:true},css:'#V .stage.vpage{gap:18px}#V .stage.vpage table{font-size:15px}',
  beats:[
    B('The second experiment: you have to spin one of two roulette wheels. Each colour has a probability and a prize in dollars.'),
    B('C is roulette A with the yellow split into two colours, and D is roulette B with the red split into two. Colour by colour, D is never worse than C, and ninety-three percent choose it. Between A and B, the split is almost even.'),
    B('But A and C are the same roulette, and so are B and D. About half of the participants answer the same problem differently, depending on how it is written.')
  ]}));
V.scene(V.pg(6,{id:'accounting',w:640,
  beats:[
    B('The third: you bought a forty-dollar ticket for a show, and at the theatre you find out you lost it. Do you buy another? In a second version, you lose forty dollars in cash just before buying the ticket.'),
    B('The options are the same in both cases: eighty dollars less and the show, or forty less and no show. Yet fewer people buy the ticket in the first case: many charge eighty dollars to the show.'),
    B('These last two experiments hit an assumption even more basic than property alpha: that the choice depends on the set of alternatives, and not on how it is described.')
  ]}));

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','Preferences cannot be seen. <em>Choices can.</em>'],['p','Property α says when, from the choices, we can go back to a preference.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^preferences cannot be seen, choices can. ^And property alpha says when, from the choices, we can go back to a preference.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 3'],['big','When the outcome is uncertain,<br>an alternative becomes a lottery.']]},
  beats:[
    B('So far, every alternative was a sure outcome. In the next lesson, an alternative becomes a lottery.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
