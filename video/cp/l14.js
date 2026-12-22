/* Computer Programming, lesson 14: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:14,title:'Can you fill the table from the bottom up?',subject:'Computer Programming',poster:['jump',.95]});

V.section('Introduction');
V.titleScene(14,'Can you fill the table from the bottom up?','Same formula, no recursion: two loops and one array. Then three problems from past exams.','Lesson fourteen. Can you fill the table from the bottom up?');
V.scene(V.cp('c14fill',{id:'fill',beats:[
  B('In the last lesson the function asked for length seven, which asked for six, down to zero. But we already know that we will need them all. So start from the smallest rod, and work your way up.'),
  B('^Length one. ^Length two: one plus one, or five whole. Five wins. ^And so on: everything a length needs is already on the table.',{run:all(V.playC(0,2,c0,1),V.playC(2,5,c1,2.6),V.playC(5,14,c2,4)),min:9.9}),
  B('The second array, whence, remembers the first piece that won. No function calls itself, and the notebook has become a plain array.',{run:V.playC(14,20,.6,4)})
]}));
V.scene(V.cp('c14work',{id:'work',beats:[
  B('How long does it take? Read it off the code. For each length, one turn for each possible first piece: here, thirty-six turns. ^With forty, eight hundred and twenty, against a thousand billion calls.',{run:sldC('length n',8,40,c0,1.8),min:14})
]}));
V.scene(V.cp('c14back',{id:'back',beats:[
  B('And where do you cut? The array does not contain the solution, but one instruction for each length. ^Seven long: ^cut a piece of one. ^Six are left: sell them whole. One plus seventeen, eighteen.',{run:all(sldC('length of the rod',4,7,c0,.7),tp('7',c1),tp('6',c2)),min:14})
]}));

V.section('Jumping with little energy');
V.scene(V.cp('c14jump',{id:'jump',beats:[
  B('The scheme is always the same, so the exams change the story. December twenty twenty-five. Each platform gives some energy, each jump costs some, and you can jump only if you have enough. ^Two platforms ahead: ^now we are stuck.',{run:tp('2',c0),min:16}),
  B('^Again. ^Three ahead, ^and one more. We arrive with one point eight.',{run:all(pressC('Start again',c0),tp('3',c1),tp('4',c2)),min:5.6}),
  B('The small question: what is the most energy with which I can stand on this platform? You arrive from one of the platforms before, if that jump is affordable. ^If none is, you write minus one: it cannot be reached.',{run:pressC('Show the table',c0),min:13})
]}));

V.section('How many ways to pay?');
V.scene(V.cp('c14coin',{id:'coin',beats:[
  B('August twenty twenty-five. Coins of one, two and five. In how many ways can you pay eight? Here you count, so the minimum becomes a sum: ^the ways without the five, plus the ways with at least one five.',{run:tp('w,3,8',c0),min:14}),
  B('Using a coin sends you to a cell of the same row, because you can use it again. And there is exactly one way to pay zero: give nothing.')
]}));
V.scene(V.cp('c14loops',{id:'loops',beats:[
  B('One row is enough, if you update it in place. With the coins in the outer loop, four can be paid in three ways. ^Exchange the two loops, and the ways become five. Now one plus two is different from two plus one. The order of the loops decides what you are counting.',{run:pressC('over the amounts',c0),min:17})
]}));

V.section('Does it come out exact?');
V.scene(V.cp('c14sum',{id:'sum',beats:[
  B('December twenty twenty-three. Three, seven, two and ten, each used at most once. Can you make fifteen? The table contains only yes or no. ^Fifteen: yes. Ten, plus two, plus three.',{run:tp('m,4,15',c0),min:14}),
  B('^Fourteen: no. It looks like the coins, but here using a number sends you to the row above, because each number exists only once. One index of difference, and it is another problem.',{run:tp('m,4,14',c0),min:12})
]}));
V.scene({id:'boxes',fig:'cards',w:900,scale:1,opts:{cols:3,head:'Before you write any code',items:[{k:'1',h:'The small question',d:'What does one cell of the table mean?'},{k:'2',h:'The base case',d:'Which cells are immediate?'},{k:'3',h:'The recursive relation',d:'How do you build one answer from the smaller ones?'}]},beats:[
  B('Every exercise can be told with three sentences. ^What the small question is. ^Which cases are immediate. ^And how an answer is built from the smaller ones. Then the loops follow by themselves.',all(A('card',0,c0,.5),A('card',1,c1,.5),A('card',2,c2,.5)))
]});
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Loop in the order of the dependencies: the smallest first.'],['mid','Store the decision next to the value, and walk back.'],['mid','Small question, base case, recursive relation.'],['big','Next: all the shortest routes, at the same time.']]},beats:[
  B('To sum up. Loop in the order of the dependencies, from the smallest problem up. ^Store the decision next to the value, and walk back. ^And before any code, fill those three boxes. ^In the next lesson we look for all the shortest routes between all the towns, at the same time.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
