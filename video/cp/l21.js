/* Computer Programming, lesson 21: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:21,title:'How do you fit a curve to noisy data?',subject:'Computer Programming',poster:['hand',.92]});

V.section('Introduction');
V.titleScene(21,'How do you fit a curve to noisy data?','Thirty scattered points, a formula with three unknown numbers, and five lines of Python.','Lesson twenty-one. How do you fit a curve to noisy data?');
V.scene(V.cp('c21hand',{id:'hand',beats:[
  B('Thirty measurements, each one a bit wrong. You suspect that behind them there is a wave, but you do not know its height, its amplitude, or its frequency. The red segments are the errors.'),
  B('Try by hand. ^A bit higher, ^smaller, ^and faster. Now it fits. By eye you know when it is going well. A computer needs one number that says how well.',{run:all(sldC('a, height',.5,.6,c0,.5),sldC('b, amplitude',1.5,1,c1,.8),sldC('c, frequency',2.8,3.3,c2,1.4)),min:11})
]}));

V.section('One number for thirty errors');
V.scene(V.cp('c21mean',{id:'mse',beats:[
  B('The usual choice is the mean squared error. For each point take the distance from the curve, square it, and average. Here the curve is just a constant. ^Move it, and the squares change. ^The bottom is exactly the mean of the points.',{run:all(sldC('the constant',1.2,5,c0,1.6),sldC('the constant',5,3,c1,1.2)),min:15.5}),
  B('Look at the two pictures together. One curve on the data is one point of the landscape. So finding the best curve means finding a minimum, and we know how to do that.')
]}));

V.section('From three arguments to one');
V.scene({id:'code',fig:'code',w:900,scale:1,opts:{head:'The whole fit',size:20,src:'def s(x, a, b, c):\n    return a + b * np.sin(c * x)\n\ndef MSE_loss(z, x_train, y_train):\n    y_pred = s(x_train, z[0], z[1], z[2])\n    return ((y_train - y_pred)**2).mean()\n\nf = lambda z: MSE_loss(z, x_train, y_train)\nr = minimize(f, z_guess)\nz_min = r.x',groups:[[0,1],[3,4,5],[7],[8],[9]],hide:[1,2,3,4],notes:['x and y are fixed now: they are the data. The unknowns are in z.']},beats:[
  B('In Python. First the model. ^Then the mean of the squares, with no loop, because everything is an array. ^A minimizer wants a function of one argument, so [close|cloze] over the data with a lambda. ^Call minimize, with a first guess. ^And read the answer in x.',all(A('show',1,c0,.5),A('note',0,V.c(0,1.6),.5),A('show',2,c1,.5),A('show',3,c2,.5),A('show',4,c3,.5)),{min:17})
]});

V.section('Two engines, same road');
V.scene(V.cp('c21gd',{id:'gd',beats:[
  B('^Our gradient descent finds the valley, but it needs almost one thousand eight hundred iterations.',{run:V.playC(0,50,c0,5),min:6.8}),
  B('^The function minimize ^needs nine. It is a quasi-Newton method: it guesses the curvature from the gradients, and chooses both the direction and the length of the step. This was a question of a past exam.',{run:all(pressC('minimize',c0),V.playC(0,9,V.c(1,-.2),3)),min:14.1})
]}));
V.scene(V.cp('c21res',{id:'res',prima:()=>{const b=[...V.stage.querySelectorAll('button')].find(b=>b.textContent.trim()==='Next');if(b)b.parentNode.style.visibility='hidden';const p=V.stage.querySelector('.pick');if(p)p.textContent='What minimize returns'},init:()=>{const o=V.stage.querySelector('.out');if(o)o.style.visibility='hidden'},beats:[
  B('It returns an object, not an array. ^The best values are in x. ^The final cost is in fun. ^The number of iterations is in nit. ^And success only says that the slope is almost zero.',{run:all(...[[c0,4],[c1,3],[c2,5],[c3,1]].map(([w,i])=>V.onceC(w,()=>{const L=[...V.stage.querySelectorAll('.cl')];L.forEach((l,k)=>{l.style.background=k===i?'rgba(255,255,0,.2)':''})}))),min:13.6})
]}));

V.section('It fits, but not to zero');
V.scene(V.cp('c21over',{id:'over',beats:[
  B('The more knobs you give to the model, the more noise it can follow. The white points are the data, the grey ones are new. ^With a cubic, the errors on the two are about the same.',{run:sldC('degree',1,3,c0,.9),min:12.2}),
  B('^With eleven, the curve passes through every white point: the error on the data is zero. And on the new points it explodes. This is called overfitting. A small error is not enough to trust a model.',{run:sldC('degree',3,11,c0,2.2),min:14})
]}));

V.section('The wrong valley');
V.scene(V.cp('c21basin',{id:'basin',beats:[
  B('And if the first guess is bad? Start from a frequency of five. It converges, it says success, and the wave is wrong. It is a local minimum. ^Start from four, and it finds the deep valley.',{run:sldC('start: c',5,4,c0,1.4),min:13.8})
]}));
V.scene(V.cp('c21many',{id:'many',beats:[
  B('The remedy is an old one. ^Start many times at random, and keep the lowest. One start in five finds the deep valley. ^With twenty-two starts, you miss it less than once in a hundred.',{run:all(pressC('10 random',c0),sldC('number of starts',5,22,c1,1.4)),min:12.7})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Model, mean of the squares, a lambda on the data, <em>minimize</em>.'],['mid','Read <em>r.x</em>, and then look at the plot.'],['mid','Success does not mean that it is right.'],['big','Next: a million names, and twenty comparisons.']]},beats:[
  B('To sum up. Write the model, the mean of the squares, [close|cloze] over the data, and call minimize. ^Read the answer, and then look at the plot, ^because success does not mean that it is right. ^In the next lesson we change subject: how do you find one name among a million, with twenty comparisons?',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
