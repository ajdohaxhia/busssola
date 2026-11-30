import { Module } from '@/types';

export const modulo_24_casa_digitale: Module = {
    id: 'modulo-24-casa-digitale',
    lastUpdated: '2026-11-29',
    title: 'Casa Digitale e Smart Home',
    description: 'Guida alla gestione sicura della casa digitale: dispositivi IoT, domotica, router, reti WiFi e sicurezza dei sistemi smart home per proteggere la propria abitazione tecnologica.',
    category: 'casa-digitale',
    difficulty: 'intermedia',
    icon: 'Smartphone',
    themeColor: 'accent-blue',
    lessons: [
        {
            id: 'wifi-sicuro',
            slug: 'wifi-casa-sicuro',
            title: 'Sicurezza Wi-Fi di casa',
            category: 'casa-digitale',
            audience: ['cittadini', 'famiglie'],
            level: 'base',
            estimatedMinutes: 12,
            mainEntity: 'ACN',
            summary: 'Il WiFi di casa è il primo ingresso digitale della tua abitazione. Proteggere la rete significa proteggere tutti i dispositivi collegati.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            steps: [
                'Accedi al pannello di configurazione del router dal browser (indirizzo stampato sull’etichetta, es. 192.168.1.1)',
                'Cambia immediatamente la password di amministrazione predefinita (mai lasciare admin/admin o password di fabbrica)',
                'Imposta la cifratura Wi-Fi su WPA3 (o WPA2-AES) con una passphrase lunga almeno 14 caratteri',
                'Disattiva il WPS (PIN rapido vulnerabile) e crea una rete Wi-Fi Ospiti separata per visitatori e oggetti smart'
            ],
            commonErrors: ['Lasciare attiva la gestione remota da Internet del router o la vecchia cifratura WEP/TKIP'],
            faqs: [
                { q: 'Devo cambiare anche il nome della rete Wi-Fi (SSID)?', a: 'È consigliabile scegliere un nome neutro che non riveli cognome, interno di casa o modello esatto del router.' },
                { q: 'Ogni quanto aggiornare il router di casa?', a: 'Controlla almeno ogni mese nel pannello di gestione o lascia attivi gli aggiornamenti automatici di sicurezza dell’operatore.' }
            ],
            checklist: [
                'Password admin cambiata',
                'Password WiFi robusta',
                'WPS disattivato',
                'Firmware aggiornato'
            ],
            sources: [
                {
                    title: 'Navigare in sicurezza',
                    organization: 'ACN',
                    url: 'https://www.acn.gov.it/',
                    type: 'official',
                    usedFor: 'Linee guida',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'dispositivi-iot-privacy',
            slug: 'iot-e-privacy-casa',
            title: 'IoT e privacy: chi ti ascolta?',
            category: 'casa-digitale',
            audience: ['cittadini', 'famiglie'],
            level: 'intermedia',
            estimatedMinutes: 10,
            summary: 'Assistenti vocali e sensori possono raccogliere dati sensibili. Impara a configurare la privacy dei tuoi dispositivi smart.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            steps: [
                'Rivedi e cancella periodicamente le cronologie vocali nelle impostazioni di Alexa, Google Home o Siri',
                'Usa il pulsante fisico di spegnimento del microfono durante riunioni riservate o momenti privati',
                'Limita le autorizzazioni superflue (posizione continua, rubrica, Bluetooth in background) sulle app IoT',
                'Verifica in fase d’acquisto dove vengono salvati i filmati e i dati (cloud UE conforme al GDPR vs archiviazione locale)'
            ],
            commonErrors: ['Collegare videocamere interne o baby monitor con password semplici senza autenticazione a due fattori'],
            faqs: [
                { q: 'Le videocamere smart che inquadrano spazi comuni sono legali?', a: 'Secondo le regole del Garante Privacy, le telecamere private possono riprendere esclusivamente aree di propria pertinenza ed evitare vie pubbliche o spazi condominiali comuni.' }
            ],
            sources: [
                {
                    title: 'Internet delle cose e privacy',
                    organization: 'Garante Privacy',
                    url: 'https://www.garanteprivacy.it/',
                    type: 'official',
                    usedFor: 'Consigli tutela',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'sicurezza-domotica',
            slug: 'sicurezza-sistemi-domotica',
            title: 'Sicurezza domotica: proteggere gli accessi',
            category: 'casa-digitale',
            audience: ['cittadini'],
            level: 'avanzata',
            estimatedMinutes: 15,
            summary: 'Serrature smart e allarmi connessi richiedono una protezione extra. Non lasciare la porta aperta ai cyber-criminali.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            steps: [
                'Attiva l\'autenticazione a due fattori (2FA con app o passkey) su ogni app di allarme, videocamera o serratura smart',
                'Isola i dispositivi domotici sulla rete Wi-Fi Ospiti o in una VLAN separata da PC e smartphone principali',
                'Sostituisci sempre eventuali password di fabbrica predefinite su NVR, videocamere IP e centraline',
                'Controlla periodicamente i log degli accessi e revoca gli account di ex inquilini, tecnici o ospiti'
            ],
            commonErrors: ['Esporre le porte della videocamera direttamente su Internet con port forwarding manuale invece della VPN o app ufficiale'],
            faqs: [
                { q: 'Cosa succede se va via la corrente o salta Internet con una serratura smart?', a: 'Scegli sempre modelli certificati dotati di sblocco meccanico di emergenza con chiave fisica o alimentazione esterna di backup.' }
            ],
            sources: [
                {
                    title: 'Cybersecurity per la Smart Home',
                    organization: 'ACN',
                    url: 'https://www.acn.gov.it/',
                    type: 'official',
                    usedFor: 'Best practices',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        },
        {
            id: 'gestione-tecnologica-abitazione',
            slug: 'gestione-tecnologica-abitazione-manutenzione',
            title: 'Gestione tecnologica dell\'abitazione',
            category: 'casa-digitale',
            audience: ['cittadini'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Manutenzione regolare e inventario dei dispositivi connessi per una casa sempre efficiente e sicura.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-05-16',
            steps: [
                'Crea un elenco aggiornato di tutti i dispositivi connessi alla tua rete domestica (telefoni, TV, prese, stampanti)',
                'Pianifica un controllo mensile per installare gli aggiornamenti firmware di router, smart TV e videocamere',
                'Scollega o sostituisci gli apparati che non ricevono più patch di sicurezza dal produttore (End-of-Life)',
                'Prima di vendere o regalare un dispositivo smart, esegui sempre il ripristino alle impostazioni di fabbrica rimuovendolo dal tuo account'
            ],
            commonErrors: ['Regalare o rivendere un router, smart speaker o telecamera ancora associata al proprio profilo cloud personale'],
            faqs: [
                { q: 'Come capisco se un dispositivo sconosciuto è connesso al mio Wi-Fi?', a: 'Controlla la lista "Dispositivi connessi" nel pannello amministrativo del router: se riconosci un MAC address estraneo cambia subito la password Wi-Fi.' }
            ],
            checklist: [
                'Inventario completato',
                'Aggiornamenti verificati',
                'Dispositivi obsoleti scollegati',
                'Backup configurazioni effettuato'
            ],
            sources: [
                {
                    title: 'Manutenzione digitale',
                    organization: 'ACN',
                    url: 'https://www.acn.gov.it/',
                    type: 'official',
                    usedFor: 'Igiene digitale',
                    lastCheckedAt: '2026-05-16'
                }
            ]
        }
    ]
};