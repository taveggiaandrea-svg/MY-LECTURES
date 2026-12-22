/* Computer Programming, lesson 22: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:22,title:'How do you keep data sorted while it keeps changing?',subject:'Computer Programming',poster:['search',.9]});

V.section('Introduction');
V.titleScene(22,'How do you keep data sorted while it keeps changing?','A tree where every node says: smaller this way, larger that way.','Lesson twenty-two. How do you keep data sorted, while it keeps changing?');
V.scene(V.cp('c22list',{id:'list',beats:[
  B('A tournament keeps its scores in order, and new ones keep arriving. In a sorted array, finding the place is quick: you halve the interval each time. But then somebody has to move. For fifty-two, five elements. ^For a two, all of them.',{run:sldC('new score',52,2,c0,1.6),min:16}),
  B('With a million scores, that is half a million moves for each arrival. We need a structure where the order does not depend on the position in memory.')
]}));

V.section('One rule');
V.scene({id:'rule',fig:'text',w:880,scale:1,opts:{gap:24,lines:[['kick','Binary search tree'],['big','Everything on the left is smaller.'],['big','Everything on the right is larger.'],['mid','<em>Everything</em> in the subtree, not only the child.']]},beats:[
  B('Put each value in a node, and let it point to at most two others. This is a binary search tree, and it has one rule. ^Everything in the left subtree is smaller than the node. ^Everything in the right one is larger. ^Everything, not only the child.',all(A('line',0,0,.5),A('line',1,c0,.5),A('line',2,c1,.5),A('line',3,c2,.5)))
]});
V.scene(V.cp('c22prop',{id:'prop',aria:.97,beats:[
  B('Look at this tree. Something is wrong. ^It is fifty-five: it is larger than its parent, thirty, but it is in the left subtree of fifty. This is the most common mistake.',{run:tp('55',c0),min:12})
]}));

V.section('Go down until there is room');
V.scene(V.cp('c22ins',{id:'insert',prima:()=>V.stage.querySelectorAll('button').forEach(b=>{if(b.textContent==='Start again')b.parentNode.remove()}),beats:[
  B('To insert a key, start from the root, and ask one question at each node: am I smaller or larger? One hundred and ninety-three is larger than thirty-five: ^go right. Larger than one hundred and seventy-six: ^right again. There is nobody there. That is its place.',{run:all(pressC('larger',c0),pressC('larger',c1)),min:17}),
  B('The new node becomes a child of the last one visited, and nobody else moves. That is the whole point.')
]}));
V.scene(V.cp('c22search',{id:'search',beats:[
  B('Search is the same walk. For ninety-seven, eight comparisons. ^For one hundred, nine, and then nobody. If it were in the tree, it would have to be exactly there. Forty-one nodes were never looked at.',{run:sldC('key',97,100,c0,.6),min:14})
]}));

V.section('Sorted, for free');
V.scene({id:'order',fig:'code',w:900,scale:1,opts:{head:'All the keys, in order',size:21,src:'def in_order_print(self, node=None):\n    if node is None:\n        node = self.root\n    if node.left is not None:\n        self.in_order_print(node=node.left)\n    print(node)\n    if node.right is not None:\n        self.in_order_print(node=node.right)',groups:[[0,1,2],[3,4],[5],[6,7]],hide:[1,2,3]},beats:[
  B('How do you print all the keys in order? The rule already says it. ^First everything on the left, ^then the node, ^then everything on the right. And everything on the left is a tree too, so the method calls itself.',all(A('show',1,c0,.5),A('show',2,c1,.5),A('show',3,c2,.5)),{min:14})
]});
V.scene({id:'orderfig',...V.cp('c22order',{id:'orderfig',beats:[
  B('^Go as far left as you can, and then come back. Each key comes out in its turn, from the smallest to the largest. No sorting at all.',{run:V.tc((v,s)=>{if(s<=0)return;const K=[...V.stage.querySelectorAll('[data-t]')].map(e=>+e.dataset.t).sort((a,b)=>a-b),k=Math.min(K.length,Math.floor(v));V._ord=V._ord||0;while(V._ord<k){const e=[...V.stage.querySelectorAll('[data-t]')].find(e=>+e.dataset.t===K[V._ord]);e.dispatchEvent(new MouseEvent('click',{bubbles:true}));V._ord++}},0,10,c0,7),min:11.4})
]})});

V.section('The shape depends on the order of arrival');
V.scene(V.cp('c22shape',{id:'shape',prima:()=>V.senza('Another random order'),beats:[
  B('Every operation is a walk down from the root, so it costs as much as the tree is deep. If the keys arrive already sorted, the tree is a chain: fifteen keys, fifteen levels. ^In random order, five. ^If you insert the middle one first, then the middles of the two halves, four: the minimum.',{run:all(pressC('random',c0),pressC('the middle first',c1)),min:19.2}),
  B('In a balanced tree each level holds twice as many nodes as the one before. So a million names need only twenty levels.')
]}));
V.scene({id:'cards',fig:'cards',w:900,scale:1,opts:{cols:2,head:'Is it always worth it?',items:[{k:'the data never change',h:'A sorted array',d:'It searches just as fast, takes less memory, and has everything close by.'},{k:'keys keep coming and going',h:'A tree',d:'Insert, search and delete cost as much as the depth.'}]},beats:[
  B('Is it always worth it? No. ^If the data never change, a sorted array is better: same speed, less memory. ^The tree is worth it when keys keep coming and going. This too was an exam question.',all(A('card',0,c0,.5),A('card',1,c1,.5)))
]});
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Smaller on the left, larger on the right, for the whole subtree.'],['mid','Every operation is a walk down from the root.'],['mid','It costs as much as the tree is deep.'],['big','Next: who comes next, and how to leave the tree.']]},beats:[
  B('To sum up. Smaller on the left, larger on the right, for the whole subtree. ^Every operation is a walk down from the root, ^and it costs as much as the tree is deep. ^In the next lesson: how do you find who comes next, and how do you remove a node without losing the others?',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
