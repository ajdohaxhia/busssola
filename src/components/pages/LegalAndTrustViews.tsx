import { BookOpen, CheckCircle2, ChevronRight, Code, Heart, HelpCircle, Keyboard, Lock, MessagesSquare, ShieldAlert, Type } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { RichText } from '@/components/ui/RichText'
import type { Locale } from '@/i18n/locales'
import { EN_TRUST_PAGES } from '@/data/en/pages/trust'
import { LEGAL_UPDATED_AT, PRIVACY, TERMS, type LegalDocument, type LegalSection } from '@/data/legal'
import { formatDay } from '@/lib/formatDate'
import { CONTACT_EMAIL, CREATOR_NAME } from '@/lib/seo-core'
import { cn } from '@/lib/utils'

function TrustHeader({ title, subtitle }: { title: string; subtitle: string }) {
    return (
        <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">{title}</h1>
            <p className="text-xl text-secondary leading-relaxed">{subtitle}</p>
        </header>
    )
}

function LegalSectionView({ section }: { section: LegalSection }) {
    return (
        <section className="space-y-4">
            <h2 className={cn('text-2xl font-bold', section.urgent ? 'text-sos' : 'text-foreground')}>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className={section.urgent ? 'font-semibold text-foreground' : undefined}>
                    <RichText text={paragraph} />
                </p>
            ))}
            {section.table && (
                <div className="overflow-x-auto rounded-xl border border-border bg-surface">
                    <table className="w-full min-w-[32rem] text-left text-sm">
                        <thead>
                            <tr className="border-b border-border">
                                {section.table.head.map((cell) => (
                                    <th key={cell} scope="col" className="px-4 py-3 font-semibold text-foreground">
                                        {cell}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {section.table.rows.map(([name, ...rest]) => (
                                <tr key={name} className="border-b border-border last:border-0">
                                    <th scope="row" className="px-4 py-3 font-mono font-medium text-foreground">
                                        {name}
                                    </th>
                                    {rest.map((cell) => (
                                        <td key={cell} className="px-4 py-3">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {section.cards && (
                <ul className="m-0 list-none space-y-4 p-0">
                    {section.cards.map((card) => (
                        <li key={card.label} className="rounded-xl border border-border bg-surface p-4 text-sm">
                            <strong className="mb-1 block text-foreground">{card.label}</strong>
                            {card.text}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

function LegalDocumentView({ document, locale }: { document: LegalDocument; locale: Locale }) {
    return (
        <Container size="md" className="py-8 md:py-10 space-y-10">
            <TrustHeader title={document.title} subtitle={document.subtitle} />
            <article className="max-w-none space-y-8 text-secondary leading-relaxed">
                {document.sections.map((section) => (
                    <LegalSectionView key={section.heading} section={section} />
                ))}
            </article>
            <p className="border-t border-border pt-6 text-sm text-muted">
                {locale === 'en' ? 'Last updated:' : 'Ultimo aggiornamento:'}{' '}
                <time dateTime={LEGAL_UPDATED_AT}>{formatDay(LEGAL_UPDATED_AT, locale)}</time>
                {document.courtesyNote && <>. {document.courtesyNote}</>}
            </p>
        </Container>
    )
}

export function PrivacyPageView({ locale = 'it' }: { locale?: Locale }) {
    return <LegalDocumentView document={PRIVACY[locale]} locale={locale} />
}

export function TermsPageView({ locale = 'it' }: { locale?: Locale }) {
    return <LegalDocumentView document={TERMS[locale]} locale={locale} />
}

const IT_ACCESSIBILITY: typeof EN_TRUST_PAGES.accessibility = {
    title: 'Dichiarazione di Accessibilità',
    subtitle: 'Cosa facciamo perché Busssola sia usabile da tutti, e come segnalare un ostacolo.',
    goalHeading: 'Il nostro obiettivo',
    goalBody:
        'Vogliamo che Busssola sia utilizzabile dal maggior numero possibile di persone, qualunque siano le capacità fisiche o sensoriali e il dispositivo. L’obiettivo è il livello AA delle linee guida WCAG 2.2. Questa dichiarazione è volontaria e il sito non ha una certificazione: qualche ostacolo può esserci ancora.',
    cards: [
        {
            title: 'Leggibilità',
            body: 'Caratteri leggibili, gerarchia chiara e contrasto del testo di almeno 4,5:1, sia nel tema chiaro sia in quello scuro.',
        },
        {
            title: 'Navigazione da tastiera',
            body: 'Il sito si usa anche senza mouse: c’è un link per saltare al contenuto e un bordo di focus spesso e ad alto contrasto.',
        },
    ],
    featuresHeading: 'Caratteristiche tecniche',
    features: [
        {
            title: 'HTML Semantico:',
            text: 'Utilizziamo tag corretti per permettere agli screen reader di interpretare la struttura della pagina.',
        },
        {
            title: 'Target di tocco:',
            text: 'I pulsanti e i link hanno dimensioni adeguate per essere facilmente cliccabili anche su schermi touch piccoli.',
        },
        {
            title: 'Riduzione del movimento:',
            text: 'Se nel sistema è attiva l’opzione «riduci movimento», animazioni e transizioni vengono disattivate.',
        },
        {
            title: 'Tema chiaro e scuro:',
            text: 'Il sito segue il tema del tuo dispositivo. Puoi cambiarlo con il pulsante sole/luna in alto: la scelta viene ricordata su questo browser, senza account.',
        },
    ],
    reportTitle: 'Segnala un problema',
    reportBodyBefore: 'Se una pagina è difficile da usare, scrivi quale e cosa non funziona a',
    reportBodyAfter: '. Ci aiuti a sistemarla per tutti.',
}

export function AccessibilityPageView({ locale = 'it' }: { locale?: Locale }) {
    const t = locale === 'en' ? EN_TRUST_PAGES.accessibility : IT_ACCESSIBILITY
    const icons = [Type, Keyboard]
    return (
        <Container size="md" className="py-8 md:py-10 space-y-10">
            <TrustHeader title={t.title} subtitle={t.subtitle} />
            <div className="space-y-12 text-secondary leading-relaxed">
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">{t.goalHeading}</h2>
                    <p>{t.goalBody}</p>
                </section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {t.cards.map((card, idx) => {
                        const Icon = icons[idx]
                        return (
                            <div key={card.title} className="p-6 rounded-2xl border border-border bg-surface space-y-3">
                                <Icon className="text-primary w-6 h-6" aria-hidden="true" />
                                <h3 className="font-bold text-foreground">{card.title}</h3>
                                <p className="text-sm">{card.body}</p>
                            </div>
                        )
                    })}
                </div>
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">{t.featuresHeading}</h2>
                    <ul className="space-y-4">
                        {t.features.map((feature) => (
                            <li key={feature.title} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                <span>
                                    <strong>{feature.title}</strong> {feature.text}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
                <section className="bg-surface-muted p-8 rounded-2xl space-y-4">
                    <h3 className="text-lg font-bold text-foreground">{t.reportTitle}</h3>
                    <p className="text-sm leading-relaxed">
                        {t.reportBodyBefore}{' '}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">
                            {CONTACT_EMAIL}
                        </a>
                        {t.reportBodyAfter}
                    </p>
                </section>
            </div>
        </Container>
    )
}

const IT_EDITORIAL_METHOD = {
    title: 'Metodo editoriale',
    subtitle: 'Come nascono, si verificano, si aggiornano e si correggono le guide di Busssola.',
    cards: [
        {
            title: 'Semplicità, non banalità',
            body: 'Evitiamo il gergo tecnico non necessario. Se dobbiamo spiegare la 2FA, non parliamo di “algoritmi TOTP” se non è utile a chi legge per proteggersi. Puntiamo alla chiarezza pratica.',
        },
        {
            title: 'Sicurezza emotiva',
            body: 'Molte minacce digitali puntano sulla paura, come sextortion e phishing. I nostri testi sono pensati per abbassare il battito cardiaco, non per alzarlo. Informiamo senza terrorizzare.',
        },
    ],
    sourcesHeading: 'Da dove partono le guide',
    sourcesBody:
        'Ogni guida parte dalle fonti primarie: leggi su Normattiva e Gazzetta Ufficiale, circolari, messaggi e FAQ di INPS e Agenzia delle Entrate, pagine di ministeri, Regioni e Comuni, avvisi di autorità come Garante Privacy, ARERA e Polizia Postale. Giornali e blog possono segnalarci una novità, ma non bastano per scrivere una regola, un importo o una scadenza.',
    processHeading: 'Come verifichiamo',
    processIntro: 'Prima di pubblicare, e a ogni aggiornamento, ogni pagina passa da questi controlli:',
    steps: [
        {
            title: 'Fonti visibili.',
            text: 'Guide, kit e notizie elencano le fonti ufficiali usate e la data dell’ultimo controllo. Una guida, un kit o una notizia senza fonti ufficiali non va online: un controllo automatico blocca la pubblicazione.',
        },
        {
            title: 'Numeri dalla fonte.',
            text: 'Importi, soglie, percentuali e scadenze si prendono dal testo ufficiale, non da altri siti. Se due fonti ufficiali dicono cose diverse, lo scriviamo.',
        },
        {
            title: 'Una sola versione.',
            text: 'Quando un tema compare in più pagine (una guida, un kit, una notizia), le informazioni devono coincidere: se una cambia, si aggiornano anche le altre.',
        },
        {
            title: 'Cosa fare adesso.',
            text: 'Ogni guida risponde alla domanda «cosa devo fare adesso?» con passi concreti, in un linguaggio comprensibile anche a chi non è del mestiere.',
        },
    ],
    aiHeading: 'Come usiamo l’intelligenza artificiale',
    aiBody: `I testi di Busssola sono scritti, aggiornati e tradotti con l’aiuto di strumenti di intelligenza artificiale, partendo dalle fonti ufficiali indicate in ogni pagina. L’IA può sbagliare: prima di presentare una domanda o pagare, controlla la fonte. Di ciò che viene pubblicato risponde ${CREATOR_NAME}. Anche immagini, video e voci del cortometraggio IL POSTO VUOTO, nella home, sono creati con l’IA generativa.`,
    updatesHeading: 'Ogni quanto ricontrolliamo',
    updatesBody:
        'Guide, kit, trucchi e notizie mostrano la data dell’ultimo controllo. Le guide su scadenze, importi e requisiti (fisco, INPS, bonus, lavoro) si ricontrollano quando cambia una norma, una circolare o una scadenza, e comunque almeno una volta l’anno. Le notizie tengono la loro data: quando una scadenza è passata o una misura è finita, lo scriviamo in cima alla pagina.',
    correctionsHeading: 'Come correggiamo gli errori',
    correctionsBody:
        'Quando troviamo un errore lo correggiamo e lo diciamo. Nelle notizie scriviamo in cima cosa è cambiato e in che data, per esempio «Correzione del 13 dicembre 2026». Se l’errore riguardava una scadenza, un importo o un requisito importante, pubblichiamo anche una rettifica tra le novità, come abbiamo fatto per il secondo acconto 2026. Nelle guide e nei kit correggiamo il testo e aggiorniamo la data di controllo. Non cambiamo mai quella data senza aver davvero ricontrollato la pagina.',
    reportHeading: 'Segnalare un errore',
    reportBefore: 'Se trovi un errore o un’informazione superata, scrivi a ',
    reportAfter:
        ' indicando la pagina e cosa non torna, se puoi con il link alla fonte ufficiale. Leggiamo ogni segnalazione e, se l’errore c’è, correggiamo la pagina con la nota di correzione.',
    limitsHeading: 'Cosa non facciamo',
    limitsBody:
        'Busssola non è un ente pubblico e non dà consulenza personalizzata: per il tuo caso rivolgiti all’ufficio competente, a un CAF, a un patronato o a un professionista. Non ospitiamo pubblicità e non riceviamo compensi per citare prodotti o servizi.',
}

export function EditorialMethodPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const t = isEn ? EN_TRUST_PAGES.editorialMethod : IT_EDITORIAL_METHOD
    const cardMeta = [
        { icon: BookOpen, cls: 'bg-primary/10 text-primary' },
        { icon: Heart, cls: 'bg-sos/10 text-sos' },
    ]
    return (
        <Container size="md" className="py-8 md:py-10 space-y-10">
            <TrustHeader title={t.title} subtitle={t.subtitle} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {t.cards.map((c, idx) => {
                    const Icon = cardMeta[idx].icon
                    return (
                        <div key={c.title} className="p-8 rounded-2xl bg-surface border border-border space-y-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cardMeta[idx].cls}`}>
                                <Icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-foreground">{c.title}</h3>
                            <p className="text-secondary text-sm leading-relaxed">{c.body}</p>
                        </div>
                    )
                })}
            </div>
            <article className="prose prose-slate max-w-none space-y-8 text-secondary leading-relaxed">
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">{t.sourcesHeading}</h2>
                    <p>{t.sourcesBody}</p>
                </section>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">{t.processHeading}</h2>
                    <p>{t.processIntro}</p>
                    <ol className="list-decimal pl-5 space-y-2">
                        {t.steps.map((s) => (
                            <li key={s.title}>
                                <strong>{s.title}</strong> {s.text}
                            </li>
                        ))}
                    </ol>
                </section>
                <section id="ia" className="scroll-mt-24 space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">{t.aiHeading}</h2>
                    <p>{t.aiBody}</p>
                </section>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">{t.updatesHeading}</h2>
                    <p>{t.updatesBody}</p>
                </section>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">{t.correctionsHeading}</h2>
                    <p>{t.correctionsBody}</p>
                </section>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">{t.reportHeading}</h2>
                    <p>
                        {t.reportBefore}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary underline-offset-4 hover:underline">
                            {CONTACT_EMAIL}
                        </a>
                        {t.reportAfter}
                    </p>
                </section>
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">{t.limitsHeading}</h2>
                    <p>{t.limitsBody}</p>
                </section>
                {isEn && (
                    <section className="space-y-4 border-t border-border pt-8">
                        <h2 className="text-2xl font-bold text-foreground">{EN_TRUST_PAGES.editorialMethod.translationHeading}</h2>
                        <p>{EN_TRUST_PAGES.editorialMethod.translationBody}</p>
                    </section>
                )}
            </article>
        </Container>
    )
}

const IT_HELP_FAQS = [
    {
        q: 'Dove finiscono i miei progressi?',
        a: 'Restano nel tuo browser: Busssola non ha account e non ha un database di utenti. Se cambi telefono o cancelli i dati del sito, li perdi. Quali dati tecnici passano a ogni visita è scritto nell’[informativa sulla privacy](/privacy/).',
    },
    {
        q: 'Busssola funziona offline?',
        a: 'No. Serve la connessione per aprire le pagine che il browser non ha già caricato. Per averne una con te, stampala o salvala in PDF.',
    },
    {
        q: 'Siete affiliati con la Polizia Postale o enti statali?',
        a: 'No, siamo un progetto indipendente. Indichiamo i siti e i numeri ufficiali per fare una denuncia o una segnalazione quando serve.',
    },
    {
        q: 'Posso usare questi materiali a scuola?',
        a: 'Sì. Le guide sono gratuite e si possono proiettare sulla LIM o usare nei laboratori. Nella pagina [Scuole](/scuole/) trovi anche i piani di lezione.',
    },
    {
        q: 'Cosa succede se premo il pulsante rosso SOS?',
        a: 'Si apre un riquadro con i numeri da chiamare: 112, 1522 e 114. Nessuna chiamata parte da sola. Se sei in pericolo chiama subito il 112; per un account rubato, un ricatto o una truffa apri la [pagina SOS](/sos/), senza registrarti.',
    },
]

export function HelpPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const en = EN_TRUST_PAGES.help

    const faqs = isEn ? en.faqs : IT_HELP_FAQS

    return (
        <Container size="md" className="py-8 md:py-10 space-y-12">
            <header className="space-y-6 text-center pb-12 border-b border-border">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary mb-4 p-5">
                    <HelpCircle size={40} className="w-full h-full" />
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-foreground leading-[1.1]">
                    {isEn ? en.title : 'Centro Aiuto'}
                </h1>
                <p className="text-xl text-secondary max-w-2xl mx-auto font-medium">
                    {isEn ? en.subtitle : "Come funziona la piattaforma Busssola, la tua privacy, l'uso dei moduli a casa o in classe."}
                </p>
                <div className="pt-4">
                    <LocalizedLink
                        routeKey="sos"
                        locale={locale}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sos-bg text-sos text-sm font-semibold tracking-wide border border-sos-border hover:bg-sos/10 transition-colors"
                    >
                        <ShieldAlert size={16} />{' '}
                        {isEn ? en.sosCta : 'Hai bisogno del centro Emergenze? Clicca qui.'}
                    </LocalizedLink>
                </div>
            </header>

            <section className="space-y-6 max-w-3xl mx-auto">
                {faqs.map((f, i) => (
                    <div key={i} className="bg-surface p-8 rounded-3xl border border-border hover:border-primary/30 transition-all duration-300 shadow-sm focus-within:ring-2 focus-within:ring-primary/20">
                        <h3 className="font-semibold text-lg md:text-xl mb-4 flex items-start gap-4 tracking-tight text-foreground leading-snug">
                            <span className="text-primary font-bold bg-primary/10 w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5">?</span>
                            {f.q}
                        </h3>
                        <p className="text-secondary leading-relaxed pl-12 font-medium">
                            <RichText text={f.a} />
                        </p>
                    </div>
                ))}
            </section>

            <section className="max-w-3xl mx-auto pt-12">
                <LocalizedLink
                    routeKey="contact"
                    locale={locale}
                    className="block p-6 md:p-8 rounded-xl bg-foreground text-background text-center relative overflow-hidden group hover:bg-primary-hover transition-colors"
                >
                    <div className="relative z-10 space-y-3">
                        <div className="w-12 h-12 bg-background rounded-full text-foreground flex items-center justify-center mx-auto mb-2">
                            <MessagesSquare size={22} aria-hidden="true" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight">
                            {isEn ? en.contactTitle : 'Non trovi quello che cerchi?'}
                        </h2>
                        <p className="text-background/80 text-lg leading-relaxed max-w-xl mx-auto">
                            {isEn ? en.contactBody : 'Scrivici dalla pagina contatti. Ti risponderemo il prima possibile.'}
                        </p>
                        <div className="pt-2 font-semibold flex items-center justify-center gap-2">
                            {isEn ? en.contactCta : 'Vai ai Contatti'} <ChevronRight size={18} />
                        </div>
                    </div>
                </LocalizedLink>
            </section>

            {isEn && <p className="text-xs text-muted text-center">{en.courtesyNote}</p>}
        </Container>
    )
}

const IT_TRANSPARENCY: typeof EN_TRUST_PAGES.transparency = {
    title: 'Trasparenza',
    subtitle: 'Busssola è un progetto indipendente. Ecco come stiamo al mondo.',
    fundingHeading: 'Chi finanzia il progetto?',
    fundingBody:
        'Nessuna azienda. Busssola non ospita pubblicità, non vende i dati di chi la visita e non riceve compensi per citare prodotti o servizi. La portano avanti il suo creatore e chi contribuisce su GitHub, come volontari.',
    paHeading: 'Relazione con la Pubblica Amministrazione',
    paAlertStrong: 'Busssola NON è un ente pubblico, un ufficio governativo o un’agenzia ufficiale.',
    paAlertBodyBefore:
        'Le guide servono a informare e a orientarsi. Partono da fonti ufficiali (AgID, INPS, Comuni, Ministeri), ma ',
    paAlertBodyStrong: 'solo le fonti istituzionali hanno valore legale',
    paAlertBodyAfter: '. Verifica sempre la procedura sul sito dell’ente competente prima di procedere.',
    cards: {
        noLockInTitle: 'Nessun prodotto sponsorizzato',
        noLockInBody:
            'Non ti consiglieremo mai un prodotto (un antivirus, una VPN) perché ci paga chi lo produce. Se citiamo uno strumento, è perché lo riteniamo tecnicamente valido.',
        codeTitle: 'Codice e testi',
        codeBody:
            'Il codice del sito è pubblico su GitHub. I testi sono preparati con l’aiuto dell’intelligenza artificiale, partendo da fonti ufficiali: il metodo editoriale spiega come.',
    },
    commitmentHeading: 'Il nostro impegno',
    commitments: [
        { title: 'Indipendenza:', text: 'Nessun legame con partiti o aziende di sorveglianza.' },
        { title: 'Gratuità:', text: 'I contenuti fondamentali resteranno accessibili a tutti.' },
        { title: 'Etica dei Dati:', text: 'Zero profilazione. Mai.' },
    ],
    courtesyNote: '',
}

export function TransparencyPageView({ locale = 'it' }: { locale?: Locale }) {
    const t = locale === 'en' ? EN_TRUST_PAGES.transparency : IT_TRANSPARENCY
    return (
        <Container size="md" className="py-8 md:py-10 space-y-10">
            <TrustHeader title={t.title} subtitle={t.subtitle} />

            <div className="space-y-12 text-secondary leading-relaxed">
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">{t.fundingHeading}</h2>
                    <p>{t.fundingBody}</p>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">{t.paHeading}</h2>
                    <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl space-y-3">
                        <p className="text-amber-900 font-semibold">{t.paAlertStrong}</p>
                        <p className="text-amber-800 text-sm leading-relaxed">
                            {t.paAlertBodyBefore}
                            <strong>{t.paAlertBodyStrong}</strong>
                            {t.paAlertBodyAfter}
                        </p>
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                            <Lock size={24} aria-hidden="true" />
                        </div>
                        <h3 className="text-xl font-bold text-emerald-900">{t.cards.noLockInTitle}</h3>
                        <p className="text-emerald-800/80 text-sm">{t.cards.noLockInBody}</p>
                    </div>
                    <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100 space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                            <Code size={24} aria-hidden="true" />
                        </div>
                        <h3 className="text-xl font-bold text-blue-900">{t.cards.codeTitle}</h3>
                        <p className="text-blue-800/80 text-sm">{t.cards.codeBody}</p>
                    </div>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">{t.commitmentHeading}</h2>
                    <ul className="space-y-4">
                        {t.commitments.map((c) => (
                            <li key={c.title} className="flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                                <span>
                                    <strong>{c.title}</strong> {c.text}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            {t.courtesyNote && <p className="text-xs text-muted border-t border-border pt-6">{t.courtesyNote}</p>}
        </Container>
    )
}
