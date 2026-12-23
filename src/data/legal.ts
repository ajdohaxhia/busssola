import { DISCLAIMER_IDS, DISCLAIMERS } from '@/data/editorial/disclaimers'
import type { Locale } from '@/i18n/locales'
import { CONTACT_EMAIL, CREATOR_NAME } from '@/lib/seo-core'

/**
 * Informativa sulla privacy e termini d’uso, italiano e inglese con le stesse sezioni.
 *
 * Descrivono come il sito funziona davvero. Vanno riletti e datati di nuovo ogni volta che cambia
 * qualcosa di ciò che dicono: hosting, cookie, posta, statistiche, moduli, video, licenza.
 */
export interface LegalSection {
    heading: string
    paragraphs?: string[]
    table?: { head: string[]; rows: string[][] }
    cards?: { label: string; text: string }[]
    /** Emergenze: testo in evidenza. */
    urgent?: boolean
}

export interface LegalDocument {
    title: string
    subtitle: string
    /** Solo inglese: quale testo prevale. */
    courtesyNote?: string
    sections: LegalSection[]
}

export const LEGAL_UPDATED_AT = '2026-12-23'

const MAIL = `[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})`

const disclaimerCards = (locale: Locale) =>
    DISCLAIMER_IDS.map((id) => ({ label: DISCLAIMERS[id].label[locale], text: DISCLAIMERS[id].text[locale] }))

export const PRIVACY: Record<Locale, LegalDocument> = {
    it: {
        title: 'Informativa sulla privacy',
        subtitle: 'Quali dati passano da questo sito, perché, e quali diritti hai.',
        sections: [
            {
                heading: '1. Chi è il titolare',
                paragraphs: [
                    `Il titolare del trattamento è ${CREATOR_NAME}, creatore e responsabile di Busssola. Per domande e richieste sui tuoi dati scrivi a ${MAIL}.`,
                ],
            },
            {
                heading: '2. Dati delle visite',
                paragraphs: [
                    'Le pagine arrivano da Cloudflare, che le consegna e le protegge dagli attacchi. A ogni visita riceve i dati che il browser invia sempre: indirizzo IP, tipo di browser, pagina richiesta, data e ora. Senza, il sito non può funzionare.',
                    'Servono solo a mostrarti la pagina e a difendere il sito (legittimo interesse, art. 6, par. 1, lett. f del GDPR). Noi vediamo numeri complessivi e gli accessi bloccati per sicurezza, e non li usiamo per capire chi sei. Cloudflare conserva i dati per i tempi indicati nella [sua informativa](https://www.cloudflare.com/it-it/privacypolicy/).',
                ],
            },
            {
                heading: '3. Cookie',
                paragraphs: [
                    'Ci sono solo cookie tecnici di sicurezza, impostati da Cloudflare per distinguere le persone dai programmi automatici. Non servono a profilarti: per questo non ti chiediamo il consenso e non trovi un banner.',
                ],
                table: {
                    head: ['Nome', 'A cosa serve', 'Durata'],
                    rows: [
                        ['cf_clearance', 'Ricorda che il browser ha superato il controllo di sicurezza', 'Fino a 1 anno'],
                        ['__cf_bm', 'Riconosce il traffico automatico', '30 minuti'],
                    ],
                },
            },
            {
                heading: '4. Dati che restano sul tuo dispositivo',
                paragraphs: [
                    'Il browser ricorda alcune scelte senza mandarcele: tema chiaro o scuro, decorazioni natalizie, guide già lette e, se apri la pagina [Profilo](/profilo/), un codice casuale per il profilo locale.',
                    'Le guide lette si cancellano dalla pagina Profilo. Per cancellare tutto, elimina i dati di busssola.com dalle impostazioni del browser.',
                ],
            },
            {
                heading: '5. Email e segnalazioni',
                paragraphs: [
                    'Se ci scrivi, usiamo il tuo indirizzo, il nome e ciò che ci racconti solo per risponderti e, se segnali un errore, per correggere la pagina (legittimo interesse, art. 6, par. 1, lett. f del GDPR). La posta è gestita da iCloud di Apple. Teniamo i messaggi solo per il tempo che serve a gestire la richiesta.',
                    'Non mandarci password, copie di documenti o dati sulla salute.',
                    'Se apri una segnalazione su GitHub, il testo è pubblico e vale l’[informativa di GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
                ],
            },
            {
                heading: '6. Il cortometraggio su YouTube',
                paragraphs: [
                    'Il player di YouTube (Google) si carica solo se premi play. Da quel momento Google riceve il tuo indirizzo IP e può leggere o salvare dati sul dispositivo, secondo la [sua informativa](https://policies.google.com/privacy?hl=it). Se non premi play, a YouTube non arriva nulla.',
                ],
            },
            {
                heading: '7. Chi riceve i dati e dove',
                paragraphs: [
                    'I dati possono essere trattati da Cloudflare (sito), Apple (email) e, solo se li usi, da Google (film) e GitHub (segnalazioni). Sono gruppi degli Stati Uniti: i trasferimenti fuori dall’Unione europea si basano sul Data Privacy Framework UE-USA o sulle clausole contrattuali tipo della Commissione europea.',
                    'Non vendiamo dati, non mostriamo pubblicità, non usiamo programmi di statistica e non prendiamo decisioni automatiche su di te.',
                ],
            },
            {
                heading: '8. I tuoi diritti',
                paragraphs: [
                    `Puoi chiedere di vedere, correggere, cancellare o ricevere i tuoi dati, di limitarne l’uso, e puoi opporti (articoli 15-22 del GDPR). Scrivi a ${MAIL}: rispondiamo entro un mese. Se con i dati che abbiamo non riusciamo a riconoscerti, te lo diciamo.`,
                    'Se pensi che i tuoi dati siano stati trattati male, puoi fare reclamo al [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/).',
                ],
            },
            {
                heading: '9. Link ad altri siti',
                paragraphs: ['Le guide rimandano a siti ufficiali e di altri. Quando esci da Busssola vale la loro informativa.'],
            },
        ],
    },
    en: {
        title: 'Privacy Policy',
        subtitle: 'Which data passes through this site, why, and what rights you have.',
        courtesyNote: 'This is a courtesy translation. The Italian text prevails.',
        sections: [
            {
                heading: '1. Who is responsible',
                paragraphs: [
                    `The data controller is ${CREATOR_NAME}, who created and runs Busssola. For questions and requests about your data, write to ${MAIL}.`,
                ],
            },
            {
                heading: '2. Visit data',
                paragraphs: [
                    'Pages are served by Cloudflare, which delivers them and protects them from attacks. On every visit it receives the data a browser always sends: IP address, type of browser, page requested, date and time. Without it, the site cannot work.',
                    'It is used only to show you the page and to defend the site (legitimate interest, Art. 6(1)(f) GDPR). We see overall figures and visits blocked for security reasons, and we do not use them to work out who you are. Cloudflare keeps the data for the periods stated in [its privacy policy](https://www.cloudflare.com/privacypolicy/).',
                ],
            },
            {
                heading: '3. Cookies',
                paragraphs: [
                    'There are only technical security cookies, set by Cloudflare to tell people from automated programs. They are not used to profile you: that is why we do not ask for consent and you see no banner.',
                ],
                table: {
                    head: ['Name', 'What it is for', 'Duration'],
                    rows: [
                        ['cf_clearance', 'Remembers that the browser has passed the security check', 'Up to 1 year'],
                        ['__cf_bm', 'Recognises automated traffic', '30 minutes'],
                    ],
                },
            },
            {
                heading: '4. Data that stays on your device',
                paragraphs: [
                    'Your browser remembers some choices without sending them to us: light or dark theme, Christmas decorations, guides already read and, if you open the [Profile](/profilo/) page, a random code for the local profile.',
                    'You can erase the guides you have read from the Profile page. To erase everything, delete the busssola.com data in your browser settings.',
                ],
            },
            {
                heading: '5. Emails and reports',
                paragraphs: [
                    'If you write to us, we use your address, your name and what you tell us only to reply and, if you report a mistake, to correct the page (legitimate interest, Art. 6(1)(f) GDPR). Our mail is handled by Apple’s iCloud. We keep messages only for as long as we need to deal with the request.',
                    'Do not send us passwords, copies of documents or health data.',
                    'If you open an issue on GitHub, the text is public and the [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) applies.',
                ],
            },
            {
                heading: '6. The short film on YouTube',
                paragraphs: [
                    'The YouTube (Google) player loads only if you press play. From that moment Google receives your IP address and may read or store data on your device, under [its privacy policy](https://policies.google.com/privacy?hl=en-GB). If you do not press play, YouTube receives nothing.',
                ],
            },
            {
                heading: '7. Who receives the data and where',
                paragraphs: [
                    'Data may be processed by Cloudflare (website), Apple (email) and, only if you use them, Google (film) and GitHub (issues). They are US groups: transfers outside the European Union rely on the EU-US Data Privacy Framework or on the European Commission’s standard contractual clauses.',
                    'We do not sell data, show advertising, use analytics software or make automated decisions about you.',
                ],
            },
            {
                heading: '8. Your rights',
                paragraphs: [
                    `You can ask to see, correct, erase or receive your data, or to restrict its use, and you can object (Articles 15-22 GDPR). Write to ${MAIL}: we reply within one month. If the data we hold does not let us identify you, we will tell you so.`,
                    'If you think your data has been handled badly, you can complain to the Italian Data Protection Authority ([Garante per la protezione dei dati personali](https://www.garanteprivacy.it/)).',
                ],
            },
            {
                heading: '9. Links to other sites',
                paragraphs: ['Our guides link to official websites and other sites. Once you leave Busssola, their privacy policy applies.'],
            },
        ],
    },
}

export const TERMS: Record<Locale, LegalDocument> = {
    it: {
        title: 'Termini d’uso',
        subtitle: 'Cosa puoi aspettarti da Busssola e come puoi usarla.',
        sections: [
            {
                heading: '1. Chi gestisce Busssola',
                paragraphs: [
                    `Busssola è un progetto indipendente, gratuito e senza scopo di lucro di ${CREATOR_NAME}, che risponde dei contenuti. Non è un sito della Pubblica Amministrazione. Per contattarci: ${MAIL}.`,
                ],
            },
            {
                heading: '2. A cosa serve',
                paragraphs: [
                    'Busssola spiega in modo semplice procedure, diritti e sicurezza online. Sono informazioni generali: non sostituiscono l’ufficio competente, un avvocato, un commercialista, un medico o un tecnico.',
                    'Se una nostra pagina e la fonte ufficiale dicono cose diverse, vale la fonte ufficiale.',
                ],
            },
            {
                heading: '3. Testi preparati con l’IA',
                paragraphs: [
                    'I testi sono scritti, aggiornati e tradotti con l’aiuto di strumenti di intelligenza artificiale, partendo dalle fonti ufficiali. Possono contenere errori. Come lavoriamo è spiegato nel [metodo editoriale](/metodo-editoriale/#ia).',
                ],
            },
            {
                heading: '4. Errori e responsabilità',
                paragraphs: [
                    'Facciamo il possibile per tenere le pagine corrette e aggiornate, ma non possiamo garantirlo. Prima di presentare una domanda, pagare o firmare, controlla la fonte ufficiale indicata nella pagina.',
                    'Nei limiti consentiti dalla legge, non rispondiamo dei danni causati dall’uso delle informazioni senza questo controllo. Restano fermi la responsabilità per dolo o colpa grave e i diritti che la legge ti riconosce.',
                ],
            },
            { heading: '5. Avvertenze per argomento', cards: disclaimerCards('it') },
            {
                heading: '6. Come puoi usare i testi',
                paragraphs: [
                    'Puoi leggerli, stamparli e usarli per te, in famiglia, a scuola o in associazione, citando Busssola.com. Non puoi copiarli per scopi commerciali o presentarli come tuoi.',
                    'Il codice del sito è pubblico su [GitHub](https://github.com/ajdohaxhia/busssola) con licenza MIT, che riguarda il codice e non i testi.',
                ],
            },
            {
                heading: '7. Nomi, marchi e diritti di altri',
                paragraphs: [
                    `Nomi e marchi di enti, servizi e aziende appartengono ai loro titolari: li usiamo solo per dire di cosa parla una pagina. Se pensi che un contenuto violi un tuo diritto, scrivi a ${MAIL}: lo controlliamo e, se serve, lo correggiamo o lo togliamo.`,
                ],
            },
            {
                heading: '8. Non è un giornale',
                paragraphs: ['Busssola non è una testata giornalistica: viene aggiornata quando serve, senza una periodicità fissa.'],
            },
            {
                heading: '9. Emergenze',
                urgent: true,
                paragraphs: [
                    'Se sei in pericolo chiama subito il 112. Per un account rubato, un ricatto o una truffa apri la [pagina SOS](/sos/). Busssola è una bussola, non una caserma.',
                ],
            },
            {
                heading: '10. Legge applicabile',
                paragraphs: [
                    'A questi termini si applica la legge italiana. Restano validi i diritti e il giudice competente che la legge riconosce ai consumatori.',
                ],
            },
        ],
    },
    en: {
        title: 'Terms of Use',
        subtitle: 'What you can expect from Busssola and how you can use it.',
        courtesyNote: 'This is a courtesy translation. The Italian text prevails.',
        sections: [
            {
                heading: '1. Who runs Busssola',
                paragraphs: [
                    `Busssola is an independent, free, non-profit project by ${CREATOR_NAME}, who is responsible for its content. It is not an Italian government website. To contact us: ${MAIL}.`,
                ],
            },
            {
                heading: '2. What it is for',
                paragraphs: [
                    'Busssola explains procedures, rights and online safety in simple terms. The information is general: it does not replace the competent office, a lawyer, an accountant, a doctor or a technician.',
                    'If one of our pages and the official source say different things, the official source prevails.',
                ],
            },
            {
                heading: '3. Texts prepared with AI',
                paragraphs: [
                    'Our texts are written, updated and translated with the help of artificial intelligence tools, starting from official sources. They may contain mistakes. Our [editorial method](/metodo-editoriale/#ia) explains how we work.',
                ],
            },
            {
                heading: '4. Mistakes and liability',
                paragraphs: [
                    'We do our best to keep the pages correct and up to date, but we cannot guarantee it. Before you apply, pay or sign, check the official source shown on the page.',
                    'Within the limits allowed by law, we are not liable for damage caused by using the information without this check. Liability for wilful misconduct or gross negligence and the rights the law gives you are not affected.',
                ],
            },
            { heading: '5. Notices by topic', cards: disclaimerCards('en') },
            {
                heading: '6. How you can use the texts',
                paragraphs: [
                    'You may read, print and use them for yourself, at home, at school or in an association, citing Busssola.com. You may not copy them for commercial purposes or present them as your own.',
                    'The website’s code is public on [GitHub](https://github.com/ajdohaxhia/busssola) under the MIT licence, which covers the code and not the texts.',
                ],
            },
            {
                heading: '7. Names, trademarks and other people’s rights',
                paragraphs: [
                    `Names and trademarks of public bodies, services and companies belong to their owners: we use them only to say what a page is about. If you think some content infringes your rights, write to ${MAIL}: we will check it and, where needed, correct or remove it.`,
                ],
            },
            {
                heading: '8. Not a newspaper',
                paragraphs: ['Busssola is not a registered newspaper: it is updated when needed, with no fixed schedule.'],
            },
            {
                heading: '9. Emergencies',
                urgent: true,
                paragraphs: [
                    'If you are in danger, call 112 straight away. For a stolen account, blackmail or a scam, open the [SOS page](/sos/). Busssola is a compass, not a police station.',
                ],
            },
            {
                heading: '10. Applicable law',
                paragraphs: [
                    'Italian law applies to these terms. The rights and the competent court that the law gives consumers are not affected.',
                ],
            },
        ],
    },
}
