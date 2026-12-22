/* Computer Programming, lesson 23: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:23,title:'Who comes next, and how do you remove a node?',subject:'Computer Programming',poster:['succ',.9]});

V.section('Introduction');
V.titleScene(23,'Who comes next, and how do you remove a node?','The next key, five ways of leaving a tree, and one missing line.','Lesson twenty-three. Who comes next, and how do you remove a node?');
V.scene(V.cp('c23min',{id:'min',beats:[
  B('Where is the smallest key of a subtree? Smaller always means left. So go left, until there is no left any more. The largest is all the way to the right. ^No comparison is needed: the shape of the tree already says everything.',{run:tp('35',c0),min:15})
]}));

V.section('The next one');
V.scene(V.cp('c23succ',{id:'succ',beats:[
  B('Who comes right after a given key? It is called the successor. ^If the node has a right subtree, it is in there: one step to the right, and then always left. After one hundred and fifty-seven comes one hundred and sixty-one.',{run:all(pressC('successor',.3),tp('157',c0)),min:14.9}),
  B('If it has no right subtree, you climb. ^From sixty-seven you go up, until you arrive from a left child: sixty-eight. ^If that never happens, you started from the largest, and nobody comes next.',{run:all(tp('67',c0),tp('194',c1)),min:13.2})
]}));

V.section('You cannot just cut');
V.scene(V.cp('c23naive',{id:'naive',beats:[
  B('Now remove a node. Is it enough that its parent forgets it? ^Cut one hundred and thirty-nine: eight other nodes are lost with it. They hung only from there, and nobody can reach them any more.',{run:tp('139',c0),min:12.6})
]}));
V.scene(V.cp('c23trans',{id:'trans',beats:[
  B('So somebody must take its place. The basic operation is called transplant: take a subtree, and hang it in the place of another. ^Find the parent. ^Was the old node on its left? Then the left reference changes. ^And the new node gets a new parent. Every arrow is two references, one down and one up.',{run:all(V.stepC(1,c0),V.stepC(2,c1),V.stepC(3,c2)),min:19})
]}));

V.section('Five cases');
V.scene({id:'cases',fig:'cards',w:900,scale:1,opts:{cols:3,head:'Who takes its place?',items:[{k:'case 1',h:'No children',d:'Nobody. One reference changes.'},{k:'cases 2 and 3',h:'One child',d:'The child.'},{k:'cases 4 and 5',h:'Two children',d:'The successor.'}]},beats:[
  B('There are five cases, but only three ideas. ^No children: nobody takes its place. It is the cheapest case. ^One child: the child does. ^Two children: the successor. It is larger than everything on the left, smaller than everything else on the right, and it never has a left child, so it is easy to move.',all(A('card',0,c0,.5),A('card',1,c1,.5),A('card',2,c2,.5)))
]});
V.scene(V.cp('c23five',{id:'five',beats:[
  B('The delicate case. We remove fifty, and its successor is sixty, further down. The order of the operations matters. ^First sixty leaves its place to its right child. ^Then it takes the two subtrees. ^And then it goes to the place of fifty.',{run:all(V.stepC(1,c0),V.stepC(2,c1),V.stepC(3,c2)),min:16}),
  B('^In the other order, ^sixty-five is lost, ^and then you have a circle.',{run:all(pressC('attach the subtrees',c0),V.stepC(0,V.c(0,.1)),V.stepC(1,c1),V.stepC(2,c2)),min:6.6})
]}));

V.section('A missing line');
V.scene(V.cp('c23root',{id:'root',prima:()=>{},beats:[
  B('There is one more thing. In the code of the lecture, when the deleted node is the root, the new root keeps its old parent. The printout is right, searches work. But ask for the successor of the largest key. ^Eighty, seventy, sixty, seventy, sixty: the climb never ends.',{run:all(V.onceC(.1,()=>V.seek(0)),V.playC(0.001,14,c0,5)),min:20,pad:1.8}),
  B('^One line is missing: the parent of the new root must be None. ^Now the climb stops, and the answer is right.',{run:all(pressC('with the missing line',c0),V.stepC(0,V.c(0,.1)),V.playC(0.001,3,c1,1.6)),min:9.4})
]}));
V.scene({id:'line',fig:'code',w:900,scale:1,opts:{head:'The root has no parent',size:22,src:'if parent is None:\n    self.root = root\n    if root is not None:\n        root.parent = None      # the missing line\n    return',groups:[[0,1],[2,3],[4]],hide:[]},beats:[
  B('Here it is. ^If the old node was the top of the tree, the new one becomes the root, and a root has no parent. In a test with three thousand random trees, without this line the root was wrong in six trees out of ten. With it, never.',A('line',1,c0,.5),{min:14})
]});
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','The next key: right once and then always left, or up until you arrive from the left.'],['mid','Never just cut: transplant.'],['mid','With two children, the successor inherits the place.'],['big','Next: the whole course, and 72 exam questions.']]},beats:[
  B('To sum up. The next key is one step right and then always left, or up, until you arrive from the left. ^Never just cut: hang something in its place. ^With two children, the successor inherits. ^And this was the last topic. In the final lesson you find the map of the whole course, and seventy-two questions to get ready for the exam.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
