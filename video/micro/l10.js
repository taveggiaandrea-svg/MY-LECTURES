/* Microeconomia, lezione 10, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;

V.lesson({n:10,title:'At what price do people trade?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(10,'At what price do people trade?','The exchange economy: endowments, prices, competitive equilibrium and the first welfare theorem.','Lesson ten. At what price do people trade?');
V.scene({id:'recap',fig:'text',w:900,scale:1,opts:{gap:20,lines:[['kick','From force to prices'],['mid','Lesson 9: houses went to the strongest,<br>or moved only with everyone’s consent.'],['big','Now people own things, and trade them<br>at prices that are the same for everyone.']]},
  beats:[
    B('In lesson nine, houses went to the strongest, or moved only with everyone’s consent. ^Now people own things, and trade them on a market, at prices that are the same for everyone.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.6)))
  ]});
V.scene({id:'island',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','Apples and bananas on an island'],['mid','Ann has 6 apples, Bob has 6 bananas.'],['mid','Ann: '+K(R`\uu_1 = x_1^{2/3}x_2^{1/3}`)+' · Bob: '+K(R`\uu_2 = x_1^{1/3}x_2^{2/3}`)],['p','A moderator announces a rate '+K('r')+': one apple is worth '+K('r')+' bananas.']]},
  beats:[
    B('On an island live Ann and Bob. Ann has six apples, Bob has six bananas, and the goods are divisible. ^Their preferences are Cobb-Douglas, as in lesson eight: Ann likes apples more, Bob likes bananas more.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5))),
    B('^A moderator announces a rate r: one apple is worth r bananas, so prices are r and one. Each chooses the best bundle they can afford at that rate. If the two requests can be met with the six apples and six bananas there are, the trade takes place; otherwise another rate is announced.',A('line',3,c0,.6))
  ]});
V.scene({id:'demands',fig:'formula',w:920,scale:1,opts:{head:'What each one asks for, at prices (r, 1)',size:40,
    tex:R`\begin{gathered}⟦1|\text{Ann: wealth } 6r \;\Rightarrow\; (4,\ 2r)⟧\\[.8em]⟦2|\text{Bob: wealth } 6 \;\Rightarrow\; (2/r,\ 4)⟧\end{gathered}`,
    notes:['with a Cobb-Douglas utility, a fixed share of wealth goes to each good']},
  beats:[
    B('With Cobb-Douglas preferences, a fixed share of wealth goes to each good. ^Ann’s wealth is the value of her apples, six r: two thirds of it on apples, one third on bananas. She asks for four apples and two r bananas.',all(A('note',0,0,.5),A('piece',1,c0,.6))),
    B('^Bob’s wealth is six: one third on apples, two thirds on bananas. He asks for two over r apples and four bananas.',A('piece',2,c0,.6))
  ]});
const dots=(k,f)=>V=>[...V.panels()[k].querySelectorAll('circle')].filter(f);
V.scene(V.pg('edge10',{id:'box',w:880,init:V.hidePanels(1),
  beats:[
    B('This is an Edgeworth box. Its width is the six apples, its height the six bananas. Ann’s quantities are read from the bottom left corner, Bob’s from the top right, so every point of the box is a way of dividing everything between the two. ^The white point is the endowment, and the line through it has slope minus r.',V.ringC(dots(0,c=>c.getAttribute('fill')==='#fff'),c0,{hold:3})),
    B('With r equal to two, ^the two ask for different points. Ann wants four apples and Bob one: five in all, one is left over. Of bananas they want eight, but there are six.',V.ringC(dots(0,c=>c.getAttribute('fill')!=='#fff'),c0,{hold:3.5})),
    B('With r equal to one, Ann asks for four and two, Bob for two and four: ^together, exactly six and six. Ann gives two apples for two bananas, and neither would like to do differently at that price.',all(V.inC(V.panel(1),0,.8),V.ringC(dots(1,c=>c.getAttribute('r')==='7'),c0,{hold:3.5}))),
    B('Two conditions, then: everyone chooses the best they can afford, and all the choices can be carried out together. Simply agreeing to trade would not guarantee the first.')
  ]}));

V.section('The model');
V.scene({id:'model',fig:'formula',w:920,scale:1,opts:{head:'An exchange economy',size:38,
    tex:R`\begin{gathered}⟦1|\langle\, \sN,\ (\pf_i)_{i\in \sN},\ e \,\rangle⟧\\[1em]⟦2|B(\pp, e(i)) = \{\, x : \pp\cdot x \le \pp\cdot e(i) \,\}⟧\end{gathered}`,
    notes:['monotone and continuous preferences over bundles of two goods; '+K('e(i)')+' is the bundle individual '+K('i')+' owns','wealth is the value of the endowment: changing prices changes everyone’s wealth']},
  beats:[
    B('An exchange economy has a finite set of individuals; ^for each of them a monotone and continuous preference over bundles of two goods; and an endowment, the bundle each individual owns.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('A price system is a pair of non-negative numbers, not both zero. ^The budget set of individual i contains the bundles worth no more than their endowment.',A('piece',2,c0,.6)),
    B('This is the one difference from lessons seven and eight, and it matters. There wealth was given. ^Here wealth is the value of what each one owns: changing prices changes both the terms of trade and everyone’s wealth. And the endowment is always affordable: anyone can choose not to trade.',A('note',1,c0,.6))
  ]});

V.section('The competitive equilibrium');
V.scene({id:'cedef',fig:'formula',w:920,scale:1,opts:{head:'Competitive equilibrium',size:34,
    tex:R`\begin{gathered}⟦1|\aA(i) \text{ is optimal for } \pf_i \text{ in } B(\pp, e(i)) \ \text{ for every } i⟧\\[1em]⟦2|\textstyle\sum_i \aA(i) = \sum_i e(i)⟧\end{gathered}`,
    notes:['optimality: everyone chooses the best they can afford','feasibility: what is given out is exactly what there is']},
  beats:[
    B('A competitive equilibrium is a pair, a price system p and an assignment a, ^such that every individual’s bundle is optimal in their budget set,',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('^and the assignment is an allocation: it distributes exactly what there is.',all(A('piece',2,c0,.6),A('note',1,c0,.6))),
    B('In equilibrium everyone sees the same prices, and everyone chooses as if their choice did not affect them. That is reasonable when individuals are many; with two, as on the island, it is a useful fiction. And doubling all prices changes no budget set, so the equilibrium allocation does not change.')
  ]});

V.section('One market is enough');
V.scene({id:'onemarket',fig:'formula',w:920,scale:1,opts:{head:'An exercise from the slides',size:36,
    tex:R`\begin{gathered}⟦1|e(1) = (1,\,0) \qquad e(2) = (0,\,100) \qquad \pd = 1⟧\\[1em]⟦2|\tfrac23 + \frac{100}{3\pu} = 1 \;\;\Rightarrow\;\; \pu = 100⟧\end{gathered}`,
    notes:['if everyone spends the value of their endowment and one market clears, the other clears too','the same utilities as on the island','an apple, very rare, is worth a hundred bananas']},
  beats:[
    B('On the island we made the apple market clear, and the banana market cleared on its own. It is no accident. If everyone spends exactly the value of their endowment, and one market clears, so does the other, as long as prices are positive. To compute an equilibrium, it is enough to find a price at which one market clears.',A('note',0,0,.6)),
    B('An exercise from the slides: the same utilities, ^but now the first individual has one apple and the second a hundred bananas.',A('piece',1,c0,.6)),
    B('The demands for apples are two thirds and a hundred over three p one. ^They add up to the single apple when p one is a hundred.',all(A('piece',2,c0,.6),A('note',1,0,.5))),
    B('The first individual ends up with two thirds of an apple and a hundred over three bananas, the second with one third of an apple and two hundred over three bananas. ^The apple, very rare, is worth a hundred bananas; on the island it was worth one.',A('note',2,c0,.6))
  ]});

V.section('Does an equilibrium always exist?');
V.scene(V.pg('z10',{id:'excess',w:880,init:V=>V.hideQ('.zA','.zB','.zE'),
  beats:[
    B('Fix the price of good two at one, and call excess demand for good one how much more of it is asked for than there is. If each demand is continuous, if at a very low price everyone asks for more than they own, and at a very high price for less, ^then an equilibrium exists.',V.inC('.zE',c0,.6)),
    B('The idea is the intermediate value theorem: excess demand is continuous, positive at low prices and negative at high ones, ^so somewhere it is zero. At that price the market for good one clears, and so does the other.',V.ringC('.zE circle',c0,{hold:3})),
    B('On the island, Ann’s excess demand for apples is always minus two, ^Bob’s is two over r. ^Their sum, two over r minus two, crosses zero at r equal to one. The island does not satisfy the assumptions, since Ann never asks for more apples than she has, yet an equilibrium exists: the assumptions are sufficient, not necessary.',
      all(V.inC('.zA',0,.7),V.inC('.zB',c0,.7),V.ringC('.zE circle',c1,{hold:3})))
  ]}));

V.section('The invisible hand wastes nothing');
V.scene({id:'welfare',fig:'formula',w:920,scale:1,opts:{head:'First welfare theorem',size:38,
    tex:R`\begin{gathered}⟦1|(\pp, \aA) \text{ competitive equilibrium}⟧\\[.6em]⟦2|\Longrightarrow\;\; \aA \text{ is Pareto stable}⟧\end{gathered}`,
    notes:['in equilibrium no allocation makes someone better off without making someone worse off','it fails with externalities: when someone’s consumption touches someone else’s well-being']},
  beats:[
    B('Every competitive equilibrium allocation of an exchange economy ^is Pareto stable. It is the first fundamental theorem of welfare economics.',all(A('piece',1,0,.6),A('piece',2,c0,.7))),
    B('The invisible hand, the image Adam Smith used for a market that coordinates private interests, ^is efficient in the sense of lesson nine: no reallocation makes someone better off without making someone worse off.',A('note',0,c0,.6)),
    B('Why? If an allocation y dominated the equilibrium, each bundle in y would cost at least as much as the endowment, and the improved one strictly more, otherwise it would have been chosen. Adding up, y would be worth more than everything there is. But y distributes exactly what there is: a contradiction.'),
    B('The theorem rests on one assumption: everyone cares only about their own bundle. ^With an externality, when someone’s consumption touches someone else’s well-being, the result can fail.',A('note',1,c0,.6))
  ]});

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:900,scale:1,opts:{gap:22,lines:[['kick','If one thing stays with you'],['big','Everyone chooses the best at common prices,<br>and the markets <em>clear</em>.'],['p','Without externalities, the result is Pareto stable. Here the first partial ends.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^in a competitive equilibrium everyone chooses the best at common prices, and markets clear. ^Without externalities, the result is Pareto stable. Here ends the material of the first partial exam.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 11'],['big','Game theory: other people’s choices<br>become part of the problem.']]},
  beats:[
    B('So far everyone chose taking the world as given. With game theory, other people’s choices become part of the problem.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
