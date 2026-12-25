/* Computational Microeconomics, lesson 23: the market for lemons (Topic 10-3-1). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila,mk}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd';
V.lesson({n:'m23',label:'Lesson 23',title:'Why does nobody buy a good used car?',subject:'Computational Microeconomics',poster:['map',.97]});
V.section('Peaches and lemons');
V.esame({kick:'Computational Microeconomics · lesson 23',title:'Why does nobody buy a good used car?',sub:'The market for lemons.',say:'Why does nobody buy a good used car? Because the seller knows something that you do not.'});
const car=(x,y,col,s)=>'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><path d="M2 20V14Q3 10 9 9L14 3H28L34 9Q41 10 42 14V20Z" fill="'+col+'"/><circle cx="12" cy="21" r="4.6" fill="#111" stroke="#ddd" stroke-width="1.6"/><circle cx="32" cy="21" r="4.6" fill="#111" stroke="#ddd" stroke-width="1.6"/></g>';
V.doc('game',[{cols:[[{svg:car(10,8,GR,3),vb:[150,86],w:150},{p:'<span class="gr">peach</span>',cls:'mid'}],[{svg:car(10,8,OR,3),vb:[150,86],w:150},{p:'<span class="or">lemon</span>',cls:'mid'}]]},{tab:{k:'t',cell:44,cw:170,fs:20,head:['peach','lemon'],side:['buyer\'s value','seller\'s value'],data:[['3000','1000'],['2000','0']]}},{p:'The seller knows which one it is. The buyer only knows q, the share of peaches.',cls:'mid',k:'n'}],[
  B('Jacob wants to buy a used Mustang from Francesco. It can be a peach, a good car, or a lemon, a bad one.'),
  B('^A peach is worth three thousand to Jacob, and two thousand to Francesco, who could keep it. A lemon is worth one thousand to Jacob, and nothing to Francesco. In both cases trade creates one thousand euros.',mk(['t:0,0','t:1,0'],'g',c(0,1))),
  B('^But only Francesco knows which car it is. Jacob knows only the share of peaches, q. And the price is fixed by the market.',sh('n',c(0)))
],{gap:18});
V.section('Only lemons, or both');
const cs=[...Array(10).keys()].map(i=>'<g data-k="'+(i<4?'pe':'le')+'">'+car(8+i*64,10,i<4?GR:OR,1.3)+'</g>').join('');
V.doc('eq',[{svg:cs,vb:[650,52],w:680},{tab:{k:'t',cell:46,cw:290,fs:19,head:['the seller','the buyer'],side:['only lemons','both'],data:[['p ≤ 2000: he keeps a peach','1000 − p ≥ 0'],['p ≥ 2000','1000 + 2000 q ≥ p']],hid:1}},{tex:R`⟦a|1000+2000\,q\ \ge\ 2000⟧⟦b|\quad\Leftrightarrow\quad q\ge\tfrac12⟧`,size:30}],[
  B('Suppose the price is fifteen hundred. ^Who has a peach keeps it. On the market only lemons are left, and for Jacob they are worth one thousand. He does not buy.',dim('pe',.18,c(0,1.2))),
  B('^First kind of equilibrium: only lemons are traded. The seller offers only lemons if the price is below two thousand. ^And Jacob, who knows it, accepts only below one thousand.',all(sh('t:0,0',c(0)),sh('t:0,1',c(1)))),
  B('^Second kind: both are traded. The price must be at least two thousand, or the peaches stay at home. ^And it cannot be more than the average value for Jacob.',all(V.und('pe',.18,c(0)),sh('t:1,0',c(0)),sh('t:1,1',c(1)))),
  B('^The two things are possible together only if q is at least one half. ^If the lemons are more than half, no price can sell a good car.',all(sh('a',c(0)),sh('b',c(1))))
],{gap:22});
const Pm=V.plot({W:440,H:370,x:[0,1],y:[0,3000],xt:[0,.5,1],yt:[0,1000,2000,3000],xl:'q, share of peaches',yl:'p, price',extra:(X,Y)=>{const P=v=>v.map(z=>X(z[0])+' '+Y(z[1])).join('L');return V.g('z1','<path d="M'+P([[0,0],[1,0],[1,1000],[0,1000]])+'Z" fill="'+OR+'" fill-opacity=".45"/>'+V.t(X(.5),Y(430),'only lemons',{s:19,w:600}))+V.g('z2','<path d="M'+P([[.5,2000],[1,2000],[1,3000]])+'Z" fill="'+GR+'" fill-opacity=".55"/>'+V.t(X(.84),Y(2150),'both',{s:19,w:600}))+V.g('z0',V.t(X(.3),Y(1450),'no trade',{s:19,f:'#9aa1a8'}))}});
V.doc('map',[{cols:[[{svg:Pm.svg,vb:Pm.vb,w:440}],[{p:'If q &lt; 1/2, only lemons can be traded',cls:'ans',k:'a'},{p:'Every trade is worth 1000 euros: the outcome is <b>inefficient</b>',cls:'ans',k:'b'},{p:'"No trade" is an equilibrium at every price',cls:'ans',k:'d'}]],tpl:'1.1fr 1fr'}],[
  B('Here is the whole map. ^Low prices: only lemons. ^High prices, with enough peaches: both. ^Everywhere else, nothing.',all(sh('z1',c(0)),sh('z2',c(1)),sh('z0',c(2)))),
  B('^With few peaches, the good cars are never traded, ^although every trade would create one thousand euros. It is inefficient, and it is nobody\'s fault: it is the information.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^And one more thing: no trade is always an equilibrium. If the other says no, my yes changes nothing.',sh('d',c(0)))
]);
V.section('Who knows?');
V.doc('who',[{tab:{k:'t',cell:52,cw:430,fs:19,side:['only the seller','nobody','both'],data:[['peaches can disappear'],['there is a good price: 2000 q ≤ p ≤ 1000 + 2000 q'],['two markets, a good price in each']],hid:1}},{p:'The problem is not ignorance. It is that only <em>one side</em> does not know.',cls:'mid',k:'n'},{p:'Adverse selection: the best leave first, the average gets worse',cls:'mid',k:'m'}],[
  B('^If only the seller knows, peaches can disappear. ^And if nobody knows? Then both think about the average, and there is always a price that is good for both. ^If both know, there are two markets, and each one has its own good prices.',all(sh('t:0,0',c(0)),mk('t:0,0','r',c(0,.3)),sh('t:1,0',c(1)),mk('t:1,0','g',c(1,.3)),sh('t:2,0',c(2)),mk('t:2,0','g',c(2,.3)))),
  B('^So the problem is not ignorance. The problem is that only one side does not know.',sh('n',c(0))),
  B('^It is called adverse selection: the best leave first, the average gets worse, the price goes down, and more of them leave. It happens in insurance too. The way out is to make quality visible: a warranty, a check, a reputation.',sh('m',c(0)))
],{gap:26});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'The price decides what you pay, and also <em>what you find</em>.',cls:'mid',k:'a'},{p:'With too many lemons, the peaches stay at home.',cls:'mid',k:'b'},{p:'One side knows more: some good trades are lost.',cls:'mid',k:'d'}],[
  B('^In short. ^The price decides what you pay, but also what you find. ^With too many lemons, the peaches stay at home. ^And when one side knows more, some good trades are lost. Next: the buyers make the offers. An auction.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
