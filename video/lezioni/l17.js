/* Lezione 17, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};
/* tira la leva della macchina i (i bottoni «Pull the lever» sono tre, con lo stesso testo) */
const pull=i=>()=>{const b=[...V.stage.querySelectorAll('button')].filter(b=>b.textContent.indexOf('Pull')>=0)[i];b&&b.click()};
const pulls=(seq,u0,u1)=>all(...seq.map((m,k)=>once(u0+(u1-u0)*k/Math.max(1,seq.length-1),pull(m))));

V.lesson({n:17,title:'How do you choose when you do not know which choice is good?'});

V.section('Introduction');
V.titleScene(17,'How do you choose when you do not know which choice is good?','Multi-armed bandits: learning while deciding. Regret, the dilemma between exploring and exploiting, the UCB algorithm, and what changes if the environment is an adversary.','Lesson seventeen. How do you choose, when you do not know which choice is good?');
V.scene({id:'hook',fig:'slots',w:880,resH:3,
  beats:[
    B('A doctor has three treatments for the same illness, and does not know which works best. The patients arrive one at a time. For each one the doctor must choose a treatment, and sees only whether that one worked: of the other two, nothing will ever be known. The aim is to cure as many patients as possible, not to discover the best treatment at the end of the study.'),
    B('The toy version uses slot machines, the one-armed bandits: hence the name, multi-armed bandit. There are several machines, called arms, each with its own win probability, which we do not know.',{run:pulls([0,1,2,0,1,2,0,1,2,1],.1,.95),min:11}),
    B('Playing, you feel the tension at once. Every pull on a machine tried little gives information, but risks being wasted: it is exploration. Every pull on the machine that looks best so far collects, but if the estimate is wrong, we will never find out: it is exploitation.',pulls([2,2,0,2,2,1,2,2,0,2,2,2,1,2,2,2,2,0,2,2],.05,.9))
  ]});

V.section('Measuring how much was lost');
build('regret','l17_regret',[
    B('To say whether a strategy is good, we need a number. Counting the wins is not enough, because they depend on how generous the machines are. Better to measure how much was lost compared with someone who had always played the best arm. Thirty rounds, three machines with means zero point seven, zero point five and zero point three. Someone who knew would collect, on average, twenty-one.',play(0,43.9,.62,.95)),
    B('We instead pulled the first fifteen times, the second ten, and the third five: on average, seventeen.',{run:play(44,87.9,.02,.8),min:7}),
    B('The difference is the regret: four.',{run:play(88,131.9,.02,.8),min:6}),
    B('Where do those four points come from? Each pull of an arm loses on average its gap: the distance from the mean of the best one.',play(132,175.9,.02,.7)),
    B('So it is enough to count the pulls of each arm: gap times pulls, added up. Regret accumulates only by pulling the wrong arms.',play(176,230,.02,.6))
  ]);
V.scene({id:'sublin',fig:'text',w:860,scale:1,opts:{gap:18,lines:[['kick','The goal'],['big','A <em>sublinear</em> regret.'],['mid','linear regret: we keep making mistakes at the same rate'],['mid','sublinear: divided by the number of rounds, it tends to zero']]},
  beats:[
    B('A regret that grows in proportion to the number of rounds means that we keep making mistakes at the same rate. ^The goal is a sublinear regret: divided by the number of rounds, it must tend to zero. The mean error per round must vanish.',all(A('line',0,0,.6),A('line',2,.6,.7),A('line',1,c0,.8),A('line',3,c0,.7)))
  ]});
V.scene({id:'ftl',fig:'ftl',resH:3.4,
  beats:[
    B('Two naive strategies. The first is exploration only: play all the arms in turn. Everything is learned, and never used: the regret is linear. The second is exploitation only, and is called follow the leader: after trying each arm once, always play the one with the highest observed mean.'),
    B('It can get stuck. Two machines: the first pays one or zero with probability one half, the second always pays a quarter. The best is the first. But if its first pull gives zero, its observed mean is zero, less than a quarter, and it will never be played again. ^It happens in about half the games: the expected regret is linear too.',pressC('Twenty more',c0))
  ]});

V.section('First explore, then exploit');
V.scene({id:'etc',fig:'etc',resH:3.4,
  beats:[
    B('The simplest compromise separates the two phases. Explore-then-commit plays each arm a fixed number of times, then chooses the one with the highest observed mean, and never changes it. Few trial pulls cost little, but often lead to choosing the wrong machine. Many make the choice safe, but waste rounds.',all(slide(0,10,2,.5,.6),slide(0,2,145,.68,.97))),
    B('The best number depends on the gap, which we do not know. There is a choice that uses only the number of rounds and of arms: here, about one hundred and twenty trial pulls each. It gives a regret that grows like the number of rounds to the power two thirds: sublinear, but far from the best possible.',slide(0,145,120,.2,.4))
  ]});
V.scene({id:'epsg',fig:'cards',w:880,opts:{cols:2,head:'Two blind compromises',headOn:true,items:[{k:'Explore-then-commit',h:'First try, then settle',d:'regret of the order of the number of rounds to the power 2/3',c:C.blue},{k:'ε-greedy',h:'A random arm with probability ε',d:'never stuck, but with a constant ε the regret is linear again',c:C.orange}]},
  beats:[
    B('A variant mixes the two phases. Epsilon-greedy, at each round, plays a random arm with a small probability, epsilon, and otherwise the one with the highest observed mean. It never gets stuck. But with a constant epsilon it keeps wasting a fixed fraction of the rounds, even when it already knows the answer: the regret is linear again.',all(A('card',0,.3,.6),A('card',1,1.6,.6)))
  ]});

V.section('Optimism as a rule');
build('ucb','l17_ucb',[
    B('Both methods explore blindly: they treat an arm tried a hundred times and one tried twice in the same way. The UCB algorithm explores where it is needed. Take two machines: A has been tried fifty times, B only two. A looks better, but on B we have only two pulls.',play(0,43.9,.5,.9)),
    B('How far can we trust a mean computed on a few pulls? An uncertainty margin says so, which narrows with the number of pulls of the arm: a confidence interval, inside which the true value almost certainly lies.',play(44,87.9,.02,.7)),
    B('Which end should we believe? The top one: it is optimism in the face of uncertainty. The index of B is higher. We play B, precisely because little is known about it.',play(88,131.9,.02,.6)),
    B('And if B does not keep its promise? Every pull narrows its band. After forty pulls, its index has fallen below that of A, and we go back to A. The optimism has corrected itself.',play(132,186,.1,.7))
  ]);
V.scene({id:'ucbplay',fig:'ucb',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('Watch it play, on three machines. An arm can have a high upper bound for two reasons. Because its mean is high, and then playing it pays. Or because it has been tried little, and then playing it narrows the interval. A bad arm stops being played when its interval falls below that of the best one, and this takes a number of pulls that grows only like the logarithm of the number of rounds.',{run:play(0,240,.03,.98,true),min:22})
  ]});
V.scene({id:'compare',fig:'compare',resH:3.4,
  beats:[
    B('The three strategies over time. Epsilon-greedy rises in a straight line. Explore-then-commit pays everything at the start, and then stops. UCB slows down more and more: its regret is almost the lowest that any algorithm can guarantee, and it has nothing to tune.')
  ]});

V.section('If the environment plays against us');
V.scene({id:'advdet',fig:'advdet',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('So far each arm had a fixed mean. In online advertising, or in markets, this is not guaranteed: what pays today may not pay tomorrow, perhaps precisely in reaction to our choices. In the adversarial model nothing is assumed: at each round the environment freely decides a loss, between zero and one, for each arm.'),
    B('Even if we see the losses of all the arms after each round, any deterministic strategy fails: the adversary can work out in advance which arm we will choose, and put the loss there. Here, follow the leader against an adversary that knows its rule.',play(0,120,.1,.97,true))
  ]});
build('hedge','l17_hedge',[
    B('The only defence is not to be predictable: choose at random. The Hedge algorithm keeps a weight for each arm, initially one, and plays each arm with probability proportional to its weight.',play(0,43.9,.4,.9)),
    B('The losses of the round arrive: machine one lost one, machine two lost zero. Whoever lost must count less: its weight is multiplied by e raised to minus the loss.',play(44,87.9,.02,.7)),
    B('The reaction is tuned with a learning rate, which multiplies the loss: a lighter punishment.',{run:play(88,131.9,.02,.8),min:7}),
    B('At the next round, machine one will be played with probability thirty-eight percent, machine two with sixty-two. Neither is ruled out: the adversary cannot predict the choice.',play(132,186,.02,.6))
  ]);
V.scene({id:'hedgeplay',fig:'hedge',resH:3.4,
  beats:[
    B('The learning rate decides how quickly we trust what we have seen. In the first twenty rounds, the adversary alternates the losses, to fool whoever follows the leader. In the last twenty, machine one never loses. With a large learning rate, Hedge falls into the trap. With a small one it does not, but then it learns too slowly.',all(slide(0,.5,3.8,.5,.7),slide(0,3.8,.06,.76,.97)))
  ]});
V.scene({id:'ipw',fig:'ipw',resH:3.4,
  beats:[
    B('In the bandit problem, only the loss of the chosen arm is seen. The EXP3 algorithm replaces the missing losses with an estimate: for the arm played, the observed loss divided by the probability with which it was played. For all the others, zero. Then it updates the weights like Hedge.'),
    B('The division makes up for the fact that arms played rarely are observed rarely. The more rarely an arm is played, the rarer and higher its estimates: their mean stays around the true value, but oscillates more. A noisy estimate that is right on average is enough to still have sublinear regret.',all(slide(0,.2,.85,.15,.45),slide(0,.85,.1,.55,.9)))
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:900,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','Whoever learns by deciding must divide the pulls between <em>trying and collecting</em>.'],['mid','<span class="or">UCB</span> plays the arm with the highest upper confidence bound'],['mid','its regret grows much more slowly than the number of rounds']]},
  beats:[
    B('If one thing from this lesson stays with you: whoever learns by deciding must divide the pulls between trying and collecting. ^UCB does it by playing the arm with the highest upper confidence bound, ^and gets a regret that grows much more slowly than the number of rounds.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_duel',w:880,capH:50,resH:4.6,
  beats:[
    B('On the page, below this video: challenge one of these algorithms, with the same machines and the same luck. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),press('UCB',.1),pulls([0,1,2,2,1,2,2,0,2,2],.25,.95)),min:10})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 18'],['big','When actions also change the situation.']]},
  beats:[
    B('A slot machine is always in the same situation. ^In the last lesson, the actions also change the state we are in.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
