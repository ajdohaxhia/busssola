import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_29: EnglishModuleTranslation = {
    id: 'modulo-29-partita-iva-forfettario',
    title: 'Self-Employment, Partita IVA & Flat-Tax Regime',
    subtitle: 'Opening or closing a Partita IVA, Regime Forfetario basics, F24 payments & electronic invoicing',
    description:
        'Step-by-step guides on opening, updating or closing an Italian VAT number (Partita IVA), understanding the flat-rate Regime Forfetario, paying F24 online, registering with INPS Gestione Separata and e-invoicing updates.',
    seoTitle: 'Italian Partita IVA & Regime Forfetario: Opening, F24 & INPS',
    seoDescription:
        'How Italian self-employment works: opening a Partita IVA (Form AA9/12 or ComUnica), Regime Forfetario overview, electronic F24 tax payments, INPS Gestione Separata and e-invoicing specs.',
    mainEntity: 'Agenzia delle Entrate',
    topProcedures: [
        'How to open a Partita IVA (Form AA9/12 vs ComUnica)',
        'Regime Forfetario: eligibility orientation',
        'Mandatory electronic F24 payments for Partita IVA holders',
        'Updating or closing a Partita IVA',
        'Registering with INPS Gestione Separata',
        'Electronic invoicing v. 1.10 and regime code RF21',
    ],
    relatedTemplateSlugs: [],
    lessons: {
        'aprire-partita-iva': {
            id: 'aprire-partita-iva',
            title: 'How to Open a Partita IVA',
            seoTitle: 'Open an Italian Partita IVA (Form AA9/12 or ComUnica)',
            seoDescription:
                'How freelancers open an Italian Partita IVA within 30 days using Form AA9/12 on Agenzia delle Entrate vs sole traders using ComUnica via InfoCamere.',
            audience: ['Workers', 'Citizens'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'You must file your commencement-of-activity declaration within 30 days. Independent professionals file Form AA9/12; businesses required to join the Companies Register (Registro Imprese) use Comunicazione Unica.',
            steps: [
                'Establish whether you are a freelance professional (not registered with the Registro Imprese) or a business/artisan (using Comunicazione Unica via the Chamber of Commerce).',
                'For professionals, Agenzia delle Entrate specifies Form AA9/12, filed within 30 days of starting work via the web reserved area, PEC, registered post or tax office.',
                'If you are an artist or professional, since 2 December 2026 you can also open it yourself with the online service “Apertura della partita IVA di persone fisiche che esercitano arti o professioni” (opening a Partita IVA for individuals practising arts or professions): log in to the AdE reserved area with SPID, CIE or CNS and find it under the “Servizi” tab. The receipt with your Partita IVA number, or the reason for rejection, arrives in the reserved area, with a notice on the IO app.',
                'Enter your personal details, ATECO activity code (AdE refers to the official Ateco classification), business address and tax regime. The ATECO code and the regime (for example Regime Forfetario, whose AdE requirements should be re-read every year) affect your taxes and contributions from the very first year.',
                'If you must enrol in the Registro Imprese or REA, AdE states you must use Comunicazione Unica (InfoCamere): a single filing reaches AdE, the Chamber of Commerce, INPS and INAIL.',
                'Save the filing receipt bearing your Partita IVA number. Never work informally while waiting for the number: the 30 days run from the actual start of activity.',
                'After opening, check your registration with INPS Gestione Separata or your professional pension fund (cassa professionale); for businesses, with the INPS artisans or traders scheme.',
            ],
            commonErrors: [
                'Filing Form AA9/12 instead of ComUnica when you are a commercial or artisan business',
                'Choosing the wrong ATECO activity code',
            ],
            dontDo: [
                'Do not pay private websites to “open a Partita IVA” without going through official AdE or Chamber of Commerce procedures',
            ],
            checklist: [
                'Activity structure decided (professional vs business)',
                'Form or ComUnica filing submitted',
                'Official filing receipt saved',
            ],
            faqs: [
                {
                    q: 'How much does opening a Partita IVA with Agenzia delle Entrate cost?',
                    a: 'Filing Form AA9/12 with Agenzia delle Entrate is not described as having an opening tax. Chamber of Commerce registration dues still apply if you file via Comunicazione Unica—check on Registro Imprese.',
                },
                {
                    q: 'Can I authorise an accountant or intermediary to submit it?',
                    a: 'Yes. AdE allows filing through an authorised intermediary or web software inside the reserved area. The online service for artists and professionals, however, can only be used by the person concerned.',
                },
                {
                    q: 'What are the limits of the online service?',
                    a: 'It is only for opening a Partita IVA: to update or close it you still use Form AA9/12. Your main and secondary activities must fall within the permitted ATECO codes, and the start date of activity cannot be more than 30 days earlier.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'When to use Form AA9/12',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Filing channels for freelance professionals',
                    beforeOpening: ['SPID, CIE or CNS if the service requires reserved login'],
                },
                {
                    useWhen: 'Companies Register and Comunicazione Unica',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Individual Partita IVA Form AA9/12 (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'How to Open a Partita IVA (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Agenzia delle Entrate — Director’s Decision of 5 November 2026 (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Rules of the online service and its launch',
                },
                {
                    title: 'Agenzia delle Entrate — Operating guide: opening a Partita IVA for individuals (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Step-by-step instructions',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: You need an Italian Codice Fiscale and legal immigration right to work in self-employment (lavoro autonomo) before opening a Partita IVA. Choosing the right ATECO code determines both your profitability coefficient and mandatory social security fund.',
        },
        'regime-forfettario-orientamento': {
            id: 'regime-forfettario-orientamento',
            title: 'Regime Forfetario: Overview & Requirements',
            seoTitle: 'Italian Regime Forfetario Flat-Tax Scheme: Key Rules',
            seoDescription:
                'How Italy’s flat-rate Regime Forfetario works, what revenue and exclusion conditions to verify on Agenzia delle Entrate, and how INPS social contributions stay separate.',
            audience: ['Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'The natural tax regime for many sole individuals working on their own account, provided you meet Agenzia delle Entrate criteria and avoid statutory exclusions. Check up-to-date limits on the official portal rather than unofficial calculators.',
            steps: [
                'Open Agenzia delle Entrate’s guidance sheet “Regime agevolato forfetario — requisiti”.',
                'Check prior-year revenues/fees, spending caps on ancillary/employee/collaborator labour and statutory exclusion clauses (including salaried employment income thresholds, where applicable).',
                'When opening your Partita IVA, select the regime on your form following AdE instructions; if already trading, check entry and exit rules (normally taking effect from the following year unless immediate exit thresholds specified by AdE guidance are crossed).',
                'Do not guess tax rates or ceilings: if summary sheets are not enough, look up the current-year circular or guide directly on the AdE portal.',
                'For INPS social security contributions (Gestione Separata or Artisans/Traders), check INPS pages too rather than stopping at income tax rules.',
            ],
            commonErrors: [
                'Relying on thresholds read on random blogs without checking Agenzia delle Entrate',
                'Overlooking statutory exclusion conditions',
            ],
            dontDo: [
                'Do not assume you keep Regime Forfetario permanently: AdE lists clear conditions that trigger exit',
            ],
            checklist: [
                'AdE eligibility requirements page read today',
                'Exclusion causes checked carefully',
                'Opened AdE’s “Regime agevolato forfetario — requisiti” page.',
                'Checked prior-year turnover, staff spending limits and statutory exclusion rules.',
                'Confirmed how to elect the regime on opening or check immediate-exit thresholds.',
            ],
            faqs: [
                {
                    q: 'What is the turnover ceiling in 2026?',
                    a: 'Busssola does not state a figure unless confirmed on the year’s official AdE page. Open the Regime Forfetario requirements sheet or ask AdE assistance or an accountant.',
                },
                {
                    q: 'Does Regime Forfetario replace INPS contributions?',
                    a: 'No. Regime Forfetario governs income tax and VAT rules under AdE. Social security contributions remain due to your INPS fund or private professional pension fund.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Eligibility requirements and statutory exclusions',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Selecting the tax regime upon opening',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Regime Forfetario — Requirements (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
            newcomersNote:
                'For newcomers to Italy: In recent tax years Italy set the standard Regime Forfetario turnover ceiling at €85,000 (with immediate exit above €100,000) and a €35,000 ceiling on prior-year employment/pension income under the 2025/2026 Budget Laws, plus a 15% flat substitute tax (reduced to 5% for the first five years if strict startup rules apply). Always confirm current-year thresholds with your commercialista before opening.',
        },
        'f24-titolari-piva': {
            id: 'f24-titolari-piva',
            title: 'F24 Tax Payments for Partita IVA Holders',
            seoTitle: 'Online F24 Tax Payments for Italian Partita IVA Holders',
            seoDescription:
                'Why Italian VAT holders must pay F24 forms electronically via AdE F24 Web or home banking, account ownership rules, cancellation deadlines and pagoPA differences.',
            audience: ['Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Partita IVA holders must submit F24 tax payments electronically (via AdE F24 web/online or participating internet banking). Paper F24 forms remain limited to taxpayers without a Partita IVA.',
            steps: [
                'Read Agenzia delle Entrate’s “Come effettuare i versamenti” F24 guidance sheet.',
                'If you hold a Partita IVA, do not take a paper F24 form to a bank counter: AdE rules prohibit paper filing except where expressly noted.',
                'Pay through F24 web / F24 online in the AdE reserved area, or via an authorised bank or Poste Italiane online banking service.',
                'The tax code (Codice Fiscale) on the F24 must match the holder of the bank debit account (or joint holder with single signature authority), or AdE rejects the F24.',
                'You can cancel a scheduled AdE F24 payment within official cut-off windows (AdE specifies up to the third-to-last working day before debit date).',
            ],
            commonErrors: [
                'Trying to debit an account not registered in the taxpayer’s name',
                'Submitting an F24 on the due date itself with no buffer for processing',
            ],
            dontDo: [
                'Never transfer tax payments to bank IBANs received via unverified emails',
            ],
            checklist: [
                'Electronic payment channel selected',
                'Tax codes (codici tributo) verified in AdE instructions',
                'Payment receipt downloaded',
            ],
            faqs: [
                {
                    q: 'Can someone without a Partita IVA pay F24 at a bank?',
                    a: 'Yes: AdE permits paper F24 forms at banks, Post Offices or the collection agent for non-Partita IVA taxpayers, alongside optional electronic filing.',
                },
                {
                    q: 'Are F24 and pagoPA the same thing?',
                    a: 'No. F24 is AdE’s unified tax and contribution payment form. pagoPA is the public-administration payment network. Certain local taxes use pagoPA rather than F24.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Electronic filing mandate and payment channels',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Payment history after settlement',
                    beforeOpening: ['SPID, CIE or CNS if the service requires reserved login'],
                },
            ],
            sources: [
                {
                    title: 'F24 — How to Make Payments (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'chiusura-variazione-piva': {
            id: 'chiusura-variazione-piva',
            title: 'Updating or Closing Your Partita IVA',
            seoTitle: 'Update or Close an Italian Partita IVA (AA9/12 & ComUnica)',
            seoDescription:
                'How to update business address or ATECO codes or formally close an Italian Partita IVA via Form AA9/12 or ComUnica, plus closing INPS/INAIL positions.',
            audience: ['Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'Use the same form as when opening: AA9/12 for professionals, or Comunicazione Unica for Companies Register entities. File whenever details change or you cease trading.',
            steps: [
                'If your address, ATECO code or legal representative changes, AdE requires a variation filing via AA9/12 or ComUnica depending on your business category.',
                'To cease trading, file closure through the same channel. AdE warns that companies and registered businesses must use InfoCamere rather than Form AA9/12 alone.',
                'Remember to close linked INPS and INAIL positions where required using those agencies’ own portals.',
                'Store all closure receipts securely: you will need them for final tax returns and future checks.',
            ],
            commonErrors: [
                'Leaving a Partita IVA open “just in case” and accruing ongoing filing duties',
            ],
            dontDo: [
                'Do not stop work informally without notifying the authorities: without an AdE or Chamber closure filing, the Partita IVA stays legally active',
            ],
            checklist: [
                'Correct channel selected (AA9 vs ComUnica)',
                'Closure or variation receipt saved',
                'Filed variation via AA9/12 or ComUnica if address, ATECO or details changed.',
                'Used InfoCamere rather than AA9/12 alone for registered businesses when closing.',
                'Closed any linked INPS and INAIL accounts where applicable.',
            ],
            faqs: [
                {
                    q: 'How long do I have to report business closure?',
                    a: 'AdE links opening, updates and closure to the same form and cites 30 days for starting activity. For updates and closure, follow the Form AA9/12 or ComUnica instructions on the official site.',
                },
                {
                    q: 'Do I also have to cancel my SPID when closing a Partita IVA?',
                    a: 'No. SPID is your personal digital identity, not tied to your business VAT number.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Opening, updating and closing an individual Partita IVA',
                    beforeOpening: [],
                },
                {
                    useWhen: 'ComUnica portal for registered businesses',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Form AA9/12 — Overview (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'iscrizione-gestione-separata': {
            id: 'iscrizione-gestione-separata',
            title: 'Registering for INPS Gestione Separata',
            seoTitle: 'INPS Gestione Separata Registration for Self-Employed Workers',
            seoDescription:
                'How freelancers without a regulated professional pension fund register with INPS Gestione Separata, pay contributions via F24 and verify their INPS contribution record.',
            audience: ['Workers'],
            mainEntity: 'INPS',
            summary:
                'Self-employed professionals without a statutory professional fund, collaborators and eligible workers contribute to INPS Gestione Separata. Rules and rates must be verified on INPS sheets and circulars rather than online forums.',
            steps: [
                'Check whether you already belong to a statutory professional pension fund (cassa professionale): if so, Gestione Separata usually does not apply except in scenarios described by INPS.',
                'Search inps.it for Gestione Separata enrolment/change services and open your Fascicolo Previdenziale.',
                'For self-employed income, contributions are declared and paid following INPS rules (typically via F24 and your income tax return): follow that year’s circular.',
                'For coordinated collaboration contracts (collaborazioni), the client normally withholds and pays contributions; verify your CU certificate and contribution record.',
                'If you receive an ex-officio registration notice from INPS, read the decision and appeal or regularisation deadlines on inps.it promptly instead of ignoring it.',
            ],
            commonErrors: [
                'Confusing Gestione Separata with the Artisans/Traders funds or private professional funds',
            ],
            dontDo: [
                'Never reuse an old contribution percentage from a previous year: INPS updates rates regularly',
            ],
            checklist: [
                'Professional fund vs Gestione Separata status confirmed',
                'Contribution statement opened',
                'Checked whether an existing professional fund excludes Gestione Separata.',
                'Found Gestione Separata enrolment services and Fascicolo Previdenziale on inps.it.',
                'Followed current-year INPS circular for F24 payment and tax-return reporting rules.',
            ],
            faqs: [
                {
                    q: 'What is the contribution rate in 2026?',
                    a: 'Contribution rates and annual caps are published in yearly INPS circulars. Busssola does not fix them here: check INPS directly or consult a patronato or accountant.',
                },
                {
                    q: 'Is registration automatic?',
                    a: 'It depends on your worker category. For certain contracts the hiring entity registers the worker, whereas independent professionals have registration duties under AdE/INPS rules. Verify inside the official service.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Search INPS Gestione Separata and registration services',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Verify credited contributions on your record',
                    beforeOpening: ['SPID, CIE or CNS if the service requires reserved login'],
                },
                {
                    useWhen: 'F24 tax and contribution payments where due',
                    beforeOpening: ['SPID, CIE or CNS if the service requires reserved login'],
                },
            ],
            sources: [
                {
                    title: 'INPS Home — Social Security Services (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Contribution Account Statement (in Italian)',
                    organization: 'INPS',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'fatturazione-elettronica-specifiche-1-10': {
            id: 'fatturazione-elettronica-specifiche-1-10',
            title: 'Electronic Invoicing 2027: Specifications v. 1.10 & RF21 Code',
            seoTitle: 'Italian E-Invoicing Specs v. 1.10 (2027) and RF21 Code',
            seoDescription:
                'How Agenzia delle Entrate e-invoicing specifications v. 1.10 apply from 11 January 2027 under the VAT Consolidated Act (D.Lgs. 10/2026) with XSD 1.2.4 / 1.0.3 and new RF21 code.',
            audience: ['Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'From 11 January 2027 technical specifications v. 1.10 enter use, aligning e-invoicing with the VAT Consolidated Act (D.Lgs. 10/2026) and adding tax-regime code RF21 for Third Sector ODVs and APSs.',
            steps: [
                'Check with your software vendor that updates to XML schemas XSD 1.2.4 (standard invoice) and 1.0.3 (simplified invoice) will be ready before 11 January 2027.',
                'If you use Agenzia delle Entrate’s free “Fatture e Corrispettivi” web portal or FatturAE app, schema updates are rolled out automatically.',
                'For Voluntary Organisations (ODV) and Social Promotion Associations (APS) under the flat-rate regime pursuant to Art. 86 D.Lgs. 117/2017, adopt the new tax regime code RF21, valid on both standard and simplified invoices.',
                'If you invoice under the ordinary flat-rate regime (RF19) or door-to-door sales (RF13), or issue integration documents and self-invoices, verify the updated statutory references to the VAT Consolidated Act in your preset invoice templates.',
                'Remember that the Exchange System (Sistema di Interscambio — SdI) guarantees backwards compatibility during the transition period to prevent immediate invoice rejections.',
            ],
            commonErrors: [
                'Ignoring accounting-software updates shortly before January 2027',
                'Using outdated regime codes for Third Sector ODV/APS bodies once the new schema takes effect',
            ],
            dontDo: [
                'Do not hand-edit XML files or XSD schemas without validating them inside the “Fatture e Corrispettivi” portal',
            ],
            checklist: [
                'Software update verified before 11 January 2027',
                'Tax regime code verified (RF19 or RF21 for ODV/APS)',
                'Checked with your software vendor that updates to XSD 1.2.4 (standard invoice) and 1.0.3 (simplified) will be ready by 11 January 2027.',
                'Noted that updates are applied automatically if using AdE’s free “Fatture e Corrispettivi” portal or FatturAE app.',
                'Adopted tax regime code RF21 for ODVs and APSs under the flat-rate regime ex Art. 86 D.Lgs. 117/2017.',
            ],
            faqs: [
                {
                    q: 'Will older XML invoice schemas be rejected from 11 January 2027?',
                    a: 'No, files built on the previous specifications are not rejected straight away just because the rules change: Agenzia delle Entrate has provided backwards compatibility on the Exchange System (SdI) to smooth the transition to the VAT Consolidated Act (D.Lgs. 10/2026), in force from 1 January 2027. Still, update your software in good time.',
                },
                {
                    q: 'Who needs to use the new RF21 code?',
                    a: 'Voluntary Organisations (ODV) and Social Promotion Associations (APS) applying the flat-rate scheme provided by Art. 86 of the Third Sector Code (D.Lgs. 117/2017).',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Annex A and XSD schemas version 1.10',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Free e-invoicing web portal and official tools',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Technical Specifications v. 1.10 (from 11 January 2027) (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
                {
                    title: 'Electronic Invoicing Topic Hub (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official portal',
                },
            ],
        },
        'concordato-preventivo-biennale-cpb': {
            id: 'concordato-preventivo-biennale-cpb',
            title: 'Two-Year Preventive Tax Settlement (CPB) 2026-2027: What to Do Now',
            audience: ['Workers'],
            mainEntity: 'Agenzia delle Entrate',
            summary:
                'A two-year agreement with the tax authority for VAT holders subject to the ISA. Joining for 2026-2027 closed on 2 November 2026: here is what to do now, whether you joined or not.',
            steps: [
                'If you joined by 2 November 2026, keep the submission receipt and the accepted proposal: the agreed income applies to 2026 and 2027.',
                'Work out taxes and contributions on the agreed income. If you earn more, the excess is not taxed; if you earn less, you still pay on the agreed amount.',
                'Use the benefits: no compliance visa to offset VAT credits up to €70,000 and direct taxes and IRAP up to €50,000 a year, VAT refunds up to €70,000 without visa or guarantee, no assessments based on simple presumptions, and assessment time limits shortened by at least one year.',
                'If you had also joined for 2024-2025, the limits rise to €100,000 (VAT credits and refunds) and €70,000 (direct taxes and IRAP) and the time limits shrink by two years. You can also settle 2020-2023 with a substitute tax, in one payment from 1 January to 15 March 2027 or in up to 10 monthly instalments with interest.',
                'If you did not join, you declare and pay tax on your actual income, as usual. As of 21 December 2026 no reopening for 2026-2027 has been announced.',
            ],
            commonErrors: [
                'Thinking you can still join for 2026-2027: the deadline passed on 2 November 2026',
                'Applying the higher renewal limits to someone joining for the first time',
            ],
            dontDo: [
                'Do not ignore notices from the Agency: if you do not pay the amounts from the automated check within 60 days, you lose the settlement',
                'Do not declare figures different from those used to calculate the proposal: it is a ground for forfeiture',
            ],
            checklist: [
                'Submission receipt with the CPB acceptance (by 2 November 2026) saved',
                'Balance and advance payments calculated on the agreed income',
                'Only if you renewed: decision on the 2020-2023 settlement taken before 15 March 2027',
            ],
            faqs: [
                {
                    q: 'Can I still join the CPB for 2026-2027?',
                    a: 'No. The deadline, moved to 2 November 2026 because 31 October was a Saturday, has passed and as of 21 December no reopening has been announced. Normally the deadline is 30 September of the first year of the two-year period.',
                },
                {
                    q: 'What happens if I earn more than the agreed amount?',
                    a: 'Income above the agreed amount is not subject to further income taxes or social security contributions, unless you choose to pay contributions on your actual income.',
                },
                {
                    q: 'What if I earn much less?',
                    a: 'You still pay on the agreed income. The settlement ends only for the extraordinary events listed in the ministerial decree, if they reduce your income or production value by more than 30% compared with the agreed figure.',
                },
                {
                    q: 'Can flat-rate taxpayers join the Two-Year Preventive Tax Settlement?',
                    a: 'No. The settlement is reserved for VAT holders subject to the ISA. It is no longer available to taxpayers under the flat-rate regime.',
                },
                {
                    q: 'Can I regularise previous years?',
                    a: 'Only if you had joined for 2024-2025 and renewed for 2026-2027: you can settle 2020-2023 with a substitute tax, payable from 1 January to 15 March 2027 or in up to 10 monthly instalments. For 2020 and 2021 the tax is reduced by 30%.',
                },
            ],
            officialLinksV2: [
                {
                    useWhen: 'Official page and circular on the Two-Year Preventive Tax Settlement',
                    beforeOpening: [],
                },
                {
                    useWhen: 'Flat-rate regime requirements (excluded from the CPB)',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Circular No. 8/E of 6 October 2026: Two-Year Preventive Tax Settlement (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Benefits, forfeiture, termination and the 2020-2023 settlement',
                },
                {
                    title: 'CPB 2026-2027: join by 2 November (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Deadline to join',
                },
                {
                    title: 'Two-Year Preventive Tax Settlement (in Italian)',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Official page',
                },
            ],
        },
    },
}
