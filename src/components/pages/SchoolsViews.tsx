import Link from 'next/link'
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Clock,
    FileText,
    GraduationCap,
    Heart,
    MessageCircle,
    Phone,
    Presentation,
    Printer,
    Settings,
    ShieldAlert,
    Users,
} from 'lucide-react'
import {
    EDUCATION_REVIEWED_AT,
    PARENT_AGE_GUIDES,
    PARENT_CONTACTS,
    PARENT_SCHOOL_PRACTICAL,
    PARENT_SITUATIONS,
    SAFEGUARDING_BASE,
    TEACHER_PLANS,
    type TeacherPlan,
} from '@/data/education'
import {
    EN_PARENTS_GUIDE,
    EN_PLAN_DETAIL_UI,
    EN_SAFEGUARDING_BASE,
    EN_SCHOOLS_HUB,
    EN_TEACHER_PLANS,
    EN_TEACHER_TOOLS,
} from '@/data/en/pages/pathsAndSchools'
import type { Locale } from '@/i18n/locales'
import { getTeacherPlanEnSlug, resolvePathForLocale, STATIC_ROUTES } from '@/i18n/routes'
import { absoluteUrl, breadcrumbStructuredData, SITE_URL } from '@/lib/seo-core'
import { faqPageStructuredData } from '@/lib/seo'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { LocalizedLink } from '@/components/ui/LocalizedLink'
import { JsonLd } from '@/components/seo/JsonLd'
import { PrintButton } from '@/components/education/PrintButton'
import { LessonRefList } from '@/components/education/LessonRefList'

const IT_TEACHER_TOOLS = [
    {
        title: 'Cyberbullismo: prime 24 ore',
        desc: 'Cosa fare quando arriva una segnalazione di bullismo, cyberbullismo o ricatto: prove, rimozione, coinvolgimento della scuola.',
        icon: FileText,
        link: '/moduli/modulo-16-famiglia-minori/',
    },
    {
        title: 'Patto Digitale di Famiglia',
        desc: 'Documento da consegnare alle famiglie per un uso consapevole del web.',
        icon: Users,
        link: '/moduli/modulo-08-scuola-famiglia',
    },
    {
        title: 'Guida per genitori',
        desc: 'Cosa fare per età (6–10, 11–13, 14–17 anni), segnali di allarme e cosa fare subito se succede qualcosa.',
        icon: ShieldAlert,
        link: '/scuole/genitori/',
    },
    {
        title: "Modalità 'Proietta in classe'",
        desc: 'Tutte le guide sono ottimizzate per la lettura collettiva su LIM.',
        icon: Presentation,
        link: '/moduli',
    },
]

const TOOL_ICONS = [FileText, Users, ShieldAlert, Presentation]

export function SchoolsHubPageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const highlights = isEn
        ? EN_SCHOOLS_HUB.highlights
        : [
              { value: '100% Gratis', label: 'Risorsa Pubblica' },
              { value: 'LIM Ready', label: 'Per Proiezione' },
              { value: 'Zero Login', label: 'Massima Privacy' },
          ]

    return (
        <Container size="lg" className="py-8 md:py-12 space-y-12 md:space-y-16">
            {isEn && (
                <>
                    <JsonLd
                        data={{
                            '@context': 'https://schema.org',
                            '@type': 'CollectionPage',
                            name: EN_SCHOOLS_HUB.seoTitle,
                            description: EN_SCHOOLS_HUB.seoDescription,
                            url: absoluteUrl(STATIC_ROUTES.schools.en),
                            inLanguage: 'en-GB',
                            isAccessibleForFree: true,
                        }}
                    />
                    <JsonLd
                        data={breadcrumbStructuredData([
                            { name: 'Home', path: STATIC_ROUTES.home.en },
                            { name: 'Schools & Teachers', path: STATIC_ROUTES.schools.en },
                        ])}
                    />
                </>
            )}

            <PageHeader
                centered
                badge={isEn ? EN_SCHOOLS_HUB.badge : 'Hub per Docenti ed Educatori'}
                icon={GraduationCap}
                title={isEn ? EN_SCHOOLS_HUB.title : 'Porta la consapevolezza in classe, subito.'}
                description={
                    isEn
                        ? EN_SCHOOLS_HUB.description
                        : "Busssola fornisce materiali didattici gratuiti, aperti e pronti all'uso. Ottimizzati per docenti, studenti e famiglie per l'educazione civica digitale."
                }
            />

            {isEn && (
                <p className="mx-auto max-w-3xl rounded-lg border border-border bg-surface px-4 py-2 text-center text-xs text-muted">
                    {EN_SCHOOLS_HUB.courtesyNotice}
                </p>
            )}

            <div className="grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
                {highlights.map((item) => (
                    <div key={item.value} className="space-y-0.5 px-4 text-center">
                        <div className="text-xl font-display font-semibold text-foreground">{item.value}</div>
                        <p className="text-sm text-muted">{item.label}</p>
                    </div>
                ))}
            </div>

            <section id="materiali" className="space-y-6">
                <div className="space-y-2 text-left">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        {isEn ? EN_SCHOOLS_HUB.materialsTitle : 'Materiali pronti'}
                    </h2>
                    <p className="max-w-2xl text-secondary">
                        {isEn
                            ? EN_SCHOOLS_HUB.materialsIntro
                            : 'Dieci piani di lezione completi: obiettivi, fasi con i tempi, attività, domande, verifica, inclusione, cosa fare se uno studente si confida e messaggio per le famiglie. Ogni piano è stampabile.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {TEACHER_PLANS.map((plan) => {
                        const enPlan = isEn ? EN_TEACHER_PLANS[plan.slug] : undefined
                        const enSlug = isEn ? getTeacherPlanEnSlug(plan.slug) : undefined
                        const href =
                            isEn && enSlug
                                ? `${STATIC_ROUTES.schools.en}lesson-plans/${enSlug}/`
                                : `/scuole/piani/${plan.slug}/`
                        const title = enPlan ? enPlan.title : plan.title

                        return (
                            <Card key={plan.slug} className="flex flex-col gap-4 p-5 text-left">
                                <div className="flex-1 space-y-3">
                                    <div className="flex items-start justify-between gap-3">
                                        <p className="text-xs font-semibold text-accent">{enPlan ? enPlan.type : plan.type}</p>
                                        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted">
                                            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {plan.duration}{' '}
                                            {isEn ? EN_SCHOOLS_HUB.minutesUnit : 'min'}
                                        </span>
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-display font-semibold leading-snug text-foreground">{title}</h3>
                                        <p className="text-xs text-muted">{enPlan ? enPlan.target : plan.target}</p>
                                    </div>
                                    <ul className="m-0 list-none space-y-2 p-0">
                                        {(enPlan ? enPlan.objectives : plan.objectives).map((obj, j) => (
                                            <li key={j} className="flex gap-2 text-sm leading-relaxed text-secondary">
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" /> {obj}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <Button asChild variant="outline" className="w-full">
                                    <Link href={href}>
                                        {isEn ? EN_SCHOOLS_HUB.openPlanCta : 'Apri il piano completo'}{' '}
                                        <span className="sr-only">: {title}</span>
                                    </Link>
                                </Button>
                            </Card>
                        )
                    })}
                </div>
            </section>

            <section className="space-y-6">
                <div className="space-y-2 text-left">
                    <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground">
                        {isEn ? EN_SCHOOLS_HUB.protocolsTitle : 'Protocolli'}
                    </h2>
                    <p className="max-w-2xl text-secondary">
                        {isEn
                            ? EN_SCHOOLS_HUB.protocolsIntro
                            : 'Risorse strutturate per gestire casi critici e dinamiche digitali in classe.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {(isEn ? EN_TEACHER_TOOLS : IT_TEACHER_TOOLS).map((item, i) => {
                        const Icon = TOOL_ICONS[i] ?? FileText
                        const resolvedEn = isEn ? resolvePathForLocale(item.link, 'en') : { href: item.link, isItalianFallback: false }

                        const inner = (
                            <div className="flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-5 text-left transition-colors group-hover:border-foreground/30">
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-bg text-accent">
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div className="flex-1 space-y-1">
                                    <h4 className="flex flex-wrap items-center gap-2 text-lg font-display font-semibold leading-snug text-foreground">
                                        <span className="group-hover:underline underline-offset-4">{item.title}</span>
                                        {isEn && resolvedEn.isItalianFallback && (
                                            <span
                                                aria-hidden="true"
                                                className="inline-flex items-center rounded border border-border bg-surface-muted px-1.5 py-0.5 font-sans text-[11px] font-semibold tracking-normal text-muted"
                                            >
                                                IT
                                            </span>
                                        )}
                                    </h4>
                                    <p className="text-sm leading-relaxed text-secondary">{item.desc}</p>
                                </div>
                                <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                                    {isEn ? EN_SCHOOLS_HUB.seeResourceCta : 'Vedi Risorsa'}{' '}
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                </span>
                            </div>
                        )

                        if (isEn) {
                            return (
                                <LocalizedLink href={item.link} locale="en" hideItalianBadge key={item.link} className="group">
                                    {inner}
                                </LocalizedLink>
                            )
                        }

                        return (
                            <Link href={item.link} key={item.link} className="group">
                                {inner}
                            </Link>
                        )
                    })}
                </div>
            </section>

            <section className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 md:p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                    <Printer className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="space-y-1.5">
                    <h2 className="text-xl md:text-2xl font-display font-semibold tracking-tight text-foreground">
                        {isEn ? EN_SCHOOLS_HUB.printTitle : 'Ottimizzato per la stampa'}
                    </h2>
                    <p className="max-w-3xl leading-relaxed text-secondary">
                        {isEn
                            ? EN_SCHOOLS_HUB.printBody
                            : 'Ogni guida e checklist è pronta per essere stampata in bianco e nero (Ctrl+P) in formato leggibile. Ideale per aule senza connessione o da consegnare alle famiglie.'}
                    </p>
                </div>
            </section>
        </Container>
    )
}

/** Pillola dell'indice «In questa pagina». */
const QUICK_NAV_LINK =
    'rounded-full border border-border bg-surface px-3 py-1.5 text-secondary hover:border-foreground/40 hover:text-foreground'

function List({ items }: { items: string[] }) {
    return (
        <ul className="m-0 list-disc space-y-2 pl-5 text-secondary leading-relaxed">
            {items.map((x, i) => (
                <li key={i}>{x}</li>
            ))}
        </ul>
    )
}

export function ParentGuidePageView({ locale = 'it' }: { locale?: Locale }) {
    const isEn = locale === 'en'
    const ageGuides = isEn ? EN_PARENTS_GUIDE.ageGuides : PARENT_AGE_GUIDES
    const situations = isEn ? EN_PARENTS_GUIDE.situations : PARENT_SITUATIONS
    const contacts = isEn ? EN_PARENTS_GUIDE.contacts : PARENT_CONTACTS

    const faq = faqPageStructuredData(
        situations.map((s) => ({
            q: isEn ? `${s.title}: what should I do?` : `${s.title}: cosa fare?`,
            a: s.firstSteps.join(' '),
        })),
        locale,
    )
    const breadcrumb = breadcrumbStructuredData(
        isEn
            ? [
                  { name: 'Home', path: STATIC_ROUTES.home.en },
                  { name: 'Schools', path: STATIC_ROUTES.schools.en },
                  { name: 'Parent guide', path: STATIC_ROUTES.schoolsParents.en },
              ]
            : [
                  { name: 'Home', path: '/' },
                  { name: 'Scuole', path: '/scuole/' },
                  { name: 'Guida per genitori', path: '/scuole/genitori/' },
              ],
    )

    return (
        <Container size="md" className="py-8 md:py-12 space-y-12 text-left">
            <JsonLd data={faq} />
            <JsonLd data={breadcrumb} />
            <nav aria-label={isEn ? 'Breadcrumb' : 'Percorso'} className="print:hidden">
                <Link
                    href={isEn ? STATIC_ROUTES.schools.en : '/scuole/'}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4"
                >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />{' '}
                    {isEn ? EN_PARENTS_GUIDE.backToHub : 'Hub scuole e famiglie'}
                </Link>
            </nav>

            <header className="space-y-4">
                <p className="text-sm font-semibold text-accent">
                    {isEn ? EN_PARENTS_GUIDE.badge : 'Per genitori e familiari'}
                </p>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-balance">
                    {isEn ? EN_PARENTS_GUIDE.title : 'Figli e vita digitale: una bussola per genitori'}
                </h1>
                <p className="text-lg text-secondary leading-relaxed">
                    {isEn
                        ? EN_PARENTS_GUIDE.intro
                        : 'Non serve essere esperti di tecnologia. Servono poche regole chiare, le impostazioni giuste e, soprattutto, essere la persona a cui tuo figlio o tua figlia si rivolge quando qualcosa va storto. Qui trovi cosa fare per età e cosa fare subito nelle situazioni più difficili.'}
                </p>
                {isEn && (
                    <p className="rounded-lg border border-border bg-surface px-4 py-2 text-xs text-muted">
                        {EN_PARENTS_GUIDE.courtesyNotice}
                    </p>
                )}
                <nav aria-label={isEn ? 'On this page' : 'In questa pagina'} className="flex flex-wrap gap-2 text-sm print:hidden">
                    {ageGuides.map((g) => (
                        <a key={g.id} href={`#${g.id}`} className={QUICK_NAV_LINK}>
                            {g.age}
                        </a>
                    ))}
                    <a href="#se-succede" className={QUICK_NAV_LINK}>
                        {isEn ? EN_PARENTS_GUIDE.quickNav.ifItHappens : 'Se succede'}
                    </a>
                    <a href="#scuola" className={QUICK_NAV_LINK}>
                        {isEn ? EN_PARENTS_GUIDE.quickNav.schoolAdmin : 'Pratiche scolastiche'}
                    </a>
                    <a href="#contatti" className={QUICK_NAV_LINK}>
                        {isEn ? EN_PARENTS_GUIDE.quickNav.contacts : 'Contatti utili'}
                    </a>
                </nav>
                <PrintButton label={isEn ? EN_PARENTS_GUIDE.printLabel : 'Stampa la guida'} />
            </header>

            {ageGuides.map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="space-y-5 scroll-mt-24 break-inside-avoid">
                    <div className="space-y-2">
                        <p className="text-sm font-semibold text-accent">{g.age}</p>
                        <h2 id={`${g.id}-title`} className="text-2xl md:text-3xl font-display font-semibold tracking-tight">
                            {g.title}
                        </h2>
                        <p className="text-secondary leading-relaxed">{g.intro}</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 print:grid-cols-1">
                        <div className="space-y-3 rounded-xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-display font-semibold">
                                <Heart className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.priorities : 'Le priorità'}
                            </h3>
                            <List items={g.priorities} />
                        </div>
                        <div className="space-y-3 rounded-xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-display font-semibold">
                                <Settings className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.settings : 'Impostazioni da fare insieme'}
                            </h3>
                            <List items={g.settings} />
                        </div>
                        <div className="space-y-3 rounded-xl border border-border bg-surface p-5">
                            <h3 className="flex items-center gap-2 text-lg font-display font-semibold">
                                <MessageCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.conversations : 'Frasi per aprire il dialogo'}
                            </h3>
                            <List items={g.conversations} />
                        </div>
                        <div className="space-y-3 rounded-xl border border-warning/25 bg-warning-bg p-5">
                            <h3 className="flex items-center gap-2 text-lg font-display font-semibold">
                                <ShieldAlert className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />{' '}
                                {isEn ? EN_PARENTS_GUIDE.cardHeadings.redFlags : 'Segnali a cui fare attenzione'}
                            </h3>
                            <List items={g.redFlags} />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-lg font-display font-semibold">
                            {isEn ? EN_PARENTS_GUIDE.cardHeadings.deeperGuides : 'Guide per approfondire'}
                        </h3>
                        <LessonRefList refs={g.lessons} locale={locale} />
                    </div>
                </section>
            ))}

            <section id="se-succede" aria-labelledby="se-succede-title" className="space-y-5 scroll-mt-24">
                <h2 id="se-succede-title" className="text-2xl md:text-3xl font-display font-semibold tracking-tight">
                    {isEn ? EN_PARENTS_GUIDE.situationsHeading : 'Se succede: cosa fare subito'}
                </h2>
                <p className="text-secondary">
                    {isEn ? EN_PARENTS_GUIDE.emergencyLead : 'In caso di pericolo immediato chiama il'}{' '}
                    <a href="tel:112" className="font-semibold underline">
                        112
                    </a>
                    .
                </p>
                <div className="space-y-4">
                    {situations.map((s) => (
                        <article key={s.id} className="space-y-4 rounded-xl border border-border bg-surface p-5 md:p-6 break-inside-avoid">
                            <h3 className="text-xl font-display font-semibold">{s.title}</h3>
                            <ol className="m-0 list-decimal space-y-2 pl-5 text-secondary leading-relaxed">
                                {s.firstSteps.map((x, i) => (
                                    <li key={i}>{x}</li>
                                ))}
                            </ol>
                            {s.dontDo.length > 0 && (
                                <div className="rounded-lg border border-danger/20 bg-danger-bg p-4">
                                    <p className="m-0 mb-2 text-sm font-semibold text-danger">
                                        {isEn ? EN_PARENTS_GUIDE.dontDoLabel : 'Da evitare'}
                                    </p>
                                    <List items={s.dontDo} />
                                </div>
                            )}
                            <LessonRefList refs={s.lessons} locale={locale} />
                        </article>
                    ))}
                </div>
            </section>

            <section id="scuola" aria-labelledby="scuola-title" className="space-y-4 scroll-mt-24">
                <h2 id="scuola-title" className="text-2xl md:text-3xl font-display font-semibold tracking-tight">
                    {isEn ? EN_PARENTS_GUIDE.schoolPracticalHeading : 'Pratiche scolastiche'}
                </h2>
                <p className="text-secondary">
                    {isEn
                        ? EN_PARENTS_GUIDE.schoolPracticalIntro
                        : 'Iscrizioni, pagamenti, libri, mensa e percorsi per DSA e BES, spiegati passo per passo.'}
                </p>
                <LessonRefList refs={PARENT_SCHOOL_PRACTICAL} locale={locale} />
            </section>

            <section id="contatti" aria-labelledby="contatti-title" className="space-y-4 scroll-mt-24 break-inside-avoid">
                <h2 id="contatti-title" className="flex items-center gap-2 text-2xl md:text-3xl font-display font-semibold tracking-tight">
                    <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />{' '}
                    {isEn ? EN_PARENTS_GUIDE.contactsHeading : 'Contatti utili'}
                </h2>
                <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                    {contacts.map((c) => {
                        const external = c.href.startsWith('http')
                        return (
                            <li key={c.name} className="rounded-xl border border-border bg-surface p-4">
                                <a
                                    href={c.href}
                                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="font-semibold text-foreground hover:underline underline-offset-4"
                                >
                                    {c.name}
                                    {external && (
                                        <span className="sr-only">
                                            {isEn ? ' (opens in a new tab)' : ' (si apre in una nuova scheda)'}
                                        </span>
                                    )}
                                </a>
                                {c.detail && <p className="m-0 mt-1 text-sm text-secondary">{c.detail}</p>}
                            </li>
                        )
                    })}
                </ul>
            </section>

            <footer className="border-t border-border pt-6 text-sm text-muted">
                {isEn
                    ? EN_PARENTS_GUIDE.footerText
                    : 'Contenuto informativo e divulgativo, aggiornato al 6 dicembre 2026. Non sostituisce il parere di pediatri, psicologi o forze dell’ordine. In caso di sofferenza psicologica acuta o emergenze, contatta il 112 o il Telefono Amico (02 2327 2327).'}
            </footer>
        </Container>
    )
}

function PlanSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4 break-inside-avoid">
            <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-foreground print:text-lg">{title}</h2>
            {children}
        </section>
    )
}

export function TeacherPlanPageView({ plan, locale = 'it' }: { plan: TeacherPlan; locale?: Locale }) {
    const isEn = locale === 'en'
    const enPlan = isEn ? EN_TEACHER_PLANS[plan.slug] : undefined
    const enSlug = isEn ? getTeacherPlanEnSlug(plan.slug) : undefined

    const path = isEn && enSlug ? `${STATIC_ROUTES.schools.en}lesson-plans/${enSlug}/` : `/scuole/piani/${plan.slug}/`
    const title = enPlan ? enPlan.title : plan.title
    const summary = enPlan ? enPlan.summary : plan.summary
    const target = enPlan ? enPlan.target : plan.target
    const type = enPlan ? enPlan.type : plan.type
    const objectives = enPlan ? enPlan.objectives : plan.objectives
    const competences = enPlan ? enPlan.competences : plan.competences
    const materials = enPlan ? enPlan.materials : plan.materials
    const phases = enPlan ? enPlan.phases : plan.phases
    const activity = enPlan ? enPlan.activity : plan.activity
    const discussion = enPlan ? enPlan.discussion : plan.discussion
    const assessment = enPlan ? enPlan.assessment : plan.assessment
    const inclusion = enPlan ? enPlan.inclusion : plan.inclusion
    const safeguarding = [...(enPlan ? enPlan.safeguarding : plan.safeguarding), ...(isEn ? EN_SAFEGUARDING_BASE : SAFEGUARDING_BASE)]
    const parentMessage = enPlan ? enPlan.parentMessage : plan.parentMessage
    const extensions = enPlan ? enPlan.extensions : plan.extensions

    const structured = {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        '@id': `${absoluteUrl(path)}#piano`,
        name: title,
        description: summary,
        url: absoluteUrl(path),
        inLanguage: isEn ? 'en-GB' : 'it-IT',
        learningResourceType: 'Lesson plan',
        educationalLevel: target,
        timeRequired: `PT${plan.duration}M`,
        teaches: objectives,
        audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
        isAccessibleForFree: true,
        dateModified: EDUCATION_REVIEWED_AT,
        publisher: { '@id': `${SITE_URL}/#organization` },
    }

    const breadcrumb = breadcrumbStructuredData(
        isEn
            ? [
                  { name: 'Home', path: STATIC_ROUTES.home.en },
                  { name: 'Schools', path: STATIC_ROUTES.schools.en },
                  { name: title, path },
              ]
            : [
                  { name: 'Home', path: '/' },
                  { name: 'Scuole', path: '/scuole/' },
                  { name: plan.title, path },
              ],
    )

    return (
        <Container size="md" className="py-8 md:py-12 space-y-10 text-left">
            <JsonLd data={structured} />
            <JsonLd data={breadcrumb} />
            <nav aria-label={isEn ? 'Breadcrumb' : 'Percorso'} className="print:hidden">
                <Link
                    href={isEn ? STATIC_ROUTES.schools.en : '/scuole/'}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline underline-offset-4"
                >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />{' '}
                    {isEn ? EN_PLAN_DETAIL_UI.backToAll : 'Tutti i materiali per docenti'}
                </Link>
            </nav>

            <header className="space-y-4">
                <p className="text-sm font-semibold text-accent">
                    {isEn ? `${EN_PLAN_DETAIL_UI.planPrefix} · ${type}` : `Piano di lezione · ${plan.type}`}
                </p>
                <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-balance">{title}</h1>
                <p className="text-lg text-secondary leading-relaxed">{summary}</p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-sm text-secondary">
                    <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                        <Clock className="h-4 w-4 text-accent" aria-hidden="true" /> {plan.duration}{' '}
                        {isEn ? EN_PLAN_DETAIL_UI.minutesUnit : 'minuti'}
                    </li>
                    <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                        <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" /> {target}
                    </li>
                    <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                        <Users className="h-4 w-4 text-accent" aria-hidden="true" />{' '}
                        {isEn ? EN_PLAN_DETAIL_UI.groupWork : 'Lavoro di gruppo'}
                    </li>
                </ul>
                <PrintButton label={isEn ? EN_PLAN_DETAIL_UI.printLabel : 'Stampa il piano'} />
            </header>

            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.objectivesHeading : 'Obiettivi di apprendimento'}>
                <List items={objectives} />
            </PlanSection>
            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.competencesHeading : 'Competenze e collegamenti al curricolo'}>
                <List items={competences} />
            </PlanSection>
            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.materialsHeading : 'Materiali'}>
                <List items={materials} />
            </PlanSection>

            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.phasesHeading : 'Svolgimento'}>
                <ol className="m-0 list-none space-y-3 p-0">
                    {phases.map((phase, i) => (
                        <li key={phase.name} className="flex gap-4 rounded-xl border border-border bg-surface p-4 print:border-none print:p-0">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background print:bg-transparent print:text-foreground print:border print:border-border">
                                {i + 1}
                            </span>
                            <div className="space-y-1">
                                <p className="m-0 font-semibold text-foreground">
                                    {phase.name}{' '}
                                    <span className="font-normal text-muted">
                                        · {phase.minutes} {isEn ? EN_PLAN_DETAIL_UI.phaseMinUnit : 'min'}
                                    </span>
                                </p>
                                <p className="m-0 text-secondary leading-relaxed">{phase.description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </PlanSection>

            <PlanSection title={isEn ? `${EN_PLAN_DETAIL_UI.activityPrefix} ${activity.title}` : `Attività: ${activity.title}`}>
                <ol className="m-0 list-decimal space-y-2 pl-5 text-secondary leading-relaxed">
                    {activity.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                    ))}
                </ol>
            </PlanSection>

            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.discussionHeading : 'Domande per la discussione'}>
                <List items={discussion} />
            </PlanSection>
            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.assessmentHeading : 'Verifica e valutazione'}>
                <List items={assessment} />
            </PlanSection>
            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.inclusionHeading : 'Inclusione, BES e DSA'}>
                <List items={inclusion} />
            </PlanSection>

            <section className="space-y-3 rounded-xl border border-sos-border bg-sos-bg p-5 md:p-6 break-inside-avoid">
                <h2 className="text-xl md:text-2xl font-display font-semibold tracking-tight text-foreground print:text-lg">
                    {isEn ? EN_PLAN_DETAIL_UI.safeguardingHeading : 'Se uno studente si confida'}
                </h2>
                <List items={safeguarding} />
            </section>

            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.familyMessageHeading : 'Messaggio per le famiglie'}>
                <blockquote className="m-0 rounded-lg border-l-4 border-accent bg-surface-muted p-4 text-foreground leading-relaxed md:p-5">
                    {parentMessage}
                </blockquote>
                <p className="text-sm text-muted">
                    {isEn ? EN_PLAN_DETAIL_UI.familyMessageHintBefore : 'Puoi copiarlo nel registro elettronico. Per approfondire, le famiglie trovano la'}{' '}
                    <Link
                        href={isEn ? STATIC_ROUTES.schoolsParents.en : '/scuole/genitori/'}
                        className="font-semibold text-accent hover:underline underline-offset-4"
                    >
                        {isEn ? EN_PLAN_DETAIL_UI.familyMessageHintLink : 'guida per genitori'}
                    </Link>
                    {isEn ? EN_PLAN_DETAIL_UI.familyMessageHintAfter : '.'}
                </p>
            </PlanSection>

            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.lessonsHeading : 'Lezioni di Busssola da proiettare o assegnare'}>
                <LessonRefList refs={plan.lessons} locale={locale} />
                <p className="text-sm text-muted">
                    {isEn ? EN_PLAN_DETAIL_UI.fullModulePrefix : 'Modulo completo:'}{' '}
                    {isEn ? (
                        <LocalizedLink href={plan.moduleLink} locale="en" className="font-semibold text-accent hover:underline underline-offset-4">
                            {EN_PLAN_DETAIL_UI.openModuleCta}
                        </LocalizedLink>
                    ) : (
                        <Link href={plan.moduleLink} className="font-semibold text-accent hover:underline underline-offset-4">
                            apri il modulo
                        </Link>
                    )}
                    .
                </p>
            </PlanSection>

            <PlanSection title={isEn ? EN_PLAN_DETAIL_UI.extensionsHeading : 'Per approfondire'}>
                <List items={extensions} />
            </PlanSection>

            <footer className="border-t border-border pt-6 text-sm text-muted">
                {isEn
                    ? EN_PLAN_DETAIL_UI.footerText
                    : 'Materiale gratuito di Busssola, liberamente utilizzabile in classe. Ultima revisione: 6 dicembre 2026. Le indicazioni non sostituiscono il regolamento d’istituto, il protocollo antibullismo della scuola né il parere di professionisti.'}
            </footer>
        </Container>
    )
}
