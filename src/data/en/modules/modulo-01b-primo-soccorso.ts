import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_01B: EnglishModuleTranslation = {
    id: 'modulo-01b-primo-soccorso',
    title: 'Digital First Aid (Specific Cases)',
    description:
        'Protocols for rarer but very serious emergencies: doxxing, SIM swapping and targeted bank fraud.',
    seoTitle: 'Digital First Aid: Doxxing, SIM Swapping & Email Hacks',
    seoDescription:
        'What to do immediately if your address is published online, your phone loses signal to SIM swapping or your email account is compromised in Italy.',
    mainEntity: 'Garante Privacy / Polizia Postale',
    topProcedures: [
        'Doxxing: removing your address and phone number online',
        'SIM swapping: when your phone suddenly loses signal',
        'Compromised email: the first 30 minutes',
    ],
    lessons: {
        'doxxing-sos': {
            id: 'doxxing-sos',
            title: 'Doxxing: Removing Your Address and Phone Number Online',
            seoTitle: 'Doxxing in Italy: Remove Your Address and Phone Number',
            seoDescription:
                'How to request Google removal of personal data, report posts on social platforms and file a Garante Privacy complaint when someone publishes your address or phone number.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Garante Privacy',
            summary:
                'What to do if someone has published your private details (home address, phone number, email) online to harm you.',
            scenario:
                'After an online argument or a threat, you discover that someone has published your home address, phone number or workplace on a forum, a Telegram group or social media, encouraging others to harass you.',
            question: 'How can I get my private data removed from Google and social media?',
            whatIsHappening:
                'Doxxing is an extremely serious privacy violation intended to put you in real danger. The priority is to de-index the data from search engines and report the content for immediate removal from platforms.',
            warningSigns: [
                'Sudden anonymous calls or messages containing insults.',
                'Public posts containing screenshots of your documents or residence details.',
                'Your personal information appearing in threads on hostile forums.',
            ],
            doNow: [
                'Use Google’s “Results about you” tool to request removal of your data from search results.',
                'Report the post to the platform (e.g. Twitter/X, Facebook, Telegram) as “Harassment” or “Sharing private information”.',
                'Change your social media privacy settings to “Maximum protection”.',
                'If you fear for your physical safety, go to the nearest police station immediately.',
            ],
            steps: [
                'Use Google’s “Results about you” tool to request removal of your data from search results.',
                'Report the post to the platform (e.g. Twitter/X, Facebook, Telegram) as “Harassment” or “Sharing private information”.',
                'Change your social media privacy settings to “Maximum protection”.',
                'If you fear for your physical safety, go to the nearest police station immediately.',
            ],
            dontDo: [
                'Do not reply to the attackers: doxxing feeds on attention and on your reaction.',
                'Do not try to negotiate with the person who published the data.',
                'Do not delete the evidence: take full screenshots before the posts are removed.',
            ],
            preserveEvidence: [
                'Take screenshots of the exact URLs of the pages containing your data.',
                'Write down the username or unique profile ID of the person who started the dissemination.',
                'Save any threatening messages you receive.',
            ],
            askHelpWhen: [
                'If the attackers start showing up physically at your home or workplace.',
                'If the platforms refuse to remove the content despite your reports.',
            ],
            whoCanHelp: [
                'Polizia Postale (commissariatodips.it)',
                'Garante Privacy (GDPR infringement complaint)',
                'Google Support (personal data removal form)',
            ],
            checklist: [
                'Report the social post',
                'Google removal form',
                'Screenshot the URLs',
                'Contact the police',
            ],
            sources: [
                {
                    title: 'Removing personal information from Google',
                    organization: 'Google Search Help',
                    usedFor: 'Technical procedure for de-indexing sensitive data.',
                },
                {
                    title: 'Exercising your rights (Erasure)',
                    organization: 'Garante Privacy',
                    usedFor: 'Legal basis for requesting removal of your data under the GDPR.',
                },
            ],
            faqs: [
                {
                    q: '“Doxxing: Removing Your Address and Phone Number Online”: what is the commonest mistake to avoid?',
                    a: 'Do not reply to the attackers: doxxing feeds on attention and on your reaction.',
                },
                {
                    q: '“Doxxing: Removing Your Address and Phone Number Online”: who can I ask for help?',
                    a: 'You can turn to: Polizia Postale (commissariatodips.it); Garante Privacy (GDPR infringement complaint); Google Support (personal data removal form) — especially if the attackers start showing up physically at your home or workplace.',
                },
                {
                    q: '“Doxxing: Removing Your Address and Phone Number Online”: what is the first step?',
                    a: 'Use Google’s “Results about you” tool to request removal of your data from search results.',
                },
            ],
        },
        'sim-swap-sos': {
            id: 'sim-swap-sos',
            title: 'SIM Swapping: When Your Phone Suddenly ‘Dies’',
            seoTitle: 'SIM Swapping in Italy: What to Do When Your Phone Loses Signal',
            seoDescription:
                'Immediate steps if your SIM suddenly loses network: block the SIM with your operator, secure your bank account, change your main email password and file a police report.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Mobile Operator',
            summary:
                'If your phone has lost network coverage and you can no longer make calls, you may be the victim of identity theft through your SIM.',
            scenario:
                'Your smartphone suddenly shows “No Service”, even though you are somewhere it usually works. Shortly afterwards, you receive emails about unauthorised access to your bank or social accounts.',
            question: 'How can someone steal my phone number without touching my SIM?',
            whatIsHappening:
                'This is called SIM swapping. A criminal convinces your mobile operator to transfer your number to a new SIM in their possession. Once they control the number, they can receive 2FA codes by SMS to empty your bank account or take over your accounts.',
            warningSigns: [
                'Sudden loss of mobile network signal (not Wi-Fi).',
                'Receiving “Password changed” or “New device connected” notifications.',
                'Being unable to receive or make calls or send or receive SMS.',
            ],
            doNow: [
                'Call your operator immediately (from another phone) and ask for the SIM to be blocked at once.',
                'Log in to your banking app immediately and block access, or call your bank’s card-blocking line.',
                'Change the password of your main email account (and temporarily disable SMS recovery if possible).',
                'Go to one of your operator’s retail stores to request a new physical SIM.',
            ],
            steps: [
                'Call your operator immediately (from another phone) and ask for the SIM to be blocked at once.',
                'Log in to your banking app immediately and block access, or call your bank’s card-blocking line.',
                'Change the password of your main email account (and temporarily disable SMS recovery if possible).',
                'Go to one of your operator’s retail stores to request a new physical SIM.',
            ],
            dontDo: [
                'Do not wait: if your phone loses signal for no apparent reason, act as if you are under attack.',
                'Do not ignore “Invalid SIM” or “No Service” warnings.',
                'Do not use SMS as the only protection factor for your accounts if you can use authenticator apps.',
            ],
            preserveEvidence: [
                'Write down the exact time your phone stopped working.',
                'Keep the old SIM (it may be needed for technical checks).',
            ],
            askHelpWhen: [
                'Always. SIM swapping is the start of financial fraud.',
                'If your operator confirms that a SIM replacement was requested and you never asked for one.',
            ],
            whoCanHelp: [
                'Mobile operator (TIM, Vodafone, WINDTRE, Iliad, etc.)',
                'Polizia Postale',
                'Your bank’s customer service',
            ],
            checklist: [
                'Call the operator',
                'Block the bank',
                'Change the email password',
                'File a police report',
            ],
            sources: [
                {
                    title: 'SIM Swap: The SIM-swap scam',
                    organization: 'Commissariato di PS Online',
                    usedFor: 'Explanation of the phenomenon and prevention and response advice.',
                },
            ],
            faqs: [
                {
                    q: '“SIM Swapping: When Your Phone Suddenly ‘Dies’”: what is the commonest mistake to avoid?',
                    a: 'Do not wait: if your phone loses signal for no apparent reason, act as if you are under attack.',
                },
                {
                    q: '“SIM Swapping: When Your Phone Suddenly ‘Dies’”: who can I ask for help?',
                    a: 'You can turn to: your mobile operator (TIM, Vodafone, WINDTRE, Iliad, etc.); Polizia Postale; your bank’s customer service — especially always: SIM swapping is the start of financial fraud.',
                },
                {
                    q: '“SIM Swapping: When Your Phone Suddenly ‘Dies’”: what is the first step?',
                    a: 'Call your operator immediately (from another phone) and ask for the SIM to be blocked at once.',
                },
            ],
        },
        'email-hacked-sos': {
            id: 'email-hacked-sos',
            title: 'Compromised Email: First 30 Minutes',
            seoTitle: 'Compromised Email in Italy: What to Do in the First 30 Minutes',
            seoDescription:
                'How to change your password from a clean device, check forwarding rules, log out active sessions and secure recovery details after your email account is hacked.',
            audience: ['Adults', 'Victims'],
            mainEntity: 'Google / Apple',
            summary:
                'Your email is the key to all your other accounts. If it is compromised, you must act immediately to isolate the attacker.',
            scenario:
                'You receive password-change notifications for services you are not signed in to, or you find messages you did not write in the “Sent” folder. You realise that someone has access to your main email account.',
            question: 'What should I check besides the password to be sure I have locked the hacker out?',
            whatIsHappening:
                'An attacker has access to your mailbox. As well as reading your messages, they can use the “Forgot password” function on all your social media and bank accounts to take them over.',
            warningSigns: [
                'Automatic forwarding rules you did not set up.',
                'Unknown devices in the list of recent sign-ins.',
                'Security messages from Google or Microsoft about account recovery attempts.',
                'A “Trash” folder full of password-reset emails you never saw (the hacker deletes them at once to avoid detection).',
            ],
            doNow: [
                'Change your email password using a clean device (e.g. a secure smartphone, not the PC that may be infected).',
                'Check the “Forwarding” or “Filters” rules: hackers often set all your mail to be forwarded automatically to an address of theirs.',
                'Sign out of all devices (active sessions).',
                'Check that your recovery information (phone number and secondary email) has not been changed.',
                'Check the “Sent” folder to see whether fraudulent emails have been sent to your contacts.',
            ],
            steps: [
                'Change your email password using a clean device (e.g. a secure smartphone, not the PC that may be infected).',
                'Check the “Forwarding” or “Filters” rules: hackers often set all your mail to be forwarded automatically to an address of theirs.',
                'Sign out of all devices (active sessions).',
                'Check that your recovery information (phone number and secondary email) has not been changed.',
                'Check the “Sent” folder to see whether fraudulent emails have been sent to your contacts.',
            ],
            dontDo: [
                'Do not change only the password: if the hacker has set up automatic forwarding, they will keep receiving your mail even with the new password.',
                'Do not use the same old password with just a number added.',
            ],
            preserveEvidence: [
                'Save the IP addresses of suspicious sign-ins (available in the Gmail or Outlook security logs).',
                'Take screenshots of any fraudulent forwarding rules.',
            ],
            askHelpWhen: [
                'If you are completely locked out and cannot use the recovery options.',
                'If the email account belongs to a business or contains sensitive third-party data.',
            ],
            whoCanHelp: [
                'Google Account Support / Microsoft Security Team',
                'Polizia Postale',
                'IT administrator (if it is a work email)',
            ],
            checklist: [
                'Password changed immediately',
                'Filters and forwarding checked',
                'Signed out of active sessions',
                'Recovery details checked',
            ],
            sources: [
                {
                    title: 'Protect a hacked or compromised Google Account',
                    organization: 'Google Account Help',
                    usedFor: 'Security protocol and monitoring of suspicious activity.',
                },
            ],
            faqs: [
                {
                    q: '“Compromised Email: First 30 Minutes”: what is the commonest mistake to avoid?',
                    a: 'Do not change only the password: if the hacker has set up automatic forwarding, they will keep receiving your mail even with the new password.',
                },
                {
                    q: '“Compromised Email: First 30 Minutes”: who can I ask for help?',
                    a: 'You can turn to: Google Account Support / Microsoft Security Team; Polizia Postale; IT administrator (if it is a work email) — especially if you are completely locked out and cannot use the recovery options.',
                },
                {
                    q: '“Compromised Email: First 30 Minutes”: what is the first step?',
                    a: 'Change your email password using a clean device (e.g. a secure smartphone, not the PC that may be infected).',
                },
            ],
        },
    },
}
