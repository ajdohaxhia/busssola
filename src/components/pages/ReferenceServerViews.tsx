import type { ReactNode } from 'react'
import {
    ArrowRight,
    Briefcase,
    CheckCircle2,
    Compass,
    Cpu,
    ExternalLink,
    GraduationCap,
    HelpCircle,
    Lock,
    Map as MapIcon,
    Search,
    Shield,
    ShieldCheck,
    Sparkles,
    UserRound,
    XCircle,
} from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { PageHeader } from '@/components/ui/PageHeader'
import { FaqAccordionClient } from '@/components/faq/FaqAccordionClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { CONTACT_EMAIL } from '@/lib/seo-core'
import { ALL_MODULES } from '@/data/modules/index'
import { LIFE_HACKS } from '@/data/life-hacks'
import { CIVIC_TEMPLATES } from '@/data/templates'
import { CIVIC_NEWS } from '@/data/news'
import { getPublishedEnglishNews } from '@/data/en/news'
import { LEARNING_PATHS } from '@/data/paths'
import { getEnglishModuleTranslation } from '@/data/en/modules'
import { getEnglishTemplateTranslation } from '@/data/en/templates'
import { EN_AI_PAGE, EN_CREATOR_PAGE, EN_FAQ_PAGE, EN_SITEMAP_PAGE } from '@/data/en/pages/reference'
import type { Locale } from '@/i18n/locales'
import {
    getPublishedEnModuleIds,
    getPublishedEnTemplateSlugs,
    LESSON_ROUTES,
    MODULE_EN_SLUGS,
    STATIC_ROUTES,
    TEMPLATE_ROUTES,
} from '@/i18n/routes'
import { CATEGORY_IDS, CATEGORY_LABELS, getCategoryLabel } from '@/lib/categories'
import { lessonPath } from '@/lib/lessonPath'
import { faqPageStructuredData, profilePageStructuredData } from '@/lib/seo'
import { absoluteUrl, breadcrumbStructuredData } from '@/lib/seo-core'

const IT_FAQS = [
    {
        q: 'Busssola è davvero gratuita?',
        a: "Sì, totalmente. Non ci sono costi, non ci sono versioni 'premium', non vendiamo corsi e non mostriamo pubblicità. È un servizio offerto alla collettività e sostenuto da lavoro civico indipendente.",
    },
    {
        q: "Perché il dominio ha tre 's' (busssola.com)?",
        a: "La tripla 's' non è intenzionale o simbolica: il dominio con la grafia normale non era disponibile al momento della registrazione. Il nome del progetto resta ispirato all’idea di una 'bussola civica' per orientarsi meglio tra procedure e diritti.",
    },
    {
        q: 'Busssola è un ente pubblico o governativo?',
        a: "No. Busssola è un progetto civico indipendente e open-source. Non siamo affiliati ad alcun ministero o ente pubblico, ma utilizziamo esclusivamente fonti ufficiali (come INPS, AgID, Polizia Postale, portali governativi) per garantire l'accuratezza delle informazioni.",
    },
    {
        q: 'Le guide hanno valore legale?',
        a: 'No. Le informazioni fornite hanno scopo puramente informativo e di orientamento pratico. Non sostituiscono i testi di legge, né i siti ufficiali degli enti competenti che hanno sempre valore legale prevalente. Busssola non fornisce consulenza legale, medica o fiscale.',
    },
    {
        q: 'Ogni quanto vengono aggiornate le guide?',
        a: "Le guide vengono revisionate periodicamente in base alle novità legislative e tecniche. Ogni scheda riporta la data dell'ultima revisione. Se noti un'inesattezza, puoi segnalarla subito tramite il nostro repository GitHub.",
    },
    {
        q: "Come segnalo un errore o un'informazione obsoleta?",
        a: "Il modo più rapido è aprire una 'Segnalazione' (issue) sul nostro repository GitHub o scriverci via email. Trattandosi di un progetto aperto, il contributo degli utenti è fondamentale per mantenere i contenuti precisi.",
    },
    {
        q: "Posso usare Busssola a scuola o in un'associazione?",
        a: 'Certamente. Busssola è pensata come bene comune. Docenti, educatori e associazioni possono proiettare le guide in classe, stamparle o usarle come base per laboratori di cittadinanza digitale senza chiedere permessi preventivi.',
    },
    {
        q: 'Vengono salvati i miei dati personali?',
        a: 'No. Busssola non richiede registrazione né login. Non usiamo cookie di profilazione e non raccogliamo dati di navigazione. I tuoi progressi (lezioni completate) restano salvati esclusivamente nel tuo browser (Local Storage) e non vengono mai inviati ai nostri server.',
    },
    {
        q: 'Cosa devo fare in caso di emergenza?',
        a: "In caso di pericolo fisico immediato chiama sempre il 112. Se l'emergenza è digitale (account rubato, ricatto, truffa bancaria), usa la nostra pagina SOS per consultare i protocolli di intervento immediato.",
    },
    {
        q: 'Posso contribuire al progetto?',
        a: 'Sì! Cerchiamo sempre volontari che aiutino a semplificare testi complessi, a verificare fonti o a scrivere nuove guide. Puoi contribuire direttamente su GitHub o contattandoci per collaborazioni editoriali.',
    },
    {
        q: 'Le guide sono stampabili?',
        a: 'Sì. Il sito è ottimizzato per la stampa (Ctrl+P). Otterrai una versione pulita e leggibile, ideale da consegnare a chi ha meno dimestichezza con gli strumenti digitali o da usare come dispensa cartacea.',
    },
    {
        q: 'Perché non date consulenza personalizzata?',
        a: 'Perché non siamo professionisti abilitati (avvocati, commercialisti, medici). Busssola descrive le procedure burocratiche e tecniche standard. Per casi complessi che richiedono assistenza specifica, consigliamo sempre di rivolgersi agli enti competenti, a un professionista o a un patronato.',
    },
]

export function FaqPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const faqs = isEn ? EN_FAQ_PAGE.faqs : IT_FAQS
    const faqStructuredData = faqPageStructuredData(faqs, locale)

    return (
        <>
            <JsonLd data={faqStructuredData} />
            <Container size="md" className="py-12 space-y-12">
                <PageHeader
                    centered
                    badge={isEn ? EN_FAQ_PAGE.badge : 'Centro Assistenza'}
                    icon={HelpCircle}
                    title={isEn ? EN_FAQ_PAGE.title : 'Domande Frequenti'}
                    description={
                        isEn
                            ? EN_FAQ_PAGE.description
                            : "Tutto quello che c'è da sapere su Busssola, sulla tua privacy e sull'uso corretto delle guide civiche."
                    }
                />
                {isEn && (
                    <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4 max-w-3xl mx-auto">
                        {EN_FAQ_PAGE.courtesyNotice}
                    </p>
                )}
                <FaqAccordionClient faqs={faqs} />
                <footer className="pt-20 text-center max-w-2xl mx-auto">
                    <Card className="p-10 border-4 border-dashed border-border bg-surface-muted/30 rounded-[3rem] space-y-8 text-left">
                        <div className="space-y-2">
                            <h3 className="text-2xl font-display font-black text-foreground tracking-tight">
                                {isEn ? EN_FAQ_PAGE.footerTitle : 'Hai altre domande?'}
                            </h3>
                            <p className="text-secondary font-medium">
                                {isEn
                                    ? EN_FAQ_PAGE.footerBody
                                    : 'Se non trovi la risposta che cerchi, il nostro team è a disposizione.'}
                            </p>
                        </div>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            <Button asChild variant="outline" className="rounded-xl font-black uppercase tracking-widest px-6 h-12 bg-surface">
                                <LocalizedLink routeKey="contact" locale={locale}>
                                    {isEn ? EN_FAQ_PAGE.footerContactCta : 'Contattaci'}
                                </LocalizedLink>
                            </Button>
                            <Button asChild variant="outline" className="rounded-xl font-black uppercase tracking-widest px-6 h-12 bg-surface">
                                <a href="https://github.com/ajdohaxhia/busssola" target="_blank" rel="noopener noreferrer">
                                    {isEn ? EN_FAQ_PAGE.footerGithubCta : 'GitHub Community'}
                                </a>
                            </Button>
                        </div>
                    </Card>
                </footer>
            </Container>
        </>
    )
}

const IT_CREATOR_PAGE = {
    badge: 'Creatore del progetto',
    name: 'Adelajdo Haxhiaj',
    intro: 'Adelajdo Haxhiaj è il creatore di Busssola, una piattaforma gratuita e indipendente che aiuta cittadini, famiglie e scuole a orientarsi tra pratiche e diritti in Italia (fisco, lavoro, documenti, bonus) e sicurezza online (privacy, truffe, cyberbullismo).',
    visitCta: 'Visita Busssola',
    methodCta: 'Leggi il metodo editoriale',
    highlights: [
        {
            title: 'Chi risponde dei contenuti',
            text: 'Adelajdo Haxhiaj ha creato Busssola e ne risponde: ogni guida, kit e notizia viene pubblicata sotto la sua responsabilità, seguendo il metodo editoriale.',
        },
        {
            title: 'Guide pratiche e gratuite',
            text: 'Il sito raccoglie guide passo passo, kit per le pratiche, trucchi e notizie su fisco, INPS, lavoro, documenti, privacy, truffe e sicurezza online. Tutto è gratuito e senza registrazione.',
        },
        {
            title: 'Progetto indipendente',
            text: 'Busssola non è un ente pubblico, non ospita pubblicità e non riceve finanziamenti da aziende. Va avanti grazie al lavoro volontario del suo creatore e dei contributori su GitHub.',
        },
    ],
    howHeading: 'Come lavora',
    howBody:
        'Le guide partono dalle fonti ufficiali: leggi, circolari e FAQ di Agenzia delle Entrate e INPS, pagine di ministeri, Regioni e Comuni, avvisi di autorità come Garante Privacy e Polizia Postale. Guide, kit e notizie elencano le fonti usate e la data dell’ultimo controllo. Le regole complete su verifiche, aggiornamenti e correzioni sono nel metodo editoriale.',
    correctionsHeading: 'Correzioni e segnalazioni',
    correctionsBefore:
        'Quando un’informazione è sbagliata, Busssola la corregge e lo dice, con la data: è successo, per esempio, con la rettifica del 13 dicembre 2026 sul secondo acconto. Per segnalare un errore scrivi a ',
    correctionsAfter: '.',
    whyHeading: 'Perché questa pagina esiste',
    whyP1: 'Per fidarti di una guida devi sapere chi c’è dietro. Questa pagina dice chi ha creato Busssola, come lavora e come contattarlo.',
    whyP2: 'Il sito resta centrato sulla sua missione: offrire strumenti gratuiti, leggibili e senza allarmismi per capire regole, pratiche e rischi digitali e agire con più calma.',
}

const CREATOR_HIGHLIGHT_ICONS = [Compass, ShieldCheck, Sparkles] as const

export function CreatorPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const t = isEn ? EN_CREATOR_PAGE : IT_CREATOR_PAGE

    return (
        <Container size="md" className="py-16 md:py-24 space-y-16">
            <JsonLd data={profilePageStructuredData(locale)} />

            <header className="space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
                    <UserRound className="h-4 w-4" />
                    {t.badge}
                </div>

                <div className="space-y-6 max-w-3xl">
                    <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight text-foreground leading-tight">
                        {t.name}
                    </h1>
                    <p className="text-xl md:text-2xl leading-relaxed text-secondary">{t.intro}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <LocalizedLink
                        routeKey="home"
                        locale={locale}
                        className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
                    >
                        {t.visitCta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </LocalizedLink>
                    <LocalizedLink
                        routeKey="editorialMethod"
                        locale={locale}
                        className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-surface px-6 text-sm font-bold text-foreground transition-colors hover:bg-surface-muted"
                    >
                        {t.methodCta}
                    </LocalizedLink>
                </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.highlights.map((item, idx) => {
                    const Icon = CREATOR_HIGHLIGHT_ICONS[idx]
                    return (
                        <div key={item.title} className="rounded-2xl border border-border bg-surface p-6 space-y-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Icon className="h-6 w-6" />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-xl font-semibold tracking-tight text-foreground">{item.title}</h2>
                                <p className="text-sm leading-relaxed text-secondary">{item.text}</p>
                            </div>
                        </div>
                    )
                })}
            </section>

            <section className="space-y-4 max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">{t.howHeading}</h2>
                <p className="text-secondary leading-relaxed">{t.howBody}</p>
            </section>

            <section className="space-y-4 max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">{t.correctionsHeading}</h2>
                <p className="text-secondary leading-relaxed">
                    {t.correctionsBefore}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary underline-offset-4 hover:underline">
                        {CONTACT_EMAIL}
                    </a>
                    {t.correctionsAfter}
                </p>
            </section>

            <section className="rounded-[2rem] border border-border bg-surface-muted p-8 md:p-10 space-y-4">
                <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">{t.whyHeading}</h2>
                <p className="text-secondary leading-relaxed">{t.whyP1}</p>
                <p className="text-secondary leading-relaxed">{t.whyP2}</p>
            </section>

            {isEn && <p className="text-xs text-muted">{EN_CREATOR_PAGE.courtesyNotice}</p>}
        </Container>
    )
}

const IT_HUBS = [
    { href: '/moduli/', label: 'Catalogo delle guide' },
    { href: '/guide/', label: 'Guide operative passo-passo' },
    { href: '/moduli/modulo-28-cartelle-riscossione/come-rateizzare-cartelle-agenzia-entrate-riscossione/', label: 'Rateizzazione cartelle esattoriali' },
    { href: '/guide/f24-acconti/', label: 'Modello F24 e acconti imposte' },
    { href: '/tool/', label: 'Strumenti e calcolatori' },
    { href: '/tool/calcolo-tredicesima/', label: 'Calcolo tredicesima netta' },
    { href: '/tool/calcolo-stipendio-netto/', label: 'Calcolo stipendio netto da RAL' },
    { href: '/tool/trova-bonus/', label: 'Trova agevolazioni e bonus' },
    { href: '/tool/trova-procedura/', label: 'Trova procedura ufficiale' },
    { href: '/tool/calcolo-consumo-elettrico/', label: 'Calcolo consumo elettrico' },
    { href: '/scadenze/', label: 'Scadenzario civico e fiscale' },
    { href: '/bonus-2027/', label: 'Guida ai Bonus 2027' },
    { href: '/isee-2027/', label: 'ISEE 2027 e rinnovo DSU' },
    { href: '/pensioni-2027/', label: 'Guida Pensioni 2027' },
    { href: '/novita/', label: 'Novità verificate' },
    { href: '/confronti/', label: 'Confronti e guide decisionali' },
    { href: '/modelli/', label: 'Modelli e kit documentali' },
    { href: '/tips/', label: 'Trucchi civici' },
    { href: '/percorsi/', label: 'Percorsi guidati' },
    { href: '/ai/', label: 'Intelligenza artificiale' },
    { href: '/sos/', label: 'Centro SOS' },
    { href: '/glossario/', label: 'Glossario civico' },
    { href: '/faq/', label: 'Domande frequenti' },
    { href: '/scuole/', label: 'Materiali per scuole e docenti' },
    { href: '/scuole/genitori/', label: 'Guida per genitori' },
    { href: '/fonti/', label: 'Archivio delle fonti ufficiali' },
    { href: '/metodo-editoriale/', label: 'Metodo editoriale' },
    { href: '/about/', label: 'Che cos’è Busssola' },
    { href: '/cerca/', label: 'Ricerca nel sito' },
]

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
    return (
        <h2 id={id} className="scroll-mt-24 border-b border-border pb-3 text-3xl font-display font-semibold">
            {children}
        </h2>
    )
}

function ItemLink({ href, children, locale = 'it' }: { href: string; children: ReactNode; locale?: Locale }) {
    if (locale === 'en') {
        return (
            <LocalizedLink
                href={href}
                locale="en"
                className="text-secondary underline decoration-transparent underline-offset-2 transition-colors hover:text-foreground hover:decoration-current"
            >
                {children}
            </LocalizedLink>
        )
    }
    return (
        <a href={href} className="text-secondary underline decoration-transparent underline-offset-2 transition-colors hover:text-foreground hover:decoration-current">
            {children}
        </a>
    )
}

export function SitemapPageView({ locale = 'it' }: { locale?: Locale }) {
    if (locale === 'en') {
        const publishedModuleIds = new Set(getPublishedEnModuleIds())
        const publishedModules = ALL_MODULES.filter((m) => publishedModuleIds.has(m.id))

        const enModulesByCategory = CATEGORY_IDS.map((id) => ({
            id,
            label: getCategoryLabel(id, 'en'),
            modules: publishedModules
                .filter((m) => m.category === id)
                .map((m) => {
                    const enMod = getEnglishModuleTranslation(m.id)
                    const enLessons = m.lessons
                        .filter((l) => LESSON_ROUTES[`${m.id}/${l.id}`]?.publishedEn && enMod?.lessons[l.id])
                        .map((l) => ({
                            id: l.id,
                            title: enMod!.lessons[l.id].title,
                            href: LESSON_ROUTES[`${m.id}/${l.id}`].enPath,
                        }))
                    return {
                        id: m.id,
                        title: enMod?.title ?? m.title,
                        href: `/en/guides/${MODULE_EN_SLUGS[m.id].slug}/`,
                        lessons: enLessons,
                    }
                }),
        })).filter((g) => g.modules.length > 0)

        const publishedTemplates = getPublishedEnTemplateSlugs()
            .map((slug) => {
                const tpl = CIVIC_TEMPLATES.find((t) => t.slug === slug)
                const enTpl = getEnglishTemplateTranslation(slug)
                const route = TEMPLATE_ROUTES[slug]
                if (!tpl || !enTpl || !route?.publishedEn) return null
                return { slug, category: tpl.category, title: enTpl.shortTitle, href: route.enPath }
            })
            .filter((x): x is NonNullable<typeof x> => Boolean(x))

        const enTemplatesByCategory = CATEGORY_IDS.map((id) => ({
            id,
            label: getCategoryLabel(id, 'en'),
            templates: publishedTemplates.filter((t) => t.category === id),
        })).filter((g) => g.templates.length > 0)

        const enHubSections = [
            { href: STATIC_ROUTES.guides.en, label: 'Guides Catalogue' },
            { href: STATIC_ROUTES.templates.en, label: 'Document Preparation Kits' },
            { href: STATIC_ROUTES.comparisons.en, label: 'Comparisons Hub' },
            { href: STATIC_ROUTES.comparisonSpidCieWallet.en, label: 'SPID vs CIE vs IT-Wallet' },
            { href: STATIC_ROUTES.comparisonScams.en, label: 'Scams & Phishing Matrix' },
            { href: STATIC_ROUTES.paths.en, label: 'Guided Pathways' },
            { href: STATIC_ROUTES.schools.en, label: 'Schools & Teachers' },
            { href: STATIC_ROUTES.schoolsParents.en, label: 'Parent Guide' },
            { href: STATIC_ROUTES.news.en, label: 'Verified News' },
            { href: STATIC_ROUTES.tools.en, label: 'Tools & Calculators' },
            { href: STATIC_ROUTES.toolElectricity.en, label: 'Electricity Cost Calculator' },
            { href: STATIC_ROUTES.ai.en, label: 'AI Assistants & Privacy' },
            { href: STATIC_ROUTES.sos.en, label: 'SOS Emergency Centre' },
            { href: STATIC_ROUTES.glossary.en, label: 'Civic Glossary' },
            { href: STATIC_ROUTES.faq.en, label: 'Frequently Asked Questions' },
            { href: STATIC_ROUTES.checklists.en, label: 'Operational Checklists' },
            { href: STATIC_ROUTES.sources.en, label: 'Official Sources Archive' },
            { href: STATIC_ROUTES.help.en, label: 'Help Centre' },
            { href: STATIC_ROUTES.transparency.en, label: 'Transparency' },
            { href: STATIC_ROUTES.editorialMethod.en, label: 'Editorial Method' },
            { href: STATIC_ROUTES.about.en, label: 'About Busssola' },
            { href: STATIC_ROUTES.creator.en, label: 'Project Creator' },
            { href: STATIC_ROUTES.privacy.en, label: 'Privacy Policy' },
            { href: STATIC_ROUTES.terms.en, label: 'Terms of Use' },
            { href: STATIC_ROUTES.accessibility.en, label: 'Accessibility Statement' },
            { href: STATIC_ROUTES.contact.en, label: 'Contact Us' },
            { href: STATIC_ROUTES.search.en, label: 'English Search' },
        ]

        const totalEnLessons = enModulesByCategory.reduce(
            (sum, g) => sum + g.modules.reduce((mSum, mod) => mSum + mod.lessons.length, 0),
            0,
        )
        const enNews = getPublishedEnglishNews()
        const totalEnLinks =
            publishedModules.length + totalEnLessons + publishedTemplates.length + enNews.length + enHubSections.length

        return (
            <div className="space-y-12 py-8">
                <JsonLd
                    data={breadcrumbStructuredData([
                        { name: 'Home', path: STATIC_ROUTES.home.en },
                        { name: EN_SITEMAP_PAGE.breadcrumb, path: STATIC_ROUTES.sitemap.en },
                    ])}
                />

                <div className="space-y-4">
                    <Breadcrumbs items={[{ label: EN_SITEMAP_PAGE.breadcrumb, href: STATIC_ROUTES.sitemap.en }]} />
                    <PageHeader
                        badge={EN_SITEMAP_PAGE.badge}
                        icon={MapIcon}
                        title={EN_SITEMAP_PAGE.title}
                        description={`${EN_SITEMAP_PAGE.subtitlePrefix} ${publishedModules.length} subject modules, ${totalEnLessons} translated guides, ${publishedTemplates.length} document kits and ${enHubSections.length} site sections.`}
                    />
                </div>

                <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                    {EN_SITEMAP_PAGE.courtesyNotice}
                </p>

                <nav aria-label={EN_SITEMAP_PAGE.navAriaLabel} className="rounded-2xl border border-border bg-surface p-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">{EN_SITEMAP_PAGE.navPrompt}</p>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        {EN_SITEMAP_PAGE.navItems.map((nav) => (
                            <li key={nav.id}>
                                <a href={`#${nav.id}`} className="text-secondary hover:text-foreground">
                                    {nav.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <section className="space-y-8" aria-labelledby="guide">
                    <SectionTitle id="guide">{EN_SITEMAP_PAGE.guidesHeading}</SectionTitle>
                    {enModulesByCategory.map((group) => (
                        <div key={group.id} className="space-y-4">
                            <h3 className="text-xl font-semibold">
                                <LocalizedLink href={`/moduli/categoria/${group.id}/`} locale="en" className="hover:underline">
                                    {group.label}
                                </LocalizedLink>
                                <span className="ml-2 text-sm font-normal text-muted">
                                    {group.modules.length} {group.modules.length === 1 ? 'module' : 'modules'} ·{' '}
                                    {group.modules.reduce((acc, mod) => acc + mod.lessons.length, 0)} guides
                                </span>
                            </h3>
                            <ul className="space-y-3">
                                {group.modules.map((mod) => (
                                    <li key={mod.id} className="text-sm leading-relaxed">
                                        <a href={mod.href} className="font-semibold text-foreground hover:underline">
                                            {mod.title}
                                        </a>
                                        {mod.lessons.length > 0 && (
                                            <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                                                {mod.lessons.map((lesson) => (
                                                    <li key={lesson.id}>
                                                        <a
                                                            href={lesson.href}
                                                            className="text-secondary underline decoration-transparent underline-offset-2 transition-colors hover:text-foreground hover:decoration-current"
                                                        >
                                                            {lesson.title}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>

                <section className="space-y-6" aria-labelledby="modelli">
                    <SectionTitle id="modelli">{EN_SITEMAP_PAGE.kitsHeading}</SectionTitle>
                    {enTemplatesByCategory.map((group) => (
                        <div key={group.id} className="space-y-2">
                            <h3 className="text-lg font-semibold">{group.label}</h3>
                            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                                {group.templates.map((tpl) => (
                                    <li key={tpl.slug}>
                                        <a
                                            href={tpl.href}
                                            className="text-secondary underline decoration-transparent underline-offset-2 transition-colors hover:text-foreground hover:decoration-current"
                                        >
                                            {tpl.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>

                <section className="space-y-4" aria-labelledby="news">
                    <SectionTitle id="news">{EN_SITEMAP_PAGE.newsHeading}</SectionTitle>
                    <ul className="space-y-2 text-sm">
                        {enNews.map((item) => (
                            <li key={item.slug}>
                                <a
                                    href={`${STATIC_ROUTES.news.en}${item.slug}/`}
                                    className="text-secondary underline decoration-transparent underline-offset-2 transition-colors hover:text-foreground hover:decoration-current"
                                >
                                    {item.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="space-y-4" aria-labelledby="sezioni">
                    <SectionTitle id="sezioni">{EN_SITEMAP_PAGE.sectionsHeading}</SectionTitle>
                    <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                        {enHubSections.map((hub) => (
                            <li key={hub.href}>
                                <a
                                    href={hub.href}
                                    className="text-secondary underline decoration-transparent underline-offset-2 transition-colors hover:text-foreground hover:decoration-current"
                                >
                                    {hub.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <p className="border-t border-border pt-6 text-sm text-muted">
                    {totalEnLinks} {EN_SITEMAP_PAGE.contactLineBefore}{' '}
                    <LocalizedLink routeKey="contact" locale="en" className="underline hover:text-foreground">
                        {EN_SITEMAP_PAGE.contactLineLink}
                    </LocalizedLink>
                    {EN_SITEMAP_PAGE.contactLineAfter}
                </p>
            </div>
        )
    }

    const modulesByCategory = CATEGORY_IDS.map((id) => ({
        id,
        label: CATEGORY_LABELS[id],
        modules: ALL_MODULES.filter((module) => module.category === id),
    })).filter((group) => group.modules.length > 0)

    const uncategorizedModules = ALL_MODULES.filter((module) => !module.category || !CATEGORY_IDS.includes(module.category))
    const tipsByCategory = CATEGORY_IDS.map((id) => ({
        id,
        label: CATEGORY_LABELS[id],
        tips: LIFE_HACKS.filter((hack) => hack.category === id),
    })).filter((group) => group.tips.length > 0)
    const templatesByCategory = CATEGORY_IDS.map((id) => ({
        id,
        label: CATEGORY_LABELS[id],
        templates: CIVIC_TEMPLATES.filter((template) => template.category === id),
    })).filter((group) => group.templates.length > 0)
    const sortedNews = [...CIVIC_NEWS].sort((a, b) => b.date.localeCompare(a.date))
    const totalLinks =
        ALL_MODULES.reduce((total, module) => total + 1 + module.lessons.length, 0) +
        LIFE_HACKS.length +
        CIVIC_TEMPLATES.length +
        CIVIC_NEWS.length +
        LEARNING_PATHS.length +
        IT_HUBS.length

    return (
        <div className="space-y-12 py-8">
            <JsonLd
                data={breadcrumbStructuredData([
                    { name: 'Home', path: '/' },
                    { name: 'Mappa del sito', path: '/mappa-del-sito/' },
                ])}
            />

            <div className="space-y-4">
                <Breadcrumbs items={[{ label: 'Mappa del sito', href: '/mappa-del-sito' }]} />
                <PageHeader
                    badge="Indice"
                    icon={MapIcon}
                    title="Mappa del sito"
                    description={`Tutte le pagine pubblicate di Busssola in un unico indice: ${ALL_MODULES.length} aree tematiche, ${ALL_MODULES.reduce((total, module) => total + module.lessons.length, 0)} procedure, ${LIFE_HACKS.length} trucchi, ${CIVIC_TEMPLATES.length} modelli e ${CIVIC_NEWS.length} novità verificate.`}
                />
            </div>

            <nav aria-label="Indice delle sezioni" className="rounded-2xl border border-border bg-surface p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">Vai alla sezione</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <li><a href="#guide" className="text-secondary hover:text-foreground">Guide</a></li>
                    <li><a href="#trucchi" className="text-secondary hover:text-foreground">Trucchi</a></li>
                    <li><a href="#modelli" className="text-secondary hover:text-foreground">Modelli</a></li>
                    <li><a href="#novita" className="text-secondary hover:text-foreground">Novità</a></li>
                    <li><a href="#percorsi" className="text-secondary hover:text-foreground">Percorsi</a></li>
                    <li><a href="#sezioni" className="text-secondary hover:text-foreground">Sezioni del sito</a></li>
                </ul>
            </nav>

            <section className="space-y-8" aria-labelledby="guide">
                <SectionTitle id="guide">Guide e procedure per categoria</SectionTitle>
                {modulesByCategory.map((group) => (
                    <div key={group.id} className="space-y-4">
                        <h3 className="text-xl font-semibold">
                            <ItemLink href={`/moduli/categoria/${group.id}/`}>
                                <span className="hover:underline">{group.label}</span>
                            </ItemLink>
                            <span className="ml-2 text-sm font-normal text-muted">
                                {group.modules.length} aree · {group.modules.reduce((total, module) => total + module.lessons.length, 0)} procedure
                            </span>
                        </h3>
                        <ul className="space-y-3">
                            {group.modules.map((module) => (
                                <li key={module.id} className="text-sm leading-relaxed">
                                    <a href={`/moduli/${module.id}/`} className="font-semibold text-foreground hover:underline">
                                        {module.title.replace(/^Modulo \d+[b]?:\s*/i, '')}
                                    </a>
                                    {module.lessons.length > 0 && (
                                        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                                            {module.lessons.map((lesson, index) => (
                                                <li key={`${module.id}-${index}`}>
                                                    <ItemLink href={lessonPath(module.id, lesson)}>{lesson.title}</ItemLink>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                {uncategorizedModules.length > 0 && (
                    <div className="space-y-3">
                        <h3 className="text-xl font-semibold">Altre aree</h3>
                        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                            {uncategorizedModules.map((module) => (
                                <li key={module.id}>
                                    <ItemLink href={`/moduli/${module.id}/`}>
                                        {module.title.replace(/^Modulo \d+[b]?:\s*/i, '')}
                                    </ItemLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>

            <section className="space-y-6" aria-labelledby="trucchi">
                <SectionTitle id="trucchi">Trucchi civici</SectionTitle>
                {tipsByCategory.map((group) => (
                    <div key={group.id} className="space-y-2">
                        <h3 className="text-lg font-semibold">{group.label}</h3>
                        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                            {group.tips.map((hack) => (
                                <li key={hack.slug}>
                                    <ItemLink href={`/tips/${hack.slug}/`}>{hack.title}</ItemLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>

            <section className="space-y-6" aria-labelledby="modelli">
                <SectionTitle id="modelli">Modelli e kit documentali</SectionTitle>
                {templatesByCategory.map((group) => (
                    <div key={group.id} className="space-y-2">
                        <h3 className="text-lg font-semibold">{group.label}</h3>
                        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                            {group.templates.map((template) => (
                                <li key={template.slug}>
                                    <ItemLink href={`/modelli/${template.slug}/`}>{template.shortTitle}</ItemLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>

            <section className="space-y-6" aria-labelledby="novita">
                <SectionTitle id="novita">Novità verificate</SectionTitle>
                <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                    {sortedNews.map((item) => (
                        <li key={item.slug} className="flex gap-2">
                            <span className="shrink-0 font-mono text-xs text-muted">{item.date}</span>
                            <ItemLink href={`/novita/${item.slug}/`}>{item.title}</ItemLink>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="space-y-4" aria-labelledby="percorsi">
                <SectionTitle id="percorsi">Percorsi guidati</SectionTitle>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {LEARNING_PATHS.map((learningPath) => (
                        <li key={learningPath.id}>
                            <ItemLink href={`/percorsi/${learningPath.id}/`}>{learningPath.title}</ItemLink>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="space-y-4" aria-labelledby="sezioni">
                <SectionTitle id="sezioni">Sezioni del sito</SectionTitle>
                <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                    {IT_HUBS.map((hub) => (
                        <li key={hub.href}>
                            <ItemLink href={hub.href}>{hub.label}</ItemLink>
                        </li>
                    ))}
                </ul>
            </section>

            <p className="border-t border-border pt-6 text-sm text-muted">
                {totalLinks} collegamenti interni in questa pagina. Se manca qualcosa, segnalalo dalla pagina{' '}
                <a href="/contact/" className="underline hover:text-foreground">
                    Contatti
                </a>
                .
            </p>
        </div>
    )
}

const AI_ASSISTANTS_IT = [
    {
        name: 'ChatGPT',
        company: 'OpenAI',
        freeFeatures: 'Modello GPT-4o mini e accesso parziale a GPT-4o, ricerca web in tempo reale, analisi dati e generazione immagini limitata.',
        paidFeatures: 'ChatGPT Plus / Pro: accesso prioritario a GPT-4o senza limiti rigidi, modelli avanzati di ragionamento (o1), creazione di GPTs personalizzati.',
        privacyPolicy: 'Nelle impostazioni account ("Controlli dati") è possibile disattivare l’opzione "Migliora il modello per tutti" per impedire che le chat vengano usate per l’addestramento.',
        bestFor: 'Brainstorming creativo, prima stesura di testi, spiegazioni generali e programmazione di base.',
        officialDocs: 'https://help.openai.com/en/articles/7730893-data-controls-faq',
    },
    {
        name: 'Google Gemini',
        company: 'Google',
        freeFeatures: 'Modello Gemini 1.5 Flash / Pro, finestra di contesto estesa, integrazione con l’ecosistema Google (Docs, Drive, Gmail, Maps, YouTube) e ricerca web Google.',
        paidFeatures: 'Gemini Advanced (Google One AI Premium): accesso ai modelli più potenti, integrazione nativa nei documenti di lavoro e 2 TB di archiviazione cloud.',
        privacyPolicy: 'Nelle impostazioni di Gemini è possibile disattivare l’archiviazione delle attività per impedire ai revisori umani di analizzare le conversazioni.',
        bestFor: 'Analisi di documenti lunghi o video, integrazione con strumenti Google e sintesi di fonti web recenti.',
        officialDocs: 'https://support.google.com/gemini/answer/13594961',
    },
    {
        name: 'Claude',
        company: 'Anthropic',
        freeFeatures: 'Accesso al modello Claude 3.5 Sonnet con limiti giornalieri di messaggi, analisi di file di testo e codice, scrittura naturale e sfumata.',
        paidFeatures: 'Claude Pro: volume di messaggi 5 volte superiore, accesso prioritario durante i picchi di traffico e anteprima di nuove funzionalità (Projects).',
        privacyPolicy: 'Anthropic non addestra i propri modelli commerciali sulle chat degli utenti a meno che non vi sia un consenso esplicito o una segnalazione di abuso.',
        bestFor: 'Scrittura complessa, sintesi di testi argomentativi, revisione stilistica e generazione di codice pulito.',
        officialDocs: 'https://support.anthropic.com/en/articles/7996848-how-does-anthropic-handle-my-data',
    },
    {
        name: 'Microsoft Copilot',
        company: 'Microsoft',
        freeFeatures: 'Accesso gratuito tramite account Microsoft con ricerca Bing integrata, generazione immagini con DALL-E e citazioni cliccabili delle fonti web.',
        paidFeatures: 'Copilot Pro: integrazione diretta nelle applicazioni Word, Excel, PowerPoint e Outlook con modelli più veloci.',
        privacyPolicy: 'Con account aziendale (Commercial Data Protection) i dati delle chat non vengono salvati né usati per addestrare i modelli.',
        bestFor: 'Ricerche web con citazioni delle fonti e lavoro integrato con l’ecosistema Windows e Office.',
        officialDocs: 'https://learn.microsoft.com/it-it/copilot/manage',
    },
    {
        name: 'Modelli Open-Source Locali (Ollama / Llama / Mistral)',
        company: 'Community Open Source',
        freeFeatures: 'Completamente gratuiti, scaricabili ed eseguibili in locale sul proprio computer senza connessione internet.',
        paidFeatures: 'Nessun costo di abbonamento. Richiedono hardware adeguato (computer con almeno 16 GB di RAM e scheda video o processore Apple Silicon).',
        privacyPolicy: 'Massima privacy assoluta: nessun dato, testo o file esce dal proprio computer. Zero tracciamento su server terzi.',
        bestFor: 'Trattamento di dati altamente riservati, segreti aziendali, documenti legali o medici e massima indipendenza da piattaforme commerciali.',
        officialDocs: 'https://ollama.com',
    },
]

const AI_USE_CASES_IT = [
    {
        title: 'AI per lo Studio: Imparare senza delegare il cervello',
        icon: GraduationCap,
        summary: 'Il rischio maggiore dell’AI nello studio è l’illusione di competenza: leggere un riassunto generato dall’AI non equivale ad aver compreso il concetto.',
        goodPractice: 'Usa l’AI come tutor socratico: chiedile "Mettimi alla prova con 5 domande a risposta aperta sul capitolo che ti incollo, e dimmi dove sbaglio"',
        badPractice: 'Farsi scrivere la tesina o i compiti: oltre a rischiare allucinazioni o verifiche antiplagio, si perde la capacità di strutturare un pensiero autonomo.',
    },
    {
        title: 'AI per Curriculum e Lettere: Valorizzare, non inventare',
        icon: Briefcase,
        summary: 'I sistemi di reclutamento (ATS) e i selezionatori umani riconoscono facilmente i curriculum scritti con frasi generiche o altisonanti da prompt standard.',
        goodPractice: 'Incolla la tua bozza reale con dati quantitativi e chiedi: "Rendi più concisa questa descrizione evidenziando i risultati misurabili raggiunti"',
        badPractice: 'Chiedere "Scrivimi un CV per un lavoro da project manager": genererà competenze fittizie che non saprai difendere durante il colloquio.',
    },
    {
        title: 'Privacy e Dati Personali: Cosa NON inserire mai',
        icon: Lock,
        summary: 'I prompt inseriti nelle versioni gratuite delle AI cloud possono essere salvati e revisionati da team umani per valutare la qualità delle risposte.',
        goodPractice: 'Anonimizza sempre i testi: sostituisci nomi propri, aziende, indirizzi e codici identificativi con etichette generiche prima di incollarli.',
        badPractice: 'Incollare estratti conto bancari, cartelle cliniche, password, documenti d’identità o accordi di riservatezza coperti da NDA.',
    },
    {
        title: 'Fact-Checking e Allucinazioni: La regola d’oro',
        icon: Search,
        summary: 'I modelli linguistici (LLM) sono generatori probabilistici di testo coerente, non database di verità certificata: possono citare leggi inesistenti con totale sicurezza.',
        goodPractice: 'Verifica sempre ogni legge, data, formula o statistica confrontandola direttamente sulla Gazzetta Ufficiale, su Normattiva o sul portale ministeriale.',
        badPractice: 'Fidarsi ciecamente di un numero o di una sentenza giudiziaria fornita dall’AI senza aver aperto il link della fonte primaria originale.',
    },
]

const AI_USE_CASE_ICONS = [GraduationCap, Briefcase, Lock, Search] as const

export function AiPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const pagePath = isEn ? STATIC_ROUTES.ai.en : '/ai/'

    const pageSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: isEn ? 'Independent Guide to Artificial Intelligence — Busssola' : 'Guida Indipendente all’Intelligenza Artificiale - Busssola',
        description: isEn
            ? 'Critical compass for responsible use of AI tools in study, work and privacy protection.'
            : 'Bussola critica per l’uso consapevole degli strumenti di AI per lo studio, il lavoro e la tutela della privacy.',
        url: absoluteUrl(pagePath),
        inLanguage: isEn ? 'en-GB' : 'it-IT',
    }

    const assistants = isEn
        ? EN_AI_PAGE.assistants.map((a, idx) => ({ ...a, officialDocs: AI_ASSISTANTS_IT[idx].officialDocs }))
        : AI_ASSISTANTS_IT.map((a) => ({ ...a, docsSuffix: '' }))

    const useCases = isEn
        ? EN_AI_PAGE.useCases.map((uc, idx) => ({ ...uc, icon: AI_USE_CASE_ICONS[idx] }))
        : AI_USE_CASES_IT

    return (
        <div className="space-y-10 py-8">
            <JsonLd data={pageSchema} />

            <PageHeader
                badge={isEn ? EN_AI_PAGE.badge : 'Bussola Digitale AI'}
                icon={Sparkles}
                title={isEn ? EN_AI_PAGE.title : 'Intelligenza Artificiale per Studio e Lavoro'}
                description={
                    isEn
                        ? EN_AI_PAGE.description
                        : 'Una guida indipendente e senza tecnicismi per orientarsi tra ChatGPT, Gemini, Claude, Copilot e modelli locali: cosa offrono gratis, come proteggere la privacy, verificare le fonti ed evitare le allucinazioni.'
                }
            />

            {isEn && (
                <p className="text-xs text-secondary rounded-xl border border-border bg-surface p-4">
                    {EN_AI_PAGE.courtesyNotice}
                </p>
            )}

            <div className="bg-primary/10 border border-primary/25 rounded-xl p-5 text-foreground flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-base text-primary">
                        <Cpu className="w-5 h-5" />
                        <span>
                            {isEn ? EN_AI_PAGE.principleTitle : 'La regola aurea: L’AI è un acceleratore, non un sostituto del pensiero'}
                        </span>
                    </div>
                    <p className="text-xs md:text-sm text-secondary max-w-2xl leading-relaxed">
                        {isEn
                            ? EN_AI_PAGE.principleBody
                            : 'Un modello linguistico non capisce ciò che scrive: calcola la parola statisticamente più probabile. Usalo per schematizzare, confrontare e trovare spunti, ma mantieni sempre la responsabilità finale di verifica sulle fonti primarie.'}
                    </p>
                </div>
                <LocalizedLink
                    href="/moduli/modulo-07-privacy-smartphone/"
                    locale={locale}
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors whitespace-nowrap shadow-sm"
                >
                    {isEn ? EN_AI_PAGE.principleCta : 'Guida alla Privacy Digitale'}
                </LocalizedLink>
            </div>

            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        {isEn ? EN_AI_PAGE.comparisonHeading : 'I principali assistenti AI a confronto'}
                    </h2>
                    <span className="text-xs text-muted">{isEn ? EN_AI_PAGE.comparisonUpdated : 'Aggiornato a novembre 2026'}</span>
                </div>

                <div className="grid gap-6">
                    {assistants.map((ai) => (
                        <article
                            key={ai.name}
                            className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4 shadow-sm hover:border-primary/50 transition-all"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                                <div>
                                    <h3 className="font-display font-semibold text-xl md:text-2xl text-foreground">{ai.name}</h3>
                                    <span className="text-xs text-muted">
                                        {isEn ? `${EN_AI_PAGE.developedByPrefix} ${ai.company}` : `Sviluppato da ${ai.company}`}
                                    </span>
                                </div>
                                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-surface-muted border border-border text-foreground">
                                    {isEn ? `${EN_AI_PAGE.bestForPrefix} ${ai.bestFor}` : `Ideale per: ${ai.bestFor}`}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                                <div className="p-4 rounded-lg bg-surface-muted border border-border/40 space-y-1">
                                    <strong className="text-emerald-600 dark:text-emerald-400 font-semibold block">
                                        {isEn ? EN_AI_PAGE.freeLabel : 'Cosa include la versione gratuita:'}
                                    </strong>
                                    <p className="text-secondary leading-relaxed">{ai.freeFeatures}</p>
                                </div>

                                <div className="p-4 rounded-lg bg-surface-muted border border-border/40 space-y-1">
                                    <strong className="text-primary font-semibold block">
                                        {isEn ? EN_AI_PAGE.paidLabel : 'Funzionalità a pagamento e limiti:'}
                                    </strong>
                                    <p className="text-secondary leading-relaxed">{ai.paidFeatures}</p>
                                </div>
                            </div>

                            <div className="p-3.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-950 dark:text-blue-100 flex items-start gap-2.5">
                                <Lock className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="font-semibold text-blue-900 dark:text-blue-200">
                                        {isEn ? EN_AI_PAGE.privacyLabel : 'Tutela della Privacy e Addestramento:'}
                                    </strong>
                                    <p className="text-blue-900/80 dark:text-blue-200/80 leading-relaxed mt-0.5">{ai.privacyPolicy}</p>
                                </div>
                            </div>

                            <div className="pt-2 flex items-center justify-end">
                                <a
                                    href={ai.officialDocs}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground font-mono transition-colors"
                                >
                                    {isEn
                                        ? `${EN_AI_PAGE.docsLabelPrefix} ${ai.company}${ai.docsSuffix ? ` ${ai.docsSuffix}` : ''}`
                                        : `Documentazione ufficiale e privacy policy ${ai.company}`}
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-6">
                <div>
                    <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                        {isEn ? EN_AI_PAGE.useCasesHeading : 'Come usare l’AI nella vita reale: Esempi pratici'}
                    </h2>
                    <p className="text-xs md:text-sm text-secondary mt-1">
                        {isEn
                            ? EN_AI_PAGE.useCasesSubtitle
                            : 'Cosa funziona davvero e quali sono gli errori più comuni in studio, lavoro e sicurezza.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {useCases.map((uc, idx) => {
                        const Icon = uc.icon
                        return (
                            <div key={idx} className="p-5 rounded-xl bg-surface-muted border border-border/50 space-y-3.5">
                                <div className="flex items-center gap-2.5">
                                    <div className="p-2 rounded-lg bg-surface border border-border text-primary">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <h3 className="font-display font-semibold text-base text-foreground">{uc.title}</h3>
                                </div>

                                <p className="text-xs text-secondary leading-relaxed">{uc.summary}</p>

                                <div className="space-y-2 text-xs">
                                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-950 dark:text-emerald-100 flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="font-semibold block text-emerald-900 dark:text-emerald-200">
                                                {isEn ? EN_AI_PAGE.goodLabel : 'Uso consigliato:'}
                                            </strong>
                                            <span>{uc.goodPractice}</span>
                                        </div>
                                    </div>

                                    <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-950 dark:text-red-100 flex items-start gap-2">
                                        <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="font-semibold block text-red-900 dark:text-red-200">
                                                {isEn ? EN_AI_PAGE.badLabel : 'Cosa evitare:'}
                                            </strong>
                                            <span>{uc.badPractice}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 md:p-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    {isEn ? EN_AI_PAGE.literacyHeading : "I 4 principi di alfabetizzazione all'Intelligenza Artificiale"}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                    {(isEn
                        ? EN_AI_PAGE.literacyItems
                        : [
                              {
                                  title: '1. Nessun dato intimo',
                                  body: "Tratta la finestra di chat dell'AI come una bacheca pubblica: non digitare password, IBAN, dati di salute o nomi di clienti.",
                              },
                              {
                                  title: '2. Chiedi la logica',
                                  body: "Non limitarti a chiedere il risultato: chiedi all'AI di spiegare i passaggi logici intermedi, in modo da poter verificare ogni presupposto.",
                              },
                              {
                                  title: '3. Controlla le fonti',
                                  body: "Se l'AI cita una legge, un articolo di cronaca o uno studio accademico, cerca la fonte originale su Google per verificare che esista realmente.",
                              },
                              {
                                  title: '4. Stile autentico',
                                  body: "L'AI tende a usare frasi stereotipate e aggettivi enfatici. Riscrivi sempre il testo con la tua voce personale prima di inviarlo.",
                              },
                          ]
                    ).map((item) => (
                        <div key={item.title} className="p-4 rounded-lg bg-surface-muted border border-border/40 space-y-1.5">
                            <strong className="text-foreground font-semibold block text-sm">{item.title}</strong>
                            <p className="text-secondary leading-relaxed">{item.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="p-4 rounded-xl border border-border/60 bg-surface-muted flex items-center justify-between flex-wrap gap-3 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    <span>
                        {isEn
                            ? EN_AI_PAGE.safetyBannerText
                            : 'Per proteggere i tuoi dispositivi da truffe basate su intelligenza artificiale (deepfake e clonazione vocale):'}
                    </span>
                </div>
                <LocalizedLink href="/confronti/truffe-come-riconoscerle/" locale={locale} className="font-semibold text-primary hover:underline">
                    {isEn ? EN_AI_PAGE.safetyBannerCta : 'Consulta la matrice di autodifesa digitale ↗'}
                </LocalizedLink>
            </div>
        </div>
    )
}
