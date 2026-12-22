/* Algoritmi, lezione 9, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;

V.lesson({n:9,title:'Is the multiplication you learned at school the fastest?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(9,'Is the multiplication you learned at school the fastest?','Saving one multiplication out of four seems a small thing. If you do it at every level, the exponent changes.','Lesson nine. Is the multiplication you learned at school the fastest?');
V.scene(V.pg('a9tre',{id:'three',w:880,init:V.LATO,
  beats:[
    B('For four lessons a coin has helped us. Today nothing is random, and no answer is approximate. We count multiplications, and we do one less.'),
    B('Take twelve hundred thirty-four times fifty-six hundred seventy-eight. At school you multiply every digit by every digit: sixteen small products. With n digits, n squared. Is it really necessary?'),
    B('Split every number into two halves. The four boxes are the four products between halves. The result needs three parts: the first box, the last box, and in the middle the sum of the two crossed products. ^Doing all four gives the right result.',{run:pressC('34 · 78',c0),min:12}),
    B('But look at the product of the two sums, twelve plus thirty-four, times fifty-six plus seventy-eight. ^It covers all four boxes at once. So the crossed products can be ^switched off, ^both of them: take the big product, subtract the first box and the last one, and the middle is there. Three multiplications instead of four.',{run:all(pressC('(12',c0),pressC('12 · 78',c1),pressC('34 · 56',c2)),min:16})
  ]}));

V.section('One branch less, at every level');
V.scene(V.pg('a9frattale',{id:'fractal',w:880,init:V.LATO,
  beats:[
    B('One out of four: a discount of twenty-five percent. But the three multiplications that are left are between shorter numbers, and on those we can do the same trick. And then again, down to the single digits.'),
    B('Every small square is a product between digits. In gray the school method, in yellow what is left: at every level a quarter disappears, and then a quarter of the rest. With eight digits, twenty-seven products instead of sixty-four. ^With sixty-four digits, five point six times fewer. And the ratio never stops growing.',{run:sldC('digits',3,6,c0,3.5),min:15})
  ]}));
V.scene({id:'master',fig:'formula',w:920,scale:1,opts:{head:'With '+K('a')+' pieces, each half as large',size:40,
    tex:R`⟦1|T(\nn) = a\,T(\nn/2) + O(\nn)⟧⟦2|\;\Longrightarrow\; T(\nn) = \Theta(\nn^{\log_2 a})⟧`,
    notes:[K('a = 4')+': we are back at '+K(R`\nn^2`)+', cutting alone gains nothing',K('a = 3')+': '+K(R`\nn^{1.585}`)+', Karatsuba, 1960','RSA key of 2,048 bits, 32 registers: 1,024 multiplications at school, 243 with Karatsuba']},
  beats:[
    B('This is the algorithm by Karatsuba, from 1960. The extra additions cost little. What counts is how many pieces every split creates: ^a pieces, each half as large, plus a linear amount of work. ^The total is n to the power of the logarithm of a.',all(A('piece',1,c0,.6),A('piece',2,c1,.6))),
    B('^With four pieces we are back at n squared: cutting alone gains nothing. ^With three, the exponent goes down to one point five eight five. The number of branches decides the exponent.',all(A('note',0,c0,.6),A('note',1,c1,.6))),
    B('It is not a game. ^A security key of two thousand and forty-eight bits takes thirty-two registers of the processor: one thousand and twenty-four multiplications at school, two hundred and forty-three with Karatsuba.',A('note',2,c0,.6))
  ]});

V.section('The same trick with matrices');
V.scene({id:'blocks',fig:'cards',w:900,opts:{cols:2,head:'Two matrices with '+K(R`\nn`)+' rows, cut into four blocks each',headOn:true,items:[
    {k:'The obvious way',h:'8 products between blocks',d:K(R`\log_2 8 = 3`)+': the usual '+K(R`\nn^3`)+', no gain',c:C.red},
    {k:'Strassen, 1969',h:'7 products between blocks',d:K(R`\log_2 7 = 2.807`)+': '+K(R`\nn^{2.807}`),c:C.green}]},
  beats:[
    B('Multiplying two matrices with n rows means filling n squared boxes, and every box costs n products: n cubed. ^Cut them into four blocks: you need eight products between blocks. The logarithm of eight is three. Again, no gain.',A('card',0,c0,.6)),
    B('In 1969 Volker Strassen finds ^seven products, very strange ones, from which you obtain all four blocks of the result.',A('card',1,c0,.6))
  ]});
V.scene(V.pg('a9sette',{id:'seven',w:900,init:V.LATO,
  beats:[
    B('The grid has the sixteen possible products between a block of A and a block of B. The yellow frames are what we want: the first block of the result. There must be plus one there, and nothing anywhere else. Now only M one is in the sum, and it leaves a lot of things in the wrong places.'),
    B('^Add M four. ^Subtract M five. ^Add M seven. Everything that was left over cancels, and only the two yellow boxes remain. None of these products looks useful alone. Together they give exactly the block.',{run:all(tocchi(['m3'],c0,1),tocchi(['m4','m4'],c1,.5),tocchi(['m6'],c2,1)),min:14}),
    B('Seven instead of eight, at every level. With a thousand and twenty-four rows, that is two hundred and eighty-two million products instead of a billion.')
  ]}));

V.section('Fifty years shaving a number');
V.scene(V.pg('a9omega',{id:'omega',w:880,init:V.LATO,
  beats:[
    B('If seven are enough, what is the minimum? The best possible exponent is called omega. It cannot go below two, because the boxes to fill are n squared.'),
    B('Strassen is the first point. ^In 1990 we are at two point three seven five five. ^Then more than thirty years of work, for a gain of less than five thousandths.',{run:all(sldC('result',0,3,c0,2),sldC('result',3,11,c1,3.5)),min:11}),
    B('Strassen is really used, from a few hundred rows up. The later records are not: they pay off only for matrices so large that they will never exist. They are called galactic algorithms. But omega matters all the same, because dozens of other problems cost n to the omega. Here is how.')
  ]}));

V.section('The power of a matrix counts walks');
V.scene(V.pg('a9passeggiate',{id:'walks',w:900,init:V.LATO,
  beats:[
    B('Write a graph as a table: one where there is an edge, zero where there is not. Then multiply the table by itself. The box in row one and column four adds up, over all vertices k, the ways of going from one to k, and from k to four. There are two of them: through vertex two, ^and through vertex three.',{run:pressC('Another walk',c0),min:15}),
    B('With the cube, ^the walks have three steps. ^From three to four there are six. A walk ^can go back on its steps, so counting walks is not counting paths.',{run:all(pressC('3 steps',c0),tocchi(['c23'],c1,1),pressC('Another walk',c2)),min:10}),
    B('There is one case where they coincide: three steps, ^and you are back at the start. It must be a triangle.',{run:tocchi(['c11'],c0,1),min:7})
  ]}));

V.section('Triangles without looking at triangles');
V.scene(V.pg('a9triangoli',{id:'triangles',w:900,init:V.LATO,
  beats:[
    B('So look only at the diagonal of the cube. Every triangle is counted by each of its three vertices, in both directions: six times. Here the diagonal adds up to twelve, and twelve divided by six is two. Two triangles.'),
    B('^Add the edge between one and four. The sum becomes twenty-four: four triangles. We never looked for them.',{run:tocchi(['e2'],c0,1),min:8}),
    B('Checking all the triples costs n cubed. This way, two matrix products: about n to the two point three seven. And it also works for larger groups: six people who all know each other are a triangle whose vertices are pairs of friends.')
  ]}));

V.section('All the distances at once');
V.scene(V.pg('a9seidel',{id:'seidel',w:900,init:V.LATO,
  beats:[
    B('Last question: how far apart are all the pairs of vertices? The idea by Seidel, in 1995, is to take two steps at a time. Join the vertices that were at distance two, with the dashed edges: one matrix product. All the distances are halved, rounded up. Repeat, and after a few rounds everybody is close.'),
    B('The hard part is coming back. D prime is the halved distance from vertex one. For vertex four it is one: was the true distance one, or two? The neighbors know. Add up their halved distances: three. The threshold is two, the number of neighbors times one. Three is at least two: even. The distance is two.'),
    B('^Vertex five: the halved distance is two, so three or four. The sum of the neighbors is three again, but now the threshold is four. Below the threshold: odd. The distance is three.',{run:tocchi(['n4'],c0,1),min:11})
  ]}));
V.scene({id:'why',fig:'cards',w:920,opts:{cols:2,head:'Why the comparison works',headOn:true,items:[
    {k:'Even distance',h:'No neighbor goes below '+K(R`D'`),d:'so the sum is at least the number of neighbors times '+K(R`D'`),c:C.green},
    {k:'Odd distance',h:'No neighbor goes above '+K(R`D'`)+', and one is below',d:'the one on the shortest path: the sum is strictly smaller',c:C.red}]},
  beats:[
    B('Why does it work? ^If the distance is even, one step back is still rounded up to the same number: no neighbor is smaller. ^If it is odd, nobody is larger, and the neighbor on the shortest path is smaller by one. The sums for all pairs are one more matrix product. In total, n to the omega, times log n.',all(A('card',0,c0,.6),A('card',1,c1,.6)))
  ]});

V.section('In short');
V.scene({id:'recap',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Karatsuba, 1960',h:'Two halves: 3 pieces instead of 4',d:'numbers: exponent from 2 to 1.585, with 4 additions',c:C.blue},
    {k:'Strassen, 1969',h:'Four blocks: 7 pieces instead of 8',d:'matrices: exponent from 3 to 2.807, with 18 additions',c:C.pink}]},
  beats:[
    B('In short. ^Karatsuba cuts numbers into two halves, and does three pieces instead of four. ^Strassen cuts matrices into four blocks, and does seven instead of eight. The additions increase, but they do not touch the exponent.',all(A('card',0,c0,.6),A('card',1,c1,.6)))
  ]});
V.chiusura({big:'When you split a problem,<br>look at <em>how many pieces</em> come out.',mid:'Removing one is worth more than any other optimization.',
  say:'If one thing stays with you from this lesson, let it be this: ^when you split a problem, look at how many pieces come out. ^Removing one is worth more than any other optimization.',
  n:'Lesson 10',next:'Do the most obvious thing at every step.<br>Is it perfect, or a disaster?',nextSay:'In lesson ten we try the simplest strategy of all: do the most obvious thing at every step. Sometimes it is perfect, sometimes it is a disaster. How do you tell the two cases apart?'});
})();
