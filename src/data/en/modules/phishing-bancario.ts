import type { EnglishModuleTranslation } from '../types'

export const EN_PHISHING_BANCARIO: EnglishModuleTranslation = {
    id: 'phishing-bancario',
    title: 'Bank Phishing Defence',
    subtitle: 'How to spot fake bank SMS texts and emails asking for your login details',
    description:
        'How to distinguish genuine communications from your Italian bank from phishing SMS messages and emails designed to obtain your OTP codes or banking password.',
    seoTitle: 'Bank Phishing in Italy: Spot Fake Bank Texts & Calls',
    seoDescription:
        'How to tell genuine Italian bank security alerts from phishing SMS and email scams: check sender details, protect OTP codes and verify via official channels.',
    mainEntity: 'Italian Banks / Polizia Postale',
    topProcedures: [
        'How to tell a genuine bank notice from a scam',
    ],
    lessons: {
        'phishing-bancario-riconoscere': {
            id: 'phishing-bancario-riconoscere',
            title: 'How to Tell a Genuine Bank Notice from a Scam',
            seoTitle: 'Spot Fake Bank Phishing SMS & Emails in Italy',
            seoDescription:
                'How to protect your Italian bank account: inspect SMS senders, never share OTP codes and verify using the official number on the back of your card.',
            audience: ['Residents', 'Older Adults'],
            mainEntity: 'Banks / Polizia Postale',
            summary: 'Banks will never ask you for your login codes by SMS or via direct links.',
            prerequisites: ['Attention to detail'],
            whatToPrepare: ['Critical judgement'],
            estimatedCosts: 'Free',
            timeToComplete: '5 minutes',
            steps: [
                'Always inspect the sender carefully (often it is a generic mobile number or an odd email domain)',
                'Never click links inside SMS text messages',
                'Go to your bank’s official website by typing the web address manually into your browser',
                'Contact your bank’s official telephone number if you have any doubts',
                'Never share OTP (single-use verification) codes by phone or messaging chat',
            ],
            officialLinksV2: [
                {
                    useWhen: 'To report a scam or read alerts on active bank phishing campaigns.',
                    beforeOpening: ['None'],
                },
            ],
            commonErrors: [
                'Clicking the link inside the SMS message',
                'Replying to the text message or answering the follow-up call',
            ],
            dontDo: [
                'Never share your transaction-authorisation OTP code with anyone',
            ],
            ifYouHaveProblems: [
                'Call your bank’s toll-free number immediately to block your account and cards',
            ],
            checklist: [
                'I verified the sender',
                'I did not click the link',
                'I called the bank’s official number',
                'I reported the phone number',
            ],
            sources: [
                {
                    title: 'Advice Against Phishing',
                    organization: 'Polizia Postale',
                    usedFor: 'Official information on scams',
                },
            ],
            faqs: [
                {
                    q: 'What should I do if I already clicked the link?',
                    a: 'Change your online-banking password right away and call customer support to block any suspicious transaction.',
                },
                {
                    q: '“How to Tell a Genuine Bank Notice from a Scam”: how long does it take?',
                    a: 'Estimated time: 5 minutes.',
                },
                {
                    q: '“How to Tell a Genuine Bank Notice from a Scam”: how much does it cost?',
                    a: 'Free.',
                },
                {
                    q: '“How to Tell a Genuine Bank Notice from a Scam”: what is the most common mistake to avoid?',
                    a: 'Clicking the link inside the SMS message.',
                },
            ],
            newcomersNote:
                'Genuine security alerts from Italian banks ask you to review movements inside your banking app—they never contain clickable links or ask you to read out an OTP code. Always dial the blocking/support number printed on the back of your card.',
        },
    },
}
