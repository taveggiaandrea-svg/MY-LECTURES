/* Algoritmi, lezione 15, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,tocchi,markC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw,fila=(L,i,s)=>all(...L.map((t,k)=>pressC(t,V.c(i,k*s))));
/* la stagione di sci è a caso: qui dura sempre 11 giorni, come dice la voce */
const undici=()=>{const r=Math.random,b=[...V.stage.querySelectorAll('button')].find(x=>x.textContent==='New season');Math.random=()=>.52;b.disabled=false;b.click();Math.random=r;V.LATO()};

V.lesson({n:15,title:'How do you decide well without knowing the future?',subject:'Algorithms',poster:['dice',.97]});

V.section('Introduction');
V.titleScene(15,'How do you decide well without knowing the future?','Rent or buy, leave on or turn off, serve this customer or the next. You do not need to guess: you need a rule that cannot go too badly.','Lesson fifteen. How do you decide well without knowing the future?');
V.scene(V.pg('a15sci',{id:'ski',w:900,init:undici,
  beats:[
    B('In lesson thirteen all the costs were on the table before starting. Now they arrive one piece at a time, and at every piece you must decide at once. You go skiing. Renting costs one a day. Buying costs eight, and then you pay nothing more. How many days will you ski? It depends on the snow, on work, on your knee. You do not know.'),
    B('^You rent for four days. ^Then you buy. ^The season lasted eleven days: you spent twelve. Whoever knew it would have bought on the first day, for eight.',{run:all(fila(['Rent','Rent','Rent','Rent'],0,.45),pressC('Buy',c1)),min:13})
  ]}));
V.scene({id:'ratio',fig:'formula',w:920,scale:1,opts:{head:'Competitive ratio',size:46,
    tex:R`⟦1|\alg(\sigma)⟧⟦2|\;\le\; \rho \cdot \opt(\sigma) + \al⟧`,
    notes:[K(R`\opt`)+' knows the whole input '+K(R`\sigma`)+' in advance','for every '+K(R`\sigma`)+': no assumption on the future']},
  beats:[
    B('An online algorithm receives the input one piece at a time. ^We compare it with someone who knows everything in advance. If it always pays ^at most rho times as much, up to a fixed constant, it is called rho competitive.',all(A('piece',1,c0,.6),A('note',0,V.c(0,1),.6),A('piece',2,c1,.6))),
    B('^“For every input” is the important part. No assumption about the snow: it is as if the future were chosen by an adversary who knows your rule.',A('note',1,c0,.6))
  ]});

V.section('When you have spent almost as much as buying, buy');
V.scene(V.pg('a15giorno',{id:'day',w:900,init:V.LATO,
  beats:[
    B('As long as you rent, you only learn that you are still skiing. So a rule without coins is a single number: the day when you buy. If you buy on day three, the worst season, in red, lasts three days: you pay ten instead of three.'),
    B('^Buying on day sixteen is no good either: twenty-three instead of eight. The adversary always does the same thing: it ends the season on the day you buy. ^In between there is the right point: day eight, fifteen instead of eight.',{run:all(sldC('I buy on day',3,16,c0,2.5),sldC('I buy on day',16,8,c1,2.5)),min:15})
  ]}));
V.scene({id:'best',fig:'cards',w:920,opts:{cols:2,head:'Rent for '+K(R`B-1`)+' days, then buy: the ratio is '+K(R`2 - 1/B`),headOn:true,items:[
    {k:'Buying earlier, on day '+K(R`d \le B`),h:K(R`1 + \dfrac{B-1}{d} \;\ge\; 2 - \dfrac{1}{B}`),d:'the minimum was '+K('d')+', all rented',c:C.blue},
    {k:'Buying later, on day '+K(R`d \ge B`),h:K(R`1 + \dfrac{d-1}{B} \;\ge\; 2 - \dfrac{1}{B}`),d:'the minimum was '+K('B')+', bought at once',c:C.pink}]},
  beats:[
    B('In general: rent for B minus one days, and buy on day B. No rule without coins does better. ^If you buy earlier, the minimum was small, and you pay the purchase as well. ^If you buy later, you have already paid too much rent. The two cases meet exactly at day B.',all(A('card',0,c0,.6),A('card',1,c1,.6)))
  ]});

V.section('A coin confuses the adversary');
V.scene(V.pg('a15dadi',{id:'dice',w:900,
  beats:[
    B('The adversary wins because it knows on what day you will buy. So do not let it know: choose the day at random. It knows your probabilities, but not the outcome. On one side, the weight of each day. On the other, how many times the minimum you pay, on average.'),
    B('^A single coin, day six or day eight, and the worst case goes from one point eight seven five to one point seven five.',{run:pressC('One coin',c0),min:9}),
    B('The best recipe gives every day a little more probability than the previous one. ^Like this. All the lengths become almost equally bad, and the worst goes below one point six.',{run:tocchi(['d01','d11','d21','d31','d42','d52','d62','d73'],c0,.5),min:12})
  ]}));
V.scene({id:'geo',fig:'formula',w:920,scale:1,opts:{head:'The best recipe',size:36,
    tex:R`⟦1|\mathbb{P}(D = d) = \frac{q^{\,B-d}}{B(1-q^B)},\;\; q = 1 - \tfrac{1}{B}⟧\qquad⟦2|\rho_B \;<\; \frac{e}{e-1} \approx 1.58⟧`,
    notes:['with '+K('B = 8')+' it is 1.52, on average, and only if the season does not depend on your coin']},
  beats:[
    B('^Here is the exact recipe: from one day to the next, the probability grows always by the same ratio. ^And the guarantee is less than e over e minus one, about one point five eight. ^With B equal to eight, one point five two. It holds on average, and only if the season does not depend on your coin.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('note',0,c2,.6)))
  ]});

V.section('The same problem, inside your phone');
V.scene(V.pg('a15schermo',{id:'screen',w:900,init:V.LATO,
  beats:[
    B('A screen that is on uses one unit per second. Off, it uses nothing, but turning it on again costs six. When do you turn it off, if you do not know when the next touch will come? Staying on is renting. Turning off is buying.'),
    B('Here are ten pauses. In yellow the screen is on, in gray it is off, and the red circles are the times it turns on again. If it turns off after one second, it may pay seven times the minimum. ^After six seconds, never more than twice.',{run:sldC('turn off after',1,6,c0,3),min:14}),
    B('On these pauses it spends a little more than before. But the guarantee holds on any sequence. This is why the screen turns off after a while, and not immediately.')
  ]}));

V.section('Customers one at a time');
V.scene(V.pg('a15clienti',{id:'customers',w:900,init:V.LATO,
  beats:[
    B('Back to matchings. The resources are known, in the columns. The customers arrive one at a time, in the rows, and each one says which resources would be fine. You give a free one at once, or you send the customer away. Greedy gives the first free one.'),
    B('Now we are the adversary. ^The first two customers would accept two resources each. ^The last two only want the ones that greedy has just given away. Greedy serves two of them, in pink. Whoever knows everything serves four, with the green circles.',{run:all(tocchi(['k02','k13'],c0,.7),tocchi(['k20','k22','k31','k33'],c1,.6)),min:15}),
    B('It cannot get worse than one half. If the best solution serves a customer with a resource, greedy either served that customer, or had already given that resource away. So every pair of greedy ruins at most two pairs of the best.')
  ]}));

V.section('One ranking, not a coin each');
V.scene(V.pg('a15classifica',{id:'ranking',w:900,init:V.LATO,
  beats:[
    B('With coins, can we do better? The most obvious idea, choosing at random among the free ones, is not enough. In this trap the first customers accept one resource of their own and all the common ones. The last customers accept only a common one.'),
    B('^The more customers there are, the more the random choice falls on the common ones. With one hundred and twenty-eight customers it serves fifty-two percent: it is sliding towards one half.',{run:sldC('customers',1,5,c0,4),min:12}),
    B('The algorithm by Karp, Vazirani and Vazirani draws lots only once. It puts the resources in a random ranking, the same for everybody, and gives each customer the highest free one. On every input it serves on average at least one minus one over e: sixty-three percent.')
  ]}));

V.section('In short');
V.scene({id:'recap',fig:'cards',w:920,opts:{cols:2,items:[
    {k:'Rent or buy, without coins',h:'Buy on day '+K('B')+': '+K(R`2 - 1/B`),d:'the best possible without coins',c:C.blue},
    {k:'Rent or buy, with coins',h:'A random day: less than '+K(R`1.58`),d:'on average, with growing probabilities',c:C.green},
    {k:'Matching, greedy',h:'At least '+K('1/2'),d:'every pair ruins at most two',c:C.pink},
    {k:'Matching, random ranking',h:'At least '+K(R`1 - 1/e \approx 0.63`),d:'on average, one ranking for everybody',c:C.yellow}]},
  beats:[
    B('In short. ^Rent or buy, without coins: buy when you have spent almost as much as buying. ^With coins, less than one point five eight. ^With customers one at a time, greedy guarantees one half. ^A random ranking, sixty-three percent. Careful with the direction: where you pay, the ratio is above one, where you gain, it is below.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6),A('card',3,c3,.6)))
  ]});
V.chiusura({big:'When you do not know the future,<br><em>do not try to guess it</em>.',mid:'Balance what you have already spent with the cost of changing your mind.',
  say:'If one thing stays with you from this lesson, let it be this: ^when you do not know the future, do not try to guess it. ^Balance what you have already spent with the cost of changing your mind.',
  n:'Final review',next:'The mock exam,<br>one exercise after the other.',nextSay:'One dress rehearsal is left. In the final review we go through the mock exam, one exercise after the other, with everything we have seen.'});
})();
