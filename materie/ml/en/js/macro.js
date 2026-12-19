/* Machine Learning, English version: interface strings and the same KaTeX macros as the Italian page (one colour per variable) */
Object.assign(UI,{check:'Check',pickFirst:'Pick an answer first.',right:'Correct.',wrong:'Not quite.',play:'Play',pause:'Pause',seek:'Position in the animation',
  prev:'Previous lesson',next:'Next lesson',toc:'In this lesson',qnum:'Question',dl:'Download the lessons (Markdown, for NotebookLM)',dlFig:'Figure',dlMap:'Mind map',dlQuiz:'Quiz',dlAns:'Correct answer',dlExp:'Explanation',dlHint:'Hint',dlLesson:'Lesson',dlInq:'In-text quiz',reveal:'Show the solution',expl:'Why',noLang:'This lesson is not available in this language yet',partTag:'Part {p} · {d}',partEnd:'End of {d}\'s part',partEndTxt:'Lessons {a} to {b} are by {d}. From lesson {n} the course moves on to {d2}.',partStart:'{d}\'s part begins',partStartTxt:'Part {p} of the course starts here, taught by {d}.',partNav:'Part {p}: {d}',toLight:'Switch to light theme',toDark:'Switch to dark theme',ask:'Ask AI',askSend:'Ask',askKey:'Change key',askPrompt:'Gemini API key (kept only in this browser):',
  askSys:'You are a tutor. Answer in English, briefly and clearly, based on the lessons provided: first the open lesson, then the course map and the excerpts from other lessons. When you use another lesson, say which one. If the question goes beyond the course, say so.',
  askSlow:'no reply in time, trying the next model.',
  askFmt:'Write formulas in LaTeX between \\( \\) or \\[ \\], never with dollar signs.'});
Object.assign(UI,{exTag:'Work it out',exCheck:'Check',exEmpty:'Type a number in each box.',exRight:'Correct!',exWrong:'Not yet.',exSol:'Solution',
  progQuiz:'quizzes solved',progEx:'exercises',progAll:'Lesson completed!',
  vTitle:'Lesson video',vLang:{en:'in English',it:'in Italian'},vCC:'Captions',vSpeed:'Speed',vFull:'Full screen',vChapters:'Chapters'});
{const mc=(n,x)=>R`\htmlClass{k-${n}}{${x}}`;
Object.assign(MAC,{
  '\\Ws':mc('yellow','w'),'\\Wv':mc('yellow',String.raw`\mathbf{w}`),'\\Mm':mc('yellow','m'),'\\Bi':mc('yellow','b'),'\\Be':mc('yellow',String.raw`\beta`),
  '\\Xs':mc('blue','x'),'\\Xv':mc('blue',String.raw`\mathbf{x}`),'\\Xm':mc('blue','X'),'\\Ph':mc('blue',String.raw`\phi`),
  '\\Yy':mc('green','y'),'\\Yv':mc('green',String.raw`\mathbf{y}`),'\\Yh':mc('green',String.raw`\hat{y}`),
  '\\Ff':mc('green','f'),'\\Fh':mc('green',String.raw`\hat{f}`),'\\Fb':mc('green',String.raw`\bar{f}`),
  '\\cL':mc('pink',String.raw`\mathcal{L}`),'\\cl':mc('pink',String.raw`\ell`),
  '\\Et':mc('orange',String.raw`\eta`),'\\Kk':mc('orange','k'),'\\Bw':mc('orange',String.raw`\sigma`),'\\Rl':mc('orange',String.raw`\lambda`),
  '\\Eps':mc('purple',String.raw`\varepsilon`),'\\Sg':mc('purple',String.raw`\sigma`),
  '\\Gr':mc('teal',String.raw`\nabla`),
  '\\Al':mc('yellow',String.raw`\alpha`),'\\Sl':mc('pink',String.raw`\xi`),'\\Ka':mc('blue',String.raw`\kappa`),'\\Gk':mc('orange',String.raw`\gamma`)
});}
