/* Microeconomia, lezione 7, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,dragPath}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;
/* piano della figura dell'assioma debole (viewBox 400×400, fino a 10): un'unità vale 34, l'origine è in (46, 354) */
const Q=(x,y)=>[46+34*x,354-34*y];

V.lesson({n:7,title:'What do purchases reveal?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(7,'What do purchases reveal?','Consumer choice: budget sets, demand functions, comparative statics and the weak axiom of revealed preference. Without utility functions.','Lesson seven. What do purchases reveal?');
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','Where we are'],['mid','Lesson 6: preferences over bundles, but no choices.'],['mid','Lesson 2: a chooser described by a choice function.'],['big','Now: the consumer’s choices, seen from outside.']]},
  beats:[
    B('In lesson six the consumer had preferences over bundles, but chose nothing. ^In lesson two, a chooser was described by a choice function. ^Now we take the same path for the consumer: first the choices, seen from outside, and only in the next lesson the preferences behind them.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5)))
  ]});
V.scene({id:'start',fig:'text',w:860,scale:1,opts:{gap:20,lines:[['kick','Start here'],['mid','You have 12 to spend.'],['mid','Good 1 costs 2, good 2 costs 1.'],['big','Which bundles can you buy?']]},
  beats:[
    B('Start here. You have twelve to spend, ^good one costs two and good two costs one. ^Which bundles can you buy?',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5)))
  ]});

V.section('What you can afford');
V.scene({id:'budgetdef',fig:'formula',w:900,scale:1,opts:{head:'The budget set',size:40,
    tex:R`⟦1|\sB_{\pp,\wl} \;=\; \{\, x \in \sX \;:\; \pp \cdot x \le \wl \,\}⟧`,
    notes:['prices '+K(R`\pp = (\pu,\pd)`)+', all positive and given: the consumer is too small to move them','the bundles that cost exactly '+K(R`\wl`)+' form the budget line']},
  beats:[
    B('A consumer has a wealth w and faces two prices, p one and p two. A bundle x costs p one x one plus p two x two, and can be bought if it costs no more than the wealth. The budget set is the set of bundles that cost no more than w.',A('piece',1,0,.6)),
    B('Prices are positive, and they are given: ^the consumer is too small to influence them.',A('note',0,c0,.5)),
    B('The bundles that cost exactly w ^form the budget line.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('budget5',{id:'budget',w:920,init:V.sideM,
  beats:[
    B('The green triangle is the budget set; its darker side is the budget line. The line cuts the axes at w over p one and w over p two, six and twelve: what you would buy of one good by spending everything on it.'),
    B('Its slope, minus p one over p two, is the rate of exchange the market offers. Lower the price of good one ^to one: the line rotates around twelve, on the vertical axis.',{run:sldC('price of good 1',2,1,c0,.35),min:8}),
    B('Raise the wealth ^to eighteen: the line moves outward, parallel to itself.',{run:sldC('wealth',12,18,c0,.35),min:6}),
    B('The third slider multiplies prices and wealth by the same number. ^Double everything, and nothing moves: the same bundles satisfy the inequality. Only ratios count.',{run:sldC('multiply',1,2,c0,.4),min:8}),
    B('Two facts for later. The budget set is convex: if you can afford two bundles, you can afford every bundle on the segment between them. And the same triangle describes someone without money, who owns a bundle and can trade one good for the other at a fixed rate.')
  ]}));

V.section('A rule for every budget');
V.scene({id:'demdef',fig:'formula',w:900,scale:1,opts:{head:'A demand function',size:42,
    tex:R`⟦1|\dx(\pp,\wl) \;\in\; \sB_{\pp,\wl}⟧`,
    notes:['for every budget set, one of its bundles: the choice function of a consumer','it does not say that the consumer maximizes anything']},
  beats:[
    B('In lesson two, behavior was a choice function. For a consumer the choice problems are the budget sets, and the choice function has a name of its own. ^A demand function picks, for every budget set, one of its bundles.',all(A('piece',1,0,.6),A('note',0,c0,.6))),
    B('The definition does not say that the consumer maximizes anything. ^It fits any rule of behavior.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('rules5',{id:'rules',w:940,init:V.sideM,
  beats:[
    B('Four simple rules, with a wealth of twelve. The first puts everything on the cheaper good: with prices one and one and a half, twelve units of good one.'),
    B('The second ^buys equal quantities of the two goods: four point eight of each. ^The third spends six on each good, whatever the prices.',{run:all(pressC(1,c0),pressC(2,c1)),min:10}),
    B('The fourth ^buys good one up to seven units, and puts the rest into good two.',{run:pressC(3,c0),min:6})
  ]}));
V.scene({id:'twoprops',fig:'formula',w:900,scale:1,opts:{head:'Two desirable properties',size:38,
    tex:R`\begin{gathered}⟦1|\dx(\lam\pp,\lam\wl) = \dx(\pp,\wl)⟧\\[1em]⟦2|\pp \cdot \dx(\pp,\wl) = \wl⟧\end{gathered}`,
    notes:['homogeneity of degree zero: doubling prices and wealth changes nothing','Walras’ law: all the wealth is spent']},
  beats:[
    B('Doubling prices and wealth leaves the budget set unchanged. If the choice depends only on what can be bought, the chosen bundle should not change either. ^This is homogeneity of degree zero.',all(A('piece',1,0,.6),A('note',0,c0,.6))),
    B('It fails for someone who feels richer when the salary doubles together with all prices: money illusion. ^The second property, Walras’ law, says that the consumer spends all the wealth.',all(A('piece',2,c0,.6),A('note',1,c0,.6))),
    B('The two are independent. In an example of the lesson, a demand built with a number beta between zero and one is homogeneous for every beta, but spends all the wealth only when beta is one.')
  ]});

V.section('How demand reacts');
V.scene(V.pg('curves5',{id:'curves',w:940,
  beats:[
    B('A demand function has three inputs: two prices and the wealth. To study it, we move one at a time and keep the others fixed. This way of reasoning is called comparative statics.'),
    B('Three slices of the same demand. With p two and w fixed, the quantity of good one as its price changes is its regular demand. The quantity of good two as p one changes is the cross demand. With prices fixed, the quantity as wealth changes is the Engel function.'),
    B('For the consumer who spends half the wealth on each good, ^raise the price of good one from two to three: the point slides down the regular demand, while good two does not react.',{run:sldC('price of good 1',2,3,c0,.4),min:8}),
    B('Raise the wealth ^from twelve to eighteen: the Engel function is a line going up.',{run:sldC('wealth',12,18,c0,.4),min:7})
  ]}));
V.scene({id:'effects',fig:'formula',w:920,scale:1,opts:{head:'Wealth effects and price effects',size:36,
    tex:R`\begin{gathered}⟦1|\frac{\partial \dx_i}{\partial \wl} \;\ge 0\ \text{ normal}, \qquad \lt 0\ \text{ inferior}⟧\\[1em]⟦2|\frac{\partial \dx_i}{\partial \pp_i} \;\gt\; 0\ \text{ Giffen}⟧\end{gathered}`,
    notes:['normal is reasonable for aggregates such as food or housing; much less for a specific pair of cheap shoes','the law of demand, price and quantity in opposite directions, is not guaranteed']},
  beats:[
    B('The wealth effect on good i is the derivative of its demand with respect to w. The good is normal where it is non-negative, inferior where it is negative.',A('piece',1,0,.6)),
    B('Normal is reasonable for large aggregates, such as food or housing. ^Much less for a specific good: of a certain pair of cheap shoes, you buy fewer when you get rich.',A('note',0,c0,.6)),
    B('You would expect a price and its quantity to move in opposite directions: the law of demand. It is not guaranteed. ^A good is Giffen where its demand goes up when its price goes up.',all(A('piece',2,c0,.6),A('note',1,c0,.6)))
  ]});
V.scene(V.pg('paths7',{id:'paths',w:860,init:V.hidePanels(1),
  beats:[
    B('In the first picture, prices are fixed and wealth rises: the chosen bundles trace the wealth expansion path. ^In its last stretch it bends left, and there good one is inferior.',V.ringC('.vr1',c0,{hold:3.5})),
    B('In the second, wealth and p one are fixed and p two falls: the line rotates, and the chosen bundles trace the offer curve. ^In the last stretch good two costs less, yet less of it is bought, from five to four. These two curves are qualitative, redrawn from the slides.',all(V.inC(V.panel(1),0,.8),V.ringC('.vr2',c0,{hold:4}))),
    B('The classic story is about potatoes. A poor consumer eats many, because they are the cheapest way not to be hungry. ^If the price of potatoes falls, he is in effect richer: he can afford better food, and buys fewer potatoes. Wealth is involved, not only the price.',V.ringC('.vr2',c0,{hold:5}))
  ]}));

V.section('Can we go back to the preferences?');
V.scene(V.pg('exp5',{id:'expensive',w:920,init:V.sideM,
  beats:[
    B('Now rationality comes back. A demand function is rationalizable if some monotone preference makes every chosen bundle one of the best in its budget set. One of the best, not necessarily the only one.'),
    B('Take the consumer who spends everything on the more expensive good. With prices one and two, a is chosen from the green set; with prices two and one, b from the purple set.'),
    B('But b lies inside the green set, from which a was chosen. So some affordable bundle has more of both goods than b, and beats it; and a is at least as good as that bundle: a is better than b. The same argument on the purple set gives b better than a.'),
    B('No monotone preference can rationalize this rule. It is not absurd, if price signals quality, or if you like the prestige of what is expensive. But the model assumes that prices carry no information about goods. The opposite rule ^raises no conflict: it is rationalized by x one plus x two.',{run:pressC(1,c0),min:10})
  ]}));

V.section('The weak axiom');
V.scene({id:'revealed',fig:'cards',w:960,opts:{cols:3,head:'What a choice reveals',headOn:true,items:[
    {k:'Revealed at least as good',h:K('a')+' over '+K('b'),d:K('a')+' was chosen from a budget set that also contains '+K('b'),c:C.blue},
    {k:'Revealed better',h:K('a')+' over '+K('b'),d:'in addition, in that budget set '+K('b')+' cost strictly less than the wealth',c:C.green},
    {k:'Weak axiom',h:'No contradiction',d:'never '+K('a')+' revealed at least as good as '+K('b')+' and '+K('b')+' revealed better than '+K('a'),c:C.pink}]},
  beats:[
    B('From that example comes a general rule. ^If someone buys a when they could have bought b, the choice reveals that, for them, a is at least as good as b.',A('card',0,c0,.6)),
    B('If b also cost less than their wealth, and goods are desirable, we conclude more: ^a is revealed better than b.',A('card',1,c0,.6)),
    B('A demand function satisfies the weak axiom of revealed preference ^if there are never two bundles such that a is revealed at least as good as b, and at the same time b is revealed better than a.',A('card',2,c0,.6))
  ]});
V.scene(V.pg('warp5',{id:'warp',w:920,init:V.sideM,
  beats:[
    B('Two budget sets with wealth ten: the green one with prices one and two, the purple one with prices two and one. Bundle a is chosen from the green set, b from the purple one.'),
    B('At green prices b costs six and a half, less than ten: a is revealed better than b. At purple prices a also costs six and a half: b is revealed better than a. The weak axiom is violated.'),
    B('Slide a ^along its line, to six and two. Now a was not affordable when b was chosen, and the choice of b reveals nothing about a. No contradiction.',{run:dragPath(0,[Q(1,4.5),Q(6,2)],.08,.4),min:9})
  ]}));
V.scene({id:'warpmwg',fig:'formula',w:940,scale:1,opts:{head:'The weak axiom, as the slides write it',size:34,
    tex:R`\begin{gathered}⟦1|\pp \cdot \dx(\pp',\wl') \le \wl \quad\text{and}\quad \dx(\pp',\wl') \ne \dx(\pp,\wl)⟧\\[.8em]⟦2|\Longrightarrow\quad \pp' \cdot \dx(\pp,\wl) > \wl'⟧\end{gathered}`,
    notes:['otherwise, to be consistent, you would have chosen it again']},
  beats:[
    B('The slides write the same axiom with prices and wealth: if at prices p and wealth w you choose a bundle while the bundle chosen at p prime and w prime was also affordable, ^then at p prime and w prime your first bundle must not have been affordable. ^Otherwise, to be consistent, you would have chosen it again.',all(A('piece',1,0,.6),A('piece',2,c0,.6),A('note',0,c1,.6)))
  ]});
const five=V=>[...V.stage.querySelector('.multi').children];
V.scene(V.pg('warpEx7',{id:'five',w:940,init:V=>V.setOp(five(V),0),
  beats:[
    B('The same two budget sets, in five situations. ^The axiom is violated only when each of the two bundles was affordable in the budget set from which the other one was chosen.',
      all(...[0,1,2,3,4].map(i=>V.inC(V=>five(V)[i],.25*i,.6)),V.opC(V=>five(V).slice(0,3),1,.28,c0,.8))),
    B('Every demand function rationalized by a monotone preference satisfies the weak axiom. The converse does not hold: the weak axiom is necessary, not sufficient. The sufficient condition, the strong axiom, is not part of the course.',V.opC(V=>five(V).slice(0,3),.28,1,0,.8))
  ]}));

V.section('A price increase, with compensated wealth');
V.scene({id:'slutdef',fig:'formula',w:900,scale:1,opts:{head:'Slutsky compensation',size:42,
    tex:R`⟦1|\wl' \;=\; \pp' \cdot \dx(\pp,\wl)⟧`,
    notes:['just enough wealth to buy the old bundle again at the new prices']},
  beats:[
    B('The weak axiom has consequences for how demand reacts to prices, but only for a special kind of change. When a price goes up, two things happen at once: relative costs change, and the consumer gets poorer.',A('piece',1,0,.6)),
    B('To isolate the first, ^give back exactly the wealth needed to buy the old bundle at the new prices. This is the Slutsky compensation.',A('note',0,c0,.6))
  ]});
V.scene(V.pg('slut7',{id:'slutsky',w:900,init:V=>{V.sideM();V.hideQ('.vs1','.vs2','.vs3')},
  beats:[
    B('A consumer who spends half the wealth on each good, with prices one and one and wealth twelve, chooses a, six and six. ^The price of good one goes up to two, and wealth goes up to two times six plus six, eighteen.',V.inC('.vs1',c0,.9)),
    B('The new line passes through a, and it is steeper. ^The red stretch of the new line lies inside the old budget set. A bundle chosen there would have been affordable when a was chosen, while a is affordable now: the weak axiom forbids it.',V.inC('.vs2',c0,.7)),
    B('So the new choice lies to the left of a: ^here b, four and a half and nine. Less of the good whose price went up.',all(V.inC('.vs3',c0,.6),V.ringC('.vs3 circle',c0,{hold:3})))
  ]}));
V.scene({id:'lawdem',fig:'formula',w:920,scale:1,opts:{head:'The law of compensated demand',size:38,
    tex:R`⟦1|(\pp' - \pp)\cdot\big[\,\dx(\pp',\wl') - \dx(\pp,\wl)\,\big] \;\le\; 0⟧`,
    notes:['in the picture '+K(R`\Delta\pp = (1, 0)`)+' and '+K(R`\Delta\dx = (-1.5,\ 3)`)+': the product is −1.5','without compensation it can fail: that is where Giffen goods live']},
  beats:[
    B('For a demand that is homogeneous and satisfies Walras’ law, the weak axiom is equivalent to this: after every compensated change, prices and quantities move in opposite directions.',A('piece',1,0,.6)),
    B('In the picture, delta p is one and zero, and delta x is minus one and a half and three: ^the product is minus one and a half.',A('note',0,c0,.6)),
    B('And the law of demand without compensation? The weak axiom is not enough. Take away the compensation and impoverishment comes back into play: ^that is where Giffen goods are born.',A('note',1,c0,.6))
  ]});

V.section('Rationality put to the test of data');
V.scene({id:'study',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','A test on real data'],['big','Do real people satisfy the axiom?'],['mid','Timothy Beatty and Ian Crawford, 2011'],['mid','3,134 Spanish households, from 1985 to 1997']]},
  beats:[
    B('Do real people satisfy the axiom? ^Two economists, Timothy Beatty and Ian Crawford, checked it in 2011 ^on the purchases of three thousand one hundred and thirty-four Spanish households, between 1985 and 1997.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5)))
  ]});
const bcLow=V=>[V.stage.querySelector('.legend')].concat(V.panels());
V.scene(V.pg('bc7',{id:'data',w:880,init:V=>{V.zeroW('.vbar');V.hideQ('.vpct');V.setOp(bcLow(V),.22)},
  beats:[
    B('^Ninety-five point seven percent of the households pass the test. It looks like a triumph. But the authors went one step further: they simulated households that choose at random, with the same budget sets. ^About ninety-one percent of them pass as well.',
      all(V.growC('.vbar',0,c0,1.4),V.inC(V=>V.q('.vpct')()[0],c0,.5),V.growC('.vbar',1,c1,1.4),V.inC(V=>V.q('.vpct')()[1],c1,.5))),
    B('The reason is in the data: prices change little and incomes a lot, so budget sets are almost always one inside the other. And when one budget set contains the other, any pair of choices on the two lines satisfies the axiom: ^the test has no way to fail.',
      all(V.opC(V=>bcLow(V).slice(0,2),.22,1,0,.8),V.opC(V=>V.panels()[1],.22,1,c0,.8))),
    B('Reading data with this theory works, then, but it says little about how rational people really are. Its strength is elsewhere: it attributes preferences to people, and with them one can judge how well a market serves them.')
  ]}));

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:22,lines:[['kick','If one thing stays with you'],['big','Consistent choices leave a trace,<br>even without knowing the preferences.'],['p','With compensated wealth, a higher price never makes you buy more.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^even without knowing the preferences, consistent choices leave a trace. ^With compensated wealth, a higher price never makes you buy more.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 8'],['big','The utility function comes back:<br>how to find the best bundle.']]},
  beats:[
    B('In the next lesson the utility function comes back: given prices and wealth, how do you find the best bundle?',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
