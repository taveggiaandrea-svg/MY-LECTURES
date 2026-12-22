/* Computer Programming, lesson 18: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:18,title:'Can a computer take derivatives?',subject:'Computer Programming',poster:['secant',.9]});

V.section('Introduction');
V.titleScene(18,'Can a computer take derivatives?','Two calls of the function, and a subtraction.','Lesson eighteen. Can a computer take derivatives?');
V.scene(V.cp('c18sec',{id:'secant',beats:[
  B('In the last lesson somebody had worked out the slope by hand. Without a formula, go back to the definition: the line through two very close points of the curve. Here the true slope is about six, and the line says twenty-one.'),
  B('^Bring the points closer: the error shrinks. ^Better still, take one step on each side. The curvature pulls the two ends the same way, ^and most of the error cancels.',{run:all(sldC('δ',.3,.1,c0,1.2),pressC('x − δ',c1),sldC('δ',.1,.02,c2,1)),min:11.4})
]}));
V.scene({id:'formula',fig:'formula',w:900,scale:1,opts:{head:'The centred difference',size:42,tex:R`⟦1|f'(x) \;\approx\;⟧ ⟦2|\frac{f(x+\delta) - f(x-\delta)}{2\,\delta}⟧`,notes:['two evaluations, one subtraction, one division','divide δ by ten, and gain two digits instead of one'],list:false},beats:[
  B('That is all the computer needs. ^It calls the function twice, and subtracts. It does not know what a derivative is. ^With this version, if you divide delta by ten you gain two digits, not one.',all(A('piece',1,0,.5),A('piece',2,c0,.7),A('note',0,V.c(0,.8),.5),A('note',1,c1,.5)))
]});

V.section('Why not make it tiny?');
V.scene(V.cp('c18err',{id:'error',beats:[
  B('Then why not make delta tiny? Here is the error, for each delta. ^At ten to the minus six, the centred version is right to nine digits.',{run:sldC('δ',2,6,c0,1.6),min:9.9}),
  B('^But go on, and the error climbs back up. The computer keeps about sixteen digits. When the two values are almost equal, their digits cancel, and what is left is rounding noise, divided by a tiny number. ^At ten to the minus fifteen the result is meaningless. So: small, but not tiny.',{run:all(sldC('δ',6,12,c0,2),sldC('δ',12,15,c1,1)),min:19})
]}));

V.section('A function that makes functions');
V.scene({id:'closure',fig:'code',w:900,scale:1,opts:{head:'A closure',size:22,src:'def grad(f, x, delta=1e-6):\n    return (f(x + delta) - f(x - delta)) / (2 * delta)\n\ngrad_k = lambda x: grad(k, x)\n\nxmin, xs, ok = grad_desc1d(k, x0, grad_k)',groups:[[0,1],[3],[5]],hide:[1,2],notes:['a new function, with k already filled in','the algorithm receives it as an argument']},beats:[
  B('The algorithm wants a derivative with one argument. What you have takes two: the function, and the point. ^So you build a new function, in which k has already been filled in. It is called a closure, and lambda creates it on the fly. ^Then you hand it over, like any other value.',all(A('show',1,c0,.5),A('note',0,V.c(0,1),.5),A('show',2,c1,.5),A('note',1,V.c(1,.6),.5)),{min:17})
]});

V.section('When to stop');
V.scene(V.cp('c18conv',{id:'stop',beats:[
  B('A hundred iterations may be too many, or too few. It is better to stop when the slope is almost zero, below a threshold. ^With ten to the minus three it stops at ninety-four. ^With ten to the minus six, at two hundred and twenty-four.',{run:all(sldC('threshold',6,3,c0,1),sldC('threshold',3,6,c1,1)),min:16}),
  B('The maximum number of iterations is only an emergency brake. ^If it stops the run, the function must say so: converged, false.',{run:sldC('max_iters',340,160,c0,1.4),min:10})
]}));

V.section('Follow the parabola');
V.scene(V.cp('c18newton',{id:'newton',beats:[
  B('If you also have the second derivative, you can do more. Replace the curve with a parabola, and jump straight to its lowest point. ^This is Newton. ^There is no step size to choose, ^and five iterations are enough.',{run:all(V.stepC(1,c0),V.stepC(2,c1),V.playC(2,5,c2,1.8)),min:14.1}),
  B('But it looks for a flat point, not for a minimum. ^Start near the top of the hill, where the parabola opens downwards, ^and it climbs to the top.',{run:all(sldC('start',1.5,-1.2,c0,1.2),V.playC(0,3,c1,1.8)),min:12})
]}));
V.scene(V.cp('c18conv2',{id:'convex',beats:[
  B('When is a valley the only one? When the function is convex: the segment between any two points never passes below the curve. Then every local minimum is the global one. ^The function of the lecture is not convex. Here a part of the segment is below it.',{run:pressC('the lecture',c0),min:17})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','One step on each side, with δ small but not tiny.'],['mid','Wrap the derivative in a closure, and hand it over.'],['mid','Stop when the slope is almost zero, and say whether you did.'],['big','Next: two knobs instead of one.']]},beats:[
  B('To sum up. One step on each side, with delta small, but not tiny. ^Wrap the derivative in a closure, and hand it to the algorithm. ^Stop when the slope is almost zero, and say whether you did. ^In the next lesson the knobs become two, and the slope becomes an arrow.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
