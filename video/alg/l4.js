/* Algoritmi, lezione 4, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,nn=a=>a.map(v=>'n'+v),svg=()=>V.svgs()[0];

V.lesson({n:4,title:'How easy is it to break a network?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(4,'How easy is it to break a network?','Two crowds joined by a single thread are connected, but only just. A number measures that “only just”, and a vector finds the thread.','Lesson four. How easy is it to break a network?');
V.scene(V.pg('a4spezza',{id:'thread',w:860,init:V.LATO,
  beats:[
    B('In lesson three the question was: is the network connected, yes or no? Here are two groups of close friends, joined by a single acquaintance. The answer is yes. But if that person does not pick up the phone today, the news stops.'),
    B('We want a number that tells this network from a strong one. The idea: choose a group, here in green, and count how many neighbors it has outside, in orange. One vertex alone has four.'),
    B('^Let us make the group larger. The more friends we include, the fewer neighbors are left outside. ^With all five of them, only one neighbor remains: one over five. This is the weak point.',{run:all(tocchi(nn([0,1,3]),c0,1.3),tocchi(['n4'],c1,1)),min:11}),
    B('A network is worth as much as its most isolated group, just as a chain is as strong as its weakest link.')
  ]}));

V.section('Expansion: the worst group of all');
V.scene({id:'phi',fig:'formula',w:920,scale:1,opts:{head:'Vertex expansion',size:44,
    tex:R`⟦1|\PhiS(\Ss) = \frac{|\delta(\Ss)|}{|\Ss|}⟧\qquad⟦2|\PhiS(G) = \min_{\Ss} \PhiS(\Ss)⟧`,
    notes:[K(R`\delta(\Ss)`)+' are the neighbors outside '+K(R`\Ss`)+'; the group has at most '+K(R`\nn/2`)+' vertices','if '+K(R`\PhiS(G) \ge \al`)+', the graph is an '+K(R`\al`)+'-<b>expander</b>']},
  beats:[
    B('Let us write it down. ^The vertex expansion of a group is the number of its outside neighbors, divided by its size. ^The expansion of the graph is the minimum over all groups with at most half of the vertices.',all(A('piece',1,c0,.6),A('note',0,c0,.6),A('piece',2,c1,.6))),
    B('Why at most half? Because a group that contains almost everybody has few neighbors outside for a silly reason: nobody is left. ^When the expansion is at least alpha, we call the graph an alpha-expander.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('a4quattro',{id:'four',w:860,init:V.LATO,
  beats:[
    B('Four networks with eight vertices. In a path, ^take the first half: four vertices, and a single neighbor outside. The expansion is one quarter. And if the path gets longer it gets worse, because the cut in the middle always costs one vertex.',{run:tocchi(nn([0,1,2,3]),c0,.6),min:9}),
    B('In a cycle, ^four vertices in a row have two neighbors: one half.',{run:all(pressC('cycle',.1),tocchi(nn([0,1,2,3]),c0,.55)),min:5.6}),
    B('In a cube, the most isolated group is ^a corner with its three neighbors: three outside for four members, three quarters.',{run:all(pressC('cube',.1),tocchi(nn([0,1,3,4]),c0,.55)),min:8}),
    B('And when everybody is joined to everybody, ^any four vertices see the other four: the expansion is one.',{run:all(pressC('all joined',.1),tocchi(nn([0,1,2,3]),c0,.5)),min:7})
  ]}));

V.section('Those who expand meet soon');
V.scene(V.pg('a4palla',{id:'ball',w:900,init:V.LATO,
  beats:[
    B('What is a good grade for? Speed. Start from a vertex, and look at whom you reach in one step, in two, in three. As long as you are below half of the network, at every step the group grows by a factor of at least one plus alpha. It is the growth of compound interest.'),
    B('Here is a network with a million vertices, and alpha equal to zero point three. The yellow line is half of the network. After fifty-three steps we have surely passed it.',markC(()=>[...svg().querySelectorAll('line')].filter(l=>l.getAttribute('stroke-dasharray')),.45*9,{box:true,hold:2.6})),
    B('Now two people, each with more than half of the network within reach. Two halves that large must overlap: somebody is reached by both. So from one to the other it takes at most twice as many steps: one hundred and six.'),
    B('^With a better expansion, alpha equal to one, twenty steps are enough. ^And a network a thousand times larger, one billion people, needs only ten more.',{run:all(sldC('expansion',6,20,c0,2.4),sldC('vertices of',4,7,c1,1.8)),min:10})
  ]}));
V.scene({id:'diam',fig:'formula',w:920,scale:1,opts:{head:'Good expansion, short distances',size:42,
    tex:R`⟦1|\mathrm{diam}(G) \;\le\; 2 \left\lceil \frac{\ln \nn}{\ln(1+\al)} \right\rceil⟧`,
    notes:['the diameter is <b>logarithmic</b> in the number of vertices','if '+K(R`\prb \ge 7 \ln \nn/\nn`)+', '+K(R`G(\nn, \prb)`)+' is a '+K(R`\tfrac12`)+'-expander with probability that tends to 1']},
  beats:[
    B('^This is the formula: the diameter is at most twice the logarithm of n, divided by the logarithm of one plus alpha.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('And the random graphs of lesson three? They are excellent. ^If p is at least seven times log n over n, the graph is a one-half expander, with probability that tends to one.',A('note',1,c0,.6))
  ]});
V.scene({id:'proof',fig:'formula',w:940,scale:1,opts:{head:'Why random graphs expand',size:34,
    tex:R`⟦1|\sum_{k} \binom{\nn}{k} 2^k⟧⟦2|\;\cdot\; \nn^{-7k/6}⟧⟦3|\;\le\; \frac{2(e-1)}{\nn^{1/6}}⟧`,
    notes:['a bad pair: '+K(R`\Ss \subseteq T`)+', with no edges from '+K(R`\Ss`)+' to outside '+K('T')+', and '+K(R`|\Ss| > \tfrac23 |T|`),'pairs with '+K('|T| = k')+' · probability of each one, when '+K(R`\prb = 7\ln\nn/\nn`),'the sum tends to zero: no bad pair at all']},
  beats:[
    B('The reason is the same reasoning as last time. If the graph is not a one-half expander, some group S has too few neighbors. ^Call T the group together with its neighbors: no edge goes from S to the outside of T, and S is more than two thirds of T. This is a bad pair.',A('note',0,c0,.6)),
    B('Now the union bound. ^We count the pairs of each size k, ^and multiply by the probability that all those edges are missing. ^The sum goes to zero, so for large n there is no bad pair.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',1,c1,.5),A('piece',3,c2,.6),A('note',2,c2,.6)))
  ]});

V.section('Counting edges instead of neighbors');
V.scene({id:'conductance',fig:'formula',w:920,scale:1,opts:{head:'Conductance',size:46,
    tex:R`⟦1|\phiS(\Ss) \;=\; ⟧⟦2|\frac{|\partial_E(\Ss)|}{\mathrm{vol}(\Ss)}⟧`,
    notes:['edges that leave the group, divided by the <b>volume</b>: the sum of the degrees','the probability of leaving the group by following a random edge of a member']},
  beats:[
    B('There is a second measure, easier to compute with. ^Count the edges that leave the group, and divide by its volume, that is, the sum of the degrees of its vertices.',all(A('piece',1,c0,.6),A('piece',2,c0,.6),A('note',0,c0,.6))),
    B('It is called conductance, and it is a probability. ^Choose a vertex of the group in proportion to its degree, then follow one of its edges at random: it is the chance that you walk out. The conductance of the graph is again the minimum, over groups with at most half of the total volume.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('a4sbm',{id:'communities',w:920,init:V.LATO,
  beats:[
    B('It is small when there are communities. Here sixty people live in two blocks of thirty: inside a block each pair is an edge with probability one half, across blocks only with probability zero point zero eight. This is the stochastic block model.'),
    B('^In the first table each small square is an edge, and people are in alphabetical order. It looks like noise. ^In the second one an algorithm has put them in another order, without knowing anything about the blocks. Two squares appear.',all(markC(()=>[svg().querySelectorAll('rect')[0]],c0,{box:true,hold:3}),markC(()=>[svg().querySelectorAll('rect')[1]],c1,{box:true,hold:3}))),
    B('Nobody is in the wrong place. ^If we add edges between the two blocks, the squares fade. ^With zero point four, twenty-eight people out of sixty are misplaced: almost like guessing.',{run:all(sldC('q,',8,30,c0,3),sldC('q,',30,40,c1,1.4)),min:10}),
    B('How did the algorithm bring the members of a community together?')
  ]}));

V.section('The second eigenvector knows where the cut is');
V.scene({id:'matrix',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'The matrix '+K(R`\mA`),h:'Each vertex takes the sum of its neighbors',d:'multiplying by the adjacency matrix: 1 where there is an edge, 0 elsewhere',c:C.blue},
    {k:'An eigenvector',h:'It comes out the same, only stretched',d:'the stretching factor is its <b>eigenvalue</b>',c:C.yellow}]},
  beats:[
    B('That table of squares is the adjacency matrix: one where there is an edge, zero elsewhere. ^Multiplying it by a vector has a simple meaning: every vertex replaces its number with the sum of the numbers of its neighbors. ^An eigenvector comes out of this operation unchanged, only stretched by a factor, its eigenvalue.',all(A('card',0,c0,.6),A('card',1,c1,.6)))
  ]});
V.scene(V.pg('a4auto',{id:'eigen',w:900,init:V.LATO,
  beats:[
    B('Take two blocks of ten vertices, all joined inside, and with weaker edges, of weight epsilon, between the blocks. First, give plus one to everybody. Each vertex receives nine from its own block and two from the other: eleven. It is the largest eigenvalue, and it tells us nothing, because its vector is the same for everyone.'),
    B('Now give plus one to a block and minus one to the other. Nine from your own friends, minus two from the others: seven. This is the second eigenvector, ^and its signs are the answer: plus on one community, minus on the other.',markC(()=>[...svg().querySelectorAll('circle')].slice(-8),c0,{hold:3})),
    B('^If the edges between the blocks get heavier, the second eigenvalue goes down. At zero point nine it is zero: the blocks weigh almost the same, and the sign is lost.',{run:sldC('between',20,90,c0,3.4),min:8})
  ]}));

V.section('An algorithm that cuts');
V.scene({id:'laplacian',fig:'formula',w:920,scale:1,opts:{head:'The normalized Laplacian',size:44,
    tex:R`⟦1|\mathcal{L} \;=\; I - D^{-1/2} \mA\, D^{-1/2}⟧`,
    notes:[K('D')+' has the degrees on the diagonal','its second smallest eigenvalue, '+K(R`\lam_2`)+': the closer to zero, the closer the network is to breaking']},
  beats:[
    B('Real networks are not so regular: some people have a thousand friends, others two. We correct for this by dividing by the degrees, ^and we get the normalized Laplacian.',all(A('piece',1,c0,.6),A('note',0,c0,.6))),
    B('Here what counts is the second eigenvalue from the bottom, lambda two. ^The closer it is to zero, the closer the network is to breaking.',A('note',1,c0,.6))
  ]});
V.scene(V.pg('a4fila',{id:'row',w:880,init:V.LATO,
  beats:[
    B('The algorithm is called spectral partitioning. It puts the vertices in a row, following the second eigenvector. Then it tries every cut of the row. With thirteen vertices, the cuts are only twelve; the possible groups would be thousands.'),
    B('^Each bar is the conductance of a cut. We take two vertices, then three, then four, and we go on until the end.',{run:sldC('taken',2,12,c0,6),min:8.8}),
    B('^The lowest bar is the fifth. Two edges cut, against a volume of eighteen: one over nine. And it is exactly the cut you would make by eye.',{run:sldC('taken',12,5,c0,2),min:8}),
    B('The two dashed blue lines are a guarantee. The conductance of the network always lies between them.',markC(()=>[...svg().querySelectorAll('line')].filter(l=>l.getAttribute('stroke-dasharray')==='5 5'),1.2,{box:true,hold:3}))
  ]}));
V.scene({id:'cheeger',fig:'formula',w:920,scale:1,opts:{head:'Cheeger’s inequality',size:46,
    tex:R`⟦1|\frac{\lam_2}{2} \;\le\; \phiS(G) \;\le\; \sqrt{2 \lam_2}⟧`,
    notes:['the group found by the algorithm has conductance at most '+K(R`2\sqrt{\phiS(G)}`)]},
  beats:[
    B('It is Cheeger’s inequality: ^half of lambda two on one side, the square root of twice lambda two on the other. ^And the group found by the algorithm has conductance at most twice the square root of the best one. Maybe it is not the perfect cut, but if the network has a weak point, it finds one.',all(A('piece',1,c0,.6),A('note',0,c1,.6)))
  ]});

V.section('In short');
V.scene({id:'short',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Vertex expansion '+K(R`\PhiS`),h:'Outside neighbors / size of the group',d:'groups up to '+K(R`\nn/2`)+' vertices; it bounds the <b>diameter</b>',c:C.green},
    {k:'Conductance '+K(R`\phiS`),h:'Outgoing edges / sum of the degrees',d:'groups up to half of the volume; it finds <b>communities</b> with the eigenvectors',c:C.yellow}]},
  beats:[
    B('Two measures of the same weakness. ^The vertex expansion counts neighbors, and it bounds the diameter. ^The conductance counts edges, and with the eigenvectors it finds communities. When all vertices have the same degree, the two are close relatives.',all(A('card',0,c0,.6),A('card',1,c1,.6)))
  ]});
V.chiusura({big:'A network is robust if every group has<br><em>many neighbors outside</em>, for its size.',mid:'The worst group is found, approximately,<br>by looking at the second eigenvector.',
  say:'If one thing stays with you from this lesson, let it be this: ^a network is robust if every group has many neighbors outside, in proportion to its size. ^And the worst group can be found, approximately, by looking at the second eigenvector.',
  n:'Lesson 5',next:'The exact minimum cut,<br>found by pinching edges at random.',nextSay:'Approximately, though. If you want the exact minimum number of edges that breaks the network, in lesson five there is an algorithm that does not even use a matrix: it pinches edges at random, and hopes.'});
})();
