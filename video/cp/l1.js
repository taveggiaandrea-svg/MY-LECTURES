/* Computer Programming, lesson 1: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:1,title:'What does numpy add to Python?',subject:'Computer Programming',poster:['wheel',.93]});

V.section('Introduction');
V.titleScene(1,'What does numpy add to Python?','Why plain Python is slow with numbers, and how a power of three can become negative.','Lesson one. What does numpy add to Python?');
V.scene({id:'console',fig:'code',w:900,scale:1,opts:{head:'The same power, twice',size:20,src:'a = 3\na**100\n# 515377520732011331036461129765621272702107522001\nb = np.int64(3)\nb**100\n# -2984622845537545263',groups:[[0,1],[2],[3,4],[5]],hide:[0,1,2,3],notes:['A power of 3 cannot be negative.']},beats:[
  B('Open Python and compute three to the power of one hundred. ^You get a number with forty-eight digits.',all(A('show',0,0,.5),A('show',1,c0,.5))),
  B('Now do the same with a numpy integer. ^The answer is negative. And no power of three is negative.',all(A('show',2,0,.5),A('show',3,c0,.5),A('note',0,V.c(0,1.6),.6)))
]});
V.scene(V.cp('c1pow',{id:'pow',init:()=>V.setSl('exponent',1),beats:[
  B('Let us look at all the exponents, one by one. Each dot is what numpy stores. As long as it is blue, the number is right. ^Two, three, ten, thirty: everything is fine.',{run:sldC('exponent',1,38,c0,.55*6),min:9}),
  B('Up to thirty-nine. ^At forty the dot falls out of the band, and from there on the numbers jump up and down, with no sense at all.',{run:sldC('exponent',38,100,c0,4),min:9}),
  B('No warning, no error. By the end of this lesson you will know why it happens exactly there. First, a simpler question. Why does numpy exist?')
]}));

V.section('Easy to write, slow to run');
V.scene({id:'squares',fig:'code',w:900,scale:1,opts:{head:'The first n squares',size:20,src:'l = [i**2 for i in range(n)]      # a Python list\na = np.arange(n)**2               # a numpy array',hide:[1],notes:['Python was made to be easy to write. Not to be fast.','One operation on the whole array, no visible loop.']},beats:[
  B('Python was designed to be readable, and to let you write programs quickly. ^It was not designed to be fast. In this line it checks the type of every single number, a million times.',all(A('line',0,0,.5),A('note',0,c0,.6))),
  B('numpy adds a container for numbers, the array, ^and operations that work on the whole array at once, in compiled code.',all(A('show',1,0,.5),A('line',1,0,.5),A('note',1,c0,.6)))
]});
V.scene(V.cp('c1tempo',{id:'tempo',prima:V.misura,beats:[
  B('The difference is not small. These are the times measured for a million squares: the list takes about sixty-three times as long as a program in C, and forty-eight times as long as numpy.'),
  B('Thirty-seven milliseconds, once, are nothing. But an algorithm repeats these operations thousands of times. And then one version finishes while you watch, and with the other you go and get a coffee.')
]}));

V.section('A number with a fixed size');
V.scene(V.cp('c1wheel',{id:'wheel',beats:[
  B('What do you give up for this speed? In numpy every number has a fixed number of bits. Take only four: sixteen combinations, and so sixteen numbers, from minus eight to seven, placed around a wheel.'),
  B('We are on five. ^Add one: six. ^Add one more: seven, the largest. ^And one more. There is no eight. The wheel goes round, and you are at minus eight.',{run:all(pressC('+1',c0),pressC('+1',c1),pressC('+1',c2)),min:11}),
  B('This is called overflow. The hardware does not stop, and does not complain. It simply goes around.')
]}));
V.scene({id:'range',fig:'formula',w:900,scale:1,opts:{head:'int64: 64 bits',size:29,tex:R`\begin{gathered}⟦1|-2^{63} \;\le\; x \;\le\; 2^{63}-1⟧\\[.7em]⟦2|3^{39} \approx 4.05 \cdot 10^{18}⟧ ⟦3|\;\lt\; 9.22 \cdot 10^{18} \;\lt\;⟧ ⟦4|3^{40} \approx 1.22 \cdot 10^{19}⟧\end{gathered}`,notes:['That is why the powers of 3 break at 40.']},beats:[
  B('A numpy integer has sixty-four bits by default. ^It goes from minus two to the sixty-three, to two to the sixty-three minus one.',A('piece',1,c0,.6)),
  B('Three to the thirty-nine ^is just below the limit. ^Three to the forty is above it. That is where our dots went mad. ^Mystery solved.',all(A('piece',2,0,.5),A('piece',3,c0,.5),A('piece',4,c1,.5),A('note',0,c2,.6)))
]});
V.scene(V.cp('c1byte',{id:'byte',beats:[
  B('The smaller the type, the easier it is to fall into the trap. uint8 uses one byte, and goes from zero to two hundred and fifty-five. It is the type of the pixels in a picture. Two hundred plus thirty: fine.'),
  B('Two hundred plus one hundred ^should be three hundred. numpy says forty-four: three hundred minus two hundred and fifty-six.',{run:sldC('second number',30,100,0,2),min:7})
]}));

V.section('The array');
V.scene(V.cp('c1dtype',{id:'dtype',beats:[
  B('The heart of numpy is the ndarray. It has a fixed size, and one type for all its elements. That is what makes it fast.'),
  B('But watch what happens if ^one single element has a decimal point: all of them become decimals. ^And if that element is a piece of text, all the numbers become text. No error, once again.',{run:all(tp(3,c0),tp(3,c1)),min:9})
]}));
V.scene(V.cp('c1nd',{id:'nd',beats:[
  B('An array can have several dimensions. Here two rows and three columns: its shape is two, three. You choose an element with one index for each axis, and counting starts from zero.'),
  B('^Row one, column two. ^Add a row, and the shape changes with it. In the next lessons, reading the shape will be the first thing to do, every time.',{run:all(tp('1-2',c0),sldC('rows',2,3,c1,.6)),min:9})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','numpy: arrays with one type and a fixed size, and operations on all the elements at once.'],['mid','In exchange, numbers with a <em>fixed number of bits</em>, which overflow in silence.'],['big','Next: where do these numbers live in memory?']]},beats:[
  B('To sum up. numpy gives you arrays with one type and a fixed size, and operations on the whole array: speed. ^In exchange its numbers have a fixed number of bits, and when they are too large they go around without telling you. ^In the next lesson we look inside the memory of the computer, to see where these numbers live.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5)))
]});
})();
