/* Computer Programming, lesson 7: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:7,title:'What can a drunk walker compute?',subject:'Computer Programming',poster:['walk',.95]});

V.section('Introduction');
V.titleScene(7,'What can a drunk walker compute?','Processes that only remember the present, and the distribution a long walk settles on.','Lesson seven. What can a drunk walker compute?');
V.scene(V.cp('c7walk',{id:'walk',prima:()=>V.svela(),init:()=>V.rivela(),beats:[
  B('A drunk man stands on a grid. At every tick he takes one step, up, down, left or right, all equally likely. ^Where will he be after a hundred steps? Nobody can say.',{run:all(pressC('Start again',.4),pressC('Walk',c0)),min:12}),
  B('Now ^a thousand of them, all from the centre. ^Watch.',{run:all(pressC('1,000',c0),pressC('Walk',c1)),min:10}),
  B('A round cloud, about nine steps away on average. Start again, and you get the same cloud. A single path is unpredictable. The distribution of many paths is not, and today we learn to compute it.')
]}));

V.section('Random points, and their limit');
V.scene(V.cp('c7vol',{id:'vol',beats:[
  B('We already know one use of chance: throw points in a box, count how many fall inside, and you have a volume. The error shrinks like one over the square root of n. ^In one dimension a regular grid is far better.',{run:V.onceC(c0,()=>{}),min:13}),
  B('But add dimensions. ^With three, the grid needs a million points, and chance needs ten thousand. ^With six, there is no contest.',{run:all(sldC('dimensions',1,3,c0,.9),sldC('dimensions',3,6,c1,1)),min:9.4})
]}));
V.scene(V.cp('c7needle',{id:'needle',beats:[
  B('There is a weak spot. Suppose that the function is large only inside a disc. With a wide disc, the estimates stay close to one, the exact value.'),
  B('^Now shrink it, ^and throw. ^Again. Most points land where nothing happens. The estimate is zero, and now and then it is enormous. Blind points do not know where to look. A walk could: the next point depends on the current one.',{run:all(sldC('radius',.3,.04,c0,1),pressC('Throw',c1),pressC('Throw',c2),V.onceC(V.c(2,1.4),()=>[...V.box.querySelectorAll('button')].find(b=>b.textContent.includes('Throw')).click()),V.onceC(V.c(2,2.6),()=>[...V.box.querySelectorAll('button')].find(b=>b.textContent.includes('Throw')).click())),min:14})
]}));

V.section('Only the present counts');
V.scene({id:'markov',fig:'formula',w:900,scale:1,opts:{head:'The Markov property',size:35,tex:R`⟦1|\mathbb{P}(x^{t+1} \mid x^t,\; x^{t-1},\dots,x^0)⟧ ⟦2|\;=\; \mathbb{P}(x^{t+1} \mid x^t)⟧`,notes:['where you go next, given everything that happened','depends only on where you are now','The drunk walker: yes. &nbsp; Cards drawn and not put back: no.'],list:false},beats:[
  B('To compute a crowd we need one property. ^In general, where you go next may depend on your whole history.',all(A('piece',1,c0,.6),A('note',0,V.c(0,.4),.5))),
  B('In a Markov chain ^it depends only on where you are now. The past is forgotten. ^The drunk walker is one. Cards drawn from a deck and not put back are not: you must remember which ones are gone.',all(A('piece',2,c0,.6),A('note',1,V.c(0,.4),.5),A('note',2,c1,.6)))
]});

V.section('Probability flows like water');
V.scene(V.cp('c7flow',{id:'flow',beats:[
  B('Now stop following one walker, and follow the probability. Think of three tanks. All the water starts in the first. At each tick, every tank sends away its water along the arrows, in fixed proportions.'),
  B('^One step: half stays, half goes on. ^Another. ^And another.',{run:all(pressC('One step',c0),pressC('One step',c1),pressC('One step',V.c(1,1.15))),min:5.9}),
  B('No water is created or lost. ^Keep going, and the levels stop changing: one seventh, two sevenths, four sevenths. The flows go on, but every tank gets back exactly what it gives.',{run:all(...Array.from({length:9},(_,k)=>V.onceC(V.c(0,.2+k*1.15),()=>[...V.box.querySelectorAll('button')].find(b=>b.textContent==='One step').click()))),min:14})
]}));

V.section('One step is one product');
V.scene(V.cp('c7Q',{id:'matrix',beats:[
  B('All these proportions fit in one matrix. Here the walker lives on nine points, and leaving from one side brings you back from the other. The column is where you are. The row is where you go.'),
  B('^From one ^to two: a quarter. ^From one to five: zero, they are not neighbours. ^Every column adds up to one, because from anywhere you must end up somewhere.',{run:all(tp('n,1',c0),tp('c,1,0',c1),tp('c,4,0',c2),tp('n,5',c3)),min:11.2})
]}));
V.scene({id:'product',fig:'formula',w:900,scale:1,opts:{head:'Many steps are many products',size:36,tex:R`⟦1|\rho^{(t+1)} = Q\,\rho^{(t)}⟧ ⟦2|\qquad\Longrightarrow\qquad \rho^{(t)} = Q^{\,t}\,\rho^{(0)}⟧`,notes:['row by column: for every destination, add up all the possible origins','<span class="mono" style="color:#ffd479">p[:] = Q @ p</span> &nbsp; again and again'],list:false},beats:[
  B('The flow of the water is exactly the product of a matrix and a vector. ^So t steps are t products. ^In Python, one line inside a loop.',all(A('piece',1,0,.6),A('note',0,.9,.5),A('piece',2,c0,.6),A('note',1,c1,.5)),{min:10})
]});

V.section('Where it settles');
V.scene(V.cp('c7conv',{id:'conv',beats:[
  B('Take a random chain with five states, and four different starting points. ^One step. ^Two. ^Three.',{run:all(sldC('steps t',0,1,c0,.4),sldC('steps t',1,2,c1,.4),sldC('steps t',2,3,c2,.4)),min:7.3}),
  B('^After six steps, nobody can tell where each one started. They all agree at two decimals. The limit is called the stationary distribution: apply Q, and you get it back unchanged.',{run:sldC('steps t',3,6,c0,1),min:12})
]}));
V.scene(V.cp('c7time',{id:'time',beats:[
  B('Be careful about what settles. ^A single walker never stops: he keeps jumping between the three states for ever.',{run:pressC('Run',c0),min:9}),
  B('It is the fraction of time he spends in each state that settles, on the same numbers. So a simulation that is long enough gives you a sample from the stationary distribution.')
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','A Markov chain forgets everything but the current state.'],['mid','One step of the probabilities is one product: <em>p = Q @ p</em>.'],['mid','In the long run many chains settle on a stationary distribution.'],['big','Next: choose the distribution, then build the chain.']]},beats:[
  B('To sum up. A Markov chain forgets everything but the current state. ^One step of the probabilities is one matrix product. ^And in the long run, many chains settle on a stationary distribution, whatever the start. ^In the next lesson we go backwards: first choose the distribution, then build the chain that reaches it.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
