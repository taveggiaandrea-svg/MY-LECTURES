/* Microeconomia, lezione 4, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,tw,once,onceC,press,pressC,capOn,tapC,sld,sldC}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;

V.lesson({n:4,title:'How much is certainty worth?',subject:'Microeconomics'});

V.section('Introduction');
V.titleScene(4,'How much is certainty worth?','Risk: risk aversion, the certainty equivalent, the Arrow-Pratt coefficient and stochastic dominance between lotteries.','Lesson four. How much is certainty worth?');
V.scene(V.pg('ab4',{id:'ab',w:660,
  beats:[
    B('In lesson three the prizes were anything at all. Here they are sums of money, so every lottery has an expected value: the average of the prizes, weighted by their probabilities.'),
    B('Two securities. A share pays one euro or nine euros, with the same probability. A bond pays five euros for sure. Both have an expected value of five. Which do you prefer?'),
    B('Alice dislikes risk, Bianca likes it, and Carlo does not care. They face the same two lotteries, with the same expected value, and rank them in three different ways. This lesson gives a precise name to these three people, and then measures how risk averse Alice is.')
  ]}));

V.section('Three attitudes towards risk');
V.scene({id:'attdef',fig:'formula',w:920,scale:1,opts:{head:'Compare every lottery with its expected value, for sure',size:32,
    tex:R`\begin{gathered}⟦1|\textbf{risk averse:}\;\; [E[\Lp]] \pf \Lp⟧\\[.6em]⟦2|\textbf{risk neutral:}\;\; [E[\Lp]] \ind \Lp⟧\\[.6em]⟦3|\textbf{risk loving:}\;\; \Lp \pf [E[\Lp]]⟧\end{gathered}`,
    notes:['strictly risk averse: '+K(R`[E[\Lp]] \spf \Lp`)+' whenever '+K(R`\Lp`)+' has more than one possible prize']},
  beats:[
    B('The definition compares each lottery with one thing only: its own expected value, received for sure. It applies to any preference over lotteries, even one not consistent with expected utility.'),
    B('A preference is risk averse ^if the expected value for sure is always at least as good as the lottery. ^Risk neutral if the two are always indifferent. ^Risk loving if the lottery is always at least as good.',all(A('piece',1,c0,.6),A('piece',2,c1,.6),A('piece',3,c2,.6))),
    B('Strictly risk averse if the sure expected value is strictly better, for every lottery with more than one possible prize.',A('note',0,.1,.6))
  ]});
V.scene({id:'insure',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','In real life'],['mid','Buying insurance: paying to get <em>closer</em> to the expected value.'],['mid','Gambling: paying for a lottery with a <span class="rd">lower</span> expected value.'],['p','The same person can insure her house and buy a lottery ticket: then she is in none of the three categories.']]},
  beats:[
    B('Whoever buys insurance pays to replace a lottery with something closer to its expected value: ^a sign of strict risk aversion.',A('line',1,0,.6)),
    B('Whoever gambles pays to replace a sure sum with a lottery of lower expected value: ^those preferences are not risk averse.',A('line',2,0,.6)),
    B('Two limits of the definition. It asks for consistency over all lotteries, so the three categories do not cover every case: ^the same person can insure her house and buy a lottery ticket. And it is not very operational: to classify someone, we would have to check every lottery against its expected value.',A('line',3,c0,.6))
  ]});

V.section('With expected utility, the shape of a curve is enough');
V.scene({id:'jensen',fig:'formula',w:900,scale:1,opts:{head:'Risk aversion with expected utility',size:40,
    tex:R`⟦1|\sum_z \Lp(z)\,\vv(z)⟧⟦2|\;\;\le\;\;⟧⟦3|\vv\Big(\sum_z \Lp(z)\,z\Big) = \vv(E[\Lp])⟧`,
    notes:['Jensen’s inequality: it defines the <b>concave</b> functions, whose curve lies above every chord']},
  beats:[
    B('If the preference is consistent with expected utility, risk aversion becomes an inequality between two numbers: ^the expected utility of the lottery, ^and the utility of its expected value.',all(A('piece',1,c0,.6),A('piece',2,c1,.4),A('piece',3,c1,.7))),
    B('This is Jensen’s inequality, and it is the property that defines concave functions: the curve lies above every one of its chords.',A('note',0,.1,.6))
  ]});
V.scene(V.pg('risk',{id:'risk',w:940,init:V.sideM,
  beats:[
    B('On the horizontal axis, money. On the vertical axis, the value v. The lottery gives x with probability alpha, and y otherwise. The yellow point, on the curve, is the utility of the expected value for sure. The teal point, on the chord, is the expected utility of the lottery.'),
    B('With a concave v, the curve lies above the chord: risk averse. ^With a linear v, curve and chord coincide: risk neutral. ^With a convex v, the curve lies below the chord.',{run:all(pressC(1,c0),pressC(2,c1)),min:10}),
    B('Back to the square root, ^and move the prizes: whatever the lottery, the curve stays above the chord.',{run:all(pressC(0,c0),sldC('amount x',10,45,c0,1.6),sldC('amount y',90,60,2.6,1.4)),min:8}),
    B('With expected utility: risk aversion is a concave v, strict aversion a strictly concave v, neutrality a linear v. If v can be differentiated twice, aversion means a second derivative that is never positive.')
  ]}));
V.scene({id:'marginal',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Strict concavity'],['big','Each extra euro is worth <em>less</em><br>than the one before.'],['p','So a fair bet, win one euro or lose one euro, is not worth taking.']]},
  beats:[
    B('Strict concavity means a decreasing marginal utility of money: ^one euro more brings less utility than one euro less takes away. ^That is why a fair bet, win one euro or lose one euro, is not worth it.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});

V.section('The certainty equivalent');
V.scene({id:'cedef',fig:'formula',w:900,scale:1,opts:{head:'The certainty equivalent',size:42,
    tex:R`⟦1|\vv\big(\ceq(\Lp,\vv)\big)⟧⟦2|\;=\;\sum_z \Lp(z)\,\vv(z)⟧`,
    notes:['the sum of money the person finds exactly as good as the lottery']},
  beats:[
    B('Back to the share that pays one or nine. Alice is indifferent between the share and some sure sum. So are Bianca and Carlo, each with a sum of their own. What can we say about the three sums?'),
    B('Given a Bernoulli function v, the certainty equivalent of a lottery ^is the sum of money that the person finds exactly as good as the lottery: ^its utility equals the expected utility.',all(A('piece',1,c0,.6),A('note',0,c0,.6),A('piece',2,c1,.7)))
  ]});
V.scene(V.pg('ce4',{id:'ce',w:820,
  beats:[
    B('It is built in three moves. Take the expected utility, on the chord above the expected value. Move horizontally to the curve. Then go down to the money axis.'),
    B('The same lottery, one or nine with probability one half, for three Bernoulli functions. For Alice, the logarithm, the certainty equivalent is three. For Carlo, linear, it is five. For Bianca, the square, it is the square root of forty-one: about six point four.'),
    B('Alice accepts three sure euros in place of a lottery that is worth five on average. She gives up some expected return in exchange for certainty.')
  ]}));
V.scene({id:'ceprop',fig:'cards',w:940,opts:{cols:3,head:'With expected utility, three ways of saying the same thing',headOn:true,items:[
    {k:'One',h:'Risk averse',d:K(R`[E[\Lp]] \pf \Lp`)+' for every lottery',c:C.blue},
    {k:'Two',h:'A concave '+K(R`\vv`),d:'the curve lies above every chord',c:C.yellow},
    {k:'Three',h:K(R`\ceq(\Lp,\vv) \le E[\Lp]`),d:'the certainty equivalent never exceeds the expected value',c:C.orange}]},
  beats:[
    B('This holds in general, because v is increasing. For a preference with expected utility, these three properties are equivalent: ^risk aversion, ^a concave Bernoulli function, ^and a certainty equivalent never above the expected value.',all(A('card',0,c0,.6),A('card',1,c1,.6),A('card',2,c2,.6)))
  ]});

V.section('Measuring aversion');
V.scene({id:'arrow',fig:'formula',w:900,scale:1,opts:{head:'The Arrow-Pratt coefficient',size:44,
    tex:R`⟦1|r_A(z)⟧⟦2|\;=\;-\,\frac{\vv''(z)}{\vv'(z)}⟧`,
    notes:[K(R`k\vv + h`)+' has second derivative '+K(R`k\vv''`)+': a different number for the same person','dividing by '+K(R`\vv'`)+' cancels '+K('k')+'; the minus sign makes it positive for a concave '+K(R`\vv`),K(R`\ln z`)+': '+K('1/z')+' &nbsp;·&nbsp; '+K(R`\sqrt z`)+': '+K('1/(2z)')+' &nbsp;·&nbsp; '+K('z')+': '+K('0')]},
  beats:[
    B('Knowing whether someone is risk averse is not enough: we want to know how much. Aversion comes from the curvature of v, so the obvious candidate is the second derivative.'),
    B('But it has a flaw. ^In lesson three we saw that k times v plus h describes the same preferences as v. Its second derivative is k times v second: a different number for the same person.',A('note',0,c0,.6)),
    B('Dividing by the first derivative cancels k, ^and a minus sign makes the number positive for a concave v. ^This is the Arrow-Pratt coefficient of absolute risk aversion.',all(A('note',1,0,.6),A('piece',1,c0,.6),A('piece',2,c1,.7))),
    B('For the logarithm it is one over z. ^For the square root, one over two z: half as much, at every level of wealth. For a linear v, zero.',A('note',2,c0,.6))
  ]});
V.scene(V.pg('ap4',{id:'ap',w:660,
  beats:[
    B('Now we can compare two people. Here are the certainty equivalents of the lottery one or nine, for four Bernoulli functions, on the money line.'),
    B('The more concave the function, the further its certainty equivalent moves away from the expected value, to the left: from five for the linear one, to four for the square root, to three for the logarithm.'),
    B('Three plausible definitions of more risk averse: a higher Arrow-Pratt coefficient everywhere; a function that is a concave transformation of the other; a lower certainty equivalent for every lottery. They turn out to be equivalent. Comparing the logarithm with the square root, all three hold.')
  ]}));

V.section('When a lottery is better for everyone');
V.scene({id:'fosddef',fig:'formula',w:920,scale:1,opts:{head:'First-order stochastic dominance',size:34,
    tex:R`\begin{gathered}⟦1|\textstyle\sum_z \Lp(z)\vv(z) \;\ge\; \sum_z \Lq(z)\vv(z)⟧\\[.2em]⟦1|\text{for every non-decreasing } \vv⟧\\[1em]⟦2|\Longleftrightarrow\quad \FF(z) \le \GG(z) \;\text{ for every } z⟧\end{gathered}`,
    notes:[K(R`\FF(z)`)+': the probability of getting <b>at most</b> '+K('z')+' with '+K(R`\Lp`)+'; '+K(R`\GG`)+' the same for '+K(R`\Lq`)]},
  beats:[
    B('So far we compared people: the attitude towards risk is subjective. Now we compare lotteries, and ask something objective. When is a lottery better than another without any ambiguity?'),
    B('First criterion: ^everyone who maximizes an expected utility and prefers more money to less chooses p.',A('piece',1,c0,.7)),
    B('Second criterion, with the distribution function: F of z is the probability of getting at most z. ^Luckily, the two criteria are the same: p dominates q exactly when F never rises above G.',all(A('note',0,0,.5),A('piece',2,c0,.7))),
    B('At first sight the direction looks wrong. But a lower F means less probability on the small prizes.')
  ]});
V.scene(V.pg('fosd4',{id:'fosd',w:760,
  beats:[
    B('On the left, the example of the slides: prizes of one, ten and one hundred dollars. The distribution function of p never goes above that of q, so p dominates.'),
    B('On the right, the share and the bond from the beginning. The two curves cross, and neither dominates.'),
    B('Stochastic dominance is not complete: many pairs of lotteries cannot be compared, and that is exactly where the attitude towards risk matters. Alice and Bianca can disagree about the share and the bond, because neither dominates. It is, however, transitive.')
  ]}));

V.section('In short');
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','Risk averse, a <em>concave</em> Bernoulli function,<br>accepting less than the expected value for certainty:'],['big','the same thing.']]},
  beats:[
    B('If one thing stays with you from this lesson: ^with expected utility, being risk averse, having a concave Bernoulli function, and accepting less than the expected value to have certainty, ^are the same thing.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 5'],['big','And if nobody knows the probabilities?']]},
  beats:[
    B('In all these lotteries the probabilities were known. In the next lesson they are not.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
