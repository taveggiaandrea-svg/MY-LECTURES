/* Lezione 7, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};
const good=()=>{V.setSlider('Direction',18);V.setSlider('Intercept',-.4)};      /* un confine che sbaglia solo 2 punti su 60 */

V.lesson({n:7,title:'How do you predict a yes or a no?'});

V.section('Introduction');
V.titleScene(7,'How do you predict a yes or a no?','Classification: why linear regression is not enough, how the sigmoid turns a score into a probability, and how a classifier is judged.','Lesson seven. How do you predict a yes, or a no?');
V.scene({id:'hook',fig:'defscat',resH:3.4,
  beats:[
    B('A bank wants to know which customers will not repay their credit card debt. For each customer it knows the balance to pay, and the income. The answer is a yes or a no: default, or not.'),
    B('When the answer is a category, and not a number, the problem is called classification. With two categories, called classes, by convention we write y equals one, here: defaults, and y equals zero: repays.'),
    B('The defaulters, in orange, are almost all on the right: the balance says a lot, the income almost nothing. The simplest rule is a threshold on the balance. No threshold is perfect, because the two clouds overlap. But some are much less wrong than others.',all(slide('Threshold',1.4,.6,.2,.42),slide('Threshold',.6,2.2,.48,.74),slide('Threshold',2.2,1.5,.8,.97)))
  ]});

V.section('A classifier is a boundary');
V.scene({id:'boundary',fig:'linbound',resH:3.4,init:good,
  beats:[
    B('A classifier divides the feature space into two regions, one per class. The line that separates them is the decision boundary. If it is a line, or a plane in more dimensions, the classifier is called linear.')
  ]});
V.scene({id:'rule',fig:'formula',w:880,scale:1,opts:{head:'A linear classifier',size:42,
    tex:R`⟦1|\text{predict }1\ \text{ if }\quad⟧⟦2|\Wv^\top\Xv+\Ws_0⟧⟦3|\;\ge\;0⟧`,notes:['the <b>score</b>: the features times the weights, plus the intercept','only the sign of the score counts','weight 4, intercept −6, balance 2: &nbsp;4 · 2 − 6 = <b style="color:#83c167">2</b>, so predicted to default']},
  beats:[
    B('To write it, the ingredients of regression are enough: a weight vector, and an intercept. ^With these, we compute a score for each customer: the features times the weights, plus the intercept. ^Then we look only at its sign.',all(A('piece',2,c0,.7),A('note',0,c0,.7),A('piece',1,c1,.6),A('piece',3,c1,.6),A('note',1,c1,.6))),
    B('With a single weight four and intercept minus six, a customer with balance two has a score of two: positive, so predicted to default.',A('note',2,.3,.7))
  ]});
V.scene({id:'linbound',fig:'linbound',resH:3.4,init:good,
  beats:[
    B('The white line is the boundary. The coloured region is where one is predicted. The yellow arrow is the weight vector: it is perpendicular to the boundary, and points towards that region. Rotating it rotates the boundary. Changing the intercept shifts it.',{run:all(slide('Direction',18,85,.42,.6),slide('Direction',85,18,.62,.76),slide('Intercept',-.4,1.2,.8,.89),slide('Intercept',1.2,-.4,.9,.98)),min:14}),
    B('The usual question remains: how are the weights found from the data?',{min:5})
  ]});

V.section('First attempt: linear regression');
V.scene({id:'olsclass',fig:'olsclass',resH:3.4,
  beats:[
    B('The laziest idea: treat zero and one as any numbers, fit a line by least squares, and predict one where the line exceeds one half. The dashed line is the resulting threshold.'),
    B('Now add defaulting customers with a very high balance, which nobody would get wrong. The threshold moves, and other customers become wrong.',{run:slide('Defaulters',0,12,.3,.92,true),min:9}),
    B('There are two problems. The line leaves the interval between zero and one, so its value cannot be read as a probability. And, more serious: the squared loss punishes the line even when it predicts three for a customer whose answer is one. It punishes predictions that are too right.')
  ]});

V.section('Second attempt: counting the errors');
V.scene({id:'zeroone',fig:'zeroone',resH:3.4,
  beats:[
    B('So let us measure directly what we care about. The zero-one loss is one if the prediction is wrong, and zero if it is right. The total cost is the number of errors. Try to minimize it over the threshold.',all(slide('Threshold',1.2,.5,.45,.68),slide('Threshold',.5,1.6,.72,.97))),
    B('The curve is a staircase: flat almost everywhere. The gradient is zero, and does not say which way to go. Gradient descent is blind here, and in more dimensions finding the exact minimum is an intractable problem. We need a smooth cost function.')
  ]});
V.scene({id:'bayes',fig:'bayes',resH:3.4,
  beats:[
    B('Before looking for it, ask what the best possible is. Imagine knowing, for each customer, the probability that the answer is one, given their features. Then the rule that is least wrong is obvious: choose the most probable class. It is called the Bayes classifier.'),
    B('It predicts one where that probability exceeds one half. The light area at the top is the errors that remain anyway.',{run:all(slide('Share',.3,.5,.3,.6),slide('Share',.5,.3,.68,.95)),min:9}),
    B('In reality we do not know this probability. But the figure suggests the way: instead of predicting the class directly, estimate the probability, and then compare it with a threshold.')
  ]});

V.section('The sigmoid: from a score to a probability');
build('sigmoid','l07_sigmoid',[
    B('We already have a number for each customer: the linear score. But it can be minus seven, or three hundred, while a probability must lie between zero and one. Clipping it will not do: flat stretches would appear, and where the cost is flat, the gradient says nothing. We need a smooth curve that always rises. Follow two scores: one, and minus one.',play(0,43.9,.6,.95)),
    B('First move: get rid of negative numbers. The exponential is always positive. We apply it to minus z, so that high scores give small numbers.',play(44,87.9,.02,.7)),
    B('A number greater than one has a merit: its reciprocal lies between zero and one. So add one, and the whole curve lies above one.',play(88,131.9,.02,.7)),
    B('Last move: flip it. Take the reciprocal. The whole curve has entered the band between zero and one, and high scores give values close to one.',play(132,175.9,.02,.7)),
    B('This function is the sigmoid. At zero it is exactly one half. And it is symmetric: the values at z and at minus z always add up to one.',play(176,219.9,.02,.6)),
    B('What do we put inside it? The linear score of the customer. With weight four and intercept minus six, a balance of two gives a score of two: the probability of default is zero point eight eight. This model is called logistic regression. Despite the name, it is a classification method.',play(220,274,.02,.4))
  ]);
V.scene({id:'logit1d',fig:'logit1d',resH:3.6,
  beats:[
    B("With a single feature there are two parameters. The weight decides how steep the rise is. The intercept, where it happens. Fit it by hand to the bank's customers: the number below measures how much the curve disagrees with the data. We will soon see how it is made.",{run:all(slide('Weight',2,6,.2,.45),slide('Intercept',-2,-9,.52,.92)),min:14})
  ]});
V.scene({id:'bound',fig:'formula',w:920,scale:1,opts:{head:'From a probability back to a class',size:31,
    tex:R`⟦1|\sigma(\Wv^\top\Xv+\Ws_0)\;\ge\;t⟧⟦2|\quad\Longleftrightarrow\quad\Wv^\top\Xv+\Ws_0\;\ge\;\log\frac{t}{1-t}⟧`,notes:['again “score greater than a fixed number”: a linear classifier']},
  beats:[
    B('In the end we still need a class, not a probability. Choose a threshold, t, and predict one when the probability exceeds it. ^The sigmoid always rises, so that is the same as asking the score to exceed another fixed number. It is again a linear classifier.',all(A('piece',1,2.2,.7),A('piece',2,c0,.8),tw(v=>V.api.note(v,0),0,1,.82,.92)))
  ]});
V.scene({id:'logit2d',fig:'logit2d',resH:3.4,
  beats:[
    B('The colour is the predicted probability: blue near zero, orange near one. The white line is the boundary. Change the threshold: the boundary moves parallel to itself, but it is still a line.',{run:all(slide('Threshold',.5,.88,.45,.7),slide('Threshold',.88,.5,.75,.97)),min:11}),
    B('Multiply all the weights by the same number: the boundary at one half does not move. Only the transition gets sharper.',{run:slide('All the weights',1,4.5,.1,.9),min:8})
  ]});

V.section('How the weights are found');
build('logloss','l07_logloss',[
    B('We need a smooth cost that says how much a choice of weights disagrees with the data. We use the maximum likelihood principle of lesson three: the best weights are those that make the observed data most probable. Take four customers, and for each the probability of default stated by the model. How much probability had it given to the true answer? If the customer defaults, p itself. If the customer repays, one minus p.',play(0,43.9,.6,.95)),
    B('The two cases can be written as one, using the answer as a switch: one of the two terms always switches off.',{run:play(44,87.9,.02,.8),min:7}),
    B('A good model gets all the customers right together, so we multiply. But with a thousand customers the product would be a tiny number. So we move to the logarithm, which turns products into sums, without changing which weights are best.',play(88,131.9,.3,.8)),
    B('The contributions of the customers are added up. The best weights are those that bring this number highest.',{run:play(132,175.9,.02,.8),min:7}),
    B('We are used to minimizing, so change the sign: here is the log loss. Each customer pays minus the logarithm of the probability given to their true answer. The one confidently misjudged pays more than the other three put together.',play(176,230,.02,.4))
  ]);
V.scene({id:'logloss1',fig:'logloss',resH:3.4,
  beats:[
    B('Look closely at the cost of one defaulting customer. If the model is confident and right, the cost is almost zero, and it never grows for being too right: the flaw of linear regression has gone. If it is confident and wrong, the cost explodes. The squared loss, in grey, charges at most one for the most serious possible error.',all(slide('Probability',.7,.98,.12,.32),slide('Probability',.98,.03,.5,.8)))
  ]});

V.section('The gradient has a familiar form');
build('grad','l07_grad',[
    B('To go down along the log loss we need its gradient. The weight does not act on the cost directly: it changes the score, which changes the probability, which changes the cost. Follow the push along this chain, for one customer and one weight. First link: the score changes x times as much as the weight.',play(0,43.9,.6,.95)),
    B('Second link: the sensitivity of the probability to the score is the slope of the sigmoid, p times one minus p. Large halfway up, almost zero at the ends.',play(44,87.9,.02,.6)),
    B('Third link: the slope of the log loss. For a customer with answer one, it is minus one over p.',{run:play(88,131.9,.02,.7),min:7}),
    B('Three sensitivities in a row: they are multiplied, link after link.',{run:play(132,175.9,.02,.8),min:6}),
    B('And in the product, one term appears both above and below. It cancels, and what is left is: prediction minus answer, times input.',play(176,219.9,.02,.7)),
    B('Add up over the customers, and repeat for every weight: this is the gradient of the log loss. It has the same structure as least squares. If the model is already right, that customer no longer pushes. If it is badly wrong, it pushes hard.',play(220,274,.02,.4))
  ]);
V.scene({id:'logitgd',fig:'logitgd',w:880,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('The log loss is convex, so every minimum is global. But unlike least squares, setting the gradient to zero does not give a closed formula. So we use gradient descent. On the left the sigmoid at each step. On the right the mean log loss, going down.',{run:play(0,80,.35,.97,true),min:14})
  ]});
V.scene({id:'separable',fig:'separable',w:880,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('There is a curious case. If the classes are linearly separable, that is, some boundary gets no point wrong, the minimum does not exist. Every time the weights are doubled, the sigmoid becomes steeper, and the log loss goes down again, without ever stopping.',{run:play(0,60,.4,.98,true),min:14}),
    B('Huge weights mean predictions that are always extremely confident, even one step from the boundary. It is overfitting. The remedy is that of lesson six: add the ridge penalty, which makes large weights pay. In orange, the same descent with the penalty: it stops.')
  ]});
V.scene({id:'softmax',fig:'softmax',capH:54,resH:3.4,
  beats:[
    B('With more than two classes, each gets its own weight vector, and so its own score. We need as many probabilities, all positive, and adding up to one. The idea of the sigmoid is repeated: the exponential makes each score positive, and dividing by the total brings the sum back to one. It is the softmax. Only the differences between the scores count.',all(capOn('<span><b>Softmax</b> · '+K(R`P(\Yy=k\mid\Xv)=\dfrac{e^{z_k}}{\sum_{j}e^{z_j}}`)+'</span>'),slide('Score of versicolor',1,4,.5,.72),slide('Score of setosa',2,-1.5,.78,.97)))
  ]});

V.section('How good is a classifier?');
V.scene({id:'confusion',fig:'confusion',resH:3.4,
  beats:[
    B('A binary classifier can be wrong in two different ways. Crossing the prediction with reality gives four cells: the confusion matrix. True positives and true negatives are the right answers. A false positive is a false alarm: predicted one, but it was zero. A false negative is a missed case.'),
    B('From the four cells come the most used measures. Accuracy: how many predictions are right, in all. Recall: of all the true defaulters, how many did I find. Precision: of all the alarms raised, how many were justified.'),
    B('Lower the threshold: more defaulters are found, so recall rises. But more false alarms are raised, and precision falls. No threshold is right in absolute terms: it depends on which error costs more.',all(slide('Threshold',.5,.15,.03,.45),slide('Threshold',.15,.6,.65,.95)))
  ]});
V.scene({id:'roc',fig:'roc',w:880,resH:3.4,
  beats:[
    B('To judge the model without committing to one threshold, try them all. For each threshold mark a point. Across, the false positive rate: the share of good customers flagged by mistake. Up, the recall. The resulting curve is called the ROC.',all(slide('Threshold on the score',1,5,.3,.55),slide('Threshold on the score',5,-2.5,.6,.98))),
    B('A perfect model passes through the top left corner. One that guesses at random lies on the diagonal. The area under the curve, the AUC, sums it up in one number: one for the perfect model, one half for random guessing. It is the probability that a positive taken at random receives a higher score than a negative taken at random.',all(slide('Threshold on the score',-2.5,1,0,.06),slide('Distance',2,4,.1,.35),slide('Distance',4,0,.42,.72),slide('Distance',0,2,.8,.95)))
  ]});
V.scene({id:'imbal',fig:'imbal',w:880,capH:54,resH:3.4,init:hidePanels(1),
  beats:[
    B('One last trap. Out of a thousand customers, ten default. A model that always answers: repays, has an accuracy of ninety-nine percent, and is of no use. With unbalanced classes, accuracy is misleading: recall and precision are needed.'),
    B('To compare models with one number, they are combined in the F one: their harmonic mean, which is high only if both are. Here is a model that flags thirty customers, eight of whom really default. Precision zero point two seven, recall zero point eight: the F one is zero point four.',all(pop(1,.2,.7),capOn('<span>'+K(R`F_1=\dfrac{2\cdot\text{precision}\cdot\text{recall}}{\text{precision}+\text{recall}}`)+' &nbsp;·&nbsp; high only if both are</span>'))),
    B('A variant, F beta, lets us say which of the two counts more.',{run:slide('Weight of recall',1,3,.15,.9),min:6})
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','A linear score, through the <em>sigmoid</em>, becomes a probability.'],['mid','the weights are found by minimizing the <span class="or">log loss</span>'],['mid','the boundary is still a <span class="bl">line</span>']]},
  beats:[
    B('If one thing from this lesson stays with you: logistic regression passes a linear score through the sigmoid, to get a probability. ^It finds the weights by minimizing the log loss. ^And the boundary is still a line.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_cost',w:880,capH:50,resH:4.6,
  beats:[
    B('On the page, below this video: for a bank, accepting a customer who will not pay costs much more than turning away a good one. Find the threshold that costs least. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),slide('Threshold',.5,.3,.35,.9)),min:10})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 8'],['big','Which line is it best to choose?']]},
  beats:[
    B('When the data are separable, though, there are infinitely many lines that make no mistakes. Logistic regression prefers none of them. ^The next lesson starts from here: which one is it best to choose?',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
