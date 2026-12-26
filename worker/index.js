import { DurableObject } from "cloudflare:workers";

// Il sito si apre senza password: scelta di Andrea del 26 dicembre 2026. Chi ha il link lo vede.
// Resta fuori dai motori di ricerca: ogni risposta porta l'intestazione noindex.
// Le domande fatte a «Chiedi all'AI» stanno nel browser di chi le fa. Quelle salvate prima restano nel vecchio archivio
// sul server (Durable Object «Domande»): /api/domande le fa solo leggere, e solo con utente e password
// (segreti Cloudflare SITE_USER e SITE_PASSWORD). Senza i due segreti l'archivio resta chiuso.

const enc = new TextEncoder();

function uguali(a, b) {
  const x = enc.encode(a), y = enc.encode(b);
  if (x.byteLength !== y.byteLength) return false;
  return crypto.subtle.timingSafeEqual(x, y);
}

function chiedi(msg) {
  return new Response(msg, {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Le mie lezioni", charset="UTF-8"',
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

// I file statici rispondono sempre con il file intero. Per i video serve la risposta parziale (richieste Range):
// Safari la pretende, e gli altri browser la usano per cominciare subito e per saltare da un punto all'altro.
// Vale solo per audio e video; ogni file sta sotto i 25 MiB, quindi si può leggere in memoria.
async function parziale(request, r) {
  if (request.method !== "GET" || r.status !== 200 || !/^(video|audio)\//.test(r.headers.get("Content-Type") || "")) return r;
  const h = new Headers(r.headers);
  h.set("Accept-Ranges", "bytes");
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("Range") || "").trim());
  if (!m || (m[1] === "" && m[2] === "")) return new Response(r.body, { status: 200, headers: h });
  const buf = await r.arrayBuffer(), n = buf.byteLength;
  let a, b;
  if (m[1] === "") { a = Math.max(0, n - Number(m[2])); b = n - 1; }            // «bytes=-N»: gli ultimi N byte
  else { a = Number(m[1]); b = m[2] === "" ? n - 1 : Math.min(Number(m[2]), n - 1); }
  if (a >= n || a > b) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${n}` } });
  h.set("Content-Range", `bytes ${a}-${b}/${n}`);
  h.set("Content-Length", String(b - a + 1));
  return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/domande") return archivio(request, url, env);

    let r = await env.ASSETS.fetch(request);
    try { r = await parziale(request, r); } catch { r = await env.ASSETS.fetch(request); }
    const out = new Response(r.body, r);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    out.headers.set("Cache-Control", "private, no-store");
    return out;
  },
};

/* ---------- Vecchio archivio delle domande all'assistente: sola lettura, con password ---------- */
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
});

async function archivio(request, url, env) {
  if (request.method !== "GET") return json({ error: "richiesta non prevista" }, 405);
  const user = env.SITE_USER, pass = env.SITE_PASSWORD;
  if (!user || !pass || !env.DOMANDE) return json({ error: "archivio chiuso" }, 404);

  const h = request.headers.get("Authorization") || "";
  const [tipo, dati] = h.split(" ");
  if (tipo !== "Basic" || !dati) return chiedi("Archivio privato.");
  let testo;
  try {
    testo = new TextDecoder().decode(Uint8Array.from(atob(dati), c => c.charCodeAt(0)));
  } catch {
    return chiedi("Archivio privato.");
  }
  const i = testo.indexOf(":");
  if (i < 0 || !uguali(testo.slice(0, i), user) || !uguali(testo.slice(i + 1), pass)) {
    return chiedi("Utente o password sbagliati.");
  }

  const righe = await env.DOMANDE.get(env.DOMANDE.idFromName("archivio")).elenco();
  if (url.searchParams.get("formato") !== "csv") return json(righe);
  const cols = ["id", "quando", "materia", "corso", "lezione", "titolo", "domanda", "risposta", "modello", "errore"];
  const q = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
  const csv = "\ufeff" + cols.join(",") + "\r\n" + righe.map(r => cols.map(c => q(r[c])).join(",")).join("\r\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="domande-ai.csv"', "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}

// La classe resta con i suoi metodi: toglierla cancellerebbe le domande già salvate.
export class Domande extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS domande (
      id INTEGER PRIMARY KEY AUTOINCREMENT, quando TEXT NOT NULL, materia TEXT, corso TEXT, lezione INTEGER,
      titolo TEXT, domanda TEXT NOT NULL, risposta TEXT, modello TEXT, errore TEXT)`);
  }
  aggiungi(d) {
    this.sql.exec("INSERT INTO domande (quando, materia, corso, lezione, titolo, domanda, risposta, modello, errore) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      new Date().toISOString(), d.materia, d.corso, d.lezione, d.titolo, d.domanda, d.risposta, d.modello, d.errore);
    return this.sql.exec("SELECT last_insert_rowid() AS id").one().id;
  }
  elenco() { return this.sql.exec("SELECT * FROM domande ORDER BY id").toArray(); }
  cancella(id) { this.sql.exec("DELETE FROM domande WHERE id = ?", id); return this.sql.exec("SELECT changes() AS n").one().n; }
}
