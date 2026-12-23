import { Module } from '@/types';

export const modulo_26_poste_pagamenti: Module = {
    id: 'modulo-26-poste-pagamenti',
    lastUpdated: '2026-12-21',
    title: 'Poste, Pagamenti e Certificati',
    description: 'Guida pratica all\'uso dei servizi postali, dei sistemi di pagamento della Pubblica Amministrazione e alla gestione di deleghe e autocertificazioni.',
    category: 'documenti',
    difficulty: 'base',
    icon: 'Mail',
    themeColor: 'accent-orange',
    lessons: [
        {
            id: 'pagopa-sicuro',
            slug: 'come-usare-pagopa-sicuro',
            title: 'PagoPA: come pagare in sicurezza',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Tutto quello che devi sapere per pagare tasse, multe e rette scolastiche online o sul territorio con il sistema PagoPA.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'pagoPA S.p.A.',
            synthesis: 'Sistema unico di pagamenti verso la Pubblica Amministrazione, tracciabile e sicuro.',
            whenToDo: 'Quando ricevi un avviso di pagamento con il logo PagoPA (multe, TARI, bollo auto, mense).',
            steps: [
                'Inquadra il QR code sull\'avviso con l\'App IO o con la tua App bancaria',
                'In alternativa, scrivi il Codice Avviso e il Codice Fiscale dell’Ente Creditore sul sito di pagoPA o nell’app della banca',
                'Scegli il metodo di pagamento (carta, conto corrente, punti vendita)',
                'Conserva la ricevuta digitale che vale come quietanza di pagamento'
            ],
            doNow: [
                'Scarica l\'App IO per ricevere gli avvisi direttamente sul telefono',
                'Verifica la presenza del logo PagoPA sull\'avviso'
            ],
            checklist: [
                'Logo PagoPA verificato',
                'Codice Avviso inserito correttamente',
                'Pagamento effettuato',
                'Ricevuta scaricata e salvata'
            ],
            officialLinks: ['https://www.pagopa.gov.it/'],
            sources: [
                {
                    title: 'Avviso di pagamento non trovato',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://assistenza.pagopa.gov.it/hc/it/articles/31958823493393-Avviso-di-pagamento-non-trovato',
                    type: 'official',
                    usedFor: 'Cause dell’errore e chi contattare',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Come sapere se il pagamento è andato a buon fine',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://assistenza.pagopa.gov.it/hc/it/articles/31958822685585-Come-sapere-se-il-pagamento-%C3%A8-andato-a-buon-fine',
                    type: 'official',
                    usedFor: 'Controllo di un avviso già pagato',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Contestazioni sui pagamenti pagoPA',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://assistenza.pagopa.gov.it/hc/it/articles/40847946287761-Contestazioni-Pagamenti-pagoPA',
                    type: 'official',
                    usedFor: 'Chi rimborsa un pagamento sbagliato',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'L’avviso pagoPA risulta «non trovato»: chi può risolvere?',
                    a: 'L’ente che ti chiede i soldi: i suoi recapiti sono sull’avviso, in alto a sinistra. Prima ricontrolla i dati che hai scritto. Se sono giusti, l’ente può aver tolto l’avviso perché è scaduto o già pagato.',
                },
                {
                    q: 'Come so se un avviso è già stato pagato?',
                    a: 'Inquadralo di nuovo con l’app IO o sul sito di pagoPA. Se il pagamento è riuscito leggi «Questo avviso è stato già pagato!»; se non compare, è ancora da pagare.',
                },
                {
                    q: 'Ho pagato un avviso per errore: chi mi rimborsa?',
                    a: 'L’ente che ha ricevuto i soldi. pagoPA fa solo da tramite: non incassa gli importi e non li restituisce.',
                },
            ]
        },
        {
            id: 'app-io-guida',
            slug: 'guida-app-io-servizi-pubblici',
            title: 'App IO: i servizi pubblici in tasca',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 12,
            summary: 'Come configurare e usare l\'app che aggrega i servizi di INPS, Agenzia Entrate, Comuni e molto altro.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'pagoPA S.p.A.',
            synthesis: 'Punto unico di accesso telematico ai servizi della Pubblica Amministrazione.',
            whenToDo: 'Subito, per ricevere notifiche su scadenze, bonus e pagamenti in corso.',
            steps: [
                'Scarica l\'App IO dagli store ufficiali',
                'Accedi con SPID o CIE',
                'Configura i tuoi metodi di pagamento nel portafoglio',
                'Attiva le notifiche per i servizi del tuo Comune'
            ],
            doNow: [
                'Fai l\'accesso con SPID/CIE',
                'Controlla se ci sono messaggi in arrivo'
            ],
            checklist: [
                'App installata',
                'Accesso SPID/CIE effettuato',
                'Metodi di pagamento configurati',
                'Notifiche attivate'
            ],
            officialLinks: ['https://io.italia.it/'],
            sources: [
                {
                    title: 'App IO - Sito ufficiale',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://io.italia.it/',
                    type: 'official',
                    usedFor: 'Descrizione funzionalità',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'pec-disdetta-reclamo',
            slug: 'come-usare-pec-disdetta-reclamo',
            title: 'PEC: come fare disdette e reclami',
            category: 'documenti',
            audience: ['cittadini', 'lavoratori'],
            level: 'intermedia',
            estimatedMinutes: 15,
            summary: 'La Posta Elettronica Certificata ha lo stesso valore legale di una raccomandata. Impara a usarla per far valere i tuoi diritti.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'AgID',
            synthesis: 'Utilizzo della PEC per comunicazioni formali con valore legale di raccomandata A/R.',
            whenToDo: 'Per disdire abbonamenti, inviare reclami formali o partecipare a concorsi pubblici.',
            steps: [
                'Cerca l\'indirizzo PEC del destinatario (spesso su INI-PEC o sul sito ufficiale)',
                'Invia il messaggio dal tuo indirizzo PEC (non da una mail normale)',
                'Controlla di aver ricevuto le due ricevute: "Accettazione" e "Consegna"',
                'Conserva le ricevute: sono la tua prova legale'
            ],
            doNow: [
                'Cerca la PEC dell\'azienda a cui vuoi inviare il reclamo',
                'Prepara l\'oggetto della mail con scritto "RECLAMO" o "DISDETTA"'
            ],
            dontDo: [
                'Non cancellare le ricevute di consegna',
                'Non inviare mail normali a indirizzi PEC (spesso vengono rifiutate o non hanno valore legale)'
            ],
            checklist: [
                'Indirizzo PEC destinatario corretto',
                'Oggetto chiaro e formale',
                'Allegati in PDF (preferibile)',
                'Ricevuta di accettazione ricevuta',
                'Ricevuta di consegna ricevuta'
            ],
            sources: [
                {
                    title: 'PEC - Linee guida',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/',
                    type: 'official',
                    usedFor: 'Definizione legale',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'raccomandata-ar-guida',
            slug: 'come-fare-raccomandata-ar-poste',
            title: 'Raccomandata A/R: come spedirla, costi e tempi',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Allo sportello la raccomandata con ricevuta di ritorno costa 7,05 € fino a 20 g, online da 5,37 €. Consegna in genere in 5 giorni lavorativi.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'Poste Italiane',
            question: 'Come spedisco una raccomandata con ricevuta di ritorno?',
            synthesis: 'La raccomandata ti dà una ricevuta di spedizione con valore legale. Con l\'avviso di ricevimento ti torna, per posta ordinaria, la conferma di consegna con data e firma di chi l\'ha ricevuta.',
            whenToDo: 'Quando ti serve la prova di spedizione e di consegna, per esempio per una disdetta o un reclamo.',
            whereToDo: 'In ufficio postale (lun-sab) o online sul sito di Poste Italiane (tutti i giorni).',
            estimatedCosts: '7,05 € allo sportello con avviso di ricevimento (fino a 20 g); online da 5,37 €',
            timeToComplete: 'Consegna in genere in 5 giorni lavorativi',
            whatToPrepare: [
                'Il documento da spedire (massimo 2 kg)',
                'Indirizzo completo del destinatario, con CAP',
                'Il tuo indirizzo, per far tornare l\'avviso di ricevimento',
                'Per l\'invio online: un file (per esempio .pdf o .doc, massimo 50 fogli e 10 MB) e una carta di pagamento'
            ],
            steps: [
                'Se il destinatario ha una PEC, valuta di scrivergli dalla tua PEC: ha lo stesso valore legale della raccomandata con avviso di ricevimento',
                'Allo sportello porta la busta con mittente e destinatario e chiedi la raccomandata con avviso di ricevimento',
                'Compila la cartolina in stampatello: sul fronte chi deve riaverla, sul retro i dati del destinatario',
                'In alternativa, online: scrivi o carica il documento su poste.it (fogli A4 con margine di 1 cm), aggiungi l\'avviso di ricevimento e paga',
                'Conserva la ricevuta di spedizione: ha il codice che serve per seguire l\'invio e per un eventuale reclamo',
                'Controlla dove si trova con "Cerca spedizioni" o ai numeri 803 160 (gratis da fisso) e 06 4526 3160'
            ],
            officialLinksV2: [
                {
                    sourceId: 'posteRaccomandata',
                    label: 'Raccomandata: formati, regole e spedizione online',
                    useWhen: 'Per spedire online o controllare formati e condizioni',
                    beforeOpening: ['File pronto', 'Carta di pagamento']
                },
                {
                    sourceId: 'posteCercaSpedizioni',
                    label: 'Cerca spedizioni',
                    useWhen: 'Per sapere dove si trova la raccomandata',
                    beforeOpening: ['Il codice sulla ricevuta di spedizione']
                },
                {
                    sourceId: 'posteReclami',
                    label: 'Reclami Poste Italiane',
                    useWhen: 'Se arriva in ritardo, si perde o è danneggiata',
                    beforeOpening: ['La ricevuta di spedizione']
                }
            ],
            preserveEvidence: [
                'La ricevuta di spedizione (con il codice)',
                'L\'avviso di ricevimento firmato, quando torna',
                'Una copia del documento spedito'
            ],
            commonErrors: [
                'Buttare la ricevuta di spedizione: serve per seguire l\'invio e per fare reclamo',
                'Aspettarsi la cartolina subito: l\'avviso di ricevimento torna per posta ordinaria',
                'Usare una busta quadrata o più spessa di 2,5 cm: fino a 1 kg si paga lo scaglione di peso successivo',
                'Mettere oltre 2 kg: serve un altro prodotto di Poste'
            ],
            dontDo: [
                'Non spedire denaro, oggetti preziosi o carte di valore al portatore: non è consentito',
                'Non spedire un documento importante senza tenerne una copia'
            ],
            ifYouHaveProblems: [
                'Il destinatario non c\'è: la raccomandata resta in giacenza gratuita 30 giorni, poi torna al mittente',
                'Non risulta consegnata: dal 10° giorno lavorativo dopo la spedizione (due giorni in più se online) e non oltre 3 mesi puoi fare reclamo',
                'L\'avviso di ricevimento non torna: puoi chiedere un duplicato gratuito entro 3 anni dalla spedizione'
            ],
            whoCanHelp: [
                'L\'ufficio postale',
                'Poste Italiane: 803 160 (gratis da fisso) o 06 4526 3160, lun-sab 8-20, festivi esclusi',
                'Un\'associazione di consumatori, per la conciliazione'
            ],
            checklist: [
                'Indirizzi e CAP controllati',
                'Avviso di ricevimento richiesto, se mi serve la prova di consegna',
                'Ricevuta di spedizione conservata',
                'Consegna controllata con "Cerca spedizioni"'
            ],
            faqs: [
                { q: 'Quanto costa una raccomandata con ricevuta di ritorno?', a: 'Allo sportello, per l\'Italia: 6,00 € fino a 20 g più 1,05 € per l\'avviso di ricevimento (7,05 € in tutto). Il prezzo sale con il peso: 7,75 € da 20 a 50 g e 8,35 € da 50 a 100 g, sempre più l\'avviso. Online con A/R si parte da 5,37 € (listino di maggio 2026).' },
                { q: 'Quanto ci mette una raccomandata ad arrivare?', a: 'Lo standard di Poste è 5 giorni lavorativi nel 90% dei casi e 6 giorni nel 98%, senza contare sabato e festivi. Online si aggiunge un giorno di stampa se spedisci entro le 14 dal lunedì al venerdì.' },
                { q: 'Che cosa succede se il destinatario non ritira la raccomandata?', a: 'Resta in giacenza gratuita per 30 giorni all\'ufficio postale indicato sull\'avviso, poi torna al mittente per compiuta giacenza. Conserva la busta restituita.' },
                { q: 'L\'avviso di ricevimento non è tornato: che cosa faccio?', a: 'Il ritardo o lo smarrimento dell\'avviso non dà diritto a un indennizzo, ma puoi chiedere un duplicato senza costi entro 3 anni dalla spedizione.' },
                { q: 'La PEC vale come una raccomandata A/R?', a: 'Sì, se il messaggio parte da una casella PEC e arriva a un\'altra casella PEC: ha lo stesso valore legale della raccomandata con avviso di ricevimento.' },
                { q: 'La raccomandata è in ritardo: ho diritto a un rimborso?', a: 'Per l\'Italia, con il reclamo: oltre il 10° giorno lavorativo il costo di spedizione; oltre il 20° giorno 15,00 € più il costo; oltre il 30° giorno, o per mancato recapito, 30,00 € più il costo. Online i termini si allungano di due giorni.' }
            ],
            relatedLessons: ['pec-guida-pratica', 'pec-disdetta-reclamo'],
            sources: [
                {
                    title: 'Raccomandata: caratteristiche, tempi e invio online',
                    organization: 'Poste Italiane',
                    url: 'https://www.poste.it/posta-raccomandata/raccomandata/',
                    type: 'official',
                    usedFor: 'Tempi di consegna, giacenza, invio online, limiti, avviso di ricevimento',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Listino dei prodotti del servizio universale (maggio 2026)',
                    organization: 'Poste Italiane',
                    url: 'https://www.media.poste.it/93dc336c-6a17-4111-ac4c-81a8b074489e/web/prodotti-servizio-universale-listino',
                    type: 'official',
                    usedFor: 'Tariffe per peso, avviso di ricevimento e giacenza',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Listino Raccomandata online per privati',
                    organization: 'Poste Italiane',
                    url: 'https://www.media.poste.it/828e7ffc-0546-471a-bafe-e8a3318b1388/file/listino_postaonline_consumer',
                    type: 'official',
                    usedFor: 'Prezzi online con avviso di ricevimento',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Carta dei Servizi Postali Universali',
                    organization: 'Poste Italiane',
                    url: 'https://www.media.poste.it/c919f7cf-8236-428e-82fc-f8b2be8428b8/web/carta-servizi-universali',
                    type: 'official',
                    usedFor: 'Duplicato dell\'avviso, reclami, indennizzi e conciliazione',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Avviso di ricevimento: come si compila',
                    organization: 'Poste Italiane',
                    url: 'https://www.media.poste.it/b9d9d0a9-0375-4a0a-9db7-de1bda86c14b/file/avviso_ricevimento_fronte_retro',
                    type: 'official',
                    usedFor: 'Compilazione della cartolina',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Posta elettronica certificata (PEC)',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/it/piattaforme/posta-elettronica-certificata',
                    type: 'official',
                    usedFor: 'Valore legale della PEC',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'posteid-spid-recupero',
            slug: 'recupero-credenziali-posteid-spid',
            title: 'Recupero password PosteID (SPID di Poste Italiane)',
            category: 'documenti',
            audience: ['cittadini', 'anziani'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Password: chiama il 06 4526 3893 dal cellulare certificato o usa il link su posteid.poste.it. Il codice PosteID si ricrea dall\'app.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'Poste Italiane',
            question: 'Ho dimenticato la password o il codice PosteID: come li recupero?',
            synthesis: 'La password si reimposta con un link che arriva via email: lo ottieni chiamando il 06 4526 3893 dal cellulare associato, oppure con i tuoi dati e il codice via SMS. Il codice PosteID si ricrea dall\'app; il PIN SPID 3 non si recupera, se ne sceglie uno nuovo.',
            whenToDo: 'Quando non ricordi nome utente, password, codice PosteID o PIN SPID 3.',
            whereToDo: 'Su posteid.poste.it, nell\'app PosteID o in un ufficio postale.',
            estimatedCosts: 'Il canone SPID di Poste è di 6 € l\'anno dopo il primo anno, con alcune esenzioni',
            timeToComplete: 'Pochi minuti',
            prerequisites: [
                'Avere il cellulare e l\'email associati alla tua identità digitale'
            ],
            whatToPrepare: [
                'Il cellulare certificato associato a PosteID',
                'L\'accesso alla tua casella email',
                'Codice fiscale e documento di identità, se devi andare in ufficio postale'
            ],
            steps: [
                'Nome utente dimenticato: su posteid.poste.it premi "Hai dimenticato il nome utente o la password?" e segui le istruzioni',
                'Password (se sei maggiorenne): chiama il 06 4526 3893 dal cellulare certificato. La chiamata si chiude da sola e ricevi un\'email con il link per scegliere la nuova password',
                'In alternativa apri la pagina di recupero, inserisci i dati richiesti e il codice ricevuto via SMS: il link arriva via email',
                'Codice PosteID dimenticato: apri l\'app PosteID, scegli "Non ricordo il codice PosteID" e segui le istruzioni',
                'PIN SPID 3 dimenticato: in Area Personale scegli "Non ricordo il PIN" e usa l\'ultimo codice di attivazione SPID 3 ricevuto via SMS',
                'Se non riesci online o devi cambiare i contatti forniti in ufficio (per esempio il numero), vai in un ufficio postale'
            ],
            officialLinksV2: [
                {
                    sourceId: 'posteIdAccesso',
                    label: 'PosteID: accesso e recupero credenziali',
                    useWhen: 'Per premere "Hai dimenticato il nome utente o la password?"',
                    beforeOpening: ['Cellulare certificato', 'Email associata']
                },
                {
                    sourceId: 'posteIdFaq',
                    label: 'PosteID: domande frequenti',
                    useWhen: 'Per le procedure di password, codice PosteID, PIN SPID 3 e minorenni',
                    beforeOpening: ['Il tipo di credenziale che hai perso']
                },
                {
                    sourceId: 'posteSicurezzaOnline',
                    label: 'Poste: sicurezza online',
                    useWhen: 'Se ricevi SMS, telefonate o email sospette',
                    beforeOpening: ['Non aprire link sospetti']
                }
            ],
            commonErrors: [
                'Chiamare il numero di recupero da un cellulare diverso da quello certificato',
                'Chiedere una nuova identità invece di recuperare quella che hai già',
                'Pensare che il canone non pagato cancelli lo SPID: l\'identità resta attiva, ma l\'accesso ai servizi è sospeso fino al pagamento'
            ],
            dontDo: [
                'Non dare password, codice PosteID o codici SMS a chi ti contatta: Poste non li chiede mai',
                'Non installare app "di sicurezza" su richiesta di un presunto operatore'
            ],
            ifYouHaveProblems: [
                'Non ricevi l\'email o l\'SMS: controlla di usare i contatti associati e chiama il 06 977 977 77',
                'Telefono rubato o accesso sospetto: chiama il 06 977 977 77 per sospendere le credenziali (il servizio per la sospensione è attivo 24 ore al giorno)',
                'Accesso SPID sospeso per canone non pagato: paga su posteid.poste.it o in ufficio postale',
                'Messaggio sospetto a nome di Poste: segnalalo a antiphishing@posteitaliane.it'
            ],
            whoCanHelp: [
                'Poste Italiane: 06 977 977 77, lun-sab 8-20 (sospensione delle credenziali 24 ore al giorno)',
                'Un ufficio postale'
            ],
            checklist: [
                'Cellulare certificato e email a portata di mano',
                'Nuova password impostata dal link ricevuto',
                'Codice PosteID ricreato nell\'app, se serviva',
                'Accesso provato su un servizio con SPID',
                'Scadenza del canone controllata in Area Personale o nell\'app'
            ],
            faqs: [
                { q: 'Come recupero la password di PosteID?', a: 'Se sei maggiorenne, chiama il 06 4526 3893 dal cellulare certificato: la telefonata si chiude da sola e ricevi via email il link per la nuova password. In alternativa usa la pagina di recupero con il codice via SMS.' },
                { q: 'Come recupero il codice PosteID dell\'app?', a: 'Nell\'app scegli "Non ricordo il codice PosteID". In alternativa puoi cancellarlo chiamando il 06 977 977 77 o dalla sezione "Dispositivi e sicurezza" del profilo su poste.it, poi crearne uno nuovo.' },
                { q: 'Si può recuperare il PIN SPID 3?', a: 'No. Puoi sceglierne uno nuovo da Area Personale, voce "Non ricordo il PIN", con l\'ultimo codice di attivazione SPID 3 ricevuto via SMS.' },
                { q: 'Come recupera la password un minorenne?', a: 'Il genitore che ha richiesto l\'identità può reimpostarla dalla sua Area Personale o chiamando il 06 977 977 77. Se il minorenne ha un cellulare certificato diverso da quello del genitore, può chiamare il 06 4526 3893.' },
                { q: 'Quanto costa lo SPID di Poste?', a: 'Dal 01/01/2026, dopo il primo anno il canone è di 6 € l\'anno (IVA inclusa). Non pagano i minorenni, chi ha almeno 75 anni, i residenti all\'estero e chi ha l\'identità a uso professionale. Si paga su posteid.poste.it o in ufficio postale.' },
                { q: 'Che cosa succede se non pago il canone?', a: 'L\'identità resta attiva, ma l\'accesso ai servizi SPID è sospeso finché non paghi. Puoi pagare in qualsiasi momento, entro la validità prevista dal contratto.' }
            ],
            relatedLessons: ['spid-recupero-credenziali', 'spid-cie-anziani'],
            sources: [
                {
                    title: 'PosteID: domande frequenti',
                    organization: 'Poste Italiane',
                    url: 'https://www.poste.it/assistenza/faq-poste-id',
                    type: 'official',
                    usedFor: 'Recupero di nome utente, password, codice PosteID e PIN, canone e sospensione',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'PosteID: pagina di accesso',
                    organization: 'Poste Italiane',
                    url: 'https://posteid.poste.it/',
                    type: 'official',
                    usedFor: 'Recupero delle credenziali, numero di assistenza e orari',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'PosteID abilitato a SPID',
                    organization: 'Poste Italiane',
                    url: 'https://www.poste.it/posteid',
                    type: 'official',
                    usedFor: 'Canone annuale ed esenzioni',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Sicurezza online',
                    organization: 'Poste Italiane',
                    url: 'https://www.poste.it/sicurezza-online',
                    type: 'official',
                    usedFor: 'Truffe, richieste di credenziali e segnalazioni',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'bollettini-pagopa-differenze',
            slug: 'differenza-bollettini-avvisi-pagopa',
            title: 'Bollettini e avvisi PagoPA: differenze',
            category: 'documenti',
            audience: ['cittadini', 'anziani'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Bollettino postale bianco, premarcato o avviso PagoPA? Impara a distinguerli per non sbagliare ufficio o app.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Confronto tra i diversi modelli di pagamento cartacei e digitali.',
            whenToDo: 'Quando hai un foglio in mano e devi decidere come pagarlo.',
            steps: [
                'Cerca il logo PagoPA (due frecce che si incontrano): se c\'è, usa PagoPA',
                'Cerca il Codice Avviso, di 18 cifre: è tipico di PagoPA',
                'Se trovi un numero di conto corrente postale (es. 12345678) è un bollettino classico',
                'I bollettini bianchi vanno compilati a mano, quelli premarcati hanno già i tuoi dati'
            ],
            checklist: [
                'Logo identificato',
                'Codice Avviso o conto corrente individuato',
                'Metodo di pagamento scelto (App vs Tabaccaio)',
                'Quietanza ottenuta'
            ],
            sources: [
                {
                    title: 'Guida ai pagamenti',
                    organization: 'pagoPA S.p.A.',
                    url: 'https://www.pagopa.gov.it/',
                    type: 'official',
                    usedFor: 'Chiarimenti modelli',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'f24-orientamento-base',
            slug: 'modello-f24-spiegazione-base',
            title: 'F24: orientamento base',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 15,
            summary: 'Il modello F24 serve per pagare quasi tutte le tasse (IMU, Tari, Irpef). Ecco come si legge e come si paga online.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Agenzia delle Entrate',
            synthesis: 'Modello unificato per il pagamento di imposte, tasse e contributi.',
            whenToDo: 'Per scadenze fiscali comunicate dal commercialista, dal Comune o dall\'Agenzia delle Entrate.',
            steps: [
                'Controlla la "Sezione" (es. IMU e altri tributi locali)',
                'Verifica il "Codice Tributo" (es. 3912 per l\'abitazione principale IMU)',
                'Inserisci l\'anno di riferimento',
                'Paga tramite l\'home banking della tua banca o il sito dell\'Agenzia delle Entrate'
            ],
            doNow: [
                'Verifica se la tua banca ha la sezione "Pagamento F24"',
                'Controlla i codici tributo sull\'avviso ricevuto'
            ],
            checklist: [
                'Codice fiscale corretto',
                'Codice tributo verificato',
                'Anno di riferimento corretto',
                'Importo inserito correttamente',
                'Ricevuta telematica salvata'
            ],
            officialLinks: ['https://www.agenziaentrate.gov.it/portale/schede/pagamenti/f24'],
            sources: [
                {
                    title: 'F24 - Istruzioni',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/',
                    type: 'official',
                    usedFor: 'Guida tributaria',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'iban-verifica-bonifici',
            slug: 'verifica-iban-sicurezza-bonifici',
            title: 'IBAN: verifica e bonifici sicuri',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Come leggere un IBAN e come essere sicuri di non inviare soldi al destinatario sbagliato.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Struttura dell\'International Bank Account Number e controlli di sicurezza pre-invio.',
            whenToDo: 'Prima di confermare un bonifico, specialmente se è la prima volta verso quel destinatario.',
            steps: [
                'Verifica che l’IBAN inizi con «IT» per l’Italia',
                'Inserisci correttamente il nome del destinatario (beneficiario)',
                'Leggi l’avviso della banca prima di confermare: ti dice se nome e IBAN corrispondono',
                'Controlla bene la causale: è fondamentale per rintracciare il pagamento',
            ],
            dontDo: [
                'Non fidarti di IBAN inviati via SMS o mail senza una conferma vocale (rischio truffa Man-in-the-mail)',
                'Non fare bonifici istantanei a sconosciuti su siti di annunci'
            ],
            checklist: [
                'IBAN completo (27 caratteri per IT)',
                'Beneficiario verificato',
                'Causale inserita',
                'Esecuzione bonifico confermata',
                'Ricevuta PDF scaricata'
            ],
            sources: [
                {
                    title: 'Nuove regole sui bonifici contro le truffe',
                    organization: 'Banca d’Italia',
                    url: 'https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/entrano-in-vigore-nuove-regole-sui-bonifici-per-aiutarci-contro-le-truffe/',
                    type: 'official',
                    usedFor: 'Controllo tra nome e IBAN',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Il bonifico',
                    organization: 'Banca d’Italia',
                    url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/pagamenti/bonifico/index.html',
                    type: 'official',
                    usedFor: 'IBAN sbagliato e valore della ricevuta',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'D.Lgs. 11/2010, art. 24',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2010-01-27;11~art24',
                    type: 'official',
                    usedFor: 'Obblighi della banca se l’IBAN è sbagliato',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'La banca mi avvisa che nome e IBAN non corrispondono: che cosa faccio?',
                    a: 'Fermati e chiedi conferma al destinatario, usando un contatto che avevi già. Dal 9 ottobre 2025 questo controllo è obbligatorio per i bonifici ordinari e istantanei: se la banca non lo fa e i soldi vanno alla persona sbagliata, deve rimborsarti.',
                },
                {
                    q: 'Ho sbagliato IBAN: riavrò i soldi?',
                    a: 'Se l’IBAN non esiste, il bonifico non parte. Se è di un’altra persona avvisa subito la banca: non è responsabile dell’errore, ma deve provare a recuperare i soldi. Se non ci riesce, chiedile per iscritto le informazioni che ti servono per farteli restituire.',
                },
                {
                    q: 'Mi hanno mandato la ricevuta del bonifico: posso spedire l’oggetto?',
                    a: 'Aspetta di vedere i soldi sul conto. La ricevuta con il numero CRO non prova che siano arrivati: il bonifico può essere ancora revocato.',
                },
            ]
        },
        {
            id: 'deleghe-semplici-guida',
            slug: 'come-scrivere-delega-semplice',
            title: 'Deleghe semplici: come scriverle',
            category: 'documenti',
            audience: ['cittadini', 'anziani'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Non puoi andare a ritirare un pacco o un documento? Impara a scrivere una delega valida in 2 minuti.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Atto con cui una persona autorizza un\'altra a compiere azioni per proprio conto.',
            whenToDo: 'Per ritiro posta, documenti in Comune, o pratiche semplici.',
            steps: [
                'Scrivi i tuoi dati (delegante): Nome, Cognome, Luogo e data di nascita, Codice Fiscale',
                'Scrivi i dati di chi ritira (delegato): Nome, Cognome, Luogo e data di nascita',
                'Specifica l\'oggetto: "Delega a ritirare la raccomandata n. X"',
                'Firma in modo leggibile',
                'Allega sempre una fotocopia del tuo documento d\'identità (fronte/retro)'
            ],
            doNow: [
                'Prepara una fotocopia della tua carta d\'identità',
                'Firma la delega'
            ],
            checklist: [
                'Dati delegante inseriti',
                'Dati delegato inseriti',
                'Oggetto specifico indicato',
                'Firma autografa presente',
                'Copia documento delegante allegata'
            ],
            sources: [
                {
                    title: 'Modulistica deleghe',
                    organization: 'Comuni d\'Italia',
                    url: 'https://www.anagrafenazionale.interno.it/',
                    type: 'official',
                    usedFor: 'Prassi amministrativa',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'autocertificazioni-guida',
            slug: 'come-fare-autocertificazione-valida',
            title: 'Autocertificazioni: cosa sono e come usarle',
            category: 'documenti',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Risparmia tempo e soldi: per molti documenti non serve andare in ufficio, basta una tua dichiarazione firmata.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            mainEntity: 'Ministro per la Pubblica Amministrazione',
            synthesis: 'Dichiarazione sostitutiva di certificazione prevista dal DPR 445/2000.',
            whenToDo: 'Per dichiarare residenza, stato di famiglia, titolo di studio o nascita a uffici pubblici, gestori di servizi pubblici e privati come le banche.',
            steps: [
                'Scarica un modulo di autocertificazione (es. dal sito ANPR o dal sito del tuo Comune)',
                'Compila i campi con i tuoi dati reali',
                'Firma il documento (non serve la marca da bollo)',
                'Ricorda: gli uffici pubblici devono accettarla al posto dei certificati e, dal 2020, anche i privati'
            ],
            doNow: [
                'Scarica il certificato/autocertificazione dall\'ANPR con SPID',
                'Verifica che il certificato richiesto si possa sostituire'
            ],
            dontDo: [
                'Non dichiarare il falso: è un reato penale',
                'Non usarla al posto dei certificati medici: non vale'
            ],
            checklist: [
                'Modulo corretto scelto',
                'Dati anagrafici completi',
                'Firma autografa apposta',
                'Documento d\'identità pronto da esibire/allegare',
                'Se la consegni a un privato, consenso al controllo dei dati firmato'
            ],
            officialLinks: ['https://www.anagrafenazionale.interno.it/area-cittadino/certificati/'],
            sources: [
                {
                    title: 'Compilare un’autocertificazione',
                    organization: 'Comune di Torino',
                    url: 'https://www.comune.torino.it/servizi/compilare-unautocertificazione',
                    type: 'official',
                    usedFor: 'Obbligo di accettarla anche per i privati',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'DPR 445/2000, art. 49',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:2000-12-28;445~art49',
                    type: 'official',
                    usedFor: 'Certificati che non si possono sostituire',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'DPR 445/2000, art. 71',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:2000-12-28;445~art71',
                    type: 'official',
                    usedFor: 'Controlli ed errori da correggere',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'DPR 445/2000, art. 3',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:2000-12-28;445~art3',
                    type: 'official',
                    usedFor: 'Uso da parte dei cittadini extra-UE',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'La banca può rifiutare la mia autocertificazione?',
                    a: 'No, se riguarda dati che la legge permette di dichiarare, come residenza, stato di famiglia o titolo di studio. Dal 2020 devono accettarla anche i privati. Può però chiederti il consenso per far controllare i dati all’ufficio che li conserva.',
                },
                {
                    q: 'Che cosa non si può autocertificare?',
                    a: 'I certificati medici, sanitari e veterinari, quelli di origine e di conformità CE, i marchi e i brevetti: qui serve il documento vero, salvo regole particolari di settore.',
                },
                {
                    q: 'Ho sbagliato l’autocertificazione in buona fede: che cosa succede?',
                    a: 'Se l’ufficio si accorge di un errore o di una dimenticanza ti avvisa, e devi correggere o completare la dichiarazione. Se non lo fai, la pratica si ferma.',
                },
                {
                    q: 'Sono un cittadino extra-UE: posso fare l’autocertificazione?',
                    a: 'Sì, se il tuo soggiorno in Italia è regolare, ma solo per i dati che un ufficio pubblico italiano può confermare. Per il resto di solito serve il certificato del tuo Paese, con la traduzione autenticata dal consolato italiano.',
                },
            ]
        }
    ]
};