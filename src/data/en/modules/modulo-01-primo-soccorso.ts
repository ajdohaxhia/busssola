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
                'The email address or phone number you signed up with: you may be asked for them to prove who you are',
            ],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes for the initial actions',
            steps: [
                'Try changing your password right away: if you can still sign in, log out all other active sessions immediately',
                'Use official recovery portals only: instagram.com/hacked or facebook.com/hacked. For WhatsApp, register your number in the app again',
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
                    title: 'How to recover a compromised account (in Italian)',
                    organization: 'WhatsApp',
                    usedFor: 'WhatsApp recovery',
                },
                {
                    title: 'Message history on linked devices (in Italian)',
                    organization: 'WhatsApp',
                    usedFor: 'Chats visible from a linked device',
                },
                {
                    title: 'Recovering and securing a hacked Instagram profile (in Italian)',
                    organization: 'Instagram',
                    usedFor: 'Changed email address and video selfie',
                },
                {
                    title: 'State Police online station (in Italian)',
                    organization: 'Polizia Postale',
                    usedFor: 'Reports and complaints',
                },
            ],
            faqs: [
                {
                    q: 'Can whoever stole my WhatsApp read my old chats?',
                    a: 'Not if they registered your number on another phone: the conversations stay saved on yours. But if they linked a device to your account, they can see the recent ones: open “Linked devices” and log out any you do not recognise.',
                },
                {
                    q: 'They changed the email address on my Instagram: can I undo it?',
                    a: 'Often, yes. Look in your inbox for a message from security@mail.instagram.com and choose the option to secure your account. If that does not work, request a login link or follow the instructions on instagram.com/hacked.',
                },
                {
                    q: 'Instagram is asking me for a video selfie: can I trust it?',
                    a: 'Yes, if it asks during recovery in the app or on instagram.com/hacked. It is used to confirm that it is you, it is not published and it is deleted within 30 days.',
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
                'If money has already been stolen, dispute the transactions with your bank straight away and file a police report',
            ],
            checklist: [
                'Bank account/cards blocked',
                'SPID provider contacted',
                'Social/messaging account re-verified',
                'Police report ready',
            ],
            sources: [
                {
                    title: 'Payment scams and cybersecurity (in Italian)',
                    organization: 'Banca d’Italia',
                    usedFor: 'Refunds when details were given out by phone',
                },
                {
                    title: 'How to recover a compromised account (in Italian)',
                    organization: 'WhatsApp',
                    usedFor: '6-digit code and PIN',
                },
                {
                    title: 'Prime Ministerial Decree of 24 October 2014 on SPID (in Italian)',
                    organization: 'AgID',
                    usedFor: 'Suspension and revocation after unlawful use',
                },
            ],
            faqs: [
                {
                    q: 'I gave the OTP over the phone: will the bank refund me?',
                    a: 'Often not: according to Banca d’Italia, people who give out their account access details by phone are usually not entitled to a refund. Dispute the transaction anyway, because it is up to the bank to prove gross negligence.',
                },
                {
                    q: 'I gave out my WhatsApp code: how do I get my account back?',
                    a: 'Log in again with your number and enter the 6-digit code you receive: whoever got in is logged out. If you are asked for a PIN you do not know, wait 7 days and try again. In the meantime warn your contacts: someone may be writing in your place.',
                },
                {
                    q: 'I had my SPID suspended: how long does it stay blocked?',
                    a: 'At most 30 days, if you report unlawful use. If during that time you send your provider a copy of the police report, the SPID is revoked and you must get a new one; otherwise it becomes active again.',
                },
            ],
        },
    },
}
