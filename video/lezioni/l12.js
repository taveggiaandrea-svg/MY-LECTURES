/* Lezione 12, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};

V.lesson({n:12,title:'How does a network of neurons learn?'});

V.section('Introduction');
V.titleScene(12,'How does a network of neurons learn?','The multilayer perceptron: why several layers are needed, what activation functions do, and how backpropagation computes all the derivatives at once.','Lesson twelve. How does a network of neurons learn?');
V.scene({id:'hook',fig:'xornet',w:880,resH:3.4,
  beats:[
    B('Lesson eleven closed on a failure: a single neuron cannot compute XOR. But neurons can be connected. Put two in the middle, between the inputs and the output, and choose the weights by hand.'),
    B('The first hidden neuron turns on if at least one input is one. The second, only if both are one. The output turns on when the first is on, and the second is not: exactly XOR. Each of the three makes a straight cut, but together they carve out a band.',all(press('(0, 1)',.08),press('(1, 1)',.38),press('(1, 0)',.68)))
  ]});
V.scene({id:'featspace',fig:'featspace',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('There is a second way of reading the same network. The two hidden neurons turn each input into a new pair of numbers. In these new coordinates, the problem becomes easy: a line is enough.',{run:play(0,100,.3,.95),min:11}),
    B('It is the idea of the feature maps of lessons four and nine. But there the new features were chosen by hand. Here they are neurons, with weights that can be learned. A network learns the features, and the classifier that uses them, together.')
  ]});

V.section('What a network looks like');
V.scene({id:'mlpdiag',fig:'mlpdiag',resH:3.4,
  beats:[
    B('The units are organized in layers. The input layer contains the features. The output layer gives the prediction. In between are one or more hidden layers. The connections only go forward: it is a feed-forward network. And if each unit is connected to all those of the previous layer, it is a multilayer perceptron.',all(slide('Hidden layers',2,3,.55,.65,true),slide('Units per',4,7,.75,.95,true)))
  ]});
V.scene({id:'layerf',fig:'formula',w:880,scale:1,opts:{head:'What a layer computes',size:50,list:true,
    tex:R`⟦1|\phi\big(W\Xv+\mathbf b\big)⟧`,notes:[K('W')+': the table of weights, one row per unit and one column per input',K(R`\mathbf b`)+': one bias per unit',K(R`\phi`)+': the activation function, applied to each result']},
  beats:[
    B('What does a layer compute? Each unit takes a weighted sum of all the inputs, adds its own bias, and passes the result through a function: the activation function. ^Collect the weights in a table, W, with one row per unit and one column per input, ^and the biases in a column. The whole layer is one line.',all(A('piece',1,1.2,.7),A('note',0,c0,.7),A('note',1,c1,.7),tw(v=>V.api.note(v,2),0,1,.88,.95))),
    B('And the whole network is the composition of its layers: the output of the first is the input of the second, and so on.',{min:6})
  ]});
V.scene({id:'activ',fig:'activ',w:820,
  beats:[
    B('The step of lesson eleven has a flaw: it is flat everywhere, so its derivative is zero, and gradient descent has nothing to hold on to. In networks it is replaced by differentiable functions. The most used are the logistic function of lesson seven; the hyperbolic tangent, with the same shape, but from minus one to one; and the ReLU: zero for negative inputs, the identity for positive ones.')
  ]});
V.scene({id:'beta',fig:'beta',resH:3.4,
  beats:[
    B('The logistic function is a soft version of the step. Multiply weights and bias by a large factor, and it gets as close to the step as we like. So what could be done with steps can be redone with differentiable units.',slide(0,0,1.5,.2,.8))
  ]});
V.scene({id:'linstack',fig:'linstack',w:880,resH:3.4,
  beats:[
    B('Only one choice is forbidden: a linear activation in the hidden layers. If each layer just multiplies by its table of weights, the network multiplies the input by one table after another. But the product of many tables is still a single table: a hundred linear layers are worth as much as one.'),
    B('Two networks with the same random weights: only the activation changes. The linear one always draws a line.',{run:all(press('New random',.25),press('New random',.6)),min:8})
  ]});

V.section('What it can represent');
V.scene({id:'univ',fig:'univ',capH:54,resH:3.4,
  beats:[
    B('With nonlinear activations, a great deal. The universal approximation theorem says that a network with a single hidden layer can approximate any continuous function on a bounded region, to any precision, as long as it has enough units. Each hidden unit contributes a soft step, placed at a different point, and multiplied by its output weight. Adding them up builds the curve.',all(capOn('<span>'+K(R`h(\Xv)=\sum_{j=1}^{k}\Ws_j^{\text{out}}\,\sigma(\Wv_j^\top\Xv+\Bi_j)`)+' &nbsp;·&nbsp; a sum of hidden units, each with its output weight</span>'),slide(0,4,30,.6,.97,true))),
    B('The theorem must be read with caution. It says that a suitable network exists, but not how many units are needed, nor how to find the weights. In practice, adding layers greatly increases what a network can represent, for the same number of parameters. And the price of this power is convexity: we gain in expressiveness, and lose the guarantee of finding the global minimum.')
  ]});

V.section('How the derivatives are computed');
build('dep','l12_dep',[
    B('A network is trained like any other model: choose a differentiable loss, and go down along the gradient. For that we need, for every weight of every layer, one number: how much the cost changes if that weight shifts slightly. With millions of weights, shifting them one at a time is unthinkable. Backpropagation computes all these numbers together. Start from the simplest network there is: three units in a row, two weights, one example. The network answers zero point seven one, and the right answer is one. The squared loss measures the mistake.',play(0,43.9,.72,.96)),
    B('To lower the cost we must move the output. And the output is the logistic function, applied to a single number: the weighted sum of the last unit.',play(44,87.9,.02,.7)),
    B('That sum is the weight, times the output of the previous unit.',{run:play(88,131.9,.02,.8),min:6}),
    B('Try raising the weight from one point five to one point six, and recompute everything. The push travels down the chain: the sum rises, the output rises, the cost falls. But redoing all the sums for every weight would cost too much. We need a shortcut.',play(132,186,.02,.6))
  ]);
build('sens','l12_sens',[
    B('The chain suggests it. The weight moves the sum, the sum moves the output, the output moves the cost. If for each link we know how much it amplifies or damps a small push, we just multiply the three numbers. It is the chain rule.',play(0,43.9,.4,.9)),
    B('First stop: the sum is weight times the output of the previous unit, so a push on the weight arrives multiplied by that output.',play(44,87.9,.02,.7)),
    B('Second stop: it depends on how steep the logistic function is at that point. Its slope is output, times one minus output.',play(88,131.9,.02,.7)),
    B('Third stop: the loss is half a square, so its slope is the distance itself: output minus right answer. It is negative: raising the output lowers the cost.',play(132,175.9,.02,.7)),
    B('The two factors that do not concern the weight can be computed once and for all. Their product is the error signal of the unit, delta. So the derivative is: error of the unit of arrival, times output of the unit of departure.',play(176,230,.02,.5))
  ]);
build('back','l12_back',[
    B('The weight of the first layer remains. Its chain is longer, but the last stretch is the one we have just covered: no need to redo it. The output of the hidden unit enters the last sum multiplied by the second weight, and from there on the road is already built: it is delta.',play(0,43.9,.5,.9)),
    B('Between the sum of the hidden unit and its output there is the logistic function: multiply by its slope.',{run:play(44,87.9,.02,.8),min:7}),
    B('What we have computed is the error signal of the hidden unit. It was obtained from that of the next layer: the error travels backwards.',play(88,131.9,.02,.7)),
    B('And the derivative follows the same rule as before: error of the unit of arrival, times output of the unit of departure. With another layer in front, the same step would be repeated.',play(132,186,.02,.6))
  ]);
V.scene({id:'bpform',fig:'formula',w:900,scale:1,opts:{head:'With several units per layer',size:32,
    tex:R`\begin{gathered}⟦1|\frac{\partial\cl}{\partial\Ws_{ji}^{(l)}}\;=\;\delta_j^{(l)}\,z_i^{(l-1)}⟧\\[1.2em]⟦2|\delta_j^{(l)}\;=\;\sigma'\big(a_j^{(l)}\big)\sum_k\Ws_{kj}^{(l+1)}\,\delta_k^{(l+1)}⟧\end{gathered}`,
    notes:['the derivative: error of the receiving unit, times output of the sending unit','the backward step: the errors of the next layer come back through the weights, and add up']},
  beats:[
    B('In a real network each layer has many units, and indices are needed, but the rule for the derivatives does not change. ^Only the backward step changes: a hidden unit sends its output to all the units of the next layer, and each sends back its own error, through the weight that connects them. The contributions add up, and then we multiply by the slope, as before.',all(A('piece',1,.6,.7),A('note',0,.6,.7),A('piece',2,c0,.8),A('note',1,c0,.7)))
  ]});
V.scene({id:'backprop',fig:'backprop',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('The same thing on a network with two inputs, two hidden units, and a linear output. First the forward pass, in blue: all the sums and outputs are computed and stored. Then the backward pass, in pink: the error signals, and from these the derivatives, in teal. Finally a descent step: the yellow weights move.',{run:play(0,154,.08,.98,true),min:20}),
    B('One forward pass and one backward pass are enough to get all the derivatives: the cost is comparable to that of computing the output. That is what makes networks with millions of weights trainable.')
  ]});
V.scene({id:'bptrain',fig:'bptrain',w:880,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('A network with four hidden units, trained with backpropagation on an XOR-type problem: two classes arranged like a chessboard.',{run:play(0,100,.05,.97,true),min:11})
  ]});

V.section('A cost full of holes');
V.scene({id:'saddle',fig:'saddle',w:820,
  beats:[
    B('Gradient descent stops where the gradient is zero. Such a point is called stationary, and it is not necessarily a minimum: it can be a maximum, or a saddle point, where the cost rises in one direction and falls in another. With a convex cost, the only stationary point is the global minimum. The cost of a network, instead, has many local minima and saddle points.')
  ]});
V.scene({id:'inits',fig:'inits',resH:3.4,
  beats:[
    B('So where we arrive depends on where we start. Each line is one training run of the same network, from different initial weights. Some go all the way down. Others stop earlier.')
  ]});
V.scene({id:'minibatch',fig:'minibatch',resH:3.4,
  beats:[
    B('The exact gradient is a mean over all the data: with large datasets, every step costs too much. As in lesson two, it is estimated on a subset drawn at random, the mini-batch. With few examples, each step is cheap, but the estimate is noisy. With many, it is the opposite.',slide(0,0,4,.45,.95,true)),
    B('As for the step size: if it is too large, the cost diverges. A rule of thumb is to find the value at which it starts to diverge, and use about half of it.')
  ]});
V.scene({id:'earlystop',fig:'earlystop',resH:3.4,
  beats:[
    B('A network with many parameters, trained for a long time, ends up learning the noise too. The simplest remedy is to watch the error on a validation set during training, and stop when it stops going down: early stopping.'),
    B('Stopping early has an effect similar to the ridge penalty of lesson six: the weights do not have time to become large. The two can also be combined.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','A network is a composition of nonlinear layers that <em>learns its own features</em>.'],['mid','<span class="or">backpropagation</span>: all the derivatives, with one forward pass and one backward pass'],['mid','gradient descent does the rest, with no guarantee of a global minimum']]},
  beats:[
    B('If one thing from this lesson stays with you: a network is a composition of nonlinear layers that learns its own features. ^Backpropagation computes all its derivatives with one forward pass and one backward pass. ^And gradient descent does the rest, with no guarantee of a global minimum.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene(Object.assign({id:'yourturn',fig:'lab_hidden',capH:50,resH:6},SIDE,{init:()=>{side();V.seek(0)},
  beats:[
    B('On the page, below this video: each hidden neuron draws a line, and the output combines them. How many are needed to enclose one class inside the other? Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),press('3',.12),play(0,50,.25,.97,true)),min:11})
  ]}));
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 13'],['big','Many classes, and the right loss for them.']]},
  beats:[
    B('One detail remains: so far there was a single output. ^With many classes, like the ten digits, each output could be trained to say yes or no for its own class. There is a better way, and it is the subject of the next lesson.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
