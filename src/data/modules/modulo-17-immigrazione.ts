import { Module } from '@/types';

export const modulo_17_immigrazione: Module = {
    id: 'modulo-17-immigrazione',
    lastUpdated: '2026-12-21',
    title: 'Modulo 17: Immigrazione e Soggiorno',
    description: 'Guida pratica per orientarsi tra permessi di soggiorno, rinnovi e documenti essenziali per cittadini stranieri in Italia.',
    category: 'immigrazione',
    difficulty: 'base',
    icon: 'Globe',
    themeColor: 'accent-blue',
    lessons: [
        {
            id: 'permesso-soggiorno-base',
            slug: 'permesso-di-soggiorno-orientamento-base',
            title: 'Permesso di soggiorno: orientamento base',
            mainEntity: 'Ministero dell\'Interno',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Cos\'è il permesso di soggiorno, a chi serve e quali sono i tipi principali per risiedere regolarmente in Italia.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Il permesso di soggiorno è il documento che permette ai cittadini non UE di vivere in Italia. Esistono diverse tipologie (lavoro, famiglia, studio) con durate differenti. È fondamentale richiederlo entro 8 giorni dall\'ingresso in Italia.',
            prerequisites: ['Visto d\'ingresso (se richiesto)', 'Passaporto in corso di validità'],
            whenToDo: 'Quando entri in Italia con un visto di lunga durata o quando devi regolarizzare la tua posizione. Per il rinnovo, presenta la domanda almeno 90 giorni prima della scadenza (art. 5, comma 4, D.Lgs. 286/1998, modificato dal D.Lgs. 83/2026).',
            doNow: [
                'Verifica il tipo di visto con cui sei entrato.',
                'Recati presso un ufficio postale abilitato (Sportello Amico) per ritirare il kit.',
                'Compila i moduli necessari in base alla tua motivazione di soggiorno.',
                'Paga i bollettini postali previsti per il rilascio.',
                'Spedisci il kit e conserva la ricevuta (assicurata).'
            ],
            steps: [
                'Verifica il tipo di visto con cui sei entrato.',
                'Recati presso un ufficio postale abilitato (Sportello Amico) per ritirare il kit.',
                'Compila i moduli necessari in base alla tua motivazione di soggiorno.',
                'Paga i bollettini postali previsti per il rilascio.',
                'Spedisci il kit e conserva la ricevuta (assicurata).'
            ],
            dontDo: [
                'Non aspettare oltre gli 8 giorni lavorativi dall\'ingresso in Italia.',
                'Non affidarti a intermediari non ufficiali che chiedono pagamenti extra.',
                'Non perdere la ricevuta dell\'invio del kit: è il tuo documento provvisorio.',
                'Non aspettare la scadenza per il rinnovo: presenta la domanda almeno 90 giorni prima.'
            ],
            commonErrors: [
                'Compilare il modulo con inchiostro non nero.',
                'Dimenticare di firmare i moduli all\'interno del kit.',
                'Non inserire la fotocopia di tutte le pagine del passaporto.'
            ],
            askHelpWhen: [
                'Se non capisci quale tipologia di permesso richiedere.',
                'Se ricevi un preavviso di rigetto dalla Questura.'
            ],
            whoCanHelp: [
                'Patronati (servizio gratuito)',
                'Sportelli immigrazione del Comune',
                'Avvocati esperti in diritto dell\'immigrazione'
            ],
            whereToDo: 'Uffici Postali (Sportello Amico) e Questura (Ufficio Immigrazione).',
            timeToComplete: '1-2 ore per la compilazione, diversi mesi per il rilascio.',
            practicalDisclaimer: 'Le normative sull\'immigrazione cambiano spesso; verifica sempre le ultime circolari del Ministero dell\'Interno.',
            sources: [
                {
                    title: 'Il rilascio del permesso di soggiorno',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/15002',
                    type: 'official',
                    usedFor: 'Procedure ufficiali e scadenze.',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Portale Immigrazione',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.portaleimmigrazione.it/',
                    type: 'official',
                    usedFor: 'Informazioni sui kit postali e stato della pratica.',
                    lastCheckedAt: '2026-05-14'
                }
            ],
            checklist: [
                'Passaporto valido',
                'Kit postale ritirato',
                'Marca da bollo da 16€',
                'Fotocopie documenti allegati',
                'Ricevuta spedizione conservata'
            ],
            relatedGlossaryTerms: ['Permesso di soggiorno', 'Visto', 'Questura']
        },
        {
            id: 'rinnovo-permesso-documenti',
            slug: 'rinnovo-permesso-documenti-comuni',
            title: 'Rinnovo del permesso di soggiorno: documenti e costi',
            mainEntity: 'Questura e Poste Italiane',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'base',
            estimatedMinutes: 8,
            estimatedCosts: 'Con il kit di solito 116,46 € (fino a 1 anno) o 126,46 € (oltre 1 anno); permesso UE di lungo periodo 176,46 €',
            summary: 'Chiedi il rinnovo almeno 90 giorni prima della scadenza. Con il kit alle Poste paghi bollo, bollettino e spedizione (di solito 116–126 €).',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            synthesis: 'Dal 22 maggio 2026 il rinnovo va chiesto almeno 90 giorni prima della scadenza (prima erano 60). Molti permessi si rinnovano con il kit alle Poste, altri direttamente in Questura. Con la ricevuta puoi restare e lavorare mentre aspetti.',
            prerequisites: [
                'Permesso di soggiorno in scadenza',
                'Passaporto valido'
            ],
            whenToDo: 'Almeno 90 giorni prima della scadenza del permesso.',
            whatToPrepare: [
                'Per tutti: modulo del kit, copia del passaporto (pagine con dati, visti e timbri), copia del permesso, certificato di residenza o dichiarazione di ospitalità, marca da bollo da 16 €',
                'Lavoro subordinato: UNILAV o comunicazione al Centro per l\'impiego, CU (ex CUD) o dichiarazione dei redditi e ultime 3 buste paga',
                'Lavoro autonomo: visura camerale, dichiarazione dei redditi con ricevuta di invio, conto economico vidimato dal commercialista, certificato di partita IVA',
                'Studio: iscrizione con gli esami sostenuti, assicurazione sanitaria o iscrizione volontaria al Servizio sanitario, prova dei mezzi di sostentamento',
                'Famiglia: documenti sui redditi del nucleo familiare, certificato di residenza e stato di famiglia del familiare in Italia'
            ],
            doNow: [
                'Controlla la data di scadenza sul permesso',
                'Ritira il kit alle Poste o prenota un Patronato'
            ],
            steps: [
                'Controlla la scadenza e presenta la domanda almeno 90 giorni prima. Se sei in ritardo presentala subito: chi ha il permesso scaduto da più di 60 giorni senza aver chiesto il rinnovo può essere espulso.',
                'Controlla dove va chiesto il tuo tipo di permesso: con il kit alle Poste (per esempio lavoro, famiglia, studio, attesa occupazione) o direttamente in Questura (per esempio cure mediche, giustizia, minore età).',
                'Prendi il kit (busta con striscia gialla) in un ufficio postale, oppure fatti compilare la domanda gratis da un Patronato o da un Comune abilitato.',
                'Raccogli i documenti del tuo tipo di permesso e paga: bollettino per il permesso elettronico e il contributo (70,46 € fino a 1 anno, 80,46 € oltre 1 anno), marca da bollo da 16 € e 30 € di spedizione.',
                'Consegna la busta aperta a uno sportello postale abilitato (Sportello Amico): ricevi la ricevuta, con user ID e password per seguire la pratica, e la convocazione in Questura.',
                'All\'appuntamento porta ricevuta, convocazione, 4 fototessere, passaporto e originali dei documenti allegati, per le impronte.',
                'Segui la pratica con «Controlla online il permesso di soggiorno» della Polizia di Stato o su portaleimmigrazione.it.'
            ],
            dontDo: [
                'Non aspettare la scadenza: il termine è di almeno 90 giorni prima',
                'Non perdere la ricevuta: con il passaporto prova che sei in regola',
                'Non viaggiare con scali in altri Paesi Schengen mentre aspetti il rinnovo',
                'Non presentare documenti falsi o non veritieri'
            ],
            commonErrors: [
                'Presentare la domanda all\'ultimo momento',
                'Dimenticare un documento o pagare l\'importo sbagliato con il bollettino',
                'Non aggiornare l\'indirizzo: convocazioni e comunicazioni arrivano lì'
            ],
            ifYouHaveProblems: [
                'Hai perso il lavoro: il permesso non viene revocato per questo. Puoi presentare la dichiarazione di immediata disponibilità (DID) e restare iscritto per almeno un anno (non vale per i permessi stagionali), o più a lungo finché ricevi un sostegno al reddito',
                'La Questura tarda oltre i 90 giorni: con la ricevuta puoi continuare a soggiornare e lavorare',
                'Ti serve il medico mentre aspetti: porta la ricevuta alla ASL per non interrompere l\'iscrizione al Servizio sanitario'
            ],
            askHelpWhen: [
                'Hai cambiato lavoro, stato civile o motivo del soggiorno: potrebbe servire la conversione',
                'Hai perso il lavoro o non raggiungi il reddito richiesto',
                'Ricevi un preavviso di rifiuto o un rifiuto: i termini per difenderti sono brevi'
            ],
            whoCanHelp: [
                'Patronati e Comuni abilitati (compilazione gratuita)',
                'Questura, ufficio immigrazione',
                'Sportello immigrazione del sindacato'
            ],
            whereToDo: 'Ufficio postale con Sportello Amico (kit) o Questura, secondo il tipo di permesso.',
            timeToComplete: 'Qualche ora per i documenti; il rilascio spetta alla Questura (termine di legge: 90 giorni).',
            practicalDisclaimer: 'Documenti e requisiti cambiano secondo il tipo di permesso: controlla le istruzioni del kit e della tua Questura.',
            officialLinksV2: [
                {
                    sourceId: 'poliziaPermessoCosti',
                    useWhen: 'Dove presentare la domanda, costi e kit',
                    beforeOpening: []
                },
                {
                    sourceId: 'poliziaControllaPermesso',
                    useWhen: 'Controllare a che punto è il tuo permesso',
                    beforeOpening: ['Dati della ricevuta']
                }
            ],
            sources: [
                {
                    title: 'Testo unico immigrazione (artt. 5, 13 e 22)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-07-25;286',
                    type: 'official',
                    usedFor: '90 giorni, ricevuta, perdita del lavoro, espulsione',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'D.P.R. 394/1999, art. 13: rinnovo del permesso',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1999-08-31;394~art13',
                    type: 'official',
                    usedFor: 'Ricevuta per la ASL e assenze dall\'Italia',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'D.Lgs. 16 aprile 2026, n. 83',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-04-16;83',
                    type: 'official',
                    usedFor: 'Termine di 90 giorni',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Permesso di soggiorno: come, dove e quanto costa',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/come-dove-e-quanto-costa',
                    type: 'official',
                    usedFor: 'Kit, Patronati, costi',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Tabelle costi dei permessi di soggiorno',
                    organization: 'Portale Immigrazione',
                    url: 'https://www.portaleimmigrazione.it/ITA/tabelleCosti.html',
                    type: 'official',
                    usedFor: 'Contributo per durata e importi',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Documenti da inserire nel kit postale',
                    organization: 'Polizia di Stato',
                    url: 'https://questure.poliziadistato.it/statics/43/2.-ita-documenti-da-inserire-nel-kit-postale-per-le-principali-tipologie-di-permesso-di-soggiorno.pdf?lang=it',
                    type: 'official',
                    usedFor: 'Documenti per tipo di permesso e bollettini',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Il permesso di soggiorno',
                    organization: 'Portale Integrazione Migranti',
                    url: 'https://integrazionemigranti.gov.it/it-it/Altre-info/e/4/o/5/id/1/Il-permesso-di-soggiorno',
                    type: 'official',
                    usedFor: 'Sportelli, ricevuta, esenzioni',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Immigrazione: come, dove, quando. Manuale d\'uso',
                    organization: 'Portale Integrazione Migranti',
                    url: 'https://www.integrazionemigranti.gov.it/AnteprimaPDF.aspx?id=1835',
                    type: 'official',
                    usedFor: 'Viaggi durante il rinnovo',
                    lastCheckedAt: '2026-12-21'
                }
            ],
            checklist: [
                'Domanda presentata almeno 90 giorni prima della scadenza',
                'Documenti del tuo tipo di permesso raccolti',
                'Marca da bollo, bollettino e spedizione pagati',
                'Ricevuta postale conservata',
                'Appuntamento in Questura segnato, con foto, passaporto e originali'
            ],
            relatedGlossaryTerms: ['Rinnovo', 'Ricevuta assicurata'],
            relatedLessons: ['kit-postale-guida', 'conversione-permesso', 'permesso-ue-lungo-periodo'],
            faqs: [
                {
                    q: 'Quando devo chiedere il rinnovo del permesso di soggiorno?',
                    a: 'Almeno 90 giorni prima della scadenza (dal 22 maggio 2026; prima erano 60). Se sei in ritardo presenta subito la domanda.'
                },
                {
                    q: 'Quanto costa il rinnovo?',
                    a: 'Con il kit: 16 € di bollo, 30 € di spedizione e un bollettino di 70,46 € (fino a 1 anno) o 80,46 € (oltre 1 anno); per il permesso UE di lungo periodo 130,46 €. Minori e alcune categorie non pagano il contributo.'
                },
                {
                    q: 'Posso lavorare mentre aspetto il rinnovo?',
                    a: 'Sì: con la ricevuta della domanda puoi soggiornare e lavorare finché non ti viene comunicato un motivo di rifiuto, anche se la Questura supera i 90 giorni.'
                },
                {
                    q: 'Posso uscire dall\'Italia con la ricevuta?',
                    a: 'Puoi uscire e rientrare senza visto, ma senza transitare in altri Paesi Schengen, neanche con uno scalo. Porta passaporto, vecchio permesso e ricevuta.'
                },
                {
                    q: 'Il permesso è scaduto: cosa rischio?',
                    a: 'Se è scaduto da più di 60 giorni senza domanda di rinnovo puoi essere espulso. Presenta subito la domanda e chiedi aiuto a un Patronato.'
                },
                {
                    q: 'Sono stato all\'estero per molti mesi: posso rinnovare?',
                    a: 'No, se sei stato via senza interruzioni per più di 6 mesi (per i permessi di almeno 2 anni: per più di metà della durata del permesso), salvo obblighi militari o gravi motivi documentati.'
                }
            ]
        },
        {
            id: 'kit-postale-guida',
            slug: 'kit-postale-permesso-soggiorno',
            title: 'Kit postale permesso soggiorno',
            mainEntity: 'Ministero dell\'Interno',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Come compilare i moduli del kit delle Poste per chiedere o rinnovare il permesso di soggiorno, quanto costa e che cosa succede dopo la spedizione.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Il kit è la busta con la striscia gialla che si ritira alle Poste per molti tipi di permesso di soggiorno. Contiene due moduli: il primo è obbligatorio, il secondo serve a chi ha un reddito o chiede un permesso per lavoro. Si consegna in un ufficio postale con Sportello Amico.',
            prerequisites: ['Kit ritirato in posta', 'Penna nera', 'Codice Fiscale'],
            whenToDo: 'Ogni volta che devi richiedere o rinnovare un permesso tramite Poste.',
            doNow: [
                'Scrivi in stampatello e usa solo una penna nera.',
                'Compila il Modulo 1 con i tuoi dati e quelli del passaporto: è obbligatorio per tutti.',
                'Compila il Modulo 2 solo se hai un reddito o chiedi un permesso per lavoro.',
                'Applica la marca da bollo da 16 euro nello spazio indicato, senza coprire i dati.',
                'Porta il kit aperto in un ufficio postale con Sportello Amico: l’impiegato lo controlla prima della spedizione.',
            ],
            steps: [
                'Scrivi in stampatello e usa solo una penna nera.',
                'Compila il Modulo 1 con i tuoi dati e quelli del passaporto: è obbligatorio per tutti.',
                'Compila il Modulo 2 solo se hai un reddito o chiedi un permesso per lavoro.',
                'Applica la marca da bollo da 16 euro nello spazio indicato, senza coprire i dati.',
                'Porta il kit aperto in un ufficio postale con Sportello Amico: l’impiegato lo controlla prima della spedizione.',
                'Allo sportello ricevi la ricevuta e la data dell’appuntamento in Questura: presentati con passaporto e fotografie, poi ritira il permesso quando è pronto.',
            ],
            dontDo: [
                'Non inserire documenti originali nel kit (solo fotocopie).',
                'Non chiudere la busta prima di andare in posta.',
                'Non cancellare o usare correttori sui moduli.'
            ],
            commonErrors: [
                'Sbagliare il codice della provincia o dello stato estero.',
                'Dimenticare di barrare la casella relativa al tipo di richiesta.',
                'Scrivere fuori dai margini delle caselle.',
                'Aspettare gli ultimi giorni prima della scadenza per chiedere il rinnovo.'
            ],
            askHelpWhen: [
                'Se hai dubbi sui codici da inserire.',
                'Se hai figli a carico da inserire nel permesso.'
            ],
            whoCanHelp: [
                'Operatori di Patronato',
                'Mediazioni culturali',
                'Personale Poste (solo per la spedizione)'
            ],
            whereToDo: 'A casa per la compilazione, in Posta per l\'invio.',
            timeToComplete: '30-45 minuti.',
            practicalDisclaimer: 'Non tutti i permessi si chiedono con il kit: alcuni si chiedono solo in Questura. L’elenco aggiornato è sul sito della Polizia di Stato.',
            sources: [
                {
                    title: 'Istruzioni compilazione moduli',
                    organization: 'Poste Italiane',
                    url: 'https://www.portaleimmigrazione.it/',
                    type: 'official',
                    usedFor: 'Specifiche tecniche di spedizione.',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Guida al Kit',
                    organization: 'Cinformi',
                    url: 'https://www.cinformi.it/',
                    type: 'nonprofit',
                    usedFor: 'Esempi di compilazione moduli.',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Titoli di soggiorno',
                    organization: 'Ministero dell’Interno',
                    url: 'https://www.interno.gov.it/it/temi/immigrazione-e-asilo/titoli-soggiorno',
                    type: 'official',
                    usedFor: 'Procedura e requisiti',
                    lastCheckedAt: '2026-10-16'
                },
                {
                    title: 'Permesso di soggiorno: come, dove e quanto costa',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/come-dove-e-quanto-costa',
                    type: 'official',
                    usedFor: 'Costi, moduli del kit e familiari.',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Il rilascio del permesso di soggiorno',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/225',
                    type: 'official',
                    usedFor: 'Termini, contributo e lavoro in attesa del permesso.',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Il rinnovo del permesso di soggiorno',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/il-rinnovo',
                    type: 'official',
                    usedFor: 'Quando chiedere il rinnovo.',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            checklist: [
                'Modulo 1 compilato',
                'Modulo 2 (se lavoratore)',
                'Fotocopia passaporto (tutte le pagine)',
                'Copie dei documenti per il motivo del permesso (lavoro, famiglia, studio)',
                'Bollettino pagato',
                'Busta aperta'
            ],
            relatedGlossaryTerms: ['Sportello Amico', 'Ricevuta assicurata', 'Marca da bollo'],
            faqs: [
                {
                    q: 'Quanto costa in tutto?',
                    a: 'Di solito 16 euro di marca da bollo, 30 euro per la spedizione, 30,46 euro per la tessera elettronica (permessi oltre 90 giorni) e un contributo di 40, 50 o 100 euro, secondo la durata e il tipo di permesso. I minori di 18 anni e chi chiede asilo non pagano il contributo.',
                },
                {
                    q: 'Entro quando va spedito?',
                    a: 'Per il primo permesso entro 8 giorni lavorativi dall’ingresso in Italia. Per il rinnovo almeno 60 giorni prima della scadenza.',
                },
                {
                    q: 'Posso lavorare mentre aspetto?',
                    a: 'Sì, se hai chiesto un permesso per lavoro o il rinnovo di un permesso che consente di lavorare, finché la Questura non comunica che ci sono ostacoli. Conserva la ricevuta delle Poste.',
                },
                {
                    q: 'Serve un kit per ogni familiare?',
                    a: 'Sì, una busta e un modulo per ciascuno, tranne i figli sotto i 14 anni.',
                },
            ],
        },
        {
            id: 'residenza-stranieri',
            slug: 'residenza-per-cittadini-stranieri',
            title: 'Residenza per cittadini stranieri',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Come richiedere l\'iscrizione anagrafica al Comune per chi ha un permesso di soggiorno.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Comune',
            synthesis: 'La residenza è fondamentale per l\'accesso ai servizi sociali, sanitari e per la cittadinanza.',
            steps: [
                'Recati all\'Ufficio Anagrafe del Comune dove dimori',
                'Presenta il passaporto e il permesso di soggiorno valido (o la ricevuta di rinnovo)',
                'Dimostra il titolo di occupazione dell\'alloggio (contratto affitto o dichiarazione ospitalità)',
                'Attendi l\'accertamento dei vigili urbani entro 45 giorni'
            ],
            checklist: [
                'Permesso di soggiorno originale',
                'Contratto di affitto',
                'Modulo di richiesta compilato'
            ],
            sources: [
                {
                    title: 'Iscrizione anagrafica stranieri',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.interno.gov.it/',
                    type: 'official',
                    usedFor: 'Normativa anagrafe',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'tessera-sanitaria-ssn',
            slug: 'tessera-sanitaria-iscrizione-ssn-stranieri',
            title: 'Tessera sanitaria / iscrizione SSN',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Come iscriversi al Servizio Sanitario Nazionale e ottenere il medico di base per cittadini stranieri.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'ASL / Ministero della Salute',
            synthesis: 'L\'iscrizione può essere obbligatoria (per chi lavora) o volontaria.',
            steps: [
                'Recati allo sportello scelta e revoca della ASL territoriale',
                'Presenta permesso di soggiorno o ricevuta della richiesta, documento d’identità, codice fiscale e autocertificazione di residenza o di dimora',
                'Scegli il medico di medicina generale tra quelli disponibili',
                'Ritira il certificato d\'iscrizione e attendi la tessera sanitaria plastificata'
            ],
            checklist: [
                'Codice fiscale ottenuto',
                'Permesso di soggiorno o ricevuta della richiesta pronti',
                'Autocertificazione di residenza o di dimora'
            ],
            sources: [
                {
                    title: 'Iscrizione al SSN per cittadini extra-UE: domande e risposte',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/new/it/faq/faq-cittadini-stranieri-con-regolare-permesso-di-soggiorno-che-non-appartengono-ai-paesi/?tema=Assistenza+sanitaria+paesi+extra+UE',
                    type: 'official',
                    usedFor: 'Documenti da portare alla ASL',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Come si fa a curarsi in Italia?',
                    organization: 'Portale Integrazione Migranti',
                    url: 'https://integrazionemigranti.gov.it/it-it/Ricerca-news/Dettaglio-news/id/2641/Come-si-fa-a-curarsi-in-Italia-Gli-stranieri-possono-iscriversi-al-Servizio-Sanitario-Nazionale',
                    type: 'official',
                    usedFor: 'Iscrizione volontaria e tesserino STP',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'D.Lgs. 286/1998, art. 34',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-07-25;286~art34',
                    type: 'official',
                    usedFor: 'Contributo per l’iscrizione volontaria',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'D.Lgs. 286/1998, art. 35',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-07-25;286~art35',
                    type: 'official',
                    usedFor: 'Cure per chi non ha il permesso',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Ho solo la ricevuta del permesso di soggiorno: posso iscrivermi al Servizio sanitario?',
                    a: 'Sì, vale sia per il primo permesso sia per il rinnovo. Se aspetti il primo permesso per lavoro porta anche le copie del nulla osta e del contratto di soggiorno; per il ricongiungimento familiare basta quella del nulla osta.',
                },
                {
                    q: 'Quanto costa l’iscrizione volontaria al Servizio sanitario?',
                    a: 'Almeno 2.000 euro l’anno, compresi i familiari a carico. Per chi studia sono 700 euro e per chi lavora alla pari 1.200 euro, ma in questi due casi i familiari non sono coperti.',
                },
                {
                    q: 'Mio padre ha più di 65 anni ed è arrivato con il ricongiungimento: è coperto?',
                    a: 'Non in automatico. Può fare l’iscrizione volontaria, portando alla ASL anche la ricevuta del contributo pagato con F24, oppure avere un’assicurazione sanitaria privata.',
                },
                {
                    q: 'Non ho il permesso di soggiorno: posso farmi curare?',
                    a: 'Sì, per le cure urgenti o essenziali, in ospedale e in ambulatorio. Chiedi alla ASL il tesserino STP, che vale sei mesi e si può rinnovare. Chi ti cura non può segnalarti alle autorità, salvo i casi in cui il referto è obbligatorio anche per un italiano.',
                },
            ]
        },
        {
            id: 'ricongiungimento-familiare',
            slug: 'ricongiungimento-familiare-orientamento',
            title: 'Ricongiungimento familiare orientamento',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'intermedia',
            estimatedMinutes: 15,
            summary: 'La procedura per portare in Italia i propri familiari (coniuge, figli, genitori).',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-13',
            mainEntity: 'Sportello Unico per l\'Immigrazione (Prefettura)',
            synthesis: 'Richiede il Nulla Osta della Prefettura dimostrando reddito e alloggio idoneo.',
            steps: [
                'Verifica di avere i requisiti di reddito annuo (parametro assegno sociale)',
                'Controlla da quanto tempo vivi legalmente in Italia: per chiedere il ricongiungimento di coniuge, figli maggiorenni a carico e genitori servono almeno 2 anni di soggiorno legale ininterrotto. Il requisito non vale per i figli minori né se hai la protezione internazionale (art. 28, comma 1-bis, D.Lgs. 286/1998)',
                'Ottieni il certificato di idoneità alloggiativa dal Comune',
                'Invia la domanda telematicamente allo Sportello Unico (Nulla Osta)',
                'Una volta ottenuto il Nulla Osta, il familiare può chiedere il visto al consolato italiano all\'estero'
            ],
            checklist: [
                'Reddito minimo verificato',
                'Verificati i 2 anni di soggiorno legale, se richiesti',
                'Idoneità alloggiativa ottenuta',
                'Documenti familiari tradotti e legalizzati'
            ],
            sources: [
                {
                    title: 'Ricongiungimento familiare',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.interno.gov.it/',
                    type: 'official',
                    usedFor: 'Procedura Nulla Osta',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'permesso-ue-lungo-periodo',
            slug: 'permesso-soggiorno-ue-lungo-periodo-ex-carta',
            title: 'Permesso UE lungo periodo',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'intermedia',
            estimatedMinutes: 10,
            summary: 'Come ottenere il permesso di soggiorno a tempo indeterminato dopo 5 anni di residenza.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Questura',
            synthesis: 'Permesso che non scade, garantisce diritti quasi pari ai cittadini UE.',
            prerequisites: ['Soggiorno regolare da almeno 5 anni', 'Reddito non inferiore all\'assegno sociale', 'Superamento test di lingua italiana (livello A2)'],
            steps: [
                'Prenota e supera il test di lingua italiana presso i centri abilitati',
                'Raccogli i CUD/Unico degli ultimi anni',
                'Presenta la domanda tramite kit postale specifico',
                'Attendi la convocazione per il fotosegnalamento'
            ],
            checklist: [
                '5 anni di residenza compiuti',
                'Test A2 superato',
                'Certificato casellario giudiziale'
            ],
            sources: [
                {
                    title: 'Permesso di soggiorno UE per soggiornanti di lungo periodo',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/',
                    type: 'official',
                    usedFor: 'Requisiti e test lingua',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'conversione-permesso',
            slug: 'conversione-permesso-soggiorno-orientamento',
            title: 'Conversione permesso orientamento',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'intermedia',
            estimatedMinutes: 10,
            summary: 'Come cambiare il motivo del proprio soggiorno (es. da studio a lavoro).',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Questura / Sportello Unico',
            synthesis: 'Trasformazione del titolo di soggiorno in presenza di nuovi requisiti.',
            steps: [
                'Verifica se la conversione è soggetta a quote (Decreto Flussi) o fuori quota',
                'Presenta domanda di conversione prima della scadenza del permesso attuale',
                'Se da studio a lavoro, dimostra di avere un contratto di lavoro o partita IVA',
                'Completa la procedura in Questura dopo il Nulla Osta'
            ],
            checklist: [
                'Contratto di lavoro firmato',
                'Permesso attuale valido',
                'Domanda telematica inviata'
            ],
            sources: [
                {
                    title: 'Conversione del permesso di soggiorno',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.interno.gov.it/',
                    type: 'official',
                    usedFor: 'Casi di conversione',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'cittadinanza-base',
            slug: 'cittadinanza-italiana-orientamento-base',
            title: 'Cittadinanza: orientamento base',
            category: 'immigrazione',
            audience: ['stranieri'],
            level: 'avanzata',
            estimatedMinutes: 20,
            summary: 'Le vie principali per diventare cittadini italiani: per residenza o per matrimonio.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Ministero dell\'Interno (Prefettura)',
            synthesis: 'Processo lungo e complesso che richiede fedina penale pulita, reddito e conoscenza della lingua.',
            steps: [
                'Verifica gli anni di residenza ininterrotta (10 anni per extracomunitari, 4 per comunitari)',
                'Oppure verifica i termini se sposato con cittadino italiano (2 anni se residenti in Italia)',
                'Ottieni il certificato di conoscenza della lingua italiana (livello B1)',
                'Recupera i certificati penali dal paese d\'origine (legalizzati e tradotti)',
                'Invia la domanda online sul portale del Ministero dell\'Interno (accedi con SPID) e conserva il numero di protocollo'
            ],
            checklist: [
                'Residenza ininterrotta verificata',
                'Test lingua B1 superato',
                'Certificati originali esteri pronti',
                'Reddito ultimi 3 anni dimostrabile',
                'Passaporto, permesso di soggiorno e ricevuta del contributo (se previsto) pronti'
            ],
            sources: [
                {
                    title: 'Cittadinanza italiana',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.interno.gov.it/it/temi/cittadinanza-e-altri-diritti-civili/cittadinanza',
                    type: 'official',
                    usedFor: 'Requisiti e portale domande',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'titoli-soggiorno-sito-interno',
            slug: 'titoli-di-soggiorno-dove-verificarli-interno',
            title: 'Titoli di soggiorno: dove verificarli',
            category: 'immigrazione',
            audience: ['stranieri', 'cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            mainEntity: 'Ministero dell’Interno',
            summary: 'Tipologie, rinnovo e kit si verificano sulle pagine Interno e Questura, non sui gruppi social. Il portale istituzionale è il punto di partenza prima di Poste o appuntamento.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-14',
            steps: [
                'Apri la pagina del Ministero dell’Interno «Titoli di soggiorno».',
                'Identifica il titolo che hai o che chiedi (lavoro, famiglia, studio, UE lungo periodo, ecc.).',
                'Segui solo i canali indicati (kit Poste, Questura, portali): scadenze e documenti cambiano per tipologia.',
                'Per cittadinanza usa la scheda Interno dedicata, che è un procedimento diverso dal permesso.',
            ],
            commonErrors: ['Usare un elenco documenti trovato su un forum per un titolo diverso'],
            dontDo: ['Non pagare «agenzie» che tengono il passaporto originale senza ricevuta Questura/Poste'],
            checklist: ['Pagina Interno aperta', 'Tipologia titolo identificata', 'Scadenza annotata'],
            faqs: [
                { q: 'Il kit Poste vale per tutti i permessi?', a: 'No. Alcuni titoli seguono altri canali. La pagina Interno e la Questura lo specificano.' },
                { q: 'Posso viaggiare con la ricevuta?', a: 'Dipende dal titolo e dagli accordi. Verifica Questura/Interno, non un post.' },
            ],
            officialLinksV2: [
                { sourceId: 'permessoSoggiorno', useWhen: 'Scheda titoli di soggiorno', beforeOpening: [] },
                { sourceId: 'cittadinanzaInterno', useWhen: 'Se valuti la cittadinanza', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'Titoli di soggiorno',
                    organization: 'Ministero dell’Interno',
                    url: 'https://www.interno.gov.it/it/temi/immigrazione-e-asilo/titoli-soggiorno',
                    type: 'official',
                    usedFor: 'Quadro ufficiale dei titoli',
                    lastCheckedAt: '2026-08-14',
                },
            ],
        }
    ]
};

