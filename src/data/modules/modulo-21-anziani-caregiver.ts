import { Module } from '@/types';

export const modulo_21_anziani_caregiver: Module = {
    id: 'modulo-21-anziani-caregiver',
    lastUpdated: '2026-12-21',
    title: 'Modulo 21: Anziani e Caregiver',
    description: 'Strumenti e tutele per assistere i propri cari anziani: supporto digitale, deleghe e protezione dalle truffe.',
    category: 'anziani',
    difficulty: 'base',
    icon: 'HeartHandshake',
    themeColor: 'accent-rose',
    lessons: [
        {
            id: 'spid-cie-anziani',
            slug: 'spid-cie-per-genitore-anziano',
            title: 'SPID/CIE per genitore anziano',
            mainEntity: 'AgID',
            category: 'anziani',
            audience: ['caregiver', 'anziani'],
            level: 'base',
            estimatedMinutes: 7,
            summary: 'Come aiutare un anziano a ottenere l\'identità digitale indispensabile per INPS e Sanità.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'L\'identità digitale (SPID o CIE) è obbligatoria per accedere ai servizi della Pubblica Amministrazione. Per un anziano non tecnologico, il caregiver può fare da supporto operativo per la creazione e la gestione delle credenziali, nel rispetto della titolarità dell\'identità.',
            prerequisites: ['Smartphone dell\'anziano (o con SIM dedicata)', 'Documento d\'identità valido', 'Email'],
            whenToDo: 'Quando l\'anziano deve consultare il cedolino della pensione o accedere al fascicolo sanitario.',
            doNow: [
                'Scegli un Identity Provider (es. Poste Italiane) che offra riconoscimento fisico se possibile.',
                'Crea una casella email dedicata per l\'anziano se non ne ha una.',
                'Effettua la registrazione online inserendo i dati dell\'anziano.',
                'Accompagna l\'anziano per il riconoscimento (in posta o via webcam).',
                'Configura l\'app (PosteID o LepidaID) sullo smartphone dell\'anziano e spiega come autorizzare gli accessi.'
            ],
            steps: [
                'Scegli un Identity Provider (es. Poste Italiane) che offra riconoscimento fisico se possibile.',
                'Crea una casella email dedicata per l\'anziano se non ne ha una.',
                'Effettua la registrazione online inserendo i dati dell\'anziano.',
                'Accompagna l\'anziano per il riconoscimento (in posta o via webcam).',
                'Configura l\'app (PosteID o LepidaID) sullo smartphone dell\'anziano e spiega come autorizzare gli accessi.'
            ],
            dontDo: [
                'Non usare la TUA email o il TUO numero di telefono per lo SPID di un altro: ogni identità deve avere contatti unici.',
                'Non scrivere la password su foglietti appesi al muro o vicino al PC.',
                'Non sostituirti totalmente all\'anziano durante il riconoscimento: lui deve essere presente e consenziente.'
            ],
            commonErrors: [
                'Dimenticare le credenziali poco dopo averle create.',
                'Sbagliare l\'inserimento dei dati del documento (scadenza, numero).',
                'Non aggiornare l\'app, rendendola inutilizzabile nel momento del bisogno.'
            ],
            askHelpWhen: [
                'Se l\'anziano ha difficoltà motorie o cognitive che impediscono il riconoscimento standard.',
                'Se lo SPID viene bloccato per troppi tentativi errati.'
            ],
            whoCanHelp: [
                'Uffici Postali',
                'Sportelli digitali del Comune',
                'Facilitatori digitali (punti Roma Facile, ecc.)'
            ],
            whereToDo: 'Online e presso sportelli fisici accreditati.',
            timeToComplete: '30 minuti per la registrazione, 15 per il riconoscimento.',
            practicalDisclaimer: 'Ricorda che lo SPID è personale e non cedibile per legge.',
            sources: [
                {
                    title: 'Posso attivare l’identità per un mio parente?',
                    organization: 'Help Desk SPID',
                    url: 'https://helpdesk.spid.gov.it/knowledgebase.php?article=16',
                    type: 'official',
                    usedFor: 'Telefono, email e aiuto a un familiare',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'SPID, Sistema Pubblico di Identità Digitale',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/it/piattaforme/spid',
                    type: 'official',
                    usedFor: 'Gestori e documenti richiesti',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'PosteID: domande frequenti',
                    organization: 'Poste Italiane',
                    url: 'https://www.poste.it/assistenza/faq-poste-id',
                    type: 'platform',
                    usedFor: 'Documenti accettati, scadenze e canone',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Per lo SPID di mio padre serve un numero di telefono intestato a lui?',
                    a: 'No, ma deve usarlo lui e deve essere diverso da quello del tuo SPID. Lo stesso vale per l’email.',
                },
                {
                    q: 'Mio padre ha ancora la carta d’identità di carta: può fare lo SPID?',
                    a: 'Con Poste no, dal 4 agosto 2026: serve la carta d’identità elettronica, la patente o il passaporto, più la tessera sanitaria.',
                },
                {
                    q: 'La carta d’identità di mio padre non ha scadenza: che data scrivo per lo SPID?',
                    a: 'Con Poste scrivi 01/01/2099, sia quando lo registri sia quando aggiorni il documento.',
                },
                {
                    q: 'Come faccio a sapere quando scade lo SPID?',
                    a: 'Con Poste trovi la data nell’app PosteID o nell’area personale su posteid.poste.it: è il termine per pagare il canone, che chi ha almeno 75 anni non paga. Se invece scade il documento d’identità, l’accesso si ferma finché non inserisci quello nuovo.',
                },
            ],
            checklist: [
                'Documento e Tessera Sanitaria pronti',
                'Email dedicata creata',
                'Numero di telefono dedicato pronto',
                'Riconoscimento effettuato',
                'App configurata e testata'
            ],
            relatedGlossaryTerms: ['Identità Digitale', 'Identity Provider', '2FA']
        },
        {
            id: 'delega-digitale',
            slug: 'delega-digitale-inps-sanita',
            title: 'Delega digitale',
            mainEntity: 'INPS',
            category: 'anziani',
            audience: ['caregiver', 'anziani'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Gestire legalmente i servizi online per conto di un familiare tramite la "delega dell\'identità digitale".',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'La delega digitale permette a un caregiver di accedere ai portali della PA (INPS, Agenzia Entrate) usando il PROPRIO SPID/CIE per conto del familiare delegante. È lo strumento legale corretto per chi non può usare gli strumenti tecnologici.',
            prerequisites: ['SPID/CIE sia per il delegante che per il delegato (o presenza fisica allo sportello)'],
            whenToDo: 'Quando un anziano vuole che un figlio gestisca la sua pensione o le sue tasse online in modo ufficiale.',
            doNow: [
                'Scarica il modulo di delega dal sito dell\'INPS o dell\'ente d\'interesse.',
                'Compila il modulo con i dati di entrambi (delegante e delegato).',
                'Se il delegante ha lo SPID, può fare la delega online dall\'area MyINPS.',
                'Se il delegante non ha lo SPID, deve recarsi fisicamente allo sportello con il delegato (o inviare il modulo via PEC se impossibilitato per motivi di salute).',
                'Una volta attiva, il delegato potrà scegliere "Accedi come delegato" al momento del login.'
            ],
            steps: [
                'Scarica il modulo di delega dal sito dell\'INPS o dell\'ente d\'interesse.',
                'Compila il modulo con i dati di entrambi (delegante e delegato).',
                'Se il delegante ha lo SPID, può fare la delega online dall\'area MyINPS.',
                'Se il delegante non ha lo SPID, deve recarsi fisicamente allo sportello con il delegato (o inviare il modulo via PEC se impossibilitato per motivi di salute).',
                'Una volta attiva, il delegato potrà scegliere "Accedi come delegato" al momento del login.'
            ],
            dontDo: [
                'Non usare le password del genitore per accedere: usa la delega ufficiale per tracciabilità e sicurezza.',
                'Non pensare che una delega valga per tutti gli enti: INPS e Agenzia delle Entrate hanno procedure separate.',
                'Non forzare la mano: il delegante può revocare la delega in qualsiasi momento.'
            ],
            commonErrors: [
                'Dimenticare di allegare i documenti d\'identità al modulo cartaceo.',
                'Pensare che la delega digitale sostituisca la procura legale (hanno scopi diversi).',
                'Non indicare una data di scadenza (se si vuole che la delega sia temporanea).'
            ],
            askHelpWhen: [
                'Se il familiare è incapace di intendere e volere (serve l\'Amministratore di Sostegno).',
                'Se la delega non viene accettata dal sistema.'
            ],
            whoCanHelp: [
                'Sportelli INPS',
                'Agenzia delle Entrate (Servizi Online)',
                'Patronati'
            ],
            whereToDo: 'Portali MyINPS, Agenzia delle Entrate o sportelli fisici.',
            timeToComplete: '20 minuti online, 1 ora allo sportello.',
            practicalDisclaimer: 'Puoi essere delegato per un massimo di 5 persone (per l\'INPS).',
            sources: [
                {
                    title: 'Delega dell\'identità digitale',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.delega-dell-identit-digitale-per-accedere-ai-servizi-online.html',
                    type: 'official',
                    usedFor: 'Guida ufficiale INPS alla delega.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Modulo scaricato',
                'Documenti d\'identità fotocopiati',
                'Accesso MyINPS delegante verificato',
                'Delega inviata/presentata',
                'Conferma attivazione ricevuta'
            ],
            relatedGlossaryTerms: ['Delegante/Delegato', 'MyINPS', 'Amministratore di Sostegno']
        },
        {
            id: 'accompagnamento-orientamento',
            slug: 'indennita-di-accompagnamento-guida',
            title: 'Indennità di accompagnamento: importo, requisiti e domanda',
            mainEntity: 'INPS',
            category: 'anziani',
            audience: ['caregiver', 'anziani', 'disabili'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Nel 2026 l’indennità di accompagnamento è di 551,53 euro al mese, senza limiti di reddito o di età. Chi può averla e come si chiede all’INPS.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'L’indennità di accompagnamento è un aiuto dell’INPS di 551,53 euro al mese nel 2026, per 12 mesi. Spetta a chi ha un’invalidità totale riconosciuta e non può camminare senza un aiuto permanente, oppure ha bisogno di assistenza continua per le azioni di ogni giorno. Non contano il reddito e l’età. Dagli 80 anni, con un ISEE sociosanitario fino a 6.000 euro e un bisogno gravissimo, si può aggiungere la Prestazione Universale: circa 850 euro al mese per pagare l’assistenza.',
            prerequisites: [
                'Invalidità civile totale (100%) riconosciuta nel verbale',
                'Impossibilità di camminare senza un aiuto permanente, oppure bisogno di assistenza continua per gli atti quotidiani',
                'Residenza stabile in Italia; per chi viene da fuori UE, un permesso di soggiorno di almeno un anno',
            ],
            whenToDo: 'Quando una persona non riesce più a camminare o a fare da sola le azioni di ogni giorno.',
            doNow: [
                'Chiedi al medico certificatore il certificato introduttivo: deve indicare che la persona non cammina senza aiuto o non riesce a compiere da sola gli atti quotidiani.',
                'Nelle province fuori dalla sperimentazione, entro il 31 dicembre 2026 abbina il certificato alla domanda sul sito INPS o con un patronato. Dal 1° gennaio 2027 in tutta Italia basta il nuovo certificato inviato dal medico; dai 70 anni in su chiedi al medico se serve anche la domanda.',
                'Porta alla visita i documenti clinici recenti che mostrano il bisogno di assistenza continua.',
                'Leggi il verbale: arriva con raccomandata o PEC e resta nella «Cassetta postale online» dell’INPS.',
                'Completa sul sito INPS i dati per il pagamento, se non li hai già messi nella domanda: ricoveri, eventuale lavoro e conto su cui ricevere i soldi.',
            ],
            steps: [
                'Chiedi al medico certificatore il certificato introduttivo: deve indicare che la persona non cammina senza aiuto o non riesce a compiere da sola gli atti quotidiani.',
                'Nelle province fuori dalla sperimentazione, entro il 31 dicembre 2026 abbina il certificato alla domanda sul sito INPS o con un patronato. Dal 1° gennaio 2027 in tutta Italia basta il nuovo certificato inviato dal medico; dai 70 anni in su chiedi al medico se serve anche la domanda.',
                'Porta alla visita i documenti clinici recenti che mostrano il bisogno di assistenza continua.',
                'Leggi il verbale: arriva con raccomandata o PEC e resta nella «Cassetta postale online» dell’INPS.',
                'Completa sul sito INPS i dati per il pagamento, se non li hai già messi nella domanda: ricoveri, eventuale lavoro e conto su cui ricevere i soldi.',
            ],
            dontDo: [
                'Non pensare che basti essere anziani: serve un’invalidità riconosciuta.',
                'Non dimenticare i ricoveri: dopo 29 giorni di ricovero a totale carico dello Stato il pagamento si ferma.',
            ],
            commonErrors: [
                'Confondere l\'accompagnamento con la pensione di invalidità (che invece ha limiti di reddito).',
                'Non comunicare i periodi di ricovero all\'INPS, rischiando di dover restituire le somme.'
            ],
            askHelpWhen: [
                'Se la domanda viene respinta e la persona ha davvero bisogno di aiuto continuo.',
                'Se non sai quali dati inserire per il pagamento.',
            ],
            whoCanHelp: [
                'Patronati',
                'Associazioni anziani',
                'Medico Legale privato (per consulenza pre-visita)'
            ],
            whereToDo: 'Dal medico certificatore, poi sul sito INPS o in un patronato.',
            timeToComplete: 'Dalla domanda di pagamento completa, l’INPS ha 45 giorni per decidere. I tempi della visita cambiano da zona a zona.',
            practicalDisclaimer: 'Finché una domanda è in corso non puoi presentarne un’altra per la stessa prestazione, salvo che per un aggravamento.',
            sources: [
                {
                    title: 'Indennità di accompagnamento agli invalidi civili',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.indennit-di-accompagnamento-agli-invalidi-civili.html',
                    type: 'official',
                    usedFor: 'Importo del 2026, requisiti, pagamento e compatibilità',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Messaggio n. 4115 del 9 dicembre 2026: riforma della disabilità',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.12.messaggio-numero-4115-del-09-12-2026_16436.html',
                    type: 'official',
                    usedFor: 'Cosa cambia nella domanda dal 2027',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Decreto Anziani: Prestazione Universale',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.decreto-anziani-prestazione-universale.html',
                    type: 'official',
                    usedFor: 'Aiuto aggiuntivo dagli 80 anni',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            checklist: [
                'Certificato introduttivo inviato dal medico',
                'Domanda INPS inviata, se serve',
                'Visita fatta',
                'Verbale ricevuto',
                'Dati per il pagamento completi',
            ],
            relatedGlossaryTerms: ['Non autosufficienza', 'Modello AP70', 'Requisito sanitario'],
            faqs: [
                {
                    q: 'L’accompagnamento dipende dal reddito o dall’ISEE?',
                    a: 'No. Contano solo le condizioni di salute: non ci sono limiti di reddito o di età.',
                },
                {
                    q: 'Da quando si viene pagati?',
                    a: 'Di regola dal mese dopo la domanda. La commissione medica può indicare nel verbale un’altra data.',
                },
                {
                    q: 'Chi riceve l’accompagnamento può lavorare?',
                    a: 'Sì. L’INPS lo considera compatibile con il lavoro, dipendente o autonomo, e con la patente speciale.',
                },
            ],
            officialLinksV2: [
                {
                    sourceId: 'invaliditaInps',
                    useWhen: 'Per la domanda e lo stato della pratica',
                    beforeOpening: [],
                },
            ],
        },
        {
            id: 'amministratore-sostegno-orientamento',
            slug: 'amministratore-di-sostegno-come-funziona',
            title: 'Amministratore di sostegno',
            mainEntity: 'Tribunale',
            category: 'anziani',
            audience: ['caregiver', 'famiglie'],
            level: 'intermedia',
            estimatedMinutes: 8,
            summary: 'Come tutelare una persona non più autonoma nelle decisioni legali e patrimoniali.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'L\'Amministratore di Sostegno (AdS) è una figura nominata dal Giudice Tutelare per affiancare o sostituire una persona che, per infermità o menomazione, non può provvedere ai propri interessi. È uno strumento meno rigido dell\'interdizione.',
            prerequisites: ['Stato di fragilità o incapacità del familiare', 'Certificazione medica che attesti la condizione'],
            whenToDo: 'Quando l\'anziano non è più in grado di gestire il conto in banca, firmare contratti o prendere decisioni sanitarie consapevoli.',
            doNow: [
                'Presenta un ricorso al Giudice Tutelare presso il Tribunale di residenza del familiare.',
                'Il ricorso può essere presentato anche senza avvocato dai familiari stretti.',
                'Indica nel ricorso i motivi e gli atti per i quali è necessaria l\'assistenza.',
                'Partecipa all\'udienza in cui il Giudice incontra l\'interessato (anche a domicilio se necessario).',
                'Dopo il giuramento, l\'AdS deve presentare ogni anno un rendiconto delle attività e delle spese al Tribunale.'
            ],
            steps: [
                'Presenta un ricorso al Giudice Tutelare presso il Tribunale di residenza del familiare.',
                'Il ricorso può essere presentato anche senza avvocato dai familiari stretti.',
                'Indica nel ricorso i motivi e gli atti per i quali è necessaria l\'assistenza.',
                'Partecipa all\'udienza in cui il Giudice incontra l\'interessato (anche a domicilio se necessario).',
                'Dopo il giuramento, l\'AdS deve presentare ogni anno un rendiconto delle attività e delle spese al Tribunale.'
            ],
            dontDo: [
                'Non usare i soldi dell\'assistito per spese personali dell\'amministratore: ogni spesa deve essere nell\'interesse del beneficiario.',
                'Non compiere atti di "straordinaria amministrazione" (es. vendere casa) senza l\'autorizzazione scritta del Giudice.',
                'Non pensare che l\'AdS tolga tutti i diritti: la persona mantiene la capacità per gli atti della vita quotidiana non indicati nel decreto.'
            ],
            commonErrors: [
                'Dimenticare di allegare i documenti medici al ricorso.',
                'Non tenere traccia di scontrini e fatture per il rendiconto annuale.',
                'Agire d\'impulso senza consultare il decreto di nomina.'
            ],
            askHelpWhen: [
                'Se ci sono conflitti tra fratelli/parenti sulla scelta dell\'amministratore.',
                'Se la gestione del patrimonio diventa molto complessa (es. eredità, debiti).'
            ],
            whoCanHelp: [
                'Ufficio del Giudice Tutelare (Volontaria Giurisdizione)',
                'Servizi Sociali del Comune',
                'Associazioni per i diritti degli anziani'
            ],
            whereToDo: 'Tribunale (Ufficio Volontaria Giurisdizione).',
            timeToComplete: '30-60 minuti per la domanda, 3-6 mesi per la nomina.',
            practicalDisclaimer: 'L\'incarico è solitamente gratuito, salvo il rimborso delle spese documentate o un\'equa indennità decisa dal Giudice.',
            sources: [
                {
                    title: 'Amministratore di Sostegno',
                    organization: 'Ministero della Giustizia',
                    url: 'https://www.giustizia.it/',
                    type: 'official',
                    usedFor: 'Informazioni legali e modulistica.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Ricorso compilato',
                'Certificati medici allegati',
                'Udienza fissata',
                'Decreto di nomina ricevuto',
                'Rendiconto annuale segnato'
            ],
            relatedGlossaryTerms: ['Giudice Tutelare', 'Rendiconto', 'Capacità di agire']
        },
        {
            id: 'truffe-anziani-protezione',
            slug: 'truffe-agli-anziani-prevenzione',
            title: 'Truffe agli anziani',
            mainEntity: 'Polizia di Stato',
            category: 'anziani',
            audience: ['anziani', 'caregiver'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Come riconoscere e prevenire i raggiri più comuni, sia fisici che telefonici.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Le truffe agli anziani sfruttano spesso l\'emotività o la gentilezza. Conoscere le tecniche dei truffatori (finto tecnico, finto incidente, finto nipote) è la prima barriera difensiva. La regola d\'oro è: diffidare e verificare sempre con una persona di fiducia.',
            prerequisites: ['Sospetto di una richiesta anomala'],
            whenToDo: 'Sempre, come prevenzione, o immediatamente se si riceve una visita o chiamata sospetta.',
            doNow: [
                'Non aprire la porta a sconosciuti che sostengono di dover controllare contatori o rimborsare soldi.',
                'Se ricevi una chiamata su un parente in difficoltà, riattacca e chiama tu direttamente il parente al suo numero abituale.',
                'Non consegnare mai denaro o gioielli a nessuno che si presenta a casa, anche se dice di essere mandato da enti ufficiali o figli.',
                'Installa un sistema di visualizzazione del chiamante sul telefono fisso (se disponibile).',
                'In caso di dubbio, chiama subito il 112 per una verifica.'
            ],
            steps: [
                'Non aprire la porta a sconosciuti che sostengono di dover controllare contatori o rimborsare soldi.',
                'Se ricevi una chiamata su un parente in difficoltà, riattacca e chiama tu direttamente il parente al suo numero abituale.',
                'Non consegnare mai denaro o gioielli a nessuno che si presenta a casa, anche se dice di essere mandato da enti ufficiali o figli.',
                'Installa un sistema di visualizzazione del chiamante sul telefono fisso (se disponibile).',
                'In caso di dubbio, chiama subito il 112 per una verifica.'
            ],
            dontDo: [
                'Non dare informazioni sensibili al telefono (codici bancari, se vivi da solo, orari di uscita).',
                'Non sentirti in colpa se sembri "scortese" chiudendo la porta o il telefono: la tua sicurezza viene prima.',
                'Non vergognarti se sei stato truffato: denuncia subito per aiutare altri a non cadere nello stesso errore.'
            ],
            commonErrors: [
                'Credere alla divisa: a volte i truffatori usano finti abiti da forze dell\'ordine.',
                'Pensare che i tecnici delle aziende (luce/gas) passino senza preavviso a chiedere soldi (non lo fanno mai).',
                'Agire d\'impulso per l\'ansia causata da una notizia falsa.'
            ],
            askHelpWhen: [
                'Se qualcuno insiste per entrare in casa.',
                'Se hai dato soldi o dati e ti accorgi dell\'errore.'
            ],
            whoCanHelp: [
                'Carabinieri / Polizia di Stato (112)',
                'Parenti e Vicini di casa',
                'Associazioni Anziani del territorio'
            ],
            whereToDo: 'A casa propria.',
            timeToComplete: 'Continuativo (prevenzione).',
            practicalDisclaimer: 'Le forze dell\'ordine non chiedono mai denaro per risolvere pratiche o incidenti.',
            sources: [
                {
                    title: 'Truffe agli anziani: consigli della Polizia',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/356',
                    type: 'official',
                    usedFor: 'Vademecum antitruffa.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Spioncino della porta usato',
                'Numero del nipote chiamato per verifica',
                'Nessun dato dato al telefono',
                'Tecnici sconosciuti non fatti entrare',
                'Numero 112 memorizzato'
            ],
            relatedGlossaryTerms: ['Ingegneria Sociale', 'Finto tecnico', 'Riconoscimento chiamante']
        },
        {
            id: 'farmaci-fascicolo-sanitario',
            slug: 'fascicolo-sanitario-e-farmaci-anziani',
            title: 'Farmaci e fascicolo sanitario',
            mainEntity: 'Regione',
            category: 'anziani',
            audience: ['caregiver', 'anziani'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Come gestire le ricette elettroniche, consultare i referti e monitorare le terapie online.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Il Fascicolo Sanitario Elettronico (FSE) raccoglie tutta la storia clinica del paziente. Per un anziano, il caregiver può accedere (tramite delega) per scaricare ricette, prenotare visite e controllare l\'esito degli esami senza spostarsi da casa.',
            prerequisites: ['Delega al Fascicolo Sanitario attivata', 'SPID/CIE del caregiver'],
            whenToDo: 'Dopo una visita medica o quando serve una ricetta ripetitiva per farmaci cronici.',
            doNow: [
                'Accedi al portale FSE della tua Regione.',
                'Verifica nella sezione "Ricette" la presenza del NRE (Numero Ricetta Elettronica).',
                'Mostra il codice a barre della ricetta in farmacia direttamente dallo smartphone.',
                'Consulta la sezione "Referti" per scaricare i risultati delle analisi in PDF.',
                'Attiva le notifiche via SMS o email per essere avvisato quando viene caricato un nuovo documento.'
            ],
            steps: [
                'Accedi al portale FSE della tua Regione.',
                'Verifica nella sezione "Ricette" la presenza del NRE (Numero Ricetta Elettronica).',
                'Mostra il codice a barre della ricetta in farmacia direttamente dallo smartphone.',
                'Consulta la sezione "Referti" per scaricare i risultati delle analisi in PDF.',
                'Attiva le notifiche via SMS o email per essere avvisato quando viene caricato un nuovo documento.'
            ],
            dontDo: [
                'Non dimenticare che per alcuni farmaci (es. stupefacenti o particolari terapie) serve ancora la ricetta cartacea rossa o bianca.',
                'Non ignorare il consenso alla consultazione: senza, i medici che ti curano non vedono la tua storia clinica, tranne in un’emergenza grave in cui non puoi rispondere.'
            ],
            commonErrors: [
                'Cercare referti di strutture private non convenzionate (spesso non caricano i dati sul FSE).',
                'Confondere il FSE nazionale con quello regionale (bisogna usare quello della Regione di residenza).',
                'Non aggiornare il numero di telefono per gli avvisi.'
            ],
            askHelpWhen: [
                'Se la delega non risulta attiva nonostante la procedura fatta.',
                'Se mancano referti importanti di strutture pubbliche.'
            ],
            whoCanHelp: [
                'Ufficio Scelta e Revoca della ASL',
                'Medico di Medicina Generale',
                'Assistenza tecnica portale regionale'
            ],
            whereToDo: 'Online sul portale sanitario regionale o app dedicata (es. Salute Lazio, Fascicolo Sanitario Lombardia).',
            timeToComplete: '10 minuti.',
            practicalDisclaimer: 'Il FSE è un diritto gratuito di ogni cittadino assistito dal Servizio Sanitario Nazionale.',
            sources: [
                {
                    title: 'Fascicolo Sanitario Elettronico',
                    organization: 'Ministero della Salute',
                    url: 'https://www.fascicolosanitario.gov.it/',
                    type: 'official',
                    usedFor: 'Informazioni generali e collegamenti regionali.',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Domande frequenti sul Fascicolo sanitario elettronico',
                    organization: 'Garante per la protezione dei dati personali',
                    url: 'https://www.garanteprivacy.it/faq/fascicolo-sanitario',
                    type: 'official',
                    usedFor: 'Consenso, oscuramento e chi non può accedere',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Informativa sul Fascicolo sanitario elettronico',
                    organization: 'Ministero della Salute',
                    url: 'https://www.fascicolosanitario.gov.it/portale/documents/20118/43997/All1_FSE_ModelloInformativa.pdf/3b4164bc-fc74-449f-5215-576805f319d4',
                    type: 'official',
                    usedFor: 'Accesso in emergenza e deleghe',
                    lastCheckedAt: '2026-12-23',
                }
            ],
            faqs: [
                {
                    q: 'Non ho dato il consenso: il pronto soccorso può aprire il fascicolo?',
                    a: 'Sì, se non sei in grado di rispondere e c’è un rischio grave e immediato. Vede prima il riassunto scritto dal medico di famiglia e, se serve, il resto, ma mai i documenti che hai oscurato.',
                },
                {
                    q: 'Quante persone posso delegare al mio Fascicolo sanitario?',
                    a: 'Fino a tre, anche fuori dalla famiglia. La delega dura due anni, si può rinnovare e puoi toglierla quando vuoi. Decidi tu se far vedere solo i documenti o permettere tutto.',
                },
                {
                    q: 'Posso nascondere un referto agli altri medici?',
                    a: 'Sì, si chiama oscuramento: lo vedi solo tu e chi lo ha scritto. Gli altri medici non sanno che hai nascosto qualcosa, e puoi ripensarci in ogni momento.',
                },
                {
                    q: 'Il datore di lavoro o l’assicurazione possono vedere il mio Fascicolo?',
                    a: 'No. Sono esclusi anche i periti e i medici che valutano l’idoneità al lavoro.',
                },
            ],
            checklist: [
                'Accesso portale regionale fatto',
                'Consenso consultazione prestato',
                'Delega caregiver verificata',
                'Ricetta elettronica individuata',
                'Notifiche referti attivate'
            ],
            relatedGlossaryTerms: ['NRE (Numero Ricetta Elettronica)', 'FSE', 'Consenso informato']
        },
        {
            id: 'organizzare-documenti-familiare',
            slug: 'come-organizzare-documenti-familiare-fragile',
            title: 'Come organizzare documenti di un familiare fragile',
            mainEntity: 'Comune / ASL',
            category: 'anziani',
            audience: ['caregiver'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Consigli pratici per creare un archivio ordinato di documenti medici, legali e amministrativi.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Gestire un familiare anziano comporta una mole enorme di carta e dati digitali. Organizzare tutto in modo logico permette di risparmiare tempo nelle emergenze e di non perdere scadenze importanti per bonus o tutele.',
            prerequisites: ['Cartelle fisiche o spazio cloud sicuro'],
            whenToDo: 'Appena si inizia il percorso di assistenza o in un momento di calma.',
            doNow: [
                'Crea tre sezioni principali: Salute (referti, esenzioni), Amministrazione (pensione, utenze, tasse), Legale (documenti identità, deleghe, AdS).',
                'Digitalizza i documenti più importanti (es. verbali invalidità) e caricali su un cloud protetto.',
                'Prepara una "Scheda di Emergenza" con patologie, allergie e farmaci assunti da tenere sempre nel portafoglio dell\'anziano.',
                'Segna in un calendario condiviso tutte le scadenze (rinnovo documenti, visite, bollo auto, scadenze bonus).',
                'Crea un elenco dei contatti utili (medico, farmacia, numeri emergenza) da appendere in casa.'
            ],
            steps: [
                'Crea tre sezioni principali: Salute (referti, esenzioni), Amministrazione (pensione, utenze, tasse), Legale (documenti identità, deleghe, AdS).',
                'Digitalizza i documenti più importanti (es. verbali invalidità) e caricali su un cloud protetto.',
                'Prepara una "Scheda di Emergenza" con patologie, allergie e farmaci assunti da tenere sempre nel portafoglio dell\'anziano.',
                'Segna in un calendario condiviso tutte le scadenze (rinnovo documenti, visite, bollo auto, scadenze bonus).',
                'Crea un elenco dei contatti utili (medico, farmacia, numeri emergenza) da appendere in casa.'
            ],
            dontDo: [
                'Non tenere solo copie digitali: alcuni uffici richiedono ancora gli originali (specialmente i verbali cartacei vecchi).',
                'Non condividere password o documenti sensibili su gruppi WhatsApp non sicuri.',
                'Non buttare via documenti senza aver controllato i tempi di prescrizione.'
            ],
            commonErrors: [
                'Dimenticare dove si è messo l\'originale del verbale di invalidità (fondamentale per ogni pratica).',
                'Non aggiornare la lista dei farmaci dopo un cambio di terapia.',
                'Tenere i documenti in luoghi umidi o poco accessibili.'
            ],
            askHelpWhen: [
                'Se la mole di documenti diventa ingestibile.',
                'Se devi ricostruire la storia contributiva per la pensione.'
            ],
            whoCanHelp: [
                'Associazioni di caregiver',
                'Servizi di assistenza domiciliare',
                'Patronati (per la parte previdenziale)'
            ],
            whereToDo: 'A casa, in un angolo dedicato all\'ufficio familiare.',
            timeToComplete: '2-3 ore per l\'impostazione iniziale.',
            practicalDisclaimer: 'Un archivio ordinato riduce drasticamente lo stress del caregiver nei momenti critici.',
            sources: [
                {
                    title: 'Guida per i Caregiver Familiari',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/',
                    type: 'official',
                    usedFor: 'Suggerimenti organizzativi.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Cartelle per argomenti create',
                'Scheda emergenza compilata',
                'Verbali invalidità digitalizzati',
                'Calendario scadenze attivo',
                'Numeri utili appesi in cucina'
            ],
            relatedGlossaryTerms: ['Caregiver', 'Digitalizzazione', 'Scheda di emergenza']
        },
        {
            id: 'servizi-sociali-comunali-anziani',
            slug: 'numeri-utili-e-servizi-sociali-anziani',
            title: 'Servizi sociali per anziani: a chi chiedere aiuto',
            mainEntity: 'Comune',
            category: 'anziani',
            audience: ['caregiver', 'anziani'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Quali aiuti può chiedere una persona anziana al Comune e al Punto unico di accesso, come prenotare il colloquio e che cosa portare.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'I servizi sociali del Comune aiutano le persone anziane a casa: assistenza domiciliare, pasti, trasporto e telesoccorso. Si parte da un colloquio con l’assistente sociale. Quando servono anche cure, il punto di riferimento è il PUA, nelle Case della comunità.',
            prerequisites: ['Residenza nel Comune', 'ISEE ordinario (spesso richiesto per le tariffe)'],
            whenToDo: 'Quando l\'anziano vive solo e ha bisogno di aiuto per le pulizie, i pasti o il trasporto per visite mediche.',
            doNow: [
                'Cerca sul sito del tuo Comune la voce «Servizi sociali» e il numero del segretariato sociale.',
                'Chiedi dov’è il PUA, il Punto unico di accesso: ha sede nelle Case della comunità e unisce servizi sociali e sanitari.',
                'Prenota un colloquio con l’assistente sociale della tua zona.',
                'Chiedi quali servizi ci sono da te: aiuto a domicilio, pasti, trasporto, telesoccorso, contributi per chi assiste.',
                'Porta l’ISEE: spesso decide quanto paghi.',
            ],
            steps: [
                'Cerca sul sito del tuo Comune la voce «Servizi sociali» e il numero del segretariato sociale.',
                'Chiedi dov’è il PUA, il Punto unico di accesso: ha sede nelle Case della comunità e unisce servizi sociali e sanitari.',
                'Prenota un colloquio con l’assistente sociale della tua zona.',
                'Chiedi quali servizi ci sono da te: aiuto a domicilio, pasti, trasporto, telesoccorso, contributi per chi assiste.',
                'Porta l’ISEE: spesso decide quanto paghi.',
            ],
            dontDo: [
                'Non vergognarti di chiedere aiuto: i servizi sociali sono un diritto e una risorsa della comunità.',
                'Non aspettare l\'emergenza assoluta: le graduatorie per l\'assistenza domiciliare possono essere lunghe.'
            ],
            commonErrors: [
                'Pensare che i servizi siano solo per chi è in povertà estrema (molti servizi sono aperti a tutti con tariffe legate all\'ISEE).',
                'Non sapere che esiste il "Pronto Intervento Sociale" per le emergenze fuori orario ufficio.'
            ],
            askHelpWhen: [
                'Se l\'anziano è a rischio isolamento sociale.',
                'Se il caregiver è sull\'orlo del burnout e ha bisogno di un sollievo.'
            ],
            whoCanHelp: [
                'Assistente sociale del Comune',
                'PUA (Punto unico di accesso), nelle Case della comunità',
                'Centri anziani',
            ],
            whereToDo: 'Municipio o sportello sociale territoriale.',
            timeToComplete: '15 minuti per la ricerca contatti, 1 ora per il colloquio.',
            practicalDisclaimer: 'Ogni Comune ha un proprio regolamento e tipi di servizi differenti.',
            sources: [
                {
                    title: 'Punti unici di accesso e valutazione (decreto legislativo 29/2024, articolo 27)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2024-03-15;29~art27',
                    type: 'official',
                    usedFor: 'Chi accede al PUA e come',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Prestazione Universale per anziani non autosufficienti',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.decreto-anziani-prestazione-universale.html',
                    type: 'official',
                    usedFor: 'Requisiti, importo e durata',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            checklist: [
                'Numero dei servizi sociali trovato',
                'ISEE aggiornato',
                'Chiesta l’assistenza a domicilio',
                'Chiesti pasti e trasporto',
                'Chiesto il telesoccorso',
            ],
            relatedGlossaryTerms: ['SAD (Servizio Assistenza Domiciliare)', 'PUA', 'Telesoccorso'],
            faqs: [
                {
                    q: 'Meglio il Comune o il PUA?',
                    a: 'Se serve un aiuto pratico in casa comincia dal Comune. Se ci sono anche malattie croniche e perdita di autonomia, chiedi al medico di famiglia di indirizzarti al PUA, dove i bisogni sociali e sanitari si valutano insieme.',
                },
                {
                    q: 'Si paga?',
                    a: 'Dipende dal Comune e dal servizio: molti chiedono una quota legata all’ISEE. Chiedi le tariffe al colloquio.',
                },
                {
                    q: 'Ci sono aiuti in denaro per chi ha più di 80 anni?',
                    a: 'C’è la Prestazione Universale dell’INPS: 850 euro al mese per pagare l’assistenza, oltre all’accompagnamento. Serve un ISEE sociosanitario fino a 6.000 euro e un bisogno di assistenza gravissimo. La legge la prevede fino al 31 dicembre 2026: per il 2027 controlla la scheda INPS.',
                },
            ],
        },
        {
            id: 'cedolino-pensione-inps-anziani',
            slug: 'come-leggere-il-cedolino-pensione-inps',
            title: 'Cedolino pensione INPS: come leggerlo voce per voce',
            category: 'anziani',
            audience: ['anziani', 'caregiver'],
            level: 'base',
            estimatedMinutes: 8,
            estimatedCosts: 'Gratis',
            mainEntity: 'INPS',
            summary: 'Si legge online con SPID o CIE: confronta lordo e netto e controlla le trattenute. Gennaio 2027: pagamento previsto il 4 alle Poste, il 5 in banca.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            synthesis: 'Il cedolino mostra quanto ricevi e perché l\'importo cambia: lordo, trattenute (imposte, addizionali, conguagli, recuperi) e netto. Non è la Certificazione Unica.',
            whenToDo: 'Ogni mese, soprattutto a gennaio e marzo, quando l\'importo cambia spesso.',
            whereToDo: 'Sito INPS (MyINPS), anche da smartphone, con SPID, CIE o CNS.',
            timeToComplete: '5–10 minuti.',
            whatToPrepare: [
                'SPID, CIE o CNS (oppure la delega, se aiuti un familiare)',
                'Il cedolino del mese precedente, per confrontare',
                'Le coordinate di accredito attuali',
            ],
            doNow: [
                'Apri il cedolino dell\'ultimo mese',
                'Controlla netto, trattenute e data di pagamento',
            ],
            steps: [
                'Entra nel servizio «Cedolino della pensione» sul sito INPS (anche da smartphone) con SPID, CIE, CNS o eIDAS. Da MyINPS puoi anche attivare l\'invio gratuito via email.',
                'Scegli il mese e confronta «Pensione lorda» e «Importo netto del pagamento»: la differenza sono le trattenute.',
                'Leggi le voci fiscali: IRPEF, addizionali regionale e comunale «a debito» (di regola 11 rate, da gennaio a novembre), acconto dell\'addizionale comunale (9 rate, da marzo a novembre) ed eventuale «Conguaglio IRPEF a debito».',
                'Controlla le altre voci: «Recupero indebiti» (somme pagate in più), «Recupero obbligatorio» (di norma un pignoramento), «Trattenuta obbligatoria» (per esempio la cessione del quinto), «Contributo associativo» (sindacato).',
                'Controlla data e modalità di pagamento. In gennaio si paga il secondo giorno bancabile: nel 2027 il 4 alle Poste e il 5 in banca, salvo modifiche della legge di bilancio.',
                'Per cambiare conto usa solo il servizio INPS «Cambiare le coordinate di accredito della pensione», mai un link arrivato via SMS o email.',
            ],
            dontDo: [
                'Non dare PIN, password, codici OTP o IBAN a chi chiama o scrive dicendo di essere l\'INPS',
                'Non cliccare link in SMS o email su dati da confermare o rimborsi: l\'INPS non li invia',
                'Non usare le credenziali del pensionato: chi aiuta usa la delega',
            ],
            commonErrors: [
                'Confondere il cedolino mensile con la Certificazione Unica',
                'Guardare solo il netto e non le voci: addizionali e conguagli spiegano molte differenze',
                'Non guardare l\'anno scritto accanto alla voce: può riferirsi all\'anno precedente',
            ],
            ifYouHaveProblems: [
                'Un recupero che non capisci: leggi la comunicazione INPS, controlla «Visualizzazione indebiti» e, se non torna, rivolgiti a un Patronato',
                'La pensione non è arrivata: controlla le coordinate di accredito e chiama il Contact Center',
                'Pensi di aver dato dati a un truffatore: cambia le credenziali, avvisa la banca e denuncia',
            ],
            askHelpWhen: [
                'Trovi trattenute che non riconosci',
                'Un familiare non riesce più a usare i servizi online: valuta la delega o, se serve, l\'amministratore di sostegno',
            ],
            whoCanHelp: [
                'Contact Center INPS: 803 164 da rete fissa, 06 164 164 da cellulare',
                'Patronati',
                'Sede INPS su appuntamento',
            ],
            officialLinksV2: [
                {
                    sourceId: 'inpsCedolinoPensioneProcedura',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.cedolino-della-pensione-50615.cedolino-della-pensione.html',
                    useWhen: 'Consultare il cedolino',
                    beforeOpening: ['SPID, CIE, CNS o delega INPS'],
                },
                {
                    sourceId: 'delegaInps',
                    useWhen: 'Se se ne occupa un familiare',
                    beforeOpening: [],
                },
                {
                    sourceId: 'inpsFascicoloPrevidenziale',
                    useWhen: 'Certificazione Unica e altri servizi',
                    beforeOpening: ['SPID, CIE o CNS'],
                },
            ],
            sources: [
                {
                    title: 'Pensionati: il cedolino di pensione di gennaio 2027',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.12.pensionati-il-cedolino-di-pensione-di-gennaio-2027.html',
                    type: 'official',
                    usedFor: 'Consultazione, pagamento 2027, contanti, rivalutazione, conguagli',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'Il cedolino di giugno 2026: le trattenute sulla pensione',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.05.pensionati-il-cedolino-di-pensione-di-giugno-2026.html',
                    type: 'official',
                    usedFor: 'Voci del cedolino',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'Cedolino della pensione (scheda del servizio)',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.cedolino-della-pensione-50615.cedolino-della-pensione.html',
                    type: 'official',
                    usedFor: 'Servizio online',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'Delega dell\'identità digitale',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.delega-dell-identit-digitale-per-accedere-ai-servizi-online.html',
                    type: 'official',
                    usedFor: 'Accesso di un familiare',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'Smishing con AI: attacchi e truffe sempre più pericolosi',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.08.smishing-con-ai-attacchi-e-truffe-diventano-sempre-pi-pericolosi.html',
                    type: 'official',
                    usedFor: 'Messaggi falsi',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'Guida ai servizi telefonici automatici',
                    organization: 'INPS',
                    url: 'https://www.inps.it/content/dam/inps-site/pdf/contatti/INPS_servizi_automatici_guida_120226.pdf',
                    type: 'official',
                    usedFor: 'Cedolino per posta chiamando il Contact Center',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'D.P.R. 322/1998, art. 4: Certificazione Unica',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1998-07-22;322~art4',
                    type: 'official',
                    usedFor: 'Consegna della CU entro il 16 marzo',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'Fascicolo previdenziale del cittadino',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.fascicolo-previdenziale-del-cittadino-50865.fascicolo-previdenziale-del-cittadino.html',
                    type: 'official',
                    usedFor: 'Cedolino e servizi del pensionato',
                    lastCheckedAt: '2026-12-21',
                },
            ],
            checklist: [
                'Cedolino aperto dal sito ufficiale INPS',
                'Lordo, netto e trattenute controllati',
                'Data e modalità di pagamento controllate',
                'Coordinate di accredito corrette',
                'Delega attivata se ti aiuta un familiare',
            ],
            relatedLessons: ['delega-digitale', 'truffe-anziani-protezione', 'organizzare-documenti-familiare'],
            faqs: [
                {
                    q: 'Quando viene pagata la pensione nel 2027?',
                    a: 'Calendario INPS (valuta): 4 gennaio alle Poste e 5 in banca, 1° febbraio, 1° marzo, 1° aprile, 3 maggio, 1° giugno, 1° luglio, 2 agosto, 1° settembre, 1° ottobre, 2 novembre, 1° dicembre. Per gennaio sono possibili modifiche con la legge di bilancio.',
                },
                {
                    q: 'Perché la pensione di gennaio 2027 è diversa?',
                    a: 'Si applica la rivalutazione provvisoria del 3,2% (in misura ridotta per le pensioni più alte). Nel cedolino ci sono anche IRPEF, addizionali ed eventuali conguagli del 2026: i rimborsi arrivano a gennaio; i debiti si recuperano a gennaio e febbraio, fino a novembre se la pensione annua non supera 18.000 € e il debito supera 100 €.',
                },
                {
                    q: 'Il cedolino serve per il 730?',
                    a: 'No: per la dichiarazione serve la Certificazione Unica. La CU 2027 va consegnata entro il 16 marzo 2027.',
                },
                {
                    q: 'Un familiare può vedere il cedolino?',
                    a: 'Sì, con la delega dell\'identità digitale INPS. Ogni persona può avere un solo delegato e un delegato può assistere al massimo tre persone (il limite non vale per tutori e amministratori di sostegno).',
                },
                {
                    q: 'Senza SPID né CIE come controllo la pensione?',
                    a: 'Chiama l\'803 164 (da fisso) o lo 06 164 164 (da cellulare), chiedi il «Cedolino» e indica il codice fiscale: il dettaglio arriva a casa per posta.',
                },
                {
                    q: 'Posso ritirare la pensione in contanti?',
                    a: 'Solo se l\'importo complessivo non supera 1.000 € netti. Oltre serve un conto da indicare all\'INPS.',
                },
                {
                    q: 'Perché non vedo la trattenuta IRPEF?',
                    a: 'Se le detrazioni sono pari o superiori all\'imposta dovuta, la trattenuta non viene applicata.',
                },
            ],
        }
    ]
};
