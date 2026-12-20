/* Lezione 14, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};
const BEST1=35,BEST2=35.5;      /* direzione di massima varianza nelle due figure (gradi) */

V.lesson({n:14,title:'How do you sum up a thousand numbers in two?'});

V.section('Introduction');
V.titleScene(14,'How do you sum up a thousand numbers in two?','PCA: finding the few directions along which the data really vary, and describing each data point with its coordinates along those.','Lesson fourteen. How do you sum up a thousand numbers in two?');
V.scene({id:'hook',fig:'drop',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('From here on there are no more labels: it is unsupervised learning. There are only the data, and the question is how to describe them more compactly. An image of twenty-eight by twenty-eight pixels is a point in a space with seven hundred and eighty-four dimensions. But real data are redundant: many coordinates can be obtained, more or less, from the others.'),
    B('The simplest case has two coordinates: an almost flat cloud of points. Try to describe each point with a single coordinate. Throwing away x two costs almost nothing, because along x two the points are almost all the same. Throwing away x one destroys almost all the information.',play(0,120,.25,.97)),
    B('The coordinate to keep is the one along which the data are most spread out: the one with the most variance. Dimensionality reduction is a form of compression.')
  ]});

V.section('When the right direction is not an axis');
V.scene(Object.assign({id:'proj1',fig:'proj1',resH:6},SIDE,{
  beats:[
    B('Usually the cloud is tilted, and none of the original coordinates is the good one. So we look for any direction: a line through the origin, onto which to project the points. Rotate the white line: the orange points are the projections, the pink segments what is lost.',all(slide(0,5,95,.5,.75),slide(0,95,150,.8,.97))),
    B('There are two ways of saying: the best line. We can want the projections to be as spread out as possible: maximum variance. Or the points to move as little as possible: minimum reconstruction error. In the small chart, where one is highest, the other is lowest.',slide(0,150,BEST1,.3,.8)),
    B('They coincide by Pythagoras. For each point, projection and residual are the legs of a right triangle, whose hypotenuse is the distance of the point from the origin, and that does not depend on the line. If one leg lengthens, the other shortens. Principal Component Analysis, PCA, finds this direction, and then the following ones.')
  ]}));

V.section('Code and reconstruction');
build('code','l14_code',[
    B('Once a line is chosen, how do we go from a data point to its summary, and back? Build the two operations on a single data point: the point five, five, which needs two numbers.',play(0,43.9,.4,.9)),
    B('Choose a line through the origin, and indicate its direction with a vector of length one.',{run:play(44,87.9,.02,.8),min:7}),
    B('How far must we advance along the line to draw level with the data point? Multiply the coordinates pairwise, and add up: seven. It is the code of the data point. Only this number is kept.',play(88,131.9,.02,.6)),
    B('Whoever receives only the seven takes seven steps along the direction, and lands on the reconstruction: the projection of the data point onto the line.',play(132,175.9,.02,.7)),
    B('How much was lost? The residual has length one. Code and residual are the legs of a right triangle that has the data point as hypotenuse: the larger the code, the smaller the residual.',play(176,230,.02,.6))
  ]);
V.scene({id:'encform',fig:'formula',w:900,scale:1,opts:{head:'With several directions',size:38,list:true,
    tex:R`\begin{gathered}⟦1|\mathbf z_n\;=\;B^\top\Xv_n⟧\\[1em]⟦2|\tilde{\Xv}_n\;=\;B\,\mathbf z_n\;=\;BB^\top\Xv_n⟧\end{gathered}`,
    notes:['the columns of '+K('B')+': the directions, of length 1 and perpendicular to each other',K(R`B^\top`)+' compresses: the encoder',K('B')+' decompresses: the decoder']},
  beats:[
    B('With several directions, the same calculation is repeated for each. Choose directions of length one, perpendicular to each other, so that none repeats what another says, and place them side by side as the columns of a matrix, B. ^The code becomes a list of numbers, one per direction: B transpose compresses, and acts as the encoder. ^To go back, B decompresses: it is the decoder.',all(A('note',0,4.5,.7),A('piece',1,c0,.7),A('note',1,c0,.7),A('piece',2,c1,.7),A('note',2,c1,.7)))
  ]});

V.section('The best direction is an eigenvector');
build('var','l14_var',[
    B('Among all the directions, which makes the projections most spread out? First we need a number that measures how spread out they are along a given direction. Take four data points with zero mean, and the same direction as before. Their codes are three, two point six, and their opposites.',play(0,43.9,.5,.9)),
    B('The sign must not count, so each code is squared.',{run:play(44,87.9,.02,.8),min:6}),
    B('And the mean of the squares is the variance of the projections along that direction.',{run:play(88,131.9,.02,.8),min:7}),
    B('To try another direction, we would have to project all the data again. Instead, summarize them once in a table: the covariance matrix, S. On the diagonal, the variance of each coordinate. Off it, how much the two coordinates vary together.',play(132,175.9,.3,.75)),
    B('The variance along a direction comes out of the table, by multiplying S by the direction on both sides. The same number as before, without touching the data any more.',play(176,219.9,.02,.7)),
    B('Now changing direction costs little. Rotating it, the variance goes from a minimum of two to a maximum of eight, at forty-five degrees: the direction along which the cloud is stretched. How do we find it without trying?',play(220,274,.02,.6))
  ]);
build('eig','l14_eig',[
    B('Instead of the number that comes out of S, look at what S does to a vector. Multiply S by the vector one, zero: out comes another vector, longer, and rotated.',play(0,43.9,.35,.9)),
    B('Rotate the vector. At forty-five degrees, S stretches it without rotating it: the same vector, eight times longer. Such a vector is an eigenvector of S, and the factor, eight, is its eigenvalue.',play(44,87.9,.02,.6)),
    B('Meanwhile the variance has risen to eight, its maximum. That is no coincidence. S b always leans to the side on which the variance grows. As long as it leans, rotating that way is a gain. At the maximum there is nothing left to gain: S b is aligned with b.',play(88,131.9,.02,.5)),
    B('And the variance along an eigenvector? In the formula, write lambda b in place of S b. Lambda is a number, and moves to the front.',play(132,175.9,.02,.7)),
    B('What is left is the squared length of b, which is one. So the variance along an eigenvector is its eigenvalue.',{run:play(176,230,.02,.7),min:8})
  ]);
V.scene(Object.assign({id:'eig1',fig:'eig',resH:6},SIDE,{
  beats:[
    B('On the sixty points from before: rotate the white vector until the yellow one, S b, is aligned with it. There are two special directions, perpendicular to each other. Along the one with the larger eigenvalue, the variance is highest. Along the other, it is lowest.',all(slide(0,10,BEST2,.1,.45),slide(0,BEST2,BEST2+90,.62,.92)))
  ]}));
V.scene({id:'pc1',fig:'text',w:900,scale:1,opts:{gap:18,lines:[['kick','The first principal component'],['big','The direction of maximum variance is the <em>eigenvector of S with the largest eigenvalue</em>.'],['mid','the variance along it is that eigenvalue'],['mid','the following directions: the eigenvectors with the next largest eigenvalues, perpendicular to each other']]},
  beats:[
    B('It holds in general. The direction of maximum variance is the eigenvector of the covariance matrix with the largest eigenvalue, and the variance along it is that eigenvalue. It is called the first principal component. ^The second direction is looked for among those perpendicular to the first, so as not to capture the same information twice: it is the eigenvector with the second largest eigenvalue. And so on.',all(A('line',0,0,.6),A('line',1,1.2,.8),A('line',2,6,.6),A('line',3,c0,.7)))
  ]});

V.section('The recipe');
V.scene({id:'steps',fig:'steps',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('In practice, PCA is done in four steps. Subtract the mean. Standardize. Compute the eigenvalues and eigenvectors of the covariance matrix. And project the data onto the eigenvectors with the largest eigenvalues.',{run:play(0,120,.12,.98,true),min:15}),
    B('Standardizing means dividing each coordinate by its standard deviation, so that all have variance one. It is needed because PCA looks at variances: without it, a coordinate measured in millimetres would weigh a thousand times more than the same one measured in metres.')
  ]});

V.section('With images');
V.scene({id:'eigimg',fig:'eigimg',w:880,
  beats:[
    B('Now data with many dimensions: one hundred and eighty small images, imitating a zero, a one and a seven, drawn with variable position, thickness and tilt. Each image is a vector of one hundred and forty-four numbers. So is each principal component: it can be looked at as an image, which says which pixels to increase, in orange, and which to decrease, in blue, to move along that direction.')
  ]});
V.scene({id:'scree',fig:'scree',resH:3.4,
  beats:[
    B('How many components are needed? The eigenvalues say so: the variance each one captures. The first components count a lot. The last ones, almost nothing.',{min:9})
  ]});
V.scene({id:'recon',fig:'recon',w:880,capH:54,resH:3.4,
  beats:[
    B('To reconstruct an image, start from the mean image, and add each component, multiplied by the corresponding number of the code. With a few numbers the digit is already recognizable. The details come later.',all(capOn('<span>'+K(R`\tilde{\Xv}=\bar{\Xv}+\sum_{i=1}^{M}z_i\,\mathbf b_i`)+' &nbsp;·&nbsp; the mean image, plus each component times its coefficient</span>'),slide(0,3,0,.02,.14,true),slide(0,0,9,.3,.95,true))),
    B('Reducing the dimensions is useful for visualizing the data, for speeding up other algorithms, and for removing noise, which usually lives in the components with little variance. A limit: the encoder and decoder of PCA are linear. Replace them with two neural networks, and you get an autoencoder, which we will see in lesson sixteen.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','PCA describes the data with their coordinates along <em>the eigenvectors of the covariance matrix</em>.'],['mid','the directions of maximum variance'],['mid','and those that lose least in the reconstruction']]},
  beats:[
    B('If one thing from this lesson stays with you: PCA describes the data with their coordinates along the eigenvectors of the covariance matrix with the largest eigenvalues. ^They are the directions of maximum variance, ^and those that lose least in the reconstruction.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene(Object.assign({id:'yourturn',fig:'lab_pc',capH:50,resH:6},SIDE,{
  beats:[
    B('On the page, below this video: find the principal direction by eye, then compare it with the one computed from the covariance matrix. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),press('Check',.55)),min:9})
  ]}));
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 15'],['big','Another way of summing up: finding the groups.']]},
  beats:[
    B('PCA sums up each data point with a few numbers. ^Another way of summing up is to say which group it belongs to. It is clustering: the next lesson.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
