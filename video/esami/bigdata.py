"""Big Data: i video dei mock già montati (cartella «Big Data and Databases» di Andrea) divisi per capitolo, con sottotitoli e copertina,
   in materie/bigdata/video/<cartella>/. Uso: python3 video/esami/bigdata.py CARTELLA_CON_I_VIDEO [trascrizione.json]
   I capitoli cominciano tutti su un fotogramma chiave, quindi si taglia senza ricodificare. Il mock ufficiale non aveva sottotitoli:
   vengono da una trascrizione automatica (whisper base.en), corretta con la tabella ERRORI."""
import json, os, re, shutil, subprocess, sys
QUI = os.path.dirname(os.path.abspath(__file__)); MAT = os.path.join(QUI, '..', '..', 'materie', 'bigdata')
SRC = sys.argv[1]; TRA = sys.argv[2] if len(sys.argv) > 2 else None
FILM = {'mock-ufficiale': ('Official mock exam solved', 'Official mock exam, solved', 200), 'mock-dl': ('Mock exam B1 B2 deep learning', 'Mock questions on deep learning, in depth', 300),
        'mock-1': ('Mock exam 1 solved', 'Practice mock 1, solved', 1000), 'mock-2': ('Mock exam 2 solved', 'Practice mock 2, solved', 760)}
TIT = {'A1 FULL OUTER JOIN': 'A1 · FULL OUTER JOIN', 'Tonini B1 CNN': 'KNIME B1 · CNN', 'Tonini B2 Attention': 'KNIME B2 · Attention', '00 Intro': 'Introduction', '08 Recap': 'Recap'}
ERRORI = [('additional nine questions', 'additional KNIME questions'), ('Tanini', 'Tonini'), (' NIME ', ' KNIME '), ('Option has no select', 'Option A has no SELECT'), ('Option of puts', 'Option A puts'),
  ('so we expect to wear claws', 'so we expect a WHERE clause'), ('Option D has no select, and OV is', 'Option D has no SELECT, and OF is'), ('Sequel on top of', 'SQL on top of'), ('Ideal for analytics and old lab.', 'Ideal for analytics and OLAP,'),
  ('By column analytics, not only no sequel dictionary and run lengthening coding, Big Table, H. Bass and Cassandra', 'by column, analytics, not only NoSQL, dictionary and run-length encoding, BigTable, HBase and Cassandra'),
  ('Run lengthening coding stores of value once', 'Run-length encoding stores a value once'), ('run lengthening coding', 'run-length encoding'), ('H-base', 'HBase'), ('Big two data two, like one', 'Big two, data two, lake one'),
  ('From the co-f, column', 'From the Coeff. column'), ('over 381.7%', 'over 300: 81.7%'), ('gives the default or the higher', 'gives the defaulter the higher'), ('days passed due', 'days past due'), ('variable as days past due', 'variable is days past due'), ('are misthreats', 'are missed threats'),
  ('Burt-style', 'BERT-style'), ('Incentence of the strongest', 'In sentence A the strongest'), ('like they was or felt', 'like the, was or felt'), ('Word 2Vec', 'word2vec'), ('So a word too "vek" or', 'So a word2vec or'),
  ('R^=0.79', 'R squared equal to 0.79'), ('[buzzer]', ''), ('[AUDIO OUT]', ''), ('Rose are the actual', 'Rows are the actual'), ('the roll of the lake', 'the role of the lake'), ('we solved the official', 'we solve the official'),
  ('Map Reduces.', 'MapReduce.'), ('map reduce', 'MapReduce'), ('Map-reduced jobs', 'MapReduce jobs'), ('Count* which', 'COUNT(*), which'), ('Count star', 'COUNT star'), ('uses case 1.', 'uses CASE WHEN,'), ('default equal to 1. Accuracy, the', 'default equal to 1. Accuracy: the'), ('The word in the number one', 'the word and the number one'), ('and no...', 'and no,'), ('is a MapReduce', 'is MapReduce')]
t2 = lambda t: '%02d:%02d:%06.3f' % (t // 3600, t % 3600 // 60, t % 60)
def srt(p):
    out = []
    for b in re.split(r'\n\s*\n', open(p, encoding='utf-8-sig').read().strip()):
        r = b.split('\n'); m = re.match(r'(\d+):(\d+):(\d+)[,.](\d+) --> (\d+):(\d+):(\d+)[,.](\d+)', r[1]); v = [int(x) for x in m.groups()]
        out.append((v[0] * 3600 + v[1] * 60 + v[2] + v[3] / 1000, v[4] * 3600 + v[5] * 60 + v[6] + v[7] / 1000, ' '.join(r[2:])))
    return out
def tra(p):
    out = []
    for a, b, x in json.load(open(p)):
        for q, w in ERRORI: x = x.replace(q, w)
        x = x.strip()
        if not x: continue
        parti = [s for s in re.split(r'(?<=[.,:;?!])\s+', x)]; righe = ['']
        for s in parti:  # non più di 90 caratteri per sottotitolo
            if righe[-1] and len(righe[-1]) + len(s) > 88: righe.append('')
            righe[-1] = (righe[-1] + ' ' + s).strip()
        tot = sum(map(len, righe)); t = a
        for r in righe: d = (b - a) * len(r) / tot; out.append((t, t + d, r)); t += d
    return out
run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y'] + list(a), check=True)
for cart, (nome, titolo, pt) in FILM.items():
    f = os.path.join(SRC, nome + '.mp4'); dst = os.path.join(MAT, 'video', cart); shutil.rmtree(dst, ignore_errors=True); os.makedirs(dst)
    ch = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_chapters', '-of', 'json', f], capture_output=True, text=True).stdout)['chapters']
    cues = srt(os.path.join(SRC, nome + '.srt')) if os.path.exists(os.path.join(SRC, nome + '.srt')) else tra(TRA); L = []
    for k, c in enumerate(ch):
        a, b = float(c['start_time']), float(c['end_time']); n = 'c%02d' % k; tt = c['tags']['title']; tt = TIT.get(tt, re.sub(r'^\d\d (?=B)', '', tt)); tt = re.sub(r'^([AB]\d) (?!·)', r'\1 · ', tt)
        run('-ss', '%.3f' % (a + .001), '-i', f, '-t', '%.3f' % (b - a), '-map', '0:v:0', '-map', '0:a:0', '-c', 'copy', '-map_chapters', '-1', '-movflags', '+faststart', dst + '/' + n + '.mp4')
        q = [(max(x - a, 0), min(y - a, b - a), t) for x, y, t in cues if a - .05 <= x < b - .05]
        open(dst + '/' + n + '.vtt', 'w', encoding='utf-8').write('WEBVTT\n\n' + ''.join('%s --> %s\n%s\n\n' % (t2(x), t2(y), t) for x, y, t in q))
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dst + '/' + n + '.mp4'], capture_output=True, text=True).stdout)
        L.append([tt, n + '.mp4', round(d, 2)]); assert os.path.getsize(dst + '/' + n + '.mp4') < 25e6, (cart, n)
    run('-ss', str(pt), '-i', f, '-frames:v', '1', '-vf', 'scale=1280:720', '-q:v', '3', dst + '/poster.jpg')
    cfg = {'id': 'bigdata-' + cart, 'dir': 'video/%s/' % cart, 'title': titolo, 'lang': 'en', 'ch': L}
    p = os.path.join(MAT, 'lezioni', 'l21.html'); h = open(p, encoding='utf-8').read(); js = json.dumps(cfg, ensure_ascii=False, separators=(',', ':')).replace('&', '&amp;').replace("'", '&#39;')
    h, k = re.subn(r'<div class="lvid" (?:data-esame="%s"|data-video=\'\{"id":"bigdata-%s"[^\n]*?\')></div>' % (cart, cart), lambda m: "<div class=\"lvid\" data-video='%s'></div>" % js, h)
    if k == 1: open(p, 'w', encoding='utf-8').write(h)
    print(cart, len(L), 'capitoli, %.0f MB' % (sum(os.path.getsize(os.path.join(dst, x)) for x in os.listdir(dst)) / 1e6), 'riquadro' if k else 'SENZA RIQUADRO nella pagina', [x[0] for x in L])
