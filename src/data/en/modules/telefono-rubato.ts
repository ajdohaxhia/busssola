import type { EnglishModuleTranslation } from '../types'

export const EN_TELEFONO_RUBATO: EnglishModuleTranslation = {
    id: 'telefono-rubato',
    title: 'Emergency: Stolen or Lost Phone',
    description:
        'What to do straight away to block everything, protect your data and try to recover it.',
    seoTitle: 'Stolen or Lost Phone in Italy: What to Do in the First 10 Minutes',
    seoDescription:
        'Immediate steps if your phone is stolen or lost in Italy: block the SIM, use Find My Device, secure your accounts and file a police report for the IMEI block.',
    mainEntity: 'Polizia di Stato',
    topProcedures: ['First 10 minutes after a stolen or lost phone'],
    lessons: {
        'telefono-rubato-primi-passi': {
            id: 'telefono-rubato-primi-passi',
            title: 'What to Do in the First 10 Minutes',
            seoTitle: 'Stolen or Lost Phone: First 10 Minutes Protocol',
            seoDescription:
                'Block the SIM with your operator, activate Lost Mode or Find My Device, change your email and bank passwords and report the theft so the IMEI can be blocked.',
            audience: ['citizens'],
            mainEntity: 'Polizia di Stato',
            summary:
                'Panic is your worst enemy. Here is the operational sequence to lock down your identity. If violence is happening right now, call 112.',
            prerequisites: ['Knowledge of your main email credentials'],
            whatToPrepare: [
                'Your phone’s IMEI (if you noted it down)',
                'Your mobile operator customer code',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '10-15 minutes',
            steps: [
                'Contact your operator immediately to block the SIM',
                'Sign in to “Find My Device” (Google/Apple) from another device',
                'Turn on “Lost mode” or “Lock device”',
                'Change the passwords of your email, bank and social accounts',
                'Sign out of all accounts on active devices',
                'Go to a police station to file a report (required for the IMEI block)',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To file a report.',
                    beforeOpening: ['Identity document'],
                },
            ],
            commonErrors: [
                'Waiting in the hope of finding it',
                'Not blocking the SIM straight away',
                'Not reporting the theft',
            ],
            dontDo: [
                'Do not try to recover it on your own and risk your physical safety',
            ],
            ifYouHaveProblems: [
                'Contact your bank immediately to block linked cards',
            ],
            checklist: [
                'SIM blocked',
                'Google/Apple account protected',
                'Email passwords changed',
                'Police report filed',
                'IMEI reported to the operator',
            ],
            faqs: [
                {
                    q: 'Can I find it if it is switched off?',
                    a: 'If it is switched off, the GPS location is not updated, but “Lost mode” activates the lock as soon as it connects.',
                },
                {
                    q: '“What to Do in the First 10 Minutes”: how long does it take?',
                    a: 'Indicative time: 10-15 minutes.',
                },
                {
                    q: '“What to Do in the First 10 Minutes”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“What to Do in the First 10 Minutes”: what is the commonest mistake to avoid?',
                    a: 'Waiting in the hope of finding it.',
                },
            ],
            sources: [
                {
                    title: 'Polizia Postale advice',
                    organization: 'Polizia di Stato',
                    usedFor: 'Reporting and procedures',
                },
            ],
        },
    },
}
