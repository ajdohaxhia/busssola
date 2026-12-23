import { Module } from '@/types';

export const modulo_23_bonus_isee: Module = {
    id: 'modulo-23-bonus-isee',
    lastUpdated: '2026-12-21',
    title: 'Bonus, ISEE e Agevolazioni',
    description: 'Guida pratica per preparare l\'ISEE, richiedere bonus sociali, assegno unico e altre agevolazioni economiche per famiglie e cittadini in Italia.',
    category: 'bonus',
    difficulty: 'base',
    icon: 'Banknote',
    themeColor: 'accent-emerald',
    lessons: [
        {
            id: 'isee-cose-serve',
            slug: 'isee-cose-e-quando-serve',
            title: 'ISEE: cos\'è e quando serve',
            category: 'bonus',
            audience: ['cittadini', 'famiglie', 'studenti'],
            level: 'base',
            estimatedMinutes: 10,
            mainEntity: 'INPS',
            summary: 'L’ISEE 2026 si ottiene con la DSU. Per AUU, nido, ADI, SFL e bonus nuovi nati vale l’ISEE per prestazioni familiari (franchigia casa 91.500 euro, 120.000 in capoluoghi di Città metropolitane).',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            prerequisites: ['SPID, CIE o CNS', 'Dati del nucleo'],
            whatToPrepare: ['Codici fiscali del nucleo', 'Dati sulla casa di abitazione', 'Eventuali saldi se non usi la precompilata', 'Contratto di affitto, se vivi in affitto'],
            estimatedCosts: 'Gratuito',
            timeToComplete: 'Da pochi minuti in precompilata a diversi giorni se autodichiarata',
            steps: [
                'Accedi al Portale ISEE INPS o all’app INPS Mobile.',
                'Scegli la DSU precompilata se possibile: INPS e Ade precaricano redditi e patrimoni (anno d’imposta 2024).',
                'Verifica nucleo, casa e patrimoni. Titoli di Stato, BFP e libretti postali fino a 50.000 euro sono esclusi in automatico in precompilata. Se la DSU è autodichiarata, indicali tu.',
                'Invia e scarica l’attestazione. L’INPS ha ricalcolato d’ufficio le DSU 2026 dopo i nuovi modelli (messaggio 799/2026).',
                'L’ISEE 2026 scade il 31 dicembre 2026: dal 1° gennaio 2027 presenta una nuova DSU, che usa redditi e patrimoni del 2025.',
            ],
            commonErrors: [
                'Dimenticare di dichiarare tutti i componenti della famiglia',
                'Non aggiornare i dati dopo un cambiamento familiare'
            ],
            dontDo: [
                'NON affidarti a intermediari a pagamento per fare l\'ISEE',
                'NON inserire dati reddituali errati'
            ],
            ifYouHaveProblems: [
                'Contatta il numero verde INPS: 803 164',
                'Vai in un patronato convenzionato INPS'
            ],
            checklist: [
                'Ho raccolto i documenti necessari',
                'Ho effettuato l\'accesso al sito INPS',
                'Ho presentato la DSU',
                'Ho scaricato l\'ISEE in PDF'
            ],
            faqs: [
                { q: 'Quanto dura l\'ISEE 2026?', a: 'L’attestazione ISEE 2026 vale fino al 31 dicembre 2026 e va rinnovata ogni anno: dal 1° gennaio 2027 presenta una nuova DSU.' },
                { q: 'Posso fare l\'ISEE per un familiare?', a: 'Puoi presentare la DSU per il nucleo secondo le regole INPS; per deleghe usa i canali ufficiali, non condividere lo SPID.' },
                { q: 'L’ISEE per prestazioni familiari vale per tutti i bonus?', a: 'No. Dal 1° gennaio 2026 vale per Assegno unico, ADI, SFL, bonus asilo nido e bonus nuovi nati; per le altre prestazioni restano gli indicatori già in uso. È più favorevole per chi ha figli o una casa di proprietà: alla franchigia sulla casa si aggiungono 2.500 euro per ogni figlio convivente dopo il primo.' }
            ],
            sources: [
                {
                    title: 'Nuovo ISEE per prestazioni familiari',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/notizie/pagine/nuovo-isee-specifiche-prestazioni-familiari-e-linclusione',
                    type: 'official',
                    usedFor: 'Ambito di applicazione e franchigia casa',
                    lastCheckedAt: '2026-08-14',
                },
                {
                    title: 'Comunicato INPS nuovi modelli DSU 2026',
                    organization: 'INPS',
                    url: 'https://www.inps.it/content/dam/inps-site/it/scorporati/comunicati-stampa/2026/03/Allegati/4030_CS_Nuovi_modelli_ISEE_.pdf',
                    type: 'official',
                    usedFor: 'Messaggio 799/2026 e decreto 3/2026',
                    lastCheckedAt: '2026-08-14',
                },
            ]
        },
        {
            id: 'assegno-unico',
            slug: 'assegno-unico-universale',
            title: 'Assegno Unico Universale',
            category: 'bonus',
            audience: ['famiglie', 'parents'],
            level: 'base',
            estimatedMinutes: 12,
            mainEntity: 'INPS',
            summary: 'Contributo mensile INPS per i figli: la domanda accolta nel 2026 è proseguita d’ufficio. Rinnova l’ISEE ogni anno per non ricevere solo il minimo.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            prerequisites: ['Residenza in Italia', 'Figlio/a di età compresa tra 0 e 21 anni', 'Codice fiscale del figlio'],
            whatToPrepare: ['Codice fiscale componenti famiglia', 'IBAN per accredito', 'Eventuale ISEE'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '15 minuti',
            steps: [
                'Se hai già una domanda in stato accolta, non presentarla di nuovo: l’INPS eroga in continuità (circolare n. 7/2026).',
                'Rinnova l’ISEE con una nuova DSU ogni anno: senza un ISEE valido, da marzo spettano gli importi minimi.',
                'Nel 2026 la DSU presentata entro il 30 giugno dava diritto agli arretrati da marzo; chi l’ha presentata dopo non li recupera.',
                'Nuova domanda (mai presentata): se la invii dal 1° marzo al 30 giugno gli arretrati partono da marzo; dopo, l’assegno decorre dal mese successivo alla domanda.',
                'Controlla IBAN e composizione del nucleo sul servizio INPS.',
            ],
            commonErrors: [
                'Inserire un IBAN errato',
                'Non aggiornare i dati in caso di fatto nuovo (es. nascita di un altro figlio)'
            ],
            dontDo: [
                'NON richiedere l\'Assegno più volte per lo stesso figlio',
                'NON usare un conto corrente non intestato al genitore richiedente'
            ],
            ifYouHaveProblems: [
                'Contatta il numero verde INPS: 803 164',
                'Rivolgiti a un patronato convenzionato'
            ],
            checklist: [
                'Ho preparato il codice fiscale del figlio',
                'Ho inserito l\'IBAN corretto',
                'Ho inviato la domanda e salvato il numero di pratica',
                'Ho controllato la data di accredito'
            ],
            faqs: [
                { q: 'Devo rifare la domanda ogni anno?', a: 'Nel 2026 le domande accolte sono proseguite d’ufficio (salvo quelle decadute, revocate o respinte). Per il 2027 controlla il messaggio INPS dei primi mesi dell’anno.' },
                { q: 'Che succede se non presento l’ISEE?', a: 'Spettano gli importi minimi: nel 2026, 58,30 € al mese per ogni figlio minorenne.' },
                { q: 'Ho presentato la DSU 2026 dopo il 30 giugno: perdo qualcosa?', a: 'Non hai diritto agli arretrati da marzo 2026.' },
                { q: 'Quanto spetta al massimo?', a: 'Nel 2026 fino a 203,80 € al mese per figlio minorenne con ISEE fino a 17.468,51 €, più le maggiorazioni che ti spettano.' },
            ],
            sources: [
                {
                    title: 'Assegno unico 2026: domanda e importi',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.assegno-unico-2026-presentazione-domanda-e-aggiornamento-importi.html',
                    type: 'official',
                    usedFor: 'Continuità domanda, rivalutazione 1,4%, termine 30 giugno',
                    lastCheckedAt: '2026-12-21',
                },
                {
                    title: 'Scheda Assegno unico e universale',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-unico-e-universale-per-i-figli-a-carico-55984.assegno-unico-e-universale-per-i-figli-a-carico.html',
                    type: 'official',
                    usedFor: 'Regole di decorrenza, arretrati e importi 2026',
                    lastCheckedAt: '2026-12-21',
                },
            ]
        },
        {
            id: 'bonus-nido',
            slug: 'bonus-asilo-nido',
            title: 'Bonus Asilo Nido',
            category: 'bonus',
            audience: ['famiglie', 'parents'],
            level: 'base',
            estimatedMinutes: 10,
            mainEntity: 'INPS',
            summary: 'Il Bonus Asilo Nido è un contributo per i genitori per le spese di frequenza di asili nido e servizi affini.',
            status: 'published',
            qualityGatePassed: true,

            prerequisites: ['Residenza in Italia', 'Figlio tra 0 e 3 anni', 'Essere il genitore che paga la retta del nido'],
            whatToPrepare: ['Codice fiscale genitore e bambino', 'ISEE', 'Documenti di iscrizione all\'asilo nido'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '15 minuti',
            steps: [
                'Accedi al portale INPS con SPID o CIE',
                'Cerca il servizio \'Bonus Asilo Nido\'',
                'Compila i dati del bambino e dell\'asilo',
                'Carica i documenti richiesti: per ogni mensilità servono fattura o ricevuta e la prova di un pagamento tracciabile',
                'Invia la domanda (una per ogni figlio) e attendi l\'accredito: il termine ordinario per la decisione è di 30 giorni dalla documentazione completa',
                'Negli anni successivi non rifare la domanda: aggiornala indicando le nuove mensilità (o, per il supporto domiciliare, la certificazione medica). Resta valida fino ad agosto dell\'anno in cui il bambino compie 3 anni'
            ],
            commonErrors: [
                'Presentare domanda fuori dai termini',
                'Dimenticare di allegare il contratto di iscrizione all\'asilo'
            ],
            dontDo: [
                'NON inserire dati falsi sull\'asilo',
                'NON richiedere il bonus se il bambino non è iscritto all\'asilo nido'
            ],
            ifYouHaveProblems: [
                'Contatta il numero verde INPS',
                'Consulta un patronato o un CAF'
            ],
            checklist: [
                'Ho preparato i documenti del bambino',
                'Ho inserito i dati dell\'asilo nido',
                'Ho inviato la domanda nei termini',
                'Ho ricevuto conferma'
            ],
            faqs: [
                { q: 'Quanto spetta con il Bonus Asilo Nido?', a: 'Fino a 3.600 € l\'anno. Il contributo per il nido è mensile, per massimo 11 mensilità, e non supera la retta pagata. L\'importo dipende dalla data di nascita del bambino e dall\'ISEE per le prestazioni familiari, calcolato senza l\'Assegno unico: senza ISEE ricevi l\'importo minimo. Non è cumulabile con le detrazioni fiscali per il nido.' }
            ],
            sources: [
                {
                    title: 'Bonus Asilo Nido',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione-51105.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione.html',
                    type: 'official',
                    usedFor: 'Informazioni sul Bonus Asilo Nido',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Nuovo ISEE familiare',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/notizie/pagine/nuovo-isee-specifiche-prestazioni-familiari-e-linclusione',
                    type: 'official',
                    usedFor: 'ISEE per prestazioni familiari, senza l\'Assegno unico',
                    lastCheckedAt: '2026-10-16'
                }
            ],
            lastReviewedAt: '2026-05-16'
        },
        {
            id: 'dsu-precompilata',
            slug: 'come-preparare-dsu-precompilata-isee',
            title: 'DSU precompilata: come prepararla',
            category: 'bonus',
            audience: ['cittadini', 'famiglie'],
            level: 'intermedia',
            estimatedMinutes: 15,
            mainEntity: 'INPS',
            summary: 'La DSU precompilata contiene dati già inseriti da INPS e Agenzia delle Entrate, rendendo l\'ISEE più veloce e meno soggetto a errori.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: ['SPID, CIE o CNS', 'Dati su saldi e giacenze medie non ancora precompilati (se necessari)'],
            whatToPrepare: ['Dati dei componenti il nucleo familiare', 'Elementi di riscontro (es. saldo contabile di un conto corrente se richiesto per sicurezza)'],
            steps: [
                'Accedi al Portale Unico ISEE su inps.it',
                'Scegli "Acquisizione DSU precompilata"',
                'Inserisci i codici fiscali e gli elementi di riscontro per ogni maggiorenne (o chiedi loro di autorizzare via SPID)',
                'Attendi la lavorazione di INPS (solitamente poche ore)',
                'Accetta o modifica i dati precompilati (redditi e patrimoni)',
                'Invia la DSU per ottenere l\'attestazione ISEE'
            ],
            commonErrors: [
                'Sbagliare gli elementi di riscontro (es. saldo banca al 31/12)',
                'Non confermare i dati dopo che l\'INPS li ha resi disponibili'
            ],
            dontDo: [
                'Non comunicare i tuoi dati di accesso ad altri',
                'Non ignorare la notifica di "DSU sospesa"'
            ],
            checklist: [
                'Ho inserito i codici fiscali corretti',
                'Ho ottenuto le autorizzazioni dai familiari maggiorenni',
                'Ho controllato che i dati precompilati siano esatti',
                'Ho inviato la conferma finale'
            ],
            officialLinksV2: [
                {
                    sourceId: 'inpsIsee',
                    useWhen: 'Per iniziare la DSU precompilata',
                    beforeOpening: ['Assicurati di avere i dati bancari di riferimento per i controlli di sicurezza']
                }
            ],
            sources: [
                {
                    title: 'INPS — Portale unico ISEE Precompilato',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2023.04.online-il-nuovo-portale-unico-isee.html',
                    type: 'official',
                    usedFor: 'Procedura ufficiale',
                    lastCheckedAt: '2026-11-25'
                },
                {
                    title: 'ISEE: come si ottiene e in quanto tempo',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.Portale-unico-ISEE.html',
                    type: 'official',
                    usedFor: 'Tempi dell’attestazione',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'DSU precompilata: dati di controllo (messaggio 96/2020)',
                    organization: 'INPS',
                    url: 'https://servizi2.inps.it/servizi/Bussola/VisualizzaDoc.aspx?sVirtualURL=%2FMessaggi%2FMessaggio+numero+96+del+13-01-2020.htm',
                    type: 'official',
                    usedFor: 'Familiari senza SPID e termine per accettare i dati',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'ISEE in ritardo o in scadenza (decreto 159/2013, articolo 11)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.del.consiglio.dei.ministri:2013-12-05;159~art11',
                    type: 'official',
                    usedFor: 'Domanda con la ricevuta della DSU e ISEE provvisorio',
                    lastCheckedAt: '2026-12-23',
                }
            ],
            faqs: [
                {
                    q: 'Un familiare non ha lo SPID: posso usare lo stesso la DSU precompilata?',
                    a: 'Sì. Al posto della sua autorizzazione inserisci due dati di controllo di due anni prima. Per il reddito, il rigo «differenza» del suo 730 o modello Redditi, oppure «assenza di dichiarazione». Per i risparmi, se al 31 dicembre erano sotto 10.000 euro basta dire se aveva conti; da 10.000 euro in su serve il saldo di un conto.',
                },
                {
                    q: 'La domanda scade e l’ISEE non è ancora pronto: che cosa faccio?',
                    a: 'Presentala con la ricevuta della DSU: l’ente recupera l’ISEE dall’INPS. Di solito arriva entro 10 giorni lavorativi. Se dopo 15 non c’è ancora, puoi autodichiarare i dati con il modulo integrativo e avere un ISEE provvisorio.',
                },
                {
                    q: 'Entro quando devo confermare i dati della DSU precompilata?',
                    a: 'Entro tre mesi da quando li ricevi. Dopo vengono cancellati e devi ricominciare da capo.',
                },
            ]
        },
        {
            id: 'carta-acquisti-guida',
            slug: 'carta-acquisti-requisiti-domanda',
            title: 'Carta acquisti',
            category: 'bonus',
            audience: ['famiglie', 'anziani'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Una carta prepagata con 80€ ogni due mesi per la spesa alimentare, sanitaria e il pagamento delle bollette.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Ministero dell\'Economia',
            prerequisites: [
                'Cittadinanza italiana o UE (o permesso lungo periodo)',
                'Avere figli sotto i 3 anni O avere più di 65 anni',
                'ISEE inferiore alla soglia annuale prevista (circa 8.000€)'
            ],
            steps: [
                'Scarica il modulo di domanda dal sito del Ministero o di Poste Italiane',
                'Compila il modulo relativo alla tua categoria (minori 3 anni o over 65)',
                'Recati presso un Ufficio Postale con il modulo e l\'ISEE valido',
                'Se la domanda è accolta, riceverai la carta già caricata'
            ],
            officialLinksV2: [],
            sources: [
                {
                    title: 'Carta Acquisti',
                    organization: 'MEF',
                    url: 'https://www.mef.gov.it/focus/Carta-Acquisti/',
                    type: 'official',
                    usedFor: 'Requisiti e moduli',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'adi-sfl-orientamento',
            slug: 'assegno-inclusione-adi-sfl-differenze',
            title: 'ADI e SFL: orientamento base',
            category: 'bonus',
            audience: ['cittadini', 'famiglie'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'Le nuove misure che hanno sostituito il Reddito di Cittadinanza: chi ha diritto all\'Assegno di Inclusione e chi al Supporto Formazione Lavoro.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'INPS',
            synthesis: 'L’ADI è per le famiglie con minori, persone con disabilità, persone con almeno 60 anni o seguite dai servizi sociali e sanitari perché in condizione di svantaggio; l’SFL è per i singoli tra 18 e 59 anni che possono lavorare.',
            steps: [
                'Verifica il tuo ISEE (soglia ADI 10.140€)',
                'Controlla se nel nucleo ci sono minori, persone con disabilità, con almeno 60 anni o in condizione di svantaggio seguite dai servizi pubblici (diritto ADI)',
                'Se puoi lavorare e in famiglia non ci sono queste condizioni, valuta l’SFL: 500€ al mese, ISEE fino a 10.140€, per 12 mesi, prorogabili di altri 12 se stai ancora seguendo un corso',
                'Presenta domanda online sul sito INPS',
                'Iscriviti al portale SIISL e sottoscrivi il PAD (Patto Attivazione Digitale)'
            ],
            commonErrors: [
                'Non fare il PAD subito dopo la domanda (l\'erogazione non parte senza PAD)',
                'Dimenticare di aggiornare l\'ISEE ogni anno'
            ],
            officialLinksV2: [
                {
                    sourceId: 'inpsAdi',
                    useWhen: 'Per richiedere l\'Assegno di Inclusione',
                    beforeOpening: ['Verifica di avere l\'ISEE aggiornato']
                },
                {
                    sourceId: 'inpsSfl',
                    useWhen: 'Per richiedere il Supporto Formazione e Lavoro',
                    beforeOpening: ['Necessario se hai tra 18 e 59 anni e non hai fragilità nel nucleo']
                }
            ],
            sources: [
                {
                    title: 'Assegno di Inclusione (ADI)',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-di-inclusione-adi.html',
                    type: 'official',
                    usedFor: 'Requisiti, durata, rinnovo e comunicazioni sul lavoro',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Supporto per la Formazione e il Lavoro (SFL)',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.supporto-per-la-formazione-e-il-lavoro-sfl-.html',
                    type: 'official',
                    usedFor: 'Importo, durata e chi vive in una famiglia con l’ADI',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Assegno di Inclusione: addio al mese di stop',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.03.assegno-di-inclusione-addio-al-mese-di-stop.html',
                    type: 'official',
                    usedFor: 'Rinnovo nel 2026',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Come si rinnova l’Assegno di Inclusione dopo 18 mesi?',
                    a: 'Con una nuova domanda all’INPS, già dal mese dopo l’ultimo pagamento. Il rinnovo dura 12 mesi. Dal 2026 non c’è più il mese di stop, ma la prima mensilità del rinnovo è pagata al 50%.',
                },
                {
                    q: 'ADI-Com ridotto o esteso: quale devo mandare?',
                    a: 'Il ridotto insieme alla domanda, se qualcuno in famiglia lavora già o ha finito un lavoro che nell’ISEE non risulta per tutto l’anno. L’esteso quando un lavoro inizia o cambia mentre prendi l’ADI: entro 30 giorni se è da dipendente, entro il giorno prima dell’inizio se è un’attività autonoma.',
                },
                {
                    q: 'Se trovo un lavoro perdo l’ADI?',
                    a: 'Non subito. Finché i nuovi redditi da lavoro della famiglia non superano 3.000 euro lordi l’anno, l’assegno non cambia. Se però non comunichi un lavoro da dipendente il pagamento si ferma e, dopo tre mesi dall’inizio, perdi l’ADI; se è un’attività autonoma lo perdi subito.',
                },
                {
                    q: 'In famiglia prendiamo l’ADI: posso chiedere anche l’SFL?',
                    a: 'Sì, se non sei contato nel calcolo dell’ADI e scegli tu di partecipare ai percorsi di lavoro senza esserne obbligato. La stessa persona non può essere pagata per entrambi.',
                },
            ]
        },
        {
            id: 'stato-domanda-inps-controllo',
            slug: 'come-controllare-stato-domanda-inps',
            title: 'Come controllare lo stato di una domanda INPS',
            category: 'bonus',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come sapere dal sito INPS se la tua richiesta è stata accolta, respinta o è ancora in lavorazione, con il numero di protocollo o dal servizio usato per la domanda.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'INPS',
            steps: [
                'Prendi la ricevuta della domanda: contiene il numero di protocollo e il numero «Domus»',
                'Entra in MyINPS, su inps.it, con SPID, CIE o CNS',
                'Apri il servizio «Stato di una pratica o di una domanda»',
                'Inserisci il codice fiscale e uno dei due numeri: vedi a che punto è la pratica',
                'Se non hai la ricevuta, riapri il servizio con cui hai fatto la domanda (per esempio Assegno Unico o pensione): lì trovi l’elenco delle tue domande e le eventuali richieste di documenti',
            ],
            commonErrors: [
                'Presentare una seconda domanda uguale invece di controllare la prima.',
                'Ignorare le richieste di documenti che trovi nel servizio.',
                'Fidarsi di email o SMS con un link che chiede credenziali o dati della carta.',
                'Non controllare mai e scoprire dopo mesi che la domanda era stata respinta per un errore banale.',
            ],
            ifYouHaveProblems: [
                'Se il sito INPS non risponde, riprova più tardi o chiama il Contact Center: 803 164 da fisso, 06 164 164 da cellulare.',
            ],
            checklist: [
                'Ho effettuato l\'accesso',
                'Ho individuato la domanda corretta',
                'Ho letto le eventuali "Note" in caso di domanda respinta'
            ],
            sources: [
                {
                    title: 'Stato di una pratica o di una domanda',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.stato-di-una-pratica-o-di-una-domanda.html',
                    type: 'official',
                    usedFor: 'Servizio per seguire una domanda e dati richiesti',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Dove trovo il numero di protocollo?',
                    a: 'Nella ricevuta che l’INPS rilascia quando la domanda viene inviata. Se l’ha mandata un patronato, chiedi a loro una copia della ricevuta.',
                },
                {
                    q: 'Mi scrivono che la domanda è accolta e mi danno un link: è vero?',
                    a: 'Non aprire il link. Entra in MyINPS scrivendo tu l’indirizzo inps.it: se la notizia è vera, la trovi lì. L’INPS non chiede dati della carta per email o SMS.',
                },
                {
                    q: 'Entro quanto deve rispondere l’INPS?',
                    a: 'La legge prevede 30 giorni, ma per alcune prestazioni il termine è più lungo: lo trovi nella scheda della prestazione, alla voce «Tempi di lavorazione del provvedimento».',
                },
            ],
        },
        {
            id: 'correzione-errori-isee',
            slug: 'come-correggere-errori-isee-dsu',
            title: 'Come correggere errori ISEE',
            category: 'bonus',
            audience: ['cittadini', 'famiglie'],
            level: 'intermedia',
            estimatedMinutes: 10,
            summary: 'Cosa fare se ti accorgi di un errore dopo aver inviato la DSU o se l\'attestazione presenta omissioni o difformità.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'INPS',
            whenToDo: 'Quando l\'attestazione ISEE riporta la dicitura "Omissioni o Difformità" o se hai inserito un dato errato per sbaglio.',
            steps: [
                'Se la DSU è stata appena inviata ma non ancora attestata, prova a chiederne l\'annullamento (se possibile online)',
                'Se l’attestazione è già uscita e hai sbagliato o dimenticato un dato, presenta una nuova DSU completa con i dati giusti',
                'Se è sbagliato un dato preso dagli archivi di INPS o Agenzia delle Entrate (per esempio un conto non tuo), correggilo con il modulo integrativo o manda osservazioni scritte con i documenti entro dieci giorni dall’attestazione',
                'Se la DSU l’ha inviata un CAF e l’errore è suo, chiedi al CAF di rettificarla'
            ],
            commonErrors: [
                'Ignorare le "omissioni" segnalate: l’ente può chiederti i documenti e, se non li dai, fermare il bonus',
                'Pensare che l\'errore si corregga da solo l\'anno dopo'
            ],
            checklist: [
                'Ho letto il modulo di attestazione con le segnalazioni di errore',
                'Ho verificato con la banca i dati segnalati come omessi',
                'Ho presentato una nuova DSU, il modulo integrativo o ho chiesto la rettifica al CAF'
            ],
            sources: [
                {
                    title: 'ISEE: omissioni e difformità',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/strumenti-e-servizi/isee/pagine/default',
                    type: 'official',
                    usedFor: 'Le tre strade per chi ha un ISEE con omissioni',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Domande frequenti sugli ISEE con omissioni o difformità',
                    organization: 'INPS',
                    url: 'https://servizi2.inps.it/servizi/Iseeriforma/docs/info/Faq/FAQ%20attestazione%20ISEE%20omissioni.pdf',
                    type: 'official',
                    usedFor: 'Documenti della banca e rettifica del CAF',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Attestazione ISEE e correzioni (decreto 159/2013, articolo 11)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.del.consiglio.dei.ministri:2013-12-05;159~art11',
                    type: 'official',
                    usedFor: 'Validità dell’ISEE, osservazioni e modulo integrativo',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Posso usare un ISEE con omissioni o difformità?',
                    a: 'Sì, è valido. L’ente a cui lo presenti può però chiederti i documenti che dimostrano i dati giusti.',
                },
                {
                    q: 'L’errore nell’ISEE l’ha fatto il CAF: chi lo corregge?',
                    a: 'Il CAF che ha inviato la DSU. La correzione vale dalla data della prima DSU, quindi non perdi i mesi già passati.',
                },
                {
                    q: 'Nell’ISEE risulta un conto con il saldo sbagliato: quale documento serve?',
                    a: 'Quello della banca o di Poste, cioè di chi ha comunicato il conto all’Agenzia delle Entrate. Lo chiedi tu e lo consegni all’ente, se te lo domanda.',
                },
            ]
        },
        {
            id: 'differenze-tipi-isee',
            slug: 'differenza-isee-ordinario-corrente-universitario',
            title: 'Tipi di ISEE: quale ti serve?',
            category: 'bonus',
            audience: ['cittadini', 'famiglie'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Breve guida alle diverse versioni dell\'ISEE e a quando è necessario richiedere quelle specifiche.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'INPS',
            synthesis: 'Esistono diversi ISEE a seconda della prestazione richiesta: l\'ordinario non basta sempre.',
            scenario: 'Vuoi chiedere l\'abbonamento scontato del bus, le tasse universitarie o un bonus per i figli.',
            whatToPrepare: [
                '**ISEE Ordinario**: per la maggior parte dei bonus sociali.',
                '**ISEE Universitario**: per tasse universitarie e borse di studio.',
                '**ISEE Minorenni**: per prestazioni rivolte a figli di genitori non coniugati e non conviventi.',
                '**ISEE Socio-Sanitario**: per assistenza domiciliare o ricoveri in RSA.',
                '**ISEE Corrente**: si fa se hai avuto un calo drastico di reddito (es. perdita lavoro) negli ultimi mesi, per fotografare la situazione attuale e non quella di 2 anni fa.'
            ],
            checklist: [
                'Ho verificato quale ISEE richiede il bando',
                'Ho controllato se ho diritto all\'ISEE Corrente (perdita lavoro > 25% reddito)',
                'Ho indicato correttamente i genitori non conviventi per l\'ISEE minorenni'
            ],
            sources: [
                {
                    title: 'Tipi di ISEE',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.49936.tipologie-di-isee.html',
                    type: 'official',
                    usedFor: 'Classificazione ISEE',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'isee-corrente-quando-servire',
            slug: 'isee-corrente-quando-farlo-e-come',
            title: 'ISEE corrente: quando farlo',
            category: 'bonus',
            audience: ['cittadini', 'famiglie', 'lavoratori'],
            level: 'intermedia',
            estimatedMinutes: 12,
            mainEntity: 'INPS / Ministero del Lavoro',
            summary: 'L’ISEE corrente aggiorna l’indicatore se il reddito è cambiato in modo rilevante rispetto alla DSU ordinaria. Requisiti e durata si verificano sul Portale ISEE e sulle pagine del Ministero del Lavoro.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-14',
            steps: [
                'Completa prima una DSU ordinaria (meglio precompilata) sul Portale ISEE.',
                'Apri le istruzioni ISEE sul sito del Ministero del Lavoro e la scheda INPS: l’ISEE corrente si usa solo nei casi previsti (variazioni di lavoro/reddito indicate nei modelli).',
                'Non inventare la soglia di calo reddituale: è nei modelli DSU 2026. Se non la trovi, ferma e leggi le istruzioni ufficiali.',
                'Presenta l’ISEE corrente dallo stesso canale della DSU. Conserva l’attestazione: ha una validità limitata, indicata sul modello.',
                'Per AUU, ADI, nido e prestazioni familiari 2026 resta il nuovo ISEE familiare: verifica quale indicatore chiede l’ente erogatore.',
            ],
            commonErrors: ['Fare solo l’ISEE corrente senza DSU ordinaria', 'Usarlo per una prestazione che chiede un altro tipo di ISEE'],
            dontDo: ['Non copiare da un CAF i requisiti di un anno precedente senza aprire i modelli 2026'],
            checklist: ['DSU ordinaria presente', 'Istruzioni MLPS/INPS lette', 'Attestazione corrente scaricata'],
            faqs: [
                { q: 'Sostituisce l’ISEE ordinario per sempre?', a: 'No. Ha durata limitata. Poi si torna all’ordinario o se ne fa uno nuovo, secondo le istruzioni.' },
                { q: 'Serve dopo un licenziamento?', a: 'Può servire se ricorrono le condizioni dei modelli. Leggi INPS/MLPS: non è automatico con la sola NASpI.' },
            ],
            officialLinksV2: [
                { sourceId: 'inpsIsee', useWhen: 'Portale ISEE / DSU', beforeOpening: ['SPID o CIE'] },
                { sourceId: 'lavoroIseePagina', useWhen: 'Scheda istituzionale ISEE', beforeOpening: [] },
                { sourceId: 'lavoroIseeDsu2026', useWhen: 'Modelli DSU 2026', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'INPS — Portale unico ISEE Precompilato',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2023.04.online-il-nuovo-portale-unico-isee.html',
                    type: 'official',
                    usedFor: 'Canale DSU e ISEE corrente',
                    lastCheckedAt: '2026-11-25',
                },
                {
                    title: 'ISEE — scheda istituzionale',
                    organization: 'Ministero del Lavoro',
                    url: 'https://lavoro.gov.it/strumenti-e-servizi/isee/pagine/default',
                    type: 'official',
                    usedFor: 'Quadro ISEE',
                    lastCheckedAt: '2026-08-14',
                },
            ],
        }
    ]
};