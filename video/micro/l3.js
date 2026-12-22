/* Microeconomia, lezione 3, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,tw,once,onceC,press,pressC,capOn,tapC,sld,sldC,dragPath}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;
/* triangolo delle lotterie della pagina (viewBox 420×372): vertici a in alto, b in basso a sinistra, c in basso a destra */
const P=(a,b,c)=>[a*210+b*44+c*376,a*34+b*322+c*322];

V.lesson({n:3,title:'How do you choose when the outcome is uncertain?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(3,'How do you choose when the outcome is uncertain?','Preferences under uncertainty: lotteries, continuity, independence and expected utility.','Lesson three. How do you choose when the outcome is uncertain?');
V.scene(V.pg('allaisQ',{id:'allaisq',w:640,
  beats:[
    B('Before we start, two questions. Answer on instinct: there is no right answer, and we will come back to them at the end.'),
    B('First: four thousand dollars with probability zero point two, or three thousand with probability zero point two five? Second: four thousand with probability zero point eight, or three thousand for sure? Keep your answers in mind.',{min:12})
  ]}));
V.scene({id:'lotteries',fig:'text',w:860,scale:1,opts:{gap:20,lines:[['kick','Alternatives with an uncertain outcome'],['mid','A ticket that wins a car with probability 0.001.'],['mid','A holiday: grey sky with probability 0.3, sun with 0.7.'],['mid','A share, a degree, a dish in a restaurant you have never tried.']]},
  beats:[
    B('In the first two lessons the alternatives were anything at all. Here we study a special case of the same model: alternatives whose outcome is random. ^A ticket that wins a car with probability one in a thousand. ^A holiday with a grey sky with probability zero point three, and sun otherwise.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6))),
    B('But also a share on the stock market, a degree, a dish in a restaurant you have never tried. ^We call them lotteries. Of all the ways of having preferences over lotteries, which ones are reasonable, and what do they look like?',A('line',3,0,.6))
  ]});

V.section('Lotteries');
V.scene({id:'lotdef',fig:'formula',w:900,scale:1,opts:{head:'A lottery',size:40,
    tex:R`⟦1|\alf_1 \cdot z_1 \,\oplus\, \alf_2 \cdot z_2 \,\oplus \cdots \oplus\, \alf_K \cdot z_K⟧`,
    notes:['prize '+K('z_k')+' with probability '+K(R`\alf_k`)+'; the probabilities add up to 1','a sure prize, '+K('[z]')+', is a <b>degenerate</b> lottery']},
  beats:[
    B('We start from a set of prizes. A lottery says with what probability each prize is won. ^We write it like this: prize z one with probability alpha one, prize z two with probability alpha two, and so on.',all(A('piece',1,c0,.7),A('note',0,c0,.7))),
    B('A lottery that gives the prize z for sure is written z in square brackets. Nothing about it is random: it is called degenerate.',A('note',1,.1,.6))
  ]});
V.scene(V.pg('simOne',{id:'simplex',w:560,
  beats:[
    B('With three prizes, a lottery is a point of a triangle. The corners are the three sure prizes, and the closer a point is to a corner, the more likely that prize.'),
    B('Move the lottery p ^towards a. The probability of a grows. ^Now onto the bottom side: there, the prize of the opposite corner, a, has probability zero.',{run:all(dragPath(0,[P(.5,.2,.3),P(.85,.05,.1)],.12,.4),dragPath(0,[P(.85,.05,.1),P(.4,.3,.3),P(0,.45,.55)],.55,.92)),min:10}),
    B('This is the picture we will use for the whole lesson. From the point of view of lesson one nothing has changed: the alternatives are now the lotteries, and we look for preference relations over them.')
  ]}));
V.scene(V.pg('three3',{id:'three',w:680,
  beats:[
    B('Comparing lotteries is not trivial. Which of these three would you take? Each bar has length one, and the width of each piece is the probability of the prize written inside.'),
    B('The third has the highest expected value, but also the most possible outcomes. The second has more than a one in four chance of giving nothing.')
  ]}));

V.section('Three ways of comparing lotteries');
V.scene({id:'people',fig:'cards',w:940,opts:{cols:3,head:'Three people with very different ideas',headOn:true,items:[
    {k:'The pessimist',h:'The worst prize',d:'she judges a lottery by the worst prize it can give',c:C.red},
    {k:'Good and bad',h:'The chance of a good prize',d:'the prizes are good or bad; she only looks at '+K(R`G(\Lp)`)+', the probability of a good one',c:C.green},
    {k:'Fewer outcomes',h:'The size of the support',d:'she only wants to prepare for as few outcomes as possible',c:C.purple}]},
  beats:[
    B('Here are three people. ^The pessimist has a strict ranking of the prizes, and judges each lottery by the worst prize that can come out.',A('card',0,c0,.7)),
    B('The second splits the prizes into good and bad, ^and only looks at the total probability of getting a good one.',A('card',1,c0,.7)),
    B('The third does not care which prize comes out. ^She just wants to prepare for as few possibilities as she can: she prefers the lottery with fewer possible prizes.',A('card',2,c0,.7))
  ]});
V.scene(V.pg('simRules',{id:'rules',w:940,init:V.sideM,
  beats:[
    B('In the triangle the prizes are ranked: a above b, and b above c. The good prizes are a and b. The table says how each person compares the two lotteries p and q.'),
    B('Move q ^towards c. The pessimist now sees c as the worst prize of q, and prefers p. The good and bad person sees fewer good prizes in q, and agrees.',{run:dragPath(0,[P(0,1,0),P(.1,.5,.4)],.12,.5),min:9}),
    B('The verdicts can also go in opposite directions. With prizes of one hundred, ten and one dollars, where only one hundred is good, the pessimist and the good and bad person rank the same two lotteries the opposite way.')
  ]}));

V.section('First property: continuity');
V.scene({id:'contdef',fig:'formula',w:900,scale:1,opts:{head:'Continuity',size:36,
    tex:R`\begin{gathered}⟦1|[a] \spf [b] \spf [c]⟧⟦2|\;\;\Longrightarrow⟧\\[.9em]⟦3|[b] \;\ind\; \alf \cdot a \oplus (1-\alf)\cdot c \;\;\text{ for some } 0<\alf<1⟧\end{gathered}`,
    notes:['small changes in the probabilities do not suddenly flip the order between two lotteries']},
  beats:[
    B('Take three prizes, with a better than b and b better than c, and mix the best and the worst. With all the weight on a, the mixture is better than b. With all the weight on c, it is worse.',A('piece',1,0,.5)),
    B('Moving the weight smoothly from one extreme to the other, somewhere we should meet a point of indifference. ^That is continuity.',all(A('piece',2,c0,.5),A('piece',3,c0,.7))),
    B('Said another way: small changes in the probabilities do not suddenly flip the order between two lotteries.',A('note',0,.1,.6))
  ]});
V.scene(V.pg('cont3',{id:'cont',w:640,
  beats:[
    B('The segment holds all the mixtures of a and c: c alone at the left end, a alone at the right. The point is the mixture with weight alpha on a, compared with b for sure.'),
    B('For this person, with low weights ^the mixture is worse than b. ^With high weights it is better.',{run:all(sldC('#cont3 input',.6,.2,c0,1.2),sldC('#cont3 input',.2,.9,c1,1.6)),min:9}),
    B('And at zero point six ^she is exactly indifferent: that is the point continuity promises.',{run:sldC('#cont3 input',.9,.6,c0,1.2),min:6}),
    B('Now the pessimist. ^As long as c can come out, even with a tiny probability, for her the mixture is worth as much as c. ^She jumps from worse to better without ever passing through indifference: she is not continuous.',{run:all(pressC('pessimist',c0),sldC('#cont3 input',.6,.99,c1,1.6)),min:11})
  ]}));

V.section('Second property: independence');
V.scene(V.pg('comp3',{id:'compound',w:620,
  beats:[
    B('To state the second property we need one more idea: uncertainty in two stages. First we draw which lottery to play, then we play it. The overall result is again a lottery over the prizes.'),
    B('Here the prizes are a win, a draw and a loss. The third bar is the compound lottery: alpha times p, plus one minus alpha times q. ^Each probability is the weighted average of the two.',{run:sldC('weight',.5,.2,c0,2),min:8})
  ]}));
V.scene({id:'indep',fig:'formula',w:900,scale:1,opts:{head:'Independence',size:36,
    tex:R`\begin{gathered}⟦1|\Lp \pf \Lq⟧⟦2|\quad\Longleftrightarrow⟧\\[.9em]⟦3|\alf \cdot \Lp \oplus (1-\alf)\cdot r \;\;\pf\;\; \alf \cdot \Lq \oplus (1-\alf)\cdot r⟧\end{gathered}`,
    notes:['heads you play '+K(R`\Lp`)+' or '+K(R`\Lq`)+'; tails you play '+K('r')+' either way','you get '+K('r')+' <b>instead of</b> the other lottery, not together with it']},
  beats:[
    B('Now the property. If we mix two lotteries with the same third one, ^the order between the two mixtures should not depend on which third lottery we used.',all(A('piece',1,c0,.5),A('piece',2,c0,.5),A('piece',3,c0,.7))),
    B('Think of a coin. ^Heads, you play p in one case and q in the other. Tails, you play r in both. With tails the two mixtures are identical, so only the comparison between p and q should decide.',A('note',0,c0,.6)),
    B('Why should r be irrelevant? ^Because you do not consume it together with p: you get it instead of p. With baskets of goods it is different: how much you like sugar depends on how much coffee you have. Here one outcome excludes the other.',A('note',1,c0,.6))
  ]});
V.scene({id:'who',fig:'cards',w:940,opts:{cols:3,head:'Who respects independence?',headOn:true,items:[
    {k:'The pessimist',h:'No',d:K(R`0.6 \cdot a \oplus 0.4 \cdot b`)+' against '+K('[b]')+': independence wants the first strictly better, but for her the worst prize is '+K('b')+' in both',c:C.red},
    {k:'Fewer outcomes',h:'No',d:'for her '+K(R`[a] \ind [b]`)+', yet a fifty-fifty mix of '+K('a')+' and '+K('b')+' is worse than '+K('[b]'),c:C.purple},
    {k:'Good and bad',h:'Yes',d:'replacing one prize changes '+K('G')+' in proportion: the two comparisons always have the same sign',c:C.green}]},
  beats:[
    B('Who among our three people respects it? ^Not the pessimist: give her a with probability zero point six and b otherwise, against b for sure. Independence wants the first one strictly better. For her they are the same: the worst prize is b in both.',A('card',0,c0,.7)),
    B('Not the person who wants fewer outcomes: ^for her, a and b for sure are equally good, yet a fifty-fifty mix of the two is worse than b for sure.',A('card',1,c0,.7)),
    B('The good and bad person does. ^Replacing one prize changes her probability of a good prize in proportion, so the two comparisons always agree.',A('card',2,c0,.7))
  ]});

V.section('Expected utility');
V.scene({id:'eudef',fig:'formula',w:900,scale:1,opts:{head:'Expected utility',size:44,
    tex:R`⟦1|\UU(\Lp)⟧⟦2|\;=\;\sum_{z \in Z} \Lp(z)\,\vv(z)⟧`,
    notes:[K(R`\vv`)+', the <b>Bernoulli function</b>, gives numbers to the prizes; '+K(R`\UU`)+' gives numbers to the lotteries']},
  beats:[
    B('Here is the kind of preference most used in economics. ^The person attaches a number, v of z, to each prize, and judges a lottery by the average of those numbers, weighted by the probabilities.',all(A('piece',1,c0,.5),A('piece',2,c0,.7))),
    B('The function v is called the Bernoulli function. ^Notice the two levels: v gives numbers to the prizes, and U gives numbers to the lotteries.',A('note',0,c0,.7))
  ]});
V.scene(V.pg('simEU',{id:'eu',w:560,
  beats:[
    B('The same triangle, with v of a equal to one, v of c equal to zero, and v of b to be chosen. The yellow lines join lotteries with the same expected utility. They are parallel straight lines, because U is linear in the probabilities.'),
    B('Change v of b ^and they all turn together.',{run:all(sldC('value',.6,.25,c0,1.5),sldC('value',.25,.8,1.9,1.5)),min:7}),
    B('Look at the thickest line, the one that starts from the corner b. It reaches the side between a and c exactly at the mixture that is indifferent to b for sure: the mixture continuity promises, with weight v of b on a.')
  ]}));
V.scene({id:'theorem',fig:'cards',w:900,opts:{cols:2,head:'Two properties, one shape',headOn:true,items:[
    {k:'One direction',h:'Expected utility ⇒ continuity and independence',d:'both follow directly from the formula',c:C.blue},
    {k:'The other, with finitely many prizes',h:'Continuity and independence ⇒ expected utility',d:'each prize is replaced by its equivalent mixture of the best and the worst; independence keeps the person indifferent',c:C.yellow}]},
  beats:[
    B('In fact the two properties and expected utility are the same thing. ^A preference consistent with expected utility satisfies continuity and independence.',A('card',0,c0,.7)),
    B('And conversely, with finitely many prizes, ^every preference over lotteries that satisfies continuity and independence is consistent with expected utility.',A('card',1,c0,.7)),
    B('How unique is v? Less than the utility of lesson one, but not completely. Any k times v plus h, with k positive, works just as well, and nothing else does. An arbitrary increasing transformation is no longer enough.')
  ]});
V.scene({id:'why',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Why is expected utility so widely used?'],['mid','<em>Technical:</em> with it the calculations are easy, without it they are very hard.'],['mid','<em>Normative:</em> whoever thinks their choices should respect independence can use the theorem as a guide.']]},
  beats:[
    B('Why is expected utility so widely used? For two reasons. ^One is technical: with it the calculations are easy, without it they are very hard.',all(A('line',0,0,.5),A('line',1,c0,.6))),
    B('The other is normative. Reasoning systematically about risky alternatives is hard, ^and whoever thinks their choices should respect independence can use the theorem as a guide.',A('line',2,c0,.6))
  ]});

V.section('Theory on trial: the Allais paradox');
V.scene(V.pg('allaisR',{id:'allaisr',w:640,
  beats:[
    B('Back to the two questions from the beginning. These are the answers of almost eight thousand students, collected online by the authors of the book.'),
    B('The most common pair: the riskier option in the first question, ^and the sure three thousand in the second.',{run:all(tapC('button:nth-of-type(1)',c0),tapC(V=>V.stage.querySelectorAll('button')[3],c0)),min:6})
  ]}));
V.scene({id:'allaisf',fig:'formula',w:900,scale:1,opts:{head:'The first question is the second, diluted',size:36,
    tex:R`\begin{gathered}⟦1|L_1 = 0.25 \cdot L_2 \,\oplus\, 0.75 \cdot [0]⟧\\[.8em]⟦2|R_1 = 0.25 \cdot R_2 \,\oplus\, 0.75 \cdot [0]⟧\end{gathered}`,
    notes:['by independence: '+K(R`L_2 \spf R_2`)+' if and only if '+K(R`L_1 \spf R_1`)]},
  beats:[
    B('Now notice that ^the first left lottery is the second left lottery, mixed with three quarters of probability of winning nothing. ^And the same holds on the right.',all(A('piece',1,c0,.7),A('piece',2,c1,.7))),
    B('So, by independence, whoever prefers the risky option in the second question must prefer it in the first too, and the other way round.',A('note',0,.2,.6))
  ]});
V.scene(V.pg('allaisEU',{id:'allaiseu',w:620,
  beats:[
    B('You can see it with numbers. Fix v of zero at zero and v of four thousand at one, and move v of three thousand.'),
    B('Whatever value you choose, ^the two comparisons flip at the same point: zero point eight.',{run:all(sldC('value',.7,.9,c0,2.2),sldC('value',.9,.78,3.2,1.6)),min:9}),
    B('Among those with a strict preference, only those who answer left and left, or right and right, can be described by expected utility: about fifty-one percent. The most common pair, left then right, clashes with the theory. This clash is the Allais paradox.')
  ]}));
V.scene(V.pg('allaisO',{id:'original',w:640,
  beats:[
    B('The experiment is named after the economist Maurice Allais. In his original version the prizes were two and a half million, half a million, and zero.'),
    B('The most common choices are the sure half million in the first pair, and the riskier lottery in the second. Yet between the two pairs, in both lotteries, the same slice of zero point eight nine moves from half a million to zero. The common part changes, the rest does not.')
  ]}));
V.scene({id:'reactions',fig:'cards',w:960,opts:{cols:4,head:'Four reactions to the paradox',headOn:true,items:[
    {k:'One',h:'Correct yourself',d:'independence is a principle to come back to',c:C.blue},
    {k:'Two',h:'It matters little',d:'it concerns probabilities close to 0 and 1',c:C.teal},
    {k:'Three',h:'Change the objects',d:'regret theory does not look only at the final lottery',c:C.yellow},
    {k:'Four',h:'Weaken independence',d:'keep the lotteries, replace the axiom',c:C.pink}]},
  beats:[
    B('Is whoever chooses this way rational? Yes, in the sense of the first two lessons: it is a preference like any other. Is it consistent with expected utility? No.'),
    B('One can react in four ways. ^Say that whoever answers this way should correct themselves. ^Say that it matters little, since it concerns probabilities close to zero and one. ^Change the objects of choice, as regret theory does. ^Or keep the lotteries and replace independence with something weaker.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6),A('card',3,V.c(3),.6)))
  ]});

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','Expected utility is the consequence<br>of <em>continuity</em> and <em>independence</em>.'],['p','And independence is exactly what people tend to break in Allais’s questions.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^expected utility is not a hypothesis about how people calculate. It is the consequence of two properties, continuity and independence. ^And independence is exactly the one people tend to break in Allais’s questions.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 4'],['big','When the prizes are sums of money:<br>what does it mean to fear risk?']]},
  beats:[
    B('In the next lesson the prizes become sums of money, and we can ask what it means to fear risk.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
