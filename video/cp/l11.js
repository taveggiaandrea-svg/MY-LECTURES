/* Computer Programming, lesson 11: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:11,title:'What if you never solved the same subproblem twice?',subject:'Computer Programming',poster:['hand',.95]});

V.section('Introduction');
V.titleScene(11,'What if you never solved the same subproblem twice?','Dynamic programming is recursion with a notebook.','Lesson eleven. What if you never solved the same subproblem twice?');
V.scene(V.cp('c11count',{id:'count',beats:[
  B('A network of roads goes from left to right. At each layer you choose the next node, and every link has a cost. Which path is the cheapest? With four layers there are eighty-one.'),
  B('^With twenty layers, three and a half billion. But look at the links: only one hundred and seventy-one. The paths multiply, the links only add up. ^Today we find the best path with an effort proportional to the links.',{run:sldC('layers',4,20,c0,1.8),min:15})
]}));

V.section('Ask a smaller question');
V.scene({id:'relation',fig:'formula',w:920,scale:1,opts:{head:'What is the minimum cost to get here?',size:36,tex:R`\begin{gathered}⟦1|c(\text{node})⟧ ⟦2|\;=\; \min_{\text{previous}} \Big( c(\text{previous}) + \text{link} \Big)⟧\\[.7em]⟦3|c(\text{start}) = 0⟧\end{gathered}`,notes:['Suppose that you know the answer for the nodes just before.','the recursive relation, and the base case'],list:false},beats:[
  B('The trick is to change the question. Not, what is the best path. ^But: given a node, what is the minimum cost to get there?',A('piece',1,c0,.6)),
  B('Suppose that you already know the answer for the nodes just before. ^Then try them all, add the last link, and keep the smallest sum. ^At the start, the cost is zero.',all(A('note',0,0,.5),A('piece',2,c0,.7),A('piece',3,c1,.7),A('note',1,V.c(1,.6),.5)))
]});
V.scene(V.cp('c11hand',{id:'hand',aria:.95,beats:[
  B('Let us do it by hand. Under each node, the minimum cost found. To reach C you can come from S one, with zero point five, or from S two, with one point two. ^From S one.',{run:tp('S1',c0),min:12.6}),
  B('To reach E, ^better from C. ^H, from F. ^I, from D. ^And the finish, from H: one point six in all.',{run:all(tp('C',c0),tp('F',c1),tp('D',c2),tp('H',c3)),min:8.4}),
  B('Now walk back. Each node remembers where its minimum came from. ^H, ^F, ^C, ^and S one. The best path, for sure.',{run:all(tp('F1',.8),tp('H',V.c(0,-.38)),tp('F',V.c(0,.1)),tp('C',V.c(0,.55)),tp('S1',V.c(0,1.2))),min:10})
]}));

V.section('Recursion forgets');
V.scene(V.cp('c11tree',{id:'tree',beats:[
  B('The formula calls itself, so you can write it as a function that calls itself. But look: twenty-three calls, for thirteen nodes. In red, the questions that have already been answered.'),
  B('In a larger network the calls explode, like the paths. The remedy is simple: write each answer down the first time, and look it up afterwards. ^This notebook is called a memo.',{run:pressC('a memo',c0),min:12})
]}));
V.scene({id:'topdown',fig:'code',w:900,scale:1,opts:{head:'Top-down: recursion with a notebook',size:19,src:'def best_cost(node, memo):\n    if node in memo:\n        return memo[node]\n    if node in starts:\n        memo[node] = 0.\n        return 0.\n    best = np.inf\n    for prev in links_into[node]:\n        new = best_cost(prev, memo) + cost[prev, node]\n        best = min(best, new)\n    memo[node] = best\n    return best',groups:[[0],[1,2],[3,4,5],[6,7,8,9],[10,11]],hide:[1,2,3,4]},beats:[
  B('Here it is in Python. ^First, check whether the answer is already there. ^Then the base case. ^Then the formula: try all the previous nodes. ^And write the result down, before you return it.',all(A('show',1,c0,.5),A('show',2,c1,.5),A('show',3,c2,.5),A('show',4,c3,.5)),{min:15})
]});
V.scene(V.cp('c11top',{id:'calls',beats:[
  B('Let us watch it work. To know F one it asks H, ^which asks D, which asks B, which asks S two: a start. Then the answers come back, one by one.',{run:V.playC(1,7,V.c(0,-1.2),5),min:10.9}),
  B('^When D is asked again, the answer is in the memo. No work to do. ^In the end every node is solved once, and every link is looked at once.',{run:all(V.playC(7,16,.4,2.2),V.playC(16,33,V.c(1,-1),4)),min:10})
]}));

V.section('Bottom-up: fill the table in order');
V.scene(V.cp('c11mat',{id:'bottomup',beats:[
  B('But if the first answers appear at the start, why begin from the end? Fill a table, from the first layer to the last. When you reach a node, everything it needs is already there.'),
  B('^Layer one. ^Layer two: in numpy, old costs plus links, then the minimum of each column. ^Layer three. ^Layer four.',{run:all(V.stepC(1,c0),V.stepC(2,c1),V.stepC(3,c2),V.stepC(4,c3)),min:8.8}),
  B('^Then go backwards, and read where each minimum came from. No recursion, only loops. It is called bottom-up. And the loop over the layers must stay: layer three needs layer two finished.',{run:V.stepC(5,c0),min:13})
]}));
V.scene(V.cp('c11ties',{id:'ties',beats:[
  B('One last thing. ^When two ways cost the same, two correct programs can return two different paths. One keeps the first that it finds, the other the last. ^But never two different costs. Dynamic programming is exact.',{run:sldC('cost of the link',2,4,c0,1),min:14})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Write the answer in terms of the answers to smaller problems.'],['mid','Solve each of them once: a memo, or a table.'],['mid','Remember where each minimum came from, and walk back.'],['big','Next: an image that gets narrower by itself.']]},beats:[
  B('To sum up. Write the answer in terms of smaller answers. ^Solve each small problem only once, with a memo, or by filling a table. ^Remember where each minimum came from, and walk back. ^In the next lesson we use it on a photograph, to make it narrower without squeezing anything.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
