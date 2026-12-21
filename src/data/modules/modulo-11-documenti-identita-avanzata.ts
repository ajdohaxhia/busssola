import { Module } from '@/types';

export const modulo_11_documenti_identita_avanzata: Module = {
    id: 'modulo-11-documenti-identita-avanzata',
    lastUpdated: '2026-12-21',
    title: 'Documenti e Identità Avanzata',
    description: 'Procedure digitali per passaporto, residenza, certificati e strumenti di firma elettronica.',
    category: 'documenti',
    difficulty: 'intermedia',
    icon: 'FileText',
    themeColor: 'accent-blue',
    lessons: [
        {
            id: 'passaporto-richiesta',
            slug: 'richiesta-rinnovo-passaporto',
            title: 'Passaporto: richiesta e rinnovo',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 20,
            summary: 'Come ottenere o rinnovare il passaporto elettronico tramite l\'agenda online della Polizia di Stato.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'Polizia di Stato',
            synthesis: 'Prenotazione online dell\'appuntamento e preparazione documenti cartacei per la questura.',
            whenToDo: 'Quando devi recarti fuori dall\'Unione Europea o il tuo passaporto è scaduto/in scadenza.',
            scenario: 'Hai in programma un viaggio extra-UE e ti serve il passaporto, oppure il tuo scade tra meno di 6 mesi.',
            steps: [
                'Accedi all\'Agenda Passaporto con SPID o CIE',
                'Prenota un appuntamento presso la Questura o il Commissariato',
                'Paga 42,70€ con pagoPA',
                'Acquista la marca da bollo da 73,50€'
            ],
            doNow: [
                'Accedi all\'Agenda Passaporto con SPID o CIE',
                'Prenota un appuntamento presso la Questura o il Commissariato'
            ],
            dontDo: [
                'Non presentarti senza prenotazione',
                'Non usare foto non conformi agli standard ICAO',
                'Non dimenticare il vecchio passaporto se si tratta di rinnovo',
                'Non presentarti all\'appuntamento per il passaporto di un figlio minorenne senza il minore e senza gli assensi dei genitori previsti dalla legge'
            ],
            whatToPrepare: [
                'Modulo stampato della richiesta',
                'Documento di identità valido e fotocopia',
                '2 foto tessera identiche e recenti',
                'Ricevuta del pagamento pagoPA di 42,70€',
                'Contributo amministrativo (marca da bollo)',
                'Ricevuta di prenotazione'
            ],
            commonErrors: [
                'Sottovalutare i tempi di attesa per l\'appuntamento',
                'Portare una sola foto tessera',
                'Pagare con il vecchio bollettino da 42,50€ invece che con pagoPA'
            ],
            askHelpWhen: [
                'Se hai urgenza documentata (salute, lavoro, studio)',
                'Se il sistema di prenotazione non mostra date disponibili'
            ],
            whoCanHelp: ['Ufficio Passaporti della Questura', 'Commissariato di Pubblica Sicurezza'],
            officialLinks: ['https://passaportonline.poliziadistato.it/'],
            checklist: [
                'Prenotazione effettuata online',
                'Pagamento pagoPA di 42,70€ effettuato',
                'Marca da bollo acquistata',
                'Foto tessera conformi',
                'Modulo di richiesta compilato',
                'Documento identità originale e copia'
            ],
            sources: [
                {
                    title: 'Passaporto Elettronico',
                    organization: 'Polizia di Stato',
                    url: 'https://passaportonline.poliziadistato.it/',
                    type: 'official',
                    usedFor: 'Procedura ufficiale, documenti necessari e prenotazione appuntamenti',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Passaporto',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/passaporto',
                    type: 'official',
                    usedFor: 'Procedura e requisiti',
                    lastCheckedAt: '2026-10-16'
                }
            ]
        },
        {
            id: 'certificati-anagrafici-online',
            slug: 'certificati-anagrafici-online-gratuiti',
            title: 'Certificati anagrafici online',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come scaricare certificati anagrafici (nascita, residenza, stato di famiglia) gratuitamente e con valore legale.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'Ministero dell\'Interno',
            synthesis: 'Download immediato di certificati digitali dal portale ANPR con esenzione dal bollo per alcuni usi.',
            whenToDo: 'Quando una banca, un datore di lavoro o un ufficio pubblico ti chiede un certificato ufficiale.',
            scenario: 'Ti serve urgentemente uno stato di famiglia o un certificato di residenza e non vuoi andare in Comune.',
            steps: [
                'Accedi ad ANPR con SPID, CIE o CNS',
                'Scegli "Richiedi un certificato" e indica se è per te o per un componente della tua famiglia',
                'Seleziona il tipo di certificato e l\'uso (motivo della richiesta)',
                'Scarica il PDF con il QR code di verifica'
            ],
            doNow: [
                'Accedi ad ANPR con SPID/CIE',
                'Seleziona il certificato desiderato'
            ],
            dontDo: [
                'Non pagare siti privati che offrono certificati (sono gratuiti su ANPR)',
                'Non stampare il certificato se è richiesto in formato digitale originale'
            ],
            whatToPrepare: [
                'Credenziali di accesso digitali (SPID o CIE)',
                'Conoscenza dell\'uso del certificato (es. mutuo, sport, successione)'
            ],
            commonErrors: [
                'Sbagliare il motivo dell\'esenzione dal bollo',
                'Cercare certificati di persone non appartenenti al proprio nucleo familiare (limitazioni presenti)'
            ],
            askHelpWhen: [
                'Se i dati nel certificato risultano errati',
                'Se il certificato richiesto non è tra quelli disponibili online (alcuni certificati storici si chiedono ancora allo sportello)'
            ],
            whoCanHelp: ['Ufficio Anagrafe', 'Assistenza portale ANPR'],
            officialLinks: ['https://www.anagrafenazionale.interno.gov.it/'],
            checklist: [
                'Accesso al portale ANPR eseguito',
                'Tipo di certificato selezionato',
                'Motivo esenzione/bollo indicato',
                'Anteprima verificata',
                'File PDF salvato'
            ],
            sources: [
                {
                    title: 'Servizi al Cittadino ANPR',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.anagrafenazionale.interno.gov.it/area-cittadino/',
                    type: 'official',
                    usedFor: 'Emissione certificati',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Decreto Semplificazioni',
                    organization: 'Gazzetta Ufficiale',
                    url: 'https://www.gazzettaufficiale.it/',
                    type: 'official',
                    usedFor: 'Riferimento normativo digitalizzazione',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'codice-fiscale-richiesta',
            slug: 'richiesta-duplicato-codice-fiscale',
            title: 'Duplicato codice fiscale e tessera sanitaria: come fare',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            estimatedCosts: 'Gratis: la tessera sanitaria è gratuita e il certificato di attribuzione non prevede tributi',
            summary: 'Tessera smarrita? Chiedi gratis la riemissione dall\'area riservata dell\'Agenzia delle Entrate. Intanto puoi stamparne una copia.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'Agenzia delle Entrate',
            synthesis: 'Il codice fiscale è sulla tessera sanitaria: se la perdi chiedi la “riemissione della tessera sanitaria” (con SPID, CIE o CNS, oppure via PEC, in ufficio o alla ASL). Chi non è iscritto al Servizio sanitario riceve il solo tesserino del codice fiscale. Il certificato di attribuzione è un documento diverso.',
            whenToDo: 'Tessera persa, rubata, rovinata o mai arrivata, oppure se un ufficio ti chiede il certificato di attribuzione.',
            whereToDo: 'Area riservata dell\'Agenzia delle Entrate o portale Sistema TS; in alternativa PEC, ufficio dell\'Agenzia su appuntamento o ASL.',
            timeToComplete: 'Pochi minuti per la richiesta online; la nuova tessera arriva per posta.',
            scenario: 'Hai perso la tessera sanitaria, che contiene il codice fiscale, e ti serve subito il codice.',
            whatToPrepare: [
                'SPID, CIE o CNS, se li hai',
                'Il motivo: furto o smarrimento, sostituzione tecnica o mancato recapito',
                'Indirizzo aggiornato in Anagrafe tributaria: la tessera arriva lì',
                'Senza credenziali: modello AA4/8 compilato e firmato, con copia di un documento',
                'In caso di furto o smarrimento: la denuncia alle autorità'
            ],
            steps: [
                'Ti serve subito il codice? Nell\'area riservata dell\'Agenzia delle Entrate visualizza e stampa la copia della tessera sanitaria in corso di validità (tra i Servizi cerca “tessera”), oppure usa il portale Sistema TS. La stampa vale per le prestazioni del Servizio sanitario.',
                'In caso di furto o smarrimento presenta denuncia alle autorità.',
                'Chiedi la nuova tessera con il servizio “Riemissione della Tessera Sanitaria”: scegli il motivo e controlla l\'indirizzo. Online è ammessa una sola richiesta per persona in ogni anno solare.',
                'Senza SPID, CIE o CNS: invia via PEC a un ufficio dell\'Agenzia il modello AA4/8 con la copia di un documento (se lo firmi digitalmente la copia non serve), consegnalo su appuntamento o rivolgiti alla tua ASL.',
                'Se un ufficio vuole il certificato di attribuzione, chiedilo dall\'area riservata con “Richiesta certificati” (copia digitale e copia conforme), oppure con il modello AA4/8 via PEC o allo sportello.'
            ],
            doNow: [
                'Stampa la copia della tessera dall\'area riservata',
                'Chiedi la riemissione della tessera sanitaria'
            ],
            dontDo: [
                'Non chiedere un nuovo codice fiscale se ne hai già uno: resta il tuo',
                'Non usare come ufficiale un codice calcolato da siti privati: vale solo quello attribuito dall\'Agenzia delle Entrate',
                'Non pagare siti o intermediari per una tessera che è gratuita'
            ],
            commonErrors: [
                'Confondere tessera sanitaria, tesserino del codice fiscale e certificato di attribuzione',
                'Chiedere il duplicato con un indirizzo vecchio: la tessera va a quello in Anagrafe tributaria',
                'Con la tessera con microchip (TS-CNS): dimenticare che il duplicato disattiva la tessera precedente'
            ],
            ifYouHaveProblems: [
                'La tessera non arriva: rivolgiti alla ASL o a un ufficio dell\'Agenzia delle Entrate su appuntamento per verificare e chiedere il duplicato',
                'Dati sbagliati sulla tessera: se sei residente rivolgiti al Comune (o usa “Rettifica dati” su ANPR), altrimenti a un ufficio dell\'Agenzia',
                'Devi partire e la nuova tessera non c\'è: chiedi alla ASL il certificato sostitutivo della TEAM'
            ],
            askHelpWhen: [
                'Il servizio online non riconosce i tuoi dati',
                'Il tuo codice risulta uguale a quello di un\'altra persona (omocodia)'
            ],
            whoCanHelp: [
                'Uffici territoriali dell\'Agenzia delle Entrate, su appuntamento',
                'La tua ASL'
            ],
            officialLinks: ['https://www.agenziaentrate.gov.it/portale/codice-fiscale-tessera-sanitaria-partita-iva'],
            officialLinksV2: [
                {
                    sourceId: 'adeCfTs',
                    useWhen: 'Riemissione della tessera, copia da stampare e modello AA4/8',
                    beforeOpening: ['SPID, CIE o CNS per l\'area riservata']
                },
                {
                    sourceId: 'adeDuplicatoTsCf',
                    useWhen: 'Duplicato del solo tesserino del codice fiscale, se non hai la tessera sanitaria',
                    beforeOpening: ['Codice fiscale', 'Dati dell\'ultima dichiarazione dei redditi']
                }
            ],
            checklist: [
                'Copia della tessera stampata, se ti serve subito',
                'Denuncia fatta in caso di furto o smarrimento',
                'Indirizzo in Anagrafe tributaria controllato',
                'Richiesta di riemissione inviata (online, PEC, ufficio o ASL)',
                'Certificato di attribuzione chiesto solo se serve'
            ],
            faqs: [
                {
                    q: 'Il duplicato della tessera sanitaria si paga?',
                    a: 'No: la tessera sanitaria è gratuita. Anche per il certificato di attribuzione del codice fiscale non si pagano tributi speciali.'
                },
                {
                    q: 'Come stampo il codice fiscale se ho perso la tessera?',
                    a: 'Dall\'area riservata dell\'Agenzia delle Entrate o dal portale Sistema TS puoi visualizzare e stampare la copia della tessera sanitaria in corso di validità.'
                },
                {
                    q: 'Posso chiedere il duplicato senza SPID?',
                    a: 'Sì: con il modello AA4/8 via PEC o in un ufficio dell\'Agenzia, oppure alla ASL. Se non hai la tessera sanitaria, il solo tesserino si chiede anche online senza registrazione, con i dati dell\'ultima dichiarazione.'
                },
                {
                    q: 'Tessera scaduta: il codice fiscale vale ancora?',
                    a: 'Sì: la tessera, anche scaduta, certifica il codice fiscale. Le prestazioni sanitarie restano garantite con la ricetta.'
                },
                {
                    q: 'Come chiedo il duplicato per mio figlio minorenne?',
                    a: 'Dall\'area riservata dell\'Agenzia, dopo esserti abilitato a operare per conto del minore, oppure con il modello AA4/8 via PEC.'
                }
            ],
            relatedLessons: ['tessera-sanitaria-europea', 'codice-fiscale-stranieri'],
            sources: [
                {
                    title: 'Codice fiscale, tessera sanitaria, partita IVA',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/codice-fiscale-tessera-sanitaria-partita-iva',
                    type: 'official',
                    usedFor: 'Riemissione, copia da stampare e modello AA4/8',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Certificato di attribuzione del codice fiscale: come ottenerlo',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/certificato-di-attribuzione-del-codice-fiscale/come-ottenere-il-certificato',
                    type: 'official',
                    usedFor: 'Certificato online, via PEC o allo sportello',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Richiedere una nuova tessera',
                    organization: 'Sistema Tessera Sanitaria',
                    url: 'https://sistemats1.sanita.finanze.it/portale/it/richiedere-il-duplicato-cittadini-ts',
                    type: 'official',
                    usedFor: 'Una richiesta online per anno solare',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Guida alla tessera sanitaria',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/3200356/Guida_Tessera_Sanitaria_23.pdf/8911b52f-457d-1625-8e1b-54bbf3e6b8ea',
                    type: 'official',
                    usedFor: 'Denuncia, dati errati, tessera scaduta',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'tessera-sanitaria-europea',
            slug: 'tessera-sanitaria-europea-team',
            title: 'Tessera sanitaria europea (TEAM): come usarla all\'estero',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            estimatedCosts: 'La tessera è gratuita; all\'estero puoi dover pagare ticket non rimborsabili',
            summary: 'La TEAM è sul retro della tessera sanitaria, gratis: dà diritto alle cure necessarie in UE, Svizzera, Norvegia, Islanda, Liechtenstein e Regno Unito.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'ASL e Sistema Tessera Sanitaria',
            synthesis: 'Con la TEAM ricevi dal servizio pubblico le cure che non possono aspettare il rientro, alle stesse condizioni dei residenti. Non è un\'assicurazione di viaggio: non copre cliniche private, rimpatrio o cure programmate, e in alcuni Paesi paghi un ticket o anticipi la spesa.',
            whenToDo: 'Prima di un soggiorno temporaneo (vacanza, studio, lavoro) in Europa.',
            whereToDo: 'La tessera arriva a casa; il certificato sostitutivo si chiede alla ASL.',
            timeToComplete: 'Pochi minuti per controllare la scadenza.',
            scenario: 'Stai per partire per le vacanze in Spagna e vuoi essere sicuro di poterti curare, se serve.',
            whatToPrepare: [
                'Tessera sanitaria fisica non scaduta (la TEAM è sul retro)',
                'Documento di identità',
                'Assicurazione di viaggio, se ne hai una, con il numero di emergenza'
            ],
            steps: [
                'Gira la tessera sanitaria: il retro è la TEAM. Controlla che la scadenza copra tutte le date del viaggio.',
                'Se è scaduta, persa o non ancora arrivata, chiedi alla tua ASL il certificato sostitutivo provvisorio: dà gli stessi diritti. Intanto richiedi la nuova tessera.',
                'Controlla il Paese: la TEAM vale nei 27 Paesi UE, in Islanda, Liechtenstein, Norvegia, Svizzera e nel Regno Unito.',
                'Se ti serve un medico, vai in una struttura pubblica o convenzionata, mostra la TEAM e controlla che venga registrata, per non pagare l\'intero costo.',
                'In Svizzera e in Francia di solito si paga e si chiede il rimborso, sul posto o alla ASL al rientro: conserva ricevute e referti. Il ticket non si rimborsa.'
            ],
            doNow: [
                'Controlla la scadenza sul retro della tessera',
                'Se serve, chiedi alla ASL il certificato sostitutivo'
            ],
            dontDo: [
                'Non partire solo con una foto o la versione digitale: porta la tessera fisica o il certificato sostitutivo',
                'Non contare sulla TEAM per cliniche private, soccorso, rimpatrio o cure programmate',
                'Se ti trasferisci stabilmente all\'estero la TEAM non basta: chiedi alla ASL il modello S1 quando previsto',
                'Non pagare siti che vendono la TEAM: è gratuita'
            ],
            commonErrors: [
                'Partire con la tessera in scadenza durante il viaggio',
                'Credere che sia tutto gratis: il ticket resta a tuo carico e in alcuni Paesi anticipi la spesa',
                'Cittadini non UE: la TEAM non è accettata in Danimarca, Islanda, Liechtenstein, Norvegia e Svizzera, salvo eccezioni (rifugiati, familiari di cittadini UE)'
            ],
            ifYouHaveProblems: [
                'Hai perso la tessera all\'estero: chiedi alla tua ASL il certificato sostitutivo provvisorio',
                'Hai una malattia cronica o ti servono dialisi, ossigeno o chemioterapia: contatta la struttura estera prima di partire'
            ],
            askHelpWhen: [
                'Vuoi andare all\'estero per farti curare: serve l\'autorizzazione preventiva della ASL',
                'Ti rifiutano la TEAM o ti chiedono cifre che non capisci: contatta la tua ASL e conserva i documenti'
            ],
            whoCanHelp: [
                'La tua ASL (assistenza sanitaria all\'estero)',
                'La struttura sanitaria pubblica del Paese in cui ti trovi'
            ],
            officialLinks: ['https://europa.eu/youreurope/citizens/health/unplanned-healthcare/temporary-stays/index_it.htm'],
            officialLinksV2: [
                {
                    sourceId: 'ueTeamSoggiorni',
                    useWhen: 'Cosa copre la TEAM durante un soggiorno temporaneo',
                    beforeOpening: []
                }
            ],
            checklist: [
                'Scadenza sul retro della tessera oltre la data di rientro',
                'Certificato sostitutivo chiesto alla ASL, se serve',
                'Tessera fisica nel portafoglio o nel bagaglio a mano',
                'Paese di destinazione coperto dalla TEAM',
                'Assicurazione di viaggio valutata per ciò che la TEAM non copre'
            ],
            faqs: [
                {
                    q: 'La tessera sanitaria vale in Svizzera e nel Regno Unito?',
                    a: 'Sì, la TEAM vale anche in Svizzera e nel Regno Unito per le cure necessarie. In Svizzera di solito si paga e poi si chiede il rimborso.'
                },
                {
                    q: 'La tessera sanitaria scaduta vale all\'estero?',
                    a: 'No. Se la nuova non è arrivata, chiedi alla ASL il certificato sostitutivo provvisorio della TEAM prima di partire.'
                },
                {
                    q: 'Con la TEAM le cure sono gratis?',
                    a: 'Dipende dal Paese: hai le stesse condizioni dei residenti, quindi puoi pagare un ticket non rimborsabile.'
                },
                {
                    q: 'Come chiedo il rimborso delle cure pagate all\'estero?',
                    a: 'Sul posto all\'ente competente (per esempio LAMal in Svizzera o CPAM in Francia) oppure alla ASL al rientro, con ricevute e documentazione sanitaria. Di solito il rimborso non è integrale.'
                },
                {
                    q: 'Sono straniero con la tessera sanitaria italiana: posso usare la TEAM?',
                    a: 'Sì in quasi tutti i Paesi UE. Se non sei cittadino UE non è accettata in Danimarca, Islanda, Liechtenstein, Norvegia e Svizzera, salvo eccezioni come rifugiati e familiari di cittadini UE.'
                }
            ],
            relatedLessons: ['codice-fiscale-richiesta', 'documento-smarrito-rubato'],
            sources: [
                {
                    title: 'Assistenza sanitaria non programmata durante i soggiorni temporanei',
                    organization: 'Unione Europea',
                    url: 'https://europa.eu/youreurope/citizens/health/unplanned-healthcare/temporary-stays/index_it.htm',
                    type: 'official',
                    usedFor: 'Paesi, copertura, certificato sostitutivo e limiti',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'FAQ sulla TEAM',
                    organization: 'Sistema Tessera Sanitaria',
                    url: 'https://sistemats1.sanita.finanze.it/portale/it/tessera-sanitaria/faq-sulla-team',
                    type: 'official',
                    usedFor: 'Validità e certificato sostitutivo',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Certificato sostitutivo della TEAM e rimborsi',
                    organization: 'Regione Emilia-Romagna',
                    url: 'https://salute.regione.emilia-romagna.it/cure-sanitarie-cittadini-europei/certificato-sostitutivo-della-tessera-europea-di-assicurazione-malattia-team-in-emilia-romagna-1',
                    type: 'official',
                    usedFor: 'Ticket, Francia e Svizzera, rimborso',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Healthcare for EU and EFTA citizens visiting the UK',
                    organization: 'Governo del Regno Unito',
                    url: 'https://www.gov.uk/guidance/healthcare-for-eu-and-efta-citizens-visiting-the-uk',
                    type: 'official',
                    usedFor: 'Uso della TEAM nel Regno Unito',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'spid-recupero-credenziali',
            slug: 'recupero-credenziali-spid',
            title: 'SPID: recupero credenziali',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Procedura per resettare la password o recuperare l\'username del tuo account SPID.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'AgID',
            synthesis: 'Utilizzo delle funzioni "Password dimenticata" sul sito del proprio provider SPID.',
            whenToDo: 'Quando non ricordi più i dati di accesso o l\'app del provider non ti riconosce.',
            scenario: 'Devi entrare sul sito INPS ma hai dimenticato la password dello SPID (es. PosteID, Aruba, Sielte).',
            steps: [
                'Vai sulla pagina di login del tuo provider SPID',
                'Clicca su "Recupera username" o "Password dimenticata"',
                'Inserisci il codice fiscale e l\'email associata',
                'Segui il link ricevuto via email per impostare una nuova password'
            ],
            doNow: [
                'Vai sulla pagina di login del tuo provider SPID',
                'Seleziona il recupero credenziali'
            ],
            dontDo: [
                'Non creare un nuovo SPID con un altro provider senza aver prima provato il recupero',
                'Non inserire la password troppe volte se non sei sicuro (rischio blocco account)',
                'Non condividere i codici OTP di recupero con nessuno'
            ],
            whatToPrepare: [
                'Codice Fiscale',
                'Accesso all\'email usata per la registrazione',
                'Cellulare associato allo SPID per ricevere SMS/OTP'
            ],
            commonErrors: [
                'Non avere più accesso alla vecchia email usata per lo SPID',
                'Aver cambiato numero di telefono senza aggiornarlo nel profilo SPID',
                'Provare a recuperare la password sul sito di un provider diverso da quello con cui hai attivato lo SPID'
            ],
            askHelpWhen: [
                'Se non hai più accesso né a email né a cellulare (serve contattare l\'assistenza clienti del provider)',
                'Se sospetti che qualcuno abbia cambiato la tua password senza autorizzazione'
            ],
            whoCanHelp: ['Assistenza clienti del Provider SPID (es. Poste, Aruba, Lepida)'],
            officialLinks: ['https://www.spid.gov.it/'],
            checklist: [
                'Provider identificato',
                'Email di recupero ricevuta',
                'Nuova password impostata (robusta)',
                'Accesso di prova effettuato'
            ],
            faqs: [
                { q: '«SPID: recupero credenziali»: in quali casi serve?', a: 'Quando non ricordi più i dati di accesso o l\'app del provider non ti riconosce.' },
                { q: '«SPID: recupero credenziali»: qual è l’errore più comune da evitare?', a: 'Non avere più accesso alla vecchia email usata per lo SPID.' },
                { q: '«SPID: recupero credenziali»: a chi posso chiedere aiuto?', a: 'Puoi rivolgerti a: assistenza clienti del Provider SPID (es. Poste, Aruba, Lepida). Chiedilo soprattutto se non hai più accesso né a email né a cellulare (serve contattare l\'assistenza clienti del provider).' },
                { q: '«SPID: recupero credenziali»: cosa devo avere a portata di mano?', a: 'Codice Fiscale; accesso all\'email usata per la registrazione; cellulare associato allo SPID per ricevere SMS/OTP.' },
                { q: 'Non ricordo lo username o quale provider ho scelto: cosa faccio?', a: 'Lo username è nella mail di benvenuto ricevuta quando hai attivato lo SPID: cercala nella tua casella. Se non ricordi nemmeno quale provider hai scelto, parti dalla pagina di assistenza di AgID con i contatti di tutti i provider.' }
            ],
            sources: [
                {
                    title: 'Assistenza SPID',
                    organization: 'AgID',
                    url: 'https://www.spid.gov.it/domande-frequenti/',
                    type: 'official',
                    usedFor: 'FAQ recupero credenziali',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Sito ufficiale SPID',
                    organization: 'Governo Italiano',
                    url: 'https://www.spid.gov.it/',
                    type: 'official',
                    usedFor: 'Contatti provider',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Recupero credenziali SPID',
                    organization: 'AgID',
                    url: 'https://www.spid.gov.it/ottieni-assistenza-dagli-identity-provider/',
                    type: 'official',
                    usedFor: 'Procedure di assistenza',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'pec-guida-pratica',
            slug: 'pec-posta-elettronica-certificata-quando-serve',
            title: 'PEC: quando serve davvero',
            category: 'documenti',
            audience: ['cittadini', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Cos\'è la Posta Elettronica Certificata e perché è utile per i cittadini anche se non obbligatoria.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'AgID',
            synthesis: 'La PEC ha lo stesso valore legale di una raccomandata con ricevuta di ritorno.',
            whenToDo: 'Per disdire contratti, inviare comunicazioni formali alla PA, partecipare a concorsi pubblici o gestire controversie.',
            scenario: 'Devi inviare una disdetta d\'affitto o un reclamo a un fornitore e non vuoi andare alle Poste per la raccomandata.',
            steps: [
                'Valuta se ti serve una PEC (costo circa 5-10€/anno)',
                'Scegli un gestore autorizzato',
                'Attiva il tuo indirizzo (es. nome.cognome@pec.it)',
                'Registra l\'indirizzo sull\'Indice Nazionale dei Domicili Digitali (INAD)',
                'Quando invii, cerca la PEC del destinatario su INI-PEC o sul suo sito ufficiale e conserva le ricevute di accettazione e di consegna'
            ],
            doNow: [
                'Scegli un gestore PEC autorizzato',
                'Attiva il tuo indirizzo PEC'
            ],
            dontDo: [
                'Non usare la PEC per email personali ordinarie',
                'Non dimenticare di controllare la cartella PEC (le notifiche legali arrivano lì)',
                'Non rispondere a una PEC con una email normale (si perde il valore legale)'
            ],
            whatToPrepare: [
                'Documento di identità per l\'attivazione',
                'Codice Fiscale',
                'Carta di credito o PayPal per il pagamento'
            ],
            commonErrors: [
                'Lasciare che la PEC si riempia (se è piena, i messaggi non vengono consegnati)',
                'Pensare che sia gratuita per sempre (quasi tutti i servizi sono a canone)',
                'Non sapere che una mail normale inviata a una PEC non ha valore di raccomandata',
                'Pensare di poter scrivere a chiunque: molti privati non hanno la PEC, che serve soprattutto verso PA e aziende'
            ],
            askHelpWhen: [
                'Se non ricevi la ricevuta di consegna',
                'Se il destinatario nega di aver ricevuto il messaggio nonostante la ricevuta'
            ],
            whoCanHelp: ['Gestore del servizio PEC', 'AgID (per regole generali)'],
            officialLinks: ['https://www.agid.gov.it/it/piattaforme/posta-elettronica-certificata', 'https://www.agid.gov.it/it/piattaforme'],
            checklist: [
                'PEC attivata',
                'Password salvata in modo sicuro',
                'INAD aggiornato con la propria PEC',
                'Notifiche su email ordinaria attivate'
            ],
            sources: [
                {
                    title: 'Posta Elettronica Certificata',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/it/piattaforme/posta-elettronica-certificata',
                    type: 'official',
                    usedFor: 'Definizione e regole PEC',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Indice Nazionale dei Domicili Digitali',
                    organization: 'Dipartimento per la trasformazione digitale',
                    url: 'https://www.agid.gov.it/it/piattaforme',
                    type: 'official',
                    usedFor: 'Registrazione domicilio digitale',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Indice Nazionale Indirizzi PEC',
                    organization: 'Ministero delle Imprese e del Made in Italy',
                    url: 'https://www.inipec.gov.it/',
                    type: 'official',
                    usedFor: 'Ricerca indirizzi',
                    lastCheckedAt: '2026-05-15'
                }
            ]
        },
        {
            id: 'firma-digitale-guida',
            slug: 'firma-digitale-cos-e-quando-usarla',
            title: 'Firma digitale: cos\'è, come ottenerla e quando è gratis',
            category: 'documenti',
            audience: ['cittadini', 'lavoratori'],
            level: 'intermedia',
            estimatedMinutes: 15,
            estimatedCosts: 'A pagamento presso i prestatori; con CIE e “Firma con IO” puoi firmare gratis, con dei limiti',
            summary: 'La firma digitale vale come quella a mano. La ottieni da un prestatore autorizzato; in alcuni casi firmi gratis con la CIE o l\'app IO.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'AgID',
            synthesis: 'La firma digitale è una firma elettronica qualificata: ha il valore della firma autografa in tutta l\'UE. La rilasciano i prestatori di servizi fiduciari autorizzati, su smart card, token o da remoto. Con la CIE puoi fare gratis una firma elettronica avanzata, che però non basta per atti come le compravendite di immobili.',
            whenToDo: 'Quando un ente, un\'azienda o un contratto chiede una firma “digitale” o “qualificata”.',
            whereToDo: 'Presso un prestatore dell\'elenco AgID, anche online.',
            scenario: 'Devi firmare un contratto o un modulo senza stampare, con pieno valore legale.',
            whatToPrepare: [
                'Documento di identità o SPID di livello 2 per il riconoscimento',
                'Codice fiscale',
                'Smartphone per la firma remota, oppure lettore per smart card o token',
                'Il documento da firmare, di solito in PDF'
            ],
            steps: [
                'Chiedi al destinatario quale firma vuole. Per le compravendite di immobili e gli altri atti dell\'art. 1350 del codice civile (punti 1–12) serve la firma qualificata (digitale).',
                'Se un ente ti manda un documento da firmare con “Firma con IO”, puoi farlo gratis dall\'app IO: serve la CIE fisica, un telefono con NFC e il PIN di 8 cifre.',
                'Per documenti ordinari può bastare la firma con CIE (app CieSign): è gratuita ma è una firma avanzata, non qualificata.',
                'Se ti serve la firma digitale, scegli un prestatore dall\'elenco AgID (per esempio Aruba PEC, InfoCert, Namirial o Poste Italiane) e il tipo: smart card o token, oppure firma remota con codice usa e getta (OTP).',
                'Fai il riconoscimento (di persona, online o con SPID di livello 2, se previsto) e attiva la firma con PIN o password.',
                'Firma il file: PAdES se deve restare un PDF, CAdES se va bene il formato .p7m. Poi controlla la firma con un software di verifica indicato da AgID.'
            ],
            doNow: [
                'Chiedi al destinatario quale firma serve',
                'Scegli un prestatore dall\'elenco AgID'
            ],
            dontDo: [
                'Non incollare l\'immagine della tua firma su un PDF pensando che valga come firma digitale',
                'Non dare a nessuno PIN, password o codici OTP: l\'uso del dispositivo si presume fatto dal titolare',
                'Non modificare il documento dopo averlo firmato: la verifica può fallire'
            ],
            commonErrors: [
                'Firmare con un certificato scaduto, sospeso o revocato: è come non aver firmato',
                'Scambiare la firma con CIE (avanzata) per la firma digitale (qualificata)',
                'Dimenticare il rinnovo: i certificati scadono (quelli InfoCamere, per esempio, di solito dopo 3 anni)'
            ],
            ifYouHaveProblems: [
                'La verifica segnala un errore: controlla la scadenza del certificato e prova un altro software di verifica tra quelli indicati da AgID',
                'PIN bloccato o lettore non riconosciuto: usa il PUK o l\'assistenza del tuo prestatore'
            ],
            askHelpWhen: [
                'Il destinatario rifiuta il file: chiedi quale formato e quale tipo di firma accetta',
                'Sospetti che qualcuno usi la tua firma: chiedi subito al prestatore la sospensione o la revoca del certificato'
            ],
            whoCanHelp: [
                'Il prestatore che ha rilasciato la tua firma',
                'AgID: elenco dei prestatori e software di verifica'
            ],
            officialLinks: ['https://www.agid.gov.it/it/piattaforme/firma-elettronica-qualificata'],
            officialLinksV2: [
                {
                    sourceId: 'agidFirmaQualificata',
                    useWhen: 'Prestatori autorizzati e software di verifica',
                    beforeOpening: []
                },
                {
                    sourceId: 'firmaIo',
                    useWhen: 'Firmare gratis un documento che un ente ti invia con l\'app IO',
                    beforeOpening: ['App IO', 'CIE fisica con PIN di 8 cifre', 'Telefono con NFC']
                }
            ],
            checklist: [
                'Tipo di firma richiesto dal destinatario chiarito',
                'Prestatore scelto dall\'elenco AgID (se serve la firma digitale)',
                'PIN e PUK conservati in un posto sicuro',
                'Documento firmato e verificato',
                'Scadenza del certificato segnata in agenda'
            ],
            faqs: [
                {
                    q: 'La firma digitale è gratis?',
                    a: 'In genere no: la vendono i prestatori. Gratis puoi firmare con la CIE (firma avanzata) e, per i documenti che un ente ti chiede di firmare, con “Firma con IO” (qualificata).'
                },
                {
                    q: 'La firma con la CIE è una firma digitale?',
                    a: 'No: è una firma elettronica avanzata. Vale per molti documenti, ma non per gli atti che richiedono la firma qualificata, come le compravendite di immobili.'
                },
                {
                    q: 'Quanto dura la firma digitale?',
                    a: 'Dipende dal certificato. Quelli dei dispositivi InfoCamere, per esempio, durano di solito 3 anni e si possono rinnovare prima della scadenza.'
                },
                {
                    q: 'Come verifico un documento firmato?',
                    a: 'Con un software di verifica indicato da AgID: controlla chi ha firmato, la validità del certificato e che il file non sia cambiato.'
                },
                {
                    q: 'Che differenza c\'è tra PAdES e CAdES?',
                    a: 'PAdES mette la firma dentro il PDF, che resta un PDF. CAdES crea un file .p7m che racchiude il documento e va aperto con un software di verifica.'
                },
                {
                    q: 'La firma digitale vale anche all\'estero?',
                    a: 'Sì: la firma elettronica qualificata è riconosciuta in tutti i Paesi dell\'Unione Europea.'
                }
            ],
            relatedLessons: ['pec-guida-pratica', 'spid-scelta-provider'],
            sources: [
                {
                    title: 'Firma elettronica qualificata',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/it/piattaforme/firma-elettronica-qualificata',
                    type: 'official',
                    usedFor: 'Valore legale, come ottenerla',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Prestatori di servizi fiduciari attivi in Italia',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/it/piattaforme/firma-elettronica-qualificata/prestatori-di-servizi-fiduciari-attivi-in-italia',
                    type: 'official',
                    usedFor: 'Scelta del prestatore',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Software di verifica',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/it/piattaforme/firma-elettronica-qualificata/software-verifica',
                    type: 'official',
                    usedFor: 'Controllo dei documenti firmati',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Codice dell\'amministrazione digitale (artt. 20, 21 e 24)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-03-07;82',
                    type: 'official',
                    usedFor: 'Valore della firma, atti su immobili, certificati scaduti',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Firma con CIE',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.cartaidentita.interno.gov.it/info-utili/firma-con-cie/',
                    type: 'official',
                    usedFor: 'Firma avanzata gratuita con la CIE',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Cos\'è Firma con IO',
                    organization: 'PagoPA S.p.A.',
                    url: 'https://developer.pagopa.it/it/firma-con-io/guides/manuale-operativo-fci/v2.1/firma-con-io/cose-firma-con-io',
                    type: 'official',
                    usedFor: 'Firma qualificata gratuita per documenti degli enti',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Firma con IO: autenticazione di livello 3 dal 21 maggio 2026',
                    organization: 'Dipartimento per le politiche giovanili',
                    url: 'https://www.politichegiovanili.gov.it/media/nztfks0b/ext-knowledge-base-fci_adeguamento-ad-eidas-2_v2.pdf',
                    type: 'official',
                    usedFor: 'Requisiti: CIE fisica e PIN di 8 cifre',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Dispositivi di firma digitale: durata e rinnovo',
                    organization: 'Camera di commercio di Ferrara e Ravenna',
                    url: 'https://www.fe.camcom.it/print/pdf/node/946',
                    type: 'institutional',
                    usedFor: 'Durata dei dispositivi InfoCamere',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'passaporto-minori',
            slug: 'passaporto-per-minori-come-richiederlo',
            title: 'Passaporto per minori',
            category: 'documenti',
            audience: ['parents'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'Tutti i minori devono avere un passaporto individuale. Ecco come richiederlo e l\'importanza dell\'assenso di entrambi i genitori.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Polizia di Stato',
            prerequisites: ['Assenso di entrambi i genitori (firmato davanti al pubblico ufficiale o con copia documento)'],
            steps: [
                'Prenota l\'appuntamento online a nome del minore',
                'Prepara l\'atto di assenso firmato dall\'altro genitore (se non presente)',
                'Porta il minore in Questura (obbligatorio per le impronte dai 12 anni in su)',
                'Consegna 2 foto tessera conformi e ricevute dei pagamenti (stessi importi dell\'adulto)'
            ],
            dontDo: [
                'Non pensare che basti l\'iscrizione sul passaporto dei genitori (non è più valida)',
                'Se l\'altro genitore non è presente, non dimenticare il suo assenso firmato in originale e la fotocopia firmata del suo documento'
            ],
            checklist: [
                'Atto di assenso firmato',
                'Pagamento di 42,70€ con pagoPA a nome del minore',
                'Marca da bollo da 73,50€',
                'Foto tessera recenti del minore'
            ],
            sources: [
                {
                    title: 'Passaporto per minori',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/191',
                    type: 'official',
                    usedFor: 'Procedura minori',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'documento-smarrito-rubato',
            slug: 'cosa-fare-documento-identita-smarrito-rubato',
            title: 'Documento smarrito o rubato',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Cosa fare immediatamente se perdi o ti rubano la carta d\'identità, il passaporto o la patente.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Carabinieri / Polizia',
            steps: [
                'Fai subito denuncia presso il comando di Polizia o Carabinieri più vicino',
                'Chiedi una copia della denuncia (fondamentale per richiedere il duplicato)',
                'Per la Carta d\'Identità: recati in Comune con la denuncia e 3 foto',
                'Per la Patente: la denuncia vale come permesso provvisorio di guida se l\'organo di polizia può emettere il duplicato'
            ],
            doNow: [
                'Recati in una caserma o commissariato per la denuncia',
                'Blocca eventuali carte di credito se erano nello stesso portafoglio'
            ],
            checklist: [
                'Denuncia effettuata',
                'Copia denuncia ottenuta',
                'Appuntamento in Comune/Questura preso per il duplicato'
            ],
            sources: [
                {
                    title: 'Denuncia di smarrimento',
                    organization: 'Carabinieri',
                    url: 'https://www.carabinieri.it/',
                    type: 'official',
                    usedFor: 'Linee guida denuncia',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'codice-fiscale-stranieri',
            slug: 'richiesta-codice-fiscale-per-stranieri',
            title: 'Codice fiscale per stranieri',
            category: 'documenti',
            audience: ['stranieri'],
            level: 'base',
            estimatedMinutes: 12,
            summary: 'Come ottenere il codice fiscale se sei un cittadino straniero appena arrivato in Italia o residente all\'estero.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            whenToDo: 'Subito dopo l\'arrivo in Italia: serve per lavorare, affittare casa, aprire un conto corrente e per qualsiasi contratto.',
            steps: [
                'Se hai un visto per motivi di lavoro o famiglia, il codice fiscale viene spesso attribuito dallo Sportello Unico per l’Immigrazione',
                'Se sei già in Italia regolarmente, vai in un qualsiasi ufficio dell\'Agenzia delle Entrate con il passaporto o permesso di soggiorno',
                'Compila il modello AA4/8: allo sportello ricevi subito il certificato con il codice; il tesserino plastificato arriva poi a casa, se hai una residenza stabile',
                'Se sei all\'estero, richiedilo al Consolato italiano competente per il tuo territorio'
            ],
            whatToPrepare: [
                'Passaporto valido con eventuale visto',
                'Permesso di soggiorno o ricevuta della richiesta',
                'Modello AA4/8 compilato'
            ],
            dontDo: [
                'Non pagare nessuno per ottenere il codice fiscale: il rilascio è gratuito'
            ],
            commonErrors: [
                'Usare un codice fiscale calcolato da siti online: vale solo quello attribuito dall\'Agenzia delle Entrate.',
                'Avere due codici fiscali diversi per errori di trascrizione del nome: va chiesta subito l\'unificazione.',
                'Non aggiornare i dati anagrafici o la residenza, con problemi per tessera sanitaria, contratti e rimborsi.',
                'Confondere il codice fiscale provvisorio (solo numerico) con quello definitivo.'
            ],
            ifYouHaveProblems: [
                'Se il codice risulta errato o duplicato (omocodia), o se hai perso il tesserino, rivolgiti a un ufficio dell\'Agenzia delle Entrate; un patronato può aiutarti.'
            ],
            faqs: [
                { q: '«Codice fiscale per stranieri»: qual è l’errore più comune da evitare?', a: 'Usare un codice fiscale calcolato da siti online: vale solo quello attribuito dall\'Agenzia delle Entrate.' },
                { q: '«Codice fiscale per stranieri»: cosa devo avere a portata di mano?', a: 'Passaporto valido con eventuale visto; permesso di soggiorno o ricevuta della richiesta; modello AA4/8 compilato.' },
                { q: '«Codice fiscale per stranieri»: qual è il primo passo?', a: 'Se hai un visto per motivi di lavoro o famiglia, il codice fiscale viene spesso attribuito dallo Sportello Unico per l’Immigrazione.' },
                { q: 'Il codice fiscale scade?', a: 'No, non scade mai, a differenza del permesso di soggiorno.' }
            ],
            sources: [
                {
                    title: 'Codice fiscale per cittadini stranieri',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/codice-fiscale-tessera-sanitaria-partita-iva',
                    type: 'official',
                    usedFor: 'Procedura stranieri',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'spid-scelta-provider',
            slug: 'come-scegliere-provider-spid',
            title: 'SPID: scelta del provider',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Non tutti i provider SPID sono uguali. Ecco come scegliere quello più adatto alle tue esigenze (gratis, a pagamento, con riconoscimento via webcam).',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'AgID',
            steps: [
                'Vai sul sito ufficiale spid.gov.it e confronta i "Identity Provider"',
                'Verifica quali sono davvero gratuiti: alcuni gestori, come PosteID e Aruba, chiedono un canone annuale dal secondo anno',
                'Controlla i costi per il riconoscimento via webcam se non vuoi uscire di casa',
                'Scegli in base alla facilità d\'uso dell\'app (leggi le recensioni sugli store)'
            ],
            checklist: [
                'Ho controllato se ho una CIE per il riconoscimento gratis online',
                'Ho verificato se c\'è un ufficio vicino per il riconoscimento di persona',
                'Ho confrontato i livelli di sicurezza offerti (1, 2 e 3)'
            ],
            sources: [
                {
                    title: 'Scegli il tuo Identity Provider',
                    organization: 'AgID',
                    url: 'https://www.spid.gov.it/cos-e-spid/come-scegliere-tra-gli-idp/',
                    type: 'official',
                    usedFor: 'Confronto provider',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'it-wallet-documenti-digitali-app-io',
            slug: 'it-wallet-documenti-digitali-app-io',
            title: 'IT-Wallet su App IO: patente e tessera sanitaria digitale',
            category: 'documenti',
            audience: ['cittadini', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'Dal 4 dicembre 2026 IT-Wallet sull’app IO è per tutti: si attiva con smartphone NFC e CIE e contiene patente, Tessera Sanitaria, Carta disabilità, attestato di residenza e titoli di studio.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'Dipartimento per la trasformazione digitale',
            synthesis: 'IT-Wallet è il portafoglio digitale pubblico dell’app IO (art. 64-quater del CAD). I documenti digitali si usano in Italia negli stessi casi di quelli fisici; chi li controlla li verifica con l’app pubblica «Valida Documenti». L’attivazione è volontaria.',
            whenToDo: 'Quando vuoi avere sullo smartphone i documenti da mostrare di persona.',
            scenario: 'Sei alla guida e hai dimenticato il portafoglio a casa, oppure in farmacia ti serve la tessera sanitaria.',
            steps: [
                'Aggiorna l’app IO dallo store ufficiale del telefono (iOS o Android).',
                'Entra nell’app IO con CIE o SPID.',
                'Apri la sezione «Portafoglio» e attiva IT-Wallet: la prima volta devi dimostrare di avere la CIE, con uno smartphone NFC.',
                'Aggiungi i documenti che ti servono: patente, Tessera Sanitaria–TEAM, Carta europea della disabilità, attestato di residenza, titoli di studio e universitari.',
                'Controlla che dati e scadenze siano corretti: arrivano dalle amministrazioni che rilasciano il documento.',
                'Quando ti chiedono un documento, mostralo dall’app: chi controlla lo verifica con «Valida Documenti».',
            ],
            doNow: [
                'Verifica che il telefono abbia l’NFC e il blocco con PIN o impronta.',
                'Recupera la CIE e il suo PIN (se non hai la CIE, richiedila al Comune).',
            ],
            dontDo: [
                'Non mostrare screenshot: non sono documenti digitali validi.',
                'Non condividere codici di accesso e non installare app arrivate con link via SMS o email.',
            ],
            whatToPrepare: [
                'CIE con PIN e PUK',
                'Smartphone con NFC e sistema operativo aggiornato',
                'App IO aggiornata',
            ],
            commonErrors: [
                'Credere che basti la foto della patente salvata nella galleria del telefono.',
                'Usare la patente digitale all’estero: vale in Italia, fuori porta quella fisica.',
                'Rimandare se usi ancora «Documenti su IO»: la versione attuale resta fino a luglio 2027.',
            ],
            askHelpWhen: [
                'Se i dati di un documento digitale non coincidono con quello fisico',
                'Se l’app IO non ti fa attivare il portafoglio',
            ],
            whoCanHelp: [
                'Assistenza in app di IO (PagoPA S.p.A.)',
                'Motorizzazione Civile (dati della patente sbagliati)',
                'ASL o Agenzia delle Entrate (dati della tessera sanitaria sbagliati)',
            ],
            officialLinks: [
                'https://wallet.gov.it/come-iniziare/',
                'https://io.italia.it/',
            ],
            checklist: [
                'Ho aggiornato l’app IO',
                'Ho la CIE con il PIN a portata di mano',
                'Ho attivato IT-Wallet',
                'Ho aggiunto i documenti e controllato i dati',
            ],
            faqs: [
                {
                    q: 'Da quando IT-Wallet è disponibile per tutti?',
                    a: 'Dal 4 dicembre 2026, dopo l’apertura graduale iniziata il 23 novembre. Riguarda cittadini e residenti in Italia che hanno la CIE.',
                },
                {
                    q: 'Posso attivarlo con SPID?',
                    a: 'Puoi entrare nell’app IO con SPID, ma per attivare IT-Wallet devi comunque dimostrare di avere la CIE e usare uno smartphone con NFC.',
                },
                {
                    q: 'La patente digitale sostituisce quella di plastica?',
                    a: 'In Italia sì: la puoi usare negli stessi casi di quella fisica, anche come documento di riconoscimento. All’estero porta quella fisica.',
                },
                {
                    q: 'È obbligatorio attivare IT-Wallet?',
                    a: 'No, l’attivazione è volontaria e i documenti fisici restano validi.',
                },
                {
                    q: 'Posso già usarlo per entrare nei siti?',
                    a: 'Il pulsante «Entra con IT-Wallet» arriverà progressivamente sulle piattaforme degli enti pubblici e privati che aderiscono.',
                },
            ],
            sources: [
                {
                    title: 'IT-Wallet — Come iniziare',
                    organization: 'Dipartimento per la trasformazione digitale',
                    url: 'https://wallet.gov.it/come-iniziare/',
                    type: 'official',
                    usedFor: 'Requisiti e documenti disponibili',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'IT-Wallet su IO: il portafoglio digitale pubblico è disponibile per tutti (4 dicembre 2026)',
                    organization: 'Dipartimento per la trasformazione digitale',
                    url: 'https://innovazione.gov.it/notizie/articoli/it-wallet-su-io-il-portafoglio-pubblico-digitale-e-disponibile-per-tutti/',
                    type: 'official',
                    usedFor: 'Disponibilità, validità dei documenti e tempi',
                    lastCheckedAt: '2026-12-21',
                },
            ]
        }
    ]
};
