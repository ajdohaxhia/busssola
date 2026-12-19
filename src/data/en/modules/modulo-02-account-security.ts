import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_02: EnglishModuleTranslation = {
    id: 'modulo-02-account-security',
    title: 'Account Security & Passwords',
    subtitle: 'Two-factor authentication (2FA) and passwordless Passkeys',
    description:
        'Practical procedures to lock down your online accounts and protect your digital identity with app-based 2FA and biometric Passkeys.',
    seoTitle: 'Account Security in Italy: 2FA and Passkeys Guide',
    seoDescription:
        'Step-by-step Italian cybersecurity guidance based on ACN and FIDO Alliance: enabling app-based two-factor authentication (2FA) and setting up Passkeys.',
    mainEntity: 'ACN / AgID',
    topProcedures: [
        'How to activate two-factor authentication (2FA)',
        'How to use Passkeys instead of traditional passwords',
    ],
    lessons: {
        'password-strategy': {
            id: 'password-strategy',
            title: 'How to Create Strong Passwords',
            seoTitle: 'Strong Passwords: The Modern Length-Based Strategy',
            seoDescription:
                'Why changing passwords every 3 months is outdated, how to build a long passphrase, avoid personal data and use a unique password for every important account.',
            audience: ['Adults', 'Minors', 'Prevention'],
            mainEntity: 'AgID / ACN',
            summary:
                'The old rules (changing your password every 3 months) are outdated. Here is the modern strategy based on length and uniqueness.',
            prerequisites: ['An account to protect'],
            whatToPrepare: ['A sheet of paper (only to note the master password temporarily)'],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes',
            steps: [
                'Use at least 12-14 characters (length matters more than complexity)',
                'Create a “passphrase”: a long sentence that is easy to remember (e.g. “TheBlueCatRunsOnTheRoofs2024!”)',
                'Never use personal data (dates of birth, names of children or pets)',
                'Use a different password for every important site (email, bank, social media)',
                'Do not write them on sticky notes attached to your PC',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To read the national cybersecurity guidelines in more depth',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Using the same password everywhere',
                'Using passwords such as “Password123” or “Admin”',
                'Saving passwords in the browser without a system master password',
            ],
            dontDo: [
                'Never share your passwords via chat or email',
                'Never dictate your passwords over the phone',
            ],
            ifYouHaveProblems: [
                'If you fear a password has been stolen, change it immediately everywhere it is used',
            ],
            checklist: [
                'Password at least 12 characters long',
                'Unique for this site',
                'No obvious personal data',
            ],
            sources: [
                {
                    title: 'Advice for citizens: Strong passwords',
                    organization: 'National Cybersecurity Agency (ACN)',
                    usedFor: 'Security standard',
                },
            ],
            faqs: [
                {
                    q: '“How to Create Strong Passwords”: how long does it take?',
                    a: 'Indicative time: 5 minutes.',
                },
                {
                    q: '“How to Create Strong Passwords”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to Create Strong Passwords”: what is the commonest mistake to avoid?',
                    a: 'Using the same password everywhere.',
                },
                {
                    q: '“How to Create Strong Passwords”: what should I have ready?',
                    a: 'A sheet of paper (only to note the master password temporarily); an account to protect.',
                },
            ],
        },
        '2fa-activation': {
            id: '2fa-activation',
            title: 'How to Enable 2FA',
            seoTitle: 'Enable Two-Factor Authentication (2FA) with an App',
            seoDescription:
                'Why authenticator apps beat SMS codes and step-by-step instructions to enable 2FA and store offline backup codes safely.',
            audience: ['Adults', 'Minors', 'Prevention'],
            mainEntity: 'AgID / ACN',
            summary:
                'Two-factor authentication (2FA) is the most effective protection: even if criminals steal your password, they still cannot get into your account.',
            prerequisites: ['Smartphone'],
            whatToPrepare: ['Authenticator app (e.g. Google Authenticator, Bitwarden, Authy)'],
            estimatedCosts: 'Free',
            timeToComplete: '10 minutes',
            steps: [
                'Download an authenticator app (far safer than SMS text verification)',
                'Open the Security settings of your account (Google, Instagram, Amazon, etc.)',
                'Look for “Two-factor authentication” or “Two-step verification”',
                'Scan the QR code displayed on screen using the authenticator app',
                'Type in the 6-digit code generated by the app to confirm activation',
                'IMPORTANT: Save the backup recovery codes provided and store them safely outside your phone',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To learn why SMS verification is weaker than authenticator apps',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Uninstalling the authenticator app before saving your backup recovery codes',
                'Assuming a strong password alone keeps an account safe',
            ],
            dontDo: [
                'Never read out or send anyone the 6-digit security codes received by SMS or inside your app',
            ],
            ifYouHaveProblems: [
                'If you lose access to the authenticator app and do not have backup codes, you will have to contact the service’s support team and verify your identity documents',
            ],
            checklist: [
                'Authenticator app installed',
                '2FA enabled across critical accounts',
                'Backup recovery codes saved and printed',
            ],
            sources: [
                {
                    title: 'Account Security Guidelines (in Italian)',
                    organization: 'National Cybersecurity Agency (ACN)',
                    usedFor: '2FA methodology',
                },
            ],
            faqs: [
                {
                    q: '“How to Enable 2FA”: how long does it take?',
                    a: 'Estimated time: 10 minutes.',
                },
                {
                    q: '“How to Enable 2FA”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to Enable 2FA”: what is the commonest mistake to avoid?',
                    a: 'Uninstalling the authenticator app before saving your backup recovery codes.',
                },
                {
                    q: '“How to Enable 2FA”: what should I have ready?',
                    a: 'Authenticator app (e.g. Google Authenticator, Bitwarden, Authy); smartphone.',
                },
            ],
        },
        'passkey-guide': {
            id: 'passkey-guide',
            title: 'How to Use Passkeys',
            seoTitle: 'How Passkeys Work: Phishing-Resistant Biometric Sign-In',
            seoDescription:
                'How to replace vulnerable passwords with Passkeys linked to fingerprint or face unlock across Google, Apple and Microsoft accounts.',
            audience: ['Adults', 'Advanced'],
            mainEntity: 'FIDO Alliance',
            summary:
                'Passkeys replace traditional passwords with your phone’s biometric unlock (fingerprint or facial recognition). They represent the modern standard in account defence.',
            prerequisites: [
                'Modern smartphone with biometric lock enabled',
                'Compatible service account (Google, Apple, Microsoft, Amazon)',
            ],
            whatToPrepare: ['Smartphone signed in to your account'],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes',
            steps: [
                'Open your account’s security settings in your browser',
                'Select “Passkeys” or “Sign-in keys”',
                'Click “Create a passkey”',
                'Follow the prompt on your smartphone to confirm with your fingerprint or face',
                'On your next sign-in, you will not type any password: unlocking your phone signs you in safely. Because it is not a code you type, a passkey cannot be stolen through phishing',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To understand how Passkey technology prevents phishing attacks',
                    beforeOpening: [],
                },
            ],
            commonErrors: [
                'Thinking losing your phone means losing your account permanently (Passkeys sync encrypted inside your Google or Apple cloud)',
                'Confusing a cloud Passkey with your local phone lock PIN',
                'Turning sync off and keeping the passkey on a single device with no other way to sign in: if you lose it, you risk being locked out',
            ],
            dontDo: [
                'Never create or store a Passkey on a public or shared device',
            ],
            ifYouHaveProblems: [
                'If your device or the site does not support Passkeys yet, continue using a Password Manager paired with app-based 2FA',
            ],
            checklist: [
                'Primary account protected with a Passkey',
                'Cloud Passkey sync active',
                'No password typed when signing in',
            ],
            sources: [
                {
                    title: 'Passkeys (WebAuthn)',
                    organization: 'FIDO Alliance',
                    usedFor: 'Technical standard explanation',
                },
            ],
            faqs: [
                {
                    q: '“How to Use Passkeys”: how long does it take?',
                    a: 'Estimated time: 5 minutes.',
                },
                {
                    q: '“How to Use Passkeys”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to Use Passkeys”: what is the commonest mistake to avoid?',
                    a: 'Thinking losing your phone means losing your account permanently (Passkeys sync encrypted inside your Google or Apple cloud).',
                },
                {
                    q: '“How to Use Passkeys”: what should I have ready?',
                    a: 'Smartphone signed in to your account; modern smartphone with biometric lock enabled; compatible service account (Google, Apple, Microsoft, Amazon).',
                },
            ],
        },
    },
}
