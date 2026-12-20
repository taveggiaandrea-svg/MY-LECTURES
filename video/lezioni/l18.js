/* Lezione 18, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};

V.lesson({n:18,title:'How do you learn a strategy from rewards?'});

V.section('Introduction');
V.titleScene(18,'How do you learn a strategy from rewards?','Reinforcement learning: states, actions and rewards; the value of a situation; the Bellman equation; and Q-learning, which learns to behave well without knowing the rules of the world.','Lesson eighteen. How do you learn a strategy from rewards?');
V.scene({id:'hook',fig:'student',resH:3.4,
  beats:[
    B('A slot machine, after every pull, is the same as before. A game of chess is not: every move changes the position, and what can be done next depends on the position. In reinforcement learning an agent acts in an environment: at each step it observes the situation it is in, chooses an action, receives a reward, and finds itself in a new situation.'),
    B('Nobody indicates the right action: there is only a number, the reward. It can arrive late, many moves after the decision that earned it: working out which move to attribute it to is the credit assignment problem. And the data are not independent: what the agent sees depends on what it has done.',all(press('Study',.2),press('Study',.5),press('Study',.8)))
  ]});

V.section('The model: states, actions, rewards');
V.scene({id:'mdp',fig:'cards',w:940,opts:{cols:4,head:'A Markov decision process',headOn:true,items:[{k:'States',h:K('s'),d:'the possible situations',c:C.blue},{k:'Actions',h:K('a'),d:'the moves to choose from',c:C.yellow},{k:'Rewards',h:K('r(s,a)'),d:'a number for each action taken in a state',c:C.green},{k:'Transitions',h:K(R`p(s,a,s')`),d:'where we end up: the outcome may not be certain',c:C.pink}]},
  beats:[
    B('The mathematical model is called a Markov decision process. It has four ingredients. ^The states are the possible situations, ^and the actions the moves to choose from. ^Each action taken in a state gives a reward, a number. And the transition probabilities say where we end up: the outcome of an action may not be certain.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6),tw(v=>V.api.card(v,3),0,1,.72,.8)))
  ]});
V.scene({id:'rat',fig:'rat',resH:3.4,
  beats:[
    B('The state must contain everything needed to predict what follows. It is the Markov property: given the present state, the future does not depend on how we got there. Choosing what to put in the state is part of the problem. A rat has seen two sequences of signals, one ending with a shock, and one with cheese. Today it sees a third: what it expects depends on what it considers the state.',all(press('how many',.7),press('the whole',.88)))
  ]});
V.scene({id:'policy',fig:'text',w:880,scale:1,opts:{gap:18,lines:[['kick','The strategy of the agent'],['big','A <em>policy</em>: a rule that associates an action with each state.'],['mid','thanks to the Markov property, looking at the present state is enough']]},
  beats:[
    B('A policy is the strategy of the agent: a rule that associates an action with each state. ^Thanks to the Markov property, it is enough to look at the present state: a policy that remembered the whole history could not do better.',all(A('line',0,0,.6),A('line',1,.5,.8),A('line',2,c0,.7)))
  ]});

V.section('What we want to maximize');
build('ret','l18_ret',[
    B('The agent does not want the highest immediate reward, but the sum of all those to come. Simply adding them up has two flaws: if the interaction never ends, the sum can grow without limit, and a distant prize, which might not arrive, would count as much as a sure one now. So distant rewards are weighted less. The student decides to study three times in a row: minus two, minus two, plus ten. The first reward counts in full.',play(0,43.9,.72,.96)),
    B('The next one counts a little less: it is multiplied by the discount factor, gamma, a number between zero and one.',{run:play(44,87.9,.02,.8),min:7}),
    B('The one that arrives two moves later is discounted twice.',{run:play(88,131.9,.02,.8),min:6}),
    B('The sum of the discounted rewards is the return: here, four point three.',{run:play(132,175.9,.02,.8),min:7}),
    B('Compactly: the reward received after t steps weighs gamma to the power t.',{run:play(176,230,.02,.8),min:7})
  ]);
V.scene({id:'discount',fig:'discount',resH:3.4,
  beats:[
    B('Lower gamma: the final reward counts less and less. With gamma close to zero the agent is short-sighted, and looks only at the next step. Close to one, it is far-sighted. The discount keeps the sum finite, and represents the uncertainty about the future.',all(slide(0,.9,.15,.03,.35),slide(0,.15,.97,.5,.85)))
  ]});

V.section('The value of a state');
V.scene({id:'vpi',fig:'vpi',w:880,init:hidePanels(1),
  beats:[
    B('The return grades a sequence of moves. An agent needs a grade for situations: how good is it to be here? The value of a state under a policy is the return we expect, on average, starting from that state and following that policy. To see it, a simpler world: a grid, with a big prize, a small one, and a pit. Moving at random, the cells near the pit have negative value: sooner or later you fall into it.'),
    B('With the best policy, all the cells are worth more. The optimal value is that of the best policy.',{run:pop(1,.2,.8),min:7})
  ]});
build('bell','l18_bell',[
    B('To compute it we exploit an observation: the best we can get from a state is the best action now, plus the best we can get from where we arrive. Build it on the cell next to the pit. Try a move: up. The immediate reward is zero.',play(0,43.9,.62,.95)),
    B('But the move takes you to another cell, and from there the game goes on: add the value of the state of arrival.',{run:play(44,87.9,.02,.8),min:7}),
    B('That value you will collect one move later, so it is discounted. The move up is worth zero point nine.',{run:play(88,131.9,.02,.8),min:7}),
    B('The same calculation for the other three moves. Right ends in the pit: minus one. Whoever plays best chooses the best one: the maximum over the actions.',play(132,175.9,.02,.7)),
    B('That maximum is the optimal value of the cell. It is the Bellman equation: the value of a state is the best, among the actions, of reward now, plus discounted value of where we arrive.',play(176,230,.02,.5))
  ]);
V.scene({id:'vi',fig:'vi',capH:54,resH:3.4,init:()=>V.seek(0),
  beats:[
    B('The equation defines the optimal value in terms of itself: to know the value of a cell we need those of its neighbours, and vice versa. It is solved by successive attempts: start from all values equal to zero, and use the equation as an update rule, for all the states together, several times. It is value iteration.',all(capOn('<span><b>Value iteration</b> · '+K(R`V_{n+1}(s)=\max_a\Big(r(s,a)+\Gk\sum_{s'}p(s,a,s')\,V_n(s')\Big)`)+'</span>'),play(0,116,.55,.99,true))),
    B('Once more, from the start. At first, the cells at the top left point to the small prize, the only one they have news of. Then they change their mind. This is a planning method: it requires knowing the rewards and the transitions, the rules of the world.',play(0,116,.08,.6,true))
  ]});

V.section('Learning without knowing the rules');
V.scene({id:'qstar',fig:'formula',w:940,scale:1,opts:{head:'The value of a state-action pair',size:30,list:true,
    tex:R`⟦1|Q^*(s,a)\;=\;r(s,a)⟧⟦2|\;+\;\Gk\sum_{s'}p(s,a,s')\,\max_{a'}Q^*(s',a')⟧`,
    notes:['take this action in this state, then behave optimally','with '+K('Q^*')+' the best action needs no model: choose the one with the highest value']},
  beats:[
    B('Usually the rules are not known, or the states are too many to list. The agent can only try, and observe. Then the value of the states is no longer enough: to choose an action we would need to know where it leads. Better to learn directly the value of each state-action pair, the function Q: the expected return when taking a certain action in a certain state, and then behaving optimally. ^It satisfies a Bellman equation too. And with it, the optimal policy needs no model: in each state, choose the action with the highest value.',all(tw(v=>V.api.piece(v,1),0,1,.42,.48),tw(v=>V.api.note(v,0),0,1,.5,.56),A('piece',2,c0,.8),tw(v=>V.api.note(v,1),0,1,.85,.92)))
  ]});
build('q','l18_q',[
    B('Q-learning estimates it from experience. It keeps a table with one number for each state-action pair, initially zero. At any moment of training, the agent is in the cell next to the pit, and is about to go up. The table says that this move is worth zero point four.',play(0,43.9,.5,.9)),
    B('The move is made: reward zero, and the agent is in a new cell. This single experience suggests a target: the reward just received, plus the discount times the value of the best move in the state of arrival, read from the table.',play(44,87.9,.02,.6)),
    B('The target comes from a single experience, and from estimates that are still uncertain. So we move towards it only by a fraction: the learning rate. With one half: half of the old value, and half of the target.',play(88,131.9,.02,.7)),
    B('One number in the table changes. All the others stay as they are. One move, one number updated.',{run:play(132,186,.02,.7),min:8})
  ]);
V.scene({id:'qlearn',fig:'qlearn',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('The same rule, move after move: twenty-two episodes on the grid. Each cell is divided into four wedges, one per move. The agent knows nothing: the first episodes are blind attempts. Then the green spreads backwards from the prize, one step at a time.',{run:play(0,130,.03,.99,true),min:19}),
    B('The target uses the best action in the next state, even if the agent then takes another. That is why Q-learning is called off-policy: it learns the optimal policy while following a different one.')
  ]});
V.scene({id:'explore',fig:'explore',resH:3.4,
  beats:[
    B('And here is the dilemma of the last lesson again. An agent that always chooses the move with the highest value in the table reinforces its own mistakes: having found the small prize by chance, it keeps going back to it, and never discovers the big one. The remedy is the same: epsilon-greedy. Without exploration, almost half the trials stay on the wrong road.')
  ]});
V.scene({id:'dqn',fig:'cards',w:900,opts:{cols:2,head:'When the table is not enough',headOn:true,items:[{k:'Deep Q-learning',h:'A network in place of the table',d:'it generalizes from states seen to similar states',c:C.blue},{k:'Two devices',h:'Replay memory and frozen target',d:'train on past transitions drawn at random, and compute the target with a copy of the network updated only now and then',c:C.yellow}]},
  beats:[
    B('A table works with twelve cells. A video game has more states than can be listed. So the table is replaced with a neural network, which generalizes from states seen to similar states: it is deep Q-learning. ^Training a network on data it produces itself is unstable, so two devices are added: a replay memory, from which past transitions are drawn at random, and a frozen copy of the network, to compute the target. This is how a network learned to play Atari video games, by looking only at the pixels.',all(A('card',0,5,.6),A('card',1,c0,.6)))
  ]});
V.scene({id:'recap',fig:'cards',w:940,opts:{cols:5,late:true,head:'Lessons 14 to 18',headOn:true,items:[{k:'Lesson 14',h:'PCA',d:'project onto the directions in which the data vary most',c:C.blue},{k:'Lesson 15',h:'Clustering',d:'merge the closest groups, or alternate assignment and mean',c:C.teal},{k:'Lesson 16',h:'Autoencoder and VAE',d:'reconstruct the input through a bottleneck',c:C.yellow},{k:'Lesson 17',h:'Bandits',d:'play the arm with the highest upper confidence bound',c:C.orange},{k:'Lesson 18',h:'Reinforcement learning',d:'the value of a state: the best move, plus the value of where it leads',c:C.pink}]},
  beats:[
    B('Lessons fourteen to eighteen, in five lines. ^PCA projects onto the directions in which the data vary most. ^Clustering finds the groups. ^An autoencoder reconstructs the input through a bottleneck. ^UCB plays the arm with the highest upper confidence bound. And the value of a state is the best move, plus the value of where it leads.',all(tt(v=>[0,1,2,3,4].forEach(i=>V.api.card(v,i)),0,1,.2,.9),tc(v=>V.api.detail(v,0),0,1,c0,.6),tc(v=>V.api.detail(v,1),0,1,c1,.6),tc(v=>V.api.detail(v,2),0,1,c2,.6),tc(v=>V.api.detail(v,3),0,1,c3,.6),tw(v=>V.api.detail(v,4),0,1,.8,.87)))
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:900,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','The value of a situation: the reward of the best move, plus <em>the discounted value of the next situation</em>.'],['mid','<span class="or">Q-learning</span> learns these values from experience, one move at a time'],['mid','without knowing the rules']]},
  beats:[
    B('If one thing from this lesson stays with you: the value of a situation is the immediate reward of the best move, plus the discounted value of the next situation. ^Q-learning learns these values from experience, one move at a time, ^without knowing the rules.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene(Object.assign({id:'yourturn',fig:'lab_agent',capH:50,resH:6},SIDE,{
  beats:[
    B('On the page, below this video: guide the agent yourself, and watch the values come into being at the prize, and move back, one episode at a time. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),press('↑',.12),press('↑',.26),press('→',.4),press('→',.54),press('Let it try',.78)),min:11})
  ]}));
V.scene({id:'end',fig:'text',w:880,scale:1,opts:{gap:22,lines:[['kick','The end of the path'],['big','From the least squares line to an agent that learns by itself.']]},
  beats:[
    B('With this lesson, the path of the course is complete: ^from the least squares line, to an agent that learns by itself.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:2})
  ]});
})();
