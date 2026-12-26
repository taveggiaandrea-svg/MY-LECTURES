#!/usr/bin/env python3
"""Costruisce il sito statico in site/ a partire da shared/ e materie/.

Uso: python3 build.py [cartella-katex-dist]
La cartella di KaTeX 0.16.9 (dist) serve solo per copiare i file in site/assets/katex;
se manca e site/assets/katex esiste già, i file esistenti vengono tenuti.
"""
import json, os, re, shutil, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, 'site')
rd = lambda *p: open(os.path.join(HERE, *p), encoding='utf-8').read()

def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)

LOGO = '''<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%231b2a3a'/%3E%3Cstop offset='1' stop-color='%230b0f14'/%3E%3C/linearGradient%3E%3ClinearGradient id='l' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0' stop-color='%233fa9c9'/%3E%3Cstop offset='1' stop-color='%237fd6ea'/%3E%3C/linearGradient%3E%3ClinearGradient id='r' x1='1' y1='0' x2='0' y2='0'%3E%3Cstop offset='0' stop-color='%23b8559f'/%3E%3Cstop offset='1' stop-color='%23ea95dc'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='15' fill='url(%23bg)'/%3E%3Crect x='.75' y='.75' width='62.5' height='62.5' rx='14.3' fill='none' stroke='%23fff' stroke-opacity='.12' stroke-width='1.5'/%3E%3Cpath d='M31 25Q22 19 11 22V49Q22 46 31 51Z' fill='url(%23l)'/%3E%3Cpath d='M33 25Q42 19 53 22V49Q42 46 33 51Z' fill='url(%23r)'/%3E%3Cpath d='M15 29Q22 27.5 27 30M15 35Q22 33.5 27 36M15 41Q22 39.5 27 42M37 30Q42 27.5 49 29M37 36Q42 33.5 49 35M37 42Q42 39.5 49 41' stroke='%230b0f14' stroke-opacity='.35' stroke-width='1.6' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='32' cy='13' r='7' fill='%23FFFF00' opacity='.18'/%3E%3Ccircle cx='32' cy='13' r='4.2' fill='%23FFFF00'/%3E%3C/svg%3E">'''+'\n'
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@300..700'
         '&family=Source+Serif+4:ital,opsz,wght@0,8..60,300..700;1,8..60,300..700&display=swap">\n')
THEME = "<script>try{if(localStorage.getItem('tema')==='light')document.documentElement.setAttribute('data-theme','light')}catch(e){}</script>\n"

COLORI = ('blue', 'yellow', 'pink', 'green', 'orange', 'teal', 'purple', 'red')

def accento(meta):
    """Colore d'accento della materia («colore» in materia.json, uno dei colori di Manim): apertura delle lezioni, avanzamento, voce corrente del menu."""
    c = meta.get('colore', 'blue')
    if c not in COLORI:
        raise SystemExit('colore sconosciuto in materia.json: ' + c)
    return c

def head(title, up, lang='it', extra=''):
    return ('<!DOCTYPE html>\n<html lang="' + lang + '">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            '<meta name="robots" content="noindex, nofollow">\n'
            '<title>' + html.escape(title) + '</title>\n' + LOGO + FONTS +
            '<link rel="stylesheet" href="' + up + 'assets/katex/katex.min.css">\n'
            '<link rel="stylesheet" href="' + up + 'assets/style.css">\n' + extra + THEME + '</head>\n<body>\n')

def katex_assets():
    src = sys.argv[1] if len(sys.argv) > 1 else None
    dst = os.path.join(SITE, 'assets', 'katex')
    if src:
        if os.path.isdir(dst):
            shutil.rmtree(dst)
        os.makedirs(os.path.join(dst, 'contrib'))
        for f in ('katex.min.css', 'katex.min.js'):
            shutil.copy(os.path.join(src, f), dst)
        shutil.copy(os.path.join(src, 'contrib', 'auto-render.min.js'), os.path.join(dst, 'contrib'))
        shutil.copytree(os.path.join(src, 'fonts'), os.path.join(dst, 'fonts'))
    elif not os.path.isdir(dst):
        sys.exit('Manca KaTeX: passare la cartella dist di katex@0.16.9 come argomento.')

def lessons_of(src):
    d = os.path.join(src, 'lezioni')
    # le lezioni di riepilogo hanno numero 100 + l'ultima lezione che riassumono (l108 = riepilogo dopo la lezione 8) e vanno subito dopo di lei
    return sorted((int(re.match(r'l(\d+)\.html$', f).group(1)) for f in os.listdir(d) if re.match(r'l\d+\.html$', f)), key=lambda n: n - 99.5 if n >= 100 else n)

def variants_of(mid):
    """Altre lingue della materia: sottocartelle di due lettere con una propria cartella lezioni/ (per esempio materie/bigdata/en/)."""
    base = os.path.join(HERE, 'materie', mid)
    return sorted(d for d in os.listdir(base) if re.fullmatch(r'[a-z]{2}', d) and os.path.isdir(os.path.join(base, d, 'lezioni')))

def js_literals(s):
    """Posizioni (inizio, fine) dei letterali stringa di un file JavaScript: apici singoli, doppi e template interi
    (dal backtick di apertura a quello di chiusura, con dentro le eventuali ${...}). Salta commenti ed espressioni regolari."""
    out = []; i = 0; n = len(s); prev = ''
    def skip_str(j, q):
        j += 1
        while j < n and s[j] != q:
            if s[j] == '\\': j += 1
            j += 1
        return j
    def skip_tpl(j):
        j += 1; depth = 0
        while j < n:
            ch = s[j]
            if ch == '\\': j += 2; continue
            if depth == 0 and ch == '`': break
            if ch == '$' and j + 1 < n and s[j + 1] == '{': depth += 1; j += 2; continue
            if depth > 0:
                if ch == '{': depth += 1
                elif ch == '}': depth -= 1
                elif ch in '\'"': j = skip_str(j, ch)
                elif ch == '`': j = skip_tpl(j)
            j += 1
        return j
    while i < n:
        c = s[i]
        if c == '/' and s[i + 1:i + 2] == '/':
            j = s.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and s[i + 1:i + 2] == '*':
            j = s.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c in '\'"':
            j = skip_str(i, c); out.append((i, j + 1)); i = j + 1; prev = 's'; continue
        if c == '`':
            j = skip_tpl(i); out.append((i, j + 1)); i = j + 1; prev = 's'; continue
        if c == '/' and prev in ('', '(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', '+', '-', '*', '%', '<', '>', '~', '^', 'return'):
            j = i + 1; cls = False
            while j < n and (s[j] != '/' or cls):
                if s[j] == '\\': j += 1
                elif s[j] == '[': cls = True
                elif s[j] == ']': cls = False
                elif s[j] == '\n': break
                j += 1
            i = j + 1; prev = 'r'; continue
        if c.isspace(): i += 1; continue
        if c.isalnum() or c in '_$':
            j = i
            while j < n and (s[j].isalnum() or s[j] in '_$'): j += 1
            prev = 'return' if s[i:j] == 'return' else 'w'; i = j; continue
        prev = c; i += 1
    return out

def load_tr(path):
    """Dizionario di una lingua per i file JavaScript presi dalla cartella principale (tr.txt nella cartella della lingua).
    Blocchi separati da una riga vuota: prima riga il letterale com'è nel sorgente (apici compresi), seconda riga il letterale tradotto.
    Una riga '#re modello<TAB>sostituzione' è una sostituzione con espressione regolare applicata a tutti i letterali non tradotti."""
    tr, res = {}, []
    for block in open(path, encoding='utf-8').read().split('\n\n'):
        lines = [l for l in block.split('\n') if l != '']
        for l in [l for l in lines if l.startswith('#re ')]:
            pat, rep = l[4:].split('\t'); res.append((re.compile(pat), rep))
        lines = [l for l in lines if not l.startswith('#')]
        if len(lines) == 2:
            tr[lines[0]] = lines[1]
    return tr, res

def translate_js(text, tr, res):
    """Sostituisce i letterali presenti nel dizionario; restituisce il testo e l'insieme delle voci usate."""
    out = []; last = 0; used = set()
    for a, b in js_literals(text):
        lit = text[a:b]; new = tr.get(lit)
        if new is not None:
            used.add(lit)
        else:
            new = lit
            for pat, rep in res:
                new = pat.sub(rep, new)
        if new != lit:
            out.append(text[last:a]); out.append(new); last = b
    out.append(text[last:])
    return ''.join(out), used

LANGNUMS = {}  # lingua -> numeri delle lezioni presenti, per la materia in costruzione (riempito da build_subject)

def lang_bar(mid, cur, langs):
    """Selettore di lingua nella barra superiore. langs: [(codice, nome, percorso relativo dalla pagina corrente)].
    data-nums elenca le lezioni presenti in quella lingua: boot.js spegne il link sulle lezioni che lì non ci sono."""
    if len(langs) < 2:
        return ''
    links = ''.join('<a href="%s" data-lang="%s" data-mid="%s" data-nums="%s"%s>%s</a>' % (href, code, mid, ','.join(map(str, LANGNUMS.get(code, []))), ' aria-current="true"' if code == cur else '', name)
                    for code, name, href in langs)
    return '<div class="lang" role="group" aria-label="Lingua / Language">' + links + '</div>\n  '

def lang_redirect(mid, cur, langs):
    """Nel <head>: se l'utente ha scelto un'altra lingua per questa materia, apre subito quella pagina, alla stessa lezione."""
    if len(langs) < 2:
        return ''
    m = ','.join("%s:'%s'" % (code, href) for code, _, href in langs)
    ln = ','.join("%s:[%s]" % (code, ','.join(map(str, LANGNUMS.get(code, [])))) for code, _, _ in langs)
    # una pagina preparata in background (prerender) non deve reindirizzarsi; le regole di speculazione chiedono a Chrome
    # di preparare in anticipo l'altra lingua, così il cambio dal selettore è immediato
    # non si cambia lingua se la lezione dell'indirizzo in quella lingua non c'è
    return ("<script>try{var p=localStorage.getItem('lingua-%s'),m={%s},L={%s},h=location.hash.match(/lezione-(\\d+)/);"
            "if(!document.prerendering&&p&&p!=='%s'&&m[p]&&!(h&&L[p].indexOf(+h[1])<0))location.replace(m[p]+location.hash)}catch(e){}</script>\n"
            '<script type="speculationrules">{"prerender":[{"where":{"selector_matches":".lang a:not([aria-current])"},"eagerness":"eager"}]}</script>\n') % (mid, m, ln, cur)

ICO = {
    'indice': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>',
    'cerca': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.2 4.2"/></svg>',
}

def pulsanti(lang):
    it = lang != 'en'
    return ('<button class="idxb" id="idxb" type="button" aria-label="%s"><span class="idxi">%s</span><span class="idxt"></span></button>\n  ' % ('Indice del corso' if it else 'Course index', ICO['indice']),
            '<button class="tog" id="cercab" type="button" aria-label="%s">%s</button>\n  ' % ('Cerca' if it else 'Search', ICO['cerca']))

def build_page(mid, meta, src, out, up, cur, langs):
    """Costruisce una pagina della materia dalla cartella src (la materia o una sua lingua) in site/<out>/.
    I file che una lingua non ha (miniature, componenti, stile) vengono presi dalla cartella principale della materia."""
    main = os.path.join(HERE, 'materie', mid)
    pick = lambda *p: os.path.join(src, *p) if os.path.exists(os.path.join(src, *p)) else os.path.join(main, *p)
    rf = lambda path: open(path, encoding='utf-8').read()
    nums = lessons_of(src)
    body = rf(pick('top.html'))
    idx, cerca = pulsanti(meta.get('lingua', 'it'))
    body = body.replace('<nav ', idx + '<nav ', 1)
    body = body.replace('<button class="tog"', lang_bar(mid, cur, langs) + cerca + '<button class="tog"', 1)
    if src != main:
        # lezioni che esistono solo nella lingua principale: nel menu di questa lingua, link alla pagina principale (badge con la lingua)
        mtop, mcode = rf(os.path.join(main, 'top.html')), meta.get('_main_code', 'it')
        extra_links = ''
        for m in re.finditer(r'<a href="#lezione-(\d+)" data-go="\d+"[^>]*>([^<]*)</a>', mtop):
            if int(m.group(1)) not in nums:
                extra_links += '    <a class="xlang" href="%s#lezione-%s" title="%s">%s <small>%s</small></a>\n' % (up[3:] if up.startswith('../') else up, m.group(1), meta.get('only_main', 'Only in Italian'), m.group(2), mcode.upper())
        body = body.replace('  </nav>', extra_links + '  </nav>', 1)
    for n in nums:
        body += '<!-- ===================== LEZIONE %d ===================== -->\n' % n + rf(os.path.join(src, 'lezioni', 'l%d.html' % n))
    body += rf(pick('foot.html'))
    css = pick('style.css')
    extra = '<link rel="stylesheet" href="style.css">\n' if os.path.exists(css) else ''
    if extra:
        write(os.path.join(SITE, out, 'style.css'), rf(css))
    extra += lang_redirect(mid, cur, langs)
    # pagine delle lezioni: la barra di scorrimento la disegna boot.js; la classe va messa subito, così la pagina non cambia larghezza al caricamento
    extra += "<script>document.documentElement.classList.add('lp')</script>\n"
    extra += '<style>:root,.top,.stage{--acc:var(--%s)}</style>\n' % accento(meta)
    page = (head(meta['titolo'], up, meta.get('lingua', 'it'), extra) + body +
            '<script src="' + up + 'assets/katex/katex.min.js"></script>\n'
            '<script src="' + up + 'assets/katex/contrib/auto-render.min.js"></script>\n'
            '<script src="app.js"></script>\n</body>\n</html>\n')
    js = [rd('shared', 'core.js'), rd('shared', 'gioco.js')]
    # una lingua può tradurre i file JavaScript che prende dalla cartella principale con un dizionario dei letterali (tr.txt)
    trp = os.path.join(src, 'tr.txt')
    tr, res = load_tr(trp) if src != main and os.path.exists(trp) else ({}, [])
    used = set()
    for f in ('macro.js', 'thumbs.js', 'shared.js', 'labs.js', 'vivo.js'):
        p = pick('js', f)
        if os.path.exists(p):
            t = rf(p)
            if (tr or res) and not p.startswith(src + os.sep):
                t, u = translate_js(t, tr, res); used |= u
            js.append(t)
    if tr:
        print('  %s: %d voci del dizionario usate, %d non trovate nel sorgente' % (out, len(used), len(tr) - len(used)))
        for k in sorted(set(tr) - used)[:10]:
            print('    non trovata:', k[:100])
    js += [rf(os.path.join(src, 'js', 'l%d.js' % n)) for n in nums if os.path.exists(os.path.join(src, 'js', 'l%d.js' % n))]
    js.append(rd('shared', 'video.js'))  # dopo macro.js della materia: usa i testi dell'interfaccia nella lingua della pagina
    js.append(js_cerca())  # prima di boot.js, che ne usa i testi (TX)
    js.append(rd('shared', 'boot.js'))
    js.append(rd('shared', 'comodi.js'))
    js.append(rd('shared', 'topgrid.js'))
    write(os.path.join(SITE, out, 'index.html'), page)
    write(os.path.join(SITE, out, 'app.js'), '(function(){\n' + '\n'.join(js) + '\n})();\n')
    arts = [rf(os.path.join(src, 'lezioni', 'l%d.html' % n)) for n in nums]
    titles = [html.unescape(re.search(r'data-title="([^"]*)"', t).group(1)) for t in arts]
    write(os.path.join(SITE, 'cerca', out.replace('/', '-') + '.json'), json.dumps({
        'm': mid, 'u': out + '/', 'c': meta.get('breve', meta['titolo']), 'col': accento(meta), 'lang': meta.get('lingua', 'it'),
        'l': [[n, label_of(t, n), ti, sezioni(t)] for n, t, ti in zip(nums, arts, titles)]}, ensure_ascii=False, separators=(',', ':')))
    return nums, titles, chiavi(js, body, meta.get('lingua', 'it')), [label_of(t, n) for n, t in zip(nums, arts)]

def js_cerca():
    """shared/cerca.js preceduto dall'elenco dei file della ricerca: [file, materia, lingua], nell'ordine della pagina iniziale."""
    e = []
    for mid in sorted(os.listdir(os.path.join(HERE, 'materie'))):
        if not os.path.exists(os.path.join(HERE, 'materie', mid, 'materia.json')): continue
        m = json.loads(rd('materie', mid, 'materia.json'))
        e.append((m.get('archiviata', False), m.get('ordine', 99), [[mid, mid, m.get('lingua', 'it')]] + [[mid + '-' + v, mid, v] for v in variants_of(mid)]))
    return 'const CERCA=' + json.dumps([x for _, _, r in sorted(e) for x in r]) + ';\n' + rd('shared', 'cerca.js')

def label_of(t, n):
    m = re.search(r'<article[^>]*data-label="([^"]*)"', t)
    return html.unescape(m.group(1)) if m else str(n)

def testo(h):
    """Testo semplice di un pezzo di HTML, per la ricerca: niente disegni, le formule diventano puntini."""
    h = re.sub(r'<!--.*?-->|<svg.*?</svg>|<script.*?</script>|<style.*?</style>', ' ', h, flags=re.S)
    h = re.sub(r'\\\[.*?\\\]|\\\(.*?\\\)', '\u2026', h, flags=re.S)
    h = re.sub(r'</?(?:strong|b|em|i|code|span|a|sup|sub|small)\b[^>]*>', '', h)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()

def sezioni(t):
    """[[titolo della sezione, testo], ...]: il pezzo prima del primo h2 ha titolo vuoto, poi uno per h2, nello stesso ordine dell'indice della lezione."""
    t = re.sub(r'<section class="hero.*?</section>', '', t, flags=re.S)
    t = re.sub(r'<div class="lvid"[^\n]*', '', t)
    parti = re.split(r'<h2[^>]*>(.*?)</h2>', t, flags=re.S)
    return [['', testo(parti[0])]] + [[testo(parti[i]), testo(parti[i + 1])] for i in range(1, len(parti), 2)]

# Chiavi con cui il browser salva quiz, esercizi e stelle, lezione per lezione: la pagina iniziale le usa per mostrare i progressi di ogni corso.
# Si ottengono eseguendo in Node gli stessi file della pagina, con un documento finto; se Node manca, la pagina iniziale non mostra i progressi.
CHIAVI_JS = r"""
const nul=()=>{const f=function(){return P};const P=new Proxy(f,{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k===Symbol.iterator?function*(){}:k==='length'?0:k==='then'?undefined:P,apply:()=>P,construct:()=>P,set:()=>true});return P};
const de=nul(),dc=nul();globalThis.document=new Proxy(function(){},{get:(t,k)=>k==='documentElement'?new Proxy(function(){},{get:(t,k)=>k==='lang'?'@LANG@':de}):dc[k]});globalThis.window=globalThis;globalThis.location={pathname:'/@MID@/',hash:''};globalThis.localStorage={getItem:()=>null,setItem(){}};
globalThis.katex=require('@KATEX@');globalThis.matchMedia=()=>({matches:false});globalThis.addEventListener=()=>{};globalThis.MutationObserver=globalThis.ResizeObserver=class{observe(){}};
@JS@
const W=@W@,OUT={};
for(const [n,qs,ex] of W){const o={q:[],s:[]};
  qs.forEach(d=>{const f=QZ[d];if(f)try{f().forEach((q,i)=>o.q.push([quizKey({dataset:{quiz:d}},i,q),q.a]))}catch(e){}});
  ex.forEach(d=>{const f=EX[d];if(f)try{o.q.push([exKey(d,f())])}catch(e){}});
  o.s=(STELLE[n]||[]).map(stKey);OUT[n]=o}
process.stdout.write(JSON.stringify(OUT));
"""

def chiavi(js, body, lang):
    """{lezione: {q: [[chiave, risposta giusta] oppure [chiave]], s: [chiavi delle stelle]}} per la pagina appena costruita."""
    import subprocess
    lez = []
    for a in re.split(r'(?=<article class="lesson)', body)[1:]:
        a = a.split('</article>')[0]
        lez.append([int(re.search(r'data-n="(\d+)"', a).group(1)), re.findall(r'data-quiz="([^"]+)"', a), re.findall(r'data-ex="([^"]+)"', a)])
    cod = '\n'.join(j for j in js[:-5])  # senza video.js, cerca.js, boot.js, comodi.js, topgrid.js: servono solo i dati
    tmp = os.path.join(SITE, '.chiavi.js')
    write(tmp, CHIAVI_JS.replace('@MID@', MID_ORA[0]).replace('@LANG@', lang).replace('@KATEX@', os.path.join(HERE, 'site', 'assets', 'katex', 'katex.min.js')).replace('@W@', json.dumps(lez)).replace('@JS@', cod))
    try:
        r = subprocess.run(['node', tmp], capture_output=True, text=True, timeout=60)
        if r.returncode:
            print('  chiavi dei progressi non calcolate:', r.stderr.strip().split('\n')[-1][:200])
            return {}
        return json.loads(r.stdout)
    except (OSError, subprocess.TimeoutExpired):
        return {}
    finally:
        os.remove(tmp)

MID_ORA = ['']  # materia in costruzione, per le chiavi

def build_subject(mid):
    meta = json.loads(rd('materie', mid, 'materia.json'))
    main = os.path.join(HERE, 'materie', mid)
    MID_ORA[0] = mid
    cur = meta.get('lingua', 'it')
    vars_ = [(v, dict(meta, **json.loads(rd('materie', mid, v, 'materia.json'))) if os.path.exists(os.path.join(main, v, 'materia.json')) else dict(meta, lingua=v))
             for v in variants_of(mid)]
    codes = [(cur, meta.get('nome_lingua', cur.upper()), '')] + [(v, m.get('nome_lingua', v.upper()), v + '/') for v, m in vars_]
    # percorsi relativi: dalla pagina principale './' e 'en/'; da una lingua '../' e './'
    rel = lambda here: [(c, n, ('./' if p == here else (p if here == '' else '../' + p))) for c, n, p in codes]
    LANGNUMS.clear(); LANGNUMS[cur] = lessons_of(main)
    for v, _ in vars_:
        LANGNUMS[v] = lessons_of(os.path.join(main, v))
    nums, titles, keys, labels = build_page(mid, meta, main, mid, '../', cur, rel(''))
    info = {'nums': nums, 'titoli': titles, 'chiavi': [keys], 'etichette': labels}
    for v, m in vars_:
        r = build_page(mid, dict(m, _main_code=cur), os.path.join(main, v), os.path.join(mid, v), '../../', v, rel(v + '/'))
        info['chiavi'].append(r[2])
    info['video'] = any(os.path.isdir(os.path.join(b, 'video')) for b in [main] + [os.path.join(main, v) for v, _ in vars_])
    return meta, nums, info

def thumb_svg(mid, k):
    """Estrae la miniatura k della materia eseguendo thumbs.js in Node, se disponibile."""
    p = os.path.join(HERE, 'materie', mid, 'js', 'thumbs.js')
    if not os.path.exists(p):
        return ''
    core = rd('shared', 'core.js')
    consts = core[:core.index('const MAC')]
    code = consts + 'const THUMB={};\n' + open(p, encoding='utf-8').read() + '\nprocess.stdout.write(THUMB[%d]||"");' % k
    tmp = os.path.join(SITE, '.thumb.js')
    write(tmp, code)
    try:
        import subprocess
        return subprocess.run(['node', tmp], capture_output=True, text=True, timeout=20).stdout
    except Exception:
        return ''
    finally:
        os.remove(tmp)

def subject_card(mid, meta, nums, info, extra_class=''):
    """Scheda di un corso: miniatura nel riquadro, titolo, una riga di argomenti, un quadratino per lezione (si tocca e apre la lezione)
    e i progressi, che home.js calcola dalle risposte salvate nel browser."""
    alt = {v: v + '/' for v in variants_of(mid)}
    q = ''.join('<a href="%s/#lezione-%d" data-n="%d" title="%s">%s</a>' % (mid, n, n, html.escape(e + ' · ' + t), html.escape((re.match(r'\d+', e) or re.match('.', e)).group(0)))
                for n, e, t in zip(nums, info['etichette'], info['titoli']))
    dati = ['%d lezioni' % len(nums)] + (['video'] if info['video'] else [])
    lingue = [meta.get('lingua', 'it')] + list(alt)
    dati.append({'it': 'in italiano', 'en': 'in inglese'}.get(lingue[0], lingue[0]) if len(lingue) == 1 else 'in italiano e in inglese')
    return ('<article class="subj' + extra_class + '" style="--acc:var(--' + accento(meta) + ')" data-mid="' + mid + '" data-corso="' + html.escape(meta.get('breve', meta['titolo'])) + '"' +
            (" data-alt='" + json.dumps(alt) + "'" if alt else '') + '>\n'
            '<a class="sj" href="' + mid + '/"><span class="sjq" aria-hidden="true">' + thumb_svg(mid, meta.get('miniatura', 1)) + '</span>'
            '<b>' + re.sub(r'^(\d{5}) ', r'<i>\1</i> ', html.escape(meta['titolo'])) + '</b><span class="sjd">' + html.escape(meta['descrizione']) + '</span></a>\n'
            '<div class="sjl" role="group" aria-label="Lezioni">' + q + '</div>\n'
            '<div class="sjf"><span class="sji">' + ' · '.join(dati) + '</span></div>\n</article>\n')

def build_home(subjects):
    # Un corso con "archiviata": true in materia.json resta online, ma nella pagina iniziale
    # finisce in fondo, dentro il blocco richiudibile «Corsi archiviati».
    attivi = [s for s in subjects if not s[1].get('archiviata')]
    archiviati = [s for s in subjects if s[1].get('archiviata')]
    cards = ''.join(subject_card(*s) for s in attivi)
    archivio = ''
    if archiviati:
        archivio = ('<details class="archivio">\n<summary>Corsi archiviati (' + str(len(archiviati)) + ')</summary>\n'
                    '<div class="subjects">\n' + ''.join(subject_card(*s, ' arch') for s in archiviati) +
                    '</div>\n</details>\n')
    dati = {mid: {'c': meta.get('breve', meta['titolo']), 'k': info['chiavi'], 't': dict(zip(nums, info['titoli'])), 'e': dict(zip(nums, info['etichette']))} for mid, meta, nums, info in subjects}
    page = (head('Le mie lezioni', '') +
            '<header class="top solo">\n  <a class="name" href="./">Le mie lezioni</a>\n  <div class="right">\n'
            '  <button class="tog" id="cercab" type="button" aria-label="Cerca">' + ICO['cerca'] + '</button>\n'
            '  <button class="tog" id="tog" type="button"></button>\n  </div>\n</header>\n<main>\n'
            '<section class="hero casa"><div class="casac">\n'
            '  <h1>Che cosa studiamo oggi?</h1>\n  <p class="desc">Lezioni con figure da muovere, video e quiz, costruite dalle fonti di ciascun corso.</p>\n'
            '  <div id="riprendi"></div>\n'
            '  <button class="cercone" id="cercone" type="button">' + ICO['cerca'] + '<span>Cerca in tutte le lezioni</span><kbd>/</kbd></button>\n</div></section>\n'
            '<section class="corsi"><div class="largo">\n<h2>I corsi</h2>\n<div class="subjects">\n' + cards + '</div>\n' + archivio +
            '<p class="domlink"><a href="domande/">Le domande fatte a «Chiedi all\'AI»</a></p>\n</div></section>\n</main>\n'
            '<footer><div class="col"><p>Rielaborazioni a scopo di studio personale. Le fonti di ogni materia sono indicate in fondo alle sue lezioni; '
            'alcune licenze non permettono di distribuire opere derivate: uso personale, da non condividere.</p></div></footer>\n'
            '<script>(function(){const CORSI=' + json.dumps(dati, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n' +
            js_cerca() + rd('shared', 'home.js') + rd('shared', 'topgrid.js') + '})();</script>\n</body>\n</html>\n')
    write(os.path.join(SITE, 'index.html'), page)

def build_questions():
    """Pagina con le domande fatte all'assistente, salvate nel browser; quelle più vecchie stanno in /api/domande, nel Worker, con password."""
    page = (head("Domande all'AI", '../') +
            '<header class="top solo">\n  <a class="name" href="../">Le mie lezioni</a>\n  <div class="right">\n'
            '  <button class="tog" id="cercab" type="button" aria-label="Cerca">' + ICO['cerca'] + '</button>\n'
            '  <button class="tog" id="tog" type="button"></button>\n  </div>\n</header>\n<main>\n'
            '<section class="hero"><div class="col">\n  <p class="chap">Archivio di «Chiedi all\'AI»</p>\n'
            '  <h1>Che cosa ho chiesto all\'AI?</h1>\n  <p class="desc">Ogni domanda fatta all\'assistente, con la lezione da cui è nata e la risposta: '
            'serve a capire quali dubbi sorgono e a scrivere le prossime lezioni in modo che la risposta ci sia già. Restano solo in questo browser.</p>\n</div></section>\n'
            '<section><div class="col">\n<h2>Dove nascono le domande</h2>\n<div id="domstat"></div>\n</div></section>\n'
            '<section><div class="col">\n<h2>Tutte le domande</h2>\n<div class="domctl"><select id="dommat" aria-label="Materia"></select>'
            '<input id="domq" type="search" placeholder="Cerca nel testo" aria-label="Cerca">'
            '<button type="button" class="btn" id="domcsv">Esporta CSV</button></div>\n'
            '<div id="dom"><p>Caricamento…</p></div>\n<p class="domlink"><a href="../api/domande?formato=csv">Scarica le domande fatte prima del 26 dicembre 2026 (serve la password)</a></p>\n</div></section>\n</main>\n'
            '<script>(function(){const CORSI=null;\n' + js_cerca() + rd('shared', 'home.js') + rd('shared', 'domande.js') + rd('shared', 'topgrid.js') + '})();</script>\n</body>\n</html>\n')
    write(os.path.join(SITE, 'domande', 'index.html'), page)

def copy_videos(mid):
    """I video delle lezioni (materie/<id>/video/) vanno in site/<id>/video/ così come sono: si copia solo ciò che è cambiato
    e si toglie ciò che non c'è più. Ogni file deve stare sotto i 25 MiB che Cloudflare accetta per un file statico."""
    src = os.path.join(HERE, 'materie', mid, 'video'); dst = os.path.join(SITE, mid, 'video')
    if not os.path.isdir(src):
        if os.path.isdir(dst): shutil.rmtree(dst)
        return
    keep = set()
    for root, _, files in os.walk(src):
        for f in files:
            a = os.path.join(root, f); rel = os.path.relpath(a, src); b = os.path.join(dst, rel); keep.add(rel)
            if os.path.getsize(a) > 25 * 1024 * 1024:
                raise SystemExit('video troppo grande per Cloudflare (oltre 25 MiB): ' + a)
            if not os.path.exists(b) or os.path.getsize(b) != os.path.getsize(a) or os.path.getmtime(b) < os.path.getmtime(a):
                os.makedirs(os.path.dirname(b), exist_ok=True); shutil.copyfile(a, b)
    for root, _, files in os.walk(dst):
        for f in files:
            if os.path.relpath(os.path.join(root, f), dst) not in keep: os.remove(os.path.join(root, f))

def main():
    katex_assets()
    write(os.path.join(SITE, 'assets', 'style.css'), rd('shared', 'style.css'))
    # sql.js (SQLite in WebAssembly) per le palestre SQL: caricato solo quando serve
    import shutil
    os.makedirs(os.path.join(SITE, 'assets', 'sqljs'), exist_ok=True)
    for f in ('sql-wasm.js', 'sql-wasm.wasm', 'LICENSE'):
        shutil.copyfile(os.path.join(HERE, 'shared', 'vendor', 'sqljs', f), os.path.join(SITE, 'assets', 'sqljs', f))
    write(os.path.join(SITE, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
    mids = sorted(d for d in os.listdir(os.path.join(HERE, 'materie')) if os.path.exists(os.path.join(HERE, 'materie', d, 'materia.json')))
    subjects = []
    for mid in mids:
        meta, nums, info = build_subject(mid)
        copy_videos(mid)
        subjects.append((mid, meta, nums, info))
        print('materia', mid, len(nums), 'lezioni')
    subjects.sort(key=lambda s: s[1].get('ordine', 99))
    build_home(subjects)
    build_questions()
    print('sito scritto in', SITE)

if __name__ == '__main__':
    main()
