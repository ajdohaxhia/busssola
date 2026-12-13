export interface BenefitCriterion {
    id: string
    title: string
    category: 'famiglia' | 'casa' | 'lavoro' | 'giovani' | 'disabilita' | 'energia'
    badge: string
    summary: string
    maxIsee?: number // max ISEE if applicable
    minChildren?: number // minimum minor or dependent children
    eligibleEmployment?: ('dipendente' | 'autonomo' | 'disoccupato' | 'pensionato' | 'studente')[]
    requiresRent?: boolean
    requiresDisability?: boolean
    requiresUnder3?: boolean
    requiresSingleParent?: boolean
    requiresAge18?: boolean
    amountEstimate: string
    whyApplies: string
    missingCheck: string
    officialEntity: string
    officialUrl: string
    guideUrl: string
    legalStatus: 'enacted' | 'temporary'
    applicabilityYear: string
}

export const BENEFITS_CATALOG: BenefitCriterion[] = [
    {
        id: 'assegno-unico',
        title: 'Assegno Unico e Universale (AUU)',
        category: 'famiglia',
        badge: 'Misura Universale',
        summary: 'Sostegno economico mensile per ogni figlio a carico dal 7° mese di gravidanza fino ai 21 anni (senza limite di età per figli con disabilità).',
        minChildren: 1,
        amountEstimate: 'Da 58,30€ a 203,80€ al mese per figlio minorenne: 203,80€ con ISEE fino a 17.468,51€, 58,30€ senza ISEE o oltre 46.582,71€. Più maggiorazioni.',
        whyApplies: 'Hai indicato la presenza di almeno un figlio a carico nel nucleo familiare.',
        missingCheck: 'Attestazione ISEE 2027 per ottenere l’importo massimo spettante (senza ISEE si riceve la quota minima).',
        officialEntity: 'INPS',
        officialUrl: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-unico-e-universale-per-i-figli-a-carico-55984.assegno-unico-e-universale-per-i-figli-a-carico.html',
        guideUrl: '/bonus-2027',
        legalStatus: 'enacted',
        applicabilityYear: '2026 (importi rivalutati)',
    },
    {
        id: 'carta-dedicata-a-te',
        title: 'Carta «Dedicata a Te» (Social Card)',
        category: 'famiglia',
        badge: 'Sostegno Spesa',
        summary: 'Carta prepagata per l’acquisto di beni alimentari di prima necessità (esclusi gli alcolici). Nel 2026 non copre più carburanti e trasporti.',
        maxIsee: 15000,
        amountEstimate: '500€ nel 2026 e altri 500€ nel 2027, per 1.000€ totali sul biennio, caricati sulla carta.',
        whyApplies: 'Il tuo nucleo ha un ISEE presunto entro i 15.000€ e conta almeno 3 componenti.',
        missingCheck: 'Nessuna domanda necessaria: l’INPS stila la graduatoria e il Comune pubblica gli elenchi dei beneficiari.',
        officialEntity: 'MASAF / INPS / Comuni',
        officialUrl: 'https://www.masaf.gov.it/focus-carta-dedicata-a-te-scadenze-utilizzo',
        guideUrl: '/novita/carta-dedicata-a-te-scadenza-primo-acquisto-dicembre-2026',
        legalStatus: 'temporary',
        applicabilityYear: '2026-2027',
    },
    {
        id: 'bonus-sociale-bollette',
        title: 'Bonus Sociale Elettrico, Gas e Idrico',
        category: 'energia',
        badge: 'Sconto Automatico',
        summary: 'Sconto diretto applicato mensilmente sulle fatture di luce, gas naturale e acqua per le famiglie a basso reddito.',
        maxIsee: 9796, // 20.000 with 4+ children
        amountEstimate: 'Sconto variabile da 150€ a oltre 400€ annui direttamente scalato dalle bollette.',
        whyApplies: 'Il tuo indicatore ISEE rientra nella soglia di disagio economico stabilita da ARERA dal 1° gennaio 2026 (fino a 9.796€, o fino a 20.000€ per famiglie con almeno 4 figli).',
        missingCheck: 'Compilazione della DSU ISEE: lo sconto si attiva in modo 100% automatico tramite il sistema SGAte.',
        officialEntity: 'ARERA / INPS / Acquirente Unico',
        officialUrl: 'https://www.arera.it/consumatori/bonus-sociale',
        guideUrl: '/moduli/modulo-23-bonus-isee',
        legalStatus: 'enacted',
        applicabilityYear: 'strutturale',
    },
    {
        id: 'bonus-asilo-nido',
        title: 'Bonus Asilo Nido e Supporto Domiciliare',
        category: 'famiglia',
        badge: 'Rimborso Rette',
        summary: 'Contributo economico per il pagamento delle rette di asili nido pubblici e privati autorizzati o per forme di supporto presso la propria abitazione.',
        requiresUnder3: true,
        maxIsee: 40000,
        amountEstimate: 'Fino a 3.600€ annui per i nati dal 1° gennaio 2024 con ISEE fino a 40.000€ (1.500€ oltre la soglia o senza ISEE); 3.000€, 2.500€ o 1.500€ per i nati prima del 2024 secondo l’ISEE.',
        whyApplies: 'Hai dichiarato la presenza di figli in fascia d’età per asilo nido (0-3 anni).',
        missingCheck: 'Fatture e ricevute di pagamento delle rette mensili quietanzate con tracciabilità.',
        officialEntity: 'INPS',
        officialUrl: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione-51105.bonus-asilo-nido-e-forme-di-supporto-presso-la-propria-abitazione.html',
        guideUrl: '/bonus-2027',
        legalStatus: 'enacted',
        applicabilityYear: 'strutturale',
    },
    {
        id: 'assegno-inclusione',
        title: 'Assegno di Inclusione (ADI)',
        category: 'lavoro',
        badge: 'Misura di Contrasto alla Povertà',
        summary: 'Sostegno economico e di inclusione sociale e lavorativa condizionato alla sottoscrizione del Patto di Attivazione Digitale (PAD).',
        maxIsee: 10140,
        eligibleEmployment: ['disoccupato', 'autonomo', 'dipendente'],
        amountEstimate: 'Fino a 500€/mese moltiplicato per la scala di equivalenza (fino a oltre 1.100€/mese con quota affitto).',
        whyApplies: 'ISEE inferiore a 10.140€ con presenza nel nucleo di minori, persone con disabilità o over 60.',
        missingCheck: 'Verifica del patrimonio immobiliare (non oltre 30.000€ escluso prima casa) e mobiliare (entro 6.000€ parametrati).',
        officialEntity: 'Ministero del Lavoro / INPS',
        officialUrl: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-di-inclusione-adi.html',
        guideUrl: '/modelli/assegno-inclusione',
        legalStatus: 'enacted',
        applicabilityYear: 'strutturale',
    },
    {
        id: 'supporto-formazione-lavoro',
        title: 'Supporto per la Formazione e il Lavoro (SFL)',
        category: 'lavoro',
        badge: 'Attivazione Lavorativa',
        summary: 'Indennità di 500€ mensili per persone occupabili tra i 18 e i 59 anni che partecipano a progetti di formazione e orientamento al lavoro.',
        maxIsee: 10140,
        eligibleEmployment: ['disoccupato'],
        amountEstimate: '500€ al mese per un massimo di 12 mensilità, prorogabili di altre 12 se alla scadenza è in corso un percorso di formazione.',
        whyApplies: 'Stato di disoccupazione e ISEE familiare non superiore a 10.140€ annui.',
        missingCheck: 'Iscrizione alla piattaforma SIISL e adesione formale a corsi o tirocini regionali.',
        officialEntity: 'Ministero del Lavoro / INPS',
        officialUrl: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.supporto-per-la-formazione-e-il-lavoro-sfl-.html',
        guideUrl: '/moduli/modulo-10-lavoro-disoccupazione',
        legalStatus: 'enacted',
        applicabilityYear: 'strutturale',
    },
    {
        id: 'detrazione-affitto-giovani',
        title: 'Detrazione IRPEF Canone Affitto Giovani Under 31',
        category: 'casa',
        badge: 'Agevolazione Fiscale',
        summary: 'Detrazione d’imposta del 20% sul canone di locazione stipulato per l’abitazione principale da giovani tra 20 e 31 anni non compiuti.',
        requiresRent: true,
        amountEstimate: 'Detrazione minima di 991,60€ fino a un massimo di 2.000€ all’anno per i primi 4 anni.',
        whyApplies: 'Contratto di affitto registrato ad uso abitazione principale per giovani con reddito complessivo fino a 15.493,71€.',
        missingCheck: 'Contratto regolarmente registrato presso l’Agenzia delle Entrate e residenza anagrafica nell’immobile.',
        officialEntity: 'Agenzia delle Entrate',
        officialUrl: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/detrazioni-canoni-locazione/scheda-informativa-detrazioni-canoni-locazione',
        guideUrl: '/moduli/modulo-13-casa-residenza',
        legalStatus: 'enacted',
        applicabilityYear: 'strutturale',
    },
    {
        id: 'carta-cultura-merito',
        title: 'Carta Cultura Giovani e Carta del Merito',
        category: 'giovani',
        badge: 'Bonus Neodiciottenni',
        summary: 'Buoni digitali elettronici per l’acquisto di libri, musica, biglietti per cinema, teatro, musei ed eventi culturali.',
        requiresAge18: true,
        amountEstimate: '500€ ciascuna (fino a 1.000€ cumulabili se si raggiungono entrambi i requisiti).',
        whyApplies: 'Presenza nel nucleo di giovani che hanno compiuto 18 anni o diplomati con votazione di 100/100.',
        missingCheck: 'SPID o CIE per registrarsi sulla piattaforma telematica del Ministero della Cultura.',
        officialEntity: 'Ministero della Cultura',
        officialUrl: 'https://cartegiovani.cultura.gov.it',
        guideUrl: '/moduli/modulo-22-universita-giovani',
        legalStatus: 'enacted',
        applicabilityYear: 'strutturale',
    },
    {
        id: 'legge-104-permessi',
        title: 'Tutele e Agevolazioni Legge 104 / Invalidità Civile',
        category: 'disabilita',
        badge: 'Tutele Caregiver e Disabilità',
        summary: '3 giorni di permesso mensile retribuito, congedo straordinario biennale, detrazioni per spese mediche e IVA agevolata al 4%.',
        requiresDisability: true,
        amountEstimate: 'Permessi lavorativi retribuiti al 100% dall’INPS e risparmi fiscali su ausili e veicoli.',
        whyApplies: 'Presenza nel nucleo di persone con riconoscimento di handicap grave (art. 3 c. 3 L. 104/92) o caregiver.',
        missingCheck: 'Verbale della commissione medica ASL/INPS attestante l’handicap in situazione di gravità.',
        officialEntity: 'INPS / Ministero del Lavoro',
        officialUrl: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50098.indennit-per-permessi-fruiti-dai-lavoratori-per-assistere-familiari-disabili-in-situazione-di-gravit-o-fruiti-dai-lavoratori-disabili.html',
        guideUrl: '/moduli/modulo-31-disabilita-legge-104',
        legalStatus: 'enacted',
        applicabilityYear: 'strutturale',
    },
]
