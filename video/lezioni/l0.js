/* Lezione 0 (Prima di cominciare), video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,capOn,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
/* in alto a sinistra, al posto di «Lesson 0», il nome che la lezione ha sulla pagina */
const top0=V.setTop;V.setTop=(les,sec)=>top0('Before you start',sec);

V.lesson({n:0,title:'How is this course organized?'});

V.section('Introduction');
V.scene({id:'title',fig:'title',noTop:true,w:880,scale:1,opts:{kick:'Machine Learning · Before you start',title:'How is this course organized?',sub:'Three ways of learning from data, a single thread that holds them together, and the instructions for using this page.'},
  beats:[B('Before you start. How is this course organized?',{run:tt(v=>V.api.set(v),0,1,0,3.2),min:5.4})]});
V.scene({id:'three',fig:'cards',w:940,opts:{cols:3,head:'One course, three ways of learning',headOn:true,items:[{k:'Lessons 1 to 13',h:'Supervised learning',d:'examples already solved: predict the answer on data never seen before',c:C.blue},{k:'Lessons 14 to 16',h:'Unsupervised learning',d:'only the data: compress them, group them',c:C.yellow},{k:'Lessons 17 and 18',h:'Reinforcement learning',d:'act, observe a reward, learn which action pays',c:C.pink}]},
  beats:[
    B('The course is divided into three parts, and the difference between one part and the next lies in what the machine is given to learn from. ^In supervised learning, the machine receives examples that are already solved: each data point comes with the right answer, and the goal is to predict the answer on data never seen before. It is the longest part. ^In unsupervised learning there are no answers: only the data, and we look for a more efficient way of representing them, for example by compressing or grouping them. ^In reinforcement learning the machine acts, observes a reward, and must learn which action pays in each situation.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});

V.section('Every lesson follows the same path');
V.scene({id:'system',fig:'cards',w:940,opts:{cols:3,head:'A machine learning system',headOn:true,items:[{k:'One',h:'The data',d:'the examples to learn from',c:C.blue},{k:'Two',h:'The model',d:'a mathematical function with parameters',c:C.yellow},{k:'Three',h:'The learning algorithm',d:'adjusts the parameters of the model, using the data',c:C.teal}]},
  beats:[
    B('A machine learning system has three components: ^the data, ^the mathematical model, ^and the learning algorithm, which automatically adjusts the parameters of the model, using the data.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});
V.scene({id:'trick',fig:'text',w:900,scale:1,opts:{gap:18,lines:[['kick','The trick that holds everything together'],['big','Turn the question into an <em>optimization problem</em>.'],['mid','an objective function measures how wrong we are'],['mid','the answer is the point where that function is lowest']]},
  beats:[
    B('The trick that holds everything together is always the same: the question is turned into an optimization problem. ^We define an objective function that measures how wrong we are, ^and the answer is the point where that function is lowest.',all(A('line',0,0,.6),A('line',1,1.2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'loop',fig:'loop',resH:5.8,init:()=>V.seek(0),
  beats:[
    B('Here is the path at work, on a tiny problem. The filled points are the training data, those used to adjust the model. The hollow points are the test data, set aside to check how it copes with data it has never seen. The model is a line, and it starts out wrong.'),
    B('At each round, the model makes its predictions, the cost measures how wrong they are, the pink segments, and the optimization corrects the two parameters of the line. In the second panel, the cost on the training data and on the test data, round after round.',{run:play(0,60,.04,.96,true),min:17})
  ]});
V.scene({id:'five',fig:'cards',w:940,opts:{cols:5,head:'Five ingredients',headOn:true,items:[{k:'One',h:'Data',d:'what we learn from',c:C.blue},{k:'Two',h:'Model',d:'what makes the predictions',c:C.yellow},{k:'Three',h:'Cost',d:'how wrong they are',c:C.pink},{k:'Four',h:'Optimization',d:'how the parameters are corrected',c:C.teal},{k:'Five',h:'Generalization',d:'the check on new data',c:C.red}]},
  beats:[
    B('In that loop there are five ingredients: ^the data, ^the model, ^the cost, ^the optimization, and the check on new data, that is, generalization. The first four lessons build them one at a time. Then the models change: logistic regression, support vector machines, trees, neural networks. But the steps stay the same: choose a model, choose a cost, minimize it, and check that it works on new data.',all(A('card',0,c0,.5),A('card',1,c1,.5),A('card',2,c2,.5),A('card',3,c3,.5),tw(v=>V.api.card(v,4),0,1,.27,.31)))
  ]});

V.section('What to expect');
V.scene({id:'expect',fig:'text',w:900,scale:1,opts:{gap:18,lines:[['kick','The aim of the course'],['big','Machine learning is not a collection of <em>black boxes</em>.'],['mid','no method works well in all applications'],['mid','to choose the right one, you need to understand the gears inside the box']]},
  beats:[
    B('The course states a precise aim: machine learning should not be seen as a collection of black boxes. ^No method works well in all applications, ^and to choose the right one, you need to understand the gears inside the box. This is why every topic comes with its mathematical structure, and we start from the simplest methods: they are needed to understand the more sophisticated ones.',all(A('line',0,0,.6),A('line',1,1.4,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});

V.section('How to read the page');
V.scene({id:'colours',fig:'cards',w:960,opts:{cols:4,head:'One colour for each type of quantity',headOn:true,items:[{k:'Yellow',h:'Parameters',d:'what the machine adjusts',c:C.yellow},{k:'Blue',h:'Input data',d:'what the model receives',c:C.blue},{k:'Green',h:'Answers',d:'the true ones and the predicted ones',c:C.green},{k:'Pink',h:'Cost and error',d:'how wrong we are',c:C.pink},{k:'Orange',h:'Choices you make',d:'the hyperparameters',c:C.orange},{k:'Purple',h:'Noise',d:'what cannot be predicted',c:C.purple},{k:'Teal',h:'Gradient',d:'the slope of the cost: lesson 2',c:C.teal},{k:'Red',h:'Test error',d:'in the charts; the training error is grey',c:C.red}]},
  beats:[
    B('In the formulas and in the figures, each type of quantity always has the same colour, so you can tell at a glance what is a data point and what is a parameter. ^Yellow for the parameters the machine adjusts. ^Blue for the input data. ^Green for the answers, the true ones and the predicted ones. ^Pink for cost and error. ^Orange for the choices you make, the hyperparameters. ^Purple for noise. ^Teal for the gradient. ^And in the charts, the error on the test data is always red, and the error on the training data is always grey.',all(...[0,1,2,3,4,5,6,7].map(i=>A('card',i,V.c(i),.5))))
  ]});
V.scene({id:'page',fig:'text',w:900,scale:1,opts:{gap:16,lines:[['kick','How to use the page'],['big','Every lesson opens with <em>something to touch</em>.'],['mid','drag points, move sliders, press buttons'],['mid','the fold-out boxes hide the longer derivations'],['mid','questions along the text, and at the end of every lesson']]},
  beats:[
    B('Every lesson has a title in the form of a question, and opens with something to touch. ^The figures in the black boxes can be manipulated: you drag points, move sliders, press buttons. Below each figure, a line says in words what is happening. ^The fold-out boxes hide the longer derivations. ^And along the text, and at the end of every lesson, there are questions to test yourself.',all(A('line',0,0,.6),A('line',1,1.2,.8),A('line',2,c0,.6),A('line',3,c1,.6),A('line',4,c2,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 1'],['big','What does it mean for a machine to learn?']]},
  beats:[
    B('Now, the first lesson: ^what does it mean for a machine to learn?',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
