import { LifeHack } from '@/types';

export const LIFE_HACKS: LifeHack[] = [
    {
        title: "Usare CieID come alternativa a SPID",
        slug: "usare-cieid-alternativa-spid",
        category: "documenti",
        target: ["cittadini"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Non devi pagare o rinnovare abbonamenti SPID",
        summary: "La CIE (Carta d'Identità Elettronica) è un'identità digitale di livello 3 (massima sicurezza) accettata da tutte le PA.",
        whyUseful: "Molti siti richiedono SPID, ma la CIE è altrettanto valida e spesso più sicura, nativa dello Stato.",
        steps: [
            "Scarica l'app CieID sul tuo smartphone con NFC",
            "Registra la tua CIE nell'app inserendo il PIN",
            "Quando un sito chiede l'accesso, scegli 'Entra con CIE'",
            "Avvicina la carta al telefono o usa il QR code su PC"
        ],
        whatYouNeed: ["CIE valida", "PIN della CIE (8 cifre)", "Smartphone con NFC"],
        officialLinks: ["cieIdApp"],
        commonErrors: [
            "Perdere la seconda metà del PIN (consegnata col postino)",
            "Usare uno smartphone senza lettore NFC"
        ],
        limitations: [
            "Richiede un dispositivo con lettore NFC (quasi tutti i moderni)",
            "Necessità del PIN completo"
        ],
        sources: [
            {
                title: "CIE - Identità Digitale",
                organization: "Ministero dell'Interno",
                url: "https://www.cartaidentita.interno.gov.it/",
                type: "official",
                usedFor: "Guida all'uso",
                lastCheckedAt: "2026-12-13"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Documenti"]
    },
    {
        title: "Controllare la scadenza dei documenti",
        slug: "controllo-scadenza-documenti",
        category: "documenti",
        target: ["cittadini"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Eviti multe o impossibilità di viaggiare",
        summary: "Imposta un promemoria sul calendario per la scadenza di Carta d'Identità, Passaporto e Patente.",
        whyUseful: "Le attese per il rinnovo (specialmente passaporti) possono durare mesi. Accorgersene all'ultimo è un rischio enorme.",
        steps: [
            "Prendi tutti i documenti fisici",
            "Controlla le date di scadenza",
            "Inserisci un evento sul calendario 6 mesi prima della scadenza",
            "Controlla se la tua carta d'identità scade nel giorno del tuo compleanno (nuova regola)",
            "Verifica la validità per l'espatrio"
        ],
        whatYouNeed: ["Documenti fisici", "App Calendario"],
        officialLinks: ["cieHome"],
        commonErrors: [
            "Accorgersi della scadenza pochi giorni prima di un volo",
            "Non considerare i tempi di attesa degli uffici"
        ],
        limitations: [
            "Il promemoria è manuale se non usi app specifiche come IO (che avvisa per alcuni documenti)"
        ],
        sources: [
            {
                title: "Portale della Polizia di Stato - Passaporti",
                organization: "Polizia di Stato",
                url: "https://passaportonline.poliziadistato.it/",
                type: "official",
                usedFor: "Prenotazioni",
                lastCheckedAt: "2026-12-13"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Urgente"]
    },
    {
        title: "Cartella 'Documenti essenziali' smartphone",
        slug: "cartella-documenti-essenziali-smartphone",
        category: "documenti",
        target: ["cittadini", "famiglie"],
        difficulty: "facile",
        time: "10 minuti",
        benefit: "Sempre pronto per emergenze o pratiche improvvise",
        summary: "Crea una cartella protetta o un album nascosto sul telefono con le scansioni dei documenti principali.",
        whyUseful: "Spesso serve il codice fiscale o il numero del documento mentre sei fuori casa. Averli in PDF velocizza tutto.",
        steps: [
            "Scansiona fronte/retro (usa app come Note su iPhone o Google Drive)",
            "Salva in PDF (non solo foto)",
            "Crea una cartella 'Documenti' nel cloud o in locale",
            "Proteggi la cartella con FaceID/Impronta o password",
            "Includi: CI, Patente, Tessera Sanitaria, Contratto Affitto, Ultima Busta Paga"
        ],
        whatYouNeed: ["Smartphone", "App scanner (es. Adobe Scan, Microsoft Lens)"],
        officialLinks: ["appIo"],
        commonErrors: [
            "Salvare i documenti come foto nella galleria pubblica (rischio privacy)",
            "Scansioni tagliate o illeggibili"
        ],
        limitations: [
            "La copia digitale non sempre sostituisce l'originale fisico per le forze dell'ordine"
        ],
        sources: [
            {
                title: "Guida alla scansione sicura",
                organization: "Garante Privacy",
                url: "https://www.garanteprivacy.it/",
                type: "official",
                usedFor: "Best practices",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Risparmia tempo", "Privacy"]
    },
    {
        title: "Tessera sanitaria in PDF protetto",
        slug: "tessera-sanitaria-pdf-protetto",
        category: "sanita",
        target: ["cittadini"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Codice fiscale sempre a portata di mano",
        summary: "Scarica il duplicato o la scansione della tessera sanitaria e proteggila con password.",
        whyUseful: "Serve in farmacia, dal medico o per acquisti online. Il PDF è più leggibile di una foto rovinata.",
        steps: [
            "Accedi al portale dell'Agenzia delle Entrate o Tessera Sanitaria",
            "Scarica la versione digitale o scansiona la tua",
            "Usa un tool per aggiungere una password al PDF",
            "Salvalo sul telefono"
        ],
        whatYouNeed: ["Tessera Sanitaria", "Accesso AdE"],
        officialLinks: ["adeDuplicatoTsCf"],
        commonErrors: [
            "Inviare il PDF via WhatsApp senza protezione",
            "Perdere la tessera fisica e non avere il duplicato"
        ],
        limitations: [
            "Alcuni lettori ottici richiedono la tessera fisica (chip)"
        ],
        sources: [
            {
                title: "Sistema Tessera Sanitaria",
                organization: "Ministero Economia e Finanze",
                url: "https://sistemats1.sanita.finanze.it/",
                type: "official",
                usedFor: "Servizi sanitari",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Documenti", "Risparmia tempo"]
    },
    {
        title: "App IO per avvisi e pagamenti",
        slug: "app-io-avvisi-pagamenti",
        category: "documenti",
        target: ["cittadini"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Non perdi nessuna scadenza pubblica",
        summary: "L'App IO centralizza le comunicazioni di migliaia di enti pubblici in un unico posto.",
        whyUseful: "Ti avvisa se scade la carta d'identità, se hai un bonus da usare o una multa da pagare con lo sconto.",
        steps: [
            "Scarica l'App IO",
            "Accedi con SPID o CIE",
            "Attiva le notifiche",
            "Controlla regolarmente la sezione 'Messaggi' e 'Portafoglio'",
            "Configura i tuoi metodi di pagamento per pagare gli avvisi con un click"
        ],
        whatYouNeed: ["SPID o CIE", "Smartphone"],
        officialLinks: ["appIo"],
        commonErrors: [
            "Disattivare le notifiche e perdere avvisi importanti",
            "Pensare che sia solo per il Cashback (che è finito)"
        ],
        limitations: [
            "Non tutti i Comuni sono ancora integrati al 100%"
        ],
        sources: [
            {
                title: "IO, l'app dei servizi pubblici",
                organization: "PagoPA S.p.A.",
                url: "https://io.italia.it/",
                type: "official",
                usedFor: "App ufficiale",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Risparmia tempo", "Documenti"]
    },
    {
        title: "Verificare comunicazione pagoPA",
        slug: "verificare-comunicazione-pagopa",
        category: "soldi",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Eviti di pagare truffe mascherate da avvisi",
        summary: "Ogni avviso di pagamento pagoPA ha un Codice Avviso unico. Verifica sempre l'attendibilità prima di pagare.",
        whyUseful: "Esistono tentativi di phishing che simulano avvisi di pagamento. Usare l'app ufficiale o il sito della banca è più sicuro.",
        steps: [
            "Prendi l'avviso cartaceo o digitale",
            "Cerca il Codice Avviso, di 18 cifre",
            "Inseriscilo nell'app IO o nel sito della tua banca, con il Codice Fiscale dell'Ente Creditore",
            "Se i dati (ente, importo) corrispondono, puoi procedere",
            "Non pagare mai tramite link arrivati via SMS sospetti"
        ],
        whatYouNeed: ["Avviso di pagamento", "App IO o Home Banking"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Pagare tramite link diretti in email senza controllare",
            "Sbagliare a digitare il Codice Avviso"
        ],
        limitations: [
            "Alcuni enti piccoli potrebbero non mostrare subito tutti i dettagli online"
        ],
        sources: [
            {
                title: "Sicurezza pagoPA",
                organization: "PagoPA S.p.A.",
                url: "https://www.pagopa.gov.it/",
                type: "official",
                usedFor: "Linee guida sicurezza",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Soldi"]
    },
    {
        title: "Link ufficiali SPID/CIE",
        slug: "link-ufficiali-spid-cie",
        category: "sicurezza",
        target: ["cittadini"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Proteggi le tue credenziali da siti fake",
        summary: "Usa sempre e solo i portali governativi per gestire la tua identità digitale.",
        whyUseful: "Cercando su Google 'SPID' potresti finire su siti di intermediari che chiedono soldi per servizi gratuiti o, peggio, rubano dati.",
        steps: [
            "Salva nei preferiti: spid.gov.it e cartaidentita.interno.gov.it",
            "Verifica che l'URL finisca sempre in .gov.it",
            "Controlla il lucchetto nella barra degli indirizzi",
            "Non inserire mai le credenziali se il sito ti sembra strano"
        ],
        whatYouNeed: ["Browser sicuro"],
        officialLinks: ["spidHome", "cieHome"],
        commonErrors: [
            "Cliccare sui primi risultati 'Annuncio' su Google",
            "Usare siti di assistenza non ufficiali"
        ],
        limitations: [
            "Alcuni Identity Provider hanno siti .it o .com (es. posteid.it), verifica che siano quelli ufficiali"
        ],
        sources: [
            {
                title: "AgID - Identità Digitale",
                organization: "AgID",
                url: "https://www.agid.gov.it/",
                type: "official",
                usedFor: "Regole ufficiali",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Privacy"]
    },
    {
        title: "Kit documenti pre-pratica",
        slug: "kit-documenti-pre-pratica",
        category: "documenti",
        target: ["cittadini", "famiglie"],
        difficulty: "facile",
        time: "10 minuti",
        benefit: "Nessuno stress durante la compilazione online",
        summary: "Prima di iniziare una pratica (es. ISEE, bonus, iscrizione scuola), prepara i file in una cartella dedicata.",
        whyUseful: "Molti siti vanno in timeout se ci metti troppo tempo a cercare i documenti, costringendoti a ricominciare da capo.",
        steps: [
            "Leggi la lista dei documenti necessari",
            "Raccoglili tutti (PDF o JPG leggibili)",
            "Rinominali in modo chiaro (es. 'CI_Fronte.pdf')",
            "Controlla che la dimensione dei file non superi i limiti (spesso 2MB o 5MB)",
            "Tieni a portata di mano SPID e cellulare per gli OTP"
        ],
        whatYouNeed: ["Documenti necessari", "Computer"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Cercare i documenti mentre il timer del sito scorre",
            "Caricare file troppo pesanti che bloccano l'invio"
        ],
        limitations: [
            "I requisiti variano per ogni singola pratica"
        ],
        sources: [
            {
                title: "Linee guida PA",
                organization: "Dipartimento per la trasformazione digitale",
                url: "https://innovazione.gov.it/",
                type: "official",
                usedFor: "Best practices",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Risparmia tempo", "Documenti"]
    },
    {
        title: "Screenshot ricevuta/protocollo",
        slug: "screenshot-ricevuta-protocollo",
        category: "documenti",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "10 secondi",
        benefit: "Prova certa dell'invio anche se il sistema fallisce",
        summary: "Fai sempre uno screenshot o salva il PDF della pagina finale di conferma di una pratica.",
        whyUseful: "A volte le email di conferma non arrivano o finiscono in spam. Il numero di protocollo è l'unica prova che hai inviato tutto.",
        steps: [
            "Arriva alla pagina 'Inviato con successo' o 'Riepilogo'",
            "Cattura l'intera schermata (su PC: Stamp o Win+Shift+S)",
            "Assicurati che si veda bene il Numero di Protocollo e la Data/Ora",
            "Salva lo screenshot nella cartella della pratica"
        ],
        whatYouNeed: ["Smartphone o PC"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Chiudere la finestra prima di aver segnato il numero",
            "Pensare che 'tanto mi arriva l'email'"
        ],
        limitations: [
            "Lo screenshot non ha valore legale quanto il PDF di ricevuta, ma aiuta molto in caso di contestazioni"
        ],
        sources: [
            {
                title: "Consigli pratici PA",
                organization: "AgID",
                url: "https://www.agid.gov.it/",
                type: "official",
                usedFor: "Supporto utenti",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Documenti"]
    },
    {
        title: "Salvare numero protocollo",
        slug: "salvare-numero-protocollo",
        category: "documenti",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Puoi sollecitare o controllare lo stato della pratica",
        summary: "Il protocollo è il 'nome' della tua pratica per la PA. Segnalo subito nelle tue note.",
        whyUseful: "Se chiami un ufficio senza protocollo, difficilmente sapranno aiutarti. È la chiave di ricerca per ogni operatore pubblico.",
        steps: [
            "Copia il codice alfanumerico del protocollo",
            "Incollalo in un'app di note o nel nome della cartella sul PC",
            "Se la pratica è importante, scrivilo anche su un'agenda fisica",
            "Usalo per controllare lo stato sui portali (es. INPS, Comune)"
        ],
        whatYouNeed: ["App Note o Agenda"],
        officialLinks: ["inpsHome"],
        commonErrors: [
            "Confondere il numero di protocollo con l'ID della transazione",
            "Perdere il codice prima che la pratica sia conclusa"
        ],
        limitations: [
            "Alcuni sistemi usano ID diversi per protocollo interno e ricevuta esterna"
        ],
        sources: [
            {
                title: "Guida ai servizi INPS",
                organization: "INPS",
                url: "https://www.inps.it/",
                type: "official",
                usedFor: "Esempio protocollo",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Risparmia tempo", "Documenti"]
    },
    {
        title: "Nominare i file intelligentemente",
        slug: "nominare-file-intelligentemente",
        category: "documenti",
        target: ["cittadini", "studenti", "lavoratori"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Trovi subito quello che cerchi anche dopo anni",
        summary: "Usa uno standard per rinominare i tuoi documenti digitali, ad esempio: AAAA-MM-DD_NomeDocumento_NomeSoggetto.",
        whyUseful: "File chiamati 'scansione1.pdf' o 'img_1234.jpg' sono impossibili da gestire quando devi allegarli a una pratica urgente.",
        steps: [
            "Apri il file appena scansionato",
            "Usa il formato ISO per la data (Anno-Mese-Giorno) per l'ordinamento automatico",
            "Aggiungi una descrizione breve e chiara",
            "Usa l'underscore (_) o il trattino (-) al posto degli spazi per evitare problemi di upload",
            "Esempio: 2024-05-10_Contratto-Affitto_Mario-Rossi.pdf"
        ],
        whatYouNeed: ["File manager su PC o Smartphone"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Usare nomi lunghissimi con caratteri speciali (ò, à, €, ecc.)",
            "Lasciare il nome generico dato dallo scanner"
        ],
        limitations: [
            "Richiede costanza nel rinominare i file appena creati"
        ],
        sources: [
            {
                title: "Organizzazione file digitali",
                organization: "AgID",
                url: "https://www.agid.gov.it/",
                type: "official",
                usedFor: "Standard consigliati",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Risparmia tempo", "Documenti"]
    },
    {
        title: "Cercare il sito ufficiale senza pubblicità",
        slug: "cercare-sito-ufficiale-no-ads",
        category: "sicurezza",
        target: ["cittadini"],
        difficulty: "facile",
        time: "30 secondi",
        benefit: "Eviti di finire su siti che ti fanno pagare per servizi gratuiti",
        summary: "Impara a distinguere tra i risultati organici di Google e gli annunci a pagamento (Ads) che spesso imitano i siti della PA.",
        whyUseful: "Molte aziende pagano per apparire sopra i siti ufficiali di INPS o ANPR per venderti assistenza che non ti serve.",
        steps: [
            "Digita la tua ricerca (es. 'rinnovo patente')",
            "Salta i primi risultati che hanno l'etichetta 'Annuncio' o 'Sponsorizzato'",
            "Cerca URL che terminano in .gov.it o .it (se ente locale)",
            "Verifica che il nome del sito corrisponda all'ente ufficiale"
        ],
        whatYouNeed: ["Motore di ricerca"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Cliccare sul primo link in alto senza leggere l'URL",
            "Fornire dati personali a siti di 'assistenza pratiche' non richiesti"
        ],
        limitations: [
            "Google a volte mescola molto bene gli annunci con i risultati reali"
        ],
        sources: [
            {
                title: "Vademecum contro le truffe online",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/",
                type: "official",
                usedFor: "Prevenzione",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Evita errore"]
    },
    {
        title: "Usare site:gov.it per ricerche sicure",
        slug: "usare-site-gov-it-ricerche",
        category: "documenti",
        target: ["cittadini", "studenti"],
        difficulty: "media",
        time: "1 minuto",
        benefit: "Risultati solo da fonti ufficiali certificate",
        summary: "Usa i comandi avanzati di Google per filtrare i risultati e vedere solo quelli provenienti da siti governativi.",
        whyUseful: "Elimina blog, siti di news e forum che potrebbero dare informazioni datate o errate sulle leggi.",
        steps: [
            "Vai sulla barra di ricerca di Google",
            "Scrivi quello che cerchi seguito da 'site:gov.it'",
            "Esempio: 'bonus mobili site:gov.it'",
            "Premi invio: vedrai solo risultati da siti ufficiali dello Stato"
        ],
        whatYouNeed: ["Google o altro motore di ricerca"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Dimenticare i due punti tra site e l'estensione",
            "Usare estensioni sbagliate (es. .com o .org)"
        ],
        limitations: [
            "Esclude alcuni enti che usano .it invece di .gov.it (es. Comuni o INPS)"
        ],
        sources: [
            {
                title: "Trucchi ricerca Google",
                organization: "Google Support",
                url: "https://support.google.com/websearch/answer/2466433",
                type: "platform",
                usedFor: "Comandi di ricerca",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Documenti", "Risparmia tempo"]
    },
    {
        title: "Controllare la data di aggiornamento delle pagine",
        slug: "data-aggiornamento-pagine-pubbliche",
        category: "documenti",
        target: ["cittadini"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Eviti di seguire regole vecchie non più valide",
        summary: "Verifica sempre quando è stata aggiornata l'ultima volta la pagina che stai leggendo su un sito pubblico.",
        whyUseful: "Le leggi cambiano spesso. Una guida sul 'Bonus Facciate' del 2021 non è valida nel 2024.",
        steps: [
            "Scorri fino in fondo alla pagina web",
            "Cerca scritte come 'Ultimo aggiornamento', 'Data pubblicazione' o 'Revisione'",
            "Se la data è più vecchia di un anno, cerca una versione più recente",
            "Controlla se c'è un avviso di 'contenuto archiviato'"
        ],
        whatYouNeed: ["Browser"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Seguire una guida trovata su un blog senza controllare la data dell'articolo",
            "Assumere che se il sito è online, l'info è per forza attuale"
        ],
        limitations: [
            "Non tutti i siti indicano chiaramente la data di aggiornamento"
        ],
        sources: [
            {
                title: "Qualità dei dati pubblici",
                organization: "AgID",
                url: "https://www.agid.gov.it/",
                type: "official",
                usedFor: "Standard di trasparenza",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Documenti"]
    },
    {
        title: "No ads per le pratiche pubbliche",
        slug: "no-ads-pratiche-pubbliche",
        category: "sicurezza",
        target: ["cittadini"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Navigazione più pulita e meno rischi di phishing",
        summary: "Installa un ad-blocker nel tuo browser per eliminare le pubblicità ingannevoli che si sovrappongono ai siti PA.",
        whyUseful: "Molti siti 'fake' usano i banner pubblicitari per attirare utenti che stanno cercando servizi governativi.",
        steps: [
            "Scegli un ad-blocker affidabile (es. uBlock Origin)",
            "Installalo come estensione nel tuo browser (Chrome, Firefox, Edge)",
            "Attivalo e vedrai sparire i risultati sponsorizzati in alto nelle ricerche",
            "Ricordati di disattivarlo solo se un sito ufficiale ha problemi di visualizzazione"
        ],
        whatYouNeed: ["Browser su PC"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Installare ad-blocker sospetti che rubano dati",
            "Pensare che l'ad-blocker blocchi anche i malware (non sempre)"
        ],
        limitations: [
            "Alcuni siti istituzionali potrebbero non funzionare correttamente con il blocco attivo"
        ],
        sources: [
            {
                title: "Guida alla navigazione sicura",
                organization: "ACN",
                url: "https://www.acn.gov.it/",
                type: "official",
                usedFor: "Sicurezza browser",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Privacy"]
    },
    {
        title: "Usare solo moduli da siti ufficiali",
        slug: "moduli-siti-ufficiali",
        category: "documenti",
        target: ["cittadini", "famiglie"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Documenti accettati al primo colpo senza rifiuti",
        summary: "Scarica i moduli PDF (es. dichiarazione sostitutiva, delega) solo dai siti degli enti che li richiedono.",
        whyUseful: "Un modulo trovato su un sito di 'modulistica generica' potrebbe essere obsoleto o non contenere le clausole sulla privacy aggiornate.",
        steps: [
            "Individua l'ente destinatario (es. INPS, Comune di Milano)",
            "Vai nella sezione 'Modulistica' o 'Documenti' del loro sito",
            "Scarica l'ultima versione disponibile",
            "Compila digitalmente se possibile per evitare errori di lettura"
        ],
        whatYouNeed: ["Browser", "Lettore PDF"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Usare un modulo vecchio stampato anni fa",
            "Cercare 'modulo delega' su Google Immagini"
        ],
        limitations: [
            "A volte i siti ufficiali sono difficili da navigare per trovare il modulo giusto"
        ],
        sources: [
            {
                title: "Diritto alla trasparenza",
                organization: "Funzione Pubblica",
                url: "https://www.funzionepubblica.gov.it/",
                type: "official",
                usedFor: "Standard modulistica",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Documenti"]
    },
    {
        title: "Salvare in PDF conferme e ricevute online",
        slug: "stampare-pdf-conferme",
        category: "documenti",
        target: ["cittadini", "studenti"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Conservi la prova di quello che hai fatto",
        summary: "Sulla pagina di conferma premi Ctrl+P (Cmd+P su Mac) e scegli «Salva come PDF». Dal telefono si fa dal menu Stampa o Condividi. Gratis, in 1 minuto.",
        whyUseful: "Il PDF si archivia, si invia e si ritrova meglio di uno screenshot. Si può però modificare: se il servizio offre una ricevuta ufficiale, scarica quella.",
        steps: [
            "Se c'è un pulsante «Scarica ricevuta» o «Scarica PDF», usalo: è il documento del servizio, di solito con protocollo o numero d'ordine.",
            "Altrimenti, dal computer premi Ctrl+P (Cmd+P su Mac) sulla pagina di conferma e scegli come destinazione «Salva come PDF» (su Windows anche «Microsoft Print to PDF»).",
            "Android con Chrome: tocca il menu in alto a destra, poi Condividi e Stampa; scegli «Salva come PDF» e la cartella.",
            "iPhone con Safari: tocca Condividi, poi «Modifica»; dal menu scegli «Salva file su», dai un nome al file e tocca Salva.",
            "Chiama il file in modo riconoscibile: data, ente e pratica, per esempio 2026-12-21_INPS_NASpI.pdf.",
            "Apri il PDF e controlla che si leggano data, numero di pratica o d'ordine ed eventuale importo. Tieni una seconda copia altrove.",
        ],
        whatYouNeed: [
            "Un browser su computer o telefono",
            "La pagina di conferma ancora aperta",
        ],
        officialLinks: ["googleChromeStampa", "appleSalvaPdf"],
        commonErrors: [
            "Chiudere la pagina di conferma prima di salvare: a volte non si riapre",
            "Affidarsi a uno screenshot senza data né numero di pratica",
            "Non controllare che il PDF si apra e sia completo",
        ],
        limitations: [
            "La stampa di una pagina web non è una ricevuta ufficiale: nelle contestazioni conta soprattutto il documento rilasciato dal servizio",
            "Alcune pagine si stampano male: controlla che non manchino parti",
        ],
        relatedGuides: ["modulo-18-consumatori/come-salvare-prove-acquisto-scontrini"],
        sources: [
            {
                title: "Stampa da Chrome",
                organization: "Google",
                url: "https://support.google.com/chrome/answer/1069693?hl=it",
                type: "official",
                usedFor: "Stampa e salvataggio in PDF da computer e Android",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Annotare e salvare una pagina web come PDF in Safari su iPhone",
                organization: "Apple",
                url: "https://support.apple.com/it-it/guide/iphone/iphfd5b616b5/ios",
                type: "official",
                usedFor: "Salvataggio in PDF da iPhone",
                lastCheckedAt: "2026-12-21"
            },
        ],
        lastReviewedAt: "2026-12-21",
        badges: ["Risparmia tempo", "Documenti"]
    },
    {
        title: "Pratica online vs sportello",
        slug: "pratica-online-vs-sportello",
        category: "documenti",
        target: ["cittadini", "anziani"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Scegli la via più veloce e meno stressante",
        summary: "Prima di andare in ufficio, controlla se la pratica può essere fatta online. Spesso è obbligatorio o molto più rapido.",
        whyUseful: "Molti uffici ormai ricevono solo su appuntamento e per casi che non si possono risolvere digitalmente.",
        steps: [
            "Cerca il servizio sul sito dell'ente",
            "Verifica se c'è un pulsante 'Accedi al servizio' con SPID/CIE",
            "Controlla i tempi di risposta dichiarati per l'online",
            "Valuta se la complessità richiede un operatore umano o se bastano pochi click"
        ],
        whatYouNeed: ["SPID o CIE", "Accesso internet"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Andare in Comune per un certificato che su ANPR si scarica in 2 minuti",
            "Non sapere che alcune pratiche sono ormai *solo* online"
        ],
        limitations: [
            "Il digital divide colpisce chi non ha competenze o strumenti"
        ],
        sources: [
            {
                title: "Relazione sulla digitalizzazione PA",
                organization: "Dipartimento Trasformazione Digitale",
                url: "https://innovazione.gov.it/",
                type: "official",
                usedFor: "Statistiche e trend",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Risparmia tempo", "Documenti"]
    },
    {
        title: "Documenti PDF separati",
        slug: "documenti-pdf-separati",
        category: "documenti",
        target: ["cittadini", "lavoratori"],
        difficulty: "media",
        time: "2 minuti",
        benefit: "Eviti rifiuti dal sistema di upload",
        summary: "Non scansionare 10 documenti diversi in un unico file PDF a meno che non sia esplicitamente richiesto.",
        whyUseful: "I sistemi della PA spesso chiedono file distinti per 'Carta Identità', 'Codice Fiscale' e 'Modulo A'. Se carichi un file unico, la pratica viene bloccata.",
        steps: [
            "Scansiona ogni documento separatamente",
            "Controlla i requisiti del sito (es. 'caricare fronte e retro in un unico file')",
            "Usa tool online (o Anteprima su Mac) per dividere o unire PDF se necessario",
            "Controlla il peso di ogni singolo file"
        ],
        whatYouNeed: ["Scanner o App smartphone", "Tool PDF"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Caricare un PDF di 50 pagine quando serviva solo la prima",
            "Non dividere i documenti dei vari familiari"
        ],
        limitations: [
            "Richiede un minimo di dimestichezza con la gestione dei file PDF"
        ],
        sources: [
            {
                title: "Guida all'invio telematico",
                organization: "Agenzia delle Entrate",
                url: "https://www.agenziaentrate.gov.it/",
                type: "official",
                usedFor: "Specifiche tecniche",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Documenti"]
    },
    {
        title: "Nomi file semplici per l'upload",
        slug: "nomi-file-semplici-upload",
        category: "documenti",
        target: ["cittadini"],
        difficulty: "facile",
        time: "30 secondi",
        benefit: "Eviti errori tecnici inspiegabili dei siti web",
        summary: "Evita spazi, accenti e simboli strani nei nomi dei file che carichi sui siti della PA.",
        whyUseful: "Molti vecchi server della PA vanno in errore se carichi un file chiamato 'Carta d'identità di papà.pdf'. Meglio 'CI_Papa.pdf'.",
        steps: [
            "Controlla il nome del file prima di cliccare 'Invia'",
            "Rimuovi spazi e sostituiscili con _",
            "Rimuovi accenti (es. da 'è' a 'e')",
            "Non usare caratteri come @, #, $, %, ( )"
        ],
        whatYouNeed: ["File manager"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Usare nomi troppo lunghi (oltre i 50 caratteri)",
            "Mantenere il nome originale della foto dello smartphone"
        ],
        limitations: [
            "È un accorgimento tecnico per superare i limiti di sistemi vecchi"
        ],
        sources: [
            {
                title: "Linee guida accessibilità e usabilità",
                organization: "AgID",
                url: "https://www.agid.gov.it/",
                type: "official",
                usedFor: "Best practices tecniche",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Risparmia tempo"]
    },
    {
        title: "Scaricare ricevuta prima di chiudere",
        slug: "scaricare-ricevuta-prima-chiudere",
        category: "documenti",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "10 secondi",
        benefit: "Nessun dubbio sull'esito della pratica",
        summary: "Non dare per scontato che la ricevuta ti arrivi via email. Scaricala sempre dalla pagina di conferma.",
        whyUseful: "In caso di bug del sistema o email smarrita, quella ricevuta scaricata è l'unica prova del tuo adempimento legale.",
        steps: [
            "Trova il pulsante 'Scarica Ricevuta' o 'Download PDF'",
            "Clicca prima di chiudere il browser o fare il logout",
            "Verifica che il file si sia salvato correttamente nella tua cartella",
            "Se non c'è il tasto, stampa la pagina in PDF"
        ],
        whatYouNeed: ["Browser"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Chiudere la scheda appena compare 'Successo'",
            "Pensare che la ricevuta sia sempre disponibile nell'area riservata (non sempre lo è subito)"
        ],
        limitations: [
            "Alcuni sistemi generano la ricevuta dopo qualche ora, in quel caso segnati il numero pratica"
        ],
        sources: [
            {
                title: "Diritti del cittadino digitale",
                organization: "Difensore Civico Digitale",
                url: "https://www.agid.gov.it/it/agenzia/difensore-civico-il-digitale",
                type: "official",
                usedFor: "Tutela",
                lastCheckedAt: "2026-12-13"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Documenti"]
    },
    {
        title: "Lista credenziali senza password",
        slug: "lista-credenziali-no-password",
        category: "sicurezza",
        target: ["cittadini", "anziani"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Rapida consultazione senza rischi di sicurezza",
        summary: "Tieni un foglio (o file) con i nomi utente e i servizi, ma MAI le password accanto.",
        whyUseful: "Spesso il problema non è la password, ma non ricordarsi con quale email ci si è registrati a un servizio (es. 'ho usato quella del lavoro o quella privata?').",
        steps: [
            "Crea una tabella: Servizio | Email/User usato | Note (no password)",
            "Aggiungi i servizi principali: INPS, Comune, Banca, Email, Social",
            "Tienila a portata di mano vicino al PC",
            "Usa un Password Manager per le password vere e proprie"
        ],
        whatYouNeed: ["App Note o Carta"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Scrivere la password accanto al nome utente",
            "Attaccare il foglio con le password sullo schermo del PC"
        ],
        limitations: [
            "Ti costringe comunque a ricordare o recuperare la password separatamente"
        ],
        sources: [
            {
                title: "Consigli per la sicurezza informatica",
                organization: "ACN",
                url: "https://www.acn.gov.it/",
                type: "official",
                usedFor: "Igiene digitale",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Evita errore"]
    },
    {
        title: "Mini scheda dati ricorrenti",
        slug: "mini-scheda-dati-ricorrenti",
        category: "documenti",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Velocità incredibile nella compilazione moduli",
        summary: "Tieni un file di testo con i dati che scrivi continuamente: Codice Fiscale, IBAN, Partita IVA, Numero Documento.",
        whyUseful: "Invece di andare ogni volta a prendere il portafoglio, fai copia-incolla. Eviti anche refusi (es. scambiare uno 0 con una O nel CF).",
        steps: [
            "Apri un'app di note sicura",
            "Scrivi i tuoi dati principali e quelli dei tuoi familiari",
            "Usa il copia-incolla durante la compilazione dei form online",
            "Verifica i dati una volta per tutte per essere sicuro che siano corretti"
        ],
        whatYouNeed: ["App Note"],
        officialLinks: ["anprHome"],
        commonErrors: [
            "Sbagliare a digitare il Codice Fiscale e bloccare la pratica",
            "Cercare l'IBAN in vecchie chat di WhatsApp ogni volta"
        ],
        limitations: [
            "Non memorizzare password in questo file, solo dati anagrafici o pubblici"
        ],
        sources: [
            {
                title: "Produttività digitale",
                organization: "Busssola",
                url: "https://busssola.com/",
                type: "expert",
                usedFor: "Metodologia",
                lastCheckedAt: "2026-08-14"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Risparmia tempo", "Documenti"]
    },
    {
        title: "Carta persa o rubata: bloccala subito dall'app",
        slug: "bloccare-carta-da-app",
        category: "soldi",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Fermi i pagamenti non autorizzati e limiti le perdite",
        summary: "Apri l'app della banca e blocca la carta: blocco temporaneo se pensi di ritrovarla, definitivo se è rubata o clonata. Poi avvisa la banca. Bastano 2 minuti.",
        whyUseful: "Dopo che hai avvisato la banca, l'uso da parte di altri della carta persa o rubata non è a tuo carico, salvo tua frode. Prima dell'avviso puoi perdere fino a 50 euro, o tutto in caso di colpa grave.",
        steps: [
            "Apri l'app della banca, vai alla sezione carte e scegli quella giusta. Se pensi di ritrovarla usa il blocco temporaneo, se c'è; se è stata rubata o clonata scegli il blocco definitivo.",
            "Non riesci a entrare nell'app? Chiama il numero per il blocco indicato dalla banca o dall'emittente (sito, estratto conto o contratto). Salvalo in rubrica oggi stesso.",
            "Controlla i movimenti. Se vedi pagamenti che non hai fatto, contestali subito, meglio per iscritto: di regola la banca li rimborsa entro la fine del giorno lavorativo successivo, salvo un motivato sospetto di frode.",
            "Se la carta è stata rubata o usata da altri, fai denuncia ai Carabinieri o alla Polizia e conserva la copia.",
            "Ti hanno preso anche il telefono? Chiama la banca da un altro apparecchio e fai bloccare anche le carte salvate nel portafoglio digitale.",
            "Con la nuova carta aggiorna abbonamenti, bollette e pagamenti salvati.",
        ],
        whatYouNeed: [
            "L'app della banca o il numero per il blocco",
            "La data dell'ultimo pagamento che hai fatto tu, per riconoscere quelli sospetti",
        ],
        officialLinks: ["bdiGuidaPagamentiOnline", "psSegnalaOnline", "abfHome"],
        commonErrors: [
            "Aspettare di tornare a casa: prima dell'avviso le perdite possono restare a tuo carico",
            "Usare solo il blocco temporaneo con una carta rubata o clonata",
            "Comunicare PIN, password o codici temporanei a chi ti chiama dicendo di essere la banca",
        ],
        limitations: [
            "Il blocco temporaneo non esiste in tutte le app",
            "Il blocco non annulla i pagamenti già fatti: quelli non autorizzati vanno contestati al più presto, e comunque entro 13 mesi",
            "Merce non consegnata o difettosa è un'altra cosa: c'è il chargeback, se il circuito della carta lo prevede",
        ],
        relatedGuides: ["modulo-14-soldi-banche-truffe/come-bloccare-una-carta-clonata"],
        sources: [
            {
                title: "D.Lgs. 27 gennaio 2010, n. 11 (artt. 7, 9, 11, 12)",
                organization: "Normattiva",
                url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2010-01-27;11",
                type: "official",
                usedFor: "Obbligo di avviso, rimborso e limite di 50 euro",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "I pagamenti nel commercio elettronico in parole semplici",
                organization: "Banca d'Italia",
                url: "https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-pagamenti-comm-elettronico/guide-BI-i-pagamenti-nel-commercio-elettronico-ITA.pdf",
                type: "official",
                usedFor: "Contestazioni entro 13 mesi e chargeback",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Truffe: come difendersi",
                organization: "Banca d'Italia - Economia per tutti",
                url: "https://economiapertutti.bancaditalia.it/aree-tematiche/pagamenti/truffe-nei-pagamenti-e-cybersicurezza/",
                type: "official",
                usedFor: "Cosa fare in caso di furto o smarrimento della carta",
                lastCheckedAt: "2026-12-21"
            },
        ],
        lastReviewedAt: "2026-12-21",
        badges: ["Sicurezza", "Urgente"]
    },
    {
        title: "Impostare limiti giornalieri carta",
        slug: "limiti-giornalieri-carta",
        category: "soldi",
        target: ["cittadini", "famiglie"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Limiti i danni in caso di clonazione",
        summary: "Abbassa i limiti di spesa giornalieri e mensili della tua carta al minimo necessario per le tue spese abituali.",
        whyUseful: "Se ti clonano la carta e il limite è 500€, non potranno svuotarti il conto se hai 5000€. Puoi alzarli al volo quando devi fare un acquisto grande.",
        steps: [
            "Accedi all'area carte della tua banca",
            "Cerca 'Limiti di spesa' o 'Massimali'",
            "Imposta una soglia di sicurezza (es. 200€ al giorno)",
            "Salva le impostazioni"
        ],
        whatYouNeed: ["App o Sito Banca"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Tenere massimali altissimi per pigrizia",
            "Dimenticare di averli abbassati e trovarsi alla cassa impossibilitati a pagare"
        ],
        limitations: [
            "Alcune banche richiedono un tempo di attesa o un OTP per modificare i limiti"
        ],
        sources: [
            {
                title: "Guida all'uso sicuro delle carte",
                organization: "ABI",
                url: "https://www.abi.it/",
                type: "institutional",
                usedFor: "Linee guida",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Soldi"]
    },
    {
        title: "Disattivare pagamenti online se non usati",
        slug: "disattivare-pagamenti-online",
        category: "soldi",
        target: ["cittadini"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Protezione totale contro acquisti web fraudolenti",
        summary: "Molte app bancarie permettono di disabilitare gli acquisti online lasciando attivi quelli fisici.",
        whyUseful: "Se non compri mai online o usi una carta dedicata, disattivare la funzione sulla carta principale annulla il rischio di frodi web.",
        steps: [
            "Vai nelle impostazioni della carta nell'app",
            "Cerca l'interruttore 'Acquisti online' o 'E-commerce'",
            "Spegni la funzione",
            "Riaccendila solo nei 5 minuti in cui devi fare un acquisto"
        ],
        whatYouNeed: ["Smartphone", "App Banca"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Lasciare tutto attivo 'per comodità'",
            "Pensare che basti il 3D Secure per essere sicuri al 100%"
        ],
        limitations: [
            "Un po' scomodo se fai acquisti online frequenti"
        ],
        sources: [
            {
                title: "Difesa dai cyber-attacchi finanziari",
                organization: "CERTFin",
                url: "https://www.certfin.it/",
                type: "official",
                usedFor: "Cybersecurity finanziaria",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Privacy"]
    },
    {
        title: "Attivare notifiche push per i pagamenti",
        slug: "notifiche-push-pagamenti",
        category: "soldi",
        target: ["cittadini", "famiglie"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Accorgersi di una truffa nel momento esatto in cui avviene",
        summary: "Attiva gli avvisi in tempo reale per ogni operazione sulla tua carta o conto corrente.",
        whyUseful: "Se ricevi una notifica di una spesa che non hai fatto, puoi bloccare la carta immediatamente, limitando i danni a pochi euro.",
        steps: [
            "Vai nelle impostazioni notifiche dell'app bancaria",
            "Attiva le notifiche push per 'Pagamenti', 'Prelievi' e 'Bonifici'",
            "Se possibile, imposta la soglia a 0€ (notifica per ogni spesa)",
            "Assicurati che l'app abbia il permesso di mostrare notifiche sullo smartphone"
        ],
        whatYouNeed: ["Smartphone", "App Banca"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Usare solo gli SMS (spesso a pagamento) quando le push sono gratis",
            "Ignorare le notifiche pensando sia pubblicità"
        ],
        limitations: [
            "Richiede connessione dati attiva per ricevere la notifica in tempo reale"
        ],
        sources: [
            {
                title: "Sicurezza digitale nei pagamenti",
                organization: "Banca d'Italia",
                url: "https://www.bancaditalia.it/",
                type: "official",
                usedFor: "Best practices",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Soldi"]
    },
    {
        title: "Carta virtuale per comprare su siti che non conosci",
        slug: "carte-virtuali-siti-nuovi",
        category: "soldi",
        target: ["cittadini", "studenti"],
        difficulty: "media",
        time: "5 minuti",
        benefit: "I dati della tua carta principale non finiscono sul sito",
        summary: "Prima controlla chi vende, poi paga con una carta virtuale o prepagata caricata solo con quanto serve. Si fa dall'app della banca, se offre il servizio.",
        whyUseful: "Una carta virtuale usa e getta, o con un limite basso, riduce quello che può spendere chi ruba i dati. Non ti protegge però da un venditore che non spedisce.",
        steps: [
            "Cerca chi vende: un negozio online con sede in Italia deve indicare nome o ragione sociale, sede, un contatto email, iscrizione al registro imprese o REA e partita IVA.",
            "Controlla la partita IVA con il servizio dell'Agenzia delle Entrate: dice se è attiva, sospesa o cessata e a chi è intestata.",
            "Diffida dei prezzi troppo bassi e cerca recensioni anche fuori dal sito. Il lucchetto e https non bastano: anche i siti falsi possono averli.",
            "Nell'app della banca crea una carta virtuale e, se puoi, scegli usa e getta o un limite pari all'importo. Senza questo servizio usa una prepagata ricaricata solo per quell'acquisto.",
            "Paga con carta o portafoglio digitale, mai con ricariche o bonifici a uno sconosciuto: lì non c'è il chargeback delle carte.",
            "Salva conferma d'ordine, ricevuta e pagina del prodotto. Per gli acquisti a distanza di norma hai 14 giorni dalla consegna per recedere, con eccezioni.",
            "La merce non arriva? Contesta il pagamento con la banca, chiedendo il chargeback se il circuito lo prevede, e segnala il sito alla Polizia Postale.",
        ],
        whatYouNeed: [
            "Un'app bancaria con carte virtuali, oppure una prepagata",
            "La partita IVA del venditore (di solito è in fondo alla pagina)",
        ],
        officialLinks: ["adeVerificaPiva", "bdiGuidaPagamentiOnline", "psSegnalaOnline"],
        commonErrors: [
            "Usare una carta usa e getta per un abbonamento: il rinnovo fallisce",
            "Credere che la carta virtuale faccia arrivare il prodotto o ti rimborsi da sola",
            "Fidarsi solo del lucchetto nel browser",
        ],
        limitations: [
            "Non tutte le banche offrono carte virtuali o usa e getta, e possono avere un costo: controlla prima",
            "Il chargeback segue le regole del circuito della carta e non è garantito",
        ],
        relatedGuides: ["modulo-18-consumatori/chargeback-contestare-pagamento-carta"],
        sources: [
            {
                title: "D.Lgs. 9 aprile 2003, n. 70 (art. 7)",
                organization: "Normattiva",
                url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2003-04-09;70~art7",
                type: "official",
                usedFor: "Informazioni che il venditore online deve indicare",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Calendario dell'avvento cyber: i consigli per acquistare online in sicurezza",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/notizie/articolo/calendario-dellavvento-cyber-i-consigli-per-acquistare-online-in-sicurezza/index.html",
                type: "official",
                usedFor: "Recensioni, prezzi troppo bassi e carta prepagata",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "I pagamenti nel commercio elettronico in parole semplici",
                organization: "Banca d'Italia",
                url: "https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-pagamenti-comm-elettronico/guide-BI-i-pagamenti-nel-commercio-elettronico-ITA.pdf",
                type: "official",
                usedFor: "Chargeback e sicurezza dei pagamenti online",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Codice del consumo (artt. 52 e 59)",
                organization: "Normattiva",
                url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206",
                type: "official",
                usedFor: "Recesso di 14 giorni negli acquisti a distanza",
                lastCheckedAt: "2026-12-21"
            },
        ],
        lastReviewedAt: "2026-12-21",
        badges: ["Sicurezza", "Privacy"]
    },
    {
        title: "No salvataggio carte su siti occasionali",
        slug: "no-salvataggio-carte-siti-occasionali",
        category: "soldi",
        target: ["cittadini"],
        difficulty: "facile",
        time: "10 secondi",
        benefit: "Meno tracce dei tuoi dati finanziari sul web",
        summary: "Quando paghi, non spuntare mai 'Salva i dati della carta per la prossima volta' su siti che usi raramente.",
        whyUseful: "Ogni sito che memorizza la tua carta è un potenziale punto di furto dati se il sito subisce un attacco informatico.",
        steps: [
            "Inserisci i dati per il pagamento",
            "Cerca la casella pre-selezionata 'Salva dati' o 'Memorizza'",
            "Togli la spunta",
            "Se l'hai già fatto in passato, vai nel tuo profilo sul sito e rimuovi il metodo di pagamento salvato"
        ],
        whatYouNeed: ["Attenzione durante il checkout"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Dimenticare la spunta attiva per fretta",
            "Salvare la carta su siti di piccoli negozi locali meno protetti"
        ],
        limitations: [
            "Dover reinserire i dati la prossima volta (ma è più sicuro)"
        ],
        sources: [
            {
                title: "Protezione dati e pagamenti",
                organization: "Garante Privacy",
                url: "https://www.garanteprivacy.it/",
                type: "official",
                usedFor: "Linee guida privacy",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Privacy"]
    },
    {
        title: "Controllo IBAN dei bonifici",
        slug: "controllo-iban-bonifici",
        category: "soldi",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Eviti di mandare soldi a sconosciuti o truffatori",
        summary: "Prima di confermare un bonifico, verifica sempre che l'intestatario corrisponda davvero all'IBAN inserito.",
        whyUseful: "Esistono virus (Clipper) che cambiano l'IBAN negli appunti quando fai copia-incolla. Finiresti per pagare un truffatore senza accorgertene.",
        steps: [
            "Copia l'IBAN",
            "Incollalo nella tua app bancaria",
            "Rileggi le ultime 4 cifre dell'IBAN originale e confrontale con quelle incollate",
            "Verifica se la tua banca ti mostra il nome dell'intestatario prima di confermare",
            "Usa il servizio CBILL se devi pagare bollettini, è più sicuro dell'IBAN manuale"
        ],
        whatYouNeed: ["IBAN corretto", "App Banca"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Fare affidamento solo sul copia-incolla",
            "Non controllare l'intestatario"
        ],
        limitations: [
            "I bonifici istantanei non sono revocabili, il controllo deve essere preventivo"
        ],
        sources: [
            {
                title: "Sicurezza bonifici online",
                organization: "CERTFin",
                url: "https://www.certfin.it/",
                type: "official",
                usedFor: "Allerta malware",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Soldi"]
    },
    {
        title: "Doppio canale per verifica IBAN",
        slug: "doppio-canale-verifica-iban",
        category: "sicurezza",
        target: ["cittadini", "lavoratori"],
        difficulty: "media",
        time: "2 minuti",
        benefit: "Sei certo che l'IBAN non sia stato manomesso da un hacker",
        summary: "Se ricevi un IBAN via email (es. da un fornitore o per un affitto), chiedi conferma tramite un altro mezzo (es. telefonata o SMS).",
        whyUseful: "Esistono attacchi (BEC - Business Email Compromise) in cui gli hacker entrano nelle email e cambiano l'IBAN sulle fatture per farsi mandare i soldi.",
        steps: [
            "Ricevi l'email con l'IBAN",
            "Non cliccare sul tasto 'Paga ora' nell'email",
            "Chiama il mittente a un numero che già conosci (non quello scritto nell'email sospetta!)",
            "Dettagli le ultime cifre dell'IBAN per conferma"
        ],
        whatYouNeed: ["Telefono", "Contatto verificato"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Fidarsi ciecamente di un PDF arrivato via email",
            "Chiamare il numero indicato nella stessa email potenzialmente falsa"
        ],
        limitations: [
            "Richiede un passaggio in più che può sembrare paranoico, ma salva migliaia di euro"
        ],
        sources: [
            {
                title: "Truffe BEC: come difendersi",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/",
                type: "official",
                usedFor: "Prevenzione frodi",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Soldi"]
    },
    {
        title: "No al finto operatore antifrode",
        slug: "no-finto-operatore-antifrode",
        category: "truffe",
        target: ["cittadini", "anziani"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Non regali l'accesso al tuo conto ai truffatori",
        summary: "Se ricevi una chiamata da qualcuno che dice di essere della tua banca e ti chiede di fare operazioni 'per sicurezza', riattacca.",
        whyUseful: "I truffatori usano lo 'spoofing' per far apparire il numero reale della banca sul tuo schermo. La banca vera non ti chiederà mai di spostare soldi o dare codici.",
        steps: [
            "Ascolta il messaggio: se parlano di 'bonifici sospetti' o 'conto clonato', mantieni la calma",
            "Non dare MAI codici OTP o PIN al telefono",
            "Riattacca senza dare spiegazioni",
            "Chiama tu la banca usando il numero scritto dietro la tua carta fisica"
        ],
        whatYouNeed: ["Consapevolezza", "Numero ufficiale banca"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Pensare che siccome il numero è quello della banca, la chiamata sia vera",
            "Farsi prendere dal panico e seguire le istruzioni del truffatore"
        ],
        limitations: [
            "I truffatori sono molto persuasivi e gentili"
        ],
        sources: [
            {
                title: "Vademecum sicurezza bancaria",
                organization: "ABI",
                url: "https://www.abi.it/",
                type: "institutional",
                usedFor: "Allerta truffe",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Urgente"]
    },
    {
        title: "No OTP al telefono da banca",
        slug: "no-otp-telefono-banca",
        category: "sicurezza",
        target: ["cittadini"],
        difficulty: "facile",
        time: "30 secondi",
        benefit: "Protezione della tua identità digitale",
        summary: "Nessun operatore della banca, di Poste o di Amazon ti chiederà mai di leggere a voce il codice OTP che ti è arrivato via SMS.",
        whyUseful: "Il codice OTP serve per confermare un'operazione che *tu* hai iniziato. Se te lo chiedono, vuol dire che *loro* stanno cercando di rubarti l'account.",
        steps: [
            "Ricevi un SMS con un codice (OTP)",
            "Leggi bene il testo dell'SMS: spesso c'è scritto 'Non comunicare a nessuno'",
            "Se qualcuno al telefono te lo chiede, è un truffatore",
            "Chiudi la chiamata immediatamente"
        ],
        whatYouNeed: ["Attenzione ai messaggi"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Pensare che sia una procedura di verifica standard",
            "Confondere l'operatore del call center con un hacker"
        ],
        limitations: [
            "Nessuna: è una regola ferrea da seguire sempre"
        ],
        sources: [
            {
                title: "Sicurezza dei conti correnti",
                organization: "Banca d'Italia",
                url: "https://www.bancaditalia.it/",
                type: "official",
                usedFor: "Educazione",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Evita errore"]
    },
    {
        title: "Salvare prove di contestazione",
        slug: "salvare-prove-contestazione",
        category: "consumatori",
        target: ["cittadini"],
        difficulty: "media",
        time: "5 minuti",
        benefit: "Vinci i reclami grazie a prove oggettive",
        summary: "In caso di disservizi (treno in ritardo, pacco rotto), salva subito foto, screenshot e orari.",
        whyUseful: "Le aziende spesso chiedono prove che dopo qualche giorno sono difficili da recuperare. Avere tutto pronto accelera il rimborso.",
        steps: [
            "Fai una foto al tabellone dei ritardi o al pacco danneggiato (prima di aprirlo)",
            "Salva l'email di conferma ordine",
            "Segnati il nome dell'operatore se parli con un call center",
            "Tieni tutto in una cartella 'Reclami'"
        ],
        whatYouNeed: ["Smartphone", "App Note"],
        officialLinks: ["paypalRisoluzioni"],
        commonErrors: [
            "Buttare l'imballaggio prima di aver verificato il prodotto",
            "Non fare foto pensando che basti la parola"
        ],
        limitations: [
            "Non garantisce il rimborso, ma lo rende molto più probabile"
        ],
        sources: [
            {
                title: "Guida ai diritti dei consumatori",
                organization: "MIMIT",
                url: "https://www.mimit.gov.it/",
                type: "official",
                usedFor: "Normativa",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Soldi", "Documenti"]
    },
    {
        title: "Causali chiare per i bonifici",
        slug: "causali-chiare-bonifici",
        category: "soldi",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Eviti controlli fiscali o problemi con il destinatario",
        summary: "Scrivi sempre causali precise ed esaustive, evitando termini generici come 'regalo' o 'spese'.",
        whyUseful: "Una causale come 'Saldo fattura n. 12 del 2024' è inattaccabile. 'Soldi per te' potrebbe attirare l'attenzione dell'Agenzia delle Entrate per accertamenti.",
        steps: [
            "Indica l'oggetto della spesa",
            "Inserisci riferimenti a contratti o fatture se esistono",
            "Se è un regalo tra parenti, scrivi 'Liberalità per compleanno' o simile",
            "Evita battute o scritte goliardiche (restano per sempre nell'estratto conto)"
        ],
        whatYouNeed: ["Bonifico in corso"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Lasciare la causale vuota",
            "Usare causali scherzose che sembrano sospette ai sistemi automatici"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Tracciabilità dei pagamenti",
                organization: "Agenzia delle Entrate",
                url: "https://www.agenziaentrate.gov.it/",
                type: "official",
                usedFor: "Norme fiscali",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Soldi"]
    },
    {
        title: "Disdire abbonamenti Apple, Google Play e PayPal",
        slug: "controllare-abbonamenti-digitali",
        category: "soldi",
        target: ["cittadini", "studenti"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Trovi i rinnovi attivi e smetti di pagare quello che non usi",
        summary: "Su iPhone: Impostazioni, il tuo nome, Abbonamenti. Su Android: Google Play. Su PayPal: Pagamenti automatici. È gratis e bastano 5 minuti.",
        whyUseful: "Una prova gratuita non disdetta diventa un addebito a ogni rinnovo. Per esempio: 5 euro al mese dimenticati per 3 anni sono 180 euro.",
        steps: [
            "iPhone o iPad: apri Impostazioni, tocca il tuo nome e poi «Abbonamenti». Scegli l'abbonamento e tocca «Annulla abbonamento»: se il tasto non c'è o vedi una scadenza scritta in rosso, è già annullato.",
            "Senza iPhone: per un abbonamento fatturato da Apple entra su account.apple.com con il tuo Apple Account e segui le istruzioni.",
            "Android: apri Google Play con l'account Google giusto, tocca l'icona del profilo, poi «Pagamenti e abbonamenti» e «Abbonamenti». Scegli il servizio e tocca «Annulla abbonamento».",
            "PayPal: dal sito apri Impostazioni, Pagamenti, «Pagamenti automatici», scegli il commerciante e annulla. Poi controlla se con lui hai ancora un contratto attivo.",
            "Abbonamenti presi sul sito di un servizio (streaming, palestra, software) e pagati con carta o conto: disdici lì, secondo il contratto, e salva la conferma. Con la banca puoi revocare l'autorizzazione ai pagamenti successivi, ma il contratto non si chiude da solo.",
            "Addebito diretto sul conto (SDD): di norma puoi farti rimborsare entro 8 settimane dall'addebito. Per fermare il prossimo, revoca l'ordine entro la fine del giorno lavorativo prima.",
            "Contratto appena concluso online: di norma hai 14 giorni per recedere, con eccezioni (per esempio un contenuto digitale che hai chiesto di avere subito). Nei contratti online conclusi dal 19 giugno 2026 in poi il sito deve offrire la funzione «recedere dal contratto qui».",
        ],
        whatYouNeed: [
            "Il telefono o il computer con i tuoi account",
            "Le credenziali Apple, Google o PayPal",
            "Per gli abbonamenti presi sul sito di un servizio: l'email di conferma o il contratto",
        ],
        officialLinks: ["appleAnnullaAbbonamento", "appleRimborsi", "googlePlayAbbonamenti"],
        commonErrors: [
            "Cancellare l'app e credere di aver disdetto: l'abbonamento resta attivo",
            "Cercare nell'account sbagliato: un secondo Apple Account o un altro indirizzo Google",
            "Disdire una prova gratuita all'ultimo minuto: Apple chiede di annullare almeno 24 ore prima della fine",
        ],
        limitations: [
            "Le liste di Apple e Google mostrano solo quello che paghi tramite loro",
            "Disdire ferma i rinnovi ma non restituisce quanto già pagato. Per un addebito Apple puoi chiedere il rimborso su reportaproblem.apple.com: la richiesta non è sempre accolta",
        ],
        relatedGuides: ["modulo-18-consumatori/recesso-entro-14-giorni-guida"],
        sources: [
            {
                title: "Annullare un abbonamento Apple",
                organization: "Apple",
                url: "https://support.apple.com/it-it/118428",
                type: "official",
                usedFor: "Percorsi su iPhone e web, prova gratuita",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Annullare, sospendere o modificare un abbonamento su Google Play",
                organization: "Google",
                url: "https://support.google.com/googleplay/answer/7018481?hl=it",
                type: "official",
                usedFor: "Disdetta su Android, app disinstallata, account giusto",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "D.Lgs. 27 gennaio 2010, n. 11 (artt. 5, 13, 14, 17)",
                organization: "Normattiva",
                url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2010-01-27;11",
                type: "official",
                usedFor: "Revoca dei pagamenti e rimborso degli addebiti diretti",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Codice del consumo (artt. 52, 54-bis, 59)",
                organization: "Normattiva",
                url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206",
                type: "official",
                usedFor: "Recesso nei contratti a distanza e funzione di recesso online",
                lastCheckedAt: "2026-12-21"
            },
        ],
        lastReviewedAt: "2026-12-21",
        badges: ["Soldi", "Risparmia tempo"]
    },
    {
        title: "Screenshot ordini e tracking",
        slug: "screenshot-ordini-tracking",
        category: "consumatori",
        target: ["cittadini"],
        difficulty: "facile",
        time: "30 secondi",
        benefit: "Prova d'acquisto se il sito sparisce o l'email si perde",
        summary: "Fai sempre uno screenshot della pagina di conferma ordine appena hai pagato online.",
        whyUseful: "A volte i siti di e-commerce hanno bug e non inviano l'email. Lo screenshot col numero d'ordine è la tua unica garanzia.",
        steps: [
            "Completa il pagamento",
            "Cattura lo schermo della pagina di riepilogo",
            "Assicurati che si veda bene il numero ordine e l'importo",
            "Salva anche il numero di tracking quando ti viene fornito"
        ],
        whatYouNeed: ["Smartphone o PC"],
        officialLinks: ["paypalRisoluzioni"],
        commonErrors: [
            "Chiudere la pagina pensando 'mi arriverà l'email'",
            "Non salvare il codice di tracciamento della spedizione"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Shopping online sicuro",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/",
                type: "official",
                usedFor: "Consigli",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Soldi", "Documenti"]
    },
    {
        title: "Codici backup offline",
        slug: "codici-backup-offline",
        category: "sicurezza",
        target: ["cittadini"],
        difficulty: "media",
        time: "5 minuti",
        benefit: "Non resti chiuso fuori dai tuoi account se perdi il telefono",
        summary: "Quando attivi la 2FA, il sito ti dà dei codici di emergenza. Stampali o scrivili su carta.",
        whyUseful: "Se il tuo telefono si rompe o viene rubato, non potrai ricevere i codici OTP. Senza i codici di backup, potresti perdere l'account per sempre.",
        steps: [
            "Genera i codici di backup nelle impostazioni sicurezza (es. Google, Facebook)",
            "Stampa il PDF o scrivili a mano",
            "Nascondi il foglio in un posto sicuro in casa (non nel portafoglio!)",
            "Considera di darne una copia a una persona di estrema fiducia"
        ],
        whatYouNeed: ["Codici generati dal sito", "Carta e penna"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Salvare i codici di backup solo sullo stesso telefono che dovrebbero proteggere",
            "Pensare che 'tanto non succederà nulla al telefono'"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Sicurezza degli account",
                organization: "CERT-AGID",
                url: "https://cert-agid.gov.it/",
                type: "official",
                usedFor: "Best practices",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Evita errore"]
    },
    {
        title: "Autorizzazioni app iPhone/Android",
        slug: "autorizzazioni-app-smartphone",
        category: "privacy",
        target: ["cittadini"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Maggiore durata della batteria e più privacy",
        summary: "Revisiona i permessi (fotocamera, microfono, contatti) che hai dato alle app sul tuo telefono.",
        whyUseful: "Perché un'app di torcia o di calcolatrice dovrebbe aver bisogno di leggere i tuoi contatti? Negare permessi inutili protegge la tua vita privata.",
        steps: [
            "Impostazioni -> Privacy -> Gestione autorizzazioni (Android)",
            "Impostazioni -> Privacy e sicurezza (iPhone)",
            "Controlla le categorie critiche: Microfono, Fotocamera, Posizione",
            "Disattiva l'accesso per le app che non ne hanno un bisogno reale per funzionare"
        ],
        whatYouNeed: ["Smartphone"],
        officialLinks: ["garanteModulistica"],
        commonErrors: [
            "Cliccare sempre 'Consenti' a tutto durante l'installazione",
            "Pensare che se l'app è famosa sia per forza rispettosa della privacy"
        ],
        limitations: [
            "Alcune app potrebbero smettere di funzionare correttamente"
        ],
        sources: [
            {
                title: "Guida alla privacy smartphone",
                organization: "Garante Privacy",
                url: "https://www.garanteprivacy.it/",
                type: "official",
                usedFor: "Linee guida",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Privacy", "Sicurezza"]
    },
    {
        title: "No posizione per app inutili",
        slug: "no-posizione-app-inutili",
        category: "privacy",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Eviti il pedinamento digitale costante",
        summary: "Imposta la localizzazione GPS solo su 'Mentre usi l'app' e solo per app di mappe o trasporti.",
        whyUseful: "Molte app tracciano i tuoi spostamenti in background per vendere i dati a fini pubblicitari. Impedirlo risparmia anche molta batteria.",
        steps: [
            "Vai nelle impostazioni di localizzazione",
            "Controlla la lista delle app con accesso alla posizione",
            "Imposta 'Mai' o 'Chiedi ogni volta' per quasi tutte",
            "Usa 'Posizione approssimativa' dove possibile (es. app del meteo)"
        ],
        whatYouNeed: ["Smartphone"],
        officialLinks: ["garanteModulistica"],
        commonErrors: [
            "Lasciare 'Sempre' attivo per app che non hanno mappe",
            "Tenere il GPS acceso per app di fotoritocco"
        ],
        limitations: [
            "Le app di mappe e navigazione hanno bisogno della posizione esatta per funzionare"
        ],
        sources: [
            {
                title: "Dati di geolocalizzazione",
                organization: "Garante Privacy",
                url: "https://www.garanteprivacy.it/",
                type: "official",
                usedFor: "Tutela dati",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Privacy", "Risparmia tempo"]
    },
    {
        title: "No anteprime notifiche lockscreen",
        slug: "no-anteprime-notifiche-lockscreen",
        category: "privacy",
        target: ["cittadini", "victims"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Nessuno può leggere i tuoi messaggi privati sbirciando il telefono",
        summary: "Nascondi il contenuto dei messaggi (WhatsApp, Email, SMS) quando il telefono è bloccato.",
        whyUseful: "Fondamentale per la sicurezza: se ricevi un codice OTP per accedere alla banca, un malintenzionato potrebbe leggerlo dallo schermo senza nemmeno sbloccare il telefono.",
        steps: [
            "Impostazioni -> Notifiche",
            "Cerca 'Mostra anteprime'",
            "Seleziona 'Mai' o 'Solo quando sbloccato'",
            "Verifica che sulla schermata di blocco compaia solo '1 nuovo messaggio' senza il testo"
        ],
        whatYouNeed: ["Smartphone"],
        officialLinks: ["garanteModulistica"],
        commonErrors: [
            "Pensare che sia inutile se si tiene il telefono sempre in mano",
            "Dimenticare di farlo per app sensibili come quelle bancarie"
        ],
        limitations: [
            "Leggera scomodità nel dover sbloccare il telefono per leggere ogni notifica"
        ],
        sources: [
            {
                title: "Sicurezza dei dispositivi mobili",
                organization: "ACN",
                url: "https://www.acn.gov.it/",
                type: "official",
                usedFor: "Consigli tecnici",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Privacy", "Sicurezza"]
    },
    {
        title: "Email secondaria casuale",
        slug: "email-secondaria-casuale",
        category: "privacy",
        target: ["cittadini", "studenti"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "La tua email principale resta pulita dallo spam",
        summary: "Crea un indirizzo email dedicato solo a iscrizioni poco importanti, newsletter o sconti.",
        whyUseful: "Se un sito vende i tuoi dati o subisce un attacco, sarà colpita solo l'email secondaria, lasciando al sicuro le comunicazioni di banca e PA.",
        steps: [
            "Crea un nuovo account gratuito (es. su Gmail o Outlook) con un nome neutro",
            "Usalo per tutti i siti di shopping, coupon o forum",
            "Non collegare questo account a dati sensibili o numeri di telefono principali se non necessario"
        ],
        whatYouNeed: ["Nuovo account email"],
        officialLinks: ["garanteModulistica"],
        commonErrors: [
            "Usare la stessa password dell'email principale",
            "Dimenticare la password dell'email secondaria"
        ],
        limitations: [
            "Dover gestire due caselle di posta"
        ],
        sources: [
            {
                title: "Protezione contro lo spam",
                organization: "Garante Privacy",
                url: "https://www.garanteprivacy.it/",
                type: "official",
                usedFor: "Prevenzione",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Privacy", "Risparmia tempo"]
    },
    {
        title: "Usare Alias Email (Hide My Email)",
        slug: "usare-alias-email",
        category: "privacy",
        target: ["cittadini", "studenti"],
        difficulty: "media",
        time: "2 minuti",
        benefit: "Non riveli mai la tua vera email ai siti web",
        summary: "Usa servizi che creano indirizzi email temporanei o alias che inoltrano i messaggi alla tua vera casella.",
        whyUseful: "Se inizi a ricevere spam da un alias, puoi semplicemente 'spegnerlo' senza dover cambiare la tua email principale.",
        steps: [
            "Usa 'Nascondi la mia email' su Apple (iCloud+)",
            "O usa servizi come SimpleLogin, AnonAddy o Firefox Relay",
            "Crea un alias unico per ogni nuovo sito",
            "Se un sito ti bombarda di pubblicità, cancella l'alias"
        ],
        whatYouNeed: ["Servizio di alias (spesso incluso in abbonamenti cloud)"],
        officialLinks: ["garanteModulistica"],
        commonErrors: [
            "Usare alias per comunicazioni con la PA (potrebbero esserci problemi di consegna)",
            "Perdere l'accesso al servizio di alias"
        ],
        limitations: [
            "Alcuni siti bloccano gli indirizzi email troppo palesemente temporanei"
        ],
        sources: [
            {
                title: "Tecniche di difesa della privacy",
                organization: "Electronic Frontier Foundation",
                url: "https://www.eff.org/",
                type: "nonprofit",
                usedFor: "Best practices",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Privacy", "Sicurezza"]
    },
    {
        title: "No invio documenti via chat",
        slug: "no-documenti-via-chat",
        category: "privacy",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "I tuoi documenti non restano salvati sui server delle app di chat",
        summary: "Evita di mandare foto di Carta d'Identità o Tessera Sanitaria via WhatsApp o Telegram.",
        whyUseful: "Le chat spesso fanno il backup automatico (anche non criptato) sul cloud. Se il tuo account o quello del destinatario viene rubato, l'hacker avrà i tuoi documenti pronti per furti d'identità.",
        steps: [
            "Se devi mandare un documento, usa l'email con allegato protetto",
            "O usa servizi di condivisione file che scadono dopo 1 ora (es. Wormhole)",
            "Se l'hai già mandato, usa la funzione 'Elimina per tutti' nella chat",
            "Chiedi al destinatario di cancellare la foto dalla sua galleria"
        ],
        whatYouNeed: ["Attenzione"],
        officialLinks: ["garanteModulistica"],
        commonErrors: [
            "Mandare il codice fiscale 'al volo' perché è comodo",
            "Pensare che siccome la chat è crittografata, il file sia al sicuro per sempre"
        ],
        limitations: [
            "A volte i datori di lavoro o proprietari di casa lo pretendono via chat"
        ],
        sources: [
            {
                title: "Rischi del furto d'identità",
                organization: "Mef - prevenzione reati finanziari",
                url: "https://www.mef.gov.it/",
                type: "official",
                usedFor: "Prevenzione",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Privacy", "Sicurezza"]
    },
    {
        title: "Watermark sui documenti",
        slug: "watermark-documenti",
        category: "privacy",
        target: ["cittadini"],
        difficulty: "media",
        time: "2 minuti",
        benefit: "Rendi i tuoi documenti inutilizzabili per truffe a tuo nome",
        summary: "Aggiungi una scritta sovrapposta alle scansioni dei documenti indicando l'uso specifico.",
        whyUseful: "Se mandi la carta d'identità per un affitto, scrivi sopra 'SOLO PER AFFITTO CASA MAGGIO 2024'. Se un malintenzionato la ruba, non potrà usarla per aprire conti online a tuo nome.",
        steps: [
            "Usa un'app di fotoritocco o un tool online di watermark",
            "Scrivi un testo semi-trasparente che attraversa tutto il documento",
            "Assicurati che i dati siano ancora leggibili ma che la scritta sia impossibile da rimuovere senza rovinare la foto",
            "Esempio: 'Copia per attivazione SIM Iliad - 20/05/2024'"
        ],
        whatYouNeed: ["App fotoritocco (es. Markup su iPhone, Google Photos)"],
        officialLinks: ["garanteModulistica"],
        commonErrors: [
            "Coprire i dati importanti (nome, scadenza, numero) rendendo il documento inutile",
            "Mettere una scritta troppo piccola o d'angolo"
        ],
        limitations: [
            "Alcuni enti ufficiali rigidi potrebbero rifiutare documenti con watermark"
        ],
        sources: [
            {
                title: "Difesa contro il furto d'identità",
                organization: "Garante Privacy",
                url: "https://www.garanteprivacy.it/",
                type: "official",
                usedFor: "Best practices",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Privacy", "Sicurezza"]
    },
    {
        title: "Sfondo neutro per foto documenti",
        slug: "sfondo-neutro-foto-documenti",
        category: "documenti",
        target: ["cittadini"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Accettazione immediata dai sistemi di riconoscimento automatico",
        summary: "Scatta le foto ai documenti su una superficie piana, scura e senza riflessi.",
        whyUseful: "I sistemi di intelligenza artificiale delle banche o della PA rifiutano le foto se vedono le tue dita, ombre o sfondi confusi (es. il copriletto o il tavolo sporco).",
        steps: [
            "Appoggia il documento su un foglio bianco o un tavolo scuro uniforme",
            "Assicurati che ci sia molta luce ma non diretta (per evitare riflessi sulla plastica)",
            "Inquadra dall'alto cercando di far coincidere i bordi del documento con quelli della foto",
            "Verifica che tutto il testo sia leggibile zoomando sulla foto scattata"
        ],
        whatYouNeed: ["Smartphone", "Superficie piana"],
        officialLinks: ["cieHome"],
        commonErrors: [
            "Tenere il documento in mano (le dita coprono dati)",
            "Usare il flash (crea una macchia bianca illeggibile)"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Guida alla fotografia per CIE",
                organization: "Ministero dell'Interno",
                url: "https://www.cartaidentita.interno.gov.it/",
                type: "official",
                usedFor: "Standard tecnici",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Evita errore", "Documenti"]
    },
    {
        title: "Hai cliccato un link di phishing? Cosa fare subito",
        slug: "cambio-password-dopo-phishing",
        category: "sicurezza",
        target: ["cittadini", "victims"],
        difficulty: "media",
        time: "10 minuti",
        benefit: "Chiudi l'accesso a chi ha avuto i tuoi dati",
        summary: "Hai inserito la password? Cambiala subito dall'app o dal sito veri, a partire dall'email, e attiva l'accesso in due passaggi. Con i dati della carta chiama la banca.",
        whyUseful: "Con la password un truffatore può entrare, cambiare email e telefono di recupero e usare il tuo account per colpire altri. Più fai in fretta, meno danni può fare.",
        steps: [
            "Solo cliccato, senza scrivere dati né aprire file? Chiudi la pagina. Se hai scaricato o aperto qualcosa, fai prima una scansione antivirus.",
            "Cambia la password entrando dall'app o digitando tu l'indirizzo del sito, mai dal link ricevuto.",
            "Cambia prima la password dell'email, perché serve a recuperare gli altri account, poi quelle uguali o simili usate altrove.",
            "Nelle impostazioni di sicurezza esci dai dispositivi che non riconosci e controlla email e telefono di recupero, inoltri e risposte automatiche della posta.",
            "Attiva l'accesso in due passaggi o una passkey, dove disponibile.",
            "Hai dato i dati della carta o dell'home banking? Chiama la banca, blocca la carta e controlla i movimenti.",
            "Hai inserito le credenziali SPID? Chiedi subito la sospensione al tuo gestore di identità digitale, poi fai denuncia e mandagliene copia entro 30 giorni: se non la riceve, riattiva l'identità.",
            "Conserva il messaggio con mittente e link e segnalalo alla Polizia Postale. Se hai avuto un danno, sporgi denuncia: la segnalazione online non la sostituisce.",
        ],
        whatYouNeed: [
            "Un dispositivo di cui ti fidi",
            "L'accesso all'app o al sito ufficiale",
            "Il numero della banca, se hai dato dati di pagamento",
        ],
        officialLinks: ["psSegnalaOnline", "garantePhishing", "googleAccountCompromesso", "microsoftAccountCompromesso", "spidAssistenzaIdp"],
        commonErrors: [
            "Cambiare la password dal link del messaggio: consegni anche quella nuova",
            "Cambiare solo la password del sito imitato e lasciare la stessa su email e altri servizi",
            "Fidarsi di chi chiama subito dopo, dicendosi della banca o della polizia, e chiede codici o bonifici",
        ],
        limitations: [
            "Se non riesci più a entrare, usa la procedura di recupero del servizio: Google e Microsoft hanno pagine dedicate",
            "Cambiare password non annulla messaggi o pagamenti già partiti: avvisa i contatti e controlla conto e carta",
        ],
        relatedGuides: ["modulo-03-truffe-phishing/riconoscere-phishing-basi"],
        sources: [
            {
                title: "Phishing",
                organization: "Garante per la protezione dei dati personali",
                url: "https://www.garanteprivacy.it/temi/cybersecurity/phishing",
                type: "official",
                usedFor: "Come riconoscere il phishing e proteggere le credenziali",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Proteggi un Account Google violato o compromesso",
                organization: "Google",
                url: "https://support.google.com/accounts/answer/6294825?hl=it",
                type: "official",
                usedFor: "Dispositivi, recupero e verifica in due passaggi",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Come ripristinare un account Microsoft violato o compromesso",
                organization: "Microsoft",
                url: "https://support.microsoft.com/it-it/accounts-billing/manage/how-to-recover-a-hacked-or-compromised-microsoft-account",
                type: "official",
                usedFor: "Antivirus, password, inoltri e risposte automatiche",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Obblighi dei gestori e dei titolari SPID",
                organization: "AgID",
                url: "https://www.agid.gov.it/sites/default/files/repository_files/regole_tecniche/obblighi_dei_gestori_e_dei_titolari.pdf",
                type: "official",
                usedFor: "Sospensione dell'identità digitale e denuncia entro 30 giorni",
                lastCheckedAt: "2026-12-21"
            },
        ],
        lastReviewedAt: "2026-12-21",
        badges: ["Sicurezza", "Urgente"]
    },
    {
        title: "OTP dato = account compromesso",
        slug: "otp-dato-account-compromesso",
        category: "sicurezza",
        target: ["cittadini"],
        difficulty: "facile",
        time: "30 secondi",
        benefit: "Consapevolezza del rischio reale",
        summary: "Ricorda: chiunque abbia il tuo codice OTP ha in quel momento il controllo totale del tuo account.",
        whyUseful: "Spesso i truffatori dicono che il codice serve per 'annullare un'operazione'. In realtà lo stanno usando per confermare il cambio della tua password.",
        steps: [
            "Non dettare mai codici arrivati via SMS",
            "Non inoltrare mai screenshot di messaggi con codici",
            "Se lo hai fatto per errore, considera l'account come già rubato e segui le procedure di recupero d'urgenza"
        ],
        whatYouNeed: ["Consapevolezza"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Fidarsi della voce gentile al telefono",
            "Pensare che un codice 'usa e getta' non sia pericoloso"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Sicurezza informatica per i cittadini",
                organization: "ACN",
                url: "https://www.acn.gov.it/",
                type: "official",
                usedFor: "Best practices",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Evita errore"]
    },
    {
        title: "No pagamento ricatti online",
        slug: "no-pagamento-ricatti-online",
        category: "truffe",
        target: ["cittadini", "victims"],
        difficulty: "avanzata",
        time: "10 minuti",
        benefit: "Interrompi il ciclo dell'estorsione",
        summary: "Se qualcuno ti ricatta minacciando di diffondere foto o dati (sextortion), NON PAGARE MAI.",
        whyUseful: "Se paghi una volta, il truffatore capisce che hai paura e chiederà sempre più soldi. Il pagamento non garantisce mai la cancellazione dei dati.",
        steps: [
            "Smetti subito di rispondere al ricattatore",
            "NON pagare assolutamente nulla",
            "Fai screenshot di tutte le minacce e del profilo del ricattatore",
            "Segnala subito al Commissariato di PS Online o al Garante Privacy (per Revenge Porn)"
        ],
        whatYouNeed: ["Coraggio", "Screenshot delle prove"],
        officialLinks: ["garanteRevengePorn", "psSegnalaOnline"],
        commonErrors: [
            "Pagare 'solo questa volta' sperando che finisca",
            "Cancellare tutto per la vergogna (perdi le prove per la Polizia)"
        ],
        limitations: [
            "Il rischio di diffusione esiste, ma il pagamento lo alimenta invece di fermarlo"
        ],
        sources: [
            {
                title: "Vittime di sextortion",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/",
                type: "official",
                usedFor: "Soccorso vittime",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Urgente"]
    },
    {
        title: "Salvare prove prima di bloccare",
        slug: "salvare-prove-prima-blocco",
        category: "sicurezza",
        target: ["victims"],
        difficulty: "media",
        time: "5 minuti",
        benefit: "Aver prove legali anche se il truffatore sparisce",
        summary: "Prima di bloccare un profilo molesto o un truffatore, salva tutto ciò che può servire alla Polizia.",
        whyUseful: "Una volta bloccato, alcune chat potrebbero sparire o potresti non riuscire più a trovare l'URL del profilo. Gli screenshot sono necessari per la denuncia.",
        steps: [
            "Copia il link (URL) del profilo del truffatore",
            "Fai screenshot della conversazione completa",
            "Salva eventuali messaggi vocali o foto ricevute",
            "Solo DOPO aver salvato tutto, procedi al blocco e alla segnalazione sulla piattaforma"
        ],
        whatYouNeed: ["Smartphone", "App Note"],
        officialLinks: ["psDenunceWeb"],
        commonErrors: [
            "Bloccare subito per la rabbia e perdere la cronologia",
            "Dimenticare di copiare l'ID utente numerico (se disponibile)"
        ],
        limitations: [
            "Richiede sangue freddo in un momento difficile"
        ],
        sources: [
            {
                title: "Come denunciare reati informatici",
                organization: "Polizia di Stato",
                url: "https://www.poliziadistato.it/",
                type: "official",
                usedFor: "Istruzioni denunce",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Documenti"]
    },
    {
        title: "No cancellazione chat di minacce",
        slug: "no-cancellazione-chat-minacce",
        category: "sicurezza",
        target: ["victims", "minors"],
        difficulty: "media",
        time: "2 minuti",
        benefit: "Mantieni il valore legale delle prove",
        summary: "Non cancellare le conversazioni in cui ricevi minacce o insulti, anche se ti fanno soffrire.",
        whyUseful: "Per un'eventuale causa per stalking o cyberbullismo, la chat originale sul telefono è molto più forte di un semplice screenshot.",
        steps: [
            "Fai un backup della chat specifica (es. esporta chat su WhatsApp)",
            "Non cancellare il messaggio dal telefono",
            "Se hai paura che qualcuno lo veda, usa le funzioni 'Archivia' o 'Lucchetto chat'",
            "Consegna il telefono integro alla Polizia se decidi di denunciare"
        ],
        whatYouNeed: ["Smartphone"],
        officialLinks: ["emergenzaInfanzia114"],
        commonErrors: [
            "Cancellare tutto per 'voltare pagina'",
            "Usare app che cancellano i messaggi automaticamente"
        ],
        limitations: [
            "Dolore psicologico nel mantenere le minacce sul dispositivo"
        ],
        sources: [
            {
                title: "Guida per vittime di cyberbullismo",
                organization: "Generazioni Connesse",
                url: "https://www.generazioniconnesse.it/",
                type: "institutional",
                usedFor: "Supporto",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Documenti"]
    },
    {
        title: "Screenshot con data e ora",
        slug: "screenshot-con-data-ora",
        category: "sicurezza",
        target: ["victims", "cittadini"],
        difficulty: "facile",
        time: "30 secondi",
        benefit: "Prova contestualizzata nel tempo",
        summary: "Quando fai uno screenshot per una denuncia, assicurati che si veda l'orario del telefono e la data.",
        whyUseful: "Uno screenshot 'ritagliato' solo sul testo è meno credibile. Vedere l'ora, il livello della batteria e le icone di sistema aiuta a dimostrare l'autenticità.",
        steps: [
            "Non ritagliare lo screenshot: lascialo intero",
            "Se possibile, includi la barra delle notifiche in alto",
            "Se il sistema non mostra la data, scorri la tendina delle notifiche e fai lo screenshot da lì",
            "Salva il file senza rinominarlo subito per mantenere i metadati originali"
        ],
        whatYouNeed: ["Smartphone"],
        officialLinks: ["psSegnalaOnline"],
        commonErrors: [
            "Usare app che mettono filtri o ritagliano automaticamente",
            "Cancellare l'originale dopo averlo inviato a un amico"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Commissariato di P.S. online: segnalazioni e consigli",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/",
                type: "official",
                usedFor: "Consigli tecnici",
                lastCheckedAt: "2026-12-13"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Documenti"]
    },
    {
        title: "Non avvisare il truffatore",
        slug: "non-avvisare-truffatore",
        category: "truffe",
        target: ["victims"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Aumenti le possibilità che la Polizia lo prenda",
        summary: "Se capisci di essere vittima di una truffa, non scrivere al truffatore 'Ti ho scoperto, ora ti denuncio'.",
        whyUseful: "Se lo avvisi, il truffatore cancellerà subito il profilo, i conti correnti e tutte le tracce digitali prima che la Polizia possa intervenire.",
        steps: [
            "Smetti di inviare soldi o dati",
            "Prendi tempo con una scusa se necessario per raccogliere prove",
            "Vai subito alla Polizia o in Banca",
            "Mantieni il silenzio radio con il criminale"
        ],
        whatYouNeed: ["Autocontrollo"],
        officialLinks: ["psDenunceWeb"],
        commonErrors: [
            "Insultare il truffatore per sfogarsi",
            "Minacciare denunce su Facebook taggandolo"
        ],
        limitations: [
            "Difficile da fare quando si è arrabbiati"
        ],
        sources: [
            {
                title: "Indagini informatiche",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/",
                type: "official",
                usedFor: "Prevenzione",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Evita errore"]
    },
    {
        title: "Contatto banca solo su numero ufficiale",
        slug: "contatto-banca-numero-ufficiale",
        category: "soldi",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Certezza assoluta di parlare con la tua banca",
        summary: "Non richiamare mai i numeri che ti hanno chiamato. Digita tu il numero verde ufficiale.",
        whyUseful: "Il 'caller ID spoofing' permette ai truffatori di far comparire il nome 'BANCA' sul tuo display. Richiamando quel numero dal registro chiamate, potresti finire di nuovo dal truffatore.",
        steps: [
            "Ricevi una chiamata sospetta",
            "Riattacca",
            "Prendi la tua carta di credito/debito fisica",
            "Leggi il numero verde sul retro e digitalo manualmente sul tastierino"
        ],
        whatYouNeed: ["Carta fisica", "Telefono"],
        officialLinks: ["bancaItaliaSicurezza"],
        commonErrors: [
            "Usare la funzione 'Richiama' dello smartphone",
            "Cercare il numero su siti di assistenza non ufficiali"
        ],
        limitations: [
            "I tempi di attesa dei numeri verdi ufficiali possono essere lunghi"
        ],
        sources: [
            {
                title: "Frodi telefoniche e bancarie",
                organization: "CERTFin",
                url: "https://www.certfin.it/",
                type: "official",
                usedFor: "Allerta truffe",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Soldi"]
    },
    {
        title: "Controllo mittente email reale",
        slug: "controllo-mittente-email",
        category: "sicurezza",
        target: ["cittadini"],
        difficulty: "media",
        time: "1 minuto",
        benefit: "Smascheri il 90% delle email di phishing",
        summary: "Non guardare il nome del mittente, ma l'indirizzo email completo tra le parentesi angolari < >.",
        whyUseful: "Il mittente può chiamarsi 'Poste Italiane', ma se l'email tra parentesi è 'info@topolino123.com', è palesemente una truffa.",
        steps: [
            "Apri l'email sospetta",
            "Clicca o tocca sul nome del mittente per espandere i dettagli",
            "Leggi l'indirizzo dopo la @",
            "Se non corrisponde al sito ufficiale (es. @poste.it), cancella tutto"
        ],
        whatYouNeed: ["App Email"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Fidarsi del logo e dei colori nell'email",
            "Pensare che l'indirizzo sia vero solo perché contiene la parola 'servizio-clienti'"
        ],
        limitations: [
            "Hacker esperti possono usare tecniche di 'email spoofing' più sofisticate"
        ],
        sources: [
            {
                title: "Come riconoscere il phishing",
                organization: "ACN",
                url: "https://www.acn.gov.it/",
                type: "official",
                usedFor: "Educazione digitale",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Evita errore"]
    },
    {
        title: "No urgenza o paura nei messaggi",
        slug: "no-urgenza-paura-messaggi",
        category: "truffe",
        target: ["cittadini", "anziani"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Mantiene la lucidità per evitare errori",
        summary: "Se un messaggio ti mette fretta ('Conto bloccato!', 'Hai 2 ore per pagare') o ti spaventa, è quasi certamente una truffa.",
        whyUseful: "La PA e le banche usano toni formali e tempi certi. L'urgenza estrema serve al truffatore per non farti ragionare e farti agire d'impulso.",
        steps: [
            "Fai tre respiri profondi",
            "Chiediti: 'Perché la banca mi scrive via SMS alle 11 di sera?'",
            "Cerca il testo del messaggio su Google per vedere se è una truffa nota",
            "Non cliccare su nulla"
        ],
        whatYouNeed: ["Senso critico"],
        officialLinks: ["pagopaPhishing"],
        commonErrors: [
            "Rispondere subito per paura di conseguenze legali",
            "Inserire i dati 'per sbloccare la situazione' velocemente"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Ingegneria sociale e truffe",
                organization: "Polizia Postale",
                url: "https://www.commissariatodips.it/",
                type: "official",
                usedFor: "Prevenzione",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Urgente"]
    },
    {
        title: "Cerca frasi sospette su Google",
        slug: "cerca-frasi-sospette-google",
        category: "truffe",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Verifica in tempo reale se altri hanno ricevuto lo stesso inganno",
        summary: "Copia e incolla una parte del testo del messaggio ricevuto su Google seguito dalla parola 'truffa'.",
        whyUseful: "I truffatori inviano lo stesso messaggio a migliaia di persone. Qualcuno lo avrà sicuramente già segnalato online sui forum o sui social.",
        steps: [
            "Seleziona il testo strano dell'email o SMS",
            "Incollalo nella barra di ricerca di Google",
            "Aggiungi 'truffa' o 'pericolo'",
            "Leggi i primi risultati: se vedi siti come 'Truffa.net' o articoli di giornale, cancella il messaggio"
        ],
        whatYouNeed: ["Browser"],
        officialLinks: ["commissariatodips"],
        commonErrors: [
            "Cercare solo il mittente e non il testo",
            "Fidarsi se non si trovano risultati subito (potrebbe essere una truffa nuova)"
        ],
        limitations: [
            "Richiede che la truffa sia già stata segnalata da altri"
        ],
        sources: [
            {
                title: "Community anti-truffa",
                organization: "Truffa.net",
                url: "https://www.truffa.net/",
                type: "expert",
                usedFor: "Ricerca segnalazioni",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Sicurezza", "Risparmia tempo"]
    },
    {
        title: "Pagina SOS Busssola",
        slug: "pagina-sos-busssola",
        category: "emergenze",
        target: ["victims", "cittadini"],
        difficulty: "facile",
        time: "30 secondi",
        benefit: "Accesso immediato ai numeri che contano",
        summary: "Salva nei preferiti del browser o sulla home del telefono la pagina con tutti i contatti di emergenza.",
        whyUseful: "In un momento di panico (incidente, aggressione, truffa in corso) non avrai tempo di cercare numeri. Averli a un click di distanza salva la vita.",
        steps: [
            "Vai sulla sezione SOS di Busssola",
            "Clicca sul tasto 'Condividi' o 'Impostazioni' del browser",
            "Scegli 'Aggiungi a Home' o 'Crea scorciatoia'",
            "Metti l'icona in prima pagina sul tuo smartphone"
        ],
        whatYouNeed: ["Smartphone"],
        officialLinks: ["emergenza112", "antiviolenza1522", "antiviolenza1522Portale"],
        commonErrors: [
            "Pensare di ricordare i numeri a memoria (sotto stress si dimenticano)",
            "Non testare se i link 'chiama ora' funzionano"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Emergenze e Soccorso",
                organization: "Stato Italiano",
                url: "https://www.112.gov.it/",
                type: "official",
                usedFor: "Numeri emergenza",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-11-27",
        badges: ["Urgente", "Sicurezza"]
    },
    {
        title: "Foto contatori ingresso casa",
        slug: "foto-contatori-ingresso-casa",
        category: "casa",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Eviti di pagare consumi non tuoi al subentro",
        summary: "Fai una foto leggibile di tutti i contatori (Luce, Gas, Acqua) il giorno esatto in cui ricevi le chiavi.",
        whyUseful: "Le società di vendita potrebbero addebitarti i consumi del vecchio inquilino. La foto con la data è la tua prova indiscutibile per la voltura.",
        steps: [
            "Individua i contatori",
            "Scatta una foto nitida dove si veda il numero di matricola e la lettura",
            "Assicurati che la foto abbia i metadati della data corretti",
            "Invia la foto via email a te stesso come ulteriore prova temporale"
        ],
        whatYouNeed: ["Smartphone", "Luce per i contatori bui"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Fare foto sfocate dove i numeri non si leggono",
            "Dimenticare il contatore dell'acqua (spesso in posti scomodi)"
        ],
        limitations: [
            "Richiede l'accesso fisico ai contatori"
        ],
        sources: [
            {
                title: "Guida alla voltura",
                organization: "ARERA",
                url: "https://www.arera.it/",
                type: "official",
                usedFor: "Normativa energia",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Soldi"]
    },
    {
        title: "Foto stato immobile ingresso",
        slug: "foto-stato-immobile-ingresso",
        category: "casa",
        target: ["cittadini"],
        difficulty: "facile",
        time: "15 minuti",
        benefit: "Proteggi la tua cauzione da richieste ingiuste",
        summary: "Documenta con foto e video ogni piccolo danno, macchia o malfunzionamento prima di traslocare.",
        whyUseful: "A fine contratto, il proprietario potrebbe accusarti di aver rotto qualcosa che era già rotto. Senza foto, sarà la tua parola contro la sua.",
        steps: [
            "Gira ogni stanza scattando foto ai dettagli: angoli dei muri, pavimenti, infissi, elettrodomestici",
            "Apri e chiudi tutte le finestre e i rubinetti",
            "Crea un album 'Casa [Indirizzo] Inizio' nel cloud",
            "Manda una mail al proprietario con le foto dei danni principali come promemoria"
        ],
        whatYouNeed: ["Smartphone", "Buona illuminazione"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Fidarsi delle promesse verbali ('tranquillo, so che è rotto')",
            "Dimenticare di fotografare l'interno del forno o del frigo"
        ],
        limitations: [
            "Lungo da fare, ma fondamentale"
        ],
        sources: [
            {
                title: "Locazione: obblighi del conduttore",
                organization: "Unione Piccoli Proprietari Immobiliari",
                url: "https://www.uppi.it/",
                type: "institutional",
                usedFor: "Consigli legali",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Documenti"]
    },
    {
        title: "Ricevute cauzione e bonifici",
        slug: "ricevute-cauzione-bonifici",
        category: "casa",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Prova legale del deposito cauzionale",
        summary: "Salva separatamente la ricevuta del bonifico della cauzione e non perderla mai fino a fine affitto.",
        whyUseful: "La cauzione non è un pagamento, ma un deposito. Deve essere restituita con gli interessi. Se perdi la prova del versamento dopo 4-5 anni, riaverla sarà difficilissimo.",
        steps: [
            "Fai il bonifico con causale 'Deposito cauzionale contratto affitto [Data]'",
            "Scarica il PDF della ricevuta dalla banca",
            "Salvalo nella cartella 'Casa' e stampalo per tenerlo insieme al contratto cartaceo"
        ],
        whatYouNeed: ["App Banca", "Cartella Documenti"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Pagare la cauzione in contanti senza ricevuta scritta e firmata",
            "Confondere la cauzione con la prima mensilità"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Legge sulle locazioni (431/98)",
                organization: "Parlamento Italiano",
                url: "https://www.normattiva.it/",
                type: "official",
                usedFor: "Riferimento normativo",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Soldi"]
    },
    {
        title: "Codice POD/PDR bolletta",
        slug: "codice-pod-pdr-bolletta",
        category: "casa",
        target: ["cittadini"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Individui la tua utenza senza possibilità di errore",
        summary: "Il POD e il PDR sono il 'codice fiscale' del tuo contatore. Segnateli separatamente.",
        whyUseful: "Senza questi codici non puoi fare nulla: né cambiare fornitore, né segnalare guasti, né fare volture. Averli pronti velocizza ogni chiamata all'assistenza.",
        steps: [
            "Prendi l'ultima bolletta",
            "Cerca i codici (POD inizia con IT..., PDR è numerico di 14 cifre)",
            "Segnali nell'app Note sotto la voce 'Dati Casa'",
            "Scrivili con un pennarello indelebile vicino al contatore fisico per comodità"
        ],
        whatYouNeed: ["Bolletta", "App Note"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Confondere il codice cliente con il POD/PDR",
            "Sbagliare una cifra (rendendo impossibile trovare l'utenza)"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Glossario bolletta",
                organization: "ARERA",
                url: "https://www.arera.it/it/consumatori/",
                type: "official",
                usedFor: "Definizioni",
                lastCheckedAt: "2026-12-13"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Documenti"]
    },
    {
        title: "Contratto di affitto in PDF",
        slug: "contratto-affitto-pdf",
        category: "casa",
        target: ["cittadini"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Consultazione rapida delle clausole e delle scadenze",
        summary: "Scansiona il contratto di affitto completo di tutte le pagine e i timbri di registrazione.",
        whyUseful: "In caso di guasti o discussioni con il proprietario, devi sapere subito chi paga cosa. Averlo sul telefono evita di doverlo cercare in polverosi faldoni.",
        steps: [
            "Scansiona ogni pagina del contratto",
            "Includi la ricevuta del modello RLI (registrazione)",
            "Unisci tutto in un unico PDF chiamato 'Affitto_Indirizzo_Data.pdf'",
            "Salvalo nella tua cartella 'Documenti essenziali'"
        ],
        whatYouNeed: ["Scanner o App", "Contratto cartaceo"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Scansionare solo la prima pagina",
            "Non includere gli allegati (es. elenco mobili)"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Contratti di locazione",
                organization: "Agenzia delle Entrate",
                url: "https://www.agenziaentrate.gov.it/",
                type: "official",
                usedFor: "Normativa",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Documenti"]
    },
    {
        title: "Controllo registrazione contratto",
        slug: "controllo-registrazione-contratto",
        category: "casa",
        target: ["cittadini"],
        difficulty: "media",
        time: "5 minuti",
        benefit: "Certezza che il contratto sia legale e depositato",
        summary: "Verifica sul portale dell'Agenzia delle Entrate che il tuo contratto di affitto sia stato effettivamente registrato.",
        whyUseful: "Se il proprietario non registra il contratto, tu non puoi detrarre l'affitto dalle tasse e non sei tutelato legalmente in caso di sfratto o controversie.",
        steps: [
            "Accedi all'area riservata dell'Agenzia delle Entrate con SPID/CIE",
            "Vai in 'Servizi per' -> 'Fabbricati e terreni'",
            "Cerca 'Contratti di locazione'",
            "Verifica che compaia il tuo contratto attuale"
        ],
        whatYouNeed: ["SPID o CIE"],
        officialLinks: ["adeCfTs"],
        commonErrors: [
            "Fidarsi della parola del proprietario senza controllare",
            "Non sapere che la registrazione deve avvenire entro 30 giorni"
        ],
        limitations: [
            "Richiede accesso digitale"
        ],
        sources: [
            {
                title: "Registrazione contratti di locazione",
                organization: "Agenzia delle Entrate",
                url: "https://www.agenziaentrate.gov.it/",
                type: "official",
                usedFor: "Verifica",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Soldi"]
    },
    {
        title: "Scadenze disdetta sul calendario",
        slug: "scadenze-disdetta-calendario",
        category: "casa",
        target: ["cittadini"],
        difficulty: "facile",
        time: "2 minuti",
        benefit: "Eviti di pagare mesi di affitto in più per dimenticanza",
        summary: "Imposta un promemoria per la disdetta del contratto di affitto (di solito 6 mesi prima della scadenza).",
        whyUseful: "Se decidi di andartene ma dimentichi i termini di preavviso, il contratto potrebbe rinnovarsi automaticamente per anni o potresti dover pagare mesi extra a vuoto.",
        steps: [
            "Controlla sul contratto quanti mesi di preavviso servono (es. 6 mesi)",
            "Guarda la data di scadenza del contratto (es. 4+4)",
            "Metti un avviso sul calendario 7 mesi prima della scadenza ('Decidere se dare disdetta')",
            "Metti un secondo avviso alla data limite esatta"
        ],
        whatYouNeed: ["Contratto", "App Calendario"],
        officialLinks: ["pagopaHome"],
        commonErrors: [
            "Confondere la scadenza dei primi 4 anni con quella finale",
            "Pensare che basti una telefonata (serve quasi sempre PEC o raccomandata)"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Guida all'inquilino",
                organization: "Sunia",
                url: "https://www.sunia.it/",
                type: "nonprofit",
                usedFor: "Consigli pratici",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Soldi"]
    },
    {
        title: "Inventario fotografico casa",
        slug: "inventario-fotografico-casa",
        category: "casa",
        target: ["cittadini"],
        difficulty: "media",
        time: "30 minuti",
        benefit: "Velocizza il rimborso assicurativo in caso di furto o incendio",
        summary: "Fai una carrellata di foto o un video a tutti i tuoi beni di valore (TV, PC, Gioielli, Mobili) all'interno della casa.",
        whyUseful: "In caso di sventura, dimostrare all'assicurazione o alla Polizia cosa avevi esattamente in casa è difficilissimo a memoria. Le foto sono la prova del possesso.",
        steps: [
            "Fai un video lento passando per tutte le stanze",
            "Apri gli armadi e i cassetti principali",
            "Fai foto ravvicinate alle etichette con i numeri di serie degli elettrodomestici",
            "Salva il tutto su un cloud diverso da quello del telefono (es. Google Drive o Dropbox)"
        ],
        whatYouNeed: ["Smartphone", "Cloud"],
        officialLinks: ["psDenunceWeb"],
        commonErrors: [
            "Tenere le foto solo sul telefono (che potrebbe essere rubato insieme al resto)",
            "Non aggiornare l'inventario quando compri cose nuove"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Consigli per la sicurezza domestica",
                organization: "Polizia di Stato",
                url: "https://www.poliziadistato.it/",
                type: "official",
                usedFor: "Prevenzione furti",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Casa", "Sicurezza"]
    },
    {
        title: "PEC o Raccomandata per le prove",
        slug: "pec-raccomandata-prove",
        category: "documenti",
        target: ["cittadini", "lavoratori"],
        difficulty: "media",
        time: "10 minuti",
        benefit: "Il destinatario non potrà mai dire 'non ho ricevuto nulla'",
        summary: "Per ogni comunicazione importante (disdetta, reclamo, sollecito), usa solo mezzi tracciabili legalmente.",
        whyUseful: "WhatsApp, email semplici o telefonate non hanno valore in tribunale per dimostrare una notifica. La PEC e la Raccomandata A/R sì.",
        steps: [
            "Scrivi il documento e firmalo (digitalmente o a mano)",
            "Invia via PEC (se il destinatario ha una PEC)",
            "Oppure vai in Posta per una Raccomandata con Ricevuta di Ritorno",
            "Conserva gelosamente la ricevuta di spedizione e quella di consegna"
        ],
        whatYouNeed: ["PEC o Ufficio Postale"],
        officialLinks: ["spidHome"],
        commonErrors: [
            "Usare la raccomandata semplice (senza ricevuta di ritorno)",
            "Perdere la ricevuta prima che la questione sia risolta"
        ],
        limitations: [
            "Ha un costo (da 2€ a 10€ circa)"
        ],
        sources: [
            {
                title: "Valore legale della PEC",
                organization: "AgID",
                url: "https://www.agid.gov.it/",
                type: "official",
                usedFor: "Riferimento tecnico",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Documenti", "Evita errore"]
    },
    {
        title: "Ricevuta NASpI: dove trovarla sul sito INPS",
        slug: "ricevuta-naspi",
        category: "lavoro",
        target: ["lavoratori"],
        difficulty: "facile",
        time: "3 minuti",
        benefit: "Hai la prova che la domanda è arrivata all'INPS",
        summary: "Nel servizio NASpI dell'INPS apri «Consultazione domande» e scarica il PDF «Ricevuta della Domanda Inviata», con il protocollo. Serve SPID, CIE o CNS.",
        whyUseful: "La ricevuta mostra la data di invio e il protocollo: ti servono per seguire la pratica, parlare con il patronato e fare reclamo se qualcosa non torna.",
        steps: [
            "Sul sito INPS cerca «NASpI», apri la scheda «NASpI: indennità mensile di disoccupazione», premi «Utilizza il servizio» e accedi con SPID, CIE o CNS.",
            "Apri «Consultazione domande»: l'elenco mostra data di invio, protocollo, data di fine lavoro, stato e chi ha inviato la domanda (tu, patronato o Contact Center).",
            "Nella colonna «Azioni» premi il pulsante con la freccia e scarica il PDF «Ricevuta della Domanda Inviata».",
            "Controlla lo stato: se la domanda è in bozza non è stata inviata. Riaprila dal servizio di invio e trasmettila.",
            "Domanda fatta con un patronato? Chiedi la ricevuta con il protocollo e controlla comunque che compaia nell'elenco.",
            "L'esito arriva con una lettera all'indirizzo indicato e un SMS; la lettera è anche nella Cassetta postale online. Dall'app INPS Mobile, «Esiti NASpI», puoi vedere esito e calcolo.",
            "Ricorda le scadenze: di regola la domanda va presentata entro 68 giorni dalla fine del lavoro, e nei 15 giorni dopo l'invio vai al Centro per l'impiego per il patto di servizio.",
        ],
        whatYouNeed: [
            "SPID, CIE o CNS",
            "La domanda NASpI già inviata, o il nome del patronato che l'ha inviata",
        ],
        officialLinks: ["naspiServizio", "inpsTutorialNaspiRicevuta", "naspiDomanda", "inpsElencoPatronati"],
        commonErrors: [
            "Salvare la domanda in bozza e credere di averla inviata",
            "Affidarsi al patronato senza controllare che la domanda risulti inviata",
            "Non salvare il PDF: il protocollo serve anche dopo",
        ],
        limitations: [
            "La ricevuta prova l'invio, non l'accoglimento: l'esito arriva con il provvedimento dell'INPS",
            "L'INPS indica un termine ordinario di 30 giorni per il provvedimento: se passa senza notizie, chiedi al patronato o al Contact Center (803 164 gratis da rete fissa, 06 164 164 da mobile)",
        ],
        relatedGuides: ["modulo-10-lavoro-disoccupazione/come-fare-domanda-naspi"],
        sources: [
            {
                title: "NASpI: indennità mensile di disoccupazione",
                organization: "INPS",
                url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html",
                type: "official",
                usedFor: "Termini della domanda, centro per l'impiego e tempi",
                lastCheckedAt: "2026-12-21"
            },
            {
                title: "Tutorial NASpI: consultazione domande",
                organization: "INPS",
                url: "https://www.inps.it/content/dam/inps-site/pdf/allegati/INPS_Template_Tutorial%20del%20servizio_NASpI_Dis-coll_Consultazione_domande.pdf",
                type: "official",
                usedFor: "Ricevuta, stato della domanda, esito e app",
                lastCheckedAt: "2026-12-21"
            },
        ],
        lastReviewedAt: "2026-12-21",
        badges: ["Lavoro", "Soldi"]
    },
    {
        title: "Protocollo INPS: la tua chiave",
        slug: "protocollo-inps-chiave",
        category: "lavoro",
        target: ["lavoratori"],
        difficulty: "facile",
        time: "1 minuto",
        benefit: "Risolvi i problemi al call center in metà tempo",
        summary: "Ogni domanda INPS ha un numero di protocollo (es. INPS-0000-00/00/2024-000000). Tienilo a portata di mano.",
        whyUseful: "Se devi sollecitare una pratica al telefono, l'operatore ti chiederà il protocollo. Senza quello, dovrà cercarti per nome e cognome, rischiando errori e perdite di tempo.",
        steps: [
            "Trova il protocollo sulla ricevuta della domanda",
            "Segnalo in una nota chiamata 'Pratiche INPS'",
            "Dettalo chiaramente quando parli con l'assistenza"
        ],
        whatYouNeed: ["Ricevuta INPS"],
        officialLinks: ["inpsHome"],
        commonErrors: [
            "Confondere il numero di protocollo con il PIN dispositivo (che non esiste più)"
        ],
        limitations: [
            "Nessuna"
        ],
        sources: [
            {
                title: "Assistenza INPS",
                organization: "INPS",
                url: "https://www.inps.it/",
                type: "official",
                usedFor: "Supporto",
                lastCheckedAt: "2026-05-15"
            }
        ],
        lastReviewedAt: "2026-05-15",
        badges: ["Lavoro", "Risparmia tempo"]
    },
    {
        title: "Proteggere e recuperare l'account WhatsApp da furti e truffe",
        slug: "recupero-protezione-account-whatsapp",
        category: "sicurezza",
        target: ["cittadini", "famiglie", "lavoratori"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Blocchi accessi non autorizzati ed espelli subito i truffatori",
        summary: "Come configurare la verifica in due passaggi su WhatsApp e come forzare la disconnessione dei criminali se il profilo è stato rubato.",
        whyUseful: "Le truffe che invitano a votare finti concorsi mirano a sottrarre il codice SMS a 6 cifre per rubare l'account e chiedere soldi ai tuoi familiari.",
        steps: [
            "Apri WhatsApp > Impostazioni > Account > Verifica in due passaggi e imposta un PIN segreto",
            "Aggiungi un indirizzo email di recupero per ripristinare il PIN in caso di dimenticanza",
            "Controlla periodicamente Impostazioni > Dispositivi collegati e disconnetti qualsiasi sessione sconosciuta",
            "Non condividere mai con nessuno il codice a 6 cifre ricevuto via SMS, anche se richiesto da un contatto della rubrica",
            "Se l'account è stato rubato: reinstalla WhatsApp, inserisci il tuo numero e richiedi il codice SMS. L'accesso simultaneo espellerà subito il truffatore"
        ],
        whatYouNeed: ["Smartphone con SIM attiva", "Accesso alle impostazioni di WhatsApp"],
        officialLinks: ["psTruffaBallerina2026", "commissariatoPs"],
        commonErrors: [
            "Inviare il codice di verifica via chat credendo a una richiesta urgente di un amico",
            "Dimenticare di impostare l'email di sicurezza nella verifica in due passaggi"
        ],
        limitations: [
            "Se il truffatore ha attivato a sua volta la verifica in due passaggi, potresti dover attendere 7 giorni per il reset completo del PIN"
        ],
        sources: [
            {
                title: "Allerta furto account WhatsApp e falsi concorsi",
                organization: "Polizia Postale — Commissariato di P.S. Online",
                url: "https://www.commissariatodips.it/notizie/articolo/nuova-ondata-di-furti-di-account-whatsapp-attenzione-ai-falsi-concorsi-online/index.html",
                type: "official",
                usedFor: "Protocollo di sicurezza e recupero",
                lastCheckedAt: "2026-10-16"
            }
        ],
        lastReviewedAt: "2026-10-16",
        badges: ["Sicurezza", "Evita errore", "Urgente"]
    },
    {
        title: "Verificare e pagare il bollo auto evitando truffe e finti SMS",
        slug: "pagare-verificare-bollo-auto-senza-truffe",
        category: "mobilita",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Paghi solo l'importo certificato senza rischiare il furto della carta di credito",
        summary: "Come consultare la reale posizione del bollo auto e saldare via pagoPA evitando i domini clone segnalati dal CERT-AgID.",
        whyUseful: "I messaggi SMS che minacciano fermi amministrativi immediati rimandano a siti clone dell'ACI per rubare i dati della carta di credito.",
        steps: [
            "Non cliccare su alcun link ricevuto via SMS o messaggio istantaneo che parla di bollo auto scaduto",
            "Apri il browser e digita direttamente aci.it oppure apri l'App IO",
            "Accedi con SPID o CIE alla sezione 'Bollo Auto' per verificare lo stato dei versamenti",
            "Inserisci la targa e la regione di residenza per calcolare l'importo esatto al centesimo",
            "Completa il pagamento unicamente tramite la piattaforma ufficiale pagoPA con ricevuta telematica RT"
        ],
        whatYouNeed: ["Targa del veicolo", "Codice fiscale del proprietario", "SPID o CIE"],
        officialLinks: ["certAgidPhishingAci2026", "pagopaHome"],
        commonErrors: [
            "Inserire il numero di carta di credito su siti con domini .info, .click o privi del dominio aci.it",
            "Pagare due volte senza verificare lo storico pagamenti su App IO"
        ],
        limitations: [
            "Il servizio di calcolo online ACI è attivo per le Regioni e Province autonome convenzionate"
        ],
        sources: [
            {
                title: "Phishing a tema bollo auto ai danni di ACI",
                organization: "CERT-AGID",
                url: "https://cert-agid.gov.it/news/in-corso-un-phishing-a-tema-bollo-auto-ai-danni-di-aci/",
                type: "official",
                usedFor: "Analisi domini contraffatti e prevenzione",
                lastCheckedAt: "2026-10-16"
            }
        ],
        lastReviewedAt: "2026-10-16",
        badges: ["Soldi", "Sicurezza", "Evita errore"]
    },
    {
        title: "Riconoscere e segnalare deepfake, clonazione vocale e truffe IA",
        slug: "riconoscere-segnalare-deepfake-ia",
        category: "privacy",
        target: ["cittadini", "famiglie", "anziani"],
        difficulty: "facile",
        time: "5 minuti",
        benefit: "Neutralizzi raggiri emotivi e sai come richiedere la rimozione legale",
        summary: "Come individuare telefonate e video creati con intelligenza artificiale e come attivare la tutela del Garante Privacy.",
        whyUseful: "L'art. 612-quater c.p. punisce la diffusione illecita di contenuti manipolati con IA. Conoscere i segnali ti protegge da estorsioni e finte emergenze familiari.",
        steps: [
            "Ascolta attentamente la voce: nei cloni IA mancano i rumori di respiro spontanei e la cadenza è metallica",
            "Fai una domanda personale su un ricordo noto solo a voi: l'interlocutore o il bot non saprà rispondere",
            "Stabilisci preventivamente una 'parola d'ordine familiare' da pronunciare in caso di vere urgenze economiche",
            "Se ricevi una richiesta di bonifico urgente per un presunto incidente, riaggancia e chiama il numero salvato in rubrica",
            "In caso di video intimi o manipolati senza consenso, inoltra subito reclamo d'urgenza al Garante Privacy (garanteprivacy.it)"
        ],
        whatYouNeed: ["Consapevolezza dei segnali di allarme", "Parola d'ordine familiare"],
        officialLinks: ["garanteDeepfake2026", "garanteRevengePorn"],
        commonErrors: [
            "Farsi prendere dal panico e inviare denaro immediato tramite ricariche o bonifici istantanei",
            "Cancellare le registrazioni vocali o i messaggi ricevuti anziché conservarli come prova"
        ],
        limitations: [
            "I modelli IA migliorano costantemente; la verifica vocale diretta su canale separato resta la difesa più sicura"
        ],
        sources: [
            {
                title: "Deepfake, cosa ha fatto il Garante Privacy",
                organization: "Garante per la protezione dei dati personali",
                url: "https://www.gpdp.it/garante/doc.jsp?ID=10306949",
                type: "official",
                usedFor: "Quadro sanzionatorio e tutele d'urgenza",
                lastCheckedAt: "2026-10-16"
            }
        ],
        lastReviewedAt: "2026-10-16",
        badges: ["Privacy", "Sicurezza", "Urgente"]
    },
    {
        title: "Come riconoscere i finti SMS di pacchi bloccati o mancata consegna durante il Black Friday",
        slug: "difesa-smishing-pacchi-falsi-corrieri",
        category: "sicurezza",
        target: ["cittadini", "lavoratori"],
        difficulty: "facile",
        time: "3 minuti",
        benefit: "Eviti il furto delle credenziali della carta di credito per addebiti ricorrenti mascherati da spese doganali",
        summary: "Protocollo di verifica per gli SMS che simulano Poste Italiane, GLS o DHL chiedendo pochi centesimi per sbloccare una spedizione.",
        whyUseful: "In vista del Black Friday si moltiplicano gli attacchi di smishing che imitano le notifiche dei corrieri per rubare numeri di carta di credito.",
        steps: [
            "Non cliccare mai sul link presente in SMS che affermano che 'il tuo pacco è trattenuto per indirizzo incompleto' o 'oneri doganali di 1,99€'.",
            "Verifica se hai effettivamente ordinato qualcosa e controlla lo stato della spedizione esclusivamente all'interno dell'app del venditore (es. Amazon, eBay).",
            "Se attendi una consegna, cerca il codice di tracciamento nella mail originale di conferma spedizione e incollalo manualmente sul sito ufficiale del corriere.",
            "Nota i segnali di allarme: mittenti con prefissi esteri, link abbreviati strani (es. bit.ly, tinyurl o domini che finiscono in .top, .xyz, .cc).",
            "I corrieri autentici non chiedono mai di sbloccare pacchi tramite carte di credito su pagine web non collegate al tracking ufficiale.",
            "Blocca il numero del mittente e inoltra la segnalazione alla Polizia Postale tramite commissariatodips.it."
        ],
        whatYouNeed: ["Numero di tracking autentico", "App ufficiale del negozio o corriere"],
        officialLinks: ["poliziaPostaleTruffeNovembre2026", "commissariatoPs", "certAgidHome"],
        commonErrors: [
            "Inserire il codice CVV/CVC della carta pensando si tratti solo di confermare l'indirizzo",
            "Rispondere al messaggio SMS chiedendo spiegazioni (conferma che il numero è attivo)"
        ],
        limitations: [
            "I truffatori possono camuffare il nome del mittente per farlo apparire nello stesso thread degli SMS autentici (SMS spoofing)"
        ],
        sources: [
            {
                title: "Polizia di Stato — Consigli contro le truffe",
                organization: "Polizia di Stato",
                url: "https://www.poliziadistato.it/articolo/10340",
                type: "official",
                usedFor: "Tecniche di frode e contromisure",
                lastCheckedAt: "2026-11-08"
            }
        ],
        lastReviewedAt: "2026-11-08",
        badges: ["Sicurezza", "Evita errore", "Urgente"]
    },
];
