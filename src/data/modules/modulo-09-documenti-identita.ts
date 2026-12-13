import { Module } from '@/types';

export const modulo_09_documenti_identita: Module = {
    id: 'modulo-09-documenti-identita',
    lastUpdated: '2026-08-27',
    title: 'Documenti e Identità',
    description: 'Guida pratica ai principali documenti di identità, IT-Wallet e strumenti di accesso digitale ai servizi pubblici.',
    category: 'documenti',
    difficulty: 'base',
    icon: 'IdCard',
    themeColor: 'accent-blue',
    topProcedures: ['Richiesta SPID', 'IT-Wallet su App IO', 'Cambio Residenza', 'Recupero PUK CIE', 'Pagamento pagoPA'],
    relatedChecklists: ['Richiesta Passaporto', 'Cambio Residenza'],
    lessons: [
        {
            id: 'spid-request',
            slug: 'come-richiedere-lo-spid',
            title: 'Come richiedere lo SPID',
            category: 'documenti',
            audience: ['cittadini', 'lavoratori', 'studenti'],
            level: 'base',
            estimatedMinutes: 15,
            mainEntity: 'AgID / Provider SPID',
            summary: 'Lo SPID è la tua chiave digitale per entrare nei siti della Pubblica Amministrazione.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            prerequisites: ['Email personale', 'Numero di cellulare', 'Documento d\'identità'],
            whatToPrepare: [
                'Carta d\'identità (o passaporto/patente)',
                'Tessera sanitaria (per il codice fiscale)',
                'Smartphone con fotocamera'
            ],
            estimatedCosts: 'Dipende dal gestore: alcuni sono gratuiti, altri chiedono un canone annuale dal secondo anno o un costo per il riconoscimento',
            timeToComplete: '15-20 minuti per la registrazione, attivazione variabile',
            steps: [
                'Confronta i gestori su spid.gov.it e controlla costo di attivazione e canone annuale prima di scegliere',
                'Inserisci i tuoi dati anagrafici sul sito del provider',
                'Crea le tue credenziali (username e password)',
                'Scegli la modalità di riconoscimento (CIE, firma digitale, di persona o video)',
                'Effettua il riconoscimento seguendo le istruzioni',
                'Scarica l\'app del provider per generare i codici di accesso'
            ],
            officialLinksV2: [
                {
                    sourceId: 'spidHome',
                    useWhen: 'Per iniziare la procedura e confrontare i provider.',
                    beforeOpening: ['Documento identità', 'Tessera sanitaria'],
                    warning: 'Controlla quali provider offrono il servizio gratuitamente.'
                },
                {
                    sourceId: 'spidAssistenzaIdp',
                    useWhen: 'Se hai problemi durante la registrazione con un provider specifico.',
                    beforeOpening: ['Nome del provider scelto']
                }
            ],
            commonErrors: [
                'Usare una mail di lavoro o condivisa',
                'Dimenticare la password subito dopo la creazione',
                'Non avere la tessera sanitaria a portata di mano'
            ],
            dontDo: [
                'Non dare mai le tue credenziali a terzi',
                'Non fare lo SPID per altre persone a tuo nome'
            ],
            ifYouHaveProblems: [
                'Contatta l\'assistenza del provider scelto',
                'Consulta l\'Help Desk di AgID'
            ],
            checklist: [
                'Ho scelto il provider',
                'Ho inserito i dati correttamente',
                'Ho effettuato il riconoscimento',
                'Ho installato l\'app sul telefono',
                'Ho verificato l\'accesso su un sito (es. INPS)'
            ],
            faqs: [
                { q: 'Quanto costa fare lo SPID?', a: 'L’attivazione può essere gratuita con CIE, CNS o firma digitale, ma molti gestori hanno introdotto un canone annuale dal secondo anno: PosteID 6€, Aruba 4,90€ più IVA, InfoCert 5,98€. Altri gestori, come LepidaID e SielteID, restano gratuiti. Controlla il costo prima di scegliere il gestore.' },
                { q: 'Serve lo SPID per vedere la pensione?', a: 'Sì, lo SPID è uno dei metodi principali (insieme a CIE e CNS) per accedere al portale INPS e consultare la propria situazione previdenziale.' },
                { q: 'Posso avere due account SPID?', a: 'Sì, puoi avere più identità SPID fornite da provider diversi, ma sono tutte collegate alla tua persona fisica tramite il codice fiscale.' }
            ],
            relatedLessons: ['spid-recovery', 'cie-puk-recovery'],
            sources: [
                {
                    title: 'Linee guida SPID',
                    organization: 'AgID',
                    url: 'https://www.spid.gov.it/',
                    type: 'official',
                    usedFor: 'Procedura standard e requisiti',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'spid-recovery',
            slug: 'come-recuperare-credenziali-spid',
            title: 'Come recuperare lo SPID',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            mainEntity: 'Provider SPID',
            summary: 'Se hai perso username o password del tuo SPID, puoi recuperarli in pochi minuti.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            prerequisites: ['Accesso alla mail usata per la registrazione', 'Cellulare associato allo SPID'],
            whatToPrepare: [
                'Codice Fiscale',
                'Nome del tuo provider SPID'
            ],
            estimatedCosts: 'Gratis',
            timeToComplete: '5 minuti',
            steps: [
                'Vai sulla pagina di login del tuo provider SPID',
                'Clicca su "Non ricordi le credenziali?" o "Password dimenticata"',
                'Inserisci il tuo codice fiscale e la mail',
                'Segui il link ricevuto via email',
                'Imposta una nuova password sicura',
                'Se hai perso lo username, controlla la mail di benvenuto ricevuta al momento dell\'attivazione'
            ],
            officialLinksV2: [
                {
                    sourceId: 'spidHelpdesk',
                    useWhen: 'Se non ricordi nemmeno quale provider avevi scelto.',
                    beforeOpening: ['Codice Fiscale']
                }
            ],
            commonErrors: [
                'Cercare di recuperare la password su un provider diverso',
                'Non avere più accesso al numero di telefono associato'
            ],
            dontDo: [
                'Non creare un secondo SPID se il primo è ancora attivo (recuperalo!)'
            ],
            ifYouHaveProblems: [
                'Usa il servizio di assistenza del tuo Identity Provider'
            ],
            checklist: [
                'Ho trovato il sito del mio provider',
                'Ho inserito il codice fiscale',
                'Ho ricevuto la mail di reset',
                'Ho impostato la nuova password'
            ],
            sources: [
                {
                    title: 'Recupero credenziali SPID',
                    organization: 'AgID',
                    url: 'https://helpdesk.spid.gov.it/',
                    type: 'official',
                    usedFor: 'Procedure di assistenza',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'anpr-residenza',
            slug: 'cambio-residenza-online-anpr',
            title: 'Come fare il cambio di residenza online',
            category: 'documenti',
            audience: ['cittadini', 'famiglie'],
            level: 'base',
            estimatedMinutes: 20,
            mainEntity: 'Ministero dell\'Interno / ANPR',
            summary: 'Puoi trasferire la tua residenza in un altro Comune o cambiare indirizzo senza andare allo sportello.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            prerequisites: ['SPID, CIE o CNS attivo', 'Dati del nuovo indirizzo'],
            whatToPrepare: [
                'Dati catastali dell\'immobile (o estremi contratto affitto)',
                'Dati di tutti i componenti della famiglia che si trasferiscono',
                'Documento d\'identità'
            ],
            estimatedCosts: 'Gratis',
            timeToComplete: '20-30 minuti per l\'invio, circa 45 giorni per la chiusura pratica',
            steps: [
                'Accedi al portale ANPR con SPID o CIE',
                'Seleziona "Servizi Anagrafici" e poi "Cambio di Residenza"',
                'Scegli se ti trasferisci in un nuovo Comune o nello stesso',
                'Inserisci i dati del nuovo indirizzo e il titolo di possesso (proprietà/affitto)',
                'Aggiungi eventuali familiari che si spostano con te',
                'Invia la dichiarazione e salva il numero di protocollo',
                'Attendi l\'accertamento dei vigili urbani (entro 45 giorni)'
            ],
            officialLinksV2: [
                {
                    sourceId: 'anprResidenza',
                    useWhen: 'Per inviare la dichiarazione ufficiale.',
                    beforeOpening: ['SPID o CIE', 'Dati nuovo indirizzo'],
                    warning: 'Usa solo il portale ANPR ufficiale del Ministero.'
                }
            ],
            commonErrors: [
                'Dimenticare di inserire i dati catastali',
                'Non inserire tutti i familiari coinvolti',
                'Indirizzo incompleto (manca interno o scala)'
            ],
            dontDo: [
                'Non fare la richiesta se non hai ancora le chiavi della nuova casa'
            ],
            ifYouHaveProblems: [
                'Contatta l\'ufficio anagrafe del Comune di destinazione'
            ],
            checklist: [
                'Ho effettuato l\'accesso ad ANPR',
                'Ho inserito l\'indirizzo preciso',
                'Ho indicato il titolo di occupazione casa',
                'Ho aggiunto i familiari',
                'Ho inviato la pratica e salvato la ricevuta'
            ],
            sources: [
                {
                    title: 'Portale ANPR - Cambio Residenza',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.anagrafenazionale.interno.it/area-cittadino/cambio-di-residenza/',
                    type: 'official',
                    usedFor: 'Procedura ufficiale online',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'cie-puk-recovery',
            slug: 'recuperare-pin-puk-cie',
            title: 'Come recuperare PIN/PUK della CIE',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            mainEntity: 'Ministero dell\'Interno',
            summary: 'Se hai smarrito i codici della tua Carta d\'Identità Elettronica, puoi recuperarli online o in Comune.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            prerequisites: ['CIE fisica', 'Accesso all\'app CieID o portale CIE'],
            whatToPrepare: [
                'Numero della CIE',
                'Email o numero di cellulare forniti al momento della richiesta'
            ],
            estimatedCosts: 'Gratis',
            timeToComplete: '5 minuti (online) o tempo di attesa allo sportello',
            steps: [
                'Scarica o aggiorna l’app CieID su uno smartphone con lettore NFC',
                'Apri la voce "Recupero PUK" dal menu dell’app e avvicina la CIE al telefono',
                'Inserisci il numero di serie della carta e i contatti forniti al Comune',
                'Attendi 48 ore, poi apri la notifica ricevuta via SMS o email e inserisci l’OTP',
                'Avvicina di nuovo la CIE per visualizzare il PUK e genera un nuovo PIN dall’app',
                'Se non hai fornito contatti, richiedi la ristampa del PUK a un Comune'
            ],
            officialLinksV2: [
                {
                    sourceId: 'cieRecuperoPuk',
                    useWhen: 'Per recuperare il codice PUK via web.',
                    beforeOpening: ['Numero carta CIE', 'Codice fiscale']
                }
            ],
            commonErrors: [
                'Confondere il PIN con il PUK',
                'Inserire troppe volte il PIN sbagliato bloccando la carta'
            ],
            dontDo: [
                'Non buttare il foglio ricevuto con la CIE: lì ci sono le prime metà dei codici'
            ],
            ifYouHaveProblems: [
                'Vai all\'ufficio anagrafe del tuo Comune'
            ],
            checklist: [
                'Ho trovato il numero della mia carta',
                'Ho provato la procedura di recupero online',
                'Ho ricevuto il PUK',
                'Ho resettato il PIN tramite app CieID'
            ],
            sources: [
                {
                    title: 'Recupero codici CIE',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.cartaidentita.interno.gov.it/cittadini/recupero-puk/',
                    type: 'official',
                    usedFor: 'Procedura di recupero codici',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'pagopa-payment',
            slug: 'come-pagare-avviso-pagopa',
            title: 'Come pagare un avviso pagoPA',
            category: 'documenti',
            audience: ['cittadini', 'famiglie', 'studenti'],
            level: 'base',
            estimatedMinutes: 3,
            mainEntity: 'pagoPA S.p.A.',
            summary: 'Pagare multe, tasse scolastiche o tributi verso lo Stato in modo sicuro e tracciabile.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            prerequisites: ['Avviso di pagamento (cartaceo o digitale)', 'Strumento di pagamento (carta, conto, app)'],
            whatToPrepare: [
                'Codice IUV (Codice Avviso) di 18 cifre',
                'Codice fiscale dell\'ente creditore'
            ],
            estimatedCosts: 'Costo commissione variabile (da 0€ a circa 2€)',
            timeToComplete: '2 minuti',
            steps: [
                'Inquadra il QR code dell\'avviso con l\'app IO o con l\'app della tua banca',
                'In alternativa, inserisci manualmente il codice IUV sul sito del creditore o del tuo home banking',
                'Verifica l\'importo e l\'ente destinatario',
                'Scegli il metodo di pagamento preferito',
                'Conferma l\'operazione e scarica la ricevuta telematica',
                'Puoi pagare anche fisicamente in tabaccheria, posta o banca mostrando l\'avviso'
            ],
            officialLinksV2: [
                {
                    sourceId: 'pagopaComePagare',
                    useWhen: 'Per conoscere tutti i canali di pagamento disponibili.',
                    beforeOpening: ['Nessuno']
                },
                {
                    sourceId: 'pagopaPhishing',
                    useWhen: 'Per capire se l\'avviso che hai ricevuto è vero o una truffa.',
                    beforeOpening: ['L\'avviso ricevuto']
                }
            ],
            commonErrors: [
                'Dimenticare di scaricare la ricevuta',
                'Pagare due volte lo stesso avviso (pagoPA impedisce i doppi pagamenti se usi i canali digitali)'
            ],
            dontDo: [
                'Non cliccare su link di pagamento ricevuti via SMS sospetti'
            ],
            ifYouHaveProblems: [
                'Consulta l\'assistenza ufficiale pagoPA'
            ],
            checklist: [
                'Ho l\'avviso sottomano',
                'Ho scansionato il QR code',
                'Ho verificato l\'importo',
                'Ho effettuato il pagamento',
                'Ho salvato la ricevuta'
            ],
            sources: [
                {
                    title: 'Come pagare con pagoPA',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://www.pagopa.gov.it/it/cittadini/dove-pagare/',
                    type: 'official',
                    usedFor: 'Metodi di pagamento e canali',
                    lastCheckedAt: '2026-08-27'
                }
            ]
        },
        {
            id: 'it-wallet-documenti-digitali',
            slug: 'come-usare-it-wallet-app-io',
            title: 'Come usare IT-Wallet su App IO',
            category: 'documenti',
            audience: ['cittadini', 'lavoratori', 'studenti'],
            level: 'base',
            estimatedMinutes: 5,
            mainEntity: 'Dipartimento per la trasformazione digitale / PagoPA S.p.A.',
            summary: 'Come attivare e mostrare patente di guida e tessera sanitaria con valore legale dall’App IO. Per aggiungere i documenti servono la CIE e uno smartphone con NFC, anche se accedi con SPID.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-27',
            prerequisites: ['CIE attiva', 'Smartphone con lettore NFC e App IO aggiornata'],
            whatToPrepare: [
                'CIE e PIN (anche se entri con SPID)',
                'Smartphone con NFC connesso a internet'
            ],
            estimatedCosts: 'Gratuito',
            timeToComplete: '3-5 minuti',
            steps: [
                'Apri l’App IO sul tuo smartphone ed esegui l’accesso con SPID o CIE. Per aggiungere i documenti serve comunque la CIE con il PIN su un telefono NFC',
                'Tocca la voce "Portafoglio" nel menu in basso e seleziona "Aggiungi al Portafoglio"',
                'Scegli "Documenti su IO" e seleziona la patente di guida o la tessera sanitaria',
                'Attendi la sincronizzazione crittografata con le banche dati della PA',
                'In caso di controllo, tocca il documento per mostrare il QR code ufficiale'
            ],
            officialLinksV2: [
                {
                    sourceId: 'innovazioneItWallet',
                    useWhen: 'Per approfondire il quadro normativo e il valore legale dei documenti.',
                    beforeOpening: ['Nessuno']
                },
                {
                    sourceId: 'appIoDocumenti',
                    useWhen: 'Per scaricare o aggiornare l’applicazione ufficiale.',
                    beforeOpening: ['SPID o CIE']
                }
            ],
            commonErrors: [
                'Pensare che basti una foto o screenshot del documento fisico',
                'Dimenticare di aggiornare l’app prima di mettersi in viaggio'
            ],
            dontDo: [
                'Non utilizzare versioni non ufficiali dell’App IO o link ricevuti via SMS'
            ],
            ifYouHaveProblems: [
                'Consulta l’assistenza integrata nell’App IO o il portale io.italia.it'
            ],
            checklist: [
                'Ho aggiornato l’App IO',
                'Ho effettuato l’accesso con SPID o CIE',
                'Ho aggiunto la patente e la tessera sanitaria',
                'Ho verificato la correttezza dei dati'
            ],
            sources: [
                {
                    title: 'IT-Wallet su App IO',
                    organization: 'Dipartimento per la trasformazione digitale',
                    url: 'https://innovazione.gov.it/notizie/articoli/it-wallet-il-portafoglio-digitale-degli-italiani/',
                    type: 'official',
                    usedFor: 'Quadro normativo e valore legale',
                    lastCheckedAt: '2026-08-27'
                },
                {
                    title: 'Documenti digitali App IO',
                    organization: 'PagoPA',
                    url: 'https://io.italia.it/',
                    type: 'official',
                    usedFor: 'Funzionalità applicativa',
                    lastCheckedAt: '2026-08-27'
                }
            ]
        }
    ]
};
