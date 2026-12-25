/* Computational Microeconomics, lesson 20: durable goods and the Coase conjecture (Topic 9-3, second part). */
(()=>{
const V=window.V,{K}=V.M,{B,all,sh,hi0,dim,moto,traccia,fila}=V,c=(i,d)=>V.c(i,d),R=String.raw,YE='#ffff00',GR='#83c167',BL='#58c4dd',OR='#ff862f',PK='#dc75cd';
V.lesson({n:'m20',label:'Lesson 20',title:'Can you compete with yourself?',subject:'Computational Microeconomics',poster:['two',.95]});
V.section('One seller, one day');
V.esame({kick:'Computational Microeconomics · lesson 20',title:'Can you compete with yourself?',sub:'A durable good, buyers who wait, and the Coase conjecture.',say:'Can you compete with yourself? A single seller, and a very dangerous rival: the same seller, tomorrow.'});
/* clienti in ordine di valore; k+'a' tutti grigi, gruppi colorati per soglie */
const H=v=>250-v*.22,X=i=>56+i*14.6,crowd=(gr,pr)=>{let s='';for(let i=0;i<40;i++){const v=987.5-i*25;s+='<rect x="'+X(i)+'" y="'+H(v)+'" width="11.6" height="'+(250-H(v))+'" rx="3" fill="#39434a"/>'}
  gr.forEach(([k,lo,hi,col])=>{let g='';for(let i=0;i<40;i++){const v=987.5-i*25;if(v>lo&&v<=hi)g+='<rect x="'+X(i)+'" y="'+H(v)+'" width="11.6" height="'+(250-H(v))+'" rx="3" fill="'+col+'"/>'}s+=V.g(k,g)});
  s+=V.l(50,250,648,250,'#fff',1.6)+V.t(350,274,'buyers, from the highest value to the lowest',{s:15,f:'#9aa1a8'});pr.forEach(([k,p,col,t])=>{s+=V.g(k,V.l(50,H(p),648,H(p),col,2.6,' stroke-dasharray="8 6"')+V.t(646,H(p)-8,t,{s:17,f:col,a:'end',w:600}))});return {svg:s,vb:[660,282],w:640}};
V.doc('one',[crowd([['g',550,1000,GR]],[['cst',100,OR,'cost 100'],['p',550,YE,'price 550']]),{tex:R`⟦a|(p-100)(1000-p)⟧⟦b|\quad\Rightarrow\quad p^M=550,\ \ \pi=202{,}500⟧`,size:26}],[
  B('A monopolist sells an object that lasts forever. There are one thousand buyers, with values from zero to one thousand, and each of them needs only one. ^To make it costs one hundred.',sh('cst',c(0))),
  B('^If the shop opens only once, the best price is five hundred and fifty. ^Four hundred and fifty people buy, and the profit is two hundred and two thousand five hundred.',all(sh(['a','p'],c(0)),sh(['g','b'],c(1))))
],{gap:16});
V.section('The day after');
V.doc('two',[crowd([['g',640,1000,GR],['b',370,640,BL]],[['p1',505,YE,'today 505'],['p2',370,BL,'tomorrow 370']]),{stack:[{k:'n1',rows:[{p:'Tomorrow it is convenient to sell also to the others, at a lower price',cls:'mid'}]},{k:'n2',rows:[{p:'But the buyers know it, and some of them wait',cls:'mid'}]},{k:'n3',rows:[{p:'Total profit <em>182,250</em>, less than 202,500',cls:'mid'}]}]}],[
  B('But look at those who did not buy. Many of them would pay much more than one hundred. ^If the shop can open again tomorrow, why not sell to them too, at a lower price?',sh('n1',c(0))),
  B('^The problem is that the buyers are not stupid. If they expect a discount, some of them wait. ^So today the seller has a competitor: himself, tomorrow.',all(hi0('n1',c(0),.3),sh('n2',c(0,.3)))),
  B('^Say that everything that happens tomorrow is worth one half. The best plan is this: five hundred and five today, and the buyers above six hundred and forty buy. ^Tomorrow three hundred and seventy, for the others.',all(sh(['p1','g'],c(0,3)),sh(['p2','b'],c(1)))),
  B('^Now count. He sells more objects, six hundred and thirty, but the profit is lower than before. One more possibility, and less money.',all(hi0('n2',c(0),.3),sh('n3',c(0,.3))))
],{gap:16});
V.doc('calc',[{tex:R`⟦a|p_2(x)=\frac{x+100}{2}⟧`,size:28},{tex:R`⟦b|x-p_1=\tfrac12\,\bigl(x-p_2(x)\bigr)⟧⟦d|\;\Rightarrow\; p_1=\tfrac34x+25⟧`,size:27},{tex:R`⟦e|\Pi=675\,y-\tfrac58\,y^2,\quad y=x-100⟧⟦f|\;\Rightarrow\; y=540,\ x=640⟧`,size:26},{p:'Check: today 640 − 505 = 135. Tomorrow ½ (640 − 370) = 135.',cls:'mid',k:'g'}],[
  B('How do we find these numbers? From the end. ^If the buyers with value up to x are left, the best price is half way between x and the cost.',sh('a',c(0))),
  B('^The buyer exactly at x is indifferent between today and tomorrow. ^This gives the price of today.',all(sh('b',c(0)),sh('d',c(1)))),
  B('^Then we choose the best x. ^It is six hundred and forty. ^And we can check it: that buyer gains one hundred and thirty five in both cases.',all(sh('e',c(0)),sh('f',c(1)),sh('g',c(2))))
],{gap:24});
V.section('A promise is not enough');
V.doc('prom',[{p:'"The price will never go down"',cls:'big',k:'a'},{p:'Tomorrow, when the first buyers are gone, a discount is convenient. Everybody knows it.',cls:'mid',k:'b'},{p:'He needs a <em>commitment</em>, not a promise',cls:'mid',k:'d'}],[
  B('^He would be richer if he could swear that the price will never go down. ^But tomorrow, when the first buyers are gone, a discount will be convenient, and everybody knows it. It is like the empty threat of lesson seventeen: an empty promise.',all(sh('a',c(0)),sh('b',c(1)))),
  B('^He needs a real commitment: something that makes the discount impossible, or not convenient.',sh('d',c(0)))
],{gap:28});
const S=n=>{const d=Math.pow(.5,1/n),r=Math.sqrt(1-d);return {b:(1-r)/d,a:(1-r)/d*r}},path=n=>{const {a,b}=S(n),P=[];let q=a;for(let t=0;t<=3*n;t++){P.push([t/n,100+900*q]);P.push([Math.min(3,(t+1)/n),100+900*q]);q*=b}return P};
const Pc=V.plot({W:560,H:300,x:[0,3],y:[0,600],xt:[0,1,2,3],yt:[0,100,300,500],xl:'years',yl:'price',m:{r:110},curves:[{k:'k0',d:path(1),c:PK,w:3.4},{k:'k1',d:path(12),c:OR,w:3.4},{k:'k2',d:path(365),c:GR,w:3.8},{k:'cs',d:[[0,100],[3,100]],c:'#fff',w:2,dash:'7 6',h:0}],extra:(X,Y)=>V.t(X(3)+8,Y(100)+20,'cost',{s:16,a:'start'})+V.g('t0',V.t(X(3)+8,Y(228),'every year',{s:16,a:'start',f:PK}))+V.g('t1',V.t(X(.32),Y(215),'every month',{s:16,a:'start',f:OR}))+V.g('t2',V.t(X(.42),Y(40),'every day',{s:16,a:'start',f:GR}))});
V.doc('coase',[{p:'Coase, 1972: with more and more frequent offers, the price goes <em>down to the cost</em>',cls:'mid',k:'n'},{svg:Pc.svg,vb:Pc.vb,w:600}],[
  B('^And if he can change the price more and more often? In nineteen seventy two, Ronald Coase said that the price would fall to the cost, almost immediately. With one seller only.',sh('n',c(0))),
  B('^Here is our market with infinite time. If the price changes once a year, it starts below five hundred. ^Every month, below three hundred. ^Every day, it is almost the cost from the beginning.',all(traccia('k0',c(0,2),1.6),sh('t0',c(0,3)),traccia('k1',c(1),1.4),sh('t1',c(1,.8)),traccia('k2',c(2),1.4),sh('t2',c(2,.8)))),
  B('What counts is that waiting for the next offer costs almost nothing. So nobody accepts a high price. Our two days show the problem, they do not prove the conjecture.')
],{gap:18});
V.section('To take away');
V.doc('end',[{p:'In short',cls:'kick',k:'k'},{p:'Tomorrow a discount is convenient. Today the buyers know it.',cls:'mid',k:'a'},{p:'550 becomes 505 and then 370, and the profit goes down.',cls:'mid',k:'b'},{p:'If you cannot commit, you pay for it today.',cls:'mid',k:'d'}],[
  B('^In short. ^Tomorrow a discount will be convenient, and today the buyers know it. ^So the price goes down immediately, and the profit too. ^If you cannot commit, you pay for it today. But meeting again can also do some good: in the next lesson, cooperation.',all(sh('k',0),sh('a',c(1)),sh('b',c(2)),sh('d',c(3))))
],{gap:26});
})();
