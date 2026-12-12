import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_01: EnglishModuleTranslation = {
    id: 'modulo-01-primo-soccorso',
    title: 'Digital First Aid',
    subtitle: 'Immediate response protocols for hijacked accounts and leaked OTP codes',
    description:
        'Emergency step-by-step protocols to act fast when a social or email account is stolen or you have handed over one-time OTP security codes.',
    seoTitle: 'Digital First Aid: Hijacked Account & Leaked OTP Protocols',
    seoDescription:
        'What to do in the first 10 minutes if your social or email account is hacked or you shared an OTP code by SMS: bank blocks, SPID suspension and Polizia Postale reporting.',
    mainEntity: 'Polizia Postale / ACN',
    topProcedures: [
        'Stolen account: actions in the first 10 minutes',
        'I gave OTP codes to someone: immediate damage control',
    ],
    lessons: {
        'account-hacked-10min': {
            id: 'account-hacked-10min',
            title: 'Stolen Account: First 10 Minutes',
            seoTitle: 'Hacked Account in Italy: First 10 Minutes Protocol',
            seoDescription:
                'Immediate steps to try recovering a stolen social media or email account, lock out active sessions, warn contacts and file a Polizia Postale report.',
            audience: ['Adults', 'Minors', 'Victims'],
            mainEntity: 'Polizia Postale',
            summary:
                'Immediate steps to try to regain control of a social media or email account that has just been hijacked.',
            prerequisites: ['Suspected or confirmed hacked account'],
            whatToPrepare: [
                'Access to your recovery email account',
                'Identity document (in case video-selfie verification is required)',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes for the initial actions',
            steps: [
                'Try changing your password right away: if you can still sign in, log out all other active sessions immediately',
                'Use official recovery portals only: instagram.com/hacked or facebook.com/hacked',
                'Check your email inbox: search for “Password changed” or “Email changed” notices and click “This wasn’t me”',
                'Warn your contacts through another channel (WhatsApp, SMS): the attacker may message them asking for money in your name',
                'If you handed over OTP codes, also block any bank cards or accounts linked to the same phone number straight away',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To report digital identity theft to Italy’s cybercrime police',
                    beforeOpening: ['Keep the URL of your compromised profile ready'],
                },
            ],
            commonErrors: [
                'Contacting fake “account recovery hackers” on Instagram or Telegram: they are secondary scams',
                'Waiting until the next day to act: every minute counts',
            ],
            dontDo: [
                'Never pay any ransom to get your account back',
            ],
            ifYouHaveProblems: [
                'If you cannot recover access, file a formal report with Polizia Postale to establish evidence against anything the thief publishes',
            ],
            checklist: [
                'Password changed (if still accessible)',
                'Active sessions logged out',
                'Friends and contacts warned',
                'Recovery email security checked',
            ],
            sources: [
                {
                    title: 'Compromised Account Recovery (in Italian)',
                    organization: 'Polizia Postale',
                    usedFor: 'Emergency response protocol',
                },
            ],
            faqs: [
                {
                    q: '“Stolen Account: First 10 Minutes”: how long does it take?',
                    a: 'Estimated time: 10 minutes for the initial actions.',
                },
                {
                    q: '“Stolen Account: First 10 Minutes”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“Stolen Account: First 10 Minutes”: what is the commonest mistake to avoid?',
                    a: 'Contacting fake “account recovery hackers” on Instagram or Telegram: they are secondary scams.',
                },
                {
                    q: '“Stolen Account: First 10 Minutes”: what should I have ready?',
                    a: 'Access to your recovery email account; identity document (in case video-selfie verification is required); suspected or confirmed hacked account.',
                },
            ],
        },
        'otp-shared-sos': {
            id: 'otp-shared-sos',
            title: 'I Gave OTP Codes to Someone',
            seoTitle: 'Shared an OTP Code by SMS? Immediate Steps in Italy',
            seoDescription:
                'What to do right away if you read out or sent a single-use OTP security code for your Italian bank, WhatsApp, email or SPID digital identity.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'ACN / Polizia Postale',
            summary:
                'If you read out or sent a one-time code received by SMS to a stranger, you are in immediate danger. Here is what to do straight away.',
            prerequisites: ['Having shared a secret one-time code (OTP)'],
            whatToPrepare: [
                'Your bank’s emergency blocking numbers',
                'Valid identity document',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes',
            steps: [
                'If the code was for your bank: call your bank’s emergency account/card blocking number immediately',
                'If the code was for WhatsApp or social media: attempt to re-verify straight away to kick out the intruder',
                'If the code was for SPID (Italy’s Public Digital Identity System): contact your Identity Provider immediately and ask for temporary suspension',
                'Change the password of your main email account',
                'Report the incident: giving away an OTP is equivalent to handing over the keys to your house',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To report what happened to the Italian authorities',
                    beforeOpening: ['Note the exact time you shared the OTP code'],
                },
            ],
            commonErrors: [
                'Thinking “it is just a number”: an OTP acts as your digital authorisation signature',
                'Hanging up with your bank before receiving confirmation that cards and transfers are blocked',
            ],
            dontDo: [
                'Do not trust the caller if they ring back claiming “it was a mistake”',
            ],
            ifYouHaveProblems: [
                'If money has already been stolen, an official police report is indispensable when applying for bank reimbursement',
            ],
            checklist: [
                'Bank account/cards blocked',
                'SPID provider contacted',
                'Social/messaging account re-verified',
                'Police report ready',
            ],
            sources: [
                {
                    title: 'Social Engineering Security Alert (in Italian)',
                    organization: 'National Cybersecurity Agency (ACN)',
                    usedFor: 'Risk definition and response framework',
                },
            ],
            faqs: [
                {
                    q: '“I Gave OTP Codes to Someone”: how long does it take?',
                    a: 'Estimated time: 5 minutes.',
                },
                {
                    q: '“I Gave OTP Codes to Someone”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“I Gave OTP Codes to Someone”: what is the commonest mistake to avoid?',
                    a: 'Thinking “it is just a number”: an OTP acts as your digital authorisation signature.',
                },
                {
                    q: '“I Gave OTP Codes to Someone”: what should I have ready?',
                    a: 'Your bank’s emergency blocking numbers; valid identity document; having shared a secret one-time code (OTP).',
                },
            ],
        },
    },
}
