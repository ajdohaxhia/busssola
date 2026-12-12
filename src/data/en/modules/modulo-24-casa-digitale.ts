import type { EnglishModuleTranslation } from '../types'

export const EN_MODULO_24: EnglishModuleTranslation = {
    id: 'modulo-24-casa-digitale',
    title: 'Smart Home Security',
    subtitle: 'Wi-Fi, IoT devices, smart locks and home tech maintenance',
    description:
        'A practical guide to running a connected home safely: router and Wi-Fi hardening, privacy for IoT devices, smart lock and alarm security, and regular maintenance of connected appliances.',
    seoTitle: 'Smart Home Security: Wi-Fi, IoT, Smart Locks & Maintenance',
    seoDescription:
        'How to secure home Wi-Fi with WPA3, set up IoT privacy for voice assistants and cameras, protect smart locks and alarms, and keep a connected home up to date.',
    mainEntity: 'ACN — National Cybersecurity Agency',
    topProcedures: [
        'Hardening home Wi-Fi and the router',
        'Configuring IoT and voice assistant privacy',
        'Protecting smart locks, alarms and cameras',
        'Keeping an inventory of connected devices',
    ],
    lessons: {
        'wifi-sicuro': {
            id: 'wifi-sicuro',
            title: 'Home Wi-Fi Security',
            seoTitle: 'Secure Home Wi-Fi: Router Password, WPA3 and Guest Network',
            seoDescription:
                'Step by step: change the router admin password, set WPA3 with a long passphrase, disable WPS and create a separate guest network for smart devices.',
            audience: ['cittadini', 'famiglie'],
            mainEntity: 'ACN',
            summary:
                'Home Wi-Fi is the first digital entrance to your home. Protecting the network means protecting every connected device.',
            steps: [
                'Open the router configuration panel in your browser (the address printed on the label, for example 192.168.1.1)',
                'Change the default administration password immediately (never leave admin/admin or the factory password)',
                'Set Wi-Fi encryption to WPA3 (or WPA2-AES) with a passphrase of at least 14 characters',
                'Turn off WPS (its quick PIN is vulnerable) and create a separate Guest Wi-Fi network for visitors and smart devices',
            ],
            commonErrors: [
                'Leaving remote management from the internet switched on, or keeping the old WEP/TKIP encryption',
                'Keeping the factory administration password and the factory network name.',
                'Sharing the main password with guests and smart devices instead of using the guest network.',
            ],
            faqs: [
                {
                    q: 'Should I change the Wi-Fi network name (SSID) too?',
                    a: 'It is a good idea to choose a neutral name that does not reveal your surname, your flat number or the exact router model.',
                },
                {
                    q: 'How often should I update the home router?',
                    a: 'Check every month in the management panel, or leave your operator’s automatic security updates switched on.',
                },
            ],
            checklist: ['Admin password changed', 'Strong Wi-Fi password', 'WPS off', 'Firmware updated'],
            sources: [
                {
                    title: 'Browsing safely',
                    organization: 'ACN',
                    usedFor: 'Guidelines',
                },
            ],
        },
        'dispositivi-iot-privacy': {
            id: 'dispositivi-iot-privacy',
            title: 'IoT and Privacy: Who Is Listening?',
            seoTitle: 'IoT Privacy at Home: Voice Assistants and Smart Cameras',
            seoDescription:
                'How to delete voice histories, mute microphones physically, limit IoT app permissions and check where smart camera footage is stored under GDPR rules.',
            audience: ['cittadini', 'famiglie'],
            summary:
                'Voice assistants and sensors can collect sensitive data. Learn to configure privacy on your smart devices.',
            steps: [
                'Review and delete voice histories regularly in the settings of Alexa, Google Home or Siri',
                'Use the physical microphone mute button during confidential meetings or private moments',
                'Limit unnecessary permissions (continuous location, contacts, background Bluetooth) on IoT apps',
                'At purchase time, check where video footage and data are stored (GDPR-compliant EU cloud or local storage)',
            ],
            commonErrors: [
                'Connecting indoor cameras or baby monitors with simple passwords and no two-factor authentication',
                'Installing smart devices without reading where voice and video recordings end up.',
                'Connecting indoor cameras pointed at private spaces without informing the people who live or work in the house.',
            ],
            faqs: [
                {
                    q: 'Are smart cameras that film shared spaces legal?',
                    a: 'Under the Garante Privacy rules, private cameras may only film areas you own or control and must avoid public streets and shared condominium spaces.',
                },
                {
                    q: '“IoT and Privacy: Who Is Listening?”: what is the commonest mistake to avoid?',
                    a: 'Connecting indoor cameras or baby monitors with simple passwords and no two-factor authentication.',
                },
                {
                    q: '“IoT and Privacy: Who Is Listening?”: what is the first step?',
                    a: 'Review and delete voice histories regularly in the settings of Alexa, Google Home or Siri.',
                },
            ],
            checklist: [
                'Review and delete voice histories regularly in the settings of Alexa, Google Home or Siri',
                'Use the physical microphone mute button during confidential meetings or private moments',
                'Limit unnecessary permissions (continuous location, contacts, background Bluetooth) on IoT apps',
                'At purchase time, check where video footage and data are stored (GDPR-compliant EU cloud or local storage)',
            ],
            sources: [
                {
                    title: 'Internet of Things and privacy',
                    organization: 'Garante Privacy',
                    usedFor: 'Protection advice',
                },
            ],
        },
        'sicurezza-domotica': {
            id: 'sicurezza-domotica',
            title: 'Smart Home Security: Protecting Access',
            seoTitle: 'Smart Locks and Alarms: Securing Home Access',
            seoDescription:
                'Two-factor authentication on alarm, camera and smart lock apps, isolating devices on a guest network, replacing factory passwords and revoking old accounts.',
            audience: ['cittadini'],
            summary:
                'Smart locks and connected alarms need extra protection. Do not leave the door open to cyber criminals.',
            steps: [
                'Turn on two-factor authentication (2FA with an app or passkey) on every alarm, camera or smart lock app',
                'Isolate smart home devices on the Guest Wi-Fi network or a separate VLAN from your main PCs and phones',
                'Always replace any factory default passwords on NVRs, IP cameras and control panels',
                'Check access logs regularly and revoke the accounts of former tenants, technicians or guests',
            ],
            commonErrors: [
                'Exposing camera ports directly to the internet with manual port forwarding instead of a VPN or the official app',
                'Sharing the main alarm account instead of creating separate, revocable users.',
                'Postponing updates for control panels, cameras and smart locks.',
            ],
            faqs: [
                {
                    q: 'What happens if the power or the internet fails with a smart lock?',
                    a: 'Always choose certified models with an emergency mechanical release using a physical key or a backup external power supply.',
                },
                {
                    q: '“Smart Home Security: Protecting Access”: what is the commonest mistake to avoid?',
                    a: 'Exposing camera ports directly to the internet with manual port forwarding instead of a VPN or the official app.',
                },
                {
                    q: '“Smart Home Security: Protecting Access”: what is the first step?',
                    a: 'Turn on two-factor authentication (2FA with an app or passkey) on every alarm, camera or smart lock app.',
                },
            ],
            checklist: [
                'Turn on two-factor authentication (2FA with an app or passkey) on every alarm, camera or smart lock app',
                'Isolate smart home devices on the Guest Wi-Fi network or a separate VLAN from your main PCs and phones',
                'Always replace any factory default passwords on NVRs, IP cameras and control panels',
                'Check access logs regularly and revoke the accounts of former tenants, technicians or guests',
            ],
            sources: [
                {
                    title: 'Cybersecurity for the Smart Home',
                    organization: 'ACN',
                    usedFor: 'Best practices',
                },
            ],
        },
        'gestione-tecnologica-abitazione': {
            id: 'gestione-tecnologica-abitazione',
            title: 'Managing Home Technology',
            seoTitle: 'Connected Home Maintenance: Device Inventory and Updates',
            seoDescription:
                'Keep a list of every device on your home network, plan monthly firmware updates, retire end-of-life devices and reset smart devices before selling them.',
            audience: ['cittadini'],
            summary:
                'Regular maintenance and an inventory of connected devices for a home that stays efficient and safe.',
            steps: [
                'Keep an up-to-date list of every device connected to your home network (phones, TVs, plugs, printers)',
                'Plan a monthly check to install firmware updates for the router, smart TV and cameras',
                'Disconnect or replace equipment that no longer receives security patches from the manufacturer (End-of-Life)',
                'Before selling or gifting a smart device, always restore factory settings and remove it from your account',
            ],
            commonErrors: [
                'Giving away or reselling a router, smart speaker or camera still linked to your personal cloud profile',
                'Selling or gifting a device without a factory reset and without removing it from your account.',
                'Keeping connected equipment that no longer receives security updates.',
            ],
            faqs: [
                {
                    q: 'How do I know if an unknown device is connected to my Wi-Fi?',
                    a: 'Check the “Connected devices” list in the router administration panel: if you see an unfamiliar MAC address, change the Wi-Fi password immediately.',
                },
                {
                    q: '“Managing Home Technology”: what is the commonest mistake to avoid?',
                    a: 'Giving away or reselling a router, smart speaker or camera still linked to your personal cloud profile.',
                },
                {
                    q: '“Managing Home Technology”: what is the first step?',
                    a: 'Keep an up-to-date list of every device connected to your home network (phones, TVs, plugs, printers).',
                },
            ],
            checklist: ['Inventory completed', 'Updates checked', 'Obsolete devices disconnected', 'Configuration backup done'],
            sources: [
                {
                    title: 'Digital maintenance',
                    organization: 'ACN',
                    usedFor: 'Digital hygiene',
                },
            ],
        },
    },
}
