import { Module } from '@/types';

export const modulo_25_fisco_cittadini: Module = {
    id: 'modulo-25-fisco-cittadini',
    lastUpdated: '2026-12-17',
    title: 'Fisco e Cittadini',
    description: 'Guida ai servizi dell\'Agenzia delle Entrate, dichiarazione dei redditi e gestione delle scadenze fiscali.',
    category: 'soldi',
    difficulty: 'base',
    icon: 'Receipt',
    themeColor: 'accent-orange',
    lessons: [
        {
            id: '730-precompilato-base',
            slug: '730-precompilato-orientamento-base',
            title: '730 precompilato 2026: calendario e invio',
            category: 'soldi',
            audience: ['cittadini', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 15,
            mainEntity: 'Agenzia delle Entrate',
            summary: 'Il 730/2026 si consulta dal 30 aprile. Accettazione e invio dal 14 maggio al 30 settembre 2026, dal web Ade o tramite CAF/sostituto.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-14',
            prerequisites: ['SPID, CIE o CNS', 'Essere lavoratori dipendenti o pensionati, se usi il 730'],
            whatToPrepare: [
                'Certificazione Unica',
                'IBAN intestato a te, per l’eventuale rimborso',
                'Spese da confrontare con la precompilata (mediche, interessi del mutuo, istruzione)',
                'Dati dei familiari a carico',
            ],
            steps: [
                'Dal 30 aprile 2026 accedi all’area riservata dell’Agenzia delle Entrate e apri il 730 precompilato (modalità semplificata o ordinaria).',
                'Dal 14 maggio 2026 puoi accettare, modificare e inviare: prima controlla CU, immobili, familiari a carico e spese. Il termine è il 30 settembre 2026.',
                'Se il reddito complessivo supera 75.000 euro, la procedura calcola il limite alle detrazioni in base a reddito e figli a carico.',
                'Puoi presentare anche a sostituto, CAF o professionista; il termine è lo stesso. Ricorda la scheda 730-1 per destinare l’8, il 5 e il 2 per mille.',
                'Scarica ricevuta e modello 730-3.',
            ],
            commonErrors: [
                'Confondere la data di consultazione (30 aprile) con quella di invio (dal 14 maggio)',
                'Usare link arrivati via SMS invece del sito istituzionale',
            ],
            officialLinksV2: [
                {
                    sourceId: 'adePrecompilata2026',
                    useWhen: 'Per le novità e i dati presenti in precompilata 2026',
                    beforeOpening: ['SPID o CIE'],
                },
                {
                    sourceId: 'ade730Calendario',
                    useWhen: 'Per il calendario ufficiale',
                    beforeOpening: [],
                },
                {
                    sourceId: 'ade730Quando',
                    useWhen: 'Per come e dove presentare il 730',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'La dichiarazione precompilata 2026',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261',
                    type: 'official',
                    usedFor: 'Novità e disponibilità del 730/2026',
                    lastCheckedAt: '2026-08-14',
                },
                {
                    title: 'Calendario precompilata 2026',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/info-assistenza-e-calendario2',
                    type: 'official',
                    usedFor: 'Date di consultazione e invio',
                    lastCheckedAt: '2026-08-14',
                },
                {
                    title: 'Quando e come presentare il 730 2026',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/quando-e-come-presentare-il-730-2026-cittadini',
                    type: 'official',
                    usedFor: 'Canali di presentazione e scheda 730-1',
                    lastCheckedAt: '2026-08-14',
                },
            ],
        },
        {
            id: 'cu-dove-trovarla',
            slug: 'certificazione-unica-cu-dove-si-scarica',
            title: 'CU: dove trovarla',
            category: 'soldi',
            audience: ['cittadini', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'La Certificazione Unica è il documento che riassume i tuoi redditi dell\'anno. Ecco come recuperarla se il datore di lavoro non te la consegna.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            steps: [
                'Chiedi al tuo datore di lavoro o ente pensionistico (obbligatorio entro il 16 marzo)',
                'Se non la ricevi, accedi al tuo "Cassetto Fiscale" sul sito dell\'Agenzia delle Entrate',
                'Vai in "Dichiarazioni fiscali" > "Certificazione Unica"',
                'Scarica il PDF della tua CU'
            ],
            officialLinksV2: [
                {
                    sourceId: 'adeCassettoFiscale',
                    useWhen: 'Per scaricare la CU autonomamente',
                    beforeOpening: ['Accesso con SPID o CIE']
                }
            ],
            sources: [
                {
                    title: 'Cassetto Fiscale',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/servizi/servizitrasversali/altri/cassetto-fiscale',
                    type: 'official',
                    usedFor: 'Recupero documenti',
                    lastCheckedAt: '2026-11-25'
                }
            ]
        },
        {
            id: 'cassetto-fiscale-cos-e',
            slug: 'cassetto-fiscale-agenzia-entrate-cosa-contiene',
            title: 'Cassetto fiscale: cos’è',
            category: 'soldi',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Il tuo archivio personale presso l\'Agenzia delle Entrate: contiene dichiarazioni, rimborsi, atti registrati e versamenti F24.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            steps: [
                'Accedi all\'area riservata dell\'Agenzia delle Entrate',
                'Cerca "Cassetto Fiscale" nel menu Servizi',
                'Consulta i tuoi dati anagrafici, le dichiarazioni degli anni passati e i pagamenti effettuati con F24'
            ],
            checklist: [
                'Ho verificato la correttezza del mio indirizzo di residenza',
                'Ho controllato lo storico dei miei versamenti F24',
                'Ho visualizzato le mie Certificazioni Uniche'
            ],
            sources: [
                {
                    title: 'Il Cassetto Fiscale',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/',
                    type: 'official',
                    usedFor: 'Descrizione servizio',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'rimborsi-agenzia-entrate',
            slug: 'rimborsi-agenzia-entrate-come-riceverli',
            title: 'Rimborsi Agenzia Entrate',
            category: 'soldi',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Come ricevere i soldi se il tuo 730 è a credito o se hai diritto a un rimborso d\'imposta.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            steps: [
                'Se hai un datore di lavoro, il rimborso arriva direttamente in busta paga (solitamente a luglio)',
                'Se non hai un sostituto d\'imposta, l\'Agenzia ti pagherà direttamente',
                'Comunica il tuo IBAN sul sito dell\'Agenzia per accelerare i tempi ed evitare assegni postali',
                'Controlla lo stato del rimborso nel tuo Cassetto Fiscale'
            ],
            dontDo: [
                'Non aspettare l\'assegno cartaceo se puoi inserire l\'IBAN (è molto più lento)',
                'Non cadere in truffe via SMS che chiedono dati bancari per "rimborsi fiscali"'
            ],
            checklist: [
                'Ho inserito l\'IBAN nell\'area riservata dell\'Agenzia',
                'Ho verificato l\'esito della dichiarazione (730 o Redditi PF)',
                'Ho controllato la sezione "Rimborsi" nel Cassetto Fiscale'
            ],
            sources: [
                {
                    title: 'Rimborsi',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/schede/rimborsi',
                    type: 'official',
                    usedFor: 'Modalità di rimborso',
                    lastCheckedAt: '2026-11-25'
                }
            ]
        },
        {
            id: 'canone-tv-esonero',
            slug: 'canone-tv-casi-di-esonero-domanda',
            title: 'Canone TV: casi di esonero',
            category: 'soldi',
            audience: ['cittadini', 'anziani'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Chi non deve pagare il canone RAI in bolletta: chi non ha la TV, gli over 75 con reddito basso e altri casi. Quando la dichiarazione va ripetuta e quando no.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-17',
            mainEntity: 'Agenzia delle Entrate',
            whenToDo: 'Se non hai la TV: ogni anno, dal 1° luglio dell\'anno prima al 31 gennaio per l\'intero anno, oppure dal 1° febbraio al 30 giugno per il solo secondo semestre. Se hai almeno 75 anni e un reddito basso: una volta sola e senza scadenza, finché restano i requisiti.',
            steps: [
                'Verifica se rientri nei casi: nessuna TV in casa; almeno 75 anni e reddito fino a 8.000 € l\'anno, coniuge compreso, senza conviventi con redditi propri (colf e badanti non contano); diplomatici e militari stranieri',
                'Scarica il modulo giusto dal sito dell\'Agenzia delle Entrate: quello per chi non ha la TV è diverso da quello per gli over 75',
                'Invia la dichiarazione: con raccomandata senza busta o con PEC e firma digitale. Chi non ha la TV può farlo anche online dall\'area riservata, con SPID, CIE o CNS; gli over 75 possono consegnarla in un ufficio dell\'Agenzia',
                'Indirizzi: la raccomandata, con la copia di un documento d\'identità, va ad Agenzia delle Entrate – Ufficio Torino 1 S.A.T. – Sportello abbonamenti TV – Casella Postale 22 – 10121 Torino; la PEC a cp22.canonetv@postacertificata.rai.it. Conserva la ricevuta con il protocollo: ti serve per contestare eventuali addebiti in bolletta'
            ],
            commonErrors: [
                'Non rinnovare ogni anno la dichiarazione di chi non ha la TV: se non la ripeti, il canone torna in bolletta',
                'Ripetere ogni anno la dichiarazione per gli over 75: non serve. Va inviata una comunicazione solo se perdi i requisiti, per esempio se il reddito supera il limite',
                'Pensare che basti non guardare i canali RAI (il canone è sulla detenzione dell\'apparecchio)',
                'Pagare siti o intermediari privati per inviare la dichiarazione: i canali dell\'Agenzia e la PEC sono gratuiti',
                'Dichiarare il falso: una dichiarazione di non detenzione non veritiera ha conseguenze penali (artt. 75 e 76 del D.P.R. 445/2000)'
            ],
            faqs: [
                {
                    q: "Devo ripetere la dichiarazione ogni anno?",
                    a: "Sì, se non hai la TV. No, se hai almeno 75 anni e un reddito basso: vale anche per gli anni successivi, finché restano i requisiti."
                },
                {
                    q: "«Canone TV: casi di esonero»: qual è l’errore più comune da evitare?",
                    a: "Non rinnovare ogni anno la dichiarazione di chi non ha la TV: se non la ripeti, il canone torna in bolletta."
                },
                {
                    q: "Compio 75 anni quest'anno: da quando sono esonerato?",
                    a: "Per l'intero anno se li compi entro il 31 gennaio. Per il secondo semestre se li compi dal 1° febbraio al 31 luglio."
                },
                {
                    q: "«Canone TV: casi di esonero»: qual è il primo passo?",
                    a: "Verifica se rientri nei casi: nessuna TV in casa; almeno 75 anni e reddito fino a 8.000 € l'anno, coniuge compreso, senza conviventi con redditi propri (colf e badanti non contano); diplomatici e militari stranieri."
                },
                {
                    q: 'PC, tablet e smartphone contano come TV?',
                    a: 'No, se non hanno un sintonizzatore TV (digitale terrestre o satellitare). Per l\'esonero nessun componente della tua famiglia anagrafica deve avere un apparecchio con sintonizzatore, in nessuna delle sue case.'
                }
            ],
            sources: [
                {
                    title: 'Canone TV',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/aree-tematiche/canone-tv',
                    type: 'official',
                    usedFor: 'Regole e moduli',
                    lastCheckedAt: '2026-12-17'
                },
                {
                    title: 'Canone TV: cittadini ultrasettantacinquenni',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/casi-particolari-di-esonero-tv/cittadini-ultrasettantacinquenni',
                    type: 'official',
                    usedFor: 'Requisiti e durata dell\'esonero per gli over 75',
                    lastCheckedAt: '2026-12-17'
                },
                {
                    title: 'Canone TV: domande frequenti',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/faq-canone-tv',
                    type: 'official',
                    usedFor: 'Termini per chi non ha la TV',
                    lastCheckedAt: '2026-12-17'
                },
                {
                    title: 'Dichiarazione sostitutiva canone TV e Quadro A',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/dichiarazione-sostitutiva-canone-tv',
                    type: 'official',
                    usedFor: 'Canali di invio, indirizzi e apparecchi che contano',
                    lastCheckedAt: '2026-11-08'
                }
            ]
        },
        {
            id: 'codice-fiscale-fiscale-focus',
            slug: 'codice-fiscale-tessera-sanitaria-servizi-fiscali',
            title: 'Codice fiscale e tessera sanitaria',
            category: 'soldi',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'L\'importanza del codice fiscale per le detrazioni e come usarlo correttamente per le spese mediche.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            steps: [
                'Presenta sempre la tessera sanitaria in farmacia o alle visite mediche',
                'Verifica che lo scontrino riporti il tuo codice fiscale corretto',
                'Controlla periodicamente sul sito "Sistema Tessera Sanitaria" se le spese sono state registrate'
            ],
            officialLinksV2: [
                {
                    sourceId: 'adeCfTs',
                    useWhen: 'Per informazioni su emissione e validità',
                    beforeOpening: ['Utile in caso di smarrimento']
                }
            ],
            sources: [
                {
                    title: 'Servizi online Tessera Sanitaria',
                    organization: 'Ministero dell\'Economia',
                    url: 'https://sistemats1.sanita.finanze.it/',
                    type: 'official',
                    usedFor: 'Controllo spese sanitarie',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'appuntamento-agenzia-entrate',
            slug: 'come-prenotare-appuntamento-agenzia-entrate',
            title: 'Come prenotare appuntamento Agenzia Entrate',
            category: 'soldi',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Evita le code: come fissare un appuntamento in ufficio o una videochiamata con un funzionario.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            steps: [
                'Vai sul sito ufficiale dell\'Agenzia delle Entrate',
                'Seleziona "Contatti e assistenza" > "Prenota appuntamento"',
                'Scegli l\'ufficio territoriale più vicino',
                'Scegli il servizio richiesto e l\'orario',
                'In alternativa, seleziona "Web Ticket" per lo stesso giorno o un appuntamento via videochiamata'
            ],
            officialLinksV2: [
                {
                    sourceId: 'adePrenotazione',
                    useWhen: 'Per prenotare direttamente online',
                    beforeOpening: ['Scegli bene il motivo dell\'appuntamento per non sbagliare ufficio']
                }
            ],
            sources: [
                {
                    title: 'Assistenza in ufficio',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/prenota-un-appuntamento',
                    type: 'official',
                    usedFor: 'Prenotazione',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'servizi-fiscali-spid-cie',
            slug: 'usare-spid-cie-per-servizi-fiscali',
            title: 'Come usare SPID/CIE per servizi fiscali',
            category: 'soldi',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'L\'accesso digitale è ormai l\'unico modo per gestire la propria posizione fiscale in autonomia.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            steps: [
                'Ottieni SPID o usa la tua CIE con l\'app CieID',
                'Vai sul sito dell\'Agenzia delle Entrate e clicca su "Area Riservata"',
                'Scegli il tuo metodo di accesso',
                'Una volta dentro, potrai firmare documenti, inviare dichiarazioni e pagare F24 direttamente dal tuo conto'
            ],
            officialLinksV2: [
                {
                    sourceId: 'adeHome',
                    label: 'Area Riservata AdE',
                    useWhen: 'Per entrare nel portale dei servizi',
                    beforeOpening: ['Tieni pronto lo smartphone per l\'OTP']
                }
            ],
            sources: [
                {
                    title: 'Accesso ai servizi online',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/web/guest/area-riservata',
                    type: 'official',
                    usedFor: 'Istruzioni accesso',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'ravvedimento-operoso-orientamento',
            slug: 'ravvedimento-operoso-orientamento-agenzia-entrate',
            title: 'Ravvedimento operoso: orientamento',
            category: 'soldi',
            audience: ['cittadini'],
            level: 'intermedia',
            estimatedMinutes: 10,
            mainEntity: 'Agenzia delle Entrate',
            summary: 'Se hai omesso o versato in ritardo un tributo Ade, il ravvedimento consente di sanare con sanzioni ridotte. Importi e codici si calcolano solo con le istruzioni Ade, non a mano da un blog.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-14',
            steps: [
                'Cerca sul sito Ade la scheda «ravvedimento operoso» e le istruzioni F24 dell’anno.',
                'Verifica che il tributo sia ancora ravvedibile (non già accertato nei modi che escludono il ravvedimento: leggi Ade).',
                'Versa con F24 (telematico se hai P.IVA) imposta, interessi e sanzione ridotta secondo le misure Ade.',
                'Conserva la ricevuta. Per IMU e tributi comunali il ravvedimento segue il Comune, non Ade.',
            ],
            commonErrors: ['Usare codici tributo sbagliati', 'Ravvedere un tributo comunale con le regole IRPEF'],
            dontDo: ['Non pagare «sanzioni» a privati che si offrono di ravvedere per te senza mandato'],
            checklist: ['Scheda Ade aperta', 'F24 inviato', 'Ricevuta salvata'],
            faqs: [
                { q: 'Quanto si risparmia?', a: 'Le percentuali dipendono dal ritardo e dalla norma vigente. Solo Ade le elenca. Busssola non pubblica una tabella non verificata per il 2026.' },
                { q: 'Serve un CAF?', a: 'Non è obbligatorio. Per F24 con molti codici un intermediario riduce gli errori.' },
            ],
            officialLinksV2: [
                { sourceId: 'adeHome', useWhen: 'Cerca ravvedimento operoso sul portale Ade', beforeOpening: [] },
                { sourceId: 'adeF24Versamenti', useWhen: 'Versamento F24', beforeOpening: ['SPID o CIE se usi F24 web'] },
            ],
            sources: [
                {
                    title: 'Agenzia delle Entrate — home (schede pagamenti)',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/',
                    type: 'official',
                    usedFor: 'Ravvedimento e versamenti',
                    lastCheckedAt: '2026-08-14',
                },
                {
                    title: 'F24 — come effettuare i versamenti',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/schede/pagamenti/f24/come-effettuare-versamenti-f24-imprese',
                    type: 'official',
                    usedFor: 'Canale di versamento',
                    lastCheckedAt: '2026-08-14',
                },
            ],
        },
        {
            id: 'secondo-acconto-imposte-f24',
            slug: 'secondo-acconto-imposte-f24-novembre',
            title: 'Secondo acconto imposte: scadenza 30 novembre e ravvedimento F24',
            category: 'soldi',
            audience: ['cittadini', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 15,
            mainEntity: 'Agenzia delle Entrate',
            summary: 'Regole e modalità di versamento per il secondo acconto IRPEF, cedolare secca e imposta sostitutiva, in unica soluzione entro il 30 novembre. Ravvedimento operoso se il termine è passato.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-13',
            synthesis: 'Il 30 novembre è la scadenza ordinaria per il secondo o unico acconto delle imposte sui redditi e della cedolare secca. Il versamento va fatto in unica soluzione: il rinvio a gennaio e le 5 rate hanno valso solo per il 2023 e il 2024.',
            whenToDo: 'Nel mese di novembre, prima del termine del 30 novembre. Se il termine è passato, subito con il ravvedimento operoso.',
            scenario: 'Devi saldare il secondo acconto d’imposta risultante dalla dichiarazione dei redditi 2026, oppure hai superato il 30 novembre e vuoi capire come regolarizzare il versamento.',
            steps: [
                'Verifica l’importo del secondo acconto sul Modello 730 o Modello Redditi 2026',
                'Scegli tra metodo storico (importo pieno da dichiarazione) o previsionale (se prevedi un calo di reddito nel 2026)',
                'Prepara il versamento in unica soluzione entro il 30 novembre: il rinvio a gennaio e la rateizzazione in 5 rate non sono previsti per il 2026. Le rate mensili valgono solo per saldo e primo acconto',
                'Compila il Modello F24, sezione Erario, con i codici tributo corretti (4034 per l’IRPEF, 1791 per l’imposta sostitutiva dei forfettari, 1841 per la cedolare secca) e anno di riferimento 2026',
                'Invia l’F24 in modalità telematica dall’area riservata dell’Agenzia delle Entrate o tramite home banking',
                'Se hai superato il 30 novembre o hai versato meno del dovuto (per esempio con un previsionale troppo basso), regolarizza con il ravvedimento operoso: versa la parte mancante con lo stesso codice tributo e lo stesso anno di riferimento, più la sanzione ridotta e gli interessi legali, con i codici indicati nelle istruzioni dell’Agenzia'
            ],
            doNow: [
                'Controlla il prospetto delle imposte dovute calcolato dal commercialista o dal software dichiarativo',
                'Verifica la disponibilità di fondi sul conto corrente bancario per l’addebito F24'
            ],
            dontDo: [
                'Non utilizzare bollettini o siti di terze parti: usa solo i canali ufficiali dell’Agenzia delle Entrate o la tua banca',
                'Non dimenticare che il mancato versamento comporta una sanzione ordinaria del 25%, riducibile con il ravvedimento operoso'
            ],
            whatToPrepare: [
                'Modello F24 compilato',
                'Credenziali SPID o CIE',
                'Codice IBAN del conto corrente'
            ],
            commonErrors: [
                'Sbagliare il codice tributo (es. confondere acconto con saldo)',
                'Tentare di pagare con modello cartaceo se si è titolari di partita IVA',
                'Sottostimare il reddito con il metodo previsionale: sulla parte di acconto non versata scattano sanzione e interessi, riducibili con il ravvedimento'
            ],
            askHelpWhen: [
                'Se prevedi un forte calo di fatturato e vuoi applicare il metodo previsionale senza rischiare sanzioni',
                'Se hai crediti d’imposta da compensare nel modello F24'
            ],
            whoCanHelp: [
                'Agenzia delle Entrate (assistenza telematica o su appuntamento)',
                'Commercialista o intermediario abilitato',
                'CAF di riferimento per i lavoratori dipendenti'
            ],
            officialLinks: [
                'https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposte-sui-redditi/cosa-imposte-sui-redditi'
            ],
            officialLinksV2: [
                { sourceId: 'adeSecondoAcconto2026', useWhen: 'Per consultare le regole sul secondo acconto', beforeOpening: [] },
                { sourceId: 'adeF24Versamenti', useWhen: 'Per le istruzioni di versamento F24', beforeOpening: [] }
            ],
            checklist: [
                'Ho verificato l’importo del secondo acconto',
                'Ho inviato il modello F24 telematico in unica soluzione entro il 30 novembre',
                'Ho salvato la quietanza telematica'
            ],
            faqs: [
                {
                    q: "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: in quali casi serve?",
                    a: "Nel mese di novembre, prima del termine perentorio del 30 novembre."
                },
                {
                    q: "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: qual è l’errore più comune da evitare?",
                    a: "Sbagliare il codice tributo (es. confondere acconto con saldo)."
                },
                {
                    q: "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: a chi posso chiedere aiuto?",
                    a: "Puoi rivolgerti a: agenzia delle Entrate (assistenza telematica o su appuntamento); commercialista o intermediario abilitato; CAF di riferimento per i lavoratori dipendenti. Chiedilo soprattutto se prevedi un forte calo di fatturato e vuoi applicare il metodo previsionale senza rischiare sanzioni."
                },
                {
                    q: "«Secondo acconto imposte: scadenza 30 novembre e rate F24»: cosa devo avere a portata di mano?",
                    a: "Modello F24 compilato; credenziali SPID o CIE; codice IBAN del conto corrente."
                },
                {
                    q: 'Quando l’acconto si paga tutto a novembre?',
                    a: 'Se l’acconto totale è inferiore a 257,52 euro: non si versa la prima rata e paghi tutto in un’unica soluzione entro il 30 novembre.'
                },
                {
                    q: 'Quanto costa il ravvedimento?',
                    a: 'Per le violazioni dal 1° settembre 2024 (D.Lgs. 87/2024) la sanzione ordinaria è il 25%, che scende al 12,5% se versi entro 90 giorni. Con il ravvedimento si riduce a: 0,0833% per ogni giorno di ritardo fino a 14 giorni; 1,25% entro 30 giorni; 1,39% entro 90 giorni; 3,125% oltre, fino al termine della dichiarazione. Si aggiungono gli interessi legali.'
                }
            ],
            sources: [
                {
                    title: 'Agenzia delle Entrate — Imposte sui redditi (Irpef, Ires): che cos’è',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposte-sui-redditi/cosa-imposte-sui-redditi',
                    type: 'official',
                    usedFor: 'Scadenza del 30 novembre e versamento in unica soluzione',
                    lastCheckedAt: '2026-12-13'
                },
                {
                    title: 'Agenzia delle Entrate — Ravvedimento operoso: come regolarizzare',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/it/schede/accertamenti/ravvedimento-operoso/come-regolarizzare-versimpo',
                    type: 'official',
                    usedFor: 'Sanzioni ridotte del ravvedimento',
                    lastCheckedAt: '2026-12-13'
                },
                {
                    title: 'Agenzia delle Entrate — Istruzioni e calendario scadenze acconto imposte sui redditi',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/come-si-paga-l-irpef',
                    type: 'official',
                    usedFor: 'Acconto in unica soluzione e codici tributo F24',
                    lastCheckedAt: '2026-11-29'
                }
            ]
        },
        {
            id: 'controlli-bancari-fisco-diritti',
            slug: 'controlli-fisco-conti-correnti-autorizzazione-diritti',
            title: 'Controlli sui conti correnti: regole su autorizzazione e tutele',
            category: 'soldi',
            audience: ['cittadini', 'lavoratori'],
            level: 'intermedia',
            estimatedMinutes: 12,
            mainEntity: 'Corte Suprema di Cassazione / Agenzia delle Entrate',
            summary: 'Per la Cassazione (ord. nn. 19956 e 19960/2026) i movimenti bancari acquisiti dal Fisco senza autorizzazione preventiva motivata sono inutilizzabili se eccepiti nel ricorso di primo grado.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-11-25',
            steps: [
                'Se ricevi un avviso di accertamento o un questionario basato su movimentazioni bancarie (art. 32 D.P.R. 600/1973), verifica se è allegata o indicata l’autorizzazione del Direttore Regionale AdE o Comandante Regionale GdF.',
                'Controlla data e motivazione: l’autorizzazione deve precedere la richiesta alla banca ed esplicitare i presupposti, i soggetti e i periodi d’imposta verificati. Un’autorizzazione tardiva o motivata con formule generiche vale come mancante.',
                'In assenza di allegazione, presenta istanza formale di accesso agli atti all’ufficio accertatore prima della scadenza dei termini di impugnazione.',
                'Prepara con il tuo difensore tributario la giustificazione documentale dei singoli versamenti/prelievi contestati.',
                'Ricorda che l’eventuale assenza o carenza di autorizzazione non è rilevabile d’ufficio: va eccepita espressamente già nel ricorso di primo grado in Corte di Giustizia Tributaria.',
            ],
            commonErrors: [
                'Omettere l’eccezione sull’autorizzazione nel ricorso introduttivo di primo grado sperando che il giudice la rilevi da solo',
                'Confondere un invito a comparire o questionario con un avviso di accertamento già esecutivo',
            ],
            dontDo: [
                'Non ignorare le richieste istruttorie dell’Agenzia delle Entrate lasciando decorrere i 60 giorni per il ricorso o l’adesione',
            ],
            checklist: [
                'Data e motivazione dell’autorizzazione alle indagini bancarie verificate',
                'Accesso agli atti richiesto se il documento manca',
                'Termini di impugnazione in Corte di Giustizia Tributaria annotati',
            ],
            faqs: [
                { q: 'I dati bancari raccolti senza autorizzazione vengono annullati automaticamente dal giudice?', a: 'No: secondo le ordinanze nn. 19956 e 19960/2026 della Corte di Cassazione, il vizio rende inutilizzabili i dati ma deve essere eccepito specificamente dal contribuente fin dal ricorso di primo grado.' },
            ],
            officialLinksV2: [
                { sourceId: 'corteCassazioneHome', useWhen: 'Per consultare la giurisprudenza della Corte Suprema di Cassazione', beforeOpening: [] },
                { sourceId: 'giustiziaTributariaPortale', useWhen: 'Per informazioni sul processo dinanzi alle Corti di Giustizia Tributaria', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'Corte Suprema di Cassazione — Portale della giurisprudenza',
                    organization: 'Corte Suprema di Cassazione',
                    url: 'https://www.cortedicassazione.it/',
                    type: 'official',
                    usedFor: 'Ordinanze nn. 19956 e 19960/2026 su indagini finanziarie',
                    lastCheckedAt: '2026-11-25'
                },
                {
                    title: 'Agenzia delle Entrate — Accertamenti e regolarizzazioni',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/cittadini/accertamenti-e-regolarizzazioni',
                    type: 'official',
                    usedFor: 'Diritti del contribuente e istituti deflattivi',
                    lastCheckedAt: '2026-11-25'
                }
            ]
        }
    ]
};
