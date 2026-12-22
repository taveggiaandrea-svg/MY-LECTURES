/* Algoritmi, lezione 8, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pr=pressC;

V.lesson({n:8,title:'Can a determinant find a job for everybody?',subject:'Algorithms',poster:['grid',.98]});

V.section('Introduction');
V.titleScene(8,'Can a determinant find a job for everybody?','Put a variable on every edge of a graph, compute a determinant at a random point: the result says whether everyone can be paired.','Lesson eight. Can a determinant find a job for everybody?');
V.scene(V.pg('a8griglia',{id:'grid',w:820,init:V.LATO,
  beats:[
    B('In lesson seven a random point was enough to tell apart two polynomials of one variable. And if the variables are two, or two hundred? Let us start from a suspicious formula: someone claims that a plus b, cubed, equals a cubed plus b cubed.'),
    B('Every box is a choice of a and b. ^Here one side gives one, the other seven: the formula is false, and anybody can check it. ^Here, instead, both sides give zero. ^Here twenty-seven, on both sides.',{min:10,run:all(tocchi(['c2_-1'],c0,1),tocchi(['c2_-2'],c1,1),tocchi(['c0_3'],c2,1))}),
    B('One disagreement is a proof. Agreement is only a hint: maybe the formula is true, maybe you were unlucky. How many boxes deceive? ^Let us try them all: nineteen out of forty-nine.',{run:(u,t)=>{const t0=V._b.cues[0]*V._b.audio;if(t<t0&&u<1)return false;const tot=49,k=u>=1?tot:Math.min(tot,Math.floor((t-t0)/.07)+1);V._k8=V._k8||0;if(V._k8>=k)return false;while(V._k8<k){const i=V._k8++;V.tap('[data-t="c'+(i%7-3)+'_'+(3-Math.floor(i/7))+'"]')}return true},min:11}),
    B('That is why the point must be chosen at random. If someone knows in advance where you will look, they can build a false formula that works right there.')
  ]}));

V.section('Short formulas, endless expansions');
V.scene({id:'short',fig:'formula',w:940,scale:1,opts:{head:'A true identity',size:32,
    tex:R`⟦1|(1+x_1)^2 \cdots (1+x_{\nn})^2⟧⟦2|\;=\; (1+2x_1+x_1^2) \cdots (1+2x_{\nn}+x_{\nn}^2)⟧`,
    notes:['about '+K(R`4\nn`)+' symbols on each side, but '+K(R`3^{\nn}`)+' terms when expanded']},
  beats:[
    B('Why not expand everything, and compare term by term? Look at this identity. ^On the left, n squares. ^On the right, n brackets with three pieces each. A few symbols. But if you expand, at every bracket you choose one of the three pieces: the terms become three to the n.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,V.c(1,2.5),.6)))
  ]});
V.scene(V.pg('a8espandi',{id:'expand',w:900,init:V.LATO,
  beats:[
    B('In green the symbols of the formula, in red the terms of the expansion. With twelve variables: forty-eight symbols, and half a million terms.'),
    B('^With thirty-seven variables, the terms are more than the seconds since the Big Bang. The formula has one hundred and forty-eight symbols, and computing it at a point takes a few hundred operations.',{run:sldC('variables',12,37,c0,4),min:10})
  ]}));
V.scene({id:'lemma',fig:'formula',w:920,scale:1,opts:{head:'Schwartz and Zippel lemma',size:44,
    tex:R`⟦1|\Pr[\,P(r_1, \ldots, r_{\nn}) = 0\,]⟧⟦2|\;\le\; \frac{\dd}{|\Ss|}⟧`,
    notes:[K(R`\dd`)+' is the total degree: the largest sum of exponents in a term',K('P')+' is not always zero; each coordinate is random in '+K(R`\Ss`)+', independent of the others','in the grid: '+K(R`\dd = 3`)+', '+K(R`|\Ss| = 7`)+', at most '+K(R`3/7 = 43\%`)]},
  beats:[
    B('So the only question is how much we risk. ^The total degree is the largest sum of exponents in a term: for x one squared times x two, it is three.',A('note',0,c0,.6)),
    B('The lemma of Schwartz and Zippel says: ^take a polynomial that is not always zero, and compute it at a point with random coordinates, taken from a set S. ^It is zero with probability at most the degree, divided by the size of S.',all(A('piece',1,c0,.6),A('note',1,c0,.6),A('piece',2,c1,.6))),
    B('^In our grid the degree is three and the possible values are seven: at most forty-three percent. We had counted nineteen out of forty-nine, thirty-nine percent. The number of terms, even when it is astronomical, does not appear in the guarantee.',A('note',2,c0,.6))
  ]});
V.scene({id:'proof',fig:'cards',w:920,opts:{cols:2,head:'Collect the powers of '+K('x_1')+': the highest is '+K(R`x_1^k \cdot q(x_2, \ldots)`),headOn:true,items:[
    {k:'First way to fail',h:K('q')+' vanishes at the chosen point',d:'one variable less, degree at most '+K(R`\dd - k`)+': probability at most '+K(R`(\dd-k)/|\Ss|`),c:C.blue},
    {k:'Second way to fail',h:K('q')+' does not vanish, but the point is a root',d:'a polynomial in '+K('x_1')+' of degree '+K('k')+': probability at most '+K(R`k/|\Ss|`),c:C.pink}]},
  beats:[
    B('Why is it true? One variable at a time. With a single variable it is the rule of the roots. With more, collect the powers of x one, and look at the highest, x one to the k, multiplied by a polynomial q in the other variables. ^Either q vanishes at the chosen point, ^or it does not, and then the point must be one of k roots. Add the two risks: d over the size of S.',all(A('card',0,c0,.6),A('card',1,c1,.6))),
    B('One warning: if we work with remainders, the divisor must be prime. With twelve, three times four gives zero, and nobody is zero. That is why we always work modulo a prime.')
  ]});

V.section('A job for each');
V.scene(V.pg('a8tabella',{id:'jobs',w:860,init:V.LATO,
  beats:[
    B('Now the twist. Three people, one, two, three. Three jobs, a, b, c. The edges say who can do what. Can everybody have a different job? A set of edges that touches every vertex exactly once is called a perfect matching.'),
    B('Make a table: a row for each person, a column for each job. Where there is an edge, put a variable of its own. Elsewhere, zero. Its determinant is a sum of six pieces, one for each way of choosing one box per row and per column.'),
    B('But one box per row and per column is one person per job. ^This piece goes through a zero, and disappears. ^This one is alive: three real edges, a perfect matching. And different matchings use different variables, so they cannot cancel out.',{run:all(tocchi(['p1'],c0,1),tocchi(['p3'],c1,1)),min:12}),
    B('^Remove the edge between three and c: one piece is left. ^Remove the edge between one and b: no piece alive. The determinant is zero, and someone is left without a job.',{run:all(tocchi(['c22'],c0,1),tocchi(['c01'],c1,1)),min:10})
  ]}));
V.scene({id:'edmonds',fig:'text',w:880,scale:1,opts:{gap:24,lines:[['kick','The determinant and the graph'],['big','The determinant of the table is the zero polynomial'],['big','if and only if the graph has <em>no perfect matching</em>.']]},
  beats:[
    B('In one sentence: ^the determinant of the table is the zero polynomial, ^if and only if the graph has no perfect matching.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});

V.section('Ask the determinant');
V.scene({id:'lovasz',fig:'cards',w:920,opts:{cols:3,head:'Lovász, 1979',headOn:true,items:[
    {k:'Do not write it',h:'Up to '+K(R`\nn!`)+' pieces',d:'the polynomial is impossible to write down',c:C.red},
    {k:'Compute it',h:'At a random point, modulo a prime '+K(R`\pq > 2\nn`),d:'a determinant of numbers costs '+K(R`O(\nn^3)`),c:C.green},
    {k:'Read it',h:'Not zero: the matching exists',d:'zero: probably not. Error at most '+K(R`\nn/\pq`)+', less than one half',c:C.yellow}]},
  beats:[
    B('Writing that polynomial is impossible: ^with n people it can have n factorial pieces. ^But computing it at one point is easy: the determinant of a table of numbers costs of the order of n cubed. This is the algorithm by [László Lovász|Laslo Lovahss]: a random value for every edge, modulo a prime.',all(A('card',0,c0,.6),A('card',1,c1,.6))),
    B('^If the result is not zero, the matching surely exists. If it is zero, probably not: the degree is n, so the error is at most n over p.',A('card',2,c0,.6))
  ]});
V.scene(V.pg('a8sfronda',{id:'prune',w:860,init:V.LATO,
  beats:[
    B('The test says yes or no. But we want to know who does what. So we insist. Here are five people and five jobs, and the determinant says that a matching exists.'),
    B('^Remove an edge, and compute the determinant again. It is not zero: that edge was not needed, away. ^Remove the next one: now it is zero. So this edge is needed, and it stays, in green.',{run:all(tocchi(['e0'],c0,1),tocchi(['e0'],c1,1)),min:12}),
    B('^We go on, one edge after the other. After fourteen determinants, five edges are left: here is the matching.',{run:tocchi(['e1','e2','e2','e2','e2','e2','e3','e3','e4','e5','e5'],c0,.8),min:12}),
    B('A yes or no question, repeated while removing one piece at a time, builds the solution. The trick is called self-reducibility, and it works for very many problems.')
  ]}));

V.section('Without two teams, the determinant lies');
V.scene(V.pg('a8segni',{id:'signs',w:900,init:V.LATO,
  beats:[
    B('Now remove the difference between people and jobs: any graph, to be divided into pairs. Rows and columns of the table are the same vertices. The obvious thing is to put the variable of an edge in both of its boxes. On this prism the answer is right.'),
    B('^But on two separate triangles it is wrong. Three is odd, so no matching exists, and yet the determinant is not zero.',{run:pr('two triangles',c0),min:8}),
    B('William [Tutte|Tut] puts ^a minus below the diagonal, in pink. And the lie disappears: three determinants, all zero. How can a sign know all this?',{run:pr('minus',c0),min:9})
  ]}));

V.section('Odd cycles cancel out');
V.scene(V.pg('a8cicli',{id:'cycles',w:860,init:V.LATO,
  beats:[
    B('A piece of the determinant sends every vertex to another one, and every vertex is reached once. Follow the arrows: sooner or later you are back where you started. So every piece is a way to cover the graph with cycles. A cycle of two is one edge, back and forth.'),
    B('Every arrow from a larger number to a smaller one carries a minus. ^Take a cover made of two triangles, ^and reverse one. The edges are the same, but three arrows change sign: the piece becomes the opposite of what it was, and the two cancel out.',{run:all(pr('3 + 3',c0),tocchi(['n0'],c1,1)),min:14}),
    B('^With a cycle of four, ^the arrows that change sign are four: the sign stays the same, and nothing cancels.',{run:all(pr('2 + 4',c0),tocchi(['n0'],c1,1)),min:8.2})
  ]}));
V.scene({id:'tutte',fig:'cards',w:920,opts:{cols:2,head:'Theorem (Tutte, 1947): with the signs, for any graph',headOn:true,items:[
    {k:'No matching',h:'The determinant is zero',d:'every cover has an odd cycle, and each piece has a twin that cancels it',c:C.red},
    {k:'A matching',h:'The determinant is not zero',d:'its edges back and forth give every variable squared, with coefficient 1: no other cover can produce it',c:C.green}]},
  beats:[
    B('The pieces that survive have only even cycles. And from an even cycle you get a matching: take one edge yes and one no. ^So if there is no matching, every cover has an odd cycle, everything cancels in pairs, and the determinant is zero.',A('card',0,c0,.6)),
    B('And if a matching exists, can it cancel too? ^No. Its edges, back and forth, give a product where every variable is squared, and no other cover can produce it. So with the signs the determinant never lies, on any graph.',A('card',1,c0,.6))
  ]});

V.section('In short');
V.scene({id:'recap',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Two teams',h:'A variable for each edge',d:'a piece is an assignment; nothing cancels',c:C.blue},
    {k:'Any graph',h:'A minus below the diagonal',d:'a piece is a cover with cycles; everything with an odd cycle cancels',c:C.pink}]},
  beats:[
    B('In short. ^With two teams, a variable for each edge, and nothing cancels. ^In any graph, a minus below the diagonal, and odd cycles cancel. In both cases the error is at most n over p, and only when the answer is no.',all(A('card',0,c0,.6),A('card',1,c1,.6))),
    B('Can we do without coins? For matchings yes, with a longer algorithm by Jack Edmonds. For checking formulas nobody knows: it is one of the great open problems.')
  ]});
V.chiusura({big:'A question about a graph can become<br>“is this polynomial <em>always zero</em>?”',mid:'And a point chosen at random answers that question.',
  say:'If one thing stays with you from this lesson, let it be this: ^a question about a graph can become “is this polynomial always zero?”. ^And a point chosen at random answers that question.',
  n:'Lesson 9',next:'Not even the multiplication you learned at school<br>is the fastest one.',nextSay:'We have used products and determinants as if they cost n cubed by a law of nature. In lesson nine we discover that it is not true: not even the multiplication you learned at school is the fastest one.'});
})();
