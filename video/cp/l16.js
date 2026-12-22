/* Computer Programming, lesson 16: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:16,title:'How do you remember the route and lose the loops?',subject:'Computer Programming',poster:['pred',.9]});

V.section('Introduction');
V.titleScene(16,'How do you remember the route and lose the loops?','One table of integers holds all the best routes. One line of numpy replaces two loops.','Lesson sixteen. How do you remember the route, and lose the loops?');
V.scene(V.cp('c16pred',{id:'pred',beats:[
  B('We know that the best trip from zero to five costs eighty-three. But where does it go? Writing down every route would be a waste. It is enough to know the last town before the destination.'),
  B('^Before five comes one. ^Then ask again: before one comes four. ^Before four comes two. ^Before two, zero: the start. We never left row zero.',{run:all(tp('p,0,5',c0),tp('p,0,1',c1),tp('p,0,4',c2),tp('p,0,2',c3)),min:10.8})
]}));

V.section('Update two tables together');
V.scene({id:'code',fig:'code',w:900,scale:1,opts:{head:'Update two tables together',size:21,src:'for k in range(n):\n    for i in range(n):\n        for j in range(n):\n            r_new = r[i,k] + r[k,j]\n            if r_new < r[i,j]:\n                r[i,j] = r_new\n                pred[i,j] = pred[k,j]     # not k!',groups:[[0,1,2],[3,4,5],[6]],hide:[2]},beats:[
  B('How do you fill that table? When a trip gets cheaper by passing through k, ^its last stretch becomes the last stretch of the trip from k to j. Not k! This is where everybody slips.',all(A('show',2,c0,.5),A('line',2,V.c(0,.8),.5)),{min:11})
]});
V.scene(V.cp('c16rule',{id:'rule',beats:[
  B('Let us try the wrong line. ^From zero, ^to five. The table promised eighty-three, but this route costs one hundred and twenty-four: a stretch was skipped. The town k is on the way, but it is not the last stop.',{run:all(tp('0',c0),tp('5',c1)),min:14}),
  B('^With the right line, the route and the cost agree.',{run:pressC('pred[k,j]',c0),min:4.1})
]}));

V.section('All the pairs at once');
V.scene(V.cp('c16vec',{id:'vec',beats:[
  B('Now the speed. Fix k, and look at the two inner loops. For each pair, they add a number of column k and a number of row k. A column plus a row: numpy fills the whole table in one go. ^This is broadcasting.',{run:sldC('k',1,2,c0,.5),min:15}),
  B('But the column must stand up, with a reshape. ^Without it, both are flat, and you get four numbers instead of sixteen, repeated in every row. No error appears. Only wrong costs.',{run:V.onceC(c0,()=>[...V.box.querySelectorAll('button')].find(b=>b.textContent.trim()==='r[:,k]').click()),min:13})
]}));
V.scene(V.cp('c16mask',{id:'mask',beats:[
  B('Then change only what improves. Compare the two tables: ^here, ^here, ^and here the new cost is smaller. This table of true and false is called a mask. ^Used as an index, it writes only in those cells.',{run:all(tp('r,0,2',c0),tp('r,1,2',c1),tp('r,2,1',c2),pressC('Run r[to_update]',c3)),min:14.1})
]}));
V.scene(V.cp('c16time',{id:'time',beats:[
  B('The loop over k stays. The other two are gone. With a hundred towns, half a second becomes three milliseconds: about two hundred times faster. ^With two hundred towns, five seconds become twenty-two milliseconds. The operations are the same. They are done in compiled code.',{run:pressC('200',c0),min:17})
]}));

V.section('Catch a negative cycle');
V.scene(V.cp('c16neg',{id:'neg',aria:.97,beats:[
  B('And how do you notice a loop that pays? Look at the diagonal: the cost of going from a town back to itself. It starts at zero. ^Lower this road, ^and the diagonal goes below zero: somebody has found a negative cycle.',{run:all(sldC('cost of the road',33,8,c0,1.6),sldC('cost of the road',8,6,c1,.6)),min:15.2})
]}));
V.scene(V.cp('c16arb',{id:'arb',beats:[
  B('Sometimes it is good news. Change euros into dollars, dollars into francs, francs back into euros. The logarithm turns the products into sums, and the minus sign turns a gain into a cost. ^If the dollar moves a little, a negative cycle appears: a hundred euros become a hundred and one.',{run:sldC('from EUR to USD',1.08,1.1,c0,1.4),min:18})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Store only the last step of each best route, and rebuild it backwards.'],['mid','<em>pred[i,j] = pred[k,j]</em>, not k.'],['mid','Two loops become a column plus a row, and a mask.'],['big','Next: no more networks. A curve, in the fog.']]},beats:[
  B('To sum up. Store only the last step of each route, and rebuild it backwards. ^When you pass through k, copy the last step of its route, not k itself. ^Two loops become one line of numpy and a mask. ^In the next lesson the networks end. We walk down a curve, in the fog.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
