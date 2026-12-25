"""Video delle lezioni: copione -> voce -> ripresa delle scene -> montaggio (vedi README, «Video delle lezioni»).
   python3 video/render.py script N | tts N | stills N [scena ...] | still N scena t1 t2 ... | bordi N [scena ...] | film N [scena ...] [--force] | join N | poster N | publish N
   Materia: SUBJ=ml (predefinita), SUBJ=micro, SUBJ=cp oppure SUBJ=alg, per esempio SUBJ=micro python3 video/render.py script 1.
   ML: le scene si filmano sulla pagina vera del sito (site/ml/en), quindi prima va lanciato build.py.
   Microeconomia: le scene si filmano su una copia della pagina con le figure in inglese (dizionario video/micro/tr.txt),
   costruita da questo script in video/.work/site/micro-video/; ogni scena riparte dalla pagina appena caricata.
   Computer Programming: le scene si filmano su una copia di site/cp (quindi prima va lanciato build.py) senza la griglia della barra
   e con gli stessi aiuti di Microeconomia; anche qui ogni scena riparte dalla pagina appena caricata.
   Algoritmi: come Microeconomia, con video/alg/tr.txt e video/.work/site/alg-video/.
   I file di lavoro (voce, scene, video montati) stanno in video/.work/, fuori da git."""
import asyncio, sys, json, os, hashlib, subprocess, tempfile, time, threading, http.server, functools, base64, re, shutil
import numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(ROOT); SITE = os.path.join(REPO, 'site'); PORT = int(os.environ.get('VIDEO_PORT', 8802))  # una porta per processo, se si filmano più scene insieme
WORK = os.environ.get('VIDEO_WORK', os.path.join(ROOT, '.work'))  # voce, modello della voce, caratteri, scene filmate
VOICE = 'af_heart'; LANG = 'en-us'; SPEED = 0.96; SR = 24000; FPS = 30
PRESET = os.environ.get('PRESET', 'veryfast' if os.environ.get('SUBJ') in ('cp', 'esami') else 'medium')  # x264: veryfast costa un terzo del tempo, a parità di crf il file cresce di poco
BUDGET = int(os.environ.get('BUDGET', 520))  # secondi per comando: poi ci si ferma e si riprende al comando successivo
T0 = time.time()
STAGE = {'micro': ('micro/vmicro.js',), 'cp': ('micro/vmicro.js', 'cp/vcp.js'), 'alg': ('micro/vmicro.js', 'alg/valg.js'), 'esami': ('esami/kit.js', 'esami/dati.js', 'esami/giochi.js')}  # pezzi del palco propri della materia
SUBJ = os.environ.get('SUBJ', 'ml')
COPIA = SUBJ in STAGE and SUBJ != 'esami'  # le figure stanno già nella pagina: si filma una copia in inglese, ricaricata prima di ogni scena
if SUBJ == 'micro':
    SITE = WORK + '/site'  # copia della pagina con le figure in inglese, costruita da build_micro_video
    PAGE = '/micro-video/#lezione-%s'; SCRIPTS = ROOT + '/micro'; OUTP = 'micro-l'; SUBJECT = 'Microeconomics'
elif SUBJ == 'cp':
    SITE = WORK + '/site'
    PAGE = '/cp-video/#lezione-%s'; SCRIPTS = ROOT + '/cp'; OUTP = 'cp-l'; SUBJECT = 'Computer Programming'
elif SUBJ == 'alg':
    SITE = WORK + '/site'  # come per micro: copia costruita da build_alg_video
    PAGE = '/alg-video/#lezione-%s'; SCRIPTS = ROOT + '/alg'; OUTP = 'alg-l'; SUBJECT = 'Algorithms'
elif SUBJ == 'esami':
    SITE = WORK + '/site'  # esami risolti: nessuna figura della pagina, il palco sta su una pagina vuota (build_esami_video)
    PAGE = '/esami-video/#%s'; SCRIPTS = ROOT + '/esami'; OUTP = 'esame-'; SUBJECT = 'Exams'
else:
    PAGE = '/ml/en/#lezione-%s'; SCRIPTS = ROOT + '/lezioni'; OUTP = 'l'; SUBJECT = 'Machine Learning'

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(Q, directory=SITE)).serve_forever()

# testi in italiano che stanno nell'HTML delle figure (non nei file JavaScript): nella copia da filmare diventano inglesi
MICRO_HTML = [('>Nessuna violazione<', '>No violation<'), ('>Almeno una<', '>At least one<'), ('>schermo<', '>screen<'),
              ('>colonna 1, uscita<', '>column 1, exit<'), ('>colonna 10<', '>column 10<'), ('>prima coordinata ', '>first coordinate '),
              ('>seconda coordinata ', '>second coordinate '), ('Scegli la funzione \\(f\\) da applicare', 'Choose the function \\(f\\) to apply'),
              ('Scegli quali candidati sono disponibili', 'Choose which candidates are available'), ('>aspirazione ', '>aspiration '),
              ('>Scelta fra A e B<', '>Choice between A and B<'), ('>Scelta fra A, B e C<', '>Choice among A, B and C<'), ('>Fotocamera ', '>Camera '),
              ('>Perso il biglietto<', '>Lost the ticket<'), ('>Persi 40 dollari<', '>Lost 40 dollars<'),
              ('>Scelgono A su B<', '>Choose A over B<'), ('>Scelgono D su C<', '>Choose D over C<'), ('>Bianco<', '>White<'), ('>Rosso<', '>Red<'),
              ('>Verde<', '>Green<'), ('>Giallo<', '>Yellow<'), ('>Nero<', '>Black<')]

CORE_EN = [('font-size="14" text-anchor="middle">quantità del bene 1</text>', 'font-size="14" text-anchor="middle">quantity of good 1</text>'),
           (')">quantità del bene 2</text>', ')">quantity of good 2</text>'), ("lx||'bene 1'", "lx||'good 1'"), ("ly||'bene 2'", "ly||'good 2'"),
           ("const f=a=>String(a).replace('.',',').replace('-','−');", "const f=a=>String(a).replace('-','−');")]  # payoff dei giochi col punto decimale

MICRO_LESSONS = list(range(1, 13))  # lezioni con le figure tradotte in video/micro/tr.txt

def senza_vivo(h, n):
    """Toglie dalla copia da filmare i contenitori che solo materie/micro/js/vivo.js riempie, e le figure intere che contengono solo quelli:
    così i numeri dei riquadri usati nei copioni, V.pg(3), restano quelli delle figure ferme di lN.js."""
    noti = ''.join(open('%s/materie/micro/js/%s' % (REPO, f), encoding='utf-8').read() for f in ('l%d.js' % n, 'labs.js'))
    solo_vivo = lambda i: not re.search(r"['\"#]%s['\"]" % re.escape(i), noti)
    W = re.compile(r'[ \t]*<div class="w" id="([\w-]+)"></div>\n')
    def fig(m):
        t = W.sub(lambda w: '' if solo_vivo(w.group(1)) else w.group(0), m.group(0))
        return '' if t != m.group(0) and not re.search(r'<(div|table|svg|p)\b', t.split('<figcaption>')[0]) else t
    return re.sub(r'[ \t]*<figure>.*?</figure>\n', fig, h, flags=re.S)

def senza_comodi(js):
    """Toglie dalla copia da filmare la griglia animata della barra (con l'orologio virtuale andrebbe in errore) e le comodità di lettura
    (shared/comodi.js: indici, stelle da fare, figure da ingrandire): nel video non servono e toccherebbero le figure."""
    for f in ('topgrid.js', 'comodi.js'):
        js = js.replace(open(REPO + '/shared/' + f, encoding='utf-8').read(), '')
    return js

def build_micro_video():
    """La pagina di Microeconomia da filmare: le lezioni con il video in lavorazione, figure in inglese, numeri con il punto,
    e gli aiuti che il palco usa (video/micro/expose.js) esposti in window.__ML. Non è pubblicata: sta in video/.work/site/."""
    sys.path.insert(0, REPO); import build as B
    tmp = WORK + '/site-tmp'; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    B.SITE = tmp  # si costruisce a parte e poi si sostituisce file per file (vedi in fondo)
    if not os.path.isdir(SITE + '/assets'):
        shutil.copytree(REPO + '/site/assets', SITE + '/assets')
    shutil.copyfile(REPO + '/shared/style.css', SITE + '/assets/style.css')  # sempre lo stile attuale del sito
    src = WORK + '/micro-en'; shutil.rmtree(src, ignore_errors=True); os.makedirs(src + '/lezioni'); os.makedirs(src + '/js')
    tr, res = B.load_tr(ROOT + '/micro/tr.txt'); used = set()
    nums = MICRO_LESSONS
    for n in nums:
        h = open('%s/materie/micro/lezioni/l%d.html' % (REPO, n), encoding='utf-8').read()
        for a, b in MICRO_HTML: h = h.replace(a, b)
        h = re.sub(r'[ \t]*<div class="lvid"[^\n]*\n', '', h)  # i video già pubblicati non servono nella copia da filmare
        h = senza_vivo(h, n)
        open('%s/lezioni/l%d.html' % (src, n), 'w', encoding='utf-8').write(h)
        t, u = B.translate_js(open('%s/materie/micro/js/l%d.js' % (REPO, n), encoding='utf-8').read(), tr, res); used |= u
        open('%s/js/l%d.js' % (src, n), 'w', encoding='utf-8').write(t)
    miss = [k for k in tr if k not in used]
    if miss: print('  tr.txt: %d voci non trovate nel sorgente, per esempio %s' % (len(miss), miss[0][:80]))
    meta = dict(json.load(open(REPO + '/materie/micro/materia.json', encoding='utf-8')), lingua='en')
    B.build_page('micro', meta, src, 'micro-video', '../', 'en', [])
    p = tmp + '/micro-video/app.js'; js = open(p, encoding='utf-8').read()
    for a, b in (("const fmt=v=>String(Math.round(v*100)/100).replace('-','−').replace('.',',');", "const fmt=v=>String(Math.round(v*100)/100).replace('-','−');"),
                 ("const tn=v=>String(Math.round(v*100)/100).replace('.','{,}');", "const tn=v=>String(Math.round(v*100)/100);")):
        if a not in js: raise SystemExit('build_micro_video: non trovo in core.js ' + a)
        js = js.replace(a, b)
    for a, b in CORE_EN:  # scritte italiane disegnate da shared/core.js (assi del piano dei panieri)
        if a not in js: raise SystemExit('build_micro_video: non trovo in core.js ' + a)
        js = js.replace(a, b)
    vv = REPO + '/materie/micro/js/vivo.js'
    if os.path.exists(vv): js = js.replace(open(vv, encoding='utf-8').read(), '')  # i video usano le figure ferme di lN.js, non quelle interattive che le sostituiscono nella pagina
    js = senza_comodi(js)
    k = js.rstrip().rfind('})();')
    js = js[:k] + open(ROOT + '/micro/expose.js', encoding='utf-8').read() + '\n})();\n'
    open(p, 'w', encoding='utf-8').write(js)
    # os.replace è atomico: una ripresa in corso che ricarica la pagina non legge mai un file scritto a metà
    dst = SITE + '/micro-video'; os.makedirs(dst, exist_ok=True)
    for f in os.listdir(tmp + '/micro-video'): os.replace(tmp + '/micro-video/' + f, dst + '/' + f)

def build_cp_video():
    """La pagina di Computer Programming da filmare: quella costruita da build.py, senza i video già pubblicati e senza la griglia animata
    della barra, con gli aiuti del palco (video/micro/expose.js) esposti in window.__ML. Non è pubblicata: sta in video/.work/site/."""
    src = REPO + '/site/cp'; dst = SITE + '/cp-video'; os.makedirs(dst, exist_ok=True)
    if not os.path.isdir(SITE + '/assets'): shutil.copytree(REPO + '/site/assets', SITE + '/assets')
    shutil.copyfile(REPO + '/shared/style.css', SITE + '/assets/style.css')
    h = re.sub(r'[ \t]*<div class="lvid"[^\n]*\n', '', open(src + '/index.html', encoding='utf-8').read())
    js = senza_comodi(open(src + '/app.js', encoding='utf-8').read())
    k = js.rstrip().rfind('})();'); js = js[:k] + open(ROOT + '/micro/expose.js', encoding='utf-8').read() + '\n})();\n'
    # numeri casuali sempre uguali: la voce può citare quelli che si vedono, e una scena rifilmata è identica
    js = '(()=>{let s=20261222;Math.random=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}})();\n' + js
    for name, t in (('index.html', h), ('app.js', js), ('style.css', open(src + '/style.css', encoding='utf-8').read())):
        open(dst + '/' + name + '.tmp', 'w', encoding='utf-8').write(t); os.replace(dst + '/' + name + '.tmp', dst + '/' + name)

ALG_JS = [(".replace('.',',')", ''), (".replace('.','{,}')", ''),  # numeri con il punto decimale
          (".replace(/\\B(?=(\\d{3})+(?!\\d))/g,'.')", ".replace(/\\B(?=(\\d{3})+(?!\\d))/g,',')"),  # e la virgola delle migliaia
          ("num(D.size)+' out of '+num(S.size)", "num(D.size)+' for '+num(S.size)")]  # lezione 4: lo stesso « su » con un altro senso

def build_alg_video():
    """La pagina di Algoritmi da filmare: solo le lezioni che hanno un copione in video/alg/, figure in inglese (video/alg/tr.txt).
    Non è pubblicata: sta in video/.work/site/alg-video/."""
    sys.path.insert(0, REPO); import build as B
    tmp = WORK + '/site-tmp-alg'; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp); B.SITE = tmp
    if not os.path.isdir(SITE + '/assets'): shutil.copytree(REPO + '/site/assets', SITE + '/assets')
    shutil.copyfile(REPO + '/shared/style.css', SITE + '/assets/style.css')
    src = WORK + '/alg-en'; shutil.rmtree(src, ignore_errors=True); os.makedirs(src + '/lezioni'); os.makedirs(src + '/js')
    tr, res = B.load_tr(ROOT + '/alg/tr.txt'); used = set(); mat = REPO + '/materie/alg'
    nums = sorted(int(f[1:-3]) for f in os.listdir(SCRIPTS) if re.fullmatch(r'l\d+\.js', f))
    for n in nums:
        h = open('%s/lezioni/l%d.html' % (mat, n), encoding='utf-8').read()
        open('%s/lezioni/l%d.html' % (src, n), 'w', encoding='utf-8').write(re.sub(r'[ \t]*<div class="lvid"[^\n]*\n', '', h))
    for f in ['macro.js', 'shared.js'] + ['l%d.js' % n for n in nums]:
        t, u = B.translate_js(open('%s/js/%s' % (mat, f), encoding='utf-8').read(), tr, res); used |= u
        open('%s/js/%s' % (src, f), 'w', encoding='utf-8').write(t)
    miss = [k for k in tr if k not in used]
    if miss: print('  tr.txt: %d voci non trovate nel sorgente, per esempio %s' % (len(miss), miss[0][:80]))
    meta = dict(json.load(open(mat + '/materia.json', encoding='utf-8')), lingua='en')
    B.build_page('alg', meta, src, 'alg-video', '../', 'en', [])
    p = tmp + '/alg-video/app.js'; js = open(p, encoding='utf-8').read()
    for a, b in ALG_JS:
        if a not in js: raise SystemExit('build_alg_video: non trovo ' + a)
        js = js.replace(a, b)
    js = senza_comodi(js)
    k = js.rstrip().rfind('})();')
    js = js[:k] + open(ROOT + '/micro/expose.js', encoding='utf-8').read() + '\n})();\n'
    open(p, 'w', encoding='utf-8').write(js)
    dst = SITE + '/alg-video'; os.makedirs(dst, exist_ok=True)
    for f in os.listdir(tmp + '/alg-video'): os.replace(tmp + '/alg-video/' + f, dst + '/' + f)

def build_esami_video():
    """La pagina vuota su cui si filmano gli esami risolti: stile del sito, KaTeX e gli aiuti di core.js che il palco usa."""
    sys.path.insert(0, REPO); import build as B
    dst = SITE + '/esami-video'; os.makedirs(dst, exist_ok=True)
    if not os.path.isdir(SITE + '/assets'): shutil.copytree(REPO + '/site/assets', SITE + '/assets')
    shutil.copyfile(REPO + '/shared/style.css', SITE + '/assets/style.css')
    js = '(function(){\n' + open(REPO + '/shared/core.js', encoding='utf-8').read() + '\n' + open(ROOT + '/micro/expose.js', encoding='utf-8').read() + '\n})();\n'
    h = B.head('Esami', '../', 'en') + '<main></main>\n<script src="../assets/katex/katex.min.js"></script>\n<script src="../assets/katex/contrib/auto-render.min.js"></script>\n<script src="app.js"></script>\n</body>\n</html>\n'
    for name, t in (('index.html', h), ('app.js', js)):
        open(dst + '/' + name + '.tmp', 'w', encoding='utf-8').write(t); os.replace(dst + '/' + name + '.tmp', dst + '/' + name)

# dove va il video di ogni esame: materia, cartella in materie/<id>/video/, pagina che contiene il riquadro (con lo stesso id)
ESAMI = {'micro1': ('micro', 'mock1', 'l110'), 'alg': ('alg', 'mock', 'l115'),
         **{'cp' + d: ('cp', 'e' + d, 'l124') for d in ('2212', '2307', '2308', '2312', '2401', '2407', '2408', '2508', '2512')},
         **{'m%d' % k: ('micro', 'l%d' % k, 'l%d' % k) for k in range(13, 27)}}  # lezioni di Microeconomia dalla 13: stesso foglio dei video d'esame

def wav_path(text):
    h = hashlib.sha1(('%s|%s|%s' % (VOICE, SPEED, text)).encode()).hexdigest()[:16]
    return '%s/tts/cache/%s.wav' % (WORK, h)

def spoken(text):
    """il testo della battuta è anche il sottotitolo; qui lo si rende pronunciabile"""
    t = re.sub(r'<[^>]+>', '', text)
    t = re.sub(r'\[([^|\]]*)\|([^\]]*)\]', r'\2', t)  # [scritto|detto]
    for a, b in [('f̂', 'f hat'), ('ŷ', 'y hat'), ('ε', 'epsilon'), ('σ', 'sigma'), ('k-NN', 'k nearest neighbours'), ('MSE', 'M S E'), (' = ', ' equals '), ('%', ' percent')]:
        t = t.replace(a, b)
    if SUBJ in ('cp', 'esami'):
        for a, b in CP_DETTO: t = re.sub(a, b, t)
    return t

# parole di programmazione che la voce leggerebbe male (solo per SUBJ=cp); nel sottotitolo resta la forma scritta
CP_DETTO = [(r'\bnumpy\b', 'num pie'), (r'\bNumpy\b', 'Num pie'), (r'\bscipy\b', 'sigh pie'), (r'\bScipy\b', 'Sigh pie'), (r'\bmatplotlib\b', 'mat plot lib'), (r'\buint(\d+)\b', r'you int \1'), (r'\bint(\d+)\b', r'int \1'), (r'\bfloat(\d+)\b', r'float \1'),
            (r'\bBFGS\b', 'B F G S'), (r'\bTSP\b', 'T S P'), (r'\bBST\b', 'B S T'), (r'\bdtype\b', 'D type'), (r'\bRAM\b', 'ram'), ('α', 'alpha'), ('β', 'beta'), ('Δc', 'delta c'), ('δ', 'delta'), ('π', 'pie'),
            (r'\bwhence\b', 'whence'), (r'\bnp\.', 'num pie dot '), (r'\bNone\b', 'none')]

def beat_dur(text):
    p = wav_path(text)
    if os.path.exists(p):
        return sf.info(p).duration
    return len(spoken(text).split()) / 2.55 + 0.35  # stima, finché la voce non c'è

def font_css():
    """i caratteri del sito (Figtree, Source Serif 4): la pagina li prende da Google Fonts, qui non raggiungibile"""
    base = WORK + '/fonts/node_modules/@fontsource-variable'; css = ''  # npm install @fontsource-variable/figtree @fontsource-variable/source-serif-4
    for fam, style, wt, path in [('Figtree', 'normal', '300 900', '/figtree/files/figtree-latin-wght-normal.woff2'),
                                 ('Source Serif 4', 'normal', '200 900', '/source-serif-4/files/source-serif-4-latin-wght-normal.woff2'),
                                 ('Source Serif 4', 'italic', '200 900', '/source-serif-4/files/source-serif-4-latin-wght-italic.woff2')]:
        b64 = base64.b64encode(open(base + path, 'rb').read()).decode()
        css += "@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}\n" % (fam, style, wt, b64)
    return css

async def open_stage(p, n):
    b = await p.chromium.launch(args=['--disable-gpu', '--font-render-hinting=none'])
    ctx = await b.new_context(viewport={'width': 960, 'height': 540}, device_scale_factor=2)
    pg = await ctx.new_page()
    await pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
    pg.on('console', lambda m: print('  [console]', m.text[:900]) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
    pg.on('pageerror', lambda e: print('  [pageerror]', str(e)[:400]))
    await goto_stage(pg, n if COPIA else 0)
    cdp = await ctx.new_cdp_session(pg)
    return b, pg, cdp

FONTS = None
async def goto_stage(pg, n):
    """carica la pagina alla lezione n e vi monta il palco con l'orologio virtuale"""
    global FONTS
    if FONTS is None: FONTS = font_css()
    await pg.goto('about:blank')
    await pg.goto('http://127.0.0.1:%d' % PORT + PAGE % n)
    await pg.wait_for_timeout(900)
    await pg.add_style_tag(content=FONTS)
    await pg.evaluate('''Promise.all(['300 20px Figtree','400 20px Figtree','600 20px Figtree','20px "Source Serif 4"','italic 20px "Source Serif 4"','20px KaTeX_Main','bold 20px KaTeX_Main','italic 20px KaTeX_Math','20px KaTeX_AMS','20px KaTeX_Size1','20px KaTeX_Size2','20px KaTeX_Size3','20px KaTeX_Size4'].map(f=>document.fonts.load(f)))''')
    await pg.evaluate('document.fonts.ready')
    for f in ('stage.js', 'run.js', 'vfigs.js', 'common.js') + STAGE.get(SUBJ, ()):
        await pg.add_script_tag(path='%s/%s' % (ROOT, f))
    await pg.wait_for_function('window.V&&V.ready')
    await pg.evaluate('V.clock.install()')

async def load_script(pg, n):
    await pg.add_script_tag(path=('%s/%s.js' if SUBJ == 'esami' else '%s/l%s.js') % (SCRIPTS, n))
    return await pg.evaluate('V.script()')

async def shot(cdp):
    r = await cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': 92, 'optimizeForSpeed': True, 'captureBeyondViewport': False,
                                                 'clip': {'x': 0, 'y': 0, 'width': 960, 'height': 540, 'scale': 2}})
    return base64.b64decode(r['data'])

def out_dir(n):
    d = '%s/out/%s%s' % (WORK, OUTP, n); os.makedirs(d, exist_ok=True); return d

async def cmd_script(n):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, cdp = await open_stage(p, n); sc = await load_script(pg, n); await b.close()
    json.dump(sc, open('%s/script.json' % out_dir(n), 'w'), ensure_ascii=False, indent=1)
    words = 0; tot = 0
    for s in sc['scenes']:
        w = sum(len(spoken(t).split()) for t in s['beats']); d = sum(beat_dur(t) for t in s['beats']); words += w; tot += d
        print('%-14s %-44s battute %2d parole %4d  ~%5.1fs' % (s['id'], (s['sec'] or '')[:44], len(s['beats']), w, d))
    print('scene', len(sc['scenes']), 'parole', words, 'voce ~%.1f min' % (tot / 60))
    return sc

def cmd_tts(n):
    sc = json.load(open('%s/script.json' % out_dir(n)))
    os.makedirs(WORK + '/tts/cache', exist_ok=True)
    todo = [t for s in sc['scenes'] for t in s['beats'] if not os.path.exists(wav_path(t))]
    todo = list(dict.fromkeys(todo))
    print('battute da sintetizzare:', len(todo))
    if not todo: return
    from kokoro_onnx import Kokoro
    # modello e voci di Kokoro (pip install kokoro-onnx soundfile): https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    k = Kokoro(WORK + '/tts/kokoro-v1.0.onnx', WORK + '/tts/voices-v1.0.bin'); done = 0
    for t in todo:
        if time.time() - T0 > BUDGET: break
        a, sr = k.create(spoken(t), voice=VOICE, speed=SPEED, lang=LANG)
        a = np.asarray(a, dtype=np.float32)
        # via il silenzio in testa e in coda: le pause le decide il montaggio
        idx = np.where(np.abs(a) > 0.012)[0]
        if len(idx): a = a[max(0, idx[0] - int(.03 * sr)):min(len(a), idx[-1] + int(.12 * sr))]
        sf.write(wav_path(t) + '.tmp.wav', a, sr); os.replace(wav_path(t) + '.tmp.wav', wav_path(t)); done += 1
    print('fatte', done, 'restano', len(todo) - done)

async def run_scene(pg, cdp, n, i, s, times=None, film=None):
    """times: istanti di cui salvare un fotogramma; film: percorso del file video"""
    if COPIA: await goto_stage(pg, n)
    await load_script(pg, n)
    durs = [beat_dur(t) for t in s['beats']]
    info = await pg.evaluate('V.start(%d,%s)' % (i, json.dumps(durs)))
    await pg.wait_for_timeout(120)
    await pg.evaluate('V.fit()')
    N = info['frames']; nd = 0; stills = []
    if film:
        # Si riprendono solo i fotogrammi in cui qualcosa cambia (V.frame lo dice), ciascuno con la sua durata: ffmpeg li legge una volta sola
        # e li ripete a 30 al secondo. I tratti fermi scorrono dentro la pagina, senza un viaggio di andata e ritorno per fotogramma.
        tmp = tempfile.mkdtemp(prefix='film', dir='/dev/shm' if os.path.isdir('/dev/shm') else None)
        try:
            marks = []; f = 0
            while f < N:
                g = await pg.evaluate('a=>{for(let i=a[0];i<a[1];i++)if(V.frame(i)||i===0)return i;return -1}', [f, N])
                if g < 0: break
                open('%s/%05d.jpg' % (tmp, nd), 'wb').write(await shot(cdp)); marks.append(g); nd += 1; f = g + 1
            lst = ''.join("file '%s/%05d.jpg'\nduration %.6f\n" % (tmp, k, ((marks[k + 1] if k + 1 < nd else N) - marks[k]) / FPS) for k in range(nd)) + "file '%s/%05d.jpg'\n" % (tmp, nd - 1)
            open(tmp + '/list.txt', 'w').write(lst)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', tmp + '/list.txt',
                            '-vf', 'scale=in_range=full:out_range=tv,fps=%d,tpad=stop=-1:stop_mode=clone' % FPS, '-frames:v', str(N),
                            '-c:v', 'libx264', '-preset', PRESET, '-crf', '22', '-tune', 'animation', '-g', '240', '-keyint_min', '30', '-pix_fmt', 'yuv420p',
                            '-color_range', 'tv', '-r', str(FPS), film + '.tmp.mp4'], check=True)
        finally: shutil.rmtree(tmp, ignore_errors=True)
        os.replace(film + '.tmp.mp4', film)
        json.dump(info, open(film[:-4] + '.json', 'w'))
        return info, stills, nd
    want = sorted(set(min(N - 1, int(round(t * FPS))) for t in (times or [])))
    for f in range(N):
        await pg.evaluate('V.frame(%d)' % f)
        if f in want:
            name = '%s/stills/%s_%06.2f.jpg' % (out_dir(n), s['id'], f / FPS); os.makedirs(os.path.dirname(name), exist_ok=True)
            open(name, 'wb').write(await shot(cdp)); stills.append(name)
        if want and f >= want[-1]: break
    return info, stills, nd

async def cmd_still(n, sid, times):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, cdp = await open_stage(p, n); sc = await load_script(pg, n)
        ids = [s['id'] for s in sc['scenes']]; i = ids.index(sid)
        info, stills, _ = await run_scene(pg, cdp, n, i, sc['scenes'][i], times=times)
        print(sid, 'durata %.1fs' % info['total'], 'battute', info['beats']); print(json.dumps(info['info'], ensure_ascii=False)[:500]); print('\n'.join(stills))
        await b.close()

async def cmd_stills(n, only):
    """un fotogramma alla fine di ogni battuta, per controllare la regia prima di filmare"""
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, cdp = await open_stage(p, n); sc = await load_script(pg, n)
        for i, s in enumerate(sc['scenes']):
            if only and s['id'] not in only: continue
            if time.time() - T0 > BUDGET: print('tempo finito a', s['id']); break
            if COPIA: await goto_stage(pg, n)
            await load_script(pg, n)
            durs = [beat_dur(t) for t in s['beats']]
            info = await pg.evaluate('V.start(%d,%s)' % (i, json.dumps(durs)))
            await pg.wait_for_timeout(100); await pg.evaluate('V.fit()')
            want = {min(info['frames'] - 1, int((b0 + bd - 0.04) * FPS)): k for k, (b0, ad, bd) in enumerate(info['beats'])}
            d = '%s/stills' % out_dir(n); os.makedirs(d, exist_ok=True)
            f0 = 0
            for f in sorted(want):
                await pg.evaluate('a=>{for(let i=a[0];i<=a[1];i++)V.frame(i)}', [f0, f]); f0 = f + 1
                open('%s/%02d_%s_b%d.jpg' % (d, i, s['id'], want[f]), 'wb').write(await shot(cdp))
            print('%-12s %5.1fs  s=%s w=%s h=%s' % (s['id'], info['total'], info['info']['s'], info['info']['w'], info['info']['h']), flush=True)
        await b.close()

BORDI = r"""a=>{const [f0,f1]=a,out=[];
 const vis=e=>{for(let x=e;x&&x!==V.box.parentNode;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05)return false}return true};
 const look=f=>{const W=document.createTreeWalker(V.box,NodeFilter.SHOW_TEXT);let n;const E=new Set();while(n=W.nextNode())if(n.nodeValue.trim())E.add(n.parentElement);
  V.box.querySelectorAll('svg,canvas,button,img').forEach(e=>{if(!e.closest('.katex'))E.add(e)});
  E.forEach(e=>{if(e.closest('.katex-mathml,script,style,title'))return;const r=e.getBoundingClientRect();if(!r.width||!r.height)return;
   const d=[r.bottom-534,2-r.top,4-r.left,r.right-956,(r.top<38&&r.left<235&&e.tagName!=='svg'&&e.tagName!=='CANVAS')?38-r.top:0],m=Math.max(...d);if(m>=2&&vis(e))out.push([f,d.indexOf(m),m,(e.textContent||e.tagName).trim().slice(0,60)])})};
 const D=[];for(let f=f0;f<f1;f++){const d=V.frame(f);if(d)D.push(f);if((d&&f%6===0)||f===f1-1)look(f)}return [out,D]}"""

async def cmd_bordi(n, only):
    """gira le scene senza riprenderle e segnala ciò che esce dal quadro, lo tocca o finisce sotto il titolo corrente, e quando;
    segnala anche le battute che finiscono con più di 2 secondi senza voce e senza movimento"""
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, cdp = await open_stage(p, n); sc = await load_script(pg, n); tot = 0
        for i, s in enumerate(sc['scenes']):
            if only and s['id'] not in only: continue
            if COPIA: await goto_stage(pg, n)
            await load_script(pg, n)
            info = await pg.evaluate('V.start(%d,%s)' % (i, json.dumps([beat_dur(t) for t in s['beats']])))
            await pg.wait_for_timeout(100); await pg.evaluate('V.fit()')
            N = info['frames']; best = {}; mossi = []
            for f0 in range(0, N, 120):
                out, D = await pg.evaluate(BORDI, [f0, min(N, f0 + 120)]); mossi += D
                for f, k, m, t in out:
                    q = best.setdefault((k, t), [f, f, m]); q[1] = f; q[2] = max(q[2], m)
            for k, (b0, ad, bd) in enumerate(info['beats']):  # la voce ha finito e nulla si muove più: se dura troppo, `min` è più lungo del necessario
                q = max([b0 + ad] + [f / FPS for f in mossi if b0 <= f / FPS < b0 + bd - .35])
                if b0 + bd - q > 2 and s['id'] != 'title': tot += 1; print('%-12s battuta %d: alla fine %.1f s senza voce e senza movimento' % (s['id'], k, b0 + bd - q), flush=True)
            for (k, t), (a, z, m) in sorted(best.items(), key=lambda x: -x[1][2])[:4]:
                tot += 1; print('%-12s %s di %.0f px, da %.1f a %.1f s su %.1f: %s' % (s['id'], ['in basso', 'in alto', 'a sinistra', 'a destra', 'sul titolo'][k], m, a / FPS, z / FPS, N / FPS, t.replace('\n', ' ')), flush=True)
        print('lezione %s: %d segnalazioni' % (n, tot))
        await b.close()

async def cmd_film(n, only, force):
    from playwright.async_api import async_playwright
    sc = json.load(open('%s/script.json' % out_dir(n)))
    async with async_playwright() as p:
        b, pg, cdp = await open_stage(p, n); live = await load_script(pg, n)
        assert [s['id'] for s in live['scenes']] == [s['id'] for s in sc['scenes']], 'script.json non aggiornato: rilancia script'
        for i, s in enumerate(live['scenes']):
            out = '%s/%02d_%s.mp4' % (out_dir(n), i, s['id'])
            if only and s['id'] not in only: continue
            if os.path.exists(out) and not force and not only: continue
            if time.time() - T0 > BUDGET: print('tempo finito: rilancia per le scene che restano'); break
            miss = [t for t in s['beats'] if not os.path.exists(wav_path(t))]
            if miss: print('manca la voce per', s['id']); continue
            t1 = time.time(); info, _, nd = await run_scene(pg, cdp, n, i, s, film=out)
            print('%-14s %5.1fs  fotogrammi %5d (ripresi %5d)  in %4.0fs  %5.1f MB' % (s['id'], info['total'], info['frames'], nd, time.time() - t1, os.path.getsize(out) / 1e6), flush=True)
        await b.close()
    left = [s['id'] for i, s in enumerate(sc['scenes']) if not os.path.exists('%s/%02d_%s.mp4' % (out_dir(n), i, s['id']))]
    print('scene ancora da filmare:', left)

def vtt_time(t):
    return '%02d:%02d:%06.3f' % (t // 3600, t % 3600 // 60, t % 60)

def split_cues(text, t0, dur):
    """una battuta lunga diventa più sottotitoli, in proporzione ai caratteri"""
    text = re.sub(r'<[^>]+>', '', text); text = re.sub(r'\[([^|\]]*)\|([^\]]*)\]', r'\1', text); words = text.split(); cues = []; cur = []
    for w in words:
        cur.append(w)
        if len(' '.join(cur)) > 70 and (w[-1] in '.,:;?!' or len(' '.join(cur)) > 92): cues.append(' '.join(cur)); cur = []
    if cur:
        if cues and len(' '.join(cur)) < 22: cues[-1] += ' ' + ' '.join(cur)
        else: cues.append(' '.join(cur))
    tot = sum(len(c) for c in cues); out = []; t = t0
    for c in cues:
        d = dur * len(c) / tot; out.append((t, t + d, c)); t += d
    return out

def cmd_join(n):
    """monta le scene: un file intero (per guardarlo fuori dal sito) e un file per capitolo, con i sottotitoli, per il sito"""
    d = out_dir(n); sc = json.load(open(d + '/script.json')); t = 0.0; audio = []; cues = []; chapters = []
    run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y'] + list(a), check=True)
    for i, s in enumerate(sc['scenes']):
        f = '%s/%02d_%s.mp4' % (d, i, s['id']); info = json.load(open(f[:-4] + '.json'))
        nfr = info['frames']; a = np.zeros(int(round(nfr / FPS * SR)), dtype=np.float32)
        for text, (b0, ad, bd) in zip(s['beats'], info['beats']):
            w, sr = sf.read(wav_path(text), dtype='float32'); k = int(round(b0 * SR)); w = w[:max(0, len(a) - k)]; a[k:k + len(w)] += w
            cues += split_cues(text, t + b0, ad)
        if s['chapter'] or i == 0:
            chapters.append({'title': s['sec'] or sc['meta']['title'], 't': t, 'files': []})
        chapters[-1]['files'].append(f)
        audio.append(a); t += nfr / FPS
    full = np.concatenate(audio); sf.write(d + '/voice.wav', full, SR)
    # livello della voce uguale in tutto il video: si normalizza una volta sola, poi si taglia per capitolo
    run('-i', d + '/voice.wav', '-af', 'highpass=f=60,loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '1', d + '/voice_norm.wav')
    norm, nsr = sf.read(d + '/voice_norm.wav', dtype='float32')
    for c, nx in zip(chapters, chapters[1:] + [{'t': t}]): c['dur'] = nx['t'] - c['t']
    site = d + '/site'; shutil.rmtree(site, ignore_errors=True); os.makedirs(site)
    parts = []
    for k, c in enumerate(chapters):
        open(d + '/list.txt', 'w').write(''.join("file '%s'\n" % f for f in c['files']))
        run('-f', 'concat', '-safe', '0', '-i', d + '/list.txt', '-c', 'copy', d + '/chap.mp4')
        a0 = int(round(c['t'] * nsr)); sf.write(d + '/chap.wav', norm[a0:a0 + int(round(c['dur'] * nsr))], nsr)
        name = 'c%02d.mp4' % k
        run('-i', d + '/chap.mp4', '-i', d + '/chap.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '96k', '-ac', '1', '-movflags', '+faststart', site + '/' + name)
        vtt = 'WEBVTT\n\n' + ''.join('%s --> %s\n%s\n\n' % (vtt_time(a - c['t']), vtt_time(b - c['t']), x) for a, b, x in cues if c['t'] - 1e-6 <= a < c['t'] + c['dur'])
        open(site + '/' + name[:-4] + '.vtt', 'w', encoding='utf-8').write(vtt)
        parts.append(site + '/' + name)
    # il file intero: gli stessi capitoli uno dopo l'altro, senza ricodificare
    open(d + '/list.txt', 'w').write(''.join("file '%s'\n" % f for f in parts))
    whole = '%s/Lesson %s.mp4' % (d, n)
    run('-f', 'concat', '-safe', '0', '-i', d + '/list.txt', '-c', 'copy', '-movflags', '+faststart', whole)
    open('%s/Lesson %s.vtt' % (d, n), 'w', encoding='utf-8').write('WEBVTT\n\n' + ''.join('%s --> %s\n%s\n\n' % (vtt_time(a), vtt_time(b), x) for a, b, x in cues))
    cmd_poster(n)
    cfg = {'id': '%s-%s' % ('esame' if SUBJ == 'esami' else SUBJ, n), 'dir': 'video/%s/' % ESAMI[n][1] if SUBJ == 'esami' else 'video/l%s/' % n, 'title': sc['meta']['title'], 'lang': 'en',
           'ch': [[c['title'], 'c%02d.mp4' % k, round(c['dur'], 2)] for k, c in enumerate(chapters)]}
    json.dump(cfg, open(d + '/site.json', 'w'), ensure_ascii=False)
    print('durata %d:%02d' % (t // 60, t % 60), ' capitoli', len(chapters), ' file intero %.1f MB' % (os.path.getsize(whole) / 1e6))
    for k, c in enumerate(chapters): print('  %6.1f  %6.1fs  %5.1f MB  %s' % (c['t'], c['dur'], os.path.getsize(parts[k]) / 1e6, c['title']))

def cmd_poster(n):
    """La copertina del video, cioè il fotogramma che si vede prima di premere play (il titolo è già scritto nella pagina). Di solito è la figura
    di apertura, a 21 secondi; se lì c'è uno stacco si sceglie nel copione, con V.lesson({..., poster: ['idScena', frazione della scena]})."""
    d = out_dir(n); sc = json.load(open(d + '/script.json')); t = 21.0; want = sc['meta'].get('poster')
    if want:
        t = 0.0
        for i, s in enumerate(sc['scenes']):
            fr = json.load(open('%s/%02d_%s.json' % (d, i, s['id'])))['frames']
            if s['id'] == want[0]: t += min(fr - 1, round(fr * want[1])) / FPS; break
            t += fr / FPS
        else: raise SystemExit('copertina: non trovo la scena ' + want[0])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % t, '-i', '%s/Lesson %s.mp4' % (d, n), '-frames:v', '1', '-vf', 'scale=1280:720', '-q:v', '3', d + '/site/poster.jpg'], check=True)

def publish_esame(n):
    """Esami risolti: i file in materie/<materia>/video/<cartella>/ e il riquadro nel punto della pagina che lo aspetta, cioè dove c'è
    <div class="lvid" data-esame="ID"></div> (la prima volta) oppure il riquadro già pubblicato con lo stesso id."""
    materia, cart, pagina = ESAMI[n]; d = out_dir(n); mat = os.path.join(REPO, 'materie', materia); dst = os.path.join(mat, 'video', cart)
    cfg = json.load(open(d + '/site.json')); shutil.rmtree(dst, ignore_errors=True); shutil.copytree(d + '/site', dst)
    path = os.path.join(mat, 'lezioni', pagina + '.html'); h = open(path, encoding='utf-8').read()
    js = json.dumps(cfg, ensure_ascii=False, separators=(',', ':')).replace('&', '&amp;').replace("'", '&#39;')
    nuovo, k = re.subn(r'<div class="lvid" (?:data-esame="%s"|data-video=\'\{"id":"esame-%s"[^\n]*?\')></div>' % (n, n), lambda m: '<div class="lvid" data-video=\'%s\'></div>' % js, h)
    if k != 1: raise SystemExit('nella pagina %s mi aspettavo un riquadro per %s, ne trovo %d' % (path, n, k))
    open(path, 'w', encoding='utf-8').write(nuovo)
    print('pubblicato: materie/%s/video/%s (%.1f MB), riquadro in %s' % (materia, cart, sum(os.path.getsize(os.path.join(dst, f)) for f in os.listdir(dst)) / 1e6, pagina))

def cmd_publish(n):
    """Porta nel sito il video montato: i file dei capitoli in materie/ml/video/lN/ e il riquadro in cima alla lezione,
    nelle due lingue (prima cosa dentro la prima sezione dopo il titolo). Poi restano build.py, test.py e il commit."""
    if SUBJ == 'esami': return publish_esame(n)
    d = out_dir(n); mat = os.path.join(REPO, 'materie', SUBJ); dst = os.path.join(mat, 'video', 'l%s' % n)
    cfg = json.load(open(d + '/site.json'))
    if os.path.isdir(dst): shutil.rmtree(dst)
    os.makedirs(dst)
    for f in sorted(os.listdir(d + '/site')): shutil.copyfile(os.path.join(d, 'site', f), os.path.join(dst, f))
    pages = [('lezioni/l%s.html' % n, 'video/l%s/' % n)] + ([('en/lezioni/l%s.html' % n, '../video/l%s/' % n)] if os.path.exists(os.path.join(mat, 'en', 'lezioni', 'l%s.html' % n)) else [])
    for page, rel in pages:
        path = os.path.join(mat, page); h = open(path, encoding='utf-8').read()
        js = json.dumps(dict(cfg, dir=rel), ensure_ascii=False, separators=(',', ':')).replace('&', '&amp;').replace("'", '&#39;')
        div = '  <div class="lvid" data-video=\'%s\'></div>\n' % js
        h = re.sub(r'[ \t]*<div class="lvid"[^\n]*\n', '', h)
        m = re.search(r'</section>\s*<section><div class="col">\n', h)
        if not m: raise SystemExit('non trovo la prima sezione in ' + page)
        open(path, 'w', encoding='utf-8').write(h[:m.end()] + div + h[m.end():])
    print('pubblicato: %d file in materie/%s/video/l%s (%.1f MB), riquadro in %d pagine' % (
        len(os.listdir(dst)), SUBJ, n, sum(os.path.getsize(os.path.join(dst, f)) for f in os.listdir(dst)) / 1e6, len(pages)))

if __name__ == '__main__':
    cmd = sys.argv[1]; n = sys.argv[2]; rest = sys.argv[3:]
    if cmd in ('script', 'still', 'stills', 'bordi', 'film'):
        if SUBJ == 'esami' and not os.environ.get('NOBUILD'): build_esami_video()
        if COPIA and not os.environ.get('NOBUILD'): {'micro': build_micro_video, 'cp': build_cp_video, 'alg': build_alg_video}[SUBJ]()  # NOBUILD=1: usa la copia già costruita (per esempio mentre un'altra ripresa è in corso)
        threading.Thread(target=serve, daemon=True).start()
    if cmd == 'script': asyncio.run(cmd_script(n))
    elif cmd == 'tts': cmd_tts(n)
    elif cmd == 'still': asyncio.run(cmd_still(n, rest[0], [float(x) for x in rest[1:]]))
    elif cmd == 'stills': asyncio.run(cmd_stills(n, rest))
    elif cmd == 'bordi': asyncio.run(cmd_bordi(n, rest))
    elif cmd == 'film': asyncio.run(cmd_film(n, [x for x in rest if not x.startswith('--')], '--force' in rest))
    elif cmd == 'join': cmd_join(n)
    elif cmd == 'poster': cmd_poster(n)
    elif cmd == 'publish': cmd_publish(n)
