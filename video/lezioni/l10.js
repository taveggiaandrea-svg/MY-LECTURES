/* Lezione 10, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};

V.lesson({n:10,title:'How do you choose the right question?'});

V.section('Introduction');
V.titleScene(10,'How do you choose the right question?','Entropy and decision trees: measuring uncertainty in bits, choosing the question that reduces it most, and combining many trees into a forest.','Lesson ten. How do you choose the right question?');
V.scene({id:'hook',fig:'treeidea',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('The models of lessons three to nine all look for weights. A decision tree works in another way: it classifies a data point by asking it a series of simple questions, one after another, as in the game where you guess a character with yes or no questions.'),
    B('Sixteen data points of two classes. The first node, the root, contains them all. Each question splits a node into two child nodes. The nodes at the bottom, which are not split any further, are the leaves.',{run:play(0,100,.08,.92),min:12}),
    B('To classify a new data point, send it down from the root to a leaf, following the answers, and predict the most numerous class in that leaf. So a good question is one that produces children less mixed than the parent. To choose between questions, we need a number that measures how mixed a group is. It comes from information theory.')
  ]});

V.section('How much information an event carries');
build('bit','l10_bit',[
    B('The sun will rise tomorrow: that tells you nothing you did not know. It will snow in Palermo tomorrow: that tells you a lot. The more unlikely an event, the more informative it is to learn of it. Build the number with coin tosses: one head, two heads in a row, three in a row. The simplest candidate is the inverse of the probability: two, four, eight.',play(0,43.9,.62,.95)),
    B('But three coins should say three times as much as one, not four times. Probabilities multiply; information should add up. The base-two logarithm turns products into sums: two, four and eight become one, two and three.',play(44,87.9,.4,.85)),
    B('It is the information content of the event, measured in bits: here, one bit for each coin.',{run:play(88,142,.02,.7),min:7})
  ]);
V.scene({id:'surprise',fig:'surprise',resH:3.4,
  beats:[
    B('For any probability: towards one are the almost certain events, which do not surprise. Towards zero, the curve rises without limit.',{run:all(slide(0,-1,-.03,.1,.45),slide(0,-.03,-3,.55,.95)),min:9}),
    B('The logarithm is not one choice among many. Ask that a certain event is worth zero, that less likely events are worth more, that the measure is continuous, and that the information of independent events adds up: only the logarithm does all four. The base sets the unit: with base two, the bit.',slide(0,-3,-1,.1,.5))
  ]});

V.section('Entropy: the average surprise');
build('ent','l10_ent',[
    B('A single event has its information content. But usually we do not know in advance which event will occur. At a node of a tree, the unknown is the class of a point taken at random. How much surprise should we expect, on average? Take a bag with six blue balls and two orange ones. Blue has probability three quarters, and carries little surprise. Orange, one quarter: two bits.',play(0,43.9,.6,.95)),
    B('But orange comes out only one time in four. So each surprise is multiplied by the probability with which it occurs.',{run:play(44,87.9,.02,.8),min:7}),
    B('And the contributions of all the possible values are added up.',{run:play(88,131.9,.02,.8),min:6}),
    B('It is the entropy: the average surprise. Here, zero point eight one bits. With four balls per colour it would be one bit. With eight blue balls, zero.',play(132,186,.02,.5))
  ]);
V.scene({id:'letters',fig:'letters',w:880,resH:3.4,
  beats:[
    B('An example: the next letter of an English text. Rare letters carry many bits, but occur rarely. Frequent ones carry few. The weighted mean, four point one bits, is the entropy. It is also the mean number of bits needed to communicate the value with the most efficient possible code.',slide('Letter',4,25,.1,.55,true))
  ]});
V.scene({id:'coin',fig:'coin',w:880,capH:54,resH:3.4,
  beats:[
    B('The simplest case: a coin that gives heads with probability p. The entropy is highest, one bit, when the two faces are equally likely: that is when we are most uncertain about the outcome. It falls to zero when the outcome is sure.',all(capOn('<span>'+K(R`H=p\,\log_2\dfrac{1}{p}+(1-p)\,\log_2\dfrac{1}{1-p}`)+'</span>'),slide(0,.5,.97,.45,.68),slide(0,.97,.03,.72,.97))),
    B('So a node with half the points per class has entropy one. A pure node has entropy zero. It is the number we were looking for.',slide(0,.03,.5,.05,.4))
  ]});

V.section('How much a question is worth');
build('ig','l10_ig',[
    B('With data, in place of probabilities we use frequencies. A question splits the examples into groups, one for each answer, and a good question leaves groups with little uncertainty. Six examples: five with answer true, one false. Before asking anything, the entropy is zero point six five bits.',play(0,43.9,.55,.92)),
    B('Ask the question X one: the examples split into two groups. The group of four is pure: zero bits. The group of two is half and half: one bit.',play(44,87.9,.02,.6)),
    B('The first group is twice as large as the second. So each group is weighted by its share of examples: on average, zero point three three bits are left. This is the conditional entropy.',play(88,131.9,.02,.6)),
    B('And the difference between before and after is the information gain of the question: zero point three two bits.',{run:play(132,186,.02,.7),min:8})
  ]);
V.scene({id:'igtable',fig:'igtable',capH:54,resH:3.4,
  beats:[
    B('The other question, X two, leaves a mixed group of three: its gain is lower, zero point one nine. So we choose X one. The information gain is never negative, and it is zero only when each group has the same proportions of classes as the starting group: such a question has taught nothing.',capOn('<span><b>Information gain</b> · '+K(R`IG(X)=H(Y)-H(Y\mid X)`)+' &nbsp;·&nbsp; uncertainty before, minus uncertainty after</span>'))
  ]});
V.scene({id:'shapes',fig:'shapes',w:860,resH:3.4,
  beats:[
    B('An example with three features. Six objects, described by colour, shape and size: three of class plus, three of class minus. Shape is of no use: in both groups the classes stay half and half. Size helps. Colour more: it creates two pure groups out of three. At the root goes the question on colour.')
  ]});

V.section('Growing a tree');
V.scene({id:'sweep',fig:'sweep',resH:3.4,
  beats:[
    B('With numerical features, the questions have the form: is this feature smaller than a threshold? The thresholds are infinitely many, but the different splits are few: moving the threshold between two consecutive points changes nothing. So sort the points, and try a threshold between each pair of neighbours. Repeat for each feature, and keep the pair with the highest gain.',all(slide(0,.3,.92,.3,.6),slide(0,.92,.58,.64,.97)))
  ]});
V.scene({id:'rects',fig:'rects',w:880,resH:3.4,
  beats:[
    B('The tree is built from the top down. Choose the best question for the root. The points with answer yes go to the left child, the others to the right. Then repeat on each child, using only its points. Each question cuts a region with a horizontal or vertical line: the space ends up divided into rectangles, one per leaf.',slide(0,1,4,.5,.95,true)),
    B('It is a greedy algorithm: at each step it takes the best choice at that moment, without going back. Finding the smallest tree that classifies the data well would require trying an exponential number of trees, so we settle for this.',slide(0,4,6,.3,.7,true))
  ]});
V.scene({id:'depthU',fig:'depthU',resH:3.4,
  beats:[
    B('With enough questions, a tree can isolate every single point, and classify any training set perfectly. It is the problem of lesson four: the model also learns the noise. The training error goes down to zero. The test error goes down, then back up.'),
    B('So a stopping criterion is set: a maximum depth, or not splitting a node that is already almost pure, or not splitting if the gain is almost zero. Or the tree is grown all the way, and then pruned. These thresholds are hyperparameters, chosen with a validation set.')
  ]});

V.section('Many trees are less wrong than one');
V.scene({id:'ensemble',fig:'cards',w:820,opts:{cols:2,head:'Many models instead of one',headOn:true,items:[{k:'The flaw of trees',h:'Variance',d:'change a few data points, and the tree changes a lot',c:C.red},{k:'The remedy',h:'Ensemble learning',d:'train many different models, and combine their predictions: a majority vote, or a mean',c:C.green}]},
  beats:[
    B('Trees are easy to understand, to build, and to use. Their flaw is variance: changing a few data points is enough for the tree to change a lot. ^A general remedy is ensemble learning: train many different models, and combine their predictions, with a majority vote, or a mean.',all(A('card',0,3.2,.6),A('card',1,c0,.6)))
  ]});
V.scene({id:'varmean',fig:'formula',w:880,scale:1,opts:{head:'Why averaging helps',size:40,
    tex:R`⟦1|\mathrm{Var}\Big(\frac1n\sum_{i=1}^{n}Z_i\Big)⟧⟦2|\;=\;\frac{\sigma^2}{n}⟧`,notes:[K('n')+' uncorrelated quantities, each with variance '+K(R`\sigma^2`),'the variance is divided by '+K('n')+': the random errors offset each other']},
  beats:[
    B('The reason is statistical. Take n uncorrelated quantities, each wrong in its own way, with the same variance. ^Their mean oscillates much less: the variance is divided by n. The random errors offset each other.',all(A('piece',1,1.8,.7),A('note',0,1.8,.7),A('piece',2,c0,.7),A('note',1,c0,.7)))
  ]});
V.scene({id:'forest',fig:'forest',w:880,resH:3.4,
  beats:[
    B('For it to work, the trees must be different from each other. A random forest makes them different in two ways. Each tree sees a different sample, drawn at random from the data, with replacement: this is bagging. And at each split it can choose only among some features, drawn at random.'),
    B('On the left, a single tree grown all the way: a jagged boundary. On the right, the vote of the forest. Add trees: the boundary smooths out. Where the colour is faint, the trees disagree.',{run:slide(0,1,60,.35,.95),min:12})
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','At each node, a tree asks the question that <em>most reduces the entropy</em>.'],['mid','left to grow, it learns the noise'],['mid','a <span class="gr">forest</span> of different trees averages out their errors']]},
  beats:[
    B('If one thing from this lesson stays with you: a tree chooses, at each node, the question that most reduces the entropy of the classes. ^Left to grow, it learns the noise. ^And a forest of different trees averages out their errors.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_20q',capH:50,resH:4.6,
  beats:[
    B('On the page, below this video: twenty questions, but three are enough. Guess the secret object, choosing each time the question with the highest gain. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),press('Is it blue',.45),press('Is it big',.75)),min:10})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 11'],['big','From oblique boundaries to neural networks.']]},
  beats:[
    B('Trees cut the space with lines parallel to the axes. ^The next lesson starts again from the oblique boundaries of linear classifiers, to arrive, one step at a time, at neural networks. We begin with a single neuron.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
