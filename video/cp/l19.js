/* Computer Programming, lesson 19: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:19,title:'Which way is down when there are two knobs?',subject:'Computer Programming',poster:['contour',.5]});

V.section('Introduction');
V.titleScene(19,'Which way is down when there are two knobs?','From a curve to a landscape. The slope becomes an arrow.','Lesson nineteen. Which way is down when there are two knobs?');
V.scene(V.cp('c19knobs',{id:'knobs',beats:[
  B('A machine has two knobs, and its cost depends on both. The cost is a landscape. Let us turn one knob at a time. ^The first, until it no longer helps. ^Then the second.',{run:all(sldC('first knob',1.5,0,c0,1.4),sldC('second knob',1.5,.1,c1,1.4)),min:12.7}),
  B('But now the best position of the first has moved. ^Back to it, ^then to the second again. You go down in steps. It would be better to know, wherever you are, in which direction the ground falls most.',{run:all(sldC('first knob',0,-1.4,c0,1.2),sldC('second knob',.1,-.2,c1,.8)),min:13.4})
]}));

V.section('Freeze all the knobs but one');
const P=(x,y)=>[30+(x+3.5)/6.5*310,14+310-(y+3)/6.5*310];
V.scene(V.cp('c19slice',{id:'slice',beats:[
  B('Keep the second knob still, ^and move only the first: the landscape becomes a curve, and you know how to take its slope. It is called a partial derivative. ^Then do the same with the other knob. ^Here the two slopes are two point two, and eight point two.',{run:all(V.trC(0,[P(1,1.4),P(-1.6,1.4),P(1,1.4)],c0,4.4),V.trC(0,[P(1,1.4),P(1,-1),P(1,1.4)],V.c(1,-.4),2.6)),min:16}),
  B('Put them in one vector, and you have the gradient. ^At a minimum every slice is flat, so all its components are zero.',{run:V.trC(0,[P(1,1.4),P(-11/6,-1/3)],c0,1.8),min:8.4})
]}));
V.scene(V.cp('c19cut',{id:'contour',beats:[
  B('To see where you are, you need a map. Cut the landscape with a horizontal plane: on the edge of the cut the height is always the same. ^Lower the plane, ^and each cut leaves its line on the map, like on a hiking map. ^At the bottom, the line shrinks to a point.',{run:all(sldC('height',12,5,c0,1.4),sldC('height',5,-1,c1,1.6),sldC('height',-1,-3.5,c2,1.4)),min:18})
]}));

V.section('The arrow is perpendicular to the contour');
V.scene(V.cp('c19dir',{id:'dir',beats:[
  B('The gradient is the blue arrow. It points where the ground rises fastest, and it is perpendicular to the contour line. ^Along the line, the height does not change.',{run:sldC('direction p',20,165,c0,1.8),min:11.3}),
  B('Half of all the directions go down, the green half. ^The best of them is exactly opposite to the gradient. That is why the method goes that way.',{run:sldC('direction p',165,255,c0,1.6),min:10.2})
]}));

V.section('A gradient computed by the machine');
V.scene(V.cp('c19num',{id:'num',beats:[
  B('The computer does one knob at a time. ^It writes a slightly larger number in the first place, and calls the function. ^Then a slightly smaller one. ^Subtract, divide, and put the original value back. Then the second knob.',{run:all(V.stepC(2,c0),V.stepC(3,c1),V.stepC(4,c2),V.stepC(5,V.c(2,1.4)),V.playC(5,11,V.c(2,3),3)),min:17}),
  B('^But look at what happens if the array contains integers. One point zero zero one becomes one. ^Zero point nine nine nine becomes zero. Python says nothing, and the gradient is wrong. Always write the dot.',{run:all(pressC('np.array([1, 2])',c0),V.stepC(2,V.c(0,1.2)),V.stepC(3,c1),V.playC(3,11,V.c(1,1.6),3.4)),min:15.4})
]}));

V.section('Gradient descent on a map');
V.scene({id:'code',fig:'code',w:900,scale:1,opts:{head:'Almost the same program',size:22,src:'for k in range(max_iters):\n    p = -grad_f(x)\n    x = x + alpha * p          # a new array every time\n    xs.append(x)\n    if norm(p) < epsilon:\n        converged = True\n        break',groups:[[0,1],[2,3],[4,5,6]],hide:[],notes:['x and p are arrays now: numpy adds them','not x += …, or the list would hold the same array many times','stop when the length of the gradient is almost zero']},beats:[
  B('The program hardly changes. ^Now x and p are arrays, and numpy adds them. ^Create a new array each time: if you modified the same one, the list of the points would hold the same object a hundred times. ^And you stop when the length of the gradient is almost zero.',all(A('line',0,c0,.4),A('note',0,c0,.5),A('line',1,c1,.4),A('note',1,V.c(1,.6),.5),A('line',2,c2,.4),A('note',2,c2,.5)),{min:18})
]});
V.scene(V.cp('c19gd',{id:'gd',beats:[
  B('^Every step leaves perpendicular to the contour. With this step size it arrives after eighty-two.',{run:V.playC(0,82,c0,4),min:5.8}),
  B('^With a longer step it arrives sooner: twenty-three.',{run:all(sldC('step size',.05,.2,c0,.9),V.playC(0,23,V.c(0,1),1.9)),min:4.6}),
  B('^A little longer still, and it jumps from side to side of the valley, and runs away.',{run:all(sldC('step size',.2,.25,c0,.6),V.playC(0,60,V.c(0,.8),2.8)),min:6})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','The gradient: one partial derivative for each knob.'],['mid','It points where the ground rises fastest. Go the other way.'],['mid','Arrays of <em>floats</em>, a new one at each step.'],['big','Next: narrow valleys, and how to cross them quickly.']]},beats:[
  B('To sum up. The gradient collects one partial derivative for each knob. ^It points where the ground rises fastest, so go the other way. ^Use arrays of floats, and create a new one at each step. ^In the next lesson the valley becomes long and narrow, and gradient descent wastes its time. We will make it faster.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
