import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_04: EnglishModuleTranslation = {
    id: 'modulo-04-sextortion-ricatti',
    title: 'Sextortion & Sexual Blackmail',
    subtitle: 'Legal removal routes for non-consensual intimate images and StopNCII hash blocking',
    description:
        'Strict step-by-step protocols to stop non-consensual sharing of intimate images in Italy through the Garante Privacy fast-track removal channel and StopNCII technical hash prevention.',
    seoTitle: 'Sextortion & Revenge Porn Rights in Italy (Garante Privacy)',
    seoDescription:
        'How to demand rapid removal of non-consensual intimate images via Italy’s Garante Privacy under Art. 612-ter Criminal Code and block uploads with StopNCII.',
    mainEntity: 'Garante Privacy / Polizia Postale',
    topProcedures: [
        'Revenge porn: legal removal rights via Garante Privacy',
        'StopNCII: technical blocking of intimate photos without uploading files',
    ],
    italianOnlyLessons: {
        'sextortion-what-is': {
            id: 'sextortion-what-is',
            title: 'Sextortion: Recognising the Blackmail',
            summary:
                'Currently available only in Italian while the outdated Polizia di Stato URL referenced in the sources (HTTP 404) is replaced.',
            reason: 'Primary source URL (https://www.poliziadistato.it/articolo/116259074a38f3d640989052) returns HTTP 404.',
        },
        'paying-blackmail-risks': {
            id: 'paying-blackmail-risks',
            title: 'Why Paying Blackmail Almost Always Makes Things Worse',
            summary:
                'Currently available only in Italian while the outdated Commissariato di PS Online source URL (HTTP 404) is updated.',
            reason: 'Only source URL (https://www.commissariatodips.it/consigli/per-i-genitori/adescamento-online/sextortion/index.html) returns HTTP 404.',
        },
    },
    lessons: {
        'revenge-porn-legal': {
            id: 'revenge-porn-legal',
            title: 'Revenge Porn: Your Legal Rights in Italy',
            seoTitle: 'Revenge Porn Removal in Italy: Garante Privacy & Art. 612-ter',
            seoDescription:
                'How to trigger urgent take-down requests with Italy’s Garante Privacy and platforms when intimate images or videos are leaked without consent.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Garante Privacy',
            summary:
                'How to use the Italian Garante Privacy’s priority reporting channel to order removal of intimate images shared without consent.',
            scenario:
                'Someone has published or threatens to publish intimate photos or videos of you on websites, Telegram or WhatsApp groups without your consent.',
            question: 'How can I get those images taken down from the web as quickly as possible?',
            whatIsHappening:
                'In Italy, unlawful dissemination of sexually explicit images or videos is a criminal offence (Art. 612-ter c.p.). The Garante Privacy holds special statutory power to order platforms (Facebook, Instagram, Google, Telegram) to block dissemination rapidly.',
            warningSigns: [
                'Your images appear on pornographic sites or online forums.',
                'Someone informs you that intimate photos of you are circulating in chat groups.',
                'You receive links pointing to intimate material featuring you.',
            ],
            doNow: [
                'Report the material to the Garante Privacy using its dedicated online form.',
                'Report the content directly to the platform (e.g. “Report for nudity or sexual activity”).',
                'If the content appears in Google results, submit Google’s removal tool for “Non-consensual personal information”.',
                'Take screenshots showing the exact URLs hosting the material.',
            ],
            steps: [
                'Report the material to the Garante Privacy using its dedicated online form.',
                'Report the content directly to the platform (e.g. “Report for nudity or sexual activity”).',
                'If the content appears in Google results, submit Google’s removal tool for “Non-consensual personal information”.',
                'Take screenshots showing the exact URLs hosting the material.',
            ],
            dontDo: [
                'Do not try contacting the site operator if it is an illegal or rogue site (they may extort money).',
                'Do not forward the link further, not even to friends for “confirmation”.',
                'Do not delete the post or page before capturing screenshots displaying the URL.',
            ],
            preserveEvidence: [
                'Full webpage URL.',
                'Screenshots clearly showing the material together with the date and web address.',
                'Any accompanying threats or messages sent with the images.',
            ],
            askHelpWhen: [
                'Immediately—every minute counts in stopping viral spread.',
                'If platforms fail to act on your direct take-down reports.',
            ],
            whoCanHelp: [
                'Garante Privacy (Revenge Porn priority reporting channel)',
                'Polizia Postale (Cybercrime Police)',
                'Solicitor or lawyer specialising in digital law',
            ],
            checklist: [
                'Garante Privacy form submitted',
                'Platform report sent',
                'URL screenshots captured',
                'Criminal police report filed',
            ],
            sources: [
                {
                    title: 'Reporting Unlawful Sharing of Intimate Images (in Italian)',
                    organization: 'Garante per la protezione dei dati personali',
                    usedFor: 'Official priority reporting procedure and statutory victim rights.',
                },
                {
                    title: 'Art. 612-ter of the Italian Criminal Code (in Italian)',
                    organization: 'Gazzetta Ufficiale',
                    usedFor: 'Statutory criminal provision on unlawful dissemination of intimate images.',
                },
            ],
            faqs: [
                {
                    q: '“Revenge Porn: Your Legal Rights in Italy”: what is the commonest mistake to avoid?',
                    a: 'Do not try contacting the site operator if it is an illegal or rogue site (they may extort money).',
                },
                {
                    q: '“Revenge Porn: Your Legal Rights in Italy”: who can I ask for help?',
                    a: 'You can turn to Garante Privacy (Revenge Porn priority reporting channel); Polizia Postale; solicitor specialising in digital law—immediately, as every minute counts in stopping viral spread.',
                },
                {
                    q: '“Revenge Porn: Your Legal Rights in Italy”: what is the first step?',
                    a: 'Report the material to the Garante Privacy using its dedicated online form.',
                },
            ],
        },
        'stopncii-technical': {
            id: 'stopncii-technical',
            title: 'StopNCII: Technical Blocking of Intimate Images',
            seoTitle: 'StopNCII.org Guide: Block Non-Consensual Photos Offline',
            seoDescription:
                'How StopNCII creates a local digital fingerprint (hash) on your own device to block intimate image uploads on Meta, TikTok and Bumble without uploading files.',
            audience: ['Adults', 'Minors', 'Victims'],
            mainEntity: 'StopNCII / Garante Privacy',
            summary:
                'A free, secure tool to prevent your intimate images or videos from being uploaded to major social networks.',
            scenario:
                'You are facing sextortion or fear someone could upload private images of you onto Facebook, Instagram or TikTok, and want a proactive way to block those files before they go live.',
            question: 'Do I have to upload my private photos to a website to block them? Is that safe?',
            whatIsHappening:
                'StopNCII.org NEVER uploads your photos. Your browser computes a numeric digital fingerprint (“Hash”) locally on your own device, and only that fingerprint goes to participating platforms (Meta, TikTok, Bumble). Any attempt to upload a matching file is automatically blocked.',
            warningSigns: [
                'A blackmailer holds specific digital image or video files not yet published online.',
                'You worry an ex-partner might upload intimate material out of retaliation.',
            ],
            doNow: [
                'Open StopNCII.org in your private browser window.',
                'Select the photo or video files you wish to protect.',
                'The site generates the Hash locally on your device. Write down the “Case Number” and PIN shown: they are the only way to manage or revoke your submission later.',
                'Submit the hashes to participating platforms through the portal.',
            ],
            steps: [
                'Open StopNCII.org in your private browser window.',
                'Select the photo or video files you wish to protect.',
                'The site generates the Hash locally on your device. Write down the “Case Number” and PIN shown: they are the only way to manage or revoke your submission later.',
                'Submit the hashes to participating platforms through the portal.',
            ],
            dontDo: [
                'Do not delete the original file from your phone until you have generated the Hash on StopNCII.',
                'Do not lose your PIN or Case Number: without them you cannot lift the block later if you ever choose to.',
                'Never trust lookalike websites asking you to email or upload actual photo files.',
            ],
            preserveEvidence: [
                'Store your StopNCII Case Number in a safe place.',
            ],
            askHelpWhen: [
                'If you experience technical issues generating file fingerprints.',
                'If the images are already online (in that case also file the Garante Privacy fast-track notice).',
            ],
            whoCanHelp: [
                'StopNCII.org Support',
                'Revenge Porn Helpline',
                'Garante Privacy',
            ],
            checklist: [
                'Opened StopNCII.org',
                'Generated local Hash',
                'Saved PIN and Case ID',
                'Submitted to participating platforms',
            ],
            sources: [
                {
                    title: 'StopNCII Official Website',
                    organization: 'StopNCII.org',
                    usedFor: 'Technological tool for preventing intimate-image uploads.',
                },
                {
                    title: 'Guide to Using StopNCII (in Italian)',
                    organization: 'Garante Privacy (Guidance)',
                    usedFor: 'Official institutional recommendation of preventive hash blocking.',
                },
            ],
            faqs: [
                {
                    q: '“StopNCII: Technical Blocking of Intimate Images”: what is the commonest mistake to avoid?',
                    a: 'Do not delete the original file from your phone until you have generated the Hash on StopNCII.',
                },
                {
                    q: '“StopNCII: Technical Blocking of Intimate Images”: who can I ask for help?',
                    a: 'You can turn to StopNCII.org Support; Revenge Porn Helpline; Garante Privacy—especially if you experience technical issues generating file fingerprints.',
                },
                {
                    q: '“StopNCII: Technical Blocking of Intimate Images”: what is the first step?',
                    a: 'Open StopNCII.org in your private browser window.',
                },
            ],
        },
    },
}
