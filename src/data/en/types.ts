import type { CivicTemplate, Lesson, LifeHack, Module, OfficialLinkV2, Source } from '@/types'

export interface EnglishOfficialLinkOverlay {
    label?: string
    ente?: string
    useWhen: string
    beforeOpening: string[]
    warning?: string
}

export interface EnglishSourceOverlay {
    title: string
    organization: string
    usedFor: string
}

export interface EnglishLessonTranslation {
    id: string
    title: string
    seoTitle?: string
    seoDescription?: string
    audience: string[]
    mainEntity?: string
    summary: string
    synthesis?: string
    whatIsHappening?: string
    scenario?: string
    question?: string
    whenToDo?: string
    whereToDo?: string
    estimatedCosts?: string
    timeToComplete?: string
    practicalDisclaimer?: string
    prerequisites?: string[]
    whatToPrepare?: string[]
    whatYouNeed?: string[]
    steps?: string[]
    doNow?: string[]
    officialLinksV2?: EnglishOfficialLinkOverlay[]
    commonErrors?: string[]
    dontDo?: string[]
    ifYouHaveProblems?: string[]
    askHelpWhen?: string[]
    whoCanHelp?: string[]
    warningSigns?: string[]
    preserveEvidence?: string[]
    checklist?: string[]
    faqs?: { q: string; a: string }[]
    sources: EnglishSourceOverlay[]
    newcomersNote?: string
}

export interface ItalianOnlyLessonSummary {
    id: string
    title: string
    summary: string
    reason: string
}

export interface EnglishModuleTranslation {
    id: string
    title: string
    subtitle?: string
    description: string
    seoTitle: string
    seoDescription: string
    mainEntity?: string
    topProcedures?: string[]
    lessons: Record<string, EnglishLessonTranslation>
    italianOnlyLessons?: Record<string, ItalianOnlyLessonSummary>
    relatedTemplateSlugs?: string[]
}

export interface EnglishTipTranslation {
    slug: string
    title: string
    summary: string
    benefit: string
    whyUseful: string
    steps: string[]
    whatYouNeed: string[]
    commonErrors: string[]
    limitations: string[]
}

export function mergeTipWithEnglish(base: LifeHack, overlay: EnglishTipTranslation): LifeHack {
    return {
        ...base,
        slug: overlay.slug,
        title: overlay.title,
        summary: overlay.summary,
        benefit: overlay.benefit,
        whyUseful: overlay.whyUseful,
        steps: overlay.steps,
        whatYouNeed: overlay.whatYouNeed,
        commonErrors: overlay.commonErrors,
        limitations: overlay.limitations,
    }
}

export interface EnglishTemplateTranslation {
    slug: string
    title: string
    shortTitle: string
    summary: string
    whenToUse: string
    officialEntity: string
    disclaimer: string
    documents: string[]
    steps: string[]
    dontForget: string[]
    sources: { title: string; organization: string }[]
    courtesyOfficeNote?: string
}

export const EN_OFFICIAL_SOURCE_LABELS: Record<string, { name: string; ente: string }> = {
    spidHome: { name: 'SPID — Public Digital Identity System (in Italian)', ente: 'AgID' },
    spidHelpdesk: { name: 'SPID HelpDesk (in Italian)', ente: 'AgID' },
    spidAssistenzaIdp: { name: 'SPID Identity Provider Support (in Italian)', ente: 'AgID' },
    anprResidenza: { name: 'ANPR — Change of residence (in Italian)', ente: 'Ministry of the Interior / ANPR' },
    cieHome: { name: 'CIE Portal — Electronic Identity Card (in Italian)', ente: 'Ministry of the Interior' },
    cieRecuperoPuk: { name: 'CIE — PUK recovery (in Italian)', ente: 'Ministry of the Interior' },
    pagopaComePagare: { name: 'How to pay with pagoPA (in Italian)', ente: 'pagoPA S.p.A.' },
    pagopaPhishing: { name: 'Avoiding pagoPA phishing scams (in Italian)', ente: 'pagoPA S.p.A.' },
    appIo: { name: 'IO App (in Italian)', ente: 'pagoPA S.p.A.' },
    passaportoPolizia: { name: 'Passport — Polizia di Stato (in Italian)', ente: 'Polizia di Stato' },
    pecAgid: { name: 'PEC — Certified Email (in Italian)', ente: 'AgID' },
    fseSalute: { name: 'Electronic Health Record — FSE (in Italian)', ente: 'Ministry of Health' },
    permessoSoggiorno: { name: 'Residence permits — Titoli di soggiorno (in Italian)', ente: 'Ministry of the Interior' },
    cittadinanzaInterno: { name: 'Citizenship — Cittadinanza (in Italian)', ente: 'Ministry of the Interior' },
    emergenza112: { name: '112 Emergency Number', ente: 'Italian State' },
    commissariatoPs: { name: 'Commissariato di PS Online (in Italian)', ente: 'Polizia di Stato' },
    psDenunceWeb: { name: 'Polizia di Stato — Online Reports (in Italian)', ente: 'Polizia di Stato' },
    anprHome: { name: 'ANPR — National Resident Population Register (in Italian)', ente: 'Ministry of the Interior' },
    adeHome: { name: 'Agenzia delle Entrate — Official Portal (in Italian)', ente: 'Agenzia delle Entrate' },
    adeCfTs: { name: 'Codice Fiscale & Tessera Sanitaria (in Italian)', ente: 'Agenzia delle Entrate' },
    adeVisuraCatastale: { name: 'Visura catastale online (in Italian)', ente: 'Agenzia delle Entrate' },
    adeVolturaCatastale: { name: 'Voltura catastale Web (in Italian)', ente: 'Agenzia delle Entrate' },
    mefImu: { name: 'IMU Property Tax — National Framework (in Italian)', ente: 'Ministry of Economy and Finance (MEF)' },
    maseRiscaldamentoZonaD2026: { name: 'MASE — Heating Season & Climate Zones (in Italian)', ente: 'Ministry of the Environment and Energy Security (MASE)' },
    eneaEfficienzaEnergetica: { name: 'ENEA — Household Heating & Energy Saving Guide (in Italian)', ente: 'ENEA' },
    cedolareSeccaAde: { name: 'Cedolare secca on Residential Leases (in Italian)', ente: 'Agenzia delle Entrate' },
    areraBonusCome: { name: 'ARERA — Social Utility Bonuses Guide (in Italian)', ente: 'ARERA' },
    saluteVaccinazioneAutunno2026: { name: 'Flu & COVID-19 Vaccination Campaign (in Italian)', ente: 'Ministry of Health' },
    inpsHome: { name: 'INPS — Official Portal (in Italian)', ente: 'INPS' },
    invaliditaInps: { name: 'INPS — Civil Disability Claim & Medical Assessment (in Italian)', ente: 'INPS' },
    inpsAdiScheda: { name: 'INPS — Assegno di Inclusione (ADI) (in Italian)', ente: 'INPS' },
    inpsMsg4115: { name: 'INPS Message No. 4115/2026 — Disability Reform (in Italian)', ente: 'INPS' },
    inpsPermessi104: { name: 'INPS — Law 104/1992 Care Leave (in Italian)', ente: 'INPS' },
    inpsTipiIsee: { name: 'INPS — Types of ISEE (in Italian)', ente: 'INPS' },
    inpsPortaleIsee: { name: 'INPS — Single ISEE Portal (in Italian)', ente: 'INPS' },
    inpsTfr: { name: 'INPS — TFS/TFR Severance Pay (in Italian)', ente: 'INPS' },
    poliziaStatoDanneggiamento: { name: 'Polizia di Stato — Online Reports (in Italian)', ente: 'Polizia di Stato' },
    inpsElencoPatronati: { name: 'INPS — Approved Patronati Directory (in Italian)', ente: 'INPS' },
    inpsCertificatiMalattia: { name: 'INPS — Sick Leave Certificates Consultation (in Italian)', ente: 'INPS' },
    inpsDisColl: { name: 'INPS — DIS-COLL Unemployment Benefit Sheet (in Italian)', ente: 'INPS' },
    inpsFascicoloPrevidenziale: { name: 'INPS — Citizens’ Social Security File (in Italian)', ente: 'INPS' },
    inpsMessaggio3649Arretrati2026: { name: 'INPS Message No. 3649 — Tax-Free Allowance & Opt-Out (in Italian)', ente: 'INPS' },
    naspiServizio: { name: 'NASpI — Monthly Unemployment Benefit Sheet (in Italian)', ente: 'INPS' },
    naspiDomanda: { name: 'NASpI — How to Apply (in Italian)', ente: 'INPS' },
    naspiCom: { name: 'NASpI-COM — Reporting Changes (in Italian)', ente: 'INPS' },
    lavoroNaspi: { name: 'Ministry of Labour — NASpI Focus (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    siislPortale: { name: 'SIISL, social and labour inclusion platform (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    politicheAttiveLavoro: { name: 'Active labour policies portal (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    dimissioniLavoro: { name: 'Online Resignation Service (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    cnelArchivioContratti: { name: 'CNEL — National Collective Agreements (CCNL) Archive (in Italian)', ente: 'CNEL' },
    lavoroTirocini: { name: 'Ministry of Labour — Extracurricular Internships (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    inlRichiestaIntervento: { name: 'INL — Inspection & Labour Complaint Form (in Italian)', ente: 'National Labour Inspectorate (INL)' },
    inlPatenteCrediti: { name: 'INL — Construction Credit-Based Licence Focus (in Italian)', ente: 'National Labour Inspectorate (INL)' },
    inlPortaleServizi: { name: 'INL Online Services Portal (in Italian)', ente: 'National Labour Inspectorate (INL)' },
    certAgidHome: { name: 'CERT-AGID — Security Alerts and Advisories (in Italian)', ente: 'AgID' },
    poliziaPostaleQuishing2026: { name: 'Polizia Postale — Alerts on Quishing and Forged QR Codes (in Italian)', ente: 'Polizia Postale' },
    certAgidMalwareMirax2026: { name: 'CERT-AgID — Mirax Android Malware via Fake Agenzia delle Entrate Domain and Fake IO App Update (in Italian)', ente: 'CERT-AgID' },
    adeAvvisoFalsaPecIrap2026: { name: 'Agenzia delle Entrate — Alert of 23 November 2026: Fake PEC Campaign for IRAP Refunds (in Italian)', ente: 'Agenzia delle Entrate' },
    aderAvvisoFalsePec2026: { name: 'Agenzia delle Entrate-Riscossione — Alert of 10 November 2026: Watch Out for Fake PECs and Official @pec.agenziariscossione.gov.it Domain (in Italian)', ente: 'Agenzia delle Entrate-Riscossione' },
    adeAvvisoPhishingCie2026: { name: 'Agenzia delle Entrate — Alert of 27 November 2026: Phishing via Fake CIE Level 2 Login (in Italian)', ente: 'Agenzia delle Entrate' },
    certAgidClickFixOlympic2026: { name: 'CERT-AgID — ClickFix Technique on Fake Cloudflare Check Spreading Olympic 0.1.0 RAT (in Italian)', ente: 'CERT-AgID' },
    certAgidSintesiNov2127: { name: 'CERT-AgID — Weekly Summary of Malicious Campaigns 21–27 November 2026 (129 Campaigns) (in Italian)', ente: 'CERT-AgID' },
    abfHome: { name: 'ABF — Banking and Financial Ombudsman (in Italian)', ente: 'Bank of Italy (Banca d’Italia)' },
    bancaItaliaSicurezza: { name: 'Bank of Italy — Payment Security (in Italian)', ente: 'Bank of Italy (Banca d’Italia)' },
    consobTruffe: { name: 'CONSOB — Watch Out for Scams (in Italian)', ente: 'CONSOB' },
    certfinHome: { name: 'CERTFin — Financial Security and Fraud Prevention (in Italian)', ente: 'ABI / Bank of Italy' },
    paypalRisoluzioni: { name: 'PayPal Resolution Centre (in Italian)', ente: 'PayPal' },
    psSegnalaOnline: { name: 'Report Online — Commissariato di PS Online (in Italian)', ente: 'Polizia di Stato' },
    lavoroIseeFamiglie: { name: 'New ISEE for Family & Inclusion Benefits (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    lavoroIseeDsu2026: { name: 'ISEE DSU 2026 — Forms & Instructions (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    lavoroIseePagina: { name: 'ISEE — Official Overview Sheet (in Italian)', ente: 'Ministry of Labour and Social Policies' },
    inpsIsee: { name: 'Precompiled ISEE Portal (in Italian)', ente: 'INPS' },
    inpsIseeValoreCs: { name: 'INPS Press Release: New ISEE 2026 Rules (in Italian)', ente: 'INPS' },
    inpsAuuNews2026: { name: 'Assegno Unico 2026: Continuity & Updated Rates (in Italian)', ente: 'INPS' },
    inpsAuuScheda: { name: 'Assegno Unico e Universale (Child Allowance) Sheet (in Italian)', ente: 'INPS' },
    inpsAdi: { name: 'Assegno di Inclusione — ADI (in Italian)', ente: 'INPS' },
    inpsCartaAcquisti: { name: 'Carta Acquisti (in Italian)', ente: 'INPS / Ministry of Economy and Finance' },
    inpsSfl: { name: 'Support for Training and Employment — SFL (in Italian)', ente: 'INPS' },
    areraBonusSoglia2026: { name: 'Social Utility Bonuses: €9,796 ISEE Threshold (in Italian)', ente: 'ARERA' },
    ade730: { name: 'Precompiled 730 Tax Return (in Italian)', ente: 'Agenzia delle Entrate' },
    ade730Calendario: { name: '2026 Precompiled Return Calendar (in Italian)', ente: 'Agenzia delle Entrate' },
    ade730Quando: { name: 'When and How to File Modello 730 (in Italian)', ente: 'Agenzia delle Entrate' },
    adePrecompilata2026: { name: 'The 2026 Precompiled Tax Return (in Italian)', ente: 'Agenzia delle Entrate' },
    adeCassettoFiscale: { name: 'Cassetto Fiscale — Online Tax Drawer (in Italian)', ente: 'Agenzia delle Entrate' },
    adePrenotazione: { name: 'Agenzia delle Entrate Appointment Booking (in Italian)', ente: 'Agenzia delle Entrate' },
    adeSecondoAcconto2026: { name: 'Income Tax Second Instalment & Deadlines (in Italian)', ente: 'Agenzia delle Entrate' },
    adeF24Versamenti: { name: 'F24 — How to Make Tax Payments (in Italian)', ente: 'Agenzia delle Entrate' },
    adeAa9Piva: { name: 'Individual VAT Registration — Form AA9/12 (in Italian)', ente: 'Agenzia delle Entrate' },
    adeAprirePiva: { name: 'How to Open a Partita IVA (in Italian)', ente: 'Agenzia delle Entrate' },
    adeForfettario: { name: 'Flat-Rate Regime (Regime Forfetario) — Requirements (in Italian)', ente: 'Agenzia delle Entrate' },
    adeIvaIscrizione: { name: 'VAT Registration & Commencement Notice (in Italian)', ente: 'Agenzia delle Entrate' },
    adeConcordatoPreventivo2026: { name: 'Two-Year Preventive Tax Settlement — CPB (in Italian)', ente: 'Agenzia delle Entrate' },
    adeFatturaElettronica1102026: { name: 'E-Invoicing Technical Specs v. 1.10 (in Italian)', ente: 'Agenzia delle Entrate' },
    adeFatturaElettronicaArea: { name: 'E-Invoicing & Interchange System (SdI) Hub (in Italian)', ente: 'Agenzia delle Entrate' },
    adeRateizzazione: { name: 'How to Apply for Tax Bill Instalments (in Italian)', ente: 'Agenzia delle Entrate' },
    adeRottamazioneQuinquies: { name: 'Rottamazione-quinquies Tax Settlement Scheme (in Italian)', ente: 'Agenzia delle Entrate' },
    adeSitoAder: { name: 'Services on the AdER Tax Collection Portal (in Italian)', ente: 'Agenzia delle Entrate' },
    adeSituazioneDebitoria: { name: 'Request Payment Records or Debt Information (in Italian)', ente: 'Agenzia delle Entrate' },
    adeSuccessioneCome: { name: 'Inheritance Tax Return — How and When (in Italian)', ente: 'Agenzia delle Entrate' },
    adeSuccessioneImposte: { name: 'Inheritance Tax Return — How to Pay Taxes (in Italian)', ente: 'Agenzia delle Entrate' },
    aderHome: { name: 'Agenzia delle Entrate-Riscossione Portal (in Italian)', ente: 'Agenzia delle Entrate-Riscossione (AdER)' },
    aderAnnullamento: { name: 'Tax Bill Cancellation — Sgravio & Self-Correction (in Italian)', ente: 'Agenzia delle Entrate-Riscossione (AdER)' },
    aderGuidaCartella: { name: 'Official Guide to Italian Tax Demand Notices (in Italian)', ente: 'Agenzia delle Entrate-Riscossione (AdER)' },
    aderProssimeScadenze2026: { name: 'AdER — Upcoming Rottamazione Deadlines (in Italian)', ente: 'Agenzia delle Entrate-Riscossione (AdER)' },
    aderRottamazioneQuinquies: { name: 'Rottamazione-quinquies — Info & Deadlines (in Italian)', ente: 'Agenzia delle Entrate-Riscossione (AdER)' },
    corteCassazioneHome: { name: 'Supreme Court of Cassation Official Portal (in Italian)', ente: 'Supreme Court of Cassation' },
    giustiziaTributariaPortale: { name: 'Tax Justice Portal — Tax Courts & Litigation (in Italian)', ente: 'MEF — Tax Justice' },
    delegaInps: { name: 'INPS Digital Identity Delegation (in Italian)', ente: 'INPS' },
    fiscoOggiRottamazioni30Nov2026: { name: 'FiscoOggi — 30 November Rottamazione Deadlines (in Italian)', ente: 'Agenzia delle Entrate — FiscoOggi' },
    inpsApeSocialeCs2026: { name: 'INPS Press Release — APE Sociale Extension (in Italian)', ente: 'INPS' },
    inpsApeSocialeMsg128: { name: 'INPS Message No. 128/2026 — APE Sociale (in Italian)', ente: 'INPS' },
    inpsCedolinoPensioneProcedura: { name: 'INPS — Online Pension Payslip Service (in Italian)', ente: 'INPS' },
    inpsEstrattoConto: { name: 'Contributions Record (Estratto Conto Contributivo) (in Italian)', ente: 'INPS' },
    inpsMessaggio3801Send2026: { name: 'INPS Message No. 3801/2026 — SEND Notifications for Overpayments (in Italian)', ente: 'INPS' },
    inpsMessaggio3900Ricongiunzione2026: { name: 'INPS Message No. 3900/2026 — Aggregation with Professional Funds (in Italian)', ente: 'INPS' },
    inpsPensioneAnticipata: { name: 'Early Retirement Pension Sheet (in Italian)', ente: 'INPS' },
    inpsPensioneVecchiaia: { name: 'Old-Age State Pension Sheet (in Italian)', ente: 'INPS' },
    inpsRicostituzione: { name: 'Pension Recalculation (Ricostituzione) (in Italian)', ente: 'INPS' },
    inpsRiscatti: { name: 'Contribution Aggregation & Degree Buyback (Riscatti) (in Italian)', ente: 'INPS' },
    mefFederalismoFiscaleImu2026: { name: 'MEF Fiscal Federalism Portal — Municipal IMU Rates (in Italian)', ente: 'Department of Finance / MEF' },
    pagopaHome: { name: 'pagoPA Official Portal (in Italian)', ente: 'pagoPA S.p.A.' },
    registroImpreseVisura: { name: 'Chamber of Commerce Official Company Extract (in Italian)', ente: 'InfoCamere / Business Register' },
    adeConsultazioneImmobili: { name: 'Personal Property Cadastral Consultation, Maps & Floor Plans (in Italian)', ente: 'Agenzia delle Entrate' },
    sendNotificheDigitali: { name: 'SEND — Public Digital Notification Service (in Italian)', ente: 'PagoPA S.p.A.' },
    acnHome: { name: 'ACN — National Cybersecurity Agency (in Italian)', ente: 'ACN' },
    adeDuplicatoTsCf: { name: 'Duplicate Health Card / Codice Fiscale (in Italian)', ente: 'Agenzia delle Entrate' },
    adeFocusPhishingElenco: { name: 'Agenzia delle Entrate — Phishing Focus: Full Reports & Alerts (in Italian)', ente: 'Agenzia delle Entrate' },
    anprCertificati: { name: 'ANPR — Civil Registry Certificates Online (in Italian)', ente: 'Ministry of the Interior / ANPR' },
    antiviolenza1522: { name: '1522 — Anti-Violence and Stalking Helpline (in Italian)', ente: 'Department for Equal Opportunities' },
    antiviolenza1522Mappa: { name: '1522 — Official Map of Anti-Violence Centres & Shelters (in Italian)', ente: 'Department for Equal Opportunities' },
    antiviolenza1522Portale: { name: '1522 — Official Portal & 24/7 Anonymous Chat for Violence & Stalking', ente: 'Department for Equal Opportunities' },
    appIoDocumenti: { name: 'App IO — Digital Wallet and Documents (in Italian)', ente: 'PagoPA S.p.A.' },
    areraConciliazione: { name: 'ARERA Conciliation Service (in Italian)', ente: 'ARERA' },
    areraReclami: { name: 'Energy and Environment Consumer Desk — Complaints & Conciliation (in Italian)', ente: 'ARERA' },
    areraSwitchingElettricita: { name: 'ARERA — Switching Electricity Supplier (in Italian)', ente: 'ARERA' },
    areraSwitchingGas: { name: 'ARERA — Switching Gas Supplier (in Italian)', ente: 'ARERA' },
    bancaItaliaArbitroBancario: { name: 'Financial Banking Ombudsman (ABF) — Banking & Fraud Disputes (in Italian)', ente: 'Bank of Italy' },
    certAgidMintsloaderPec2026: { name: 'CERT-AGID — MintsLoader Malware Alert via Compromised PEC (in Italian)', ente: 'AgID' },
    certAgidPhishingAci2026: { name: 'CERT-AGID — Car Tax (Bollo ACI) Phishing & Smishing Alert (in Italian)', ente: 'AgID' },
    cieIdApp: { name: 'CieID Mobile App', ente: 'Ministry of the Interior' },
    ciePinPuk: { name: 'CIE — PIN and PUK Security Codes', ente: 'Ministry of the Interior' },
    daitAire: { name: 'AIRE Registration & Voting Rights Abroad (in Italian)', ente: 'Ministry of the Interior — DAIT' },
    direCentriAntiviolenza: { name: 'D.i.Re — Women’s Network Against Violence: Centres Directory (in Italian)', ente: 'Associazione D.i.Re' },
    dpoAntiviolenza1522: { name: 'Department for Equal Opportunities — 1522 Sheet & Multilingual Notices (in Italian)', ente: 'Presidency of the Council of Ministers — DPO' },
    dpoProtocolloAbiViolenzaEconomica: { name: 'DPO & ABI — Protocol Against Economic Violence & Financial Inclusion (in Italian)', ente: 'DPO / ABI' },
    dpoSostegnoEconomicoViolenza: { name: 'DPO — Economic Support for Victims: Reddito di Libertà & Microcredit (in Italian)', ente: 'Presidency of the Council of Ministers — DPO' },
    emergenzaInfanzia114: { name: '114 Childhood Emergency Helpline (in Italian)', ente: 'Ministry for Family, Birth Rate & Equal Opportunities' },
    esteriAire: { name: 'Register of Italians Resident Abroad — AIRE (in Italian)', ente: 'Ministry of Foreign Affairs' },
    esteriVoto: { name: 'Voting Abroad — Parliamentary Elections and Referendums (in Italian)', ente: 'Ministry of Foreign Affairs' },
    garanteDeepfake2026: { name: 'Garante Privacy — Orders on Deepfakes and AI (in Italian)', ente: 'Italian Data Protection Authority' },
    garanteModulistica: { name: 'Garante Privacy — Forms and Online Services (in Italian)', ente: 'Italian Data Protection Authority' },
    garanteReclamo: { name: 'Garante Privacy — Formal GDPR Complaint (in Italian)', ente: 'Italian Data Protection Authority' },
    garanteRevengePorn: { name: 'Garante Privacy — Non-Consensual Intimate Images (Revenge Porn) (in Italian)', ente: 'Italian Data Protection Authority' },
    giustiziaHome: { name: 'Ministry of Justice (in Italian)', ente: 'Ministry of Justice' },
    giustiziaMediazione: { name: 'Civil Mediation Bodies — Official Register (in Italian)', ente: 'Ministry of Justice' },
    giustiziaMediazionePortale: { name: 'Civil Mediation Portal (in Italian)', ente: 'Ministry of Justice' },
    giustiziaPatrocinio: { name: 'Legal Aid (Patrocinio a spese dello Stato) in Civil Proceedings (in Italian)', ente: 'Ministry of Justice' },
    giustiziaPatrocinioPenale: { name: 'Legal Aid in Criminal Proceedings — Income Waiver for Victims (in Italian)', ente: 'Ministry of Justice' },
    inpaHome: { name: 'inPA — Single Public Recruitment Portal (in Italian)', ente: 'Department for Public Administration' },
    inpsBonusMamme2026: { name: 'INPS — Circular No. 106 & Message No. 3343 (Working Mothers Bonus 2026) (in Italian)', ente: 'INPS' },
    inpsCartaEuropeaDisabilita: { name: 'European Disability Card — Italy (in Italian)', ente: 'INPS' },
    inpsCongedoParentale: { name: 'Parental Leave Allowance for Employees (in Italian)', ente: 'INPS' },
    inpsCongedoPaternita: { name: 'Mandatory Paternity Leave (in Italian)', ente: 'INPS' },
    inpsDisabilitaProgetti: { name: 'INPS — Disability and European Disability Card (in Italian)', ente: 'INPS' },
    internoQuestoNonEAmore2026: { name: 'Polizia di Stato / Interior Ministry — “...questo NON è AMORE”, Warning Order & YouPol (in Italian)', ente: 'Ministry of the Interior / Polizia di Stato' },
    microcreditoDiLiberta: { name: 'Microcredito di Libertà — National Fund for Women’s Autonomy (in Italian)', ente: 'Ente Nazionale per il Microcredito / DPO' },
    psTruffaBallerina2026: { name: 'Polizia Postale — WhatsApp Account Hijacking & Fake Competitions Alert (in Italian)', ente: 'Polizia di Stato' },
    registroOpposizioni: { name: 'Public Opt-Out Register (Registro delle Opposizioni) — Telemarketing Block (in Italian)', ente: 'Ministry of Enterprises and Made in Italy' },
    saluteAnimaliIR: { name: 'National Identification & Registration System for Operators and Animals (I&R) (in Italian)', ente: 'Ministry of Health' },
    saluteDat: { name: 'Advance Healthcare Directives — Living Wills (DAT) (in Italian)', ente: 'Ministry of Health' },
    saluteDatBanca: { name: 'National DAT Living-Will Database (in Italian)', ente: 'Ministry of Health' },
    saluteDatFaq: { name: 'FAQ — Advance Healthcare Directives (DAT) (in Italian)', ente: 'Ministry of Health' },
    inpsCartaDedicata2627: { name: 'INPS — “Dedicata a te” Card: how it works 2026-2027 (in Italian)', ente: 'INPS' },
    masafCartaDedicata2627: { name: 'Ministry of Agriculture — “Dedicata a te” Card, Food Fund 2026 and 2027 (in Italian)', ente: 'MASAF' },
    posteCartaDedicataATe: { name: 'Poste Italiane — “Dedicata a te” Card: use, balance and loss (in Italian)', ente: 'Poste Italiane' },
    adeRavvedimentoRegolarizzare: { name: 'Voluntary Correction of Late Tax Payments (Ravvedimento) (in Italian)', ente: 'Agenzia delle Entrate' },
    adeRedditiTardivo2026: { name: 'Corrective, Supplementary and Late Redditi Returns (in Italian)', ente: 'Agenzia delle Entrate' },
    inpsSegnalazioneContributiva: { name: 'INPS — Reporting Errors in Your Contribution Record (in Italian)', ente: 'INPS' },
    inpsRicorsiAmministrativi: { name: 'INPS — Administrative Appeals (in Italian)', ente: 'INPS' },
    adeTesseraSanitaria: { name: 'Agenzia delle Entrate — The Health Card (in Italian)', ente: 'Agenzia delle Entrate' },
    sistemaTsDuplicato: { name: 'Health Card System — Request a Duplicate (in Italian)', ente: 'Ministry of Economy and Finance (Health Card System)' },
    posteRaccomandata: { name: 'Poste Italiane — Registered Mail (in Italian)', ente: 'Poste Italiane' },
    posteCercaSpedizioni: { name: 'Poste Italiane — Track a Shipment (in Italian)', ente: 'Poste Italiane' },
    posteReclami: { name: 'Poste Italiane — Complaints (in Italian)', ente: 'Poste Italiane' },
    posteIdFaq: { name: 'Poste Italiane — PosteID Frequently Asked Questions (in Italian)', ente: 'Poste Italiane' },
    posteSicurezzaOnline: { name: 'Poste Italiane — Online Safety (in Italian)', ente: 'Poste Italiane' },
    paypalProtezioneAcquisti: { name: 'PayPal — Buyer Protection Terms (in Italian)', ente: 'PayPal' },
    mitAccessoAbitazione: { name: 'Ministry of Infrastructure — Housing Support Measures (in Italian)', ente: 'Ministry of Infrastructure and Transport' },
    adeRegistrazioneContratto: { name: 'Agenzia delle Entrate — Registering a New Rental Contract (in Italian)', ente: 'Agenzia delle Entrate' },
    posteIdAccesso: { name: 'PosteID — Sign-in and Credential Recovery (in Italian)', ente: 'Poste Italiane' },
    ueTeamSoggiorni: { name: 'Your Europe — Healthcare During a Temporary Stay (EHIC)', ente: 'European Union' },
    agidFirmaQualificata: { name: 'AgID — Qualified Electronic Signature (in Italian)', ente: 'AgID' },
    areraBonusRifiuti: { name: 'ARERA — Waste Tax Social Discount: Requirements and 25% Reduction (in Italian)', ente: 'ARERA' },
    inpsBonusPsicologoScheda: { name: 'INPS — Psychologist Bonus: Service Page (in Italian)', ente: 'INPS' },
    poliziaPermessoCosti: { name: 'State Police — Residence Permit: How, Where and Cost (in Italian)', ente: 'Polizia di Stato' },
    appleAnnullaAbbonamento: { name: 'Cancel an Apple Subscription (in Italian)', ente: 'Apple' },
    appleRimborsi: { name: 'Request a Refund from Apple (in Italian)', ente: 'Apple' },
    googlePlayAbbonamenti: { name: 'Cancel a Google Play Subscription (in Italian)', ente: 'Google' },
    garantePhishing: { name: 'Phishing: How to Protect Yourself (in Italian)', ente: 'Italian Data Protection Authority' },
    googleAccountCompromesso: { name: 'Secure a Compromised Google Account (in Italian)', ente: 'Google' },
    microsoftAccountCompromesso: { name: 'Recover a Compromised Microsoft Account (in Italian)', ente: 'Microsoft' },
    inpsTutorialNaspiRicevuta: { name: 'Tutorial: Checking Your NASpI Application (PDF, in Italian)', ente: 'INPS' },
    adeVerificaPiva: { name: 'VAT Number Check (in Italian)', ente: 'Agenzia delle Entrate' },
    bdiGuidaPagamentiOnline: { name: 'E-commerce Payments in Plain Words (PDF, in Italian)', ente: 'Bank of Italy' },
    appleSalvaPdf: { name: 'Save a Web Page as PDF on iPhone (in Italian)', ente: 'Apple' },
    googleChromeStampa: { name: 'Print and Save as PDF from Chrome (in Italian)', ente: 'Google' },
    sinacAnagrafeAnimali: { name: 'SINAC — National Companion Animal Database (in Italian)', ente: 'Ministry of Health' },
    poliziaControllaPermesso: { name: 'State Police — Check Your Residence Permit Online (in Italian)', ente: 'Polizia di Stato' },
}

export type LocalizedLesson = Lesson & {
    seoTitle?: string
    seoDescription?: string
    newcomersNote?: string
}

export function mergeModuleWithEnglish(base: Module, overlay: EnglishModuleTranslation): Module {
    return {
        ...base,
        title: overlay.title,
        subtitle: overlay.subtitle ?? base.subtitle,
        description: overlay.description,
        mainEntity: overlay.mainEntity ?? base.mainEntity,
        topProcedures: overlay.topProcedures ?? base.topProcedures,
    }
}

export function mergeLessonWithEnglish(base: Lesson, overlay: EnglishLessonTranslation): LocalizedLesson {
    const officialLinksV2: OfficialLinkV2[] | undefined =
        base.officialLinksV2 && overlay.officialLinksV2
            ? base.officialLinksV2.map((ol, i) => {
                const ov = overlay.officialLinksV2?.[i]
                if (!ov) return ol
                return {
                    ...ol,
                    ...(ov.label ? { label: ov.label } : {}),
                    ...(ov.ente ? { ente: ov.ente } : {}),
                    useWhen: ov.useWhen,
                    beforeOpening: ov.beforeOpening,
                    ...(ov.warning !== undefined ? { warning: ov.warning } : {}),
                }
            })
            : base.officialLinksV2

    const sources: Source[] = base.sources.map((src, i) => {
        const ov = overlay.sources[i]
        if (!ov) return src
        return {
            ...src,
            title: ov.title,
            organization: ov.organization,
            usedFor: ov.usedFor,
        }
    })

    return {
        ...base,
        title: overlay.title,
        seoTitle: overlay.seoTitle,
        seoDescription: overlay.seoDescription,
        audience: overlay.audience as Lesson['audience'],
        mainEntity: overlay.mainEntity ?? base.mainEntity,
        summary: overlay.summary,
        synthesis: overlay.synthesis ?? base.synthesis,
        whatIsHappening: overlay.whatIsHappening ?? base.whatIsHappening,
        scenario: overlay.scenario ?? base.scenario,
        question: overlay.question ?? base.question,
        whenToDo: overlay.whenToDo ?? base.whenToDo,
        whereToDo: overlay.whereToDo ?? base.whereToDo,
        estimatedCosts: overlay.estimatedCosts ?? base.estimatedCosts,
        timeToComplete: overlay.timeToComplete ?? base.timeToComplete,
        practicalDisclaimer: overlay.practicalDisclaimer ?? base.practicalDisclaimer,
        prerequisites: overlay.prerequisites ?? base.prerequisites,
        whatToPrepare: overlay.whatToPrepare ?? base.whatToPrepare,
        whatYouNeed: overlay.whatYouNeed ?? base.whatYouNeed,
        steps: overlay.steps ?? base.steps,
        doNow: overlay.doNow ?? base.doNow,
        officialLinksV2,
        commonErrors: overlay.commonErrors ?? base.commonErrors,
        dontDo: overlay.dontDo ?? base.dontDo,
        ifYouHaveProblems: overlay.ifYouHaveProblems ?? base.ifYouHaveProblems,
        askHelpWhen: overlay.askHelpWhen ?? base.askHelpWhen,
        whoCanHelp: overlay.whoCanHelp ?? base.whoCanHelp,
        warningSigns: overlay.warningSigns ?? base.warningSigns,
        preserveEvidence: overlay.preserveEvidence ?? base.preserveEvidence,
        checklist: overlay.checklist ?? base.checklist,
        faqs: overlay.faqs ?? base.faqs,
        sources,
        newcomersNote: overlay.newcomersNote,
    }
}

export function mergeTemplateWithEnglish(
    base: CivicTemplate,
    overlay: EnglishTemplateTranslation,
): CivicTemplate & { courtesyOfficeNote?: string } {
    return {
        ...base,
        title: overlay.title,
        shortTitle: overlay.shortTitle,
        summary: overlay.summary,
        whenToUse: overlay.whenToUse,
        officialEntity: overlay.officialEntity,
        disclaimer: overlay.disclaimer,
        documents: overlay.documents,
        steps: overlay.steps,
        dontForget: overlay.dontForget,
        sources: base.sources.map((src, i) => {
            const ov = overlay.sources[i]
            return ov ? { ...src, title: ov.title, organization: ov.organization } : src
        }),
        courtesyOfficeNote: overlay.courtesyOfficeNote,
    }
}
