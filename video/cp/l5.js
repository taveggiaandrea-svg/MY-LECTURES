/* Computer Programming, lesson 5: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:5,title:'How do you search for a short TSP route?',subject:'Computer Programming',poster:['nn',.8]});

V.section('Introduction');
V.titleScene(5,'How do you search for a short TSP route?','The travelling salesman: a permutation, a move that reverses a block, four distances.','Lesson five. How do you search for a short route of the travelling salesman?');
V.scene(V.cp('c5anim',{id:'anim',beats:[
  B('Forty cities, and a route that visits them at random. A disaster. ^Now let us change two roads at a time, and keep the change only if the route gets shorter.',{run:V.tc(v=>V.seek(Math.round(v)),0,9,c0,5),min:11.2}),
  B('The knots come undone by themselves. ^The yellow curve is the length: it falls at once, and then slows down. From nineteen and a half to less than six.',{run:V.tc(v=>V.seek(Math.round(v)),9,20,0,5),min:9}),
  B('It is the simplest optimizer there is, and in this lesson we build it, piece by piece.')
]}));

V.section('The travelling salesman');
V.scene({id:'count',fig:'formula',w:900,scale:1,opts:{head:'How many different tours?',size:36,tex:R`\begin{gathered}⟦1|\frac{n!}{2n}⟧\\[1em]⟦2|n = 10:\ \ 181{,}440⟧\qquad⟦3|n = 20:\ \ 6 \cdot 10^{16}⟧\end{gathered}`,notes:['Any starting city, two directions: the same tour is counted 2n times.','With 200 cities the number has 373 digits.']},beats:[
  B('A salesman must visit all the cities once, and go home, travelling as little as possible. How many tours are there? The orders of n cities, divided by two n, because the same tour can start anywhere and go in two directions.',all(A('piece',1,1,.6),A('note',0,V.c(0,0),.6))),
  B('^With ten cities, a hundred and eighty thousand. ^With twenty, sixty million billion. ^With two hundred, the number has more than three hundred and seventy digits.',all(A('piece',2,c0,.5),A('piece',3,c1,.5),A('note',1,c2,.5)))
]});
V.scene(V.cp('c5nn',{id:'nn',beats:[
  B('First idea: always go to the nearest city. It seems sensible. At the beginning it goes well, but some cities are left behind, and at the end you have to fetch them with very long roads. Six point seven seven.'),
  B('The search by small changes, on the same cities, reaches five point six four. The second idea is better. How do you write it?')
]}));

V.section('A route is an array');
V.scene(V.cp('c5perm',{id:'perm',beats:[
  B('A route is a list of cities in the order in which you visit them. That is, a permutation: a shuffled array. Road number zero joins the city in position zero with the one in position one, and so on.'),
  B('And the last road? It goes from the last city back to the first. ^To avoid a special case you use the remainder of the division: position five plus one, modulo six, is zero.',{min:9})
]}));
V.scene(V.cp('c5swap',{id:'swap',beats:[
  B('The move: choose two roads, the red ones, and replace them with the two dotted ones. In the array it means something very simple. The block of cities between the two is reversed.'),
  B('^Done. The crossing has disappeared, and the route is one unit shorter.',{run:pressC('Make the move',c0),min:5.5})
]}));
V.scene({id:'code',fig:'code',w:900,scale:1,opts:{head:'The move and its cost',size:19,src:'new_route = route.copy()\nnew_route[e1+1:e2+1] = new_route[e2:e1:-1]   # reverse the block\n\ndelta_c = (dist[c11, c21] + dist[c12, c22]   # the two new roads\n         - dist[c11, c12] - dist[c21, c22])  # minus the two old ones',groups:[[0,1],[3],[4]],hide:[1,2],notes:['A slice with step −1.','Four distances, however many cities there are.']},beats:[
  B('In numpy the reversal is a single line: a slice [read|red] backwards.',all(A('line',0,0,.5),A('note',0,.8,.5))),
  B('And the change of cost? ^The two new roads, ^minus the two old ones. All the others are still there, and cancel out. Four numbers to read, whether the cities are ten or ten thousand.',all(A('show',1,c0,.5),A('show',2,c1,.5),A('note',1,V.c(1,1),.5)))
]});

V.section('All the distances at once');
V.scene(V.cp('c5dist',{id:'dist',beats:[
  B('Since the cities do not move, the distances are computed only once, at the beginning, and stored in a table. Row two, column five: zero point three four.'),
  B('With broadcasting there is no need for loops: a column of coordinates minus a row of coordinates gives all the differences. The table is symmetric, and on the diagonal there are zeros.')
]}));
V.scene(V.cp('c5restart',{id:'restart',lato:600,beats:[
  B('One run ends at a local minimum. Here, with a hundred cities, eight point eight four. ^So we launch it again, from other random routes.',{run:pressC('Run 5',c0),min:9.5}),
  B('Each time it stops somewhere else. The best one so far goes down, but less and less often. We need something smarter, and it will come.')
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','A route is a permutation. The move reverses a block.'],['mid','The change of cost needs only <em>four distances</em>.'],['mid','Accept if it does not get worse; restart, keep the best.'],['big','Next: the same optimizer, for any problem.']]},beats:[
  B('To sum up. A route is a permutation, and the move reverses a block of it. ^The change of cost needs only four distances. ^You accept the move if it does not make things worse, you restart, and keep the best. ^In the next lesson we rewrite this program so that it works with any problem.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
