/* Riepilogo della parte di D. Tonini (lezioni 17-20) */
MAPPA['120']={c:'Dal neurone ai modelli linguistici',r:[
  {t:'Logistica (17)',c:TEAL,v:['Sigmoide e log-odds','Odds ratio e^β','Massima verosimiglianza, AIC']},
  {t:'Neurone e percettrone (18)',c:ORG,v:['Somma pesata + attivazione','Δw = α·x·(y − ŷ)','Solo classi separabili']},
  {t:'MLP (18)',c:PINK,v:['Strati nascosti','Retropropagazione e gradiente','Caso frodi: SMOTE, 9 architetture']},
  {t:'Immagini (19)',c:BLUE,v:['CNN: filtri condivisi','CONV, ReLU, POOL, FC, softmax','ViT; caso retail 67%']},
  {t:'Testo (20)',c:GRN,v:['Embedding e Word2Vec','RNN, LSTM','Transformer e LLM']}]};
MAPPA['120a']={c:'Concetti comuni',r:[
  {t:'Pesi',c:TEAL,v:['Li impara la rete','L\'architettura la sceglie chi progetta']},
  {t:'Attivazioni',c:PUR,v:['Sigmoide, tanh, ReLU','Servono per la non linearità']},
  {t:'Addestrare',c:ORG,v:['Errore da minimizzare','Discesa del gradiente, epoche','Minimi locali']},
  {t:'Valutare',c:GRN,v:['Matrice di confusione, soglia','Sensibilità, precisione','ROC e AUC']},
  {t:'Rischi',c:RED,v:['Overfitting: regolarizzare, testare','Scatola nera','Costo di calcolo']}]};
MAPPA['120b']={c:'Dati non tabellari',r:[
  {t:'Immagine',c:BLUE,v:['Cubo di numeri 0-255','Kernel che scorre: feature map','(W − F + 2P)/S + 1']},
  {t:'Classificare',c:PINK,v:['Pooling rimpicciolisce','FC + softmax','Top-5 sotto gli umani dal 2015']},
  {t:'Parole',c:YEL,v:['One-hot sparsa','Embedding densi, coseno','CBOW e skip-gram']},
  {t:'Sequenze',c:GRN,v:['RNN: stato nascosto','LSTM: cancelli','Transformer: attenzione']}]};
EX['120a']=()=>({q:'Nella campagna della lezione 17, una <b>donna inattiva di 50 anni</b>: qual è il logit e la probabilità prevista di risposta?',
  f:[{l:'logit',a:-.8555,t:.002},{l:'probabilità (in %)',a:29.82,t:.15}],h:'Logit = −0,8005 − 0,0011 · 50 (GENDER e ACTIVITY valgono 0).',s:'Logit = −0,8005 − 0,055 = −0,8555; π = 1 / (1 + e<sup>0,8555</sup>) = 0,298, circa il 29,8%.'});
EX['120b']=()=>({q:'Uno strato convoluzionale riceve 64×64×3, usa 16 filtri 3×3, passo 1 e bordo 1. Quanto è larga l\'uscita e quanti parametri ha lo strato?',
  f:[{l:'larghezza in uscita',a:64,t:0},{l:'parametri',a:448,t:0}],h:'(W − F + 2P)/S + 1; parametri (F · F · C + 1) · K.',s:'(64 − 3 + 2)/1 + 1 = 64: il bordo 1 conserva la dimensione. Parametri (3 · 3 · 3 + 1) · 16 = 28 · 16 = 448.'});
EX['120c']=()=>({q:'Un percettrone con pesi 0,5 e −0,3, soglia 0,1 e \\(\\alpha=0{,}1\\) riceve \\(x=(1;\\ 0{,}5)\\) con valore vero 0. Quanto vale l\'input netto, e quanto diventa il primo peso dopo l\'aggiornamento?',
  f:[{l:'net',a:.35,t:.001},{l:'nuovo w₁',a:.4,t:.001}],h:'net = 0,5 · 1 − 0,3 · 0,5. Se supera la soglia il percettrone risponde 1, e sbaglia.',s:'net = 0,5 − 0,15 = 0,35 > 0,1, quindi ŷ = 1 ma y = 0: Δw₁ = 0,1 · 1 · (0 − 1) = −0,1, nuovo w₁ = 0,4 (e w₂ diventa −0,35).'});
QZ['120']=()=>[
  {q:'Il coefficiente di una variabile in una regressione logistica è 0,7. Di quanto si moltiplicano gli odds per un aumento di 1 della variabile?',o:['0,7','circa 2,01','circa 1,7','circa 0,5'],a:1,e:'e^0,7 ≈ 2,01: gli odds raddoppiano circa, a parità delle altre variabili.',h:'L\'odds ratio è e^β.'},
  {q:'Quale di questi modelli non può risolvere lo XOR?',o:['Un MLP con 4 neuroni nascosti','Un percettrone','Una rete con due strati nascosti','Una CNN'],a:1,e:'Il percettrone traccia una sola retta; lo XOR non è linearmente separabile.',h:'Lezione 18.'},
  {q:'Che cosa è una «epoca» di addestramento?',o:['Un aggiornamento di un singolo peso','Un passaggio completo su tutte le osservazioni del training','Il tempo per calcolare l\'AUC','Il numero di strati della rete'],a:1,e:'Il percettrone del primo esempio converge alla sesta epoca.',h:'Lezione 18.'},
  {q:'Rispetto a un MLP, perché una CNN ha molti meno parametri su un\'immagine?',o:['Perché usa immagini più piccole','Perché i filtri sono piccoli e condivisi in tutte le posizioni','Perché non ha bias','Perché usa la sigmoide'],a:1,e:'912 parametri per 12 filtri 5×5×3, contro 308.310 di un MLP con 100 neuroni nascosti sulle stesse immagini.',h:'Lezione 19.'},
  {q:'Quale strato di una CNN non ha pesi da imparare?',o:['CONV','FC','POOL','Lo strato finale con softmax'],a:2,e:'Il pooling applica una funzione fissa (il massimo o la media); anche ReLU non ha pesi.',h:'Guarda la tabella degli strati della lezione 19.'},
  {q:'In Word2Vec, dove stanno gli embedding alla fine dell\'addestramento?',o:['Nell\'output della rete','Nei pesi fra lo strato di input e lo strato nascosto','In un dizionario scritto a mano','Nella matrice one-hot'],a:1,e:'La rete serve solo a imparare quei pesi: ogni riga è il vettore di una parola.',h:'Lezione 20.'},
  {q:'Perché le LSTM ricordano più a lungo delle RNN semplici?',o:['Perché hanno più strati','Perché hanno una memoria separata della cella regolata da cancelli','Perché leggono la frase tutta insieme','Perché usano la ReLU'],a:1,e:'Il cancello di oblio vicino a 1 lascia passare l\'informazione quasi intatta per molti passi.',h:'Lezione 20.'},
  {q:'Un modello ha AUC 0,87. Che cosa significa, secondo l\'interpretazione standard del mock d\'esame?',o:['Accuratezza dell\'87%','In circa l\'87% delle coppie (un positivo e un negativo a caso) il positivo riceve il punteggio più alto','Sensibilità dell\'87% alla soglia 0,5','L\'87% delle variabili è importante'],a:1,
   e:'L\'AUC misura la capacità di ordinare, indipendente dalla soglia: 0,5 è il caso, 1 è perfetto.',h:'Lezioni 12 e 17.'}
];
