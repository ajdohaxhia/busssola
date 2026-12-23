import { Module } from '@/types';

export const modulo_19_mobilita: Module = {
    id: 'modulo-19-mobilita',
    lastUpdated: '2026-12-21',
    title: 'Modulo 19: Mobilità e Veicoli',
    description: 'Gestisci le scadenze e gli adempimenti legati all\'auto e alla guida: multe, bollo e patente senza stress.',
    category: 'mobilita',
    difficulty: 'base',
    icon: 'Car',
    themeColor: 'accent-orange',
    lessons: [
        {
            id: 'leggere-verbale-multa',
            slug: 'multa-come-leggere-il-verbale',
            title: 'Multa: come leggere il verbale, scadenze e ricorso',
            mainEntity: 'Organo che ha emesso il verbale',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 6,
            estimatedCosts: 'Ricorso al Prefetto gratis; al Giudice di Pace contributo unificato da 43 €',
            summary: 'Controlla data di notifica, violazione e punti. Hai 5 giorni per lo sconto del 30%, 60 per pagare o per il Prefetto, 30 per il Giudice di Pace.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Il verbale dice che cosa ti viene contestato: norma violata, data e luogo, importo, punti e modi per pagare o ricorrere. I termini partono dalla notifica, non dal giorno dell\'infrazione.',
            prerequisites: [
                'Un verbale di multa notificato (o un avviso trovato sull\'auto)'
            ],
            whenToDo: 'Subito: lo sconto del 30% dura solo 5 giorni.',
            doNow: [
                'Segna la data di notifica',
                'Controlla se devi comunicare i dati del conducente'
            ],
            steps: [
                'Trova la data di notifica: è il giorno in cui ricevi la raccomandata. Se non la ritiri, la notifica vale comunque dopo 10 giorni dalla spedizione dell\'avviso di deposito. Con SEND conta quando apri il documento e, se non lo apri, scatta dopo un termine fisso.',
                'Controlla che sia arrivata in tempo: di regola va notificata entro 90 giorni dall\'infrazione (100 al proprietario se il conducente è stato fermato subito, 360 per chi risiede all\'estero). Se è tardi, non pagare: fallo valere con un ricorso.',
                'Controlla targa, modello, data, ora, luogo, articolo violato e, se c\'è una foto che non ti è chiara, chiedila all\'ufficio indicato sul verbale.',
                'Leggi l\'importo: sanzione minima più spese di accertamento e notifica. Entro 5 giorni la sanzione (non le spese) è ridotta del 30%, salvo quando sono previste sospensione della patente o confisca del veicolo. Entro 60 giorni paghi il minimo senza sconto.',
                'Controlla i punti: se la violazione li toglie e il conducente non è stato fermato, comunica chi guidava entro 60 giorni dalla notifica, anche se paghi e anche se guidavi tu. Se non lo fai rischi una sanzione da 291 a 1.166 €.',
                'Scegli una strada: paga, oppure fai ricorso al Prefetto entro 60 giorni (gratis) o al Giudice di Pace entro 30. Se paghi in misura ridotta non puoi più ricorrere.',
                'Se paghi, usa i canali indicati sul verbale (per esempio pagoPA, posta o banca), per l\'intero importo, e conserva la ricevuta per almeno 5 anni.'
            ],
            dontDo: [
                'Non ignorare la multa: senza pagamento né ricorso entro 60 giorni diventa esecutiva per la metà del massimo più le spese',
                'Non fare ricorso al Prefetto e anche al Giudice di Pace: il secondo sarebbe inammissibile',
                'Non pagare tramite link arrivati per SMS o email: usa solo i canali indicati sul verbale o il sito dell\'ente'
            ],
            commonErrors: [
                'Confondere l\'avviso sul parabrezza con il verbale notificato',
                'Contare i giorni dall\'infrazione invece che dalla notifica',
                'Pagare meno del dovuto (per esempio senza spese o con lo sconto oltre i 5 giorni): la somma vale solo come acconto',
                'Pagare e dimenticare di comunicare i dati del conducente'
            ],
            ifYouHaveProblems: [
                'Avevi già venduto il veicolo: comunicalo all\'ufficio che ha emesso il verbale con gli estremi dell\'atto di vendita',
                'La targa non è la tua per un errore di lettura: chiedi l\'archiviazione allo stesso ufficio entro 60 giorni',
                'Il veicolo circolava contro la tua volontà (per esempio rubato): allega la denuncia',
                'Importo oltre 200 € e reddito del nucleo fino a 10.628,16 € (più 1.032,91 € per ogni familiare convivente): puoi chiedere le rate entro 30 giorni, ma rinunci al ricorso'
            ],
            askHelpWhen: [
                'Arriva una cartella per una multa che non hai mai ricevuto: i termini per opporsi sono brevi',
                'Non sai quale ricorso scegliere: senti un\'associazione di consumatori o un avvocato'
            ],
            whoCanHelp: [
                'L\'ufficio indicato sul verbale (Polizia Locale, Carabinieri, Polizia Stradale)',
                'Prefettura (ricorso gratuito)',
                'Giudice di Pace del luogo dell\'infrazione'
            ],
            whereToDo: 'Sul verbale trovi l\'ufficio, i canali di pagamento e le indicazioni per il ricorso.',
            timeToComplete: '10 minuti.',
            practicalDisclaimer: 'I termini partono dalla notifica anche se non ritiri la raccomandata o non apri il messaggio. In caso di dubbio non aspettare.',
            officialLinksV2: [
                {
                    sourceId: 'sendNotificheDigitali',
                    useWhen: 'La multa è una notifica digitale: leggi il documento e la data che conta',
                    beforeOpening: ['SPID o CIE']
                }
            ],
            sources: [
                {
                    title: 'Codice della Strada (artt. 126-bis, 195, 196, 198, 201-204-bis)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1992-04-30;285',
                    type: 'official',
                    usedFor: 'Notifica, importi, sconto, punti, rate, ricorsi, adeguamento delle sanzioni',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'D.Lgs. 150/2011, art. 7: opposizione al verbale',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2011-09-01;150~art7',
                    type: 'official',
                    usedFor: 'Ricorso al Giudice di Pace entro 30 giorni',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Regolamento del Codice della Strada, art. 386',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1992-12-16;495~art386',
                    type: 'official',
                    usedFor: 'Veicolo venduto o targa letta male',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Testo unico sulle spese di giustizia, art. 13',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:2002-05-30;115~art13',
                    type: 'official',
                    usedFor: 'Contributo unificato',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Quando si perfeziona una notifica SEND',
                    organization: 'PagoPA S.p.A.',
                    url: 'https://notifichedigitali.it/perfezionamento',
                    type: 'official',
                    usedFor: 'Data di notifica digitale',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Polizia Stradale: sanzioni e sconto del 30%',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/46',
                    type: 'official',
                    usedFor: 'Pagamento ridotto entro 5 giorni',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Comunicato stampa del Consiglio dei Ministri n. 203 (22 dicembre 2026)',
                    organization: 'Governo Italiano',
                    url: 'https://www.governo.it/it/articolo/comunicato-stampa-del-consiglio-dei-ministri-n-203/33353',
                    type: 'official',
                    usedFor: 'Importi delle multe nel 2027',
                    lastCheckedAt: '2026-12-23'
                }
            ],
            checklist: [
                'Data di notifica segnata',
                'Notifica nei termini controllata',
                'Importo: con sconto entro 5 giorni, senza sconto entro 60',
                'Dati del conducente comunicati entro 60 giorni, se richiesti',
                'Ricorso presentato oppure ricevuta di pagamento conservata'
            ],
            relatedGlossaryTerms: ['Notifica', 'Ricorso', 'Punti patente'],
            relatedLessons: ['multa-ricorso', 'pagare-multa-online', 'patente-punti-verifica'],
            faqs: [
                {
                    q: 'Da quando si contano i 5 giorni per lo sconto del 30%?',
                    a: 'Dalla contestazione immediata o dalla notifica del verbale, non dalla data dell\'infrazione.'
                },
                {
                    q: 'Una multa arrivata dopo 90 giorni è valida?',
                    a: 'Se non è stata notificata nei termini l\'obbligo di pagare si estingue, ma devi farlo valere con un ricorso: se non fai nulla il verbale diventa esecutivo.'
                },
                {
                    q: 'Devo comunicare i dati del conducente anche se pago?',
                    a: 'Sì, se la violazione toglie punti e il conducente non è stato identificato: hai 60 giorni dalla notifica, anche se eri tu alla guida.'
                },
                {
                    q: 'Più multe ZTL nello stesso giorno: le pago tutte?',
                    a: 'Per i passaggi rilevati dalle telecamere nella stessa ZTL o area pedonale, o sullo stesso tratto con lo stesso divieto, si applica una sola sanzione per giorno di calendario.'
                },
                {
                    q: 'Meglio il Prefetto o il Giudice di Pace?',
                    a: 'Il Prefetto è gratuito, ma se respinge il ricorso paghi almeno il doppio del minimo. Il Giudice di Pace richiede il contributo unificato e decide la sanzione tra il minimo e il massimo.'
                },
                {
                    q: 'Le multe aumentano nel 2027?',
                    a: 'Per legge gli importi si adeguano all\'inflazione ogni due anni. L\'adeguamento è sospeso dal 2023 e il 22 dicembre 2026 il Governo ha annunciato un decreto-legge che lo sospende anche per il 2027. Al 23 dicembre il decreto non è ancora in Gazzetta Ufficiale. Conta l\'importo scritto sul verbale.'
                }
            ]
        },
        {
            id: 'pagare-multa-online',
            slug: 'pagare-multa-online-guida',
            title: 'Pagare multa online',
            mainEntity: 'PagoPA',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 4,
            summary: 'Come saldare le contravvenzioni tramite PagoPA, app IO o siti comunali.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Oggi la maggior parte delle multe può essere pagata digitalmente tramite il sistema PagoPA. Questo garantisce la certezza della ricezione e l\'aggiornamento immediato della tua posizione debitoria.',
            prerequisites: ['Verbale con avviso PagoPA (QR code o Codice Avviso)', 'App IO o accesso Home Banking'],
            whenToDo: 'Entro 5 giorni per lo sconto del 30%, o entro 60 giorni per l\'importo base.',
            doNow: [
                'Inquadra il codice QR presente sull\'avviso PagoPA con l\'App IO o l\'app della tua banca.',
                'In alternativa, collegati al portale del cittadino del Comune che ha emesso la multa.',
                'Inserisci il numero del verbale e la targa se richiesti.',
                'Scegli il metodo di pagamento (carta, conto corrente, PayPal).',
                'Scarica e conserva la ricevuta telematica (RT).'
            ],
            steps: [
                'Inquadra il codice QR presente sull\'avviso PagoPA con l\'App IO o l\'app della tua banca.',
                'In alternativa, collegati al portale del cittadino del Comune che ha emesso la multa.',
                'Inserisci il numero del verbale e la targa se richiesti.',
                'Scegli il metodo di pagamento (carta, conto corrente, PayPal).',
                'Scarica e conserva la ricevuta telematica (RT).'
            ],
            dontDo: [
                'Non fare un bonifico bancario generico se non espressamente indicato (il pagamento non verrebbe agganciato al verbale).',
                'Non pagare due volte se l\'app IO ti mostra ancora il debito (il sistema può metterci qualche ora ad aggiornarsi).',
                'Non smarrire la ricevuta digitale: è la tua unica prova di pagamento.'
            ],
            commonErrors: [
                'Inserire l\'importo sbagliato (es. dimenticare i centesimi).',
                'Usare bollettini postali vecchi non PagoPA se il verbale richiede il nuovo sistema.',
                'Pagare dopo la mezzanotte del 5° giorno perdendo lo sconto.'
            ],
            askHelpWhen: [
                'Se il sistema PagoPA dà errore ripetutamente.',
                'Se hai pagato ma ricevi comunque un sollecito.'
            ],
            whoCanHelp: [
                'Assistenza PagoPA',
                'Sportello telematico del Comune',
                'Tua banca (per problemi tecnici di pagamento)'
            ],
            whereToDo: 'Smartphone o PC.',
            timeToComplete: '5 minuti.',
            practicalDisclaimer: 'Il pagamento online effettuato nei giorni festivi o dopo l\'orario di cut-off bancario viene registrato il giorno lavorativo successivo.',
            sources: [
                {
                    title: 'Pagare con pagoPA',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://assistenza.pagopa.gov.it/hc/it/articles/31958790454417-Pagare-con-pagoPA',
                    type: 'official',
                    usedFor: 'Modi per pagare online e di persona',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Codice della strada, art. 202',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1992-04-30;285~art202',
                    type: 'official',
                    usedFor: 'Sconto del 30% e scadenze',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Codice della strada, art. 202-bis',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1992-04-30;285~art202bis',
                    type: 'official',
                    usedFor: 'Pagamento a rate',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Codice della strada, art. 203',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1992-04-30;285~art203',
                    type: 'official',
                    usedFor: 'Ricorso e mancato pagamento',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Pago la multa online il quinto giorno: ho ancora lo sconto del 30%?',
                    a: 'Sì, se i soldi arrivano all’ente entro due giorni dalla scadenza. Lo sconto però non c’è quando la violazione prevede la sospensione della patente o la confisca del veicolo.',
                },
                {
                    q: 'Posso pagare una multa a rate?',
                    a: 'Sì, se il verbale supera 200 euro e il reddito imponibile della famiglia non supera 10.628,16 euro, più 1.032,91 euro per ogni familiare che vive con te. Fai domanda entro 30 giorni dalla notifica: al Comune se la multa è della polizia locale, al prefetto se è di Polizia o Carabinieri. Così rinunci al ricorso; se entro 90 giorni non ti rispondono, la domanda è respinta.',
                },
                {
                    q: 'Dopo aver pagato la multa posso ancora fare ricorso?',
                    a: 'No, il pagamento chiude la questione. Se il verbale toglie punti, li perdi anche se hai pagato subito.',
                },
                {
                    q: 'Sono passati 60 giorni e non ho pagato la multa né fatto ricorso: quanto devo?',
                    a: 'La metà del massimo previsto per quella violazione, più le spese: molto più di quanto avresti pagato in tempo. Chiedi la cifra aggiornata all’ufficio che ha fatto il verbale.',
                },
            ],
            checklist: [
                'QR code o Codice Avviso individuato',
                'Importo corretto inserito',
                'Transazione confermata',
                'Ricevuta scaricata',
                'Ricevuta salvata in cloud o mail'
            ],
            relatedGlossaryTerms: ['PagoPA', 'IUV', 'Ricevuta Telematica']
        },
        {
            id: 'multa-ricorso',
            slug: 'multe-pagare-o-fare-ricorso',
            title: 'Multe: pagare o fare ricorso',
            mainEntity: 'Prefettura / Giudice di Pace',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'intermedia',
            estimatedMinutes: 8,
            summary: 'Valutare quando conviene contestare una multa e come presentare ricorso.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Il ricorso è l\'atto con cui si contesta la validità di una multa. Può essere presentato al Prefetto (gratuito ma raddoppia se perdi) o al Giudice di Pace (costo del contributo unificato). Pagare la multa estingue il diritto al ricorso.',
            prerequisites: ['Verbale notificato', 'Elementi di prova (foto, testimonianze, vizi di forma)'],
            whenToDo: 'Entro 60 giorni dalla notifica (Prefetto) o 30 giorni (Giudice di Pace).',
            doNow: [
                'Analizza il verbale alla ricerca di vizi di forma (targa errata, norma sbagliata, mancanza elementi obbligatori).',
                'Verifica se la notifica è avvenuta oltre i 90 giorni dall\'infrazione.',
                'Scegli tra Ricorso al Prefetto (raccomandata o PEC) o Giudice di Pace.',
                'Prepara lo scritto difensivo allegando prove (es. foto segnaletica assente, permesso ZTL valido).',
                'Se scegli il Prefetto, attendi l\'ordinanza (se non risponde entro i termini, il ricorso è accolto per silenzio-assenso).'
            ],
            steps: [
                'Analizza il verbale alla ricerca di vizi di forma (targa errata, norma sbagliata, mancanza elementi obbligatori).',
                'Verifica se la notifica è avvenuta oltre i 90 giorni dall\'infrazione.',
                'Scegli tra Ricorso al Prefetto (raccomandata o PEC) o Giudice di Pace.',
                'Prepara lo scritto difensivo allegando prove (es. foto segnaletica assente, permesso ZTL valido).',
                'Se scegli il Prefetto, attendi l\'ordinanza (se non risponde entro i termini, il ricorso è accolto per silenzio-assenso).'
            ],
            dontDo: [
                'Non pagare la multa se hai intenzione di fare ricorso: il pagamento equivale all\'accettazione della sanzione.',
                'Non fare ricorso basandoti solo sulla "buona fede" o scuse generiche: servono prove oggettive o vizi legali.',
                'Non dimenticare di firmare il ricorso, pena l\'inammissibilità.'
            ],
            commonErrors: [
                'Sbagliare l\'autorità a cui indirizzare il ricorso.',
                'Inviare il ricorso oltre i termini (30 o 60 giorni).',
                'Non allegare copia del verbale contestato.'
            ],
            askHelpWhen: [
                'Se la sanzione è molto elevata o comporta la sospensione della patente.',
                'Se il ricorso riguarda punti complessi del Codice della Strada.'
            ],
            whoCanHelp: [
                'Associazioni dei consumatori',
                'Avvocato (per ricorsi complessi)',
                'Sportello del Cittadino del Comune'
            ],
            whereToDo: 'PEC, Raccomandata A/R o deposito presso la cancelleria del Giudice di Pace.',
            timeToComplete: '2 ore per la preparazione del documento.',
            practicalDisclaimer: 'Se il ricorso al Prefetto viene respinto, la sanzione sarà pari al doppio del minimo edittale (circa il doppio della multa originale).',
            sources: [
                {
                    title: 'Come fare ricorso al Prefetto',
                    organization: 'Ministero dell\'Interno',
                    url: 'https://www.prefettura.it/',
                    type: 'official',
                    usedFor: 'Procedure e modulistica ricorsi.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Vizio di forma individuato',
                'Termini (30/60gg) rispettati',
                'Autorità scelta (Prefetto/GdP)',
                'Documento firmato',
                'Prove allegate'
            ],
            relatedGlossaryTerms: ['Prefetto', 'Giudice di Pace', 'Vizio di forma']
        },
        {
            id: 'patente-rinnovo',
            slug: 'patente-rinnovo-procedura',
            title: 'Patente: rinnovo',
            mainEntity: 'Ministero delle Infrastrutture e dei Trasporti',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Scadenze, costi e passaggi per rinnovare la validità della patente di guida.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'La patente B scade ogni 10 anni fino ai 50 anni di età, poi ogni 5 anni. Il rinnovo consiste in una visita medica per l\'accertamento dei requisiti fisici e psichici. La nuova scadenza coinciderà con il giorno del tuo compleanno.',
            prerequisites: ['Patente in scadenza o scaduta da meno di 5 anni', 'Una foto tessera recente'],
            whenToDo: 'Fino a 4 mesi prima della scadenza indicata sul documento.',
            doNow: [
                'Prenota una visita medica presso una ASL, un\'autoscuola o un centro abilitato.',
                'Paga i bollettini PagoPA (Tariffa N004 per diritti motorizzazione e bollo).',
                'Recati alla visita con patente, codice fiscale e occhiali (se necessari).',
                'Il medico rilascia un documento provvisorio valido per guidare.',
                'Ricevi la nuova patente a casa tramite posta assicurata (costo circa 7€ da pagare al postino).'
            ],
            steps: [
                'Prenota una visita medica presso una ASL, un\'autoscuola o un centro abilitato.',
                'Paga i bollettini PagoPA (Tariffa N004 per diritti motorizzazione e bollo).',
                'Recati alla visita con patente, codice fiscale e occhiali (se necessari).',
                'Il medico rilascia un documento provvisorio valido per guidare.',
                'Ricevi la nuova patente a casa tramite posta assicurata (costo circa 7€ da pagare al postino).'
            ],
            dontDo: [
                'Non guidare con la patente scaduta: rischi una multa pesante e il ritiro del documento.',
                'Non aspettare che la patente sia scaduta da oltre 5 anni (dovrai rifare gli esami teorici e pratici).',
                'Non dimenticare di dichiarare patologie croniche (es. diabete) che potrebbero influenzare la durata del rinnovo.'
            ],
            commonErrors: [
                'Dimenticare di portare la ricevuta dei pagamenti PagoPA alla visita.',
                'Non avere con sé la foto tessera cartacea (se il medico non la acquisisce digitalmente).',
                'Fornire un indirizzo di recapito dove non c\'è nessuno per ritirare la raccomandata.'
            ],
            askHelpWhen: [
                'Se hai patologie che richiedono la Commissione Medica Locale.',
                'Se la nuova patente non arriva a casa dopo 15 giorni.'
            ],
            whoCanHelp: [
                'Autoscuole (gestiscono tutta la pratica)',
                'Centri medici abilitati',
                'Uffici della Motorizzazione Civile'
            ],
            whereToDo: 'Visita medica presso centri autorizzati, ricezione documento a casa.',
            timeToComplete: '30 minuti per la visita, 7 giorni per la ricezione.',
            practicalDisclaimer: 'Il documento provvisorio rilasciato dal medico vale solo in Italia; non puoi guidare all\'estero finché non arriva la patente nuova.',
            sources: [
                {
                    title: 'Rinnovo patente',
                    organization: 'Il Portale dell\'Automobilista',
                    url: 'https://www.ilportaledellautomobilista.it/',
                    type: 'official',
                    usedFor: 'Pagamento bollettini e verifica scadenza.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Data scadenza controllata',
                'Bollettini PagoPA pagati',
                'Visita medica prenotata',
                'Foto tessera pronta',
                'Nuova patente ricevuta'
            ],
            relatedGlossaryTerms: ['Motorizzazione', 'Commissione Medica Locale', 'Portale dell\'Automobilista']
        },
        {
            id: 'patente-punti-verifica',
            slug: 'patente-punti-e-verifica',
            title: 'Patente: punti e verifica',
            mainEntity: 'Il Portale dell\'Automobilista',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come controllare il saldo punti della propria patente e come recuperare i punti persi.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Ogni patente parte con 20 punti. In assenza di infrazioni, si riceve un bonus di 2 punti ogni 2 anni (fino a un massimo di 30). In caso di infrazioni, i punti vengono decurtati. È possibile controllare il saldo online o via telefono.',
            prerequisites: ['SPID o CIE per l\'accesso online'],
            whenToDo: 'Periodicamente per monitorare il proprio stato o dopo aver ricevuto una multa che comporta decurtazione.',
            doNow: [
                'Accedi al "Portale dell\'Automobilista" con SPID o CIE.',
                'Vai nella sezione "Estratto conto punti" per vedere il saldo attuale e lo storico.',
                'In alternativa, chiama lo 06 45775962: è un servizio automatico attivo 24h, al costo di una telefonata urbana.',
                'Se hai perso punti, verifica se hai diritto al recupero automatico (2 anni senza infrazioni riportano a 20 punti se ne avevi meno).',
                'Valuta l\'iscrizione a un corso di recupero punti presso un\'autoscuola se il saldo è critico.'
            ],
            steps: [
                'Accedi al "Portale dell\'Automobilista" con SPID o CIE.',
                'Vai nella sezione "Estratto conto punti" per vedere il saldo attuale e lo storico.',
                'In alternativa, chiama lo 06 45775962: è un servizio automatico attivo 24h, al costo di una telefonata urbana.',
                'Se hai perso punti, verifica se hai diritto al recupero automatico (2 anni senza infrazioni riportano a 20 punti se ne avevi meno).',
                'Valuta l\'iscrizione a un corso di recupero punti presso un\'autoscuola se il saldo è critico.'
            ],
            dontDo: [
                'Non aspettare di arrivare a zero punti: scatta l\'obbligo di revisione della patente (nuovo esame teorico e pratico).',
                'Non dimenticare di comunicare i dati del conducente, se il verbale li chiede, entro 60 giorni dalla notifica: senza un motivo giustificato e documentato paghi un\'altra sanzione, da 291 € a 1.166 € (art. 126-bis del Codice della Strada).'
            ],
            commonErrors: [
                'Pensare che i punti si recuperino pagando la multa (il pagamento e la decurtazione sono processi diversi).',
                'Non sapere che per i neopatentati (primi 3 anni) le sanzioni in punti sono raddoppiate.'
            ],
            askHelpWhen: [
                'Se il saldo punti sul portale non corrisponde a quello che ti aspetti.',
                'Se ricevi un preavviso di sospensione della patente.'
            ],
            whoCanHelp: [
                'Motorizzazione Civile',
                'Autoscuole',
                'Polizia Stradale'
            ],
            whereToDo: 'Online (Portale dell\'Automobilista) o App iPatente.',
            timeToComplete: '5 minuti.',
            practicalDisclaimer: 'Il saldo punti non viene aggiornato immediatamente dopo l\'infrazione, ma solo dopo che il verbale è diventato definitivo.',
            sources: [
                {
                    title: 'Verifica Punti Patente',
                    organization: 'Il Portale dell\'Automobilista',
                    url: 'https://www.ilportaledellautomobilista.it/web/portale-automobilista/saldo-punti-patente',
                    type: 'official',
                    usedFor: 'Saldo online e servizio telefonico automatico',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Art. 126-bis del Codice della Strada (punti e dati del conducente)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1992-04-30;285~art126bis',
                    type: 'official',
                    usedFor: 'Termine e sanzione per i dati del conducente',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Patente a punti',
                    organization: 'Ministero delle Infrastrutture e dei Trasporti',
                    url: 'https://www.mit.gov.it/come-fare-per/patenti-mezzi-e-abilitazioni/patente-punti',
                    type: 'official',
                    usedFor: 'Errori nel saldo, avvisi e corsi di recupero',
                    lastCheckedAt: '2026-12-23',
                }
            ],
            faqs: [
                {
                    q: 'Perché il mio saldo punti non è aggiornato?',
                    a: 'I punti si tolgono solo dopo che hai pagato, che i ricorsi sono finiti o che sono scaduti i termini per farli. Da allora la polizia ha 30 giorni per registrare la perdita.',
                },
                {
                    q: 'Il saldo punti è sbagliato: a chi mi rivolgo?',
                    a: 'All’ufficio di polizia che ha fatto il verbale: è l’unico che può correggere il punteggio, anche quando hai vinto il ricorso e i punti non sono tornati.',
                },
                {
                    q: 'Quanti punti recupero con un corso?',
                    a: '6 con le patenti A e B, 9 con quelle professionali come C, D e CQC. Puoi iscriverti solo se ti resta almeno un punto.',
                },
                {
                    q: 'Mi avvisano quando perdo punti?',
                    a: 'Dal 1° ottobre 2020 la lettera a casa non arriva più. Ricevi un’email solo se sei registrato al Portale dell’Automobilista, dove trovi anche la comunicazione in PDF.',
                },
            ],
            checklist: [
                'Accesso Portale effettuato',
                'Saldo punti visualizzato',
                'Storico infrazioni controllato',
                'Bonus biennale verificato',
                'App iPatente scaricata'
            ],
            relatedGlossaryTerms: ['Neopatentato', 'Revisione patente', 'Bonus punti']
        },
        {
            id: 'bollo-auto-guida',
            slug: 'bollo-auto-pagamento-scadenze',
            title: 'Bollo auto: quando si paga e chi è esente',
            mainEntity: 'ACI',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come trovare la scadenza e l\'importo, dove pagare e chi non paga nel 2027: l\'esenzione vale per un\'auto a benzina o diesel fino a 80 kW a persona.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Il bollo auto è una tassa di possesso gestita dalle Regioni. Si paga ogni anno entro l\'ultimo giorno del mese successivo a quello di scadenza. L\'importo dipende dalla potenza del motore (kW) e dalla classe ambientale (Euro). Nel 2027 ogni persona è esente per un veicolo, di regola un\'auto a benzina o diesel fino a 80 kW.',
            prerequisites: ['Targa del veicolo'],
            whenToDo: 'Ogni anno, di regola nel mese dopo quello in cui finisce il bollo precedente.',
            doNow: [
                'Verifica la scadenza e l\'importo sul sito dell\'ACI o tramite l\'app IO.',
                'Se il termine per pagare cade nel 2027, controlla i kW alla voce P.2 del documento di circolazione: fino a 80 kW puoi essere esente, per un solo veicolo.',
                'Controlla se hai diritto ad altre esenzioni (es. auto elettriche, Legge 104, auto storiche).',
                'Effettua il pagamento tramite PagoPA (online, tabaccheria, posta).',
                'Conserva la ricevuta per almeno 3 anni (la richiesta si prescrive alla fine del terzo anno successivo a quello del pagamento).',
                'Se paghi in ritardo, aggiungi sanzioni e interessi (ridotti se paghi entro l\'anno col ravvedimento operoso).'
            ],
            steps: [
                'Verifica la scadenza e l\'importo sul sito dell\'ACI o tramite l\'app IO.',
                'Se il termine per pagare cade nel 2027, controlla i kW alla voce P.2 del documento di circolazione: fino a 80 kW puoi essere esente, per un solo veicolo.',
                'Controlla se hai diritto ad altre esenzioni (es. auto elettriche, Legge 104, auto storiche).',
                'Effettua il pagamento tramite PagoPA (online, tabaccheria, posta).',
                'Conserva la ricevuta per almeno 3 anni (la richiesta si prescrive alla fine del terzo anno successivo a quello del pagamento).',
                'Se paghi in ritardo, aggiungi sanzioni e interessi (ridotti se paghi entro l\'anno col ravvedimento operoso).'
            ],
            dontDo: [
                'Non circolare senza aver pagato: sebbene non sia un documento da mostrare durante i controlli su strada, rischi il fermo amministrativo del veicolo dopo vari solleciti.',
                'Non dimenticare di pagare il bollo anche se l\'auto è ferma in garage.',
                'Non pagare l\'importo dell\'anno scorso senza verificare se ci sono stati aumenti regionali.',
                'Non rimandare al 2027 un bollo da pagare entro dicembre 2026: non diventa esente e si aggiungono sanzione e interessi.'
            ],
            commonErrors: [
                'Sbagliare il calcolo dei kW se si guarda solo la potenza in CV.',
                'Pagare alla regione sbagliata se hai cambiato residenza da poco.',
                'Pensare di essere esente perché non è arrivato l\'avviso di scadenza.',
                'Dimenticare di pagare dopo il primo acquisto di un\'auto usata.'
            ],
            askHelpWhen: [
                'Se ricevi un accertamento per un bollo che hai già pagato.',
                'Se vuoi chiedere il rimborso per un pagamento doppio.'
            ],
            whoCanHelp: [
                'Ufficio Tributi della propria Regione',
                'Delegazioni ACI',
                'Agenzia delle Entrate (solo per Sardegna e Friuli V.G.)'
            ],
            whereToDo: 'Online (ACI, App IO) o fisicamente (Tabaccai, Poste).',
            timeToComplete: '5 minuti.',
            practicalDisclaimer: 'Dal 2020 i pagamenti del bollo auto devono transitare obbligatoriamente su PagoPA.',
            sources: [
                {
                    title: 'Guida al bollo auto',
                    organization: 'ACI',
                    url: 'https://aci.gov.it/approfondimento/guida-al-bollo-auto/',
                    type: 'official',
                    usedFor: 'Scadenze, servizi per calcolare e pagare, regole dell\'esenzione 2027',
                    lastCheckedAt: '2026-12-23'
                },
                {
                    title: 'Decreto-legge 162/2026, art. 2, convertito dalla legge 209/2026',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026;162~art2',
                    type: 'official',
                    usedFor: 'Esenzione dal bollo per il 2027',
                    lastCheckedAt: '2026-12-23'
                }
            ],
            checklist: [
                'Scadenza verificata',
                'Importo calcolato',
                'Pagamento effettuato',
                'Ricevuta salvata',
                'Controllo esenzioni fatto'
            ],
            relatedGlossaryTerms: ['Tassa di possesso', 'kW', 'Ravvedimento operoso'],
            faqs: [
                {
                    q: 'Chi non paga il bollo auto nel 2027?',
                    a: 'Ogni persona, per un\'auto a benzina o diesel fino a 80 kW (anche ibrida o con GPL o metano), se è assicurata e se il termine per pagare cade tra il 1° gennaio e il 31 dicembre 2027. Chi non ha un\'auto entro il limite può avere l\'esenzione per una moto o un ciclomotore a benzina.'
                },
                {
                    q: 'Ho più auto fino a 80 kW: quale è esente?',
                    a: 'Quella con meno kW; a parità di potenza, quella con il bollo più basso. Non puoi scegliere tu.'
                },
                {
                    q: 'Il mio bollo si rinnova a dicembre 2026: devo pagarlo?',
                    a: 'Sì. Se l\'ultimo giorno utile è entro il 31 dicembre 2026 il bollo resta dovuto, anche se copre mesi del 2027.'
                },
                {
                    q: 'Devo fare domanda per l\'esenzione 2027?',
                    a: 'La legge non prevede una domanda nazionale. Le istruzioni le danno le Regioni: guarda il sito della tua, soprattutto se hai l\'addebito automatico o se vivi in una Regione a statuto speciale o nelle Province di Trento e Bolzano, dove serve prima un accordo con lo Stato.'
                },
                {
                    q: 'Come trovo i kW della mia auto?',
                    a: 'Sono alla voce P.2 del documento di circolazione. 80 kW corrispondono a circa 109 cavalli.'
                }
            ]
        },
        {
            id: 'cambio-residenza-patente',
            slug: 'cambio-residenza-su-patente-libretto',
            title: 'Cambio di residenza: cosa fare per patente e libretto',
            mainEntity: 'Comune e Motorizzazione Civile',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 4,
            estimatedCosts: 'Gratis',
            summary: 'Non devi rifare patente e libretto: indica i veicoli quando cambi residenza in Comune. È gratis, senza adesivi; poi controlla l\'attestato online.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            synthesis: 'La richiesta si fa insieme al cambio di residenza: il Comune comunica il nuovo indirizzo, la Motorizzazione aggiorna l\'Archivio nazionale dei veicoli e il PRA riceve i dati. Non arrivano adesivi né nuovi documenti.',
            prerequisites: [
                'Nuovo indirizzo di residenza',
                'Numero di patente e targhe dei veicoli intestati a te'
            ],
            whenToDo: 'Insieme alla domanda di residenza nel nuovo Comune, o quando cambi casa nello stesso Comune.',
            doNow: [
                'Tieni a portata di mano patente e targhe quando presenti la domanda di residenza'
            ],
            steps: [
                'Quando chiedi il cambio di residenza (o di abitazione) in Comune, o con il servizio online di ANPR se disponibile, indica patente e targhe dei veicoli intestati a te.',
                'Il Comune comunica la variazione al Ministero, che aggiorna l\'Archivio nazionale dei veicoli. Non arriva nessun adesivo e non si rifà la patente.',
                'Dopo qualche settimana accedi al Portale dell\'Automobilista con SPID o CIE, scegli «Accesso ai servizi» e poi «Attestato di residenza».',
                'Se l\'indirizzo è ancora quello vecchio, chiama l\'800 232323 da fisso (gratuito) o lo 06 45 77 59 27 da cellulare (a pagamento), lunedì–venerdì 8:00–20:00 e sabato 8:00–14:00, oppure scrivi a uco.dgmot@mit.gov.it con dati anagrafici, numero di patente, targhe, data del cambio e nuovo indirizzo.',
                'Se è aggiornata la Motorizzazione ma non il PRA, invia via PEC o email all\'ufficio PRA della tua provincia targa, documento di identità e attestato di residenza (ACI indica di norma 2–4 giorni lavorativi).'
            ],
            dontDo: [
                'Non aspettare adesivi per posta: non vengono più inviati per patente, auto, moto e ciclomotori',
                'Non chiedere una nuova patente solo per il cambio di indirizzo'
            ],
            commonErrors: [
                'Dimenticare le targhe di moto, ciclomotori o rimorchi nella domanda',
                'Pensare che valga anche per autobus, taxi, NCC o autocarri sopra 6 tonnellate: per i veicoli professionali la richiesta va fatta alla Motorizzazione',
                'Credere che il cambio di residenza aggiorni anche il contratto di assicurazione'
            ],
            ifYouHaveProblems: [
                'L\'attestato mostra il vecchio indirizzo: contatta l\'800 232323 (da cellulare lo 06 45 77 59 27) o uco.dgmot@mit.gov.it',
                'Il veicolo è in leasing o noleggio a lungo termine: chiedi alla società come aggiornare i dati'
            ],
            askHelpWhen: [
                'Il PRA non si aggiorna: scrivi all\'ufficio PRA della tua provincia',
                'Hai una macchina agricola: comunica il cambio entro 30 giorni all\'Ufficio della Motorizzazione (modello TT 2119)'
            ],
            whoCanHelp: [
                'Ufficio anagrafe del Comune',
                'Portale dell\'Automobilista: 800 232323 da fisso, 06 45 77 59 27 da cellulare',
                'Ufficio PRA della tua provincia (ACI)'
            ],
            whereToDo: 'Comune di residenza (o ANPR online); controllo sul Portale dell\'Automobilista.',
            timeToComplete: 'Pochi minuti, insieme alla pratica di residenza.',
            practicalDisclaimer: 'La procedura è gratuita. Avvisa anche l\'assicurazione: la provincia di residenza può cambiare il premio RC auto.',
            officialLinksV2: [
                {
                    sourceId: 'portaleAutomobilista',
                    useWhen: 'Scaricare l\'attestato di residenza registrato per patente e veicoli',
                    beforeOpening: ['SPID o CIE']
                }
            ],
            sources: [
                {
                    title: 'Cambio di residenza: documento di circolazione e PRA',
                    organization: 'ACI',
                    url: 'https://aci.gov.it/pratica-auto/cambio-di-residenza/',
                    type: 'official',
                    usedFor: 'Aggiornamento automatico, gratuità, PRA',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Trasferimento di residenza degli intestatari di veicoli (avviso UMC)',
                    organization: 'Ministero delle Infrastrutture e dei Trasporti',
                    url: 'https://www.ilportaledellautomobilista.it/gms/dettaglioavviso.downloadallegato:download/175632/AVVISO$0020TRASFERIMENTO$0020RESIDENZA$0020O$0020SEDE.pdf',
                    type: 'official',
                    usedFor: 'Attestato di residenza, adesivi, veicoli professionali e società',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Aggiornamento della carta di circolazione per variazione di residenza',
                    organization: 'Il Portale dell\'Automobilista',
                    url: 'https://www.ilportaledellautomobilista.it/web/portale-automobilista/aggiornamento-carta-circolazione-variazione-residenza',
                    type: 'official',
                    usedFor: 'Numero verde e orari',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Contatti del Portale dell\'Automobilista',
                    organization: 'Il Portale dell\'Automobilista',
                    url: 'https://www.ilportaledellautomobilista.it/web/portale-automobilista/contatti',
                    type: 'official',
                    usedFor: 'Numero da chiamare da cellulare',
                    lastCheckedAt: '2026-12-21'
                }
            ],
            checklist: [
                'Patente e targhe indicate nella domanda di residenza',
                'Ricevuta del Comune conservata',
                'Attestato di residenza controllato sul Portale',
                'Compagnia di assicurazione avvisata'
            ],
            relatedGlossaryTerms: ['ANPR', 'DU (Documento Unico)', 'Motorizzazione'],
            relatedLessons: ['anpr-residenza', 'passaggio-proprieta-veicolo'],
            faqs: [
                {
                    q: 'Devo cambiare la patente quando cambio residenza?',
                    a: 'No: la nuova residenza viene registrata negli archivi della Motorizzazione, senza nuova patente e senza adesivi.'
                },
                {
                    q: 'Devo aggiornare il libretto (Documento unico)?',
                    a: 'No: il cambio di residenza non richiede di aggiornare il documento di circolazione.'
                },
                {
                    q: 'Quanto costa?',
                    a: 'Niente: la procedura è gratuita.'
                },
                {
                    q: 'Come dimostro la nuova residenza se me la chiedono?',
                    a: 'Scarica l\'attestato di residenza dal Portale dell\'Automobilista, con SPID o CIE.'
                },
                {
                    q: 'E se l\'intestatario è una società?',
                    a: 'La società o l\'ente deve chiedere l\'aggiornamento direttamente alla Motorizzazione entro 60 giorni dal cambio di sede.'
                }
            ]
        },
        {
            id: 'pass-disabili-richiesta',
            slug: 'pass-disabili-guida-richiesta',
            title: 'Pass disabili',
            mainEntity: 'Comune / ASL',
            category: 'mobilita',
            audience: ['disabili', 'caregiver'],
            level: 'base',
            estimatedMinutes: 7,
            summary: 'Come ottenere il Contrassegno Unificato Disabili Europeo (CUDE) per parcheggi e ZTL.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Il contrassegno disabili è un tagliando strettamente personale che permette di sostare negli spazi riservati e accedere alle zone a traffico limitato. Ha validità europea ed è rilasciato dal Comune di residenza previo accertamento medico.',
            prerequisites: ['Certificato della Commissione Medica Legale o del Medico Legale ASL'],
            whenToDo: 'In presenza di capacità di deambulazione sensibilmente ridotta o cecità assoluta.',
            doNow: [
                'Ottieni la certificazione medica dalla tua ASL di riferimento che attesti il diritto al contrassegno.',
                'Presenta la domanda al Sindaco del tuo Comune (solitamente tramite l\'Ufficio Protocollo o la Polizia Locale).',
                'Allega il certificato medico e due foto tessera.',
                'Una volta ottenuto, esponi sempre l\'ORIGINALE sul parabrezza (non fotocopie).',
                'Se viaggi in altri comuni, controlla se devi comunicare la targa preventivamente per la ZTL.'
            ],
            steps: [
                'Ottieni la certificazione medica dalla tua ASL di riferimento che attesti il diritto al contrassegno.',
                'Presenta la domanda al Sindaco del tuo Comune (solitamente tramite l\'Ufficio Protocollo o la Polizia Locale).',
                'Allega il certificato medico e due foto tessera.',
                'Una volta ottenuto, esponi sempre l\'ORIGINALE sul parabrezza (non fotocopie).',
                'Se viaggi in altri comuni, controlla se devi comunicare la targa preventivamente per la ZTL.'
            ],
            dontDo: [
                'Non usare il pass se il titolare non è a bordo del veicolo: è un reato (sostituzione di persona) e comporta multe pesanti e ritiro del pass.',
                'Non fotocopiare il pass per usarlo su più auto: deve essere spostato l\'originale.',
                'Non parcheggiare dove vige il divieto di sosta con rimozione (salvo diversa indicazione).'
            ],
            commonErrors: [
                'Dimenticare di rinnovare il pass (quelli permanenti scadono ogni 5 anni).',
                'Pensare che il pass dia diritto a parcheggiare ovunque gratuitamente (nelle strisce blu dipende dal regolamento comunale).',
                'Non comunicare il cambio targa se il pass è associato a un veicolo specifico per l\'accesso ZTL automatico.'
            ],
            askHelpWhen: [
                'Se devi viaggiare all\'estero (il CUDE è valido in UE, ma le regole di sosta variano).',
                'Se il pass viene smarrito o rubato (serve denuncia dai Carabinieri).'
            ],
            whoCanHelp: [
                'Ufficio Disabili del Comune',
                'Polizia Locale',
                'Associazioni di categoria (ANMIC, ecc.)'
            ],
            whereToDo: 'ASL per la visita, Comune per il rilascio.',
            timeToComplete: '15-30 giorni.',
            practicalDisclaimer: 'Il pass è legato alla persona, non al veicolo: può essere usato su qualsiasi auto su cui il disabile sta viaggiando.',
            sources: [
                {
                    title: 'Contrassegno unificato disabili europeo',
                    organization: 'ACI / Ministero delle Infrastrutture',
                    url: 'https://www.aci.it/i-servizi/per-la-mobilita/disabili.html',
                    type: 'official',
                    usedFor: 'Normativa e diritti.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Visita medica ASL fatta',
                'Domanda in Comune presentata',
                'Foto tessera consegnate',
                'Pass originale ritirato',
                'Scadenza segnata in calendario'
            ],
            relatedGlossaryTerms: ['CUDE', 'ZTL', 'Deambulazione ridotta']
        },
        {
            id: 'passaggio-proprieta-veicolo',
            slug: 'veicolo-venduto-passaggio-proprieta',
            title: 'Veicolo venduto: passaggio proprietà',
            mainEntity: 'ACI / PRA',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'I passaggi necessari per vendere o comprare un\'auto usata tra privati in sicurezza.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Il passaggio di proprietà consiste nell\'aggiornamento dell\'intestatario del veicolo presso il Pubblico Registro Automobilistico (PRA). Deve essere effettuato entro 60 giorni dalla firma dell\'atto di vendita autenticato.',
            prerequisites: ['Documento Unico di Circolazione (o libretto e certificato di proprietà)', 'Documenti d\'identità di venditore e acquirente'],
            whenToDo: 'Immediatamente dopo aver raggiunto un accordo di compravendita.',
            doNow: [
                'Autentica la firma del venditore sull\'atto di vendita (puoi farlo in Comune, all\'ACI, o presso uno STA).',
                'Entro 60 giorni, l\'acquirente deve registrare l\'atto al PRA e aggiornare il Documento Unico.',
                'Se vai in uno Sportello Telematico dell\'Automobilista (STA), la pratica è immediata.',
                'Il venditore deve conservare copia dell\'atto autenticato per prova di avvenuta vendita (utile per bollo e multe post-vendita).',
                'Comunica la vendita alla tua assicurazione per estinguere o trasferire la polizza.'
            ],
            steps: [
                'Autentica la firma del venditore sull\'atto di vendita (puoi farlo in Comune, all\'ACI, o presso uno STA).',
                'Entro 60 giorni, l\'acquirente deve registrare l\'atto al PRA and aggiornare il Documento Unico.',
                'Se vai in uno Sportello Telematico dell\'Automobilista (STA), la pratica è immediata.',
                'Il venditore deve conservare copia dell\'atto autenticato per prova di avvenuta vendita (utile per bollo e multe post-vendita).',
                'Comunica la vendita alla tua assicurazione per estinguere o trasferire la polizza.'
            ],
            dontDo: [
                'Non consegnare le chiavi e l\'auto senza aver autenticato la firma sull\'atto di vendita.',
                'Non fidarti se l\'acquirente dice "ci penso io al passaggio più tardi" senza andare insieme a uno sportello: resti tu il responsabile legale del veicolo.',
                'Non dimenticare di controllare se sul veicolo gravano fermi amministrativi prima di comprare.'
            ],
            commonErrors: [
                'Non aggiornare la carta di circolazione, rischiando multe pesanti.',
                'Smarrire il certificato di proprietà cartaceo (per i vecchi veicoli, ora è digitale).',
                'Non verificare l\'identità dell\'acquirente tramite documento originale.'
            ],
            askHelpWhen: [
                'Se dopo mesi ricevi multe per l\'auto venduta (significa che il passaggio non è stato registrato).',
                'Se l\'auto è ereditata (procedura specifica per successione).'
            ],
            whoCanHelp: [
                'Unità Territoriali ACI (PRA)',
                'Agenzie di pratiche auto (costo maggiore ma zero code)',
                'STA (Sportello Telematico dell\'Automobilista)'
            ],
            whereToDo: 'ACI, STA, o agenzie pratiche auto.',
            timeToComplete: '30-60 minuti presso uno STA.',
            practicalDisclaimer: 'Il costo del passaggio varia in base alla potenza del veicolo (kW) e alla provincia di residenza dell\'acquirente (IPT).',
            sources: [
                {
                    title: 'Passaggio di proprietà',
                    organization: 'ACI',
                    url: 'https://www.aci.it/i-servizi/guide-utili/guida-pratiche-auto/passaggio-di-proprieta.html',
                    type: 'official',
                    usedFor: 'Guida alle procedure e costi.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Documento Unico pronto',
                'Marca da bollo acquistata (se serve)',
                'Firma autenticata',
                'Pagamento IPT effettuato',
                'Assicurazione avvisata'
            ],
            relatedGlossaryTerms: ['PRA (Pubblico Registro Automobilistico)', 'STA', 'IPT (Imposta Provinciale di Trascrizione)']
        },
        {
            id: 'assicurazione-rca-controlli',
            slug: 'assicurazione-rca-cosa-controllare',
            title: 'Assicurazione RCA: cosa controllare',
            mainEntity: 'IVASS',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Come leggere il preventivo, verificare la copertura e evitare le truffe sulle polizze online.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'La polizza RCA è obbligatoria per legge. Oltre al prezzo, è fondamentale controllare i massimali, le franchigie e le clausole di esclusione (es. rivalsa). Verifica sempre che l\'impresa sia autorizzata per evitare di girare con una polizza falsa.',
            prerequisites: ['Targa del veicolo', 'Attestato di rischio (digitale)'],
            whenToDo: 'Almeno 15-30 giorni prima della scadenza della polizza attuale.',
            doNow: [
                'Usa il "Preventivass" (portale ufficiale pubblico) per confrontare le offerte in modo imparziale.',
                'Controlla il massimale: quello di legge è circa 6 milioni per persone e 1.3 per cose; valuta se alzarlo.',
                'Verifica la clausola "Guida Esclusiva" o "Guida Esperta": se guidano giovani sotto i 26 anni, deve essere attiva la "Guida Libera".',
                'Controlla la "Rivalsa": assicurati che sia rinunciata dalla compagnia per casi come patente scaduta o ebbrezza (se vuoi massima tutela).',
                'Verifica sul sito IVASS se il sito o la compagnia sono nella lista dei siti irregolari.'
            ],
            steps: [
                'Usa il "Preventivass" (portale ufficiale pubblico) per confrontare le offerte in modo imparziale.',
                'Controlla il massimale: quello di legge è circa 6 milioni per persone e 1.3 per cose; valuta se alzarlo.',
                'Verifica la clausola "Guida Esclusiva" o "Guida Esperta": se guidano giovani sotto i 26 anni, deve essere attiva la "Guida Libera".',
                'Controlla la "Rivalsa": assicurati che sia rinunciata dalla compagnia per casi come patente scaduta o ebbrezza (se vuoi massima tutela).',
                'Verifica sul sito IVASS se il sito o la compagnia sono nella lista dei siti irregolari.'
            ],
            dontDo: [
                'Non pagare mai una polizza tramite ricarica Postepay o sistemi di trasferimento denaro anonimi: le compagnie serie usano bonifici, carte o PayPal.',
                'Non mentire sulla residenza o sul ricovero notturno del veicolo per abbassare il premio: rischi che l\'assicurazione non paghi in caso di sinistro.',
                'Non dimenticare che il "periodo di tolleranza" di 15 giorni vale solo in Italia e solo per la RCA base.'
            ],
            commonErrors: [
                'Scegliere la polizza solo in base al prezzo più basso trascurando le franchigie alte.',
                'Non includere l\'assistenza stradale per risparmiare pochi euro (un carro attrezzi costa molto di più).',
                'Pensare che la polizza furto/incendio sia inclusa nella RCA base.'
            ],
            askHelpWhen: [
                'Se hai dubbi sull\'autenticità di un sito di assicurazioni.',
                'Se l\'assicurazione si rifiuta di risarcire un danno dopo un incidente.'
            ],
            whoCanHelp: [
                'IVASS (Istituto per la Vigilanza sulle Assicurazioni)',
                'Intermediari assicurativi iscritti al RUI',
                'Associazioni dei consumatori'
            ],
            whereToDo: 'Online (Preventivass) o presso agenzie fisiche.',
            timeToComplete: '20 minuti.',
            practicalDisclaimer: 'Dal 2015 non è più obbligatorio esporre il contrassegno cartaceo sul parabrezza: il controllo avviene tramite targa.',
            sources: [
                {
                    title: 'Preventivass',
                    organization: 'IVASS',
                    url: 'https://www.preventivass.it/',
                    type: 'official',
                    usedFor: 'Confronto preventivi certificato.',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Verifica copertura RCA',
                    organization: 'Il Portale dell\'Automobilista',
                    url: 'https://www.ilportaledellautomobilista.it/',
                    type: 'official',
                    usedFor: 'Verifica se un veicolo è assicurato.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Compagnia autorizzata IVASS',
                'Massimali adeguati',
                'Rivalsa esclusa',
                'Tipo guida corretto',
                'Pagamento tracciabile fatto'
            ],
            relatedGlossaryTerms: ['Massimale', 'Franchigia', 'Rivalsa']
        },
        {
            id: 'ztl-notifiche-guida',
            slug: 'ztl-e-notifiche-multe',
            title: 'ZTL e notifiche',
            mainEntity: 'Comune',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come funzionano i varchi ZTL, come richiedere permessi e cosa fare se ricevi una notifica.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            synthesis: 'Le Zone a Traffico Limitato (ZTL) sono aree urbane dove l\'accesso è riservato solo ad alcune categorie di veicoli o in certi orari. L\'accesso non autorizzato è rilevato da telecamere e comporta una sanzione automatica.',
            prerequisites: ['Targa del veicolo'],
            whenToDo: 'Prima di entrare in un centro storico sconosciuto o se devi trasportare una persona disabile in area ZTL.',
            doNow: [
                'Controlla i cartelli stradali all\'ingresso: il pannello luminoso deve indicare "Varco Attivo" (non si passa) o "Varco Non Attivo" (si passa).',
                'Se hai un pass disabili, comunica la targa al Comune di destinazione prima di entrare (o entro le 48h successive, a seconda del regolamento locale).',
                'Verifica le fasce orarie sul sito del Comune (molte ZTL sono libere la notte o la domenica).',
                'Usa app di navigazione aggiornate (es. Waze o Google Maps) che segnalano la presenza di varchi.',
                'Se ricevi una multa, verifica che la foto mostri chiaramente la targa e che il varco fosse correttamente segnalato.'
            ],
            steps: [
                'Controlla i cartelli stradali all\'ingresso: il pannello luminoso deve indicare "Varco Attivo" (non si passa) o "Varco Non Attivo" (si passa).',
                'Se hai un pass disabili, comunica la targa al Comune di destinazione prima di entrare (o entro le 48h successive, a seconda del regolamento locale).',
                'Verifica le fasce orarie sul sito del Comune (molte ZTL sono libere la notte o la domenica).',
                'Usa app di navigazione aggiornate (es. Waze o Google Maps) che segnalano la presenza di varchi.',
                'Se ricevi una multa, verifica che la foto mostri chiaramente la targa e che il varco fosse correttamente segnalato.'
            ],
            dontDo: [
                'Non entrare sperando che la telecamera sia spenta: i sistemi moderni hanno tassi di errore quasi nulli.',
                'Non seguire altri veicoli (es. taxi o bus) pensando che la strada sia aperta a tutti.',
                'Non contare sul fatto che la multa sia una sola: succede solo per la stessa violazione, nella stessa ZTL e nello stesso giorno, rilevata da telecamere senza contestazione immediata. Giorni o zone diverse si sommano (art. 198, comma 2-bis, del Codice della Strada).'
            ],
            commonErrors: [
                'Confondere la ZTL con le zone pedonali (dove non passano nemmeno i residenti).',
                'Entrare con un veicolo elettrico senza averlo registrato (molti comuni offrono l\'accesso gratuito ma serve la registrazione della targa).',
                'Sbagliare l\'orario di uscita: se entri quando è libero ma esci quando è attivo, vieni multato.'
            ],
            askHelpWhen: [
                'Se hai ricevuto una multa nonostante avessi un permesso valido.',
                'Se devi entrare per un\'emergenza medica (spesso si può regolarizzare a posteriori con documentazione del pronto soccorso).'
            ],
            whoCanHelp: [
                'Ufficio Mobilità del Comune',
                'Polizia Locale (Ufficio ZTL)',
                'Gestore dei parcheggi comunali'
            ],
            whereToDo: 'Sito web del Comune o sportelli mobilità.',
            timeToComplete: '5 minuti per la verifica online.',
            practicalDisclaimer: 'Esistono anche le ZEL (Zone a Emissioni Limitate) dove l\'accesso dipende dalla classe Euro del veicolo.',
            sources: [
                {
                    title: 'Regolamento ZTL (Esempio Roma/Milano)',
                    organization: 'Comune di residenza',
                    url: 'https://www.comune.roma.it/',
                    type: 'official',
                    usedFor: 'Esempi di regole di accesso.',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Art. 198 del Codice della Strada (più violazioni)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1992-04-30;285~art198',
                    type: 'official',
                    usedFor: 'Una sola sanzione al giorno nella stessa ZTL con controllo da remoto',
                    lastCheckedAt: '2026-12-21'
                }
            ],
            checklist: [
                'Varco attivo/non attivo verificato',
                'Orari ZTL consultati',
                'Targa registrata (se elettrica/disabili)',
                'Navigatore configurato',
                'Permessi temporanei richiesti'
            ],
            relatedGlossaryTerms: ['Varco attivo', 'Area C / Area B', 'CUDE (per ZTL)']
        },
        {
            id: 'portale-automobilista-servizi',
            slug: 'portale-dell-automobilista-guida-servizi',
            title: 'Portale dell’Automobilista',
            mainEntity: 'Ministero delle Infrastrutture e dei Trasporti',
            category: 'mobilita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come navigare nel sito ufficiale della Motorizzazione per gestire patente e veicoli.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Il Portale dell\'Automobilista è il punto di riferimento digitale per ogni guidatore. Permette di consultare i dati della propria patente, verificare le scadenze della revisione, pagare i bollettini per le pratiche motorizzazione e molto altro.',
            prerequisites: ['SPID o CIE per i servizi personali'],
            whenToDo: 'Sempre utile per monitorare scadenze o prima di vendere/comprare un veicolo.',
            doNow: [
                'Effettua il login con SPID per accedere al tuo "Fascicolo Conducente".',
                'Verifica la scadenza della tua patente e il saldo punti.',
                'Usa il servizio "Verifica Revisione" inserendo la targa per vedere l\'ultima revisione effettuata e i km rilevati.',
                'Scarica l\'App "iPatente" per avere tutto sincronizzato sul tuo smartphone.',
                'Utilizza la sezione "Pagamento Pratiche Online" se devi fare un rinnovo o duplicato documenti.'
            ],
            steps: [
                'Effettua il login con SPID per accedere al tuo "Fascicolo Conducente".',
                'Verifica la scadenza della tua patente e il saldo punti.',
                'Usa il servizio "Verifica Revisione" inserendo la targa per vedere l\'ultima revisione effettuata e i km rilevati.',
                'Scarica l\'App "iPatente" per avere tutto sincronizzato sul tuo smartphone.',
                'Utilizza la sezione "Pagamento Pratiche Online" se devi fare un rinnovo o duplicato documenti.'
            ],
            dontDo: [
                'Non fidarti di siti simili che chiedono pagamenti per servizi che sul portale ufficiale sono gratuiti.',
                'Non dimenticare di aggiornare la tua email nel profilo per ricevere gli avvisi automatici di scadenza.'
            ],
            commonErrors: [
                'Pensare che il portale mostri le multe (non è così, le multe sono gestite dai singoli comuni o organi accertatori).',
                'Cercare i dati di un veicolo non intestato a sé (puoi vedere solo i dati pubblici come la revisione, non i dati personali del proprietario).'
            ],
            askHelpWhen: [
                'Se riscontri errori nei dati tecnici del tuo veicolo.',
                'Se il sistema non riconosce la tua patente nonostante sia valida.'
            ],
            whoCanHelp: [
                'Assistenza tecnica del Portale (800 23 23 23 da fisso, 06 45 77 59 27 da cellulare)',
                'Uffici della Motorizzazione Civile territoriale'
            ],
            whereToDo: 'Online sul sito www.ilportaledellautomobilista.it.',
            timeToComplete: '10 minuti per l\'esplorazione completa.',
            practicalDisclaimer: 'Il portale è gestito direttamente dal Dipartimento per i Trasporti, garantendo l\'ufficialità dei dati.',
            sources: [
                {
                    title: 'Home Portale dell\'Automobilista',
                    organization: 'Ministero delle Infrastrutture e dei Trasporti',
                    url: 'https://www.ilportaledellautomobilista.it/',
                    type: 'official',
                    usedFor: 'Accesso a tutti i servizi motorizzazione.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Login SPID effettuato',
                'Saldo punti controllato',
                'Scadenza revisione verificata',
                'App iPatente installata',
                'Email profilo aggiornata'
            ],
            relatedGlossaryTerms: ['Motorizzazione', 'Revisione ministeriale', 'iPatente']
        }
    ]
};
