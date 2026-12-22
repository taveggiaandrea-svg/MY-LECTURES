/* Computer Programming, lesson 10: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:10,title:'How do you teach the annealer a new problem?',subject:'Computer Programming',poster:['race',.95]});

V.section('Introduction');
V.titleScene(10,'How do you teach the annealer a new problem?','One optimizer, seven functions, and one number to watch.','Lesson ten. How do you teach the annealer a new problem?');
V.scene(V.cp('c10tsp',{id:'race',beats:[
  B('The same tangled tour, of eighty cities. On one side the greedy optimizer, on the other simulated annealing, with the same number of moves. ^Let them race.',{run:pressC('Start the race',c0),min:15}),
  B('At first the annealer looks foolish. Its tour stays a mess, while greedy is already done. Then it overtakes. The time spent accepting bad moves is what buys the better ending.',{min:12.3})
]}));

V.section('An optimizer that knows nothing');
V.scene(V.cp('c10code',{id:'code',beats:[
  B('Let us open the program. There are two loops: one over the temperatures, one over the moves. ^Ask the problem for a move. Ask how much the cost would change. ^Then toss the coin.',{run:all(V.stepC(1,.6),V.stepC(2,c0),V.stepC(3,c1)),min:12.3}),
  B('^If the answer is yes, tell the problem to carry it out. ^A worse move can be accepted too: this one had one chance in three. ^But the best tour ever seen is kept aside, with a copy.',{run:all(V.stepC(4,c0),V.stepC(11,c1),V.stepC(12,c2)),min:13}),
  B('^At the end, beta is infinite, and no worsening is accepted. ^The function returns the best, not the last.',{run:all(V.stepC(27,c0),V.stepC(38,c1)),min:8.2})
]}));
V.scene(V.cp('c10betas',{id:'betas',beats:[
  B('The list of temperatures has a simple shape: equally spaced values from beta zero to beta one, ^and then one last step at infinity.',{run:V.onceC(c0,()=>{}),min:9}),
  B('^In the lecture, for the salesman, beta goes from two to one hundred, ^in fifty steps. But what is hot and what is cold depends on the problem. So how do you choose?',{run:all(sldC('beta1',40,100,c0,1),sldC('annealing_steps',12,50,c1,1.2)),min:12})
]}));

V.section('One number to watch');
V.scene(V.cp('c10rate',{id:'rate',lato:570,prima:()=>V.svela(),init:()=>V.rivela(),beats:[
  B('You watch the acceptance rate, the fraction of the moves that were accepted. It is the thermometer of the run. Here, up to the last step, about half of the moves are still accepted. ^Too hot: raise beta one.',{run:pressC('too hot',c0),min:14}),
  B('^This one starts by accepting more than half, comes down smoothly, and ends near zero, while the cost follows. ^Well tuned.',{run:all(pressC('Next run',c0),pressC('well tuned',c1)),min:8.9}),
  B('^And this one accepts almost nothing from the beginning. ^It is greedy in disguise: lower beta zero.',{run:all(pressC('Next run',c0),pressC('too cold',c1)),min:7.9})
]}));

V.section('Seven functions, any problem');
V.scene({id:'seven',fig:'code',w:900,scale:1,opts:{head:'What a problem must know how to do',size:20,src:'init_config()              # start from a random configuration\ncost()                     # how much it costs now\npropose_move()             # suggest a small change\ncompute_delta_cost(move)   # how much the cost would change\naccept_move(move)          # carry it out\ncopy()                     # an independent copy\ndisplay()                  # draw it',groups:[[0,1],[2],[3],[4],[5,6]],hide:[0,1,2,3,4],notes:['The optimizer never changes. You only write the class.']},beats:[
  B('To solve something new, you do not touch the optimizer. You write a class, with seven methods. ^Start, and give the cost. ^Propose a small change. ^Say how much the cost would change. ^Carry it out. ^Copy, and draw.',all(A('show',0,c0,.5),A('show',1,c1,.5),A('show',2,c2,.5),A('show',3,c3,.5),A('show',4,V.c(4),.5),A('note',0,V.c(4,1.2),.5)))
]});
V.scene(V.cp('c10color',{id:'color',beats:[
  B('An exam asked this one. Three colours for a map: two countries with a border must be different. The cost is the number of borders with the same colour on both sides, here in red.'),
  B('A move is a pair: which point, and its new colour. ^Tap this one: ^some conflicts go, others may come. ^The annealer does the same thing, thousands of times, until there are none.',{run:all(tp('9',c0),V.onceC(c1,()=>{}),pressC('Let the annealer',c2)),min:12.3})
]}));

V.section('The change, not the cost');
V.scene(V.cp('c10match',{id:'match',beats:[
  B('The function called most often is the change of cost. In another exam you had to pair the blue points with the red ones, with the shortest possible lines.'),
  B('A move swaps the partners of two blue points. ^Take zero, ^and three. Two distances go, and two arrive. All the rest is the same.',{run:all(tp('0',c0),tp('3',c1)),min:10}),
  B('So you compute four distances, whether the points are ten or ten thousand. While you write it, keep the slow version next to it, and check that the two agree. Then remove the slow one.')
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','The optimizer never changes: you describe the problem.'],['mid','Compute the <em>change</em> of cost, and check it against the slow version.'],['mid','Acceptance: from about a half, down to a few percent.'],['big','Next: solving the same small problem only once.']]},beats:[
  B('To sum up. The optimizer never changes: you describe your problem with seven small functions. ^Compute only the change of cost, and check it. ^And tune the temperature by watching the acceptance, from about a half down to a few percent. ^In the next lesson, a different idea: some problems can be solved exactly, if you never solve the same small problem twice.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
