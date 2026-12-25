/* Computational Microeconomics, lesson 21: repeated games and reputation (Topic 9-4). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila,mk}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd',RD='#fc6255';
V.lesson({n:'m21',label:'Lesson 21',title:'Why cooperate, if today it is better to defect?',subject:'Computational Microeconomics',poster:['grim',.97]});
V.section('A prize and a punishment');
V.esame({kick:'Computational Microeconomics · lesson 21',title:'Why cooperate, if today it is better to defect?',sub:'Repeated games, and the value of tomorrow.',say:'Why cooperate, if today it is better to defect? Because tomorrow we meet again.'});
const G1=V.matr({k:'a',rows:['A','B'],cols:['X','Y','Z'],cells:[[[4,3],[0,0],[1,4]],[[0,0],[2,1],[0,0]]],cw:88,rh:56,fs:21}),G2=V.matr({k:'b',rows:['A','B'],cols:['X','Y','Z'],cells:[[[5,7],[2,1],[3,5]],[[1,4],[4,2],[2,1]]],cw:88,rh:56,fs:21});
V.doc('twod',[{cols:[[{p:'one day',cls:'p'},{svg:G1.svg,vb:G1.vb,w:320}],[{p:'day 1 + day 2',cls:'p',k:'t2'},{svg:G2.svg,vb:G2.vb,w:320,k:'g2'}]]},{p:'If player 2 plays X: tomorrow (A, Z). Otherwise: tomorrow (B, Y).',cls:'mid',k:'r'},{p:'Both are equilibria: the prize and the punishment are <em>credible</em>',cls:'mid',k:'n'}],[
  B('This game is played for two days, and everybody sees what happened on the first. In one day only, A, X is impossible: against A, player two prefers Z. ^There are two pure equilibria: A, Z and B, Y.',all(sh('ah:0,0',c(0,-3)),sh(['ag:0,2','ag:1,1'],c(0)))),
  B('^But the second day can be a prize or a punishment. Here is a rule. If player two plays X today, tomorrow we play A, Z, that gives her four. If not, B, Y, that gives her one.',sh('r',c(0))),
  B('^Add the second day to the first. ^Now A, X is an equilibrium. Moving to Z, she would gain one today, and lose three tomorrow.',all(sh(['t2','g2'],c(0)),sh('bg:0,0',c(1)))),
  B('^And the threat is credible, because both plans for the second day are equilibria. It works because there are two of them. With only one, there would be nothing to promise.',sh('n',c(0)))
],{gap:18});
V.section('When the last day is known');
const bx=[...Array(8).keys()].map(i=>'<rect x="'+(14+i*84)+'" y="20" width="74" height="60" rx="10" fill="#12171b" stroke="#4a5359" stroke-width="1.6"/>'+V.t(51+i*84,11,'day '+(i+1),{s:14,f:'#9aa1a8'})+V.g('d'+i,'<rect x="'+(14+i*84)+'" y="20" width="74" height="60" rx="10" fill="#46201c" stroke="'+RD+'" stroke-width="2"/>'+V.t(51+i*84,59,'D, D',{s:20,w:600}))).join('');
V.doc('last',[{svg:bx,vb:[690,86],w:740},{p:'One stage equilibrium + a known last day = the same bad outcome every day',cls:'mid',k:'n'}],[
  B('The prisoners\' dilemma has only one equilibrium: defect. Repeat it eight times. ^On the last day there is no tomorrow, so both defect.',sh('d7',c(0))),
  B('^Then, on the day before, nothing that I do can change the last day. They defect. ^And so on, back to the first day.',all(sh('d6',c(0)),fila(['d5','d4','d3','d2','d1','d0'],c(1),.35),sh('n',c(1,1.6))))
],{gap:30});
V.section('Without a last day');
const D=1/3,yb=v=>220-v*44,brs=[...Array(8).keys()].map(t=>{const k=Math.pow(.6,t),x=40+t*76,a=3*k,b=(t?1:4)*k;return '<rect data-k="c" x="'+x+'" y="'+yb(a)+'" width="30" height="'+(220-yb(a))+'" rx="4" fill="'+GR+'"/><rect data-k="t" data-h x="'+(x+33)+'" y="'+yb(b)+'" width="30" height="'+(220-yb(b))+'" rx="4" fill="'+RD+'"/>'+V.t(x+31,242,t+1,{s:15,f:'#9aa1a8'})}).join('');
V.doc('grim',[{p:'<b>Grim trigger</b>: cooperate as long as everybody has cooperated. After one defection, defect forever.',cls:'mid',k:'g'},{cols:[[{svg:brs+V.l(30,220,650,220,'#fff',1.6),vb:[660,250],w:460}],[{tex:R`⟦a|\textcolor{#83c167}{\frac{3}{1-\delta}}⟧⟦b|\;\ge\;\textcolor{#fc6255}{4+\frac{\delta}{1-\delta}}⟧`,size:30},{tex:R`⟦d|\delta\ge\tfrac13⟧`,size:36}]],tpl:'1.25fr 1fr'}],[
  B('Now take the last day away. The game goes on, and tomorrow is worth delta times today. ^Grim trigger is a simple strategy: cooperate as long as everybody has cooperated. After one defection, defect forever.',sh('g',c(0))),
  B('^If you cooperate, you get three every day. A constant payment is worth three divided by one minus delta. ^If you defect, you get four today, and then one forever.',all(sh('a',c(0,3)),sh('t',c(1)),sh('b',c(1,2)))),
  B('^Cooperation wins when delta is at least one third. ^And the punishment is credible: if the other defects, defecting is your best response. You do not need to be good. You only need to care enough about tomorrow.',sh('d',c(0)))
],{gap:22});
const Pf=V.plot({W:400,H:360,x:[-.2,4.4],y:[-.2,4.4],xt:[0,1,2,3,4],yt:[0,1,2,3,4],xl:'average of player 1',yl:'average of player 2',extra:(X,Y)=>{const P=v=>v.map(p=>X(p[0])+' '+Y(p[1])).join('L');return '<path d="M'+P([[0,4],[3,3],[4,0],[1,1]])+'Z" fill="#26323a" stroke="#8fa0aa" stroke-width="1.6"/>'+V.g('ok','<path d="M'+P([[1,1],[1,11/3],[3,3],[11/3,1]])+'Z" fill="'+GR+'" fill-opacity=".4" stroke="'+GR+'" stroke-width="2.2"/>')+[[3,3,'C, C',10,-8],[1,1,'D, D',-10,22],[4,0,'D, C',-4,-12],[0,4,'C, D',12,-6]].map(q=>V.cir(X(q[0]),Y(q[1]),6)+V.t(X(q[0])+q[3],Y(q[1])+q[4],q[2],{s:16,a:q[3]<0?'end':'start'})).join('')}});
V.doc('folk',[{cols:[[{svg:Pf.svg,vb:Pf.vb,w:390}],[{p:'Defecting forever is always an equilibrium.',cls:'ans',k:'a'},{p:'With patient players, every average in the <span class="gr">green area</span> can be sustained too.',cls:'ans',k:'b'},{p:'Good news: cooperation is possible. Bad news: the theory does not say which outcome.',cls:'ans',k:'d'}]],tpl:'1fr 1.1fr'}],[
  B('How many equilibria are there? ^Defecting forever is one of them, always.',sh('a',c(0))),
  B('^But with patient players, every average that gives both more than one, the payoff of the punishment, can be sustained. ^So cooperation is possible, but the theory does not tell us which outcome will come out.',all(sh(['ok','b'],c(0)),sh('d',c(1))))
]);
V.section('A cartel');
V.doc('cour',[{tab:{k:'t',cell:42,cw:150,fs:19,head:['quantity','profit today'],side:['Cournot','share the monopoly','best deviation'],data:[['1/3','1/9'],['1/4','1/8'],['3/8','9/64']],hid:1}},{tex:R`⟦a|\frac{1/8}{1-\delta}\ge\frac{9}{64}+\frac{\delta/9}{1-\delta}⟧⟦b|\quad\Leftrightarrow\quad\delta\ge\tfrac{9}{17}\approx 0.53⟧`,size:28},{p:'The punishment is mild, so more patience is needed',cls:'mid',k:'n'}],[
  B('The same idea with two firms. Price one minus the total quantity, no costs. ^In Cournot each firm produces one third, and earns one ninth. ^If they share the monopoly, one quarter each, they earn one eighth. ^But one of them could cheat: the best deviation is three eighths.',all(sh(['t:0,0','t:0,1'],c(0)),sh(['t:1,0','t:1,1'],c(1)),sh(['t:2,0','t:2,1'],c(2)))),
  B('^Threaten to go back to Cournot forever. ^The agreement holds if delta is at least nine seventeenths. ^More than before, because the punishment is mild: one ninth is not much worse than one eighth.',all(sh('a',c(0)),sh('b',c(1)),sh('n',c(2)))),
  B('The same mechanism holds together the agreements between countries on tariffs. And it explains why the good name of a shop has a price.')
],{gap:24});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Tomorrow can reward or punish what you do today.',cls:'mid',k:'a'},{p:'The punishment must be an equilibrium, or nobody believes it.',cls:'mid',k:'b'},{p:'With a known last day and one stage equilibrium, everything collapses.',cls:'mid',k:'d'}],[
  B('^In short. ^Tomorrow can reward or punish what you do today. ^But the punishment must be an equilibrium, or nobody will believe it. ^And if the last day is known, and there is only one equilibrium, everything collapses. Next: what if you do not know who you are playing with?',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
