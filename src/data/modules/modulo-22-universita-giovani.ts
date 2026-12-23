import { Module } from '@/types';

export const modulo_22_universita_giovani: Module = {
    id: 'modulo-22-universita-giovani',
    title: 'Modulo 22: Università e Giovani',
    description: 'Orientamento per studenti universitari e giovani in cerca della prima occupazione: agevolazioni, borse e carriera.',
    category: 'universita',
    difficulty: 'base',
    icon: 'GraduationCap',
    themeColor: 'accent-indigo',
    lessons: [
        {
            id: 'isee-universitario',
            slug: 'isee-universitario-guida-pratica',
            title: 'ISEE universitario',
            mainEntity: 'INPS',
            category: 'universita',
            audience: ['studenti'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'L\'indicatore economico necessario per ridurre le tasse universitarie e accedere ai servizi.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'L\'ISEE Università è una variante del modello ISEE standard specifica per le prestazioni del diritto allo studio. Serve a determinare la fascia di contribuzione (tasse) e l\'accesso a borse di studio e collaborazioni studentesche (150 ore).',
            prerequisites: ['DSU (Dichiarazione Sostitutiva Unica) compilata', 'Codice fiscale dei componenti del nucleo familiare'],
            whenToDo: 'Solitamente tra gennaio e ottobre di ogni anno, per l\'iscrizione all\'anno accademico successivo.',
            doNow: [
                'Raccogli i documenti del nucleo familiare (redditi e patrimoni di due anni prima).',
                'Accedi al sito INPS e usa il servizio "ISEE Precompilato" per velocizzare i tempi.',
                'Assicurati di barrare la casella relativa alle "prestazioni agevolate per il diritto allo studio universitario".',
                'Indica per quale studente si richiede l\'ISEE (codice fiscale dello studente).',
                'Una volta ottenuta l\'attestazione, verifica che l\'università la acquisisca automaticamente (solitamente tramite consenso nel portale studenti).'
            ],
            steps: [
                'Raccogli i documenti del nucleo familiare (redditi e patrimoni di due anni prima).',
                'Accedi al sito INPS e usa il servizio "ISEE Precompilato" per velocizzare i tempi.',
                'Assicurati di barrare la casella relativa alle "prestazioni agevolate per il diritto allo studio universitario".',
                'Indica per quale studente si richiede l\'ISEE (codice fiscale dello studente).',
                'Una volta ottenuta l\'attestazione, controlla che indichi che si applica alle prestazioni universitarie e verifica che l\'università la acquisisca automaticamente (solitamente tramite consenso nel portale studenti).'
            ],
            dontDo: [
                'Non aspettare l’ultimo giorno prima della scadenza delle tasse: l’ISEE arriva di solito entro 10 giorni lavorativi.',
                'Non sbagliare la composizione del nucleo familiare: anche se abiti altrove, di regola conti ancora con i tuoi genitori.',
                'Non presentare l\'ISEE ordinario se l\'università richiede specificamente quello "per prestazioni universitarie".'
            ],
            commonErrors: [
                'Dimenticare di inserire i saldi e le giacenze medie di tutti i conti correnti e carte prepagate.',
                'Sbagliare l\'indicazione dello studente universitario nel quadro C della DSU.',
                'Non aggiornare l\'ISEE se ci sono stati cambiamenti rilevanti nel reddito (possibilità di ISEE Corrente).'
            ],
            askHelpWhen: [
                'Se i genitori sono separati o divorziati (regole specifiche per il nucleo).',
                'Se sei uno studente straniero con famiglia all\'estero (serve l\'ISEE Parificato).'
            ],
            whoCanHelp: [
                'CAF (servizio gratuito per l\'ISEE)',
                'Segreteria studenti dell\'Università',
                'Ufficio Diritto allo Studio'
            ],
            whereToDo: 'Online sul sito INPS o presso un CAF.',
            timeToComplete: '1 ora per raccogliere i dati, 15 minuti per l\'invio online.',
            practicalDisclaimer: 'L’ISEE scade il 31 dicembre. Le scadenze per le tasse cambiano da ateneo ad ateneo: controlla il bando.',
            sources: [
                {
                    title: 'ISEE: come si ottiene e in quanto tempo',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.Portale-unico-ISEE.html',
                    type: 'official',
                    usedFor: 'Domanda online e tempi',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'ISEE per l’università (decreto 159/2013, articolo 8)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.del.consiglio.dei.ministri:2013-12-05;159~art8',
                    type: 'official',
                    usedFor: 'Studente indipendente e genitori non conviventi',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Domande frequenti sul diritto allo studio',
                    organization: 'Ministero dell’Università',
                    url: 'https://www.mur.gov.it/it/urp/argomenti-piu-richiesti-faq/faq-diritto-allo-studio',
                    type: 'official',
                    usedFor: 'Soglia di 9.000 euro per lo studente indipendente',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Nota sugli ISEE con omissioni nelle università',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/strumenti-e-servizi/ISEE/Documents/Nota-ISEE-26102020.pdf',
                    type: 'official',
                    usedFor: 'Validità degli ISEE con omissioni',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Vivo da solo: posso fare l’ISEE senza i miei genitori?',
                    a: 'Solo se da almeno due anni hai la residenza fuori casa, in un alloggio che non è della tua famiglia, e guadagni con il tuo lavoro almeno 9.000 euro l’anno. Servono tutte e due le cose: altrimenti nell’ISEE entrano anche i tuoi genitori.',
                },
                {
                    q: 'I miei genitori sono separati: chi entra nell’ISEE?',
                    a: 'Se sono separati legalmente o divorziati e vivono in case diverse, solo quello con cui stai. Se non sono mai stati sposati e non vivono insieme, di regola contano tutti e due; cambia, per esempio, se un giudice ha stabilito l’assegno di mantenimento.',
                },
                {
                    q: 'L’università può rifiutare un ISEE con omissioni o difformità?',
                    a: 'Per il Ministero del Lavoro no: una nota del 2020 dice che è valido e che l’ateneo può solo chiederti i documenti. Alcuni atenei però accettano soltanto ISEE senza omissioni: leggi il bando e, se serve, presenta subito una nuova DSU.',
                },
                {
                    q: 'Il reddito di casa è sceso: posso usare l’ISEE corrente per le tasse?',
                    a: 'Sì, se rientri nei casi previsti, per esempio un lavoro perso o un reddito sceso di oltre il 25%. Di solito devi mandarlo tu all’università, nei modi e nei tempi del bando.',
                },
            ],
            checklist: [
                'Giacenze medie conti raccolte',
                'Redditi nucleo familiare inseriti',
                'Casella "Diritto allo studio" barrata',
                'Codice fiscale studente inserito',
                'Autorizzazione università verificata'
            ],
            relatedGlossaryTerms: ['DSU', 'ISEE Corrente', 'Nucleo familiare']
        },
        {
            id: 'borse-studio-regionali',
            slug: 'borse-di-studio-regionali-universita',
            title: 'Borse di studio regionali',
            mainEntity: 'Enti regionali per il diritto allo studio',
            category: 'universita',
            audience: ['studenti'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come ottenere contributi economici, posti letto e pasti gratuiti tramite gli enti regionali.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            synthesis: 'Ogni Regione ha un ente (es. EDiSU, ER.GO, DiSCo) che gestisce le borse di studio basate sul reddito (ISEE) e sul merito (CFU). I benefici includono una somma in denaro, l\'esenzione dalle tasse e l\'accesso agevolato a mense e residenze.',
            prerequisites: ['Iscrizione a un\'università italiana', 'ISEE universitario sotto la soglia prevista (solitamente 24-26k)'],
            whenToDo: 'Tra luglio e settembre (le date variano per Regione e tipo di studente: matricola o anni successivi).',
            doNow: [
                'Individua l\'ente regionale per il diritto allo studio della tua università.',
                'Leggi attentamente il "Bando Unico" dell\'anno accademico in corso.',
                'Compila la domanda online sul sito dell\'ente regionale.',
                'Allega l\'ISEE universitario (o autorizza l\'ente a prelevarlo dalla banca dati INPS).',
                'Controlla periodicamente le graduatorie provvisorie e definitive.'
            ],
            steps: [
                'Individua l\'ente regionale per il diritto allo studio della tua università.',
                'Leggi attentamente il "Bando Unico" dell\'anno accademico in corso.',
                'Compila la domanda online sul sito dell\'ente regionale.',
                'Allega l\'ISEE universitario (o autorizza l\'ente a prelevarlo dalla banca dati INPS).',
                'Controlla periodicamente le graduatorie provvisorie e definitive.'
            ],
            dontDo: [
                'Non dimenticare di caricare il numero di matricola appena ottenuto.',
                'Non perdere le scadenze: anche un solo giorno di ritardo comporta l\'esclusione.',
                'Non dare informazioni false: i controlli sono rigorosi e comportano la restituzione totale del beneficio con sanzioni.'
            ],
            commonErrors: [
                'Dimenticare di confermare la domanda online (spesso serve un ultimo click dopo il caricamento).',
                'Non raggiungere il numero minimo di CFU entro la scadenza estiva per mantenere la borsa.',
                'Sbagliare lo status di studente (in sede, pendolare, fuori sede).'
            ],
            askHelpWhen: [
                'Se hai problemi con il calcolo dei CFU necessari.',
                'Se risulti "idoneo non beneficiario" (significa che hai i requisiti ma mancano i fondi).'
            ],
            whoCanHelp: [
                'Ufficio Relazioni con il Pubblico dell\'ente regionale',
                'Rappresentanti degli studenti',
                'Associazioni universitarie'
            ],
            whereToDo: 'Portale web dell\'ente regionale per il diritto allo studio.',
            timeToComplete: '45 minuti.',
            practicalDisclaimer: 'Se abbandoni gli studi o non ottieni i crediti minimi entro l\'anno, dovrai restituire i soldi della borsa.',
            sources: [
                {
                    title: 'Diritto allo studio universitario',
                    organization: 'Ministero dell\'Università e della Ricerca',
                    url: 'https://www.mur.gov.it/it/aree-tematiche/universita',
                    type: 'official',
                    usedFor: 'Quadro normativo nazionale.',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Sito ufficiale ente regionale (es. EDISU)',
                    organization: 'Enti Regionali DSU',
                    url: 'https://www.istruzione.it/',
                    type: 'institutional',
                    usedFor: 'Dettaglio bandi e scadenze.',
                    lastCheckedAt: '2026-05-14'
                }
            ],
            checklist: [
                'Bando regionale letto',
                'ISEE universitario ottenuto',
                'Domanda online inviata',
                'CFU necessari verificati',
                'Graduatorie controllate'
            ],
            relatedGlossaryTerms: ['CFU (Credito Formativo Universitario)', 'Idoneo non beneficiario', 'Fuori sede']
        },
        {
            id: 'alloggi-studenti-cerca',
            slug: 'alloggi-studenti-cerca-casa',
            title: 'Alloggi studenti',
            mainEntity: 'Enti regionali per il diritto allo studio',
            category: 'universita',
            audience: ['studenti'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Consigli per trovare una stanza, conoscere i tipi di contratto e ottenere agevolazioni fiscali.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-14',
            synthesis: 'Trovare casa nelle città universitarie è una sfida. Esistono tre vie principali: le residenze universitarie (tramite bando), i collegi di merito e il mercato privato. È essenziale pretendere un contratto regolare per sicurezza e per detrazioni fiscali.',
            prerequisites: ['Budget mensile definito', 'Certificato di iscrizione all\'università'],
            whenToDo: 'Almeno 2-3 mesi prima dell\'inizio delle lezioni (maggio-luglio è il periodo migliore).',
            doNow: [
                'Consulta i bandi regionali per i posti letto nelle residenze universitarie.',
                'Cerca sui portali specializzati o nei gruppi social dell\'università, ma diffida da chi chiede soldi senza visita.',
                'Verifica la vicinanza ai mezzi pubblici o alla sede universitaria.',
                'Leggi bene il contratto: per gli studenti esiste il "Contratto Transitorio per Studenti Universitari" a canone concordato.',
                'Registra il contratto all\'Agenzia delle Entrate (spetta al proprietario ma verifica che lo faccia).'
            ],
            steps: [
                'Consulta i bandi regionali per i posti letto nelle residenze universitarie.',
                'Cerca sui portali specializzati o nei gruppi social dell\'università, ma diffida da chi chiede soldi senza visita.',
                'Verifica la vicinanza ai mezzi pubblici o alla sede universitaria.',
                'Leggi bene il contratto: per gli studenti esiste il "Contratto Transitorio per Studenti Universitari" a canone concordato.',
                'Registra il contratto all\'Agenzia delle Entrate (spetta al proprietario ma verifica che lo faccia).'
            ],
            dontDo: [
                'Non pagare mai caparre o "anticipi per bloccare la stanza" senza aver visto la casa e il proprietario di persona.',
                'Non accettare affitti "in nero": perdi il diritto a detrazioni e sei senza tutele legali.',
                'Non sottovalutare le spese condominiali e le utenze (chiedi se sono incluse nel prezzo).'
            ],
            commonErrors: [
                'Firmare un contratto senza clausola di recesso anticipato per lo studente.',
                'Dimenticare di fare il verbale di consegna con le foto della stanza per evitare che ti trattengano la cauzione alla fine.',
                'Non controllare lo stato degli elettrodomestici e degli infissi durante la visita.'
            ],
            askHelpWhen: [
                'Se il proprietario non ti restituisce la cauzione senza motivo.',
                'Se scopri che la casa ha problemi strutturali o di muffa nascosti.'
            ],
            whoCanHelp: [
                'Ufficio Alloggi dell\'Università',
                'Sindacati inquilini (SUNIA, ecc.)',
                'Agenzia delle Entrate (per verifica registrazione)'
            ],
            whereToDo: 'Siti di annunci, bacheche universitarie e uffici DSU.',
            timeToComplete: 'Diverse settimane di ricerca.',
            practicalDisclaimer: 'Le spese per l\'affitto dei "fuori sede" sono detraibili dalle tasse dei genitori se il comune è ad almeno 100km di distanza.',
            sources: [
                {
                    title: 'Detrazioni affitto studenti fuori sede',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/5629825/Detrazioni+per+canoni+di+locazione_tabella_aggiornata.pdf/f76fe2b8-ecab-9d12-1986-752885a8b95a',
                    type: 'official',
                    usedFor: 'Vantaggi fiscali per le famiglie.',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Residenze Universitarie',
                    organization: 'Ministero dell\'Università',
                    url: 'https://www.mur.gov.it/',
                    type: 'official',
                    usedFor: 'Mappatura alloggi pubblici.',
                    lastCheckedAt: '2026-05-14'
                }
            ],
            checklist: [
                'Budget stabilito',
                'Bando residenze controllato',
                'Visita alla stanza effettuata',
                'Contratto letto e firmato',
                'Verbale di consegna fatto'
            ],
            relatedGlossaryTerms: ['Canone concordato', 'Cedolare secca', 'Deposito cauzionale']
        },
        {
            id: 'cv-primo-lavoro-giovani',
            slug: 'cv-primo-lavoro-guida-giovani',
            title: 'CV primo lavoro',
            mainEntity: 'Ministero del Lavoro',
            category: 'universita',
            audience: ['studenti'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Come valorizzare le tue competenze anche se non hai ancora esperienza lavorativa specifica.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Il primo CV deve puntare sulla formazione, sulle "soft skills" e sulle esperienze extra-curriculari (volontariato, sport, piccoli lavori). Deve essere pulito, chiaro e personalizzato per l\'azienda a cui lo invii.',
            prerequisites: ['Un indirizzo email professionale (es. nome.cognome@mail.com)'],
            whenToDo: 'Già durante l\'ultimo anno di studi o subito dopo la laurea/diploma.',
            doNow: [
                'Scegli un formato leggibile (Europass o un template moderno su Canva).',
                'Inserisci i tuoi dati di contatto in alto in modo visibile.',
                'Scrivi un breve "Profilo" di 3 righe che riassuma chi sei e cosa cerchi.',
                'Dettaglia il tuo percorso di studi, evidenziando tesi o progetti rilevanti.',
                'Inserisci competenze digitali, lingue (con certificazioni) e hobby significativi.'
            ],
            steps: [
                'Scegli un formato leggibile (Europass o un template moderno su Canva).',
                'Inserisci i tuoi dati di contatto in alto in modo visibile.',
                'Scrivi un breve "Profilo" di 3 righe che riassuma chi sei e cosa cerchi.',
                'Dettaglia il tuo percorso di studi, evidenziando tesi o progetti rilevanti.',
                'Inserisci competenze digitali, lingue (con certificazioni) e hobby significativi.'
            ],
            dontDo: [
                'Non mentire: le bugie vengono smascherate facilmente al colloquio.',
                'Non inviare lo stesso CV identico a 100 aziende diverse: personalizzalo sempre.',
                'Non superare le 1-2 pagine: i selezionatori hanno poco tempo.'
            ],
            commonErrors: [
                'Errori di ortografia o grammatica (fai sempre rileggere a qualcuno).',
                'Inserire una foto poco professionale (es. ritaglio da una festa).',
                'Dimenticare l\'autorizzazione al trattamento dei dati personali (GDPR).'
            ],
            askHelpWhen: [
                'Se non ricevi risposte dopo molti invii (forse il CV va riscritto).',
                'Se hai dubbi su come descrivere un\'esperienza particolare.'
            ],
            whoCanHelp: [
                'Career Service dell\'Università',
                'Centri per l\'Impiego (servizio orientamento)',
                'Informagiovani del Comune'
            ],
            whereToDo: 'Al computer.',
            timeToComplete: '2-3 ore per la prima versione ben fatta.',
            practicalDisclaimer: 'Accompagna sempre il CV con una breve Lettera di Presentazione nel corpo della mail.',
            sources: [
                {
                    title: 'Europass: Crea il tuo CV',
                    organization: 'Unione Europea',
                    url: 'https://europa.eu/europass/it/create-europass-cv',
                    type: 'institutional',
                    usedFor: 'Strumento ufficiale di creazione CV.',
                    lastCheckedAt: '2026-05-14'
                },
                {
                    title: 'Orientamento al lavoro',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/',
                    type: 'official',
                    usedFor: 'Consigli per la ricerca attiva di lavoro.',
                    lastCheckedAt: '2026-05-14'
                }
            ],
            checklist: [
                'Email professionale usata',
                'Formazione descritta bene',
                'Soft skills inserite',
                'Controllo ortografico fatto',
                'Clausola GDPR inserita'
            ],
            relatedGlossaryTerms: ['Soft Skills', 'Hard Skills', 'Europass']
        },
        {
            id: 'tasse-universitarie-guida',
            slug: 'tasse-universitarie-scadenze-e-rate',
            title: 'Tasse universitarie',
            mainEntity: 'Università',
            category: 'universita',
            audience: ['studenti'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come funzionano le rate, la "no tax area" e i rimborsi per merito.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Le tasse universitarie sono divise in tre parti: l\'imposta di bollo, la tassa regionale per il diritto allo studio e il contributo onnicomprensivo annuale dell\'ateneo (calcolato in base all\'ISEE).',
            prerequisites: ['ISEE universitario in corso di validità'],
            whenToDo: 'Solitamente tre scadenze: ottobre (iscrizione), gennaio (seconda rata) e maggio (terza rata).',
            doNow: [
                'Verifica se rientri nella "No Tax Area" (ISEE sotto i 22.000€, variabile per ateneo).',
                'Controlla sul portale studenti l\'avviso di pagamento PagoPA per la prima rata.',
                'Autorizza l\'università ad acquisire l\'ISEE dalla banca dati INPS.',
                'Paga le rate entro le scadenze per evitare le morose (multe per ritardo).',
                'Verifica se hai diritto a rimborsi per merito (es. media alta o laurea in corso).'
            ],
            steps: [
                'Verifica se rientri nella "No Tax Area" (ISEE sotto i 22.000€, variabile per ateneo).',
                'Controlla sul portale studenti l\'avviso di pagamento PagoPA per la prima rata.',
                'Autorizza l\'università ad acquisire l\'ISEE dalla banca dati INPS.',
                'Paga le rate entro le scadenze per evitare le morose (multe per ritardo).',
                'Verifica se hai diritto a rimborsi per merito (es. media alta o laurea in corso).'
            ],
            dontDo: [
                'Non dimenticare di pagare la tassa regionale: senza quella non puoi dare esami, anche se hai pagato il resto.',
                'Non aspettare l\'ultimo giorno: il sistema PagoPA può metterci 24h a comunicare il pagamento all\'ateneo.'
            ],
            commonErrors: [
                'Dimenticare di inserire l\'ISEE, pagando così la fascia massima (anche oltre 3000€).',
                'Pensare che la borsa di studio paghi tutto automaticamente (spesso serve comunque pagare il bollo da 16€).'
            ],
            askHelpWhen: [
                'Se il calcolo delle tasse sul portale ti sembra errato rispetto al tuo ISEE.',
                'Se hai difficoltà economiche improvvise (chiedi rateizzazioni extra o bonus disagio).'
            ],
            whoCanHelp: [
                'Ufficio Tasse dell\'Università',
                'Segreteria Studenti',
                'CAF (per errori ISEE)'
            ],
            whereToDo: 'Portale studenti dell\'università.',
            timeToComplete: '5 minuti per il pagamento.',
            practicalDisclaimer: 'Molte università rimborsano la tassa regionale agli studenti che vincono la borsa di studio.',
            sources: [
                {
                    title: 'Contribuzione studentesca',
                    organization: 'Ministero dell\'Università',
                    url: 'https://www.mur.gov.it/',
                    type: 'official',
                    usedFor: 'Quadro normativo No Tax Area.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'ISEE universitario acquisito',
                'Fascia di reddito corretta',
                'Prima rata/bollo pagato',
                'Scadenze successive in calendario',
                'Tassa regionale verificata'
            ],
            relatedGlossaryTerms: ['No Tax Area', 'Mora', 'Contributo onnicomprensivo']
        },
        {
            id: 'rinuncia-sospensione-studi',
            slug: 'rinuncia-o-sospensione-studi-universitari',
            title: 'Rinuncia/sospensione studi',
            mainEntity: 'Università',
            category: 'universita',
            audience: ['studenti'],
            level: 'intermedia',
            estimatedMinutes: 7,
            summary: 'Cosa fare se decidi di interrompere il percorso universitario temporaneamente o per sempre.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'La rinuncia agli studi è un atto irrevocabile che chiude la carriera scolastica. La sospensione (o interruzione) permette invece di "congelare" gli studi per motivi di salute, maternità o lavoro, evitando di pagare le tasse per quel periodo.',
            prerequisites: ['Regolarità con i pagamenti degli anni precedenti'],
            whenToDo: 'Quando non si è più in grado di seguire o si vuole cambiare totalmente facoltà.',
            doNow: [
                'Valuta se ti conviene la "Sospensione" (temporanea) o la "Rinuncia" (definitiva).',
                'Scarica il modulo di rinuncia dal sito dell\'ateneo.',
                'Paga l\'imposta di bollo richiesta per la chiusura della pratica.',
                'Riconsegna il libretto universitario (se ancora cartaceo).',
                'Se vuoi ricominciare altrove, richiedi il "Trasferimento" invece della rinuncia (per non perdere gli esami dati).'
            ],
            steps: [
                'Valuta se ti conviene la "Sospensione" (temporanea) o la "Rinuncia" (definitiva).',
                'Scarica il modulo di rinuncia dal sito dell\'ateneo.',
                'Paga l\'imposta di bollo richiesta per la chiusura della pratica.',
                'Riconsegna il libretto universitario (se ancora cartaceo).',
                'Se vuoi ricominciare altrove, richiedi il "Trasferimento" invece della rinuncia (per non perdere gli esami dati).'
            ],
            dontDo: [
                'Non smettere semplicemente di pagare le tasse: rimarresti "in sospeso" e accumuleresti debiti e more per anni.',
                'Non fare la rinuncia se hai intenzione di riprendere lo stesso corso tra un anno: usa la sospensione.'
            ],
            commonErrors: [
                'Pensare che la rinuncia cancelli i debiti pregressi (vanno pagati comunque).',
                'Perdere i diritti sulla borsa di studio (la rinuncia comporta spesso la restituzione della borsa dell\'anno in corso).'
            ],
            askHelpWhen: [
                'Se vuoi sapere quanti esami ti verrebbero riconosciuti in un nuovo corso.',
                'Se la sospensione è dovuta a gravi motivi di salute (hai diritto a tutele speciali).'
            ],
            whoCanHelp: [
                'Segreteria Studenti',
                'Ufficio Orientamento (per riorientamento)',
                'Rappresentanti degli studenti'
            ],
            whereToDo: 'Segreteria studenti o sportello online.',
            timeToComplete: '30 minuti per la pratica, tempi amministrativi per la chiusura.',
            practicalDisclaimer: 'La rinuncia agli studi non impedisce una futura nuova immatricolazione, anche allo stesso corso.',
            sources: [
                {
                    title: 'Guida amministrativa studenti',
                    organization: 'Università degli Studi',
                    url: 'https://www.istruzione.it/',
                    type: 'institutional',
                    usedFor: 'Esempi di procedure di rinuncia.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Modulo scaricato',
                'Debiti pregressi saldati',
                'Bollo pagato',
                'Richiesta certificato esami dati (prima della rinuncia)',
                'Libretto riconsegnato'
            ],
            relatedGlossaryTerms: ['Rinuncia irrevocabile', 'Carriera alias', 'Ricongiunzione di carriera']
        },
        {
            id: 'stage-tirocini-guida',
            slug: 'stage-e-tirocini-come-funzionano',
            title: 'Stage/tirocini',
            mainEntity: 'Ministero del Lavoro',
            category: 'lavoro',
            audience: ['studenti', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Diritti, doveri e differenze tra stage curriculare (per l\'università) ed extracurriculare (per il lavoro).',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Lo stage non è un contratto di lavoro ma un percorso formativo. Il tirocinio curriculare è parte del piano di studi e spesso non è retribuito. Quello extracurriculare è per neolaureati/disoccupati e prevede obbligatoriamente un rimborso spese minimo.',
            prerequisites: ['Convenzione tra ente promotore (es. Università) e azienda ospitante'],
            whenToDo: 'Durante gli studi per acquisire CFU o dopo la laurea per entrare nel mondo del lavoro.',
            doNow: [
                'Verifica che ci sia un "Progetto Formativo" firmato da te, dall\'azienda e dal tutor.',
                'Controlla il limite massimo di ore settimanali (solitamente 40).',
                'Assicurati di essere coperto dall\'assicurazione INAIL (a carico dell\'ente promotore).',
                'Richiedi l\'attestazione delle competenze a fine tirocinio.',
                'Se extracurriculare, verifica che il rimborso spese rispetti il minimo regionale (es. 600-800€).'
            ],
            steps: [
                'Verifica che ci sia un "Progetto Formativo" firmato da te, dall\'azienda e dal tutor.',
                'Controlla il limite massimo di ore settimanali (solitamente 40).',
                'Assicurati di essere coperto dall\'assicurazione INAIL (a carico dell\'ente promotore).',
                'Richiedi l\'attestazione delle competenze a fine tirocinio.',
                'Se extracurriculare, verifica che il rimborso spese rispetti il minimo regionale (es. 600-800€).'
            ],
            dontDo: [
                'Non farti sostituire a un lavoratore dipendente: lo stagista deve imparare, non coprire carenze di organico.',
                'Non accettare stage extracurriculari senza alcun rimborso spese: è illegale.'
            ],
            commonErrors: [
                'Non avere un tutor aziendale di riferimento.',
                'Svolgere mansioni pericolose o non previste nel progetto formativo.',
                'Pensare che lo stage dia diritto a ferie pagate o malattia (esistono solo permessi concordati).'
            ],
            askHelpWhen: [
                'Se l\'azienda ti chiede di lavorare da solo o con responsabilità eccessive.',
                'Se il rimborso spese non viene pagato.'
            ],
            whoCanHelp: [
                'Ufficio Stage dell\'Università',
                'Centro per l\'Impiego',
                'Ispettorato Nazionale del Lavoro (per abusi)'
            ],
            whereToDo: 'Aziende, Enti Pubblici o Studi Professionali.',
            timeToComplete: 'Dai 2 ai 6 mesi.',
            practicalDisclaimer: 'Lo stage non dà diritto a contributi pensionistici, ma vale come esperienza nel CV.',
            sources: [
                {
                    title: 'Linee guida tirocini',
                    organization: 'Ministero del Lavoro',
                    url: 'https://www.lavoro.gov.it/',
                    type: 'official',
                    usedFor: 'Normativa nazionale stage.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Progetto formativo firmato',
                'Tutor individuato',
                'Copertura INAIL attiva',
                'Rimborso spese concordato',
                'Registro presenze compilato'
            ],
            relatedGlossaryTerms: ['Ente Promotore', 'Ente Ospitante', 'Indennità di partecipazione']
        },
        {
            id: 'garanzia-giovani-orientamento',
            slug: 'garanzia-giovani-come-iscriversi',
            title: 'Garanzia Giovani: cosa resta oggi e a chi rivolgersi',
            mainEntity: 'Ministero del Lavoro',
            category: 'lavoro',
            audience: ['studenti', 'lavoratori'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Il programma italiano Garanzia Giovani è concluso. L’aiuto europeo per chi ha meno di 30 anni resta e passa dal Centro per l’Impiego.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Il programma italiano «Garanzia Giovani» del periodo 2014-2020 è concluso. Resta la Garanzia per i giovani dell’Unione europea: chi ha meno di 30 anni dovrebbe ricevere un’offerta di lavoro, studio, apprendistato o tirocinio entro quattro mesi dalla fine degli studi o dalla perdita del lavoro. In Italia il primo passo è il Centro per l’Impiego.',
            prerequisites: [
                'Avere meno di 30 anni',
                'Non lavorare e non seguire studi o corsi',
            ],
            whenToDo: 'Appena finisci gli studi o perdi il lavoro.',
            doNow: [
                'Fai la DID, la dichiarazione con cui dici di essere subito disponibile a lavorare: online sul portale delle politiche attive del Ministero del Lavoro o al Centro per l’Impiego.',
                'Prendi appuntamento con il Centro per l’Impiego della tua zona.',
                'Al colloquio racconta studi, esperienze e che lavoro cerchi. Poi firma il patto di servizio.',
                'Chiedi quali corsi, tirocini e apprendistati ci sono ora nella tua Regione per chi ha meno di 30 anni.',
                'Se vuoi, cerca anche all’estero con EURES, il servizio europeo per il lavoro.',
            ],
            steps: [
                'Fai la DID, la dichiarazione con cui dici di essere subito disponibile a lavorare: online sul portale delle politiche attive del Ministero del Lavoro o al Centro per l’Impiego.',
                'Prendi appuntamento con il Centro per l’Impiego della tua zona.',
                'Al colloquio racconta studi, esperienze e che lavoro cerchi. Poi firma il patto di servizio.',
                'Chiedi quali corsi, tirocini e apprendistati ci sono ora nella tua Regione per chi ha meno di 30 anni.',
                'Se vuoi, cerca anche all’estero con EURES, il servizio europeo per il lavoro.',
            ],
            dontDo: [
                'Non pagare chi promette di iscriverti a Garanzia Giovani: il Centro per l’Impiego è gratuito.',
                'Non saltare gli appuntamenti: se ricevi la NASpI puoi perdere una parte dei soldi.',
            ],
            commonErrors: [
                'Cercare le iscrizioni al vecchio programma, che è concluso.',
                'Pensare che sia un assegno: è un aiuto per trovare lavoro o formazione.',
            ],
            askHelpWhen: [
                'Se dopo quattro mesi non hai ricevuto nessuna proposta.',
                'Se non riesci a fare la DID online.',
            ],
            whoCanHelp: [
                'Centro per l\'Impiego (CPI)',
                'Agenzie per il lavoro accreditate',
                'Informagiovani'
            ],
            whereToDo: 'Al Centro per l’Impiego; la DID si può fare anche online.',
            timeToComplete: 'La proposta dovrebbe arrivare entro quattro mesi.',
            practicalDisclaimer: 'Corsi, tirocini e requisiti cambiano da Regione a Regione.',
            sources: [
                {
                    title: 'Garanzia Giovani: il programma 2014-2020 e la relazione finale',
                    organization: 'Ministero del Lavoro e delle Politiche Sociali',
                    url: 'https://lavoro.gov.it/temi-e-priorita/europa-e-fondi-europei/focus-on/pon-iniziativa-occupazione-giovani-garanzia-giovani/pagine/default',
                    type: 'official',
                    usedFor: 'Stato del programma italiano',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Garanzia per i giovani: come ricevere aiuto',
                    organization: 'EURES, Unione europea',
                    url: 'https://eures.europa.eu/get-career-support-when-you-need-it-most-2026-05-28_it',
                    type: 'official',
                    usedFor: 'Età, tempi e dove iscriversi',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Stato di disoccupazione e DID (decreto legislativo 150/2015, articolo 19)',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-09-14;150~art19',
                    type: 'official',
                    usedFor: 'Prima dichiarazione da fare',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            checklist: [
                'DID fatta',
                'Appuntamento al Centro per l’Impiego preso',
                'Colloquio fatto',
                'Patto di servizio firmato',
                'Corso, tirocinio o offerta scelti',
            ],
            relatedGlossaryTerms: [
                'DID (Dichiarazione di Immediata Disponibilità)',
            ],
            faqs: [
                {
                    q: 'Garanzia Giovani esiste ancora?',
                    a: 'Il programma italiano no: il Ministero del Lavoro ha pubblicato la relazione finale il 3 agosto 2026. L’iniziativa europea «Garanzia per i giovani» c’è ancora e passa dai servizi pubblici per l’impiego.',
                },
                {
                    q: 'Che cosa si può ottenere?',
                    a: 'Un’offerta di lavoro, un apprendistato, un tirocinio o un percorso di studio o formazione. Non è un pagamento mensile.',
                },
            ],
        },
        {
            id: 'erasmus-documenti-base',
            slug: 'erasmus-documenti-e-preparazione',
            title: 'Erasmus documenti base',
            mainEntity: 'Università / Unione Europea',
            category: 'universita',
            audience: ['studenti'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Tutto quello che serve preparare prima di partire per uno studio all\'estero.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'L\'Erasmus+ permette di studiare in un\'altra università europea. La parte più complessa è la burocrazia: il Learning Agreement deve essere approvato prima della partenza per garantire il riconoscimento degli esami.',
            prerequisites: ['Vincita del bando Erasmus del proprio ateneo', 'Conoscenza linguistica certificata'],
            whenToDo: 'Almeno 3-6 mesi prima della partenza (appena pubblicate le graduatorie).',
            doNow: [
                'Compila il Learning Agreement (LA) inserendo gli esami esteri e i corrispondenti italiani.',
                'Firma l\'Accordo di Mobilità finanziaria per ricevere la borsa di studio.',
                'Richiedi la Tessera Sanitaria Europea (TEAM) valida per tutto il periodo.',
                'Verifica la validità della Carta d\'Identità per l\'espatrio.',
                'Effettua il test linguistico OLS (Online Linguistic Support) richiesto dalla UE.'
            ],
            steps: [
                'Compila il Learning Agreement (LA) inserendo gli esami esteri e i corrispondenti italiani.',
                'Firma l\'Accordo di Mobilità finanziaria per ricevere la borsa di studio.',
                'Richiedi la Tessera Sanitaria Europea (TEAM) valida per tutto il periodo.',
                'Verifica la validità della Carta d\'Identità per l\'espatrio.',
                'Effettua il test linguistico OLS (Online Linguistic Support) richiesto dalla UE.'
            ],
            dontDo: [
                'Non partire senza il LA firmato da ENTRAMBE le università: rischi che gli esami non vengano riconosciuti.',
                'Non dimenticare di stipulare un\'assicurazione sanitaria integrativa se il paese di destinazione lo richiede.'
            ],
            commonErrors: [
                'Sbagliare il calcolo dei CFU: controlla sempre le tabelle di conversione (ECTS).',
                'Dimenticare di fare il "Certificate of Arrival" appena arrivati (blocca il pagamento della borsa).',
                'Non controllare la scadenza del documento d\'identità.'
            ],
            askHelpWhen: [
                'Se l\'università ospitante non risponde alle email.',
                'Se devi cambiare gli esami scelti dopo l\'arrivo (procedura "Changes to LA").'
            ],
            whoCanHelp: [
                'Ufficio Relazioni Internazionali / Erasmus',
                'Coordinatore didattico del corso di laurea',
                'ESN (Erasmus Student Network) locale'
            ],
            whereToDo: 'Ufficio Erasmus della propria università e portali online.',
            timeToComplete: 'Diverse ore per la compilazione dei piani di studio.',
            practicalDisclaimer: 'La borsa Erasmus è un contributo, non copre quasi mai il 100% delle spese vive all\'estero.',
            sources: [
                {
                    title: 'Programma Erasmus+',
                    organization: 'Commissione Europea',
                    url: 'https://erasmus-plus.ec.europa.eu/',
                    type: 'official',
                    usedFor: 'Regole generali del programma.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Learning Agreement approvato',
                'Accordo finanziario firmato',
                'TEAM controllata',
                'Documento identità valido',
                'Test OLS completato'
            ],
            relatedGlossaryTerms: ['Learning Agreement', 'ECTS', 'TEAM (Tessera Europea Assicurazione Malattia)']
        }
    ]
};
