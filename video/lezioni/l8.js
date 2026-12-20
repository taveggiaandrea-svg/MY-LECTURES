/* Lezione 8, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};
/* nella sfida: tocca il punto di quel colore più vicino all'altra classe */
const tap=(col,dir)=>()=>{const cs=[...V.stage.querySelectorAll('svg circle')].filter(c=>c.getAttribute('r')==='8'&&c.getAttribute('fill')===col);cs.sort((a,b)=>dir*(b.getAttribute('cx')-a.getAttribute('cx')));cs[0]&&cs[0].dispatchEvent(new MouseEvent('click',{bubbles:true}))};

V.lesson({n:8,title:'Among all the lines that separate, which one to choose?'});

V.section('Introduction');
V.titleScene(8,'Among all the lines that separate, which one to choose?','Support vector machines: looking for the boundary that passes as far as possible from the data, and what to do when a perfect boundary does not exist.','Lesson eight. Among all the lines that separate, which one to choose?');
V.scene(Object.assign({id:'hook',fig:'manylines',resH:6},SIDE,{
  beats:[
    B('Lesson seven closed with a problem. If two classes are separable, there are infinitely many lines that separate them without errors. On the training data they are all equally perfect. Are they on new data too?'),
    B('Rotate and shift the boundary. The yellow band is the widest street that can be drawn around it without touching any point.',{run:all(slide('Rotation',-13,35,.08,.38),slide('Rotation',35,-40,.44,.72),slide('Shift',.16,-.5,.78,.97)),min:11}),
    B('A boundary that grazes the points of one class leaves little room for the unexpected: a new data point that is only slightly different ends up on the wrong side. A boundary that passes in the middle, far from both classes, is more cautious. Support vector machines choose the boundary with the widest street.',all(slide('Rotation',-40,6,.45,.62),slide('Shift',-.5,.1,.64,.78)))
  ]}));

V.section('Measuring the distance from the boundary');
build('margin','l8_margin',[
    B('To make the idea of a street precise, we need a number that says, for each point, how far it is from the boundary, and whether it is on the right side. Two conventions first: the classes are now called plus one and minus one, and the intercept is written b. Start from the score of lesson seven: weights times features, plus the intercept. Positive on the side the weights point towards, negative on the other.',play(0,43.9,.62,.95)),
    B('But the score is not a distance: doubling weights and intercept leaves the boundary where it is, and doubles the score. So divide by the length of the weights. Now the number no longer depends on the scale: it is the signed distance.',play(44,87.9,.4,.8)),
    B('B is on the right side, yet its distance is negative. To say: on the right side, with a single number, multiply by the label. Positive means the right side, whatever the class. That is what the labels plus one and minus one are for.',play(88,131.9,.25,.7)),
    B('It is the margin of the point. The smallest of all is the margin of the classifier: the distance of the nearest point, half the width of the street.',play(132,186,.02,.6))
  ]);
V.scene({id:'distance',fig:'distance',resH:3.6,
  beats:[
    B('Drag a point: the pink segment is its distance from the boundary. Positive on the side the yellow arrow points towards, negative on the other.',{run:dragPath(0,[[423,107],[480,170],[330,290],[190,300],[400,150]],.08,.97),min:10}),
    B('Now multiply weights and intercept by the same number: the score changes, but not the boundary, nor the distance.',{run:slide(0,1,2.6,.2,.9),min:8})
  ]});
V.scene({id:'noise',fig:'noise',w:880,resH:3.4,
  beats:[
    B('Why does a wide margin protect? Suppose every data point is measured with a small error: the true point can be anywhere within a distance r of the observed one. On the left, a boundary that passes close to the points. On the right, the one with the widest margin.'),
    B('Increase the error. As long as r is smaller than the margin, no circle touches the boundary, and the classification stays right. The margin is the amount of noise the classifier can bear without making mistakes.',slide(0,.3,.6,.05,.55))
  ]});

V.section('The problem to solve');
build('hard','l8_hard',[
    B('We want the weights that maximize the margin. Written like this, the problem is awkward: weights and intercept can be multiplied by any number without moving the boundary, so there are infinitely many equivalent solutions. Use that freedom to fix a scale: the one in which the edges of the street have score plus one and minus one. The constraint asks every point to be on the right side, and outside the street: label times score, at least one.',play(0,43.9,.6,.95)),
    B('On this scale, the width of the street depends only on the length of the weights: each edge is one over that length away from the boundary. Short weights, wide street.',play(44,87.9,.02,.8)),
    B('We want the widest street. So we look for the shortest weights that satisfy all the constraints. The street widens until it touches the nearest points.',play(88,131.9,.02,.8)),
    B('One last touch, for ease of calculation: the square, and a factor one half. They do not change the winner, and the problem becomes easy to differentiate. This is the hard-margin SVM. It is convex, so it has a single minimum.',play(132,186,.02,.4))
  ]);
V.scene({id:'rescale',fig:'rescale',resH:3.6,
  beats:[
    B('On the data of the opening, with the boundary already in the best direction: reduce the length of the weights. The street widens, until some point ends up inside it, and violates its constraint.',{run:slide(0,3,1.3,.3,.95),min:12})
  ]});
V.scene({id:'sv',fig:'sv',resH:3.4,
  beats:[
    B('In the solution, some points lie exactly on the edge of the street: they are the ones preventing it from widening further. They are called support vectors, and have the yellow ring. Move a point far from the street: the boundary does not move.',dragPath(0,[[120,266],[80,325],[150,345],[105,300]],.6,.97)),
    B('Move a support vector: it changes at once. The solution depends only on the support vectors. All the other points could be deleted without changing anything. It is a sharp difference from logistic regression, where every point contributes to the gradient.',dragPath(0,[[278,220],[245,258],[292,212],[262,236]],.03,.45))
  ]});

V.section('When one point ruins everything');
V.scene({id:'outlier',fig:'outlier',resH:3.6,
  beats:[
    B('The hard margin has two serious flaws. It works only if the data are separable, and a single outlier is enough to upset the boundary. Move the ringed orange point towards the blue cloud. First the street narrows, and rotates to make room for it. Then no line separates the classes any more, and the problem has no solution.',slide(0,0,1,.42,.97)),
    B('A boundary that changes so much for a single data point does not generalize. It is better to accept some violations, in exchange for a wider street.')
  ]});
V.scene({id:'softeq',fig:'formula',w:920,scale:1,opts:{head:'The soft-margin SVM',size:31,list:true,
    tex:R`\begin{gathered}⟦0|\min_{\Wv,\,\Bi,\,\boldsymbol{\Sl}}\ \ ⟧⟦1|\frac{\Rl}{2}\lVert\Wv\rVert^2⟧⟦2|\;+\;\frac1N\sum_{i=1}^{N}\Sl_i⟧\\[1em]⟦3|\text{with}\quad\Yy_i\,(\Wv^\top\Xv_i+\Bi)\;\ge\;1-\Sl_i,\qquad\Sl_i\ge 0⟧\end{gathered}`,
    notes:['each point must reach 1 minus its slack '+K(R`\Sl_i`),'the violations are paid for: the mean of the slacks','short weights: a wide street']},
  beats:[
    B('To allow violations, we must first measure them. Give each point a variable, called slack, never negative: it says by how much that point misses its constraint. ^The point is no longer asked to reach one, but one minus its slack.',all(A('piece',3,c0,.7),A('note',0,c0,.7))),
    B('Violations must not be free, so they are paid for: ^the mean of the slacks is added to the function to minimize. ^The other term wants short weights, that is, a wide street. This is the soft-margin SVM.',all(A('piece',0,c0,.5),A('piece',2,c0,.7),A('note',1,c0,.7),A('piece',1,c1,.7),A('note',2,c1,.7)))
  ]});
V.scene(Object.assign({id:'soft',fig:'soft',resH:6},SIDE,{
  beats:[
    B('The hyperparameter lambda decides the trade-off. The pink segments are the slacks. With a large lambda, the wide street counts more, even at the cost of many violations. With a small lambda, the violations count more, and we get closer to the hard margin.',all(slide(0,-1.5,.4,.3,.55),slide(0,.4,-3,.65,.97))),
    B('Many textbooks and libraries use, in place of lambda, the parameter C, which multiplies the sum of the slacks: a large C means few violations tolerated.',slide(0,-3,-1.5,.1,.5))
  ]}));

V.section('The SVM is a loss plus a penalty');
build('hinge','l8_hinge',[
    B('The slacks are extra unknowns, but they can be eliminated. Since they are paid for, in the solution each one is the bare minimum. To compute it we need a single number per point: the label times the score, which we call m. It is positive on the right side, and it is one on the edge of the street.',play(0,43.9,.5,.9)),
    B('The constraint asked to reach at least one. How much is each point short? One minus m.',{run:play(44,87.9,.02,.8),min:7}),
    B('But whoever is already beyond the edge must not get a reward: its slack is zero, not negative. So take the larger of zero and that number. It is called the hinge loss.',play(88,131.9,.02,.7)),
    B('To take all the points into account, we use the mean, as for every loss.',{run:play(132,175.9,.02,.8),min:6}),
    B('And the wide street is the penalty on the weights. It is the structure of lesson six: a mean loss, plus a ridge penalty.',play(176,230,.02,.6))
  ]);
V.scene({id:'hingecmp',fig:'hingecmp',resH:3.6,
  beats:[
    B('Three losses, as a function of m. The zero-one loss only counts the errors. The hinge is zero beyond the edge of the street, and grows in a straight line before it. The log loss of logistic regression has a similar shape, but never reaches zero.',all(slide(0,.4,2.6,.3,.58),slide(0,2.6,-2,.64,.97))),
    B('The hinge is a convex version of the zero-one loss, so it can be minimized. It has a corner at m equal to one, where the subgradient of lesson two is used. And its flat stretch explains the support vectors: points well beyond the margin have zero loss and zero gradient, so they do not affect the solution.',slide(0,-2,1.6,.3,.7)),
    B('SVMs work well even with many features, and the boundary depends on a few points. In return, they do not give back a probability, only a score. And lambda must be chosen with cross-validation.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','An SVM looks for the boundary with <em>the widest margin</em>.'],['mid','when the data are not separable, some points may violate the margin'],['mid','and they pay for it: the <span class="or">hinge loss</span>']]},
  beats:[
    B('If one thing from this lesson stays with you: an SVM looks for the boundary with the widest margin. ^When the data are not separable, it lets some points violate the margin, ^while paying a hinge loss.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_sv',capH:50,resH:4.6,
  beats:[
    B('On the page, below this video: can you recognize the support vectors by eye, before seeing the street? Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),once(.3,tap(C.blue,1)),once(.46,tap(C.orange,-1)),press('Check',.68)),min:9})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 9'],['big','Curved boundaries, without changing the algorithm.']]},
  beats:[
    B('The boundary, though, is still a line. If one class is inside, and the other all around it, no line will do, however soft the margin. ^The next lesson shows how to get curved boundaries, without changing the algorithm.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
