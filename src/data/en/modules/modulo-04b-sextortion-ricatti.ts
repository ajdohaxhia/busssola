import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_04B: EnglishModuleTranslation = {
    id: 'modulo-04b-sextortion-ricatti',
    title: 'Sextortion (Advanced Protocols)',
    subtitle: 'How to preserve digital evidence for court proceedings',
    description:
        'Practical technical steps to preserve messages, exports and webpages so digital evidence cannot be easily challenged in Italian legal proceedings.',
    seoTitle: 'Preserving Digital Evidence in Italy: Forensic & Export Guide',
    seoDescription:
        'Why screenshots alone may not be enough in Italian legal proceedings, and how to export WhatsApp chats, record chat videos and save web snapshots safely.',
    mainEntity: 'Polizia Postale / Garante Privacy',
    topProcedures: [
        'How to preserve digital evidence with legal weight',
    ],
    italianOnlyLessons: {
        'catfishing-indicators': {
            id: 'catfishing-indicators',
            title: 'Catfishing: Spotting Fake “Bait” Profiles',
            summary:
                'Currently available only in Italian while the Commissariato di PS Online source URL referenced in the lesson (HTTP 404) is updated.',
            reason: 'Only source URL (https://www.commissariatodips.it/approfondimenti/identita-digitale/index.html) returns HTTP 404.',
        },
    },
    lessons: {
        'preserving-digital-evidence': {
            id: 'preserving-digital-evidence',
            title: 'How to Save Evidence With Legal Weight',
            seoTitle: 'How to Save Digital Evidence for Italian Police & Court',
            seoDescription:
                'Practical steps beyond basic screenshots: WhatsApp chat export, screen video recording showing phone numbers and dates, web snapshots and preserving original devices.',
            audience: ['Victims', 'Adults'],
            mainEntity: 'Polizia Postale',
            summary:
                'Screenshots on their own are sometimes not enough. Learn proper methods to preserve chats and files so they hold weight in court.',
            scenario:
                'You are experiencing stalking or blackmail and wish to report it, yet fear the perpetrator could delete messages (such as WhatsApp “Delete for everyone”) or argue screenshots were faked.',
            question: 'What do Italian police need beyond simple screenshots?',
            whatIsHappening:
                'In court, the other side may claim a screenshot was edited in Photoshop. Stronger proof preserves data integrity through forensic extraction or certified exports.',
            warningSigns: [
                'The other person starts deleting messages right after threatening you.',
                'You communicate in apps featuring disappearing messages (Snapchat, Telegram Secret Chats).',
            ],
            doNow: [
                'Use WhatsApp’s “Export Chat” feature (with or without media depending on size) and email the archive to yourself.',
                'Never delete the original conversation from your phone: the device itself remains primary evidence.',
                'Record continuous screen videos as you scroll through the chat, clearly showing the sender’s phone number and dates.',
                'If the content sits on a webpage, use certified “Web Snapshot” services or save the complete webpage (.html file) on a PC.',
            ],
            steps: [
                'Use WhatsApp’s “Export Chat” feature (with or without media depending on size) and email the archive to yourself.',
                'Never delete the original conversation from your phone: the device itself remains primary evidence.',
                'Record continuous screen videos as you scroll through the chat, clearly showing the sender’s phone number and dates.',
                'If the content sits on a webpage, use certified “Web Snapshot” services or save the complete webpage (.html file) on a PC.',
            ],
            dontDo: [
                'Do not alter saved files (never rename them or modify timestamps).',
                'Do not delete the social media account involved before making a full data archive backup (Google Takeout / Meta Download Your Information).',
            ],
            preserveEvidence: [
                'Complete copies of system or chat logs where possible.',
                'Unique social profile IDs (not just display names, which can be changed).',
            ],
            askHelpWhen: [
                'If the offence is serious (abuse, major financial fraud) and requires a formal forensic IT examination.',
            ],
            whoCanHelp: [
                'Party-appointed IT Forensic Experts (CTP — Consulenti Tecnici di Parte)',
                'Polizia Postale (Digital Forensics Unit)',
                'Solicitors or lawyers specialising in cybercrime',
            ],
            checklist: [
                'Chat exported immediately',
                'Original messages kept on device',
                'Screen-scroll video recorded',
                'Profile IDs saved',
            ],
            sources: [
                {
                    title: 'Collecting Online Evidence: Practical Advice (in Italian)',
                    organization: 'Garante Privacy',
                    usedFor: 'Official guidance on preserving harmful online content for evidential use.',
                },
            ],
            faqs: [
                {
                    q: '“How to Save Evidence With Legal Weight”: what is the commonest mistake to avoid?',
                    a: 'Do not alter saved files (never rename them or modify timestamps).',
                },
                {
                    q: '“How to Save Evidence With Legal Weight”: who can I ask for help?',
                    a: 'You can turn to Party-appointed IT Forensic Experts (CTP); Polizia Postale (Digital Forensics Unit); solicitors specialising in cybercrime—especially if the offence is serious (abuse, major financial fraud) and requires a formal forensic IT examination.',
                },
                {
                    q: '“How to Save Evidence With Legal Weight”: what is the first step?',
                    a: 'Use WhatsApp’s “Export Chat” feature (with or without media depending on size) and email the archive to yourself.',
                },
            ],
        },
    },
}
