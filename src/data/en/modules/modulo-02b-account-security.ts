import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_02B: EnglishModuleTranslation = {
    id: 'modulo-02b-account-security',
    title: 'Privacy & Account Checkup',
    subtitle: 'Guided audits of Google tracking and setting up digital legacy contacts',
    description:
        'Step-by-step guides to review and purge stored Google activity, revoke stale third-party app links and configure official Apple and Google digital inheritance contacts.',
    seoTitle: 'Google Privacy Checkup & Digital Inheritance in Italy',
    seoDescription:
        'How to review Google location and web history auto-deletion and set up an Apple Legacy Contact or Google Inactive Account Manager.',
    mainEntity: 'Google / Apple',
    topProcedures: [
        'Google Privacy Checkup: clearing activity and tracking',
        'Digital legacy: naming an Apple Legacy Contact or Google trusted person',
    ],
    italianOnlyLessons: {
        'data-breach-response': {
            id: 'data-breach-response',
            title: 'Data Breach: If Your Personal Data Was Leaked',
            summary:
                'Currently available only in Italian while the Garante Privacy data-breach guidance URL cited in the lesson (HTTP 404) is updated.',
            reason: 'Primary Italian source URL (https://www.garanteprivacy.it/temi/data-breach) returns HTTP 404.',
        },
    },
    lessons: {
        'google-privacy-audit': {
            id: 'google-privacy-audit',
            title: 'Google Privacy Checkup: Full Data Clean-Up',
            seoTitle: 'Google Privacy Checkup: Auto-Delete History & Permissions',
            seoDescription:
                'How to open Google Privacy Checkup, enable 3-month auto-delete for location and web activity and disconnect unused third-party apps.',
            audience: ['Adults', 'Minors', 'Prevention'],
            mainEntity: 'Google',
            summary:
                'Learn how to inspect and erase location history, search records and video history stored about you by Google.',
            scenario:
                'You realise Google knows where you went over the past 5 years, what you searched for and which products you viewed. You want to curb this data collection without giving up Google services.',
            question: 'How can I stop Google from tracking my every move?',
            whatIsHappening:
                'Google collects usage data to personalise services and target advertising. However, it provides an official Privacy Checkup tool so you can choose what stays and what auto-deletes.',
            warningSigns: [
                'You receive monthly “Location Timeline” email summaries you do not recall activating.',
                'You see advertisements mirroring searches carried out months earlier.',
                'Your Google account remains connected to dozens of old apps or websites you no longer use.',
            ],
            doNow: [
                'Open “Data & privacy” inside your Google Account.',
                'Run the guided “Privacy Checkup”.',
                'Enable “Auto-delete” for Timeline / Location History and Web & App Activity (recommended window: 3 months).',
                'Check “Your connections to third-party apps and services” and unlink those you no longer use.',
            ],
            steps: [
                'Open “Data & privacy” inside your Google Account.',
                'Run the guided “Privacy Checkup”.',
                'Enable “Auto-delete” for Timeline / Location History and Web & App Activity (recommended window: 3 months).',
                'Check “Your connections to third-party apps and services” and unlink those you no longer use.',
            ],
            dontDo: [
                'Do not leave permanent location history turned on if you only need live navigation occasionally.',
                'Do not share live Google Maps location indefinitely with broad contacts.',
                'Do not ignore security alert emails sent by Google.',
            ],
            preserveEvidence: [
                'Before erasing history, you can download a copy of all stored data through “Google Takeout”.',
            ],
            askHelpWhen: [
                'If you spot locations or searches in your history that you are certain you never made (a sign of unauthorised account access).',
                'If certain tracking controls appear locked by an unfamiliar admin profile.',
            ],
            whoCanHelp: [
                'Google Safety Centre',
                'Garante Privacy (Tracking Guidance)',
                'Digital privacy specialists',
            ],
            checklist: [
                'Google Privacy Checkup run',
                'Auto-delete enabled',
                'Third-party app links reviewed',
                'Location Timeline turned off',
            ],
            sources: [
                {
                    title: 'Google Privacy Checkup',
                    organization: 'Google Account',
                    usedFor: 'Direct link to Google’s official data-management tool.',
                },
                {
                    title: 'Delete Your Activity History',
                    organization: 'Google Support',
                    usedFor: 'Technical instructions for clearing browsing and search activity.',
                },
            ],
            faqs: [
                {
                    q: '“Google Privacy Checkup: Full Data Clean-Up”: what is the commonest mistake to avoid?',
                    a: 'Do not leave permanent location history turned on if you only need live navigation occasionally.',
                },
                {
                    q: '“Google Privacy Checkup: Full Data Clean-Up”: who can I ask for help?',
                    a: 'You can turn to Google Safety Centre; Garante Privacy (Tracking Guidance); digital privacy specialists—especially if you spot locations or searches in your history that you are certain you never made (a sign of unauthorised account access).',
                },
                {
                    q: '“Google Privacy Checkup: Full Data Clean-Up”: what is the first step?',
                    a: 'Open “Data & privacy” inside your Google Account.',
                },
            ],
        },
        'digital-inheritance-setup': {
            id: 'digital-inheritance-setup',
            title: 'Digital Inheritance: Setting Up a Trusted Legacy Contact',
            seoTitle: 'Digital Inheritance in Italy: Apple Legacy Contact & Google',
            seoDescription:
                'How to nominate an Apple Legacy Contact and configure Google Inactive Account Manager without ever sharing your passwords on paper.',
            audience: ['Adults'],
            mainEntity: 'Google / Apple',
            summary:
                'Decide today what happens to your cloud photos, emails and accounts if you are no longer around tomorrow.',
            scenario:
                'You store thousands of cloud photographs and key documents online. Should something happen to you, relatives would have no way in, and tech platforms may purge inactive accounts after an inactivity window.',
            question: 'Can I nominate an heir for my digital accounts and data?',
            whatIsHappening:
                'Apple and Google provide official built-in features to nominate a Legacy Contact or trusted heir who can access your data lawfully and securely without needing your personal password (which should never be shared).',
            warningSigns: ['N/A — This is preventive planning.'],
            doNow: [
                'On iPhone: go to Settings > [Your Name] > Sign-In & Security > Legacy Contact and add a trusted person.',
                'On Google: open “Inactive Account Manager” and set after how many months of inactivity your chosen data goes to loved ones.',
                'Tell your chosen contact that they will need the digital “access key”: without that key, access cannot be unlocked.',
            ],
            steps: [
                'On iPhone: go to Settings > [Your Name] > Sign-In & Security > Legacy Contact and add a trusted person.',
                'On Google: open “Inactive Account Manager” and set after how many months of inactivity your chosen data goes to loved ones.',
                'Tell your chosen contact that they will need the digital “access key”: without that key, access cannot be unlocked.',
            ],
            dontDo: [
                'Do not leave passwords written on loose paper in unsafe drawers: official legacy tools are safer and legally valid.',
                'Do not put it off: configuration takes a few minutes and protects a lifetime of memories.',
            ],
            preserveEvidence: [
                'Store a printed copy of the Apple “Legacy Contact Access Key” safely alongside your will or key estate papers.',
            ],
            askHelpWhen: [
                'If you hold cryptocurrencies or digital financial assets requiring estate planning: consult a specialist Italian notary (notaio).',
            ],
            whoCanHelp: [
                'Apple Support / Google Support',
                'Notaries experienced in Digital Inheritance',
            ],
            checklist: [
                'Apple Legacy Contact configured',
                'Google Inactive Account Manager set',
                'Legacy access key shared safely',
                'Digital financial assets planned',
            ],
            sources: [
                {
                    title: 'How to Add a Legacy Contact for Your Apple ID',
                    organization: 'Apple Support',
                    usedFor: 'Technical setup instructions for Apple digital legacy.',
                },
                {
                    title: 'About Inactive Account Manager',
                    organization: 'Google Help',
                    usedFor: 'Google account inactivity planning procedure.',
                },
            ],
            faqs: [
                {
                    q: '“Digital Inheritance: Setting Up a Trusted Legacy Contact”: what is the commonest mistake to avoid?',
                    a: 'Do not leave passwords written on loose paper in unsafe drawers: official legacy tools are safer and legally valid.',
                },
                {
                    q: '“Digital Inheritance: Setting Up a Trusted Legacy Contact”: who can I ask for help?',
                    a: 'You can turn to Apple Support / Google Support; Notaries experienced in Digital Inheritance—especially if you hold cryptocurrencies or digital financial assets requiring estate planning: consult a specialist Italian notary (notaio).',
                },
                {
                    q: '“Digital Inheritance: Setting Up a Trusted Legacy Contact”: what is the first step?',
                    a: 'On iPhone: go to Settings > [Your Name] > Sign-In & Security > Legacy Contact and add a trusted person.',
                },
            ],
        },
    },
}
