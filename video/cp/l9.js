/* Computer Programming, lesson 9: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:9,title:'How do you climb out of a local minimum?',subject:'Computer Programming',poster:['trap',.9]});

V.section('Introduction');
V.titleScene(9,'How do you climb out of a local minimum?','Melt it, then cool it slowly.','Lesson nine. How do you climb out of a local minimum?');
V.scene(V.cp('c9metal',{id:'metal',beats:[
  B('Take a piece of metal, heat it until its atoms move freely, ^and plunge it into cold water. Every region freezes the way it happened to be. The metal is full of defects.',{run:all(pressC('plunge',.5),pressC('Heat',c0)),min:12}),
  B('^Now the same thing, but slowly. ^The regions have the time to grow, and to agree with each other. The atoms settle into one regular crystal, with less energy. No atom had a plan. They only needed time.',{run:all(pressC('slow',c0),pressC('Heat',V.c(0,.9))),min:15})
]}));
V.scene(V.cp('c9trap',{id:'trap',beats:[
  B('Now read energy as cost. Our greedy optimizer rolls downhill. ^If it starts here, it ends in the left valley, at cost three. Every neighbour costs more, so it stops.',{run:tp('5',c0),min:12}),
  B('The best state is on the other side of the hill, at cost one. To get there you must accept, for a while, moves that make things worse. The question is how many, and how bad.')
]}));

V.section('A distribution that prefers low costs');
V.scene({id:'boltzmann',fig:'formula',w:900,scale:1,opts:{head:'The Boltzmann distribution',size:46,tex:R`⟦1|\mathbb{P}_T(x) \;=\; \frac{1}{Z_T}⟧ ⟦2|\, e^{-c(x)/T}⟧`,notes:['Z: the sum of all the exponentials, so that the probabilities add up to 1','low cost, high probability: how much, it depends on the temperature T'],list:false},beats:[
  B('In lesson eight we built a chain for any distribution. So we choose one that likes low costs. Physics has it ready. ^The probability of a state is the exponential of minus its cost, divided by the temperature.',all(A('piece',1,.4,.6),A('piece',2,c0,.6),A('note',1,V.c(0,1),.5))),
  B('^Z is only the constant that makes everything add up to one. Remember it: we will get rid of it.',A('note',0,c0,.5))
]});
V.scene(V.cp('c9boltz',{id:'boltz',beats:[
  B('Five states, and their costs. ^When it is very hot, the costs hardly matter: everybody has about one chance in five.',{run:sldC('temperature T',62,100,c0,1.2),min:9}),
  B('^As it cools down, the expensive states disappear. ^And when it is cold, only the cheapest one is left, with ninety-six percent.',{run:all(sldC('temperature T',100,35,c0,1.8),sldC('temperature T',35,10,c1,1.2)),min:10})
]}));
V.scene(V.cp('c9many',{id:'many',beats:[
  B('At middling temperatures there is a surprise. In grey, how many configurations have each cost. In yellow, how likely each one is. In green, the product: what you really see.'),
  B('The best single configuration costs zero, but what you see most often costs seven, because there are so many more like that. ^You must cool it, to see the best one win.',{run:sldC('temperature T',2,.3,c0,2.2),min:12})
]}));

V.section('The constant nobody can compute');
V.scene(V.cp('c9z',{id:'zeta',beats:[
  B('Could we skip the chain, and compute the probabilities? You would need Z, one term for every configuration. For the salesman, every route. ^With fifteen cities, less than a minute.',{run:sldC('cities n',8,15,c0,1.2),min:11}),
  B('^With twenty, two years. ^With twenty-five, millions of years.',{run:all(sldC('cities n',15,20,c0,.9),sldC('cities n',20,25,c1,.9)),min:6.1})
]}));
V.scene({id:'miracle',fig:'formula',w:900,scale:1,opts:{head:'The constant cancels',size:38,tex:R`\begin{gathered}⟦1|\frac{e^{-c(x')/T}\,/\,Z}{e^{-c(x)/T}\,/\,Z}⟧ ⟦2|\;=\; e^{-\beta\,\Delta c}⟧\\[.9em]⟦3|A \;=\; \min\!\left(1,\ e^{-\beta\,\Delta c}\right)⟧\end{gathered}`,notes:['Δc = new cost minus old cost, &nbsp; β = 1/T'],list:false},beats:[
  B('But the rule of the last lesson only asks for a ratio: ^the new state over the current one. They have the same Z, ^and it cancels. What remains is the exponential of minus beta times the change of cost. Beta is one over the temperature.',all(A('piece',1,c0,.7),A('piece',2,c1,.7),A('note',0,V.c(1,1.4),.5))),
  B('^This is the acceptance rule. You can sample from a distribution that you are not able to write down.',A('piece',3,c0,.7))
]});
V.scene(V.cp('c9acc',{id:'accept',beats:[
  B('If the cost does not go up, the move is certain. If it goes up by one, with beta equal to one half, it is accepted sixty-one times in a hundred. ^A worse move, less often.',{run:sldC('change of cost',1,3,c0,1.2),min:12}),
  B('^When beta grows, you become picky. In the end you refuse every worsening. That is precisely the greedy algorithm. ^And with beta equal to zero, everything goes: a random walk.',{run:all(sldC('inverse temperature',.5,5,c0,1.8),sldC('inverse temperature',5,0,c1,1.4)),min:13})
]}));

V.section('Cool slowly');
V.scene(V.cp('c9cool',{id:'cool',beats:[
  B('So do both, in order. Start hot, sample for a while, lower the temperature a little, and go on from where you are. Here are a hundred chains, in random states. ^First we cool them fast, and from a low temperature.',{run:pressC('Cool down',c0),min:14}),
  B('More than forty of them end in the wrong valley. ^Now start warmer, ^and give them a hundred times more steps. ^This time more than ninety find the best state.',{run:all(sldC('starting',.2,1.2,c0,.8),pressC('30,000',c1),pressC('Cool down',c2)),min:14})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Accept every move that does not worsen the cost.'],['mid','Accept a worsening with probability <em>exp(−β Δc)</em>.'],['mid','Let β grow slowly. There is no guarantee, but it is often very good.'],['big','Next: seven functions, and any problem.']]},beats:[
  B('To sum up. Accept every move that does not worsen the cost. ^Accept the others with a probability that shrinks with the damage and with beta. ^Let beta grow slowly. It gives no guarantee, but it is general, and often very good. ^In the next lesson we write it once, and we use it for any problem.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
