import type { CivicTemplate, Lesson, Module, OfficialLinkV2, Source } from '@/types'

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
    inpsElencoPatronati: { name: 'INPS — Approved Patronati Directory (in Italian)', ente: 'INPS' },
    inpsCertificatiMalattia: { name: 'INPS — Sick Leave Certificates Consultation (in Italian)', ente: 'INPS' },
    inpsDisColl: { name: 'INPS — DIS-COLL Unemployment Benefit Sheet (in Italian)', ente: 'INPS' },
    inpsFascicoloPrevidenziale: { name: 'INPS — Citizens’ Social Security File (in Italian)', ente: 'INPS' },
    inpsMessaggio3649Arretrati2026: { name: 'INPS Message No. 3649 — Tax-Free Allowance & Opt-Out (in Italian)', ente: 'INPS' },
    naspiServizio: { name: 'NASpI — Monthly Unemployment Benefit Sheet (in Italian)', ente: 'INPS' },
    naspiDomanda: { name: 'NASpI — How to Apply (in Italian)', ente: 'INPS' },
    naspiCom: { name: 'NASpI-COM — Reporting Changes (in Italian)', ente: 'INPS' },
    lavoroNaspi: { name: 'Ministry of Labour — NASpI Focus (in Italian)', ente: 'Ministry of Labour and Social Policies' },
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
