import { Module } from '@/types';

export const modulo_14_soldi_banche_truffe: Module = {
    id: 'modulo-14-soldi-banche-truffe',
    lastUpdated: '2026-12-21',
    title: 'Soldi, Banche e Truffe',
    description: 'Protezione dei risparmi, gestione delle frodi bancarie e tutela negli acquisti online.',
    category: 'soldi',
    difficulty: 'intermedia',
    icon: 'ShieldAlert',
    themeColor: 'accent-red',
    lessons: [
        {
            id: 'bloccare-carta-clonata',
            slug: 'come-bloccare-una-carta-clonata',
            title: 'Come bloccare una carta clonata',
            category: 'soldi',
            audience: ['adults', 'victims'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Procedura d\'emergenza per bloccare istantaneamente una carta di credito o debito in caso di uso non autorizzato.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'Banca d\'Italia',
            synthesis: 'Il blocco della carta è l\'unica azione che interrompe immediatamente ulteriori furti dal conto.',
            whenToDo: 'Appena ricevi un SMS di pagamento sospetto o non trovi più la carta.',
            scenario: 'Ricevi una notifica di acquisto da un sito estero che non hai effettuato, oppure ti accorgi di aver perso il portafoglio.',
            prerequisites: ['Essere titolare della carta o avere i dati del titolare'],
            whatToPrepare: ['Ultime 4 cifre della carta (se disponibili)', 'Codice fiscale', 'Numero verde blocchi della propria banca'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '2 minuti',
            steps: [
                'Chiama immediatamente il Numero Verde Blocchi della tua banca (attivo 24/7)',
                'In alternativa, usa l\'opzione "Blocca carta" nell\'app della tua banca',
                'Comunica all\'operatore i tuoi dati e il motivo del blocco',
                'Segna il "Codice di blocco" che ti verrà fornito (è la prova legale dell\'avvenuto blocco)',
                'Verifica se sono presenti altre operazioni sospette nell\'estratto conto'
            ],
            doNow: [
                'Usa l\'app della banca per il blocco istantaneo',
                'Chiama il numero verde se l\'app non è accessibile'
            ],
            dontDo: [
                'Non aspettare il mattino successivo per chiamare',
                'Non contattare prima i carabinieri: il blocco deve essere la prima cosa'
            ],
            commonErrors: [
                'Pensare che bloccare l\'account della banca blocchi anche la carta fisica',
                'Non segnarsi il codice di blocco fornito al telefono'
            ],
            ifYouHaveProblems: [
                'Se non trovi il numero verde, chiama il numero generico della banca e chiedi del servizio blocchi'
            ],
            officialLinksV2: [
                {
                    sourceId: 'bancaItaliaSicurezza',
                    useWhen: 'Per capire i tuoi diritti in caso di carta clonata',
                    beforeOpening: ['Controlla i contatti della tua banca']
                }
            ],
            checklist: [
                'Blocco effettuato via app o telefono',
                'Codice di blocco salvato',
                'Notifiche della banca attivate per il futuro'
            ],
            sources: [
                {
                    title: 'Guida ai pagamenti elettronici',
                    organization: 'Banca d\'Italia',
                    url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/index.html',
                    type: 'official',
                    usedFor: 'Procedure di sicurezza',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'disconoscere-operazione-bancaria',
            slug: 'come-disconoscere-operazione-bancaria-rimborso',
            title: 'Come disconoscere un’operazione bancaria',
            category: 'soldi',
            audience: ['adults', 'victims'],
            level: 'intermedia',
            estimatedMinutes: 15,
            summary: 'Procedura formale per contestare pagamenti fraudolenti e richiedere il rimborso alla banca.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'Arbitro Bancario Finanziario',
            synthesis: 'La banca deve rimborsarti le operazioni che non hai autorizzato. Può trattenere al massimo 50€ in alcuni casi di carta smarrita o rubata, e nulla se non potevi accorgertene prima; non rimborsa in caso di dolo o colpa grave (D.Lgs. 11/2010).',
            whenToDo: 'Subito, appena scopri l’addebito. Il termine di legge per disconoscere un’operazione è di 13 mesi dalla data dell’addebito; la banca rimborsa entro il primo giorno lavorativo successivo al disconoscimento, salvo dolo o colpa grave.',
            scenario: 'Hai bloccato la carta per clonazione e ora devi formalizzare la richiesta per riavere indietro i 200€ che ti hanno sottratto.',
            prerequisites: [
                'Aver già bloccato la carta (e l’accesso all’home banking, se la frode è partita da lì)',
            ],
            whatToPrepare: ['Copia della denuncia, se l’hai già fatta', 'Codice di blocco della carta', 'Modulo di disconoscimento (fornito dalla banca)', 'Estratto conto con l\'operazione evidenziata', 'Screenshot completi di SMS, email o messaggi ingannevoli che hai ricevuto (in caso di phishing)'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '30 minuti per la pratica; la banca deve rimborsare entro il giorno lavorativo successivo, salvo sospetto di frode',
            steps: [
                'Scarica il modulo di disconoscimento dal sito della tua banca o richiedilo in filiale',
                'Compila il modulo indicando data, ora, importo e tipologia dell’operazione fraudolenta',
                'Allega il documento di identità e, se l’hai già fatta, la copia della denuncia',
                'Invia tutto via PEC o raccomandata A/R alla banca, oppure consegnalo a mano in filiale facendoti timbrare una copia per ricevuta',
                'Fai denuncia a Polizia o Carabinieri: non è obbligatoria per il rimborso, ma la banca può chiedertela in seguito',
            ],
            doNow: [
                'Invia il modulo di disconoscimento via PEC',
                'Fai la denuncia alle autorità',
            ],
            dontDo: [
                'Non inviare la richiesta tramite semplice email ordinaria',
                'Non aspettare: contesta subito, e comunque entro 13 mesi dall\'addebito'
            ],
            commonErrors: [
                'Rimandare la contestazione perché non hai ancora fatto denuncia',
                'Dimenticare di firmare il modulo',
            ],
            ifYouHaveProblems: [
                'Se la banca rifiuta il rimborso o non risponde entro 15 giorni lavorativi, puoi fare ricorso online all\'ABF. Ricorda che spetta alla banca dimostrare un\'eventuale tua colpa grave (D.Lgs. 11/2010)'
            ],
            officialLinksV2: [
                {
                    sourceId: 'abfHome',
                    useWhen: 'Se la banca non ti rimborsa le somme contestate',
                    beforeOpening: ['Assicurati di avere la risposta scritta di rifiuto della banca']
                }
            ],
            checklist: [
                'Modulo compilato e firmato',
                'Invio tracciabile effettuato (PEC/Raccomandata)',
                'Copia di tutta la documentazione salvata',
                'Denuncia effettuata',
            ],
            sources: [
                {
                    title: 'Operazioni di pagamento non autorizzate',
                    organization: 'Banca d’Italia',
                    url: 'https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/operazioni-di-pagamento-non-autorizzate/',
                    type: 'official',
                    usedFor: 'Rimborso, denuncia e riaddebito',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'D.Lgs. 11/2010, art. 10',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2010-01-27;11~art10',
                    type: 'official',
                    usedFor: 'Che cosa deve dimostrare la banca',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'ABF in parole semplici',
                    organization: 'Arbitro Bancario Finanziario',
                    url: 'https://www.arbitrobancariofinanziario.it/presentare-ricorso/guide-e-moduli/abf-in-parole-semplici.pdf',
                    type: 'official',
                    usedFor: 'Costo e termini del ricorso',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Devo per forza fare denuncia perché la banca mi rimborsi?',
                    a: 'No. La legge non la richiede e la banca non può pretenderla per aprire la pratica, anche se può chiederla più avanti.',
                },
                {
                    q: 'La banca dice che è stato usato il mio codice: perdo il rimborso?',
                    a: 'Non per questo. L’uso del codice, da solo, non dimostra che hai autorizzato il pagamento o che sei stato imprudente: la frode o la colpa grave deve provarla la banca.',
                },
                {
                    q: 'La banca mi ha già rimborsato: può riprendersi i soldi?',
                    a: 'Sì, se dopo i controlli conclude che hai agito con frode o colpa grave, per esempio dando i tuoi codici a qualcuno. Se non sei d’accordo puoi fare reclamo e poi ricorso.',
                },
                {
                    q: 'Quanto costa il ricorso all’Arbitro Bancario Finanziario?',
                    a: '20 euro, che la banca ti restituisce se hai ragione anche solo in parte. Non serve un avvocato. Hai 12 mesi di tempo dal reclamo alla banca.',
                },
            ]
        },
        {
            id: 'reagire-bonifico-truffa',
            slug: 'reagire-bonifico-truffa-primi-10-minuti',
            title: 'Come reagire a un bonifico truffa (Primi 10 min)',
            category: 'soldi',
            audience: ['adults', 'victims'],
            level: 'avanzata',
            estimatedMinutes: 10,
            summary: 'Azioni immediate da compiere nei primi minuti dopo aver inviato denaro a un truffatore tramite bonifico.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'Polizia Postale',
            synthesis: 'La velocità è tutto: un bonifico ordinario si può revocare solo finché non è stato eseguito. Quello istantaneo è irrevocabile: puoi solo chiedere subito alla banca il richiamo («recall»).',
            whenToDo: 'Immediatamente dopo aver realizzato che il destinatario è un truffatore.',
            scenario: 'Hai appena inviato un bonifico per un acquisto o per "aiutare un parente" e ti accorgi di essere stato ingannato.',
            prerequisites: ['Avere sottomano il TRN o CRO del bonifico'],
            whatToPrepare: ['Dati del destinatario (IBAN)', 'Importo esatto', 'App della banca o numero del servizio clienti'],
            estimatedCosts: 'Costo commissionale del richiamo bonifico (variabile)',
            timeToComplete: '10 minuti',
            steps: [
                'Entra nell\'app e prova a cliccare su "Revoca bonifico" (se ordinario ed entro i tempi)',
                'Se la revoca non è disponibile, chiama subito il Servizio Frodi della tua banca',
                'Chiedi esplicitamente l\'attivazione della procedura di "Recall" per sospetta frode',
                'Informa la banca che procederai immediatamente con la denuncia',
                'Se hai fornito anche codici OTP o credenziali, chiedi il blocco dell\'home banking'
            ],
            doNow: [
                'Chiama il servizio frodi della banca',
                'Prova a revocare il bonifico via app'
            ],
            dontDo: [
                'Non chiamare prima il truffatore per "chiedere spiegazioni"',
                'Non aspettare che la banca riapra se è notte: usa i numeri di emergenza 24/7'
            ],
            commonErrors: [
                'Pensare che la banca possa annullare un bonifico istantaneo con un click',
                'Dimenticare di fare la denuncia subito dopo la chiamata alla banca'
            ],
            ifYouHaveProblems: [
                'Se la banca dice che non può fare nulla, insisti per l\'invio della segnalazione di frode alla banca del destinatario'
            ],
            officialLinksV2: [
                {
                    sourceId: 'commissariatoPs',
                    useWhen: 'Per segnalare la frode e avere indicazioni legali',
                    beforeOpening: ['Prepara gli screenshot della truffa']
                }
            ],
            checklist: [
                'Banca contattata',
                'Procedura di recall/revoca avviata',
                'IBAN del truffatore segnato per la denuncia',
                'Denuncia pronta per essere sporta'
            ],
            sources: [
                {
                    title: 'Bonifico istantaneo',
                    organization: 'Banca d’Italia',
                    url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/pagamenti/bonifico-istantaneo/index.html',
                    type: 'official',
                    usedFor: 'Perché non si può annullare',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Truffe nei pagamenti e cybersicurezza',
                    organization: 'Banca d’Italia',
                    url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/pagamenti/truffe-nei-pagamenti-e-cybersicurezza/index.html',
                    type: 'official',
                    usedFor: 'Che cosa fare e quando spetta il rimborso',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Bonifici istantanei: vantaggi, rischi e tutele',
                    organization: 'Banca d’Italia',
                    url: 'https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/bonifici-istantanei-vantaggi-rischi-e-tutele/',
                    type: 'official',
                    usedFor: 'Quota di denaro restituita dalle banche',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Bonifico SEPA: revoca e recall',
                    organization: 'Poste Italiane',
                    url: 'https://www.poste.it/support-layer/postepay-poste-it/ppay/private/pages/bonifico-sepa/',
                    type: 'official',
                    usedFor: 'Termini e condizioni del richiamo',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Che cos’è il recall di un bonifico? Funziona sempre?',
                    a: 'No. È la richiesta di restituire i soldi che la tua banca manda a quella del destinatario, e riesce solo se lui accetta. Alle Poste, per esempio, va chiesto entro 10 giorni lavorativi dal bonifico.',
                },
                {
                    q: 'Ho fatto io il bonifico al truffatore: la banca deve rimborsarmi?',
                    a: 'Di solito no: il rimborso previsto dalla legge riguarda i pagamenti che non hai autorizzato, e l’Arbitro Bancario Finanziario non tratta quelli fatti con il tuo consenso. Chiedilo lo stesso: nella seconda metà del 2024 le banche hanno restituito il 29% delle somme perse con i bonifici truffa.',
                },
            ]
        },
        {
            id: 'capire-chiamata-banca-falsa',
            slug: 'come-capire-se-una-chiamata-della-banca-e-falsa',
            title: 'Come capire se una chiamata della banca è falsa',
            category: 'soldi',
            audience: ['adults', 'prevention'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Riconoscere le tecniche di "Vishing" (Voice Phishing) usate dai truffatori che fingono di essere operatori bancari.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'CERTFin',
            synthesis: 'La banca vera non ti chiederà mai codici OTP o di spostare soldi per "sicurezza".',
            whenToDo: 'Ogni volta che ricevi una chiamata inaspettata dalla "banca", anche se il numero sembra quello vero.',
            scenario: 'Ricevi una chiamata da un numero che sembra quello della tua banca. L\'operatore dice che ci sono movimenti sospetti e devi spostare i soldi su un "conto sicuro".',
            prerequisites: ['Essere consapevoli che i numeri di telefono possono essere falsificati (spoofing)'],
            whatToPrepare: ['Nessun documento (non devi dare informazioni al telefono)'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '2 minuti',
            steps: [
                'Ascolta con attenzione: se l\'operatore ha fretta o crea allarme, diffida',
                'Se ti chiedono un codice OTP che hai appena ricevuto via SMS, riattacca immediatamente',
                'Se ti chiedono di fare un bonifico verso un altro conto per "proteggere i soldi", è una truffa',
                'Riattacca e chiama tu il numero ufficiale della banca che trovi sul retro della tua carta',
                'Non usare la funzione "richiama" del telefono: digita il numero manualmente'
            ],
            doNow: [
                'Riattacca la chiamata sospetta',
                'Chiama tu il numero ufficiale della banca'
            ],
            dontDo: [
                'Non dettare mai codici ricevuti via SMS',
                'Non confermare dati sensibili come password o PIN',
                'Non installare app (come AnyDesk) su richiesta dell\'operatore'
            ],
            commonErrors: [
                'Fidarsi perché il numero sul display è quello vero della banca (tecnica dello spoofing)',
                'Farsi prendere dal panico per le minacce di "conto bloccato" o "furto in corso"'
            ],
            warningSigns: [
                'Un SMS, ad esempio a nome Nexi, segnala un pagamento sospetto o una carta «limitata» e ti chiede di chiamare un numero: risponde un finto operatore, a volte affiancato da un finto agente di polizia'
            ],
            ifYouHaveProblems: [
                'Se hai già dato dei codici, chiama subito il numero ufficiale per bloccare tutto'
            ],
            officialLinksV2: [
                {
                    sourceId: 'certfinHome',
                    useWhen: 'Per imparare a riconoscere le nuove tecniche di vishing',
                    beforeOpening: []
                }
            ],
            checklist: [
                'Chiamata interrotta',
                'Nessun codice fornito',
                'Verifica fatta chiamando il numero ufficiale'
            ],
            sources: [
                {
                    title: 'CERTFin — Sicurezza pagamenti e prevenzione vishing',
                    organization: 'CERTFin',
                    url: 'https://www.certfin.it/',
                    type: 'official',
                    usedFor: 'Tecniche di difesa',
                    lastCheckedAt: '2026-11-27'
                },
                {
                    title: 'Polizia Postale — Commissariato di P.S. online: segnalazioni e denunce',
                    organization: 'Polizia di Stato',
                    url: 'https://www.commissariatodips.it/',
                    type: 'official',
                    usedFor: 'Falsi SMS a nome Nexi e canale ufficiale di segnalazione',
                    lastCheckedAt: '2026-12-02'
                },
                {
                    title: 'Blocco delle chiamate con numero falso',
                    organization: 'AGCOM',
                    url: 'https://www.agcom.it/comunicazione/comunicati-stampa/comunicato-stampa-63',
                    type: 'official',
                    usedFor: 'Quali chiamate vengono fermate e quali no',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Attenzione alle truffe tramite spoofing',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/la-polizia-postale-informa--attenzione-alle-truffe-tramite-spoofing',
                    type: 'official',
                    usedFor: 'Numeri falsificati e finti agenti',
                    lastCheckedAt: '2026-12-23',
                }
            ],
            faqs: [
                {
                    q: 'Ora che i numeri falsi vengono bloccati, posso fidarmi di quello che leggo sul display?',
                    a: 'No. Dal 19 novembre 2025 vengono fermate le chiamate dall’estero che mostrano un numero italiano, tranne quelle di chi è davvero in viaggio. Il trucco però può partire anche dall’Italia: il numero sul display non prova chi ti sta chiamando.',
                },
                {
                    q: 'Mi passano la Polizia Postale come conferma: è vera?',
                    a: 'No, fa parte della truffa. Sul display può comparire il numero vero di un ufficio di polizia, e ti invitano pure a controllarlo su Internet. Chiudi e chiama tu la banca o il 112.',
                },
            ]
        },
        {
            id: 'contestare-pagamento-paypal',
            slug: 'come-contestare-un-pagamento-paypal',
            title: 'Come contestare un pagamento PayPal',
            category: 'soldi',
            audience: ['adults', 'victims'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Nel Centro risoluzioni hai 180 giorni dal pagamento (30 dalla consegna se l\'oggetto è diverso). È gratis; il reclamo va aperto entro 20 giorni.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'PayPal',
            question: 'Ho pagato con PayPal ma qualcosa non va: come chiedo il rimborso?',
            synthesis: 'Apri una contestazione nel Centro risoluzioni e parla con il venditore. Se non risolvete, convertila in reclamo entro 20 giorni: altrimenti si chiude da sola e non si può riaprire.',
            whenToDo: 'Quando l\'oggetto non arriva o è notevolmente diverso dalla descrizione. Un addebito che non hai autorizzato va segnalato subito, con la voce dedicata.',
            whereToDo: 'Nel Centro risoluzioni del tuo conto PayPal (sito o app).',
            scenario: 'Hai comprato un vestito online pagando con PayPal e il pacco arriva vuoto, o con un oggetto completamente diverso.',
            estimatedCosts: 'Gratuito (le eventuali spese di reso sono a tuo carico)',
            timeToComplete: '15 minuti per aprirla; la decisione sul reclamo arriva in genere entro 14 giorni',
            prerequisites: [
                'Aver pagato dal tuo conto PayPal un acquisto con "Beni e servizi", non con "Amici e familiari"',
                'Non aver già ricevuto il rimborso in un altro modo'
            ],
            whatToPrepare: [
                'ID della transazione PayPal',
                'Annuncio o descrizione originale (screenshot)',
                'Foto del pacco e dell\'oggetto ricevuto',
                'Messaggi scambiati con il venditore'
            ],
            steps: [
                'Scrivi al venditore: spesso basta per avere un rimborso o una nuova spedizione',
                'Nel Centro risoluzioni clicca "Segnala un problema", scegli il pagamento e il tipo di problema (non ricevuto o notevolmente non conforme)',
                'Dentro la contestazione scrivi al venditore e allega le prove',
                'Se non risolvete, clicca "Converti in reclamo PayPal" entro 20 giorni dall\'apertura (PayPal può chiedere di aspettare almeno 7 giorni dal pagamento)',
                'Rispondi in tempo se PayPal ti chiede altre informazioni',
                'Se PayPal ti chiede di rispedire l\'oggetto, usa una spedizione con prova di consegna: il reso lo paghi tu'
            ],
            officialLinksV2: [
                {
                    sourceId: 'paypalRisoluzioni',
                    label: 'Centro risoluzioni PayPal',
                    useWhen: 'Per aprire la contestazione e seguirla',
                    beforeOpening: ['Accesso al conto PayPal', 'ID della transazione']
                },
                {
                    sourceId: 'paypalProtezioneAcquisti',
                    label: 'Protezione acquisti PayPal: condizioni',
                    useWhen: 'Per controllare scadenze, esclusioni e spese di reso',
                    beforeOpening: ['Tipo di problema e data del pagamento']
                }
            ],
            preserveEvidence: [
                'Screenshot dell\'annuncio e della descrizione',
                'Messaggi con il venditore',
                'Foto del pacco e dell\'oggetto, tracciamento e ricevute di spedizione'
            ],
            commonErrors: [
                'Aspettare troppo: per un oggetto diverso contano i 30 giorni dalla consegna',
                'Non convertire la contestazione in reclamo entro 20 giorni: si chiude da sola',
                'Aver pagato con "Amici e familiari": quei pagamenti non sono coperti',
                'Contestare lo stesso pagamento sia con PayPal sia con la banca: bisogna scegliere una strada'
            ],
            dontDo: [
                'Non chiudere la contestazione finché non hai il rimborso: non potrai riaprirla',
                'Non accettare promesse di rimborso fuori da PayPal in cambio della chiusura'
            ],
            ifYouHaveProblems: [
                'Pagamento che non hai fatto: "Segnala un problema", scegli l\'attività non autorizzata. Il limite è 13 mesi, ma agisci subito',
                'PayPal respinge il reclamo e avevi pagato con carta: chiedi alla banca o alla società della carta il chargeback',
                'Acquisto escluso (per esempio veicoli, immobili o buoni regalo): la Protezione acquisti non copre, restano le tutele del consumatore'
            ],
            whoCanHelp: [
                'Assistenza PayPal, dal Centro risoluzioni',
                'La tua banca o la società della carta',
                'Un\'associazione di consumatori'
            ],
            checklist: [
                'Contestazione aperta entro la scadenza giusta',
                'Prove allegate',
                'Scadenza di 20 giorni per il reclamo segnata sul calendario',
                'Reso con tracciamento, se PayPal lo chiede'
            ],
            faqs: [
                { q: 'Entro quando posso contestare un pagamento PayPal?', a: 'Per un oggetto non ricevuto entro 180 giorni dal pagamento. Per un oggetto notevolmente non conforme entro 30 giorni dalla consegna o 180 giorni dal pagamento, quello che scade prima.' },
                { q: 'Che differenza c\'è tra contestazione e reclamo?', a: 'La contestazione serve a risolvere con il venditore. Con il reclamo chiedi a PayPal di esaminare il caso e decidere: va aperto entro 20 giorni dalla contestazione.' },
                { q: 'Quanto ci mette PayPal a decidere?', a: 'In genere entro 14 giorni, ma alcune pratiche richiedono più di 30 giorni.' },
                { q: 'Ho pagato con "Amici e familiari": posso contestare?', a: 'La Protezione acquisti non copre i pagamenti tra privati inviati così. Se è una truffa, segnalala a PayPal, alla tua banca e alla Polizia Postale.' },
                { q: 'Posso fare insieme il reclamo PayPal e il chargeback?', a: 'No, va scelta una strada: se contesti con la carta, PayPal chiude la sua pratica. Dopo una decisione sfavorevole di PayPal puoi ancora rivolgerti alla società della carta.' },
                { q: 'Ho diritti anche verso il venditore?', a: 'Sì, se il venditore è un\'azienda e tu compri come consumatore: per gli acquisti online hai in genere 14 giorni per il recesso e la garanzia legale per i difetti che si manifestano entro 2 anni dalla consegna.' }
            ],
            relatedLessons: [
                'salvare-prove-truffa-online',
                'reagire-truffa-marketplace',
                'marketplace-buyer-protection'
            ],
            sources: [
                {
                    title: 'Programma Protezione acquisti PayPal',
                    organization: 'PayPal',
                    url: 'https://www.paypal.com/it/legalhub/paypal/buyer-protection',
                    type: 'platform',
                    usedFor: 'Scadenze di 180 e 30 giorni, esclusioni, spese di reso e chargeback',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Come convertire una contestazione PayPal in reclamo',
                    organization: 'PayPal',
                    url: 'https://www.paypal.com/it/cshelp/article/come-faccio-a-convertire-una-contestazione-paypal-in-reclamo-help367',
                    type: 'platform',
                    usedFor: 'Termine di 20 giorni, attesa di 7 giorni e tempi di decisione',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Segnalare una transazione non autorizzata',
                    organization: 'PayPal',
                    url: 'https://www.paypal.com/it/cshelp/article/come-faccio-a-segnalare-una-transazione-o-unattivit%C3%A0-non-autorizzata-sul-conto-help136',
                    type: 'platform',
                    usedFor: 'Termine di 13 mesi per i pagamenti non autorizzati',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Codice del consumo, art. 52 (diritto di recesso)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art52',
                    type: 'official',
                    usedFor: 'Recesso di 14 giorni per gli acquisti a distanza',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Codice del consumo, art. 133 (responsabilità del venditore)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art133',
                    type: 'official',
                    usedFor: 'Difetti che si manifestano entro 2 anni dalla consegna',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'reagire-truffa-marketplace',
            slug: 'come-reagire-a-truffa-marketplace-vinted-ebay-subito',
            title: 'Come reagire a truffa marketplace (Vinted/eBay/Subito)',
            category: 'soldi',
            audience: ['adults', 'victims'],
            level: 'base',
            estimatedMinutes: 12,
            summary: 'Cosa fare se vieni truffato durante una compravendita tra privati su piattaforme online.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'Polizia Postale',
            synthesis: 'Agisci subito all\'interno della piattaforma per bloccare il pagamento al venditore.',
            whenToDo: 'Appena ti accorgi che l\'oggetto ricevuto è falso, danneggiato o che il venditore è sparito.',
            scenario: 'Hai comprato uno smartphone su Subito o Vinted, hai pagato tramite la piattaforma, ma hai ricevuto un pacco con dentro un mattone.',
            prerequisites: ['Aver concluso l\'affare tramite il sistema di pagamento interno del sito'],
            whatToPrepare: ['Screenshot della chat', 'Foto del pacco e dell\'etichetta', 'Video dell\'apertura (se disponibile)'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '20 minuti',
            steps: [
                'Non cliccare su "Tutto ok" o "Conferma ricezione" nell\'app',
                'Clicca su "Ho un problema" o "Contesta" nella pagina dell\'ordine',
                'Segnala l\'utente al supporto clienti del marketplace',
                'Salva tutta la chat (fai degli screenshot prima che l\'utente possa cancellarli o essere bloccato)',
                'Se il danno è superiore a poche decine di euro, fai denuncia alla Polizia Postale o ai Carabinieri'
            ],
            doNow: [
                'Blocca il pagamento nell\'app del marketplace',
                'Fai screenshot di chat e annuncio'
            ],
            dontDo: [
                'Non continuare la conversazione su WhatsApp: resta nella chat del sito',
                'Non accettare scuse dal venditore che ti chiede di aspettare "qualche giorno" prima di contestare'
            ],
            commonErrors: [
                'Aver pagato fuori piattaforma (es. ricarica Postepay): in questo caso la protezione del sito è nulla',
                'Buttare l\'imballaggio originale del pacco ricevuto'
            ],
            ifYouHaveProblems: [
                'Se il marketplace non ti aiuta, verifica se la tua carta di credito offre un\'assicurazione sugli acquisti online'
            ],
            officialLinksV2: [
                {
                    sourceId: 'psSegnalaOnline',
                    useWhen: 'Per segnalare il venditore se la piattaforma non risolve: non sostituisce la denuncia',
                    beforeOpening: ['Prepara i dati del venditore e del pagamento']
                }
            ],
            checklist: [
                'Contestazione aperta sul sito',
                'Supporto clienti contattato',
                'Screenshot salvati',
                'Denuncia effettuata (se necessario)'
            ],
            sources: [
                {
                    title: 'Acquisti online sicuri',
                    organization: 'Polizia di Stato',
                    url: 'https://www.commissariatodips.it/consigli/per-i-cittadini-e-i-ragazzi/utilizzo-della-carta-sulla-rete-internet/index.html',
                    type: 'official',
                    usedFor: 'Prevenzione e denuncia',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        },
        {
            id: 'riconoscere-finto-corriere',
            slug: 'come-riconoscere-finto-corriere-smishing',
            title: 'Come riconoscere finto corriere',
            category: 'soldi',
            audience: ['adults', 'prevention'],
            level: 'base',
            estimatedMinutes: 7,
            summary: 'Difendersi dai messaggi (SMS/Email) che chiedono pagamenti per sbloccare pacchi mai ordinati o in giacenza.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'ACN',
            synthesis: 'Nessun corriere (BRT, Poste, UPS) ti chiederà mai soldi via SMS per sbloccare una consegna.',
            whenToDo: 'Ogni volta che ricevi un messaggio relativo a una spedizione, specialmente se contiene un link.',
            scenario: 'Ricevi un SMS: "Il tuo pacco è bloccato in dogana, paga 1.99€ per sbloccarlo". C\'è un link che sembra quello del corriere.',
            prerequisites: ['Diffidenza verso le comunicazioni urgenti non sollecitate'],
            whatToPrepare: ['Nessun documento'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '1 minuto',
            steps: [
                'Controlla il testo: spesso ci sono errori grammaticali o accenti sbagliati',
                'Guarda il link: se l\'indirizzo non è quello ufficiale (es. bit.ly, siti strani) è una truffa',
                'Non cliccare sul link per nessun motivo',
                'Se aspetti davvero un pacco, vai sul sito ufficiale del corriere e inserisci manualmente il codice di tracking',
                'Segnala il messaggio come Spam ed eliminalo'
            ],
            doNow: [
                'Ignora e cancella il messaggio',
                'Blocca il mittente'
            ],
            dontDo: [
                'Non inserire mai i dati della carta di credito "solo per pagare 2 euro"',
                'Non scaricare file allegati o app suggerite nel messaggio'
            ],
            commonErrors: [
                'Fidarsi perché si sta effettivamente aspettando un pacco (i truffatori mandano milioni di SMS a caso)',
                'Pensare che, essendo un piccolo importo, non possa essere una truffa'
            ],
            ifYouHaveProblems: [
                'Se hai già inserito i dati della carta, bloccala immediatamente: l\'obiettivo era rubare i tuoi dati, non i 2 euro. Controlla anche l\'estratto conto: spesso la carta viene usata per attivare abbonamenti con addebiti ricorrenti da decine di euro al mese'
            ],
            officialLinksV2: [
                {
                    sourceId: 'pagopaPhishing',
                    useWhen: 'Per capire come distinguere comunicazioni vere da false',
                    beforeOpening: []
                }
            ],
            checklist: [
                'Link NON cliccato',
                'Messaggio eliminato',
                'Mittente bloccato'
            ],
            sources: [
                {
                    title: 'Smishing e truffe sui pacchi',
                    organization: 'Agenzia per la Cybersicurezza Nazionale',
                    url: 'https://www.acn.gov.it/',
                    type: 'official',
                    usedFor: 'Alert sicurezza',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Polizia Postale — Commissariato di PS Online',
                    organization: 'Polizia Postale',
                    url: 'https://www.commissariatodips.it/',
                    type: 'official',
                    usedFor: 'Allerte su phishing e smishing, segnalazioni',
                    lastCheckedAt: '2026-12-19'
                }
            ]
        },
        {
            id: 'salvare-prove-truffa-online',
            slug: 'come-salvare-prove-di-una-truffa-online',
            title: 'Come salvare prove di una truffa online',
            category: 'soldi',
            audience: ['adults', 'victims'],
            level: 'intermedia',
            estimatedMinutes: 15,
            summary: 'Metodologia corretta per raccogliere prove digitali valide per una denuncia o una richiesta di rimborso.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'Polizia Postale',
            synthesis: 'Non cancellare nulla: gli screenshot e le ricevute sono le tue uniche armi legali.',
            whenToDo: 'Appena sospetti di essere vittima di una truffa, prima che il truffatore sparisca.',
            scenario: 'Ti sei accorto che il sito su cui hai comprato è falso e il venditore non risponde. Devi raccogliere tutto per andare dalla Polizia.',
            prerequisites: ['Accesso alle chat e alle email scambiate'],
            whatToPrepare: ['Smartphone o PC', 'Spazio cloud o chiavetta USB per il backup'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '15 minuti',
            steps: [
                'Fai screenshot di tutta la chat, assicurandoti che si veda il numero di telefono o l\'ID dell\'utente',
                'Salva l\'annuncio di vendita originale (anche se dice "non più disponibile")',
                'Salva l\'email di conferma ordine e la ricevuta di pagamento (PayPal, bonifico, ecc.)',
                'Non cancellare gli SMS o i messaggi WhatsApp: la polizia potrebbe aver bisogno dei file originali',
                'Se possibile, stampa tutto in PDF per averne una copia pronta per la denuncia'
            ],
            doNow: [
                'Fai gli screenshot ora',
                'Salva le email in una cartella dedicata'
            ],
            dontDo: [
                'Non cancellare la chat "per rabbia" o per pulizia',
                'Non modificare o tagliare gli screenshot: devono essere integri'
            ],
            commonErrors: [
                'Salvare solo una parte della conversazione',
                'Dimenticare di salvare l\'URL (indirizzo web) del sito truffaldino'
            ],
            ifYouHaveProblems: [
                'Se il sito è sparito, prova a cercarlo su "Wayback Machine" (Archive.org) per vedere se ne esiste una copia salvata'
            ],
            officialLinksV2: [
                {
                    sourceId: 'psDenunceWeb',
                    useWhen: 'Per inviare una pre-denuncia: per ora è in prova solo in alcuni uffici del Lazio',
                    beforeOpening: ['Assicurati di avere tutti i file pronti']
                }
            ],
            checklist: [
                'Chat salvata interamente',
                'Ricevuta di pagamento salvata',
                'URL del sito segnato',
                'Backup fatto su un secondo dispositivo'
            ],
            sources: [
                {
                    title: 'Denuncia per reati telematici',
                    organization: 'Polizia Postale',
                    url: 'https://www.commissariatodips.it/special/denuncia-per-reati-telematici/index.html',
                    type: 'official',
                    usedFor: 'Pre-denuncia online e uffici in prova',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'La querela',
                    organization: 'Polizia di Stato',
                    url: 'https://www.poliziadistato.it/articolo/1098/',
                    type: 'official',
                    usedFor: 'Termine e contenuto della querela',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Dove si denuncia una truffa online?',
                    a: 'In un ufficio della Polizia di Stato, anche della Polizia Postale, o dai Carabinieri. La pre-denuncia online della Polizia per ora è in prova solo in alcuni uffici del Lazio, e va comunque confermata di persona entro 48 ore.',
                },
                {
                    q: 'Quanto tempo ho per fare querela?',
                    a: 'Tre mesi da quando scopri la truffa. Di solito, senza querela, il colpevole non viene processato: scrivi quindi in modo chiaro che chiedi di punirlo.',
                },
            ]
        },
        {
            id: 'truffa-trading-online',
            slug: 'truffa-trading-online-investimenti-falsi',
            title: 'Investimenti truffa (Trading online)',
            category: 'soldi',
            audience: ['adults', 'victims'],
            level: 'avanzata',
            estimatedMinutes: 20,
            summary: 'Come riconoscere le false piattaforme di trading che promettono guadagni facili con criptovalute o azioni.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            mainEntity: 'CONSOB',
            synthesis: 'Verifica dell\'autorizzazione CONSOB e diffidenza verso promesse di rendimenti fuori mercato.',
            whenToDo: 'Prima di versare anche un solo euro in piattaforme pubblicizzate sui social o proposte telefonicamente.',
            scenario: 'Hai visto una pubblicità con un personaggio famoso che parla di un nuovo metodo per guadagnare con i Bitcoin. Ti registri e un "consulente" ti chiama per farti fare il primo deposito di 250€.',
            prerequisites: ['Accesso al sito CONSOB'],
            whatToPrepare: ['Nome della piattaforma', 'Sito web'],
            estimatedCosts: 'Gratuito',
            timeToComplete: '10 minuti per la verifica',
            steps: [
                'Verifica se il broker è nell\'elenco delle imprese autorizzate sul sito CONSOB',
                'Controlla la sezione "Warning" della CONSOB per siti segnalati o oscurati',
                'Cerca recensioni indipendenti (non quelle sul sito del broker)',
                'Interrompi ogni contatto se ti chiedono soldi per "sbloccare" i prelievi'
            ],
            doNow: [
                'Controlla l\'elenco broker autorizzati CONSOB',
                'Verifica la Blacklist CONSOB'
            ],
            dontDo: [
                'Non investire soldi che non puoi permetterti di perdere',
                'Non permettere a nessuno di accedere al tuo computer tramite software come AnyDesk o TeamViewer',
                'Non credere a chi dice che il rischio è zero'
            ],
            commonErrors: [
                'Pensare che la piccola vincita iniziale sia reale (è un esca per farti versare di più)',
                'Pagare "tasse" o "commissioni" aggiuntive per riavere indietro i propri soldi (è un ulteriore furto)'
            ],
            ifYouHaveProblems: [
                'Se hai già versato soldi e non riesci a ritirarli, interrompi i pagamenti e fai denuncia'
            ],
            officialLinksV2: [
                {
                    sourceId: 'consobTruffe',
                    useWhen: 'Per verificare la legittimità di una piattaforma di trading',
                    beforeOpening: []
                }
            ],
            checklist: [
                'Autorizzazione CONSOB verificata',
                'Blacklist consultata',
                'Controlli remoti NON installati'
            ],
            sources: [
                {
                    title: 'Occhio alle truffe!',
                    organization: 'CONSOB',
                    url: 'https://www.consob.it/web/area-pubblica/occhio-alle-truffe',
                    type: 'official',
                    usedFor: 'Vademecum antibufala finanziaria',
                    lastCheckedAt: '2026-05-14'
                }
            ]
        }
    ]
};
