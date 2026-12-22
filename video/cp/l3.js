/* Computer Programming, lesson 3: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:3,title:'How do you compute on a whole array at once?',subject:'Computer Programming',poster:['mc',.9]});

V.section('Introduction');
V.titleScene(3,'How do you compute on a whole array at once?','Random points, no loops, shapes that stretch, and the difference between a view and a copy.','Lesson three. How do you compute on a whole array at once?');
V.scene(V.cp('c3mc',{id:'mc',beats:[
  B('Throw points at random in a square, and count how many fall inside the quarter circle. The fraction is close to the area, pi over four. Multiply by four, and you have an estimate of pi.'),
  B('With a hundred points it is rough. ^Throw a thousand more. ^And another thousand. The line wanders less and less around the right value.',{run:all(pressC('+1,000',c0),pressC('+1,000',c1)),min:9}),
  B('This way of computing, with random samples, is called Monte Carlo. We will use it for half of the course. But first: how do you write it?')
]}));

V.section('From a loop to one line');
V.scene({id:'loop',fig:'code',w:900,scale:1,opts:{head:'Two ways to count the points inside',size:19,src:'ninside = 0\nfor i in range(n_mc):\n    px, py = np.random.random(2)\n    if px**2 + py**2 <= 1:\n        ninside += 1\n\npxs = np.random.random(n_mc)\npys = np.random.random(n_mc)\nninside = np.sum(pxs**2 + pys**2 <= 1)',groups:[[0,1,2,3,4],[6,7],[8]],hide:[1,2],notes:['One point at a time.','All the points together.']},beats:[
  B('The obvious way is a loop: one point at a time, an if, a counter. It works, and it is slow.',all(A('show',0,0,.4),A('note',0,.6,.5))),
  B('With numpy you draw all the coordinates at once, ^and then a single line does everything.',all(A('show',1,0,.5),A('show',2,c0,.5),A('line',2,V.c(0,.6),.5),A('note',1,c0,.5)))
]});
V.scene(V.cp('c3mask',{id:'mask',beats:[
  B('Here is what happens inside that line, with only eight points. The squares, element by element. Then the sums. Then the comparison with one, which gives eight answers, true or false.'),
  B('True counts as one and false as zero. So adding them up means counting: six points out of eight are inside.')
]}));
V.scene(V.cp('c3same',{id:'same',beats:[
  B('The rule is simple: every operation works element by element. ^With the times sign, each number is multiplied by the one in the same position. It is not the matrix product.',{run:pressC('*',c0),min:8}),
  B('^Comparisons too: the result is an array of true and false.',{run:pressC('>',c0),min:5})
]}));

V.section('When the shapes differ');
V.scene(V.cp('c3bc',{id:'bc',init:()=>V.click('a * 3'),beats:[
  B('And if the shapes are different? With a single number, numpy behaves as if it were repeated in every position.'),
  B('^With a row of three, the row is repeated for each row of the table. ^And with a column and a row, both are stretched: two by one and one by three become two by three. This is broadcasting.',{run:all(pressC('a * b',c0),pressC('c * b',c1)),min:10}),
  B('The copies are not really made. They cost neither memory nor time.')
]}));
V.scene(V.cp('c3rules',{id:'rules',init:()=>V.click("Load the slides"),beats:[
  B('The rule: write the two shapes one under the other, aligned on the right. If one is shorter, put ones in front. On each axis the sizes must be equal, or one of them must be one, and then it is stretched.'),
  B('^Here, instead, on one axis the sizes are different and neither is one: error. Nine times out of ten, a mysterious numpy error is this.',{run:pressC('Back to the error',c0),min:7})
]}));

V.section('Choosing pieces');
V.scene(V.cp('c3idx',{id:'idx',beats:[
  B('To take a piece of an array you use a slice: start, stop, step. The stop is excluded. From zero to five, two by two: positions zero, two and four.'),
  B('With a negative step ^you walk backwards.',{run:all(sldC('start',0,5,V.c(0,-.6),.5),sldC('stop',5,1,c0,.5),sldC('step',2,-1,V.c(0,.4),.6)),min:5.1})
]}));
V.scene(V.cp('c3view',{id:'view',beats:[
  B('A slice does not copy anything. It is a view: a window on the same boxes of memory. ^Write nine hundred and ninety-nine in b, and it appears in a as well.',{run:tp(1,c0),min:8}),
  B('^With a list of positions, instead, numpy creates a new array. ^Write in b, and a does not notice. The two look the same, and behave in opposite ways. In the exam, and in real life, this is where you lose an hour.',{run:all(V.onceC(c0,()=>{V.click('Start again');V.click('list of positions')}),tp(1,c1)),min:11})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Operations work <em>element by element</em>; true counts as 1.'],['mid','Shapes are aligned on the right, and the ones are stretched.'],['mid','A slice is a view. A list of positions, or a mask, makes a copy.'],['big','Next: problems with too many solutions to try them all.']]},beats:[
  B('To sum up. Operations work element by element, and true counts as one. ^Shapes are aligned on the right, and the ones are stretched. ^A slice is a view, while a list of positions or a mask makes a copy. ^Now you have the tools. In the next lesson the real problems begin: those with so many solutions that you cannot try them all.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
