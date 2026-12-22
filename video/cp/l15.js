/* Computer Programming, lesson 15: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:15,title:'What is the shortest route between every pair of nodes?',subject:'Computer Programming',poster:['big',.9]});

V.section('Introduction');
V.titleScene(15,'What is the shortest route between every pair of nodes?','Three nested loops that solve all the trips at once.','Lesson fifteen. What is the shortest route between every pair of nodes?');
V.scene(V.cp('c15graph',{id:'graph',beats:[
  B('Four towns, and some one-way roads, each with a cost. Some costs are negative: on those roads somebody pays you. From zero to one, the direct road costs nine. ^But go to two first, ^and then to one: six point three.',{run:all(tp('0',.6),tp('2',c0),tp('1',c1)),min:16}),
  B('We want the best route for every pair. Sixteen trips here, a million with a thousand towns. The algorithm of Floyd and Warshall solves them all together, with three loops and one line of code.')
]}));
V.scene(V.cp('c15neg',{id:'neg',beats:[
  B('One thing would ruin everything: a loop that pays. With this road at two, going round costs three more each time. ^At minus one it is free. ^At minus two, every lap earns one, and the cheapest trip does not exist. So we assume that there are no negative cycles.',{run:all(sldC('cost of the road',2,-1,c0,1.2),sldC('cost of the road',-1,-2,c1,.7)),min:18})
]}));

V.section('Good routes are made of good pieces');
V.scene(V.cp('c15piece',{id:'piece',beats:[
  B('The best route from zero to five costs eighty-three. ^It passes through two. Then its two pieces must be the best ones: ten, plus seventy-three. If one could be improved, the whole route would improve.',{run:tp('2',c0),min:14})
]}));
V.scene(V.cp('c15loop',{id:'loop',beats:[
  B('This suggests a formula: the best cost from i to j is the minimum, over all the stops k, of the two pieces. It is true, and it is useless. ^To know zero five, you need zero three. ^But to know zero three, ^you need zero five. Nobody can go first.',{run:all(tp('c,0,5',c0),tp('c,0,3',c1),tp('c,0,5',c2)),min:17})
]}));

V.section('Open one town at a time');
V.scene({id:'formula',fig:'formula',w:920,scale:1,opts:{head:'Only the first k towns may be used as stops',size:36,tex:R`\begin{gathered}⟦1|r^{0}_{ij} = w_{ij}⟧\\[.7em]⟦2|r^{k+1}_{ij} \;=\; \min\big( r^{k}_{ij},\;\; r^{k}_{ik} + r^{k}_{kj} \big)⟧\end{gathered}`,notes:['no stops: only the direct roads','ignore the new town, or pass through it once'],list:false},beats:[
  B('Here is the idea. ^At the beginning no stop is allowed: the best you can do is the direct road. ^Then you open one town at a time. Each trip has two choices: ignore the new town, or pass through it once. And both halves use only towns that were opened before.',all(A('piece',1,c0,.6),A('note',0,c0,.5),A('piece',2,c1,.7),A('note',1,V.c(1,1.2),.5)))
]});
V.scene(V.cp('c15allow',{id:'allow',beats:[
  B('^Open town zero: one trip gets cheaper. ^Open town one: nothing changes. ^Town two: two trips improve. ^Town three: nothing. Finished. Every table depended only on the one before.',{run:all(pressC('Open town',c0),pressC('Open town',c1),pressC('Open town',c2),pressC('Open town',c3)),min:14.6})
]}));

V.section('Three loops');
V.scene({id:'code',fig:'code',w:900,scale:1,opts:{head:'Floyd-Warshall',size:22,src:'def floyd_warshall(w):\n    n = w.shape[0]\n    r = w.copy()\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                r[i,j] = min(r[i,j], r[i,k] + r[k,j])\n    return r',groups:[[0,1,2],[3],[4,5],[6,7]],hide:[1,2,3],notes:['copy, or you would change the matrix of the caller','three loops of n: twice the towns, eight times the time']},beats:[
  B('In Python it is very short. Start from a copy of the direct roads. ^For each town that opens, ^for every pair, ^keep the smaller of the two. One table is enough, because while town k opens, its own row and column do not change.',all(A('note',0,.8,.5),A('show',1,c0,.5),A('show',2,c1,.5),A('show',3,c2,.5),A('note',1,V.c(2,2.5),.5)),{min:16})
]});
V.scene(V.cp('c15big',{id:'big',beats:[
  B('The example of the notes, with six towns. There is no road from zero to five. ^After town one opens, ninety. ^After town two, eighty-five. ^After town four, eighty-three. The route found itself.',{run:all(V.playC(0,2,c0,1),V.stepC(3,c1),V.playC(3,5,c2,1)),min:14.4})
]}));
V.scene(V.cp('c15order',{id:'order',beats:[
  B('The three loops look alike. Can you write them in the natural order, i, j, k? ^Four costs come out wrong. ^With k outside, all right. Open a town, update everybody, and only then open the next one.',{run:all(pressC('i, j, k',c0),pressC('k, i, j',c1)),min:14.2})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Allow one more stop at a time.'],['mid','For every pair: is it cheaper to pass through it?'],['mid','The loop over <em>k</em> stays outside.'],['big','Next: the routes themselves, and no loops over i and j.']]},beats:[
  B('To sum up. Allow one more stop at a time. ^For every pair, ask whether passing through it is cheaper. ^And keep the loop over k outside. ^We have the costs. In the next lesson we find the routes, and we make the code two hundred times faster.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
