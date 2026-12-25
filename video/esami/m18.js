/* Computational Microeconomics, lesson 18: Stackelberg, entry, limit capacity (Topic 9-2, applications). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd';
V.lesson({n:'m18',label:'Lesson 18',title:'Is it better to move first?',subject:'Computational Microeconomics',poster:['lead',.97]});
V.section('The leader and the follower');
V.esame({kick:'Computational Microeconomics · lesson 18',title:'Is it better to move first?',sub:'Stackelberg, commitment, entry, and a factory that is too large.',say:'Is it better to move first? Sometimes yes, but not for the reason that you may think.'});
const f=x=>(900-x)*x/2000,Pl=V.plot({W:470,H:290,x:[0,900],y:[0,115],xt:[0,300,450,600,900],yt:[0,50,100],xl:'q₁, quantity of the leader',yl:'profit of firm 1, thousands',curves:[{k:'cv',d:[...Array(91).keys()].map(i=>[i*10,f(i*10)]),c:PK,w:3.6},{k:'co',d:[[0,90],[900,90]],c:'#fff',w:2,dash:'8 7'}],pts:[{k:'mx',x:450,y:101.25,c:YE,r:9,l:'450',s:18}],extra:(X,Y)=>V.g('ct',V.t(X(890),Y(90)+18,'at the same time: 90',{s:14.5,a:'end',f:'#ddd'}))});
V.doc('lead',[{tex:R`⟦a|\textcolor{#58c4dd}{s_2^*}(q_1)=\max\left\{0,\tfrac{900-q_1}{2}\right\}⟧⟦b|\quad\Rightarrow\quad u_1=\tfrac{(900-q_1)\,q_1}{2}⟧`,size:26},{cols:[[{svg:Pl.svg,vb:Pl.vb,w:460}],[{tab:{k:'t',cell:36,cw:88,fs:17,head:['same time','1 first'],side:['firm 1','firm 2','price','profit 1','profit 2'],data:[['300','450'],['300','225'],['400','325'],['90,000','101,250'],['90,000','50,625']],hid:1}}]],tpl:'1.2fr 1fr'}],[
  B('Take the two brick firms again. When they choose at the same time, they produce three hundred each. ^Now firm one decides first, in public, and cannot change. Firm two sees the quantity, and then chooses. We start from the end. ^For every quantity it may see, firm two plays its best response.',sh('a',c(1))),
  B('^Firm one knows it, and puts this answer inside its own profit. ^Here is the profit, as a function of the first quantity. ^The best is four hundred and fifty, and firm two answers with two hundred and twenty five.',all(sh('b',c(0)),traccia('cv',c(1),1.8),sh('mx',c(2)))),
  B('^Compare. The first firm earns more, the second much less, ^and the customers buy more bricks at a lower price.',all(sh(['co','ct'],c(0)),fila(['t:0,0','t:0,1','t:1,0','t:1,1','t:3,0','t:3,1','t:4,0','t:4,1'],c(0),.3),sh(['t:2,0','t:2,1'],c(1)),V.mk(['t:3,1'],'g',c(0,3)),V.mk(['t:4,1'],'r',c(0,3.6)))),
  B('Careful with the equilibrium. It is four hundred and fifty, together with the whole answer of firm two: what it would do after every possible quantity, not only the one that it sees.')
],{gap:18});
V.section('Commitment');
const PP=[[450,225],[337.5,225],[337.5,281.25],[309.4,281.25],[309.4,295.3],[302.3,295.3],[302.3,298.8]],Pi=V.plot({W:430,H:360,x:[150,480],y:[150,480],xt:[225,300,375,450],yt:[225,300,375,450],xl:'q₁',yl:'q₂',curves:[{k:'r1',d:[[375,150],[210,480]],c:PK,w:3,h:0},{k:'r2',d:[[150,375],[480,210]],c:BL,w:3,h:0}],pts:[{k:'st',x:450,y:225,c:'#fff',r:7,l:'450, 225',dy:26,s:16,dx:-12},{k:'en',x:300,y:300,c:YE,r:9,l:'300, 300',dx:46,dy:-10,s:17}],extra:(X,Y)=>PP.slice(1).map((p,i)=>V.g('s'+i,V.fr(X(PP[i][0]),Y(PP[i][1]),X(p[0]),Y(p[1]),i%2?BL:PK,{b:0,w:3.4,h:11}))).join('')});
V.doc('comm',[{cols:[[{svg:Pi.svg,vb:Pi.vb,w:420}],[{p:'Best response to 225: <em>337.5</em>, not 450',cls:'ans',k:'a'},{p:'If firm 1 could change its mind, they would go back to 300 and 300',cls:'ans',k:'b'},{p:'The advantage is not speaking first. It is <em>not being able to go back</em>.',cls:'ans',k:'d'}]],tpl:'1.05fr 1fr'}],[
  B('^Firm two knows more than before, and it is worse off. How is it possible? Because firm one knows that the quantity will be seen, and uses it. ^But look: after firm two has chosen two hundred and twenty five, is firm one happy with four hundred and fifty?',sh('st',c(0))),
  B('^No. The best response is three hundred and thirty seven. ^If it could change, firm two would change too, and so on, back to three hundred each.',all(sh('a',c(0)),sh('s0',c(0,2)),fila(['s1','s2','s3','s4','s5'],c(1,1),.7),sh(['en','b'],c(1,4.6)))),
  B('^So the advantage is not speaking first. It is not being able to go back. An announcement that you can change is worth nothing. And it is not always an advantage: try to move first at rock, paper, scissors.',sh('d',c(0)))
]);
V.section('To enter or not');
const T1=V.alb({k:'t',W:560,H:220,N:{a:{x:60,y:110,p:'E'},b:{x:280,y:50,pay:['64/9 − c','64/9']},o:{x:280,y:172,pay:['0','16']}},E:[['a','b','enter'],['a','o','stay out']]});
V.doc('ent',[{p:'Price '+K('8-q')+', no production cost. To enter, E pays a fixed cost c.',cls:'mid'},{svg:T1.svg,vb:T1.vb,w:620},{tex:R`⟦a|\text{enter if } c<\tfrac{64}{9}\approx 7.11⟧`,size:30}],[
  B('Now a market where somebody is already inside. To enter, the new firm pays a fixed cost, c. ^Start from the end. If it stays out, the other is a monopolist: it produces four, and earns sixteen.',sh('te:a>o',c(0))),
  B('^If it enters, they choose at the same time, like Cournot: eight thirds each, and each one collects sixty four ninths. Then the new firm pays c.',all(hi0('te:a>o',c(0)),sh('te:a>b',c(0)))),
  B('^So it enters when c is less than sixty four ninths, about seven point one. The decision depends on what will happen later.',sh('a',c(0)))
],{gap:22});
V.section('A factory that is too large');
const T2=V.alb({k:'q',W:600,H:310,N:{r:{x:54,y:155,p:'I'},g:{x:240,y:76,p:'E'},s:{x:240,y:234,p:'E',dy:30},a:{x:430,y:32,pay:['30,000','0']},b:{x:430,y:122,pay:['−9,375','−1,250']},d:{x:430,y:190,pay:['32,500','0']},e:{x:430,y:280,pay:['10,000','10,000']}},E:[['r','g','large'],['r','s','small'],['g','a','out'],['g','b','in'],['s','d','out'],['s','e','in']]});
V.doc('cap',[{svg:T2.svg.replace(/(>[IE]<)/g,'$1'),vb:T2.vb,w:640},{stack:[{k:'n1',rows:[{p:'Small: 35,000 euros, at most 150 units. Large: 60,000 euros, no limit.',cls:'mid'}]},{k:'n2',rows:[{p:'Alone, firm I would build small: 32,500 is more than 30,000',cls:'mid'}]}]}],[
  B('What if the firm inside can do something before? It builds a factory. ^Small, cheap, at most one hundred and fifty units. Or large, expensive, without limits. Then E looks, and decides. Here are the profits, once the quantities are chosen in each case.',sh('n1',c(0))),
  B('^After the large factory, E would lose twelve hundred and fifty by entering. It stays out. ^After the small one, it enters, and earns ten thousand.',all(sh('qe:g>a',c(0)),dim(['qs:g>b','qp:b'],.25,c(0,1)),sh('qe:s>e',c(1)),dim(['qs:s>d','qp:d'],.25,c(1,1)))),
  B('^So firm I compares thirty thousand with ten thousand, and builds the large one. ^But alone, without any threat of entry, it would build the small one. The factory is too large to produce, and it is the right size to scare.',all(sh('qe:r>g',c(0)),hi0('n1',c(1),.3),sh('n2',c(1,.3)),V.und('qp:d',.25,c(1)))),
  B('And it works because it is concrete, not words. Once it is built, producing a lot is really convenient. This is a credible threat.')
],{gap:16});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'The leader looks ahead, and uses the answer of the follower.',cls:'mid',k:'a'},{p:'The value is in the <em>commitment</em>: visible, and impossible to undo.',cls:'mid',k:'b'},{p:'An investment can be made only to keep others out.',cls:'mid',k:'d'}],[
  B('^In short. ^The leader looks ahead, and uses the answer of the follower. ^The value is in the commitment: a move that everybody sees, and that nobody can undo. ^And sometimes an investment is there only to keep the others out. Next: two people have to share a cake.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
