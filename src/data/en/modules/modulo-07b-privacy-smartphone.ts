import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_07B: EnglishModuleTranslation = {
    id: 'modulo-07b-privacy-smartphone',
    title: 'Smartphone Privacy (Advanced)',
    subtitle: 'Sensitive permission audits and lost-device lockout',
    description:
        'Advanced defence techniques: audit the permissions that expose microphone, camera and location, and block a lost iPhone or Android phone from another device.',
    seoTitle: 'Advanced Smartphone Privacy: Permissions, Lost iPhone & Android',
    seoDescription:
        'How to audit microphone, camera and location permissions, read the privacy dashboard, and lock or erase a stolen iPhone or Android phone with Lost Mode and Find My Device.',
    mainEntity: 'Google Android Help / Apple Support',
    topProcedures: [
        'Auditing microphone, camera and location permissions',
        'Locking a lost or stolen iPhone',
        'Locking or erasing a lost Android phone',
    ],
    lessons: {
        'app-permission-audit': {
            id: 'app-permission-audit',
            title: 'Permission Audit: Who Is Watching You?',
            seoTitle: 'Microphone and Camera Permission Audit on Your Phone',
            seoDescription:
                'How to check which apps can use your microphone, camera and location right now, read the green or orange indicator and revoke unnecessary access.',
            audience: ['adults', 'prevention'],
            mainEntity: 'Google Android Help',
            summary:
                'How to check which apps have access to your microphone, camera and location right now.',
            scenario: 'You suspect your phone “listens” to you, because you see adverts for things you only talked about out loud.',
            question: 'Why should a calculator access my photos?',
            whatIsHappening:
                'Many free apps make money by reselling your data to marketing companies. Limiting these accesses protects your privacy and also extends battery life.',
            warningSigns: [
                'You see a green or orange dot at the top of the screen.',
                'The battery drains very quickly.',
            ],
            steps: [
                'Open “Settings > Privacy” on your phone.',
                'Check and revoke microphone, camera and location permissions for the apps that do not need them.',
            ],
            doNow: [
                'Open “Settings > Privacy > Permission manager” (Android) or “Settings > Privacy & Security” (iOS).',
                'Open the “Microphone” and “Camera” lists and revoke access to every app that does not need it for its main function.',
                'Set location to “Only while using the app” everywhere, with the possible exception of your navigation app.',
                'Turn on “Clipboard access alerts” to know when an app copies what you pasted.',
            ],
            dontDo: [
                'Do not download “Flashlight” or “Calculator” apps that ask for contacts or location.',
                'Do not grant “Allow all the time” location access unless it is strictly necessary.',
                'Do not ignore your phone’s Privacy Dashboard.',
            ],
            preserveEvidence: [
                'If you find an app that spies on you, take a screenshot of the permissions it obtained before uninstalling it.',
            ],
            askHelpWhen: [
                'If the permissions you revoked switch back on by themselves.',
                'If you see the camera access indicator active while you are on the home screen.',
            ],
            whoCanHelp: ['Polizia Postale', 'Official Android / Apple support', 'Cybersecurity experts'],
            checklist: ['Check microphone', 'Check camera', 'Location set to “in use”', 'Privacy Dashboard'],
            sources: [
                {
                    title: 'Manage app permissions',
                    organization: 'Google Android Help',
                    usedFor: 'Technical instructions for checking permissions on Android.',
                },
            ],
            faqs: [
                {
                    q: '“Permission Audit: Who Is Watching You?”: what is the commonest mistake to avoid?',
                    a: 'Do not download “Flashlight” or “Calculator” apps that ask for access to your contacts or location.',
                },
                {
                    q: '“Permission Audit: Who Is Watching You?”: who can I ask for help?',
                    a: 'You can turn to the Polizia Postale; official Android / Apple support; cybersecurity experts — especially if the permissions you revoked switch back on by themselves.',
                },
                {
                    q: '“Permission Audit: Who Is Watching You?”: what is the first step?',
                    a: 'Open “Settings > Privacy > Permission manager” (Android) or “Settings > Privacy & Security” (iOS).',
                },
            ],
        },
        'iphone-lost-protocol': {
            id: 'iphone-lost-protocol',
            title: 'Stolen iPhone: Emergency Protocol',
            seoTitle: 'Stolen iPhone: Lost Mode, Lock and Erase',
            seoDescription:
                'What to do first when an iPhone disappears: open iCloud.com/find, turn on Lost Mode, keep the device on your account and report the theft with the IMEI.',
            audience: ['adults', 'victims'],
            mainEntity: 'Apple Support',
            summary:
                'If your iPhone is gone, Lost Mode is the tool that stops thieves from reaching your data.',
            scenario: 'You realise your iPhone is no longer in your pocket or bag.',
            question: 'What should I do if my iPhone is switched off or offline?',
            whatIsHappening:
                'Through the Find My network you can locate, lock or erase an iPhone even when it is not connected to the internet.',
            warningSigns: [
                'The device does not appear in the Find My list.',
                'You get emails saying “Find My iPhone” has been turned off.',
            ],
            steps: [
                'Sign in to iCloud.com/find from another device.',
                'Turn on Lost Mode to lock the phone.',
            ],
            doNow: [
                'Sign in to iCloud.com/find straight away from any browser.',
                'Select the device and turn on “Mark as Lost”. This locks the phone with your passcode and disables Apple Pay.',
                'Enter a friend’s phone number and a message to show on the screen.',
                'Report the theft and give the IMEI code.',
            ],
            dontDo: [
                'Do NOT remove the device from your iCloud account.',
                'Do not go alone to the place shown on the map.',
            ],
            preserveEvidence: ['Take a screenshot of the last known location on the Find My map.'],
            askHelpWhen: ['Immediately.'],
            whoCanHelp: ['Apple Support', 'Polizia Postale', 'Your mobile operator'],
            checklist: ['iCloud.com/find', 'Lost Mode on', 'Do NOT remove the account', 'Block SIM / IMEI'],
            sources: [
                {
                    title: 'Use Lost Mode in Find My',
                    organization: 'Apple Support',
                    usedFor: 'Official instructions for remote device locking.',
                },
            ],
            faqs: [
                {
                    q: '“Stolen iPhone: Emergency Protocol”: what is the commonest mistake to avoid?',
                    a: 'Do NOT remove the device from your iCloud account.',
                },
                {
                    q: '“Stolen iPhone: Emergency Protocol”: who can I ask for help?',
                    a: 'You can turn to Apple Support; Polizia Postale; your mobile operator — and ask immediately.',
                },
                {
                    q: '“Stolen iPhone: Emergency Protocol”: what is the first step?',
                    a: 'Sign in to iCloud.com/find straight away from any browser.',
                },
            ],
        },
        'android-lost-protocol': {
            id: 'android-lost-protocol',
            title: 'Lost Android: Lock and Locate',
            seoTitle: 'Lost Android Phone: Lock or Erase It with Find My Device',
            seoDescription:
                'How to use Find My Device to locate, lock or erase a lost Android phone, block the SIM and spot fake “your phone was found” text messages.',
            audience: ['adults', 'victims'],
            mainEntity: 'Google Help',
            summary:
                'If your Android phone disappears, Google gives you powerful tools to protect your privacy remotely.',
            scenario: 'You lost your Android phone. You are worried about your data.',
            question: 'Can I erase my data if I cannot get the phone back?',
            whatIsHappening:
                'Google’s “Find My Device” service lets you locate the phone, make it ring, lock it or completely erase its data remotely.',
            warningSigns: [
                'You get alerts about suspicious Google sign-ins.',
                'The phone shows as offline on the map.',
            ],
            steps: [
                'Go to Google’s “Find My Device” website.',
                'Lock or erase the device remotely.',
            ],
            doNow: [
                'Go to google.com/android/find.',
                'Select “Secure device”: this locks the phone with your PIN and lets you show a message on the screen.',
                'If you are sure you cannot get it back, select “Erase device”: all your data will be deleted.',
                'Contact your operator to block the SIM.',
            ],
            dontDo: [
                'Do not forget to report the theft and bring the IMEI code with you.',
                'Do not trust text messages saying “Your Android has been found, click here to see the location”.',
            ],
            preserveEvidence: ['Save the location history if it can help with the police report.'],
            askHelpWhen: ['Immediately.'],
            whoCanHelp: ['Google Help Center', 'Polizia Postale', 'Mobile operator'],
            checklist: ['Google.com/android/find', 'Secure device', 'Block SIM', 'Report the IMEI'],
            sources: [
                {
                    title: 'Find, lock or erase a lost Android device',
                    organization: 'Google Help',
                    usedFor: 'Official emergency procedure for Android devices.',
                },
            ],
            faqs: [
                {
                    q: '“Lost Android: Lock and Locate”: what is the commonest mistake to avoid?',
                    a: 'Do not forget to report the theft and bring the IMEI code with you.',
                },
                {
                    q: '“Lost Android: Lock and Locate”: who can I ask for help?',
                    a: 'You can turn to the Google Help Center; Polizia Postale; your mobile operator — and ask immediately.',
                },
                {
                    q: '“Lost Android: Lock and Locate”: what is the first step?',
                    a: 'Go to google.com/android/find.',
                },
            ],
        },
    },
}
