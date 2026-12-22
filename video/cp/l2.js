/* Computer Programming, lesson 2: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:2,title:'How does an array live in memory?',subject:'Computer Programming',poster:['list',.9]});

V.section('Introduction');
V.titleScene(2,'How does an array live in memory?','Bytes, addresses, headers and pointers, and why a table is really a line.','Lesson two. How does an array live in memory?');
V.scene({id:'start',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Start here'],['mid','You write <code>[2, 14, 3, 8]</code>, and press Enter.'],['big','Where do these four numbers go?']]},beats:[
  B('You write a list of four numbers, and press Enter. ^Where do they go?',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.6)))
]});

V.section('A line of bytes');
V.scene(V.cp('c2ram',{id:'ram',beats:[
  B('The memory of a computer is a very long row of boxes. Each box holds one byte, eight bits, and has a number, its address. Our list was written in the boxes from three to six.'),
  B('But look at the others. They are not empty: they contain bits left there by something else, and those too can be read as numbers. Nothing in the bits tells you where the list begins, or where it ends.')
]}));
V.scene(V.cp('c2bin',{id:'bin',beats:[
  B('How do eight bits make a number? Each position is worth a power of two, from one hundred and twenty-eight down to one. Fourteen is eight plus four plus two.'),
  B('Switch on the last bit, ^and it becomes fifteen. ^Switch on the first, and you add one hundred and twenty-eight.',{run:all(tp(7,c0),tp(0,c1)),min:7})
]}));
V.scene(V.cp('c2hdr',{id:'hdr',beats:[
  B('numpy puts a small block of information in front of the data: the header. It says how many elements there are, and of what type. Your variable contains only the address of the header. It is a pointer.'),
  B('The type is essential. These are four numbers of one byte each. ^Read them in pairs, and they are two different numbers. ^Read them all together: a single number, more than one hundred and thirty-four million. The bits have not changed at all.',{run:all(pressC('uint16',c0),pressC('uint32',c1)),min:11})
]}));

V.section('Why a list is different');
V.scene(V.cp('c2list',{id:'list',beats:[
  B('In an array the elements are next to each other, all of the same size. In a Python list you can replace an element with anything, even with an enormous number that needs twenty bytes. If the values were side by side, everything after it would have to move.'),
  B('So Python does something else. The list contains only addresses, all of the same length, and each one leads to an object that lives somewhere else. ^Whatever you replace, only one address changes.',{run:tp(1,c0),min:9}),
  B('Total freedom, then. The price is that for each element you have to follow a pointer, find out its type, and only then use it.')
]}));
V.scene(V.cp('c2time',{id:'time',prima:V.misura,beats:[
  B('This is where the speed comes from. In an array the next element is in the next box, and its type is already known. Adding a million random numbers, with the sum of numpy, takes about nine times less than with a list.')
]}));

V.section('A table is a line');
V.scene(V.cp('c2two',{id:'two',beats:[
  B('Memory has only one dimension. So where does a table go? One way is a list of rows, each in a different place, reached through other pointers. ^numpy uses only one block: a header with the shape, and then all the numbers in a row.',{run:V.boxC(()=>V.svgs()[1].querySelector('rect'),c0,{hold:.1}),min:9})
]}));
V.scene(V.cp('c2order',{id:'order',beats:[
  B('In which order? Normally one row after the other. The element in row i and column j is at position i times the number of columns, plus j. ^Row one, column zero: three times one plus zero, position three.',{run:tp('1-0',c0),min:9}),
  B('^Row one, column two: position five. Just a multiplication and an addition: numpy does not search for an element, it calculates where it is.',{run:tp('1-2',c0),min:7})
]}));
V.scene(V.cp('c2axis',{id:'axis',beats:[
  B('When you add up a table you have to say along which axis. Axis zero goes down the rows: you get one number for each column, four and six. The axis you name is the one that disappears.'),
  B('^Axis one goes along the columns, and you get one number for each row: three and seven.',{run:pressC('axis=1',c0),min:6})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','An array: a header, and then the values, <em>one next to the other</em>.'],['mid','A list: addresses, which lead to objects scattered in memory.'],['mid','A table is flattened row by row: position = row × columns + column.'],['big','Next: computing on a whole array at once.']]},beats:[
  B('To sum up. An array is a header followed by the values, one next to the other. ^A list is a row of addresses that lead to objects scattered around. ^And a table is flattened one row after the other. ^In the next lesson we use all this to compute without writing a single loop.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
