/* Computer Programming, lesson 4: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:4,title:'What makes an optimization problem hard?',subject:'Computer Programming',poster:['walk',.9]});

V.section('Introduction');
V.titleScene(4,'What makes an optimization problem hard?','Too many solutions to try them all, and a simple idea that almost always gets stuck.','Lesson four. What makes an optimization problem hard?');
V.scene({id:'def',fig:'formula',w:900,scale:1,opts:{head:'An optimization problem',size:38,tex:R`⟦1|\text{find } x \in X⟧ ⟦2|\ \text{ with the smallest } c(x)⟧`,notes:['X: all the configurations. All the routes, all the timetables, all the ways of cutting.','c: the cost of each one.','It sounds easy. Try them all, and keep the best.'],list:false},beats:[
  B('Finding the shortest route, the best timetable, the cheapest way to cut a piece of steel. They all have the same form. There is a set of possible configurations, X. ^And each one has a cost.',all(A('piece',1,0,.6),A('note',0,.8,.5),A('piece',2,c0,.6),A('note',1,c0,.5))),
  B('Find the one that costs least. ^It sounds easy: try them all.',A('note',2,c0,.6))
]});

V.section('Too many to try');
V.scene(V.cp('c4grow',{id:'grow',beats:[
  B('Suppose that a configuration is a string of bits. With thirty bits there are a billion of them. If the computer checks a billion per second, it takes one second.'),
  B('Fifty bits: ^thirteen days. ^Sixty: thirty-six years. ^Eighty: thirty-eight million years.',{run:all(sldC('length',30,50,c0,.9),sldC('length',50,60,c1,.7),sldC('length',60,80,c2,1.2)),min:6.9}),
  B('A faster computer does not help. One a thousand times faster only gives you ten more bits. You need another idea.')
]}));

V.section('Always go downhill');
V.scene(V.cp('c4cube',{id:'cube',beats:[
  B('The idea is not to look at everything, but to move. You need a notion of neighbour. For strings of bits, two are neighbours if they differ in a single bit.'),
  B('From zero zero zero ^you go to one zero zero, ^then to one one zero, ^then to one one one. Small steps, but they reach everything.',{run:all(tp('100',c0),tp('110',c1),tp('111',c2)),min:8})
]}));
V.scene(V.cp('c4walk',{id:'walk',beats:[
  B('Here each circle is a configuration, with its cost in yellow, and the lines join neighbours. The greedy rule is: look at a neighbour, and go there only if the cost does not go up.'),
  B('We start at twelve, cost two and a half. ^Ten costs zero point six: accepted. ^Six costs zero point five: accepted.',{run:all(tp('10',c0),tp('6',c1)),min:8}),
  B('And now we are stuck. Every neighbour of six costs more. This is a local minimum. The best of all was nine, with zero point two, two steps away. ^But to get there you have to go up first, and greedy never goes up.',{run:ringC(()=>[...V.stage.querySelectorAll('[data-t="9"]')],c0,{hold:3}),min:12})
]}));

V.section('Two ways out');
V.scene(V.cp('c4restart',{id:'restart',beats:[
  B('First remedy: try again. The outcome depends on where you start. From some configurations you always reach nine, from others never. On average it works thirty-eight times out of a hundred.'),
  B('So you start many times at random, and keep the best result. Two attempts, sixty-two percent. Ten attempts, ninety-nine. ^Let us launch ten.',{run:pressC('Run 10',c0),min:9}),
  B('On real problems, however, the local minima are not three. They are millions. The second remedy is deeper: sometimes accept something worse. It will take us a few lessons.')
]}));

V.section('Look only at what changes');
V.scene(V.cp('c4delta',{id:'delta',beats:[
  B('One more thing makes the difference in practice. In a long route you replace one node with another. Do you add up the whole length again? No: only four pieces have changed.'),
  B('^With twenty nodes it makes little difference. ^With two thousand, it is five hundred times less work, at every single move. We will always write a function for this: the change of cost.',{run:sldC('intermediate',20,2000,c1,1.5),min:10})
]}));
V.scene(V.cp('c4layer',{id:'layer',beats:[
  B('There is another way of being greedy: build the solution piece by piece, always choosing the cheapest one. ^Here we go from left to right, taking the cheapest road each time.',{run:pressC('Let partial',c0),min:12}),
  B('It starts very well, with zero point three. And it pays for it at the end: two point six in all, while a cheaper path exists. Being clever at each step is not the same as being clever.')
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','The configurations grow exponentially: you cannot try them all.'],['mid','Greedy moves to better neighbours, and stops at a <em>local minimum</em>.'],['mid','Restart many times. And compute only what changes.'],['big','Next: a salesman, two hundred cities.']]},beats:[
  B('To sum up. The configurations grow exponentially, and you cannot try them all. ^Greedy moves from neighbour to neighbour, and stops at a local minimum. ^You restart many times, and at each move you compute only what changes. ^In the next lesson we do it for real: a salesman, and two hundred cities.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
