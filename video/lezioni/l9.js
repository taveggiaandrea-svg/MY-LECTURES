/* Lezione 9, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};

V.lesson({n:9,title:'How do you separate what a line cannot separate?'});

V.section('Introduction');
V.titleScene(9,'How do you separate what a line cannot separate?','The dual form and kernels: getting curved boundaries by working in spaces with very many dimensions, without ever computing their coordinates.','Lesson nine. How do you separate what a line cannot separate?');
V.scene({id:'hook',fig:'ring',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('One class is at the centre, the other all around it. No line separates them, and no soft margin can fix that.'),
    B('But add a third feature, computed from the first two: the squared distance from the centre. Each point rises to that height. The central points stay low, the outer ones rise: in three dimensions, a plane separates them.',{run:play(0,100,.2,.92),min:12}),
    B('It is the idea of the basis functions of lesson four. A feature map, phi, turns each input into a vector with more coordinates, and the model stays linear in that new space. A flat boundary up there is a curved boundary in the starting space.')
  ]});
V.scene({id:'kdim',fig:'kdim',resH:3.4,
  beats:[
    B('Usually we do not know in advance which feature is needed, so we add them all: the squares, the pairwise products, the cubes, and so on. And their number explodes. Computing and storing millions of coordinates for each data point is too expensive. In this lesson we get the same result without ever building them.',all(slide('Maximum degree',2,6,.28,.52,true),slide('Starting features',10,100,.58,.86)))
  ]});

V.section('The SVM seen from the data');
V.scene({id:'dual',fig:'formula',w:940,scale:1,opts:{head:'The dual of the soft-margin SVM',size:25,list:true,
    tex:R`\begin{gathered}⟦0|\max_{\boldsymbol{\Al}}\ \ \sum_{i=1}^{N}\Al_i\;-\;\frac{1}{2\Rl N^2}\sum_{i=1}^{N}\sum_{j=1}^{N}\Al_i\Al_j\,\Yy_i\Yy_j\,\boxed{\Xv_i^\top\Xv_j}⟧\\[1em]⟦1|\text{with}\quad\boxed{0\le\Al_i\le\frac{1}{\Rl N}}\,,\qquad\sum_{i=1}^{N}\Al_i\Yy_i=0⟧\end{gathered}`,
    notes:['each coefficient '+K(R`\Al_i`)+' lies between zero and a ceiling','the data enter only through the dot product between two points']},
  beats:[
    B('The problem of lesson eight looks for a weight vector, with one coordinate per feature. With a huge feature map, the unknowns become millions. But there is an equivalent formulation, called the dual, which looks for a number, alpha, for each data point: as many unknowns as there are data points, not as there are features.',all(tw(v=>V.api.piece(v,0),0,1,.62,.7),tw(v=>V.api.piece(v,1),0,1,.62,.7))),
    B('We do not derive it. Here it is, only to see what it looks like. Look at two things. ^Each coefficient lies between zero and a ceiling. ^And the data enter only in the last factor: the dot product between two points. We will come back to this.',all(A('note',0,c0,.7),A('note',1,c1,.7)))
  ]});
V.scene({id:'wdual',fig:'formula',w:900,scale:1,opts:{head:'From the coefficients back to the weights',size:38,list:true,
    tex:R`⟦1|\Wv^*\;=\;\frac{1}{\Rl N}\sum_{i=1}^{N}\Al_i^*\,\Yy_i\,\Xv_i⟧`,notes:['the coefficient says how much its data point weighs in the solution','many coefficients are exactly zero: the others are the support vectors']},
  beats:[
    B('Once the coefficients are found, the weights are rebuilt by adding up the data, each multiplied by its coefficient and by its label. So the coefficient says how much its data point weighs in the solution. ^And many coefficients are exactly zero: the data points with a positive coefficient are precisely the support vectors of lesson eight.',all(A('piece',1,.5,.8),A('note',0,6.2,.7),A('note',1,c0,.7)))
  ]});
V.scene({id:'svtypes',fig:'svtypes',resH:3.6,
  beats:[
    B('Here each point is marked according to its coefficient. No ring: coefficient zero, the point does not count. Yellow ring: on the edge of the street. Pink ring: inside the street, or on the wrong side, with the coefficient at the ceiling. The ceiling is there precisely to prevent a single outlier from weighing as much as it likes.',all(slide(0,-1.5,-.3,.5,.72),slide(0,-.3,-2.6,.78,.97)))
  ]});

V.section('The same happens with ridge');
V.scene({id:'ridgedual',fig:'formula',w:940,scale:1,opts:{head:'Ridge regression, written in two ways',size:27,
    tex:R`\begin{gathered}\Wv^*\;=\;⟦1|(\Xm^\top\Xm+\Rl N I_d)^{-1}\,\Xm^\top\Yv⟧⟦2|\;=\;\Xm^\top\underbrace{(\Xm\Xm^\top+\Rl N I_N)^{-1}\,\Yv}_{\boldsymbol{\Al}^*}⟧\\[1em]⟦3|\Wv^*\;=\;\Xm^\top\boldsymbol{\Al}^*\;=\;\sum_{i=1}^{N}\Al_i^*\,\Xv_i⟧\end{gathered}`,
    notes:['the formula of lesson 6: a matrix as large as the number of features','the same weights, with a matrix as large as the number of data points','again a sum of the data, each with its own coefficient']},
  beats:[
    B('The dual form is not a peculiarity of SVMs. Take the ridge regression of lesson six. Its solution can be written in two equivalent ways. ^The first is that of lesson six. ^In the second, the weights are the data matrix, transposed, times a vector with one number per data point.',all(A('piece',1,c0,.7),A('note',0,c0,.7),A('piece',2,c1,.8),A('note',1,c1,.7))),
    B('Written out: again a sum of the data, each with its own coefficient. As in the SVM.',{run:all(A('piece',3,.3,.8),A('note',2,.3,.7)),min:7})
  ]});
V.scene(Object.assign({id:'span',fig:'span',resH:7},SIDE,{
  beats:[
    B('Why are the weights a combination of the data? Take a single data point with two features. The prediction depends only on the part of the weights that points in the direction of the data point. Any perpendicular component does not change the prediction, but lengthens the weight vector, and makes it pay more penalty. So it never pays.',slide('Direction',35,125,.55,.92)),
    B('With many data points the same holds: the solution lies among the combinations of the data. The representer theorem says that this is true for any problem of the form: mean loss, plus a penalty on the squared length of the weights. Whatever the loss.',slide('Strength',.5,2.4,.15,.6))
  ]}));
V.scene({id:'dualcost',fig:'dualcost',resH:3.4,
  beats:[
    B('The two formulas cost differently. The first inverts a matrix as large as the number of features. The second, one as large as the number of data points. With few features and many data points, the form in the weights is cheaper.',slide('Number of data',3,6,.6,.92,true)),
    B('With very many features and few data points, the one in the data is cheaper: its cost hardly depends on the number of features. And that is exactly the situation a feature map puts us in.',all(slide('Number of data',6,2,.05,.3,true),slide('Number of features',2,7,.35,.75,true)))
  ]});

V.section('The kernel trick');
build('dots','l9_dots',[
    B('One obstacle remains: to use the dual, it still seems necessary to build the features of each data point. Follow what is really needed for a prediction on a new point. With the weights, as always: weights times features.',play(0,43.9,.5,.9)),
    B('But the weights are a sum of the data, each with its coefficient.',{run:play(44,87.9,.02,.8),min:6}),
    B('So the weights need not be computed at all: bring the new point inside the sum. What is left, for each data point, is its dot product with the new point.',play(88,131.9,.02,.7)),
    B('With a feature map, we would need dot products between vectors with millions of coordinates. A kernel function computes them directly from the original points. For example, the square of the dot product: it is another model, in a larger space.',play(132,186,.3,.75))
  ]);
V.scene({id:'kdef',fig:'formula',w:960,scale:1,opts:{head:'A kernel function',size:30,
    tex:R`\begin{gathered}⟦1|\Ka(\Xv,\Xv')\;=\;\Ph(\Xv)^\top\Ph(\Xv')⟧\\[1.3em]⟦2|\Ka(\Xv,\Xv')=(\Xv^\top\Xv')^2⟧\\[.9em]⟦3|\Ph(\Xv)=\big[\Xs_1^2,\ \Xs_2^2,\ \Xs_3^2,\ \sqrt2\,\Xs_1\Xs_2,\ \sqrt2\,\Xs_1\Xs_3,\ \sqrt2\,\Xs_2\Xs_3\big]⟧\end{gathered}`,
    notes:['the dot product between the features, without going through the features','three features: the square of the dot product','…is the dot product of two vectors with six coordinates']},
  beats:[
    B('A kernel function is a function of two points that returns that number directly: the dot product between their features, without going through the features.',all(A('piece',1,.4,.8),A('note',0,2.4,.7))),
    B('That such a shortcut exists is not obvious. An example: with three features, take the square of the dot product. ^Expanding the square, it turns out to be the dot product of two vectors with six coordinates: the squares, and the pairwise products.',all(A('piece',2,2.6,.7),A('note',1,2.6,.7),A('piece',3,c0,.8),A('note',2,c0,.7)))
  ]});
V.scene({id:'ktrick',fig:'ktrick',w:900,
  beats:[
    B('Two routes to the same number. On the left, build the six features of each vector, and take their dot product. On the right, a dot product with three terms, and a square. ^Change the vectors: the two numbers always coincide.',{run:all(pressC('New vectors',c0),press('New vectors',.9)),min:12}),
    B('As degree and features grow, the long way explodes, while the shortcut stays a dot product and a power. We work in a huge space, paying the price of the small one.',press('New vectors',.5))
  ]});

V.section('Three kernels to know');
V.scene({id:'kernels',fig:'cards',w:920,opts:{cols:3,head:'Three kernels to know',headOn:true,items:[{k:'Linear',h:K(R`\Ka(\Xv,\Xv')=\Xv^\top\Xv'`),d:'the usual dot product: no transformation',c:C.blue},{k:'Polynomial',h:K(R`\Ka(\Xv,\Xv')=(\Xv^\top\Xv')^p`),d:'all the products of degree p between the features',c:C.yellow},{k:'RBF, or Gaussian',h:K(R`\Ka(\Xv,\Xv')=e^{-\Gk\lVert\Xv-\Xv'\rVert^2}`),d:'how similar two points are',c:C.orange}]},
  beats:[
    B('Three kernels to know. ^The linear kernel is the usual dot product: no transformation. ^The polynomial kernel raises it to a power, and corresponds to all the products of that degree between the features. ^The third is the most used: the RBF, or Gaussian, kernel. It comes from a different idea: measuring directly how similar two points are.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});
build('rbf','l9_rbf',[
    B('Start from the squared distance between the two points.',{run:play(0,43.9,.05,.9),min:6}),
    B('But that is large for distant points, and a similarity needs the opposite. A minus sign reverses the order, and the parameter gamma decides how much the distance weighs.',play(44,87.9,.25,.8)),
    B('Then the exponential brings everything between zero and one: one for two equal points, falling towards zero as they move apart.',play(88,131.9,.02,.7)),
    B('It is a bell around each point. With a large gamma the bell is narrow: only very close points are similar. With a small gamma it is wide.',play(132,186,.02,.8))
  ]);
V.scene({id:'gram',fig:'gram',w:880,resH:3.4,
  beats:[
    B('Compute the kernel for every pair of data points, and write the results in a table: the kernel matrix. It is the only thing the algorithm sees of the data. The lighter a cell, the more similar the two points. With a large gamma, each point resembles only itself. With a small gamma, everyone resembles everyone.',all(slide(0,0,1.4,.52,.7),slide(0,1.4,-1.4,.78,.97)))
  ]});
build('score','l9_score',[
    B('Replace the dot product with a kernel inside the dual SVM, and you get the kernel SVM. To classify a new point, the weights are no longer needed: the support vectors are enough. The kernel says how similar the new point is to each of them.',play(0,43.9,.55,.92)),
    B('Each support vector pulls the new point towards its own class: the label gives the vote its sign.',{run:play(44,87.9,.02,.8),min:7}),
    B('Each vote is multiplied by the coefficient of its data point, the one found by solving the dual.',{run:play(88,131.9,.02,.8),min:7}),
    B('The votes are added up, together with the intercept.',{run:play(132,175.9,.02,.8),min:6}),
    B('That is the score of the new point. Here it is positive, so the predicted class is plus one: the nearest support vector won, even though it weighed less.',play(176,230,.02,.5))
  ]);
V.scene({id:'ktrio',fig:'ktrio',w:860,
  beats:[
    B('The same data, the same algorithm, three kernels. With the linear kernel the boundary is a line, and cannot work. With the other two, it becomes a closed curve.',{min:9})
  ]});
V.scene({id:'rbfsvm',fig:'rbfsvm',resH:3.6,
  beats:[
    B('With the RBF kernel, each support vector votes for its class in its surroundings, and gamma decides how wide the surroundings are. With a large gamma, the boundary becomes jagged around the individual data points: overfitting. With a small gamma, it becomes almost a line: underfitting. Gamma and lambda are two hyperparameters, chosen together with cross-validation.',all(slide('Kernel parameter',0,1.9,.3,.5),slide('Kernel parameter',1.9,-1.4,.58,.8)))
  ]});
V.scene({id:'kridge',fig:'kridge',capH:54,resH:3.4,
  beats:[
    B('The same swap works for regression. In the dual formula of ridge, the dot products give way to the kernel matrix. With the RBF kernel, the prediction is a sum of bells centred on the data, each as high as its coefficient.',all(capOn('<span><b>Kernel ridge</b> · '+K(R`\Yh(\Xs)=\sum_{i=1}^{N}\Al_i^*\,\Ka(\Xs_i,\Xs)`)+'</span>'),slide(0,0,1.2,.55,.75),slide(0,1.2,-.6,.8,.97)))
  ]});

V.section('Not every function is a kernel');
V.scene({id:'mercer',fig:'mercer',w:860,capH:54,
  beats:[
    B('New kernels can be built from known ones: sums and products of kernels are kernels. But not any function of two points will do: there must exist a feature map of which it is the dot product. The Mercer conditions let us check without finding the map. The function must be symmetric. And for any set of points, and any choice of a number for each point, this sum must never be negative.',capOn('<span>'+K(R`\sum_{i=1}^{N}\sum_{j=1}^{N}c_i\,c_j\,\Ka(\Xv_i,\Xv_j)\ \ge\ 0`)+' &nbsp;·&nbsp; for any points and any numbers '+K('c_i')+'</span>')),
    B('The reason is geometric: if the kernel really is a dot product, that sum is the squared length of a vector, and a squared length cannot be negative. Here, three candidates, tried on random points and numbers. ^One negative value is enough to rule a candidate out.',all(pressC('New points',c0),press('New points',.92)))
  ]});
V.scene({id:'recap',fig:'cards',w:940,opts:{cols:5,late:true,head:'Lessons 5 to 9',headOn:true,items:[{k:'Lesson 5',h:'Validation',d:'the error on data set aside estimates the true error',c:C.blue},{k:'Lesson 6',h:'Ridge and lasso',d:'a penalty on the weights shrinks them, or zeroes them',c:C.teal},{k:'Lesson 7',h:'Logistic regression',d:'a linear score, through the sigmoid, is a probability',c:C.yellow},{k:'Lesson 8',h:'SVM',d:'the boundary with the widest street',c:C.orange},{k:'Lesson 9',h:'Kernels',d:'a dot product in a large space, computed in the small one',c:C.pink}]},
  beats:[
    B('Lessons five to nine, in five lines. ^The error on data set aside estimates the true error. ^A penalty on the weights shrinks them, or sets them to zero. ^A linear score, through the sigmoid, gives a probability. ^An SVM looks for the widest street. And a kernel is a dot product in a large space, computed in the small one.',all(tt(v=>[0,1,2,3,4].forEach(i=>V.api.card(v,i)),0,1,.2,.9),tc(v=>V.api.detail(v,0),0,1,c0,.6),tc(v=>V.api.detail(v,1),0,1,c1,.6),tc(v=>V.api.detail(v,2),0,1,c2,.6),tc(v=>V.api.detail(v,3),0,1,c3,.6),tw(v=>V.api.detail(v,4),0,1,.8,.87)))
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','Many linear models need only <em>dot products between the data</em>.'],['mid','replace the dot product with a <span class="or">kernel</span>'],['mid','and the boundary curves, without ever building the new features']]},
  beats:[
    B('If one thing from this lesson stays with you: many linear models can be rewritten using only dot products between the data. ^Replace the dot product with a kernel, ^and you get curved boundaries, without ever building the new features.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene(Object.assign({id:'yourturn',fig:'lab_kernel',capH:50,resH:6},SIDE,{
  beats:[
    B('On the page, below this video: three datasets, three kernels. Choose for each the simplest kernel that is enough. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),press('RBF',.35),press('Polynomial',.7)),min:10})
  ]}));
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 10'],['big','A completely different family: decision trees.']]},
  beats:[
    B('This lesson closes the block on linear models and their extensions. ^The course continues with a completely different family: decision trees, which split the data with a series of questions, and entropy, which is used to choose which questions to ask.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
