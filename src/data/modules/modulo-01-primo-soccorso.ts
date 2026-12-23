import { Module } from '@/types';

export const modulo_01_primo_soccorso: Module = {
    id: 'modulo-01-primo-soccorso',
    lastUpdated: '2026-05-14',
    title: 'Primo Soccorso Digitale',
    description: 'Protocolli di emergenza per reagire immediatamente a furti di account, ricatti e smarrimento dispositivi.',
    category: 'emergenze',
    difficulty: 'base',
    icon: 'ShieldAlert',
    themeColor: 'accent-red',
    lessons: [
        {
            id: 'account-hacked-10min',
            slug: 'cosa-fare-primi-10-minuti-account-rubato',
            title: 'Account rubato: primi 10 minuti',
            mainEntity: 'Polizia Postale',
            category: 'emergenze',
            audience: ['adults', 'minors', 'victims'],
            level: 'base',
            estimatedMinutes: 10,
            summary: 'Azioni immediate per tentare di recuperare il controllo di un account social o email appena sottratto.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: ['Sospetto o certezza di account hackerato'],
            whatToPrepare: ['Accesso alla mail di recupero', 'Email o numero di telefono con cui ti sei iscritto: possono chiederteli per riconoscerti'],
            estimatedCosts: 'Gratis',
            timeToComplete: '10 minuti per le prime azioni',
            steps: [
                'Prova a cambiare la password immediatamente: se riesci ancora a entrare, espelli tutte le altre sessioni attive',
                'Usa i link ufficiali di recupero: instagram.com/hacked o facebook.com/hacked. Per WhatsApp, registra di nuovo il tuo numero nell’app',
                'Controlla la tua email: cerca messaggi di "Cambio password" o "Cambio email" e clicca su "Non sono stato io"',
                'Avvisa i tuoi contatti tramite altri canali (WhatsApp, SMS): il ladro potrebbe chiedere soldi a tuo nome',
                'Se hai fornito codici OTP, blocca immediatamente anche i conti bancari associati allo stesso numero'
            ],
            officialLinksV2: [
                {
                    sourceId: 'commissariatoPs',
                    useWhen: 'Per segnalare il furto d\'identità digitale',
                    beforeOpening: ['Prepara il link al tuo profilo rubato']
                }
            ],
            commonErrors: [
                'Contattare finti "hacker di recupero" su Instagram o Telegram: sono altre truffe',
                'Aspettare il giorno dopo per agire: ogni minuto conta'
            ],
            dontDo: [
                'Non pagare mai riscatti per riavere l\'account'
            ],
            ifYouHaveProblems: [
                'Se non riesci a recuperarlo, fai denuncia formale alla Polizia Postale per evitare responsabilità su ciò che il ladro pubblicherà'
            ],
            checklist: [
                'Password cambiata (se possibile)',
                'Sessioni attive chiuse',
                'Amici avvisati',
                'Email sicura verificata'
            ],
            sources: [
                {
                    title: 'Come recuperare un account compromesso',
                    organization: 'WhatsApp',
                    url: 'https://faq.whatsapp.com/1131652977717250/?locale=it_IT',
                    type: 'platform',
                    usedFor: 'Recupero di WhatsApp',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Cronologia messaggi nei dispositivi collegati',
                    organization: 'WhatsApp',
                    url: 'https://faq.whatsapp.com/653480766448040/?locale=it_IT',
                    type: 'platform',
                    usedFor: 'Chat visibili da un dispositivo collegato',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Recuperare e proteggere un profilo Instagram hackerato',
                    organization: 'Instagram',
                    url: 'https://help.instagram.com/149494825257596',
                    type: 'platform',
                    usedFor: 'Email cambiata e video selfie',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Commissariato di PS online',
                    organization: 'Polizia Postale',
                    url: 'https://www.commissariatodips.it/',
                    type: 'official',
                    usedFor: 'Segnalazioni e denuncia',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Chi mi ha rubato WhatsApp può leggere le vecchie chat?',
                    a: 'No, se ha registrato il tuo numero su un altro telefono: le conversazioni restano salvate sul tuo. Se invece ha collegato un dispositivo al tuo account, può vedere quelle recenti: apri «Dispositivi collegati» e scollega quelli che non riconosci.',
                },
                {
                    q: 'Hanno cambiato l’email del mio Instagram: posso annullare?',
                    a: 'Spesso sì. Cerca nella tua posta un messaggio di security@mail.instagram.com e scegli «Proteggi il mio account». Se non funziona, chiedi un link di accesso o segui le istruzioni di instagram.com/hacked.',
                },
                {
                    q: 'Instagram mi chiede un video selfie: posso fidarmi?',
                    a: 'Sì, se lo chiede durante il recupero nell’app o su instagram.com/hacked. Serve a confermare che sei tu, non viene pubblicato e si cancella entro 30 giorni.',
                },
            ]
        },
        {
            id: 'otp-shared-sos',
            slug: 'cosa-fare-se-hai-dato-codici-otp',
            title: 'Ho dato codici OTP a qualcuno',
            mainEntity: 'ACN / Polizia Postale',
            category: 'emergenze',
            audience: ['adults', 'victims'],
            level: 'base',
            estimatedMinutes: 5,
            summary: 'Se hai dettato o inviato un codice ricevuto via SMS a uno sconosciuto, sei in pericolo immediato. Ecco cosa fare.',
            status: 'published',
            qualityGatePassed: true,
            lastReviewedAt: '2026-12-23',
            prerequisites: ['Aver condiviso un codice segreto (OTP)'],
            whatToPrepare: ['Numeri di emergenza banca', 'Documento d\'identità'],
            estimatedCosts: 'Gratis',
            timeToComplete: '5 minuti',
            steps: [
                'Se il codice era per la Banca: chiama subito il blocco conti/carte',
                'Se il codice era per WhatsApp/Social: prova a ri-autenticarti subito per espellere l\'intruso',
                'Se il codice era per lo SPID: contatta immediatamente il tuo Identity Provider e chiedi la sospensione',
                'Cambia la password della tua email principale',
                'Fai denuncia: fornire un OTP equivale a consegnare le chiavi di casa'
            ],
            officialLinksV2: [
                {
                    sourceId: 'psSegnalaOnline',
                    useWhen: 'Per segnalare l\'accaduto alle autorità',
                    beforeOpening: ['Segna l\'ora esatta in cui hai dato il codice']
                }
            ],
            commonErrors: [
                'Pensare che sia "solo un codice": l\'OTP è la tua firma digitale',
                'Riagganciare con la banca prima di aver ricevuto conferma del blocco'
            ],
            dontDo: [
                'Non fidarti se lo sconosciuto ti richiama dicendo che "era un errore"'
            ],
            ifYouHaveProblems: [
                'Se hanno già rubato soldi, contesta subito le operazioni alla banca e fai denuncia'
            ],
            checklist: [
                'Banca bloccata',
                'Provider SPID contattato',
                'Social ri-verificato',
                'Denuncia pronta'
            ],
            sources: [
                {
                    title: 'Truffe nei pagamenti e cybersicurezza',
                    organization: 'Banca d’Italia',
                    url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/pagamenti/truffe-nei-pagamenti-e-cybersicurezza/index.html',
                    type: 'official',
                    usedFor: 'Rimborso quando i dati sono stati dati al telefono',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'Come recuperare un account compromesso',
                    organization: 'WhatsApp',
                    url: 'https://faq.whatsapp.com/1131652977717250/?locale=it_IT',
                    type: 'platform',
                    usedFor: 'Codice di 6 cifre e PIN',
                    lastCheckedAt: '2026-12-23',
                },
                {
                    title: 'DPCM 24 ottobre 2014 su SPID',
                    organization: 'AgID',
                    url: 'https://www.agid.gov.it/sites/default/files/repository_files/leggi_decreti_direttive/dpcm_24_ottobre_2014a.pdf',
                    type: 'official',
                    usedFor: 'Sospensione e revoca in caso di uso illecito',
                    lastCheckedAt: '2026-12-23',
                },
            ],
            faqs: [
                {
                    q: 'Ho dato l’OTP al telefono: la banca mi rimborsa?',
                    a: 'Spesso no: secondo la Banca d’Italia, chi comunica al telefono i dati per entrare nel conto di solito non ha diritto al rimborso. Contesta lo stesso l’operazione, perché la colpa grave deve dimostrarla la banca.',
                },
                {
                    q: 'Ho dato il codice di WhatsApp: come riprendo l’account?',
                    a: 'Accedi di nuovo con il tuo numero e inserisci il codice di 6 cifre che ricevi: chi era entrato viene scollegato. Se ti chiede un PIN che non conosci, aspetta 7 giorni e riprova. Intanto avvisa i tuoi contatti: qualcuno potrebbe scrivere al posto tuo.',
                },
                {
                    q: 'Ho fatto sospendere lo SPID: per quanto resta bloccato?',
                    a: 'Al massimo 30 giorni, se segnali un uso illecito. Se in quel periodo mandi al gestore la copia della denuncia, lo SPID viene revocato e devi farne uno nuovo; altrimenti torna attivo.',
                },
            ]
        }
    ]
};
