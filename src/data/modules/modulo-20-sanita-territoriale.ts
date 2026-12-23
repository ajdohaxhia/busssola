import { Module } from '@/types';

export const modulo_20_sanita_territoriale: Module = {
    id: 'modulo-20-sanita-territoriale',
    lastUpdated: '2026-12-21',
    title: 'Modulo 20: Sanità Territoriale',
    description: 'Guida ai servizi sanitari di base e specialistici vicini a te: dal medico di famiglia ai centri di salute mentale.',
    category: 'sanita',
    difficulty: 'base',
    icon: 'Stethoscope',
    themeColor: 'accent-teal',
    lessons: [
        {
            id: 'scelta-revoca-medico',
            slug: 'scelta-e-revoca-medico-di-base',
            title: 'Scelta e revoca medico',
            mainEntity: 'ASL',
            category: 'sanita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come scegliere o cambiare il Medico di Medicina Generale o il Pediatra.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Il Medico di Medicina Generale (MMG) è il primo punto di contatto con il Servizio Sanitario Nazionale. Ogni cittadino ha diritto a sceglierne uno tra quelli disponibili nel proprio distretto di residenza. La scelta può essere fatta online o agli sportelli ASL.',
            prerequisites: ['Iscrizione al Servizio Sanitario Nazionale', 'Tessera Sanitaria valida'],
            whenToDo: 'Quando ti trasferisci, quando il tuo medico va in pensione o quando vuoi cambiarlo per motivi personali.',
            doNow: [
                'Accedi al portale della salute della tua Regione (es. Fascicolo Sanitario).',
                'Consulta l\'elenco dei medici disponibili e i loro orari di studio.',
                'Effettua la scelta online con un click (richiede SPID/CIE).',
                'In alternativa, recati allo sportello "Scelta e Revoca" della tua ASL/ATS.',
                'Stampa o salva il nuovo libretto sanitario provvisorio.'
            ],
            steps: [
                'Accedi al portale della salute della tua Regione (es. Fascicolo Sanitario).',
                'Consulta l\'elenco dei medici disponibili e i loro orari di studio.',
                'Effettua la scelta online con un click (richiede SPID/CIE).',
                'In alternativa, recati allo sportello "Scelta e Revoca" della tua ASL/ATS.',
                'Stampa o salva il nuovo libretto sanitario provvisorio.'
            ],
            dontDo: [
                'Non restare senza medico assegnato: è fondamentale per ricette e certificati.',
                'Non dimenticare di portare i documenti d\'identità se vai fisicamente allo sportello.',
                'Non scegliere un medico troppo lontano da casa se hai difficoltà di spostamento.'
            ],
            commonErrors: [
                'Cercare di scegliere un medico che ha già raggiunto il massimale di pazienti.',
                'Pensare che il cambio sia immediato ovunque (alcune regioni richiedono 24-48 ore per l\'aggiornamento dei sistemi).',
                'Confondere il medico di base con la guardia medica.'
            ],
            askHelpWhen: [
                'Se il sistema online non riconosce i tuoi dati.',
                'Se hai bisogno di un medico temporaneo perché sei fuori sede per studio o lavoro.'
            ],
            whoCanHelp: [
                'Ufficio Scelta e Revoca della ASL',
                'URP (Ufficio Relazioni con il Pubblico) della sanità locale',
                'Farmacie abilitate (in alcune regioni)'
            ],
            whereToDo: 'Online sul portale regionale o presso gli uffici ASL.',
            timeToComplete: '10 minuti online, 1 ora allo sportello.',
            practicalDisclaimer: 'Se il medico non ti soddisfa puoi cambiarlo, ma i modi e i tempi dipendono dalla tua Regione.',
            sources: [
                {
                    title: 'Legge 833/1978, articolo 25',
                    organization: 'Normattiva',
                    url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1978-12-23;833~art25',
                    type: 'official',
                    usedFor: 'Quando può finire il rapporto con il medico',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Scegliere o revocare il medico di famiglia',
                    organization: 'ASL Città di Torino',
                    url: 'https://www.aslcittaditorino.it/come-fare-per/scegliere-o-revocare-il-medico-di-famiglia-o-il-pediatra/',
                    type: 'official',
                    usedFor: 'Cambio, rifiuto del medico e domicilio sanitario',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Scegliere il medico di base',
                    organization: 'Regione Toscana',
                    url: 'https://www.regione.toscana.it/scegliere-il-medico-di-base',
                    type: 'official',
                    usedFor: 'Durata della scelta e scelta in deroga',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Scegliere il medico o il pediatra',
                    organization: 'ASL Roma 1',
                    url: 'https://www.aslroma1.it/scegliere-il-medico-pediatra',
                    type: 'official',
                    usedFor: 'Iscrizione temporanea e motivi del rifiuto',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Studio o lavoro in un’altra città: posso avere lì il medico?',
                    a: 'Sì, se ci resti più di tre mesi per studio, lavoro o salute. Chiedi l’iscrizione temporanea alla ASL del posto: dura fino a un anno e si può rinnovare. Può servirti il documento che prova la revoca del medico di prima.',
                },
                {
                    q: 'Quante volte posso cambiare medico?',
                    a: 'Tutte quelle che ti servono: la scelta si può revocare in qualsiasi momento. Se non fai nulla, si rinnova da sola ogni anno.',
                },
                {
                    q: 'Il medico può rifiutarsi di seguirmi?',
                    a: 'Sì, se è venuta meno la fiducia, ma deve spiegarne il motivo per iscritto. A quel punto ne scegli un altro.',
                },
                {
                    q: 'Posso scegliere un medico di un’altra zona?',
                    a: 'Sì, ma solo con la «scelta in deroga»: presenti una domanda e la ASL la valuta.',
                },
            ],
            checklist: [
                'Tessera sanitaria a portata di mano',
                'SPID o CIE pronti',
                'Lista medici disponibili consultata',
                'Scelta effettuata',
                'Nuovo libretto salvato'
            ],
            relatedGlossaryTerms: ['Medico di Medicina Generale', 'ASL', 'Massimale']
        },
        {
            id: 'fascicolo-sanitario-elettronico',
            slug: 'fascicolo-sanitario-elettronico-guida',
            title: 'Fascicolo sanitario elettronico',
            mainEntity: 'Regione / Ministero della Salute',
            category: 'sanita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Accedere alla tua storia clinica, referti e ricette direttamente dallo smartphone.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'Il Fascicolo Sanitario Elettronico (FSE) è lo strumento che raccoglie in sicurezza tutta la tua documentazione sanitaria prodotta da strutture pubbliche. Permette di vedere referti, ricette farmaceutiche, verbali di pronto soccorso e certificati vaccinali.',
            prerequisites: ['Identità digitale (SPID o CIE)', 'Codice Fiscale'],
            whenToDo: 'Per controllare l\'esito di un esame, scaricare una ricetta per la farmacia o vedere lo storico delle tue cure.',
            doNow: [
                'Scarica l\'app sanitaria della tua Regione o accedi al sito ufficiale del FSE.',
                'Effettua l\'accesso sicuro con SPID o CIE.',
                'Presta il consenso alla consultazione (fondamentale perché i medici possano vedere i tuoi dati in emergenza).',
                'Naviga nelle sezioni "Referti" e "Ricette".',
                'Usa il codice NRE della ricetta direttamente in farmacia senza stamparla.'
            ],
            steps: [
                'Scarica l\'app sanitaria della tua Regione o accedi al sito ufficiale del FSE.',
                'Effettua l\'accesso sicuro con SPID o CIE.',
                'Presta il consenso alla consultazione (fondamentale perché i medici possano vedere i tuoi dati in emergenza).',
                'Naviga nelle sezioni "Referti" e "Ricette".',
                'Usa il codice NRE della ricetta direttamente in farmacia senza stamparla.'
            ],
            dontDo: [
                'Non condividere le tue credenziali SPID con nessuno.',
                'Non dimenticare di caricare manualmente i referti fatti in strutture private se il sistema lo consente.',
                'Non temere per la privacy: l\'accesso è tracciato e protetto da crittografia.'
            ],
            commonErrors: [
                'Pensare che il FSE contenga automaticamente i dati di 20 anni fa (solitamente partono dalla data di attivazione o poco prima).',
                'Non dare il consenso: in questo caso il fascicolo esiste ma è vuoto per gli operatori sanitari.',
                'Cercare referti di esami fatti privatamente (spesso non vengono inviati automaticamente).'
            ],
            askHelpWhen: [
                'Se mancano referti di esami fatti in ospedali pubblici.',
                'Se vuoi delegare un figlio o un parente alla gestione del tuo fascicolo.'
            ],
            whoCanHelp: [
                'Help desk tecnico del portale regionale',
                'Uffici amministrativi ASL',
                'Farmacie (per supporto attivazione consensi)'
            ],
            whereToDo: 'Smartphone (App) o PC.',
            timeToComplete: '5 minuti per l\'accesso.',
            practicalDisclaimer: 'Il FSE è attivo per tutti i cittadini, ma l\'alimentazione con i dati dipende dalle singole strutture sanitarie.',
            sources: [
                {
                    title: 'Fascicolo Sanitario Elettronico',
                    organization: 'Dipartimento per la trasformazione digitale',
                    url: 'https://www.fascicolosanitario.gov.it/',
                    type: 'official',
                    usedFor: 'Informazioni sul progetto nazionale.',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Privacy e Fascicolo Sanitario',
                    organization: 'Garante Privacy',
                    url: 'https://www.garanteprivacy.it/',
                    type: 'official',
                    usedFor: 'Dettagli sulla protezione dei dati sensibili.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Accesso effettuato con SPID/CIE',
                'Consenso alla consultazione dato',
                'Consenso all\'alimentazione verificato',
                'Ultimi referti visibili',
                'Notifiche ricette attivate'
            ],
            relatedGlossaryTerms: ['NRE (Numero Ricetta Elettronica)', 'Referto', 'Consenso informato']
        },
        {
            id: 'ricetta-elettronica',
            slug: 'ricetta-elettronica-come-funziona',
            title: 'Ricetta elettronica',
            category: 'sanita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Come ricevere e utilizzare le prescrizioni mediche digitali senza bisogno del foglio cartaceo.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Ministero della Salute',
            synthesis: 'La ricetta dematerializzata identifica la prescrizione tramite un codice (NRE) associato al codice fiscale.',
            steps: [
                'Il medico emette la ricetta e ti comunica il codice NRE (via SMS, email o app)',
                'Recati in farmacia con la tessera sanitaria',
                'Mostra il codice NRE o lascia che il farmacista lo recuperi tramite tessera sanitaria',
                'Ritira il farmaco pagando l\'eventuale ticket'
            ],
            checklist: [
                'Codice NRE ricevuto',
                'Tessera sanitaria disponibile',
                'Farmacia raggiunta'
            ],
            sources: [
                {
                    title: 'La ricetta elettronica',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/',
                    type: 'official',
                    usedFor: 'Normativa ricette',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'esenzioni-ticket',
            slug: 'esenzioni-ticket-sanitario-guida',
            title: 'Esenzioni ticket',
            category: 'sanita',
            audience: ['cittadini', 'anziani', 'disabili'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Chi ha diritto a non pagare il ticket sanitario per reddito, età o patologia.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Ministero della Salute / ASL',
            synthesis: 'Agevolazioni per l\'accesso gratuito a visite ed esami basate su criteri specifici.',
            steps: [
                'Verifica se rientri nelle categorie per reddito (E01, E02, E03, E04)',
                'Controlla se hai diritto per patologia cronica o rara',
                'Recati allo sportello ASL o usa il portale regionale per l\'autocertificazione',
                'Assicurati che il medico inserisca il codice esenzione sulla ricetta'
            ],
            checklist: [
                'Requisiti verificati',
                'Codice esenzione ottenuto',
                'Certificato conservato'
            ],
            sources: [
                {
                    title: 'Esenzioni dal ticket',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/',
                    type: 'official',
                    usedFor: 'Elenco esenzioni',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'prenotare-visite-cup',
            slug: 'come-prenotare-visite-cup',
            title: 'Prenotare visite CUP',
            category: 'sanita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 8,
            summary: 'Guida all\'uso del Centro Unico di Prenotazione per esami e visite specialistiche.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Regione / ASL',
            synthesis: 'Il CUP è il sistema centralizzato per prenotare prestazioni sanitarie nel SSN.',
            steps: [
                'Ottieni l\'impegnativa dal medico di base',
                'Chiama il numero verde CUP o usa il portale online della tua regione',
                'Fornisci il numero della ricetta (NRE) e il codice fiscale',
                'Scegli tra le date e le sedi proposte (puoi chiedere la prima disponibilità in tutta la provincia)',
                'Segna il codice di prenotazione e le istruzioni per il pagamento del ticket'
            ],
            checklist: [
                'Ricetta medica ottenuta',
                'Prenotazione effettuata',
                'Luogo e data segnati'
            ],
            sources: [
                {
                    title: 'Prenotazioni CUP',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/',
                    type: 'official',
                    usedFor: 'Modalità di accesso',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'guardia-medica',
            slug: 'guardia-medica-continuita-assistenziale',
            title: 'Guardia medica / continuità assistenziale',
            category: 'sanita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'A chi rivolgersi di notte o nei festivi quando il medico di base non c\'è.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'ASL',
            synthesis: 'Servizio di assistenza medica per casi non urgenti fuori dagli orari ambulatoriali.',
            whenToDo: 'Dalle 20:00 alle 8:00 nei giorni feriali e 24h/24 nei prefestivi e festivi.',
            steps: [
                'Chiama il numero della Guardia Medica del tuo territorio (o il 116117 se attivo)',
                'Descrivi i sintomi al medico che risponde',
                'Attendi il consiglio telefonico, l\'invito a recarti in ambulatorio o la visita a domicilio',
                'Ricorda che la guardia medica può fare ricette solo per terapie urgenti'
            ],
            checklist: [
                'Numero telefonico trovato',
                'Sintomi chiari da riferire',
                'Tessera sanitaria a portata di mano'
            ],
            sources: [
                {
                    title: 'Continuità assistenziale',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/',
                    type: 'official',
                    usedFor: 'Descrizione servizio',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'consultorio-servizi',
            slug: 'consultorio-familiare-cosa-offre',
            title: 'Consultorio: cosa offre',
            mainEntity: 'ASL',
            category: 'sanita',
            audience: ['famiglie', 'minors'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Assistenza gratuita per la salute della donna, della coppia e dei giovani.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            synthesis: 'I consultori familiari sono servizi territoriali ad accesso libero e gratuito (o con ticket). Offrono supporto ginecologico, psicologico, sociale e legale. Sono luoghi protetti dove la privacy e l\'accoglienza sono prioritari.',
            prerequisites: ['Nessuna impegnativa del medico necessaria per molti servizi'],
            whenToDo: 'Per contraccezione, gravidanza, prevenzione, difficoltà di coppia o supporto psicologico agli adolescenti.',
            doNow: [
                'Cerca il consultorio pubblico più vicino a te sul sito della ASL.',
                'Controlla gli orari di apertura e le modalità di accesso (alcuni sono a libero accesso, altri su appuntamento).',
                'Telefona o recati di persona per chiedere un colloquio o una visita.',
                'Esponi il tuo bisogno con fiducia: il personale è multidisciplinare.',
                'Ricorda che per i minori l\'accesso è possibile anche senza genitori per temi legati alla sessualità e contraccezione.'
            ],
            steps: [
                'Cerca il consultorio pubblico più vicino a te sul sito della ASL.',
                'Controlla gli orari di apertura e le modalità di accesso (alcuni sono a libero accesso, altri su appuntamento).',
                'Telefona o recati di persona per chiedere un colloquio o una visita.',
                'Esponi il tuo bisogno con fiducia: il personale è multidisciplinare.',
                'Ricorda che per i minori l\'accesso è possibile anche senza genitori per temi legati alla sessualità e contraccezione.'
            ],
            dontDo: [
                'Non pensare che sia solo per le donne: i consultori sono aperti a tutti, anche agli uomini e alle coppie.',
                'Non aver paura dei costi: la maggior parte delle prestazioni è gratuita.',
                'Non esitare a chiedere supporto se sei vittima di violenza domestica.'
            ],
            commonErrors: [
                'Confondere il consultorio con un semplice ambulatorio ginecologico (offre molto di più, come supporto sociale e psicologico).',
                'Pensare che serva sempre la ricetta del medico di base.',
                'Ritenere che i tempi di attesa siano lunghi come in ospedale (spesso sono più brevi).'
            ],
            askHelpWhen: [
                'In caso di gravidanza indesiderata (supporto IVG).',
                'Se hai dubbi sulla tua salute sessuale o contraccezione.',
                'Se ci sono conflitti familiari gravi.'
            ],
            whoCanHelp: [
                'Ostetriche e Ginecologi del consultorio',
                'Psicologi e Assistenti Sociali',
                'Educatori professionali'
            ],
            whereToDo: 'Sedi territoriali dei consultori (solitamente distinte dagli ospedali).',
            timeToComplete: '30-60 minuti per un colloquio conoscitivo.',
            practicalDisclaimer: 'L\'anonimato è garantito per legge in specifiche situazioni (es. minori, IVG).',
            sources: [
                {
                    title: 'I Consultori Familiari',
                    organization: 'Istituto Superiore di Sanità',
                    url: 'https://www.iss.it/',
                    type: 'official',
                    usedFor: 'Mappatura e funzioni dei consultori.',
                    lastCheckedAt: '2026-05-16'
                },
                {
                    title: 'Salute della donna',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/',
                    type: 'official',
                    usedFor: 'Informazioni su screening e prevenzione.',
                    lastCheckedAt: '2026-05-16'
                }
            ],
            checklist: [
                'Consultorio vicino individuato',
                'Orari verificati',
                'Tipo di servizio richiesto identificato',
                'Appuntamento preso (se necessario)',
                'Documenti d\'identità portati'
            ],
            relatedGlossaryTerms: ['Contraccezione', 'IVG', 'Ostetrica']
        },
        {
            id: 'cps-csm-orientamento',
            slug: 'cps-csm-salute-mentale-orientamento',
            title: 'Centro di salute mentale (CSM o CPS): come accedere',
            mainEntity: 'ASL',
            category: 'sanita',
            audience: ['adults', 'famiglie'],
            level: 'base',
            estimatedMinutes: 6,
            summary: 'Che cos’è il Centro di salute mentale pubblico, come prenotare il primo colloquio, chi ti riceve e che cosa fare in un’urgenza.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            synthesis: 'Il Centro di salute mentale è il primo riferimento pubblico per chi ha un disagio psichico. In Lombardia si chiama Centro psico-sociale (CPS). Offre visite, colloqui, psicoterapie e interventi sociali.',
            prerequisites: [
                'In molte zone nessuno: chiedi al centro se serve l’impegnativa del medico',
            ],
            whenToDo: 'Quando senti un disagio psicologico che interferisce con la tua vita quotidiana o per disturbi ansiosi, depressivi o più complessi.',
            doNow: [
                'Cerca il centro della tua zona sul sito della ASL: si chiama CSM o, in Lombardia, CPS.',
                'Telefona e chiedi se puoi andare direttamente o se serve l’impegnativa del medico: cambia da Regione a Regione.',
                'Puoi anche parlarne prima con il tuo medico di famiglia, che ti può indirizzare.',
                'Al primo incontro racconti la tua situazione a un operatore.',
                'L’équipe propone un percorso: colloqui psicologici, visite psichiatriche o interventi sociali.',
            ],
            steps: [
                'Cerca il centro della tua zona sul sito della ASL: si chiama CSM o, in Lombardia, CPS.',
                'Telefona e chiedi se puoi andare direttamente o se serve l’impegnativa del medico: cambia da Regione a Regione.',
                'Puoi anche parlarne prima con il tuo medico di famiglia, che ti può indirizzare.',
                'Al primo incontro racconti la tua situazione a un operatore.',
                'L’équipe propone un percorso: colloqui psicologici, visite psichiatriche o interventi sociali.',
            ],
            dontDo: [
                'Non aver vergogna di chiedere aiuto: la salute mentale è importante quanto quella fisica.',
                'Non pensare che "andarci" significhi essere "matti": migliaia di persone usufruiscono di questi servizi per ansia o momenti di crisi.',
                'Non interrompere le cure o i colloqui senza parlarne con l\'équipe.'
            ],
            commonErrors: [
                'Pensare che sia un luogo chiuso (è un servizio ambulatoriale aperto).',
                'Ritenere che vengano usati solo farmaci (l\'approccio è multidisciplinare e include il supporto psicologico).',
                'Aspettare che la situazione diventi critica prima di rivolgersi al servizio.'
            ],
            askHelpWhen: [
                'In caso di attacchi di panico frequenti, tristezza profonda o pensieri che non riesci a fermare.',
                'Se un familiare mostra segni di grave sofferenza psichica.',
                'Se c’è un pericolo immediato, per te o per altri: chiama il 112 o vai al Pronto soccorso.',
            ],
            whoCanHelp: [
                'Psichiatri e Psicologi del SSN',
                'Infermieri professionali psichiatrici',
                'Educatori e Assistenti Sociali'
            ],
            whereToDo: 'Presso le sedi dei CPS/CSM della tua ASL di appartenenza.',
            timeToComplete: '45-60 minuti per il primo colloquio.',
            practicalDisclaimer: 'Il segreto professionale è rigoroso; i tuoi dati sono protetti e non accessibili al datore di lavoro o altri enti esterni.',
            sources: [
                {
                    title: 'La rete dei servizi per la salute mentale',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/new/it/tema/salute-mentale/la-rete-dei-servizi-la-salute-mentale/',
                    type: 'official',
                    usedFor: 'Che cosa fa il centro e chi ci lavora',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Servizi per la tutela della salute mentale',
                    organization: 'Regione Lombardia',
                    url: 'https://www.regione.lombardia.it/sanita/cure-specialistiche/servizi-per-la-tutela-della-salute-mentale',
                    type: 'institutional',
                    usedFor: 'Accesso diretto e ticket nei centri lombardi',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            checklist: [
                'Indirizzo del centro trovato',
                'Chiesto se serve l’impegnativa',
                'Primo colloquio prenotato',
                'Tessera sanitaria pronta',
                'Eventuali referti raccolti',
            ],
            relatedGlossaryTerms: ['Psichiatria', 'Psicoterapia', 'TSO (Trattamento Sanitario Obbligatorio)'],
            faqs: [
                {
                    q: 'Serve l’impegnativa del medico?',
                    a: 'Dipende dalla zona. In Lombardia, per esempio, l’accesso è diretto. Telefona al centro prima di andare.',
                },
                {
                    q: 'Si paga?',
                    a: 'È un servizio pubblico: può esserci il ticket, se non hai un’esenzione.',
                },
                {
                    q: 'Chi mi riceve?',
                    a: 'Un’équipe con almeno uno psichiatra, uno psicologo, un assistente sociale e un infermiere.',
                },
                {
                    q: 'È un’emergenza: che cosa faccio?',
                    a: 'Chiama il 112 o vai al Pronto soccorso. Se hai bisogno di parlare con qualcuno c’è anche il Telefono Amico, 02 2327 2327.',
                },
            ],
        },
        {
            id: 'numero-116117',
            slug: 'numero-116117-quando-chiamare',
            title: 'Numero 116117: dove attivo',
            category: 'sanita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 3,
            summary: 'Il numero europeo armonizzato per le cure mediche non urgenti.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            mainEntity: 'Regione',
            synthesis: 'Numero unico per continuità assistenziale e altre prestazioni sanitarie non in emergenza.',
            steps: [
                'Verifica se il numero è attivo nella tua regione (es. Lombardia, Piemonte)',
                'Componi il 116117 da telefono fisso o mobile',
                'Parla con l\'operatore per ricevere assistenza medica non urgente',
                'Usa questo numero per trovare la guardia medica o per informazioni sanitarie'
            ],
            checklist: [
                'Numero composto',
                'Regione coperta',
                'Assistenza ricevuta'
            ],
            sources: [
                {
                    title: 'Numero Europeo 116117',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/',
                    type: 'official',
                    usedFor: 'Informazioni nazionali',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'tessera-sanitaria-smarrita',
            slug: 'tessera-sanitaria-smarrita-cosa-fare',
            title: 'Tessera sanitaria smarrita o rubata: come rifarla',
            category: 'sanita',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Il duplicato è gratuito: lo chiedi online nell\'area riservata dell\'Agenzia delle Entrate con SPID, CIE o CNS, oppure via PEC, in ufficio o all\'ASL.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-21',
            mainEntity: 'Agenzia delle Entrate',
            question: 'Ho perso la tessera sanitaria: come ne ottengo una nuova?',
            synthesis: 'Per furto, smarrimento, deterioramento o mancato recapito puoi chiedere una nuova tessera. Arriva per posta in circa 3/4 settimane; nel frattempo puoi stampare la copia o il certificato.',
            whenToDo: 'Subito dopo furto o smarrimento, oppure se la tessera è rovinata o non ti è mai arrivata.',
            whereToDo: 'Online (area riservata dell\'Agenzia delle Entrate), via PEC, in un ufficio dell\'Agenzia su appuntamento o alla tua ASL.',
            estimatedCosts: 'Gratuito',
            timeToComplete: 'Circa 3/4 settimane per la consegna per posta',
            prerequisites: [
                'Avere già il codice fiscale e l\'iscrizione al Servizio sanitario nazionale'
            ],
            whatToPrepare: [
                'SPID, CIE o CNS per la richiesta online',
                'Senza identità digitale: modello AA4/8 compilato e copia di un documento',
                'L\'eventuale denuncia di furto o smarrimento'
            ],
            steps: [
                'In caso di furto o smarrimento l\'Agenzia consiglia di fare denuncia alle autorità',
                'Entra nell\'area riservata dell\'Agenzia delle Entrate con SPID, CIE o CNS e apri il servizio "Riemissione della Tessera Sanitaria"',
                'Controlla l\'indirizzo di consegna e invia la richiesta (un indirizzo diverso dalla residenza è ammesso solo in casi particolari)',
                'Mentre aspetti, stampa l\'anteprima della nuova tessera o scarica il certificato cartaceo (area riservata, Sistema TS o ASL)',
                'Senza SPID, CIE o CNS: invia via PEC a un ufficio dell\'Agenzia il modello AA4/8 con la copia del documento (non serve se firmi digitalmente)',
                'In alternativa vai in un ufficio dell\'Agenzia delle Entrate con appuntamento, oppure alla tua ASL'
            ],
            officialLinksV2: [
                {
                    sourceId: 'adeTesseraSanitaria',
                    label: 'Tessera sanitaria: duplicato (Agenzia delle Entrate)',
                    useWhen: 'Per leggere le regole e accedere alla richiesta online',
                    beforeOpening: ['SPID, CIE o CNS']
                },
                {
                    sourceId: 'sistemaTsDuplicato',
                    label: 'Sistema Tessera Sanitaria: nuova tessera e certificato',
                    useWhen: 'Per scaricare la copia della tessera; il duplicato con microchip si chiede all\'Agenzia delle Entrate',
                    beforeOpening: ['SPID, CIE o TS-CNS attivata']
                },
                {
                    sourceId: 'adeDuplicatoTsCf',
                    label: 'Duplicato del tesserino del codice fiscale senza accesso',
                    useWhen: 'Solo se hai il tesserino del codice fiscale e non la tessera sanitaria',
                    beforeOpening: [
                        'Codice fiscale o dati anagrafici',
                        'Dati della dichiarazione dell\'anno precedente'
                    ]
                }
            ],
            commonErrors: [
                'Confondere la tessera sanitaria con il tesserino verde del codice fiscale, che non dà diritto all\'assistenza sanitaria',
                'Continuare a usare la vecchia TS-CNS come identità online: la richiesta di duplicato la disattiva',
                'Pagare siti privati per il duplicato: la tessera sanitaria è gratuita',
                'Aspettare la nuova tessera per comprare i farmaci: per il Servizio sanitario nazionale conta il codice fiscale sulla ricetta'
            ],
            ifYouHaveProblems: [
                'Devi partire per l\'estero senza tessera: chiedi alla ASL il certificato sostitutivo della tessera europea (TEAM)',
                'La nuova tessera non arriva: controlla l\'indirizzo in Anagrafe Tributaria; puoi chiedere la riemissione anche per mancato recapito',
                'Sulla tessera ci sono dati sbagliati: se sei residente rivolgiti al Comune; se l\'errore è solo sulla tessera, all\'Agenzia delle Entrate'
            ],
            whoCanHelp: [
                'Agenzia delle Entrate: 800.90.96.96',
                'Sistema Tessera Sanitaria: numero verde 800 030 070, lun-sab 8-20',
                'La tua ASL'
            ],
            checklist: [
                'Ho fatto denuncia, se è stato un furto o uno smarrimento',
                'Ho inviato la richiesta del duplicato',
                'Ho controllato l\'indirizzo di consegna',
                'Ho stampato la copia o il certificato, se mi serve subito'
            ],
            faqs: [
                { q: 'Quanto costa il duplicato della tessera sanitaria?', a: 'Niente: la tessera sanitaria è gratuita.' },
                { q: 'In quanto tempo arriva la nuova tessera sanitaria?', a: 'Arriva solo per posta, in circa 3/4 settimane, all\'indirizzo registrato in Anagrafe Tributaria.' },
                { q: 'Posso avere subito una copia della tessera?', a: 'Sì: nell\'area riservata dell\'Agenzia delle Entrate puoi stampare l\'anteprima della tessera richiesta o l\'ultima tessera valida. Il certificato cartaceo si scarica anche da Sistema TS o si chiede alla ASL.' },
                { q: 'Come faccio senza SPID, CIE o CNS?', a: 'Invia via PEC il modello AA4/8 con la copia di un documento (non serve se firmi digitalmente) a un ufficio dell\'Agenzia delle Entrate, oppure vai in ufficio con appuntamento o alla tua ASL.' },
                { q: 'Posso chiedere il duplicato per mio figlio minorenne?', a: 'Sì, con le stesse modalità. Per farlo online devi prima chiedere l\'abilitazione a operare per conto del minore.' },
                { q: 'Quante richieste di duplicato online posso fare?', a: 'Il portale Sistema Tessera Sanitaria indica una sola richiesta online per la stessa persona nello stesso anno solare.' }
            ],
            relatedLessons: [
                'tessera-sanitaria-europea',
                'tessera-sanitaria-ssn',
                'codice-fiscale-fiscale-focus'
            ],
            sources: [
                {
                    title: 'La tessera sanitaria',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/la-tessera-sanitaria1',
                    type: 'official',
                    usedFor: 'Gratuità, duplicato, denuncia, minori, tessera europea, errori nei dati',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Guida "Tessera sanitaria" (maggio 2025)',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/guida_tessera_sanitaria_052025',
                    type: 'official',
                    usedFor: 'Servizio di riemissione, PEC con modello AA4/8, disattivazione della TS-CNS',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Codice fiscale e tessera sanitaria: domande frequenti',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/risposte-alle-domande-piu-frequenti',
                    type: 'official',
                    usedFor: 'Consegna per posta in circa 3/4 settimane, tesserino verde',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Richiedere il duplicato della tessera sanitaria',
                    organization: 'Sistema Tessera Sanitaria',
                    url: 'https://sistemats1.sanita.finanze.it/portale/it/richiedere-il-duplicato-cittadini-ts',
                    type: 'official',
                    usedFor: 'Richiesta online una volta per anno solare, TS e TS-CNS, numero verde',
                    lastCheckedAt: '2026-12-21'
                },
                {
                    title: 'Richiesta duplicato del tesserino di codice fiscale',
                    organization: 'Agenzia delle Entrate',
                    url: 'https://telematici.agenziaentrate.gov.it/RichiestaDuplicatoWeb/ScegliModalita.jsp',
                    type: 'official',
                    usedFor: 'Servizio senza accesso, non utilizzabile da chi ha la tessera sanitaria',
                    lastCheckedAt: '2026-12-21'
                }
            ]
        },
        {
            id: 'invalidita-civile-orientamento',
            slug: 'invalidita-civile-orientamento-sanitario',
            title: 'Invalidità civile: orientamento sanitario',
            category: 'sanita',
            audience: ['cittadini', 'disabili', 'anziani'],
            level: 'intermedia',
            estimatedMinutes: 12,
            summary: 'Primi passi per il riconoscimento dell\'invalidità civile e dei benefici sanitari correlati.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-17',
            mainEntity: 'INPS',
            synthesis: 'Percorso per il riconoscimento dello stato di invalido civile, cieco o sordo.',
            steps: [
                'Recati dal tuo medico curante per il "certificato medico introduttivo" telematico',
                'Fatti consegnare la ricevuta con il numero di certificato',
                'Se il certificato segue le vecchie regole e vivi in una provincia fuori dalla sperimentazione, presenta la domanda INPS entro il 31 dicembre 2026, anche tramite patronato',
                'Dal 1° gennaio 2027 di regola basta il nuovo certificato inviato online dal medico, senza domanda separata. Dai 70 anni in su chiedi al medico se serve anche la domanda',
                'Attendi la convocazione per la valutazione',
                'Ricevi il verbale definitivo a casa o via PEC'
            ],
            checklist: [
                'Certificato medico fatto',
                'Domanda INPS inviata entro il 31 dicembre 2026, se serve',
                'Visita effettuata',
                'Verbale ricevuto'
            ],
            sources: [
                {
                    title: 'Messaggio INPS n. 4115 del 9 dicembre 2026 — Riforma della disabilità',
                    organization: 'INPS',
                    url: 'https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.12.messaggio-numero-4115-del-09-12-2026_16436.html',
                    type: 'official',
                    usedFor: 'Termine del 31 dicembre 2026 e nuova procedura dal 2027',
                    lastCheckedAt: '2026-12-13'
                }
            ]
        },
        {
            id: 'scelta-pediatra-ssn',
            slug: 'come-scegliere-o-cambiare-il-pediatra',
            title: 'Come scegliere o cambiare il pediatra',
            category: 'sanita',
            audience: ['famiglie'],
            level: 'base',
            estimatedMinutes: 10,
            mainEntity: 'Regione / ASL',
            summary: 'Il pediatra di libera scelta si richiede all’ASL/Regione, con gli stessi canali della scelta del medico di base. Tessera sanitaria e residenza sanitaria devono essere in regola.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-08-14',
            steps: [
                'Verifica che il minore sia iscritto al SSN (tessera sanitaria).',
                'Usa i servizi online della Regione/ASL per scelta e revoca del pediatra, oppure lo sportello.',
                'Se cambi Comune, aggiorna l’assistenza sanitaria: la residenza ANPR e l’iscrizione ASL vanno allineate.',
                'Per il Fascicolo sanitario del minore valgono le regole regionali e il consenso dei genitori.',
            ],
            commonErrors: ['Andare al Pronto Soccorso per una scelta del pediatra'],
            dontDo: ['Non lasciare il bambino senza medico di riferimento dopo un trasloco'],
            checklist: ['Tessera sanitaria minore', 'Scelta/revoca effettuata sul canale regionale'],
            faqs: [
                { q: 'Fino a che età vale il pediatra?', a: 'Di regola fino ai 14 anni, con possibili proroghe previste dalle ASL. Conferma sul sito della tua Regione.' },
                { q: 'Serve l’ISEE?', a: 'Per la scelta no. L’ISEE può servire per esenzioni ticket o altre prestazioni.' },
            ],
            officialLinksV2: [
                { sourceId: 'fseSalute', useWhen: 'FSE e rinvio ai servizi regionali', beforeOpening: ['SPID o CIE'] },
                { sourceId: 'anprHome', useWhen: 'Residenza da allineare all’ASL', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'Fascicolo Sanitario Elettronico',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/portale/fascicoloSanitarioElettronico/homeFascicoloSanitarioElettronico.jsp',
                    type: 'official',
                    usedFor: 'Accesso ai servizi sanitari digitali',
                    lastCheckedAt: '2026-08-14',
                },
            ],
        },
        {
            id: 'vaccinazione-autunno-fse',
            slug: 'vaccinazione-autunno-fse-prenotazione',
            title: 'Vaccinazione autunno 2026: prenotazione antinfluenzale e Covid',
            category: 'sanita',
            audience: ['cittadini', 'anziani', 'caregiver', 'famiglie'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Come prenotare la vaccinazione congiunta antinfluenzale e richiamo Covid tramite Fascicolo Sanitario Elettronico FSE 2.0, farmacie di comunità e medici di medicina generale.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-11-25',
            mainEntity: 'Ministero della Salute',
            synthesis: 'La campagna vaccinale 2026-2027 («Il vaccino, la risposta che ti protegge») offre gratuitamente antinfluenzale e richiamo Covid a over 60, bambini da 6 mesi a 6 anni, donne in gravidanza, fragili e caregiver tramite MMG, pediatri, FSE e farmacie.',
            whenToDo: 'Tra ottobre e dicembre per garantire la massima copertura immunitaria nella stagione invernale.',
            scenario: 'Vuoi vaccinarti contro l\'influenza stagionale e ricevere il richiamo Covid gratuito per proteggere te o familiari vulnerabili.',
            steps: [
                'Accedi al portale regionale del Fascicolo Sanitario Elettronico (FSE 2.0) con SPID, CIE o TS-CNS',
                'Accedi alla sezione dedicata «Campagna vaccinale autunno 2026»',
                'Scegli il punto di somministrazione più comodo tra studio del Medico di Medicina Generale, centro vaccinale ASL o farmacia aderente, e indica se vuoi solo l\'antinfluenzale o anche il richiamo Covid nella stessa seduta',
                'Seleziona data e orario tra quelli disponibili e scarica il promemoria di prenotazione con codice a barre',
                'Presentati all\'appuntamento con Tessera Sanitaria ed eventuale documentazione su patologie o terapie in corso',
                'Verifica che la vaccinazione sia stata registrata nel taccuino vaccinale del tuo FSE entro 24-48 ore'
            ],
            doNow: [
                'Verifica se rientri nelle categorie con diritto alla gratuità (over 60, patologie croniche, caregiver)',
                'Accedi al FSE regionale o chiama la farmacia di fiducia per verificare le date disponibili'
            ],
            dontDo: [
                'Non attendere il picco influenzale di dicembre/gennaio: l\'efficacia protettiva richiede circa due settimane dalla puntura',
                'Non temere la co-somministrazione: le linee guida del Ministero della Salute attestano la piena sicurezza della doppia iniezione'
            ],
            whatToPrepare: [
                'Tessera Sanitaria (TS-CNS) in corso di validità',
                'Elenco dei farmaci assunti quotidianamente per l\'anamnesi preliminare',
                'Eventuale certificato di esenzione per patologia (se under 60)'
            ],
            commonErrors: [
                'Dimenticare la tessera sanitaria all\'appuntamento',
                'Pensare che serva la prescrizione del medico di base per fare il vaccino in farmacia (per gli aventi diritto è ad accesso diretto)',
                'Presentarsi senza prenotazione ai centri vaccinali ASL più affollati'
            ],
            askHelpWhen: [
                'Se la persona da vaccinare non è trasportabile ed è necessaria la somministrazione a domicilio dal medico curante o tramite il distretto ASL',
                'Se il sistema FSE non riconosce la categoria di priorità pur avendone diritto'
            ],
            whoCanHelp: [
                'Medico di Medicina Generale (MMG) o Pediatra (PLS)',
                'Farmacie di comunità convenzionate con il SSN',
                'Sportello CUP o Ufficio Relazioni con il Pubblico (URP) della ASL'
            ],
            officialLinks: [
                'https://www.salute.gov.it/portale/influenza/dettaglioContenutiInfluenza.jsp?lingua=italiano&id=686'
            ],
            officialLinksV2: [
                {
                    sourceId: 'saluteVaccinazioneAutunno2026',
                    useWhen: 'Per consultare la circolare ufficiale del Ministero della Salute',
                    beforeOpening: []
                },
                {
                    sourceId: 'fseSalute',
                    useWhen: 'Per accedere al portale nazionale del Fascicolo Sanitario Elettronico',
                    beforeOpening: ['SPID o CIE']
                }
            ],
            checklist: [
                'Ho verificato i requisiti di gratuità o prenotazione',
                'Ho prenotato la data su FSE o in farmacia',
                'Ho portato la Tessera Sanitaria alla seduta',
                'Ho controllato la registrazione nel fascicolo elettronico'
            ],
            faqs: [
                {
                    q: 'Chi ha diritto all\'antinfluenzale gratuito?',
                    a: 'Over 60, bambini da 6 mesi a 6 anni, donne in gravidanza o nel post-partum, persone di qualunque età con patologie croniche, operatori sanitari e sociosanitari, addetti a servizi pubblici essenziali e caregiver che assistono persone fragili. Se hai dubbi, chiedi al medico di famiglia o al pediatra.'
                }
            ],
            sources: [
                {
                    title: 'Ministero della Salute — Circolare avvio campagna di vaccinazione autunno-inverno 2026/2027',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/portale/influenza/dettaglioContenutiInfluenza.jsp?lingua=italiano&id=686',
                    type: 'official',
                    usedFor: 'Requisiti, co-somministrazione e canali di accesso',
                    lastCheckedAt: '2026-11-25'
                },
                {
                    title: 'Ministero della Salute — Campagna di comunicazione 2026-2027 per la vaccinazione contro l’influenza',
                    organization: 'Ministero della Salute',
                    url: 'https://www.salute.gov.it/new/it/campagna-di-comunicazione/campagna-di-comunicazione-2026-2027-la-vaccinazione-contro-linfluenza/',
                    type: 'official',
                    usedFor: 'Informazioni ufficiali e fasce prioritarie',
                    lastCheckedAt: '2026-11-25'
                }
            ]
        }
    ]
};

