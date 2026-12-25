#!/usr/bin/env python3
"""Prove d'uso del sito costruito: python3 test_uso.py
Fa quello che fa chi studia (apre lezioni, torna indietro, ricarica, cerca, sbaglia un quiz e lo ripassa, ingrandisce una figura, cambia lingua)
e controlla che le chiavi dei progressi calcolate da build.py per la pagina iniziale siano le stesse del browser. test.py invece prova figure e testi, una lezione alla volta."""
import asyncio, functools, http.server, json, os, re, threading
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.join(HERE, 'site')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=SITE))
threading.Thread(target=srv.serve_forever, daemon=True).start()
U = 'http://127.0.0.1:%d/' % srv.server_port
KO = []
def ck(nome, ok, extra=''):
    print('ok ' if ok else 'KO ', nome, '' if ok else extra)
    if not ok: KO.append(nome)
async def rete(r):
    await (r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
APERTA = '.lesson:not([hidden])'

async def uso(b):
    cx = await b.new_context(viewport={'width': 1440, 'height': 900}); await cx.grant_permissions(['clipboard-read', 'clipboard-write'])
    pg = await cx.new_page(); E = []; await pg.route('**/*', rete)
    pg.on('pageerror', lambda e: E.append(str(e))); pg.on('console', lambda m: E.append(m.text) if m.type == 'error' and 'net::' not in m.text and 'Failed to load' not in m.text else None)
    ev, w, k = pg.evaluate, pg.wait_for_timeout, pg.keyboard.press
    les = lambda: ev("+document.querySelector('%s').dataset.n" % APERTA); Y = lambda: ev('scrollY')
    giu = lambda y: ev('y=>scrollTo({top:y,behavior:"instant"})', y)
    # cronologia e posizione
    await pg.goto(U); await pg.click('.subj[data-mid=micro] .sj'); await w(600); ck('la scheda apre il corso', await les() == 1)
    await pg.click('.top nav a[data-go="2"]'); await w(300); await giu(2600); await w(700); await k('ArrowRight'); await w(400); ck('freccia destra: lezione dopo', await les() == 3)
    await pg.go_back(); await w(500); ck('Indietro: stessa lezione, stesso punto', await les() == 2 and abs(await Y() - 2600) < 3, [await les(), await Y()])
    await pg.reload(); await w(900); ck('ricarica: stesso punto', await les() == 2 and abs(await Y() - 2600) < 60, await Y())
    await w(5200); await pg.goto(U); await w(500); ck('«Riprendi» nella pagina iniziale', '2 · ' in (await ev("(document.querySelector('.rip')||{textContent:''}).textContent")))
    await pg.click('.rip'); await w(1500); ck('«Riprendi» riporta al punto', await les() == 2 and abs(await Y() - 2600) < 80, await Y())
    # tastiera, indice, ricerca
    await k('i'); await w(300); ck('indice del corso', await ev("document.querySelectorAll('.fidx[open] .ic').length-document.querySelectorAll('article.lesson').length") == 0); await k('Escape')
    await k('/'); await w(1200); await pg.keyboard.type('equivalente certo'); await w(400); await k('Enter'); await w(900)
    t = await ev("s=>[...document.querySelectorAll(s+' h2')][+location.hash.split('/s')[1]-1]?.getBoundingClientRect().top", APERTA); ck('la ricerca porta alla sezione', await les() == 4 and t and 40 < t < 140, t)
    for q in ('equivalente certo', 'gradient descent', 'minimum spanning tree', 'PCA'):
        await k('/'); await pg.fill('.cin', q); await w(300); ck('esempio di ricerca: ' + q, await ev("document.querySelectorAll('.rr').length") > 0); await k('Escape'); await w(80)
    # quiz sbagliato, ripasso, stato
    risp = """([sel,si,n])=>{[...document.querySelectorAll(sel+' .q')].slice(0,n).forEach((q,i)=>{for(const x of q.querySelectorAll('.opts .btn')){x.click();q.querySelector('.chk').click();if(x.classList.contains((si===2?i%2:si)?'right':'wrong'))break}})}"""
    await ev(risp, [APERTA, 2, 4]); f = await ev("s=>document.querySelector(s+' .fine').innerText", APERTA); ck('stato della lezione', ': 2 su 10' in f and '(2)' in f, f)
    await ev("s=>document.querySelector(s+' .fine [data-f=r]').click()", APERTA); await w(300); await ev(risp, ['.frip', 1, 1]); await w(100); await k('Escape'); await w(300)
    f = await ev("s=>document.querySelector(s+' .fine').innerText", APERTA); ck('ripasso: un errore in meno', ': 3 su 10' in f and '(1)' in f, f)
    ck('ripasso: nessuna chiave in più', await ev("Object.keys(localStorage).filter(x=>x.startsWith('quiz|')).length") == 4)
    # figura ingrandita e rimessa a posto
    await pg.goto(U + 'micro/#lezione-6'); await pg.reload(); await w(800)
    r = await ev("""()=>{const f=document.querySelector('#map4').closest('figure');f.scrollIntoView({block:'center',behavior:'instant'});const a=f.querySelector('svg').getBoundingClientRect().width;f.querySelector('.arn .gr').click();const b=document.querySelector('.velo .stage svg').getBoundingClientRect().width;return [a,b]}"""); ck('ingrandisci', r[1] > r[0] * 1.15, r)
    await k('Escape'); await w(100); ck('la figura torna al suo posto', await ev("!!document.querySelector('figure #map4')&&!document.querySelector('.velo').open"))
    r = await ev("""()=>{const f=()=>document.querySelector('#map4').closest('figure'),t=()=>f().querySelector('.out').textContent,a=t(),i=f().querySelector('input[type=range]');i.value=i.max;i.dispatchEvent(new Event('input',{bubbles:true}));const m=t();f().querySelector('.arn button').click();return [a!==m,t()===a,document.querySelectorAll('#map4').length]}"""); ck('rimetti com\'era', r == [True, True, 1], r)
    # lingua
    await pg.goto(U + 'ml/#lezione-7'); await w(900); await giu(4000); await w(500); await pg.click('.lang a[data-lang=en]'); await w(1800); ck('altra lingua: stessa lezione, stesso punto', '/en/' in pg.url and await les() == 7 and await Y() > 2500, [pg.url, await Y()])
    ck('nessun errore in pagina', not E, E[:5]); await cx.close()

async def chiavi(b):
    """le chiavi dei progressi nella pagina iniziale (build.py, Node) contro quelle del browser"""
    C = json.loads(re.search(r'const CORSI=(\{.*?\});\n', open(os.path.join(SITE, 'index.html'), encoding='utf-8').read()).group(1).replace('<\\/', '</'))
    ESP = ("window.__K=()=>{const O={};document.querySelectorAll('article.lesson').forEach(a=>{const o={q:[],s:(STELLE[+a.dataset.n]||[]).map(stKey)};"
           "a.querySelectorAll('[data-quiz]').forEach(r=>{const f=QZ[r.dataset.quiz];if(f)f().forEach((q,i)=>o.q.push([quizKey(r,i,q),q.a]))});"
           "a.querySelectorAll('[data-ex]').forEach(r=>{const f=EX[r.dataset.ex];if(f)o.q.push([exKey(r.dataset.ex,f())])});O[a.dataset.n]=o});return O};")
    for mid in C:
        for l, d in enumerate([''] + sorted(x for x in os.listdir(os.path.join(SITE, mid)) if os.path.exists(os.path.join(SITE, mid, x, 'app.js')))):
            pg = await b.new_page(); js = open(os.path.join(SITE, mid, d, 'app.js'), encoding='utf-8').read(); k = js.rstrip().rfind('})();')
            corpo = js[:k] + ESP + '\n})();'
            async def app(r): await r.fulfill(status=200, content_type='text/javascript', body=corpo)
            await pg.route('**/*', rete); await pg.route('**/app.js', app); await pg.goto(U + mid + '/' + (d + '/' if d else '')); await pg.wait_for_timeout(500)
            K = await pg.evaluate('window.__K()'); A = C[mid]['k'][l]; diverse = [n for n in K if json.dumps(K[n]) != json.dumps(A.get(n))]
            ck('progressi di %s: %d quiz ed esercizi, %d stelle' % (mid + ('/' + d if d else ''), sum(len(x['q']) for x in K.values()), sum(len(x['s']) for x in K.values())), not diverse, diverse); await pg.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); await uso(b); await chiavi(b); await b.close()
    print('PROBLEMI:', len(KO), KO or '')
asyncio.run(main())
