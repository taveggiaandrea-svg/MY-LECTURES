/* Lezione 2, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;
const cw4=w=>150+(w-1.9)*71.43,cw5=w=>150+(w-5)*27.27;      /* figura del costo: dal valore di w al viewBox, con 4 e con 5 dati */
const ce=e=>150+(e+3.6)/0.022;                               /* figura delle loss: dall'errore al viewBox */

V.lesson({n:2,title:'How do you find the bottom of a valley without seeing it?'});

V.section('Introduction');
V.titleScene(2,'How do you find the bottom of a valley without seeing it?','Cost functions, minima and convexity. And the idea almost all of modern machine learning rests on: going down by following the slope.','Lesson two. How do you find the bottom of a valley without seeing it?');
V.scene({id:'hook',fig:'cost',hide:['.tw'],resH:3.6,
  beats:[
    B('In lesson one we said that learning means adjusting the parameters of a model to minimize an objective function. Today we see what that function is, and how its minimum is found.'),
    B('Start from the poorest possible model: it always predicts the same number, w. And we have four observations: one, two, three and four.'),
    B('Move w. The pink segments are the errors, and the curve below is the sum of their squares. It is lowest at two point five: the mean of the data.',{run:dragHd(0,0,[[cw4(5.6),122],[cw4(1.2),122],[cw4(2.5),122]],.05,.8),min:10}),
    B('Now add a fifth observation: twenty. ^The minimum jumps to six, larger than four of the five observations. One anomalous point has dragged the model with it.',{run:all(press('Add',.08),dragPath(0,()=>[V.hd(0,0),[cw5(6),122]],.3,.6)),min:9}),
    B('As we will see, that depends on how we chose to count the errors.')
  ]});

V.section('The cost is a choice, not a given');
build('costbuild','cost',[
    B('We want a single number that says how good the predictions are. It is built in two moves. First, on each data point, the error: the right answer minus the prediction.',play(0,43.9,.3,.8)),
    B('Then a function, the loss, turns each error into a cost. Here, the square: being off by minus one or by plus one is equally bad.',play(44,87.9,.02,.6)),
    B('The costs of all the data points are added up.',play(88,131.9,.02,.8)),
    B('And divided by their number, so that twice the data does not mean twice the cost.',play(132,175.9,.02,.7)),
    B('The result depends on the parameters: one number for each possible choice. That is the cost function.',play(176,230,.02,.5))
  ]);
V.scene({id:'permean',fig:'permean',w:880,capH:52,
  beats:[
    B('Here is the same calculation for another model: a line through the origin, whose only parameter is the slope. On the left the errors. On the right the cost of each data point, and the dashed line is their mean.'),
    B('Change the slope, and the mean changes with it. That mean is the number to minimize.',{run:all(slide('Parameter',.4,1.4,.05,.5),slide('Parameter',1.4,.9,.6,.95)),min:9}),
    B('This scheme has a name: empirical risk minimization. We minimize the mean error on the data we have, in place of the mean error on all possible data, which cannot be computed.',capOn('<span><b>Empirical Risk Minimization</b> · minimize the mean error on the data we have</span>'))
  ]});
V.scene({id:'losses',fig:'losses',resH:5,
  beats:[
    B('What shape should the loss have? Two properties are often desirable. Symmetry around zero: positive and negative errors weigh the same.',{run:dragPath(0,[[ce(.5),170],[ce(2),170],[ce(-2),170]],.4,.95)}),
    B('And treating large and very large errors in a similar way, to limit the influence of outliers. These four losses differ exactly there: the more slowly a curve rises far from zero, the less an outlier can move the minimum.',{run:dragPath(0,[[ce(-2),170],[ce(4.6),170],[ce(-4.6),170],[ce(3),170]],.2,.95)}),
    B('Neither property is an obligation. In medicine, for example, losses are deliberately asymmetric, because the two kinds of mistake do not cost the same.')
  ]});
build('msemae','msemae',[
    B('The two most common choices are built in the same way, and differ in a single step. Take four data points: on three the model is off by one, on the fourth by fourteen.',play(0,43.9,.35,.8)),
    B('First choice: square the error. One stays one, but fourteen becomes one hundred and ninety-six.',play(44,87.9,.02,.5)),
    B('The mean is the [MSE|M S E], the mean squared error. Almost all of it comes from a single data point.',play(88,131.9,.02,.5)),
    B('Second choice: the absolute value. One stays one, and fourteen stays fourteen. ^The mean is the [MAE|M A E], the mean absolute error.',{run:all(play(132,175.9,.02,.3),play(176,230,.5,.75)),min:8})
  ]);
V.scene({id:'costmae',fig:'cost',opts:{mae:true,five:true},hide:['.tw'],resH:5.2,
  beats:[
    B('Back to our five observations, now with both cost curves. With the outlier, the minimum of the squares is at six. ^The minimum of the absolute values stays at three, in the middle of the data: the median.',{run:all(dragHd(0,0,[[cw5(6),122]],.12,.4),dragPath(0,()=>[V.hd(0,0),[cw5(3)+2,122]],.58,.85)),min:11}),
    B('So the [MAE|M A E] is more robust. But it has a flaw: it is not differentiable at zero. Squaring is useful when large errors really are unacceptable, and harmful when the outliers are only noise.')
  ]});

V.section('What are we looking for, exactly?');
V.scene({id:'locglob',fig:'locglob',resH:3.6,
  beats:[
    B('Before any algorithm, we must say what kind of point we want. A local minimum is lower than all the points close enough to it.'),
    B('Here the yellow point wins inside its neighbourhood. Widen the neighbourhood, and a lower point appears: the minimum was only local.',{run:slide('Width',.8,3,.3,.85),min:8}),
    B('A global minimum is lower than every other point, everywhere.',{run:all(slide('Width',3,.8,.02,.35),dragHd(0,0,[[126,160]],.4,.9)),min:7}),
    B('The distinction matters: an algorithm that only looks around itself can stop at a local minimum, without noticing that there is something better elsewhere.')
  ]});
V.scene({id:'minima3',fig:'minima3',w:760,init:hidePanels(0),
  beats:[
    B('Three cases to keep in mind. ^A single global minimum. ^Infinitely many global minima, all at the same height. ^And several local minima, of which only one is global.',all(tc(v=>V.panels()[0].style.opacity=v,0,1,c0,.6),tc(v=>V.panels()[1].style.opacity=v,0,1,c1,.6),tc(v=>V.panels()[2].style.opacity=v,0,1,c2,.6)))
  ]});
build('convex','convex',[
    B('There is a family of functions in which a local minimum that is not global cannot exist: convex functions. To define them, take two points, x and y, and a number alpha, between zero and one, that slides from one to the other.',play(0,43.9,.4,.9)),
    B('Above that intermediate point, look at the height of the graph.',play(44,87.9,.02,.7)),
    B('And at the height of the chord: the segment joining the two points of the graph.',play(88,131.9,.02,.7)),
    B('A function is convex if the graph never rises above the chord, for every pair of points and every alpha.',play(132,186,.02,.5))
  ]);
V.scene({id:'chord',fig:'chord',resH:3.6,init:()=>V.click('Convex'),
  beats:[
    B('Try it. In a convex function, wherever the two points go, the chord stays above the graph.',{run:all(dragHd(0,0,[[110,150],[210,150]],.1,.5),dragHd(0,1,[[540,150],[400,150]],.55,.95)),min:9}),
    B('In a non-convex one, it is enough to find a single pair of points for which the chord passes below.',press('Non-convex',.1))
  ]});
V.scene({id:'tangent',fig:'tangent',capH:50,
  beats:[
    B('There is a second reading, for smooth functions: the tangent line at any point lies entirely below the graph. So knowing the slope at one point tells us something about the whole function.',{run:dragHd(0,0,[[480,160],[90,160],[300,160]],.1,.95)}),
    B('The consequence is the one we wanted: for a convex function, every local minimum is also global.',capOn('<span>Convex function: every local minimum is also <em>global</em></span>'))
  ]});
V.scene({id:'convrules',fig:'cards',w:880,opts:{cols:4,head:'How to recognize a convex function',headOn:true,items:[{k:'Norms',h:'are convex',c:C.blue},{k:'Sums',h:'and positive multiples of convex functions',c:C.green},{k:'Maximum',h:'of two convex functions',c:C.yellow},{k:'Linear map',h:'a convex function of '+K(R`Ax+b`),c:C.pink}]},
  beats:[
    B('A few rules are often enough to recognize one. ^Norms are convex. ^Sums and positive multiples of convex functions are convex. ^So is the maximum of two. And so is a convex function applied to a linear transformation of its input.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6),tw(v=>V.api.card(v,3),0,1,.82,.9))),
    B('That is enough to show that mean squared error and mean absolute error, with a linear model, are convex.')
  ]});

V.section('Trying everything does not work');
V.scene({id:'gridpts',fig:'gridpts',w:760,init:hidePanels(1),
  beats:[
    B('How do we find the best parameters? The naive way is grid search: choose a list of values for each parameter, compute the cost for every combination, and keep the best.'),
    B('It is simple, it needs no assumption about the cost, and every evaluation is independent. ^But each extra parameter multiplies the number of points by ten.',all(tc(v=>V.panels()[1].style.opacity=v,0,1,c0,.7),tw(v=>V.panels()[2].style.opacity=v,0,1,.8,.95)))
  ]});
V.scene({id:'grid',fig:'grid',
  beats:[
    B('With ten values per parameter, d parameters need ten to the d evaluations. Each parameter adds a zero.',{run:slide('Number of parameters',3,12,.1,.95,true),min:10}),
    B('Modern models have from a hundred thousand to ten billion parameters. Grid search dies with the dimension. It survives only where the parameters are few, as in the choice of hyperparameters.')
  ]});

V.section('Going down by following the slope');
V.scene({id:'fog',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','First-order methods'],['big','You cannot see the valley.<br>But you can feel which way the ground goes down.']]},
  beats:[
    B('The alternative uses what grid search ignores: the local slope. Imagine being in the mountains, in the fog. ^You cannot see the valley, but under your feet you feel which way the ground goes down. You take a step that way, and repeat.',all(A('line',0,0,.6),A('line',1,c0,.9)))
  ]});
V.scene({id:'nudge1',fig:'nudge1',resH:6.4,
  beats:[
    B('Start with one parameter. Stand at a point of the cost curve, and shift w slightly. How much does the cost change?'),
    B('Make the shift smaller and smaller. The ratio between the change in the cost and the shift settles on a number: the slope of the tangent line.',{run:slide('Shift',.8,.02,.08,.9),min:9}),
    B('That number is the derivative. If it is negative, it pays to increase the parameter. If it is positive, to decrease it. Either way, we move against its sign.',{run:all(slide('Shift',.02,.4,0,.1),dragHd(0,0,[[450,170],[330,170]],.2,.9))})
  ]});
build('grad','grad',[
    B('With two parameters the cost is a surface, drawn here from above: each curve joins points with the same cost, like contour lines on a map. ^Shift only the first parameter. The change in the cost is the partial derivative with respect to w one.',play(0,43.9,.5,.9)),
    B('Shift only the second: another partial derivative.',{run:play(44,87.9,.02,.8),min:6}),
    B('Put the two numbers in a vector. That is the gradient: the arrow that points where the cost rises fastest.',play(88,142,.02,.6))
  ]);
V.scene({id:'gradparts',fig:'gradparts',resH:5.2,
  beats:[
    B('Move the point: the two sensitivities change, and the gradient with them. It is always perpendicular to the contour line, and it points outwards, where the cost grows.',{run:dragHd(0,0,[[450,300],[210,290],[150,120],[390,110]],.03,.97),min:12}),
    B('With a million parameters, the gradient has a million components. The idea does not change: one partial derivative for each parameter.')
  ]});
V.scene({id:'descdir',fig:'descdir',resH:5.2,
  beats:[
    B('The gradient points uphill. To go down, we do not need to go exactly the opposite way: any direction at more than ninety degrees from the gradient will do, as long as the step is small enough.',{run:dragHd(0,0,[[300,292],[220,180],[330,85],[425,170]],.1,.95)}),
    B('The steepest of them is the opposite of the gradient. Minus the gradient is always a descent direction, except where the gradient is zero.',{run:dragHd(0,0,[[410,260],[300,292],[253,270]],.05,.6)})
  ]});
V.scene({id:'steplen',fig:'steplen',w:780,
  beats:[
    B('One thing is not guaranteed: that a step of any length goes down. The slope describes the surface only near the point where it was measured.'),
    B('Short steps go down. Beyond a certain length, you jump over the valley and climb up the other side.',{run:all(slide('Step length',.1,.8,.05,.7),slide('Step length',.8,.3,.78,.98)),min:11})
  ]});

V.section('Gradient descent');
build('gdbuild','gd',[
    B('Put the pieces together. We are at a point of the map, with the parameters we have after t steps.',play(0,43.9,.2,.8)),
    B('We compute the gradient there: it says which way the cost rises.',play(44,87.9,.02,.7)),
    B('The minus sign turns the arrow around.',{run:play(88,131.9,.02,.8),min:5}),
    B('A step that long would take us to the other side of the valley. So we shorten it, multiplying by the step size, eta, also called the learning rate.',play(132,175.9,.02,.6)),
    B('And we arrive at the new point. That is one step of gradient descent. From there, we start again.',play(176,230,.02,.5))
  ]);
V.scene({id:'gdsteps',fig:'gdsteps',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('Nine steps, one after the other: gradient, opposite direction, shortened, move.',{run:play(0,168,.02,.98,true),min:16}),
    B('There are three choices to make: where to start, how long to make the step, and when to stop.')
  ]});
V.scene({id:'stat3',fig:'stat3',w:760,init:hidePanels(0),
  beats:[
    B('The algorithm stops by itself where the gradient is zero, because there the step has length zero. Such a point is called stationary. ^Every local minimum is one. ^But so is a maximum. ^And so is a saddle, where the function rises in one direction and falls in the other.',all(tc(v=>V.panels()[0].style.opacity=v,0,1,c0,.6),tc(v=>V.panels()[1].style.opacity=v,0,1,c1,.6),tc(v=>V.panels()[2].style.opacity=v,0,1,c2,.6)))
  ]});
V.scene({id:'init',fig:'init',resH:5,
  beats:[
    B('Here convexity pays off. If the cost is convex, a point with zero gradient is always a global minimum. ^If it is not, where we arrive depends on where we start.',{run:dragHd(0,0,[[150,160],[355,160],[90,160]],.45,.98),min:12}),
    B('In practice we stop when the gradient is small, after a maximum number of passes over the data, or when the performance on the validation set stops improving.')
  ]});

V.section('How long should the step be?');
V.scene({id:'gd1',fig:'gd1',resH:5,capH:50,
  beats:[
    B('Take the constant model again. There, each step multiplies the distance from the mean by one minus eta.',capOn('<span>'+K(R`\Ws_{t+1}-\bar{\Yy}\;=\;(1-\Et)\,(\Ws_t-\bar{\Yy})`)+'</span>')),
    B('With a small step we approach slowly, always from the same side.',{run:slide('Step size',.3,.1,.1,.8),min:6}),
    B('With eta equal to one, the factor is zero, and we land on the mean in a single step. ^Between one and two we jump over the minimum, but still get closer.',{run:all(slide('Step size',.1,1,.02,.3),slide('Step size',1,1.7,.55,.9)),min:11}),
    B('Beyond two, every step takes us further away.',{run:slide('Step size',1.7,2.2,.1,.8),min:6}),
    B('Too large and it diverges, too small and it crawls. The step size is one of the most influential hyperparameters of all.',slide('Step size',2.2,.6,.1,.7))
  ]});
V.scene({id:'sched',fig:'sched',
  beats:[
    B('The step can be kept constant. Or it can shrink as we go: divided by the number of steps taken, or more gently by its square root. Or step decay: constant for a while, then multiplied by a fixed factor.'),
    B('In practice we often pick the largest step that does not diverge, and reduce it gradually. And there are optimizers, such as Adam, that adapt a different step for each parameter.')
  ]});

V.section('When the valley is narrow');
V.scene({id:'gd2',fig:'gd2',w:1000,css:V.SIDECSS,resH:5,init:side,
  beats:[
    B('With several parameters a new problem appears: a step that is good in one direction can be terrible in another. On this first cost the contour lines are almost round, and a step of [0.105|zero point one zero five] works well.'),
    B('Now make the cost ten times steeper along w one. ^The valley becomes narrow, with almost vertical walls. The same step is too large: the path bounces between the walls and moves away.',pressC(1,c0)),
    B('Reduce the step to [0.055|zero point zero five five], and it converges. But along the flat direction, progress is slow.',press(2,.12))
  ]});
build('factor','factor',[
    B('To see why, look at one direction at a time. Along a direction, each step covers a fixed fraction of the distance from the minimum: the step size, times the curvature there.',{run:all(play(0,43.9,.15,.4),play(44,87.9,.5,.85))}),
    B('So at every step the distance is multiplied by the same factor: one minus eta times lambda.',{run:all(play(88,131.9,.02,.4),play(132,186,.5,.9)),min:8})
  ]);
V.scene({id:'percoord',fig:'percoord',resH:6.6,capH:50,
  beats:[
    B('Here are the two directions of the narrow valley. A cautious step works for the steep one, and makes the flat one very slow.'),
    B('A step that makes good progress in the flat direction makes the steep one bounce, and then diverge.',{run:slide('Step size',.055,.12,.1,.9,true),min:9}),
    B('So the largest safe step is dictated by the largest curvature. And the ratio between the largest curvature and the smallest is called the condition number: the larger it is, the more elongated the valley.',all(slide('Step size',.12,.055,.02,.3,true),capOn('<span>step size '+K(R`\Et<2/\lambda_{\max}`)+' &nbsp;·&nbsp; condition number '+K(R`\kappa=\lambda_{\max}/\lambda_{\min}`)+'</span>')))
  ]});
V.scene({id:'normfeat',fig:'normfeat',w:780,init:hidePanels(1),
  beats:[
    B('The practical message: normalize the input features. Features on very different scales produce exactly these long, narrow valleys. ^Brought to the same scale, the contour lines are almost circular, and twenty-five steps are enough.',tc(v=>V.panels()[1].style.opacity=v,0,1,c0,.8))
  ]});
build('mom','mom',[
    B('A second help is momentum. We begin with the usual step.',{run:play(0,43.9,.3,.9),min:6}),
    B('Then we add a push: a fraction beta of the movement we were already making, like a ball that gathers speed as it rolls.',play(44,87.9,.02,.6)),
    B('If the steps keep going the same way, the pushes add up. If they bounce back and forth, they cancel.',play(88,142,.02,.5))
  ]);
V.scene({id:'gd2mom',fig:'gd2',opts:{mom:true,preset:2},w:1000,css:V.SIDECSS,resH:5,init:side,
  beats:[
    B('In the narrow valley, with the same cautious step, raise beta. The steps along the flat direction add up, and we reach the bottom much sooner.',{run:slide('Momentum',0,.7,.15,.9,true),min:10})
  ]});

V.section('What if the data are millions?');
build('sgdbuild','sgd',[
    B('So far we ignored what the gradient costs. The cost is a mean over the data, and so is its gradient: each example pushes the parameters its own way, and the gradient is the mean of all the pushes.',play(0,43.9,.2,.7)),
    B('With millions of data points, that is millions of arrows at every step. Stochastic gradient descent computes just one.',play(44,87.9,.4,.9)),
    B('The example is drawn at random at each step. A single arrow may point the wrong way. But on average, they point like the true one.',play(88,131.9,.02,.6)),
    B('The step is the same as before. We give up certain descent, in exchange for steps that cost N times less.',play(132,186,.02,.5))
  ]);
V.scene({id:'sgd',fig:'sgd',w:1000,css:V.SIDECSS,resH:5,init:side,
  beats:[
    B('The usual compromise is the mini-batch: average the gradients over a small random group of examples. With a batch of one, the path is very noisy, and very cheap.',press('Run again',.5)),
    B('With eight examples, it is smoother.',{run:press('Batch 8',.05),min:6}),
    B('With all sixty-four, it is the full gradient: smooth, and expensive.',{run:press('Batch 64',.05),min:7}),
    B('The noise is not only a price. It can help to escape saddle points, and it tends to favour minima that generalize better: an implicit regularization. And one practical tip: shuffle the dataset and go through it, instead of drawing with replacement.')
  ]});

V.section('When the slope does not exist');
V.scene({id:'hinge',fig:'hinge',
  beats:[
    B('Not every objective is differentiable everywhere. The absolute value has a corner at zero. The hinge loss, which we will meet with support vector machines, has one where the sloping line meets zero. At a corner there is no single slope, and no gradient.')
  ]});
V.scene({id:'subg',fig:'subg',resH:3.6,
  beats:[
    B('For convex functions there is a remedy. A smooth convex function lies above its tangents. At a corner the tangent is not unique, but many lines pass through that point and stay below the graph.',{run:all(slide('Slope',.4,-.8,.35,.6),slide('Slope',-.8,.9,.68,.95))}),
    B('The slope of each one is a subgradient. At the corner, every slope between minus one and one will do. ^Away from it, only one.',{run:all(slide('Slope',.9,1.6,.05,.25),slide('Slope',1.6,.5,.3,.5),dragHd(0,0,[[450,160]],.62,.92)),min:11}),
    B('The algorithm stays the same, with any subgradient in place of the gradient. It works, but converges more slowly. Where the function is smooth, gradient methods remain preferable.')
  ]});

V.section('When not all points are allowed');
V.scene({id:'csets',fig:'csets',w:820,init:hidePanels(0),
  beats:[
    B('Sometimes the parameters cannot be wherever they like. ^They may have to be non-negative. ^Or have a limited length. ^Or add up to one, when they represent probabilities: the simplex. Or lie between a minimum and a maximum.',all(tc(v=>V.panels()[0].style.opacity=v,0,1,c0,.6),tc(v=>V.panels()[1].style.opacity=v,0,1,c1,.6),tc(v=>V.panels()[2].style.opacity=v,0,1,c2,.6),tw(v=>V.panels()[3].style.opacity=v,0,1,.84,.93))),
    B('A descent step can leave the feasible set. There are two ways to deal with that.')
  ]});
V.scene({id:'proj',fig:'proj',w:1000,css:V.SIDECSS,resH:6,init:side,
  beats:[
    B('The first is to project: replace the point with the nearest point of the set. Inside the set, the projection does not move it. Outside, it brings it back to the border.',{run:dragHd(0,0,[[330,200],[470,340],[120,110]],.2,.97)}),
    B('The same works for a box, and for non-negative parameters. The set must be convex, so that the nearest point exists and is unique.',all(press(1,.1),press(2,.5)))
  ]});
V.scene({id:'pgd',fig:'pgd',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('Projected gradient descent alternates two moves: an ordinary descent step, which may leave the set, and the projection, which brings it back. Here the minimum of the cost lies outside the disc.',{run:play(0,10,.1,.98,true),min:14}),
    B('Every point we visit is feasible. It is practical only when projecting is cheap.')
  ]});
build('pen','pen',[
    B('The second way is to charge for leaving. The parameter must stay between minus one and one, but the cost has its minimum at three.',play(0,43.9,.3,.8)),
    B('We add a penalty: zero inside the interval and, outside, the squared distance from the border.',play(44,87.9,.02,.6)),
    B('How much leaving weighs is decided by the severity, rho. As it rises, the minimum of the sum comes down from three towards one.',{run:play(88,131.9,.02,.95),min:9}),
    B('Then we minimize the sum, with no constraints left.',{run:play(132,186,.02,.5),min:6})
  ]);
V.scene({id:'penalty',fig:'penalty',resH:5,
  beats:[
    B('The higher the severity, the smaller the violation. This is convenient when projecting is expensive, or when small violations are acceptable in exchange for a lower cost.',{run:slide('Severity',-1,2.5,.05,.9),min:10})
  ]});

V.section('And outside convexity?');
V.scene({id:'landscape',fig:'landscape',
  beats:[
    B('All the guarantees of this lesson hold for convex functions. The objectives of neural networks are not convex: their landscapes are an expanse of peaks and dips.'),
    B('There can be many local minima and saddle points, different starting points lead to different solutions, and finding the global minimum is in general intractable. The same descent methods are used anyway: without guarantees, but with excellent results in practice.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','Learning is going down along the <em>opposite of the gradient</em>.'],['p','How long to make the step decides whether we get there.']]},
  beats:[
    B('If one thing from this lesson stays with you: once model and cost are fixed, learning is going down along the opposite of the gradient. ^And how long to make the step is the choice that decides whether we get there.',all(A('line',0,0,.6),A('line',1,1.6,.8),A('line',2,c0,.8)))
  ]});
V.scene({id:'yourturn',fig:'lab_blind',capH:50,
  beats:[
    B('On the page, below this video, it is your turn: go down a hidden valley blindfolded, choosing the step size yourself. Then try the exercises and the quiz.',all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),press('Take a step',.35),press('Take a step',.6),press('Take a step',.85)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 3'],['big','For a line, the minimum can be written with a formula.']]},
  beats:[
    B('In the next lesson we apply all this to the most important model of the course: the line. ^And we will discover that there, the minimum can be written with a formula, without taking a single step.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
