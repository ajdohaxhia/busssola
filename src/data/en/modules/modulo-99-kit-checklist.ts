import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_99: EnglishModuleTranslation = {
    id: 'modulo-99-kit-checklist',
    title: 'Document Kits and Checklists',
    subtitle: 'Personal documents, account security and a stolen phone',
    description:
        'Ready-to-use checklists: the personal documents to keep in digital and paper form, the security settings for your main accounts and what to do at once if your phone is stolen.',
    seoTitle: 'Kits and Checklists: Documents, Accounts, Stolen Phone',
    seoDescription:
        'Checklists to keep your personal documents ready, secure email and social accounts with 2FA and backup codes, and react fast when a phone is stolen.',
    mainEntity: 'Ministero dell’Interno',
    topProcedures: ['Personal document kit', 'Account security kit', 'Stolen phone kit'],
    lessons: {
        'kit-documenti-personali': {
            id: 'kit-documenti-personali',
            title: 'Personal Document Kit',
            seoTitle: 'Personal Document Kit: What to Keep Ready',
            seoDescription:
                'Which personal documents to scan and keep in digital and paper form: identity card, health card, tax code, licence, passport and CIE PIN and PUK codes.',
            audience: ['cittadini'],
            mainEntity: 'Ministero dell’Interno',
            summary: 'Everything you should always have ready in digital and paper form.',
            steps: [
                'Scan your identity card (front and back)',
                'Scan your health card',
                'Save your tax code as a PDF',
                'Create a protected folder on the cloud or a USB stick',
                'Keep a paper copy in a safe place at home',
            ],
            commonErrors: [
                'Saving document scans in unprotected or shared folders.',
                'Not updating the kit when a document is renewed.',
                'Sending document copies to anyone who asks in a chat without checking who they are.',
            ],
            checklist: [
                'Valid identity card',
                'Health card or EHIC',
                'Driving licence',
                'Passport (if you have one)',
                'CIE PIN and PUK codes',
                'SPID credentials (without the password)',
            ],
            faqs: [
                {
                    q: '“Personal Document Kit”: what is the commonest mistake to avoid?',
                    a: 'Saving document scans in unprotected or shared folders.',
                },
                {
                    q: '“Personal Document Kit”: what is the first step?',
                    a: 'Scan your identity card (front and back).',
                },
            ],
            sources: [
                {
                    title: 'ANPR – citizen area',
                    organization: 'Ministero dell’Interno',
                    usedFor: 'Digital documents and certificates',
                },
            ],
        },
        'kit-sicurezza-account': {
            id: 'kit-sicurezza-account',
            title: 'Account Security Kit',
            seoTitle: 'Account Security Kit: 2FA and Backup Codes',
            seoDescription:
                'A checklist to lock down your main digital accounts: two-factor authentication on email, social and messaging, backup codes and a password manager.',
            audience: ['adults', 'minors'],
            mainEntity: 'ACN',
            summary: 'A checklist to lock down your most important digital logins.',
            steps: [
                'Turn on 2FA (authenticator app) for your main email',
                'Turn on 2FA for social media (Instagram, Facebook, LinkedIn)',
                'Turn on 2FA for messaging (WhatsApp, Telegram)',
                'Download and print the backup codes',
                'Check the connected devices',
            ],
            commonErrors: [
                'Using SMS as the only second factor when apps or passkeys are available.',
                'Saving backup codes in the same place as the password.',
                'Not checking devices and sessions linked to your accounts from time to time.',
            ],
            checklist: [
                'Password manager set up',
                'Different password for each site',
                '2FA on wherever possible',
                'Backup codes saved offline',
                'Recovery email up to date',
            ],
            faqs: [
                {
                    q: '“Account Security Kit”: what is the commonest mistake to avoid?',
                    a: 'Using SMS as the only second factor when apps or passkeys are available.',
                },
                {
                    q: '“Account Security Kit”: what is the first step?',
                    a: 'Turn on 2FA (authenticator app) for your main email.',
                },
            ],
            sources: [
                {
                    title: 'National Cybersecurity',
                    organization: 'ACN',
                    usedFor: 'Security guidelines',
                },
            ],
        },
        'kit-telefono-rubato': {
            id: 'kit-telefono-rubato',
            title: 'Stolen Phone Kit',
            seoTitle: 'Stolen Phone: What to Do Immediately',
            seoDescription:
                'What to do at once if your smartphone is lost or stolen: find it, lock it and wipe it remotely, block the SIM, warn your bank and file a report with the IMEI.',
            audience: ['adults', 'victims'],
            mainEntity: 'Polizia Postale',
            summary: 'What to do immediately if you lose your smartphone or it is stolen.',
            steps: [
                'Use “Find my device” from another PC',
                'Lock the device and turn on remote “Wipe”',
                'Call your operator to block the SIM',
                'Contact your bank to block payment apps',
                'File a report, giving the IMEI code',
            ],
            commonErrors: [
                'Waiting before blocking the SIM and banking apps.',
                'Not filing a report: it is needed for the operator and for any unlawful use of the number.',
                'Forgetting to change the password of the email and accounts linked to the phone.',
            ],
            checklist: [
                'IMEI retrieved',
                'SIM blocked',
                'Bank informed',
                'Main account password changed',
                'Report filed',
            ],
            faqs: [
                {
                    q: '“Stolen Phone Kit”: what is the commonest mistake to avoid?',
                    a: 'Waiting before blocking the SIM and banking apps.',
                },
                {
                    q: '“Stolen Phone Kit”: what is the first step?',
                    a: 'Use “Find my device” from another PC.',
                },
            ],
            sources: [
                {
                    title: 'Commissariato Online',
                    organization: 'Polizia Postale',
                    usedFor: 'Theft report',
                },
            ],
        },
    },
}
