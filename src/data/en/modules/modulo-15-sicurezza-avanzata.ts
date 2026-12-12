import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_15: EnglishModuleTranslation = {
    id: 'modulo-15-sicurezza-avanzata',
    title: 'Advanced Digital Security',
    subtitle: 'Passwords, account recovery, stolen phones, spyware and private browsing',
    description:
        'Advanced tools and habits to protect personal data, online privacy and digital identity: password managers, passkeys, account recovery, SIM swap, spyware, doxxing and secure connections.',
    seoTitle: 'Advanced Digital Security: Passwords, Accounts, Spyware & Privacy',
    seoDescription:
        'How to use password managers and passkeys, recover a compromised email or social account, react to a stolen phone or SIM swap, remove spyware and harden browser privacy.',
    mainEntity: 'ACN — National Cybersecurity Agency',
    topProcedures: [
        'Password manager, two-factor authentication and passkeys',
        'Recovering a compromised email or a Google, Apple or Meta account',
        'Stolen phone, SIM swap and spyware response',
        'Doxxing, data breach checks and secure document sharing',
    ],
    italianOnlyLessons: {
        'backup-3-2-1': {
            id: 'backup-3-2-1',
            title: 'The 3-2-1 Backup Rule Explained',
            summary:
                'Currently available only in Italian while the CERT-AGID backup page referenced in the lesson is replaced with a working official link.',
            reason: 'Source https://www.cert.agid.gov.it/news/perche-e-importante-fare-il-backup/ no longer resolves to a live page.',
        },
        'pulizia-sessioni-digitale': {
            id: 'pulizia-sessioni-digitale',
            title: 'Google, Apple and Meta Session Clean-Up',
            summary:
                'Currently available only in Italian while the Garante Privacy page referenced in the lesson is replaced with a working official link.',
            reason: 'Source https://www.garanteprivacy.it/home/doveri/sicurezza returns HTTP 404.',
        },
        'verifica-mail-falsa': {
            id: 'verifica-mail-falsa',
            title: 'Spotting a Fake Email',
            summary:
                'Currently available only in Italian while the Polizia di Stato phishing page referenced in the lesson is replaced with a working official link.',
            reason: 'Source https://www.poliziadistato.it/articolo/phishing--come-difendersi returns HTTP 404.',
        },
    },
    lessons: {
        'password-manager': {
            id: 'password-manager',
            title: 'Password Manager',
            seoTitle: 'Password Manager: How to Store Every Password Safely',
            seoDescription:
                'How a password manager works, how to create a strong Master Password, import passwords from your browser and replace weak logins with random keys.',
            audience: ['adults', 'prevention'],
            mainEntity: 'ACN',
            summary:
                'Stop memorising dozens of passwords. Use a secure manager to create and store keys that cannot be broken.',
            synthesis:
                'An encrypted digital vault that stores all your passwords, unlocked by a single “Master Password”.',
            whenToDo:
                'Straight away, especially if you reuse the same password on several sites or your passwords are easy to guess.',
            steps: [
                'Choose a reliable manager (for example Bitwarden, KeePass, or the ones built into Apple and Google)',
                'Create a very strong Master Password (at least 14-16 characters, symbols, numbers)',
                'Import your existing passwords from the browser',
                'Use the automatic generator to replace weak passwords with new random keys',
            ],
            doNow: ['Choose a password manager', 'Create your strong Master Password'],
            dontDo: [
                'Do not use the Master Password for other accounts',
                'Do not write the Master Password on sticky notes or in unprotected files',
                'Do not use free password managers of unknown origin',
            ],
            checklist: [
                'Manager installed on every device',
                'Strong Master Password created and memorised',
                'Two-factor authentication active on the manager',
                'Duplicate passwords removed',
                'Manager recovery kit printed or saved offline',
            ],
            faqs: [
                {
                    q: '“Password Manager”: when is it needed?',
                    a: 'Straight away, especially if you reuse the same password on several sites or your passwords are easy to guess.',
                },
                {
                    q: '“Password Manager”: what is the commonest mistake to avoid?',
                    a: 'Do not use the Master Password for other accounts.',
                },
                {
                    q: '“Password Manager”: what is the first step?',
                    a: 'Choose a reliable manager (for example Bitwarden, KeePass, or the ones built into Apple and Google).',
                },
            ],
            sources: [
                {
                    title: 'Advice for strong passwords',
                    organization: 'ACN',
                    usedFor: 'Security standards',
                },
            ],
        },
        '2fa-autenticazione-due-fattori': {
            id: '2fa-autenticazione-due-fattori',
            title: 'Two-Factor Authentication (2FA)',
            seoTitle: 'Two-Factor Authentication: Add a Second Lock to Your Accounts',
            seoDescription:
                'How to turn on two-step verification with an authenticator app or SMS, scan the QR code, save backup codes and spot sign-in alerts you did not request.',
            audience: ['adults', 'prevention'],
            mainEntity: 'ACN',
            summary:
                'Add a second lock to your accounts: even if someone learns your password, they cannot get in.',
            synthesis:
                'A temporary code sent by SMS or generated by an app (such as Google Authenticator) that is required to sign in.',
            whenToDo: 'On every main account: email, banking, social networks, Amazon.',
            steps: [
                'Open the security settings of your account',
                'Look for “Two-step verification” or “2FA”',
                'Choose the method: authenticator app (safer) or SMS (basic)',
                'Scan the QR code with the app you chose, or enter your phone number',
                'Save the emergency backup codes',
            ],
            doNow: [
                'Turn on 2FA for your main email account',
                'Download an authenticator app (for example Google Authenticator or Authy)',
            ],
            dontDo: [
                'Never share the 2FA codes you receive by SMS',
                'Do not delete the authenticator app before turning the service off or moving the keys',
                'Do not ignore sign-in notifications you did not request',
            ],
            checklist: [
                '2FA active on email',
                '2FA active on social networks',
                'Backup codes saved offline',
                'Authenticator app configured',
                'Sign-in notifications turned on',
            ],
            faqs: [
                {
                    q: '“Two-Factor Authentication (2FA)”: when is it needed?',
                    a: 'On every main account: email, banking, social networks, Amazon.',
                },
                {
                    q: '“Two-Factor Authentication (2FA)”: what is the commonest mistake to avoid?',
                    a: 'Never share the 2FA codes you receive by SMS.',
                },
                {
                    q: '“Two-Factor Authentication (2FA)”: what is the first step?',
                    a: 'Open the security settings of your account.',
                },
            ],
            sources: [
                {
                    title: 'Cyber Hygiene — 2FA',
                    organization: 'ACN',
                    usedFor: 'Best practices',
                },
            ],
        },
        'passkey-guida': {
            id: 'passkey-guida',
            title: 'Passkeys: A Practical Guide',
            seoTitle: 'Passkeys: How to Sign In Without Passwords',
            seoDescription:
                'What a passkey is, which devices support it, how to create your first passkey and which recovery method to keep after removing password logins.',
            audience: ['adults', 'prevention'],
            mainEntity: 'ACN',
            summary: 'How to remove passwords and use passkeys for safer, faster access to your accounts.',
            synthesis: 'Using your device biometrics (fingerprint or face) instead of traditional passwords.',
            whenToDo: 'When your main accounts (Google, Apple, Microsoft, Amazon) support this technology.',
            scenario:
                'You are tired of remembering dozens of complicated passwords and want a method that is immune to phishing.',
            steps: [
                'Check that your device has a screen lock (PIN, fingerprint, face)',
                'Open the security settings of your account (for example Google)',
                'Select “Create a passkey”',
                'Follow the instructions to save the passkey on the device or in a password manager',
            ],
            doNow: ['Turn on the screen lock on your device', 'Create your first passkey'],
            dontDo: [
                'Do not create passkeys on public or shared devices',
                'Do not turn off two-factor authentication until you have set up at least two recovery methods',
                'Never share your phone unlock code',
            ],
            whatToPrepare: [
                'A recent smartphone or a computer with a TPM module',
                'An updated browser (Chrome, Safari, Edge)',
                'Your main account already active',
            ],
            commonErrors: [
                'Thinking that a passkey is a password you have to write down',
                'Losing the only device where the passkey is stored without a backup',
                'Confusing passkeys with ordinary password managers',
            ],
            askHelpWhen: [
                'If your device is not recognised during creation',
                'If you need to move passkeys from one operating system to another (for example Android to iOS)',
            ],
            whoCanHelp: [
                'Technical support of the service provider (Google, Apple, etc.)',
                'Cybersecurity experts',
            ],
            checklist: [
                'Device updated',
                'Screen lock active',
                'Passkey created correctly',
                'Account recovery method verified',
                'Test sign-in completed without a password',
            ],
            faqs: [
                {
                    q: '“Passkeys: A Practical Guide”: when is it needed?',
                    a: 'When your main accounts (Google, Apple, Microsoft, Amazon) support this technology.',
                },
                {
                    q: '“Passkeys: A Practical Guide”: what is the commonest mistake to avoid?',
                    a: 'Thinking that a passkey is a password you have to write down.',
                },
                {
                    q: '“Passkeys: A Practical Guide”: who can I ask for help?',
                    a: 'You can turn to: technical support of the service provider (Google, Apple, etc.); cybersecurity experts — especially if your device is not recognised during creation.',
                },
                {
                    q: '“Passkeys: A Practical Guide”: what should I have to hand?',
                    a: 'A recent smartphone or a computer with a TPM module; an updated browser (Chrome, Safari, Edge); your main account already active.',
                },
            ],
            sources: [
                {
                    title: 'Passkeys (FIDO Alliance)',
                    organization: 'FIDO Alliance',
                    usedFor: 'Technical standard definition',
                },
            ],
        },
        'email-compromessa': {
            id: 'email-compromessa',
            title: 'Compromised Email: What to Do First',
            seoTitle: 'Hacked Email: Immediate Steps to Take Back Control',
            seoDescription:
                'Change the password, check forwarding rules and filters, sign out other devices and secure recovery contacts when someone has broken into your inbox.',
            audience: ['adults', 'victims'],
            summary:
                'If someone has got into your email, every minute counts. Here are the steps to take back control and limit the damage.',
            synthesis: 'Change the password immediately, check automatic forwarding and revoke active sessions.',
            whenToDo:
                'If you get suspicious sign-in alerts, if your contacts receive strange emails from you, or if you can no longer sign in.',
            steps: [
                'Try to change the password immediately if you can still sign in',
                'If you cannot sign in, use the official recovery form (Google, Outlook, Yahoo)',
                'Check the “Email forwarding” settings: attackers often forward your mail to themselves to watch you',
                'Check the “Rules” or “Filters”: they may be hiding bank notifications',
                'Sign out all other devices',
            ],
            doNow: [
                'Change the email password',
                'Check the automatic forwarding rules',
                'Check the recovery methods (phone and alternative email)',
            ],
            dontDo: [
                'Never use the old password again',
                'Do not ignore what happened: your email is the key to all your accounts (bank, social media, etc.)',
                'Do not reset passwords on other sites until the email is secure again',
            ],
            checklist: [
                'Access regained',
                'New, complex password set',
                'Suspicious automatic forwarding removed',
                'Active sessions removed',
                '2FA enabled or restored',
            ],
            faqs: [
                {
                    q: '“Compromised Email: What to Do First”: when is it needed?',
                    a: 'If you get suspicious sign-in alerts, if your contacts receive strange emails from you, or if you can no longer sign in.',
                },
                {
                    q: '“Compromised Email: What to Do First”: what is the commonest mistake to avoid?',
                    a: 'Never use the old password again.',
                },
                {
                    q: '“Compromised Email: What to Do First”: what is the first step?',
                    a: 'Try to change the password immediately if you can still sign in.',
                },
            ],
            sources: [
                {
                    title: 'What to do if your account is breached',
                    organization: 'Polizia Postale',
                    usedFor: 'Emergency procedures',
                },
            ],
        },
        'recupero-account-major': {
            id: 'recupero-account-major',
            title: 'Recovering a Google, Apple or Meta Account',
            seoTitle: 'Google, Apple or Meta Account Recovery: Official Routes',
            seoDescription:
                'Official recovery pages for Google, Apple and Meta, how to prove the account is yours and why you should never search for support phone numbers online.',
            audience: ['adults', 'victims'],
            summary:
                'Lost access to Google, iCloud, Facebook or Instagram? Here are the direct links and tips to prove the account is yours.',
            synthesis:
                'Using the official identity recovery channels of the main digital service providers.',
            whenToDo:
                'When you have forgotten the password, or the account was hacked and the sign-in details were changed.',
            steps: [
                'Use a device or Wi-Fi network the account recognises (for example your home Wi-Fi)',
                'For Google: go to g.co/recover',
                'For Apple: go to iforgot.apple.com',
                'For Meta (FB/IG): go to facebook.com/hacked',
                'Answer the security questions accurately, or use the codes received by SMS or alternative email',
            ],
            doNow: [
                'Start the procedure from your usual computer',
                'Prepare your identity documents (some services may ask for them)',
            ],
            commonErrors: [
                'Searching for support phone numbers on Google (they are often scammers)',
                'Giving up after the first failed attempt',
                'Not having an up-to-date recovery email',
            ],
            checklist: [
                'Procedure started from a known device',
                'Identity verified by SMS or email',
                'New password set',
                'Recovery details updated',
                'Access regained',
            ],
            faqs: [
                {
                    q: '“Recovering a Google, Apple or Meta Account”: when is it needed?',
                    a: 'When you have forgotten the password, or the account was hacked and the sign-in details were changed.',
                },
                {
                    q: '“Recovering a Google, Apple or Meta Account”: what is the commonest mistake to avoid?',
                    a: 'Searching for support phone numbers on Google (they are often scammers).',
                },
                {
                    q: '“Recovering a Google, Apple or Meta Account”: what is the first step?',
                    a: 'Use a device or Wi-Fi network the account recognises (for example your home Wi-Fi).',
                },
            ],
            sources: [
                {
                    title: 'Account recovery guide',
                    organization: 'ACN',
                    usedFor: 'Best practices',
                },
            ],
        },
        'smartphone-rubato': {
            id: 'smartphone-rubato',
            title: 'Stolen or Lost Smartphone: Urgent Actions',
            seoTitle: 'Stolen or Lost Phone: Block Payments and Data Now',
            seoDescription:
                'Locate the phone, lock it with a message, erase data remotely, block the SIM and report the IMEI: the first actions after a theft or loss.',
            audience: ['adults', 'victims'],
            summary:
                'Lost your phone or had it stolen? You must act within minutes to block payments and access to your data.',
            synthesis: 'Remote location, SIM block and IMEI report.',
            whenToDo: 'Immediately after you notice the loss or theft.',
            steps: [
                'Use “Find My Device” (Android) or “Find My” (iPhone) from another computer',
                'Lock the device and write a message on the screen with a contact number',
                'If recovery is impossible, start the remote “Factory reset” (Erase data)',
                'Call your mobile operator to block the SIM',
                'Report the theft to the police and give the IMEI code (you can find it on the box or in your Google/Apple account)',
            ],
            doNow: [
                'Try to locate the phone',
                'Block the SIM by calling your operator',
                'Change the password of your main account',
            ],
            dontDo: [
                'Do not go alone to recover the phone if it was stolen',
                'Do not remove the device from your account before the remote reset',
                'Do not wait until tomorrow to block the linked credit cards',
            ],
            checklist: [
                'Location attempted',
                'Data erased remotely',
                'SIM blocked',
                'IMEI given for the report',
                'Credit cards (Apple/Google Pay) blocked',
            ],
            faqs: [
                {
                    q: '“Stolen or Lost Smartphone: Urgent Actions”: when is it needed?',
                    a: 'Immediately after you notice the loss or theft.',
                },
                {
                    q: '“Stolen or Lost Smartphone: Urgent Actions”: what is the commonest mistake to avoid?',
                    a: 'Do not go alone to recover the phone if it was stolen.',
                },
                {
                    q: '“Stolen or Lost Smartphone: Urgent Actions”: what is the first step?',
                    a: 'Use “Find My Device” (Android) or “Find My” (iPhone) from another computer.',
                },
            ],
            sources: [
                {
                    title: 'Lost or stolen smartphone',
                    organization: 'Polizia di Stato',
                    usedFor: 'Reporting procedures',
                },
            ],
        },
        'sim-swap-protezione': {
            id: 'sim-swap-protezione',
            title: 'SIM Swap: What It Is and How to Protect Yourself',
            seoTitle: 'SIM Swap: Signals, Bank Blocks and Protection',
            seoDescription:
                'How criminals take over your phone number, the warning sign of a sudden loss of signal, and the checks to run with your operator and your bank.',
            audience: ['adults', 'prevention', 'victims'],
            summary:
                'When your phone number ends up in criminal hands. Learn to spot the signs before they empty your account.',
            synthesis:
                'Digital identity theft by moving the phone number to a new SIM controlled by the fraudsters.',
            whenToDo:
                'If your phone suddenly loses network coverage (no signal) for no apparent reason.',
            steps: [
                'If you lose signal where you usually get it, call your operator immediately from another phone',
                'Ask whether a SIM replacement has been requested in your name',
                'If confirmed, block the number and the linked bank accounts immediately',
                'Inform your bank and change your main passwords',
            ],
            doNow: ['Check the network status with your operator', 'Block access to your bank'],
            dontDo: [
                'Do not assume it is a simple technical fault if it lasts more than a few minutes',
                'Do not ignore strange text messages about “SIM configuration” or “number transfer”',
            ],
            checklist: [
                'Operator contacted',
                'Unauthorised SIM deactivated',
                'Bank informed',
                'Police report filed',
                'Switch to app-based 2FA (not SMS)',
            ],
            faqs: [
                {
                    q: '“SIM Swap: What It Is and How to Protect Yourself”: when is it needed?',
                    a: 'If your phone suddenly loses network coverage (no signal) for no apparent reason.',
                },
                {
                    q: '“SIM Swap: What It Is and How to Protect Yourself”: what is the commonest mistake to avoid?',
                    a: 'Do not assume it is a simple technical fault if it lasts more than a few minutes.',
                },
                {
                    q: '“SIM Swap: What It Is and How to Protect Yourself”: what is the first step?',
                    a: 'If you lose signal where you usually get it, call your operator immediately from another phone.',
                },
            ],
            sources: [
                {
                    title: 'SIM Swap Fraud',
                    organization: 'ACN',
                    usedFor: 'Threat description',
                },
            ],
        },
        'spyware-stalkerware': {
            id: 'spyware-stalkerware',
            title: 'Spyware and Stalkerware: Active Defence',
            seoTitle: 'Spyware and Stalkerware: Detect and Remove Them Safely',
            seoDescription:
                'Signs of hidden apps that track GPS, microphone and messages, how to check device administrators and when to reset the phone with the 1522 support.',
            audience: ['adults', 'victims'],
            summary:
                'Do you suspect someone is reading your messages or tracking your location? Here is how to detect spy software.',
            synthesis: 'Finding hidden apps that monitor GPS, microphone and messages without consent.',
            whenToDo:
                'If the battery drains too fast, the phone is always warm, or someone knows things you only wrote in private chats.',
            steps: [
                'Check the full list of apps (including system apps) in the settings',
                'Check data and battery use: suspicious apps that consume a lot in the background',
                'Check the “Device administration apps”',
                'Use a reliable antivirus or, in serious cases, run a full factory reset',
                'Warning: if you are a victim of domestic violence, ask for help before removing the spyware, for your safety',
            ],
            doNow: [
                'Check battery use by app',
                'Check the location permissions',
                'Back up files only (not settings) and reset the phone',
            ],
            commonErrors: [
                'Uninstalling the spy app straight away if you are in danger: the person watching you may notice. Think about your safety first, save the evidence and ask an anti-violence centre or 1522 for help.',
                'Making a full backup and restoring it after the reset: you risk reinstalling the spy software.',
                'Forgetting to change email and cloud passwords from a safe device after the clean-up.',
            ],
            askHelpWhen: ['If you fear for your physical safety, contact 1522 before acting on the phone'],
            checklist: [
                'App list checked',
                'Sensitive permissions checked',
                'No unusual battery use',
                'Reset completed (if needed)',
                'Main account passwords changed',
            ],
            faqs: [
                {
                    q: '“Spyware and Stalkerware: Active Defence”: when is it needed?',
                    a: 'If the battery drains too fast, the phone is always warm, or someone knows things you only wrote in private chats.',
                },
                {
                    q: '“Spyware and Stalkerware: Active Defence”: what is the commonest mistake to avoid?',
                    a: 'Uninstalling the spy app straight away if you are in danger: the person watching you may notice. Think about your safety first, save the evidence and ask an anti-violence centre or 1522 for help.',
                },
                {
                    q: '“Spyware and Stalkerware: Active Defence”: what is the first step?',
                    a: 'Check the full list of apps (including system apps) in the settings.',
                },
            ],
            sources: [
                {
                    title: 'Guide against stalkerware',
                    organization: 'Garante Privacy',
                    usedFor: 'Privacy protection',
                },
            ],
        },
        'doxxing-protezione': {
            id: 'doxxing-protezione',
            title: 'Doxxing: Defending Yourself from Data Exposure',
            seoTitle: 'Doxxing: What to Do When Your Personal Data Is Published',
            seoDescription:
                'Save the evidence, report the post to the platform, ask Google to remove personal information and file a report with the Polizia Postale.',
            audience: ['adults', 'victims'],
            summary:
                'What to do if someone publishes your address, phone number or private photos online to harm you.',
            synthesis: 'Removing harmful content from social platforms and search engines.',
            whenToDo: 'As soon as you discover that your sensitive data has been shared without consent.',
            steps: [
                'Take screenshots or save the evidence (URLs, profiles)',
                'Report the content to the platform (Facebook, Twitter, Telegram) for a privacy breach',
                'Ask Google to remove it through the “Personal information removal request” form',
                'Report what happened to the Polizia Postale',
            ],
            doNow: ['Save the evidence', 'Send a report to the social networks', 'Contact the Garante Privacy'],
            commonErrors: [
                'Replying in public or provoking the person who shared the data: it increases your exposure.',
                'Deleting posts or messages before saving screenshots with date, time and link.',
                'Underrating threats or being followed: if you fear for your safety, call 112.',
            ],
            checklist: [
                'Evidence saved',
                'Report sent to the social network',
                'Google removal request filed',
                'Police report filed',
                'Social profile privacy increased',
            ],
            faqs: [
                {
                    q: '“Doxxing: Defending Yourself from Data Exposure”: when is it needed?',
                    a: 'As soon as you discover that your sensitive data has been shared without consent.',
                },
                {
                    q: '“Doxxing: Defending Yourself from Data Exposure”: what is the commonest mistake to avoid?',
                    a: 'Replying in public or provoking the person who shared the data: it increases your exposure.',
                },
                {
                    q: '“Doxxing: Defending Yourself from Data Exposure”: what is the first step?',
                    a: 'Take screenshots or save the evidence (URLs, profiles).',
                },
            ],
            sources: [
                {
                    title: 'Cyberbullying and doxxing',
                    organization: 'Garante Privacy',
                    usedFor: 'Removal procedures',
                },
            ],
        },
        'data-breach-controllo': {
            id: 'data-breach-controllo',
            title: 'Data Breach: Have Your Data Been Stolen?',
            seoTitle: 'Data Breach Check: Find Out If Your Email Was Leaked',
            seoDescription:
                'How to check your email on Have I Been Pwned, change the reused passwords and turn on two-factor authentication after a leak.',
            audience: ['adults', 'prevention'],
            summary:
                'Sites such as Facebook or LinkedIn are often breached. Find out whether your email and passwords are in criminal hands.',
            synthesis: 'Checking whether your credentials appear in known data-leak databases.',
            whenToDo: 'Periodically, or when you hear about attacks on services you use.',
            steps: [
                'Go to the “Have I Been Pwned” website (a safe, recognised service)',
                'Enter your email',
                'Check the list of breached sites where you appear',
                'If you find matches, change the password of those sites immediately, and of every site where you reused it',
            ],
            doNow: ['Check your email on haveibeenpwned.com', 'Change the passwords involved'],
            commonErrors: [
                'Changing only the breached site password and not the others where you reused it.',
                'Not turning on two-factor authentication after a breach.',
                'Entering passwords on unreliable “check” sites: use only known services and check the email, not the password.',
            ],
            checklist: [
                'Have I Been Pwned check completed',
                'Passwords of breached sites changed',
                '2FA enabled on the sites involved',
                'Unique passwords set everywhere',
            ],
            faqs: [
                {
                    q: '“Data Breach: Have Your Data Been Stolen?”: when is it needed?',
                    a: 'Periodically, or when you hear about attacks on services you use.',
                },
                {
                    q: '“Data Breach: Have Your Data Been Stolen?”: what is the commonest mistake to avoid?',
                    a: 'Changing only the breached site password and not the others where you reused it.',
                },
                {
                    q: '“Data Breach: Have Your Data Been Stolen?”: what is the first step?',
                    a: 'Go to the “Have I Been Pwned” website (a safe, recognised service).',
                },
            ],
            sources: [
                {
                    title: 'Data breach guide',
                    organization: 'Garante Privacy',
                    usedFor: 'Definition and rights',
                },
            ],
        },
        'privacy-smartphone-impostazioni': {
            id: 'privacy-smartphone-impostazioni',
            title: 'Smartphone Privacy: Essential Settings',
            seoTitle: 'Smartphone Privacy Settings: Location, Tracking and Permissions',
            seoDescription:
                'Revoke “always” location access, turn off advertising tracking and review which apps can use your contacts, microphone and camera.',
            audience: ['adults', 'prevention'],
            summary:
                'Your phone knows everything about you. Take back control by limiting what apps can see and hear.',
            synthesis: 'Configuring tracking, microphone, camera and location permissions.',
            whenToDo: 'Straight away, and after every new app install.',
            steps: [
                'Open “Privacy and security” in the settings',
                'Check “Permission manager” or “Privacy Report”',
                'Deny “Always” location access (allow only “While using the app”)',
                'Turn off “Advertising tracking” (IDFA on iPhone)',
                'Review which apps can access Contacts and Microphone',
            ],
            doNow: [
                'Turn off location for the apps that do not need it',
                'Deny contacts access to social apps you do not use for chatting',
            ],
            commonErrors: [
                'Granting every permission requested at install time without asking whether it is really needed.',
                'Not updating the operating system: many privacy protections arrive with updates.',
                'Leaving location “always on” for apps that only need it while in use.',
            ],
            checklist: [
                'Location permissions reviewed',
                'Advertising tracking limited',
                'Contacts and microphone access checked',
                'Privacy Report checked',
                'Unused apps removed',
            ],
            faqs: [
                {
                    q: '“Smartphone Privacy: Essential Settings”: when is it needed?',
                    a: 'Straight away, and after every new app install.',
                },
                {
                    q: '“Smartphone Privacy: Essential Settings”: what is the commonest mistake to avoid?',
                    a: 'Granting every permission requested at install time without asking whether it is really needed.',
                },
                {
                    q: '“Smartphone Privacy: Essential Settings”: what is the first step?',
                    a: 'Open “Privacy and security” in the settings.',
                },
            ],
            sources: [
                {
                    title: 'Smartphone and privacy',
                    organization: 'Garante Privacy',
                    usedFor: 'Protection advice',
                },
            ],
        },
        'watermark-documenti': {
            id: 'watermark-documenti',
            title: 'Document Watermarks: Protecting Copies',
            seoTitle: 'Watermark Your ID Documents Before Sending Them',
            seoDescription:
                'Add a semi-transparent “for use only” note on scans of your ID card or passport so the copy cannot be reused for fraud in your name.',
            audience: ['adults', 'prevention'],
            summary:
                'When you send a photo of your ID card, write “only for use X” over it. This stops it being reused for fraud in your name.',
            synthesis:
                'Adding a digital or handwritten overlay on document copies to prevent improper use.',
            whenToDo:
                'Every time you must send a scan or photo of a document to an online service, hotel or private person.',
            steps: [
                'Use the photo editor on your phone or computer',
                'Add semi-transparent text over the photo (do not cover the important data)',
                'Write: “Copy for use [Service name] — date [DD/MM/YY]”',
                'Save and send only the edited version',
            ],
            doNow: [
                'Try adding a watermark to a sample photo',
                'Always use this technique for rentals or online sign-ups',
            ],
            dontDo: [
                'Do not cover the data the recipient actually needs to read (for example document number or expiry date)',
                'Never send “clean” photos unless strictly necessary',
            ],
            checklist: [
                'Text added clearly',
                'Essential data still readable',
                'Purpose of the send stated in the text',
                'File saved separately from the original',
            ],
            faqs: [
                {
                    q: '“Document Watermarks: Protecting Copies”: when is it needed?',
                    a: 'Every time you must send a scan or photo of a document to an online service, hotel or private person.',
                },
                {
                    q: '“Document Watermarks: Protecting Copies”: what is the commonest mistake to avoid?',
                    a: 'Do not cover the data the recipient actually needs to read (for example document number or expiry date).',
                },
                {
                    q: '“Document Watermarks: Protecting Copies”: what is the first step?',
                    a: 'Use the photo editor on your phone or computer.',
                },
            ],
            sources: [
                {
                    title: 'Identity theft prevention',
                    organization: 'ACN',
                    usedFor: 'Practical tip',
                },
            ],
        },
        'invio-sicuro-documenti': {
            id: 'invio-sicuro-documenti',
            title: 'Sending Documents More Safely',
            seoTitle: 'Send Sensitive Documents Safely: Encrypted Links and Passwords',
            seoDescription:
                'Use password-protected links, expiring shares or encrypted cloud services, and send the password through a separate channel.',
            audience: ['adults', 'prevention'],
            summary:
                'Email is not safe for sensitive documents. Learn the encrypted methods and the best alternatives.',
            synthesis: 'Using password-protected links, disappearing messages or encrypted file-sharing services.',
            whenToDo: 'When you must send contracts, identity documents or health data.',
            steps: [
                'Use services such as WeTransfer (with a password) or ProtonDrive / Google Drive (with an expiring link)',
                'If you use WhatsApp or Telegram, turn on “Disappearing messages” or “View once”',
                'Send the file password through a different channel (for example, if you send the file by email, send the password by SMS)',
                'Revoke the link as soon as the recipient confirms the download',
            ],
            doNow: [
                'Password-protect the next sensitive file you send',
                'Use a protected cloud service instead of attaching files to email',
            ],
            dontDo: [
                'Do not write the file password in the same email as the file',
                'Do not leave links to private documents public forever',
            ],
            checklist: [
                'Encrypted sending method chosen',
                'Password sent through a separate channel',
                'Link expiry set',
                'Watermark applied to the document (optional)',
            ],
            faqs: [
                {
                    q: '“Sending Documents More Safely”: when is it needed?',
                    a: 'When you must send contracts, identity documents or health data.',
                },
                {
                    q: '“Sending Documents More Safely”: what is the commonest mistake to avoid?',
                    a: 'Do not write the file password in the same email as the file.',
                },
                {
                    q: '“Sending Documents More Safely”: what is the first step?',
                    a: 'Use services such as WeTransfer (with a password) or ProtonDrive / Google Drive (with an expiring link).',
                },
            ],
            sources: [
                {
                    title: 'Secure data transmission',
                    organization: 'Garante Privacy',
                    usedFor: 'Protection standards',
                },
            ],
        },
        'controllo-app-collegate': {
            id: 'controllo-app-collegate',
            title: 'Reviewing Connected Apps',
            seoTitle: 'Connected Apps: Revoke Third-Party Access to Your Account',
            seoDescription:
                'Check which third-party apps can read your Google, Facebook or Apple data, review their permissions and remove the ones you no longer use.',
            audience: ['adults', 'prevention'],
            mainEntity: 'Garante Privacy',
            summary:
                'Check which third-party apps have access to your Google, Facebook or Apple data.',
            synthesis: 'Revoking permissions from sites and apps you no longer use or that ask for too much data.',
            whenToDo: 'After trying new online services, or during your regular privacy clean-up.',
            scenario:
                'You used “Sign in with Google” to try a game or a coupon site years ago. That site may still be able to read your contacts or your email.',
            steps: [
                'Open the security settings of your main account',
                'Look for “Apps with access to your account” or “Third-party access”',
                'Read the permissions granted to each app (for example “See emails”, “Manage calendar”)',
                'Remove access for every app that is not essential',
            ],
            doNow: ['Review the list of authorised third-party apps', 'Revoke permissions for unused apps'],
            dontDo: [
                'Do not grant “Full access” permissions to apps you do not trust',
                'Do not think that deleting the app from your phone also revokes access to your cloud account',
                'Do not use “Sign in with...” on sites without a clear privacy policy',
            ],
            whatToPrepare: ['Your sign-in credentials', 'Your smartphone for verification'],
            commonErrors: [
                'Authorising apps that ask to “send email on your behalf”',
                'Forgetting that some connected apps can read your files on Drive or iCloud',
                'Thinking this check is only for experts',
            ],
            askHelpWhen: [
                'If a removed app keeps sending you notifications or emails',
                'If you find apps you have absolutely no memory of authorising',
            ],
            whoCanHelp: ['Garante Privacy', 'Technical support of the main platform'],
            checklist: [
                'Permissions page opened',
                'Permissions analysed app by app',
                'Unused apps removed',
                'Suspicious apps reported',
                'Remaining list checked',
            ],
            faqs: [
                {
                    q: '“Reviewing Connected Apps”: when is it needed?',
                    a: 'After trying new online services, or during your regular privacy clean-up.',
                },
                {
                    q: '“Reviewing Connected Apps”: what is the commonest mistake to avoid?',
                    a: 'Authorising apps that ask to “send email on your behalf”.',
                },
                {
                    q: '“Reviewing Connected Apps”: who can I ask for help?',
                    a: 'You can turn to: the Garante Privacy; technical support of the main platform — especially if a removed app keeps sending you notifications or emails.',
                },
                {
                    q: '“Reviewing Connected Apps”: what should I have to hand?',
                    a: 'Your sign-in credentials; your smartphone for verification.',
                },
            ],
            sources: [
                {
                    title: 'Third-party apps and sites with access to your account',
                    organization: 'Google Safety Center',
                    usedFor: 'Revocation procedure',
                },
            ],
        },
        'dns-sicuro-vpn': {
            id: 'dns-sicuro-vpn',
            title: 'Secure DNS and VPN: When They Help',
            seoTitle: 'Secure DNS and VPN: When You Really Need Them',
            seoDescription:
                'How encrypted DNS and a VPN protect you on public Wi-Fi, which providers to use and why a VPN does not stop viruses.',
            audience: ['adults', 'avanzata'],
            mainEntity: 'ACN',
            summary: 'Improve browsing privacy and protect yourself on public Wi-Fi networks.',
            synthesis: 'Using encrypted DNS and a VPN tunnel to hide data traffic from third parties.',
            whenToDo:
                'When you use bar, airport or hotel Wi-Fi, or when you want to avoid tracking by your internet provider.',
            scenario:
                'You are at the airport and must check your bank account on the free Wi-Fi. You are afraid someone may “intercept” your data.',
            steps: [
                'Turn on “Private DNS” or “Secure DNS” in your browser or phone settings',
                'Use reliable providers (for example Cloudflare 1.1.1.1, Google 8.8.8.8, Quad9)',
                'Turn on a reliable VPN if you must transmit very sensitive data',
                'Check that the site you visit shows the padlock (HTTPS)',
            ],
            doNow: ['Set a secure DNS on your device', 'Turn on the VPN before connecting to public Wi-Fi'],
            dontDo: [
                'Do not use suspicious free VPNs (they often sell your data or inject adverts)',
                'Do not think a VPN makes you “invisible” to the law',
                'Do not turn off the operating system firewall',
            ],
            whatToPrepare: ['A VPN app (if you choose one)', 'Knowledge of your device network settings'],
            commonErrors: [
                'Thinking a VPN protects against viruses (it does not)',
                'Using unknown DNS servers that could redirect you to fake sites',
                'Slowing the connection too much by choosing VPN servers that are too far away',
            ],
            askHelpWhen: [
                'If you can no longer browse after changing the DNS',
                'If the VPN stops some apps from working (for example banking or streaming)',
            ],
            whoCanHelp: ['Technical support of the VPN provider', 'Networking experts'],
            checklist: [
                'Secure DNS set',
                'VPN active on public networks',
                'VPN kill-switch active (if available)',
                'IP test completed',
                'HTTPS browsing verified',
            ],
            faqs: [
                {
                    q: '“Secure DNS and VPN: When They Help”: when is it needed?',
                    a: 'When you use bar, airport or hotel Wi-Fi, or when you want to avoid tracking by your internet provider.',
                },
                {
                    q: '“Secure DNS and VPN: When They Help”: what is the commonest mistake to avoid?',
                    a: 'Thinking a VPN protects against viruses (it does not).',
                },
                {
                    q: '“Secure DNS and VPN: When They Help”: who can I ask for help?',
                    a: 'You can turn to: technical support of the VPN provider; networking experts — especially if you can no longer browse after changing the DNS.',
                },
                {
                    q: '“Secure DNS and VPN: When They Help”: what should I have to hand?',
                    a: 'A VPN app (if you choose one); knowledge of your device network settings.',
                },
            ],
            sources: [
                {
                    title: 'Privacy and Wi-Fi networks',
                    organization: 'Garante Privacy',
                    usedFor: 'Public network risks',
                },
            ],
        },
        'browser-privacy-settings': {
            id: 'browser-privacy-settings',
            title: 'Browser Privacy Settings',
            seoTitle: 'Browser Privacy Settings: Cookies, Tracking and Safe Browsing',
            seoDescription:
                'Configure Chrome, Safari or Firefox to block third-party cookies, enable Safe Browsing and limit advertising tracking with a few quick steps.',
            audience: ['adults', 'prevention'],
            mainEntity: 'Garante Privacy',
            summary: 'Configure Chrome, Safari or Firefox to block advertising tracking and invasive cookies.',
            synthesis: 'Tuning browser settings to reduce your digital footprint and unwanted adverts.',
            whenToDo: 'Straight away, and after every major browser update.',
            scenario:
                'You browse a travel site and for the next ten days you see only hotel adverts on every site you visit.',
            steps: [
                'Turn on “Send a Do Not Track request”',
                'Block “Third-party cookies”',
                'Turn on “Safe Browsing” (standard or enhanced protection)',
                'Review the installed extensions and remove the useless ones',
            ],
            doNow: ['Block third-party cookies in the browser', 'Turn on tracking protection'],
            dontDo: [
                'Do not save important passwords in the browser without a “Master Password” or system lock',
                'Do not ignore “Site not secure” warnings (red)',
                'Do not install dozens of extensions (they can slow the browser and spy on you)',
            ],
            whatToPrepare: ['Your browser open (PC or smartphone)', 'A few minutes to explore the menus'],
            commonErrors: [
                'Thinking “Incognito browsing” makes you anonymous (it only hides the history on your computer)',
                'Accepting all cookies out of haste',
                'Not clearing the cache and browsing data periodically',
            ],
            askHelpWhen: [
                'If some sites stop working correctly (you may have blocked too much)',
                'If advertising pop-ups appear even when the browser is closed',
            ],
            whoCanHelp: ['Official guides (Google Support, Mozilla Support)', 'Digital rights associations'],
            checklist: [
                'Third-party cookies blocked',
                'Safe Browsing active',
                'Extensions reviewed',
                'HTTPS-only mode active (if available)',
                'History cleared periodically',
            ],
            faqs: [
                {
                    q: '“Browser Privacy Settings”: when is it needed?',
                    a: 'Straight away, and after every major browser update.',
                },
                {
                    q: '“Browser Privacy Settings”: what is the commonest mistake to avoid?',
                    a: 'Thinking “Incognito browsing” makes you anonymous (it only hides the history on your computer).',
                },
                {
                    q: '“Browser Privacy Settings”: who can I ask for help?',
                    a: 'You can turn to: official guides (Google Support, Mozilla Support); digital rights associations — especially if some sites stop working correctly because you may have blocked too much.',
                },
                {
                    q: '“Browser Privacy Settings”: what should I have to hand?',
                    a: 'Your browser open (PC or smartphone); a few minutes to explore the menus.',
                },
            ],
            sources: [
                {
                    title: 'Guidelines on cookies and other tracking tools',
                    organization: 'Garante Privacy',
                    usedFor: 'Rules and rights',
                },
            ],
        },
    },
}
