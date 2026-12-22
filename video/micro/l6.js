/* Microeconomia, lezione 6, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,tapC,sldC,dragPath}=V,c0=V.c(0),c1=V.c(1);
const R=String.raw;
/* piano dei panieri della pagina (viewBox 400×400): un'unità vale 17, l'origine è in (46, 354) */
const Q=(x,y)=>[46+17*x,354-17*y];

V.lesson({n:6,title:'What does a consumer want?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(6,'What does a consumer want?','Consumer preferences: bundles of two goods, indifference curves and the four properties that models usually assume.','Lesson six. What does a consumer want?');
V.scene({id:'consume',fig:'text',w:860,scale:1,opts:{gap:20,lines:[['kick','From a, b, c to quantities of goods'],['mid','You consume an apple when you eat it,'],['mid','a shirt when you wear it, a haircut when you get one.'],['p','Rational means: describable <em>as if</em> maximizing a coherent preference.']]},
  beats:[
    B('In the first lessons the alternatives were abstract objects: a, b, c. Now they take the shape they have in almost all of economic theory: quantities of goods. Whoever evaluates them is a consumer.',A('line',0,0,.5)),
    B('In economics, consuming means more than in everyday life. ^You consume an apple when you eat it, ^but also a shirt when you wear it, and a haircut when you get one.',all(A('line',1,c0,.5),A('line',2,c1,.5))),
    B('Is this good ground for the theory of rational choice? Nobody thinks hard about dinner or clothes. ^But, as in lesson two, rational does not mean deliberate: it means that an observer can describe the choices as if they maximized a coherent preference.',A('line',3,c0,.6)),
    B('In this lesson we only talk about preferences, without choices. What the consumer buys, given prices and wealth, comes in the next one.')
  ]});

V.section('Bundles');
V.scene({id:'bundles',fig:'formula',w:900,scale:1,opts:{head:'A bundle',size:42,
    tex:R`⟦1|x = (x_1,\,x_2)⟧⟦2|\;\in\; \sX = \mathbb{R}^2_+⟧`,
    notes:['how much of good 1 and how much of good 2: two non-negative numbers','the set of alternatives is a quadrant of the plane']},
  beats:[
    B('There are two goods. ^An alternative is a pair of non-negative numbers, x one and x two, the quantity of each good. We call it a bundle.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('The set of alternatives is ^the whole quadrant of non-negative pairs.',all(A('piece',2,c0,.6),A('note',1,c0,.6))),
    B('The goods can be tables, potatoes, money or free time; or, more abstractly, two things the consumer cares about, such as the attention given to two projects. Quantities are treated as continuous for convenience, and there are two goods only so that we can draw: almost every result holds with a million goods.')
  ]});
V.scene(V.pg('bund',{id:'mix',w:900,init:V.sideM,
  beats:[
    B('Bundles can be added, and multiplied by a number. One operation will matter a lot: given two bundles x and y and a number lambda between zero and one, the bundle lambda x plus one minus lambda y.'),
    B('With lambda equal to one ^it coincides with x. With lambda equal to zero ^it coincides with y.',{run:all(sldC('weight',.25,1,c0,.25),sldC('weight',1,0,c1,.3)),min:8}),
    B('In between, ^it slides along the segment that joins them. With lambda one half it is the midpoint: ten and ten.',{run:sldC('weight',0,.5,c0,.3),min:7})
  ]}));

V.section('Six ways of wanting two goods');
V.scene(V.pg('map1',{id:'six',w:940,init:V.sideM,
  beats:[
    B('A preference over bundles is best drawn through its indifference curves. The indifference set of a bundle a contains all the bundles indifferent to a. With a utility function it is a level curve, like a line of equal height on a map.'),
    B('The blue area contains the bundles at least as good as a. This first consumer exchanges the goods at a constant rate: the curves are parallel straight lines.'),
    B('For the second, ^only good two counts: the curves are horizontal. ^The third looks only at good one up to ten units, and beyond ten only at good two.',{run:all(pressC(1,c0),pressC(2,c1)),min:9}),
    B('The fourth ^wants the goods in equal amounts, like left and right shoes: the curves are shaped like an L. ^The fifth has an ideal bundle, twelve and nine, and prefers the bundles closer to it.',{run:all(pressC(3,c0),pressC(4,c1)),min:10}),
    B('Put a ^right on the ideal: no other bundle is as good as a.',{run:dragPath(0,[Q(8,6),Q(12,9)],.1,.45),min:6}),
    B('The last one is lexicographic, ^as in lesson one: between two different bundles, one is always strictly better. Every indifference set is a single point, and no utility function represents this preference.',{run:pressC(5,c0),min:8})
  ]}));

V.section('Monotonicity: more is better');
V.scene({id:'monodef',fig:'formula',w:920,scale:1,opts:{head:'Monotone',size:34,
    tex:R`\begin{gathered}⟦1|x_1 \ge y_1 \text{ and } x_2 \ge y_2 \;\Longrightarrow\; (x_1,x_2) \pf (y_1,y_2)⟧\\[.8em]⟦2|x_1 > y_1 \text{ and } x_2 > y_2 \;\Longrightarrow\; (x_1,x_2) \spf (y_1,y_2)⟧\end{gathered}`,
    notes:['for example (3, 7) is preferred to (2, 6); against (3, 5) it can be preferred or indifferent, never worse','<b>strongly</b> monotone: more of one good, and no less of the other, is strictly better']},
  beats:[
    B('The first property says that goods are, indeed, goods. ^Having at least as much of both never makes you worse off, ^and having more of both always makes you better off.',all(A('piece',1,c0,.6),A('piece',2,c1,.6))),
    B('For example, three and seven is preferred to two and six. ^Against three and five it can be preferred or indifferent, but not worse.',A('note',0,c0,.6)),
    B('A preference is strongly monotone ^if having more of one good, and no less of the other, is enough to be strictly better off.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('map2',{id:'mono',w:940,init:V.sideM,
  beats:[
    B('The same map, with one more element. The dashed rectangle contains the bundles with more of both goods than a. If the preference is monotone, the whole rectangle lies inside the blue area.'),
    B('For the ideal bundle ^it does not: beyond the ideal, having more takes you further away. Of the six, it is the only one that is not monotone.',{run:pressC(4,c0),min:8}),
    B('Many of the others are monotone but not strongly. ^For someone who wants the two goods in equal amounts, an extra right shoe without the left one changes nothing.',{run:pressC(3,c0),min:8}),
    B('And what if a commodity is a bad, like pollution? Just redefine it: measure the consumption of clean air instead, and monotonicity is back.')
  ]}));

V.section('Continuity: no jumps');
V.scene({id:'contdef',fig:'formula',w:920,scale:1,opts:{head:'Continuous',size:34,
    tex:R`\begin{gathered}⟦1|x \spf y \;\;\Longrightarrow\;\; a \spf b⟧\\[.8em]⟦2|\text{for every } a \text{ within } \epsi \text{ of } x \text{ and every } b \text{ within } \epsi \text{ of } y⟧\end{gathered}`,
    notes:['for some distance '+K(R`\epsi > 0`)+': preferences do not change abruptly']},
  beats:[
    B('The second property says that preferences do not jump. ^If x is preferred to y, bundles close to x are preferred to bundles close to y.',A('piece',1,c0,.6)),
    B('Precisely: ^there is a distance epsilon such that every bundle within epsilon of x beats every bundle within epsilon of y.',all(A('piece',2,c0,.6),A('note',0,c0,.6)))
  ]});
V.scene(V.pg('cont4',{id:'cont',w:900,init:V.sideM,
  beats:[
    B('Lexicographic preferences are not continuous. Take x equal to one and two, and y equal to one and zero: the same amount of good one and more of good two, so x is strictly better.'),
    B('Now look for an epsilon that works. However small the circle around x, ^it contains a bundle a with a little less of good one, and a is worse than y.',{run:sldC('radius',.5,.1,c0,.5),min:9}),
    B('For these preferences, any loss of good one, however tiny, outweighs any amount of good two. That is the jump.')
  ]}));
V.scene({id:'contu',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','Continuity and utility'],['mid','A continuous utility gives a continuous preference.'],['mid','Every continuous preference has a continuous utility.'],['p','If '+K(R`a \spf b \spf c`)+', the segment from '+K('a')+' to '+K('c')+' contains a bundle indifferent to '+K('b')+'.']]},
  beats:[
    B('The link with utility is tight. ^A preference represented by a continuous utility function is continuous. ^The converse holds too, with a harder proof: every continuous preference has a continuous utility function.',all(A('line',0,0,.4),A('line',1,c0,.5),A('line',2,c1,.5))),
    B('There is also a consequence that recalls the lesson on lotteries. ^If a is better than b, and b better than c, somewhere on the segment from a to c there is a bundle indifferent to b.',A('line',3,c0,.6))
  ]});

V.section('Convexity: the middle ground');
V.scene(V.pg(4,{id:'cands',w:760,
  beats:[
    B('Five candidates for an office are lined up from left to right on a political axis. A person tells you that only their positions on this line matter to her, and that she prefers A to B. What else can you conclude?'),
    B('If moving from B all the way to A is an improvement, so is stopping halfway, at C. Likewise she prefers B to E: it makes no sense for candidates on both sides of B to be better than B.'),
    B('Between A and C, instead, we cannot tell. The intuition is asymmetric: if a change is an improvement, a partial change is too; if a change makes things worse, a partial change might still improve.')
  ]}));
V.scene({id:'convdef',fig:'formula',w:900,scale:1,opts:{head:'Convex',size:42,
    tex:R`⟦1|a \pf b⟧⟦2|\;\;\Longrightarrow\;\;⟧⟦3|\lam a + (1-\lam)\, b \;\pf\; b⟧`,
    notes:['for every '+K(R`\lam`)+' between 0 and 1: every point of the segment is at least as good as '+K('b'),'<b>strictly</b> convex: strictly better, whenever '+K(R`a \ne b`)]},
  beats:[
    B('With bundles, going halfway from b towards a means taking a point on the segment between them. ^A preference is convex if, whenever a is at least as good as b, ^every point of the segment between a and b is at least as good as b.',all(A('piece',1,0,.5),A('piece',2,c1,.5),A('piece',3,c1,.6),A('note',0,c1,.6))),
    B('It is strictly convex ^if every interior point of the segment is strictly better than b.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('map3',{id:'convex',w:940,init:V.sideM,
  beats:[
    B('The blue area contains the bundles at least as good as the worse of a and b. Convexity asks that the segment between them never leaves it. For the preference x one times x two, it stays inside.'),
    B('Now take ^the preference that looks only at the larger of the two quantities. The middle of the segment falls outside: this preference is not convex.',{run:pressC(4,c0),min:8}),
    B('The picture suggests a geometric reading, and it is a true result: a preference is convex if and only if, for every bundle, the set of bundles at least as good as it is convex. The high regions of the map have no dents.')
  ]}));
V.scene({id:'diversify',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','A taste for diversification'],['big','If '+K(R`x \ind y`)+', half of each is at least as good as either.'],['p','Not always: someone indifferent between a glass of red and a glass of white rarely enjoys the two mixed.']]},
  beats:[
    B('In economic terms, convexity is a taste for diversification: ^if x and y are indifferent, half of each is at least as good as either.',all(A('line',0,0,.5),A('line',1,c0,.6))),
    B('It is a strong assumption, but a central one. Three authors of a standard graduate textbook, Mas-Colell, Whinston and Green, write that economic theory would be in serious trouble without it. ^It does not always hold: someone indifferent between a glass of red and a glass of white rarely enjoys the two mixed.',A('line',2,c0,.6))
  ]});
V.scene({id:'quasi',fig:'formula',w:920,scale:1,opts:{head:'The utility that matches convexity',size:38,
    tex:R`⟦1|\uu\big(\lam a + (1-\lam)\, b\big) \;\ge\; \min\{\uu(a),\,\uu(b)\}⟧`,
    notes:['quasi-concave: along a segment it never drops below the lower endpoint','convex preference '+K(R`\iff`)+' quasi-concave utility; a concave utility is enough, but not necessary']},
  beats:[
    B('On the utility side, the matching property is weaker than concavity. ^A utility is quasi-concave if, along any segment, it never drops below the lower of its two endpoints. ^A preference represented by u is convex exactly when u is quasi-concave.',all(A('piece',1,0,.6),A('note',0,c0,.6),A('note',1,c1,.6))),
    B('A concave utility is enough, but not necessary. The minimum of the two quantities is concave; its square represents the same preference, and it is not concave. Utility is only a label for the order.')
  ]});
V.scene({id:'mrs',fig:'formula',w:940,scale:1,opts:{head:'Less and less willing to give up',size:34,
    tex:R`\begin{gathered}⟦1|a = (10,\,10) \qquad b = (11,\ 10-\bet)⟧\\[.5em]⟦1|c = (12,\ 10-\bet-\gamma)⟧\\[1.1em]⟦2|\bet \;\ge\; \gamma⟧\end{gathered}`,
    notes:['three indifferent bundles','strongly monotone and convex: each extra unit of good 1 is paid with less good 2']},
  beats:[
    B('Convexity is linked to an idea that has a name in economics: a diminishing marginal rate of substitution. ^Take three indifferent bundles.',all(A('piece',1,0,.6),A('note',0,c0,.5))),
    B('For one more unit of good one, the consumer gives up beta units of good two; for another unit, gamma. ^If the preference is strongly monotone and convex, beta is at least gamma: the more good one they have, the less good two they are willing to give for it.',all(A('piece',2,c0,.6),A('note',1,c0,.6)))
  ]});

V.section('Differentiability: smooth curves');
V.scene({id:'diffdef',fig:'formula',w:920,scale:1,opts:{head:'Differentiable',size:36,
    tex:R`\begin{gathered}⟦1|\vv_1(z)\,\delta_1 + \vv_2(z)\,\delta_2 > 0⟧\\[.8em]⟦2|\iff\;\; z + \epsi\,(\delta_1,\delta_2) \spf z \;\text{ for some } \epsi > 0⟧\end{gathered}`,
    notes:['local valuations at '+K('z')+': how much a little more of each good is worth there','only the ratio '+K(R`\vv_1(z)/\vv_2(z)`)+' matters: it gives the slope of a line through '+K('z')]},
  beats:[
    B('The last property asks that indifference curves have no corners. We define it only for monotone and convex preferences.',all(A('piece',1,0,.6),A('piece',2,0,.6))),
    B('The idea: at every bundle z the consumer has two numbers in mind, v one and v two, ^which say how much a little more of each good is worth to them, right there.',A('note',0,c0,.6)),
    B('A small move in the direction delta one, delta two is an improvement exactly when its value, measured with those numbers, is positive.'),
    B('Geometrically, a line passes through z and cleanly separates the directions that improve from those that do not. ^Only the ratio of the two valuations matters: it gives the slope of the line.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('map4',{id:'smooth',w:940,init:V.sideM,
  beats:[
    B('Here the preference is the one represented by x one times x two, and z is seven and nine. Its local valuations are nine and seven: the two partial derivatives of the utility.'),
    B('The arrow is a small move. It is green when it leads to preferred bundles. ^Rotate it past the white line, and it turns red: no small step that way improves.',{run:sldC('direction',35,160,c0,.45),min:9}),
    B('Bring it back ^above the line, and it improves again.',{run:sldC('direction',160,100,c0,.4),min:6}),
    B('When the curve has a corner, as for complements along the diagonal, many lines leave all the better bundles on one side, and none separates them as required. Lexicographic preferences are not differentiable either.')
  ]}));

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:22,lines:[['kick','If one thing stays with you'],['big','Every property of a preference<br>is a property of <em>its map</em>.'],['p','Monotonicity says which way is up, continuity that there are no tears, convexity that the high regions have no dents, differentiability that their edges are smooth.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^every property of a preference is a property of its map.',all(A('line',0,0,.5),A('line',1,c0,.6))),
    B('^Monotonicity says which way is up, continuity that there are no tears, convexity that the high regions have no dents, and differentiability that their edges are smooth.',A('line',2,c0,.6))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 7'],['big','The consumer receives prices and a wealth,<br>and starts choosing.']]},
  beats:[
    B('In the next lesson this consumer receives prices and a wealth, and starts choosing.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
