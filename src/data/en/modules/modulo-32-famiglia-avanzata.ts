import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_32: EnglishModuleTranslation = {
    id: 'modulo-32-famiglia-avanzata',
    title: 'Family: Leave, Advance Directives and Separation',
    subtitle: 'INPS parental and paternity leave, DAT living wills and consensual separation',
    description:
        'INPS parental and mandatory paternity leave, advance healthcare directives (DAT) filed with the Ministry of Health, and guidance on consensual separation from the Ministry of Justice.',
    seoTitle: 'Family: Parental Leave, DAT Living Wills and Separation',
    seoDescription:
        'How to apply for INPS parental leave and mandatory paternity leave, how to file DAT living wills, and what legal aid covers in a consensual separation.',
    mainEntity: 'INPS',
    topProcedures: [
        'Applying for INPS parental leave',
        'Mandatory paternity leave for employees',
        'Filing advance healthcare directives (DAT)',
        'Consensual separation and legal aid',
        'Child allowance and leave: keeping them apart',
        'The new working mothers bonus',
    ],
    lessons: {
        'congedo-parentale-inps': {
            id: 'congedo-parentale-inps',
            title: 'How to Apply for INPS Parental Leave',
            seoTitle: 'INPS Parental Leave: How to Apply and What It Pays',
            seoDescription:
                'The INPS parental leave rules: 14 years of the child, ten months per couple, 11 months if the father takes three, and the 80% increase for three months.',
            audience: ['famiglie', 'lavoratori'],
            mainEntity: 'INPS',
            summary:
                'Employees apply through the “Maternity and paternity applications” service. The INPS sheet (updated 16 June 2026) states 14 years, ten months per couple and 80% within the limits described.',
            whatToPrepare: [
                'SPID or CIE for the INPS service',
                'The child’s details',
                'The periods you want (start and end dates)',
            ],
            steps: [
                'Open the INPS sheet “Parental leave allowance for employed mothers and fathers” (shown as last updated on 16 June 2026).',
                'The sheet covers leave within the child’s first 14 years, for a total period between the two parents of no more than ten months (11 if the father abstains for at least three months). The two parents’ periods can overlap. For adoption and fostering the 14 years run from the child’s entry into the family, and in any case not beyond the age of majority.',
                'Apply online through the “Maternity and paternity applications” service before the period starts: if you apply later, INPS pays only the days after the application.',
                'Inform your employer as required by the CCNL and the law; for most employees the employer advances the payment on behalf of INPS.',
                'The increased allowance at 80% covers at most three months per couple, within the limits of the sheet (not transferable to the other parent); it also applies to a single parent. The 2023, 2024 and 2025 budget laws do not add months of leave: they raise the allowance for those three months from 30% to 80%. Do not copy percentages from third-party sites.',
            ],
            commonErrors: [
                'Starting leave without an INPS application',
                'Using the other parent’s days without checking that they are not transferable',
            ],
            dontDo: [
                'Do not trust a post that quotes “14 years” or “80%” without opening the updated INPS sheet',
            ],
            checklist: ['INPS sheet read today', 'Application submitted', 'Employer informed', 'Application protocol number kept'],
            faqs: [
                {
                    q: 'Does it apply to Gestione Separata and self-employed workers?',
                    a: 'This sheet is for employees (including former IPSEMA seafarers). Self-employed workers and Gestione Separata members have other INPS sheets: look for them on the site.',
                },
                {
                    q: 'Can I claim periods already taken at the start of 2026?',
                    a: 'If the procedure was updated late compared with a new rule, read the INPS message for the year. In any case the source is the Institute, not the employer alone.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'Sheet and application access',
                    useWhen: 'To read the official rules and submit the parental leave application.',
                    beforeOpening: ['SPID, CIE or CNS credentials', 'The child’s tax code', 'The start and end dates of the leave'],
                },
            ],
            sources: [
                {
                    title: 'Parental leave allowance for employees',
                    organization: 'INPS',
                    usedFor: 'Rules, duration and payment of parental leave',
                },
            ],
        },
        'congedo-paternita-obbligatorio': {
            id: 'congedo-paternita-obbligatorio',
            title: 'Mandatory Paternity Leave',
            seoTitle: 'Mandatory Paternity Leave: 10 Days for Fathers',
            seoDescription:
                'Ten working days for employed, adoptive and foster fathers, from two months before birth to five months after: who applies, how to notify the employer.',
            audience: ['famiglie', 'lavoratori'],
            mainEntity: 'INPS',
            summary:
                'Ten working days (art. 27-bis d.lgs. 151/2001) for employed, adoptive and foster fathers, from two months before the birth to five months after. As a rule you notify the employer, with no INPS application.',
            steps: [
                'Read the INPS sheet “Mandatory paternity leave”.',
                'If you are a private employee with payment settled by your employer, notify the employer in writing of the days, at least five days in advance where possible (or as a more favourable CCNL requires). No INPS online application is needed.',
                'The INPS application is needed for the direct-payment cases listed in the sheet (some categories). Public employees apply to their own administration.',
                'The leave is ten working days; check the sheet for the rules on multiple births and intended mothers.',
                'It does not replace parental leave: they are different protections.',
            ],
            commonErrors: [
                'Sending a useless INPS application (employer settlement) and believing the leave is invalid without an INPS protocol number',
            ],
            dontDo: [
                'Do not give up the leave because “the company does not use it”: it is mandatory for the people covered by the rule',
            ],
            checklist: [
                'INPS sheet read',
                'Written notice to the employer (or application if payment is direct)',
                'Read the INPS sheet “Mandatory paternity leave”.',
                'If you are a private employee with payment settled by your employer, notify the employer in writing of the days, at least five days in advance where possible (or as a more favourable CCNL requires). No INPS online application is needed.',
                'The INPS application is needed for the direct-payment cases listed in the sheet (some categories). Public employees apply to their own administration.',
            ],
            faqs: [
                {
                    q: 'From when does it apply?',
                    a: 'INPS: events from 13 August 2022 (d.lgs. 105/2022). For later events always check the sheet.',
                },
                {
                    q: 'Can it be split into parts?',
                    a: 'The sheet describes the duration and the time window. For how to split it, read the sheet and your CCNL.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'Official sheet and application service',
                    useWhen: 'To check the current rules and, where required, submit the application.',
                    beforeOpening: ['SPID, CIE or CNS credentials', 'The child’s birth or expected birth date', 'Your employment category'],
                },
            ],
            sources: [
                {
                    title: 'Mandatory paternity leave',
                    organization: 'INPS',
                    usedFor: 'Duration, time window and application rules',
                },
            ],
        },
        'dat-testamento-biologico': {
            id: 'dat-testamento-biologico',
            title: 'DAT (Living Will): How to File Them',
            seoTitle: 'DAT Living Will: How to File Advance Healthcare Directives',
            seoDescription:
                'Adults of sound mind can file DAT under law 219/2017 with a notary, at the town hall, at regional health facilities or at a consulate, and join the national database.',
            audience: ['cittadini', 'famiglie', 'anziani'],
            mainEntity: 'Ministero della Salute',
            summary:
                'Adults of sound mind can file DAT (law 219/2017) with a notary, at the town hall, at regional health facilities that collect them, or at a consulate if living abroad.',
            steps: [
                'Read the Ministry of Health pages on DAT and the FAQ: you need adequate medical information before choosing.',
                'Draw up the DAT as a public deed, an authenticated private deed, or a private deed delivered to the civil registry office of your town of residence.',
                'In the Regions that provide for it, you can deliver them to the competent health facilities. Abroad: consular offices.',
                'Give consent to transmission to the national database (live since 1 February 2020) and, if you wish, to email notification.',
                'The declarant, the trustee and the treating doctor (if the person is incapacitated) consult the database with SPID, CNS or CIE.',
            ],
            commonErrors: [
                'Leaving a sheet in a drawer without filing it with a notary, town hall, facility or consulate',
                'Appointing a trustee without telling them',
            ],
            dontDo: ['Do not use forms from commercial sites as a substitute for the official filing'],
            checklist: ['Ministry of Health page read', 'DAT delivered to an authorised body', 'Trustee informed'],
            faqs: [
                {
                    q: 'Can I change or revoke them?',
                    a: 'Yes. The database must be updated on renewal, change or revocation. You can also ask for the transmitted copy to be deleted, as the Ministry’s notice explains.',
                },
                {
                    q: 'Does the town hall have to register with the database?',
                    a: 'The Ministry’s FAQ explain transmission by the town hall’s PEC through the Ministry’s online forms. Ask your civil registry office how your town does it.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'What they are and where to file them',
                    useWhen: 'To read the official explanation before writing your directives.',
                    beforeOpening: [],
                },
                {
                    label: 'Official FAQ',
                    useWhen: 'To clarify renewal, revocation and registration questions.',
                    beforeOpening: [],
                },
                {
                    label: 'National DAT database',
                    useWhen: 'To understand who can consult the database and how transmission works.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Advance healthcare directives',
                    organization: 'Ministero della Salute',
                    usedFor: 'What DAT are and where to file them',
                },
                {
                    title: 'DAT FAQ',
                    organization: 'Ministero della Salute',
                    usedFor: 'Renewal, revocation and transmission questions',
                },
                {
                    title: 'DAT database',
                    organization: 'Ministero della Salute',
                    usedFor: 'National database and consultation rules',
                },
            ],
        },
        'separazione-consensuale-orientamento': {
            id: 'separazione-consensuale-orientamento',
            title: 'Consensual Separation: First Orientation',
            seoTitle: 'Consensual Separation: Procedure and Legal Aid',
            seoDescription:
                'How consensual separation works in Italy, when legal aid can cover it, who pays the unified fee and why children and property need a lawyer.',
            audience: ['famiglie', 'cittadini'],
            mainEntity: 'Ministero della Giustizia',
            summary:
                'Consensual separation is a voluntary-jurisdiction procedure. Legal aid at the State’s expense can apply here too. Check giustizia.it and a lawyer.',
            steps: [
                'Open the Ministry of Justice page on legal aid at the State’s expense: it expressly mentions consensual separations and joint divorces.',
                'If you agree, one lawyer (or two) files the petition under the rules of the competent court. The procedural details are on giustizia.it and on the court’s site.',
                'If your income is low, apply for legal aid to the Bar Council of the place where the court sits, as the Ministry explains.',
                'The unified fee, if only one party is admitted to legal aid, is paid in full by the other party (clarified by giustizia.it).',
                'Children, the home and maintenance are not “settled” by a private deed alone where the law requires court approval: check with your lawyer.',
            ],
            commonErrors: ['Signing agreements downloaded from the internet without filing them in court'],
            dontDo: ['Do not use Busssola as a substitute for a lawyer or the judge'],
            checklist: ['giustizia.it page read', 'Income checked for possible legal aid', 'Legal advice if there are children or property'],
            faqs: [
                {
                    q: 'Can I separate at the town hall?',
                    a: 'Different channels exist (court, sometimes negotiation or the civil registrar in simple cases). The conditions are set by law: confirm them on giustizia.it or at the town hall, not on a blog.',
                },
                {
                    q: 'Is legal aid automatic?',
                    a: 'No. You need an application and the income limits set by DPR 115/2002, updated periodically. The Ministry describes the procedure; the threshold amount must be read on the current official source (Bar Council or Ministry), not copied from a local court that may be out of date.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'Legal aid also for consensual separations',
                    useWhen: 'To check whether legal aid covers your separation.',
                    beforeOpening: ['Your latest income declaration', 'The court with jurisdiction over your case'],
                },
                {
                    label: 'Justice portal',
                    useWhen: 'To find court information and official forms.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Legal aid at the State’s expense — civil and administrative proceedings',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and income requirements for legal aid',
                },
            ],
        },
        'assegno-unico-e-congedi': {
            id: 'assegno-unico-e-congedi',
            title: 'Child Allowance and Leave: Do Not Mix Them Up',
            seoTitle: 'Assegno Unico and Parental Leave: Two Different Things',
            seoDescription:
                'The child allowance is a cash benefit for children and continues if the application was approved; leave is time off work. File the ISEE by 30 June 2026 for back payments.',
            audience: ['famiglie'],
            mainEntity: 'INPS',
            summary:
                'The AUU is a cash benefit for children, continuing if the application is already approved. Leave is time off work. ISEE by 30 June 2026 for AUU back payments from March.',
            // The site builder appends the first three steps to short checklists; keep the same shape.
            steps: [
                'AUU: if the application is approved, do not submit it again; file the 2026 DSU. With no ISEE from March: minimum amounts. DSU by 30 June 2026: back payments from March.',
                'Parental and paternity leave: different applications and notices, different sheets.',
                'Do not suspend the AUU because you are on leave, except for household changes to report under the AUU instructions.',
            ],
            commonErrors: ['Submitting the AUU application again every year when there is no need'],
            dontDo: ['Do not use the same protocol number for different benefits'],
            checklist: [
                '2026 DSU for the AUU',
                'Leave handled separately',
                'AUU: if the application is approved, do not submit it again; file the 2026 DSU. With no ISEE from March: minimum amounts. DSU by 30 June 2026: back payments from March.',
                'Parental and paternity leave: different applications and notices, different sheets.',
                'Do not suspend the AUU because you are on leave, except for household changes to report under the AUU instructions.',
            ],
            faqs: [
                {
                    q: 'Does leave increase the AUU?',
                    a: 'The AUU amount depends on the 2026 family ISEE and on INPS rules, not on being on leave. See the AUU sheet.',
                },
                {
                    q: 'Where do I check the AUU?',
                    a: 'INPS Assegno Unico services; the 2026 news on continuity of the application.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'Assegno Unico sheet',
                    useWhen: 'To read amounts, requirements and how to apply.',
                    beforeOpening: ['SPID, CIE or CNS credentials', 'Your family ISEE'],
                },
                {
                    label: '2026 changes and 30 June deadline',
                    useWhen: 'To check the continuity of the application and the 2026 ISEE deadline of 30 June.',
                    beforeOpening: [],
                },
                {
                    label: 'Parental leave',
                    useWhen: 'To handle leave separately from the child allowance.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'Assegno unico 2026',
                    organization: 'INPS',
                    usedFor: 'Application continuity and updated amounts',
                },
                {
                    title: 'AUU sheet',
                    organization: 'INPS',
                    usedFor: 'Requirements and application rules',
                },
            ],
        },
        'nuovo-bonus-mamme-2026': {
            id: 'nuovo-bonus-mamme-2026',
            title: 'New Working Mothers Bonus 2026: Requirements and INPS Application',
            seoTitle: 'Working Mothers Bonus 2026: Requirements and INPS Application',
            seoDescription:
                'A 60 euro monthly contribution (up to 720 euro a year) for mothers with at least 2 children, open to self-employed and Gestione Separata workers. Apply by 31 December 2026.',
            audience: ['famiglie', 'lavoratori'],
            mainEntity: 'INPS',
            summary:
                'A €60 monthly contribution (up to €720 a year) for mothers with at least 2 children, extended to self-employed and Gestione Separata workers. Exempt from IRPEF and not counted for ISEE. Applications by 31 December 2026.',
            steps: [
                'Check the personal requirements: being a working mother with at least 2 children (up to year 10 of the youngest, or year 18 for 3 or more children), employed, self-employed or enrolled in Gestione Separata or a professional fund.',
                'Access the inps.it online portal with your SPID level 2, CIE or CNS credentials.',
                'Look for the service “Bonus lavoratrici madri 2026”, activated by INPS message no. 3343 of 20 October 2026.',
                'Enter the tax codes of the dependent children (the system checks them automatically with the ANPR national registry). If you are self-employed or enrolled in a professional fund, attach the declaration of enrolment and of contribution compliance.',
                'Send the application by 31 December 2026 (or by 31 January 2027 for births and events in December 2026) to get the monthly credit on your bank or post office account.',
            ],
            commonErrors: [
                'Thinking it is only for permanent employees: the 2026 edition is also open to self-employed workers and Gestione Separata members',
                'Believing it raises your ISEE income: the bonus is fully neutral and does not count towards taxes',
            ],
            dontDo: [
                'Do not pay outside agencies to submit the application: the procedure on the INPS site is free and direct',
            ],
            checklist: [
                'Active SPID or CIE credentials',
                'Children’s tax codes to hand',
                'Verified IBAN in your name or jointly held',
                'INPS submission receipt saved',
            ],
            faqs: [
                {
                    q: 'How much is paid per month?',
                    a: 'The contribution is 60 euro per month paid over 12 months, up to a maximum of 720 euro a year.',
                },
                {
                    q: 'What if I have only one child?',
                    a: 'The measure requires at least two dependent children. For the first child the Assegno Unico Universale and the nursery bonus are still available.',
                },
            ],
            officialLinksV2: [
                {
                    label: 'Circular no. 106 and Message no. 3343 — Mothers Bonus',
                    useWhen: 'Circular no. 106 and Message no. 3343: to read the operational instructions and the service activation.',
                    beforeOpening: ['SPID, CIE or CNS'],
                },
                {
                    label: 'Assegno Unico for children',
                    useWhen: 'To check the alternative benefit for the first child.',
                    beforeOpening: [],
                },
            ],
            sources: [
                {
                    title: 'INPS Circular no. 106 — Working Mothers Bonus 2026',
                    organization: 'INPS',
                    usedFor: 'Operational instructions for the working mothers bonus',
                },
            ],
        },
    },
}
