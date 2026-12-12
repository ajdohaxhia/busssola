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
