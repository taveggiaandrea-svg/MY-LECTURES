/* Computer Programming, lesson 6: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:6,title:'How do you write an optimizer that works for any problem?',subject:'Computer Programming',poster:['ring',.9]});

V.section('Introduction');
V.titleScene(6,'How do you write an optimizer that works for any problem?','A class for the problem, a function for the search, and the traps of references and copies.','Lesson six. How do you write an optimizer that works for any problem?');
V.scene({id:'start',fig:'text',w:880,scale:1,opts:{gap:22,lines:[['kick','Where we are'],['mid','The search of lesson 5 works, but only for the salesman.'],['big','Tomorrow you have a timetable to optimize. Do you start again?']]},beats:[
  B('The optimizer of lesson five works. But cities and routes are everywhere in the code. ^Tomorrow you have a timetable to optimize. Do you write everything again?',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.6)))
]});

V.section('Two halves that do not know each other');
V.scene({id:'greedy',fig:'code',w:900,scale:1,opts:{head:'The optimizer',size:18,src:'def greedy(probl, num_iters):\n    probl.init_config()\n    c = probl.cost()\n    for t in range(num_iters):\n        move = probl.propose_move()\n        delta_c = probl.compute_delta_cost(move)\n        if delta_c <= 0:\n            probl.accept_move(move)\n            c += delta_c\n    return c',groups:[[1],[2],[4],[5],[7]],notes:['Not one word about cities.']},beats:[
  B('Read this function. Prepare a random configuration. ^Compute its cost. ^Propose a move. ^Ask how much the cost would change. ^If it does not get worse, accept it.',all(A('line',0,0,.4),A('line',1,c0,.4),A('line',2,c1,.4),A('line',3,c2,.4),A('line',4,c3,.4))),
  B('There is not a single word about cities. It asks everything to an object, the problem, by calling methods with an agreed name.',all(V.onceC(0,()=>V.api.off()),A('note',0,1,.6)))
]});
V.scene({id:'methods',fig:'cards',w:900,scale:1,opts:{cols:3,head:'What a problem must know how to do',items:[{k:'init_config',h:'a random start',c:C.blue},{k:'cost',h:'the full cost',c:C.yellow},{k:'propose_move',h:'a random neighbour',c:C.orange},{k:'compute_delta_cost',h:'the change of cost',c:C.pink},{k:'accept_move',h:'make the move',c:C.green},{k:'copy',h:'an independent copy',c:C.purple}]},beats:[
  B('Six methods. ^A random start, and the cost. ^A proposal, and how much it would change the cost. ^How to make the move, and how to make a copy. To solve a new problem you write these, and nothing else.',all(A('head',0,0,.5),A('card',0,c0,.4),A('card',1,V.c(0,.8),.4),A('card',2,c1,.4),A('card',3,V.c(1,1),.4),A('card',4,c2,.4),A('card',5,V.c(2,1),.4)))
]});

V.section('Two names for one array');
V.scene(V.cp('c6alias',{id:'alias',beats:[
  B('Now the traps. The route lives inside the object: self dot route. ^In a method you write: route equals self dot route. Nothing has been copied. They are two names for the same array.',{run:pressC('route = self.route',c0),min:10}),
  B('^If you write inside it, both see the change. ^But if you assign a new array to the name route, only that name moves. The object stays as it was, and your move is lost.',{run:all(pressC('route[0] = 5',c0),pressC('route = np.full',c1)),min:11})
]}));
V.scene(V.cp('c6copy',{id:'copy',beats:[
  B('The same thing happens when you save the best result. Best equals problem. ^It looks saved. ^But at the next restart the object is overwritten, and your best route disappears with it.',{run:all(pressC('Save the best',c0),pressC('Next restart',c1)),min:11}),
  B('^A deep copy duplicates everything, arrays included. ^Now the restart touches only the original.',{run:all(pressC('copy.deepcopy',c0),pressC('Save the best',V.c(0,1.6)),pressC('Next restart',c1)),min:8})
]}));

V.section('A fair move');
V.scene(V.cp('c6ring',{id:'ring',beats:[
  B('One last detail, which looks harmless. To propose a move you draw two roads at random. The second cannot be the same as the first, or one of its two neighbours. There are ten roads, and seven are good.'),
  B('So: from the first road jump forward by two, plus a random number from zero to six. ^Whatever comes out, you always land on a valid road, and each one has the same probability.',{run:sldC('r = randint',0,6,c0,3),min:11})
]}));
V.scene(V.cp('c6wrong',{id:'wrong',beats:[
  B('This other version seems equivalent: draw the first number, then the second among the larger ones. ^Let us draw a few thousand pairs.',{run:all(pressC('Draw 1,000',c0),pressC('Draw 1,000',V.c(0,.8)),pressC('Draw 1,000',V.c(0,1.6))),min:9}),
  B('It is not fair at all: the pairs at the bottom come out up to ten times more often. For greedy it is a small defect. For the method we will see soon, it would be a serious mistake.')
]}));

V.section('Another problem, the same optimizer');
V.scene(V.cp('c6latin',{id:'latin',prima:()=>V.via('.duo'),beats:[
  B('A Latin square: each number once in every row and in every column. What is the cost? The number of wrong rows and columns, here three. The move: change one cell.'),
  B('You write the class, and pass it to the same function as before. Greedy has not changed by a single comma.')
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','The problem in a class, the search in a function.'],['mid','<code>a = b</code> does not copy. To save the best you need a <em>copy</em>.'],['mid','All the moves must have the same probability.'],['big','Next: walks at random that compute something.']]},beats:[
  B('To sum up. The problem goes in a class, the search in a function. ^An assignment does not copy: to save the best you need a real copy. ^And all the moves must have the same probability. ^In the next lesson we leave optimization for a while, and follow a drunk man walking at random.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
