import { BookOpen, CheckCircle2, ChevronRight, Code, Heart, HelpCircle, Keyboard, Lock, MessagesSquare, ShieldAlert, Type } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { siteStats } from '@/config/siteStats'
import type { Locale } from '@/i18n/locales'
import { EN_TRUST_PAGES } from '@/data/en/pages/trust'
import { CONTACT_EMAIL } from '@/lib/seo-core'

export function PrivacyPageView({ locale = 'it' }: { locale?: Locale }) {
    if (locale === 'en') {
        const en = EN_TRUST_PAGES.privacy
        return (
            <Container size="md" className="py-16 space-y-12">
                <header className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">{en.title}</h1>
                    <p className="text-xl text-secondary leading-relaxed">{en.subtitle}</p>
                </header>
                <article className="prose prose-slate max-w-none space-y-8 text-secondary leading-relaxed">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-foreground">{en.approachHeading}</h2>
                        <p>{en.approachBody}</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-foreground">{en.collectHeading}</h2>
                        <p>
                            <strong>{en.collectNoProfilingStrong}</strong> {en.collectNoProfilingBody}
                        </p>
                        <p>{en.collectLogsBody}</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-foreground">{en.progressHeading}</h2>
                        <p>
                            {en.progressBeforeStrong} <strong>{en.progressStrong}</strong> {en.progressAfterStrong}
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-foreground">{en.externalHeading}</h2>
                        <p>{en.externalBody}</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-foreground">{en.rightsHeading}</h2>
                        <p>{en.rightsBody}</p>
                    </section>

                    <div className="bg-primary/5 border border-primary/10 p-8 rounded-2xl space-y-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                            {en.lastUpdatedLabel} {siteStats.lastUpdatedAt}
                        </p>
                        <h3 className="text-lg font-bold text-primary">{en.questionsTitle}</h3>
                        <p className="text-sm">
                            {en.questionsBody}{' '}
                            <a href="mailto:info@adelajdo.com" className="font-semibold underline">info@adelajdo.com</a>.
                        </p>
                    </div>
                    <p className="text-xs text-muted-foreground italic">{en.note}</p>
                    <p className="text-xs text-muted-foreground">{en.courtesyNote}</p>
                </article>
            </Container>
        )
    }

    return (
        <Container size="md" className="py-16 space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">Privacy Policy</h1>
                <p className="text-xl text-secondary leading-relaxed">
                    Trasparenza totale su come gestiamo (e non gestiamo) i tuoi dati.
                </p>
            </header>

            <article className="prose prose-slate max-w-none space-y-8 text-secondary leading-relaxed">
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">1. Il nostro approccio</h2>
                    <p>
                        Busssola è un progetto informativo indipendente nato con una precisa etica della riservatezza. Crediamo che l&apos;educazione digitale non debba costarti il tracciamento della tua vita online. Per questo motivo, abbiamo ridotto al minimo tecnico indispensabile la raccolta di dati.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">2. Quali dati raccogliamo</h2>
                    <p>
                        <strong>Nessuna profilazione.</strong> Non ti chiediamo di registrarti, non abbiamo form di login e non utilizziamo cookie di profilazione pubblicitaria.
                    </p>
                    <p>
                        Tuttavia, come ogni sito web moderno, il fornitore dell&apos;infrastruttura (Cloudflare Pages) potrebbe raccogliere log tecnici minimi (indirizzo IP, tipo di browser, data e ora dell&apos;accesso) per garantire la sicurezza del sito e prevenire attacchi informatici. Questi dati non vengono usati da noi per identificarti.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">3. Salvataggio dei progressi</h2>
                    <p>
                        Busssola utilizza il <strong>LocalStorage</strong> del tuo browser per memorizzare quali lezioni hai letto e i tuoi progressi nei percorsi. Questi dati rimangono esclusivamente sul tuo dispositivo e non vengono mai inviati ai nostri server. Se cancelli la cache del browser, questi dati verranno rimossi.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">4. Link esterni e Fonti</h2>
                    <p>
                        Il sito contiene link a siti ufficiali (Polizia Postale, Garante Privacy, Apple, Google, ecc.). Una volta usciti da Busssola, si applicano le policy del sito di destinazione. Non siamo responsabili per il trattamento dati operato da terze parti.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">5. Diritti dell&apos;utente</h2>
                    <p>
                        Poiché non raccogliamo dati identificativi o account, non abbiamo modo di associare una navigazione a una persona fisica. Tuttavia, per qualsiasi domanda riguardante la protezione dei dati, puoi contattarci.
                    </p>
                </section>

                <div className="bg-primary/5 border border-primary/10 p-8 rounded-2xl space-y-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Ultimo aggiornamento: {siteStats.lastUpdatedAt}</p>
                    <h3 className="text-lg font-bold text-primary">Domande sulla privacy?</h3>
                    <p className="text-sm">Busssola è un progetto informativo. Per comunicazioni relative ai dati: <a href="mailto:info@adelajdo.com" className="font-semibold underline">info@adelajdo.com</a>.</p>
                </div>

                <p className="text-xs text-muted-foreground italic">
                    Nota: Questa informativa è una base informativa e va verificata/adattata in caso di aggiunta di analytics, form o altri servizi di raccolta dati.
                </p>
            </article>
        </Container>
    )
}

export function TermsPageView({ locale = 'it' }: { locale?: Locale }) {
    if (locale === 'en') {
        const en = EN_TRUST_PAGES.terms
        return (
            <Container size="md" className="py-16 space-y-12">
                <header className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">{en.title}</h1>
                    <p className="text-xl text-secondary leading-relaxed">{en.subtitle}</p>
                </header>
                <article className="prose prose-slate max-w-none space-y-8 text-secondary leading-relaxed">
                    {en.sections.map((s) => (
                        <section key={s.heading} className={s.isSos ? 'space-y-4 text-sos' : 'space-y-4'}>
                            <h2 className={s.isSos ? 'text-2xl font-bold' : 'text-2xl font-bold text-foreground'}>{s.heading}</h2>
                            <p className={s.isSos ? 'font-semibold' : undefined}>{s.body}</p>
                        </section>
                    ))}
                    <section className="space-y-4 border-t border-border pt-8">
                        <h2 className="text-2xl font-bold text-foreground">{en.officialPrevailHeading}</h2>
                        <p>{en.officialPrevailBody}</p>
                    </section>
                    <section className="space-y-4 border-t border-border pt-8">
                        <h2 className="text-2xl font-bold text-foreground">{en.disclaimersTitle}</h2>
                        <ul className="space-y-4">
                            {en.disclaimers.map((d) => (
                                <li key={d.label} className="rounded-xl border border-border bg-surface p-4 text-sm">
                                    <strong className="text-foreground block mb-1">{d.label}</strong>
                                    {d.text}
                                </li>
                            ))}
                        </ul>
                    </section>
                </article>
            </Container>
        )
    }

    return (
        <Container size="md" className="py-16 space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">Termini d&apos;Uso</h1>
                <p className="text-xl text-secondary leading-relaxed">
                    Regole chiare per una piattaforma educativa sicura.
                </p>
            </header>

            <article className="prose prose-slate max-w-none space-y-8 text-secondary leading-relaxed">
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">1. Scopo del Servizio</h2>
                    <p>
                        Busssola è una piattaforma informativa e didattica. I contenuti offerti sono frutto di ricerca e analisi ma hanno uno scopo puramente educativo. Non sostituiscono il parere legale di un avvocato o l&apos;intervento tecnico di un professionista della cybersecurity in caso di attacco in corso.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">2. Limiti di Responsabilità</h2>
                    <p>
                        Ci impegniamo a mantenere le informazioni aggiornate, ma non possiamo garantire che ogni tecnica di attacco descritta sia l&apos;unica esistente. Busssola non è responsabile per danni derivanti da un uso improprio delle informazioni fornite o per l&apos;inefficacia di misure di sicurezza applicate dall&apos;utente in autonomia.
                    </p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">3. Utilizzo dei Contenuti</h2>
                    <p>
                        Puoi utilizzare Busssola per scopi personali, familiari o didattici in classe. È vietato copiare i contenuti per scopi commerciali o spacciarli come propri senza citare la fonte (Busssola.com).
                    </p>
                </section>

                <section className="space-y-4 text-sos">
                    <h2 className="text-2xl font-bold">4. Emergenze</h2>
                    <p className="font-semibold">
                        In caso di pericolo fisico immediato o di reati gravi in corso, contatta sempre il 112 (Numero Unico Europeo) o la Polizia Postale. Busssola è una bussola, non una caserma.
                    </p>
                </section>
            </article>
        </Container>
    )
}

export function AccessibilityPageView({ locale = 'it' }: { locale?: Locale }) {
    if (locale === 'en') {
        const en = EN_TRUST_PAGES.accessibility
        const icons = [Type, Keyboard]
        return (
            <Container size="md" className="py-16 space-y-12">
                <header className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">{en.title}</h1>
                    <p className="text-xl text-secondary leading-relaxed">{en.subtitle}</p>
                </header>
                <div className="space-y-12 text-secondary leading-relaxed">
                    <section className="space-y-6">
                        <h2 className="text-2xl font-bold text-foreground">{en.goalHeading}</h2>
                        <p>{en.goalBody}</p>
                    </section>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {en.cards.map((card, idx) => {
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
                        <h2 className="text-2xl font-bold text-foreground">{en.featuresHeading}</h2>
                        <ul className="space-y-4">
                            {en.features.map((feat) => (
                                <li key={feat.title} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span><strong>{feat.title}</strong> {feat.text}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <section className="bg-surface-muted p-8 rounded-2xl space-y-4">
                        <h3 className="text-lg font-bold text-foreground">{en.reportTitle}</h3>
                        <p className="text-sm leading-relaxed">
                            {en.reportBodyBefore}{' '}
                            <a href="mailto:info@adelajdo.com" className="font-bold underline">info@adelajdo.com</a>{en.reportBodyAfter}
                        </p>
                    </section>
                </div>
            </Container>
        )
    }

    return (
        <Container size="md" className="py-16 space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">Dichiarazione di Accessibilità</h1>
                <p className="text-xl text-secondary leading-relaxed">
                    Il nostro impegno per rendere la sicurezza digitale alla portata di tutti, senza barriere.
                </p>
            </header>

            <div className="space-y-12 text-secondary leading-relaxed">
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Il nostro obiettivo</h2>
                    <p>
                        Vogliamo che Busssola sia utilizzabile dal maggior numero possibile di persone, indipendentemente dalle capacità fisiche o sensoriali o dal dispositivo utilizzato. L&apos;accessibilità non è un&apos;aggiunta, ma parte del nostro metodo editoriale e tecnico.
                    </p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl border border-border bg-surface space-y-3">
                        <Type className="text-primary w-6 h-6" aria-hidden="true" />
                        <h3 className="font-bold text-foreground">Leggibilità</h3>
                        <p className="text-sm">Utilizziamo caratteri ad alta leggibilità, contrasti di colore conformi alle linee guida WCAG 2.2 livello AA (almeno 4,5:1 per il testo) sia nel tema chiaro sia in quello scuro, e una gerarchia visiva chiara.</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-border bg-surface space-y-3">
                        <Keyboard className="text-primary w-6 h-6" aria-hidden="true" />
                        <h3 className="font-bold text-foreground">Navigazione da tastiera</h3>
                        <p className="text-sm">L&apos;intero sito è navigabile tramite tastiera, con un link per saltare al contenuto e un bordo di focus spesso e ad alto contrasto per aiutare chi non usa il mouse.</p>
                    </div>
                </div>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Caratteristiche tecniche</h2>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span><strong>HTML Semantico:</strong> Utilizziamo tag corretti per permettere agli screen reader di interpretare la struttura della pagina.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span><strong>Target di tocco:</strong> I pulsanti e i link hanno dimensioni adeguate per essere facilmente cliccabili anche su schermi touch piccoli.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span><strong>Riduzione del movimento:</strong> Se nel sistema è attiva l’opzione «riduci movimento», animazioni e transizioni vengono disattivate in tutto il sito.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span><strong>Tema chiaro e scuro:</strong> Il sito segue il tema del tuo dispositivo. Puoi cambiarlo con il pulsante sole/luna in alto: la scelta viene ricordata su questo browser, senza account.</span>
                        </li>
                    </ul>
                </section>

                <section className="bg-surface-muted p-8 rounded-2xl space-y-4">
                    <h3 className="text-lg font-bold text-foreground">Segnala un problema</h3>
                    <p className="text-sm leading-relaxed">
                        Se riscontri difficoltà nell&apos;accesso ad alcuni contenuti o hai suggerimenti per migliorare l&apos;accessibilità di Busssola, scrivici a <a href="mailto:info@adelajdo.com" className="font-bold underline">info@adelajdo.com</a>. La tua esperienza ci aiuta a migliorare.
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
        <Container size="md" className="py-16 space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">{t.title}</h1>
                <p className="text-xl text-secondary leading-relaxed">{t.subtitle}</p>
            </header>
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

export function HelpPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const en = EN_TRUST_PAGES.help

    const faqs = isEn
        ? en.faqs
        : [
              { q: 'Cosa significa che i miei dati sono al sicuro?', a: "Busssola è progettata senza database utente. Usa il tuo dispositivo (Local Storage) per ricordarsi dove sei arrivato. Se cambi telefono o cancelli la cronologia, perdi i progressi, ma mantieni l'anonimato assoluto al 100%." },
              { q: 'Busssola funziona offline?', a: 'No. La versione pubblica è un sito statico veloce e leggero, ma richiede connessione per aprire pagine non già caricate dal browser. Abbiamo rimosso la vecchia modalità PWA per privilegiare affidabilità, semplicità e sicurezza.' },
              { q: 'Siete affiliati con la Polizia Postale o enti statali?', a: 'No, siamo un progetto educativo indipendente. Forniamo solo i link corretti per permetterti di effettuare denunce o segnalazioni quando necessario.' },
              { q: 'Posso usare questi materiali a scuola?', a: 'Sì. Tutti i nostri moduli sono gratuiti e pensati per essere proiettati su LIM o usati in laboratori scolastici. Guarda la pagina Scuole per maggiori dettagli.' },
              { q: 'Cosa succede cliccando il bottone rosso SOS?', a: 'Vieni portato a una pagina sicura dove, senza registrazioni o telefonate automatiche immediate, ricevi le istruzioni esatte su cosa (non) fare per arginare un problema prima di chiamare i soccorsi.' },
          ]

    return (
        <Container size="md" className="py-16 md:py-24 space-y-16 min-h-screen">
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
                            {f.a}
                        </p>
                    </div>
                ))}
            </section>

            <section className="max-w-3xl mx-auto pt-12">
                <LocalizedLink
                    routeKey="contact"
                    locale={locale}
                    className="block p-8 md:p-10 rounded-[2.5rem] bg-foreground text-background text-center relative overflow-hidden group hover:scale-[1.02] transition-transform"
                >
                    <div className="absolute inset-0 bg-primary/10 transition-opacity group-hover:bg-primary/20" />
                    <div className="relative z-10 space-y-4">
                        <div className="w-16 h-16 bg-background rounded-full text-foreground flex items-center justify-center mx-auto mb-6 shadow-sm">
                            <MessagesSquare size={28} />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight">
                            {isEn ? en.contactTitle : 'Non trovi quello che cerchi?'}
                        </h2>
                        <p className="text-background/80 text-lg leading-relaxed max-w-xl mx-auto">
                            {isEn ? en.contactBody : 'Usa la pagina contatti per inviare una domanda diretta al nostro team. Ti risponderemo il prima possibile.'}
                        </p>
                        <div className="pt-2 font-semibold flex items-center justify-center gap-2 group-hover:text-primary transition-colors">
                            {isEn ? en.contactCta : 'Vai ai Contatti'} <ChevronRight size={18} />
                        </div>
                    </div>
                </LocalizedLink>
            </section>

            {isEn && <p className="text-xs text-muted text-center">{en.courtesyNote}</p>}
        </Container>
    )
}

export function TransparencyPageView({ locale = 'it' }: { locale?: Locale }) {
    if (locale === 'en') {
        const en = EN_TRUST_PAGES.transparency
        return (
            <Container size="md" className="py-16 space-y-12">
                <header className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">{en.title}</h1>
                    <p className="text-xl text-secondary leading-relaxed">{en.subtitle}</p>
                </header>

                <div className="space-y-12 text-secondary leading-relaxed">
                    <section className="space-y-6">
                        <h2 className="text-2xl font-bold text-foreground">{en.fundingHeading}</h2>
                        <p>{en.fundingBody}</p>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-bold text-foreground">{en.paHeading}</h2>
                        <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl space-y-3">
                            <p className="text-amber-900 font-semibold">{en.paAlertStrong}</p>
                            <p className="text-amber-800 text-sm leading-relaxed">
                                {en.paAlertBodyBefore}
                                <strong>{en.paAlertBodyStrong}</strong>
                                {en.paAlertBodyAfter}
                            </p>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-4">
                            <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                                <Lock size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-emerald-900">{en.cards.noLockInTitle}</h3>
                            <p className="text-emerald-800/80 text-sm">{en.cards.noLockInBody}</p>
                        </div>
                        <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100 space-y-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                                <Code size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-blue-900">{en.cards.codeTitle}</h3>
                            <p className="text-blue-800/80 text-sm">{en.cards.codeBody}</p>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-2xl font-bold text-foreground">{en.commitmentHeading}</h2>
                        <ul className="space-y-4">
                            {en.commitments.map((c) => (
                                <li key={c.title} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                                    <span><strong>{c.title}</strong> {c.text}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <p className="text-xs text-muted border-t border-border pt-6">{en.courtesyNote}</p>
            </Container>
        )
    }

    return (
        <Container size="md" className="py-16 space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">Trasparenza</h1>
                <p className="text-xl text-secondary leading-relaxed">
                    Busssola è un progetto indipendente. Ecco come stiamo al mondo.
                </p>
            </header>

            <div className="space-y-12 text-secondary leading-relaxed">
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Chi finanzia il progetto?</h2>
                    <p>
                        Busssola è un&apos;iniziativa civica indipendente a scopo educativo. Non riceviamo finanziamenti da aziende, non ospitiamo pubblicità e non vendiamo i dati degli utenti (semplicemente perché non li raccogliamo). Il progetto è sostenuto dal lavoro volontario del suo creatore e dei contributori su GitHub.
                    </p>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Relazione con la Pubblica Amministrazione</h2>
                    <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl space-y-3">
                        <p className="text-amber-900 font-semibold">Busssola NON è un ente pubblico, un ufficio governativo o un&apos;agenzia ufficiale.</p>
                        <p className="text-amber-800 text-sm leading-relaxed">
                            Le informazioni e le guide presenti sul sito hanno esclusivamente scopo informativo e di orientamento civico. Sebbene ci impegniamo al massimo per mantenere i contenuti aggiornati e precisi basandoci su fonti ufficiali (AgID, INPS, Comuni, Ministeri), <strong>solo le fonti istituzionali hanno valore legale</strong>. Ti invitiamo sempre a verificare ogni procedura sui siti ufficiali degli enti competenti prima di procedere.
                        </p>
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                            <Lock size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-emerald-900">Nessun Vendor Lock-in</h3>
                        <p className="text-emerald-800/80 text-sm">
                            Non ti consiglieremo mai un prodotto specifico (un antivirus, una VPN) perché veniamo pagati dall&apos;azienda produttrice. Se citiamo uno strumento, è perché lo riteniamo tecnicamente valido.
                        </p>
                    </div>
                    <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100 space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                            <Code size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-blue-900">Codice e Contenuti</h3>
                        <p className="text-blue-800/80 text-sm">
                            Busssola è costruita con tecnologie moderne (Next.js, Tailwind) puntando alla massima velocità e sostenibilità digitale (basso consumo di dati).
                        </p>
                    </div>
                </section>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Il nostro impegno</h2>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                            <span><strong>Indipendenza:</strong> Nessun legame con partiti o aziende di sorveglianza.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                            <span><strong>Gratuità:</strong> I contenuti fondamentali resteranno accessibili a tutti.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                            <span><strong>Etica dei Dati:</strong> Zero profilazione. Mai.</span>
                        </li>
                    </ul>
                </section>
            </div>
        </Container>
    )
}
