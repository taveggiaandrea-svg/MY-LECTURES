/* Lezione 16, video in inglese: scene, testo narrato e regia delle figure. */
(()=>{
const V=window.V,{K,S,H,C}=V.M,{B,A,all,tw,tt,tc,once,onceC,slide,play,press,pressC,dragPath,dragHd,capOn,fade,panel,hidePanels,side,build,ease,lerp}=V,c0=V.c(0),c1=V.c(1),c2=V.c(2);
const R=String.raw,pop=(i,w,d)=>tc(v=>{V.panels()[i].style.opacity=v},0,1,w,d||.7);
const SIDE={w:1000,css:V.SIDECSS,init:side};
const pick=i=>()=>{const b=V.stage.querySelectorAll('button')[i];b&&b.click()};      /* i bottoni con le immagini non hanno testo */

V.lesson({n:16,title:'How does a network learn without labels?'});

V.section('Introduction');
V.titleScene(16,'How does a network learn without labels?','The autoencoder: a network that learns to copy its own input by passing through a bottleneck. And its probabilistic version, the VAE, which can also invent new data.','Lesson sixteen. How does a network learn without labels?');
V.scene({id:'hook',fig:'aeidea',w:880,resH:3,
  beats:[
    B('A neural network learns by reducing the error between its output and a right answer. Without labels, there is no right answer. The idea of the autoencoder is to use the input itself as the right answer: the network receives an image, and must return the same image.'),
    B('Put like this, it seems useless: copying would be enough. But the network is built with a bottleneck in the middle. A first half, the encoder, turns the input into a vector with far fewer numbers: the code. A second half, the decoder, must reconstruct the input starting only from the code.',all(once(.3,pick(3)),once(.6,pick(5)),once(.85,pick(1)))),
    B('Eight numbers are not enough to remember any one hundred and forty-four pixels. They are enough if the images resemble each other, because then they can be described with a few characteristics: which digit it is, how tilted, how thick the stroke. Nobody tells the network which characteristics to use: it finds them by itself.',all(once(.35,pick(6)),once(.7,pick(2))))
  ]});

V.section('Training it');
build('ae','l16_ae',[
    B('Encoder and decoder are two networks like those of lesson twelve, attached to each other. To train them we need a number to make small. Follow an image along its path. We start from a data point, and nothing else: a grid of twelve by twelve pixels.',play(0,43.9,.5,.9)),
    B('The encoder, g, turns the one hundred and forty-four numbers into the code: here, eight numbers.',{run:play(44,87.9,.02,.8),min:7}),
    B('The decoder, f, receives only the eight numbers, and produces the reconstruction.',{run:play(88,131.9,.02,.8),min:7}),
    B('Did it come out well? A loss compares the data point with its reconstruction, pixel by pixel. Zero would mean a perfect copy.',play(132,175.9,.02,.7)),
    B('A single image is not enough to judge the network: take the mean of the loss over all the data.',{run:play(176,219.9,.02,.8),min:7}),
    B('And look for the weights of the two networks that make that mean as small as possible. It is a supervised problem in which the label of each data point is the data point itself: backpropagation and gradient descent, without changing anything.',play(220,274,.02,.4))
  ]);
V.scene({id:'aetrain',fig:'aetrain',resH:3.4,init:()=>V.seek(0),
  beats:[
    B('Watch that minimum while it is being sought. With random weights, noise comes out. After a few epochs, the same blob for every image: the mean of all the images, the best possible answer for one who has not yet learned to use the code. Then the network learns to tell them apart.',{run:play(0,120,.05,.97,true),min:17})
  ]});
V.scene({id:'bce1',fig:'bce1',resH:3.4,
  beats:[
    B('How do we measure the distance between two images? The simplest choice is the squared error, pixel by pixel. If the values lie between zero and one, like pixel intensities, the binary cross-entropy is often used: the loss of logistic regression, applied to each pixel. Move the true value: the bottom of the pink curve follows it. And it punishes confident mistakes much more than the squared error.',all(slide(0,.7,.2,.58,.76),slide(0,.2,.9,.8,.97)))
  ]});

V.section('How narrow the bottleneck');
V.scene({id:'bottleneck',fig:'bottleneck',w:880,
  beats:[
    B('How narrow to make the bottleneck is the most important choice. Too wide, and the network can copy without understanding anything. Too narrow, and it loses information that is needed. Three autoencoders, with two, eight and thirty-two numbers in the middle: with two, the reconstructions are blurred, and some digits get confused. With thirty-two, they are almost perfect.'),
    B('With the decoder removed, the encoder alone is a method for reducing the dimension, like PCA. But PCA can only project onto straight directions, while the encoder uses nonlinear activations, and can follow curved structures.')
  ]});

V.section('Two uses of the reconstruction error');
V.scene({id:'anomaly',fig:'anomaly',resH:3.4,
  beats:[
    B('An autoencoder learns to reconstruct well only data similar to those it was trained on. This flaw becomes a tool for anomaly detection: a data point with an unusually high reconstruction error is probably different from all the others. Show a stylized shoe to the network trained on digits: the decoder knows only digits, and tries to rebuild it with those.')
  ]});
V.scene({id:'denoise',fig:'denoise',w:880,
  beats:[
    B('The second use is the denoising autoencoder. In training, the input is corrupted with noise, but the clean image is what must be reconstructed. Copying is no longer any use: to succeed, the network must learn what real data look like.',press('Other images',.6))
  ]});

V.section('The limit: it cannot invent');
V.scene({id:'vaelatent',fig:'vaelatent',w:880,resH:3.4,init:hidePanels(1),
  beats:[
    B('The decoder turns a code into an image. It comes naturally to use it to generate: choose a code at random, and see what comes out. With an ordinary autoencoder it works badly, because nobody asked it to organize the space of the codes. The codes of the data occupy irregularly shaped islands. In between there are gaps, where the decoder was never trained.',dragPath(0,[[121,291],[180,240],[260,180],[300,260],[200,300]],.5,.97)),
    B('The remedy is a variant: the variational autoencoder, or VAE. Its codes fill a cloud around the origin, and we know where to draw from.',{run:all(pop(1,.2,.7),dragPath(1,[[241,213],[300,170],[200,150],[170,250],[250,260]],.3,.97)),min:11})
  ]});
V.scene({id:'vae2',fig:'cards',w:900,opts:{cols:2,head:'In the VAE, two things change',headOn:true,items:[{k:'First change',h:'The encoder returns a distribution',d:'for each coordinate of the code, a mean and a standard deviation: a bell. The code is drawn at random from it',c:C.yellow},{k:'Second change',h:'A new term in the loss',d:'it pushes each bell towards the standard Gaussian: mean zero, standard deviation one',c:C.pink}]},
  beats:[
    B('In the VAE, two things change. ^The first: the encoder does not return a point, but a distribution. For each coordinate of the code it produces a mean and a standard deviation, which describe a bell, and the code is drawn at random from that bell. So a whole small region of the latent space ends up corresponding to each image. ^The second: a term is added to the loss, which pushes each bell towards the standard Gaussian, with mean zero and standard deviation one.',all(A('card',0,c0,.6),A('card',1,c1,.6)))
  ]});
build('vae','l16_vae',[
    B('Build the loss on one coordinate of the code. The decoder asks for the reconstruction error, as before. On its own, though, it would push the encoder to narrow the bell down to a point: we would be back to the ordinary autoencoder.',play(0,43.9,.3,.9)),
    B('So we need a penalty that keeps the bells close to the standard one. First possible flaw: being far from zero. We pay the square of the mean.',play(44,87.9,.3,.8)),
    B('Second possible flaw: being too narrow, or too wide. A term that is zero when the standard deviation is one, and grows on both sides.',play(88,131.9,.02,.7)),
    B('Half the sum of the two is the Kullback-Leibler divergence between the yellow bell and the standard one: a measure of how much two distributions differ.',play(132,175.9,.02,.7)),
    B('The penalties of all the coordinates are added up, and the total is added to the reconstruction error: it is the loss of the VAE.',play(176,230,.02,.7))
  ]);
V.scene({id:'kl',fig:'kl',resH:3.4,
  beats:[
    B('Move mean and standard deviation: the penalty grows when the yellow curve moves away from zero, and when it becomes too narrow or too wide. The two terms of the loss pull in opposite directions, and both are needed. The first preserves the information. The second brings order to the latent space: together they force the clouds of the different images to stay close to the origin, side by side, without gaps.',all(slide('Mean',1.5,-2,.03,.2),slide('Mean',-2,0,.22,.34),slide('Standard',.6,2.3,.38,.5),slide('Standard',2.3,1,.54,.66)))
  ]});

V.section('Getting the gradient through chance');
build('rep','l16_rep',[
    B('There is a technical obstacle. Backpropagation must know how much the output changes if the mean or the standard deviation shifts slightly. But between them and the output there is a random draw, which cannot be differentiated. The reparameterization trick moves chance outside the network: draw a noise term from the standard Gaussian, without using the parameters. Here, zero point three came out.',play(0,43.9,.62,.95)),
    B('The encoder wanted a bell of width two: multiply the noise by the standard deviation.',{run:play(44,87.9,.02,.8),min:7}),
    B('And it wanted it centred at five: add the mean.',{run:play(88,131.9,.02,.8),min:6}),
    B('The code has the same distribution as before, but now it is an ordinary formula of mean and standard deviation, and it responds smoothly to both. The gradient can go through it.',play(132,186,.02,.8))
  ]);
V.scene({id:'reparam',fig:'reparam',resH:3.4,
  beats:[
    B('With the noise fixed, change mean and standard deviation: the yellow point moves smoothly. ^Then draw new noise.',{run:all(slide('Mean',5,2,.05,.3),slide('Standard',2,.6,.35,.6),pressC('New noise',c0),press('New noise',.9)),min:12})
  ]});

V.section('Generating');
V.scene({id:'manifold',fig:'manifold',w:820,
  beats:[
    B('Once the VAE is trained, the encoder can be set aside. To create a new data point, draw a code from the standard Gaussian, and pass it to the decoder. Here the decoder is applied to a grid of codes: none of these images is in the data. Moving through the latent space, one digit gradually turns into another.'),
    B('The price can be seen in the grid: the images of a VAE are a little blurred, because each code must be good for several nearby images. More recent generative models produce sharper images. The VAE remains the starting point for understanding them.')
  ]});

V.section('What to take away');
V.scene({id:'takeaway',fig:'text',w:900,scale:1,opts:{gap:18,lines:[['kick','If one thing stays with you'],['big','An autoencoder learns a compact representation because it must reconstruct the input <em>through a bottleneck</em>.'],['mid','a <span class="or">VAE</span> adds chance to the code, and a KL penalty'],['mid','and gets an orderly latent space, from which new data can be generated']]},
  beats:[
    B('If one thing from this lesson stays with you: an autoencoder learns a compact representation because it must reconstruct the input through a bottleneck. ^A VAE adds chance to the code, and a KL penalty, ^and so obtains an orderly latent space, from which new data can be generated.',all(A('line',0,0,.6),A('line',1,2,.8),A('line',2,c0,.6),A('line',3,c1,.6)))
  ]});
V.scene({id:'yourturn',fig:'lab_draw',w:880,capH:50,resH:4,
  beats:[
    B('On the page, below this video: this autoencoder has seen only digits. Draw something yourself, and see how it gives it back to you. Then the exercises and the quiz.',{run:all(capOn('<span><b>Your turn</b> · the challenge, the exercises and the quiz are on the page, below the video</span>'),once(.3,pick(3)),once(.65,pick(5))),min:9})
  ]});
V.scene({id:'next',fig:'text',w:860,scale:1,opts:{gap:22,lines:[['kick','Next · Lesson 17'],['big','A learner that must also decide.']]},
  beats:[
    B('So far, the data were always already collected. ^In the last two lessons the learner must also decide, and its decisions determine which data it will see.',{run:all(A('line',0,0,.6),A('line',1,c0,.9)),pad:1.6})
  ]});
})();
