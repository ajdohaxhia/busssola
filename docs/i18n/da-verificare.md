# Verifica dei fatti — Traduzione EN (`da-verificare.md`)

Questo file raccoglie le discrepanze riscontrate verificando le guide e i modelli italiani sulle fonti ufficiali prima della traduzione in inglese.
**Regola operativa**: nessuna correzione unilaterale o invenzione sui testi inglesi; finché l'italiano non viene aggiornato, le voci di gravità **Alta** restano con `publishedEn: false` (e visibili come link alle pagine italiane marcate `IT`).

---

## Modulo pilota: `modulo-09-documenti-identita` (6 lezioni) + modelli collegati (`spid`, `it-wallet`)

### 1. `modulo-09-documenti-identita` / `come-richiedere-lo-spid` (`spid-request`)
- **URL IT**: `/moduli/modulo-09-documenti-identita/come-richiedere-lo-spid/`
- **URL EN pianificato**: `/en/guides/identity-documents/how-to-get-spid/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `estimatedCosts`: `"Gratis (il riconoscimento di persona o video può essere a pagamento)"`
  - `steps[0]`: `"Scegli un Identity Provider (es. Poste Italiane, Aruba, Sielte)"`
  - `faqs[0].a`: `"Lo SPID è generalmente gratuito per i cittadini. Alcuni provider potrebbero chiedere un pagamento per il riconoscimento via webcam o di persona."`
- **Cosa dice la fonte ufficiale**:
  - L'uso di SPID verso i servizi online della PA resta gratuito per legge, ma **Poste Italiane** e **Aruba** (citati tra i primi esempi nel testo italiano) hanno introdotto un **canone annuale di rinnovo** per lo SPID personale:
    - **PosteID (Poste Italiane)**: gratuito il 1° anno, poi **6,00 € all'anno (IVA inclusa)** dal 2° anno (esenzioni solo per minorenni, over 75, residenti all'estero AIRE e uso professionale).
    - **Aruba ID**: gratuito il 1° anno, poi **4,90 € + IVA/anno (5,98 € IVA inclusa)** dal 2° anno; inoltre il riconoscimento con CIE o firma costa 9,90 € + IVA e via webcam 29,90 € + IVA (solo TS-CNS/CNS gratuito).
    - Gestori come **SielteID**, **Lepida**, **Intesi Group** e **ID InfoCamere** mantengono invece il servizio personale senza canone annuale ricorrente (fatti salvi servizi accessori o riconoscimento via webcam a pagamento).
- **URL fonti ufficiali controllate**:
  - https://www.spid.gov.it/cos-e-spid/come-attivare-spid/
  - https://www.spid.gov.it/cos-e-spid/come-scegliere-tra-gli-idp/
  - https://posteid.poste.it/rinnovo_prelogin.shtml
  - https://www.aruba.it/
  - https://www.sielteid.it/
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (può indurre l'utente a sostenere costi annuali imprevisti scegliendo PosteID o Aruba pensando siano gratuiti).

---

### 2. `modulo-09-documenti-identita` / `recuperare-pin-puk-cie` (`cie-puk-recovery`)
- **URL IT**: `/moduli/modulo-09-documenti-identita/recuperare-pin-puk-cie/`
- **URL EN pianificato**: `/en/guides/identity-documents/recover-cie-pin-puk/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `timeToComplete` e FAQ 1: `"5 minuti (online) o tempo di attesa allo sportello"`
  - `steps[0]`: `"Se hai fornito email/cellulare in fase di richiesta, usa la funzione \"Recupero PUK\" sul sito CIE"`
  - `steps[1]`: `"Inserisci il numero della carta e i tuoi dati"`
  - `sources[0].url`: `"https://www.cartaidentita.interno.gov.it/cittadini/recupero-puk/"`
- **Cosa dice la fonte ufficiale**:
  - Il recupero PUK **non avviene su un modulo del sito web CIE**, ma esclusivamente tramite l'app ufficiale **CieID** su uno **smartphone dotato di tecnologia NFC** (`"avvicina la CIE allo smartphone"`), inserendo il numero di serie della carta (9 caratteri in alto a destra) e i recapiti forniti al Comune o al Consolato.
  - Per motivi di sicurezza, **il PUK non arriva in 5 minuti**: `"dopo 48 ore dall'inserimento della richiesta di recupero PUK, riceverai una notifica via SMS o e-mail per completare la procedura e visualizzare il PUK."`
  - Inoltre l'URL `/cittadini/recupero-puk/` effettua redirect 301 verso `/info-utili/recupero-puk/`.
- **URL fonti ufficiali controllate**:
  - https://www.cartaidentita.interno.gov.it/info-utili/recupero-puk/
  - https://www.cartaidentita.interno.gov.it/en/useful-info-for-citizens/how-to-retrieve-puk-code-of-your-electronic-identity-card-cie/
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (promettere 5 minuti su sito web anziché app CieID con NFC + attesa obbligatoria di 48 ore può far perdere una scadenza fiscale/amministrativa urgente).

---

### 3. `modulo-09-documenti-identita` / `come-usare-it-wallet-app-io` (`it-wallet-documenti-digitali`)
- **URL IT**: `/moduli/modulo-09-documenti-identita/come-usare-it-wallet-app-io/`
- **URL EN pianificato**: `/en/guides/identity-documents/how-to-use-it-wallet-app-io/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `prerequisites`: `['SPID o CIE attiva', 'Smartphone con App IO aggiornata']`
  - `whatToPrepare[0]`: `'Credenziali SPID o PIN CIE'`
  - `steps[0]`: `'Apri l’App IO sul tuo smartphone ed esegui l’accesso con SPID o CIE'`
  - `summary` / `steps[2]`: citano solo patente di guida e tessera sanitaria (in `"Documenti su IO"`).
  - `sources[0].url`: `"https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/"`
- **Cosa dice la fonte ufficiale**:
  1. L'URL `https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/` (usato anche in `src/data/officialSources.ts` `innovazioneItWallet`) restituisce **HTTP 404 Not Found**. Il portale ufficiale attivo di IT-Wallet è `https://wallet.gov.it/` (`https://wallet.gov.it/come-iniziare/`).
  2. Per attivare il portafoglio IT-Wallet su App IO **serve obbligatoriamente la Carta di Identità Elettronica (CIE) e uno smartphone con NFC**: `"Ti servono solo uno smartphone con tecnologia NFC e la tua Carta di Identità Elettronica (CIE). Puoi usare anche SPID, dimostrando di possedere la CIE."` Chi dispone solo di SPID senza CIE non può attivare IT-Wallet.
  3. Nel portafoglio IT-Wallet sono ora disponibili anche Carta Europea della Disabilità (CED), Attestato di residenza, titoli di studio scolastici/frequenza e titoli/iscrizioni accademiche.
- **URL fonti ufficiali controllate**:
  - https://wallet.gov.it/come-iniziare/ (HTTP 200)
  - https://ioapp.it/documenti-su-io/ (HTTP 200)
  - https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/ (**HTTP 404**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (URL ministeriale primario rotto 404 + prerequisito errato: senza CIE fisica + NFC l'utente con solo SPID non può attivare IT-Wallet).

---

### 4. Modello `it-wallet` (`Kit IT-Wallet e Documenti Digitali su App IO`)
- **URL IT**: `/modelli/it-wallet/`
- **URL EN pianificato**: `/en/templates/it-wallet/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `documents`: `'SPID (livello 2) o CIE 3.0 con PIN'`
  - `steps[1]`: `'Effettua l’accesso con SPID o CIE.'`
  - `sources[0].url`: `"https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/"`
- **Cosa dice la fonte ufficiale**:
  - Stesse criticità della lezione `come-usare-it-wallet-app-io`: l'URL ministeriale su `innovazione.gov.it` è **HTTP 404** e l'attivazione su App IO richiede **CIE + NFC** anche quando si accede con SPID (`wallet.gov.it/come-iniziare/`).
- **URL fonte ufficiale**: https://wallet.gov.it/come-iniziare/
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (URL primario 404 e requisito CIE+NFC mancante per l'attivazione).

---

### 5. Note informative non bloccanti sulle 3 lezioni pubblicate in inglese (`publishedEn: true`)

#### 5a. `come-recuperare-credenziali-spid` (`spid-recovery`)
- **URL IT**: `/moduli/modulo-09-documenti-identita/come-recuperare-credenziali-spid/`
- **URL EN pubblicato**: `/en/guides/identity-documents/recover-spid-credentials/` (`publishedEn: true`)
- **Osservazione**: `officialLinksV2[0].useWhen` indica `"Se non ricordi nemmeno quale provider avevi scelto"` puntando a `https://helpdesk.spid.gov.it/`. Sul portale HelpDesk (HTTP 200) sono presenti FAQ/ticket informativi e rinvii all'assistenza dei singoli gestori (`ottieni-assistenza-dagli-identity-provider`), non una ricerca automatica del proprio provider senza controllare le email di attivazione. Costi (`Gratis`), tempi (`5 minuti`) e procedura sui siti dei provider sono confermati.
- **URL fonte ufficiale**: https://helpdesk.spid.gov.it/ e https://www.spid.gov.it/ottieni-assistenza-dagli-identity-provider/
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Bassa** (non espone a perdite economiche, di diritti o scadenze).

#### 5b. `cambio-residenza-online-anpr` (`anpr-residenza`)
- **URL IT**: `/moduli/modulo-09-documenti-identita/cambio-residenza-online-anpr/`
- **URL EN pubblicato**: `/en/guides/identity-documents/online-change-of-residence-anpr/` (`publishedEn: true`)
- **Osservazione**: Costi (`Gratis`), accesso (`SPID, CIE o CNS`), documenti (catastali o estremi contratto locazione) e termine di accertamento (`45 giorni`) sono confermati sul portale ANPR. Da segnalare per un futuro affinamento editoriale: (a) in `steps[1]` il menu indicato è `"Servizi Anagrafici"` → `"Cambio di Residenza"`, mentre sul portale oggi la voce è in `Area cittadino` → `Cambio di residenza`; (b) ANPR precisa che il Comune registra la pratica con riserva **entro 2 giorni**, che eventuali co-dichiaranti maggiorenni devono **convalidare nella propria area ANPR** prima dell'invio, e che per cittadini **extra-UE è obbligatorio allegare il permesso di soggiorno**.
- **URL fonte ufficiale**: https://www.anagrafenazionale.interno.it/area-cittadino/cambio-di-residenza/
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Bassa**.

#### 5c. `come-pagare-avviso-pagopa` (`pagopa-payment`)
- **URL IT**: `/moduli/modulo-09-documenti-identita/come-pagare-avviso-pagopa/`
- **URL EN pubblicato**: `/en/guides/identity-documents/how-to-pay-pagopa-notice/` (`publishedEn: true`)
- **Osservazione**: Canali digitali e fisici, scansione QR, codice a 18 cifre + CF ente creditore, ricevuta telematica e avvisi anti-phishing sono confermati su `https://www.pagopa.gov.it/it/cittadini/dove-pagare/` (HTTP 200). Due dettagli minori da affinare in futuro: (a) `whatToPrepare[0]` chiama il numero di 18 cifre `"Codice IUV (Codice Avviso) di 18 cifre"`, ma tecnicamente il **Codice Avviso** ha 18 cifre e ingloba al suo interno lo **IUV** (15 o 17 cifre); (b) le commissioni dei PSP (`pagopa.gov.it/it/cittadini/trasparenza-costi/`) dipendono da canale/importo/gestore e vengono sempre mostrate prima della conferma; (c) gli articoli Zendesk su `assistenza.pagopa.gov.it` bloccano richieste automatiche `curl` con HTTP 403 (protezione anti-bot Cloudflare; `pagopa.gov.it` è verificato HTTP 200).
- **URL fonte ufficiale**: https://www.pagopa.gov.it/it/cittadini/dove-pagare/ e https://www.pagopa.gov.it/it/cittadini/trasparenza-costi/
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Bassa**.

---

### Verifica modello confermato e pubblicato nel pilota

- **`spid` (`Kit richiesta SPID`)**: `/modelli/spid/` → `/en/templates/spid/` (`publishedEn: true`). Verifica su `https://www.spid.gov.it/`: non contiene stime errate di gratuità assoluta e rimanda al confronto ufficiale dei provider su `spid.gov.it`. **Confermato**.

---

## Fase 2A (resto): `cie-richiesta`, `cambio-residenza`, `modulo-11`, `modulo-17`, modelli collegati e confronto SPID/CIE/IT-Wallet

### A. Moduli e lezioni con problemi di gravità **Alta** (`publishedEn: false` — restano segnalate in italiano)

#### 1. `modulo-11-documenti-identita-avanzata` / `richiesta-rinnovo-passaporto` (`passaporto-richiesta`)
- **URL IT**: `/moduli/modulo-11-documenti-identita-avanzata/richiesta-rinnovo-passaporto/`
- **URL EN pianificato**: `/en/guides/identity-documents-advanced/request-renew-passport/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `steps[2]`: `"Paga il bollettino postale di 42,50€"`
  - `whatToPrepare[3]` / `checklist[1]` / `commonErrors[2]`: `"Ricevuta del bollettino postale"`, `"Bollettino postale pagato"`, `"Sbagliare l'intestazione del bollettino postale"`
  - `sources[0].url`: `"https://www.poliziadistato.it/articolo/il-rilascio-del-passaporto"`
  - `officialLinks[0]`: `"https://www.passaportonline.poliziadistato.it/"`
- **Cosa dice la fonte ufficiale**:
  1. Dal **1° dicembre 2025** la Polizia di Stato ha abolito il vecchio bollettino postale cartaceo per il rilascio del passaporto ordinario: il contributo per il libretto è stato adeguato da 42,50 € a **42,70 €** e va versato esclusivamente tramite **pagoPA** (canali fisici/digitali di Poste Italiane o PSP aderenti, oppure avviso pagoPA generato direttamente su Agenda Passaporto).
  2. L'URL `https://www.poliziadistato.it/articolo/il-rilascio-del-passaporto` restituisce **HTTP 404** (la scheda attiva è `https://www.poliziadistato.it/articolo/passaporto`). Inoltre `https://www.passaportonline.poliziadistato.it/` (con `www.`) restituisce **HTTP 502**, mentre `https://passaportonline.poliziadistato.it/` (senza `www.`) risponde **HTTP 200**.
- **URL fonti ufficiali controllate**:
  - https://www.poliziadistato.it/articolo/passaporto (HTTP 200)
  - https://passaportonline.poliziadistato.it/ (HTTP 200)
  - https://www.poliziadistato.it/articolo/il-rilascio-del-passaporto (**HTTP 404**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (importo errato 42,50 € anziché 42,70 € e canale di pagamento abolito — rischio di versamento errato o mancato rilascio allo sportello in Questura).

#### 2. `modulo-11-documenti-identita-avanzata` / `passaporto-per-minori-come-richiederlo` (`passaporto-minori`)
- **URL IT**: `/moduli/modulo-11-documenti-identita-avanzata/passaporto-per-minori-come-richiederlo/`
- **URL EN pianificato**: `/en/guides/identity-documents-advanced/passports-for-minors/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `checklist[1]`: `"Bollettino da 42,50€ pagato a nome del minore"`
  - `dontDo[1]`: `"Non dimenticare l'originale del documento dell'altro genitore se non è presente"`
- **Cosa dice la fonte ufficiale**:
  1. Stessa criticità del passaporto ordinario: l'importo del libretto è **42,70 €** pagabili tramite **pagoPA** (con nome, cognome e codice fiscale del minore), non più tramite bollettino postale da 42,50 €.
  2. Se l'altro genitore non è presente allo sportello, la Polizia di Stato richiede il modulo di **atto di assenso firmato in originale** accompagnato da **fotocopia fronte/retro del documento d'identità firmata** dall'altro genitore (non il documento originale dell'assente).
- **URL fonte ufficiale controllata**:
  - https://www.poliziadistato.it/articolo/191 (HTTP 200)
  - https://www.poliziadistato.it/articolo/passaporto (HTTP 200)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (importo/canale di pagamento obsoleti + indicazione errata sul documento dell'altro genitore che può far saltare l'appuntamento in Questura).

#### 3. `modulo-11-documenti-identita-avanzata` / `recupero-pin-puk-cie-smarriti` (`cie-pin-puk-smarriti`)
- **URL IT**: `/moduli/modulo-11-documenti-identita-avanzata/recupero-pin-puk-cie-smarriti/`
- **URL EN pianificato**: `/en/guides/identity-documents-advanced/lost-cie-pin-puk/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `steps[2]`: `"Se non hai nulla, usa la funzione di recupero su App CieID (se avevi attivato il recupero)"`
  - `sources[0].url`: `"https://www.cartaidentita.interno.gov.it/info-utili/pin-e-puk/"`
- **Cosa dice la fonte ufficiale**:
  1. L'app **CieID** permette il recupero del **PUK** (non direttamente del PIN) tramite NFC + numero di serie della carta se al momento della richiesta in Comune/Consolato sono stati associati email o cellulare (non è una funzione opzionale attivata prima dall'utente); inoltre per sicurezza il PUK viene reso disponibile solo **dopo 48 ore** dalla richiesta.
  2. L'URL `https://www.cartaidentita.interno.gov.it/info-utili/pin-e-puk/` restituisce **HTTP 404** (la pagina corretta è `https://www.cartaidentita.interno.gov.it/info-utili/recupero-puk/`).
- **URL fonti ufficiali controllate**:
  - https://www.cartaidentita.interno.gov.it/info-utili/recupero-puk/ (HTTP 200)
  - https://www.cartaidentita.interno.gov.it/info-utili/pin-e-puk/ (**HTTP 404**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (omette l'attesa di 48 ore e descrive in modo impreciso il recupero via app CieID — rischio perdita scadenze urgenti + URL primario 404).

#### 4. `modulo-11-documenti-identita-avanzata` / `come-scegliere-provider-spid` (`spid-scelta-provider`)
- **URL IT**: `/moduli/modulo-11-documenti-identita-avanzata/come-scegliere-provider-spid/`
- **URL EN pianificato**: `/en/guides/identity-documents-advanced/choosing-a-spid-provider/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `steps[1]`: `"Verifica quali offrono il riconoscimento gratuito (es. di persona alle Poste o con CIE/CNS)"`
- **Cosa dice la fonte ufficiale**:
  - L'identificazione di persona presso gli uffici di **Poste Italiane** non è gratuita per l'utente ordinario: PosteID prevede **12,00 € una tantum** allo sportello postale e un **canone annuale di 6,00 €/anno** dal secondo anno (fatte salve esenzioni specifiche: over 75, minorenni, AIRE, uso professionale). Indicare Poste tra gli esempi di riconoscimento gratuito espone a costi non previsti.
- **URL fonti ufficiali controllate**:
  - https://www.spid.gov.it/cos-e-spid/come-scegliere-tra-gli-idp/ (HTTP 200)
  - https://posteid.poste.it/rinnovo_prelogin.shtml
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (esempio di "riconoscimento gratuito" che nella realtà comporta costi di attivazione 12 € e canone annuo 6 €).

#### 5. `modulo-11-documenti-identita-avanzata` / `it-wallet-documenti-digitali-app-io` (`it-wallet-documenti-digitali-app-io`)
- **URL IT**: `/moduli/modulo-11-documenti-identita-avanzata/it-wallet-documenti-digitali-app-io/`
- **URL EN pianificato**: `/en/guides/identity-documents-advanced/it-wallet-digital-documents-app-io/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `steps[1]` / `whatToPrepare[0]`: `"Accedi all'App IO utilizzando le tue credenziali SPID (livello 2) o CIE..."`, `"Identità digitale SPID o carta d'identità elettronica CIE con PIN/PUK"`
  - `sources[0].url`: `"https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/"`
- **Cosa dice la fonte ufficiale**:
  - Stesse criticità rilevate nel pilota (`modulo-09`): per attivare IT-Wallet su App IO servono **CIE fisica + smartphone NFC** anche accedendo tramite SPID (`wallet.gov.it/come-iniziare/`); inoltre l'URL `innovazione.gov.it` è **HTTP 404**.
- **URL fonti ufficiali controllate**:
  - https://wallet.gov.it/come-iniziare/ (HTTP 200)
  - https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/ (**HTTP 404**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta**.

#### 6. `modulo-17-immigrazione` / `rinnovo-permesso-documenti-comuni` (`rinnovo-permesso-documenti`)
- **URL IT**: `/moduli/modulo-17-immigrazione/rinnovo-permesso-documenti-comuni/`
- **URL EN pianificato**: `/en/guides/immigration-and-permits/renewing-your-residence-permit/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `synthesis`: `"La domanda va presentata tra 60 e 90 giorni prima della scadenza, a seconda della durata del permesso attuale."`
  - `whenToDo` e FAQ 1: `"Almeno 60 giorni prima della scadenza del permesso attuale."`
  - `sources[0].url`: `"https://www.poliziadistato.it/articolo/rinnovo-del-permesso-di-soggiorno"`
- **Cosa dice la fonte ufficiale**:
  1. Il **D.Lgs. 16 aprile 2026, n. 83** (G.U. n. 115 del 20 maggio 2026, recepimento della Direttiva UE 2024/1233) ha modificato l'art. 5 del Testo Unico Immigrazione (D.Lgs. 286/1998) portando il termine ordinario di presentazione della domanda di rinnovo ad **almeno 90 giorni prima della scadenza** (superando la precedente regola dei 60 giorni).
  2. L'URL `https://www.poliziadistato.it/articolo/rinnovo-del-permesso-di-soggiorno` restituisce **HTTP 404**.
- **URL fonti ufficiali controllate**:
  - https://www.integrazionemigranti.gov.it/ (HTTP 200)
  - https://www.poliziadistato.it/articolo/rinnovo-del-permesso-di-soggiorno (**HTTP 404**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (scadenza legale di rinnovo modificata dal D.Lgs. 83/2026 — rischio di ritardo rispetto al nuovo termine dei 90 giorni e link primario 404).

#### 7. `modulo-17-immigrazione` / `ricongiungimento-familiare-orientamento` (`ricongiungimento-familiare`)
- **URL IT**: `/moduli/modulo-17-immigrazione/ricongiungimento-familiare-orientamento/`
- **URL EN pianificato**: `/en/guides/immigration-and-permits/family-reunification-overview/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `steps` e `checklist`: indicano solo requisito di reddito, idoneità alloggiativa e domanda telematica al SUI senza alcun requisito minimo di anzianità di soggiorno regolare in Italia.
- **Cosa dice la fonte ufficiale**:
  - Il **D.L. 11 ottobre 2024, n. 145** convertito dalla **Legge 9 dicembre 2024, n. 187** (art. 28, comma 1-bis D.Lgs. 286/1998) richiede ora un periodo di **soggiorno legale ininterrotto di almeno 2 anni** in Italia per chiedere il ricongiungimento familiare di coniuge, genitori a carico e figli maggiorenni totalmente invalidi (fatti salvi figli minori e titolari di protezione internazionale). Chi è appena arrivato in Italia e prepara traduzioni, legalizzazioni e certificato di idoneità alloggiativa prima dei 2 anni va incontro a rigetto e costi persi.
- **URL fonti ufficiali controllate**:
  - https://www.interno.gov.it/ (HTTP 200)
  - https://www.integrazionemigranti.gov.it/ (HTTP 200)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (mancata indicazione del nuovo requisito legale dei 2 anni di soggiorno pregresso — rischio rigetto domanda e costi sostenuti inutilmente).

#### 8. Modello `denuncia-furto` (`Kit denuncia furto o smarrimento`)
- **URL IT**: `/modelli/denuncia-furto/`
- **URL EN pianificato**: `/en/templates/theft-or-loss-report/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `officialLinks[2]` (`psDenunceWeb` in `src/data/officialSources.ts`): punta a `"https://denunceviaweb.poliziadistato.it/"`.
- **Cosa dice la fonte ufficiale**:
  - Il dominio `https://denunceviaweb.poliziadistato.it/` restituisce **HTTP 502 Bad Gateway**. Il portale telematico attivo della Polizia di Stato per segnalazioni di smarrimento e pre-denunce è `https://denunceonline.poliziadistato.it/` (HTTP 200), mentre il servizio omologo dell'Arma dei Carabinieri è `https://denunciaviaweb.carabinieri.it/` (HTTP 200).
- **URL fonti ufficiali controllate**:
  - https://denunceonline.poliziadistato.it/ (HTTP 200)
  - https://denunciaviaweb.carabinieri.it/ (HTTP 200)
  - https://denunceviaweb.poliziadistato.it/ (**HTTP 502**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (in caso di furto o smarrimento documenti, uno dei tre pulsanti ufficiali cliccabili nella scheda rimanda a un portale in errore 502).

---

### B. Note informative non bloccanti su lezioni, modelli e confronti pubblicati in inglese (`publishedEn: true`, gravità Media / Bassa)

1. **`modulo-11` / `cambio-residenza-online` (Bassa)**: gli URL `www.anagrafenazionale.interno.gov.it/` e `/servizi-al-cittadino/` fanno redirect 301 verso `www.anagrafenazionale.interno.it` (HTTP 200), mentre `sources[1].url` (`/guida-ai-servizi-anagrafici-online/`) restituisce **HTTP 403**. Procedura e termini (20 giorni) confermati.
2. **`modulo-11` / `certificati-anagrafici-online` (Bassa)**: `sources[0].url` usa il vecchio sottodominio `.interno.gov.it/area-cittadino/` (redirect 301 verso `.interno.it/area-cittadino/`, HTTP 200). Contenuto confermato.
3. **`modulo-11` / `codice-fiscale-richiesta` (Media)**: `sources[0].url` (`.../portale/web/guest/schede/istanze/richiesta-ts-o-cf/duplicato-ts-cf-online`) restituisce **HTTP 404** in seguito alla riorganizzazione del portale dell'Agenzia delle Entrate (`VerificaCF` è HTTP 200). Procedura telematica nell'area riservata confermata.
4. **`modulo-11` / `spid-recupero-credenziali` (Bassa)**: il campo `officialLinks[0]` (`spid.gov.it/assistenza/`) non viene reso in pagina ma restituisce **HTTP 404** (il link live è `https://www.spid.gov.it/ottieni-assistenza-dagli-identity-provider/`). Entrambe le `sources` (`spid.gov.it/domande-frequenti/` e `spid.gov.it/`) sono HTTP 200.
5. **`modulo-11` / `firma-digitale-guida` (Media)**: `officialLinks[0]` (`.../firma-elettronica-qualificata`) è HTTP 200, ma `sources[0]` (`/firme-elettroniche`) e `sources[1]` (`/prestatori-servizi-fiduciari-attivi-italia`) restituiscono **HTTP 404** (l'URL corretto dei prestatori è `.../firma-elettronica-qualificata/prestatori-di-servizi-fiduciari-attivi-in-italia`). Inoltre `steps[3]` cita `"FirmoConCIE"` (oggi affiancato/sostituito dall'app ufficiale `"CieSign"`).
6. **`modulo-11` / `documento-smarrito-rubato` (Media)**: `steps[2]` indica `"3 foto"` per la Carta d'Identità (valido per la vecchia cartacea, superata ad agosto 2026: la **CIE richiede 1 sola fototessera** secondo `cie-richiesta`); `steps[3]` può essere reso più preciso indicando che entro 48 ore le forze dell'ordine rilasciano il **permesso provvisorio di guida** (valido 90 giorni, portando 2 foto tessera e documento valido). Precisato nel riquadro contestuale EN senza alterare i passi IT.
7. **`modulo-11` / `codice-fiscale-stranieri` (Media)**: `sources[0].url` (`.../richiesta-ts-o-cf/cf-per-cittadini-stranieri`) restituisce **HTTP 404**. Procedura `Modello AA4/8`, SUI, Agenzia delle Entrate e Consolati confermata.
8. **`modulo-17` / `permesso-soggiorno-base` (Media)**: `sources[0].url` (`poliziadistato.it/articolo/rilascio-del-permesso-di-soggiorno`) restituisce **HTTP 404** (`portaleimmigrazione.it` HTTP 200). Termine degli 8 giorni lavorativi, Sportello Amico e marca da bollo 16 € confermati.
9. **`modulo-17` / `kit-postale-guida` (Media)**: `sources[0].url` (`poste.it/prodotti/permesso-di-soggiorno.html`) restituisce **HTTP 404** (`cinformi.it` HTTP 200). Compilazione, penna nera, busta aperta e ~30 € di spedizione assicurata oltre ai contributi sono confermati (da dettagliare in una futura revisione IT anche stampa card 30,46 € + contributo 40/50/100 €).
10. **`modulo-17` / `codice-fiscale-stranieri-immigrazione` (Media)**: `sources[0].url` (`.../richiesta-ts_cf/cf-cittadini-stranieri`) restituisce **HTTP 404**; `esteri.it/` restituisce HTTP 502 a client automatici per protezione WAF. Procedura confermata.
11. **`modulo-17` / `tessera-sanitaria-ssn` (Media)**: la guida IT indica correttamente iscrizione obbligatoria (lavoratori ecc.) o volontaria, ma non menziona il **contributo annuo minimo di 2.000 €** per l'iscrizione volontaria introdotto dalla Legge di Bilancio 2024 (**700 €/anno** per studenti). Contesto segnalato nel riquadro *"For newcomers to Italy"* citando il Ministero della Salute.
12. **`modulo-17` / `permesso-ue-lungo-periodo` (Bassa)**: requisiti (5 anni regolari, reddito, test A2) confermati; segnalare in futura revisione IT che il supporto fisico ha validità decennale (5 anni per minori) pur restando a tempo indeterminato lo status.
13. **`modulo-17` / `conversione-permesso` (Media)**: la guida IT rinvia correttamente alla verifica `"quote (Decreto Flussi) o fuori quota"`; segnalare esplicitamente nella futura revisione IT che le conversioni da **studio/tirocinio a lavoro** sono ormai **fuori quota** tutto l'anno.
14. **`modulo-17` / `cittadinanza-base` (Media)**: `sources[0].url` (`interno.gov.it/it/temi/cittadinanza`) restituisce **HTTP 404** (link attivo `/it/temi/cittadinanza-e-altri-diritti-civili/cittadinanza`, HTTP 200). Anni (10/4/2), lingua B1 e certificati esteri legalizzati sono confermati dalla Legge 91/1992 vigente; aggiungere in futura revisione il contributo da 250 € (+ 16 € marca da bollo) tramite pagoPA e i termini di definizione (24–36 mesi).
15. **Modello `cittadinanza` (Media)**: segnala correttamente le tre vie generali e rinvia alla scheda `cittadinanzaInterno` (HTTP 200); in futura revisione IT richiamare i limiti introdotti dalla **Legge 74/2025** per lo *iure sanguinis* e il contributo da 600 € per richiedente maggiorenne.
16. **Confronto `spid-cie-it-wallet` (Bassa)**: la tabella, i costi CIE (~22,21 €), il requisito CIE su App IO e i link ufficiali (`cartaidentita.interno.gov.it`, `spid.gov.it`) sono confermati. Solo il passo 3 cita `"uno SPID gratuito (ad esempio con PosteID o SielteID)"`, mentre PosteID prevede oggi un canone di 6 €/anno dal secondo anno (salvo esenzioni).

---

### C. Moduli, lezioni, modelli e confronti confermati senza discrepanze bloccanti (`publishedEn: true`)

- **Moduli completi confermati**: `cie-richiesta` (1/1 lezione), `cambio-residenza` (1/1 lezione) — entrambi confermati su `cartaidentita.interno.gov.it` e `anagrafenazionale.interno.it` (note minori Bassa già incluse).
- **Moduli parziali con lezioni confermate pubblicate in EN**:
  - `modulo-11-documenti-identita-avanzata`: 9/14 lezioni pubblicate (`cambio-residenza-online`, `certificati-anagrafici-online`, `codice-fiscale-richiesta`, `tessera-sanitaria-europea`, `spid-recupero-credenziali`, `pec-guida-pratica`, `firma-digitale-guida`, `documento-smarrito-rubato`, `codice-fiscale-stranieri`).
  - `modulo-17-immigrazione`: 9/11 lezioni pubblicate (`permesso-soggiorno-base`, `kit-postale-guida`, `codice-fiscale-stranieri-immigrazione`, `residenza-stranieri`, `tessera-sanitaria-ssn`, `permesso-ue-lungo-periodo`, `conversione-permesso`, `cittadinanza-base`, `titoli-soggiorno-sito-interno`).
- **Modelli confermati in Fase 2A (`9` pubblicati con `spid` dal pilota)**:
  `spid`, `cie`, `passaporto`, `cambio-residenza`, `pagopa`, `pec`, `fse-scelta-medico`, `permesso-soggiorno`, `cittadinanza` (`it-wallet` e `denuncia-furto` restano `publishedEn: false`).
- **Confronto confermato**: `/confronti/spid-cie-it-wallet/` → `/en/comparisons/spid-cie-it-wallet/` (`publishedEn: true`).


---

## Fase 2B — Casa, salute, lavoro (52 lezioni + 8 modelli collegati)

### A. Discrepanze di gravità **Alta** (`publishedEn: false` finché l'italiano non viene aggiornato)

#### 1. `modulo-13-casa-residenza` / `riscaldamento-zone-climatiche` (`accensione-riscaldamento-condominio-zone-climatiche`)
- **URL IT**: `/moduli/modulo-13-casa-residenza/accensione-riscaldamento-condominio-zone-climatiche/`
- **URL EN pianificato**: `/en/guides/housing-and-residence/condominium-heating-climate-zones/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `synthesis` e `commonErrors[0]`: `"In Zona D l’accensione è consentita dall’8 novembre al 7 aprile per massimo 11 ore al giorno a 19°C (+2°C di tolleranza)."`, `"Accendere o chiedere l’accensione del riscaldamento prima dell’8 novembre o per più di 11 ore al giorno in Zona D"`
  - `officialLinksV2[0]` (`maseRiscaldamentoZonaD2026`) e `officialLinksV2[1]` (`eneaEfficienzaEnergetica`) + `sources[0]`.
- **Cosa dice la fonte ufficiale**:
  1. Le date `8 novembre – 7 aprile`, le `11 ore` e i `19°C` corrispondevano al decreto straordinario invernale **D.M. 383/2022** (stagione 2022–2023). La disciplina ordinaria del **D.P.R. 74/2013** prevede per la **Zona D** il periodo **1° novembre – 15 aprile** (12 ore/giorno, 20°C + 2°C). Inoltre, per la stagione termica **2026/2027**, Roma Capitale (Ordinanza sindacale n. 145 del 29 ottobre 2026) ha fissato l'accensione dal **15 novembre 2026 all'8 aprile 2027** (11 ore, 19°C + 2°C). Presentare `8 novembre – 7 aprile` come regola vigente espone gli utenti a indicazioni datate.
  2. Sia `https://www.mase.gov.it/notizie/riscaldamento-al-via-la-stagione-termica-zona-d-e-le-altre-fasce-climatiche` sia `https://www.efficienzaenergetica.enea.it/informazioni-per/cittadini/guida-riscaldamento-invernale.html` restituiscono **HTTP 404 Not Found**.
- **URL fonti ufficiali controllate**:
  - https://www.mase.gov.it/notizie/riscaldamento-al-via-la-stagione-termica-zona-d-e-le-altre-fasce-climatiche (**HTTP 404**)
  - https://www.efficienzaenergetica.enea.it/informazioni-per/cittadini/guida-riscaldamento-invernale.html (**HTTP 404**)
  - Roma Capitale Ordinanza n. 145/2026 / D.P.R. 74/2013 (`comune.roma.it`)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (date/limiti del 2022–2023 presentati come vigenti nel 2026 + entrambe le fonti ufficiali e CTA in 404).

---

#### 2. `modulo-20-sanita-territoriale` / `invalidita-civile-orientamento` (`invalidita-civile-orientamento-sanitario`)
- **URL IT**: `/moduli/modulo-20-sanita-territoriale/invalidita-civile-orientamento-sanitario/`
- **URL EN pianificato**: `/en/guides/healthcare-and-ssn/civil-disability-overview/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `steps[1]` e `commonErrors[1]`: `"Presenta la domanda online sul sito INPS (o tramite patronato) entro 90 giorni dal rilascio del certificato"`, `"Far scadere i 90 giorni tra il certificato medico e l'invio della domanda INPS"`
  - `steps[2]`: `"Attendi la convocazione della Commissione Medica Integrata (ASL-INPS)"`.
- **Cosa dice la fonte ufficiale**:
  - In attuazione del **D.Lgs. 62/2024** e del **Messaggio INPS n. 4115 del 9 dicembre 2026**, la riforma della valutazione di base della disabilità (già attiva in circa **60 province sperimentali** tra cui Roma, Milano, Torino, Bologna, Firenze, Napoli/Salerno, Genova, Palermo, Catania, Brescia, Trieste) entra in vigore **su tutto il territorio nazionale dal 1° gennaio 2027**: la doppia procedura sparisce (**basta il nuovo certificato medico introduttivo telematico**, senza più domanda amministrativa entro 90 giorni) e la valutazione fa capo esclusivamente all'INPS.
  - Inoltre, nelle province non ancora sperimentali, i vecchi certificati introduttivi **non abbinati entro il 31 dicembre 2026 scadono definitivamente anche se i 90 giorni non sono trascorsi**.
- **URL fonti ufficiali controllate**:
  - https://www.inps.it/ (Messaggio INPS n. 4115 del 9 dicembre 2026, D.Lgs. 62/2024)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (procedura superata dal 1° gennaio 2027 e già disapplicata in ~60 province, con decadenza straordinaria al 31 dicembre 2026 — rischio concreto di perdita di diritti e domande respinte).

---

#### 3. `modulo-10-lavoro-disoccupazione` / `naspi-domanda` (`come-fare-domanda-naspi`) e modello collegato `naspi`
- **URL IT**: `/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi/` e `/modelli/naspi/`
- **URL EN pianificati**: `/en/guides/work-and-unemployment/how-to-apply-for-naspi/` e `/en/templates/naspi/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `prerequisites` e `steps` (lezione + kit): citano soltanto `"Perdita involontaria del lavoro"` e `"13 settimane di contributi negli ultimi 4 anni"`, senza menzionare il nuovo requisito introdotto dalla **Legge di Bilancio 2025 (L. 207/2024, art. 1, comma 171)**.
- **Cosa dice la fonte ufficiale**:
  - Secondo la **Circolare INPS n. 98 del 5 giugno 2025**, per le cessazioni involontarie dal 1° gennaio 2025 precedute nei **12 mesi precedenti** da dimissioni volontarie o risoluzione consensuale da un contratto a tempo indeterminato (salvo giusta causa, periodo protetto maternità/paternità o trasferimento >50 km), l'accesso alla NASpI richiede almeno **13 settimane di contribuzione maturate tra quelle dimissioni e il nuovo licenziamento/scadenza**.
  - Inoltre l'invio di `did` e l'attivazione su piattaforma **SIISL** (`siisl.lavoro.gov.it`, Messaggio INPS n. 4011/2024) seguono oggi l'iscrizione d'ufficio e il Patto di Attivazione Digitale entro 15 giorni dall'inizio prestazione.
- **URL fonti ufficiali controllate**:
  - https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html (HTTP 200)
  - https://lavoro.gov.it/temi-e-priorita/ammortizzatori-sociali/focus-on/indennita-disoccupazione/naspi/pagine/naspi (HTTP 200)
  - Circolare INPS n. 98/2025 (L. 207/2024)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (mancata segnalazione del requisito restrittivo delle 13 settimane successive a dimissioni volontarie nei 12 mesi precedenti — rischio di dimissioni e successiva perdita del diritto alla NASpI).

---

#### 4. `modulo-10-lavoro-disoccupazione` / `did-procedura-online` (`come-fare-did-online`) e modello collegato `did-cpi`
- **URL IT**: `/moduli/modulo-10-lavoro-disoccupazione/come-fare-did-online/` e `/modelli/did-cpi/`
- **URL EN pianificati**: `/en/guides/work-and-unemployment/online-availability-declaration-did/` e `/en/templates/did-cpi/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `did-procedura-online`: indirizza direttamente a `"https://myanpal.anpal.gov.it/"` (`steps[0]`, `officialLinksV2[0]`, `sources[0]` `anpal.gov.it/`).
  - Modello `did-cpi`: `"Entro 15 giorni recati al CPI"`.
- **Cosa dice la fonte ufficiale**:
  - L'**ANPAL è stata soppressa dal 1° marzo 2024**: sia `https://myanpal.anpal.gov.it/` sia `https://www.anpal.gov.it/` restituiscono **HTTP 502 Bad Gateway**.
  - Per i percettori di NASpI/DIS-COLL la DID e l'attivazione transitano ora dalla piattaforma **SIISL** (`https://siisl.lavoro.gov.it/`, HTTP 200) tramite il Patto di Attivazione Digitale (PAD) obbligatorio entro 15 giorni dall'inizio della fruizione, e i servizi ordinari sui portali regionali dei Centri per l'Impiego.
- **URL fonti ufficiali controllate**:
  - https://myanpal.anpal.gov.it/ (**HTTP 502**)
  - https://www.anpal.gov.it/ (**HTTP 502**)
  - https://siisl.lavoro.gov.it/ (**HTTP 200**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (portale primario indicato nella guida irraggiungibile HTTP 502 e omissione dell'adempimento obbligatorio online su SIISL entro 15 giorni).

---

#### 5. `modulo-10-lavoro-disoccupazione` / `cpi-iscrizione-guida` (`come-iscriversi-centro-impiego`)
- **URL IT**: `/moduli/modulo-10-lavoro-disoccupazione/come-iscriversi-centro-impiego/`
- **URL EN pianificato**: `/en/guides/work-and-unemployment/registering-at-the-job-centre/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `officialLinksV2[0]`: punta a `https://www.anpal.gov.it/centri-per-l-impiego`.
- **Cosa dice la fonte ufficiale**:
  - `https://www.anpal.gov.it/centri-per-l-impiego` restituisce **HTTP 502 Bad Gateway** (ANPAL soppressa). Il pulsante d'azione ufficiale della guida porta l'utente a un errore di rete.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (CTA ufficiale primaria `officialLinksV2[0]` non funzionante in HTTP 502).

---

#### 6. `modulo-10-lavoro-disoccupazione` / `tfr-orientamento` (`tfr-trattamento-fine-rapporto-come-funziona`) e `modulo-12-lavoro-diritti` / `tfr-controllo-guida` (`come-controllare-tfr`)
- **URL IT**: `/moduli/modulo-10-lavoro-disoccupazione/tfr-trattamento-fine-rapporto-come-funziona/` e `/moduli/modulo-12-lavoro-diritti/come-controllare-tfr/`
- **URL EN pianificati**: `/en/guides/work-and-unemployment/severance-pay-tfr-basics/` e `/en/guides/workers-rights/how-to-check-your-tfr/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `tfr-orientamento`: `"Entro 6 mesi dall'assunzione"`, `"Lasciar scadere i 6 mesi dall'assunzione senza compilare il modulo TFR2 (silenzio-assenso al fondo previsto dal contratto)"`.
  - `tfr-controllo-guida`: `officialLinksV2[0].url` (`https://www.inps.it/it/it/dettaglio-scheda.schede-servizi-e-strumenti.servizi.tfr-trattamento-di-fine-rapporto.html`).
- **Cosa dice la fonte ufficiale**:
  1. La **Legge di Bilancio 2026 (Legge n. 199/2025, art. 1, commi 204-205)** ha ridotto da **6 mesi a 60 giorni** il termine per la scelta esplicita sul conferimento del TFR per i nuovi assunti nel settore privato a decorrere dal **1° luglio 2026**, introducendo inoltre l'**adesione automatica** (con versamento sia del TFR sia dei contributi previsti dal CCNL). Indicare 6 mesi come regola universale induce il neoassunto a superare il nuovo termine dei 60 giorni.
  2. In `tfr-controllo-guida`, il link ufficiale `officialLinksV2[0]` restituisce **HTTP 404 Not Found**.
- **URL fonte controllata**: `https://www.inps.it/it/it/dettaglio-scheda.schede-servizi-e-strumenti.servizi.tfr-trattamento-di-fine-rapporto.html` (**HTTP 404**) + L. 199/2025 commi 204-205.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (nuovo termine legale di decadenza di 60 giorni dal 1° luglio 2026 non segnalato + link CTA INPS in 404).

---

#### 7. `modulo-10-lavoro-disoccupazione` / `malattia-certificato-telematico` e `modulo-12-lavoro-diritti` / `malattia-certificato-medico-guida`
- **URL IT**: `/moduli/modulo-10-lavoro-disoccupazione/malattia-lavoro-certificato-medico-inps/` e `/moduli/modulo-12-lavoro-diritti/guida-malattia-lavoro/`
- **URL EN pianificati**: `/en/guides/work-and-unemployment/sick-leave-and-electronic-certificate/` e `/en/guides/workers-rights/sick-leave-and-medical-certificate/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - Entrambe usano `officialLinksV2[0]` = `inpsCertificatiMalattia` (`https://www.inps.it/it/it/dettaglio-scheda.schede-servizi-e-strumenti.servizi.certificati-di-malattia-telematici-consultazione-per-i-lavoratori.html`).
  - `malattia-certificato-medico-guida` `commonErrors[1]`: cita `"(10-12 e 17-19 per i privati)"` (oggi unificate `10-12` e `17-19` anche per i dipendenti pubblici).
- **Cosa dice la fonte ufficiale**:
  - Il link `inpsCertificatiMalattia` (`officialSources.ts`) restituisce **HTTP 404 Not Found** in seguito alla migrazione del portale INPS: l'unico pulsante CTA di entrambe le guide è rotto.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (CTA ufficiale primaria di entrambe le guide in HTTP 404).

---

#### 8. `modulo-10-lavoro-disoccupazione` / `dis-coll-domanda` (`come-fare-domanda-dis-coll`)
- **URL IT**: `/moduli/modulo-10-lavoro-disoccupazione/come-fare-domanda-dis-coll/`
- **URL EN pianificato**: `/en/guides/work-and-unemployment/how-to-apply-for-dis-coll/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `summary` e `steps[0]`: `"Requisiti, termini e domanda sono sulla scheda INPS"`, `"Apri la scheda INPS della DIS-COLL"` (`inpsDisColl` sia in `officialLinksV2[0]` sia in `sources[0]`).
- **Cosa dice la fonte ufficiale**:
  - L'URL `inpsDisColl` (`https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.dis-coll-indennit-mensile-di-disoccupazione.html`) restituisce **HTTP 404 Not Found**! Poiché la lezione demanda esplicitamente requisiti, scadenza (68 giorni) e procedura a quella scheda, il link rotto blocca l'accesso all'informazione critica.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (scheda INPS primaria richiamata come unica fonte di requisiti e scadenza in HTTP 404).

---

#### 9. `modulo-12-lavoro-diritti` / `scelta-caf-patronato-sindacato` e `stage-tirocinio-diritti-guida`
- **URL IT**: `/moduli/modulo-12-lavoro-diritti/come-capire-serve-caf-patronato-sindacato/` e `/moduli/modulo-12-lavoro-diritti/diritti-stage-tirocinio/`
- **URL EN pianificati**: `/en/guides/workers-rights/caf-patronato-or-trade-union/` e `/en/guides/workers-rights/internship-minimum-rights/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - Rispettivamente `officialLinksV2[0]` = `inpsElencoPatronati` (`.../elenco-dei-patronati.html`) e `lavoroTirocini` (`.../politiche-attive-del-lavoro/Pagine/Tirocini.aspx`).
- **Cosa dice la fonte ufficiale**:
  - Entrambi i link CTA primari restituiscono **HTTP 404 Not Found** sui portali INPS e Ministero del Lavoro.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (unico link ufficiale CTA in HTTP 404 in entrambe le guide).

---

#### 10. Modelli `cedolare-secca` e `patente-crediti-cantieri`
- **URL IT**: `/modelli/cedolare-secca/` e `/modelli/patente-crediti-cantieri/`
- **URL EN pianificati**: `/en/templates/cedolare-secca/` e `/en/templates/construction-site-credit-licence/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `cedolare-secca`: sia `officialLinks[0]` (`cedolareSeccaAde`) sia `sources[0]` puntano a `.../infogen-cedolare-secca-affitti-agevolazioni`.
  - `patente-crediti-cantieri`: `officialLinks[0]` (`inlPatenteCrediti`) e `sources[0]` puntano a `https://www.ispettorato.gov.it/focus-patente-a-crediti/`.
- **Cosa dice la fonte ufficiale**:
  - Entrambi gli URL informativi dedicati restituiscono **HTTP 404 Not Found** (`servizi.ispettorato.gov.it/` per il rilascio patente è invece HTTP 200).
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (schede ufficiali primarie e pulsante informativo in HTTP 404).

---

### B. Note informative non bloccanti su lezioni e modelli Fase 2B pubblicati in inglese (`publishedEn: true`, gravità Media / Bassa)

1. **`modulo-13` / `contratto-affitto-controllo`, `registrazione-locazione`, `voltura-luce-gas`, `bonus-sociali-energia`, `residenza-senza-dimora` (Media)**: i vecchi campi `officialLinks[0]` (non resi in pagina; tutte le `sources` visibili sono invece **HTTP 200**) puntano a URL archiviati 404 su `agenziaentrate.gov.it`, `arera.it/it/consumatori/` e `interno.gov.it`. Tutte le regole e tempistiche (`4+4`, `3+2`, `30 giorni`, RLI Web, POD/PDR, via fittizia, bonus automatici ISEE) sono confermate. Nel riquadro *"For newcomers to Italy"* di `bonus-sociali-energia` aggiunte le soglie ISEE 2026 ARERA (9.796 € ordinario / 20.000 € con almeno 4 figli a carico).
2. **`modulo-13` / `subentro-utenze` (Media)**: `steps[1]` cita `"mercato libero o tutelato"`; dal 2024 il mercato tutelato gas (gennaio) e luce (luglio) è cessato per i clienti domestici ordinari, restando riservato ai soli **clienti vulnerabili** (mentre per l'energia elettrica esiste il Servizio a Tutele Graduali transitorio). Precisato nel riquadro contestuale EN citando ARERA senza modificare l'italiano (`officialLinks[0]` `arera.it/it/consumatori/subentro.htm` 404; `sources[0]` 200).
3. **`modulo-13` / `orientamento-sfratto` (Bassa)**: il *Fondo morosità incolpevole* (D.L. 102/2013) è stato rifinanziato con la Legge di Bilancio 2025 (10 M€ 2025 e 20 M€ 2026) ma la disponibilità effettiva dipende dai bandi regionali/comunali e dalle rimodulazioni 2026; precisato al lettore straniero.
4. **`modulo-13` / `bonus-affitto-comunali` (Bassa)**: `comuni-italiani.it/` risponde HTTP 428 ai client automatici (protezione bot); `mit.gov.it/` è HTTP 200. Contenuto confermato.
5. **`modulo-13` / `isee-documenti-necessari` (Bassa)**: procedura e regola dei due anni prima confermate (`servizi2.inps.it` HTTP 200). Segnalata nel riquadro contestuale EN l'esclusione fino a 50.000 € di BTP/buoni postali/libretti introdotta dal 2025.
6. **`modulo-13` / `imu-e-visura-dopo-trasloco` (Confermato)**: dismissione definitiva di Voltura 2.0 il `12 gennaio 2026` e passaggio a **Voltura catastale Web** confermati dal Provvedimento Agenzia delle Entrate del 27 marzo 2025; tutti i link **HTTP 200**.
7. **`modulo-10` / `dimissioni-telematiche-guida` e modello `dimissioni-telematiche` (Media)**: la guida italiana è confermata (`servizi.lavoro.gov.it/` HTTP 200); utile integrare in futura revisione IT la nuova disciplina delle **dimissioni per fatti concludenti** introdotta dall'art. 19 Legge 203/2024 (oltre 15 giorni di assenza ingiustificata o termine del CCNL). Precisato in `"For newcomers to Italy"`.
8. **`modulo-10` / `patto-servizio-personalizzato` (Bassa)**: obblighi di presentazione, sospensione/decadenza sanzionatoria e integrazione con piattaforma SIISL confermati (`inps.it/` HTTP 200).
9. **`modulo-12` / `documenti-colloquio-preparazione` (Media)**: `officialLinksV2[0]` (`europa.eu/europass/it`) è **HTTP 200**, ma `sources[0].url` (`anpal.gov.it/`) restituisce **HTTP 502** (ente soppresso nel 2024). Procedura di preparazione al colloquio confermata.
10. **Modello `volture-utenze` (Media)**: titolo `"Kit volture luce, gas, acqua"` ma `officialLinks[0]`/`sources[0]` rinviano a `areraBonusCome` (HTTP 200), che riguarda i bonus sociali automatici più che la procedura di voltura. Passi e documenti (POD/PDR, autolettura) confermati.

---

### C. Riepilogo copertura EN Fase 2B

- **`modulo-13-casa-residenza`**: **13 / 14** lezioni pubblicate in EN (`riscaldamento-zone-climatiche` esclusa per gravità Alta).
- **`modulo-20-sanita-territoriale`**: **12 / 13** lezioni pubblicate in EN (`invalidita-civile-orientamento` esclusa per gravità Alta; tutte e 12 le pubblicate con fonti **HTTP 200** confermate).
- **`modulo-10-lavoro-disoccupazione`**: **10 / 16** lezioni pubblicate in EN (`naspi-domanda`, `did-procedura-online`, `cpi-iscrizione-guida`, `tfr-orientamento`, `malattia-certificato-telematico`, `dis-coll-domanda` escluse per gravità Alta).
- **`modulo-12-lavoro-diritti`**: **4 / 8** lezioni pubblicate in EN (`tfr-controllo-guida`, `scelta-caf-patronato-sindacato`, `malattia-certificato-medico-guida`, `stage-tirocinio-diritti-guida` escluse per gravità Alta).
- **`busta-paga`**: **1 / 1** lezione pubblicata in EN (`busta-paga-basi`).
- **Modelli collegati Fase 2B**: **4 / 8** pubblicati in EN (`contratto-affitto`, `volture-utenze`, `naspi-com`, `dimissioni-telematiche`; esclusi `naspi`, `did-cpi`, `cedolare-secca`, `patente-crediti-cantieri`; `cambio-residenza` e `fse-scelta-medico` già pubblicati in Fase 2A).

---

## Fase 2C — Truffe, phishing, banche, aiuto e trasparenza (19 lezioni + 2 modelli collegati + confronto truffe)

### A. Discrepanze di gravità **Alta** (`publishedEn: false` finché l'italiano non viene aggiornato)

#### 1. `modulo-14-soldi-banche-truffe` / `bloccare-carta-clonata`
- **URL IT**: `/moduli/modulo-14-soldi-banche-truffe/bloccare-carta-clonata/`
- **URL EN pianificato**: `/en/guides/money-banking-and-scams/block-a-cloned-card/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `officialLinksV2[0]` (`bancaItaliaSicurezza`): `https://www.bancaditalia.it/compiti/sispaga-mercati/sicurezza-pagamenti/index.html`
  - `sources[0].url`: `https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-pagamenti-elettronici/index.html`
- **Cosa dice la fonte ufficiale**:
  - Entrambi gli URL della Banca d'Italia (unico pulsante CTA primario `officialLinksV2[0]` e unica fonte visibile `sources[0]`) restituiscono **HTTP 404 Not Found**. In un'emergenza di carta clonata l'utente non trova alcuna scheda attiva raggiungibile dalla lezione.
- **URL fonti ufficiali controllate**:
  - https://www.bancaditalia.it/compiti/sispaga-mercati/sicurezza-pagamenti/index.html (**HTTP 404**)
  - https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-pagamenti-elettronici/index.html (**HTTP 404**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (CTA ufficiale primaria e unica fonte della guida entrambi in HTTP 404).

---

#### 2. `modulo-14-soldi-banche-truffe` / `disconoscere-operazione-bancaria`
- **URL IT**: `/moduli/modulo-14-soldi-banche-truffe/disconoscere-operazione-bancaria/`
- **URL EN pianificato**: `/en/guides/money-banking-and-scams/dispute-an-unauthorised-bank-transaction/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `whenToDo` e `faqs[0].a`: `"Entro 60 giorni (o secondo i termini contrattuali) dalla ricezione dell'estratto conto"` / `"Entro 60 giorni dall'addebito..."`
  - `synthesis`: `"Hai diritto al rimborso immediato, al netto di un'eventuale franchigia di 50€."`
  - `timeToComplete`: `"1-2 ore per la pratica; fino a 30 giorni per il rimborso."`
- **Cosa dice la fonte ufficiale**:
  - Ai sensi del **D.Lgs. 11/2010** (recepimento PSD/PSD2, artt. 7, 11 e 12):
    1. Il termine massimo di legge per comunicare operazioni non autorizzate e ottenere rettifica è **13 mesi** dalla data dell'addebito (i termini contrattuali non possono comprimere questo termine per i consumatori, art. 7). Scrivere `"Entro 60 giorni"` rischia di dissuadere cittadini legittimati a chiedere il rimborso tra 2 e 13 mesi.
    2. L'**art. 11** obbliga il prestatore di servizi di pagamento a rimborsare l'importo **immediatamente e comunque al più tardi entro la fine della giornata operativa successiva** alla presa d'atto o notifica (non `"fino a 30 giorni"` — i 15 giorni lavorativi valgono per la risposta a un reclamo formale).
    3. L'**art. 12** esclude la franchigia fino a **50 €** se lo smarrimento/sottrazione/appropriazione indebita non poteva essere notato prima del pagamento o in assenza di autenticazione forte (SCA).
- **URL fonti ufficiali controllate**:
  - https://www.bancaditalia.it/ (D.Lgs. 11/2010 artt. 7, 11, 12; Direttiva UE 2015/2366 PSD2; Arbitro Bancario Finanziario HTTP 200)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (termini legali di decadenza, tempi di rimborso immediato e franchigia PSD2 riportati in modo errato o fuorviante rispetto al D.Lgs. 11/2010, con rischio di rinuncia al rimborso).

---

#### 3. `modulo-14-soldi-banche-truffe` / `salvare-prove-truffa-online`
- **URL IT**: `/moduli/modulo-14-soldi-banche-truffe/salvare-prove-truffa-online/`
- **URL EN pianificato**: `/en/guides/money-banking-and-scams/preserve-evidence-of-an-online-scam/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - `officialLinksV2[0]` (`psDenunceWeb`): `https://denunceviaweb.poliziadistato.it/`
- **Cosa dice la fonte ufficiale**:
  - `https://denunceviaweb.poliziadistato.it/` restituisce **HTTP 502 Bad Gateway** (il portale operativo aggiornato della Polizia di Stato è `https://denunceonline.poliziadistato.it/`, oltre al servizio segnalazioni `https://www.commissariatodips.it/segnalazioni/segnala-online/index.html`, entrambi HTTP 200).
- **URL fonte controllata**: `https://denunceviaweb.poliziadistato.it/` (**HTTP 502**)
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (unico link ufficiale CTA primario `officialLinksV2[0]` irraggiungibile in HTTP 502).

---

#### 4. Modelli `disconoscimento-operazioni-bancarie-frode` e `segnalazione-truffa-polizia-postale`
- **URL IT**: `/modelli/disconoscimento-operazioni-bancarie-frode/` e `/modelli/segnalazione-truffa-polizia-postale/`
- **URL EN pianificati**: `/en/templates/bank-fraud-chargeback/` e `/en/templates/online-scam-police-report/` (`publishedEn: false`)
- **Frase italiana attuale**:
  - Entrambi i modelli includono `'psDenunceWeb'` in `officialLinks` (`https://denunceviaweb.poliziadistato.it/`).
  - Inoltre `segnalazione-truffa-polizia-postale` `steps[2]` cita esplicitamente `"Puoi precompilare la denuncia su denunceWeb (Polizia)"`.
- **Cosa dice la fonte ufficiale**:
  - `https://denunceviaweb.poliziadistato.it/` restituisce **HTTP 502 Bad Gateway** (sostituito da `denunceonline.poliziadistato.it`, HTTP 200). In entrambi i modelli il pulsante di azione rinvia al portale in errore 502.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (pulsante di accesso ufficiale in errore HTTP 502 e istruzione testuale su portale dismesso).

---

### B. Note informative non bloccanti su lezioni pubblicate in inglese (`publishedEn: true`, gravità Media / Bassa)

1. **`phishing-bancario` / `phishing-bancario-riconoscere` (Media)**: `officialLinksV2[0]` (`commissariatoPs`) è **HTTP 200**, mentre `sources[0].url` (`https://www.commissariatodips.it/consigli/internet/phishing/index.html`) restituisce **HTTP 404** nella nuova struttura del Commissariato di PS Online. Regole anti-phishing, numeri verdi bancari e indicazioni di sicurezza confermate.
2. **`modulo-14` / `reagire-truffa-marketplace` (Media)**: `officialLinksV2[0]` (`psSegnalaOnline`) è **HTTP 200**, mentre `sources[0].url` (`https://www.commissariatodips.it/consigli/per-i-cittadini/acquisti-online/index.html`) restituisce **HTTP 404**. Passi operativi (salvataggio prove, segnalazione piattaforma e Polizia Postale) confermati.
3. **`modulo-14` / `reagire-bonifico-truffa` (Bassa)**: procedura di *recall*, denuncia tempestiva e nota sui tempi di risposta confermati. Precisato nel riquadro *"For newcomers to Italy"* il meccanismo obbligatorio **SEPA Verification of Payee (VoP)** (verifica gratuita nome-IBAN prima dell'autorizzazione, attiva dal 9 ottobre 2025).
4. **`modulo-14` / `contestare-pagamento-paypal` (Bassa)**: `paypalRisoluzioni` (`/auth/login`) restituisce HTTP 403 solo ai client automatici per protezione WAF; `paypal.com/it/webapps/mpp/buyer-protection` è **HTTP 200**. Finestra di **180 giorni** per contestazione e **20 giorni** per convertire in reclamo confermate; aggiunto nel riquadro *"For newcomers to Italy"* il dettaglio dei 30 giorni dalla consegna per oggetti non conformi e dell'attesa minima di 7 giorni prima dell'escalation ove applicabile.
5. **`modulo-14` / `truffa-trading-online` (Bassa)**: `consobTruffe` è **HTTP 200**. Precisato in `"For newcomers to Italy"` come verificare l'elenco dei siti oscurati CONSOB e l'albo dei consulenti finanziari (**OCF**).
6. **Nota terminologica sul confronto `truffe-come-riconoscerle` e su `phishing-bancario` (Bassa)**: in italiano i documenti citano `"numero verde di blocco"` / `"numero verde"`. Nelle versioni EN è stato reso con `"toll-free"` (mai `"freephone"`), in coerenza con le regole di qualità del progetto.

---

### C. Riepilogo copertura EN Fase 2C

- **`modulo-03-truffe-phishing`**: **6 / 6** lezioni pubblicate in EN (tutte le fonti **HTTP 200** confermate, salvo WAF Zendesk su `assistenza.pagopa.gov.it` già noto).
- **`modulo-03b-truffe-phishing`**: **3 / 3** lezioni pubblicate in EN (tutte le fonti **HTTP 200** confermate).
- **`phishing-bancario`**: **1 / 1** lezione pubblicata in EN (`phishing-bancario-riconoscere`).
- **`modulo-14-soldi-banche-truffe`**: **6 / 9** lezioni pubblicate in EN (`bloccare-carta-clonata`, `disconoscere-operazione-bancaria` e `salvare-prove-truffa-online` escluse per gravità Alta).
- **Modelli collegati Fase 2C**: **0 / 2** pubblicati (`disconoscimento-operazioni-bancarie-frode` e `segnalazione-truffa-polizia-postale` esclusi per gravità Alta).
- **Confronto truffe e pagine di fiducia Fase 2C**: `/en/comparisons/how-to-spot-scams/`, `/en/help/` e `/en/transparency/` pubblicati (`publishedEn: true`).

---

## Fase 3 — Blocchi 3A & 3B: Pagine di riferimento e Strumenti / Calcolatori

### A. Strumenti trattenuti in italiano per discrepanze di gravità **Alta** (`publishedEn: false`)

#### 1. `/tool/calcolo-stipendio-netto/` → `/en/tools/net-salary-calculator/`
- **Frase/codice italiano attuale**:
  - `StipendioNettoClient.tsx`: applica la vecchia aliquota IRPEF del **35%** sullo scaglione 28.001–50.000 € (`grossIrpef`) e riporta `"Scaglioni 23% / 35% / 43%"` nel testo, nella tabella e nei metadati.
- **Cosa dice la fonte ufficiale**:
  - La **Legge di Bilancio 2026 (Legge n. 199/2025)** ha ridotto la seconda aliquota IRPEF (28.001–50.000 €) dal **35% al 33%** a decorrere dal 1° gennaio 2026 (con riduzione massima fino a 440 €/anno e neutralizzazione oltre i 200.000 €). Simulare lo stipendio netto con il 35% sovrastima l'IRPEF fino a 440 €/anno.
- **URL fonti controllate**: `https://www.agenziaentrate.gov.it/`, Legge n. 199/2025.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (formula fiscale IRPEF 2026 non aggiornata).

#### 2. `/tool/calcolo-tredicesima/` → `/en/tools/thirteenth-month-pay-calculator/`
- **Frase/codice italiano attuale**:
  - `TredicesimaClient.tsx`: applica **35%** per lo scaglione medio (`incomeBracket === 'mid'`), calcola e promuove il toggle `"Bonus Natale fino a 100€ (D.L. 113 e 167/2024)"` anche in pagina 2026, e tutte e 3 le schede di fonti ufficiali in `page.tsx` (`50150.cedolino-della-pensione.html`, `noipa.mef.gov.it/cl/servizi/stipendi`, `mef.gov.it/focus/Bonus-Natale-lavoratori-dipendenti/`) restituiscono **HTTP 404**.
- **Cosa dice la fonte ufficiale**:
  - Il secondo scaglione IRPEF dal 2026 è sceso al **33%** (L. 199/2025). Inoltre il **Bonus Natale 100 €** del D.L. 113/2024 è stato una misura una tantum valida **solo per l'anno d'imposta 2024** e non è stato prorogato nel 2025 né nel 2026.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (aliquota IRPEF superata + calcolo di bonus scaduto dal 2024 + 3 fonti primarie INPS/NoiPA/MEF in HTTP 404).

#### 3. `/tool/trova-bonus/` → `/en/tools/benefits-finder/`
- **Frase/codice italiano attuale** (`src/data/tools/benefitsData.ts`):
  - **ADI**: imposta `maxIsee: 9360` (`"ISEE inferiore a 9.360€"`).
  - **SFL**: imposta `maxIsee: 6000` e `"350€ al mese"`.
  - **Bonus Sociale Bollette**: imposta `maxIsee: 9530`.
  - **6 link ufficiali rotti**: `inps.it` `50616` (AUU), `50091` (Asilo Nido), `50974` (ADI), `50973` (SFL), `50027` (Permessi 104) e `agenziaentrate.gov.it/.../detrazioni-canoni-locazione` restituiscono **HTTP 404**; `masaf.gov.it/focus-carta-dedicata-a-te-scadenze-utilizzo` restituisce **HTTP 502**.
- **Cosa dice la fonte ufficiale**:
  - Dal 2025–2026 la soglia ISEE massima per **ADI** e **SFL** è stata elevata a **10.140 €**, l'indennità mensile **SFL** è salita da `350 €` a **500 €/mese** e la soglia ordinaria ARERA del Bonus Sociale 2026 è **9.796 €**. Applicare i filtri 9.360/6.000/9.530 € esclude nuclei realmente aventi diritto.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (soglie ISEE/importi di ammissibilità superati + 7 portali ufficiali in errore 404/502).

#### 4. `/tool/trova-procedura/` → `/en/tools/procedure-finder/`
- **Frase/codice italiano attuale** (`src/data/tools/proceduresData.ts`):
  - I pulsanti CTA verso i portali ufficiali `spid.gov.it/tariffario-spid/`, `inps.it/.../50585.naspi-...html` e `cliclavoro.gov.it/Cittadini/Pagine/Dimissioni-Volontarie.aspx` restituiscono **HTTP 404 Not Found**.
  - La scheda `naspi-disoccupazione-inps` punta a `/modelli/naspi/` e omette il requisito delle **13 settimane di contribuzione successive a dimissioni volontarie nei 12 mesi precedenti** (L. 207/2024).
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (3 CTA governativi in HTTP 404 + omissione requisito di legge NASpI).

### B. Note non bloccanti Blocchi 3A & 3B (`publishedEn: true`, gravità Media / Bassa)

1. **`/en/glossary/` (`DID`) (Bassa)**: la voce `DID` cita ancora `"sul portale ANPAL o tramite i Centri per l'Impiego"`, mentre l'ANPAL è stata soppressa dal 1° marzo 2024 in favore di SIISL e dei portali CPI regionali (già segnalato in Fase 2B). Voce tradotta fedelmente.
2. **`/en/tools/electricity-cost-calculator/` (Bassa)**: lo slider mostra `"0,50 € (Mercato tutelato di picco)"`; dal luglio 2024 la maggior tutela elettrica è riservata ai clienti vulnerabili (`Servizio a Tutele Graduali` transitorio per gli altri domestici non ancora sul mercato libero). Stime kWh e consigli ENEA confermati; tutti gli altri link verificati HTTP 200.


---

## Fase 3 — Blocco 3D: Scadenze e Guide pilastro (tutte trattenute `publishedEn: false` per gravità Alta)

Tutti gli URL esterni presenti in `src/data/deadlines.ts` (21 URL) sono stati verificati con risposta HTTP 200 (fatta eccezione per il portale ISEE precompilato su `/isee-2027/` in HTTP 404). Tuttavia ogni pagina di questo blocco presenta discrepanze normative o di importo di gravità **Alta** rispetto alle disposizioni vigenti 2026–2027, tali da poter causare perdite economiche, mancati bonus, sanzioni tributarie o decadenze. Restano quindi tutte con `publishedEn: false` finché l'italiano non viene corretto.

#### 1. `/scadenze/` → `/en/deadlines/`
- **Frase/codice italiano attuale** (`src/data/deadlines.ts` + `src/app/(it)/scadenze/page.tsx`):
  - `secondo-acconto-imposte-2026` (`2026-11-30`) e `FAQS[3]`: *"Possibilità di rateizzazione in 5 rate (gennaio-maggio 2027) per persone fisiche con ricavi sotto i 170.000€."* / *"da gennaio a maggio dell’anno successivo con interesse del 4% annuo"*.
  - `secondo-acconto-imposte-2026` e `FAQS[0]`: *"Sanzione ordinaria del 30% sul non versato"* / *"0,1% per ogni giorno di ritardo fino al 14° giorno"* / *"Dal 15° al 30° giorno la sanzione passa all’1,5%"*.
  - `richiesta-bonus-natale-tredicesima` (`2026-12-10`): promuove il recupero a credito nella *"dichiarazione 730/2027"* di un bonus straordinario D.L. 113 e 167/2024.
  - `rottamazione-quater-settima-rata-2027`: definisce genericamente *"settima rata"* la scadenza del 28 febbraio 2027.
- **Cosa dice la fonte ufficiale**:
  - La rateizzazione in **5 rate gennaio–maggio** del secondo acconto IRPEF (< 170.000 €) è stata una misura **temporanea** valida solo per gli anni **2023 e 2024** (D.L. 145/2023 e D.L. 155/2024) e **non è stata prorogata** per il 2025/2026: l'acconto del 30 novembre non è rateizzabile.
  - Con la riforma delle sanzioni tributarie (**D.Lgs. n. 87/2024**, in vigore dal 1° settembre 2024), la sanzione ordinaria per omesso versamento è scesa dal 30% al **25%** (12,5% entro 90 giorni), il ravvedimento *sprint* è **0,0833%/giorno** (non 0,1%) e quello *breve* 15–30 giorni è **1,25%** (non 1,5%).
  - Il **Bonus Natale 100 €** è stato una misura una tantum valida **solo per dicembre 2024** (recuperabile nel 730/2025), non rinnovata per il 2026/2027.
  - Il 28 febbraio 2027 cade la **15ª rata** della Rottamazione-quater ordinaria (la **7ª rata** vale solo per i riammessi ex L. 15/2025; inoltre il 28/02/2027 è domenica e con i 5 giorni di tolleranza il termine slitta all'8 marzo 2027).
- **URL fonti controllate**: `https://www.agenziaentrate.gov.it/`, `https://www.agenziaentrateriscossione.gov.it/`, D.Lgs. 87/2024, D.L. 113/2024, L. 199/2025.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (rischio sanzioni per mancato versamento al 30 novembre, aliquote sanzionatorie errate e promozione di bonus scaduto dal 2024).

#### 2. `/scadenze/2027/` → `/en/deadlines/annual-calendar/`
- **Frase/codice italiano attuale** (`src/app/(it)/scadenze/2027/page.tsx`):
  - `FAQS_2027[2]`: indica *"28 febbraio 2027 (settima rata)"* per la Rottamazione-quater omettendo che per i piani ordinari è la **15ª rata** (7ª solo per i riammessi L. 15/2025).
  - Inoltre incorpora `<DeadlinesClient initialDeadlines={CIVIC_DEADLINES} ...>` che, selezionando "Tutte" o "Fine 2026", espone le schede 2026 con rateizzazione in 5 rate, sanzione al 30% e Bonus Natale 2026. Linka anche `/isee-2027` e `/bonus-2027`.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (numero rata errato per piani ordinari Quater e incorporamento diretto del dataset `CIVIC_DEADLINES`).

#### 3. `/bonus-2027/` → `/en/benefits-guide/`
- **Frase/codice italiano attuale** (`src/app/(it)/bonus-2027/page.tsx`):
  - **Bonus Sociali Luce, Gas e Acqua**: *"Fino a 9.530€ ISEE"*.
  - **Bonus Ristrutturazioni 2027**: *"36% su 48.000€ per seconde case"*.
  - **Bonus Asilo Nido**: *"elevato a 3.600€ per i secondi figli nati dal 2024 con fratellino under 10"*.
  - **Carta Cultura Giovani e Carta del Merito**: esposte come attive nel 2027 con soglia ISEE 35.000 € e voto 100.
  - **Assegno Unico**: *"fino a 17.090€ ISEE"* e minimo *"~57€"*.
- **Cosa dice la fonte ufficiale**:
  - La soglia ordinaria ARERA per i Bonus Sociali 2026 è **9.796 €** ISEE (non 9.530 €).
  - Il tetto massimo di spesa del Bonus Ristrutturazioni per unità immobiliare è **96.000 €** anche per le seconde case (non 48.000 €, che torna solo dal 2028 salvo ulteriori proroghe).
  - Dalla Legge di Bilancio 2025 (L. 207/2024), il Bonus Nido potenziato fino a **3.600 €/anno** per i nati dal 1° gennaio 2024 spetta **a prescindere dalla presenza di un fratello minore di 10 anni**.
  - Dal **1° gennaio 2027** Carta Cultura Giovani e Carta del Merito sono sostituite dalla nuova **Carta Valore** (senza limite ISEE né voto minimo, destinata a chi consegue il diploma entro i 19 anni).
  - Le soglie ISEE AUU rivalutate 2026 (Circolare INPS n. 7/2026) sono **17.468,51 €** (fascia massima, base 203,80 €/mese) e minimo **58,30 €/mese**.
- **URL fonti controllate**: `https://www.inps.it/`, ARERA, L. 207/2024, L. 199/2025.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (soglie ISEE/massimali errati, requisito inesistente su Bonus Nido e strumento cultura sostituito dal 2027).

#### 4. `/isee-2027/` → `/en/isee-guide/`
- **Frase/codice italiano attuale** (`src/app/(it)/isee-2027/page.tsx`):
  - Link CTA ufficiale INPS a fondo pagina (`https://www.inps.it/it/it/dettaglio-scheda.schede-servizio-strumento.schede-servizi.come-compilare-dsu-isee-precompilato.html`).
  - Omette la riforma dell'**ISEE 2026 per prestazioni familiari e di inclusione** (L. 199/2025, Messaggio INPS n. 102/2026) che innalza la franchigia sulla prima casa da 52.500 € a **91.500 €** (**120.000 €** nei capoluoghi di città metropolitana, più 2.500 € per figlio successivo al primo); riporta inoltre il minimo Assegno Unico a *"~57€"* anziché **58,30 €**.
- **Cosa dice la fonte ufficiale**:
  - L'URL del portale ISEE INPS citato nella pagina restituisce **HTTP 404 Not Found**.
  - La Legge di Bilancio 2026 ha modificato sensibilmente l'esclusione prima casa proprio per le prestazioni familiari collegate alla DSU.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (CTA ufficiale INPS in HTTP 404 + omissione della nuova franchigia prima casa 91.500/120.000 €).

#### 5. `/pensioni-2027/` → `/en/pensions-guide/`
- **Frase/codice italiano attuale** (`src/app/(it)/pensioni-2027/page.tsx`):
  - Elenca **Quota 103** (`62 anni + 41 contributi`) e **Opzione Donna** come canali di pensionamento attivi nel **2027**.
  - Indica APE Sociale a `63 anni e 5 mesi` e scrive *"Fino al 31 dicembre 2026 i requisiti contributivi sono rimasti bloccati rispetto all’adeguamento alla speranza di vita"* senza indicare l'incremento previsto dal 2027.
- **Cosa dice la fonte ufficiale**:
  - La **Legge di Bilancio 2026 (L. 199/2025)** e la **Circolare INPS n. 19/2026** **non hanno prorogato** né Quota 103 né Opzione Donna: possono accedervi solo i lavoratori che avevano già **cristallizzato** i requisiti rispettivamente entro il 31 dicembre 2025 (Quota 103) ed entro il 31 dicembre 2024 (Opzione Donna).
  - Dal **1° gennaio 2027** entra in vigore il primo scatto legato alla speranza di vita (+1 mese, portando tra l'altro l'APE Sociale prorogata a **63 anni e 6 mesi**).
- **URL fonti controllate**: `https://www.inps.it/`, L. 199/2025, Circolare INPS n. 19/2026.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (indicare canali non prorogati come attivi nel 2027 espone al rischio di dimissioni volontarie senza diritto alla pensione).

#### 6. `/guide/f24-acconti/` → `/en/tax-guides/f24-tax-payments/`
- **Frase/codice italiano attuale** (`src/app/(it)/guide/f24-acconti/page.tsx`):
  - `FAQS[1]`: presenta come attualmente attiva la *"rateizzazione del secondo acconto in 5 rate mensili (gennaio-maggio, interesse 4%)"* per partite IVA fino a 170.000 €, affermando *"Non è necessaria alcuna comunicazione preventiva: basta compilare il primo F24 a gennaio"*.
  - `FAQS[2]` e testo Previsionale: riportano sanzioni del **30%**, **0,1%/giorno** (sprint), **1,5%** (15–30 gg) e **1,67%** (31–90 gg).
- **Cosa dice la fonte ufficiale**:
  - La proroga in 5 rate gennaio–maggio non è stata rinnovata oltre il 2024: il secondo acconto del 30 novembre si versa in un'unica soluzione entro il **30 novembre**.
  - Dal 1° settembre 2024 (**D.Lgs. 87/2024**), le sanzioni sono: **25%** ordinaria (12,5% entro 90 gg), **0,0833%/giorno** sprint (1–14 gg), **1,25%** breve (15–30 gg) e **1,3889% / 1,39%** intermedio (31–90 gg).
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (differimento F24 inesistente che porta a saltare la scadenza del 30 novembre e aliquote sanzionatorie abrogate dal 2024).

#### 7. `/guide/rateizzazione-cartelle/` → `/en/tax-guides/tax-bill-instalments/`
- **Frase/codice italiano attuale** (`src/app/(it)/guide/rateizzazione-cartelle/page.tsx`):
  - Tabella riga 2 (`Ordinaria documentata`, `Oltre 120.000 €`): *"Fino a 72-84 rate mensili"* e *"Invio telematico modello RS via PEC"*.
  - Tabella riga 3 (`Straordinaria`): espone separatamente il vecchio schema fino a 120 rate (`"Rata > 20% reddito ISEE o indice Alfa < 0,8"`).
- **Cosa dice la fonte ufficiale**:
  - In base al **D.Lgs. 110/2024** (in vigore dal 1° gennaio 2025) e alla nuova modulistica **AdER**, il **Modello RS** si usa **esclusivamente** per istanze *a semplice richiesta* fino a **120.000 €** (84 rate nel 2025–2026, 96 nel 2027–2028).
  - Per i debiti **oltre 120.000 €** (o fino a 120.000 € chiedendo piani più lunghi fino a 120 rate), l'istanza è *documentata* e consente **fino a 120 rate mensili** tramite **Modello RDF** (persone fisiche/ditte semplificate con ISEE) o **Modello RDG** (società ed enti con indici di liquidità e Alfa), non *"72-84 rate con modello RS"*.
- **URL fonti controllate**: `https://www.agenziaentrateriscossione.gov.it/`, D.Lgs. 110/2024, DM 27/12/2024.
- **Data del controllo**: `2026-12-12`
- **Gravità**: **Alta** (modulistica errata — inviare Modello RS oltre 120.000 € causa rigetto — e durata massima sottostimata a 72–84 rate invece di 120).

#### 8. `/guide/` → `/en/tax-guides/`
- **Motivazione**: L'indice ospita esclusivamente le 2 guide `/guide/rateizzazione-cartelle/` e `/guide/f24-acconti/` (entrambe trattenute per gravità Alta) e riproduce nella card di F24 il riferimento alla *"rateizzazione in 5 rate"* non più in vigore. Resta `publishedEn: false`.

---

## Fase 3 — Blocco 3E: Moduli tematici (`23`, `25`, `27`, `28`, `29`, `30`) e Modelli collegati

### 1. `modulo-23-bonus-isee` (9/13 lezioni pubblicate; 4 trattenute `publishedEn: false`)

1. **`bonus-nido` (`Bonus Asilo Nido`) — Gravità Alta**: L'unico link fonte presente (`https://www.inps.it/it/it/dettaglio-scheda/29207.html`) restituisce **HTTP 404 Not Found**.
2. **`carta-acquisti-guida` (`Carta acquisti`) — Gravità Alta**: Il pulsante ufficiale CTA `officialLinksV2[0]` (`inpsCartaAcquisti`: `.../49714.carta-acquisti.html`) per scaricare la modulistica INPS restituisce **HTTP 404 Not Found**; inoltre indica `"circa 8.000€"` a fronte del limite ISEE 2026 rivalutato a **8.230,81 €** (e 10.974,42 € per redditi over 70).
3. **`adi-sfl-orientamento` (`ADI e SFL: orientamento base`) — Gravità Alta**: Indica ancora soglie non aggiornate (**ISEE ADI 9.360 €** e **SFL 350 €/mese**), mentre dal 2025–2026 il limite ISEE per ADI e SFL è stato elevato a **10.140 €** e l'assegno mensile **SFL** è salito a **500 €/mese**; inoltre l'URL fonte INPS (`56942.html`) e i pulsanti `officialLinksV2` (`inpsAdi`, `inpsSfl`) restituiscono **HTTP 404**.
4. **`differenze-tipi-isee` (`Tipi di ISEE: quale ti serve?`) — Gravità Alta**: L'unico URL fonte presente (`https://www.inps.it/it/it/dettaglio-scheda/21760.html`) restituisce **HTTP 404 Not Found** e la classificazione omette il nuovo ISEE per specifiche prestazioni familiari e per l'inclusione introdotto dalla L. 199/2025.

### 2. `modulo-25-fisco-cittadini` (9/11 lezioni pubblicate; 2 trattenute `publishedEn: false`)

1. **`appuntamento-agenzia-entrate` (`Come prenotare appuntamento Agenzia Entrate`) — Gravità Alta**: L'URL fonte citato (`.../prenotazione-appuntamenti`, utilizzato anche nella voce `adePrenotazione`) restituisce **HTTP 404 Not Found**.
2. **`secondo-acconto-imposte-f24` (`Secondo acconto imposte: scadenza 30 novembre e rate F24`) — Gravità Alta**: Presenta come opzione attiva per partite IVA fino a 170.000 € la rateizzazione *"in 5 rate da gennaio a maggio 2027"*, mentre tale rinvio è stato in vigore solo per i periodi 2023–2024 e **non è stato prorogato** per il 2025/2026.
- *Nota non bloccante (Bassa)*: **`ravvedimento-operoso-orientamento`** (corretto e coerente nel rinviare alle aliquote correnti sul portale AdE); nel riquadro *"For newcomers to Italy"* è stata segnalata la riduzione delle sanzioni ordinarie introdotta dal D.Lgs. 87/2024.

### 3. `modulo-27-pensioni-previdenza` (10/10 lezioni pubblicate `publishedEn: true`)

- *Note non bloccanti (Media / Bassa)*:
  1. **`pensione-vecchiaia-vs-anticipata` (Media)**: il testo segnala in via generale *"finestra di cinque mesi"* nel 2026 per la pensione anticipata ordinaria. Sulle fonti INPS, la finestra progressiva di 5 mesi nel 2026 (7 nel 2027, 9 nel 2028) riguarda specificamente le ex-Casse del pubblico impiego (CPDEL, CPS, CPI, CPUG), mentre per i dipendenti privati AGO la finestra ordinaria resta di 3 mesi. Precisato nel riquadro *"For newcomers to Italy"*.
  2. **`domanda-pensione-inps` (Bassa)**: i due pulsanti principali (`inpsPensioneVecchiaia`, `inpsFascicoloPrevidenziale`) e le fonti primarie rispondono HTTP 200; il solo 3° link accessorio elenco patronati (`inpsElencoPatronati`) restituisce HTTP 404 (segnalato nel riquadro informativo).
  3. **`cedolino-pensione-tredicesima-dicembre`** e **`notifiche-send-indebiti-ricongiunzione`**: tutti gli importi 2026 (`7.954,05 €`, `8.108,99 €`, `11.931,08 €`, `23.862,15 €`, `154,94 €`) e i Messaggi INPS `3923/2026`, `3801/2026` e `3900/2026` verificati con risposta HTTP 200.

### 4. `modulo-28-cartelle-riscossione` (7/8 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`rateizzare-cartelle-ader` (`Come rateizzare una cartella`) — Gravità Alta**: Al passo 4 indica *"per importi oltre 120.000€: modello RS via PEC ... con ISEE o indici di liquidità (fino a 120 rate straordinarie)"*. In base al D.Lgs. 110/2024 e alle istruzioni AdeR, il **Modello RS** riguarda esclusivamente la rateizzazione *su semplice richiesta* (fino a **120.000 €**), mentre le richieste documentate oltre 120.000 € o fino a 120 rate richiedono il **Modello RDF** (persone fisiche/ditte individuali in semplificata con ISEE) o **Modello RDG** (società e altri soggetti con indici di liquidità/Alfa).
- *Tutte le altre 7 lezioni del modulo (incluse `rottamazione-quinquies-orientamento` e `rottamazione-quater-sesta-rata-tolleranza`)* hanno superato le verifiche con fonti AdE / AdeR / FiscoOggi tutte HTTP 200.

### 5. `modulo-29-partita-iva-forfettario` (7/8 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`concordato-preventivo-biennale-cpb` (`Concordato Preventivo Biennale: regole e scadenza al 2 novembre`) — Gravità Alta**: Presenta il CPB 2026–2027 come *"Patto biennale con il fisco per forfettari e partite IVA"*. L'**art. 7 del D.Lgs. 81/2025** ha abrogato l'accesso al CPB per i contribuenti in regime forfettario già dal periodo d'imposta 2025 (resta riservato ai soli soggetti ISA); inoltre la finestra di adesione scaduta il 2 novembre 2026 risulta chiusa.
- *Tutte le altre 7 lezioni del modulo (inclusa `fatturazione-elettronica-specifiche-1-10`: D.Lgs. 10/2026, schemi XSD 1.2.4 / 1.0.3 e codice RF21 dall'11 gennaio 2027)* sono verificate con fonti AdE / InfoCamere / INPS tutte HTTP 200.

### 6. `modulo-30-catasto-imu-successioni` (5/5 lezioni pubblicate `publishedEn: true`)

- Nessun problema bloccante: tutte e 5 le lezioni (`visura-catastale-online`, `imu-orientamento`, `successione-telematica-ade`, `voltura-catastale-web-2026`, `dati-catastali-per-atti`) e le rispettive fonti ufficiali AdE / MEF / INPS hanno superato il controllo con risposta HTTP 200 (incluso il ritiro di Voltura 2.0 dal 12 gennaio 2026 con passaggio a *Voltura catastale Web*).

### 7. Modelli Fase 3 (16 modelli pubblicati `publishedEn: true`; 5 trattenuti `publishedEn: false`) e Confronti

- **16 modelli tradotti e pubblicati**: `isee-dsu-mini`, `assegno-unico`, `bonus-sociali`, `730-precompilato`, `730-1-otto-cinque-due`, `redditi-pf`, `certificazione-unica`, `delega-inps`, `domanda-pensione-inps`, `ape-sociale-2026`, `estratto-contributivo`, `cartelle-ader`, `aprire-partita-iva`, `visura-catastale`, `successione-telematica`, `saldo-imu-calcolo-f24` (verificate tutte le fonti HTTP 200 e i moltiplicatori IMU 1,05 / 160 / 140 / 80 / 65 / 55 + codici tributo F24 `3918`/`3912`/`3916`).
- **5 modelli trattenuti (`publishedEn: false`)**:
  1. **`assegno-inclusione` — Gravità Alta**: il link primario `inpsAdiScheda` restituisce **HTTP 404 Not Found**.
  2. **`carta-dedicata-a-te` — Gravità Alta**: il link INPS DSU citato (`.../come-compilare-dsu-e-richiedere-isee-50125...`) restituisce **HTTP 404 Not Found**.
  3. **`rateizzazione-ader` — Gravità Alta**: collegato alla lezione trattenuta `modulo-28/rateizzare-cartelle-ader` (indicazione generica sui modelli oltre 120.000 €, in attesa dell'allineamento D.Lgs. 110/2024 ai modelli RDF/RDG).
  4. **`esenzione-canone-rai-non-detenzione` — Gravità Alta**: la fonte secondaria ufficiale RAI (`https://www.canone.rai.it/Ordinari/Esonero.aspx`) restituisce **HTTP 404 Not Found**.
  5. **`bonus-natale-100-euro` — Gravità Alta**: presenta per la dichiarazione dei redditi / NoiPA 2026 una misura straordinaria introdotta per la sola tredicesima 2024 (D.L. 167/2024, non prorogata) e il link procedurale NoiPA (`https://noipa.mef.gov.it/cl/servizi/indennita-bonus-natale`) restituisce **HTTP 404 Not Found**.
- **Confronto `/confronti/` — Card `fondo-pensione-vs-etf` trattenuta da `/en/comparisons/` (Gravità Alta)**:
  - La pagina italiana `/confronti/` (`src/app/(it)/confronti/page.tsx`) indica per i fondi pensione la *"deducibilità IRPEF fino a 5.164,57€/anno"*, ma la **Legge di Bilancio 2026 (L. 199/2025)** ha elevato il limite annuo ordinario di deducibilità fiscale a **5.300 €/anno** dal 1° gennaio 2026 (2.650 € / 7.950 € per prima occupazione post-2007). Le altre due card fiscali (`modello-730-vs-redditi` e `forfettario-vs-ordinario`) sono state aggiunte a `/en/comparisons/`.

---

## Fase 4 — Blocco 4A: Emergenze, Sicurezza digitale, Account, Privacy Smartphone e Casa Digitale

### 1. `modulo-01-primo-soccorso` (2/2 lezioni pubblicate `publishedEn: true`)

- Nessun problema rilevato (`commissariatodips.it`, `acn.gov.it`, `psSegnalaOnline` verificati HTTP 200).

### 2. `modulo-01b-primo-soccorso` (0/3 lezioni pubblicate — modulo trattenuto `publishedEn: false`)

1. **`doxxing-sos` — Gravità Media/Alta**: la fonte istituzionale italiana per l'esercizio dei diritti GDPR (`https://www.garanteprivacy.it/diritti`) restituisce **HTTP 404 Not Found**.
2. **`sim-swap-sos` — Gravità Alta**: l'unico URL fonte presente (`https://www.commissariatodips.it/notizie/articolo/sim-swap-la-truffa-dello-scambio-della-sim/index.html`) restituisce **HTTP 404 Not Found**.
3. **`email-hacked-sos` — Gravità Alta**: l'unico URL fonte presente (`https://support.google.com/accounts/answer/6294827`) restituisce **HTTP 404 Not Found**.

### 3. `telefono-rubato` (0/1 lezioni pubblicate — modulo trattenuto `publishedEn: false`)

1. **`telefono-rubato-primi-passi` — Gravità Alta**: il pulsante ufficiale CTA primario (`officialLinksV2[0]`: `psDenunceWeb` -> `https://denunceviaweb.poliziadistato.it/`) restituisce **HTTP 502 Bad Gateway** (sostituito da `https://denunceonline.poliziadistato.it/`).

### 4. `modulo-02-account-security` (2/3 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`password-strategy` (`Come creare password sicure`) — Gravità Media**: l'unico URL fonte presente (`https://www.acn.gov.it/cittadini/consigli-utili`) restituisce costantemente **HTTP 403 Forbidden** (percorso non più attivo sul portale ACN, mentre il solo `acnHome` risponde 200). Trattenuta in attesa di aggiornamento al link ACN attivo.

### 5. `modulo-02b-account-security` (2/3 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`data-breach-response` (`Data Breach: Se i tuoi dati sono stati rubati`) — Gravità Media**: la fonte istituzionale italiana citata (`https://www.garanteprivacy.it/temi/data-breach`) restituisce **HTTP 404 Not Found** (`haveibeenpwned.com` risponde 200). Trattenuta in attesa di aggiornamento della pagina del Garante Privacy.

### 6. `modulo-04-sextortion-ricatti` (2/4 lezioni pubblicate; 2 trattenute `publishedEn: false`)

1. **`sextortion-what-is` — Gravità Media/Alta**: l'URL primario Polizia di Stato (`https://www.poliziadistato.it/articolo/116259074a38f3d640989052`) restituisce **HTTP 404 Not Found** (`garanteprivacy.it/revengeporn` è stato inoltre sostituito da `/temi/revengeporn`).
2. **`paying-blackmail-risks` — Gravità Alta**: l'unico URL fonte presente (`https://www.commissariatodips.it/consigli/per-i-genitori/adescamento-online/sextortion/index.html`) restituisce **HTTP 404 Not Found**.

### 7. `modulo-04b-sextortion-ricatti` (1/2 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`catfishing-indicators` (`Catfishing: Riconoscere le "Esche"`) — Gravità Alta**: l'unico URL fonte presente (`https://www.commissariatodips.it/approfondimenti/identita-digitale/index.html`) restituisce **HTTP 404 Not Found**.

### 8. `modulo-06-stalking-doxxing` (3/4 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`ex-partner-shared-accounts` (`Ex partner e account condivisi`) — Gravità Media**: l'unico URL fonte presente (`https://ssd.eff.org/module/privacy-strategies-survivors-domestic-violence`) restituisce **HTTP 404 Not Found**.
- *Nota non bloccante (Bassa)*: **`risorse-1522-rete-antiviolenza-sostegni`** — tutte le fonti ufficiali (`1522.eu`, `pariopportunita.gov.it`, `giustizia.it`) e i riferimenti normativi (`art. 24 D.Lgs. 80/2015`, `art. 76 co. 4-ter D.P.R. 115/2002`) sono verificati **HTTP 200**. Nel riquadro *"For newcomers to Italy"* è stato precisato l'aggiornamento 2026 dell'importo INPS del **Reddito di Libertà** a **530 €/mese** (Circolare INPS n. 44/2026).

### 9. `modulo-06b-stalking-doxxing` (2/3 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`unwanted-tracker-detection` (`AirTag e tracker sconosciuti`) — Gravità Media**: la fonte Android (`https://support.google.com/android/answer/13659628`) restituisce **HTTP 404 Not Found**; resta valida la fonte Apple (`support.apple.com/it-it/102146`), che risponde **HTTP 429** ai controlli automatici (rate limit anti-bot, pagina esistente). Lezioni `cyberstalking-legal-steps` e `spyware-check-guide` pubblicate: fonti `interno.gov.it` e `stopstalkerware.org` verificate HTTP 200.

### 10. `modulo-07-privacy-smartphone` (1/2 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`app-permissions-audit` (`Permessi App: chi sta spiando?`) — Gravità Media/Alta**: l'unica fonte (`https://www.gpdp.it/temi/smartphone-e-tablet`, alias di `https://www.garanteprivacy.it/temi/smartphone-e-tablet`) restituisce **HTTP 404 Not Found / timeout**. Lezione `public-private-choice` pubblicata con fonte `help.instagram.com/116024195217477` verificata HTTP 200.

### 11. `modulo-07b-privacy-smartphone` (3/3 lezioni pubblicate `publishedEn: true`)

- Nessun problema bloccante: `support.google.com/android/answer/9431959`, `support.google.com/android/answer/6160491`, `support.apple.com/it-it/102431` (quest'ultima con **HTTP 429** anti-bot, pagina esistente), `acn.gov.it` e `garanteprivacy.it` verificati. Contenuti (permessi, Lost Mode, Find My Device) tradotti senza modificare i fatti italiani.

### 12. `modulo-24-casa-digitale` (4/4 lezioni pubblicate `publishedEn: true`)

- Nessun problema bloccante: `acn.gov.it` e `garanteprivacy.it` rispondono **HTTP 200**. I valori tecnici citati (WPA3/WPA2-AES, passphrase da 14 caratteri, indirizzo di esempio `192.168.1.1`, rete ospiti/VLAN, revoca account) sono linee guida generali e non richiedono aggiornamenti normativi.

### 13. `modulo-15-sicurezza-avanzata` (16/19 lezioni pubblicate; 3 trattenute `publishedEn: false`)

1. **`backup-3-2-1` (`Backup 3-2-1 spiegato semplice`) — Gravità Media**: il dominio `https://www.cert.agid.gov.it/` restituisce **NXDOMAIN** (non esiste più); di conseguenza anche la fonte `.../news/perche-e-importante-fare-il-backup/` e `officialLinks[0]` sono irraggiungibili. Trattenuta in attesa di sostituzione con una pagina ACN attiva sul backup.
2. **`pulizia-sessioni-digitale` (`Pulizia sessioni Google/Apple/Meta`) — Gravità Media**: la fonte `https://www.garanteprivacy.it/home/doveri/sicurezza` restituisce **HTTP 000/404** (pagina rimossa); la sezione padre `https://www.garanteprivacy.it/home/doveri` risponde **HTTP 200** ed è un candidato per la sostituzione. Trattenuta in attesa dell'aggiornamento del link nei contenuti italiani.
3. **`verifica-mail-falsa` (`Verifica mail falsa`) — Gravità Media/Alta**: la fonte `https://www.poliziadistato.it/articolo/phishing--come-difendersi` restituisce **HTTP 404 Not Found**. Trattenuta in attesa di un URL Polizia di Stato attivo sul phishing.
- *Le altre 16 lezioni sono state tradotte senza modificare i fatti italiani*. Fonti verificate **HTTP 200**: `acn.gov.it`, `garanteprivacy.it`, `fidoalliance.org/passkeys/`, `safety.google/`, `stopstalkerware.org/`, `commissariatodips.it/`, `1522.eu/`. I link `support.apple.com` e `safety.google/authentication/passkey/` rispondono a volte con rate limit (429) ai controlli automatici, ma le pagine sono attive.
- *Nota non bloccante (Bassa)*: nelle lezioni `dns-sicuro-vpn` e `browser-privacy-settings` i fornitori citati (Cloudflare `1.1.1.1`, Google `8.8.8.8`, Quad9) sono esempi tecnici, non raccomandazioni commerciali; i valori sono rimasti identici all'italiano.

---

## Fase 4 — Blocco 4B: Famiglia, Minori, Scuola, Anziani e Disabilità

### 14. `modulo-05-grooming-minori` (0/2 lezioni pubblicate — modulo trattenuto `publishedEn: false`)

1. **`grooming-phases` — Gravità Media/Alta**: entrambe le fonti restituiscono **HTTP 404**: `https://www.savethechildren.it/blog-notizie/adescamento-online-cos-e-e-come-proteggere-i-bambini` e `https://www.commissariatodips.it/consigli/per-i-genitori/adescamento-online/index.html`.
2. **`gaming-grooming-safety` — Gravità Media/Alta**: l'unica fonte (`https://www.savethechildren.it/blog-11/grooming-adescamento-online-minori-cosa-e-come-prevenirlo`) restituisce **HTTP 404**.
- Nota: le home `savethechildren.it` e `commissariatodips.it` rispondono 200, ma le pagine specifiche sono state rimosse; servono nuovi URL prima di tradurre.

### 15. `modulo-05b-grooming-minori` (0/2 lezioni pubblicate — modulo trattenuto `publishedEn: false`)

1. **`grooming-indicators-kids` — Gravità Media/Alta**: l'unica fonte (`https://www.savethechildren.it/blog-11/cos-e-il-grooming-e-come-proteggere-i-bambini`) restituisce **HTTP 404**.
2. **`child-fear-silent-crisis` — Gravità Media/Alta**: l'unica fonte (`https://azzurro.it/cyberbullismo-e-pericoli-online/`) restituisce **HTTP 404** (la home `azzurro.it` risponde 200).

### 16. `modulo-08-scuola-famiglia` (10/13 lezioni pubblicate; 3 trattenute `publishedEn: false`)

1. **`parental-control-setup` — Gravità Media/Alta**: l'unica fonte (`https://www.commissariatodips.it/consigli/per-i-genitori/index.html`) restituisce **HTTP 404**.
2. **`grooming-scuola` — Gravità Media/Alta**: l'unica fonte (`https://www.commissariatodips.it/consigli/per-i-genitori/adescamento-online-grooming/index.html`) restituisce **HTTP 404**.
3. **`bullismo-protocollo-scuola` — Gravità Media/Alta**: l'unica fonte (`https://www.miur.gov.it/bullismo-e-cyberbullismo`) restituisce **HTTP 404**.
- *Le altre 10 lezioni sono tradotte*. Fonti verificate **HTTP 200**: `generazioniconnesse.it` (home e `/site/it/sexting/`), `unica.istruzione.gov.it/it/orientamento/iscrizioni`, `istruzione.it/pagoinrete/`, `miur.gov.it/libri-di-testo`, `anci.it`, `garanteprivacy.it/cyberbullismo`, `garanteprivacy.it/temi/minori`, `garanteprivacy.it/home/modulistica-e-servizi-online`, `aiditalia.org`.
- *Nota non bloccante (Bassa)*: i moduli 08 e 08b riprendono in parte temi già presenti in `modulo-16` e `modulo-05`; le fonti Garante Privacy restano valide, mentre le pagine Polizia Postale e Save the Children citate nei moduli 05/05b sono state rimosse dal sito.
- *Differenziazione EN (Bassa)*: `privacy-foto-minori` (modulo 08) resta la lezione operativa su consenso di entrambi i genitori, metadati e foto di compagni; `sharenting-risks` (modulo 08b) è stata riscritta come lezione sul fenomeno e sull'identità digitale già pubblicata, con audit dei post passati e ascolto del minore. I testi EN non sono più quasi duplicati.

### 17. `modulo-08b-scuola-famiglia` (1/2 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`family-digital-agreement` (`Patto digitale di famiglia`) — Gravità Media**: l'unica fonte (`https://www.savethechildren.it/blog-11/regole-uso-smartphone-minori-modello-patto-digitale`) restituisce **HTTP 404**. Trattenuta in attesa di un modello ufficiale attivo (la lezione `digital-pact-family` del modulo 08 resta pubblicata con la fonte `generazioniconnesse.it`, HTTP 200).
- **`sharenting-risks`** pubblicata: fonte `https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/9933519` verificata **HTTP 200**.

### 18. `modulo-16-famiglia-minori` (5/6 lezioni pubblicate; 1 trattenuta `publishedEn: false`)

1. **`parental-control-realistico` — Gravità Media/Alta**: la fonte primaria AGCOM (`https://www.agcom.it/sistemi-di-parental-control`) restituisce **HTTP 404**. La seconda fonte (`https://www.acn.gov.it/`) risponde 200 ma non copre il vademecum AGCOM, quindi la lezione resta in italiano.
2. **`ricatto-sessuale-minori` — Gravità Bassa (non bloccante)**: la lezione è pubblicata. Le due `sources` (home `commissariatodips.it` e `garanteprivacy.it/temi/cyberbullismo`) rispondono **HTTP 200**, ma il campo legacy `officialLinks[0]` (`commissariatodips.it/notizie/articolo/sextortion-e-minori-come-difendersi/index.html`) restituisce **HTTP 404**. Il campo non viene reso nelle pagine EN.
3. **`cyberbullismo-24-ore` — Gravità Bassa (non bloccante)**: le `sources` (`miur.gov.it/` e `gazzettaufficiale.it/.../17G00085/sg`) rispondono **HTTP 200**; il legacy `officialLinks[0]` (`miur.gov.it/bullismo-e-cyberbullismo`) è 404 e non viene reso.
- *Le 5 lezioni pubblicate sono tradotte*. Fonti verificate **HTTP 200**: `miur.gov.it`, `gazzettaufficiale.it`, `garanteprivacy.it/temi/cyberbullismo`, `generazioniconnesse.it`, `pegi.info/it`, `garanteprivacy.it/home/docweb/-/docweb-display/docweb/9886364`, `commissariatodips.it` (home e `/segnalazioni/index.html`), `1522.eu` (home e mappa centri), `114.it`, `pariopportunita.gov.it`.
- *Nota non bloccante (Bassa)*: `sharenting-rischi` del modulo 16 e `sharenting-risks` del modulo 08b hanno ora tagli diversi (la prima è una panoramica sintetica, la seconda è un approfondimento sul fenomeno), ma condividono alcune regole di base perché derivano dalla stessa fonte Garante Privacy.

### 19. `modulo-32-famiglia-avanzata` (6/6 lezioni pubblicate)

- Tutte le fonti ufficiali rispondono **HTTP 200** (verificate il 13 dicembre 2026):
  - `inps.it` — scheda congedo parentale (50583), scheda congedo di paternità obbligatorio, news Assegno unico 2026, scheda AUU (55984), circolare n. 106 del 16 ottobre 2026;
  - `salute.gov.it` — tema DAT, FAQ DAT e banca dati nazionale DAT (3 URL);
  - `giustizia.it` — patrocinio a spese dello Stato nei giudizi civili e amministrativi.
- *Nota (Bassa)*: le vecchie URL INPS `dettaglio-approfondimento...` restano 404, mentre le URL `dettaglio-scheda...` usate da questo modulo sono attive. Se in futuro una scheda INPS cambia indirizzo, va verificata di nuovo prima di ogni revisione.
- *Nota non bloccante (Bassa)*: la lezione italiana `nuovo-bonus-mamme-2026` ha l'anno nello slug; lo slug EN corrispondente è `new-working-mothers-bonus`, senza anno, come richiede la regola sugli URL permanenti.
- *Nota non bloccante (Bassa)*: il generatore del sito aggiunge i primi tre `steps` alla `checklist` quando la checklist ha meno di tre voci. Le traduzioni EN replicano questa forma (checklist di 5 voci in `congedo-paternita-obbligatorio` e in `assegno-unico-e-congedi`) per mantenere la parità dei testi.

### 20. `modulo-36-animali-affezione` (4/4 lezioni pubblicate)

- Tutte le fonti ufficiali rispondono **HTTP 200** (verificate il 13 dicembre 2026): pagina I&R del Ministero della Salute, usata da tutte e 4 le lezioni.
- **Aggiornamento rispetto al vecchio handoff**: il link `officialLinksV2` `fseSalute` (`salute.gov.it/portale/fascicoloSanitarioElettronico/homeFascicoloSanitarioElettronico.jsp`) prima risultava 404, ora risponde **HTTP 200**. La lezione `microchip-e-passaporto-animale` quindi è pubblicata.
- Link ufficiali verificati **HTTP 200**: `saluteAnimaliIR`, `fseSalute`; `emergenza112` usa lo schema `tel:112` e non richiede una verifica HTTP.
- *Nota non bloccante (Bassa)*: 3 lezioni su 4 hanno una checklist base di 2 voci, quindi il generatore aggiunge i primi tre `steps`. Le traduzioni EN hanno 5 voci come l'italiano.
- Nessuna lezione trattenuta: non serve una heading delta per `/en/guides/pets-and-registration/`.

### 21. `modulo-21-anziani-caregiver` (6/11 lezioni pubblicate; 5 trattenute `publishedEn: false`)

1. **`delega-digitale` — Gravità Media/Alta**: l'unica fonte (`inps.it/.../dettaglio-approfondimento.schede-informative.55214.delega-dell-identit-digitale.html`) restituisce **HTTP 404**.
2. **`invalidita-civile-base` — Gravità Media/Alta**: l'unica fonte (`inps.it/.../dettaglio-approfondimento.schede-informative.50022.invalidit-civile.html`) restituisce **HTTP 404** (anche il vecchio URL `.../invalidita-civile.html` resta 404).
3. **`accompagnamento-orientamento` — Gravità Media/Alta**: l'unica fonte (`inps.it/.../dettaglio-approfondimento.schede-informative.50021.indennit-di-accompagnamento.html`) restituisce **HTTP 404**.
4. **`legge-104-orientamento` — Gravità Media/Alta**: l'unica fonte (`inps.it/.../dettaglio-approfondimento.schede-informative.49964.permessi-legge-104.html`) restituisce **HTTP 404**.
5. **`truffe-anziani-protezione` — Gravità Media/Alta**: l'unica fonte (`poliziadistato.it/articolo/16574f9d2a632a6111116632`) restituisce **HTTP 404**.
- *Le 6 lezioni pubblicate sono tradotte*. Fonti verificate **HTTP 200**: `spid.gov.it`, `pensionati.cisl.it`, `giustizia.it`, `fascicolosanitario.gov.it`, `salute.gov.it`, `lavoro.gov.it`, scheda INPS «Fascicolo previdenziale del cittadino» (`dettaglio-scheda...50865`).
- *Nota non bloccante (Bassa)*: le 5 lezioni trattenute usano URL INPS con schema `dettaglio-approfondimento`. Le schede `dettaglio-scheda` restano valide. Se INPS pubblica le nuove schede `dettaglio-scheda`, si possono tradurre senza modificare i testi italiani.
- *Nota non bloccante (Bassa)*: poiché il modulo ha lezioni trattenute, la pagina hub EN ha una heading delta `+1 h2` (`/en/guides/older-adults-and-caregivers/`).

### 22. `modulo-31-disabilita-legge-104` (2/6 lezioni pubblicate; 4 trattenute `publishedEn: false`)

1. **`invalidita-civile-domanda-inps` — Gravità Alta**: la fonte primaria e il link ufficiale `invaliditaInps` (`inps.it/.../dettaglio-scheda.../schede-servizi.invalidita-civile.html`) restituiscono **HTTP 404**.
2. **`legge-104-permessi-orientamento` — Gravità Alta**: una delle due fonti è la stessa scheda `invaliditaInps`, che dà **HTTP 404**.
3. **`agevolazioni-disabilita-orientamento` — Gravità Alta**: una delle due fonti è la scheda `invaliditaInps`, che dà **HTTP 404**.
4. **`stato-domanda-invalidita` — Gravità Alta**: una delle due fonti è la scheda `invaliditaInps`, che dà **HTTP 404** (la fonte Fascicolo previdenziale resta 200).
- *Le 2 lezioni pubblicate sono tradotte*. Fonti verificate **HTTP 200**: scheda INPS «Carta europea della disabilità» (58828), pagina INPS «Disabilità e Disability Card», home `inps.it` e scheda del Fascicolo previdenziale.
- *Nota non bloccante (Bassa)*: `invaliditaInps` non ha ancora un'etichetta EN in `EN_OFFICIAL_SOURCE_LABELS`; serve aggiungerla quando INPS pubblica una scheda valida e le 4 lezioni vengono tradotte.
- *Nota sulla verifica*: il primo run di `npm run validate:seo` è terminato con `JavaScript heap out of memory` sul secondo script (`validate-i18n`). Il secondo run con `NODE_OPTIONS=--max-old-space-size=6144` è passato. Non è un errore di contenuto.

### 23. `modulo-18-consumatori` (12/14 lezioni pubblicate; 2 trattenute `publishedEn: false`)

1. **`garanzia-legale` — Gravità Media/Alta**: la fonte primaria AGCM (`https://www.agcm.it/consumatore/diritti-del-consumatore/garanzia-legale`) restituisce **HTTP 404** (la home `agcm.it` risponde 200). La fonte europea `europa.eu/youreurope/...` risponde 200 ma non sostituisce la scheda AGCM.
2. **`recesso-14-giorni` — Gravità Media**: la fonte `https://www.consumatori.it/recesso-ripensamento/` restituisce **HTTP 404**. Il testo di legge su `gazzettaufficiale.it` risponde 200.
- *Le 12 lezioni pubblicate sono tradotte*. Fonti verificate **HTTP 200**: `mimit.gov.it` (diritto di recesso), `altroconsumo.it`, `europa.eu`/`ec.europa.eu`, `consumatori.it`, `paypal.it`, `commissariatodips.it`, `conciliaweb.agcom.it`, `arera.it` (home, single digital gateway elettricità e gas, pagina conciliazione), `agcom.it`.
- *Nota non bloccante (Bassa)*: 8 delle 12 lezioni pubblicate ricevono i `commonErrors` dal completamento del sito (`LESSON_COMPLETIONS`), non dal file sorgente. Le traduzioni EN includono gli stessi 3 errori per lezione.
- *Nota non bloccante (Bassa)*: `switching-fornitore-arera` e `reclamo-conciliazione-arera` hanno `officialLinksV2` ARERA; le etichette EN esistono già in `EN_OFFICIAL_SOURCE_LABELS`.

### 24. `modulo-19-mobilita` (10/12 lezioni pubblicate; 2 trattenute `publishedEn: false`)

1. **`leggere-verbale-multa` — Gravità Media**: la fonte `https://www.poliziadistato.it/articolo/13` restituisce **HTTP 404** (la fonte ACI sul Codice della Strada risponde 200).
2. **`bollo-auto-guida` — Gravità Media/Alta**: l'unica fonte `https://iservizi.aci.it/VisualizzaBollo/` restituisce **HTTP 503** su due tentativi. Da riprovare: se il servizio ACI torna attivo, la lezione si può tradurre senza modificare i testi italiani.
- *Le 10 lezioni pubblicate sono tradotte*. Fonti verificate **HTTP 200**: `aci.it` (Codice della Strada, disabili, passaggio di proprietà), `pagopa.gov.it`, `io.italia.it`, `prefettura.it` (primo tentativo 000, poi 200 su due tentativi), `ilportaledellautomobilista.it`, `preventivass.it`, `comune.roma.it`.
- *Nota (Media, risolta)*: il controllo `validate:seo` ha bloccato la pagina `address-change-on-licence` per la parola «freephone» accanto a `800 23 23 23`. Il testo EN ora cita solo il numero, senza l'etichetta. Il controllo funziona come previsto.
- *Nota non bloccante (Bassa)*: il numero `06 45775962` (punti patente) e il numero `800 23 23 23` sono uguali all'italiano; i token numerici sono verificati dal parity check.

### 25. `modulo-22-universita-giovani` (3/9 lezioni pubblicate; 6 trattenute `publishedEn: false`)

1. **`isee-universitario` — Gravità Media**: la scheda INPS `https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.50088.isee-precompilato.html` restituisce **HTTP 404** (ANDISU risponde 200).
2. **`borse-studio-regionali` — Gravità Media**: la pagina MUR sul diritto allo studio restituisce **HTTP 404** (home MUR e istruzione.it rispondono 200).
3. **`alloggi-studenti-cerca` — Gravità Media**: la scheda Agenzia delle Entrate sulle detrazioni affitto studenti restituisce **HTTP 404** (home MUR 200).
4. **`cv-primo-lavoro-giovani` — Gravità Media**: `anpal.gov.it` non risponde (**000** su due tentativi con due user agent); Europass risponde 200.
5. **`stage-tirocini-guida` — Gravità Media**: la pagina Tirocini di lavoro.gov.it restituisce **HTTP 404**.
6. **`garanzia-giovani-orientamento` — Gravità Media**: `anpal.gov.it/garanzia-giovani` non risponde (**000** su due tentativi); è l'unica fonte.
- *Le 3 lezioni pubblicate* (`tasse-universitarie-guida`, `rinuncia-sospensione-studi`, `erasmus-documenti-base`) hanno fonti **HTTP 200** (`mur.gov.it`, `istruzione.it`, `erasmus-plus.ec.europa.eu`).

### 26. `modulo-26-poste-pagamenti` (10/10 lezioni pubblicate)

- Nessuna lezione trattenuta. Tutte le 9 URL uniche delle fonti hanno risposto **HTTP 200** (`pagopa.gov.it`, `io.italia.it`, `agid.gov.it`, `poste.it`, `posteid.poste.it/assistenza.shtml`, `agenziaentrate.gov.it`, `bancaditalia.it`, `anagrafenazionale.interno.it`, `funzionepubblica.gov.it`).
- *Nota (Bassa)*: gli `officialLinks` legacy di PagoPA, F24 e autocertificazioni non sono resi in pagina e non sono stati verificati; le fonti `sources` sono 200.

### 27. `modulo-33-concorsi-pa` (4/4 lezioni pubblicate)

- Nessuna lezione trattenuta. `inpa.gov.it` e `giustizia.it` hanno risposto **HTTP 200** su due tentativi.
- *Nota (Bassa)*: gli importi del contributo (esempio 10 euro) e il termine «trentesimo giorno» restano quelli del bando, come nel testo italiano.

### 28. `modulo-34-aire-esteri` (4/4 lezioni pubblicate)

- Nessuna lezione trattenuta. **HTTP 200** su `esteri.it` (pagina AIRE), `dait.interno.gov.it`, `spid.gov.it`, `cartaidentita.interno.gov.it`. La pagina MAECI sul voto all'estero risponde **302** ma il contenuto è raggiungibile (redirect).
- *Nota (Bassa)*: termini elettorali (31 dicembre, 10 e 11 giorni, 18 anni) restano identici all'italiano.

### 29. `modulo-35-giustizia-cittadino` (4/4 lezioni pubblicate)

- Nessuna lezione trattenuta. **HTTP 200** su `giustizia.it` (portale, pagina patrocinio, registro mediazione), `mediazione.giustizia.it`, `inpa.gov.it`.
- *Nota (Bassa)*: i riferimenti normativi (`DPR 115/2002`, `d.lgs. 28/2010`, `d.lgs. 149/2022`) restano identici; nessun importo di reddito è fissato, come nel testo italiano.

### 30. `modulo-37-impresa-camerale` (4/4 lezioni pubblicate)

- Nessuna lezione trattenuta. **HTTP 200** su `registroimprese.infocamere.it`, `agenziaentrate.gov.it` (scheda IVA), `agid.gov.it` (PEC).
- *Nota (Bassa)*: restano citati `AA9/12`, `ATECO`, `SCIA/SUAP` e `ComUnica` senza importi; nessuna soglia o tariffa è stata introdotta nella traduzione.

### 31. `modulo-99-kit-checklist` (3/3 lezioni pubblicate)

- Nessuna lezione trattenuta. **HTTP 200** su `anagrafenazionale.interno.it`, `acn.gov.it`, `commissariatodips.it`.
- Fine del Blocco 4C: nessuna fonte morta in questo modulo.

### 32. Template Fase 4 (11 nuovi kit pubblicati)

- Pubblicati 11 template EN nuovi: `disability-card`, `parental-leave`, `inpa-competition`, `aire-registration`, `legal-aid`, `company-report`, `switching-energy-supplier`, `privacy-complaint-deepfake`, `violence-support-1522`, `telemarketing-opt-out`, `civil-disability-caregiver`.
- Fonti verificate **HTTP 200** il 13/12/2026: `inps.it` (CED e congedo), `inpa.gov.it`, `esteri.it` (302 con redirect), `giustizia.it` (civile e penale), `registroimprese.infocamere.it`, `arera.it`, `garanteprivacy.it`, `gpdp.it`, `1522.eu`, `pariopportunita.gov.it`, `interno.gov.it`, `registrodelleopposizioni.it`.
- *Nota (Bassa)*: `blocco-telemarketing...` era segnalato con timeout `gpdp.it`; oggi risponde 200. `invalidita-caregiver` usa la home INPS (200), non la scheda 404.
- *Nota (Media)*: i limiti di reddito del patrocinio a spese dello Stato non sono indicati nel kit EN, come nel kit IT; resta il rinvio alla fonte ufficiale aggiornata.

### 33. Template prima trattenuti, ora ripubblicati (6)

Verifica fonti il 13/12/2026 (**HTTP 200**): `denuncia-furto` (112 + `commissariatodips.it`), `naspi` (INPS + Ministero del Lavoro), `did-cpi` (INPS), `disconoscimento-operazioni-bancarie-frode` (ABF + Polizia Postale), `segnalazione-truffa-polizia-postale` (Commissariato online), `rateizzazione-ader` (Agenzia delle Entrate).

Restano trattenuti e registrati sopra: `it-wallet` (404), `cedolare-secca` (404), `patente-crediti-cantieri` (404 `ispettorato.gov.it`), `assegno-inclusione` (scheda INPS 404), `carta-dedicata-a-te` (scheda ISEE INPS 404), `esenzione-canone-rai-non-detenzione` (`canone.rai.it` 404), `bonus-natale-100-euro` (`noipa.mef.gov.it/cl/servizi/...` 404).

### 34. Life hacks `/en/tips/` (98/109 schede pubblicate; 11 trattenute per fonte morta)

Audit delle fonti il 13/12/2026 sulle 69 URL uniche citate nelle 109 schede. Regola applicata: una scheda si traduce solo se **tutte** le fonti `sources` rese in pagina rispondono **HTTP 200**; un `officialLinks` legacy morto non blocca.

**Schede trattenute (`publishedEn: false`) per fonte morta:**

1. `richiesta-bonus-natale-autocertificazione` (`christmas-bonus-self-certification`) — `https://www.mef.gov.it/focus/Bonus-Natale-lavoratori-dipendenti/` → **404**. Gravità Media.
2. `attivazione-documenti-it-wallet-app-io` (`it-wallet-documents-activation`) — `https://innovazione.gov.it/notizie/articoli/it-wallet-seconda-fase-pilota-un-milione-italiani-novembre-2026/` → **404**. Gravità Media.
3. `attivazione-it-wallet-app-io` (`it-wallet-activation`) — `https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/` → **404**. Gravità Media.
4. `attivazione-it-wallet-app-io-patente-digitale` (`it-wallet-digital-licence`) — stessa URL 404. Gravità Media.
5. `usare-cieid-alternativa-spid` (`cieid-instead-of-spid`) — `https://www.cartaidentita.interno.gov.it/identifica-online/entra-con-cie/` → **403**. Gravità Media.
6. `controllo-scadenza-documenti` (`check-document-expiry`) — `https://www.passaportonline.poliziadistato.it/` → **000** (connessione rifiutata/SSL su due tentativi). Gravità Alta: è il canale ufficiale del passaporto.
7. `scaricare-ricevuta-prima-chiudere` (`download-receipt-before-closing`) — `https://www.agid.gov.it/it/agenzia/difensore-civico-digitale` → **404**. Gravità Media.
8. `screenshot-con-data-ora` (`screenshots-with-date-time`) — `https://www.informaticaforense.it/` → **000** (host non raggiungibile, certificato non verificabile). Gravità Bassa.
9. `codice-pod-pdr-bolletta` (`pod-pdr-code-on-bill`) — `https://www.arera.it/it/glossario.htm` → **404**. Gravità Media.
10. `difesa-smishing-pacchi-falsi-corrieri` (`smishing-fake-parcels`) — `https://www.commissariatodips.it/notizie/articolo/allerta-falsi-rimborsi-agenzia-entrate-e-truffe-pacchi-novembre/index.html` → **404**. Gravità Media.
11. `riscaldamento-zona-d-orari-termostato` (`heating-zones-and-thermostat`) — `https://www.efficienzaenergetica.enea.it/per-i-cittadini/guida-riscaldamento-invernale.html` → **404**. Gravità Media.

**Schede pubblicate (98):** 30 documenti, 34 sicurezza/privacy, 20 soldi/bonus/fisco, 14 casa/emergenza. Stesse URL uniche dell'audit del 13/12/2026, tutte 200: `inps.it`, `agenziaentrate.gov.it`, `anpr.interno.it`, `cartaidentita.interno.gov.it`, `spid.gov.it`, `pagopa.gov.it`, `io.italia.it`, `agid.gov.it`, `garanteprivacy.it`, `commissariatodips.it`, `poliziadistato.it`, `salute.gov.it`, `aci.it`, `arera.it` (+ `conciliaweb.arera.it`), `mimit.gov.it`, `servizi.ispettorato.gov.it`, `agenziaentrateriscossione.gov.it`, `inipec.gov.it`, `1522.eu`, `112` (numero, non URL), `europa.eu`.

**Non pubblicate (11):** solo le schede trattenute elencate sopra, tutte per fonte morta. Non restano traduzioni mancanti: il blocco `/en/tips/` è completo al massimo consentito dall'audit fonti.

- *Nota (Media)*: il parity check token numerici/date/telefoni/euro/leggi è passato su tutte le 98 schede pubblicate, con 0 errori. Numeri, telefoni (`112`, `1522`), euro e riferimenti normativi (`art. 24 D.Lgs. 80/2015`, `D.P.R. 445/2000`, `art. 612-quater c.p.`) sono identici all'italiano.
- *Nota (Bassa)*: `/en/tips/` ha un `h2` in più (sezione “Italian only”, ora con le sole 11 trattenute) e gli stessi 109 `h3` dell'italiano; delta registrato in `INTENTIONAL_HEADING_DIFFS`.
- *Nota (Bassa)*: le 11 schede trattenute sono link IT con `data-it-only="true"` e `hreflang="it"`, come richiesto da `validate:seo`.
- *Nota (Bassa)*: due schede quishing (`difesa-truffe-qr-code-quishing` e `difesa-truffe-quishing-qr-code`) restano distinte come in italiano: la prima spiega i segnali fisici, la seconda il protocollo di pagamento su parcometri e multe.

### 35. Chiusura §4D — Home EN, sinonimi di ricerca, indice e controlli (Fase 4)

- **Home EN** (`src/data/en/pages/home.ts`): conteggi aggiornati a **47 moduli**, **252 lezioni**, **46 kit**, **8 percorsi** e **98 life hack**; aggiunta la card “Life Hacks (98 Short Hacks)” e 12 card dei moduli Fase 4 (consumatori, mobilità, famiglia, anziani/caregiver, università, poste, disabilità 104, concorsi, AIRE, giustizia civile, animali, impresa/camera di commercio). Aggiunto il link `tips` in `englishNowLinks`.
- **Sinonimi** (`src/lib/search.ts`): 15 nuovi gruppi IT↔EN per life hacks/trucchi, consumatori (garanzia, recesso, rimborso), multe e bollo auto, patente di guida, patente a crediti, università/borse di studio, poste, concorso pubblico, AIRE/italiani all'estero, patrocinio a spese dello Stato/mediazione, visura camerale, animali domestici, caregiver/anziani, disabilità/Legge 104.
- **Indice EN** (`scripts/build-site-artifacts.ts`): parole chiave per modulo Fase 4 (18, 19, 21, 22, 26, 31, 32, 33, 34, 35, 36, 37) sulle lezioni; le 98 schede `/en/tips/` nell'indice portano anche `life hacks` e `trucchi`, così la query italiana trova le schede EN.
- **Test** (`scripts/search.test.ts`): nuovo caso Fase 4 con 7 pagine finte e 8 asserzioni (life hacks, trucchi, construction licence, patente a crediti, pets, concorso pubblico, visura camerale, university scholarship). Suite: **14/14**.
- **Controlli** (`scripts/validate-i18n.ts`): nuova verifica che le 98 schede EN pubblicate esistano in `out/en/tips/<slug>/index.html` e che il numero di trattenute coincida con quelle marcate `publishedEn: false` in `routeConfig.ts` (oggi **11**); il controllo disclaimers TUF copre anche le lezioni di `en/guides/sole-traders-and-chamber-of-commerce/` (modulo `soldi`).
- *Nota (Bassa)*: `da-verificare.md` §32 segnala `carta-dedicata-a-te` e `esenzione-canone-rai-non-detenzione` come template trattenuti per fonte 404, mentre le omonime life hack sono pubblicate in EN. Sono contenuti diversi (kit vs scheda): nessuna incoerenza nei dati, ma il doppio stato va ricordato in Phase 5.
- *Nota (Bassa)*: le card Home puntano a percorsi italiani (`/moduli/...`, `/tips/`) e `LocalizedLink` le risolve verso `/en/...`; se una route EN manca, il link resta italiano come fallback dichiarato.

---

## 36. Allineamento a `main` 032e2d9 — link ufficiali, lezioni e modelli (13 dicembre 2026)

Dopo il merge di `origin/main` (`032e2d9`) in `feat/english` (`e438686`), le correzioni italiane sono state riportate nei file nuovi (`src/app/(it)/...`, `src/components/pages/...`) e confrontate con il sito live: le pagine italiane generate risultano identiche a `https://busssola.com` (a parte testata e footer) per home, bonus-2027, confronti, guide, ISEE, pensioni, scadenze, glossario, scuola genitori, tool e per un campione di lezioni, modelli, trucchi e notizie.

### 36.1 Link italiani corretti (commit separato)

- **Minori e famiglia**: link specifici a Save the Children (`adescamento-online-che-cos-e-come-riconoscerlo`, `educazione-digitale-e-la-guida-con-consigli-genitori-e-adulti`), Polizia di Stato (`articolo/247` pedofilia online, `articolo/232` bullismo), Garante Privacy (`/temi/cyberbullismo`, `/it/home/doveri`), AGCOM (`/parental-control`). Rimossi i link Azzurro e MIM non più attivi.
- **Emergenze e sicurezza**: Polizia di Stato `articolo/10309` (computer sicuro) per phishing e SIM swap; `myaccount.google.com/security` per email compromessa; Garante `/it/home/doveri` per backup, sessioni e permessi app; Apple Support `102146` per i tracker (rimossa la fonte Google Android 404).
- **INPS**: nuove schede `dettaglio-scheda` per NASpI (`50593`), DIS-COLL (`50183`), ADI, SFL, Assegno Unico (`55984`), Bonus Asilo Nido (`51105`), invalidità civile (`50004`), certificato introduttivo, permessi 104 (`50098`), delega identità digitale, patronati, certificati di malattia, TFS/TFR, Portale unico ISEE, tipologie ISEE (`49936`), pensione di vecchiaia. Rimossa la scheda Carta Acquisti (nessuna pagina INPS attiva).
- **Polizia di Stato**: `articolo/1087` (passaporto), `articolo/191` (minori), `articolo/15002` (permesso di soggiorno), `articolo/356` (truffe agli anziani), `articolo/10340` (truffe), `articolo/46` (stradale), oltre ai link su minori/emergenze.
- **Altri enti**: Banca d'Italia (`compiti/sispaga-mercati/index.html`, `pubblicazioni/guide-bi/index.html`), AGID (firma elettronica qualificata e prestatori fiduciari), ARERA (`consumatori`, `consumatori/bonus-sociale`), Agenzia delle Entrate (`prenota-un-appuntamento`, `schede/pagamenti/f24`), MUR (`aree-tematiche/universita`), RAI (`canone.rai.it` home), Gazzetta Ufficiale per il D.P.R. 74/2013 sul riscaldamento.

### 36.2 Link ancora non raggiungibili (audit `check_external_links.py`)

Audit finale `python3 scripts/check_external_links.py`: **448 URL su 494 rispondono 200**; restano 28 risposte 404, 5 403, 4 000, 3 400, 1 503 e 1 509. La maggior parte dei 404 è in `src/data/news.ts` (Fase 5 non iniziata) e in `officialSources.ts` per voci non più referenziate. Restano poi le lezioni/modelli trattenuti:

- `modulo-18-consumatori/garanzia-legale`: pagina AGCM `garanzia-legale` 404.
- `modulo-18-consumatori/recesso-14-giorni`: `consumatori.it/recesso-ripensamento/` 404.
- `modulo-19-mobilita/bollo-auto-guida`: `iservizi.aci.it/VisualizzaBollo/` 503.
- `modulo-22-universita-giovani/alloggi-studenti-cerca`: scheda Agenzia Entrate sulle detrazioni affitto studenti 404.
- `modulo-12-lavoro-diritti/stage-tirocinio-diritti-guida`: pagina Tirocini del Ministero del Lavoro 404.
- `modulo-06-stalking-doxxing/ex-partner-shared-accounts`: `ssd.eff.org` 404.
- `modulo-20-sanita-territoriale/invalidita-civile-orientamento`: testo italiano ancora basato sulla doppia procedura con domanda entro 90 giorni, superata dal D.Lgs. 62/2024 e dal Messaggio INPS n. 4115/2026.
- `src/data/life-hacks.ts`: restano trattenuti `scaricare-ricevuta-prima-chiudere` (AGID Difensore civico digitale 404) e `screenshot-con-data-ora` (`informaticaforense.it` non raggiungibile).

### 36.3 Errori italiani trovati e non corretti (da decidere)

1. **Life hack IMU** (`calcolo-f24-saldo-imu-senza-errori`): il testo italiano parla ancora di «sanzioni del 30%», mentre dal 1° settembre 2024 la sanzione ordinaria per omesso versamento è il **25%** (D.Lgs. 87/2024; 12,5% entro 90 giorni; ravvedimento 0,0833%/1,25%/1,39%). Fonte: Agenzia delle Entrate, «Ravvedimento operoso». La versione EN del trucco resta allineata all'italiano (30%) per non introdurre un dato divergente; da correggere in italiano.
2. **Modello IT-Wallet** (`it-wallet`): i documenti e i passi italiani citano ancora «SPID (livello 2) o CIE 3.0» senza il requisito **CIE fisica + smartphone NFC** per aggiungere i documenti su App IO. La lezione `come-usare-it-wallet-app-io` è stata corretta da `main`, il modello no. Fonte: `https://wallet.gov.it/come-iniziare/`. Il modello resta `publishedEn: false`.
3. **Modello cedolare secca**: la fonte primaria `agenziaentrate.gov.it/.../infogen-cedolare-secca-affitti-agevolazioni` è 404; il modello resta `publishedEn: false`.
4. **ALCUNE voci di `officialSources.ts`** (fringe benefit, bonus psicologo, cedolare, Carta Acquisti rimossa) restano 404 ma non sono più referenziate dalle pagine pubblicate; vanno ripulite in una revisione successiva.

### 36.4 Lezioni e modelli EN pubblicati in questo allineamento

- **Lezioni**: 69 lezioni trattenute sono state tradotte e pubblicate (moduli 01b, 02, 02b, 04, 04b, 05, 05b, 06b, 07, 08, 08b, 09, 10, 11, 12, 13, 14, 15, 16, 17, 19, 21, 22, 23, 25, 28, 29, 31, telefono-rubato). Restano 7 lezioni in italiano per fonte morta o testo superato (elenco §36.2). Totale EN: 321 lezioni su 328.
- **Modelli**: pubblicati `assegno-inclusione`, `carta-dedicata-a-te`, `patente-crediti-cantieri`, `esenzione-canone-rai-non-detenzione`, `bonus-natale-100-euro`. Restano trattenuti `it-wallet` (testo superato) e `cedolare-secca` (fonte 404). Totale EN: 51 kit.
- **Trucchi**: 9 schede trattenute sono state pubblicate; restano 2 (elenco §36.2). Totale EN: 107 trucchi. Le etichette italiane sono state tradotte anche nei badge e nel percorso dei trucchi.
- **Pagine**: pubblicate `/en/deadlines/`, `/en/deadlines/annual-calendar/`, `/en/benefits-guide/`, `/en/isee-guide/`, `/en/pensions-guide/`, `/en/tax-guides/`, `/en/tax-guides/f24-tax-payments/`, `/en/tax-guides/tax-bill-instalments/`, i 4 strumenti EN.

## 37. Seconda verifica inglese (13 dicembre 2026)

- Unito `main` 5d117f6. Guida 1522 allineata in inglese: 112 e 1522 distinti, YouPol non sostituisce il 112, la navigazione privata non protegge da un dispositivo controllato. Corretti anche trucco, kit e notizia in italiano.
- Importi nelle pagine inglesi in formato inglese (€91,500). Nuovo controllo in `validate-i18n.ts`.
- Corretti in italiano e pubblicati in inglese: modello `it-wallet` (CIE e NFC) e lezione `invalidita-civile-orientamento` (Messaggio INPS 4115/2026). Trucco IMU: sanzione 25%.
- Home inglese: le notizie solo italiane non sono più mostrate.
- Restano in italiano: 6 lezioni, 1 modello (`cedolare-secca`), 2 trucchi e le notizie.

## 38. Guide ferme e notizie (13 dicembre 2026)

- Pubblicate in inglese le 6 lezioni, il modello `cedolare-secca` e i 2 trucchi elencati in §36.2, dopo aver sostituito le fonti morte anche in italiano.
- Notizie: 52 tradotte su 125 (`src/data/en/news`). Le altre 73 restano solo in italiano perché riguardano scadenze passate, scioperi, campagne chiuse o fasi superate.
- Non tradotte per prudenza: `codice-della-strada-novita-multe-patenti-it-wallet-minicar-2026` (riforma non ancora definitiva) e `arera-decreto-bollette-gas-luce-tetto-prezzo-controlli-mercato-libero-2026` (prezzi del trimestre non più attuali). Da ricontrollare anche in italiano.
- Differenze volute rispetto all'italiano: rate AdER (il testo inglese indica fino a 120 rate solo con difficoltà documentata), carte d'identità cartacee già cessate il 3 agosto 2026, termine per la rinuncia INPS già passato.

## 39. Notizie superate e pagine per categoria (13 dicembre 2026)

Le 73 notizie superate sono state tradotte dal testo italiano, senza una nuova verifica sulle fonti ufficiali. `archiveNote` segnala scadenze e prezzi passati. Corretti in italiano il codice 1791 per i forfettari e il termine del 7 dicembre 2026.

Da ricontrollare nel testo italiano:

- Rottamazione-quater: due notizie parlano di "sesta rata"; per i piani originari è un'altra numerazione.
- Una notizia indica il 31 ottobre 2026 come venerdì: è sabato.
- Una notizia presenta come in vigore la riforma del Codice della strada, il cui iter non era concluso.
- Due notizie descrivono in modo diverso il Messaggio INPS n. 3649.
