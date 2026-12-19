/* Lezione 3, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;
const yi=inc=>355.7-4.325*inc;                                  /* figura della retta: dal reddito (migliaia) al viewBox */
const sm=m=>150+(m-.5)/.03267,sb=b=>100+(29-b)/.4667;           /* figura della conca: da pendenza e intercetta al viewBox del secondo riquadro */
const row=i=>()=>V.stage.querySelectorAll('.mrow')[i].click();

V.lesson({n:3,title:'Which line explains the data best?'});

V.section('Introduction');
V.titleScene(3,'Which line explains the data best?','Ordinary least squares: the closed formula, the geometry underneath, and the probabilistic reason why the errors are squared.','Lesson three. Which line explains the data best?');
V.scene({id:'hook',fig:'line',resH:3.4,
  beats:[
    B('In lesson two we learned to minimize a cost in small steps. Now we apply it to the simplest model that really depends on the input: a line.'),
    B("Each point here is a person: years of education across, annual income up. Which line describes these data best? Let's place one by eye.",{run:all(dragHd(0,0,[[79.9,yi(21)]],.45,.7),dragHd(0,1,[[554.1,yi(52)]],.75,.98)),min:10}),
    B('It looks reasonable. But reasonable by which criterion? ^Here is the line that the method of this lesson finds.',pressC('Show',c0)),
    B('By eye you get close. But by eye is not a criterion. To say which line is best, we need a number that ranks them. This lesson builds that number, and finds its minimum.')
  ]});

V.section('Two assumptions to begin with');
V.scene({id:'assume',fig:'cards',w:760,opts:{cols:2,late:true,head:'Two simplifications, to be removed later',headOn:true,items:[{k:'First',h:'input and output are single numbers',d:'every data point is a point on a plane',c:C.blue},{k:'Second',h:'the linear approximation',d:'the mean response for each input is close to a line',c:C.yellow}]},
  beats:[
    B('To make the problem tractable, we start from two simplifications, which we will remove later. ^First: input and output are each a single number, so every data point is a point on a plane.',all(A('card',0,c0,.6),tt(v=>V.api.detail(v,0),0,1,6.2,6.9))),
    B('Second: the linear approximation. The mean response for each input, which is what we would like to know, can be reasonably approximated by a line.',all(A('card',1,0,.6),tt(v=>V.api.detail(v,1),0,1,2.4,3.1))),
    B('Real relationships are rarely linear. But this is often enough: when the relationship is almost linear over the observed range, when the features are transformed to capture the curvature, or when the linear model is a building block of something larger.')
  ]});
V.scene({id:'lineeq',fig:'formula',w:860,scale:1,opts:{head:'The hypothesis class: all the lines',size:48,
    tex:R`⟦1|\Yh\;=\;⟧⟦2|\Mm\,\Xs⟧⟦3|\;+\;\Bi⟧`,notes:['slope '+K(R`\Mm`)+': how much the prediction rises for each extra unit of input','intercept '+K(R`\Bi`)+': the prediction when the input is zero','slope 3, intercept 5, input 10: &nbsp;3 · 10 + 5 = <b style="color:#83c167">35</b>']},
  beats:[
    B('A line is fixed by two numbers. ^The slope, m: how much the prediction rises for each extra unit of input. ^And the intercept, b: its value when the input is zero.',all(A('piece',1,c0,.5),A('piece',2,c0,.6),A('note',0,c0,.6),A('piece',3,c1,.6),A('note',1,c1,.6))),
    B('With slope three and intercept five, an input of ten gives a prediction of thirty-five. The hat on y reminds us that it is a prediction, not the true response.',A('note',2,.3,.7))
  ]});
V.scene({id:'fan',fig:'fan',w:880,resH:3.4,
  beats:[
    B('Every pair of slope and intercept is a hypothesis: one line on the left, one point in the parameter plane on the right. Choosing a line is choosing a point.',{run:dragPath(1,[[292,210],[220,175],[155,83],[98,63],[213,161]],.2,.97),min:11})
  ]});

V.section('One number for each line');
build('sse','l03_sse',[
    B('To rank the lines we use the mean squared error, rebuilt here for a line, on four small data points. For each one, the line gives a prediction: slope times input, plus intercept.',play(0,43.9,.4,.9)),
    B('The error is the right answer minus the prediction: the pink segments.',play(44,87.9,.02,.7)),
    B('Each error is squared, so that positive and negative ones cannot cancel. In the drawing, it is the area of a square built on the segment.',play(88,131.9,.02,.6)),
    B('The squares are added up, ^and divided by the number of data points: the average area.',{run:all(play(132,175.9,.02,.4),play(176,219.9,.5,.9)),min:8}),
    B('Change the line, and the number changes. It is the cost of the line: a function of slope and intercept.',play(220,274,.02,.7))
  ]);
V.scene({id:'squares',fig:'line',opts:{squares:true},resH:3.4,
  beats:[
    B('On the data of the opening, the cost of a line is the average area of these squares. A point far from the line weighs much more than many points close to it.',{run:all(dragHd(0,0,[[79.9,yi(15.6)]],.2,.55),dragHd(0,1,[[554.1,yi(58.3)]],.6,.95)),min:11}),
    B('This mean is also called the empirical risk: the loss we expect from a hypothesis, computed on the data we have.')
  ]});
V.scene({id:'lln',fig:'lln',resH:5,
  beats:[
    B('What we would really like to minimize is the true risk: the same mean, over all the data that reality could produce. We cannot compute it. ^But if the data are drawn independently from the same distribution, the law of large numbers says the empirical risk approaches the true one as the data grow.',pressC('Five more',c0)),
    B('That is what gives hope that a small error on the data we have seen means a small error on the data we have not. When that really happens is the subject of lesson four.')
  ]});

V.section('The bottom of the bowl is found by hand');
V.scene({id:'surface',fig:'surface',w:880,resH:5,
  beats:[
    B('Look at the cost as a function of the two parameters: a height above each point of the parameter plane. Every point on the right is a line on the left.',{run:dragHd(1,0,[[sm(.2),sb(40)],[sm(5.5),sb(-45)],[sm(4.5),sb(10)]],.25,.98),min:11}),
    B('The bowl has a single bottom. The cost is strictly convex, so it has one global minimum. And for a convex function, it is enough to find the point where the gradient is zero.',{run:dragPath(1,()=>[V.hd(1,0),[sm(3.07),sb(-6.2)]],.05,.4)})
  ]});
build('norm','l03_norm',[
    B('The gradient has two components. Raise the intercept slightly: the whole line goes up, every prediction rises by the same amount, and the cost reacts in proportion to the sum of the errors.',play(0,43.9,.25,.8)),
    B('Increase the slope slightly: the line rotates. Each prediction moves in proportion to its input, so each error counts multiplied by its input.',play(44,87.9,.02,.6)),
    B('At the bottom of the bowl no push helps: both sensitivities are zero. Two equations, in two unknowns.',{run:play(88,131.9,.02,.95),min:9}),
    B('The first says that the errors add up to zero: the line passes through the point of the means.',play(132,175.9,.02,.7)),
    B('The second, once the intercept is substituted, gives the slope.',{run:play(176,230,.02,.7),min:7})
  ]);
V.scene({id:'slices',fig:'slices',w:880,resH:3.6,
  beats:[
    B('The same two sensitivities on the data of the opening. They are two sections of the bowl: one moving only the slope, the other only the intercept. The partial derivatives are the slopes of the two tangents.',{run:all(slide('Slope',1.5,5,.2,.5),slide('Intercept',20,-35,.58,.95))}),
    B('They vanish together only at the bottom. These two equations are called the normal equations. No descent step, no learning rate: two formulas.',press('Go to',.1))
  ]});
V.scene({id:'olsform',fig:'formula',w:880,scale:1,opts:{head:'The least squares line',size:36,
    tex:R`\begin{gathered}⟦1|\Bi^*\;=\;\bar{\Yy}-\Mm^*\,\bar{\Xs}⟧\\[1em]⟦2|\Mm^*\;=\;\frac{\sum_i(\Xs_i-\bar{\Xs})(\Yy_i-\bar{\Yy})}{\sum_i(\Xs_i-\bar{\Xs})^2}⟧⟦3|\;=\;\frac{\mathrm{Cov}(\Xs,\Yy)}{\mathrm{Var}(\Xs)}⟧\end{gathered}`,
    notes:['the line always passes through the point of the means','how much input and response vary together, over how much the input varies on its own']},
  beats:[
    B('Here they are. The intercept formula says that the best line always passes through the point of the means: the centre of the cloud.',all(A('piece',1,.6,.7),A('note',0,2.4,.7))),
    B('The slope is a ratio. ^Divide top and bottom by the number of data points: on top the covariance, how much input and response move away from their means together. Below, the variance of the input.',all(A('piece',2,.3,.7),A('piece',3,c0,.7),A('note',1,c0,.7)))
  ]});
V.scene({id:'olsdrag',fig:'line',opts:{ols:true,dragPts:true},resH:3.4,
  beats:[
    B('Here the line is always the least squares one, and it is the data that move. Wherever a point goes, the line still passes through the cross: the point of the means.',{run:dragPath(0,[[520,157],[520,330],[520,50],[470,140]],.15,.97),min:11})
  ]});
V.scene({id:'covrect',fig:'covrect',resH:3.6,
  beats:[
    B('And this is the covariance, drawn. Each point makes a rectangle with the means. Green rectangles push the slope up, red ones push it down. Points far from the mean have larger rectangles, so they count more.',{run:dragHd(0,13,[[520,330],[520,70]],.3,.97),min:12}),
    B('Positively correlated: positive slope. Negatively: negative. Uncorrelated: a horizontal line.')
  ]});

V.section('With more than one variable');
V.scene({id:'multi',fig:'formula',w:880,scale:1,opts:{head:'Several features: one weight each',size:42,
    tex:R`⟦1|\Yh_i\;=\;⟧⟦2|\Wv^\top\Xv_i⟧⟦3|\;=\;\sum_{j=1}^{d}\Ws_j\,\Xs_{ij}⟧`,notes:['features 3 and 4, weights 2 and 0.5: &nbsp;2 · 3 + 0.5 · 4 = <b style="color:#83c167">8</b>']},
  beats:[
    B('Now remove the first assumption. Each data point has several features, collected in a vector. In place of one slope, we need a weight for each feature. ^The prediction is the sum of each feature times its weight.',all(A('piece',1,c0,.5),A('piece',2,c0,.6),tw(v=>V.api.piece(v,3),0,1,.78,.86),tw(v=>V.api.note(v,0),0,1,.86,.94)))
  ]});
V.scene({id:'plane2',fig:'plane2',init:()=>V.seek(0),
  beats:[
    B('With two features the model is a plane, and the errors are the vertical distances from it. With more, it can no longer be drawn, but the algebra is the same.',{run:play(0,120,.05,.98),min:11}),
    B('And the intercept? It is absorbed with a trick: add to every data point a fake feature that is always one. Its weight is the intercept.')
  ]});
V.scene({id:'matmul',fig:'matmul',w:700,resH:3.4,
  beats:[
    B('To handle all the data at once, we stack them. The design matrix, X, has one row per data point and one column per feature. ^Each prediction is the dot product of a row with the weights. So all the predictions are a single product: X times w.',all(once(.02,row(0)),onceC(c0,row(1)),once(.72,row(2)),once(.86,row(3))))
  ]});
V.scene({id:'matcost',fig:'formula',w:900,scale:1,opts:{head:'The cost, written compactly',size:38,
    tex:R`\cL(\Wv)\;=\;⟦1|\sum_{i=1}^{N}(\Yy_i-\Wv^\top\Xv_i)^2⟧⟦2|\;=\;\lVert\Yv-\Xm\Wv\rVert_2^2⟧`,notes:['the squared length of the vector of errors']},
  beats:[
    B('The cost becomes compact too. Subtract the predictions from the responses: what is left is the vector of errors. ^The sum of the squares of its components is its squared length. Minimizing the cost means making the error vector as short as possible.',all(A('piece',1,.4,.7),A('piece',2,c0,.7),A('note',0,c0,.7)))
  ]});
build('mat','l03_mat',[
    B('The route is the same: one sensitivity for each weight, all set to zero. X times w, minus y, is the vector of errors.',play(0,43.9,.3,.9)),
    B('X transpose multiplies each column by the errors, and adds up: exactly what we did by hand, one column at a time. ^With the factor two, it is the gradient.',{run:all(play(44,87.9,.02,.45),play(88,131.9,.6,.95)),min:9}),
    B('Setting it to zero gives the normal equations, one per weight.',{run:play(132,175.9,.02,.8),min:6}),
    B('And solving them gives the weights: the inverse of X transpose X, times X transpose y. The same formula as before, written for any number of features.',play(176,230,.02,.5))
  ]);
V.scene({id:'hat',fig:'formula',w:900,scale:1,opts:{head:'Predictions on the training data',size:38,
    tex:R`\hat{\Yv}\;=\;\Xm\Wv^*\;=\;⟦1|\Xm(\Xm^\top\Xm)^{-1}\Xm^\top⟧⟦2|\,\Yv⟧⟦3|\;=\;H\,\Yv⟧`,notes:['the hat matrix '+K('H')+': it depends only on the features']},
  beats:[
    B('What does the model predict on the training data? Multiply the design matrix by the weights we found. Everything in front of y is a single matrix, which depends only on the features. ^It is called H, the hat matrix, because it puts the hat on the responses.',all(A('piece',1,3.2,.7),A('piece',2,3.2,.7),A('piece',3,c0,.7),A('note',0,c0,.7)))
  ]});

V.section('Least squares is a projection');
V.scene({id:'projy',fig:'projy',w:1000,css:V.SIDECSS,resH:7,capH:48,init:side,
  beats:[
    B('The formula has a geometric reading. Think of all the responses as one vector, with a coordinate for each data point. Each column of the design matrix is a vector of the same space, and every possible prediction is a combination of the columns: the column space.'),
    B('Here is the smallest case: two data points and one feature, so the column space is a line. In general the response vector does not lie on it. Move the weight: the prediction slides along the line.',{run:all(slide('Weight',.3,1.6,.45,.7),slide('Weight',1.6,.5,.75,.97))}),
    B('The distance is smallest exactly when the residual is perpendicular to the line. The best prediction is the orthogonal projection of the responses onto the column space.',press('Go to',.12)),
    B('The normal equations say exactly that: the residual is orthogonal to every column of the design matrix.',capOn('<span>'+K(R`\Xm^\top(\Yv-\hat{\Yv})\;=\;\mathbf 0`)+' &nbsp;·&nbsp; the residual is perpendicular to every column</span>'))
  ]});

V.section('When the formula breaks');
V.scene({id:'breaks',fig:'cards',w:900,opts:{cols:3,head:'When '+K(R`\Xm^\top\Xm`)+' cannot be inverted',headOn:true,items:[{k:'Multicollinearity',h:'perfectly correlated features',d:'what one weight loses, another can give back',c:C.red},{k:'Redundant encoding',h:'one-hot plus the intercept',d:'the indicators add up to the intercept column',c:C.orange},{k:'High dimension',h:'more features than data points',d:'images, genomic data',c:C.pink}]},
  beats:[
    B('Everything depends on being able to invert X transpose X. There are three important cases in which we cannot. ^Perfect multicollinearity: if one feature is always twice another, what is taken off one weight can be given back to the other, and the solution is not unique.',A('card',0,c0,.6)),
    B('Redundant encoding, the problem announced in lesson one: with one-hot encoding and the intercept, the indicators add up to the intercept column.',A('card',1,0,.6)),
    B('And the high-dimensional regime: with more features than data points, the matrix is necessarily singular.',A('card',2,0,.6))
  ]});
V.scene({id:'collin',fig:'collin',w:1000,css:V.SIDECSS,resH:7,init:side,
  beats:[
    B('With two uncorrelated features, the bowl has a clear bottom. The more correlated they are, the more it stretches into a channel.',{run:all(slide('Correlation',.6,0,.05,.3),slide('Correlation',0,.99,.4,.95)),min:11}),
    B('The first remedy is ridge regularization: add a small positive number, lambda, to the diagonal of X transpose X before inverting. The bottom comes back.',{run:slide('Ridge',-3,-.4,.45,.95),min:9}),
    B('The other two: remove the redundant features, or reduce the dimension, for example with principal component analysis. The closed formula needs features that carry really distinct information.')
  ]});

V.section('Formula or descent?');
V.scene({id:'cost3',fig:'cost3',w:700,resH:3,
  beats:[
    B('Even when the formula works, computing it has a cost. With N data points and d features, forming X transpose X takes about N d squared operations, and inverting it about d cubed.'),
    B('Gradient descent costs only about N times d per iteration, with no inversion. In return, the step size must be tuned, and many iterations may be needed.',{run:slide('GD iterations',2,4,.3,.8,true),min:8}),
    B('But when the number of features grows, the d cubed term becomes prohibitive.',{run:slide('Features',2,5,.1,.9,true),min:8})
  ]});
V.scene({id:'which',fig:'cards',w:820,opts:{cols:2,head:'A rule of thumb',headOn:true,items:[{k:'Closed formula',h:'exact, but scales badly',d:'fewer than about a thousand features, well conditioned, data that fit in memory',c:C.blue},{k:'Gradient descent',h:'approximate, but it scales',d:'more than ten thousand features or a million data points, ill conditioned, data arriving in sequence',c:C.yellow}]},
  beats:[
    B('The rule of thumb: the closed formula when the features are moderate in number, the problem is well conditioned, and the data fit in memory. ^Iterative methods when features or data are very many, when the matrix is ill conditioned, or when an approximate but fast solution is enough. Libraries such as scikit-learn choose by themselves.',all(A('card',0,.5,.6),A('card',1,c0,.6)))
  ]});

V.section('Why squares, of all things?');
V.scene({id:'noise',fig:'formula',w:900,scale:1,opts:{head:'Maximum likelihood: which weights make the observed data most probable?',size:38,
    tex:R`⟦1|\Yy_i\;=\;\Wv^\top\Xv_i⟧⟦2|\;+\;\Eps_i⟧⟦3|\qquad\quad\Eps_i\sim\mathcal N(0,\Sg^2)⟧`,notes:['the response is the linear prediction…','…plus noise','Gaussian noise: bell-shaped, zero mean, independent from one data point to the next']},
  beats:[
    B('So far the squared error was a choice. But there is a deeper reason, which comes from probability. Change the question: which weights make the data we observed most probable? That is the maximum likelihood estimator.'),
    B('To answer, we must say how the data are generated. The standard assumption: the response is the linear prediction, ^plus noise. ^And the noise is Gaussian: bell-shaped, with zero mean, independent from one data point to the next.',all(A('piece',1,4.2,.6),A('note',0,4.2,.6),A('piece',2,c0,.6),A('note',1,c0,.6),A('piece',3,c1,.7),A('note',2,c1,.7)))
  ]});
build('mle','l03_mle',[
    B('So each data point has its own bell, centred on the line. The density at the height of the point says how likely it is: the farther from the line, the shorter the white bar.',play(0,43.9,.2,.8)),
    B('The noise terms are independent, so the densities multiply. That product is the likelihood of the line.',play(44,87.9,.02,.7)),
    B('A product of small numbers is awkward. Take the logarithm: it is increasing, so the maximum does not move. One piece collects the constants, and does not contain the weights.',play(88,131.9,.02,.6)),
    B('The other piece is what the logarithm leaves of the exponents: the squared errors, added up, with a minus sign.',play(132,175.9,.02,.6)),
    B('So to raise the likelihood, we must lower the sum of squares.',{run:play(176,230,.02,.8),min:8})
  ]);
V.scene({id:'lik',fig:'line',opts:{lik:true},resH:3.6,
  beats:[
    B('On the data of the opening: move the line, and the log-likelihood is highest exactly where the sum of squares is lowest. Whatever the width of the bell.',{run:all(dragHd(0,0,[[79.9,200],[79.9,300]],.1,.4),press('Go to',.5),slide('Noise',8,14,.6,.78),slide('Noise',14,5,.8,.97)),min:13})
  ]});
V.scene({id:'logsum',fig:'logsum',resH:6,
  beats:[
    B('The logarithm is not just a convenience. With many data points, the product of the densities becomes so small that a computer can no longer represent it. The sum of the logarithms stays an ordinary number.',{run:all(slide('Number of data',2.9,1,0,.12),slide('Number of data',1,3.17,.2,.95)),min:12})
  ]});
V.scene({id:'mleeq',fig:'formula',w:920,scale:1,opts:{head:'With Gaussian noise',size:32,
    tex:R`⟦1|\arg\max_{\Wv}\ \log p(\Yv\mid\Xm,\Wv)⟧⟦2|\;=\;\arg\min_{\Wv}\ \sum_{i=1}^{N}(\Yy_i-\Wv^\top\Xv_i)^2⟧`,notes:['squaring is what the Gaussian bell imposes']},
  beats:[
    B('To sum up: the weights that maximize the log-likelihood ^are the same that minimize the sum of squares. Linear regression with squared error is the maximum likelihood estimate when the noise is Gaussian.',all(A('piece',1,.6,.7),A('piece',2,c0,.7),tw(v=>V.api.note(v,0),0,1,.8,.9)))
  ]});
V.scene({id:'noise2loss',fig:'noise2loss',w:820,
  beats:[
    B('Change the assumption about the noise, and the loss changes. Laplace noise, more peaked and with heavier tails, leads to the absolute value: the mean absolute error of lesson two. Heavy tails in general motivate robust losses, which give less weight to outliers.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','The least squares line is <em>three things at once</em>.'],['mid','the minimum of a convex bowl'],['mid','the orthogonal projection of the outputs onto the feature space'],['mid','the most likely estimate, if the noise is Gaussian']]},
  beats:[
    B('If one thing from this lesson stays with you: the least squares line is three things at once. ^The minimum of a convex bowl. ^The orthogonal projection of the outputs onto the space of the features. ^And the most likely estimate, if the noise is Gaussian.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6),A('line',4,c2,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_pull',capH:50,resH:4.6,
  beats:[
    B('On the page, below this video: drag a single point, and feel how much it pulls the line. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),dragHd(0,0,[[487,90],[520,60]],.3,.95)),min:9})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 4'],['big','A more powerful model is not always less wrong.']]},
  beats:[
    B('A line, though, can only be a line. ^In the next lesson we give it a way to bend, and discover that a more powerful model is not always less wrong.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
