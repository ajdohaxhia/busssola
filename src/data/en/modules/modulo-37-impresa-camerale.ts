import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_37: EnglishModuleTranslation = {
    id: 'modulo-37-impresa-camerale',
    title: 'Sole Traders and the Companies Register',
    subtitle: 'Company reports, opening a business and the business PEC',
    description:
        'How to get and read a company report (visura camerale), open a sole trader business with the single communication and keep the business PEC in the register.',
    seoTitle: 'Companies Register: visura, Sole Trader, PEC',
    seoDescription:
        'How to download a free company report with SPID, read its fields, open a sole trader business with ComUnica and keep a valid business PEC.',
    mainEntity: 'Registro Imprese / InfoCamere',
    topProcedures: ['Getting a company report', 'Opening a sole trader business', 'Business PEC'],
    lessons: {
        'visura-camerale-come-ottenerla': {
            id: 'visura-camerale-come-ottenerla',
            title: 'How to Get a Company Report',
            seoTitle: 'Visura Camerale: Free Download with SPID',
            seoDescription:
                'The company report is the official record of a business. Owners and legal representatives download it free from impresa.italia.it with SPID or CNS.',
            audience: ['lavoratori', 'cittadini'],
            mainEntity: 'Registro Imprese / InfoCamere',
            summary:
                'The company report is the official document of a business (registered office, tax code and VAT number, activity, officers). The owner or legal representative downloads it free from impresa.italia.it with SPID or CNS.',
            steps: [
                'If you are the owner or legal representative, log in to impresa Italia (website or app) with SPID or CNS.',
                'Download the updated report, in English too if the service allows it, and check the PEC, registered office, activity and staff numbers.',
                'If you are not the business, buy the report from the Companies Register or InfoCamere channels (Telemaco or the chamber desk), not from unknown sites. The business name or tax code is enough to find it; then check its status, registered office and PEC.',
                'Distinguish ordinary report, historical report and certificate: InfoCamere lists the types.',
                'Use the report for banks, calls and suppliers: it has a date and a chamber origin.',
            ],
            commonErrors: ['Paying a broker for your own company report, which is free on impresa Italia'],
            dontDo: ['Do not send full reports on insecure chats: they contain personal and business data'],
            checklist: ['impresa Italia or chamber desk access', 'Report PDF saved', 'PEC and registered office correct'],
            faqs: [
                {
                    q: 'Are a report and a certificate the same?',
                    a: 'No. InfoCamere distinguishes reports and certificates (registry, historical, artisans’ register, etc.). The certificate has a different value; choose the one the call asks for.',
                },
                {
                    q: 'Is it needed for professionals without a company?',
                    a: 'Anyone not in the Companies Register has no company report. Professionals use the Revenue Agency (VAT number) and, if enrolled, their professional register or fund.',
                },
            ],
            officialLinksV2: [{ useWhen: 'Types of report and impresa Italia', beforeOpening: [] }],
            sources: [
                {
                    title: 'Ordinary and historical company report',
                    organization: 'Registro Imprese / InfoCamere',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'impresa-individuale-orientamento': {
            id: 'impresa-individuale-orientamento',
            title: 'Opening a Sole Trader Business: An Overview',
            seoTitle: 'Sole Trader in Italy: ComUnica and Requirements',
            seoDescription:
                'Sole trader and artisan businesses go through ComUnica (chamber, Revenue Agency, INPS, INAIL), not the AA9/12 form alone. You need a digital signature and the right ATECO code.',
            audience: ['lavoratori'],
            mainEntity: 'Registro Imprese / Ade',
            summary:
                'Sole trader and artisan businesses go through the single communication (chamber, Revenue Agency, INPS, INAIL), not the AA9/12 form alone. You need a digital signature and the right ATECO code.',
            steps: [
                'Distinguish profession (Revenue Agency AA9/12) from business or REA (ComUnica). The Revenue Agency explains it in the VAT sheet.',
                'Prepare identity, ATECO code, registered office and any municipal SCIA or SUAP notice if the activity requires one.',
                'Send ComUnica to the competent Companies Register office with a digital signature (a CNS card also works) and the software the Register indicates: the chamber forwards it to the Revenue Agency, INPS and INAIL.',
                'After registration, download the report and check the VAT number and activity code.',
                'Register with the INPS artisans or traders schemes if due: the forms are in ComUnica.',
            ],
            commonErrors: [
                'Opening only the Revenue Agency VAT number and staying outside the Companies Register',
                'Sending both AA9/12 and ComUnica, which creates inconsistent records',
            ],
            dontDo: [
                'Do not start a regulated activity (food, artisan, etc.) without the qualifications or SCIA required by the municipality',
                'Do not sign ready-made filings without reading the ATECO code and registered office',
            ],
            checklist: ['ComUnica sent', 'Check report', 'INPS or INAIL if required'],
            faqs: [
                {
                    q: 'How long does it take?',
                    a: 'It depends on the chamber and the bodies. The ComUnica receipt proves sending; registration is checked in the report.',
                },
                {
                    q: 'Can I stay on the flat-rate tax regime?',
                    a: 'The Revenue Agency tax regime is separate from chamber registration. Check the flat-rate requirements on the Agency sheet.',
                },
                {
                    q: 'Do I need an accountant?',
                    a: 'It is not mandatory, but the digital signature and chamber forms are technical: you can get help from an intermediary.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'Revenue Agency: ComUnica for Companies Register members', beforeOpening: [] },
                { useWhen: 'AA9/12 only if you are not in the RI or REA', beforeOpening: [] },
                { useWhen: 'Afterwards: check report', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'VAT registration and single communication',
                    organization: 'Agenzia delle Entrate',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'Company report',
                    organization: 'Registro Imprese',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'leggere-visura-camerale': {
            id: 'leggere-visura-camerale',
            title: 'How to Read a Company Report',
            seoTitle: 'Company Report: What Each Field Means',
            seoDescription:
                'Check company name, registered office, tax code and VAT number, status (active, inactive, insolvency), activity, directors and PEC in a company report.',
            audience: ['cittadini', 'lavoratori'],
            mainEntity: 'Registro Imprese',
            summary:
                'Check name, registered office, tax code and VAT number, status (active, inactive, bankruptcy), activity, directors and PEC. InfoCamere lists the fields of the ordinary and historical report.',
            steps: [
                'Check that the company name and tax code match the contract or invoice.',
                'Read the business status and any insolvency proceedings in the historical report if you need a deeper check.',
                'PEC and registered office are the addresses for official notices: use them instead of a generic email.',
                'If you are the owner and the data is wrong, file a change with ComUnica; do not “correct” the report by hand.',
            ],
            commonErrors: ['Trusting only the company’s showcase website without a report'],
            dontDo: ['Do not pay in advance to a business with an unreadable or non-existent report'],
            checklist: ['Tax code and VAT number aligned', 'Business status read', 'PEC noted'],
            faqs: [
                {
                    q: 'Does the report prove honesty?',
                    a: 'No. It proves registration and the data declared to the Register. It does not replace anti-mafia checks, DURC or accounts if the call requires them.',
                },
                {
                    q: 'How often should I update it?',
                    a: 'For your own use, after every change. For third parties, ask for a recent report (same day or a few days old).',
                },
            ],
            officialLinksV2: [{ useWhen: 'Report fields according to InfoCamere', beforeOpening: [] }],
            sources: [
                {
                    title: 'Company report',
                    organization: 'Registro Imprese / InfoCamere',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
        'pec-impresa-e-camera': {
            id: 'pec-impresa-e-camera',
            title: 'Business PEC and the Companies Register',
            seoTitle: 'Business PEC: Register It and Monitor It',
            seoDescription:
                'Registered businesses have a PEC in the Companies Register. AgID regulates PEC; the company report shows the registered address and public bodies notify there.',
            audience: ['lavoratori'],
            mainEntity: 'AgID / Registro Imprese',
            summary:
                'Registered businesses have a PEC in the Register. It is used for official notices. AgID regulates PEC; the company report shows the registered address.',
            steps: [
                'Activate a PEC with a provider listed under the AgID rules.',
                'Report it at registration or with a change to the Companies Register: it must appear in the company report.',
                'Monitor the mailbox: public bodies send official notices there.',
                'The owner’s personal PEC does not replace the business PEC if they are separate.',
            ],
            commonErrors: ['Leaving an expired PEC: official notices still take legal effect'],
            dontDo: ['Do not use a PEC “shared” with strangers'],
            checklist: ['PEC active', 'Address in the company report', 'Delivery notices understood'],
            faqs: [
                {
                    q: 'Is PEC the same as SPID?',
                    a: 'No. SPID identifies the person; PEC is a digital domicile. You need both, for different purposes.',
                },
                {
                    q: 'Where can I check whether a PEC belongs to a business?',
                    a: 'From the company report and, for public bodies, from the IPA. Not from non-institutional lists.',
                },
            ],
            officialLinksV2: [
                { useWhen: 'What PEC is according to AgID', beforeOpening: [] },
                { useWhen: 'PEC in the company report', beforeOpening: [] },
            ],
            sources: [
                {
                    title: 'PEC AgID',
                    organization: 'AgID',
                    usedFor: 'Procedure and requirements on the official site',
                },
                {
                    title: 'Company report',
                    organization: 'Registro Imprese',
                    usedFor: 'Procedure and requirements on the official site',
                },
            ],
        },
    },
}
