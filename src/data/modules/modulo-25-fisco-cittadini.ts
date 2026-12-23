import { Module } from '@/types';

export const modulo_25_fisco_cittadini: Module = {
    id: 'modulo-25-fisco-cittadini',
    lastUpdated: '2026-12-21',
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
            title: '730 precompilato 2026: scadenze chiuse, cosa fare ora',
            category: 'soldi',
            audience: ['cittadini', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            mainEntity: 'Agenzia delle Entrate',
            summary: 'Il 730/2026 andava inviato entro il 30 settembre. Cosa puoi ancora fare: Redditi PF tardivo entro il 1° febbraio 2027, correzioni e ricevute.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            synthesis: 'Le scadenze 2026 del 730 sono passate: l’invio dal web si è chiuso il 30 settembre e il 730 integrativo tramite CAF il 26 ottobre. Se dovevi dichiarare e non l’hai fatto, puoi inviare il modello Redditi PF in ritardo entro il 1° febbraio 2027.',
            whenToDo: 'Adesso, se non risulta nessuna dichiarazione 2026 o se quella inviata va corretta.',
            whereToDo: 'Area riservata dell’Agenzia delle Entrate (SPID, CIE o CNS), oppure tramite CAF o professionista.',
            whatToPrepare: [
                'Certificazione Unica 2026 (redditi 2025)',
                'La ricevuta della dichiarazione già inviata, se c’è',
                'Spese e documenti da controllare (mediche, interessi del mutuo, istruzione, familiari a carico)',
            ],
            steps: [
                'Entra nell’area riservata dell’Agenzia delle Entrate e controlla se risulta una dichiarazione 2026 inviata: scarica ricevuta e modello 730-3.',
                'Se hai un sostituto d’imposta (datore di lavoro o INPS), rimborsi e trattenute del 730 passano da busta paga o pensione: confronta gli importi con il 730-3.',
                'Non hai presentato nulla e dovevi farlo? Il 730 non si può più inviare: usa il modello Redditi PF 2026, dall’applicazione web o con il software Redditi PF On line 2026, entro il 1° febbraio 2027.',
                'La dichiarazione inviata è sbagliata? Il 730 integrativo tramite CAF si presentava entro il 26 ottobre: ora si corregge con un modello Redditi integrativo, meglio con un CAF.',
                'Per le dichiarazioni del 2027 (redditi 2026) controlla il calendario sul sito dell’Agenzia: le date non sono ancora pubblicate.',
            ],
            commonErrors: [
                'Credere di poter ancora inviare il 730: dopo il 30 settembre resta il modello Redditi',
                'Aspettare oltre il 1° febbraio 2027: dopo 90 giorni la dichiarazione si considera omessa',
                'Usare link arrivati via SMS invece del sito istituzionale',
            ],
            checklist: [
                'Ho controllato se la mia dichiarazione 2026 risulta inviata',
                'Ho salvato ricevuta e modello 730-3 (o la ricevuta del modello Redditi)',
                'Se dovevo dichiarare e non l’ho fatto, invio il modello Redditi entro il 1° febbraio 2027',
            ],
            faqs: [
                { q: 'Posso ancora inviare il 730/2026?', a: 'No. L’invio si è chiuso il 30 settembre 2026 e il 730 integrativo tramite CAF il 26 ottobre. Se dovevi presentare la dichiarazione, usa il modello Redditi PF.' },
                { q: 'Che cos’è la dichiarazione tardiva?', a: 'È quella presentata entro 90 giorni dalla scadenza: per il modello Redditi PF 2026 entro il 1° febbraio 2027. È valida, ma c’è una sanzione, che si può ridurre con il ravvedimento.' },
                { q: 'Non ho pagato il secondo acconto del 30 novembre: cosa faccio?', a: 'Versalo con l’F24 e il ravvedimento operoso: la sanzione ridotta è l’1,25% entro il 30 dicembre 2026 e l’1,39% entro fine febbraio 2027, più gli interessi legali (1,6% l’anno nel 2026, 3,4% nel 2027).' },
            ],
            officialLinksV2: [
                { sourceId: 'adePrecompilata2026', useWhen: 'Per i dati presenti nella precompilata 2026', beforeOpening: ['SPID, CIE o CNS'] },
                { sourceId: 'ade730Calendario', useWhen: 'Per il calendario e l’invio tardivo', beforeOpening: [] },
                { sourceId: 'ade730Quando', useWhen: 'Per come e dove si presentava il 730', beforeOpening: [] },
            ],
            sources: [
                { title: 'Calendario precompilata 2026', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/info-assistenza-e-calendario2', type: 'official', usedFor: 'Scadenze 2026 e invio tardivo', lastCheckedAt: '2026-12-21' },
                { title: 'Quando e come presentare il 730 2026', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/quando-e-come-presentare-il-730-2026-cittadini', type: 'official', usedFor: 'Canali di presentazione e conguaglio del sostituto', lastCheckedAt: '2026-12-21' },
                { title: 'La dichiarazione precompilata 2026', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261', type: 'official', usedFor: 'Periodo di invio del modello Redditi', lastCheckedAt: '2026-12-21' },
                { title: 'Ravvedimento operoso: come regolarizzare', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/it/schede/accertamenti/ravvedimento-operoso/come-regolarizzare-versimpo', type: 'official', usedFor: 'Dichiarazione tardiva e sanzioni ridotte', lastCheckedAt: '2026-12-21' },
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
            lastReviewedAt: '2026-12-23',
            mainEntity: 'Agenzia delle Entrate',
            steps: [
                'Se hai un datore di lavoro, il rimborso arriva direttamente in busta paga (solitamente a luglio)',
                'Se non hai un sostituto d\'imposta, l\'Agenzia ti pagherà direttamente',
                'Comunica il tuo IBAN sul sito dell’Agenzia per accelerare i tempi ed evitare gli assegni: il conto deve essere intestato a te',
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
                },
                {
                    title: 'Rimborsi: domande frequenti',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/faq-richrimb-generico',
                    type: 'official',
                    usedFor: 'Assegno, IBAN ed eredi',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Rimborsi: che cosa fare se il pagamento non riesce',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/schede/rimborsi/richiesta-rimborso/cosa-fare',
                    type: 'official',
                    usedFor: 'Secondo pagamento e cartelle',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Pagare attraverso una compensazione',
                    organization: 'Agenzia delle Entrate-Riscossione',
                    url: 'https://www.agenziaentrateriscossione.gov.it/it/i-servizi-di-ader-a-portata-di-click/parte-seconda-quali-sono-i-servizi-di-ader/pagare-attraverso-una-compensazione/',
                    type: 'official',
                    usedFor: 'Proposta di compensazione, 60 giorni e pignoramento',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Non ho dato l’IBAN: come mi arriva il rimborso?',
                    a: 'Con un assegno di Poste Italiane, spedito per raccomandata. Hai 60 giorni dalla data di emissione per incassarlo in un ufficio postale o versarlo su un conto a tuo nome.',
                },
                {
                    q: 'L’assegno del rimborso è scaduto: ho perso i soldi?',
                    a: 'No, l’Agenzia prova da sola a pagarti una seconda volta. Se non incassi neanche quella, devi presentare una domanda al tuo ufficio.',
                },
                {
                    q: 'Mio padre è morto: il suo rimborso arriva agli eredi?',
                    a: 'Sì. Se avete presentato la dichiarazione di successione e non c’è un testamento, ognuno riceve da solo la sua quota. Negli altri casi l’ufficio chiede i documenti che provano che siete eredi.',
                },
                {
                    q: 'Ho cartelle non pagate: il rimborso arriva lo stesso?',
                    a: 'Non subito, se in tutto superano 1.500 euro: prima l’Agenzia delle Entrate-Riscossione ti propone di usare il rimborso per pagarle. Se rifiuti o non rispondi entro 60 giorni può pignorare il rimborso, con altre spese a tuo carico.',
                },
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
                    q: "Compio 75 anni quest'anno: da quando sono esonerato?",
                    a: "Per l'intero anno se li compi entro il 31 gennaio. Per il secondo semestre se li compi dal 1° febbraio al 31 luglio."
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
            title: 'Come prenotare un appuntamento all’Agenzia delle Entrate',
            category: 'soldi',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            mainEntity: 'Agenzia delle Entrate',
            summary: 'Si prenota gratis online, al 800.90.96.96 o dall’App AgenziaEntrate: scegli ufficio, giorno e sportello, video o telefono. Serve il codice fiscale.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            synthesis: 'Per parlare con un funzionario serve un appuntamento: lo prenoti online, al telefono o dall’App AgenziaEntrate. Puoi scegliere sportello, videochiamata o telefonata, fino a tre appuntamenti al giorno. Senza appuntamento si entra solo in caso di urgenza.',
            whenToDo: 'Quando il servizio online non basta: dichiarazioni, rimborsi, avvisi, successioni, registrazione di atti, duplicati, consegna di documenti.',
            whereToDo: 'Sito dell’Agenzia, App AgenziaEntrate o telefono: 800.90.96.96 da rete fissa, 06.97617689 da cellulare, 0039 06.45470468 dall’estero.',
            timeToComplete: 'Prenotazione disponibile 24 ore al giorno online e con il risponditore automatico.',
            estimatedCosts: 'La prenotazione è gratuita. Da cellulare o dall’estero paghi la chiamata secondo il tuo operatore.',
            whatToPrepare: [
                'Il tuo codice fiscale (lo chiede anche il sistema telefonico)',
                'Un indirizzo email per ricevere la conferma',
                'Se prenoti per un’altra persona: il suo codice fiscale, la delega firmata e la copia del suo documento',
                'I documenti della pratica e il tuo documento di identità per il giorno dell’appuntamento',
            ],
            steps: [
                'Apri la pagina «Prenota un appuntamento» sul sito dell’Agenzia delle Entrate e scegli l’argomento: codice fiscale, partite IVA e documenti; dichiarazioni, comunicazioni e rimborsi; atti, locazioni e successioni; agevolazioni per la disabilità; catasto e ipoteche.',
                'Scegli «Appuntamento per i prossimi giorni» (per lo stesso giorno c’è il webticket) e indica se prenoti per te o per conto di un’altra persona.',
                'Seleziona il servizio, l’ufficio, il giorno e l’orario, e la modalità: in presenza, videochiamata o telefonata.',
                'Inserisci i recapiti, controlla il riepilogo e conferma: conserva il numero di prenotazione che trovi nell’email.',
                'In alternativa chiama l’800.90.96.96 e premi il tasto 3 per prenotare o disdire: tieni a portata di mano il codice fiscale.',
                'Il giorno fissato porta i documenti (e la delega). Con l’App puoi fare il check-in quando sei arrivato in ufficio.',
            ],
            commonErrors: [
                'Scegliere l’argomento sbagliato e prenotare un servizio che non tratta il tuo caso',
                'Presentarsi senza appuntamento: è possibile solo in caso di urgenza',
                'Andare allo sportello per un familiare senza delega e copia del suo documento',
                'Cercare qui l’assistenza sulle cartelle: rateizzazioni e pagamenti si trattano agli sportelli di Agenzia delle entrate-Riscossione',
            ],
            dontDo: [
                'Non pagare siti o intermediari che chiedono soldi per “prenotare”: prenotare è gratis',
                'Non tenere appuntamenti di riserva: disdici quello che non ti serve',
            ],
            checklist: [
                'Ho scelto argomento, ufficio e modalità',
                'Ho salvato la conferma con il numero di prenotazione',
                'Ho preparato documenti e, se serve, la delega',
                'Se non posso andare, ho disdetto',
            ],
            faqs: [
                { q: 'Posso andare all’Agenzia delle Entrate senza appuntamento?', a: 'Solo in caso di urgenza. Per lo stesso giorno puoi prendere un webticket, un biglietto elimina code prenotabile dalle 6 fino a esaurimento, valido per alcuni servizi.' },
                { q: 'Come si disdice un appuntamento?', a: 'Online dalla pagina di disdetta, con il numero del ticket e il codice fiscale di chi ha prenotato, oppure all’800.90.96.96 comunicando codice fiscale e numero di prenotazione.' },
                { q: 'Quanti appuntamenti posso prenotare?', a: 'Fino a tre nello stesso giorno. Gli intermediari con un protocollo con l’Agenzia fino a quattro.' },
                { q: 'Posso prenotare per un genitore o un familiare?', a: 'Sì, inserendo entrambi i codici fiscali. Allo sportello porta la delega firmata con la copia del documento di chi ti delega.' },
                { q: 'Posso fare la videochiamata invece di andare allo sportello?', a: 'Sì: quando prenoti puoi scegliere videochiamata o telefonata da parte dell’ufficio.' },
                { q: 'E per le cartelle di pagamento?', a: 'Si prenota allo sportello di Agenzia delle entrate-Riscossione, per il giorno stesso o per i 9 giorni lavorativi successivi, oppure in videochiamata con SPID o CIE.' },
                { q: 'A che ora risponde un operatore?', a: 'Dal lunedì al venerdì dalle 9 alle 17, escluse le festività nazionali. Fuori orario funziona il risponditore automatico.' },
            ],
            officialLinksV2: [
                { sourceId: 'adePrenotazione', useWhen: 'Per prenotare direttamente online', beforeOpening: ['Scegli bene l’argomento per non sbagliare servizio'] },
            ],
            sources: [
                { title: 'Prenota un appuntamento', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/prenota-un-appuntamento', type: 'official', usedFor: 'Argomenti, modalità, webticket e limiti', lastCheckedAt: '2026-12-21' },
                { title: 'Assistenza fiscale: numeri, orari e App', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/contatta/assistenza-fiscale', type: 'official', usedFor: 'Telefono, tasto 3, disdetta e App', lastCheckedAt: '2026-12-21' },
                { title: 'Come accedere ai servizi di sportello', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/-/come-accedere-ai-servizi-di-sportello-ut', type: 'official', usedFor: 'Email di conferma e accesso senza appuntamento solo se urgente', lastCheckedAt: '2026-12-21' },
                { title: 'Disdetta appuntamento', organization: 'Agenzia delle Entrate', url: 'https://prenotazioneweb.agenziaentrate.gov.it/PrenotazioneWeb/disdiciAppuntamento.action?languageId=it', type: 'official', usedFor: 'Dati necessari per disdire', lastCheckedAt: '2026-12-21' },
                { title: 'Lo sportello territoriale', organization: 'Agenzia delle entrate-Riscossione', url: 'https://www.agenziaentrate.gov.it/portale/lo-sportello-territoriale', type: 'official', usedFor: 'Appuntamento per le cartelle', lastCheckedAt: '2026-12-21' },
            ],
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
            lastReviewedAt: '2026-12-23',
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
                },
                {
                    title: 'Se usare il pc è complicato',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/se-usare-il-pc-%C3%A8-complicato',
                    type: 'official',
                    usedFor: 'Persona di fiducia e delega a CAF e commercialisti',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Accedere all’area riservata',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://assistenza.agenziaentrate.gov.it/portale/accedere-all-area-riservata',
                    type: 'official',
                    usedFor: 'Chi può ancora usare Fisconline',
                    lastCheckedAt: '2026-12-23',
                }
            ],
            faqs: [
                {
                    q: 'Posso entrare nell’area riservata al posto di mio padre?',
                    a: 'Sì, se ti nomina persona di fiducia. Può farlo dalla sua area riservata, oppure con un modulo da mandare per PEC, portare in un ufficio o presentare in videochiamata. Poi entri con il tuo SPID o la tua CIE e scegli «Cambia utenza».',
                },
                {
                    q: 'Quanto dura la nomina della persona di fiducia?',
                    a: 'Fino alla data che lui indica, al massimo il 31 dicembre del secondo anno dopo l’attivazione. Se non indica nulla, scade il 31 dicembre dello stesso anno. Ognuno può avere una sola persona di fiducia.',
                },
                {
                    q: 'Posso ancora usare le credenziali Fisconline?',
                    a: 'No, se sei un cittadino senza partita IVA: dal 2021 servono SPID, CIE o CNS. Restano per chi ha una partita IVA, per chi è autorizzato a operare per altri e per i contribuenti stranieri.',
                },
                {
                    q: 'Il CAF o il commercialista può vedere i miei dati fiscali?',
                    a: 'Solo se gli dai una delega. Puoi darla al massimo a due intermediari: scade il 31 dicembre del quarto anno successivo e puoi toglierla quando vuoi, da «Il tuo profilo» nell’area riservata.',
                },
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
            title: 'Secondo acconto 2026 scaduto il 30 novembre: come rimediare',
            category: 'soldi',
            audience: ['cittadini', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            mainEntity: 'Agenzia delle Entrate',
            summary: 'Il secondo acconto scadeva il 30 novembre. Se non l’hai pagato, rimedi con F24 e ravvedimento: sanzione 1,25% fino al 30 dicembre 2026.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            synthesis: 'La scadenza del 30 novembre è passata e il secondo acconto andava versato in unica soluzione. Se non hai pagato, o hai pagato meno, versa la differenza con la sanzione ridotta del ravvedimento e gli interessi legali (1,6% nel 2026, 3,4% dal 2027).',
            whenToDo: 'Subito: più aspetti, più cresce la sanzione ridotta.',
            scenario: 'Dovevi versare il secondo acconto d’imposta della dichiarazione 2026 entro il 30 novembre e non l’hai fatto, oppure hai versato meno del dovuto.',
            steps: [
                'Controlla se l’acconto è già stato trattenuto: con un sostituto d’imposta, la trattenuta di novembre è in busta paga o nella pensione.',
                'Verifica l’importo dovuto sul 730 o sul modello Redditi 2026 e quanto hai effettivamente versato: il ravvedimento si applica sulla parte mancante.',
                'Compila il modello F24, sezione Erario, con lo stesso codice tributo (4034 per l’IRPEF, 1791 per l’imposta sostitutiva dei forfettari, 1841 per la cedolare secca) e anno di riferimento 2026.',
                'Aggiungi sanzione ridotta e interessi legali, con i codici indicati nelle istruzioni dell’Agenzia: 1,25% se paghi entro il 30 dicembre 2026, 1,39% entro 90 giorni (fine febbraio 2027), poi 3,125% fino alla scadenza della dichiarazione del 2027.',
                'Invia l’F24 in via telematica (area riservata dell’Agenzia delle Entrate o home banking) e conserva la quietanza.',
            ],
            doNow: [
                'Guarda il cedolino di novembre o il prospetto del commercialista per capire se l’acconto è già stato pagato',
                'Se manca, paga entro il 30 dicembre per restare nella fascia dell’1,25%',
            ],
            dontDo: [
                'Non usare bollettini o siti di terze parti: usa solo i canali ufficiali dell’Agenzia delle Entrate o la tua banca',
                'Non aspettare: senza ravvedimento la sanzione ordinaria è del 25%, ridotta al 12,5% per i versamenti entro 90 giorni',
            ],
            whatToPrepare: [
                'Il 730 o il modello Redditi 2026 con l’importo dell’acconto',
                'Credenziali SPID o CIE per l’area riservata o l’home banking',
                'IBAN del conto per l’addebito',
            ],
            commonErrors: [
                'Pagare di nuovo un acconto già trattenuto dal datore di lavoro o dall’INPS',
                'Sbagliare il codice tributo (per esempio confondere acconto e saldo)',
                'Versare l’imposta senza sanzione e interessi: il ravvedimento resta incompleto',
                'Tentare di pagare con il modello cartaceo se hai la partita IVA',
            ],
            askHelpWhen: [
                'Se non sai quanto manca, per esempio dopo un calcolo con il metodo previsionale',
                'Se hai crediti d’imposta da compensare nel modello F24',
            ],
            whoCanHelp: [
                'Agenzia delle Entrate (assistenza telematica o su appuntamento)',
                'Commercialista o intermediario abilitato',
                'CAF di riferimento per i lavoratori dipendenti',
            ],
            officialLinks: [
                'https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposte-sui-redditi/cosa-imposte-sui-redditi',
            ],
            officialLinksV2: [
                { sourceId: 'adeSecondoAcconto2026', useWhen: 'Per le regole sul secondo acconto', beforeOpening: [] },
                { sourceId: 'adeF24Versamenti', useWhen: 'Per le istruzioni di versamento F24', beforeOpening: [] },
            ],
            checklist: [
                'Ho controllato se l’acconto è già stato trattenuto',
                'Ho pagato con F24 la parte mancante, la sanzione ridotta e gli interessi',
                'Ho salvato la quietanza telematica',
            ],
            faqs: [
                { q: 'Non ho pagato il secondo acconto entro il 30 novembre: cosa succede?', a: 'Puoi rimediare con il ravvedimento operoso. Se non lo fai, la sanzione ordinaria è del 25% (12,5% per i versamenti entro 90 giorni), più gli interessi.' },
                { q: 'Quanto costa il ravvedimento?', a: 'Sanzione ridotta dell’1,25% entro 30 giorni (30 dicembre 2026), dell’1,39% entro 90 giorni (fine febbraio 2027), del 3,125% oltre, fino alla scadenza della dichiarazione del 2027. Si aggiungono gli interessi legali: 1,6% annuo fino al 31 dicembre 2026, 3,4% dal 1° gennaio 2027.' },
                { q: 'Si poteva rateizzare il secondo acconto?', a: 'No: l’acconto di novembre andava pagato in unica soluzione. Le rate mensili valevano solo per il saldo e il primo acconto.' },
                { q: 'Quando l’acconto si pagava tutto a novembre?', a: 'Quando l’acconto totale era inferiore a 257,52 euro: nessuna prima rata, un unico versamento entro il 30 novembre.' },
            ],
            sources: [
                { title: 'Imposte sui redditi (Irpef, Ires): che cos’è', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/schede/pagamenti/imposte-sui-redditi/cosa-imposte-sui-redditi', type: 'official', usedFor: 'Scadenza del 30 novembre, soglia di 257,52 euro e unica soluzione', lastCheckedAt: '2026-12-21' },
                { title: 'Ravvedimento operoso: come regolarizzare', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/it/schede/accertamenti/ravvedimento-operoso/come-regolarizzare-versimpo', type: 'official', usedFor: 'Sanzioni ridotte e interessi legali', lastCheckedAt: '2026-12-21' },
                { title: 'Come si paga l’Irpef', organization: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/come-si-paga-l-irpef', type: 'official', usedFor: 'Acconti e codici di versamento', lastCheckedAt: '2026-12-21' },
            ],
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
