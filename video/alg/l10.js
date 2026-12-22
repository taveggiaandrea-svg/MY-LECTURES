/* Algoritmi, lezione 10, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC,scorri,passo}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
/* molti pulsanti di fila, uno ogni s secondi a partire dalla parola segnata */
const fila=(L,i,s)=>all(...L.map((t,k)=>pressC(t,V.c(i,k*s))));

V.lesson({n:10,title:'Does always taking the best piece work?',subject:'Algorithms',poster:['kruskal',.97]});

V.section('Introduction');
V.titleScene(10,'Does always taking the best piece work?','Connect eleven cities, give change with few coins, visit everybody and go home. The same instinctive move, three different endings.','Lesson ten. Does always taking the best piece work?');
V.scene(V.pg('a10citta',{id:'cities',w:900,init:V.LATO,
  beats:[
    B('Today we try the simplest strategy there is: at every step take what looks best right now, and never go back. It is called greedy. First problem: eleven cities to connect with cables. Every cable costs its length, and you can go from one city to another in several hops.'),
    B('^Lay the cables one at a time. Cities of the same color are already connected. ^If a cable closes a cycle, one is too much: ^remove it, and everything is still connected.',{run:all(tocchi(['n8','n10','n6','n8','n4','n6','n4','n2','n2','n1','n1','n0','n4','n3','n3','n5','n5','n7','n7','n9'],c0,.28),tocchi(['n3','n2'],c1,.5),tocchi(['n3','n2'],c2,.5)),min:12.4}),
    B('So the best network is connected and has no cycles. It is a spanning tree: a tree that touches every vertex. With n vertices it always has n minus one edges. The shortest one is the minimum spanning tree. Here it measures nineteen point three one.')
  ]}));

V.section('Kruskal: the lightest, unless it closes a cycle');
V.scene(V.pg('a10kruskal',{id:'kruskal',w:900,init:V.LATO,
  beats:[
    B('This graph has only seven vertices, and yet one hundred and forty-four different spanning trees. Trying them all is not a method. In 1956 Joseph Kruskal proposes the most obvious thing: sort the edges by weight, and take each one, unless it closes a cycle.'),
    B('The colors tell which pieces are already joined. ^The first four edges join different colors: take them all. ^The next two have both ends of the same color: skip. ^Then take two more.',{run:all(fila(['Take','Take','Take','Take'],0,1),fila(['Skip','Skip'],1,1.2),fila(['Take','Take'],2,1)),min:15}),
    B('Six edges, seven vertices, weight twenty-five. The other edges are not even looked at. Almost all the cost is in sorting the edges: m log m.')
  ]}));

V.section('When greed is wrong');
V.scene(V.pg('a10cassiere',{id:'cashier',w:900,init:V.LATO,
  beats:[
    B('It is almost too simple to be right. And the suspicion is healthy, because elsewhere the same move fails. A cashier always gives back the largest coin that fits. With these coins, one, five, ten and twenty-five, the result is always the minimum number of coins.'),
    B('It really happened: from 1875 the United States had ^a coin of twenty cents. Now fifteen amounts out of a hundred are wrong, in red. For forty cents the greedy cashier gives twenty-five, ten and five. Two coins of twenty were enough.',{run:pressC('20',c0),min:14}),
    B('The smallest system that fails ^has coins of one, three and four. ^To pay six, the greedy cashier takes four, one, one. But three and three are enough.',{run:all(fila(['5','10','20','25','3','4'],0,.4),tocchi(['r6'],c1,1)),min:11}),
    B('A greedy algorithm is a promise, not a proof. For coins it depends on the coins. For trees, instead, it is always right. Why?')
  ]}));

V.section('A swap that never makes things worse');
V.scene(V.pg('a10scambio',{id:'swap',w:900,init:V.LATO,
  beats:[
    B('Take any spanning tree, even a terrible one. This is the heaviest: forty-eight. ^Add the lightest edge, C F. Between its two ends there was already a road, so exactly one cycle closes. ^Now remove another edge of the cycle, F G. It is a spanning tree again, and we save ten.',{run:all(tocchi(['e0'],c0,1),tocchi(['e10'],c1,1)),min:17}),
    B('If the edge you add is the lightest of all, the swap never makes the weight worse. So there is a minimum spanning tree with that edge inside: taking it is a safe choice.'),
    B('^Three more swaps, and we are at the minimum, twenty-five. With coins this swap does not exist: no best way to pay six contains the four.',{run:tocchi(['e1','e9','e2','e5','e6','e8'],c0,1),min:10}),
    B('And the edges after the first one? Merge its two ends into a single vertex, as in lesson five. It is the same problem with one vertex less, and the first move is safe again.')
  ]}));

V.section('Visit everybody and go home');
V.scene(V.pg('a10giro',{id:'tour',w:900,init:V.LATO,
  beats:[
    B('Same cities, another question: ^the shortest closed tour that visits each one exactly once. It is the travelling salesman problem. This is the best tour: twenty-four point two two.',{run:tocchi(['n4','n6','n8','n10','n9','n7','n5','n3','n0','n1','n2'],c0,.55),min:12}),
    B('With eleven cities there are more than one point eight million possible tours. With sixty, about as many as the atoms in the universe. And nobody knows a fast method: the problem is [NP-hard|N P hard], at least as difficult as the [3-SAT|three sat] of lesson six.')
  ]}));
V.scene({id:'approx',fig:'formula',w:920,scale:1,opts:{head:K(R`\alpha`)+'-approximation',size:54,
    tex:R`⟦1|\alg \;\le\; \alpha \cdot \opt⟧`,
    notes:['fast, and on every input at most '+K(R`\alpha`)+' times the best tour','but we do not know '+K(R`\opt`)]},
  beats:[
    B('So let us change the request. Not the best tour, but one that surely is not much worse. ^An algorithm is an alpha approximation if it is fast, and on every input its tour is at most alpha times the best one.',all(A('piece',1,c0,.6),A('note',0,V.c(0,2),.6))),
    B('^There is a problem: we do not know the best one. How can we compare with it?',A('note',1,c0,.6))
  ]});

V.section('The tree hidden inside the tour');
V.scene(V.pg('a10dentro',{id:'inside',w:820,init:V.LATO,
  beats:[
    B('You do not need to know it. You need something that you can compute, and that surely is below. Take the best tour, whatever it is, in green, and cut one edge. What is left touches every city and has no cycles: it is a spanning tree. So it cannot beat the minimum.'),
    B('^Cut another edge, even the longest: what is left measures twenty point six six. The minimum spanning tree, in blue, is still shorter.',{run:tocchi(['e6'],c0,1),min:9})
  ]}));
V.scene({id:'below',fig:'formula',w:920,scale:1,opts:{head:'A bound from below',size:46,
    tex:R`⟦1|\text{MST} \;\le\; \opt - \text{one edge}⟧⟦2|\;<\; \opt⟧`,
    notes:['the tree takes a moment to compute, and is always below the best tour']},
  beats:[
    B('^The minimum spanning tree is at most the best tour minus one edge, ^so it is less than the best tour. We compute it in a moment. Now we only have to turn it into a tour without making it much longer.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,V.c(1,1.5),.6)))
  ]});

V.section('Twice the tree, then the shortcuts');
V.scene(V.pg('a10cammino',{id:'double',w:900,init:V.LATO,
  beats:[
    B('Double every edge of the tree. Now all the degrees are even, and in lesson two we saw that then there is a tour that uses every edge exactly once. It is like walking all around the tree, and it measures twice the tree.'),
    B('^In orange the walk. When the next city was already visited, we skip it, and we go straight to the first new one: the shortcuts, in pink. At the end the walk is thirty-eight point six two, and the tour thirty-two point nine six.',{run:scorri(0,20,c0,12),min:15.5}),
    B('^Skipping never makes the road longer, because going straight is never longer than passing through somewhere else. It is the triangle inequality. Our tour is one point three six times the best one.',{run:passo(21,c0),min:10})
  ]}));
V.scene({id:'two',fig:'formula',w:920,scale:1,opts:{head:'Double tree',size:50,
    tex:R`⟦1|\alg \;\le\; 2 \cdot \text{MST}⟧⟦2|\;\le\; 2 \cdot \opt⟧`,
    notes:['on every input, even where nobody will ever know '+K(R`\opt`),'without the triangle inequality no guarantee is possible, unless P = NP']},
  beats:[
    B('Put the facts in a row. ^The tour is at most twice the tree, ^and the tree is below the best tour. So we are never more than twice the best, on any input.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,V.c(1,2.5),.6))),
    B('^And without the triangle inequality? Then no guarantee is possible: with lengths one and enormous, any guarantee would also tell us if a graph has a cycle through every vertex, and that is [NP-hard|N P hard].',A('note',1,c0,.6))
  ]});

V.section('From 2 to 3/2');
V.scene(V.pg('a10dispari',{id:'odd',w:900,init:V.LATO,
  beats:[
    B('Doubling everything was a waste. It was only needed to make the degrees even, and almost all of them already were. The odd ones, in orange, are four: always an even number. So let us fix only those, in pairs.'),
    B('^One pairing. All the degrees are even, but we can spend less. ^This is the shortest: seven point two seven.',{run:all(tocchi(['n0','n10'],c0,.6),tocchi(['n0','n4'],c1,.6)),min:9}),
    B('Then the same shortcuts as before, ^and here is the tour. In this case, by luck, it is exactly the best one. This is the algorithm by Christofides, from 1976.',{run:pressC('the tour',c0),min:10})
  ]}));
V.scene({id:'half',fig:'cards',w:920,opts:{cols:3,head:'At most '+K(R`\tfrac{3}{2}\,\opt`),headOn:true,items:[
    {k:'The tree',h:'At most '+K(R`\opt`),d:'as before',c:C.blue},
    {k:'The pairs',h:'At most '+K(R`\opt/2`),d:'the best tour, only on the odd cities, is two pairings: the shorter is at most half',c:C.orange},
    {k:'2020',h:'Karlin, Klein, Oveis Gharan',d:'the first ones below 3/2, by about '+K(R`10^{-36}`),c:C.green}]},
  beats:[
    B('Why three halves? ^The tree costs at most the best tour. ^For the pairs, take the best tour and skip the even cities: a cycle on the odd ones, not longer than before. Its edges, one yes and one no, form two pairings, and the shorter is at most half.',all(A('card',0,c0,.6),A('card',1,c1,.6))),
    B('For forty-four years nobody did better. ^In 2020 three researchers went below three halves. By about ten to the minus thirty-six.',A('card',2,c0,.6))
  ]});

V.section('In short');
V.scene({id:'recap',fig:'cards',w:920,opts:{cols:3,items:[
    {k:'Kruskal',h:'Minimum spanning tree: exact',d:'the key is a swap. On the 11 cities, 19.31',c:C.blue},
    {k:'Double tree',h:'Tour: at most 2 times the best',d:'the key is the tree below the tour. On the 11 cities, 32.96',c:C.pink},
    {k:'Christofides',h:'Tour: at most 3/2 of the best',d:'the key is pairing the odd cities. On the 11 cities, 24.22',c:C.green}]},
  beats:[
    B('In short. ^Kruskal is greedy and exact, thanks to a swap. ^Double tree is at most twice the best tour, because the tree is below it. ^Christofides goes down to three halves, by pairing only the odd cities.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});
V.chiusura({big:'To be sure you are close to the best,<br>you <em>do not need to know</em> the best.',mid:'You need something you can compute, and that surely is below it.',
  say:'If one thing stays with you from this lesson, let it be this: ^to be sure you are close to the best, you do not need to know the best. ^You need something you can compute, and that surely is below it.',
  n:'Lesson 11',next:'Billions of data pass only once.<br>How many different ones did you see?',nextSay:'In lesson eleven the data pass in front of you only once, and there are billions of them. How many different ones did you see?'});
})();
