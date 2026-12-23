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
            relatedLessons: ['spid-recupero-credenziali', 'cie-puk-recovery'],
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
            id: 'anpr-residenza',
            slug: 'cambio-residenza-online-anpr',
            title: 'Come fare il cambio di residenza online',
            category: 'documenti',
            audience: ['cittadini', 'famiglie'],
            level: 'base',
            estimatedMinutes: 20,
            mainEntity: 'Ministero dell\'Interno / ANPR',
            summary: 'Come comunicare dal sito dell’Anagrafe nazionale il trasferimento in un altro Comune o in un’altra casa dello stesso Comune, senza andare allo sportello.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: ['SPID, CIE o CNS attivo', 'Dati del nuovo indirizzo'],
            whatToPrepare: [
                'Dati catastali della casa se è tua, oppure estremi del contratto e documento del proprietario',
                'Dati dei familiari che si trasferiscono con te',
                'Documento d’identità (per chi non è cittadino UE, anche il permesso di soggiorno)',
            ],
            estimatedCosts: 'Gratis',
            timeToComplete: '20-30 minuti per l’invio; registrazione entro 2 giorni lavorativi e fino a 45 giorni per i controlli',
            steps: [
                'Accedi ai servizi ANPR con SPID, CIE o CNS e scegli «Cambio di residenza»',
                'Scegli «Nuova residenza», oppure «Residenza in famiglia esistente» se nella casa vive già qualcuno con cui hai un legame di parentela o affettivo',
                'Seleziona i familiari che si spostano con te',
                'Inserisci il nuovo indirizzo e a che titolo occupi la casa (proprietà, affitto o altro)',
                'Allega i documenti utili, come il contratto di affitto, e controlla il riepilogo',
                'Invia la dichiarazione: se ci sono altri maggiorenni, prima devono convalidare i dati dalla loro area riservata',
                'Segui la pratica in «Le tue richieste»: il Comune ha 45 giorni per i controlli, anche a casa',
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
                'Indirizzo incompleto (manca interno o scala)',
                'Non farsi trovare in casa all\'accertamento dei vigili: la pratica può essere respinta e la residenza non confermata'
            ],
            dontDo: [
                'Non fare la richiesta se non hai ancora le chiavi della nuova casa, ma non aspettare più di 20 giorni dal trasferimento',
                'Non dichiarare una residenza dove non abiti abitualmente: una residenza fittizia è illecita e una dichiarazione falsa ha conseguenze penali'
            ],
            ifYouHaveProblems: [
                'Contatta l\'ufficio anagrafe del Comune di destinazione, anche se dopo pochi giorni non hai ricevuto la conferma dell\'avvio della pratica'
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
                },
                {
                    title: 'Cambio di residenza in tempo reale (decreto-legge 5/2012, articolo 5)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-02-09;5~art5',
                    type: 'official',
                    usedFor: 'Termine di 20 giorni e registrazione in 2 giorni lavorativi',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Sanzioni anagrafiche (legge 1228/1954, articolo 11)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1954-12-24;1228~art11',
                    type: 'official',
                    usedFor: 'Importo della sanzione per chi dichiara in ritardo',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Da quando vale la nuova residenza?',
                    a: 'Dal giorno in cui invii la dichiarazione, se i controlli vanno bene. Il Comune la registra entro 2 giorni lavorativi.',
                },
                {
                    q: 'Che cosa rischio se la comunico in ritardo?',
                    a: 'Hai 20 giorni dal trasferimento. La sanzione va da 100 a 500 euro, ma scende a 10 euro se rimedi entro 90 giorni e il Comune non ha già iniziato i controlli.',
                },
                {
                    q: 'Vado a vivere con una persona che abita già lì: che cosa scelgo?',
                    a: '«Residenza in famiglia esistente» se avete un legame di parentela o affettivo. «Nuova residenza» se dividete solo la casa, come fanno gli studenti.',
                },
            ],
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
            summary: 'Se hai perso i codici della Carta d’identità elettronica puoi recuperare il PUK dall’app CieID in 48 ore, oppure farli ristampare in Comune.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: [
                'La carta, per il recupero dall’app',
                'Uno smartphone con lettore NFC',
            ],
            whatToPrepare: [
                'Numero di serie della carta (in alto a destra)',
                'Email o cellulare lasciati al Comune quando hai chiesto la carta',
            ],
            estimatedCosts: 'Gratis',
            timeToComplete: '5 minuti più 48 ore di attesa',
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
                    useWhen: 'Per leggere la procedura di recupero.',
                    beforeOpening: [],
                },
                {
                    sourceId: 'ciePinPuk',
                    useWhen: 'Per capire come ricevi le due metà di PIN e PUK e quando il PIN si blocca.',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Confondere il PIN con il PUK',
                'Inserire troppe volte il PIN sbagliato bloccando la carta (bastano 3 tentativi errati di seguito; per sbloccarla serve il PUK)',
                'Pensare di dover rifare la carta: se hai perso i codici, basta recuperare il PUK e impostare un nuovo PIN'
            ],
            dontDo: [
                'Non buttare la ricevuta del Comune (prima metà di PIN e PUK) né la lettera arrivata con la CIE (seconda metà)',
                'Non scrivere PIN e PUK sulla carta o su un foglio nel portafoglio: unisci le due metà e salvale in un password manager o in un file protetto da password'
            ],
            ifYouHaveProblems: [
                'Chiama l’assistenza CIE allo 06 4298 5699 o scrivi a cie.cittadini@interno.it',
                'Vai all’anagrafe di un qualsiasi Comune',
            ],
            checklist: [
                'Ho trovato il numero della mia carta',
                'Ho provato la procedura di recupero online',
                'Ho ricevuto il PUK',
                'Ho resettato il PIN tramite app CieID'
            ],
            sources: [
                {
                    title: 'Come recuperare il PUK della CIE',
                    organization: 'Ministero dell’Interno',
                    url: 'https://www.cartaidentita.interno.gov.it/info-utili/recupero-puk/',
                    type: 'official',
                    usedFor: 'Procedura di recupero e attesa di 48 ore',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Codici di sicurezza PIN e PUK',
                    organization: 'Ministero dell’Interno',
                    url: 'https://www.cartaidentita.interno.gov.it/info-utili/codici-di-sicurezza-pin-e-puk/',
                    type: 'official',
                    usedFor: 'A che cosa servono i codici e quando si blocca il PIN',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Quanto tempo ci vuole per riavere il PUK?',
                    a: '48 ore dalla richiesta nell’app CieID. Poi arriva un SMS o un’email per finire la procedura e leggere il codice.',
                },
                {
                    q: 'E se non ho lasciato email o cellulare?',
                    a: 'Vai all’anagrafe di un qualsiasi Comune: aggiornano i tuoi contatti e, se serve, ristampano PIN e PUK.',
                },
                {
                    q: 'Ho perso solo il PIN: devo andare in Comune?',
                    a: 'No, se hai il PUK. Imposti un nuovo PIN dall’app CieID sul telefono o dal Software CIE sul computer.',
                },
            ],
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
            lastReviewedAt: '2026-12-23',
            prerequisites: ['Avviso di pagamento (cartaceo o digitale)', 'Strumento di pagamento (carta, conto, app)'],
            whatToPrepare: [
                'Codice Avviso di 18 cifre',
                'Codice fiscale dell\'ente creditore'
            ],
            estimatedCosts: 'Costo commissione variabile (da 0€ a circa 2€)',
            timeToComplete: '2 minuti',
            steps: [
                'Inquadra il QR code dell\'avviso con l\'app IO o con l\'app della tua banca',
                'In alternativa, scrivi a mano il Codice Avviso e il Codice Fiscale dell’Ente Creditore sul sito di pagoPA, nell’app IO o nell’app della tua banca',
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
                'Non cliccare su link di pagamento ricevuti via SMS sospetti: pagoPA non ti chiede la password dello SPID via SMS'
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
                },
                {
                    title: 'Inquadrare il codice QR di un avviso pagoPA',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://assistenza.pagopa.gov.it/hc/it/articles/34578368277777-Inquadrare-il-codice-QR-di-un-avviso-pagoPA',
                    type: 'official',
                    usedFor: 'Che cosa fare se il QR code non funziona',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Come pagare se non hai ricevuto un avviso',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://assistenza.pagopa.gov.it/hc/it/articles/32186564689169-Come-pagare-se-non-hai-ricevuto-un-avviso-pagoPA',
                    type: 'official',
                    usedFor: 'Avvisi creati sul sito dell’ente',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Perché bisogna pagare le commissioni',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://assistenza.pagopa.gov.it/hc/it/articles/31958813866769-Perch%C3%A9-bisogna-pagare-le-commissioni',
                    type: 'official',
                    usedFor: 'Chi decide il costo',
                    lastCheckedAt: '2026-12-23',
                }
            ],
            faqs: [
                {
                    q: 'Se inquadro il QR code devo inserire anche lo IUV?',
                    a: 'No. Compaiono già importo ed ente: controllali e paga. Inquadralo però dall’app IO, dal sito di pagoPA o dall’app della banca, non con la fotocamera del telefono.',
                },
                {
                    q: 'Devo pagare oggi ma il QR code manca o non si legge: come faccio?',
                    a: 'Scrivi a mano il Codice Avviso e il Codice Fiscale dell’Ente Creditore. Alcune banche chiedono invece il codice CBILL: trovi tutto sull’avviso. Se non hai l’avviso, chiedilo all’ente; in certi casi puoi crearlo sul suo sito.',
                },
                {
                    q: 'Che differenza c’è tra IUV e Codice Avviso?',
                    a: 'Lo IUV è il numero che identifica il pagamento ed è già dentro il Codice Avviso. Per pagare ti serve quest’ultimo, che ha 18 cifre.',
                },
                {
                    q: 'Perché pago una commissione con pagoPA?',
                    a: 'La applica chi gestisce il pagamento, per esempio la banca, non pagoPA. Con l’app IO, sul sito di pagoPA o su quello dell’ente puoi scegliere il gestore che costa meno.',
                },
            ]
        },
    ]
};
