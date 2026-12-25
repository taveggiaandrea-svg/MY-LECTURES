/* Computational Microeconomics, lesson 26: job-market signaling (Topic 10-4, second part). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila,mk}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd',RD='#fc6255';
V.lesson({n:'m26',label:'Lesson 26',title:'What is a difficult degree for?',subject:'Computational Microeconomics',poster:['tree',.8]});
V.section('A firm and a candidate');
V.esame({kick:'Computational Microeconomics · lesson 26',title:'What is a difficult degree for?',sub:'Signaling: separating and pooling equilibria.',say:'Imagine an exam that teaches you nothing. Can it still change your first job? Yes, if it is difficult enough.'});
const Pf=V.plot({W:460,H:290,x:[0,1],y:[0,10],xt:[0,.4,1],yt:[0,4,10],xl:'r = probability that you are able',yl:'expected profit',curves:[{k:'m',d:[[0,0],[1,10]],c:BL,w:4},{k:'cl',d:[[0,4],[1,4]],c:'#9aa3a9',w:4}],pts:[{k:'x',x:.4,y:4,c:YE,r:9,l:'2/5',s:19}]});
V.doc('firm',[{cols:[[{tab:{cell:46,cw:120,fs:20,head:['manager','clerk'],side:['able, 1/3','less able, 2/3'],data:[['10','4'],['0','4']],k:'t',hid:0}},{p:'profit of the firm',cls:'mid'},{p:'With 1/3, the manager gives 10/3: <em>less than 4</em>',cls:'mid',k:'n'}],[{svg:Pf.svg,vb:Pf.vb,w:440}]],tpl:'1fr 1fr'}],[
  B('A firm needs a person. If it makes an able person a manager, it earns ten. With a less able person, it earns zero. A clerk always gives four. Only you know if you are able, and only one candidate in three is.'),
  B('^Let r be the probability that you are able, in the eyes of the firm. A manager gives ten r, ^a clerk gives four. ^So you become a manager only if r is at least two fifths.',all(traccia('m',c(0,3),1.4),traccia('cl',c(1),1),sh('x',c(2)))),
  B('^Without other information r is one third: too low. Everybody becomes a clerk. The able person wants to be recognised, but words are free, and everybody would say: I am able.',sh('n',c(0,1.5)))
]);
V.section('A degree that costs');
const T=V.alb({k:'g',W:640,H:318,fs:20,N:{n:{x:320,y:158,p:'N'},H:{x:320,y:62,p:'1'},L:{x:320,y:254,p:'1',dy:30},hn:{x:196,y:62,p:'2'},ln:{x:196,y:254,p:'2',dy:30},he:{x:444,y:62,p:'2'},le:{x:444,y:254,p:'2',dy:30},a:{x:92,y:26,pay:[10,10],pa:'end'},b:{x:92,y:100,pay:[4,4],pa:'end'},c:{x:92,y:216,pay:[10,0],pa:'end'},d:{x:92,y:290,pay:[4,4],pa:'end'},e:{x:548,y:26,pay:[6,10]},f:{x:548,y:100,pay:[0,4]},g:{x:548,y:216,pay:[3,0]},i:{x:548,y:290,pay:[-3,4]}},E:[['n','H',''],['n','L',''],['H','hn','N',{dy:-9}],['H','he','E',{dy:-9}],['L','ln','N',{dy:-9}],['L','le','E',{dy:-9}],['hn','a','M'],['hn','b','C'],['ln','c','M'],['ln','d','C'],['he','e','M'],['he','f','C'],['le','g','M'],['le','i','C']],info:[['hn','ln'],['he','le']],extra:V.t(308,116,'able, 1/3',{s:16,a:'end'})+V.t(308,210,'less able, 2/3',{s:16,a:'end'})+V.g('p0',V.t(184,164,'p = 0',{s:19,f:YE,w:700,a:'end'}))+V.g('q1',V.t(456,164,'q = 1',{s:19,f:YE,w:700,a:'start'}))});
V.doc('tree',[{svg:T.svg,vb:T.vb,w:660},{p:'The degree costs 4 to the able, 7 to the less able. A manager gets 10, a clerk 4.',cls:'mid',k:'a'},{tex:R`⟦h|\text{able: } 10-4=6>4⟧\qquad⟦l|\text{less able: } 10-7=3<4⟧`,size:26}],[
  B('Now add a very difficult degree. It teaches nothing, but it costs effort: ^four for the able person, seven for the other. The manager gets ten, the clerk gets four.',sh('a',c(0))),
  B('^Suppose that only the able person studies: E, and the other chooses N. ^Then the degree says everything. After E the firm believes that you are able, and gives M. ^After N it gives C.',all(fila(['ge:H>he','ge:L>ln'],c(0,2),1.4),sh('q1',c(1,1.8)),fila(['ge:he>e','ge:le>g'],c(1,4.5),.3),sh('p0',c(2)),fila(['ge:hn>b','ge:ln>d'],c(2,.8),.3))),
  B('^Does anybody want to change? The able person gets six with the degree, and four without it. ^The less able person gets four, and with the degree only three. Nobody changes: this is a separating equilibrium.',all(sh('h',c(0,1.5)),sh('l',c(1)),mk(['gp:e','gp:d'],'y',c(1,3))))
],{gap:12});
V.section('And if nobody studies?');
V.doc('pool',[{p:'Nobody studies: the firm still believes 1/3, and everybody is a clerk',cls:'mid',k:'a'},{p:'Somebody arrives with a degree. What does the firm believe?',cls:'mid',k:'b'},{tab:{k:'t',cell:48,cw:200,fs:20,head:['job after a degree','able person','equilibrium?'],side:['q above 2/5','q at most 2/5'],data:[['manager','6 > 4: studies','no'],['clerk','0 < 4: stays','yes']],hid:1}},{p:'<span class="pk">Pooling</span>: a belief about something that <em>never happens</em>',cls:'mid',k:'n'}],[
  B('^There is also a sad equilibrium. Nobody studies, and everybody is a clerk.',sh('a',c(0))),
  B('^But what if one person arrives with a degree? This was not expected, so Bayes\' rule says nothing, and the belief q is free. ^If q is above two fifths, the firm makes him a manager, and then the able person wants to study. It is not an equilibrium.',all(sh('b',c(0)),fila(['t:0,0','t:0,1','t:0,2'],c(1,1.5),1.5))),
  B('^If q is at most two fifths, he becomes a clerk anyway. The degree is only effort, and nobody studies. ^This is a pooling equilibrium, and a belief about something that never happens keeps it alive.',all(fila(['t:1,0','t:1,1','t:1,2'],c(0,1.5),1.4),sh('n',c(1)),mk(['t:1,2'],'g',c(1))))
],{gap:22});
V.section('Do not make the exam too easy');
const Pc=V.plot({W:430,H:330,x:[0,10],y:[0,10],xt:[0,4,6,10],yt:[0,5,6,7,10],xl:'cost for the able person',yl:'cost for the less able',extra:(X,Y)=>{const Z=(x0,y0,x1,y1,col)=>'<rect x="'+X(x0)+'" y="'+Y(y1)+'" width="'+(X(x1)-X(x0))+'" height="'+(Y(y0)-Y(y1))+'" fill="'+col+'" fill-opacity=".34"/>';return V.g('gz',Z(0,6,6,10,GR)+V.t(X(2.2),Y(8.6),'separates',{s:18,f:GR,w:700}))+V.g('oz',Z(0,0,6,6,OR)+V.t(X(2.6),Y(2.4),'both study',{s:18,f:OR,w:700}))+V.g('p7',V.cir(X(4),Y(7),9,YE))+V.g('p5',V.cir(X(4),Y(5),9,YE))}});
V.doc('cost',[{cols:[[{svg:Pc.svg,vb:Pc.vb,w:430}],[{p:'An easier exam: the cost for the less able falls from 7 to 5',cls:'ans',k:'a'},{tex:R`⟦b|10-5=5>4⟧`,size:30},{p:'He studies too: the degree proves nothing',cls:'ans',k:'d'},{p:'cost of the able ≤ 6 ≤ cost of the less able',cls:'ans',k:'e'}]],tpl:'1fr 1fr'}],[
  B('How difficult must the exam be? ^The manager gains six more than the clerk. ^So the degree separates when it costs at most six to the able person, and at least six to the other.',all(sh('gz',c(1)),sh('p7',c(1,2)),sh('e',c(1,2.5)))),
  B('^Now somebody wants an easier exam: for the less able person, five instead of seven. ^Then he studies too, because five is better than four. ^But if everybody has the degree, it proves nothing.',all(sh('a',c(0)),hi0('p7',c(0,2.5)),sh('p5',c(0,2.5)),sh('b',c(1)),sh('oz',c(2)),sh('d',c(2))))
]);
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'A signal works if it is <em>too expensive to imitate</em>.',cls:'mid',k:'a'},{p:'Without a signal, everybody is treated like the average.',cls:'mid',k:'b'},{p:'What you believe about surprises decides what happens every day.',cls:'mid',k:'d'}],[
  B('^In short. ^A signal works if it is too expensive to imitate. ^Without a signal, everybody is treated like the average. ^And what you believe about surprises decides what happens every day.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3)))),
  B('This was the last lesson of the course. Now go back to the challenges, and try them without looking at the text.')
],{gap:26});
})();
