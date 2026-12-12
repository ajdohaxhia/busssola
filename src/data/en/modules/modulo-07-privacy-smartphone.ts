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
    italianOnlyLessons: {
        'app-permissions-audit': {
            id: 'app-permissions-audit',
            title: 'App Permissions: Who Is Watching You?',
            summary:
                'Currently available only in Italian while the Garante Privacy source page referenced in the lesson (HTTP 404) is replaced with a working official link.',
            reason: 'Source https://www.garanteprivacy.it/temi/smartphone-e-tablet returns HTTP 404 (gpdp.it times out to automated checks).',
        },
    },
    lessons: {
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
