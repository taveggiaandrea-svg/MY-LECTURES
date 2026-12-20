/* Lezione 6, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);

V.lesson({n:6,title:'How do you stop a model from overdoing it?'});

V.section('Introduction');
V.titleScene(6,'How do you stop a model from overdoing it?','Regularization: leaving the model all its flexibility, but making it pay for every large weight. Ridge, lasso, and the geometry that tells them apart.','Lesson six. How do you stop a model from overdoing it?');
V.scene({id:'hook',fig:'ridgefit',w:880,resH:3.4,
  beats:[
    B('In lesson five we learned to choose between models of different complexity. But complexity was adjusted in jumps, by changing the degree of the polynomial. Here is a finer way.'),
    B('A polynomial of degree nine, fitted to twelve points. With no brake, it passes close to all of them, and oscillates in between. Now apply a brake, which we call lambda. The degree never changes: the weights shrink, and the curve calms down.',{run:slide(0,-7,-2,.5,.97),min:13}),
    B('With a huge lambda, it becomes almost a horizontal line.',{run:slide(0,-2,1,.05,.8),min:6}),
    B('Go back to no brake, and look at the bars. To pass through all the points, the polynomial uses huge weights, positive and negative, that offset one another. Large weights are the sign of a model that is chasing the noise.',slide(0,1,-7,.02,.3))
  ]});

V.section('Making complexity pay');
V.scene({id:'pay',fig:'formula',w:860,scale:1,opts:{head:'A cost with two terms',size:46,list:true,
    tex:R`⟦0|\min_{\Wv}\ \ ⟧⟦1|\cL(\Wv)⟧⟦2|\;+\;R(\Wv)⟧`,notes:['the cost of the previous lessons: the error on the data','the <b>regularizer</b>: it grows when the weights grow']},
  beats:[
    B('If large weights are the symptom, why not forbid them? Because sometimes they are really needed: a ban would also throw away the good models. Better to make them pay. ^To the usual cost, which measures the error on the data, ^we add a second number, which grows when the weights grow, and minimize the total.',all(A('piece',0,c0,.5),A('piece',1,c0,.6),A('note',0,c0,.6),A('piece',2,c1,.6),A('note',1,c1,.6))),
    B('The second term is called the regularizer. The model can still use large weights to lower the error, but only if the gain exceeds the penalty. It is a way of preferring simple explanations.')
  ]});

V.section('Ridge: the penalty is the square of the weights');
build('ridge','l06_ridge',[
    B('How do we measure how large the weights are, with a single number? Start from two candidate models for the same data. Looking only at the error, model A wins: zero point two against zero point eight.',play(0,43.9,.35,.85)),
    B('But A uses large weights, three and minus four. B uses small ones. Adding the weights up would not work: plus a thousand and minus a thousand would give zero. So we add up their squares: twenty-five for A, two for B.',play(44,87.9,.4,.8)),
    B('How much should that count, compared with the error? Lambda decides: a positive number chosen by us. It multiplies the sum of squares, and the result, the penalty, is added to the error.',play(88,131.9,.02,.6)),
    B('Now B wins. A is less wrong, but the gain does not pay for the penalty. This is ridge regression.',{run:play(132,186,.02,.6),min:8})
  ]);
V.scene({id:'ridgenote',fig:'formula',w:880,scale:1,opts:{head:'The ridge penalty',size:44,list:true,
    tex:R`⟦1|\Rl\sum_{j=1}^{d}\Ws_j^2⟧⟦2|\;=\;\Rl\,\lVert\Wv\rVert_2^2⟧`,notes:[K(R`\Rl`)+' is a hyperparameter: we choose it. Zero gives back least squares','the sum starts from weight number 1: the intercept is not penalized']},
  beats:[
    B('The sum of the squares of the weights is also written as the two-norm, squared. Lambda is a hyperparameter: the model does not find it, we choose it. If it is zero, we are back to least squares. If it is large, almost only the penalty counts.',all(A('piece',1,.3,.6),A('piece',2,1.6,.7),A('note',0,4.6,.7))),
    B('One detail: the sum starts from weight number one. The intercept is not penalized, because it moves the whole curve up or down, and has nothing to do with its complexity.',A('note',1,.6,.7))
  ]});
V.scene({id:'ridgepath',fig:'ridgepath',resH:3.4,
  beats:[
    B('What happens to the individual weights as lambda grows? Take ten features, of which only three are really needed. Each line is one weight, with lambda growing from left to right. Coloured, the three useful features. Grey, the other seven. They all approach zero together, but none gets there.')
  ]});
V.scene({id:'lamU',fig:'lamU',resH:3.4,
  beats:[
    B('Shrinking the weights makes the model more rigid. It is the same knob as the trade-off between bias and variance of lesson four, only continuous. With a small lambda, the model depends a lot on the sample: high variance. With a large one, it can no longer follow the true function: high bias.'),
    B('The best value lies in between, and in practice it is not known. It is chosen with the cross-validation of lesson five, trying a grid of values.')
  ]});

V.section('It is computed as before, and it always works');
build('shrink','l06_shrink',[
    B('To see why no weight reached zero, look at a single one. Without the penalty, its best value is two. Shift it slightly: the error changes by its slope, the distance from the best value. The pink arrow shows which way the error goes down.',play(0,43.9,.3,.8)),
    B('And the penalty? Its slope is two lambda times the weight: proportional to the weight itself. It pushes towards zero.',play(44,87.9,.02,.7)),
    B('The weight stops where the two slopes cancel, and moving no longer pays in either direction. It is the bottom of the white curve, the sum of error and penalty.',play(88,131.9,.02,.6)),
    B('Solving, we find the value without the penalty, divided by one plus two lambda. Raise lambda: the weight drops, but dividing never gives zero.',play(132,186,.02,.9))
  ]);
V.scene({id:'ridgegrad',fig:'formula',w:900,scale:1,opts:{head:'With many weights',size:32,
    tex:R`\begin{gathered}⟦1|\Gr\big(\cL+R\big)(\Wv)\;=\;-\frac1N\,\Xm^\top(\Yv-\Xm\Wv)⟧⟦2|\;+\;2\Rl\Wv⟧\\[1.1em]⟦3|\Wv^*\;=\;(\Xm^\top\Xm+2N\Rl\,I)^{-1}\,\Xm^\top\Yv⟧\end{gathered}`,
    notes:['the gradient of the error, from lesson 3','each weight is pushed towards zero, with a force proportional to the weight','the least squares formula, with a positive number added to the diagonal']},
  beats:[
    B('With many weights, the reasoning is identical, written with vectors. The gradient of the new cost is the sum of two gradients. ^The first is the gradient of the error, from lesson three. ^The second is the slope of the penalty: each weight is pushed towards zero, with a force proportional to the weight itself.',all(A('piece',1,c0,.7),A('note',0,c0,.7),A('piece',2,c1,.7),A('note',1,c1,.7))),
    B('We can use gradient descent, or set the gradient to zero and solve. Again there is a closed formula: the least squares formula, with a positive number added to the diagonal of the matrix to invert. It is the dividing by a larger number from before, in matrix form.',all(A('piece',3,2.6,.8),A('note',2,5,.7)))
  ]});
V.scene({id:'valley2',fig:'valley2',w:880,resH:3.4,init:hidePanels(1),
  beats:[
    B('And there is an extra gift. In lesson three, the formula broke when X transpose X was not invertible, for example with two identical features. The cost had a flat channel, with infinitely many minima.'),
    B('Adding a positive multiple of the identity makes the matrix always invertible. The channel becomes a bowl with a single bottom. With ridge the solution exists, and is unique, whatever the data.',pop(1,.3,.8))
  ]});

V.section('Lasso: the penalty is the absolute value');
V.scene({id:'lassoeq',fig:'formula',w:900,scale:1,opts:{head:'The lasso',size:36,
    tex:R`⟦1|\min_{\Wv}\ \ \frac{1}{2N}\sum_{i=1}^{N}\big(\Yy_i-\Xv_i^\top\Wv\big)^2⟧⟦2|\;+\;\Rl\sum_{j=1}^{d}|\Ws_j|⟧`,notes:['the sum of the absolute values of the weights: the one-norm, '+K(R`\lVert\Wv\rVert_1`)]},
  beats:[
    B('The square is not the only way of removing the sign from the weights before adding them up. There is also the absolute value. ^Use the sum of the absolute values as the penalty, the one-norm, and you get the lasso. It looks like a minor variation.',all(A('piece',1,.5,.7),A('piece',2,c0,.7),A('note',0,c0,.7)))
  ]});
V.scene({id:'paths2',fig:'paths2',w:880,resH:3.4,
  beats:[
    B('Redo the experiment of the ten features, with the two methods side by side: ridge on the left, the lasso on the right. Raise lambda. With ridge, the useless weights stay small, but not zero. With the lasso, beyond a certain lambda, they become exactly zero, and only the three useful features are left.',{run:all(slide(0,-1,-3,.02,.15),slide(0,-3,-.3,.3,.9)),min:15}),
    B('A model in which many weights are exactly zero is called sparse. It is an advantage for interpretability: the lasso not only estimates the weights, it also says which features can be thrown away.')
  ]});
build('lasso','l06_lasso',[
    B('Why? Take the single weight from before, with best value two. The slope of the error has not changed.',{run:play(0,43.9,.2,.9),min:7}),
    B('But now the penalty is the absolute value of the weight, times lambda. Its slope is always the same: lambda, far from zero just as one step from zero. Watch the orange arrow: it never shortens. With ridge, near zero, it vanished.',play(44,87.9,.02,.9)),
    B('The weight stops where the two slopes cancel: the value without the penalty, minus lambda. A fixed amount less, not a division.',play(88,131.9,.02,.6)),
    B('And if the value without the penalty is smaller than lambda? Subtracting would take us below zero, but the weight stops at zero. The penalty wins, all the way.',play(132,186,.02,.8))
  ]);
V.scene({id:'shrink1d',fig:'shrink1d',w:880,resH:3.4,
  beats:[
    B('The two penalties side by side: the lasso on the left, ridge on the right. Take the value without the penalty towards zero. With the lasso, the minimum sticks to zero before that value gets there. With ridge it follows it, shrunk, and is zero only if that value is zero too.',{run:all(slide('Best value',1.6,.4,.3,.6),slide('Best value',.4,-1.6,.68,.97)),min:14}),
    B('It all lies in the shape of the two penalties near zero. The square is flat there: the last little bit of weight costs almost nothing, so it never pays to remove it completely. The absolute value has a constant slope: if the gain on the error is smaller than lambda, it pays to set the weight to zero.',slide('Best value',-1.6,.5,.1,.6))
  ]});

V.section('A budget for the weights');
V.scene({id:'budgeteq',fig:'formula',w:920,scale:1,opts:{head:'The same two problems, written with a budget',size:28,
    tex:R`\begin{gathered}⟦1|\text{ridge:}\quad\min_{\Wv}\ \sum_{i=1}^{N}(\Yy_i-\Wv^\top\Xv_i)^2\quad\text{with}\quad\sum_{j}\Ws_j^2\le s⟧\\[1.2em]⟦2|\text{lasso:}\quad\text{the same, with}\quad\sum_{j}|\Ws_j|\le s⟧\end{gathered}`,
    notes:['to each '+K(R`\Rl`)+' corresponds a budget '+K('s')+': the stronger the penalty, the smaller the budget']},
  beats:[
    B('There is a second way of writing the same two problems, useful because it can be drawn. Instead of making the weights pay, fix a budget, s: a ceiling on their overall size. Then minimize the error on the data without exceeding it. ^For ridge, the ceiling is on the sum of the squares. ^For the lasso, on the sum of the absolute values.',all(A('piece',1,c0,.7),A('piece',2,c1,.7))),
    B('The two formulations are equivalent: to each lambda corresponds a budget that gives the same solution. And the stronger the penalty, the smaller the budget.',A('note',0,.4,.7))
  ]});
V.scene({id:'budget',fig:'budget',w:880,resH:3.4,
  beats:[
    B('The pink ellipses are the contour lines of the error, with the unconstrained minimum at the centre. The light blue region is the weights allowed by the budget: a circle for ridge, a diamond for the lasso. The solution, the yellow point, is where the region touches the smallest ellipse.'),
    B('Reduce the budget. The circle is smooth: the ellipses touch it at any point of the border, almost never on an axis. The diamond has its corners right on the axes, and a corner sticks out: the ellipses often end up touching it there. Being on an axis means that the other weight is zero.',slide('Budget',1.5,.5,.05,.7)),
    B('It is the corners of the diamond that produce the zero weights of the lasso.',{min:5})
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','Regularizing means adding to the cost <em>a penalty on the weights</em>.'],['mid','with the square, <span class="bl">ridge</span>: the weights all shrink'],['mid','with the absolute value, the <span class="or">lasso</span>: many become exactly zero']]},
  beats:[
    B('If one thing from this lesson stays with you: regularizing means adding to the cost a penalty on the weights. ^With the square, ridge, the weights all shrink. ^With the absolute value, the lasso, many become exactly zero.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_lambda',w:880,capH:50,resH:4.6,
  beats:[
    B('On the page, below this video: find the best lambda without seeing the curve, with only six measurements on the validation set. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),slide(0,-8,-5,.2,.38),press('Measure',.42),slide(0,-5,-2,.55,.75),press('Measure',.8)),min:10})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 7'],['big','When the answer is a category.']]},
  beats:[
    B('So far, the answer to predict was always a number. ^From the next lesson it becomes a category: yes or no, ill or healthy. We will discover that linear regression, used as it is, does not work, and what to put in its place.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
