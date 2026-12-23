import { Module } from '@/types';

export const modulo_10_lavoro_disoccupazione: Module = {
    id: 'modulo-10-lavoro-disoccupazione',
    lastUpdated: '2026-12-21',
    title: 'Lavoro e Disoccupazione',
    description: 'Guida ai principali servizi digitali legati al mondo del lavoro, al sostegno al reddito e alla cessazione dei rapporti lavorativi.',
    category: 'lavoro',
    difficulty: 'base',
    icon: 'Briefcase',
    themeColor: 'accent-green',
    lessons: [
        {
            id: 'naspi-domanda',
            slug: 'come-fare-domanda-naspi',
            title: 'Come fare domanda NASpI',
            mainEntity: 'INPS',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 20,
            summary: 'Guida passo dopo passo per richiedere l\'indennità di disoccupazione all\'INPS dopo la perdita del lavoro.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-14',
            prerequisites: [
                'Perdita involontaria del lavoro (licenziamento o scadenza contratto)',
                'Almeno 13 settimane di contributi negli ultimi 4 anni',
                'Credenziali SPID, CIE o CNS'
            ],
            whatToPrepare: [
                'Codice Fiscale',
                'IBAN per l\'accredito (intestato o cointestato)',
                'Ultimo contratto di lavoro o lettera di licenziamento',
                'Buste paga degli ultimi mesi (per sicurezza)'
            ],
            estimatedCosts: 'Gratuito',
            timeToComplete: '20-30 minuti',
            steps: [
                'Accedi al sito INPS tramite SPID, CIE o CNS',
                'Cerca il servizio "NASpI: indennità mensile di disoccupazione"',
                'Seleziona "Nuova domanda" e verifica i tuoi dati anagrafici',
                'Compila i campi relativi all\'ultimo rapporto di lavoro',
                'Inserisci l\'IBAN per ricevere il pagamento',
                'Dichiara se percepisci altre indennità o redditi',
                'Invia la domanda e scarica la ricevuta di protocollo. Dal 2026, se chiedi l’anticipo per avvio attività, l’erogazione è in due rate (70% e 30%) secondo la legge di Bilancio 2026.',
            ],
            officialLinksV2: [
                {
                    sourceId: 'naspiDomanda',
                    useWhen: 'Per iniziare direttamente la compilazione della domanda online',
                    beforeOpening: ['Assicurati di avere lo SPID a portata di mano', 'Tieni pronto il tuo IBAN']
                },
                {
                    sourceId: 'naspiServizio',
                    useWhen: 'Per leggere tutti i dettagli normativi e i requisiti completi',
                    beforeOpening: ['Utile se hai dubbi sui requisiti contributivi']
                }
            ],
            commonErrors: [
                'Inviare la domanda prima dell\'ultimo giorno di lavoro (va fatta DOPO)',
                'Sbagliare l\'IBAN (l\'accredito fallirà)',
                'Dimenticare di inserire i redditi presunti se si ha una Partita IVA aperta'
            ],
            dontDo: [
                'Non aspettare oltre i 68 giorni dalla fine del lavoro: perderesti il diritto',
                'Non chiudere il conto corrente indicato prima di aver ricevuto i pagamenti'
            ],
            ifYouHaveProblems: [
                'Contatta il Contact Center INPS al numero 803 164',
                'Rivolgiti a un Patronato per assistenza gratuita nella compilazione'
            ],
            checklist: [
                'Ho controllato di avere almeno 13 settimane di contributi; se mi sono dimesso nei 12 mesi prima del licenziamento, ho 13 settimane versate dopo le dimissioni',
                'Ho inserito l\'IBAN correttamente',
                'Ho scaricato la ricevuta con il numero di protocollo',
                'So che la domanda vale già come DID e che entro 15 giorni devo andare al Centro per l\'impiego per il patto di servizio'
            ],
            faqs: [
                { q: 'Entro quando va fatta la domanda NASpI?', a: 'Hai 68 giorni di tempo dalla data di cessazione del rapporto di lavoro. Se la fai entro l’ottavo giorno, la NASpI spetta dall’ottavo giorno dopo la fine del lavoro; se la fai più tardi, dal giorno successivo alla domanda.' },
                { q: 'Cosa succede se trovo un nuovo lavoro?', a: 'Se il lavoro è breve (sotto i 6 mesi) la NASpI viene sospesa. Se superi certi limiti di reddito o durata, decade. Va sempre comunicato all\'INPS tramite NASpI-COM.' },
                { q: 'La NASpI vale per i dipendenti pubblici?', a: 'No, la NASpI è per i lavoratori del settore privato con contratto subordinato. I dipendenti pubblici a tempo indeterminato non ne hanno diritto.' },
                { q: 'Mi sono dimesso e poi mi hanno licenziato: ho diritto alla NASpI?', a: 'Dipende. Se ti eri dimesso da un contratto a tempo indeterminato nei 12 mesi prima del licenziamento, servono almeno 13 settimane di contributi maturate dopo quelle dimissioni. La regola non si applica, per esempio, alle dimissioni per giusta causa o nel periodo protetto di maternità e paternità (L. 207/2024, Circolare INPS 98/2025).' }
            ],
            relatedLessons: ['naspi-stato-controllo', 'naspi-com-variazioni', 'did-procedura-online'],
            sources: [
                {
                    title: 'NASpI: indennità mensile di disoccupazione',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html',
                    type: 'official',
                    usedFor: 'Requisiti, 13 settimane, 68 giorni, DID',
                    lastCheckedAt: '2026-08-14',
                },
                {
                    title: 'NASpI — scheda istituzionale',
                    organization: 'Ministero del Lavoro',
                    url: 'https://lavoro.gov.it/temi-e-priorita/ammortizzatori-sociali/focus-on/indennita-disoccupazione/naspi/pagine/naspi',
                    type: 'official',
                    usedFor: 'Requisiti e misura dell’indennità',
                    lastCheckedAt: '2026-08-14',
                },
            ]
        },
        {
            id: 'naspi-stato-controllo',
            slug: 'come-controllare-stato-naspi',
            title: 'Come controllare lo stato della NASpI',
            mainEntity: 'INPS',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Entra con SPID, CIE o CNS nel servizio NASpI di INPS e guarda lo stato della domanda: in lavorazione, accolta o respinta. È gratis.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            question: 'Dove vedo se la NASpI è stata accolta e quando mi pagano?',
            synthesis: 'Lo stato si vede in "Consultazione domande", nel servizio NASpI del sito INPS. Quando la domanda è definita, INPS invia una lettera con l\'esito e un SMS che ti invita a controllare MyINPS. Per il primo pagamento non c\'è una data fissa ufficiale: il termine ordinario per decidere è di 30 giorni.',
            whenToDo: 'Dopo aver inviato la domanda e ogni volta che ricevi un SMS o una lettera dell\'INPS.',
            whereToDo: 'Online (sito INPS, area MyINPS) o con l\'app INPS Mobile; in alternativa Contact Center o patronato.',
            estimatedCosts: 'Gratuito',
            timeToComplete: '5 minuti',
            prerequisites: ['Aver compilato o inviato la domanda di NASpI', 'SPID, CIE o CNS'],
            whatToPrepare: [
                'Le tue credenziali SPID, la CIE o la CNS',
                'Il numero di protocollo della domanda (è sulla ricevuta), utile se contatti l\'INPS'
            ],
            steps: [
                'Vai su inps.it, cerca "NASpI" e apri la scheda "NASpI: indennità mensile di disoccupazione"',
                'Premi "Utilizza il servizio" ed entra con SPID, CIE o CNS',
                'Apri "Consultazione domande": per ogni domanda vedi data di invio, protocollo, data di cessazione, stato e azioni',
                'Leggi la colonna "Stato": Bozza (salvata ma non inviata), in lavorazione, Accolta in pagamento oppure Respinta',
                'Se è "Accolta in pagamento", apri il "Dettaglio pagamento" (pulsante con il simbolo dell\'euro) per importo, durata e calcolo',
                'Controlla le notifiche di MyINPS e la "Cassetta postale online": lì trovi la lettera con l\'esito o la richiesta di documenti'
            ],
            officialLinksV2: [
                {
                    sourceId: 'naspiServizio',
                    label: 'NASpI: scheda e servizio online',
                    useWhen: 'Per vedere lo stato della domanda, l\'esito e il dettaglio dei pagamenti',
                    beforeOpening: ['SPID, CIE o CNS']
                },
                {
                    sourceId: 'naspiCom',
                    label: 'NASpI-Com: invio comunicazioni',
                    useWhen: 'Se inizi un lavoro o cambi residenza, domicilio, IBAN o reddito mentre hai la NASpI',
                    beforeOpening: ['SPID, CIE o CNS', 'I dati del cambiamento da comunicare']
                },
                {
                    sourceId: 'inpsRicorsiAmministrativi',
                    label: 'Ricorsi amministrativi INPS',
                    useWhen: 'Se la domanda è respinta e vuoi chiedere il riesame o presentare ricorso',
                    beforeOpening: ['La lettera con l\'esito', 'SPID o CNS']
                }
            ],
            preserveEvidence: [
                'Ricevuta della domanda con protocollo e data di invio',
                'Lettera con l\'esito (la trovi anche nella Cassetta postale online)',
                'Ricevute delle comunicazioni inviate con NASpI-Com'
            ],
            commonErrors: [
                'Lasciare la domanda in "Bozza": non è stata inviata e la NASpI va chiesta entro 68 giorni dalla cessazione',
                'Non aprire la lettera o le notifiche: se INPS chiede documenti puoi caricarli dalla colonna "Azioni"',
                'Non comunicare con NASpI-Com un nuovo lavoro, il reddito previsto o il cambio di residenza, domicilio o IBAN',
                'Dimenticare il Centro per l\'impiego: dopo la domanda hai 15 giorni per il patto di servizio'
            ],
            dontDo: [
                'Non cliccare link arrivati per SMS o email: entra sempre da inps.it o dall\'app INPS Mobile',
                'Non dare per scontato che "Respinta" sia la fine: leggi la motivazione e valuta riesame o ricorso'
            ],
            ifYouHaveProblems: [
                'La domanda resta "in lavorazione" oltre 30 giorni: scrivi con INPS Risponde, chiama il Contact Center o rivolgiti a un patronato',
                'È "Accolta in pagamento" ma non vedi l\'accredito: controlla il "Dettaglio pagamento" e che il conto o libretto sia intestato o cointestato a te',
                'È "Respinta": in genere hai 90 giorni dalla notifica per il ricorso, oppure puoi chiedere il riesame'
            ],
            whoCanHelp: [
                'Contact Center INPS: 803 164 (gratis da fisso) o 06 164 164 (da cellulare, a pagamento), lun-ven 8-20, sabato 8-14',
                'INPS Risponde (servizio online)',
                'Un patronato'
            ],
            checklist: [
                'La domanda risulta inviata (non è in "Bozza")',
                'Ho letto lo stato in "Consultazione domande"',
                'Ho controllato notifiche e Cassetta postale online',
                'Ho verificato l\'IBAN indicato per il pagamento',
                'Ho preso contatto con il Centro per l\'impiego'
            ],
            faqs: [
                { q: 'Che cosa significa "in lavorazione" sulla domanda NASpI?', a: 'La domanda è stata inviata ma INPS non l\'ha ancora definita. Il termine ordinario per decidere è di 30 giorni (in alcuni casi la legge può fissare termini diversi). Puoi caricare altri documenti dalla colonna "Azioni".' },
                { q: 'Che cosa significa "Accolta in pagamento"?', a: 'La domanda è stata accolta. Puoi aprire il "Dettaglio pagamento" e vedere importo mensile lordo, durata e dati usati per il calcolo.' },
                { q: 'Quando arriva il primo pagamento della NASpI?', a: 'INPS non indica una data fissa. La NASpI si paga ogni mese e spetta dall\'ottavo giorno dopo la fine del lavoro se fai domanda entro l\'ottavo giorno, altrimenti dal giorno dopo la domanda (per il licenziamento per giusta causa il riferimento è il trentottesimo giorno). Con malattia, maternità, infortunio o preavviso i giorni si contano dalla fine di quel periodo.' },
                { q: 'La NASpI di questo mese è più bassa: è normale?', a: 'Può esserlo: l\'indennità si riduce del 3% al mese dal primo giorno del sesto mese di fruizione (dall\'ottavo se avevi compiuto 55 anni quando hai presentato la domanda).' },
                { q: 'La domanda NASpI è stata respinta: che cosa posso fare?', a: 'Leggi la motivazione nella lettera. Puoi chiedere il riesame in autotutela o presentare ricorso amministrativo, online sul sito INPS o tramite patronato, in genere entro 90 giorni dalla notifica.' },
                { q: 'Posso sapere lo stato della NASpI per telefono?', a: 'Sì, al Contact Center INPS: 803 164 (gratis da fisso) o 06 164 164 (da cellulare, a pagamento). Per i dati personali serve il PIN telefonico, che generi in MyINPS nella sezione "Contatta INPS".' }
            ],
            relatedLessons: ['naspi-domanda', 'naspi-com-variazioni', 'cpi-iscrizione-guida'],
            sources: [
                {
                    title: 'NASpI: indennità mensile di disoccupazione (scheda INPS)',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html',
                    type: 'official',
                    usedFor: 'Decorrenza, pagamento mensile, termine di 30 giorni, riduzione del 3%, patto di servizio',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'NASpI/Dis-coll: invio domanda e consultazione (tutorial INPS)',
                    organization: 'INPS',
                    url: 'https://www.inps.it/content/dam/inps-site/pdf/allegati/INPS_Template_Tutorial%20del%20servizio_NASpI_Dis-coll_Consultazione_domande.pdf',
                    type: 'official',
                    usedFor: 'Accesso, colonne e stati della domanda, dettaglio pagamento e allegati',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Come verificare l\'esito della domanda NASpI e gli importi spettanti',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/dossier/la-naspi/come-verificare-l-esito-della-domanda-e-gli-importi-spettanti.html',
                    type: 'official',
                    usedFor: 'Esito, importo, durata, lettera, SMS e Cassetta postale online',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'NASpI: domande frequenti',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/dossier/la-naspi/faq---domande-frequenti-sulla-naspi.html',
                    type: 'official',
                    usedFor: 'Scadenza di 68 giorni e comunicazioni con NASpI-Com',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Ricorsi amministrativi INPS',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.ricorsi-amministrativi.html',
                    type: 'official',
                    usedFor: 'Ricorso entro 90 giorni e istanza di riesame',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Contact Center Multicanale INPS',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/sedi-e-contatti/contatti/contact-center-multicanale.html',
                    type: 'official',
                    usedFor: 'Numeri, orari e PIN telefonico',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'naspi-com-variazioni',
            slug: 'come-comunicare-variazioni-naspi',
            title: 'Come comunicare variazioni NASpI (NASpI-COM)',
            mainEntity: 'INPS',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Procedura per comunicare all\'INPS cambi di reddito, nuovi lavori o altre variazioni per non perdere la disoccupazione.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: [
                'Essere percettore di NASpI',
                'Nuovo evento da comunicare (es. inizio nuovo lavoro, reddito annuo presunto)'
            ],
            whatToPrepare: [
                'Dati del nuovo datore di lavoro',
                'Data inizio attività',
                'Reddito lordo previsto per l\'anno in corso'
            ],
            estimatedCosts: 'Gratuito',
            timeToComplete: '10 minuti',
            steps: [
                'Accedi al sito INPS',
                'Cerca il servizio "NASpI-COM"',
                'Seleziona "Invio comunicazione"',
                'Scegli il motivo della comunicazione (es. Attività lavorativa autonoma/subordinata)',
                'Inserisci i dati richiesti e il reddito presunto',
                'Invia la comunicazione e conserva la ricevuta'
            ],
            officialLinksV2: [
                {
                    sourceId: 'naspiCom',
                    useWhen: 'Per inviare la comunicazione obbligatoria di variazioni',
                    beforeOpening: ['Tieni pronto il contratto del nuovo lavoro o la stima del reddito']
                }
            ],
            commonErrors: [
                'Non comunicare l\'inizio di un lavoro a chiamata anche se di un solo giorno',
                'Sbagliare il calcolo del reddito presunto (meglio stare leggermente più alti)',
                'Inviare la comunicazione oltre i 30 giorni dall\'evento'
            ],
            dontDo: [
                'Non dimenticare di comunicare la Partita IVA anche se non produce reddito',
                'Non pensare che l\'INPS lo sappia già in automatico: la NASpI-COM è un obbligo del cittadino'
            ],
            ifYouHaveProblems: [
                'Se il sistema dà errore, prova a cambiare browser o usa l\'app INPS Mobile',
                'Chiedi supporto a un Patronato'
            ],
            checklist: [
                'Ho inviato la NASpI-COM entro 30 giorni',
                'Ho inserito il reddito lordo presunto',
                'Ho scaricato la ricevuta di invio'
            ],
            sources: [
                {
                    title: 'NASpI: indennità mensile di disoccupazione',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html',
                    type: 'official',
                    usedFor: 'Limiti di reddito, riduzione dell’indennità e scadenze',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Domande frequenti sulla NASpI',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/dossier/la-naspi/faq---domande-frequenti-sulla-naspi.html',
                    type: 'official',
                    usedFor: 'Partita IVA, lavoro occasionale e cambio IBAN',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Se apro la partita IVA perdo la NASpI?',
                    a: 'No, se prevedi di guadagnare al massimo 5.500 euro in un anno. Comunica il reddito previsto entro 30 giorni dall’inizio dell’attività: l’indennità si riduce dell’80% di quella cifra. Se non lo comunichi, la perdi.',
                },
                {
                    q: 'Il mio reddito è zero: devo comunicarlo lo stesso all’INPS?',
                    a: 'Sì, se hai la partita IVA, sei iscritto alla Gestione separata, artigiani o commercianti, oppure hai una carica in una società. Va fatto con la domanda o entro 30 giorni, e poi ogni anno entro il 31 gennaio.',
                },
                {
                    q: 'Devo comunicare all’INPS anche un lavoretto occasionale?',
                    a: 'Non se ti pagano con il Libretto Famiglia e resti entro 5.000 euro l’anno: in quel caso tieni la NASpI intera.',
                },
                {
                    q: 'Come cambio l’IBAN su cui ricevo la NASpI?',
                    a: 'Sempre con la NASpI-Com. Il conto deve essere intestato o cointestato a te; il vecchio modulo SR163 non serve più.',
                },
            ]
        },
        {
            id: 'dimissioni-telematiche-guida',
            slug: 'come-fare-dimissioni-telematiche',
            title: 'Come fare le dimissioni telematiche',
            mainEntity: 'Ministero del Lavoro',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'La procedura ufficiale per lasciare il posto di lavoro in modo corretto e legale.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            prerequisites: [
                'Rapporto di lavoro subordinato attivo nel settore privato',
                'Credenziali SPID o CIE'
            ],
            whatToPrepare: [
                'Codice Fiscale del datore di lavoro',
                'Email o PEC dell\'azienda',
                'Data di decorrenza (il giorno DOPO l\'ultimo giorno di lavoro)'
            ],
            estimatedCosts: 'Gratuito (online autonomamente)',
            timeToComplete: '15 minuti',
            steps: [
                'Accedi al portale "Servizi Lavoro" del Ministero del Lavoro tramite SPID/CIE',
                'Seleziona "Dimissioni Volontarie"',
                'Inserisci i tuoi dati e quelli del datore di lavoro (molti saranno precompilati)',
                'Indica la data di decorrenza delle dimissioni',
                'Specifica se si tratta di dimissioni volontarie o per giusta causa',
                'Invia il modulo: il sistema invierà automaticamente una PEC al datore e all\'Ispettorato'
            ],
            officialLinksV2: [
                {
                    sourceId: 'inpsHome',
                    label: 'Portale Servizi Lavoro',
                    url: 'https://servizi.lavoro.gov.it/',
                    useWhen: 'Per inviare ufficialmente le dimissioni online',
                    beforeOpening: ['Prendi nota del preavviso previsto dal tuo contratto']
                }
            ],
            commonErrors: [
                'Sbagliare la data di decorrenza (va inserito il primo giorno in cui NON sei più al lavoro)',
                'Non rispettare il periodo di preavviso (rischio trattenute in busta paga)',
                'Pensare che basti una lettera firmata a mano (non è valida per legge)'
            ],
            dontDo: [
                'Non rassegnare le dimissioni online se sei in maternità o hai figli sotto i 3 anni: devi andare all\'Ispettorato del Lavoro (ITL) per la convalida',
                'Non dimenticare di avvisare il datore anche informalmente prima dell\'invio per correttezza'
            ],
            ifYouHaveProblems: [
                'Se non trovi il tuo contratto nel sistema, seleziona "Inserimento manuale"',
                'Rivolgiti a un Sindacato o Patronato per assistenza nella procedura'
            ],
            checklist: [
                'Ho controllato il preavviso sul mio CCNL',
                'Ho inserito la data di decorrenza corretta',
                'Ho ricevuto la mail di conferma con il codice identificativo'
            ],
            sources: [
                {
                    title: 'Normativa sulle dimissioni telematiche',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/',
                    type: 'official',
                    usedFor: 'Quadro legale',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'cpi-iscrizione-guida',
            slug: 'come-iscriversi-centro-impiego',
            title: 'Come iscriversi al Centro per l’Impiego',
            mainEntity: 'Ministero del Lavoro',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'Come iscriversi al Centro per l’Impiego: la dichiarazione di disponibilità al lavoro (DID), il colloquio e il patto di servizio, anche per chi prende la NASpI.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: [
                'Essere senza lavoro, oppure aver già ricevuto la lettera di licenziamento',
                'Avere almeno 16 anni',
            ],
            whatToPrepare: [
                'Documento di identità valido',
                'Codice fiscale',
                'Curriculum aggiornato',
                'SPID, CIE o CNS per la procedura online',
            ],
            estimatedCosts: 'Gratis',
            timeToComplete: '20 minuti online, più il colloquio',
            steps: [
                'Cerca il Centro per l’Impiego del tuo domicilio sul sito della tua Regione',
                'Rilascia la DID, la dichiarazione di immediata disponibilità al lavoro: online sul portale del Ministero del Lavoro (ex MyANPAL) o allo sportello',
                'Se hai chiesto la NASpI salta questo passo: la domanda all’INPS vale già come DID',
                'Prenota il colloquio e porta un documento: serve a convalidare la DID, e la convalida vale come iscrizione',
                'Firma il patto di servizio: dice quali corsi, colloqui e ricerche ti impegni a fare',
                'Avvisa il Centro se cambi telefono, indirizzo o trovi un lavoro',
            ],
            officialLinksV2: [
                {
                    sourceId: 'politicheAttiveLavoro',
                    useWhen: 'Per rilasciare la DID online',
                    beforeOpening: [
                        'SPID, CIE o CNS',
                    ],
                },
                {
                    sourceId: 'siislPortale',
                    useWhen: 'Se prendi la NASpI: per completare il curriculum e firmare il patto di attivazione digitale',
                    beforeOpening: [
                        'SPID, CIE o CNS',
                    ],
                },
            ],
            commonErrors: [
                'Pensare che basti la NASpI: serve anche il colloquio al Centro per l’Impiego',
                'Non aggiornare i recapiti: rischi di non ricevere convocazioni e offerte',
            ],
            dontDo: [
                'Non mancare agli appuntamenti senza un motivo valido: se prendi la NASpI ti tolgono una parte dell’assegno',
                'Non dichiarare esperienze o titoli che non hai',
            ],
            ifYouHaveProblems: [
                'Se il portale regionale non funziona, chiama il centralino del tuo CPI',
                'Se hai una disabilità, chiedi di parlare con l\'ufficio "Collocamento Mirato" (Legge 68/99)'
            ],
            checklist: [
                'Ho trovato il mio Centro per l’Impiego',
                'Ho rilasciato la DID, o ho chiesto la NASpI',
                'Ho il curriculum aggiornato',
                'Ho l’appuntamento per il patto di servizio',
            ],
            sources: [
                {
                    title: 'Scheda DID, dichiarazione di immediata disponibilità',
                    organization: 'Regione Lazio',
                    url: 'https://www.regione.lazio.it/sites/default/files/2025-07/Scheda-servizi-CpI-Did.pdf',
                    type: 'institutional',
                    usedFor: 'Chi la presenta, dove e come si convalida',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Messaggio n. 4011 del 28 novembre 2024',
                    organization: 'INPS',
                    url: 'https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2024/11/Circolare_14713/Allegati/15671_Messaggio-numero-4011-del-28-11-2024.pdf',
                    type: 'official',
                    usedFor: 'SIISL e adempimenti di chi prende la NASpI',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Stato di disoccupazione (decreto legislativo 150/2015, articolo 19)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-09-14;150~art19',
                    type: 'official',
                    usedFor: 'Preavviso e lavori brevi',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Sanzioni per gli appuntamenti mancati (decreto legislativo 150/2015, articolo 21)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-09-14;150~art21',
                    type: 'official',
                    usedFor: 'Riduzione e perdita della NASpI',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Prendo la NASpI: devo iscrivermi lo stesso?',
                    a: 'Non serve un’altra DID, ma hai due compiti. Entro 15 giorni dall’inizio della prestazione entra sul SIISL, dove l’INPS ti ha già iscritto: completa il curriculum e firma il patto di attivazione digitale. Poi firma il patto di servizio con il Centro per l’Impiego.',
                },
                {
                    q: 'Posso iscrivermi se sono ancora in preavviso?',
                    a: 'Sì. Puoi farlo da quando ricevi la lettera di licenziamento, anche durante il preavviso.',
                },
                {
                    q: 'Se trovo un lavoro breve perdo l’iscrizione?',
                    a: 'No. Con un contratto da dipendente fino a sei mesi lo stato di disoccupazione è sospeso, poi riprende.',
                },
                {
                    q: 'Che cosa succede se salto un appuntamento?',
                    a: 'Chi prende la NASpI, senza un motivo valido, perde un quarto di una mensilità la prima volta e una mensilità intera la seconda. Alla terza perde la NASpI e lo stato di disoccupazione.',
                },
            ],
        },
        {
            id: 'did-procedura-online',
            slug: 'come-fare-did-online',
            title: 'Come fare la DID online (dichiarazione di immediata disponibilità)',
            mainEntity: 'Ministero del Lavoro',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'La dichiarazione che serve per risultare disoccupati e usare il Centro per l’Impiego: chi deve farla, dove si fa online e come si convalida.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: [
                'Essere senza lavoro o aver ricevuto la lettera di licenziamento',
                'SPID, CIE o CNS',
            ],
            whatToPrepare: [
                'Dati dell\'ultimo rapporto di lavoro',
                'Titolo di studio',
                'Credenziali di accesso'
            ],
            estimatedCosts: 'Gratuito',
            timeToComplete: '10 minuti',
            steps: [
                'Accedi al portale del Ministero del Lavoro per le politiche attive (ex MyANPAL) con SPID, CIE o CNS',
                'Scegli «DID online - Dichiarazione di immediata disponibilità»',
                'Inserisci i dati richiesti, tra cui l’ultima esperienza di lavoro',
                'Invia la dichiarazione e salva la ricevuta',
                'Al primo contatto con il Centro per l’Impiego conferma la DID con un documento di identità',
                'Firma il patto di servizio, quando il Centro ti convoca',
            ],
            officialLinksV2: [
                {
                    sourceId: 'politicheAttiveLavoro',
                    useWhen: 'Per rilasciare la DID online',
                    beforeOpening: [
                        'SPID, CIE o CNS',
                    ],
                },
            ],
            commonErrors: [
                'Non convalidare la DID al Centro per l’Impiego: senza convalida l’iscrizione non è completa',
                'Fare la DID quando hai già chiesto la NASpI: non serve',
            ],
            dontDo: [
                'Non fare la DID se hai un lavoro a tempo pieno e non hai ricevuto una lettera di licenziamento',
                'Non ignorare la convocazione del Centro per l’Impiego dopo aver fatto la DID',
            ],
            ifYouHaveProblems: [
                'Se non riesci online, la DID si fa anche allo sportello del Centro per l’Impiego o con un patronato',
                'Se hai un permesso di soggiorno, chiedi al patronato o al Centro per l’Impiego quali documenti portare',
            ],
            checklist: [
                'Ho rilasciato la DID online o tramite domanda NASpI',
                'Ho conservato il documento di ricevuta',
                'Ho verificato la data per l\'appuntamento al CPI'
            ],
            sources: [
                {
                    title: 'Scheda DID, dichiarazione di immediata disponibilità',
                    organization: 'Regione Lazio',
                    url: 'https://www.regione.lazio.it/sites/default/files/2025-07/Scheda-servizi-CpI-Did.pdf',
                    type: 'institutional',
                    usedFor: 'Chi la presenta, dove e come si convalida',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Stato di disoccupazione (decreto legislativo 150/2015, articolo 19)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-09-14;150~art19',
                    type: 'official',
                    usedFor: 'Preavviso e lavori brevi',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Scheda NASpI: valore della domanda come DID',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50593.naspi-indennit-mensile-di-disoccupazione.html',
                    type: 'official',
                    usedFor: 'Che cosa fare dopo la domanda di NASpI',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Ho chiesto la NASpI: devo fare anche la DID?',
                    a: 'No. La domanda di NASpI vale già come dichiarazione di disponibilità al lavoro.',
                },
                {
                    q: 'Da quando risulto disoccupato?',
                    a: 'Dal giorno in cui invii la DID online, una volta che il Centro per l’Impiego l’ha convalidata.',
                },
                {
                    q: 'Lavoro poche ore: posso farla lo stesso?',
                    a: 'Sì, se il reddito che prevedi nell’anno resta sotto 8.500 euro da dipendente o 5.500 euro da autonomo.',
                },
            ],
        },
        {
            id: 'patto-servizio-personalizzato',
            slug: 'patto-di-servizio-personalizzato-psp',
            title: 'Patto di servizio',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'L\'accordo tra cittadino e Centro per l\'Impiego che definisce le attività da svolgere per trovare lavoro.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'Centro per l\'Impiego',
            steps: [
                'Contatta il Centro per l’Impiego entro 15 giorni dalla domanda di NASpI, o entro 30 giorni dalla DID se non la prendi: se non lo fai, ti convoca lui',
                'Se prendi la NASpI, entra sul SIISL (siisl.lavoro.gov.it): hai 15 giorni per completare il curriculum e firmare il patto di attivazione digitale',
                'Svolgi un colloquio di profilazione con un operatore',
                'Sottoscrivi il Patto di Servizio Personalizzato (PSP)',
                'Rispetta gli impegni presi (corsi, colloqui, ricerca attiva) per non perdere i sussidi'
            ],
            checklist: [
                'Ho firmato il PSP',
                'Ho una copia dell\'accordo',
                'Conosco i miei obblighi per mantenere la NASpI/ADI'
            ],
            sources: [
                {
                    title: 'Patto di servizio personalizzato (decreto legislativo 150/2015, articolo 20)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-09-14;150~art20',
                    type: 'official',
                    usedFor: 'Contenuto del patto e termine di 30 giorni',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Obblighi e sanzioni per chi prende la NASpI (decreto legislativo 150/2015, articolo 21)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-09-14;150~art21',
                    type: 'official',
                    usedFor: 'Termine di 15 giorni, convocazioni e sanzioni',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Offerta di lavoro congrua (decreto legislativo 150/2015, articolo 25)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-09-14;150~art25',
                    type: 'official',
                    usedFor: 'Quando un’offerta è adatta a te',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Indicazioni operative per chi prende NASpI e DIS-COLL sul SIISL',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/stampa-e-media/prime-indicazioni-operative-percettori-naspi-discoll.pdf',
                    type: 'official',
                    usedFor: 'Iscrizione al SIISL e patto firmato online',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Che cosa c’è scritto nel patto di servizio?',
                    a: 'Chi è il tuo operatore, che cosa devi fare per cercare lavoro ed entro quando, ogni quanto vi sentite e come dimostri quello che hai fatto. Con la firma ti dichiari disponibile a laboratori, corsi e offerte di lavoro adatte a te.',
                },
                {
                    q: 'Posso rifiutare un corso o un lavoro che mi propongono?',
                    a: 'Solo con un motivo valido. Se prendi la NASpI e salti un corso previsto dal patto, perdi una mensilità la prima volta e tutta l’indennità la seconda. Se rifiuti un lavoro «congruo» la perdi subito. Per capire se è congruo contano le tue esperienze, la distanza da casa, da quanto sei disoccupato e la paga, che deve superare di almeno il 20% l’ultima indennità.',
                },
                {
                    q: 'Il patto di servizio si può firmare online?',
                    a: 'Dipende dal tuo Centro per l’Impiego. Può preparare il patto con i dati che hai inserito sul SIISL e concluderlo a distanza, avvisandoti, oppure chiamarti in sede.',
                },
                {
                    q: 'Con quanto anticipo mi convoca il Centro per l’Impiego?',
                    a: 'Da 24 a 72 ore prima, nei giorni feriali. Vale per le convocazioni in più rispetto agli appuntamenti già fissati nel patto.',
                },
            ]
        },
        {
            id: 'busta-paga-lettura',
            slug: 'come-leggere-la-busta-paga',
            title: 'Busta paga: come leggerla',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'Comprendere le voci principali della busta paga: lordo, netto, contributi e ferie residue.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            whatToPrepare: [
                'L\'ultima busta paga ricevuta',
                'Il contratto di assunzione, per verificare livello e CCNL applicato'
            ],
            steps: [
                'Controlla la parte alta: dati anagrafici, inquadramento e CCNL',
                'Analizza il corpo centrale: paga base (confrontala con il minimo tabellare del tuo CCNL), scatti di anzianità, ore lavorate, straordinari, festività',
                'Verifica le trattenute: contributi INPS (a carico lavoratore) e IRPEF (tasse)',
                'Guarda il "piede" della busta: ferie e permessi maturati/goduti, TFR e netto in tasca'
            ],
            commonErrors: [
                'Guardare solo il netto senza confrontare ore, livello e paga base con il CCNL applicato.',
                'Ignorare il saldo di ferie e permessi: le ore non godute si perdono o si accumulano senza controllo.',
                'Buttare le buste paga: servono per contestazioni, TFR, mutui e verifica dei contributi negli anni.'
            ],
            dontDo: [
                'Non firmare la busta paga «per ricevuta» dei soldi se non hai ancora ricevuto il bonifico'
            ],
            ifYouHaveProblems: [
                'Chiedi chiarimenti all\'ufficio del personale o al consulente del lavoro dell\'azienda',
                'Per un controllo dei conteggi rivolgiti a un sindacato'
            ],
            checklist: [
                'Il netto corrisponde a quanto ricevuto in banca',
                'Le ferie maturate sono aggiornate',
                'Il livello di inquadramento è corretto'
            ],
            faqs: [
                {
                    q: 'Cos\'è la RAL?',
                    a: 'È la Retribuzione Annua Lorda: quanto guadagni in un anno prima di tasse e contributi. Quello che ricevi davvero è il netto a pagare, in fondo alla busta.'
                }
            ],
            sources: [
                {
                    title: 'Guida alla lettura del prospetto paga',
                    organization: 'CNEL',
                    url: 'https://www.cnel.it/',
                    type: 'official',
                    usedFor: 'Orientamento voci paga',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Come leggere il cedolino',
                    organization: 'Consulenti del Lavoro',
                    url: 'https://www.consulentidellavoro.it/',
                    type: 'expert',
                    usedFor: 'Formazione',
                    lastCheckedAt: '2026-05-15'
                }
            ]
        },
        {
            id: 'tfr-orientamento',
            slug: 'tfr-trattamento-fine-rapporto-come-funziona',
            title: 'TFR: orientamento base',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Cos\'è la "liquidazione", come viene accantonata e quando si può chiedere un anticipo.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'INPS',
            steps: [
                'Se il contratto è stipulato dal 1° luglio 2026, scegli entro 60 giorni dall’assunzione se lasciare il TFR in azienda o destinarlo a un fondo pensione: senza scelta scatta l’adesione automatica',
                'Verifica ogni anno l\'accantonamento nella busta paga di dicembre o nella Certificazione Unica',
                'In caso di necessità (spese sanitarie documentate, acquisto prima casa) e dopo almeno 8 anni presso lo stesso datore, puoi chiedere un anticipo fino al 70% del maturato',
                'Ricevi la liquidazione dell\'intera somma residua al termine del rapporto di lavoro secondo i tempi del CCNL'
            ],
            commonErrors: [
                'Lasciar scadere i 60 giorni dall’assunzione (contratti dal 1° luglio 2026) senza comunicare la scelta: il TFR va al fondo previsto dal contratto',
                'Chiedere un anticipo del TFR senza aver maturato 8 anni di anzianità o senza giustificativo previsto dall’art. 2120 c.c.'
            ],
            checklist: ['Scelta modulo TFR2 salvata', 'Quota accantonata controllata in busta paga'],
            faqs: [
                { q: 'Il TFR spetta anche in caso di dimissioni o licenziamento?', a: 'Sì, il Trattamento di Fine Rapporto matura per ogni mese di lavoro dipendente e viene liquidato qualunque sia la causa di cessazione del rapporto.' },
                { q: 'Quante volte posso chiedere l’anticipo sul TFR?', a: 'L’anticipo ex art. 2120 c.c. può essere ottenuto una sola volta nel corso dello stesso rapporto di lavoro, salvo condizioni migliorative del CCNL.' }
            ],
            sources: [
                {
                    title: 'Trattamento di fine rapporto',
                    organization: 'INPS',
                    url: 'https://www.inps.it/',
                    type: 'official',
                    usedFor: 'Normativa TFR',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'contratti-lavoro-tipologie',
            slug: 'differenza-contratto-determinato-indeterminato',
            title: 'Contratto determinato/indeterminato',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 12,
            summary: 'Le differenze tra le principali forme contrattuali in Italia e le tutele previste.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            steps: [
                'Indeterminato: stabilità, tutele crescenti, senza scadenza',
                'Determinato: ha una data di fine, massimo 24 mesi (salvo deroghe)',
                'Apprendistato: per giovani, include formazione obbligatoria',
                'Somministrazione: assunto da agenzia per lavorare in altra azienda'
            ],
            sources: [
                {
                    title: 'Tipologie contrattuali',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/',
                    type: 'official',
                    usedFor: 'Quadro normativo',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'maternita-paternita-base',
            slug: 'congedo-maternita-paternita-guida-base',
            title: 'Maternità/paternità base',
            category: 'lavoro',
            audience: ['parents'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'Diritti e congedi per i nuovi genitori: obbligatori, facoltativi e indennità INPS.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'INPS',
            steps: [
                'Maternità obbligatoria: 5 mesi (solitamente 2 prima e 3 dopo il parto)',
                'Paternità obbligatoria: 10 giorni lavorativi per il padre dipendente',
                'Congedo parentale: mesi facoltativi indennizzati in percentuale',
                'Presenta domanda online all\'INPS prima dell\'inizio del congedo'
            ],
            sources: [
                {
                    title: 'Maternità e paternità',
                    organization: 'INPS',
                    url: 'https://www.inps.it/',
                    type: 'official',
                    usedFor: 'Dettagli congedi',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'ccnl-contratto-ricerca',
            slug: 'come-trovare-ccnl-nel-contratto-di-lavoro',
            title: 'Come trovare CCNL nel contratto',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Il Contratto Collettivo Nazionale di Lavoro (CCNL) stabilisce i tuoi diritti minimi. Ecco come capire quale si applica a te.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            steps: [
                'Leggi la prima pagina del tuo contratto di assunzione e individua la sigla o denominazione esatta',
                'Cerca diciture come "si applica il CCNL Commercio" o "Metalmeccanici" insieme al livello di inquadramento',
                'Se non lo trovi subito nel contratto, controlla l’intestazione della busta paga e la sezione dedicata a livello e paga base',
                'Consulta il testo integrale sull’Archivio Contratti del CNEL per verificare minimi tabellari, tredicesima/quattordicesima e ore di ferie previste'
            ],
            commonErrors: [
                'Controllare solo la retribuzione lorda senza verificare livello, scatti di anzianità o mensilità aggiuntive del CCNL',
                'Confondere un accordo aziendale integrativo con il Contratto Collettivo Nazionale applicato'
            ],
            checklist: ['CCNL esatto e livello individuati', 'Tabella retributiva consultata su archivio CNEL'],
            faqs: [
                { q: 'Dove trovo gratis il testo ufficiale aggiornato del mio CCNL?', a: 'Nell’Archivio Contratti pubblico del CNEL (cnel.it/Archivio-Contratti) o presso le sedi sindacali e i siti delle associazioni di categoria.' },
                { q: 'Il datore di lavoro può applicare un contratto diverso rispetto alle mansioni?', a: 'L’inquadramento e il CCNL devono rispettare il settore effettivo e le mansioni svolte; in caso di anomalie puoi chiedere verifica a un sindacato o patronato.' }
            ],
            officialLinksV2: [
                {
                    sourceId: 'cnelArchivioContratti',
                    useWhen: 'Per consultare il testo integrale di un CCNL',
                    beforeOpening: ['Devi conoscere il nome esatto del contratto']
                }
            ],
            sources: [
                {
                    title: 'Archivio Contratti',
                    organization: 'CNEL',
                    url: 'https://www.cnel.it/Archivio-Contratti',
                    type: 'official',
                    usedFor: 'Consultazione CCNL',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'dis-coll-domanda',
            slug: 'come-fare-domanda-dis-coll',
            title: 'Come fare domanda DIS-COLL',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 15,
            mainEntity: 'INPS',
            summary: 'La DIS-COLL è l’indennità di disoccupazione per collaboratori. Requisiti, termini e domanda sono sulla scheda INPS: non copiare le regole della NASpI.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-14',
            steps: [
                'Apri la scheda INPS della DIS-COLL e verifica di rientrare tra i destinatari (collaborazioni, non lavoro subordinato).',
                'Non usare la domanda NASpI: è un servizio diverso.',
                'Presenta la domanda telematica con SPID, CIE o CNS, oppure tramite patronato.',
                'Comunica variazioni di reddito o nuovi rapporti secondo le istruzioni della scheda.',
                'Controlla lo stato nel Fascicolo previdenziale.',
            ],
            commonErrors: ['Inviare una NASpI da collaboratore', 'Copiare i 68 giorni NASpI senza leggere la DIS-COLL'],
            dontDo: ['Non inventare settimane di contribuzione: valgono solo quelle della scheda INPS'],
            checklist: ['Scheda DIS-COLL letta', 'Domanda inviata sul servizio corretto', 'IBAN verificato'],
            faqs: [
                { q: 'È la NASpI dei co.co.co.?', a: 'È l’indennità per collaboratori, con requisiti propri. Leggi solo la scheda DIS-COLL.' },
                { q: 'Posso chiedere entrambe?', a: 'Dipende dai rapporti cessati. L’INPS liquida secondo la prestazione spettante: non inviare doppie domande «per sicurezza» senza leggere le schede.' },
            ],
            officialLinksV2: [
                {
                    sourceId: 'inpsDisColl',
                    useWhen: 'Scheda e domanda DIS-COLL',
                    beforeOpening: ['SPID, CIE o CNS'],
                },
                {
                    sourceId: 'inpsFascicoloPrevidenziale',
                    useWhen: 'Stato della pratica',
                    beforeOpening: ['SPID, CIE o CNS'],
                },
            ],
            sources: [
                {
                    title: 'DIS-COLL — indennità di disoccupazione per collaboratori',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.dis-coll-indennit-mensile-di-disoccupazione-50183.dis-coll-indennit-mensile-di-disoccupazione.html',
                    type: 'official',
                    usedFor: 'Destinatari e domanda',
                    lastCheckedAt: '2026-08-14',
                },
            ],
        },
        {
            id: 'somma-non-imponibile-naspi-cig',
            slug: 'somma-non-imponibile-naspi-cig-rinuncia',
            title: 'Somma non imponibile su NASpI e CIG: quando conviene rinunciare',
            category: 'lavoro',
            audience: ['lavoratori'],
            level: 'base',
            estimatedMinutes: 10,
            mainEntity: 'INPS',
            summary: 'La somma non imponibile spetta anche su NASpI, CIG e disoccupazione agricola, non sulla DIS-COLL. Il limite è 20.000 euro di reddito complessivo annuo: ecco come decidere se tenerla o rinunciare.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-13',
            whenToDo: 'A fine anno, prima che l’INPS accrediti gli importi maturati (dicembre 2026), se nello stesso anno hai avuto anche altri redditi.',
            steps: [
                'Somma tutti i redditi dell’anno: stipendi (dalle buste paga), indennità INPS (dal Fascicolo previdenziale) e altri compensi',
                'Confronta il totale con il limite del Messaggio INPS n. 3649/2026: 20.000 euro di reddito complessivo',
                'Se resti sotto la soglia non devi fare nulla: l’accredito è automatico, separato dalla prestazione, sullo stesso IBAN dell’indennità, con gli arretrati dal 1° gennaio 2026 anche se la prestazione è già finita. Controlla che l’IBAN registrato all’INPS sia ancora attivo',
                'Se prevedi di superarla, usa il servizio online INPS di rinuncia (o un patronato) entro il termine indicato nel servizio',
                'Conserva la ricevuta e controlla la Certificazione Unica 2027 prima della dichiarazione dei redditi',
            ],
            commonErrors: [
                'Considerare solo l’importo della NASpI e dimenticare gli stipendi percepiti prima o dopo nello stesso anno',
                'Rinunciare «per prudenza» senza calcolare il reddito: il beneficio si recupera comunque in dichiarazione, ma con mesi di ritardo',
                'Aspettarsi la somma anche su DIS-COLL, prestazioni dei lavoratori autonomi, prestazioni esenti o NASpI anticipata in unica soluzione: sono escluse',
            ],
            checklist: ['Reddito complessivo 2026 stimato', 'Scelta fatta (accredito o rinuncia)', 'Ricevuta di rinuncia salvata, se presentata'],
            faqs: [
                { q: 'Se rinuncio perdo il beneficio per sempre?', a: 'No. Se a consuntivo i requisiti risultano rispettati, puoi recuperare l’importo nel Modello 730 o Redditi dell’anno successivo.' },
                { q: 'Cosa succede se non rinuncio e supero la soglia?', a: 'Dovrai restituire quanto ricevuto in sede di dichiarazione dei redditi, sotto forma di conguaglio a debito.' },
                { q: 'Quanto vale la somma non imponibile?', a: 'È una percentuale del reddito di lavoro dipendente, che cambia in base al suo importo: 7,1% fino a 8.500 euro, 5,3% oltre 8.500 e fino a 15.000 euro, 4,8% oltre 15.000 euro. Spetta solo se il reddito complessivo non supera 20.000 euro.' },
            ],
            officialLinksV2: [
                {
                    sourceId: 'inpsMessaggio3649Arretrati2026',
                    useWhen: 'Regole, soglie di reddito e procedura di rinuncia',
                    beforeOpening: ['Stima del reddito complessivo 2026'],
                },
                {
                    sourceId: 'inpsFascicoloPrevidenziale',
                    useWhen: 'Controllare gli importi già pagati dall’INPS',
                    beforeOpening: ['SPID, CIE o CNS'],
                },
            ],
            sources: [
                {
                    title: 'INPS — Messaggio n. 3649 del 10 novembre 2026',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.messaggi.2026.11.messaggio-numero-3649-del-10-11-2026.html',
                    type: 'official',
                    usedFor: 'Misure fiscali su prestazioni non pensionistiche e rinuncia',
                    lastCheckedAt: '2026-12-13',
                },
            ],
        }
    ]
};
