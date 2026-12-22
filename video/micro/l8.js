/* Microeconomia, lezione 8, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,dragPath}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;
/* piano delle figure della pagina (viewBox 400×400, fino a 20): un'unità vale 17, l'origine è in (46, 354) */
const Q=(x,y)=>[46+17*x,354-17*y];

V.lesson({n:8,title:'How do you find the best bundle?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(8,'How do you find the best bundle?','Consumer demand: utility maximization, the marginal rate of substitution, indirect utility, expenditure minimization and compensated demand.','Lesson eight. How do you find the best bundle?');
V.scene(V.pg('open5',{id:'open',w:900,init:V.sideM,
  beats:[
    B('In lesson seven we looked at choices from outside, without utility functions. Now utility is back: the consumer has a monotone, continuous preference, represented by a continuous utility, and from every budget set takes the best bundle.'),
    B('Try it yourself. Good one costs two, good two costs one, and you have twenty to spend. Your preferences are those of x one times x two. The bundle z sits on the budget line, at eight and four.'),
    B('The teal area contains the affordable bundles that are better than z. As long as it exists, you can buy something better. ^Slide z along the line: the area shrinks.',{run:dragPath(0,[Q(8,4),Q(5,10)],.15,.75),min:9}),
    B('At five and ten it disappears: the curve touches the line without crossing it. For a consumer, choosing means looking for the highest point of the map inside a triangle.')
  ]}));

V.section('The consumer problem');
V.scene({id:'ump',fig:'formula',w:920,scale:1,opts:{head:'Utility maximization',size:40,
    tex:R`⟦1|\max_{x \ge 0}\ \uu(x)⟧⟦2|\quad \text{subject to} \quad \pp \cdot x \le \wl⟧`,
    notes:['for example '+K(R`\max x_1x_2`)+' with '+K(R`2x_1 + x_2 \le 4`)+': the solution is '+K(R`x^* = (1, 2)`)+', with '+K(R`\uu(x^*) = 2`),'two things come out of it: the optimal bundle and the maximal utility']},
  beats:[
    B('Given positive prices and a wealth, the utility maximization problem asks for the bundle with the highest utility ^among those that cost no more than the wealth.',all(A('piece',1,0,.5),A('piece',2,c0,.6))),
    B('An example to do by hand: maximize x one times x two, with two x one plus x two at most four. ^The solution is one and two, with utility two.',A('note',0,c0,.6)),
    B('So the problem has two outputs: ^the optimal bundle and the maximal value of utility. We study them one at a time.',A('note',1,c0,.6))
  ]});
V.scene({id:'facts',fig:'cards',w:960,opts:{cols:3,head:'Three facts about the solution',headOn:true,items:[
    {k:'Existence',h:'There is always one',d:'with positive prices and continuous '+K(R`\uu`)+': the budget set is closed and bounded',c:C.green},
    {k:'Uniqueness',h:'At most one',d:'if the preference is strictly convex: the midpoint of two solutions would be better than both',c:C.teal},
    {k:'On the line',h:'All wealth spent',d:'if the preference is monotone, every solution lies on the budget line',c:C.blue}]},
  beats:[
    B('Is there always a solution? ^Yes, if prices are positive and utility is continuous: the budget set is closed and bounded, and a continuous function always has a maximum on such a set.',A('card',0,c0,.6)),
    B('The properties of lesson six say two more things. ^If the preference is strictly convex, there is at most one solution: with two different ones, their midpoint would be affordable and strictly better than both.',A('card',1,c0,.6)),
    B('^And if the preference is monotone, every solution lies on the budget line.',A('card',2,c0,.6))
  ]});
V.scene(V.pg('opt5',{id:'three',w:940,init:V.sideM,
  beats:[
    B('Wealth is twelve, with prices one and two. With complements, the minimum of the two quantities, the solution always has equal amounts: wealth divided by the sum of the prices, four and four. It is unique, even though this preference is convex but not strictly: strict convexity is enough for uniqueness, not necessary.'),
    B('With linear utility, ^the goods are substitutes: only the total quantity matters, and the consumer buys only the cheaper good. Here twelve units of good one.',{run:pressC(1,c0),min:8}),
    B('And with x one times x two, ^half of the wealth goes to each good: six units of good one and three of good two.',{run:pressC(2,c0),min:7})
  ]}));

V.section('The demand that comes out');
V.scene({id:'cobb',fig:'formula',w:920,scale:1,opts:{head:'Cobb-Douglas: <span style="text-transform:none">'+K(R`\uu = x_1^{\alf}x_2^{1-\alf}`)+'</span>',size:42,
    tex:R`⟦1|\dx_1(\pp,\wl) = \frac{\alf\,\wl}{\pu}⟧⟦2|\qquad \dx_2(\pp,\wl) = \frac{(1-\alf)\,\wl}{\pd}⟧`,
    notes:['spending on each good is a fixed share of wealth, '+K(R`\alf`)+' and '+K(R`1-\alf`)+', whatever the prices','with '+K(R`\alf = 1/2`)+' it is the rule «half on each good» of lesson seven']},
  beats:[
    B('The rule that assigns to every price and wealth the set of optimal bundles is the Walrasian demand. Homogeneity and Walras’ law, which were assumptions in lesson seven, are now consequences: they follow from monotonicity.',all(A('piece',1,0,.6),A('piece',2,0,.6))),
    B('The example to know by heart is the Cobb-Douglas utility, x one to the alpha, times x two to the one minus alpha. The consumer spends a fixed share alpha of the wealth on good one, ^and the rest on good two.',A('note',0,c0,.6)),
    B('Spending shares do not depend on prices. ^With alpha equal to one half it is the rule half on each good from lesson seven; and x one times x two gives the same bundle, because it is an increasing transformation of the square root.',A('note',1,c0,.6))
  ]});

V.section('When trading no longer pays');
V.scene({id:'mrsdef',fig:'formula',w:900,scale:1,opts:{head:'Marginal rate of substitution',size:44,
    tex:R`⟦1|\mrs(x) \;=\; \frac{\uu_1(x)}{\uu_2(x)}⟧`,
    notes:['how many units of good 2 one unit of good 1 is worth, to the consumer','minus the slope of the indifference curve through '+K('x')]},
  beats:[
    B('For differentiable utilities there is a more direct way. Call u one and u two the marginal utilities: how much utility goes up for a little more of each good. The marginal rate of substitution is their ratio.',A('piece',1,0,.6)),
    B('^It says how many units of good two one unit of good one is worth to the consumer.',A('note',0,c0,.6)),
    B('It is also minus the slope of the indifference curve through x: ^along the curve utility does not change, so u one d x one plus u two d x two is zero.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('mrs5',{id:'mrs',w:920,init:V.sideM,
  beats:[
    B('The market has its own rate of exchange, p one over p two, here two. The white line through z has slope minus the marginal rate of substitution.'),
    B('At z, two and sixteen, one unit of good one is worth eight units of good two to you, and on the market it costs only two: it pays to buy more of it.'),
    B('Move z ^towards more good one. The two lines turn towards each other, and at five and ten they coincide: no trade pays any more. That is the solution.',{run:dragPath(0,[Q(2,16),Q(5,10)],.12,.6),min:9})
  ]}));
V.scene({id:'tangency',fig:'formula',w:920,scale:1,opts:{head:'At the solution',size:36,
    tex:R`\begin{gathered}⟦1|x^*_1 > 0,\ x^*_2 > 0 \;\Longrightarrow\; \mrs(x^*) = \pu/\pd⟧\\[.7em]⟦2|x^*_1 = 0 \;\Longrightarrow\; \mrs(x^*) \le \pu/\pd⟧\\[.7em]⟦3|x^*_2 = 0 \;\Longrightarrow\; \mrs(x^*) \ge \pu/\pd⟧\end{gathered}`,
    notes:['Cobb-Douglas: '+K(R`\mrs = \alf x_2/((1-\alf)x_1)`)+'; equal to the price ratio, it gives back the demand without derivatives']},
  beats:[
    B('Where the marginal rate of substitution is below the price ratio, good one is worth less to you than it costs: give some up. Where it is above, the opposite. If the solution contains both goods, the two rates are equal.',A('piece',1,0,.6)),
    B('On an axis only an inequality survives. ^With no good one, the rate is at most the price ratio: you might like to give up more good one, but you have none. ^With no good two, it is at least the price ratio.',all(A('piece',2,c0,.6),A('piece',3,c1,.6))),
    B('For the Cobb-Douglas, ^setting the marginal rate of substitution equal to the price ratio gives back the demand formulas, without any derivative of the utility along the line.',A('note',0,c0,.6))
  ]});
V.scene(V.pg('corner5',{id:'corner',w:900,init:V.sideM,
  beats:[
    B('An example where the inequalities matter: utility x one plus the square root of x two, wealth six, and the price of good two equal to one. Here the marginal rate of substitution is two times the square root of x two.'),
    B('As long as good one is not too expensive, the solution is interior. ^Raise its price: the solution slides towards the vertical axis.',{run:sldC('price of good 1',2,4.5,c0,.45),min:8}),
    B('Beyond two times the square root of six, about four point nine, ^the consumer spends everything on good two, and at the corner only the inequality is left.',{run:sldC('price of good 1',4.5,6,c0,.4),min:8})
  ]}));

V.section('How well off, given prices and wealth');
V.scene({id:'indirect',fig:'formula',w:940,scale:1,opts:{head:'Indirect utility',size:36,
    tex:R`\begin{gathered}⟦1|\vv(\pp,\wl) = \uu(x^*)⟧\\[1em]⟦2|\text{Cobb-Douglas: }\ \vv(\pp,\wl) = \frac{\alf^{\alf}(1-\alf)^{1-\alf}}{\pu^{\alf}\,\pd^{1-\alf}}\;\wl⟧\end{gathered}`,
    notes:['homogeneous of degree zero, strictly increasing in '+K(R`\wl`)+', non-increasing in the prices','demand does not depend on which utility represents the preference; indirect utility does']},
  beats:[
    B('The second output of the problem is the value of the maximum. The indirect utility function is the utility reached at the optimum. It is called indirect because it depends on bundles only through prices and wealth.',A('piece',1,0,.6)),
    B('For the Cobb-Douglas, ^substitute the demand into the utility: wealth is upstairs, prices downstairs.',A('piece',2,c0,.6)),
    B('In general, ^it is homogeneous of degree zero, strictly increasing in wealth and non-increasing in prices: more wealth, or a lower price, enlarges the budget set, and the maximum cannot fall.',A('note',0,c0,.6)),
    B('One difference to remember. ^Demand does not depend on which utility we use to represent the preference. Indirect utility does: with f of u instead of u, you get f of v.',A('note',1,c0,.6))
  ]});

V.section('The same problem, reversed');
V.scene({id:'emp',fig:'formula',w:920,scale:1,opts:{head:'Expenditure minimization',size:40,
    tex:R`⟦1|\min_{x \ge 0}\ \pp \cdot x⟧⟦2|\quad \text{subject to} \quad \uu(x) \ge \ub⟧`,
    notes:['the previous example, reversed: '+K(R`\min 2x_1 + x_2`)+' with '+K(R`x_1x_2 \ge 2`)]},
  beats:[
    B('The first problem asks: with this wealth, what is the highest utility I can reach? The question can be turned around: to reach this utility, what is the least wealth I need?',all(A('piece',1,0,.6),A('piece',2,0,.6))),
    B('Given prices and a level of utility u bar, the expenditure minimization problem looks for the cheapest bundle that gives at least u bar. Objective and constraint swap roles.'),
    B('Take the previous example and reverse it: ^minimize two x one plus x two, with x one times x two at least two.',A('note',0,c0,.6))
  ]});
const dot8=i=>V=>V.panels()[i].querySelector('circle[fill="#DC75CD"]');
V.scene(V.pg('dual8',{id:'dual',w:880,init:V.hidePanels(1),
  beats:[
    B('In the first picture the budget line is fixed, with wealth four, and we look for the highest indifference curve that touches it. ^In the second the curve is fixed, utility two, and we look for the lowest expenditure line that touches it. ^The point is the same: one and two.',
      all(V.inC(V.panel(1),c0,.8),V.ringC(dot8(0),c1,{hold:3}),V.ringC(dot8(1),c1,{hold:3}))),
    B('This is duality. If a bundle solves the utility problem with wealth w, it solves the expenditure problem with its own utility as the target, and the minimal expenditure is exactly w. And the other way round.'),
    B('^From the expenditure problem also come two objects. The set of optimal bundles is the Hicksian, or compensated, demand, h. The value of the minimum is the expenditure function, e.',V.opC(V.panel(0),1,.3,c0,.8))
  ]}));
V.scene({id:'he',fig:'cards',w:960,opts:{cols:2,head:'The two problems, side by side',headOn:true,items:[
    {k:'Utility maximization',h:K(R`\dx(\pp,\wl)`)+' and '+K(R`\vv(\pp,\wl)`),d:'demand homogeneous of degree 0 in prices and wealth; all the wealth is spent',c:C.pink},
    {k:'Expenditure minimization',h:K(R`\hh(\pp,\ub)`)+' and '+K(R`\ee(\pp,\ub)`),d:K(R`\hh`)+' homogeneous of degree 0 in prices, '+K(R`\ee`)+' of degree 1; no utility in excess',c:C.orange}]},
  beats:[
    B('The two problems give parallel objects. ^On one side, the demand and the indirect utility.',A('card',0,c0,.6)),
    B('^On the other, the compensated demand and the expenditure function. Doubling all prices does not change which bundle is cheapest, but it doubles the bill: that is why h has degree zero and e has degree one.',A('card',1,c0,.6))
  ]});

V.section('Two ways of compensating');
V.scene({id:'identities',fig:'formula',w:920,scale:1,opts:{head:'Two identities',size:38,
    tex:R`\begin{gathered}⟦1|\hh(\pp,\ub) = \dx\big(\pp,\ \ee(\pp,\ub)\big)⟧\\[1em]⟦2|\dx(\pp,\wl) = \hh\big(\pp,\ \vv(\pp,\wl)\big)⟧\end{gathered}`,
    notes:['Hicks compensation: just enough wealth to stay at the old utility, '+K(R`\ee(\pp',\ub) - \wl`)]},
  beats:[
    B('The two demands are linked by two identities. ^The first explains why h is called compensated: when prices change, it is what the consumer would buy if wealth were adjusted just enough to stay at utility u bar.',A('piece',1,c0,.6)),
    B('^This is the Hicks compensation. Walrasian demand keeps money wealth fixed and lets utility change; Hicksian demand does the opposite.',all(A('note',0,c0,.6),A('piece',2,c0,.6)))
  ]});
V.scene(V.pg('hicks8',{id:'hicks',w:900,init:V=>{V.sideM();V.hideQ('.vs1','.vs2','.vs3','.vs4')},
  beats:[
    B('A consumer with x one times x two, prices one and one and wealth twelve, chooses six and six, with utility thirty-six. ^Then the price of good two goes up to four.',V.inC('.vs1',c0,.8)),
    B('^Without compensation the consumer buys six and one and a half. ^With Hicks compensation wealth goes up to twenty-four, and the consumer buys twelve and three: back on the curve of utility thirty-six.',
      all(V.inC('.vs2',c0,.6),V.inC('.vs3',c1,.9),V.inC('.vs4',c1,.9))),
    B('In lesson seven the compensation was Slutsky’s: enough wealth to buy the old bundle again, here one times six plus four times six, thirty. ^Hicks gives back the old utility, and twenty-four are enough.',V.ringC('.vs4 circle',c0,{hold:3}))
  ]}));
V.scene({id:'lawhicks',fig:'formula',w:940,scale:1,opts:{head:'The law of compensated demand',size:36,
    tex:R`⟦1|(\pp'' - \pp') \cdot \big[\,\hh(\pp'',\ub) - \hh(\pp',\ub)\,\big] \;\le\; 0⟧`,
    notes:['in the picture '+K(R`\Delta\pp = (0, 3)`)+' and '+K(R`\Delta\hh = (6, -3)`)+': the product is −9','for Walrasian demand the same statement is false: that is where Giffen goods live']},
  beats:[
    B('For compensated demand, ^the effect of a good’s own price is never positive. The proof takes two lines: each bundle is the cheapest way to reach u bar at its own prices.',A('piece',1,c0,.6)),
    B('In the picture, delta p is zero and three, and delta h is six and minus three: ^the product is minus nine. For Walrasian demand the same statement is false, and that is where Giffen goods live.',all(A('note',0,c0,.6),A('note',1,c0,.6)))
  ]});

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:22,lines:[['kick','If one thing stays with you'],['big','The best bundle is where your own rate of exchange<br><em>meets the market’s</em>.'],['p','And the same bundle solves two problems: maximum utility and minimum expenditure.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^the rational consumer buys the bundle where their own rate of exchange meets the market’s. ^And that bundle solves two problems at once: the highest utility, and the lowest expenditure.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 9'],['big','Many individuals,<br>who want the same things.']]},
  beats:[
    B('So far, a single individual. In the next lesson there are many, and they want the same things.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
