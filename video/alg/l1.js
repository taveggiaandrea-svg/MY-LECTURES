/* Algoritmi, lezione 1, video in inglese: scene, testo narrato e regia delle figure della pagina. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,sldC,pressC,toc,tocchi,dt}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw;

V.lesson({n:1,title:'What does it mean to think in algorithms?',subject:'Algorithms'});

V.section('Introduction');
V.titleScene(1,'What does it mean to think in algorithms?','Two programs of a few lines do the same thing. One takes an hour, the other two and a half days.','Lesson one. What does it mean to think in algorithms?');
V.scene(V.pg('a1conta',{id:'count',w:900,init:V.LATO,
  beats:[
    B('You have a list of numbers, and you want to know how many times each one appears. Here there are twelve.'),
    B('The first method takes the numbers one at a time, and for each of them rereads the whole list, counting the equal ones. The second method reads the list only once, and keeps a sheet with one count for each value it has already seen.'),
    B('How many boxes will the first method look at? ^Place your bet. I say one hundred and forty-four.',sldC('your bet',24,144,c0,1.4)),
    B('Now let them run, one look per tick. ^The second method is already done. The first one starts again from the beginning, for every single number. In the end it has looked at one hundred and forty-four boxes, against twelve.',{run:pressC('Let them run',0),min:9.5}),
    B('With twelve numbers you do not even notice. But in general the first method needs n times n looks, and the second needs n. An algorithm is judged by how its work grows when the problem grows.')
  ]}));

V.section('One hour against two and a half days');
V.scene({id:'code',fig:'code',w:860,scale:1,opts:{head:'Two correct programs',size:21,
    src:'for v in arr:                    # first method\n    d[v] = arr.count(v)          # count rereads the list\n \nfor v in arr:                    # second method\n    d[v] = d.get(v, 0) + 1       # the dictionary finds v at once'},
  beats:[
    B('This example comes from a LinkedIn post shown in class. On the same data, one program took an hour, and the other two and a half days. Here they are in Python, and both are correct.'),
    B('The first one asks the list to count v. ^And count rereads the whole list, every time.',V.luce(1,c0)),
    B('The second one looks up v in a dictionary, ^and adds one. The dictionary finds v at once, however long the list is.',V.luce(4,c0))
  ]});
V.scene(V.pg('a1tempi',{id:'times',w:900,init:V.LATO,
  beats:[
    B('The dots are real measurements from the warm-up exercise, on lists from one hundred to one thousand numbers. Both axes move in steps of ten: each tick is ten times the one before.'),
    B('If n doubles, the first time, in pink, is multiplied by four, and the second, in blue, by two. The dashed lines continue the trend. ^Let us follow them.',{run:sldC('length',0,9,c0,4),min:12}),
    B('With one million numbers, the first method needs more than an hour, eighty-one minutes. The second one needs thirty-six thousandths of a second.'),
    B('With ten million, ^the first takes five and a half days. The second, a third of a second.',{run:sldC('length',9,12,c0,1.5),min:6})
  ]}));
V.scene({id:'bigo',fig:'formula',w:900,scale:1,opts:{head:'The order of growth',size:46,
    tex:R`⟦1|O(\nn^2)⟧⟦2|\qquad\qquad O(\nn)⟧`,
    notes:['“of the order of n squared”: constants are left out','a computer ten times faster only moves the wall a little further']},
  beats:[
    B('To say that something grows like n squared, without bothering about the constants, we write ^big O of n squared. The second method is ^big O of n.',all(A('piece',1,c0,.6),A('note',0,c0,.6),A('piece',2,c1,.6))),
    B('A computer ten times faster does not change the story. ^It only moves a little further the point where the first method becomes useless.',A('note',1,c0,.6))
  ]});

V.section('Time is not always what is missing');
V.scene({id:'missing',fig:'cards',w:900,opts:{cols:2,head:'What is missing?',headOn:true,items:[
    {k:'Memory',h:'Count the different visitors of a website',d:'without storing billions of addresses · lessons 11 and 12',c:C.blue},
    {k:'The future',h:'Rent the skis or buy them?',d:'without knowing how many times you will go · lesson 15',c:C.yellow},
    {k:'Time',h:'The shortest tour of 40 cities',d:'trying every order: a number of tours with 47 digits · lesson 10',c:C.pink},
    {k:'Privacy',h:'Publish the percentage of sick people',d:'and nobody can trace a single patient: <b>differential privacy</b>',c:C.green}]},
  beats:[
    B('Speed is the first thing that comes to mind, but it is not the only resource that can run out. ^A website wants to know how many different visitors it had, and cannot store billions of addresses. What is missing is memory.',A('card',0,c0,.7)),
    B('You have to decide whether to rent skis or to buy them, ^without knowing how many times you will go. What is missing is the future.',A('card',1,.1,.7)),
    B('A courier looks for the shortest tour of forty cities, trying every order. The number of tours has forty-seven digits: what is missing is time.',A('card',2,.1,.7)),
    B('And a hospital wants to publish a percentage, but nobody must be able to trace a single patient. Here the data are there, and they must be protected.',A('card',3,.1,.7)),
    B('The same problem asks for different algorithms, depending on what you are missing.')
  ]});

V.section('Remove the details until the problem is left');
/* il collegamento meno costoso, calcolato sulle stesse posizioni della figura */
const P=[[70,70],[205,48],[330,96],[480,60],[110,205],[255,190],[400,215],[500,170]],T=[];
(()=>{const g=P.map((_,i)=>i),E=[];P.forEach((p,a)=>P.forEach((q,b)=>{if(b>a)E.push([a,b,Math.round(Math.hypot(p[0]-q[0],p[1]-q[1])/10)])}));E.sort((x,y)=>x[2]-y[2]);
  E.forEach(([a,b])=>{if(g[a]!==g[b]){const z=g[b],w=g[a];g.forEach((x,i)=>{if(x===z)g[i]=w});T.push(a,b)}})})();
V.scene(V.pg('a1isole',{id:'islands',w:900,init:V.LATO,
  beats:[
    B('The course starts from very concrete problems. Here is one: eight islands to connect with bridges. Each bridge costs as much as it is long, and in the end you must be able to walk from every island to every other.'),
    B('^Tap an island, then another one, and there is a bridge. The two islands now have the same color, because they belong to the same group.',tocchi(['n'+T[0],'n'+T[1]],c0,1.1)),
    B('Let us keep joining groups that are still apart, until a single group is left.',{run:tocchi(T.slice(2).map(v=>'n'+v),.3,.62),min:9}),
    B('Seven bridges, and this is the least you can spend. How to find it every time is the topic of lesson ten.'),
    B('If the islands were computers to wire, or towns to connect to the power grid, the reasoning would not change at all. We remove everything that is not needed, and the method we find works for a thousand problems at once.')
  ]}));

V.section('The seven bridges');
V.scene(V.pg('a1ponti',{id:'bridges',w:900,init:V.LATO,
  beats:[
    B('Königsberg, seventeen thirty-six. A river cuts the city into four pieces of land, joined by seven bridges. Is there a walk that crosses every bridge exactly once?'),
    B('The second drawing is the same problem, reduced to the bone: ^one point for each piece of land, one line for each bridge.',V.markC(()=>[...V.svgs()[1].querySelectorAll('circle[r="21"]')],c0,{hold:2.5})),
    B('Let us try. ^We start from the north bank, and we cross one bridge after the other.',{run:tocchi(['n0','e0','e1','e4','e5','e2','e3'],c0,1.15),min:11}),
    B('Six bridges, and we are stuck on the south bank. The last one is somewhere else.'),
    B('For this walk it does not matter how wide an island is, or where the cathedral stands. Only which lands are joined, and by how many bridges. Euler erased everything else, and was left with a graph: points, called vertices, and lines that join them, called edges.'),
    B('You can reach six bridges, never seven. But failing ten times does not prove that it is impossible: we need an argument. It comes in lesson two, and it takes two lines.')
  ]}));

V.section('Why not leave it to AI?');
V.scene({id:'ai',fig:'cards',w:900,opts:{cols:2,head:'If AI writes the code, why study algorithms?',headOn:true,items:[
    {k:'First',h:'AI is an algorithm too',d:'not magic: it meets the same limits of <b>time, memory and information</b>',c:C.teal},
    {k:'Second',h:'You can only ask for what you know is possible',d:'for example, counting the different items of a huge list with <b>very little memory</b> (lesson 11)',c:C.pink}]},
  beats:[
    B('In this course you may write code with the help of AI. So why study algorithms? ^First, because an AI model is an algorithm too, not magic, and it meets the same limits of time, memory and information.',A('card',0,c0,.7)),
    B('Second, because you can only ask for what you know to be possible. ^If you do not know that the different items of a list can be counted with a handful of numbers in memory, it will not occur to you to ask.',A('card',1,.1,.7))
  ]});

V.section('In short');
V.scene({id:'double',fig:'cards',w:920,opts:{cols:4,head:'If '+K(R`\nn`)+' doubles, the work is multiplied by…',headOn:true,items:[
    {k:'linear',h:K(R`O(\nn)`),d:'<b>× 2</b><br>counting with the dictionary',c:C.green},{k:'quadratic',h:K(R`O(\nn^2)`),d:'<b>× 4</b><br>counting by rereading',c:C.yellow},
    {k:'cubic',h:K(R`O(\nn^3)`),d:'<b>× 8</b><br>three nested loops',c:C.orange},{k:'exponential',h:K(R`O(2^{\nn})`),d:'<b>× '+K(R`2^{\nn}`)+'</b><br>the old work, squared',c:C.red}]},
  beats:[
    B('So here is the question to ask: what happens to the work when the problem doubles? ^If it is linear, it doubles. ^If it is quadratic, it is multiplied by four.',all(A('card',0,c0,.6),A('card',1,c1,.6))),
    B('If it is cubic, ^by eight. And if it is exponential, as when you try all the subsets, ^the old work gets squared.',all(A('card',2,0,.6),A('card',3,c1,.6)))
  ]});
V.scene({id:'takeaway',fig:'text',w:860,scale:1,opts:{gap:24,lines:[['kick','If one thing stays with you'],['big','Before writing code, ask what happens to the work<br>when the problem <em>doubles</em>,'],['mid','and which resource you are really missing.']]},
  beats:[
    B('If one thing stays with you from this lesson, let it be this: ^before writing code, ask what happens to the work when the problem doubles, ^and which resource you are really missing.',all(A('line',0,0,.5),A('line',1,c0,.6),A('line',2,c1,.6)))
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 2'],['big','The vocabulary of graphs,<br>and the seven bridges solved by counting.']]},
  beats:[
    B('Next time we put order in the vocabulary of graphs, and we solve the seven bridges just by counting.',all(A('line',0,0,.5),A('line',1,.15,.6)))
  ]});
})();
