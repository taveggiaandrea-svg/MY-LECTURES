# Istruzioni per Claude

Questo repository è il sito «Le mie lezioni» di Andrea: lezioni interattive in stile 3Blue1Brown, una cartella per materia.

Prima di qualsiasi modifica leggi `README.md` (struttura del repository, come aggiungere materie e lezioni, come costruire e testare) e `METODO.md` (regole di scrittura, stile, figure, quiz, verifica). Seguili alla lettera.

Regole fisse:
- Non modificare `site/` a mano: si rigenera con `python3 build.py` (la prima volta passando la cartella dist di katex@0.16.9, installabile con `npm install katex@0.16.9`).
- Prima di caricare: `python3 test.py shots`, zero problemi, e guarda gli screenshot delle figure nuove.
- Testi in italiano, senza trattini lunghi o medi.
- Il sito si apre senza password (scelta di Andrea del 26 dicembre 2026), quindi chi ha il link lo vede: non metterci dati personali. Resta non indicizzabile. Il repository resta privato.
- Alla fine di ogni lavoro: commit con un messaggio chiaro e push su `main`; Cloudflare (Workers, vedi `wrangler.jsonc`) pubblica da solo la cartella `site/`.
- Non toccare la password che protegge il vecchio archivio delle domande in `worker/index.js` e non scrivere mai credenziali nel repository.
