import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_35: EnglishModuleTranslation = {
    id: 'modulo-35-giustizia-cittadino',
    title: 'Justice for Citizens',
    subtitle: 'Legal aid, civil mediation, the justice of the peace and court offices',
    description:
        'How to ask for legal aid at the State’s expense, what civil mediation is, when the justice of the peace applies and how to find court offices on giustizia.it.',
    seoTitle: 'Justice in Italy: Legal Aid, Mediation and Courts',
    seoDescription:
        'How to request legal aid at the State’s expense, use civil mediation, contact the justice of the peace and find court offices and PEC addresses.',
    mainEntity: 'Ministero della Giustizia',
    topProcedures: ['Legal aid at the State’s expense', 'Civil mediation', 'Finding court offices'],
    lessons: {
        'patrocinio-spese-stato': {
            id: 'patrocinio-spese-stato',
            title: 'Legal Aid at the State’s Expense',
            seoTitle: 'Legal Aid: A Lawyer Paid by the State',
            seoDescription:
                'Who can request legal aid at the State’s expense in civil, administrative, accounting and tax cases, how income limits work and where to file.',
            audience: ['cittadini'],
            mainEntity: 'Ministero della Giustizia',
            summary:
                'People without means can request a lawyer at the State’s expense in civil, administrative, accounting and tax cases, if the claim is not manifestly unfounded.',
            steps: [
                'Read the Ministry of Justice page “Legal aid at the State’s expense in civil and administrative proceedings”.',
                'Check the income limit in DPR 115/2002 on the updated official source (Ministry or bar council): Busssola does not fix the amount because it is revalued periodically.',
                'Choose a lawyer from the legal aid list and file the application with the bar council for the place of the judge or the merits court, as the Ministry says. Attach an identity document, proof of income and the act or fact to be protected.',
                'Alternatively, the person concerned can ask the competent judge, who decides by decree.',
                'Admission covers every instance and related procedures, under the institutional page. Some crime victims have an exception to the income limits: it is described on the same page.',
            ],
            commonErrors: ['Going to the hearing without an application', 'Copying an income cap from a court that is not updated'],
            dontDo: ['Do not pay anyone who promises “guaranteed free legal aid” without a bar council'],
            checklist: ['giustizia.it page read', 'Documented income', 'Lawyer from the list contacted'],
            faqs: [
                {
                    q: 'Does it apply in mediation too?',
                    a: 'The Ministry has regulated legal aid in mediation and negotiation too, following later reforms. For practical operation ask your lawyer and check giustizia.it.',
                },
                {
                    q: 'What if the bar council does not reply?',
                    a: 'The Ministry says you can write to the bar council and, for information, to the Department of Justice Affairs — Civil Justice Directorate — Office III.',
                },
                {
                    q: 'I am a victim of violence: does the income limit apply?',
                    a: 'In criminal proceedings, victims of domestic abuse, stalking and sexual violence can be admitted even above the income limits (art. 76, paragraph 4-ter, d.p.r. 115/2002). The rules are on the giustizia.it page on legal aid in criminal proceedings; for guidance you can call 1522.',
                },
            ],
            officialLinksV2: [{ useWhen: 'Procedure and scope of legal aid', beforeOpening: [] }],
            sources: [
                {
                    title: 'Legal aid at the State’s expense',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'Legal aid at the State’s expense in criminal proceedings (exception for victims)',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements',
                },
            ],
        },
        'mediazione-civile-orientamento': {
            id: 'mediazione-civile-orientamento',
            title: 'Civil Mediation: An Overview',
            seoTitle: 'Civil Mediation: When It Is Required',
            seoDescription:
                'Civil mediation (d.lgs. 28/2010, updated by d.lgs. 149/2022) is run by bodies in the Ministry register and is often a condition for going to court.',
            audience: ['cittadini'],
            mainEntity: 'Ministero della Giustizia',
            summary:
                'Mediation (d.lgs. 28/2010, updated by d.lgs. 149/2022) is run by bodies entered in the Ministry register. In many matters it is a condition for bringing a case.',
            steps: [
                'Open the giustizia.it page on mediation bodies and the mediazione.giustizia.it portal (register of bodies and mediators).',
                'Choose a body entered in the register, not an unlisted “mediator”.',
                'File the application with the body (often with a lawyer, especially if mediation is mandatory: check the current rule on the Ministry website).',
                'If you reach no agreement, the body issues the record you need for the case. Keep it.',
                'Costs and mandatory matters: only the body’s rules and d.lgs. 28/2010 on the giustizia.it site. Do not use non-ministerial price lists.',
            ],
            commonErrors: ['Skipping mandatory mediation and having the case declared inadmissible'],
            dontDo: ['Do not sign records without reading them: they can have binding effects'],
            checklist: ['Body checked in the Ministry register', 'Application filed', 'Record kept'],
            faqs: [
                {
                    q: 'How long does it take?',
                    a: 'The time limits are in d.lgs. 28/2010 and in the body’s rules. Read giustizia.it and the information sheet of the body you choose.',
                },
                {
                    q: 'Can I do it without a lawyer?',
                    a: 'It depends on the matter and on the reforms. The Ministry and the body state when legal assistance is required. In doubt, ask the bar association.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'What mediation is and the register', beforeOpening: [] },
                { useWhen: 'Register of bodies and mediators', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'Mediation bodies — register',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'Civil mediation portal',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'giudice-di-pace-orientamento': {
            id: 'giudice-di-pace-orientamento',
            title: 'Justice of the Peace: An Overview',
            seoTitle: 'Justice of the Peace: When to Use It',
            seoDescription:
                'The justice of the peace handles some civil cases of limited value and certain offences. Check value, forms and costs on giustizia.it and at the office.',
            audience: ['cittadini'],
            mainEntity: 'Ministero della Giustizia',
            summary:
                'The justice of the peace is a court office for some civil cases of limited value and for offences in its competence. Value and forms are checked on giustizia.it.',
            steps: [
                'Open giustizia.it and search for the justice of the peace office for your area (usually linked to the municipality or district).',
                'Check whether your dispute falls to the justice of the peace or the court: value and subject decide. Do not invent the threshold: read it on the updated institutional source.',
                'For fines and administrative appeals, some objections go to the justice of the peace: follow the document you received and the police or justice pages, not forums.',
                'Ask the registry or the office website about opening hours, the unified fee and whether a lawyer is needed (in some minimum-value cases technical defence may not be mandatory: confirm at the office).',
                'If your income is low, consider legal aid at the State’s expense.',
            ],
            commonErrors: ['Filing a justice-of-the-peace case at the court (or the other way round)'],
            dontDo: ['Do not miss the hearing without reading the consequences on the office website'],
            checklist: ['Competent office found on giustizia.it', 'Document or notice read again', 'Costs checked at the registry'],
            faqs: [
                {
                    q: 'What is the maximum value?',
                    a: 'It is set by the code of civil procedure and can change with reforms. Busssola does not publish a number unless it is on the giustizia.it page you consult today.',
                },
                {
                    q: 'Can I go alone?',
                    a: 'In some cases yes. The registry and the office page clarify it. For complex matters a lawyer remains advisable.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'Find offices and competences on giustizia.it', beforeOpening: [] },
                { useWhen: 'If you cannot pay a lawyer', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'Ministero della Giustizia',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'Legal aid at the State’s expense',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'dove-trovare-uffici-giudiziari': {
            id: 'dove-trovare-uffici-giudiziari',
            title: 'Finding Court Offices and Information on giustizia.it',
            seoTitle: 'Court Offices and PEC Addresses on giustizia.it',
            seoDescription:
                'Courts, appeal courts, justices of the peace and ministry competitions are published on giustizia.it. Use the official pages, not Facebook legal-aid groups.',
            audience: ['cittadini'],
            mainEntity: 'Ministero della Giustizia',
            summary:
                'Courts, appeal courts, justices of the peace and Ministry competitions are published on giustizia.it. It is the starting point, not Facebook “legal protection” groups.',
            steps: [
                'Use the giustizia.it search engine for the office (city plus “tribunale” or “giudice di pace”).',
                'Check PEC, opening hours and forms on the office page, not on aggregator sites.',
                'For justice staff competitions, the Ministry also publishes on inPA.',
                'For mediation and legal aid, go back to the national pages cited in this module.',
            ],
            commonErrors: ['Sending documents to a PEC address copied from a site that is not .giustizia.it'],
            dontDo: ['Do not pay anyone selling “court forms” that are already available at the registry'],
            checklist: [
                'giustizia.it URL checked',
                'Office PEC copied from the institutional page',
                'Use the giustizia.it search engine for the office (city plus “tribunale” or “giudice di pace”).',
                'Check PEC, opening hours and forms on the office page, not on aggregator sites.',
                'For justice staff competitions, the Ministry also publishes on inPA.',
            ],
            faqs: [
                {
                    q: 'Is the online civil trial for citizens?',
                    a: 'The online civil trial is used mainly by lawyers. Citizens follow the office instructions or get assistance.',
                },
                {
                    q: 'Can I call the judge?',
                    a: 'No. You communicate with the registry and your defence lawyer, under the office rules.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'Institutional portal', beforeOpening: [] },
                { useWhen: 'Public competitions, including the Ministry’s', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'giustizia.it',
                    organization: 'Ministero della Giustizia',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
    },
}
