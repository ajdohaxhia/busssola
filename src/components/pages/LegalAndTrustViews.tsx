import { BookOpen, CheckCircle2, Heart, Keyboard, Type } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { siteStats } from '@/config/siteStats'
import type { Locale } from '@/i18n/locales'
import { EN_TRUST_PAGES } from '@/data/en/pages/trust'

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

export function EditorialMethodPageView({ locale = 'it' }: { locale?: Locale }) {
    if (locale === 'en') {
        const en = EN_TRUST_PAGES.editorialMethod
        const cardMeta = [
            { icon: BookOpen, cls: 'bg-primary/10 text-primary' },
            { icon: Heart, cls: 'bg-sos/10 text-sos' },
        ]
        return (
            <Container size="md" className="py-16 space-y-12">
                <header className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">{en.title}</h1>
                    <p className="text-xl text-secondary leading-relaxed">{en.subtitle}</p>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {en.cards.map((c, idx) => {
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
                        <h2 className="text-2xl font-bold text-foreground">{en.processHeading}</h2>
                        <p>{en.processIntro}</p>
                        <ol className="list-decimal pl-5 space-y-2">
                            {en.steps.map((s) => (
                                <li key={s.title}>
                                    <strong>{s.title}</strong> {s.text}
                                </li>
                            ))}
                        </ol>
                    </section>
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-foreground">{en.updatesHeading}</h2>
                        <p>{en.updatesBody}</p>
                    </section>
                    <section className="space-y-4 border-t border-border pt-8">
                        <h2 className="text-2xl font-bold text-foreground">{en.translationHeading}</h2>
                        <p>{en.translationBody}</p>
                    </section>
                </article>
            </Container>
        )
    }

    return (
        <Container size="md" className="py-16 space-y-12">
            <header className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">Metodo Editoriale</h1>
                <p className="text-xl text-secondary leading-relaxed">
                    Come costruiamo i contenuti di Busssola: tra rigore tecnico e calma emotiva.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 rounded-2xl bg-surface border border-border space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <BookOpen size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Semplicità, non banalità</h3>
                    <p className="text-secondary text-sm leading-relaxed">
                        Evitiamo il gergo tecnico non necessario. Se dobbiamo spiegare la 2FA, non parliamo di &quot;algoritmi TOTP&quot; se non è utile all&apos;utente per proteggersi. Puntiamo alla chiarezza pratica.
                    </p>
                </div>
                <div className="p-8 rounded-2xl bg-surface border border-border space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-sos/10 text-sos flex items-center justify-center">
                        <Heart size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Sicurezza Emotiva</h3>
                    <p className="text-secondary text-sm leading-relaxed">
                        Molte minacce digitali puntano sulla paura, come sextortion e phishing. Il nostro copy è progettato per abbassare il battito cardiaco, non per alzarlo. Informiamo senza terrorizzare.
                    </p>
                </div>
            </div>

            <article className="prose prose-slate max-w-none space-y-8 text-secondary leading-relaxed">
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">Il nostro processo di verifica</h2>
                    <p>Ogni modulo formativo attraversa tre fasi di revisione:</p>
                    <ol className="list-decimal pl-5 space-y-2">
                        <li><strong>Accuratezza Tecnica:</strong> Le procedure descritte devono essere realmente efficaci contro le minacce dichiarate.</li>
                        <li><strong>Accessibilità Linguistica:</strong> Il testo viene testato per essere comprensibile da un pubblico non specialista (ragazzi e genitori).</li>
                        <li><strong>Orientamento all&apos;Azione:</strong> Ogni lezione deve rispondere alla domanda: &quot;Cosa devo fare adesso?&quot;.</li>
                    </ol>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-foreground">Aggiornamenti</h2>
                    <p>
                        Il mondo digitale cambia ogni mese. Revisioniamo ciclicamente i nostri moduli per assicurarci che gli screenshot (ove presenti) e le procedure siano ancora validi per le ultime versioni dei software e dei social media più diffusi.
                    </p>
                </section>
            </article>
        </Container>
    )
}
