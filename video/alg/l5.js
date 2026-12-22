/* Algoritmi, lezione 5, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC,toc}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,nn=a=>a.map(v=>'n'+v),svg=()=>V.svgs()[0];
/* un arco fra il gruppo che contiene il vertice a e quello che contiene b, nella rete che si contrae */
const arco=(a,b)=>()=>{const s=svg(),n=[...s.querySelectorAll('text')].map(t=>t.textContent),i=s._v.findIndex(e=>n[e[0]].includes(a)&&n[e[1]].includes(b)||n[e[0]].includes(b)&&n[e[1]].includes(a));return s.querySelector('[data-t="e'+i+'"]')};
const w2=w=>typeof w==='object'?V._b.cues[w.cue]*V._b.audio+(w.dt||0):w;
const pizzica=(L,w,d)=>all(...L.map((e,i)=>{let f=false;const g=toc(arco(...e),0);return (u,t)=>{if(f||t<w2(w)+i*d)return false;f=true;return g(1,t)}}));

V.lesson({n:5,title:'Can you solve a problem by guessing at random?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(5,'Can you solve a problem by guessing at random?','An algorithm of two lines that is almost always wrong. And why, even so, it is more reliable than the computer it runs on.','Lesson five. Can you solve a problem by guessing at random?');
V.scene(V.pg('a5taglio',{id:'cut',w:860,init:V.LATO,
  beats:[
    B('In lessons three and four chance was in the world: the network was random, our algorithms were not. Today we swap. The network is what it is, perhaps chosen by an enemy, and it is the algorithm that rolls the dice.'),
    B('The problem: color some of the vertices, not all and not none. The edges with one end colored and the other not, in orange, form a cut. They are the cables to sever to separate the two parts. How few are enough?'),
    B('^We move a few vertices, and look at the cut. ^Only two edges: this is the minimum cut, and it measures how robust the network is.',{run:all(tocchi(nn([4,1]),c0,1.1),tocchi(['n3'],c1,1)),min:9}),
    B('Should we try all the groups? There are two to the n, minus two. With a hundred vertices, at a billion groups per second, it would take forty trillion years.')
  ]}));

V.section('How it was done before: water in the pipes');
V.scene(V.pg('a5acqua',{id:'water',w:860,init:V.LATO,
  beats:[
    B('The classical way, from the fifties, changes the question. Fix two vertices, s and t, and let water flow from one to the other. Each edge is a pipe that carries at most one unit. How much water gets through?'),
    B('^One route, one unit. ^A second route, two units. ^A third free route does not exist.',{run:all(pressC('Open',c0),pressC('Open',c1),pressC('Open',c2)),min:7}),
    B('Now draw a border around s, in green. Every drop has to cross it, so the water can never be more than the pipes that the border crosses. ^We move the border, until it crosses only two pipes. Two units of water, two pipes: neither can be improved.',{run:tocchi(nn([1,2,3,4,5]),c0,.8),min:13})
  ]}));
V.scene({id:'maxflow',fig:'formula',w:920,scale:1,opts:{head:'Ford and Fulkerson, 1956',size:46,
    tex:R`⟦1|\text{max flow}⟧⟦2|\;=\;\text{min cut}⟧`,
    notes:['always true between two fixed vertices '+K('s')+' and '+K('t'),'to be repeated for '+K(R`\nn - 1`)+' choices of '+K('t')]},
  beats:[
    B('It is not a coincidence. A famous theorem says that ^the largest amount of water ^is exactly the smallest cut between s and t.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,c1,.6))),
    B('It always works, but it is expensive: ^you have to repeat it for n minus one choices of t, and finding the maximum flow is itself real work. In nineteen ninety-three David Karger threw everything away.',A('note',1,c0,.6))
  ]});

V.section('Pinching an edge');
V.scene(V.pg('a5pizzica',{id:'pinch',w:860,init:V.LATO,
  beats:[
    B('The only move is the contraction. Take an edge, ^and merge its two ends into a single vertex. The parallel edges that appear are all kept, because we are counting edges. The ones that end up inside the merged vertex are thrown away: they no longer separate anything.',{run:pizzica([['1','2']],c0,1),min:12}),
    B('^We go on until only two vertices are left. ^The edges between them are a cut of the original network, and here it is the minimum one.',{run:pizzica([['3','4'],['5','6'],['7','8'],['1','3'],['5','7']],c0,1),min:10.1}),
    B('Karger’s algorithm is all here, with a coin in place of your finger: as long as there are more than two vertices, choose an edge at random and contract it.'),
    B('Contracting never invents a new cut. So the answer can be too large, never too small. And there is only one way to go wrong: ^pinching an edge that the minimum cut had to sever. From there you cannot come back, and the algorithm does not even notice.',{run:all(pressC('Start again',.3),pizzica([['3','5']],c0,1)),min:14})
  ]}));

V.section('How often does it get it right?');
V.scene({id:'theorem',fig:'formula',w:920,scale:1,opts:{head:'Theorem (Karger)',size:42,
    tex:R`⟦1|\Pr[\text{one run finds a minimum cut}] \;\ge\;⟧⟦2|\; \frac{2}{\nn(\nn-1)}⟧`,
    notes:['with 100 vertices: about 1 in 5,000','one coin per vertex: 1 in '+K(R`2^{\nn-1}`)+', if the minimum cut is unique']},
  beats:[
    B('How often is it right? Karger’s theorem: ^on any graph with n vertices, one run finds a minimum cut with probability ^at least two over n times n minus one. With a hundred vertices, about one in five thousand. It sounds like a joke.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,c1,.6))),
    B('But compare it with another way of guessing: ^a coin for each vertex, heads on one side, tails on the other. This treats all cuts in the same way, so it finds the right one once in two to the n minus one.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('a5corse',{id:'runs',w:900,init:V.LATO,
  beats:[
    B('Here are the two of them on the network with eight vertices, after twenty runs. In blue Karger, in gray the coins. The theorem promises Karger at least one success in twenty-eight. How often do you think it really finds the cut of two? ^I bet twenty times in a hundred.',{run:pressC('20 in',c0),min:10}),
    B('^A thousand runs. Karger finds the minimum about one time in five, the coins about one in a hundred.',{run:all(pressC('500',c0),pressC('500',V.c(0,.7))),min:8}),
    B('Why is Karger attracted by small cuts? Because it pinches edges, and the edges of the minimum cut are few: chance usually falls somewhere else.')
  ]}));

V.section('Repeat, and keep the best');
V.scene({id:'amplify',fig:'formula',w:920,scale:1,opts:{head:'Amplification',size:44,
    tex:R`⟦1|\Bigl(1 - \frac1M\Bigr)^{M}⟧⟦2|\;\approx\; \frac1e = 0.37⟧\qquad⟦3|r \text{ rounds:}\;\; e^{-r}⟧`,
    notes:['the answer is never smaller than the true one: among many, the <b>smallest</b> is the best','a run succeeds at least once in '+K('M')+': do '+K('M')+' of them']},
  beats:[
    B('Here is the most reusable trick of the course. ^The answer is never smaller than the true one, so among many answers the best is the smallest. We do not need most runs to be right. One is enough.',A('note',0,c0,.6)),
    B('If a run succeeds at least once in M, do M of them. The probability that they all fail is ^one minus one over M, to the power M: ^about one over e, thirty-seven percent. ^Do it for r rounds, and it becomes e to the minus r. It is called amplification.',all(A('note',1,.2,.6),A('piece',1,c0,.6),A('piece',2,c1,.6),A('piece',3,c2,.6)))
  ]});
V.scene(V.pg('a5giri',{id:'rounds',w:900,init:V.LATO,
  beats:[
    B('Here is the error for thirty vertices, round after round. The scale goes down by a factor of ten at each line, and the plot is straight: the work grows along a line, the error collapses exponentially.'),
    B('After three rounds the error is still four and a half percent. ^After seven it is below one in a thousand, with three thousand one hundred and fifty runs. The coins would need almost four billion.',{run:sldC('rounds',3,7,c0,2),min:10}),
    B('^With a hundred vertices, thirty-five thousand runs are enough. At a million runs per second, a few hundredths of a second. For the coins, ten million times the age of the universe.',{run:sldC('vertices n',1,3,c0,1.6),min:10})
  ]}));

V.section('Why it works');
V.scene({id:'step',fig:'formula',w:920,scale:1,opts:{head:'With '+K('j')+' vertices left',size:44,
    tex:R`⟦1|\Pr[\text{red edge}] \;\le\; \frac{\kk}{\kk j/2}⟧⟦2|\;=\; \frac{2}{j}⟧\qquad⟦3|\Pr[\text{safe}] \;\ge\; \frac{j-2}{j}⟧`,
    notes:['fix a minimum cut with '+K(R`\kk`)+' edges, and paint it <b style="color:'+C.red+'">red</b>','every vertex has at least '+K(R`\kk`)+' edges, so there are at least '+K(R`\kk j/2`)+' in all']},
  beats:[
    B('Why does it work? ^Fix a minimum cut, with k edges, and paint it red. If no red edge is ever pinched, at the end exactly those remain. So what is the risk, at the moment when there are j vertices?',A('note',0,c0,.6)),
    B('Every vertex has at least k edges, otherwise it would be enough to cut it off. ^So the edges are at least k times j over two, and only k are red. ^The risk is at most two over j, ^and the step is safe with probability at least j minus two, over j.',all(A('note',1,c0,.6),A('piece',1,c0,.6),A('piece',2,c1,.6),A('piece',3,c2,.6)))
  ]});
V.scene(V.pg('a5cancella',{id:'cancel',w:900,init:V.LATO,
  beats:[
    B('Now we multiply all the steps, from eight vertices down to three. A product of six numbers smaller than one: it should be tiny. But look at the numbers above and the numbers below.'),
    B('^The six above cancels with the six below. ^Then the five, ^the four and the three.',{run:all(tocchi(['a0','b2'],c0,.7),tocchi(['a1','b3'],c1,.6),tocchi(['a2','b4','a3','b5'],c2,.6)),min:9}),
    B('Almost everything disappears. What remains is two times one, over eight times seven: one over twenty-eight. With n vertices, two over n times n minus one: the theorem.')
  ]}));

V.section('The danger is all at the end');
V.scene(V.pg('a5fermati',{id:'stop',w:900,init:V.LATO,
  beats:[
    B('In gray, how safe each step is, during a run that starts from a hundred vertices. The first step is safe at ninety-eight percent, the last one at thirty-three. In yellow, the probability that the minimum cut is still intact.'),
    B('^If we stop at about half of the network, we still have it one time in four. ^At ten vertices, one in one hundred and ten. ^At the end, one in almost five thousand.',{run:all(sldC('at which',20,51,c0,1.5),sldC('at which',51,10,c1,1.6),sldC('at which',10,2,c2,1)),min:11}),
    B('So the danger is all at the end. It pays to stop earlier: do the safe part once, and repeat with care only the risky part.')
  ]}));
V.scene({id:'stein',fig:'formula',w:920,scale:1,opts:{head:'Karger and Stein, 1996',size:44,
    tex:R`⟦1|\nn^4⟧⟦2|\;\to\; \nn^3⟧⟦3|\;\to\; \nn^{8/3} \;\to\; \nn^{5/2} \;\to\; \cdots⟧⟦4|\;\to\; \nn^2⟧`,
    notes:['one run costs about '+K(R`\nn^2`)+', and about '+K(R`\nn^2`)+' runs are needed','stop at '+K(R`\sqrt{\nn}`)+' vertices, and repeat only the end','use the improved method inside itself: '+K(R`O(\nn^2 \log^3 \nn)`)]},
  beats:[
    B('A run costs about n squared operations, and we need about n squared runs: ^in all, n to the fourth. ^If we stop at the square root of n vertices, and use the old algorithm on what is left, we get to n cubed.',all(A('piece',1,c0,.6),A('note',0,c0,.6),A('piece',2,c1,.6),A('note',1,c1,.6))),
    B('And nothing forbids doing it again, starting from the new algorithm, ^and then again. ^Karger and Stein do it all in one go, and get to about n squared: almost the time it takes to read the network.',all(A('piece',3,c0,.6),A('piece',4,c1,.6),A('note',2,c1,.6)))
  ]});

V.section('In short');
V.scene({id:'short',fig:'cards',w:920,opts:{cols:3,head:'Runs for 99.9%',headOn:true,items:[
    {k:'10 vertices',h:'350 runs',d:'one run succeeds at least 1 time in 45; with the coins, 3,600 runs',c:C.blue},
    {k:'100 vertices',h:'35,000 runs',d:'1 time in 4,950; with the coins, '+K(R`4.4 \cdot 10^{30}`),c:C.yellow},
    {k:'1,000 vertices',h:'3,500,000 runs',d:'1 time in 499,500; with the coins, about '+K(R`10^{301}`),c:C.pink}]},
  beats:[
    B('To be right ninety-nine point nine percent of the times: ^with ten vertices, three hundred and fifty runs. ^With a hundred, thirty-five thousand. ^With a thousand, three and a half million. With the coins, a number with three hundred and two digits.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});
V.chiusura({big:'If an algorithm can be wrong in <em>one direction only</em>,<br>it is enough that it succeeds now and then.',mid:'Repeat, keep the best answer,<br>and the error quickly disappears.',
  say:'If one thing stays with you from this lesson, let it be this: ^if an algorithm can be wrong in one direction only, it is enough that it succeeds now and then. ^Repeat, keep the best answer, and the error quickly disappears.',
  n:'Lesson 6',next:'Start from a wrong solution,<br>and fix it blindly, one step at a time.',nextSay:'Karger starts from scratch at every run. In lesson six chance works in another way: we start from a wrong solution, and we fix it blindly, one step at a time.'});
})();
