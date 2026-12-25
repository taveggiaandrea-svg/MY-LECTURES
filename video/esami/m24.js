/* Computational Microeconomics, lesson 24: auctions (Topic 10-3-2). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila,mk}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd',RD='#fc6255';
V.lesson({n:'m24',label:'Lesson 24',title:'How much should you bid?',subject:'Computational Microeconomics',poster:['spa',.55]});
V.section('A painting and two buyers');
V.esame({kick:'Computational Microeconomics · lesson 24',title:'How much should you bid?',sub:'Second-price auctions, first-price auctions, and the winner\'s curse.',say:'How much should you bid at an auction? It depends on one thing only: who decides the price.'});
V.doc('env',[{p:'Two buyers. Values drawn at random from 0 to 900.',cls:'mid',k:'a'},{p:'Each one knows <em>only his own value</em>',cls:'mid',k:'b'},{cols:[[{p:'<span class="bl">second price</span><br>the highest bid wins, and pays the <b>other</b> bid',cls:'mid',k:'d'}],[{p:'<span class="pk">first price</span><br>the highest bid wins, and pays its <b>own</b> bid',cls:'mid',k:'e'}]]}],[
  B('^A lady sells a painting that is worth nothing to her. There are two buyers, and their values are random numbers from zero to nine hundred. ^Each buyer knows only his own value.',all(sh('a',c(0)),sh('b',c(1)))),
  B('Each one writes a bid in a closed envelope, and the highest bid wins. ^In the second price auction, the winner pays the bid of the other. ^In the first price auction, he pays his own.',all(sh('d',c(0)),sh('e',c(1))))
],{gap:30});
V.section('Second price: tell the truth');
const Ps=V.plot({W:600,H:330,x:[0,900],y:[-150,520],xt:[0,400,500,600,900],yt:[-100,0,250,500],xl:'bid of the other',yl:'your payoff',extra:(X,Y)=>{const P=(a,z)=>'<path d="M'+[[a,0],[a,500-a],[z,500-z],[z,0]].map(q=>X(q[0])+' '+Y(q[1])).join('L')+'Z" fill="'+RD+'" fill-opacity=".55"/>',L=(p,col,d)=>'<path d="M'+p.map(q=>X(q[0])+' '+Y(q[1])).join('L')+'" fill="none" stroke="'+col+'" stroke-width="4"'+(d?' stroke-dasharray="10 7"':'')+'/>';return V.l(X(0),Y(0),X(900),Y(0),'#7d838c',1.4)+V.g('lo',P(400,500)+L([[0,500],[400,100],[400,0],[900,0]],YE,1)+V.t(X(400)-8,Y(130)-12,'bid 400: you lose good auctions',{s:16,f:YE,a:'start'}))+V.g('hi',P(500,600)+L([[0,500],[600,-100],[600,0],[900,0]],YE,1)+V.t(X(610),Y(-90),'bid 600: you pay too much',{s:16,f:YE,a:'start'}))+V.g('tr',L([[0,500],[500,0],[900,0]],'#fff')+V.t(X(90),Y(450)-12,'bid 500, your value',{s:16,a:'start'}))}});
V.doc('spa',[{p:'Your value is 500',cls:'kick'},{svg:Ps.svg,vb:Ps.vb,w:620},{p:'Bidding your value is <em>never worse</em>, whatever the other does',cls:'mid',k:'n'}],[
  B('Second price. The painting is worth five hundred to you. ^If you bid five hundred, you win when the other bids less, and you gain the difference.',sh('tr',c(0))),
  B('^A friend says: bid four hundred, you will pay less. No: the price is decided by the other. ^You only lose the auctions in between, where you would have gained.',sh('lo',c(0,2.5))),
  B('^Another friend says: bid six hundred, you will win more often. Yes, but only when the other bids more than five hundred. You win, and you pay too much.',all(hi0('lo',c(0)),sh('hi',c(0,2.5)))),
  B('^So the truth is never worse, whatever the other does. It is weakly dominant, and you do not need to know anything about him.',all(hi0('hi',c(0)),sh('n',c(0))))
],{gap:12});
V.section('First price: bid one half');
const fx=x=>(600-x)*Math.min(1,x/450),Pf=V.plot({W:460,H:300,x:[0,650],y:[0,230],xt:[0,150,300,450,600],yt:[0,100,200],xl:'your bid x (value 600)',yl:'expected payoff',curves:[{k:'cv',d:[...Array(61).keys()].map(i=>[i*10,fx(i*10)]),c:PK,w:3.8}],pts:[{k:'mx',x:300,y:200,c:YE,r:9,l:'300',s:19}]});
V.doc('fpa',[{cols:[[{svg:Pf.svg,vb:Pf.vb,w:450}],[{p:'If the other bids half of his value, x wins with probability x / 450',cls:'ans',k:'a'},{tex:R`⟦b|(v-x)\cdot\frac{x}{450}⟧`,size:30},{tex:R`⟦d|b(v)=\frac{v}{2}⟧`,size:36}]],tpl:'1.15fr 1fr'}],[
  B('First price. Now the winner pays what he wrote. If you bid your value, you never gain anything. You must bid less. But if you bid too little, you rarely win.'),
  B('^Suppose the other bids half of his value. Then his bid is a random number from zero to four hundred and fifty, ^and your expected payoff is this: what you gain if you win, times the probability to win.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^It is a parabola. ^The best bid is one half of your value. ^So if both bid one half, nobody wants to change: it is a Bayesian Nash equilibrium.',all(traccia('cv',c(0),1.8),sh('mx',c(1)),sh('d',c(2))))
]);
V.section('Which one is better for the seller?');
V.doc('rev',[{tab:{k:'t',cell:46,cw:190,fs:20,head:['first price','second price'],side:['values 800 and 200','values 600 and 500','on average'],data:[['400','200'],['300','500'],['300','300']],hid:1}},{p:'The highest value is on average 600. The first price gives half of it, the second price gives the lowest value: 300.',cls:'mid',k:'n'},{p:'<em>Revenue equivalence</em>',cls:'big',k:'m'}],[
  B('And for the seller? ^With values eight hundred and two hundred, the first price gives four hundred, the second price two hundred. ^With six hundred and five hundred, it is the opposite.',all(fila(['t:0,0','t:0,1'],c(0,1.5),.8),fila(['t:1,0','t:1,1'],c(1,1),.8))),
  B('^On average they are equal: three hundred. ^The highest of the two values is on average six hundred, and the winner bids one half. The lowest is on average one half of the highest.',all(sh(['t:2,0','t:2,1'],c(0)),mk(['t:2,0','t:2,1'],'g',c(0,.5)),sh('n',c(1)))),
  B('^This is called revenue equivalence.',sh('m',c(0)))
],{gap:24});
V.section('The winner\'s curse');
const Xo=v=>330+(v-500)*2.7,est=[448,476,509,533,566];
V.doc('curse',[{p:'An oil field: the same value for everybody, and nobody knows it',cls:'mid'},{svg:V.l(40,80,620,80,'#7d838c',1.6)+V.l(Xo(500),34,Xo(500),96,'#fff',2.4)+V.t(Xo(500),26,'true value',{s:17})+est.map((e,i)=>V.g('e'+i,V.cir(Xo(e),80,i===4?10:8,i===4?YE:'#9aa3a9'))).join('')+V.g('w',V.t(Xo(566),116,'the winner',{s:18,f:YE,w:600})),vb:[660,128],w:680},{p:'Who wins? The one who made the largest mistake upwards',cls:'mid',k:'n'},{p:'Before you bid, ask: how much is it worth, <em>given that I win</em>?',cls:'mid',k:'m'}],[
  B('For the painting, each one knows his own value. But think of an oil field: it is worth the same for everybody, and nobody knows how much. ^Each company has an estimate, some too low, some too high.',fila(['e0','e1','e2','e3','e4'],c(0),.4)),
  B('^Who wins? The company with the highest estimate, that is, the one with the largest mistake.',all(sh('w',c(0)),sh('n',c(0,1.5)))),
  B('^Winning is a piece of news: the others thought it was worth less. So before you bid, ask how much it is worth, given that you win, and lower your bid.',sh('m',c(0)))
],{gap:22});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'The others decide the price? Tell the truth.',cls:'mid',k:'a'},{p:'You decide the price? Bid less: with two buyers, one half.',cls:'mid',k:'b'},{p:'Same value for everybody? Winning is a warning.',cls:'mid',k:'d'}],[
  B('^In short. ^If the others decide the price, tell the truth. ^If you decide the price, bid less: with two buyers and random values, one half. ^And if the value is the same for everybody, winning is a warning. Next: how to change your mind when you see a new fact.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
