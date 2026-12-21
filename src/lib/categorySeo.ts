import type { CategoryID } from '@/types'

export interface CategorySeoProfile {
    seoTitle: string
    seoDescription: string
    intro: string
    entities: string[]
    documentsChecklist: string[]
    faqs: { q: string; a: string }[]
}

export const CATEGORY_SEO_PROFILES: Record<CategoryID, CategorySeoProfile> = {
    documenti: {
        seoTitle: 'Documenti, SPID, CIE e Anagrafe: guide ufficiali',
        seoDescription: 'Come richiedere SPID gratis, Carta d’Identità Elettronica CIE, IT-Wallet su App IO, passaporto, certificati ANPR e iscrizione AIRE passo passo.',
        intro: 'Qui trovi le procedure verificate per ottenere, rinnovare e usare i documenti personali e l’identità digitale in Italia. Ogni scheda indica i portali ufficiali (.gov.it / .italia.it), i tempi reali e cosa portare allo sportello.',
        entities: ['Ministero dell’Interno / CIE', 'AgID / SPID', 'ANPR Anagrafe Nazionale', 'Polizia di Stato (Passaporto)'],
        documentsChecklist: ['Codice fiscale o Tessera Sanitaria', 'Documento di riconoscimento in corso di validità', 'Numero di cellulare ed email personali attivi per SPID/CIE'],
        faqs: [
            { q: 'Meglio attivare SPID o CIE 3.0 per accedere alla Pubblica Amministrazione?', a: 'La Carta d’Identità Elettronica (CIE) è pubblica, emessa dal Comune senza scadenze commerciali dei provider e include il livello 2 con password oltre al livello 3 NFC; averla attiva insieme a un profilo SPID garantisce continuità di accesso.' },
            { q: 'Posso scaricare certificati anagrafici online senza pagare il bollo?', a: 'Sì: tramite il portale ANPR con SPID o CIE molti certificati per uso digitale sono esenti e rilasciati istantaneamente in formato PDF timbrato digitalmente.' },
        ],
    },
    lavoro: {
        seoTitle: 'Lavoro, NASpI e Pensioni INPS: guide e diritti',
        seoDescription: 'Guide pratiche per lavoro e previdenza: domanda NASpI e DIS-COLL, dimissioni telematiche, busta paga, TFR, Legge 104, tredicesima e pensioni INPS.',
        intro: 'Dalla lettura della busta paga alle dimissioni telematiche su Cliclavoro fino a NASpI, disoccupazione, infortuni INAIL e domanda di pensione INPS: istruzioni operative aggiornate per evitare decadenze dai termini di legge.',
        entities: ['INPS', 'Ministero del Lavoro / Cliclavoro', 'INAIL', 'Ispettorato Nazionale del Lavoro'],
        documentsChecklist: ['SPID o CIE per MyINPS e Cliclavoro', 'Contratto di lavoro e ultime 3 buste paga', 'Certificazione Unica (CU) ed Estratto conto contributivo'],
        faqs: [
            { q: 'Entro quanti giorni va inviata la domanda NASpI dopo il licenziamento?', a: 'La domanda NASpI va presentata telematicamente all’INPS entro 68 giorni dalla cessazione del rapporto di lavoro; l’indennità decorre dall’ottavo giorno successivo alla fine del rapporto se presentata entro i primi 8 giorni.' },
            { q: 'Come si danno le dimissioni volontarie con valore legale?', a: 'Esclusivamente in via telematica tramite il portale Cliclavoro (servizi.lavoro.gov.it) con SPID o CIE oppure tramite patronato/sindacato abilitato, salvo i periodi protetti che richiedono convalida presso ITL.' },
        ],
    },
    casa: {
        seoTitle: 'Casa, Cambio Residenza, Affitto e IMU: guide',
        seoDescription: 'Procedure per casa e immobili: cambio residenza ANPR, contratti affitto e cedolare secca, saldo IMU, visure catastali e voltura utenze.',
        intro: 'Orientamento pratico per chi cambia abitazione, affitta, acquista o gestisce spese e imposte immobiliari: dal cambio di residenza online su ANPR fino a visure catastali, saldo IMU con Modello F24 e regole su luce, gas e riscaldamento.',
        entities: ['ANPR / Comuni italiani', 'Agenzia delle Entrate (Catasto e Locazioni)', 'MEF Dipartimento Finanze (IMU)', 'ARERA'],
        documentsChecklist: ['Titolo abitativo (rogito, contratto registrato o dichiarazione proprietario)', 'Estremi catastali dell’immobile (foglio, particella, subalterno)', 'Codici POD/PDR delle bollette luce e gas per volture e subentri'],
        faqs: [
            { q: 'Come si effettua il cambio di residenza senza andare in Comune?', a: 'I cittadini maggiorenni iscritti in anagrafe possono presentare la dichiarazione di cambio residenza online sul portale ANPR accedendo con SPID, CIE o CNS e allegando il titolo occupazionale dell’immobile.' },
            { q: 'Quando scadono acconto e saldo IMU ogni anno?', a: 'L’acconto IMU scade il 16 giugno (calcolato sulle aliquote dell’anno precedente) mentre il saldo annuale a conguaglio scade il 16 dicembre.' },
        ],
    },
    soldi: {
        seoTitle: 'Fisco, 730, Cartelle AdER e P.IVA: guide pratiche',
        seoDescription: 'Come pagare F24 e pagoPA, consultare e rateizzare cartelle AdER fino a 84/96 rate, inviare il 730 precompilato, aprire P.IVA forfettaria e bloccare frodi.',
        intro: 'Sezione dedicata a tasse, riscossione, dichiarazione dei redditi e pagamenti verso la Pubblica Amministrazione. Trovi tabelle sui codici tributo F24, guida alla rateizzazione AdER, scadenze di rottamazione, fatturazione elettronica e difesa da truffe finanziarie.',
        entities: ['Agenzia delle Entrate', 'Agenzia delle Entrate-Riscossione (AdER)', 'PagoPA S.p.A.', 'Banca d’Italia / ABF'],
        documentsChecklist: ['Certificazione Unica e ricevute spese detraibili tracciate', 'Numero cartella o prospetto informativo AdER', 'IBAN personale per accredito rimborsi o domiciliazione rate'],
        faqs: [
            { q: 'Quante rate si possono ottenere sulle cartelle AdER senza ISEE?', a: 'Per debiti fino a 120.000 euro, su semplice richiesta telematica tramite "Rateizza adesso" si ottengono fino a 84 rate mensili (anni 2025–2026) senza presentare ISEE né documenti reddituali.' },
            { q: 'Come verifico se un avviso F24 o una cartella è autentica?', a: 'Non aprire allegati o link da SMS ed email sospetti: accedi sempre digitando agenziaentrate.gov.it, agenziaentrateriscossione.gov.it o notifichedigitali.it (SEND) con SPID o CIE.' },
        ],
    },
    bonus: {
        seoTitle: 'Bonus e ISEE 2026–2027: DSU, sostegni e INPS',
        seoDescription: 'Come fare ISEE e DSU precompilata INPS, guida a Assegno Unico, Assegno di Inclusione, Carta Dedicata a Te, bonus asilo nido e bonus sociali bollette.',
        intro: 'Tutte le istruzioni ufficiali per presentare la DSU (ISEE ordinario, minorenni, universitario e ISEE corrente) e accedere ai sostegni economici nazionali senza perdere scadenze né arretrati.',
        entities: ['INPS (Portale Unico ISEE)', 'Ministero del Lavoro', 'ARERA', 'MASAF / Comuni'],
        documentsChecklist: ['Saldi e giacenze medie di conti e carte al 31/12 di due anni prima', 'CU o dichiarazioni dei redditi del nucleo familiare', 'Targhe veicoli e visure/mutui immobiliari di riferimento'],
        faqs: [
            { q: 'Entro quando va rinnovato l’ISEE per non ridurre l’Assegno Unico?', a: 'La nuova DSU va presentata entro il 28 febbraio per ricevere gli importi pieni già da marzo; presentandola entro il 30 giugno si recuperano comunque gli arretrati con conguaglio.' },
            { q: 'I BTP e i titoli di Stato influiscono sull’ISEE?', a: 'La normativa vigente prevede l’esclusione dal patrimonio mobiliare ISEE dei titoli di Stato italiani e buoni/libretti postali garantiti fino a 50.000 euro complessivi per nucleo, secondo le istruzioni DSU.' },
        ],
    },
    sanita: {
        seoTitle: 'Sanità, Tessera Sanitaria, FSE e ricette: guide',
        seoDescription: 'Come scegliere il medico di base online, consultare il Fascicolo Sanitario Elettronico, rinnovare la Tessera Sanitaria ed esenzioni ticket per reddito.',
        intro: 'Orientamento ai servizi del Servizio Sanitario Nazionale e dei portali regionali: scelta o revoca del medico di medicina generale, accesso al Fascicolo Sanitario Elettronico (FSE 2.0), tessera sanitaria europea (TEAM) ed esenzioni ticket.',
        entities: ['Ministero della Salute', 'Sistema Tessera Sanitaria (MEF)', 'ASL / ATS regionali', 'Fascicolo Sanitario Elettronico'],
        documentsChecklist: ['Tessera Sanitaria attiva o codice fiscale', 'SPID o CIE per accesso al Fascicolo Sanitario Elettronico regionale', 'Eventuale attestazione ISEE o certificato di esenzione per patologia/reddito'],
        faqs: [
            { q: 'Come si attiva il Fascicolo Sanitario Elettronico?', a: 'Il FSE è già predisposto per ogni assistito con Tessera Sanitaria: puoi consultare referti, ricette e vaccinazioni accedendo al portale sanitario della tua Regione tramite SPID o CIE.' },
            { q: 'Cosa fare se scade la Tessera Sanitaria e non è arrivata la nuova?', a: 'Tramite il portale Sistema Tessera Sanitaria puoi verificare lo stato di spedizione o scaricare temporaneamente il duplicato stampabile della TS valida sul territorio nazionale.' },
        ],
    },
    famiglia: {
        seoTitle: 'Famiglia, Genitori, Assegno Unico e Tutele Minori',
        seoDescription: 'Guide per genitori e famiglie: Assegno Unico, congedi parentali, tutela minori online, contrasto al cyberbullismo e strumenti di protezione antiviolenza 1522.',
        intro: 'Percorsi chiari per genitori, caregiver e giovani nuclei familiari: dagli adempimenti INPS per natalità e congedi alle azioni concrete per proteggere minori e vittime di violenza, stalking o abuso digitale.',
        entities: ['INPS (Servizi Famiglia)', 'Dipartimento Pari Opportunità (1522)', 'Garante Privacy / Polizia Postale', 'Consultori e Servizi Sociali comunali'],
        documentsChecklist: ['Codice fiscale di genitori e figli per domande Assegno Unico', 'Certificazione di nascita/affidamento per congedi parentali', 'Prove e salvataggi (URL/screenshot) in caso di segnalazioni minori o cyberbullismo'],
        faqs: [
            { q: 'Qual è il numero gratuito pubblico contro violenza e stalking?', a: 'Il numero nazionale 1522 (voce e chat anonima h24 su 1522.eu) è attivo gratuitamente tutto l’anno; in caso di pericolo fisico immediato va sempre chiamato il 112.' },
            { q: 'Cosa possono fare genitori e ragazzi contro contenuti intimi o cyberbullismo?', a: 'È possibile attivare la procedura d’urgenza al Garante Privacy per la rimozione rapida e richiedere l’oscuramento alle piattaforme o l’ammonimento tramite Questura/Polizia Postale.' },
        ],
    },
    scuola: {
        seoTitle: 'Scuola, Iscrizioni Piattaforma Unica ed EduCivica',
        seoDescription: 'Iscrizioni scolastiche online su Piattaforma Unica MIM, registro elettronico, borse libri e materiali gratuiti di educazione civica digitale per docenti.',
        intro: 'Risorse operative per famiglie, studenti e docenti: calendario e istruzioni per iscrizioni scolastiche tramite Piattaforma Unica MIM, utilizzo sicuro di registro elettronico ed email scolastiche e piani di lezione pronti per laboratori civici.',
        entities: ['Ministero dell’Istruzione e del Merito (MIM)', 'Piattaforma Unica', 'Uffici Scolastici Regionali (USR)', 'AgID / Generazioni Connesse'],
        documentsChecklist: ['SPID, CIE, CNS o eIDAS del genitore esercente la responsabilità', 'Codice meccanografico dell’istituto scelto (da Scuola in Chiaro)', 'Modulo ISEE/ricevute PagoPA per mensa, trasporto o contributi scolastici'],
        faqs: [
            { q: 'Dove si presentano le iscrizioni alle prime classi scolastiche?', a: 'Esclusivamente online nella sezione Iscrizioni della Piattaforma Unica del Ministero dell’Istruzione (unica.istruzione.gov.it) accedendo con SPID, CIE, CNS o eIDAS.' },
            { q: 'Le spese di mensa scolastica e scuolabus sono detraibili?', a: 'Sì, rientrano tra le spese di istruzione detraibili al 19% entro i limiti di legge se pagate con strumenti tracciabili come pagoPA o bonifico, e i dati degli enti locali confluiscono nella precompilata.' },
        ],
    },
    sicurezza: {
        seoTitle: 'Sicurezza Account, 2FA, Password e Privacy Digitale',
        seoDescription: 'Come mettere al sicuro account email, WhatsApp, Instagram, SPID e banca: attivazione 2FA, passkey, recupero profilo violato e primi passi dopo un furto.',
        intro: 'Procedure pratiche per prevenire furti d’identità digitale e intervenire con lucidità nei primi minuti dopo un accesso sospetto su Google, Apple, WhatsApp, social network o servizi bancari.',
        entities: ['Agenzia per la Cybersicurezza Nazionale (ACN)', 'CERT-AgID', 'Polizia Postale', 'Garante per la Protezione dei Dati Personali'],
        documentsChecklist: ['Indirizzi email di recupero aggiornati e separati', 'App di autenticazione (TOTP) o chiave fisica/passkey invece di soli SMS', 'Codici di backup offline salvati in luogo sicuro fuori dal telefono'],
        faqs: [
            { q: 'Qual è la prima cosa da fare se sospetto un accesso abusivo all’account?', a: 'Cambia subito la password partendo da un dispositivo fidato, termina tutte le sessioni attive dalle impostazioni di sicurezza, attiva la verifica in due passaggi (app TOTP) e controlla eventuali inoltri automatici email.' },
            { q: 'La verifica in due fattori via SMS basta contro il phishing?', a: 'È meglio di niente, ma app di autenticazione (TOTP) e passkey resistono molto meglio al phishing interattivo e allo scambio SIM (SIM swapping).' },
        ],
    },
    truffe: {
        seoTitle: 'Truffe online, phishing e smishing: difese',
        seoDescription: 'Come riconoscere e segnalare truffe via SMS, finti portali CIE/AdE, link bancari, malware .apk, attacchi ClickFix e come chiedere il blocco o rimborso.',
        intro: 'Analisi aggiornata degli schemi fraudolenti più diffusi in Italia (phishing fiscale/CIE, finte notifiche SEND e PagoPA, false telefonate bancarie, ClickFix e malware Android) con istruzioni immediate per mettere al sicuro conti e denunciare.',
        entities: ['Polizia Postale (commissariatodips.it)', 'CERT-AgID', 'Agenzia delle Entrate (Focus phishing)', 'Arbitro Bancario Finanziario (ABF)'],
        documentsChecklist: ['Numero verde di blocco carte della propria banca', 'Screenshot di SMS, email completa con header e URL fraudolento', 'Ricevuta denuncia alle Forze dell’Ordine per eventuale disconoscimento'],
        faqs: [
            { q: 'L’Agenzia delle Entrate o INPS mandano mai link o moduli carta per rimborsi?', a: 'Mai: i rimborsi fiscali transitano esclusivamente sull’IBAN comunicato in area riservata e nessun ente pubblico chiede numeri di carta o CVV tramite link in SMS o email.' },
            { q: 'Cosa fare se ho già inserito credenziali o dati carta su un sito falso?', a: 'Chiama subito la banca per bloccare carte e home banking, cambia le password interessate (e dove erano riusate), conserva gli screenshot e presenta denuncia per il disconoscimento operazioni.' },
        ],
    },
    privacy: {
        seoTitle: 'Privacy, Diritto all’Oblio e Telemarketing: tutele GDPR',
        seoDescription: 'Come iscriversi al Registro Pubblico delle Opposizioni contro il telemarketing, chiedere cancellazione dati GDPR e presentare reclamo al Garante Privacy.',
        intro: 'Strumenti pratici per riprendere il controllo sui tuoi dati personali: blocco chiamate commerciali tramite Registro delle Opposizioni, esercizio dei diritti GDPR (accesso, rettifica, oblio), tutela su smartphone e reclami formali al Garante.',
        entities: ['Garante per la Protezione dei Dati Personali', 'Registro Pubblico delle Opposizioni (MIMIT)', 'AGCOM'],
        documentsChecklist: ['Documento di identità per istanze formali GDPR', 'Log chiamate indesiderate o URL dei contenuti contestati', 'Moduli ufficiali di esercizio diritti / segnalazione al Garante'],
        faqs: [
            { q: 'Il Registro delle Opposizioni vale anche per i cellulari?', a: 'Sì: dal 2022 l’iscrizione al Registro Pubblico delle Opposizioni è gratuita per tutti i numeri fissi e mobili e annulla i consensi commerciali dati in precedenza, tranne quelli legati a contratti attivi o cessati da non più di 30 giorni.' },
            { q: 'Entro quanto deve rispondere un’azienda a una richiesta di cancellazione dati?', a: 'Secondo l’art. 12 del GDPR il titolare del trattamento deve rispondere senza ingiustificato ritardo e comunque entro un mese dalla richiesta.' },
        ],
    },
    emergenze: {
        seoTitle: 'Emergenze digitali e numeri utili 112 e 1522',
        seoDescription: 'Protocolli d’urgenza per account violati, telefono rubato, estorsioni online (sextortion), stalking e cyber-ricatti. Se sei in pericolo chiama subito il 112.',
        intro: 'Guide d’azione immediata per gestire criticità acute: furto o smarrimento smartphone (blocco SIM, IMEI, IMEI/Find My e SPID), estorsioni online, ricatti intimi e protezione personale con i numeri pubblici ufficiali.',
        entities: ['Numero Unico Emergenze 112', 'Numero Antiviolenza 1522', 'Telefono Azzurro 19696 / 114', 'Polizia Postale'],
        documentsChecklist: ['Codice IMEI del telefono annotato in anticipo', 'Numeri d’emergenza banca e operatore telefonico', 'Salvataggio prove con date e URL senza mai pagare estorsori'],
        faqs: [
            { q: 'Conviene pagare in caso di ricatto online o sextortion?', a: 'No: pagare non garantisce mai l’eliminazione del materiale e quasi sempre genera ulteriori richieste economiche. Conserva le prove, blocca i contatti e segnala subito alla Polizia Postale o al 112 se c’è pericolo.' },
            { q: 'Che differenza c’è tra 112 e 1522?', a: 'Il 112 è il numero unico per emergenze immediate (pericolo fisico, aggressione, soccorso sanitario o forze dell’ordine); il 1522 è il servizio pubblico gratuito h24 di supporto, ascolto e orientamento ai Centri Antiviolenza.' },
        ],
    },
    immigrazione: {
        seoTitle: 'Immigrazione, Permesso di Soggiorno e Cittadinanza: guide',
        seoDescription: 'Procedure ufficiali per rinnovo permesso di soggiorno, kit postale Sportello Amico, ricongiungimento familiare, nulla osta SUI e domanda di cittadinanza.',
        intro: 'Orientamento chiaro e verificato sulle procedure amministrative per cittadini stranieri in Italia: richiesta e rinnovo del permesso di soggiorno, prenotazioni Questura, portale ALI del Ministero dell’Interno e cittadinanza italiana.',
        entities: ['Ministero dell’Interno (Portale Servizi ALI)', 'Polizia di Stato / Questura', 'Poste Italiane (Sportello Amico)', 'Prefettura (Sportello Unico Immigrazione)'],
        documentsChecklist: ['Passaporto valido e copia delle pagine timbrate', 'Permesso di soggiorno attuale e codice fiscale', 'Marca da bollo da 16€ e ricevute versamento bollettino PSE ove previsto'],
        faqs: [
            { q: 'Con la ricevuta postale del rinnovo ho ancora diritti lavorativi?', a: 'Sì: se hai presentato la domanda di rinnovo nei termini previsti dalla legge, il cedolino postale attesta la regolarità della permanenza e consente la continuità lavorativa secondo i requisiti di legge.' },
            { q: 'Dove si controlla lo stato del permesso di soggiorno?', a: 'Direttamente nell’area pubblica di controllo pratiche del Portale Immigrazione o della Polizia di Stato inserendo il numero di pratica o codice assicurata postale.' },
        ],
    },
    consumatori: {
        seoTitle: 'Consumatori, Bollette ARERA, Resi e Rimborsi Viaggi',
        seoDescription: 'Tutela dei consumatori in Italia: diritto di recesso 14 giorni, garanzia legale 2 anni, reclamo bollette luce/gas su ARERA, voltura e diritti dei passeggeri.',
        intro: 'Come far valere concretamente i diritti negli acquisti online e nei servizi essenziali: garanzia legale del venditore, reso entro 14 giorni, contestazione bollette luce/gas con Conciliazione ARERA gratuita e rimborsi per ritardi aerei o ferroviari.',
        entities: ['ARERA (Energia e Conciliazione)', 'AGCM Antitrust', 'ENAC / ART Trasporti', 'Centri Europei Consumatori'],
        documentsChecklist: ['Scontrino, fattura o conferma ordine digitale (garanzia 2 anni)', 'Reclamo scritto tracciabile (PEC o raccomandata AR)', 'Carta d’imbarco o PNR ferroviario per indennizzi trasporto'],
        faqs: [
            { q: 'Chi risponde dei difetti nei 24 mesi di garanzia legale?', a: 'Sempre il venditore finale nei confronti del consumatore, che deve provvedere gratuitamente alla riparazione o sostituzione (o rimborso) nei casi previsti dal Codice del Consumo.' },
            { q: 'Il Servizio Conciliazione ARERA ha costi per i cittadini?', a: 'No, la procedura gestita da ARERA per controversie su energia elettrica, gas, acqua e teleriscaldamento è interamente gratuita e avviene online.' },
        ],
    },
    mobilita: {
        seoTitle: 'Mobilità: patente IT-Wallet, bollo e punti',
        seoDescription: 'Guide su rinnovo patente, saldo punti sul Portale dell’Automobilista, patente digitale su IT-Wallet App IO, bollo auto, ZTL disabili CUDE e passaggi proprietà.',
        intro: 'Tutte le procedure ufficiali per guidare, spostarsi e gestire veicoli senza sorprese: dalla patente digitale sull’App IO al controllo punti patente, bollo auto regionale, revisione ministeriale, CUDE e tutela per multe notificate via SEND.',
        entities: ['Ministero Infrastrutture e Trasporti (Portale Automobilista)', 'ACI / PRA', 'App IO (IT-Wallet)', 'PagoPA / SEND'],
        documentsChecklist: ['Patente di guida in corso o prossima alla scadenza', 'Carta di circolazione / Documento Unico (DU) e targa veicolo', 'SPID o CIE per accesso al Portale dell’Automobilista'],
        faqs: [
            { q: 'La patente su IT-Wallet dell’App IO sostituisce già quella fisica?', a: 'In Italia sì: la patente digitale di IT-Wallet si può usare al posto di quella fisica, anche come documento di riconoscimento, e chi controlla la verifica con l’app «Valida Documenti». All’estero porta con te il documento fisico.' },
            { q: 'Dove verifico i punti residui della patente gratuitamente?', a: 'Accedendo con SPID o CIE al Portale dell’Automobilista (ilportaledellautomobilista.it) o tramite l’app iPatente ufficiale.' },
        ],
    },
    universita: {
        seoTitle: 'Università, ISEE Universitario, Borse DSU e Tasse: guide',
        seoDescription: 'Come fare l’ISEE per l’università (DSU universitaria), richiedere borse di studio regionali DSU, alloggi, riscatto laurea e agevolazioni studenti fuori sede.',
        intro: 'Guida completa all’orientamento universitario e alle agevolazioni sul diritto allo studio: calcolo e regole dell’ISEE per prestazioni universitarie, scadenze bandi regionali DSU, detrazioni affitto fuori sede e riscatto anni di studi ai fini INPS.',
        entities: ['MUR (Ministero Università e Ricerca)', 'Enti Regionali per il Diritto allo Studio (EDISU/ARDIS/DSU)', 'INPS (ISEE U e Riscatto laurea)', 'CIMEA / Atenei statali'],
        documentsChecklist: ['Attestazione ISEE con specifica dicitura per prestazioni universitarie', 'Contratto di locazione registrato per studenti fuori sede', 'Piano di studi e CFU conseguiti per conferma borsa di studio'],
        faqs: [
            { q: 'Serve un ISEE diverso per l’università rispetto all’ordinario?', a: 'Sì: in fase di compilazione della DSU va spuntata esplicitamente l’opzione per prestazioni universitarie (con eventuale verifica dei requisiti di studente autonomo).' },
            { q: 'I costi dell’affitto fuori sede sono detraibili?', a: 'Sì, per studenti iscritti a un’università distante almeno 100 km dal comune di residenza e in altra provincia, la detrazione IRPEF è prevista nei limiti indicati nel Modello 730.' },
        ],
    },
    anziani: {
        seoTitle: 'Anziani e caregiver: delega INPS e pensioni',
        seoDescription: 'Supporto pratico per over 65 e caregiver familiari: delega identità digitale INPS, accompagnamento, Prestazione Universale anziani e difesa dalle truffe.',
        intro: 'Strumenti chiari per assistere un familiare anziano nella gestione legale e sicura di pensioni, sanità, banche e pratiche INPS, sfruttando deleghe ufficiali al posto della condivisione rischiosa di PIN e password altrui.',
        entities: ['INPS', 'Ministero della Salute / ASL territorial', 'Dipartimento Politiche Sociali / Comuni', 'Polizia di Stato (Campagne anti-truffa)'],
        documentsChecklist: ['Modello MV62 o delega digitale identità INPS per caregiver', 'Verbale sanitario o certificato medico introduttivo per invalidità/accompagnamento', 'Modulo vulnerabilità fornitura elettrica per over 75 anni'],
        faqs: [
            { q: 'Come gestire la pratica INPS di un genitore anziano senza usare il suo SPID?', a: 'Attivando la "Delega all’identità digitale" ufficiale su inps.it o allo sportello: il caregiver accede con il proprio SPID/CIE operando legittimamente a nome del delegante.' },
            { q: 'Quali tutele spettano agli over 75 sulle bollette luce?', a: 'Gli utenti domestici con almeno 75 anni sono riconosciuti come clienti vulnerabili da ARERA e hanno diritto al Servizio di Maggior Tutela.' },
        ],
    },
    disabilita: {
        seoTitle: 'Disabilità: Legge 104, invalidità e CUDE',
        seoDescription: 'Come richiedere Legge 104 e invalidità civile all’INPS, permessi lavorativi caregiver, Carta Europea della Disabilità e contrassegno CUDE parcheggi.',
        intro: 'Percorso completo per persone con disabilità e familiari: dall’avvio dell’iter medico-legale (certificato introduttivo e domanda INPS) al riconoscimento di handicap grave (art. 3 co. 3 L. 104/1992), permessi mensili, congedo straordinario e Carta Europea della Disabilità.',
        entities: ['INPS (Commissioni Mediche / Portale Disabilità)', 'Medico di Medicina Generale / Specialista', 'Comuni (Contrassegno CUDE)'],
        documentsChecklist: ['Certificato medico introduttivo telematico rilasciato dal medico', 'Codice univoco di domanda inviata su inps.it', 'Documentazione clinica specialistica recente da esibire a visita'],
        faqs: [
            { q: 'Qual è la differenza tra invalidità civile e Legge 104?', a: 'L’invalidità civile valuta la riduzione della capacità lavorativa/autonomia per prestazioni economiche e collocamento mirato; la Legge 104 riconosce lo stato di handicap per permessi lavorativi, agevolazioni fiscali e sostegni scolastici.' },
            { q: 'A cosa serve la Carta Europea della Disabilità (Disability Card)?', a: 'Attesta gratuitamente la condizione di disabilità riconosciuta in Italia e nell’UE per accedere a beni, cultura, trasporti e agevolazioni convenzionate.' },
        ],
    },
    'casa-digitale': {
        seoTitle: 'Casa digitale: Wi-Fi sicuro, router e domotica',
        seoDescription: 'Come mettere in sicurezza il router Wi-Fi di casa, disattivare WPS, proteggere telecamere IP, assistenti vocali e impianti di domotica da accessi esterni.',
        intro: 'Istruzioni pratiche per trasformare la rete domestica e gli oggetti connessi (router, videocamere, prese smart, assistenti vocali) in un ambiente sicuro, aggiornato e rispettoso della privacy familiare.',
        entities: ['Agenzia per la Cybersicurezza Nazionale (ACN)', 'Garante per la Protezione dei Dati Personali', 'AGCOM'],
        documentsChecklist: ['Indirizzo IP e credenziali pannello di amministrazione router (da cambiare subito)', 'Password univoche con 2FA per ogni app domotica e videocamera', 'Lista periodica dei dispositivi obsoleti o non più aggiornati'],
        faqs: [
            { q: 'Perché cambiare subito la password di fabbrica del router Wi-Fi?', a: 'Le password predefinite (es. admin/admin) sono pubbliche nei manuali online e consentono a chi entra sulla rete locale di modificare DNS e intercettare il traffico domestico.' },
            { q: 'Conviene separare la rete Wi-Fi Ospiti per i dispositivi smart?', a: 'Sì: collegare lampadine, prese o telecamere smart a una rete Wi-Fi isolata/ospiti impedisce che un dispositivo economico vulnerabile raggiunga PC e smartphone personali.' },
        ],
    },
    giustizia: {
        seoTitle: 'Giustizia per Cittadini: Patrocinio Gratuito e Mediazione',
        seoDescription: 'Come ottenere il patrocinio a spese dello Stato (avvocato gratis), orientarsi su mediazione civile, casellario giudiziale e tutele per vittime di violenza.',
        intro: 'Spiegazione accessibile di diritti e strumenti davanti agli uffici giudiziari: requisiti di reddito e deroghe (senza limiti per vittime di stalking e maltrattamenti) per il gratuito patrocinio, mediazione civile obbligatoria e certificati giudiziali.',
        entities: ['Ministero della Giustizia (giustizia.it)', 'Consigli dell’Ordine degli Avvocati', 'Procure e Tribunali ordinari', 'Organismi di Mediazione'],
        documentsChecklist: ['Ultima dichiarazione dei redditi / ISEE o autocertificazione reddituale del nucleo', 'Elenco avvocati iscritti alle liste del patrocinio a spese dello Stato', 'Copia atti giudiziari o notifiche ricevute'],
        faqs: [
            { q: 'Chi ha diritto all’avvocato a spese dello Stato?', a: 'Chi rientra nei limiti di reddito imponibile aggiornati biennalmente dal Ministero della Giustizia; inoltre le vittime di maltrattamenti, stalking o violenza sessuale vi accedono in deroga ai limiti di reddito.' },
            { q: 'Dove trovo un avvocato per il gratuito patrocinio?', a: 'Negli albi ufficiali consultabili sul sito del Consiglio dell’Ordine degli Avvocati del Tribunale territorialmente competente.' },
        ],
    },
}
