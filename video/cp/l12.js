/* Computer Programming, lesson 12: script and direction of the video. */
(()=>{
const V=window.V,{K,C}=V.M,{B,A,all,pressC,sldC,ringC,tp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2),c3=V.c(3);
const R=String.raw;
V.lesson({n:12,title:'How do you shrink a picture without squashing it?',subject:'Computer Programming',poster:['carve',.9]});

V.section('Introduction');
V.titleScene(12,'How do you shrink a picture without squashing it?','Find the line of pixels that nobody will miss, take it out, repeat.','Lesson twelve. How do you shrink a picture without squashing it?');
V.scene(V.cp('c12carve',{id:'carve',prima:()=>V.stage.querySelectorAll('button').forEach(b=>{if(b.textContent.includes('photo'))b.remove()}),beats:[
  B('You have a wide picture and a narrow space. You could squash it, and everybody gets thin. You could cut off a side, and lose the tree. Or you can take away the lines of pixels where nothing is happening. The pink line is the first one.'),
  B('^Forty lines out. ^Eighty. The castle, the balloon and the two people have kept their shape. Only the sky and the grass are narrower.',{run:all(sldC('columns removed',0,40,c0,1.4),sldC('columns removed',40,80,c1,1.6)),min:9.6}),
  B('Each line is called a seam: one pixel from every row, from top to bottom. Finding the best one is the problem of the last lesson, with pixels in the place of nodes.')
]}));

V.section('Where is nothing happening?');
V.scene(V.cp('c12grad',{id:'grad',beats:[
  B('First, a number for each pixel: how much would we miss it? Look at how different it is from its two neighbours in the row. ^Here, two on one side and zero on the other: on average, one.',{run:ringC(()=>[...V.stage.querySelectorAll('[data-t="a,1,1"]')],c0,{hold:3}),min:12.9}),
  B('^At the border there is only one neighbour. Here the two are equal, so zero. ^If the pixel changes, the number grows. Where the picture is flat you get zeros, on the edge of an object large numbers. We want the path that costs least.',{run:all(tp('a,0,0',c0),tp('a,0,0',c1)),min:14})
]}));
V.scene(V.cp('c12seam',{id:'seam',prima:()=>V.stage.querySelectorAll('button').forEach(b=>{if(b.textContent==='Clear')b.style.visibility='hidden'}),beats:[
  B('A seam starts from any pixel of the first row, ^and from one row to the next it can move by one column at most. ^Down here, ^then here, ^and here.',{run:all(tp('c,0,2',c0),tp('c,1,1',c1),tp('c,2,0',c2),tp('c,3,0',c3)),min:10.5}),
  B('In a picture with two hundred rows, each starting pixel opens up to three to the one hundred and ninety-nine seams. We will not try them all.')
]}));

V.section('The same scheme');
V.scene({id:'formula',fig:'formula',w:920,scale:1,opts:{head:'What is the minimum cost to arrive in pixel (i, j)?',size:33,tex:R`\begin{gathered}⟦1|c_{0j} = g_{0j}⟧\\[.7em]⟦2|c_{ij} = g_{ij} + \min\big( c_{i-1,\,j-1},\; c_{i-1,\,j},\; c_{i-1,\,j+1} \big)⟧\end{gathered}`,notes:['first row: just the pixel','below: the pixel, plus the cheapest of the three above it'],list:false},beats:[
  B('Ask the small question: what is the minimum cost of a seam that arrives in this pixel? ^In the first row, it is the pixel itself. ^Below, you pay the pixel, and you arrive from the cheapest of the three above.',all(A('piece',1,c0,.6),A('note',0,c0,.5),A('piece',2,c1,.7),A('note',1,c1,.5)))
]});
V.scene(V.cp('c12fill',{id:'fill',aria:.95,beats:[
  B('^The first row is copied. ^Then two, plus the smaller of one and one: three. At the border there are only two pixels above. ^One, plus the smallest of the three: one and a half, coming from the right.',{run:all(V.stepC(1,c0),V.stepC(2,c1),V.stepC(3,c2)),min:13.9}),
  B('^And so on, row after row. In the third table we write where each minimum came from: minus one, zero or plus one column. ^The last row now holds the costs of complete seams.',{run:V.playC(3,17,.8,8),min:13.4})
]}));
V.scene(V.cp('c12back',{id:'back',aria:.95,beats:[
  B('Now climb back up. ^The smallest number of the last row is two: the best seam ends there. ^Its note says minus one: go up, and one column to the left. ^Zero: straight up.',{run:all(tp('c,4,1',c0),V.onceC(V.c(0,.05),()=>{}),tp('c,3,0',V.c(1,1.4)),tp('c,2,0',V.c(2,.7))),min:12.3}),
  B('^Plus one. ^Plus one again, and we are at the top. No search at all: we only read what we had written.',{run:all(tp('c,1,1',c0),tp('c,0,2',c1)),min:7.3})
]}));

V.section('One row at a time');
V.scene(V.cp('c12aux',{id:'aux',aria:.95,beats:[
  B('The inner loop can go. Put three copies of the previous row in a small matrix: as it is, shifted one way, and shifted the other way. Each column now holds the three candidates of one pixel.'),
  B('^One argmin along the columns picks all the winners together. ^The loop over the rows stays: each row needs the previous one finished.',{run:all(tp('x,0,0',c0),tp('x,2,1',V.c(0,.7)),tp('x,2,2',V.c(0,1.4)),tp('x,2,3',V.c(0,2.1))),min:9.4})
]}));
V.scene(V.cp('c12cut',{id:'cut',beats:[
  B('Then remove the seam. In each row, copy what comes before it and what comes after. ^One column less. Now pixels that were apart have become neighbours, so the differences must be computed again. ^And so on, one seam at a time.',{run:all(V.stepC(1,c0),V.stepC(2,c1)),min:15})
]}));
V.scene({id:'recap',fig:'text',w:880,scale:1,opts:{gap:20,lines:[['kick','To take away'],['mid','Fill the table of the costs, row by row.'],['mid','Next to each minimum, write where it came from.'],['mid','Read the solution backwards. No search.'],['big','Next: an iron rod, and two bugs that everybody writes.']]},beats:[
  B('To sum up. Fill the table of the costs row by row. ^Next to each minimum, write where it came from. ^Then read the solution backwards. ^In the next lesson we cut an iron rod, with a recursive function, and we meet two bugs that everybody writes at least once.',all(A('line',0,0,.5),A('line',1,0,.5),A('line',2,c0,.5),A('line',3,c1,.5),A('line',4,c2,.5)))
]});
})();
