/* Computational Microeconomics, lesson 25: Bayes and PBE (Topics 10-4-0 and 10-4, first part). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila,mk}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd',RD='#fc6255';
V.lesson({n:'m25',label:'Lesson 25',title:'How much does evidence count?',subject:'Computational Microeconomics',poster:['test',.7]});
V.section('A positive test');
V.esame({kick:'Computational Microeconomics · lesson 25',title:'How much does evidence count?',sub:'Bayes\' theorem, and perfect Bayesian equilibrium.',say:'You see a new fact. How much should you change your mind?'});
const pos=[[11,4,'r'],[3,1,'y'],[29,2,'y'],[40,6,'y'],[18,9,'y'],[7,12,'y'],[33,13,'y'],[46,10,'y'],[24,16,'y'],[13,18,'y'],[38,18,'y']],P=(i,j)=>[14+i*12.3,14+j*12.3];
const grid=(()=>{let s='';for(let j=0;j<20;j++)for(let i=0;i<50;i++){if(pos.some(p=>p[0]===i&&p[1]===j))continue;const [x,y]=P(i,j);s+=V.cir(x,y,2.8,'#3a444a')}return s})();
V.doc('test',[{p:'1 person in 1000 is ill. The test finds 99% of the ill, and is wrong on 1% of the healthy.',cls:'mid',k:'a'},{svg:grid+pos.map((p,i)=>{const [x,y]=P(p[0],p[1]);return V.g(p[2]==='r'?'ill':'f'+i,V.cir(x,y,6,p[2]==='r'?RD:YE))}).join(''),vb:[632,262],w:640},{p:'11 positive people, only one is really ill: <em>about 9%</em>',cls:'big',k:'n'}],[
  B('Niko takes a test for a rare disease: one person in a thousand has it. ^The test finds ninety-nine per cent of the ill people, and it is wrong only on one per cent of the healthy people. The test is positive. Is Niko ill?',sh('a',c(0))),
  B('^Look at a thousand people. ^One is ill, and the test finds him. ^But among the other nine hundred and ninety-nine, the test is wrong about ten times.',all(sh('ill',c(1)),fila(['f1','f2','f3','f4','f5','f6','f7','f8','f9','f10'],c(2),.14))),
  B('^So there are eleven positive people, and only one is ill. The probability is not ninety-nine per cent: it is about nine.',sh('n',c(0,1.5)))
],{gap:18});
V.section('Bayes\' theorem');
V.doc('bayes',[{tex:R`⟦a|P(H\mid E)⟧⟦b|=\frac{P(H)\,P(E\mid H)}{P(H)\,P(E\mid H)+P(\neg H)\,P(E\mid\neg H)}⟧`,size:33},{tex:R`⟦d|=\frac{0.001\cdot0.99}{0.001\cdot0.99+0.999\cdot0.01}\approx 9\%⟧`,size:32},{cols:[[{p:'<span class="bl">prior</span><br>what you believed before',cls:'mid',k:'p'}],[{p:'<span style="color:#ffff00">posterior</span><br>what you believe after',cls:'mid',k:'q'}]]},{p:'Evidence is strong only if it is <em>rare when the hypothesis is false</em>',cls:'mid',k:'n'}],[
  B('This is Bayes\' theorem. ^H is the hypothesis: Niko is ill. E is the evidence: the test is positive. ^Above, the ill people with a positive test. Below, all the people with a positive test.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^With our numbers we find again nine per cent. ^What you believed before is called the prior. What you believe after is called the posterior.',all(sh('d',c(0)),sh('p',c(1)),sh('q',c(1,2.4)))),
  B('^And here is a rule to remember: evidence is strong only if it is rare when the hypothesis is false.',sh('n',c(0,1.5)))
],{gap:28});
const T=(k,e,extra)=>V.alb({k,W:560,H:300,fs:20,N:{n:{x:230,y:148,p:'N',o:1},f:{x:230,y:54,p:'1'},e:{x:230,y:242,p:'1',dy:28},f0:{x:92,y:54,pay:[0,0],pa:'end'},e0:{x:92,y:242,pay:[0,0],pa:'end'},f2:{x:370,y:54,p:'2'},e2:{x:370,y:242,p:'2',dy:28},a:{x:480,y:20,pay:[1,1]},b:{x:480,y:90,pay:[-1,0]},c:{x:480,y:206,pay:[1,e[0]]},d:{x:480,y:278,pay:[-1,e[1]]}},E:[['n','f',''],['n','e',''],['f','f0','N',{dy:-9}],['e','e0','N',{dy:-9}],['f','f2','G',{dy:-9}],['e','e2','G',{dy:-9}],['f2','a','A'],['f2','b','R'],['e2','c','A'],['e2','d','R']],info:[['f2','e2']],extra:V.t(216,104,'friend',{s:16,a:'end'})+V.t(216,204,'enemy',{s:16,a:'end'})+(extra||'')});
V.section('Why we need a new idea');
const T1=T('g',[0,-1]);
V.doc('var',[{svg:T1.svg,vb:T1.vb,w:560},{p:'Nobody gives, because I would refuse: a Nash equilibrium, and even subgame perfect',cls:'mid',k:'n'},{p:'But refusing is worse <em>in both nodes</em>',cls:'mid',k:'m'}],[
  B('Now a game. Player one is a friend or an enemy, and he may give a present. Player two sees the present, but not who it is from. In this version, player two enjoys opening any present: accepting is always better than refusing.'),
  B('^But there is a strange equilibrium: nobody gives anything, because player two would refuse. ^It is a Nash equilibrium. And it is also subgame perfect, because here there is no proper subgame.',all(fila(['ge:f>f0','ge:e>e0','ge:f2>b','ge:e2>d'],c(0,1),.6),sh('n',c(1)))),
  B('^But refusing is wrong in both nodes. So we need an idea that checks every information set. And for that, we must say what player two believes when he is there.',sh('m',c(0)))
],{gap:14});
V.section('What a present tells you');
V.doc('bel',[{p:'The original game: accepting a present from an enemy gives −1',cls:'mid'},{tex:R`⟦a|q=\frac{p\cdot \Pr(\text{friend gives})}{p\cdot \Pr(\text{friend gives})+(1-p)\cdot \Pr(\text{enemy gives})}⟧`,size:29},{tab:{k:'t',cell:44,cw:210,fs:20,head:['what you believe','what you do'],side:['only the enemy gives','only the friend gives','both give','nobody gives'],data:[['q = 0','refuse'],['q = 1','accept'],['q = p','it depends on p'],['q is free','it depends on q']],hid:1}}],[
  B('Take the original game, where a present from an enemy is bad. ^Let p be the probability of a friend before the present, and q the probability after. It is Bayes again: the present is the evidence.',sh('a',c(0))),
  B('^If only the enemy gives, q is zero, and you refuse. ^If only the friend gives, q is one, and you accept. ^If both give, you learn nothing: q is equal to p.',all(fila(['t:0,0','t:0,1'],c(0,1.5),.8),fila(['t:1,0','t:1,1'],c(1,1.5),.8),fila(['t:2,0','t:2,1'],c(2,1),.8))),
  B('^And if nobody gives? Then the denominator is zero. Bayes says nothing, and the belief is free.',all(fila(['t:3,0','t:3,1'],c(0,3),.8),mk(['t:3,0'],'y',c(0,4.4))))
],{gap:24});
V.section('Perfect Bayesian equilibrium');
V.doc('pbe',[{p:'A strategy for everybody, and <em>a belief in every information set</em>, such that:',cls:'mid',k:'a'},{p:'1. every action is optimal, given the beliefs and the strategies of the others',cls:'ans',k:'b'},{p:'2. beliefs follow Bayes\' rule wherever it can be used',cls:'ans',k:'d'},{tab:{k:'t',cell:44,cw:270,fs:20,head:['then','is it an equilibrium?'],side:['only the enemy gives','only the friend gives','both give','nobody gives'],data:[['refused: he stops','no'],['accepted: the enemy imitates','no'],['accepted, if p ≥ 1/2','yes, if p ≥ 1/2'],['refused, if q ≤ 1/2','yes, with q ≤ 1/2']],hid:1}}],[
  B('A perfect Bayesian equilibrium has two parts: ^the strategies, and a belief in every information set. ^First, every action must be optimal, given the beliefs. ^Second, the beliefs must follow Bayes, wherever it can be used.',all(sh('a',c(0)),sh('b',c(1)),sh('d',c(2)))),
  B('How do you find it? Try each strategy of player one. ^Only the enemy gives: he is refused, so he stops. No. ^Only the friend gives: he is accepted, so the enemy imitates him. No.',all(fila(['t:0,0','t:0,1'],c(0,1.5),1.4),fila(['t:1,0','t:1,1'],c(1,1.5),1.8))),
  B('^Both give: you accept if p is at least one half, and then it works. ^Nobody gives: you would refuse, if you believe that q is at most one half. It works too, for every p.',all(fila(['t:2,0','t:2,1'],c(0,1.5),1.6),fila(['t:3,0','t:3,1'],c(1,1.5),2),mk(['t:2,1','t:3,1'],'g',c(1,5))))
],{gap:20});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Evidence counts only if you would rarely see it when the hypothesis is false.',cls:'mid',k:'a'},{p:'In a game, the move of a person who knows something is evidence.',cls:'mid',k:'b'},{p:'Types that behave differently: <span class="bl">separating</span>. Types that do the same: <span class="pk">pooling</span>.',cls:'mid',k:'d'}],[
  B('^In short. ^Evidence counts only if you would rarely see it when the hypothesis is false. ^In a game, the move of a person who knows something is evidence. ^If the types behave differently, the equilibrium is called separating. If they do the same thing, it is called pooling. Next: why a difficult degree can be useful, even if it teaches you nothing.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
