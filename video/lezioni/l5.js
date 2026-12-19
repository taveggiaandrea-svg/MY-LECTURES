/* Lezione 5, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};

V.lesson({n:5,title:'How do you choose a model without cheating?'});

V.section('Introduction');
V.titleScene(5,'How do you choose a model without cheating?','Hold-out and cross-validation: how to estimate the error on new data with a single sample, and how far to trust that estimate.','Lesson five. How do you choose a model without cheating?');
V.scene({id:'hook',fig:'trainonly',resH:3.4,
  beats:[
    B('In lesson four, the error on new data had the shape of a U. But to draw that U we used the true function, and hundreds of simulated datasets. In reality there is only one sample.'),
    B('Here are thirty points, and a polynomial fitted by least squares. The only number we can compute is the error on the points themselves. Raise the degree: it goes down, every time.',{run:slide('Degree',3,10,.35,.95,true),min:11}),
    B('If that were the criterion, the most complex model would always win. Choosing the degree is an example of model selection: deciding between classes of models, or between the values of a hyperparameter, a knob that the training algorithm does not adjust by itself.',slide('Degree',10,3,.1,.5,true))
  ]});

V.section('The number we would like and the one we have');
V.scene({id:'risks',fig:'formula',w:900,scale:1,opts:{head:'Two means of the same loss',size:34,
    tex:R`\begin{gathered}⟦1|\cL_{\mathcal D}(\Ff)\;=\;\mathbb E_{(\Xs,\Yy)\sim\mathcal D}\big[\cl(\Yy,\Ff(\Xs))\big]⟧\\[1em]⟦2|\cL_S(\Ff)\;=\;\frac{1}{|S|}\sum_{(\Xs,\Yy)\in S}\cl(\Yy,\Ff(\Xs))⟧\end{gathered}`,
    notes:['the <b>true risk</b>: over everything the source can produce. It cannot be computed','the <b>empirical risk</b>: over a finite set of points']},
  beats:[
    B('We have a sample, S: pairs of input and output, drawn independently from a source we do not know. What we care about is how wrong the model will be on a new point from the same source. ^That is the true risk: the mean loss over all the points the source can produce. But the source is unknown, so this number cannot be computed.',all(A('piece',1,c0,.7),A('note',0,c0,.7))),
    B('The number we have is the same mean, over a finite set of points: the empirical risk. By the law of large numbers, it approaches the true risk when the points are many. But there is a hidden condition.',all(A('piece',2,.3,.7),A('note',1,.3,.7)))
  ]});
V.scene({id:'gap',fig:'gap',resH:3.4,
  beats:[
    B('If we evaluate the model on the same data we built it with, those data are used twice: once to choose the curve, and once to judge it. It is like marking a test when you already know the answers.'),
    B('For each degree, the grey bar is the training error, and the red bar the true error. The distance between them is the optimism of the training error.'),
    B('A model must be evaluated on data it has not seen during training. The rest of the lesson is a way of getting hold of those data.')
  ]});

V.section('Setting data aside');
V.scene({id:'holdsel',fig:'holdsel',w:880,resH:3.4,init:hidePanels(1),
  beats:[
    B('The simplest method is called hold-out. Divide the sample into two parts that do not overlap: a training set, to fit the model, and a test set, also called validation set, to evaluate it. Here, twenty-four points for training, and six set aside, in orange.'),
    B('To choose between models: train them all on the training set, compute the error of each on the test set, and keep the lowest. That is the highlighted bar.',pop(1,.2,.7)),
    B('But shuffle the split, ^and the chosen degree changes. ^With only six points, the verdict depends a lot on which points ended up in the test set.',{run:all(pressC('Shuffle',c0),pressC('Shuffle',c1),press('Shuffle',.72),press('Shuffle',.9)),min:10})
  ]});
V.scene({id:'splitprice',fig:'splitprice',resH:3.4,
  beats:[
    B('The price of splitting goes in two opposite directions. If the test set is too small, the estimate of the error oscillates a lot: the orange band is wide. If it is too large, few data are left for training, and the model really gets worse: the red line rises.'),
    B('The usual proportions are eighty-twenty, or seventy-thirty. With very large datasets, a smaller percentage is enough. And once the model is chosen, it can be retrained on all the data: it improves, but then no data are left to estimate its error.')
  ]});

V.section('How far can we trust the test error?');
build('band','l05_band',[
    B('The test error is a mean over a few points drawn at random. Another test set would have given a slightly different number. How far can it be from the true risk? Take a classifier that is really wrong twenty percent of the time, and test sets of two hundred points. The grey hill shows where the test errors fall.',play(0,43.9,.5,.9)),
    B("A result from probability, Hoeffding's inequality, says that the mean of many independent, bounded quantities strays from its expected value with a probability that falls exponentially with their number. The resulting band narrows as one over the square root of the number of test points.",play(44,87.9,.5,.9)),
    B('At most, with what confidence? Fix delta: the probability of falling outside that we are willing to tolerate. It enters through a logarithm, so asking for more confidence widens the band only slightly.',play(88,131.9,.02,.6)),
    B('Last, the scale of the loss: the largest value it can take, minus the smallest.',{run:play(132,186,.02,.8),min:7})
  ]);
V.scene({id:'hoefform',fig:'formula',w:900,scale:1,opts:{head:'The concentration of the test error',size:34,
    tex:R`⟦1|\big|\cL_{\mathcal D}(\Ff)-\cL_{S_{te}}(\Ff)\big|⟧⟦2|\;\le\;\sqrt{\frac{(b-a)^2\,\log(2/\delta)}{2\,N_{te}}}⟧`,notes:['with probability at least '+K(R`1-\delta`),'the more test points, the tighter the test error stays around the true risk']},
  beats:[
    B('Under a single square root, this is the form in the lecture notes. With probability at least one minus delta, the true risk and the test error are closer than this. It is the concentration of the test error.',all(A('piece',1,.4,.7),A('piece',2,2.6,.8),A('note',0,5.4,.7),tw(v=>V.api.note(v,1),0,1,.8,.9)))
  ]});
V.scene({id:'hoeff',fig:'hoeff',resH:3.6,
  beats:[
    B('Try it on two thousand different test sets for the same classifier. The grey histogram is the test errors, the blue band the one guaranteed by the formula. More test points, and the band tightens: to halve it, four times as many are needed.',{run:slide('Points in the test',2.3,3.3,.5,.95),min:13}),
    B('Ask for more confidence, and it widens, but only slightly. And the errors that fall outside are always fewer than delta.',{run:slide('Tolerated',.05,.01,.1,.7),min:8}),
    B('Rearranged, the formula gives a computable upper bound for the true error: the test error, plus the half-width of the band.')
  ]});

V.section('What if there are many models to compare?');
build('sel','l05_sel',[
    B('There is a subtlety. The guarantee holds for one model, fixed before looking at the test set. But in model selection we look at the test errors of many models and keep the best: some may have done well by luck. What we care about is the true risk of the chosen model. Here it had the lowest test error, but it was a little lucky.',play(0,43.9,.55,.9)),
    B('Compare it with the best model of all: the one with the lowest true risk. On the test set it did worse, and that is why it was not chosen.',play(44,87.9,.02,.6)),
    B('How much worse can the chosen model be? By two bands at most. Its risk exceeds its test error by at most one band. That test error is the lowest of all. And the test error of the best model exceeds its own risk by at most one band.',play(88,131.9,.02,.4)),
    B('But the band must hold for all the models together, not for just one. The price is the number of models, p, inside the logarithm.',play(132,186,.02,.6))
  ]);
V.scene({id:'logp',fig:'logp',resH:3.6,
  beats:[
    B('And that price is small. The penalty grows like the square root of the logarithm of p: going from ten models to a thousand increases it only slightly. A larger test set shrinks it.',{run:slide('Points in the test',2.7,3.7,.6,.97),min:12}),
    B('So choosing the model with the lowest test error is a reliable procedure, as long as the test set is large enough.')
  ]});

V.section('Using all the data, but never at the same time');
build('cv','l05_cv',[
    B('Hold-out has a flaw: twenty or thirty percent of the data are never used for training. When data are few, that waste costs. Start from what we can already do: one model, trained on twenty-four points, and tried on the six set aside.',play(0,43.9,.5,.9)),
    B('Those six points were picked by chance. So let everyone take a turn. Divide the sample into k groups, called folds. In each round, a different fold acts as the test set, and all the others as the training set.',play(44,87.9,.25,.8)),
    B('Five rounds, five quite different errors. We keep their mean.',{run:play(88,131.9,.02,.8),min:7}),
    B('That single number is the cross-validation error. Each point has been used for testing exactly once, and for training all the other times.',play(132,186,.02,.5))
  ]);
V.scene({id:'kfold',fig:'kfold',w:880,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('The same five rounds, seen on the data. At each round the orange points are set aside, and the polynomial is refitted on the others. On the right, the errors accumulate, and the dashed line marks their mean.',{run:play(0,5.6,.08,.97,true),min:14})
  ]});
V.scene({id:'cvsel',fig:'cvsel',w:880,resH:3.4,
  beats:[
    B('To choose between models, repeat the procedure for each, and keep the lowest mean error. Compare it with hold-out: each orange line is the error estimated for the various degrees, in one reshuffle of the same thirty points. With cross-validation the curves are more tightly bunched, and the chosen degree changes less.',press('Twenty more',.6)),
    B('The price is time: each model must be trained k times. But the rounds are independent, so they can run in parallel.')
  ]});
V.scene({id:'loo',fig:'text',w:860,scale:1,opts:{gap:18,lines:[['kick','The extreme case'],['big','<em>k = N</em>: leave-one-out'],['mid','each training set contains all the points but one'],['mid','as many rounds as data points'],['p','Convenient when the data are very few and training is cheap.']]},
  beats:[
    B('The extreme case is k equal to N: one fold for each point. It is called leave-one-out. ^Each training set contains all the points but one, ^but there are as many rounds as data points. ^It is convenient when the data are very few, and training is cheap.',all(A('line',0,0,.6),A('line',1,.8,.8),A('line',2,c0,.6),A('line',3,c1,.6),A('line',4,c2,.7)))
  ]});
V.scene({id:'strat',fig:'strat',w:820,resH:3.4,init:hidePanels(1),
  beats:[
    B('One more caution, for classification. When a class is rare, a random split can leave some fold almost without it, and the error of that fold no longer says anything. ^Shuffle, and the six rare examples can end up badly distributed.',{run:all(pressC('Shuffle',c0),press('Shuffle',.9)),min:12}),
    B('Stratified cross-validation builds the folds so that each one preserves the proportions of the classes in the whole dataset.',pop(1,.2,.7))
  ]});

V.section('How easy is it to look good?');
V.scene(Object.assign({id:'fake',fig:'lab_fake',resH:7},SIDE,{
  beats:[
    B('One last warning. Take models that answer at random, forty questions with two possible answers: their true error is fifty percent. Try many of them on the same test set, ^and keep the best.',{run:all(slide('Models tried',5,200,.35,.7,true),pressC('Try the models',c0)),min:12}),
    B('It looks good. But its test error is no longer an honest estimate: we chose precisely the one that chance gave a hand to. ^On forty new questions, it is back to chance.',pressC('Test the best',c0))
  ]}));

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','The error that counts is the one on data <em>never used to decide anything</em>.'],['mid','set aside just once: <span class="or">hold-out</span>'],['mid','set aside in turns: <span class="bl">cross-validation</span>']]},
  beats:[
    B('If one thing from this lesson stays with you: the error that counts is the one on data never used to decide anything. ^It is estimated by setting data aside: just once, with hold-out. ^Or in turns, with cross-validation.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'yourturn',fig:'text',w:860,scale:1,capH:50,opts:{gap:20,lines:[['kick','Your turn'],['big','How easy is it to look good?'],['p','The challenge, the exercises and the quiz are on the page, below the video.']]},
  beats:[
    B('On the page, below this video, you can run that experiment yourself. Then the exercises and the quiz.',{run:all(A('line',0,0,.6),A('line',1,.5,.8),A('line',2,1.6,.7)),min:7})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 6'],['big','A continuous knob for complexity.']]},
  beats:[
    B("So far, complexity was adjusted in jumps: degree two, degree three, degree four. ^In the next lesson a continuous knob appears, which leaves the model all its flexibility, but makes it pay for it. Its value will be chosen with exactly today's tools.",{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
