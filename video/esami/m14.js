/* Computational Microeconomics, lesson 14: rationalizability, the location game, the partnership game (Topics 7-2 and 7-3). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd';
V.lesson({n:'m14',label:'Lesson 14',title:'How far does "I know that you know" go?',subject:'Computational Microeconomics',poster:['elim',.95]});
V.section('A number below seventy');
V.esame({kick:'Computational Microeconomics · lesson 14',title:'How far does "I know that you know" go?',sub:'Rationalizability, two booths on a beach, two partners in a firm.',say:'How far does, I know that you know, really go? In this lesson we follow it to the end.'});
const X=v=>40+v*6.2,row=(y,v,k,t)=>V.g(k,'<rect x="40" y="'+y+'" width="'+(v*6.2)+'" height="26" rx="5" fill="'+BL+'" fill-opacity=".55"/>'+V.t(X(v)+10,y+19,t,{s:18,a:'start',f:'#fff'}));
V.doc('seventy',[{p:'Write a number from 0 to 100. The closest to <em>70% of the average</em> wins.',cls:'mid'},
  {svg:row(10,100,'r0','100')+row(48,70,'r1','70')+row(86,49,'r2','49')+row(124,34.3,'r3','34.3')+row(162,24.01,'r4','24')+V.g('z',V.t(46,216,'… 0',{s:22,f:YE,a:'start',w:600})),vb:[720,226],w:680},
  {p:'In class: averages from 16 to 35, winners from 12.5 to 25',cls:'mid',k:'n'}],[
  B('A game that the professor plays in class every year. Everybody writes a number from zero to one hundred, and the closest to seventy percent of the average wins. ^The average is at most one hundred.',sh('r0',c(0))),
  B('^So writing more than seventy never helps. ^But then nobody goes above seventy, and more than forty nine is useless. ^Then thirty four, ^then twenty four, ^and so on, down to zero.',all(sh('r1',c(0)),sh('r2',c(1)),sh('r3',c(2)),sh('r4',c(3)),sh('z',c(4)))),
  B('^In real classrooms the winner is between twelve and twenty five. People do two or three steps, not infinitely many. Today we study the theory with all the steps.',sh('n',c(0)))
]);
V.section('Delete, then look again');
const Ge=V.matr({k:'e',rows:['A','B'],cols:['X','Y','Z'],cells:[[[3,3],[0,5],[0,4]],[[0,0],[3,1],[1,2]]],cw:112,rh:64,fs:24,n1:'1',n2:'player 2'});
V.doc('elim',[{svg:Ge.svg,vb:Ge.vb,w:470},{stack:[{k:'s1',rows:[{p:'Round 1: she is rational',cls:'mid'}]},{k:'s2',rows:[{p:'Round 2: you know that she is rational',cls:'mid'}]},{k:'s3',rows:[{p:'Round 3: she knows that you know that she is rational',cls:'mid'}]},{k:'s4',rows:[{p:'Only (B, Z) is <em>rationalizable</em>',cls:'mid'}]}]}],[
  B('You are player one. Neither of your rows is dominated: A is better against X, B is better against Y. Is that all? No. Put yourself in her shoes, and look at the blue numbers.'),
  B('^For her, Y beats X: five against three, one against zero. She will never play X. This only needs one thing: she is rational.',all(sh('s1',c(0)),sh('exc:0',c(0,4)))),
  B('^You know it. So the column is gone, and against Y and Z your row A gives zero, always less than B. Delete A.',all(hi0('s1',c(0),.3),sh('s2',c(0,.3)),sh('exr:0',c(0,4)))),
  B('^And she knows that you know. So she expects B, and against B the best is Z: two instead of one.',all(hi0('s2',c(0),.3),sh('s3',c(0,.3)),sh('exc:1',c(0,3.5)))),
  B('^One outcome is left: B, Z. Funny: with A and X they would both get three. Once more, two rational players end in a bad place.',all(hi0('s3',c(0),.3),sh('s4',c(0,.3)),sh('eg:1,2',c(0)),sh('eh:0,0',c(0,4))))
]);
V.doc('def',[{p:'Iterated removal of strictly dominated strategies',cls:'big',k:'t'},{tex:R`⟦a|S\;\supseteq\;R^1⟧⟦b|\;\supseteq\;R^2⟧⟦d|\;\supseteq\;R^3\;\supseteq\cdots⟧⟦e|\;\to\;R⟧`,size:32},{p:'R: the <em>rationalizable</em> strategies',cls:'mid',k:'f'},{p:'rationality is <em>common knowledge</em>: everybody knows that everybody knows, without end',cls:'mid',k:'g'}],[
  B('^This is the procedure. Delete all the strictly dominated strategies, also those dominated by a mix. ^You get R one. ^In the smaller game, delete again: R two. ^And so on, until nothing can be deleted. The order does not matter.',all(sh('t',c(0)),sh('a',c(1)),sh('b',c(2)),sh('d',c(3)))),
  B('^What survives is called rationalizable. ^It is exactly what can happen when rationality is common knowledge.',all(sh(['e','f'],c(0)),sh('g',c(1))))
],{gap:28});
const Gs=V.matr({k:'s',rows:['A','B'],cols:['A','B'],cells:[[[2,1],[0,0]],[[0,0],[1,2]]],cw:110,rh:62,fs:24,n1:'1',n2:'player 2'});
V.doc('bos',[{cols:[[{svg:Gs.svg,vb:Gs.vb,w:360}],[{p:'1 expects A, and plays A',cls:'ans',k:'a'},{p:'2 expects B, and plays B',cls:'ans',k:'b'},{p:'Both are reasonable. Both get 0.',cls:'ans',k:'d'}]],tpl:'1fr 1fr'},{p:'Beliefs must be reasonable, not <em>correct</em>: strategic uncertainty',cls:'mid',k:'n'}],[
  B('Often the procedure deletes nothing. In the battle of the sexes, every strategy is a best response to some belief. So everything is rationalizable.'),
  B('^Player one expects A, and plays A. ^Player two expects B, and plays B. ^Each of them is perfectly rational, and they get zero.',all(sh('a',c(0)),sh('b',c(1)),sh(['d','sh:0,1'],c(2)))),
  B('^The theory asks for reasonable beliefs, not for correct ones. Watson calls this the second strategic tension. The next lesson will fix it.',sh('n',c(0)))
]);
V.section('Two booths on a beach');
const cel=(r)=>30+(r-1)*70,omb=(k,x,col,t)=>'<g data-k="'+k+'"><path d="M'+(x-22)+' 62q22 -30 44 0z" fill="'+col+'"/>'+V.l(x,60,x,90,col,3.4)+V.t(x,30,t,{s:17,f:col,w:700})+'</g>';
const spg=[...Array(9).keys()].map(i=>{const r=i+1;return '<rect x="'+cel(r)+'" y="94" width="66" height="50" rx="7" fill="#1b2125" stroke="#4a5359"/>'+V.g('c'+r,'<rect x="'+cel(r)+'" y="94" width="66" height="50" rx="7" fill="'+PK+'" fill-opacity=".55"/>')+V.g('p'+r,'<rect x="'+cel(r)+'" y="94" width="66" height="50" rx="7" fill="'+BL+'" fill-opacity=".55"/>')+V.t(cel(r)+33,126,r,{s:20})+V.g('x'+r,V.l(cel(r)+8,119,cel(r)+58,119,'#fc6255',4.5))+V.g('o'+r,'<rect x="'+cel(r)+'" y="94" width="66" height="50" rx="7" fill="none" stroke="'+GR+'" stroke-width="4"/>')}).join('');
V.doc('beach',[{svg:spg+omb('C',cel(2)+33,PK,'Chris')+omb('P',cel(5)+33,BL,'Pat'),vb:[690,150],w:800},{cols:[[{p:'<span class="pk">Chris: 30 dollars</span>',cls:'mid',k:'uc'}],[{p:'<span class="bl">Pat: 60 dollars</span>',cls:'mid',k:'up'}]]},{stack:[{k:'t1',rows:[{p:'Forty customers per region, 25 cents each: one region is worth 10 dollars',cls:'mid'}]},{k:'t2',rows:[{p:'Against every position, 2 earns more than 1, and 8 more than 9',cls:'mid'}]},{k:'t3',rows:[{p:'2 was a best response only to 1. Now 1 is gone.',cls:'mid'}]},{k:'t4',rows:[{p:'The only rationalizable outcome: (5, 5)',cls:'mid'}]}]}],[
  B('A beach with nine regions, and two sellers: Chris and Pat. Same drink, same price. ^In each region there are forty customers, and they walk to the closest booth. Where do you put yours?',sh('t1',c(0))),
  B('^With Chris in two and Pat in five, Chris takes regions one, two, three: ^thirty dollars. ^Pat takes the other six: sixty.',all(fila(['c1','c2','c3'],c(0,1.5),.4),sh('uc',c(1)),fila(['p4','p5','p6','p7','p8','p9'],c(2),.2),sh('up',c(2)))),
  B('^Now delete. Is it ever a good idea to stay at the edge? No. Whatever the other does, two is better than one, and eight is better than nine.',all(hi0(['c1','c2','c3','p4','p5','p6','p7','p8','p9','uc','up','t1'],c(0)),dim(['C','P'],0,c(0)),sh('t2',c(0,.5)),sh(['x1','x9'],c(0,4.5)))),
  B('^And position two? It is the best response to a rival in one. But one is gone, so two has no reason any more. Delete two and eight. ^Then three and seven. ^Then four and six.',all(hi0('t2',c(0),.3),sh('t3',c(0,.3)),sh(['x2','x8'],c(0,5.5)),sh(['x3','x7'],c(1)),sh(['x4','x6'],c(2)))),
  B('^Only the centre is left. Both sellers stand side by side in five. The same logic explains petrol stations that face each other, and politicians who end up saying the same things.',all(hi0('t3',c(0),.3),sh('t4',c(0,.3)),sh('o5',c(0))))
]);
V.section('Two partners, infinitely many rounds');
V.doc('part',[{tex:R`u_1(x,y)=2(x+y+cxy)-x^2`,size:28},{p:'Each one gets half of the profit, and pays all of his own effort',cls:'mid',k:'a'},{tex:R`⟦b|2+2c\,\bar y-2x=0⟧⟦d|\quad\Rightarrow\quad BR_1(\bar y)=1+c\,\bar y⟧`,size:28},{p:'The more I expect from you, the more I work: <em>strategic complementarities</em>',cls:'mid',k:'e'}],[
  B('Now the strategies are numbers. Two partners choose their effort, x and y, from zero to four. The efforts help each other: that is the term c x y. ^They share the profit equally, but each one pays the whole cost of his own effort.',sh('a',c(0))),
  B('^Take the derivative and set it to zero. Only the average effort that I expect matters. ^The best response is one, plus c times that average. ^If I expect more from you, I work more.',all(sh('b',c(0)),sh('d',c(1)),sh('e',c(2))))
],{gap:24});
const sq=[[0,4],[1,1.8],[1.2,1.36],[1.24,1.272]],Ps=V.plot({W:430,H:400,x:[0,4.15],y:[0,4.15],xt:[0,1,2,3,4],yt:[0,1,2,3,4],xl:'x, effort of partner 1',yl:'y, effort of partner 2',curves:[{k:'b1',d:[[1,0],[1.83,4.15]],c:PK,w:3.4,h:0},{k:'b2',d:[[0,1],[4.15,1.83]],c:BL,w:3.4,h:0}],extra:(X,Y)=>sq.map(([a,b],i)=>V.g('q'+i,'<rect x="'+X(a)+'" y="'+Y(b)+'" width="'+(X(b)-X(a))+'" height="'+(Y(a)-Y(b))+'" fill="'+YE+'" fill-opacity="'+(.12+i*.12)+'" stroke="'+YE+'" stroke-width="2.2"/>')).join('')+V.t(X(1.75)+26,Y(3.6),'BR₁',{s:18,f:PK,w:700})+V.t(X(3.6),Y(1.72)-12,'BR₂',{s:18,f:BL,w:700})});
V.doc('sq',[{cols:[[{svg:Ps.svg,vb:Ps.vb,w:400}],[{p:'c = 1/5',cls:'mid'},{tab:{k:'t',cell:36,cw:170,fs:18,side:['start','round 1','round 2','round 3','limit'],data:[['0 to 4'],['1 to 1.8'],['1.2 to 1.36'],['1.24 to 1.272'],['1.25']],hid:1}},{tex:R`⟦z|x^*=y^*=\frac{1}{1-c}⟧`,size:26}]],tpl:'1.05fr 1fr'}],[
  B('Take c equal to one fifth. ^At the beginning each effort is between zero and four.',sh(['q0','t:0,0'],c(0))),
  B('^Apply the best response to the two ends: one, and one point eight. Everything outside is dominated. ^Again: from one point two, to one point three six. ^And again.',all(sh(['q1','t:1,0'],c(0)),sh(['q2','t:2,0'],c(1)),sh(['q3','t:3,0'],c(2)))),
  B('^At each round the side of the square is multiplied by c. It closes on the crossing point: one over one minus c, that is one and a quarter. But only in the limit.',sh(['t:4,0','z'],c(0)))
]);
const ff=e=>4*e-.6*e*e,Pe=V.plot({W:470,H:300,x:[0,4],y:[0,7.6],xt:[0,1,2,3,4],yt:[0,2,4,6],xl:'effort of both partners',yl:'payoff of each',curves:[{k:'cv',d:[...Array(81).keys()].map(i=>[i/20,ff(i/20)]),c:YE,w:3.4,h:0}],pts:[{k:'p1',x:1.25,y:ff(1.25),c:PK,r:8,l:'1.25',dx:-26,s:17},{k:'p2',x:10/3,y:ff(10/3),c:GR,r:8,l:'3.33',s:17}]});
V.doc('eff',[{cols:[[{svg:Pe.svg,vb:Pe.vb,w:460}],[{tex:R`⟦a|\frac{1}{1-c}⟧⟦b|\;<\;\frac{2}{1-2c}⟧`,size:34},{p:'I create one more euro: half goes to you, but the effort is all mine',cls:'mid',k:'n'}]],tpl:'1.1fr 1fr'}],[
  B('^Is it a good result? At one point two five each partner gets about four. ^If both worked more, up to three point three three, each would get six point seven.',all(sh(['p1','a'],c(0)),sh(['p2','b'],c(1)))),
  B('^Why does it not happen? Of each extra euro that my work creates, half goes to my partner. But the effort is all mine. Without a contract that can be enforced, I count only my half.',sh('n',c(0)))
]);
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Delete dominated strategies, look at the smaller game, repeat.',cls:'mid',k:'a'},{p:'What survives is <em>rationalizable</em>: common knowledge of rationality.',cls:'mid',k:'b'},{p:'Sometimes one outcome is left. Sometimes everything.',cls:'mid',k:'d'}],[
  B('^In short. ^Delete the dominated strategies, look at the smaller game, and repeat. ^What survives is rationalizable. ^Sometimes only one outcome is left, as on the beach. Sometimes everything is left, as in the battle of the sexes. For those games we need a stronger idea: Nash equilibrium.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
