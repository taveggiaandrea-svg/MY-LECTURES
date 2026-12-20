/* Lezione 15, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};
/* nella sfida: un tocco sul disegno, in coordinate del viewBox */
const tap=(x,y)=>()=>{const el=V.stage.querySelector('svg rect[style*="crosshair"]');if(!el)return;V.ptr('pointerdown',el,0,x,y);V.ptr('pointerup',el,0,x,y)};

V.lesson({n:15,title:'How do you find the groups without labels?'});

V.section('Introduction');
V.titleScene(15,'How do you find the groups without labels?','Clustering: what “similar” means, how a hierarchy of groups is built, and how k-means works, with its limits.','Lesson fifteen. How do you find the groups without labels?');
V.scene({id:'hook',fig:'whatis',w:880,init:hidePanels(1),
  beats:[
    B('Dividing customers into segments, the pixels of a photo into regions, genes into families with similar behaviour. In all these cases nobody tells us what the groups are: they must be found. ^Clustering organizes the data into groups, called clusters, so that the members of a group resemble each other, and differ from the members of the others.',pop(1,c0,.8)),
    B('It is an ill-defined problem, and it is best to say so at once. There is no such thing as the right grouping: it depends on what is meant by similar, and on the purpose. Two ingredients are needed: a measure of distance between two data points, and an algorithm that uses it to form the groups.')
  ]});

V.section('What close means');
build('mink','l15_mink',[
    B('To say that two data points are similar, we need a number that measures how different they are: a distance. It is never negative, it is zero only between an object and itself, and it is symmetric. For data made of numbers there is a whole family. Take two points of the plane: they differ by four on the first coordinate, and by three on the second.',play(0,43.9,.6,.95)),
    B('The simplest way to get one number: add up the differences. Seven. It is the route of someone who can move only along the axes, as between the blocks of a city: the Manhattan distance.',play(44,87.9,.02,.6)),
    B('As the crow flies, the route is shorter. By Pythagoras: each difference squared, then the sum, then the square root. Five: the Euclidean distance. With any exponent p in place of the two, we get a whole family.',play(88,131.9,.02,.5)),
    B('As p is raised, the largest difference weighs more and more. In the limit, only that one counts: it is the Chebyshev distance.',play(132,175.9,.02,.8)),
    B('The family is called the Minkowski distance. The exponent decides how much large differences count, compared with small ones.',play(176,230,.02,.6))
  ]);
V.scene(Object.assign({id:'unitballs',fig:'unitballs',resH:6},SIDE,{
  beats:[
    B('The same pair of points has different distances, depending on the metric. The yellow line is the circle of the chosen metric: the set of points as far from A as B is. A diamond with exponent one, a circle with two, a square in the limit.',{run:all(slide(0,2,0,.3,.42,true),slide(0,0,5,.55,.95,true)),min:13})
  ]}));
V.scene({id:'cosine',fig:'formula',w:880,scale:1,opts:{head:'Cosine similarity',size:42,
    tex:R`⟦1|\cos\theta\;=\;\frac{\Xv\cdot\mathbf y}{\lVert\Xv\rVert\,\lVert\mathbf y\rVert}⟧`,notes:['it looks at the angle between the two vectors, and ignores their length']},
  beats:[
    B('For very long vectors made almost entirely of zeros, like those representing texts, what often matters is the direction of the vector, not its length. Then cosine similarity is used: the dot product of the two vectors, divided by their lengths. There is no general rule: the right distance must be chosen knowing the problem.',all(A('piece',1,5.5,.8),A('note',0,8,.7)))
  ]});

V.section('Building a hierarchy');
V.scene({id:'linkage',fig:'linkage',w:860,
  beats:[
    B('The first algorithm does not even ask how many groups are wanted. Agglomerative hierarchical clustering starts with each data point in a group of its own. Then it repeats: find the two closest groups, merge them into one, and recompute the distances. It stops when a single group is left.'),
    B('It remains to decide what the distance between two groups is. Single linkage uses the two closest points, one per group. Complete linkage, the two farthest. Average linkage, the average over all pairs. Single linkage tends to create long thin groups. Complete linkage, compact ones. Average linkage is the most used.')
  ]});
V.scene({id:'agglo',fig:'agglo',w:880,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('The history of the merges is drawn as a tree, the dendrogram: the leaves are the data points, and each merge is a horizontal bridge, placed at the height of the distance at which it happened. Fourteen points, average linkage: at each step the dashed line shows the two groups about to be joined.',{run:play(0,151,.3,.98,true),min:18})
  ]});
V.scene({id:'abcd',fig:'abcd',w:880,
  beats:[
    B('An example to do by hand: four points, with the Manhattan distance. The first merge is always A with B, at distance two. From there the three criteria diverge. With single linkage, C is three away from the pair, and joins it. With complete linkage it is five away, and joins D first. With average linkage it is four away, level with D.')
  ]});
V.scene({id:'cut',fig:'cut',w:880,resH:3.4,
  beats:[
    B('The dendrogram contains all the possible groupings, from one group per data point to a single group. To get one, cut the tree at a certain height: each cut branch is a group. Where the bridges are very high compared with those below, the groups are well separated.',all(slide(0,2.45,.7,.35,.6),slide(0,.7,3.6,.66,.95))),
    B('The method has two flaws. It must compare all the pairs of data points, so its cost grows at least like the square of their number. And it never retraces its steps: a wrong merge stays.',slide(0,3.6,2.45,.1,.4))
  ]});

V.section('k-means');
build('J','l15_J',[
    B('The second algorithm is the most used of all. We must tell it in advance how many groups we want: K. Each group is represented by a single point, its centroid. First we need a number that says whether a choice of groups and centroids is good. Take five data points on a line, and two provisional centroids, at four and at nine. Follow the data point at six.',play(0,43.9,.62,.95)),
    B('Each data point goes with the nearest centroid. The six goes with the centroid at four: the difference is two.',{run:play(44,87.9,.02,.8),min:7}),
    B('The sign must not count: take the squared distance.',{run:play(88,131.9,.02,.8),min:6}),
    B('And add up over all the data points: nineteen. It is the distortion, J. The lower it is, the more tightly the data sit around their centroids.',play(132,175.9,.02,.7)),
    B('How do we lower it? First move: with the groups fixed, each centroid goes to the mean of its data points. The distortion drops to fourteen.',play(176,219.9,.25,.8)),
    B('Second move: with the centroids fixed, the groups are revised. The six is now closer to the other centroid: it changes group. Nine.',play(220,263.9,.25,.8)),
    B('The means again: four. Reassigning the data, nobody changes group any more. We stop.',{run:play(264,318,.02,.7),min:7})
  ]);
V.scene({id:'kmeans',fig:'kmeans',w:880,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('Those two moves are the whole algorithm. Start from K centroids chosen at random. Then alternate: in the assignment step, each data point goes to the nearest centroid. In the update step, each centroid moves to the mean of its data points. Here in two dimensions, with three centroids that start badly.',{run:play(0,94,.45,.98,true),min:18}),
    B('The distortion can never go up: the assignment minimizes it with the centroids fixed, the update with the groups fixed. And since the ways of dividing the data into groups are finite in number, the algorithm always stops.')
  ]});
V.scene({id:'kinit',fig:'kinit',w:880,resH:3.4,
  beats:[
    B('It stops, but not always in the right place. The distortion is not convex: k-means finds a local minimum, and which one depends on where the centroids start. ^The remedy is simple: run it many times with different starts, and keep the result with the lowest distortion.',all(press('New random',.25),press('New random',.4),pressC('New random',c0),press('New random',.78),press('New random',.9)))
  ]});
V.scene({id:'elbow',fig:'elbow',resH:3.4,
  beats:[
    B('And K? The distortion alone does not help: the more groups, the lower it goes, down to zero with one group per data point. So look at how it goes down. As long as we add groups that really exist, it collapses. Beyond that, it falls only slightly. Choose the K at which the curve makes an elbow.')
  ]});
V.scene({id:'kfail',fig:'kfail',w:880,
  beats:[
    B('Assigning each point to the nearest centroid divides the space with straight boundaries, into convex regions. If the true groups do not have that shape, k-means cannot find them. It is simple and fast, but it requires K, depends on the initialization, and is sensitive to outliers. For other shapes there are other methods: Gaussian mixtures, spectral clustering, DBSCAN.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','Clustering depends on <em>the chosen distance</em>.'],['mid','<span class="bl">hierarchical</span>: merge the closest groups, step by step, into a dendrogram'],['mid','<span class="or">k-means</span>: alternate assignment and mean, down to a local minimum']]},
  beats:[
    B('If one thing from this lesson stays with you: clustering depends on the chosen distance. ^The hierarchical method merges the closest groups step by step, and produces a dendrogram. ^K-means alternates assignment and mean, and always goes down in distortion, but only as far as a local minimum.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene(Object.assign({id:'yourturn',fig:'lab_seed',capH:50,resH:6},SIDE,{
  beats:[
    B('On the page, below this video: place the starting centroids yourself. First look for the good start, then for the one that sends k-means off course. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),once(.12,tap(150,120)),once(.22,tap(410,140)),once(.32,tap(300,300)),play(0,12,.42,.95,true)),min:11})
  ]}));
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 16'],['big','A compression learned by a neural network.']]},
  beats:[
    B('PCA and clustering compress the data with simple tools. ^In the next lesson, the compression is learned by a neural network.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
