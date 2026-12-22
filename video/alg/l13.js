/* Algoritmi, lezione 13, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC,scorri,passo}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw,volte=(k,n)=>Array(n).fill(k);

V.lesson({n:13,title:'Who goes where, spending as little as possible?',subject:'Algorithms',poster:['prices',.97]});

V.section('Introduction');
V.titleScene(13,'Who goes where, spending as little as possible?','An algorithm that finds the best assignment, together with the proof that no better one exists.','Lesson thirteen. Who goes where, spending as little as possible?');
V.scene(V.pg('a13assegna',{id:'assign',w:900,init:V.LATO,
  beats:[
    B('In lesson eight we only asked if a complete matching exists. Now every pair has a cost. Four people, in the rows, four new places, in the columns, and a number that says how unsuitable each pair is. One place each, with no duplicates.'),
    B('^If each person, in order, takes the cheapest free place, we spend twenty-seven. ^But there is an assignment that costs fourteen. It is called a minimum cost perfect matching.',{run:all(pressC('Let greedy',c0),tocchi(['c00','c11','c22','c33'],c1,.5)),min:12}),
    B('With four people there are twenty-four possibilities. With twenty, more than two billion billions. How do we find the best one, without trying them all?')
  ]}));

V.section('Greedy can pay as much as you like');
V.scene(V.pg('a13ingordo',{id:'greedy',w:900,init:V.LATO,
  beats:[
    B('Two people are enough to tear greedy to pieces. The first one takes the place that costs one, instead of two. The second is left with a place that costs C. Greedy pays nine, the best is four.'),
    B('^And if C grows? Greedy pays sixty-one, and the best is still four. Saving one at the beginning costs C later. There is no guarantee like the one for the tours: the ratio grows without limit. Whoever chooses must be able to go back.',{run:sldC('cost C',8,60,c0,3),min:14})
  ]}));

V.section('What if a person could be split in half?');
V.scene(V.pg('a13frazione',{id:'split',w:900,init:V.LATO,
  beats:[
    B('There is a road that seems absurd. Let us allow fractions: half of the first person in one place, and half in the other. The only rule is that every person, and every place, adds up to one. Now the cost is six point five.'),
    B('^Move the fraction. The cost is a straight line, and a line has its minimum at one end. There, nobody is split.',{run:sldC('x',50,0,c0,3),min:9})
  ]}));
V.scene({id:'lp',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Linear program',h:K(R`\min \sum_{uv} \cc_{uv}\,x_{uv}`),d:'every vertex adds up to 1, and '+K(R`x \ge 0`)+'. The corner solutions are made of 0 and 1',c:C.green},
    {k:'Min-cost flow',h:'One liter of water for each person',d:'the pipes in the middle are paid by the liter. A place for three people is a pipe of three liters',c:C.blue}]},
  beats:[
    B('It is a linear program: ^linear costs and linear constraints, and there are very fast programs for those. For these matchings the corner solutions are always made of zeros and ones. The absurd question gives a sensible answer.',A('card',0,c0,.6)),
    B('^Or you can see it as water, as in lesson five. One liter for each person, one for each place, and the pipes in the middle have a price. Among all the maximum flows, we want the cheapest.',A('card',1,c0,.6))
  ]});

V.section('A path to reverse');
V.scene(V.pg('a13aumenta',{id:'augment',w:900,init:V.LATO,
  beats:[
    B('Now let us build an algorithm of our own. First, without costs. Three pairs are made, in blue. One person and one place are alone, in orange, and they are not connected to each other. But we can make a round of swaps.'),
    B('^Start from the free person. A dashed edge, a blue one, a dashed one, and so on, until the other free vertex. Three dashed edges, and two blue ones.',{run:tocchi(['n0','n4','n1','n6','n3','n7'],c0,1),min:11}),
    B('It is called an augmenting path. ^Reverse it: what was dashed becomes a pair, and what was a pair is undone. Now there are four pairs.',{run:pressC('Reverse',c0),min:9})
  ]}));
V.scene({id:'lemma',fig:'text',w:900,scale:1,opts:{gap:24,lines:[['kick','Lemma'],['big','A matching has the maximum number of pairs'],['big','if and only if there is <em>no augmenting path</em>.'],['mid','Overlap a larger matching: paths and cycles that alternate, and one path has an edge more.']]},
  beats:[
    B('And if there is no such path? ^Then the matching ^is already as large as possible.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6))),
    B('Why? ^Suppose a larger matching exists, and lay it over ours. What is left are paths and cycles where the two alternate. The larger one has more edges, so at least one path starts and ends with its edges. That is an augmenting path.',A('line',3,c0,.6))
  ]});

V.section('The tree that searches, and knows when to give up');
V.scene(V.pg('a13albero',{id:'tree',w:900,init:V.LATO,
  beats:[
    B('Finding the path by eye is not a method. Start from a free person, person one. Add every place they can reach, and right after it the person who occupies it: that person could perhaps move. A tree grows, on the right.'),
    B('Here it is stuck. And it has counted something precise: three people, in blue, know only two places, in pink. There is no way to settle them all, so no perfect matching exists. The failure is a proof, as in lesson six.'),
    B('^Add one edge, from person three to place four, which is free. The tree arrives there, and the yellow path is an augmenting path.',{run:tocchi(['n2','n7'],c0,1),min:9})
  ]}));

V.section('Prices that prove');
V.scene(V.pg('a13prezzi',{id:'prices',w:880,init:V.LATO,
  beats:[
    B('The costs come back. And with them the question of lesson ten: how can we be sure that an assignment is the best, without trying them all? We need something we can compute, that stays below. Give a number to every person and to every place. One rule only: for every pair, the sum of the two numbers does not exceed the cost.'),
    B('^Raise the numbers. In small, what is missing to reach the cost: when it is zero, the box is yellow, and it is called tight. The numbers add up to twelve. And any assignment uses every row and every column once, so it costs at least twelve.',{run:tocchi([...volte('u0p',3),'u1p',...volte('u2p',2),'v1p',...volte('v2p',5)],c0,.45),min:17}),
    B('^Now choose only yellow boxes. The cost is twelve, exactly the sum. The bound from below and the cost touch each other: nothing better can exist.',{run:tocchi(['c01','c10'],c0,1),min:10})
  ]}));
V.scene({id:'duality',fig:'formula',w:920,scale:1,opts:{head:'LP duality',size:42,
    tex:R`⟦1|\text{cost of any matching} \;\ge\; \sum_v \yy_v⟧⟦2|\;=\; \text{cost of ours}⟧`,
    notes:['the numbers are the variables of a second linear program, the twin of the first']},
  beats:[
    B('^Any matching costs at least the sum of the numbers, ^and ours costs exactly that. ^It is called duality: the numbers solve a second linear program, the twin of the first, and the two have the same best value.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,c2,.6)))
  ]});

V.section('The Hungarian algorithm');
V.scene({id:'delta',fig:'formula',w:920,scale:1,opts:{head:'When the tree is stuck',size:38,
    tex:R`⟦1|\del = \min_{u \in B,\; v \notin A} \big( \cc_{uv} - \yy_u - \yy_v \big)⟧\qquad⟦2|\yy_B \mathrel{+}= \del⟧\quad⟦3|\yy_A \mathrel{-}= \del⟧`,
    notes:['the pairs already made stay tight, and the total goes up by '+K(R`\del`)]},
  beats:[
    B('Now the pieces fit together. Look for augmenting paths using only tight edges. When the tree gets stuck, change the numbers just enough to create a new tight edge. ^Delta is the smallest thing missing. ^The people in the tree go up by delta, ^the places in the tree go down.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('piece',3,c2,.6))),
    B('^The pairs already made stay tight, because one side goes up and the other goes down. And there is one person more than the places, so the total always goes up by delta.',A('note',0,c0,.6))
  ]});
V.scene(V.pg('a13ungherese',{id:'hungarian',w:880,init:V.LATO,
  beats:[
    B('The same problem, from the start. All the numbers are zero. ^Person one: the smallest thing missing is three. Raise it by three, and the first pair is made.',{run:scorri(0,4,c0,5),min:12}),
    B('^Person two: raise it by one, but that place is taken. So person one enters the tree too. Raise both, lower the place: a new yellow box appears. Reverse the path, and there are two pairs.',{run:scorri(4,10,c0,10),min:15}),
    B('^Person three goes through the same steps. The tree grows, the numbers change, until its box with a free place becomes tight: three pairs. Cost twelve, sum twelve. Finished, and with a proof.',{run:scorri(10,18,c0,10),min:15})
  ]}));
V.scene({id:'time',fig:'text',w:900,scale:1,opts:{gap:24,lines:[['kick','How long it takes'],['big','At most '+K(R`\kk`)+' paths, with at most '+K(R`\kk`)+' updates each'],['big',K(R`O(\kk^2(|E| + \kk))`)]]},
  beats:[
    B('With k people you need at most k augmenting paths, ^and between one and the next at most k updates of the numbers. ^The time is polynomial: no trace of the two billion billions.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});

V.section('In short');
V.scene({id:'recap',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Augmenting path',h:'Reverse it: one pair more',d:'if there is none, the pairs are the maximum',c:C.yellow},
    {k:'Alternating tree',h:'Looks for the path',d:'if it gets stuck, too many people for too few places',c:C.blue},
    {k:'Linear program',h:'Fractions, or water',d:'the best solution is already whole',c:C.green},
    {k:'Hungarian algorithm',h:'Tight paths, then change the prices',d:'cost equal to the sum of the prices: it is the best',c:C.pink}]},
  beats:[
    B('In short. ^An augmenting path gives one pair more. ^The tree looks for it, and when it gets stuck it proves that it does not exist. ^A linear program finds the best with fractions, and the fractions disappear. ^And the Hungarian algorithm uses the prices, and leaves you with a proof.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6),A('card',3,c3,.6)))
  ]});
V.chiusura({big:'The best solution can come<br>with a <em>short proof</em>.',mid:'Prices that no other assignment can beat.',
  say:'If one thing stays with you from this lesson, let it be this: ^the best solution can come with a short proof. ^Prices that no other assignment can beat.',
  n:'Lesson 15',next:'People arrive one at a time,<br>and you must decide at once.',nextSay:'So far we have always seen all the data before deciding. In lesson fifteen people arrive one at a time, and you must decide at once.'});
})();
