# Azioni da fare fuori dal codice (Search Console e Cloudflare) — 30 novembre 2026

Il codice è a posto; queste tre cose si possono fare solo dai pannelli, con il tuo account.

## 1. Reindirizzare `www.busssola.com` → `busssola.com` (priorità alta)

Oggi `https://www.busssola.com/` risponde **200** con la stessa pagina: è un sito duplicato.
Il `rel="canonical"` limita il danno, ma un 301 è più pulito e concentra i segnali.
Su Cloudflare Pages i redirect tra domini **non** si fanno con `_redirects`:

1. Cloudflare → dominio `busssola.com` → **Rules → Redirect Rules → Create rule**.
2. Modello «Redirect from WWW to root» (oppure: *Hostname equals* `www.busssola.com`).
3. URL di destinazione dinamico: `concat("https://busssola.com", http.request.uri.path)`, codice **301**, *Preserve query string* attivo.

Verifica:

```bash
curl -sI https://www.busssola.com/moduli/ | head -3
```

Deve rispondere `301` con `location: https://busssola.com/moduli/`.

## 2. Search Console dopo il deploy

1. **Sitemap**: Indicizzazione → Sitemap → reinvia `https://busssola.com/sitemap.xml`.
2. **Controllo URL**: ispeziona e chiedi l'indicizzazione per le pagine più importanti, ad esempio
   `/`, `/scadenze/`, `/novita/`, `/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/`,
   `/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/`, `/tool/calcolo-tredicesima/`.
3. **Pagine → Pagina con reindirizzamento**: nelle prossime settimane vedrai crescere i vecchi URL `/lezione/{n}/`. È normale: sono i 301 verso i nuovi indirizzi.
4. Se la proprietà è di tipo «Prefisso URL», aggiungi anche la proprietà **Dominio** (`busssola.com`) per vedere insieme www, http e https.

## 3. Verifica dei redirect delle lezioni dopo il deploy

```bash
curl -sI https://busssola.com/moduli/modulo-10-lavoro-disoccupazione/lezione/1/ | grep -i "^HTTP\|^location"
```

Atteso: `301` verso `/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/`.
Se invece risponde `200`, l'host sta servendo la pagina-ponte (noindex + canonical + meta refresh): funziona comunque, ma conviene controllare che `_redirects` sia presente in `out/`.

## Cosa aspettarsi

Il cambio di URL è un intervento strutturale: per 2–6 settimane Google ricrawla e sostituisce i vecchi indirizzi, e impressioni e posizioni possono oscillare prima di stabilizzarsi. Le leve che contano di più nel medio periodo restano fuori dal codice: link da siti esterni autorevoli (scuole, associazioni, patronati, CAF, testate locali), costanza degli aggiornamenti e pagine che rispondono meglio di altre a domande precise.
