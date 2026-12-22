/* Algoritmi, lezione 2, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,toc,tocchi,dt,dragPath,passo}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,nn=a=>a.map(v=>'n'+v),ch=i=>V.svgs()[0].querySelectorAll('circle[r="24"]')[i];  /* ch(i): invitato i della cena */

V.lesson({n:2,title:'When can you use every edge exactly once?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(2,'When can you use every edge exactly once?','A little house to draw without lifting the pen, handshakes to count, and the answer to the seven bridges.','Lesson two. When can you use every edge exactly once?');
V.scene(V.pg('a2casa',{id:'house',w:820,init:V.LATO,
  beats:[
    B('In lesson one the bridges of Königsberg became a graph: points and lines, nothing else. Is there a walk that uses every line exactly once? Let us start from a drawing you may have done at school: a little house, five points and eight lines.'),
    B('You must draw it without lifting the pen, and without going over a line twice. ^Let us start from the roof. We are stuck almost immediately.',{run:tocchi(nn([4,2,3,4]),c0,.9),min:8}),
    B('Now from the bottom left corner. ^One line after the other, and the house is finished.',{run:all(pressC('Start again',0),tocchi(nn([0,1,2,3,0,2,4,3,1]),c0,.75)),min:10}),
    B('From some corners it works, from others it never does. What is special about the good corners? To answer we need a few precise words.')
  ]}));

V.section('Count who is linked to whom');
V.scene({id:'graph',fig:'formula',w:900,scale:1,opts:{head:'A graph',size:46,
    tex:R`⟦1|G = (V, E)⟧`,
    notes:['a set '+K('V')+' of <b>vertices</b>, and a set '+K('E')+' of <b>edges</b>, that is, of pairs of vertices']},
  beats:[
    B('A graph is a pair, V and E. ^V is a set of vertices, and E is a set of edges, that is, of pairs of vertices. There is no trace of positions in this definition.',all(A('piece',1,0,.5),A('note',0,c0,.6)))
  ]});
V.scene(V.pg('a2disegni',{id:'untangle',w:820,init:V.LATO,
  beats:[
    B('So two drawings that look different can be the same graph. Here is one with six vertices and nine edges. The edges that cross are in red.'),
    B('Drag the vertices, and the edges follow. ^The list of edges, on the right, never changes: only what we see changes.',{run:all(dragPath(0,[[292,209],[335,265]],.2,.35),dragPath(0,[[88,209],[45,265]],.4,.55),dragPath(0,[[190,268],[190,120]],.6,.78)),min:9}),
    B('Two more moves, and no edge crosses another. It was the same graph all along.',{run:all(dragPath(0,[[292,91],[240,205]],.08,.35),dragPath(0,[[88,91],[140,205]],.42,.7)),min:7})
  ]}));
V.scene({id:'kinds',fig:'cards',w:920,opts:{cols:3,head:'In this course, graphs are simple and undirected. When needed:',headOn:true,items:[
    {k:'Multigraph',h:'More than one edge per pair',d:'like the double bridges of Königsberg',c:C.orange},
    {k:'Directed graph',h:'Each edge has a direction',d:'like a one-way street',c:C.blue},
    {k:'Weights',h:'Each edge has a number '+K(R`\ww(e)`),d:'a distance, a cost, a capacity',c:C.yellow}]},
  beats:[
    B('Unless we say otherwise, our graphs are simple and undirected: at most one edge for each pair, usable in both directions. When we need it, we extend the definition. ^In a multigraph two vertices can have several edges, like the double bridges.',A('card',0,c0,.6)),
    B('In a directed graph each edge has a direction, like a one-way street. ^And an edge can have a weight: a distance, a cost, a capacity.',all(A('card',1,.1,.6),A('card',2,c0,.6)))
  ]});

V.section('Four ways of going around');
V.scene(V.pg('a2passi',{id:'walks',w:900,init:V.LATO,
  beats:[
    B('A walk is a sequence of vertices in which each one is joined to the next. You may go back wherever you like. ^Here an edge is used twice, in red, and it is still a walk.',{run:tocchi(nn([0,2,3,2]),c0,.7),min:10}),
    B('If no vertex is repeated, it is a path. ^A, B, C, D, F.',{run:all(pressC('Start again',0),tocchi(nn([0,1,2,3,5]),c0,.6)),min:7}),
    B('If it ends where it began, it is a tour. ^This one passes through C twice.',{run:all(pressC('Start again',0),tocchi(nn([0,1,2,3,4,2,0]),.7,.75)),min:8}),
    B('And a tour of at least three edges in which only the starting point is repeated is a cycle.',{run:all(pressC('Start again',0),tocchi(nn([0,1,2,0]),.8,.9)),min:7}),
    B('A graph is connected if between any two vertices there is always a path. If it is not, it splits into pieces, called connected components.')
  ]}));

V.section('Handshakes');
V.scene(V.pg('a2strette',{id:'hands',w:820,init:V.LATO,
  beats:[
    B('The degree of a vertex is the number of edges that touch it. Imagine a party: the vertices are the guests, the edges are handshakes, and the number inside each circle is how many hands that person has shaken.'),
    B('^Let us add a handshake. Two degrees go up by one, because a handshake takes two hands. So the sum of the degrees is always twice the number of edges.',{run:tocchi(nn([4,5]),c0,.9),min:9}),
    B('The border is red when the degree is odd. ^Try as you like: you will never get only one odd vertex, or three.',{run:tocchi(nn([0,3,1,5]),c0,.9),min:8})
  ]}));
V.scene({id:'lemma',fig:'formula',w:900,scale:1,opts:{head:'Handshaking lemma',size:46,
    tex:R`⟦1|\sum_{v \in V} \dg(v)⟧⟦2|\;=\; 2\,|E|⟧`,
    notes:['the vertices of <b>odd</b> degree are always even in number']},
  beats:[
    B('This is the handshaking lemma: ^the sum of the degrees ^is twice the number of edges.',all(A('piece',1,c0,.6),A('piece',2,c1,.6))),
    B('Its consequence: ^the vertices of odd degree are always even in number. If there were three, the sum of all the degrees would be odd, and a double cannot be odd.',A('note',0,c0,.6))
  ]});

V.section('Total disorder does not exist');
V.scene(V.pg('a2ramsey',{id:'ramsey',w:860,init:V.LATO,
  beats:[
    B('Before going back to the bridges, a surprise. Five people at dinner. A blue line means that two people know each other, a dashed gray line that they do not. We want no triple of people who all know each other, a clique, and no triple of complete strangers, an independent set.'),
    B('Tap a line to change it. ^Three changes, and with five people we succeed.',{run:tocchi(['e2','e8','e3'],c0,1),min:7}),
    B('Now six people. ^There is a triple, in yellow. ^You may change the lines as you like: with six, one always remains.',{run:all(pressC('six',c0),V.toc(dt('e0'),V.c(1,.8)),V.toc(dt('e7'),V.c(1,2)),V.toc(dt('e12'),V.c(1,3.2))),min:8.8}),
    B('Why? ^Take one person, Ada. The others are five, so between the people she knows and the people she does not know, one group has at least three.',V.markC(()=>[ch(0)],c0,{hold:4,r:30})),
    B('Here she does not know four of them: ^Bo, Cleo, Eva and Fred. If two of the four are strangers to each other, like Cleo and Fred, with Ada they form a triple of strangers. If instead they all knew each other, they would be a clique. One way or the other, the triple is there.',V.markC(()=>[1,2,4,5].map(ch),c0,{hold:4,r:30})),
    B('It is the first example of Ramsey theory: a graph that is large enough must contain a piece that is completely full, or completely empty.')
  ]}));

V.section('Whoever comes in must go out');
V.scene(V.pg('a2ponti',{id:'bridges',w:860,init:V.LATO,
  beats:[
    B('Back to the walk. An Eulerian tour is a closed walk that uses every edge exactly once, and visits every vertex. A graph that has one is called Eulerian.'),
    B('Look at a vertex while the tour goes through it. Every time you come in by an edge, you go out by another: the edges are used up in pairs. So, to come back to the start, every degree must be even.',V.markC(()=>[dt('n3')()],.6,{hold:5,r:32})),
    B('If you do not need to come back, only two degrees can be odd: where you start and where you finish. In Königsberg all four are odd: ^five, three, three and three. The walk does not exist, and there is no need to try them all.',V.markC(()=>[0,1,2,3].map(i=>dt('n'+i)()),c0,{hold:4,r:32})),
    B('With one new bridge, ^two degrees become even, and the walk is possible. ^With a second one they are all even, and you can even come back home.',{run:all(tocchi(['n0','n2'],c0,.9),tocchi(['n1','n3'],c1,.9)),min:9})
  ]}));
V.scene({id:'theorem',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Euler’s theorem'],['big','A graph is Eulerian if and only if<br>it is <em>connected</em> and all its degrees are <em>even</em>.']]},
  beats:[
    B('And if all the degrees are even, is the tour really there? Euler says yes. ^A graph is Eulerian if and only if it is connected, and all its vertices have even degree.',all(A('line',0,0,.5),A('line',1,c0,.6)))
  ]});

V.section('Stitching cycles together');
V.scene(V.pg('a2euler',{id:'stitch',w:900,init:V.LATO,
  beats:[
    B('The proof is also an algorithm. All the degrees are even, so start walking: whenever you reach a vertex there is an edge to leave it, and sooner or later you come back to a vertex already visited. ^You have found a cycle.',passo(1,c0)),
    B('Remove it. The remaining degrees are still even, because every vertex of the cycle has lost two edges. ^So there is a second cycle, ^and a third, until the edges are finished.',all(passo(2,c0),passo(3,c1))),
    B('Now we stitch. ^Follow the first cycle. ^When you reach C, make a detour along the whole second cycle, and then go on.',{run:all(passo(4,c0),passo(5,c1)),min:9}),
    B('In the same way, ^at B we insert the third. Ten edges, in a single tour.',passo(6,c0)),
    B('Two tours that touch at a point are a single tour. Connectivity is needed here: it guarantees that some remaining cycle always touches the tour already built.')
  ]}));
V.scene(V.pg('a2casa',{id:'house2',w:820,init:V.LATO,
  beats:[
    B('And the little house? ^It has two vertices of odd degree, the two corners at the bottom. Imagine an extra edge between them: all the degrees become even, and the closed tour exists.',V.markC(()=>[dt('n0')(),dt('n1')()],c0,{hold:5,r:27})),
    B('Remove the extra edge, and the tour opens into a path from one bottom corner to the other. ^That is why starting from the roof never works.',V.markC(()=>[dt('n4')()],c0,{hold:3,r:27}))
  ]}));

V.section('In short');
V.scene({id:'short',fig:'cards',w:920,opts:{cols:3,head:'Three facts to remember',headOn:true,items:[
    {k:'Handshaking',h:K(R`\sum \dg(v) = 2|E|`),d:'the odd vertices are even in number',c:C.yellow},
    {k:'Ramsey',h:'Six people are enough',d:'there is always a triple of friends, or a triple of strangers',c:C.blue},
    {k:'Euler',h:'Connected, all degrees even',d:'exactly when a closed tour uses every edge once',c:C.green}]},
  beats:[
    B('So, three facts. ^The sum of the degrees is twice the number of edges. ^Among six people there is always a triple of friends or a triple of strangers. ^And a graph is Eulerian exactly when it is connected and all its degrees are even.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});
V.chiusura({big:'The sum of the degrees is twice the edges,',mid:'and a connected graph can be covered in a single tour<br>exactly when every degree is even.',
  say:'If one thing stays with you from this lesson, let it be this: ^the sum of the degrees is twice the number of edges, ^and a connected graph can be covered in a single tour exactly when every degree is even.',
  n:'Lesson 3',next:'A network of friends that nobody hands you:<br>we build it by tossing coins.',nextSay:'Here the graphs were in front of us. But nobody hands you the network of friendships of a university. In lesson three we build it by tossing coins, and there is still something we can say.'});
})();
