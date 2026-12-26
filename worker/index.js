import { DurableObject } from "cloudflare:workers";

// Protegge tutto il sito con una password (autenticazione HTTP Basic), chiesta una volta sola per dispositivo:
// dopo il primo accesso un cookie firmato tiene aperto il sito, e si rinnova da solo finché il sito viene usato.
// Il cookie contiene solo la scadenza e la firma, mai la password. Cambiare utente o password lo annulla su ogni dispositivo.
// Dopo la password, /api/domande è l'archivio delle domande fatte all'assistente «Chiedi all'AI»
// (un Durable Object con SQLite: si crea da solo al primo deploy, nessuna impostazione nel pannello).
// Utente e password stanno nei segreti Cloudflare SITE_USER e SITE_PASSWORD:
// finché non sono impostati il sito resta chiuso a tutti.

const enc = new TextEncoder();

function uguali(a, b) {
  const x = enc.encode(a), y = enc.encode(b);
  if (x.byteLength !== y.byteLength) return false;
  return crypto.subtle.timingSafeEqual(x, y);
}

const COOKIE = "__Host-accesso", GIORNO = 86400;
const DURATA = 365 * GIORNO;    // in secondi; i browser non tengono un cookie più di 400 giorni
const RINNOVO = 30 * GIORNO;    // il cookie si riscrive quando ha più di 30 giorni

async function firma(scadenza, user, pass) {
  const k = await crypto.subtle.importKey("raw", enc.encode(JSON.stringify([user, pass])), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const f = await crypto.subtle.sign("HMAC", k, enc.encode("accesso|" + scadenza));
  return Array.from(new Uint8Array(f), b => b.toString(16).padStart(2, "0")).join("");
}

// Scadenza (in secondi) del cookie se è valido, altrimenti 0.
async function accesso(request, user, pass) {
  for (const c of (request.headers.get("Cookie") || "").split(";")) {
    const m = /^\s*__Host-accesso=(\d{1,12})\.([0-9a-f]{64})\s*$/.exec(c);
    if (m && Number(m[1]) > Date.now() / 1000 && uguali(m[2], await firma(m[1], user, pass))) return Number(m[1]);
  }
  return 0;
}

async function nuovoCookie(user, pass) {
  const s = Math.floor(Date.now() / 1000) + DURATA;
  return `${COOKIE}=${s}.${await firma(String(s), user, pass)}; Path=/; Max-Age=${DURATA}; Secure; HttpOnly; SameSite=Lax`;
}

// Utente e password giusti nell'intestazione Authorization? Restituisce "" se sì, altrimenti il messaggio da mostrare.
function controlla(request, user, pass) {
  const h = request.headers.get("Authorization") || "";
  const [tipo, dati] = h.split(" ");
  if (tipo !== "Basic" || !dati) return "Sito privato.";
  let testo;
  try {
    testo = new TextDecoder().decode(Uint8Array.from(atob(dati), c => c.charCodeAt(0)));
  } catch {
    return "Sito privato.";
  }
  const i = testo.indexOf(":");
  if (i < 0 || !uguali(testo.slice(0, i), user) || !uguali(testo.slice(i + 1), pass)) return "Utente o password sbagliati.";
  return "";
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
// Vale solo per audio e video già autorizzati dalla password; ogni file sta sotto i 25 MiB, quindi si può leggere in memoria.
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
    const user = env.SITE_USER, pass = env.SITE_PASSWORD;
    if (!user || !pass) return chiedi("Sito privato: password non ancora impostata.");

    const scade = await accesso(request, user, pass);
    if (!scade) {
      const no = controlla(request, user, pass);
      if (no) return chiedi(no);
    }

    const r = await servi(request, env);
    if (scade - Date.now() / 1000 > DURATA - RINNOVO) return r;
    const out = new Response(r.body, r);
    out.headers.append("Set-Cookie", await nuovoCookie(user, pass));
    return out;
  },
};

async function servi(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/api/domande" || url.pathname.startsWith("/api/domande/")) return domande(request, url, env);

  let r = await env.ASSETS.fetch(request);
  try { r = await parziale(request, r); } catch { r = await env.ASSETS.fetch(request); }
  const out = new Response(r.body, r);
  out.headers.set("X-Robots-Tag", "noindex, nofollow");
  out.headers.set("Cache-Control", "private, no-store");
  return out;
}

/* ---------- Archivio delle domande all'assistente ---------- */
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
});
const testo = (v, max) => (typeof v === "string" ? v : v == null ? "" : String(v)).slice(0, max);

async function domande(request, url, env) {
  if (!env.DOMANDE) return json({ error: "archivio non configurato" }, 500);
  const db = env.DOMANDE.get(env.DOMANDE.idFromName("archivio"));
  const m = url.pathname.match(/^\/api\/domande\/(\d+)$/);
  if (request.method === "POST" && url.pathname === "/api/domande") {
    let b;
    try { b = await request.json(); } catch { return json({ error: "JSON non valido" }, 400); }
    const d = {
      materia: testo(b.materia, 40), corso: testo(b.corso, 120), lezione: Number.isInteger(b.lezione) ? b.lezione : null,
      titolo: testo(b.titolo, 200), domanda: testo(b.domanda, 4000), risposta: testo(b.risposta, 20000),
      modello: testo(b.modello, 60), errore: testo(b.errore, 500),
    };
    if (!d.domanda.trim()) return json({ error: "domanda vuota" }, 400);
    return json({ id: await db.aggiungi(d) }, 201);
  }
  if (request.method === "GET" && url.pathname === "/api/domande") {
    const righe = await db.elenco();
    if (url.searchParams.get("formato") === "csv") {
      const cols = ["id", "quando", "materia", "corso", "lezione", "titolo", "domanda", "risposta", "modello", "errore"];
      const q = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
      const csv = "\ufeff" + cols.join(",") + "\r\n" + righe.map(r => cols.map(c => q(r[c])).join(",")).join("\r\n");
      return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="domande-ai.csv"', "Cache-Control": "no-store" } });
    }
    return json(righe);
  }
  if (request.method === "DELETE" && m) return json({ cancellate: await db.cancella(Number(m[1])) });
  return json({ error: "richiesta non prevista" }, 405);
}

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
