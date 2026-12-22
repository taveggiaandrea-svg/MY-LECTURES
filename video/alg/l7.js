/* Algoritmi, lezione 7, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC,scorri}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,svg=()=>V.svgs()[0];

V.lesson({n:7,title:'How do you check a calculation without redoing it?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(7,'How do you check a calculation without redoing it?','A point chosen at random is almost always enough to tell two different things apart: two matrices, two words, two piles of numbers.','Lesson seven. How do you check a calculation without redoing it?');
V.scene(V.pg('a7spia',{id:'spy',w:860,init:V.LATO,
  beats:[
    B('In lessons five and six chance was used to look for an answer. Today you already have the answer: someone else gave it to you, and you do not know whether to trust it. You asked for the product of two matrices, B and C. They hand you A, and swear that A is B times C.'),
    B('To check, you could do the multiplication again, but it is about n cubed operations: all the work from scratch. Try this instead. Choose a small column z, of zeros and ones. Multiply it by A. Then multiply it by C, and the result by B. If A is right, the two results must be the same.'),
    B('Here one number in A is wrong, ^the eight in the middle. With this column, one, zero, one, the two results are equal. Everything looks right, but it is not. ^Now put a one in the second box. Fourteen against fifteen: caught.',{run:all(markC(()=>[...svg().querySelectorAll('rect')].filter(e=>e.getAttribute('x')==='58'&&e.getAttribute('y')==='68').slice(0,1),c0,{box:true,hold:2}),tocchi(['z1'],c1,1)),min:13}),
    B('If the two results are different, the matrix is surely wrong. If they are equal, maybe it is right.')
  ]}));

V.section('Three small products instead of a large one');
V.scene({id:'freivalds',fig:'formula',w:920,scale:1,opts:{head:'Freivalds, 1979',size:46,
    tex:R`⟦1|\mA\,\zz⟧⟦2|\;\overset{?}{=}\;⟧⟦3|\mB\,(\mC\,\zz)⟧`,
    notes:['the secret is in the brackets: only matrix times column, three times','if '+K(R`\mA \ne \mB\mC`)+', one check misses it with probability at most '+K(R`\tfrac12`)]},
  beats:[
    B('This check is due to [Freivalds|Fryvalds], and z is chosen at random. The secret is in the brackets: ^a times z, ^against B times, C times z. We only multiply a matrix by a column, three times. That is three n squared operations.',all(A('piece',1,c0,.6),A('piece',2,c1,.5),A('piece',3,c1,.6),A('note',0,c1,.6))),
    B('How often are we fooled? In our example the mistake is in the second column, and it comes out only when the second box of z is one: half of the times. ^And it is a general rule: a check misses a wrong matrix with probability at most one half.',A('note',1,c0,.6))
  ]});
V.scene({id:'why',fig:'formula',w:920,scale:1,opts:{head:'Why at most one half',size:44,
    tex:R`⟦1|(\Dd\,\zz)_i \;=\;⟧⟦2|\;y⟧⟦3|\;+\; \Dd_{ij}\, z_j⟧`,
    notes:[K(R`\Dd = \mA - \mB\mC`)+' has a number different from zero, in row '+K('i')+' and column '+K('j'),'between '+K('y')+' and '+K(R`y + \Dd_{ij}`)+', at most one can be zero']},
  beats:[
    B('Why at most one half? ^Call D the difference between A and B C. If the answer is wrong, somewhere D has a number that is not zero, in row i and column j. The two results agree only if D times z is all zero, in particular in its box i.',A('note',0,c0,.6)),
    B('Toss first all the coins except number j: ^you get some number y. ^The last coin decides whether to add D i j. The two possible results are different, so at most one of them is zero. The last coin falls on the wrong side at most once in two.',all(A('piece',1,.2,.6),A('piece',2,c0,.6),A('piece',3,c1,.6),A('note',1,c1,.6)))
  ]});
V.scene(V.pg('a7conti',{id:'cost',w:880,init:V.LATO,
  beats:[
    B('Is it worth it? In red the multiplications to redo everything, in green the ones for a check. With sixty rows, the check costs twenty times less.'),
    B('^With a thousand rows, more than three hundred times less. The ratio is n over three.',{run:sldC('rows',60,1000,c0,3),min:7})
  ]}));

V.section('Two knobs');
V.scene(V.pg('a7manopole',{id:'knobs',w:900,init:V.LATO,
  beats:[
    B('One half is too much, but you already know the cure from lesson five: repeat. With t independent checks, you are fooled with probability at most two to the minus t. ^Ten checks: one in a thousand.',{run:sldC('repeated',1,10,c0,2.6),min:10}),
    B('There is a second knob. Instead of zeros and ones, choose each box among N values. ^With one thousand and twenty-four values, a single check is as good as ten, for the same number of operations as one. ^Two checks, and you are below one in a million.',{run:all(sldC('repeated',10,1,.3,1.5),sldC('possible',0,5,c0,2),sldC('repeated',1,2,c1,.6)),min:14}),
    B('Look at what we have done. We never compared A with B times C. We compared how they behave on an input chosen at random. Instead of asking “are they equal?”, we ask “do they give the same result at a random point?”.')
  ]}));

V.section('A polynomial cannot vanish often');
V.scene(V.pg('a7radici',{id:'roots',w:860,init:V.LATO,
  beats:[
    B('The same move works whenever the things to compare can be turned into polynomials. Here is x to the fifth, minus five x cubed, plus four x. The highest exponent is its degree: five.'),
    B('Below the curve there are twenty-five candidate points. ^At this one the polynomial is not zero, and you see it. ^At this one, instead, it is worth zero: from here it looks like nothing at all, and you are deceived.',{run:all(tocchi(['r10'],c0,1),tocchi(['r12'],c1,1)),min:10}),
    B('How many points deceive you? ^One, two, four more. Five in all, and never a sixth: a polynomial of degree d, if it is not always zero, vanishes at d points at most.',{run:tocchi(['r7','r17','r2','r22'],c0,.55),min:10})
  ]}));
V.scene({id:'fingerprint',fig:'formula',w:920,scale:1,opts:{head:'The fingerprint principle',size:42,
    tex:R`⟦1|\Pr[\text{they look equal, but are not}]⟧⟦2|\;\le\; \frac{\dd}{N}⟧`,
    notes:['two different polynomials of degree at most '+K(R`\dd`)+' agree at '+K(R`\dd`)+' points at most','more candidates '+K('N')+', a better guarantee, the same work']},
  beats:[
    B('Now take two different polynomials of degree at most d. Their difference is not zero, ^so they agree at d points at most. ^Choose the point at random among N candidates: they look equal, without being equal, with probability at most d over N.',all(A('note',0,c0,.6),A('piece',1,c1,.6),A('piece',2,V.c(1,1.2),.6))),
    B('This is the principle of the fingerprint. ^And for a better guarantee you do not need more work: it is enough to choose among more candidates.',A('note',1,c0,.6))
  ]});

V.section('First application: a word in a book');
V.scene({id:'hash',fig:'formula',w:920,scale:1,opts:{head:'The fingerprint of a block of letters',size:38,
    tex:R`⟦1|\phiS(s_0 s_1 \cdots s_{k-1})⟧⟦2|\;=\; s_0 x^{k-1} + s_1 x^{k-2} + \cdots + s_{k-1}⟧⟦3|\pmod{\pq}⟧`,
    notes:['the letters are the coefficients, '+K('x')+' is chosen at random','keep only the remainder of the division by the prime '+K(R`\pq`)]},
  beats:[
    B('Where does a word appear in a text? Comparing letter by letter, at every position, takes n times k comparisons. Instead, ^turn each block of k letters into a single number: ^the letters become the coefficients of a polynomial, computed at a random point x.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,c1,.6))),
    B('^And keep only the remainder of the division by a prime number p, so that the numbers stay small. With the remainders of a prime, the rule about the roots still holds.',all(A('piece',3,c0,.6),A('note',1,c0,.6)))
  ]});
V.scene(V.pg('a7finestra',{id:'window',w:900,init:V.LATO,
  beats:[
    B('We look for the word abra. Each stick is the fingerprint of a block of four letters, and the yellow line is the fingerprint of abra. In green the true matches.'),
    B('^The window slides, and the next fingerprint comes from the one before: remove the letter that leaves, multiply by x, add the one that enters. Three operations per letter.',{run:scorri(0,4,c0,8),min:12}),
    B('^Here is a false alarm, in red: the fingerprint matches, the letters do not. The prime is thirty-one, small on purpose, so that you can see a few. ^At another random point, x equal to fifteen, there are none.',{run:all(scorri(4,6,c0,.9),sldC('point x',13,15,c1,1.2)),min:12}),
    B('It is the algorithm of Karp and Rabin. It costs of the order of n plus k, instead of n times k.')
  ]}));
V.scene(V.pg('a7bit',{id:'bits',w:880,init:V.LATO,
  beats:[
    B('With a real prime there are almost no false alarms. For a library of a billion letters and a word of a thousand, a prime of forty bits guarantees almost nothing. ^With sixty bits, the probability of even a single false alarm is below one in a million. And sixty bits still fit in one register of the processor.',{run:sldC('bits of',40,60,c0,3),min:13}),
    B('Doubling the bits doubles the work, but it squares the safety. And looking for a hundred words of the same length costs almost as much as looking for one: their fingerprints go into a table, and the window slides only once.')
  ]}));

V.section('Second application: is it the same pile?');
V.scene(V.pg('a7mucchi',{id:'piles',w:880,init:V.LATO,
  beats:[
    B('Two long rows of numbers go by. Do they contain the same elements, the same number of times, perhaps in a different order? You cannot store them. You can keep a single number for each row. ^Here the two piles are the same, and both registers match.',{run:pressC('Put back',c0),min:11}),
    B('The first idea is the sum. But ^if one number goes up by one, and another goes down by one, the sum does not notice.',{run:tocchi(['p1','m2'],c0,1),min:8}),
    B('The second register does. The trick is to turn every number into a root: we multiply r minus y, for all the numbers y of the row, at a random point r. Same pile, same polynomial, because in a product the order does not count. Different piles, different polynomials, and at a random point they almost never agree.')
  ]}));

V.section('In short');
V.scene({id:'short',fig:'cards',w:920,opts:{cols:2,head:'What do we compare, and how often are we wrong?',headOn:true,items:[
    {k:K(R`\mA = \mB\mC`)+' ?',h:K(R`\mA\zz`)+' and '+K(R`\mB(\mC\zz)`),d:'error at most '+K('1/N'),c:C.blue},
    {k:'Two polynomials of degree '+K(R`\dd`),h:'Their values at a point '+K('r'),d:'error at most '+K(R`\dd/N`),c:C.yellow},
    {k:'A word in a text',h:'The fingerprints of the blocks',d:'error at most '+K(R`\nn k/\pq`),c:C.green},
    {k:'Two piles of '+K(R`\mm`)+' numbers',h:K(R`\prod (r - y_i)`),d:'error at most '+K(R`(\mm-1)/\pq`),c:C.pink}]},
  beats:[
    B('Four questions, the same idea. ^Two matrices, ^two polynomials, ^a word in a text, ^two piles of numbers: compare them at a random point. And they are all wrong on one side only. If they say “different”, it is true.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6),A('card',3,V.c(3),.6)))
  ]});
V.chiusura({big:'Two different objects, seen from a <em>random point</em>,<br>almost never look the same.',
  say:'If one thing stays with you from this lesson, let it be this: ^two different objects, seen from a point chosen at random, almost never look the same.',
  n:'Lesson 8',next:'Many variables, one for each edge of a graph:<br>can everybody have a job?',nextSay:'So far polynomials had a single variable, and we used them to compare. In lesson eight there are many variables, one for each edge of a graph, and the same trick answers a question that seems to have nothing to do with it: can everybody have a job?'});
})();
