/* Computer Programming, lesson 20: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:20,title:'How do you get to the bottom faster?',subject:'Computer Programming',poster:['zig',.9]});

V.section('Introduction');
V.titleScene(20,'How do you get to the bottom faster?','One step, a guess of the curvature, and a ball that remembers how fast it was going.','Lesson twenty. How do you get to the bottom faster?');
V.scene(V.cp('c20zig',{id:'zig',beats:[
  B('A long mountain valley, steep on the two sides, almost flat along the river. You are on one side, and you want to reach the lake at the end. The steepest way down takes you straight across, again and again.'),
  B('Here the ground bends twelve times more across than along, and it takes thirty-two iterations. ^Forty times more: over a hundred. The steep direction decides how long a step can be, and the flat one has to live with it.',{run:sldC('curvature',12,40,c0,1.8),min:15})
]}));

V.section('Newton: one step');
V.scene({id:'newtonf',fig:'formula',w:900,scale:1,opts:{head:'Correct the aim with the curvature',size:46,tex:R`⟦1|p \;=\; -⟧ ⟦2|\big(\nabla^2 f(x)\big)^{-1}⟧ ⟦3|\,\nabla f(x)⟧`,notes:['gradient descent: straight against the gradient','the Hessian: the table of all the second derivatives'],list:false},beats:[
  B('The table of all the second derivatives is called the Hessian. It is the curvature, for many knobs. ^Gradient descent only looks at the gradient. ^Newton multiplies it by the inverse of the Hessian, and corrects the aim.',all(A('piece',1,c0,.5),A('piece',3,c0,.6),A('note',0,c0,.5),A('piece',2,c1,.7),A('note',1,c1,.5)))
]});
const N=(x,y)=>[26+(x+5)/7.5*400,12+400-(y+3.8)/7.5*400];
V.scene(V.cp('c20newton',{id:'newton',beats:[
  B('One arrow is the steepest way, the other is Newton. On a landscape like this one, where the curvature is the same everywhere, Newton lands exactly on the minimum. ^From here, ^from here, from anywhere. One step.',{run:all(V.trC(0,[N(.8,2),N(-3.6,2.2)],V.c(0,-.4),1.1),V.trC(0,[N(-3.6,2.2),N(1.4,-2.6)],V.c(1,.4),1.3)),min:14.9})
]}));
V.scene(V.cp('c20rate',{id:'rate',beats:[
  B('How fast is fast? Count the correct digits, on the curve of the last lessons. ^After three steps, Newton has two. ^After four, six. ^After five, twelve. At every step they roughly double.',{run:all(sldC('iteration',0,3,c0,.9),sldC('iteration',3,4,c1,.3),sldC('iteration',4,5,c2,.3)),min:14}),
  B('^Gradient descent wins one digit every seven iterations or so. After sixty, it has eight.',{run:sldC('iteration',5,60,c0,3),min:7.5})
]}));

V.section('Guess the curvature');
V.scene({id:'price',fig:'cards',w:900,scale:1,opts:{cols:2,head:'A million parameters',items:[{k:'gradient',h:'10⁶ numbers',d:'8 megabytes'},{k:'Hessian',h:'10¹² numbers',d:'8 terabytes, at every step'}]},beats:[
  B('So why not always use Newton? Because of the price. ^With a million parameters the gradient takes eight megabytes. ^The Hessian takes eight terabytes, at every step.',all(A('card',0,c0,.5),A('card',1,c1,.5)))
]});
V.scene(V.cp('c20quasi',{id:'quasi',aria:.97,beats:[
  B('The quasi-Newton methods find a way around. Curvature is how much the slope changes when you move. After a step you have two slopes: ^compare them, and you have measured the curvature, without computing any second derivative.',{run:V.stepC(1,c0),min:15}),
  B('^Draw the line, go where it crosses zero, ^measure again. ^Every step corrects the estimate. The most used one is called B F G S.',{run:all(V.stepC(2,c0),V.stepC(3,c1),V.playC(3,6,c2,2)),min:10})
]}));

V.section('Give it a mass');
V.scene(V.cp('c20mom',{id:'mom',aria:.97,beats:[
  B('With millions of parameters even an estimate is too large. A cheaper idea comes from physics. Gradient descent has no memory. ^A real ball has a velocity, and it keeps a part of it at every step. ^With one half, it still stops in the first valley.',{run:V.playC(0,38,c1,2.4),min:17}),
  B('^With nine tenths, ^it crosses the hill, and goes down into the deep one. This is called momentum.',{run:all(sldC('β',.5,.9,c0,.8),V.playC(0,160,V.c(1,-.4),4.4)),min:9.4})
]}));
const S=(x,y)=>[20+(x+4)/8*640,10+320-(y+2)/4*320];
V.scene(V.cp('c20nest',{id:'nest',beats:[
  B('But the ball arrives too fast, and passes the bottom. Nesterov changes one thing: you know where the inertia will carry you, so measure the slope there. ^Near the bottom, momentum still pushes forward. Nesterov already brakes.',{run:V.trC(0,[S(-2.2,.75),S(-1.2,.6),S(-.35,.45)],c0,1.8),min:15})
]}));
V.scene(V.cp('c20race',{id:'race',prima:()=>V.svela(),init:()=>V.rivela(),beats:[
  B('Put them in the same narrow valley. ^Gradient descent: a hundred and seventy-one iterations.',{run:V.playC(0,171,c0,3),min:7.8}),
  B('^Then momentum. The pushes across the valley cancel, those along it add up: ^twenty-one. ^Newton: one, but it needed the Hessian.',{run:all(pressC('momentum',c0),sldC('α',.03,.06,V.c(0,.4),.3),V.tc(k=>{const e=[...V.box.querySelectorAll('input[type=range]')].find(e=>(e.closest('.cur')||e.parentNode).textContent.includes('β'));if(e){e.value=.6;e.dispatchEvent(new Event('input',{bubbles:true}))}},0,1,V.c(0,.8),.1),V.playC(0,21,V.c(0,1.2),3),pressC('Newton',c2)),min:9.6})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','A narrow valley makes the steepest descent slow.'],['mid','Newton knows the curvature, quasi-Newton guesses it.'],['mid','Momentum keeps a part of the last step.'],['big','Next: a wave, hidden in thirty noisy points.']]},beats:[
  B('To sum up. A narrow valley makes the steepest descent slow. ^Newton knows the curvature and pays for it, quasi-Newton guesses it. ^Momentum keeps a part of the last step, and costs almost nothing. ^In the next lesson we use all this for a real job: finding a curve in noisy data.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
