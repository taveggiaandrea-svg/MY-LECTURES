/* Algoritmi, lezione 11-12, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;

V.lesson({n:11,title:'How do you count a trillion things with four slots of memory?',subject:'Algorithms',poster:['zeros',.95]});

V.section('Introduction');
V.titleScene(11,'How do you count a trillion things with four slots of memory?','The data pass only once and cannot be saved. And yet you can say how many different ones there were.','Lesson eleven. How do you count a trillion things with four slots of memory?');
V.scene(V.pg('a11flusso',{id:'stream',w:900,init:V.LATO,
  beats:[
    B('In lesson ten we accepted an answer that is almost right, to save time. Today we do it to save memory. ^Twenty visitors pass in front of you, one at a time, each with a number. The same one can come back. How many are different?',{run:pressC('Let them pass',c0),min:23.1}),
    B('This is a stream: every item is seen once, in order, and then it disappears. How many different addresses contacted this server today? We write that number F zero.'),
    B('Keeping the list of the ones already seen takes almost as much room as the data. Keeping a tick for every possible value, with addresses of sixty-four bits, takes two exabytes: more than two million disks of one terabyte.')
  ]}));

V.section('A small memory cannot be exact');
V.scene(V.pg('a11spremi',{id:'squeeze',w:900,init:V.LATO,
  beats:[
    B('Suppose there is an exact algorithm, with no coins and a small memory. It has read a secret set of numbers between one and eight. Now copy its memory, and give every copy one more number.'),
    B('^One: the count goes up, so it was not there. ^Two: no change, so it was already there. ^Go on like this, and you discover the whole set.',{run:all(tocchi(['y1'],c0,1),tocchi(['y2'],c1,1),tocchi(['y3','y4','y5','y8'],c2,1)),min:13}),
    B('So the set was all inside the memory. The possible sets are two to the n, and you need at least n bits to tell them apart. And more is true: with a small memory, coins alone are not enough, and approximation alone is not enough. You need to give up both things together.')
  ]}));

V.section('Count the zeros at the end');
V.scene(V.pg('a11zeri',{id:'zeros',w:900,init:V.LATO,
  beats:[
    B('Take a hash function: it turns every value into a string of bits that looks random, but the same value always gives the same string. Half of the strings end with one zero. One in four with two. One in a thousand with ten.'),
    B('So if you see a string that ends with ten zeros, probably about a thousand different ones have passed. The algorithm remembers a single number, t: the maximum number of final zeros it has seen. And it answers two to the t.'),
    B('^Item after item, a value that comes back gives the same string, so repetitions do not count. At the end the maximum is three: the answer is eight, and the different values are five.',{run:sldC('items read',1,10,c0,6),min:12}),
    B('To remember t, six or seven bits are enough, even with billions of items. The price is that sometimes it is badly wrong. At least thirteen times out of sixteen the answer is right within a factor sixteen. To believe it, we must know when a random number stays close to its mean.')
  ]}));

V.section('When the mean tells you something');
V.scene(V.pg('a11banda',{id:'band',w:880,init:V.LATO,
  beats:[
    B('You can always compute the mean, but it does not always describe someone. Above, the income of American families. Below, the height of American women. In a band of thirty percent around the mean there are practically all the women, and only a quarter of the families.'),
    B('^Even with a band of eight percent, there are nine women out of ten, and fewer than one family out of ten.',{run:sldC('band',30,8,c0,3),min:7.5}),
    B('The typical distance from the mean is called standard deviation. A quantity is concentrated if this distance is small compared to the mean. Now we have to measure the tails.')
  ]}));

V.section('Markov: not everybody can be above the mean');
V.scene(V.pg('a11markov',{id:'markov',w:900,init:V.LATO,
  beats:[
    B('Ten people have one hundred euros in total: ten on average. How many of them can have at least twenty-five? One is already there.'),
    B('^Two, three, four. ^And a fifth one? There is not enough money: five times twenty-five is more than one hundred. At most four out of ten.',{run:all(tocchi(['p1','p2','p3'],c0,.45),tocchi(['p4'],c1,1)),min:10})
  ]}));
V.scene({id:'ineq',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Markov',h:K(R`\mathbb{P}[\,Z \ge \lam\,] \;\le\; \dfrac{\mathbb{E}[Z]}{\lam}`),d:'only if '+K('Z')+' is never negative',c:C.blue},
    {k:'Chebyshev',h:K(R`\mathbb{P}\big[\,|Z - \mathbb{E}Z| \ge \lam\sigma\,\big] \;\le\; \dfrac{1}{\lam^2}`),d:'Markov, applied to the squared distance from the mean',c:C.orange}]},
  beats:[
    B('This is the inequality by Markov. ^For a quantity that is never negative, the probability of reaching a threshold is at most the mean divided by the threshold. It says nothing about those who are far below.',A('card',0,c0,.6)),
    B('For those, apply Markov to the squared distance from the mean. ^You get the inequality by Chebyshev: being lambda standard deviations away from the mean happens at most once in lambda squared.',A('card',1,c0,.6))
  ]});

V.section('The casino wins because the player does not stop');
V.scene(V.pg('a11casino',{id:'casino',w:880,init:V.LATO,
  beats:[
    B('Bet ten dollars on red. You win ten with probability eighteen over thirty-seven, otherwise you lose ten. On average you lose twenty-seven cents every round. After six hundred rounds you are still ahead with probability twenty-four percent: the green part.'),
    B('And if you go on? ^After fifty thousand rounds, less than one in a billion. The curve closes around the mean, and the mean is a loss.',{run:sldC('rounds',4,10,c0,5),min:9.8}),
    B('Below, on a scale where every mark is a hundred times smaller, there is what the inequalities promise. Chebyshev goes down slowly. The third one collapses. It is called the Chernoff bound.')
  ]}));
V.scene({id:'chernoff',fig:'formula',w:920,scale:1,opts:{head:'Chernoff bound',size:40,
    tex:R`⟦1|\mathbb{P}\big[\,|Z - \mathbb{E}Z| \ge \lam\,\big]⟧⟦2|\;\le\; 2\exp\!\Big(-\tfrac{\nn}{2}\big(\tfrac{\lam}{\BB}\big)^2\Big)⟧`,
    notes:[K('Z')+' is the mean of '+K(R`\nn`)+' independent terms, each at most '+K(R`\BB`)+' in absolute value','twice as many terms: the bound is squared, apart from the 2 in front']},
  beats:[
    B('^Take the mean of n independent terms, none of them larger than B. ^The probability of being far from the expected value goes down exponentially with n. ^Double the terms, and the bound gets squared. In exchange, it asks for independence.',all(A('piece',1,c0,.6),A('note',0,V.c(0,.6),.6),A('piece',2,c1,.6),A('note',1,c2,.6)))
  ]});
V.scene({id:'thirteen',fig:'cards',w:920,opts:{cols:3,head:'Why the zeros algorithm is right 13 times out of 16',headOn:true,items:[
    {k:'Too large',h:'At most 1/16',d:'four levels deeper, the average number of survivors is at most 1/16: Markov',c:C.blue},
    {k:'Too small',h:'At most 1/8',d:'four levels higher, on average more than 8 survive: Chebyshev says that it is rarely empty',c:C.orange},
    {k:'Right within a factor 16',h:K(R`1 - \tfrac{1}{16} - \tfrac{1}{8} = \tfrac{13}{16}`),d:'at least',c:C.green}]},
  beats:[
    B('Now we can keep the promise about the zeros. ^Too large an answer: a value should survive four levels deeper than the right one. By Markov, at most one in sixteen. ^Too small: four levels higher should be empty, where on average more than eight survive. By Chebyshev, at most one in eight. ^What is left is thirteen out of sixteen.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});

V.section('Not the mean: the median');
V.scene(V.pg('a11mediana',{id:'median',w:900,init:V.LATO,
  beats:[
    B('In lesson five we repeated, and kept the smallest cut, because the error went in one direction only. Here the answer can be too large or too small. You would like to take the mean.'),
    B('Look at these copies, each with its own hash. In green the truth, seven thousand. One crazy answer is enough to drag the mean, in red, far away. The median, in yellow, is the answer in the middle, and it does not move.'),
    B('To push the median out of the good zone, more than half of the copies must be wrong. And by Chernoff this quickly becomes very rare. If every copy is right two times out of three, the median of eleven is wrong twelve percent of the times. With one hundred and one copies, three times in ten thousand.')
  ]}));

V.section('Stop earlier, and count who is left');
V.scene(V.pg('a11livelli',{id:'levels',w:900,init:V.LATO,
  beats:[
    B('The factor sixteen is still there. The trouble is that we read the last level that is not empty, where only one value has survived. Here there are thirty-two values. At level six one is left, times two to the six: the estimate is sixty-four. A single survivor tells almost nothing.'),
    B('^Stop earlier instead. At level two there are nine survivors: nine times four, thirty-six.',{run:sldC('I stop at level',6,2,c0,3),min:7.5})
  ]}));
V.scene(V.pg('a11magazzino',{id:'store',w:900,init:V.LATO,
  beats:[
    B('The real algorithm does it in a single pass. It has a store with few places, and a level that starts from zero. It saves the values with enough zeros. When the store overflows, it raises the level and throws away those who do not make it anymore. At the end it counts.'),
    B('Here are three hundred tests, with seven thousand different values. With twenty places, twenty-seven times out of one hundred the error is within ten percent. ^With a thousand places, one hundred out of one hundred. And they take eight kilobytes.',{run:sldC('places in the store',2,7,c0,4),min:13}),
    B('With m survivors the typical error is one over the square root of m. Half the error costs four times the memory. And the length of the stream does not appear anymore.')
  ]}));
V.scene({id:'result',fig:'formula',w:920,scale:1,opts:{head:'Different elements in a stream',size:34,
    tex:R`⟦1|(1 \pm \eps)\,\Fz⟧\quad⟦2|\text{with}\quad O\!\left(\frac{\log(1/\del)\,\log \nn}{\eps^2}\right) \text{ bits}⟧`,
    notes:['with probability at least '+K(R`1 - \del`)]},
  beats:[
    B('Add the median of a few copies, and you have the complete result: ^an estimate within epsilon, relative to the truth, with probability at least one minus delta. ^The bits grow with the logarithm of n, and with one over epsilon squared.',all(A('piece',1,c0,.6),A('note',0,V.c(0,1.5),.6),A('piece',2,c1,.6)))
  ]});

V.section('A hash written with two numbers');
V.scene(V.pg('a11retta',{id:'line',w:820,init:V.LATO,
  beats:[
    B('One trick is left to uncover. A function that is really random does not fit in memory: it is longer than the data. But the proofs only used the variance, and for that it is enough that the values are independent two at a time. A line is enough, modulo a prime.'),
    B('The two knobs are the whole hash. The yellow circles are the values you would like for two inputs. ^Slope two, ^start from three: both hit. No other pair of knobs does it.',{run:all(sldC('a₁',1,2,c0,.8),sldC('a₀',0,3,c1,1.2)),min:12}),
    B('For every pair of targets there is exactly one line. So, if the knobs are chosen at random, all the pairs of results are equally likely. It is called pairwise independence. And two numbers fit in memory.')
  ]}));

V.section('In short');
V.scene({id:'recap',fig:'cards',w:920,opts:{cols:3,items:[
    {k:'Markov',h:'The quantity is never negative',d:'goes down like '+K(R`1/\lam`)+'. Used for answers that are too large',c:C.blue},
    {k:'Chebyshev',h:'You know the variance',d:'goes down like '+K(R`1/\lam^2`)+'. Used for answers that are too small, and for '+K(R`1 \pm \eps`),c:C.orange},
    {k:'Chernoff',h:'Independent, bounded terms',d:'goes down exponentially. Used for the median',c:C.green}]},
  beats:[
    B('In short. Three inequalities, each one asks for more and gives more. ^Markov only wants a quantity that is never negative. ^Chebyshev wants the variance. ^Chernoff wants independent terms, and goes down exponentially.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6))),
    B('And counting different elements with little memory: exact is impossible, even with coins. Approximate without coins is impossible too. Approximate, with coins, takes a few kilobytes.')
  ]});
V.chiusura({big:'A hash turns “how many?” into<br>“how <em>rare</em> is the rarest thing I saw?”',mid:'And the median of a few copies makes the answer reliable.',
  say:'If one thing stays with you from this lesson, let it be this: ^a hash turns “how many?” into “how rare is the rarest thing I saw?”. ^And the median of a few copies makes the answer reliable.',
  n:'Lesson 13',next:'Who does what, when every pair has a cost?<br>Greedy can go very badly.',nextSay:'In lesson thirteen we go back to assigning jobs. But now every pair has a cost, and the greedy choice can go very badly.'});
})();
