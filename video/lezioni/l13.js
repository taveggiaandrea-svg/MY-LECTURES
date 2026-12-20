/* Lezione 13, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};

V.lesson({n:13,title:'How does a network choose among many classes?'});

V.section('Introduction');
V.titleScene(13,'How does a network choose among many classes?','The softmax layer and the cross-entropy: turning K scores into probabilities, measuring the error, and deriving the rule by which the last layer corrects itself.','Lesson thirteen. How does a network choose among many classes?');
V.scene({id:'hook',fig:'ovr',w:880,resH:3.4,init:hidePanels(1),
  beats:[
    B('A network that recognizes handwritten digits must choose among ten classes. Its last layer produces ten numbers, one per class: the scores. Lesson twelve suggested one against all: pass each score through a sigmoid, and read it as the probability of that class.'),
    B('Take three classes, with scores two point five, two, and minus one. The three sigmoids give zero point nine two, zero point eight eight, and zero point two seven. The classes do not talk to each other: two both declare themselves almost certain, and the sum is more than two. But the classes are mutually exclusive: the probabilities must add up to one.')
  ]});

V.section('The softmax');
build('softmax','l13_softmax',[
    B('We need a rule that looks at all the scores together, and returns positive numbers adding up to one. First move: the exponential of each score. It is always positive, and it respects the order.',play(0,43.9,.4,.9)),
    B('Now they are positive, but their sum is almost twenty. So divide each by the sum of all the exponentials: each number becomes its share of the total.',play(44,87.9,.3,.8)),
    B('These are the probabilities the network assigns to the classes: zero point six one, zero point three seven, and zero point zero two. The sum is one.',play(88,131.9,.02,.6)),
    B('And the classes now talk to each other. Raise only the third score, from minus one to three: its probability rises, and the other two fall, even though their scores have not moved. This rule is the softmax.',play(132,186,.1,.6))
  ]);
V.scene({id:'ovr2',fig:'ovr',w:880,resH:3.4,
  beats:[
    B('Side by side: on the left each class decides on its own, with a sigmoid. On the right, the softmax. Move the scores: on the right, the sum is always one.',{run:all(slide('Score of class 3',-1,4,.3,.58),slide('Score of class 1',2.5,-2,.65,.95)),min:11})
  ]});

V.section('The target and the loss');
V.scene({id:'scores',fig:'formula',w:900,scale:1,opts:{head:'Where the scores come from',size:36,list:true,
    tex:R`\begin{gathered}⟦1|a_k\;=\;\sum_{j=1}^{m}\Ws_{kj}\,z_j+\Bi_k⟧\\[1em]⟦2|\Yv\;=\;(0,\ 0,\ 1,\ 0)⟧\end{gathered}`,
    notes:['an ordinary linear layer: one weight for each pair (class, hidden unit)','the target is one-hot: 1 in the position of the true class, 0 elsewhere']},
  beats:[
    B('Where do the scores come from? The last layer is an ordinary linear layer: the score of each class is a weighted sum of the outputs of the last hidden layer, plus a bias. ^The correct class is written as a one-hot vector: one in the position of the true class, zero elsewhere.',all(A('piece',1,1.6,.7),A('note',0,1.6,.7),A('piece',2,c0,.7),A('note',1,c0,.7)))
  ]});
build('ce','l13_ce',[
    B('As in lesson seven, we use maximum likelihood: we want the network to give high probability to the class that was observed. The network gave these four probabilities, and the true class is the third. The number that says whether it did well is the probability assigned to the true class: here zero point five eight. The other three bars do not count.',play(0,43.9,.5,.9)),
    B('We want a cost: small if that probability is close to one, large if it is close to zero. Take the logarithm, and change sign.',play(44,87.9,.3,.85)),
    B('It is the cross-entropy. Follow the point: with zero point nine, it costs little. With zero point zero five it costs three, and it keeps rising without limit. Being sure of the wrong answer costs dearly.',play(88,131.9,.05,.8)),
    B('With the one-hot target, it can be written without saying in advance which the true class is: add up the logarithms of all the classes, each multiplied by its target. Three terms vanish. The one for the true class is left.',play(132,186,.02,.6))
  ]);
V.scene({id:'celoss',fig:'celoss',resH:3.4,
  beats:[
    B('Choose which class is the true one: the loss depends on a single yellow bar, that of the true class. With two classes, it is the log loss of lesson seven.',{run:all(press('class 1',.15),press('class 4',.45),press('class 2',.75)),min:10})
  ]});

V.section('The derivative that counts');
build('pmy','l13_pmy',[
    B('To update the weights we need to know how the loss changes if each score is shifted slightly. Try with numbers: three classes, and the true one is the first. For now the network prefers the second: it gives the true class only zero point one nine.',play(0,43.9,.4,.9)),
    B('Raise by zero point one the score of the second class, which is wrong. The loss rises by zero point zero seven: relative to the push, about zero point seven. It is exactly the probability of that class.',play(44,87.9,.1,.7)),
    B('Raise the score of the true class instead. The loss falls: relative to the push, about minus zero point eight. That is zero point one nine, minus one. The same rule, but we subtract the target.',play(88,131.9,.1,.6)),
    B('Put the three classes together: predicted probability, minus target. It is the error signal, delta, of lesson twelve, and it has the same form already seen for least squares and for logistic regression.',play(132,186,.02,.5))
  ]);
V.scene({id:'delta',fig:'delta',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('Gradient descent goes the opposite way. It raises the score of the true class, and lowers the others, the more so the more probability they had been given by mistake.',{run:play(0,80,.1,.97,true),min:11})
  ]});
V.scene({id:'wupd',fig:'formula',w:920,scale:1,opts:{head:'From the scores to the weights',size:30,
    tex:R`\begin{gathered}⟦1|\frac{\partial\cL}{\partial\Ws_{kj}}\;=\;(p_k-\Yy_k)\,z_j⟧⟦2|\qquad\frac{\partial\cL}{\partial\Bi_k}\;=\;p_k-\Yy_k⟧\\[1.2em]⟦3|\Ws_{kj}\;\leftarrow\;\Ws_{kj}-\Et\,(p_k-\Yy_k)\,z_j⟧\end{gathered}`,
    notes:['error of the unit of arrival, times output of the unit of departure','for the bias, only the error is left','a gradient descent step moves each parameter the opposite way']},
  beats:[
    B('From the scores to the weights. A weight enters the loss only through the score of its class, where it multiplies the output of a hidden unit. So, as for every layer in lesson twelve, the derivative is: error of the unit of arrival, times output of the unit of departure. ^For the bias, only the error is left. ^And a gradient descent step moves each parameter the opposite way.',all(A('piece',1,5,.7),A('note',0,5,.7),A('piece',2,c0,.7),A('note',1,c0,.7),A('piece',3,c1,.7),A('note',2,c1,.7)))
  ]});
V.scene({id:'outer',fig:'outer',resH:3.4,
  beats:[
    B('Three classes and four hidden units. Each cell is the change of one weight: the error of its row, times the output of its column, with the sign changed. Green, the weight grows. Red, it falls. And a hidden unit that was not active for this input is not touched.',all(press('class 2',.55),press('class 3',.8)))
  ]});
V.scene({id:'smtrain',fig:'smtrain',w:880,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('This is only the last layer. The rest is the backpropagation of lesson twelve: backward, we start from probability minus target, and propagate the error to the previous layers. Here, a network with ten hidden units and softmax output, trained on three classes arranged in a spiral.',{run:play(0,100,.3,.98,true),min:14})
  ]});
V.scene({id:'recap',fig:'cards',w:940,opts:{cols:4,late:true,head:'Lessons 10 to 13',headOn:true,items:[{k:'Lesson 10',h:'Entropy and trees',d:'ask the question that most reduces the average surprise',c:C.green},{k:'Lesson 11',h:'k-NN and perceptron',d:'let the neighbours vote, or correct the weights only when wrong',c:C.blue},{k:'Lesson 12',h:'Backpropagation',d:'error of the unit of arrival, times output of the unit of departure',c:C.yellow},{k:'Lesson 13',h:'Softmax and cross-entropy',d:'the error of each class is probability minus target',c:C.pink}]},
  beats:[
    B('Lessons ten to thirteen, in four lines. ^A tree asks the question that most reduces the entropy. ^The perceptron corrects its weights only when it is wrong. ^Backpropagation: error of the unit of arrival, times output of the unit of departure. And with softmax and cross-entropy, that error is probability minus target.',all(tt(v=>[0,1,2,3].forEach(i=>V.api.card(v,i)),0,1,.2,.9),tc(v=>V.api.detail(v,0),0,1,c0,.6),tc(v=>V.api.detail(v,1),0,1,c1,.6),tc(v=>V.api.detail(v,2),0,1,c2,.6),tw(v=>V.api.detail(v,3),0,1,.8,.87)))
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','With softmax and cross-entropy, the error of each class is <em>probability minus target</em>.'],['mid','the whole of backpropagation starts from there']]},
  beats:[
    B('If one thing from this lesson stays with you: with softmax output and cross-entropy, the error of each class is predicted probability minus target. ^The whole of backpropagation starts from there.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_soft',capH:50,resH:4.6,
  beats:[
    B('On the page, below this video: go the other way round. Given the probabilities you want, find the scores. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),slide(0,0,1.5,.2,.5),slide(2,0,-1.2,.55,.9)),min:9})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 14'],['big','No more labels: describing the data more compactly.']]},
  beats:[
    B('Supervised learning ends here. ^In the next lessons the labels disappear: only the data are left, and the question becomes how to describe them more compactly. We begin with PCA.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
