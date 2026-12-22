/* Computer Programming, lesson 8: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:8,title:'How do you build a chain that samples what you want?',subject:'Computer Programming',poster:['rooms',.95]});

V.section('Introduction');
V.titleScene(8,'How do you build a chain that samples what you want?','Propose a move, toss a loaded coin, and the frequencies come out as you ordered them.','Lesson eight. How do you build a chain that samples what you want?');
V.scene(V.cp('c8rooms',{id:'rooms',beats:[
  B('A museum has three rooms in a row, and one guard. He must spend half of his time in room one, and a quarter in each of the others. But he has no plan and no memory.'),
  B('From room two he picks a side at random and goes. In the end rooms he may hesitate, and we choose how much. If he never hesitates, he spends half of his time in the middle room. Wrong.'),
  B('^From room one, let him leave only once in four times. ^From room three, once in two. ^Exactly what we ordered. We found the two numbers by trial. With a million states, we need a formula.',{run:all(sldC('leave room 1',1,.25,c0,1),sldC('leave room 3',1,.5,c1,.8)),min:13})
]}));

V.section('Propose, then decide');
V.scene(V.cp('c8step',{id:'step',beats:[
  B('The recipe is called Metropolis Hastings, and it splits every step in two. First you propose a move, drawn from simple proposals. Then you toss a loaded coin that says yes or no.'),
  B('^Let one tick go by. ^And another. If the coin says no, you stay where you are, and the tick counts all the same.',{run:all(pressC('One tick',c0),pressC('One tick',c1)),min:8.1}),
  B('^Fifty more. Do not throw the refusals away: those repeated visits are exactly what makes the likely states count more.',{run:pressC('50 ticks',c0),min:9})
]}));

V.section('Balance the flows');
V.scene(V.cp('c8bal',{id:'balance',prima:()=>V.senza('Next chain'),beats:[
  B('Which coins give the right distribution? The probabilities must stay as they are, so each state must receive as much as it gives. The simplest way: ask that every pair of states exchange equal amounts.'),
  B('This is detailed balance. Here ^it holds: zero point one each way, zero point zero eight each way, zero point zero five each way. If every pair is even, every state is even too.',{run:pressC('every pair is even',c0),min:12})
]}));
V.scene({id:'rule',fig:'formula',w:920,scale:1,opts:{head:'The Metropolis-Hastings rule',size:38,tex:R`⟦1|A_{ij} = \min\!\left(1,\, \frac{C_{ji}\,\rho_i}{C_{ij}\,\rho_j}\right)⟧ ⟦2|\;\;\longrightarrow\;\; \min\!\left(1,\, \frac{\rho_i}{\rho_j}\right)⟧`,notes:['i: where you may go. &nbsp; j: where you are.','C: the proposals. If they are symmetric, they cancel.','towards a more likely state: always yes &nbsp;·&nbsp; towards a less likely one: in proportion'],list:false},beats:[
  B('Solve the balance for a pair, and make the larger coin equal to one, so that you waste as few moves as possible. ^This is the rule. It compares the state you may go to, i, with the state you are in, j.',all(A('piece',1,c0,.7),A('note',0,V.c(0,1.6),.5)),{min:13}),
  B('^If the proposals are symmetric, they cancel, and only the ratio of the target remains. ^Towards a more likely state, always go. Towards a less likely one, go in proportion.',all(A('piece',2,c0,.7),A('note',1,V.c(0,.6),.5),A('note',2,c1,.6)))
]});
V.scene(V.cp('c8ex',{id:'example',beats:[
  B('Let us find the two numbers of the museum with the formula. ^The proposals: from the ends there is only one way to go, from the middle one half each side.',{run:V.stepC(1,c0),min:9}),
  B('^From one to two: a half times a quarter, divided by one times a half. One quarter. ^The way back is the same fraction upside down: four, so one. ^The other pair gives one, ^and a half.',{run:all(V.stepC(2,c0),V.stepC(3,c1),V.stepC(4,c2),V.stepC(5,c3)),min:13.7}),
  B('^Multiply proposal and acceptance. ^On the diagonal, put what is missing to one. ^Check: the target comes back unchanged.',{run:all(V.stepC(6,c0),V.stepC(7,c1),V.stepC(8,c2),V.onceC(V.c(2,.06),()=>{V.box.querySelector('.out').innerHTML='Check: <em>Qρ = ρ</em>. The target comes back unchanged.'})),min:9.5})
]}));

V.section('Which proposals?');
V.scene(V.cp('c8prop',{id:'prop',beats:[
  B('You are almost free to choose the proposals. Almost. ^Here you move by two at a time. ^However long you wait, states one, three and five are never reached. The chain must be connected.',{run:all(pressC('two steps',c0),sldC('steps t',0,8,c1,1.6)),min:12.5}),
  B('^One at a time, everything is reachable, but the walker is on even states at even times, and on odd states at odd times. That is a cycle, and he never forgets it. ^If he may propose any other state, five steps are enough.',{run:all(pressC('one step',c0),V.tc(k=>{const e=[...V.box.querySelectorAll('input[type=range]')][0];e.value=8+Math.round(k*4);e.dispatchEvent(new Event('input',{bubbles:true}))},0,1,V.c(0,2.5),4),pressC('any other',c1)),min:15})
]}));

V.section('In code');
V.scene(V.cp('c8code',{id:'code',beats:[
  B('Here is the sampler of the lecture. Five states on a ring, with these target probabilities. Start from a random state. ^Propose a neighbour. ^Draw a random number, and compare it with the acceptance. ^If it is smaller, move.',{run:all(V.stepC(1,c0),V.stepC(2,c1),V.stepC(3,c2)),min:15}),
  B('There is no else. ^When the answer is no, the variable keeps its value, and the loop goes on.',{run:V.playC(3,13,c0,5),min:7.6})
]}));
V.scene(V.cp('c8freq',{id:'freq',beats:[
  B('Does it work? Take ten thousand walks. ^With two steps each, the frequencies are still far from the target: the start is not forgotten.',{run:all(pressC('Clear',.3),pressC('10,000',c0)),min:10}),
  B('^Give each walk forty steps, ^and try again. Every bar sits on its mark.',{run:all(sldC('steps per walk',2,40,c0,1),pressC('10,000',c1)),min:5.9})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Propose a nearby state.'],['mid','Accept it with probability <em>min(1, new / old)</em>, if proposals are symmetric.'],['mid','A refusal is a step too: count it.'],['big','Next: only ratios matter, so any number of states will do.']]},beats:[
  B('To sum up. Propose a nearby state. ^If the proposals are symmetric, accept it with probability new over old, at most one. ^A refusal is a step too. ^Notice that the rule only needs ratios, never the sum of all the probabilities. In the next lesson this lets us sample from more states than anyone could ever list.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
