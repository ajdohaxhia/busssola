<div align="center">

<img src="public/icon-192.png" alt="Logo di Busssola: una bussola bianca su fondo nero" width="96" height="96" />

# Busssola

### Dal dubbio alla pratica ufficiale

**La bussola civica gratuita, indipendente e open-source per orientarsi tra burocrazia, diritti, bonus, fisco e sicurezza digitale in Italia.**

*A free, independent, open-source civic guide to Italian public administration, welfare, taxes and digital safety.*

[![Sito](https://img.shields.io/badge/sito-busssola.com-0A6F78?style=for-the-badge&logo=googlechrome&logoColor=white)](https://busssola.com)
[![Licenza MIT](https://img.shields.io/badge/licenza-MIT-0A0A0A?style=for-the-badge)](./LICENSE)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2_AA-047857?style=for-the-badge)](https://busssola.com/accessibilita/)

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Static export](https://img.shields.io/badge/backend-zero-B45309)
![Tracking](https://img.shields.io/badge/tracking-nessuno-B91C1C)

[**Apri il sito**](https://busssola.com) ·
[Novità](https://busssola.com/novita/) ·
[Scadenze](https://busssola.com/scadenze/) ·
[Strumenti](https://busssola.com/tool/) ·
[SOS](https://busssola.com/sos/) ·
[Contribuisci](./CONTRIBUTING.md)

</div>

---

> [!IMPORTANT]
> **In caso di pericolo chiama il `112`.** Per violenza e stalking: **`1522`** (gratuito, h24) o la chat anonima su [1522.eu](https://www.1522.eu/).
> Busssola è un progetto indipendente: **non è un sito della Pubblica Amministrazione** e non sostituisce sportelli ufficiali, avvocati, medici o consulenti.

## ✨ In breve

Circolari INPS, provvedimenti dell'Agenzia delle Entrate, scadenze AdER, allerte CERT-AgID: le regole che contano sono sparse su decine di portali e scritte in un linguaggio che spaventa. **Busssola le traduce in percorsi chiari**: cosa serve, quanto costa, quanto tempo ci vuole, cosa succede se sbagli, e il link al portale `.gov.it` giusto.

<table>
<tr>
<td width="33%" valign="top">

#### 🧭 Fonti verificate
Ogni guida, scadenza e notizia cita la fonte primaria (INPS, AdE, AdER, ministeri, CERT-AgID, Polizia Postale) con data di ultima verifica. I testi sono preparati con l'IA, e il sito [lo dichiara](https://busssola.com/metodo-editoriale/#ia).

</td>
<td width="33%" valign="top">

#### 🔒 Privacy per costruzione
Niente account, niente database, niente pubblicità, niente profilazione. Ricerca e calcolatori girano solo nel tuo browser.

</td>
<td width="33%" valign="top">

#### 🤝 Linguaggio umano
Niente hype, niente clickbait, niente paywall. Tono calmo anche sui temi difficili: truffe, sextortion, stalking, cartelle esattoriali.

</td>
</tr>
</table>

## 📚 Cosa trovi dentro

*Dati aggiornati al **23 dicembre 2026** (generati da `npm run update-stats` in `src/data/siteStats.ts`).*

| | Sezione | Percorso | Contenuti |
| :-: | :--- | :--- | :--- |
| 📘 | **Moduli e lezioni** | [`/moduli/`](https://busssola.com/moduli/) · [`/percorsi/`](https://busssola.com/percorsi/) | **49 moduli**, **309 lezioni** in **19 categorie** e **8 percorsi guidati**: SPID, CIE, IT-Wallet, ANPR, NASpI, 730, ISEE, pensioni, partita IVA, Legge 104, sicurezza digitale |
| 🗂️ | **Kit operativi** | [`/modelli/`](https://busssola.com/modelli/) | **15 kit** con documenti da preparare, passaggi e portale ufficiale |
| 📰 | **Novità** | [`/novita/`](https://busssola.com/novita/) · [`/feed.xml`](https://busssola.com/feed.xml) | **40 schede** scritte da fonti istituzionali, con "cosa cambia", "chi riguarda" e "cosa fare" |
| 📅 | **Scadenze** | [`/scadenze/`](https://busssola.com/scadenze/) | **25 scadenze** fiscali, previdenziali e scolastiche con la sezione "cosa succede se non lo fai" |
| 🧮 | **Strumenti** | [`/tool/`](https://busssola.com/tool/) | **5 calcolatori locali**: stipendio netto, tredicesima, trova-bonus ISEE, trova-procedura, consumo elettrico |
| 💡 | **Trucchi civici** | [`/tips/`](https://busssola.com/tips/) | **73 scorciatoie** pratiche per evitare errori comuni |
| ⚖️ | **Confronti e hub** | [`/confronti/`](https://busssola.com/confronti/) · [`/guide/`](https://busssola.com/guide/) | SPID vs CIE vs IT-Wallet, matrice anti-truffa, rateizzazione cartelle, hub Bonus/ISEE/Pensioni 2027, AI, scuole |
| 🆘 | **Centro SOS** | [`/sos/`](https://busssola.com/sos/) | **17 protocolli** per truffe, account rubati, stalking e violenza, con priorità `112` e rete `1522` |
| ✅ | **Checklist** | [`/checklist/`](https://busssola.com/checklist/) | **1.285 voci** da stampare |
| 🏛️ | **Fonti** | [`/fonti/`](https://busssola.com/fonti/) | **577 citazioni** da **130 enti** |

## 🏗️ Come funziona

Busssola è un'applicazione **statica, senza backend, con i contenuti come codice**: tutto il sapere del sito vive in file TypeScript tipizzati, viene validato in fase di build e pubblicato come HTML statico su CDN.

```mermaid
flowchart LR
    A["📝 Contenuti tipizzati<br/>src/data/*.ts"] --> B["✅ Validazione + statistiche<br/>validate:content · update-stats"]
    G["🤖 Bot RSS quotidiano<br/>fetch-news.yml"] -. "candidati in<br/>docs/seo/news-candidates.md" .-> R["👀 Verifica redazionale<br/>su fonti .gov.it"]
    R --> A
    B --> C["📦 Artefatti<br/>search-index.json · feed.xml"]
    B --> E["⚡ Next.js static export<br/>out/"]
    E --> F["🔎 Controlli SEO<br/>validate:seo · rendered-pages"]
    F --> H["🌍 Cloudflare Pages / Netlify"]
    H --> I["💻 Browser dell'utente<br/>ricerca, calcolatori e progressi in locale"]
```

<details>
<summary><strong>📖 L'architettura nel dettaglio</strong></summary>

<br/>

**1. Contenuti come codice (`src/data/`)**
- `officialSources.ts` — registro centrale delle fonti istituzionali, referenziate per ID da guide, kit e notizie.
- `editorial/sourceOfTruth.ts` — registro delle norme con ente, atto, stato giuridico (`enacted`, `proposed`, `expired`, `temporary`) e data di verifica.
- `modules/*.ts` — 49 moduli; ogni lezione ha passaggi, errori comuni, checklist e fonti. Le FAQ ci sono solo quando rispondono a domande vere.
- `news.ts`, `deadlines.ts`, `templates.ts`, `life-hacks.ts`, `sos-cases.ts`, `paths.ts`, `tools/*.ts`.

**2. Build-time (`scripts/`, `src/scripts/`)**
- `validate-content.ts` controlla struttura, slug univoci, `sourceId` validi e lunghezze SEO.
- `update-stats.ts` rigenera `siteStats.ts` e `modules-meta.ts`.
- `build-site-artifacts.ts` produce `public/search-index.json` (517 voci) e `public/feed.xml` (ultime novità).

**3. Generazione statica (`next.config.ts`)**
- `output: "export"`, `trailingSlash: true`, immagini non ottimizzate lato server.
- Dati strutturati Schema.org su ogni pagina: `WebSite`, `Organization`, `Article`, `HowTo`, `FAQPage`, `BreadcrumbList`, `CollectionPage`, `SoftwareApplication`.

**4. Tutto nel browser (`src/lib/`, `src/store/`)**
- Ricerca full-site su `/cerca` con normalizzazione degli accenti, stopword italiane e ranking per tipo di contenuto (testata in `scripts/search.test.ts`).
- Calcolatori che non inviano nulla a nessun server.
- Progressi e tema salvati in `localStorage` tramite Zustand, con export/import JSON.

**5. Novità: automazione + redazione**
- `.github/workflows/fetch-news.yml` raccoglie ogni giorno i candidati RSS in `docs/seo/news-candidates.md`.
- Il bot raccoglie solo candidati: non può pubblicare. Una notizia va online dopo il controllo sulla fonte primaria.

**6. Controlli dopo la build**
- `validate:seo` verifica `<title>`, meta description, `<h1>` unico, canonical, Open Graph e link interni in `out/`, poi confronta le guide italiane e inglesi.
- `validate:rendered-pages` verifica il contenuto delle pagine chiave renderizzate.

</details>

## 🚀 Avvio rapido

Requisiti: **Node.js 20** (vedi `.node-version`).

```bash
git clone https://github.com/ajdohaxhia/busssola.git
```

```bash
cd busssola && npm install
```

```bash
npm run dev
```

Il sito parte su `http://localhost:3000`; `predev` genera in automatico indice di ricerca e feed RSS.

### Comandi utili

| Comando | A cosa serve |
| :--- | :--- |
| `npm run dev` | Genera gli artefatti e avvia il server di sviluppo |
| `npm run validate:content` | Valida moduli, percorsi, kit, notizie e ID delle fonti |
| `npm run typecheck` | Controllo TypeScript in modalità `strict` |
| `npm run lint` | ESLint su tutto il progetto |
| `npm test` | Test del motore di ricerca |
| `npm run build` | Validazione, statistiche, artefatti ed export statico in `out/` |
| `npm run validate:seo` | Controlli SEO sull'HTML esportato |
| `npm run validate:rendered-pages` | Verifica delle pagine renderizzate |
| `npm run fetch-news` | Anteprima dei candidati notizia dai feed RSS |

Verifica completa prima di un rilascio:

```bash
npm run typecheck && npm run lint && npm test && npm run build && npm run validate:seo && npm run validate:rendered-pages
```

## 🗺️ Struttura del repository

```text
.
├── .github/workflows/fetch-news.yml   # raccolta quotidiana dei candidati notizia
├── docs/                              # note SEO e handoff (es. decorazioni stagionali)
├── scripts/                           # validazioni, artefatti, fetch notizie, test
├── src/
│   ├── app/                           # pagine e rotte (App Router)
│   ├── components/                    # layout, UI, SOS, SEO, viste lezione
│   ├── data/
│   │   ├── editorial/                 # registro delle norme verificate
│   │   ├── modules/                   # 49 moduli didattici
│   │   ├── news.ts · deadlines.ts     # novità e scadenze
│   │   ├── officialSources.ts         # registro fonti istituzionali
│   │   └── templates.ts · life-hacks.ts · sos-cases.ts · paths.ts
│   ├── lib/                           # ricerca, SEO, statistiche
│   ├── scripts/update-stats.ts        # rigenera le statistiche
│   ├── store/                         # Zustand (solo localStorage)
│   └── types/                         # tipi condivisi
├── AGENTS.md                          # regole editoriali, SEO e di accessibilità
├── CONTRIBUTING.md                    # come contribuire
├── netlify.toml · wrangler.toml       # deploy statico e header di sicurezza
└── package.json
```

## 🛠️ Stack

| Livello | Tecnologie |
| :--- | :--- |
| Framework | Next.js 15 (App Router, static export) · React 19 |
| Linguaggio | TypeScript `strict` · Zod · React Hook Form |
| Stile e UI | Tailwind CSS v4 · lucide-react · Radix Slot · Framer Motion · Sonner |
| Stato e grafici | Zustand (`localStorage`) · Recharts · React Markdown |
| Qualità | ESLint 9 · `tsx` · `node --test` · jsdom |
| Hosting | Cloudflare Pages · Netlify (CSP, HSTS, `Permissions-Policy`) |

## ♿ Accessibilità e privacy

- **Obiettivo WCAG 2.2 livello AA**: landmark semantici, link "salta al contenuto", navigazione completa da tastiera con focus visibile, contrasto minimo 4.5:1, rispetto di `prefers-reduced-motion`.
- **Nessuna statistica e nessuna pubblicità**: i calcoli restano nel browser e la CSP limita script e connessioni a `'self'`. L'unico cookie è `cf_clearance`, quello di sicurezza di Cloudflare ([informativa](https://busssola.com/privacy/)).
- Segnalazioni di accessibilità: [`info@adelajdo.com`](mailto:info@adelajdo.com).

## 🤝 Contribuire

Sono benvenute nuove guide, correzioni di link `.gov.it` non più validi, scadenze aggiornate, trucchi civici e miglioramenti di accessibilità.
Prima di iniziare leggi [`CONTRIBUTING.md`](./CONTRIBUTING.md) e [`AGENTS.md`](./AGENTS.md): ogni contenuto deve citare una **fonte primaria** e seguire la struttura editoriale (risposta rapida, passi, "cosa succede se…", FAQ, fonti).

> [!TIP]
> Il nome del progetto è **Busssola**, con tre "s" (il dominio con due non era disponibile). Nei testi la parola comune resta *bussola*, usata in modo naturale.

## 👤 Chi lo fa

Busssola è creato e curato da **Adelajdo Haxhiaj** (Milano) — [profilo](https://busssola.com/adelajdo-haxhiaj/) · [`info@adelajdo.com`](mailto:info@adelajdo.com).
Nessuno sponsor, nessuna affiliazione commerciale o politica. Standard editoriali pubblici su [`/metodo-editoriale/`](https://busssola.com/metodo-editoriale/) e [`/trasparenza/`](https://busssola.com/trasparenza/).

## 📄 Licenza e avvertenze

Codice rilasciato con **[licenza MIT](./LICENSE)**. I testi seguono i **[termini d'uso](https://busssola.com/termini/)**: si possono usare citando Busssola.com, non per scopi commerciali. © 2026 Adelajdo Haxhiaj / Busssola.

I contenuti hanno scopo esclusivamente informativo e divulgativo: non costituiscono consulenza legale, fiscale, finanziaria (ai sensi del TUF), medica o psicologica. Busssola **non è affiliato** a Governo, Pubblica Amministrazione, INPS, Agenzia delle Entrate o forze dell'ordine; solo i portali istituzionali hanno valore legale.

<div align="center">

<br/>

**Fatto in Italia, per chi deve orientarsi in Italia.** 🧭

</div>
