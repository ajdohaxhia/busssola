import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_07: EnglishModuleTranslation = {
    id: 'modulo-07-privacy-smartphone',
    title: 'Smartphone Privacy',
    subtitle: 'App permissions and public or private social profiles',
    description:
        'Manage app permissions and protect your personal data on the move, starting with the most important choice on social media: who can see your content.',
    seoTitle: 'Smartphone Privacy: App Permissions & Profile Visibility',
    seoDescription:
        'How to audit app permissions on your phone and how to choose a public or private social profile to keep personal data, contacts and location under control.',
    mainEntity: 'Garante per la protezione dei dati personali',
    topProcedures: ['Auditing app permissions', 'Choosing a private or public social profile'],
    lessons: {
        'app-permissions-audit': {
            id: 'app-permissions-audit',
            title: 'App Permissions: Who Is Spying on You?',
            seoTitle: 'App Permissions on Android and iPhone: Full Audit',
            seoDescription:
                'How to audit app permissions, revoke microphone, camera and location access, remove unused apps and spot spyware on your smartphone.',
            audience: ['adults', 'minors', 'prevention'],
            mainEntity: 'Garante per la protezione dei dati personali',
            summary:
                'Apps ask for more data than they need. Learn how to audit permissions to protect your microphone, location and contacts.',
            scenario:
                'You installed a weather app or a simple game, but it asks for access to your address book, your messages and your precise location 24 hours out of 24.',
            question: 'Why would a calculator need access to my photos?',
            whatIsHappening:
                'Many free apps make money by reselling your data to marketing companies. They request “excessive” permissions compared with their real functions. Limiting these accesses not only protects your privacy but also extends battery life and reduces the risk of spyware.',
            warningSigns: [
                'The app asks for microphone or camera access even when it is not in use.',
                'You receive extremely targeted advertising based on private conversations.',
                'The phone gets very hot or drains the battery unusually fast (a possible malicious app running in the background).',
                'The app asks to “access data from other apps” or to “read notifications”.',
            ],
            steps: [
                'Open your phone’s privacy settings.',
                'Disable unnecessary permissions for suspicious apps.',
            ],
            doNow: [
                'Go to Settings -> Privacy -> Permission manager.',
                'Revoke access to Microphone, Camera and Location for every app that does not use them for a specific function.',
                'Turn on “Remove permissions if app isn’t used” (on Android) or “Allow only while using the app” (on iOS).',
                'Uninstall apps you have not used for more than 3 months.',
            ],
            dontDo: [
                'Do not install apps (.APK files on Android) from outside the official stores.',
                'Do not accept the terms of service without checking the permissions.',
                'Do not leave Bluetooth or Location always on.',
            ],
            preserveEvidence: [
                'If you find an app that is spying on you, take a screenshot of the permissions it has obtained before uninstalling it.',
                'Write down the app name and the developer.',
            ],
            askHelpWhen: [
                'If you notice that permissions you revoked turn themselves back on (a possible sign of compromise).',
                'If you find apps you do not remember installing.',
            ],
            whoCanHelp: [
                'Garante Privacy (Smartphone Handbook)',
                'Official Apple/Google support',
                'Digital security expert',
            ],
            checklist: [
                'Monthly permission audit',
                'Official stores only',
                'Revoke microphone/GPS',
                'Delete useless apps',
            ],
            sources: [
                {
                    title: 'Handbook: Smartphones and Privacy',
                    organization: 'Garante per la protezione dei dati personali',
                    usedFor: 'Advice on app permissions and protecting data on mobile devices.',
                },
            ],
            faqs: [
                {
                    q: '“App Permissions: Who Is Spying on You?”: what is the commonest mistake to avoid?',
                    a: 'Do not install apps (.APK files on Android) from outside the official stores.',
                },
                {
                    q: '“App Permissions: Who Is Spying on You?”: who can I ask for help?',
                    a: 'You can turn to: the Garante Privacy (Smartphone Handbook); official Apple/Google support; a digital security expert — especially if you notice that permissions you revoked turn themselves back on (a possible sign of compromise).',
                },
                {
                    q: '“App Permissions: Who Is Spying on You?”: what is the first step?',
                    a: 'Go to Settings -> Privacy -> Permission manager.',
                },
            ],
        },
        'public-private-choice': {
            id: 'public-private-choice',
            title: 'Public or Private Profile: What Changes',
            seoTitle: 'Public or Private Social Profile: What Really Changes',
            seoDescription:
                'What a public profile exposes to strangers, how a private account limits followers and contacts, and which privacy filters to turn on for minors.',
            audience: ['minors', 'parents'],
            mainEntity: 'Instagram Help Center',
            summary:
                'The most important decision when you open a social account: who can see your content and who can contact you.',
            scenario: 'You are opening a new account on Instagram or TikTok. You are asked whether you want a public or a private profile.',
            question: 'Why should a minor almost always have a private profile?',
            whatIsHappening:
                'A public profile exposes every photo, video and comment to anyone in the world, including people with bad intentions. A private profile lets you control who follows you.',
            warningSigns: [
                'You get strange direct messages from people you do not know.',
                'Your photos are re-shared by unknown accounts.',
                'You see inappropriate comments under your videos.',
            ],
            steps: ['Open the privacy settings of the social network you chose.', 'Select the “Private account” option.'],
            doNow: [
                'Set the profile to “Private” in the privacy settings of the social network.',
                'Review your follower list and remove anyone you do not know in real life.',
                'Limit who can tag or mention you in posts.',
                'Turn on the filter for “Offensive comments” or “Hidden words”.',
            ],
            dontDo: [
                'Do not accept friend requests just to raise your follower count.',
                'Do not publish information that shows where you are or which school you attend.',
            ],
            preserveEvidence: ['Not applicable — this is prevention.'],
            askHelpWhen: [
                'If, despite the private profile, you keep receiving harassment or insistent requests.',
            ],
            whoCanHelp: ['Official Meta / TikTok support', 'Parents or teachers (if you are a minor)', 'Garante Privacy'],
            checklist: ['Private profile on', 'Comments filtered', 'Followers cleaned up', 'No tags from strangers'],
            sources: [
                {
                    title: 'Instagram privacy: public and private accounts',
                    organization: 'Instagram Help Center',
                    usedFor: 'Technical description of the differences in visibility.',
                },
            ],
            faqs: [
                {
                    q: '“Public or Private Profile: What Changes”: what is the commonest mistake to avoid?',
                    a: 'Do not accept friend requests just to raise your follower count.',
                },
                {
                    q: '“Public or Private Profile: What Changes”: who can I ask for help?',
                    a: 'You can turn to official Meta / TikTok support; parents or teachers (if you are a minor); the Garante Privacy — especially if, despite the private profile, you keep receiving harassment or insistent requests.',
                },
                {
                    q: '“Public or Private Profile: What Changes”: what is the first step?',
                    a: 'Set the profile to “Private” in the privacy settings of the social network.',
                },
            ],
        },
    },
}
