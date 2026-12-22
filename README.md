# Le mie lezioni

Sito statico con le lezioni interattive di tutte le materie, nello stile delle lezioni scritte di 3Blue1Brown. Ogni materia è una cartella; lo stile e il codice comune sono condivisi, così ogni materia nuova ha lo stesso aspetto.

## Per chi ci lavora (persone o AI)

Leggere prima `METODO.md`: contiene tutte le regole di scrittura, di stile, di disegno delle figure e di verifica. Questo file spiega solo come è organizzato il repository.

### Struttura

```
shared/style.css     foglio di stile comune (non duplicarlo nelle materie)
shared/core.js       colori, macro KaTeX, funzioni di base, quiz (le risposte verificate restano salvate nel browser), player, componenti (piani, alberi, matrici), mappe mentali dei riepiloghi (`MAPPA[N]` nel js della lezione, `<div class="w" data-mappa="N"></div>` nella sezione `recap`)
shared/boot.js       riquadri neri, tema, navigazione fra le lezioni, montaggio pigro, assistente «Chiedi all'AI» (Gemini in streaming, lezione aperta + mappa del corso + estratti delle altre lezioni), barra di scorrimento come mappa della lezione (quiz in azzurro velato, sezioni `recap` in ambra velato), barra disegnata dal sito al posto di quella del browser (clic o tocco = salto esatto al punto, cursore trascinabile), indice iniziale di ogni lezione generato dai titoli h2 (UI.toc), percentuale di avanzamento a decine accanto al cursore, calcolata solo sul testo da studiare (esclusi quiz e navigazione)
shared/home.js       tema della pagina iniziale
shared/video.js      video della lezione in cima alla pagina: più file (uno per capitolo) suonati come un video solo, con capitoli, sottotitoli, velocità, schermo intero e ripresa dal punto lasciato (vedi «Video delle lezioni»)
shared/topgrid.js    griglia animata nella barra superiore (una griglia che subisce lente trasformazioni lineari), in tutte le pagine
materie/<id>/
  materia.json       titolo, breve, descrizione, fonte, ordine nella pagina iniziale, numero della miniatura, lingua (facoltativa, "it" se manca), nome_lingua per il selettore (facoltativo, per esempio "IT"), archiviata (facoltativo: con `true` il corso resta online ma nella pagina iniziale va in fondo, nel blocco richiudibile «Corsi archiviati»; per riattivarlo basta togliere il campo)
  top.html           barra superiore della materia (il nome porta alla pagina iniziale) e apertura di <main>
  lezioni/lN.html    una lezione per file (si può partire da l0, per esempio una mappa del corso): <article class="lesson" data-n="N" id="lezione-N" data-title="...">
  foot.html          chiusura di <main> e piè di pagina con le fonti
  js/macro.js        (facoltativo) macro KaTeX della materia: Object.assign(MAC,{...}); per una materia in un'altra lingua anche Object.assign(UI,{...}) con i testi fissi dell'interfaccia
  js/thumbs.js       miniature: THUMB[n] = SVG 108x72
  js/lN.js           INIT[N]=function(){...} per le figure; QZ['Na']=()=>[...] per i quiz
  js/vivo.js         (facoltativo) figure da toccare nel corpo delle lezioni e missioni con la stella: VIVO[N], STELLE[N] (vedi «Figure vive e stelle»)
  js/shared.js       (facoltativo) componenti della materia usati da più lezioni, caricati dopo thumbs.js
  video/lN/          (facoltativo) video della lezione N: cNN.mp4 e cNN.vtt, uno per capitolo, e poster.jpg; build.py li copia in site/<id>/video/
  style.css          (facoltativo) stile proprio della materia, caricato dopo shared/style.css: solo ciò che manca, mai una copia
  <xx>/              (facoltativa) un'altra lingua della materia, con codice di due lettere (per esempio en/): lezioni/, js/lN.js, js/macro.js, top.html, foot.html e un materia.json con i soli campi che cambiano (titolo, lingua, nome_lingua); i file che mancano (miniature, shared.js, style.css) si prendono dalla cartella principale; un `tr.txt` facoltativo traduce i testi dei file JavaScript presi dalla cartella principale (vedi «Materie in più lingue»)
shared/domande.js    pagina «Domande all'AI» (site/domande/): legge l'archivio delle domande all'assistente
build.py             costruisce site/ (pagina iniziale, una pagina per materia, pagina delle domande) e copia i video delle lezioni
video/               strumenti per produrre i video delle lezioni (palco, regia, copioni, montaggio); i file di lavoro stanno in video/.work/, fuori da git
worker/index.js      password del sito, archivio /api/domande (Durable Object con SQLite) e risposte parziali (Range) per i video
test.py              test in browser di tutto il sito
site/                il sito pubblicato: si genera con build.py, non si modifica a mano
```

### Aggiungere una materia

1. Creare `materie/<id>/` con `materia.json`, `top.html` (copiare quello di `micro` e cambiare nome e link alle lezioni), `foot.html` con le fonti, le lezioni in `lezioni/` e il codice in `js/`.
2. Gli id degli elementi devono essere unici dentro la materia.
3. `python3 build.py <cartella dist di katex@0.16.9>` la prima volta (poi basta `python3 build.py`).
4. `python3 test.py shots` e guardare gli screenshot in `.shots/`.
5. Salvare le modifiche e caricarle: il sito si aggiorna da solo.

### Aggiungere una lezione a una materia esistente

Aggiungere `lezioni/lN.html` e `js/lN.js`, un link in `top.html`, una miniatura in `js/thumbs.js`, poi ricostruire e testare.

Se il corso è diviso fra più docenti, ogni `<article class="lesson">` porta `data-docente="L. Molteni"` (stesso valore per tutte le lezioni di un docente). Dove il valore cambia, `shared/boot.js` aggiunge da solo lo stacco: etichetta «Parte N · docente» nell'apertura di ogni lezione, riquadro «Fine della parte di …» prima dei link in fondo all'ultima lezione del docente, riquadro «Inizia la parte di …» e segno colorato nel menu sulla prima lezione del docente successivo (parte 1 blu, 2 arancione, 3 verde). Big Data: lezioni 1-8 A. Rezzani, 9-16 L. Molteni, 17-20 D. Tonini (le lezioni 17-20 del sito vengono dalle slide delle lezioni 17, 18 e 22 del corso, le sole disponibili), con i riepiloghi `l108`, `l116` e `l120`.

### Lezioni di riepilogo

Alla fine del gruppo di lezioni di ogni docente c'è una lezione di riepilogo (mappe mentali, definizioni pratiche, tabelle per scegliere lo strumento, quiz misto). Il file si chiama `l1NN.html` con NN = ultima lezione del gruppo (Big Data: `l108.html` dopo la lezione 8, `l116.html` dopo la 16): `build.py` la mette subito dopo quella lezione. L'articolo porta `data-label="Riepilogo 1-8"`, usato al posto del numero nei link in fondo alle lezioni, e lo stesso `data-docente` del gruppo. Le mappe multiple usano chiavi come `MAPPA['108a']`.

### Banca di domande di ripasso (Big Data, lezione 21)

`materie/bigdata/lezioni/l21.html` e `js/l21.js`: «Domande d'esame», dopo il Riepilogo 17-20, senza `data-docente` (vale per tutto il corso). Le domande stanno nell'array `B21`, una voce per domanda: `[argomento, domanda, [giusta, sbagliata, sbagliata, sbagliata], spiegazione]`; la risposta giusta si scrive sempre per prima e la pagina rimescola le opzioni in modo stabile (seme = impronta del testo). Gli argomenti, con le lezioni del sito a cui rimandano, sono in `T21`. Lo stato di ogni domanda (risposta scelta, quante volte sbagliata, segnata da ripassare) resta in `localStorage` con chiave `banca|bigdata|impronta`: riscrivere una domanda ne azzera lo stato. Filtri per stato e argomento, «Rifai le sbagliate», «Azzera tutto» (due clic) ed «Esporta per Claude», che prepara un testo Markdown con le domande sbagliate e quelle da ripassare, la risposta data, quella giusta e la spiegazione, da copiare o scaricare (`bigdata-da-ripassare.md`). Stile in `materie/bigdata/style.css`. Per aggiungere domande basta aggiungere voci a `B21`.

### Parti interattive (dicembre 2026)

`shared/gioco.js` (caricato in tutte le materie subito dopo `core.js`) aggiunge:
- coriandoli sulle risposte giuste;
- avanzamento di quiz ed esercizi nell'apertura di ogni lezione;
- stella nel menu per le lezioni completate.

Contiene anche quattro componenti:
- **Esercizi «Calcola tu».** `EX['12a']=()=>({q, f:[{l:'etichetta', a:valore, t:tolleranza}], h:'suggerimento', s:'soluzione'})` nel js della lezione, `<div class="ex" data-ex="12a"></div>` nell'HTML. La risposta giusta resta salvata nel browser.
- **Palestre SQL.** Usano sql.js, cioè SQLite in WebAssembly, copiato da `build.py` da `shared/vendor/sqljs/` in `site/assets/sqljs/` e caricato solo alla prima apertura. Il database va in `SQLDB['nome']='CREATE ...; INSERT ...;'`, i compiti in `SQLX['3s']=()=>({db:'nome', start:'query iniziale', t:[{q:'compito', sol:'query giusta', ord:false, chk:'SELECT per controllare un UPDATE/DELETE', h:'suggerimento'}]})`. Nell'HTML: `<figure><div class="w sqlx" data-sql="3s"></div>...</figure>`. Il risultato si confronta con quello della soluzione, in qualunque ordine se `ord` è falso.
- **Laboratori.** `LAB[N]=function(){...}` gira dopo `INIT[N]`. Per Big Data i laboratori delle lezioni 1-16 stanno in `materie/bigdata/js/labs.js`, con id `labN...` per non scontrarsi con gli id delle figure esistenti; i componenti comuni (`liveSvg`, `rocLab`, `gaussR`, `fpath`) stanno in `js/shared.js`. Ogni laboratorio si apre con `provaTu(host,'che cosa fare')`.
- **Gioco di smistamento.** `smista(host, voci, categorie)`, in `labs.js`.

La versione inglese di Big Data ha un `en/js/labs.js` vuoto: i laboratori aggiunti esistono solo in italiano.

### Machine Learning: sfide ed esercizi (dicembre 2026)

Le figure di ML non stanno in `js/lN.js` ma nel motore `materie/ml/js/shared.js` (`FIG.nome`, montate da `<figure data-fig="nome">`). Le parti interattive aggiunte stanno in `materie/ml/js/labs.js`:
- **una sfida per lezione** (1-18), cioè una figura `FIG.lab_*` con un obiettivo dichiarato nella riga «Sfida · ...» (funzione `sfida(st,id,obiettivo)`: stella e coriandoli quando è superata, stato in `localStorage` con chiave `sfida|ml|id`). Nella lezione 1 c'è anche un gioco di smistamento (`FIG.lab_sort`);
- **due esercizi «Calcola tu» per lezione** (`EX['1a']` ... `EX['18b']`), con i numeri degli esempi della lezione quando ci sono.

Nell'HTML stanno in una sezione propria, subito prima di «Mettiti alla prova», che comincia con `<section><div class="col"><!-- sfida -->` e ha un titolo «Ora tocca a te: ...». Tutti i dati delle sfide sono simulati e ogni didascalia lo dice. I testi di `labs.js` sono scritti nelle due lingue nello stesso file, con `L('italiano','english')`, che sceglie in base a `<html lang>`: una correzione al codice vale così per entrambe le pagine.

### Microeconomia: sfide ed esercizi (dicembre 2026)

Le lezioni 1-5 di Microeconomia hanno la stessa sezione «Ora tocca a te: ...» di ML, subito prima di «Mettiti alla prova». Il codice sta in `materie/micro/js/labs.js` (dentro una funzione propria, così i suoi nomi non si scontrano con quelli di `js/lN.js`): ogni sfida è un `LAB[N]`, che parte dopo `INIT[N]` e si monta in `<div class="w" id="labN">` (nella lezione 5 anche `#lab5s`, un gioco di smistamento), con la riga «Sfida · ...» e la stella salvata in `localStorage` con chiave `sfida|micro|id`; gli esercizi sono `EX['1a']` ... `EX['5b']`. Le sfide sono: dare un'utilità a tre persone di cui si conoscono pochi confronti (lezione 1), spillare dollari a un cliente con la pompa di denaro (2), trovare con al più 7 domande il v(b) di una persona con utilità attesa e prevederne una scelta (3), vendere polizze a tre clienti con v(z) uguale a ln z, √z e z (4), spostare le convinzioni di Elena nel triangolo per compiere tre missioni (5). Persone e numeri sono inventati o estratti a caso con un seme fisso, e le didascalie lo dicono. Lo stile delle sfide è in `materie/micro/style.css`, che `build.py` collega alla pagina della materia. Le lezioni 6-12 hanno la stessa sezione, con `LAB[6]` ... `LAB[12]` ed `EX['6a']` ... `EX['12b']` nello stesso file: indovinare quale dei sei consumatori della lezione si nasconde con al più quattro confronti fra panieri (lezione 6), trovare la coppia di scelte che viola l'assioma debole o dire che non c'è (7), compensare tre consumatori dopo un rincaro, alla Slutsky e alla Hicks (8), le tre missioni sulle caverne: equilibrio della giungla, miglioramento di Pareto, un'altra allocazione Pareto stabile (9), fare il moderatore che cerca il prezzo di equilibrio di tre economie di scambio (10), riempire la forma normale di tre alberi (11), trovare la miglior risposta a tre avversari a sasso, carta, forbici, l'ultima mista (12). I casi delle sfide 7 e 9 sono estratti a caso con un seme fisso, quindi sempre gli stessi; gli esercizi usano gli esempi della lezione, del libro e della simulazione del primo parziale (10a).

### Figure vive e stelle (dicembre 2026)

Microeconomia (lezioni 1-12) e Computer Programming (lezioni 1-6) hanno quasi tutte le figure del corpo della lezione da toccare, e in ogni lezione alcune **missioni**: piccoli obiettivi scritti sotto la figura, che accendono una stella quando riescono. L'apertura della lezione mostra quante stelle sono state prese. Il codice sta in `materie/<id>/js/vivo.js`, dentro una funzione propria:
- `VIVO[N]=function(){...}` gira dopo `INIT[N]` e `LAB[N]`. Una figura **sostituita** comincia con `prendi('id')`, che svuota il disegno fermo fatto da `lN.js` e ne monta uno da toccare nello stesso posto; una figura **nuova** si monta in un `<div class="w" id="...">` che esiste solo nell'HTML della lezione. I disegni fermi restano in `lN.js`: per Microeconomia li usano ancora i video, che si filmano su una copia della pagina senza `vivo.js` (lo toglie `video/render.py`);
- una figura che esiste solo in `vivo.js` non entra nella copia da filmare (`senza_vivo` in `video/render.py`), così i numeri dei riquadri nei copioni, `V.pg(4)`, non cambiano;
- `STELLE[N]=['id', ...]` elenca le stelle della lezione N, e serve a contarle prima che la lezione sia aperta. Un id che contiene «|» è già la chiave intera, per esempio quella di una sfida (`'sfida|micro|elena'`). Ogni id deve avere una missione che si può davvero vincere.

Gli attrezzi comuni sono in `shared/gioco.js`:
- `const m=missione(host,'id','testo')`, poi `m(condizione)` a ogni gesto: alla prima volta vera la stella si accende (chiave `mis|<materia>|<id>` in `localStorage`), con coriandoli e un avviso. Mentre si trascina un cursore o un disegno la missione aspetta, e conta dove ci si ferma. Alla prima apertura la missione non deve essere già vinta, nemmeno toccando a vuoto il riquadro;
- `toccabile(svg,f)` per i disegni con elementi `data-t` da toccare: funziona anche con Tab, Invio e Spazio, e anche se il disegno viene riscritto a ogni gesto;
- `missioneSu('#id','id','testo',prova)` per una figura che esiste già: `prova` riceve i valori dei cursori, i pulsanti premuti e il testo delle righe di risultato;
- `primaTu(host,{id,q,o,p,dopo,fatto})` per gli esperimenti con persone vere: prima si risponde, poi compaiono le percentuali. In `micro/js/vivo.js` c'è anche `scommetti`, dove si stima una percentuale con un cursore prima di vedere quella vera (`stima`, in `cp/js/vivo.js`, fa lo stesso con «quante volte»). Finché non si risponde restano nascosti anche la didascalia e le tabelle della figura, che altrimenti direbbero la risposta.

Nei testi dell'interfaccia (`UI`) una materia in un'altra lingua traduce anche `stelle`, `stella`, `misTag`, `tuQui`.

### Video delle lezioni (dicembre 2026)

Una lezione di Machine Learning può avere in cima un video in stile 3Blue1Brown che spiega tutta la lezione con le stesse figure della pagina, pilotate in automatico, più qualche animazione nuova. Lo hanno tutte le lezioni, dalla 0 alla 18 (da 4 a 21 minuti l'uno, voce e testi in inglese; nella pagina italiana compare con la nota «in inglese»).

**Nella pagina.** Subito dopo la sezione `hero`, come primo elemento della prima sezione: `<div class="lvid" data-video='{...}'></div>`. Il JSON ha `id` (chiave con cui il browser ricorda il punto raggiunto), `dir` (cartella dei file, relativa alla pagina: `video/l1/` nella pagina italiana, `../video/l1/` in quella inglese), `title`, `lang` e `ch`, l'elenco dei capitoli `[titolo, file, durata in secondi]`; lo scrive `render.py join` in `site.json`. `shared/video.js` costruisce il lettore: una barra unica per tutti i capitoli, i capitoli cliccabili, sottotitoli, velocità, schermo intero. Nulla viene scaricato finché non si preme play. I file statici di Cloudflare da soli non rispondono alle richieste parziali (Range), che Safari pretende per i video e che servono per cominciare subito e saltare da un punto all'altro: ci pensa `worker/index.js` (funzione `parziale`, solo per audio e video, dopo il controllo della password). Il lettore lo verifica comunque alla prima riproduzione: se la risposta parziale non arriva, scarica ogni capitolo per intero (pochi MB) prima di suonarlo e intanto prepara il successivo.

**I file.** In `materie/ml/video/lN/`: un `cNN.mp4` (1920×1080, H.264, voce AAC) e un `cNN.vtt` (sottotitoli) per capitolo, più `poster.jpg`. Il video è diviso per capitoli perché Cloudflare accetta file statici fino a 25 MiB: `build.py` si ferma se un file li supera.

**Come si produce** (cartella `video/`). Le scene si filmano sulla pagina vera del sito (`site/ml/en`, quindi prima va lanciato `build.py`): `stage.js` nasconde la pagina e monta una figura alla volta in un riquadro 960×540 ripreso a 1920×1080, con un orologio virtuale che avanza di un trentesimo di secondo a fotogramma. Il copione e la regia della lezione N stanno in `video/lezioni/lN.js`: una lista di scene; ogni scena monta una figura della pagina (`fig`, con le stesse opzioni di `data-opts`) oppure una figura del palco (`title`, `text`, `cards`, `formula` in `vfigs.js`, o una scritta apposta nel file della lezione; in `common.js` le scorciatoie usate dalla lezione 2 in poi: scena del titolo, formule costruite a passi con `V.build`, figura a sinistra e comandi a destra con `V.side`, riquadri che compaiono uno alla volta) e ha delle battute `B('frase narrata', azione)`. La frase è insieme voce e sottotitolo: `[scritto|detto]` separa ciò che si legge da ciò che si pronuncia, `^` marca un momento dentro la frase a cui agganciare un'azione. Le azioni pilotano la figura: `slide` (cursori), `play` (animazioni con il player), `press` (pulsanti), `dragPath` (trascinamenti), `fade`, `capOn` (didascalia in basso).

I passi, dalla cartella principale: `python3 video/render.py script N` (controlla il copione e conta le parole), `tts N` (la voce: Kokoro, voce inglese `af_heart`), `stills N` (un fotogramma alla fine di ogni battuta, da guardare prima di filmare), `film N` (un file per scena), `join N` (montaggio: file intero, capitoli, sottotitoli, `site.json`), `publish N` (copia i capitoli in `materie/ml/video/lN/` e mette o aggiorna il riquadro `lvid` nelle due pagine della lezione). Poi, come sempre, `build.py`, `test.py shots` e il commit. Servono Playwright con Chromium, ffmpeg, `pip install kokoro-onnx soundfile` con i due file del modello in `video/.work/tts/` (indirizzo nel codice), e i caratteri del sito in `video/.work/fonts/` (`npm install @fontsource-variable/figtree @fontsource-variable/source-serif-4`).

Il video non segue da solo le modifiche alla lezione: se cambia una figura o un passaggio, va rifilmata la scena (`film N scena --force`) e rifatto `join`.

**Microeconomia (dicembre 2026).** Tutte le lezioni di Microeconomia, dalla 1 alla 12, hanno anch'esse il video in inglese (da 4 minuti e mezzo a 12), prodotto con gli stessi strumenti e la variabile `SUBJ=micro` davanti a ogni comando (`SUBJ=micro python3 video/render.py script 2`, poi `tts`, `stills`, `film`, `join`, `publish`). Le differenze rispetto a ML: le figure di Microeconomia non stanno in un motore ma in `materie/micro/js/lN.js`, montate da `INIT[N]` nei loro riquadri, e la pagina esiste solo in italiano. Per questo `render.py` costruisce prima una copia della pagina da filmare, `video/.work/site/micro-video/`, che non viene pubblicata: le lezioni 1-5 con i testi delle figure tradotti dal dizionario `video/micro/tr.txt` (stesso formato di `materie/ml/en/tr.txt`, più le poche scritte dell'HTML delle figure, in `MICRO_HTML` dentro `render.py`), i numeri con il punto decimale, e in `window.__ML` gli aiuti che il palco si aspetta (`video/micro/expose.js`). Prima di ogni scena la pagina viene ricaricata, e `video/micro/vmicro.js` sposta nel palco il contenuto del riquadro che contiene l'elemento indicato: nei copioni (`video/micro/lN.js`) una scena con una figura della pagina si scrive `V.pg('id', {...})`, oppure `V.pg(k, {...})` con il numero del riquadro nella lezione (0 = il primo), e oltre alle azioni di ML ci sono `tapC` (clic su un elemento qualsiasi della figura) e `sldC` (cursore indicato dall'etichetta o da un selettore). Una figura alta, che in colonna uscirebbe troppo piccola, si impagina su due colonne con `init: V.sideM`: il disegno a sinistra, comandi, legenda e riga di risultato a destra (così le scene `rules` della lezione 3 e `risk` della lezione 4). Le formule lunghe vanno spezzate su più righe con `\begin{gathered}…\end{gathered}`, perché il palco non le rimpicciolisce. Le poche scritte italiane disegnate da `shared/core.js` nelle figure di Microeconomia (gli assi «quantità del bene 1» e «bene 1») si traducono nella copia da filmare con `CORE_EN` in `render.py`; una scritta che non si può tradurre come letterale si corregge nella scena con `init` (così gli ordinali della dittatura seriale nella lezione 9). Le figure senza comandi si costruiscono seguendo la voce con gli aiuti di `vmicro.js`: `V.hideQ(sel, …)` nella `init` nasconde degli elementi, `V.inC(sel, quando, durata)` li fa comparire e `V.opC(sel, da, a, quando, durata)` li attenua o li riaccende, `V.zeroW` e `V.growC` fanno crescere delle barre, `V.ringC(sel, quando)` e `V.boxC(sel, quando)` mettono per qualche secondo un anello o un riquadro giallo attorno a uno o più elementi (svaniscono da soli prima della fine della battuta). `sel` è un selettore CSS dentro il palco oppure una funzione che restituisce gli elementi; `quando` sono secondi dall'inizio della battuta oppure un cue, `V.c(i)` o `V.c(i, ritardo)`. Per avere selettori stabili, le figure di Microeconomia raggruppano i pezzi da mostrare con classi che non cambiano l'aspetto della pagina (per esempio `vs1`, `vs2` nella compensazione di Slutsky, `pwcol` e `pwred` nelle tabelle delle caverne, `zA`, `zB`, `zT` nella domanda in eccesso). `render.py` costruisce la copia da filmare in una cartella a parte e la sostituisce file per file con `os.replace`, così si possono guardare i fotogrammi di una lezione mentre un'altra è in ripresa; con `NOBUILD=1` usa la copia già costruita. `publish N` copia i capitoli in `materie/micro/video/lN/` e mette il riquadro `lvid` nella pagina italiana. **Se cambia un testo italiano dentro una figura delle lezioni 1-5, va aggiornata la sua voce in `video/micro/tr.txt`**: `render.py` segnala le voci che non trova più nel sorgente.

Due avvertenze. Se si cambia una frase del copione dopo `tts`, vanno rilanciati `script N` e `tts N` prima di `film N`: altrimenti la scena resta senza voce e non viene filmata (il comando lo segnala con «manca la voce per …»). Nel video della lezione 0 l'etichetta in alto a sinistra è «Before you start», come nella pagina, al posto di «Lesson 0»: la ridefinisce `video/lezioni/l0.js`.

### Quiz e assistente

Le domande del quiz finale sono numerate («Domanda 1.»). Con la risposta giusta compare la spiegazione («Perché.»); con una sbagliata il suggerimento e il pulsante «Mostra la soluzione», che rivela la risposta e la spiegazione. «Chiedi all'AI» riceve anche i quiz della lezione aperta: domande, opzioni, risposta giusta, spiegazione e risposta già data dallo studente (letta da `localStorage`), con l'istruzione di guidare con indizi se lo studente non ha ancora risposto. L'indice iniziale della lezione è compatto, su una colonna.

### Scaricare le lezioni

Il pulsante con la freccia in basso nella barra superiore (accanto al sole/luna) scarica tutte le lezioni della materia, nella lingua della pagina, in un file Markdown (`bigdata-it.md`, `micro-it.md`...): testo, tabelle, codice, formule in LaTeX, didascalie delle figure, mappe mentali e quiz con risposta giusta e spiegazione. Serve per usare le lezioni come fonte in strumenti che non possono entrare nel sito protetto, come NotebookLM. Il file si genera nel browser dalla pagina (codice in fondo a `shared/boot.js`): è sempre aggiornato e non passa da nessun server.

### Materie in più lingue

Una materia può avere una seconda lingua in una sottocartella di due lettere (oggi `materie/bigdata/en/` e `materie/ml/en/`). `build.py` costruisce una pagina per lingua (`site/bigdata/` e `site/bigdata/en/`), aggiunge nella barra superiore il selettore delle lingue e uno script che ricorda la scelta (`localStorage`, chiave `lingua-<id>`) e riapre la stessa lezione nell'altra lingua, nello stesso punto (lezione, sezione e posizione passano in `localStorage`, chiave `salto-lingua`). Le regole di speculazione scritte da `build.py` fanno preparare a Chrome l'altra lingua in background, così il cambio è immediato; il passaggio fra le pagine è in dissolvenza (`@view-transition`). Dalla pagina iniziale il link della materia porta direttamente alla lingua scelta. `test.py` prova anche le pagine delle lingue.

Le due versioni sono copie separate: testo, figure (le etichette stanno dentro `js/lN.js`) e quiz. Una correzione a una figura o a un dato va fatta in entrambe le cartelle. Nella versione italiana i numeri seguono le convenzioni italiane (virgola decimale; punto delle migliaia dalle cinque cifre in su; in `js/macro.js` la funzione `fi`), mentre codice SQL e Spark, contenuto delle tabelle e risultati delle query restano con il punto decimale (funzione `fe`).

**Machine Learning in inglese (dicembre 2026): il motore non si duplica.** In `materie/ml/en/` ci sono solo i testi: `lezioni/l0.html` ... `l18.html` (stessa struttura, stessi `data-fig`, `data-opts`, `data-quiz` e `data-ex` dell'italiano), `top.html`, `foot.html`, `js/macro.js` (testi fissi dell'interfaccia) e `tr.txt`. Le figure restano quelle di `materie/ml/js/shared.js` e `labs.js`, presi dalla cartella principale:
- `tr.txt` è il dizionario inglese dei testi del motore (figure, formule costruttive, quiz). Quando una cartella di lingua ha un `tr.txt`, `build.py` lo applica ai file JavaScript presi dalla cartella principale: ogni blocco di due righe ha il letterale italiano esattamente com'è nel sorgente, apici compresi, e sotto il letterale inglese; le righe `#re modello<TAB>sostituzione` sono sostituzioni con espressione regolare applicate ai letterali non tradotti (per esempio la virgola decimale di TeX `{,}`). A ogni build viene scritto quante voci sono state usate e quali non si trovano più nel sorgente: **se si cambia un testo italiano in `shared.js`, la sua voce in `tr.txt` va aggiornata**, altrimenti in inglese ricompare l'italiano;
- i numeri delle figure seguono la lingua della pagina (`DEC` e `DECT` in `shared.js`: virgola in italiano, punto in inglese), e così le lettere delle monete (`COIN`);
- nelle caselle degli esercizi i numeri si leggono secondo la lingua della pagina (`readNum` in `shared/gioco.js`, vale per tutte le materie): 1.250 è milleduecentocinquanta in italiano, 1,250 in inglese; la risposta giusta scritta nell'altra convenzione (24,5 in una pagina inglese) è accettata lo stesso;
- `labs.js` è bilingue nel file (`L('italiano','english')`), quindi non ha voci in `tr.txt`.

Una lezione nuova di ML si scrive prima in italiano; per l'inglese servono il file `en/lezioni/lN.html` e le voci di `tr.txt` per i testi nuovi del motore. Per controllare che in inglese non resti italiano: `python3 build.py` deve dare «0 non trovate nel sorgente», e conviene scorrere la pagina `site/ml/en/`.

**Big Data: le lezioni nuove si scrivono prima in italiano** (in `materie/bigdata/`). La versione inglese in `materie/bigdata/en/` si aggiunge solo su richiesta; finché manca, la pagina inglese non ha quella lezione: sulle lezioni che esistono solo in italiano il link EN del selettore è spento (`build.py` scrive in `data-nums` le lezioni di ogni lingua, `boot.js` lo legge), e il reindirizzamento automatico alla lingua scelta non scatta se la lezione dell'indirizzo in quella lingua non c'è. Oggi: lezioni 1-9 in italiano e inglese, 10-21 solo in italiano. Le lezioni 10-16 usano anche i dati veri dei dataset pubblici del corso (Telco, Hotel Booking Demand, tweet, immagini di fusioni), salvati come piccoli estratti dentro `js/l10.js`, `js/l11.js` e `js/l16.js`; gli helper `st10`, `gauss10`, `vbars11` e `cm12` definiti in una lezione sono riusati dalle successive.

## Pubblicazione

Il sito è un Worker di Cloudflare (`wrangler.jsonc`): a ogni push su `main` Cloudflare esegue `npx wrangler deploy` e pubblica la cartella `site/`. Indirizzo: https://my-lectures.taveggiaandrea.workers.dev/.

Va tenuto privato: alcune fonti hanno licenze che non permettono di distribuire opere derivate. Ogni richiesta passa prima da `worker/index.js`, che chiede utente e password (autenticazione HTTP Basic). Le credenziali sono i segreti `SITE_USER` e `SITE_PASSWORD`, impostati nel pannello Cloudflare (Worker my-lectures, Settings, Variables and secrets) e mai scritti nel repository. Se mancano, il sito resta chiuso a tutti. Per provarlo in locale: un file `.dev.vars` (escluso da git) con le due variabili e `npx wrangler dev`. In più le pagine hanno `noindex` e `robots.txt` blocca i motori di ricerca.

## Archivio delle domande all'assistente

Ogni domanda fatta a «Chiedi all'AI» viene salvata, con materia, lezione, risposta e modello, nell'archivio `/api/domande` del Worker: un Durable Object con SQLite dichiarato in `wrangler.jsonc`, che Cloudflare crea da solo al primo deploy (nessuna impostazione nel pannello). Sta dietro la stessa password del sito. La pagina `domande/` mostra quante domande nascono da ogni lezione, l'elenco completo con ricerca e cancellazione, e l'esportazione in CSV o JSON (`/api/domande?formato=csv`). Serve a capire quali dubbi sorgono e a scrivere le lezioni future in modo che la risposta ci sia già: prima di scrivere o rivedere una lezione, leggere le domande della materia.
