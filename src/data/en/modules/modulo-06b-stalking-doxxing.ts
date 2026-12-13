import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_06B: EnglishModuleTranslation = {
    id: 'modulo-06b-stalking-doxxing',
    title: 'Cyberstalking (Legal Protection & Spyware)',
    subtitle: 'Questore warning order, AirTag tracking alerts & spyware checks',
    description:
        'How to stop stalking through a Questore warning without going to court, how to handle an unknown tracker and how to spot spyware on your phone.',
    seoTitle: 'Questore Warning Against Stalking & Spyware Checks',
    seoDescription:
        'How the Questore warning order (ammonimento) stops harassment without a lawyer, what to do when a tracker follows you and how to detect stalkerware on Android or iPhone.',
    mainEntity: 'Polizia di Stato / Apple Support',
    topProcedures: [
        'Asking the Questore for a warning order (ammonimento)',
        'Reacting to an unknown AirTag or GPS tracker',
        'Checking a phone for spyware and stalkerware',
    ],
    lessons: {
        'unwanted-tracker-detection': {
            id: 'unwanted-tracker-detection',
            title: 'AirTag and Unknown Trackers',
            seoTitle: 'AirTag and Unknown Trackers: What to Do If You Are Being Followed',
            seoDescription:
                'How to notice a hidden AirTag or GPS tracker, make it sound, scan its serial number, disable it and preserve evidence for the police.',
            audience: ['adults', 'victims'],
            mainEntity: 'Apple Support',
            summary:
                'How to notice whether someone has hidden an AirTag or GPS tracker among your belongings or in your car to follow you.',
            scenario:
                'You receive a notification on your smartphone: “An unknown accessory has been detected moving with you”. Or you find a small round object (an AirTag) in a bag pocket or under your car that does not belong to you.',
            question: 'What should I do if I find an AirTag following me?',
            whatIsHappening:
                'Location trackers (such as Apple AirTags) are useful for finding your keys, but they can be used for stalking. iOS and Android now warn you if a tracker that is not yours moves with you for a certain period of time.',
            warningSigns: [
                'A “Tracker detected” notification on your phone.',
                'A faint acoustic signal coming from your belongings or your car.',
                'Your smartphone shows a map of the movements made together with the unknown tracker.',
            ],
            steps: [
                'Locate the tracker by sound.',
                'Disable the tracker by removing the battery.',
            ],
            doNow: [
                'Use the “Find My” app (iPhone) or the system settings (Android) to make the tracker sound and locate it physically.',
                'If you find the tracker, do not destroy it: scan it with your phone’s NFC (holding it close) to see the serial number and the last 4 digits of the owner’s phone number.',
                'Disable the tracker by removing the battery (for AirTags, turn the back cover anticlockwise).',
                'If you feel in immediate danger, go to a public place or straight to a police station.',
            ],
            dontDo: [
                'Do not go to your home or to private places if you have found the tracker and have not yet disabled it: the stalker would see the address on the map.',
                'Do not throw the tracker away: it is essential evidence for the police to trace the culprit through its serial number.',
            ],
            preserveEvidence: [
                'Take a screenshot of the notification and of the movement map shown by your phone.',
                'Photograph the serial number that appears when you scan the tracker with your smartphone.',
            ],
            askHelpWhen: [
                'Always, if the tracker was found in a hidden place (car, bag lining): it indicates a clear persecutory intent.',
            ],
            whoCanHelp: [
                'Polizia Postale / Carabinieri',
                'Apple Support (for AirTags)',
                'Google Support (for Android alerts)',
            ],
            checklist: [
                'Locate it by sound',
                'Scan for the serial number',
                'Disable the battery',
                'Hand it to the police',
            ],
            sources: [
                {
                    title: 'What to do if you get an alert that an AirTag is with you',
                    organization: 'Apple Support',
                    usedFor: 'Official detection and safety-disabling procedures.',
                },
            ],
            faqs: [
                {
                    q: '“AirTag and Unknown Trackers”: what is the commonest mistake to avoid?',
                    a: 'Do not go to your home or to private places if you have found the tracker and have not yet disabled it: the stalker would see the address on the map.',
                },
                {
                    q: '“AirTag and Unknown Trackers”: who can I ask for help?',
                    a: 'You can turn to: Polizia Postale / Carabinieri; Apple Support (for AirTags); Google Support (for Android alerts) — especially always, if the tracker was found in a hidden place (car, bag lining): it indicates a clear persecutory intent.',
                },
                {
                    q: '“AirTag and Unknown Trackers”: what is the first step?',
                    a: 'Use the “Find My” app (iPhone) or the system settings (Android) to make the tracker sound and locate it physically.',
                },
            ],
        },
        'cyberstalking-legal-steps': {
            id: 'cyberstalking-legal-steps',
            title: 'The Questore Warning Order',
            seoTitle: 'Questore Warning Against Stalking: How It Works',
            seoDescription:
                'How to ask the Questore for an official warning (ammonimento) to stop harassment without a lawyer, what evidence to bring and what changes if the behaviour continues.',
            audience: ['adults', 'victims'],
            summary:
                'A fast tool to make harassment stop without starting a criminal trial right away.',
            scenario:
                'You are the target of persistent harassment (messages, calls, digital loitering) by an ex-partner or a stranger. You want it to stop now, but you are afraid of filing a formal criminal report that could take years.',
            question: 'Is there a way to get the police involved without a lawyer?',
            whatIsHappening:
                'The warning is a preventive administrative measure. The victim reports the facts to the Questore (the provincial police chief), who summons the stalker and formally warns them to stop. If the stalker continues after the warning, the police prosecute on their own initiative and the penalties are much heavier. You do not need a lawyer to request it.',
            warningSigns: [
                'Constant unwanted messages even after you block the sender.',
                'Fake profiles created to keep following you or commenting on your posts.',
                'Attempts to access your accounts or devices.',
                'Offensive comments or private data about you spread online.',
            ],
            steps: ['Collect the evidence.', 'Go to a Questura or a Carabinieri station to request the warning.'],
            doNow: [
                'Collect all the evidence (screenshots, recordings, emails) in chronological order.',
                'Go to a Questura or a Carabinieri station.',
                'Ask to speak with the office that deals with “atti persecutori” (persecutory acts) and request a warning order.',
                'Do not block the stalker before saving the evidence, and never reply to their messages.',
            ],
            dontDo: [
                'Do not delete the messages: they are your main evidence.',
                'Do not try to “reason” with the stalker: every contact feeds the obsession.',
                'Do not underestimate the signals: digital stalking often comes before physical stalking.',
            ],
            preserveEvidence: [
                'Full screenshots that show sender, date, time and content.',
                'Save the URLs of the fake profiles the stalker created.',
                'Note dates and times of every episode in a diary.',
            ],
            askHelpWhen: [
                'Always. The earlier you act, the more effective the warning is.',
                'If the stalker shows they know your location in real time.',
            ],
            whoCanHelp: [
                'Questore (Polizia di Stato) — also through the YouPol app or the “...this is NOT LOVE” leaflet',
                '1522 and Anti-Violence Centres (phone or chat on 1522.eu)',
                'Law enforcement (112 / Carabinieri)',
            ],
            checklist: ['Collect evidence', 'Go to the Questura', 'File the warning request', 'Contact 1522 / 1522.eu'],
            sources: [
                {
                    title: 'Polizia di Stato / Ministry of the Interior — “...this is NOT LOVE” campaign and the Questore warning order',
                    organization: 'Ministry of the Interior / Polizia di Stato',
                    usedFor: 'Preventive measures by the Questore, the YouPol app and helpline numbers.',
                },
            ],
            faqs: [
                {
                    q: '“The Questore Warning Order”: what is the commonest mistake to avoid?',
                    a: 'Do not delete the messages: they are your main evidence.',
                },
                {
                    q: '“The Questore Warning Order”: who can I ask for help?',
                    a: 'You can turn to the Questore (Polizia di Stato) — also through the YouPol app or the “...this is NOT LOVE” leaflet; 1522 and Anti-Violence Centres (phone or chat on 1522.eu); law enforcement (112 / Carabinieri) — especially always: the earlier you act, the more effective the warning is.',
                },
                {
                    q: '“The Questore Warning Order”: what is the first step?',
                    a: 'Collect all the evidence (screenshots, recordings, emails) in chronological order.',
                },
            ],
        },
        'spyware-check-guide': {
            id: 'spyware-check-guide',
            title: 'How to Tell If You Have Spyware',
            seoTitle: 'Spyware on Your Phone: How to Check and Remove It',
            seoDescription:
                'Signs of stalkerware on Android or iPhone, how to check device administrators and MDM profiles, and when a factory reset is the safest option.',
            audience: ['adults', 'victims'],
            mainEntity: 'Coalition Against Stalkerware',
            summary:
                'Advanced techniques to detect spy software (stalkerware) that records your calls and reads your chats.',
            scenario:
                'Your phone behaves oddly: it gets hot even when you are not using it, the battery crashes within hours and the screen lights up on its own at night. You suspect someone may be watching you.',
            question: 'Can a virus read WhatsApp even though it is encrypted?',
            whatIsHappening:
                '“Stalkerware” is software installed physically on your phone, often by someone who knows your unlock code. It does not break WhatsApp encryption: it takes screenshots of the screen or records the keys you press (keylogging).',
            warningSigns: [
                'The device overheats when it is idle.',
                'Unusual mobile data use, because the spyware sends your data to the attacker.',
                'Text messages with meaningless code strings.',
                'On Android: apps with generic names such as “System Service” or “Wi-Fi Update” that hold administrator permissions.',
            ],
            steps: ['Check the apps with administrator privileges.', 'Restore factory settings if needed.'],
            doNow: [
                'Check the list of apps with “Special access / Device administrators” in the settings.',
                'Check whether the phone has a non-corporate MDM (Mobile Device Management) profile installed.',
                'Turn on “Safe Mode” to see whether the strange behaviour stops.',
                'If the risk is high, run a full factory reset after saving only photos and contacts, not app backups.',
            ],
            dontDo: [
                'Do not change your main passwords from the same phone if you suspect spyware: the attacker would see the new passwords as you type them.',
                'Do not underrate the danger: the person who installs spyware is often close to you (partner, ex-partner, relative).',
            ],
            preserveEvidence: [
                'Make a full backup of the phone on an external computer before resetting it: it may be needed for a forensic analysis by the police.',
            ],
            askHelpWhen: [
                'Always. Removing spyware can alert the stalker that access is lost and trigger a violent reaction offline.',
            ],
            whoCanHelp: ['Coalition Against Stalkerware', 'Polizia Postale', 'Anti-Violence Centres'],
            checklist: ['Check admin apps', 'Monitor battery and data', 'Factory reset (if safe)', 'Change passwords from another PC'],
            sources: [
                {
                    title: 'Coalition Against Stalkerware — Guidance for Victims',
                    organization: 'Coalition Against Stalkerware',
                    usedFor: 'Indicators of compromise and personal safety management.',
                },
            ],
            faqs: [
                {
                    q: '“How to Tell If You Have Spyware”: what is the commonest mistake to avoid?',
                    a: 'Do not change your main passwords from the same phone if you suspect spyware: the attacker would see the new passwords as you type them.',
                },
                {
                    q: '“How to Tell If You Have Spyware”: who can I ask for help?',
                    a: 'You can turn to the Coalition Against Stalkerware; Polizia Postale; Anti-Violence Centres — especially always: removing spyware can alert the stalker that access is lost and trigger a violent reaction offline.',
                },
                {
                    q: '“How to Tell If You Have Spyware”: what is the first step?',
                    a: 'Check the list of apps with “Special access / Device administrators” in the settings.',
                },
            ],
        },
    },
}
