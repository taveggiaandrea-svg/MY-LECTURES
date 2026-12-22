/* Algoritmi, lezione 3, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,passo}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;

V.lesson({n:3,title:'When does a random network become one network?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(3,'When does a random network become one network?','Nobody knows the graph of friendships of a class. Let us build it with a coin, and see how far a rumor can go.','Lesson three. When does a random network become one network?');
V.scene(V.pg('a3festa',{id:'class',w:900,init:V.LATO,
  beats:[
    B('In lesson two the graph was there, ready to be walked. Now take a class of sixty students. Someone has a piece of news, and whoever knows it tells all their friends. Will it reach everybody? It depends on who is friends with whom, and that you do not know.'),
    B('So we make a model: every pair is friends at random, with the same probability. In yellow the largest group, in gray the students with no friends at all, in blue all the others.'),
    B('Now we add friendships, without removing any. ^At first there are only small groups. ^Then, in a very short space, one of them swallows almost everybody.',{run:all(sldC('friends',4,8,c0,2),sldC('friends',8,20,c1,3.4)),min:11}),
    B('With two friends each, on average, fifty-three students out of sixty are in the same group. When you add edges at random, the network does not grow gently: its nature changes all at once.')
  ]}));

V.section('One coin for each pair');
V.scene({id:'gnp',fig:'formula',w:920,scale:1,opts:{head:'The Erdős-Rényi random graph',size:44,
    tex:R`⟦1|G(\nn, \prb)⟧⟦2|\qquad\quad \mathbb{E}\big[|E|\big] \;=\; \prb \binom{\nn}{2}⟧`,
    notes:[K(R`\nn`)+' vertices; each pair is joined with probability '+K(R`\prb`)+', <b>independently</b> of all the others','there are '+K(R`\binom{\nn}{2} = \nn(\nn-1)/2`)+' pairs']},
  beats:[
    B('This is the [Erdős-Rényi|Air-dosh Raynyi] random graph, G of n and p. ^It has n vertices, and every pair is joined by an edge with probability p, independently of all the others.',all(A('piece',1,0,.6),A('note',0,c0,.6))),
    B('The pairs are n times n minus one, over two. If each of them becomes an edge with probability p, ^the average number of edges is p times the number of pairs.',all(A('note',1,.2,.6),A('piece',2,c0,.6)))
  ]});
V.scene(V.pg('a3moneta',{id:'coins',w:900,init:V.LATO,
  beats:[
    B('Take twenty students, so one hundred and ninety pairs, and p equal to zero point one. We expect nineteen edges, the yellow line.'),
    B('^Let us build five hundred graphs, and count the edges of each one. The average is nineteen, and the graphs stay close to it: from seven edges to thirty-one.',pressC('Build',c0)),
    B('The average tells us how many edges there are, but not where they are. For that, we have to look at connectivity.')
  ]}));

V.section('How fast does news travel?');
V.scene(V.pg('a3voce',{id:'rumor',w:900,init:()=>{V.LATO();V.seek(0)},
  beats:[
    B('The question “does it reach everybody?” means: is the graph connected? The question “how long does it take?” has a name too. Here are forty students, with about four friends each. The one with the white border knows the news.'),
    B('^After one round, seven people know it. ^After two, twenty-one. ^After three, thirty-five.',{run:all(passo(1,c0),passo(2,c1),passo(3,c2)),min:7.2}),
    B('^After four, only one is missing. ^After five, everybody knows.',{run:all(passo(4,c0),passo(5,c1)),min:6}),
    B('The largest number of steps needed to go from one vertex to another, always by the shortest way, is called the diameter. Here it is five. If the graph is not connected, we say it is infinite.'),
    B('With so few friends each, a few steps are enough, because at every round the number of informed people multiplies. In lesson four this remark becomes a theorem.')
  ]}));

V.section('The three ages of a random graph');
V.scene(V.pg('a3soglia',{id:'threshold',w:900,init:V.LATO,
  beats:[
    B('With sixty students the jump was a bit blurred. With two thousand vertices it becomes sharp. We write p as c over n, so that c is, more or less, the average number of friends.'),
    B('In yellow the largest group, in blue the second, in red the isolated vertices. When c is below one the groups stay tiny, of the order of log n: with c equal to one half, the largest has eleven vertices.'),
    B('^At c equal to one the largest has one hundred and thirty-one, the order of n to the two thirds.',sldC('average',5,10,c0,2)),
    B('Above one there is a single giant component, with a fixed fraction of all the vertices. ^With c equal to two it already has more than sixteen hundred vertices out of two thousand.',{run:sldC('average',10,20,c0,2.4),min:9}),
    B('But to have everybody we must wait much longer. p has to get close to log n over n, ^here c about seven point six. One vertex is still missing. ^A little further, and the network is connected.',{run:all(sldC('average',20,76,c0,2.6),sldC('average',76,85,c1,1.2)),min:12})
  ]}));

V.section('The last obstacle: those without friends');
V.scene({id:'isolated',fig:'formula',w:900,scale:1,opts:{head:'A given vertex is isolated',size:44,
    tex:R`⟦1|(1-\prb)^{\nn-1}⟧⟦2|\;\le\; e^{-\prb(\nn-1)}⟧`,
    notes:['all its '+K(R`\nn-1`)+' possible edges must be missing','because '+K(R`1 - x \le e^{-x}`)]},
  beats:[
    B('What keeps the last ones out? The red line suggests it: the isolated vertices. A vertex is isolated if all its n minus one possible edges are missing, ^and this has probability one minus p, to the power n minus one.',all(A('note',0,.3,.6),A('piece',1,c0,.6))),
    B('This power is awkward. Luckily there is an inequality that comes back all through this course: ^one minus x is at most e to the minus x. ^So we can replace the power with an exponential.',all(A('note',1,c0,.6),A('piece',2,c1,.6)))
  ]});
V.scene(V.pg('a3retta',{id:'line',w:900,init:V.LATO,
  beats:[
    B('Here it is. In the first panel, the line one minus x is in blue, and the curve e to the minus x in pink. ^The line always stays below.',{run:all(sldC('x',20,70,c0,2.2),sldC('x',70,10,V.c(0,2.6),2)),min:11}),
    B('In the second panel, everything is raised to the fiftieth power. When x is small the two curves almost coincide, and the error is always on the safe side.')
  ]}));
V.scene({id:'union',fig:'formula',w:940,scale:1,opts:{head:'Union bound',size:36,
    tex:R`⟦1|\Pr[\text{an isolated vertex}]⟧⟦2|\;\le\; \nn \cdot e^{-\prb(\nn-1)}⟧⟦3|\;=\; e^{-c}⟧`,
    notes:['at least one of many bad events: at most the <b>sum</b> of their probabilities','if '+K(R`\prb = \dfrac{\ln \nn + c}{\nn - 1}`)]},
  beats:[
    B('That was one given vertex. But the vertices are n, and a single isolated one is enough to spoil everything. ^Here comes the second tool, the union bound: the probability that at least one of many bad things happens is at most the sum of their probabilities. It is always true, even when the bad things are linked.',all(A('piece',1,.2,.6),A('note',0,c0,.6))),
    B('So we multiply by n. ^Now choose p equal to log n plus c, over n minus one: ^the factor n cancels, and what remains is e to the minus c. The log n is the price for protecting n vertices instead of one.',all(A('piece',2,.1,.6),A('note',1,c0,.6),A('piece',3,c1,.6)))
  ]});
V.scene(V.pg('a3isolati',{id:'check',w:900,init:V.LATO,
  beats:[
    B('Let us check with one hundred vertices. In yellow, the limit given by the formula. In red, how many of three hundred simulated graphs really have an isolated vertex. With c equal to zero the formula promises nothing.'),
    B('^With c equal to three, the risk is at most five percent. ^With four point seven, less than one percent.',{run:all(sldC('c',0,30,c0,1.8),sldC('c',30,47,c1,1.4)),min:8})
  ]}));

V.section('No group is left out');
V.scene({id:'groups',fig:'formula',w:920,scale:1,opts:{head:'A group of k vertices is cut off',size:44,
    tex:R`⟦1|\binom{\nn}{\kk}⟧⟦2|\,(1-\prb)^{\kk(\nn-\kk)}⟧`,
    notes:['how many groups of that size · probability that <b>all</b> the edges towards the outside are missing']},
  beats:[
    B('Having no isolated vertices is not enough: a pair could remain cut off, or a triple. ^For a group of k vertices, k times n minus k edges must all be missing. ^And there are n choose k such groups. Again, union bound: we add them all up.',all(A('piece',2,c0,.6),A('piece',1,c1,.6),A('note',0,c1,.6)))
  ]});
V.scene(V.pg('a3tagli',{id:'cuts',w:900,init:V.LATO,
  beats:[
    B('One hundred vertices. Each bar is the contribution of the groups of size k, and the scale goes in steps of a thousand. With p equal to log n over n, the total is above one hundred percent, and the calculation says nothing.'),
    B('^Let us raise p to twice that value. All the bars go down, and the total falls below one percent.',{run:sldC('multiples',10,20,c0,3),min:8}),
    B('Large groups are very many, but they have so many possible edges towards the outside that none stays cut off. Above the threshold the first bar rules, the red one: the single vertices.',V.markC(()=>[V.svgs()[0].querySelector('rect[fill="'+C.red+'"]')],.7*9,{box:true,hold:3}))
  ]}));
V.scene({id:'theorem',fig:'formula',w:920,scale:1,opts:{head:'Theorem',size:33,
    tex:R`\begin{gathered}⟦1|\prb \ge \frac{3\ln \nn}{\nn} \;\Rightarrow\; \Pr[\text{connected}] \ge 1 - \frac{e-1}{\sqrt{\nn}}⟧\\[.9em]⟦2|\prb \le \frac{\ln \nn}{2\nn-2} \;\Rightarrow\; \Pr[\text{an isolated vertex}] \ge 1 - \nn^{-0.3}⟧\end{gathered}`,
    notes:['for '+K(R`\nn`)+' large enough']},
  beats:[
    B('Putting it all together: ^if p is at least three times log n over n, the graph is connected with probability that tends to one.',A('piece',1,c0,.6)),
    B('And in the other direction, ^at half the threshold, when n is large, there is almost always an isolated vertex. The threshold is really there.',all(A('piece',2,c0,.6),A('note',0,c0,.6)))
  ]});

V.section('In short');
V.scene({id:'short',fig:'cards',w:920,opts:{cols:3,head:'The ages of '+K(R`G(\nn, \prb)`)+', with '+K(R`\prb = c/\nn`),headOn:true,items:[
    {k:'c below 1',h:'Only small groups',d:'at most of the order of '+K(R`\log \nn`),c:C.blue},
    {k:'c above 1',h:'One giant component',d:'a fixed fraction of the vertices; the others stay of the order of '+K(R`\log \nn`),c:C.yellow},
    {k:'c above ln n',h:'Connected',d:'the last to enter are the isolated vertices',c:C.green}]},
  beats:[
    B('So a random graph has three ages. ^With less than one edge per vertex, only small groups. ^Above one, a giant component. ^And only above log n is the graph connected.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});
V.chiusura({big:'A giant component appears with<br>more than <em>one</em> friend each, on average.',mid:'A connected network needs about '+K(R`\ln \nn`)+' of them,<br>because the last to enter are the isolated ones.',
  say:'If one thing stays with you from this lesson, let it be this: ^a giant component appears as soon as each vertex has, on average, more than one edge. ^But the graph becomes connected only at about log n, because the last to enter are the isolated ones.',
  n:'Lesson 4',next:'Connected does not mean well connected.<br>How easy is it to break a network?',nextSay:'Connected, however, does not mean well connected: two crowds joined by a single bridge are connected too. In lesson four we measure how easy it is to break a network.'});
})();
