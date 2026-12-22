/* Computer Programming, lesson 17: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:17,title:'How do you walk downhill on a curve?',subject:'Computer Programming',poster:['gd',.45]});

V.section('Introduction');
V.titleScene(17,'How do you walk downhill on a curve?','You cannot see the valley, only the slope under your feet.','Lesson seventeen. How do you walk downhill on a curve?');
V.scene(V.cp('c17fog',{id:'fog',beats:[
  B('You are on a mountain, in thick fog, and you want to go down. You know only two things: how high you are, and how steep the ground is under your feet. Here it falls towards the right.',{run:sldC('jump',.5,.8,9,.6)}),
  B('^So jump to the right. ^Steep again: jump. ^And one more. The ground is flat. We have found a valley without ever seeing it.',{run:all(pressC('Jump',c0),sldC('jump',.8,.5,V.c(0,.9),.3),pressC('Jump',c1),sldC('jump',.5,.4,V.c(1,.9),.3),pressC('Jump',c2)),min:9})
]}));

V.section('What are we looking for?');
V.scene(V.cp('c17flat',{id:'flat',beats:[
  B('Until now we chose among many configurations. Now the unknown is a number, and we want the point where the curve is lowest. There the slope is zero. ^But a flat point can be a valley that is not the deepest, ^or even the top of a hill. ^Only this one is the global minimum.',{run:all(sldC('x',-3.2,-2.32,c0,1.2),sldC('x',-2.32,-1.43,c1,1),sldC('x',-1.43,.75,c2,1.4)),min:18})
]}));
V.scene(V.cp('c17taylor',{id:'taylor',beats:[
  B('What does the slope know about the neighbourhood? Near the point, the curve looks like its tangent. ^Three tenths away, the tangent is still good. ^Nine tenths away, it promises minus nine, and the truth is minus six. The slope is local information: the further you go, the less you can trust it.',{run:all(ringC(()=>[...V.stage.querySelectorAll('svg circle')].slice(-3),c0,{hold:2}),sldC('distance',.3,.9,c1,1.6)),min:19})
]}));

V.section('Gradient descent');
V.scene({id:'formula',fig:'formula',w:900,scale:1,opts:{head:'Read the slope, step against it, repeat',size:48,tex:R`⟦1|x \;\leftarrow\; x⟧ ⟦2|\;-\; \alpha⟧\, ⟦3|f'(x)⟧`,notes:['the slope, with the minus sign: go down','α, the step size: how far you trust it'],list:false},beats:[
  B('The whole algorithm is one line. ^Take the slope where you are, and go the opposite way. ^Alpha is the step size: how much of it you take. And there is a second merit. Where the ground is steep the step is long, near the bottom it gets short by itself.',all(A('piece',1,0,.5),A('piece',3,c0,.6),A('note',0,c0,.5),A('piece',2,c1,.6),A('note',1,c1,.5)))
]});
V.scene(V.cp('c17gd',{id:'gd',beats:[
  B('^Let it run. Long steps at first, then shorter and shorter. After thirty iterations it is in the global minimum.',{run:V.playC(0,30,c0,5),min:8.4}),
  B('^But start from the other side of the hill, ^and it ends in the other valley, perfectly satisfied. It is as local as the greedy optimizer.',{run:all(sldC('start x0',.1,-3,c0,1),V.playC(0,60,c1,4)),min:9.9})
]}));

V.section('The step size');
V.scene(V.cp('c17step',{id:'step',beats:[
  B('How long should a step be? With a small one you land a bit lower, as the tangent promised. ^A longer one is better. ^But this one jumps over the valley, and lands much higher than where it started.',{run:all(sldC('step size',.02,.1,c0,1),sldC('step size',.1,.3,c1,1.4)),min:12.7})
]}));
V.scene(V.cp('c17alpha',{id:'alpha',beats:[
  B('Here is the number of iterations, for each step size. Too small, and it takes for ever. ^Around zero point zero four, four iterations are enough. ^Longer, and it jumps from one side to the other. ^Then there is a cliff: it never arrives.',{run:all(sldC('step size',20,40,c0,1),sldC('step size',40,66,c1,1.2),sldC('step size',66,78,c2,1)),min:17}),
  B('The limit is two divided by the curvature of the valley. A narrow valley needs short steps, a wide one allows long ones.')
]}));
V.scene(V.cp('c17map',{id:'map',beats:[
  B('And just beyond the limit? Not an explosion. ^The walker jumps for ever between two points. ^Then between more and more, ^and then in a disorder that never repeats. If you see the cost going up and down without end, this is it. Use a shorter step.',{run:all(sldC('α',.08,.085,c0,.5),sldC('α',.085,.097,c1,1.2),sldC('α',.097,.105,c2,1.2)),min:17})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Step against the slope, until the slope is zero.'],['mid','You find the valley you are in, not the deepest one.'],['mid','The curvature decides how long a step can be.'],['big','Next: the slope, when you have no formula for it.']]},beats:[
  B('To sum up. Step against the slope, until it is zero. ^You find the valley you are in, not always the deepest. ^And the curvature of the valley decides how long your steps can be. ^In the next lesson: how do you get the slope, when nobody gives you the formula?',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
