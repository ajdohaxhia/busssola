# Changelog

## [Domande frequenti vere] - 2026-12-23
### Added
- Domande frequenti in 34 guide che ne erano rimaste senza, in italiano e in inglese: 116 domande prese da ricerche reali e da FAQ ufficiali, con le risposte controllate sulla fonte il 23 dicembre.

### Changed
- Nelle stesse guide molte fonti generiche sono diventate il link alla pagina precisa da cui viene il dato.

### Fixed
- Frodi in banca: la denuncia non è obbligatoria per avere il rimborso. Un bonifico istantaneo non si può revocare: si può solo chiedere il richiamo.
- Autocertificazione: dal 2020 devono accettarla anche i privati, come le banche.
- pagoPA: per pagare senza QR code servono il Codice Avviso e il Codice Fiscale dell'Ente Creditore, non lo IUV.
- ISEE con errori: si corregge con una nuova DSU, con il modulo integrativo o con la rettifica del CAF, secondo dove sta l'errore.
- ADI: spetta anche alle famiglie con una persona di almeno 60 anni o in condizione di svantaggio seguita dai servizi. SFL: 12 mesi, prorogabili di altri 12 per chi sta ancora seguendo un corso.
- PayPal: 180 giorni per contestare se l'oggetto non arriva, 30 dalla consegna se è diverso dalla descrizione.
- Iscrizione al Servizio sanitario per stranieri: basta la ricevuta del permesso di soggiorno, e la residenza si autocertifica.
- Fascicolo sanitario: in un'emergenza grave i medici possono aprirlo anche senza consenso.
- Rimborsi fiscali: il conto deve essere intestato a chi riceve il rimborso.
- Residenza senza una casa: non si chiede dal portale ANPR. Tolto dai contatti il Garante dei detenuti, che non se ne occupa.
- Denuncia online: la pre-denuncia della Polizia per ora è in prova solo in alcuni uffici del Lazio. In tutta Italia si può segnalare online uno smarrimento alla Polizia, oppure iniziare online dai Carabinieri la denuncia di un furto o di uno smarrimento, da confermare di persona entro 2 giorni. La scheda sulla CIE rubata o smarrita ora indica tutti e due i servizi.
- Notizia sui rimborsi IRPEF: senza IBAN arriva un assegno di Poste Italiane, non un vaglia della Banca d'Italia. In cima c'è la nota di correzione.
- Stesse correzioni nelle altre pagine che dicevano il contrario: SOS sui codici dati al telefono, trucco e guide sugli avvisi pagoPA, guida sulle truffe nei marketplace, nota inglese sui certificati anagrafici.

## [Aggiornamento del 23 dicembre] - 2026-12-23
### Added
- Cinque notizie in italiano e in inglese, con fonti ufficiali: esenzione dal bollo auto 2027 fino a 80 kW; falso rimborso INPS via email; età minima di 15 anni per i social, norma non ancora operativa; carta d'identità cartacea; tasso degli interessi legali dal 2027.
- Cinque scadenze: bollo auto di dicembre, Bonus mamme e Prestazione Universale (31 dicembre), pensioni di gennaio (4 gennaio), carta d'identità cartacea (31 gennaio).
- Avviso sull'uso dell'IA all'inizio di guide, notizie, kit e trucchi, come chiede l'articolo 50 del regolamento UE 2024/1689. La spiegazione è in `/metodo-editoriale/#ia`.
- Sotto il cortometraggio nella home: storia e personaggi di fantasia, immagini, video e voci creati con l'IA generativa.
- Titoli e descrizioni per Google scritti a mano in `src/data/seo/snippets.ts`. `validate:seo` blocca quelli tagliati o doppi e i link interni con parametri.

### Changed
- Privacy, termini d'uso, accessibilità, trasparenza, metodo editoriale e contatti riscritti in italiano e in inglese: dichiarano il cookie di sicurezza di Cloudflare, il servizio di posta, YouTube e il responsabile del sito.
- Riscritte le 11 guide più cercate, con fonti ufficiali e domande vere.
- Pagine più leggere: il JavaScript scende di circa due terzi, nelle guide di quasi quattro quinti.
- Nelle guide le fonti hanno il titolo del documento, non solo il nome dell'ente. Le date sono scritte per esteso.
- Sitemap: solo date di revisione vere, senza `priority` e `changefreq`.
- Il bot delle notizie raccoglie solo candidati: tolti i comandi che pubblicavano da soli.

### Removed
- 786 FAQ italiane nate da uno schema fisso, e quelle inglesi corrispondenti. `validate:content` ora le blocca.
- Elenchi di parole chiave e date di pubblicazione inventate nei dati strutturati, link vuoti al glossario.

### Fixed
- Garanzia legale: 12 mesi in più dopo la riparazione e diritto alla riparazione, in vigore dal 2026.
- DID: si fa sul portale delle politiche attive del Ministero del Lavoro, non sul SIISL. La domanda di NASpI vale già come DID.
- Indennità di accompagnamento: 551,53 euro al mese nel 2026, non 531,76. Prestazione Universale: tolta la card sanitaria da 300 euro, che non è una misura in vigore.
- Garanzia Giovani: il programma italiano è concluso, resta la garanzia europea.
- CIE: 16,79 euro più i diritti del Comune, non 22,21.
- Cortei senza preavviso: sanzione amministrativa da 1.000 a 10.000 euro, non più reato.
- Pagina non trovata: il cambio lingua porta alla home e non dà più errori nel browser.
- pagoPA: il codice di 18 cifre è il codice avviso, non lo IUV. INPS: percorso giusto per lo stato delle domande. CSM: di solito non serve l'impegnativa.

## [Correzioni ai testi] - 2026-12-17
### Fixed
- Invalidità civile: Napoli e Bari non sono tra le province già passate alla riforma. La notizia diceva il contrario: corretta in italiano e in inglese, con una nota di correzione.
- Invalidità civile, guida per caregiver: aggiunti il termine del 31 dicembre 2026, la nuova procedura dal 2027 e la regola per chi ha almeno 70 anni. La stessa regola è ora in guide, kit, scadenza e notizia.
- Canone RAI: la dichiarazione per gli over 75 non va ripetuta ogni anno, quella di chi non ha la TV sì. Corretti termini, requisiti e modalità di invio.
- Patto digitale di famiglia: tolto il 1522, numero antiviolenza, come contatto per i litigi sull'uso del telefono.
- Partita IVA online: il servizio è attivo dal 2 dicembre 2026, non dal 13 novembre, e serve solo per l'apertura.

## [Aggiornamento del 17 dicembre] - 2026-12-17
### Added
- Cinque notizie in italiano e in inglese, con fonti ufficiali: falsa convocazione di Polizia Postale ed Europol; contributi volontari per il congedo da malattie gravi (Circolare INPS 121); contributi figurativi per maternità fuori dal lavoro (Circolare INPS 120); assegno ordinario di invalidità e stipendio (Messaggio INPS 4111); borse INPS per ITS Academy.
- Scadenza del 24 febbraio 2027 per le borse ITS Academy e domanda frequente sulle iscrizioni a scuola 2027/2028.

### Changed
- MintsLoader via PEC: aggiunta l'ondata del 14 dicembre nella notizia esistente.
- Home: avvisi di sicurezza e riquadro di dicembre aggiornati al 17 dicembre, con lo sciopero della scuola del 18.

### Fixed
- Iscrizioni a scuola 2027/2028: tolta la data del 10 febbraio 2027, senza fonte ufficiale. Il Ministero non ha ancora pubblicato le date.
- Manovra 2027: le misure sono proposte, non legge. Corretti Bonus mamme, esoneri per le assunzioni, scaglione IRPEF (solo 2027) e soglia dei forfettari (non per l'IVA) con il dossier della Camera.

## [Versione inglese completa] - 2026-12-13
### Added
- `/en/news/`: tradotte anche le 73 notizie superate, 125 su 125. Dove scadenze o prezzi sono passati compare una nota.
- 20 pagine inglesi per categoria (`/en/guides/category/…`), con enti, documenti, guide, kit, trucchi e domande frequenti.
- `/en/comparisons/`: aggiunto il confronto tra fondo pensione ed ETF.

### Changed
- Tolti dalle pagine inglesi gli avvisi "solo in italiano" e i link all'archivio italiano.

### Fixed
- Notizia sul secondo acconto: codice tributo forfettari 1791, non 1795.
- Notizia sulla Rottamazione-quater: tolleranza fino al 7 dicembre 2026 anche nel riepilogo.
- Sciopero di ottobre: la data è venerdì 30 ottobre 2026, non il 31, e le sigle sono quelle dell'avviso del Ministero.
- Codice della strada: la riforma ha solo l'approvazione preliminare del 13 ottobre 2026; tolti importi e misure senza conferma.
- Rata del 30 novembre della Rottamazione-quater: 14ª per i piani originari, 6ª per i riammessi.
- Somma non imponibile INPS: la DIS-COLL è esclusa (Messaggio 3649/2026), in due notizie e in una lezione.

## [Versione inglese: guide ferme e notizie] - 2026-12-13
### Added
- `/en/news/`: 52 notizie ancora valide tradotte, con feed RSS, ricerca, sitemap e prime 3 in home. Le 73 superate restano nell’archivio italiano.
- In inglese anche le ultime 6 lezioni, il modello `cedolare-secca` e 2 trucchi: ora sono 328 lezioni, 53 kit e 109 trucchi.

### Fixed
- Fonti non più raggiungibili sostituite: cedolare secca, affitto studenti, garanzia, recesso, bollo auto, Difensore civico digitale, account condivisi con un ex.
- Novità: sul telefono l’elenco non esce più dallo schermo.
- Recesso: 30 giorni per i contratti porta a porta non richiesti. Ricevute del bollo auto: da conservare 3 anni, non 5.

## [Versione inglese] - 2026-12-13
### Added
- Busssola in inglese sotto `/en/`: 51 moduli, 322 lezioni, 52 kit, 107 trucchi, strumenti, scadenze e guide fiscali, con selettore IT/EN, `hreflang`, sitemap e ricerca dedicata. Gli URL italiani non cambiano.

### Fixed
- Sicurezza: trucco, kit e notizia sul 1522 non consigliano più la navigazione privata su un dispositivo controllato né YouPol al posto del 112.
- Modello IT-Wallet: serve la CIE e un telefono con NFC. Lezione sull'invalidità civile aggiornata alla nuova procedura. Trucco e notizia IMU: sanzione del 25%.

## [Seconda verifica delle correzioni] - 2026-12-13
### Fixed
- Permesso di soggiorno: rinnovo almeno 90 giorni prima della scadenza, non 60 (art. 5 c. 4 D.Lgs. 286/1998, D.Lgs. 83/2026).
- Ricongiungimento familiare: servono 2 anni di soggiorno legale di chi fa domanda, con eccezioni (art. 28 c. 1-bis).
- Riscaldamento: limite di legge 20°C + 2°C, non 19°C (D.P.R. 74/2013, art. 3).
- NASpI dopo dimissioni: i contributi non devono essere per forza con lo stesso datore; aggiunte le eccezioni.
- Rateizzazione AdER documentata: modelli RDF e RDG anche fino a 120.000 euro.
- Carta «Dedicata a te» 2026: solo alimentari anche in notizia, scadenza e kit.
- Passaporto, SPID, PUK della CIE, TFR e disconoscimento bancario: rimossi i residui delle vecchie regole.

## [Correzioni dei dati — Priorità 5: link] - 2026-12-13
### Fixed
- **Link IRPEF**: `/portale/come-si-paga-l-irpef6` sostituito con la pagina aggiornata `/portale/come-si-paga-l-irpef` in notizie, fonti ufficiali e `sourceOfTruth`.
- **Titoli**: la fonte del secondo acconto non parla più di «rateizzazione», perché l’acconto di novembre si paga in unica soluzione.
- **Denunce online**: `denunceviaweb.poliziadistato.it` sostituito da `denunceonline.poliziadistato.it`.
- **Passaporto**: agenda su `passaportonline.poliziadistato.it` senza www.
- **Guide su minori ed emergenze**: aggiornati i link morti di Commissariato di P.S., Garante privacy, Save the Children, MIM e AGCOM.
- **Controllo link**: nuovo comando `npm run check:links` e script `scripts/check_external_links.py`.

### Known issues
- Restano 96 link con errore 404 e 11 irraggiungibili, elencati nel registro di lavoro escluso dal repository.

## [Correzioni dei dati — Priorità 4: lezioni e trucchi] - 2026-12-13
### Fixed
- **TFR**: la scelta tra azienda e fondo pensione passa da 6 mesi a 60 giorni dall’assunzione per i contratti stipulati dal 1° luglio 2026.
- **Centri per l’impiego**: MyANPAL sostituito da SIISL (`siisl.lavoro.gov.it`) in modulo 10 e modulo 22.
- **NASpI**: aggiunto il requisito delle 13 settimane dopo dimissioni seguite da licenziamento (L. 207/2024, Circolare INPS 98/2025).
- **ADI e SFL**: soglia ADI da 9.360€ a 10.140€; SFL da 350€ a 500€ al mese con ISEE fino a 10.140€.
- **SPID**: chiarito che molti gestori hanno un canone dal secondo anno (PosteID 6€, Aruba 4,90€ + IVA); restano gratuiti LepidaID e SielteID.
- **PUK CIE**: recupero solo con app CieID e smartphone NFC, notifica dopo 48 ore, ristampa in Comune senza contatti.
- **IT-Wallet**: per aggiungere i documenti servono CIE e NFC anche entrando con SPID.
- **Passaporto**: contributo da 42,50€ a 42,70€ con pagoPA; agenda su `passaportonline.poliziadistato.it` senza www.
- **Riscaldamento Zona D**: dal 1° novembre al 15 aprile, 12 ore al giorno (non più 8 novembre – 7 aprile, 11 ore), salvo ordinanza comunale; aggiornati modulo 13, trucco e notizia.
- **Disconoscimento operazioni**: termine da 60 giorni a 13 mesi; rimborso entro il giorno lavorativo successivo.
- **Concordato Preventivo Biennale**: chiarito che i forfettari non possono aderire.
- **Fondi pensione**: deducibilità da 5.164,57€ a 5.300€ nello schema confronti.
- **Immigrazione**: aggiunti il termine anticipato per il rinnovo del permesso e i 2 anni di rapporto stabile per coniuge e figli maggiorenni nel ricongiungimento.
- **Numero 199 284 284**: rimosso da `AGENTS.md` e da `/scuole/genitori`, perché l’attività non è confermata; resta il Telefono Amico 02 2327 2327.

## [Correzioni dei dati — Priorità 3: scadenze 2027] - 2026-12-13
### Fixed
- **Pensioni 2027**: 67 anni e 1 mese; anticipata 42 anni e 11 mesi per gli uomini, 41 e 11 per le donne; Quota 103 e Opzione Donna non prorogate; APE sociale solo fino al 31 dicembre 2026.
- **Ristrutturazioni 2027**: detrazione al 36% prima casa e 30% altri immobili, tetto 96.000€. Il 50/36 è solo una proposta della manovra, non legge.
- **Bonus 2027**: asilo nido 3.600€ senza requisito del fratello; Assegno unico 58,30€ (203,80€ per figli con disabilità); bonus bollette con ISEE 9.796€; Carta «Dedicata a te» solo alimentari.
- **ISEE 2027**: nuove soglie per ISEE ordinario (91.500€), università (120.000€) e prestazioni per minori (+2.500€).
- **Rateizzazione cartelle**: fino a 120.000€ a semplice richiesta 84 rate nel 2025-2026, 96 nel 2027-2028, 108 dal 2029; oltre 120.000€ serve la documentazione.
- **Rottamazione**: corretta la scadenza della sesta rata dal 9 al 7 dicembre 2026.

## [Correzioni dei dati — Priorità 2: stipendio e bonus] - 2026-12-13
### Fixed
- **Calcolatore stipendio**: nuova formula 2026 in `src/lib/calcolo-stipendio.ts` con aliquote 33%, detrazione, cuneo fiscale, somma esente e trattamento integrativo; 13 test automatici, compresi i 6 casi della tabella 3.1 dell’handoff.
- **Tredicesima**: tassazione al 33%, non più al 35%.
- **Bonus Natale**: concluso, rimosso da scadenze, template, trucchi, notizie e fonti.
- **Passaporto e NASpI**: importi e durata aggiornati nelle procedure.

## [Correzioni dei dati — Priorità 1: secondo acconto] - 2026-12-13
### Fixed
- **Secondo acconto 2026 non rinviabile a gennaio**: il rinvio al 16 gennaio e la rateizzazione in 5 rate hanno valso solo per il 2023 (D.L. 145/2023) e il 2024 (D.L. 155/2024). La scadenza era il 30 novembre 2026, in unica soluzione. Corretti notizie, scadenzario, FAQ di `/scadenze/`, guida `/guide/f24-acconti/`, scheda `/guide/`, lezione del modulo 25, trucco, `sourceOfTruth`, `officialSources` e keyword map.
- **Sanzioni**: 25% ordinaria (12,5% entro 90 giorni), ravvedimento 0,0833% al giorno fino al 14 dicembre 2026, 1,25% dal 15 al 30 dicembre, 1,39% dal 31 dicembre al 28 febbraio 2027, interessi legali all'1,6% annuo. Sostituiscono il 30%, lo 0,1%, l'1,5%, l'1,67% e il 4% annuo.
- Nuova notizia di rettifica con le scuse e le istruzioni per il ravvedimento.

## [Aggiornamento routine 12 Dicembre 2026 + solo film completo] - 2026-12-12
### Added
- Novità: falsa PEC BancoPosta «bonifico in attesa di conferma» (CERT-AgID, 9 dicembre).
- Novità: falsi premi e calendari dell'Avvento, finte sanzioni tributarie in ZIP (sintesi CERT-AgID 5 – 11 dicembre).
- Fonti `certAgidSintesiDic511` e `certAgidPecBancoPosta2026`.

### Changed
- Home: nuova locandina «Film completo» al posto di quella del trailer; rimosso ogni link al trailer, resta solo il film (`zzhBDNrwxpM`). `FilmTrailer` rinominato `FilmPlayer`.
- Card «Dicembre in una bussola»: tolte le scadenze passate, aggiunte Carta «Dedicata a te» e Assegno unico.
- Data redazionale portata al 12 dicembre 2026.

## [Aggiornamento routine 10 Dicembre 2026 + cortometraggio completo] - 2026-12-10
### Added
- Novità: Carta «Dedicata a te» (primo acquisto entro il 16 dicembre), date ADI e Assegno unico di dicembre (INPS, 3 dicembre 2026).

### Changed
- Home: il player mostra ora il cortometraggio completo IL POSTO VUOTO (`zzhBDNrwxpM`, 12:28), uscito il 10 dicembre. Il pulsante della premiere diventa «Guarda il cortometraggio»; il trailer resta come link.
- JSON-LD e sitemap video descrivono il film completo, con il trailer 2 come `trailer`.
- Data redazionale portata al 10 dicembre 2026.

## [Aggiornamento routine 6 Dicembre 2026 + Trailer 2] - 2026-12-06
### Added
- Novità: false multe a nome di pagoPA e SEND e finte app della banca via SMS (sintesi CERT-AgID 28 novembre – 4 dicembre).
- Novità: falso badge blu di Meta e finte violazioni di copyright per rubare pagine Facebook e Instagram.
- Fonte ufficiale `certAgidSintesiNov28Dic4`.

### Changed
- Trailer in home sostituito con **IL POSTO VUOTO | Trailer 2** (`xHB74G65ZaQ`, 1:09, caricato il 3 dicembre 2026): player, JSON-LD e sitemap video aggiornati.
- Scheda del film: indicata la durata del cortometraggio (10 minuti e 55 secondi, `duration` PT10M55S nel `Movie`) e che è un progetto no profit.
- Pulsante «Premiere su YouTube» in home verso la premiere del cortometraggio (`-lAiVWQUvL8`, 10 dicembre 2026) e `WatchAction` nel JSON-LD del film.
- Data redazionale portata al 6 dicembre 2026.

## [Controllo qualità: moduli, lezioni, docenti e genitori] - 2026-12-06
### Added
- **Audit di completezza** `npm run audit:quality` (`scripts/audit-quality.ts`): controlla per tutte le 328 lezioni passi, errori comuni, FAQ, checklist, fonti, link interni, enti di riferimento e materiali per docenti e genitori.
- **Piani di lezione completi per docenti** (`/scuole/piani/{slug}/`, 10 piani): obiettivi, competenze (educazione civica L. 92/2019 e DigComp 2.2), materiali, fasi con i tempi, attività, domande, verifica, inclusione BES/DSA, cosa fare se uno studente si confida, messaggio per le famiglie e lezioni collegate. Dati strutturati `LearningResource`, stampabili.
- **Guida per genitori** (`/scuole/genitori/`): priorità, impostazioni, frasi per il dialogo e segnali di allarme per 6–10, 11–13 e 14–17 anni; «Se succede» per cyberbullismo, ricatti, adescamento e spese impreviste; pratiche scolastiche e contatti utili. FAQPage e breadcrumb.
- Nella pagina lezione compaiono finalmente sezioni già presenti nei dati ma mai mostrate: **In breve** (sintesi, quando, dove, tempi, costi, ente), **Cosa ti serve**, **Segnali da riconoscere**, **Prove da conservare** e **A chi chiedere aiuto** (`src/components/lessons/LessonSections.tsx`).
- `src/data/modules/lessonCompletions.ts`: FAQ per 245 lezioni (costruite dai campi verificati di ciascuna lezione), errori comuni scritti dalla redazione per 57 lezioni, checklist per 47 lezioni e passi per «Tipi di ISEE». Si applicano solo dove la lezione è ancora incompleta.

### Fixed
- Ente di riferimento sbagliato in 28 lezioni (AgID usato come segnaposto per sextortion, sanità, università, anziani…): compariva anche nel titolo Google, es. «Scelta e revoca medico (AgID)». ANPAL (soppressa) sostituita con Ministero del Lavoro.
- Link rotto `/novita/carta-dedicata-a-te-novembre-2026` in `/bonus-2027` e nel tool Trova bonus.
- Hub `/scuole`: le schede ora aprono il piano completo; «Scheda genitori» porta alla nuova guida.

## [Aggiornamento routine 4 Dicembre 2026] - 2026-12-04
### Added
- Novità: false PEC a nome della Procura di Roma e della Polizia Postale rivolte a hotel e agenzie immobiliari (CERT-AgID, 3 dicembre).
- Novità: partita IVA online per artisti e professionisti, nuovo servizio dell'Agenzia delle Entrate (provvedimento del 5 novembre 2026).
- Fonti ufficiali `certAgidPecProcuraRoma2026` e `adeApPartitaIvaOnline2026`.

### Changed
- Trailer in home sostituito con il **Trailer Ufficiale** di IL POSTO VUOTO (`TCttRAjvgtY`, caricato il 1° dicembre 2026): player, link YouTube, JSON-LD `VideoObject` e sitemap video aggiornati.
- Data redazionale portata al 4 dicembre 2026.

## [Aggiornamento routine 2 Dicembre 2026 + trailer IL POSTO VUOTO] - 2026-12-02
### Added
- **Trailer di «IL POSTO VUOTO»** in home, subito dopo l'hero: cortometraggio di Adelajdo Haxhiaj sul femminicidio, dal 10 dicembre 2026. Facciata click-to-load (`src/components/home/FilmTrailer.tsx`) con locandina locale in `public/film/`: il player `youtube-nocookie.com` si carica solo al play, quindi nessuna richiesta né cookie YouTube all'apertura della pagina. Box con 112 e 1522, link alla pagina del film e alle guide su stalking e violenza. Dati in `src/data/film.ts`.
- **SEO del trailer**: JSON-LD `VideoObject` (con `Movie` collegato, regia/produzione/musiche riferite alla persona del creatore) e voce video + immagine nella sitemap della home.
- Novità: tregua fiscale di dicembre (stop ad avvisi bonari e lettere di compliance, art. 10 D.Lgs. 1/2024) e falsi SMS «Nexi» negli acquisti di Natale.
- Scadenza: tolleranza rottamazione-quater al 7 dicembre; fonti Normattiva D.Lgs. 1/2024 e circolari AdE 2024.

### Changed
- CSP (`public/_headers`, `netlify.toml`): aggiunto `frame-src https://www.youtube-nocookie.com` per il player del trailer.
- Data redazionale portata al 2 dicembre 2026.

## [SEO: URL parlanti per le lezioni e titoli SERP - 30 Novembre 2026] - 2026-11-30
### Changed
- **URL parlanti per tutte le 328 lezioni**: da `/moduli/{modulo}/lezione/{n}/` a `/moduli/{modulo}/{slug}/` (es. `/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/`), conformi al pattern `/{categoria}/{slug-argomento}/` di `AGENTS.md`. Helper unico in `src/lib/lessonPath.ts` usato da sitemap, indice di ricerca, dati strutturati, hub di categoria, mappa del sito, schede modulo e lettore lezioni.
- **Redirect 301** dai vecchi URL numerici: `public/_redirects` (656 regole, con e senza slash finale) generato a ogni build da `scripts/build-site-artifacts.ts`; i vecchi indirizzi restano come pagine-ponte `noindex` con canonical e meta refresh verso il nuovo URL.
- **Titoli SERP delle lezioni**: formato «domanda + (ente) + guida passo passo | Busssola» (es. «Come fare domanda NASpI (INPS): guida passo passo | Busssola») tramite `lessonSeoTitle()`; prima le lezioni perdevano il brand nel `<title>`.

### Fixed
- Link alle lezioni nella scheda modulo che, con filtri o lezioni non pubblicate, puntavano all'indice sbagliato.
- Selettore CSS `.print\\:hidden` con doppio escape che non veniva mai applicato.

## [Routine Update & Decorazioni Natalizie - 30 Novembre 2026] - 2026-11-30
### Added
- **3 Notizie Civiche Verificate (30 novembre 2026)**:
  - *Calendario civico di dicembre 2026*: riepilogo unico delle date ufficiali del mese (pensioni e tredicesima 1° dicembre, tolleranza Rottamazione-quater al 7, domande Rottamazione enti locali e ADI al 15, saldo IMU al 16, ricarica ADI al 23, acconto IVA slittato a lunedì 28 dicembre, scadenza ISEE al 31).
  - *Somma non imponibile su NASpI, DIS-COLL, CIG e disoccupazione agricola (INPS Messaggio n. 3649/2026)*: soglie sul reddito complessivo 2026, pagamento rinviato a dicembre e servizio online di rinuncia (termine da verificare nel servizio INPS).
  - *Obbligo vacancy SIISL per gli incentivi alle assunzioni dal 1° dicembre 2026 (INPS Messaggio n. 3661/2026)*: ID vacancy da riportare in UniEmens; facoltativo per le assunzioni fino al 30 novembre.
- **Nuova lezione nel Modulo 10 (Lavoro e disoccupazione)**: «Somma non imponibile su NASpI e CIG: quando conviene rinunciare».
- **Scadenzario `deadlines.ts`**: aggiunte l'obbligo SIISL (1° dicembre 2026) e l'acconto IVA (28 dicembre 2026).
- **Fonte primaria** `inpsMessaggio3661Siisl2026` in `officialSources.ts`.
- **Decorazioni natalizie stagionali (`src/components/ui/Festive.tsx`)**: ghirlanda di lucine sotto l'header, cappellino sul logo, nevicata leggera, auguri e interruttore nel footer, card «Dicembre in una bussola» in home. Attive dal 25 novembre al 7 gennaio, decorative (`aria-hidden`), disattivate con `prefers-reduced-motion` e spegnibili dall'utente. Istruzioni di rimozione in `docs/handoff-decorazioni-natalizie.md`.

### Changed
- Aggiornati `EDITORIAL_DATE`, `update-stats.ts`, `modules-meta.ts` (Modulo 10: 16 lezioni) e la data redazionale di `/novita/` al 30 novembre 2026.

## [Routine Update & SEO Reinforcement - 29 Novembre 2026] - 2026-11-29
### Added
- **4 Notizie Civiche Istituzionali Verificate (28-29 novembre 2026)**:
  - *INPS dicembre 2026 (Messaggio n. 3923/2026 e Messaggio n. 214/2026)*: pagamento pensioni e tredicesima dal 1° dicembre con lavorazioni completate di quattordicesima e importo aggiuntivo di 154,94 euro; calendario anticipato Assegno di Inclusione (15 dicembre nuove domande/arretrati, 23 dicembre rinnovi natalizi).
  - *Scadenze fiscali tra 30 novembre e 15 dicembre 2026 (AdER Comunicati 26/11 e 15/10, FiscoOggi)*: riepilogo su secondo acconto F24 / rate rottamazioni al 30 novembre (tolleranza al 7 dicembre per Quater e riammessi) e finestra domande fino al 15 dicembre per la Rottamazione-quinquies degli enti territoriali (IMU, TARI, multe, bollo 2000–2023).
  - *ARERA bonus sociale teleriscaldamento (Delibera 385/2026/R/tlr) e Servizio a Tutele Graduali*: estensione dello sconto automatico (circa 15%) con DSU/ISEE alle utenze di teleriscaldamento e comunicazioni di dicembre 2026 ai clienti elettrici non vulnerabili verso la chiusura STG del 31 marzo 2027.
  - *Modello 730 Precompilato 2027 (FiscoOggi 26/11/2026)*: integrazione dei flussi dagli enti locali su rette di mensa scolastica e servizio scuolabus.
- **Arricchimento hub di categoria (`CATEGORY_SEO_PROFILES`)**: tutte le 20 pagine `/moduli/categoria/[slug]/` ora includono guida introduttiva, enti ufficiali di riferimento, checklist documenti, collegamenti diretti alle schede operative, kit e trucchi correlati, FAQ visibili e markup Schema.org `CollectionPage` + `FAQPage` + `BreadcrumbList`.

### Fixed & Changed
- **Eliminazione SSR bailout (`BAILOUT_TO_CLIENT_SIDE_RENDERING`) su `/moduli/`, `/tips/` e `/cerca/`**: rimosso `useSearchParams()` bloccante al render statico e i wrapper `<Suspense>` che impedivano il rendering completo in HTML statico (in particolare su `/tips/` e `/moduli/`), esponendo direttamente nel DOM iniziale l'intero catalogo per crawler e utenti.
- **Correzione Sitemap XML e Dati Strutturati (`sitemap.ts`, `seo.ts`)**: rimosso `/profilo/` (`noindex`) da `sitemap.xml`, differenziate le priorità verso gli hub e landing ad alta domanda (`/bonus-2027/`, `/isee-2027/`, `/pensioni-2027/`, `/guide/*`, `/tool/*`, `/confronti/*`) e corretto il bug Schema.org `MonetaryAmount.value = "unknown"` in `howToStructuredData`.
- **Ottimizzazione `<title>`, meta description, link interni e qualità editoriale**:
  - Uniformato il template `%s | Busssola` nei layout di sezione, accorciati i titoli oltre soglia SERP e arricchiti quelli troppo brevi con parole chiave d'intento (`SPID`, `CIE`, `ANPR`, `INPS`, `AdER`).
  - Rafforzato il linking interno dalla Home (`/`) e dal Footer verso `calcolo-tredicesima`, `isee-2027`, `bonus-2027`, `pensioni-2027`, `guide/rateizzazione-cartelle`, `guide/f24-acconti`, `confronti/*` e `ai`.
  - Rimossi i 6 stub RSS grezzi del 28 novembre in `src/data/news.ts` (inclusi link `news.google.com/rss/articles/...` e fonti fuori ambito) e riconvertito `.github/workflows/fetch-news.yml` / `scripts/fetch-news.ts --stage` allo staging redazionale in `docs/seo/news-candidates.md` invece dell'auto-pubblicazione diretta su `news.ts`.
  - Estese le schede sintetiche nei moduli `modulo-10` e `modulo-24`, aggiornati `deadlines.ts`, `modulo-27`, `modulo-28`, `SecurityAlertBanner`, `sourceOfTruth.ts`, `stats.ts` e `validate-seo.ts` al 29 novembre 2026.

## [Routine Update - Aggiornamento 27 Novembre 2026, Sicurezza CIE/ClickFix & Risorse 1522] - 2026-11-27
### Added
- **5 Notizie Civiche Verificate (25-27 novembre 2026)**:
  - *Allerta phishing CIE e falsi rimborsi IRPEF*: doppi avvisi dell'Agenzia delle Entrate (26 e 27 novembre 2026) e analisi CERT-AgID su pagine clone per il login CIE di livello 2 gestite via Telegram e sms/email con furto dati carta e CVV.
  - *Bollettino CERT-AgID 21-27 novembre 2026*: 129 campagne malevole analizzate, attacchi con tecnica «ClickFix» su falsi CAPTCHA Cloudflare (trojan RAT Olympic 0.1.0) e phishing contro portali InfoCamere.
  - *Rottamazioni al 30 novembre 2026*: riepilogo FiscoOggi/AdER per 3ª rata Rottamazione-quinquies, 14ª rata Rottamazione-quater e 6ª rata riammessi (L. 15/2025), con distinzione sui 5 giorni di tolleranza (fino al 7 dicembre per Quater/riammessi).
  - *Messaggi INPS di fine novembre*: Messaggio n. 3801/2026 (estensione delle notifiche digitali SEND agli indebiti pensionistici, Assegno Sociale e Invalidità Civile) e Messaggio n. 3900/2026 (ricongiunzione Gestione Separata e Casse ADEPP).
  - *Rete 1522 e sostegno antiviolenza*: guida completa a telefono e chat anonima h24 (`1522.eu`), mappatura Centri Antiviolenza e Case Rifugio, opuscolo Polizia di Stato 2026 «...questo NON è AMORE», app YouPol, Protocollo DPO-ABI contro la violenza economica, Reddito e Microcredito di Libertà, congedo retribuito 90 giorni e gratuito patrocinio senza limiti di reddito.
- **Nuove risorse dedicate a 1522 e tutela vittime**:
  - Nuovo *Kit operativo* `/modelli/tutela-violenza-1522-reddito-liberta` (`templates.ts`), nuova scheda didattica nel *Modulo 6 (Cyberstalking e doxxing)*, nuovo trucco civico sulla chat anonima h24 `1522.eu`, e blocco dedicato *Rete Nazionale 1522* in `/sos` e nel modale rapido `SOSButton`.
- **Nuova lezione e guida su phishing CIE & ClickFix**: aggiunta nel *Modulo 3 (Truffe e phishing)* e nei trucchi civici `life-hacks.ts`.

### Changed
- **Aggiornamento «Allerta truffe» (`SecurityAlertBanner` e Matrice `/confronti/truffe-come-riconoscerle/`)**: aggiornato il banner di sicurezza su Home e Centro SOS alle campagne del 27 novembre 2026 (CIE livello 2, ClickFix/Olympic RAT, InfoCamere, falsi rimborsi IRPEF e false PEC IRAP) e aggiunti i due nuovi canali alla matrice anti-frode con relative FAQ.
- **Pulizia bozze auto-importate e verifica URL**: rimossi i 9 stub RSS grezzi del 25-27 novembre in `src/data/news.ts` e sostituiti diversi link ufficiali 404 con URL HTTP 200 verificati in `officialSources.ts`, `sos-cases.ts`, `news.ts`, `life-hacks.ts` e nei moduli di sicurezza e tutele (`modulo-03`, `modulo-03b`, `modulo-04`, `modulo-06`, `modulo-06b`, `modulo-14`, `modulo-15`, `modulo-16`).
- **Aggiornamento scadenze, moduli e metadati editoriali**: allineati `deadlines.ts`, `modulo-27-pensioni-previdenza.ts`, `modulo-28-cartelle-riscossione.ts`, `EDITORIAL_DATE`, `siteStats.ts`, `modules-meta.ts`, `search-index.json` e `feed.xml` al 27 novembre 2026.

## [Routine Update - Notizie Civiche, Moduli, Scadenze e Verifica Fonti] - 2026-11-25
### Added
- **6 Notizie Civiche Verificate (20-25 novembre 2026)**:
  - *Fatturazione elettronica 2027*: specifiche tecniche v. 1.10 utilizzabili dall'11 gennaio 2027, adeguamento XML/XSD al Testo Unico IVA (D.Lgs. 10/2026) e nuovo codice regime fiscale `RF21` per ODV e APS del Terzo Settore.
  - *Pensioni dicembre 2026*: pagamento dal 1° dicembre con tredicesima, stop alle trattenute per addizionali regionali e comunali IRPEF, seconda tranche quattordicesima e importo aggiuntivo di 154,94 euro (art. 70 L. 388/2000).
  - *Allerta Black Friday e false PEC fiscali*: 3 regole anti-truffa della Polizia Postale (23 novembre 2026), avviso Agenzia delle Entrate sulle false PEC di rimborso IRAP e promemoria AdER sul solo dominio PEC ufficiale `@pec.agenziariscossione.gov.it`.
  - *Campagna vaccinazione antinfluenzale 2026-2027*: iniziativa del Ministero della Salute «Il vaccino, la risposta che ti protegge» con riepilogo delle categorie gratuite (over 60, bambini 6 mesi-6 anni, gravidanza, fragili e sanitari).
  - *Controlli fiscali sui conti correnti*: pronunce della Corte di Cassazione (ordinanze nn. 19956 e 19960/2026) sull'inutilizzabilità dei movimenti bancari acquisiti senza autorizzazione preventiva motivata, con eccezione da sollevare nel ricorso di primo grado.
  - *Allerta CERT-AgID e Agenzia delle Entrate*: trojan bancario Android «Mirax» diffuso via portale clone AdE e finto aggiornamento App IO in formato `.apk`.
- **Nuove lezioni nei moduli didattici**:
  - *Modulo 29 (Partita IVA e forfettario)*: nuova scheda sulle specifiche tecniche v. 1.10 della fatturazione elettronica e codice `RF21`.
  - *Modulo 27 (Pensioni e previdenza)*: nuova scheda dedicata al cedolino di dicembre (tredicesima, stop addizionali IRPEF, quattordicesima e bonus 154,94€).
  - *Modulo 25 (Fisco e cittadini)*: nuova scheda sui diritti del contribuente e sull'autorizzazione preventiva nei controlli bancari.
  - *Modulo 03 (Truffe e Phishing)*: nuova scheda per difendersi da finti aggiornamenti App IO in formato `.apk` (Mirax) e false PEC fiscali.
- **Scadenzario civico `deadlines.ts`**: aggiunte la finestra finale APE Sociale 2026 (30 novembre 2026), l'entrata in uso delle specifiche FE v. 1.10 (11 gennaio 2027), la scadenza rinnovo ISEE per l'Assegno Unico e la settima rata Rottamazione-quater (28 febbraio 2027).

### Changed
- **Pulizia bozze auto-importate**: rimosse 9 bozze grezze auto-importate da RSS in `src/data/news.ts` (17-21 novembre 2026), sostituite da schede complete con fonti primarie istituzionali `.gov.it`.
- **Verifica e ripristino fonti ufficiali**: sostituiti URL non più raggiungibili (404) con pagine ufficiali verificate HTTP 200 in `officialSources.ts`, `sourceOfTruth.ts`, `deadlines.ts`, `news.ts`, `templates.ts`, `life-hacks.ts` e nei moduli interessati; aggiornato anche `Modulo 20 (Sanità territoriale)` con la campagna vaccinale 2026-2027.
- **Scoperta e indicizzazione**: corretti i mapping dei moduli in `scripts/fetch-news.ts` (`TOPICS`), aggiunte le rotte `/guide/`, `/guide/rateizzazione-cartelle/` e `/tool/calcolo-tredicesima/` a `sitemap.ts`, `mappa-del-sito`, `build-site-artifacts.ts` (`search-index.json`), `Footer.tsx` e `validate-seo.ts`.
- **Statistiche e date editoriali**: aggiornate `EDITORIAL_DATE`, `siteStats.ts`, `modules-meta.ts`, `feed.xml` e `search-index.json` al 25 novembre 2026.

## [Routine Update - Notizie Civiche, Nuove Guide e Moduli] - 2026-11-22
### Added
- **Nuova Guida Operativa `/guide/rateizzazione-cartelle/`**: Guida completa alla rateizzazione delle cartelle Agenzia delle Entrate-Riscossione (AdER) secondo il D.Lgs. 110/2024. Tabella comparativa dei piani (ordinario 84/96 rate senza ISEE fino a 120.000€ vs straordinario 120 rate), 4 passi operativi online, sezione "Cosa succede se...", schema `HowTo` e `FAQPage` Schema.org.
- **Nuovo Hub Guide Civiche `/guide/`**: Directory centralizzata per le guide operative passo-passo di Busssola con schema `CollectionPage`.
- **5 Notizie Civiche Istituzionali Verificate (20-22 novembre 2026)**:
  - *Riforma della Riscossione AdER*: dilazione cartelle fino a 84 e 96 rate senza documenti, decadenza all'ottava rata e discarico quinquennale.
  - *Secondo acconto imposte al 30 novembre 2026*: istruzioni Agenzia delle Entrate, metodo storico vs previsionale, rateizzazione in 5 rate e Concordato Preventivo Biennale (CPB).
  - *Prestazione Universale Anziani e Sanità*: al via la sperimentazione INPS (fino a 1.380€/mese) per over 80 non autosufficienti gravissimi con ISEE <= 6.000€ e confronto sulle risorse SSN.
  - *Iscrizioni scolastiche online su Piattaforma Unica*: circolare MIM con istruzioni per le classi prime e criteri deliberati dai Consigli d'Istituto.
  - *Allerta Sicurezza Polizia Postale*: nuova ondata di smishing e vishing con finti SMS di disattivazione SPID e blocco bonifici.
- **Fonti Primarie Aggiunte**: registrati in `OFFICIAL_SOURCES` i riferimenti di AdER (Riforma D.Lgs. 110/2024), Agenzia delle Entrate (Acconti e CPB), INPS (Prestazione Universale), MIM (Piattaforma Unica) e Polizia Postale (Smishing SPID).

### Changed
- **Moduli Didattici Aggiornati**:
  - *Modulo 28 (Cartelle e riscossione)*: aggiornata la lezione sulla rateizzazione con le nuove soglie di legge (84 rate ordinarie, 96 dal 2027, decadenza dopo 8 rate).
  - *Modulo 25 (Fisco e cittadini)*: aggiornata la lezione sul secondo acconto al 30 novembre con indicazioni su rateizzazione e CPB.
  - *Modulo 08 (Scuola e famiglia)*: aggiornate le istruzioni sulle iscrizioni scolastiche tramite Piattaforma Unica.
  - *Modulo 21 (Anziani e caregiver)*: integrata la lezione sull'accompagnamento con la nuova Prestazione Universale sperimentale.
- **Statistiche e Manutenzione Sito**: aggiornato `siteStats.ts`, `modules-meta.ts`, search index e feed RSS con data di revisione al 22 novembre 2026.

### Added
- **Calcolatore Tredicesima Netta e Gratifica Natalizia `/tool/calcolo-tredicesima/`**: simulatore trasparente con calcolo ratei mensili maturati, contributi IVS 9,19%, ritenute IRPEF con aliquota marginale (spiegando perché sulla tredicesima non si applicano le detrazioni per lavoro dipendente), integrazione con il Bonus Natale fino a 100€ (D.L. 113 e 167/2024), scadenze per settore e FAQ Schema.org.
- **Novità verificate 11 novembre 2026**:
  - *Allarme bomba scuole 11 novembre 2026*: chiarimenti ufficiali del Ministro dell'Istruzione Giuseppe Valditara, bonifiche con esito negativo delle Forze dell'Ordine, indagini della Polizia Postale per procurato allarme e protocollo di sicurezza per famiglie e istituti.
  - *Perequazione pensioni dal 1° gennaio 2027*: nota di chiarimento dell'INPS che smentisce lo slittamento a marzo 2027 per i trattamenti sopra 4 volte il minimo e conferma la decorrenza degli aumenti fin dal primo cedolino dell'anno.
  - *INPS Messaggio n. 3649/2026*: avvio della liquidazione di conguagli ed arretrati di fine anno per percettori di NASpI, Cassa Integrazione e disoccupazione agricola entro 20.000€ di reddito.
- **Fonti ufficiali aggiunte**: inseriti in `OFFICIAL_SOURCES` e nell'albo editoriale di verità i riferimenti di MIM, Polizia Postale, Ministero dell'Interno e INPS.

### Changed
- **Directory strumenti `/tool/`**: aggiunto il nuovo strumento dedicato al calcolo della tredicesima netta con badge "Nuovo · Scadenze Dicembre".
- **Mappa del sito e indice di ricerca**: integrato il nuovo strumento in `search-index.json`, nella mappa del sito `/mappa-del-sito/` e nel feed RSS `/feed.xml`.
- **Data di revisione generale**: aggiornata all'11 novembre 2026 in tutte le sezioni e statistiche del sito.

## [Ricerca full-site, mappa e feed] - 2026-11-08
### Added
- **Ricerca full-site `/cerca/`**: indice statico di 629 elementi generato a build time (`scripts/build-site-artifacts.ts`), filtri per tipo di contenuto, navigazione da tastiera e conteggio accessibile dei risultati. La pagina è `noindex, follow` e non invia query a server.
- **Mappa del sito `/mappa-del-sito/`**: indice HTML completo di aree tematiche, procedure, trucchi, modelli, novità e percorsi (670 URL interni).
- **Feed RSS `/feed.xml`**: 50 novità più recenti, collegato in `<head>` e nella pagina `/novita/`.
- **Test unitari della ricerca** (`npm test`): 7 casi su normalizzazione, stopword, filtri e pertinenza.
- **Documentazione SEO**: `docs/seo/ricerca-domanda-2026-11.md` con metodo, copertura dei gruppi A–J e gap prioritari.

### Changed
- **SearchAction Schema.org** aggiornata a `/cerca/?q={search_term_string}`: prima puntava a una pagina senza ricerca.
- **Header, footer e homepage** collegano ricerca e mappa del sito.
- **`noindex`** ora imposta `follow: true`, così i link interni restano esplorabili.

## [Major Upgrade v2] - 2026-05-16
### Added
- **Massive Content Expansion**: Added/expanded over 14 civic modules with hundreds of new guides.
- **New Modules**:
  - Bonus, ISEE e Agevolazioni (ISEE Universitario, DSU Precompilata, Assegno Unico).
  - Fisco per cittadini (730, CU, Cassetto Fiscale).
  - Casa e Residenza (Contratti, Volture, Cedolare Secca).
  - Lavoro e INPS (NASpI, Dimissioni, Busta Paga).
  - Sanità Territoriale (FSE, Scelta Medico, CUP).
  - Immigrazione e Soggiorno (Permesso di Soggiorno, Cittadinanza).
  - Consumatori (Garanzia legale, Reclami).
  - Mobilità (Patente, Bollo, RCA).
  - Anziani e Caregiver (Invalidità, Deleghe INPS).
  - Scuola e Università (Iscrizioni, Borse di studio).
  - Digital Safety (2FA, Passkeys, Recovery account).
  - Poste e Pagamenti (pagoPA, App IO, PEC).
- **SOS Triage Center**: New operational emergency cards with "First 10 minutes" protocols, printable checklists, and copyable emergency messages.
- **Hub Scuole Upgrade**: Expanded to 10 lesson plans for teachers, including AI, Deepfake, and Fact-checking.
- **Glossary Expansion**: Added 30+ civic and technical terms (DSU, ADI, SFL, etc.).
- **New Validation Scripts**: `validate:seo`, `validate:rendered-pages`.

### Changed
- **Homepage Upgrade**: New search-focused layout with popular areas, urgent procedures, and clear audience segmentation.
- **SEO Optimization**: Unique metadata and structured data (JSON-LD) for every single page.
- **Accessibility**: Fixed FAQ accordion to ensure all content is in static HTML for SEO/Screen Readers.
- **Site Stats**: All counts are now dynamically derived from the real data source (no more hardcoded numbers).

### Fixed
- **Navigation Bugs**: Fixed "X of Y" count drift in lesson pages; navigation now correctly skips drafts.
- **Layout Consistency**: Unified Header, Footer, and PageHeader across all informational pages.
- **Validation**: Strict source quality gate (every guide must have an official source).
- **SEO**: Removed duplicate H1s in catalog and search pages.

## [Public Release Finalization] - 2026-05-15
- Initial structure for SOS and FAQ.
- Basic module catalog.
- Domain note added.
