/* Computer Programming, lesson 13: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:13,title:'Where should you cut the rod?',subject:'Computer Programming',poster:['rod',.95]});

V.section('Introduction');
V.titleScene(13,'Where should you cut the rod?','A function that calls itself, a tree that explodes, and a dictionary that tames it.','Lesson thirteen. Where should you cut the rod?');
V.scene(V.cp('c13rod',{id:'rod',aria:.95,beats:[
  B('You have an iron rod and a price list. You can cut it for free, and sell the pieces. This one is seven long. Whole, it is worth seventeen. Cut in three and four, eight plus nine: seventeen again.'),
  B('^Move the cut: ^two, two and three. Five, plus five, plus eight: eighteen. A long piece is not always worth more than short ones. So where do you cut?',{run:all(tp('3',c0),tp('2',V.c(0,.9)),tp('4',c1)),min:10.8})
]}));
V.scene(V.cp('c13ways',{id:'ways',beats:[
  B('A rod of length four has three places where you can cut, and at each one you say yes or no. Eight ways. ^The best is two and two. With length thirty, half a billion.',{run:tp('2',c0),min:11.6})
]}));

V.section('Decide the first piece only');
V.scene({id:'formula',fig:'formula',w:920,scale:1,opts:{head:'The best revenue from a rod of length j',size:40,tex:R`⟦1|r_j \;=\; \max_{1 \le i \le j} \big( p_i + r_{j-i} \big)⟧ ⟦2|\qquad r_0 = 0⟧`,notes:['a first piece of length i, plus the best you can do with what is left','a rod of length zero earns nothing'],list:false},beats:[
  B('The key is to decide only the first piece, and to trust that somebody will deal well with the rest. ^Sell a first piece of length i. What is left is the same problem, in a smaller size. You do not know the right i, so try them all. ^And a rod of length zero earns nothing.',all(A('piece',1,c0,.7),A('note',0,V.c(0,1),.5),A('piece',2,c1,.6),A('note',1,c1,.5)))
]});
V.scene(V.cp('c13first',{id:'first',beats:[
  B('Length seven. ^A first piece of one: one plus seventeen, eighteen. ^Of two: five plus thirteen, eighteen as well. ^Of three: eight plus ten. ^Leave it whole: seventeen. The best is eighteen, and there is more than one way to get it.',{run:all(tp('1',c0),tp('2',c1),tp('3',c2),tp('7',c3)),min:17})
]}));

V.section('A function that calls itself');
V.scene({id:'code',fig:'code',w:900,scale:1,opts:{head:'The formula, almost word for word',size:20,src:'def opt_cut_rec1(p):\n    j = len(p)\n    if j == 0:\n        return 0.0\n    best_r = -np.inf\n    for i in range(1, j+1):\n        r_j = p[i-1] + opt_cut_rec1(p[:j-i])\n        if r_j > best_r:\n            best_r = r_j\n    return best_r',groups:[[0,1],[2,3],[4,5,6],[7,8,9]],hide:[1,2,3]},beats:[
  B('The function receives the price list, and its length is the length of the rod. ^First the base case, where it answers without calling itself. ^Then every first piece, plus the answer for the shorter list. ^Keep the best.',all(A('show',1,c0,.5),A('show',2,c1,.5),A('show',3,c2,.5)),{min:13})
]});
V.scene(V.cp('c13stack',{id:'stack',beats:[
  B('Follow it on a rod of length three. Every call opens a new sheet of paper, with its own variables, and the one that called waits. ^Three asks two, two asks one, one asks zero.',{run:V.playC(0,6,c0,4),min:14}),
  B('^Zero is the base case. Then the sheets [close|cloze] one after the other, and the answers go up. ^In the end the pile is empty: eight, leave the rod whole.',{run:all(V.playC(6,14,c0,4.5),V.playC(14,26,c1,2.6)),min:10.6})
]}));

V.section('The tree explodes');
V.scene(V.cp('c13tree',{id:'tree',beats:[
  B('It works for length five. But look at how many calls: thirty-two, for only six different lengths. In red, the ones that ask something again. Every unit more doubles them. With length thirty, more than a billion.'),
  B('The remedy is the notebook. ^In Python, a dictionary: the key is the length, the value is the best revenue. The branches that ask again never open.',{run:pressC('with a memo',c0),min:11})
]}));

V.section('Two bugs');
V.scene(V.cp('c13def',{id:'bug1',beats:[
  B('First bug. Who creates the dictionary? It is tempting to put it in the first line, as a default value. ^Call it for shop A: ten, correct. ^Now for shop B, with other prices.',{run:all(pressC('shop A',c0),pressC('shop B',c1)),min:13}),
  B('Wrong! Python creates that empty dictionary only once, when it reads the definition. The notebook was full of the answers of the other shop. ^Write None instead, and open a new one inside.',{run:all(pressC('memo=None',c0),pressC('shop A',V.c(0,1.2)),pressC('shop B',V.c(0,2.2))),min:13.5})
]}));
V.scene(V.cp('c13list',{id:'bug2',prima:()=>V.stage.querySelectorAll('button').forEach(b=>{if(b.textContent.includes('damaged'))b.remove()}),beats:[
  B('Second bug. Now you also want the cuts, so the memo holds a list for each length. ^You take the list of the shorter rod, and append your piece. ^But it is not a copy. It is the very list that lives in the memo.',{run:all(V.playC(0,3,c0,2),V.playC(3,6,c1,3)),min:14}),
  B('^In the end, the pieces of a rod of length four add up to eleven. ^The cure is one line: build a new list, with the piece first, plus the old one.',{run:all(V.stepC(12,c0),pressC('[i] + cuts',c1),V.stepC(12,V.c(1,.5))),min:10.2})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Choose the first piece in every way. Let the same function solve the rest.'],['mid','Keep its answers in a dictionary, created with <em>memo=None</em>.'],['mid','Never scribble on a list that belongs to the memo.'],['big','Next: the same problem, with no recursion at all.']]},beats:[
  B('To sum up. Choose the first piece in every possible way, and let the same function solve the rest. ^Keep its answers in a dictionary. ^And never scribble on a list that belongs to somebody else. ^In the next lesson we solve it again, with no recursion at all.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
