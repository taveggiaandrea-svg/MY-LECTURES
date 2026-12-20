/* Lezione 11, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};
/* nella sfida: tocca un punto sbagliato (quelli con l'anello rosso) */
const tapRed=()=>{const s=V.stage,r=s.querySelector('svg circle[r="13"]');if(!r)return;const c=[...s.querySelectorAll('svg circle[r="8"]')].find(c=>c.getAttribute('cx')===r.getAttribute('cx')&&c.getAttribute('cy')===r.getAttribute('cy'));c&&c.dispatchEvent(new MouseEvent('click',{bubbles:true}))};

V.lesson({n:11,title:'What can a single neuron do?'});

V.section('Introduction');
V.titleScene(11,'What can a single neuron do?','Two opposite ways of classifying: looking at the neighbours, or learning a line one mistake at a time, as the perceptron does, the building block of neural networks.','Lesson eleven. What can a single neuron do?');
V.scene(Object.assign({id:'hook',fig:'voronoi',resH:5},SIDE,{
  beats:[
    B('Lemons and oranges, described by two numbers: width and height. To decide what a new fruit is, there are two routes. The first is to draw a boundary, as in lessons seven and eight. The second builds no boundary: it looks among the fruits already known for those most similar to the new one.'),
    B('It is the k nearest neighbours method of lesson one. It has no parameters to learn: training it only means storing the data. To classify a point, find the k nearest training points, and take the most frequent class among them.'),
    B('With k equal to one, the plane is divided into cells, one for each training point: a Voronoi diagram. The boundary is very flexible, but a single wrong data point, like this atypical lemon among the oranges, creates an island of errors. Let several neighbours vote, and the atypical point is outvoted.',slide(0,1,7,.72,.95,true))
  ]}));

V.section('How many neighbours');
V.scene({id:'kchoice',fig:'kchoice',resH:3.4,
  beats:[
    B('K is a hyperparameter. Too small, and the model chases the noise. Too large, and it ends up consulting distant points, which have nothing to do with the point to classify. The training error is lowest with k equal to one, because every point is its own neighbour. The validation error has its minimum elsewhere: the right value is chosen with a validation set, or with cross-validation.')
  ]});
V.scene({id:'mnisterr',fig:'mnisterr',
  beats:[
    B('With many data, k nearest neighbours works surprisingly well. On MNIST, sixty thousand images of handwritten digits, it beats a linear classifier, and comes close to much more elaborate methods, just by changing how the distance between two images is measured.')
  ]});
V.scene({id:'curse',fig:'curse',resH:3.4,
  beats:[
    B('It has three limits. It is sensitive to wrong labels. It is slow at prediction time: for each new point, the distance from all the data must be computed. And it suffers when the features are many. With few features, the nearest point really is near. With hundreds, all the points end up at almost the same distance: the nearest is only just nearer than the farthest, and stops being useful information.',slide(0,1,10,.52,.9,true))
  ]});

V.section('A model inspired by the brain');
V.scene({id:'allornone',fig:'allornone',w:880,resH:3.4,
  beats:[
    B('The other route is to learn a boundary. The model that neural networks start from is an extreme simplification of a biological neuron. A neuron receives signals from other neurons, adds them up, giving each a different weight, and if the sum exceeds a threshold, it emits a spike, which becomes input for other neurons.'),
    B('The response is all or nothing. Below the threshold the neuron is silent. Above it, the spikes always have the same amplitude: a stronger stimulus does not produce a larger spike.',all(slide(0,.35,.1,.02,.2),slide(0,.1,.95,.3,.85)))
  ]});
build('neuron','l11_neuron',[
    B('Remove all the biology, and a scheme in four steps is left. Build it on a neuron with three inputs. The signals are numbers: here one, zero point five, and zero point eight.',play(0,43.9,.35,.9)),
    B('Not all connections count the same, and some hold back instead of pushing. Each input is multiplied by its weight, which can be negative, and the products are added up.',play(44,87.9,.3,.8)),
    B('How large must the sum be for the neuron to fire? Add a constant, the bias, which acts as an adjustable threshold.',play(88,131.9,.3,.8)),
    B('Call the number obtained the activation, and apply a step to it: one if it is positive, zero otherwise. Here it is positive: the output is one.',play(132,186,.02,.6))
  ]);
V.scene({id:'neuron1',fig:'neuron',resH:3.4,
  beats:[
    B('Change the inputs. The thickness of each connection is the contribution of that input to the sum. The output turns green only when the activation exceeds zero.',{run:all(slide(0,1,.1,.12,.45),slide(2,.8,.1,.5,.72),slide(0,.1,1,.78,.97)),min:11})
  ]});
V.scene({id:'percep',fig:'formula',w:880,scale:1,opts:{head:'The perceptron',size:44,list:true,
    tex:R`⟦1|\Yy\;=\;\operatorname{sgn}⟧⟦2|\big(\Wv^\top\Xv+\Bi\big)⟧`,notes:['weighted sum plus bias, greater than zero: the linear classifier of lessons 7 and 8','the boundary is where the activation is zero; the weights are perpendicular to it','classes +1 and −1: the sign function in place of the step']},
  beats:[
    B('This model is the perceptron. Seen from machine learning, it is nothing new: weighted sum plus bias, greater than zero, is the linear classifier of lessons seven and eight. ^The boundary is the line where the activation is exactly zero, and the weight vector is perpendicular to it. ^With the classes written plus one and minus one, the step becomes the sign function.',all(A('piece',2,.6,.7),A('note',0,2.6,.7),A('note',1,c0,.7),A('piece',1,c1,.7),A('note',2,c1,.7)))
  ]});

V.section('Learning from mistakes');
build('update','l11_update',[
    B('The novelty lies in how the weights are found. First, the bias is absorbed into the weights: a constant input equal to one is added to each data point, and its weight acts as the bias. Then start from any weights, and take one example at a time. If it is classified correctly, do nothing. If it is wrong, correct the weights. How? The circled point is of class minus one, but its score is one: it should be negative.',play(0,43.9,.65,.95)),
    B('The score is the sum of the weights times the inputs of the point. Add the input itself to the weights, and the score goes up. Subtract it, and it goes down. The class chooses the direction: here it is minus one, so we subtract.',play(44,87.9,.4,.85)),
    B('How long should the step be? The learning rate decides: with zero point two, the correction is shortened to a fifth.',play(88,131.9,.02,.7)),
    B('With the new weights, the score of the point drops from one to minus zero point eight, and the boundary rotates towards the right side.',play(132,186,.02,.7))
  ]);
V.scene(Object.assign({id:'plearn',fig:'plearn',resH:6},SIDE,{init:()=>{side();V.seek(0)},
  beats:[
    B('The whole example: six points, learning rate zero point two. At each step the circled point is examined: green if it is classified correctly, red if it is wrong. Three corrections are enough. And note that each correction can spoil the classification of other points: the algorithm does not improve at every step, and yet it gets there.',{run:play(0,126,.05,.92,true),min:20})
  ]}));
V.scene({id:'boundf',fig:'formula',w:880,scale:1,opts:{head:'Does it always get there?',size:44,list:true,
    tex:R`⟦1|\text{mistakes}\;\le\;⟧⟦2|\frac{R^2}{\Gk^2}⟧`,notes:[K('R')+': all the points lie within this distance of the origin',K(R`\Gk`)+': the margin, the distance of the nearest point from a separating boundary']},
  beats:[
    B('Does it always get there? Yes, if the data are linearly separable. And we can say in how many mistakes at most. Two measures are needed. ^How spread out the data are: all the points lie within a distance R of the origin. ^And how far apart the classes are: the margin, gamma.',all(A('piece',1,1.2,.6),A('note',0,c0,.7),A('note',1,c1,.7))),
    B('The perceptron makes at most R squared over gamma squared mistakes. The bound depends neither on the number of data points, nor on the number of features.',A('piece',2,.3,.7))
  ]});
V.scene({id:'pbound',fig:'pbound',w:880,resH:3.4,
  beats:[
    B('Bring the two classes closer: the margin shrinks, the bound grows, and so do the mistakes the perceptron makes before stopping. The actual mistakes always stay below the bound.',{run:all(slide(0,.3,1.4,.03,.25),slide(0,1.4,.06,.35,.95)),min:11})
  ]});

V.section('Where a single neuron cannot reach');
V.scene({id:'xor',fig:'xor',resH:3.4,
  beats:[
    B('If the data are not separable, the algorithm never stops. The classic example is the XOR function, which is one when exactly one of the two inputs is one. Try all the lines you like: none puts the orange points on one side, and the blue ones on the other.',all(slide('Rotation',45,135,.4,.62),slide('Shift',.7,0,.65,.78),slide('Rotation',135,280,.8,.97)))
  ]});
V.scene({id:'shiftpat',fig:'shiftpat',resH:3.4,
  beats:[
    B('A second example, closer to real problems. Two patterns, A and B, drawn on a strip of sixteen cells that closes on itself. We want to tell A from B wherever it is along the strip, as we would like to recognize an object wherever it appears in an image.',slide(0,3,12,.45,.92,true)),
    B('Average each pattern over all sixteen shifts: the two averages are identical. But the score of an average is the average of the scores. A linear classifier that gave a positive score to every shift of A would give it to their average too, and a negative one to the average of B. It is the same vector: a contradiction.'),
    B('A neuron, on its own, can only make straight cuts. For these problems we need several neurons connected together, with an intermediate layer between input and output.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','The perceptron corrects the weights <em>only when it is wrong</em>.'],['mid','separable data: it stops after at most '+K(R`R^2/\Gk^2`)+' mistakes'],['mid','otherwise, a single neuron cannot make it']]},
  beats:[
    B('If one thing from this lesson stays with you: the perceptron is a linear classifier that corrects the weights only when it is wrong. ^If the data are separable, it stops after at most R squared over gamma squared mistakes. ^Otherwise, it cannot make it.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene(Object.assign({id:'yourturn',fig:'lab_perc',capH:50,resH:6},SIDE,{
  beats:[
    B('On the page, below this video: be the perceptron. Choose which mistake to correct, and count how many corrections are needed. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),once(.3,tapRed),once(.52,tapRed),once(.74,tapRed)),min:10})
  ]}));
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 12'],['big','Many neurons, trained together.']]},
  beats:[
    B('The perceptron rule works for a neuron with the step. ^To connect many neurons and train them all together, another idea is needed: replace the step with a differentiable function, and use gradient descent. That is the next lesson.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
